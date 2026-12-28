/**
 * Cours 2S3 : fluctuation d'échantillonnage, loi des grands nombres, simulation. Format : README, « Cours ». Contenu original.
 * Une seule barre oblique inverse dans les formules ; ‹…› encadre un mot de code ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Les tirages des figures ont été simulés une fois, puis recopiés : la page est toujours la même.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/‹([^›]*)›/g, '`$1`');
  const py = (...l) => '\n\n' + ['```python', ...l, '```'].join('\n') + '\n\n';
  const { C, fig, rect, cercle, ligne, T, L } = window.MathsGenerators.atelierFigures;

  // Trente échantillons de chaque taille, pièce équilibrée
  const NUAGES = [
    [10, '4,3,9,6,7,7,5,4,7,4,6,7,7,7,5,8,3,7,7,4,6,5,8,3,3,6,2,4,8,5'],
    [100, '49,51,56,48,50,56,57,48,53,52,46,53,53,54,53,47,51,50,52,53,53,60,57,45,50,49,54,42,52,58'],
    [1000, '516,501,498,497,495,498,522,506,516,508,509,476,512,520,504,510,506,527,506,495,488,506,473,520,501,483,487,497,506,522']
  ].map(([n, s]) => [n, s.split(',').map((k) => k / n)]);
  const NUAGE = fig('Trois nuages de points, sur un axe des fréquences gradué de 0 à 1. Chaque point est la fréquence de Pile d\'un échantillon simulé ; il y a 30 points par nuage. Taille 10 : les points vont de 0,2 à 0,9. Taille 100 : ils vont de 0,42 à 0,60. Taille 1 000 : ils sont tous serrés autour de 0,5, de 0,473 à 0,527.',
    (() => {
      const X = (f) => 20 + 290 * f, col = [C.orange, C.violet, C.bleu];
      return L(X(0.5), 14, X(0.5), 228, { c: C.gris, d: '5 4', w: 1.5 })
        + NUAGES.map(([n, F], i) => T(X(0), 18 + 74 * i, n === 1000 ? 'n = 1 000' : `n = ${n}`, { a: 'start', t: 14, g: 700, c: col[i] })
          + F.map((f, j) => cercle(X(f), 26 + 74 * i + (j % 10) * 4.4, 3.4, { fond: col[i], f: 0.55, c: col[i], w: 0.8 })).join('')).join('')
        + L(X(0), 228, X(1), 228, { w: 1.6 }) + [0, 0.25, 0.5, 0.75, 1].map((v) => L(X(v), 223, X(v), 233, { w: 1.4 }) + T(X(v), 249, String(v).replace('.', ','), { t: 13 })).join('');
    })());

  // Fréquence de Pile au fil de 500 lancers, deux séries
  const RANGS = [5, 10, 15, 20, 30, 40, 50, 60, 80, 100, 120, 140, 160, 180, 200, 225, 250, 275, 300, 325, 350, 375, 400, 425, 450, 475, 500];
  const S1 = [3, 7, 10, 12, 15, 20, 25, 27, 34, 40, 50, 60, 75, 88, 95, 107, 118, 125, 140, 152, 166, 184, 195, 209, 223, 235, 247];
  const S2 = [2, 5, 9, 12, 13, 18, 22, 31, 42, 53, 63, 72, 84, 95, 106, 116, 127, 139, 152, 161, 178, 187, 206, 215, 227, 242, 255];
  const STABLE = fig('Deux séries de 500 lancers d\'une pièce : fréquence de Pile en fonction du nombre de lancers. La première, en trait plein, part de 0,6, monte à 0,7, descend à 0,4 après 100 lancers et finit à 0,49. La seconde, en pointillés, part de 0,4, monte à 0,6, et finit à 0,51. Une ligne horizontale marque la probabilité 0,5.',
    (() => {
      const X = (n) => 34 + 0.56 * n, Y = (f) => 200 - 260 * (f - 0.2);
      return [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8].map((v) => L(X(0), Y(v), X(500), Y(v), { c: v === 0.5 ? C.encre : C.gris, w: v === 0.5 ? 1.8 : 0.5 }) + T(28, Y(v) + 5, String(v).replace('.', ','), { a: 'end', t: 13 })).join('')
        + [0, 100, 200, 300, 400, 500].map((v) => L(X(v), 200, X(v), 205, { w: 1.4 }) + T(X(v), 221, v, { t: 13 })).join('') + L(X(0), 200, X(500), 200, { w: 1.6 })
        + ligne(RANGS.map((n, i) => [X(n), Y(S1[i] / n)]), { c: C.bleu, w: 2.4 }) + ligne(RANGS.map((n, i) => [X(n), Y(S2[i] / n)]), { c: C.orange, w: 2.4, d: '6 4' })
        + T(X(250), 240, 'nombre de lancers', { t: 13 });
    })());

  // Vingt-cinq échantillons de taille 100, p = 0,3
  const B = [37, 30, 26, 29, 23, 35, 32, 31, 36, 25, 32, 38, 37, 26, 41, 35, 36, 33, 27, 33, 27, 33, 32, 30, 31];
  const BANDE = fig('Fréquences de 25 échantillons de taille 100, avec p = 0,3. Une bande colorée va de 0,2 à 0,4. 24 points sont dans la bande ; un seul, le quinzième, est au-dessus, à 0,41.',
    (() => {
      const X = (i) => 40 + 11 * i, Y = (f) => 170 - 400 * (f - 0.1);
      return rect(34, Y(0.4), 278, Y(0.2) - Y(0.4), { fond: C.bleu, f: 0.14, w: 0 })
        + [0.1, 0.2, 0.3, 0.4, 0.5].map((v) => L(34, Y(v), 312, Y(v), { c: v === 0.3 ? C.encre : C.gris, w: v === 0.3 ? 1.8 : 0.6 }) + T(28, Y(v) + 5, String(v).replace('.', ','), { a: 'end', t: 13 })).join('')
        + B.map((k, i) => (Math.abs(k - 30) <= 10 ? cercle(X(i), Y(k / 100), 4, { fond: C.bleu, f: 1, w: 0 }) : cercle(X(i), Y(k / 100), 5, { c: C.rouge, w: 2.2 }))).join('')
        + T(173, 190, '25 échantillons', { t: 13 });
    })());

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2S3'] || {};
  window.MATHS_COURSES['2S3'] = {
    title: '2S3 : Fluctuation d\'échantillonnage, loi des grands nombres et simulation en Python',
    domain: 'Algorithmique et Programmation',
    intro: r`Lina lance une pièce $10$ fois : elle obtient $7$ Pile. Karim en lance une autre $1\,000$ fois : il obtient $700$ Pile. La fréquence est la même, $0{,}7$, mais une seule de ces pièces est vraiment suspecte.

**La question du chapitre :** que nous apprend une expérience répétée, et quand peut-on se fier à ce qu'on a observé ?

Les parties $6$ à $8$ (estimer, décider) sont là **pour aller plus loin**.`,
    prerequis: [
      { id: '2S2', pour: 'calculer une probabilité, choisir un modèle' },
      { id: '2N3', pour: 'écart entre deux nombres, noté $|f - p|$' },
      { id: '2S4', pour: 'boucle « for », instruction « if », fonction en Python' }
    ],
    objectives: [
      'Calculer une fréquence observée, y compris en réunissant plusieurs échantillons.',
      'Expliquer la fluctuation d\'échantillonnage et la loi des grands nombres.',
      'Écrire une condition Python qui simule un hasard donné.',
      'Lire et compléter une fonction qui simule un échantillon.',
      'Pour aller plus loin : estimer une probabilité ou une proportion.',
      'Pour aller plus loin : comparer $|f - p|$ à $\\frac{1}{\\sqrt{n}}$, décider.'
    ],
    keyPoints: [
      {
        title: '1. Échantillon et fréquence observée',
        content: r`:::definition
On répète $n$ fois, dans les mêmes conditions et de façon indépendante, une expérience à deux issues : succès ou échec. Les $n$ résultats forment un **échantillon de taille $n$**.

La **fréquence observée** du succès est :
$$f = \frac{\text{nombre de succès}}{n}$$
:::

Dans l'autre sens, le nombre de succès est $f \times n$.

:::exemple
Un bouchon lancé $40$ fois tombe $14$ fois à l'endroit : $f = \dfrac{14}{40} = 0{,}35$.
:::

:::attention La fréquence n'est pas la probabilité
La **probabilité** $p$ est un nombre fixe, donné par le modèle. La **fréquence** $f$ se calcule après l'expérience : elle change si on recommence.
:::

:::question On relance ce bouchon $160$ fois : $72$ succès, soit $f = 0{,}45$. Quelle est la fréquence sur l'ensemble ?
Pas $0{,}4$, la moyenne des deux : les tailles sont différentes. On réunit les lancers : $\dfrac{14 + 72}{40 + 160} = \dfrac{86}{200} = 0{,}43$.
:::`
      },
      {
        title: '2. La fréquence fluctue',
        content: r`:::definition Fluctuation d'échantillonnage
Des échantillons de même taille, pour la même expérience, donnent des fréquences différentes. C'est la **fluctuation d'échantillonnage**.
:::

On a simulé des lancers d'une pièce équilibrée, avec $30$ échantillons de chaque taille. Chaque point est la fréquence de Pile d'un échantillon.

` + NUAGE + r`

Les points entourent toujours $0{,}5$. Mais **plus l'échantillon est grand, plus ils sont serrés**.

:::exemple Les pièces de Lina et de Karim
• Avec $10$ lancers, plusieurs points du premier nuage atteignent $0{,}7$ : c'est banal.
• Avec $1\,000$ lancers, tous les points sont entre $0{,}47$ et $0{,}53$ : obtenir $0{,}7$ est très suspect.
:::`
      },
      {
        title: '3. La loi des grands nombres',
        content: r`:::propriete Loi des grands nombres (admise)
Lorsque $n$ est grand, sauf exception, la fréquence observée est **proche** de la probabilité.
:::

Voici la fréquence de Pile au fil des lancers, pour deux séries de $500$ lancers.

` + STABLE + r`

Après de grands écarts, les courbes se stabilisent près de $0{,}5$.

:::exemple Prévoir un effectif
On lance $900$ fois un dé équilibré. La fréquence du $6$ sera sans doute proche de $\dfrac{1}{6}$. On s'attend donc à **environ** $900 \times \dfrac{1}{6} = 150$ fois le $6$, mais pas exactement.
:::

:::question Après $5$ Pile de suite, Face a-t-elle plus de chances de sortir ?
Non : la pièce n'a pas de mémoire. La probabilité reste $\dfrac{1}{2}$. Les $5$ Pile ne sont pas compensés : ils pèsent de moins en moins dans un total qui grandit.
:::`
      },
      {
        title: '4. Simuler un hasard en Python',
        content: r`Le module ‹random› fournit deux fonctions.

| Appel | Résultat |
|---|---|
| ‹random()› | un nombre au hasard dans $[0 ; 1[$ |
| ‹randint(a, b)› | un entier au hasard de $a$ à $b$, **bornes comprises** |

:::propriete Simuler un succès de probabilité $p$
La condition ‹random() < p› est vraie avec la probabilité $p$ : c'est la longueur de l'intervalle $[0 ; p[$.
:::

:::exemple
• Une joueuse réussit $65\,\%$ de ses tirs : ‹random() < 0.65›.
• Un dé donne au moins $5$ : ‹randint(1, 6) >= 5›, vrai pour $2$ faces sur $6$.
• ‹randint(3, 9)› peut renvoyer $9 - 3 + 1 = 7$ entiers, chacun avec la probabilité $\dfrac{1}{7}$.
• Une face paire : ‹randint(1, 6) % 2 == 0› (le reste de la division par $2$ est nul).
:::`
      },
      {
        title: '5. Une fonction qui simule un échantillon',
        content: r`Cette fonction simule $n$ tirs de la joueuse et renvoie la fréquence des tirs réussis.` + py('from random import random', '', 'def frequence(n):', '    c = 0', '    for i in range(n):', '        if random() < 0.65:', '            c = c + 1', '    return c / n') + r`Le **compteur** ‹c› part de $0$, avant la boucle. Chaque tour simule un tir : s'il est réussi, ‹c› augmente de $1$. Après la boucle, on divise le nombre de succès par $n$.

:::exemple Dérouler à la main
Pour $n = 4$, ‹random()› donne $0{,}81$ ; $0{,}12$ ; $0{,}64$ ; $0{,}70$. Deux de ces nombres sont inférieurs à $0{,}65$ : ‹c› vaut $2$, et la fonction renvoie $0{,}5$.
:::`
      },
      {
        title: '6. Pour aller plus loin : estimer ce qu\'on ne connaît pas',
        content: r`:::propriete Principe de l'estimation
Quand une probabilité est inconnue, on l'**estime** par la fréquence observée sur un grand échantillon. De même, une proportion dans une population s'estime par la fréquence dans un échantillon **choisi au hasard**.
:::

:::exemple Un modèle pour le bouchon
Sur $5\,000$ lancers, il tombe $2\,150$ fois à l'endroit. On choisit le modèle $p = \dfrac{2\,150}{5\,000} = 0{,}43$ : une hypothèse raisonnable.
:::

:::exemple Une population
Parmi $150$ abonnés tirés au sort, $48$ lisent sur leur téléphone : $f = 0{,}32$. Sur $6\,000$ abonnés, on estime leur nombre à environ $0{,}32 \times 6\,000 = 1\,920$.
:::

:::question On interroge $500$ personnes à la sortie d'un stade. Peut-on estimer la part des sportifs de la ville ?
Non : l'échantillon n'est pas pris au hasard. Les sportifs y sont trop nombreux.
:::`
      },
      {
        title: '7. Pour aller plus loin : simuler de nombreux échantillons',
        content: r`La fréquence est-elle souvent proche de $p$ ? On simule $N$ échantillons de taille $n$, et on compte ceux où l'écart $|f - p|$ est au plus $\dfrac{1}{\sqrt{n}}$.

Ici, ‹frequence(n, p)› est la fonction de la partie 5, avec $p$ à la place de $0{,}65$, et ‹abs(f - p)› calcule l'écart.` + py('from math import sqrt', '', 'def proches(N, n, p):', '    d = 0', '    for k in range(N):', '        f = frequence(n, p)', '        if abs(f - p) <= 1 / sqrt(n):', '            d = d + 1', '    return d / N') + r`:::exemple
$N = 25$, $n = 100$ et $p = 0{,}3$. Comme $\dfrac{1}{\sqrt{100}} = 0{,}1$, on compte les points entre $0{,}2$ et $0{,}4$.
:::

` + BANDE + r`

$24$ points sur $25$ sont dans la bande : la proportion est $\dfrac{24}{25} = 0{,}96$.

:::propriete Ce qu'on observe (admis)
Pour $n$ assez grand, l'écart $|f - p|$ est au plus $\dfrac{1}{\sqrt{n}}$ dans environ $95\,\%$ des échantillons, ou plus.
:::`
      },
      {
        title: '8. Pour aller plus loin : décider',
        content: r`L'intervalle $\left[p - \dfrac{1}{\sqrt{n}} ; p + \dfrac{1}{\sqrt{n}}\right]$ s'appelle l'**intervalle de fluctuation à $95\,\%$**. Son amplitude est $\dfrac{2}{\sqrt{n}}$. Conditions : $n \ge 25$ et $0{,}2 \le p \le 0{,}8$.

• Une fréquence observée **hors** de l'intervalle est inhabituelle : on rejette le modèle, avec un risque d'erreur d'environ $5\,\%$.
• **Dans** l'intervalle, elle est compatible avec $p$ : on ne rejette pas le modèle.

:::exemple Choisir une taille d'échantillon
On veut $\dfrac{1}{\sqrt{n}} \le 0{,}04$, donc $\sqrt{n} \ge \dfrac{1}{0{,}04} = 25$, soit $n \ge 625$. Pour un écart deux fois plus petit, il faut **quatre** fois plus d'individus.
:::

:::question Être dans l'intervalle prouve-t-il que le modèle est juste ?
Non. Une pièce à peine truquée peut y être.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Simuler une expérience aléatoire avec une fonction Python',
        example: r`On lance deux dés équilibrés. Écrire une fonction qui donne la fréquence de la somme $7$ sur $n$ lancers.`,
        steps: [
          r`**Simuler une seule expérience.** Chaque dé est un appel ‹randint(1, 6)›.`,
          r`**Répéter et compter.**` + py('from random import randint', '', 'def frequence_sept(n):', '    c = 0', '    for i in range(n):', '        a = randint(1, 6)', '        b = randint(1, 6)', '        if a + b == 7:', '            c = c + 1', '    return c / n'),
          r`**Comparer au modèle.** Le tableau des deux dés a $36$ cases, dont $6$ de somme $7$. Pour $n$ grand, la fréquence est, sauf exception, proche de $\dfrac{6}{36} = \dfrac{1}{6}$.`
        ]
      },
      {
        title: 'Méthode : Lire un programme de simulation',
        example: r`Que représente le nombre affiché ? De quelle valeur est-il proche ?` + py('from random import randint', 'c = 0', 'for i in range(5000):', '    if randint(1, 8) <= 3:', '        c = c + 1', 'print(c / 5000)'),
        steps: [
          r`**Lire la condition.** Elle simule un dé à $8$ faces qui donne $1$, $2$ ou $3$ : le succès a pour probabilité $\dfrac{3}{8}$.`,
          r`**Lire la boucle.** L'échantillon est de taille $5\,000$.`,
          r`**Lire ce qui est affiché.** ‹c› est un nombre de succès. ‹c / 5000› est une **fréquence** observée.`,
          r`**Conclure.** Ce nombre change à chaque exécution. Il est, sauf exception, proche de $\dfrac{3}{8} = 0{,}375$.`
        ]
      },
      {
        title: 'Méthode : Estimer à partir d\'un échantillon (pour aller plus loin)',
        example: r`Une forêt compte $8\,000$ arbres. Deux équipes en examinent au hasard : $60$ arbres, dont $9$ malades, puis $140$ arbres, dont $27$ malades. Estimer le nombre d'arbres malades.`,
        steps: [
          r`**Réunir les échantillons.** $60 + 140 = 200$ arbres, dont $9 + 27 = 36$ malades.`,
          r`**Calculer la fréquence observée.** $f = \dfrac{36}{200} = 0{,}18$.`,
          r`**Étendre à la population.** $0{,}18 \times 8\,000 = 1\,440$.`,
          r`**Conclure.** Il y a **environ** $1\,440$ arbres malades.`
        ]
      },
      {
        title: 'Méthode : Compter les échantillons où $f$ est proche de $p$ (pour aller plus loin)',
        example: r`Pour $p = 0{,}6$, huit échantillons de taille $400$ donnent : $0{,}58$ ; $0{,}61$ ; $0{,}66$ ; $0{,}595$ ; $0{,}63$ ; $0{,}57$ ; $0{,}56$ ; $0{,}62$. Dans quelle proportion a-t-on $|f - p| \le \dfrac{1}{\sqrt{n}}$ ?`,
        steps: [
          r`**Calculer l'écart permis.** $\dfrac{1}{\sqrt{400}} = 0{,}05$.`,
          r`**Trouver les bornes.** $0{,}6 - 0{,}05 = 0{,}55$ et $0{,}6 + 0{,}05 = 0{,}65$.`,
          r`**Compter.** Seule $0{,}66$ est hors de $[0{,}55 ; 0{,}65]$ : il en reste $7$.`,
          r`**Diviser par le nombre d'échantillons.** $\dfrac{7}{8} = 0{,}875$. On divise par $N = 8$, et non par $n = 400$.`
        ]
      },
      {
        title: 'Méthode : Prendre une décision à l\'aide d\'un échantillon (pour aller plus loin)',
        example: r`Une pièce lancée $400$ fois donne $228$ Pile. Peut-on la croire équilibrée ?`,
        steps: [
          r`**Énoncer le modèle.** Pièce équilibrée : $p = 0{,}5$. On a bien $n \ge 25$ et $0{,}2 \le p \le 0{,}8$.`,
          r`**Calculer l'intervalle.** $\dfrac{1}{\sqrt{400}} = 0{,}05$, donc $[0{,}45 ; 0{,}55]$.`,
          r`**Situer la fréquence observée.** $f = \dfrac{228}{400} = 0{,}57$ : elle est hors de l'intervalle.`,
          r`**Décider.** On rejette le modèle « pièce équilibrée », avec un risque d'erreur d'environ $5\,\%$. Avec $210$ Pile, $f = 0{,}525$ : on ne pourrait pas le rejeter.`
        ]
      }
    ],
    traps: [
      r`« J'ai obtenu $f = 0{,}7$, donc $p = 0{,}7$ » : non. Sur un petit échantillon, de grands écarts entre $f$ et $p$ sont normaux.`,
      r`On ne fait pas la moyenne de deux fréquences quand les tailles sont différentes : on réunit les échantillons.`,
      r`‹randint(1, 6)› peut renvoyer $6$, alors que ‹range(1, 6)› s'arrête à $5$.`,
      r`‹c = 0› se place **avant** la boucle, sinon le compteur repart de $0$ à chaque tour.`,
      r`Ne pas confondre $n$, la **taille** d'un échantillon, et $N$, le **nombre** d'échantillons.`
    ],
    recap: [
      r`**Fréquence observée** : $f = \dfrac{\text{nombre de succès}}{n}$. Elle fluctue d'un échantillon à l'autre.`,
      r`**Loi des grands nombres** : lorsque $n$ est grand, sauf exception, $f$ est proche de $p$.`,
      r`‹random() < p› est vrai avec la probabilité $p$. ‹randint(a, b)› renvoie un entier de $a$ à $b$, bornes comprises.`,
      r`**Pour aller plus loin** : on **estime** $p$ par la fréquence sur un grand échantillon pris au hasard. L'écart $|f - p|$ est au plus $\dfrac{1}{\sqrt{n}}$ dans environ $95\,\%$ des cas.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
