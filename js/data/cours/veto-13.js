/**
 * Cours veto-13 : statistique descriptive univariée et bivariée. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-13'] = {
    title: 'VB-13 : Statistique descriptive univariée et bivariée',
    domain: 'Probabilités et statistique',
    intro: r`Tu as pesé quarante chats, ou mesuré le nombre de bactéries d'une culture toutes les heures. Tu as un tableau de nombres, et rien ne saute aux yeux.

**La question du chapitre :** comment résumer beaucoup de données avec peu de nombres, et comment savoir si deux grandeurs sont liées ?

Ici, pas de hasard ni de modèle : on décrit ce qui a été observé. Ces outils te serviront aussi en biologie et pour ton TIPE.`,
    prerequis: [{ id: 'veto-04', pour: 'le logarithme et l\'exponentielle' }, { id: 'veto-07', pour: 'l\'origine de la droite des moindres carrés' }],
    objectives: [
      'Présenter une série statistique et la représenter.',
      'Calculer une moyenne, une médiane, un mode, une variance et un écart-type.',
      'Lire ou calculer la médiane, les quartiles et les déciles avec le polygone des fréquences cumulées.',
      'Calculer une covariance et un coefficient de corrélation linéaire.',
      'Déterminer la droite des moindres carrés et l\'utiliser pour prévoir.',
      'Ajuster un modèle exponentiel ou puissance par un changement de variable.',
      'Trier une liste et calculer ces indicateurs en Python.'
    ],
    keyPoints: [
      {
        title: '1. Présenter les données',
        content: r`:::definition Vocabulaire
On étudie un **caractère** (ou variable) sur les **individus** d'une population ou d'un échantillon.
• Caractère **qualitatif** : couleur de robe, race.
• Caractère **quantitatif discret** : nombre de petits par portée.
• Caractère **quantitatif continu** : masse, taille. On regroupe alors souvent les valeurs en **classes**.
:::

Pour $n$ individus et des valeurs $x_1, \dots, x_p$ d'**effectifs** $n_1, \dots, n_p$, la **fréquence** de $x_i$ est $f_i = \dfrac{n_i}{n}$. La fréquence cumulée croissante additionne les fréquences jusqu'à la valeur considérée.

:::exemple Longueur de la queue de 40 chats
Cette série servira dans tout le chapitre.

| Longueur (cm) | $[20 ; 24[$ | $[24 ; 28[$ | $[28 ; 32[$ | $[32 ; 36[$ |
| --- | --- | --- | --- | --- |
| Effectif | $8$ | $16$ | $10$ | $6$ |
| Fréquence | $0{,}20$ | $0{,}40$ | $0{,}25$ | $0{,}15$ |
| Fréquence cumulée | $0{,}20$ | $0{,}60$ | $0{,}85$ | $1$ |
:::

**Quel graphique choisir ?**

| Données | Graphique |
| --- | --- |
| Caractère discret | diagramme en bâtons |
| Données en classes | histogramme |
| Pour lire médiane et quartiles | polygone des fréquences cumulées |
| Deux caractères quantitatifs | nuage de points |

:::attention L'histogramme : c'est l'aire qui compte
Dans un histogramme, l'**aire** de chaque rectangle est proportionnelle à l'effectif. Si les classes n'ont pas la même largeur, la hauteur est l'effectif divisé par la largeur.
:::

:::question Deux classes ont le même effectif, l'une est deux fois plus large. Que valent les hauteurs ?
La classe la plus large a un rectangle deux fois moins haut : les deux aires sont alors égales.
:::`
      },
      {
        title: '2. Où se situent les données ? Moyenne, médiane, mode',
        content: r`:::definition Moyenne
$$\overline x = \frac{1}{n}\sum_{i=1}^{p} n_ix_i = \sum_{i=1}^{p} f_ix_i$$
Pour des données en classes, on remplace chaque classe par son **centre**.
:::

:::exemple
Pour les $40$ chats, les centres sont $22$, $26$, $30$ et $34$ : $\overline x = 0{,}20 \times 22 + 0{,}40 \times 26 + 0{,}25 \times 30 + 0{,}15 \times 34 = 27{,}4$ cm.
:::

:::propriete Changement d'unité
Si $y_i = ax_i + b$ pour tout $i$, alors $\overline y = a\overline x + b$.
:::

:::definition Médiane d'une série brute
On range les $n$ valeurs dans l'ordre croissant.
• Si $n$ est impair, la médiane est la valeur centrale.
• Si $n$ est pair, c'est la moyenne des deux valeurs centrales.
:::

:::definition Mode
C'est la valeur (ou la classe) qui a le plus grand effectif.
:::

:::exemple La médiane résiste, la moyenne non
Durées de séjour à la clinique, en jours : $1, 2, 2, 3, 4$. La moyenne vaut $2{,}4$ et la médiane $2$. Si le dernier animal reste $30$ jours au lieu de $4$, la moyenne passe à $7{,}6$ ; la médiane vaut toujours $2$.
:::

:::question Que choisir pour décrire des données avec quelques valeurs énormes ?
Plutôt la médiane : elle ne dépend que de l'ordre. Si la moyenne et la médiane sont très différentes, c'est le signe que la série n'est pas symétrique.
:::`
      },
      {
        title: '3. Quartiles et déciles : le polygone des fréquences cumulées',
        content: r`La médiane partage la série en deux. Les **quartiles** $Q_1$, $Q_2$, $Q_3$ la partagent en quatre, les **déciles** $D_1, \dots, D_9$ en dix. $Q_2$ est la médiane.

:::definition Données en classes
On place les points (borne supérieure de la classe ; fréquence cumulée), et on part de la borne inférieure de la première classe avec la fréquence $0$. On relie ces points par des segments : c'est le **polygone des fréquences cumulées**.

$Q_1$, la médiane et $Q_3$ sont les abscisses des points d'ordonnées $0{,}25$, $0{,}5$ et $0{,}75$.
:::

<svg class="geo-svg-figure" viewBox="0 0 430 262" width="430" height="262" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Polygone des fréquences cumulées croissantes, reliant les points (20 ; 0), (24 ; 0,20), (28 ; 0,60), (32 ; 0,85) et (36 ; 1). On part des ordonnées 0,25, 0,5 et 0,75, on rejoint la ligne brisée et on lit en abscisse Q1 égal à 24,5, la médiane 27 et Q3 égal à 30,4." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v13-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="48" y1="224" x2="408" y2="224" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v13-g)"/><line x1="48" y1="224" x2="48" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v13-g)"/><line x1="48" y1="175.4" x2="155" y2="175.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="155" y1="175.4" x2="155" y2="224" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><text x="42" y="180.4" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="end">0,25</text><text x="163" y="260" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Q₁</text><line x1="48" y1="126.8" x2="203.7" y2="126.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="203.7" y1="126.8" x2="203.7" y2="224" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><text x="42" y="131.8" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="end">0,5</text><text x="203.7" y="260" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Me</text><line x1="48" y1="78.2" x2="269.8" y2="78.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="269.8" y1="78.2" x2="269.8" y2="224" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><text x="42" y="83.2" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="end">0,75</text><text x="269.8" y="260" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Q₃</text><polyline points="67.5,224 145.3,185.1 223.1,107.3 301,58.7 378.8,29.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="67.5" cy="224" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="67.5" y1="221" x2="67.5" y2="227" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><text x="67.5" y="242" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">20</text><circle cx="145.3" cy="185.1" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="145.3" y1="221" x2="145.3" y2="227" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><text x="145.3" y="242" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">24</text><circle cx="223.1" cy="107.3" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="223.1" y1="221" x2="223.1" y2="227" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><text x="223.1" y="242" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">28</text><circle cx="301" cy="58.7" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="301" y1="221" x2="301" y2="227" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><text x="301" y="242" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">32</text><circle cx="378.8" cy="29.6" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="378.8" y1="221" x2="378.8" y2="227" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><text x="378.8" y="242" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">36</text><text x="42" y="34.6" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><text x="384.6" y="216" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">g</text></svg>

:::methode Calculer au lieu de lire : l'interpolation
1. On repère la classe $[a ; b[$ où la fréquence cumulée franchit la valeur $p$ cherchée. Elle passe de $F_a$ à $F_b$.
2. Sur un segment, les accroissements sont proportionnels :
$$x = a + \frac{p - F_a}{F_b - F_a}(b - a)$$
:::

:::exemple La médiane des 40 chats
La fréquence cumulée passe de $0{,}20$ à $0{,}60$ dans la classe $[24 ; 28[$. Donc
$$\text{médiane} = 24 + \frac{0{,}50 - 0{,}20}{0{,}40} \times 4 = 27 \text{ cm}$$
De même $Q_1 = 24 + \dfrac{0{,}05}{0{,}40} \times 4 = 24{,}5$ et $Q_3 = 28 + \dfrac{0{,}15}{0{,}25} \times 4 = 30{,}4$ cm.
:::

:::idee
On fait comme si les individus étaient répartis régulièrement dans chaque classe. C'est la meilleure chose à faire quand on n'a plus les valeurs exactes.
:::

:::definition Données brutes
Quand on a toutes les valeurs rangées, on utilise souvent la règle suivante : $Q_1$ est la plus petite valeur de la série telle qu'au moins $25\,\%$ des valeurs lui soient inférieures ou égales. Même règle avec $75\,\%$ pour $Q_3$, $10\,\%$ pour $D_1$ et $90\,\%$ pour $D_9$.
:::

:::exemple
Pour $20$ valeurs rangées, $D_1$ est la $2$e, $Q_1$ la $5$e, $Q_3$ la $15$e et $D_9$ la $18$e.
:::

:::attention
Selon la méthode ou le logiciel, les quartiles peuvent différer un peu. Suis la définition donnée par l'énoncé.
:::`
      },
      {
        title: '4. Les données sont-elles dispersées ?',
        content: r`Deux élevages peuvent avoir la même masse moyenne, l'un très homogène, l'autre non. Il faut mesurer l'écart à la moyenne.

:::definition Variance et écart-type
$$s_x^2 = \frac{1}{n}\sum_{i=1}^{p} n_i(x_i - \overline x)^2 \qquad s_x = \sqrt{s_x^2}$$
L'écart-type $s_x$ a la même unité que les données.
:::

:::theoreme Formule de König-Huygens
$$s_x^2 = \left(\frac{1}{n}\sum_{i=1}^{p} n_ix_i^2\right) - \overline x^2$$
« La moyenne des carrés, moins le carré de la moyenne. »
:::

:::demonstration
On développe le carré : $\dfrac{1}{n}\sum n_i(x_i^2 - 2\overline x\,x_i + \overline x^2)$. Les deux derniers termes donnent $-2\overline x \times \overline x + \overline x^2 = -\overline x^2$.
:::

:::exemple Les 40 chats
La moyenne des carrés est $0{,}20 \times 22^2 + 0{,}40 \times 26^2 + 0{,}25 \times 30^2 + 0{,}15 \times 34^2 = 765{,}6$. Donc $s_x^2 = 765{,}6 - 27{,}4^2 = 14{,}84$ et $s_x \approx 3{,}9$ cm.
:::

:::propriete Changement d'unité
Si $y_i = ax_i + b$, alors $s_y = |a|\,s_x$. Ajouter un nombre ne change pas la dispersion.
:::

**D'autres mesures**, moins sensibles aux valeurs extrêmes : l'écart interquartile $Q_3 - Q_1$ contient la moitié centrale des données, l'écart interdécile $D_9 - D_1$ les $80\,\%$ centraux. L'étendue est la différence entre la plus grande et la plus petite valeur.

:::remarque
En statistique descriptive, on divise par $n$. La version avec $n - 1$ existe, mais la formule n'est pas un attendu du programme.
:::

:::question Que vaut l'écart-type si toutes les valeurs sont égales ?
$0$. Et c'est le seul cas : une somme de carrés est nulle seulement si chaque carré est nul.
:::`
      },
      {
        title: '5. Deux grandeurs sont-elles liées ? Covariance et corrélation',
        content: r`On observe $n$ couples $(x_i, y_i)$, par exemple l'âge et la masse de $n$ animaux. On les place dans un nuage de points. Son **point moyen** est $G(\overline x, \overline y)$.

:::definition Covariance
$$s_{xy} = \frac{1}{n}\sum_{i=1}^{n}(x_i - \overline x)(y_i - \overline y) = \left(\frac{1}{n}\sum_{i=1}^{n} x_iy_i\right) - \overline x\,\overline y$$
:::

:::idee
Un point au-dessus de la moyenne pour les deux grandeurs, ou au-dessous pour les deux, donne un produit positif. Une covariance positive signifie que $x$ et $y$ varient plutôt dans le même sens.
:::

La covariance dépend des unités. On la ramène entre $-1$ et $1$.

:::definition Coefficient de corrélation linéaire
Si $s_x \neq 0$ et $s_y \neq 0$ : $r = \dfrac{s_{xy}}{s_xs_y}$.
:::

:::theoreme
$-1 \le r \le 1$. De plus, $|r| = 1$ si et seulement si tous les points sont **alignés**.
:::

:::demonstration
C'est l'inégalité de Cauchy-Schwarz dans $\mathbb{R}^n$, appliquée aux vecteurs de coordonnées $x_i - \overline x$ et $y_i - \overline y$, avec son cas d'égalité.
:::

Plus $|r|$ est proche de $1$, plus le nuage est proche d'une droite. Le signe de $r$ est celui de la pente.

:::contre-exemple r proche de 0 ne veut pas dire « aucun lien »
Pour $x = -2, -1, 0, 1, 2$ et $y = x^2$, on a $\overline x = 0$ et $\sum x_iy_i = 0$, donc $r = 0$. Pourtant $y$ est entièrement déterminé par $x$. Le coefficient $r$ ne mesure que le lien **affine**.
:::

:::attention Corrélation n'est pas causalité
Dans un refuge, le nombre de tiques trouvées et la consommation d'eau augmentent ensemble. L'un ne cause pas l'autre : c'est l'été qui agit sur les deux.
:::`
      },
      {
        title: '6. La droite des moindres carrés',
        content: r`:::theoreme
Si $s_x \neq 0$, une seule droite $y = ax + b$ rend minimale la somme $\sum_{i=1}^{n}(y_i - ax_i - b)^2$ :
$$a = \frac{s_{xy}}{s_x^2} \qquad b = \overline y - a\overline x$$
C'est la droite de régression de $y$ en $x$. Elle passe par le point moyen $G$.
:::

<svg class="geo-svg-figure" viewBox="0 0 390 246" width="390" height="246" style="width:100%; max-width:390px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage de cinq points et droite des moindres carrés y égale 1,3 x plus 2,1. Les segments verticaux qui joignent chaque point à la droite sont les résidus. La droite passe par le point moyen G de coordonnées (3 ; 6)." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v13b-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="34" y1="222" x2="364" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v13b-g)"/><line x1="34" y1="222" x2="34" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v13b-g)"/><polyline points="45,172.4 353,19.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="89" y1="159" x2="89" y2="150.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="89" cy="159" r="4.4" fill="var(--text-main, #0f172a)"/><text x="89" y="240" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="144" y1="117" x2="144" y2="123.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="144" cy="117" r="4.4" fill="var(--text-main, #0f172a)"/><text x="144" y="240" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="199" y1="96" x2="199" y2="96" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="199" cy="96" r="4.4" fill="var(--fig-vert, #047857)"/><text x="199" y="240" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="254" y1="54" x2="254" y2="68.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="254" cy="54" r="4.4" fill="var(--text-main, #0f172a)"/><text x="254" y="240" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="309" y1="54" x2="309" y2="41.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="309" cy="54" r="4.4" fill="var(--text-main, #0f172a)"/><text x="309" y="240" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><text x="213" y="114" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">G</text><text x="321" y="62.4" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">résidu</text><text x="130.3" y="49.8" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">y = 1,3x + 2,1</text></svg>

On minimise les carrés des écarts **verticaux**, appelés résidus : la différence entre la valeur observée et la valeur donnée par la droite. La démonstration est au chapitre VB-07, l'interprétation comme projection au chapitre VB-10.

:::exemple Les cinq points de la figure
Pour $x = 1, 2, 3, 4, 5$ et $y = 3, 5, 6, 8, 8$ : $a = 1{,}3$ et $b = 2{,}1$. Le détail est dans la méthode ci-dessous. Pour $x = 4$, la droite donne $7{,}3$ ; on a observé $8$ : le résidu vaut $0{,}7$.
:::

:::attention La droite n'est pas symétrique en x et y
La droite de régression de $x$ en $y$ minimise les écarts **horizontaux**. C'est en général une autre droite. Pour prévoir $x$ à partir de $y$, on refait le calcul en échangeant les rôles.
:::

**Prévoir.** À l'intérieur du domaine observé, c'est une interpolation. En dehors, une **extrapolation**, bien moins fiable : rien ne dit que la tendance continue.

:::question Un grand r suffit-il pour adopter un modèle affine ?
Non. Regarde toujours le nuage. Un nuage légèrement courbé peut donner $r = 0{,}98$ alors qu'une autre courbe convient bien mieux.
:::`
      },
      {
        title: '7. Quand le nuage est courbé : changer de variable',
        content: r`On cherche une transformation qui redresse le nuage, puis on utilise la droite des moindres carrés sur les données transformées.

| Modèle | On pose | Relation affine |
| --- | --- | --- |
| $y = ke^{\alpha x}$ | $z = \ln y$ | $z = \alpha x + \ln k$ |
| $y = kx^\alpha$ | $z = \ln y$, $t = \ln x$ | $z = \alpha t + \ln k$ |

:::methode
1. On calcule les données transformées.
2. On vérifie que le nouveau nuage est presque droit, avec un $|r|$ proche de $1$.
3. On calcule la droite.
4. On **revient** à $x$ et $y$ avec l'exponentielle.
:::

:::definition Relation d'allométrie
En biologie, une loi puissance $y = kx^\alpha$ entre deux grandeurs mesurées sur des animaux de tailles différentes s'appelle une relation d'allométrie.
:::

:::exemple Métabolisme et masse
On ajuste $\ln y = 0{,}75\ln x + \ln k$, où $x$ est la masse et $y$ la dépense d'énergie au repos. Donc $y = kx^{0{,}75}$. Un animal $16$ fois plus lourd dépense $16^{0{,}75} = 8$ fois plus, et non $16$ fois plus : rapporté à la masse, il dépense deux fois moins.
:::

:::attention Revenir aux variables de départ
Si $z = \ln y = 0{,}5x + 2$, alors $y = e^{0{,}5x + 2} = e^2e^{0{,}5x}$. Ce n'est pas $e^{0{,}5x} + e^2$.
:::

:::question Pourquoi ne pas tracer directement une courbe « à l'œil » ?
L'œil juge bien si des points sont alignés, mais très mal si une courbe est une exponentielle ou une puissance. Une fois le nuage redressé, on voit tout de suite quel modèle convient.
:::`
      },
      {
        title: '8. Programmer ces calculs en Python',
        content: r`Beaucoup de calculs demandent une liste **triée**. Le tri par insertion range les valeurs une par une, comme des cartes dans une main.` + py(`def tri_insertion(L):
    T = L[:]
    for i in range(1, len(T)):
        x = T[i]
        j = i
        while j > 0 and T[j - 1] > x:
            T[j] = T[j - 1]
            j = j - 1
        T[j] = x
    return T

def mediane(L):
    T = tri_insertion(L)
    n = len(T)
    if n % 2 == 1:
        return T[n // 2]
    return (T[n // 2 - 1] + T[n // 2]) / 2`) + r`L'écriture « L[:] » fait une copie : la liste de départ n'est pas modifiée. Les indices commencent à $0$, donc la valeur centrale de $5$ valeurs a pour indice $2$.

:::exemple Suivre le tri à la main
$[5, 2, 4]$ : on insère $2$ avant $5$ et on obtient $[2, 5, 4]$. On insère $4$ entre $2$ et $5$ : $[2, 4, 5]$.
:::

Si la liste est rangée à l'envers, chaque valeur doit passer devant toutes les précédentes : environ $\dfrac{n^2}{2}$ déplacements. Pour deux fois plus de données, il faut quatre fois plus de temps.

**Moyenne, covariance, droite des moindres carrés.** On traduit les formules une par une.` + py(`def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)

def covariance(X, Y):
    mx = moyenne(X)
    my = moyenne(Y)
    s = 0
    for i in range(len(X)):
        s = s + (X[i] - mx) * (Y[i] - my)
    return s / len(X)

def droite(X, Y):
    a = covariance(X, Y) / covariance(X, X)
    b = moyenne(Y) - a * moyenne(X)
    return a, b`) + r`La variance est la covariance de $x$ avec lui-même : une seule fonction suffit.

**Chercher vite dans une liste triée.** On compare la valeur cherchée avec celle du milieu, puis on ne garde que la bonne moitié. C'est la même idée que la dichotomie du chapitre VB-04.` + py(`def recherche(T, x):
    g = 0
    d = len(T) - 1
    while g <= d:
        m = (g + d) // 2
        if T[m] == x:
            return True
        if T[m] < x:
            g = m + 1
        else:
            d = m - 1
    return False`) + r`:::question Combien de comparaisons environ pour une liste triée de 1 000 valeurs ?
Une dizaine de tours, car $2^{10} = 1\,024$. En parcourant la liste du début à la fin, il en faudrait jusqu'à $1\,000$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : calculer les indicateurs d\'une série brute',
        example: r`Nombre de petits de $5$ portées : $3, 5, 6, 8, 8$. Calculer la moyenne, la médiane, la variance et l'écart-type.`,
        steps: [
          r`**Position.** $\overline x = \frac{3 + 5 + 6 + 8 + 8}{5} = 6$. La série est rangée et compte $5$ valeurs : la médiane est la $3$e, soit $6$.`,
          r`**Moyenne des carrés.** $\frac{9 + 25 + 36 + 64 + 64}{5} = \frac{198}{5} = 39{,}6$.`,
          r`**Variance et écart-type.** $s_x^2 = 39{,}6 - 36 = 3{,}6$ et $s_x = \sqrt{3{,}6} \approx 1{,}9$ petit.`,
          r`**Contrôle.** L'écart-type est positif et plus petit que l'étendue, qui vaut $5$.`
        ]
      },
      {
        title: 'Méthode : trouver un quartile ou un décile par interpolation',
        example: r`Pour les $40$ chats, les fréquences cumulées valent $0{,}20$ en $24$, $0{,}60$ en $28$, $0{,}85$ en $32$ et $1$ en $36$. Calculer le 9e décile $D_9$.`,
        steps: [
          r`**Trouver la classe.** $0{,}90$ est entre $0{,}85$ et $1$ : c'est la classe $[32 ; 36[$.`,
          r`**Écrire la proportion.** $\dfrac{D_9 - 32}{36 - 32} = \dfrac{0{,}90 - 0{,}85}{1 - 0{,}85} = \dfrac{1}{3}$.`,
          r`**Conclure.** $D_9 = 32 + \dfrac{4}{3} \approx 33{,}3$ cm : environ $90\,\%$ des chats ont une queue plus courte.`
        ]
      },
      {
        title: 'Méthode : déterminer la droite des moindres carrés',
        example: r`Pour $x = 1, 2, 3, 4, 5$, on observe $y = 3, 5, 6, 8, 8$. Calculer $r$ et la droite de régression de $y$ en $x$, puis prévoir $y$ pour $x = 6$.`,
        steps: [
          r`**Moyennes.** $\overline x = 3$ et $\overline y = 6$.`,
          r`**Variances.** $s_x^2 = \frac{1 + 4 + 9 + 16 + 25}{5} - 9 = 2$ et $s_y^2 = 39{,}6 - 36 = 3{,}6$.`,
          r`**Covariance et corrélation.** $\frac{3 + 10 + 18 + 32 + 40}{5} = 20{,}6$, donc $s_{xy} = 20{,}6 - 18 = 2{,}6$ et $r = \frac{2{,}6}{\sqrt{2 \times 3{,}6}} \approx 0{,}97$.`,
          r`**Droite.** $a = \frac{2{,}6}{2} = 1{,}3$ et $b = 6 - 1{,}3 \times 3 = 2{,}1$ : $y = 1{,}3x + 2{,}1$.`,
          r`**Prévoir avec prudence.** Pour $x = 6$, on obtient $9{,}9$. C'est une extrapolation, juste au-delà des données.`
        ]
      },
      {
        title: 'Méthode : réaliser un ajustement exponentiel',
        example: r`On mesure le nombre $N$ de bactéries d'une culture toutes les heures. La régression de $z = \ln N$ en $t$ (en heures) donne $z = 0{,}69t + 4{,}6$. Trouver un modèle pour $N$ et le temps de doublement.`,
        steps: [
          r`**Revenir à $N$.** $N = e^z = e^{4{,}6}e^{0{,}69t} \approx 99{,}5\,e^{0{,}69t}$.`,
          r`**Temps de doublement.** $e^{0{,}69T} = 2$ donne $T = \frac{\ln 2}{0{,}69} \approx 1$ h.`,
          r`**Interpréter.** Il y a environ $100$ bactéries au départ, et leur nombre double chaque heure. Le modèle cesse d'être valable quand la nourriture manque.`
        ]
      }
    ],
    traps: [
      r`Pour la médiane, range d'abord les valeurs dans l'ordre.`,
      r`Dans le polygone, on place la fréquence cumulée à la **borne supérieure** de la classe, pas au centre.`,
      r`La variance se calcule avec $\dfrac{1}{n}$. Certains outils affichent aussi une version avec $\dfrac{1}{n-1}$ : vérifie laquelle tu lis.`,
      r`$r$ proche de $0$ signifie l'absence de lien **affine**, pas l'absence de lien.`,
      r`On n'inverse pas l'équation de la droite de $y$ en $x$ pour prévoir $x$ à partir de $y$.`,
      r`Une corrélation forte ne prouve pas une cause, et une extrapolation est peu fiable.`,
      r`Après un ajustement sur $\ln y$, n'oublie pas de revenir à $y$ avec l'exponentielle.`
    ],
    recap: [
      r`Moyenne : sensible aux valeurs extrêmes. Médiane : non.`,
      r`Données en classes : centres pour la moyenne, polygone et interpolation pour les quartiles.`,
      r`Variance : moyenne des carrés moins carré de la moyenne.`,
      r`Covariance : moyenne des produits moins produit des moyennes.`,
      r`$r = \dfrac{s_{xy}}{s_xs_y}$, entre $-1$ et $1$.`,
      r`Droite : $a = \dfrac{s_{xy}}{s_x^2}$, et elle passe par $G$.`,
      r`Exponentielle : $\ln y$ en fonction de $x$. Puissance : $\ln y$ en fonction de $\ln x$.`,
      r`Regarde toujours le nuage avant de conclure.`
    ],
    flashcards: [
      { q: r`Formule de König-Huygens pour une série ?`, a: r`$s_x^2 = \overline{x^2} - \overline x^2$ : moyenne des carrés moins carré de la moyenne.` },
      { q: r`Comment trouver la médiane de données en classes ?`, a: r`C'est l'abscisse du point d'ordonnée $0{,}5$ sur le polygone des fréquences cumulées, par interpolation dans la bonne classe.` },
      { q: r`Qu'est-ce que le premier décile $D_1$ d'une série brute ?`, a: r`La plus petite valeur de la série telle qu'au moins $10\,\%$ des valeurs lui soient inférieures ou égales.` },
      { q: r`Effet de $y = ax + b$ sur la moyenne et l'écart-type ?`, a: r`$\overline y = a\overline x + b$ et $s_y = |a|\,s_x$.` },
      { q: r`Covariance d'une série de couples ?`, a: r`Moyenne des produits moins produit des moyennes : $s_{xy} = \overline{xy} - \overline x\,\overline y$.` },
      { q: r`Pente de la droite de régression de $y$ en $x$ ?`, a: r`$a = \dfrac{s_{xy}}{s_x^2}$.` },
      { q: r`Par quel point passe toujours la droite des moindres carrés ?`, a: r`Le point moyen $G(\overline x, \overline y)$.` },
      { q: r`Entre quelles valeurs est $r$, et quand vaut-il $1$ ou $-1$ ?`, a: r`$-1 \le r \le 1$, avec $|r| = 1$ si et seulement si les points sont alignés.` },
      { q: r`Changement de variable pour un modèle $y = kx^\alpha$ ?`, a: r`$\ln y = \ln k + \alpha\ln x$ : relation affine entre $\ln x$ et $\ln y$.` }
    ]
  };
})();
