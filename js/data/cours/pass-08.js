/**
 * Cours pass-08 : épidémiologie, essais cliniques, survie. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-08'] = {
    title: 'PA-08 : Épidémiologie : prévalence, incidence, risque relatif et odds ratio',
    domain: 'Épidémiologie',
    intro: r`Une étude montre que les buveurs de café ont trois fois plus de maladies respiratoires. Le café est-il dangereux ? Peut-être pas : les buveurs de café fument plus souvent.

**La question du chapitre :** comment mesurer un risque, comparer deux groupes, et savoir si la comparaison est honnête ? Le calcul est simple. Le plus difficile est de savoir **comment** les données ont été recueillies.`,
    prerequis: [{ id: 'pass-02', pour: 'probabilités conditionnelles' }, { id: 'pass-06', pour: 'intervalle de confiance' }, { id: 'pass-07', pour: 'risques, puissance, valeur p' }],
    objectives: [
      'Calculer une prévalence, une incidence cumulée et un taux d\'incidence.',
      'Distinguer étude transversale, cohorte, cas-témoins et essai randomisé.',
      'Calculer et interpréter un risque relatif, un odds ratio, une différence de risques et un NNT.',
      'Reconnaître un biais et un facteur de confusion.',
      'Décrire les principes d\'un essai clinique : tirage au sort, aveugle, intention de traiter.',
      'Lire une courbe de survie de Kaplan-Meier et une médiane de survie.'
    ],
    keyPoints: [
      {
        title: '1. Prévalence et incidence : photo ou film ?',
        content: r`:::idee
La prévalence est une **photo** : combien de malades aujourd'hui ? L'incidence est un **film** : combien de nouveaux malades pendant l'année ?
:::

:::definition
• **Prévalence** : proportion de malades dans une population, à un instant donné.
• **Incidence cumulée** : proportion de **nouveaux** cas, pendant une période, parmi les personnes indemnes au départ.
• **Taux d'incidence** : nombre de nouveaux cas divisé par le temps de suivi total, en **personnes-années**.
:::

:::exemple Une ville de 10 000 habitants
Au 1er janvier, $200$ habitants sont diabétiques : la prévalence est $\dfrac{200}{10\,000} = 2$ %. Dans l'année, $49$ des $9\,800$ autres le deviennent : l'incidence cumulée est $\dfrac{49}{9\,800} = 0{,}5$ % en un an.
:::

:::exemple Personnes-années
Trois personnes sont suivies pendant $2$, $3$ et $5$ ans : cela fait $10$ personnes-années. Si une seule tombe malade, le taux est $\dfrac{1}{10} = 0{,}1$ cas par personne-année.
:::

:::propriete Lien entre les deux
En situation stable, et pour une maladie peu fréquente, on note $P$ la prévalence, $I$ le taux d'incidence et $d$ la durée moyenne de la maladie :
$$P \approx I \times d.$$
:::

:::question Un nouveau traitement prolonge la vie des malades sans les guérir. Que devient la prévalence ?
Elle **augmente** : les malades vivent plus longtemps, donc ils sont plus nombreux à un instant donné. L'incidence, elle, ne change pas.
:::`
      },
      {
        title: '2. Quatre façons d\'étudier un lien',
        content: r`On cherche un lien entre une **exposition** (tabac, traitement…) et une **maladie**.

<svg class="geo-svg-figure" viewBox="0 0 440 230" width="440" height="230" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux schémas. Cohorte : on part de sujets exposés et non exposés, on les suit et on compte les malades. Cas-témoins : on part de malades, les cas, et de non-malades, les témoins, et on recherche leur exposition passée." xmlns="http://www.w3.org/2000/svg"><text x="8" y="18" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="15" font-weight="700" font-family="system-ui, sans-serif">Cohorte : de l'exposition vers la maladie</text><rect x="10" y="30" width="130" height="30" rx="6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="75" y="50" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">exposés</text><rect x="10" y="70" width="130" height="30" rx="6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="75" y="90" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">non exposés</text><line x1="148" y1="45" x2="258" y2="45" stroke="var(--text-main, #0f172a)" stroke-width="2"/><path d="M262,45 L254.7,41.7 L254.7,48.3 Z" fill="var(--text-main, #0f172a)"/><line x1="148" y1="85" x2="258" y2="85" stroke="var(--text-main, #0f172a)" stroke-width="2"/><path d="M262,85 L254.7,81.7 L254.7,88.3 Z" fill="var(--text-main, #0f172a)"/><text x="205" y="70" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">on suit</text><rect x="270" y="30" width="160" height="30" rx="6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="350" y="50" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">malades ?</text><rect x="270" y="70" width="160" height="30" rx="6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="350" y="90" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">malades ?</text><line x1="8" y1="116" x2="432" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="4 4"/><text x="8" y="140" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="15" font-weight="700" font-family="system-ui, sans-serif">Cas-témoins : de la maladie vers l'exposition</text><rect x="270" y="152" width="160" height="30" rx="6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="350" y="172" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">cas (malades)</text><rect x="270" y="192" width="160" height="30" rx="6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="350" y="212" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">témoins</text><line x1="262" y1="167" x2="152" y2="167" stroke="var(--text-main, #0f172a)" stroke-width="2"/><path d="M148,167 L155.3,170.3 L155.3,163.7 Z" fill="var(--text-main, #0f172a)"/><line x1="262" y1="207" x2="152" y2="207" stroke="var(--text-main, #0f172a)" stroke-width="2"/><path d="M148,207 L155.3,210.3 L155.3,203.7 Z" fill="var(--text-main, #0f172a)"/><text x="205" y="192" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">on recherche</text><rect x="10" y="152" width="130" height="30" rx="6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="75" y="172" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">exposés ?</text><rect x="10" y="192" width="130" height="30" rx="6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="75" y="212" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">exposés ?</text></svg>

:::definition
• **Étude transversale** : on relève l'exposition et la maladie au même moment. On obtient des prévalences, sans savoir ce qui a précédé quoi.
• **Cohorte** : on part de l'exposition, on suit les sujets, on compte les nouveaux cas. On mesure des **risques**.
• **Cas-témoins** : on part de malades (cas) et de non-malades (témoins), puis on recherche l'exposition passée.
• **Essai randomisé** : le tirage au sort décide qui reçoit le traitement.
:::

:::remarque Cohorte prospective ou historique
Le suivi peut se dérouler à partir d'aujourd'hui (**prospective**) ou être reconstitué avec des archives (**historique**). Dans les deux cas, on part de l'exposition : c'est une cohorte.
:::

:::propriete Le point essentiel
Dans une étude cas-témoins, l'investigateur choisit le nombre de malades. La proportion de malades n'a donc aucun sens. On ne peut pas calculer de risque, ni de risque relatif : seulement un **odds ratio**.
:::

:::exemple
On recrute $100$ patients atteints d'un cancer rare et $200$ témoins. Un tiers des sujets de l'étude sont malades : ce n'est évidemment pas le risque dans la population.
:::

:::question Pour une maladie très rare, pourquoi préfère-t-on souvent une étude cas-témoins ?
Avec une cohorte, il faudrait suivre des dizaines de milliers de personnes pour observer quelques cas. En partant des malades, on en réunit assez, plus vite et à moindre coût.
:::`
      },
      {
        title: '3. Risque relatif, différence de risques et NNT',
        content: r`:::definition Le tableau
| | Malades | Non-malades |
|:---|:---:|:---:|
| Exposés | $a$ | $b$ |
| Non exposés | $c$ | $d$ |

• Risque chez les exposés : $R_1 = \dfrac{a}{a+b}$. Chez les non-exposés : $R_0 = \dfrac{c}{c+d}$.
• **Risque relatif** : $RR = \dfrac{R_1}{R_0}$.
• **Différence de risques** : $DR = R_1 - R_0$.
:::

:::exemple Une cohorte
$25$ malades sur $500$ fumeurs et $10$ sur $1\,000$ non-fumeurs, en $10$ ans. $R_1 = 5$ %, $R_0 = 1$ %. Donc $RR = 5$ et $DR = 4$ points : $4$ cas de plus pour $100$ fumeurs.
:::

:::definition NNT et NNH
• Si un traitement **diminue** le risque, le **nombre de sujets à traiter** pour éviter un événement est $NNT = \dfrac{1}{R_0 - R_1}$, arrondi à l'entier supérieur.
• S'il **augmente** le risque d'un effet indésirable, $NNH = \dfrac{1}{R_1 - R_0}$ : c'est le nombre de patients traités pour un effet indésirable de plus.
:::

:::exemple
Sous placebo, $12$ % d'infarctus ; sous traitement, $8$ %. $NNT = \dfrac{1}{0{,}04} = 25$. Si le traitement fait passer les hémorragies de $1$ % à $2$ %, $NNH = \dfrac{1}{0{,}01} = 100$. Sur $100$ patients traités : $4$ infarctus évités, $1$ hémorragie provoquée.
:::

:::question Un traitement « divise le risque par deux ». Est-ce beaucoup ?
Tout dépend du risque de départ. De $20$ % à $10$ %, $NNT = 10$. De $0{,}2$ % à $0{,}1$ %, $NNT = 1\,000$. Dans les deux cas, $RR = 0{,}5$. On demande toujours le risque **absolu**.
:::`
      },
      {
        title: '4. L\'odds ratio',
        content: r`:::definition
La **cote** de la maladie est $\dfrac{a}{b}$ chez les exposés et $\dfrac{c}{d}$ chez les non-exposés. L'**odds ratio** est leur rapport :
$$OR = \frac{a/b}{c/d} = \frac{ad}{bc}.$$
:::

:::propriete Pourquoi il convient aux études cas-témoins
Si l'on compare plutôt l'exposition des cas à celle des témoins, on trouve $\dfrac{a/c}{b/d} = \dfrac{ad}{bc}$ : c'est le **même nombre**. L'$OR$ ne dépend pas du sens dans lequel on a recruté.
:::

:::exemple Cas-témoins
$60$ exposés parmi $100$ cas, et $30$ exposés parmi $100$ témoins. Ici $a = 60$, $b = 30$, $c = 40$ et $d = 70$ :
$$OR = \frac{60 \times 70}{30 \times 40} = \frac{4\,200}{1\,200} = 3{,}5.$$
:::

:::propriete $OR$ et $RR$
Si la maladie est **rare** (moins de $10$ % environ), $OR \approx RR$. Sinon, l'$OR$ est plus éloigné de $1$ que le $RR$.
:::

:::exemple Maladie fréquente
$R_1 = 60$ % et $R_0 = 30$ %. Alors $RR = 2$, mais $OR = \dfrac{60 \times 70}{40 \times 30} = 3{,}5$. Dire « le risque est multiplié par $3{,}5$ » serait faux.
:::

:::propriete Est-ce significatif ?
Pour un $RR$ ou un $OR$, la valeur « aucun effet » est $1$. Si l'intervalle de confiance à $95$ % ne contient **pas** $1$, le lien est significatif au risque $5$ %.
:::

:::question Un $RR$ vaut 1,3 avec un intervalle de confiance $[0{,}8 ; 1{,}6]$. Que conclure ?
L'intervalle contient $1$ : le lien n'est pas significatif. On ne peut pas exclure le hasard. On n'a pas non plus prouvé l'absence d'effet.
:::`
      },
      {
        title: '5. Biais et facteur de confusion',
        content: r`Un lien significatif peut être complètement trompeur. Le test ne vérifie pas la qualité de l'étude.

:::definition Deux grands types de biais
• **Biais de sélection** : les groupes ne sont pas comparables, ou ne représentent pas la population visée. Par exemple, trop de patients perdus de vue dans un seul groupe.
• **Biais de mesure** (ou de classement) : l'exposition ou la maladie est mal relevée. Par exemple, les malades cherchent davantage dans leurs souvenirs que les témoins : c'est le **biais de mémoire**.
:::

:::definition Facteur de confusion
C'est une variable liée à l'exposition **et**, indépendamment d'elle, à la maladie, sans être une étape entre les deux. Elle peut créer, masquer ou déformer un lien.
:::

:::exemple Le café et les poumons
Le tabac est lié au café (les buveurs de café fument plus) et à la maladie respiratoire. C'est lui qui crée le lien apparent entre café et maladie. Le calcul complet est dans la dernière méthode du chapitre.
:::

:::propriete Se protéger de la confusion
• **Avant l'étude** : tirage au sort (équilibre en moyenne tous les facteurs, connus ou non), restriction à un type de sujets, appariement.
• **À l'analyse** : comparer à l'intérieur de groupes homogènes (**stratification**), ou utiliser un modèle de régression. Le résultat est dit **ajusté**.
:::

:::attention
On ne peut pas ajuster sur un facteur qu'on n'a pas mesuré. Et l'ajustement ne corrige ni un biais de sélection, ni un biais de mesure.
:::

:::question Sans essai randomisé, peut-on établir une cause ?
Oui, mais avec un **ensemble** d'arguments concordants : plusieurs études, un effet qui croît avec la dose, un mécanisme connu, l'exposition avant la maladie. C'est ainsi qu'on a établi le rôle du tabac dans le cancer du poumon : on ne pouvait pas tirer au sort des fumeurs.
:::`
      },
      {
        title: '6. L\'essai clinique randomisé',
        content: r`C'est l'étude qui donne la meilleure preuve de l'effet d'un traitement. Trois idées la protègent des biais.

:::definition Trois protections
• **Randomisation** : le tirage au sort répartit les patients. Les groupes sont comparables en moyenne, même pour des facteurs inconnus.
• **Aveugle** : les patients (simple aveugle), et aussi les soignants (double aveugle), ignorent qui reçoit quoi. Le groupe témoin prend un **placebo** ou le traitement de référence.
• **Intention de traiter** : chaque patient est analysé dans le groupe où le sort l'a placé, même s'il a arrêté le traitement.
:::

:::exemple Pourquoi l'intention de traiter ?
Un traitement mal supporté fait abandonner les patients les plus fragiles. Si on les retire de l'analyse, il ne reste que les plus solides dans ce groupe : le traitement semble efficace à tort.
:::

:::propriete Nombre de sujets
On le calcule **avant** l'essai. Pour comparer deux proportions attendues $p_0$ et $p_1$, au risque bilatéral $5$ % et avec une puissance de $80$ %, il faut par groupe environ
$$n = \frac{(1{,}96 + 0{,}84)^{2}\,(v_0 + v_1)}{(p_0 - p_1)^{2}},$$
avec $v_0 = p_0(1-p_0)$ et $v_1 = p_1(1-p_1)$.
:::

:::exemple
On espère passer de $12$ % à $8$ % d'infarctus. On calcule $\dfrac{7{,}84 \times (0{,}1056 + 0{,}0736)}{0{,}04^{2}} \approx 878{,}1$ : il faut $879$ patients par groupe. Plus l'effet attendu est petit, plus il en faut.
:::

:::propriete Juger un résultat
Un résultat peut être **statistiquement** significatif sans intérêt **clinique**. On regarde la taille de l'effet, son intervalle de confiance, le $NNT$ et les effets indésirables. Le **critère principal** doit avoir été choisi avant l'essai.
:::

:::question Un essai teste 20 critères et trouve un seul résultat significatif à 5 %. Est-ce convaincant ?
Non. Même sans aucun effet, on attend en moyenne $20 \times 0{,}05 = 1$ résultat significatif par hasard. C'est pourquoi on annonce à l'avance **un** critère principal.
:::`
      },
      {
        title: '7. Analyse de survie : quand le suivi est incomplet',
        content: r`On suit des patients jusqu'à un événement (décès, rechute). À la fin de l'étude, certains ne l'ont pas encore eu, et d'autres sont partis avant.

:::definition Donnée censurée
Un sujet est **censuré** si l'on sait seulement que son événement n'a pas eu lieu avant une certaine date. La **survie** $S(t)$ est la probabilité que l'événement se produise après le temps $t$.
:::

:::attention
Supprimer les sujets censurés, ou les compter comme guéris, fausse le résultat. On utilise l'information qu'ils apportent tant qu'ils sont suivis.
:::

:::propriete Méthode de Kaplan-Meier
À chaque date où un événement se produit, on calcule la proportion de sujets qui y survivent parmi ceux **encore suivis** juste avant. La survie estimée est le **produit** de ces proportions.
:::

:::exemple Dix patients, temps en mois
Décès : $3$ ; $8$ ; $12$ ; $12$ ; $18$. Censures : $5$ ; $10$ ; $15$ ; $24$ ; $24$. « Suivis » compte les patients encore suivis juste avant la date $t$.

| $t$ | Suivis | Décès | $S(t)$ |
|:---:|:---:|:---:|:---:|
| $3$ | $10$ | $1$ | $0{,}9$ |
| $8$ | $8$ | $1$ | $0{,}788$ |
| $12$ | $6$ | $2$ | $0{,}525$ |
| $18$ | $3$ | $1$ | $0{,}35$ |

Par exemple, $S(8) = 0{,}9 \times \dfrac{7}{8} \approx 0{,}788$. À $8$ mois, il ne reste que $8$ sujets suivis : un décès et une censure ont eu lieu avant.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de survie de Kaplan-Meier en escalier. Elle part de 1, descend à 0,90 à 3 mois, 0,79 à 8 mois, 0,53 à 12 mois et 0,35 à 18 mois. Des traits verticaux marquent les sujets censurés à 5, 10, 15 et 24 mois. La médiane de survie se lit à 18 mois, où la courbe passe sous 0,5." xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="52" y1="210" x2="52" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M52,8 L48.7,15.3 L55.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="94.9" y1="210" x2="94.9" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="94.9" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="166.5" y1="210" x2="166.5" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="166.5" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="223.7" y1="210" x2="223.7" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="223.7" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><line x1="309.5" y1="210" x2="309.5" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="309.5" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">18</text><line x1="395.4" y1="210" x2="395.4" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="395.4" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">24</text><line x1="47" y1="167.4" x2="52" y2="167.4" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="171.9" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,25</text><line x1="47" y1="124.8" x2="52" y2="124.8" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="129.3" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,5</text><line x1="47" y1="82.2" x2="52" y2="82.2" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="86.7" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,75</text><line x1="47" y1="39.6" x2="52" y2="39.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="44.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="434" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">temps (mois)</text><text x="62" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">survie estimée S(t)</text><line x1="52" y1="124.8" x2="309.5" y2="124.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="309.5" y1="124.8" x2="309.5" y2="210" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M52,39.6 L94.9,39.6 L94.9,56.7 L166.5,56.7 L166.5,75.8 L223.7,75.8 L223.7,120.6 L309.5,120.6 L309.5,150.4 L395.4,150.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><line x1="123.5" y1="49.7" x2="123.5" y2="63.7" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="195.1" y1="68.8" x2="195.1" y2="82.8" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="266.6" y1="113.6" x2="266.6" y2="127.6" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="395.4" y1="143.4" x2="395.4" y2="157.4" stroke="var(--text-main, #0f172a)" stroke-width="2"/><text x="315.5" y="114.6" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">médiane : 18 mois</text><line x1="270" y1="42" x2="270" y2="56" stroke="var(--text-main, #0f172a)" stroke-width="2"/><text x="280" y="54" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">sujet censuré</text></svg>

:::propriete Lire la courbe
• Elle descend d'une marche à chaque événement. Une censure ne la fait pas descendre.
• La **médiane de survie** est le premier temps où $S(t) \leq 0{,}5$. Ici : $18$ mois.
:::

:::definition Comparer deux courbes
Le test du **logrank** compare la survie de deux groupes sur toute la durée du suivi. $H_0$ : les deux courbes de survie sont identiques dans la population.
:::

:::question Pourquoi la fin d'une courbe de survie est-elle peu fiable ?
Il y reste très peu de sujets. Ici, la dernière marche ne repose que sur $3$ patients : un seul décès fait chuter la courbe d'un tiers.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Analyser une étude de cohorte',
        example: r`Sur $500$ fumeurs, $25$ développent une maladie en $10$ ans. Sur $1\,000$ non-fumeurs, $10$.`,
        steps: [
          r`**Calculer les deux risques.** $R_1 = \dfrac{25}{500} = 0{,}05$ et $R_0 = \dfrac{10}{1\,000} = 0{,}01$.`,
          r`**Calculer le risque relatif.** $RR = \dfrac{0{,}05}{0{,}01} = 5$ : le risque est cinq fois plus grand chez les fumeurs.`,
          r`**Calculer la différence.** $DR = 0{,}04$ : $4$ cas de plus pour $100$ fumeurs, sur $10$ ans.`,
          r`**Rester prudent.** C'est une association. On vérifie que les deux groupes sont comparables (âge, profession) avant de parler d'effet.`
        ]
      },
      {
        title: 'Méthode : Calculer un NNT',
        example: r`Dans un essai, $12$ % des patients sous placebo font un infarctus, contre $8$ % sous traitement.`,
        steps: [
          r`**Calculer la réduction absolue.** $0{,}12 - 0{,}08 = 0{,}04$.`,
          r`**Prendre l'inverse.** $NNT = \dfrac{1}{0{,}04} = 25$.`,
          r`**Interpréter.** Il faut traiter $25$ patients, pendant la durée de l'essai, pour éviter un infarctus.`,
          r`**Comparer à la réduction relative.** $RR = \dfrac{0{,}08}{0{,}12} \approx 0{,}67$ : une baisse d'un tiers. Les deux informations se complètent.`
        ]
      },
      {
        title: 'Méthode : Construire une courbe de Kaplan-Meier',
        example: r`Cinq patients. Rechutes à $2$ et $6$ mois. Censures à $4$, $9$ et $9$ mois. Estimer la survie sans rechute à $6$ mois.`,
        steps: [
          r`**Ranger les temps.** $2$ (rechute), $4$ (censure), $6$ (rechute), $9$ et $9$ (censures).`,
          r`**Première rechute, à $2$ mois.** $5$ patients suivis, $4$ sans rechute : $S(2) = \dfrac{4}{5} = 0{,}8$.`,
          r`**Tenir compte de la censure.** Après $4$ mois, il reste $5 - 1 - 1 = 3$ patients suivis.`,
          r`**Seconde rechute, à $6$ mois.** $S(6) = 0{,}8 \times \dfrac{2}{3} \approx 0{,}53$.`,
          r`**Contrôler.** En oubliant la censure, on trouverait $\dfrac{3}{5} = 0{,}6$ : on compterait à tort le patient parti à $4$ mois comme observé jusqu'à $6$ mois.`
        ]
      },
      {
        title: 'Méthode : Repérer un facteur de confusion par stratification',
        example: r`Cohorte fictive. Buveurs de café : $41$ malades sur $500$. Non-buveurs : $14$ sur $500$. Fumeurs : $40$ malades sur $400$ buveurs, $10$ sur $100$ non-buveurs. Non-fumeurs : $1$ sur $100$ buveurs, $4$ sur $400$ non-buveurs.`,
        steps: [
          r`**Calculer le risque relatif brut.** $RR = \dfrac{41/500}{14/500} = \dfrac{41}{14} \approx 2{,}9$.`,
          r`**Refaire le calcul chez les fumeurs.** $\dfrac{40}{400} = 0{,}1$ et $\dfrac{10}{100} = 0{,}1$ : $RR = 1$.`,
          r`**Refaire le calcul chez les non-fumeurs.** $\dfrac{1}{100} = 0{,}01$ et $\dfrac{4}{400} = 0{,}01$ : $RR = 1$.`,
          r`**Conclure.** À tabagisme égal, le café ne change rien. Le lien brut venait du tabac : $80$ % des buveurs fument, contre $20$ % des non-buveurs. Le risque relatif ajusté vaut $1$.`
        ]
      }
    ],
    traps: [
      r`Calculer un risque relatif dans une étude cas-témoins : la proportion de malades y est choisie par l'investigateur.`,
      r`Lire $OR = 3$ comme « le risque est triplé » quand la maladie est fréquente.`,
      r`Confondre prévalence (cas existants) et incidence (nouveaux cas).`,
      r`Ne donner que la réduction relative : on précise toujours le risque de départ ou le $NNT$.`,
      r`Chercher $0$ dans l'intervalle de confiance d'un $RR$ : la valeur « aucun effet » est $1$.`,
      r`Croire qu'un résultat significatif est exempt de biais.`,
      r`Retirer de l'analyse d'un essai les patients qui ont arrêté leur traitement.`,
      r`Supprimer les sujets censurés d'une analyse de survie.`
    ],
    recap: [
      r`Prévalence : cas présents à un instant. Incidence : nouveaux cas pendant une période.`,
      r`Cohorte : de l'exposition vers la maladie, $RR$ calculable. Cas-témoins : de la maladie vers l'exposition, $OR$ seulement.`,
      r`$RR = \dfrac{R_1}{R_0}$, $DR = R_1 - R_0$ et $NNT = \dfrac{1}{R_0 - R_1}$.`,
      r`$OR = \dfrac{ad}{bc}$, proche du $RR$ si la maladie est rare.`,
      r`Significatif à $5$ % : l'intervalle de confiance à $95$ % ne contient pas $1$.`,
      r`Facteur de confusion : lié à l'exposition et à la maladie. On l'évite par tirage au sort, ou on ajuste.`,
      r`Essai clinique : randomisation, aveugle, intention de traiter, nombre de sujets fixé avant.`,
      r`Kaplan-Meier : produit des proportions de survivants parmi les sujets encore suivis.`
    ],
    flashcards: [
      { q: r`Formule de l'odds ratio avec $a$, $b$, $c$, $d$ ?`, a: r`$OR = \dfrac{ad}{bc}$.` },
      { q: 'Quel indicateur calculer dans une étude cas-témoins ?', a: 'L\'odds ratio.' },
      { q: 'Formule du NNT ?', a: r`$\dfrac{1}{R_0 - R_1}$ : l'inverse de la réduction absolue du risque.` },
      { q: 'Relation approchée entre prévalence et incidence ?', a: r`Prévalence $\approx$ incidence $\times$ durée moyenne de la maladie.` },
      { q: 'Qu\'est-ce qu\'un facteur de confusion ?', a: 'Une variable liée à l\'exposition et, indépendamment d\'elle, à la maladie, sans être une étape entre les deux.' },
      { q: 'Que mesure une étude transversale ?', a: 'Des prévalences : exposition et maladie sont relevées au même moment.' },
      { q: 'Qu\'est-ce qu\'une analyse en intention de traiter ?', a: 'Chaque patient est analysé dans le groupe où le tirage au sort l\'a placé.' },
      { q: 'Qu\'est-ce qu\'un sujet censuré ?', a: 'Un sujet dont on sait seulement que l\'événement n\'a pas eu lieu avant une certaine date.' }
    ]
  };
})();
