/**
 * Banque d'exercices de devoirs — PASS / L.AS, première année de santé (questions ouvertes, corrigés rédigés).
 * Cinq exercices par chapitre ; un devoir de trois ou quatre exercices dure environ 1 h 30.
 * Études et données fictives, sans valeur médicale. Schéma : voir scripts/tests/test_ds_banks.js
 */
window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};
Object.assign(window.MATHS_DS_BANK, {
  "pass-01": [
    {
      id: "pass-01-ds-01",
      title: "Décrire les patients d'une étude",
      difficulty: 1,
      points: 4,
      statement: `Une étude sur un cancer recueille, pour chaque patiente : le groupe sanguin, le stade de la tumeur (I, II, III ou IV), le nombre de grossesses, l'indice de masse corporelle (IMC) et l'âge.

1. Donner le type de chacune des quatre premières variables : qualitative nominale, qualitative ordinale, quantitative discrète ou quantitative continue.
2. Les âges des $10$ premières patientes, en années, sont : $45$ ; $52$ ; $58$ ; $60$ ; $61$ ; $63$ ; $64$ ; $67$ ; $70$ ; $90$. Calculer la moyenne et la médiane.
3. Déterminer les quartiles $Q_1$ et $Q_3$, puis l'écart interquartile. Ici, $Q_1$ est la plus petite valeur de la série telle qu'au moins $25$ % des valeurs lui soient inférieures ou égales ; pour $Q_3$, on prend $75$ %.
4. L'âge de la dernière patiente a été mal saisi : elle a $80$ ans, et non $90$. Sans refaire tous les calculs, dire comment changent la moyenne, la médiane et l'écart interquartile.
5. Un étudiant code les stades de $1$ à $4$ et écrit : « Le stade moyen est $2{,}4$. » Que penser de ce résultat ? Quel indicateur peut-on utiliser à la place ?`,
      solution: `**1.** • Groupe sanguin : qualitative nominale (des catégories sans ordre).
• Stade de la tumeur : qualitative ordinale (des catégories ordonnées).
• Nombre de grossesses : quantitative discrète (un comptage).
• IMC : quantitative continue (une mesure).

**2.** La somme est $630$, donc $\\bar{x} = \\dfrac{630}{10} = 63$ ans.
La série est rangée et compte $10$ valeurs. La médiane est la moyenne de la cinquième et de la sixième : $\\dfrac{61 + 63}{2} = 62$ ans.

**3.** $\\dfrac{10}{4} = 2{,}5$ : $Q_1$ est la troisième valeur, $58$ ans. $\\dfrac{3 \\times 10}{4} = 7{,}5$ : $Q_3$ est la huitième valeur, $67$ ans. L'écart interquartile est $67 - 58 = 9$ ans.

**4.** La somme diminue de $10$, donc la moyenne diminue de $\\dfrac{10}{10} = 1$ : elle vaut $62$ ans. La patiente reste la plus âgée : l'ordre des valeurs ne change pas. La médiane et l'écart interquartile sont inchangés. Ce sont des indicateurs robustes.

**5.** Les nombres $1$ à $4$ sont des étiquettes ordonnées, pas des mesures. Rien ne dit que l'écart entre les stades I et II est le même qu'entre les stades III et IV. Une moyenne suppose pourtant des écarts comparables : $2{,}4$ n'a pas de sens clair.
On donne plutôt la répartition en pourcentage de chaque stade, ou le stade médian.`
    },
    {
      id: "pass-01-ds-02",
      title: "Dispersion de deux dosages",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `On mesure l'hémoglobine de six patients tirés au sort dans une population (en g/dL) :

$13{,}2$ ; $12{,}8$ ; $14{,}2$ ; $13{,}7$ ; $13{,}3$ ; $13{,}8$.

1. Calculer la moyenne et la variance de cette série.
2. On veut estimer la variance de la **population**. Calculer $s^{2}$, puis $s$, arrondi au centième. Pourquoi divise-t-on par $n - 1$ et non par $n$ ?
3. Convertir la moyenne et $s$ en g/L.
4. Dans la même population, la ferritine a pour moyenne $80$ µg/L et pour écart type $32$ µg/L.
   a) Calculer les deux coefficients de variation, en pourcentage. Arrondir au dixième.
   b) Pourquoi ne pas comparer directement les deux écarts types ?
5. Un patient passe d'une ferritine de $80$ à $95$ µg/L, soit $+19$ %. Un autre passe d'une hémoglobine de $13{,}5$ à $16{,}1$ g/dL, soit $+19$ % également. Exprimer chaque hausse en nombre d'écarts types. Ces deux évolutions sont-elles aussi remarquables l'une que l'autre ?`,
      solution: `**1.** La somme vaut $81{,}0$, donc $\\bar{x} = \\dfrac{81}{6} = 13{,}5$ g/dL.
Les écarts à la moyenne sont $-0{,}3$ ; $-0{,}7$ ; $0{,}7$ ; $0{,}2$ ; $-0{,}2$ ; $0{,}3$. La somme de leurs carrés est
$$0{,}09 + 0{,}49 + 0{,}49 + 0{,}04 + 0{,}04 + 0{,}09 = 1{,}24.$$
$V = \\dfrac{1{,}24}{6} \\approx 0{,}207$ (g/dL)².

**2.** $s^{2} = \\dfrac{1{,}24}{5} = 0{,}248$, donc $s = \\sqrt{0{,}248} \\approx 0{,}50$ g/dL.
Les écarts sont calculés par rapport à la moyenne de l'échantillon, qui est au centre des six valeurs observées. Ils sont donc, en moyenne, un peu trop petits. Diviser par $n - 1$ compense cette sous-estimation.

**3.** $1$ g/dL $= 10$ g/L. On multiplie par $10$ : la moyenne est $135$ g/L et $s \\approx 5{,}0$ g/L.

**4. a)** • Hémoglobine : $\\dfrac{\\sqrt{0{,}248}}{13{,}5} \\approx 0{,}037$, soit $3{,}7$ %.
• Ferritine : $\\dfrac{32}{80} = 0{,}4$, soit $40$ %.

**b)** Les deux écarts types ne sont pas dans la même unité, et les deux moyennes sont très différentes. Le coefficient de variation n'a pas d'unité : il permet la comparaison. La ferritine varie environ dix fois plus, en proportion.

**5.** • Ferritine : $\\dfrac{95 - 80}{32} \\approx 0{,}47$, soit moins d'un demi-écart type. C'est une variation banale dans cette population.
• Hémoglobine : $\\dfrac{16{,}1 - 13{,}5}{0{,}50} = 5{,}2$ écarts types. C'est un changement très inhabituel.
Un même pourcentage de hausse n'a donc pas la même importance selon la grandeur : on le compare à sa variabilité habituelle.

**Erreur fréquente.** Multiplier la variance par $10$ lors du passage en g/L : elle est multipliée par $10^{2} = 100$.`
    },
    {
      id: "pass-01-ds-03",
      title: "Réunir les patients de deux centres",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Deux centres participent à une étude sur la pression artérielle systolique, en mmHg.

| | Effectif | Moyenne | Variance |
|:---|:---:|:---:|:---:|
| Centre 1 | $40$ | $128$ | $144$ |
| Centre 2 | $60$ | $138$ | $100$ |

Les variances sont calculées en divisant par l'effectif. On réunit les $100$ patients.

1. Calculer la moyenne de la série complète. Pourquoi n'est-elle pas égale à $133$ ?
2. a) Avec la formule $V = \\overline{x^{2}} - \\bar{x}^{2}$, calculer la moyenne des carrés dans chaque centre.
   b) En déduire la moyenne des carrés pour les $100$ patients, puis la variance totale.
3. a) Calculer la moyenne pondérée des deux variances (variance **intra**).
   b) Calculer la variance des deux moyennes, pondérée par les effectifs (variance **inter**).
   c) Vérifier que la variance totale est la somme des deux.
4. Quelle part de la variance totale s'explique par la différence entre les centres ? Arrondir au dixième de pour cent.
5. Un article ne donne que la moyenne et l'écart type globaux, sans préciser qu'il y avait deux centres. Quelle information importante le lecteur perd-il ? Peut-on conclure que le centre 1 soigne mieux l'hypertension ?`,
      solution: `**1.** $\\bar{x} = \\dfrac{40 \\times 128 + 60 \\times 138}{100} = 134$ mmHg.
La valeur $133$ serait la moyenne si les deux centres avaient le même effectif. Le centre 2, plus nombreux, pèse davantage.

**2. a)** $\\overline{x^{2}} = V + \\bar{x}^{2}$.
• Centre 1 : $144 + 128^{2} = 16\\,528$.
• Centre 2 : $100 + 138^{2} = 19\\,144$.

**b)** Pour l'ensemble : $\\dfrac{40 \\times 16\\,528 + 60 \\times 19\\,144}{100} = 18\\,097{,}6$.
La variance totale est $18\\,097{,}6 - 134^{2} = 141{,}6$.

**3. a)** Variance intra : $\\dfrac{40 \\times 144 + 60 \\times 100}{100} = 117{,}6$.

**b)** Variance inter : $40 \\times (128 - 134)^{2} = 1\\,440$ et $60 \\times (138 - 134)^{2} = 960$, donc elle vaut $\\dfrac{1\\,440 + 960}{100} = 24$.

**c)** $117{,}6 + 24 = 141{,}6$ : c'est bien la variance totale. L'écart type global est $\\sqrt{141{,}6} \\approx 11{,}9$ mmHg.

**4.** $\\dfrac{24}{141{,}6} \\approx 0{,}169$ : $16{,}9$ % de la variance vient de la différence entre les centres. Le reste vient des différences entre patients d'un même centre.

**5.** Le lecteur ne sait pas que les deux centres ont des moyennes qui diffèrent de $10$ mmHg. Il croit la population homogène.
On ne peut pas conclure sur la qualité des soins. Les patients du centre 2 sont peut-être plus âgés ou plus gravement atteints. La mesure est peut-être faite différemment. Il faudrait comparer des patients semblables, ou l'évolution de la pression avant et après les soins.

**Erreur fréquente.** Prendre pour variance totale la moyenne des deux variances : on oublie l'écart entre les centres.`
    },
    {
      id: "pass-01-ds-04",
      title: "Lire le tableau d'un article",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un article étudie la durée de séjour de $250$ patients opérés. On y lit : « La durée de séjour était de $8{,}2 \\pm 9{,}5$ jours (moyenne $\\pm$ écart type). » En annexe, les auteurs donnent aussi : minimum $1$ ; $Q_1 = 3$ ; médiane $5$ ; $Q_3 = 9$ ; maximum $62$.

<svg class="geo-svg-figure" viewBox="0 0 440 112" width="440" height="112" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en boîte des durées de séjour : minimum 1, premier quartile 3, médiane 5, troisième quartile 9, maximum 62. La moustache de droite est très longue." xmlns="http://www.w3.org/2000/svg"><line x1="88" y1="10" x2="88" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="88" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="113.7" y1="10" x2="113.7" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="113.7" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="139.4" y1="10" x2="139.4" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="139.4" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="165.1" y1="10" x2="165.1" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="165.1" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">15</text><line x1="190.8" y1="10" x2="190.8" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="190.8" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">20</text><line x1="216.5" y1="10" x2="216.5" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="216.5" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">25</text><line x1="242.2" y1="10" x2="242.2" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="242.2" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">30</text><line x1="267.8" y1="10" x2="267.8" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="267.8" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">35</text><line x1="293.5" y1="10" x2="293.5" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="293.5" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">40</text><line x1="319.2" y1="10" x2="319.2" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="319.2" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">45</text><line x1="344.9" y1="10" x2="344.9" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="344.9" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">50</text><line x1="370.6" y1="10" x2="370.6" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="370.6" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">55</text><line x1="396.3" y1="10" x2="396.3" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="396.3" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">60</text><line x1="422" y1="10" x2="422" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><text x="422" y="87" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">65</text><line x1="88" y1="70" x2="422" y2="70" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="422" y="106" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Durée de séjour (jours)</text><text x="76" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Séjours</text><line x1="93.1" y1="34" x2="103.4" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="134.2" y1="34" x2="406.6" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="93.1" y1="27" x2="93.1" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="406.6" y1="27" x2="406.6" y2="41" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="103.4" y="21" width="30.8" height="26" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="113.7" y1="21" x2="113.7" y2="47" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/></svg>

1. Calculer $\\bar{x} - \\sigma$. Pourquoi ce résultat montre-t-il que la répartition des durées n'est pas symétrique ?
2. Quels indices, dans l'annexe et sur la figure, le confirment ?
3. On appelle souvent « valeur extrême » une valeur supérieure à $Q_3 + 1{,}5 \\times (Q_3 - Q_1)$. Calculer ce seuil. Le patient resté $62$ jours est-il dans ce cas ? Faut-il pour autant le supprimer de l'étude ?
4. a) Calculer le nombre total de journées d'hospitalisation. Quel indicateur a permis ce calcul ?
   b) Si le patient resté $62$ jours était resté $12$ jours, quelle serait la moyenne ? Et la médiane ?
5. Les auteurs calculent aussi le logarithme népérien de chaque durée. La moyenne de ces logarithmes est $1{,}6$. La moyenne **géométrique** des durées est $e^{1{,}6}$. La calculer, arrondie au dixième, et la comparer à la moyenne et à la médiane.
6. Réécrire la phrase de l'article pour qu'elle décrive mieux le séjour d'un patient typique.`,
      solution: `**1.** $8{,}2 - 9{,}5 = -1{,}3$ jour : une durée négative est impossible. Avec une répartition symétrique en cloche, une bonne partie des patients seraient au-dessous de $\\bar{x} - \\sigma$. Ici, il n'y en a aucun. L'écart type est grand à cause de quelques durées très longues, d'un seul côté.

**2.** • La moyenne ($8{,}2$) est bien plus grande que la médiane ($5$).
• La médiane est plus proche de $Q_1$ (écart $2$) que de $Q_3$ (écart $4$).
• La moustache de droite est beaucoup plus longue que celle de gauche.
La répartition est étalée vers les grandes valeurs.

**3.** $9 + 1{,}5 \\times (9 - 3) = 18$ jours. Comme $62 > 18$, ce patient a une valeur extrême.
Il ne faut pas le supprimer pour autant. C'est un signal pour vérifier la saisie. Si la valeur est exacte, elle correspond à un vrai patient, sans doute avec des complications, et elle fait partie du résultat.

**4. a)** $250 \\times 8{,}2 = 2\\,050$ journées. On utilise la moyenne : elle seule permet de retrouver le total.

**b)** Le total diminuerait de $50$ journées : $\\dfrac{2\\,050 - 50}{250} = 8$ jours. La médiane resterait égale à $5$, car $12$ est encore dans la moitié supérieure de la série.

**5.** $e^{1{,}6} \\approx 5{,}0$ jours. La moyenne géométrique est proche de la médiane ($5$) et bien plus petite que la moyenne ($8{,}2$). Le logarithme réduit l'influence des très grandes valeurs.

**6.** Par exemple : « La durée médiane de séjour était de $5$ jours (premier et troisième quartiles : $3$ et $9$ jours ; valeurs extrêmes : $1$ à $62$ jours). »

**À retenir.** « Moyenne $\\pm$ écart type » résume bien une répartition symétrique. Sinon, on donne la médiane et les quartiles.`
    },
    {
      id: "pass-01-ds-05",
      title: "Situer un enfant sur une courbe de croissance",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Pour suivre la croissance d'un enfant, on compare sa taille $x$ à celle des enfants du même âge. On note $\\bar{x}$ et $\\sigma$ la moyenne et l'écart type des tailles à cet âge. Le **score z** est
$$z = \\frac{x - \\bar{x}}{\\sigma}.$$

On utilise les valeurs suivantes, en cm : à $6$ ans, moyenne $116$ et écart type $5$ ; à $8$ ans, moyenne $128$ et écart type $5{,}8$.

1. Un enfant mesure $108$ cm à $6$ ans et $120$ cm à $8$ ans.
   a) Calculer ses deux scores z. Arrondir au centième.
   b) Il est à chaque fois $8$ cm au-dessous de la moyenne. Sa situation est-elle restée la même ?
2. On calcule le score z de tous les enfants d'une série. Démontrer que la moyenne des scores z est $0$ et que leur variance est $1$.
3. Pour une série $x_1, \\dots, x_n$ de moyenne $\\bar{x}$ et de variance $V$, on pose, pour tout réel $a$ :
   $$g(a) = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - a)^{2}.$$
   a) En écrivant $x_i - a = (x_i - \\bar{x}) + (\\bar{x} - a)$, démontrer que $g(a) = V + (\\bar{x} - a)^{2}$.
   b) Pour quelle valeur de $a$ la quantité $g(a)$ est-elle minimale ? Que vaut ce minimum ?
4. Un logiciel utilise par erreur la moyenne des enfants de $8$ ans ($128$ cm) pour une série d'enfants de $6$ ans. À l'aide de la question 3, calculer l'« écart type » $\\sqrt{g(128)}$ que donnerait ce logiciel.
5. Les tailles à un âge donné suivent à peu près une loi normale.
   a) On étudie en priorité les enfants dont le score z est inférieur à $-2$. Environ $2{,}3$ % des enfants sont dans ce cas. Un score inférieur à $-2$ signifie-t-il que l'enfant est malade ?
   b) Un autre enfant passe d'un score $0{,}5$ à un score $-1{,}2$ en deux ans. Pourquoi mérite-t-il l'attention, alors que ses deux scores sont supérieurs à $-2$ ?`,
      solution: `**1. a)** À $6$ ans : $z = \\dfrac{108 - 116}{5} = -1{,}6$. À $8$ ans : $z = \\dfrac{120 - 128}{5{,}8} \\approx -1{,}38$.

**b)** Non. À $8$ ans, les tailles sont plus dispersées : un retard de $8$ cm est un peu moins inhabituel. Par rapport aux enfants de son âge, il s'est légèrement rapproché de la moyenne.

**2.** On a $z_i = \\dfrac{1}{\\sigma}x_i - \\dfrac{\\bar{x}}{\\sigma}$ : c'est une transformation $z = ax + b$, avec $a = \\dfrac{1}{\\sigma}$ et $b = -\\dfrac{\\bar{x}}{\\sigma}$. Donc :
• moyenne : $\\bar{z} = \\dfrac{\\bar{x}}{\\sigma} - \\dfrac{\\bar{x}}{\\sigma} = 0$ ;
• variance : $V(z) = a^{2}V(x) = \\dfrac{\\sigma^{2}}{\\sigma^{2}} = 1$.

**3. a)** On développe le carré :
$$(x_i - a)^{2} = (x_i - \\bar{x})^{2} + 2(x_i - \\bar{x})(\\bar{x} - a) + (\\bar{x} - a)^{2}.$$
On fait la moyenne sur les $n$ valeurs.
• Le premier terme donne $V$.
• Le deuxième donne $2(\\bar{x} - a)$ multiplié par la moyenne des écarts $x_i - \\bar{x}$, qui est nulle.
• Le troisième est constant.
Donc $g(a) = V + (\\bar{x} - a)^{2}$.

**b)** Un carré est positif ou nul : $g(a) \\geq V$, avec égalité seulement si $a = \\bar{x}$. Le minimum est la variance $V$. La moyenne est donc le nombre qui rend minimale la moyenne des carrés des écarts.

**4.** $g(128) = 5^{2} + (116 - 128)^{2} = 25 + 144 = 169$, donc $\\sqrt{g(128)} = 13$ cm. Le logiciel annoncerait un écart type de $13$ cm au lieu de $5$ cm.

**5. a)** Non. Par construction, environ $2{,}3$ % des enfants sont dans ce cas, même dans une population en parfaite santé. Un score bas signale un enfant plus petit que la plupart ; sa famille est peut-être simplement petite. Il conduit à chercher une cause, pas à poser un diagnostic.

**b)** Son score a baissé de $1{,}7$. Au début, il était plus grand que la moyenne ; deux ans après, il est nettement plus petit. Il a donc grandi beaucoup moins vite que les autres enfants. C'est ce **changement** qui peut révéler un problème, et non la valeur $-1{,}2$ prise seule.`
    }
  ],
  "pass-02": [
    {
      id: "pass-02-ds-01",
      title: "Former une équipe de garde",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Un service compte $5$ internes et $4$ externes. On tire au sort une équipe de garde de $3$ personnes.

1. Combien d'équipes différentes peut-on former ? L'ordre du tirage compte-t-il ?
2. Quelle est la probabilité que l'équipe contienne exactement un interne ? Arrondir au millième.
3. Quelle est la probabilité que l'équipe contienne au moins un interne ? Donner la valeur exacte, puis l'arrondi au millième.
4. Dans l'équipe, on désigne un responsable, un adjoint et un remplaçant. Combien d'équipes avec rôles peut-on former à partir des $9$ personnes ?
5. Un soir, le tirage donne trois externes. Un étudiant affirme : « Cela n'avait que $5$ % de chances d'arriver, donc le tirage est truqué. » Que lui répondre ?`,
      solution: `**1.** L'ordre ne compte pas : une équipe est un ensemble de $3$ personnes. Il y a
$$\\binom{9}{3} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$$
équipes possibles.

**2.** On choisit $1$ interne parmi $5$ et $2$ externes parmi $4$ : $\\dbinom{5}{1} \\times \\dbinom{4}{2} = 5 \\times 6 = 30$ équipes. Toutes les équipes sont équiprobables : la probabilité est $\\dfrac{30}{84} \\approx 0{,}357$.

**3.** Le contraire est « aucun interne », c'est-à-dire trois externes : $\\dbinom{4}{3} = 4$ équipes. La probabilité cherchée est $1 - \\dfrac{4}{84} = \\dfrac{20}{21} \\approx 0{,}952$.

**4.** Cette fois, l'ordre compte, car les rôles sont différents : $9 \\times 8 \\times 7 = 504$. On vérifie : $84 \\times 3! = 504$.

**5.** Un événement de probabilité $5$ % se produit en moyenne une fois sur $20$. S'il y a une garde chaque soir, on attend une telle équipe environ toutes les trois semaines, sans aucune tricherie. Un seul tirage ne permet pas de conclure. Il faudrait observer un grand nombre de gardes, et comparer la fréquence de cet événement à $\\dfrac{4}{84} \\approx 0{,}048$.`
    },
    {
      id: "pass-02-ds-02",
      title: "Diabète et hypertension",
      difficulty: 2,
      points: 5,
      statement: `Dans une population d'adultes, $10$ % des personnes ont un diabète (événement $D$), $30$ % ont une hypertension (événement $H$) et $6$ % ont les deux. On choisit une personne au hasard.

1. Calculer la probabilité qu'elle ait au moins une des deux maladies, puis la probabilité qu'elle n'en ait aucune.
2. Calculer $P(H \\mid D)$ et $P(D \\mid H)$. Écrire une phrase pour expliquer chacun de ces nombres.
3. Calculer $P(H \\mid \\bar{D})$.
4. Les événements $D$ et $H$ sont-ils indépendants ? Sont-ils incompatibles ?
5. Par combien le risque d'hypertension est-il multiplié chez les personnes diabétiques, par rapport aux autres ?
6. Un magazine écrit : « $60$ % des hypertendus sont diabétiques. » Quelle confusion l'auteur fait-il ? Quel serait le bon nombre ?`,
      solution: `**1.** $P(D \\cup H) = 0{,}10 + 0{,}30 - 0{,}06 = 0{,}34$. La probabilité de n'avoir aucune des deux maladies est $1 - 0{,}34 = 0{,}66$.

**2.** • $P(H \\mid D) = \\dfrac{0{,}06}{0{,}10} = 0{,}6$ : parmi les personnes diabétiques, $60$ % sont hypertendues.
• $P(D \\mid H) = \\dfrac{0{,}06}{0{,}30} = 0{,}2$ : parmi les personnes hypertendues, $20$ % sont diabétiques.

**3.** $P(H \\cap \\bar{D}) = 0{,}30 - 0{,}06 = 0{,}24$ et $P(\\bar{D}) = 0{,}90$. Donc $P(H \\mid \\bar{D}) = \\dfrac{0{,}24}{0{,}90} = \\dfrac{4}{15} \\approx 0{,}267$.

**4.** $P(D) \\times P(H) = 0{,}10 \\times 0{,}30 = 0{,}03 \\neq 0{,}06$ : ils ne sont pas indépendants.
$P(D \\cap H) = 0{,}06 \\neq 0$ : ils ne sont pas incompatibles non plus.

**5.** $\\dfrac{P(H \\mid D)}{P(H \\mid \\bar{D})} = 0{,}6 \\times \\dfrac{15}{4} = 2{,}25$. L'hypertension est $2{,}25$ fois plus fréquente chez les personnes diabétiques.
C'est un lien, pas une preuve de cause : l'âge ou le surpoids favorisent les deux maladies.

**6.** L'auteur a pris $P(H \\mid D)$ pour $P(D \\mid H)$. Il a changé la population de référence. La phrase exacte est : « $20$ % des hypertendus sont diabétiques » ou « $60$ % des diabétiques sont hypertendus ».`
    },
    {
      id: "pass-02-ds-03",
      title: "Conseil génétique",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Une maladie génétique est **récessive** : une personne est malade si elle reçoit l'allèle muté de ses deux parents. Une personne qui n'a qu'un allèle muté est dite **porteuse** : elle est en bonne santé, mais transmet cet allèle à chaque enfant avec la probabilité $\\dfrac{1}{2}$.

Deux parents en bonne santé ont un enfant malade. Ils ont aussi une fille, Inès, qui est en bonne santé.

1. Expliquer pourquoi les deux parents sont porteurs. Pour un enfant quelconque de ce couple, donner les probabilités d'être malade, porteur, et ni l'un ni l'autre.
2. Montrer que la probabilité qu'Inès soit porteuse, **sachant qu'elle n'est pas malade**, est $\\dfrac{2}{3}$.
3. Le compagnon d'Inès n'est pas de sa famille, et aucun cas n'est connu chez ses proches. Dans la population générale, $1$ personne sur $30$ est porteuse. Calculer la probabilité que leur premier enfant soit malade.
4. Le compagnon passe un test génétique. Ce test détecte $90$ % des porteurs et n'est jamais positif chez une personne non porteuse. Le résultat est négatif.
   a) Calculer la probabilité que le compagnon soit porteur malgré ce résultat. Donner une fraction irréductible.
   b) En déduire la nouvelle probabilité que l'enfant soit malade, sous la forme « $1$ chance sur … ».
5. Le couple demande : « Le test est négatif, le risque est donc nul ? » Rédiger une réponse exacte et compréhensible.`,
      solution: `**1.** L'enfant malade a reçu un allèle muté de chaque parent. Les parents ne sont pas malades : chacun n'a donc qu'un seul allèle muté. Ils sont porteurs.
Pour un enfant, les deux transmissions sont indépendantes :
• malade (deux allèles mutés) : $\\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}$ ;
• porteur (un seul, venant du père ou de la mère) : $2 \\times \\dfrac{1}{4} = \\dfrac{1}{2}$ ;
• ni l'un ni l'autre : $\\dfrac{1}{4}$.

**2.** Inès n'est pas malade : on change de population de référence.
$$P(\\text{porteuse} \\mid \\text{non malade}) = \\frac{1/2}{1 - 1/4} = \\frac{1/2}{3/4} = \\frac{2}{3}.$$

**3.** L'enfant est malade si Inès est porteuse, si son compagnon l'est, et si tous deux transmettent l'allèle muté. Ces conditions portent sur des personnes sans lien de parenté : on multiplie.
$$\\frac{2}{3} \\times \\frac{1}{30} \\times \\frac{1}{4} = \\frac{1}{180}.$$

**4. a)** On note $C$ : « le compagnon est porteur » et $N$ : « le test est négatif ». Alors $P(N \\mid C) = 0{,}1$ et $P(N \\mid \\bar{C}) = 1$. D'après la formule de Bayes :
$$P(C \\mid N) = \\frac{\\frac{1}{30} \\times \\frac{1}{10}}{\\frac{1}{30} \\times \\frac{1}{10} + \\frac{29}{30} \\times 1} = \\frac{\\frac{1}{300}}{\\frac{291}{300}} = \\frac{1}{291}.$$

**b)** $\\dfrac{2}{3} \\times \\dfrac{1}{291} \\times \\dfrac{1}{4} = \\dfrac{1}{1\\,746}$. Le risque est d'environ $1$ chance sur $1\\,750$.

**5.** Non, il n'est pas nul, mais il est devenu très faible. Le test ne reconnaît pas toutes les mutations : il manque $1$ porteur sur $10$. Avant le test, le risque était de $1$ sur $180$ ; il est maintenant d'environ $1$ sur $1\\,750$, soit dix fois moins.

