/**
 * Cours 5D2 : découverte du hasard, événements, premières probabilités (5e). Format : README, « Cours ». Contenu original.
 * L'événement contraire et sa formule sont en 4e : ici, « ne pas obtenir » se traite en comptant les issues.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, L, T, rect, cercle, point, polygone } = window.MathsGenerators.atelierFigures;
  const suite = (n) => [...Array(n).keys()];

  // Neuf jetons : l'événement « multiple de 4 »
  const JETONS = fig('Neuf jetons numérotés de 1 à 9, alignés. Les jetons 4 et 8 sont en bleu : ce sont les issues qui réalisent l\'événement « obtenir un multiple de 4 ».',
    suite(9).map((i) => { const oui = i === 3 || i === 7; return cercle(36 * i, 0, 15, { fond: oui ? C.bleu : undefined, f: 0.35, c: oui ? C.bleu : C.gris, w: oui ? 2.6 : 1.4 }) + T(36 * i, 6, i + 1, { t: 16, g: oui ? 700 : 400 }); }).join(''));

  // Échelle des probabilités
  const X = (p) => 245 * p;
  const ECHELLE = fig('Échelle des probabilités, de 0 à 1, graduée en quarts. Au-dessus : « impossible » en 0, « une chance sur deux » en 1/2, « certain » en 1. Le point bleu, en 1/10, est l\'événement « obtenir 3 avec un dé à dix faces ». Le point orange, en 1/2, est l\'événement « obtenir pile ».',
    L(0, 0, 245, 0, { w: 3 }) + [[0, '0'], [0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4'], [1, '1']].map(([p, s]) => L(X(p), -7, X(p), 7) + T(X(p), 26, s, { t: 16 })).join('')
    + T(0, -18, 'impossible', { t: 14, c: C.gris }) + T(X(0.5), -18, 'une chance sur deux', { t: 14, c: C.gris }) + T(245, -18, 'certain', { t: 14, c: C.gris })
    + point([X(0.1), 0], C.bleu) + point([X(0.5), 0], C.orange)
    + L(X(0.1), 8, X(0.1), 44, { c: C.bleu, w: 1.5, d: '3 3' }) + T(X(0.1), 60, 'obtenir 3', { t: 14, c: C.bleu }) + L(X(0.5), 32, X(0.5), 44, { c: C.orange, w: 1.5, d: '3 3' }) + T(X(0.5), 60, 'obtenir pile', { t: 14, c: C.orange }));

  // Sac de huit boules
  const SAC = fig('Un sac qui contient huit boules : deux vertes, marquées V, trois bleues, marquées B, et trois orange, marquées O.',
    '<path d="M22 0 C-26 40 -26 128 20 134 H170 C216 128 216 40 168 0" fill="none" stroke="' + C.gris + '" stroke-width="2.4"/>'
    + ['V', 'B', 'O', 'B', 'O', 'V', 'B', 'O'].map((s, i) => { const c = { V: C.vert, B: C.bleu, O: C.orange }[s], x = 32 + 42 * (i % 4), y = 48 + 46 * Math.floor(i / 4); return cercle(x, y, 17, { fond: c, f: 0.25, c, w: 2 }) + T(x, y + 6, s, { t: 16, g: 700 }); }).join(''));

  // Deux roues : secteurs égaux, secteurs inégaux
  const pt = (x, ray, a) => [x + ray * Math.sin(a * Math.PI / 180), -ray * Math.cos(a * Math.PI / 180)];
  const roue = (x, parts) => { let t = 0; return parts.map(([nom, a, c]) => { const de = t, M = pt(x, 42, de + a / 2); t += a; return polygone([[x, 0], ...suite(25).map((k) => pt(x, 70, de + a * k / 24))], { fond: c, f: 0.3, w: 1.6 }) + T(M[0], M[1] + 5, nom, { t: 14 }); }).join('') + polygone([[x, -66], [x - 6, -84], [x + 6, -84]], { fond: C.encre, f: 1, w: 1 }); };
  const ROUES = fig('Deux roues à trois couleurs. À gauche, trois secteurs égaux : rouge, bleu et vert. À droite, trois secteurs inégaux : le rouge occupe la moitié de la roue, le bleu un quart et le vert un quart ; un trait en pointillés partage le rouge en deux quarts.',
    roue(0, [['rouge', 120, C.rouge], ['bleu', 120, C.bleu], ['vert', 120, C.vert]]) + roue(170, [['', 180, C.rouge], ['bleu', 90, C.bleu], ['vert', 90, C.vert]]) + L(170, 0, 240, 0, { d: '5 4', w: 1.6 }) + T(202, 30, 'rouge', { t: 14 })
    + T(0, 94, 'secteurs égaux', { t: 14, c: C.gris }) + T(170, 94, 'secteurs inégaux', { t: 14, c: C.gris }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5D2'] || {};
  window.MATHS_COURSES['5D2'] = {
    title: '5D2 : Probabilités : découverte du hasard et événements',
    domain: 'Organisation et Gestion de Données',
    intro: r`Un dé vient de tomber trois fois de suite sur $6$. Pour le lancer suivant, Lou affirme : « Le $6$ ne reviendra pas ! » Tim répond : « Au contraire, il va encore sortir ! » Qui a raison ?

**La question du chapitre :** on ne peut pas prévoir un résultat du hasard. Peut-on quand même mesurer ses chances ?`,
    prerequis: [
      { id: '6D2', pour: 'les premières probabilités' },
      { id: '5N3', pour: 'simplifier et comparer des fractions' },
      { id: '5D1', pour: 'calculer un effectif et une fréquence' }
    ],
    objectives: [
      'Lister les issues d\'une expérience aléatoire et celles qui réalisent un événement.',
      'Placer un événement sur l\'échelle des probabilités.',
      'Calculer une probabilité quand toutes les issues ont la même chance.',
      'Comparer des chances, même si les issues ne sont pas équiprobables.',
      'Répéter une expérience et calculer des fréquences.'
    ],
    keyPoints: [
      {
        title: '1. Une expérience aléatoire et ses issues',
        content: r`:::definition
Une expérience est **aléatoire** quand on connaît tous ses résultats possibles, mais qu'on ne peut pas prévoir lequel va se produire.

Chaque résultat possible est une **issue**.
:::

:::exemple
• Lancer une pièce : deux issues, pile et face.
• Tirer un jeton numéroté de $1$ à $9$ : neuf issues.
• Tirer un carton parmi les lettres du mot ANANAS : six cartons, donc six issues.
:::`
      },
      {
        title: '2. Un événement est réalisé par des issues',
        content: r`:::definition
Un **événement** est décrit par une phrase. Les issues qui le réalisent sont ses **issues favorables**.
:::

On tire un jeton. L'événement « obtenir un multiple de $4$ » a deux issues favorables, $4$ et $8$ :

` + JETONS + r`

:::exemple Avec ces neuf jetons
• « **Ne pas** obtenir $7$ » : les huit autres jetons.
• « Obtenir $12$ » : aucun jeton. L'événement est **impossible**.
• « Obtenir moins de $10$ » : tous les jetons. L'événement est **certain**.
:::

| L'énoncé dit | Avec les jetons, on garde |
| --- | --- |
| « strictement supérieur à $6$ » | $7$, $8$, $9$ |
| « supérieur ou égal à $6$ » | $6$, $7$, $8$, $9$ |
| « pair **et** plus grand que $5$ » | $6$, $8$ (les deux à la fois) |
| « pair **ou** plus grand que $5$ » | $2$, $4$, $6$, $7$, $8$, $9$ (l'un, l'autre ou les deux) |`
      },
      {
        title: '3. La probabilité, un nombre de 0 à 1',
        content: r`:::definition
La **probabilité** d'un événement mesure ses chances de se réaliser. C'est un nombre compris entre $0$ (impossible) et $1$ (certain).
:::

` + ECHELLE + r`

« Obtenir $3$ » : avec un dé à dix faces. Plus on est à droite, plus l'événement est probable.

:::exemple
• « Une chance sur quatre », c'est la probabilité $\dfrac{1}{4} = 0{,}25 = 25\,\%$.
• Obtenir dix fois de suite $1$ avec un dé : probabilité presque égale à $0$, mais ce n'est pas impossible.
• Ne pas avoir la bonne combinaison au loto : probabilité presque égale à $1$, mais ce n'est pas certain.
:::

:::question Une probabilité peut-elle être égale à $\dfrac{7}{4}$ ?
Non : $\dfrac{7}{4}$ est plus grand que $1$. On ne peut pas faire mieux que « certain ».
:::`
      },
      {
        title: '4. Quand toutes les issues ont la même chance',
        content: r`:::definition Équiprobabilité
Les issues sont **équiprobables** si elles ont toutes la même chance de se produire.
:::

L'équiprobabilité ne se démontre pas : on la **suppose**, avec une bonne raison. Un dé est symétrique. Des boules sont **indiscernables au toucher** : la main ne peut pas les reconnaître.

:::propriete
Si les issues sont équiprobables, alors :
$$\text{probabilité} = \frac{\text{issues favorables}}{\text{total des issues}}$$
:::

:::exemple
` + SAC + r`

On tire une boule parmi $8$, dont $2$ vertes. La probabilité d'obtenir une verte se note $P(\text{verte})$ :
$$P(\text{verte}) = \frac{2}{8} = \frac{1}{4}$$
« Ne pas obtenir une verte » est réalisé par $3 + 3 = 6$ boules. Sa probabilité est $\dfrac{6}{8} = \dfrac{3}{4}$.
:::`
      },
      {
        title: '5. Quand les issues n\'ont pas la même chance',
        content: r`Ces deux roues ont trois couleurs. Le rouge a-t-il une chance sur trois à chaque fois ?

` + ROUES + r`

À gauche, oui. À droite, non : le rouge occupe la moitié de la roue.

:::methode Se ramener à des parts égales
On partage la roue en parts égales, puis on compte les parts. À droite, il y a quatre quarts, dont deux rouges : $P(\text{rouge}) = \dfrac{2}{4} = \dfrac{1}{2}$.
:::

:::exemple
Un gobelet lancé tombe debout ou couché. Deux issues, mais rien ne dit qu'elles ont la même chance : on ne peut pas écrire $\dfrac{1}{2}$.
:::`
      },
      {
        title: '6. Comparer des chances',
        content: r`Ce n'est pas le nombre d'issues favorables qui compte, c'est leur **part** dans le total.

:::exemple
Un sac a $2$ boules gagnantes sur $5$. Un autre en a $3$ sur $10$.
$$\frac{2}{5} = \frac{4}{10} \quad \text{et} \quad \frac{4}{10} > \frac{3}{10}$$
Le premier sac est le meilleur, avec moins de boules gagnantes !
:::

Un jeu est **équitable** si tous les joueurs ont la même probabilité de gagner.`
      },
      {
        title: '7. Répéter une expérience',
        content: r`On lance $50$ fois un gobelet et on note les résultats.

| Issue | debout | couché | total |
|---|---|---|---|
| Effectif | $11$ | $39$ | $50$ |
| Fréquence | $0{,}22$ | $0{,}78$ | $1$ |

:::definition
**Fréquence** $=$ effectif $\div$ nombre total d'essais. Pour « debout » : $\dfrac{11}{50} = 0{,}22$.
:::

En recommençant, on aurait d'autres fréquences.

:::propriete Pour aller plus loin
Sur un **grand nombre** d'essais, la fréquence d'un événement est en général proche de sa probabilité.
:::

:::exemple
En $2\,000$ lancers d'une pièce équilibrée, on obtient environ $1\,000$ fois pile. Mais en $10$ lancers, obtenir $7$ fois pile n'a rien d'étonnant.
:::`
      },
      {
        title: '8. Le hasard n\'a pas de mémoire',
        content: r`Le dé du début est tombé trois fois sur $6$, mais il ne s'en souvient pas. Le $6$ garde la même probabilité à chaque lancer : Lou et Tim ont tort tous les deux.

:::attention Et dans un sac ?
Si on **remet** la boule tirée, rien ne change. Si on **ne la remet pas**, on recompte les boules avant le tirage suivant.
:::

:::question Un sac contient $3$ boules rouges et $5$ noires. On tire une noire, on la garde. Quelle est la probabilité que la boule suivante soit rouge ?
Il reste $7$ boules, dont $3$ rouges : la probabilité est $\dfrac{3}{7}$.
:::

:::methode Être certain d'avoir une rouge
On imagine le **pire des cas** : on tire d'abord les $5$ noires. La boule suivante est forcément rouge. Il faut en tirer $6$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une probabilité',
        example: r`Une urne contient $4$ boules bleues et $6$ boules rouges, indiscernables au toucher. On en tire une au hasard. Quelle est la probabilité d'obtenir une bleue ? La donner aussi en pourcentage.`,
        steps: [
          r`**Compter toutes les issues.** $4 + 6 = 10$ boules, que l'on suppose équiprobables.`,
          r`**Compter les issues favorables.** Il y a $4$ boules bleues.`,
          r`**Écrire la fraction.** $P(\text{bleue}) = \dfrac{4}{10} = \dfrac{2}{5}$.`,
          r`**Passer au pourcentage.** $\dfrac{4}{10} = \dfrac{40}{100} = 40\,\%$.`
        ]
      },
      {
        title: 'Méthode : Probabilité avec un dé',
        example: r`On lance un dé équilibré à dix faces, numérotées de $1$ à $10$. Quelle est la probabilité d'obtenir un nombre strictement supérieur à $6$ ?`,
        steps: [
          r`**Écrire la liste des issues favorables.** $7$, $8$, $9$ et $10$. Le $6$ ne convient pas : « strictement ».`,
          r`**Écrire la fraction.** $4$ faces sur $10$ : $P = \dfrac{4}{10} = \dfrac{2}{5}$.`,
          r`**Contrôler.** Ce nombre est entre $0$ et $1$.`
        ]
      },
      {
        title: 'Méthode : Probabilité quand des issues se répètent',
        example: r`On écrit chaque lettre du mot KANGOUROU sur un carton, puis on tire un carton au hasard. Quelle est la probabilité d'obtenir un U ? une voyelle ?`,
        steps: [
          r`**Compter les cartons.** Le mot a $9$ lettres, donc $9$ cartons.`,
          r`**Compter les cartons favorables.** Il y a $2$ cartons U. Les voyelles sont A, O, U, O, U : $5$ cartons.`,
          r`**Écrire les fractions.** $P(\text{U}) = \dfrac{2}{9}$ et $P(\text{voyelle}) = \dfrac{5}{9}$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un nombre à partir d\'une probabilité',
        example: r`Un sac contient des jetons indiscernables au toucher, dont $6$ jaunes. La probabilité de tirer un jaune est $\dfrac{2}{7}$. Combien y a-t-il de jetons ?`,
        steps: [
          r`**Traduire la probabilité.** Il y a $2$ jaunes pour $7$ jetons.`,
          r`**Chercher le multiplicateur.** $6 = 2 \times 3$ : on multiplie en haut et en bas par $3$.`,
          r`**Conclure et vérifier.** $\dfrac{2}{7} = \dfrac{6}{21}$ : il y a $21$ jetons.`
        ]
      },
      {
        title: 'Méthode : Prévoir ou estimer avec une fréquence',
        example: r`Une roue a $5$ secteurs égaux, dont $1$ gagnant. Environ combien de gains peut-on prévoir en $300$ tours ?`,
        steps: [
          r`**Calculer la probabilité.** Un secteur sur cinq : $\dfrac{1}{5}$.`,
          r`**Prendre cette part des essais.** $\dfrac{1}{5} \times 300 = 60$ : on prévoit environ $60$ gains.`,
          r`**Faire l'inverse.** Une autre roue de $5$ secteurs égaux donne $118$ gains en $300$ tours. $118 \div 300 \times 5 \approx 1{,}97$ : elle a sans doute $2$ secteurs gagnants.`
        ]
      }
    ],
    traps: [
      r`Si on trouve une probabilité plus grande que $1$, la fraction est sans doute à l'envers.`,
      r`Avec $2$ boules vertes et $6$ autres, la probabilité n'est pas $\dfrac{2}{6}$. En bas, on compte **toutes** les boules, vertes comprises : $\dfrac{2}{8}$.`,
      r`Après une série de pile, face n'a pas plus de chances de sortir.`
    ],
    recap: [
      r`**Issue** : un résultat possible. Un **événement** est réalisé par certaines issues.`,
      r`Une probabilité est comprise entre $0$ (**impossible**) et $1$ (**certain**).`,
      r`Si toutes les issues ont la même chance : probabilité $=$ issues favorables $\div$ total des issues.`,
      r`Avec beaucoup d'essais, la **fréquence** est proche de la probabilité.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
