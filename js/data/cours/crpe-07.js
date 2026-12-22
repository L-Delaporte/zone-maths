/**
 * Cours crpe-07 : Statistiques et probabilités. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const accent = String.fromCharCode(96);
  const code = (s) => accent + s + accent;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-07'] = {
    title: r`PE-07 : Statistiques et probabilités`,
    domain: r`Organisation et gestion de données, fonctions`,
    intro: r`Deux classes ont la même moyenne, $12$. Dans l'une, tous les élèves ont entre $10$ et $14$. Dans l'autre, la moitié a $4$ et l'autre moitié $20$. La moyenne seule ne raconte pas toute l'histoire.

**Les deux questions du chapitre :** comment résumer beaucoup de données par quelques nombres bien choisis ? Et comment mesurer la chance qu'un événement se produise ? La première relève des **statistiques**, la seconde des **probabilités**.`,
    prerequis: [
      { id: 'crpe-02', pour: r`fractions, nombres décimaux, pourcentages` },
      { id: 'crpe-05', pour: r`proportionnalité (pour les diagrammes)` }
    ],
    objectives: [
      r`Calculer un effectif, une fréquence ; lire et construire tableaux et diagrammes, y compris un histogramme.`,
      r`Calculer et interpréter une moyenne (simple ou pondérée), une médiane et une étendue.`,
      r`Déterminer des quartiles, lire et construire une boîte à moustaches.`,
      r`Utiliser les fonctions simples d'un tableur : somme, moyenne.`,
      r`Calculer une probabilité quand les issues ont toutes la même chance.`,
      r`Utiliser la réunion, l'intersection, l'événement contraire et un tableau croisé.`,
      r`Traiter une expérience à deux épreuves avec un arbre ou un tableau.`,
      r`Relier fréquence observée et probabilité ; simuler une expérience.`
    ],
    keyPoints: [
      {
        title: r`1. Ranger les données : tableaux et diagrammes`,
        content: r`On demande à $20$ élèves comment ils viennent à l'école. On compte les réponses.

| Transport | À pied | Voiture | Bus | Vélo | Total |
|:---|:---:|:---:|:---:|:---:|:---:|
| Effectif | $8$ | $5$ | $4$ | $3$ | $20$ |
| Fréquence | $40\,\%$ | $25\,\%$ | $20\,\%$ | $15\,\%$ | $100\,\%$ |

:::definition Effectif et fréquence
• L'**effectif** d'une valeur est le nombre de fois où elle apparaît.
• Sa **fréquence** est la part qu'elle représente : $\dfrac{\text{effectif}}{\text{effectif total}}$.
:::

:::exemple
$8$ élèves sur $20$ viennent à pied : la fréquence est $\dfrac{8}{20} = 0{,}4$, soit $40\,\%$.
:::

<svg class="geo-svg-figure" viewBox="0 0 350 180" width="350" height="180" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, un diagramme en barres : 8 élèves à pied, 5 en voiture (auto), 4 en bus, 3 à vélo. À droite, le diagramme circulaire correspondant : 40, 25, 20 et 15 pour cent." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="28" y1="120" x2="186" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="22" y="125" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">2</text><line x1="28" y1="90" x2="186" y2="90" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="22" y="95" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">4</text><line x1="28" y1="60" x2="186" y2="60" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="22" y="65" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">6</text><line x1="28" y1="30" x2="186" y2="30" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="22" y="35" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">8</text><line x1="28" y1="150" x2="186" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><line x1="28" y1="24" x2="28" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><rect x="36" y="30" width="26" height="120" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><rect x="74" y="75" width="26" height="75" fill="var(--fig-orange, #b45309)" fill-opacity="0.45" stroke="var(--fig-orange, #b45309)" stroke-width="1.4"/><rect x="112" y="90" width="26" height="60" fill="var(--fig-vert, #047857)" fill-opacity="0.45" stroke="var(--fig-vert, #047857)" stroke-width="1.4"/><rect x="150" y="105" width="26" height="45" fill="var(--fig-violet, #7c3aed)" fill-opacity="0.45" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.4"/><text x="49" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">À pied</text><text x="87" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">Auto</text><text x="125" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">Bus</text><text x="163" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">Vélo</text><path d="M282 92 L282 32 A60 60 0 0 1 317.3 140.5 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><text x="317.4" y="85.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">40 %</text><path d="M282 92 L317.3 140.5 A60 60 0 0 1 233.5 127.3 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--fig-orange, #b45309)" stroke-width="1.6"/><text x="276.2" y="133.7" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">25 %</text><path d="M282 92 L233.5 127.3 A60 60 0 0 1 233.5 56.7 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.35" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><text x="244.8" y="97" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">20 %</text><path d="M282 92 L233.5 56.7 A60 60 0 0 1 282 32 Z" fill="var(--fig-violet, #7c3aed)" fill-opacity="0.35" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.6"/><text x="265.1" y="63.9" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">15 %</text></g></svg>

| Diagramme | Quand l'utiliser | Ce qui est proportionnel à l'effectif |
|:---|:---|:---|
| En barres ou en bâtons | comparer des effectifs | la hauteur |
| Circulaire | voir les parts d'un tout | l'angle : $360° \times$ fréquence |
| Courbe | suivre une évolution dans le temps | (on lit des valeurs) |
| Histogramme | données regroupées en classes | l'aire du rectangle |

:::exemple Angle d'un secteur
La fréquence du bus est $20\,\%$. Son secteur mesure $360 \times 0{,}2 = 72$ degrés.
:::

**L'histogramme.** Quand il y a trop de valeurs différentes, comme des tailles, on les regroupe en **classes**. La classe $[140 ; 150[$ contient les tailles de $140$ cm compris à $150$ cm exclu.

<svg class="geo-svg-figure" viewBox="0 0 335 196" width="335" height="196" style="width:100%; max-width:335px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Histogramme de tailles : 3 élèves de 130 à 140 cm, 7 de 140 à 150, 9 de 150 à 160, 4 de 160 à 170. Les rectangles sont accolés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="50" y1="124" x2="318" y2="124" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="43" y="129" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">2</text><line x1="50" y1="98" x2="318" y2="98" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="43" y="103" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">4</text><line x1="50" y1="72" x2="318" y2="72" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="43" y="77" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">6</text><line x1="50" y1="46" x2="318" y2="46" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="43" y="51" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">8</text><rect x="50" y="111" width="65" height="39" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><rect x="115" y="59" width="65" height="91" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><rect x="180" y="33" width="65" height="117" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><rect x="245" y="98" width="65" height="52" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><line x1="44" y1="150" x2="322" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><line x1="50" y1="18" x2="50" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><text x="50" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">130</text><text x="115" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">140</text><text x="180" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">150</text><text x="245" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">160</text><text x="310" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">170</text><text x="58" y="14" fill="var(--text-muted, #64748b)" text-anchor="start" font-size="13">effectif</text><text x="180" y="188" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13">taille (cm)</text></g></svg>

:::propriete Lire un histogramme
Les rectangles sont accolés, et l'axe horizontal porte les bornes des classes. Si les classes ont la même largeur, la hauteur est proportionnelle à l'effectif. Sinon, c'est l'**aire** qui l'est.
:::

:::question Un graphique commence à $90$ au lieu de $0$ sur l'axe vertical. Pourquoi faut-il se méfier ?
Les différences paraissent énormes. Une barre à $95$ semble alors deux fois plus haute qu'une barre à $92{,}5$, alors que les valeurs sont proches. On lit toujours les graduations avant de conclure.
:::`
      },
      {
        title: r`2. La moyenne : répartir également`,
        content: r`Trois enfants ont $2$, $7$ et $6$ billes. S'ils mettent tout en commun et partagent également, chacun reçoit $15 \div 3 = 5$ billes. C'est la moyenne.

<svg class="geo-svg-figure" viewBox="0 0 335 152" width="335" height="152" style="width:100%; max-width:335px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, trois piles de 2, 7 et 6 billes. Après partage égal, trois piles de 5 billes : la moyenne est 5." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="20" y="112" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="20" y="98" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><text x="33" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">2</text><rect x="54" y="112" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="54" y="98" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="54" y="84" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="54" y="70" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="54" y="56" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="54" y="42" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="54" y="28" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><text x="67" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">7</text><rect x="88" y="112" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="88" y="98" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="88" y="84" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="88" y="70" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="88" y="56" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="88" y="42" width="26" height="12" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><text x="101" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">6</text><rect x="214" y="112" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="214" y="98" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="214" y="84" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="214" y="70" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="214" y="56" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><text x="227" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">5</text><rect x="248" y="112" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="248" y="98" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="248" y="84" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="248" y="70" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="248" y="56" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><text x="261" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">5</text><rect x="282" y="112" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="282" y="98" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="282" y="84" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="282" y="70" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><rect x="282" y="56" width="26" height="12" fill="var(--fig-vert, #047857)" fill-opacity="0.4" stroke="var(--fig-vert, #047857)" stroke-width="1.2"/><text x="295" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">5</text><line x1="132" y1="84" x2="188.8" y2="84" stroke="var(--text-main, #0f172a)" stroke-width="2.2"/><polygon points="196,84 187.8,87.7 187.8,80.3" fill="var(--text-main, #0f172a)"/><text x="164" y="74" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">partage</text><text x="164" y="103" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">égal</text><line x1="206" y1="55" x2="322" y2="55" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="264" y="22" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">moyenne : 5</text></g></svg>

:::definition Moyenne
$$\text{moyenne} = \frac{\text{somme de toutes les valeurs}}{\text{effectif total}}.$$
:::

**Quand une valeur se répète**, on multiplie au lieu d'additionner plusieurs fois. On parle de moyenne **pondérée** : chaque valeur « pèse » selon son effectif.

| Note | $8$ | $11$ | $14$ | $17$ | Total |
|:---|:---:|:---:|:---:|:---:|:---:|
| Effectif | $3$ | $5$ | $4$ | $2$ | $14$ |
| Produit | $24$ | $55$ | $56$ | $34$ | $169$ |

:::exemple Avec ce tableau
La somme de toutes les notes est $169$, et il y a $14$ notes. La moyenne est $\dfrac{169}{14} \approx 12{,}1$.
:::

:::propriete Formule de la moyenne pondérée
Avec des valeurs $x_1, x_2, \dots$ d'effectifs $n_1, n_2, \dots$ :
$$\bar{x} = \frac{n_1 x_1 + n_2 x_2 + \dots}{n_1 + n_2 + \dots}.$$
:::

:::remarque Données regroupées en classes
On ne connaît plus les valeurs exactes. On remplace chaque classe par son centre : $145$ pour $[140 ; 150[$. On obtient seulement une **estimation** de la moyenne.
:::

:::methode Avec un tableur
Les notes sont dans les cellules B2 à B21.
• ` + code("=SOMME(B2:B21)") + r` donne la somme, ` + code("=MOYENNE(B2:B21)") + r` la moyenne.
• Le signe ` + code(":") + r` veut dire « jusqu'à » : ` + code("B2:B21") + r` désigne toutes les cellules de B2 à B21.
:::

:::question Un groupe de $10$ élèves a $12$ de moyenne, un autre de $20$ élèves a $15$. La moyenne générale est-elle $13{,}5$ ?
Non, car les groupes n'ont pas le même effectif. La somme des notes est $10 \times 12 + 20 \times 15 = 420$. La moyenne est $420 \div 30 = 14$.
:::`
      },
      {
        title: r`3. La médiane et l'étendue`,
        content: r`Dans une entreprise, cinq salaires valent $1\,500$, $1\,600$, $1\,700$, $1\,800$ et $8\,400$ €. La moyenne est $3\,000$ €, mais quatre personnes sur cinq gagnent bien moins. Ici, le salaire « du milieu » est plus parlant : $1\,700$ €.

:::definition Médiane et étendue
• La **médiane** partage la série **rangée** en deux moitiés : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié lui sont supérieures ou égales.
• L'**étendue** est la plus grande valeur moins la plus petite. Elle mesure la dispersion.
:::

:::propriete Trouver la médiane de $N$ valeurs rangées
• Si $N$ est **impair** : c'est la valeur du milieu, de rang $\dfrac{N + 1}{2}$.
• Si $N$ est **pair** : on prend la moyenne des deux valeurs du milieu, de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.
:::

:::exemple
• $3$ ; $5$ ; $8$ ; $9$ ; $20$ : cinq valeurs, la médiane est la $3$e, soit $8$.
• $3$ ; $7$ ; $8$ ; $12$ ; $20$ ; $21$ : six valeurs, la médiane est $\dfrac{8 + 12}{2} = 10$. L'étendue est $21 - 3 = 18$.
:::

:::idee Moyenne ou médiane ?
La moyenne utilise **toutes** les valeurs : une seule valeur très grande la fait monter. La médiane ne regarde que l'ordre : elle ne bouge presque pas.
:::

:::attention
Il faut **toujours** ranger la série avant de chercher la médiane.
:::`
      },
      {
        title: r`4. Quartiles et boîte à moustaches`,
        content: r`La médiane coupe la série en deux. Les quartiles la coupent en quatre.

:::definition Quartiles
Dans la série rangée de $N$ valeurs :
• le **premier quartile** $Q_1$ est la plus petite valeur telle qu'au moins $25\,\%$ des valeurs lui sont inférieures ou égales ;
• le **troisième quartile** $Q_3$ est la plus petite valeur telle qu'au moins $75\,\%$ des valeurs lui sont inférieures ou égales.

L'**écart interquartile** est $Q_3 - Q_1$.
:::

:::propriete Trouver leur rang
Le rang de $Q_1$ est $\dfrac{N}{4}$, celui de $Q_3$ est $\dfrac{3N}{4}$. Si le résultat n'est pas entier, on prend l'entier **juste au-dessus**.
:::

:::exemple Seize notes rangées
$5$ ; $6$ ; $8$ ; $8$ ; $9$ ; $10$ ; $11$ ; $11$ ; $12$ ; $13$ ; $13$ ; $14$ ; $15$ ; $16$ ; $18$ ; $19$.

• $\dfrac{16}{4} = 4$ : $Q_1$ est la $4$e valeur, soit $8$.
• Médiane : moyenne de la $8$e et de la $9$e, soit $\dfrac{11 + 12}{2} = 11{,}5$.
• $\dfrac{3 \times 16}{4} = 12$ : $Q_3$ est la $12$e valeur, soit $14$.
:::

La **boîte à moustaches** résume la série avec cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum.

<svg class="geo-svg-figure" viewBox="0 0 345 122" width="345" height="122" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Boîte à moustaches : minimum 5, premier quartile 8, médiane 11,5, troisième quartile 14, maximum 19." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="12" y1="74" x2="330.8" y2="74" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="338,74 329.8,77.7 329.8,70.3" fill="var(--text-main, #0f172a)"/><line x1="22" y1="67" x2="22" y2="81" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="22" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="37" y1="70" x2="37" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="52" y1="70" x2="52" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="67" y1="70" x2="67" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="82" y1="70" x2="82" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="97" y1="67" x2="97" y2="81" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="97" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><line x1="112" y1="70" x2="112" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="127" y1="70" x2="127" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="142" y1="70" x2="142" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="157" y1="70" x2="157" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="172" y1="67" x2="172" y2="81" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="172" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle">10</text><line x1="187" y1="70" x2="187" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="202" y1="70" x2="202" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="217" y1="70" x2="217" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="232" y1="70" x2="232" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="247" y1="67" x2="247" y2="81" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="247" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle">15</text><line x1="262" y1="70" x2="262" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="277" y1="70" x2="277" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="292" y1="70" x2="292" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="307" y1="70" x2="307" y2="78" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="322" y1="67" x2="322" y2="81" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="322" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle">20</text><line x1="97" y1="42" x2="142" y2="42" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="232" y1="42" x2="307" y2="42" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="97" y1="32" x2="97" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="307" y1="32" x2="307" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="2"/><rect x="142" y="26" width="90" height="32" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="194.5" y1="26" x2="194.5" y2="58" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><text x="87" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">min 5</text><text x="140" y="18" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-weight="700">Q₁ = 8</text><text x="234" y="18" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-weight="700">Q₃ = 14</text><text x="307" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">max 19</text><text x="191.5" y="115" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">médiane 11,5</text></g></svg>

:::attention Une moustache longue ne contient pas plus d'élèves
Chacune des quatre parties contient environ **un quart** des valeurs. Une partie longue signifie que les valeurs y sont plus **étalées**, pas plus nombreuses.
:::

:::definition Effectif cumulé croissant
L'effectif cumulé d'une valeur est le nombre de données inférieures ou égales à cette valeur. On l'obtient en additionnant les effectifs de proche en proche. Il sert à trouver les rangs dans un tableau.
:::

:::exemple
Avec les notes $8$, $11$, $14$, $17$ d'effectifs $3$, $5$, $4$, $2$, les effectifs cumulés sont $3$, $8$, $12$, $14$. La $7$e et la $8$e valeur valent donc toutes les deux $11$ : c'est la médiane.
:::

:::remarque Deux programmes en 2026-2027
Les quartiles et les boîtes à moustaches viennent du programme de cycle 4 de 2026. L'histogramme vient de celui de 2020, encore appliqué en 4e et en 3e cette année-là. Ce chapitre couvre les deux.
:::`
      },
      {
        title: r`5. Calculer une probabilité`,
        content: r`On lance un dé. On ne sait pas ce qui va sortir, mais on peut mesurer les chances.

:::definition Vocabulaire
• Une **issue** est un résultat possible de l'expérience.
• Un **événement** est un ensemble d'issues : « obtenir un nombre pair ».
• Sa **probabilité** est un nombre entre $0$ (impossible) et $1$ (certain).
• Il y a **équiprobabilité** si toutes les issues ont la même chance.
:::

:::propriete Cas d'équiprobabilité
$$P(A) = \frac{\text{nombre d'issues favorables}}{\text{nombre d'issues possibles}}.$$
:::

:::exemple Obtenir un nombre premier avec un dé équilibré
Les issues favorables sont $2$, $3$ et $5$. Il y a $6$ issues possibles : $P = \dfrac{3}{6} = \dfrac{1}{2}$.
:::

:::contre-exemple Deux issues n'ont pas toujours une chance sur deux
Une urne contient $1$ boule rouge et $9$ boules vertes. On tire « rouge » ou « verte », mais ces deux résultats n'ont pas la même chance : $\dfrac{1}{10}$ et $\dfrac{9}{10}$. On compte les **boules**, pas les couleurs.
:::

:::question La probabilité de gagner est $0{,}35$. Quelle est la probabilité de perdre ?
« Perdre » est l'événement contraire de « gagner ». Les deux probabilités ont pour somme $1$ : on trouve $1 - 0{,}35 = 0{,}65$.
:::`
      },
      {
        title: r`6. « Et », « ou », « non » : combiner des événements`,
        content: r`:::definition Notations
• $\overline{A}$ : l'événement **contraire** de $A$ (« non $A$ »). $P(\overline{A}) = 1 - P(A)$.
• $A \cap B$ : l'**intersection**, « $A$ **et** $B$ » en même temps.
• $A \cup B$ : la **réunion**, « $A$ **ou** $B$ », c'est-à-dire au moins l'un des deux.
• $A$ et $B$ sont **incompatibles** s'ils n'ont aucune issue commune : $A \cap B = \varnothing$ (l'ensemble vide).
:::

<svg class="geo-svg-figure" viewBox="0 0 330 150" width="330" height="150" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les six faces d’un dé : 2 et 4 dans A seulement, 6 dans A et B, 3 dans B seulement, 1 et 5 en dehors." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="6" y="6" width="318" height="138" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="125" cy="78" r="56" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="200" cy="78" r="46" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><text x="100" y="72" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">2</text><text x="110" y="104" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">4</text><text x="167" y="84" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="18" font-weight="700">6</text><text x="213" y="84" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">3</text><text x="280" y="60" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17">1</text><text x="290" y="110" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17">5</text><text x="48" y="28" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">A : pair</text><text x="262" y="25" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">B : multiple de 3</text></g></svg>

:::propriete Probabilité d'une réunion
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
Si $A$ et $B$ sont incompatibles, $P(A \cup B) = P(A) + P(B)$.
:::

:::idee Pourquoi retirer $P(A \cap B)$ ?
En additionnant $P(A)$ et $P(B)$, on compte **deux fois** les issues communes. Il faut donc les retirer une fois. Sur la figure, le $6$ est à la fois dans $A$ et dans $B$.
:::

:::exemple Avec un dé
$A$ : « nombre pair », soit $2$, $4$, $6$. $B$ : « multiple de $3$ », soit $3$, $6$.

$P(A \cup B) = \dfrac{3}{6} + \dfrac{2}{6} - \dfrac{1}{6} = \dfrac{4}{6}$. On vérifie : les issues sont $2$, $3$, $4$, $6$, et il y en a bien quatre.
:::

**Le tableau croisé** range une population selon deux critères. C'est l'outil le plus sûr pour ces questions.

| | Demi-pensionnaire | Externe | Total |
|:---|:---:|:---:|:---:|
| Fille | $9$ | $5$ | $14$ |
| Garçon | $7$ | $4$ | $11$ |
| **Total** | $16$ | $9$ | $25$ |

:::exemple Lire un tableau croisé
On choisit un élève au hasard parmi les $25$.
• « Fille **et** externe » : une seule case, $\dfrac{5}{25} = \dfrac{1}{5}$.
• « Externe » : la colonne entière, $\dfrac{9}{25}$.
• « Fille **ou** externe » : $\dfrac{14 + 9 - 5}{25} = \dfrac{18}{25}$.
:::

:::question On choisit un élève au hasard **parmi les filles**. Quelle est la probabilité qu'elle soit externe ?
On ne regarde plus que la ligne des filles : elles sont $14$, dont $5$ externes. La probabilité est $\dfrac{5}{14}$, et non $\dfrac{5}{25}$. Il faut toujours repérer dans quel groupe on choisit.
:::`
      },
      {
        title: r`7. Deux épreuves à la suite : arbre ou tableau`,
        content: r`On tire deux boules, on lance deux dés. Il faut organiser toutes les possibilités.

:::exemple Un arbre pour deux tirages sans remise
Une urne contient $3$ boules rouges et $2$ vertes. On en tire deux, l'une après l'autre, sans remettre la première.
:::

<svg class="geo-svg-figure" viewBox="0 0 346 222" width="346" height="222" style="width:100%; max-width:346px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre de deux tirages sans remise. Première boule : rouge 3/5 ou verte 2/5. Après une rouge : rouge 2/4, verte 2/4. Après une verte : rouge 3/4, verte 1/4. Produits : 6/20, 6/20, 6/20 et 2/20." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="16" y1="115" x2="122" y2="62" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><line x1="16" y1="115" x2="122" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><line x1="154" y1="58" x2="256" y2="32" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><line x1="154" y1="62" x2="256" y2="86" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><line x1="154" y1="168" x2="256" y2="144" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><line x1="154" y1="172" x2="256" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><text x="138" y="66" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="18" font-weight="700">R</text><text x="138" y="176" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="18" font-weight="700">V</text><text x="270" y="36" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="18" font-weight="700">R</text><text x="270" y="94" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="18" font-weight="700">V</text><text x="270" y="148" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="18" font-weight="700">R</text><text x="270" y="208" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="18" font-weight="700">V</text><text x="62" y="61" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700">3</text><line x1="53" y1="66" x2="71" y2="66" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="62" y="80" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700">5</text><text x="62" y="157" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700">2</text><line x1="53" y1="162" x2="71" y2="162" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="62" y="176" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700">5</text><text x="204" y="30" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">2/4</text><text x="204" y="92" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">2/4</text><text x="204" y="142" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">3/4</text><text x="204" y="204" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">1/4</text><text x="318" y="36" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">6/20</text><text x="318" y="94" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">6/20</text><text x="318" y="148" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">6/20</text><text x="318" y="208" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">2/20</text><text x="318" y="12" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13">produit</text></g></svg>

:::propriete Lire un arbre
• La somme des probabilités des branches issues d'un même point vaut $1$.
• Le long d'un chemin, on **multiplie**.
• Entre plusieurs chemins qui conviennent, on **additionne**.
:::

:::exemple Avec cet arbre
• Deux rouges : $\dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20} = \dfrac{3}{10}$.
• Deux boules de même couleur : $\dfrac{6}{20} + \dfrac{2}{20} = \dfrac{8}{20} = \dfrac{2}{5}$.
:::

:::idee Pourquoi multiplier ?
Imaginez $20$ essais « idéaux ». La première boule est rouge dans $\dfrac{3}{5}$ des cas, soit $12$ fois. Parmi ces $12$ fois, la seconde est rouge une fois sur deux : $6$ fois. On a pris la moitié des trois cinquièmes, donc $\dfrac{3}{5} \times \dfrac{1}{2}$.
:::

**Un tableau pour deux dés.** Chaque case donne la somme des deux dés. Les $36$ cases ont la même chance.

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | 2 | 3 | 4 | 5 | 6 | **7** |
| **2** | 3 | 4 | 5 | 6 | **7** | 8 |
| **3** | 4 | 5 | 6 | **7** | 8 | 9 |
| **4** | 5 | 6 | **7** | 8 | 9 | 10 |
| **5** | 6 | **7** | 8 | 9 | 10 | 11 |
| **6** | **7** | 8 | 9 | 10 | 11 | 12 |

:::exemple
La somme $7$ apparaît dans $6$ cases : $P = \dfrac{6}{36} = \dfrac{1}{6}$. La somme $2$ n'apparaît qu'une fois : $P = \dfrac{1}{36}$. Les sommes n'ont donc pas toutes la même chance.
:::`
      },
      {
        title: r`8. De la fréquence à la probabilité`,
        content: r`On lance une pièce $10$ fois : on obtient par exemple $7$ piles. Pourtant, la probabilité est $0{,}5$. Y a-t-il un problème ?

<svg class="geo-svg-figure" viewBox="0 0 335 196" width="335" height="196" style="width:100%; max-width:335px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Fréquence de pile selon le nombre de lancers, pour deux séries simulées de 1 000 lancers. Les deux courbes varient beaucoup au début, puis se rapprochent de 0,5." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="46" y1="150" x2="320" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="40" y="155" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0</text><line x1="46" y1="117.5" x2="320" y2="117.5" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="40" y="122.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0,25</text><line x1="46" y1="85" x2="320" y2="85" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="40" y="90" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0,5</text><line x1="46" y1="52.5" x2="320" y2="52.5" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="40" y="57.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">0,75</text><line x1="46" y1="20" x2="320" y2="20" stroke="var(--text-muted, #64748b)" stroke-width="0.6"/><text x="40" y="25" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13">1</text><polyline points="46.3,20 46.5,20 46.8,63.3 47.1,85 47.4,98 47.6,106.7 47.9,94.3 48.2,85 48.4,77.8 48.7,85 49,79.1 49.2,74.2 49.5,70 49.8,66.4 50.1,63.3 50.3,60.6 50.6,65.9 50.9,70.6 51.1,74.7 51.4,78.5 54.1,80.7 56.8,75.3 59.5,74.6 62.2,72 64.9,77.6 67.6,76.9 70.3,76.3 73,74.6 75.7,74.4 78.4,78.5 81.1,78 83.8,77.6 86.5,76.3 89.2,78.5 91.9,78.1 94.6,77.8 97.3,78.2 100,77.9 102.7,79.4 105.4,77.3 108.1,78.8 110.8,79 113.5,78.8 116.2,79 118.9,79.2 121.6,79 124.3,78.7 127,79.4 129.7,79.5 132.4,78.1 135.1,77.9 137.8,77 140.5,76.8 143.2,78.1 145.9,78 148.6,78.5 151.3,79 154,78.8 156.7,78.7 159.4,78.8 162.1,79.9 164.8,80.9 167.5,81 170.2,81.3 172.9,81.4 175.6,81.5 178.3,81.8 181,81.9 183.7,81.7 186.4,82 189.1,82.3 191.8,82.1 194.5,81.9 197.2,81.5 199.9,81.6 202.6,81.4 205.3,81.3 208,81.5 210.7,82.4 213.4,82.9 216.1,82.7 218.8,83 221.5,82 224.2,81.7 226.9,81.1 229.6,80.6 232.3,80.7 235,80.5 237.7,80.4 240.4,79.9 243.1,80 245.8,80.6 248.5,80.1 251.2,80.2 253.9,80.1 256.6,80.2 259.3,80.4 262,80.3 264.7,81 267.4,80.9 270.1,80.3 272.8,80 275.5,80.3 278.2,80.2 280.9,80.5 283.6,80.7 286.3,81.1 289,81.2 291.7,81 294.4,80.9 297.1,80.8 299.8,80.7 302.5,81.3 305.2,81.5 307.9,81.4 310.6,81.4 313.3,81.5 316,81.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="46.3,20 46.5,20 46.8,63.3 47.1,52.5 47.4,46 47.6,63.3 47.9,75.7 48.2,68.8 48.4,77.8 48.7,72 49,79.1 49.2,74.2 49.5,70 49.8,66.4 50.1,63.3 50.3,60.6 50.6,65.9 50.9,70.6 51.1,67.9 51.4,65.5 54.1,85 56.8,85 59.5,92.8 62.2,91.5 64.9,88.7 67.6,85 70.3,89.3 73,91.5 75.7,89.7 78.4,90.4 81.1,89 83.8,85.9 86.5,85.9 89.2,86.6 91.9,86.5 94.6,83.6 97.3,83.6 100,84.4 102.7,83.1 105.4,83.2 108.1,82.7 110.8,82.8 113.5,81.9 116.2,83.5 118.9,83.6 121.6,83.6 124.3,83.7 127,83.7 129.7,83.3 132.4,83 135.1,83 137.8,83.1 140.5,83.9 143.2,83.6 145.9,83.2 148.6,84 151.3,84.7 154,84 156.7,85 159.4,86.2 162.1,87.4 164.8,86.8 167.5,86.7 170.2,87.3 172.9,87.5 175.6,86.9 178.3,87.1 181,87.9 183.7,88.1 186.4,88 189.1,88.7 191.8,88.9 194.5,89 197.2,89.4 199.9,89.3 202.6,89.7 205.3,89.6 208,89.1 210.7,88.6 213.4,88.8 216.1,88.7 218.8,88.9 221.5,88.4 224.2,88.5 226.9,88.5 229.6,88.8 232.3,88.8 235,88.5 237.7,88.7 240.4,89.2 243.1,88.6 245.8,88.3 248.5,88.6 251.2,88.1 253.9,88.2 256.6,87.8 259.3,87.8 262,87.4 264.7,87.7 267.4,87.5 270.1,87.5 272.8,87.8 275.5,87.9 278.2,87.7 280.9,87.5 283.6,87.4 286.3,87.3 289,87.3 291.7,87.6 294.4,87.7 297.1,87.7 299.8,87.5 302.5,87.3 305.2,87.7 307.9,87.8 310.6,87.9 313.3,87.8 316,87.9" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-linejoin="round"/><line x1="46" y1="85" x2="320" y2="85" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="46" y1="14" x2="46" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="46" y1="150" x2="324" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="46" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">0</text><text x="113.5" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">250</text><text x="181" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">500</text><text x="248.5" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">750</text><text x="310" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">1 000</text><text x="183" y="188" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13">nombre de lancers</text><text x="230" y="38" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">fréquence de pile</text></g></svg>

:::propriete Fluctuation et stabilisation
• **Fluctuation** : la fréquence observée change d'une série de lancers à l'autre.
• **Stabilisation** : quand le nombre de lancers augmente, la fréquence se stabilise autour de la probabilité.
:::

:::exemple Estimer une probabilité inconnue
Une punaise peut tomber pointe en haut ou sur le côté. On ne peut pas calculer la probabilité à l'avance. On la lance $1\,000$ fois ; si elle tombe pointe en haut $620$ fois, on estime la probabilité à $0{,}62$ environ.
:::

:::methode Simuler avec un tableur
La formule ` + code("=ALEA.ENTRE.BORNES(1;6)") + r` simule un dé. On l'étire sur $1\,000$ lignes, puis on calcule la fréquence de chaque face. On obtient en quelques secondes ce qui prendrait des heures à la main.
:::

:::question Après cinq piles de suite, face est-il plus probable au lancer suivant ?
Non. La pièce n'a pas de mémoire : la probabilité reste $\dfrac{1}{2}$ à chaque lancer. La stabilisation ne « rattrape » rien ; les cinq piles deviennent simplement négligeables au milieu de milliers de lancers.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| Il prend la valeur du milieu sans ranger la série. | Il oublie le sens de « médiane ». | Faire ranger les élèves par taille. |
| Moyenne de $8$, $11$, $14$, $17$ sans regarder les effectifs. | Il oublie de pondérer. | Réécrire toute la liste des notes. |
| « Avec deux dés, $2$ et $7$ ont autant de chances. » | Il compte les sommes, pas les couples. | Remplir le tableau des $36$ cas. |
| « Après cinq piles, face va sortir. » | Il croit que la pièce compense. | Simuler et observer. |
| « La moustache est longue, donc il y a plus d'élèves. » | Il confond longueur et effectif. | Placer les données au-dessus de la boîte. |

:::exemple Rédiger une analyse
« L'élève pense que les $11$ sommes possibles ont la même chance. Or la somme $2$ ne s'obtient que d'une façon, $1 + 1$, alors que la somme $7$ s'obtient de six façons. Les issues qui ont la même chance sont les $36$ couples. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Calculer une moyenne et une médiane avec un tableau d'effectifs`,
        example: r`Notes : $8$ (effectif $3$), $11$ (effectif $5$), $14$ (effectif $4$), $17$ (effectif $2$).`,
        steps: [
          r`**Effectif total.** $3 + 5 + 4 + 2 = 14$.`,
          r`**Somme des notes.** $3 \times 8 + 5 \times 11 + 4 \times 14 + 2 \times 17 = 169$.`,
          r`**Moyenne.** $\dfrac{169}{14} \approx 12{,}1$.`,
          r`**Médiane.** $14$ valeurs : on prend la $7$e et la $8$e. Les effectifs cumulés sont $3$, $8$, $12$, $14$, donc ces deux valeurs sont $11$. La médiane est $11$.`,
          r`**Contrôler.** La moyenne est bien comprise entre $8$ et $17$.`
        ]
      },
      {
        title: r`Méthode : Trouver les quartiles et tracer une boîte à moustaches`,
        example: r`Série rangée de $16$ notes : $5$ ; $6$ ; $8$ ; $8$ ; $9$ ; $10$ ; $11$ ; $11$ ; $12$ ; $13$ ; $13$ ; $14$ ; $15$ ; $16$ ; $18$ ; $19$.`,
        steps: [
          r`**Premier quartile.** $\dfrac{16}{4} = 4$ : $Q_1$ est la $4$e valeur, $8$.`,
          r`**Médiane.** Moyenne de la $8$e et de la $9$e valeur : $\dfrac{11 + 12}{2} = 11{,}5$.`,
          r`**Troisième quartile.** $\dfrac{3 \times 16}{4} = 12$ : $Q_3$ est la $12$e valeur, $14$.`,
          r`**Tracer.** La boîte va de $8$ à $14$, avec un trait à $11{,}5$. Les moustaches vont jusqu'à $5$ et $19$.`,
          r`**Interpréter.** L'écart interquartile est $14 - 8 = 6$ : environ la moitié des notes sont entre $8$ et $14$.`
        ]
      },
      {
        title: r`Méthode : Calculer une probabilité avec un tirage sans remise`,
        example: r`Une urne contient $3$ boules rouges et $2$ vertes. On tire deux boules sans remise. Quelle est la probabilité d'obtenir deux rouges ?`,
        steps: [
          r`**Premier tirage.** $3$ rouges sur $5$ boules : $\dfrac{3}{5}$.`,
          r`**Second tirage, si la première est rouge.** Il reste $2$ rouges sur $4$ boules : $\dfrac{2}{4}$.`,
          r`**Multiplier le long du chemin.** $\dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20} = \dfrac{3}{10}$.`,
          r`**Contrôler.** Le résultat est entre $0$ et $1$. Avec remise, on aurait eu $\dfrac{3}{5} \times \dfrac{3}{5} = \dfrac{9}{25}$.`
        ]
      },
      {
        title: r`Méthode : Compléter et utiliser un tableau croisé`,
        example: r`Un club compte $40$ membres : $22$ adultes et $18$ enfants. $15$ adultes et $6$ enfants ont une licence. On choisit un membre au hasard. Quelle est la probabilité qu'il soit adulte ou licencié ?`,
        steps: [
          r`**Placer les données.** Lignes : adultes, enfants. Colonnes : avec licence, sans licence, total.`,
          r`**Compléter par soustraction.** Adultes sans licence : $22 - 15 = 7$. Enfants sans licence : $18 - 6 = 12$. Total avec licence : $15 + 6 = 21$.`,
          r`**Contrôler les totaux.** $21 + 19 = 40$ et $22 + 18 = 40$.`,
          r`**Répondre.** Adultes ou licenciés : $22 + 21 - 15 = 28$ membres. La probabilité est $\dfrac{28}{40} = \dfrac{7}{10}$. Autre façon : tous sauf les $12$ enfants sans licence.`
        ]
      }
    ],
    traps: [
      r`La série doit être **rangée** avant de chercher une médiane ou un quartile.`,
      r`La moyenne de deux moyennes n'est la moyenne générale que si les effectifs sont égaux (ou les moyennes égales).`,
      r`Le rang d'un quartile s'arrondit toujours au-dessus : $\frac{30}{4} = 7{,}5$ donne le rang $8$.`,
      r`Une fréquence observée sur peu d'essais peut être loin de la probabilité.`,
      r`Le « ou » des mathématiques inclut le cas où les deux événements se produisent.`,
      r`« Parmi les filles » ou « parmi les élèves » : le dénominateur change.`,
      r`Deux issues possibles ne veulent pas dire « une chance sur deux ».`
    ],
    recap: [
      r`Fréquence $=$ effectif $\div$ effectif total.`,
      r`Moyenne : somme de toutes les valeurs, divisée par l'effectif total.`,
      r`Médiane : la valeur du milieu de la série rangée (ou la moyenne des deux du milieu).`,
      r`$Q_1$ : rang $\frac{N}{4}$ ; $Q_3$ : rang $\frac{3N}{4}$ ; on arrondit à l'entier au-dessus.`,
      r`Équiprobabilité : nombre de cas favorables divisé par nombre de cas possibles.`,
      r`$P(\overline{A}) = 1 - P(A)$ et $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      r`Arbre : on multiplie le long d'un chemin, on additionne les chemins.`,
      r`Sur un grand nombre d'essais, la fréquence se rapproche de la probabilité.`
    ],
    flashcards: [
      { q: r`Quelle est la médiane de $3$ ; $7$ ; $8$ ; $12$ ; $20$ ; $21$ ?`, a: r`$\frac{8 + 12}{2} = 10$.` },
      { q: r`Quel est l'angle d'un secteur qui représente $25\,\%$ d'un diagramme circulaire ?`, a: r`$90$ degrés.` },
      { q: r`Quelle est la probabilité d'obtenir un nombre premier avec un dé à six faces ?`, a: r`$\frac{3}{6} = \frac{1}{2}$ ($2$, $3$, $5$).` },
      { q: r`Si $P(A) = 0{,}35$, que vaut $P(\overline{A})$ ?`, a: r`$0{,}65$.` },
      { q: r`Quel est le rang du premier quartile dans une série rangée de $30$ valeurs ?`, a: r`$\frac{30}{4} = 7{,}5$, donc le rang $8$.` },
      { q: r`Que représente la boîte d'une boîte à moustaches ?`, a: r`L'intervalle de $Q_1$ à $Q_3$, qui contient environ la moitié des valeurs.` },
      { q: r`Dans un histogramme à classes de même largeur, à quoi la hauteur est-elle proportionnelle ?`, a: r`À l'effectif de la classe.` },
      { q: r`Pourquoi retire-t-on $P(A \cap B)$ dans la formule de $P(A \cup B)$ ?`, a: r`Parce que les issues communes ont été comptées deux fois.` },
      { q: r`Que devient la fréquence observée quand le nombre d'essais augmente ?`, a: r`Elle se stabilise autour de la probabilité.` }
    ]
  };
})();