**Erreur fréquente.** Prendre $\\dfrac{1}{2}$ pour la probabilité qu'Inès soit porteuse. On sait qu'elle n'est pas malade : cette information change la probabilité.`
    },
    {
      id: "pass-02-ds-04",
      title: "Une douleur, trois causes possibles",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Chez les patients qui consultent pour un certain type de douleur, on retient trois causes, qui s'excluent : la maladie $A$ ($15$ % des cas), la maladie $B$ ($25$ %) et une cause bénigne $C$ ($60$ %). Un signe clinique $S$ est présent chez $80$ % des patients atteints de $A$, chez $30$ % de ceux atteints de $B$ et chez $10$ % de ceux qui ont une cause bénigne.

1. Construire un arbre pondéré et calculer $P(S)$.
2. Un patient présente le signe $S$. Calculer la probabilité de chacune des trois causes. Arrondir au millième, et contrôler la somme.
3. Le signe $S$ est absent chez un autre patient. Calculer $P(A \\mid \\bar{S})$, arrondi au millième. L'absence du signe permet-elle d'écarter la maladie $A$ ?
4. Un examen de sang $R$ est positif chez $90$ % des patients atteints de $A$, $20$ % de ceux atteints de $B$ et $10$ % des causes bénignes. On suppose que, pour une cause donnée, $S$ et $R$ sont indépendants. Calculer $P(A \\mid S \\cap R)$, arrondi au millième.
5. La maladie $A$ est grave si elle n'est pas traitée tout de suite. Un interne décide de renvoyer chez lui le patient de la question 2, « parce qu'il a plus d'une chance sur deux de ne pas avoir la maladie $A$ ». Discuter cette décision.`,
      solution: `**1.** Les trois premières branches portent $0{,}15$ ; $0{,}25$ ; $0{,}60$. Les branches suivantes, vers $S$, portent $0{,}8$ ; $0{,}3$ ; $0{,}1$. D'après la formule des probabilités totales :
$$P(S) = 0{,}15 \\times 0{,}8 + 0{,}25 \\times 0{,}3 + 0{,}60 \\times 0{,}1 = 0{,}255.$$

**2.** Avec la formule de Bayes :
• $P(A \\mid S) = \\dfrac{0{,}12}{0{,}255} \\approx 0{,}471$ ;
• $P(B \\mid S) = \\dfrac{0{,}075}{0{,}255} \\approx 0{,}294$ ;
• $P(C \\mid S) = \\dfrac{0{,}06}{0{,}255} \\approx 0{,}235$.
Contrôle : $0{,}471 + 0{,}294 + 0{,}235 = 1$.

**3.** $P(\\bar{S}) = 1 - 0{,}255 = 0{,}745$ et $P(A \\cap \\bar{S}) = 0{,}15 \\times 0{,}2 = 0{,}03$. Donc $P(A \\mid \\bar{S}) = \\dfrac{0{,}03}{0{,}745} \\approx 0{,}040$.
La maladie $A$ devient peu probable, mais elle n'est pas écartée : environ $1$ patient sur $25$ sans ce signe en est atteint.

**4.** Pour chaque cause, on multiplie les probabilités de $S$ et de $R$ :
• $A$ : $0{,}15 \\times 0{,}8 \\times 0{,}9 = 0{,}108$ ;
• $B$ : $0{,}25 \\times 0{,}3 \\times 0{,}2 = 0{,}015$ ;
• $C$ : $0{,}60 \\times 0{,}1 \\times 0{,}1 = 0{,}006$.
La somme est $0{,}129$, donc $P(A \\mid S \\cap R) = \\dfrac{0{,}108}{0{,}129} \\approx 0{,}837$.

**5.** Le nombre est exact : la probabilité de ne pas avoir $A$ est $1 - 0{,}471 = 0{,}529$. Mais la décision est mauvaise. Une décision médicale ne dépend pas seulement de la probabilité, mais aussi de la **gravité** des conséquences. Ici, presque un patient sur deux a la maladie $A$, qui est dangereuse sans traitement immédiat. Il faut garder le patient et faire l'examen $R$ : s'il est positif, la probabilité de $A$ monte à $84$ % environ.

**Erreur fréquente.** Donner $0{,}8$ pour $P(A \\mid S)$ : c'est $P(S \\mid A)$.`
    },
    {
      id: "pass-02-ds-05",
      title: "Dépister en mélangeant les prélèvements",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Pour dépister une infection avec moins d'analyses, on regroupe les prélèvements. On mélange les prélèvements de $n$ personnes ($n \\geq 2$) et on analyse le mélange. S'il est négatif, les $n$ personnes sont déclarées négatives. S'il est positif, on analyse chaque prélèvement séparément. On suppose que l'analyse ne se trompe jamais, et que les personnes sont infectées indépendamment les unes des autres, avec la même probabilité $p$.

1. Exprimer, en fonction de $n$ et $p$, la probabilité que le mélange soit négatif, puis qu'il soit positif.
2. On note $X$ le nombre d'analyses faites pour un groupe de $n$ personnes.
   a) Quelles sont les valeurs possibles de $X$ ? Donner sa loi.
   b) Montrer que $E(X) = 1 + n\\left(1 - (1 - p)^{n}\\right)$.
   c) En déduire le nombre moyen d'analyses **par personne** : $T(n) = 1 + \\dfrac{1}{n} - (1 - p)^{n}$.
3. On suppose que $p = 0{,}02$.
   a) Calculer $T(5)$, $T(8)$ et $T(10)$. Arrondir au millième. Quelle taille de groupe choisir parmi les trois ?
   b) Combien d'analyses fait-on, en moyenne, pour $1\\,000$ personnes ? Comparer avec le dépistage individuel.
4. L'infection se répand et $p$ atteint $0{,}3$.
   a) Calculer $T(5)$, arrondi au millième. Conclure.
   b) Démontrer que le regroupement par $n$ est avantageux si, et seulement si, $(1 - p)^{n} > \\dfrac{1}{n}$. En déduire la prévalence maximale pour des groupes de $3$, arrondie au centième.
5. Donner deux raisons pour lesquelles, dans la réalité, on ne mélange pas $50$ prélèvements à la fois, même quand la maladie est très rare.`,
      solution: `**1.** Le mélange est négatif si les $n$ personnes sont toutes saines. Par indépendance, cette probabilité est $(1 - p)^{n}$. Le mélange est positif avec la probabilité $1 - (1 - p)^{n}$.

**2. a)** • Si le mélange est négatif, une seule analyse suffit : $X = 1$.
• S'il est positif, on fait $n$ analyses de plus : $X = n + 1$.
Donc $P(X = 1) = (1 - p)^{n}$ et $P(X = n + 1) = 1 - (1 - p)^{n}$.

**b)** La première analyse est toujours faite. Les $n$ autres ne le sont qu'avec la probabilité $1 - (1 - p)^{n}$. Donc
$$E(X) = 1 + n\\left(1 - (1 - p)^{n}\\right).$$

**c)** On divise par $n$ :
$$T(n) = \\frac{1}{n} + 1 - (1 - p)^{n}.$$

**3. a)** • $T(5) = 1 + \\dfrac{1}{5} - 0{,}98^{5} \\approx 0{,}296$.
• $T(8) = 1 + \\dfrac{1}{8} - 0{,}98^{8} \\approx 0{,}274$.
• $T(10) = 1 + \\dfrac{1}{10} - 0{,}98^{10} \\approx 0{,}283$.
On choisit des groupes de $8$.

**b)** $1\\,000 \\times 0{,}274 = 274$ analyses en moyenne, au lieu de $1\\,000$ : on en économise presque trois sur quatre.

**4. a)** $T(5) = 1{,}2 - 0{,}7^{5} \\approx 1{,}032$. On fait en moyenne plus d'une analyse par personne : le regroupement coûte plus cher que le dépistage individuel. Plus de huit mélanges sur dix sont positifs ($1 - 0{,}7^{5} \\approx 0{,}83$), et il faut alors tout refaire.

**b)** Le regroupement est avantageux si $T(n) < 1$ :
$$1 + \\frac{1}{n} - (1 - p)^{n} < 1 \\iff (1 - p)^{n} > \\frac{1}{n}.$$
Pour $n = 3$ : $(1 - p)^{3} > \\dfrac{1}{3}$ équivaut à $1 - p > \\left(\\dfrac{1}{3}\\right)^{1/3}$, donc à $p < 1 - \\left(\\dfrac{1}{3}\\right)^{1/3} \\approx 0{,}31$. Le regroupement par $3$ est avantageux tant que la prévalence est inférieure à $31$ % environ.

**5.** • L'analyse n'est pas parfaite. Un seul prélèvement positif dilué parmi $50$ peut passer inaperçu : on aurait un faux négatif, et $50$ personnes seraient rassurées à tort.
• Si le mélange est positif, il faut $50$ analyses de plus, ce qui retarde le résultat pour tout le groupe.
On peut ajouter que les personnes d'une même famille ne sont pas infectées indépendamment.

**Erreur fréquente.** Oublier l'analyse du mélange quand il est positif : on fait alors $n + 1$ analyses, et non $n$.`
    }
  ],
  "pass-03": [
    {
      id: "pass-03-ds-01",
      title: "Évaluer un test sur 500 personnes",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Pour évaluer un nouveau test, on l'essaie sur $200$ malades et $300$ personnes non malades. Il est positif chez $180$ malades et chez $30$ personnes non malades.

1. Construire le tableau $2 \\times 2$ avec les vrais positifs, les faux positifs, les faux négatifs, les vrais négatifs et les totaux.
2. Calculer la sensibilité et la spécificité.
3. Calculer les valeurs prédictives positive et négative dans cette étude. Arrondir au millième.
4. Quelle est la prévalence dans l'étude ? D'où vient cette valeur ?
5. Une brochure annonce : « Si le test est positif, vous avez $86$ % de risques d'être malade. » Le test doit être proposé à toute la population, où la maladie touche $1$ % des personnes. La brochure est-elle exacte ? Calculer la valeur prédictive positive dans cette population, arrondie au millième.`,
      solution: `**1.**

| | Malades | Non-malades | Total |
|:---|:---:|:---:|:---:|
| Test $+$ | VP $= 180$ | FP $= 30$ | $210$ |
| Test $-$ | FN $= 20$ | VN $= 270$ | $290$ |
| Total | $200$ | $300$ | $500$ |

**2.** $Se = \\dfrac{180}{200} = 0{,}9$ et $Sp = \\dfrac{270}{300} = 0{,}9$.

**3.** $VPP = \\dfrac{180}{210} \\approx 0{,}857$ et $VPN = \\dfrac{270}{290} \\approx 0{,}931$.

**4.** $\\dfrac{200}{500} = 0{,}4$, soit $40$ %. Cette valeur ne reflète pas la population : ce sont les chercheurs qui ont **choisi** d'inclure $200$ malades et $300$ non-malades.

**5.** La brochure est fausse. Elle utilise une valeur prédictive calculée avec une prévalence de $40$ %. Dans la population, avec $p = 0{,}01$ :
$$VPP = \\frac{0{,}9 \\times 0{,}01}{0{,}9 \\times 0{,}01 + 0{,}1 \\times 0{,}99} = \\frac{0{,}009}{0{,}108} \\approx 0{,}083.$$
Une personne positive n'a qu'environ $8$ % de risques d'être malade. Un examen de confirmation est nécessaire.

**Erreur fréquente.** Transporter les valeurs prédictives d'une étude à une autre population. Seules $Se$ et $Sp$ peuvent être réutilisées, si les malades sont comparables.`
    },
    {
      id: "pass-03-ds-02",
      title: "Le même test chez l'enfant et chez l'adulte",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Un test rapide recherche une bactérie responsable de certaines angines. Sa sensibilité est $92$ % et sa spécificité $96$ %. La bactérie est en cause dans $35$ % des angines de l'enfant et dans $10$ % des angines de l'adulte.

1. Calculer la valeur prédictive positive chez l'enfant, puis chez l'adulte. Arrondir au millième.
2. Calculer la valeur prédictive négative dans les deux cas. Arrondir au millième.
3. Présenter les quatre résultats dans un tableau et décrire l'effet de la prévalence.
4. On teste $1\\,000$ adultes atteints d'angine.
   a) Combien de tests positifs attend-on ? Combien sont de faux positifs ?
   b) Sans test, on donnerait un antibiotique à tous. Combien de traitements inutiles évite-t-on grâce au test ? Combien de malades ne seraient pas traités ?
5. Un médecin dit : « Chez l'adulte, plus d'un test positif sur quatre est faux : ce test est moins spécifique chez l'adulte. » Corriger son vocabulaire et son raisonnement.`,
      solution: `**1.** • Enfant ($p = 0{,}35$) : $VPP = \\dfrac{0{,}92 \\times 0{,}35}{0{,}92 \\times 0{,}35 + 0{,}04 \\times 0{,}65} = \\dfrac{0{,}322}{0{,}348} \\approx 0{,}925$.
• Adulte ($p = 0{,}10$) : $VPP = \\dfrac{0{,}92 \\times 0{,}10}{0{,}92 \\times 0{,}10 + 0{,}04 \\times 0{,}90} = \\dfrac{0{,}092}{0{,}128} \\approx 0{,}719$.

**2.** • Enfant : $VPN = \\dfrac{0{,}96 \\times 0{,}65}{0{,}96 \\times 0{,}65 + 0{,}08 \\times 0{,}35} = \\dfrac{0{,}624}{0{,}652} \\approx 0{,}957$.
• Adulte : $VPN = \\dfrac{0{,}96 \\times 0{,}90}{0{,}96 \\times 0{,}90 + 0{,}08 \\times 0{,}10} = \\dfrac{0{,}864}{0{,}872} \\approx 0{,}991$.

**3.**

| | Prévalence | $VPP$ | $VPN$ |
|:---|:---:|:---:|:---:|
| Enfant | $35$ % | $0{,}925$ | $0{,}957$ |
| Adulte | $10$ % | $0{,}719$ | $0{,}991$ |

Quand la prévalence diminue, la $VPP$ diminue et la $VPN$ augmente.

**4. a)** Sur $1\\,000$ adultes, la bactérie est en cause chez $100$, et pas chez les $900$ autres. On attend $0{,}92 \\times 100 = 92$ vrais positifs et $0{,}04 \\times 900 = 36$ faux positifs, soit $128$ tests positifs.

**b)** Sans test, on traiterait inutilement $900$ adultes. Avec le test, on n'en traite inutilement que $36$ : on évite $900 - 36 = 864$ traitements inutiles.
En revanche, $100 - 92 = 8$ malades ont un test négatif et ne seraient pas traités.

**5.** Il confond la spécificité et la valeur prédictive. La spécificité vaut $96$ % dans les deux cas : seuls $4$ % des adultes **non malades** ont un test positif. Ce qui change, c'est la proportion de faux parmi les **positifs** : $1 - 0{,}719 = 0{,}281$ chez l'adulte. Elle est plus grande parce que la bactérie y est plus rare, et non parce que le test serait moins bon.`
    },
    {
      id: "pass-03-ds-03",
      title: "Choisir un seuil avec une courbe ROC",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On dose un marqueur dans le sang de $100$ malades et de $100$ personnes non malades. Le test est déclaré positif quand le dosage est **supérieur ou égal** à un seuil à choisir.

| Dosage (µg/L) | $[0 ; 10[$ | $[10 ; 20[$ | $[20 ; 30[$ | $30$ et plus |
|:---|:---:|:---:|:---:|:---:|
| Malades | $5$ | $15$ | $30$ | $50$ |
| Non-malades | $50$ | $30$ | $15$ | $5$ |

1. Pour chacun des seuils $10$, $20$ et $30$, calculer la sensibilité et la spécificité.
2. Quand le seuil augmente, comment évoluent $Se$ et $Sp$ ? L'expliquer sans calcul.
3. Placer les trois points de la courbe ROC (abscisse $1 - Sp$, ordonnée $Se$), avec les points $(0 ; 0)$ et $(1 ; 1)$. Relier les points par des segments.
4. Calculer l'aire sous cette ligne brisée. Interpréter cette valeur, sachant qu'un test sans intérêt donne $0{,}5$.
5. Calculer l'indice de Youden $J = Se + Sp - 1$ pour chaque seuil. Quel seuil propose-t-il ?
6. Le marqueur doit servir à repérer une maladie grave et curable, à l'aide d'un examen de confirmation sans danger. Quel seuil choisir ? Et si un test positif conduisait directement à une opération lourde ?`,
      solution: `**1.** • Seuil $10$ : les malades positifs sont $15 + 30 + 50 = 95$, donc $Se = 0{,}95$. Les non-malades négatifs sont $50$, donc $Sp = 0{,}50$.
• Seuil $20$ : $Se = \\dfrac{30 + 50}{100} = 0{,}80$ et $Sp = \\dfrac{50 + 30}{100} = 0{,}80$.
• Seuil $30$ : $Se = \\dfrac{50}{100} = 0{,}50$ et $Sp = \\dfrac{50 + 30 + 15}{100} = 0{,}95$.

**2.** Avec un seuil plus haut, il est plus difficile d'être positif. On manque plus de malades : $Se$ diminue. On accuse à tort moins de non-malades : $Sp$ augmente.

**3.** Les points sont $(0{,}05 ; 0{,}50)$ pour le seuil $30$, $(0{,}20 ; 0{,}80)$ pour le seuil $20$ et $(0{,}50 ; 0{,}95)$ pour le seuil $10$.

<svg class="geo-svg-figure" viewBox="0 0 340 320" width="340" height="320" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe ROC formée de segments, passant par (0 ; 0), (0,05 ; 0,50) pour le seuil 30, (0,20 ; 0,80) pour le seuil 20, (0,50 ; 0,95) pour le seuil 10 et (1 ; 1). La diagonale est en pointillés." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="101.6" y1="28" x2="101.6" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="157.2" y1="28" x2="157.2" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="212.8" y1="28" x2="212.8" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="268.4" y1="28" x2="268.4" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="324" y1="28" x2="324" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="278" x2="324" y2="278" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="228" x2="324" y2="228" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="178" x2="324" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="128" x2="324" y2="128" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="78" x2="324" y2="78" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="324" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="278" x2="324" y2="278" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="278" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="295" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="101.6" y="295" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,2</text><text x="157.2" y="295" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,4</text><text x="212.8" y="295" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,6</text><text x="268.4" y="295" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,8</text><text x="324" y="295" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="40" y="282" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="232" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><text x="40" y="182" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,4</text><text x="40" y="132" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,6</text><text x="40" y="82" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,8</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="324" y="314" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1 − Sp</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Se</text><line x1="46" y1="278" x2="324" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M46,278 L59.9,153 L101.6,78 L185,40.5 L324,28" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="59.9" cy="153" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="101.6" cy="78" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="185" cy="40.5" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="71" y="160.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">seuil 30</text><text x="112.7" y="90.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">seuil 20</text><text x="190.6" y="58" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">seuil 10</text></svg>

**4.** On additionne quatre trapèzes :
$$\\begin{aligned} &0{,}05 \\times \\frac{0 + 0{,}5}{2} + 0{,}15 \\times \\frac{0{,}5 + 0{,}8}{2} \\\\ &+ 0{,}3 \\times \\frac{0{,}8 + 0{,}95}{2} + 0{,}5 \\times \\frac{0{,}95 + 1}{2}. \\end{aligned}$$
Soit $0{,}0125 + 0{,}0975 + 0{,}2625 + 0{,}4875 = 0{,}86$.
Si l'on prend au hasard un malade et un non-malade, le malade a le dosage le plus élevé dans environ $86$ % des cas. Le marqueur distingue bien les deux groupes, sans être parfait.

**5.** • Seuil $10$ : $J = 0{,}95 + 0{,}50 - 1 = 0{,}45$.
• Seuil $20$ : $J = 0{,}80 + 0{,}80 - 1 = 0{,}60$.
• Seuil $30$ : $J = 0{,}50 + 0{,}95 - 1 = 0{,}45$.
Le seuil proposé est $20$ µg/L.

**6.** • Maladie grave et curable, confirmation sans danger : on veut manquer le moins de malades possible. On choisit une grande sensibilité, donc le seuil $10$. Les faux positifs seront corrigés par l'examen de confirmation.
• Opération lourde : un faux positif serait opéré pour rien. On choisit une grande spécificité, donc le seuil $30$.
L'indice de Youden donne le même poids aux deux erreurs. Il ne remplace pas une réflexion sur leurs conséquences.`
    },
    {
      id: "pass-03-ds-04",
      title: "Exclure une maladie avec un dosage",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un dosage sert à exclure une maladie aux urgences. Sa sensibilité est $95$ % et sa spécificité $40$ %.

1. Calculer les deux rapports de vraisemblance $RV^{+}$ et $RV^{-}$. Arrondir $RV^{+}$ au centième. Lequel des deux résultats, positif ou négatif, apporte une information utile ?
2. Avant le dosage, le médecin estime la probabilité de la maladie à partir des symptômes : $0{,}1$ (faible), $0{,}3$ (moyenne) ou $0{,}6$ (forte). Le résultat est **négatif**. Dans chaque cas, calculer la probabilité après le test, en passant par les cotes. Arrondir au millième.
3. On accepte d'exclure la maladie si sa probabilité est inférieure à $2$ %.
   a) Dans lequel des trois cas peut-on l'exclure ?
   b) Déterminer la plus grande probabilité avant le test pour laquelle un résultat négatif permet d'exclure la maladie. Arrondir au centième.
4. Un patient de probabilité « moyenne » a un résultat positif. Quelle est sa probabilité après le test ? Arrondir au millième. Le résultat positif change-t-il la prise en charge ?
5. Un service décide de faire ce dosage à tous les patients, sans les examiner avant : « S'il est négatif, on exclut la maladie. » Expliquer le danger de cette règle à l'aide de la question 2.`,
      solution: `**1.** $RV^{+} = \\dfrac{0{,}95}{1 - 0{,}40} = \\dfrac{0{,}95}{0{,}6} \\approx 1{,}58$ et $RV^{-} = \\dfrac{1 - 0{,}95}{0{,}40} = 0{,}125$.
Un résultat positif change peu la probabilité, car $RV^{+}$ est proche de $1$. Un résultat négatif est plus utile : il divise la cote par $8$.

**2.** Cote après $=$ cote avant $\\times\\, 0{,}125$, puis probabilité $= \\dfrac{\\text{cote}}{1 + \\text{cote}}$.

| Avant | Cote avant | Cote après | Après |
|:---:|:---:|:---:|:---:|
| $0{,}1$ | $\\dfrac{0{,}1}{0{,}9} \\approx 0{,}1111$ | $0{,}0139$ | $0{,}014$ |
| $0{,}3$ | $\\dfrac{0{,}3}{0{,}7} \\approx 0{,}4286$ | $0{,}0536$ | $0{,}051$ |
| $0{,}6$ | $\\dfrac{0{,}6}{0{,}4} = 1{,}5$ | $0{,}1875$ | $0{,}158$ |

**3. a)** Seulement dans le premier cas : $1{,}4$ % est inférieur à $2$ %.

**b)** Une probabilité de $0{,}02$ correspond à la cote $\\dfrac{0{,}02}{0{,}98} = \\dfrac{1}{49}$. La cote avant le test doit donc être inférieure à $\\dfrac{1}{49 \\times 0{,}125} = \\dfrac{8}{49}$. La probabilité correspondante est
$$\\frac{8/49}{1 + 8/49} = \\frac{8}{57} \\approx 0{,}14.$$
Au-delà de $14$ % environ avant le test, un résultat négatif ne suffit pas.

**4.** Cote avant : $\\dfrac{3}{7}$. Cote après : $\\dfrac{3}{7} \\times \\dfrac{0{,}95}{0{,}6} \\approx 0{,}679$. Probabilité : $\\dfrac{0{,}679}{1{,}679} \\approx 0{,}404$.
Elle passe de $30$ % à $40$ % : la maladie n'est ni confirmée ni exclue. Il faut un autre examen, comme on l'aurait décidé sans ce dosage.

**5.** Un résultat négatif n'a pas la même signification pour tous. Chez un patient dont les symptômes sont très évocateurs, il reste $16$ % de risques d'être malade après un dosage négatif : le renvoyer chez lui serait dangereux. Il faut donc estimer la probabilité **avant** de demander le test, et réserver cette règle aux patients à faible probabilité.

**Erreur fréquente.** Multiplier la probabilité, et non la cote, par $RV$.`
    },
    {
      id: "pass-03-ds-05",
      title: "Associer deux tests : lecture d'un article",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un article compare deux façons d'associer deux tests, A et B, pour dépister une maladie. Le test A a une sensibilité de $0{,}90$ et une spécificité de $0{,}80$. Le test B a une sensibilité de $0{,}80$ et une spécificité de $0{,}95$. Les auteurs supposent que, chez les malades comme chez les non-malades, les résultats des deux tests sont indépendants.

• Stratégie **« et »** : on est déclaré positif si A et B sont tous deux positifs.
• Stratégie **« ou »** : on est déclaré positif si au moins un des deux tests est positif.

1. Montrer que la stratégie « et » a pour sensibilité $0{,}72$ et pour spécificité $0{,}99$.
2. Calculer la sensibilité et la spécificité de la stratégie « ou ».
3. On applique chaque stratégie à $10\\,000$ personnes, avec une prévalence de $3$ %. Pour chacune, calculer le nombre de vrais positifs, de faux négatifs et de faux positifs, puis la valeur prédictive positive, arrondie au millième.
4. Avec la stratégie « et », on peut faire le test A à tous, puis le test B seulement aux personnes positives à A. Combien de tests B sont alors nécessaires ? Le résultat final change-t-il ?
5. L'article conclut : « La stratégie “et” est la meilleure, car sa valeur prédictive positive est six fois plus élevée. » Discuter cette conclusion. Dans quelle situation la stratégie « ou » serait-elle préférable ?
6. En lisant la méthode, on apprend que les malades de l'étude étaient hospitalisés, à un stade avancé, et que les deux tests mesurent la même protéine. Indiquer deux raisons de douter des résultats.`,
      solution: `**1.** • Un malade est positif aux deux tests avec la probabilité $0{,}90 \\times 0{,}80 = 0{,}72$ : c'est la sensibilité.
• Un non-malade est positif à A avec la probabilité $0{,}20$ et à B avec la probabilité $0{,}05$. Il est positif aux deux avec la probabilité $0{,}20 \\times 0{,}05 = 0{,}01$. La spécificité est $1 - 0{,}01 = 0{,}99$.

**2.** • Un malade est manqué si les deux tests sont négatifs : $0{,}10 \\times 0{,}20 = 0{,}02$. La sensibilité est $1 - 0{,}02 = 0{,}98$.
• Un non-malade est déclaré négatif si les deux tests sont négatifs. La spécificité est $0{,}80 \\times 0{,}95 = 0{,}76$.

**3.** Il y a $300$ malades et $9\\,700$ non-malades.

| | VP | FN | FP | $VPP$ |
|:---|:---:|:---:|:---:|:---:|
| « et » | $216$ | $84$ | $97$ | $0{,}690$ |
| « ou » | $294$ | $6$ | $2\\,328$ | $0{,}112$ |

Détail pour « et » : $0{,}72 \\times 300 = 216$ ; $0{,}01 \\times 9\\,700 = 97$ ; $\\dfrac{216}{216 + 97} \\approx 0{,}690$.
Détail pour « ou » : $0{,}98 \\times 300 = 294$ ; $0{,}24 \\times 9\\,700 = 2\\,328$ ; $\\dfrac{294}{294 + 2\\,328} \\approx 0{,}112$.

**4.** Les personnes positives à A sont $0{,}90 \\times 300 = 270$ malades et $0{,}20 \\times 9\\,700 = 1\\,940$ non-malades, soit $2\\,210$ personnes. Il suffit de $2\\,210$ tests B au lieu de $10\\,000$.
Le résultat final ne change pas : une personne négative à A ne pouvait pas être déclarée positive.

**5.** La valeur prédictive positive est bien six fois plus élevée. Mais ce critère ne regarde que les personnes déclarées positives. La stratégie « et » laisse passer $84$ malades sur $300$, contre $6$ pour la stratégie « ou ».
Le choix dépend des conséquences.
• « Et » : si un faux positif conduit à un traitement lourd ou dangereux.
• « Ou » : si manquer un malade est grave, et si un examen de confirmation simple permet ensuite d'écarter les $2\\,328$ faux positifs.

**6.** • **Biais de spectre** : des malades à un stade avancé sont plus faciles à détecter. Lors d'un dépistage, les formes débutantes donneraient des sensibilités plus faibles.
• **Indépendance douteuse** : si les deux tests mesurent la même protéine, ils se trompent souvent sur les mêmes personnes. La stratégie « et » élimine alors moins de faux positifs que prévu, et la stratégie « ou » rattrape moins de malades que prévu.

**Erreur fréquente.** Pour la stratégie « ou », additionner les sensibilités : $0{,}90 + 0{,}80$ dépasse $1$.`
    }
  ],
  "pass-04": [
    {
      id: "pass-04-ds-01",
      title: "Une allergie dans un petit groupe",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Dans une population, $25$ % des personnes sont allergiques aux pollens. On choisit au hasard $12$ personnes dans cette grande population. On note $X$ le nombre de personnes allergiques. Arrondir les probabilités au millième.

1. Justifier que $X$ suit une loi binomiale, et donner ses paramètres.
2. Calculer $E(X)$, $V(X)$ et l'écart type de $X$.
3. Calculer $P(X = 0)$, $P(X = 1)$, puis $P(X \\leq 1)$.
4. Calculer $P(X = 3)$. Est-il surprenant de ne pas observer exactement $3$ personnes allergiques ?
5. On choisit maintenant les $12$ membres d'une même famille. Peut-on encore utiliser cette loi ? Justifier.`,
      solution: `**1.** On répète $12$ fois une épreuve à deux issues, avec la probabilité de succès $0{,}25$. La population est grande : retirer quelques personnes ne change presque pas cette probabilité, et les choix sont indépendants. Donc $X$ suit $\\mathcal{B}(12 ; 0{,}25)$.

**2.** $E(X) = 12 \\times 0{,}25 = 3$ ; $V(X) = 12 \\times 0{,}25 \\times 0{,}75 = 2{,}25$ ; $\\sigma(X) = \\sqrt{2{,}25} = 1{,}5$.

**3.** $P(X = 0) = 0{,}75^{12} \\approx 0{,}032$.
$P(X = 1) = 12 \\times 0{,}25 \\times 0{,}75^{11} \\approx 0{,}127$.
$P(X \\leq 1) = 0{,}75^{12} + 12 \\times 0{,}25 \\times 0{,}75^{11} \\approx 0{,}158$.

**4.** $P(X = 3) = \\dbinom{12}{3} \\times 0{,}25^{3} \\times 0{,}75^{9} \\approx 0{,}258$.
Non, ce n'est pas surprenant : dans près de trois groupes sur quatre, on observe un autre nombre que $3$. L'espérance est une moyenne sur un grand nombre de groupes.

**5.** Non. L'allergie est en partie héréditaire, et la famille partage le même environnement. Savoir qu'un membre est allergique augmente la probabilité pour les autres : les épreuves ne sont plus indépendantes. La loi binomiale ne s'applique pas.`
    },
    {
      id: "pass-04-ds-02",
      title: "Admissions de nuit aux urgences",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Le nombre $X$ de patients admis en réanimation pendant une nuit suit une loi de Poisson de paramètre $3$. Arrondir les probabilités au millième.

1. Que valent l'espérance et l'écart type de $X$ ?
2. Calculer la probabilité qu'aucun patient ne soit admis, puis la probabilité d'admettre au plus deux patients.
3. Le service garde cinq lits libres pour la nuit. On donne $P(X = 3) \\approx 0{,}224$, $P(X = 4) \\approx 0{,}168$ et $P(X = 5) \\approx 0{,}101$.
   a) Calculer la probabilité que ces lits ne suffisent pas.
   b) Sur un mois de $30$ nuits, combien de fois cela arrive-t-il en moyenne ?
4. On suppose que les nuits sont indépendantes.
   a) Quelle loi suit le nombre d'admissions en deux nuits ?
   b) Calculer la probabilité de n'avoir aucune admission en deux nuits, de deux façons. Donner trois chiffres significatifs.
