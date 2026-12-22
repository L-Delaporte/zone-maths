/**
 * Cours veto-11 : probabilités et variables aléatoires discrètes. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-11'] = {
    title: 'VB-11 : Probabilités et variables aléatoires discrètes',
    domain: 'Probabilités et statistique',
    intro: r`Un test de dépistage revient positif sur une vache. Est-elle malade ? Le test est « fiable à $95\,\%$ », et pourtant la réponse est souvent : probablement pas.

**La question du chapitre :** comment raisonner juste quand le hasard intervient, puis résumer un phénomène aléatoire par quelques nombres ?

C'est le chapitre le plus important pour le concours. Prends le temps de nommer les événements avant de calculer.`,
    prerequis: [{ id: 'veto-01', pour: 'le dénombrement et la formule du binôme' }, { id: 'veto-03', pour: 'les séries géométriques et exponentielle' }],
    objectives: [
      'Calculer avec les probabilités conditionnelles, les probabilités totales et la formule de Bayes.',
      'Reconnaître des événements ou des variables indépendants.',
      'Calculer une espérance et une variance, et majorer une probabilité.',
      'Reconnaître les lois usuelles et les utiliser.',
      'Étudier un couple : lois marginales et conditionnelles, covariance.',
      'Trouver la loi d\'une somme, d\'un maximum ou d\'un minimum.',
      'Simuler une expérience aléatoire en Python.'
    ],
    keyPoints: [
      {
        title: '1. Événements et probabilités',
        content: r`L'ensemble des résultats possibles se note $\Omega$. Un **événement** est un ensemble de résultats. $A \cap B$ se lit « $A$ et $B$ », $A \cup B$ « $A$ ou $B$ », et $\overline A$ est le contraire de $A$.

:::definition Probabilité
Une probabilité associe à chaque événement un nombre de $[0 ; 1]$, avec $P(\Omega) = 1$. Si des événements $A_0, A_1, A_2, \dots$ sont deux à deux incompatibles (jamais réalisés ensemble) :
$$P\left(\bigcup_{n=0}^{+\infty} A_n\right) = \sum_{n=0}^{+\infty} P(A_n)$$
:::

:::propriete Règles de calcul
• $P(\overline A) = 1 - P(A)$.
• Si $A \subset B$, alors $P(A) \le P(B)$.
• $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
• Si $\Omega$ est fini et si tous les résultats ont la même probabilité, $P(A) = \dfrac{\text{card}(A)}{\text{card}(\Omega)}$.
:::

:::exemple
Dans un lot de $10$ chatons dont $4$ femelles, on en choisit $3$ au hasard. La probabilité de n'avoir aucune femelle est $\dfrac{\binom{6}{3}}{\binom{10}{3}} = \dfrac{20}{120} = \dfrac{1}{6}$. Celle d'en avoir au moins une est $\dfrac{5}{6}$.
:::

:::definition Négligeable, presque sûr
$A$ est **négligeable** si $P(A) = 0$, **presque sûr** si $P(A) = 1$. Avec une infinité de résultats, un événement négligeable n'est pas toujours impossible : ne jamais obtenir pile en lançant sans fin une pièce, par exemple.
:::

:::definition Système complet d'événements
C'est une famille finie, ou une suite, d'événements deux à deux incompatibles dont la réunion est $\Omega$ : il s'en réalise exactement un. Si l'on sait seulement que la somme de leurs probabilités vaut $1$, on parle de système **quasi-complet**. Les formules sont les mêmes.
:::

:::remarque Hors programme
Si $(A_n)$ est une suite croissante d'événements, $P\left(\bigcup_n A_n\right) = \lim P(A_n)$. Ce résultat, la continuité monotone, n'est pas exigible : un énoncé qui s'en sert doit le rappeler.
:::`
      },
      {
        title: '2. Raisonner par étapes : conditionnement et formule de Bayes',
        content: r`:::definition Probabilité conditionnelle
Si $P(B) > 0$, la probabilité de $A$ sachant $B$ est $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$. On ne regarde plus que les cas où $B$ est réalisé. $P_B$ est elle-même une probabilité.
:::

:::theoreme Probabilités composées
$P(A \cap B) = P(A)P_A(B)$. Pour trois événements :
$$P(A \cap B \cap C) = P(A)\,P_A(B)\,P_{A \cap B}(C)$$
et ainsi de suite, tant que les conditionnements ont un sens.
:::

:::theoreme Probabilités totales
Si $(A_i)$ est un système complet ou quasi-complet, fini ou infini :
$$P(B) = \sum_i P(A_i)P_{A_i}(B)$$
avec la convention $P(A_i)P_{A_i}(B) = 0$ quand $P(A_i) = 0$.
:::

:::theoreme Formule de Bayes
$$P_B(A_j) = \frac{P(A_j)P_{A_j}(B)}{\sum_i P(A_i)P_{A_i}(B)}$$
:::

Elle « retourne » le conditionnement : on connaît la probabilité du symptôme sachant la cause, on cherche celle de la cause sachant le symptôme.

:::exemple Un test de dépistage
Une maladie touche $2\,\%$ d'un cheptel. Le test est positif chez $95\,\%$ des malades et chez $10\,\%$ des sains.

<svg class="geo-svg-figure" viewBox="0 0 430 224" width="430" height="224" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre pondéré. Première étape : M avec la probabilité 0,02 et son contraire avec 0,98. Depuis M : T avec 0,95 et son contraire avec 0,05. Depuis le contraire de M : T avec 0,1 et son contraire avec 0,9. Les deux chemins qui mènent à T sont en rouge." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="112" x2="145" y2="58" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="20" y1="112" x2="145" y2="166" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="180" y1="54" x2="300" y2="28" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="180" y1="58" x2="300" y2="84" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><line x1="180" y1="164" x2="300" y2="138" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="180" y1="168" x2="300" y2="194" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><text x="162" y="62" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">M</text><text x="162" y="172" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">M</text><line x1="155" y1="156" x2="169" y2="156" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><text x="316" y="34" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">T</text><text x="316" y="92" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">T</text><line x1="309" y1="76" x2="323" y2="76" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><text x="316" y="144" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">T</text><text x="316" y="202" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">T</text><line x1="309" y1="186" x2="323" y2="186" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><text x="70" y="76" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,02</text><text x="70" y="160" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,98</text><text x="238" y="32" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,95</text><text x="238" y="92" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,05</text><text x="238" y="140" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,1</text><text x="238" y="200" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,9</text><text x="336" y="34" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">0,019</text><text x="336" y="144" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">0,098</text></svg>

La formule des probabilités totales donne $P(T) = 0{,}019 + 0{,}098 = 0{,}117$. Puis $P_T(M) = \dfrac{0{,}019}{0{,}117} \approx 0{,}16$.
:::

:::idee Avec des nombres entiers
Sur $1\,000$ animaux, $20$ sont malades, dont $19$ positifs. Parmi les $980$ sains, $98$ sont positifs à tort. Sur $117$ positifs, seuls $19$ sont malades : les sains sont tellement plus nombreux que leurs erreurs dominent.
:::

:::attention
Un arbre aide à trouver le calcul, il ne le justifie pas. Sur ta copie, nomme les événements, cite le système complet et le nom de la formule.
:::`
      },
      {
        title: '3. Indépendance : quand une information n\'apprend rien',
        content: r`:::definition
$A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A)P(B)$. Si $P(B) > 0$, cela équivaut à $P_B(A) = P(A)$ : savoir que $B$ est réalisé ne change rien pour $A$.
:::

Si $A$ et $B$ sont indépendants, $A$ et $\overline B$ le sont aussi.

:::definition Indépendance mutuelle
$A_1, \dots, A_n$ sont mutuellement indépendants si, pour **tout** choix de plusieurs d'entre eux, la probabilité de leur intersection est le produit de leurs probabilités.
:::

:::contre-exemple Deux à deux ne suffit pas
On lance deux pièces équilibrées. $A$ : « la première donne pile » ; $B$ : « la seconde donne pile » ; $C$ : « les deux donnent le même résultat ».

Pris deux à deux, ils sont indépendants : chaque intersection a pour probabilité $\dfrac{1}{4}$. Mais $P(A \cap B \cap C) = \dfrac{1}{4}$, alors que $P(A)P(B)P(C) = \dfrac{1}{8}$.
:::

:::attention Incompatible n'est pas indépendant
Si $A$ et $B$ sont incompatibles et de probabilités non nulles, savoir que $A$ est réalisé exclut $B$ : c'est une information énorme. Ils ne sont **jamais** indépendants.
:::

:::remarque
Le plus souvent, l'indépendance ne se démontre pas : c'est une **hypothèse** du modèle. Deux animaux d'une même portée ou d'un même box ne sont pas forcément indépendants face à une maladie contagieuse.
:::

:::question On répète 5 fois, de façon indépendante, une expérience qui réussit avec la probabilité 0,2. Probabilité d'au moins un succès ?
On passe par le contraire : $1 - 0{,}8^5 \approx 0{,}67$.
:::`
      },
      {
        title: '4. Décrire une variable aléatoire discrète',
        content: r`Une variable aléatoire $X$ associe un nombre à chaque résultat. Elle est **discrète** si ses valeurs forment un ensemble fini ou peuvent être rangées dans une suite.

:::definition Loi
La loi de $X$ est la donnée de ses valeurs possibles et des probabilités $P(X = x)$. Leur somme vaut $1$.
:::

Les événements $(X = x)$ forment un système complet : on peut leur appliquer la formule des probabilités totales.

:::definition Fonction de répartition
C'est la fonction $F_X : t \mapsto P(X \le t)$, définie sur $\mathbb{R}$. Elle est croissante, tend vers $0$ en $-\infty$ et vers $1$ en $+\infty$. Pour une variable discrète, c'est une fonction en escalier.
:::

:::propriete Retrouver la loi
Si $X$ est à valeurs entières, $P(X = k) = P(X \le k) - P(X \le k - 1)$.
:::

:::exemple
$X$ est le nombre de petits dans une portée, avec $P(X = 1) = 0{,}2$, $P(X = 2) = 0{,}5$, $P(X = 3) = 0{,}3$. Alors $F_X(2{,}4) = P(X \le 2{,}4) = 0{,}2 + 0{,}5 = 0{,}7$.
:::

:::definition Indicatrice
L'indicatrice de l'événement $A$, notée $\mathbb{1}_A$, vaut $1$ si $A$ est réalisé et $0$ sinon.
:::

Les indicatrices servent à **compter** : le nombre d'événements réalisés parmi $A_1, \dots, A_n$ est la somme $\mathbb{1}_{A_1} + \dots + \mathbb{1}_{A_n}$. De plus $\mathbb{1}_{A \cap B} = \mathbb{1}_A\mathbb{1}_B$ et $\mathbb{1}_{\overline A} = 1 - \mathbb{1}_A$.

:::question Peut-on avoir P(X = k) = c/k pour tout entier k ≥ 1 ?
Non : la somme de ces nombres devrait valoir $1$, or la série harmonique $\sum\dfrac{1}{k}$ diverge.
:::`
      },
      {
        title: '5. Résumer une variable : espérance, variance, inégalités',
        content: r`:::definition Espérance
$E(X) = \sum_x xP(X = x)$, si cette série converge absolument. C'est la moyenne des valeurs, pondérée par leurs probabilités.
:::

:::theoreme Propriétés de l'espérance
• **Linéarité** : $E(aX + bY) = aE(X) + bE(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.
• **Croissance** : si $X \le Y$, alors $E(X) \le E(Y)$.
• **Transfert** : $E(u(X)) = \sum_x u(x)P(X = x)$. Pas besoin de la loi de $u(X)$.
• $E(\mathbb{1}_A) = P(A)$.
:::

:::definition Variance et écart-type
$V(X) = E\left((X - E(X))^2\right)$ mesure la dispersion autour de l'espérance. L'écart-type $\sigma(X) = \sqrt{V(X)}$ a la même unité que $X$. Le **moment d'ordre $k$** est $E(X^k)$.
:::

:::theoreme
• **König-Huygens** : $V(X) = E(X^2) - E(X)^2$.
• $V(aX + b) = a^2V(X)$.
• Si $V(X) > 0$, la variable **centrée réduite** $X^* = \dfrac{X - E(X)}{\sigma(X)}$ a pour espérance $0$ et pour variance $1$.
:::

:::exemple La portée de la partie 4
$E(X) = 0{,}2 + 2 \times 0{,}5 + 3 \times 0{,}3 = 2{,}1$ et $E(X^2) = 0{,}2 + 4 \times 0{,}5 + 9 \times 0{,}3 = 4{,}9$. Donc $V(X) = 4{,}9 - 2{,}1^2 = 0{,}49$ et $\sigma(X) = 0{,}7$.
:::

:::theoreme Deux majorations sans connaître la loi
• **Markov** : si $X \ge 0$ a une espérance et si $a > 0$, $P(X \ge a) \le \dfrac{E(X)}{a}$.
• **Bienaymé-Tchebychev** : si $X$ a une variance et si $\varepsilon > 0$, $P(|X - E(X)| \ge \varepsilon) \le \dfrac{V(X)}{\varepsilon^2}$.
:::

:::demonstration
1. **Markov.** On a toujours $X \ge a\mathbb{1}_{(X \ge a)}$ : si $X \ge a$, c'est clair ; sinon, le membre de droite est nul. Par croissance, $E(X) \ge aP(X \ge a)$.
2. **Bienaymé-Tchebychev.** On applique Markov à $(X - E(X))^2 \ge 0$ avec $a = \varepsilon^2$.
:::

:::exemple
Une variable d'espérance $50$ et de variance $16$ s'écarte de $50$ d'au moins $10$ avec une probabilité au plus $\dfrac{16}{100} = 0{,}16$.
:::

:::question Pourquoi V(aX + b) ne dépend-elle pas de b ?
Ajouter $b$ décale toutes les valeurs et la moyenne de la même quantité : les écarts à la moyenne ne changent pas.
:::`
      },
      {
        title: '6. Les lois usuelles et comment les reconnaître',
        content: r`| Loi | Elle compte | $P(X = k)$ | $E(X)$ | $V(X)$ |
| --- | --- | --- | --- | --- |
| Uniforme sur $1, \dots, n$ | un numéro au hasard | $\dfrac{1}{n}$ | $\dfrac{n+1}{2}$ | |
| Bernoulli $\mathcal{B}(p)$ | succès ou échec | $p$ si $k = 1$ | $p$ | $p(1-p)$ |
| Binomiale $\mathcal{B}(n, p)$ | les succès en $n$ essais | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Géométrique $\mathcal{G}(p)$ | le rang du 1er succès | $(1-p)^{k-1}p$, $k \ge 1$ | $\dfrac{1}{p}$ | $\dfrac{1-p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | des événements rares | $e^{-\lambda}\dfrac{\lambda^k}{k!}$, $k \ge 0$ | $\lambda$ | $\lambda$ |

Pour la binomiale et la géométrique, les épreuves doivent être **indépendantes** et de **même probabilité** de succès. La variable certaine, toujours égale à $c$, a pour espérance $c$ et pour variance $0$.

:::demonstration Binomiale : espérance et variance sans calcul
$X$ est la somme de $n$ indicatrices indépendantes, d'espérance $p$ et de variance $p(1-p)$. On additionne : $E(X) = np$ et $V(X) = np(1-p)$.
:::

:::demonstration Géométrique et Poisson : la variance
On calcule d'abord $E(X(X-1))$, puis $V(X) = E(X(X-1)) + E(X) - E(X)^2$.
1. **Géométrique**, avec $q = 1 - p$ : $E(X(X-1)) = pq\sum_{k=2}^{+\infty} k(k-1)q^{k-2} = \dfrac{2pq}{(1-q)^3} = \dfrac{2q}{p^2}$. Donc $V(X) = \dfrac{2q}{p^2} + \dfrac{1}{p} - \dfrac{1}{p^2} = \dfrac{q}{p^2}$.
2. **Poisson** : $E(X(X-1)) = \sum_{k=2}^{+\infty} e^{-\lambda}\dfrac{\lambda^k}{(k-2)!} = \lambda^2$. Donc $V(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$.
:::

:::propriete Absence de mémoire de la loi géométrique
Si $X \sim \mathcal{G}(p)$ avec $0 < p < 1$, alors $P(X > k) = (1-p)^k$, et pour tous entiers $m, n \ge 0$ :
$$P_{(X > m)}(X > m + n) = P(X > n)$$
Avoir déjà échoué $m$ fois ne rapproche pas du succès.
:::

:::theoreme De la binomiale à la loi de Poisson
Si $X_n \sim \mathcal{B}\left(n, \dfrac{\lambda}{n}\right)$, alors pour tout $k$ : $P(X_n = k) \to e^{-\lambda}\dfrac{\lambda^k}{k!}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 430 224" width="430" height="224" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en bâtons des probabilités de 0 à 7 succès. Pour chaque valeur, le bâton de la loi binomiale de paramètres 50 et 0,06 et celui de la loi de Poisson de paramètre 3 ont presque la même hauteur." xmlns="http://www.w3.org/2000/svg"><rect x="45.9" y="161.4" width="16" height="32.6" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="61.8" y="158.2" width="16" height="35.8" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="61.8" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><rect x="88.9" y="89.8" width="16" height="104.2" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="104.8" y="86.5" width="16" height="107.5" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="104.8" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><rect x="131.9" y="31.1" width="16" height="162.9" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="147.9" y="32.7" width="16" height="161.3" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="147.9" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><rect x="175" y="27.6" width="16" height="166.4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="190.9" y="32.7" width="16" height="161.3" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="190.9" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><rect x="218" y="69.2" width="16" height="124.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="233.9" y="73" width="16" height="121" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="233.9" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><rect x="261" y="120.7" width="16" height="73.3" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="276.9" y="121.4" width="16" height="72.6" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="276.9" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><rect x="304" y="158.9" width="16" height="35.1" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="320" y="157.7" width="16" height="36.3" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="320" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><rect x="347.1" y="179.9" width="16" height="14.1" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="363" y="178.4" width="16" height="15.6" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="363" y="212" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">7</text><line x1="36" y1="194" x2="401.7" y2="194" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="36" y1="194" x2="36" y2="21.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="32" y1="122" x2="36" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="28" y="127" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="end">0,1</text><line x1="32" y1="50" x2="36" y2="50" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="28" y="55" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="end">0,2</text><rect x="266" y="16" width="14" height="14" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75"/><rect x="266" y="38" width="14" height="14" fill="var(--fig-orange, #b45309)" fill-opacity="0.75"/><text x="286" y="28" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="start">binomiale (50 ; 0,06)</text><text x="286" y="50" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-orange, #b45309)" text-anchor="start">Poisson (3)</text></svg>

:::demonstration
1. $P(X_n = k) = \dfrac{n(n-1)\cdots(n-k+1)}{n^k} \times \dfrac{\lambda^k}{k!} \times \left(1 - \dfrac{\lambda}{n}\right)^{n} \times \left(1 - \dfrac{\lambda}{n}\right)^{-k}$.
2. $k$ est fixé : le premier et le dernier facteur tendent vers $1$.
3. $n\ln\left(1 - \dfrac{\lambda}{n}\right) \to -\lambda$, donc $\left(1 - \dfrac{\lambda}{n}\right)^n \to e^{-\lambda}$.
:::

On remplace donc $\mathcal{B}(n, p)$ par $\mathcal{P}(np)$ quand $n$ est grand et $p$ petit. L'énoncé donne le critère à utiliser.

:::exemple Mutations rares
$1\,000$ cellules mutent chacune avec la probabilité $0{,}002$. Le nombre de mutations suit à peu près $\mathcal{P}(2)$. La probabilité qu'il n'y en ait aucune est environ $e^{-2} \approx 0{,}135$ ; la valeur exacte est $0{,}998^{1000} \approx 0{,}135$.
:::

:::remarque Hors programme
La variance de la loi uniforme sur $1, \dots, n$ est $\dfrac{n^2 - 1}{12}$. Elle n'est pas à connaître : on la recalcule.
:::`
      },
      {
        title: '7. Deux variables à la fois : couples et covariance',
        content: r`:::definition Loi conjointe, lois marginales
La loi conjointe de $(X, Y)$ est donnée par les $P(X = x, Y = y)$. On la présente dans un tableau. Les lois **marginales** s'obtiennent en additionnant les lignes ou les colonnes :
$$P(X = x) = \sum_y P(X = x, Y = y)$$
:::

:::definition Loi conditionnelle
Pour $P(Y = y) > 0$, la loi de $X$ sachant $(Y = y)$ est donnée par
$$P_{(Y=y)}(X = x) = \frac{P(X = x, Y = y)}{P(Y = y)}$$
:::

:::exemple Lire un tableau
| | $Y = 0$ | $Y = 1$ | total |
| --- | --- | --- | --- |
| $X = 0$ | $0{,}4$ | $0{,}1$ | $0{,}5$ |
| $X = 1$ | $0{,}2$ | $0{,}3$ | $0{,}5$ |
| total | $0{,}6$ | $0{,}4$ | $1$ |

Sachant $Y = 1$, $X$ vaut $1$ avec la probabilité $\dfrac{0{,}3}{0{,}4} = 0{,}75$.
:::

:::definition Indépendance
$X$ et $Y$ sont indépendantes si $P(X = x, Y = y) = P(X = x)P(Y = y)$ pour **tous** $x$ et $y$. Alors $u(X)$ et $v(Y)$ le sont aussi.
:::

:::definition Covariance
$\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Pour des variables finies, on calcule $E(XY)$ avec le transfert :
$$E(u(X, Y)) = \sum_x\sum_y u(x, y)P(X = x, Y = y)$$
:::

:::theoreme
• $V(X + Y) = V(X) + V(Y) + 2\,\text{Cov}(X, Y)$.
• Si $X$ et $Y$ sont indépendantes : $E(XY) = E(X)E(Y)$, $\text{Cov}(X, Y) = 0$ et $V(X + Y) = V(X) + V(Y)$.
:::

:::contre-exemple Covariance nulle, variables dépendantes
$X$ vaut $-1$, $0$ ou $1$ avec la probabilité $\dfrac{1}{3}$, et $Y = X^2$. Alors $E(X) = 0$ et $E(XY) = E(X^3) = 0$ : la covariance est nulle. Pourtant $P(X = 0, Y = 1) = 0$, alors que $P(X = 0)P(Y = 1) = \dfrac{2}{9}$.
:::

:::question Comment prouver que deux variables ne sont pas indépendantes ?
Il suffit d'**un seul** couple $(x, y)$ où l'égalité échoue. Un zéro dans le tableau, avec une ligne et une colonne non nulles, suffit.
:::`
      },
      {
        title: '8. Loi d\'une somme, d\'un maximum, d\'un minimum',
        content: r`Pour trouver la loi de $Z = u(X, Y)$, on regroupe tous les couples qui donnent la même valeur.

:::propriete Somme de variables à valeurs dans ℕ
$$P(X + Y = n) = \sum_{k=0}^{n} P(X = k, Y = n - k)$$
Si $X$ et $Y$ sont indépendantes, chaque terme vaut $P(X = k)P(Y = n - k)$.
:::

:::theoreme Deux sommes à connaître
On suppose $X$ et $Y$ **indépendantes**.
• $X \sim \mathcal{B}(n, p)$ et $Y \sim \mathcal{B}(m, p)$ : $X + Y \sim \mathcal{B}(n + m, p)$. Le paramètre $p$ doit être le même.
• $X \sim \mathcal{P}(\lambda)$ et $Y \sim \mathcal{P}(\mu)$ : $X + Y \sim \mathcal{P}(\lambda + \mu)$.
:::

:::demonstration pour les lois de Poisson
1. $P(X + Y = n) = \sum_{k=0}^{n} e^{-\lambda}\dfrac{\lambda^k}{k!}\,e^{-\mu}\dfrac{\mu^{n-k}}{(n-k)!}$.
2. On fait apparaître $\binom{n}{k}$ : c'est $\dfrac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^{n}\binom{n}{k}\lambda^k\mu^{n-k}$.
3. La formule du binôme donne $e^{-(\lambda+\mu)}\dfrac{(\lambda+\mu)^n}{n!}$.
:::

:::propriete Maximum et minimum
Si $X_1, \dots, X_n$ sont indépendantes, de maximum $M$ et de minimum $m$ :
$$P(M \le k) = P(X_1 \le k) \cdots P(X_n \le k)$$
$$P(m > k) = P(X_1 > k) \cdots P(X_n > k)$$
:::

:::idee
Le plus grand est petit si **tous** sont petits. Le plus petit est grand si **tous** sont grands. Un « tous » devient un produit grâce à l'indépendance.
:::

:::exemple Le premier de n échecs
Si $X_1, \dots, X_n$ suivent $\mathcal{G}(p)$, avec $q = 1 - p$ : $P(m > k) = (q^k)^n = (q^n)^k$. Le minimum suit donc la loi $\mathcal{G}(1 - q^n)$.
:::

:::propriete Lemme des coalitions
Si $X_1, \dots, X_{n+p}$ sont mutuellement indépendantes, toute variable fabriquée avec les $n$ premières est indépendante de toute variable fabriquée avec les $p$ dernières.
:::

:::exemple
Si $X_1, X_2, X_3$ sont indépendantes, $X_1 + X_2$ et $X_3^2$ le sont. En revanche, on ne peut rien dire ainsi de $X_1 + X_2$ et $X_2 + X_3$ : la variable $X_2$ est dans les deux.
:::

:::attention
En général $P(M = k) \neq P(X = k)P(Y = k)$. Passe toujours par $P(M \le k)$, puis $P(M = k) = P(M \le k) - P(M \le k-1)$.
:::`
      },
      {
        title: '9. Simuler le hasard en Python',
        content: r`La fonction random du module random renvoie un réel au hasard dans $[0 ; 1[$. Le test « random() < p » est donc vrai avec la probabilité $p$. Tout se construit à partir de là.` + py(`from random import random

def bernoulli(p):
    if random() < p:
        return 1
    return 0

def binomiale(n, p):
    s = 0
    for k in range(n):
        s = s + bernoulli(p)
    return s

def geometrique(p):
    rang = 1
    while random() >= p:
        rang = rang + 1
    return rang`) + r`Pour la loi uniforme sur $1, \dots, n$, l'expression « int(n * random()) + 1 » convient.

**Une loi quelconque.** On découpe $[0 ; 1[$ en morceaux de longueurs $p_1, p_2, \dots$, et on regarde dans quel morceau tombe le nombre tiré.` + py(`def tirage(valeurs, probas):
    u = random()
    cumul = 0
    for k in range(len(valeurs)):
        cumul = cumul + probas[k]
        if u < cumul:
            return valeurs[k]
    return valeurs[-1]`) + r`:::exemple Un brin d'ADN au hasard
On tire chaque base avec des probabilités données, on fabrique une chaîne de caractères, puis on compte un motif.
:::` + py(`def brin(n, probas):
    s = ""
    for k in range(n):
        s = s + tirage("ACGT", probas)
    return s

def compte(motif, s):
    total = 0
    for i in range(len(s) - len(motif) + 1):
        if s[i:i + len(motif)] == motif:
            total = total + 1
    return total`) + r`Avec quatre bases équiprobables, un motif de $2$ lettres a une chance sur $16$ d'apparaître à chaque position. Dans un brin de $1\,000$ bases, il y a $999$ positions : par linéarité de l'espérance, on attend en moyenne $\dfrac{999}{16} \approx 62$ motifs.

**Estimer une probabilité.** On répète l'expérience un grand nombre de fois et on calcule la fréquence de l'événement. La loi des grands nombres, au chapitre VB-12, justifie cette méthode.

:::question Pourquoi écrire bernoulli(p) à chaque tour plutôt qu'une seule fois avant la boucle ?
Parce qu'il faut un nouveau tirage à chaque épreuve. Un seul tirage répété $n$ fois donnerait $0$ ou $n$ succès, jamais autre chose.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : utiliser la formule de Bayes pour un test de dépistage',
        example: r`Une maladie touche $2\,\%$ d'un cheptel. Un test est positif chez $95\,\%$ des animaux malades et chez $10\,\%$ des animaux sains. Un animal a un test positif : quelle est la probabilité qu'il soit malade ?`,
        steps: [
          r`**Nommer et traduire.** $M$ : « malade », $T$ : « test positif ». $P(M) = 0{,}02$, $P_M(T) = 0{,}95$, $P_{\overline M}(T) = 0{,}10$.`,
          r`**Probabilités totales**, avec le système complet $(M, \overline M)$. $P(T) = 0{,}02 \times 0{,}95 + 0{,}98 \times 0{,}10 = 0{,}117$.`,
          r`**Bayes.** $P_T(M) = \dfrac{0{,}019}{0{,}117} \approx 0{,}16$.`,
          r`**Interpréter.** Un positif sur six environ est malade, car la maladie est rare. On confirme par un second test.`
        ]
      },
      {
        title: 'Méthode : calculer l\'espérance d\'une loi géométrique',
        example: r`Soit $X \sim \mathcal{G}(p)$ avec $0 < p < 1$. Montrer que $E(X) = \dfrac{1}{p}$.`,
        steps: [
          r`**Écrire la série.** Avec $q = 1 - p$, $E(X) = \sum_{k=1}^{+\infty} kq^{k-1}p$. Les termes sont positifs.`,
          r`**Reconnaître une série de référence.** Comme $0 < q < 1$, $\sum_{k=1}^{+\infty} kq^{k-1} = \dfrac{1}{(1-q)^2}$.`,
          r`**Conclure.** $E(X) = \dfrac{p}{(1-q)^2} = \dfrac{p}{p^2} = \dfrac{1}{p}$. Un succès sur dix en moyenne : il faut en moyenne dix essais.`
        ]
      },
      {
        title: 'Méthode : étudier un couple à partir de sa loi conjointe',
        example: r`$X$ et $Y$ prennent les valeurs $0$ et $1$, avec $P(0, 0) = 0{,}4$, $P(0, 1) = 0{,}1$, $P(1, 0) = 0{,}2$ et $P(1, 1) = 0{,}3$. Calculer $\text{Cov}(X, Y)$.`,
        steps: [
          r`**Marginales.** $P(X = 1) = 0{,}2 + 0{,}3 = 0{,}5$ et $P(Y = 1) = 0{,}1 + 0{,}3 = 0{,}4$. Donc $E(X) = 0{,}5$ et $E(Y) = 0{,}4$.`,
          r`**Produit.** $XY$ vaut $1$ seulement si $X = Y = 1$, donc $E(XY) = 0{,}3$.`,
          r`**Conclure.** $\text{Cov}(X, Y) = 0{,}3 - 0{,}2 = 0{,}1 \neq 0$ : les variables ne sont pas indépendantes. Elles ont tendance à varier dans le même sens.`
        ]
      },
      {
        title: 'Méthode : reconnaître une loi binomiale',
        example: r`Deux parents hétérozygotes $Aa$ ont $4$ descendants. Chacun est $aa$ avec la probabilité $\dfrac{1}{4}$, indépendamment des autres. Probabilité qu'au moins un descendant soit $aa$ ?`,
        steps: [
          r`**Justifier le modèle.** $4$ épreuves, indépendantes, avec la même probabilité de succès $\frac{1}{4}$, et $X$ compte les succès : $X \sim \mathcal{B}\left(4, \frac{1}{4}\right)$.`,
          r`**Passer au contraire.** $P(X \ge 1) = 1 - P(X = 0) = 1 - \left(\frac{3}{4}\right)^4$.`,
          r`**Calculer.** $1 - \frac{81}{256} = \frac{175}{256} \approx 0{,}68$.`,
          r`**Situer.** $E(X) = 4 \times \frac{1}{4} = 1$ : on attend un descendant $aa$ en moyenne, mais il n'y en a aucun près d'une fois sur trois.`
        ]
      },
      {
        title: 'Méthode : trouver la loi d\'un maximum',
        example: r`$X$ et $Y$ sont indépendantes et suivent $\mathcal{G}\left(\dfrac{1}{3}\right)$. On pose $M = \max(X, Y)$. Calculer $P(M = 2)$.`,
        steps: [
          r`**Fonction de répartition de $X$.** $P(X > k) = \left(\frac{2}{3}\right)^k$, donc $P(X \le k) = 1 - \left(\frac{2}{3}\right)^k$.`,
          r`**Traduire et utiliser l'indépendance.** $(M \le k) = (X \le k) \cap (Y \le k)$, donc $P(M \le k) = \left(1 - \left(\frac{2}{3}\right)^k\right)^2$.`,
          r`**Conclure.** $P(M = 2) = P(M \le 2) - P(M \le 1) = \left(\frac{5}{9}\right)^2 - \left(\frac{1}{3}\right)^2 = \frac{25}{81} - \frac{9}{81} = \frac{16}{81}$.`
        ]
      }
    ],
    traps: [
      r`$P_A(B)$ et $P_B(A)$ sont deux nombres différents. La formule de Bayes sert à passer de l'un à l'autre.`,
      r`Incompatibles ne veut pas dire indépendants.`,
      r`Pour $X$ et $Y$ indépendantes, $V(X - Y) = V(X) + V(Y)$ : les variances s'ajoutent toujours.`,
      r`Une covariance nulle ne prouve pas l'indépendance.`,
      r`$P(\max(X, Y) = n) \neq P(X = n)P(Y = n)$ en général. Passe par $P(\max(X, Y) \le n)$.`,
      r`La loi de $X$ sachant $(Y = y)$ se calcule en divisant par $P(Y = y)$, pas par $P(X = x)$.`,
      r`Un tirage **sans remise** ne donne pas une loi binomiale : les épreuves ne sont pas indépendantes.`,
      r`La loi géométrique commence à $k = 1$ : on compte des essais, pas des échecs.`
    ],
    recap: [
      r`Nomme les événements, puis choisis : composées, totales ou Bayes.`,
      r`« Au moins un » : passe par le contraire.`,
      r`$V(X) = E(X^2) - E(X)^2$ et $V(aX + b) = a^2V(X)$.`,
      r`Binomiale : succès en $n$ essais. Géométrique : attente du premier succès. Poisson : événements rares.`,
      r`Markov : $P(X \ge a) \le \dfrac{E(X)}{a}$. Bienaymé-Tchebychev : $\dfrac{V(X)}{\varepsilon^2}$.`,
      r`$V(X + Y) = V(X) + V(Y) + 2\,\text{Cov}(X, Y)$.`,
      r`Maximum : $P(M \le k)$ est un produit. Minimum : $P(m > k)$ est un produit.`,
      r`Simulation : « random() < p » arrive avec la probabilité $p$.`
    ],
    flashcards: [
      { q: r`Formule des probabilités totales ?`, a: r`$P(B) = \sum_i P(A_i)P_{A_i}(B)$ pour un système complet $(A_i)$.` },
      { q: r`Qu'est-ce qu'un système quasi-complet ?`, a: r`Une famille finie, ou une suite, d'événements deux à deux incompatibles dont la somme des probabilités vaut $1$.` },
      { q: r`Espérance et variance de $\mathcal{B}(n, p)$ ?`, a: r`$E = np$ et $V = np(1-p)$.` },
      { q: r`Espérance et variance de $\mathcal{P}(\lambda)$ ?`, a: r`$E = V = \lambda$.` },
      { q: r`Loi géométrique $\mathcal{G}(p)$ : $P(X = k)$ et $P(X > k)$ ?`, a: r`$(1-p)^{k-1}p$ pour $k \ge 1$, et $(1-p)^k$.` },
      { q: r`Formule de König-Huygens ?`, a: r`$V(X) = E(X^2) - E(X)^2$.` },
      { q: r`Que vaut $E(\mathbb{1}_A)$ ?`, a: r`$P(A)$.` },
      { q: r`Variable centrée réduite $X^*$ ?`, a: r`$X^* = \dfrac{X - E(X)}{\sigma(X)}$, si $V(X) > 0$.` },
      { q: r`Inégalité de Markov ?`, a: r`Si $X \ge 0$ a une espérance et $a > 0$ : $P(X \ge a) \le \dfrac{E(X)}{a}$.` },
      { q: r`Formule de $V(X + Y)$ ?`, a: r`$V(X) + V(Y) + 2\,\text{Cov}(X, Y)$.` },
      { q: r`Loi de $X$ sachant $(Y = y)$ ?`, a: r`$P_{(Y=y)}(X = x) = \dfrac{P(X = x, Y = y)}{P(Y = y)}$.` },
      { q: r`Vers quelle loi tend $\mathcal{B}\left(n, \frac{\lambda}{n}\right)$ quand $n \to +\infty$ ?`, a: r`Vers la loi de Poisson $\mathcal{P}(\lambda)$.` },
      { q: r`Que dit le lemme des coalitions ?`, a: r`Des variables fabriquées avec des groupes séparés de variables mutuellement indépendantes sont indépendantes.` }
    ]
  };
})();
