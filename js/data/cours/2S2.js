/**
 * Cours 2S2 : modèle probabiliste, probabilités conditionnelles, arbres pondérés. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, cercle, T, L } = window.MathsGenerators.atelierFigures;
  const { arbre } = window.MathsGenerators.atelierTableaux;

  // Dix jetons : multiples de 3 et nombres impairs
  const VENN = fig('Diagramme de Venn dans un rectangle nommé Ω. Deux disques A et B se coupent. Dans A seulement : 6. Dans les deux disques : 3 et 9. Dans B seulement : 1, 5 et 7. Hors des deux disques : 2, 4, 8 et 10.',
    rect(0, 0, 310, 176, { w: 1.6 }) + cercle(112, 92, 62, { fond: C.bleu, f: 0.16, c: C.bleu, w: 2 }) + cercle(188, 92, 62, { fond: C.orange, f: 0.16, c: C.orange, w: 2 })
    + T(16, 24, 'Ω', { t: 16, g: 700 }) + T(66, 34, 'A', { t: 16, g: 700, c: C.bleu }) + T(234, 34, 'B', { t: 16, g: 700, c: C.orange })
    + [[82, 97, 6], [150, 78, 3], [150, 116, 9], [212, 70, 1], [226, 98, 5], [208, 126, 7], [22, 92, 2], [30, 154, 4], [286, 92, 8], [282, 154, 10]].map(([x, y, n]) => T(x, y, n, { t: 15 })).join(''));

  // Trois lancers de pièce : huit chemins
  const y3 = (i) => 26 * i, y2 = (i) => 13 + 52 * i, y1 = (i) => 39 + 104 * i;
  const PF = (i) => (i % 2 ? 'F' : 'P');
  const TROIS = fig('Arbre de trois lancers de pièce. Huit chemins, de haut en bas : PPP, PPF, PFP, PFF, FPP, FPF, FFP, FFF. Les chemins PPF, PFP et FPP sont marqués : ils ont exactement deux piles.',
    [0, 1].map((i) => L(0, 91, 52, y1(i), { w: 1.5 }) + T(64, y1(i) + 5, PF(i), { t: 15, g: 700 })).join('')
    + [0, 1, 2, 3].map((i) => L(76, y1(i >> 1), 128, y2(i), { w: 1.5 }) + T(140, y2(i) + 5, PF(i), { t: 15, g: 700 })).join('')
    + [...Array(8).keys()].map((i) => {
      const nom = PF(i >> 2) + PF(i >> 1) + PF(i), deux = nom.split('P').length === 3;
      return L(152, y2(i >> 1), 204, y3(i), { w: 1.5 }) + T(216, y3(i) + 5, PF(i), { t: 15, g: 700 }) + T(272, y3(i) + 5, nom + (deux ? ' ✓' : ''), { t: 14, g: deux ? 700 : 400, c: deux ? C.bleu : C.gris });
    }).join(''));

  // Les 124 tests positifs : 27 malades, 97 non malades
  const POSITIFS = fig('124 points rangés en cinq lignes : ce sont les personnes dont le test est positif. 27 points sont pleins : elles sont malades. 97 points sont vides : elles ne sont pas malades.',
    [...Array(124).keys()].map((k) => cercle(7 + 12.4 * Math.floor(k / 5), 8 + 13 * (k % 5), 4.6, k < 27 ? { fond: C.rouge, f: 1, c: C.rouge, w: 1.2 } : { c: C.bleu, w: 1.4 })).join('')
    + T(0, 92, '● 27 malades', { t: 14, g: 700, c: C.rouge, a: 'start' }) + T(310, 92, '○ 97 non malades', { t: 14, g: 700, c: C.bleu, a: 'end' }));

  const TENNIS = arbre([{ nom: 'S', p: '0,6', suites: [{ nom: 'G', p: '0,75' }, { nom: '!G', p: '0,25' }] }, { nom: '!S', p: '0,4', suites: [{ nom: 'G', p: '0,5' }, { nom: '!G', p: '0,5' }] }]);
  const FILTRE = arbre([{ nom: 'S', p: '0,4', suites: [{ nom: 'B', p: '0,9' }, { nom: '!B', p: '0,1' }] }, { nom: '!S', p: '0,6', suites: [{ nom: 'B', p: '0,05' }, { nom: '!B', p: '0,95' }] }]);

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2S2'] || {};
  window.MATHS_COURSES['2S2'] = {
    title: '2S2 : Probabilités : modèle probabiliste, probabilités conditionnelles et arbres pondérés',
    domain: 'Probabilités et Statistiques',
    intro: r`Un test de dépistage repère $9$ malades sur $10$. Votre test est positif. Avez-vous $9$ chances sur $10$ d'être malade ? Beaucoup de gens répondent oui. Pourtant, la bonne réponse peut être bien plus faible.

**La question du chapitre :** comment calculer une probabilité, et comment change-t-elle quand on reçoit une information ?`,
    prerequis: [
      { id: 'Org4', pour: 'issues, événements, événement contraire' },
      { id: '2N1', pour: 'intersection, réunion et cardinal d\'un ensemble' },
      { id: '2S1', pour: 'tableau croisé, sens du mot « parmi »' }
    ],
    objectives: [
      'Traduire une phrase avec $\\cap$, $\\cup$, $\\overline{A}$ et $P_A(B)$.',
      'Choisir une loi de probabilité et l\'utiliser.',
      'Calculer la probabilité d\'une réunion.',
      'Dénombrer avec un tableau ou un arbre.',
      'Calculer $P_A(B)$ dans un tableau croisé.',
      'Construire un arbre pondéré et calculer la probabilité d\'un chemin.',
      'Distinguer $P_A(B)$ et $P_B(A)$, notamment pour un test.'
    ],
    keyPoints: [
      {
        title: '1. Univers et événements',
        content: r`On tire au hasard un jeton parmi dix, numérotés de $1$ à $10$. L'**univers** $\Omega$ est l'ensemble des issues : $\{1 ; 2 ; \ldots ; 10\}$. Un **événement** est une partie de $\Omega$. Soit $A$ : « multiple de $3$ » et $B$ : « nombre impair ».

` + VENN + r`

:::definition Opérations sur les événements
• $A \cap B$ : $A$ **et** $B$ se réalisent.
• $A \cup B$ : $A$ **ou** $B$ se réalise, ou les deux.
• $\overline{A}$, le **contraire** : $A$ ne se réalise pas.
• $A$ et $B$ sont **incompatibles** si $A \cap B = \emptyset$ : ils ne peuvent pas se réaliser ensemble.
:::

:::exemple
Ici, $A \cap B = \{3 ; 9\}$ et $A \cup B = \{1 ; 3 ; 5 ; 6 ; 7 ; 9\}$.
$\overline{A}$ contient les sept autres jetons : $1$, $2$, $4$, $5$, $7$, $8$ et $10$.
:::

:::question Deux événements incompatibles sont-ils toujours contraires ?
Non. « Tirer $4$ » et « tirer $7$ » sont incompatibles. Mais on peut n'obtenir ni l'un ni l'autre.
:::`
      },
      {
        title: '2. Une loi de probabilité : un modèle que l\'on choisit',
        content: r`:::definition Loi de probabilité
C'est associer à chaque issue un nombre positif ou nul, sa probabilité. La **somme** de ces nombres vaut $1$.
La probabilité d'un événement est la somme des probabilités de ses issues.
:::

Une loi est une **hypothèse** : elle ne se démontre pas. On la choisit de deux façons.

• **Par symétrie** : dé équilibré, tirage au hasard. Toutes les issues ont la même probabilité : c'est l'**équiprobabilité**.
• **D'après des fréquences observées** (voir 2S3). Un gobelet lancé $500$ fois tombe $400$ fois sur le côté : on choisit $0{,}8$ pour cette issue.

Le **modèle** (un dé parfaitement équilibré) n'est pas l'**objet réel** (le dé sur la table). On les compare en observant des fréquences.

:::propriete En cas d'équiprobabilité
$$P(A) = \frac{\text{Card}(A)}{\text{Card}(\Omega)} = \frac{\text{issues favorables}}{\text{issues possibles}}$$
:::

:::propriete Dans tous les cas
$0 \le P(A) \le 1$ et $P(\overline{A}) = 1 - P(A)$.
:::

:::exemple Un dé truqué
La face $6$ sort deux fois plus souvent que chaque autre face. On note $p$ la probabilité de chaque autre face : $5p + 2p = 1$, donc $p = \dfrac{1}{7}$.
Un nombre pair a pour probabilité $\dfrac{1}{7} + \dfrac{1}{7} + \dfrac{2}{7} = \dfrac{4}{7}$, et non $\dfrac{3}{6}$.
:::`
      },
      {
        title: '3. Probabilité d\'une réunion',
        content: r`:::propriete
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
Si $A$ et $B$ sont incompatibles, $P(A \cup B) = P(A) + P(B)$.
:::

:::demonstration
1. $P(A) + P(B)$ additionne les probabilités des issues de $A$, puis de $B$.
2. Une issue de $A \cap B$ est dans les deux : elle est comptée deux fois.
3. On retire donc $P(A \cap B)$ une fois.
:::

:::exemple
Avec les jetons de la partie 1 : $\dfrac{3}{10} + \dfrac{5}{10} - \dfrac{2}{10} = \dfrac{6}{10}$. On retrouve les six jetons de $A \cup B$.
:::

La même égalité donne l'intersection :
$$P(A \cap B) = P(A) + P(B) - P(A \cup B)$$

:::question Si $P(A) = 0{,}8$ et $P(B) = 0{,}7$, les événements peuvent-ils être incompatibles ?
Non : on aurait $P(A \cup B) = 1{,}5$, impossible. Comme $P(A \cup B)$ ne dépasse pas $1$, on a même $P(A \cap B) \ge 0{,}8 + 0{,}7 - 1$, soit au moins $0{,}5$.
:::`
      },
      {
        title: '4. Dénombrer avec un tableau ou un arbre',
        content: r`:::methode Deux épreuves : un tableau à double entrée
On lance deux dés équilibrés à quatre faces et on ajoute. Les $4 \times 4 = 16$ cases sont équiprobables.
:::

| + | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| **$1$** | $2$ | $3$ | $4$ | $5$ |
| **$2$** | $3$ | $4$ | $5$ | $6$ |
| **$3$** | $4$ | $5$ | $6$ | $7$ |
| **$4$** | $5$ | $6$ | $7$ | $8$ |

La somme $5$ occupe $4$ cases : sa probabilité est $\dfrac{4}{16} = \dfrac{1}{4}$. La somme $2$ n'en occupe qu'une : les sommes ne sont pas équiprobables.

Pour **trois épreuves**, on dessine un arbre. Voici trois lancers d'une pièce équilibrée ; un chemin est une issue.

` + TROIS + r`

Trois chemins sur huit, tous équiprobables, ont exactement deux piles : la probabilité est $\dfrac{3}{8}$.`
      },
      {
        title: '5. Probabilité conditionnelle : quand on sait quelque chose',
        content: r`Un lycée vote sur une journée sans voiture. On choisit un votant au hasard. Soit $I$ : « il est interne » et $V$ : « il a voté pour ».

| | Pour | Contre | Total |
|---|---|---|---|
| Internes | $48$ | $12$ | $60$ |
| Externes | $72$ | $108$ | $180$ |
| Total | $120$ | $120$ | $240$ |

On **sait** que la personne est interne. On ne regarde plus que la ligne des $60$ internes : la probabilité qu'elle ait voté pour devient $\dfrac{48}{60} = 0{,}8$.

:::definition Probabilité de $B$ sachant $A$
Si $P(A) \neq 0$ :
$$P_A(B) = \frac{P(A \cap B)}{P(A)}$$
Pour un tirage au hasard dans une population : $P_A(B) = \dfrac{\text{Card}(A \cap B)}{\text{Card}(A)}$.
:::

:::exemple Même case, trois totaux
• Interne **et** pour : $P(I \cap V) = \dfrac{48}{240} = 0{,}2$.
• Pour, **parmi** les internes : $P_I(V) = \dfrac{48}{60} = 0{,}8$.
• Interne, **parmi** les « pour » : $P_V(I) = \dfrac{48}{120} = 0{,}4$.
:::

« Parmi », « sachant que », « si » ou « $80\,\%$ **des** internes » annoncent le groupe connu : c'est lui qu'on écrit en indice, et son effectif va au dénominateur.

:::remarque Dans un programme
randint(1, 6) simule un dé. Si $n$ compte les essais où $A$ est réalisé, et $k$ ceux où $B$ l'est aussi, alors $\dfrac{k}{n}$ estime $P_A(B)$ (voir 2S3).
:::`
      },
      {
        title: '6. $P_A(B)$ ou $P_B(A)$ ? Le cas des tests',
        content: r`Soit $M$ : « malade » et $T$ : « test positif ».

:::definition Vocabulaire des tests
• **Sensibilité**, $P_M(T)$ : part des malades repérés.
• **Spécificité**, $P_{\overline{M}}(\overline{T})$ : part des non-malades au test négatif.
• **Faux positif** : non malade, test positif.
• **Faux négatif** : malade, test négatif.
:::

:::exemple La question du début
$3\,\%$ des gens sont malades. Sensibilité et spécificité valent $90\,\%$. Sur $1\,000$ personnes :
• $30$ malades, dont $27$ positifs ;
• $970$ non-malades, dont $97$ positifs ($10\,\%$).
:::

Voici ces $27 + 97 = 124$ tests positifs :

` + POSITIFS + r`

Donc $P_T(M) = \dfrac{27}{124} \approx 0{,}22$, alors que $P_M(T) = 0{,}9$. La maladie est rare : les faux positifs sont plus nombreux que les malades repérés.

:::question « La plupart des positifs sont sains, donc le test ne sert à rien » : vrai ?
Non. Avant le test, le risque était de $3\,\%$ ; il passe à $22\,\%$. Un second examen aide ensuite à trancher.
:::`
      },
      {
        title: '7. Arbres pondérés',
        content: r`Au tennis, une joueuse réussit son premier service ($S$) dans $60\,\%$ des cas. Elle gagne alors le point ($G$) $75\,\%$ du temps, et $50\,\%$ du temps sinon.

` + TENNIS + r`

:::propriete Lire et compléter l'arbre
• Première branche : $P(S)$. Branche suivante : une probabilité **sachant** le début du chemin, ici $P_S(G) = 0{,}75$.
• **Règle des nœuds** : les branches issues d'un même nœud ont pour somme $1$.
• **Règle du chemin** : la probabilité d'un chemin est le **produit** de ses branches.
$$P(S \cap G) = P(S) \times P_S(G)$$
:::

:::demonstration
1. Par définition, $P_S(G) = \dfrac{P(S \cap G)}{P(S)}$.
2. On multiplie les deux membres par $P(S)$.
:::

:::exemple
$P(S \cap G) = 0{,}6 \times 0{,}75 = 0{,}45$ : elle réussit son premier service et gagne le point dans $45\,\%$ des cas.
:::

La règle vaut aussi pour trois épreuves : on multiplie trois branches.

:::attention Des chemins rarement équiprobables
Une urne contient $5$ boules rouges et $1$ verte. On en tire deux sans remise. L'arbre des couleurs a trois chemins possibles, mais ils ne sont pas équiprobables : « rouge puis rouge » a pour probabilité $\dfrac{5}{6} \times \dfrac{4}{5} = \dfrac{2}{3}$. On multiplie, on ne compte pas les chemins.
:::

:::remarque Pour aller plus loin
$G$ est réalisé par deux chemins. On **additionne** leurs probabilités : $P(G) = 0{,}45 + 0{,}4 \times 0{,}5 = 0{,}65$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver une probabilité manquante dans une loi',
        example: r`Nombre de buts d'une équipe par match. Calculer $p$, puis la probabilité de marquer au moins $2$ buts.

| Buts | $0$ | $1$ | $2$ | $3$ ou plus |
|---|---|---|---|---|
| Probabilité | $0{,}15$ | $0{,}3$ | $0{,}35$ | $p$ |`,
        steps: [
          r`**Utiliser la somme $1$.** $p = 1 - (0{,}15 + 0{,}3 + 0{,}35) = 0{,}2$.`,
          r`**Additionner les issues de l'événement.** « Au moins $2$ » : $0{,}35 + 0{,}2 = 0{,}55$.`,
          r`**Contrôler.** Le contraire est « $0$ ou $1$ but » : $1 - 0{,}45 = 0{,}55$.`
        ]
      },
      {
        title: 'Méthode : Calculer $P(A \\cup B)$ avec un tableau ou la formule',
        example: r`Sur $200$ élèves, $90$ lisent des romans ($R$), $70$ des BD ($B$) et $30$ les deux. Calculer $P(R \cup B)$, puis la probabilité de ne lire ni l'un ni l'autre.`,
        steps: [
          r`**Écrire les probabilités.** $P(R) = 0{,}45$, $P(B) = 0{,}35$ et $P(R \cap B) = 0{,}15$.`,
          r`**Appliquer la formule.** $P(R \cup B) = 0{,}45 + 0{,}35 - 0{,}15 = 0{,}65$.`,
          r`**Passer au contraire.** « Ni l'un ni l'autre » : $1 - 0{,}65 = 0{,}35$.`,
          r`**Contrôler avec les effectifs.** $90 + 70 - 30 = 130$ élèves, et $\dfrac{130}{200} = 0{,}65$.`
        ]
      },
      {
        title: 'Méthode : Utiliser l\'événement contraire pour « au moins un »',
        example: r`On lance deux dés équilibrés à quatre faces. Probabilité d'obtenir au moins un $4$ ?`,
        steps: [
          r`**Nommer le contraire.** C'est « aucun $4$ ».`,
          r`**Compter.** Chaque dé a $3$ faces sans $4$ : $3 \times 3 = 9$ issues sur $16$.`,
          r`**Conclure.** $1 - \dfrac{9}{16} = \dfrac{7}{16}$. Sur un arbre, « aucun » est un seul chemin.`
        ]
      },
      {
        title: 'Méthode : Tirages successifs avec ou sans remise',
        example: r`Une urne contient $4$ boules rouges et $3$ bleues. On tire deux boules sans remise. Probabilité d'obtenir deux rouges ?`,
        steps: [
          r`**Premier tirage.** $\dfrac{4}{7}$ pour une rouge.`,
          r`**Second tirage.** Sans remise, il reste $6$ boules, dont $3$ rouges : $\dfrac{3}{6}$. Avec remise, ce serait encore $\dfrac{4}{7}$.`,
          r`**Multiplier.** $\dfrac{4}{7} \times \dfrac{3}{6} = \dfrac{12}{42} = \dfrac{2}{7}$.`,
          r`**Contrôler en comptant.** $7 \times 6 = 42$ tirages, dont $4 \times 3 = 12$ avec deux rouges. Pour « deux boules de même couleur », on ajoute les $3 \times 2 = 6$ tirages de deux bleues : $\dfrac{18}{42} = \dfrac{3}{7}$.`
        ]
      },
      {
        title: 'Méthode : Compléter un tableau croisé et calculer $P_A(B)$',
        example: r`Sur $150$ voyageurs, $90$ prennent le train ($T$), dont $36$ abonnés. Il y a $50$ abonnés ($A$) en tout. On choisit un voyageur au hasard. Calculer $P_{\overline{T}}(A)$.`,
        steps: [
          r`**Placer les données, puis compléter par différence.**

| | $A$ | $\overline{A}$ | Total |
|---|---|---|---|
| $T$ | $36$ | $54$ | $90$ |
| $\overline{T}$ | $14$ | $46$ | $60$ |
| Total | $50$ | $100$ | $150$ |`,
          r`**Repérer le groupe connu.** L'indice est $\overline{T}$ : on reste dans cette ligne, de total $60$.`,
          r`**Diviser.** $P_{\overline{T}}(A) = \dfrac{14}{60} = \dfrac{7}{30}$. Dans un arbre d'effectifs, on fait de même : la case, divisée par le total du groupe connu.`
        ]
      },
      {
        title: 'Méthode : Utiliser un arbre pondéré',
        example: r`$40\,\%$ des messages reçus sont indésirables ($S$). Un filtre bloque ($B$) $90\,\%$ d'entre eux, et $5\,\%$ des autres. Calculer $P(\overline{S} \cap B)$.`,
        steps: [
          r`**Construire l'arbre et compléter les nœuds à $1$.**

` + FILTRE,
          r`**Multiplier le long du chemin.** $P(\overline{S} \cap B) = 0{,}6 \times 0{,}05 = 0{,}03$.`,
          r`**Interpréter.** $3\,\%$ des messages reçus sont de bons messages bloqués par erreur.`,
          r`**Dans l'autre sens.** Si on connaît le chemin et la première branche, on divise : $0{,}03 \div 0{,}6 = 0{,}05$.`
        ]
      },
      {
        title: 'Méthode : Additionner les chemins (pour aller plus loin)',
        example: r`Une usine a deux machines. La première, $U$, fait $70\,\%$ des pièces, dont $2\,\%$ de défauts. L'autre a $5\,\%$ de défauts. Calculer la probabilité $P(D)$ d'un défaut.`,
        steps: [
          r`**Repérer les chemins qui mènent à $D$.** Il y en a deux : par $U$ et par $\overline{U}$.`,
          r`**Calculer chacun.** $0{,}7 \times 0{,}02 = 0{,}014$ et $0{,}3 \times 0{,}05 = 0{,}015$.`,
          r`**Additionner.** $P(D) = 0{,}014 + 0{,}015 = 0{,}029$.`
        ]
      },
      {
        title: 'Méthode : Test de dépistage et faux positifs',
        example: r`Une maladie touche $6\,\%$ d'une population. Un test a une sensibilité de $85\,\%$ et une spécificité de $97\,\%$. Le test est positif : quelle est la probabilité d'être malade ?`,
        steps: [
          r`**Imaginer $10\,000$ personnes.** $600$ malades et $9\,400$ non-malades.`,
          r`**Compter les positifs.** Malades : $0{,}85 \times 600 = 510$. Non-malades : $0{,}03 \times 9\,400 = 282$.`,
          r`**Diviser par tous les positifs.** $P_T(M) = \dfrac{510}{510 + 282} = \dfrac{510}{792} \approx 0{,}64$.`,
          r`**Comparer.** Ce n'est pas la sensibilité, $P_M(T) = 0{,}85$.`
        ]
      }
    ],
    traps: [
      r`Écrire $P(A \cup B) = P(A) + P(B)$ sans vérifier que $A$ et $B$ sont incompatibles : on compte deux fois l'intersection.`,
      r`Confondre $P_A(B)$ et $P_B(A)$ : « $90\,\%$ des malades sont positifs » ne dit pas que $90\,\%$ des positifs sont malades.`,
      r`Confondre $P_A(B)$ et $P(A \cap B)$ : la branche porte $P_A(B)$, le chemin entier donne $P(A \cap B)$.`,
      r`Compter les issues quand elles ne sont pas équiprobables : avec $3$ boules rouges et $1$ verte, « rouge » n'a pas une chance sur deux.`,
      r`Croire que « ou » exclut les deux à la fois : $A \cup B$ contient $A \cap B$.`,
      r`Garder un résultat négatif ou plus grand que $1$ : ce n'est pas une probabilité, il y a une erreur.`
    ],
    recap: [
      r`Les probabilités des issues ont pour somme $1$.`,
      r`Équiprobabilité : $P(A) = \dfrac{\text{Card}(A)}{\text{Card}(\Omega)}$.`,
      r`$P(\overline{A}) = 1 - P(A)$ ; utile pour « au moins un ».`,
      r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ : on ne regarde que $A$.`,
      r`Arbre : somme $1$ à chaque nœud, produit le long d'un chemin.`,
      r`En général, $P_A(B) \neq P_B(A)$.`
    ],
    flashcards: avant.flashcards
  };
})();
