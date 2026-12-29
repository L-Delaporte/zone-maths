/**
 * Cours 1TC3 (Première, maths hors spécialité) : probabilités conditionnelles, indépendance, épreuves répétées, tests et jeux. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L } = window.MathsGenerators.atelierFigures;
  const { arbre } = window.MathsGenerators.atelierTableaux;

  // Colis : E express, R en retard
  const COLIS = arbre([{ nom: 'E', p: '0,4', suites: [{ nom: 'R', p: '0,05' }, { nom: '!R', p: '0,95' }] }, { nom: '!E', p: '0,6', suites: [{ nom: 'R', p: '0,1' }, { nom: '!R', p: '0,9' }] }]);

  // La part de B parmi tous, puis parmi A
  const part = (y, nom, p, c) => T(0, y + 20, nom, { a: 'start', t: 15 }) + rect(64, y, 180 * p / 100, 28, { fond: c, f: 0.35, c, w: 1.4 }) + rect(64, y, 180, 28, { w: 1.6 }) + T(256, y + 20, `${p} %`, { a: 'start', t: 15, g: 700, c });
  const INDEP = fig('Quatre bandes de même longueur ; la partie colorée est la part de B. En haut, événements indépendants : 40 % parmi tous, 40 % parmi A. En bas, événements non indépendants : 40 % parmi tous, 70 % parmi A.',
    T(0, 10, 'Indépendants', { a: 'start', t: 15, g: 700 }) + part(20, 'Tous', 40, C.bleu) + part(54, 'Parmi A', 40, C.bleu)
    + T(0, 114, 'Non indépendants', { a: 'start', t: 15, g: 700 }) + part(124, 'Tous', 40, C.orange) + part(158, 'Parmi A', 70, C.orange));

  // Arbre de trois épreuves de Bernoulli
  const ev = (x, y, i) => T(x, y + 5, 'S', { t: 15, g: 700 }) + (i % 2 ? L(x - 5, y - 9, x + 5, y - 9, { w: 1.6 }) : '');
  const Y = [(i) => 48 + 112 * i, (i) => 20 + 56 * i, (i) => 6 + 28 * i];
  const TROIS = fig('Arbre de trois épreuves. À chaque niveau, la branche S porte 0,4 et la branche contraire de S porte 0,6. Il y a huit chemins. Trois sont marqués « 2 succès » : S, S, contraire de S ; S, contraire de S, S ; contraire de S, S, S.',
    [0, 1].map((i) => L(0, 104, 60, Y[0](i), { w: 1.5 }) + ev(74, Y[0](i), i) + T(24, i ? 146 : 72, i ? '0,6' : '0,4', { t: 13, c: C.bleu })).join('')
    + [0, 1, 2, 3].map((i) => L(88, Y[0](i >> 1), 146, Y[1](i), { w: 1.5 }) + ev(160, Y[1](i), i) + T(112, (Y[0](i >> 1) + Y[1](i)) / 2 + (i % 2 ? 17 : -7), i % 2 ? '0,6' : '0,4', { t: 13, c: C.bleu })).join('')
    + [...Array(8).keys()].map((i) => L(174, Y[1](i >> 1), 230, Y[2](i), { w: 1.5 }) + ev(243, Y[2](i), i)
      + ([i >> 2, i >> 1, i].filter((k) => k % 2 === 0).length === 2 ? T(290, Y[2](i) + 5, '2 succès', { t: 13, g: 700, c: C.vert }) : '')).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1TC3'] || {};
  window.MATHS_COURSES['1TC3'] = {
    title: '1TC3 : Probabilités conditionnelles, indépendance et répétition d\'épreuves',
    domain: 'Probabilités et Statistiques',
    intro: r`Une maladie touche $3\,\%$ d'une population. Un test est positif chez $90\,\%$ des malades, mais aussi, par erreur, chez $10\,\%$ des autres personnes. Un test revient positif. La personne est-elle sans doute malade ?

**La question du chapitre :** comment une information change-t-elle une probabilité ?`,
    prerequis: [
      { id: '2S2', pour: 'événement contraire, intersection, premiers arbres pondérés' },
      { id: '1TC2', pour: 'lire un tableau croisé' }
    ],
    objectives: [
      'Calculer $P_A(B)$ avec un tableau croisé ou un arbre pondéré.',
      'Distinguer $P(A \\cap B)$, $P_A(B)$ et $P_B(A)$.',
      'Interpréter un test : faux positifs, faux négatifs.',
      'Reconnaître deux événements indépendants.',
      'Calculer des probabilités quand on répète une épreuve.'
    ],
    keyPoints: [
      {
        title: '1. « Parmi » : la probabilité de $B$ sachant $A$',
        content: r`On choisit au hasard un des $500$ clients d'un festival. Soit $J$ : « il a moins de $25$ ans » et $C$ : « il dort au camping ».

| | $C$ | $\overline{C}$ | Total |
|---|---|---|---|
| $J$ | $150$ | $50$ | $200$ |
| $\overline{J}$ | $90$ | $210$ | $300$ |
| Total | $240$ | $260$ | $500$ |

:::definition
Si $P(A) \neq 0$, la **probabilité de $B$ sachant $A$** est
$$P_A(B) = \frac{P(A \cap B)}{P(A)}$$
L'événement connu, $A$, s'écrit en indice. Dans un tableau, on divise l'effectif de $A \cap B$ par celui de $A$.
:::

:::exemple La même case, trois questions
• Jeune **et** camping : $P(J \cap C) = \dfrac{150}{500} = 0{,}3$.
• Camping, **parmi les jeunes** : $P_J(C) = \dfrac{150}{200} = 0{,}75$.
• Jeune, **parmi ceux du camping** : $P_C(J) = \dfrac{150}{240} = 0{,}625$.
:::

:::question $P_A(B)$ et $P_B(A)$ : est-ce la même chose ?
Non, en général : le groupe de départ change. Tous les pilotes ont déjà pris l'avion, mais très peu de voyageurs sont pilotes.
:::`
      },
      {
        title: '2. L\'arbre pondéré : on multiplie le long d\'un chemin',
        content: r`Un transporteur livre $40\,\%$ de ses colis en express ($E$). Parmi eux, $5\,\%$ arrivent en retard ($R$) ; parmi les autres, $10\,\%$.

` + COLIS + r`

:::propriete Règles de l'arbre
• **Nœud** : les branches qui partent d'un même point ont pour somme $1$. Ainsi $P_A(\overline{B}) = 1 - P_A(B)$.
• **Seconde branche** : c'est une probabilité **sachant** le début du chemin.
• **Chemin** : on **multiplie** ses branches.
$$P(A \cap B) = P(A) \times P_A(B)$$
:::

:::exemple
$P(E \cap R) = 0{,}4 \times 0{,}05 = 0{,}02$. Donc $2\,\%$ de tous les colis sont express **et** en retard.
:::`
      },
      {
        title: '3. Additionner des chemins, retourner l\'arbre',
        content: r`Deux chemins mènent à $R$ : par $E$ ou par $\overline{E}$.

:::propriete Probabilités totales
$$P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$$
:::

:::exemple
$P(R) = 0{,}4 \times 0{,}05 + 0{,}6 \times 0{,}1 = 0{,}02 + 0{,}06 = 0{,}08$.
:::

:::remarque Retrouver une branche
Si l'on connaît $P(R) = 0{,}08$ et un chemin, $0{,}02$, l'autre vaut $0{,}06$ : sa seconde branche est $\dfrac{0{,}06}{0{,}6} = 0{,}1$.
:::

Un colis est en retard. Est-ce un express ?

:::methode Retourner l'arbre
On divise le chemin voulu par le total des chemins qui mènent à l'événement connu :
$$P_B(A) = \frac{P(A \cap B)}{P(B)}$$
Ici, $P_R(E) = \dfrac{0{,}02}{0{,}08} = 0{,}25$, et non $0{,}05$.
:::`
      },
      {
        title: '4. Un test positif : est-on malade ?',
        content: r`Soit $M$ : « la personne est malade » et $T$ : « le test est positif ».

:::definition
• **Faux positif** : test positif, personne non malade.
• **Faux négatif** : test négatif, personne malade.
• **Sensibilité** : $P_M(T)$. **Spécificité** : $P_{\overline{M}}(\overline{T})$.
:::

:::exemple Réponse à la question du début
Sur $10\,000$ personnes :
• Malades : $300$, dont $0{,}9 \times 300 = 270$ positifs.
• Non malades : $9\,700$, dont $0{,}1 \times 9\,700 = 970$ positifs.

Positifs : $1\,240$. Donc $P_T(M) = \dfrac{270}{1\,240} \approx 0{,}22$ : la personne n'est **sans doute pas** malade.
:::

Les non-malades, très nombreux, donnent plus de positifs que les malades.`
      },
      {
        title: '5. Événements indépendants',
        content: r`:::definition
$A$ et $B$ sont **indépendants** si savoir $A$ réalisé ne change pas la probabilité de $B$ : $P_A(B) = P(B)$. Cela revient à dire, si $P(A) \neq 0$, que
$$P(A \cap B) = P(A) \times P(B)$$
:::

La partie colorée est la part de $B$. Même part parmi $A$ et parmi $\overline{A}$ : $A$ et $B$ sont indépendants.

` + INDEP + r`

:::exemple
• Au festival, $P(C) = 0{,}48$ mais $P_J(C) = 0{,}75$ : $J$ et $C$ ne sont pas indépendants.
• Si $P(A) = 0{,}8$, $P(B) = 0{,}35$ et $P(A \cap B) = 0{,}28$ : $0{,}8 \times 0{,}35 = 0{,}28$, donc $A$ et $B$ sont indépendants.
:::

:::question Deux événements incompatibles sont-ils indépendants ?
**Incompatibles** veut dire « jamais en même temps » : si $A$ est réalisé, $B$ devient impossible. Ils ne sont pas indépendants, sauf si l'un a une probabilité nulle.
:::`
      },
      {
        title: '6. Répéter une épreuve',
        content: r`:::definition
Une **épreuve de Bernoulli** a deux issues : le succès $S$, de probabilité $p$, et l'échec $\overline{S}$, de probabilité $1 - p$.
:::

On la répète $n$ fois ($n \le 4$) dans les mêmes conditions : les épreuves sont indépendantes. Trois parties, gagnées chacune avec la probabilité $0{,}4$ (mêmes nombres sur les dernières branches) :

` + TROIS + r`

:::propriete
• **Exactement $k$ succès** : on multiplie la probabilité d'un chemin par le **nombre de chemins** qui conviennent.
• **Au moins un succès** : c'est le contraire de « aucun succès ». Sa probabilité est $1 - (1 - p)^n$.
:::

:::exemple
• Exactement $2$ parties gagnées sur $3$ : $3 \times 0{,}4^2 \times 0{,}6 = 0{,}288$.
• Au moins une partie gagnée sur $4$ : $1 - 0{,}6^4 = 0{,}8704$.
:::

Pour atteindre un seuil, on calcule pour $n = 1$, puis $2$, puis $3$…`
      },
      {
        title: '7. Un jeu célèbre : changer de porte ?',
        content: r`:::exemple Le problème de Monty Hall
Une voiture est cachée au hasard derrière l'une de trois portes. On en choisit une. Le présentateur sait où est la voiture : il ouvre une autre porte, sans voiture. Faut-il changer ?

En changeant, on gagne exactement quand le **premier** choix était mauvais : probabilité $\dfrac{2}{3}$. En gardant, c'est seulement $\dfrac{1}{3}$.
:::`
      },
      {
        title: '8. Simuler pour estimer',
        content: r`On répète une expérience, ou on la simule. La **fréquence observée** $f$ est le nombre de réalisations divisé par le nombre d'essais.

• **Fluctuation** : d'une série à l'autre, $f$ change, mais moins si les séries sont longues.
• **Loi des grands nombres** : quand le nombre d'essais est grand, $f$ est proche de la probabilité, sauf exception.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Utiliser la formule des probabilités totales, puis retourner un arbre',
        example: r`$30\,\%$ des clients paient par carte ($C$) ; parmi eux, $10\,\%$ ont un ticket de réduction ($R$), contre $20\,\%$ chez les autres. Un client a un ticket : a-t-il payé par carte ?`,
        steps: [
          r`**Traduire.** $P(C) = 0{,}3$, $P_C(R) = 0{,}1$, $P(\overline{C}) = 0{,}7$ et $P_{\overline{C}}(R) = 0{,}2$. On cherche $P_R(C)$.`,
          r`**Calculer chaque chemin.** $0{,}3 \times 0{,}1 = 0{,}03$ et $0{,}7 \times 0{,}2 = 0{,}14$.`,
          r`**Additionner.** $P(R) = 0{,}03 + 0{,}14 = 0{,}17$.`,
          r`**Diviser le chemin voulu par ce total.** $P_R(C) = \dfrac{0{,}03}{0{,}17} = \dfrac{3}{17} \approx 0{,}18$ : sans doute pas.`
        ]
      },
      {
        title: 'Méthode : Compter les chemins pour « exactement k succès »',
        example: r`Un archer atteint la cible avec la probabilité $0{,}75$ à chaque tir ; les tirs sont indépendants. Quelle est la probabilité qu'il l'atteigne exactement deux fois sur trois ?`,
        steps: [
          r`**Écrire les chemins.** $SS\overline{S}$, $S\overline{S}S$ et $\overline{S}SS$ : il y en a $3$.`,
          r`**Calculer un chemin.** $0{,}75^2 \times 0{,}25 = 0{,}140625$.`,
          r`**Multiplier par leur nombre.** $3 \times 0{,}140625 = 0{,}421875$.`
        ]
      },
      {
        title: 'Méthode : Partager la mise d\'une partie interrompue',
        example: r`Deux joueurs de même force misent $40$ € en tout. Le premier à $3$ manches prend tout. Le jeu s'arrête à $2$ manches à $1$. Comment partager ? (Pascal et Fermat, 1654.)`,
        steps: [
          r`**Compter ce qui manque.** Il manque $1$ manche au premier joueur et $2$ au second.`,
          r`**Imaginer la suite.** Le second doit en gagner deux de suite : $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.`,
          r`**Partager.** Le second reçoit $\dfrac{1}{4}$ de la mise, $10$ €, et le premier $30$ €.`
        ]
      },
      {
        title: 'Méthode : Estimer une probabilité à partir de simulations',
        example: r`Sur $100$ paquets simulés, $27$ ont une carte rare ; sur $10\,000$, il y en a $2\,013$. Estimer la probabilité d'avoir une carte rare.`,
        steps: [
          r`**Calculer les fréquences.** $\dfrac{27}{100} = 0{,}27$ et $\dfrac{2\,013}{10\,000} = 0{,}2013$.`,
          r`**Choisir la plus longue série.** $10\,000$ essais.`,
          r`**Conclure.** La probabilité est voisine de $0{,}2$.`
        ]
      }
    ],
    traps: [
      r`$P_A(B)$ n'est pas $P(A \cap B)$ : on sait déjà que $A$ est réalisé.`,
      r`Pour comparer deux groupes, on compare des **parts**, pas des effectifs.`,
      r`Après cinq « pile », « face » n'est pas plus probable : une pièce n'a pas de mémoire.`,
      r`« Au moins un succès » en deux essais n'est pas $p + p$ : le cas « deux succès » serait compté deux fois.`
    ],
    recap: [
      r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ : l'événement connu, en indice, va au dénominateur.`,
      r`Sur un arbre : on **multiplie** le long d'un chemin, on **additionne** les chemins.`,
      r`$A$ et $B$ indépendants : $P(A \cap B) = P(A) \times P(B)$.`,
      r`Exactement $k$ succès : probabilité d'un chemin $\times$ nombre de chemins.`,
      r`Au moins un succès en $n$ essais : $1 - (1 - p)^n$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