5. Une nuit, un accident de car conduit $9$ patients en réanimation en même temps. Pourquoi la loi de Poisson ne décrit-elle pas bien cette situation ? Que faut-il prévoir en plus des cinq lits ?`,
      solution: `**1.** Pour une loi de Poisson, $E(X) = V(X) = 3$. L'écart type est $\\sqrt{3} \\approx 1{,}73$.

**2.** $P(X = 0) = e^{-3} \\approx 0{,}050$.
$$P(X \\leq 2) = e^{-3}\\left(1 + 3 + \\frac{3^{2}}{2}\\right) = 8{,}5e^{-3} \\approx 0{,}423.$$

**3. a)** Les lits ne suffisent pas si $X \\geq 6$. Or
$$P(X \\leq 5) \\approx 0{,}423 + 0{,}224 + 0{,}168 + 0{,}101 = 0{,}916.$$
Donc $P(X \\geq 6) \\approx 1 - 0{,}916 = 0{,}084$.

**b)** $30 \\times 0{,}084 = 2{,}52$ : environ deux à trois nuits par mois.

**4. a)** Le paramètre est proportionnel à la durée : le nombre d'admissions en deux nuits suit $\\mathcal{P}(6)$.

**b)** • Avec cette loi : $e^{-6} \\approx 0{,}00248$.
• Avec l'indépendance : $e^{-3} \\times e^{-3} = e^{-6}$. On retrouve le même résultat.

**5.** La loi de Poisson suppose que les admissions se produisent **indépendamment** les unes des autres. Dans un accident de car, elles ont toutes la même cause et arrivent ensemble. Avec la loi de Poisson, admettre $9$ patients ou plus une même nuit serait très rare ; en réalité, un accident collectif suffit.
Il faut donc un plan particulier pour ces situations : appel de renfort, ouverture de lits supplémentaires, accord avec d'autres hôpitaux.

**Erreur fréquente.** Pour deux nuits, multiplier $P(X = k)$ par $2$. C'est le paramètre $\\lambda$ que l'on multiplie par $2$.`
    },
    {
      id: "pass-04-ds-03",
      title: "Effet indésirable rare après la mise sur le marché",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un médicament provoque une atteinte du foie chez $1$ patient sur $2\\,000$. Avant sa mise sur le marché, il est étudié chez $5\\,000$ patients indépendants. On note $X$ le nombre d'atteintes du foie observées.

1. Quelle est la loi exacte de $X$ ? Justifier qu'on peut l'approcher par une loi de Poisson, et donner son paramètre.
2. Avec cette approximation, calculer $P(X = 0)$ puis $P(X \\geq 1)$. Arrondir au millième.
3. a) Comparer la valeur approchée de $P(X = 0)$ à la valeur exacte $\\left(1 - \\dfrac{1}{2\\,000}\\right)^{5\\,000}$, au cent-millième près.
   b) Quel est l'intérêt de l'approximation ?
4. On donne $P(X \\leq 4) \\approx 0{,}891$. L'agence de surveillance réagit à partir de $5$ cas. Quelle est la probabilité qu'elle réagisse pendant l'étude ?
5. a) Combien de patients faut-il étudier pour avoir au moins $95$ % de chances d'observer au moins un cas ? Utiliser la loi de Poisson et arrondir à l'entier supérieur.
   b) Expliquer pourquoi la surveillance d'un médicament continue après sa mise sur le marché.
6. L'étude observe finalement un seul cas. Un responsable conclut : « Le risque est de $1$ sur $5\\,000$. » Que penser de cette conclusion ?`,
      solution: `**1.** $X$ suit la loi $\\mathcal{B}\\left(5\\,000 ; \\dfrac{1}{2\\,000}\\right)$. Ici $n \\geq 30$ et $p = 0{,}0005 \\leq 0{,}1$, avec $np = \\dfrac{5\\,000}{2\\,000} = 2{,}5$ modéré : on approche $X$ par une loi $\\mathcal{P}(2{,}5)$.

**2.** $P(X = 0) \\approx e^{-2{,}5} \\approx 0{,}082$ et $P(X \\geq 1) \\approx 1 - e^{-2{,}5} \\approx 0{,}918$.

**3. a)** Valeur exacte : $\\left(1 - \\dfrac{1}{2\\,000}\\right)^{5\\,000} \\approx 0{,}08203$. Valeur approchée : $e^{-2{,}5} \\approx 0{,}08208$. L'écart est d'environ $0{,}00005$.

**b)** Les calculs sont bien plus simples, surtout pour $P(X = k)$ avec $k \\geq 2$, et le résultat est presque le même. On n'a besoin que du paramètre $np$.

**4.** $P(X \\geq 5) \\approx 1 - 0{,}891 = 0{,}109$. Il y a environ $11$ % de chances que l'agence réagisse pendant l'étude.

**5. a)** Pour $n$ patients, $P(X \\geq 1) \\approx 1 - e^{-n/2\\,000}$. On résout $1 - e^{-n/2\\,000} \\geq 0{,}95$ :
$$e^{-n/2\\,000} \\leq 0{,}05 \\iff n \\geq 2\\,000\\ln 20.$$
Or $2\\,000\\ln 20 \\approx 5\\,991{,}5$ : il faut au moins $5\\,992$ patients.

**b)** Beaucoup d'effets sont encore plus rares. Une étude de quelques milliers de patients peut ne pas les voir. Après la mise sur le marché, des centaines de milliers de patients prennent le médicament : les effets rares apparaissent alors.

**6.** Le nombre de cas varie beaucoup d'une étude à l'autre. Avec un vrai risque de $1$ sur $2\\,000$, la probabilité d'observer exactement un cas est $2{,}5e^{-2{,}5} \\approx 0{,}205$ : un résultat courant. L'étude est donc compatible avec un risque $2{,}5$ fois plus grand que celui annoncé. On doit accompagner l'estimation $\\dfrac{1}{5\\,000}$ d'un intervalle de confiance, qui serait très large ici.`
    },
    {
      id: "pass-04-ds-04",
      title: "Deux sources d'appels au centre 15",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un centre d'appels d'urgence reçoit, par tranche de dix minutes, $X$ appels pour des malaises et $Y$ appels pour des accidents. On suppose que $X$ suit $\\mathcal{P}(5)$, que $Y$ suit $\\mathcal{P}(3)$, et que $X$ et $Y$ sont indépendantes. On note $S = X + Y$ le nombre total d'appels.

1. Quelle est la loi de $S$ ? Donner son espérance et son écart type, arrondi au centième.
2. Calculer $P(S = 6)$, arrondi au millième.
3. a) Calculer $P(X = 4)$ et $P(Y = 2)$, arrondis au millième.
   b) En déduire $P(X = 4 \\mid S = 6)$, arrondi au centième.
4. a) Démontrer que, pour $k$ entier de $0$ à $6$ :
   $$P(X = k \\mid S = 6) = \\binom{6}{k}\\left(\\frac{5}{8}\\right)^{k}\\left(\\frac{3}{8}\\right)^{6-k}.$$
   b) Quelle loi reconnaît-on ? Vérifier le résultat de la question 3b.
5. On note $D = X - Y$ la différence entre les deux nombres d'appels. Calculer $E(D)$ et $V(D)$. La variable $D$ peut-elle suivre une loi de Poisson ? Donner deux arguments.
6. Une tempête augmente à la fois le nombre de malaises et le nombre d'accidents. Quelle hypothèse faut-il abandonner ? Si l'on garde quand même la loi trouvée à la question 1, risque-t-on de prévoir trop ou trop peu d'opérateurs pour les nuits de tempête ?`,
      solution: `**1.** La somme de deux variables de Poisson indépendantes suit une loi de Poisson, et les paramètres s'ajoutent : $S$ suit $\\mathcal{P}(8)$. $E(S) = 8$ et $\\sigma(S) = \\sqrt{8} \\approx 2{,}83$.

**2.** $P(S = 6) = e^{-8} \\times \\dfrac{8^{6}}{6!} \\approx 0{,}122$.

**3. a)** $P(X = 4) = e^{-5} \\times \\dfrac{5^{4}}{4!} \\approx 0{,}175$ et $P(Y = 2) = e^{-3} \\times \\dfrac{3^{2}}{2!} \\approx 0{,}224$.

**b)** « $X = 4$ et $S = 6$ » équivaut à « $X = 4$ et $Y = 2$ ». Par indépendance :
$$P(X = 4 \\mid S = 6) = \\frac{P(X = 4) \\times P(Y = 2)}{P(S = 6)}.$$
Avec les valeurs arrondies : $\\dfrac{0{,}175 \\times 0{,}224}{0{,}122} \\approx 0{,}32$.

**4. a)** De même, pour $k$ de $0$ à $6$ :
$$\\begin{aligned} P(X = k \\mid S = 6) &= \\frac{e^{-5}\\dfrac{5^{k}}{k!} \\times e^{-3}\\dfrac{3^{6-k}}{(6-k)!}}{e^{-8}\\dfrac{8^{6}}{6!}} \\\\ &= \\frac{6!}{k!\\,(6-k)!} \\times \\frac{5^{k} \\times 3^{6-k}}{8^{6}}. \\end{aligned}$$
Les exponentielles se simplifient, car $e^{-5} \\times e^{-3} = e^{-8}$. Comme $8^{6} = 8^{k} \\times 8^{6-k}$, on obtient la formule annoncée.

**b)** C'est la loi binomiale $\\mathcal{B}\\left(6 ; \\dfrac{5}{8}\\right)$. Parmi les $6$ appels reçus, chacun est un malaise avec la probabilité $\\dfrac{5}{8}$. Pour $k = 4$ : $15 \\times \\left(\\dfrac{5}{8}\\right)^{4} \\times \\left(\\dfrac{3}{8}\\right)^{2} \\approx 0{,}32$. On retrouve le résultat.

**5.** $E(D) = 5 - 3 = 2$. Par indépendance, $V(D) = V(X) + V(Y) = 5 + 3 = 8$.
$D$ ne suit pas une loi de Poisson : son espérance ($2$) et sa variance ($8$) sont différentes, et elle peut prendre des valeurs négatives.

**6.** $X$ et $Y$ ne sont plus **indépendantes** : la tempête les fait augmenter ensemble. De plus, les paramètres $5$ et $3$ ne sont plus les bons ce jour-là. Le total est plus grand et varie davantage que ne le prévoit $\\mathcal{P}(8)$. On prévoirait donc **trop peu** d'opérateurs pour les nuits de tempête.

**Erreur fréquente.** Écrire $V(X - Y) = 5 - 3$. Les variances de variables indépendantes s'ajoutent toujours.`
    },
    {
      id: "pass-04-ds-05",
      title: "Un regroupement de cas est-il inquiétant ?",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Dans une commune, on a diagnostiqué $7$ cas d'une maladie rare en dix ans. D'après les taux nationaux, on y attend en moyenne $2{,}4$ cas. Les habitants pensent qu'une usine voisine en est la cause. On modélise le nombre de cas $X$ dans une commune de cette taille par une loi $\\mathcal{P}(2{,}4)$, quand il n'y a aucune cause locale.

On donne :

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $P(X = k)$ | $0{,}0907$ | $0{,}2177$ | $0{,}2613$ | $0{,}2090$ | $0{,}1254$ | $0{,}0602$ | $0{,}0241$ |

1. Pourquoi une loi de Poisson est-elle un modèle raisonnable ?
2. Retrouver par le calcul la valeur de $P(X = 2)$.
3. Calculer $P(X \\geq 7)$. Pris isolément, le résultat de cette commune est-il surprenant ?
4. Le pays compte $200$ communes de cette taille. On suppose qu'aucune n'a de cause locale, et que leurs résultats sont indépendants.
   a) Combien de communes, en moyenne, ont au moins $7$ cas par le seul hasard ?
   b) Calculer la probabilité qu'au moins une commune ait au moins $7$ cas. Arrondir au centième.
   c) L'étude a été lancée **après** la découverte des $7$ cas par les habitants. En quoi cela change-t-il l'interprétation de la question 3 ?
5. Un chercheur dispose des nombres de cas des $200$ communes : la moyenne est $2{,}4$ et la variance $5{,}1$.
   a) Que devrait valoir la variance si la loi de Poisson convenait à toutes les communes ?
   b) Proposer une explication à cet écart.
6. Que répondre aux habitants ? Proposer une étude qui permettrait de mieux tester le rôle de l'usine.`,
      solution: `**1.** La commune compte beaucoup d'habitants, et chacun a une très faible probabilité d'avoir la maladie. Le nombre de cas suit à peu près une loi binomiale avec $n$ grand et $p$ petit : une loi de Poisson l'approche bien. On suppose aussi que les cas sont indépendants, donc que la maladie n'est pas contagieuse.

**2.** $P(X = 2) = e^{-2{,}4} \\times \\dfrac{2{,}4^{2}}{2!} \\approx 0{,}2613$.

**3.** La somme des sept probabilités du tableau est $0{,}9884$. Donc $P(X \\geq 7) \\approx 1 - 0{,}9884 = 0{,}0116$.
Pris isolément, ce résultat est surprenant : il ne se produit par hasard que dans un peu plus de $1$ % des communes.

**4. a)** $200 \\times 0{,}0116 = 2{,}32$ : on attend en moyenne plus de deux communes dans ce cas, sans aucune cause locale.

**b)** Pour une commune, la probabilité d'avoir au plus $6$ cas est $0{,}9884$. Pour les $200$ communes, supposées indépendantes, la probabilité cherchée est
$$1 - 0{,}9884^{200} \\approx 0{,}90.$$

**c)** Le calcul de la question 3 vaut pour une commune choisie **à l'avance**. Ici, on s'intéresse à cette commune parce qu'elle a beaucoup de cas. Or il y a environ $90$ % de chances qu'il existe quelque part une commune avec au moins $7$ cas. La trouver n'a donc rien de surprenant. On ne peut pas choisir la cible après avoir vu où les flèches sont tombées.

**5. a)** Pour une loi de Poisson, la variance est égale à l'espérance : on attend environ $2{,}4$.

**b)** La variance observée est deux fois plus grande : les communes diffèrent plus que le hasard seul ne le permet. Le nombre moyen de cas n'est sans doute pas le même partout. Par exemple, une population plus âgée, un meilleur dépistage ou une cause locale dans certaines communes donnent des paramètres différents.

**6.** Les $7$ cas sont réels, mais ils ne prouvent pas que l'usine soit en cause : un tel regroupement peut se produire par hasard. Ils ne prouvent pas non plus qu'elle soit sans danger. Il faut une étude dont l'hypothèse est fixée **avant** d'observer de nouvelles données. Par exemple : comparer le nombre de nouveaux cas autour de plusieurs usines du même type et dans des communes semblables sans usine, ou suivre les habitants selon leur distance à l'usine.

**Erreur fréquente.** Dire que $0{,}0116$ est la probabilité que l'usine n'y soit pour rien.`
    }
  ],
  "pass-05": [
    {
      id: "pass-05-ds-01",
      title: "Le cholestérol des adultes en bonne santé",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Chez les adultes en bonne santé, le taux de cholestérol $X$, en g/L, suit la loi normale $\\mathcal{N}(2{,}0 ; 0{,}4^{2})$. On donne $\\Phi(1) \\approx 0{,}841$, $\\Phi(1{,}5) \\approx 0{,}933$ et $\\Phi(1{,}645) \\approx 0{,}95$.

1. Calculer la probabilité qu'un adulte en bonne santé ait un taux supérieur à $2{,}6$ g/L.
2. Calculer $P(1{,}6 \\leq X \\leq 2{,}4)$.
3. Déterminer l'intervalle de référence qui contient $95$ % des adultes en bonne santé. Arrondir au centième.
4. Quel taux n'est dépassé que par $5$ % des adultes en bonne santé ? Arrondir au centième.
5. Une personne en bonne santé a un taux de $2{,}85$ g/L. Son compte rendu indique « hors des valeurs de référence ». Est-elle forcément malade ? Combien de personnes en bonne santé, sur $1\\,000$, reçoivent un tel message ?`,
      solution: `**1.** On centre et on réduit : $z = \\dfrac{2{,}6 - 2{,}0}{0{,}4} = 1{,}5$. Donc $P(X > 2{,}6) = 1 - \\Phi(1{,}5) \\approx 0{,}067$.

**2.** Les bornes donnent $z = \\dfrac{1{,}6 - 2{,}0}{0{,}4} = -1$ et $z = \\dfrac{2{,}4 - 2{,}0}{0{,}4} = 1$. Donc
$$P(-1 \\leq Z \\leq 1) = 2\\Phi(1) - 1 \\approx 0{,}682.$$

**3.** $2{,}0 - 1{,}96 \\times 0{,}4 = 1{,}216$ et $2{,}0 + 1{,}96 \\times 0{,}4 = 2{,}784$. L'intervalle de référence est environ $[1{,}22 ; 2{,}78]$ g/L.

**4.** On cherche $x$ tel que $P(X \\leq x) = 0{,}95$. Or $\\Phi(1{,}645) \\approx 0{,}95$, donc $x = 2{,}0 + 1{,}645 \\times 0{,}4 = 2{,}658$. Le seuil est environ $2{,}66$ g/L.

**5.** Non. Par construction, $5$ % des personnes en bonne santé sont hors de l'intervalle : environ $50$ sur $1\\,000$, dont la moitié au-dessus. Un résultat hors des valeurs de référence invite à refaire la mesure ou à examiner la situation. Ce n'est pas un diagnostic.

**Erreur fréquente.** Lire $0{,}4^{2}$ comme l'écart type : le second paramètre est la variance, et l'écart type est $0{,}4$.`
    },
    {
      id: "pass-05-ds-02",
      title: "Le temps entre deux arrivées",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Dans un service d'urgence, la durée $T$ qui sépare deux arrivées de patients, en minutes, suit une loi exponentielle. La durée moyenne est de $20$ minutes. Arrondir les probabilités au millième.

1. Déterminer le paramètre $\\lambda$, avec son unité.
2. Calculer la probabilité d'attendre plus de $30$ minutes le prochain patient, puis la probabilité que le prochain patient arrive en moins de $10$ minutes.
3. Déterminer la **médiane** de $T$ : la durée $m$ telle que $P(T > m) = 0{,}5$. Arrondir au dixième. Pourquoi est-elle inférieure à la moyenne ?
4. Aucun patient n'est arrivé depuis $15$ minutes. Quelle est la probabilité d'attendre encore plus de $30$ minutes ? Justifier par un calcul de probabilité conditionnelle.
5. Un soignant dit : « Cela fait $40$ minutes que personne n'est venu, un patient va forcément arriver bientôt. » Que répond le modèle ? Pourquoi ce modèle est-il discutable sur une journée entière ?`,
      solution: `**1.** $E(T) = \\dfrac{1}{\\lambda} = 20$, donc $\\lambda = \\dfrac{1}{20} = 0{,}05$ par minute.

**2.** $P(T > 30) = e^{-0{,}05 \\times 30} = e^{-1{,}5} \\approx 0{,}223$.
$P(T \\leq 10) = 1 - e^{-0{,}5} \\approx 0{,}393$.

**3.** $e^{-0{,}05m} = 0{,}5$ donne $m = \\dfrac{\\ln 2}{0{,}05} \\approx 13{,}9$ minutes.
La plupart des attentes sont courtes, mais quelques-unes sont très longues. Elles augmentent la moyenne sans changer la médiane.

**4.** L'événement « $T > 45$ » entraîne « $T > 15$ », donc
$$P(T > 45 \\mid T > 15) = \\frac{P(T > 45)}{P(T > 15)} = \\frac{e^{-2{,}25}}{e^{-0{,}75}} = e^{-1{,}5} \\approx 0{,}223.$$
C'est la même probabilité qu'à la question 2 : la loi exponentielle est sans vieillissement.

**5.** Selon le modèle, l'attente passée ne change rien : la durée moyenne jusqu'au prochain patient est toujours de $20$ minutes. Le soignant se trompe.
Mais le modèle suppose un rythme d'arrivée constant. Sur une journée, les patients arrivent plus souvent à certaines heures que la nuit. Il faudrait un paramètre $\\lambda$ différent selon la tranche horaire.

**Erreur fréquente.** Prendre $\\lambda = 20$. Le paramètre est l'inverse de la durée moyenne.`
    },
    {
      id: "pass-05-ds-03",
      title: "Fixer le seuil d'un dosage",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un marqueur sanguin, en unités par litre (U/L), suit la loi $\\mathcal{N}(100 ; 10^{2})$ chez les personnes saines et la loi $\\mathcal{N}(130 ; 15^{2})$ chez les malades. Une personne est déclarée positive si son dosage est supérieur à un seuil $s$.

<svg class="geo-svg-figure" viewBox="0 0 440 220" width="440" height="220" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes en cloche. Personnes saines, en trait plein : centrée en 100, étroite. Malades, en pointillés : centrée en 130, plus large. Une droite verticale marque le seuil 115, entre les deux sommets. Les deux courbes se recouvrent en partie." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="28" x2="20" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="56.7" y1="28" x2="56.7" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="93.5" y1="28" x2="93.5" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="130.2" y1="28" x2="130.2" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="166.9" y1="28" x2="166.9" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="203.6" y1="28" x2="203.6" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="240.4" y1="28" x2="240.4" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="277.1" y1="28" x2="277.1" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="313.8" y1="28" x2="313.8" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="350.5" y1="28" x2="350.5" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="387.3" y1="28" x2="387.3" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="20" y1="178" x2="424" y2="178" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="20" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">70</text><text x="56.7" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">80</text><text x="93.5" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">90</text><text x="130.2" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">100</text><text x="166.9" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">110</text><text x="203.6" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">120</text><text x="240.4" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">130</text><text x="277.1" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">140</text><text x="313.8" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">150</text><text x="350.5" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">160</text><text x="387.3" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">170</text><text x="424" y="195" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">180</text><text x="424" y="214" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Dosage (U/L)</text><line x1="185.3" y1="178" x2="185.3" y2="35.1" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M20,176.4 L23.2,175.9 L26.4,175.4 L29.6,174.6 L32.9,173.7 L36.1,172.7 L39.3,171.3 L42.5,169.8 L45.7,167.9 L48.9,165.7 L52.1,163.1 L55.4,160.1 L58.6,156.7 L61.8,152.9 L65,148.5 L68.2,143.7 L71.4,138.4 L74.6,132.6 L77.8,126.4 L81.1,119.7 L84.3,112.8 L87.5,105.5 L90.7,98.1 L93.9,90.5 L97.1,83 L100.3,75.6 L103.6,68.4 L106.8,61.7 L110,55.5 L113.2,50 L116.4,45.2 L119.6,41.3 L122.8,38.3 L126.1,36.4 L129.3,35.6 L132.5,35.8 L135.7,37.1 L138.9,39.5 L142.1,42.9 L145.3,47.1 L148.5,52.3 L151.8,58.1 L155,64.5 L158.2,71.5 L161.4,78.7 L164.6,86.2 L167.8,93.7 L171,101.3 L174.3,108.6 L177.5,115.8 L180.7,122.6 L183.9,129.1 L187.1,135.1 L190.3,140.7 L193.5,145.8 L196.8,150.4 L200,154.6 L203.2,158.2 L206.4,161.5 L209.6,164.3 L212.8,166.7 L216,168.7 L219.2,170.5 L222.5,171.9 L225.7,173.1 L228.9,174.2 L232.1,175 L235.3,175.6 L238.5,176.2 L241.7,176.6 L245,176.9 L248.2,177.2 L251.4,177.4 L254.6,177.5 L257.8,177.7 L261,177.8 L264.2,177.8 L267.5,177.9 L270.7,177.9 L273.9,177.9 L277.1,178" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><path d="M38.4,177.9 L43.2,177.8 L48,177.8 L52.8,177.7 L57.6,177.6 L62.5,177.5 L67.3,177.3 L72.1,177.1 L76.9,176.8 L81.7,176.5 L86.6,176.1 L91.4,175.5 L96.2,174.9 L101,174.1 L105.9,173.2 L110.7,172.1 L115.5,170.7 L120.3,169.2 L125.1,167.3 L130,165.3 L134.8,162.9 L139.6,160.2 L144.4,157.2 L149.2,153.8 L154.1,150.2 L158.9,146.2 L163.7,141.9 L168.5,137.4 L173.3,132.7 L178.2,127.8 L183,122.8 L187.8,117.7 L192.6,112.8 L197.4,107.9 L202.3,103.2 L207.1,98.9 L211.9,94.9 L216.7,91.4 L221.5,88.4 L226.4,86 L231.2,84.3 L236,83.3 L240.8,83 L245.6,83.4 L250.5,84.6 L255.3,86.4 L260.1,88.9 L264.9,92 L269.7,95.6 L274.6,99.7 L279.4,104.1 L284.2,108.8 L289,113.7 L293.8,118.7 L298.7,123.7 L303.5,128.7 L308.3,133.6 L313.1,138.3 L318,142.8 L322.8,147 L327.6,150.9 L332.4,154.5 L337.2,157.8 L342.1,160.7 L346.9,163.3 L351.7,165.7 L356.5,167.7 L361.3,169.5 L366.2,171 L371,172.3 L375.8,173.4 L380.6,174.3 L385.4,175 L390.3,175.7 L395.1,176.2 L399.9,176.6 L404.7,176.9 L409.5,177.1 L414.4,177.4 L419.2,177.5 L424,177.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-dasharray="7 4"/><text x="86.1" y="53" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">sains</text><text x="299.1" y="99.4" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">malades</text><text x="192.6" y="40.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">s = 115</text></svg>

On donne $\\Phi(0{,}53) \\approx 0{,}702$, $\\Phi(1) \\approx 0{,}841$, $\\Phi(1{,}5) \\approx 0{,}933$ et $\\Phi(1{,}645) \\approx 0{,}95$.

1. Recopier la figure. Hachurer les faux positifs et les faux négatifs pour le seuil $115$.
2. Calculer la spécificité puis la sensibilité du test pour $s = 115$.
3. On veut une sensibilité de $95$ %.
   a) Quel seuil choisir ? Arrondir au dixième.
   b) Quelle est alors la spécificité ? Arrondir au centième.
