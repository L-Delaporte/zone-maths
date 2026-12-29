/**
 * Agrégation externe, chapitre 23 : épreuve de modélisation, option A (probabilités et statistiques).
 * Cours, développements rédigés, exercices et textes d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-23';
  /** Bloc de code Python (l'accent grave ne peut pas figurer dans un String.raw) */
  const py = (...lines) => ['', '', '```python', ...lines, '```', ''].join('\n');

  const COURSE = {
    title: 'AG-23 : Modélisation, option A : probabilités et statistiques',
    domain: 'Modélisation',
    scope: 'externe',
    intro: r`L'épreuve de modélisation part d'une **question concrète** et y revient. Entre les deux : un modèle aléatoire dont on discute les hypothèses, un ou deux théorèmes démontrés, un court programme commenté.

**Ce chapitre rassemble les outils de l'option A** : simulation, chaînes de Markov, processus de Poisson, martingales, puis estimation, vecteurs gaussiens, modèle linéaire et tests. Les trois développements sont rédigés comme on les présenterait à l'oral : question, modèle, démonstration, programme, critique.`,
    prerequis: [
      { id: 'agreg-20', pour: r`lois, indépendance, fonctions caractéristiques` },
      { id: 'agreg-21', pour: r`théorèmes limites, estimation, intervalles de confiance` },
      { id: 'agreg-17', pour: r`convergences monotone et dominée, Fubini` },
      { id: 'agreg-13', pour: r`projection orthogonale, pour l'espérance conditionnelle` }
    ],
    objectives: [
      r`Traduire une question concrète en un modèle aléatoire, en discutant chaque hypothèse.`,
      r`Étudier une chaîne de Markov : classification, loi stationnaire, théorèmes de convergence.`,
      r`Construire, simuler et utiliser un processus de Poisson.`,
      r`Utiliser une martingale et un théorème d'arrêt, avec leurs hypothèses exactes.`,
      r`Construire un estimateur, un intervalle de confiance et un test, et les illustrer par un court programme.`
    ],
    keyPoints: [
      {
        title: '1. De la question au modèle, et retour',
        content: r`:::methode Le fil d'une étude, en six étapes
**1. La question.** L'énoncer en une phrase, sans vocabulaire probabiliste : « combien de pièces de rechange faut-il stocker ? »
**2. Le modèle.** Dire quelles grandeurs sont aléatoires, quelle loi on leur attribue et **pourquoi**.
**3. Les mathématiques.** Démontrer un ou deux résultats choisis, avec leurs hypothèses, plutôt que d'en survoler dix.
**4. L'illustration.** Un programme court qui répond à une question : vérifier une approximation, visualiser une convergence, tester une hypothèse. On commente les axes, les paramètres choisis et le résultat.
**5. La critique.** Quelle hypothèse est la plus fragile ? Que devient la conclusion si on la modifie ? Peut-on la tester sur des données ?
**6. La réponse.** Revenir à la question de départ, avec un ordre de grandeur et une incertitude.
:::

Choisir une loi, c'est faire une hypothèse sur le phénomène :

| Situation | Modèle naturel |
|:---|:---|
| Grand nombre d'événements rares et indépendants | loi de Poisson |
| Durée sans vieillissement | loi exponentielle |
| Somme de petites erreurs indépendantes | loi normale |
| Avenir qui ne dépend du passé que par l'état présent | chaîne de Markov |

:::exemple Une étude complète en quelques lignes
**Question.** Un atelier a $200$ machines ; chacune tombe en panne dans le mois avec la probabilité $0{,}01$. Combien de pièces stocker pour manquer moins d'une fois sur vingt ?

**Modèle.** Pannes indépendantes : leur nombre suit $\mathcal{B}(200 ; 0{,}01)$, proche de $\mathcal{P}(2)$.

**Calcul.** $\mathbb{P}(N \leq 4) \approx 0{,}947$ et $\mathbb{P}(N \leq 5) \approx 0{,}983$. **Réponse** : $5$ pièces.

**Critique.** Des machines du même âge, ou soumises à la même surtension, ne tombent pas en panne indépendamment : le stock serait alors insuffisant.
:::

:::attention
Un théorème cité sans lien avec la question, un programme montré sans commentaire ou une conclusion absente coûtent plus cher qu'un calcul non terminé.
:::`
      },
      {
        title: '2. Simuler une variable aléatoire',
        content: r`On dispose de variables $U_1, U_2, \dots$ indépendantes, uniformes sur $]0 ; 1[$.

:::methode Inversion
$F^{-1}(U)$ a pour fonction de répartition $F$, avec $F^{-1}(u) = \inf\{x : F(x) \geq u\}$. Pour $\mathcal{E}(\lambda)$ : $-\frac{1}{\lambda}\ln U$.
:::

:::methode Rejet
On veut la densité $f$ et on sait simuler la densité $g$, avec $f \leq cg$.
**1.** On tire $Y$ de densité $g$ et $U$ indépendante.
**2.** On accepte $Y$ si $c\,U\,g(Y) \leq f(Y)$, sinon on recommence.

La valeur acceptée a pour densité $f$. Le nombre d'essais suit la loi géométrique de paramètre $\frac{1}{c}$ : il faut donc $c$ petit.
:::

:::propriete Lois particulières
• **Loi normale (Box-Muller).** $\sqrt{-2\ln U_1}\cos(2\pi U_2)$ et $\sqrt{-2\ln U_1}\sin(2\pi U_2)$ sont indépendantes de loi $\mathcal{N}(0, 1)$ (passage en coordonnées polaires).
• **Loi $\mathcal{N}(m, \Gamma)$ sur $\mathbb{R}^d$** : $m + LZ$, où $Z$ a des coordonnées indépendantes $\mathcal{N}(0, 1)$ et $\Gamma = LL^{\mathsf T}$ (Cholesky).
• **Loi de Poisson** : compter les points d'un processus de Poisson sur $[0 ; 1]$ (partie 5).
:::

:::methode Illustrer une convergence
• **En loi** : on simule un grand nombre de réalisations **indépendantes** de $X_n$, avec $n$ fixé assez grand, et on superpose l'histogramme **en densité** (aire totale $1$) à la densité limite.
• **Presque sûre** : on trace **une** trajectoire $n \mapsto \overline{X}_n(\omega)$, construite par sommes cumulées, sans relancer la simulation à chaque $n$.
:::

**Exemple.** Rejet et moyenne empirique :` + py(
          'import numpy as np',
          'rng = np.random.default_rng(1)',
          '# Rejet pour la densité f(x) = 6x(1-x) sur [0, 1], avec g = 1 et c = 3/2',
          'y, u = rng.random(100_000), rng.random(100_000)',
          'x = y[1.5 * u <= 6 * y * (1 - y)]',
          'print(x.size / y.size)          # proche de 1/c = 2/3',
          'print(x.mean(), x.var())        # proches de 1/2 et 1/20',
          '# Une trajectoire de la moyenne empirique : sommes cumulées',
          'moyennes = np.cumsum(x) / np.arange(1, x.size + 1)',
          'print(moyennes[[9, 99, 999, 9999]])'
        )
      },
      {
        title: '3. Chaînes de Markov : définitions et classification',
        content: r`Soit $E$ fini ou dénombrable et $P = (P(x, y))_{x, y \in E}$ une **matrice stochastique** : coefficients positifs, somme $1$ sur chaque **ligne**.

:::definition Chaîne de Markov
$(X_n)$ est une chaîne de Markov (homogène) de matrice de transition $P$ si
$$\mathbb{P}(X_{n+1} = y \mid X_0 = x_0, \dots, X_n = x) = P(x, y)$$
dès que l'événement conditionnant est de probabilité non nulle.
:::

En pratique, une suite $X_{n+1} = \Phi(X_n, U_{n+1})$, avec des $U_i$ indépendantes, de même loi et indépendantes de $X_0$, est une chaîne de Markov.

:::propriete Calculs matriciels
Les lois sont des vecteurs **lignes** : si $X_0$ a pour loi $\mu$, alors $X_n$ a pour loi $\mu P^n$. Les fonctions sont des vecteurs **colonnes** : $\mathbb{E}(f(X_n) \mid X_0 = x) = (P^nf)(x)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 220" width="420" height="220" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Graphe d'une chaîne à trois états : de 1 vers 2 avec probabilité 0,1, de 2 vers 3 avec probabilité 0,3, de 3 vers 1 avec probabilité 0,8 ; les probabilités de rester sont 0,9, 0,7 et 0,2." xmlns="http://www.w3.org/2000/svg"><defs><marker id="a23-t" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker></defs><circle cx="80" cy="110" r="24" fill="var(--fig-vert, #047857)" fill-opacity="0.12" stroke="var(--fig-vert, #047857)" stroke-width="2"/><text x="80" y="116" font-family="system-ui, sans-serif" font-size="17" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="58" y="150" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">neuve</text><circle cx="210" cy="110" r="24" fill="var(--fig-orange, #b45309)" fill-opacity="0.12" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><text x="210" y="116" font-family="system-ui, sans-serif" font-size="17" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="210" y="153" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">usée</text><circle cx="340" cy="110" r="24" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.12" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><text x="340" y="116" font-family="system-ui, sans-serif" font-size="17" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><text x="368" y="150" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">en panne</text><path d="M104,110 L184,110" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#a23-t)"/><path d="M234,110 L314,110" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#a23-t)"/><path d="M325,129 C280,205 140,205 96,130" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#a23-t)"/><text x="145" y="101" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,1</text><text x="275" y="101" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,3</text><text x="211" y="204" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,8</text><path d="M68,89 C46,38 114,38 92,88" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#a23-t)"/><text x="80" y="42" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,9</text><path d="M198,89 C176,38 244,38 222,88" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#a23-t)"/><text x="210" y="42" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,7</text><path d="M328,89 C306,38 374,38 352,88" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#a23-t)"/><text x="340" y="42" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,2</text></svg>

:::exemple
La machine de la première méthode, neuve le jour $0$ : la loi du jour $1$ est $(0{,}9 ; 0{,}1 ; 0)$, celle du jour $2$ est $(0{,}81 ; 0{,}16 ; 0{,}03)$, première ligne de $P^2$.
:::

:::theoreme Propriétés de Markov
• **Faible** : sachant $X_n = x$, la suite $(X_{n+k})_{k \geq 0}$ est une chaîne issue de $x$, de matrice $P$, indépendante de $(X_0, \dots, X_n)$.
• **Forte** : le même énoncé est vrai à un **temps d'arrêt** $T$, sachant $T < +\infty$ et $X_T = x$.
:::

Un temps d'arrêt est une variable $T$ à valeurs dans $\mathbb{N} \cup \{+\infty\}$ telle que, pour tout $n$, $\{T = n\}$ ne dépende que de $X_0, \dots, X_n$.

:::definition Classification
$x$ conduit à $y$ s'il existe $n$ tel que $P^n(x, y) > 0$. La chaîne est **irréductible** si tous les états communiquent. Soit $T_x = \inf\{n \geq 1 : X_n = x\}$.
• $x$ est **récurrent** si $\mathbb{P}_x(T_x < +\infty) = 1$, ce qui équivaut à $\sum_nP^n(x, x) = +\infty$ ; sinon il est **transitoire** (ou transient).
• Un état récurrent est **récurrent positif** si $\mathbb{E}_x(T_x) < +\infty$, **récurrent nul** sinon.
• La **période** de $x$ est le pgcd de $\{n \geq 1 : P^n(x, x) > 0\}$.
:::

:::theoreme
Ces propriétés sont communes à tous les états d'une chaîne irréductible. Une chaîne irréductible sur un espace **fini** est récurrente positive.
:::

:::exemple Marche simple sur $\mathbb{Z}$
Elle est irréductible et de période $2$. Elle est récurrente nulle si $p = \frac{1}{2}$, transitoire sinon.
:::

:::question Lancers successifs d'une pièce : le nombre de « pile » obtenus est-il une chaîne de Markov ? et la longueur de la série de « pile » en cours ?
Oui dans les deux cas : la valeur suivante se calcule à partir de la valeur présente et du nouveau lancer. La première ne fait que croître (chaque état est transitoire) ; la seconde retourne à $0$ à chaque « face » (elle est récurrente).
:::`
      },
      {
        title: '4. Loi stationnaire et théorèmes de convergence',
        content: r`:::definition Mesure stationnaire
Une mesure $\pi$ sur $E$ est **stationnaire** (ou invariante) si $\pi P = \pi$, c'est-à-dire $\sum_x\pi(x)P(x, y) = \pi(y)$ pour tout $y$.
:::

:::methode Le calcul le plus rapide
Chercher $\pi$ telle que $\pi(x)P(x, y) = \pi(y)P(y, x)$ pour tous $x, y$ (**réversibilité**). Une telle mesure est stationnaire : il suffit de sommer sur $x$.
:::

:::theoreme Existence et unicité
Soit une chaîne **irréductible**.
• Elle est récurrente positive si et seulement si elle admet une **probabilité** stationnaire. Celle-ci est alors unique, et $\pi(x) = \frac{1}{\mathbb{E}_x(T_x)} > 0$.
• Si elle est récurrente nulle, elle admet une mesure stationnaire, unique à constante près, de masse infinie.
:::

:::theoreme Théorème ergodique (loi des grands nombres)
Si la chaîne est irréductible et récurrente positive, alors pour toute loi initiale et toute $f$ telle que $\sum_x\pi(x)|f(x)| < +\infty$,
$$\frac{1}{n}\sum_{k=1}^nf(X_k) \longrightarrow \sum_{x \in E}\pi(x)f(x) \qquad \text{presque sûrement.}$$
L'apériodicité n'est **pas** nécessaire.
:::

:::theoreme Convergence en loi
Si la chaîne est de plus **apériodique**, alors $\mathbb{P}(X_n = y) \to \pi(y)$ pour tout $y$, quelle que soit la loi initiale.
:::

Sur un espace fini, la convergence est exponentielle. La vitesse est gouvernée par le plus grand module des valeurs propres autres que $1$.

:::exemple Chaîne à deux états
Pour $P = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a, b \in ]0 ; 1[$ : $\pi = \big(\frac{b}{a+b}, \frac{a}{a+b}\big)$ et $P^n = \mathbf{1}\pi + (1-a-b)^n(I - \mathbf{1}\pi)$, où $\mathbf{1}\pi$ est la matrice dont toutes les lignes valent $\pi$.
:::

:::contre-exemple Sans apériodicité
Pour $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $\pi = \big(\frac12, \frac12\big)$ est l'unique probabilité stationnaire, et la moitié du temps est passée dans chaque état. Mais, en partant de l'état $1$, $\mathbb{P}(X_n = 1)$ vaut alternativement $1$ et $0$.
:::

:::attention Trois questions à ne pas mélanger
L'existence d'une probabilité stationnaire (récurrence positive), son unicité (irréductibilité), la convergence en loi (apériodicité).
:::`
      },
      {
        title: '5. Processus de Poisson',
        content: r`:::definition Processus de Poisson
Soit $(E_i)_{i \geq 1}$ des variables indépendantes de loi $\mathcal{E}(\lambda)$, $T_n = E_1 + \dots + E_n$ et $N_t = \operatorname{card}\{n \geq 1 : T_n \leq t\}$. Le processus $(N_t)_{t \geq 0}$ est le **processus de Poisson** d'intensité $\lambda$.
:::

<svg class="geo-svg-figure" viewBox="0 0 405 215" width="405" height="215" style="width:100%; max-width:405px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trajectoire d'un processus de Poisson : fonction en escalier croissante qui augmente de 1 à chaque instant de saut T₁ à T₆, continue à droite." xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="190" x2="392" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="40" y1="205" x2="40" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="40" y1="190" x2="71.2" y2="190" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="71.2" y1="164" x2="97.2" y2="164" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="71.2" y1="190" x2="71.2" y2="164" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="71.2" cy="164" r="3.6" fill="var(--fig-bleu, #2563eb)"/><circle cx="71.2" cy="190" r="3.4" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="97.2" y1="138" x2="164.8" y2="138" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="97.2" y1="164" x2="97.2" y2="138" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="97.2" cy="138" r="3.6" fill="var(--fig-bleu, #2563eb)"/><circle cx="97.2" cy="164" r="3.4" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="164.8" y1="112" x2="180.4" y2="112" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="164.8" y1="138" x2="164.8" y2="112" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="164.8" cy="112" r="3.6" fill="var(--fig-bleu, #2563eb)"/><circle cx="164.8" cy="138" r="3.4" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="180.4" y1="86" x2="263.6" y2="86" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="180.4" y1="112" x2="180.4" y2="86" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="180.4" cy="86" r="3.6" fill="var(--fig-bleu, #2563eb)"/><circle cx="180.4" cy="112" r="3.4" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="263.6" y1="60" x2="326" y2="60" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="263.6" y1="86" x2="263.6" y2="60" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="263.6" cy="60" r="3.6" fill="var(--fig-bleu, #2563eb)"/><circle cx="263.6" cy="86" r="3.4" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="326" y1="34" x2="383.2" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="326" y1="60" x2="326" y2="34" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="326" cy="34" r="3.6" fill="var(--fig-bleu, #2563eb)"/><circle cx="326" cy="60" r="3.4" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><text x="71.2" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">T₁</text><text x="97.2" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">T₂</text><text x="158.8" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">T₃</text><text x="187.4" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">T₄</text><text x="263.6" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">T₅</text><text x="326" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">T₆</text><text x="24" y="169" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="24" y="143" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">2</text><text x="24" y="117" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">3</text><text x="24" y="91" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">4</text><text x="24" y="65" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">5</text><text x="24" y="39" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">6</text><text x="48" y="26" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">N(t)</text><text x="385" y="182" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">t</text></svg>

Ses trajectoires sont des fonctions en escalier croissantes, continues à droite, dont les sauts valent $1$.

:::theoreme Accroissements
Les accroissements sur des intervalles disjoints sont **indépendants**, et $N_{t+s} - N_t \sim \mathcal{P}(\lambda s)$ : ils sont **stationnaires**. (Preuve : troisième développement.)
:::

:::exemple
Un standard reçoit en moyenne $3$ appels par heure. Probabilité de n'en recevoir aucun pendant $20$ minutes : $e^{-3 \times 1/3} = e^{-1} \approx 0{,}37$.
:::

:::propriete Instants de saut
• $T_n \sim \Gamma(n, \lambda)$, et $\{N_t \geq n\} = \{T_n \leq t\}$.
• **Sachant $N_t = n$**, l'ensemble des instants de saut a la loi d'un $n$-échantillon uniforme sur $[0 ; t]$. En particulier, pour $s < t$, $N_s$ suit alors la loi $\mathcal{B}\big(n, \frac{s}{t}\big)$.
:::

:::propriete Superposition et amincissement
• La somme de deux processus de Poisson indépendants, d'intensités $\lambda$ et $\mu$, est un processus de Poisson d'intensité $\lambda + \mu$.
• Si chaque point est conservé avec la probabilité $p$, indépendamment, les points conservés et les points effacés forment deux processus de Poisson **indépendants**, d'intensités $\lambda p$ et $\lambda(1-p)$.
:::

:::propriete Estimer l'intensité
Quand $t \to +\infty$, $\frac{N_t}{t} \to \lambda$ presque sûrement et $\frac{N_t - \lambda t}{\sqrt{\lambda t}} \to \mathcal{N}(0, 1)$ en loi. Donc $\hat\lambda = \frac{N_t}{t}$, et les bornes $\hat\lambda \pm 1{,}96\sqrt{\frac{\hat\lambda}{t}}$ donnent un intervalle asymptotique à $95\,\%$.
:::

:::attention Hypothèses à discuter
Pas de mémoire, pas d'arrivées groupées, intensité constante. Si l'intensité varie, $N_t - N_s$ suit une loi de Poisson de paramètre $\int_s^t\lambda(u)\,du$ : processus inhomogène.
:::`
      },
      {
        title: '6. Espérance conditionnelle et martingales',
        content: r`:::definition Espérance conditionnelle
Soit $X$ intégrable et $\mathcal{G}$ une sous-tribu. $\mathbb{E}(X \mid \mathcal{G})$ est l'unique variable (à égalité presque sûre près) intégrable, $\mathcal{G}$-mesurable, telle que $\mathbb{E}(\mathbb{E}(X \mid \mathcal{G})\mathbf{1}_A) = \mathbb{E}(X\mathbf{1}_A)$ pour tout $A \in \mathcal{G}$.
:::

Si $X \in L^2$, c'est la projection orthogonale de $X$ sur $L^2(\mathcal{G})$ : la meilleure prévision de $X$ au sens des moindres carrés.

:::propriete Règles de calcul
L'espérance conditionnelle est linéaire. De plus :
• $\mathbb{E}(\mathbb{E}(X \mid \mathcal{G})) = \mathbb{E}(X)$ ;
• si $Y$ est $\mathcal{G}$-mesurable et $XY$ intégrable, $\mathbb{E}(XY \mid \mathcal{G}) = Y\,\mathbb{E}(X \mid \mathcal{G})$ ;
• si $X$ est indépendante de $\mathcal{G}$, $\mathbb{E}(X \mid \mathcal{G}) = \mathbb{E}(X)$ ;
• si $\mathcal{H} \subset \mathcal{G}$, $\mathbb{E}(\mathbb{E}(X \mid \mathcal{G}) \mid \mathcal{H}) = \mathbb{E}(X \mid \mathcal{H})$.
:::

:::definition Martingale
Une **filtration** est une suite croissante de tribus $(\mathcal{F}_n)$. $(M_n)$ est une martingale si, pour tout $n$, $M_n$ est intégrable, $\mathcal{F}_n$-mesurable, et $\mathbb{E}(M_{n+1} \mid \mathcal{F}_n) = M_n$ (sous-martingale : $\geq$ ; surmartingale : $\leq$). Alors $\mathbb{E}(M_n) = \mathbb{E}(M_0)$.
:::

:::exemple Martingales utiles
Pour $S_n$ somme de $n$ variables indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$ :
• $S_n - nm$ ;
• $S_n^2 - n\sigma^2$ si $m = 0$ ;
• $\dfrac{e^{\theta S_n}}{\mathbb{E}(e^{\theta X_1})^n}$, si cette espérance est finie.

Pour une chaîne de Markov : $f(X_n)$ dès que $Pf = f$ et que ces variables sont intégrables.
:::

:::theoreme Théorèmes d'arrêt
Soit $T$ un temps d'arrêt. $(M_{n \wedge T})$ est encore une martingale. On a $\mathbb{E}(M_T) = \mathbb{E}(M_0)$ dans chacun des cas suivants :
• $T$ est **borné** ;
• $T < +\infty$ presque sûrement et $|M_{n \wedge T}| \leq Y$ pour tout $n$, avec $Y$ intégrable ;
• $\mathbb{E}(T) < +\infty$ et les accroissements $|M_{n+1} - M_n|$ sont bornés par une constante.
:::

:::contre-exemple $T$ fini presque sûrement ne suffit pas
Pour la marche symétrique issue de $0$ et $T$ premier passage en $1$, $T$ est fini presque sûrement, mais $\mathbb{E}(S_T) = 1 \neq 0 = \mathbb{E}(S_0)$.
:::

:::theoreme Théorèmes de convergence
• Une martingale bornée dans $L^1$ ($\sup_n\mathbb{E}(|M_n|) < +\infty$) converge **presque sûrement** vers une variable intégrable.
• Une martingale bornée dans $L^2$ converge presque sûrement **et dans $L^2$** ; dans ce cas $\mathbb{E}(M_\infty) = \mathbb{E}(M_0)$.
:::

:::contre-exemple La borne dans $L^1$ ne suffit pas pour l'espérance de la limite
On joue à quitte ou double avec une pièce équilibrée : $M_0 = 1$, et $M_n = 2^n$ si les $n$ premiers lancers sont gagnants, $0$ sinon. C'est une martingale positive, d'espérance $1$, mais $M_n \to 0$ presque sûrement.
:::`
      },
      {
        title: '7. Estimation et maximum de vraisemblance',
        content: r`:::definition Loi empirique
$F_n(x) = \frac{1}{n}\sum_{i=1}^n\mathbf{1}_{X_i \leq x}$. Pour $x$ fixé, $F_n(x) \to F(x)$ presque sûrement ; la convergence est même uniforme en $x$, presque sûrement (théorème de Glivenko-Cantelli).
:::

:::definition Vraisemblance
$L(\theta) = \prod_{i=1}^nf_\theta(X_i)$, où $f_\theta$ est la densité, ou $f_\theta(x) = \mathbb{P}_\theta(X = x)$ pour une loi discrète. Un **estimateur du maximum de vraisemblance** est une valeur $\hat\theta_n$ qui maximise $L$.
:::

:::methode Maximiser une vraisemblance
**1.** Écrire $\ln L$ et chercher ses points critiques.
**2.** Vérifier que le point critique est bien un maximum **global**.
**3.** Examiner les bords. Si le support de la loi dépend de $\theta$, ne pas dériver : raisonner directement sur $L$.
:::

:::exemple Loi exponentielle
$\ln L(\lambda) = n\ln\lambda - \lambda\sum X_i$ est strictement concave, et sa dérivée $\frac n\lambda - \sum X_i$ s'annule en $\hat\lambda_n = \frac{1}{\overline{X}_n}$ : c'est l'unique maximum.
:::

| Modèle | $\hat\theta_n$ | Remarque |
|:---|:---|:---|
| $\mathcal{B}(p)$, $\mathcal{P}(\lambda)$ | $\overline{X}_n$ | sans biais |
| $\mathcal{E}(\lambda)$ | $1/\overline{X}_n$ | biaisé : espérance $\frac{n\lambda}{n-1}$ si $n \geq 2$ |
| $\mathcal{N}(m, \sigma^2)$ | $\big(\overline{X}_n, \Sigma_n^2\big)$ | $\Sigma_n^2$ biaisé |
| Uniforme sur $[0 ; \theta]$ | $\max X_i$ | $L$ n'est pas dérivable ; vitesse en $\frac{1}{n}$ |

:::propriete Invariance
Si $\hat\theta$ maximise la vraisemblance, $g(\hat\theta)$ est l'estimateur du maximum de vraisemblance de $g(\theta)$ pour $g$ bijective.
:::

:::propriete Intervalle asymptotique
Si $\sqrt{n}(\hat\theta_n - \theta) \to \mathcal{N}(0, v(\theta))$ en loi, avec $v$ continue et strictement positive, alors, par le lemme de Slutsky, les bornes $\hat\theta_n \pm 1{,}96\sqrt{\frac{v(\hat\theta_n)}{n}}$ donnent un niveau asymptotique de $95\,\%$. Pour $\mathcal{E}(\lambda)$, $v(\lambda) = \lambda^2$ : les bornes sont $\hat\lambda_n\big(1 \pm \frac{1{,}96}{\sqrt{n}}\big)$.
:::`
      },
      {
        title: '8. Vecteurs gaussiens et théorème de Cochran',
        content: r`:::definition Vecteur gaussien
Un vecteur $X$ de $\mathbb{R}^d$ est **gaussien** si toute combinaison linéaire $\langle u, X \rangle$ suit une loi normale (éventuellement de variance nulle). Sa loi est déterminée par son espérance $m$ et sa matrice de covariance $\Gamma$, symétrique positive :
$$\mathbb{E}(e^{i\langle u, X \rangle}) = \exp\Big(i\langle u, m \rangle - \frac{1}{2}u^{\mathsf T}\Gamma u\Big).$$
:::

:::propriete Transformation et densité
• $AX + b \sim \mathcal{N}(Am + b, A\Gamma A^{\mathsf T})$.
• $X$ a une densité si et seulement si $\Gamma$ est inversible : $x \mapsto \frac{1}{\sqrt{(2\pi)^d\det\Gamma}}\exp\big(-\frac{1}{2}(x - m)^{\mathsf T}\Gamma^{-1}(x - m)\big)$.
:::

:::theoreme Indépendance
Si le vecteur $(X, Y)$ est **gaussien**, $X$ et $Y$ sont indépendants si et seulement si $\operatorname{Cov}(X, Y) = 0$.
:::

:::contre-exemple Deux variables gaussiennes ne suffisent pas
Soit $X \sim \mathcal{N}(0, 1)$, $\varepsilon$ uniforme sur $\{-1 ; 1\}$ indépendante de $X$, et $Y = \varepsilon X$. Alors $Y \sim \mathcal{N}(0, 1)$ et $\operatorname{Cov}(X, Y) = \mathbb{E}(\varepsilon)\mathbb{E}(X^2) = 0$. Pourtant $|X| = |Y|$ : elles ne sont pas indépendantes. D'ailleurs $\mathbb{P}(X + Y = 0) = \frac12$ : le couple n'est pas gaussien.
:::

:::propriete Conditionnement
Si $(X, Y)$ est un couple gaussien avec $\operatorname{Var}(X) > 0$, la loi de $Y$ sachant $X = x$ est normale :
• d'espérance $m_Y + \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)}(x - m_X)$ ;
• de variance $\operatorname{Var}(Y) - \frac{\operatorname{Cov}(X, Y)^2}{\operatorname{Var}(X)}$, qui ne dépend pas de $x$.
:::

:::definition Lois dérivées
• $\chi^2(k)$ est la loi de $Z_1^2 + \dots + Z_k^2$, où les $Z_i$ sont indépendantes de loi $\mathcal{N}(0, 1)$ (espérance $k$, variance $2k$).
• La loi de Student $t(k)$ est celle de $\frac{Z}{\sqrt{K/k}}$, où $Z \sim \mathcal{N}(0, 1)$ et $K \sim \chi^2(k)$ sont indépendantes.
:::

:::theoreme Théorème de Cochran
Soit $X \sim \mathcal{N}(0, \sigma^2I_n)$ et $\mathbb{R}^n = E_1 \oplus \dots \oplus E_r$ une décomposition **orthogonale**, de projecteurs orthogonaux $\pi_i$. Alors les vecteurs $\pi_i(X)$ sont gaussiens et **indépendants**, et $\frac{\|\pi_i(X)\|^2}{\sigma^2} \sim \chi^2(\dim E_i)$.
:::

:::exemple Échantillon de $\mathcal{N}(m, \sigma^2)$
On prend la droite engendrée par $(1, \dots, 1)$ et son orthogonal : $\overline{X}_n$ et $S_n^2$ sont indépendantes, $\frac{(n-1)S_n^2}{\sigma^2} \sim \chi^2(n-1)$ et $\sqrt{n}\,\frac{\overline{X}_n - m}{S_n} \sim t(n-1)$, sans approximation.
:::

:::theoreme Théorème central limite dans $\mathbb{R}^d$
Si les $X_i$ sont indépendants, de même loi, de carré intégrable, $\sqrt{n}(\overline{X}_n - m) \to \mathcal{N}(0, \Gamma)$ en loi.
:::`
      },
      {
        title: '9. Modèle linéaire gaussien',
        content: r`:::definition Le modèle
On observe $Y = A\beta + \varepsilon$, où $A \in \mathcal{M}_{n,p}(\mathbb{R})$ est connue et **de rang $p < n$**, $\beta \in \mathbb{R}^p$ inconnu et $\varepsilon \sim \mathcal{N}(0, \sigma^2I_n)$.
:::

L'estimateur des **moindres carrés** $\hat\beta = (A^{\mathsf T}A)^{-1}A^{\mathsf T}Y$ minimise $\|Y - A\beta\|^2$ : $A\hat\beta$ est la projection orthogonale de $Y$ sur l'image de $A$. C'est aussi l'estimateur du maximum de vraisemblance.

:::theoreme Lois des estimateurs
• $\hat\beta \sim \mathcal{N}\big(\beta, \sigma^2(A^{\mathsf T}A)^{-1}\big)$.
• $\hat\sigma^2 = \frac{\|Y - A\hat\beta\|^2}{n - p}$ est sans biais, **indépendant de $\hat\beta$**, et $\frac{(n-p)\hat\sigma^2}{\sigma^2} \sim \chi^2(n-p)$.
:::

:::demonstration
1. $\hat\beta = \beta + (A^{\mathsf T}A)^{-1}A^{\mathsf T}\varepsilon$ : transformation affine d'un vecteur gaussien, d'où sa loi.
2. Soit $\pi$ le projecteur orthogonal sur $\operatorname{Im}A$, de dimension $p$. Alors $A\hat\beta - A\beta = \pi(\varepsilon)$ et $Y - A\hat\beta = \varepsilon - \pi(\varepsilon)$.
3. Le théorème de Cochran, avec $\operatorname{Im}A$ et son orthogonal, donne l'indépendance et la loi $\chi^2(n - p)$. Comme $A$ est injective, $\hat\beta$ est une fonction de $A\hat\beta$.
4. L'espérance de $\chi^2(n - p)$ est $n - p$ : $\hat\sigma^2$ est sans biais.
:::

:::corollaire Intervalle et test pour un coefficient
$\dfrac{\hat\beta_j - \beta_j}{\hat\sigma\sqrt{((A^{\mathsf T}A)^{-1})_{jj}}} \sim t(n - p)$ : on en déduit un intervalle de confiance pour $\beta_j$ et le test de $H_0 : \beta_j = 0$.
:::

:::propriete Régression simple
$Y_i = a + bx_i + \varepsilon_i$ : avec $S_{xx} = \sum(x_i - \bar{x})^2 > 0$,
$$\hat b = \frac{\sum(x_i - \bar{x})(Y_i - \overline{Y})}{S_{xx}}, \qquad \hat a = \overline{Y} - \hat b\bar{x}, \qquad \hat b \sim \mathcal{N}\Big(b, \frac{\sigma^2}{S_{xx}}\Big).$$
Pour estimer la pente avec précision, il faut des $x_i$ **dispersés**.
:::

:::exemple Peu de points, peu de certitude
Pour $(0 ; 1)$, $(1 ; 2)$, $(2 ; 2)$, $(3 ; 5)$ : $\hat b = 1{,}2$, et la corrélation est $0{,}89$. La somme des carrés des résidus vaut $1{,}8$, donc $\hat\sigma^2 = 0{,}9$. Comme $S_{xx} = 5$, la statistique est $\frac{1{,}2}{\sqrt{0{,}9/5}} \approx 2{,}83$, inférieure au quantile $4{,}30$ de $t(2)$. Au niveau $5\,\%$, on ne peut pas affirmer que la pente est non nulle.
:::

:::methode Contrôler le modèle
Tracer les résidus $Y_i - \hat Y_i$ en fonction de $x_i$ ou de $\hat Y_i$. Une courbure indique que la relation n'est pas affine, un éventail que la variance n'est pas constante. Un coefficient de détermination proche de $1$ ne dispense pas de cet examen.
:::`
      },
      {
        title: '10. Tests',
        content: r`:::definition Vocabulaire
Un test de $H_0$ contre $H_1$ est défini par une statistique $T$ et une **région de rejet** $R$ : on rejette $H_0$ si $T \in R$.
• **Risque de première espèce** : probabilité de rejeter $H_0$ à tort. Le **niveau** est son maximum sous $H_0$ ; on le fixe d'avance (souvent $5\,\%$).
• **Risque de deuxième espèce** : probabilité de conserver $H_0$ alors que $H_1$ est vraie. La **puissance** est son complément à $1$.
• **Valeur $p$** : probabilité, calculée sous $H_0$, d'obtenir une statistique au moins aussi défavorable à $H_0$ que celle observée. On rejette au niveau $\alpha$ si elle est inférieure ou égale à $\alpha$.
:::

:::attention
Les deux hypothèses ne jouent pas des rôles symétriques : ne pas rejeter $H_0$ n'est pas la démontrer. Et la valeur $p$ n'est **pas** la probabilité que $H_0$ soit vraie.
:::

:::theoreme Test du $\chi^2$ d'ajustement
$n$ observations indépendantes à valeurs dans $\{1, \dots, k\}$, d'effectifs $N_1, \dots, N_k$. Sous $H_0$ (« les probabilités sont $p_1, \dots, p_k$ »),
$$D_n = \sum_{j=1}^k\frac{(N_j - np_j)^2}{np_j} \xrightarrow{\text{loi}} \chi^2(k-1).$$
On rejette pour les **grandes** valeurs de $D_n$ : si l'une des probabilités est fausse, $D_n \to +\infty$ presque sûrement.
:::

Règles pratiques : effectifs théoriques $np_j \geq 5$, sinon regrouper des classes. Si $q$ paramètres sont estimés par maximum de vraisemblance sur les effectifs, la limite est $\chi^2(k - 1 - q)$.

:::theoreme Test de Kolmogorov-Smirnov
Pour une loi de fonction de répartition $F$ **continue** et entièrement spécifiée, $K_n = \sup_x|F_n(x) - F(x)|$ a, sous $H_0$, une loi qui ne dépend pas de $F$, et $\sqrt{n}K_n$ converge en loi vers la loi de Kolmogorov.
:::

Au niveau $5\,\%$, on rejette si $K_n > \frac{1{,}36}{\sqrt{n}}$ environ, pour $n$ grand. Si l'on estime les paramètres de $F$ sur les mêmes données, ce seuil n'est plus valable.

:::methode Test de Student
Pour un échantillon de $\mathcal{N}(m, \sigma^2)$, on rejette $m = m_0$ si $\sqrt{n}\frac{|\overline{X}_n - m_0|}{S_n}$ dépasse le quantile d'ordre $1 - \frac{\alpha}{2}$ de $t(n-1)$.
:::

:::exemple
$16$ mesures ont pour moyenne $10{,}4$ et pour écart type corrigé $0{,}8$. Pour tester $m = 10$ : $\sqrt{16} \times \frac{0{,}4}{0{,}8} = 2$, inférieur au quantile $2{,}13$ de $t(15)$. On ne rejette pas au niveau $5\,\%$.
:::

:::question On teste $20$ médicaments sans effet, chacun au niveau $5\,\%$, indépendamment. Quelle est la probabilité d'en déclarer au moins un efficace ?
$1 - 0{,}95^{20} \approx 0{,}64$. Multiplier les tests fait apparaître de fausses découvertes : on abaisse alors le niveau de chaque test.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier une chaîne de Markov finie de bout en bout',
        example: r`Une machine est, chaque jour, neuve ($1$), usée ($2$) ou en panne ($3$), avec $P = \begin{pmatrix} 0{,}9 & 0{,}1 & 0 \\ 0 & 0{,}7 & 0{,}3 \\ 0{,}8 & 0 & 0{,}2 \end{pmatrix}$. Quelle part du temps est-elle en panne ?`,
        steps: [
          r`**1. Justifier le modèle.** L'état du lendemain ne dépend que de l'état du jour : c'est acceptable si l'usure est entièrement décrite par trois états, et si les réparations n'ont pas de durée fixe (la durée d'une panne est ici géométrique).`,
          r`**2. Classer.** Le graphe $1 \to 2 \to 3 \to 1$ montre que la chaîne est irréductible. Elle est finie, donc récurrente positive. $P(1, 1) > 0$ : elle est apériodique.`,
          r`**3. Loi stationnaire.** $\pi P = \pi$ exprime un bilan de flux : $0{,}1\,\pi_1 = 0{,}3\,\pi_2 = 0{,}8\,\pi_3$. Donc $\pi$ est proportionnelle à $\big(10, \frac{10}{3}, \frac{5}{4}\big)$, soit $\pi = \frac{1}{35}(24, 8, 3)$.`,
          r`**4. Conclure avec le bon théorème.** La proportion de jours de panne tend **presque sûrement** vers $\pi_3 = \frac{3}{35} \approx 8{,}6\,\%$ (théorème ergodique). La probabilité d'être en panne le jour $n$ tend vers la même valeur (apériodicité). Le temps moyen entre deux jours de panne consécutifs est $\mathbb{E}_3(T_3) = \frac{35}{3} \approx 11{,}7$ jours.`,
          r`**5. Illustrer** par une trajectoire, et comparer.` + py(
            'import numpy as np',
            'rng = np.random.default_rng(2)',
            'P = np.array([[.9, .1, 0], [0, .7, .3], [.8, 0, .2]])',
            'cumul = P.cumsum(axis=1)',
            'n, x, visites = 100_000, 0, np.zeros(3)',
            'for u in rng.random(n):',
            '    x = np.searchsorted(cumul[x], u, side="right")  # transition par inversion',
            '    visites[x] += 1',
            'print(visites / n)                       # théorème ergodique',
            'print(np.array([24, 8, 3]) / 35)         # loi stationnaire',
            'print(np.linalg.matrix_power(P, 30)[0])  # loi de X_30 en partant de l\'état 1'
          ),
          r`**6. Critiquer.** Si les réparations durent exactement deux jours, il faut dédoubler l'état « en panne » : on retrouve une chaîne de Markov en agrandissant l'espace d'états.`
        ]
      },
      {
        title: 'Méthode : Mener un test du khi-deux et l\'interpréter',
        example: r`Un dé est lancé $120$ fois ; les effectifs des faces $1$ à $6$ sont $15, 17, 24, 18, 28, 18$. Le dé est-il équilibré ?`,
        steps: [
          r`**1. Hypothèses.** $H_0$ : les six faces ont pour probabilité $\frac{1}{6}$. $H_1$ : ce n'est pas le cas. Les lancers sont supposés indépendants. Niveau : $5\,\%$.`,
          r`**2. Statistique.** Effectifs théoriques : $20 \geq 5$ pour chaque face. $D = \frac{(-5)^2 + (-3)^2 + 4^2 + (-2)^2 + 8^2 + (-2)^2}{20} = \frac{122}{20} = 6{,}1$.`,
          r`**3. Région de rejet.** Sous $H_0$, $D$ suit approximativement la loi $\chi^2(5)$. On rejette si $D > 11{,}07$, quantile d'ordre $0{,}95$.`,
          r`**4. Décision.** $6{,}1 < 11{,}07$ : on ne rejette pas $H_0$. La valeur $p$ est environ $0{,}30$ : avec un dé équilibré, un écart au moins aussi grand s'observe dans $30\,\%$ des séries.`,
          r`**5. Puissance.** On n'a pas prouvé que le dé est équilibré : avec $120$ lancers, un déséquilibre modéré passe souvent inaperçu. Une simulation le quantifie.` + py(
            'import numpy as np',
            'from scipy import stats',
            'rng = np.random.default_rng(3)',
            'obs = np.array([15, 17, 24, 18, 28, 18])',
            'D = ((obs - 20)**2 / 20).sum()',
            'seuil = stats.chi2.ppf(0.95, df=5)',
            'print(D, seuil, stats.chi2.sf(D, df=5))    # 6.1  11.07  0.297',
            '# Risque de première espèce, puis puissance pour un dé pipé',
            'pipe = np.array([.14, .14, .14, .14, .24, .20])',
            'for p in (np.full(6, 1/6), pipe):',
            '    N = rng.multinomial(120, p, size=20_000)',
            '    print((((N - 20)**2 / 20).sum(axis=1) > seuil).mean())'
          )
        ]
      },
      {
        title: 'Méthode : Écrire et maximiser une vraisemblance avec données censurées',
        example: r`On teste $n$ composants pendant $1000$ heures. $7$ tombent en panne, aux instants $120, 340, 510, 75, 800, 260, 430$ ; les $3$ autres fonctionnent encore. Estimer leur durée de vie moyenne.`,
        steps: [
          r`**1. Modèle.** Durées de vie indépendantes de loi $\mathcal{E}(\lambda)$ : pas de vieillissement. On observe $Y_i = \min(X_i, \tau)$ avec $\tau = 1000$, et l'indicatrice $\delta_i$ de la panne.`,
          r`**2. Vraisemblance.** Un composant en panne à l'instant $y$ contribue par sa densité $\lambda e^{-\lambda y}$, un composant encore en marche par $\mathbb{P}(X > \tau) = e^{-\lambda\tau}$. En notant $d = \sum\delta_i$ et $W = \sum Y_i$ (durée totale de fonctionnement observée), $L(\lambda) = \lambda^de^{-\lambda W}$.`,
          r`**3. Maximisation.** Si $d \geq 1$, $\ln L(\lambda) = d\ln\lambda - \lambda W$ est strictement concave, et sa dérivée s'annule en $\hat\lambda = \frac{d}{W}$ : c'est l'unique maximum. La durée de vie moyenne est donc estimée par $\frac{W}{d}$ (invariance).`,
          r`**4. Application numérique.** $W = 2535 + 3 \times 1000 = 5535$ heures et $d = 7$ : on obtient $\frac{5535}{7} \approx 791$ heures.`,
          r`**5. Mesurer l'erreur évitée.** La moyenne des sept durées observées, $\frac{2535}{7} \approx 362$ heures, ignore les composants les plus robustes. Remplacer les données censurées par $1000$ donnerait $554$ heures, encore trop peu.`,
          r`**6. Critiquer.** L'absence de vieillissement est discutable pour des pièces mécaniques. On peut comparer la fonction de répartition empirique sur $[0 ; 1000]$ à $1 - e^{-\hat\lambda x}$, ou passer à une loi à deux paramètres dont le taux de panne varie avec l'âge.`
        ]
      }
    ],
    developments: [
      {
        title: 'Faut-il jouer petit ou gros ? La ruine du joueur par les martingales',
        lessons: agregLecons([264], []),
        statement: r`**Question.** Un joueur possède $10$ euros et a besoin de $20$ euros. À la roulette, il peut miser sur « rouge », qui sort avec la probabilité $p = \frac{18}{37}$ et double la mise. Vaut-il mieux miser un euro à chaque coup, ou tout en une fois ?

**Modèle.** Les coups sont indépendants. Soit $(\varepsilon_i)$ des variables indépendantes avec $\mathbb{P}(\varepsilon_i = 1) = p$ et $\mathbb{P}(\varepsilon_i = -1) = q = 1 - p$, où $p \in ]0 ; 1[$. Avec des mises d'un euro, la fortune est $S_n = a + \varepsilon_1 + \dots + \varepsilon_n$. Le jeu s'arrête à $T = \inf\{n \geq 0 : S_n \in \{0 ; N\}\}$, avec $0 < a < N$ entiers.

**Théorème.** $\mathbb{E}(T) < +\infty$. De plus, avec $\rho = \frac{q}{p}$ :
1. si $p \neq \frac{1}{2}$, $\quad u := \mathbb{P}(S_T = N) = \dfrac{1 - \rho^a}{1 - \rho^N} \quad$ et $\quad \mathbb{E}(T) = \dfrac{a - Nu}{q - p}$ ;
2. si $p = \frac{1}{2}$, $\quad \mathbb{P}(S_T = N) = \dfrac{a}{N} \quad$ et $\quad \mathbb{E}(T) = a(N - a)$.`,
        proof: r`:::idee
On cherche une fonction de la fortune qui reste constante en moyenne : une martingale. En l'arrêtant au temps $T$, on obtient une équation dont l'inconnue est la probabilité de succès. Une seconde martingale donne la durée moyenne.
:::

Soit $\mathcal{F}_n = \sigma(\varepsilon_1, \dots, \varepsilon_n)$, $\mathcal{F}_0$ étant la tribu réduite à $\emptyset$ et $\Omega$. $T$ est un temps d'arrêt, car $\{T = n\}$ s'exprime avec $S_0, \dots, S_n$.

**Étape 1 : $T$ est intégrable.** Si, au cours d'un bloc de $N$ coups consécutifs, tous les coups sont gagnants, le jeu est terminé à la fin du bloc. Donc $\{T > jN\}$ est contenu dans l'événement « aucun des $j$ premiers blocs de $N$ coups n'est entièrement gagnant ». Les blocs sont indépendants : $\mathbb{P}(T > jN) \leq (1 - p^N)^j$. Comme $n \mapsto \mathbb{P}(T > n)$ décroît,
$$\mathbb{E}(T) = \sum_{n \geq 0}\mathbb{P}(T > n) \leq N\sum_{j \geq 0}(1 - p^N)^j = \frac{N}{p^N} < +\infty.$$
En particulier $T < +\infty$ presque sûrement et $S_T \in \{0 ; N\}$.

**Étape 2 : arrêter une martingale.** Soit $(M_n)$ une martingale. Comme $\{T > n\} \in \mathcal{F}_n$,
$$\mathbb{E}\big(M_{(n+1) \wedge T} - M_{n \wedge T} \mid \mathcal{F}_n\big) = \mathbf{1}_{T > n}\,\mathbb{E}(M_{n+1} - M_n \mid \mathcal{F}_n) = 0.$$
Donc $\mathbb{E}(M_{n \wedge T}) = \mathbb{E}(M_0)$ pour tout $n$.

**Étape 3 : probabilité de succès, $p \neq \frac{1}{2}$.** Posons $M_n = \rho^{S_n}$, bornée pour chaque $n$. Par indépendance de $\varepsilon_{n+1}$ et de $\mathcal{F}_n$,
$$\mathbb{E}(M_{n+1} \mid \mathcal{F}_n) = \rho^{S_n}\,\mathbb{E}(\rho^{\varepsilon_{n+1}}) = \rho^{S_n}\Big(p \cdot \frac{q}{p} + q \cdot \frac{p}{q}\Big) = \rho^{S_n}(q + p) = M_n.$$
D'après l'étape 2, $\mathbb{E}(\rho^{S_{n \wedge T}}) = \rho^a$. Or $0 \leq S_{n \wedge T} \leq N$, donc $\rho^{S_{n \wedge T}} \leq \max(1, \rho^N)$, et $S_{n \wedge T} \to S_T$ presque sûrement. Par convergence dominée, $\mathbb{E}(\rho^{S_T}) = \rho^a$, c'est-à-dire $(1 - u) + u\rho^N = \rho^a$. Comme $\rho \neq 1$, on obtient $u = \frac{1 - \rho^a}{1 - \rho^N}$.

**Étape 4 : durée, $p \neq \frac{1}{2}$.** $S_n - (p - q)n$ est une martingale, car $\mathbb{E}(\varepsilon_{n+1}) = p - q$. Donc $\mathbb{E}(S_{n \wedge T}) = a + (p - q)\,\mathbb{E}(n \wedge T)$. Quand $n \to +\infty$, le membre de gauche tend vers $\mathbb{E}(S_T) = Nu$ (convergence dominée) et $\mathbb{E}(n \wedge T) \to \mathbb{E}(T)$ (convergence monotone). D'où $\mathbb{E}(T) = \frac{Nu - a}{p - q}$.

**Étape 5 : cas $p = \frac{1}{2}$.** $(S_n)$ est une martingale : le même passage à la limite donne $Nu = a$. De plus $\mathbb{E}(S_{n+1}^2 \mid \mathcal{F}_n) = S_n^2 + 2S_n\mathbb{E}(\varepsilon_{n+1}) + 1 = S_n^2 + 1$, donc $(S_n^2 - n)$ est une martingale et $\mathbb{E}(S_{n \wedge T}^2) = a^2 + \mathbb{E}(n \wedge T)$. À la limite, $N^2u = a^2 + \mathbb{E}(T)$, soit $\mathbb{E}(T) = Na - a^2$. $\blacksquare$

**Retour à la question.** Avec $a = 10$, $N = 20$ et $\rho = \frac{19}{18}$, $u = \frac{1}{1 + \rho^{10}} \approx 0{,}368$, pour une durée moyenne d'environ $98$ coups. En misant tout en une fois, la probabilité de succès est $\frac{18}{37} \approx 0{,}486$. Dans un jeu défavorable, multiplier les petites mises laisse agir la loi des grands nombres contre le joueur : **il vaut mieux tout miser**, si l'on tient à jouer.` + py(
          'import numpy as np',
          'rng = np.random.default_rng(4)',
          'p, a, N, essais = 18/37, 10, 20, 50_000',
          's, t = np.full(essais, a), np.zeros(essais, dtype=int)',
          'actif = np.ones(essais, dtype=bool)',
          'while actif.any():                               # une boucle = un coup pour tous les joueurs',
          '    s[actif] += np.where(rng.random(actif.sum()) < p, 1, -1)',
          '    t[actif] += 1',
          '    actif = (s > 0) & (s < N)',
          'rho = (1 - p) / p',
          'print((s == N).mean(), (1 - rho**a) / (1 - rho**N))   # environ 0.368',
          'print(t.mean())                                       # environ 97.7'
        ) + r`**Critique.** L'indépendance des coups est raisonnable pour une roulette. La mise constante est un choix du joueur, pas une loi de la nature : on peut étudier d'autres stratégies. Quelle que soit la stratégie, la fortune est une surmartingale et l'espérance finale ne dépasse pas $a$ : la probabilité d'atteindre $2a$ ne peut donc pas dépasser $\frac{1}{2}$.`,
        tips: [
          r`Justifier l'échange de limite et d'espérance : c'est là que se logent les hypothèses du théorème d'arrêt. Contre-exemple à connaître : pour la marche symétrique issue de $0$ et $T$ premier passage en $1$, $T$ est fini presque sûrement mais $\mathbb{E}(S_T) = 1 \neq 0$.`,
          r`Savoir retrouver $u$ sans martingale : $u_x = pu_{x+1} + qu_{x-1}$, avec $u_0 = 0$ et $u_N = 1$.`,
          r`Interpréter $\rho$ : pour $\rho > 1$ et $a$ grand, $u \approx \rho^{-(N-a)}$. La probabilité de succès dépend surtout de la distance à parcourir.`
        ]
      },
      {
        title: 'Combien de temps une machine garde-t-elle la mémoire de son état initial ?',
        lessons: agregLecons([205, 226, 262, 264], []),
        statement: r`**Question.** Une machine est neuve, usée ou en panne, et évolue selon la matrice $P$ de la première méthode. On sait qu'à long terme elle est en panne $\frac{3}{35}$ du temps. À partir de combien de jours peut-on oublier son état initial ? Et sur combien de jours faut-il l'observer pour estimer cette proportion ?

**Théorème.** Soit $P$ une matrice stochastique sur un ensemble fini $E$. On suppose qu'il existe $m \geq 1$, $\delta \in ]0 ; 1]$ et une probabilité $\nu$ sur $E$ tels que $P^m(x, y) \geq \delta\nu(y)$ pour tous $x, y \in E$. On note $\|w\|_1 = \sum_{x}|w(x)|$. Alors :
1. $P$ admet une unique probabilité stationnaire $\pi$ et, pour toute loi initiale $\mu$, $\|\mu P^n - \pi\|_1 \leq 2(1 - \delta)^{\lfloor n/m \rfloor}$ ;
2. pour toute $f : E \to \mathbb{R}$, $\dfrac{1}{n}\displaystyle\sum_{k=1}^nf(X_k) \to \pi(f) = \sum_x\pi(x)f(x)$ dans $L^2$, avec une erreur quadratique majorée par $\dfrac{16m\|f\|_\infty^2}{\delta n}$.`,
        proof: r`:::idee
Quel que soit l'état de départ, la chaîne a, tous les $m$ pas, une probabilité au moins $\delta$ d'oublier d'où elle vient et de repartir selon la même loi $\nu$. L'application $\mu \mapsto \mu P^m$ est donc une contraction sur l'ensemble des probabilités : le théorème du point fixe donne la loi stationnaire et la vitesse.
:::

**Étape 1 : contraction.** Soit $w : E \to \mathbb{R}$ (vecteur ligne) de somme nulle. Pour $y \in E$, $wP^m(y) = \sum_xw(x)\big(P^m(x, y) - \delta\nu(y)\big)$, puisque $\sum_xw(x) = 0$. Les facteurs entre parenthèses sont positifs, donc
$$\|wP^m\|_1 \leq \sum_x|w(x)|\sum_y\big(P^m(x, y) - \delta\nu(y)\big) = (1 - \delta)\|w\|_1.$$
Le même calcul avec $P$ et $\delta = 0$ donne $\|wP\|_1 \leq \|w\|_1$ pour tout $w$.

**Étape 2 : point fixe.** L'ensemble $\Pi$ des probabilités sur $E$ est un fermé de l'espace de dimension finie $(\mathbb{R}^E, \|\cdot\|_1)$, donc complet. L'application $\mu \mapsto \mu P^m$ envoie $\Pi$ dans $\Pi$, et l'étape 1 appliquée à $w = \mu - \mu'$ montre qu'elle est contractante, de rapport $1 - \delta < 1$. Par le théorème du point fixe de Banach, elle a un unique point fixe $\pi$. Or $\pi P \in \Pi$ vérifie $(\pi P)P^m = (\pi P^m)P = \pi P$ : par unicité, $\pi P = \pi$. Réciproquement, toute probabilité stationnaire pour $P$ est un point fixe de $\mu \mapsto \mu P^m$, donc égale à $\pi$.

**Étape 3 : vitesse (point 1).** Écrivons $n = jm + s$ avec $0 \leq s < m$. Alors $\mu P^n - \pi = (\mu - \pi)P^{jm}P^s$, donc $\|\mu P^n - \pi\|_1 \leq (1 - \delta)^j\|\mu - \pi\|_1 \leq 2(1 - \delta)^j$.

**Étape 4 : moyennes temporelles (point 2).** Soit $g = f - \pi(f)$, de sorte que $\pi(g) = 0$ et $\|g\|_\infty \leq 2\|f\|_\infty = K$. Pour $i \geq 0$ et $x \in E$, en appliquant l'étape 3 à la masse de Dirac en $x$,
$$|P^ig(x)| = \Big|\sum_y\big(P^i(x, y) - \pi(y)\big)g(y)\Big| \leq 2K(1 - \delta)^{\lfloor i/m \rfloor}.$$
Pour $k \leq l$, la propriété de Markov donne $\mathbb{E}(g(X_k)g(X_l)) = \mathbb{E}\big(g(X_k)\,(P^{l-k}g)(X_k)\big)$, donc $|\mathbb{E}(g(X_k)g(X_l))| \leq 2K^2(1 - \delta)^{\lfloor(l-k)/m\rfloor}$. On développe le carré :
$$\mathbb{E}\Big(\Big(\frac{1}{n}\sum_{k=1}^ng(X_k)\Big)^2\Big) \leq \frac{2}{n^2}\sum_{k=1}^n\sum_{l=k}^n|\mathbb{E}(g(X_k)g(X_l))| \leq \frac{2}{n^2} \cdot n \cdot 2K^2\sum_{i \geq 0}(1-\delta)^{\lfloor i/m \rfloor} = \frac{4K^2m}{\delta n},$$
car chaque valeur de $\lfloor i/m \rfloor$ est prise $m$ fois. Avec $K = 2\|f\|_\infty$, c'est la majoration annoncée. $\blacksquare$

**Retour à la question.** On calcule $P^2 = \begin{pmatrix} 0{,}81 & 0{,}16 & 0{,}03 \\ 0{,}24 & 0{,}49 & 0{,}27 \\ 0{,}88 & 0{,}08 & 0{,}04 \end{pmatrix}$. Les minimums des colonnes sont $0{,}24$, $0{,}08$ et $0{,}03$ : on peut prendre $m = 2$, $\delta = 0{,}35$ et $\nu = \frac{1}{0{,}35}(0{,}24 ; 0{,}08 ; 0{,}03)$. Donc $\|\mu P^n - \pi\|_1 \leq 2 \times 0{,}65^{\lfloor n/2 \rfloor}$ : au bout de $22$ jours, l'écart est inférieur à $0{,}02$, **quel que soit l'état initial**.` + py(
          'import numpy as np',
          'P = np.array([[.9, .1, 0], [0, .7, .3], [.8, 0, .2]])',
          'pi = np.array([24, 8, 3]) / 35',
          'print(np.linalg.eigvals(P))              # 1, 0.5 et 0.3',
          'for n in (2, 5, 10, 22):',
          '    ecart = np.abs(np.linalg.matrix_power(P, n) - pi).sum(axis=1).max()',
          '    print(n, ecart, 2 * 0.65**(n // 2))  # écart réel, puis borne du théorème'
        ) + r`**Critique.** La borne est robuste mais pessimiste : les valeurs propres de $P$ sont $1$, $0{,}5$ et $0{,}3$, et l'écart réel décroît comme $0{,}5^n$. Il est inférieur à $0{,}005$ dès $n = 10$. En revanche, l'estimation de $\pi_3$ par la fréquence observée n'a qu'une précision en $\frac{1}{\sqrt{n}}$ : un mois suffit pour oublier l'état initial, mais il faut des années de relevés pour connaître la proportion de pannes à un point près. Ce sont deux échelles de temps différentes.`,
        tips: [
          r`Savoir quand l'hypothèse est vérifiée : une chaîne irréductible et apériodique sur un ensemble fini a une puissance $P^m$ à coefficients tous strictement positifs ; on prend alors $\delta\nu(y) = \min_xP^m(x, y)$.`,
          r`Donner un exemple où elle est en défaut : $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, périodique. La loi stationnaire existe et est unique, mais $\mu P^n$ ne converge pas.`,
          r`Le théorème ergodique donne mieux que l'étape 4 : une convergence presque sûre, sans apériodicité. L'intérêt de la preuve présentée est de fournir une vitesse.`
        ]
      },
      {
        title: 'Huit arrivées en une heure, est-ce exceptionnel ? Le processus de Poisson',
        lessons: agregLecons([261, 264, 266], []),
        statement: r`**Question.** Un service d'urgence a enregistré $142$ arrivées en $40$ heures. Hier, $8$ personnes sont arrivées en une heure. Faut-il y voir un événement anormal ?

**Modèle.** Les durées entre arrivées successives sont indépendantes et de loi $\mathcal{E}(\lambda)$ : beaucoup de personnes, chacune ayant une très faible probabilité de venir, sans lien entre elles. On pose $T_n = E_1 + \dots + E_n$ et $N_t = \operatorname{card}\{n \geq 1 : T_n \leq t\}$.

**Théorème.** Soit $0 = s_0 < s_1 < \dots < s_k$. Les variables $N_{s_i} - N_{s_{i-1}}$, $1 \leq i \leq k$, sont indépendantes, et $N_{s_i} - N_{s_{i-1}}$ suit la loi de Poisson de paramètre $\lambda(s_i - s_{i-1})$.`,
        proof: r`:::idee
On connaît la densité du vecteur des premiers instants d'arrivée. L'événement étudié dit seulement dans quel intervalle tombe chacun d'eux : sa probabilité est l'intégrale de cette densité sur un produit d'ensembles de volumes connus.
:::

**Étape 1 : loi du vecteur des instants d'arrivée.** $(E_1, \dots, E_{n+1})$ a pour densité $\prod_{i=1}^{n+1}\lambda e^{-\lambda x_i}\mathbf{1}_{x_i > 0}$. L'application linéaire $(x_1, \dots, x_{n+1}) \mapsto (x_1, x_1 + x_2, \dots, x_1 + \dots + x_{n+1})$ est bijective, de déterminant $1$ (matrice triangulaire à diagonale de $1$). Donc $(T_1, \dots, T_{n+1})$ a pour densité
$$(t_1, \dots, t_{n+1}) \mapsto \lambda^{n+1}e^{-\lambda t_{n+1}}\,\mathbf{1}_{0 < t_1 < \dots < t_{n+1}}.$$

**Étape 2 : écrire l'événement.** Soit $n_1, \dots, n_k \in \mathbb{N}$, $n = n_1 + \dots + n_k$ et $B = \bigcap_{i=1}^k\{N_{s_i} - N_{s_{i-1}} = n_i\}$. Les arrivées étant rangées dans l'ordre croissant, $B$ est réalisé si et seulement si les $n_1$ premiers instants $T_1, \dots, T_{n_1}$ sont dans $]0 ; s_1]$, les $n_2$ suivants dans $]s_1 ; s_2]$, etc., et si $T_{n+1} > s_k$.

**Étape 3 : calcul.** Notons $\Delta$ l'ensemble des $(t_1, \dots, t_n)$ avec $t_1 < \dots < t_n$ répartis comme ci-dessus. Par le théorème de Fubini-Tonelli, si $n \geq 1$,
$$\mathbb{P}(B) = \int_\Delta\Big(\int_{s_k}^{+\infty}\lambda^{n+1}e^{-\lambda t_{n+1}}\,dt_{n+1}\Big)dt_1 \cdots dt_n = \lambda^ne^{-\lambda s_k}\operatorname{Vol}(\Delta).$$
L'ensemble $\Delta$ est un produit : la contribution de l'intervalle $]s_{i-1} ; s_i]$, de longueur $\ell_i = s_i - s_{i-1}$, est l'ensemble des $n_i$-uplets strictement croissants de cet intervalle. À un ensemble négligeable près, le cube $]s_{i-1} ; s_i]^{n_i}$ est la réunion disjointe des $n_i!$ images de cet ensemble par permutation des coordonnées, toutes de même volume. Son volume est donc $\frac{\ell_i^{n_i}}{n_i!}$, et $\operatorname{Vol}(\Delta) = \prod_{i=1}^k\frac{\ell_i^{n_i}}{n_i!}$. Comme $s_k = \ell_1 + \dots + \ell_k$ et $n = n_1 + \dots + n_k$,
$$\mathbb{P}(B) = \prod_{i=1}^ke^{-\lambda\ell_i}\frac{(\lambda\ell_i)^{n_i}}{n_i!}.$$
Pour $n = 0$, $\mathbb{P}(B) = \mathbb{P}(T_1 > s_k) = e^{-\lambda s_k}$, et la formule est encore vraie.

**Étape 4 : conclusion.** La somme de ces probabilités sur tous les $(n_1, \dots, n_k) \in \mathbb{N}^k$ vaut $1$ : presque sûrement, $N_{s_k}$ est fini. La loi jointe des accroissements est le produit de lois de Poisson de paramètres $\lambda\ell_i$ : ils sont indépendants, avec les lois annoncées. $\blacksquare$

**Retour à la question.** Le théorème fournit $N_{40} \sim \mathcal{P}(40\lambda)$. L'estimateur $\hat\lambda = \frac{N_{40}}{40}$ est sans biais et vaut $3{,}55$ arrivées par heure ; l'intervalle asymptotique à $95\,\%$ est $3{,}55 \pm 1{,}96\sqrt{\frac{3{,}55}{40}}$, soit $[2{,}97 ; 4{,}13]$. Pour une heure fixée, $\mathbb{P}(N_1 \geq 8) \approx 0{,}029$ avec $\lambda = 3{,}55$. C'est peu pour **une** heure choisie d'avance ; mais sur $40$ heures, on attend en moyenne $40 \times 0{,}029 \approx 1{,}1$ heure de ce type, et la probabilité d'en observer au moins une est $1 - (1 - 0{,}029)^{40} \approx 0{,}69$. **Ce n'est donc pas exceptionnel** : l'erreur serait de juger, après coup, l'heure la plus chargée comme si elle avait été choisie au hasard.` + py(
          'import numpy as np',
          'from scipy import stats',
          'rng = np.random.default_rng(5)',
          'lam, heures = 142 / 40, 40',
          'print(stats.poisson.sf(7, lam))             # P(N_1 >= 8) : environ 0.029',
          'maxima = []',
          'for _ in range(5000):',
          '    t = np.cumsum(rng.exponential(1 / lam, size=300))   # instants d\'arrivée',
          '    t = t[t <= heures]',
          '    maxima.append(np.histogram(t, bins=heures, range=(0, heures))[0].max())',
          'print(np.mean(np.array(maxima) >= 8))       # une heure au moins à 8 arrivées ou plus',
          'print(1 - stats.poisson.cdf(7, lam)**heures)  # valeur exacte par indépendance'
        ) + r`**Critique.** L'intensité varie entre le jour et la nuit, et un accident amène plusieurs personnes à la fois. On peut comparer la moyenne et la variance des effectifs horaires, égales sous le modèle, ou tester l'ajustement par un $\chi^2$. Une variance nettement supérieure à la moyenne conduit à un processus inhomogène ou à des arrivées groupées, et rend les heures très chargées plus fréquentes encore.`,
        tips: [
          r`Dessiner une trajectoire de $(N_t)$ : sauts de hauteur $1$, durées exponentielles, continuité à droite.`,
          r`La même preuve donne la loi des instants de saut sachant $N_t = n$ : densité constante $\frac{n!}{t^n}$ sur $\{0 < t_1 < \dots < t_n < t\}$, donc un échantillon uniforme ordonné.`,
          r`Être prêt à simuler le processus de deux façons : par sommes cumulées d'exponentielles, ou en tirant $N_t$ puis des instants uniformes que l'on trie.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Une chaîne de Markov sur un espace d'états fini admet une unique probabilité stationnaire.`, v: false, a: r`L'existence est vraie : toute valeur d'adhérence de $\frac{1}{n}\sum_{k < n}\mu P^k$ convient, par compacité. L'unicité est fausse sans irréductibilité : pour $P = I$, toute probabilité est stationnaire.` },
      { q: r`Si une chaîne finie est irréductible, de probabilité stationnaire $\pi$, alors $\mathbb{P}(X_n = y) \to \pi(y)$ pour tout $y$.`, v: false, a: r`Il manque l'apériodicité. Pour $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $X_0 = 1$, $\mathbb{P}(X_n = 1)$ vaut alternativement $1$ et $0$, alors que $\pi = \big(\frac{1}{2}, \frac{1}{2}\big)$. En revanche, la proportion du temps passé en $y$ tend bien vers $\pi(y)$.` },
      { q: r`Si $(M_n)$ est une martingale et $T$ un temps d'arrêt fini presque sûrement, alors $\mathbb{E}(M_T) = \mathbb{E}(M_0)$.`, v: false, a: r`Soit $S_n$ la marche simple symétrique issue de $0$ et $T$ le premier passage en $1$. La marche est récurrente et irréductible, donc $T < +\infty$ presque sûrement, mais $S_T = 1$ et $\mathbb{E}(S_0) = 0$. Ici $\mathbb{E}(T) = +\infty$ : aucune des hypothèses usuelles n'est vérifiée.` },
      { q: r`La somme de deux processus de Poisson indépendants est un processus de Poisson.`, v: true, a: r`Les accroissements de $N + N'$ sur des intervalles disjoints sont indépendants, et $(N + N')_{t+s} - (N + N')_t$ suit la loi $\mathcal{P}(\lambda s) * \mathcal{P}(\mu s) = \mathcal{P}((\lambda + \mu)s)$. Presque sûrement, les deux processus n'ont aucun saut commun, donc tous les sauts valent $1$.` },
      { q: r`Si $X$ et $Y$ sont de loi normale et si $\operatorname{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, v: false, a: r`Soit $X \sim \mathcal{N}(0, 1)$ et $\varepsilon$ indépendante, uniforme sur $\{-1 ; 1\}$. $Y = \varepsilon X$ suit $\mathcal{N}(0, 1)$ et $\operatorname{Cov}(X, Y) = \mathbb{E}(\varepsilon)\mathbb{E}(X^2) = 0$. Mais $|X| = |Y|$. Le couple n'est pas gaussien : $\mathbb{P}(X + Y = 0) = \frac{1}{2}$.` },
      { q: r`Une valeur $p$ égale à $0{,}03$ signifie que l'hypothèse nulle a $3\,\%$ de chances d'être vraie.`, v: false, a: r`Elle signifie que, **si** l'hypothèse nulle est vraie, un résultat au moins aussi défavorable s'observe avec la probabilité $0{,}03$. Dans ce cadre, l'hypothèse nulle n'est pas aléatoire : elle est vraie ou fausse.` },
      { q: r`Une martingale positive converge presque sûrement vers une variable intégrable.`, v: true, a: r`$\mathbb{E}(|M_n|) = \mathbb{E}(M_n) = \mathbb{E}(M_0)$ : elle est bornée dans $L^1$, et le théorème de convergence s'applique. Mais l'espérance peut se perdre à la limite : si les $\xi_i$ sont indépendantes, uniformes sur $\{0 ; 2\}$, $M_n = \xi_1 \cdots \xi_n$ est d'espérance $1$ et tend vers $0$ presque sûrement.` }
    ],
    traps: [
      r`Mélanger les rôles : pour une chaîne irréductible, la récurrence positive donne l'existence d'une loi stationnaire, l'irréductibilité son unicité, et l'apériodicité n'intervient que dans la convergence en loi.`,
      r`Écrire $P\pi = \pi$ au lieu de $\pi P = \pi$ : le vecteur constant $\mathbf{1}$ vérifie toujours $P\mathbf{1} = \mathbf{1}$ et n'apprend rien.`,
      r`Appliquer un théorème d'arrêt sans vérifier d'hypothèse, ou parler de martingale sans préciser la filtration.`,
      r`Tracer une « trajectoire » de $\overline{X}_n$ en relançant une simulation indépendante pour chaque $n$ : la courbe obtenue, très irrégulière, n'illustre pas une convergence presque sûre.`,
      r`Conclure « $H_0$ est vraie » quand un test ne rejette pas, ou annoncer un test sans donner la statistique, sa loi sous $H_0$ et la région de rejet.`
    ],
    juryQuestions: [
      { q: r`Donner un instant aléatoire naturel qui n'est pas un temps d'arrêt.`, a: r`Le dernier passage d'une marche en $0$ avant l'instant $100$ : pour savoir s'il vaut $n$, il faut connaître la suite de la trajectoire jusqu'à $100$. La propriété de Markov forte ne s'y applique pas : après cet instant, la marche ne repasse plus en $0$ avant $100$, ce n'est donc pas une marche issue de $0$ ordinaire.` },
      { q: r`Des bus passent selon un processus de Poisson, en moyenne toutes les $10$ minutes. Combien de temps attend-on en arrivant à un instant quelconque ? N'est-ce pas paradoxal ?`, a: r`$10$ minutes en moyenne, par absence de mémoire, et non $5$. L'intervalle dans lequel on arrive n'est pas typique : un instant donné tombe plus souvent dans un grand intervalle. Loin de l'origine, sa longueur moyenne est de $20$ minutes. Avec des bus parfaitement réguliers, l'attente moyenne serait de $5$ minutes : la régularité compte autant que la fréquence.` },
      { q: r`Comment vérifier que des durées suivent une loi exponentielle ?`, a: r`Graphiquement, on trace $\ln(1 - F_n(x))$ : les points doivent s'aligner sur une droite de pente $-\lambda$ passant par l'origine. On peut ensuite faire un test du $\chi^2$ après regroupement en classes, en retirant un degré de liberté pour le paramètre estimé. Le test de Kolmogorov-Smirnov, lui, suppose $\lambda$ fixé d'avance ; sinon, il faut recalculer le seuil par simulation.` },
      { q: r`Pourquoi la loi de Student remplace-t-elle la loi normale ?`, a: r`Parce que $\sigma$ est inconnu et remplacé par $S_n$, qui est aléatoire. Pour un échantillon gaussien, le théorème de Cochran donne la loi exacte du quotient, $t(n-1)$, aux queues plus épaisses. Quand $n$ est grand, elle se confond avec $\mathcal{N}(0, 1)$, et le lemme de Slutsky permet alors de se passer de l'hypothèse gaussienne.` },
      { q: r`Que reste-t-il des théorèmes de convergence pour une chaîne irréductible, récurrente positive et périodique ?`, a: r`Le théorème ergodique, donc la convergence presque sûre des moyennes, et la convergence de $\frac{1}{n}\sum_{k \leq n}\mathbb{P}(X_k = y)$ vers $\pi(y)$. Seule la convergence de $\mathbb{P}(X_n = y)$ peut échouer. On la rétablit en rendant la chaîne paresseuse : $P' = \frac{1}{2}(I + P)$ a la même loi stationnaire et est apériodique.` },
      { q: r`Dans la régression $Y = a + bx + \varepsilon$, comment choisir les abscisses pour estimer au mieux la pente ?`, a: r`$\operatorname{Var}(\hat b) = \frac{\sigma^2}{\sum(x_i - \bar{x})^2}$ : à nombre de mesures fixé, on place la moitié des points à chaque extrémité de l'intervalle autorisé. Mais ce choix interdit de détecter une courbure. On garde donc quelques points intermédiaires : on paie en précision la possibilité de critiquer le modèle.` }
    ],
    recap: [
      r`Question, modèle justifié, démonstration, programme commenté, critique, réponse.`,
      r`Chaîne irréductible sur un ensemble fini : récurrente positive, unique probabilité stationnaire $\pi P = \pi$, avec $\pi(x) = \frac{1}{\mathbb{E}_x(T_x)}$.`,
      r`Moyennes temporelles : irréductible et récurrente positive suffit. Convergence en loi : il faut en plus l'apériodicité.`,
      r`Processus de Poisson : $N_{t+s} - N_t \sim \mathcal{P}(\lambda s)$, accroissements indépendants ; sachant $N_t = n$, instants uniformes sur $[0 ; t]$.`,
      r`Arrêt : $\mathbb{E}(M_T) = \mathbb{E}(M_0)$ si $T$ borné, ou domination par une variable intégrable, ou $\mathbb{E}(T) < +\infty$ et accroissements bornés.`,
      r`Vecteur gaussien : covariance nulle $\Leftrightarrow$ indépendance, à condition que le **couple** soit gaussien.`,
      r`Cochran : projections orthogonales indépendantes, $\frac{\|\pi_i(X)\|^2}{\sigma^2} \sim \chi^2(\dim E_i)$ pour $X \sim \mathcal{N}(0, \sigma^2I_n)$.`,
      r`Test : statistique, loi sous $H_0$, région de rejet, décision. Ne pas rejeter n'est pas démontrer.`
    ],
    flashcards: [
      { q: 'Définition d\'un temps d\'arrêt ?', a: r`$T$ à valeurs dans $\mathbb{N} \cup \{+\infty\}$ tel que $\{T = n\} \in \mathcal{F}_n$ pour tout $n$ : on sait à l'instant $n$ si l'on s'arrête, sans connaître l'avenir.` },
      { q: 'Théorème ergodique pour une chaîne de Markov ?', a: r`Chaîne irréductible et récurrente positive, $f$ intégrable pour $\pi$ : $\frac{1}{n}\sum_{k \leq n}f(X_k) \to \pi(f)$ presque sûrement, pour toute loi initiale.` },
      { q: r`Que vaut $\mathbb{E}_x(T_x)$, temps moyen de retour en $x$ ?`, a: r`$\frac{1}{\pi(x)}$, pour une chaîne irréductible récurrente positive.` },
      { q: 'Trois propriétés du processus de Poisson ?', a: r`Accroissements indépendants, stationnaires, $N_{t+s} - N_t \sim \mathcal{P}(\lambda s)$. Les durées entre sauts sont indépendantes de loi $\mathcal{E}(\lambda)$.` },
      { q: 'Conditions pour appliquer le théorème d\'arrêt ?', a: r`$T$ borné ; ou $T$ fini presque sûrement et $(M_{n \wedge T})$ dominée par une variable intégrable ; ou $\mathbb{E}(T) < +\infty$ et accroissements bornés.` },
      { q: 'Énoncé du théorème de Cochran ?', a: r`Si $X \sim \mathcal{N}(0, \sigma^2I_n)$ et $\mathbb{R}^n = \bigoplus^\perp E_i$, les projections $\pi_i(X)$ sont indépendantes et $\frac{\|\pi_i(X)\|^2}{\sigma^2} \sim \chi^2(\dim E_i)$.` },
      { q: r`Estimateur des moindres carrés et sa loi ?`, a: r`$\hat\beta = (A^{\mathsf T}A)^{-1}A^{\mathsf T}Y \sim \mathcal{N}(\beta, \sigma^2(A^{\mathsf T}A)^{-1})$, indépendant de $\hat\sigma^2 = \frac{\|Y - A\hat\beta\|^2}{n-p}$.` },
      { q: r`Loi limite de la statistique du $\chi^2$ d'ajustement ?`, a: r`$\chi^2(k - 1)$ pour $k$ classes et une loi entièrement fixée ; $\chi^2(k - 1 - q)$ si $q$ paramètres sont estimés.` },
      { q: 'Coût moyen de la méthode du rejet ?', a: r`Si $f \leq cg$, le nombre d'essais suit la loi $\mathcal{G}\big(\frac{1}{c}\big)$ : $c$ essais en moyenne par valeur acceptée.` }
    ]
  };

  // ----- Exercices rédigés : X = réponse à saisir, Q = choix parmi quatre -----
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, extra) => Object.assign({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  }, extra || {});
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });

  const EXERCISES = [
    X(1, 1, 'Un client fidèle ou volage', 'Déterminer une loi stationnaire',
      r`Chaque mois, un client de la marque A lui reste fidèle avec la probabilité $0{,}7$ et passe sinon à la marque B ; un client de B y reste avec la probabilité $0{,}8$ et passe sinon à A. Vers quelle proportion tend, à long terme, la part de marché de A ? (Valeur exacte : fraction ou décimal.)`, '2/5',
      r`À l'équilibre, le flux de A vers B est égal au flux de B vers A.`,
      r`Résolvez $0{,}3\,\pi_A = 0{,}2\,\pi_B$ avec $\pi_A + \pi_B = 1$.`,
      r`La chaîne à deux états est irréductible et apériodique. L'équation d'équilibre $0{,}3\,\pi_A = 0{,}2\,\pi_B$ et $\pi_A + \pi_B = 1$ donnent $\pi_A = \frac{0{,}2}{0{,}5} =$ **2/5**.`,
      { acceptedAnswers: ['0,4', '0.4'] }),
    Q(2, 1, 'Reconnaître un temps d\'arrêt', 'Utiliser les temps d\'arrêt',
      r`Soit $(S_n)$ une marche aléatoire simple. Lequel de ces instants n'est **pas** un temps d'arrêt pour la filtration naturelle de la marche ?`,
      [r`Le premier instant $n \leq 50$ où $S_n$ atteint son maximum sur $\{0, \dots, 50\}$`, r`Le premier instant où $S_n = 5$`, r`Le troisième retour en $0$`, r`Le plus petit des deux instants : $20$, et le premier passage en $-3$`], 0,
      r`Demandez-vous, pour chacun, si l'on peut dire « c'est maintenant » sans connaître la suite.`,
      r`Pour savoir qu'un maximum sur $\{0, \dots, 50\}$ est atteint, que faut-il avoir observé ?`,
      r`Savoir que le maximum sur $\{0, \dots, 50\}$ est atteint à l'instant $n$ exige de connaître $S_{n+1}, \dots, S_{50}$. Les trois autres se décident avec le seul passé ; en particulier, le minimum de deux temps d'arrêt en est un, et une constante aussi.`),
    X(3, 1, 'Sixième arrivée', 'Utiliser un processus de Poisson',
      r`Des appels arrivent selon un processus de Poisson d'intensité $3$ par heure. Quelle est l'espérance, en heures, de l'instant du sixième appel ?`, '2',
      r`Cet instant est une somme de durées entre appels successifs.`,
      r`Chaque durée suit la loi $\mathcal{E}(3)$, d'espérance $\frac{1}{3}$.`,
      r`$T_6 = E_1 + \dots + E_6$ avec des $E_i$ de loi $\mathcal{E}(3)$, donc $\mathbb{E}(T_6) = 6 \times \frac{1}{3} =$ **2** heures. ($T_6$ suit la loi $\Gamma(6, 3)$.)`),
    X(4, 2, 'Durée d\'un jeu équitable', 'Utiliser un théorème d\'arrêt',
      r`Deux joueurs jouent à pile ou face avec une pièce équilibrée ; à chaque coup, le perdant donne un jeton au gagnant. Au départ, l'un a $3$ jetons et l'autre $7$. Quel est le nombre moyen de coups avant que l'un des deux soit ruiné ?`, '21',
      r`Cherchez une martingale qui fait intervenir à la fois $S_n^2$ et $n$.`,
      r`$S_n^2 - n$ est une martingale. On a $\mathbb{P}(S_T = 10) = \frac{3}{10}$.`,
      r`Soit $S_n$ la fortune du premier joueur, $S_0 = 3$, arrêtée en $0$ ou $10$. $(S_n)$ est une martingale : $\mathbb{P}(S_T = 10) = \frac{3}{10}$. $(S_n^2 - n)$ aussi : $\mathbb{E}(T) = \mathbb{E}(S_T^2) - 9 = 100 \times \frac{3}{10} - 9 =$ **21**. On retrouve $a(N - a) = 3 \times 7$.`),
    X(5, 2, 'Des petits pois à comparer', 'Calculer une statistique de test',
      r`Un modèle génétique prévoit trois types de plantes dans les proportions $\frac{1}{4}$, $\frac{1}{2}$, $\frac{1}{4}$. Sur $100$ plantes, on observe $30$, $50$ et $20$. Combien vaut la statistique du $\chi^2$ d'ajustement ?`, '2',
      r`Commencez par les effectifs théoriques.`,
      r`Effectifs théoriques : $25$, $50$, $25$. Sommez les $\frac{(\text{observé} - \text{théorique})^2}{\text{théorique}}$.`,
      r`$D = \frac{(30-25)^2}{25} + \frac{(50-50)^2}{50} + \frac{(20-25)^2}{25} = 1 + 0 + 1 =$ **2**. On la compare au quantile de $\chi^2(2)$ d'ordre $0{,}95$, soit $5{,}99$ : on ne rejette pas le modèle.`),
    X(6, 2, 'Simuler une loi bêta par rejet', 'Simuler une variable aléatoire',
      r`On simule la densité $f(x) = 6x(1-x)$ sur $[0 ; 1]$ par la méthode du rejet, à partir de la loi uniforme et avec la meilleure constante possible. Combien d'essais faut-il en moyenne pour obtenir une valeur ? (Valeur exacte : fraction ou décimal.)`, '3/2',
      r`La meilleure constante est le plus petit $c$ tel que $f \leq c$.`,
      r`Le maximum de $f$ est atteint en $\frac{1}{2}$, et le nombre d'essais suit une loi géométrique de paramètre $\frac{1}{c}$.`,
      r`$f$ est maximale en $\frac{1}{2}$, avec $f\big(\frac{1}{2}\big) = \frac{3}{2}$ : la meilleure constante est $c = \frac{3}{2}$. Chaque essai est accepté avec la probabilité $\frac{1}{c}$, donc il faut en moyenne $c =$ **3/2** essais.`,
      { acceptedAnswers: ['1,5', '1.5'] }),
    Q(7, 2, 'Un seul appel dans l\'heure', 'Utiliser un processus de Poisson',
      r`Sachant qu'un processus de Poisson d'intensité $\lambda$ a eu exactement un saut sur $[0 ; 1]$, quelle est la loi de l'instant de ce saut ?`,
      [r`La loi uniforme sur $[0 ; 1]$`, r`La loi exponentielle de paramètre $\lambda$`, r`La loi exponentielle de paramètre $\lambda$ conditionnée à être inférieure à $1$`, r`Une loi de densité proportionnelle à $xe^{-\lambda x}$ sur $[0 ; 1]$`], 0,
      r`Calculez $\mathbb{P}(T_1 \leq s \mid N_1 = 1)$ pour $s \in [0 ; 1]$, avec les accroissements sur $[0 ; s]$ et $]s ; 1]$.`,
      r`$\{T_1 \leq s, N_1 = 1\} = \{N_s = 1\} \cap \{N_1 - N_s = 0\}$.`,
      r`Par indépendance des accroissements, $\mathbb{P}(T_1 \leq s \mid N_1 = 1) = \frac{\lambda se^{-\lambda s} \times e^{-\lambda(1-s)}}{\lambda e^{-\lambda}} = s$ : loi uniforme. Le conditionnement par $\{N_1 = 1\}$ impose aussi l'absence d'un second saut, ce qui exclut la loi exponentielle conditionnée à être inférieure à $1$ : celle-ci n'impose que $\{T_1 \leq 1\}$.`),
    X(8, 3, 'Retour à l\'urne vide', 'Utiliser une loi stationnaire',
      r`Quatre boules numérotées sont réparties entre deux urnes. À chaque étape, on tire un numéro au hasard et on change la boule correspondante d'urne. Au départ, l'urne de gauche est vide. Quel est le temps moyen avant qu'elle soit de nouveau vide ?`, '16',
      r`Étudiez la chaîne du nombre de boules à gauche, ou celle, plus simple, de la position de chaque boule.`,
      r`La loi stationnaire du nombre de boules à gauche est $\mathcal{B}\big(4, \frac{1}{2}\big)$. Que vaut $\mathbb{E}_x(T_x)$ ?`,
      r`Le nombre $X_n$ de boules à gauche vérifie $P(k, k+1) = \frac{4-k}{4}$ et $P(k, k-1) = \frac{k}{4}$. La loi $\pi(k) = \binom{4}{k}2^{-4}$ est réversible : $\binom{4}{k}\frac{4-k}{4} = \binom{4}{k+1}\frac{k+1}{4}$. La chaîne est irréductible sur un espace fini, donc $\mathbb{E}_0(T_0) = \frac{1}{\pi(0)} = 2^4 =$ **16**. La chaîne est de période $2$ : cela n'a pas d'importance ici.`),
    X(9, 3, 'Ce qui reste d\'incertitude', 'Utiliser un vecteur gaussien',
      r`$(X, Y)$ est un couple gaussien centré de matrice de covariance $\begin{pmatrix} 4 & 2 \\ 2 & 3 \end{pmatrix}$. Quelle est la variance de $Y$ sachant $X = 5$ ?`, '2',
      r`Cherchez $a$ tel que $Y - aX$ soit indépendante de $X$.`,
      r`$a = \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)} = \frac{1}{2}$ ; la variance cherchée est $\operatorname{Var}(Y - aX)$.`,
      r`$\operatorname{Cov}(Y - \frac{1}{2}X, X) = 2 - 2 = 0$ et le vecteur $(Y - \frac{1}{2}X, X)$ est gaussien : ses composantes sont indépendantes. Sachant $X = 5$, $Y$ a donc la loi de $\frac{5}{2} + (Y - \frac{1}{2}X)$, de variance $3 - 2 \times \frac{1}{2} \times 2 + \frac{1}{4} \times 4 =$ **2**. Elle ne dépend pas de la valeur observée.`),
    Q(10, 3, 'Degrés de liberté des résidus', 'Étudier un modèle linéaire gaussien',
      r`On ajuste, sur $n = 20$ observations, un modèle linéaire gaussien $Y_i = \beta_0 + \beta_1x_i + \beta_2z_i + \beta_3w_i + \varepsilon_i$, dont la matrice est de rang $4$. Quelle est la loi de $\frac{1}{\sigma^2}\|Y - \hat Y\|^2$ ?`,
      [r`$\chi^2(16)$`, r`$\chi^2(17)$`, r`$\chi^2(19)$`, r`Une loi de Student à $16$ degrés de liberté`], 0,
      r`$\hat Y$ est la projection orthogonale de $Y$ sur un sous-espace : de quelle dimension ?`,
      r`N'oubliez pas la constante $\beta_0$ parmi les paramètres, puis appliquez le théorème de Cochran.`,
      r`$Y - \hat Y$ est la projection orthogonale de $\varepsilon$ sur l'orthogonal de l'image de la matrice, de dimension $20 - 4 = 16$. Par le théorème de Cochran, la loi est $\chi^2(16)$.`),
    X(11, 4, 'Visiter tous les sommets d\'un hexagone', 'Combiner propriété de Markov forte et ruine du joueur',
      r`Une marche aléatoire simple symétrique se déplace sur les sommets d'un hexagone : à chaque étape, elle passe à l'un des deux voisins avec probabilité $\frac{1}{2}$. Quel est le nombre moyen d'étapes nécessaires pour avoir visité les six sommets ?`, '15',
      r`Les sommets déjà visités forment un arc. Où se trouve la marche au moment où l'on découvre un nouveau sommet ?`,
      r`Quand $k$ sommets sont visités, la marche est à une extrémité de l'arc : le temps de sortie d'un arc de $k$ sommets depuis une extrémité est une durée de jeu équitable.`,
      r`Quand $k$ sommets ont été visités ($1 \leq k \leq 5$) et que le dernier vient d'être découvert, la marche est à une extrémité de l'arc visité. Le temps avant de sortir de cet arc est la durée d'un jeu équitable partant de $1$, avec bornes $0$ et $k + 1$ : son espérance est $1 \times k = k$. Par la propriété de Markov forte, on additionne : $1 + 2 + 3 + 4 + 5 =$ **15**. (Pour $k = 1$, l'unique étape découvre toujours un nouveau sommet ; pour $k = 5$, le dernier sommet est aux deux bornes à la fois.)`),
    X(12, 4, 'Attendre le motif pile-face-pile', 'Construire une martingale adaptée',
      r`On lance une pièce équilibrée jusqu'à l'apparition de trois lancers consécutifs donnant pile, face, pile. Quel est le nombre moyen de lancers ?`, '10',
      r`Imaginez qu'avant chaque lancer, un nouveau joueur mise $1$ euro sur « pile », puis tout son gain sur « face », puis tout sur « pile », dans un jeu équitable.`,
      r`Le gain total des joueurs moins $n$ est une martingale. À l'instant d'arrêt, quels joueurs ont encore de l'argent ?`,
      r`Chaque joueur double sa mise s'il gagne, et part s'il perd. Soit $G_n$ la somme détenue par les joueurs après le lancer $n$ : $(G_n - n)$ est une martingale nulle en $0$. $T$ est d'espérance finie (majoration géométrique par blocs de trois lancers) et les accroissements sont bornés jusqu'à $T$, donc $\mathbb{E}(T) = \mathbb{E}(G_T)$. À l'instant $T$, le joueur entré avant les trois derniers lancers a gagné trois fois : il possède $8$. Le suivant a parié « pile » et vu « face » : il a tout perdu. Le dernier a parié « pile » et gagné : il possède $2$. Donc $\mathbb{E}(T) = 8 + 2 =$ **10**.`)
  ];

  // ----- Textes de modélisation courts, avec questions et corrigé -----
  const DS = [
    {
      id: 'agreg-23-ds-01', title: 'Texte de modélisation : combien de pièces de rechange ?', difficulty: 2, points: 8,
      statement: r`**Le problème.** Une usine utilise plusieurs centaines de capteurs identiques. Lorsqu'un capteur tombe en panne, on le remplace aussitôt par un capteur pris en réserve. Les commandes sont livrées quatre semaines après avoir été passées. À quel niveau de réserve faut-il commander pour que le risque d'en manquer avant la livraison ne dépasse pas $1\,\%$ ?

**Les données.** Pendant $100$ semaines, on a compté le nombre de pannes hebdomadaires :

| Nombre de pannes | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Nombre de semaines | 28 | 31 | 20 | 13 | 6 | 2 |

**Le modèle.** On suppose que les nombres de pannes des différentes semaines sont indépendants, de même loi de Poisson de paramètre $\lambda > 0$ inconnu.

**Questions**
1. Justifier le choix de la loi de Poisson par un théorème de convergence, et énoncer les hypothèses concrètes qu'il suppose.
2. Déterminer l'estimateur du maximum de vraisemblance $\hat\lambda$ de $\lambda$. Est-il sans biais ? Quel est son risque quadratique ? Le calculer sur les données.
3. Construire un intervalle de confiance asymptotique à $95\,\%$ pour $\lambda$.
4. Tester l'adéquation des données à une loi de Poisson, au niveau $5\,\%$. On regroupera les semaines à $4$ pannes ou plus. On donne les quantiles d'ordre $0{,}95$ : $7{,}81$ pour $\chi^2(3)$ et $9{,}49$ pour $\chi^2(4)$.
5. Répondre à la question de l'usine. Tenir compte de l'incertitude sur $\lambda$.
6. Que devient la réponse si certaines périodes sont plus difficiles que d'autres (chaleur, surcharge) ? Proposer un modèle et une simulation.`,
      solution: r`**1.** Avec $n$ capteurs, chacun tombant en panne dans la semaine avec une petite probabilité $p$, indépendamment des autres, le nombre de pannes suit $\mathcal{B}(n, p)$. Si $np_n \to \lambda$, alors $\mathcal{B}(n, p_n) \to \mathcal{P}(\lambda)$ en loi : pour $k$ fixé, $\binom{n}{k}p_n^k(1 - p_n)^{n-k} \to e^{-\lambda}\frac{\lambda^k}{k!}$. Hypothèses concrètes : capteurs nombreux, pannes rares et indépendantes (pas de panne électrique générale), probabilité constante dans le temps (pas de vieillissement collectif), remplacement immédiat.

**2.** Pour $n = 100$ observations $x_1, \dots, x_n$, $\ln L(\lambda) = -n\lambda + \big(\sum x_i\big)\ln\lambda - \sum\ln(x_i!)$. Si $\sum x_i > 0$, cette fonction est strictement concave sur $\mathbb{R}_+^*$ et sa dérivée s'annule en $\hat\lambda = \overline{X}_n$. Cet estimateur est sans biais, et son risque est $\operatorname{Var}(\overline{X}_n) = \frac{\lambda}{n}$. Ici $\sum x_i = 31 + 40 + 39 + 24 + 10 = 144$, donc $\hat\lambda = 1{,}44$.

**3.** Le théorème central limite donne $\sqrt{n}\frac{\overline{X}_n - \lambda}{\sqrt{\lambda}} \to \mathcal{N}(0, 1)$ en loi. Comme $\overline{X}_n \to \lambda$ presque sûrement, le lemme de Slutsky permet de remplacer $\sqrt{\lambda}$ par $\sqrt{\overline{X}_n}$. Demi-largeur : $1{,}96\sqrt{\frac{1{,}44}{100}} = 0{,}2352$. Intervalle : $[1{,}20 ; 1{,}68]$.

**4.** $H_0$ : « la loi est une loi de Poisson ». Avec $\lambda = 1{,}44$, les effectifs théoriques des classes $0$, $1$, $2$, $3$ et « $4$ ou plus » sont environ $23{,}7$ ; $34{,}1$ ; $24{,}6$ ; $11{,}8$ ; $5{,}8$, tous supérieurs à $5$. La statistique vaut
$$D \approx \frac{(28 - 23{,}7)^2}{23{,}7} + \frac{(31 - 34{,}1)^2}{34{,}1} + \frac{(20 - 24{,}6)^2}{24{,}6} + \frac{(13 - 11{,}8)^2}{11{,}8} + \frac{(8 - 5{,}8)^2}{5{,}8} \approx 2{,}8.$$
Il y a $5$ classes et un paramètre estimé : on compare à $\chi^2(5 - 1 - 1) = \chi^2(3)$. Comme $2{,}8 < 7{,}81$, on ne rejette pas $H_0$. (En toute rigueur, la loi limite est $\chi^2(3)$ si $\lambda$ est estimé à partir des effectifs regroupés ; en l'estimant sur les données complètes, comme ici, le quantile exact est compris entre ceux de $\chi^2(3)$ et de $\chi^2(4)$. La conclusion est la même.)

**5.** Sur quatre semaines indépendantes, le nombre total de pannes suit $\mathcal{P}(4\lambda)$. On cherche le plus petit $s$ tel que $\mathbb{P}(\mathcal{P}(4\lambda) \leq s) \geq 0{,}99$. Avec $4\hat\lambda = 5{,}76$ : la probabilité vaut $0{,}985$ pour $s = 11$ et $0{,}994$ pour $s = 12$. Il faut donc commander dès qu'il reste **$12$ capteurs**. Par prudence, avec la borne supérieure de l'intervalle, $4 \times 1{,}675 = 6{,}70$, on trouve $s = 13$. L'incertitude statistique ne coûte qu'un capteur de plus. Remarquer que la moyenne ($6$ pannes environ) serait un très mauvais seuil : on manquerait de capteurs plus d'une fois sur trois.

**6.** On peut supposer que l'intensité est $\lambda G$, où $G$ est une variable positive d'espérance $1$, commune aux quatre semaines d'attente. Sachant $G$, le nombre de pannes $N$ suit $\mathcal{P}(4\lambda G)$, donc $\mathbb{E}(N) = 4\lambda$ et $\operatorname{Var}(N) = 4\lambda + 16\lambda^2\operatorname{Var}(G)$ : la moyenne est inchangée, la variance augmente. C'est ce que l'on appelle une surdispersion. Sur les données, la variance empirique ($1{,}67$) dépasse un peu la moyenne ($1{,}44$), sans que le test soit concluant.` + py(
        'import numpy as np',
        'from scipy import stats',
        'rng = np.random.default_rng(6)',
        'lam, essais = 1.44, 200_000',
        'print(stats.poisson.ppf(0.99, 4 * lam))              # 12',
        'print(stats.poisson.sf([6, 12], 4 * lam))            # risque avec 6, puis 12 capteurs',
        'G = rng.gamma(shape=4, scale=1/4, size=essais)       # espérance 1, variance 1/4',
        'N = rng.poisson(4 * lam * G)',
        'print((N > 12).mean())                               # risque réel avec 12 capteurs',
        'print(np.quantile(N, 0.99))                          # nouveau seuil'
      ) + r`Avec une variance $\operatorname{Var}(G) = \frac{1}{4}$, le risque réel dépasse $5\,\%$ pour une réserve de $12$, et il faudrait un seuil proche de $17$. **Conclusion** : le seuil de $12$ ou $13$ n'est fiable que si les conditions sont stables. Avant de réduire la réserve, il est plus utile de vérifier cette stabilité (les semaines chargées se suivent-elles ?) que d'affiner l'estimation de $\lambda$.`
    },
    {
      id: 'agreg-23-ds-02', title: 'Texte de modélisation : la dérive génétique', difficulty: 3, points: 9,
      statement: r`**Le problème.** Dans une petite population isolée, un gène existe sous deux formes, A et B, sans avantage pour la survie. On observe pourtant que l'une des deux formes finit par disparaître. Le hasard des reproductions suffit-il à l'expliquer, et à quelle vitesse ?

**Le modèle.** La population compte un nombre constant $N \geq 2$ de gènes à chaque génération. Chaque gène de la génération $n+1$ est la copie d'un gène choisi uniformément parmi les $N$ gènes de la génération $n$, les choix étant indépendants. On note $X_n$ le nombre de gènes de forme A à la génération $n$, et $X_0 = i$ avec $0 < i < N$. On pose $\mathcal{F}_n = \sigma(X_0, \dots, X_n)$ et $H_n = X_n(N - X_n)$, qui mesure la diversité.

**Questions**
1. Montrer que $(X_n)$ est une chaîne de Markov et donner ses probabilités de transition. Quels sont les états absorbants ? Discuter les hypothèses du modèle.
2. Montrer que $(X_n)$ est une martingale et qu'elle converge presque sûrement et dans $L^2$ vers une variable $X_\infty$.
3. Montrer que $\mathbb{E}(H_{n+1} \mid \mathcal{F}_n) = \Big(1 - \dfrac{1}{N}\Big)H_n$. En déduire que $X_\infty \in \{0 ; N\}$ presque sûrement, puis $\mathbb{P}(X_\infty = N)$.
4. Soit $T = \inf\{n : X_n \in \{0 ; N\}\}$. Montrer que $\mathbb{P}(T > n) \leq \dfrac{i(N-i)}{N-1}\Big(1 - \dfrac{1}{N}\Big)^n$ et en déduire une majoration de $\mathbb{E}(T)$.
5. On note $t(x)$ le temps moyen de disparition d'une forme en partant de la proportion $x = \frac{i}{N}$. Par un développement limité formel à l'ordre $2$, obtenir une équation différentielle approchée vérifiée par $t$ et la résoudre. Comparer à une simulation pour $N = 100$ et $x = \frac{1}{2}$.
6. On ajoute des mutations : chaque gène copié change de forme avec la probabilité $u \in ]0 ; 1[$. Montrer que la loi de $X_n$ converge et calculer l'espérance et la variance limites de $\frac{X_n}{N}$. À quelle condition sur $u$ et $N$ la diversité se maintient-elle ?`,
      solution: r`**1.** Sachant $X_0, \dots, X_n$ avec $X_n = k$, chacun des $N$ gènes suivants est de forme A avec la probabilité $\frac{k}{N}$, indépendamment : $X_{n+1}$ suit $\mathcal{B}\big(N, \frac{k}{N}\big)$. C'est une chaîne de Markov, avec $P(k, j) = \binom{N}{j}\big(\frac{k}{N}\big)^j\big(1 - \frac{k}{N}\big)^{N-j}$. Les états $0$ et $N$ sont absorbants ; depuis tout autre état, on atteint $0$ en une étape avec une probabilité non nulle, donc les autres états sont transitoires.
Hypothèses discutables : taille constante, générations séparées, absence de sélection, de mutation et de migration, union au hasard.

**2.** $0 \leq X_n \leq N$ et $\mathbb{E}(X_{n+1} \mid \mathcal{F}_n) = N \times \frac{X_n}{N} = X_n$. C'est une martingale bornée, donc bornée dans $L^2$ : elle converge presque sûrement et dans $L^2$.

**3.** La variance de $\mathcal{B}\big(N, \frac{k}{N}\big)$ est $k\big(1 - \frac{k}{N}\big) = \frac{k(N-k)}{N}$. Donc $\mathbb{E}(X_{n+1}^2 \mid \mathcal{F}_n) = X_n^2 + \frac{H_n}{N}$ et
$$\mathbb{E}(H_{n+1} \mid \mathcal{F}_n) = NX_n - X_n^2 - \frac{H_n}{N} = \Big(1 - \frac{1}{N}\Big)H_n.$$
Ainsi $\mathbb{E}(H_n) = \big(1 - \frac{1}{N}\big)^ni(N-i) \to 0$. Par convergence dominée, $\mathbb{E}(X_\infty(N - X_\infty)) = 0$ ; cette variable est positive, donc nulle presque sûrement : $X_\infty \in \{0 ; N\}$. Comme $\mathbb{E}(X_\infty) = \mathbb{E}(X_0) = i$, on obtient $\mathbb{P}(X_\infty = N) = \frac{i}{N}$. **Une forme disparaît toujours**, et chacune l'emporte avec une probabilité égale à sa proportion initiale.

**4.** Si $T > n$, alors $1 \leq X_n \leq N - 1$, donc $H_n \geq N - 1$. L'inégalité de Markov donne $\mathbb{P}(T > n) \leq \frac{\mathbb{E}(H_n)}{N-1}$, d'où la majoration. En sommant, $\mathbb{E}(T) = \sum_{n \geq 0}\mathbb{P}(T > n) \leq \frac{i(N-i)N}{N-1}$. Pour $N = 100$ et $i = 50$, on trouve $2525$ générations. En majorant aussi $\mathbb{P}(T > n)$ par $1$ pour les premières valeurs de $n$, on descend à environ $420$.

**5.** Soit $D = \frac{X_1}{N} - x$ : $\mathbb{E}(D) = 0$ et $\mathbb{E}(D^2) = \frac{x(1-x)}{N}$. La propriété de Markov à l'instant $1$ donne $t(x) = 1 + \mathbb{E}(t(x + D))$ pour $x \in ]0 ; 1[$. Un développement formel conduit à $0 \approx 1 + \frac{x(1-x)}{2N}t''(x)$, soit
$$t''(x) = -2N\Big(\frac{1}{x} + \frac{1}{1-x}\Big), \quad t(0) = t(1) = 0, \qquad \text{d'où} \qquad t(x) = -2N\big(x\ln x + (1-x)\ln(1-x)\big).$$
Pour $x = \frac{1}{2}$, $t = 2N\ln 2 \approx 138{,}6$ générations si $N = 100$. Ce calcul n'est pas une preuve : il néglige les moments d'ordre supérieur et suppose $t$ régulière. On le confronte à la simulation, et à la valeur exacte obtenue en résolvant le système linéaire $(I - Q)\tau = \mathbf{1}$, où $Q$ est la matrice de transition restreinte aux états non absorbants.` + py(
        'import numpy as np',
        'from scipy import stats',
        'rng = np.random.default_rng(7)',
        'N, essais = 100, 10_000',
        'x, t = np.full(essais, N // 2), np.zeros(essais)',
        'while ((x > 0) & (x < N)).any():',
        '    t += (x > 0) & (x < N)              # une génération de plus si rien n\'est fixé',
        '    x = rng.binomial(N, x / N)',
        'print(t.mean(), (x == N).mean())        # durée moyenne, probabilité de fixation de A',
        'k = np.arange(1, N)                     # calcul exact',
        'Q = stats.binom.pmf(k[None, :], N, k[:, None] / N)',
        'print(np.linalg.solve(np.eye(N - 1) - Q, np.ones(N - 1))[N // 2 - 1])   # 136.6',
        'print(2 * N * np.log(2))                                                # 138.6'
      ) + r`L'approximation est à moins de $2\,\%$ de la valeur exacte, $136{,}6$.

**6.** Avec mutation, $X_{n+1}$ suit $\mathcal{B}(N, g(X_n/N))$, où $g(x) = (1-u)x + u(1-x) = \frac{1}{2} + (1-2u)\big(x - \frac{1}{2}\big)$. Comme $g(x)$ est compris entre $u$ et $1 - u$, donc dans $]0 ; 1[$, tous les coefficients de la matrice de transition sont strictement positifs : la chaîne est irréductible et apériodique sur un espace fini. La loi de $X_n$ converge vers l'unique loi stationnaire, quel que soit l'état initial.
Notons $Y$ une variable suivant la loi limite de $\frac{X_n}{N}$, et $\kappa = (1-2u)^2 < 1$. Par stationnarité, $\mathbb{E}(Y) = \mathbb{E}(g(Y))$, soit $\mathbb{E}(Y) - \frac{1}{2} = (1-2u)\big(\mathbb{E}(Y) - \frac{1}{2}\big)$, donc $\mathbb{E}(Y) = \frac{1}{2}$. Soit $v = \operatorname{Var}(Y)$. En conditionnant,
$$v = \mathbb{E}\Big(\frac{g(Y)(1 - g(Y))}{N}\Big) + \operatorname{Var}(g(Y)) = \frac{1}{N}\Big(\frac{1}{4} - \kappa v\Big) + \kappa v, \qquad \text{d'où} \qquad v = \frac{1}{4\big(N(1 - \kappa) + \kappa\big)}.$$
Pour $u$ petit, $1 - \kappa \approx 4u$ et $v \approx \frac{1}{4(1 + 4Nu)}$. Si $Nu$ est très petit, $v \approx \frac{1}{4}$, variance maximale : presque tout le temps, une seule forme est présente, et l'identité de cette forme change rarement. Si $Nu$ est grand, $v \approx 0$ : les deux formes coexistent. **La diversité se maintient lorsque $u$ est grand devant $\frac{1}{N}$** : c'est l'ordre de grandeur que l'on peut confronter aux taux de mutation mesurés.

**Retour au problème.** Le hasard seul suffit à faire disparaître une forme, en un nombre de générations de l'ordre de $N$. L'effet est rapide dans une population de $100$ gènes, négligeable à l'échelle humaine dans une population de plusieurs millions. Une disparition nettement plus rapide que cette prévision serait un indice de sélection.`
    },
    {
      id: 'agreg-23-ds-03', title: 'Texte de modélisation : étalonner un capteur', difficulty: 4, points: 10,
      statement: r`**Le problème.** Un capteur délivre une tension $y$ (en volts) censée dépendre affinement de la grandeur mesurée $x$. Le fabricant annonce une sensibilité de $2$ volts par unité. Peut-on le croire ? Et si le capteur affiche $8$ volts, que vaut $x$, et avec quelle précision ?

**Les données.**

| $x_i$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y_i$ | 1,1 | 2,9 | 5,2 | 6,8 | 9,1 | 11,2 | 12,8 | 15,1 |

**Le modèle.** Les $x_i$ sont connus exactement et ne sont pas tous égaux. On suppose $Y_i = a + bx_i + \varepsilon_i$, $1 \leq i \leq n$, $n \geq 3$, où les $\varepsilon_i$ sont indépendantes de loi $\mathcal{N}(0, \sigma^2)$ ; $a$, $b$ et $\sigma > 0$ sont inconnus. On note $S_{xx} = \sum(x_i - \bar{x})^2$, $\mathbf{1} = (1, \dots, 1)$, $e_1 = \frac{1}{\sqrt{n}}\mathbf{1}$ et $e_2 = \frac{1}{\sqrt{S_{xx}}}(x_i - \bar{x})_{1 \leq i \leq n}$.

**Questions**
1. Discuter les hypothèses. Montrer que maximiser la vraisemblance en $(a, b)$ revient à minimiser $\sum(Y_i - a - bx_i)^2$.
2. Montrer que $(e_1, e_2)$ est une base orthonormée de $F = \operatorname{Vect}(\mathbf{1}, x)$. En déduire que $\hat b = \frac{1}{S_{xx}}\sum(x_i - \bar{x})Y_i$ et $\hat a = \overline{Y} - \hat b\bar{x}$, puis que $\overline{Y}$ et $\hat b$ sont indépendantes et préciser leurs lois.
3. Soit $R = \sum(Y_i - \hat a - \hat bx_i)^2$. Montrer que $R$ est indépendante de $(\hat a, \hat b)$, que $\frac{R}{\sigma^2} \sim \chi^2(n-2)$, et que $\hat\sigma^2 = \frac{R}{n-2}$ est sans biais.
4. En déduire la loi de $\sqrt{S_{xx}}\,\dfrac{\hat b - b}{\hat\sigma}$ et un test de $H_0 : b = 2$ contre $H_1 : b \neq 2$, au niveau $5\,\%$.
5. Application numérique. On donne $\sum(x_i - \bar{x})(y_i - \bar{y}) = 83{,}9$, $\sum(y_i - \bar{y})^2 = 167{,}795$, $\bar{y} = 8{,}025$ et le quantile d'ordre $0{,}975$ de $t(6)$, égal à $2{,}447$. Conclure sur l'annonce du fabricant.
6. On fait une nouvelle mesure en un point $x_0$ connu : $Y_0 = a + bx_0 + \varepsilon_0$, avec $\varepsilon_0$ indépendante du passé. Construire un intervalle qui contient $Y_0$ avec la probabilité $0{,}95$. Pourquoi ne se réduit-il pas à un point quand $n \to +\infty$ ?
7. Le capteur affiche $y_0 = 8$ volts. Estimer $x_0$ et proposer un ordre de grandeur de l'incertitude.
8. Quelle hypothèse vérifier en priorité, et comment ? Illustrer par un programme ce qui se passe si l'écart type de l'erreur est proportionnel à la tension.`,
      solution: r`**1.** Hypothèses : la relation est affine sur la plage étudiée ; les erreurs portent sur la tension seule ; elles sont indépendantes, sans biais, de même variance, et gaussiennes (somme de nombreuses petites perturbations). La log-vraisemblance est $-\frac{n}{2}\ln(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum(Y_i - a - bx_i)^2$. À $\sigma$ fixé, la maximiser en $(a, b)$ équivaut à minimiser la somme des carrés.

**2.** $\|e_1\| = \|e_2\| = 1$ et $\langle e_1, e_2 \rangle$ est proportionnel à $\sum(x_i - \bar{x}) = 0$. Ces vecteurs sont dans $F$, de dimension $2$ car les $x_i$ ne sont pas tous égaux. La somme des carrés est minimale lorsque $\hat a\mathbf{1} + \hat bx$ est la projection orthogonale de $Y$ sur $F$, c'est-à-dire $\langle Y, e_1 \rangle e_1 + \langle Y, e_2 \rangle e_2$. Or $\langle Y, e_1 \rangle e_1 = \overline{Y}\,\mathbf{1}$ et $\langle Y, e_2 \rangle e_2 = \frac{1}{S_{xx}}\big(\sum(x_i - \bar{x})Y_i\big)(x - \bar{x}\mathbf{1})$. En identifiant, $\hat b = \frac{1}{S_{xx}}\sum(x_i - \bar{x})Y_i = \frac{\langle Y, e_2 \rangle}{\sqrt{S_{xx}}}$ et $\hat a = \overline{Y} - \hat b\bar{x}$.
$Y$ est un vecteur gaussien de covariance $\sigma^2I_n$. Le couple $(\langle Y, e_1 \rangle, \langle Y, e_2 \rangle)$ est gaussien, de covariance $\sigma^2\langle e_1, e_2 \rangle = 0$ : ses composantes sont indépendantes, de variance $\sigma^2$. Donc $\overline{Y} \sim \mathcal{N}\big(a + b\bar{x}, \frac{\sigma^2}{n}\big)$ et $\hat b \sim \mathcal{N}\big(b, \frac{\sigma^2}{S_{xx}}\big)$ sont indépendantes (l'espérance de $\hat b$ est $\frac{1}{S_{xx}}\sum(x_i - \bar{x})(a + bx_i) = b$).

**3.** Écrivons $Y = m + \varepsilon$ avec $m = a\mathbf{1} + bx \in F$. Le vecteur des résidus est la projection de $Y$ sur $F^\perp$, égale à celle de $\varepsilon$, puisque $m \in F$. Le théorème de Cochran, appliqué à $\varepsilon \sim \mathcal{N}(0, \sigma^2I_n)$ et à $\mathbb{R}^n = F \oplus F^\perp$, montre que $\pi_F(\varepsilon)$ et $\pi_{F^\perp}(\varepsilon)$ sont indépendants, et que $\frac{R}{\sigma^2} = \frac{\|\pi_{F^\perp}(\varepsilon)\|^2}{\sigma^2} \sim \chi^2(n-2)$. Or $(\hat a, \hat b)$ est une fonction de $\pi_F(Y) = m + \pi_F(\varepsilon)$ : il est indépendant de $R$. Enfin $\mathbb{E}(R) = (n-2)\sigma^2$.

**4.** $Z = \sqrt{S_{xx}}\frac{\hat b - b}{\sigma} \sim \mathcal{N}(0, 1)$ est indépendante de $\frac{R}{\sigma^2}$, donc $\sqrt{S_{xx}}\frac{\hat b - b}{\hat\sigma} = \frac{Z}{\sqrt{(R/\sigma^2)/(n-2)}}$ suit la loi de Student $t(n-2)$. Statistique du test : $\tau = \sqrt{S_{xx}}\frac{\hat b - 2}{\hat\sigma}$, de loi $t(n-2)$ sous $H_0$. On rejette $H_0$ si $|\tau|$ dépasse le quantile d'ordre $0{,}975$ de $t(n-2)$.

**5.** $S_{xx} = 42$, $\hat b = \frac{83{,}9}{42} \approx 1{,}998$ et $\hat a = 8{,}025 - 3{,}5 \times 1{,}998 \approx 1{,}033$. $R = 167{,}795 - \frac{83{,}9^2}{42} \approx 0{,}195$, donc $\hat\sigma = \sqrt{\frac{0{,}195}{6}} \approx 0{,}180$ volt. L'écart type estimé de $\hat b$ est $\frac{0{,}180}{\sqrt{42}} \approx 0{,}028$, et $\tau \approx -0{,}09$ : $|\tau| < 2{,}447$, on ne rejette pas $H_0$. L'intervalle de confiance à $95\,\%$ pour $b$ est $1{,}998 \pm 2{,}447 \times 0{,}028$, soit $[1{,}93 ; 2{,}07]$. Les données sont compatibles avec une sensibilité de $2$, à $3{,}5\,\%$ près environ ; elles ne la prouvent pas.

**6.** $Y_0 - \hat a - \hat bx_0 = (Y_0 - a - bx_0) - \big((\overline{Y} - a - b\bar{x}) + (\hat b - b)(x_0 - \bar{x})\big)$ est gaussienne, centrée, somme de trois variables indépendantes : sa variance est $\sigma^2\Big(1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\Big)$. Elle est indépendante de $R$. L'intervalle
$$\hat a + \hat bx_0 \pm t_{0{,}975}\,\hat\sigma\sqrt{1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}}$$
contient $Y_0$ avec la probabilité $0{,}95$. Quand $n \to +\infty$ avec des $x_i$ dispersés, les deux derniers termes tendent vers $0$, mais pas le terme $1$ : même si la droite était parfaitement connue, l'erreur propre à la nouvelle mesure subsisterait. L'intervalle s'élargit quand $x_0$ s'éloigne de $\bar{x}$ : extrapoler est risqué.

**7.** On inverse la relation : $\hat x_0 = \frac{8 - \hat a}{\hat b} \approx 3{,}49$. L'ensemble des $x_0$ pour lesquels $8$ est dans l'intervalle de la question 6 est une région de confiance à $95\,\%$. Comme $\hat x_0$ est très proche de $\bar{x} = 3{,}5$, la demi-largeur en tension est environ $2{,}447 \times 0{,}180 \times \sqrt{1{,}125} \approx 0{,}47$ volt, soit $\frac{0{,}47}{1{,}998} \approx 0{,}23$ unité : $x_0 \approx 3{,}5 \pm 0{,}23$. Presque toute l'incertitude vient de la mesure unique $y_0$ ; répéter cette mesure est plus utile que d'ajouter des points d'étalonnage.

**8.** En priorité, la constance de la variance et le caractère affine, en traçant les résidus en fonction de $x$ : ils doivent former une bande horizontale sans structure. Avec huit points, ce contrôle reste grossier. Si l'écart type est proportionnel à la tension, $\hat b$ reste sans biais, mais la loi de $\tau$ n'est plus celle de Student.` + py(
        'import numpy as np',
        'from scipy import stats',
        'rng = np.random.default_rng(8)',
        'x = np.arange(8.0)',
        'Sxx = ((x - x.mean())**2).sum()',
        'seuil = stats.t.ppf(0.975, df=6)',
        '',
        'def taux_de_rejet(ecart_type, essais=50_000):',
        '    """Fréquence de rejet de b = 2 alors que b = 2 est vrai."""',
        '    y = 1 + 2 * x + ecart_type * rng.standard_normal((essais, 8))',
        '    b = (y * (x - x.mean())).sum(axis=1) / Sxx',
        '    residus = y - y.mean(axis=1, keepdims=True) - b[:, None] * (x - x.mean())',
        '    s = np.sqrt((residus**2).sum(axis=1) / 6)',
        '    return (np.abs(b - 2) * np.sqrt(Sxx) / s > seuil).mean()',
        '',
        'print(taux_de_rejet(0.18))                  # erreur constante : environ 5 %',
        'print(taux_de_rejet(0.02 * (1 + 2 * x)))    # erreur proportionnelle à la tension'
      ) + r`Le second taux s'écarte des $5\,\%$ annoncés : le niveau du test n'est plus garanti. On corrige en pondérant chaque observation par l'inverse de sa variance, ce qui ramène au modèle étudié après changement d'échelle.

**Réponse au problème.** L'annonce du fabricant est compatible avec les mesures. Une lecture isolée donne $x$ à $0{,}23$ unité près, au niveau $95\,\%$, sous réserve que l'erreur soit bien de même ampleur sur toute la plage.`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Pour savoir si $S_n = 5$ pour la première fois à l'instant $n$, il suffit de connaître la marche jusqu'à cet instant.`,
      r`Compter les retours en $0$ jusqu'à l'instant $n$ ne demande que le passé de la marche.`,
      r`Une constante est un temps d'arrêt, un premier passage aussi : que dire du plus petit des deux ?`
    ],
    7: [
      r`C'est la loi du premier saut quand on ne sait rien. Elle donne une probabilité non nulle aux instants après $1$ : est-ce compatible avec l'information donnée ?`,
      r`Ce conditionnement impose seulement un saut avant l'instant $1$. Que sait-on de plus ici sur la suite de l'intervalle ?`,
      r`Une densité proportionnelle à $xe^{-\lambda x}$ est celle du deuxième saut. Calculez plutôt $\mathbb{P}(T_1 \leq s \mid N_1 = 1)$.`
    ],
    10: [
      r`Vous avez compté les trois variables explicatives, mais pas la constante $\beta_0$. Quel est le rang de la matrice ?`,
      r`On retranche $1$ quand on estime seulement une moyenne. Combien de coefficients le modèle a-t-il ici ?`,
      r`Une loi de Student apparaît pour un quotient. Ici, on a le carré de la norme d'un vecteur gaussien projeté, divisé par $\sigma^2$.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
