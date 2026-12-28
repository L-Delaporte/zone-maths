/**
 * Cours 6D2 : hasard et premières probabilités (6e). Format : README, « Cours ». Contenu original.
 * L'événement contraire et sa formule sont en 4e : ici, « ne pas obtenir » se traite en comptant les issues.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, L, T, ligne, cercle, point, polygone } = window.MathsGenerators.atelierFigures;
  const suite = (n) => [...Array(n).keys()];

  // Sac de cinq jetons, dont deux gagnants
  const SAC = fig('Un sac qui contient cinq jetons : deux jetons gagnants, marqués G, et trois jetons perdants, marqués P.',
    '<path d="M22 0 C-26 40 -26 112 20 118 H170 C216 112 216 40 168 0" fill="none" stroke="' + C.gris + '" stroke-width="2.4"/>'
    + [['P', 40, 40], ['G', 95, 34], ['P', 150, 42], ['G', 66, 86], ['P', 124, 88]].map(([s, x, y]) => { const c = s === 'G' ? C.vert : C.gris; return cercle(x, y, 17, { fond: s === 'G' ? c : undefined, f: 0.25, c, w: 2 }) + T(x, y + 6, s, { t: 16, g: 700 }); }).join(''));

  // Échelle des probabilités, graduée en dixièmes
  const X = (p) => 270 * p;
  const ECHELLE = fig('Échelle des probabilités, de 0 à 1, graduée en dixièmes. « Impossible » est placé en 0, « une chance sur deux » en 0,5 et « certain » en 1. Entre 0 et 0,5 : peu probable. Entre 0,5 et 1 : probable. Un point est placé en 0,4 : c\'est la probabilité de tirer un jeton gagnant dans le sac.',
    L(0, 0, 270, 0, { w: 3 }) + suite(11).map((i) => L(X(i / 10), i % 5 ? -5 : -9, X(i / 10), i % 5 ? 5 : 9, { w: i % 5 ? 1.4 : 2.4 })).join('')
    + [[0, '0'], [0.5, '0,5'], [1, '1']].map(([p, s]) => T(X(p), 28, s, { t: 16, g: 700 })).join('')
    + T(8, -20, 'impossible', { t: 14 }) + T(X(0.5), -20, 'une chance sur deux', { t: 14 }) + T(264, -20, 'certain', { t: 14 })
    + T(X(0.2), 50, 'peu probable', { t: 14, c: C.orange }) + T(X(0.8), 50, 'probable', { t: 14, c: C.orange })
    + point([X(0.4), 0], C.vert) + T(X(0.4), 28, '0,4', { t: 14, c: C.vert }));

  // Deux roues à deux couleurs : moitié-moitié, puis un tiers et deux tiers
  const pt = (x, ray, a) => [x + ray * Math.sin(a * Math.PI / 180), -ray * Math.cos(a * Math.PI / 180)];
  const roue = (x, parts) => { let t = 0; return parts.map(([nom, a, c]) => { const de = t, M = pt(x, 42, a > 180 ? 180 : de + a / 2); t += a; // au-delà d'un demi-tour : nom en bas, hors du trait en pointillés
    return polygone([[x, 0], ...suite(41).map((k) => pt(x, 70, de + a * k / 40))], { fond: c, f: 0.3, w: 1.6 }) + T(M[0], M[1] + 5, nom, { t: 15 }); }).join('') + polygone([[x, -66], [x - 6, -84], [x + 6, -84]], { fond: C.encre, f: 1, w: 1 }); };
  const ROUES = fig('Deux roues à deux couleurs. À gauche, le rouge et le bleu occupent chacun la moitié de la roue. À droite, le rouge occupe un secteur de 120 degrés et le bleu le reste ; un trait en pointillés partage le bleu en deux secteurs de 120 degrés.',
    roue(0, [['rouge', 180, C.rouge], ['bleu', 180, C.bleu]]) + roue(170, [['rouge', 120, C.rouge], ['bleu', 240, C.bleu]]) + L(170, 0, ...pt(170, 70, 240), { d: '5 4', w: 1.8 })
    + T(0, 94, 'deux moitiés', { t: 14, c: C.gris }) + T(170, 94, 'parts inégales', { t: 14, c: C.gris }));

  // Une vraie série de 500 lancers d'une pièce : nombre de « pile » après 10, 20, …, 500 lancers
  const PILES = [7, 11, 16, 19, 22, 27, 32, 37, 37, 42, 46, 52, 59, 66, 70, 75, 80, 83, 88, 93, 98, 106, 111, 115, 120, 129, 134, 136, 138, 144, 151, 157, 162, 166, 172, 176, 182, 187, 192, 199, 203, 209, 215, 220, 225, 229, 237, 243, 245, 247];
  const x = (n) => 0.5 * n, y = (f) => 170 - 200 * f;
  const COURBE = fig('Graphique. En abscisse, le nombre de lancers, de 0 à 500. En ordonnée, la fréquence de « pile ». La courbe part de 0,7 après 10 lancers, descend vers 0,4, puis reste de plus en plus près de la ligne en pointillés placée à 0,5.',
    L(0, 170, 260, 170) + L(0, 170, 0, 14) + [0, 0.5, 0.7].map((f) => L(-4, y(f), 4, y(f)) + T(-9, y(f) + 5, String(f).replace('.', ','), { t: 14, a: 'end' })).join('')
    + [100, 200, 300, 400, 500].map((n) => L(x(n), 166, x(n), 174) + T(x(n), 191, n, { t: 14 })).join('')
    + L(0, y(0.5), 260, y(0.5), { c: C.orange, w: 2, d: '6 5' }) + ligne(PILES.map((p, i) => [x(10 * (i + 1)), y(p / (10 * (i + 1)))]), { c: C.bleu, w: 2.4 })
    + T(20, 6, 'fréquence de « pile »', { t: 14, c: C.bleu }) + T(136, 212, 'nombre de lancers', { t: 14 }) + T(204, y(0.5) - 14, 'probabilité', { t: 14, c: C.orange }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6D2'] || {};
  window.MATHS_COURSES['6D2'] = {
    title: '6D2 : Probabilités : hasard et premières probabilités',
    domain: 'Organisation et Gestion de Données',
    intro: r`À la kermesse, on tire un jeton dans un sac ou un ticket dans une boîte. Le sac contient $5$ jetons, dont $2$ gagnants. La boîte contient $25$ tickets, dont $9$ gagnants. Que choisir ?

**La question du chapitre :** comment mesurer une chance avec un nombre ? Et que nous dit ce nombre quand on joue beaucoup de fois ?`,
    prerequis: [
      { id: '6N6', pour: 'reconnaître des fractions égales, comparer deux fractions' },
      { id: '6N1', pour: 'passer d\'une fraction décimale à un nombre décimal ou à un pourcentage' },
      { id: '6D1', pour: 'lire un tableau et un diagramme en barres' }
    ],
    objectives: [
      'Employer les mots du hasard : issue, événement, impossible, certain, probable.',
      'Écrire « a chances sur b » avec une fraction, un nombre décimal ou un pourcentage.',
      'Savoir qu\'une probabilité est un nombre compris entre 0 et 1.',
      'Calculer une probabilité quand toutes les issues ont la même chance.',
      'Comparer deux jeux de hasard.',
      'Comparer une fréquence observée et une probabilité.'
    ],
    keyPoints: [
      {
        title: '1. Les mots du hasard',
        content: r`:::definition
Une expérience est **aléatoire** si on connaît tous les résultats possibles, sans pouvoir prévoir lequel va sortir. Chaque résultat possible est une **issue**.

Un **événement** peut se réaliser ou non. Les issues qui le réalisent sont les **issues favorables**.
:::

:::exemple On lance un dé à six faces
• Il y a six issues : $1$, $2$, $3$, $4$, $5$ et $6$.
• « Obtenir un multiple de $3$ » a deux issues favorables : $3$ et $6$. Cet événement est **possible**.
• « Obtenir $0$ » n'en a aucune : il est **impossible**.
• « Obtenir moins de $8$ » les a toutes : il est **certain**.
:::

« Supérieur **ou égal** à $5$ » garde le $5$. « **Strictement** supérieur à $5$ » ne le garde pas.`
      },
      {
        title: '2. De « a chances sur b » à une probabilité',
        content: r`Voici le sac de la kermesse :

` + SAC + r`

On a $2$ chances sur $5$ de tirer un jeton gagnant.

:::definition Probabilité
« $a$ chances sur $b$ » s'écrit avec la fraction $\dfrac{a}{b}$. Ce nombre est la **probabilité** de l'événement.
:::

:::exemple Trois écritures d'un même nombre
$$\frac{2}{5} = \frac{40}{100} = 0{,}4 = 40\,\%$$
:::

:::question A-t-on $2$ chances sur $3$, car il y a $2$ jetons G et $3$ jetons P ?
Non. On peut tirer n'importe lequel des $5$ jetons. En bas de la fraction, on compte **tous** les jetons, même les gagnants.
:::`
      },
      {
        title: '3. Une échelle de 0 à 1',
        content: r`:::propriete
Une probabilité est toujours comprise entre $0$ (impossible) et $1$ (certain).
:::

` + ECHELLE + r`

Le point placé en $0{,}4$ correspond au sac de la partie 2. Plus on va vers la droite, plus l'événement est probable.

:::exemple Se placer par rapport à la moitié
Un sac contient $9$ billes, dont $7$ noires. La moitié de $9$ est $4{,}5$, et $7 > 4{,}5$. « Tirer une bille noire » est **probable** : sa probabilité est entre $\dfrac{1}{2}$ et $1$.
:::`
      },
      {
        title: '4. Calculer une probabilité',
        content: r`:::definition Équiprobabilité
Il y a **équiprobabilité** quand toutes les issues ont la même chance : dé **équilibré**, secteurs de même taille, boules **indiscernables au toucher** (la main ne les reconnaît pas).
:::

:::propriete
En situation d'équiprobabilité :
$$\text{probabilité} = \frac{\text{issues favorables}}{\text{total des issues}}$$
:::

:::exemple
Un sac contient $4$ boules vertes, $6$ jaunes et $2$ noires, soit $12$ boules. La probabilité de tirer une verte se note $P(\text{verte})$ :
$$P(\text{verte}) = \frac{4}{12} = \frac{1}{3}$$
« **Ne pas** tirer une verte » est réalisé par $6 + 2 = 8$ boules. Sa probabilité est $\dfrac{8}{12} = \dfrac{2}{3}$.
:::

Si on ajoute ou si on retire des boules, le total change aussi : on recompte tout.`
      },
      {
        title: '5. Deux issues, est-ce une chance sur deux ?',
        content: r`Chaque roue a deux couleurs. Le rouge a-t-il une chance sur deux ?

` + ROUES + r`

À gauche, oui. À droite, non : le bleu occupe **deux** parts sur trois. Le rouge a une chance sur trois.

:::methode Avec les angles
Un tour complet mesure $360^\circ$. Le secteur rouge de droite mesure $120^\circ$ : sa probabilité est $\dfrac{120}{360} = \dfrac{1}{3}$.
:::

:::question Au loto, on gagne ou on perd. A-t-on une chance sur deux de gagner ?
Non. Il y a bien deux possibilités, mais elles n'ont pas la même chance : presque toutes les grilles sont perdantes.
:::`
      },
      {
        title: '6. Deux étapes : faire un tableau',
        content: r`On lance deux fois une pièce équilibrée. Un tableau montre toutes les issues :

| | 2e lancer : pile | 2e lancer : face |
| --- | --- | --- |
| **1er lancer : pile** | pile, pile | pile, face |
| **1er lancer : face** | face, pile | face, face |

:::exemple
Les $4$ cases ont la même chance. Obtenir **une seule fois** pile : $2$ cases sur $4$. La probabilité est $\dfrac{2}{4} = \dfrac{1}{2}$.
:::

:::question On peut obtenir $0$, $1$ ou $2$ fois pile. Est-ce une chance sur trois à chaque fois ?
Non. « Deux fois pile » occupe une seule case, « une fois pile » en occupe deux. On compte les **cases**.
:::`
      },
      {
        title: '7. Répéter une expérience',
        content: r`:::definition Fréquence
$$\text{fréquence} = \frac{\text{nombre de sorties}}{\text{nombre d'essais}}$$
:::

Un ordinateur a simulé $500$ lancers d'une pièce équilibrée. Voici la fréquence de « pile » :

` + COURBE + r`

:::propriete
Quand on répète l'expérience un **grand** nombre de fois, la fréquence se rapproche de la probabilité.
:::

:::exemple
Après $10$ lancers : $7$ « pile », fréquence $0{,}7$. Après $500$ lancers : $247$ « pile », fréquence $\dfrac{247}{500} = 0{,}494$, proche de $0{,}5$.
:::

:::exemple Prévoir un nombre de sorties
On va lancer $900$ fois un dé équilibré à six faces. $\dfrac{1}{6}$ de $900$, c'est $900 \div 6 = 150$. On peut s'attendre à **environ** $150$ fois le $6$.
:::

:::attention
Sur **peu** d'essais, un grand écart est normal : on ne peut rien conclure. Sur des **milliers** de lancers, un grand écart fait penser que le dé est truqué.
:::`
      },
      {
        title: '8. Le hasard n\'a pas de mémoire',
        content: r`:::question Une pièce équilibrée vient de tomber trois fois sur pile. Face est-il plus probable au lancer suivant ?
Non. La pièce ne se souvient de rien. La probabilité d'obtenir face est encore $\dfrac{1}{2}$.
:::

:::exemple
On tire un jeton dans le sac de la partie 2, on le **remet**, puis on recommence. Même après cinq tirages perdants, la probabilité de gagner reste $\dfrac{2}{5}$ : le sac contient toujours les mêmes jetons.
:::

Pour la pièce, la fréquence de « pile » se rapproche pourtant de $\dfrac{1}{2}$ : trois lancers ne comptent presque plus parmi des milliers.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire « a chances sur b » autrement',
        example: r`On a $9$ chances sur $25$ de gagner. Écrire cette probabilité avec une fraction, un nombre décimal et un pourcentage.`,
        steps: [
          r`**Écrire la fraction.** Les chances en haut, le total en bas : $\dfrac{9}{25}$.`,
          r`**Chercher le dénominateur $100$.** $\dfrac{9}{25} = \dfrac{9 \times 4}{25 \times 4} = \dfrac{36}{100}$.`,
          r`**Conclure.** La probabilité est $0{,}36$, soit $36\,\%$.`
        ]
      },
      {
        title: 'Méthode : Calculer une probabilité simple',
        example: r`On tire au hasard une carte parmi $15$ cartes numérotées de $1$ à $15$. Quelle est la probabilité d'obtenir un multiple de $4$ ?`,
        steps: [
          r`**Compter toutes les issues.** $15$ cartes, qui ont la même chance.`,
          r`**Lister les issues favorables.** $4$, $8$ et $12$ : il y en a $3$.`,
          r`**Écrire la fraction, puis simplifier.** $\dfrac{3}{15} = \dfrac{1}{5}$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux jeux',
        example: r`Le sac contient $5$ jetons, dont $2$ gagnants. La boîte contient $25$ tickets, dont $9$ gagnants. Quel jeu choisir ?`,
        steps: [
          r`**Calculer chaque probabilité.** Sac : $\dfrac{2}{5}$. Boîte : $\dfrac{9}{25}$.`,
          r`**Choisir une écriture commune.** $\dfrac{2}{5} = \dfrac{10}{25}$.`,
          r`**Conclure.** $\dfrac{10}{25} > \dfrac{9}{25}$ : on choisit le sac, même si la boîte a plus de tickets gagnants.`
        ]
      },
      {
        title: 'Méthode : Retrouver le contenu d\'un sac',
        example: r`Un sac contient $6$ boules rouges et des boules bleues. La probabilité de tirer une rouge est $\dfrac{2}{7}$. Combien y a-t-il de bleues ?`,
        steps: [
          r`**Partager en parts.** Sur $7$ parts égales, $2$ sont rouges et $5$ sont bleues.`,
          r`**Calculer une part.** $2$ parts font $6$ boules, donc $1$ part fait $3$ boules.`,
          r`**Conclure.** $5 \times 3 = 15$ boules bleues.`,
          r`**Contrôler.** $\dfrac{6}{6 + 15} = \dfrac{6}{21} = \dfrac{2}{7}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une fréquence',
        example: r`Un dé est lancé $40$ fois, puis encore $60$ fois. Le $6$ sort $5$ fois, puis $14$ fois. Quelle est la fréquence du $6$ sur l'ensemble des lancers ?`,
        steps: [
          r`**Compter les succès et les essais.** $5 + 14 = 19$ fois le $6$, sur $40 + 60 = 100$ lancers.`,
          r`**Diviser.** $\dfrac{19}{100} = 0{,}19$.`,
          r`**Comparer à la probabilité.** $\dfrac{1}{6} \approx 0{,}17$ : la fréquence en est proche.`
        ]
      }
    ],
    traps: [
      r`Une probabilité ne dépasse jamais $1$ : $\dfrac{7}{4}$ ne peut pas en être une. Vérifier que le total est bien **en bas**.`,
      r`Avec $4$ rouges et $7$ bleues, la probabilité de tirer une rouge est $\dfrac{4}{11}$, et non $\dfrac{4}{7}$ : on divise par **toutes** les boules.`,
      r`« Deux issues » ne veut pas dire « une chance sur deux » : il faut aussi qu'elles aient la même chance.`,
      r`Après une série de « pile », « face » n'est pas plus probable : la pièce n'a pas de mémoire.`
    ],
    recap: [
      r`« $a$ chances sur $b$ » : la probabilité est $\dfrac{a}{b}$.`,
      r`Une probabilité va de $0$ (impossible) à $1$ (certain).`,
      r`Équiprobabilité : issues favorables divisées par **toutes** les issues.`,
      r`Fréquence : nombre de sorties divisé par nombre d'essais.`,
      r`Sur un grand nombre d'essais, la fréquence se rapproche de la probabilité.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