4. Dans un service, $10$ % des patients testés sont malades. Calculer la valeur prédictive positive pour le seuil $115$. Arrondir au centième.
5. Un fabricant annonce un seuil « qui ne se trompe jamais ». En s'appuyant sur la figure, expliquer pourquoi c'est impossible avec ce marqueur. Que faudrait-il pour qu'un tel seuil existe presque ?`,
      solution: `**1.** • Faux positifs : personnes saines au-dessus du seuil. C'est l'aire sous la courbe de gauche, à droite de $115$.
• Faux négatifs : malades au-dessous du seuil. C'est l'aire sous la courbe de droite, à gauche de $115$.

**2.** • Spécificité : pour les personnes saines, $z = \\dfrac{115 - 100}{10} = 1{,}5$, donc $Sp = \\Phi(1{,}5) \\approx 0{,}933$.
• Sensibilité : pour les malades, $z = \\dfrac{115 - 130}{15} = -1$. Donc $Se = P(Z > -1) = \\Phi(1) \\approx 0{,}841$.

**3. a)** On veut $P(Z > z) = 0{,}95$ chez les malades, donc $z = -1{,}645$. Le seuil est $130 - 1{,}645 \\times 15 = 105{,}325$, soit environ $105{,}3$ U/L.

**b)** Chez les personnes saines : $z = \\dfrac{105{,}3 - 100}{10} = 0{,}53$, donc $Sp = \\Phi(0{,}53) \\approx 0{,}70$. On gagne $11$ points de sensibilité et on en perd $23$ de spécificité.

**4.** Avec $1 - Sp = 0{,}067$ :
$$VPP = \\frac{0{,}841 \\times 0{,}10}{0{,}841 \\times 0{,}10 + 0{,}067 \\times 0{,}90} = \\frac{0{,}0841}{0{,}1444} \\approx 0{,}58.$$

**5.** Les deux courbes se recouvrent : certains dosages, par exemple $115$, se rencontrent chez des personnes saines et chez des malades. Quel que soit le seuil, il reste des faux positifs, des faux négatifs, ou les deux. Déplacer le seuil échange une erreur contre l'autre.
Pour se rapprocher d'un seuil parfait, il faudrait un marqueur dont les deux moyennes soient très éloignées, ou dont les écarts types soient beaucoup plus petits.`
    },
    {
      id: "pass-05-ds-04",
      title: "Prévoir le nombre de complications",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Une opération entraîne une complication légère chez $20$ % des patients. Un hôpital réalise $400$ de ces opérations dans l'année. On note $X$ le nombre de complications.

On donne $\\Phi(1{,}94) \\approx 0{,}974$, $\\Phi(2) \\approx 0{,}977$ et $\\Phi(3) \\approx 0{,}999$.

1. Donner la loi de $X$, son espérance et son écart type. Quelle hypothèse fait-on ?
2. Vérifier que l'on peut approcher la loi de $X$ par une loi normale, et préciser laquelle.
3. a) Calculer une valeur approchée de $P(X \\geq 96)$ sans correction de continuité.
   b) Recommencer avec la correction de continuité, c'est-à-dire en remplaçant $96$ par $95{,}5$. Arrondir la valeur de $z$ au centième.
   c) La valeur exacte est $0{,}0283$. Commenter.
4. Dans quel intervalle, centré sur la moyenne, le nombre de complications a-t-il environ $95$ % de chances de se trouver ? Donner les bornes à l'unité.
5. Une année, l'hôpital compte $104$ complications.
   a) Calculer la valeur de $z$ correspondante et interpréter.
   b) Le directeur veut sanctionner l'équipe. Citer deux explications possibles qu'il faut examiner avant de conclure à une baisse de la qualité des soins.`,
      solution: `**1.** $X$ suit $\\mathcal{B}(400 ; 0{,}2)$, si les complications sont indépendantes d'un patient à l'autre et si chacun a le même risque.
$E(X) = 400 \\times 0{,}2 = 80$ et $\\sigma(X) = \\sqrt{400 \\times 0{,}2 \\times 0{,}8} = \\sqrt{64} = 8$.

**2.** $n = 400 \\geq 30$, $np = 80 \\geq 5$ et $n(1 - p) = 320 \\geq 5$. On approche la loi de $X$ par $\\mathcal{N}(80 ; 8^{2})$.

**3. a)** $z = \\dfrac{96 - 80}{8} = 2$, donc $P(X \\geq 96) \\approx 1 - 0{,}977 = 0{,}023$.

**b)** $z = \\dfrac{95{,}5 - 80}{8} \\approx 1{,}94$, donc $P(X \\geq 96) \\approx 1 - 0{,}974 = 0{,}026$.

**c)** Les deux approximations donnent le bon ordre de grandeur. La correction de continuité est plus proche de la valeur exacte : $X$ ne prend que des valeurs entières, alors que la loi normale est continue.

**4.** $80 - 1{,}96 \\times 8 = 64{,}32$ et $80 + 1{,}96 \\times 8 = 95{,}68$. Le nombre de complications est entre $64$ et $96$ dans environ $95$ % des années.

**5. a)** $z = \\dfrac{104 - 80}{8} = 3$. La probabilité d'observer au moins $104$ complications avec un risque de $20$ % est environ $1 - \\Phi(3) \\approx 0{,}001$. Le hasard seul explique mal ce résultat.

**b)** Le risque a sans doute augmenté cette année, mais l'équipe n'en est pas forcément responsable. Par exemple :
• les patients étaient peut-être plus âgés ou plus fragiles, et le risque de $20$ % n'est pas le leur ;
• les complications légères ont peut-être été mieux recherchées et mieux déclarées.
On doit comparer l'équipe à d'autres équipes qui opèrent des patients semblables.`
    },
    {
      id: "pass-05-ds-05",
      title: "Durée d'incubation et quarantaine",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `La durée d'incubation d'une maladie, en jours, est une variable aléatoire $X$ à valeurs dans $[0 ; 10]$. Sa densité est
$$f(x) = kx(10 - x) \\quad \\text{sur } [0 ; 10],$$
où $k$ est une constante strictement positive.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la densité : une arche de parabole, nulle en 0 et en 10, avec un maximum de 0,15 en 5." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="83.8" y1="28" x2="83.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="121.6" y1="28" x2="121.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="159.4" y1="28" x2="159.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="197.2" y1="28" x2="197.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="272.8" y1="28" x2="272.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="310.6" y1="28" x2="310.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="348.4" y1="28" x2="348.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="386.2" y1="28" x2="386.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="151.8" x2="424" y2="151.8" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="95.5" x2="424" y2="95.5" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="39.2" x2="424" y2="39.2" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="83.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><text x="121.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="159.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="197.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="272.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="310.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">7</text><text x="348.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="386.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">9</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="155.8" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,05</text><text x="40" y="99.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,1</text><text x="40" y="43.2" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,15</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Durée (jours)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Densité</text><path d="M46,208 L50.7,199.7 L55.5,191.5 L60.2,183.6 L64.9,175.9 L69.6,168.4 L74.4,161.2 L79.1,154.1 L83.8,147.3 L88.5,140.6 L93.3,134.2 L98,127.9 L102.7,121.9 L107.4,116.1 L112.2,110.5 L116.9,105.2 L121.6,100 L126.3,95 L131.1,90.3 L135.8,85.8 L140.5,81.4 L145.2,77.3 L150,73.4 L154.7,69.7 L159.4,66.3 L164.1,63 L168.9,59.9 L173.6,57.1 L178.3,54.4 L183,52 L187.8,49.8 L192.5,47.8 L197.2,46 L201.9,44.4 L206.7,43 L211.4,41.9 L216.1,40.9 L220.8,40.2 L225.6,39.7 L230.3,39.4 L235,39.3 L239.7,39.4 L244.5,39.7 L249.2,40.2 L253.9,40.9 L258.6,41.9 L263.4,43 L268.1,44.4 L272.8,46 L277.5,47.8 L282.3,49.8 L287,52 L291.7,54.4 L296.4,57.1 L301.2,59.9 L305.9,63 L310.6,66.3 L315.3,69.7 L320.1,73.4 L324.8,77.3 L329.5,81.4 L334.2,85.8 L339,90.3 L343.7,95 L348.4,100 L353.1,105.2 L357.8,110.5 L362.6,116.1 L367.3,121.9 L372,127.9 L376.8,134.2 L381.5,140.6 L386.2,147.3 L390.9,154.1 L395.7,161.2 L400.4,168.4 L405.1,175.9 L409.8,183.6 L414.6,191.5 L419.3,199.7 L424,208" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

1. Montrer que $k = 0{,}006$.
2. Démontrer que, pour $x$ dans $[0 ; 10]$, la fonction de répartition est $F(x) = 0{,}03x^{2} - 0{,}002x^{3}$.
3. Calculer la probabilité que l'incubation dure moins de $3$ jours, puis celle qu'elle dure plus de $8$ jours.
4. a) Quelle est l'espérance de $X$ ? On pourra utiliser une symétrie de la densité.
   b) Calculer $E(X^{2})$, puis la variance et l'écart type, arrondi au centième.
5. On met en quarantaine les personnes exposées. On veut que $95$ % des personnes infectées aient déclaré la maladie avant la fin de la quarantaine.
   a) À la calculatrice, encadrer la durée nécessaire à $0{,}1$ jour près.
   b) Un collègue remplace la loi de $X$ par une loi normale de même moyenne et de même variance. Quelle durée trouve-t-il, avec $\\Phi(1{,}645) \\approx 0{,}95$ ? Arrondir au dixième.
   c) Combien de personnes infectées, sur $200$, déclareraient la maladie après une quarantaine de $8$ jours ?
6. Un responsable propose une quarantaine de $5$ jours, « puisque c'est la durée moyenne d'incubation ». Quelle serait la conséquence ?`,
      solution: `**1.** L'aire totale sous la densité vaut $1$ :
$$\\int_0^{10} k(10x - x^{2})\\,dx = k\\left[5x^{2} - \\frac{x^{3}}{3}\\right]_0^{10} = k\\left(500 - \\frac{1\\,000}{3}\\right) = \\frac{500k}{3}.$$
Donc $\\dfrac{500k}{3} = 1$ et $k = \\dfrac{3}{500} = 0{,}006$. De plus, $f$ est bien positive sur $[0 ; 10]$.

**2.** Pour $x$ dans $[0 ; 10]$ :
$$F(x) = \\int_0^{x} 0{,}006(10t - t^{2})\\,dt = 0{,}006\\left(5x^{2} - \\frac{x^{3}}{3}\\right) = 0{,}03x^{2} - 0{,}002x^{3}.$$

**3.** $F(3) = 0{,}03 \\times 9 - 0{,}002 \\times 27 = 0{,}216$. L'incubation dure moins de $3$ jours dans $21{,}6$ % des cas.
$F(8) = 0{,}03 \\times 64 - 0{,}002 \\times 512 = 0{,}896$, donc $P(X > 8) = 1 - 0{,}896 = 0{,}104$.

**4. a)** La courbe est symétrique par rapport à la droite d'équation $x = 5$ : remplacer $x$ par $10 - x$ ne change pas $x(10 - x)$. Donc $E(X) = 5$ jours.

**b)** $E(X^{2}) = \\displaystyle\\int_0^{10} 0{,}006(10x^{3} - x^{4})\\,dx = 0{,}006\\left[\\frac{10x^{4}}{4} - \\frac{x^{5}}{5}\\right]_0^{10}$.
On obtient $0{,}006 \\times (25\\,000 - 20\\,000) = 30$.
$V(X) = 30 - 5^{2} = 5$, donc $\\sigma(X) = \\sqrt{5} \\approx 2{,}24$ jours.

**5. a)** $F$ est croissante. $F(8{,}6) \\approx 0{,}947$ et $F(8{,}7) \\approx 0{,}954$ : la durée nécessaire est comprise entre $8{,}6$ et $8{,}7$ jours. On prendrait $9$ jours en pratique.

**b)** $5 + 1{,}645 \\times \\sqrt{5} \\approx 8{,}7$ jours. Le résultat est très proche, car la densité est symétrique et a une forme voisine d'une cloche.

**c)** $200 \\times 0{,}104 = 20{,}8$ : environ $21$ personnes déclareraient la maladie après leur sortie.

**6.** La densité est symétrique : la moyenne est aussi la médiane, et $F(5) = 0{,}03 \\times 25 - 0{,}002 \\times 125 = 0{,}5$. **La moitié** des personnes infectées sortiraient de quarantaine avant de déclarer la maladie. Elles pourraient la transmettre. Une moyenne ne protège pas ceux qui sont au-dessus : on choisit la durée avec une probabilité élevée, comme à la question 5.`
    }
  ],
  "pass-06": [
    {
      id: "pass-06-ds-01",
      title: "Estimer une kaliémie moyenne",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `On mesure la kaliémie (concentration en potassium du sang) de $100$ patients tirés au sort dans une grande population. La moyenne est $4{,}2$ mmol/L et l'écart type estimé est $s = 0{,}5$ mmol/L.

1. Calculer l'erreur standard de la moyenne.
2. Construire l'intervalle de confiance à $95$ % de la kaliémie moyenne de la population. Arrondir au centième.
3. Construire l'intervalle de confiance à $99$ %. Comparer sa largeur à celle du précédent et expliquer la différence.
4. Combien de patients aurait-il fallu pour obtenir un intervalle deux fois moins large ?
5. Un lecteur écrit : « $95$ % des patients ont une kaliémie comprise entre $4{,}10$ et $4{,}30$. » Quelle confusion fait-il ? Donner un intervalle qui contient environ $95$ % des **patients**, en supposant la loi normale.`,
      solution: `**1.** $ES = \\dfrac{s}{\\sqrt{n}} = \\dfrac{0{,}5}{\\sqrt{100}} = 0{,}05$ mmol/L.

**2.** $n = 100$ est grand. $1{,}96 \\times 0{,}05 = 0{,}098$, donc l'intervalle est $[4{,}102 ; 4{,}298]$, soit environ $[4{,}10 ; 4{,}30]$ mmol/L.

**3.** $2{,}58 \\times 0{,}05 = 0{,}129$ : l'intervalle est $[4{,}071 ; 4{,}329]$, soit environ $[4{,}07 ; 4{,}33]$. Il est plus large. Pour contenir plus souvent la vraie moyenne, la méthode doit donner des intervalles plus grands.

**4.** La largeur est proportionnelle à $\\dfrac{1}{\\sqrt{n}}$. Pour la diviser par $2$, il faut multiplier $n$ par $4$, soit $400$ patients.

**5.** Il confond la **moyenne** et les **individus**. L'intervalle de confiance encadre la moyenne de la population. Il ne dit rien de la répartition des patients.
Pour les patients, on utilise l'écart type : $4{,}2 - 1{,}96 \\times 0{,}5 = 3{,}22$ et $4{,}2 + 1{,}96 \\times 0{,}5 = 5{,}18$. Environ $95$ % d'entre eux ont une kaliémie entre $3{,}2$ et $5{,}2$ mmol/L.`
    },
    {
      id: "pass-06-ds-02",
      title: "Proportion de patients soulagés",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Dans une étude, $600$ patients migraineux, tirés au sort, prennent un nouveau traitement. Deux heures après, $240$ sont soulagés.

1. Calculer la proportion observée $f$. Vérifier les conditions pour construire un intervalle de confiance.
2. Calculer l'erreur standard de $f$, puis l'intervalle de confiance à $95$ % de la proportion de patients soulagés. Arrondir au millième.
3. Le fabricant affirme que le traitement soulage « près d'un patient sur deux ». Cette affirmation est-elle compatible avec l'étude ?
4. On prépare une nouvelle étude pour connaître cette proportion à $\\pm 2$ points près, avec une confiance de $95$ %. Combien de patients faut-il ?
5. Dans une autre étude, menée chez $25$ patients, $10$ sont soulagés.
   a) Calculer l'intervalle de confiance à $95$ %, arrondi au centième.
   b) Les deux études donnent la même proportion. Apportent-elles la même information ?
6. Sans aucun traitement, une partie des migraines passe en deux heures. Peut-on conclure de la première étude que le traitement soulage $40$ % des patients ?`,
      solution: `**1.** $f = \\dfrac{240}{600} = 0{,}4$. On a $nf = 240 \\geq 5$ et $n(1 - f) = 360 \\geq 5$ : les conditions sont vérifiées.

**2.** $ES = \\sqrt{\\dfrac{0{,}4 \\times 0{,}6}{600}} = 0{,}02$, puis $1{,}96 \\times 0{,}02 = 0{,}0392$.
L'intervalle est $[0{,}3608 ; 0{,}4392]$, soit environ $[0{,}361 ; 0{,}439]$.

**3.** Non. La valeur $0{,}5$ est nettement au-dessus de la borne supérieure, $0{,}439$. Les données sont compatibles avec une proportion comprise entre $36$ % et $44$ % environ, pas avec un patient sur deux.

**4.** On prend $f$ voisin de $0{,}4$ et $d = 0{,}02$ :
$$n \\geq \\frac{1{,}96^{2} \\times 0{,}4 \\times 0{,}6}{0{,}02^{2}} \\approx 2\\,304{,}96.$$
Il faut au moins $2\\,305$ patients.

**5. a)** $f = \\dfrac{10}{25} = 0{,}4$ et $ES = \\sqrt{\\dfrac{0{,}4 \\times 0{,}6}{25}} \\approx 0{,}098$. Comme $1{,}96 \\times 0{,}098 \\approx 0{,}19$, l'intervalle est environ $[0{,}21 ; 0{,}59]$. Les conditions sont vérifiées, car $nf = 10$ et $n(1 - f) = 15$.

**b)** Non. L'estimation est la même, mais la petite étude est très imprécise. Elle est compatible avec un patient soulagé sur cinq comme avec presque trois sur cinq. Un pourcentage seul ne suffit pas : il faut toujours son intervalle, ou l'effectif.

**6.** Non. $40$ % des patients sont soulagés **après** avoir pris le traitement, mais pas forcément **grâce** à lui. Certains l'auraient été sans rien prendre. Il faut comparer avec un groupe qui reçoit un placebo, formé par tirage au sort.`
    },
    {
      id: "pass-06-ds-03",
      title: "Un petit échantillon et la loi de Student",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On donne un nouveau médicament à $9$ patients hypertendus. Après un mois, on mesure la baisse de leur pression artérielle, en mmHg :

$4$ ; $8$ ; $10$ ; $12$ ; $6$ ; $9$ ; $11$ ; $14$ ; $7$.

On suppose que la baisse suit une loi normale dans la population. Pour la loi de Student à $8$ degrés de liberté, la valeur $t$ correspondant à une confiance de $95$ % est $2{,}306$.

1. Calculer la moyenne $\\bar{x}$ de l'échantillon.
2. Calculer la variance estimée $s^{2}$, puis $s$ et l'erreur standard. Arrondir $s$ et l'erreur standard au centième.
3. Construire l'intervalle de confiance à $95$ % de la baisse moyenne. Arrondir au dixième.
4. a) Quel intervalle trouverait-on en utilisant $1{,}96$ au lieu de $2{,}306$ ? Arrondir au dixième.
   b) Pourquoi cet intervalle est-il trop optimiste ?
5. La valeur $0$ n'est pas dans l'intervalle de la question 3. Que peut-on dire de l'évolution de la pression chez ces patients ? Peut-on affirmer que le médicament en est la cause ? Citer deux autres explications possibles.
6. Avec le même écart type $s$, combien de patients faudrait-il pour connaître la baisse moyenne à $\\pm 1$ mmHg près ? On utilisera $1{,}96$, puis on dira si ce choix est justifié.`,
      solution: `**1.** La somme est $81$, donc $\\bar{x} = \\dfrac{81}{9} = 9$ mmHg.

**2.** Les écarts à la moyenne sont $-5$ ; $-1$ ; $1$ ; $3$ ; $-3$ ; $0$ ; $2$ ; $5$ ; $-2$. La somme de leurs carrés est $25 + 1 + 1 + 9 + 9 + 0 + 4 + 25 + 4 = 78$.
$s^{2} = \\dfrac{78}{8} = 9{,}75$, donc $s = \\sqrt{9{,}75} \\approx 3{,}12$ mmHg et $ES = \\dfrac{\\sqrt{9{,}75}}{3} \\approx 1{,}04$ mmHg.

**3.** $2{,}306 \\times 1{,}04 \\approx 2{,}4$. L'intervalle est $[9 - 2{,}4 ; 9 + 2{,}4] = [6{,}6 ; 11{,}4]$ mmHg.

**4. a)** $1{,}96 \\times 1{,}04 \\approx 2{,}0$ : on trouverait $[7{,}0 ; 11{,}0]$.

**b)** Avec $9$ patients, $s$ est lui-même mal connu. La loi de Student tient compte de cette incertitude supplémentaire : sa valeur est plus grande. L'intervalle avec $1{,}96$ est trop étroit, et il contiendrait la vraie moyenne dans moins de $95$ % des cas.

**5.** L'intervalle ne contient pas $0$ : la baisse moyenne est significativement différente de $0$, au risque $5$ %. Les données sont compatibles avec une baisse moyenne de $6{,}6$ à $11{,}4$ mmHg.
Mais on ne peut pas attribuer cette baisse au médicament, car il n'y a pas de groupe de comparaison. Autres explications possibles :
• les patients ont changé leur alimentation ou leur activité pendant le mois ;
• ils ont été choisis un jour où leur pression était haute : elle serait redescendue d'elle-même ;
• l'effet placebo, ou une moindre inquiétude lors de la seconde mesure.

**6.** $n \\geq \\left(\\dfrac{1{,}96 \\times 3{,}12}{1}\\right)^{2} \\approx 37{,}4$ : il faudrait au moins $38$ patients. Ce nombre est supérieur à $30$ : utiliser $1{,}96$ est acceptable.

**Erreur fréquente.** Diviser par $9$ au lieu de $8$ dans $s^{2}$, alors que l'on estime la variance d'une population.`
    },
    {
      id: "pass-06-ds-04",
      title: "Réunir les résultats de plusieurs études",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Trois essais comparent le même médicament à un placebo. Chacun donne la baisse moyenne de pression due au médicament (différence entre les deux groupes, en mmHg) et son erreur standard.

| Essai | Baisse | Erreur standard |
|:---|:---:|:---:|
| 1 | $4$ | $2$ |
| 2 | $6$ | $1$ |
| 3 | $5$ | $2$ |

1. Dans l'essai 1, chaque groupe comptait $50$ patients et l'écart type des pressions était $10$ mmHg dans les deux groupes. L'erreur standard d'une différence de deux moyennes indépendantes est $\\sqrt{\\dfrac{s_1^{2}}{n_1} + \\dfrac{s_2^{2}}{n_2}}$. Retrouver l'erreur standard de l'essai 1. Combien de patients par groupe fallait-il, avec le même écart type, pour obtenir celle de l'essai 2 ?
2. Calculer l'intervalle de confiance à $95$ % de la baisse dans chaque essai. Dans quels essais la baisse est-elle significativement différente de $0$ ?
3. On suppose que les essais sont indépendants et qu'ils estiment tous le même effet. Pour les réunir, on calcule une moyenne pondérée des trois baisses. Le poids de chaque essai est $w = \\dfrac{1}{ES^{2}}$.
   a) Calculer les trois poids et la baisse moyenne pondérée. Pourquoi l'essai 2 pèse-t-il plus ?
   b) L'erreur standard de cette moyenne est $\\dfrac{1}{\\sqrt{w_1 + w_2 + w_3}}$. Calculer l'intervalle de confiance à $95$ % de la baisse. Arrondir au dixième.
   c) Comparer sa largeur à celle de l'essai le plus précis.
4. On découvre un quatrième essai, jamais publié. Il donne une baisse de $1$ mmHg, avec une erreur standard de $2{,}5$. Calculer la nouvelle moyenne pondérée. Arrondir au dixième.
5. Les auteurs de la première synthèse n'avaient cherché que dans les revues. Pourquoi les études négatives sont-elles plus souvent absentes, et quel effet cela a-t-il sur les synthèses ?`,
      solution: `**1.** $\\sqrt{\\dfrac{10^{2}}{50} + \\dfrac{10^{2}}{50}} = \\sqrt{4} = 2$ mmHg : c'est bien l'erreur standard annoncée.
Pour obtenir $1$ mmHg, il faut $\\dfrac{200}{n} = 1$, soit $n = 200$ patients par groupe. Diviser l'erreur standard par $2$ demande quatre fois plus de patients.

**2.** • Essai 1 : $4 \\pm 1{,}96 \\times 2$, soit $[0{,}08 ; 7{,}92]$.
• Essai 2 : $6 \\pm 1{,}96 \\times 1$, soit $[4{,}04 ; 7{,}96]$.
• Essai 3 : $5 \\pm 1{,}96 \\times 2$, soit $[1{,}08 ; 8{,}92]$.
Aucun de ces intervalles ne contient $0$ : la baisse est significative dans les trois essais, de justesse dans le premier.

**3. a)** Les poids sont $\\dfrac{1}{4} = 0{,}25$ ; $1$ ; $0{,}25$. La baisse moyenne pondérée est
$$\\frac{0{,}25 \\times 4 + 1 \\times 6 + 0{,}25 \\times 5}{0{,}25 + 1 + 0{,}25} = \\frac{8{,}25}{1{,}5} = 5{,}5 \\text{ mmHg}.$$
L'essai 2 a la plus petite erreur standard : il est le plus précis, on lui fait davantage confiance.

**b)** $ES = \\dfrac{1}{\\sqrt{1{,}5}} \\approx 0{,}816$, et $1{,}96 \\times 0{,}816 \\approx 1{,}6$. L'intervalle est $[3{,}9 ; 7{,}1]$ mmHg.

<svg class="geo-svg-figure" viewBox="0 0 440 196" width="440" height="196" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Intervalles de confiance dessinés sous forme de segments, avec l'estimation au centre. Essai 1 : 4, de 0,08 à 7,92. Essai 2 : 6, de 4,04 à 7,96. Essai 3 : 5, de 1,08 à 8,92. Réunion : 5,5, de 3,9 à 7,1. Une droite verticale marque la valeur 0." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="28" x2="20" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="77.7" y1="28" x2="77.7" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="135.4" y1="28" x2="135.4" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="193.1" y1="28" x2="193.1" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="250.9" y1="28" x2="250.9" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="308.6" y1="28" x2="308.6" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="366.3" y1="28" x2="366.3" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="154" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="20" y1="154" x2="424" y2="154" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="20" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−4</text><text x="77.7" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−2</text><text x="135.4" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="193.1" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="250.9" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="308.6" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="366.3" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="424" y="171" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="424" y="190" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Baisse de pression par rapport au placebo (mmHg)</text><line x1="135.4" y1="154" x2="135.4" y2="28" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M137.7,44.4 L364,44.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><path d="M252,71.8 L365.1,71.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><path d="M166.6,99.2 L392.8,99.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><path d="M248,126.6 L340.3,126.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="250.9" cy="44.4" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="308.6" cy="71.8" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="279.7" cy="99.2" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="294.1" cy="126.6" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="22.9" y="47.7" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Essai 1</text><text x="22.9" y="75.1" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Essai 2</text><text x="22.9" y="102.5" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Essai 3</text><text x="22.9" y="129.9" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Réunion</text></svg>

**c)** Sa largeur est $3{,}2$ mmHg, contre $3{,}92$ pour l'essai 2 seul. Réunir les essais donne une estimation plus précise que chacun d'eux.

**4.** Le poids du quatrième essai est $\\dfrac{1}{2{,}5^{2}} = 0{,}16$. La nouvelle moyenne est
$$\\frac{8{,}25 + 0{,}16 \\times 1}{1{,}5 + 0{,}16} = \\frac{8{,}41}{1{,}66} \\approx 5{,}1 \\text{ mmHg}.$$

**5.** Une étude qui ne montre pas d'effet intéresse moins les auteurs, les fabricants et les revues. Elle est donc moins souvent publiée. Une synthèse qui ne réunit que les études publiées garde surtout les résultats favorables, et **surestime** l'effet du médicament : ici, $5{,}5$ au lieu de $5{,}1$ mmHg. Réunir beaucoup d'études ne corrige pas ce biais. Pour s'en protéger, on enregistre les essais avant de les commencer, et on recherche aussi les résultats non publiés.`
    },
    {
      id: "pass-06-ds-05",
      title: "Préparer une enquête",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Une équipe veut estimer la pression artérielle moyenne des adultes d'une région. D'après d'autres études, l'écart type est $\\sigma = 15$ mmHg.

On donne $\\Phi(2{,}95) \\approx 0{,}9984$.

1. Combien d'adultes faut-il mesurer pour connaître la moyenne à $\\pm 2$ mmHg près, avec une confiance de $95$ % ?
2. L'équipe pense que $20$ % des personnes contactées ne viendront pas. Combien de personnes doit-elle contacter ?
3. On mesure finalement $217$ adultes tirés au sort. On note $\\bar{X}$ leur pression moyenne et $\\mu$ la vraie moyenne de la région.
   a) Quelle est, à peu près, la loi de $\\bar{X}$ ? Quel théorème utilise-t-on, et quelles sont ses hypothèses ?
   b) Calculer la probabilité que $\\bar{X}$ s'écarte de $\\mu$ de plus de $3$ mmHg. Arrondir au millième.
