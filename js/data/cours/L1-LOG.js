/**
 * Cours L1-LOG : logique, raisonnements, ensembles, applications, dénombrement, sommes, structures. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-LOG'] = {
    title: r`L1-LOG : Logique mathématique, quantificateurs et théorie des ensembles`,
    domain: 'Algèbre Fondamentale',
    intro: r`Au lycée, on calcule surtout. À l'université, on **démontre** : il faut dire exactement ce qu'on affirme, puis le justifier.

**La question du chapitre :** comment écrire une phrase mathématique sans ambiguïté, et comment prouver qu'elle est vraie ou fausse ? On apprend ici la grammaire (quantificateurs, ensembles, applications) et les outils (raisonnements, dénombrement, sommes) qui servent dans tous les autres chapitres.`,
    prerequis: [{ pour: 'calcul algébrique et fonctions du lycée' }, { pour: 'nombres entiers, divisibilité' }],
    objectives: [
      r`Lire, écrire et nier une assertion avec $\forall$ et $\exists$.`,
      r`Choisir un raisonnement : direct, contraposée, absurde, cas par cas, analyse-synthèse, récurrence.`,
      r`Démontrer une inclusion ou une égalité d'ensembles.`,
      r`Démontrer qu'une application est injective, surjective ou bijective.`,
      r`Reconnaître une relation d'équivalence et décrire ses classes ; reconnaître une relation d'ordre.`,
      r`Dénombrer des listes, des arrangements et des parties.`,
      r`Calculer des sommes et des produits, et utiliser la formule du binôme.`,
      r`Employer les mots groupe, sous-groupe, anneau et corps.`
    ],
    keyPoints: [
      {
        title: r`1. Quantificateurs et négation`,
        content: r`Une **assertion** est une phrase qui est soit vraie, soit fausse. « $3 > 5$ » est une assertion (fausse). « $x > 5$ » n'en est pas une tant qu'on ne sait rien de $x$.

:::definition Les deux quantificateurs
• $\forall x \in E,\ P(x)$ : « **pour tout** $x$ de $E$, $P(x)$ est vraie ».
• $\exists x \in E,\ P(x)$ : « **il existe** au moins un $x$ de $E$ tel que $P(x)$ soit vraie ».
:::

:::exemple
• « $\forall x \in \mathbb{R},\ x^2 \ge 0$ » est vraie.
• « $\exists x \in \mathbb{R},\ x^2 = 2$ » est vraie : $x = \sqrt{2}$ convient.
• « $\forall x \in \mathbb{R},\ x^2 \ge x$ » est fausse : $x = \frac{1}{2}$ donne $\frac{1}{4} < \frac{1}{2}$.
:::

Pour réfuter un « pour tout », un seul contre-exemple suffit. C'est la règle générale de la négation.

:::propriete Nier une assertion
| Assertion | Négation |
|:---|:---|
| $\forall x \in E,\ P(x)$ | $\exists x \in E,\ \text{non } P(x)$ |
| $\exists x \in E,\ P(x)$ | $\forall x \in E,\ \text{non } P(x)$ |
| $P$ et $Q$ | $(\text{non } P)$ ou $(\text{non } Q)$ |
| $P$ ou $Q$ | $(\text{non } P)$ et $(\text{non } Q)$ |

Les deux dernières lignes sont les **lois de De Morgan**. En mathématiques, « ou » n'exclut pas que les deux soient vraies.
:::

:::exemple Nier pas à pas
L'assertion « $\forall M \in \mathbb{R},\ \exists n \in \mathbb{N},\ u_n > M$ » dit que la suite $(u_n)$ n'est pas majorée.

On échange $\forall$ et $\exists$, puis on nie la fin : « $\exists M \in \mathbb{R},\ \forall n \in \mathbb{N},\ u_n \le M$ ». C'est bien la définition d'une suite majorée.
:::

:::attention L'ordre des quantificateurs compte
• « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » est vraie : $y = x + 1$ convient. Ici, $y$ a le droit de dépendre de $x$.
• « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ » est fausse : aucun réel ne dépasse tous les autres.
:::

:::question Quelle est la négation de « tous les étudiants ont au moins une note supérieure à 10 » ?
« Il existe un étudiant dont **toutes** les notes sont inférieures ou égales à 10. » Le « pour tout » devient « il existe », et le « au moins une » devient « toutes ».
:::`
      },
      {
        title: r`2. Implication, contraposée, absurde`,
        content: r`La plupart des théorèmes ont la forme « si $P$, alors $Q$ ».

:::definition Implication
$P \implies Q$ est fausse dans un seul cas : $P$ vraie et $Q$ fausse. Elle a le même sens que « $(\text{non } P)$ ou $Q$ ».

Sa négation est donc « $P$ **et** $(\text{non } Q)$ ».
:::

Une **table de vérité** donne tous les cas possibles, un par ligne (V : vrai, F : faux).

| $P$ | $Q$ | $P$ et $Q$ | $P$ ou $Q$ | $P \implies Q$ | $(\text{non } P)$ ou $Q$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| V | V | V | V | V | V |
| V | F | F | V | **F** | **F** |
| F | V | F | V | V | V |
| F | F | F | F | V | V |

Les deux dernières colonnes sont identiques : les deux propositions sont **équivalentes**. C'est ainsi que l'on prouve une équivalence logique par une table.

À partir de $P \implies Q$, on forme deux autres implications. Il ne faut pas les confondre.

| Nom | Écriture | Équivalente ? |
|:---|:---|:---|
| **Réciproque** | $Q \implies P$ | pas en général |
| **Contraposée** | $\text{non } Q \implies \text{non } P$ | toujours |

:::exemple
Pour un réel $x$ : « $x > 2 \implies x^2 > 4$ » est vraie.
• Sa réciproque « $x^2 > 4 \implies x > 2$ » est fausse : $x = -3$.
• Sa contraposée « $x^2 \le 4 \implies x \le 2$ » est vraie.
:::

**Quatre façons de démontrer :**

• **Directe** : on suppose $P$, on arrive à $Q$.
• **Par contraposée** : on suppose $\text{non } Q$, on arrive à $\text{non } P$.
• **Par l'absurde** : on suppose le contraire de ce qu'on veut prouver, on arrive à une contradiction.
• **Par disjonction des cas** : on traite un par un des cas qui couvrent toutes les situations.

:::exemple Une preuve par contraposée
Soit $n$ un entier. Montrons : si $n^2$ est pair, alors $n$ est pair.

Partir de $n^2$ est difficile. On suppose donc $n$ impair : $n = 2k + 1$. Alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair. La contraposée est démontrée, donc l'énoncé aussi.
:::

:::exemple Une preuve par disjonction des cas
Pour tout entier $n$, $n(n + 1)$ est pair. Si $n$ est pair, $n(n+1)$ l'est aussi. Si $n$ est impair, $n + 1$ est pair, donc $n(n + 1)$ aussi.
:::

:::question « S'il pleut, la route est mouillée. » La route est mouillée. Peut-on conclure qu'il pleut ?
Non : ce serait utiliser la réciproque (on a pu arroser la route). En revanche, si la route est sèche, on peut conclure qu'il ne pleut pas : c'est la contraposée.
:::`
      },
      {
        title: r`3. Démontrer une propriété pour tout entier : la récurrence`,
        content: r`:::idee
Une file de dominos tombe entièrement si le premier tombe et si chaque domino fait tomber le suivant.
:::

:::theoreme Principe de récurrence
Soit $P(n)$ une propriété définie pour les entiers $n \ge n_0$. On suppose :
1. **Initialisation** : $P(n_0)$ est vraie.
2. **Hérédité** : pour tout $n \ge n_0$, $P(n) \implies P(n + 1)$.

Alors $P(n)$ est vraie pour tout $n \ge n_0$.
:::

:::demonstration à partir du plus petit élément
On admet que toute partie non vide de $\mathbb{N}$ a un plus petit élément.
1. Par l'absurde, supposons que l'ensemble $A$ des entiers $n \ge n_0$ pour lesquels $P(n)$ est fausse n'est pas vide. Soit $m$ son plus petit élément.
2. $P(n_0)$ est vraie, donc $m \neq n_0$. Ainsi $m - 1 \ge n_0$.
3. $m - 1$ est plus petit que $m$, donc il n'est pas dans $A$ : $P(m - 1)$ est vraie.
4. L'hérédité donne alors $P(m)$ vraie. C'est contradictoire, car $m \in A$. Donc $A$ est vide.
:::

:::exemple
Montrons que $2^n > n$ pour tout $n \in \mathbb{N}$.
• **Initialisation.** $2^0 = 1 > 0$.
• **Hérédité.** On suppose $2^n > n$ pour un certain $n$, donc $2^n \ge n + 1$. Alors $2^{n+1} = 2^n + 2^n \ge (n + 1) + 1 > n + 1$.
:::

Parfois, connaître $P(n)$ ne suffit pas pour obtenir $P(n + 1)$. On utilise alors tous les rangs précédents.

:::theoreme Récurrence forte
Si $P(n_0)$ est vraie et si, pour tout $n \ge n_0$, les propriétés $P(n_0), \dots, P(n)$ réunies entraînent $P(n + 1)$, alors $P(n)$ est vraie pour tout $n \ge n_0$.
:::

:::exemple Tout entier $n \ge 2$ a un diviseur premier
• **Initialisation.** $2$ est un nombre premier qui divise $2$.
• **Hérédité.** On suppose le résultat vrai pour $2, 3, \dots, n$. Si $n + 1$ est premier, il se divise lui-même.
• Sinon, $n + 1 = ab$ avec $2 \le a \le n$. Par hypothèse, $a$ a un diviseur premier, qui divise aussi $n + 1$.
:::

:::contre-exemple L'initialisation est indispensable
La propriété « $9$ divise $10^n + 1$ » est héréditaire, car $10^{n+1} + 1 = 10(10^n + 1) - 9$. Pourtant, elle est toujours fausse : $10^n + 1$ a pour reste $2$ dans la division par $9$.
:::

:::remarque D'où viennent les entiers ?
On peut décrire $\mathbb{N}$ par quelques axiomes, dits **de Peano** : il contient $0$ ; chaque entier $n$ a un successeur $s(n)$, différent de $0$ ; deux entiers différents ont des successeurs différents. Enfin, une partie qui contient $0$ et le successeur de chacun de ses éléments est $\mathbb{N}$ tout entier : c'est le principe de récurrence.

L'addition et la multiplication se définissent alors par récurrence : $n + 0 = n$ et $n + s(m) = s(n + m)$ ; $n \times 0 = 0$ et $n \times s(m) = n \times m + n$.
:::`
      },
      {
        title: r`4. Ensembles : comparer et combiner`,
        content: r`Un **ensemble** est une collection d'éléments. On écrit $x \in A$ quand $x$ est un élément de $A$. L'ensemble vide se note $\emptyset$.

:::definition Inclusion et égalité
• $A \subset B$ signifie : tout élément de $A$ est un élément de $B$.
• $A = B$ signifie : $A \subset B$ **et** $B \subset A$. Démontrer les deux inclusions s'appelle raisonner par **double inclusion**.
• $\mathcal{P}(E)$ est l'ensemble des parties de $E$.
:::

:::exemple
Si $E = \{1, 2\}$, alors $\mathcal{P}(E) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$. Les éléments de $\mathcal{P}(E)$ sont eux-mêmes des ensembles : on écrit $\{1\} \in \mathcal{P}(E)$, mais $1 \in E$.
:::

:::definition Opérations
Soient $A$ et $B$ deux parties d'un ensemble $E$.
• **Réunion** $A \cup B$ : les $x$ qui sont dans $A$ **ou** dans $B$.
• **Intersection** $A \cap B$ : les $x$ qui sont dans $A$ **et** dans $B$.
• **Complémentaire** $\overline{A} = E \setminus A$ : les $x$ de $E$ qui **ne sont pas** dans $A$.
• **Différence** $A \setminus B = A \cap \overline{B}$.
• **Produit** $E \times F$ : les couples $(x, y)$ avec $x \in E$ et $y \in F$.
:::

Les opérations se distribuent l'une sur l'autre :
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C),$$
$$A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$

:::theoreme Lois de De Morgan
$$\overline{A \cup B} = \overline{A} \cap \overline{B} \qquad \text{et} \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}.$$
:::

:::demonstration
Soit $x \in E$.
1. $x \in \overline{A \cup B}$ signifie : non ($x \in A$ ou $x \in B$).
2. D'après la partie 1, cela équivaut à : $x \notin A$ **et** $x \notin B$.
3. C'est exactement $x \in \overline{A} \cap \overline{B}$. La première égalité est démontrée ; la seconde se démontre de la même façon.
:::

:::exemple
Dans $E = \{1, 2, 3, 4, 5, 6\}$, soient $A = \{1, 2, 3\}$ et $B = \{3, 4\}$.

$A \cup B = \{1, 2, 3, 4\}$, donc $\overline{A \cup B} = \{5, 6\}$. De l'autre côté, $\overline{A} \cap \overline{B} = \{4, 5, 6\} \cap \{1, 2, 5, 6\} = \{5, 6\}$ : on trouve le même ensemble.
:::`
      },
      {
        title: r`5. Applications : injection, surjection, bijection`,
        content: r`Une **application** $f : E \to F$ associe à chaque $x$ de $E$ **un seul** élément $f(x)$ de $F$. Si $y = f(x)$, on dit que $y$ est l'image de $x$ et que $x$ est **un antécédent** de $y$.

Un élément $y$ de $F$ peut avoir zéro, un ou plusieurs antécédents. C'est ce nombre qu'on étudie.

:::definition
• $f$ est **injective** si tout $y \in F$ a **au plus** un antécédent :
$$\forall x, x' \in E,\quad f(x) = f(x') \implies x = x'.$$
• $f$ est **surjective** si tout $y \in F$ a **au moins** un antécédent :
$$\forall y \in F,\ \exists x \in E,\quad y = f(x).$$
• $f$ est **bijective** si tout $y \in F$ a **exactement** un antécédent.
:::

<svg class="geo-svg-figure" viewBox="0 0 480 210" width="480" height="210" style="width:100%; max-width:480px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois diagrammes à flèches. Injection : trois éléments ont trois images différentes et un élément d’arrivée reste sans antécédent. Surjection : quatre éléments vers trois, chaque élément d’arrivée est atteint et l’un l’est deux fois. Bijection : trois éléments vers trois, chacun atteint une seule fois." xmlns="http://www.w3.org/2000/svg"><defs><marker id="log-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker></defs><ellipse cx="32" cy="95" rx="22" ry="74" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><ellipse cx="120" cy="95" rx="22" ry="74" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="32" y1="61" x2="114" y2="44" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="32" y1="95" x2="114" y2="78" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="32" y1="129" x2="114" y2="146" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><circle cx="32" cy="61" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="32" cy="95" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="32" cy="129" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="120" cy="44" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="120" cy="78" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="120" cy="112" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="120" cy="146" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><ellipse cx="196" cy="95" rx="22" ry="74" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><ellipse cx="284" cy="95" rx="22" ry="74" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="196" y1="44" x2="278" y2="61" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="196" y1="78" x2="278" y2="95" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="196" y1="112" x2="278" y2="95" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="196" y1="146" x2="278" y2="129" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><circle cx="196" cy="44" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="196" cy="78" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="196" cy="112" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="196" cy="146" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="284" cy="61" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="284" cy="95" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="284" cy="129" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><ellipse cx="360" cy="95" rx="22" ry="74" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><ellipse cx="448" cy="95" rx="22" ry="74" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="360" y1="61" x2="442" y2="95" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="360" y1="95" x2="442" y2="61" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><line x1="360" y1="129" x2="442" y2="129" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#log-b)"/><circle cx="360" cy="61" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="360" cy="95" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="360" cy="129" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="448" cy="61" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="448" cy="95" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="448" cy="129" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="76" y="190" fill="var(--text-main, #0f172a)" text-anchor="middle">Injection</text><text x="76" y="206" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-weight="400">au plus une flèche</text><text x="240" y="190" fill="var(--text-main, #0f172a)" text-anchor="middle">Surjection</text><text x="240" y="206" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-weight="400">au moins une flèche</text><text x="404" y="190" fill="var(--text-main, #0f172a)" text-anchor="middle">Bijection</text><text x="404" y="206" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-weight="400">exactement une</text></g></svg>

:::exemple La même formule, trois réponses
On considère $x \mapsto x^2$.
• De $\mathbb{R}$ dans $\mathbb{R}$ : ni injective ($(-1)^2 = 1^2$), ni surjective ($-1$ n'a pas d'antécédent).
• De $[0 ; +\infty[$ dans $\mathbb{R}$ : injective, mais pas surjective.
• De $[0 ; +\infty[$ dans $[0 ; +\infty[$ : bijective.

Les ensembles de départ et d'arrivée font donc partie de l'application.
:::

:::definition Application réciproque
Si $f : E \to F$ est bijective, $f^{-1} : F \to E$ associe à chaque $y$ son unique antécédent. Elle vérifie $f^{-1} \circ f = \text{Id}_E$ et $f \circ f^{-1} = \text{Id}_F$.
:::

:::definition Image directe, image réciproque
• Pour $A \subset E$ : $f(A) = \{f(x) \mid x \in A\}$.
• Pour $B \subset F$ : $f^{-1}(B) = \{x \in E \mid f(x) \in B\}$. Cette notation a un sens **même si $f$ n'est pas bijective**.
:::

:::exemple
Pour $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$ : $f([-1 ; 2]) = [0 ; 4]$ et $f^{-1}([1 ; 4]) = [-2 ; -1] \cup [1 ; 2]$.
:::

:::propriete Composition
Soient $f : E \to F$ et $g : F \to G$.
• Si $g \circ f$ est injective, alors $f$ est injective.
• Si $g \circ f$ est surjective, alors $g$ est surjective.
:::

:::demonstration
1. On suppose $g \circ f$ injective. Si $f(x) = f(x')$, alors $g(f(x)) = g(f(x'))$, donc $x = x'$. Ainsi $f$ est injective.
2. On suppose $g \circ f$ surjective. Soit $z \in G$. Il existe $x$ tel que $z = g(f(x))$ : l'élément $f(x)$ est un antécédent de $z$ par $g$.
:::

:::question A-t-on toujours $f(A \cap B) = f(A) \cap f(B)$ ?
Non, on a seulement $f(A \cap B) \subset f(A) \cap f(B)$. Avec $f(x) = x^2$, $A = \{-1\}$ et $B = \{1\}$ : $A \cap B$ est vide, donc $f(A \cap B) = \emptyset$, alors que $f(A) \cap f(B) = \{1\}$. L'égalité est vraie si $f$ est injective.
:::`
      },
      {
        title: r`6. Classer et comparer : relations d'équivalence et d'ordre`,
        content: r`:::idee
Une relation d'équivalence range dans un même paquet les éléments qu'on accepte de confondre. Une relation d'ordre permet de comparer les éléments.
:::

:::definition Relation d'équivalence
Une relation $\sim$ sur $E$ est une **relation d'équivalence** si elle est :
• **réflexive** : $x \sim x$ ;
• **symétrique** : si $x \sim y$, alors $y \sim x$ ;
• **transitive** : si $x \sim y$ et $y \sim z$, alors $x \sim z$.

La **classe** de $x$ est $\overline{x} = \{y \in E \mid y \sim x\}$. L'ensemble des classes est l'**ensemble quotient** $E/{\sim}$.
:::

:::exemple Congruence modulo 3
Sur $\mathbb{Z}$, on pose $a \sim b$ si $3$ divise $b - a$. Il y a trois classes, une par reste possible :
• $\overline{0} = \{\dots, -3, 0, 3, 6, \dots\}$ ;
• $\overline{1} = \{\dots, -2, 1, 4, 7, \dots\}$ ;
• $\overline{2} = \{\dots, -1, 2, 5, 8, \dots\}$.

Plus généralement, la congruence modulo $n$ a $n$ classes. Le quotient se note $\mathbb{Z}/n\mathbb{Z}$.
:::

:::theoreme
Les classes d'équivalence forment une **partition** de $E$ : elles sont non vides, leur réunion est $E$, et deux classes différentes n'ont aucun élément commun.
:::

:::demonstration
1. $x \sim x$, donc $x \in \overline{x}$. Aucune classe n'est vide et leur réunion est $E$.
2. Supposons que $\overline{x}$ et $\overline{y}$ ont un élément commun $z$. Alors $z \sim x$ et $z \sim y$, donc $x \sim y$ (symétrie, puis transitivité).
3. Si $t \in \overline{x}$, alors $t \sim x$ et $x \sim y$, donc $t \sim y$. Ainsi $\overline{x} \subset \overline{y}$.
4. En échangeant les rôles de $x$ et $y$, on obtient $\overline{x} = \overline{y}$. Deux classes sont donc égales ou disjointes.
:::

:::remarque Les nombres sont des classes
La fraction $\frac{1}{2}$ s'écrit aussi $\frac{2}{4}$. On construit ainsi $\mathbb{Q}$ : c'est le quotient de $\mathbb{Z} \times \mathbb{Z}^*$ par la relation $(p, q) \sim (p', q')$ si $pq' = p'q$.

De même, $\mathbb{Z}$ est le quotient de $\mathbb{N}^2$ par $(a, b) \sim (a', b')$ si $a + b' = a' + b$ ; la classe de $(a, b)$ représente $a - b$. La construction de $\mathbb{R}$, plus délicate, est admise.
:::

:::demonstration de la transitivité, pour la relation qui définit $\mathbb{Q}$
1. On suppose $pq' = p'q$ et $p'q'' = p''q'$.
2. On multiplie la première égalité par $q''$ : $pq'q'' = p'qq''$. Avec la seconde, $p'q''q = p''q'q$.
3. Donc $q'(pq'' - p''q) = 0$. Comme $q' \neq 0$, on obtient $pq'' = p''q$.
:::

:::definition Relation d'ordre
Une relation $\preceq$ sur $E$ est une **relation d'ordre** si elle est réflexive, transitive et **antisymétrique** : si $x \preceq y$ et $y \preceq x$, alors $x = y$.

L'ordre est **total** si deux éléments sont toujours comparables, **partiel** sinon.
:::

:::exemple
• $\le$ sur $\mathbb{R}$ est un ordre total.
• « $a$ divise $b$ » sur $\mathbb{N}^*$ est un ordre partiel : $2$ et $3$ ne sont pas comparables.
• L'inclusion sur $\mathcal{P}(E)$ est un ordre partiel dès que $E$ a au moins deux éléments.
:::

:::definition Majorant, plus grand élément, borne supérieure
Soit $A \subset E$.
• $M$ est un **majorant** de $A$ si $a \preceq M$ pour tout $a \in A$.
• Un majorant qui **appartient à $A$** est le **plus grand élément** de $A$. Il est unique.
• La **borne supérieure** de $A$, si elle existe, est le plus petit des majorants.

On définit de même minorant, plus petit élément et borne inférieure (le plus grand des minorants).
:::

:::exemple Deux ordres à connaître
• Pour la divisibilité sur $\mathbb{N}^*$, la borne inférieure de $\{a, b\}$ est $\text{pgcd}(a, b)$ et sa borne supérieure est $\text{ppcm}(a, b)$.
• Pour l'inclusion, la borne inférieure de $\{A, B\}$ est $A \cap B$ et sa borne supérieure est $A \cup B$.
:::`
      },
      {
        title: r`7. Compter les éléments d'un ensemble fini`,
        content: r`Le **cardinal** $|E|$ d'un ensemble fini est son nombre d'éléments. Pour compter, deux questions suffisent souvent : l'ordre compte-t-il ? peut-on répéter ?

On choisit $p$ éléments parmi $n$ :

| Ordre | Répétition | Objet | Nombre |
|:---:|:---:|:---|:---:|
| oui | oui | **liste** (ou application) | $n^p$ |
| oui | non | **arrangement** (ou injection) | $\dfrac{n!}{(n-p)!}$ |
| non | non | **partie** à $p$ éléments | $\binom{n}{p} = \frac{n!}{p!(n-p)!}$ |

Un arrangement de tous les éléments ($p = n$) est une **permutation** : il y en a $n!$.

:::exemple Avec $n = 5$ lettres et $p = 3$
• Mots de $3$ lettres : $5^3 = 125$.
• Mots de $3$ lettres différentes : $5 \times 4 \times 3 = 60$.
• Ensembles de $3$ lettres : $\binom{5}{3} = \frac{60}{3!} = 10$. Chaque ensemble donne $6$ mots différents.
:::

:::propriete Réunion et produit
$$|A \cup B| = |A| + |B| - |A \cap B| \qquad \text{et} \qquad |E \times F| = |E| \times |F|.$$
:::

:::propriete Coefficients binomiaux
• Symétrie : $\binom{n}{p} = \binom{n}{n - p}$.
• Formule de Pascal : $\binom{n}{p} + \binom{n}{p + 1} = \binom{n + 1}{p + 1}$.
:::

:::demonstration de la formule de Pascal
On compte les parties à $p + 1$ éléments d'un ensemble à $n + 1$ éléments, dont on a marqué un élément $a$.
1. Celles qui contiennent $a$ : il reste $p$ éléments à choisir parmi les $n$ autres, soit $\binom{n}{p}$ parties.
2. Celles qui ne contiennent pas $a$ : $\binom{n}{p + 1}$ parties.
3. On additionne : il y en a $\binom{n + 1}{p + 1}$ en tout.
:::

:::theoreme Nombre de parties
Si $|E| = p$, alors $|\mathcal{P}(E)| = 2^p$.
:::

:::demonstration
1. Une partie $A$ est décrite par sa **fonction indicatrice** : elle vaut $1$ sur $A$ et $0$ ailleurs.
2. Chaque application de $E$ dans $\{0, 1\}$ est l'indicatrice d'une seule partie : l'ensemble des $x$ où elle vaut $1$. On a donc une bijection.
3. Il y a $2^p$ applications de $E$ dans $\{0, 1\}$, donc $2^p$ parties.
:::

:::propriete Ensembles finis de même cardinal
Si $|E| = |F|$ est **fini**, pour $f : E \to F$ : $f$ injective $\iff$ $f$ surjective $\iff$ $f$ bijective.
:::

:::question Cette dernière propriété reste-t-elle vraie pour $\mathbb{N}$ ?
Non. L'application $n \mapsto n + 1$ de $\mathbb{N}$ dans $\mathbb{N}$ est injective, mais $0$ n'a pas d'antécédent. L'hypothèse « fini » est indispensable.
:::`
      },
      {
        title: r`8. Sommes, produits et formule du binôme`,
        content: r`:::definition
$$\sum_{k=1}^{n} a_k = a_1 + a_2 + \dots + a_n \qquad \text{et} \qquad \prod_{k=1}^{n} a_k = a_1 \times a_2 \times \dots \times a_n.$$
L'indice $k$ est **muet** : on peut le remplacer par une autre lettre. Une somme vide vaut $0$, un produit vide vaut $1$.
:::

:::propriete Trois sommes à connaître
$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \qquad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6},$$
$$\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1).$$
:::

:::exemple
$\displaystyle\sum_{k=0}^{4} 2^k = \frac{1 - 2^5}{1 - 2} = 31$. On vérifie : $1 + 2 + 4 + 8 + 16 = 31$.
:::

**Deux techniques de calcul.** La première est le **changement d'indice** : avec $j = k + 1$, $\displaystyle\sum_{k=0}^{n} a_{k+1} = \sum_{j=1}^{n+1} a_j$. La seconde est le télescopage.

:::propriete Somme télescopique
$$\sum_{k=1}^{n} (a_{k+1} - a_k) = a_{n+1} - a_1.$$
Tous les termes intermédiaires se compensent.
:::

:::exemple
Comme $\dfrac{1}{k(k+1)} = \dfrac{1}{k} - \dfrac{1}{k+1}$, on obtient $\displaystyle\sum_{k=1}^{n} \frac{1}{k(k+1)} = 1 - \frac{1}{n+1} = \frac{n}{n+1}$.
:::

:::propriete Factoriser $a^n - b^n$
$$a^n - b^n = (a - b)\sum_{k=0}^{n-1} a^{n-1-k}\,b^k.$$
Par exemple, $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.
:::

:::theoreme Formule du binôme
Pour tous réels ou complexes $a$ et $b$, et tout $n \in \mathbb{N}$ :
$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}\, a^k\, b^{n-k}.$$
:::

:::demonstration par récurrence sur $n$
1. **Initialisation.** Pour $n = 0$, les deux membres valent $1$.
2. **Hérédité.** On multiplie la formule au rang $n$ par $a + b$ :
$$(a + b)^{n+1} = \sum_{k=0}^{n} \binom{n}{k} a^{k+1} b^{n-k} + \sum_{k=0}^{n} \binom{n}{k} a^{k} b^{n+1-k}.$$
3. Dans la première somme, on pose $j = k + 1$. Le coefficient de $a^j b^{n+1-j}$ pour $1 \le j \le n$ est alors $\binom{n}{j-1} + \binom{n}{j}$.
4. Par la formule de Pascal, il vaut $\binom{n+1}{j}$. Les termes extrêmes $a^{n+1}$ et $b^{n+1}$ ont bien le coefficient $1$. La formule est vraie au rang $n + 1$.
:::

:::exemple
$(1 + x)^4 = 1 + 4x + 6x^2 + 4x^3 + x^4$. Avec $x = 1$ : $\displaystyle\sum_{k=0}^{4} \binom{4}{k} = 2^4 = 16$, le nombre de parties d'un ensemble à $4$ éléments.
:::

:::remarque
La démonstration utilise seulement $ab = ba$. La formule reste donc vraie pour deux matrices carrées **qui commutent** (chapitre L1-MAT).
:::

**Sommes doubles.** On peut changer l'ordre de sommation, à condition de décrire le même ensemble de couples :
$$\sum_{i=1}^{n} \sum_{j=i}^{n} a_{ij} = \sum_{j=1}^{n} \sum_{i=1}^{j} a_{ij}.$$

:::question Combien vaut $\displaystyle\sum_{k=3}^{10} 2$ ?
$16$, car il y a $10 - 3 + 1 = 8$ termes égaux à $2$. De $m$ à $n$, il y a $n - m + 1$ entiers.
:::`
      },
      {
        title: r`9. Groupes, anneaux, corps : le vocabulaire`,
        content: r`:::idee
Les nombres, les matrices et les bijections se calculent avec des règles qui se ressemblent. On donne un nom à ces règles, pour ne démontrer les résultats qu'une fois.
:::

:::definition Groupe
Un **groupe** $(G, *)$ est un ensemble $G$ muni d'une opération qui, à deux éléments de $G$, associe un élément de $G$, avec :
• l'**associativité** : $(x * y) * z = x * (y * z)$ ;
• un élément **neutre** $e$ : $x * e = e * x = x$ ;
• un **symétrique** pour chaque $x$ : un élément $x'$ tel que $x * x' = x' * x = e$.

Si de plus $x * y = y * x$ pour tous $x, y$, le groupe est **commutatif** (ou abélien).
:::

:::exemple
• $(\mathbb{Z}, +)$, $(\mathbb{R}, +)$ et $(\mathbb{R}^*, \times)$ sont des groupes commutatifs.
• Les bijections d'un ensemble $E$ dans lui-même forment un groupe pour $\circ$. Le neutre est $\text{Id}_E$. Il n'est pas commutatif si $E$ a au moins $3$ éléments.
:::

:::contre-exemple
$(\mathbb{N}, +)$ n'est pas un groupe : l'opposé de $2$ n'est pas dans $\mathbb{N}$. $(\mathbb{R}, \times)$ non plus : $0$ n'a pas d'inverse.
:::

:::propriete Sous-groupe
Une partie $H$ de $G$ est un **sous-groupe** si et seulement si :
1. $e \in H$ ;
2. pour tous $x, y \in H$, $x * y' \in H$, où $y'$ est le symétrique de $y$.

$H$ est alors lui-même un groupe pour la même opération.
:::

:::exemple
Les multiples de $3$ forment un sous-groupe de $(\mathbb{Z}, +)$ : $0 = 3 \times 0$ et $3a - 3b = 3(a - b)$. On le note $3\mathbb{Z}$.
:::

:::definition Anneau et corps
• Un **anneau** $(A, +, \times)$ est un groupe commutatif pour $+$, avec une multiplication associative, un neutre $1$ et la distributivité de $\times$ sur $+$.
• Un **corps** est un anneau commutatif où $1 \neq 0$ et où tout élément **non nul** a un inverse.
:::

| Ensemble | Structure |
|:---|:---|
| $\mathbb{Z}$, polynômes $\mathbb{R}[X]$ | anneaux commutatifs, pas des corps |
| $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ | corps |
| matrices $\mathcal{M}_n(\mathbb{R})$, $n \ge 2$ | anneau non commutatif |

:::question Pourquoi $\mathbb{Z}$ n'est-il pas un corps ?
L'entier $2$ est non nul, mais son inverse $\frac{1}{2}$ n'est pas dans $\mathbb{Z}$. Seuls $1$ et $-1$ ont un inverse dans $\mathbb{Z}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Démontrer qu\'une application est bijective et déterminer sa réciproque',
        example: r`Soit $f : \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}$ définie par $f(x) = \dfrac{3x - 1}{x - 2}$. Montrer que $f$ est bien définie et bijective, puis donner $f^{-1}$.`,
        steps: [
          r`**L'application est bien définie.** Si $f(x) = 3$, alors $3x - 1 = 3x - 6$, soit $-1 = -6$ : impossible. Donc $f(x)$ est toujours dans $\mathbb{R} \setminus \{3\}$.`,
          r`**Fixer $y$ à l'arrivée.** Soit $y \neq 3$. On résout $f(x) = y$, d'inconnue $x \neq 2$ : $3x - 1 = y(x - 2)$ équivaut à $x(y - 3) = 2y - 1$.`,
          r`**Résoudre.** Comme $y \neq 3$, il y a une seule solution : $x = \dfrac{2y - 1}{y - 3}$.`,
          r`**Vérifier qu'elle est dans l'ensemble de départ.** Si $x = 2$, alors $2y - 1 = 2y - 6$ : impossible. Donc $x \neq 2$.`,
          r`**Conclure.** Tout $y$ a exactement un antécédent : $f$ est bijective et $f^{-1}(y) = \dfrac{2y - 1}{y - 3}$.`,
          r`**Contrôler.** $f(0) = \frac{1}{2}$, et $f^{-1}\left(\frac{1}{2}\right) = \dfrac{0}{-5/2} = 0$.`
        ]
      },
      {
        title: 'Méthode : Rédiger une démonstration par récurrence',
        example: r`Montrer que, pour tout $n \ge 1$, $\displaystyle\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$.`,
        steps: [
          r`**Annoncer la propriété.** Pour $n \ge 1$, on note $P(n)$ : « $\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$ ».`,
          r`**Initialisation.** Pour $n = 1$, le membre de gauche vaut $1$ et celui de droite $\frac{1 \times 2 \times 3}{6} = 1$. $P(1)$ est vraie.`,
          r`**Hérédité : supposer.** Soit $n \ge 1$ tel que $P(n)$ soit vraie. On isole le dernier terme :
$$\sum_{k=1}^{n+1} k^2 = \frac{n(n+1)(2n+1)}{6} + (n+1)^2.$$`,
          r`**Hérédité : calculer.** On factorise par $\frac{n+1}{6}$ :
$$\frac{(n+1)(2n^2 + 7n + 6)}{6} = \frac{(n+1)(n+2)(2n+3)}{6}.$$
C'est la formule au rang $n + 1$ : $P(n + 1)$ est vraie.`,
          r`**Conclusion.** Par récurrence, $P(n)$ est vraie pour tout $n \ge 1$. Contrôle pour $n = 3$ : $1 + 4 + 9 = 14$ et $\frac{3 \times 4 \times 7}{6} = 14$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une égalité d\'ensembles',
        example: r`Soit $f : E \to F$ et $A, B$ deux parties de $E$. Montrer que $f(A \cup B) = f(A) \cup f(B)$.`,
        steps: [
          r`**Première inclusion.** Soit $y \in f(A \cup B)$. Il existe $x \in A \cup B$ tel que $y = f(x)$. Si $x \in A$, alors $y \in f(A)$ ; sinon $x \in B$ et $y \in f(B)$. Dans les deux cas, $y \in f(A) \cup f(B)$.`,
          r`**Seconde inclusion.** Soit $y \in f(A) \cup f(B)$. Si $y \in f(A)$, alors $y = f(x)$ avec $x \in A \subset A \cup B$, donc $y \in f(A \cup B)$. Le cas $y \in f(B)$ se traite de la même façon.`,
          r`**Conclusion.** Les deux inclusions sont vraies, donc les deux ensembles sont égaux.`
        ]
      },
      {
        title: 'Méthode : Étudier une relation d\'équivalence',
        example: r`Sur $\mathbb{R}$, on pose $x \sim y$ si $x^2 - x = y^2 - y$. Montrer que c'est une relation d'équivalence et décrire la classe de $x$.`,
        steps: [
          r`**Réflexivité.** $x^2 - x = x^2 - x$, donc $x \sim x$.`,
          r`**Symétrie.** Si $x^2 - x = y^2 - y$, alors $y^2 - y = x^2 - x$, donc $y \sim x$.`,
          r`**Transitivité.** Si $x^2 - x = y^2 - y$ et $y^2 - y = z^2 - z$, alors $x^2 - x = z^2 - z$, donc $x \sim z$.`,
          r`**Classe de $x$.** On résout $y^2 - y = x^2 - x$, d'inconnue $y$ : $(y - x)(y + x - 1) = 0$, donc $y = x$ ou $y = 1 - x$.`,
          r`**Conclusion.** $\overline{x} = \{x\,;\,1 - x\}$. Chaque classe a deux éléments, sauf celle de $\frac{1}{2}$, qui n'en a qu'un. Contrôle : $\overline{0} = \{0\,;\,1\}$, et $0^2 - 0 = 1^2 - 1$.`
        ]
      },
      {
        title: 'Méthode : Raisonner par analyse-synthèse',
        example: r`Montrer que toute fonction $f : \mathbb{R} \to \mathbb{R}$ s'écrit d'une seule façon $f = p + i$, avec $p$ paire et $i$ impaire.`,
        steps: [
          r`**Analyse : supposer que $p$ et $i$ existent.** Pour tout $x$ : $f(x) = p(x) + i(x)$ et $f(-x) = p(x) - i(x)$.`,
          r`**En déduire les seules possibilités.** En ajoutant et en retranchant : $p(x) = \dfrac{f(x) + f(-x)}{2}$ et $i(x) = \dfrac{f(x) - f(-x)}{2}$. Il y a donc **au plus** une solution.`,
          r`**Synthèse : vérifier que ces fonctions conviennent.** $p(-x) = p(x)$, $i(-x) = -i(x)$ et $p(x) + i(x) = f(x)$.`,
          r`**Conclusion.** La décomposition existe et elle est unique. Exemple : pour $f = \exp$, $p = \cosh$ et $i = \sinh$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme',
        example: r`Calculer $S_n = \displaystyle\sum_{k=1}^{n} (2k - 1)$, puis $T_n = \displaystyle\sum_{k=1}^{n} \ln\left(1 + \frac{1}{k}\right)$.`,
        steps: [
          r`**Chercher une somme connue.** Par linéarité, $S_n = 2\displaystyle\sum_{k=1}^{n} k - \sum_{k=1}^{n} 1 = n(n + 1) - n = n^2$.`,
          r`**Sinon, chercher une différence.** $\ln\left(1 + \frac{1}{k}\right) = \ln\left(\frac{k+1}{k}\right) = \ln(k + 1) - \ln(k)$.`,
          r`**Télescoper.** $T_n = \ln(n + 1) - \ln(1) = \ln(n + 1)$.`,
          r`**Contrôler avec un petit $n$.** Pour $n = 3$ : $S_3 = 1 + 3 + 5 = 9 = 3^2$. Pour $n = 1$ : $T_1 = \ln 2$.`
        ]
      }
    ],
    traps: [
      r`On ne peut pas échanger $\forall x,\ \exists y$ et $\exists y,\ \forall x$. Dans le second cas, $y$ ne dépend pas de $x$.`,
      r`La négation de $P \implies Q$ est « $P$ et non $Q$ ». Ce n'est pas une implication.`,
      r`Une récurrence sans initialisation ne prouve rien.`,
      r`Dans l'hérédité, on suppose $P(n)$ pour **un** $n$ fixé, pas « pour tout $n$ » : sinon, on suppose déjà le résultat.`,
      r`On a seulement $f(A \cap B) \subset f(A) \cap f(B)$, avec égalité si $f$ est injective.`,
      r`Pour la surjectivité, il faut vérifier que l'antécédent trouvé est bien dans l'ensemble de départ.`,
      r`La notation $f^{-1}(B)$ ne suppose pas que $f$ est bijective.`,
      r`$\binom{n}{p}$ compte des **ensembles**, sans ordre. Si l'ordre compte, on multiplie par $p!$.`
    ],
    recap: [
      r`Pour nier : on échange $\forall$ et $\exists$, « et » et « ou », puis on nie la fin.`,
      r`$P \implies Q$ équivaut à sa contraposée $\text{non } Q \implies \text{non } P$, pas à sa réciproque.`,
      r`Récurrence : initialisation, hérédité, conclusion.`,
      r`$A = B$ si et seulement si $A \subset B$ et $B \subset A$.`,
      r`Injective : au plus un antécédent. Surjective : au moins un. Bijective : exactement un.`,
      r`Équivalence : réflexive, symétrique, transitive. Ordre : réflexive, antisymétrique, transitive.`,
      r`Listes : $n^p$. Arrangements : $\frac{n!}{(n-p)!}$. Parties à $p$ éléments : $\binom{n}{p}$. Toutes les parties : $2^n$.`,
      r`$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}$ si $ab = ba$.`,
      r`Un groupe : opération associative, neutre, symétrique pour chaque élément.`
    ],
    flashcards: [
      { q: r`Écrire la négation de « $\forall \varepsilon > 0,\ \exists \eta > 0,\ \forall x \in \mathbb{R},\ |x| < \eta \implies |f(x)| < \varepsilon$ ».`, a: r`$\exists \varepsilon > 0,\ \forall \eta > 0,\ \exists x \in \mathbb{R},\ |x| < \eta \text{ et } |f(x)| \ge \varepsilon$.` },
      { q: r`Comment démontre-t-on qu'une application $f : E \to F$ est surjective ?`, a: r`On fixe un $y \in F$ quelconque et on trouve au moins un $x \in E$ tel que $f(x) = y$.` },
      { q: r`Comment démontre-t-on qu'une application $f$ est injective ?`, a: r`On suppose $f(x) = f(x')$ et on montre que $x = x'$.` },
      { q: r`Énoncer le principe de récurrence forte.`, a: r`Si $P(n_0)$ est vraie et si, pour tout $n \ge n_0$, $P(n_0), \dots, P(n)$ réunies entraînent $P(n+1)$, alors $P(n)$ est vraie pour tout $n \ge n_0$.` },
      { q: r`Quelles propriétés définissent une relation d'équivalence ? une relation d'ordre ?`, a: r`Équivalence : réflexive, symétrique, transitive. Ordre : réflexive, antisymétrique, transitive.` },
      { q: r`Combien un ensemble à $n$ éléments a-t-il de parties ? de parties à $p$ éléments ?`, a: r`$2^n$ parties, dont $\binom{n}{p} = \frac{n!}{p!\,(n-p)!}$ à $p$ éléments ($0 \le p \le n$).` },
      { q: r`Énoncer les lois de De Morgan pour deux parties $A$ et $B$ d'un ensemble $E$.`, a: r`$\overline{A \cup B} = \overline{A} \cap \overline{B}$ et $\overline{A \cap B} = \overline{A} \cup \overline{B}$.` },
      { q: r`Si $g \circ f$ est bijective, que peut-on dire de $f$ et de $g$ ?`, a: r`$f$ est injective et $g$ est surjective, sans plus en général.` },
      { q: r`Que vaut $\displaystyle\sum_{k=1}^{n} (a_{k+1} - a_k)$ ?`, a: r`$a_{n+1} - a_1$ : c'est une somme télescopique.` },
      { q: r`Comment vérifier que $H$ est un sous-groupe de $(G, *)$ ?`, a: r`Le neutre est dans $H$ et, pour tous $x, y \in H$, $x * y'$ est dans $H$, où $y'$ est le symétrique de $y$.` }
    ]
  };
})();
