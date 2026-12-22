/**
 * Cours sante-01 : puissances de 10, notation scientifique et unités. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-01'] = {
    title: 'PS-01 : Puissances de 10, notation scientifique et unités',
    domain: 'Calculs et dosages',
    intro: r`Une dose prescrite en mg et préparée en g, et le patient reçoit mille fois trop. En santé, une erreur d'unité est une erreur grave.

**La question du chapitre :** comment passer d'une unité à une autre sans se tromper, et comment repérer aussitôt un résultat impossible ? Tout repose sur un outil simple : les puissances de 10.`,
    prerequis: [{ pour: 'multiplier et diviser par 10, 100, 1 000' }, { pour: 'additionner et soustraire des nombres relatifs' }],
    objectives: [
      'Calculer avec les puissances de 10.',
      'Écrire un résultat en notation scientifique.',
      'Convertir des masses, des volumes, des concentrations et des débits.',
      'Contrôler un résultat avec un ordre de grandeur.'
    ],
    keyPoints: [
      {
        title: '1. Calculer avec les puissances de 10',
        content: r`:::idee
Une puissance de 10 compte les zéros. L'exposant dit de combien de rangs la virgule se déplace.
:::

:::definition
Pour un entier $n \geq 1$ :
$$10^{n} = \underbrace{10 \times \dots \times 10}_{n \text{ facteurs}}.$$
On pose aussi $10^{0} = 1$ et $10^{-n} = \dfrac{1}{10^{n}}$.
:::

:::exemple
$10^{3} = 1\,000$ et $10^{-3} = \dfrac{1}{1\,000} = 0{,}001$.
:::

:::propriete Règles de calcul
Pour tous entiers relatifs $m$ et $n$ :
• produit : $10^{m} \times 10^{n} = 10^{m+n}$ ;
• quotient : $\dfrac{10^{m}}{10^{n}} = 10^{m-n}$ ;
• puissance d'une puissance : $(10^{m})^{n} = 10^{mn}$.
:::

:::exemple Un calcul complet
On calcule $\dfrac{10^{4} \times 10^{-7}}{10^{-2}}$.
• Numérateur : $10^{4} \times 10^{-7} = 10^{4-7} = 10^{-3}$.
• Quotient : $\dfrac{10^{-3}}{10^{-2}} = 10^{-3-(-2)} = 10^{-1} = 0{,}1$.
:::

:::attention Pas de règle pour l'addition
$10^{3} + 10^{2}$ ne vaut pas $10^{5}$. On calcule : $1\,000 + 100 = 1\,100$.
:::

:::question $10^{-3}$ est-il un nombre négatif ?
Non. $10^{-3} = 0{,}001$ est positif, mais petit. Un exposant négatif donne un nombre compris entre $0$ et $1$.
:::`
      },
      {
        title: '2. Écrire un nombre en notation scientifique',
        content: r`Les nombres de la biologie sont très grands ou très petits. Une écriture commune permet de les lire et de les comparer.

:::definition Notation scientifique
Tout nombre décimal non nul s'écrit d'une seule façon sous la forme $a \times 10^{n}$, avec $1 \leq |a| < 10$ et $n$ entier relatif.

Le nombre $a$ s'appelle la **mantisse**.
:::

:::exemple
• $5\,200\,000 = 5{,}2 \times 10^{6}$ : la virgule recule de 6 rangs.
• $0{,}000\,36 = 3{,}6 \times 10^{-4}$ : la virgule avance de 4 rangs.
:::

Pour multiplier, on s'occupe séparément des mantisses et des puissances de 10. On réajuste ensuite si la mantisse n'est plus entre 1 et 10.

:::exemple Un produit à réajuster
On multiplie $4 \times 10^{3}$ par $5 \times 10^{-6}$ : on obtient $20 \times 10^{-3}$. Or $20 = 2 \times 10^{1}$, donc le résultat est $2 \times 10^{1} \times 10^{-3} = 2 \times 10^{-2}$.
:::

:::question $25 \times 10^{-4}$ est-il en notation scientifique ?
Non : $25$ n'est pas compris entre $1$ et $10$. On écrit $25 = 2{,}5 \times 10^{1}$, donc $25 \times 10^{-4} = 2{,}5 \times 10^{-3}$.
:::`
      },
      {
        title: '3. Les préfixes des unités',
        content: r`Un préfixe remplace une puissance de 10. Dire « 5 mg », c'est dire « $5 \times 10^{-3}$ g ».

| Préfixe | Symbole | Vaut | Exemple |
|:---|:---:|:---:|:---|
| giga | G | $10^{9}$ | GBq (activité d'un traceur) |
| méga | M | $10^{6}$ | MBq |
| kilo | k | $10^{3}$ | kg |
| déci | d | $10^{-1}$ | dL |
| centi | c | $10^{-2}$ | cm |
| milli | m | $10^{-3}$ | mg, mL |
| micro | µ | $10^{-6}$ | µg |
| nano | n | $10^{-9}$ | nm, ng |
| pico | p | $10^{-12}$ | pg |

De milli à pico, chaque ligne vaut mille fois moins que la précédente.

:::exemple
$75$ µg $= 75 \times 10^{-6}$ g $= 75 \times 10^{-3} \times 10^{-3}$ g $= 0{,}075$ mg.
:::

:::attention µg et mg
Entre le microgramme et le milligramme, il y a un facteur $1\,000$. Dans une prescription, on préfère écrire « microgrammes » en toutes lettres.
:::`
      },
      {
        title: '4. Convertir une masse, un volume, une concentration',
        content: r`:::propriete Le bon sens de la conversion
• Vers une unité **plus petite**, le nombre devient **plus grand** : on multiplie.
• Vers une unité **plus grande**, le nombre devient **plus petit** : on divise.
:::

:::exemple
$0{,}25$ g $= 0{,}25 \times 1\,000$ mg $= 250$ mg. À l'inverse, $80$ mL $= \dfrac{80}{1\,000}$ L $= 0{,}08$ L.
:::

**Les volumes.** Un cube de 1 m de côté contient $10 \times 10 \times 10$ cubes de 1 dm de côté. Un volume se convertit donc avec $10^{3}$, et non avec $10$.

:::propriete Équivalences à connaître
$$\begin{aligned} 1 \text{ m}^3 &= 1\,000 \text{ dm}^3 = 1\,000 \text{ L} \\ 1 \text{ dm}^3 &= 1 \text{ L} \\ 1 \text{ cm}^3 &= 1 \text{ mL} \\ 1 \text{ mm}^3 &= 1\ \mu\text{L} \end{aligned}$$
:::

**Les unités composées** (g/L, mL/h…). On convertit séparément ce qui est au numérateur et ce qui est au dénominateur.

:::exemple Du g/L au mg/dL
$1$ g $= 1\,000$ mg et $1$ L $= 10$ dL. Donc
$$1 \text{ g/L} = \frac{1\,000 \text{ mg}}{10 \text{ dL}} = 100 \text{ mg/dL}.$$
:::

:::question Convertir 3 mg/mL en g/L.
$3$ mg $= 0{,}003$ g et $1$ mL $= 0{,}001$ L. Donc $\dfrac{0{,}003}{0{,}001} = 3$ g/L. Les deux facteurs $1\,000$ se compensent : $1$ mg/mL $= 1$ g/L.
:::`
      },
      {
        title: '5. Contrôler avec un ordre de grandeur',
        content: r`:::definition
L'**ordre de grandeur** d'un nombre positif est la puissance de 10 la plus proche de ce nombre.
:::

:::exemple
$7\,200 = 7{,}2 \times 10^{3}$ est plus proche de $10^{4}$ que de $10^{3}$ : son ordre de grandeur est $10^{4}$. Celui de $2{,}5 \times 10^{-6}$ est $10^{-6}$.
:::

Quelques repères de taille, sur une échelle où chaque graduation est **dix fois** plus grande que la précédente :

<svg class="geo-svg-figure" viewBox="0 0 440 124" width="440" height="124" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Échelle des tailles, de 1 nanomètre à 1 millimètre, chaque graduation valant dix fois la précédente. Largeur de l'ADN : environ 2 nanomètres. Virus : environ 100 nanomètres. Bactérie : environ 2 micromètres. Cellule : environ 10 micromètres. Épaisseur d'un cheveu : environ 70 micromètres." xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="90" x2="426" y2="90" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><path d="M430,90 L422.7,86.7 L422.7,93.3 Z" fill="var(--text-main, #0f172a)"/><line x1="24" y1="84" x2="24" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="24" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1 nm</text><line x1="89" y1="84" x2="89" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="89" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10 nm</text><line x1="154" y1="84" x2="154" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="154" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">100 nm</text><line x1="219" y1="84" x2="219" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="219" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1 µm</text><line x1="284" y1="84" x2="284" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="284" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10 µm</text><line x1="349" y1="84" x2="349" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="349" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">100 µm</text><line x1="414" y1="84" x2="414" y2="96" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="414" y="114" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1 mm</text><line x1="43.5" y1="49" x2="43.5" y2="85" stroke="var(--fig-vert, #047857)" stroke-width="1.5"/><circle cx="43.5" cy="90" r="4.5" fill="var(--fig-vert, #047857)"/><text x="4" y="44" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">ADN (largeur)</text><line x1="154" y1="49" x2="154" y2="85" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="154" cy="90" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="154" y="44" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">virus</text><line x1="238.5" y1="29" x2="238.5" y2="85" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="238.5" cy="90" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="238.5" y="24" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">bactérie</text><line x1="284" y1="65" x2="284" y2="85" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.5"/><circle cx="284" cy="90" r="4.5" fill="var(--fig-violet, #7c3aed)"/><text x="284" y="60" fill="var(--fig-violet, #7c3aed)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">cellule</text><line x1="339.3" y1="43" x2="339.3" y2="85" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="339.3" cy="90" r="4.5" fill="var(--fig-orange, #b45309)"/><text x="339.3" y="38" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">cheveu</text></svg>

Autres repères : un adulte a environ $5$ L de sang, avec environ $5 \times 10^{6}$ globules rouges par mm³.

:::methode Un contrôle en deux questions
• Le nombre va-t-il dans le bon sens ? Vers une unité plus petite, il doit augmenter.
• Le résultat est-il possible ? Une cellule de 10 mm, un comprimé de 250 g ou une perfusion de 5 mL/s signalent une erreur de conversion.
:::

:::question Un calcul donne « volume de sang d'un adulte : 5 mL ». Quelle erreur est probable ?
Le repère est $5$ L, soit $5\,000$ mL. Le résultat est $1\,000$ fois trop petit : l'unité est restée le litre, ou la conversion a été oubliée.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Convertir une unité composée',
        example: r`Convertir une glycémie de $0{,}95$ g/L en mg/dL.`,
        steps: [
          r`**Convertir le numérateur.** $0{,}95$ g $= 0{,}95 \times 1\,000$ mg $= 950$ mg.`,
          r`**Convertir le dénominateur.** $1$ L $= 10$ dL.`,
          r`**Diviser.** $\dfrac{950}{10} = 95$, donc $0{,}95$ g/L $= 95$ mg/dL.`,
          r`**Contrôler.** $1$ g/L vaut $100$ mg/dL : trouver un peu moins de $100$ est cohérent.`
        ]
      },
      {
        title: 'Méthode : Calculer avec la notation scientifique',
        example: r`Calculer $\dfrac{(6 \times 10^{5}) \times (4 \times 10^{-8})}{3 \times 10^{-4}}$.`,
        steps: [
          r`**Regrouper les mantisses.** $\dfrac{6 \times 4}{3} = \dfrac{24}{3} = 8$.`,
          r`**Regrouper les puissances de 10.** $5 + (-8) = -3$ au numérateur, puis $-3 - (-4) = 1$. On obtient $10^{1}$.`,
          r`**Conclure.** Le résultat est $8 \times 10^{1} = 80$. La mantisse $8$ est entre $1$ et $10$ : rien à réajuster.`
        ]
      },
      {
        title: 'Méthode : Convertir un débit',
        example: r`Une perfusion passe à $90$ mL/h. Exprimer ce débit en mL/min, puis en L par jour.`,
        steps: [
          r`**Repérer ce qui change.** Pour des mL/min, seule la durée change : $1$ h $= 60$ min.`,
          r`**Diviser.** En une minute, il passe $\dfrac{90}{60} = 1{,}5$ mL : le débit est $1{,}5$ mL/min.`,
          r`**Passer à la journée.** En $24$ h, il passe $90 \times 24 = 2\,160$ mL, soit $2{,}16$ L. Le débit est $2{,}16$ L par jour.`,
          r`**Contrôler.** Un apport d'environ $2$ L par jour est plausible pour un adulte.`
        ]
      }
    ],
    traps: [
      r`Additionner les exposants dans une somme : $10^{3} + 10^{2} = 1\,100$, et non $10^{5}$.`,
      r`Croire que $10^{-3}$ est négatif : c'est $0{,}001$.`,
      r`Laisser une mantisse supérieure à 10 : $25 \times 10^{-4}$ s'écrit $2{,}5 \times 10^{-3}$.`,
      r`Convertir un volume avec un facteur 10 : $1$ m³ $= 1\,000$ dm³.`,
      r`Ne convertir que le numérateur d'une unité composée.`,
      r`Donner un résultat sans unité : il est inutilisable, même si le nombre est juste.`
    ],
    recap: [
      r`$10^{m} \times 10^{n} = 10^{m+n}$, $\dfrac{10^{m}}{10^{n}} = 10^{m-n}$ et $10^{-n} = \dfrac{1}{10^{n}}$.`,
      r`Notation scientifique : $a \times 10^{n}$ avec $1 \leq |a| < 10$.`,
      r`kilo $10^{3}$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$, pico $10^{-12}$.`,
      r`$1$ L $= 1$ dm³, $1$ mL $= 1$ cm³ et $1$ m³ $= 1\,000$ L.`,
      r`$1$ mg/mL $= 1$ g/L et $1$ g/L $= 100$ mg/dL.`,
      r`Vers une unité plus petite, le nombre augmente. On termine toujours par un contrôle de vraisemblance.`
    ],
    flashcards: [
      { q: 'Que vaut le préfixe micro (µ) ?', a: r`$10^{-6}$.` },
      { q: 'Que vaut le préfixe nano (n) ?', a: r`$10^{-9}$.` },
      { q: r`Notation scientifique de $0{,}004\,2$ ?`, a: r`$4{,}2 \times 10^{-3}$.` },
      { q: 'Combien de litres dans 1 m³ ?', a: r`$1\,000$ L.` },
      { q: 'Convertir 1 g/L en mg/dL.', a: r`$100$ mg/dL.` },
      { q: 'Convertir 1 mg/mL en g/L.', a: r`$1$ g/L : les deux facteurs $1\,000$ se compensent.` },
      { q: r`Que vaut $\dfrac{10^{2}}{10^{-3}}$ ?`, a: r`$10^{2-(-3)} = 10^{5}$.` }
    ]
  };
})();
