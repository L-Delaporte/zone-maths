/**
 * Agrégation, chapitre 27 : réussir les épreuves orales, et index des développements du site rangés par leçon.
 * L'index (course.lessonIndex) est calculé à partir des développements de tous les autres chapitres :
 * ce fichier doit être chargé après eux (ordre de level-bundles, index.html).
 * Repères d'épreuves : programmes et rapports de jury officiels, reformulés. Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-27';

  /** Développements du site rangés par leçon officielle */
  function lessonIndex() {
    const courses = window.MATHS_COURSES || {};
    const by = { externe: {}, interne: {} };
    Object.keys(courses).filter((k) => /^agreg-\d+$/.test(k)).sort().forEach((k) => {
      (courses[k].developments || []).forEach((d) => {
        ['externe', 'interne'].forEach((voie) => ((d.lessons && d.lessons[voie]) || []).forEach((l) => {
          (by[voie][l.n] = by[voie][l.n] || []).push({ id: k, num: k.replace('agreg', 'AG'), title: d.title });
        }));
      });
    });
    // Sujets traités par une partie de cours ou une planche d'exercices plutôt que par un développement
    const add = (n, k, title) => (by.interne[n] = by.interne[n] || []).push({ id: k, num: k.replace('agreg', 'AG'), title });
    add(205, 'agreg-05', 'cours, « Écriture décimale des rationnels » (pas encore de développement adapté)');
    add(412, 'agreg-15', 'cours, « Inégalité des accroissements finis » (plusieurs variables)');
    [304, 318, 402, 417, 428].forEach((n) => add(n, id, 'planche d\'exercices'));
    [302, 305, 313, 321, 325, 404, 415, 416, 421, 425].forEach((n) => add(n, 'agreg-28', 'planche d\'exercices'));
    const group = (voie, title, intro) => ({
      title, intro,
      lessons: Object.keys((window.AGREG_LECONS || {})[voie] || {}).map(Number).sort((a, b) => a - b)
        .filter((n) => by[voie][n]).map((n) => ({ n, t: window.AGREG_LECONS[voie][n], items: by[voie][n] }))
    });
    return [
      group('externe', 'Leçons de l\'externe et développements du site', 'Titres de la session 2027. Ouvrez une leçon pour voir les développements démontrés dans les chapitres. Ce sont des propositions : gardez ceux que vous savez défendre.'),
      group('interne', 'Sujets de l\'interne et développements du site', 'Titres de la session 2025 : vérifiez ceux de votre session. Pour les sujets « exemples et exercices » (numéros 301 et suivants), un développement fournit la matière : il faut le transformer en exercices, comme dans les planches de ce chapitre.')
    ];
  }

  const COURSE = {
    title: 'AG-27 : Réussir les épreuves orales : plan, développement, questions du jury',
    domain: 'Épreuves',
    scope: 'both',
    intro: r`À l'oral, le jury ne cherche pas à savoir si vous avez lu beaucoup de livres : il veut entendre quelqu'un qui **comprend ce qu'il écrit**, choisit, explique et répond.

Ce chapitre donne une méthode pour bâtir un plan personnel, tenir un développement de quinze minutes et dialoguer. Il propose aussi de l'entraînement : un plan à critiquer, des questions enchaînées, cinq planches d'exercices pour la seconde épreuve de l'interne (dix autres sont dans le chapitre AG-28, « Oral de l'interne »), et l'index des développements du site rangés par leçon.`,
    prerequis: [
      { id: 'agreg-26', pour: r`rédaction, quantificateurs, ordre de travail pour l'interne` },
      { id: 'agreg-22', pour: r`algorithmes et programmes courts, utiles aux sujets d'algorithmique` },
      { id: 'agreg-21', pour: r`estimation et lois usuelles, souvent demandées à l'interne` }
    ],
    objectives: [
      'Connaître le déroulement de chaque épreuve orale.',
      'Construire un plan personnel et le présenter dans le temps imparti.',
      'Préparer un nombre raisonnable de développements, reliés à plusieurs leçons.',
      'Dialoguer avec le jury, y compris quand on ne sait pas répondre.'
    ],
    keyPoints: [
      {
        title: '1. Les épreuves',
        content: r`| | Leçons de l'externe | Modélisation (externe) | Exposé (interne) | Exemples et exercices (interne) |
|:---|:---|:---|:---|:---|
| Préparation | 3 h | 4 h | 3 h | 3 h |
| Support | plan manuscrit de 3 pages A4 au plus, et une page de figures | texte de 5 à 6 pages, au choix parmi deux | plan présenté au tableau ou projeté | 3 à 6 énoncés sur 3 feuilles, et une page de figures |
| Premier temps | présentation du plan, 6 min au plus | exposé de 35 min au plus, avec illustration informatique | présentation du plan, 15 min au plus | motivation des choix, 10 min au plus |
| Deuxième temps | un développement, 15 min au plus | échange avec le jury jusqu'à la fin de l'heure | un développement, 15 min au plus | résolution d'un exercice, 15 min au plus |
| Dernier temps | questions, pour une durée totale d'environ 55 min | | questions | questions |

:::propriete À l'externe
Deux leçons (algèbre et géométrie, puis analyse et probabilités) et une épreuve de modélisation. Le jury choisit le développement parmi ceux que vous proposez : il en faut **au moins deux**.
:::

:::propriete À l'interne
• Pour chaque épreuve, vous choisissez un sujet dans un **couple** de sujets.
• Les deux oraux portent sur des domaines **complémentaires** : une impasse sur l'algèbre et la géométrie, ou sur l'analyse et les probabilités, se paie donc à coup sûr.
• C'est vous qui choisissez le développement, puis l'exercice à résoudre.
• Pendant la préparation, vous disposez d'ouvrages autorisés et d'un environnement informatique.
:::

:::attention
Ces repères viennent des derniers rapports de jury disponibles (session 2026 pour l'externe, 2025 pour l'interne). Vérifiez ceux de votre session : durées, coefficients, liste des ouvrages et des logiciels.
:::`
      },
      {
        title: '2. Construire un plan qui soit le vôtre',
        content: r`Les plans tout faits se reconnaissent vite, et ce site n'en propose pas : le jury veut comprendre **vos** choix.

:::methode Cinq étapes
**1. Cerner le titre.** Souligner chaque mot. « Exemples et applications » demande des exemples et des applications. « Utilisation de » demande de montrer une notion à l'œuvre, pas d'en refaire la théorie.
**2. Poser la question centrale** à laquelle la leçon répond : à quoi sert la compacité ? que gagne-t-on à trigonaliser ?
**3. Choisir deux à quatre parties** qui racontent une progression, et trois ou quatre résultats majeurs.
**4. Placer un exemple après chaque résultat important**, et un contre-exemple quand une hypothèse tombe.
**5. Situer les développements** dans le plan, à l'endroit où ils servent.
:::

:::exemple Chercher la question centrale
Leçon sur les suites définies par une relation de récurrence $u_{n+1} = f(u_n)$. Question centrale : *quand la suite converge, à quelle vitesse, et que calcule-t-on ainsi ?* Trois parties en découlent : comportement (monotonie, points fixes), vitesse (dérivée au point fixe), algorithmes (Newton, méthodes itératives).
:::

:::attention
Un plan modeste entièrement maîtrisé vaut mieux qu'un plan ambitieux que l'on ne sait pas défendre : tout ce qui est écrit peut faire l'objet d'une question.
:::`
      },
      {
        title: '3. Présenter son plan',
        content: r`:::methode Ce qu'il faut dire
**1.** Pourquoi la notion est intéressante, en une phrase.
**2.** Comment les parties s'enchaînent.
**3.** Quels sont les deux ou trois résultats marquants, avec un exemple bien commenté.
**4.** Quels développements sont proposés, et leur place.
:::

• En six minutes (externe), on ne peut pas tout citer : on **choisit**. Une figure reste davantage en mémoire que dix énoncés.
• En quinze minutes (interne), on écrit au tableau les énoncés essentiels avec leurs hypothèses exactes, et l'on passe vite sur les notations et les prérequis.

:::attention
Ne pas lire. S'entraîner avec un chronomètre, à voix haute, devant quelqu'un : c'est le seul moyen de connaître sa durée réelle.
:::`
      },
      {
        title: '4. Réussir un développement',
        content: r`:::methode Pendant les quinze minutes
**1. L'énoncé complet**, puis les étapes : « On montre d'abord l'existence, puis l'unicité. »
**2. L'idée centrale**, celle que l'on voudrait que l'auditoire retienne.
**3. Écrire peu, dire beaucoup.** Au tableau : les étapes, les formules clés, les hypothèses utilisées. À l'oral : les raisons.
**4. Une conclusion** : ce que le résultat apporte à la leçon.
:::

:::propriete Les notes
À l'externe, les notes manuscrites de la préparation ne sont pas autorisées pendant le développement. À l'interne, il se fait aussi sans notes ; le jury peut accepter une consultation ponctuelle.
:::

:::attention Trois façons de perdre des points
• **Trop court ou trop facile.** Un développement de sept minutes laisse penser que le résultat est trop simple, et un développement trop élémentaire plafonne la note.
• **Interrompu.** À quinze minutes, on s'arrête : un développement coupé n'a pas de conclusion.
• **Hors sujet.** Le contenu doit porter sur le titre pendant l'essentiel du temps, pas seulement à la dernière ligne.
:::

Quand le sujet comporte un aspect **algorithmique**, on attend un algorithme : un programme ou un pseudo-code, avec une preuve qu'il se termine et qu'il est correct, et un mot sur son coût.`
      },
      {
        title: '5. Combien de développements préparer ?',
        content: r`Un même développement sert dans plusieurs leçons, à condition d'y avoir toute sa place : le jury sanctionne les recyclages forcés.

:::methode Constituer sa liste
**1.** Partir du tableau des leçons, sur cette page, et choisir des développements **que l'on aime** et que l'on comprend jusqu'au bout.
**2.** Viser d'abord un développement par leçon, puis un second. Quelques dizaines de développements bien choisis suffisent à couvrir une liste entière.
**3.** Pour chacun, tenir une fiche d'une page : énoncé, idée centrale, étapes, hypothèses utilisées et où, trois questions probables, un exemple, les leçons concernées.
**4.** Les refaire de mémoire à intervalles croissants : le lendemain, une semaine après, un mois après.
:::

:::question La loi forte des grands nombres peut-elle servir pour une leçon sur les séries numériques, puisque sa preuve en contient une ?
Non : le sujet principal reste la convergence de variables aléatoires, et la série n'est qu'un outil d'une ligne. Un bon critère : le développement répond-il à la question centrale de la leçon ? Ici, non.
:::`
      },
      {
        title: '6. Le dialogue avec le jury',
        content: r`Les premières questions sont souvent simples : préciser une notation, une hypothèse, un point de la preuve. Elles servent à vérifier et à mettre en confiance, pas à piéger. Le jury peut aussi poser un exercice qui ne figure pas dans votre plan ou dans votre liste.

:::methode Répondre
**1. Prendre le temps** de comprendre la question ; la reformuler si besoin.
**2. Penser à voix haute.** « J'essaierais d'abord en dimension $2$ » donne au jury de quoi vous aider.
**3. Tester un exemple** quand rien ne vient.
**4. Saisir les indications** : une question du jury contient souvent le début de la réponse.
**5. Reconnaître une erreur** et la corriger : c'est une qualité d'enseignant.
**6. Dire « je ne sais pas »** quand c'est le cas, puis proposer une piste, plutôt que d'affirmer au hasard.
:::`
      },
      {
        title: '7. S\'entraîner : un plan à critiquer',
        content: r`Voici le plan, volontairement défectueux, d'un candidat pour le sujet « Théorèmes des accroissements finis. Applications ».

| Partie | Contenu |
|:---|:---|
| I. Théorème de Rolle | (1) Si $f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$, alors $f'$ s'annule sur $]a ; b[$. |
| II. Accroissements finis | (2) Il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = (b - a)f'(c)$. (3) Le résultat reste vrai pour $f$ à valeurs dans $\mathbb{C}$. |
| III. Applications | (4) Si $f'(x_0) > 0$, $f$ est croissante au voisinage de $x_0$. (5) Si $f' = 0$ sur un intervalle, $f$ est constante. |
| Développement | Démonstration du théorème de Rolle |

:::question Quels énoncés sont faux ou incomplets ?
• (1) : il manque $f(a) = f(b)$. Avec $f(x) = x$, $f'$ ne s'annule pas.
• (2) : les hypothèses sur $f$ ne sont pas rappelées.
• (3) : **faux**. Pour $f(t) = e^{it}$ sur $[0 ; 2\pi]$, $f(2\pi) - f(0) = 0$, mais $|f'(t)| = 1$. On garde seulement l'**inégalité** : $|f(b) - f(a)| \leq (b - a)\sup|f'|$.
• (4) : **faux**. $f(x) = \frac x2 + x^2\sin\frac1x$, $f(0) = 0$, vérifie $f'(0) = \frac12$ sans être croissante autour de $0$. Il faut $f' \geq 0$ sur tout un intervalle.
:::

:::question Que penser du développement et des applications ?
Démontrer le théorème de Rolle prend quelques minutes : c'est une question de cours, trop élémentaire ici. Les applications restent proches du cours, sans aucun exemple chiffré. On attend au moins : la limite de la dérivée, la vitesse d'une suite $u_{n+1} = f(u_n)$, une majoration d'erreur.
:::

:::exemple Un plan amélioré
**I. L'égalité** : Rolle, accroissements finis, sens de variation ; contre-exemple de $e^{it}$. **II. L'inégalité** : fonctions à valeurs vectorielles, limite de la dérivée, prolongement $\mathcal{C}^1$. **III. Calcul approché** : point fixe attractif, erreur d'interpolation. **Développement** : erreur dans l'interpolation de Lagrange (AG-22), où l'on applique le théorème de Rolle $n + 1$ fois.
:::`
      },
      {
        title: '8. S\'entraîner : des questions enchaînées',
        content: r`Le jury part d'une ligne du plan et avance pas à pas. Répondez à voix haute avant d'ouvrir chaque réponse. Point de départ, dans une leçon sur les groupes : « $\mathbb{Z}/n\mathbb{Z}$ est cyclique ».

:::question Combien a-t-il de générateurs ?
$\varphi(n)$ : la classe de $k$ engendre $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $k \wedge n = 1$. En effet, $\bar 1$ est un multiple de $\bar k$ si et seulement si $k$ est inversible modulo $n$ (Bézout).
:::

:::question Quels sont ses automorphismes ?
Un morphisme est déterminé par l'image $\bar k$ de $\bar 1$ : c'est $\bar x \mapsto k\bar x$. Il est bijectif si et seulement si $\bar k$ est un générateur. Composer les multiplications par $k$ et par $l$ donne la multiplication par $kl$ : le groupe des automorphismes est isomorphe à $(\mathbb{Z}/n\mathbb{Z})^\times$, d'ordre $\varphi(n)$.
:::

:::question Ce groupe d'automorphismes est-il toujours cyclique ?
Non. Pour $n = 8$, $(\mathbb{Z}/8\mathbb{Z})^\times = \{\bar 1, \bar 3, \bar 5, \bar 7\}$ et tous les carrés valent $\bar 1$ : il n'y a pas d'élément d'ordre $4$. Si $n$ est premier, en revanche, il est cyclique.
:::

:::question Le groupe $(\mathbb{Z}/2\mathbb{Z})^2$ a-t-il autant d'automorphismes que $\mathbb{Z}/4\mathbb{Z}$ ?
Non : $\mathbb{Z}/4\mathbb{Z}$ en a $\varphi(4) = 2$. Les automorphismes de $(\mathbb{Z}/2\mathbb{Z})^2$ sont les applications linéaires bijectives du plan sur $\mathbb{F}_2$ : il y en a $(4 - 1)(4 - 2) = 6$. Ils permutent les trois éléments non nuls, et l'on obtient un groupe isomorphe à $\mathfrak{S}_3$.
:::

:::remarque Ce que montre cet enchaînement
Aucune question n'est difficile isolément. Le jury vérifie que l'on sait **relier** une définition, un calcul, un contre-exemple, une interprétation linéaire. Préparez une telle suite de quatre questions pour chaque résultat central de vos leçons.
:::`
      },
      {
        title: '9. L\'épreuve de modélisation',
        scope: 'externe',
        content: r`Le texte propose un problème concret et des pistes ; il n'est ni complet ni à suivre ligne à ligne. L'exposé est **le vôtre**.

:::methode Bâtir l'exposé
**1.** Partir de la question posée, dire ce que le modèle garde et ce qu'il néglige.
**2.** Démontrer quelques résultats choisis, avec des hypothèses vérifiées.
**3.** Présenter pendant l'exposé une illustration informatique simple, commentée, dont on tire une conclusion.
**4.** Faire varier un paramètre, et expliquer ce que l'on observe.
**5.** Conclure en revenant au problème de départ : que répond le modèle ? où cesse-t-il d'être crédible ?
:::

:::attention
L'illustration fait partie de l'évaluation : mieux vaut un programme de vingt lignes compris qu'un programme ambitieux qui ne tourne pas.
:::

Les chapitres AG-23, AG-24 et AG-25 préparent chacune des options ; leurs développements ont la forme d'un exposé complet.`
      },
      {
        title: '10. L\'épreuve d\'exemples et exercices (interne)',
        content: r`Propre à l'interne, elle se prépare autrement que l'exposé.

:::methode Composer sa planche
**1. Trois à six énoncés**, de niveaux variés et d'objectifs différents : illustrer un résultat, exercer une technique, montrer une application, faire découvrir une limite.
**2. Une raison par énoncé** : pourquoi il est là, quelles difficultés il pose, comment aider à les franchir.
**3. Un exercice à présenter**, qui demande un vrai raisonnement et tient en quinze minutes.
**4. Le schéma de résolution de tous les autres** : le jury peut interroger sur chacun.
:::

:::contre-exemple Ce qui ne convient pas
Un énoncé découpé en vérifications élémentaires, ou une démonstration de cours recopiée. Une preuve de cours peut devenir un exercice, à condition de la transformer : cas particulier, valeur à trouver, contre-exemple à construire.
:::

Un court programme Python a toute sa place quand le sujet touche au calcul approché, aux algorithmes ou au hasard.

Les cinq parties suivantes donnent chacune une **planche** : quatre énoncés, un corrigé complet, le schéma des autres et les arguments pour défendre le choix. Servez-vous-en comme modèles, puis composez les vôtres.`
      },
      {
        title: '11. Planche, sujet 304 : congruences et divisibilité',
        content: r`**Fil conducteur.** Réduire modulo un entier bien choisi : pour démontrer une divisibilité, pour détecter une erreur, pour montrer qu'une équation n'a pas de solution.

:::exemple Exercice 1 (technique)
Montrer que $30$ divise $n^5 - n$ pour tout entier $n$.

**Schéma.** $30 = 2 \times 3 \times 5$, facteurs premiers entre eux deux à deux. Modulo $5$, c'est le petit théorème de Fermat. Modulo $2$ et $3$, on factorise $n^5 - n = (n-1)n(n+1)(n^2+1)$ : le produit de trois entiers consécutifs est divisible par $6$.
:::

:::exemple Exercice 2 (application, à présenter)
À un numéro $N$ de treize chiffres, on associe la clé $K = 97 - r$, où $r$ est le reste de $N$ dans la division par $97$. Montrer que la clé change dès que l'on se trompe sur un seul chiffre de $N$, ou que l'on échange deux chiffres différents voisins. Que dire de l'échange de deux chiffres différents quelconques de $N$ ?
:::

:::demonstration Corrigé de l'exercice 2
1. La clé détermine $r$, donc la classe de $N$ modulo $97$. Une erreur qui remplace $N$ par $N'$ passe inaperçue si et seulement si $97$ divise $N' - N$. On utilise que $97$ est **premier**.
2. **Un chiffre faux.** $N' - N = \pm a \times 10^k$ avec $1 \leq a \leq 9$. Le nombre premier $97$ ne divise ni $a$, car $0 < a < 97$, ni $10^k$, donc pas leur produit (lemme d'Euclide).
3. **Deux chiffres échangés.** Soit $x$ le chiffre de rang $k + d$ et $y$ celui de rang $k$, $x \neq y$, $d \geq 1$. Alors
$$N' - N = (y \cdot 10^{k+d} + x \cdot 10^k) - (x \cdot 10^{k+d} + y \cdot 10^k) = (y - x)\,10^k\,(10^d - 1).$$
4. Pour $d = 1$, le dernier facteur est $9$ : aucun facteur n'est divisible par $97$. L'erreur est détectée.
5. **Cas général.** Il faut savoir si $10^d \equiv 1 \pmod{97}$ pour un $d \leq 12$. L'ordre de $10$ divise $\varphi(97) = 96$, et $10^d \equiv 1$ si et seulement si cet ordre divise $d$ : il suffit donc de tester les diviseurs de $96$ inférieurs ou égaux à $12$. Modulo $97$ : $10^1 = 10$, $10^2 \equiv 3$, $10^3 \equiv 30$, $10^4 \equiv 9$, $10^6 \equiv 27$, $10^8 \equiv 81$, $10^{12} \equiv 50$. Aucun ne vaut $1$ : **tous** les échanges sont détectés.
:::

:::exemple Exercice 3 (recherche)
Montrer que l'équation $x^2 + y^2 = 3z^2$ n'a pas d'autre solution entière que $(0, 0, 0)$.

**Schéma.** Les carrés modulo $3$ sont $0$ et $1$ : $x^2 + y^2 \equiv 0$ impose $x \equiv y \equiv 0$. Alors $9$ divise $3z^2$, donc $3$ divise $z$. On divise tout par $3$ et on recommence : descente infinie, ou choix d'une solution non nulle avec $|x| + |y| + |z|$ minimal.
:::

:::exemple Exercice 4 (approfondissement)
Déterminer les entiers $n \geq 1$ tels que $n$ divise $2^n - 1$.

**Schéma.** Si $n > 1$, soit $p$ son **plus petit** facteur premier ; $p$ est impair. L'ordre de $2$ modulo $p$ divise $n$ et $p - 1$, qui sont premiers entre eux par minimalité de $p$. Donc cet ordre est $1$ et $p$ divise $1$ : absurde. Seul $n = 1$ convient.
:::

:::methode Défendre ce choix
**Progression** : une technique, une application, une impossibilité, une idée nouvelle (le plus petit facteur premier). **Difficultés prévisibles** : dans l'exercice 2, oublier que $97$ est premier ; dans l'exercice 3, choisir le bon module. **Aide** : faire dresser la table des carrés modulo $3$, $4$ et $5$.
:::`
      },
      {
        title: '12. Planche, sujet 318 : valeurs propres dans des domaines variés',
        content: r`**Fil conducteur.** Diagonaliser, c'est trouver des directions où tout se découple : on l'utilise pour une suite, une population, un système mécanique, un problème d'optimisation.

:::exemple Exercice 1 (technique)
Soit $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$. Exprimer $F_n$ en fonction de $n$ et donner un équivalent.

**Schéma.** $\begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}^n\begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Valeurs propres $\varphi = \frac{1 + \sqrt5}{2}$ et $\psi = \frac{1 - \sqrt5}{2}$. $F_n = \frac{\varphi^n - \psi^n}{\sqrt5} \sim \frac{\varphi^n}{\sqrt5}$, car $|\psi| < 1$.
:::

:::exemple Exercice 2 (application, à présenter)
Chaque année, $10\,\%$ des habitants de la ville $A$ partent vivre dans la ville $B$, et $5\,\%$ de ceux de $B$ partent pour $A$. La population totale $S$ est constante. Comment évoluent les deux populations ? En combien d'années l'écart avec la situation limite est-il divisé par $2$ ?
:::

:::demonstration Corrigé de l'exercice 2
1. **Modèle.** Avec $X_n = \begin{pmatrix} a_n \\ b_n \end{pmatrix}$, $X_{n+1} = MX_n$, où $M = \begin{pmatrix} 0{,}9 & 0{,}05 \\ 0{,}1 & 0{,}95 \end{pmatrix}$.
2. **Valeurs propres.** Les sommes des colonnes valent $1$, donc $1$ est valeur propre de $M^{\mathsf T}$, et de $M$. La trace est $1{,}85$ : l'autre valeur propre est $0{,}85$.
3. **Vecteurs propres.** On vérifie que $M\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $M\begin{pmatrix} 1 \\ -1 \end{pmatrix} = 0{,}85\begin{pmatrix} 1 \\ -1 \end{pmatrix}$.
4. **Décomposition.** Comme $a_0 + b_0 = S$, $X_0 = \frac S3\begin{pmatrix} 1 \\ 2 \end{pmatrix} + \Big(a_0 - \frac S3\Big)\begin{pmatrix} 1 \\ -1 \end{pmatrix}$. Donc
$$a_n = \frac S3 + 0{,}85^n\Big(a_0 - \frac S3\Big), \qquad b_n = \frac{2S}{3} - 0{,}85^n\Big(a_0 - \frac S3\Big).$$
5. **Limite.** Quelle que soit la situation de départ, $A$ tend vers un tiers de la population et $B$ vers deux tiers.
6. **Vitesse.** $0{,}85^n \leq \frac12$ équivaut à $n \geq \frac{\ln 2}{-\ln 0{,}85} \approx 4{,}3$ : il faut $5$ ans.
7. **Critique.** Des taux constants pendant des décennies et une population totale fixe sont des hypothèses fortes.
:::

:::exemple Exercice 3 (équations différentielles)
Deux masses reliées par des ressorts vérifient $x'' = -2x + y$ et $y'' = x - 2y$. Décrire les mouvements.

**Schéma.** La matrice $\begin{pmatrix} -2 & 1 \\ 1 & -2 \end{pmatrix}$ a pour valeurs propres $-1$ et $-3$, de vecteurs propres $(1, 1)$ et $(1, -1)$. $x + y$ oscille à la pulsation $1$ (masses en phase), $x - y$ à la pulsation $\sqrt3$ (opposition). Le mouvement général est la superposition des deux.
:::

:::exemple Exercice 4 (optimisation)
Trouver le maximum et le minimum de $xy + yz + zx$ quand $x^2 + y^2 + z^2 = 1$.

**Schéma.** C'est $\langle AX, X\rangle$ avec $A = \frac12(J - I_3)$, où tous les coefficients de $J$ valent $1$. Cette matrice est symétrique, de valeurs propres $1, -\frac12, -\frac12$. Dans une base orthonormée de vecteurs propres, on encadre : maximum $1$, atteint en $\pm\frac{1}{\sqrt3}(1, 1, 1)$ ; minimum $-\frac12$, atteint sur le cercle $x + y + z = 0$ de la sphère.
:::

:::methode Défendre ce choix
**Variété** : suites, démographie, mécanique, optimisation. **Difficultés prévisibles** : dans l'exercice 2, écrire la matrice dans le bon sens (lignes ou colonnes) ; dans l'exercice 4, utiliser une base **orthonormée**. **Prolongement** : que se passe-t-il si une valeur propre est de module supérieur à $1$ ?
:::`
      },
      {
        title: '13. Planche, sujet 402 : suites récurrentes ou implicites',
        content: r`**Fil conducteur.** Montrer la convergence, puis répondre à la question qui compte : à quelle vitesse ?

:::exemple Exercice 1 (technique)
$u_0 = 0$ et $u_{n+1} = \sqrt{2 + u_n}$. Étudier la convergence, puis donner une formule explicite et un équivalent de $2 - u_n$.

**Schéma.** Suite croissante, majorée par $2$ ; limite $2$. Avec $u_n = 2\cos\theta_n$ et $\theta_0 = \frac\pi2$, la formule $1 + \cos\theta = 2\cos^2\frac\theta2$ donne $u_n = 2\cos\frac{\pi}{2^{n+1}}$, donc $2 - u_n \sim \frac{\pi^2}{4^{n+1}}$.
:::

:::exemple Exercice 2 (suite implicite, à présenter)
Montrer que, pour tout $n \geq 1$, l'équation $\tan x = x$ a une unique solution $x_n$ dans $\big]n\pi - \frac\pi2 ; n\pi + \frac\pi2\big[$. Montrer que $x_n = n\pi + \frac\pi2 - \frac{1}{n\pi} + o\big(\frac1n\big)$.
:::

:::demonstration Corrigé de l'exercice 2
1. **Existence et unicité.** Sur cet intervalle, $g(x) = \tan x - x$ est dérivable et $g'(x) = \tan^2x \geq 0$, nulle seulement en $n\pi$ : $g$ est strictement croissante. Elle est continue, de limites $-\infty$ et $+\infty$ : elle s'annule une fois et une seule.
2. **Localisation.** $g(n\pi) = -n\pi < 0$, donc $x_n \in \big]n\pi ; n\pi + \frac\pi2\big[$. En particulier $x_n \sim n\pi$.
3. **Deuxième terme.** Soit $y_n = x_n - n\pi \in \big]0 ; \frac\pi2\big[$. Alors $\tan y_n = \tan x_n = x_n$, donc $y_n = \arctan x_n \to \frac\pi2$.
4. **Troisième terme.** Pour $t > 0$, $\arctan t = \frac\pi2 - \arctan\frac1t$. Donc $\frac\pi2 - y_n = \arctan\frac{1}{x_n} \sim \frac{1}{x_n} \sim \frac{1}{n\pi}$, c'est-à-dire $y_n = \frac\pi2 - \frac{1}{n\pi} + o\big(\frac1n\big)$.
5. **Contrôle.** Pour $n = 10$, la formule donne environ $32{,}9549$, et un calcul par dichotomie $x_{10} \approx 32{,}9564$.
:::

:::exemple Exercice 3 (convergence lente)
$u_0 \in \big]0 ; \frac\pi2\big]$ et $u_{n+1} = \sin u_n$. Montrer que $u_n \sim \sqrt{\frac3n}$.

**Schéma.** $(u_n)$ décroît vers $0$. On montre que $\frac{1}{u_{n+1}^2} - \frac{1}{u_n^2} \to \frac13$ avec $\sin u = u - \frac{u^3}{6} + o(u^3)$. Le théorème de Cesàro donne $\frac{1}{u_n^2} \sim \frac n3$.
:::

:::exemple Exercice 4 (algorithme)
Soit $a > 0$, $x_0 = \max(1, a)$ et $x_{n+1} = \frac12\big(x_n + \frac{a}{x_n}\big)$. Montrer que la suite tend vers $\sqrt a$ et écrire un programme qui donne $\sqrt a$ à $10^{-10}$ près.

**Schéma.** $x_{n+1} - \sqrt a = \frac{(x_n - \sqrt a)^2}{2x_n}$ : la suite est minorée par $\sqrt a$, décroissante, et la convergence est quadratique. **Test d'arrêt sûr** : $\frac{a}{x_n} \leq \sqrt a \leq x_n$, donc on s'arrête quand $x_n - \frac{a}{x_n} \leq 10^{-10}$.
:::

:::methode Défendre ce choix
**Contraste** : convergence géométrique, développement asymptotique, convergence très lente, convergence quadratique. **Difficultés prévisibles** : dans l'exercice 2, passer de $\tan x_n = x_n$ à $x_n = n\pi + \arctan x_n$, et non à $x_n = \arctan x_n$. **Prolongement** : le terme suivant du développement.
:::`
      },
      {
        title: '14. Planche, sujet 417 : intégrales généralisées',
        content: r`**Fil conducteur.** D'abord la nature de l'intégrale, à chaque borne ; ensuite seulement son calcul.

:::exemple Exercice 1 (technique)
Soit $b > 0$. Pour quels réels $a$ l'intégrale $\displaystyle\int_0^{+\infty}\frac{t^a}{1 + t^b}\,\mathrm{d}t$ converge-t-elle ?

**Schéma.** L'intégrande est positif. En $0$, il est équivalent à $t^a$ : il faut $a > -1$. En $+\infty$, il est équivalent à $t^{a-b}$ : il faut $b - a > 1$. Condition : $-1 < a < b - 1$.
:::

:::exemple Exercice 2 (à présenter)
Soit $0 < a < b$. Montrer que $\displaystyle\int_0^{+\infty}\frac{e^{-at} - e^{-bt}}{t}\,\mathrm{d}t$ converge et vaut $\ln\frac ba$. Peut-on la calculer comme différence de deux intégrales ?
:::

:::demonstration Corrigé de l'exercice 2
1. **Convergence en $0$.** $e^{-at} - e^{-bt} = (b - a)t + o(t)$ : l'intégrande a pour limite $b - a$ en $0$, donc se prolonge par continuité.
2. **Convergence en $+\infty$.** Pour $t \geq 1$, $0 \leq \frac{e^{-at} - e^{-bt}}{t} \leq e^{-at}$, intégrable.
3. **Attention.** $\int_0^{1}\frac{e^{-at}}{t}\,\mathrm{d}t$ diverge, car $\frac{e^{-at}}{t} \sim \frac1t$ : on ne peut pas séparer l'intégrale sur $]0 ; +\infty[$. On coupe donc à $\varepsilon > 0$.
4. **Calcul sur $[\varepsilon ; +\infty[$.** Les deux intégrales convergent ; on pose $u = at$ dans la première et $u = bt$ dans la seconde :
$$\int_\varepsilon^{+\infty}\frac{e^{-at} - e^{-bt}}{t}\,\mathrm{d}t = \int_{a\varepsilon}^{+\infty}\frac{e^{-u}}{u}\,\mathrm{d}u - \int_{b\varepsilon}^{+\infty}\frac{e^{-u}}{u}\,\mathrm{d}u = \int_{a\varepsilon}^{b\varepsilon}\frac{e^{-u}}{u}\,\mathrm{d}u.$$
5. **Limite.** Sur $[a\varepsilon ; b\varepsilon]$, $e^{-b\varepsilon} \leq e^{-u} \leq e^{-a\varepsilon}$. L'intégrale est donc comprise entre $e^{-b\varepsilon}\ln\frac ba$ et $e^{-a\varepsilon}\ln\frac ba$ : elle tend vers $\ln\frac ba$ quand $\varepsilon \to 0$.
:::

:::exemple Exercice 3 (semi-convergence)
Montrer que $\displaystyle\int_0^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge, mais pas absolument.

**Schéma.** Sur $[1 ; +\infty[$, une intégration par parties ramène à $\frac{\cos t}{t^2}$, intégrable. Pour la valeur absolue, $\int_{n\pi}^{(n+1)\pi}\frac{|\sin t|}{t}\,\mathrm{d}t \geq \frac{2}{(n+1)\pi}$, terme général d'une série divergente.
:::

:::exemple Exercice 4 (lien avec les séries)
Montrer que $\displaystyle\int_0^{+\infty}\frac{t}{e^t - 1}\,\mathrm{d}t = \sum_{n=1}^{+\infty}\frac{1}{n^2}$.

**Schéma.** Pour $t > 0$, $\frac{t}{e^t - 1} = \sum_{n \geq 1}te^{-nt}$. Les termes sont positifs et $\int_0^{+\infty}te^{-nt}\,\mathrm{d}t = \frac{1}{n^2}$, terme général d'une série convergente : on intègre terme à terme.
:::

:::methode Défendre ce choix
**Progression** : critère, calcul, convergence sans intégrabilité, interversion. **Difficulté centrale** : dans l'exercice 2, on est tenté de séparer deux intégrales divergentes. **Aide** : faire étudier d'abord chacune des deux intégrales en $0$.
:::`
      },
      {
        title: '15. Planche, sujet 428 : loi binomiale, probabilités et statistiques',
        content: r`**Fil conducteur.** Reconnaître la loi, calculer avec elle ou l'approcher, puis décider.

:::exemple Exercice 1 (technique)
Soit $X \sim \mathcal{B}(n, p)$ avec $0 < p < 1$. Quelle est la valeur la plus probable de $X$ ?

**Schéma.** $\frac{\mathbb{P}(X = k+1)}{\mathbb{P}(X = k)} = \frac{n-k}{k+1} \cdot \frac{p}{1-p}$, supérieur à $1$ si et seulement si $k + 1 < (n+1)p$. Le maximum est atteint en $\lfloor(n+1)p\rfloor$, et aussi en $(n+1)p - 1$ si $(n+1)p$ est entier.
:::

:::exemple Exercice 2 (décision, à présenter)
Un avion a $100$ places. Chaque passager se présente avec la probabilité $0{,}9$, indépendamment des autres. Combien de billets la compagnie peut-elle vendre pour que le risque de refuser quelqu'un reste inférieur à $5\,\%$ ? On écrira un programme, puis on comparera avec une approximation.
:::

**Corrigé de l'exercice 2.** Si $n$ billets sont vendus, le nombre $X_n$ de passagers présents suit $\mathcal{B}(n ; 0{,}9)$. On cherche le plus grand $n$ tel que $\mathbb{P}(X_n > 100) \leq 0{,}05$. Cette probabilité **croît** avec $n$ : ajouter un passager ne peut qu'augmenter le nombre de présents. On augmente donc $n$ jusqu'au premier dépassement.
@CODE@

| $n$ | $104$ | $105$ | $106$ | $107$ |
|:---|:---|:---|:---|:---|
| Risque exact | $0{,}006$ | $0{,}017$ | $0{,}040$ | $0{,}081$ |
| Approximation normale | $0{,}012$ | $0{,}025$ | $0{,}049$ | $0{,}088$ |

On peut donc vendre $106$ billets. L'approximation remplace $X_n$ par une variable normale $Z$ de même espérance $0{,}9n$ et de même variance $0{,}09n$, avec la correction de continuité $\mathbb{P}(X_n > 100) \approx \mathbb{P}(Z > 100{,}5)$. Elle donne ici la même réponse, de justesse.

**Critique.** Une famille se présente ou s'absente en bloc : sans indépendance, la dispersion et le risque augmentent.

:::exemple Exercice 3 (test)
Une pièce lancée $100$ fois donne $60$ « pile ». Est-elle truquée ?

**Schéma.** Si elle est équilibrée, $X \sim \mathcal{B}(100 ; 0{,}5)$ et $\mathbb{P}(|X - 50| \geq 10) \approx 0{,}057$. Au niveau $5\,\%$, on ne rejette pas l'hypothèse d'équilibre. Ce n'est pas une preuve qu'elle est équilibrée : avec le même taux de $60\,\%$ sur $1000$ lancers, on rejetterait nettement.
:::

:::exemple Exercice 4 (asymptotique)
On lance $2n$ fois une pièce équilibrée. Montrer que la probabilité d'obtenir autant de « pile » que de « face » est équivalente à $\frac{1}{\sqrt{\pi n}}$. Est-ce contradictoire avec la loi des grands nombres ?

**Schéma.** $\frac{1}{4^n}\binom{2n}{n}$ et formule de Stirling. Pas de contradiction : la **proportion** de « pile » se concentre autour de $\frac12$, mais l'égalité **exacte** devient de plus en plus rare.
:::

:::methode Défendre ce choix
**Équilibre** entre probabilités (exercices 1 et 4) et statistiques (exercices 2 et 3), avec un programme. **Difficultés prévisibles** : dans l'exercice 2, justifier la croissance en $n$ ; dans l'exercice 3, comprendre que ne pas rejeter n'est pas démontrer.
:::`
          .replace('@CODE@', '\n' + [
            '```python',
            'from math import comb',
            '',
            'def risque(n, places=100, p=0.9):        # P(X > places) pour X de loi B(n, p)',
            '    return sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(places + 1, n + 1))',
            '',
            'n = 100',
            'while risque(n + 1) <= 0.05:',
            '    n += 1',
            'print(n, risque(n), risque(n + 1))       # 106, puis environ 0.0398 et 0.0806',
            '```'].join('\n'))
      }
    ],
    lessonIndex: lessonIndex(),
    methods: [
      {
        title: 'Méthode : Préparer une leçon en trois heures',
        example: 'Une répartition possible du temps de préparation, à ajuster à votre rythme.',
        steps: [
          r`**De 0 à 10 min.** Choisir le sujet. Au brouillon, sans ouvrir de livre, écrire tout ce qui vient : définitions, résultats, exemples, développements possibles.`,
          r`**De 10 à 40 min.** Arrêter la question centrale, les parties, les développements. Vérifier que chaque développement est bien dans le sujet.`,
          r`**De 40 min à 1 h 40.** Rédiger le plan : énoncés exacts, exemples, une figure. Écrire gros et lisible.`,
          r`**De 1 h 40 à 2 h 30.** Refaire les développements au brouillon, sans modèle, puis comparer.`,
          r`**De 2 h 30 à 3 h.** Relire le plan comme un membre du jury : pour chaque ligne, quelle question poserait-on ? Répéter la présentation à voix basse, montre en main.`
        ]
      },
      {
        title: 'Méthode : Transformer un théorème en développement de quinze minutes',
        example: r`Les matrices diagonalisables sont denses dans $\mathcal{M}_n(\mathbb{C})$, et Cayley-Hamilton en découle (chapitre AG-02).`,
        steps: [
          r`**1. Isoler l'idée centrale** : une identité polynomiale vraie sur une partie dense est vraie partout.`,
          r`**2. Découper** : densité (5 min), cas diagonalisable (2 min), passage à la limite (4 min), prolongement à un corps quelconque ou contre-exemple sur $\mathbb{R}$ (3 min).`,
          r`**3. Prévoir une variable d'ajustement** : ici le prolongement, que l'on raccourcit ou que l'on allonge.`,
          r`**4. Lister les questions probables** : pourquoi $A \mapsto \chi_A(A)$ est-elle continue ? La densité subsiste-t-elle sur $\mathbb{R}$ ? Quel est l'intérieur de l'ensemble des matrices diagonalisables ?`,
          r`**5. Noter les leçons** où le sujet principal est vraiment là : déterminant, polynômes d'endomorphismes, endomorphismes diagonalisables, usage de la dimension finie en analyse.`
        ]
      },
      {
        title: 'Méthode : Répondre à une question dont on ignore la réponse',
        example: r`« Le groupe $GL_n(\mathbb{R})$ est-il connexe ? »`,
        steps: [
          r`**1. Regarder le plus petit cas.** Pour $n = 1$, $GL_1(\mathbb{R}) = \mathbb{R}^*$, qui n'est pas connexe.`,
          r`**2. Trouver ce qui se généralise.** Dans $\mathbb{R}^*$, le signe sépare les deux morceaux. En dimension $n$, un nombre joue ce rôle : le déterminant.`,
          r`**3. Conclure.** $\det : GL_n(\mathbb{R}) \to \mathbb{R}^*$ est continue et surjective ; l'image continue d'un connexe est connexe et $\mathbb{R}^*$ ne l'est pas : $GL_n(\mathbb{R})$ n'est pas connexe.`,
          r`**4. Aller un peu plus loin.** Sur $\mathbb{C}$, le même argument ne donne rien, puisque $\mathbb{C}^*$ est connexe, et $GL_n(\mathbb{C})$ l'est en effet. Montrer cette curiosité est un bon signe.`
        ]
      }
    ],
    trueFalse: [
      { q: r`À l'externe, il suffit de préparer un seul développement par leçon.`, v: false, a: r`Le jury choisit parmi les développements proposés : il en faut au moins deux par leçon le jour de l'épreuve.` },
      { q: r`On peut utiliser les notes de sa préparation pendant la présentation du plan, à l'externe.`, v: true, a: r`Oui pendant la présentation du plan, mais pas pendant le développement.` },
      { q: r`Un plan qui se limite au programme officiel ne permet pas d'obtenir une très bonne note.`, v: false, a: r`Le jury de l'externe écrit le contraire : le premier niveau de ses commentaires, strictement dans le programme, permet d'obtenir une très bonne note. La maîtrise compte davantage que l'ambition.` },
      { q: r`En modélisation (externe), l'illustration informatique peut être présentée pendant les questions.`, v: false, a: r`Elle doit figurer dans l'exposé, et non dans le temps d'échange. Il faut donc lui réserver un moment du plan.` },
      { q: r`Le même développement peut servir dans plusieurs leçons.`, v: true, a: r`C'est même nécessaire pour couvrir toute la liste. La condition est qu'il porte vraiment sur le titre de la leçon ; un résultat amené de force est sanctionné.` },
      { q: r`À l'interne, l'épreuve d'exemples et exercices consiste à présenter une séance de classe.`, v: false, a: r`Elle ne reproduit pas une séance : des objectifs plus ambitieux et un rythme plus soutenu y sont attendus. Le regard d'enseignant porte sur le choix des énoncés, leurs objectifs et leurs difficultés.` }
    ],
    traps: [
      r`Traiter un sujet voisin de celui qui est posé : le hors-sujet coûte cher.`,
      r`Écrire dans le plan un énoncé que l'on ne sait ni démontrer, ni illustrer.`,
      r`Réciter un développement appris par cœur, sans savoir où sert chaque hypothèse.`,
      r`Parler au tableau plutôt qu'au jury, ou lire son plan.`,
      r`Se taire pendant une minute de recherche : le jury ne peut pas aider quelqu'un qui ne dit rien.`
    ],
    juryQuestions: [
      { q: r`Pourquoi avez-vous choisi ce développement pour cette leçon ?`, a: r`Question fréquente, à préparer. Une bonne réponse dit ce que le résultat apporte au thème : « il montre que l'hypothèse de compacité ne sert pas seulement à trouver un maximum, mais à passer du local au global ».` },
      { q: r`Où avez-vous utilisé cette hypothèse ?`, a: r`Pour chaque développement, savoir montrer l'étape exacte, et donner un exemple où la conclusion tombe sans elle.` },
      { q: r`Pouvez-vous donner un exemple concret ?`, a: r`Avoir, pour chaque énoncé du plan, un exemple calculable en une minute : une matrice $2 \times 2$, une fonction explicite, un groupe d'ordre $6$, une loi de Bernoulli.` },
      { q: r`La réciproque est-elle vraie ?`, a: r`À se demander d'avance pour chaque implication du plan. Si elle est fausse, connaître un contre-exemple ; si elle est vraie, savoir si elle est au programme.` },
      { q: r`Que se passe-t-il en dimension infinie ?`, a: r`Repérer dans son plan ce qui demande la dimension finie : compacité de la boule unité, équivalence des normes, continuité des applications linéaires, « injectif équivaut à surjectif » pour un endomorphisme.` }
    ],
    recap: [
      r`Un plan personnel : une question centrale, deux à quatre parties, un exemple après chaque résultat important.`,
      r`Rien dans le plan que l'on ne sache ni démontrer, ni illustrer.`,
      r`Externe : plan en 6 min, au moins deux développements proposés, le jury choisit. Interne : plan en 15 min, vous choisissez.`,
      r`Interne : deux oraux sur des domaines complémentaires, un sujet à choisir dans chaque couple.`,
      r`Développement : énoncé, idée, étapes, conclusion, en quinze minutes, sans notes, au cœur de la leçon.`,
      r`Sujet algorithmique : un programme ou un pseudo-code, avec preuve et coût.`,
      r`Exemples et exercices : trois à six énoncés variés, une raison pour chacun, tous résolus.`,
      r`Devant une question difficile : reformuler, tester un cas simple, parler.`
    ],
    flashcards: [
      { q: r`Durée de la présentation du plan, à l'externe et à l'interne ?`, a: r`Six minutes au plus à l'externe ; quinze minutes au plus à l'interne.` },
      { q: r`Combien de développements proposer à l'externe ?`, a: r`Au moins deux, que l'on sait tenir sans notes ; le jury choisit.` },
      { q: r`Taille du plan écrit à l'externe ?`, a: r`Trois pages A4 au plus, et éventuellement une page de figures.` },
      { q: r`Que faire quand on ne sait pas répondre ?`, a: r`Reformuler, tester un cas simple, penser à voix haute, et le dire franchement si rien ne vient.` },
      { q: r`Un espace connexe non connexe par arcs ?`, a: r`L'adhérence dans $\mathbb{R}^2$ du graphe de $x \mapsto \sin\frac{1}{x}$ sur $]0 ; 1]$.` },
      { q: r`Un espace normé non complet ?`, a: r`$\mathcal{C}([0 ; 1])$ muni de $\|f\|_1 = \int_0^1|f|$.` },
      { q: r`Un anneau intègre non factoriel ? (externe)`, a: r`$\mathbb{Z}[i\sqrt5]$ : $6 = 2 \times 3 = (1 + i\sqrt5)(1 - i\sqrt5)$.` },
      { q: r`Une fonction $\mathcal{C}^\infty$ non développable en série entière en $0$ ?`, a: r`$f(x) = e^{-1/x^2}$ pour $x \neq 0$, $f(0) = 0$ : toutes ses dérivées en $0$ sont nulles.` }
    ]
  };

  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  });
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });
  const CEX = 'Donner un contre-exemple au jury', CAL = 'Calculer rapidement au tableau', REG = 'Connaître le déroulement des épreuves', STR = 'Répondre à une question de structure';

  const EXERCISES = [
    // ----- Palier 1 -----
    X(1, 1, 'Ordre maximal d\'une permutation', CAL,
      r`Le jury demande : « Quel est le plus grand ordre d'un élément du groupe symétrique $\mathfrak{S}_5$ ? »`, '6',
      r`L'ordre d'une permutation se lit sur sa décomposition en cycles disjoints.`,
      r`L'ordre est le ppcm des longueurs des cycles ; parcourez les façons d'écrire $5$ comme somme de longueurs.`,
      r`Les types possibles sont $5$, $4+1$, $3+2$, $3+1+1$, $2+2+1$, $2+1+1+1$ et l'identité, d'ordres respectifs $5, 4, 6, 3, 2, 2, 1$. Le maximum est **6**, atteint par $(1\ 2\ 3)(4\ 5)$.`),
    Q(2, 1, 'Documents pendant le développement', REG,
      r`À l'agrégation externe, de quoi dispose-t-on pour présenter le développement d'une leçon ?`,
      [r`De son plan, sans les notes manuscrites de la préparation`, r`De toutes ses notes de préparation`, r`Des livres consultés pendant la préparation`, r`D'aucun document, pas même du plan, dès le début de l'épreuve`], 0,
      r`Les règles ne sont pas les mêmes pour la présentation du plan et pour le développement.`,
      r`Le plan est photocopié pour le jury et vous en gardez un exemplaire.`,
      r`Les notes manuscrites servent pendant la présentation du plan, pas pendant le développement. Le plan reste disponible ; le jury peut en restreindre l'usage s'il détaille trop les développements.`),
    Q(3, 1, 'Continue mais non bornée', CEX,
      r`« Une fonction continue sur un intervalle borné est bornée. » Quelle fonction, définie sur $]0 ; 1]$, montre que l'hypothèse « intervalle fermé » manque ?`,
      [r`$x \mapsto \dfrac{1}{x}$`, r`$x \mapsto \sin\dfrac{1}{x}$`, r`$x \mapsto x\ln x$`, r`$x \mapsto \dfrac{\sin x}{x}$`], 0,
      r`Étudiez chaque fonction au voisinage de $0$.`,
      r`Trois de ces fonctions restent bornées près de $0$.`,
      r`$\frac{1}{x} \to +\infty$ en $0^+$. En revanche, $\left|\sin\frac{1}{x}\right| \leq 1$, $x\ln x \to 0$ et $\frac{\sin x}{x} \to 1$ : ces trois fonctions sont bornées sur $]0 ; 1]$.`),
    X(4, 1, 'Matrices antisymétriques', CAL,
      r`Quelle est la dimension de l'espace des matrices antisymétriques de $\mathcal{M}_4(\mathbb{R})$ ?`, '6',
      r`De quels coefficients une matrice antisymétrique dépend-elle ?`,
      r`La diagonale est nulle, et la partie au-dessus de la diagonale détermine le reste.`,
      r`Une matrice antisymétrique est déterminée par ses coefficients strictement au-dessus de la diagonale : il y en a $\frac{4 \times 3}{2} =$ **6**.`),
    Q(5, 1, 'Fermés emboîtés d\'intersection vide', CEX,
      r`« L'intersection d'une suite décroissante de fermés non vides de $\mathbb{R}$ est non vide. » Quelle suite réfute cette affirmation ?`,
      [r`$F_n = [n ; +\infty[$`, r`$F_n = \left]0 ; \dfrac{1}{n+1}\right]$`, r`$F_n = \left[0 ; \dfrac{1}{n+1}\right]$`, r`$F_n = [-n ; n]$`], 0,
      r`Vérifiez pour chaque suite : fermés, non vides, décroissante.`,
      r`Quelle hypothèse du théorème des compacts emboîtés n'est pas donnée ici ?`,
      r`Les $[n ; +\infty[$ sont fermés, non vides, décroissants, et aucun réel n'appartient à tous. Les $\left]0 ; \frac{1}{n+1}\right]$ ne sont pas fermés ; l'intersection des $\left[0 ; \frac{1}{n+1}\right]$ est $\{0\}$ ; la suite $[-n ; n]$ est croissante. Avec des **compacts**, l'affirmation est vraie.`),
    X(6, 1, 'Un rayon de convergence', CAL,
      r`Quel est le rayon de convergence de la série entière $\sum \big(3 + (-1)^n\big)^n x^n$ ? Donnez une fraction.`, '1/4',
      r`Le quotient $\frac{a_{n+1}}{a_n}$ n'a pas de limite : utilisez un autre critère.`,
      r`Le rayon est la borne supérieure des $\rho \geq 0$ tels que $(a_n\rho^n)$ soit bornée.`,
      r`$a_n = 4^n$ si $n$ est pair et $2^n$ si $n$ est impair. La suite $(a_n\rho^n)$ est bornée si et seulement si $4\rho \leq 1$. Le rayon vaut **1/4**.`),
    // ----- Palier 2 -----
    X(7, 2, 'Compter des involutions', CAL,
      r`Combien le groupe symétrique $\mathfrak{S}_5$ contient-il d'éléments d'ordre $2$ ?`, '25',
      r`Quels types de décomposition en cycles disjoints donnent un élément d'ordre $2$ ?`,
      r`Il y a deux types : les transpositions et les produits de deux transpositions à supports disjoints.`,
      r`Transpositions : $\binom{5}{2} = 10$. Produits de deux transpositions disjointes : on choisit le point fixe ($5$ choix), puis on répartit les quatre autres points en deux paires ($3$ façons), soit $15$. Au total, $10 + 15 =$ **25** éléments.`),
    Q(8, 2, 'Lisse mais non analytique', CEX,
      r`« Une fonction de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ est la somme de sa série de Taylor au voisinage de $0$. » Quelle fonction, prolongée par continuité en $0$, réfute cette affirmation ?`,
      [r`$x \mapsto e^{-1/x^2}$`, r`$x \mapsto \dfrac{\sin x}{x}$`, r`$x \mapsto \dfrac{1}{1+x^2}$`, r`$x \mapsto |x|^3$`], 0,
      r`Le contre-exemple doit d'abord être de classe $\mathcal{C}^\infty$.`,
      r`Cherchez une fonction si plate en $0$ que toutes ses dérivées y sont nulles.`,
      r`$f(x) = e^{-1/x^2}$, $f(0) = 0$, est de classe $\mathcal{C}^\infty$ et $f^{(k)}(0) = 0$ pour tout $k$ : sa série de Taylor est nulle, alors que $f(x) > 0$ pour $x \neq 0$. $\frac{\sin x}{x}$ et $\frac{1}{1+x^2}$ sont développables en série entière en $0$ ; $|x|^3$ n'est pas trois fois dérivable en $0$.`),
    X(9, 2, 'Signature d\'une forme quadratique', CAL,
      r`Soit $q(x, y, z) = xy + yz + zx$ sur $\mathbb{R}^3$, de signature $(s, t)$. Donnez $s$, le nombre de carrés affectés d'un signe $+$.`, '1',
      r`Écrivez la matrice de $q$ et cherchez ses valeurs propres.`,
      r`La matrice est $\frac{1}{2}(J - I)$, où $J$ est la matrice dont tous les coefficients valent $1$.`,
      r`$J$ a pour valeurs propres $3, 0, 0$. La matrice de $q$, $\frac{1}{2}(J - I)$, a donc pour valeurs propres $1, -\frac{1}{2}, -\frac{1}{2}$. La signature est $(1, 2)$ et $s =$ **1**.`),
    Q(10, 2, 'Un espace normé non complet', CEX,
      r`Quel espace vectoriel normé n'est **pas** complet ?`,
      [r`$\mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|f\|_1 = \displaystyle\int_0^1|f|$`, r`$\mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|f\|_\infty$`, r`$\ell^2(\mathbb{N})$ muni de sa norme usuelle`, r`$\mathcal{M}_n(\mathbb{R})$ muni d'une norme quelconque`], 0,
      r`Cherchez une suite de fonctions continues qui « voudrait » converger vers une fonction discontinue.`,
      r`Prenez $f_n$ nulle sur $\left[0 ; \frac{1}{2}\right]$, égale à $1$ sur $\left[\frac{1}{2} + \frac{1}{n} ; 1\right]$, affine entre les deux.`,
      r`La suite $(f_n)$ de l'indice est de Cauchy pour $\|\cdot\|_1$. Une limite continue $f$ serait nulle sur $\left[0 ; \frac{1}{2}\right]$ et égale à $1$ sur $\left]\frac{1}{2} ; 1\right]$ : impossible. Les trois autres espaces sont complets.`),
    X(11, 2, 'Une intégrale sur une demi-droite', CAL,
      r`Calculez $\displaystyle\int_0^{+\infty} t^2e^{-2t}\,dt$. Donnez une fraction.`, '1/4',
      r`Quel changement de variable fait apparaître $\int_0^{+\infty} u^2e^{-u}\,du$ ?`,
      r`On a $\int_0^{+\infty} u^ne^{-u}\,du = n!$ pour tout entier naturel $n$.`,
      r`Avec $u = 2t$, l'intégrale vaut $\frac{1}{2^3}\int_0^{+\infty} u^2e^{-u}\,du = \frac{2!}{8} =$ **1/4**. Au tableau, dites pourquoi l'intégrale converge : $t^2e^{-2t} = o(e^{-t})$ en $+\infty$.`),
    Q(12, 2, 'Un anneau non factoriel (externe)', CEX,
      r`Quel anneau intègre n'est **pas** factoriel ?`,
      [r`$\mathbb{Z}[i\sqrt5]$`, r`$\mathbb{Z}[i]$`, r`$\mathbb{Q}[X ; Y]$`, r`$\mathbb{Z}[X]$`], 0,
      r`Cherchez un nombre qui se décompose de deux façons réellement différentes.`,
      r`Dans l'un de ces anneaux, factorisez $6$ de deux manières, puis utilisez la norme $N(a + ib\sqrt5) = a^2 + 5b^2$.`,
      r`$6 = 2 \times 3 = (1 + i\sqrt5)(1 - i\sqrt5)$. Les quatre facteurs sont irréductibles : leurs normes sont $4, 9, 6, 6$, et aucune norme ne vaut $2$ ni $3$. $2$ n'est associé à aucun des deux facteurs $1 \pm i\sqrt5$, puisque les inversibles sont $\pm1$. $\mathbb{Z}[i]$ est euclidien, et l'anneau des polynômes sur un anneau factoriel est factoriel.`),
    // ----- Palier 3 -----
    X(13, 3, 'Racines carrées de l\'unité', CAL,
      r`Combien l'équation $x^2 = 1$ a-t-elle de solutions dans $\mathbb{Z}/105\mathbb{Z}$ ?`, '8',
      r`Un polynôme de degré $2$ peut avoir plus de deux racines dans un anneau non intègre.`,
      r`$105 = 3 \times 5 \times 7$ : appliquez le théorème chinois.`,
      r`$\mathbb{Z}/105\mathbb{Z} \simeq \mathbb{F}_3 \times \mathbb{F}_5 \times \mathbb{F}_7$. Dans chacun de ces corps, de caractéristique différente de $2$, l'équation a exactement deux solutions, $1$ et $-1$. Au total : $2^3 =$ **8**.`),
    Q(14, 3, 'Convergence en loi et en probabilité', CEX,
      r`Soit $X$ une variable aléatoire de loi normale centrée réduite. Quelle suite converge en loi vers $X$ sans converger en probabilité vers $X$ ?`,
      [r`$X_n = -X$ pour tout $n$`, r`$X_n = \left(1 + \dfrac{1}{n+1}\right)X$`, r`$X_n = X + \dfrac{1}{n+1}$`, r`$X_n = nX$`], 0,
      r`Deux variables différentes peuvent avoir la même loi.`,
      r`Calculez $\mathbb{P}(|X_n - X| > 1)$ dans chaque cas.`,
      r`La loi normale centrée est symétrique : $-X$ a la loi de $X$, donc $X_n = -X$ converge en loi vers $X$. Mais $\mathbb{P}(|X_n - X| > 1) = \mathbb{P}(2|X| > 1)$ est une constante strictement positive. Les deux suites suivantes convergent vers $X$ presque sûrement ; $nX$ ne converge pas en loi.`),
    X(15, 3, 'Ordre d\'un quotient de $\\mathbb{Z}^2$', CAL,
      r`Soit $H$ le sous-groupe de $\mathbb{Z}^2$ engendré par $(2, 1)$ et $(1, 3)$. Quel est l'ordre du groupe quotient $\mathbb{Z}^2/H$ ?`, '5',
      r`Géométriquement, on compte les points entiers d'un parallélogramme.`,
      r`L'indice d'un sous-groupe engendré par deux vecteurs indépendants est la valeur absolue de leur déterminant.`,
      r`$\left|\det\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}\right| = 5$, donc $\mathbb{Z}^2/H$ est d'ordre **5**. On peut le voir directement : dans le quotient, $e_2 = -2e_1$ et $e_1 + 3e_2 = 0$, donc $-5e_1 = 0$, et le quotient est cyclique, engendré par la classe de $e_1$.`),
    Q(16, 3, 'Connexe sans chemin', CEX,
      r`Quelle partie de $\mathbb{R}^2$ est connexe sans être connexe par arcs ?`,
      [r`L'adhérence du graphe de $x \mapsto \sin\dfrac{1}{x}$ sur $]0 ; 1]$`, r`Le plan privé d'une droite`, r`Le plan privé d'une partie dénombrable`, r`La réunion de deux droites sécantes`], 0,
      r`Pour un ouvert de $\mathbb{R}^2$, les deux notions coïncident : le contre-exemple n'est pas ouvert.`,
      r`L'adhérence d'une partie connexe est connexe.`,
      r`Le graphe est l'image continue d'un intervalle, donc connexe, et son adhérence aussi. Elle ajoute le segment $\{0\} \times [-1 ; 1]$, qu'aucun chemin continu ne relie au graphe, à cause des oscillations. Le plan privé d'une droite n'est pas connexe ; les deux autres parties sont connexes par arcs.`),
    X(17, 3, 'Polynôme minimal d\'une somme de racines', STR,
      r`Quel est le degré du polynôme minimal de $\sqrt2 + \sqrt3$ sur $\mathbb{Q}$ ?`, '4',
      r`Élevez au carré pour éliminer les racines une à une.`,
      r`Si $a = \sqrt2 + \sqrt3$, alors $a^2 = 5 + 2\sqrt6$. Montrez que $\sqrt2$ et $\sqrt3$ s'expriment à l'aide de $a$.`,
      r`$(a^2 - 5)^2 = 24$, donc $a$ est racine de $X^4 - 10X^2 + 1$. Ce polynôme a pour racines $\pm\sqrt2 \pm \sqrt3$, toutes irrationnelles. Le produit de deux facteurs du second degré regrouperait deux de ces racines : leur somme est $0$, $\pm2\sqrt2$ ou $\pm2\sqrt3$, et quand elle est nulle leur produit est $-5 \pm 2\sqrt6$, irrationnel. Le polynôme est irréductible sur $\mathbb{Q}$ : le degré est **4**.`),
    Q(18, 3, 'Une dérivée discontinue', CEX,
      r`Quelle fonction, prolongée par $f(0) = 0$, est dérivable sur $\mathbb{R}$ sans que $f'$ soit continue en $0$ ?`,
      [r`$x \mapsto x^2\sin\dfrac{1}{x}$`, r`$x \mapsto x\sin\dfrac{1}{x}$`, r`$x \mapsto x^3\sin\dfrac{1}{x}$`, r`$x \mapsto |x|$`], 0,
      r`Calculez le taux d'accroissement en $0$, puis $f'(x)$ pour $x \neq 0$.`,
      r`Le terme $\cos\frac{1}{x}$ doit apparaître dans $f'$ sans facteur qui tende vers $0$.`,
      r`$\frac{f(x)}{x} = x\sin\frac{1}{x} \to 0$, donc $f'(0) = 0$. Pour $x \neq 0$, $f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$ n'a pas de limite en $0$. $x\sin\frac{1}{x}$ et $|x|$ ne sont pas dérivables en $0$ ; $x^3\sin\frac{1}{x}$ est de classe $\mathcal{C}^1$.`),
    // ----- Palier 4 -----
    X(19, 4, 'Compter des colliers', CAL,
      r`On colorie les sommets d'un pentagone régulier avec deux couleurs. Combien obtient-on de coloriages différents, à rotation près ?`, '8',
      r`Faites agir le groupe des rotations du pentagone sur l'ensemble des coloriages.`,
      r`La formule de Burnside donne le nombre d'orbites comme moyenne des nombres de points fixes.`,
      r`Le groupe est cyclique d'ordre $5$. L'identité fixe $2^5 = 32$ coloriages ; chacune des $4$ autres rotations agit comme un $5$-cycle et ne fixe que les $2$ coloriages unis. Le nombre d'orbites est $\frac{32 + 4 \times 2}{5} =$ **8**.`),
    Q(20, 4, 'En probabilité, mais pas presque sûrement', CEX,
      r`Les variables $X_n$ ($n \geq 1$) sont indépendantes, de loi de Bernoulli de paramètre $p_n$. Pour quel choix la suite converge-t-elle vers $0$ en probabilité, sans converger presque sûrement ?`,
      [r`$p_n = \dfrac{1}{n}$`, r`$p_n = \dfrac{1}{n^2}$`, r`$p_n = \dfrac{1}{2}$`, r`$p_n = 1 - \dfrac{1}{n}$`], 0,
      r`La convergence en probabilité vers $0$ équivaut ici à $p_n \to 0$.`,
      r`Pour la convergence presque sûre, appliquez les deux lemmes de Borel-Cantelli aux événements $\{X_n = 1\}$.`,
      r`$\mathbb{P}(|X_n| > \varepsilon) = p_n$ pour $0 < \varepsilon < 1$ : il faut $p_n \to 0$. Les événements étant indépendants, si $\sum p_n = +\infty$, alors presque sûrement $X_n = 1$ une infinité de fois. C'est le cas pour $\frac{1}{n}$. Pour $\frac{1}{n^2}$, la série converge et $X_n \to 0$ presque sûrement.`),
    X(21, 4, 'Concentration d\'une intégrale', CAL,
      r`Calculez la limite, quand $n \to +\infty$, de $n\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$. Donnez une fraction.`, '1/2',
      r`Où la masse de $x \mapsto nx^n$ se concentre-t-elle quand $n$ grandit ?`,
      r`Intégrez par parties, ou effectuez le changement de variable $u = x^n$.`,
      r`Par parties, $\int_0^1\frac{x^n}{1+x}\mathrm{d}x = \left[\frac{x^{n+1}}{(n+1)(1+x)}\right]_0^1 + \frac{1}{n+1}\int_0^1\frac{x^{n+1}}{(1+x)^2}\mathrm{d}x$. Le premier terme vaut $\frac{1}{2(n+1)}$ et le second est majoré par $\frac{1}{(n+1)(n+2)}$. En multipliant par $n$, la limite est **1/2**.`),
    Q(22, 4, 'Une application linéaire non continue', CEX,
      r`On munit $\mathbb{R}[X]$ de la norme $\|P\| = \sup_{x \in [0 ; 1]}|P(x)|$. Quelle application linéaire n'est **pas** continue ?`,
      [r`$P \mapsto P'$`, r`$P \mapsto P(0)$`, r`$P \mapsto \displaystyle\int_0^1P(x)\,\mathrm{d}x$`, r`$P \mapsto XP$`], 0,
      r`Une application linéaire $u$ est continue si et seulement si $\frac{\|u(P)\|}{\|P\|}$ est borné pour $P \neq 0$.`,
      r`Essayez $P = X^n$.`,
      r`$\|X^n\| = 1$ et $\|(X^n)'\| = \|nX^{n-1}\| = n$ : le quotient n'est pas borné. Les trois autres applications vérifient $\|u(P)\| \leq \|P\|$.`),
    X(23, 4, 'Commutant le plus petit possible', STR,
      r`Quelle est la plus petite dimension possible du commutant $\{M : AM = MA\}$ d'une matrice $A \in \mathcal{M}_5(\mathbb{C})$ ?`, '5',
      r`Le commutant contient toujours $\mathbb{C}[A]$ : que vaut sa dimension quand $A$ a cinq valeurs propres distinctes ?`,
      r`Pour la minoration : le commutant d'une matrice trigonalisable a une dimension au moins égale à $n$ ; on peut le voir par densité.`,
      r`Si $A$ a $5$ valeurs propres distinctes, son commutant est l'ensemble des matrices diagonales dans une base propre, de dimension $5$. Pour la minoration, soit $\varphi_A : M \mapsto AM - MA$. Les matrices à valeurs propres distinctes sont denses et vérifient $\operatorname{rg}\varphi_A = 25 - 5 = 20$. L'ensemble des $A$ tels que $\operatorname{rg}\varphi_A \leq 20$ est fermé (annulation de mineurs) : il est tout entier. Donc $\dim\ker\varphi_A \geq 5$. Le minimum est **5**.`),
    Q(24, 4, 'Semblables sur les complexes', STR,
      r`Deux matrices de $\mathcal{M}_n(\mathbb{R})$ semblables dans $\mathcal{M}_n(\mathbb{C})$ le sont-elles dans $\mathcal{M}_n(\mathbb{R})$ ?`,
      [r`Oui, toujours`, r`Seulement si elles sont diagonalisables sur $\mathbb{R}$`, r`Seulement si leurs valeurs propres sont réelles`, r`Seulement si elles sont symétriques`], 0,
      r`Écrivez $AP = PB$ avec $P = R + iS$, où $R$ et $S$ sont réelles.`,
      r`Considérez la fonction $t \mapsto \det(R + tS)$, d'abord sur $\mathbb{C}$, puis sur $\mathbb{R}$.`,
      r`Soit $P = R + iS$ inversible telle que $AP = PB$. En séparant parties réelle et imaginaire, $AR = RB$ et $AS = SB$, donc $A(R + tS) = (R + tS)B$ pour tout $t$. Le polynôme $\det(R + tS)$ n'est pas nul, car il ne s'annule pas en $t = i$ : il existe donc $t$ **réel** tel que $R + tS$ soit inversible. Cette matrice réelle réalise la similitude.`)
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  /** Ce que lit l'élève après un choix faux : { numéro de l'exercice : [un message par choix, du deuxième au dernier] } */
  const POURQUOI = {
    2: [
      r`Ces notes servent à un autre moment de l'épreuve. Pour lequel des deux exposés sont-elles permises ?`,
      r`Les livres servent pendant la préparation. Que garde-t-on ensuite sous les yeux devant le jury ?`,
      r`Un document est photocopié pour le jury, et vous en gardez un exemplaire. Lequel ?`
    ],
    3: [
      r`Un sinus est compris entre $-1$ et $1$ : cette fonction n'a pas de limite en $0$, mais elle est bornée.`,
      r`Par croissances comparées, $x\ln x \to 0$ quand $x \to 0^+$ : cette fonction est bornée sur $]0 ; 1]$.`,
      r`Quelle est la limite de $\frac{\sin x}{x}$ en $0$ ? Cette fonction se prolonge par continuité.`
    ],
    5: [
      r`L'intersection est vide, mais le réel $0$ est un point adhérent à chacun de ces ensembles : sont-ils fermés dans $\mathbb{R}$ ?`,
      r`Le réel $0$ appartient à chacun de ces intervalles : l'intersection n'est pas vide.`,
      r`Comparez $F_0$, $F_1$ et $F_2$ : cette suite est-elle décroissante ?`
    ],
    8: [
      r`La série de $\sin x$, divisée par $x$, donne une série entière de somme $\frac{\sin x}{x}$ : cette fonction vérifie l'affirmation.`,
      r`Pour $|x| < 1$, cette fonction est la somme de la série géométrique $\sum (-1)^nx^{2n}$ : elle vérifie l'affirmation.`,
      r`Dérivez trois fois à droite et à gauche de $0$ : cette fonction est-elle de classe $\mathcal{C}^\infty$ ?`
    ],
    10: [
      r`Une limite uniforme de fonctions continues est continue : une suite de Cauchy pour cette norme converge dans l'espace.`,
      r`Cet espace est un exemple classique d'espace de Hilbert : ses suites de Cauchy convergent.`,
      r`Cet espace est de dimension finie : quelle que soit la norme, ses suites de Cauchy convergent.`
    ],
    12: [
      r`Cet anneau est euclidien pour le module au carré. Que peut-on en déduire pour la factorisation ?`,
      r`Un anneau de polynômes, à une ou plusieurs variables, sur un corps est factoriel, même quand il n'est pas principal.`,
      r`Cet anneau n'est pas principal, mais $\mathbb{Z}$ est factoriel : que dit le théorème de Gauss sur $\mathbb{Z}[X]$ ?`
    ],
    14: [
      r`L'écart vaut $\frac{X}{n+1}$ : il tend vers $0$, donc cette suite converge aussi en probabilité vers $X$.`,
      r`L'écart vaut $\frac{1}{n+1}$ : il tend vers $0$, donc cette suite converge aussi en probabilité vers $X$.`,
      r`La loi de $nX$ s'étale de plus en plus : sa variance est $n^2$. Converge-t-elle en loi vers celle de $X$ ?`
    ],
    16: [
      r`Peut-on passer d'un demi-plan à l'autre sans traverser la droite ? Cette partie est-elle connexe ?`,
      r`Par un point donné passent une infinité non dénombrable de droites : certaines évitent la partie retirée. On peut donc relier deux points.`,
      r`On va d'une droite à l'autre en passant par leur point commun : cette partie est connexe par arcs.`
    ],
    18: [
      r`Le taux d'accroissement en $0$ est $\sin\frac1x$ : a-t-il une limite ?`,
      r`Pour $x \neq 0$, $f'(x) = 3x^2\sin\frac1x - x\cos\frac1x$ : quelle est sa limite en $0$ ?`,
      r`Comparez les taux d'accroissement à gauche et à droite de $0$ : cette fonction est-elle dérivable en $0$ ?`
    ],
    20: [
      r`La série $\sum \frac{1}{n^2}$ converge : que dit alors le premier lemme de Borel-Cantelli sur la convergence presque sûre ?`,
      r`Ici, $\mathbb{P}(X_n = 1)$ reste égal à $\frac12$ : y a-t-il convergence en probabilité vers $0$ ?`,
      r`Ici, $\mathbb{P}(X_n = 1)$ tend vers $1$ : vers quelle constante la suite converge-t-elle en probabilité ?`
    ],
    22: [
      r`Le point $0$ est dans $[0 ; 1]$, donc $|P(0)| \leq \|P\|$ : cette application est-elle continue ?`,
      r`L'intégrale est majorée par $\|P\|$ sur un segment de longueur $1$ : cette application est-elle continue ?`,
      r`Sur $[0 ; 1]$, $|xP(x)| \leq |P(x)|$ : comparez $\|XP\|$ et $\|P\|$.`
    ],
    24: [
      r`Cherchez où cette hypothèse servirait. Si $AP = PB$ avec $P = R + iS$, que peut-on dire de $R$ et de $S$, pour $A$ et $B$ réelles quelconques ?`,
      r`Deux matrices de rotation d'angles opposés n'ont en général pas de valeur propre réelle. Une symétrie du plan les échange pourtant.`,
      r`Des matrices réelles non symétriques peuvent être semblables sur $\mathbb{R}$ : prenez $A$ quelconque et $B = Q^{-1}AQ$, avec $Q$ réelle.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['C\'est la réponse attendue.', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
})();
