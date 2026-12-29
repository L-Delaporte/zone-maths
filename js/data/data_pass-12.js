/**
 * pass-12, analyse de survie et essais cliniques : exercices rédigés et devoirs. Contenu original.
 * Toutes les données sont fictives, aucun médicament réel n'est nommé. Tableaux de survie, log-rank et réductions de risque recalculés par script.
 * Paliers : 1-5 (tier 1), 6-10 (tier 2), 11-15 (tier 3), 16-20 (tier 4).
 */
window.MATHS_EXERCISES = window.MATHS_EXERCISES || {};
window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};
(function () {
  const r = String.raw;
  /** Réponse suivie de l'unité demandée (« 6 points », « 20 patients ») : acceptée aussi */
  const avecUnite = (statement, a) => { const u = /en points de pourcentage/.test(statement) ? 'point' : /Combien de patients|nombre de sujets à traiter/.test(statement) ? 'patient' : /Combien d'événements/.test(statement) ? 'événement' : ''; return u ? { acceptedAnswers: [`${a} ${u}s`, `${a} ${u}`] } : {}; };
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({
    id: `pass-12-${n}`, chapterId: 'pass-12', tier, title, statement, type: 'exact', answer, placeholder: 'Un nombre', hint1, hint2, solution, skill
  }, avecUnite(statement, answer), plus);
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution, explanations) => ({
    id: `pass-12-${n}`, chapterId: 'pass-12', tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill, ...(explanations ? { explanations } : {})
  });
  /** Propositions justes, saisies par leurs lettres. l : [[texte, vrai ou faux, justification], …] */
  const M = (n, tier, title, skill, sujet, l, hint1, hint2) => {
    const L = 'ABCDE', rep = l.map((x, i) => (x[1] ? L[i] : '')).join(''), ex = rep === 'ACD' ? 'BD' : 'ACD';
    return X(n, tier, title, skill,
      `${sujet}\n\n${l.map((x, i) => `**${L[i]}.** ${x[0]}`).join('\n\n')}\n\n**Quelles sont les propositions justes ?**\n\n*Il peut y en avoir une ou plusieurs. Écrire leurs lettres, par exemple ${ex}.*`,
      rep, hint1, hint2, `Réponse : **${rep}**.\n\n${l.map((x, i) => `**${L[i]}. ${x[1] ? 'Juste' : 'Faux'}.** ${x[2]}`).join('\n\n')}`,
      { answerType: 'lettres', placeholder: `Ex. : ${ex}` });
  };

  window.MATHS_EXERCISES['pass-12'] = [
    // ------------------------------------------------------------------ palier 1
    X(1, 1, 'Durée de suivi d\'un patient', 'Passer du calendrier à une durée',
      r`Dans un essai, la date d'origine est la date du tirage au sort. Un patient est tiré au sort le 1er mars 2021. Le 1er novembre 2022, il est vu en consultation et va bien. Ensuite, on n'a plus de ses nouvelles. La date de point de l'étude est le 1er janvier 2023.

Quelle est sa durée de suivi, en mois ?`,
      '20',
      'Le chronomètre démarre à la date d\'origine. À quelle date s\'arrête ce qu\'on sait de ce patient ?',
      'On compte de la date d\'origine aux dernières nouvelles, et non jusqu\'à la date de point.',
      r`Le suivi va du 1er mars 2021 au 1er novembre 2022.

Du 1er mars 2021 au 1er mars 2022 : $12$ mois. Du 1er mars au 1er novembre 2022 : $8$ mois. Total : **$20$ mois**.

Ce patient est perdu de vue : sa durée est censurée, on la note $20^{+}$. On ne compte pas les deux mois jusqu'à la date de point, car on ignore ce qui s'y est passé.`),
    X(2, 1, 'La première marche', 'Compter les sujets à risque',
      r`On suit $25$ patients. Un patient est perdu de vue au bout d'un mois. Au bout de deux mois surviennent les premiers décès : il y en a $3$ ce mois-là.

Quelle est la survie estimée $S(2)$ par la méthode de Kaplan-Meier ?

*Écrire la valeur décimale exacte.*`,
      '0,875',
      'Combien de patients étaient encore suivis juste avant les premiers décès ?',
      r`On calcule $1 - \dfrac{d}{n}$, où $n$ est le nombre de sujets à risque à deux mois.`,
      r`Juste avant $2$ mois, il reste $25 - 1 = 24$ sujets à risque : le perdu de vue ne compte plus.

$$S(2) = 1 - \frac{3}{24} = \frac{21}{24} = 0{,}875.$$

La survie estimée à deux mois est **$0{,}875$**, soit $87{,}5$ %. Diviser par $25$ donnerait $0{,}88$ : on supposerait que le patient disparu a passé les deux mois.`),
    X(3, 1, 'De deux survies à une réduction absolue', 'Calculer une réduction absolue du risque',
      r`À deux ans, la survie sans rechute estimée est de $82$ % dans le groupe témoin et de $88$ % dans le groupe traité.

Quelle est la réduction absolue du risque de rechute à deux ans, en points de pourcentage ?`,
      '6',
      'Le risque de rechute se déduit de la survie sans rechute.',
      r`Risque $= 100$ % $-$ survie. Puis $RAR = R_0 - R_1$.`,
      r`Risques à deux ans : $R_0 = 100 - 82 = 18$ % et $R_1 = 100 - 88 = 12$ %.

$RAR = 18 - 12 = 6$ : la réduction absolue est de **$6$ points**.

C'est aussi la différence des survies : $88 - 82 = 6$.`),
    X(4, 1, 'Traduire un hazard ratio', 'Interpréter un hazard ratio',
      r`Dans un essai, le hazard ratio de décès (traité sur témoin) est $HR = 0{,}75$. On suppose les risques proportionnels.

De quel pourcentage le risque instantané de décès est-il réduit dans le groupe traité ?`,
      '25',
      r`Un $HR$ égal à $1$ correspond à une réduction nulle.`,
      r`La réduction est $1 - HR$, à écrire en pourcentage.`,
      r`$1 - 0{,}75 = 0{,}25$ : le risque instantané est réduit de **$25$ %**.

La phrase complète est : « À chaque instant du suivi, parmi les patients encore en vie, le risque instantané de décès est réduit de $25$ % dans le groupe traité. »`),
    M(5, 1, 'Le vocabulaire de la survie', 'Connaître le vocabulaire', 'On suit des patients après une opération. L\'événement étudié est la rechute.', [
      ['Un patient qui n\'a pas rechuté à la date de point est censuré.', true, 'On sait seulement que son délai de rechute dépasse sa durée de suivi. C\'est un exclu-vivant.'],
      ['Un patient censuré est un patient guéri.', false, 'On ignore son avenir : il peut rechuter après la fin de son suivi.'],
      [r`$S(12)$, avec un temps en mois, est la probabilité de ne pas avoir rechuté au bout d'un an.`, true, r`Par définition, $S(t) = P(T > t)$, où $T$ est le délai avant la rechute.`],
      ['La courbe de survie descend d\'une petite marche à chaque censure.', false, 'Seuls les événements font descendre la courbe. Une censure est marquée par un petit trait.'],
      ['La date d\'origine peut être celle de l\'opération.', true, 'Elle doit être définie de la même façon pour tous. L\'opération est un bon point de départ ici.']
    ], 'Que sait-on exactement d\'un patient censuré ?', 'Il y a trois propositions justes.'),

    // ------------------------------------------------------------------ palier 2
    X(6, 2, 'Survie à dix-huit mois', 'Appliquer la méthode de Kaplan-Meier',
      r`Voici les durées de suivi de neuf patients, en mois. Le signe $+$ marque une donnée censurée.

$4$ ; $6^{+}$ ; $8$ ; $8$ ; $12^{+}$ ; $15$ ; $20^{+}$ ; $22$ ; $24^{+}$

Estimer $S(18)$ par la méthode de Kaplan-Meier.

*Arrondir au centième.*`,
      '0,48',
      'Quelles dates d\'événement précèdent dix-huit mois ? Combien de sujets sont à risque à chacune ?',
      r`Dates utiles : $4$, $8$ et $15$ mois, avec $9$, $7$ et $4$ sujets à risque.`,
      r`On garde les dates d'événement jusqu'à $18$ mois. On note $n$ le nombre de sujets à risque et $d$ le nombre d'événements.

| $t$ | À risque | $d$ | $1 - d/n$ | $S(t)$ |
|:---:|:---:|:---:|:---:|:---:|
| $4$ | $9$ | $1$ | $8/9$ | $0{,}889$ |
| $8$ | $7$ | $2$ | $5/7$ | $0{,}635$ |
| $15$ | $4$ | $1$ | $3/4$ | $0{,}476$ |

Entre $15$ et $18$ mois, aucun événement : $S(18) = S(15) = \dfrac{8}{9} \times \dfrac{5}{7} \times \dfrac{3}{4} = \dfrac{10}{21} \approx$ **$0{,}48$**.`),
    X(7, 2, 'Lire une médiane dans un tableau', 'Lire une médiane de survie',
      r`Le tableau donne une survie estimée par la méthode de Kaplan-Meier, à chaque date d'événement.

| Mois | $5$ | $9$ | $14$ | $20$ | $27$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| $S(t)$ | $0{,}90$ | $0{,}76$ | $0{,}58$ | $0{,}50$ | $0{,}41$ |

Quelle est la médiane de survie, en mois ?`,
      '20',
      'À partir de quand la moitié des patients, au moins, ont-ils eu l\'événement ?',
      r`C'est le premier temps où $S(t) \leq 0{,}5$ : l'égalité compte.`,
      r`À $14$ mois, $S = 0{,}58 > 0{,}5$. À $20$ mois, $S = 0{,}50$ : l'inégalité $S(t) \leq 0{,}5$ est vraie pour la première fois.

La médiane de survie est **$20$ mois**. Attendre $27$ mois serait une erreur : on n'exige pas que $S$ soit strictement plus petite que $0{,}5$.`),
    X(8, 2, 'Un effectif attendu', 'Calculer un effectif attendu du log-rank',
      r`On compare un groupe témoin et un groupe traité par le test du log-rank. Au quatrième mois, $30$ témoins et $45$ patients traités sont à risque. Il se produit $5$ événements en tout.

Combien d'événements attend-on dans le groupe **témoin** à cette date, si les deux survies sont identiques ?`,
      '2',
      'Si le traitement ne changeait rien, comment les événements se répartiraient-ils ?',
      r`On répartit les $5$ événements en proportion des sujets à risque : $30$ témoins sur $75$ patients.`,
      r`Sous $H_0$, les événements se répartissent comme les sujets à risque.

$$e_0 = 5 \times \frac{30}{30 + 45} = 5 \times \frac{30}{75} = 2.$$

On attend **$2$** événements chez les témoins, et $5 - 2 = 3$ chez les patients traités.`),
    X(9, 2, 'Combien de patients recruter ?', 'Tenir compte des perdus de vue',
      r`Un calcul d'effectif montre qu'il faut $510$ patients **analysables** par groupe. L'équipe prévoit $15$ % de perdus de vue.

Combien de patients faut-il inclure par groupe ?`,
      '600',
      'Quelle part des patients inclus restera analysable ?',
      r`On cherche $N$ tel que $0{,}85 \times N = 510$.`,
      r`Il reste $100 - 15 = 85$ % des patients inclus. On résout $0{,}85 \times N = 510$ :

$$N = \frac{510}{0{,}85} = 600.$$

Il faut inclure **$600$ patients** par groupe. Ajouter $15$ % à $510$ donnerait environ $587$, et $85$ % de $587$ font $499$ : il en manquerait.`),
    Q(10, 2, 'Qui compter, et dans quel groupe ?', 'Choisir la population d\'analyse',
      r`Dans un essai de supériorité, un patient est tiré au sort dans le groupe traité. Il arrête le traitement au bout de deux semaines à cause de vertiges. L'analyse principale est en **intention de traiter**.

Que fait-on de ce patient ?`,
      ['On le garde dans le groupe traité.', 'On le compte dans le groupe témoin.', 'On le retire de l\'analyse.', 'On le remplace par un nouveau patient.'], 0,
      'Dans cette analyse, qu\'est-ce qui décide du groupe d\'un patient ?', 'Le groupe est celui du tirage au sort, quoi qu\'il se passe ensuite.',
      r`En intention de traiter, chaque patient est analysé dans le groupe où le tirage au sort l'a placé. Ce patient reste donc dans le **groupe traité**.

Le compter chez les témoins ou le retirer romprait la comparabilité créée par le tirage au sort. Son abandon est d'ailleurs une information : le traitement est mal supporté.`),

    // ------------------------------------------------------------------ palier 3
    X(11, 3, 'La statistique du log-rank', 'Réaliser un test du log-rank',
      r`À la fin d'un essai, on a additionné les effectifs sur toutes les dates d'événement.

| Groupe | Observés $O$ | Attendus $E$ |
|:---|:---:|:---:|
| Témoin | $30$ | $20$ |
| Traité | $15$ | $25$ |

Calculer la statistique $\chi^{2} = \sum \dfrac{(O-E)^{2}}{E}$ du test du log-rank.`,
      '9',
      'La somme porte sur les deux groupes.', r`L'écart $O - E$ vaut $10$ dans un groupe et $-10$ dans l'autre.`,
      r`$$\chi^{2} = \frac{(30-20)^{2}}{20} + \frac{(15-25)^{2}}{25} = 5 + 4 = 9.$$

La statistique vaut **$9$**. Comme $9 > 3{,}84$, on rejette $H_0$ au risque $5$ % : les courbes de survie diffèrent. Les patients traités ont eu moins d'événements qu'attendu, donc la différence est en leur faveur.

**Contrôle.** Les deux totaux sont égaux : $30 + 15 = 20 + 25 = 45$ événements.`),
    X(12, 3, 'Nombre de sujets à traiter, en intention de traiter', 'Calculer un NNT',
      r`Un essai compare deux groupes de $400$ patients pendant trois ans.

| | Patients | Événements |
|:---|:---:|:---:|
| Traités, protocole suivi | $320$ | $16$ |
| Traités, traitement arrêté | $80$ | $16$ |
| Témoins | $400$ | $52$ |

Calculer le nombre de sujets à traiter pendant trois ans pour éviter un événement, en **intention de traiter**.`,
      '20',
      'Quels patients faut-il compter dans le groupe traité ?', r`$R_1 = \dfrac{16 + 16}{400}$, puis $NNT = \dfrac{1}{R_0 - R_1}$.`,
      r`En intention de traiter, on garde les $400$ patients du groupe traité.

• $R_1 = \dfrac{16 + 16}{400} = \dfrac{32}{400} = 8$ %.
• $R_0 = \dfrac{52}{400} = 13$ %.
• $RAR = 13 - 8 = 5$ points, donc $NNT = \dfrac{1}{0{,}05} =$ **$20$**.

En per protocole, on aurait trouvé $\dfrac{16}{320} = 5$ % et un $NNT$ de $12{,}5$, donc $13$. Ce résultat est trop flatteur : il oublie les patients qui ont arrêté.`),
    M(13, 3, 'Lire les résultats d\'une analyse de survie', 'Interpréter un hazard ratio',
      r`Essai randomisé fictif, critère principal : décès. $HR$ (traité sur témoin) $= 0{,}65$, intervalle de confiance à $95$ % : $[0{,}48 ; 0{,}88]$. Médianes de survie : $11$ mois (témoin) et $15$ mois (traité). Les courbes ne se croisent pas, et on suppose les risques proportionnels.`, [
        [r`L'effet est significatif au risque $5$ %.`, true, r`L'intervalle de confiance ne contient pas $1$, la valeur « aucun effet ».`],
        [r`À chaque instant, le risque instantané de décès des patients traités encore en vie est réduit de $35$ %.`, true, r`$1 - 0{,}65 = 0{,}35$. C'est la lecture correcte d'un $HR$.`],
        [r`À la fin de l'étude, il y a eu $35$ % de décès en moins dans le groupe traité.`, false, r`Un $HR$ n'est pas un rapport de risques cumulés. Il faut les survies à une date donnée pour comparer les nombres de décès.`],
        [r`La médiane du groupe traité se déduit du $HR$ : $11 \div 0{,}65$.`, false, r`$11 \div 0{,}65 \approx 16{,}9$, et la médiane observée est $15$ mois. Un $HR$ n'est pas un rapport de médianes.`],
        [r`Les données restent compatibles avec une réduction du risque instantané de $12$ % seulement.`, true, r`La borne la moins favorable est $0{,}88$, soit une réduction de $12$ %.`]
      ], r`Chercher d'abord si l'intervalle contient $1$, puis traduire chaque borne en réduction.`, 'Il y a trois propositions justes.'),
    X(14, 3, 'Six sous-groupes', 'Évaluer le risque des comparaisons multiples',
      r`Un traitement n'a en réalité aucun effet. Les auteurs d'un essai le testent dans $6$ sous-groupes de patients distincts, chaque test étant fait au risque $5$ %. On suppose les six tests indépendants.

Quelle est la probabilité, en pourcentage, d'obtenir au moins un résultat significatif ?

*Arrondir à l'unité.*`,
      '26',
      'Passer par l\'événement contraire : aucun des tests n\'est significatif.', r`Chaque test a une probabilité $0{,}95$ de ne pas être significatif.`,
      r`La probabilité qu'aucun test ne soit significatif est $0{,}95^{6} \approx 0{,}7351$.

$$1 - 0{,}95^{6} \approx 0{,}2649.$$

Il y a environ **$26$ %** de risque de déclarer à tort un effet dans au moins un sous-groupe. C'est pourquoi un résultat trouvé dans un seul sous-groupe doit être confirmé par un autre essai.`),
    Q(15, 3, 'Des courbes qui se croisent', 'Vérifier l\'hypothèse des risques proportionnels',
      r`Dans un essai, la courbe de survie du groupe opéré est d'abord **sous** celle du groupe traité par médicaments. Les courbes se croisent nettement à $8$ mois, puis celle du groupe opéré reste au-dessus. Les effectifs sont grands.

Quelle conclusion est la plus correcte ?`,
      ['L\'effet change avec le temps : un seul hazard ratio ne le résume pas.', 'Les courbes se croisent, donc les deux traitements ont le même effet.', 'Le hazard ratio vaut 1 pendant tout le suivi.', 'L\'opération est meilleure, car sa courbe finit au-dessus.'], 0,
      'Quelle hypothèse fait-on quand on donne un seul hazard ratio ?', 'Les risques proportionnels supposent un rapport constant entre les deux risques instantanés.',
      r`Avant $8$ mois, les patients opérés vont moins bien, sans doute à cause du risque de l'opération. Ensuite, ils vont mieux. Le rapport des risques instantanés **change avec le temps** : les risques ne sont pas proportionnels, et un $HR$ unique masquerait cette évolution.

Se croiser ne veut pas dire être identiques. Et dire « l'opération est meilleure » oublie les décès plus nombreux du début : la décision dépend de la situation du patient.`,
      ['', r`Se croiser en un point ne veut pas dire être confondues : comparer les deux courbes avant, puis après $8$ mois.`,
        r`Un $HR$ égal à $1$ pendant tout le suivi donnerait des courbes confondues. Ici, l'une est d'abord nettement sous l'autre.`,
        r`Regarder seulement la fin du suivi oublie ce qui se passe avant $8$ mois : quel groupe a alors le plus de décès ?`]),

    // ------------------------------------------------------------------ palier 4
    X(16, 4, 'Retrouver les patients censurés', 'Remonter un tableau de Kaplan-Meier',
      r`Extrait d'un tableau de Kaplan-Meier :

| Mois | À risque | Événements | $S(t)$ |
|:---:|:---:|:---:|:---:|
| $10$ | $25$ | $2$ | $0{,}80$ |
| $13$ | effacé | $2$ | $0{,}72$ |

Combien de patients ont été censurés à partir du dixième mois et avant le treizième ?`,
      '3',
      'Retrouver d\'abord le nombre de sujets à risque au treizième mois.', r`$\dfrac{0{,}72}{0{,}80} = 0{,}9 = 1 - \dfrac{2}{n}$.`,
      r`**Sujets à risque au mois $13$.** $\dfrac{0{,}72}{0{,}80} = 0{,}9$. Donc $1 - \dfrac{2}{n} = 0{,}9$, soit $\dfrac{2}{n} = 0{,}1$ et $n = 20$.

**Bilan entre les deux dates.** Juste avant le mois $10$, il y avait $25$ sujets à risque. Il s'est produit $2$ événements, il en restait $23$. Il n'y en a plus que $20$ au mois $13$.

Les $23 - 20 =$ **$3$** autres patients ont été censurés.`),
    X(17, 4, 'Du hazard ratio au risque relatif', 'Relier hazard ratio et risque relatif',
      r`On suppose les risques proportionnels, avec $HR = 0{,}5$ (traité sur témoin). À trois ans, la survie du groupe témoin est $S_0 = 0{,}64$.

Calculer le risque relatif de décès à trois ans (traité sur témoin).

*Arrondir au centième.*`,
      '0,56',
      'Calculer d\'abord la survie du groupe traité à trois ans.', r`$S_1 = S_0^{\,HR} = \sqrt{0{,}64}$, puis $RR = \dfrac{1 - S_1}{1 - S_0}$.`,
      r`**Survie du groupe traité.** $S_1 = 0{,}64^{0{,}5} = \sqrt{0{,}64} = 0{,}8$.

**Risques à trois ans.** $R_1 = 1 - 0{,}8 = 0{,}2$ et $R_0 = 1 - 0{,}64 = 0{,}36$.

**Risque relatif.** $RR = \dfrac{0{,}2}{0{,}36} \approx$ **$0{,}56$**.

Le $RR$ est différent du $HR$ ($0{,}5$). L'écart grandit quand l'événement devient fréquent.`),
    X(18, 4, 'Le scénario le plus défavorable', 'Tester l\'effet des perdus de vue',
      r`Un essai compare deux groupes de $250$ patients. Les perdus de vue ont été comptés sans événement.

| | Événements | Perdus de vue |
|:---|:---:|:---:|
| Traités | $30$ | $20$ |
| Témoins | $45$ | $10$ |

On imagine le pire pour le traitement : tous les perdus de vue du groupe traité ont eu l'événement, et aucun chez les témoins. Calculer alors la réduction absolue du risque $R_0 - R_1$, en points de pourcentage.

*La réponse peut être négative.*`,
      '-2',
      'Combien d\'événements y aurait-il dans chaque groupe avec cette hypothèse ?', r`Traités : $30 + 20$ événements sur $250$. Témoins : $45$ sur $250$.`,
      r`$R_1 = \dfrac{30 + 20}{250} = 20$ % et $R_0 = \dfrac{45}{250} = 18$ %.

$R_0 - R_1 = 18 - 20 =$ **$-2$ points**.

L'essai annonçait $\dfrac{45}{250} - \dfrac{30}{250} = 0{,}18 - 0{,}12 = 0{,}06$, soit $6$ points de réduction. Dans le pire scénario, le traitement semble même nuisible. La conclusion dépend donc trop des patients perdus de vue.`),
    X(19, 4, 'La borne qui décide', 'Conclure un essai de non-infériorité',
      r`Un essai de non-infériorité compare un nouveau traitement à la référence, avec $900$ patients par groupe. Le taux d'échec est $11$ % avec le nouveau traitement et $10$ % avec la référence. La marge, fixée avant l'essai, est de $4$ points.

L'erreur standard de la différence est $\sqrt{\dfrac{0{,}11 \times 0{,}89}{900} + \dfrac{0{,}10 \times 0{,}90}{900}}$.

Calculer la borne **supérieure** de l'intervalle de confiance à $95$ % de la différence d'échec (nouveau moins référence), en points de pourcentage.

*Arrondir au dixième.*`,
      '3,8',
      'La différence observée est d\'un point. Quelle marge d\'erreur faut-il lui ajouter ?', r`Borne supérieure $=$ différence $+ 1{,}96 \times$ erreur standard.`,
      r`L'erreur standard vaut $\sqrt{0{,}0001088 + 0{,}0001} \approx 0{,}01445$, et $1{,}96 \times 0{,}01445 \approx 0{,}0283$.

Borne supérieure : $0{,}01 + 0{,}0283 = 0{,}0383$, soit **$3{,}8$ points**.

$3{,}8 < 4$ : même dans le cas le plus défavorable de l'intervalle, la perte reste sous la marge. On conclut à la non-infériorité, de justesse. On vérifie que l'analyse per protocole dit la même chose.`),
    M(20, 4, 'Juger la conclusion d\'un essai', 'Critiquer un essai clinique',
      r`Essai fictif, randomisé, en double aveugle, en intention de traiter, avec $300$ patients par groupe suivis un an. Critère principal, les décès : $30$ dans le groupe témoin et $24$ dans le groupe traité, $p = 0{,}39$. Parmi dix critères secondaires, la qualité du sommeil est meilleure dans le groupe traité, $p = 0{,}04$. Conclusion des auteurs : « Le traitement est efficace. »`, [
        [r`Le critère principal n'est pas significatif : la conclusion des auteurs n'est pas justifiée.`, true, r`$p = 0{,}39 > 0{,}05$. L'essai se juge sur son critère principal.`],
        [r`L'essai prouve que le traitement ne change pas la mortalité.`, false, r`Ne pas mettre en évidence une différence n'est pas prouver son absence : l'essai manque peut-être de puissance.`],
        [r`Avec dix critères secondaires testés à $5$ %, un résultat significatif par hasard n'a rien de surprenant.`, true, r`Si les tests sont indépendants et sans aucun effet réel, la probabilité d'en obtenir au moins un est $1 - 0{,}95^{10} \approx 40$ %.`],
        [r`Le risque de décès observé est de $10$ % chez les témoins et de $8$ % chez les traités.`, true, r`$\dfrac{30}{300} = 10$ % et $\dfrac{24}{300} = 8$ %.`],
        [r`Le tirage au sort et le double aveugle garantissent que la conclusion des auteurs est juste.`, false, r`Ils protègent la comparaison des biais, mais n'autorisent pas à changer de critère après coup.`]
      ], 'Sur quel critère un essai doit-il être jugé ?', 'Il y a trois propositions justes.')
  ];

  window.MATHS_DS_BANK['pass-12'] = [
    {
      id: 'pass-12-ds-01', title: 'Des dates de consultation à la survie', difficulty: 1, points: 4, calculator: true,
      statement: r`Six patients sont opérés d'une hernie. On étudie le délai avant une rechute. La date de point est le 1er janvier 2025. Pour chaque patient, le tableau donne la date de l'opération et la dernière information connue. Les données sont fictives.

| Patient | Opération | Dernière information |
|:---:|:---:|:---|
| A | 1er janvier 2022 | rechute le 1er juin 2022 |
| B | 1er avril 2022 | rechute le 1er avril 2023 |
| C | 1er juillet 2022 | pas de rechute au 1er janvier 2025 |
| D | 1er octobre 2022 | pas de rechute au 1er juin 2023, puis plus de nouvelles |
| E | 1er janvier 2023 | rechute le 1er septembre 2024 |
| F | 1er juillet 2023 | pas de rechute au 1er janvier 2025 |

1. Quelle est la date d'origine de chaque patient ? Quel est l'événement étudié ?
2. Calculer la durée de suivi de chaque patient, en mois. Marquer d'un signe $+$ les durées censurées, et préciser pour chacune s'il s'agit d'un exclu-vivant ou d'un perdu de vue.
3. Un étudiant calcule la durée moyenne des trois rechutes. Quelle valeur trouve-t-il ? Pourquoi ce nombre est-il trompeur ?
4. Donner le nombre de sujets à risque à chaque date de rechute, puis les valeurs de $S(t)$ par la méthode de Kaplan-Meier.
5. On apprend que le patient D ne vient plus parce qu'il souffre trop pour se déplacer. Quelle hypothèse de la méthode est alors en danger ? Dans quel sens la courbe risque-t-elle de se tromper ?`,
      solution: r`**1.** La date d'origine est la date de l'opération, propre à chaque patient. L'événement est la rechute de la hernie.

**2.** On compte de l'opération à la dernière information.

| Patient | Durée (mois) | Fin du suivi |
|:---:|:---:|:---|
| A | $5$ | rechute |
| B | $12$ | rechute |
| C | $30^{+}$ | exclu-vivant |
| D | $8^{+}$ | perdu de vue |
| E | $20$ | rechute |
| F | $18^{+}$ | exclu-vivant |

C et F n'ont pas rechuté à la date de point. D a disparu avant cette date.

**3.** $\dfrac{5 + 12 + 20}{3} \approx 12{,}3$ mois. Ce nombre oublie les trois patients qui n'ont pas rechuté pendant leur suivi. Leur délai de rechute, s'il existe, est plus long que $8$, $18$ et $30$ mois. La moyenne des seules rechutes est donc trop courte.

**4.** Durées rangées : $5$ ; $8^{+}$ ; $12$ ; $18^{+}$ ; $20$ ; $30^{+}$. On note $n$ le nombre de sujets à risque et $d$ le nombre de rechutes.

| $t$ | À risque | $d$ | $1 - d/n$ | $S(t)$ |
|:---:|:---:|:---:|:---:|:---:|
| $5$ | $6$ | $1$ | $5/6$ | $0{,}833$ |
| $12$ | $4$ | $1$ | $3/4$ | $0{,}625$ |
| $20$ | $2$ | $1$ | $1/2$ | $0{,}3125$ |

À $12$ mois, on a retiré A (rechute) et D (censuré). À $20$ mois, on a aussi retiré B et F.

**5.** La censure doit être **non informative** : un patient censuré doit avoir le même risque, pour la suite, que ceux qui restent. Si D disparaît parce qu'il souffre, il est peut-être en train de rechuter. Son risque est plus élevé que celui des autres. En le retirant, on garde les patients qui vont le mieux : la courbe risque d'être **trop optimiste**.

**Erreur fréquente.** Compter la durée de D jusqu'à la date de point ($27$ mois). On supposerait qu'il n'a pas rechuté entre-temps, alors qu'on n'en sait rien.`
    },
    {
      id: 'pass-12-ds-02', title: 'Durée de vie d\'une prothèse', difficulty: 2, points: 6, calculator: true,
      statement: r`On suit douze patients porteurs d'un nouveau modèle de prothèse. L'événement étudié est le remplacement de la prothèse. Voici les durées de suivi en mois ; le signe $+$ marque une donnée censurée, que l'on suppose non informative. Les données sont fictives.

$4$ ; $7^{+}$ ; $9$ ; $9$ ; $13$ ; $15^{+}$ ; $18$ ; $18^{+}$ ; $22$ ; $26^{+}$ ; $30^{+}$ ; $30^{+}$

1. Dresser le tableau de Kaplan-Meier : dates d'événement, sujets à risque, événements, probabilité conditionnelle, $S(t)$. Arrondir $S(t)$ au millième.
2. À $18$ mois, un remplacement et une censure ont la même date. Expliquer le nombre de sujets à risque retenu.
3. Tracer la courbe de survie de la prothèse, avec les censures.
4. Lire la survie à un an et la médiane. Écrire une phrase d'interprétation pour chacune.
5. Un vendeur affirme : « Six prothèses sur douze ont été remplacées, donc la survie à $30$ mois est de $50$ %. » Quelle est l'erreur ? Quelle valeur donne la méthode de Kaplan-Meier ?
6. Combien de patients sont encore à risque à $26$ mois ? Que peut-on en déduire sur la fin de la courbe ?`,
      solution: r`**1.** On note $n$ le nombre de sujets à risque et $d$ le nombre de remplacements à chaque date.

| $t$ | À risque | $d$ | $1 - d/n$ | $S(t)$ |
|:---:|:---:|:---:|:---:|:---:|
| $4$ | $12$ | $1$ | $11/12$ | $0{,}917$ |
| $9$ | $10$ | $2$ | $8/10$ | $0{,}733$ |
| $13$ | $8$ | $1$ | $7/8$ | $0{,}642$ |
| $18$ | $6$ | $1$ | $5/6$ | $0{,}535$ |
| $22$ | $4$ | $1$ | $3/4$ | $0{,}401$ |

**2.** Le patient censuré à $18$ mois était encore suivi juste avant cette date. Il compte donc parmi les sujets à risque : ce sont les six patients dont la durée est au moins $18$ mois ($18$ ; $18^{+}$ ; $22$ ; $26^{+}$ ; $30^{+}$ ; $30^{+}$).

**3.** Une marche à chaque date de remplacement, un petit trait vertical à chaque censure.

<svg class="geo-svg-figure" viewBox="0 0 440 256" width="440" height="256" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de survie de la prothèse, en escalier. Elle vaut 1 au départ, 0,917 à partir de 4 mois, 0,733 à partir de 9 mois, 0,642 à partir de 13 mois, 0,535 à partir de 18 mois et 0,401 à partir de 22 mois. Des censures sont marquées à 7, 15, 18, 26 et 30 mois. La médiane se lit à 22 mois." xmlns="http://www.w3.org/2000/svg"><line x1="50" y1="214" x2="422" y2="214" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="218.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="50" y1="168.5" x2="422" y2="168.5" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="173" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,25</text><line x1="50" y1="123" x2="422" y2="123" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="127.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,5</text><line x1="50" y1="77.5" x2="422" y2="77.5" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="82" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,75</text><line x1="50" y1="32" x2="422" y2="32" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="36.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="50" y1="214" x2="50" y2="219" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="50" y="233" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="124.4" y1="214" x2="124.4" y2="219" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="124.4" y="233" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="198.8" y1="214" x2="198.8" y2="219" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="198.8" y="233" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><line x1="273.2" y1="214" x2="273.2" y2="219" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="273.2" y="233" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">18</text><line x1="347.6" y1="214" x2="347.6" y2="219" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="347.6" y="233" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">24</text><line x1="422" y1="214" x2="422" y2="219" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="422" y="233" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">30</text><line x1="50" y1="214" x2="422" y2="214" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="50" y1="214" x2="50" y2="32" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="8" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">part des prothèses non remplacées</text><text x="422" y="250" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">mois</text><path d="M50,32 L99.6,32 L99.6,47.2 L161.6,47.2 L161.6,80.5 L211.2,80.5 L211.2,97.2 L273.2,97.2 L273.2,116.7 L322.8,116.7 L322.8,141 L422,141" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="136.8" y1="40.2" x2="136.8" y2="54.2" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="236" y1="90.2" x2="236" y2="104.2" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="273.2" y1="109.7" x2="273.2" y2="123.7" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="372.4" y1="134" x2="372.4" y2="148" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="422" y1="134" x2="422" y2="148" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="322.8" y1="141" x2="322.8" y2="214" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="316.8" y="204" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-size="13" font-weight="700" font-family="system-ui, sans-serif">médiane : 22 mois</text></svg>

**4.** À $12$ mois, la dernière marche est celle de $9$ mois : $S(12) \approx 0{,}733$. On estime que $73$ % des prothèses n'ont pas été remplacées au bout d'un an.
La première date où $S(t) \leq 0{,}5$ est $22$ mois : c'est la médiane. On estime que la moitié des prothèses, au moins, ont été remplacées au bout de $22$ mois.

**5.** Le vendeur fait comme si les six patients censurés avaient été suivis jusqu'à $30$ mois sans remplacement. C'est faux : l'un d'eux n'a été suivi que $7$ mois. La méthode de Kaplan-Meier donne $S(30) = S(22) \approx 0{,}401$, soit $40$ % : les $50$ % du vendeur sont trop optimistes.

**6.** Il reste $3$ patients à risque à $26$ mois. La fin de la courbe repose sur très peu de monde : un seul remplacement de plus la ferait chuter d'un tiers. On ne tire donc aucune conclusion solide au-delà de deux ans.`
    },
    {
      id: 'pass-12-ds-03', title: 'Comparer deux courbes par le test du log-rank', difficulty: 3, points: 7, calculator: true,
      statement: r`Un essai randomisé fictif compare deux groupes de $40$ patients. L'événement est le décès, relevé tous les six mois. Le tableau donne, à chaque date, le nombre de sujets à risque ($n_0$ témoins, $n_1$ traités) et le nombre de décès ($d_0$ chez les témoins, $d_1$ chez les traités).

| Mois | $n_0$ | $d_0$ | $n_1$ | $d_1$ |
|:---:|:---:|:---:|:---:|:---:|
| $6$ | $40$ | $8$ | $40$ | $3$ |
| $12$ | $30$ | $7$ | $36$ | $4$ |
| $18$ | $20$ | $5$ | $30$ | $2$ |
| $24$ | $12$ | $3$ | $24$ | $3$ |

1. Combien de patients ont été censurés dans le groupe témoin entre le sixième et le douzième mois ?
2. Calculer la survie estimée à $24$ mois dans chaque groupe, au millième. Donner la médiane de chaque groupe, si elle est atteinte.
3. Énoncer l'hypothèse nulle du test du log-rank. Calculer les effectifs attendus dans le groupe témoin à chaque date, puis au total.
4. En déduire l'effectif attendu dans le groupe traité, puis la statistique $\chi^{2}$. Conclure au risque $5$ %.
5. Un logiciel donne $HR = 0{,}41$ (traité sur témoin), avec un intervalle de confiance à $95$ % de $[0{,}21 ; 0{,}79]$. Ce résultat est-il cohérent avec la question 4 ? Écrire une phrase qui interprète correctement ce $HR$.
6. Un journaliste écrit : « Avec ce traitement, on vit $2{,}4$ fois plus longtemps, car $1 \div 0{,}41 \approx 2{,}4$. » Corriger cette phrase.`,
      solution: r`**1.** Il y avait $40$ témoins à risque et $8$ décès au sixième mois : il en restait $32$. Au douzième mois, il n'y a que $30$ sujets à risque. Donc $32 - 30 = 2$ patients ont été censurés.

**2.** On multiplie les probabilités conditionnelles.

| Mois | Témoin : $S(t)$ | Traité : $S(t)$ |
|:---:|:---:|:---:|
| $6$ | $32/40 = 0{,}8$ | $37/40 = 0{,}925$ |
| $12$ | $0{,}8 \times 23/30 \approx 0{,}613$ | $0{,}925 \times 32/36 \approx 0{,}822$ |
| $18$ | $0{,}613 \times 15/20 \approx 0{,}46$ | $0{,}822 \times 28/30 \approx 0{,}767$ |
| $24$ | $0{,}46 \times 9/12 = 0{,}345$ | $0{,}767 \times 21/24 \approx 0{,}671$ |

À $24$ mois : $0{,}345$ chez les témoins et $0{,}671$ chez les traités.
Médiane du groupe témoin : $18$ mois, première date où $S(t) \leq 0{,}5$. Médiane du groupe traité : non atteinte.

**3.** $H_0$ : les deux fonctions de survie sont identiques dans la population. Sous $H_0$, les décès se répartissent en proportion des sujets à risque.

| Mois | Décès | Attendus (témoins) |
|:---:|:---:|:---:|
| $6$ | $11$ | $11 \times 40/80 = 5{,}5$ |
| $12$ | $11$ | $11 \times 30/66 = 5$ |
| $18$ | $7$ | $7 \times 20/50 = 2{,}8$ |
| $24$ | $6$ | $6 \times 12/36 = 2$ |

Total : $E_0 = 5{,}5 + 5 + 2{,}8 + 2 = 15{,}3$.

**4.** Il y a $11 + 11 + 7 + 6 = 35$ décès en tout, dont $O_0 = 23$ chez les témoins et $O_1 = 12$ chez les traités. Donc $E_1 = 35 - 15{,}3 = 19{,}7$.

$$\chi^{2} = \frac{(23 - 15{,}3)^{2}}{15{,}3} + \frac{(12 - 19{,}7)^{2}}{19{,}7}.$$

On trouve $\chi^{2} \approx 3{,}875 + 3{,}010 \approx 6{,}88$. Or $6{,}88 > 3{,}84$ : on rejette $H_0$ au risque $5$ %. Les survies diffèrent, et les patients traités ont eu moins de décès qu'attendu.

**5.** Oui, c'est cohérent : l'intervalle ne contient pas $1$, donc l'effet est significatif au risque $5$ %, et $HR < 1$ est en faveur du traitement.
Interprétation : « À chaque instant du suivi, parmi les patients encore en vie, le risque instantané de décès est réduit de $59$ % dans le groupe traité. » Cette phrase suppose des risques proportionnels. L'intervalle est large : la réduction est comprise entre $21$ % et $79$ %.

**6.** Un $HR$ compare des risques instantanés, pas des durées de vie. Ici, on ne peut même pas comparer les médianes, car celle du groupe traité n'est pas atteinte. Phrase juste : « À deux ans, on estime que $67$ % des patients traités sont en vie, contre $35$ % des témoins. »

**Erreur fréquente.** Garder $40/80$ à toutes les dates pour les effectifs attendus. La proportion de témoins parmi les sujets à risque change à chaque date.`
    },
    {
      id: 'pass-12-ds-04', title: 'Le même essai, trois analyses', difficulty: 3, points: 7, calculator: true,
      statement: r`Un essai fictif, randomisé et en double aveugle, compare un médicament M à un placebo. Il comprend $600$ patients par groupe, suivis deux ans. Le critère principal est la survenue d'une complication.

| | Patients | Complications connues |
|:---|:---:|:---:|
| Groupe M, protocole suivi | $480$ | $36$ |
| Groupe M, traitement arrêté | $90$ | $27$ |
| Groupe M, perdus de vue | $30$ | inconnu |
| Groupe placebo, protocole suivi | $570$ | $90$ |
| Groupe placebo, perdus de vue | $30$ | inconnu |

1. Avant l'essai, l'équipe avait calculé qu'il fallait $570$ patients analysables par groupe, et prévu $5$ % de perdus de vue. Retrouver l'effectif de $600$. Citer deux choix qui auraient obligé à recruter davantage.
2. **Analyse en intention de traiter.** Les perdus de vue sont comptés sans complication. Calculer les deux risques, la réduction absolue, la réduction relative et le nombre de sujets à traiter.
3. L'erreur standard de $R_0 - R_1$ est $\sqrt{\dfrac{R_0(1-R_0)}{600} + \dfrac{R_1(1-R_1)}{600}}$. Calculer l'intervalle de confiance à $95$ % de la réduction absolue. L'effet est-il significatif au risque $5$ % ?
4. **Analyse per protocole.** Calculer les deux risques et la réduction relative. Pourquoi le résultat est-il plus favorable ? Comparer le risque des patients qui ont arrêté à celui des autres patients du groupe M.
5. **Scénario le plus défavorable.** Tous les perdus de vue du groupe M ont eu une complication, et aucun dans le groupe placebo. Recalculer les risques. Que devient l'effet ?
6. Rédiger une conclusion de trois ou quatre phrases, honnête, pour un médecin.`,
      solution: r`**1.** On cherche $N$ tel que $0{,}95 \times N = 570$ : $N = \dfrac{570}{0{,}95} = 600$. Il aurait fallu recruter davantage, par exemple, en cherchant à détecter une différence plus petite, en exigeant une puissance plus grande ou un risque $\alpha$ plus faible, ou en prévoyant plus de perdus de vue.

**2.** On garde les $600$ patients de chaque groupe.
$R_1 = \dfrac{36 + 27}{600} = \dfrac{63}{600} = 10{,}5$ % et $R_0 = \dfrac{90}{600} = 15$ %.

• $RAR = 15 - 10{,}5 = 4{,}5$ points.
• $RRR = \dfrac{4{,}5}{15} = 30$ %.
• $\dfrac{1}{0{,}045} \approx 22{,}2$ : $NNT = 23$ patients à traiter pendant deux ans pour éviter une complication.

**3.** $\sqrt{\dfrac{0{,}15 \times 0{,}85}{600} + \dfrac{0{,}105 \times 0{,}895}{600}} \approx 0{,}0192$, et $1{,}96 \times 0{,}0192 \approx 0{,}0377$.
L'intervalle est $[0{,}007 ; 0{,}083]$, soit de $0{,}7$ à $8{,}3$ points. Il ne contient pas $0$ : l'effet est significatif au risque $5$ %. Mais il est mal connu : la réduction peut être très faible.

**4.** $R_1 = \dfrac{36}{480} = 7{,}5$ % et $R_0 = \dfrac{90}{570} \approx 15{,}8$ %. La réduction relative est $1 - \dfrac{0{,}075}{0{,}1579} \approx 52{,}5$ %.
Les patients qui ont arrêté ont un risque de $\dfrac{27}{90} = 30$ %, quatre fois celui des patients qui ont suivi le protocole. Ils vont beaucoup moins bien. En les retirant du seul groupe M, on ne garde que les patients les plus solides : les groupes ne sont plus comparables.

**5.** $R_1 = \dfrac{63 + 30}{600} = \dfrac{93}{600} = 15{,}5$ % et $R_0 = 15$ %. L'effet disparaît. La conclusion n'est pas solide face aux perdus de vue. Ce scénario est extrême, mais il montre qu'il faut chercher ce que ces $60$ patients sont devenus.

**6.** Par exemple : « Dans cet essai, le médicament M a fait passer le risque de complication à deux ans de $15$ % à $10{,}5$ %, en intention de traiter. Cela correspond à environ une complication évitée pour $23$ patients traités. L'intervalle de confiance est large, de $0{,}7$ à $8{,}3$ points. Comme $15$ % des patients du groupe M ont arrêté le traitement et $5$ % des patients ont été perdus de vue, ce résultat doit être confirmé, et les raisons des arrêts étudiées. »`
    },
    {
      id: 'pass-12-ds-05', title: 'Deux comptes rendus à examiner', difficulty: 4, points: 9, calculator: true,
      statement: r`Les deux parties sont indépendantes. Toutes les données sont fictives.

**Partie A. Un traitement plus simple est-il aussi bon ?**

Un nouveau traitement par comprimés est comparé à un traitement de référence par injections. L'essai de **non-infériorité** a une marge de $3$ points sur le taux d'échec, fixée à l'avance.

| Analyse | Patients par groupe | Échecs, comprimés | Échecs, injections |
|:---|:---:|:---:|:---:|
| Intention de traiter | $1\,000$ | $8{,}4$ % | $8{,}0$ % |
| Per protocole | $900$ | $8{,}9$ % | $7{,}8$ % |

On note $R_1$ le taux d'échec avec les comprimés et $R_0$ avec les injections. L'erreur standard de $R_1 - R_0$ est $\sqrt{\dfrac{R_1(1-R_1)}{n} + \dfrac{R_0(1-R_0)}{n}}$, où $n$ est le nombre de patients par groupe.

1. Pourquoi choisir la non-infériorité plutôt que la supériorité dans ce cas ?
2. Calculer l'intervalle de confiance à $95$ % de $R_1 - R_0$ en intention de traiter, en points, au dixième. Que conclut cette analyse ?
3. Même question en per protocole.
4. Pourquoi demande-t-on les deux analyses ? Que conclure de l'essai ?
5. Un lecteur dit : « La différence n'est pas significative, donc les traitements sont équivalents. » Que répondre ?

**Partie B. Un hazard ratio de 0,5**

Un essai de supériorité, en double aveugle, compare un médicament N à un placebo. On suppose les risques proportionnels, avec $HR = 0{,}5$ (médicament N sur placebo) pour le décès. La survie du groupe placebo est $0{,}64$ à un an et $0{,}16$ à trois ans.

6. Calculer la survie du groupe traité à un an et à trois ans.
7. Calculer le risque relatif de décès et le nombre de sujets à traiter, à un an puis à trois ans. Que constate-t-on ?
8. Les auteurs ont testé l'effet dans $8$ sous-groupes d'âge distincts. Dans un seul, le traitement semble nuisible, avec $p = 0{,}02$. Calculer la probabilité d'obtenir au moins un résultat avec $p \leq 0{,}05$ sur $8$ tests indépendants, sans aucun effet réel. Quel seuil la correction de Bonferroni donnerait-elle ? Conclure.
9. Le service de communication propose : « Le médicament N réduit de moitié le nombre de décès. » Écrire une phrase exacte pour le remplacer.`,
      solution: r`**Partie A**

**1.** Les comprimés sont plus simples que des injections. On n'a pas besoin qu'ils soient plus efficaces : il suffit de montrer qu'ils ne sont pas nettement moins bons.

**2.** $R_1 - R_0 = 0{,}4$ point. Erreur standard : $\sqrt{\dfrac{0{,}084 \times 0{,}916}{1\,000} + \dfrac{0{,}08 \times 0{,}92}{1\,000}} \approx 0{,}01227$, et $1{,}96 \times 0{,}01227 \approx 0{,}0240$.
L'intervalle est $[-2{,}0 ; 2{,}8]$ points. La borne supérieure est sous la marge de $3$ points : cette analyse conclut à la **non-infériorité**.

**3.** $R_1 - R_0 = 1{,}1$ point. Erreur standard : $\sqrt{\dfrac{0{,}089 \times 0{,}911}{900} + \dfrac{0{,}078 \times 0{,}922}{900}} \approx 0{,}01304$, et $1{,}96 \times 0{,}01304 \approx 0{,}0256$.
L'intervalle est $[-1{,}5 ; 3{,}7]$ points. Il dépasse $3$ points : cette analyse ne permet **pas** de conclure à la non-infériorité.

**4.** En intention de traiter, les patients qui arrêtent leur traitement rapprochent les deux groupes. La différence diminue, ce qui favorise à tort une conclusion de non-infériorité. L'analyse per protocole corrige ce défaut, mais elle perd l'équilibre du tirage au sort. On demande donc que les deux concluent dans le même sens. Ici, elles divergent : la non-infériorité **n'est pas établie de façon convaincante**.

**5.** Ne pas trouver de différence significative n'est pas prouver l'égalité. En per protocole, l'intervalle contient $0$, mais aussi $3{,}7$ points d'échecs en plus : une perte plus grande que celle qu'on avait jugée acceptable reste possible.

**Partie B**

**6.** Avec des risques proportionnels, $S_1 = S_0^{\,0{,}5} = \sqrt{S_0}$.
À un an : $\sqrt{0{,}64} = 0{,}8$. À trois ans : $\sqrt{0{,}16} = 0{,}4$.

**7.**

| | $R_0$ | $R_1$ | $RR$ | $RAR$ | $NNT$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| Un an | $0{,}36$ | $0{,}20$ | $0{,}56$ | $0{,}16$ | $6{,}25$, donc $7$ |
| Trois ans | $0{,}84$ | $0{,}60$ | $0{,}71$ | $0{,}24$ | $4{,}2$, donc $5$ |

Le $HR$ reste égal à $0{,}5$, mais le risque relatif et le $NNT$ dépendent de la date. Ils n'ont de sens qu'avec une durée.

**8.** $1 - 0{,}95^{8} \approx 0{,}34$ : une chance sur trois environ d'obtenir au moins un résultat « significatif » par hasard. La correction de Bonferroni donne le seuil $\dfrac{0{,}05}{8} = 0{,}00625$. Or $0{,}02 > 0{,}00625$ : ce résultat isolé n'est pas convaincant. C'est au mieux une piste à étudier dans un autre essai.

**9.** La phrase est fausse : à trois ans, il y a $60$ % de décès contre $84$ %, ce n'est pas la moitié. Par exemple : « À trois ans, $40$ % des patients traités sont en vie, contre $16$ % sous placebo. À chaque instant du suivi, le risque instantané de décès des patients encore en vie est réduit de moitié. »`
    }
  ];
})();