4. La même équipe étudie le tabagisme avec un questionnaire en ligne. Sur les $10\\,000$ réponses, $35$ % déclarent fumer. Calculer l'intervalle de confiance à $95$ % de cette proportion, arrondi au millième.
5. Une enquête complémentaire montre que seulement $60$ % des personnes contactées avaient répondu au questionnaire, et que $50$ % des personnes qui n'avaient pas répondu fument.
   a) Calculer la vraie proportion de fumeurs parmi les personnes contactées.
   b) Cette valeur est-elle dans l'intervalle de la question 4 ? Pourquoi l'intervalle ne protège-t-il pas de cette erreur ?
   c) Recevoir $100\\,000$ réponses dans les mêmes conditions aurait-il amélioré l'estimation ?
6. Laquelle de ces deux enquêtes est la plus fiable : $217$ personnes tirées au sort ou $10\\,000$ réponses volontaires ? Rédiger une réponse en deux ou trois phrases.`,
      solution: `**1.** $n \\geq \\left(\\dfrac{1{,}96 \\times 15}{2}\\right)^{2} = 14{,}7^{2} = 216{,}09$. Il faut au moins $217$ adultes.

**2.** $80$ % des personnes contactées viendront : $\\dfrac{217}{0{,}8} = 271{,}25$. Il faut en contacter au moins $272$.

**3. a)** Les adultes sont tirés au sort, donc les mesures sont indépendantes et de même loi, de variance finie. L'échantillon est grand. D'après le théorème central limite, $\\bar{X}$ suit à peu près la loi normale de moyenne $\\mu$ et d'écart type $\\dfrac{15}{\\sqrt{217}} \\approx 1{,}02$ mmHg.

**b)** Un écart de $3$ mmHg correspond à $z = \\dfrac{3\\sqrt{217}}{15} \\approx 2{,}95$. Donc
$$P(|\\bar{X} - \\mu| > 3) \\approx 2(1 - 0{,}9984) = 0{,}0032,$$
soit environ $0{,}003$. Un tel écart est très rare.

**4.** $ES = \\sqrt{\\dfrac{0{,}35 \\times 0{,}65}{10\\,000}} \\approx 0{,}00477$, et $1{,}96 \\times 0{,}00477 \\approx 0{,}009$. L'intervalle est environ $[0{,}341 ; 0{,}359]$.

**5. a)** $0{,}60 \\times 0{,}35 + 0{,}40 \\times 0{,}50 = 0{,}41$ : la vraie proportion est $41$ %.

**b)** Non, elle est bien au-dessus. L'intervalle de confiance ne tient compte que du **hasard** du tirage. Il suppose que l'échantillon représente la population. Ici, les fumeurs ont moins souvent répondu : c'est un **biais de sélection**, que l'intervalle ne voit pas.

**c)** Non. L'intervalle serait encore plus étroit, mais toujours centré autour de $35$ %. On obtiendrait une réponse fausse avec une apparence de grande précision.

**6.** Les $217$ personnes tirées au sort. L'estimation est moins précise, mais son erreur est due au hasard et on sait la mesurer. Avec les réponses volontaires, l'erreur vient de la façon de recruter, et aucun calcul fait sur les seules réponses ne la révèle.

**À retenir.** La taille d'un échantillon corrige l'imprécision, pas le biais.`
    }
  ],
  "pass-07": [
    {
      id: "pass-07-ds-01",
      title: "Comparer une glycémie moyenne à une référence",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Dans la population générale, la glycémie moyenne à jeun est $0{,}95$ g/L. On mesure la glycémie de $64$ travailleurs de nuit tirés au sort. Leur moyenne est $0{,}98$ g/L, avec un écart type estimé $s = 0{,}12$ g/L.

On se demande si la glycémie moyenne des travailleurs de nuit est **différente** de celle de la population générale, au risque $5$ %.

1. Écrire les hypothèses $H_0$ et $H_1$. Le test est-il unilatéral ou bilatéral ?
2. Pourquoi peut-on utiliser la loi normale ?
3. Calculer la statistique de test $Z$.
4. Conclure au risque $5$ % (seuil $1{,}96$), puis dire ce que deviendrait la conclusion au risque $1$ % (seuil $2{,}58$).
5. La valeur $p$ est environ $0{,}046$. Dire si chacune des phrases suivantes est juste, et corriger les phrases fausses.
   a) « Il y a $4{,}6$ % de chances que $H_0$ soit vraie. »
   b) « Le travail de nuit augmente dangereusement la glycémie. »`,
      solution: `**1.** On note $\\mu$ la glycémie moyenne des travailleurs de nuit. $H_0 : \\mu = 0{,}95$ et $H_1 : \\mu \\neq 0{,}95$. On cherche une différence dans un sens ou dans l'autre : le test est bilatéral.

**2.** L'échantillon est grand ($n = 64 \\geq 30$) et les travailleurs sont tirés au sort, donc indépendants. D'après le théorème central limite, la moyenne observée suit à peu près une loi normale.

**3.** L'erreur standard est $\\dfrac{0{,}12}{\\sqrt{64}} = 0{,}015$ g/L. Donc
$$Z = \\frac{0{,}98 - 0{,}95}{0{,}015} = 2.$$

**4.** • Au risque $5$ % : $2 > 1{,}96$. On rejette $H_0$ : la différence est significative.
• Au risque $1$ % : $2 < 2{,}58$. On ne rejette pas $H_0$.
Le résultat est à la limite. C'est pourquoi le risque doit être choisi avant de voir les données.

**5. a)** Faux. La valeur $p$ se calcule en supposant $H_0$ vraie. La phrase juste est : « Si la glycémie moyenne des travailleurs de nuit était $0{,}95$ g/L, on observerait un écart au moins aussi grand dans $4{,}6$ % des échantillons. »

**b)** Faux, pour deux raisons.
• L'écart est de $0{,}03$ g/L seulement : il est significatif, mais petit. Le test ne dit pas qu'il est dangereux.
• L'étude observe un lien, sans prouver que le travail de nuit en est la cause. L'alimentation ou l'âge de ces travailleurs peuvent l'expliquer.`
    },
    {
      id: "pass-07-ds-02",
      title: "Un traitement améliore-t-il la guérison ?",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `On tire au sort le traitement de $200$ patients. Dans le groupe A (nouveau traitement), $60$ patients sur $100$ guérissent. Dans le groupe B (traitement habituel), $45$ patients sur $100$ guérissent. On travaille au risque $5$ %. Pour le khi-deux à $1$ degré de liberté, le seuil est $3{,}84$.

1. Présenter les données dans un tableau $2 \\times 2$ avec les totaux.
2. Énoncer $H_0$ et $H_1$ pour un test du khi-deux d'indépendance.
3. Calculer les effectifs théoriques et vérifier la condition d'application.
4. Calculer $\\chi^{2}$, arrondi au centième, et conclure.
5. Un autre étudiant compare les deux proportions avec la statistique $Z$.
   a) Calculer la proportion commune de guérisons, puis $Z$, arrondi au centième.
   b) Comparer $Z^{2}$ et $\\chi^{2}$. Les deux tests donnent-ils la même conclusion ?
6. Un patient demande : « Avec le nouveau traitement, suis-je sûr de guérir ? » Lui répondre en utilisant les données de l'essai.`,
      solution: `**1.**

| | Guéris | Non guéris | Total |
|:---|:---:|:---:|:---:|
| Groupe A | $60$ | $40$ | $100$ |
| Groupe B | $45$ | $55$ | $100$ |
| Total | $105$ | $95$ | $200$ |

**2.** $H_0$ : la guérison ne dépend pas du traitement. $H_1$ : la guérison dépend du traitement.

**3.** $E = \\dfrac{\\text{total ligne} \\times \\text{total colonne}}{200}$.
• Guéris, dans chaque groupe : $\\dfrac{100 \\times 105}{200} = 52{,}5$.
• Non guéris, dans chaque groupe : $\\dfrac{100 \\times 95}{200} = 47{,}5$.
Tous les effectifs théoriques sont au moins égaux à $5$ : le test est applicable.

**4.** Tous les écarts entre effectif observé et effectif théorique valent $7{,}5$ en valeur absolue :
$$\\chi^{2} = 2 \\times \\frac{7{,}5^{2}}{52{,}5} + 2 \\times \\frac{7{,}5^{2}}{47{,}5} \\approx 4{,}51.$$
Le tableau a $(2-1)(2-1) = 1$ degré de liberté. $4{,}51 > 3{,}84$ : on rejette $H_0$. La guérison est significativement plus fréquente dans le groupe A, au risque $5$ %.

**5. a)** $f = \\dfrac{105}{200} = 0{,}525$. Donc
$$Z = \\frac{0{,}60 - 0{,}45}{\\sqrt{0{,}525 \\times 0{,}475 \\times \\left(\\dfrac{1}{100} + \\dfrac{1}{100}\\right)}} \\approx 2{,}12.$$

**b)** $2{,}12^{2} \\approx 4{,}49$ : c'est $\\chi^{2}$, aux arrondis près. De même, $1{,}96^{2} \\approx 3{,}84$. Les deux tests sont équivalents et donnent la même conclusion.

**6.** Non. Dans l'essai, $60$ patients sur $100$ ont guéri avec le nouveau traitement, donc $40$ n'ont pas guéri. Le traitement augmente les chances de guérison, d'environ $15$ points par rapport au traitement habituel. Il ne garantit pas la guérison d'une personne donnée.

**Erreur fréquente.** Calculer $\\chi^{2}$ avec des pourcentages au lieu des effectifs.`
    },
    {
      id: "pass-07-ds-03",
      title: "Avant et après : quel test choisir ?",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On mesure la douleur de $10$ patients, sur une échelle de $0$ à $100$, avant et après un traitement. Pour chaque patient, on calcule la **baisse** (avant moins après) :

$5$ ; $8$ ; $-2$ ; $10$ ; $3$ ; $6$ ; $12$ ; $0$ ; $4$ ; $4$.

On suppose que les baisses suivent une loi normale dans la population. Seuils bilatéraux à $5$ % de la loi de Student : $2{,}262$ pour $9$ degrés de liberté et $2{,}101$ pour $18$ degrés de liberté.

1. Pourquoi les mesures « avant » et « après » ne forment-elles pas deux échantillons indépendants ? Quel test faut-il choisir ?
2. Écrire $H_0$ et $H_1$ pour la baisse moyenne $\\delta$ dans la population.
3. Calculer la moyenne des baisses, leur écart type estimé $s$ (au centième), puis la statistique $t$ (au centième). Conclure au risque $5$ %.
4. Un étudiant traite à tort les deux séries comme indépendantes. Il a pour écarts types estimés $14$ avant et $13$ après, et calcule
   $$t = \\frac{5}{\\sqrt{\\dfrac{14^{2}}{10} + \\dfrac{13^{2}}{10}}}.$$
   a) Calculer cette valeur au centième, et donner sa conclusion.
   b) Expliquer pourquoi le test apparié détecte la baisse, alors que l'autre ne la détecte pas.
5. Construire l'intervalle de confiance à $95$ % de la baisse moyenne. Arrondir au dixième.
6. Sur cette échelle, on considère qu'un patient sent une vraie différence à partir de $15$ points. Que penser de l'intérêt du traitement ?`,
      solution: `**1.** Ce sont les **mêmes** patients. Un patient qui souffre beaucoup avant souffre souvent encore après : les deux mesures d'un même patient sont liées. On choisit un test apparié, qui porte sur les baisses individuelles.

**2.** $H_0 : \\delta = 0$ (pas d'évolution en moyenne) et $H_1 : \\delta \\neq 0$.

**3.** La somme est $50$, donc la moyenne est $\\bar{d} = 5$.
Les carrés des écarts à $5$ sont $0$ ; $9$ ; $49$ ; $25$ ; $4$ ; $1$ ; $49$ ; $25$ ; $1$ ; $1$, de somme $164$. Donc $s = \\sqrt{\\dfrac{164}{9}} \\approx 4{,}27$.
$$t = \\frac{5}{4{,}27/\\sqrt{10}} \\approx 3{,}70.$$
$3{,}70 > 2{,}262$ ($9$ degrés de liberté) : on rejette $H_0$. La douleur a significativement diminué.

**4. a)** $\\dfrac{5}{\\sqrt{\\dfrac{14^{2}}{10} + \\dfrac{13^{2}}{10}}} \\approx 0{,}83$. Comme $0{,}83 < 2{,}101$ ($18$ degrés de liberté), il ne rejette pas $H_0$.

**b)** Les patients sont très différents les uns des autres : les écarts types sont de $13$ et $14$. Dans le test à groupes indépendants, cette grande variabilité cache une baisse de $5$ points. Le test apparié compare chaque patient à lui-même. Les différences entre patients disparaissent, et il ne reste que la variabilité des baisses, bien plus faible ($4{,}27$).

**5.** $ES = \\dfrac{4{,}27}{\\sqrt{10}} \\approx 1{,}35$, et $2{,}262 \\times 1{,}35 \\approx 3{,}1$. L'intervalle est environ $[1{,}9 ; 8{,}1]$ points. Il ne contient pas $0$, ce qui confirme le test.

**6.** La baisse est **statistiquement** significative, mais l'intervalle de confiance ne va que jusqu'à $8$ points environ. C'est bien moins que les $15$ points qu'un patient ressent, et aucun des dix patients ne les atteint. L'intérêt **clinique** semble donc faible. De plus, sans groupe placebo, on ne sait pas quelle part de la baisse vient du traitement.`
    },
    {
      id: "pass-07-ds-04",
      title: "Quel test pour quelle question ?",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Seuils bilatéraux à $5$ % de la loi de Student : $2{,}074$ pour $22$ degrés de liberté ; $2{,}086$ pour $20$ ; $2{,}228$ pour $10$.

1. Pour chacune des situations suivantes, nommer le test adapté et justifier.
   a) On compare la proportion de fumeurs chez $300$ femmes et chez $250$ hommes.
   b) On compare la durée moyenne de sommeil dans trois services hospitaliers de $40$ patients chacun.
   c) On compare un score de fatigue dans deux groupes indépendants de $8$ patients. Les valeurs sont très asymétriques.
   d) On compare la fréquence cardiaque de $12$ sportifs avant et après un mois d'entraînement. Les différences suivent une loi normale.
2. On compare maintenant le taux d'une enzyme (en U/L) dans deux groupes indépendants. On suppose les lois normales et les variances égales dans la population.

| | Effectif | Moyenne | Variance estimée |
|:---|:---:|:---:|:---:|
| Groupe 1 | $12$ | $24$ | $18$ |
| Groupe 2 | $10$ | $19$ | $22$ |

   a) Écrire les hypothèses d'un test bilatéral.
   b) Calculer la variance commune.
   c) Calculer la statistique $t$, arrondie au centième. Conclure au risque $5$ %.
3. Pourquoi ne peut-on pas utiliser ici le seuil $1{,}96$ ?
4. Les auteurs écrivent : « La différence est significative, donc les deux groupes n'ont aucune valeur en commun. » Montrer que cette phrase est fausse, à l'aide des moyennes et des écarts types.`,
      solution: `**1. a)** Deux proportions, dans deux groupes indépendants et grands : comparaison de deux proportions ($Z$), ou khi-deux d'indépendance, ce qui revient au même.

**b)** Plus de deux moyennes à comparer : analyse de variance (ANOVA), si les lois sont voisines d'une loi normale et de même variance. Faire trois tests deux à deux augmenterait le risque de conclure à tort.

**c)** Petits groupes indépendants et valeurs loin d'une loi normale : test de Mann-Whitney, fondé sur les rangs.

**d)** Les mêmes sujets sont mesurés deux fois, et les différences suivent une loi normale : test de Student apparié, à $11$ degrés de liberté.

**2. a)** $H_0 : \\mu_1 = \\mu_2$ et $H_1 : \\mu_1 \\neq \\mu_2$.

**b)** $s^{2} = \\dfrac{11 \\times 18 + 9 \\times 22}{12 + 10 - 2} = \\dfrac{396}{20} = 19{,}8$.

**c)**
$$t = \\frac{24 - 19}{\\sqrt{19{,}8 \\times \\left(\\dfrac{1}{12} + \\dfrac{1}{10}\\right)}} \\approx 2{,}62.$$
Il y a $12 + 10 - 2 = 20$ degrés de liberté : le seuil est $2{,}086$. Comme $2{,}62 > 2{,}086$, on rejette $H_0$. Le taux moyen de l'enzyme est significativement plus élevé dans le groupe 1.

**3.** Le seuil $1{,}96$ est celui de la loi normale. Il convient quand les deux groupes ont au moins $30$ sujets. Ici, les écarts types sont estimés sur peu de patients : la loi de Student a un seuil plus grand, qui tient compte de cette incertitude.

**4.** Le test porte sur les **moyennes**, pas sur les individus. Les écarts types sont $\\sqrt{18} \\approx 4{,}2$ et $\\sqrt{22} \\approx 4{,}7$ U/L. Dans le groupe 1, il est banal d'observer une valeur de $24 - 4{,}2 = 19{,}8$ ; dans le groupe 2, une valeur de $19 + 4{,}7 = 23{,}7$. Les deux groupes se recouvrent donc largement. On ne peut pas deviner le groupe d'un patient à partir de son seul taux.

**Erreur fréquente.** Additionner les deux effectifs pour les degrés de liberté, sans retirer $2$.`
    },
    {
      id: "pass-07-ds-05",
      title: "Puissance d'un essai et tests multiples",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un médicament doit faire baisser la pression artérielle. On note $\\mu$ la baisse moyenne dans la population, en mmHg. On teste $H_0 : \\mu = 0$ contre $H_1 : \\mu > 0$, au risque $\\alpha = 5$ %, avec $n = 25$ patients. L'écart type des baisses est supposé connu : $\\sigma = 10$ mmHg, et les baisses suivent une loi normale.

<svg class="geo-svg-figure" viewBox="0 0 440 230" width="440" height="230" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes en cloche de même largeur. La première, en trait plein, est centrée en 0 : loi de la moyenne observée si mu vaut 0. La seconde, en pointillés, est centrée en 5 : loi si mu vaut 5. Une droite verticale marque le seuil, entre 3 et 4. L'aire sous la première courbe à droite du seuil et l'aire sous la seconde à gauche du seuil sont colorées." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="28" x2="20" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="64.9" y1="28" x2="64.9" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109.8" y1="28" x2="109.8" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="154.7" y1="28" x2="154.7" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="199.6" y1="28" x2="199.6" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="244.4" y1="28" x2="244.4" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="289.3" y1="28" x2="289.3" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="334.2" y1="28" x2="334.2" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="379.1" y1="28" x2="379.1" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><path d="M228.5,188 L228.5,152.1 L229.5,153.5 L230.6,154.8 L231.6,156.1 L232.7,157.3 L233.7,158.6 L234.8,159.7 L235.8,160.9 L236.8,162 L237.9,163.1 L238.9,164.2 L240,165.2 L241,166.2 L242,167.1 L243.1,168.1 L244.1,168.9 L245.2,169.8 L246.2,170.6 L247.2,171.5 L248.3,172.2 L249.3,173 L250.4,173.7 L251.4,174.4 L252.4,175.1 L253.5,175.7 L254.5,176.3 L255.6,176.9 L256.6,177.5 L257.7,178 L258.7,178.5 L259.7,179 L260.8,179.5 L261.8,180 L262.9,180.4 L263.9,180.8 L264.9,181.2 L266,181.6 L267,181.9 L268.1,182.3 L269.1,182.6 L270.1,182.9 L271.2,183.2 L272.2,183.5 L273.3,183.8 L274.3,184 L275.3,184.3 L276.4,184.5 L277.4,184.7 L278.5,184.9 L279.5,185.1 L280.6,185.3 L281.6,185.5 L282.6,185.6 L283.7,185.8 L284.7,185.9 L285.8,186 L286.8,186.2 L287.8,186.3 L288.9,186.4 L289.9,186.5 L291,186.6 L292,186.7 L293,186.8 L294.1,186.9 L295.1,187 L296.2,187 L297.2,187.1 L298.2,187.2 L299.3,187.2 L300.3,187.3 L301.4,187.3 L302.4,187.4 L303.5,187.4 L304.5,187.5 L305.5,187.5 L306.6,187.5 L307.6,187.6 L308.7,187.6 L309.7,187.6 L310.7,187.7 L311.8,187.7 L311.8,188 Z" fill="var(--fig-rouge, #dc2626)" opacity="0.45"/><path d="M109.8,188 L109.8,187.7 L111.3,187.7 L112.7,187.6 L114.2,187.6 L115.7,187.5 L117.2,187.5 L118.7,187.4 L120.2,187.3 L121.7,187.3 L123.1,187.2 L124.6,187.1 L126.1,187 L127.6,186.9 L129.1,186.8 L130.6,186.6 L132,186.5 L133.5,186.3 L135,186.1 L136.5,186 L138,185.8 L139.5,185.5 L140.9,185.3 L142.4,185 L143.9,184.7 L145.4,184.4 L146.9,184.1 L148.4,183.7 L149.8,183.4 L151.3,183 L152.8,182.5 L154.3,182 L155.8,181.5 L157.3,181 L158.8,180.4 L160.2,179.7 L161.7,179.1 L163.2,178.4 L164.7,177.6 L166.2,176.8 L167.7,175.9 L169.1,175 L170.6,174.1 L172.1,173.1 L173.6,172 L175.1,170.9 L176.6,169.7 L178,168.4 L179.5,167.1 L181,165.7 L182.5,164.3 L184,162.8 L185.5,161.2 L187,159.6 L188.4,157.9 L189.9,156.1 L191.4,154.3 L192.9,152.3 L194.4,150.4 L195.9,148.3 L197.3,146.2 L198.8,144 L200.3,141.8 L201.8,139.5 L203.3,137.2 L204.8,134.7 L206.2,132.3 L207.7,129.8 L209.2,127.2 L210.7,124.6 L212.2,122 L213.7,119.3 L215.2,116.6 L216.6,113.8 L218.1,111.1 L219.6,108.3 L221.1,105.5 L222.6,102.8 L224.1,100 L225.5,97.2 L227,94.5 L228.5,91.7 L228.5,188 Z" fill="var(--fig-orange, #b45309)" opacity="0.3"/><line x1="20" y1="188" x2="424" y2="188" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="20" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−6</text><text x="64.9" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−4</text><text x="109.8" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−2</text><text x="154.7" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="199.6" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="244.4" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="289.3" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="334.2" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="379.1" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="424" y="205" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><text x="424" y="224" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Moyenne observée (mmHg)</text><line x1="228.5" y1="188" x2="228.5" y2="38.4" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M20,186.5 L23.6,186 L27.3,185.5 L30.9,184.9 L34.6,184.1 L38.2,183.2 L41.9,182.1 L45.5,180.8 L49.2,179.2 L52.8,177.4 L56.5,175.3 L60.1,172.9 L63.8,170.1 L67.4,167 L71.1,163.5 L74.7,159.6 L78.4,155.3 L82,150.6 L85.6,145.4 L89.3,139.9 L92.9,134.1 L96.6,127.9 L100.2,121.5 L103.9,114.8 L107.5,108 L111.2,101.2 L114.8,94.4 L118.5,87.7 L122.1,81.3 L125.8,75.2 L129.4,69.5 L133.1,64.4 L136.7,59.9 L140.4,56.1 L144,53.1 L147.7,50.9 L151.3,49.6 L154.9,49.2 L158.6,49.8 L162.2,51.2 L165.9,53.5 L169.5,56.6 L173.2,60.6 L176.8,65.2 L180.5,70.4 L184.1,76.1 L187.8,82.3 L191.4,88.8 L195.1,95.4 L198.7,102.3 L202.4,109.1 L206,115.9 L209.7,122.5 L213.3,128.9 L217,135 L220.6,140.8 L224.2,146.3 L227.9,151.3 L231.5,156 L235.2,160.2 L238.8,164.1 L242.5,167.5 L246.1,170.6 L249.8,173.3 L253.4,175.7 L257.1,177.7 L260.7,179.5 L264.4,181 L268,182.3 L271.7,183.4 L275.3,184.3 L279,185 L282.6,185.6 L286.2,186.1 L289.9,186.5 L293.5,186.8 L297.2,187.1 L300.8,187.3 L304.5,187.5 L308.1,187.6 L311.8,187.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><path d="M109.8,187.7 L113.7,187.6 L117.6,187.4 L121.6,187.3 L125.5,187 L129.4,186.7 L133.3,186.3 L137.3,185.9 L141.2,185.2 L145.1,184.5 L149.1,183.6 L153,182.5 L156.9,181.1 L160.8,179.5 L164.8,177.6 L168.7,175.3 L172.6,172.7 L176.5,169.7 L180.5,166.2 L184.4,162.3 L188.3,158 L192.3,153.2 L196.2,147.9 L200.1,142.1 L204,135.9 L208,129.4 L211.9,122.5 L215.8,115.3 L219.8,108 L223.7,100.7 L227.6,93.4 L231.5,86.2 L235.5,79.4 L239.4,73 L243.3,67.1 L247.3,61.9 L251.2,57.5 L255.1,53.9 L259,51.3 L263,49.8 L266.9,49.2 L270.8,49.8 L274.7,51.3 L278.7,53.9 L282.6,57.5 L286.5,61.9 L290.5,67.1 L294.4,73 L298.3,79.4 L302.2,86.2 L306.2,93.4 L310.1,100.7 L314,108 L318,115.3 L321.9,122.5 L325.8,129.4 L329.7,135.9 L333.7,142.1 L337.6,147.9 L341.5,153.2 L345.4,158 L349.4,162.3 L353.3,166.2 L357.2,169.7 L361.2,172.7 L365.1,175.3 L369,177.6 L372.9,179.5 L376.9,181.1 L380.8,182.5 L384.7,183.6 L388.7,184.5 L392.6,185.2 L396.5,185.9 L400.4,186.3 L404.4,186.7 L408.3,187 L412.2,187.3 L416.1,187.4 L420.1,187.6 L424,187.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-dasharray="7 4"/><text x="118.8" y="59.3" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">si μ = 0</text><text x="305" y="59.3" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">si μ = 5</text><text x="228.5" y="33.6" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">seuil</text></svg>

On donne $\\Phi(0{,}86) \\approx 0{,}805$, $\\Phi(1{,}282) \\approx 0{,}90$ et $\\Phi(1{,}645) \\approx 0{,}95$.

1. Quelle est la loi de la moyenne observée $\\bar{X}$ quand $H_0$ est vraie ? À partir de quelle valeur de $\\bar{X}$ rejette-t-on $H_0$ ?
2. Sur la figure, nommer les deux aires colorées et dire à quelle erreur chacune correspond.
3. On suppose que le médicament fait réellement baisser la pression de $5$ mmHg.
   a) Calculer le risque $\\beta$, puis la puissance du test. Arrondir au centième.
   b) L'essai donne une baisse moyenne de $2{,}8$ mmHg. Quelle est la conclusion du test ? Est-elle juste, si $\\mu = 5$ ?
4. Démontrer que, pour atteindre une puissance de $90$ % quand $\\mu = 5$, il faut
   $$n \\geq \\left(\\frac{(1{,}645 + 1{,}282) \\times 10}{5}\\right)^{2}.$$
   En déduire le nombre de patients.
5. Une seconde équipe teste le même médicament sur $20$ critères différents (sommeil, poids, cholestérol, etc.), chacun au risque $5$ %. On suppose que le médicament n'a aucun effet sur ces critères et que les tests sont indépendants.
   a) Calculer la probabilité d'obtenir au moins un résultat « significatif ». Arrondir au centième.
   b) La correction de Bonferroni consiste à tester chaque critère au risque $\\dfrac{0{,}05}{20}$. Que vaut ce risque ? Un critère avec $p = 0{,}03$ est-il encore significatif ?
6. L'article de cette équipe a pour titre : « Le médicament améliore le sommeil ($p = 0{,}03$) ». Les $19$ autres critères, tous non significatifs, ne sont cités qu'en annexe. Rédiger une critique en trois phrases au plus.`,
      solution: `**1.** Si $H_0$ est vraie, $\\bar{X}$ suit une loi normale de moyenne $0$ et d'écart type $\\dfrac{10}{\\sqrt{25}} = 2$ mmHg.
Le test est unilatéral : on rejette $H_0$ si $\\dfrac{\\bar{X}}{2} > 1{,}645$, c'est-à-dire si $\\bar{X} > 3{,}29$ mmHg.

**2.** • À droite du seuil, sous la courbe « si $\\mu = 0$ » : c'est $\\alpha$, la probabilité de conclure à un effet qui n'existe pas (erreur de première espèce).
• À gauche du seuil, sous la courbe « si $\\mu = 5$ » : c'est $\\beta$, la probabilité de manquer un effet réel (erreur de deuxième espèce).

**3. a)** Si $\\mu = 5$, $\\bar{X}$ suit une loi normale de moyenne $5$ et d'écart type $2$. On ne rejette pas $H_0$ si $\\bar{X} \\leq 3{,}29$, ce qui correspond à $z = \\dfrac{3{,}29 - 5}{2} = -0{,}855$.
$\\beta = \\Phi(-0{,}855) \\approx 1 - 0{,}805 = 0{,}195$. Le risque $\\beta$ vaut environ $0{,}20$, et la puissance environ $0{,}80$.

**b)** $2{,}8 < 3{,}29$ : on ne rejette pas $H_0$. Si $\\mu = 5$, cette conclusion est une erreur de deuxième espèce : l'effet existe, mais l'essai ne l'a pas mis en évidence. Cela arrive dans un essai sur cinq environ.
« Non significatif » ne veut donc pas dire « sans effet ».

**4.** Avec $n$ patients, l'écart type de $\\bar{X}$ est $\\dfrac{10}{\\sqrt{n}}$ et le seuil est $1{,}645 \\times \\dfrac{10}{\\sqrt{n}}$. Une puissance de $90$ % demande que ce seuil soit au plus à $1{,}282$ écart type au-dessous de $5$ :
$$1{,}645 \\times \\frac{10}{\\sqrt{n}} \\leq 5 - 1{,}282 \\times \\frac{10}{\\sqrt{n}}.$$
Donc $\\sqrt{n} \\geq \\dfrac{(1{,}645 + 1{,}282) \\times 10}{5}$, et on élève au carré.
$\\left(\\dfrac{2{,}927 \\times 10}{5}\\right)^{2} \\approx 34{,}3$ : il faut au moins $35$ patients.

**5. a)** Chaque test a $95$ % de chances de ne rien trouver, ce qui est ici la bonne réponse. La probabilité d'au moins un résultat significatif est
$$1 - 0{,}95^{20} \\approx 0{,}64.$$

**b)** $\\dfrac{0{,}05}{20} = 0{,}0025$. Comme $0{,}03 > 0{,}0025$, ce critère n'est plus significatif.

**6.** Avec $20$ critères testés, obtenir au moins un $p < 0{,}05$ par hasard est plus probable que le contraire ($64$ %). Le titre met en avant ce seul critère, choisi après coup, sans dire que les $19$ autres sont négatifs. Ce résultat peut inspirer un nouvel essai, dont le sommeil serait le critère principal fixé à l'avance ; il ne prouve rien.`
    }
  ],
  "pass-08": [
    {
      id: "pass-08-ds-01",
      title: "Bruit au travail et troubles de l'audition",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `On suit pendant dix ans $1\\,000$ salariés qui entendent normalement au départ. Parmi les $400$ salariés exposés au bruit, $60$ développent un trouble de l'audition. Parmi les $600$ non exposés, $30$ en développent un.

1. Quel est le type de cette étude ? Construire le tableau $2 \\times 2$.
2. Calculer le risque de trouble de l'audition dans chaque groupe.
3. Calculer le risque relatif et la différence de risques.
4. Combien de salariés doivent être exposés pour qu'il y ait, en moyenne, un trouble de plus ?
5. Calculer l'odds ratio, arrondi au centième. Pourquoi est-il plus grand que le risque relatif ?
6. Un responsable écrit : « Un salarié exposé a trois chances sur quatre de devenir sourd, puisque le risque est multiplié par $3$. » Corriger cette phrase.`,
      solution: `**1.** On part de l'exposition, on suit les salariés dans le temps et on compte les nouveaux cas : c'est une étude de cohorte.

| | Trouble | Pas de trouble | Total |
|:---|:---:|:---:|:---:|
| Exposés | $60$ | $340$ | $400$ |
| Non exposés | $30$ | $570$ | $600$ |

**2.** $R_1 = \\dfrac{60}{400} = 0{,}15$ chez les exposés et $R_0 = \\dfrac{30}{600} = 0{,}05$ chez les non-exposés.

**3.** $RR = \\dfrac{0{,}15}{0{,}05} = 3$ et $DR = 0{,}15 - 0{,}05 = 0{,}10$, soit $10$ points.

**4.** $\\dfrac{1}{0{,}10} = 10$ : pour $10$ salariés exposés pendant dix ans, on observe en moyenne un trouble de plus.

**5.** $OR = \\dfrac{60 \\times 570}{340 \\times 30} \\approx 3{,}35$. Le trouble n'est pas rare chez les exposés ($15$ %) : dans ce cas, l'odds ratio est plus éloigné de $1$ que le risque relatif.

**6.** Un risque multiplié par $3$ ne donne pas la valeur du risque : il faut connaître le risque de départ. Ici, il passe de $5$ % à $15$ %. La phrase juste est : « Un salarié exposé a $15$ % de risques d'avoir un trouble de l'audition en dix ans, soit trois fois plus qu'un salarié non exposé. » De plus, un trouble de l'audition n'est pas une surdité.`
    },
    {
      id: "pass-08-ds-02",
      title: "Suivre une maladie chronique dans une ville",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Une ville compte $20\\,000$ habitants, nombre que l'on suppose constant. Le 1er janvier, $800$ habitants ont une maladie chronique. Pendant l'année, $240$ nouveaux cas apparaissent, et $180$ malades guérissent ou décèdent.

1. Calculer la prévalence au 1er janvier.
2. Calculer l'incidence cumulée sur l'année. Pourquoi ne divise-t-on pas par $20\\,000$ ?
3. On suppose que les nouveaux cas se répartissent régulièrement sur l'année : chacun a donc été suivi, en moyenne, six mois avant de tomber malade.
   a) Montrer que le temps de suivi total des personnes indemnes au départ est $19\\,080$ personnes-années.
   b) En déduire le taux d'incidence, pour $1\\,000$ personnes-années, arrondi au dixième.
