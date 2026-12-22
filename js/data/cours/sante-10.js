/**
 * Cours sante-10 : statistiques descriptives. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-10'] = {
    title: 'PS-10 : Statistiques descriptives : moyenne, écart type, médiane et quartiles',
    domain: 'Probabilités et statistiques',
    intro: r`Deux services ont la même durée moyenne de séjour : 5 jours. Dans le premier, presque tous les patients restent 4 à 6 jours. Dans le second, certains sortent le lendemain, d'autres restent trois semaines. La moyenne ne dit pas tout.

**La question du chapitre :** comment résumer une longue liste de mesures avec quelques nombres, sans la trahir ? Il en faut au moins deux : un pour le **centre**, un pour la **dispersion**.`,
    prerequis: [{ id: 'sante-03', pour: 'proportions et pourcentages' }, { pour: 'ranger des nombres, calculer un carré et une racine carrée' }],
    objectives: [
      'Calculer une moyenne, une variance et un écart type.',
      'Déterminer la médiane et les quartiles d\'une série.',
      'Prévoir l\'effet d\'un changement d\'unité.',
      'Lire un diagramme en boîte et comparer deux séries.'
    ],
    keyPoints: [
      {
        title: '1. La moyenne, et la moyenne pondérée',
        content: r`:::definition
Une série contient $N$ valeurs. La valeur $x_i$ apparaît $n_i$ fois : $n_i$ est son **effectif**. La **moyenne** est
$$\bar{x} = \frac{n_1x_1 + n_2x_2 + \dots + n_kx_k}{N}.$$
:::

:::exemple
$10$ patients pèsent en moyenne $70$ kg, et $15$ autres $80$ kg. La moyenne des $25$ patients est
$$\frac{10 \times 70 + 15 \times 80}{25} = \frac{1\,900}{25} = 76,$$
soit $76$ kg.
:::

:::attention
La moyenne de deux moyennes, $\dfrac{70 + 80}{2} = 75$, est fausse ici : les deux groupes n'ont pas le même effectif.
:::

:::remarque Données regroupées en classes
Si l'on sait seulement que $12$ durées sont entre $2$ et $4$ jours, on fait comme si elles valaient toutes $3$, le **centre** de la classe. La moyenne obtenue est approchée.
:::

:::question Dans une série de revenus, un seul très grand revenu s'ajoute. Que devient la moyenne ?
Elle augmente, parfois beaucoup. La moyenne est sensible aux valeurs extrêmes. La médiane, vue plus loin, ne l'est presque pas.
:::`
      },
      {
        title: '2. Variance et écart type',
        content: r`:::idee
Pour mesurer la dispersion, on regarde de combien chaque valeur s'écarte de la moyenne. La somme des écarts est toujours nulle : les écarts positifs et négatifs se compensent. On les élève donc au carré.
:::

:::definition
La **variance** est la moyenne des carrés des écarts :
$$V = \frac{1}{N}\sum n_i(x_i - \bar{x})^{2}.$$
L'**écart type** est $\sigma = \sqrt{V}$. Il est dans la même unité que les données.
:::

:::exemple Trois mesures : 2, 4 et 9
• Moyenne : $\dfrac{2 + 4 + 9}{3} = 5$.
• Carrés des écarts : $(-3)^{2} = 9$, $(-1)^{2} = 1$, $4^{2} = 16$.
• Variance : $\dfrac{9 + 1 + 16}{3} = \dfrac{26}{3} \approx 8{,}67$. Écart type : $\sigma \approx 2{,}94$.
:::

:::propriete Formule de König
« Moyenne des carrés, moins carré de la moyenne » :
$$V = \frac{1}{N}\sum n_ix_i^{2} - \bar{x}^{2}.$$
:::

:::exemple Le même calcul, plus vite
$\dfrac{4 + 16 + 81}{3} - 5^{2} = \dfrac{101}{3} - 25 = \dfrac{26}{3}$. On retrouve la variance.
:::

:::question Un élève trouve une variance de $-3$. Que peut-on dire ?
Il s'est trompé : une variance est une moyenne de carrés, elle est toujours positive ou nulle. Il a sans doute inversé les deux termes de la formule de König.
:::`
      },
      {
        title: '3. Médiane et quartiles',
        content: r`Ces nombres se lisent sur la série **rangée dans l'ordre croissant**. Seule la place des valeurs compte.

:::definition Médiane
• Si $N$ est impair, c'est la valeur centrale.
• Si $N$ est pair, c'est la moyenne des deux valeurs centrales.
:::

:::definition Quartiles
• $Q_1$ est la plus petite valeur de la série telle qu'au moins $25$ % des valeurs soient inférieures ou égales à $Q_1$. Son rang est le premier entier supérieur ou égal à $\dfrac{N}{4}$.
• $Q_3$ : même définition avec $75$ %. Son rang est le premier entier supérieur ou égal à $\dfrac{3N}{4}$.
• L'**écart interquartile** est $Q_3 - Q_1$.
:::

:::exemple
Série rangée : $4$ ; $5$ ; $7$ ; $8$ ; $10$ ; $12$ ; $13$ ; $15$. Ici $N = 8$.
• Médiane : moyenne des 4e et 5e valeurs, $\dfrac{8 + 10}{2} = 9$.
• $\dfrac{8}{4} = 2$ : $Q_1$ est la 2e valeur, $5$.
• $\dfrac{3 \times 8}{4} = 6$ : $Q_3$ est la 6e valeur, $12$.
• Écart interquartile : $12 - 5 = 7$.
:::

:::question Pour $N = 10$, quels sont les rangs de $Q_1$ et de $Q_3$ ?
$\dfrac{10}{4} = 2{,}5$ : on prend le 3e rang. $\dfrac{30}{4} = 7{,}5$ : on prend le 8e rang. On arrondit toujours au rang **supérieur**.
:::`
      },
      {
        title: '4. Le diagramme en boîte',
        content: r`Il résume une série avec cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum. Voici celui de la série précédente.

<svg class="geo-svg-figure" viewBox="0 0 440 156" width="440" height="156" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en boîte au-dessus d'un axe gradué de 4 à 16. Le minimum est 4, la boîte va de Q1 égal 5 à Q3 égal 12, le trait de la médiane est à 9 et le maximum est 15." xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="128" x2="432" y2="128" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="60" y1="128" x2="60" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="60" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="120" y1="128" x2="120" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="120" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="180" y1="128" x2="180" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="180" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="240" y1="128" x2="240" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="240" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="300" y1="128" x2="300" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="300" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><line x1="360" y1="128" x2="360" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="360" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">14</text><line x1="420" y1="128" x2="420" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="420" y="149" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">16</text><line x1="60" y1="80" x2="90" y2="80" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="300" y1="80" x2="390" y2="80" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="60" y1="68" x2="60" y2="92" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="390" y1="68" x2="390" y2="92" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><rect x="90" y="58" width="210" height="44" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="210" y1="58" x2="210" y2="102" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><text x="54" y="50" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">min 4</text><text x="100" y="34" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Q₁ = 5</text><text x="210" y="50" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">médiane 9</text><text x="300" y="50" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Q₃ = 12</text><text x="390" y="50" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">max 15</text><line x1="90" y1="38" x2="90" y2="57" stroke="var(--fig-bleu, #2563eb)" stroke-width="1" stroke-dasharray="3 3"/></svg>

:::propriete Lecture
• La boîte, de $Q_1$ à $Q_3$, contient au moins la moitié centrale des valeurs.
• Chaque moustache, et chaque partie de la boîte, représente **environ un quart** des valeurs.
• Une partie longue ne contient pas plus de valeurs : elles y sont plus **étalées**.
:::

:::exemple Comparer deux groupes
Le groupe A a une médiane de $9$ et un écart interquartile de $7$. Le groupe B a une médiane de $9$ et un écart interquartile de $3$. Les deux groupes sont centrés au même endroit, mais B est plus homogène.
:::

:::question La médiane d'une série de durées est 9 jours. Quelle proportion de patients est restée 9 jours ou moins ?
Au moins la moitié. La médiane ne dit rien de plus sur la valeur des durées : elle pourrait être la même avec un maximum de $15$ ou de $60$ jours.
:::`
      },
      {
        title: '5. Données en classes : la courbe des fréquences cumulées',
        content: r`Quand les données sont regroupées en classes, la valeur centrale n'est plus connue. On utilise les fréquences **cumulées** croissantes, c'est-à-dire la part des valeurs situées avant chaque borne.

:::exemple Durées de séjour de 50 patients (en jours)
| Classe | Effectif | Effectif cumulé |
|:---:|:---:|:---:|
| $[0 ; 2[$ | $10$ | $10$ |
| $[2 ; 4[$ | $20$ | $30$ |
| $[4 ; 6[$ | $12$ | $42$ |
| $[6 ; 10[$ | $8$ | $50$ |

La moitié de $50$ est $25$. Le cumul passe de $10$ à $30$ dans la classe $[2 ; 4[$ : c'est la **classe médiane**.
:::

:::methode Estimer la médiane dans la classe
On suppose les valeurs réparties régulièrement dans la classe. Il faut $25 - 10 = 15$ valeurs parmi les $20$ de la classe, soit $\dfrac{15}{20}$ de sa largeur :
$$\text{Me} \approx 2 + \frac{15}{20} \times 2 = 3{,}5 \text{ jours}.$$
:::

Sur la courbe des fréquences cumulées, tracée en reliant les points par des segments, on lit cette médiane en partant de $50$ % sur l'axe vertical.`
      },
      {
        title: '6. L\'effet d\'un changement d\'unité',
        content: r`:::propriete
Si chaque valeur $x_i$ est remplacée par $y_i = ax_i + b$ :
• la moyenne devient $a\bar{x} + b$, et la médiane aussi (elle devient $a\,\text{Me} + b$) ;
• l'écart type devient $|a|\,\sigma$ ;
• la variance devient $a^{2}V$.
:::

:::idee
Ajouter $b$ décale toutes les valeurs ensemble : elles ne sont ni plus proches, ni plus éloignées. La dispersion ne change donc pas.
:::

:::exemple Des degrés Celsius aux degrés Fahrenheit
La conversion est $y = 1{,}8x + 32$. Une température moyenne de $37$ °C, d'écart type $0{,}4$ °C, devient :
• moyenne : $1{,}8 \times 37 + 32 = 98{,}6$ °F ;
• écart type : $1{,}8 \times 0{,}4 = 0{,}72$ °F.
:::

:::question Une balance affiche 0,5 kg de trop. Que faut-il corriger ?
La moyenne : il faut lui retirer $0{,}5$ kg. L'écart type est déjà juste, car un décalage constant ne change pas la dispersion.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un écart type avec un tableau d\'effectifs',
        example: r`Tensions systoliques de $20$ patients, en mmHg : $110$ (effectif $3$), $120$ (effectif $5$), $130$ (effectif $8$), $140$ (effectif $4$).`,
        steps: [
          r`**Calculer la moyenne.** $330 + 600 + 1\,040 + 560 = 2\,530$, donc $\bar{x} = \dfrac{2\,530}{20} = 126{,}5$.`,
          r`**Calculer la moyenne des carrés.** $3 \times 12\,100 + 5 \times 14\,400 + 8 \times 16\,900 + 4 \times 19\,600 = 321\,900$. On divise par $20$ : $16\,095$.`,
          r`**Appliquer la formule de König.** $V = 16\,095 - 126{,}5^{2} = 16\,095 - 16\,002{,}25 = 92{,}75$.`,
          r`**Conclure.** $\sigma = \sqrt{92{,}75} \approx 9{,}6$ mmHg. C'est plausible : la plupart des valeurs sont à moins de $20$ de la moyenne.`
        ]
      },
      {
        title: 'Méthode : Déterminer médiane et quartiles',
        example: r`Durées de séjour, en jours : $7$ ; $3$ ; $12$ ; $5$ ; $9$ ; $4$ ; $8$.`,
        steps: [
          r`**Ranger.** $3$ ; $4$ ; $5$ ; $7$ ; $8$ ; $9$ ; $12$. On compte $N = 7$ valeurs.`,
          r`**Trouver la médiane.** $N$ est impair : la 4e valeur est au centre, donc $\text{Me} = 7$.`,
          r`**Trouver les quartiles.** $\dfrac{7}{4} = 1{,}75$ : $Q_1$ est la 2e valeur, $4$. $\dfrac{21}{4} = 5{,}25$ : $Q_3$ est la 6e valeur, $9$.`,
          r`**Conclure.** L'écart interquartile est $9 - 4 = 5$ jours. Contrôle : on a bien $Q_1 \leq \text{Me} \leq Q_3$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux séries',
        example: r`Glycémies à jeun, en g/L. Groupe A : moyenne $0{,}98$ et écart type $0{,}05$. Groupe B : moyenne $0{,}98$ et écart type $0{,}21$.`,
        steps: [
          r`**Comparer les centres.** Les moyennes sont égales : en moyenne, les deux groupes ont la même glycémie.`,
          r`**Comparer les dispersions.** $0{,}21$ est environ quatre fois plus grand que $0{,}05$ : le groupe B est beaucoup plus dispersé.`,
          r`**Conclure dans le contexte.** Dans le groupe B, certains patients peuvent être en hypoglycémie et d'autres en hyperglycémie, malgré une moyenne normale.`
        ]
      }
    ],
    traps: [
      r`Chercher la médiane sans avoir rangé la série.`,
      r`Faire la moyenne de deux moyennes sans tenir compte des effectifs.`,
      r`Oublier la racine carrée : la variance n'est pas l'écart type.`,
      r`Ajouter le décalage $b$ à l'écart type lors d'un changement d'unité.`,
      r`Croire que la partie la plus longue d'une boîte contient le plus de valeurs.`,
      r`Croire que la moitié des valeurs est toujours au-dessus de la moyenne : c'est vrai de la médiane, pas de la moyenne.`
    ],
    recap: [
      r`Moyenne : $\bar{x} = \dfrac{1}{N}\sum n_ix_i$. On pondère par les effectifs.`,
      r`Variance : $V = \dfrac{1}{N}\sum n_ix_i^{2} - \bar{x}^{2}$. Écart type : $\sigma = \sqrt{V}$.`,
      r`Médiane et quartiles : on range d'abord. Rang de $Q_1$ : premier entier $\geq \dfrac{N}{4}$.`,
      r`Boîte : minimum, $Q_1$, médiane, $Q_3$, maximum.`,
      r`$y = ax + b$ : la moyenne devient $a\bar{x} + b$, l'écart type devient $|a|\,\sigma$.`,
      r`La médiane résiste aux valeurs extrêmes, la moyenne non.`
    ],
    flashcards: [
      { q: 'Formule de König pour la variance ?', a: r`$V = \overline{x^{2}} - \bar{x}^{2}$ : moyenne des carrés, moins carré de la moyenne.` },
      { q: 'Écart interquartile ?', a: r`$Q_3 - Q_1$.` },
      { q: r`Effet de $y = ax + b$ sur l'écart type ?`, a: r`Il devient $|a|\,\sigma$ : le décalage $b$ ne compte pas.` },
      { q: 'Que représente la longueur de la boîte d\'un diagramme en boîte ?', a: r`L'écart interquartile $Q_3 - Q_1$. La boîte contient au moins la moitié centrale des valeurs.` },
      { q: 'Médiane d\'une série de 20 valeurs rangées ?', a: r`La moyenne des 10e et 11e valeurs.` },
      { q: 'Quel indicateur de centre résiste à une valeur extrême ?', a: r`La médiane.` }
    ]
  };
})();
