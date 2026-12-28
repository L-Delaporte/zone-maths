/**
 * Cours 5P2 : dépendance entre grandeurs. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, ligne, polygone, point, fleche, L, T } = window.MathsGenerators.atelierFigures;

  /** Graphique : axes gradués, points reliés (ou non), pointillés de lecture */
  const graphe = (dit, { pts, px, mx, py, my, ax, ay, guides = [], relier = true, l = 270, h = 150, plus = () => '' }) => {
    const X = (x) => l * x / mx, Y = (y) => -h * y / my; let s = '';
    for (let x = 0; x <= mx; x += px) s += L(X(x), 0, X(x), -h, { c: C.gris, w: x ? 0.5 : 2 }) + T(X(x), 18, x, { t: 13 });
    for (let y = 0; y <= my; y += py) s += L(0, Y(y), l, Y(y), { c: C.gris, w: y ? 0.5 : 2 }) + (y ? T(-7, Y(y) + 5, y, { t: 13, a: 'end' }) : '');
    guides.forEach(([x, y]) => { s += L(X(x), 0, X(x), Y(y), { c: C.rouge, w: 2.2, d: '5 4' }) + L(X(x), Y(y), 0, Y(y), { c: C.rouge, w: 2.2, d: '5 4' }); });
    if (relier) s += ligne(pts.map(([x, y]) => [X(x), Y(y)]), { c: C.bleu, w: 2.6 });
    s += pts.map(([x, y]) => point([X(x), Y(y)], guides.some((g) => g[0] === x) ? C.rouge : C.bleu)).join('') + plus(X, Y);
    return fig(dit, s + T(-20, -h - 14, ay, { t: 13, a: 'start' }) + T(l, 38, ax, { t: 13, a: 'end' }));
  };

  const KAYAK = graphe('Graphique du prix en euros selon la durée en heures. Les points (0 ; 6), (1 ; 10), (2 ; 14), (3 ; 18) et (4 ; 22) sont alignés et reliés. Des pointillés relient le point (3 ; 18) aux deux axes.',
    { pts: [[0, 6], [1, 10], [2, 14], [3, 18], [4, 22]], px: 1, mx: 4, py: 2, my: 24, ax: 'Durée (h)', ay: 'Prix (€)', guides: [[3, 18]], h: 170 });

  const TRAJET = graphe('Graphique de la distance entre Nour et sa maison, en kilomètres, selon le temps en minutes. La ligne monte de (0 ; 0) à (20 ; 4), reste horizontale jusqu\'à (30 ; 4), monte jusqu\'à (40 ; 6), puis descend jusqu\'à (60 ; 0).',
    { pts: [[0, 0], [20, 4], [30, 4], [40, 6], [60, 0]], px: 10, mx: 60, py: 1, my: 6, ax: 'Temps (min)', ay: 'Distance à la maison (km)', plus: (X, Y) => T(X(25), Y(4) - 10, 'arrêt', { t: 13, g: 700, h: 1 }) });

  const PORT = graphe('Graphique de la hauteur d\'eau en mètres selon l\'heure. Points reliés : (0 ; 2), (2 ; 5), (4 ; 6), (6 ; 3), (8 ; 1).',
    { pts: [[0, 2], [2, 5], [4, 6], [6, 3], [8, 1]], px: 2, mx: 8, py: 1, my: 6, ax: 'Heure (h)', ay: 'Hauteur d\'eau (m)', l: 220, h: 120 });

  // Deux récipients et leur graphique
  const recipient = (y0, forme, courbe) => polygone(forme.map(([x, y]) => [x, y0 + y]), { fond: C.bleu, f: 0.18, c: C.encre, w: 2 }) + fleche([112, y0 - 45], [148, y0 - 45], { c: C.gris })
    + L(180, y0, 300, y0, { w: 2 }) + L(180, y0, 180, y0 - 100, { w: 2 }) + ligne(courbe.map(([x, y]) => [180 + x, y0 - y]), { c: C.bleu, w: 2.8 }) + T(300, y0 + 17, 'temps', { t: 13, a: 'end' }) + T(172, y0 - 106, 'hauteur', { t: 13, a: 'start' });
  const VASES = fig('En haut, un verre droit et son graphique : la hauteur d\'eau selon le temps est un segment qui part de l\'origine. En bas, un vase étroit en bas et large en haut, et son graphique : un segment qui monte vite, suivi d\'un segment qui monte lentement.',
    recipient(0, [[25, 0], [75, 0], [75, -90], [25, -90]], [[0, 0], [110, 90]])
    + recipient(150, [[35, 0], [65, 0], [65, -45], [95, -45], [95, -90], [5, -90], [5, -45], [35, -45]], [[0, 0], [28, 45], [110, 90]]));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5P2'] || {};
  window.MATHS_COURSES['5P2'] = {
    title: '5P2 : Dépendance entre grandeurs et formules',
    domain: 'Organisation et Gestion de Données',
    intro: r`Un club loue des kayaks : $6$ € pour le gilet, puis $4$ € par heure. Plus on rame longtemps, plus on paie. Mais combien ?

**La question du chapitre :** comment décrire une grandeur qui **dépend** d'une autre, avec une formule, un tableau ou un graphique ?`,
    prerequis: [
      { id: '5N5', pour: 'calculer avec une formule qui contient une lettre' },
      { id: '5P1', pour: 'reconnaître une situation de proportionnalité' },
      { id: '5N2', pour: 'placer un point avec ses deux coordonnées' },
      { id: '5D1', pour: 'lire un graphique cartésien' }
    ],
    objectives: [
      'Employer l\'expression « en fonction de ».',
      'Écrire une formule et l\'utiliser.',
      'Lire et compléter un tableau de valeurs.',
      'Construire et lire un graphique.',
      'Calculer une distance, une durée ou une vitesse.',
      'Raconter le graphique d\'un trajet.'
    ],
    keyPoints: [
      {
        title: '1. Une grandeur en fonction d\'une autre',
        content: r`:::definition
Une grandeur $y$ **dépend** d'une grandeur $x$ si chaque valeur de $x$ donne **une seule** valeur de $y$. On dit que $y$ est donnée **en fonction de** $x$.
:::

:::exemple
On choisit la durée de location, on en déduit le prix. Le prix est donné en fonction de la durée.
:::

:::question Peut-on donner l'heure en fonction de la température ?
Non. Il peut faire $12$ °C le matin, puis encore le soir : une température peut correspondre à deux heures. C'est la température qui dépend de l'heure.
:::`
      },
      {
        title: '2. Écrire une formule',
        content: r`:::idee
Une **formule** dit quels calculs faire. Une lettre y remplace la grandeur choisie.
:::

:::exemple
• Kayak pendant $t$ heures : on paie $6$ € une fois, et $4$ € par heure. Le prix est $P = 6 + 4 \times t$, ou $P = 6 + 4t$.
• Carré de côté $c$ : périmètre $4c$, aire $c \times c = c^2$.
• Rectangle de largeur $5$ et de longueur $L$ : périmètre $2 \times (L + 5) = 2L + 10$, aire $5L$.
:::

:::attention
$4t$ veut dire $4 \times t$. Pour $t = 3$, on calcule $4 \times 3$, et non $43$.
:::`
      },
      {
        title: '3. Du tableau au graphique',
        content: r`Un **tableau de valeurs** donne plusieurs résultats de la formule. La grandeur choisie est sur la première ligne.

| Durée $t$ (h) | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Prix $P$ (€) | $6$ | $10$ | $14$ | $18$ | $22$ |

:::methode Placer les points
Chaque colonne donne un point. La grandeur choisie se lit sur l'axe horizontal (**abscisse**), celle qui en dépend sur l'axe vertical (**ordonnée**). La colonne $3$ h donne le point $(3 ; 18)$.
:::

` + KAYAK + r`

On relie les points si les valeurs entre deux points ont un sens, comme $1{,}5$ h. Pour un nombre d'élèves, on laisse les points seuls.`
      },
      {
        title: '4. Lire un graphique',
        content: r`:::methode Dans les deux sens
• **Quel prix pour $3$ h ?** On part de $3$ sur l'axe horizontal, on monte jusqu'à la courbe, puis on va à gauche : $18$ €.
• **Quelle durée pour $10$ € ?** On part de $10$ sur l'axe vertical, on va jusqu'à la courbe, puis on descend : $1$ h.
:::

La plus grande valeur correspond au point le plus **haut**. Son ordonnée dit combien, son abscisse dit quand.`
      },
      {
        title: '5. Proportionnelle ou non ?',
        content: r`:::propriete
Deux grandeurs sont proportionnelles si leurs points sont alignés avec l'**origine** du repère. Sinon, elles ne le sont pas.
:::

:::exemple
Pour le kayak, les points sont alignés, mais pas avec l'origine : pour $0$ h, on paie déjà $6$ €. Le prix n'est pas proportionnel à la durée.
:::

:::question Pour $2$ h, on paie $14$ €. Paie-t-on $28$ € pour $4$ h ?
Non, on paie $22$ €. Les heures doublent, mais le gilet n'est payé qu'une fois.
:::

Des mesures forment un **nuage de points**. S'il est presque aligné avec l'origine, la proportionnalité est possible.`
      },
      {
        title: '6. Distance, durée et vitesse',
        content: r`:::propriete
Pour une distance $d$, une durée $t$ et une vitesse $v$ constante ou moyenne :
$$d = v \times t \qquad v = \frac{d}{t} \qquad t = \frac{d}{v}$$
:::

:::exemple
À $60$ km/h, on parcourt $60$ km en $1$ h, donc $180$ km en $3$ h.
:::

:::attention
Avec des km/h, la durée est en **heures**. On divise les minutes par $60$. Ainsi, $30$ min font $0{,}5$ h, $45$ min font $0{,}75$ h, et $20$ min font $\dfrac{1}{3}$ h.
:::

:::question On monte à $4$ km/h, on redescend le même chemin à $12$ km/h. La vitesse moyenne est-elle $8$ km/h ?
Non : on passe plus de temps à $4$ km/h. Pour $12$ km de montée, il faut $3$ h, puis $1$ h de descente. On fait $24$ km en $4$ h, soit $6$ km/h.
:::`
      },
      {
        title: '7. Le graphique d\'un trajet',
        content: r`Nour part de chez elle à vélo. Le graphique donne sa distance à la maison en fonction du temps.

` + TRAJET + r`

:::exemple
• **La ligne monte** : Nour s'éloigne. Elle fait $4$ km en $20$ min.
• **La ligne est horizontale** : la distance ne change pas. Nour est arrêtée de $20$ à $30$ min.
• **La ligne descend** : Nour revient vers la maison.
:::

Plus la ligne est **raide**, plus Nour va vite.

:::question La ligne monte : Nour grimpe-t-elle une côte ?
On n'en sait rien : le graphique n'est pas un dessin de la route. Il montre une distance qui augmente, même sur une route plate.
:::`
      },
      {
        title: '8. Remplir un récipient',
        content: r`Un robinet coule toujours au même débit. Voici la hauteur d'eau en fonction du temps.

` + VASES + r`

:::idee
Là où le récipient est **étroit**, l'eau monte vite. Là où il est **large**, elle monte lentement.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Établir une formule et l\'utiliser',
        example: r`Une patinoire demande $3$ € pour les patins, puis $5$ € par heure. Combien paie-t-on pour $2$ h ? Combien d'heures a-t-on avec $23$ € ?`,
        steps: [
          r`**Séparer ce qui est fixe.** $3$ € une seule fois, $5$ € pour chaque heure.`,
          r`**Écrire la formule.** Pour $t$ heures : $P = 3 + 5t$.`,
          r`**Remplacer la lettre.** Pour $t = 2$ : $P = 3 + 5 \times 2 = 13$. On paie $13$ €.`,
          r`**Remonter le calcul.** $23 - 3 = 20$, puis $20 \div 5 = 4$. On a $4$ h.`
        ]
      },
      {
        title: 'Méthode : Retrouver la part fixe',
        example: r`Une location a une part fixe et un prix par heure. On paie $19$ € pour $2$ h et $31$ € pour $5$ h. Quelle est la part fixe ?`,
        steps: [
          r`**Comparer.** $3$ h de plus coûtent $31 - 19 = 12$ €.`,
          r`**Trouver le prix d'une heure.** $12 \div 3 = 4$ €.`,
          r`**Enlever les heures.** $19 - 2 \times 4 = 11$. La part fixe est $11$ €.`
        ]
      },
      {
        title: 'Méthode : Comparer deux tarifs',
        example: r`Tarif A : $8$ € l'entrée. Tarif B : une carte à $12$ €, puis $5$ € l'entrée. À partir de combien d'entrées B est-il moins cher ?`,
        steps: [
          r`**Chercher ce qu'on gagne à chaque entrée.** Avec B, $8 - 5 = 3$ €.`,
          r`**Comparer au prix de la carte.** $4 \times 3 = 12$ : à $4$ entrées, les prix sont égaux.`,
          r`**Vérifier et conclure.** Pour $5$ entrées, A coûte $40$ € et B coûte $12 + 25 = 37$ €. B est moins cher à partir de $5$ entrées.`
        ]
      },
      {
        title: 'Méthode : Lire un graphique',
        example: r`Voici la hauteur d'eau dans un port. Quand est-elle la plus grande ? Quelle est-elle à $6$ h ?

` + PORT,
        steps: [
          r`**Lire les axes.** Les heures sont en bas. Une graduation verticale vaut $1$ m.`,
          r`**Chercher le point le plus haut.** Il a pour coordonnées $(4 ; 6)$ : l'eau est la plus haute à $4$ h.`,
          r`**Partir de la valeur connue.** À $6$ h, on monte jusqu'à la courbe et on lit à gauche : $3$ m.`
        ]
      },
      {
        title: 'Méthode : Prévoir avec un nuage de points',
        example: r`Un robot a fait $8$ m en $2$ s, $12$ m en $3$ s, $30$ m en $5$ s et $24$ m en $6$ s. Une mesure est fausse. Que prévoir pour $10$ s ?`,
        steps: [
          r`**Écarter le point isolé.** $8 \div 2 = 12 \div 3 = 24 \div 6 = 4$, mais $30 \div 5 = 6$.`,
          r`**Utiliser les autres.** Ils sont alignés avec l'origine : $4$ m par seconde.`,
          r`**Conclure.** $10 \times 4 = 40$ : on prévoit $40$ m.`
        ]
      },
      {
        title: 'Méthode : Utiliser la relation distance-vitesse-temps',
        example: r`Un train roule à $120$ km/h. Quelle distance parcourt-il en $2$ h $30$ min ?`,
        steps: [
          r`**Convertir la durée.** $30 \div 60 = 0{,}5$, donc $2$ h $30$ min font $2{,}5$ h.`,
          r`**Choisir la formule.** On cherche une distance : $d = v \times t$.`,
          r`**Calculer.** $120 \times 2{,}5 = 300$. Le train parcourt $300$ km.`
        ]
      },
      {
        title: 'Méthode : Calculer une vitesse moyenne',
        example: r`Une marcheuse fait $3$ km en $45$ min. Quelle est sa vitesse moyenne, en km/h ?`,
        steps: [
          r`**Convertir la durée.** $45 \div 60 = 0{,}75$ : elle marche $0{,}75$ h.`,
          r`**Diviser la distance par la durée.** $3 \div 0{,}75 = 4$. Elle marche à $4$ km/h.`,
          r`**Contrôler sans la formule.** $1$ km en $15$ min, donc $4$ km en $60$ min.`
        ]
      },
      {
        title: 'Méthode : Raconter un trajet',
        example: r`Le graphique de la distance à la maison relie les points $(0 ; 0)$, $(10 ; 2)$, $(25 ; 2)$ et $(35 ; 0)$ : minutes, puis kilomètres. Que s'est-il passé ?`,
        steps: [
          r`**Regarder ce que disent les axes.** On lit une distance à la maison, pas une altitude.`,
          r`**Lire chaque morceau.** On s'éloigne de $2$ km en $10$ min, on s'arrête $25 - 10 = 15$ min, puis on rentre.`,
          r`**Calculer une vitesse.** $2$ km en $10$ min, donc $6$ fois plus en une heure : $12$ km/h.`
        ]
      }
    ],
    traps: [
      r`$2$ h $30$ min ne font pas $2{,}3$ h, mais $2{,}5$ h : $30$ min font une demi-heure.`,
      r`Dépendre n'est pas être proportionnel : une part fixe l'empêche.`,
      r`Un graphique de trajet n'est pas un dessin de la route : on lit d'abord les axes.`,
      r`Pour une vitesse moyenne, on divise la distance totale par la durée totale.`,
      r`Un cycliste à $20$ km/h ne gagne que $20 - 8 = 12$ km par heure sur un coureur à $8$ km/h.`
    ],
    recap: [
      r`« Le prix **en fonction de** la durée » : on choisit la durée, on en déduit le prix.`,
      r`Une formule donne un tableau, chaque colonne du tableau donne un point.`,
      r`Grandeur choisie : axe horizontal. Grandeur qui en dépend : axe vertical.`,
      r`Points alignés avec l'origine : proportionnalité.`,
      r`$d = v \times t$, avec des unités qui vont ensemble.`,
      r`Trajet : ligne horizontale, arrêt ; ligne plus raide, vitesse plus grande.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
