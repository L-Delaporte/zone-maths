/**
 * Cours 1T1 : automatismes, ensembles et logique. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, cercle, ellipse, T, L, point } = window.MathsGenerators.atelierFigures;

  // Diagramme de Venn : quatre zones, avec leur effectif
  const VENN = fig('Diagramme de Venn : un rectangle E contient deux disques A et B qui se coupent. Dans A seulement : 9. Dans la partie commune aux deux disques : 4. Dans B seulement : 6. Dans le rectangle, hors des deux disques : 11.',
    rect(0, 0, 300, 166, { w: 1.6 }) + T(16, 22, 'E', { t: 16, g: 700 })
    + cercle(112, 92, 58, { fond: C.bleu, f: 0.16, c: C.bleu, w: 2 }) + cercle(186, 92, 58, { fond: C.orange, f: 0.16, c: C.orange, w: 2 })
    + T(76, 26, 'A', { t: 17, g: 700, c: C.bleu }) + T(222, 26, 'B', { t: 17, g: 700, c: C.orange })
    + [[84, 97, 9], [149, 97, 4], [214, 97, 6], [272, 152, 11]].map(([x, y, n]) => T(x, y, n, { t: 17, g: 700 })).join(''));

  // Deux intervalles et leur partie commune, l'un au-dessus de l'autre
  const X = (v) => 20 + 30 * (v + 4);
  const barre = (a, b, y, c, ia, ib, nom) => L(X(a), y, X(b), y, { c, w: 5 }) + [[a, ia], [b, ib]].map(([v, inc]) => cercle(X(v), y, 6, { fond: inc ? c : C.fond, f: 1, c, w: 2.5 })).join('') + T(X(b) + 14, y + 5, nom, { a: 'start', t: 15, g: 700, c });
  const INTERVALLES = fig('Droite graduée de −4 à 5. Au-dessus, trois barres. I va de −3, rond plein, à 2, rond vide. J va de −1, rond vide, à 4, rond plein. La partie commune à I et J va de −1, rond vide, à 2, rond vide.',
    [[-3, 24], [2, 24], [-1, 54], [4, 54]].map(([v, y]) => L(X(v), y, X(v), 116, { c: C.gris, w: 1, d: '4 4' })).join('')
    + barre(-3, 2, 24, C.bleu, true, false, 'I') + barre(-1, 4, 54, C.orange, false, true, 'J') + barre(-1, 2, 84, C.vert, false, false, 'I et J')
    + L(X(-4) - 8, 116, X(5) + 8, 116) + [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => L(X(v), 111, X(v), 121) + T(X(v), 138, String(v), { t: 14 })).join(''));

  // Une implication vraie : un ensemble dans l'autre
  const EMBOITES = fig('Un petit ensemble, les multiples de 14, est entièrement contenu dans un grand ensemble, les multiples de 7. Les nombres 14 et 28 sont dans le petit ensemble. Le nombre 21 est dans le grand, mais pas dans le petit. Le nombre 10 est en dehors des deux.',
    ellipse(140, 80, 138, 76, { fond: C.orange, f: 0.13, c: C.orange, w: 2 }) + ellipse(96, 92, 74, 42, { fond: C.bleu, f: 0.18, c: C.bleu, w: 2 })
    + T(150, 32, 'multiples de 7', { t: 15, g: 700, c: C.orange }) + T(96, 82, 'multiples de 14', { t: 14, g: 700, c: C.bleu })
    + [[66, 102, 14], [110, 102, 28], [216, 92, 21], [296, 134, 10]].map(([x, y, n]) => point([x, y]) + T(x + 8, y + 6, String(n), { a: 'start', t: 15 })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T1'] || {};
  window.MATHS_COURSES['1T1'] = {
    title: '1T1 : Automatismes, ensembles et logique',
    domain: 'Automatismes et Logique',
    intro: r`Un cinéma affiche : « Tarif réduit pour les étudiants **ou** les moins de $18$ ans ». Une étudiante de $17$ ans y a-t-elle droit ?

**La question du chapitre :** comment dire exactement ce qu'on veut dire, avec « et », « ou », « tous », « si… alors » ?`,
    prerequis: [
      { id: '2N5', pour: 'proportions, pourcentages, évolutions' },
      { id: '2N3', pour: 'intervalles' },
      { id: '2N2', pour: 'développer, réduire' }
    ],
    objectives: [
      'Calculer de tête avec des fractions, des puissances, des pourcentages.',
      'Décrire et combiner des ensembles, compter leurs éléments.',
      'Reconnaître une identité, une équation, une définition.',
      'Écrire le contraire d\'une phrase, trouver un contre-exemple.',
      'Raisonner avec une implication, sa réciproque et sa contraposée.'
    ],
    keyPoints: [
      {
        title: '1. Fractions et puissances',
        content: r`| Pour… | on… | Exemple |
|---|---|---|
| soustraire | réduit au même dénominateur | $\dfrac{3}{4} - \dfrac{1}{6} = \dfrac{9}{12} - \dfrac{2}{12} = \dfrac{7}{12}$ |
| diviser | multiplie par l'inverse | $\dfrac{2}{5} \div \dfrac{3}{7} = \dfrac{2}{5} \times \dfrac{7}{3} = \dfrac{14}{15}$ |

:::propriete Puissances d'un nombre $a$ non nul
$$a^n \times a^m = a^{n+m} \qquad \frac{a^n}{a^m} = a^{n-m}$$
Ainsi, $\dfrac{10^5 \times 10^{-2}}{10^{4}} = \dfrac{10^{3}}{10^{4}} = 10^{-1} = 0{,}1$.
:::`
      },
      {
        title: '2. Proportions et évolutions',
        content: r`:::definition Proportion
La proportion d'une partie dans un tout : $p = \dfrac{\text{partie}}{\text{tout}}$. Prendre $t\,\%$ d'une quantité, c'est la multiplier par $\dfrac{t}{100}$.
:::

:::exemple
• $\dfrac{27}{60} = 0{,}45 = 45\,\%$, et $0{,}45 \times 60 = 27$.
• $20\,\%$ des élèves sont internes, dont $35\,\%$ de filles : $0{,}2 \times 0{,}35 = 0{,}07$. Les filles internes sont $7\,\%$ des élèves.
:::

:::definition Évolution de $V_0$ à $V_1$
Taux : $t = \dfrac{V_1 - V_0}{V_0}$. Coefficient multiplicateur : $CM = 1 + t$.
$+7\,\%$ : on multiplie par $1{,}07$. $-7\,\%$ : par $0{,}93$.
:::

:::propriete
• **À la suite** : $CM_{\text{global}} = CM_1 \times CM_2$, donc $CM_2 = CM_{\text{global}} \div CM_1$.
• **Pour revenir au départ** : on multiplie par $\dfrac{1}{CM}$.
:::

:::question Après $+30\,\%$, une baisse de $30\,\%$ ramène-t-elle au départ ?
Non : $1{,}3 \times 0{,}7 = 0{,}91$. On a perdu $9\,\%$.
:::`
      },
      {
        title: '3. Décrire un ensemble',
        content: r`:::definition
• $x \in A$ : l'élément $x$ **appartient** à $A$.
• $A \subset B$ : $A$ est **inclus** dans $B$, tout élément de $A$ est dans $B$.
• $\varnothing$ : l'ensemble **vide**, sans élément.
• $\text{Card}(A)$ : le **cardinal** de $A$, son nombre d'éléments.
:::

:::exemple
$A = \{3 ; 5 ; 8\}$ est écrit **en extension** : on liste ses éléments. $5 \in A$, $4 \notin A$, $\{5 ; 8\} \subset A$, $\text{Card}(A) = 3$.
:::

:::definition Couples
Dans un **couple** $(a ; b)$, l'ordre compte : $(1 ; 2) \neq (2 ; 1)$. Le **produit cartésien** $A \times B$ est l'ensemble des couples $(a ; b)$ avec $a \in A$ et $b \in B$.
$$\text{Card}(A \times B) = \text{Card}(A) \times \text{Card}(B)$$
$5$ tailles et $6$ couleurs donnent $5 \times 6 = 30$ couples (taille ; couleur).
:::`
      },
      {
        title: '4. « Et », « ou », « non » avec un diagramme',
        content: r`Parmi les $30$ salariés d'un atelier ($E$), $A$ regroupe ceux qui savent souder, $B$ ceux qui savent peindre.

` + VENN + r`

:::definition
• **Intersection** $A \cap B$ : les éléments qui sont dans $A$ **et** dans $B$.
• **Réunion** $A \cup B$ : ceux qui sont dans $A$ **ou** dans $B$, ou dans les deux.
• **Complémentaire** $\overline{A}$ (ou $E \setminus A$) : ceux de $E$ qui ne sont pas dans $A$.
:::

:::propriete
$$\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B) - \text{Card}(A \cap B)$$
$$\text{Card}(\overline{A}) = \text{Card}(E) - \text{Card}(A)$$
:::

:::exemple
• $\text{Card}(A) = 9 + 4 = 13$ et $\text{Card}(B) = 4 + 6 = 10$.
• $\text{Card}(A \cup B) = 13 + 10 - 4 = 19$ : les $4$ communs étaient comptés deux fois.
• $A \cap \overline{B}$ : souder **mais pas** peindre, $9$ salariés.
:::

:::idee Un minimum forcé
Sur $25$ élèves, $18$ ont un vélo et $15$ une trottinette. $18 + 15 = 33$ dépasse $25$ de $8$ : **au moins** $8$ élèves ont les deux.
:::

:::question L'étudiante de $17$ ans a-t-elle le tarif réduit ?
Oui. Le « ou » mathématique est **inclusif** : les deux conditions peuvent être vraies.
:::`
      },
      {
        title: '5. Réunir ou croiser deux intervalles',
        content: r`Soit $I = [-3 ; 2[$ et $J = ]-1 ; 4]$. Rond plein : la borne est dans l'intervalle, crochet tourné vers l'intérieur. Rond vide : l'inverse.

` + INTERVALLES + r`

:::exemple
• $I \cap J = ]-1 ; 2[$ : là où il y a deux barres.
• $I \cup J = [-3 ; 4]$ : au moins une barre.
• $\overline{I} = ]-\infty ; -3[ \cup [2 ; +\infty[$ : le reste de la droite.
:::`
      },
      {
        title: '6. Que veut dire ce signe « = » ?',
        content: r`| Égalité | Sens | Exemple |
|---|---|---|
| **identité** | vraie pour toutes les valeurs | $(x + 5)^2 = x^2 + 10x + 25$ |
| **équation** | pour quelles valeurs est-elle vraie ? | $4x + 1 = 9$, vraie pour $x = 2$ |
| **définition** | donne un nom | $f(x) = 3x - 2$ |

:::definition Le rôle d'une lettre
**Inconnue** : on la cherche. **Variable** : elle change. **Paramètre** : fixé dans un problème, comme $m$ dans $y = mx$.
:::

:::attention
$x^2 = 3x$ est vraie pour $x = 0$, fausse pour $x = 1$ : ce n'est pas une identité. Pour prouver une identité, on développe et on réduit.
:::`
      },
      {
        title: '7. « Tous », « au moins un » et leur contraire',
        content: r`:::idee
Pour montrer que « **tous** les trains sont à l'heure » est faux, un seul train en retard suffit. C'est un **contre-exemple**.
:::

| Phrase | Son contraire |
|---|---|
| **tous** sont… | **au moins un** n'est pas… |
| **au moins un** est… | **aucun** n'est… |
| $P$ **et** $Q$ | (non $P$) **ou** (non $Q$) |
| $P$ **ou** $Q$ | (non $P$) **et** (non $Q$) |
| $x > 5$ | $x \leqslant 5$ |

:::question Le contraire de « tous » est-il « aucun » ?
Non. Avec un seul train en retard sur vingt, « tous à l'heure » et « aucun à l'heure » sont fausses toutes les deux.
:::

:::remarque Raisonner cas par cas
On essaie **tous** les cas. On élimine ceux qui mènent à une contradiction.
:::`
      },
      {
        title: '8. « Si…, alors… »',
        content: r`« Si un entier est un multiple de $14$, alors c'est un multiple de $7$. »

` + EMBOITES + r`

« Multiple de $14$ » **implique** « multiple de $7$ » : le premier ensemble est inclus dans le second, car $14k = 7 \times 2k$.

:::definition À partir de « si $P$, alors $Q$ »
• **Réciproque** : « si $Q$, alors $P$ ».
• **Contraposée** : « si non $Q$, alors non $P$ ».
:::

:::propriete
• L'implication et sa contraposée sont vraies ensemble, ou fausses ensemble : hors du grand ensemble, on est hors du petit.
• La réciproque peut être fausse quand l'implication est vraie.
• Les implications s'enchaînent : si $P$ donne $Q$ et si $Q$ donne $R$, alors $P$ donne $R$.
:::

:::methode Contrôler une règle
Seul un cas où $P$ est vraie et $Q$ fausse viole la règle. On contrôle donc les cas où $P$ est vraie, et ceux où $Q$ est fausse.
:::

:::definition Conditions
Si l'implication est vraie, $P$ est **suffisante** pour $Q$, et $Q$ est **nécessaire** pour $P$. Si la réciproque l'est aussi, $P$ et $Q$ sont **équivalentes**.
:::

:::question Un entier n'est pas multiple de $14$. Que sait-on ?
Rien pour $7$ : $21$ en est un multiple, $10$ non. Quand $P$ est fausse, on ne peut rien conclure.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un taux d\'évolution réciproque',
        example: r`Le nombre d'abonnés d'une chaîne a augmenté de $150\,\%$. Quelle évolution le ramènerait à sa valeur de départ ?`,
        steps: [
          r`**Écrire le coefficient.** $CM = 1 + 1{,}5 = 2{,}5$.`,
          r`**Prendre l'inverse.** $\dfrac{1}{2{,}5} = \dfrac{10}{25} = 0{,}4$.`,
          r`**Revenir au taux.** $0{,}4 - 1 = -0{,}6$ : il faut une baisse de $60\,\%$.`
        ]
      },
      {
        title: 'Méthode : Dénombrer avec intersection et réunion',
        example: r`Parmi $95$ campeurs, $52$ font de la voile, $33$ de l'escalade et $14$ les deux. Combien ne font ni l'un ni l'autre ?`,
        steps: [
          r`**Partir de la zone commune.** $14$ font les deux.`,
          r`**Compléter chaque disque.** Voile seulement : $52 - 14 = 38$. Escalade seulement : $33 - 14 = 19$.`,
          r`**Additionner les zones.** $38 + 14 + 19 = 71$, donc $95 - 71 = 24$ campeurs ne font ni l'un ni l'autre.`,
          r`**Avec trois ensembles.** On commence par « les trois », puis « deux seulement », puis « un seul ».`
        ]
      },
      {
        title: 'Méthode : Étudier une implication et sa réciproque',
        example: r`« Si $x = -5$, alors $x^2 = 25$ » est-elle vraie ? et sa réciproque ?`,
        steps: [
          r`**Tester l'implication.** $(-5)^2 = 25$ : vraie.`,
          r`**Tester la réciproque.** « Si $x^2 = 25$, alors $x = -5$ » : fausse, $x = 5$ est un contre-exemple.`,
          r`**Conclure.** « $x = -5$ » est une condition suffisante, mais pas nécessaire, pour « $x^2 = 25$ ».`
        ]
      }
    ],
    traps: [
      r`Confondre $\in$ (un élément) et $\subset$ (un ensemble). Si $A = \{3 ; 5 ; 8\}$, alors $5 \in A$, mais $\{5\} \subset A$.`,
      r`Confondre implication et réciproque. « S'il neige, il fait froid » est vraie, mais il peut faire froid sans neige.`,
      r`Croire que des exemples prouvent une phrase avec « tous ». Un seul contre-exemple, lui, prouve qu'elle est fausse.`
    ],
    recap: [
      r`Évolutions à la suite : on **multiplie** les coefficients. Pour revenir : $\dfrac{1}{CM}$.`,
      r`$\cap$ : « et ». $\cup$ : « ou », les deux compris. $\overline{A}$ : « non ».`,
      r`Le contraire de « tous » commence par « au moins un ». Le contraire de « et » s'écrit avec « ou ».`,
      r`Réciproque : on échange. Contraposée : on échange **et** on nie.`
    ],
    flashcards: avant.flashcards
  };
})();
