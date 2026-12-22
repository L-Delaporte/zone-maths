/**
 * Cours sante-02 : proportionnalité, concentrations, dilutions et posologies. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-02'] = {
    title: 'PS-02 : Proportionnalité, concentrations, dilutions et posologies',
    domain: 'Calculs et dosages',
    intro: r`Une ampoule contient 40 mg dans 2 mL. Le patient doit recevoir 30 mg. Quel volume prélever ? Un soignant fait ce type de calcul tous les jours, et il n'a pas droit à l'erreur.

**La question du chapitre :** comment passer d'une prescription (une dose, une durée) à un geste (un volume, un débit) ? Toutes les réponses reposent sur la proportionnalité, avec des unités cohérentes à chaque étape.`,
    prerequis: [{ id: 'sante-01', pour: 'convertir des unités' }, { pour: 'résoudre une équation comme 5x = 120' }],
    objectives: [
      'Calculer une concentration, une masse ou un volume.',
      'Passer d\'une concentration molaire à une concentration massique.',
      'Préparer une dilution.',
      'Calculer une dose en mg/kg et un volume à prélever.',
      'Régler un débit en mL/h ou en gouttes par minute.',
      'Contrôler la cohérence des unités et la vraisemblance d\'un résultat.'
    ],
    keyPoints: [
      {
        title: '1. La proportionnalité et le produit en croix',
        content: r`:::definition
Deux grandeurs sont **proportionnelles** si on passe de l'une à l'autre en multipliant toujours par le même nombre, appelé coefficient de proportionnalité.
:::

:::exemple Un sirop
$5$ mL de sirop contiennent $120$ mg. Combien y a-t-il dans $2$ mL ?

| Volume (mL) | $5$ | $2$ |
|:---|:---:|:---:|
| Masse (mg) | $120$ | $x$ |

• **Par l'unité** : $1$ mL contient $\dfrac{120}{5} = 24$ mg, donc $2$ mL contiennent $48$ mg.
• **Par le produit en croix** : $x = \dfrac{2 \times 120}{5} = 48$ mg.
:::

:::propriete Produit en croix
Si $b \neq 0$ et $d \neq 0$ : $\quad \dfrac{a}{b} = \dfrac{c}{d} \iff ad = bc$.
:::

Passer par l'unité est souvent le plus sûr : chaque étape a un sens concret.`
      },
      {
        title: '2. La concentration massique',
        content: r`:::idee
La concentration dit quelle masse de produit contient chaque litre (ou chaque mL) de solution.
:::

:::definition
Pour une masse $m$ de soluté dans un volume $V$ de solution, la **concentration massique** est
$$C_m = \frac{m}{V}.$$
On en déduit $m = C_m \times V$ et $V = \dfrac{m}{C_m}$.
:::

:::exemple
On dissout $2$ g de sel pour obtenir $250$ mL de solution. Comme $250$ mL $= 0{,}25$ L :
$$C_m = \frac{2}{0{,}25} = 8 \text{ g/L}.$$
:::

:::remarque Une concentration en pourcentage
Une solution à $x$ % (masse sur volume) contient $x$ g de soluté pour $100$ mL. Le sérum physiologique à $0{,}9$ % contient donc $0{,}9$ g de sel pour $100$ mL, soit $9$ g/L.
:::

:::question Une solution à 1 % : combien de mg par mL ?
$1$ g pour $100$ mL, c'est $1\,000$ mg pour $100$ mL, donc $10$ mg par mL (et non $1$ mg par mL).
:::`
      },
      {
        title: '3. La concentration molaire',
        content: r`En biologie, un résultat est souvent donné en mmol/L : on compte des molécules au lieu de les peser.

:::definition
• La **quantité de matière** $n$ se mesure en moles (mol). Une mole contient environ $6{,}02 \times 10^{23}$ entités.
• La **masse molaire** $M$ (en g/mol) est la masse d'une mole.
• La **concentration molaire** est $C = \dfrac{n}{V}$, en mol/L.
:::

:::propriete Passer de l'une à l'autre
Comme $m = n \times M$, on a
$$C_m = C \times M \qquad \text{et} \qquad C = \frac{C_m}{M}.$$
:::

:::exemple Une natrémie
La concentration en sodium d'un sang est $140$ mmol/L, et $M(\text{Na}) = 23$ g/mol.
• On convertit : $140$ mmol/L $= 0{,}140$ mol/L.
• On multiplie : $C_m = 0{,}140 \times 23 = 3{,}22$ g/L.
:::

:::attention
Avec $M$ en g/mol, la concentration $C$ doit être en **mol/L**. Multiplier directement des mmol/L par $M$ donne des mg/L.
:::`
      },
      {
        title: '4. Diluer une solution',
        content: r`Diluer, c'est ajouter de l'eau. Le volume augmente, mais la masse de soluté prélevée ne change pas.

<svg class="geo-svg-figure" viewBox="0 0 440 200" width="440" height="200" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Principe d'une dilution. À gauche, le volume V1 prélevé dans la solution mère contient cinq points serrés. À droite, la solution fille de volume V2 contient les mêmes cinq points, plus espacés." xmlns="http://www.w3.org/2000/svg"><rect x="40" y="102" width="60" height="48" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18"/><path d="M40,88 L40,150 L100,150 L100,88" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2"/><circle cx="52" cy="138" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="70" cy="130" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="88" cy="140" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="60" cy="116" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="82" cy="112" r="3.6" fill="var(--fig-rouge, #dc2626)"/><line x1="130" y1="120" x2="268" y2="120" stroke="var(--text-main, #0f172a)" stroke-width="2"/><path d="M272,120 L264.7,116.7 L264.7,123.3 Z" fill="var(--text-main, #0f172a)"/><text x="200" y="108" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">on ajoute de l'eau</text><rect x="300" y="54" width="95" height="96" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18"/><path d="M300,40 L300,150 L395,150 L395,40" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2"/><circle cx="315" cy="136" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="358" cy="128" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="336" cy="100" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="378" cy="90" r="3.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="318" cy="68" r="3.6" fill="var(--fig-rouge, #dc2626)"/><text x="70" y="170" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">V₁ prélevé, C₁</text><text x="347" y="170" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">V₂ total, C₂</text><text x="220" y="193" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">même masse de soluté : 5 points des deux côtés</text></svg>

:::propriete Conservation du soluté
On prélève un volume $V_1$ de solution **mère** (concentration $C_1$) et on complète jusqu'au volume total $V_2$. La solution **fille** a pour concentration $C_2$ avec
$$C_1 V_1 = C_2 V_2.$$
:::

:::demonstration
1. La masse prélevée dans la solution mère est $C_1 V_1$.
2. L'eau ajoutée n'apporte pas de soluté : la même masse se retrouve dans la solution fille.
3. Dans la solution fille, cette masse vaut $C_2 V_2$. Donc $C_1 V_1 = C_2 V_2$.
:::

:::definition Facteur de dilution
$$F = \frac{C_1}{C_2} = \frac{V_2}{V_1}.$$
C'est le nombre par lequel la concentration est divisée. Il est supérieur à $1$.
:::

:::exemple
On complète $10$ mL à $250$ mL : $F = \dfrac{250}{10} = 25$. Une solution à $50$ g/L devient une solution à $\dfrac{50}{25} = 2$ g/L.
:::

Si on dilue deux fois de suite, avec les facteurs $F_1$ puis $F_2$, le facteur global est $F_1 \times F_2$.

:::question On ajoute 100 mL d'eau à 50 mL de solution. Quel est le facteur de dilution ?
Le volume final est $50 + 100 = 150$ mL, donc $F = \dfrac{150}{50} = 3$. Le volume $V_2$ est le volume **total**, pas le volume d'eau ajouté.
:::`
      },
      {
        title: '5. De la prescription à la dose',
        content: r`:::propriete Posologie
Une posologie en mg/kg se multiplie par la masse du patient, en kg :
$$\text{dose} = \text{posologie} \times \text{masse}.$$
Le volume à prélever est ensuite
$$V = \frac{\text{dose}}{\text{concentration}}.$$
:::

:::exemple
Posologie de $15$ mg/kg, enfant de $20$ kg : la dose est $15 \times 20 = 300$ mg. Avec un sirop à $24$ mg/mL, le volume est $\dfrac{300}{24} = 12{,}5$ mL.
:::

:::attention Par prise ou par jour ?
« $50$ mg/kg/jour en $3$ prises » désigne la dose d'une journée entière. On calcule la dose du jour, puis on la divise par $3$.
:::

:::question Une prescription indique 50 mg/kg/jour en 2 prises, pour un enfant de 12 kg. Quelle est la dose d'une prise ?
Dose du jour : $50 \times 12 = 600$ mg. Dose par prise : $\dfrac{600}{2} = 300$ mg.
:::

:::remarque Unités internationales
L'activité de certains produits, comme l'insuline ou l'héparine, se mesure en **unités internationales** (UI). Les calculs sont les mêmes : une insuline à $100$ UI/mL contient $20$ UI dans $\dfrac{20}{100} = 0{,}2$ mL.
:::`
      },
      {
        title: '6. Régler le débit d\'une perfusion',
        content: r`:::definition
Le **débit** est le volume qui passe par unité de temps :
$$D = \frac{V}{t}.$$
:::

Une pompe se règle en mL/h. Une perfusion par gravité se règle en comptant les gouttes. Pour un perfuseur standard, $1$ mL correspond à $20$ gouttes ; pour un perfuseur pédiatrique, à $60$ gouttes.

:::exemple 500 mL en 4 h avec un perfuseur standard
• En mL/h : $\dfrac{500}{4} = 125$ mL/h.
• En gouttes : $500 \times 20 = 10\,000$ gouttes, en $4 \times 60 = 240$ min.
• Débit : $\dfrac{10\,000}{240} \approx 41{,}7$, soit environ $42$ gouttes par minute.
:::

**Une seringue électrique** délivre une dose par heure. On divise cette dose par la concentration de la seringue.

:::exemple
On veut $4$ mg/h avec une seringue à $2$ mg/mL. Le débit à régler est $\dfrac{4}{2} = 2$ mL/h.
:::

:::question Un perfuseur pédiatrique (60 gouttes par mL) est réglé à 30 mL/h. Combien de gouttes par minute ?
$30$ mL/h, c'est $30 \times 60 = 1\,800$ gouttes en $60$ minutes, donc $30$ gouttes par minute. Avec ce perfuseur, les deux nombres sont toujours égaux.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un volume à prélever',
        example: r`Une ampoule contient $40$ mg de principe actif dans $2$ mL. La prescription est de $30$ mg.`,
        steps: [
          r`**Calculer la concentration.** $\dfrac{40}{2} = 20$ mg/mL.`,
          r`**Diviser la dose par la concentration.** $V = \dfrac{30}{20} = 1{,}5$ mL.`,
          r`**Contrôler.** $30$ mg est inférieur aux $40$ mg de l'ampoule : le volume doit être inférieur à $2$ mL. C'est bien le cas.`
        ]
      },
      {
        title: 'Méthode : Préparer une dilution',
        example: r`On veut $200$ mL d'une solution à $0{,}5$ g/L à partir d'une solution mère à $10$ g/L.`,
        steps: [
          r`**Repérer les données.** Mère : $C_1 = 10$ g/L, $V_1$ inconnu. Fille : $C_2 = 0{,}5$ g/L et $V_2 = 200$ mL.`,
          r`**Écrire la conservation.** $C_1 V_1 = C_2 V_2$, donc $V_1 = \dfrac{C_2 V_2}{C_1}$.`,
          r`**Calculer.** $V_1 = \dfrac{0{,}5 \times 200}{10} = 10$ mL.`,
          r`**Écrire le protocole.** Prélever $10$ mL de solution mère et compléter avec de l'eau **jusqu'à** $200$ mL.`,
          r`**Contrôler.** $F = \dfrac{10}{0{,}5} = 20$ et $\dfrac{200}{10} = 20$ : les deux calculs concordent.`
        ]
      },
      {
        title: 'Méthode : Régler une perfusion en gouttes par minute',
        example: r`Perfuser $1$ L en $8$ h avec un perfuseur à $20$ gouttes par mL.`,
        steps: [
          r`**Convertir le volume en gouttes.** $1$ L $= 1\,000$ mL, soit $1\,000 \times 20 = 20\,000$ gouttes.`,
          r`**Convertir la durée en minutes.** $8 \times 60 = 480$ min.`,
          r`**Diviser.** $\dfrac{20\,000}{480} \approx 41{,}7$.`,
          r`**Arrondir à la fin seulement.** On règle environ $42$ gouttes par minute.`,
          r`**Contrôler.** C'est moins d'une goutte par seconde : le réglage est possible à compter.`
        ]
      },
      {
        title: 'Méthode : Calculer une dose de seringue électrique en µg/kg/min',
        example: r`Prescription : $0{,}1$ µg/kg/min pour un patient de $70$ kg. La seringue contient $8$ mg dans $40$ mL.`,
        steps: [
          r`**Dose par minute.** $0{,}1 \times 70 = 7$ µg/min.`,
          r`**Dose par heure.** $7 \times 60 = 420$ µg/h $= 0{,}42$ mg/h.`,
          r`**Concentration de la seringue.** $\dfrac{8}{40} = 0{,}2$ mg/mL.`,
          r`**Débit.** $\dfrac{0{,}42}{0{,}2} = 2{,}1$ mL/h.`,
          r`**Contrôler les unités.** Des mg/h divisés par des mg/mL donnent bien des mL/h.`
        ]
      }
    ],
    traps: [
      r`Prendre pour $V_2$ le volume d'eau ajouté : $V_2$ est le volume **total** de la solution fille.`,
      r`Inverser la relation de dilution : le volume à prélever $V_1$ est toujours plus petit que $V_2$.`,
      r`Mélanger mL et L, ou heures et minutes, dans un même calcul.`,
      r`Multiplier des mmol/L par la masse molaire et croire obtenir des g/L.`,
      r`Oublier de diviser une dose journalière par le nombre de prises.`,
      r`Arrondir une valeur intermédiaire : on arrondit une seule fois, à la fin.`
    ],
    recap: [
      r`$C_m = \dfrac{m}{V}$, donc $m = C_m \times V$ et $V = \dfrac{m}{C_m}$.`,
      r`$C_m = C \times M$, avec $C$ en mol/L et $M$ en g/mol.`,
      r`Dilution : $C_1 V_1 = C_2 V_2$ et $F = \dfrac{C_1}{C_2} = \dfrac{V_2}{V_1}$.`,
      r`Dose $=$ posologie $\times$ masse ; volume à prélever $= \dfrac{\text{dose}}{\text{concentration}}$.`,
      r`Débit $= \dfrac{V}{t}$. Perfuseur standard : $20$ gouttes par mL.`,
      r`Solution à $x$ % : $x$ g pour $100$ mL.`
    ],
    flashcards: [
      { q: 'Formule de la concentration massique ?', a: r`$C_m = \dfrac{m}{V}$.` },
      { q: 'Lien entre concentration massique et concentration molaire ?', a: r`$C_m = C \times M$, avec $C$ en mol/L et $M$ en g/mol.` },
      { q: 'Quelle relation utiliser pour une dilution ?', a: r`$C_1 V_1 = C_2 V_2$ : la masse de soluté se conserve.` },
      { q: 'Facteur de dilution si on complète 10 mL jusqu\'à 250 mL ?', a: r`$F = \dfrac{250}{10} = 25$.` },
      { q: 'Dose pour 12 mg/kg chez un patient de 25 kg ?', a: r`$12 \times 25 = 300$ mg.` },
      { q: 'Combien de gouttes dans 1 mL avec un perfuseur standard ?', a: r`$20$ gouttes.` },
      { q: 'Combien de grammes par litre dans une solution à 5 % ?', a: r`$5$ g pour $100$ mL, donc $50$ g/L.` }
    ]
  };
})();
