/**
 * Cours 5P1 : proportionnalité, pourcentages et échelles. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, fleche, repere } = window.MathsGenerators.atelierFigures;

  /** Double règle : haut et bas sont les textes des graduations, écartées de façon régulière */
  const regle = (dit, titres, haut, bas, fort) => {
    const u = 270 / (haut.length - 1); let s = '';
    [[0, haut, -12, titres[0], -34, C.bleu], [34, bas, 24, titres[1], 82, C.orange]].forEach(([y, l, dy, titre, ty, c]) => {
      s += L(-6, y, 282, y, { w: 2, c }) + T(-6, ty, titre, { a: 'start', t: 13, c });
      l.forEach((t, i) => { s += L(i * u, y - 6, i * u, y + 6, { w: 1.8, c }) + T(i * u, y + dy, t, { t: 14, g: i === fort ? 700 : 400 }); });
    });
    haut.forEach((t, i) => { s += L(i * u, 8, i * u, 26, { c: C.gris, w: 1.2, d: '3 3' }); });
    return fig(dit, s);
  };

  const ORANGES = regle('Double règle. Règle du haut, masse en kilogrammes : 0, 2, 4, 6, 8. Règle du bas, prix en euros : 0, 5, 10, 15, 20. Les graduations se correspondent : 4 kg et 10 euros, 6 kg et 15 euros.',
    ['Masse (kg)', 'Prix (€)'], ['0', '2', '4', '6', '8'], ['0', '5', '10', '15', '20'], 3);

  const VINGT = regle('Double règle. Règle du haut, en pourcentage : 0 %, 20 %, 40 %, 60 %, 80 %, 100 %. Règle du bas, en euros : 0, 9, 18, 27, 36, 45. 100 % correspond à 45 euros et 20 % à 9 euros.',
    ['Pourcentage', 'Prix (€)'], ['0 %', '20 %', '40 %', '60 %', '80 %', '100 %'], ['0', '9', '18', '27', '36', '45'], 1);

  const axes = (x, y, plus) => ({ X, Y }) => T(-4, Y(plus.haut) - 20, y, { a: 'start', t: 12 }) + T(X(plus.droite), Y(0) + 34, x, { a: 'end', t: 12 });
  const [A, B] = [(x) => 4 * x, (x) => 10 + 2 * x], six = [1, 2, 3, 4, 5, 6];
  const OFFRES = repere({
    x: [0, 7], y: [0, 28], pasX: 1, pasY: 4, plus: axes('Durée (h)', 'Prix (€)', { haut: 28, droite: 7 }),
    courbes: [{ f: A, nom: 'offre A', c: C.bleu }, { f: B, nom: 'offre B', c: C.orange }],
    points: six.filter((x) => x !== 5).map((x) => [x, A(x), '', C.bleu]).concat(six.map((x) => [x, B(x), '', C.orange])),
    dit: 'Prix en euros en fonction de la durée en heures. Les points de l\'offre A, (1 ; 4), (2 ; 8), (3 ; 12), sont sur une droite qui passe par l\'origine. Les points de l\'offre B, (1 ; 12), (2 ; 14), (3 ; 16), sont sur une droite qui coupe l\'axe des prix à 10.'
  });

  const NUAGE = repere({
    x: [0, 60], y: [0, 50], pasX: 10, pasY: 10, h: 180, plus: axes('Volume d\'huile (mL)', 'Masse (g)', { haut: 50, droite: 60 }),
    courbes: [{ f: (x) => 0.9 * x, c: C.gris, d: '6 5', a: 55 }],
    points: [[8, 8.2], [15, 12.4], [24, 22.8], [33, 28.6], [42, 38.9], [51, 45]].map(([x, y]) => [x, y, '', C.bleu]),
    dit: 'Nuage de six points, masse en fonction du volume. Les points sont tout près d\'une droite en pointillés qui passe par l\'origine.'
  });

  const PRIX = (() => {
    const u = 4.6, barre = (y, v, t, c) => rect(0, y, v * u, 30, { fond: c }) + T(v * u / 2, y + 20, t, { g: 700 });
    return fig('Trois bandes. La première représente 50 euros. Une baisse de 20 %, soit 10 euros, donne la deuxième, 40 euros. Une hausse de 20 %, soit 8 euros, donne la troisième, 48 euros : elle est plus courte que la première.',
      barre(0, 50, '50 €', C.bleu)
      + barre(62, 40, '40 €', C.orange) + rect(40 * u, 62, 10 * u, 30, { d: '5 4', c: C.gris, w: 1.4 }) + T(0, 51, 'baisse de 20 % : 10 € de moins', { a: 'start', t: 13 })
      + barre(124, 40, '40 €', C.orange) + rect(40 * u, 124, 8 * u, 30, { fond: C.vert }) + T(44 * u, 144, '+ 8', { g: 700, t: 13 }) + T(0, 113, 'hausse de 20 % : 8 € de plus', { a: 'start', t: 13 })
      + T(50 * u + 8, 144, '48 €', { a: 'start', g: 700 }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5P1'] || {};
  window.MATHS_COURSES['5P1'] = {
    title: '5P1 : Proportionnalité, pourcentages et échelles',
    domain: 'Proportionnalité',
    intro: r`Un jeu coûte $50$ €. Son prix baisse de $20\,\%$, puis il augmente de $20\,\%$. Le jeu coûte-t-il de nouveau $50$ € ?

**La question du chapitre :** quand suffit-il de multiplier par un même nombre pour passer d'une grandeur à l'autre ?`,
    prerequis: [
      { id: '6P1', pour: 'doubler, ajouter, revenir à l\'unité' },
      { id: '5N3', pour: 'trouver des fractions égales, prendre une fraction d\'une quantité' },
      { id: '5G1', pour: 'lire les coordonnées d\'un point' }
    ],
    objectives: [
      'Reconnaître la proportionnalité : texte, tableau, graphique, nuage de points.',
      'Calculer une valeur manquante par linéarité, retour à l\'unité ou coefficient.',
      'Appliquer un pourcentage, et exprimer une proportion en pourcentage.',
      'Calculer une hausse ou une baisse, utiliser une échelle.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître la proportionnalité',
        content: r`:::definition
Deux grandeurs sont **proportionnelles** si on passe toujours de l'une à l'autre en multipliant par le **même nombre**. Ce nombre est le **coefficient de proportionnalité**.
:::

:::exemple
| Masse d'abricots (kg) | $2$ | $3$ | $6$ |
|---|---|---|---|
| Prix (€) | $7$ | $10{,}50$ | $21$ |

On divise le prix par la masse : $7 \div 2 = 3{,}5$ ; $10{,}5 \div 3 = 3{,}5$ ; $21 \div 6 = 3{,}5$. Les quotients sont égaux : le prix est proportionnel à la masse. Le coefficient $3{,}5$ est le prix d'un kilogramme.
:::

:::contre-exemple Un taxi
Le taxi demande $3$ € au départ, puis $2$ € par kilomètre. Pour $1$ km, on paie $5$ €. Pour $2$ km, $7$ € et non $10$ € : ce n'est pas proportionnel.
:::

Le coefficient peut aussi être une **vitesse** constante (en km par heure).

:::question Quand une grandeur augmente, l'autre aussi. Sont-elles proportionnelles ?
Pas toujours. Un enfant de $10$ ans n'est pas deux fois plus grand qu'à $5$ ans.
:::`
      },
      {
        title: '2. Calculer une valeur manquante',
        content: r`:::idee
$4$ kg d'oranges coûtent $10$ €. Combien coûtent $6$ kg ? Ce nombre s'appelle la **quatrième proportionnelle**.
:::

` + ORANGES + r`

Chaque prix est juste sous sa masse.

:::methode Trois chemins, au choix
• **Linéarité** : on multiplie, on divise ou on ajoute des colonnes. $2$ kg coûtent $10 \div 2 = 5$ €. Et $6 = 4 + 2$, donc $6$ kg coûtent $10 + 5 = 15$ €.
• **Retour à l'unité** : $1$ kg coûte $10 \div 4 = 2{,}50$ €, donc $6$ kg coûtent $6 \times 2{,}50 = 15$ €.
• **Coefficient** : on multiplie toutes les masses par $2{,}5$.
:::

:::question Il y a $2$ kg de plus : paie-t-on $2$ € de plus ?
Non. $2$ kg de plus, c'est le **prix de $2$ kg** en plus, donc $5$ €.
:::`
      },
      {
        title: '3. Reconnaître sur un graphique',
        content: r`On loue un vélo. Voici le prix **en fonction de** la durée.

` + OFFRES + r`

Offre A : $4$ € par heure. Offre B : $10$ €, puis $2$ € par heure.

:::propriete
Deux grandeurs sont proportionnelles quand leurs points sont **alignés avec l'origine** du repère. C'est le cas de l'offre A.
:::

Des **mesures** placées dans un repère forment un **nuage de points**.

` + NUAGE + r`

Ici, les points sont presque alignés avec l'origine : il est **plausible** que la masse soit proportionnelle au volume.

:::question Les points de l'offre B sont alignés. Pourquoi n'est-elle pas proportionnelle ?
Leur droite ne passe pas par l'origine : pour $0$ h, on paie déjà $10$ €.
:::`
      },
      {
        title: '4. Que veut dire « 20 % de » ?',
        content: r`:::definition
« Pour cent » veut dire « pour $100$ ». Prendre $20\,\%$ d'une quantité, c'est en prendre les $\dfrac{20}{100}$.
:::

:::exemple $20\,\%$ de $45$ €

` + VINGT + r`

$100\,\%$, c'est le prix entier. $20\,\%$ en est le cinquième.
$$\frac{20}{100} \times 45 = 0{,}2 \times 45 = 9$$
:::

De tête : $50\,\%$ est la moitié, $25\,\%$ le quart, $75\,\%$ les trois quarts, $10\,\%$ le dixième et $1\,\%$ le centième.

:::question $20\,\%$, est-ce toujours $20$ ?
Non : cela dépend de la quantité. Ici, $20\,\%$ font $9$ €.
:::`
      },
      {
        title: '5. Exprimer une proportion en pourcentage',
        content: r`:::methode
On écrit la partie sur le **total**, puis on cherche une fraction égale de dénominateur $100$.
:::

:::exemple
$9$ élèves sur $20$ viennent à vélo.
$$\frac{9}{20} = \frac{9 \times 5}{20 \times 5} = \frac{45}{100} = 45\,\%$$
:::`
      },
      {
        title: '6. Augmenter ou diminuer d\'un pourcentage',
        content: r`:::methode
On calcule d'abord la hausse ou la baisse **en euros**. Puis on l'ajoute au prix, ou on la retire.
:::

:::exemple Le jeu de l'introduction

` + PRIX + r`

• Baisse : $20\,\%$ de $50$ € font $10$ €. Prix : $40$ €.
• Hausse : $20\,\%$ de $40$ € font $8$ €. Prix : $48$ €.
:::

:::question Pourquoi ne retrouve-t-on pas $50$ € ?
La hausse se calcule sur $40$ €, un prix plus petit que $50$ €.
:::`
      },
      {
        title: '7. Utiliser une échelle',
        content: r`:::definition
Sur un plan, les longueurs sont proportionnelles aux longueurs réelles. L'**échelle** est le coefficient, avec la **même unité** en haut et en bas :
$$\text{échelle} = \frac{\text{longueur sur le plan}}{\text{longueur réelle}}$$
:::

:::exemple
À l'échelle $\dfrac{1}{500}$, $1$ cm du plan représente $500$ cm, soit $5$ m. Un mur de $3$ cm sur le plan mesure $3 \times 5 = 15$ m.
:::

Pour **agrandir** une photo aussi, on multiplie toutes les longueurs par un même nombre.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Vérifier qu\'un tableau est proportionnel',
        example: r`Ce tableau est-il un tableau de proportionnalité ?

| Nombre de tours | $4$ | $6$ | $10$ |
|---|---|---|---|
| Prix (€) | $14$ | $21$ | $30$ |`,
        steps: [
          r`**Calculer un quotient par colonne.** $14 \div 4 = 3{,}5$ ; $21 \div 6 = 3{,}5$ ; $30 \div 10 = 3$.`,
          r`**Comparer et conclure.** Un quotient est différent : ce tableau n'est pas proportionnel.`
        ]
      },
      {
        title: 'Méthode : Calculer une quatrième proportionnelle',
        example: r`$5$ m de tissu coûtent $32$ €. Combien coûtent $8$ m ?`,
        steps: [
          r`**Revenir à l'unité.** $1$ m coûte $32 \div 5 = 6{,}40$ €.`,
          r`**Multiplier.** $8 \times 6{,}40 = 51{,}20$. $8$ m coûtent $51{,}20$ €.`,
          r`**Contrôler.** $10$ m coûtent $64$ € : $8$ m coûtent un peu moins.`
        ]
      },
      {
        title: 'Méthode : Reconnaître la proportionnalité sur un graphique',
        example: r`Une droite passe par $(0 ; 0)$ et par $(4 ; 14)$. Elle donne un prix, en euros, en fonction d'une masse, en kg.`,
        steps: [
          r`**Poser une règle.** Les points sont-ils alignés (ou presque, pour des mesures) ?`,
          r`**Regarder l'origine.** La droite y passe : c'est proportionnel.`,
          r`**Trouver le coefficient avec un point.** $14 \div 4 = 3{,}5$ € par kg.`,
          r`**Calculer au-delà du graphique.** Pour $20$ kg : $20 \times 3{,}5 = 70$ €.`
        ]
      },
      {
        title: 'Méthode : Appliquer et calculer un pourcentage',
        example: r`Un club a $160$ membres, dont $24$ juniors. Quel pourcentage est-ce ? Et combien font $35\,\%$ des membres ?`,
        steps: [
          r`**Calculer un pourcentage.** Partie sur total : $\dfrac{24}{160} = 24 \div 160 = 0{,}15 = 15\,\%$.`,
          r`**Appliquer un pourcentage.** $\dfrac{35}{100} \times 160 = 0{,}35 \times 160 = 56$ membres.`,
          r`**Contrôler de tête.** $10\,\%$ font $16$, donc $30\,\%$ font $48$ et $5\,\%$ font $8$. En tout : $56$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un pourcentage de hausse ou de baisse',
        example: r`Un prix passe de $80$ € à $68$ €. De quel pourcentage a-t-il baissé ?`,
        steps: [
          r`**Calculer la baisse en euros.** $80 - 68 = 12$ €.`,
          r`**La comparer au prix de départ.** $\dfrac{12}{80} = 12 \div 80 = 0{,}15$.`,
          r`**Conclure.** Le prix a baissé de $15\,\%$.`
        ]
      },
      {
        title: 'Méthode : Retrouver le prix avant une baisse (pour aller plus loin)',
        example: r`Après une baisse de $30\,\%$, un casque coûte $56$ €. Quel était son prix ?`,
        steps: [
          r`**Trouver ce qu'on paie.** $100\,\% - 30\,\% = 70\,\%$ du prix de départ.`,
          r`**Passer par $10\,\%$.** $70\,\%$ font $56$ €, donc $10\,\%$ font $56 \div 7 = 8$ €.`,
          r`**Remonter à $100\,\%$.** $10 \times 8 = 80$ €.`,
          r`**Vérifier.** $30\,\%$ de $80$ € font $24$ €, et $80 - 24 = 56$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux offres ou deux mélanges',
        example: r`Un sirop A contient $2$ verres de sirop pour $6$ verres d'eau. Un sirop B, $3$ verres pour $12$. Lequel est le plus sucré ?`,
        steps: [
          r`**Se ramener à la même quantité.** Eau pour **un** verre de sirop. A : $6 \div 2 = 3$. B : $12 \div 3 = 4$.`,
          r`**Comparer.** A contient moins d'eau par verre de sirop : il est le plus sucré.`,
          r`**Faire pareil avec des prix.** On compare les prix d'un kilogramme, ou de chaque tarif pour un même nombre d'entrées.`
        ]
      },
      {
        title: 'Méthode : Utiliser une échelle dans les deux sens',
        example: r`Une carte est à l'échelle $\dfrac{1}{40\,000}$. (a) Quelle distance réelle représentent $3{,}5$ cm ? (b) Quelle longueur représente $2$ km ?`,
        steps: [
          r`**De la carte au réel, multiplier.** (a) $3{,}5 \times 40\,000 = 140\,000$ cm.`,
          r`**Convertir.** $1$ km $= 100\,000$ cm, donc $140\,000$ cm $= 1{,}4$ km.`,
          r`**Du réel à la carte, convertir puis diviser.** (b) $2$ km $= 200\,000$ cm et $200\,000 \div 40\,000 = 5$ cm.`,
          r`**Retrouver une échelle.** Si $5$ cm représentent $200\,000$ cm, $1$ cm représente $200\,000 \div 5 = 40\,000$ cm.`
        ]
      }
    ],
    traps: [
      r`Avec un abonnement ou une partie fixe, le double ne coûte pas le double.`,
      r`Un pourcentage se calcule sur le **total** : $12$ filles et $18$ garçons, c'est $\dfrac{12}{30}$ de filles, et non $\dfrac{12}{18}$.`,
      r`Une échelle s'applique aux longueurs, pas aux aires.`
    ],
    recap: [
      r`**Proportionnel** : on multiplie toujours par le même nombre, le coefficient.`,
      r`**Tableau** : quotients égaux. **Graphique** : points alignés avec l'origine.`,
      r`$p\,\%$ d'une quantité $Q$, c'est $\dfrac{p}{100} \times Q$.`,
      r`**Proportion en pourcentage** : partie sur total, puis sur $100$.`,
      r`**Hausse, baisse** : on calcule le montant, puis on l'ajoute ou on le retire.`,
      r`**Échelle** : même unité pour le plan et la réalité.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
