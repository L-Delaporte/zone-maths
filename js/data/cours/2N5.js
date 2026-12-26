/**
 * Cours 2N5 : proportions, pourcentages et évolutions. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const INK = 'var(--text-main, #0f172a)', GRIS = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)';
  const fig = (w, h, label, body) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${body}</svg>`;
  const T = (x, y, s, c = INK, plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="16" fill="${c}"${plus}>${s}</text>`;
  const GRAS = ' font-weight="700"';
  const boite = (x, w, nom, valeur) => T(x + w / 2, 16, nom, GRIS) + `<rect x="${x}" y="26" width="${w}" height="58" rx="8" fill="${BLEU}" fill-opacity="0.1" stroke="${GRIS}" stroke-width="1.5"/>` + T(x + w / 2, 61, valeur, INK, GRAS);
  // Flèche horizontale de x1 à x2, dans un sens ou dans l'autre
  const fleche = (x1, x2, y, c) => { const s = x2 > x1 ? -1 : 1; return `<path d="M${x1} ${y} H${x2 + 8 * s}" stroke="${c}" stroke-width="2.5" fill="none"/><path d="M${x2} ${y} l${10 * s} -6 v12 z" fill="${c}"/>`; };

  // Le schéma du chapitre : départ, coefficient multiplicateur, arrivée, et le retour
  const schema = (depart, arrivee, aller, retour, label) => fig(330, 102, label,
    boite(4, 96, 'départ', depart) + boite(230, 96, 'arrivée', arrivee)
    + fleche(107, 223, 45, BLEU) + T(165, 36, aller, BLEU, GRAS) + fleche(223, 107, 67, ROUGE) + T(165, 90, retour, ROUGE, GRAS));
  const SCHEMA = schema('V<tspan font-size="12" dy="4">D</tspan>', 'V<tspan font-size="12" dy="4">A</tspan>', '× CM', '÷ CM', 'Deux cases. À gauche, la valeur de départ ; à droite, la valeur d\'arrivée. Une flèche va du départ à l\'arrivée : multiplier par CM. Une flèche revient de l\'arrivée au départ : diviser par CM.');
  const RETOUR = schema('80 €', '100 €', '× 1,25', '× 0,8', 'Deux cases. Départ : 80 euros, arrivée : 100 euros. La flèche du départ à l\'arrivée est marquée × 1,25. La flèche du retour, de 100 euros à 80 euros, est marquée × 0,8.');

  // Deux évolutions de suite : la veste de l'introduction
  const VESTE = fig(330, 138, 'Trois cases : 100 euros, puis 70 euros, puis 56 euros. De 100 à 70, une flèche marquée × 0,7. De 70 à 56, une flèche marquée × 0,8. Dessous, une grande flèche va directement de 100 à 56 ; elle est marquée × 0,56.',
    boite(4, 74, 'départ', '100 €') + boite(128, 74, 'soldes', '70 €') + boite(252, 74, 'caisse', '56 €')
    + fleche(82, 124, 58, BLEU) + T(103, 46, '× 0,7', BLEU, GRAS) + fleche(206, 248, 58, BLEU) + T(227, 46, '× 0,8', BLEU, GRAS)
    + `<path d="M41 88 V108 H289 V98" stroke="${VERT}" stroke-width="2.5" fill="none"/><path d="M289 89 l-6 10 h12 z" fill="${VERT}"/>` + T(165, 130, '× 0,56', VERT, GRAS));

  // Trois bandes emboîtées : 100 %, 60 %, puis 25 % de 60 %
  const bande = (y, w, c) => `<rect x="10" y="${y}" width="${w}" height="34" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="2"/>`;
  const pointille = (x, y) => `<path d="M${x} ${y} v16" stroke="${GRIS}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  const EMBOITES = fig(330, 148, 'Trois bandes, l\'une sous l\'autre, alignées à gauche. La première, entière : tous les élèves de Première. La deuxième mesure 60 % de la première : la filière générale. La troisième mesure 25 % de la deuxième : la spécialité mathématiques. Elle mesure 15 % de la première.',
    bande(6, 310, GRIS) + T(165, 28, 'toute la Première : 100 %') + pointille(10, 40) + pointille(196, 40)
    + bande(56, 186, BLEU) + T(103, 78, 'générale : 60 %', BLEU, GRAS) + pointille(10, 90) + pointille(56.5, 90)
    + bande(106, 46.5, ROUGE) + `<text x="66" y="128" font-size="16" font-weight="700" fill="${ROUGE}">spé maths : 25 % des 60 %</text>`);

  const PYTHON = [
    'En Python, une boucle répète la multiplication :',
    '```python',
    'def coefficient(t, n):',
    '    cm = 1',
    '    for k in range(n):',
    '        cm = cm * (1 + t / 100)',
    '    return cm',
    '```',
    'L\'appel `coefficient(10, 3)` renvoie `1.331`, aux arrondis près.'
  ].join('\n');

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2N5'] || {};
  window.MATHS_COURSES['2N5'] = {
    title: '2N5 : Proportions, pourcentages et évolutions',
    domain: 'Nombres et Calculs',
    intro: r`Une veste est soldée à $-30\,\%$. En caisse, une remise supplémentaire de $20\,\%$ s'applique. Paie-t-on la moitié du prix ?

**La question du chapitre :** comment calculer juste avec des pourcentages ? Un pourcentage se prend toujours **sur** une valeur précise. Un même schéma sert partout : départ, coefficient, arrivée.`,
    prerequis: [
      { id: '4P1', pour: 'prendre un pourcentage d\'une quantité' },
      { id: '4N2', pour: 'l\'inverse d\'un nombre' },
      { id: 'Org3', pour: 'augmenter ou diminuer d\'un pourcentage' }
    ],
    objectives: [
      'Calculer une proportion, une partie ou un tout.',
      'Calculer une proportion de proportion.',
      'Calculer une variation absolue et un taux d\'évolution.',
      'Passer du taux d\'évolution au coefficient multiplicateur, et inversement.',
      'Calculer un taux global, un taux réciproque.',
      'Dire si un pourcentage exprime une proportion ou une évolution.'
    ],
    keyPoints: [
      {
        title: '1. Proportion : une partie dans un tout',
        content: r`:::idee
« $35\,\%$ des élèves sont internes » : $35\,\%$ de quoi ? Une proportion compare une **partie** à un **tout**.
:::

:::definition Proportion
Une population $E$ compte $n_E$ individus. Une partie $A$ de $E$ en compte $n_A$. La **proportion** (ou fréquence) de $A$ dans $E$ est :
$$p = \frac{n_A}{n_E}$$
La partie ne dépasse pas le tout, donc $0 \le p \le 1$.
:::

:::exemple
Un lycée compte $1\,200$ élèves, dont $420$ internes :
$$p = \frac{420}{1\,200} = 0{,}35 = 35\,\%$$
Fraction, nombre décimal, pourcentage : trois écritures du même nombre.
:::

:::methode Partie, tout ou proportion ?
| On cherche | On calcule | $12$ sur $30$ |
| --- | --- | --- |
| la proportion | partie ÷ tout | $12 \div 30 = 0{,}4$ |
| la partie | proportion × tout | $0{,}4 \times 30 = 12$ |
| le tout | partie ÷ proportion | $12 \div 0{,}4 = 30$ |
:::

:::question $14$ élèves représentent $40\,\%$ d'une classe. Combien compte-t-elle d'élèves ?
On cherche le tout : $14 \div 0{,}4 = 35$ élèves. Avec $14 \times 0{,}4$, on trouverait moins que la partie.
:::`
      },
      {
        title: '2. Une proportion d\'une proportion',
        content: r`:::idee
Dans un lycée, $60\,\%$ des élèves de Première sont en filière générale. Parmi eux, $25\,\%$ suivent la spécialité maths. Quelle proportion de **tous** les élèves de Première est-ce ?
:::

` + EMBOITES + r`

Les $25\,\%$ se prennent sur la bande du milieu, pas sur la bande entière.

:::propriete
$A$ est une partie de $B$, qui est une partie de $E$ ($A \subset B \subset E$). Si $A$ représente une proportion $p_1$ de $B$, et $B$ une proportion $p_2$ de $E$, alors la proportion de $A$ dans $E$ est :
$$p = p_1 \times p_2$$
:::

:::exemple
$0{,}25 \times 0{,}6 = 0{,}15$ : $15\,\%$ des élèves de Première suivent cette spécialité.
:::

:::demonstration Pourquoi un produit ?
On remplace chaque proportion par sa définition, puis on simplifie par $n_B$ :
$$p_1 \times p_2 = \frac{n_A}{n_B} \times \frac{n_B}{n_E} = \frac{n_A}{n_E} = p$$
:::

:::question Pourquoi ne pas additionner $60\,\%$ et $25\,\%$ ?
Ils ne portent pas sur la même population. Et $85\,\%$ serait absurde : le groupe cherché n'est qu'une partie des $60\,\%$.
:::`
      },
      {
        title: '3. Variation absolue et taux d\'évolution',
        content: r`:::idee
Un goûter passe de $2$ € à $3$ €, un vélo de $200$ € à $201$ €. La hausse est la même, $1$ €, mais elle ne compte pas autant. On la compare au prix **de départ**.
:::

:::definition
Une grandeur passe d'une valeur de départ $V_D > 0$ à une valeur d'arrivée $V_A$.
• **Variation absolue** : $V_A - V_D$, dans l'unité de la grandeur.
• **Taux d'évolution**, ou variation relative :
$$t = \frac{V_A - V_D}{V_D}$$
Si $t > 0$, c'est une hausse. Si $t < 0$, c'est une baisse.
:::

:::exemple
• Goûter : $t = \dfrac{3 - 2}{2} = 0{,}5$, une hausse de $50\,\%$.
• Vélo : $t = \dfrac{201 - 200}{200} = 0{,}005$, une hausse de $0{,}5\,\%$.
:::

:::question Un prix passe de $50$ € à $40$ €. A-t-il baissé de $25\,\%$ ?
Non : $t = \dfrac{40 - 50}{50} = -0{,}2$, il a baissé de $20\,\%$. On trouve $25\,\%$ en divisant par $40$, la valeur d'arrivée.
:::`
      },
      {
        title: '4. Le coefficient multiplicateur',
        content: r`:::idee
Augmenter un prix de $15\,\%$, c'est en garder $100\,\%$ et ajouter $15\,\%$. On obtient $115\,\%$ du prix : on l'a multiplié par $1{,}15$.
:::

:::definition
Le **coefficient multiplicateur** est le nombre par lequel on multiplie le départ pour obtenir l'arrivée :
$$CM = \frac{V_A}{V_D}$$
:::

` + SCHEMA + r`

Vers la droite, on multiplie par $CM$ ; vers la gauche, on divise.

:::propriete Du taux au coefficient
$$\begin{gathered} CM = 1 + t \\ V_A = V_D \times (1 + t) \end{gathered}$$
• Augmenter de $p\,\%$, c'est multiplier par $1 + \dfrac{p}{100}$. Pour $+5\,\%$ : $CM = 1{,}05$.
• Diminuer de $p\,\%$, c'est multiplier par $1 - \dfrac{p}{100}$. Pour $-12\,\%$ : $CM = 0{,}88$.

Une hausse donne $CM > 1$, une baisse $CM < 1$.
:::

:::exemple Trois questions, un seul schéma
Un casque à $80$ € est vendu avec une remise de $15\,\%$ : $CM = 0{,}85$.
• Chercher l'**arrivée** : $80 \times 0{,}85 = 68$ €.
• Chercher le **départ** : $68 \div 0{,}85 = 80$ €.
• Chercher le **taux** : $68 \div 80 = 0{,}85$, et $0{,}85 - 1 = -0{,}15$.
:::

:::demonstration Pourquoi $CM = 1 + t$ ?
$$\begin{aligned} 1 + t &= \frac{V_D}{V_D} + \frac{V_A - V_D}{V_D} \\ &= \frac{V_A}{V_D} = CM \end{aligned}$$
:::

:::question Pour une baisse de $30\,\%$, multiplie-t-on par $0{,}3$ ?
Non : on obtiendrait la remise. Il reste à payer $70\,\%$ du prix, donc $CM = 0{,}7$.
:::`
      },
      {
        title: '5. Évolutions successives',
        content: r`:::idee
La veste est soldée à $-30\,\%$, puis à $-20\,\%$ en caisse. On suit un prix de $100$ €.
:::

` + VESTE + r`

On paie $56$ € sur $100$. La remise totale est de $44\,\%$, et non de $50\,\%$ : la deuxième se calcule sur $70$ €.

:::propriete
Le coefficient multiplicateur global est le **produit** des coefficients :
$$CM = CM_1 \times CM_2$$
Le taux global est $t = CM - 1$. La règle vaut aussi pour trois évolutions ou plus, dans n'importe quel ordre.
:::

:::demonstration Pourquoi un produit ?
1. Après la première évolution : $V_1 = V_0 \times CM_1$.
2. Après la deuxième : $V_2 = V_1 \times CM_2$.
3. On remplace $V_1$ : $V_2 = V_0 \times CM_1 \times CM_2$.
4. Donc $\dfrac{V_2}{V_0} = CM_1 \times CM_2$.
:::

:::propriete La même évolution, $n$ fois de suite
Le coefficient global est $CM = (1 + t)^n$. Avec $+10\,\%$ par an pendant $3$ ans, $1{,}1^3 = 1{,}331$ : la hausse totale est de $33{,}1\,\%$, et non de $30\,\%$.
:::

` + PYTHON + r`

:::question Après $+20\,\%$, puis $-20\,\%$, revient-on au départ ?
Non : $1{,}2 \times 0{,}8 = 0{,}96$, soit une baisse de $4\,\%$. La baisse se calcule sur la valeur déjà augmentée.
:::`
      },
      {
        title: '6. Évolution réciproque : revenir au départ',
        content: r`:::idee
Un prix augmente de $25\,\%$ : il passe de $80$ € à $100$ €. Quelle baisse le ramène au départ ?
:::

` + RETOUR + r`

:::propriete
L'évolution qui ramène de $V_A$ à $V_D$ a pour coefficient l'**inverse** de $CM$ :
$$CM' = \frac{1}{CM}$$
Son taux est $t' = CM' - 1$.
:::

:::exemple
• Après une hausse de $25\,\%$ : $CM' = \dfrac{1}{1{,}25} = 0{,}8$. Il faut une baisse de $20\,\%$.
• Après une baisse de $50\,\%$ : $CM' = \dfrac{1}{0{,}5} = 2$. Il faut une hausse de $100\,\%$.
:::

:::demonstration Pourquoi l'inverse ?
1. On fait l'évolution, puis son retour : $V_D \times CM \times CM' = V_D$.
2. On divise par $V_D$, non nul : $CM \times CM' = 1$. Ces nombres sont inverses.
:::

:::question Pourquoi une baisse de $20\,\%$ annule-t-elle une hausse de $25\,\%$ ?
Dans les deux sens, le prix change de $20$ €. C'est $25\,\%$ de $80$ €, mais $20\,\%$ de $100$ €.
:::`
      },
      {
        title: '7. Proportion, évolution ou points ?',
        content: r`Le signe % a deux usages. Avant de calculer, on cherche lequel.

| Phrase | Sens |
| --- | --- |
| « $35\,\%$ des élèves sont internes. » | une **proportion** : une partie d'un tout |
| « Le prix a augmenté de $35\,\%$. » | une **évolution** : un avant et un après |

:::definition Points de pourcentage
La variation absolue d'une proportion se compte en **points** de pourcentage.
:::

:::exemple
Un taux de chômage passe de $8\,\%$ à $7\,\%$.
• Variation absolue : $7 - 8 = -1$, une baisse de $1$ **point**.
• Taux d'évolution : $\dfrac{7 - 8}{8} = -0{,}125$, une baisse de $12{,}5\,\%$.
:::

:::question Un pourcentage peut-il dépasser $100\,\%$ ?
Une proportion, non. Une baisse non plus : à $-100\,\%$, il ne reste rien. Une hausse, oui : passer de $10$ à $30$, c'est multiplier par $3$, donc augmenter de $200\,\%$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un taux d\'évolution',
        example: r`Un abonnement passe de $40$ € à $46$ € par mois. Quel est le taux d'évolution ?`,
        steps: [
          r`**Repérer le départ et l'arrivée.** $V_D = 40$ et $V_A = 46$.`,
          r`**Calculer la variation.** $46 - 40 = 6$ €.`,
          r`**Diviser par le départ.** $t = \dfrac{6}{40} = 0{,}15$ : une hausse de $15\,\%$.`,
          r`**Contrôler avec le coefficient.** $40 \times 1{,}15 = 46$.`
        ]
      },
      {
        title: 'Méthode : Retrouver la valeur de départ',
        example: r`En dix ans, un village a perdu $8\,\%$ de ses habitants. Il en compte $1\,840$. Combien en avait-il ?`,
        steps: [
          r`**Placer les données.** $1\,840$ est l'**arrivée**. On cherche le départ.`,
          r`**Calculer le coefficient.** $CM = 1 - 0{,}08 = 0{,}92$.`,
          r`**Diviser par le coefficient.** $\dfrac{1\,840}{0{,}92} = 2\,000$ habitants.`,
          r`**Contrôler.** $2\,000 \times 0{,}92 = 1\,840$.`
        ]
      },
      {
        title: 'Méthode : Calculer le taux global de deux évolutions successives',
        example: r`Un musée perd $10\,\%$ de visiteurs une année, puis en gagne $15\,\%$ l'année suivante. Quelle est l'évolution globale ?`,
        steps: [
          r`**Traduire chaque évolution.** $CM_1 = 0{,}9$ et $CM_2 = 1{,}15$.`,
          r`**Multiplier les coefficients.** $0{,}9 \times 1{,}15 = 1{,}035$.`,
          r`**Revenir au taux.** $1{,}035 - 1 = 0{,}035$ : une hausse de $3{,}5\,\%$, et non de $5\,\%$.`
        ]
      },
      {
        title: 'Méthode : Déterminer l\'évolution réciproque',
        example: r`En dix ans, un club a gagné $60\,\%$ d'adhérents. Quelle baisse le ramènerait à son effectif de départ ?`,
        steps: [
          r`**Calculer le coefficient.** $CM = 1 + 0{,}6 = 1{,}6$.`,
          r`**Prendre son inverse.** $CM' = \dfrac{1}{1{,}6} = 0{,}625$.`,
          r`**Revenir au taux.** $0{,}625 - 1 = -0{,}375$ : une baisse de $37{,}5\,\%$.`,
          r`**Contrôler avec un nombre.** $100$ devient $160$, et $160 \times 0{,}625 = 100$.`
        ]
      },
      {
        title: 'Méthode : Calculer une proportion de proportion',
        example: r`Une entreprise a $1\,500$ salariés : $40\,\%$ sont cadres, et $35\,\%$ des cadres sont des femmes. Combien y a-t-il de femmes cadres ?`,
        steps: [
          r`**Emboîter les groupes.** Les femmes cadres sont parmi les cadres, eux-mêmes parmi les salariés.`,
          r`**Multiplier les proportions.** $0{,}35 \times 0{,}4 = 0{,}14$, soit $14\,\%$ des salariés.`,
          r`**Conclure avec l'effectif.** $0{,}14 \times 1\,500 = 210$ femmes cadres.`
        ]
      },
      {
        title: 'Méthode : Trouver l\'évolution qui manque',
        example: r`Une production augmente de $25\,\%$ la première année, et de $10\,\%$ sur les deux années. Que s'est-il passé la deuxième année ?`,
        steps: [
          r`**Écrire la relation.** $CM_1 \times CM_2 = CM$, avec $CM_1 = 1{,}25$ et $CM = 1{,}1$.`,
          r`**Isoler le coefficient cherché.** $CM_2 = \dfrac{1{,}1}{1{,}25} = 0{,}88$.`,
          r`**Revenir au taux.** $0{,}88 - 1 = -0{,}12$ : une baisse de $12\,\%$.`
        ]
      }
    ],
    traps: [
      r`On n'additionne pas deux taux successifs : le deuxième se prend sur une autre valeur. On multiplie les coefficients.`,
      r`Une baisse de $25\,\%$ n'annule pas une hausse de $25\,\%$ : il suffit d'une baisse de $20\,\%$.`,
      r`Un taux d'évolution se calcule sur la valeur de **départ**, pas sur celle d'arrivée.`,
      r`Une baisse de $30\,\%$ correspond à $0{,}7$, et non à $0{,}3$. Une hausse de $5\,\%$ correspond à $1{,}05$, et non à $1{,}5$.`,
      r`Pour annuler une remise de $15\,\%$, on n'ajoute pas $15\,\%$ : on divise par $0{,}85$.`,
      r`Passer de $8\,\%$ à $7\,\%$, c'est perdre $1$ **point**, et non $1\,\%$.`
    ],
    recap: [
      r`**Proportion** : $p = \dfrac{n_A}{n_E}$, un nombre compris entre $0$ et $1$.`,
      r`**Proportion d'une proportion** : on multiplie, $p = p_1 \times p_2$.`,
      r`**Taux d'évolution** : $t = \dfrac{V_A - V_D}{V_D}$. On divise par la valeur de départ.`,
      r`**Coefficient multiplicateur** : $CM = \dfrac{V_A}{V_D} = 1 + t$.`,
      r`On **multiplie** par $CM$ pour trouver l'arrivée, on **divise** pour le départ.`,
      r`**Évolutions successives** : on multiplie les coefficients.`,
      r`**Évolution réciproque** : $CM' = \dfrac{1}{CM}$.`,
      r`Entre deux proportions, la variation absolue se compte en **points**.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
