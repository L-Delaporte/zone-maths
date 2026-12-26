/**
 * Cours Org2 : statistiques. Format : README, « Cours ». Contenu original.
 * Fil du chapitre : une soirée pizza. Deux livreurs ont la même durée moyenne ; quinze invités comptent leurs parts.
 * Sur les figures : en rouge la médiane, en vert l'étendue, en pointillés la moyenne.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes (formules de tableur : chaînes ordinaires).
 */
(function () {
  const r = String.raw;
  const { C, T, L, rect, cercle, polygone, fleche, fig } = window.MathsGenerators.atelierFigures;

  // Quinze invités, rangés et numérotés : 3, 6, 4, 1 et 1 invités ont mangé 1, 2, 3, 4 et 5 parts
  const rangs = () => {
    let k = 0, s = '';
    [3, 6, 4, 1, 1].forEach((n, i) => {
      const x = 54 * i;
      for (let j = 1; j <= n; j++) { const m = ++k === 8; s += rect(x, -26 * j, 36, 23, { fond: m ? C.rouge : C.bleu, f: m ? 1 : 0.18, c: m ? C.rouge : C.bleu, w: 1.5 }) + T(x + 18, -26 * j + 16, k, { t: 13, c: m ? C.fond : C.encre }); }
      s += T(x + 18, 18, i + 1);
    });
    return fig('Diagramme en barres formé de 15 carrés empilés, un par invité, numérotés de 1 à 15. Pour 1 part : les invités 1 à 3. Pour 2 parts : 4 à 9. Pour 3 parts : 10 à 13. Pour 4 parts : 14. Pour 5 parts : 15. Le carré 8, celui du milieu, est rouge : il est dans la colonne 2 parts.',
      s + L(-8, 1, 262, 1) + T(127, 37, 'nombre de parts', { t: 13, c: C.gris }));
  };

  // Les dix livraisons de Nino et de Rosa, en minutes : même moyenne, 30
  const livraisons = () => {
    const X = (t) => 3.3 * t;
    const serie = (y, nom, valeurs, me) => {
      const deja = {}, a = Math.min(...valeurs), b = Math.max(...valeurs), court = b - a < 20;
      return T(0, y - 22, nom, { a: 'start', t: 16, g: 700 }) + L(0, y, X(90), y, { c: C.gris, w: 1.2 })
        + valeurs.map((v) => { deja[v] = (deja[v] || 0) + 1; return cercle(X(v), y + 5 - 11.5 * deja[v], 4.8, { fond: C.bleu, f: 1, c: C.bleu, w: 0 }); }).join('')
        + polygone([[X(me), y + 2], [X(me) - 6, y + 13], [X(me) + 6, y + 13]], { fond: C.rouge, f: 1, c: C.rouge, w: 1 }) + T(X(me) - 11, y + 14, `médiane ${String(me).replace('.', ',')}`, { a: 'end', t: 13, c: C.rouge })
        + fleche([X((a + b) / 2), y + 29], [X(a) - 4, y + 29], { c: C.vert }) + fleche([X((a + b) / 2), y + 29], [X(b) + 4, y + 29], { c: C.vert })
        + T(court ? X(b) + 12 : X((30 + b) / 2), court ? y + 34 : y + 22, `étendue ${b - a}`, { a: court ? 'start' : 'middle', t: 13, c: C.vert });
    };
    let s = L(X(30), -78, X(30), 146, { w: 1.8, d: '5 5' }) + T(X(30), -84, 'moyenne 30', { t: 13 });
    s += serie(0, 'Nino', [25, 25, 30, 30, 30, 30, 30, 30, 35, 35], 30) + serie(92, 'Rosa', [15, 15, 20, 20, 20, 25, 25, 30, 50, 80], 22.5);
    s += L(0, 146, X(90), 146); for (let t = 0; t <= 90; t += 10) s += L(X(t), 146, X(t), 151, { w: 1.6 }) + T(X(t), 166, t, { t: 12 });
    return fig('Deux nuages de points sur un même axe, de 0 à 90 minutes. Nino : 2 points à 25, 6 points à 30, 2 points à 35 ; médiane 30, étendue 10. Rosa : 2 points à 15, 3 points à 20, 2 points à 25, 1 point à 30, 1 point à 50, 1 point à 80 ; médiane 22,5, étendue 65. Une ligne verticale en pointillés marque la moyenne, 30, commune aux deux.',
      s + T(X(90), 182, 'durée (en min)', { a: 'end', t: 12, c: C.gris }));
  };

  // Histogramme à classes de même amplitude
  const histo = (bornes, effectifs, pas, u, axeX, axeY) => {
    const w = 60, haut = Math.ceil(Math.max(...effectifs) / pas) * pas; let s = '';
    for (let y = 0; y <= haut; y += pas) s += L(0, -y * u, w * effectifs.length, -y * u, { c: C.gris, w: 0.5 }) + T(-8, -y * u + 4, y, { t: 12, a: 'end' });
    effectifs.forEach((n, i) => { s += rect(w * i, -n * u, w, n * u, { fond: C.bleu, f: 0.35, c: C.bleu, w: 1.8 }); });
    bornes.forEach((b, i) => { s += T(w * i, 18, b, { t: 13 }); });
    return fig(`Histogramme, ${axeY} selon la ${axeX}. ${effectifs.map((n, i) => `De ${bornes[i]} à ${bornes[i + 1]} : ${n}`).join('. ')}.`,
      s + L(0, 0, w * effectifs.length, 0) + T(-20, -haut * u - 14, axeY, { a: 'start', t: 12, c: C.gris }) + T(w * effectifs.length, 36, axeX, { a: 'end', t: 12, c: C.gris }));
  };

  // Les mêmes ventes, avec deux axes : 400 pizzas en mai, 420 en juin
  const ventes = () => {
    const panneau = (x, min, pas, u) => {
      let s = ''; for (let y = min; y <= 420; y += pas) s += L(x, (min - y) * u, x + 104, (min - y) * u, { c: C.gris, w: 0.5 }) + T(x - 6, (min - y) * u + 4, y, { t: 12, a: 'end' });
      return s + [['mai', 400], ['juin', 420]].map(([m, v], i) => rect(x + 12 + 46 * i, (min - v) * u, 34, (v - min) * u, { fond: C.bleu, f: 0.55, c: C.bleu, w: 1.4 }) + T(x + 29 + 46 * i, 18, m, { t: 13 })).join('') + L(x, 0, x + 104, 0) + T(x + 48, -128, `axe à partir de ${min}`, { t: 13, g: 700 });
    };
    return fig('Deux diagrammes en barres des mêmes ventes : 400 pizzas en mai, 420 en juin. À gauche, l\'axe vertical commence à 390 : la barre de juin est trois fois plus haute que celle de mai. À droite, l\'axe commence à 0 : les deux barres ont presque la même hauteur.', panneau(0, 390, 10, 3.6) + panneau(170, 0, 100, 0.257));
  };

  // Feuille de tableur
  const FEUILLE = (() => {
    const lignes = [['Parts', 1, 2, 3, 4, 5], ['Effectif', 3, 6, 4, 1, 1], ['Produit', 3, 12, 12, 4, 5]], X = [0, 24, 96, 137, 178, 219, 260, 301]; let s = '';
    for (let j = 0; j < 6; j++) s += rect(X[j + 1], 0, X[j + 2] - X[j + 1], 21, { fond: C.gris, f: 0.25, c: C.gris, w: 1 }) + T((X[j + 1] + X[j + 2]) / 2, 15, 'ABCDEF'[j], { t: 13 });
    lignes.forEach((l, i) => {
      const y = 21 + 25 * i; s += rect(0, y, 24, 25, { fond: C.gris, f: 0.25, c: C.gris, w: 1 }) + T(12, y + 17, i + 1, { t: 13 });
      l.forEach((v, j) => { s += rect(X[j + 1], y, X[j + 2] - X[j + 1], 25, { c: C.gris, w: 1 }) + (j ? T((X[j + 1] + X[j + 2]) / 2, y + 17, v) : T(X[1] + 6, y + 17, v, { a: 'start', g: 700 })); });
    });
    return fig('Feuille de tableur. Ligne 1, Parts : B1 1, C1 2, D1 3, E1 4, F1 5. Ligne 2, Effectif : B2 3, C2 6, D2 4, E2 1, F2 1. Ligne 3, Produit : B3 3, C3 12, D3 12, E3 4, F3 5.', s);
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['Org2'] || {};
  window.MATHS_COURSES['Org2'] = {
    title: 'Org2 : Statistiques et Analyse de données',
    domain: 'Organisation et Fonctions',
    intro: r`Nino et Rosa livrent des pizzas. Tous les deux affichent : « $30$ minutes de livraison en moyenne ». On a noté leurs dix dernières livraisons : c'est vrai pour les deux. Peut-on donc choisir au hasard ?

**La question du chapitre :** comment résumer une série de nombres, et que peut cacher une moyenne ?`,
    prerequis: [
      { id: '5D1', pour: 'lire un tableau d\'effectifs, un diagramme en barres ou circulaire' },
      { id: '4D1', pour: 'calculer une moyenne pondérée, trouver une première médiane' },
      { id: '4P1', pour: 'écrire une proportion en pourcentage' }
    ],
    objectives: [
      'Calculer un effectif total et une fréquence, lire un diagramme.',
      'Calculer une moyenne simple ou pondérée, et dire ce qu\'elle signifie.',
      'Trouver la médiane d\'une série, d\'un tableau ou d\'un diagramme.',
      'Calculer une étendue et comparer deux séries.',
      'Lire et construire un histogramme à classes de même amplitude.',
      'Juger un graphique ou une affirmation, utiliser un tableur.'
    ],
    keyPoints: [
      {
        title: '1. Effectif et fréquence',
        content: r`:::idee
On note le nombre de parts de pizza mangées par chacun des quinze invités.
:::

| Nombre de parts | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif | $3$ | $6$ | $4$ | $1$ | $1$ |

:::definition
L'**effectif** d'une valeur est le nombre de fois où elle apparaît. L'**effectif total** $N$ est la somme des effectifs.
$$\text{fréquence} = \frac{\text{effectif}}{\text{effectif total}}$$
Une fréquence est comprise entre $0$ et $1$. La somme des fréquences de toutes les valeurs vaut $1$, soit $100\,\%$.
:::

:::exemple La valeur $2$ a pour effectif $6$
Six invités sur $15$ ont mangé $2$ parts : la fréquence est $\dfrac{6}{15} = 0{,}4 = 40\,\%$.
:::

La hauteur d'une barre (**diagramme en barres** ou en bâtons) et l'angle d'un secteur (**diagramme circulaire**) sont proportionnels à l'effectif. Le disque entier fait $360^\circ$ : la valeur $2$ y occupe $0{,}4 \times 360 = 144^\circ$.`
      },
      {
        title: '2. La moyenne : un partage équitable',
        content: r`:::idee
On remet toutes les parts en commun, puis on les partage équitablement. Chacun reçoit la moyenne.
:::

:::definition
La **moyenne** $\bar{x}$ est la somme de toutes les valeurs, divisée par l'effectif total. Dans un tableau, on compte chaque valeur $x_1$, $x_2$… autant de fois que son effectif $n_1$, $n_2$… : c'est une **moyenne pondérée**.
$$\bar{x} = \frac{n_1 x_1 + n_2 x_2 + \dots + n_p x_p}{N}$$
:::

:::exemple Nombre moyen de parts
On a mangé $1 \times 3 + 2 \times 6 + 3 \times 4 + 4 \times 1 + 5 \times 1 = 36$ parts.
$$\bar{x} = \frac{36}{15} = 2{,}4$$
Personne n'a mangé $2{,}4$ parts : c'est ce que chacun aurait eu avec un partage équitable.
:::

:::question Pourquoi pas $\dfrac{1 + 2 + 3 + 4 + 5}{5} = 3$ ?
Ce calcul fait comme s'il y avait autant d'invités dans chaque colonne. Or ils sont $6$ à avoir mangé $2$ parts, et un seul à en avoir mangé $5$.
:::`
      },
      {
        title: '3. La médiane : la valeur du milieu',
        content: r`:::idee
On range les invités, du plus petit au plus gros mangeur. Combien de parts pour celui du milieu ?
:::

` + rangs() + r`

Chaque carré est un invité. Le $8^\text{e}$, en rouge, a $7$ invités avant lui et $7$ après : c'est le milieu. La médiane est $2$ parts.

:::definition
La **médiane** partage en deux la série **rangée** dans l'ordre croissant : au moins la moitié des valeurs lui sont inférieures ou égales, et au moins la moitié lui sont supérieures ou égales.
• $N$ impair : c'est la valeur de rang $\dfrac{N + 1}{2}$.
• $N$ pair : c'est la moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.
:::

:::exemple Les $10$ livraisons de Rosa, en minutes
$15$ ; $15$ ; $20$ ; $20$ ; $\mathbf{20}$ ; $\mathbf{25}$ ; $25$ ; $30$ ; $50$ ; $80$

$N$ est pair : les valeurs du milieu sont la $5^\text{e}$ et la $6^\text{e}$. La médiane est $\dfrac{20 + 25}{2} = 22{,}5$ min : une fois sur deux, Rosa met moins de $22{,}5$ min.
:::

:::question Pourquoi ne pas répondre $20$, ou $25$ ?
Tout nombre entre $20$ et $25$ sépare la série en deux groupes de $5$. Par convention, on choisit le milieu.
:::

La médiane est peu sensible aux valeurs extrêmes. Si la plus longue livraison durait $180$ min au lieu de $80$, la moyenne passerait de $30$ à $40$ min ; la médiane ne changerait pas.`
      },
      {
        title: '4. L\'étendue, pour comparer deux séries',
        content: r`:::definition
L'**étendue** est l'écart entre la plus grande valeur et la plus petite. Elle mesure la **dispersion** : petite si la série est homogène, grande si elle est hétérogène.
:::

` + livraisons() + r`

Chaque point est une livraison. Les étendues sont $35 - 25 = 10$ min pour Nino et $80 - 15 = 65$ min pour Rosa.

:::exemple Nino ou Rosa ?
| | Nino | Rosa |
|:---:|:---:|:---:|
| Moyenne | $30$ | $30$ |
| Médiane | $30$ | $22{,}5$ |
| Étendue | $10$ | $65$ |

Nino est régulier : on sait quand il arrive. Rosa est souvent plus rapide, mais on risque d'attendre $80$ min. À chacun de choisir.
:::

:::question Les moyennes sont égales. Les deux séries se ressemblent-elles ?
Non. Un seul indicateur ne suffit pas : on compare une **position** (moyenne ou médiane) **et** une **dispersion** (étendue).
:::`
      },
      {
        title: '5. Regrouper en classes : l\'histogramme',
        content: r`:::idee
Quand presque toutes les valeurs sont différentes, on les regroupe en **classes**.
:::

:::definition
La classe $[25 ; 35[$ contient les valeurs $x$ telles que $25 \leqslant x < 35$ : $25$ est inclus, $35$ est exclu. Son **amplitude** est $35 - 25 = 10$.

Dans un **histogramme** à classes de même amplitude, les rectangles sont accolés et de même largeur. Leur hauteur est proportionnelle à l'effectif.
:::

` + histo([15, 25, 35, 45, 55], [8, 16, 12, 4], 4, 7.5, 'durée (en min)', 'nombre de livraisons') + r`

:::exemple Lire ces $40$ livraisons
• Moins de $35$ min : $8 + 16 = 24$ livraisons.
• Fréquence de la classe $[35 ; 45[$ : $\dfrac{12}{40} = 0{,}3 = 30\,\%$.
:::

:::question Combien de temps a duré la plus longue ?
On ne peut pas le savoir : au moins $45$ min, et moins de $55$ min. Un histogramme ne donne pas les valeurs exactes.
:::`
      },
      {
        title: '6. Lire avec un œil critique',
        content: r`:::idee
Un graphique peut être juste et tromper quand même. Voici deux fois les mêmes ventes.
:::

` + ventes() + r`

À gauche, les ventes semblent avoir triplé, car l'axe commence à $390$. En réalité, la hausse est de $20$ pizzas pour $400$ : $\dfrac{20}{400} = 0{,}05 = 5\,\%$.

:::methode Avant de croire un graphique ou un titre
• Lire les axes : partent-ils de $0$ ?
• Chercher l'indicateur utilisé, et le nombre de valeurs.
• Refaire le calcul avec les données.
:::

:::question « Rosa livre en $30$ minutes en moyenne : une fois sur deux, on attend donc moins de $30$ minutes. » Que penser de ce titre de journal ?
Il confond moyenne et médiane. Chez Rosa, $7$ livraisons sur $10$ ont duré moins de $30$ min. Et dix livraisons, c'est peu pour conclure.
:::`
      },
      {
        title: '7. Avec un tableur',
        content: 'La ligne 3 contient les produits : en `B3`, on a saisi `=B1*B2`, puis recopié vers la droite.' + FEUILLE + '\n\n:::exemple Retrouver les résultats du cours\n• `=SOMME(B2:F2)` donne $15$, l\'effectif total.\n• `=SOMME(B3:F3)/SOMME(B2:F2)` donne $2{,}4$, la moyenne.\n:::\n\n:::question Que donne `=MOYENNE(B1:F1)` ?\nElle donne $3$, et non $2{,}4$ : cette formule oublie les effectifs.\n:::\n\nPour une série écrite valeur par valeur, de `B1` à `K1` : `=MOYENNE(B1:K1)`, `=MEDIANE(B1:K1)`, et `=MAX(B1:K1)-MIN(B1:K1)` pour l\'étendue (chapitre 3T1).'
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver la médiane dans un tableau d\'effectifs',
        example: r`Voici l'âge des joueurs d'un tournoi d'échecs. Trouver l'âge médian.

| Âge | $12$ | $13$ | $14$ | $15$ |
|:---:|:---:|:---:|:---:|:---:|
| Effectif | $4$ | $6$ | $7$ | $3$ |`,
        steps: [
          r`**Calculer l'effectif total.** $N = 4 + 6 + 7 + 3 = 20$. Il est pair : on cherche la $10^\text{e}$ et la $11^\text{e}$ valeur.`,
          r`**Calculer les effectifs cumulés croissants.** On ajoute les effectifs un par un (outil pratique, non exigé) : $4$ ; $10$ ; $17$ ; $20$. Ainsi, $10$ joueurs ont $13$ ans ou moins.`,
          r`**Lire les deux valeurs du milieu.** La $10^\text{e}$ est $13$ (rangs $5$ à $10$), la $11^\text{e}$ est $14$ (rangs $11$ à $17$).`,
          r`**Conclure et contrôler.** La médiane est $\dfrac{13 + 14}{2} = 13{,}5$ ans. Il y a bien $10$ joueurs plus jeunes et $10$ plus âgés.`
        ]
      },
      {
        title: 'Méthode : Calculer une moyenne pondérée',
        example: r`Les coefficients jouent le rôle des effectifs. Calculer la moyenne de ces trois notes.

| Note | $7$ | $12$ | $16$ |
|:---:|:---:|:---:|:---:|
| Coefficient | $1$ | $3$ | $2$ |`,
        steps: [
          r`**Multiplier chaque note par son coefficient.** $7 \times 1 = 7$ ; $12 \times 3 = 36$ ; $16 \times 2 = 32$.`,
          r`**Additionner les produits.** $7 + 36 + 32 = 75$.`,
          r`**Diviser par la somme des coefficients.** On divise par $1 + 3 + 2 = 6$, et non par $3$ : $\dfrac{75}{6} = 12{,}5$.`,
          r`**Contrôler.** La moyenne est entre $7$ et $16$, et proche de $12$, qui compte le plus.`
        ]
      },
      {
        title: 'Méthode : Comparer deux séries',
        example: r`Nombre de sauts à la corde en $30$ secondes, sur cinq essais.
• Lou : $42$ ; $45$ ; $47$ ; $48$ ; $53$
• Aya : $30$ ; $38$ ; $50$ ; $52$ ; $55$

Qui choisir pour un concours ?`,
        steps: [
          r`**Comparer les moyennes.** Lou : $\dfrac{235}{5} = 47$. Aya : $\dfrac{225}{5} = 45$.`,
          r`**Comparer les médianes.** Les séries sont rangées, on prend la $3^\text{e}$ valeur : $47$ pour Lou, $50$ pour Aya.`,
          r`**Comparer les étendues.** Lou : $53 - 42 = 11$. Aya : $55 - 30 = 25$.`,
          r`**Conclure avec une position et une dispersion.** Lou est meilleure en moyenne et plus régulière : c'est le choix le plus sûr. Aya atteint plus souvent $50$ sauts, mais elle rate des essais.`
        ]
      },
      {
        title: 'Méthode : Construire un histogramme',
        example: r`Hauteur de $20$ plants de tomates, en cm : $38$ ; $44$ ; $31$ ; $40$ ; $47$ ; $36$ ; $42$ ; $33$ ; $39$ ; $45$ ; $41$ ; $35$ ; $43$ ; $37$ ; $40$ ; $34$ ; $48$ ; $36$ ; $42$ ; $44$.

Tracer l'histogramme avec des classes d'amplitude $5$, à partir de $30$.`,
        steps: [
          r`**Écrire les classes.** $[30 ; 35[$ ; $[35 ; 40[$ ; $[40 ; 45[$ ; $[45 ; 50[$.`,
          r`**Compter les valeurs de chaque classe.** On trouve $3$ ; $6$ ; $8$ ; $3$. La valeur $40$ va dans $[40 ; 45[$. Contrôle : $3 + 6 + 8 + 3 = 20$.`,
          r`**Tracer les axes.** On écrit les bornes sous l'axe horizontal. L'axe des effectifs part de $0$.`,
          r`**Tracer des rectangles accolés.** Leur hauteur est l'effectif de la classe.` + histo([30, 35, 40, 45, 50], [3, 6, 8, 3], 2, 12, 'hauteur (en cm)', 'nombre de plants')
        ]
      }
    ],
    traps: [
      r`Oublier de ranger. La médiane est au milieu de la série **rangée**, et non de la liste donnée.`,
      r`Garder une seule des deux valeurs du milieu. Si $N$ est pair, on calcule leur moyenne.`,
      r`Diviser par le nombre de colonnes. On divise la somme des produits par l'effectif total.`,
      r`Confondre moyenne et médiane. Avec $1$ ; $2$ ; $12$, la moyenne est $5$ et la médiane est $2$.`,
      r`Compter une borne deux fois. $35$ est dans $[35 ; 45[$, et pas dans $[25 ; 35[$.`
    ],
    recap: [
      r`**Fréquence** : effectif de la valeur divisé par l'effectif total. La somme des fréquences vaut $1$.`,
      r`**Moyenne pondérée** : on additionne les produits valeur $\times$ effectif, puis on divise par l'effectif total.`,
      r`**Médiane** : on range. $N$ impair : la valeur du milieu. $N$ pair : la moyenne des deux valeurs du milieu.`,
      r`**Étendue** : la plus grande valeur moins la plus petite.`,
      r`**Comparer deux séries** : une position (moyenne ou médiane) **et** l'étendue.`,
      r`**Classe $[a ; b[$** : $a$ inclus, $b$ exclu, amplitude $b - a$.`,
      r`**Histogramme** : rectangles accolés, de même largeur, de hauteur proportionnelle à l'effectif.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