4. Calculer la prévalence au 31 décembre.
5. En situation stable, on a la relation $P \\approx I \\times d$. Avec la prévalence du 1er janvier, donner un ordre de grandeur de la durée moyenne $d$ de la maladie, en années. Arrondir au dixième.
6. Un nouveau médicament ralentit la maladie sans la guérir : les malades vivent plus longtemps. Comment évoluent l'incidence et la prévalence ? Un élu annonce : « La prévalence augmente, donc la prévention a échoué. » Que lui répondre ?`,
      solution: `**1.** $\\dfrac{800}{20\\,000} = 0{,}04$ : la prévalence est $4$ %.

**2.** Au départ, $20\\,000 - 800 = 19\\,200$ habitants sont indemnes. L'incidence cumulée est $\\dfrac{240}{19\\,200} = 0{,}0125$, soit $1{,}25$ %.
Les $800$ personnes déjà malades ne peuvent pas devenir de nouveaux cas : on les retire du dénominateur.

**3. a)** • Les $19\\,200 - 240 = 18\\,960$ personnes restées indemnes sont suivies un an chacune.
• Les $240$ nouveaux cas comptent pour une demi-année chacun, soit $120$ personnes-années.
Le total est $18\\,960 + 120 = 19\\,080$ personnes-années.

**b)** $\\dfrac{240}{19\\,080} \\approx 0{,}0126$ : environ $12{,}6$ cas pour $1\\,000$ personnes-années.

**4.** Au 31 décembre, il y a $800 + 240 - 180 = 860$ malades. La prévalence est $\\dfrac{860}{20\\,000} = 0{,}043$, soit $4{,}3$ %.

**5.** $d \\approx \\dfrac{P}{I} = \\dfrac{0{,}04}{0{,}0126} \\approx 3{,}2$ ans. C'est un ordre de grandeur, car la situation n'est pas tout à fait stable : la prévalence a légèrement augmenté.

**6.** Le médicament ne change pas le nombre de nouveaux cas : l'incidence reste la même. La durée de la maladie augmente, donc la prévalence augmente aussi.
Une hausse de la prévalence peut ainsi traduire un **progrès** des soins. Pour juger la prévention, qui cherche à éviter de nouveaux cas, on regarde l'**incidence**.

**Erreur fréquente.** Calculer l'incidence avec les $860$ malades de fin d'année : ce nombre mélange les anciens et les nouveaux cas.`
    },
    {
      id: "pass-08-ds-03",
      title: "Une étude cas-témoins sur un pesticide",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Des chercheurs étudient le lien entre l'exposition à un pesticide et une maladie rare du sang. Ils interrogent $200$ malades et $400$ personnes non malades sur leur passé professionnel. $120$ malades et $160$ témoins ont été exposés.

1. Quel est le type de cette étude ? Construire le tableau $2 \\times 2$.
2. Un étudiant calcule le « risque » chez les exposés : $\\dfrac{120}{280} \\approx 0{,}43$. Expliquer pourquoi ce nombre n'a pas de sens. Que deviendrait-il si l'on avait interrogé $800$ témoins, avec la même proportion d'exposés ?
3. a) Calculer l'odds ratio.
   b) Vérifier qu'il ne change pas avec $800$ témoins.
4. Un intervalle de confiance à $95$ % de l'odds ratio s'obtient avec son logarithme : $\\ln(OR)$ a pour erreur standard
   $$ES = \\sqrt{\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} + \\frac{1}{d}},$$
   où $a$, $b$, $c$ et $d$ sont les quatre effectifs du tableau.
   a) Calculer $\\ln(OR)$ et $ES$, au millième.
   b) En déduire l'intervalle pour $\\ln(OR)$, puis pour $OR$. Arrondir au centième.
   c) Le lien est-il significatif au risque $5$ % ?
5. La maladie touche moins de $1$ personne sur $10\\,000$. Que peut-on dire du risque relatif ?
6. Les malades ont été interrogés après leur diagnostic, dans des entretiens plus longs que ceux des témoins. Nommer le biais possible et dire dans quel sens il peut fausser l'odds ratio.`,
      solution: `**1.** On part de la maladie, puis on recherche l'exposition passée : c'est une étude cas-témoins.

| | Malades | Témoins |
|:---|:---:|:---:|
| Exposés | $120$ | $160$ |
| Non exposés | $80$ | $240$ |
| Total | $200$ | $400$ |

**2.** Ce sont les chercheurs qui ont choisi le nombre de malades et de témoins. La proportion de malades dans l'étude ne dit rien de celle de la population.
Avec $800$ témoins, dont $320$ exposés, l'étudiant trouverait $\\dfrac{120}{120 + 320} \\approx 0{,}27$. Un « risque » qui dépend du nombre de témoins choisis n'est pas un risque.

**3. a)** $OR = \\dfrac{120 \\times 240}{160 \\times 80} = 2{,}25$.

**b)** Avec $800$ témoins ($320$ exposés et $480$ non exposés) : $\\dfrac{120 \\times 480}{320 \\times 80} = 2{,}25$. Il ne change pas.

**4. a)** $\\ln 2{,}25 \\approx 0{,}811$ et $ES = \\sqrt{\\dfrac{1}{120} + \\dfrac{1}{160} + \\dfrac{1}{80} + \\dfrac{1}{240}} \\approx 0{,}177$.

**b)** $1{,}96 \\times 0{,}177 \\approx 0{,}347$. L'intervalle pour $\\ln(OR)$ est $[0{,}464 ; 1{,}158]$. On revient à l'odds ratio avec l'exponentielle : $e^{0{,}464} \\approx 1{,}59$ et $e^{1{,}158} \\approx 3{,}18$. L'intervalle est environ $[1{,}59 ; 3{,}18]$.

**c)** Oui : l'intervalle ne contient pas $1$.

**5.** La maladie est très rare : l'odds ratio est proche du risque relatif. Les personnes exposées auraient un risque environ $2{,}25$ fois plus grand. Le risque lui-même reste très faible.

**6.** C'est un **biais de mesure**, et plus précisément un biais de mémoire. Les malades cherchent une explication à leur maladie, et on leur pose plus de questions : ils signalent davantage d'expositions que les témoins. L'odds ratio serait alors **surestimé**. Le lien pourrait être plus faible, ou même ne pas exister. On doit interroger les deux groupes de la même façon, si possible sans que l'enquêteur sache qui est malade.`
    },
    {
      id: "pass-08-ds-04",
      title: "Construire une courbe de survie",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On suit $10$ patients après l'opération d'une tumeur. Le tableau donne la durée de suivi, en mois, et ce qui s'est passé à la fin : rechute, ou censure (le patient n'avait pas rechuté lors de son dernier examen). On suppose que la censure n'est pas liée au risque de rechute.

| Patient | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Durée | $3$ | $5$ | $6$ | $6$ | $8$ | $10$ | $12$ | $15$ | $18$ | $18$ |
| Fin | rechute | censure | rechute | rechute | censure | rechute | censure | rechute | censure | censure |

1. Que sait-on exactement du patient 2 ? Pourquoi ne peut-on pas dire qu'il est guéri ?
2. Compléter un tableau avec, pour chaque mois où survient une rechute : le nombre de patients encore suivis juste avant, le nombre de rechutes, la proportion de patients sans rechute, et la survie sans rechute $S(t)$ estimée par la méthode de Kaplan-Meier.
3. Tracer la courbe de survie.
4. Quelle est la médiane de survie sans rechute ?
5. a) Un étudiant supprime les patients censurés. Quelle survie à $18$ mois trouve-t-il ?
   b) Un autre compte les patients censurés comme « sans rechute » jusqu'à la fin. Quelle survie à $18$ mois trouve-t-il ?
   c) Comparer avec la méthode de Kaplan-Meier. Dans quel sens chacun se trompe-t-il ?
6. La courbe d'un second groupe de $10$ patients, traité par un médicament après l'opération, est au-dessus de la première. Le test du logrank donne $p = 0{,}30$. Peut-on conclure que le médicament est inutile ?`,
      solution: `**1.** On sait seulement qu'il n'avait pas rechuté au bout de $5$ mois. On ignore la suite : il a pu rechuter le mois suivant, ou jamais. On ne peut donc le déclarer ni guéri, ni en rechute : son suivi est incomplet.

**2.**

| Mois | Encore suivis | Rechutes | Proportion sans rechute | $S(t)$ |
|:---:|:---:|:---:|:---:|:---:|
| $3$ | $10$ | $1$ | $\\dfrac{9}{10}$ | $0{,}9$ |
| $6$ | $8$ | $2$ | $\\dfrac{6}{8}$ | $0{,}675$ |
| $10$ | $5$ | $1$ | $\\dfrac{4}{5}$ | $0{,}54$ |
| $15$ | $3$ | $1$ | $\\dfrac{2}{3}$ | $0{,}36$ |

À $6$ mois, il reste $8$ patients : un a rechuté à $3$ mois et un a été censuré à $5$ mois. Puis $0{,}9 \\times \\dfrac{6}{8} = 0{,}675$ ; $0{,}675 \\times \\dfrac{4}{5} = 0{,}54$ ; $0{,}54 \\times \\dfrac{2}{3} = 0{,}36$.

**3.** Les petits traits verticaux marquent les censures.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de survie en escalier. Elle vaut 1 jusqu'à 3 mois, 0,9 jusqu'à 6 mois, 0,675 jusqu'à 10 mois, 0,54 jusqu'à 15 mois, puis 0,36 jusqu'à 18 mois. Des censures sont marquées à 5, 8, 12 et 18 mois." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="88" y1="28" x2="88" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="130" y1="28" x2="130" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="172" y1="28" x2="172" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="214" y1="28" x2="214" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="256" y1="28" x2="256" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="298" y1="28" x2="298" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="340" y1="28" x2="340" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="382" y1="28" x2="382" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="163" x2="424" y2="163" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="73" x2="424" y2="73" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="88" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="130" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="172" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="214" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="256" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="298" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><text x="340" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">14</text><text x="382" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">16</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">18</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="167" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,25</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,5</text><text x="40" y="77" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,75</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Mois</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Survie sans rechute</text><line x1="151" y1="52.3" x2="151" y2="39.7" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><line x1="214" y1="92.8" x2="214" y2="80.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><line x1="298" y1="117.1" x2="298" y2="104.5" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><line x1="424" y1="149.5" x2="424" y2="136.9" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><path d="M46,28 L109,28 L109,46 L172,46 L172,86.5 L256,86.5 L256,110.8 L361,110.8 L361,143.2 L424,143.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

**4.** C'est le premier instant où $S(t) \\leq 0{,}5$ : $15$ mois.

**5. a)** Il reste $5$ patients, qui ont tous rechuté : il trouve une survie de $0$ %.

**b)** $5$ patients sur $10$ ont rechuté : il trouve $50$ %.

**c)** La méthode de Kaplan-Meier donne $36$ %. Le premier est trop pessimiste : il jette les patients qui allaient bien. Le second est trop optimiste : il suppose qu'aucun patient censuré n'a rechuté avant $18$ mois.

**6.** Non. $p = 0{,}30$ signifie que la différence observée peut venir du hasard. Mais avec des groupes aussi petits, l'étude a très peu de puissance : elle peut manquer un effet réel, même important. On conclut : « Cette étude ne met pas en évidence de différence. » Il faut un essai plus grand pour savoir si le médicament est utile.

**Erreur fréquente.** Diviser toujours par $10$. Le dénominateur est le nombre de patients encore suivis juste avant l'événement.`
    },
    {
      id: "pass-08-ds-05",
      title: "Lire un essai clinique avec un œil critique",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un essai compare un nouveau médicament à un placebo chez $2\\,000$ patients à risque, tirés au sort en deux groupes de $1\\,000$, en double aveugle, pendant trois ans. Critère principal : la survenue d'un infarctus.

| | Médicament | Placebo |
|:---|:---:|:---:|
| Patients | $1\\,000$ | $1\\,000$ |
| Infarctus | $84$ | $120$ |
| Saignement grave | $60$ | $30$ |
| Perdus de vue | $150$ | $40$ |

1. À quoi servent le tirage au sort et le double aveugle ?
2. Calculer les risques d'infarctus, le risque relatif, la réduction absolue du risque (en points) et le nombre de sujets à traiter ($NNT$).
3. Les risques sont notés $R_0$ (placebo) et $R_1$ (médicament). L'erreur standard de $R_0 - R_1$ est $\\sqrt{\\dfrac{R_0(1-R_0)}{1\\,000} + \\dfrac{R_1(1-R_1)}{1\\,000}}$.
   a) Calculer l'intervalle de confiance à $95$ % de $R_0 - R_1$. Arrondir au dix-millième. L'effet est-il significatif au risque $5$ % ?
   b) En déduire un intervalle pour le $NNT$. Commenter sa largeur.
4. Calculer le nombre de patients traités pour un saignement grave de plus. Pour $1\\,000$ patients traités pendant trois ans, faire le bilan des infarctus évités et des saignements ajoutés.
5. Les patients perdus de vue ont été comptés comme n'ayant pas eu d'infarctus.
   a) Pourquoi le nombre de perdus de vue pose-t-il problème ici ?
   b) On suppose que $30$ % des perdus de vue, dans chaque groupe, ont en réalité eu un infarctus. Recalculer les deux risques. Que devient l'effet du médicament ?
6. Le communiqué de presse titre : « Un médicament réduit de $30$ % le risque d'infarctus. » Écrire deux ou trois phrases plus complètes et plus honnêtes, à destination du public.`,
      solution: `**1.** • Le tirage au sort rend les deux groupes comparables en moyenne, y compris pour des facteurs inconnus. Une différence à la fin de l'essai peut alors être attribuée au médicament.
• Le double aveugle évite que les patients ou les soignants modifient leur comportement ou leur jugement, parce qu'ils savent qui reçoit le médicament.

**2.** $R_1 = \\dfrac{84}{1\\,000} = 0{,}084$ et $R_0 = \\dfrac{120}{1\\,000} = 0{,}12$.
$RR = \\dfrac{0{,}084}{0{,}12} = 0{,}7$. La réduction absolue est $0{,}12 - 0{,}084 = 0{,}036$, soit $3{,}6$ points.
$\\dfrac{1}{0{,}036} \\approx 27{,}8$ : il faut traiter $28$ patients pendant trois ans pour éviter un infarctus.

**3. a)** $\\sqrt{\\dfrac{0{,}12 \\times 0{,}88}{1\\,000} + \\dfrac{0{,}084 \\times 0{,}916}{1\\,000}} \\approx 0{,}0135$, et $1{,}96 \\times 0{,}0135 \\approx 0{,}0265$.
L'intervalle est $[0{,}0095 ; 0{,}0625]$. Il ne contient pas $0$ : l'effet est significatif au risque $5$ %.

**b)** $\\dfrac{1}{0{,}0625} = 16$ et $\\dfrac{1}{0{,}0095} \\approx 105$. Le $NNT$ est compris entre $16$ et $105$ environ : l'effet existe d'après ce calcul, mais sa taille est mal connue. Traiter $16$ patients pour éviter un infarctus, ou en traiter $105$, n'a pas du tout le même intérêt.

**4.** L'augmentation du risque de saignement est $0{,}06 - 0{,}03 = 0{,}03$, et $\\dfrac{1}{0{,}03} \\approx 33$ : un saignement grave de plus pour environ $33$ patients traités.
Pour $1\\,000$ patients traités : environ $120 - 84 = 36$ infarctus évités, et $60 - 30 = 30$ saignements graves ajoutés. En nombre d'événements, le bénéfice est presque compensé. Il faudrait aussi comparer leur gravité.

**5. a)** Il y en a beaucoup ($15$ %) dans le groupe traité, presque quatre fois plus que dans le groupe placebo ($4$ %). Ce déséquilibre n'est sans doute pas dû au hasard : certains patients ont pu arrêter à cause d'effets indésirables, ou parce qu'ils allaient mal. Les deux groupes ne sont plus comparables : c'est un biais de sélection.

**b)** • Médicament : $84 + 0{,}30 \\times 150 = 129$ infarctus, soit un risque de $0{,}129$.
• Placebo : $120 + 0{,}30 \\times 40 = 132$ infarctus, soit un risque de $0{,}132$.
L'effet disparaît presque entièrement. La conclusion de l'essai dépend donc d'une hypothèse que l'on ne peut pas vérifier.

**6.** Par exemple : « Chez des patients à risque, ce médicament a fait passer le risque d'infarctus de $12$ % à $8{,}4$ % en trois ans : environ un infarctus évité pour $28$ patients traités. Il a aussi provoqué des saignements graves, un de plus pour $33$ patients traités. Le nombre élevé de patients perdus de vue rend ces résultats fragiles : ils doivent être confirmés. »`
    }
  ],
  "pass-09": [
    {
      id: "pass-09-ds-01",
      title: "Surface corporelle et dose",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `La dose de certains médicaments dépend de la surface corporelle $S$, en m². On l'estime par la formule
$$S = \\sqrt{\\frac{m \\times h}{3\\,600}},$$
où $m$ est la masse en kg et $h$ la taille en **cm**. Pour un patient, $m = 72 \\pm 1$ kg et $h = 170 \\pm 1$ cm.

1. Calculer $S$, arrondie au centième.
2. Écrire $S$ sous la forme $k\\,m^{a}h^{b}$, puis montrer que l'incertitude relative maximale sur $S$ est
   $$\\frac{\\Delta S}{S} = \\frac{1}{2}\\left(\\frac{\\Delta m}{m} + \\frac{\\Delta h}{h}\\right).$$
3. Calculer cette incertitude relative, en pourcentage, puis l'incertitude absolue sur $S$. Arrondir au centième.
4. La posologie est $75$ mg/m². Calculer la dose, arrondie au mg, et son incertitude relative maximale.
5. Un étudiant saisit la taille en mètres dans la formule. Quelle surface trouve-t-il ? Comment repérer l'erreur sans refaire le calcul ?`,
      solution: `**1.** $S = \\sqrt{\\dfrac{72 \\times 170}{3\\,600}} = \\sqrt{3{,}4} \\approx 1{,}84$ m².

**2.** $S = \\dfrac{1}{60}\\,m^{1/2}\\,h^{1/2}$. La différentielle logarithmique donne
$$\\frac{dS}{S} = \\frac{1}{2}\\,\\frac{dm}{m} + \\frac{1}{2}\\,\\frac{dh}{h}.$$
Dans le pire des cas, les erreurs s'ajoutent : on obtient la formule annoncée.

**3.** $\\dfrac{1}{2}\\left(\\dfrac{1}{72} + \\dfrac{1}{170}\\right) \\approx 0{,}0099$, soit environ $1$ %. L'incertitude absolue est $1{,}84 \\times 0{,}0099 \\approx 0{,}02$ m². Donc $S = 1{,}84 \\pm 0{,}02$ m².

**4.** $75 \\times \\sqrt{3{,}4} \\approx 138$ mg. La dose est proportionnelle à $S$ : son incertitude relative est la même, environ $1$ %. Cela fait un peu plus de $1$ mg, ce qui est négligeable en pratique.

**5.** Avec $h = 1{,}70$ : $\\sqrt{\\dfrac{72 \\times 1{,}70}{3\\,600}} \\approx 0{,}18$ m². C'est la surface d'un carré de $43$ cm de côté environ, impossible pour la peau d'un adulte, qui dépasse $1{,}5$ m². La dose serait dix fois trop faible.

**Erreur fréquente.** Oublier le facteur $\\dfrac{1}{2}$ : l'exposant de $m$ et de $h$ est $\\dfrac{1}{2}$, à cause de la racine carrée.`
    },
    {
      id: "pass-09-ds-02",
      title: "La clairance de la créatinine",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Pour évaluer le fonctionnement des reins, on calcule la clairance de la créatinine :
$$Cl = \\frac{U \\times D}{P},$$
où $U$ est la concentration dans l'urine, $P$ la concentration dans le sang et $D$ le débit urinaire.

Pour un patient : $U = 960$ mg/L (à $3$ % près), $D = 1{,}25$ mL/min (à $4$ % près) et $P = 10$ mg/L (à $5$ % près).

1. Vérifier par une analyse des unités que $Cl$ s'exprime en mL/min, puis calculer $Cl$.
2. Calculer l'incertitude relative maximale, puis l'incertitude absolue maximale sur $Cl$.
3. On considère maintenant que les pourcentages donnés sont des incertitudes-types, et que les trois mesures sont indépendantes. L'incertitude-type relative de $Cl$ est alors $\\sqrt{0{,}03^{2} + 0{,}04^{2} + 0{,}05^{2}}$. La calculer, en pourcentage, au dixième, et comparer avec la question 2. Pourquoi est-elle plus petite ?
4. On peut améliorer une seule des trois mesures, en divisant son incertitude par $2$. Laquelle choisir ? Que devient l'incertitude relative maximale ?
5. Une fonction rénale est jugée normale au-dessus de $90$ mL/min.
   a) Que peut-on conclure pour ce patient, en tenant compte de l'incertitude maximale ?
   b) Un autre patient a une clairance de $95$ mL/min, avec la même incertitude relative. Peut-on affirmer que ses reins fonctionnent normalement ?`,
      solution: `**1.** $U$ et $P$ sont dans la même unité : leur quotient n'a pas d'unité. $Cl$ a donc l'unité de $D$, le mL/min. $Cl = \\dfrac{960 \\times 1{,}25}{10} = 120$ mL/min.

**2.** $Cl$ est formée d'un produit et d'un quotient : les incertitudes relatives s'ajoutent. $3 + 4 + 5 = 12$, soit $12$ %. En valeur absolue : $0{,}12 \\times 120 = 14{,}4$ mL/min.

**3.** $\\sqrt{0{,}03^{2} + 0{,}04^{2} + 0{,}05^{2}} = \\sqrt{0{,}005} \\approx 0{,}071$, soit $7{,}1$ %, contre $12$ %.
L'incertitude maximale suppose que les trois erreurs sont maximales et vont toutes dans le sens défavorable. C'est très rare quand elles sont indépendantes : le plus souvent, elles se compensent en partie.

**4.** On choisit $P$, qui a la plus grande incertitude : elle passe de $5$ % à $2{,}5$ %. L'incertitude maximale devient $3 + 4 + 2{,}5 = 9{,}5$ %.

**5. a)** La clairance est comprise entre $120 - 14{,}4 = 105{,}6$ et $120 + 14{,}4 = 134{,}4$ mL/min. Même la valeur la plus basse dépasse $90$ : la fonction rénale est normale d'après ce critère.

**b)** Non. L'incertitude est $0{,}12 \\times 95 = 11{,}4$ mL/min : la clairance est comprise entre $83{,}6$ et $106{,}4$. Le seuil de $90$ est dans cet intervalle. La mesure ne permet pas de conclure : il faut la refaire.

**Erreur fréquente.** Retrancher l'incertitude de $P$ parce qu'elle est au dénominateur. Les incertitudes s'ajoutent toujours.`
    },
    {
      id: "pass-09-ds-03",
      title: "Une artère qui se rétrécit",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Le débit $Q$ du sang dans une petite artère de rayon $r$ et de longueur $L$ est modélisé par la loi de Poiseuille :
$$Q = \\frac{\\pi\\,\\Delta P\\,r^{4}}{8\\,\\eta\\,L},$$
où $\\Delta P$ est la différence de pression entre les deux extrémités et $\\eta$ la viscosité du sang.

1. La dimension d'une pression est $M\\,L^{-1}\\,T^{-2}$. En écrivant que la formule est homogène, déterminer la dimension de $\\eta$.
2. Un étudiant se souvient d'une formule avec $r^{2}$ au lieu de $r^{4}$, et avec la même viscosité. L'analyse dimensionnelle permet-elle de repérer son erreur ?
3. Toutes les autres grandeurs restant constantes, exprimer $\\dfrac{dQ}{Q}$ en fonction de $\\dfrac{dr}{r}$. En déduire l'incertitude relative sur $Q$ si le rayon est connu à $2$ % près.
4. Le rayon diminue de $10$ %.
   a) Calculer la baisse exacte du débit, en pourcentage, arrondie au dixième.
   b) Quelle baisse donnerait la formule de la question 3 ? Pourquoi les deux résultats diffèrent-ils ?
   c) Avec $x = -0{,}1$, calculer $1 + 4x + 6x^{2}$ et comparer à $(1 + x)^{4}$. Interpréter.
