/**
 * Cours crpe-05 : Proportionnalité, pourcentages et vitesses. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-05'] = {
    title: r`PE-05 : Proportionnalité, pourcentages et vitesses`,
    domain: r`Organisation et gestion de données, fonctions`,
    intro: r`Une recette pour $4$ personnes demande $300$ g de farine. Pour $6$ personnes, faut-il ajouter $2$ à quelque chose, ou multiplier ?

**La question du chapitre :** comment reconnaître les situations où l'on **multiplie toujours par le même nombre**, et comment calculer la valeur qui manque ? Cette idée unique explique les recettes, les pourcentages, les plans, les partages et les vitesses. C'est l'un des thèmes les plus utiles en classe.`,
    prerequis: [
      { id: 'crpe-02', pour: r`fractions, nombres décimaux, pourcentages` },
      { id: 'crpe-04', pour: r`résoudre une équation simple comme $1{,}2x = 84$` }
    ],
    objectives: [
      r`Reconnaître une situation de proportionnalité et choisir une procédure adaptée.`,
      r`Utiliser un ratio et effectuer un partage proportionnel.`,
      r`Utiliser une échelle.`,
      r`Calculer une évolution en pourcentage, des évolutions successives, une valeur initiale.`,
      r`Calculer une vitesse moyenne, une distance ou une durée avec des unités cohérentes.`,
      r`Reconnaître une grandeur quotient et une grandeur produit, et convertir leurs unités.`
    ],
    keyPoints: [
      {
        title: r`1. Reconnaître une situation de proportionnalité`,
        content: r`Des pommes coûtent $2{,}50$ € le kilogramme. Quelle que soit la masse, on obtient le prix en multipliant par $2{,}5$.

| Masse (kg) | $1$ | $2$ | $3$ | $6$ |
|:---|:---:|:---:|:---:|:---:|
| Prix (€) | $2{,}50$ | $5$ | $7{,}50$ | $15$ |

:::definition Proportionnalité
Deux grandeurs sont **proportionnelles** si l'on passe de l'une à l'autre en multipliant toujours par **le même nombre**. Ce nombre est le **coefficient de proportionnalité**.
:::

:::exemple Tester un tableau
Pour passer de $2$ à $5$, on multiplie par $\dfrac{5}{2} = 2{,}5$. Pour passer de $7$ à $17{,}5$, on multiplie par $\dfrac{17{,}5}{7} = 2{,}5$. Tous les quotients doivent être égaux.
:::

:::contre-exemple Un taxi
Un taxi demande $4$ € au départ, puis $2$ € par kilomètre. Pour $5$ km, on paie $14$ € ; pour $10$ km, on paie $24$ €. La distance a doublé, mais pas le prix : ce n'est **pas** une situation de proportionnalité.
:::

:::question Un enfant mesure $1$ m à $4$ ans. Mesurera-t-il $2$ m à $8$ ans ?
Non. La taille n'est pas proportionnelle à l'âge. Avant de calculer, il faut toujours se demander si la situation est proportionnelle.
:::`
      },
      {
        title: r`2. Quatre façons de trouver la valeur qui manque`,
        content: r`$3$ kg de pommes coûtent $7{,}50$ €. Combien coûtent $9$ kg ? Plusieurs chemins mènent au résultat. Il faut les connaître tous, car vos élèves les utiliseront tous.

<svg class="geo-svg-figure" viewBox="0 0 352 182" width="352" height="182" style="width:100%; max-width:352px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux droites graduées en parallèle. 3 kg correspondent à 7,50 euros, 6 kg à 15 euros, 9 kg à 22,50 euros. De 3 à 9 kg on multiplie par 3 ; le prix est aussi multiplié par 3." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="56" y1="62" x2="334" y2="62" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="56" y1="108" x2="334" y2="108" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="46" y="67" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-weight="700">kg</text><text x="46" y="113" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-weight="700">€</text><line x1="56" y1="56" x2="56" y2="68" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="56" y1="102" x2="56" y2="114" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="56" y="50" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">0</text><text x="56" y="130" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">0</text><line x1="146" y1="56" x2="146" y2="68" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="146" y1="102" x2="146" y2="114" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="146" y="50" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">3</text><text x="146" y="130" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">7,50</text><line x1="236" y1="56" x2="236" y2="68" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="236" y1="102" x2="236" y2="114" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="236" y="50" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">6</text><text x="236" y="130" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">15</text><line x1="326" y1="56" x2="326" y2="68" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="326" y1="102" x2="326" y2="114" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="326" y="50" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">9</text><text x="326" y="130" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">22,50</text><path d="M152 38 Q237 18 322 38" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polygon points="322,38 314.2,39.7 315.8,33" fill="var(--fig-vert, #047857)"/><text x="236" y="20" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="15" font-weight="700">× 3</text><path d="M146 136 Q236 168 320 142" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polygon points="326,137 315,138 321,148" fill="var(--fig-vert, #047857)" fill-opacity="1" stroke="var(--fig-vert, #047857)" stroke-width="0.5" stroke-linejoin="round"/><text x="236" y="173" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="15" font-weight="700">× 3</text></g></svg>

| Procédure | Calcul pour $9$ kg |
|:---|:---|
| **Multiplier** : $9$ kg, c'est $3$ fois plus que $3$ kg | $3 \times 7{,}50 = 22{,}50$ € |
| **Additionner** : $9$ kg, c'est $3$ kg et $6$ kg | $7{,}50 + 15 = 22{,}50$ € |
| **Passer par l'unité** : $1$ kg coûte $7{,}50 \div 3 = 2{,}50$ € | $9 \times 2{,}50 = 22{,}50$ € |
| **Utiliser le coefficient** : prix $= 2{,}5 \times$ masse | $2{,}5 \times 9 = 22{,}50$ € |

:::propriete Propriétés de linéarité
Notons $f(x)$ le prix de $x$ kilogrammes. Alors :
• $f(k \times x) = k \times f(x)$ : pour $k$ fois plus de pommes, on paie $k$ fois plus ;
• $f(x + y) = f(x) + f(y)$ : payer en deux fois ou en une fois revient au même.
:::

:::propriete Produit en croix
Dans un tableau de proportionnalité où $a$ correspond à $b$, et $c$ à $x$ :
$$x = \frac{b \times c}{a}.$$
:::

:::idee D'où vient le produit en croix ?
Pour une unité, on a $\dfrac{b}{a}$. Pour $c$ unités, on en a $c$ fois plus : $c \times \dfrac{b}{a}$. C'est le passage à l'unité, écrit en une seule fois.
:::

:::exemple Choisir la procédure la plus simple
Une recette demande $300$ g de farine pour $4$ personnes. Pour $6$ personnes : $4 + 2$ personnes. Pour $2$ personnes, il faut la moitié, soit $150$ g. Donc $300 + 150 = 450$ g.
:::

:::question Le produit en croix est-il la meilleure méthode avec des élèves de primaire ?
Non, il masque le sens. À l'école, on s'appuie sur la linéarité (« deux fois plus ») et sur le passage à l'unité. Le produit en croix n'arrive qu'au collège.
:::`
      },
      {
        title: r`3. Ratio et partage proportionnel`,
        content: r`Deux amis achètent un cadeau. Le premier donne $3$ € chaque fois que le second donne $5$ €. On dit que leurs parts sont dans le **ratio** $3 : 5$.

<svg class="geo-svg-figure" viewBox="0 0 342 88" width="342" height="88" style="width:100%; max-width:342px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une bande de 240 euros partagée en 8 parts de 30 euros : 3 parts, soit 90 euros, pour le premier et 5 parts, soit 150 euros, pour le second." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="15" y="22" width="39" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="34.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="54" y="22" width="39" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="73.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="93" y="22" width="39" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="112.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="132" y="22" width="39" height="34" fill="var(--fig-orange, #b45309)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="151.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="171" y="22" width="39" height="34" fill="var(--fig-orange, #b45309)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="190.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="210" y="22" width="39" height="34" fill="var(--fig-orange, #b45309)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="229.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="249" y="22" width="39" height="34" fill="var(--fig-orange, #b45309)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="268.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><rect x="288" y="22" width="39" height="34" fill="var(--fig-orange, #b45309)" fill-opacity="0.28" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="307.5" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle">30</text><text x="73" y="16" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">3 parts : 90 €</text><text x="230" y="16" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">5 parts : 150 €</text><text x="171" y="78" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">8 parts égales pour 240 €</text></g></svg>

:::definition Ratio
Deux nombres $x$ et $y$ sont dans le ratio $a : b$ si
$$\frac{x}{a} = \frac{y}{b}.$$
Le même principe vaut pour trois nombres : $a : b : c$.
:::

:::exemple Partager $240$ € dans le ratio $3 : 5$
Il y a $3 + 5 = 8$ parts égales. Une part vaut $240 \div 8 = 30$ €.

Le premier paie $3 \times 30 = 90$ €, le second $5 \times 30 = 150$ €. Contrôle : $90 + 150 = 240$.
:::

:::attention Ratio et fraction du total
Dans le ratio $3 : 5$, le premier paie $\dfrac{3}{5}$ de ce que paie **le second**, mais $\dfrac{3}{8}$ du **total**.
:::

:::question Dans une classe, filles et garçons sont dans le ratio $4 : 3$. Il y a $12$ garçons. Combien d'élèves ?
Une part vaut $12 \div 3 = 4$ élèves. Il y a donc $4 \times 4 = 16$ filles, et $16 + 12 = 28$ élèves.
:::`
      },
      {
        title: r`4. Les échelles`,
        content: r`Un plan est une réduction : toutes les longueurs réelles sont divisées par le même nombre. Les longueurs du plan sont donc proportionnelles aux longueurs réelles.

:::definition Échelle
$$\text{échelle} = \frac{\text{longueur sur le plan}}{\text{longueur réelle}}$$
Les deux longueurs sont exprimées dans la **même unité**.
:::

:::exemple Échelle $\frac{1}{25\,000}$
$1$ cm sur la carte représente $25\,000$ cm en vrai, soit $250$ m.

Deux villages distants de $6$ cm sur la carte sont donc à $6 \times 250 = 1\,500$ m, soit $1{,}5$ km.
:::

:::question Une pièce de $4$ m est dessinée avec une longueur de $8$ cm. Quelle est l'échelle ?
On convertit : $4$ m $= 400$ cm. L'échelle est $\dfrac{8}{400} = \dfrac{1}{50}$ : les longueurs réelles sont divisées par $50$.
:::`
      },
      {
        title: r`5. Augmenter ou diminuer d'un pourcentage`,
        content: r`Un article à $80$ € augmente de $25\,\%$. L'augmentation est $\dfrac{25}{100} \times 80 = 20$ €, donc le nouveau prix est $100$ €. On peut aller plus vite.

<svg class="geo-svg-figure" viewBox="0 0 320 146" width="320" height="146" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une bande bleue de 80 euros représente 100 pour cent. En ajoutant un quart de la bande, on obtient 125 pour cent, soit 100 euros." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="20" y="28" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="75" y="28" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="130" y="28" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="185" y="28" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="20" y="86" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="75" y="86" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="130" y="86" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="185" y="86" width="55" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="240" y="86" width="55" height="30" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="240" y="86" width="55" height="30" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="130" y="20" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">100 % : 80 €</text><text x="130" y="78" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">100 %</text><text x="268" y="78" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">+ 25 %</text><text x="157" y="136" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">125 % : 1,25 × 80 = 100 €</text></g></svg>

:::propriete Coefficient multiplicateur
• Augmenter de $t\,\%$, c'est multiplier par $1 + \dfrac{t}{100}$.
• Diminuer de $t\,\%$, c'est multiplier par $1 - \dfrac{t}{100}$.
:::

:::idee Pourquoi ce « $1$ » ?
Le prix de départ, c'est $100\,\%$ de lui-même. Après une hausse de $25\,\%$, on paie $125\,\%$ du prix : on multiplie par $1{,}25$. Après une baisse de $30\,\%$, il reste $70\,\%$ du prix : on multiplie par $0{,}7$.
:::

| Évolution | $+5\,\%$ | $+25\,\%$ | $-15\,\%$ | $-30\,\%$ |
|:---|:---:|:---:|:---:|:---:|
| On multiplie par | $1{,}05$ | $1{,}25$ | $0{,}85$ | $0{,}7$ |

:::propriete Évolutions successives et valeur initiale
• Pour enchaîner deux évolutions, on **multiplie** les coefficients.
• Pour retrouver la valeur de départ, on **divise** par le coefficient.
:::

:::exemple $+20\,\%$ puis $-20\,\%$
$1{,}2 \times 0{,}8 = 0{,}96$ : on obtient $96\,\%$ du prix de départ, soit une **baisse de** $4\,\%$. La baisse se calcule sur un prix plus élevé, donc elle est plus grande que la hausse.
:::

:::exemple Retrouver le prix initial
Après une hausse de $25\,\%$, un prix vaut $150$ €. Le prix de départ $x$ vérifie $1{,}25x = 150$. Donc $x = 150 \div 1{,}25 = 120$ €.
:::

:::question Un prix passe de $40$ € à $46$ €. Quel est le pourcentage d'augmentation ?
Le coefficient est $\dfrac{46}{40} = 1{,}15$. L'augmentation est donc de $15\,\%$. Autre façon : $\dfrac{46 - 40}{40} = 0{,}15$.
:::`
      },
      {
        title: r`6. Vitesse moyenne et durées`,
        content: r`Rouler à $60$ km/h de moyenne, c'est parcourir en moyenne $60$ km en une heure. À vitesse constante, la distance est proportionnelle à la durée, et la vitesse est le coefficient.

:::definition Vitesse moyenne
$$v = \frac{d}{t} \qquad \text{donc} \qquad d = v \times t \quad \text{et} \quad t = \frac{d}{v}.$$
Si $d$ est en kilomètres et $t$ en heures, $v$ est en km/h.
:::

**Attention aux durées.** Une heure contient $60$ minutes, et non $100$. Pour passer des heures aux minutes, on multiplie par $60$.

| En heures | En minutes |
|:---:|:---|
| $0{,}1$ h | $6$ min |
| $0{,}25$ h | $15$ min (un quart d'heure) |
| $0{,}5$ h | $30$ min |
| $0{,}75$ h | $45$ min |
| $1{,}3$ h | $1$ h $+$ $0{,}3 \times 60$ min, soit $1$ h $18$ min |

:::exemple Une voiture à $80$ km/h pendant $1$ h $15$ min
$15$ min, c'est un quart d'heure, donc la durée est $1{,}25$ h. La distance est $80 \times 1{,}25 = 100$ km.
:::

:::propriete Passer de m/s à km/h
$1$ m/s $= 3{,}6$ km/h.
:::

:::demonstration
1. À $1$ m/s, on parcourt $1$ m en une seconde.
2. Une heure compte $60 \times 60 = 3\,600$ secondes. En une heure, on parcourt donc $3\,600$ m.
3. $3\,600$ m $= 3{,}6$ km, donc $1$ m/s $= 3{,}6$ km/h.
:::

:::question Un sprinteur court $100$ m en $10$ s. Quelle est sa vitesse en km/h ?
Sa vitesse est $100 \div 10 = 10$ m/s, soit $10 \times 3{,}6 = 36$ km/h.
:::`
      },
      {
        title: r`7. Grandeurs quotients et grandeurs produits`,
        content: r`La vitesse s'obtient en divisant deux grandeurs. Beaucoup d'autres grandeurs de la vie courante se construisent ainsi.

:::definition
• Une **grandeur quotient** s'obtient en **divisant** deux grandeurs. Son unité se lit avec le mot « par ».
• Une **grandeur produit** s'obtient en **multipliant** deux grandeurs.
:::

| Grandeur | Calcul | Unité |
|:---|:---|:---|
| Vitesse | distance $\div$ durée | km/h |
| Débit | volume $\div$ durée | L/min |
| Masse volumique | masse $\div$ volume | g/cm³ |
| Densité de population | habitants $\div$ aire | hab./km² |
| Énergie électrique | puissance $\times$ durée | kWh (kilowattheure) |
| Trafic de voyageurs | voyageurs $\times$ distance | voyageur-kilomètre |

:::exemple Grandeur produit : l'énergie
Un radiateur de $1{,}5$ kW fonctionne $4$ h. Il consomme $1{,}5 \times 4 = 6$ kWh. Si le kilowattheure coûte $0{,}20$ €, cela revient à $6 \times 0{,}20 = 1{,}20$ €.
:::

:::exemple Grandeur quotient : la masse volumique
Un objet de $540$ g occupe $200$ cm³. Sa masse volumique est $540 \div 200 = 2{,}7$ g/cm³ : chaque centimètre cube a une masse de $2{,}7$ g.
:::

:::question Un robinet débite $12$ L/min. En combien de temps remplit-il un bac de $90$ L ?
Le débit est un volume par minute. La durée est $90 \div 12 = 7{,}5$ min, soit $7$ min $30$ s.
:::`
      },
      {
        title: r`8. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| « $4$ gâteaux pour $6$, donc $10$ pour $12$. » | Il ajoute $6$ des deux côtés : modèle **additif**. | Demander : « Et pour deux groupes de $6$ ? » |
| Il double la taille quand l'âge double. | Il applique la proportionnalité partout. | Chercher un contre-exemple connu. |
| $1{,}3$ h $= 1$ h $30$ min | Il lit les dixièmes d'heure comme des minutes. | $0{,}1$ h $= 6$ min, donc $0{,}3$ h $= 18$ min. |
| Dans le ratio $2 : 3$, « le premier a les $\frac{2}{3}$ du total ». | Il confond ratio et fraction du total. | Dessiner les $2 + 3 = 5$ parts. |

:::exemple Rédiger une analyse
« L'élève ajoute $6$ au nombre de gâteaux parce que le nombre de personnes augmente de $6$. Il conserve l'écart au lieu du rapport. Pour $12$ personnes, soit deux fois plus, il faut $2 \times 4 = 8$ gâteaux. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Reconnaître une situation de proportionnalité dans un tableau`,
        example: r`À $2$ ; $4$ ; $7$ ; $10$ correspondent $5$ ; $10$ ; $17{,}5$ ; $26$. Est-ce un tableau de proportionnalité ?`,
        steps: [
          r`**Calculer les quotients.** $\dfrac{5}{2} = 2{,}5$ ; $\dfrac{10}{4} = 2{,}5$ ; $\dfrac{17{,}5}{7} = 2{,}5$ ; $\dfrac{26}{10} = 2{,}6$.`,
          r`**Comparer.** Le dernier quotient est différent des autres.`,
          r`**Conclure.** Ce n'est pas un tableau de proportionnalité. Un seul quotient différent suffit pour l'affirmer.`
        ]
      },
      {
        title: r`Méthode : Partager une quantité selon un ratio`,
        example: r`On partage $420$ € entre trois personnes dans le ratio $2 : 3 : 5$. Quelle est la part de chacune ?`,
        steps: [
          r`**Compter les parts.** $2 + 3 + 5 = 10$ parts.`,
          r`**Calculer une part.** $420 \div 10 = 42$ €.`,
          r`**Calculer les trois montants.** $2 \times 42 = 84$ €, $3 \times 42 = 126$ € et $5 \times 42 = 210$ €.`,
          r`**Contrôler.** $84 + 126 + 210 = 420$.`
        ]
      },
      {
        title: r`Méthode : Retrouver une valeur initiale`,
        example: r`Après une baisse de $30\,\%$, un manteau coûte $84$ €. Quel était son prix ?`,
        steps: [
          r`**Trouver le coefficient.** Diminuer de $30\,\%$, c'est multiplier par $1 - 0{,}3 = 0{,}7$.`,
          r`**Écrire l'équation.** Si $x$ est l'ancien prix, $0{,}7x = 84$.`,
          r`**Diviser.** $x = 84 \div 0{,}7 = 120$ €.`,
          r`**Contrôler.** $30\,\%$ de $120$ € font $36$ €, et $120 - 36 = 84$. Ajouter $30\,\%$ à $84$ € aurait donné $109{,}20$ € : ce serait faux.`
        ]
      },
      {
        title: r`Méthode : Calculer une vitesse moyenne sur un trajet en deux parties`,
        example: r`Un cycliste parcourt $30$ km à $20$ km/h, puis $30$ km à $30$ km/h. Quelle est sa vitesse moyenne ?`,
        steps: [
          r`**Calculer chaque durée.** $\dfrac{30}{20} = 1{,}5$ h et $\dfrac{30}{30} = 1$ h.`,
          r`**Additionner.** Distance totale : $60$ km. Durée totale : $2{,}5$ h.`,
          r`**Diviser.** $v = \dfrac{60}{2{,}5} = 24$ km/h.`,
          r`**Interpréter.** Ce n'est pas la moyenne des vitesses ($25$ km/h), car il roule plus longtemps à $20$ km/h.`
        ]
      }
    ],
    traps: [
      r`Une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ ne ramène pas au prix initial : $1{,}1 \times 0{,}9 = 0{,}99$.`,
      r`La vitesse moyenne n'est pas la moyenne des vitesses, sauf si les durées sont égales (ou les vitesses égales).`,
      r`Une échelle se calcule avec deux longueurs **dans la même unité**.`,
      r`Dans le ratio $a : b$, la part du premier est $\frac{a}{a + b}$ du total, et non $\frac{a}{b}$.`,
      r`$1{,}3$ h n'est pas $1$ h $30$ min, mais $1$ h $18$ min.`,
      r`Pour retrouver un prix avant une baisse de $30\,\%$, on divise par $0{,}7$ ; on n'ajoute pas $30\,\%$.`
    ],
    recap: [
      r`Proportionnalité : on multiplie toujours par le même nombre.`,
      r`Quatre procédures : multiplier, additionner, passer par l'unité, utiliser le coefficient.`,
      r`Ratio $a : b$ : on fait $a + b$ parts égales.`,
      r`Échelle : longueur sur le plan divisée par longueur réelle, dans la même unité.`,
      r`$+t\,\%$ : on multiplie par $1 + \frac{t}{100}$. $-t\,\%$ : par $1 - \frac{t}{100}$.`,
      r`Évolutions successives : on multiplie les coefficients. Valeur initiale : on divise.`,
      r`$v = \frac{d}{t}$, $\ d = v \times t$, $\ t = \frac{d}{v}$ ; $\ 1$ m/s $= 3{,}6$ km/h.`,
      r`Grandeur quotient : km/h, L/min, g/cm³. Grandeur produit : kWh.`
    ],
    flashcards: [
      { q: r`Quel est le coefficient multiplicateur d'une baisse de $15\,\%$ ?`, a: r`$0{,}85$.` },
      { q: r`Après $+20\,\%$, un article coûte $84$ €. Quel était son prix ?`, a: r`$84 \div 1{,}2 = 70$ €.` },
      { q: r`Écrire $1$ h $12$ min en heures décimales.`, a: r`$1{,}2$ h, car $12 \div 60 = 0{,}2$.` },
      { q: r`Convertir $90$ km/h en m/s.`, a: r`$90 \div 3{,}6 = 25$ m/s.` },
      { q: r`$x$ et $y$ sont dans le ratio $3 : 4$ et $x + y = 21$. Que vaut $x$ ?`, a: r`$7$ parts de $3$, donc $x = 9$ (et $y = 12$).` },
      { q: r`Qu'est-ce qu'une grandeur quotient ?`, a: r`Une grandeur obtenue en divisant deux grandeurs : vitesse (km/h), débit (L/min), masse volumique (g/cm³).` },
      { q: r`Donner un exemple de grandeur produit.`, a: r`L'énergie électrique en kWh : puissance multipliée par durée.` }
    ]
  };
})();
