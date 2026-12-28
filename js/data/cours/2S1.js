/**
 * Cours 2S1 : statistiques descriptives. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, ligne, point, T, L } = window.MathsGenerators.atelierFigures;
  const code = (...lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';

  // Boîte à moustaches d'une série : minimum, Q1, médiane, Q3, maximum
  const X1 = (v) => 14 + 13 * v, SERIE = [2, 5, 8, 14, 21];
  const BOITE = fig('Boîte à moustaches au-dessus d\'un axe gradué de 0 à 24. Minimum 2, premier quartile 5, médiane 8, troisième quartile 14, maximum 21. La boîte va de 5 à 14, avec un trait à 8. Une moustache va de 2 à 5, l\'autre de 14 à 21.',
    L(X1(2), 62, X1(5), 62, { c: C.bleu, w: 2 }) + L(X1(14), 62, X1(21), 62, { c: C.bleu, w: 2 }) + L(X1(2), 52, X1(2), 72, { c: C.bleu, w: 2 }) + L(X1(21), 52, X1(21), 72, { c: C.bleu, w: 2 })
    + rect(X1(5), 44, 13 * 9, 36, { fond: C.bleu, f: 0.18, c: C.bleu, w: 2 }) + L(X1(8), 44, X1(8), 80, { c: C.rouge, w: 3 })
    + SERIE.map((v, i) => T(X1(v), i % 4 ? 34 : 44, ['min', 'Q₁', 'Me', 'Q₃', 'max'][i], { t: 14, g: 700, c: i === 2 ? C.rouge : C.bleu })).join('')
    + L(X1(0), 100, X1(24) + 6, 100) + Array.from({ length: 13 }, (_, i) => L(X1(2 * i), 96, X1(2 * i), 104) + T(X1(2 * i), 120, 2 * i, { t: 13 })).join('')
    + T(X1(12), 142, 'Durée (en min)', { t: 13, c: C.gris }));

  // Même moyenne, même étendue, dispersions différentes
  const NOTES = [6, 8, 10, 12, 14];
  const paquet = (x0, eff, nom, c) => T(x0 + 70, -4, nom, { t: 14, g: 700, c }) + eff.map((e, i) => rect(x0 + 6 + 27 * i, 128 - 16 * e, 20, 16 * e, { fond: c, f: 0.3, c, w: 1.5 }) + (e ? T(x0 + 16 + 27 * i, 122 - 16 * e, e, { t: 13 }) : '') + T(x0 + 16 + 27 * i, 145, NOTES[i], { t: 13 })).join('') + L(x0, 128, x0 + 140, 128);
  const DISPERSION = fig('Deux diagrammes en barres, avec les notes 6, 8, 10, 12 et 14. Groupe 1 : effectifs 1, 1, 6, 1, 1. Groupe 2 : effectifs 4, 1, 0, 1, 4. Dans le groupe 1, la plupart des notes sont égales à 10 ; dans le groupe 2, elles en sont loin.',
    paquet(0, [1, 1, 6, 1, 1], 'Groupe 1', C.bleu) + paquet(172, [4, 1, 0, 1, 4], 'Groupe 2', C.orange) + T(70, 166, 'Note', { t: 13, c: C.gris }) + T(242, 166, 'Note', { t: 13, c: C.gris }));

  // Masses de 50 colis : histogramme, puis polygone des fréquences cumulées
  const EFF = [5, 15, 20, 10];
  const HISTO = fig('Histogramme des masses de 50 colis. Classe [0 ; 2[ : effectif 5. Classe [2 ; 4[ : effectif 15. Classe [4 ; 6[ : effectif 20. Classe [6 ; 8[ : effectif 10. Les rectangles se touchent.',
    [0, 5, 10, 15, 20].map((e) => L(30, 150 - 6 * e, 278, 150 - 6 * e, { c: C.gris, w: 0.6 }) + T(24, 155 - 6 * e, e, { t: 13, a: 'end' })).join('')
    + EFF.map((e, i) => rect(30 + 62 * i, 150 - 6 * e, 62, 6 * e, { fond: C.bleu, f: 0.25, c: C.bleu, w: 1.8 })).join('')
    + L(30, 150, 290, 150) + [0, 2, 4, 6, 8].map((v) => T(30 + 31 * v, 168, v, { t: 13 })).join('')
    + T(8, 14, 'Effectif', { t: 13, a: 'start', c: C.gris }) + T(154, 188, 'Masse (en kg)', { t: 13, c: C.gris }));
  /** Polygone : bornes x, fréquences cumulées c, médiane m (facultative) */
  const polygone = (dit, x, c, nom, m) => {
    const u = 240 / (x[x.length - 1] - x[0]), X = (v) => 44 + u * (v - x[0]), Y = (p) => 168 - 1.44 * p;
    return fig(dit, [10, 30, 50, 70, 90].map((p) => L(44, Y(p), 290, Y(p), { c: C.gris, w: 0.4 })).join('') + [0, 20, 40, 60, 80, 100].map((p) => L(44, Y(p), 290, Y(p), { c: C.gris, w: p ? 0.6 : 2 }) + T(38, Y(p) + 5, p, { t: 13, a: 'end' })).join('')
      + x.map((v) => L(X(v), Y(0), X(v), Y(100), { c: C.gris, w: 0.6 }) + T(X(v), 186, v, { t: 13 })).join('') + ligne(x.map((v, i) => [X(v), Y(c[i])]), { c: C.bleu, w: 2.5 }) + x.map((v, i) => point([X(v), Y(c[i])], C.bleu)).join('')
      + (m ? L(44, Y(50), X(m), Y(50), { c: C.rouge, w: 2, d: '5 4' }) + L(X(m), Y(50), X(m), Y(0), { c: C.rouge, w: 2, d: '5 4' }) + T(X(m) + 6, Y(50) + 22, 'Me', { t: 14, g: 700, c: C.rouge, a: 'start', h: 1 }) + T(38, Y(50) + 5, 50, { t: 13, a: 'end', c: C.rouge, g: 700 }) : '')
      + T(4, 14, 'Fréquence cumulée (en %)', { t: 13, a: 'start', c: C.gris }) + T(166, 206, nom, { t: 13, c: C.gris }));
  };
  const POLYGONE = polygone('Polygone des fréquences cumulées croissantes, en pourcentage. Points reliés par des segments : (0 ; 0), (2 ; 10), (4 ; 40), (6 ; 80), (8 ; 100). Un trait en pointillés part de 50 sur l\'axe vertical, rejoint le polygone, puis descend jusqu\'à 4,5 sur l\'axe horizontal : c\'est la médiane.', [0, 2, 4, 6, 8], [0, 10, 40, 80, 100], 'Masse (en kg)', 4.5);
  const TRAJETS = polygone('Polygone des fréquences cumulées croissantes, en pourcentage. Points reliés par des segments : (0 ; 0), (10 ; 10), (20 ; 40), (30 ; 80), (40 ; 90), (50 ; 100).', [0, 10, 20, 30, 40, 50], [0, 10, 40, 80, 90, 100], 'Durée (en min)');

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2S1'] || {};
  window.MATHS_COURSES['2S1'] = {
    title: '2S1 : Statistiques descriptives, séries regroupées en classes et tableaux croisés',
    domain: 'Probabilités et Statistiques',
    intro: r`Deux lignes de bus ont le même retard moyen : $4$ minutes. Sur la première, le retard va toujours de $3$ à $5$ minutes. Sur la seconde, il est souvent nul, mais il atteint parfois $20$ minutes. Laquelle prendre un jour d'examen ?

**La question du chapitre :** comment résumer beaucoup de données par quelques nombres bien choisis, et que disent vraiment ces nombres ?`,
    prerequis: [
      { id: 'Org2', pour: 'moyenne, médiane, étendue et quartiles' },
      { id: '2N5', pour: 'calculer une proportion et un pourcentage' },
      { id: '2N1', pour: 'intervalles comme $[2 ; 4[$' }
    ],
    objectives: [
      'Lire un diagramme en barres, circulaire ou semi-circulaire.',
      'Calculer une moyenne pondérée et utiliser sa linéarité.',
      'Déterminer médiane et quartiles, lire une boîte à moustaches.',
      'Calculer et interpréter un écart type.',
      'Comparer deux séries avec un couple d\'indicateurs adapté.',
      'Prévoir l\'effet de l\'ajout ou de la suppression d\'une valeur.',
      'Exploiter une série regroupée en classes : histogramme, polygone, moyenne, médiane.',
      'Calculer des fréquences marginales et conditionnelles dans un tableau croisé.',
      'Lire un programme Python qui traite des données.'
    ],
    keyPoints: [
      {
        title: '1. Lire un diagramme',
        content: r`:::definition Effectif et fréquence
L'**effectif** d'une valeur est le nombre de fois où elle apparaît. Sa **fréquence** est la part qu'elle représente :
$$\text{fréquence} = \frac{\text{effectif}}{\text{effectif total}}$$
:::

• **Diagramme en barres** : la hauteur d'une barre donne l'effectif. On lit d'abord les graduations de l'axe.
• **Diagramme circulaire** : les angles sont proportionnels aux effectifs. Le disque entier, $360^\circ$, représente $100\,\%$. Dans un diagramme **semi-circulaire**, c'est $180^\circ$ qui représente $100\,\%$.

:::exemple Du secteur à l'effectif
Un disque représente $240$ personnes. Un secteur mesure $72^\circ$.
$\dfrac{72}{360} = 0{,}2 = 20\,\%$, et $0{,}2 \times 240 = 48$ personnes.
Un secteur de $108^\circ$ dans le même disque représente $\dfrac{48 \times 108}{72} = 72$ personnes.
:::

:::question Un angle de $90^\circ$ représente-t-il toujours un quart des données ?
Non : un quart du disque, mais la **moitié** d'un diagramme semi-circulaire.
:::`
      },
      {
        title: '2. La moyenne : chaque valeur compte avec son effectif',
        content: r`:::definition Moyenne pondérée
Les valeurs $x_1, \dots, x_p$ ont pour effectifs $n_1, \dots, n_p$. L'effectif total est $N$.
$$\overline{x} = \frac{n_1 x_1 + n_2 x_2 + \dots + n_p x_p}{N}$$
Avec les fréquences : $\overline{x} = f_1 x_1 + \dots + f_p x_p$.
:::

:::exemple
On demande à $10$ élèves leur nombre de séances de sport par semaine.

| Séances | $0$ | $1$ | $2$ | $5$ |
|---|---|---|---|---|
| Effectif | $3$ | $4$ | $2$ | $1$ |

$3 \times 0 + 4 \times 1 + 2 \times 2 + 1 \times 5 = 13$ et $\overline{x} = \dfrac{13}{10} = 1{,}3$ séance.
:::

:::attention
$\dfrac{0 + 1 + 2 + 5}{4} = 2$ n'est pas la moyenne : ce calcul fait compter l'unique élève à $5$ séances autant que les quatre élèves à une séance.
:::

:::idee La somme se retrouve
**Somme des valeurs $= N \times \overline{x}$.** Après $4$ notes de moyenne $11$, quelle note faut-il pour atteindre $12$ de moyenne ? La somme doit passer de $4 \times 11 = 44$ à $5 \times 12 = 60$ : il faut $16$.
:::

:::propriete Linéarité de la moyenne
Si chaque valeur $x$ devient $ax + b$, la moyenne $\overline{x}$ devient $a\overline{x} + b$.
:::

:::exemple
Des livres coûtent en moyenne $20$ €. Chaque prix augmente de $10\,\%$, puis de $3$ €. Le nouveau prix moyen est $1{,}1 \times 20 + 3 = 25$ €.
:::

:::demonstration Pourquoi la moyenne suit
1. On note $S$ la somme des $N$ valeurs : $\overline{x} = \dfrac{S}{N}$.
2. On remplace chaque $x$ par $ax + b$, puis on additionne : la nouvelle somme est $aS + Nb$.
3. On divise par $N$ : $\dfrac{aS + Nb}{N} = a \times \dfrac{S}{N} + b = a\overline{x} + b$.
:::`
      },
      {
        title: '3. Médiane, quartiles et boîte à moustaches',
        content: r`:::idee
On **range** les valeurs dans l'ordre croissant, puis on coupe la série en quatre parties d'effectifs à peu près égaux.
:::

:::definition
• **Médiane $Me$** : si $N$ est impair, c'est la valeur du milieu. Si $N$ est pair, c'est la demi-somme des deux valeurs du milieu.
• **Premier quartile $Q_1$** : la plus petite valeur **de la série** telle qu'au moins $25\,\%$ des valeurs soient inférieures ou égales à elle.
• **Troisième quartile $Q_3$** : de même avec $75\,\%$.
• **Écart interquartile** : $Q_3 - Q_1$. **Étendue** : maximum moins minimum.
:::

:::propriete Rang des quartiles
Le rang de $Q_1$ est $\dfrac{N}{4}$, celui de $Q_3$ est $\dfrac{3N}{4}$. Si le résultat n'est pas entier, on prend l'entier **juste au-dessus**.
:::

:::exemple
Durées de $11$ appels, en minutes : $2$ ; $3$ ; $5$ ; $5$ ; $6$ ; $8$ ; $9$ ; $12$ ; $14$ ; $15$ ; $21$.
• La médiane est la 6e valeur : $Me = 8$.
• $\dfrac{11}{4} = 2{,}75$ : $Q_1$ est la 3e valeur, $Q_1 = 5$.
• $\dfrac{3 \times 11}{4} = 8{,}25$ : $Q_3$ est la 9e valeur, $Q_3 = 14$.
• Écart interquartile : $14 - 5 = 9$ min. Étendue : $21 - 2 = 19$ min.
:::

La **boîte à moustaches**, ou diagramme en boîte, montre ces cinq nombres d'un coup d'œil :

` + BOITE + r`

La boîte va de $Q_1$ à $Q_3$ : elle contient au moins la moitié des valeurs. Sa largeur est l'écart interquartile. D'un bout à l'autre des moustaches, on lit l'étendue.

:::question La partie droite de la boîte est deux fois plus large que la gauche. Contient-elle deux fois plus de valeurs ?
Non. Chaque partie contient environ un quart des valeurs. Une partie large signifie que ses valeurs sont plus **étalées**.
:::`
      },
      {
        title: '4. L\'écart type : la dispersion autour de la moyenne',
        content: r`Ces deux groupes ont la même moyenne, $10$, et la même étendue, $14 - 6 = 8$. Pourtant, ils ne se ressemblent pas.

` + DISPERSION + r`

Il faut un nombre qui tienne compte de **toutes** les valeurs, et de leur distance à la moyenne.

:::definition Variance et écart type
La **variance** $V$ est la moyenne des carrés des écarts à la moyenne :
$$V = \frac{n_1(x_1 - \overline{x})^2 + \dots + n_p(x_p - \overline{x})^2}{N}$$
L'**écart type** est $\sigma = \sqrt{V}$ (parfois noté $s$). Il a la même unité que les valeurs.
:::

:::exemple Les deux groupes
Les écarts à la moyenne $10$ sont $-4$, $-2$, $0$, $2$ et $4$. Leurs carrés sont $16$, $4$, $0$, $4$ et $16$.
• Groupe 1 : $V = \dfrac{16 + 4 + 6 \times 0 + 4 + 16}{10} = 4$, donc $\sigma = 2$.
• Groupe 2 : $V = \dfrac{4 \times 16 + 4 + 4 + 4 \times 16}{10} = 13{,}6$, donc $\sigma \approx 3{,}7$.
Le groupe 2 est plus dispersé.
:::

:::propriete Effet d'une transformation
• Ajouter le même nombre à toutes les valeurs ne change ni l'écart type ni l'étendue : les écarts restent les mêmes.
• Multiplier toutes les valeurs par $a > 0$ multiplie l'écart type et l'étendue par $a$.
:::

:::remarque À la calculatrice
On saisit les valeurs et les effectifs, puis on lit $\sigma$. L'autre écart type affiché, souvent noté $s$ ou $s_x$, divise par $N - 1$ : ce n'est pas celui du cours.
:::

:::question Peut-on trouver un écart type plus grand que l'étendue ?
Non. Aucune valeur n'est plus loin de la moyenne que l'étendue. Un tel résultat signale une erreur : souvent, la racine carrée oubliée.
:::`
      },
      {
        title: '5. Comparer deux séries, repérer une valeur extrême',
        content: r`On compare avec le **même couple** d'indicateurs : d'abord la position, puis la dispersion.

| Couple | Position | Dispersion | Valeurs extrêmes |
|---|---|---|---|
| Moyenne et écart type | $\overline{x}$ | $\sigma$ | très sensible |
| Médiane et quartiles | $Me$ | $Q_3 - Q_1$ | peu sensible |

La série la plus **homogène** est celle dont l'indicateur de dispersion est le plus petit.

:::exemple Un salaire très différent
Cinq salaires, en euros : $1\,500$ ; $1\,600$ ; $1\,700$ ; $1\,800$ ; $8\,400$.
• La moyenne est $3\,000$ € : quatre salariés sur cinq gagnent moins. La médiane, $1\,700$ €, décrit mieux ce groupe.
• On supprime $8\,400$ € : la moyenne tombe à $1\,650$ €, la médiane passe seulement de $1\,700$ à $1\,650$ €.
:::

:::propriete Ajouter une valeur
Si on ajoute une valeur $v$ à une série de $N$ valeurs de moyenne $\overline{x}$, la nouvelle moyenne est $\dfrac{N\overline{x} + v}{N + 1}$.
Elle augmente si $v > \overline{x}$, et diminue si $v < \overline{x}$.
:::

:::exemple
Huit notes ont pour moyenne $11$. On ajoute un $20$ : $\dfrac{8 \times 11 + 20}{9} = \dfrac{108}{9} = 12$.
:::

:::question Peut-on comparer deux moyennes sur des boîtes à moustaches ?
En général, non : une boîte montre la médiane et les quartiles, pas la moyenne.
:::`
      },
      {
        title: '6. Regrouper en classes : histogramme et moyenne',
        content: r`Quand les valeurs sont nombreuses et toutes différentes (masses, durées), on les regroupe en **classes de même amplitude**. Voici les masses de $50$ colis :

` + HISTO + r`

La classe $[2 ; 4[$ contient les masses de $2$ kg inclus à $4$ kg exclu : il y en a $15$. L'amplitude de chaque classe est $2$ kg.

:::definition Histogramme
Les rectangles se touchent. Avec des classes de même amplitude, leur hauteur est proportionnelle à l'effectif.
:::

:::propriete Moyenne d'une série en classes
• On connaît la moyenne de chaque classe : on calcule la moyenne de ces moyennes, **pondérée** par les effectifs. Le résultat est exact.
• On ne la connaît pas : on suppose les valeurs **uniformément réparties** dans chaque classe, et on prend son **centre**. Le résultat est une estimation.
:::

:::exemple
Centres des classes : $1$, $3$, $5$ et $7$ kg.
$5 \times 1 + 15 \times 3 + 20 \times 5 + 10 \times 7 = 220$, donc $\overline{x} \approx \dfrac{220}{50} = 4{,}4$ kg.
:::

:::remarque Pour aller plus loin : des classes d'amplitudes différentes
C'est alors l'**aire** du rectangle qui est proportionnelle à l'effectif. La hauteur s'obtient en divisant l'effectif par l'amplitude : sinon, une classe large paraîtrait trop importante.
:::`
      },
      {
        title: '7. Fréquences cumulées et classe médiane',
        content: r`:::idee
Quelle part des colis pèse moins de $4$ kg ? On additionne les fréquences des classes placées **avant** $4$.
:::

| Classe | $[0 ; 2[$ | $[2 ; 4[$ | $[4 ; 6[$ | $[6 ; 8[$ |
|---|---|---|---|---|
| Fréquence (%) | $10$ | $30$ | $40$ | $20$ |
| Cumulée (%) | $10$ | $40$ | $80$ | $100$ |

Le **polygone des fréquences cumulées croissantes** relie les points d'abscisse la **borne supérieure** d'une classe et d'ordonnée sa fréquence cumulée. Il part de la borne inférieure de la première classe, à $0\,\%$.

` + POLYGONE + r`

:::exemple Lire le polygone
• Le point d'abscisse $6$ a pour ordonnée $80$ : $80\,\%$ des colis pèsent strictement moins de $6$ kg, et $20\,\%$ pèsent $6$ kg ou plus.
• Entre $2$ et $6$ kg : $80 - 10 = 70$, soit $70\,\%$ des colis.
:::

:::definition Classe médiane
C'est la classe dans laquelle la fréquence cumulée atteint $50\,\%$, c'est-à-dire l'effectif cumulé $\dfrac{N}{2}$.
:::

:::exemple Estimer la médiane
On passe de $40\,\%$ à $80\,\%$ dans $[4 ; 6[$ : c'est la classe médiane. Il manque $10\,\%$ sur les $40\,\%$ de la classe, donc le quart de son amplitude (répartition uniforme) :
$$Me \approx 4 + 2 \times \frac{10}{40} = 4{,}5 \text{ kg}$$
C'est l'abscisse du point d'ordonnée $50$ du polygone.
:::

:::question Pourquoi la borne supérieure, et pas le centre ?
Les $15$ colis de $[2 ; 4[$ ne sont tous comptés qu'une fois arrivé à $4$ kg.
:::`
      },
      {
        title: '8. Croiser deux variables : que veut dire « parmi » ?',
        content: r`:::definition Nature d'une variable
• **Quantitative** : ses valeurs sont des nombres sur lesquels calculer a un sens (taille, durée).
• **Qualitative** : ses valeurs, les **modalités**, sont des catégories. Elle est **ordinale** si elles se rangent naturellement (niveau de satisfaction), **nominale** sinon (couleur, métier).
:::

On interroge $300$ spectateurs sur leur billet et leur avis. Le **tableau croisé** donne les effectifs :

| | Ont aimé | N'ont pas aimé | Total |
|---|---|---|---|
| Plein tarif | $90$ | $30$ | $120$ |
| Tarif réduit | $126$ | $54$ | $180$ |
| Total | $216$ | $84$ | $300$ |

:::definition Deux sortes de fréquences
• **Fréquence marginale** : un total de ligne ou de colonne, divisé par l'effectif total.
• **Fréquence conditionnelle** de $A$ **parmi** $B$ : on ne regarde que $B$.
$$\frac{\text{effectif de } A \text{ et } B}{\text{effectif de } B}$$
:::

:::exemple
• Ont aimé, dans toute la salle : $\dfrac{216}{300} = 0{,}72 = 72\,\%$.
• Ont aimé, **parmi** les tarifs réduits : $\dfrac{126}{180} = 0{,}7 = 70\,\%$.
• Tarifs réduits, **parmi** ceux qui ont aimé : $\dfrac{126}{216} \approx 0{,}58$.
Le numérateur $126$ ne change pas, mais la population de référence, au dénominateur, change tout.
:::

Le mot « parmi » est souvent caché : « $70\,\%$ **des** tarifs réduits ont aimé » veut dire « $70\,\%$ **parmi** les tarifs réduits ».

:::question $126$ tarifs réduits ont aimé, contre $90$ pleins tarifs. Le film a-t-il plus de succès à tarif réduit ?
Non. À plein tarif, $\dfrac{90}{120} = 75\,\%$ ont aimé, contre $70\,\%$ à tarif réduit. Pour comparer deux groupes d'effectifs différents, on compare des **fréquences**.
:::`
      },
      {
        title: '9. Des données lues par un programme',
        content: r`Dans ces fonctions, $L$ est la série de valeurs. L'instruction « for x in L » prend ses valeurs une à une, et « len(L) » donne leur nombre. On doit savoir les **lire**, pas les réécrire.` + code('from math import sqrt', '', 'def moyenne(L):', '    s = 0', '    for x in L:', '        s = s + x', '    return s / len(L)', '', 'def ecart_type(L):', '    m = moyenne(L)', '    s = 0', '    for x in L:', '        s = s + (x - m) ** 2', '    return sqrt(s / len(L))', '', 'def proportion(L, m, s):', '    n = 0', '    for x in L:', '        if m - 2*s <= x <= m + 2*s:', '            n = n + 1', '    return n / len(L)')
          + r`**Pour aller plus loin** : la dernière fonction donne la part des valeurs situées à deux écarts types au plus de la moyenne $m$, c'est-à-dire dans $[m - 2s ; m + 2s]$. Avec $m = 10$ et $s = 2$, c'est l'intervalle $[6 ; 14]$. Dans beaucoup de séries, cette part est grande, souvent proche de $95\,\%$.

**Trier des individus.** Un fichier contient une ligne par personne, comme « reduit;oui ». Cette fonction compte les lignes qui conviennent.` + code('def effectif(a, b):', '    n = 0', '    fichier = open("avis.csv", "r")', '    for ligne in fichier:', '        ligne = ligne.strip()', '        tarif, avis = ligne.split(";")', '        if tarif == a and avis == b:', '            n = n + 1', '    fichier.close()', '    return n')
          + r`L'instruction « split » coupe la ligne au point-virgule : la variable « tarif » reçoit le premier mot, « avis » le second.

| Condition | Lignes comptées |
|---|---|
| A **and** B | celles qui vérifient A et B |
| A **or** B | celles qui vérifient A, ou B, ou les deux |
| A **and not** B | celles qui vérifient A, mais pas B |

:::exemple Une fréquence conditionnelle
Le programme trouve $126$ lignes « reduit;oui » et $54$ lignes « reduit;non ». La fréquence de « oui » parmi « reduit » est $\dfrac{126}{126 + 54} = 0{,}7$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer $Me$, $Q_1$ et $Q_3$',
        example: r`Douze notes : $14$ ; $7$ ; $18$ ; $10$ ; $5$ ; $12$ ; $9$ ; $16$ ; $8$ ; $11$ ; $17$ ; $13$.`,
        steps: [
          r`**Ranger les valeurs.** $5$ ; $7$ ; $8$ ; $9$ ; $10$ ; $11$ ; $12$ ; $13$ ; $14$ ; $16$ ; $17$ ; $18$. L'effectif est $N = 12$.`,
          r`**Trouver la médiane.** $N$ est pair : on prend la demi-somme des 6e et 7e valeurs. $Me = \dfrac{11 + 12}{2} = 11{,}5$.`,
          r`**Trouver les quartiles.** $\dfrac{12}{4} = 3$ : $Q_1$ est la 3e valeur, $Q_1 = 8$. $\dfrac{3 \times 12}{4} = 9$ : $Q_3$ est la 9e valeur, $Q_3 = 14$.`,
          r`**Contrôler.** $Q_1$ et $Q_3$ sont des valeurs de la série, et $Q_1 \leqslant Me \leqslant Q_3$.`
        ]
      },
      {
        title: 'Méthode : Calculer la moyenne et l\'écart type d\'une série',
        example: r`Dix notes : $8$ (obtenue $2$ fois), $10$ ($3$ fois), $12$ ($4$ fois) et $15$ ($1$ fois).`,
        steps: [
          r`**Calculer la moyenne.** $2 \times 8 + 3 \times 10 + 4 \times 12 + 1 \times 15 = 109$ et $\overline{x} = \dfrac{109}{10} = 10{,}9$.`,
          r`**Élever les écarts au carré.** $(8 - 10{,}9)^2 = 8{,}41$ ; $(10 - 10{,}9)^2 = 0{,}81$ ; $(12 - 10{,}9)^2 = 1{,}21$ ; $(15 - 10{,}9)^2 = 16{,}81$.`,
          r`**Calculer la variance.** On pondère par les effectifs : $2 \times 8{,}41 + 3 \times 0{,}81 + 4 \times 1{,}21 + 16{,}81 = 40{,}9$, donc $V = \dfrac{40{,}9}{10} = 4{,}09$.`,
          r`**Prendre la racine carrée.** $\sigma = \sqrt{4{,}09} \approx 2{,}02$. C'est bien moins que l'étendue, $15 - 8 = 7$.`
        ]
      },
      {
        title: 'Méthode : Calculer la moyenne de deux groupes réunis',
        example: r`Une classe de $20$ élèves a $12$ de moyenne ; une classe de $30$ élèves a $9$. Quelle est la moyenne des $50$ élèves ?`,
        steps: [
          r`**Retrouver les sommes.** $20 \times 12 = 240$ et $30 \times 9 = 270$.`,
          r`**Diviser la somme totale.** $\overline{x} = \dfrac{240 + 270}{50} = \dfrac{510}{50} = 10{,}2$.`,
          r`**Contrôler.** Le résultat est plus proche de $9$, la moyenne de la classe la plus nombreuse. Ce n'est pas $\dfrac{12 + 9}{2} = 10{,}5$.`
        ]
      },
      {
        title: 'Méthode : Quartiles et médiane avec les effectifs cumulés',
        example: r`Nombre de frères et sœurs de $25$ élèves : $0$ ($4$ élèves), $1$ ($9$), $2$ ($7$), $3$ ($3$) et $4$ ($2$).`,
        steps: [
          r`**Cumuler les effectifs.** $4$ ; $13$ ; $20$ ; $23$ ; $25$. Les rangs $1$ à $4$ valent $0$, les rangs $5$ à $13$ valent $1$, les rangs $14$ à $20$ valent $2$.`,
          r`**Lire la médiane.** $N = 25$ est impair : c'est la 13e valeur, $Me = 1$.`,
          r`**Lire les quartiles.** $\dfrac{25}{4} = 6{,}25$ : 7e valeur, $Q_1 = 1$. $\dfrac{3 \times 25}{4} = 18{,}75$ : 19e valeur, $Q_3 = 2$.`,
          r`**Conclure.** Au moins la moitié des élèves ont $1$ ou $2$ frères et sœurs. L'écart interquartile est $2 - 1 = 1$.`
        ]
      },
      {
        title: 'Méthode : Moyenne et médiane d\'une série regroupée en classes',
        example: r`Durée de trajet de $40$ élèves, en minutes.

| Classe | Effectif |
|---|---|
| $[0 ; 10[$ | $6$ |
| $[10 ; 20[$ | $10$ |
| $[20 ; 30[$ | $16$ |
| $[30 ; 40[$ | $6$ |
| $[40 ; 50[$ | $2$ |`,
        steps: [
          r`**Prendre les centres.** $5$ ; $15$ ; $25$ ; $35$ ; $45$ : on suppose la répartition uniforme.`,
          r`**Estimer la moyenne.** $6 \times 5 + 10 \times 15 + 16 \times 25 + 6 \times 35 + 2 \times 45 = 880$, donc $\overline{x} \approx \dfrac{880}{40} = 22$ min.`,
          r`**Trouver la classe médiane.** Effectifs cumulés : $6$ ; $16$ ; $32$ ; $38$ ; $40$. On atteint $\dfrac{40}{2} = 20$ dans la classe $[20 ; 30[$.`,
          r`**Estimer la médiane.** Il manque $20 - 16 = 4$ élèves sur les $16$ de la classe : $Me \approx 20 + 10 \times \dfrac{4}{16} = 22{,}5$ min, bien dans la classe médiane.`
        ]
      },
      {
        title: 'Méthode : Compléter un tableau croisé à partir de pourcentages',
        example: r`Sur $500$ clients, $300$ sont anciens et $200$ nouveaux. $80\,\%$ des anciens et $45\,\%$ des nouveaux sont satisfaits. Parmi les satisfaits, quelle est la part de nouveaux ?`,
        steps: [
          r`**Passer aux effectifs.** Anciens satisfaits : $0{,}8 \times 300 = 240$. Nouveaux satisfaits : $0{,}45 \times 200 = 90$.`,
          r`**Remplir le tableau.** Les cases qui manquent s'obtiennent par soustraction.

| | Satisfaits | Non satisfaits | Total |
|---|---|---|---|
| Anciens | $240$ | $60$ | $300$ |
| Nouveaux | $90$ | $110$ | $200$ |
| Total | $330$ | $170$ | $500$ |`,
          r`**Repérer la population de référence.** « Parmi les satisfaits » : on divise par $330$.`,
          r`**Conclure.** $\dfrac{90}{330} = \dfrac{3}{11} \approx 27\,\%$ des satisfaits sont nouveaux. Ce n'est pas $45\,\%$, la part de satisfaits parmi les nouveaux.`
        ]
      },
      {
        title: 'Méthode : Lire un polygone des fréquences cumulées',
        example: r`Durées de trajet de $40$ élèves :

` + TRAJETS + r`

Combien d'élèves mettent au moins $40$ min ? Estimer la médiane.`,
        steps: [
          r`**Lire une ordonnée.** En $40$, on lit $90$ : $90\,\%$ des durées sont strictement inférieures à $40$ min.`,
          r`**Prendre le complément.** $100 - 90 = 10$ : $10\,\%$ des élèves mettent au moins $40$ min, soit $0{,}1 \times 40 = 4$ élèves.`,
          r`**Chercher l'ordonnée 50.** Elle est atteinte entre les points $(20 ; 40)$ et $(30 ; 80)$.`,
          r`**Conclure par proportionnalité.** $Me \approx 20 + 10 \times \dfrac{50 - 40}{80 - 40} = 22{,}5$ min.`
        ]
      },
      {
        title: 'Méthode : Comparer deux séries',
        example: r`À un même contrôle, la classe A a pour moyenne $11{,}2$ et pour écart type $1{,}8$. La classe B a pour moyenne $12{,}1$ et pour écart type $4{,}3$.`,
        steps: [
          r`**Vérifier les indicateurs.** On a le même couple (moyenne ; écart type) pour les deux classes : on peut comparer.`,
          r`**Comparer les positions.** $12{,}1 > 11{,}2$ : en moyenne, la classe B réussit mieux.`,
          r`**Comparer les dispersions.** $1{,}8 < 4{,}3$ : les notes de la classe A sont plus proches de leur moyenne.`,
          r`**Conclure avec les deux.** La classe B a de meilleurs résultats en moyenne, la classe A est plus homogène.`
        ]
      }
    ],
    traps: [
      r`Chercher la médiane sans ranger la série : la valeur écrite au milieu de la liste n'est pas la médiane. On range **d'abord**.`,
      r`Arrondir le rang d'un quartile à l'entier inférieur : avec $N = 10$, $2$ valeurs sur $10$ font moins de $25\,\%$. On prend l'entier **au-dessus** de $2{,}5$, la 3e valeur.`,
      r`Faire la demi-somme de deux valeurs pour un quartile : elle ne sert que pour la médiane, quand $N$ est pair. $Q_1$ et $Q_3$ sont des valeurs de la série.`,
      r`S'arrêter à la variance : l'écart type est sa **racine carrée**.`,
      r`Confondre étendue et écart type : l'étendue ne dépend que des deux valeurs extrêmes, l'écart type de toutes.`,
      r`Échanger « $A$ parmi $B$ » et « $B$ parmi $A$ » : on divise par l'effectif du groupe qui suit « parmi ».`
    ],
    recap: [
      r`$\overline{x} = \dfrac{n_1 x_1 + n_2 x_2 + \dots + n_p x_p}{N}$, et la somme des valeurs est $N \times \overline{x}$.`,
      r`Si chaque $x$ devient $ax + b$ (avec $a > 0$) : $\overline{x}$ devient $a\overline{x} + b$, et $\sigma$ devient $a\sigma$.`,
      r`Rang de $Q_1$ : $\dfrac{N}{4}$ ; rang de $Q_3$ : $\dfrac{3N}{4}$ ; arrondis à l'entier **supérieur**.`,
      r`$\sigma = \sqrt{V}$, où $V$ est la moyenne des carrés des écarts à la moyenne.`,
      r`Valeurs extrêmes : la moyenne et l'écart type changent beaucoup, la médiane et l'écart interquartile peu.`,
      r`Série en classes : centres pour la moyenne, bornes supérieures pour le polygone, $50\,\%$ pour la médiane.`,
      r`Fréquence de $A$ parmi $B$ : on divise par l'effectif de $B$.`
    ],
    flashcards: avant.flashcards
  };
})();
