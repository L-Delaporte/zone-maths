/**
 * Agrégation, chapitre 26 : réussir les épreuves écrites (rédaction, stratégie, repérage d'erreurs).
 * Repères d'épreuves : programmes et rapports de jury officiels (session 2027 pour les dates, reformulés).
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-26';

  const COURSE = {
    title: 'AG-26 : Réussir les épreuves écrites : rédaction, stratégie et entraînement',
    domain: 'Épreuves',
    scope: 'both',
    intro: r`Un écrit d'agrégation ne demande pas de tout savoir : il demande de **montrer clairement ce que l'on sait**. Une hypothèse vérifiée, un cas particulier traité, une conclusion écrite font souvent la différence entre deux candidats de même niveau.

Ce chapitre donne une manière de rédiger, la liste des erreurs les plus fréquentes, des copies à corriger soi-même, et un ordre de travail pour l'année, avec un parcours propre à l'interne.`,
    prerequis: [
      { id: 'agreg-27', pour: r`l'oral, à commencer en même temps que l'écrit` },
      { id: 'TG1', pour: r`programme de Terminale : géométrie de l'espace (l'interne demande une maîtrise complète des programmes de la Seconde à la Terminale)` },
      { id: 'TS3', pour: r`programme de Terminale : dénombrement` },
      { id: 'TX2', pour: r`maths expertes : nombres complexes et géométrie` },
      { id: 'TX3', pour: r`maths expertes : arithmétique` },
      { id: 'TX5', pour: r`maths expertes : matrices et graphes` },
      { id: 'TC2', pour: r`maths complémentaires : statistiques à deux variables` },
      { id: 'TS4', pour: r`Python au lycée` }
    ],
    objectives: [
      'Connaître le déroulement des écrits de l\'externe et de l\'interne.',
      'Rédiger une réponse complète sans l\'alourdir.',
      'Repérer une hypothèse oubliée ou un raisonnement faux, dans un texte comme dans sa propre copie.',
      'Organiser six heures de composition et plusieurs mois de préparation.'
    ],
    keyPoints: [
      {
        title: '1. Les épreuves écrites',
        content: r`| | Externe | Interne |
|:---|:---|:---|
| Écrits | deux épreuves de 6 h | deux épreuves de 6 h |
| Coefficient de chaque écrit | 4 | 5 |
| Programme | le programme du concours, en entier, pour chacune des deux épreuves | les programmes de mathématiques du lycée et un programme complémentaire |
| Dates de la session 2027 | 4 et 5 mars | 27 et 28 janvier |

Aucun des deux écrits de l'externe n'est réservé à l'algèbre ou à l'analyse : une impasse sur un pan du programme se paie deux fois.

:::attention
Une note de zéro à une épreuve est éliminatoire. Vérifiez les dates, le matériel autorisé et la liste des programmes sur le site officiel de votre concours : ce sont eux qui font foi.
:::`
      },
      {
        title: r`2. Ce qu'une copie doit montrer`,
        content: r`Un correcteur cherche trois choses : que vous avez **compris** la question, que vous connaissez le **résultat** utile, que vous savez **l'appliquer** ici.

:::methode Une réponse complète, en quatre temps
**1. Les objets.** Tout symbole nouveau est introduit : « Soit $x \in E$ non nul », « Notons $p = \dim F$ ».
**2. Le résultat invoqué.** Il est nommé, ou énoncé s'il n'a pas de nom.
**3. Les hypothèses.** Elles sont vérifiées une à une, dans la situation de l'exercice.
**4. La conclusion.** Elle répond à la question posée, avec les mêmes quantificateurs.
:::

**Question.** Montrer que l'équation $x^3 + x = 1$ a une unique solution réelle.

:::contre-exemple Trop court
« $f$ est croissante et change de signe, donc d'après le TVI il y a une unique solution. » On ne sait ni qui est $f$, ni si elle est continue, ni où elle change de signe. Et « croissante » ne suffit pas : il faut **strictement** croissante.
:::

:::exemple Juste ce qu'il faut
Soit $f : x \mapsto x^3 + x - 1$ sur $\mathbb{R}$. Elle est dérivable et $f'(x) = 3x^2 + 1 > 0$ : $f$ est strictement croissante, donc s'annule au plus une fois. Elle est continue, $f(0) = -1 < 0$ et $f(1) = 1 > 0$ : d'après le théorème des valeurs intermédiaires, elle s'annule sur $]0 ; 1[$. L'équation a donc une unique solution réelle.
:::

Une question de cours reçoit la même attention qu'une question difficile : c'est là que se gagnent les points les plus sûrs.`
      },
      {
        title: '3. Quantificateurs et logique',
        content: r`:::propriete L'ordre des quantificateurs
« $\forall x\ \exists y$ » laisse $y$ dépendre de $x$ ; « $\exists y\ \forall x$ » donne un même $y$ pour tous. C'est la différence entre continuité et continuité uniforme, entre convergence simple et convergence uniforme.
:::

:::exemple
« Pour tout entier $n$, il existe un entier $m > n$ » est vrai. « Il existe un entier $m$ tel que, pour tout entier $n$, $m > n$ » est faux.
:::

:::propriete Négation, réciproque, contraposée
• La négation de « $\forall x,\ P(x) \Rightarrow Q(x)$ » est « $\exists x,\ P(x)$ et non $Q(x)$ ». La négation d'une implication n'est donc pas une implication.
• Une implication, sa **réciproque** et sa **contraposée** sont trois énoncés différents ; seule la contraposée équivaut à l'implication de départ.
:::

:::methode Analyse et synthèse
**1. Analyse** : si une solution existe, quelle forme a-t-elle ?
**2. Synthèse** : l'objet trouvé convient-il ? Oublier la synthèse, c'est n'avoir démontré que l'unicité.
:::

:::attention Les symboles ne sont pas des abréviations
Dans une phrase en français, on écrit « pour tout », « il existe », « donc », et non $\forall$, $\exists$, $\Rightarrow$. De plus, « donc » relie deux affirmations **vraies** ; « si… alors… » n'affirme ni l'une ni l'autre.
:::`
      },
      {
        title: r`4. Les hypothèses que l'on oublie le plus`,
        content: r`| Résultat | À vérifier |
|:---|:---|
| Intégration par parties | $u$ et $v$ de classe $\mathcal{C}^1$ sur le segment ; sur un intervalle quelconque, limites de $uv$ aux bornes et convergence de l'une des deux intégrales |
| Changement de variable | classe $\mathcal{C}^1$, bornes, et bijectivité pour une intégrale généralisée |
| Théorème spectral | matrice **réelle** symétrique ou complexe hermitienne |
| Équivalents | on ne les additionne pas, on ne les compose pas |
| Comparaison de séries par équivalents | termes de signe constant à partir d'un certain rang |
| Convergence dominée | fonction dominante intégrable et **indépendante de $n$** |
| Fermé borné donc compact | dimension **finie** |
| Point fixe de Banach | partie non vide, complète, **stable**, rapport strictement inférieur à $1$ |
| $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$ | variables intégrables et indépendantes (ou non corrélées) |
| Division par $x$, par $\lambda$, par $f(x)$ | la quantité n'est pas nulle |
| $F \oplus G = E$ | intersection nulle **et** dimensions |

:::contre-exemple Additionner des équivalents
$n + 1 \sim n$ et $-n \sim -n + 2$, mais les sommes sont $1$ et $2$ : elles ne sont pas équivalentes.
:::

:::methode S'en servir
Avant chaque épreuve blanche, relire la colonne de gauche et réciter celle de droite. Après l'épreuve, chercher dans sa copie chaque théorème cité, et vérifier que ses hypothèses sont écrites.
:::`
      },
      {
        title: '5. Le « vrai ou faux » justifié',
        content: r`Ces questions reviennent souvent à l'écrit de l'interne et ouvrent bien des problèmes.

:::methode Répondre
**1. Tester les cas limites** au brouillon : dimension $0$ ou $1$, matrice nulle, fonction constante, suite nulle, événement de probabilité $0$ ou $1$.
**2. Commencer par la réponse** : « L'affirmation est fausse. » Une preuve sans conclusion explicite perd des points.
**3. Si elle est fausse**, un seul contre-exemple suffit. On vérifie qu'il satisfait les hypothèses et pas la conclusion.
**4. Si elle est vraie**, on la démontre en toute généralité : un exemple ne prouve rien.
:::

Le bon contre-exemple est le plus petit : matrices $2 \times 2$, groupes d'ordre $6$ ou $8$, fonctions affines par morceaux, variables de Bernoulli.

:::question « Si $A^2$ est diagonalisable sur $\mathbb{R}$, alors $A$ l'est aussi. » Vrai ou faux ?
**Faux.** Soit $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Alors $A^2 = 0$ est diagonalisable. Mais $A$ a $0$ pour seule valeur propre et n'est pas nulle : elle n'est pas diagonalisable.
:::

:::question « Si $f : [0 ; 1] \to \mathbb{R}$ est continue et ne s'annule pas, il existe $m > 0$ tel que $|f| \geq m$. » Vrai ou faux ?
**Vrai.** La fonction $|f|$ est continue sur un segment : elle y atteint son minimum $m = |f(c)|$. Comme $f(c) \neq 0$, $m > 0$.
:::`
      },
      {
        title: '6. S\'entraîner : trois copies à annoter',
        content: r`Lisez chaque copie comme un correcteur. Notez la première ligne fausse ou incomplète, puis réécrivez la réponse avant d'ouvrir la correction.

**Copie 1.** *Soit $E$ de dimension finie et $u \in \mathcal{L}(E)$ tel que $u^2 = u$. Montrer que $E = \operatorname{Ker}u \oplus \operatorname{Im}u$.*
« Soit $x \in \operatorname{Ker}u \cap \operatorname{Im}u$. On a $x = u(y)$, donc $u(x) = u^2(y) = u(y) = x$. Or $u(x) = 0$, donc $x = 0$. Ainsi $E = \operatorname{Ker}u \oplus \operatorname{Im}u$. »

:::question Que faut-il ajouter à la copie 1 ?
La somme est directe, mais rien ne dit qu'elle est égale à $E$. Il manque : « D'après le théorème du rang, $\dim\operatorname{Ker}u + \dim\operatorname{Im}u = \dim E$ ». Ou bien, sans la dimension : pour tout $x$, $x = (x - u(x)) + u(x)$, avec $x - u(x) \in \operatorname{Ker}u$. Détail de rédaction : écrire « il **existe** $y \in E$ tel que $x = u(y)$ ».
:::

**Copie 2.** *Étudier la série de terme général $u_n = \frac{(-1)^n}{\sqrt n + (-1)^n}$, $n \geq 2$.*
« Quand $n \to +\infty$, $\sqrt n + (-1)^n \sim \sqrt n$, donc $u_n \sim \frac{(-1)^n}{\sqrt n}$. La série de terme général $\frac{(-1)^n}{\sqrt n}$ est alternée et $\frac{1}{\sqrt n}$ décroît vers $0$ : elle converge. Donc $\sum u_n$ converge. »

:::question Où est la faute de la copie 2, et quelle est la bonne réponse ?
L'équivalent est juste, mais la comparaison par équivalents demande un signe constant : la dernière phrase est fausse. On développe :
$$u_n = \frac{(-1)^n}{\sqrt n}\Big(1 + \frac{(-1)^n}{\sqrt n}\Big)^{-1} = \frac{(-1)^n}{\sqrt n} - \frac1n + O\Big(\frac{1}{n^{3/2}}\Big).$$
Le premier et le troisième termes donnent des séries convergentes, le deuxième une série divergente : $\sum u_n$ **diverge**.
:::

**Copie 3.** *Soit $f_n(x) = \frac{x}{1 + nx^2}$ sur $\mathbb{R}$. Montrer que $(f_n)$ converge uniformément.*
« Pour $x$ fixé non nul, $|f_n(x)| \leq \frac{1}{n|x|}$, qui tend vers $0$. Donc, pour tout $\varepsilon > 0$, il existe $N$ tel que $|f_n(x)| \leq \varepsilon$ pour $n \geq N$, ce qui est la convergence uniforme. »

:::question Que montre réellement la copie 3, et comment conclure ?
Elle montre la convergence **simple** : l'entier $N$ dépend de $x$. Il faut une majoration sans $x$. Comme $1 + nx^2 \geq 2\sqrt n|x|$, on a $|f_n(x)| \leq \frac{1}{2\sqrt n}$ pour tout $x$ (vrai aussi en $0$). Donc $\|f_n\|_\infty \leq \frac{1}{2\sqrt n} \to 0$ : la convergence est uniforme sur $\mathbb{R}$.
:::`
      },
      {
        title: '7. Six heures : une organisation possible',
        content: r`| Moment | Que faire |
|:---|:---|
| Première demi-heure | Lire tout le sujet ; repérer les définitions, les parties indépendantes et les résultats donnés par l'énoncé (« montrer que… » fournit un résultat utilisable ensuite) |
| Corps de l'épreuve | Avancer dans l'ordre d'une même partie ; si une question résiste après un quart d'heure, l'admettre **en le disant** et passer à la suivante |
| Mi-parcours | Faire une vraie pause de quelques minutes, manger, boire, puis relire ce qui a été écrit |
| Dernière demi-heure | Relire : numéros des questions, conclusions encadrées, hypothèses, cas d'égalité, signes |

:::attention
Mieux vaut une moitié de sujet traitée proprement que des bribes partout : les problèmes sont longs et personne n'est tenu de les finir.
:::`
      },
      {
        title: r`8. Préparer l'écrit sur plusieurs mois`,
        content: r`:::methode Cinq habitudes
**1. Un socle d'abord.** Les bases des deux premières années d'études supérieures (algèbre linéaire, réduction, séries, intégrales, équations différentielles, inégalités) servent dans tous les sujets.
**2. Des rappels espacés.** Une fiche relue passe pour sue ; une définition **récitée de mémoire** l'est vraiment. Reprendre chaque chapitre après quelques jours, puis quelques semaines, en commençant par ce que l'on croit savoir.
**3. Des thèmes mélangés.** Alterner algèbre, analyse et probabilités dans une même semaine : le jour de l'épreuve, rien n'annonce quel outil employer.
**4. Des sujets en temps réel.** Au moins une fois par mois, composer longuement, puis corriger sa copie comme un correcteur : où manque-t-il une hypothèse ? une conclusion ?
**5. Un cahier d'erreurs.** Noter chaque erreur, sa cause et l'énoncé juste ; le relire avant chaque épreuve blanche.
:::

:::exemple Une ligne du cahier d'erreurs
**Erreur** : « $f' > 0$ en un point, donc $f$ croissante autour. » **Cause** : j'ai utilisé $f'$ en un seul point. **Énoncé juste** : $f' \geq 0$ sur un **intervalle** entraîne $f$ croissante sur cet intervalle. **Contre-exemple** : $\frac x2 + x^2\sin\frac1x$ en $0$.
:::`
      },
      {
        title: '9. Le parcours de l\'interne',
        content: r`Le programme de l'interne est plus court que celui de l'externe. Voici un ordre de travail ; chaque étape prépare la suivante.

| Étape | Chapitres | Objectif |
|:---|:---|:---|
| 1 | AG-26, puis AG-27 toute l'année, une heure par semaine | rédiger, et préparer l'oral dès le début |
| 2 | AG-01, AG-02, AG-10, AG-11, AG-14, AG-16 | le socle de l'écrit |
| 3 | AG-08, AG-05, AG-06, AG-03 | formes quadratiques, arithmétique, polynômes, groupes |
| 4 | AG-12, puis en partie AG-13, AG-15, AG-17, AG-19 | topologie, calcul différentiel, intégrales, séries de Fourier |
| 5 | AG-20, AG-21, AG-22 | probabilités, statistiques, méthodes numériques |
| 6 | AG-04, AG-09 | géométrie |

:::attention À laisser de côté à l'interne
AG-07, AG-18, AG-23, AG-24 et AG-25 sont réservés à l'externe. Dans les autres chapitres, passer les parties, développements et questions qui portent la mention « externe » : théorie générale de la mesure, sous-variétés, théorème d'Ascoli, transformation de Fourier.
:::

**Les programmes du lycée.** Ils font partie du programme de l'interne, et leur maîtrise complète est attendue : géométrie dans l'espace, statistiques, algorithmes en Python, dénombrement. Les chapitres de Terminale cités au début de cette page signalent les thèmes que l'on croit connaître et que l'on révise trop tard.

:::methode Si le temps manque
En comptant quelques heures par semaine à côté d'un poste, l'ensemble demande bien plus de quelques mois. S'il reste peu de temps avant l'écrit, faire les étapes 1 et 2, puis composer sur des sujets complets : chaque sujet indique quel chapitre ouvrir ensuite.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Rédiger l\'application d\'un théorème',
        example: r`Montrer que $F : x \mapsto \displaystyle\int_0^{+\infty} e^{-t}\cos(xt)\,\mathrm{d}t$ est continue sur $\mathbb{R}$.`,
        steps: [
          r`**1. Poser le cadre.** Soit $f : \mathbb{R} \times \mathbb{R}_+ \to \mathbb{R}$, $f(x, t) = e^{-t}\cos(xt)$.`,
          r`**2. Vérifier chaque hypothèse.** Pour tout $t \geq 0$, $x \mapsto f(x, t)$ est continue sur $\mathbb{R}$. Pour tout $x \in \mathbb{R}$, $t \mapsto f(x, t)$ est continue sur $\mathbb{R}_+$.`,
          r`**3. Dominer, sans dépendance en $x$.** Pour tous $x \in \mathbb{R}$ et $t \geq 0$, $|f(x, t)| \leq e^{-t}$, et $t \mapsto e^{-t}$ est intégrable sur $\mathbb{R}_+$.`,
          r`**4. Citer et conclure.** D'après le théorème de continuité des intégrales à paramètre, $F$ est définie et continue sur $\mathbb{R}$.`,
          r`Quatre lignes suffisent, et rien ne manque. Écrire « par domination, $F$ est continue » ne montre pas au correcteur que l'on sait dominer.`
        ]
      },
      {
        title: 'Méthode : Relire une preuve pour y trouver une faille',
        example: r`« Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable, avec $f(x) \to 0$ en $+\infty$. Alors $f'(x) \to 0$ : on dérive la limite. »`,
        steps: [
          r`**1. Chercher le mot qui cache un calcul.** « On dérive la limite » n'est un théorème nulle part : une limite en $+\infty$ ne se dérive pas.`,
          r`**2. Chercher un contre-exemple qui oscille.** $f(x) = \dfrac{\sin(x^2)}{x}$ pour $x \geq 1$ tend vers $0$, et $f'(x) = 2\cos(x^2) - \dfrac{\sin(x^2)}{x^2}$ n'a pas de limite.`,
          r`**3. Trouver ce qu'il aurait fallu supposer.** Si $f'$ admet une limite $\ell$ en $+\infty$, alors $\ell = 0$ : par le théorème des accroissements finis, $f(n+1) - f(n) = f'(c_n)$ avec $c_n \in \;]n ; n+1[$, et le membre de gauche tend vers $0$.`,
          r`**4. Garder la leçon.** L'énoncé juste ajoute une hypothèse ; c'est elle que l'on écrit dans son cahier d'erreurs.`
        ]
      },
      {
        title: 'Méthode : Traiter une question que l\'on ne sait pas finir',
        example: r`Une question demande de montrer que $u$ est diagonalisable ; on sait seulement montrer que $u^3 = u$.`,
        steps: [
          r`**1. Écrire ce qui est démontré**, proprement : « On a $u^3 = u$, donc $X^3 - X$ annule $u$. »`,
          r`**2. Chercher le critère le plus proche.** Un polynôme annulateur est donné : on factorise. $X^3 - X = X(X-1)(X+1)$ est scindé à racines simples sur $\mathbb{R}$. La question est finie.`,
          r`**3. Sinon, dire où l'on s'arrête** : « Il resterait à montrer que… ». Une piste honnête vaut mieux qu'une conclusion forcée, qui jette un doute sur toute la copie.`,
          r`**4. Admettre explicitement** le résultat si l'énoncé le donne, puis continuer.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Pour réfuter « pour tout $n \geq 1$, toute matrice inversible de $\mathcal{M}_n(\mathbb{R})$ est diagonalisable », il suffit d'exhiber une matrice.`, v: true, a: r`L'affirmation est universelle : un contre-exemple suffit. $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, a $1$ pour seule valeur propre et n'est pas $I_2$ : elle n'est pas diagonalisable.` },
      { q: r`La négation de « $f$ est croissante sur $\mathbb{R}$ » est « $f$ est décroissante sur $\mathbb{R}$ ».`, v: false, a: r`La négation est : il existe $x < y$ tels que $f(x) > f(y)$. La fonction $\sin$ n'est ni croissante ni décroissante sur $\mathbb{R}$.` },
      { q: r`Si $u_n \sim v_n$, alors $e^{u_n} \sim e^{v_n}$.`, v: false, a: r`$u_n = n + 1$ et $v_n = n$ sont équivalentes, mais $\frac{e^{u_n}}{e^{v_n}} = e$. Il faut et il suffit que $u_n - v_n \to 0$.` },
      { q: r`Pour montrer que $F$ est un sous-espace vectoriel, il suffit de montrer que $\lambda x + \mu y \in F$ pour tous $x, y \in F$ et tous scalaires $\lambda, \mu$.`, v: false, a: r`Il faut aussi qu'il soit **non vide** : l'ensemble vide vérifie cette propriété. En pratique, on vérifie que $0 \in F$.` },
      { q: r`Si une question commence par « montrer que » et qu'on ne sait pas la traiter, on peut utiliser son résultat dans la suite en l'admettant.`, v: true, a: r`À condition de l'écrire clairement (« on admet le résultat de la question 3 »). C'est l'intérêt des énoncés qui donnent le résultat à démontrer.` },
      { q: r`Si $f$ est continue sur $[0 ; 1]$ et si $\int_0^1 f = 0$, alors $f$ est nulle.`, v: false, a: r`$f(x) = x - \frac{1}{2}$ donne un contre-exemple. Il manque l'hypothèse « $f$ de signe constant ». Alors, si $f(a) \neq 0$, la continuité donne un intervalle de longueur non nulle où $|f| \geq \frac{|f(a)|}{2}$, et l'intégrale n'est pas nulle.` },
      { q: r`Dans un raisonnement par analyse et synthèse, l'analyse suffit à prouver l'existence.`, v: false, a: r`L'analyse montre que, **si** une solution existe, elle a telle forme : c'est l'unicité. La synthèse vérifie que l'objet trouvé convient : c'est l'existence.` }
    ],
    traps: [
      r`Confondre les symboles $\in$ et $\subset$, un vecteur et une droite, une fonction $f$ et sa valeur $f(x)$.`,
      r`Recopier l'énoncé : il ne rapporte rien et le correcteur cherche où commence la réponse.`,
      r`Citer un théorème par son seul nom, sans écrire les hypothèses vérifiées.`,
      r`Démontrer le cas facile et écrire « de même » pour un cas qui n'est pas le même.`,
      r`Rendre une copie peu lisible : encre claire, questions non numérotées, conclusions noyées dans le texte.`
    ],
    juryQuestions: [
      { q: r`Faut-il rédiger les questions de cours en détail ?`, a: r`Oui. Une démonstration demandée est attendue complète, même courte. En revanche, un résultat du programme que l'énoncé ne demande pas de démontrer se cite sans preuve.` },
      { q: r`Peut-on utiliser un résultat hors programme ?`, a: r`Il vaut mieux l'éviter. Si on l'emploie, on l'énonce précisément et on le démontre. Un résultat qui répondrait à lui seul à la question posée ne sera pas accepté sans preuve.` },
      { q: r`Comment savoir si une réponse est assez justifiée ?`, a: r`Se demander quelle hypothèse un lecteur sceptique contesterait. Si la réponse à cette objection n'est pas écrite, il faut l'ajouter. Si toute la phrase suivante la répète, il faut couper.` },
      { q: r`Que faire si l'on trouve une erreur dans une question déjà rédigée ?`, a: r`Barrer proprement et réécrire, ou ajouter une note qui renvoie à la correction. Une erreur corrigée ne coûte rien ; deux réponses contradictoires laissées sur la copie coûtent la question.` }
    ],
    recap: [
      r`Quatre temps par réponse : les objets, le résultat, les hypothèses vérifiées, la conclusion.`,
      r`« $\forall x\ \exists y$ » et « $\exists y\ \forall x$ » ne disent pas la même chose.`,
      r`Négation de « $P \Rightarrow Q$ » : « $P$ et non $Q$ ». Analyse sans synthèse : unicité seulement.`,
      r`Équivalents et séries : seulement si les termes gardent un signe constant.`,
      r`Convergence dominée : une fonction dominante intégrable, indépendante de $n$.`,
      r`Vrai ou faux : annoncer la réponse, puis un contre-exemple vérifié ou une preuve générale.`,
      r`Une question résiste un quart d'heure : l'admettre en le disant, et avancer.`,
      r`Garder une demi-heure pour relire, et un cahier d'erreurs toute l'année.`
    ],
    flashcards: [
      { q: r`Négation de « pour tout $\varepsilon > 0$, il existe $N$ tel que, pour tout $n \geq N$, $|u_n - \ell| \leq \varepsilon$ » ?`, a: r`Il existe $\varepsilon > 0$ tel que, pour tout $N$, il existe $n \geq N$ avec $|u_n - \ell| > \varepsilon$.` },
      { q: r`Hypothèse de signe dans la comparaison de deux séries par équivalents ?`, a: r`Les termes gardent un signe constant à partir d'un certain rang.` },
      { q: r`Que doit vérifier la fonction dominante du théorème de convergence dominée ?`, a: r`Être intégrable et majorer $|f_n|$ pour tout $n$, **sans dépendre de $n$**.` },
      { q: r`Un contre-exemple à « fermé et borné entraîne compact » ?`, a: r`La boule unité fermée de tout espace normé de dimension infinie (théorème de Riesz, au programme de l'externe).` },
      { q: r`Une fonction dérivable de dérivée non continue ?`, a: r`$f(x) = x^2\sin\frac{1}{x}$ pour $x \neq 0$ et $f(0) = 0$.` },
      { q: r`Une suite telle que $u_{n+1} - u_n \to 0$ et qui diverge ?`, a: r`$u_n = \ln n$, ou les sommes partielles de la série harmonique.` },
      { q: r`Réciproque du théorème de Lagrange ?`, a: r`Fausse : le groupe alterné $\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.` },
      { q: r`Quand peut-on écrire $F \oplus G = E$ à partir de $F \cap G = \{0\}$ ?`, a: r`Quand, de plus, $\dim F + \dim G = \dim E$ (dimension finie), ou quand $F + G = E$.` }
    ]
  };

  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  });
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });
  const LOG = 'Maîtriser la logique et les quantificateurs', HYP = 'Repérer une hypothèse manquante', CEX = 'Choisir un contre-exemple', TST = 'Tester une affirmation sur un cas précis';

  const EXERCISES = [
    // ----- Palier 1 -----
    Q(1, 1, 'Nier la continuité uniforme', LOG,
      r`Soit $f : \mathbb{R} \to \mathbb{R}$. Quelle phrase traduit « $f$ n'est pas uniformément continue » ?`,
      [r`$\exists \varepsilon > 0,\ \forall \eta > 0,\ \exists (x, y) \in \mathbb{R}^2,\ |x - y| \leq \eta$ et $|f(x) - f(y)| > \varepsilon$`, r`$\exists \varepsilon > 0,\ \forall \eta > 0,\ \exists (x, y) \in \mathbb{R}^2,\ |x - y| \leq \eta \Rightarrow |f(x) - f(y)| > \varepsilon$`, r`$\forall \varepsilon > 0,\ \exists \eta > 0,\ \exists (x, y) \in \mathbb{R}^2,\ |x - y| \leq \eta$ et $|f(x) - f(y)| > \varepsilon$`, r`$\exists \varepsilon > 0,\ \exists \eta > 0,\ \forall (x, y) \in \mathbb{R}^2,\ |x - y| > \eta$ et $|f(x) - f(y)| > \varepsilon$`], 0,
      r`Écrivez d'abord la définition, puis échangez chaque quantificateur.`,
      r`La négation de « $P \Rightarrow Q$ » est « $P$ et non $Q$ ».`,
      r`Définition : $\forall \varepsilon > 0,\ \exists \eta > 0,\ \forall (x, y),\ |x-y| \leq \eta \Rightarrow |f(x) - f(y)| \leq \varepsilon$. On échange les quantificateurs et l'implication devient « et non ». La phrase avec « $\Rightarrow$ » est toujours vraie dès que l'on choisit $x$ et $y$ assez éloignés : elle ne dit rien.`),
    Q(2, 1, 'Appartenance ou inclusion', LOG,
      r`Soit $E$ un espace vectoriel, $x \in E$ non nul et $D = \operatorname{Vect}(x)$. Quelle écriture est correcte ?`,
      [r`$\{x\} \subset D$ et $D \subset E$`, r`$x \subset D$ et $D \subset E$`, r`$\{x\} \in D$ et $D \in E$`, r`$x \in D$ et $D \in E$`], 0,
      r`Demandez-vous, pour chaque symbole, si l'objet est un élément ou une partie.`,
      r`$x$ est un vecteur, $\{x\}$ et $D$ sont des parties de $E$.`,
      r`$x$ est un élément de $D$ : on écrit $x \in D$, ou $\{x\} \subset D$. $D$ est une partie de $E$ : on écrit $D \subset E$.`),
    Q(3, 1, 'Limite nulle et monotonie', CEX,
      r`Une copie affirme : « Une suite strictement positive qui tend vers $0$ est décroissante à partir d'un certain rang. » Quelle suite, définie pour $n \geq 1$, réfute cette affirmation ?`,
      [r`$u_n = \dfrac{2 + (-1)^n}{n}$`, r`$u_n = \dfrac{(-1)^n}{n}$`, r`$u_n = \dfrac{1}{n^2}$`, r`$u_n = 2 + \dfrac{(-1)^n}{n}$`], 0,
      r`Le contre-exemple doit vérifier **toutes** les hypothèses.`,
      r`Éliminez les suites qui prennent des valeurs négatives et celles qui ne tendent pas vers $0$.`,
      r`$u_n = \frac{2 + (-1)^n}{n}$ est strictement positive, majorée par $\frac{3}{n}$, donc tend vers $0$. Pour $n$ impair, $u_n = \frac{1}{n}$ et $u_{n+1} = \frac{3}{n+1} > \frac{1}{n}$ : elle n'est décroissante à partir d'aucun rang. Les autres suites ne vérifient pas une hypothèse, ou bien sont décroissantes.`),
    Q(4, 1, 'Hypothèses d\'une intégration par parties', HYP,
      r`Quelle hypothèse suffit pour écrire $\displaystyle\int_a^b u'(t)v(t)\,\mathrm{d}t = \big[u(t)v(t)\big]_a^b - \int_a^b u(t)v'(t)\,\mathrm{d}t$ dans le cadre de l'intégrale des fonctions continues ?`,
      [r`$u$ et $v$ sont de classe $\mathcal{C}^1$ sur $[a ; b]$`, r`$u$ et $v$ sont continues sur $[a ; b]$`, r`$u$ et $v$ sont dérivables sur $]a ; b[$`, r`$u$ est de classe $\mathcal{C}^1$ et $v$ est continue sur $[a ; b]$`], 0,
      r`Quelles fonctions figurent sous les intégrales ?`,
      r`Il faut pouvoir intégrer $u'v$ et $uv'$, donc disposer de dérivées continues.`,
      r`La formule vient de l'intégration de $(uv)' = u'v + uv'$. Il faut que $uv$ soit de classe $\mathcal{C}^1$ sur le segment, ce qu'assurent $u, v \in \mathcal{C}^1([a ; b])$. La seule dérivabilité ne garantit pas que $u'$ soit intégrable.`),
    Q(5, 1, 'Écrire une contraposée', LOG,
      r`Soit $f$ une fonction continue sur un intervalle $I$. Quelle est la contraposée de « Si $f$ est injective, alors $f$ est strictement monotone » ?`,
      [r`Si $f$ n'est pas strictement monotone, alors $f$ n'est pas injective.`, r`Si $f$ n'est pas injective, alors $f$ n'est pas strictement monotone.`, r`Si $f$ est strictement monotone, alors $f$ est injective.`, r`$f$ est injective et $f$ n'est pas strictement monotone.`], 0,
      r`Ne confondez pas contraposée, réciproque et négation.`,
      r`La contraposée de « $P \Rightarrow Q$ » est « non $Q \Rightarrow$ non $P$ ».`,
      r`On échange et on nie les deux propositions : « non strictement monotone » entraîne « non injective ». La réciproque est « strictement monotone entraîne injective » ; la négation est « injective et non strictement monotone ».`),
    X(6, 1, 'Initialiser une récurrence', LOG,
      r`On démontre que, pour tout entier $n \geq 0$, $P(n)$ entraîne $P(n + 3)$. Combien de cas initiaux, au minimum, faut-il vérifier pour conclure que $P(n)$ est vraie pour tout $n \geq 0$ ?`, '3',
      r`À partir de $P(0)$ seule, quels entiers atteint-on ?`,
      r`Raisonnez selon le reste de $n$ dans la division euclidienne par le pas de la récurrence.`,
      r`À partir de $P(0)$, on n'obtient que les multiples de $3$. Il faut un cas initial par reste modulo $3$ : $P(0)$, $P(1)$ et $P(2)$, soit **3** cas.`),
    // ----- Palier 2 -----
    Q(7, 2, 'Une différence d\'équivalents', HYP,
      r`Une copie écrit : « $\sqrt{n+1} \sim \sqrt{n}$ (1), donc $\sqrt{n+1} - \sqrt{n} \sim 0$ (2), donc la série de terme général $\sqrt{n+1} - \sqrt{n}$ converge (3). » Quel jugement est exact ?`,
      [r`(1) est juste, (2) est une faute, et (3) est fausse`, r`(1) est fausse, donc (2) et (3) aussi`, r`(1) et (2) sont justes, mais (3) ne s'en déduit pas`, r`(1) et (2) sont justes, et (3) est juste`], 0,
      r`Quelles opérations sont permises sur les équivalents ?`,
      r`Multipliez $\sqrt{n+1} - \sqrt{n}$ par la quantité conjuguée.`,
      r`(1) est vraie : le quotient tend vers $1$. On ne soustrait pas des équivalents, et « $\sim 0$ » voudrait dire « nulle à partir d'un certain rang » : (2) est une faute. En réalité, $\sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}} \sim \frac{1}{2\sqrt{n}}$ : la série, télescopique, diverge.`),
    Q(8, 2, 'Valeur propre d\'une isométrie', HYP,
      r`« Soit $u$ une isométrie d'un espace euclidien $E$ et $\lambda$ une valeur propre. Il existe $x$ tel que $u(x) = \lambda x$. Alors $\|x\| = \|u(x)\| = |\lambda|\,\|x\|$, donc $|\lambda| = 1$. » Que manque-t-il ?`,
      [r`Préciser que $x$ est non nul avant de simplifier par $\|x\|$`, r`Préciser que $u$ est diagonalisable`, r`Préciser que $E$ est de dimension finie paire`, r`Rien : la rédaction est complète`], 0,
      r`Quelle opération fait passer de l'avant-dernière égalité à la conclusion ?`,
      r`Relisez la définition d'un vecteur propre.`,
      r`La simplification exige $\|x\| \neq 0$. Avec $x = 0$, l'égalité $u(x) = \lambda x$ a lieu pour tout $\lambda$ et ne dit rien. Il faut écrire : « il existe $x \neq 0$ tel que $u(x) = \lambda x$ ».`),
    Q(9, 2, 'Une somme directe trop rapide', HYP,
      r`« Soit $F$ et $G$ deux sous-espaces de $E$, de dimension finie $n$. On a montré que $F \cap G = \{0\}$, donc $E = F \oplus G$. » Quel fait suffit à rendre la conclusion exacte ?`,
      [r`$\dim F + \dim G = n$`, r`$F$ et $G$ sont tous deux non nuls`, r`$F$ et $G$ sont orthogonaux`, r`$\dim F = \dim G$`], 0,
      r`Comparez avec deux droites distinctes de $\mathbb{R}^3$.`,
      r`Utilisez la formule de Grassmann pour calculer $\dim(F + G)$.`,
      r`$\dim(F + G) = \dim F + \dim G - 0$. L'égalité $F + G = E$ a lieu si et seulement si cette dimension vaut $n$. Deux droites distinctes et orthogonales de $\mathbb{R}^3$, de même dimension, sont en somme directe sans que cette somme soit l'espace entier.`),
    Q(10, 2, 'Fermé, borné, compact', HYP,
      r`« La boule unité fermée $B$ de $E$ est fermée et bornée, donc compacte ; la fonction continue $f$ y atteint donc son maximum. » Dans quel espace $E$ ce raisonnement est-il correct ?`,
      [r`$\mathcal{M}_n(\mathbb{R})$ muni de n'importe quelle norme`, r`$\mathcal{C}([0 ; 1], \mathbb{R})$ muni de la norme infinie`, r`$\ell^2(\mathbb{N})$ muni de sa norme hilbertienne`, r`$\mathbb{R}[X]$ muni du maximum des valeurs absolues des coefficients`], 0,
      r`Le passage de « fermée et bornée » à « compacte » demande une propriété de l'espace.`,
      r`Lequel de ces espaces est de dimension finie ?`,
      r`En dimension finie, les compacts sont les fermés bornés, quelle que soit la norme. Dans un espace normé de dimension infinie, la boule unité fermée n'est jamais compacte (théorème de Riesz, au programme de l'externe). Seul $\mathcal{M}_n(\mathbb{R})$ est de dimension finie, $n^2$.`),
    Q(11, 2, 'Limite simple et intégrale', CEX,
      r`Quelle suite de fonctions continues sur $[0 ; 1]$ converge simplement vers la fonction nulle, sans que $\displaystyle\int_0^1 f_n$ tende vers $0$ ?`,
      [r`$f_n(x) = n^2x^n(1 - x)$`, r`$f_n(x) = nx^n(1 - x)$`, r`$f_n(x) = \dfrac{\sin(nx)}{n}$`, r`$f_n(x) = x^n$`], 0,
      r`Contrôlez d'abord la limite en $x = 1$, puis calculez l'intégrale.`,
      r`$\displaystyle\int_0^1 x^n(1-x)\,\mathrm{d}x = \frac{1}{(n+1)(n+2)}$.`,
      r`Pour $x \in [0 ; 1[$, $n^2x^n \to 0$, et $f_n(1) = 0$ : la limite simple est nulle. Pourtant $\int_0^1 f_n = \frac{n^2}{(n+1)(n+2)} \to 1$. Avec le facteur $n$ au lieu de $n^2$, l'intégrale tend vers $0$. La suite $x^n$ ne tend pas vers $0$ en $x = 1$.`),
    X(12, 2, 'Ordre d\'un produit', TST,
      r`Une copie affirme : « Si $a$ est d'ordre $2$ et $b$ d'ordre $3$, alors $ab$ est d'ordre $6$. » Dans le groupe symétrique $\mathfrak{S}_3$, calculez l'ordre de $(1\ 2)(1\ 2\ 3)$.`, '2',
      r`Calculez l'image de $1$, $2$ et $3$ en appliquant d'abord le cycle de droite.`,
      r`La signature du produit vaut $-1$ : quels éléments de $\mathfrak{S}_3$ sont impairs ?`,
      r`On applique d'abord $(1\ 2\ 3)$ : $1 \mapsto 2 \mapsto 1$, $2 \mapsto 3 \mapsto 3$, $3 \mapsto 1 \mapsto 2$. Le produit est la transposition $(2\ 3)$, d'ordre **2**. L'affirmation demande que $a$ et $b$ commutent.`),
    // ----- Palier 3 -----
    Q(13, 3, 'Symétrique donc diagonalisable ?', HYP,
      r`« $A \in \mathcal{M}_n(\mathbb{C})$ est symétrique, donc diagonalisable d'après le théorème spectral. » Quelle matrice montre que le raisonnement est faux ?`,
      [r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$`], 0,
      r`Le contre-exemple doit être symétrique : éliminez les matrices qui ne le sont pas.`,
      r`Calculez le carré des matrices restantes.`,
      r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}^2 = 0$ : la matrice est symétrique, nilpotente et non nulle, donc non diagonalisable. $\begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$ a deux valeurs propres distinctes, $\pm i$. Les deux autres ne sont pas symétriques. Le théorème spectral concerne les matrices réelles symétriques ou complexes hermitiennes.`),
    Q(14, 3, 'Dérivée positive en un point', CEX,
      r`« $f$ est dérivable sur $\mathbb{R}$ et $f'(0) > 0$, donc $f$ est croissante au voisinage de $0$. » Quelle fonction, prolongée par $f(0) = 0$, réfute cette affirmation ?`,
      [r`$f(x) = \dfrac{x}{2} + x^2\sin\dfrac{1}{x}$`, r`$f(x) = x + x^3$`, r`$f(x) = x^2\sin\dfrac{1}{x}$`, r`$f(x) = \dfrac{x}{2} + |x|$`], 0,
      r`Le contre-exemple doit être dérivable en $0$, de dérivée strictement positive en ce point.`,
      r`Pour $x \neq 0$, regardez le signe de $f'(x)$ aux points $x_k = \frac{1}{2k\pi}$.`,
      r`Pour $f(x) = \frac{x}{2} + x^2\sin\frac{1}{x}$, $\frac{f(x)}{x} \to \frac{1}{2}$, donc $f'(0) = \frac{1}{2}$. Pour $x \neq 0$, $f'(x) = \frac{1}{2} + 2x\sin\frac{1}{x} - \cos\frac{1}{x}$, qui vaut $-\frac{1}{2}$ en $x_k = \frac{1}{2k\pi}$. Comme $x_k \to 0$, $f$ n'est croissante sur aucun voisinage de $0$. La conclusion serait vraie avec $f'$ continue en $0$.`),
    Q(15, 3, 'Des écarts qui tendent vers zéro', CEX,
      r`« $u_{n+1} - u_n \to 0$, donc $(u_n)$ est de Cauchy, donc elle converge. » Quelle suite réfute ce raisonnement ?`,
      [r`$u_n = \ln(n+1)$`, r`$u_n = (-1)^n$`, r`$u_n = \dfrac{(-1)^n}{n+1}$`, r`$u_n = n$`], 0,
      r`Le contre-exemple vérifie l'hypothèse et diverge.`,
      r`Être de Cauchy concerne $u_p - u_q$ pour **tous** les indices $p$ et $q$ assez grands, et non deux termes consécutifs.`,
      r`$\ln(n+2) - \ln(n+1) = \ln\left(1 + \frac{1}{n+1}\right) \to 0$, mais $\ln(n+1) \to +\infty$. Pour $(-1)^n$ et $n$, les écarts ne tendent pas vers $0$ ; $\frac{(-1)^n}{n+1}$ converge.`),
    Q(16, 3, 'Indépendance deux à deux', HYP,
      r`$X$, $Y$ et $Z$ sont des variables aléatoires bornées, indépendantes **deux à deux**. Quelle égalité est toujours justifiée ?`,
      [r`$\mathbb{V}(X + Y + Z) = \mathbb{V}(X) + \mathbb{V}(Y) + \mathbb{V}(Z)$`, r`$\mathbb{E}(XYZ) = \mathbb{E}(X)\mathbb{E}(Y)\mathbb{E}(Z)$`, r`$\mathbb{P}(X = Y = Z = 1) = \mathbb{P}(X = 1)\mathbb{P}(Y = 1)\mathbb{P}(Z = 1)$`, r`$\mathbb{V}(XY + Z) = \mathbb{V}(XY) + \mathbb{V}(Z)$`], 0,
      r`Laquelle de ces égalités ne fait intervenir les variables que par paires ?`,
      r`Testez avec $X$ et $Y$ indépendantes, uniformes sur $\{-1 ; 1\}$, et $Z = XY$.`,
      r`La variance d'une somme ne fait intervenir que les covariances deux à deux, nulles ici. Avec $X, Y$ indépendantes, uniformes sur $\{-1 ; 1\}$, et $Z = XY$, les variables sont indépendantes deux à deux, mais $\mathbb{E}(XYZ) = 1 \neq 0$, $\mathbb{P}(X = Y = Z = 1) = \frac{1}{4} \neq \frac{1}{8}$, et $\mathbb{V}(XY + Z) = \mathbb{V}(2Z) = 4 \neq 2$.`),
    Q(17, 3, 'Un quotient qui n\'est pas un corps', HYP,
      r`« $X^2 + 1$ est irréductible dans $\mathbb{Z}[X]$, donc $\mathbb{Z}[X]/(X^2+1)$ est un corps. » Où est la faute ?`,
      [r`L'implication demande un anneau principal, ce que $\mathbb{Z}[X]$ n'est pas`, r`$X^2 + 1$ n'est pas irréductible dans $\mathbb{Z}[X]$`, r`$(X^2 + 1)$ n'est pas un idéal de $\mathbb{Z}[X]$`, r`Il n'y a pas de faute : ce quotient est un corps`], 0,
      r`À quel anneau connu ce quotient est-il isomorphe ?`,
      r`Dans quels anneaux un élément irréductible engendre-t-il un idéal maximal ?`,
      r`Le quotient est isomorphe à $\mathbb{Z}[i]$, qui est intègre mais n'est pas un corps : $2$ n'y est pas inversible. L'idéal $(X^2+1)$ est premier, non maximal : il est strictement contenu dans $(2, X^2+1) \neq \mathbb{Z}[X]$. Dans un anneau principal, comme $\mathbb{Q}[X]$, l'implication est vraie.`),
    X(18, 3, 'Compter les morphismes', TST,
      r`Une copie affirme : « Un morphisme de groupes de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/4\mathbb{Z}$ est déterminé par l'image de $\bar 1$, donc il y en a $4$. » Combien y en a-t-il réellement ?`, '2',
      r`L'image de $\bar 1$ peut-elle être n'importe quel élément ?`,
      r`Si $f(\bar 1) = a$, alors $6a = 0$ dans $\mathbb{Z}/4\mathbb{Z}$.`,
      r`$f(\bar 1) = a$ doit vérifier $6a = 0$ dans $\mathbb{Z}/4\mathbb{Z}$, c'est-à-dire $2a = 0$ : $a \in \{\bar 0, \bar 2\}$. Réciproquement, ces deux valeurs définissent un morphisme. Il y en a **2** : la copie a montré l'unicité et oublié l'existence.`),
    // ----- Palier 4 -----
    Q(19, 4, 'Un maximum atteint sur la droite réelle', HYP,
      r`« Soit $f : \mathbb{R} \to \mathbb{R}_+$ continue, de limite nulle en $\pm\infty$. Fixons $x_0$. Il existe $A > |x_0|$ tel que $f(x) \leq f(x_0)$ dès que $|x| > A$. Sur le segment $[-A ; A]$, $f$ atteint un maximum, qui est donc le maximum sur $\mathbb{R}$. » Quelle précision rend la preuve complète ?`,
      [r`Choisir $x_0$ avec $f(x_0) > 0$, et traiter à part le cas où $f$ est nulle`, r`Supposer de plus que $f$ est uniformément continue`, r`Supposer de plus que $f$ est dérivable`, r`Remplacer « maximum » par « borne supérieure » dans la conclusion`], 0,
      r`Quelle définition donne l'existence de $A$ ? Avec quel $\varepsilon$ ?`,
      r`La définition de la limite s'applique avec $\varepsilon > 0$ strictement.`,
      r`L'existence de $A$ vient de la définition de la limite avec $\varepsilon = f(x_0)$, qui doit être **strictement** positif. Si $f$ n'est pas nulle, un tel $x_0$ existe. Si $f$ est nulle, son maximum est $0$. Le reste de la preuve est correct.`),
    Q(20, 4, 'Une domination qui n\'en est pas une', HYP,
      r`« Pour tout $n$, $|f_n| \leq g_n$ avec $g_n$ intégrable sur $\mathbb{R}$, et $f_n \to 0$ simplement, donc $\displaystyle\int_{\mathbb{R}} f_n \to 0$ par convergence dominée. » Quelle suite montre la faille ?`,
      [r`$f_n = \mathbf{1}_{[n ; n+1]}$`, r`$f_n(x) = \dfrac{e^{-x^2}}{n+1}$`, r`$f_n = \mathbf{1}_{[0 ; 1/(n+1)]}$`, r`$f_n(x) = e^{-(n+1)|x|}$`], 0,
      r`Le théorème demande une seule fonction dominante, valable pour tous les indices.`,
      r`Cherchez une suite dont la masse s'échappe à l'infini.`,
      r`$f_n = \mathbf{1}_{[n ; n+1]}$ tend simplement vers $0$ et $|f_n| \leq g_n = f_n$, intégrable, mais $\int f_n = 1$ pour tout $n$. Une fonction qui domine toutes les $f_n$ serait au moins égale à $1$ sur $[0 ; +\infty[$ : elle ne serait pas intégrable. Pour les trois autres suites, l'intégrale tend bien vers $0$.`),
    Q(21, 4, 'Tout vecteur est propre', HYP,
      r`« L'endomorphisme $u$ laisse stable toute droite de $E$ : pour tout $x \in E$, il existe $\lambda_x$ tel que $u(x) = \lambda_x x$. Donc $u$ est une homothétie. » Quelle étape faut-il ajouter ?`,
      [r`Montrer que $\lambda_x$ ne dépend pas du vecteur non nul $x$`, r`Montrer que $u$ est injectif`, r`Montrer que $u$ est diagonalisable`, r`Montrer que $\lambda_x$ n'est jamais nul`], 0,
      r`Écrivez la définition d'une homothétie avec des quantificateurs.`,
      r`Comparez « pour tout $x$, il existe $\lambda$ » et « il existe $\lambda$ tel que, pour tout $x$ ».`,
      r`Il faut passer de $\forall x\ \exists \lambda$ à $\exists \lambda\ \forall x$. Si $(x, y)$ est libre, $\lambda_{x+y}(x + y) = \lambda_x x + \lambda_y y$ donne $\lambda_x = \lambda_{x+y} = \lambda_y$ ; si $y = ax$ avec $a \neq 0$, l'égalité est immédiate. Que $u$ soit diagonalisable se déduit déjà de l'hypothèse et ne suffit pas.`),
    Q(22, 4, 'Dérivées partielles et différentiabilité', CEX,
      r`« $f$ admet des dérivées partielles en $(0, 0)$, donc $f$ est différentiable en $(0, 0)$. » Quelle fonction, prolongée par $f(0, 0) = 0$, réfute cette affirmation ?`,
      [r`$f(x, y) = \dfrac{xy}{x^2 + y^2}$`, r`$f(x, y) = \dfrac{x^2y^2}{x^2 + y^2}$`, r`$f(x, y) = |x| + |y|$`, r`$f(x, y) = (x^2 + y^2)\sin\dfrac{1}{x^2+y^2}$`], 0,
      r`Une fonction différentiable en un point y est continue.`,
      r`Comparez les valeurs de $f$ sur les axes et sur la droite $y = x$.`,
      r`$\frac{xy}{x^2+y^2}$ est nulle sur les axes : ses dérivées partielles en $(0,0)$ existent et sont nulles. Elle vaut $\frac{1}{2}$ sur la droite $y = x$ privée de l'origine : elle n'est pas continue en $(0, 0)$, donc pas différentiable. $|x| + |y|$ n'a pas de dérivée partielle en $(0,0)$ ; les deux autres sont majorées en valeur absolue par $x^2 + y^2$, donc différentiables en $(0,0)$.`),
    Q(23, 4, 'Séries à termes équivalents', CEX,
      r`« $u_n \sim v_n$ et $\sum u_n$ converge, donc $\sum v_n$ converge. » Quel couple réfute ce raisonnement (pour $n \geq 2$) ?`,
      [r`$u_n = \dfrac{(-1)^n}{\sqrt{n}}$ et $v_n = \dfrac{(-1)^n}{\sqrt{n}} + \dfrac{1}{n}$`, r`$u_n = \dfrac{(-1)^n}{n}$ et $v_n = \dfrac{(-1)^n}{n} + \dfrac{1}{n^2}$`, r`$u_n = \dfrac{1}{n^2}$ et $v_n = \dfrac{1}{n^2} + \dfrac{1}{n^3}$`, r`$u_n = \dfrac{(-1)^n}{n}$ et $v_n = \dfrac{(-1)^n}{n} + \dfrac{1}{n}$`], 0,
      r`Vérifiez d'abord l'équivalence dans chaque couple.`,
      r`Ajoutez à une série alternée convergente le terme d'une série divergente, négligeable devant elle.`,
      r`Pour $u_n = \frac{(-1)^n}{\sqrt n}$ et $v_n = u_n + \frac1n$, $\frac{v_n}{u_n} = 1 + \frac{(-1)^n}{\sqrt n} \to 1$. La série $\sum \frac{(-1)^n}{\sqrt n}$ converge (série alternée) et $\sum \frac{1}{n}$ diverge, donc $\sum v_n$ diverge. Pour $u_n = \frac{(-1)^n}{n}$ et $v_n = u_n + \frac1n$, $\frac{v_n}{u_n} = 1 + (-1)^n$ ne tend pas vers $1$. Pour les deux autres couples, les deux séries convergent. L'énoncé juste demande un signe constant.`),
    X(24, 4, 'Réciproque du théorème de Lagrange', TST,
      r`« L'ordre d'un sous-groupe divise l'ordre du groupe, donc $\mathfrak{A}_4$, d'ordre $12$, a un sous-groupe d'ordre $d$ pour chaque diviseur $d$ de $12$. » Parmi les $6$ diviseurs positifs de $12$, combien sont réellement l'ordre d'un sous-groupe de $\mathfrak{A}_4$ ?`, '5',
      r`Un sous-groupe d'indice $2$ est distingué et contient tous les carrés.`,
      r`Tout $3$-cycle est un carré ; combien $\mathfrak{A}_4$ contient-il de $3$-cycles ?`,
      r`Un sous-groupe d'ordre $6$ serait d'indice $2$, donc contiendrait tous les carrés. Or tout $3$-cycle $c$ vérifie $c = (c^2)^2$, et il y en a $8 > 6$ : impossible. Les ordres $1$, $2$ (double transposition), $3$ ($3$-cycle), $4$ (doubles transpositions et identité) et $12$ sont atteints : **5** diviseurs.`)
  ];

  const DS = [
    {
      id: 'agreg-26-ds-01', title: 'Vrai ou faux justifié : tout le programme', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, puis le démontrer.

1. Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable. Si $f'$ est bornée, alors $f$ est uniformément continue.
2. Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable. Si $f$ est uniformément continue, alors $f'$ est bornée.
3. Si $\sum u_n$ converge absolument, alors $\sum u_n^2$ converge ($u_n$ réels).
4. Tout groupe dont tous les éléments $x$ vérifient $x^2 = e$ est abélien.
5. Si $A$ et $B$ sont deux événements incompatibles de probabilités non nulles, alors ils sont indépendants.
6. Si $A, B \in \mathcal{M}_n(\mathbb{R})$ vérifient $AB = 0$, alors $BA = 0$.`,
      solution: r`**1. Vrai.** Soit $M \geq 0$ tel que $|f'| \leq M$. L'inégalité des accroissements finis donne $|f(x) - f(y)| \leq M|x - y|$ pour tous $x, y$ : $f$ est lipschitzienne, donc uniformément continue.

**2. Faux.** Soit $f(x) = \dfrac{\sin(x^4)}{1 + x^2}$. Elle est continue et tend vers $0$ en $\pm\infty$, donc uniformément continue sur $\mathbb{R}$ (théorème de Heine sur un segment, et petitesse de $f$ en dehors). Sa dérivée $f'(x) = \dfrac{4x^3\cos(x^4)}{1+x^2} - \dfrac{2x\sin(x^4)}{(1+x^2)^2}$ n'est pas bornée : en $x_k = (2k\pi)^{1/4}$, elle vaut $\dfrac{4x_k^3}{1 + x_k^2} \to +\infty$.

**3. Vrai.** Comme $\sum |u_n|$ converge, $u_n \to 0$, donc $|u_n| \leq 1$ à partir d'un certain rang, et alors $0 \leq u_n^2 \leq |u_n|$. On conclut par comparaison de séries à termes positifs.

**4. Vrai.** Pour tous $x, y$, on a $x = x^{-1}$, $y = y^{-1}$ et $(xy)^{-1} = xy$. Donc $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$.

**5. Faux.** $\mathbb{P}(A \cap B) = 0$, alors que $\mathbb{P}(A)\mathbb{P}(B) > 0$. Deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants.

**6. Faux.** Avec $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, on obtient $AB = 0$ et $BA = B \neq 0$. Pour $n \geq 2$, on complète par des zéros. (Pour $n = 1$, l'affirmation est vraie.)`
    },
    {
      id: 'agreg-26-ds-02', title: 'Intégrales de Wallis, formule de Stirling, intégrale de Gauss', difficulty: 3, points: 8,
      statement: r`Pour $n \in \mathbb{N}$, on pose $W_n = \displaystyle\int_0^{\pi/2} \cos^n t \,\mathrm{d}t$.

1. Montrer que $(W_n)$ est décroissante et strictement positive.
2. Montrer que $(n+2)W_{n+2} = (n+1)W_n$ pour tout $n$, puis que $(n+1)W_{n+1}W_n = \dfrac{\pi}{2}$.
3. En déduire que $W_{n+1} \sim W_n$, puis que $W_n \sim \sqrt{\dfrac{\pi}{2n}}$.
4. Montrer que $W_{2n} = \dfrac{(2n)!}{2^{2n}(n!)^2}\cdot\dfrac{\pi}{2}$.
5. On pose $v_n = \ln\left(\dfrac{n!\,e^n}{n^n\sqrt{n}}\right)$ pour $n \geq 1$. Montrer que $\sum (v_{n+1} - v_n)$ converge. En déduire qu'il existe $C > 0$ tel que $n! \sim C\,n^n e^{-n}\sqrt{n}$.
6. Déterminer $C$ à l'aide des questions 3 et 4.
7. Montrer que, pour tout $n \geq 1$, $\displaystyle\int_0^{\sqrt n}\left(1 - \frac{x^2}{n}\right)^n \mathrm{d}x = \sqrt{n}\,W_{2n+1}$, et en déduire la valeur de $\displaystyle\int_0^{+\infty} e^{-x^2}\,\mathrm{d}x$.`,
      solution: r`**1.** Pour $t \in \left[0 ; \frac{\pi}{2}\right]$, $0 \leq \cos t \leq 1$, donc $\cos^{n+1} t \leq \cos^n t$ et $W_{n+1} \leq W_n$. La fonction $\cos^n$ est continue, positive et non nulle (elle vaut $1$ en $0$) : son intégrale est strictement positive.

**2.** Les fonctions $u = \sin$ et $v = \cos^{n+1}$ sont de classe $\mathcal{C}^1$. Une intégration par parties donne
$$W_{n+2} = \int_0^{\pi/2} \cos t\,\cos^{n+1} t\,\mathrm{d}t = \big[\sin t\cos^{n+1}t\big]_0^{\pi/2} + (n+1)\int_0^{\pi/2}\sin^2 t\,\cos^n t\,\mathrm{d}t.$$
Le crochet est nul car $n + 1 \geq 1$. Avec $\sin^2 = 1 - \cos^2$, on obtient $W_{n+2} = (n+1)(W_n - W_{n+2})$, d'où la relation.
Posons $a_n = (n+1)W_{n+1}W_n$. Alors $a_{n+1} = (n+2)W_{n+2}W_{n+1} = (n+1)W_nW_{n+1} = a_n$ : la suite est constante, égale à $a_0 = W_1W_0 = 1 \cdot \frac{\pi}{2}$.

**3.** Par décroissance, $W_{n+2} \leq W_{n+1} \leq W_n$. En divisant par $W_n > 0$ : $\frac{n+1}{n+2} \leq \frac{W_{n+1}}{W_n} \leq 1$, donc $W_{n+1} \sim W_n$. Alors $\frac{\pi}{2} = (n+1)W_{n+1}W_n \sim nW_n^2$, donc $W_n^2 \sim \frac{\pi}{2n}$, et, comme $W_n > 0$, $W_n \sim \sqrt{\frac{\pi}{2n}}$.

**4.** Par récurrence. $W_0 = \frac{\pi}{2}$. Si la formule est vraie au rang $n$,
$$W_{2n+2} = \frac{2n+1}{2n+2}W_{2n} = \frac{(2n+1)(2n+2)}{(2n+2)^2}\cdot\frac{(2n)!}{2^{2n}(n!)^2}\cdot\frac{\pi}{2} = \frac{(2n+2)!}{2^{2n+2}((n+1)!)^2}\cdot\frac{\pi}{2}.$$

**5.** On calcule $v_{n+1} - v_n = \ln(n+1) + 1 - (n+1)\ln(n+1) + n\ln n - \frac{1}{2}\ln\frac{n+1}{n} = 1 - \left(n + \frac{1}{2}\right)\ln\left(1 + \frac{1}{n}\right)$. Or $\ln\left(1 + \frac{1}{n}\right) = \frac{1}{n} - \frac{1}{2n^2} + O\left(\frac{1}{n^3}\right)$, donc
$$\left(n + \tfrac{1}{2}\right)\ln\left(1 + \tfrac{1}{n}\right) = 1 - \frac{1}{2n} + \frac{1}{2n} + O\left(\frac{1}{n^2}\right) = 1 + O\left(\frac{1}{n^2}\right).$$
Ainsi $v_{n+1} - v_n = O\left(\frac{1}{n^2}\right)$ : la série converge absolument, donc $(v_n)$ converge vers un réel $\ell$. Par continuité de l'exponentielle, $\frac{n!\,e^n}{n^n\sqrt n} \to C = e^\ell > 0$.

**6.** On reporte dans la question 4 :
$$W_{2n} \sim \frac{C(2n)^{2n}e^{-2n}\sqrt{2n}}{2^{2n}C^2n^{2n}e^{-2n}n}\cdot\frac{\pi}{2} = \frac{\pi}{C\sqrt{2n}}.$$
Or $W_{2n} \sim \sqrt{\frac{\pi}{4n}} = \frac{\sqrt\pi}{2\sqrt n}$. Donc $\frac{\pi}{C\sqrt 2} = \frac{\sqrt\pi}{2}$, soit $C = \sqrt{2\pi}$. D'où la formule de Stirling : $n! \sim n^ne^{-n}\sqrt{2\pi n}$.

**7.** Le changement de variable $x = \sqrt n\sin t$, de classe $\mathcal{C}^1$ sur $\left[0 ; \frac{\pi}{2}\right]$, donne $\int_0^{\pi/2}(\cos^2t)^n\sqrt n\cos t\,\mathrm{d}t = \sqrt n\,W_{2n+1}$.
Posons $f_n(x) = \left(1 - \frac{x^2}{n}\right)^n$ si $0 \leq x \leq \sqrt n$ et $f_n(x) = 0$ si $x > \sqrt n$. Ces fonctions sont continues sur $\mathbb{R}_+$.
• Pour $x$ fixé et $n > x^2$, $f_n(x) = \exp\left(n\ln\left(1 - \frac{x^2}{n}\right)\right) \to e^{-x^2}$.
• Comme $\ln(1 - s) \leq -s$ pour $s \in [0 ; 1[$, on a $0 \leq f_n(x) \leq e^{-x^2}$ pour tout $x \geq 0$, et $x \mapsto e^{-x^2}$ est intégrable sur $\mathbb{R}_+$.
Par convergence dominée, $\int_0^{+\infty}f_n \to \int_0^{+\infty}e^{-x^2}\,\mathrm{d}x$. Or $\sqrt n\,W_{2n+1} \sim \sqrt n\sqrt{\frac{\pi}{2(2n+1)}} \to \frac{\sqrt\pi}{2}$. Donc
$$\int_0^{+\infty}e^{-x^2}\,\mathrm{d}x = \frac{\sqrt\pi}{2}.$$`
    },
    {
      id: 'agreg-26-ds-03', title: 'Matrices stochastiques à coefficients strictement positifs', difficulty: 4, points: 10,
      statement: r`Soit $n \geq 2$. Une matrice $A = (a_{ij}) \in \mathcal{M}_n(\mathbb{R})$ est **stochastique** si ses coefficients sont positifs ou nuls et si la somme de chaque ligne vaut $1$. On note $\mathbf{1} \in \mathbb{R}^n$ le vecteur colonne dont toutes les coordonnées valent $1$, et $\|x\|_\infty = \max_i |x_i|$.

**Partie A. Valeurs propres**
1. Montrer que $1$ est valeur propre d'une matrice stochastique $A$, et que toute valeur propre complexe $\lambda$ de $A$ vérifie $|\lambda| \leq 1$.
2. Donner une matrice stochastique $2 \times 2$ dont $-1$ est valeur propre.

**Partie B. Convergence des puissances**
On suppose désormais tous les $a_{ij}$ **strictement** positifs et on pose $\delta = \min_{i,j} a_{ij}$. Pour $x \in \mathbb{R}^n$, on note $M(x) = \max_i x_i$ et $m(x) = \min_i x_i$.
3. Montrer que $0 < \delta \leq \dfrac{1}{2}$.
4. Montrer que $M(Ax) \leq (1 - \delta)M(x) + \delta\,m(x)$ et $m(Ax) \geq (1-\delta)m(x) + \delta M(x)$.
5. En déduire que les suites $(M(A^kx))_k$ et $(m(A^kx))_k$ convergent vers une même limite, notée $\ell(x)$, puis que $A^kx \to \ell(x)\mathbf{1}$.
6. Montrer que $\ell$ est une forme linéaire, et qu'il existe un unique vecteur ligne $\pi = (\pi_1, \dots, \pi_n)$ tel que $A^k \to \mathbf{1}\pi$. Montrer que $\pi A = \pi$, que $\pi_1 + \cdots + \pi_n = 1$ et que $\pi_j \geq \delta$ pour tout $j$.
7. Montrer que $\pi$ est l'unique vecteur ligne de somme $1$ tel que $\pi A = \pi$, et que $1$ est la seule valeur propre complexe de $A$ de module $1$.

**Partie C. Exemple**
8. Dans une région, le temps d'un jour ne dépend que de celui de la veille. Après un jour de soleil, il pleut avec la probabilité $0{,}2$ ; après un jour de pluie, il pleut avec la probabilité $0{,}6$. Écrire la matrice $A$ associée et déterminer la proportion limite de jours de soleil.`,
      solution: r`**1.** La somme de chaque ligne vaut $1$, donc $A\mathbf{1} = \mathbf{1}$ avec $\mathbf{1} \neq 0$ : $1$ est valeur propre. Soit $\lambda \in \mathbb{C}$ et $x \in \mathbb{C}^n$ non nul tels que $Ax = \lambda x$. Pour tout $i$, $|\lambda x_i| = \left|\sum_j a_{ij}x_j\right| \leq \sum_j a_{ij}\|x\|_\infty = \|x\|_\infty$. En prenant $i$ tel que $|x_i| = \|x\|_\infty > 0$, on obtient $|\lambda| \leq 1$.

**2.** $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, de vecteur propre $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$ associé à $-1$.

**3.** $\delta > 0$ car c'est le minimum d'un nombre fini de réels strictement positifs. En sommant une ligne, $1 = \sum_j a_{1j} \geq n\delta \geq 2\delta$.

**4.** Soit $x \in \mathbb{R}^n$ et $q$ un indice tel que $x_q = m(x)$. Pour tout $i$,
$$(Ax)_i = a_{iq}\,m(x) + \sum_{j \neq q} a_{ij}x_j \leq a_{iq}\,m(x) + (1 - a_{iq})M(x) = M(x) - a_{iq}\big(M(x) - m(x)\big).$$
Comme $a_{iq} \geq \delta$ et $M(x) - m(x) \geq 0$, on obtient $(Ax)_i \leq M(x) - \delta(M(x) - m(x))$, ce qui est la première inégalité. La seconde s'obtient en l'appliquant à $-x$, car $M(-x) = -m(x)$ et $m(-x) = -M(x)$.

**5.** La question 4 donne $M(Ax) \leq M(x)$ et $m(Ax) \geq m(x)$ : la suite $(M(A^kx))$ est décroissante, la suite $(m(A^kx))$ est croissante. Par différence,
$$M(Ax) - m(Ax) \leq (1 - 2\delta)\big(M(x) - m(x)\big),$$
donc $0 \leq M(A^kx) - m(A^kx) \leq (1-2\delta)^k(M(x) - m(x))$. Comme $0 \leq 1 - 2\delta < 1$, cette différence tend vers $0$ (si $\delta = \frac{1}{2}$, elle est nulle dès $k = 1$). Les deux suites sont adjacentes : elles ont la même limite $\ell(x)$. Chaque coordonnée de $A^kx$ est comprise entre $m(A^kx)$ et $M(A^kx)$, donc tend vers $\ell(x)$ : $A^kx \to \ell(x)\mathbf{1}$.

**6.** Pour $x, y \in \mathbb{R}^n$ et $\alpha \in \mathbb{R}$, $A^k(x + \alpha y) = A^kx + \alpha A^ky$. À la limite, $\ell(x + \alpha y)\mathbf{1} = (\ell(x) + \alpha\ell(y))\mathbf{1}$ : $\ell$ est linéaire. Posons $\pi_j = \ell(e_j)$, où $(e_j)$ est la base canonique. La $j$-ième colonne de $A^k$ est $A^ke_j \to \pi_j\mathbf{1}$, donc $A^k \to \mathbf{1}\pi$. L'unicité de $\pi$ vient de l'unicité de la limite (chaque ligne de $\mathbf{1}\pi$ est $\pi$).
En passant à la limite dans $A^{k+1} = A^kA$, on obtient $\mathbf{1}\pi = \mathbf{1}\pi A$, donc $\pi = \pi A$. Comme $A^k\mathbf{1} = \mathbf{1}$, la limite donne $\mathbf{1}\pi\mathbf{1} = \mathbf{1}$, soit $\sum_j \pi_j = 1$. Enfin $(m(A^ke_j))_k$ est croissante et $m(Ae_j) = \min_i a_{ij} \geq \delta$, donc $\pi_j \geq \delta$.

**7.** Soit $\mu$ un vecteur ligne de somme $1$ tel que $\mu A = \mu$. Alors $\mu = \mu A^k \to \mu\mathbf{1}\pi = \pi$, car $\mu\mathbf{1} = 1$. Donc $\mu = \pi$.
Soit $\lambda \in \mathbb{C}$ une valeur propre de module $1$ et $x \in \mathbb{C}^n$ un vecteur propre associé. Alors $\lambda^kx = A^kx \to (\pi x)\mathbf{1}$, donc la suite $(\lambda^k)$ converge (on regarde une coordonnée non nulle de $x$). Sa limite est de module $1$, donc non nulle, et $\lambda = \lim \frac{\lambda^{k+1}}{\lambda^k} = 1$.

**8.** Dans l'ordre (soleil, pluie), $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, à coefficients strictement positifs. On cherche $\pi = (s, 1 - s)$ avec $\pi A = \pi$ : $0{,}8s + 0{,}4(1 - s) = s$, soit $0{,}4 = 0{,}6s$ et $s = \frac{2}{3}$. Quel que soit le temps du premier jour, la probabilité qu'il fasse beau le jour $k$ tend vers $\frac{2}{3}$. La proportion moyenne de jours de soleil, en espérance, a la même limite, par le théorème de Cesàro.
**Regard critique.** Le modèle suppose que l'influence de la veille est la même toute l'année et que les jours précédents ne comptent pas, deux hypothèses à confronter à des relevés.`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  /** Ce que lit l'élève après un choix faux : { numéro de l'exercice : [un message par choix, du deuxième au dernier] } */
  const POURQUOI = {
    1: [
      r`Avec « $\Rightarrow$ », la phrase est vraie dès que $x$ et $y$ sont éloignés : elle ne dit rien de $f$. Comment nie-t-on une implication ?`,
      r`Les premiers quantificateurs de la définition n'ont pas été échangés. Que devient « pour tout $\varepsilon$ » dans une négation ?`,
      r`Dans la définition, $x$ et $y$ sont proches. La négation garde cette condition, et demande seulement que certains couples posent problème.`
    ],
    2: [
      r`« $\subset$ » relie deux parties. L'objet $x$ est-il une partie de $E$ ?`,
      r`« $\in$ » relie un élément à un ensemble. $D$ est-il un vecteur de $E$ ?`,
      r`Vérifiez les deux relations séparément. $D$ est-il un vecteur de $E$, ou un ensemble de vecteurs de $E$ ?`
    ],
    3: [
      r`Cette suite prend des valeurs négatives : elle ne vérifie pas l'hypothèse « strictement positive ».`,
      r`Cette suite est décroissante : elle vérifie la conclusion, donc elle ne réfute rien.`,
      r`Cette suite ne tend pas vers $0$ : elle ne vérifie pas l'hypothèse.`
    ],
    4: [
      r`Des fonctions continues peuvent n'être dérivables en aucun point : que voudraient dire $u'$ et $v'$ ?`,
      r`Une dérivée quelconque n'est pas forcément intégrable sur $[a ; b]$. Que faut-il demander à $u'$ et à $v'$ ?`,
      r`La seconde intégrale contient $v'$ : la continuité de $v$ assure-t-elle que cette fonction existe ?`
    ],
    5: [
      r`Cet énoncé nie l'hypothèse et la conclusion sans les échanger : c'est la contraposée de la réciproque.`,
      r`Cet énoncé échange l'hypothèse et la conclusion sans rien nier : c'est la réciproque.`,
      r`Cet énoncé affirme que l'hypothèse est vraie et la conclusion fausse : c'est la négation de l'implication.`
    ],
    7: [
      r`Calculez la limite du quotient $\frac{\sqrt{n+1}}{\sqrt{n}}$, puis reprenez l'affirmation (1).`,
      r`Que voudrait dire « équivalent à $0$ », d'après la définition ? Relisez l'affirmation (2) avec cette question.`,
      r`Écrivez les sommes partielles de la série : elles sont télescopiques. Ont-elles une limite réelle ?`
    ],
    8: [
      r`La preuve ne traite qu'une valeur propre $\lambda$ et un vecteur $x$ : elle n'utilise pas de base de vecteurs propres.`,
      r`La parité de la dimension influe sur l'existence d'une valeur propre réelle. Ici, on suppose déjà que $\lambda$ en est une.`,
      r`Essayez la rédaction avec $x = 0$ : chaque égalité reste vraie. Que devient alors la conclusion ?`
    ],
    9: [
      r`Deux droites distinctes de $\mathbb{R}^3$ sont non nulles et d'intersection nulle. Leur somme est-elle $\mathbb{R}^3$ ?`,
      r`Deux droites orthogonales de $\mathbb{R}^3$ sont en somme directe. Leur somme est-elle $\mathbb{R}^3$ ?`,
      r`Deux droites distinctes de $\mathbb{R}^3$ ont la même dimension. Leur somme est-elle $\mathbb{R}^3$ ?`
    ],
    10: [
      r`La suite des fonctions $x \mapsto x^n$ est dans la boule unité, et aucune suite extraite ne converge uniformément vers une fonction continue.`,
      r`Les vecteurs de la base canonique sont dans la boule unité, à la distance $\sqrt2$ les uns des autres : peut-on en extraire une suite convergente ?`,
      r`Les polynômes $X^n$ sont dans la boule unité, à la distance $1$ les uns des autres : peut-on en extraire une suite convergente ?`
    ],
    11: [
      r`La limite simple est bien nulle. Mais l'intégrale vaut $\frac{n}{(n+1)(n+2)}$ : quelle est sa limite ?`,
      r`On a $|f_n| \leq \frac1n$ sur $[0 ; 1]$ : que peut-on dire de l'intégrale ?`,
      r`Que vaut $f_n(1)$ ? La limite simple est-elle la fonction nulle ?`
    ],
    13: [
      r`Cette matrice n'est pas diagonalisable, mais est-elle symétrique ?`,
      r`Comparez les deux coefficients hors de la diagonale : cette matrice est hermitienne, et non symétrique.`,
      r`Cette matrice est symétrique. Cherchez ses valeurs propres : sont-elles distinctes ?`
    ],
    14: [
      r`La dérivée $1 + 3x^2$ est positive partout : cette fonction est croissante, donc elle ne réfute rien.`,
      r`Calculez $f'(0)$ avec le taux d'accroissement : l'hypothèse $f'(0) > 0$ est-elle vérifiée ?`,
      r`Comparez les dérivées à gauche et à droite en $0$ : cette fonction est-elle dérivable en ce point ?`
    ],
    15: [
      r`L'écart entre deux termes consécutifs vaut $2$ en valeur absolue : l'hypothèse n'est pas vérifiée.`,
      r`Cette suite converge vers $0$ : elle vérifie la conclusion, donc elle ne réfute rien.`,
      r`L'écart entre deux termes consécutifs vaut $1$ : l'hypothèse n'est pas vérifiée.`
    ],
    16: [
      r`Cette égalité fait intervenir les trois variables à la fois. Essayez-la avec $X$, $Y$ uniformes sur $\{-1 ; 1\}$ et $Z = XY$.`,
      r`Il faudrait que les trois événements soient indépendants dans leur ensemble. Essayez $X$, $Y$ uniformes sur $\{-1 ; 1\}$ et $Z = XY$.`,
      r`L'indépendance deux à deux ne dit rien du couple formé de $XY$ et de $Z$. Que se passe-t-il si $Z = XY$ ?`
    ],
    17: [
      r`Un polynôme unitaire de degré $2$ sans racine entière n'a pas de facteur de degré $1$ dans $\mathbb{Z}[X]$ : pour ce polynôme, qu'en déduit-on ?`,
      r`L'ensemble des multiples d'un élément fixé est toujours un idéal d'un anneau commutatif.`,
      r`Le quotient est isomorphe à $\mathbb{Z}[i]$. L'élément $2$ y a-t-il un inverse ?`
    ],
    19: [
      r`La preuve n'utilise que la continuité et les limites. Relisez plutôt d'où vient l'existence de $A$.`,
      r`Un maximum peut être atteint sans que la fonction soit dérivable. Relisez plutôt d'où vient l'existence de $A$.`,
      r`Sur un segment, une fonction continue atteint sa borne supérieure : ce mot est justifié. Relisez plutôt d'où vient l'existence de $A$.`
    ],
    20: [
      r`L'intégrale vaut $\frac{\sqrt\pi}{n+1}$ : tend-elle vers $0$ ? Une suite qui vérifie la conclusion ne montre aucune faille.`,
      r`L'intégrale est la longueur de l'intervalle. Une suite qui vérifie la conclusion ne montre aucune faille.`,
      r`L'intégrale vaut $\frac{2}{n+1}$. Une suite qui vérifie la conclusion ne montre aucune faille.`
    ],
    21: [
      r`L'endomorphisme nul est une homothétie, et il n'est pas injectif si $E \neq \{0\}$ : cette étape n'est ni nécessaire ni utile.`,
      r`Tout vecteur est déjà propre, donc $u$ est diagonalisable si $E$ est de dimension finie. Une matrice diagonale est-elle toujours celle d'une homothétie ?`,
      r`L'homothétie de rapport $0$ est permise. Comparez plutôt l'ordre des quantificateurs dans l'hypothèse et dans la conclusion.`
    ],
    22: [
      r`On a $0 \leq f(x, y) \leq x^2$ : cette fonction est différentiable en $(0, 0)$, donc elle ne réfute rien.`,
      r`Sur l'axe des abscisses, $f(x, 0) = |x|$ : les dérivées partielles existent-elles en $(0, 0)$ ?`,
      r`On a $|f(x, y)| \leq x^2 + y^2$ : cette fonction est différentiable en $(0, 0)$, donc elle ne réfute rien.`
    ],
    23: [
      r`Les séries $\sum \frac{(-1)^n}{n}$ et $\sum \frac{1}{n^2}$ convergent toutes les deux : que dire de $\sum v_n$ ?`,
      r`Ici, tout est positif et les deux séries convergent : ce couple ne réfute rien.`,
      r`Calculez $\frac{v_n}{u_n}$ : ce quotient tend-il vers $1$ ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['C\'est la réponse attendue.', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