5. Par combien la différence de pression doit-elle être multipliée pour garder le même débit, quand le rayon a diminué de $10$ % ? Arrondir au centième.
6. Un patient lit : « Votre artère a perdu $10$ % de son rayon. » Il en conclut qu'il a perdu $10$ % de débit. Rédiger une réponse simple. Pourquoi le résultat réel peut-il être différent de celui du modèle ?`,
      solution: `**1.** $\\eta = \\dfrac{\\pi\\,\\Delta P\\,r^{4}}{8\\,Q\\,L}$. Avec $[Q] = L^{3}\\,T^{-1}$ :
$$[\\eta] = \\frac{M\\,L^{-1}\\,T^{-2} \\times L^{4}}{L^{3}\\,T^{-1} \\times L} = M\\,L^{-1}\\,T^{-1}.$$
Le nombre $\\dfrac{\\pi}{8}$ n'a pas de dimension.

**2.** Oui. Avec $r^{2}$, le second membre aurait pour dimension
$$\\frac{M\\,L^{-1}\\,T^{-2} \\times L^{2}}{M\\,L^{-1}\\,T^{-1} \\times L} = L\\,T^{-1}.$$
C'est une vitesse, et non un débit. La formule n'est pas homogène : elle est fausse.

**3.** $Q$ est proportionnel à $r^{4}$, donc $\\dfrac{dQ}{Q} = 4\\,\\dfrac{dr}{r}$. Si le rayon est connu à $2$ % près, le débit l'est à $4 \\times 2 = 8$ % près.

**4. a)** Le rayon est multiplié par $0{,}9$ et le débit par $0{,}9^{4} = 0{,}6561$. Le débit baisse d'environ $34{,}4$ %.

**b)** $4 \\times (-10) = -40$ : elle annonce une baisse de $40$ %. La différentielle est une approximation, valable pour de **petites** variations : on remplace la courbe par sa tangente. Ici, $10$ % est une variation trop grande pour une puissance $4$.

**c)** $1 + 4 \\times (-0{,}1) + 6 \\times (-0{,}1)^{2} = 0{,}66$, contre $0{,}6561$ pour la valeur exacte. En gardant le terme en $x^{2}$, on corrige presque tout l'écart : le développement à l'ordre $2$ est bien plus précis que l'approximation affine ($0{,}6$).

**5.** Il faut compenser le facteur $0{,}6561$ : $\\dfrac{1}{0{,}6561} \\approx 1{,}52$. La différence de pression doit augmenter d'environ $52$ %.

**6.** Non, la perte est bien plus grande. Le débit dépend du rayon à la puissance $4$ : perdre $10$ % de rayon fait perdre environ un tiers du débit. C'est pourquoi un petit rétrécissement peut avoir un effet important.
Le modèle suppose un tube rigide, bien rond, et un liquide simple qui s'écoule régulièrement. Une vraie artère est élastique, le sang contient des cellules, et l'organisme réagit en dilatant d'autres vaisseaux.`
    },
    {
      id: "pass-09-ds-04",
      title: "Équilibrer le pH du sang",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Le pH du sang dépend de la concentration en bicarbonate $b$ (en mmol/L) et de la pression partielle de dioxyde de carbone $p$ (en mmHg) :
$$\\text{pH} = 6{,}1 + \\log\\left(\\frac{b}{0{,}03\\,p}\\right).$$

Les valeurs habituelles sont $b = 24$ et $p = 40$. Le pH normal est compris entre $7{,}38$ et $7{,}42$. Arrondir les pH au centième.

1. Calculer le pH pour les valeurs habituelles.
2. Un patient respire mal : le dioxyde de carbone s'accumule et $p$ atteint $60$ mmHg. Le bicarbonate n'a pas encore changé. Calculer le nouveau pH. Le sang est-il devenu plus acide ou moins acide ?
3. Après quelques jours, les reins retiennent du bicarbonate. Quelle valeur de $b$ ramènerait le pH à sa valeur de la question 1, avec $p = 60$ ?
4. a) Montrer que l'incertitude maximale sur le pH est
   $$\\Delta\\text{pH} = \\frac{1}{\\ln 10}\\left(\\frac{\\Delta b}{b} + \\frac{\\Delta p}{p}\\right).$$
   b) La calculer pour $b = 24 \\pm 1$ et $p = 40 \\pm 2$.
5. Un automate affiche un pH calculé de $7{,}36$ avec ces incertitudes. Le médecin peut-il affirmer que le patient a un pH trop bas ? Que penser d'un appareil qui donnerait le pH calculé avec trois décimales ?`,
      solution: `**1.** $\\dfrac{24}{0{,}03 \\times 40} = 20$, donc $\\text{pH} = 6{,}1 + \\log 20 \\approx 7{,}40$.

**2.** $\\dfrac{24}{0{,}03 \\times 60} \\approx 13{,}3$, donc $\\text{pH} \\approx 6{,}1 + \\log 13{,}3 \\approx 7{,}22$. Le pH a baissé : le sang est devenu plus acide.

**3.** Le pH est le même si le rapport $\\dfrac{b}{0{,}03p}$ est le même, donc s'il vaut $20$ : $b = 20 \\times 0{,}03 \\times 60 = 36$ mmol/L. Le bicarbonate doit augmenter dans la même proportion que $p$, soit de $50$ %.

**4. a)** $\\log\\left(\\dfrac{b}{0{,}03p}\\right) = \\dfrac{1}{\\ln 10}\\left(\\ln b - \\ln p - \\ln 0{,}03\\right)$. La différentielle est donc
$$d\\,\\text{pH} = \\frac{1}{\\ln 10}\\left(\\frac{db}{b} - \\frac{dp}{p}\\right).$$
Dans le pire des cas, les deux erreurs s'ajoutent : on prend les valeurs absolues.

**b)** $\\dfrac{1}{\\ln 10} \\times \\left(\\dfrac{1}{24} + \\dfrac{2}{40}\\right) \\approx 0{,}04$.

**5.** Le pH est compris entre $7{,}36 - 0{,}04 = 7{,}32$ et $7{,}36 + 0{,}04 = 7{,}40$. Cet intervalle contient des valeurs normales : on ne peut pas affirmer que le pH est trop bas. L'incertitude ($\\pm 0{,}04$) est deux fois plus grande que la demi-largeur de l'intervalle normal ($\\pm 0{,}02$).
Afficher trois décimales serait trompeur : la deuxième est déjà incertaine. Pour décider, on mesure directement le pH avec une électrode plus précise, et on regarde l'état du patient.

**Erreur fréquente.** Remplacer $\\log$ par $\\ln$ : on oublie alors le facteur $\\dfrac{1}{\\ln 10} \\approx 0{,}43$.`
    },
    {
      id: "pass-09-ds-05",
      title: "Mesurer le débit du cœur",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `On peut calculer le débit du cœur $Q$ à partir de la consommation d'oxygène $V$ (en mL/min) et des concentrations en oxygène du sang artériel $A$ et du sang veineux $B$ (en mL d'oxygène par litre de sang) :
$$Q = \\frac{V}{A - B}.$$

Au repos, on mesure $V = 250 \\pm 5$ mL/min, $A = 200 \\pm 2$ mL/L et $B = 150 \\pm 2$ mL/L.

1. Montrer que $Q$ s'exprime en L/min. Calculer $Q$ au repos.
2. Calculer les trois dérivées partielles de $Q$ par rapport à $V$, $A$ et $B$, puis leurs valeurs au repos.
3. a) En déduire l'incertitude maximale $\\Delta Q$, puis l'incertitude relative.
   b) Chaque mesure est connue à $2$ % près, ou mieux. Pourquoi le résultat est-il si imprécis ? Regarder l'incertitude relative sur la différence $A - B$.
   c) Vérifier l'ordre de grandeur de $\\Delta Q$ en calculant la plus grande et la plus petite valeur possibles de $Q$. Arrondir au centième.
4. Pourquoi ne peut-on pas utiliser directement la règle « les incertitudes relatives s'ajoutent » avec $V$, $A$ et $B$ ?
5. À l'effort, on mesure $V = 2\\,000 \\pm 40$ mL/min, $A = 200 \\pm 2$ mL/L et $B = 50 \\pm 2$ mL/L. Calculer $Q$ et son incertitude relative maximale. Arrondir au dixième. Pourquoi la mesure est-elle plus précise qu'au repos ?
6. On considère maintenant que $5$, $2$ et $2$ sont les écarts types de trois mesures indépendantes, au repos.
   a) Calculer l'écart type de $Q$ avec la formule $\\sigma_Q = \\sqrt{(0{,}02\\,\\sigma_V)^{2} + (0{,}1\\,\\sigma_A)^{2} + (0{,}1\\,\\sigma_B)^{2}}$.
   b) On répète quatre fois la mesure de $B$, et on prend la moyenne. Que devient $\\sigma_B$ ? Que devient $\\sigma_Q$ ? Arrondir au centième.
   c) L'appareil qui mesure $B$ est mal réglé et donne toujours $4$ mL/L de trop. Répéter la mesure corrige-t-il cette erreur ? Dans quel sens $Q$ est-il faussé ?`,
      solution: `**1.** $\\dfrac{\\text{mL/min}}{\\text{mL/L}} = \\dfrac{\\text{L}}{\\text{min}}$. Au repos : $Q = \\dfrac{250}{200 - 150} = 5$ L/min.

**2.**
$$\\frac{\\partial Q}{\\partial V} = \\frac{1}{A - B}, \\quad \\frac{\\partial Q}{\\partial A} = -\\frac{V}{(A - B)^{2}}, \\quad \\frac{\\partial Q}{\\partial B} = \\frac{V}{(A - B)^{2}}.$$
Au repos : $\\dfrac{1}{50} = 0{,}02$ ; $-\\dfrac{250}{50^{2}} = -0{,}1$ ; et $0{,}1$.

**3. a)** $\\Delta Q = 0{,}02 \\times 5 + 0{,}1 \\times 2 + 0{,}1 \\times 2 = 0{,}5$ L/min. L'incertitude relative est $\\dfrac{0{,}5}{5} = 0{,}1$, soit $10$ %.

**b)** La différence $A - B$ vaut $50$, avec une incertitude absolue de $2 + 2 = 4$. Son incertitude relative est $\\dfrac{4}{50} = 0{,}08$, soit $8$ %. Quand on soustrait deux nombres proches, le résultat est petit, mais les incertitudes s'ajoutent : la précision relative devient mauvaise.

**c)** • Plus grande valeur : $V$ maximal et différence minimale, $\\dfrac{255}{198 - 152} = \\dfrac{255}{46} \\approx 5{,}54$ L/min.
• Plus petite valeur : $\\dfrac{245}{202 - 148} = \\dfrac{245}{54} \\approx 4{,}54$ L/min.
Les écarts à $5$ sont voisins de $0{,}5$ : l'approximation est bonne.

**4.** Cette règle vaut pour les produits, les quotients et les puissances. Ici, il y a une **différence** au dénominateur. On doit d'abord calculer l'incertitude absolue sur $A - B$, puis son incertitude relative ($8$ %), et enfin l'ajouter à celle de $V$ ($\\dfrac{5}{250} = 0{,}02$, soit $2$ %). On retrouve $10$ %.

**5.** $Q = \\dfrac{2\\,000}{150} \\approx 13{,}3$ L/min.
Incertitude relative : $\\dfrac{40}{2\\,000} + \\dfrac{4}{150} \\approx 0{,}047$, soit environ $4{,}7$ %.
À l'effort, les muscles prennent plus d'oxygène : la différence $A - B$ est trois fois plus grande, avec la même incertitude absolue. Elle est donc mieux connue en proportion.

**6. a)** $\\sigma_Q = \\sqrt{0{,}1^{2} + 0{,}2^{2} + 0{,}2^{2}} = \\sqrt{0{,}09} = 0{,}3$ L/min.

**b)** L'écart type d'une moyenne de $4$ mesures est $\\dfrac{2}{\\sqrt{4}} = 1$ mL/L. Alors $\\sigma_Q = \\sqrt{0{,}1^{2} + 0{,}2^{2} + 0{,}1^{2}} = \\sqrt{0{,}06} \\approx 0{,}24$ L/min.

**c)** Non. C'est une erreur **systématique** : elle va toujours dans le même sens, et la moyenne la conserve. La valeur lue est trop grande, donc la différence $A - B$ est trop petite, et $Q$ est **surestimé**. Il faut étalonner l'appareil.

**Erreur fréquente.** Écrire que l'incertitude sur $A - B$ est $2 - 2 = 0$.`
    }
  ],
  "pass-10": [
    {
      id: "pass-10-ds-01",
      title: "Une injection intraveineuse",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `On injecte en une fois $D = 400$ mg d'un médicament. Son volume de distribution est $V = 40$ L et sa demi-vie $t_{1/2} = 5$ h. On utilise le modèle à un compartiment : $C'(t) = -kC(t)$, avec $t$ en heures et $C$ en mg/L.

1. Calculer la concentration initiale $C_0$ et la constante d'élimination $k$, arrondie au millième.
2. Écrire $C(t)$, puis calculer la concentration au bout de $10$ h sans calculatrice.
3. Calculer la clairance $Cl$, puis l'aire sous la courbe totale AUC. Arrondir au dixième.
4. Au bout de combien de temps la concentration passe-t-elle sous $1$ mg/L ? Arrondir au dixième d'heure.
5. Le volume de distribution d'un autre médicament est $400$ L, alors qu'un corps humain contient environ $5$ L de sang et $40$ L d'eau. Comment est-ce possible ? Que dirait-on, à tort, de ce patient ?`,
      solution: `**1.** $C_0 = \\dfrac{D}{V} = \\dfrac{400}{40} = 10$ mg/L et $k = \\dfrac{\\ln 2}{5} \\approx 0{,}139$ h$^{-1}$.

**2.** $C(t) = 10e^{-kt}$, avec $k = \\dfrac{\\ln 2}{5}$. Au bout de $10$ h, soit deux demi-vies, $C = \\dfrac{10}{2^{2}} = 2{,}5$ mg/L.

**3.** $Cl = kV = \\dfrac{\\ln 2}{5} \\times 40 \\approx 5{,}5$ L/h.
$\\text{AUC} = \\dfrac{C_0}{k} = \\dfrac{10 \\times 5}{\\ln 2} \\approx 72{,}1$ mg·h/L.

**4.** $10e^{-kt} < 1$ équivaut à $t > \\dfrac{\\ln 10}{k}$, et $\\dfrac{5\\ln 10}{\\ln 2} \\approx 16{,}6$. Il faut environ $16{,}6$ h.

**5.** Le volume de distribution est un volume **apparent**, calculé par $V = \\dfrac{D}{C_0}$. Si le médicament se fixe surtout dans les tissus, il en reste très peu dans le sang : $C_0$ est petit, donc $V$ est très grand. On dirait à tort que le patient contient $400$ L de liquide. Le nombre indique seulement que le médicament quitte massivement le sang pour les tissus.

**Erreur fréquente.** Calculer $C_0$ avec le volume de sang ($5$ L) au lieu du volume de distribution.`
    },
    {
      id: "pass-10-ds-02",
      title: "Une perfusion à débit constant",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Un patient reçoit un médicament par perfusion à débit constant. Son volume de distribution est $V = 30$ L. La concentration $C$, en mg/L, vérifie pour $t \\geq 0$ (en heures) :
$$C'(t) = 3 - 0{,}2\\,C(t), \\quad C(0) = 0.$$

1. Résoudre cette équation différentielle.
2. Déterminer la limite de $C$ en $+\\infty$. Comment l'appelle-t-on ?
3. Que représentent les nombres $3$ et $0{,}2$ ? En déduire le débit $R_0$ de la perfusion, en mg/h, et la clairance, en L/h. Vérifier la formule du plateau $\\dfrac{R_0}{Cl}$.
4. Au bout de combien de temps la concentration atteint-elle $90$ % du plateau ? Arrondir au dixième d'heure.
5. Pour agir tout de suite, on injecte d'abord une dose de charge.
   a) Quelle dose permet d'être immédiatement au plateau ? Montrer qu'alors la fonction constante égale au plateau est solution de l'équation différentielle.
   b) Un interne propose plutôt de doubler le débit de la perfusion pour « atteindre l'équilibre plus vite ». Expliquer ce qui se passerait à long terme.`,
      solution: `**1.** L'équation est de la forme $y' = ay + b$, avec $a = -0{,}2$ et $b = 3$. Les solutions sont $C(t) = Ke^{-0{,}2t} - \\dfrac{b}{a}$, et $-\\dfrac{b}{a} = \\dfrac{3}{0{,}2} = 15$. La condition $C(0) = 0$ donne $K = -15$. Donc
$$C(t) = 15\\left(1 - e^{-0{,}2t}\\right).$$

**2.** $e^{-0{,}2t} \\to 0$, donc $C(t) \\to 15$ mg/L. C'est la concentration au **plateau**.

**3.** Le modèle est $C' = \\dfrac{R_0}{V} - kC$. Donc $k = 0{,}2$ h$^{-1}$ est la constante d'élimination, et $3$ mg/L par heure est l'apport de la perfusion, $\\dfrac{R_0}{V}$.
$R_0 = 3 \\times 30 = 90$ mg/h et $Cl = kV = 0{,}2 \\times 30 = 6$ L/h.
Vérification : $\\dfrac{R_0}{Cl} = \\dfrac{90}{6} = 15$ mg/L.

**4.** $1 - e^{-0{,}2t} = 0{,}9$ équivaut à $e^{-0{,}2t} = 0{,}1$, donc à $t = \\dfrac{\\ln 10}{0{,}2} \\approx 11{,}5$ h.

**5. a)** $D = C_{ss} \\times V = 15 \\times 30 = 450$ mg. La concentration de départ est alors $15$ mg/L. La fonction constante $C(t) = 15$ a une dérivée nulle, et $3 - 0{,}2 \\times 15 = 0$ : elle vérifie l'équation et la condition initiale. La concentration reste au plateau dès le début.

**b)** Avec un débit doublé, le plateau est doublé : $30$ mg/L. Le temps pour atteindre $90$ % du **nouveau** plateau est le même, $11{,}5$ h, car il ne dépend que de $k$. La valeur $15$ mg/L serait atteinte plus tôt, mais la concentration continuerait à monter jusqu'au double de la valeur voulue, avec un risque de toxicité.

**Erreur fréquente.** Donner $K = 15$ : on aurait $C(0) = 30$ au lieu de $0$.`
    },
    {
      id: "pass-10-ds-03",
      title: "Préparer un traceur pour une imagerie",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Le fluor 18 est utilisé en imagerie. Sa demi-vie radioactive est de $110$ minutes. Un patient doit recevoir une activité de $250$ MBq à $14$ h $30$. La dose est préparée à $9$ h par un laboratoire éloigné.

On rappelle que $1$ MBq $= 10^{6}$ désintégrations par seconde, que $A = \\lambda N$ et que le nombre d'Avogadro est $6{,}02 \\times 10^{23}$ mol$^{-1}$.

1. Combien de demi-vies s'écoulent entre $9$ h et $14$ h $30$ ? Quelle activité faut-il préparer à $9$ h ?
2. a) Calculer la constante radioactive $\\lambda$ en s$^{-1}$, en notation scientifique avec trois chiffres.
   b) En déduire le nombre $N$ d'atomes de fluor 18 injectés, puis la quantité de matière en moles et la masse en grammes (masse molaire $18$ g/mol). Garder deux chiffres significatifs, sans arrondir les calculs intermédiaires.
   c) Cette masse peut-elle avoir un effet chimique sur l'organisme ?
3. Le patient arrive avec $40$ minutes de retard. Quelle activité reste-t-il dans la seringue ? Arrondir à l'unité. Si l'examen exige au moins $200$ MBq, peut-on le faire ?
4. Quelle est la durée de retard maximale compatible avec cette exigence ? Arrondir à la minute par défaut.
5. Le traceur s'élimine aussi dans les urines, avec une demi-vie biologique de $180$ minutes.
   a) Les deux éliminations s'ajoutent : la constante totale est $\\lambda + k$. Démontrer que la demi-vie effective est $\\dfrac{T_1T_2}{T_1 + T_2}$, où $T_1$ et $T_2$ sont les deux demi-vies. La calculer, arrondie à la minute.
   b) Une personne de la famille demande combien de temps attendre pour que l'activité dans le corps soit inférieure à $1$ % de l'activité injectée. Répondre en heures, à l'unité supérieure.`,
      solution: `**1.** De $9$ h à $14$ h $30$, il s'écoule $5$ h $30$, soit $330$ minutes : $\\dfrac{330}{110} = 3$ demi-vies. L'activité est divisée par $2^{3} = 8$. Il faut préparer $250 \\times 8 = 2\\,000$ MBq.

**2. a)** $110$ min $= 6\\,600$ s, donc $\\lambda = \\dfrac{\\ln 2}{6\\,600} \\approx 1{,}05 \\times 10^{-4}$ s$^{-1}$.

**b)** $N = \\dfrac{A}{\\lambda} = \\dfrac{250 \\times 10^{6} \\times 6\\,600}{\\ln 2} \\approx 2{,}4 \\times 10^{12}$ atomes.
Avec la valeur non arrondie, la quantité de matière est $\\dfrac{2{,}38 \\times 10^{12}}{6{,}02 \\times 10^{23}} \\approx 4{,}0 \\times 10^{-12}$ mol.
La masse est $3{,}954 \\times 10^{-12} \\times 18 \\approx 7{,}1 \\times 10^{-11}$ g.

**c)** Non : c'est moins d'un dixième de milliardième de gramme. Le traceur est détecté grâce à sa radioactivité. Sa quantité est bien trop faible pour modifier la chimie de l'organisme.

**3.** $250 \\times 2^{-40/110} \\approx 194$ MBq. C'est inférieur à $200$ MBq : l'examen n'est pas possible dans ces conditions.

**4.** On résout $250 \\times 2^{-t/110} \\geq 200$ :
$$2^{-t/110} \\geq 0{,}8 \\iff t \\leq \\frac{110\\ln 1{,}25}{\\ln 2}.$$
Or $\\dfrac{110\\ln 1{,}25}{\\ln 2} \\approx 35{,}4$ : le retard ne doit pas dépasser $35$ minutes.

**5. a)** $\\lambda = \\dfrac{\\ln 2}{T_1}$ et $k = \\dfrac{\\ln 2}{T_2}$. La demi-vie effective est
$$\\frac{\\ln 2}{\\lambda + k} = \\frac{1}{\\frac{1}{T_1} + \\frac{1}{T_2}} = \\frac{T_1T_2}{T_1 + T_2}.$$
Ici, $\\dfrac{110 \\times 180}{110 + 180} \\approx 68$ minutes.

**b)** On veut $2^{-t/68} < 0{,}01$, donc $t > \\dfrac{68\\ln 100}{\\ln 2}$. Or $\\dfrac{68\\ln 100}{\\ln 2} \\approx 452$ minutes, soit environ $7{,}5$ h. Il faut attendre $8$ h.
Ce délai concerne l'activité restante. La durée des précautions réelles est fixée par le service.

**Erreur fréquente.** Ajouter les demi-vies. La demi-vie effective est toujours plus petite que chacune des deux.`
    },
    {
      id: "pass-10-ds-04",
      title: "Choisir une dose et un intervalle",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un antibiotique a un volume de distribution $V = 50$ L et une demi-vie de $8$ h. On l'injecte en dose $D$ toutes les $\\tau$ heures. On note $q = e^{-k\\tau}$ la proportion de médicament qui reste après un intervalle.

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Concentration en dents de scie pour 500 mg toutes les 8 heures, de 0 à 48 heures. Les sommets sont 10, 15, 17,5, 18,75 et se rapprochent de 20. Les creux sont 5, 7,5, 8,75 et se rapprochent de 10. Deux droites horizontales en pointillés sont tracées à 10 et à 20." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109" y1="28" x2="109" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="172" y1="28" x2="172" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="235" y1="28" x2="235" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="298" y1="28" x2="298" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="361" y1="28" x2="361" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="178" x2="424" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="148" x2="424" y2="148" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="88" x2="424" y2="88" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="58" x2="424" y2="58" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="109" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="172" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">16</text><text x="235" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">24</text><text x="298" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">32</text><text x="361" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">40</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">48</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="182" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><text x="40" y="152" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">8</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">12</text><text x="40" y="92" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">16</text><text x="40" y="62" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">20</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">24</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Temps (h)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Concentration (mg/L)</text><line x1="46" y1="58" x2="424" y2="58" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="46" y1="133" x2="424" y2="133" stroke="var(--fig-vert, #047857)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M46,208 L46,133 L50.5,136.6 L55,140.1 L59.5,143.4 L64,146.5 L68.5,149.4 L73,152.3 L77.5,155 L82,157.5 L86.5,160 L91,162.3 L95.5,164.5 L100,166.6 L104.5,168.6 L109,170.5 L109,95.5 L113.5,100.9 L118,106.1 L122.5,111 L127,115.7 L131.5,120.2 L136,124.4 L140.5,128.5 L145,132.3 L149.5,136 L154,139.4 L158.5,142.7 L163,145.9 L167.5,148.9 L172,151.8 L172,76.8 L176.5,83.1 L181,89.1 L185.5,94.9 L190,100.3 L194.5,105.5 L199,110.5 L203.5,115.2 L208,119.7 L212.5,123.9 L217,128 L221.5,131.9 L226,135.5 L230.5,139 L235,142.4 L235,67.4 L239.5,74.2 L244,80.6 L248.5,86.8 L253,92.6 L257.5,98.2 L262,103.5 L266.5,108.6 L271,113.4 L275.5,117.9 L280,122.3 L284.5,126.4 L289,130.4 L293.5,134.1 L298,137.7 L298,62.7 L302.5,69.7 L307,76.4 L311.5,82.7 L316,88.8 L320.5,94.6 L325,100 L329.5,105.2 L334,110.2 L338.5,114.9 L343,119.4 L347.5,123.7 L352,127.8 L356.5,131.7 L361,135.3 L361,60.3 L365.5,67.5 L370,74.3 L374.5,80.7 L379,86.9 L383.5,92.7 L388,98.3 L392.5,103.6 L397,108.6 L401.5,113.4 L406,118 L410.5,122.3 L415,126.5 L419.5,130.4 L424,134.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

1. On prend $D = 500$ mg et $\\tau = 8$ h. Calculer $\\dfrac{D}{V}$ et $q$. Quelle est la concentration juste après la première, la deuxième et la troisième injection ?
2. a) Démontrer que la concentration juste après la $n$-ième injection est
   $$C_n = \\frac{D}{V}\\left(1 + q + q^{2} + \\dots + q^{n-1}\\right) = \\frac{D}{V} \\times \\frac{1 - q^{n}}{1 - q}.$$
   b) En déduire la valeur limite $C_{\\max}$ des pics, puis celle des creux, $C_{\\min}$.
3. À l'équilibre, la concentration moyenne est $\\dfrac{D}{Cl \\times \\tau}$. La calculer, arrondie au dixième. Pourquoi n'est-ce pas la moyenne de $C_{\\max}$ et $C_{\\min}$ ?
4. L'antibiotique est efficace à partir de $8$ mg/L et toxique au-dessus de $18$ mg/L. À l'équilibre, étudier les trois schémas suivants et dire lequel respecte ces deux limites. Arrondir au dixième.
   a) $500$ mg toutes les $8$ h ;
   b) $500$ mg toutes les $12$ h ;
   c) $400$ mg toutes les $8$ h.
5. Chez un patient insuffisant rénal, la demi-vie est de $16$ h et le volume de distribution est le même. Calculer $C_{\\max}$ et $C_{\\min}$ avec le schéma choisi, arrondis au dixième. Pourquoi le schéma qui convient à un patient peut-il être dangereux pour un autre ?`,
      solution: `**1.** $\\dfrac{D}{V} = \\dfrac{500}{50} = 10$ mg/L. L'intervalle est égal à la demi-vie : $q = \\dfrac{1}{2}$.
• Après la première injection : $10$ mg/L.
• Après la deuxième : $10 \\times 0{,}5 + 10 = 15$ mg/L.
• Après la troisième : $15 \\times 0{,}5 + 10 = 17{,}5$ mg/L.

**2. a)** Juste après la $n$-ième injection, il reste ce qu'a laissé chacune des injections. La dernière apporte $\\dfrac{D}{V}$ ; la précédente a été multipliée une fois par $q$ ; celle d'avant, deux fois ; la première, $n - 1$ fois. On additionne : c'est une somme de $n$ termes d'une suite géométrique de raison $q \\neq 1$, égale à $\\dfrac{D}{V} \\times \\dfrac{1 - q^{n}}{1 - q}$.

