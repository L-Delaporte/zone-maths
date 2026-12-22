/**
 * Cours crpe-11 : Algorithmique et programmation (Scratch). Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const accent = String.fromCharCode(96);
  const code = (s) => accent + s + accent;
  const scratch = (s) => '\n\n' + accent.repeat(3) + 'scratch\n' + s + '\n' + accent.repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-11'] = {
    title: r`PE-11 : Algorithmique et programmation (Scratch)`,
    domain: r`Algorithmique et programmation`,
    intro: r`Une recette de cuisine est un algorithme : une suite d'instructions précises, à suivre dans l'ordre. Un ordinateur suit la recette à la lettre, sans jamais deviner ce que vous vouliez dire.

**La question du chapitre :** comment lire, prévoir et corriger un programme ? Aucune connaissance en informatique n'est nécessaire. Un crayon et un tableau suffisent.

Les scripts sont écrits en **Scratch**, le langage à blocs utilisé à l'école et au collège.`,
    prerequis: [
      { id: 'crpe-01', pour: r`division euclidienne, multiples` },
      { id: 'crpe-04', pour: r`expressions littérales, développer` },
      { id: 'crpe-09', pour: r`angles` }
    ],
    objectives: [
      r`Exécuter à la main un script et prévoir le résultat affiché ou le tracé obtenu.`,
      r`Comprendre le rôle d'une variable et d'une affectation.`,
      r`Comprendre les boucles « répéter » et « répéter jusqu'à ce que », et les instructions conditionnelles.`,
      r`Traduire un programme de calcul en expression littérale, et inversement.`,
      r`Écrire un script qui trace un polygone régulier.`,
      r`Repérer et corriger une erreur dans un script.`
    ],
    keyPoints: [
      {
        title: r`1. Un algorithme, un programme`,
        content: r`:::definition
• Un **algorithme** est une suite finie d'instructions qui permet de résoudre un problème.
• Un **programme**, ou **script** dans Scratch, est un algorithme écrit dans un langage que la machine comprend.
:::

Dans Scratch, on empile des blocs. Ils sont exécutés **de haut en bas**, l'un après l'autre.` + scratch(r`quand drapeau cliqué
demander [Choisis un nombre] et attendre
dire (réponse + 10)`) + r`:::exemple Ce que fait ce script
On clique sur le drapeau : le script démarre. Le lutin pose une question. Si l'on tape $7$, la case ` + code("réponse") + r` contient $7$, et le lutin affiche $7 + 10 = 17$.
:::

:::definition Entrée et sortie
Ce que l'utilisateur donne au programme est une **entrée** (« demander »). Ce que le programme affiche est une **sortie** (« dire »).
:::

:::question On échange les deux dernières lignes de ce script. Que se passe-t-il ?
Le lutin affiche un résultat **avant** d'avoir posé la question. Il utilise la réponse précédente, ou une case vide. L'ordre des instructions change donc le résultat.
:::`
      },
      {
        title: r`2. Les variables : des boîtes avec une étiquette`,
        content: r`Un jeu doit retenir un score. Il lui faut un endroit où ranger ce nombre : une **variable**.

:::definition Variable et affectation
• Une **variable** est une boîte qui porte un nom et contient une valeur. Le programme peut changer cette valeur.
• « mettre n à 5 » vide la boîte et y place $5$. L'ancienne valeur est perdue : c'est une **affectation**.
• « ajouter 2 à n » augmente le contenu de $2$ : la nouvelle valeur est $n + 2$.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 118" width="345" height="118" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La même boîte n à trois moments : elle contient 5, puis 7, puis 21. À chaque fois, l’ancienne valeur disparaît." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="20,36 80,36 80,86 20,86" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><rect x="40" y="24" width="20" height="18" fill="var(--text-main, #0f172a)" fill-opacity="0" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="50" y="38" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700">n</text><text x="50" y="70" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="22" font-weight="700">5</text><text x="50" y="108" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">mettre n à 5</text><polygon points="138,36 198,36 198,86 138,86" fill="var(--fig-vert, #047857)" fill-opacity="0.15" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><rect x="158" y="24" width="20" height="18" fill="var(--text-main, #0f172a)" fill-opacity="0" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="168" y="38" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700">n</text><text x="168" y="70" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="22" font-weight="700">7</text><text x="168" y="108" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">ajouter 2 à n</text><polygon points="258,36 318,36 318,86 258,86" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.15" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-linejoin="round"/><rect x="278" y="24" width="20" height="18" fill="var(--text-main, #0f172a)" fill-opacity="0" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="288" y="38" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700">n</text><text x="288" y="70" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="22" font-weight="700">21</text><text x="288" y="108" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">mettre n à 3 × n</text><line x1="88" y1="62" x2="122.8" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><polygon points="130,62 121.8,65.7 121.8,58.3" fill="var(--text-main, #0f172a)"/><line x1="206" y1="62" x2="242.8" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><polygon points="250,62 241.8,65.7 241.8,58.3" fill="var(--text-main, #0f172a)"/></g></svg>

:::exemple Suivre une variable` + scratch(r`mettre n à (5)
ajouter (2) à n
mettre n à (3 * n)
dire (n)`) + r`La boîte contient $5$, puis $7$, puis $3 \times 7 = 21$. Le lutin affiche $21$.
:::

:::attention « mettre n à (3 × n) » n'est pas une équation
On calcule d'abord $3 \times n$ avec l'**ancienne** valeur. On range ensuite le résultat dans la même boîte. Le signe « à » veut dire « reçoit », pas « est égal à ».
:::

:::question Après « mettre a à 5 », « mettre b à 3 », « mettre a à (a + b) », que valent $a$ et $b$ ?
$a$ vaut $5 + 3 = 8$. La variable $b$ n'a pas été modifiée : elle vaut toujours $3$.
:::`
      },
      {
        title: r`3. Les programmes de calcul`,
        content: r`Un programme de calcul est une suite d'opérations à faire à partir d'un nombre choisi. On en trouve à presque toutes les sessions d'examen.

| Instruction | Avec $5$ | Avec un nombre $x$ |
|:---|:---:|:---:|
| Choisir un nombre | $5$ | $x$ |
| Le multiplier par $3$ | $15$ | $3x$ |
| Ajouter $4$ | $19$ | $3x + 4$ |

:::exemple Le même programme en Scratch` + scratch(r`quand drapeau cliqué
demander [Nombre de départ ?] et attendre
mettre x à (réponse)
dire ((3 * x) + 4)`) + r`:::

:::idee À quoi sert la lettre ?
Essayer avec $5$, puis avec $10$, permet de **deviner** une règle. Le calcul avec $x$ permet de la **prouver** pour tous les nombres à la fois.
:::

:::attention L'ordre change le résultat
« Ajouter $1$, puis multiplier par $2$ » donne $2(x + 1) = 2x + 2$. « Multiplier par $2$, puis ajouter $1$ » donne $2x + 1$. Avec $x = 5$, on trouve $12$ et $11$.
:::

:::question Un programme dit : ajouter $4$, multiplier par $3$, soustraire $5$. On a obtenu $31$. Quel était le nombre de départ ?
On remonte le programme à l'envers, avec les opérations contraires. $31 + 5 = 36$, puis $36 \div 3 = 12$, puis $12 - 4 = 8$. Le nombre de départ est $8$.
:::`
      },
      {
        title: r`4. Répéter : les boucles`,
        content: r`Écrire dix fois la même ligne est long, et on se trompe vite. Une **boucle** répète un bloc à notre place.

:::definition Deux sortes de boucles
• **répéter k fois** : le bloc est exécuté exactement $k$ fois. On l'utilise quand on connaît ce nombre à l'avance.
• **répéter jusqu'à ce que** (condition) : on teste la condition **avant** chaque passage. Si elle est vraie, on sort. Sinon, on fait un passage de plus.
:::

:::exemple Additionner $1 + 2 + 3 + 4$` + scratch(r`mettre s à (0)
mettre n à (1)
répéter jusqu'à ce que (n > 4)
    ajouter (n) à s
    ajouter (1) à n
dire (s)`) + r`Les lignes décalées vers la droite sont **dans** la boucle. La dernière est après : elle n'est exécutée qu'une fois.
:::

Pour prévoir le résultat, on dresse un **tableau de suivi**.

| Moment | $n$ | $s$ | $n > 4$ ? |
|:---|:---:|:---:|:---|
| Au départ | $1$ | $0$ | non, on continue |
| Après le passage 1 | $2$ | $1$ | non |
| Après le passage 2 | $3$ | $3$ | non |
| Après le passage 3 | $4$ | $6$ | non |
| Après le passage 4 | $5$ | $10$ | **oui**, on sort |

Le lutin affiche $10$.

:::contre-exemple Une boucle sans fin` + scratch(r`mettre n à (1)
répéter jusqu'à ce que (n = 10)
    ajouter (2) à n`) + r`$n$ vaut $1$, $3$, $5$, $7$, $9$, $11$, etc. Il saute par-dessus $10$ : la condition n'est jamais vraie et la boucle ne s'arrête pas. On corrige en écrivant ` + code("n > 10") + r`.
:::

:::question Combien de passages fait une boucle « répéter jusqu'à ce que (n > 4) » si $n$ vaut $7$ au départ ?
Aucun. La condition est testée avant le premier passage, et elle est déjà vraie.
:::`
      },
      {
        title: r`5. Choisir : si… alors… sinon`,
        content: r`Un programme peut agir différemment selon la situation, comme un feu qui passe au vert ou au rouge.

:::definition Instruction conditionnelle
« si (condition) alors … sinon … » : on teste la condition **une seule fois**.
• Si elle est vraie, seul le premier bloc est exécuté.
• Si elle est fausse, seul le second l'est.
:::

:::exemple Un parking
Le parking est gratuit la première heure, puis coûte $2$ € par heure supplémentaire.` + scratch(r`demander [Durée en heures ?] et attendre
mettre d à (réponse)
si (d < 1) alors
    dire [Gratuit]
sinon
    dire (2 * (d - 1))`) + r`Pour $d = 4$, la condition $4 < 1$ est fausse. Le lutin affiche $2 \times (4 - 1) = 6$.
:::

:::propriete Combiner des conditions
• « A **et** B » est vraie seulement si les **deux** conditions sont vraies.
• « A **ou** B » est vraie si **au moins une** des deux l'est.
• « **non** A » est vraie quand A est fausse.
:::

:::exemple Un nombre entre $10$ et $20$
La condition ` + code("(n > 10) et (n < 20)") + r` est vraie pour $n = 15$. Elle est fausse pour $n = 25$ : la première partie est vraie, mais pas la seconde.
:::

:::question Pour quels nombres la condition « (n > 10) ou (n < 20) » est-elle vraie ?
Pour tous ! Un nombre qui n'est pas plus grand que $10$ est forcément plus petit que $20$. C'est une erreur fréquente : il fallait écrire « et ».
:::`
      },
      {
        title: r`6. Tracer des figures`,
        content: r`Le lutin tient un stylo. Il avance, tourne, avance encore. Son chemin dessine une figure.

<svg class="geo-svg-figure" viewBox="0 0 330 152" width="330" height="152" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À un sommet du triangle équilatéral, le lutin quitte la ligne droite et tourne de 120 degrés, l’angle extérieur ; l’angle intérieur mesure 60 degrés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><path d="M210 120 L184 120 A26 26 0 0 1 197 97.5 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity=".25" stroke="none"/><path d="M184 120 A26 26 0 0 1 197 97.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M210 120 L244 120 A34 34 0 0 0 193 90.6 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity=".25" stroke="none"/><path d="M244 120 A34 34 0 0 0 193 90.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="210" y1="120" x2="305" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="70" y1="120" x2="202.8" y2="120" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><polygon points="210,120 201.8,123.7 201.8,116.3" fill="var(--text-main, #0f172a)"/><line x1="210" y1="120" x2="158.6" y2="31" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><polygon points="155,24.7 162.3,30 155.9,33.7" fill="var(--text-main, #0f172a)"/><text x="160" y="104" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">60°</text><text x="256" y="92" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">120°</text><text x="140" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">le lutin avance</text><text x="262" y="142" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13">tout droit</text></g></svg>

:::propriete Tracer un polygone régulier à $n$ côtés
À chaque sommet, le lutin tourne de $\dfrac{360°}{n}$. C'est l'angle **extérieur**, et non l'angle entre deux côtés.
:::

:::idee Pourquoi $360°$ divisés par $n$ ?
Quand le lutin a fini la figure, il regarde de nouveau dans la direction de départ. Il a donc fait un tour complet sur lui-même, soit $360°$, en $n$ rotations égales.
:::

| Figure | Triangle équilatéral | Carré | Hexagone régulier |
|:---|:---:|:---:|:---:|
| Nombre de côtés | $3$ | $4$ | $6$ |
| Le lutin tourne de | $120°$ | $90°$ | $60°$ |
| Angle entre deux côtés | $60°$ | $90°$ | $120°$ |

:::exemple Un carré de $100$ pas de côté` + scratch(r`quand drapeau cliqué
effacer tout
stylo en position d'écriture
répéter 4 fois
    avancer de (100) pas
    tourner à droite de 90 degrés`) + r`« effacer tout » nettoie l'écran avant de commencer. « stylo en position d'écriture » permet de laisser une trace.
:::

:::question Le lutin doit tracer un pentagone régulier. De combien tourne-t-il à chaque sommet ?
$360 \div 5 = 72$ degrés. L'angle entre deux côtés mesure $180 - 72 = 108$ degrés.
:::`
      },
      {
        title: r`7. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| Il tourne de $60°$ pour un triangle équilatéral. | Il prend l'angle entre deux côtés. | Faire marcher un élève le long d'un triangle tracé au sol. |
| Il oublie de mettre $s$ à $0$ au début. | La variable garde la valeur du lancement précédent. | Lancer le script deux fois de suite. |
| Il compte un passage de trop dans une boucle. | Il teste la condition après le passage. | Remplir un tableau de suivi. |
| Il place « dire (s) » dans la boucle. | Il ne voit pas ce qui est répété. | Demander combien de fois la phrase s'affiche. |

:::exemple Rédiger une analyse
« L'élève sait qu'un triangle équilatéral a trois angles de $60°$, et c'est exact. Mais le lutin, lui, quitte la ligne droite : il doit tourner de $180 - 60 = 120$ degrés. Avec $60°$, il trace trois côtés d'un hexagone régulier. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Exécuter un script à la main avec un tableau`,
        example: r`mettre $n$ à $2$ ; mettre $s$ à $0$ ; répéter jusqu'à ce que $n > 10$ : (ajouter $n$ à $s$, puis ajouter $3$ à $n$). Que vaut $s$ à la fin ?`,
        steps: [
          r`**Préparer le tableau.** Une colonne par variable. Au départ, $(n ; s) = (2 ; 0)$.`,
          r`**Tester, puis exécuter.** $2 > 10$ est faux : passage 1, on obtient $(5 ; 2)$. Puis $(8 ; 7)$, puis $(11 ; 15)$.`,
          r`**S'arrêter.** $11 > 10$ est vrai : on sort de la boucle.`,
          r`**Conclure.** $s = 15$. Contrôle : $2 + 5 + 8 = 15$.`
        ]
      },
      {
        title: r`Méthode : Tracer un polygone régulier`,
        example: r`Écrire un script qui trace un hexagone régulier de $50$ pas de côté.`,
        steps: [
          r`**Compter les répétitions.** Il y a $6$ côtés : « répéter $6$ fois ».`,
          r`**Calculer l'angle.** $\dfrac{360°}{6} = 60°$.`,
          r`**Écrire le contenu de la boucle.** Avancer de $50$ pas, puis tourner de $60$ degrés.`,
          r`**Compléter le début.** Quand drapeau cliqué, effacer tout, stylo en position d'écriture.`,
          r`**Contrôler.** $6 \times 60 = 360$ degrés : le lutin a fait un tour complet.`
        ]
      },
      {
        title: r`Méthode : Corriger un script`,
        example: r`Un élève veut calculer $5 \times 4 \times 3 \times 2 \times 1$. Il écrit : mettre $p$ à $0$ ; mettre $n$ à $5$ ; répéter $5$ fois : (mettre $p$ à $p \times n$, puis ajouter $-1$ à $n$). Le lutin affiche $0$.`,
        steps: [
          r`**Suivre les premières étapes.** Au départ, $p = 0$. Passage 1 : $0 \times 5 = 0$. Passage 2 : $0 \times 4 = 0$.`,
          r`**Repérer la première valeur anormale.** $p$ reste à $0$, car on multiplie toujours par $0$.`,
          r`**Corriger une seule chose.** On remplace « mettre $p$ à $0$ » par « mettre $p$ à $1$ ».`,
          r`**Vérifier.** $1 \times 5 = 5$, puis $20$, $60$, $120$, $120$. Le résultat est $120$, comme attendu.`
        ]
      },
      {
        title: r`Méthode : Démontrer une propriété d'un programme de calcul`,
        example: r`Choisir un nombre, lui ajouter $3$, multiplier par le nombre de départ, soustraire le triple du nombre de départ. Que remarque-t-on ?`,
        steps: [
          r`**Essayer.** Avec $2$ : $5$, puis $10$, puis $10 - 6 = 4$. Avec $5$ : $8$, puis $40$, puis $40 - 15 = 25$.`,
          r`**Deviner.** On semble obtenir le carré du nombre de départ.`,
          r`**Traduire avec $x$.** $(x + 3) \times x - 3x$.`,
          r`**Développer et conclure.** $x^2 + 3x - 3x = x^2$. On obtient toujours le carré du nombre de départ.`
        ]
      }
    ],
    traps: [
      r`L'ordre des instructions compte : « ajouter $1$, puis multiplier par $2$ » n'est pas « multiplier par $2$, puis ajouter $1$ ».`,
      r`« mettre » remplace la valeur ; « ajouter » la modifie.`,
      r`Une boucle « répéter jusqu'à ce que » dont la condition n'est jamais vraie ne s'arrête pas.`,
      r`Le lutin tourne de l'angle extérieur, pas de l'angle entre deux côtés du polygone.`,
      r`Une variable qui sert à additionner commence à $0$ ; une variable qui sert à multiplier commence à $1$.`,
      r`« et » demande que les deux conditions soient vraies ; « ou » se contente d'une seule.`
    ],
    recap: [
      r`Les blocs s'exécutent de haut en bas, un par un.`,
      r`Une variable est une boîte : une nouvelle affectation efface l'ancienne valeur.`,
      r`« répéter $k$ fois » : exactement $k$ passages.`,
      r`« répéter jusqu'à ce que » : condition testée avant chaque passage ; on sort quand elle est vraie.`,
      r`« si … alors … sinon » : un seul des deux blocs est exécuté.`,
      r`Polygone régulier à $n$ côtés : le lutin tourne de $\frac{360°}{n}$.`,
      r`Pour prévoir ou corriger un script : un tableau, avec une colonne par variable.`,
      r`Des essais donnent une idée ; le calcul avec une lettre la prouve.`
    ],
    flashcards: [
      { q: r`De quel angle tourne le lutin pour un pentagone régulier ?`, a: r`$72°$, car $360 \div 5 = 72$.` },
      { q: r`Quelle expression traduit « ajouter $5$, puis multiplier par $2$ » ?`, a: r`$2(x + 5) = 2x + 10$.` },
      { q: r`Combien de fois le bloc est-il exécuté dans « répéter $8$ fois » ?`, a: r`$8$ fois.` },
      { q: r`Que fait « ajouter $-3$ à $n$ » ?`, a: r`Il remplace $n$ par $n - 3$.` },
      { q: r`Quand teste-t-on la condition d'une boucle « répéter jusqu'à ce que » ?`, a: r`Avant chaque passage.` },
      { q: r`Pourquoi met-on $s$ à $0$ au début d'un script qui calcule une somme ?`, a: r`Sinon, $s$ garde la valeur du lancement précédent.` },
      { q: r`Quelle différence entre « mettre n à 5 » et « ajouter 5 à n » ?`, a: r`La première remplace la valeur par $5$ ; la seconde l'augmente de $5$.` },
      { q: r`Que trace « répéter $3$ fois : avancer de $100$, tourner de $60$ degrés » ?`, a: r`Trois côtés d'un hexagone régulier, et non un triangle.` }
    ]
  };
})();
