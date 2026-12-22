/**
 * Cours sante-08 : probabilités conditionnelles et tests de dépistage. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-08'] = {
    title: 'Probabilités conditionnelles et tests de dépistage',
    domain: 'Probabilités et statistiques',
    intro: r`Un test de dépistage repère 99 % des malades, et il est positif. Le patient est-il malade à 99 % ? Non, et parfois de très loin.

**La question du chapitre :** que vaut une information (« le test est positif ») quand on connaît la fréquence de la maladie et les qualités du test ? C'est un classique des épreuves de santé, et un raisonnement utile tous les jours en médecine.`,
    prerequis: [{ pour: 'calculer avec des pourcentages et des fractions' }, { pour: 'événement, contraire, intersection et réunion' }],
    objectives: [
      'Construire et exploiter un arbre pondéré.',
      'Appliquer la formule des probabilités totales.',
      'Calculer la probabilité d\'être malade sachant que le test est positif.',
      'Reconnaître deux événements indépendants.'
    ],
    keyPoints: [
      {
        title: '1. Probabilité conditionnelle',
        content: r`:::idee
Quand on sait que $A$ est réalisé, on ne regarde plus que les cas où $A$ se produit. La probabilité de $B$ peut alors changer.
:::

:::definition
Si $P(A) \neq 0$, la probabilité de $B$ **sachant** $A$ est
$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$
:::

:::exemple
Sur $200$ patients, $80$ fument, et $20$ de ces fumeurs toussent. Parmi les fumeurs, la probabilité de tousser est
$$P_F(T) = \frac{20}{80} = 0{,}25.$$
On divise par $80$, le nombre de fumeurs, et non par $200$.
:::

:::propriete Probabilité d'une intersection
$P(A \cap B) = P(A) \times P_A(B)$.
:::`
      },
      {
        title: '2. Arbre pondéré et probabilités totales',
        content: r`Un arbre range les informations dans l'ordre : d'abord l'état du patient, puis le résultat du test. On note $M$ : « la personne est malade » et $T$ : « le test est positif ».

<svg class="geo-svg-figure" viewBox="0 0 440 230" width="440" height="230" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre pondéré. Première étape : M avec la probabilité 0,1 et son contraire avec 0,9. Depuis M : T avec 0,9 et son contraire avec 0,1. Depuis le contraire de M : T avec 0,05 et son contraire avec 0,95." xmlns="http://www.w3.org/2000/svg"><g stroke="var(--text-muted, #64748b)" stroke-width="1.8"><line x1="20" y1="115" x2="150" y2="60"/><line x1="20" y1="115" x2="150" y2="170"/><line x1="185" y1="58" x2="320" y2="30"/><line x1="185" y1="62" x2="320" y2="88"/><line x1="185" y1="168" x2="320" y2="142"/><line x1="185" y1="172" x2="320" y2="200"/></g><g font-family="system-ui, sans-serif" font-size="17" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle"><text x="167" y="66">M</text><text x="167" y="176">M</text><text x="337" y="36">T</text><text x="337" y="94">T</text><text x="337" y="148">T</text><text x="337" y="206">T</text></g><g stroke="var(--text-main, #0f172a)" stroke-width="1.6"><line x1="159" y1="160" x2="175" y2="160"/><line x1="331" y1="78" x2="343" y2="78"/><line x1="331" y1="190" x2="343" y2="190"/></g><g font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle"><text x="76" y="78">0,1</text><text x="76" y="162">0,9</text><text x="248" y="34">0,9</text><text x="248" y="92">0,1</text><text x="248" y="142">0,05</text><text x="248" y="204">0,95</text></g></svg>

:::propriete Lire un arbre
• La somme des probabilités des branches issues d'un même nœud vaut $1$.
• La probabilité d'un chemin est le **produit** des probabilités de ses branches.
• La probabilité d'un événement est la **somme** des probabilités des chemins qui y mènent.
:::

La dernière règle s'écrit avec une formule.

:::theoreme Formule des probabilités totales
$$P(T) = P(M) \times P_M(T) + P(\overline{M}) \times P_{\overline{M}}(T).$$
:::

:::exemple Avec l'arbre ci-dessus
$P(T) = 0{,}1 \times 0{,}9 + 0{,}9 \times 0{,}05 = 0{,}09 + 0{,}045 = 0{,}135$.
:::

:::question Dans cet arbre, où lit-on $P_M(T)$ ? Et $P(M \cap T)$ ?
$P_M(T) = 0{,}9$ est écrit **sur la branche** qui va de $M$ à $T$. $P(M \cap T) = 0{,}1 \times 0{,}9 = 0{,}09$ s'obtient en multipliant **le long du chemin**.
:::`
      },
      {
        title: '3. Qualités d\'un test de dépistage',
        content: r`| Nom | Notation | Question à laquelle il répond |
|:---|:---:|:---|
| **Prévalence** | $P(M)$ | Quelle part de la population est malade ? |
| **Sensibilité** | $P_M(T)$ | Le test est-il positif chez les malades ? |
| **Spécificité** | $P_{\overline{M}}(\overline{T})$ | Le test est-il négatif chez les non-malades ? |
| **Valeur prédictive positive (VPP)** | $P_T(M)$ | Une personne positive est-elle malade ? |
| **Valeur prédictive négative (VPN)** | $P_{\overline{T}}(\overline{M})$ | Une personne négative est-elle saine ? |

La sensibilité et la spécificité décrivent **le test**. Les valeurs prédictives répondent à la question **du patient** : elles dépendent aussi de la prévalence.

:::attention
$P_M(T)$ et $P_T(M)$ sont deux nombres différents. Le premier part d'une personne malade, le second d'un test positif.
:::`
      },
      {
        title: '4. Remonter du résultat à la maladie',
        content: r`:::propriete Valeur prédictive positive
$$P_T(M) = \frac{P(M \cap T)}{P(T)}.$$
Le numérateur est la probabilité du chemin « malade et positif ». Le dénominateur se calcule avec la formule des probabilités totales.
:::

:::exemple Raisonner sur 10 000 personnes
Prévalence $1$ %, sensibilité $99$ %, spécificité $95$ %.

| | Malades | Non-malades | Total |
|:---|:---:|:---:|:---:|
| Test positif | $99$ | $495$ | $594$ |
| Test négatif | $1$ | $9\,405$ | $9\,406$ |
| Total | $100$ | $9\,900$ | $10\,000$ |

Parmi les $594$ positifs, seulement $99$ sont malades : $P_T(M) = \dfrac{99}{594} = \dfrac{1}{6} \approx 0{,}17$.
:::

:::idee Pourquoi si peu ?
Les non-malades sont $99$ fois plus nombreux que les malades. Même si le test se trompe rarement sur eux, cela produit beaucoup de faux positifs. **Avec le même test, plus la maladie est rare, plus la VPP est faible.**
:::

:::question Le même test est utilisé dans un service où 50 % des patients sont malades. La VPP change-t-elle ?
Oui. Sur $10\,000$ patients : $5\,000 \times 0{,}99 = 4\,950$ vrais positifs et $5\,000 \times 0{,}05 = 250$ faux positifs. La VPP vaut $\dfrac{4\,950}{5\,200} \approx 0{,}95$, avec exactement le même test.
:::

:::remarque Formule de Bayes
En remplaçant $P(T)$ par la formule des probabilités totales, on obtient la **formule de Bayes**. Inutile de l'apprendre par cœur : l'arbre la redonne.
:::`
      },
      {
        title: '5. Événements indépendants',
        content: r`:::definition
$A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A) \times P(B)$.
:::

Si $P(A) \neq 0$, cela revient à dire que $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$.

:::exemple
$P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}2$. Comme $0{,}5 \times 0{,}4 = 0{,}2$, les événements sont indépendants.
:::

:::attention Indépendants n'est pas incompatibles
**Incompatibles** signifie que $A$ et $B$ ne peuvent pas se produire ensemble : $A \cap B = \varnothing$. Deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants : si l'un se produit, on est sûr que l'autre ne se produit pas.
:::

:::propriete Réunion d'événements indépendants
$P(A \cup B) = P(A) + P(B) - P(A) \times P(B)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une valeur prédictive positive',
        example: r`Prévalence $1$ %, sensibilité $99$ %, spécificité $95$ %. Quelle est la probabilité d'être malade sachant que le test est positif ?`,
        steps: [
          r`**Traduire les données.** $P(M) = 0{,}01$, $P_M(T) = 0{,}99$ et $P_{\overline{M}}(\overline{T}) = 0{,}95$, donc $P_{\overline{M}}(T) = 1 - 0{,}95 = 0{,}05$.`,
          r`**Chemin des malades positifs.** $P(M \cap T) = 0{,}01 \times 0{,}99 = 0{,}0099$.`,
          r`**Chemin des non-malades positifs.** $P(\overline{M} \cap T) = 0{,}99 \times 0{,}05 = 0{,}0495$.`,
          r`**Probabilités totales.** $P(T) = 0{,}0099 + 0{,}0495 = 0{,}0594$.`,
          r`**Conclure.** $P_T(M) = \dfrac{0{,}0099}{0{,}0594} = \dfrac{1}{6} \approx 0{,}17$ : un positif sur six est malade.`
        ]
      },
      {
        title: 'Méthode : Passer par un tableau d\'effectifs',
        example: r`Prévalence $2$ %, sensibilité $90$ %, spécificité $80$ %. Calculer la VPP et la VPN.`,
        steps: [
          r`**Choisir un effectif commode**, par exemple $1\,000$ personnes : $20$ malades et $980$ non-malades.`,
          r`**Remplir la colonne des malades.** $20 \times 0{,}9 = 18$ positifs et $2$ négatifs.`,
          r`**Remplir la colonne des non-malades.** $980 \times 0{,}8 = 784$ négatifs et $980 - 784 = 196$ positifs.`,
          r`**VPP.** $18 + 196 = 214$ positifs, dont $18$ malades : $\dfrac{18}{214} \approx 0{,}08$.`,
          r`**VPN.** $2 + 784 = 786$ négatifs, dont $784$ non-malades : $\dfrac{784}{786} \approx 0{,}997$. Ici, un test négatif est bien plus informatif qu'un test positif.`
        ]
      },
      {
        title: 'Méthode : Tester l\'indépendance de deux événements',
        example: r`Sur $500$ patients, $200$ prennent un traitement, $100$ ont des vertiges et $60$ sont dans les deux cas. On choisit un patient au hasard. Les événements $A$ : « il prend le traitement » et $V$ : « il a des vertiges » sont-ils indépendants ?`,
        steps: [
          r`**Calculer les probabilités.** $P(A) = \dfrac{200}{500} = 0{,}4$, $P(V) = \dfrac{100}{500} = 0{,}2$ et $P(A \cap V) = \dfrac{60}{500} = 0{,}12$.`,
          r`**Calculer le produit.** $P(A) \times P(V) = 0{,}4 \times 0{,}2 = 0{,}08$.`,
          r`**Comparer.** $0{,}12 \neq 0{,}08$ : les événements ne sont pas indépendants.`,
          r`**Interpréter.** $P_A(V) = \dfrac{60}{200} = 0{,}3$, contre $0{,}2$ dans l'ensemble du groupe. Les vertiges sont plus fréquents avec le traitement, ce qui ne prouve pas à lui seul que le traitement en est la cause.`
        ]
      }
    ],
    traps: [
      r`Confondre la sensibilité $P_M(T)$ et la valeur prédictive positive $P_T(M)$. À chaque calcul, demande-toi de quel groupe tu pars.`,
      r`Mettre la spécificité sur la branche des faux positifs : il faut $1$ moins la spécificité.`,
      r`Oublier le chemin des non-malades dans le calcul de $P(T)$.`,
      r`Écrire $P(A \cap B) = P(A) \times P(B)$ sans savoir que les événements sont indépendants.`,
      r`Donner une VPP sans préciser la prévalence : le même test a des VPP très différentes selon la population.`
    ],
    recap: [
      r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ et $P(A \cap B) = P(A) \times P_A(B)$.`,
      r`Dans un arbre, on multiplie le long d'un chemin et on additionne les chemins.`,
      r`Sensibilité : $P_M(T)$. Spécificité : $P_{\overline{M}}(\overline{T})$. Ce sont des qualités du test.`,
      r`VPP : $P_T(M) = \dfrac{P(M \cap T)}{P(T)}$. Elle dépend de la prévalence.`,
      r`Indépendants : $P(A \cap B) = P(A) \times P(B)$. Incompatibles : $A \cap B = \varnothing$.`
    ],
    flashcards: [
      { q: 'Qu\'est-ce que la sensibilité d\'un test ?', a: r`$P_M(T)$ : la probabilité que le test soit positif chez une personne malade.` },
      { q: 'Qu\'est-ce que la spécificité d\'un test ?', a: r`$P_{\overline{M}}(\overline{T})$ : la probabilité que le test soit négatif chez une personne non malade.` },
      { q: 'Quelle probabilité intéresse un patient dont le test est positif ?', a: r`La valeur prédictive positive, $P_T(M)$.` },
      { q: r`Quelle est la formule de $P_A(B)$ ?`, a: r`$\dfrac{P(A \cap B)}{P(A)}$, pour $P(A) \neq 0$.` },
      { q: 'Que devient la VPP quand la maladie est plus rare, avec le même test ?', a: 'Elle diminue : la part des faux positifs parmi les positifs augmente.' },
      { q: r`Quand $A$ et $B$ sont-ils indépendants ?`, a: r`Quand $P(A \cap B) = P(A) \times P(B)$.` }
    ]
  };
})();