**b)** $0 < q < 1$, donc $q^{n} \\to 0$ et $C_{\\max} = \\dfrac{D/V}{1 - q} = \\dfrac{10}{1 - 0{,}5} = 20$ mg/L.
Juste avant l'injection suivante : $C_{\\min} = q \\times C_{\\max} = 10$ mg/L.

**3.** $Cl = kV = \\dfrac{\\ln 2}{8} \\times 50 \\approx 4{,}33$ L/h. La concentration moyenne est $\\dfrac{500}{4{,}33 \\times 8} \\approx 14{,}4$ mg/L.
La moyenne des deux extrêmes serait $15$. Mais la courbe est convexe : la concentration baisse vite au début, puis passe plus de temps près de la valeur basse. La vraie moyenne est donc un peu plus faible.

**4. a)** $C_{\\max} = 20$ : la limite de toxicité est dépassée.

**b)** $q = 2^{-12/8} = 2^{-1{,}5} \\approx 0{,}354$. Donc $C_{\\max} = \\dfrac{10}{1 - 2^{-1{,}5}} \\approx 15{,}5$ et $C_{\\min} = 15{,}5 \\times 0{,}354 \\approx 5{,}5$ mg/L. La concentration passe sous le seuil d'efficacité avant chaque injection.

**c)** $\\dfrac{D}{V} = \\dfrac{400}{50} = 8$, donc $C_{\\max} = \\dfrac{8}{1 - 0{,}5} = 16$ et $C_{\\min} = 8$ mg/L. C'est le seul schéma qui respecte les deux limites, avec une marge nulle au creux.

**5.** Avec une demi-vie de $16$ h : $q = 2^{-8/16} = 2^{-0{,}5} \\approx 0{,}707$. Donc $C_{\\max} = \\dfrac{8}{1 - 2^{-0{,}5}} \\approx 27{,}3$ et $C_{\\min} = 27{,}3 - 8 = 19{,}3$ mg/L.
Même les creux dépassent le seuil de toxicité. Le patient élimine moins entre deux injections, et le médicament s'accumule. La dose dépend du patient, pas seulement du médicament : on mesure la fonction rénale et on dose le médicament dans le sang.

**Erreur fréquente.** Croire que l'accumulation continue sans fin : les pics se rapprochent d'une limite finie.`
    },
    {
      id: "pass-10-ds-05",
      title: "Absorption par voie orale",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Un patient avale $100$ mg d'un médicament. L'absorption par l'intestin apporte le médicament au sang de plus en plus lentement. La concentration $C$, en mg/L, vérifie pour $t \\geq 0$ (en heures) :
$$C'(t) = -0{,}2\\,C(t) + 4e^{-t}, \\quad C(0) = 0.$$

1. Que représente chacun des deux termes du second membre ?
2. a) Chercher une solution particulière de la forme $y_p(t) = \\alpha e^{-t}$, où $\\alpha$ est un réel.
   b) En déduire toutes les solutions, puis montrer que $C(t) = 5\\left(e^{-0{,}2t} - e^{-t}\\right)$.
3. Démontrer que la concentration est maximale à l'instant $t_m = \\dfrac{\\ln 5}{0{,}8}$. Calculer $t_m$ et la concentration maximale, arrondis au centième.
4. a) Calculer l'aire sous la courbe totale AUC.
   b) La même dose, injectée dans une veine, donne $\\text{AUC} = 25$ mg·h/L. Calculer la biodisponibilité $F$ du comprimé, la clairance et le volume de distribution du médicament.
5. On remplace le comprimé par une forme à libération prolongée. Elle contient la même dose, a la même biodisponibilité, mais son absorption est plus lente.
   a) L'AUC change-t-elle ? Justifier avec la formule $\\text{AUC} = \\dfrac{F \\times D}{Cl}$.
   b) Comment changent, sans calcul, la hauteur et l'instant du pic ? Quel intérêt pour le patient ?
6. Un patient écrase le comprimé à libération prolongée pour l'avaler plus facilement. À l'aide du modèle, expliquer le danger.`,
      solution: `**1.** • $-0{,}2\\,C(t)$ est l'élimination, proportionnelle à la concentration.
• $4e^{-t}$ est l'apport dû à l'absorption. Il est maximal au début, puis diminue quand l'intestin se vide.

**2. a)** On remplace $C$ par $\\alpha e^{-t}$ : $-\\alpha e^{-t} = -0{,}2\\alpha e^{-t} + 4e^{-t}$. On divise par $e^{-t}$ : $-\\alpha = -0{,}2\\alpha + 4$, soit $-0{,}8\\alpha = 4$, donc $\\alpha = -5$.
La fonction $y_p(t) = -5e^{-t}$ est une solution particulière.

**b)** Les solutions sont $y(t) = Ke^{-0{,}2t} - 5e^{-t}$, avec $K$ réel. La condition $C(0) = 0$ donne $K = 5$. Donc $C(t) = 5\\left(e^{-0{,}2t} - e^{-t}\\right)$.

**3.** $C'(t) = 5\\left(-0{,}2e^{-0{,}2t} + e^{-t}\\right) = e^{-t}\\left(5 - e^{0{,}8t}\\right)$.
$C'(t) > 0$ équivaut à $e^{0{,}8t} < 5$, donc à $t < \\dfrac{\\ln 5}{0{,}8}$. $C$ est croissante, puis décroissante : le maximum est atteint en $t_m = \\dfrac{\\ln 5}{0{,}8} \\approx 2{,}01$ h.
Comme $e^{0{,}8t_m} = 5$, on a $e^{-t_m} = \\dfrac{1}{5}e^{-0{,}2t_m}$, donc $C(t_m) = 4e^{-0{,}2t_m} = 4 \\times 5^{-0{,}25} \\approx 2{,}67$ mg/L.

**4. a)** Une primitive de $e^{-kt}$ est $-\\dfrac{1}{k}e^{-kt}$. L'aire de $0$ à l'infini est
$$\\text{AUC} = 5\\left(\\frac{1}{0{,}2} - \\frac{1}{1}\\right) = 5 \\times 4 = 20 \\text{ mg·h/L}.$$

**b)** À dose égale, $F = \\dfrac{20}{25} = 0{,}8$ : $80$ % de la dose avalée atteint la circulation générale.
Avec l'injection : $Cl = \\dfrac{100}{25} = 4$ L/h.
La constante d'élimination est $k = 0{,}2$ h$^{-1}$, donc $V = \\dfrac{Cl}{k} = \\dfrac{4}{0{,}2} = 20$ L.

**5. a)** Non. $F$, $D$ et $Cl$ sont les mêmes, donc l'AUC reste égale à $\\dfrac{0{,}8 \\times 100}{4} = 20$ mg·h/L. L'exposition totale ne dépend pas de la vitesse d'absorption.

**b)** Le médicament arrive plus lentement : le pic est plus **bas** et plus **tardif**, et la concentration baisse ensuite plus lentement. Elle varie moins : moins d'effets indésirables liés au pic, et des prises moins fréquentes.

**6.** Un comprimé à libération prolongée contient souvent une dose prévue pour une longue durée. L'écraser supprime la libération lente : toute la dose est absorbée rapidement. L'AUC ne change pas, mais le pic devient beaucoup plus haut et plus précoce. La concentration peut dépasser le seuil toxique, puis l'effet cesse trop tôt. Avant d'écraser un comprimé, il faut demander l'avis d'un pharmacien.

**Erreur fréquente.** Chercher $K$ avant d'avoir ajouté la solution particulière : on trouverait $K = 0$.`
    }
  ],
  "pass-11": [
    {
      id: "pass-11-ds-01",
      title: "Pression artérielle et âge",
      difficulty: 1,
      points: 4,
      calculator: true,
      statement: `Une étude porte sur $40$ adultes âgés de $30$ à $70$ ans. On note $x$ l'âge (en années) et $y$ la pression artérielle systolique (en mmHg). Les auteurs donnent :

$\\bar{x} = 50$ ; $s_x = 10$ ; $\\bar{y} = 130$ ; $s_y = 12$ ; $r = 0{,}5$.

1. Calculer la covariance de $x$ et $y$.
2. Déterminer l'équation de la droite de régression de $y$ en $x$. Quel point particulier contient-elle ?
3. Interpréter la pente, avec son unité.
4. Prédire la pression d'une personne de $60$ ans. Une personne de $60$ ans a une pression de $145$ mmHg : calculer l'écart à la prédiction.
5. Calculer $r^{2}$ et l'interpréter. L'âge permet-il de prédire précisément la pression d'une personne ?
6. Un étudiant utilise la droite pour un enfant de $5$ ans et trouve $103$ mmHg. Que penser de ce calcul ?`,
      solution: `**1.** $r = \\dfrac{\\text{cov}(x, y)}{s_xs_y}$, donc $\\text{cov}(x, y) = 0{,}5 \\times 10 \\times 12 = 60$.

**2.** $a = \\dfrac{60}{10^{2}} = 0{,}6$ et $b = 130 - 0{,}6 \\times 50 = 100$. La droite a pour équation $y = 0{,}6x + 100$. Elle passe par le point moyen $G(50 ; 130)$.

**3.** La pente est $0{,}6$ mmHg par année : dans cette étude, la pression est en moyenne plus élevée de $0{,}6$ mmHg par année d'âge, soit $6$ mmHg pour dix ans d'écart.

**4.** $0{,}6 \\times 60 + 100 = 136$ mmHg. L'écart est $145 - 136 = 9$ mmHg au-dessus de la prédiction.

**5.** $r^{2} = 0{,}5^{2} = 0{,}25$ : la droite explique $25$ % de la variance de la pression. Les trois quarts restants viennent d'autres facteurs (alimentation, hérédité, activité…) et du hasard de la mesure. La prédiction n'est qu'une moyenne : elle est peu précise pour une personne donnée.

**6.** $0{,}6 \\times 5 + 100 = 103$ : le calcul est juste, mais il n'a pas de valeur. L'étude ne contient que des adultes de $30$ à $70$ ans. Rien ne dit que la relation est la même chez l'enfant : on ne prédit pas hors du domaine observé.`
    },
    {
      id: "pass-11-ds-02",
      title: "Une droite d'étalonnage",
      difficulty: 2,
      points: 5,
      calculator: true,
      statement: `Pour doser une protéine, on mesure l'absorbance $y$ de six solutions dont on connaît la concentration $x$ (en mg/L).

| $x$ (mg/L) | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| $y$ | $0{,}02$ | $0{,}19$ | $0{,}41$ | $0{,}59$ | $0{,}82$ | $1{,}00$ |

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage de six points presque alignés : (0 ; 0,02), (2 ; 0,19), (4 ; 0,41), (6 ; 0,59), (8 ; 0,82), (10 ; 1,00)." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="121.6" y1="28" x2="121.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="197.2" y1="28" x2="197.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="272.8" y1="28" x2="272.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="348.4" y1="28" x2="348.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="424" y1="28" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="178" x2="424" y2="178" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="148" x2="424" y2="148" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="118" x2="424" y2="118" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="88" x2="424" y2="88" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="58" x2="424" y2="58" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="424" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="424" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="121.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="197.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="272.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="348.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="424" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="182" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><text x="40" y="152" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,4</text><text x="40" y="122" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,6</text><text x="40" y="92" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,8</text><text x="40" y="62" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1,2</text><text x="424" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Concentration (mg/L)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Absorbance</text><circle cx="46" cy="205" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="121.6" cy="179.5" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="197.2" cy="146.5" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="272.8" cy="119.5" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="348.4" cy="85" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="424" cy="58" r="4" fill="var(--fig-rouge, #dc2626)"/></svg>

1. Pourquoi une droite est-elle un bon modèle ici ?
2. Calculer $\\bar{x}$, $\\bar{y}$, la moyenne des produits $\\overline{xy}$, puis la covariance. Arrondir la covariance au dix-millième.
3. Calculer la variance de $x$, puis l'équation $y = ax + b$ de la droite des moindres carrés. Arrondir $a$ au dix-millième et $b$ au millième.
4. Un échantillon de patient a une absorbance de $0{,}50$. Estimer sa concentration, arrondie au dixième.
5. Un autre échantillon a une absorbance de $1{,}40$.
   a) Quelle concentration donnerait la droite ? Pourquoi ne faut-il pas utiliser ce résultat ?
   b) On dilue cet échantillon $2$ fois. L'absorbance devient $0{,}78$. Estimer la concentration de l'échantillon **non dilué**, arrondie au dixième. Que montre la comparaison avec le résultat de la question 5a ?`,
      solution: `**1.** Le nuage est très allongé et les six points sont presque alignés. Une relation affine résume bien ces mesures.

**2.** $\\bar{x} = \\dfrac{0 + 2 + 4 + 6 + 8 + 10}{6} = 5$ et $\\bar{y} = \\dfrac{3{,}03}{6} = 0{,}505$.
$\\overline{xy} = \\dfrac{0 + 0{,}38 + 1{,}64 + 3{,}54 + 6{,}56 + 10}{6} = \\dfrac{22{,}12}{6}$.
$\\text{cov}(x, y) = \\dfrac{22{,}12}{6} - 5 \\times 0{,}505 \\approx 1{,}1617$.

**3.** $s_x^{2} = \\dfrac{0 + 4 + 16 + 36 + 64 + 100}{6} - 5^{2} = \\dfrac{220}{6} - 25 \\approx 11{,}667$.
$a = \\dfrac{1{,}1617}{11{,}667} \\approx 0{,}0996$ par mg/L, et $b = 0{,}505 - 0{,}0996 \\times 5 = 0{,}007$.
La droite est $y = 0{,}0996x + 0{,}007$.

**4.** $x = \\dfrac{0{,}50 - 0{,}007}{0{,}0996} \\approx 4{,}9$ mg/L.

**5. a)** $\\dfrac{1{,}40 - 0{,}007}{0{,}0996} \\approx 14{,}0$ mg/L. Cette valeur est hors de la gamme étudiée ($0$ à $10$ mg/L). On ne sait pas si la relation reste une droite au-delà.

**b)** L'échantillon dilué contient $\\dfrac{0{,}78 - 0{,}007}{0{,}0996} \\approx 7{,}8$ mg/L, valeur qui est dans la gamme. L'échantillon de départ est deux fois plus concentré : environ $15{,}5$ mg/L ($2 \\times 7{,}76 = 15{,}52$).
La droite prolongée donnait $14{,}0$ mg/L, soit environ $10$ % de moins. Pour les fortes concentrations, l'absorbance augmente moins vite que prévu : la relation n'est plus affine. On dilue donc l'échantillon pour rester dans la gamme.

**Erreur fréquente.** Oublier de multiplier par le facteur de dilution.`
    },
    {
      id: "pass-11-ds-03",
      title: "Temps d'écran et sommeil : lire un article",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `Un article étudie $27$ adolescents tirés au sort. Il relie le temps passé devant un écran le soir ($x$, en heures) et la durée du sommeil ($y$, en heures). Il annonce $r = -0{,}42$.

Seuils bilatéraux à $5$ % de la loi de Student : $2{,}060$ pour $25$ degrés de liberté et $1{,}966$ pour $398$ degrés de liberté.

1. Interpréter le signe de $r$, puis calculer $r^{2}$ et l'interpréter.
2. On teste $H_0$ : « il n'y a pas de corrélation linéaire dans la population ».
   a) Calculer $t = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1 - r^{2}}}$, arrondi au centième.
   b) Conclure au risque $5$ %. Quelle hypothèse sur les données ce test demande-t-il ?
3. Une autre équipe étudie $400$ adolescents et trouve $r = -0{,}10$.
   a) Montrer que cette corrélation est significative au risque $5$ %.
   b) Quelle part de la variance du sommeil la droite explique-t-elle ? Un résultat significatif est-il forcément important ?
4. L'article conclut : « Les écrans empêchent les adolescents de dormir. »
   a) Proposer une explication où la causalité est inversée.
   b) Proposer un facteur de confusion.
5. Décrire brièvement une étude qui permettrait de mieux répondre à la question : « Réduire les écrans améliore-t-il le sommeil ? »`,
      solution: `**1.** $r < 0$ : dans cet échantillon, les adolescents qui passent plus de temps devant un écran dorment plutôt moins longtemps.
$r^{2} = 0{,}42^{2} = 0{,}1764$ : la droite explique environ $18$ % de la variance de la durée du sommeil. Plus de $80$ % vient d'autre chose.

**2. a)** $t = \\dfrac{-0{,}42 \\times \\sqrt{25}}{\\sqrt{1 - 0{,}42^{2}}} \\approx -2{,}31$.

**b)** $|t| = 2{,}31 > 2{,}060$ ($25$ degrés de liberté) : on rejette $H_0$. La corrélation est significative au risque $5$ %. Le test suppose des couples indépendants, issus d'une loi normale.

**3. a)** $\\dfrac{0{,}10 \\times \\sqrt{398}}{\\sqrt{1 - 0{,}10^{2}}} \\approx 2{,}005$, supérieur à $1{,}966$ : la corrélation est significative.

**b)** $r^{2} = 0{,}10^{2} = 0{,}01$ : la droite n'explique que $1$ % de la variance. Le lien existe sans doute, mais il est très faible. Avec un grand échantillon, une corrélation presque nulle peut être significative. « Significatif » veut dire « difficile à expliquer par le hasard seul », pas « important ».

**4. a)** Les adolescents qui n'arrivent pas à s'endormir regardent un écran pour passer le temps : c'est le manque de sommeil qui augmente le temps d'écran.

**b)** Par exemple, l'anxiété : elle peut augmenter le temps passé devant un écran et, indépendamment, gêner le sommeil. L'âge est un autre exemple.

**5.** Un essai randomisé : on tire au sort des adolescents en deux groupes. Le premier limite les écrans le soir pendant quelques semaines ; le second garde ses habitudes. On mesure ensuite le sommeil dans les deux groupes, si possible avec un appareil et non un questionnaire. Le tirage au sort équilibre l'anxiété, l'âge et les autres facteurs. La comparaison ne peut pas se faire en aveugle : il faut en tenir compte.

**Erreur fréquente.** Diviser par $\\sqrt{n}$ : ici, $\\sqrt{n-2}$ est au numérateur, et $t$ augmente avec le nombre de sujets.`
    },
    {
      id: "pass-11-ds-04",
      title: "Un seul point peut tout changer",
      difficulty: 3,
      points: 6,
      calculator: true,
      statement: `On étudie chez cinq souris la dose $x$ d'un produit (en mg) et la réponse $y$ (en unités arbitraires).

| Souris | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| $x$ | $1$ | $2$ | $3$ | $4$ | $10$ |
| $y$ | $2$ | $3$ | $2$ | $3$ | $10$ |

1. Représenter le nuage de points. Que remarque-t-on ?
2. Calculer le coefficient de corrélation pour les cinq souris, arrondi au centième.
3. Reprendre le calcul sans la souris 5. Comparer les deux résultats.
4. Calculer l'équation de la droite de régression de $y$ en $x$ pour les cinq souris, puis sans la souris 5.
5. Avec chacune des deux droites, prédire la réponse pour une dose de $6$ mg. Arrondir au dixième. Laquelle utiliser ? Que faudrait-il faire avant de répondre ?
6. Un chercheur supprime la souris 5 « parce qu'elle gêne le modèle ». Un autre ne publie que $r = 0{,}96$, sans montrer le nuage de points. Critiquer les deux attitudes.`,
      solution: `**1.**

<svg class="geo-svg-figure" viewBox="0 0 380 250" width="380" height="250" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage de cinq points. Quatre points sont groupés en bas à gauche : (1 ; 2), (2 ; 3), (3 ; 2), (4 ; 3). Le cinquième, (10 ; 10), est très à l'écart, en haut à droite." xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="109.6" y1="28" x2="109.6" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="173.2" y1="28" x2="173.2" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="236.8" y1="28" x2="236.8" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="300.4" y1="28" x2="300.4" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="364" y1="28" x2="364" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="364" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="172" x2="364" y2="172" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="136" x2="364" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="100" x2="364" y2="100" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="64" x2="364" y2="64" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="28" x2="364" y2="28" stroke="var(--text-muted, #64748b)" stroke-width="1" opacity="0.2"/><line x1="46" y1="208" x2="364" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="46" y1="28" x2="46" y2="208" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="46" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><text x="109.6" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="173.2" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><text x="236.8" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><text x="300.4" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="364" y="225" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="40" y="212" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><text x="40" y="176" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><text x="40" y="140" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><text x="40" y="104" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">6</text><text x="40" y="68" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">8</text><text x="40" y="32" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">10</text><text x="364" y="244" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">Dose x (mg)</text><text x="4" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Réponse y</text><circle cx="77.8" cy="172" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="109.6" cy="154" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="141.4" cy="172" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="173.2" cy="154" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="364" cy="28" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="354.5" y="44.2" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">souris 5</text></svg>

Quatre points sont groupés, sans tendance nette. Le cinquième est très à l'écart.

**2.** $\\bar{x} = \\dfrac{20}{5} = 4$ et $\\bar{y} = \\dfrac{20}{5} = 4$.
• $\\overline{xy} = \\dfrac{2 + 6 + 6 + 12 + 100}{5} = 25{,}2$, donc la covariance est $25{,}2 - 4 \\times 4 = 9{,}2$.
• $s_x^{2} = \\dfrac{1 + 4 + 9 + 16 + 100}{5} - 4^{2} = 10$.
• $s_y^{2} = \\dfrac{4 + 9 + 4 + 9 + 100}{5} - 4^{2} = 9{,}2$.
Donc $r = \\dfrac{9{,}2}{\\sqrt{10 \\times 9{,}2}} \\approx 0{,}96$.

**3.** Pour quatre souris : $\\bar{x} = \\bar{y} = 2{,}5$.
• Covariance : $\\dfrac{2 + 6 + 6 + 12}{4} - 2{,}5^{2} = 0{,}25$.
• $s_x^{2} = \\dfrac{1 + 4 + 9 + 16}{4} - 2{,}5^{2} = 1{,}25$ et $s_y^{2} = \\dfrac{4 + 9 + 4 + 9}{4} - 2{,}5^{2} = 0{,}25$.
Donc $r = \\dfrac{0{,}25}{\\sqrt{1{,}25 \\times 0{,}25}} \\approx 0{,}45$.
La corrélation, presque parfaite avec cinq souris, devient faible avec quatre. Elle tient surtout à un seul animal.

**4.** • Cinq souris : $a = \\dfrac{9{,}2}{10} = 0{,}92$ et $b = 4 - 0{,}92 \\times 4 = 0{,}32$. La droite est $y = 0{,}92x + 0{,}32$.
• Quatre souris : $a = \\dfrac{0{,}25}{1{,}25} = 0{,}2$ et $b = 2{,}5 - 0{,}2 \\times 2{,}5 = 2$. La droite est $y = 0{,}2x + 2$.

**5.** Pour $x = 6$ :
• cinq souris : $0{,}92 \\times 6 + 0{,}32 = 5{,}84$, soit environ $5{,}8$ ;
• quatre souris : $0{,}2 \\times 6 + 2 = 3{,}2$.
Aucune des deux n'est fiable. La première repose sur un seul point ; la seconde demande de sortir du domaine observé ($1$ à $4$ mg). Il faut refaire des mesures, avec plusieurs souris, pour des doses entre $4$ et $10$ mg.

**6.** • Supprimer un point parce qu'il gêne, c'est choisir ses données. On ne l'écarte que pour une raison vérifiable (erreur de dose, animal malade), et on le signale. Ce point peut au contraire révéler un effet réel aux fortes doses.
• Ne donner que $r$ cache que tout dépend d'une souris. Le lecteur croit à une relation linéaire bien établie. On doit toujours montrer le nuage de points.`
    },
    {
      id: "pass-11-ds-05",
      title: "Retrouver une demi-vie par régression",
      difficulty: 4,
      points: 8,
      calculator: true,
      statement: `Après une injection intraveineuse de $440$ mg, on mesure la concentration $C$ d'un médicament dans le sang (en mg/L).

| $t$ (h) | $1$ | $2$ | $4$ | $6$ | $8$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| $C$ (mg/L) | $18{,}2$ | $14{,}5$ | $10{,}1$ | $6{,}5$ | $4{,}5$ |
| $z = \\ln C$ | $2{,}901$ | $2{,}674$ | $2{,}313$ | $1{,}872$ | $1{,}504$ |

On suppose le modèle à un compartiment : $C(t) = C_0e^{-kt}$.

1. Montrer que, dans ce modèle, $z$ est une fonction affine de $t$. Que représentent la pente et l'ordonnée à l'origine ?
2. a) Calculer $\\bar{t}$ et $\\bar{z}$, puis la covariance de $t$ et $z$ et la variance de $t$. Arrondir la covariance au millième.
   b) En déduire l'équation $z = at + b$ de la droite des moindres carrés. Arrondir $a$ au dix-millième et $b$ au centième.
3. En déduire une estimation de $k$ (au centième), de la demi-vie (au dixième d'heure) et de $C_0$ (à l'unité).
4. Calculer le volume de distribution, la clairance et l'aire sous la courbe totale AUC, avec les valeurs arrondies de $k$ et de $C_0$.
5. Le coefficient de corrélation entre $t$ et $z$ est $-0{,}9995$.
   a) Que vaut $r^{2}$, au millième ? Que peut-on en conclure sur le modèle, dans l'intervalle étudié ?
   b) Un étudiant calcule directement la droite de régression de $C$ en $t$ et trouve $r = -0{,}98$. Il préfère ce modèle, « plus simple ». Quelle concentration cette droite, $C = -1{,}93t + 18{,}9$, prévoit-elle à $12$ h ? Conclure.
6. a) Avec le modèle exponentiel, quelle concentration prévoit-on à $24$ h ? Arrondir au centième.
   b) Pourquoi faut-il rester prudent avec cette prévision, malgré la valeur de $r^{2}$ ?`,
      solution: `**1.** $C(t) > 0$, donc on peut prendre le logarithme : $z = \\ln(C_0e^{-kt}) = \\ln C_0 - kt$. C'est une fonction affine de $t$. Sa pente est $-k$ et son ordonnée à l'origine est $\\ln C_0$.

**2. a)** $\\bar{t} = \\dfrac{1 + 2 + 4 + 6 + 8}{5} = 4{,}2$ et $\\bar{z} = \\dfrac{11{,}264}{5} = 2{,}2528$.
Somme des produits : $2{,}901 + 5{,}348 + 9{,}252 + 11{,}232 + 12{,}032 = 40{,}765$. Leur moyenne est $\\dfrac{40{,}765}{5} = 8{,}153$.
Covariance : $8{,}153 - 4{,}2 \\times 2{,}2528 \\approx -1{,}309$.
Variance de $t$ : $\\dfrac{1 + 4 + 16 + 36 + 64}{5} - 4{,}2^{2} = 24{,}2 - 17{,}64 = 6{,}56$.

**b)** $a = \\dfrac{-1{,}309}{6{,}56} \\approx -0{,}1995$ et $b = 2{,}2528 + 0{,}1995 \\times 4{,}2 \\approx 3{,}09$. La droite est $z = -0{,}1995t + 3{,}09$.

**3.** • $k = -a \\approx 0{,}20$ h$^{-1}$.
• $t_{1/2} = \\dfrac{\\ln 2}{k}$, et $\\dfrac{\\ln 2}{0{,}20} \\approx 3{,}5$ h.
• $C_0 = e^{b}$, et $e^{3{,}09} \\approx 22$ mg/L.

**4.** • $V = \\dfrac{D}{C_0} = \\dfrac{440}{22} = 20$ L.
• $Cl = kV = 0{,}20 \\times 20 = 4$ L/h.
• $\\text{AUC} = \\dfrac{C_0}{k} = \\dfrac{22}{0{,}20} = 110$ mg·h/L. On vérifie : $\\dfrac{D}{Cl} = \\dfrac{440}{4} = 110$.

**5. a)** $r^{2} = (-0{,}9995)^{2} \\approx 0{,}999$. La droite explique presque toute la variance de $\\ln C$ : le modèle exponentiel décrit très bien les mesures entre $1$ h et $8$ h.

**b)** $-1{,}93 \\times 12 + 18{,}9 = -4{,}26$ mg/L : une concentration négative est impossible. Un coefficient $r = -0{,}98$ paraît excellent, mais la relation entre $C$ et $t$ n'est pas affine : elle est courbe. Le bon modèle se choisit en regardant le nuage et en tenant compte de la biologie, pas seulement avec $r$.

**6. a)** $22e^{-0{,}20 \\times 24} = 22e^{-4{,}8} \\approx 0{,}18$ mg/L.

**b)** La dernière mesure est à $8$ h : prévoir à $24$ h, c'est extrapoler. Un médicament stocké dans les tissus peut revenir lentement dans le sang. L'élimination est alors plus lente à la fin, et la concentration réelle plus élevée. La valeur de $r^{2}$ ne renseigne que sur l'intervalle étudié. Il faudrait ajouter des prises de sang tardives.

**Erreur fréquente.** Prendre $C_0 = 3{,}09$ : l'ordonnée à l'origine est $\\ln C_0$, il faut encore calculer son exponentielle.`
    }
  ]
});
