/**
 * Cours 6P1 : proportionnalité, linéarité, retour à l'unité, pourcentages et échelles. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, fleche, ligne, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  /** Double règle : graduations régulières en haut et en bas ; sauts = [[de, à, texte du haut, texte du bas], …] */
  const regle = (dit, titres, haut, bas, sauts = []) => {
    const u = 270 / (haut.length - 1), loin = sauts.length ? 34 : 0; let s = '';
    [[0, haut, -12, titres[0], -34 - loin, C.bleu], [34, bas, 24, titres[1], 82 + loin, C.orange]].forEach(([y, l, dy, titre, ty, c]) => {
      s += L(-6, y, 282, y, { w: 2, c }) + T(-6, ty, titre, { a: 'start', t: 13, c });
      l.forEach((t, i) => { s += L(i * u, y - 6, i * u, y + 6, { w: 1.8, c }) + T(i * u, y + dy, t, { t: 14 }); });
    });
    haut.forEach((t, i) => { s += L(i * u, 8, i * u, 26, { c: C.gris, w: 1.2, d: '3 3' }); });
    sauts.forEach(([a, b, h, d]) => [[-28, -1, h, C.bleu], [64, 1, d, C.orange]].forEach(([y, sens, t, c]) => {
      const P = (k) => [(a + (b - a) * k) * u, y + sens * 15 * Math.sin(Math.PI * k)];
      s += ligne(range(12).map((i) => P(i / 12)), { c, w: 1.8 }) + fleche(P(0.86), P(1), { c, w: 1.8 }) + T((a + b) / 2 * u, y + sens * 15 + (sens < 0 ? -6 : 16), t, { t: 14, c, g: 700 });
    }));
    return fig(dit, s);
  };

  const CORDE = regle('Double règle. Règle du haut, longueur de corde en mètres : 0, 2, 4, 6, 8. Règle du bas, prix en euros : 0, 3, 6, 9, 12. Chaque prix est placé juste sous la longueur : 2 m et 3 euros, 4 m et 6 euros, 8 m et 12 euros.',
    ['Longueur (m)', 'Prix (€)'], [0, 2, 4, 6, 8], [0, 3, 6, 9, 12]);
  const FOIS = regle('Double règle. En haut, les longueurs 0, 4, 8, 12 mètres. En bas, les prix 0, 6, 12, 18 euros. Une flèche va de 4 à 12 mètres : fois 3. Une autre va de 6 à 18 euros : fois 3.',
    ['Longueur (m)', 'Prix (€)'], [0, 4, 8, 12], [0, 6, 12, 18], [[1, 3, '× 3', '× 3']]);
  const PLUS = regle('Double règle. En haut, les longueurs 0, 2, 4, 6 mètres. En bas, les prix 0, 3, 6, 9 euros. Un saut de 4 mètres puis un saut de 2 mètres mènent à 6 mètres. Un saut de 6 euros puis un saut de 3 euros mènent à 9 euros.',
    ['Longueur (m)', 'Prix (€)'], [0, 2, 4, 6], [0, 3, 6, 9], [[0, 2, '4 m', '6 €'], [2, 3, '+ 2 m', '+ 3 €']]);

  const c = 32;
  const PLAN = fig('Plan d\'un parc sur un quadrillage dont les carreaux ont 1 cm de côté. Le parc est un rectangle de 8 cm sur 5 cm. Le portail P et la fontaine F sont sur une même ligne horizontale, à 6 cm l\'un de l\'autre. Sous le plan, l\'échelle graphique : un segment de 1 cm représente 5 m.',
    range(9).map((i) => L(i * c, 0, i * c, 5 * c, { c: C.gris, w: 0.7 })).join('') + range(6).map((i) => L(0, i * c, 8 * c, i * c, { c: C.gris, w: 0.7 })).join('')
    + rect(0, 0, 8 * c, 5 * c, { fond: C.vert, f: 0.12, w: 2.2 }) + L(c, 3 * c, 7 * c, 3 * c, { c: C.bleu, w: 2.5, d: '6 4' }) + point([c, 3 * c], C.rouge) + point([7 * c, 3 * c], C.rouge)
    + T(c, 3 * c + 22, 'P', { g: 700 }) + T(7 * c, 3 * c + 22, 'F', { g: 700 }) + T(4 * c, 3 * c - 8, '6 cm', { c: C.bleu, h: 1 })
    + L(0, 5 * c + 32, c, 5 * c + 32, { w: 3 }) + L(0, 5 * c + 26, 0, 5 * c + 38, { w: 2 }) + L(c, 5 * c + 26, c, 5 * c + 38, { w: 2 }) + T(c + 12, 5 * c + 37, '1 cm représente 5 m', { a: 'start', t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6P1'] || {};
  window.MATHS_COURSES['6P1'] = {
    title: '6P1 : Proportionnalité : linéarité, retour à l\'unité et échelles',
    domain: 'Proportionnalité',
    intro: r`Une corde de $4$ m coûte $6$ €. On peut calculer le prix de $12$ m. Un enfant de $4$ ans mesure $1$ m. Combien mesurera-t-il à $12$ ans ? Sûrement pas $3$ m !

**La question du chapitre :** quand a-t-on le droit de multiplier, et comment trouver la valeur qui manque ?`,
    prerequis: [
      { id: '6N4', pour: 'multiplier un nombre décimal' },
      { id: '6N5', pour: 'diviser par un nombre entier' },
      { id: '6N6', pour: 'trouver des fractions égales' }
    ],
    objectives: [
      'Reconnaître si deux grandeurs sont proportionnelles.',
      'Utiliser un tableau, une flèche, des parenthèses, un coefficient.',
      'Trouver une valeur manquante : multiplier, ajouter, revenir à l\'unité.',
      'Prendre un pourcentage, exprimer une proportion en pourcentage.',
      'Utiliser une échelle, dans les deux sens.'
    ],
    keyPoints: [
      {
        title: '1. Est-ce proportionnel ?',
        content: r`:::definition
Deux grandeurs sont **proportionnelles** si on passe de l'une à l'autre en multipliant **toujours par le même nombre**. Ce nombre est le **coefficient de proportionnalité**.
:::

:::exemple Une corde vendue au mètre
Chaque mètre coûte $1{,}50$ €. On multiplie toujours la longueur par $1{,}5$ : c'est proportionnel.
:::

` + CORDE + r`

Deux fois plus de corde coûte deux fois plus cher.

:::contre-exemple La patinoire
On paie $4$ € pour les patins, puis $3$ € par heure. Une heure coûte $7$ €, mais deux heures coûtent $4 + 2 \times 3 = 10$ €, et non $14$ €. Ce n'est **pas** proportionnel.
:::

:::methode Le test du double
On double la première grandeur. Si la seconde ne double pas, ce n'est pas proportionnel.
:::

:::question Un enfant grandit avec l'âge. Sa taille est-elle proportionnelle à son âge ?
Non. À $12$ ans, on n'est pas deux fois plus grand qu'à $6$ ans.
:::`
      },
      {
        title: '2. « Au kilo », « par minute » : la valeur pour 1',
        content: r`| On lit | Cela veut dire |
|:-:|:-:|
| $3$ € **le** kilo | $1$ kg coûte $3$ € |
| $70$ battements **par** minute | en $1$ min, le cœur bat $70$ fois |
| $6$ yaourts **dans chaque** pack | $1$ pack contient $6$ yaourts |

:::exemple
Si le rythme ne change pas, ce cœur bat $5 \times 70 = 350$ fois en $5$ min.
Pour $210$ battements, il faut $210 \div 70 = 3$ min.
:::`
      },
      {
        title: '3. Tableau, flèche ou parenthèses',
        content: r`On note le **nom** et l'**unité** de chaque grandeur.

| Longueur (m) | $4$ | $6$ | $10$ |
|---|---|---|---|
| Prix (€) | $6$ | $9$ | $15$ |

On écrit aussi : $4$ m $\longrightarrow$ $6$ €, ou bien ($4$ m ; $6$ €).

:::methode Un tableau est-il proportionnel ?
Dans chaque colonne, on divise le nombre du bas par celui du haut. Les résultats doivent être **tous** égaux.
:::

:::exemple
$6 \div 4 = 1{,}5$ ; $9 \div 6 = 1{,}5$ ; $15 \div 10 = 1{,}5$. Le coefficient est $1{,}5$. De haut en bas, on multiplie par $1{,}5$. De bas en haut, on divise.
:::`
      },
      {
        title: '4. Multiplier ou diviser les deux grandeurs',
        content: r`:::propriete
Deux grandeurs sont proportionnelles. Si on multiplie (ou divise) l'une par un nombre, on multiplie (ou divise) l'autre par le **même** nombre.
:::

:::exemple
$4$ m de corde coûtent $6$ €. Pour $12$ m : $12 = 3 \times 4$, donc le prix est $3 \times 6 = 18$ €.
Pour $2$ m, deux fois moins : $6 \div 2 = 3$ €.
:::

` + FOIS
      },
      {
        title: '5. Ajouter ou soustraire deux colonnes',
        content: r`:::propriete
Le prix est proportionnel à la quantité. À la **somme** de deux quantités correspond la **somme** des deux prix.
:::

:::exemple
$4$ m coûtent $6$ €, et $2$ m coûtent $3$ €. Or $6 = 4 + 2$, donc $6$ m coûtent $6 + 3 = 9$ €.
On peut aussi soustraire : $10 = 12 - 2$, donc $10$ m coûtent $18 - 3 = 15$ €.
:::

` + PLUS + r`

:::question On prend $2$ m de plus. Paie-t-on $2$ € de plus ?
Non : on paie **le prix de $2$ m** en plus, donc $3$ €.
:::`
      },
      {
        title: '6. Revenir à l\'unité',
        content: r`:::exemple Le prix de $7$ m
$4$ m coûtent $6$ €, donc $1$ m coûte $6 \div 4 = 1{,}50$ €. Alors $7$ m coûtent $7 \times 1{,}50 = 10{,}50$ €.
:::

| On voit que | On choisit de |
|:-:|:-:|
| $12$, c'est $3$ fois $4$ | multiplier |
| $2$, c'est la moitié de $4$ | diviser |
| $6 = 4 + 2$ | ajouter |
| rien de simple | revenir à l'unité |

:::exemple Chercher la quantité
Avec $30$ € : $30 = 5 \times 6$, donc on achète $5 \times 4 = 20$ m.
:::

Dans une recette, on cherche pour combien de personnes chaque ingrédient suffit. Le **plus petit** nombre décide.`
      },
      {
        title: '7. Prendre un pourcentage',
        content: r`:::definition
$t\,\%$ veut dire « $t$ sur $100$ ». Prendre $t\,\%$ d'une quantité, c'est la multiplier par $\dfrac{t}{100}$.
:::

| Pourcentage | $50\,\%$ | $25\,\%$ | $10\,\%$ | $1\,\%$ |
|---|---|---|---|---|
| Part | la moitié | le quart | le dixième | le centième |
| Calcul | $\div 2$ | $\div 4$ | $\div 10$ | $\div 100$ |

:::exemple $40\,\%$ de $60$ €
$10\,\%$ de $60$ font $6$, donc $40\,\%$ font $4 \times 6 = 24$ €.
Ou bien : $\dfrac{40}{100} \times 60 = 24$.
:::

:::question $20\,\%$ d'un groupe, c'est $7$ personnes. Et le groupe entier ?
C'est $100\,\%$, donc $5$ fois $20\,\%$ : $5 \times 7 = 35$ personnes.
:::`
      },
      {
        title: '8. Écrire une proportion en pourcentage',
        content: r`On écrit la fraction $\dfrac{\text{partie}}{\text{total}}$, puis une fraction égale de dénominateur $100$.

:::exemple
$180$ places sur $300$ sont prises : $\dfrac{180}{300} = \dfrac{180 \div 3}{300 \div 3} = \dfrac{60}{100}$, soit $60\,\%$.
:::

Une partie ne dépasse pas $100\,\%$ du total.`
      },
      {
        title: '9. Lire un plan ou une carte',
        content: r`:::propriete
Sur un plan, les longueurs sont **proportionnelles** aux longueurs réelles. L'**échelle graphique** dit ce que représente un petit segment.
:::

` + PLAN + r`

:::exemple
• **Du plan à la réalité.** De P à F, il y a $6$ cm, donc $6 \times 5 = 30$ m en réalité.
• **De la réalité au plan.** Une allée de $20$ m mesure $20 \div 5 = 4$ cm sur le plan.
• **Retrouver l'échelle.** Le parc fait $40$ m de long, soit $8$ cm : $1$ cm représente $40 \div 8 = 5$ m.
:::

Pour agrandir une figure, on multiplie toutes ses longueurs par le même nombre.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Le retour à l\'unité',
        example: r`$8$ L de peinture coûtent $36$ €. Combien coûtent $5$ L ?`,
        steps: [
          r`**Chercher la valeur pour 1.** Un litre coûte $36 \div 8 = 4{,}50$ €.`,
          r`**Multiplier par la quantité cherchée.** $5 \times 4{,}50 = 22{,}50$ €.`,
          r`**Contrôler.** Pour moins de peinture, on paie bien moins de $36$ €.`
        ]
      },
      {
        title: 'Méthode : Passer par une étape commode',
        example: r`À vitesse constante, un car parcourt $28$ km en $20$ min. Quelle distance parcourt-il en $1$ h $10$ min ?`,
        steps: [
          r`**Mettre les mêmes unités.** $1$ h $10$ min, c'est $60 + 10 = 70$ min.`,
          r`**Chercher une étape commode.** $20 = 2 \times 10$ et $70 = 7 \times 10$ : on choisit $10$ min.`,
          r`**Calculer et conclure.** En $10$ min : $28 \div 2 = 14$ km. En $70$ min : $7 \times 14 = 98$ km.`
        ]
      },
      {
        title: 'Méthode : Comparer deux offres',
        example: r`Offre A : $6$ savons pour $9$ €. Offre B : $4$ savons pour $6{,}80$ €. Quelle offre est la plus avantageuse ?`,
        steps: [
          r`**Choisir la même quantité.** On compare le prix d'un savon.`,
          r`**Calculer pour chaque offre.** A : $9 \div 6 = 1{,}50$ €. B : $6{,}80 \div 4 = 1{,}70$ €.`,
          r`**Conclure.** L'offre A est la plus avantageuse.`
        ]
      },
      {
        title: 'Méthode : Calculer un prix après une baisse ou une hausse',
        example: r`Un blouson à $80$ € est soldé : son prix baisse de $30\,\%$. Quel est le nouveau prix ?`,
        steps: [
          r`**Calculer le montant de la baisse.** $10\,\%$ de $80$ font $8$, donc $30\,\%$ font $3 \times 8 = 24$ €.`,
          r`**Soustraire.** $80 - 24 = 56$ €. Pour une hausse, on ajoute.`,
          r`**Répondre.** Le nouveau prix est $56$ €.`
        ]
      },
      {
        title: 'Méthode : Exprimer une proportion en pourcentage',
        example: r`Sur $20$ choristes, $13$ sont en 6e. Quel pourcentage cela représente-t-il ?`,
        steps: [
          r`**Écrire la fraction.** C'est $\dfrac{13}{20}$.`,
          r`**Chercher le dénominateur 100.** $\dfrac{13}{20} = \dfrac{13 \times 5}{20 \times 5} = \dfrac{65}{100}$.`,
          r`**Conclure.** $65\,\%$ des choristes sont en 6e.`
        ]
      },
      {
        title: 'Méthode : Utiliser une échelle',
        example: r`Sur une carte, $2$ cm représentent $300$ m. Un chemin mesure $9$ cm sur la carte. Quelle est sa longueur réelle, en km ?`,
        steps: [
          r`**Revenir à 1 cm.** $1$ cm représente $300 \div 2 = 150$ m.`,
          r`**Multiplier.** $9$ cm représentent $9 \times 150 = 1\,350$ m.`,
          r`**Convertir.** $1$ km $= 1\,000$ m, donc le chemin mesure $1{,}35$ km.`
        ]
      },
      {
        title: 'Méthode : Calculer avec une part fixe',
        example: r`Un canoë se loue une somme fixe, plus un prix par heure. On paie $13$ € pour $2$ h et $21$ € pour $4$ h. Combien paie-t-on pour $5$ h ?`,
        steps: [
          r`**Comparer les deux prix.** $2$ h de plus coûtent $21 - 13 = 8$ €.`,
          r`**Trouver le prix d'une heure.** $8 \div 2 = 4$ €.`,
          r`**Avancer.** $5$ h, c'est $1$ h de plus que $4$ h : $21 + 4 = 25$ €.`
        ]
      }
    ],
    traps: [
      r`Croire que tout est proportionnel, comme l'âge et la taille. On fait d'abord le test du double.`,
      r`Ajouter le même nombre aux deux grandeurs : $3$ objets de plus coûtent le prix de $3$ objets, et non $3$ € de plus.`,
      r`Confondre la baisse et le nouveau prix : $10\,\%$ de $50$ €, c'est $5$ € de moins, donc $45$ € à payer.`,
      r`Oublier l'unité sur une carte : $2\,000$ m font $2$ km, et non $2\,000$ km.`
    ],
    recap: [
      r`**Proportionnel** : on multiplie toujours par le **même** nombre, le coefficient.`,
      r`**Test du double** : les deux grandeurs doivent doubler.`,
      r`**Trois chemins** : multiplier ou diviser, ajouter des colonnes, revenir à l'unité.`,
      r`$t\,\%$ d'une quantité, c'est $\dfrac{t}{100}$ de cette quantité.`,
      r`Une proportion en pourcentage : une fraction de **dénominateur $100$**.`,
      r`**Échelle** : on cherche ce que représente $1$ cm.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
