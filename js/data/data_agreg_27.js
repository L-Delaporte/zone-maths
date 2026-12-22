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
    const group = (voie, title, intro) => ({
      title, intro,
      lessons: Object.keys((window.AGREG_LECONS || {})[voie] || {}).map(Number).sort((a, b) => a - b)
        .filter((n) => by[voie][n]).map((n) => ({ n, t: window.AGREG_LECONS[voie][n], items: by[voie][n] }))
    });
    return [
      group('externe', 'Leçons de l\'externe et développements du site', 'Titres de la session 2027. Ouvrez une leçon pour voir les développements démontrés dans les chapitres. Ce sont des propositions : gardez ceux que vous savez défendre.'),
      group('interne', 'Sujets de l\'interne et développements du site', 'Titres de la liste publiée en 2024 : vérifiez ceux de votre session. Seuls figurent les sujets pour lesquels le site propose un développement.')
    ];
  }

  const COURSE = {
    title: 'AG-27 : Réussir les épreuves orales : plan, développement, questions du jury',
    domain: 'Épreuves',
    scope: 'both',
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
| --- | --- | --- | --- | --- |
| Préparation | 3 h | 4 h | 3 h | 3 h |
| Support | plan manuscrit de 3 pages A4 au plus, et une page de figures | texte de 5 à 6 pages, au choix parmi deux | plan présenté au tableau ou projeté | 3 à 6 énoncés sur 3 feuilles, et une page de figures |
| Premier temps | présentation du plan, 6 min au plus | exposé de 35 min au plus, avec illustration informatique | présentation du plan, 15 min au plus | motivation des choix, 10 min au plus |
| Deuxième temps | un développement, 15 min au plus | échange avec le jury jusqu'à la fin de l'heure | un développement, 15 min au plus | résolution d'un exercice, 15 min au plus |
| Dernier temps | questions, pour une durée totale d'environ 55 min | | questions | questions |

L'externe comporte deux leçons (algèbre et géométrie, puis analyse et probabilités) et une épreuve de modélisation. À l'externe, le jury choisit le développement parmi ceux que vous proposez : il en faut **au moins deux**. À l'interne, c'est vous qui choisissez.
Ces repères viennent des derniers rapports de jury disponibles (session 2026 pour l'externe, 2025 pour l'interne). Vérifiez ceux de votre session.`
      },
      {
        title: '2. Construire un plan qui soit le vôtre',
        content: r`Les plans tout faits se reconnaissent vite, et ce site n'en propose pas : le jury veut comprendre **vos** choix. Une méthode possible :
• **Cerner le titre.** Souligner chaque mot. « Exemples et applications » demande des exemples et des applications. Un titre qui commence par « Utilisation de » demande de montrer une notion à l'œuvre, pas d'en refaire la théorie.
• **Poser la question centrale** à laquelle la leçon répond : à quoi sert la compacité ? que gagne-t-on à trigonaliser ?
• **Choisir deux à quatre parties** qui racontent une progression, et trois ou quatre résultats majeurs.
• **Placer un exemple après chaque résultat important**, et un contre-exemple quand une hypothèse tombe.
• **Situer les développements** dans le plan, à l'endroit où ils servent.
Un plan modeste entièrement maîtrisé vaut mieux qu'un plan ambitieux que l'on ne sait pas défendre : tout ce qui est écrit peut faire l'objet d'une question.`
      },
      {
        title: '3. Présenter son plan',
        content: r`• Ne pas lire. Dire pourquoi la notion est intéressante, comment les parties s'enchaînent, quels sont les deux ou trois résultats marquants.
• En six minutes (externe), on ne peut pas tout citer : on **choisit**. Une figure ou un exemple bien commenté reste davantage en mémoire que dix énoncés.
• En quinze minutes (interne), on écrit au tableau les énoncés essentiels avec leurs hypothèses exactes, et l'on passe vite sur les notations et les prérequis.
• Annoncer les développements proposés et leur place.
• S'entraîner avec un chronomètre, à voix haute, devant quelqu'un : c'est le seul moyen de connaître sa durée réelle.`
      },
      {
        title: '4. Réussir un développement',
        content: r`• **Le tenir sans notes.** À l'externe, les notes manuscrites de la préparation ne sont pas autorisées pendant le développement. À l'interne, il se fait aussi sans notes ; le jury peut accepter une consultation ponctuelle.
• **Commencer par l'énoncé complet**, puis annoncer les étapes : « On montre d'abord l'existence, puis l'unicité. »
• **Écrire peu, dire beaucoup.** Au tableau : les étapes, les formules clés, les hypothèses utilisées. À l'oral : les raisons.
• **Désigner l'idée centrale**, celle que l'on voudrait que l'auditoire retienne.
• **Remplir le temps.** Un développement de sept minutes laisse penser que le résultat est trop facile ; un développement interrompu à quinze minutes n'a pas de conclusion.
• **Rester dans la leçon.** Le contenu doit porter sur le titre pendant l'essentiel du temps, pas seulement à la dernière ligne.`
      },
      {
        title: '5. Combien de développements préparer ?',
        content: r`Un même développement sert dans plusieurs leçons, à condition d'y avoir toute sa place : le jury sanctionne les recyclages forcés.
• Partir du tableau des leçons ci-dessous, et choisir des développements **que l'on aime** et que l'on comprend jusqu'au bout.
• Viser d'abord un développement par leçon, puis un second. Quelques dizaines de développements bien choisis suffisent à couvrir une liste entière.
• Pour chacun, tenir une fiche d'une page : énoncé, idée centrale, étapes, hypothèses utilisées et où, trois questions probables, un exemple, les leçons concernées.
• Les refaire de mémoire à intervalles croissants : le lendemain, une semaine après, un mois après.`
      },
      {
        title: '6. Le dialogue avec le jury',
        content: r`Les premières questions sont souvent simples : préciser une notation, une hypothèse, un point de la preuve. Elles servent à vérifier et à mettre en confiance, pas à piéger.
• **Prendre le temps** de comprendre la question ; la reformuler si besoin.
• **Penser à voix haute.** « J'essaierais d'abord en dimension $2$ » donne au jury de quoi vous aider.
• **Tester un exemple** quand rien ne vient.
• **Reconnaître une erreur** et la corriger : c'est une qualité d'enseignant.
• **Dire « je ne sais pas »** quand c'est le cas, puis proposer une piste, plutôt que d'affirmer au hasard.
• Saisir les indications : une question du jury contient souvent le début de la réponse.`
      },
      {
        title: '7. L\'épreuve d\'exemples et exercices',
        content: r`Propre à l'interne, elle se prépare autrement que l'exposé.
• Les trois à six énoncés forment un ensemble : niveaux variés, objectifs différents (illustrer un résultat, exercer une technique, montrer une application, faire découvrir une limite).
• Pour chacun, savoir dire **pourquoi** il est là, quelles difficultés il pose, comment aider à les franchir.
• Un énoncé découpé en vérifications élémentaires, ou une démonstration de cours recopiée, ne convient pas : il faut un vrai travail de recherche.
• Savoir donner le schéma de résolution de **tous** les exercices proposés, y compris ceux que l'on ne présente pas.
• Un court programme Python a toute sa place quand le sujet touche au calcul approché, aux algorithmes ou au hasard.`
      },
      {
        title: '8. L\'épreuve de modélisation',
        scope: 'externe',
        content: r`Le texte propose un problème concret et des pistes ; il n'est ni complet ni à suivre ligne à ligne. L'exposé est **le vôtre**.
• Partir de la question posée, dire ce que le modèle garde et ce qu'il néglige.
• Démontrer quelques résultats choisis, avec des hypothèses vérifiées.
• Présenter pendant l'exposé une illustration informatique simple, commentée, dont on tire une conclusion. Elle fait partie de l'évaluation : mieux vaut un programme de vingt lignes compris qu'un programme ambitieux qui ne tourne pas.
• Faire varier un paramètre, et expliquer ce que l'on observe.
• Conclure en revenant au problème de départ : que répond le modèle ? où cesse-t-il d'être crédible ?
Les chapitres AG-23, AG-24 et AG-25 préparent chacune des options.`
      }
    ],
    lessonIndex: lessonIndex(),
    methods: [
      {
        title: 'Préparer une leçon en trois heures',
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
        title: 'Transformer un théorème en développement de quinze minutes',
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
        title: 'Répondre à une question dont on ignore la réponse',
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
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
})();
