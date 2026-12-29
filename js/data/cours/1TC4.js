/**
 * Cours 1TC4 : croissance linéaire, suites arithmétiques et fonctions affines. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L, fleche, point } = window.MathsGenerators.atelierFigures;

  /** Axes gradués d'un dessin : x et y sont des listes de graduations, X et Y les échelles */
  const axes = (X, Y, x, y, nx, ny) => y.map((v) => L(X(0), Y(v), X(x[x.length - 1]) + 8, Y(v), { c: C.gris, w: 0.7 }) + T(X(0) - 7, Y(v) + 5, String(v), { a: 'end', t: 14 })).join('')
    + x.map((v) => L(X(v), Y(0) - 4, X(v), Y(0) + 4) + T(X(v), Y(0) + 20, String(v), { t: 14 })).join('')
    + fleche([X(0), Y(0)], [X(x[x.length - 1]) + 22, Y(0)]) + fleche([X(0), Y(0)], [X(0), Y(y[y.length - 1]) - 20])
    + T(X(x[x.length - 1]) + 16, Y(0) - 9, nx, { t: 15 }) + T(X(0) + 8, Y(y[y.length - 1]) - 12, ny, { a: 'start', t: 15 });

  // L'escalier de la raison : 20, 26, 32, 38, 44
  const X1 = (n) => 62 * n, Y1 = (v) => 190 - 3.6 * v, U = [0, 1, 2, 3, 4].map((n) => [n, 20 + 6 * n]);
  const ESCALIER = fig('Points de coordonnées (0 ; 20), (1 ; 26), (2 ; 32), (3 ; 38) et (4 ; 44). Entre deux points voisins, une marche : on avance de 1 et on monte de 6. Il y a quatre marches entre le premier point et le dernier.',
    axes(X1, Y1, [0, 1, 2, 3, 4], [0, 10, 20, 30, 40], 'n', 'u(n)')
    + U.slice(1).map(([n, v]) => L(X1(n - 1), Y1(v - 6), X1(n), Y1(v - 6), { c: C.orange, w: 2, d: '5 4' }) + L(X1(n), Y1(v - 6), X1(n), Y1(v), { c: C.orange, w: 3 }) + T(X1(n) + 7, Y1(v - 3) + 5, '+ 6', { a: 'start', t: 14, c: C.orange, h: 1 })).join('')
    + U.map(([n, v]) => point([X1(n), Y1(v)], C.bleu)).join(''));

  // Une suite qui descend : 50, 42, 34, 26, 18, 10, sur une droite en pointillés
  const X2 = (n) => 48 * n, Y2 = (v) => 180 - 3 * v;
  const DESCENTE = fig('Points de coordonnées (0 ; 50), (1 ; 42), (2 ; 34), (3 ; 26), (4 ; 18) et (5 ; 10). Ils sont alignés sur une droite qui descend, tracée en pointillés.',
    axes(X2, Y2, [0, 1, 2, 3, 4, 5], [0, 10, 20, 30, 40, 50], 'n', 'u(n)')
    + L(X2(0), Y2(50), X2(5.6), Y2(5.2), { c: C.gris, w: 1.8, d: '5 4' }) + [0, 1, 2, 3, 4, 5].map((n) => point([X2(n), Y2(50 - 8 * n)], C.bleu)).join(''));

  // Degrés Celsius et degrés Fahrenheit
  const X3 = (x) => 5.4 * x, Y3 = (y) => 190 - 1.4 * y;
  const DEGRES = fig('Droite représentant la température en degrés Fahrenheit en fonction de la température en degrés Celsius. Elle coupe l\'axe vertical en 32 et passe par les points (20 ; 68) et (30 ; 86). Entre ces deux points, une marche : on avance de 10 et on monte de 18.',
    axes(X3, Y3, [0, 10, 20, 30, 40], [0, 20, 40, 60, 80, 100], '°C', '°F')
    + L(X3(0), Y3(32), X3(43), Y3(109.4), { c: C.bleu, w: 2.6 })
    + L(X3(20), Y3(68), X3(30), Y3(68), { c: C.orange, w: 2.5 }) + L(X3(30), Y3(68), X3(30), Y3(86), { c: C.orange, w: 2.5 })
    + T(X3(25), Y3(68) + 17, '+ 10', { t: 14, c: C.orange, h: 1 }) + T(X3(30) + 7, Y3(76), '+ 18', { a: 'start', t: 14, c: C.orange, h: 1 })
    + point([X3(0), Y3(32)], C.rouge) + T(9, Y3(32) + 16, 'b = 32', { a: 'start', t: 14, c: C.rouge, h: 1 }) + point([X3(20), Y3(68)], C.bleu) + point([X3(30), Y3(86)], C.bleu));

  // Deux offres de téléphone
  const X4 = (x) => 8 * x, Y4 = (y) => 190 - 0.28 * y;
  const OFFRES = fig('Deux droites. L\'offre Zen part de 120 euros pour 0 mois et monte lentement. L\'offre Libre part de 0 et monte plus vite. Elles se coupent au point (20 ; 400). Avant 20 mois, la droite Libre est en dessous ; après 20 mois, c\'est la droite Zen.',
    axes(X4, Y4, [0, 10, 20, 30], [0, 200, 400, 600], 'mois', 'coût (€)')
    + L(X4(20), Y4(400), X4(20), Y4(0), { c: C.gris, w: 1.8, d: '5 4' })
    + L(X4(0), Y4(120), X4(31), Y4(554), { c: C.bleu, w: 2.6 }) + L(X4(0), Y4(0), X4(31), Y4(620), { c: C.orange, w: 2.6, d: '9 4' })
    + T(X4(5), Y4(190) - 12, 'Zen', { t: 15, c: C.bleu, h: 1 }) + T(X4(10) + 8, Y4(170) + 8, 'Libre', { a: 'start', t: 15, c: C.orange, h: 1 }) + point([X4(20), Y4(400)], C.rouge));

  // Motif en T : 4, 7, 10 carreaux
  const u = 17, carre = (x, y, neuf) => rect(x, y, u, u, { fond: neuf ? C.orange : C.bleu, f: neuf ? 0.5 : 0.25, w: 1.3 });
  const enT = (x, k) => { let s = ''; for (let i = -k; i <= k; i++) s += carre(x + (i + k) * u, 0, k > 1 && Math.abs(i) === k); for (let j = 1; j <= k; j++) s += carre(x + k * u, j * u, k > 1 && j === k); return s + T(x + (2 * k + 1) * u / 2, 88, `étape ${k}`, { t: 15 }); };
  const MOTIF = fig('Trois motifs en forme de T. Étape 1 : 4 carreaux, une ligne de 3 et un carreau dessous. Étape 2 : 7 carreaux, une ligne de 5 et 2 carreaux dessous. Étape 3 : 10 carreaux, une ligne de 7 et 3 carreaux dessous. À chaque étape, on ajoute un carreau à chacun des trois bouts.',
    enT(0, 1) + enT(78, 2) + enT(190, 3));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1TC4'] || {};
  window.MATHS_COURSES['1TC4'] = {
    title: '1TC4 : Croissance linéaire : suites arithmétiques et fonctions affines',
    domain: 'Analyse et Fonctions',
    intro: r`Offre Zen : un téléphone à $120$ €, puis $14$ € par mois. Offre Libre : téléphone offert, puis $20$ € par mois. Laquelle choisir ?

**La question du chapitre :** quand une quantité change toujours **de la même valeur**, comment prévoir la suite, et savoir quand elle franchit un seuil ?`,
    prerequis: [
      { id: '2G3', pour: 'pente d\'une droite, équation réduite' },
      { id: '2A2', pour: 'sens de variation d\'une fonction affine' },
      { id: '1TC1', pour: 'calculer un pourcentage d\'une quantité' }
    ],
    objectives: [
      'Reconnaître une croissance linéaire.',
      'Calculer un terme d\'une suite arithmétique, retrouver sa raison.',
      'Lire une suite ou une fonction affine sur un graphique, donner son sens de variation.',
      'Déterminer une fonction affine à partir de deux valeurs.',
      'Trouver un seuil, comparer deux offres.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître une croissance linéaire',
        content: r`:::definition
Une quantité a une **croissance linéaire** si sa **variation absolue** est la même à chaque étape. Cette variation peut être négative.
:::

:::methode
Les écarts entre valeurs voisines doivent être égaux.
:::

:::exemple
• $40$, $55$, $70$, $85$ : on ajoute toujours $15$. C'est linéaire.
• $200$, puis $+5\,\%$ par an : $200$, $210$, $220{,}5$. Les écarts sont $10$, puis $10{,}5$. Ce n'est pas linéaire (chapitre 1TC6).
:::`
      },
      {
        title: '2. Suite arithmétique : le rang et la valeur',
        content: r`:::definition
On note $u(n)$ la valeur obtenue à l'étape $n$. Le nombre $n$ est le **rang**, $u(n)$ est le **terme**.

La suite $u$ est **arithmétique** de **raison** $r$ si, pour tout entier naturel $n$ :
$$u(n+1) = u(n) + r$$
:::

:::exemple
Une tirelire contient $20$ €. On y ajoute $6$ € chaque semaine. Alors $u(0) = 20$, $u(1) = 26$, $u(2) = 32$ : la suite est arithmétique de raison $6$.
:::

:::question Que veut dire $u(9) = 74$ ?
Après $9$ semaines, il y a $74$ €. Le rang compte les semaines, la valeur les euros.
:::`
      },
      {
        title: '3. Calculer un terme sans passer par tous les autres',
        content: r`Dans la tirelire, chaque marche monte de la raison, $6$.

` + ESCALIER + r`

De $u(0)$ à $u(4)$, on monte $4$ marches : $u(4) = 20 + 4 \times 6 = 44$.

:::propriete Terme de rang $n$
• Départ à $u(0)$ : $u(n) = u(0) + n \times r$.
• Départ à $u(1)$ : $u(n) = u(1) + (n - 1) \times r$.
• D'un rang $p$ à un rang $q$ : $u(q) = u(p) + (q - p) \times r$.
:::

:::demonstration
Du rang $p$ au rang $q$, il y a $q - p$ étapes : on ajoute $q - p$ fois $r$. De $0$ à $n$, on l'ajoute $n$ fois ; de $1$ à $n$, seulement $n - 1$ fois.
:::

:::exemple Retrouver la raison
Si $u(3) = 11$ et $u(7) = 39$, on a ajouté $28$ en $4$ étapes :
$$r = \frac{u(7) - u(3)}{7 - 3} = \frac{28}{4} = 7$$
:::

:::propriete Suite donnée par une formule
Si $u(n) = an + b$ pour tout $n$, alors $u$ est arithmétique, de raison $a$ et de premier terme $u(0) = b$.
:::

:::demonstration
1. On remplace $n$ par $n + 1$ : $u(n+1) = a(n + 1) + b = an + a + b$.
2. On soustrait : $u(n+1) - u(n) = a$.
3. Cet écart ne dépend pas de $n$ : la suite est arithmétique.
:::

:::exemple Intérêts simples
On place $800$ € à $3\,\%$ par an. Les intérêts sont **simples** : calculés chaque année sur la somme de départ. On gagne $0{,}03 \times 800 = 24$ € par an, donc $u(n) = 800 + 24n$.
:::

:::question Quand $n$ double, $u(n)$ double-t-il ?
Non : $u(5) = 920$, mais $u(10) = 1\,040$. Il n'y a proportionnalité que si $u(0) = 0$.
:::`
      },
      {
        title: '4. Sens de variation et représentation graphique',
        content: r`:::propriete
• Si $r > 0$, la suite est **croissante**.
• Si $r < 0$, elle est **décroissante**.
• Si $r = 0$, elle est constante.

Les points $\left(n ; u(n)\right)$ sont **alignés** sur la droite d'équation $y = rx + u(0)$.
:::

:::exemple Lire la raison
` + DESCENTE + r`
La raison est $u(1) - u(0) = 42 - 50 = -8$ : la suite est décroissante.
:::

On ne relie pas les points : la suite n'existe pas entre deux rangs.`
      },
      {
        title: '5. Fonctions affines',
        content: r`Une suite avance par étapes. Une fonction affine décrit une grandeur qui varie **en continu**.

:::definition
Une **fonction affine** s'écrit $f(x) = ax + b$. Sa courbe est une droite de **coefficient directeur** $a$ et d'**ordonnée à l'origine** $b = f(0)$.
:::

:::propriete
• Quand $x$ augmente de $1$, $f(x)$ varie de $a$. Pour $h$ de plus, $f(x)$ varie de $a \times h$.
• Si $x_1 \neq x_2$, avec le même ordre en haut et en bas :
$$a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}$$
• Le signe de $a$ donne le sens de variation, comme celui de $r$ pour une suite.
:::

:::exemple Degrés Celsius et Fahrenheit
` + DEGRES + r`
La droite coupe l'axe vertical en $32$ : $b = 32$. Pour $10$ de plus en $x$, on monte de $18$ : $a = \dfrac{18}{10} = 1{,}8$. Ainsi $f(x) = 1{,}8x + 32$.
:::

:::question S'il fait $10$ °C de plus, faut-il ajouter $32$ en °F ?
Non : $32$ est la valeur pour $0$ °C. La hausse est de $1{,}8 \times 10 = 18$ °F.
:::

:::exemple Impôt par tranches (barème simplifié)
On paie $0\,\%$ jusqu'à $10\,000$ €, $10\,\%$ sur la partie entre $10\,000$ € et $30\,000$ €, $30\,\%$ sur la partie au-delà. Pour un revenu de $40\,000$ € :
$$0{,}10 \times 20\,000 + 0{,}30 \times 10\,000 = 5\,000$$
Le **taux marginal** (dernière tranche atteinte) est $30\,\%$. Le **taux moyen** est $\dfrac{5\,000}{40\,000} = 12{,}5\,\%$. L'impôt est une fonction **affine par morceaux**.
:::`
      },
      {
        title: '6. Franchir un seuil',
        content: r`Dans la tirelire, $u(n) = 20 + 6n$.

:::exemple Atteindre ou dépasser ?
| On cherche | On résout | Premier rang |
|---|---|---|
| **atteindre** $80$ € | $20 + 6n \geqslant 80$, soit $n \geqslant 10$ | $10$ |
| **dépasser** $80$ € | $20 + 6n > 80$, soit $n > 10$ | $11$ |
:::

:::methode Avec Python
La boucle tourne **tant que le but n'est pas atteint**. Ici, dépasser $80$ :
` + '```python\nu = 20\nn = 0\nwhile u <= 80:\n    u = u + 6\n    n = n + 1\nprint(n)   # affiche 11\n```' + r`
Si on connaît le nombre d'étapes : **for k in range(9)** répète $9$ fois.
:::

:::attention Un modèle a ses limites
Un chêne ne grandit pas de $30$ cm par an pendant mille ans.
:::`
      },
      {
        title: '7. Comparer deux offres',
        content: r`Après $x$ mois, l'offre Zen coûte $f(x) = 14x + 120$ et l'offre Libre $g(x) = 20x$.

` + OFFRES + r`

La droite la plus **basse** donne l'offre la moins chère : Libre avant $20$ mois, Zen après. Par le calcul, on résout $14x + 120 < 20x$.

En économie, l'offre et la demande sont égales au **prix d'équilibre** : on résout $f(x) = g(x)$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un terme d\'une suite arithmétique',
        example: r`Une citerne contient $35$ hL. On en prélève $4$ hL chaque semaine. Calculer $u(8)$, le volume après $8$ semaines.`,
        steps: [
          r`**Reconnaître la suite.** $u$ est arithmétique, avec $u(0) = 35$ et $r = -4$.`,
          r`**Écrire le terme de rang n.** $u(n) = 35 - 4n$.`,
          r`**Calculer et conclure.** $u(8) = 35 - 4 \times 8 = 3$ : il reste $3$ hL.`
        ]
      },
      {
        title: 'Méthode : Compter les carreaux d\'un motif',
        example: r`Combien de carreaux à l'étape $20$ ?

` + MOTIF,
        steps: [
          r`**Compter les premières étapes.** $4$, $7$, $10$ carreaux : on en ajoute $3$ à chaque fois.`,
          r`**Écrire le terme de rang n.** Le départ est $u(1) = 4$, donc $u(n) = 4 + 3(n - 1)$.`,
          r`**Calculer et conclure.** $u(20) = 4 + 3 \times 19 = 61$ carreaux.`
        ]
      },
      {
        title: 'Méthode : Déterminer une fonction affine à partir de deux valeurs',
        example: r`Un abonnement coûte $f(x) = ax + b$ euros pour $x$ séances, avec $f(4) = 38$ et $f(10) = 68$. Déterminer $a$ et $b$.`,
        steps: [
          r`**Calculer le coefficient directeur.** $a = \dfrac{68 - 38}{10 - 4} = \dfrac{30}{6} = 5$.`,
          r`**Calculer l'ordonnée à l'origine.** $f(4) = 5 \times 4 + b = 38$, donc $b = 18$.`,
          r`**Vérifier avec l'autre valeur.** $f(10) = 5 \times 10 + 18 = 68$.`,
          r`**Interpréter.** $18$ € de frais fixes, puis $5$ € par séance.`,
          r`**Retrouver x.** Pour $93$ €, on résout $5x + 18 = 93$ : $x = 15$ séances.`
        ]
      },
      {
        title: 'Méthode : Déterminer un seuil',
        example: r`Une médiathèque compte $1\,200$ inscrits en 2026 et en gagne $45$ par an. En quelle année dépassera-t-elle $2\,000$ inscrits ?`,
        steps: [
          r`**Modéliser.** Avec $u(0)$ pour 2026, $u(n) = 1\,200 + 45n$.`,
          r`**Résoudre l'inéquation.** $45n > 800$, donc $n > \dfrac{800}{45} \approx 17{,}8$.`,
          r`**Prendre le plus petit entier.** $n = 18$, car $u(17) = 1\,965$ et $u(18) = 2\,010$.`,
          r`**Traduire en année.** $2026 + 18 = 2044$. Si 2026 est le rang $1$, le rang $n$ est l'année $2025 + n$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux offres',
        example: r`Offre 1 : $13$ € par entrée. Offre 2 : une carte à $32$ €, puis $8$ € par entrée. À partir de combien d'entrées l'offre 2 est-elle la moins chère ?`,
        steps: [
          r`**Écrire les deux coûts.** $f(x) = 13x$ et $g(x) = 8x + 32$.`,
          r`**Résoudre l'inéquation.** $8x + 32 < 13x$ donne $32 < 5x$, donc $x > 6{,}4$.`,
          r`**Conclure et contrôler.** L'offre 2 est la moins chère à partir de $7$ entrées : $91$ € et $88$ €.`
        ]
      }
    ],
    traps: [
      r`$u(12)$ n'est pas $12$ fois la raison : on part de $u(0)$, puis on ajoute $12$ fois la raison.`,
      r`Linéaire ne veut pas dire proportionnel : avec des frais fixes, le double de séances ne coûte pas le double.`,
      r`Si la suite diminue, $35 - 4n < 10$ donne $25 < 4n$ : on déplace $4n$ pour ne pas diviser par un nombre négatif.`
    ],
    recap: [
      r`**Croissance linéaire** : on ajoute la même valeur à chaque étape.`,
      r`**Suite arithmétique** : $u(n+1) = u(n) + r$. Alors $u(n) = u(0) + nr$, ou $u(n) = u(1) + (n - 1)r$.`,
      r`**Raison** : l'écart des valeurs divisé par l'écart des rangs.`,
      r`**Fonction affine** : $f(x) = ax + b$, avec $b = f(0)$ et $a$ la variation pour une unité.`,
      r`Le **signe** de $r$ ou de $a$ donne le sens de variation.`,
      r`**Seuil** : résoudre l'inéquation, puis prendre le plus petit entier qui convient.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
