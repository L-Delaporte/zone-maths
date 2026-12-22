/**
 * Cours veto-07 : fonctions de deux variables. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-07'] = {
    title: 'VB-07 : Fonctions de deux variables réelles',
    domain: 'Analyse',
    intro: r`La ration d'une vache dépend de son poids **et** de sa production de lait. Un indice corporel dépend de la masse **et** de la taille. Beaucoup de grandeurs dépendent de deux variables à la fois.

**La question du chapitre :** comment mesurer l'effet de chaque variable, et où la grandeur est-elle maximale ou minimale ?

Selon le programme, une épreuve de mathématiques ne repose pas sur ce chapitre. Il sert de boîte à outils, notamment en physique et pour la droite des moindres carrés.`,
    prerequis: [{ id: 'veto-04', pour: 'dériver une fonction d\'une variable et chercher un extremum' }],
    objectives: [
      'Représenter une fonction de deux variables par ses lignes de niveau.',
      'Calculer des dérivées partielles d\'ordre 1 et 2, et un gradient.',
      'Estimer l\'effet d\'une petite variation des variables.',
      r`Dériver une grandeur $t \mapsto f(x(t), y(t))$.`,
      'Trouver les points critiques et reconnaître un minimum, un maximum ou un point col.',
      'Retrouver la droite des moindres carrés en cherchant un point critique.'
    ],
    keyPoints: [
      {
        title: '1. Se représenter une fonction de deux variables',
        content: r`Une fonction de deux variables associe un nombre $f(x, y)$ à chaque point $(x, y)$ d'une partie $U$ de $\mathbb{R}^2$. Son graphe est la **surface** d'équation $z = f(x, y)$.

On travaille sur des ensembles **ouverts**, c'est-à-dire sans bord : tout le plan $\mathbb{R}^2$, un disque sans son cercle, ou $]0 ; +\infty[^2$. Autour de chaque point, on peut bouger un peu dans toutes les directions.

:::definition Ligne de niveau
La ligne de niveau $k$ est l'ensemble des points $(x, y)$ de $U$ tels que $f(x, y) = k$.
:::

:::idee
C'est une carte de randonnée. Le long d'une courbe d'altitude $1\,200$ m, on ne monte ni ne descend. Là où les courbes sont serrées, la pente est forte.
:::

:::exemple
$f(x, y) = x^2 + 2y^2$. La ligne de niveau $4$ a pour équation $x^2 + 2y^2 = 4$ : c'est une ellipse. La ligne de niveau $0$ se réduit au point $(0, 0)$, et la ligne de niveau $-1$ est vide.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 256" width="380" height="256" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois lignes de niveau de la fonction x carré plus 2 y carré : des ellipses emboîtées, de niveaux 1, 4 et 9, autour du minimum en l'origine. En un point de la ligne de niveau 4, le gradient est une flèche perpendiculaire à la ligne, dirigée vers les niveaux plus élevés." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v07-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker><marker id="v07-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><line x1="20" y1="127" x2="360" y2="127" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v07-g)"/><line x1="190" y1="242" x2="190" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v07-g)"/><ellipse cx="190" cy="127" rx="50" ry="35.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><ellipse cx="190" cy="127" rx="100" ry="70.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><ellipse cx="190" cy="127" rx="150" ry="106.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="260.7" y1="77" x2="297.5" y2="25" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" marker-end="url(#v07-r)"/><circle cx="260.7" cy="77" r="4.2" fill="var(--fig-rouge, #dc2626)"/><circle cx="190" cy="127" r="4.2" fill="var(--fig-vert, #047857)"/><text x="310.7" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">gradient</text><text x="169" y="120.5" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">1</text><text x="101" y="120.5" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">4</text><text x="51" y="120.5" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">9</text><text x="190" y="148" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">min</text></svg>

**Continuité.** $f$ est continue en $(a, b)$ si $f(x, y)$ se rapproche de $f(a, b)$ quand $(x, y)$ se rapproche de $(a, b)$. Les fonctions obtenues par sommes, produits, quotients et composées de fonctions usuelles sont continues là où elles sont définies. On ne te demandera pas de le démontrer.

:::question Quelles sont les lignes de niveau de f(x, y) = xy pour un niveau k > 0 ?
$xy = k$ équivaut à $y = \dfrac{k}{x}$ : ce sont des hyperboles.
:::`
      },
      {
        title: '2. Faire varier une seule variable : les dérivées partielles',
        content: r`:::definition Dérivée partielle
La dérivée partielle de $f$ par rapport à $x$ en $(a, b)$ est la dérivée en $a$ de la fonction d'**une** variable $x \mapsto f(x, b)$. On la note
$$\frac{\partial f}{\partial x}(a, b) \quad \text{ou} \quad \partial_1 f(a, b)$$
De même, $\dfrac{\partial f}{\partial y}(a, b) = \partial_2 f(a, b)$ est la dérivée en $b$ de $y \mapsto f(a, y)$.
:::

:::methode
Pour dériver par rapport à $x$, on traite $y$ comme une constante, comme si c'était le nombre $3$.
:::

:::exemple
$f(x, y) = x^2y + 5y$ :
• par rapport à $x$, $\partial_1 f(x, y) = 2xy$ (le terme $5y$ est constant) ;
• par rapport à $y$, $\partial_2 f(x, y) = x^2 + 5$.
:::

Dans un modèle, une dérivée partielle est une **sensibilité** : elle dit combien $f$ change quand une seule variable augmente d'une petite unité.

:::exemple Masse et taille
L'indice $I(m, t) = \dfrac{m}{t^2}$ a pour dérivées partielles $\dfrac{1}{t^2} > 0$ et $-\dfrac{2m}{t^3} < 0$. L'indice augmente avec la masse, diminue avec la taille.
:::

:::definition Classe C¹
$f$ est de classe $C^1$ sur $U$ si ses deux dérivées partielles existent et sont continues sur $U$. Au concours, c'est toujours donné.
:::

:::question Que vaut la dérivée partielle de sin(xy) par rapport à y ?
$x\cos(xy)$ : $x$ est une constante multiplicative à l'intérieur du sinus.
:::`
      },
      {
        title: '3. Le gradient : dans quelle direction monte-t-on le plus vite ?',
        content: r`:::definition Gradient
Le gradient de $f$ en $(a, b)$ est le vecteur $\nabla f(a, b) = \left(\partial_1 f(a, b),\ \partial_2 f(a, b)\right)$.
:::

:::theoreme Petite variation
Si $f$ est de classe $C^1$, alors pour $h$ et $k$ petits :
$$f(a+h, b+k) \approx f(a, b) + h\,\partial_1 f(a, b) + k\,\partial_2 f(a, b)$$
L'erreur est négligeable devant la distance $\sqrt{h^2 + k^2}$.
:::

Chaque variable apporte sa contribution : son petit déplacement multiplié par sa sensibilité.

:::exemple
$f(x, y) = x^2y$ en $(3, 2)$ : $f = 18$, $\partial_1 f = 12$, $\partial_2 f = 9$. Donc $f(3{,}01 ; 1{,}98) \approx 18 + 0{,}01 \times 12 - 0{,}02 \times 9 = 17{,}94$. La valeur exacte est $17{,}938998$.
:::

:::propriete Interprétation graphique
En un point où il n'est pas nul, le gradient est **orthogonal à la ligne de niveau**. Il indique la direction de plus forte croissance.
:::

:::exemple Lire la figure de la partie 1
Pour $f(x, y) = x^2 + 2y^2$, $\nabla f(x, y) = (2x, 4y)$. Au point $(\sqrt 2, 1)$ de la ligne de niveau $4$, il vaut $(2\sqrt 2, 4)$ : il pointe vers les niveaux plus élevés.
:::

:::question Que peut-on dire au sommet d'une colline ?
On ne monte plus dans aucune direction : le gradient y est nul. C'est l'idée de la partie 6.
:::`
      },
      {
        title: '4. Quand les deux variables dépendent du temps',
        content: r`Le rayon $x(t)$ et la hauteur $y(t)$ d'une cellule changent tous les deux. À quelle vitesse change son volume ?

:::theoreme Dérivée le long d'une trajectoire
Soit $f$ de classe $C^1$ sur $U$, et $x$, $y$ dérivables sur un intervalle $I$, avec $(x(t), y(t)) \in U$. Alors $g : t \mapsto f(x(t), y(t))$ est dérivable et
$$g'(t) = x'(t)\,\partial_1 f(x(t), y(t)) + y'(t)\,\partial_2 f(x(t), y(t))$$
:::

:::idee
Entre $t$ et $t + s$, $x$ varie d'environ $x'(t)s$ et $y$ d'environ $y'(t)s$. On reporte dans la formule de petite variation, puis on divise par $s$.
:::

:::exemple Vérification directe
$f(x, y) = xy$, $x(t) = t^2$, $y(t) = e^t$. La formule donne $g'(t) = 2t \times e^t + e^t \times t^2$. C'est bien la dérivée du produit $t^2e^t$.
:::

:::demonstration Pourquoi le gradient est orthogonal aux lignes de niveau
1. On suit une trajectoire qui reste sur une ligne de niveau : $g(t) = f(x(t), y(t))$ est constante.
2. Donc $g'(t) = 0$, c'est-à-dire $x'(t)\,\partial_1 f + y'(t)\,\partial_2 f = 0$.
3. C'est le produit scalaire de la vitesse $(x'(t), y'(t))$ et du gradient : ils sont orthogonaux.
:::

:::attention
Les dérivées partielles se calculent au point $(x(t), y(t))$, et il y a **deux** termes. En oublier un est l'erreur la plus fréquente.
:::`
      },
      {
        title: '5. Dériver deux fois',
        content: r`Les dérivées partielles sont elles-mêmes des fonctions de deux variables. On peut les dériver à leur tour : on obtient quatre dérivées d'ordre 2.

| Notation | Calcul |
| --- | --- |
| $\dfrac{\partial^2 f}{\partial x^2}$ | deux fois par rapport à $x$ |
| $\dfrac{\partial^2 f}{\partial y^2}$ | deux fois par rapport à $y$ |
| $\dfrac{\partial^2 f}{\partial y\,\partial x}$ | par rapport à $x$, puis à $y$ |
| $\dfrac{\partial^2 f}{\partial x\,\partial y}$ | par rapport à $y$, puis à $x$ |

:::theoreme de Schwarz (admis)
Si $f$ est de classe $C^2$ (dérivées d'ordre 2 continues), l'ordre de dérivation ne compte pas :
$$\frac{\partial^2 f}{\partial x\,\partial y} = \frac{\partial^2 f}{\partial y\,\partial x}$$
:::

:::exemple
$f(x, y) = x^3y^2$ : $\partial_1 f = 3x^2y^2$, puis par rapport à $y$ : $6x^2y$. Dans l'autre ordre : $\partial_2 f = 2x^3y$, puis par rapport à $x$ : $6x^2y$.
:::

:::remarque
C'est un très bon contrôle de calcul : si tes deux dérivées croisées diffèrent, il y a une erreur dans une dérivée partielle.
:::`
      },
      {
        title: '6. Chercher un maximum ou un minimum',
        content: r`:::theoreme Condition nécessaire
Soit $f$ de classe $C^1$ sur un ouvert $U$. Si $f$ a un extremum local en $(a, b) \in U$, alors $\nabla f(a, b) = (0, 0)$. On dit que $(a, b)$ est un **point critique**.
:::

:::demonstration
La fonction d'une variable $x \mapsto f(x, b)$ a un extremum local en $a$, à l'intérieur d'un intervalle : sa dérivée $\partial_1 f(a, b)$ est nulle. De même avec $y \mapsto f(a, y)$.
:::

:::contre-exemple La réciproque est fausse : le point col
$f(x, y) = x^2 - y^2$ a pour point critique $(0, 0)$. Mais $f(h, 0) = h^2 > 0$ et $f(0, k) = -k^2 < 0$. On monte dans une direction, on descend dans l'autre, comme sur une selle de cheval : pas d'extremum.
:::

**Conclure en un point critique.** On étudie le signe de $D(h, k) = f(a+h, b+k) - f(a, b)$ :

| Signe de $D(h, k)$ | Conclusion |
| --- | --- |
| $D \ge 0$ pour $h$, $k$ petits | minimum local |
| $D \le 0$ pour $h$, $k$ petits | maximum local |
| signe variable, aussi près qu'on veut | pas d'extremum |
| $D$ de signe constant sur tout $U$ | extremum global |

:::exemple
$f(x, y) = x^2 + xy + y^2$ : le gradient $(2x + y,\ x + 2y)$ ne s'annule qu'en $(0, 0)$. Et $x^2 + xy + y^2 = \left(x + \dfrac{y}{2}\right)^2 + \dfrac{3y^2}{4} \ge 0$ : c'est un minimum global.
:::

:::remarque Hors programme
Il existe un critère avec les dérivées d'ordre 2. Il n'est pas au programme : reviens toujours au signe de $D(h, k)$.
:::

:::question Pourquoi exiger un ouvert ?
Sur un ensemble qui contient son bord, un extremum peut se trouver au bord avec un gradient non nul. Par exemple, $f(x, y) = x$ sur le disque $x^2 + y^2 \le 1$ est maximale en $(1, 0)$, où son gradient est $(1, 0)$.
:::`
      },
      {
        title: '7. Une application : la droite des moindres carrés',
        content: r`On a mesuré $n$ couples $(x_i, y_i)$, et les $x_i$ ne sont pas tous égaux. On cherche la droite $y = ax + b$ la plus proche des points. On mesure l'écart total par
$$f(a, b) = \sum_{i=1}^{n}(y_i - ax_i - b)^2$$
Les **inconnues** sont ici $a$ et $b$. On cherche le minimum de cette fonction de deux variables.

:::theoreme
On note $\overline x$ et $\overline y$ les moyennes. Le seul point critique de $f$ est donné par
$$a = \frac{\frac{1}{n}\sum_{i=1}^{n}(x_i - \overline x)(y_i - \overline y)}{\frac{1}{n}\sum_{i=1}^{n}(x_i - \overline x)^2} \qquad b = \overline y - a\overline x$$
:::

:::demonstration
1. $\partial_2 f(a, b) = -2\sum_{i=1}^{n}(y_i - ax_i - b) = 0$ donne $\overline y = a\overline x + b$.
2. $\partial_1 f(a, b) = -2\sum_{i=1}^{n} x_i(y_i - ax_i - b) = 0$. Comme la somme de l'étape 1 est nulle, on peut remplacer $x_i$ par $x_i - \overline x$.
3. Avec $b = \overline y - a\overline x$ : $\sum_{i=1}^{n}(x_i - \overline x)\left[(y_i - \overline y) - a(x_i - \overline x)\right] = 0$.
4. On isole $a$ : c'est la covariance divisée par la variance des $x_i$.
:::

:::exemple Trois points
$(0, 1)$, $(1, 2)$, $(2, 6)$ : $\overline x = 1$ et $\overline y = 3$. Les produits d'écarts sont $2$, $0$, $3$, de somme $5$. Les carrés des écarts en $x$ sont $1$, $0$, $1$, de somme $2$. Donc $a = 2{,}5$ et $b = 0{,}5$.
:::

:::remarque
Que ce point critique soit bien un minimum se voit avec une projection orthogonale : c'est fait au chapitre VB-10. L'usage statistique de la droite est au chapitre VB-13.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : calculer un gradient et le contrôler',
        example: r`Calculer le gradient de $f(x, y) = x^2y + e^{xy}$, puis vérifier le théorème de Schwarz.`,
        steps: [
          r`**Par rapport à $x$, $y$ fixé.** $\partial_1 f(x, y) = 2xy + ye^{xy}$.`,
          r`**Par rapport à $y$, $x$ fixé.** $\partial_2 f(x, y) = x^2 + xe^{xy}$, d'où $\nabla f(x, y) = (2xy + ye^{xy},\ x^2 + xe^{xy})$.`,
          r`**Contrôler par les dérivées croisées.** En dérivant $\partial_1 f$ par rapport à $y$, puis $\partial_2 f$ par rapport à $x$, on trouve deux fois $2x + e^{xy} + xye^{xy}$.`
        ]
      },
      {
        title: 'Méthode : dériver une grandeur dont les variables dépendent du temps',
        example: r`Une cellule cylindrique a pour volume $V(r, h) = \pi r^2h$, avec $r(t) = 2 + t$ et $h(t) = 8 - t$ (en µm, $t$ en heures). Calculer la vitesse de variation du volume à $t = 1$.`,
        steps: [
          r`**Dérivées partielles.** $\partial_1 V(r, h) = 2\pi rh$ et $\partial_2 V(r, h) = \pi r^2$.`,
          r`**Valeurs à l'instant voulu.** $r(1) = 3$, $h(1) = 7$, $r'(1) = 1$, $h'(1) = -1$. Donc $\partial_1 V(3, 7) = 42\pi$ et $\partial_2 V(3, 7) = 9\pi$.`,
          r`**Formule.** La vitesse vaut $1 \times 42\pi + (-1) \times 9\pi = 33\pi$ µm³ par heure.`,
          r`**Interpréter.** Elle est positive : l'élargissement l'emporte sur le raccourcissement.`
        ]
      },
      {
        title: 'Méthode : chercher les extremums d\'une fonction',
        example: r`Étudier les extremums de $f(x, y) = x^3 - 3x + y^2$ sur $\mathbb{R}^2$.`,
        steps: [
          r`**Points critiques.** $\nabla f(x, y) = (3x^2 - 3,\ 2y) = (0, 0)$ équivaut à $x = \pm 1$ et $y = 0$ : les points $(1, 0)$ et $(-1, 0)$.`,
          r`**Point $(1, 0)$.** $f(1 + h, k) - f(1, 0) = h^2(3 + h) + k^2 \ge 0$ dès que $h \ge -3$ : minimum local, égal à $-2$.`,
          r`**Global ou non ?** $f(x, 0) \to -\infty$ quand $x \to -\infty$ : ce minimum n'est pas global.`,
          r`**Point $(-1, 0)$.** $f(-1 + h, k) - f(-1, 0) = h^2(h - 3) + k^2$. Avec $k = 0$ et $h$ petit non nul, c'est négatif ; avec $h = 0$ et $k \neq 0$, positif. C'est un point col.`
        ]
      },
      {
        title: 'Méthode : estimer l\'effet d\'une erreur de mesure',
        example: r`L'indice $I(m, t) = \dfrac{m}{t^2}$ ($m$ en kg, $t$ en m) vaut environ $22{,}9$ pour $m = 70$ et $t = 1{,}75$. Estimer l'effet d'une erreur de $0{,}01$ m sur $t$.`,
        steps: [
          r`**Dérivée partielle.** $\partial_2 I(m, t) = -\dfrac{2m}{t^3}$, donc $\partial_2 I(70 ; 1{,}75) = -\dfrac{140}{1{,}75^3} \approx -26{,}1$.`,
          r`**Petite variation.** $I(m, t + k) \approx I(m, t) + k\,\partial_2 I(m, t)$.`,
          r`**Interpréter.** Avec $k = 0{,}01$, l'indice baisse d'environ $0{,}26$. Une petite erreur sur la taille compte, car $t$ intervient au carré.`
        ]
      }
    ],
    traps: [
      r`Pour dériver par rapport à $x$, $y$ est une constante : la dérivée de $x^2y$ est $2xy$, pas $2xy + x^2$.`,
      r`Dans la dérivée de $f(x(t), y(t))$, il y a deux termes, et les dérivées partielles se calculent au point $(x(t), y(t))$.`,
      r`Un point critique n'est pas forcément un extremum : pense au point col.`,
      r`Étudier $f$ le long des axes ne prouve pas un extremum : il faut tous les $(h, k)$ petits. Pour $f(x, y) = x^2 + y^2 + 3xy$, les deux axes suggèrent un minimum, mais $f(h, -h) = -h^2 < 0$.`,
      r`Sur un bord, un extremum peut avoir un gradient non nul.`,
      r`Le gradient est un **vecteur** (deux coordonnées), pas la somme des dérivées partielles.`
    ],
    recap: [
      r`Ligne de niveau : les points où $f$ garde la même valeur.`,
      r`Dérivée partielle : une variable bouge, l'autre est constante.`,
      r`Petite variation : $h\,\partial_1 f + k\,\partial_2 f$.`,
      r`Gradient : orthogonal aux lignes de niveau, vers la plus forte croissance.`,
      r`Trajectoire : $g' = x'\,\partial_1 f + y'\,\partial_2 f$.`,
      r`Extremum sur un ouvert : gradient nul, puis signe de $f(a+h, b+k) - f(a, b)$.`,
      r`Moindres carrés : $a = \dfrac{\text{covariance}}{\text{variance de } x}$, et la droite passe par le point moyen.`
    ],
    flashcards: [
      { q: r`Qu'est-ce que la ligne de niveau $k$ de $f$ ?`, a: r`L'ensemble des points $(x, y)$ tels que $f(x, y) = k$.` },
      { q: r`Qu'est-ce qu'un point critique de $f$ ?`, a: r`Un point où $\nabla f = (0, 0)$.` },
      { q: r`Dérivée de $g(t) = f(x(t), y(t))$ ?`, a: r`$g'(t) = x'(t)\,\partial_1 f(x(t), y(t)) + y'(t)\,\partial_2 f(x(t), y(t))$.` },
      { q: r`Que dit le théorème de Schwarz ?`, a: r`Si $f$ est de classe $C^2$, les deux dérivées croisées sont égales.` },
      { q: r`Gradient de $f(x, y) = x^2 + 3xy$ ?`, a: r`$\nabla f(x, y) = (2x + 3y,\ 3x)$.` },
      { q: r`Nature du point $(0, 0)$ pour $f(x, y) = x^2 - y^2$ ?`, a: r`Point col : pas d'extremum.` },
      { q: r`Quelle direction indique le gradient ?`, a: r`Celle de plus forte croissance, orthogonale aux lignes de niveau.` },
      { q: r`Estimation de $f(a+h, b+k)$ pour $h$, $k$ petits ?`, a: r`$f(a, b) + h\,\partial_1 f(a, b) + k\,\partial_2 f(a, b)$.` }
    ]
  };
})();
