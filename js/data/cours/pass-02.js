/**
 * Cours pass-02 : dénombrement, probabilités conditionnelles, Bayes. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-02'] = {
    title: 'PA-02 : Probabilités : dénombrement, indépendance et probabilités conditionnelles',
    domain: 'Probabilités',
    intro: r`Presque tous les patients atteints d'une méningite ont de la fièvre. Un patient a de la fièvre : a-t-il presque sûrement une méningite ? Non, bien sûr. Les deux phrases ne parlent pas des mêmes patients.

**La question du chapitre :** comment passer de « la probabilité du signe sachant la maladie » à « la probabilité de la maladie sachant le signe » ? C'est le rôle de la formule de Bayes, au cœur du raisonnement médical.`,
    prerequis: [{ id: 'sante-08', pour: 'probabilités conditionnelles, arbres' }, { pour: 'multiplier et simplifier des fractions' }],
    objectives: [
      'Dénombrer avec des arrangements et des combinaisons.',
      'Calculer la probabilité d\'une réunion et d\'un événement contraire.',
      'Utiliser la formule des probabilités totales et la formule de Bayes.',
      'Distinguer événements indépendants et événements incompatibles.'
    ],
    keyPoints: [
      {
        title: '1. Dénombrer : l\'ordre compte-t-il ?',
        content: r`:::idee Principe multiplicatif
S'il y a $3$ choix pour une première étape, puis $4$ choix pour la seconde, il y a $3 \times 4 = 12$ façons de faire les deux.
:::

:::definition
On choisit $k$ éléments parmi $n$. On note $n! = n \times (n-1) \times \dots \times 1$, avec $0! = 1$.
• **Ordre important, sans répétition** (arrangements) : $A_n^{k} = \dfrac{n!}{(n-k)!}$.
• **Ordre sans importance, sans répétition** (combinaisons) : $\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$.
• **Ordre important, avec répétition** : $n^{k}$.
• **Ranger tous les éléments** (permutations) : $n!$.
:::

:::exemple Trois personnes parmi dix soignants
• Attribuer trois postes différents (garde, astreinte, consultation) : $A_{10}^{3} = 10 \times 9 \times 8 = 720$.
• Former une équipe de trois : $\dbinom{10}{3} = \dfrac{720}{3 \times 2 \times 1} = 120$.
:::

Une équipe de trois peut être rangée de $3! = 6$ façons. C'est pourquoi on divise $720$ par $6$.

:::question Un code génétique lit 3 bases parmi 4 possibles (A, C, G, U), avec répétition. Combien y a-t-il de codons ?
L'ordre compte et la répétition est permise : $4^{3} = 64$ codons.
:::`
      },
      {
        title: '2. Contraire, réunion, « au moins un »',
        content: r`:::propriete
Pour deux événements $A$ et $B$ :
• contraire : $P(\bar{A}) = 1 - P(A)$ ;
• réunion : $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
:::

On retranche l'intersection, car les cas communs ont été comptés deux fois.

:::exemple
Dans un service, $30$ % des patients sont hypertendus, $20$ % diabétiques et $12$ % sont les deux. La probabilité d'avoir au moins l'une des deux maladies est $0{,}30 + 0{,}20 - 0{,}12 = 0{,}38$.
:::

:::exemple Au moins un
Trois patients ont chacun un risque $0{,}1$ de complication, indépendamment. La probabilité d'au moins une complication est $1 - 0{,}9^{3} = 1 - 0{,}729 = 0{,}271$.
:::

:::question Pourquoi pas $3 \times 0{,}1 = 0{,}3$ dans cet exemple ?
On compterait plusieurs fois les cas où deux ou trois patients ont une complication. Avec $11$ patients, on trouverait même $1{,}1$ : impossible pour une probabilité.
:::`
      },
      {
        title: '3. Probabilité conditionnelle : changer de population',
        content: r`:::definition
Si $P(B) > 0$, la probabilité de $A$ **sachant** $B$ est
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
On en déduit $P(A \cap B) = P(B) \times P(A \mid B)$.
:::

:::remarque Deux notations
$P(A \mid B)$ s'écrit $P_B(A)$ au lycée. C'est le même nombre.
:::

:::exemple Lire un tableau
| | Fumeur | Non | Total |
|:---|:---:|:---:|:---:|
| Toux | $60$ | $40$ | $100$ |
| Pas de toux | $90$ | $310$ | $400$ |
| Total | $150$ | $350$ | $500$ |

• $P(\text{toux} \mid \text{fumeur}) = \dfrac{60}{150} = 0{,}40$ : on ne regarde que les fumeurs.
• $P(\text{fumeur} \mid \text{toux}) = \dfrac{60}{100} = 0{,}60$ : on ne regarde que ceux qui toussent.
:::

:::attention
Le numérateur est le même. C'est le **dénominateur** qui change, donc la population étudiée. En général, $P(A \mid B) \neq P(B \mid A)$.
:::`
      },
      {
        title: '4. Probabilités totales et formule de Bayes',
        content: r`Dans un service, $60$ % des patients ont plus de $70$ ans (événement $V$). Parmi eux, $10$ % chutent (événement $C$), contre $2$ % des autres.

<svg class="geo-svg-figure" viewBox="0 0 440 200" width="440" height="200" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre pondéré. V, plus de 70 ans, a pour probabilité 0,6 ; son contraire 0,4. Sachant V, la chute C a pour probabilité 0,10 ; sachant le contraire de V, 0,02. Les deux chemins vers C valent 0,060 et 0,008, soit un total de 0,068." xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="105" x2="110" y2="55" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="59" y="71" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0,6</text><line x1="16" y1="105" x2="110" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><text x="59" y="148" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0,4</text><text x="128" y="60" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">V</text><text x="128" y="160" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">V̄</text><line x1="146" y1="50" x2="240" y2="27" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="189" y="29.5" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0,10</text><line x1="146" y1="58" x2="240" y2="82" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><text x="189" y="88" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0,90</text><line x1="146" y1="150" x2="240" y2="127" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="189" y="129.5" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0,02</text><line x1="146" y1="158" x2="240" y2="182" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><text x="189" y="188" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0,98</text><text x="256" y="32" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">C</text><text x="256" y="88" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">C̄</text><text x="256" y="132" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">C</text><text x="256" y="188" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">C̄</text><text x="280" y="32" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">0,6 × 0,10 = 0,060</text><text x="280" y="132" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">0,4 × 0,02 = 0,008</text><text x="345" y="83" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">P(C) = 0,068</text></svg>

:::theoreme Probabilités totales
Si $B_1, \dots, B_k$ forment une partition de l'univers (un seul se réalise à chaque fois) :
$$P(A) = \sum_{i=1}^{k} P(B_i)\,P(A \mid B_i).$$
:::

:::exemple La probabilité d'une chute
On additionne les chemins qui mènent à $C$ : $P(C) = 0{,}6 \times 0{,}1 + 0{,}4 \times 0{,}02 = 0{,}06 + 0{,}008 = 0{,}068$.
:::

:::theoreme Formule de Bayes
$$P(B \mid A) = \frac{P(B)\,P(A \mid B)}{P(A)}.$$
Le dénominateur se calcule avec les probabilités totales.
:::

:::demonstration
1. $P(A \cap B)$ se calcule de deux façons : $P(A)\,P(B \mid A)$ et $P(B)\,P(A \mid B)$.
2. Les deux sont égales. On divise par $P(A)$, supposée non nulle.
:::

:::exemple Un patient a chuté
$P(V \mid C) = \dfrac{0{,}06}{0{,}068} \approx 0{,}88$. Environ $88$ % des patients qui chutent ont plus de $70$ ans, alors que seulement $10$ % des plus de $70$ ans chutent.
:::

:::question Que faut-il connaître pour « inverser » une probabilité conditionnelle ?
La fréquence de départ $P(B)$. Sans la fréquence de la maladie, on ne peut pas passer de $P(\text{signe} \mid \text{maladie})$ à $P(\text{maladie} \mid \text{signe})$.
:::`
      },
      {
        title: '5. Indépendants ou incompatibles ?',
        content: r`:::definition
• $A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A)\,P(B)$. Quand $P(B) > 0$, cela revient à $P(A \mid B) = P(A)$ : savoir que $B$ est réalisé ne change rien.
• $A$ et $B$ sont **incompatibles** s'ils ne peuvent pas se produire ensemble : $A \cap B = \varnothing$.
:::

:::exemple Tester l'indépendance
$P(A) = 0{,}4$, $P(B) = 0{,}3$ et $P(A \cap B) = 0{,}12$. Comme $0{,}4 \times 0{,}3 = 0{,}12$, $A$ et $B$ sont indépendants. Avec les fumeurs de la partie 3 : $P(\text{toux} \mid \text{fumeur}) = 0{,}40$, alors que $P(\text{toux}) = 0{,}20$. Tabac et toux ne sont pas indépendants.
:::

:::propriete
Deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants.
:::

:::demonstration
S'ils sont incompatibles, $P(A \cap B) = 0$. Or $P(A)\,P(B) > 0$. Les deux nombres sont différents.
:::

:::question « Être du groupe A » et « être du groupe O » : indépendants ou incompatibles ?
Incompatibles, car on a un seul groupe sanguin. Ils ne sont donc pas indépendants : savoir qu'une personne est du groupe A rend le groupe O impossible.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Utiliser la formule de Bayes avec un arbre',
        example: r`$60$ % des patients ont plus de $70$ ans ; $10$ % d'entre eux chutent, contre $2$ % des autres. Un patient a chuté. Quelle est la probabilité qu'il ait plus de $70$ ans ?`,
        steps: [
          r`**Traduire l'énoncé.** $P(V) = 0{,}6$, $P(C \mid V) = 0{,}1$ et $P(C \mid \bar{V}) = 0{,}02$. On cherche $P(V \mid C)$.`,
          r`**Additionner les chemins vers $C$.** $P(C) = 0{,}6 \times 0{,}1 + 0{,}4 \times 0{,}02 = 0{,}068$.`,
          r`**Diviser le bon chemin par le total.** $P(V \mid C) = \dfrac{0{,}06}{0{,}068} \approx 0{,}88$.`,
          r`**Contrôler avec $1\,000$ patients.** $600$ âgés, dont $60$ chutes ; $400$ autres, dont $8$ chutes. On a bien $\dfrac{60}{68} \approx 0{,}88$.`
        ]
      },
      {
        title: 'Méthode : Dénombrer un tirage avec contrainte',
        example: r`On tire au sort un comité de $3$ personnes parmi $5$ médecins et $4$ infirmiers. Quelle est la probabilité d'avoir exactement $1$ médecin ?`,
        steps: [
          r`**Se demander si l'ordre compte.** Un comité est un groupe : l'ordre ne compte pas. On utilise des combinaisons.`,
          r`**Compter les cas favorables.** $1$ médecin parmi $5$ et $2$ infirmiers parmi $4$ : $\dbinom{5}{1} \times \dbinom{4}{2} = 5 \times 6 = 30$.`,
          r`**Compter tous les cas.** $\dbinom{9}{3} = \dfrac{9 \times 8 \times 7}{6} = 84$.`,
          r`**Conclure.** La probabilité est $\dfrac{30}{84} = \dfrac{5}{14} \approx 0{,}36$. Contrôle : $1 + 2 = 3$ personnes choisies.`
        ]
      },
      {
        title: 'Méthode : Vérifier si deux événements sont indépendants',
        example: r`Sur $200$ patients, $80$ prennent un traitement, $50$ ont des vertiges et $30$ sont dans les deux cas. Traitement et vertiges sont-ils indépendants ?`,
        steps: [
          r`**Calculer les probabilités.** $P(T) = \dfrac{80}{200} = 0{,}4$, $P(W) = \dfrac{50}{200} = 0{,}25$ et $P(T \cap W) = \dfrac{30}{200} = 0{,}15$.`,
          r`**Calculer le produit.** $P(T) \times P(W) = 0{,}4 \times 0{,}25 = 0{,}10$.`,
          r`**Comparer.** $0{,}15 \neq 0{,}10$ : dans ce groupe, les deux événements ne sont pas indépendants.`,
          r`**Interpréter avec prudence.** Les vertiges y sont plus fréquents sous traitement ($\dfrac{30}{80}$ contre $\dfrac{20}{120}$). Un test (PA-07) dira si l'écart peut venir du hasard.`
        ]
      }
    ],
    traps: [
      r`Confondre $P(A \mid B)$ et $P(B \mid A)$ : « $90$ % des malades ont le signe » ne dit pas que $90$ % de ceux qui ont le signe sont malades.`,
      r`Additionner deux probabilités sans retrancher l'intersection.`,
      r`Utiliser des arrangements quand l'ordre ne compte pas, ou l'inverse.`,
      r`Croire qu'« incompatibles » et « indépendants » veulent dire la même chose.`,
      r`Calculer « au moins un » en additionnant les probabilités : on passe par le contraire, « aucun ».`,
      r`Multiplier $P(A)\,P(B)$ sans avoir justifié l'indépendance.`
    ],
    recap: [
      r`Ordre important : $A_n^{k} = \dfrac{n!}{(n-k)!}$. Ordre sans importance : $\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$.`,
      r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      r`$P(\text{au moins un}) = 1 - P(\text{aucun})$.`,
      r`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$, aussi noté $P_B(A)$.`,
      r`Probabilités totales : on additionne les chemins qui mènent à $A$.`,
      r`Bayes : $P(B \mid A) = \dfrac{P(B)\,P(A \mid B)}{P(A)}$.`,
      r`Indépendants : $P(A \cap B) = P(A)\,P(B)$. Incompatibles : $A \cap B = \varnothing$.`
    ],
    flashcards: [
      { q: r`Formule de $\dbinom{n}{k}$ ?`, a: r`$\dfrac{n!}{k!\,(n - k)!}$.` },
      { q: r`Définition de l'indépendance de $A$ et $B$ ?`, a: r`$P(A \cap B) = P(A)\,P(B)$.` },
      { q: r`Formule de Bayes pour $P(B \mid A)$ ?`, a: r`$\dfrac{P(B)\,P(A \mid B)}{P(A)}$, avec $P(A) = P(B)P(A \mid B) + P(\bar{B})P(A \mid \bar{B})$.` },
      { q: r`Valeur de $A_n^{k}$ ?`, a: r`$\dfrac{n!}{(n - k)!}$ : listes ordonnées sans répétition.` },
      { q: r`Que vaut $P(A \cup B)$ ?`, a: r`$P(A) + P(B) - P(A \cap B)$.` },
      { q: 'Deux événements incompatibles, de probabilités non nulles, peuvent-ils être indépendants ?', a: r`Non : $P(A \cap B) = 0$ alors que $P(A)\,P(B) > 0$.` }
    ]
  };
})();
