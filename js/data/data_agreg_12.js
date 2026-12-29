/**
 * Agrégation, chapitre 12 : espaces métriques (compacité, connexité, complétude).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-12';

  const COURSE = {
    title: 'AG-12 : Espaces métriques, compacité, connexité et complétude',
    domain: 'Analyse',
    scope: 'both',
    intro: r`Pourquoi une fonction continue sur $[0 ; 1]$ atteint-elle toujours un maximum, et pas une fonction continue sur $]0 ; 1[$ ? Pourquoi ne peut-on pas passer de $-1$ à $1$ sans passer par $0$ ? Pourquoi une suite dont les termes se rapprochent les uns des autres a-t-elle une limite dans $\mathbb{R}$, et pas toujours dans $\mathbb{Q}$ ?

**La question du chapitre :** quelle propriété de l'espace permet chacune de ces conclusions ? Il y en a trois : **compact**, **connexe**, **complet**. Tout l'art est de savoir laquelle invoquer.`,
    prerequis: [
      { id: 'L3-MET', pour: r`espaces métriques, ouverts, continuité` },
      { id: 'L3-CMP', pour: r`compacité, connexité` },
      { id: 'L3-BAN', pour: r`espaces complets, point fixe` },
      { id: 'agreg-10', pour: r`valeurs d'adhérence d'une suite` }
    ],
    objectives: [
      r`Manier les notions de base (ouverts, adhérence, continuité) avec les suites et avec les images réciproques.`,
      r`Utiliser la compacité pour obtenir une existence, une convergence ou une uniformité.`,
      r`Utiliser la connexité pour passer du local au global et pour distinguer deux espaces.`,
      r`Démontrer et appliquer le théorème du point fixe, avec une estimation de l'erreur.`,
      r`Prolonger une application uniformément continue définie sur une partie dense.`
    ],
    keyPoints: [
      {
        title: r`1. Topologie d'un espace métrique`,
        content: r`Soit $(X, d)$ un espace métrique.

:::definition
Une partie $U$ est **ouverte** si tout point de $U$ est le centre d'une boule de rayon strictement positif contenue dans $U$. Une partie est **fermée** si son complémentaire est ouvert.
:::

:::propriete Avec les suites
• **Adhérence** : $x \in \overline{A}$ si et seulement si $x$ est limite d'une suite de points de $A$. Pour $A \neq \varnothing$, cela équivaut à $d(x, A) = 0$.
• **Fermés** : $A$ est fermée si et seulement si la limite de toute suite convergente de points de $A$ appartient à $A$.
• **Valeurs d'adhérence** : celles de $(u_n)$ forment l'ensemble $\bigcap_{n} \overline{\{u_k : k \geq n\}}$, qui est fermé.
:::

:::contre-exemple Boule ouverte et boule fermée
L'adhérence d'une boule ouverte peut différer de la boule fermée. Pour la distance discrète sur un ensemble à au moins deux points, $B(x, 1) = \{x\}$ est fermée, et la boule fermée de rayon $1$ est l'espace entier.
:::

:::definition Deux constructions
• **Topologie induite** : les ouverts de $A \subset X$ sont les ensembles $U \cap A$ avec $U$ ouvert de $X$.
• **Produit fini** : sur $X_1 \times \cdots \times X_m$, on prend par exemple la distance $\max_i d_i(x_i, y_i)$. Une suite converge si et seulement si chacune de ses composantes converge.
:::

:::exemple
$[0 ; 1[$ est ouvert dans $[0 ; +\infty[$, mais pas dans $\mathbb{R}$. « Ouvert » n'a de sens que si l'on dit **dans quel espace**.
:::`
      },
      {
        title: r`2. Continuité, homéomorphismes, continuité uniforme`,
        content: r`:::theoreme Caractérisations de la continuité
Pour $f : X \to Y$, sont équivalents :
• $f$ est continue ;
• l'image réciproque de tout ouvert est ouverte ;
• l'image réciproque de tout fermé est fermée ;
• pour toute suite $x_n \to x$, on a $f(x_n) \to f(x)$.
:::

:::corollaire Densité
Deux applications continues qui coïncident sur une partie **dense** sont égales.
:::

:::definition Homéomorphisme
C'est une bijection continue dont la réciproque est **aussi** continue.
:::

:::contre-exemple La seconde condition n'est pas automatique
$t \mapsto e^{it}$ est une bijection continue de $[0 ; 2\pi[$ sur le cercle unité. Sa réciproque est discontinue en $1$ : deux points voisins du cercle, de part et d'autre de $1$, ont pour antécédents des réels proches de $0$ et de $2\pi$.
:::

:::definition Continuité uniforme
Pour tout $\varepsilon > 0$, il existe un $\delta > 0$, **le même pour tous les points**, tel que $d(x, y) < \delta$ entraîne $d(f(x), f(y)) < \varepsilon$.
:::

On a les implications : lipschitzienne, donc uniformément continue, donc continue. Les réciproques sont fausses.

:::contre-exemple
• $x \mapsto \sqrt{x}$ est uniformément continue sur $\mathbb{R}_+$, car $|\sqrt x - \sqrt y| \leq \sqrt{|x-y|}$, mais elle n'est pas lipschitzienne au voisinage de $0$.
• $x \mapsto x^2$ est continue sur $\mathbb{R}$ sans l'être uniformément.
:::

:::methode Prouver qu'une fonction n'est pas uniformément continue
On cherche deux suites telles que $d(x_n, y_n) \to 0$ sans que $d(f(x_n), f(y_n))$ tende vers $0$. Pour $x^2$ : $x_n = n$ et $y_n = n + \frac 1n$ donnent $y_n^2 - x_n^2 \to 2$.
:::`
      },
      {
        title: r`3. Compacité au sens des suites`,
        content: r`:::definition
Un espace métrique $X$ est **compact** si toute suite de points de $X$ admet une sous-suite qui converge **dans $X$**.
:::

:::propriete
• Une partie compacte est fermée et bornée.
• Une partie fermée d'un compact est compacte.
• Un produit fini de compacts est compact.
• Dans un compact, une suite converge si et seulement si elle a une **unique** valeur d'adhérence.
:::

:::theoreme Dimension finie
Dans $\mathbb{R}^n$, $\mathbb{C}^n$, et plus généralement dans un espace normé **de dimension finie**, les compacts sont exactement les fermés bornés.
:::

:::contre-exemple
$\mathbb{N}$ muni de la distance discrète est fermé et borné dans lui-même, sans être compact : la suite $u_n = n$ n'a aucune sous-suite convergente.
:::

:::theoreme Applications continues sur un compact
Soit $K$ compact et $f : K \to Y$ continue.
• $f(K)$ est compact. Si $Y = \mathbb{R}$ et $K \neq \varnothing$, $f$ est bornée et **atteint ses bornes**.
• Si $f$ est bijective, c'est un **homéomorphisme**.
• **Heine** : $f$ est **uniformément continue**.
:::

:::demonstration du théorème de Heine
1. Si $f$ n'est pas uniformément continue, il existe $\varepsilon > 0$ et des suites telles que $d(x_n, y_n) \to 0$ et $d(f(x_n), f(y_n)) \geq \varepsilon$.
2. **Par compacité**, on extrait $x_{\varphi(n)} \to x$. Alors $y_{\varphi(n)} \to x$ aussi.
3. Par continuité en $x$, $d(f(x_{\varphi(n)}), f(y_{\varphi(n)})) \to 0$ : contradiction.
:::

:::question Une fonction continue $f : \mathbb{R} \to \mathbb{R}$ telle que $f(x) \to +\infty$ en $\pm\infty$ a-t-elle un minimum ?
Oui. Il existe $R > 0$ tel que $f(x) \geq f(0) + 1$ pour $|x| \geq R$. Sur le compact $[-R ; R]$, $f$ atteint un minimum, au plus égal à $f(0)$ : c'est le minimum sur $\mathbb{R}$. On s'est ramené à un compact.
:::`
      },
      {
        title: r`4. Compacité au sens des recouvrements`,
        scope: 'externe',
        content: r`:::theoreme Équivalences
Pour un espace métrique $X$, sont équivalents :
• toute suite de $X$ a une valeur d'adhérence (Bolzano-Weierstrass) ;
• de tout recouvrement de $X$ par des ouverts, on peut extraire un recouvrement fini (Borel-Lebesgue) ;
• toute famille de fermés d'intersection vide contient une sous-famille **finie** d'intersection vide ;
• $X$ est complet et **précompact** : pour tout $\varepsilon > 0$, $X$ est recouvert par un nombre fini de boules de rayon $\varepsilon$.
:::

:::propriete Nombre de Lebesgue
Si $(U_i)$ est un recouvrement ouvert d'un compact $X$, il existe $\rho > 0$ tel que toute boule de rayon $\rho$ soit contenue dans l'un des $U_i$.
:::

:::methode À quoi servent les recouvrements
Ils transforment une propriété **locale**, vraie au voisinage de chaque point, en propriété **globale** avec des constantes uniformes : on prend le minimum ou le maximum d'un nombre **fini** de constantes.
:::

:::exemple
Une fonction $f : K \to \mathbb{R}$ localement bornée sur un compact est bornée. Chaque point $x$ a un voisinage ouvert $U_x$ où $|f| \leq M_x$. On extrait $K = U_{x_1} \cup \cdots \cup U_{x_N}$, et $|f| \leq \max M_{x_i}$.
:::

:::propriete Séparabilité
Un compact est séparable. Pour chaque $n \geq 1$, un nombre fini de boules de rayon $\frac{1}{n}$ recouvrent $X$ : la réunion des ensembles de leurs centres est dénombrable et dense.
:::`
      },
      {
        title: r`5. Connexité`,
        content: r`:::definition
$X$ est **connexe** s'il n'est pas réunion de deux ouverts disjoints non vides. De façon équivalente :
• les seules parties à la fois ouvertes et fermées sont $\varnothing$ et $X$ ;
• toute application continue de $X$ dans $\{0, 1\}$ est constante.
:::

:::theoreme Dans $\mathbb{R}$
Les parties connexes de $\mathbb{R}$ sont les **intervalles**.
:::

:::propriete
• L'**image continue** d'un connexe est connexe.
• Une réunion de parties connexes ayant un point commun est connexe.
• Si $A$ est connexe et $A \subset B \subset \overline{A}$, alors $B$ est connexe.
• Un produit fini d'espaces connexes est connexe.
:::

:::corollaire Valeurs intermédiaires
Si $X$ est connexe et $f : X \to \mathbb{R}$ continue, alors $f(X)$ est un intervalle.
:::

:::contre-exemple L'image réciproque ne conserve rien
$\{x \in \mathbb{R} : x^2 \geq 1\}$ est l'image réciproque de l'intervalle $[1 ; +\infty[$ par une fonction continue, mais elle n'est pas connexe.
:::

:::methode Passer du local au global
Pour montrer qu'une propriété est vraie en tout point d'un connexe, on montre que l'ensemble des points où elle est vraie est **non vide, ouvert et fermé**.
:::

:::exemple
Une fonction $f$ localement constante sur un connexe $X$ est constante. L'ensemble $\{x : f(x) = f(a)\}$ contient $a$ ; il est ouvert, et son complémentaire aussi, car $f$ est constante près de chaque point.
:::

:::question $\mathbb{R}$ et $\mathbb{R}^2$ sont-ils homéomorphes ? Aucune des propriétés « compact », « complet », « connexe » ne les distingue.
Non. Si $h : \mathbb{R} \to \mathbb{R}^2$ était un homéomorphisme, il en induirait un de $\mathbb{R} \setminus \{0\}$ sur $\mathbb{R}^2 \setminus \{h(0)\}$. Le premier n'est pas connexe, le second l'est. Retirer un point fait apparaître la différence.
:::`
      },
      {
        title: r`6. Connexité par arcs`,
        content: r`:::definition
$X$ est **connexe par arcs** si deux points quelconques sont reliés par un chemin continu $\gamma : [0 ; 1] \to X$.
:::

:::theoreme
Un espace connexe par arcs est connexe. La réciproque est vraie pour les **ouverts** d'un espace vectoriel normé.
:::

:::demonstration de la réciproque pour un ouvert
1. Soit $\Omega$ un ouvert connexe, $a \in \Omega$, et $A$ l'ensemble des points que l'on peut joindre à $a$ dans $\Omega$.
2. Si $x \in \Omega$ et $B(x, r) \subset \Omega$, tout point de la boule est relié à $x$ par un segment. Donc $B(x, r)$ est contenue dans $A$ si $x \in A$, et disjointe de $A$ sinon.
3. $A$ est ouvert, fermé dans $\Omega$ et non vide : $A = \Omega$.
:::

:::contre-exemple Connexe, mais pas connexe par arcs
$A = \{(x, \sin\frac{1}{x}) : x > 0\}$ est connexe par arcs. Son adhérence $\overline{A} = A \cup (\{0\} \times [-1 ; 1])$ est donc connexe, mais elle n'est pas connexe par arcs. Un chemin issu de $(0, 0)$ et arrivant dans $A$ aurait une ordonnée qui oscille entre $-1$ et $1$, juste après le dernier instant où l'abscisse est nulle.
:::

<svg class="geo-svg-figure" viewBox="0 0 330 200" width="330" height="200" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d'équation y égale sinus de 1 sur x, pour x strictement positif : elle oscille de plus en plus vite entre moins 1 et 1 à l'approche de l'axe des ordonnées. Le segment vertical de moins 1 à 1 sur cet axe complète son adhérence." xmlns="http://www.w3.org/2000/svg"><g stroke="var(--text-muted, #64748b)" stroke-width="1"><line x1="20" y1="100" x2="322" y2="100"/><line x1="40" y1="12" x2="40" y2="190"/></g><polyline points="304.5,46.5 290.1,44.3 277.2,42.3 265.6,40.4 255.0,38.6 245.4,37.0 236.7,35.6 228.6,34.3 221.2,33.2 214.3,32.2 207.9,31.4 202.0,30.8 196.5,30.4 191.4,30.1 186.5,30.0 182.0,30.1 177.8,30.3 173.8,30.8 170.0,31.4 166.4,32.2 163.0,33.1 159.8,34.2 156.8,35.5 153.9,36.9 151.1,38.5 148.5,40.3 146.0,42.2 143.6,44.2 141.3,46.4 139.2,48.7 137.1,51.2 135.1,53.7 133.1,56.4 131.3,59.2 129.5,62.1 127.8,65.1 126.2,68.2 124.6,71.3 123.0,74.6 121.6,77.8 120.2,81.2 118.8,84.6 117.5,88.0 116.2,91.5 114.9,95.0 113.7,98.5 112.6,102.0 111.4,105.5 110.3,108.9 109.3,112.4 108.3,115.8 107.3,119.2 106.3,122.5 105.3,125.8 104.4,129.1 103.5,132.2 102.7,135.3 101.8,138.2 101.0,141.1 100.2,143.9 99.4,146.6 98.7,149.1 97.9,151.6 97.2,153.9 95.6,158.8 94.0,162.9 92.5,166.2 91.1,168.4 89.8,169.7 88.5,170.0 87.3,169.2 86.2,167.5 85.1,164.8 84.1,161.2 83.1,156.7 82.1,151.4 81.2,145.3 80.4,138.6 79.5,131.3 78.7,123.6 78.0,115.5 77.2,107.2 76.5,98.9 75.8,90.5 75.2,82.2 74.5,74.3 73.9,66.7 73.3,59.5 72.8,53.0 72.2,47.1 71.7,42.0 71.2,37.7 70.7,34.4 70.2,31.9 69.7,30.5 69.3,30.0 68.8,30.6 68.4,32.1 68.0,34.6 67.6,38.1 67.2,42.4 66.8,47.6 66.4,53.6 66.1,60.2 65.7,67.4 65.4,75.0 65.1,83.0 64.7,91.3 64.4,99.6 64.1,108.0 63.8,116.3 63.5,124.3 63.2,132.0 63.0,139.2 62.7,145.9 62.4,151.9 62.2,157.1 61.9,161.6 61.7,165.1 61.4,167.7 61.2,169.4 60.9,170.0 60.7,169.6 60.5,168.3 60.3,165.9 60.1,162.6 59.9,158.4 59.7,153.4 59.5,147.6 59.3,141.1 59.1,134.0 58.7,117.1 58.3,99.1 57.9,81.1 57.6,64.4 57.2,50.1 56.9,39.2 56.6,32.3 56.3,30.0 56.0,32.4 55.7,39.3 55.4,50.4 55.2,64.7 54.9,81.4 54.7,99.4 54.4,117.4 54.2,134.3 54.0,148.8 53.7,160.1 53.5,167.3 53.3,170.0 53.1,168.0 52.9,161.4 52.7,150.7 52.6,136.6 52.4,120.0 52.2,102.1 52.1,84.0 51.9,67.1 51.7,52.3 51.6,40.7 51.4,33.1 51.3,30.1 51.1,31.7 51.0,37.9 50.9,48.3 50.7,62.1 50.6,78.5 50.5,96.4 50.4,114.5 50.2,131.6 50.1,146.6 50.0,158.5 49.9,166.4 49.8,169.9 49.7,168.6 49.6,162.8 49.5,152.7 49.4,139.1 49.3,122.9 49.2,105.1 49.1,87.0 49.0,69.8 48.9,54.5 48.8,42.4 48.7,34.1 48.6,30.2 48.6,31.1 48.5,36.5 48.4,46.3 48.3,59.6 48.2,75.7 48.2,93.4 48.1,111.5 48.0,128.9 47.9,144.3 47.9,156.7 47.8,165.4 47.7,169.6 47.7,169.2 47.6,164.1 47.5,154.7 47.5,141.6 47.4,125.7 47.3,108.1 47.3,90.0 47.2,72.5 47.2,56.9 47.1,44.2 47.1,35.2 47.0,30.6 46.9,30.6 46.9,35.3 46.8,44.4 46.8,57.2 46.7,72.9 46.7,90.4 46.6,108.5 46.6,126.1 46.5,141.9 46.5,154.9 46.4,164.2 46.4,169.2 46.3,169.6 46.3,165.2 46.3,156.5 46.2,144.0 46.2,128.5 46.1,111.1 46.1,93.0 46.0,75.3 46.0,59.3 46.0,46.0 45.9,36.4 45.9,31.0 45.8,30.3 45.8,34.2 45.8,42.6 45.7,54.8 45.7,70.1 45.7,87.4 45.6,105.5 45.6,123.3 45.6,139.5 45.5,153.0 45.5,163.0 45.4,168.7 45.4,169.8 45.4,166.3 45.3,158.2 45.3,146.3 45.3,131.2 45.3,114.1 45.2,96.0 45.2,78.2 45.2,61.8 45.1,48.0 45.1,37.7 45.1,31.6 45.0,30.1 45.0,33.3 45.0,40.9 45.0,52.6 44.9,67.4 44.9,84.4 44.9,102.5 44.9,120.4 44.8,136.9 44.8,151.0 44.8,161.6 44.7,168.1 44.7,170.0 44.7,167.2 44.7,159.9 44.6,148.5 44.6,133.9 44.6,117.0" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4" stroke-linejoin="round"/><line x1="40" y1="30" x2="40" y2="170" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><g font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)"><text x="24" y="35">1</text><text x="14" y="175">−1</text><text x="150" y="60" fill="var(--fig-bleu, #2563eb)">A : y = sin(1/x)</text><text x="52" y="190" fill="var(--fig-rouge, #dc2626)">segment ajouté par l'adhérence</text></g></svg>`
      },
      {
        title: r`7. Composantes connexes`,
        scope: 'externe',
        content: r`:::definition
La **composante connexe** de $x$ est la plus grande partie connexe contenant $x$. Les composantes connexes forment une partition de $X$.
:::

:::propriete
• Les composantes connexes sont **fermées**.
• Elles sont **ouvertes** si elles sont en nombre fini, ou si $X$ est un ouvert d'un espace normé.
:::

:::contre-exemple Des composantes qui ne sont pas ouvertes
Celles de $\mathbb{Q}$ sont les singletons.
:::

:::theoreme Ouverts de $\mathbb{R}$
Tout ouvert de $\mathbb{R}$ est réunion disjointe, finie ou dénombrable, d'intervalles ouverts. Ce sont ses composantes connexes ; chacune contient un rationnel, d'où la dénombrabilité.
:::

:::exemple
$GL_n(\mathbb{R})$ a deux composantes connexes, séparées par le signe du déterminant (développement 4).
:::`
      },
      {
        title: r`8. Complétude`,
        content: r`:::definition
$X$ est **complet** si toute suite de Cauchy de $X$ converge dans $X$.
:::

:::propriete
• Une suite de Cauchy qui a une valeur d'adhérence converge. Tout espace compact est donc complet.
• Une partie complète d'un espace métrique est fermée ; une partie fermée d'un espace complet est complète.
:::

:::exemple Espaces complets usuels
• $\mathbb{R}$, $\mathbb{C}$, tout espace normé de dimension finie.
• L'espace des fonctions bornées d'un ensemble $S$ dans un espace normé complet $F$, avec la norme uniforme.
• Son sous-espace fermé $\mathcal{C}_b(X, F)$ des fonctions continues bornées.
:::

:::theoreme Fermés emboîtés
Dans un espace complet, une suite décroissante de fermés non vides dont le **diamètre tend vers $0$** a pour intersection un singleton.
:::

:::contre-exemple L'hypothèse sur le diamètre est nécessaire
$\bigcap_n [n ; +\infty[ = \varnothing$ dans $\mathbb{R}$, qui est complet.
:::

:::attention La complétude n'est pas une notion topologique
$\mathbb{R}$ est complet pour la distance usuelle, mais pas pour $\delta(x, y) = |\arctan x - \arctan y|$, qui définit pourtant les mêmes ouverts : la suite $u_n = n$ est de Cauchy pour $\delta$ et ne converge pas.

En revanche, une bijection uniformément continue ainsi que sa réciproque conserve la complétude.
:::`
      },
      {
        title: r`9. Théorème du point fixe`,
        content: r`:::theoreme
Soit $(X, d)$ un espace métrique **complet non vide** et $f : X \to X$ une **contraction** : il existe $k < 1$ tel que $d(f(x), f(y)) \leq k\,d(x, y)$ pour tous $x, y$.

Alors $f$ a un unique point fixe $\ell$ et, pour tout $x_0 \in X$, la suite définie par $x_{n+1} = f(x_n)$ converge vers $\ell$, avec
$$d(x_n, \ell) \leq \frac{k^n}{1-k}\,d(x_1, x_0) \qquad \text{et} \qquad d(x_n, \ell) \leq \frac{k}{1-k}\,d(x_n, x_{n-1}).$$
:::

La première estimation, **a priori**, prévoit le nombre d'itérations. La seconde, **a posteriori**, sert de test d'arrêt.

:::propriete Deux extensions
• **Itérée contractante.** Si une itérée $f^p$ est contractante, la conclusion (existence, unicité, convergence) subsiste.
• **Paramètre.** Si $f_\lambda$ est contractante de rapport $k$ indépendant de $\lambda$, et si $\lambda \mapsto f_\lambda(x)$ est continue pour tout $x$, le point fixe $\ell_\lambda$ dépend continûment de $\lambda$, car $d(\ell_\lambda, \ell_\mu) \leq \frac{1}{1-k}\,d(f_\lambda(\ell_\mu), f_\mu(\ell_\mu))$.
:::

:::exemple
$f(x) = \frac 12\cos x$ est contractante de rapport $\frac 12$ sur $\mathbb{R}$, complet. L'équation $2x = \cos x$ a donc une unique solution.
:::

:::contre-exemple « $k < 1$ » ne se remplace pas par une inégalité stricte
La condition $d(f(x), f(y)) < d(x, y)$ pour $x \neq y$ ne suffit pas : $x \mapsto \sqrt{1 + x^2}$ n'a pas de point fixe sur $\mathbb{R}$. Elle suffit si $X$ est **compact** non vide.
:::

:::attention
La stabilité $f(X) \subset X$ doit être vérifiée, et la complétude de $X$ citée.
:::`
      },
      {
        title: r`10. Prolongement des applications uniformément continues`,
        scope: 'externe',
        content: r`:::theoreme
Soit $A$ une partie **dense** d'un espace métrique $X$, $Y$ un espace métrique **complet** et $f : A \to Y$ **uniformément continue**. Il existe une unique application continue $g : X \to Y$ qui prolonge $f$, et $g$ est uniformément continue.
:::

:::demonstration
1. **Unicité.** Elle vient de la densité de $A$.
2. **Définition de $g(x)$.** Soit $x \in X$ et $(a_n)$ une suite de $A$ qui tend vers $x$. Elle est de Cauchy, donc $(f(a_n))$ l'est aussi par continuité **uniforme**, et elle converge puisque $Y$ est **complet**.
3. **Indépendance de la suite.** Si $(b_n)$ est une autre suite de $A$ tendant vers $x$, alors $d(a_n, b_n) \to 0$, donc $d(f(a_n), f(b_n)) \to 0$. La limite ne dépend que de $x$ ; on la note $g(x)$. Pour $x \in A$, la suite constante donne $g(x) = f(x)$.
4. **Continuité uniforme.** Soit $\varepsilon > 0$ et $\delta$ associé à $f$. Si $d(x, y) < \delta$, on choisit $a_n \to x$ et $b_n \to y$. Pour $n$ assez grand, $d(a_n, b_n) < \delta$, donc $d(f(a_n), f(b_n)) \leq \varepsilon$ et, à la limite, $d(g(x), g(y)) \leq \varepsilon$.
:::

:::contre-exemple La continuité seule ne suffit pas
$x \mapsto \sin\frac{1}{x}$, continue et bornée sur $]0 ; 1]$, ne se prolonge pas continûment en $0$.
:::

:::corollaire Cas linéaire
Une application linéaire continue définie sur un sous-espace dense d'un espace normé, à valeurs dans un espace de Banach, se prolonge de façon unique en une application linéaire continue de même norme.
:::

:::exemple
On construit ainsi l'intégrale des fonctions réglées à partir de celle des fonctions en escalier.
:::`
      },
      {
        title: r`11. Pour aller plus loin : théorème de Baire`,
        scope: 'externe',
        content: r`:::theoreme
Dans un espace métrique complet, une intersection dénombrable d'ouverts denses est dense. De façon équivalente, une réunion dénombrable de fermés d'intérieur vide est d'intérieur vide.
:::

:::exemple Deux usages
• Un espace complet non vide sans point isolé n'est pas dénombrable. Sinon, il serait réunion dénombrable de singletons, fermés d'intérieur vide.
• Un espace normé complet n'a pas de base algébrique dénombrable infinie. Sinon, il serait réunion dénombrable de sous-espaces de dimension finie, qui sont fermés et d'intérieur vide.
:::

:::attention
Le programme ne cite pas ce théorème : ne le proposer que si l'on sait le démontrer et en donner deux applications.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Démontrer l\'existence d\'un minimum par compacité',
        example: r`Minimum sur $\mathbb{R}^2$ de $f(x, y) = x^4 + y^4 - 4xy$. Le plan n'est pas compact : il faut d'abord se ramener à un compact.`,
        steps: [
          r`**1. Minorer $f$ loin de l'origine.** On pose $N = x^2 + y^2$. Alors $x^4 + y^4 \geq \frac{N^2}{2}$ et $4xy \leq 2N$, donc $f(x, y) \geq \frac{N^2}{2} - 2N = \frac{N(N-4)}{2}$. En particulier $f \geq 0$ dès que $N \geq 4$.`,
          r`**2. Choisir un compact.** Le disque $D = \{N \leq 4\}$ est fermé et borné dans $\mathbb{R}^2$, de dimension finie : il est compact. La fonction $f$, continue, atteint sur $D$ un minimum $m$.`,
          r`**3. Comparer avec l'extérieur.** Le point $(1, 1)$ appartient à $D$ et $f(1, 1) = -2 < 0$, donc $m \leq -2$. Hors de $D$, $f \geq 0 > m$ : $m$ est le minimum de $f$ sur $\mathbb{R}^2$.`,
          r`**4. Localiser le minimum.** Le minimum est atteint en un point de l'ouvert $\mathbb{R}^2$, donc en un point critique : $x^3 = y$ et $y^3 = x$. Il vient $x^9 = x$, d'où les points $(0, 0)$, $(1, 1)$ et $(-1, -1)$, où $f$ vaut $0$, $-2$ et $-2$. Le minimum est $-2$, atteint en $(1, 1)$ et $(-1, -1)$.`,
          r`**À retenir.** L'ordre compte : existence par compacité **d'abord**, calcul **ensuite**. Trouver un point critique ne prouve pas l'existence d'un minimum.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation par point fixe et estimer l\'erreur',
        example: r`Résolution de $\cos x = x$ à $10^{-6}$ près.`,
        steps: [
          r`**1. Choisir un espace complet stable.** Toute solution est dans $[-1 ; 1]$, puis dans $[\cos 1 ; 1]$, donc dans $I = [0 ; 1]$. Cet intervalle est fermé dans $\mathbb{R}$, donc complet, et $\cos(I) = [\cos 1 ; 1] \subset I$.`,
          r`**2. Prouver la contraction.** Sur $I$, $|\cos'(x)| = \sin x \leq \sin 1 < 0{,}85$. L'inégalité des accroissements finis donne le rapport $k = 0{,}85$. Il existe donc une unique solution $\ell$, limite de toute suite $x_{n+1} = \cos x_n$.`,
          r`**3. Estimation a priori.** Avec $x_0 = 1$, $|x_1 - x_0| = 1 - \cos 1 < 0{,}46$. Il suffit que $\frac{0{,}85^n}{0{,}15} \times 0{,}46 \leq 10^{-6}$, ce qui est vrai pour $n \geq 92$.`,
          r`**4. Test d'arrêt a posteriori.** On a $\frac{k}{1-k} < 5{,}7$ : on s'arrête dès que $5{,}7\,|x_n - x_{n-1}| \leq 10^{-6}$. Ce test est atteint bien plus tôt, car la vitesse réelle est gouvernée par $|\cos'(\ell)| = \sin \ell \approx 0{,}674$.`,
          [
            '**5. Programme.** Il s\'arrête après 39 itérations et renvoie environ 0,739085.',
            '',
            '```python',
            'from math import cos',
            '',
            'x, n, erreur = 1.0, 0, 1.0',
            'while erreur > 1e-6:',
            '    y = cos(x)',
            '    erreur = 5.7 * abs(y - x)  # majorant garanti de l\'erreur',
            '    x, n = y, n + 1',
            'print(n, x)',
            '```'
          ].join('\n')
        ]
      },
      {
        title: 'Méthode : Montrer que deux espaces ne sont pas homéomorphes',
        example: r`$\mathbb{R}$ et $\mathbb{R}^2$ ; $[0 ; 1]$ et le cercle unité ; $[0 ; 1]$ et $]0 ; 1[$.`,
        steps: [
          r`**Chercher un invariant.** La compacité et la connexité sont conservées par homéomorphisme. Ainsi $[0 ; 1]$, compact, n'est pas homéomorphe à $]0 ; 1[$, qui ne l'est pas. Le caractère borné et la complétude, eux, ne sont pas des invariants.`,
          r`**Retirer un point.** Si $h : \mathbb{R} \to \mathbb{R}^2$ est un homéomorphisme, il induit un homéomorphisme de $\mathbb{R} \setminus \{0\}$ sur $\mathbb{R}^2 \setminus \{h(0)\}$. Le premier n'est pas connexe ; le second est connexe par arcs. Contradiction.`,
          r`**Choisir le bon point.** Pour $[0 ; 1]$ et le cercle, retirer une extrémité de $[0 ; 1]$ ne donne rien : il reste un connexe. On retire $\frac{1}{2}$ : $[0 ; 1] \setminus \{\frac{1}{2}\}$ n'est pas connexe, alors que le cercle privé d'un point quelconque est homéomorphe à un intervalle ouvert, donc connexe.`,
          r`**Aller plus loin.** Le même argument montre qu'il n'existe pas d'injection continue de $\mathbb{R}^2$ dans $\mathbb{R}$ : l'image $J$ serait un intervalle infini ; on retire à $\mathbb{R}^2$ l'antécédent d'un point intérieur de $J$ ; il reste un connexe dont l'image, $J$ privé d'un point intérieur, n'est pas connexe.`
        ]
      }
    ],
    developments: [
      {
        title: 'Équivalence des deux définitions de la compacité et théorème de Dini',
        scope: 'externe',
        lessons: agregLecons([203, 235, 241], []),
        statement: r`Soit $(X, d)$ un espace métrique. Les propriétés suivantes sont équivalentes :
• (BW) toute suite de points de $X$ admet une valeur d'adhérence dans $X$ ;
• (BL) de tout recouvrement ouvert de $X$ on peut extraire un recouvrement fini.
**Application (théorème de Dini).** Soit $X$ compact et $(f_n)$ une suite **croissante** de fonctions **continues** de $X$ dans $\mathbb{R}$ qui converge simplement vers une fonction $f$ **continue**. Alors la convergence est uniforme.`,
        proof: r`:::idee
La compacité par les suites donne d'abord un rayon $\rho$ valable en tout point, puis un nombre fini de boules de ce rayon. Pour Dini, le recouvrement par les ouverts où $f - f_n < \varepsilon$ transforme la convergence simple en convergence uniforme.
:::

**Première partie : (BW) entraîne (BL).** On suppose $X$ non vide. Soit $(U_i)_{i \in I}$ un recouvrement ouvert de $X$.

*Étape 1 : il existe $\rho > 0$ tel que, pour tout $x \in X$, la boule $B(x, \rho)$ soit contenue dans l'un des $U_i$.* Sinon, pour tout $n \geq 1$, il existe $x_n \in X$ tel que $B(x_n, \frac{1}{n})$ ne soit contenue dans aucun $U_i$. Soit $x$ une valeur d'adhérence de $(x_n)$, limite de $(x_{\varphi(n)})$.

Il existe $i$ tel que $x \in U_i$, puis $r > 0$ tel que $B(x, r) \subset U_i$. Pour $n$ assez grand, $d(x_{\varphi(n)}, x) < \frac{r}{2}$ et $\frac{1}{\varphi(n)} < \frac{r}{2}$, donc $B(x_{\varphi(n)}, \frac{1}{\varphi(n)}) \subset B(x, r) \subset U_i$ : contradiction.

*Étape 2 : pour tout $\rho > 0$, $X$ est recouvert par un nombre fini de boules de rayon $\rho$.* Sinon, on choisit $y_0 \in X$ puis, par récurrence, $y_{n+1} \in X \setminus \bigcup_{k \leq n} B(y_k, \rho)$. Alors $d(y_n, y_m) \geq \rho$ pour $n \neq m$ : aucune sous-suite n'est de Cauchy, donc aucune ne converge, ce qui contredit (BW).

*Étape 3 : conclusion.* Avec le $\rho$ de l'étape 1, on écrit $X = B(y_1, \rho) \cup \cdots \cup B(y_N, \rho)$. Chaque $B(y_j, \rho)$ est contenue dans un $U_{i_j}$, donc $X = U_{i_1} \cup \cdots \cup U_{i_N}$.

**Deuxième partie : (BL) entraîne (BW).** Soit $(x_n)$ une suite de $X$ et $F_n = \overline{\{x_k : k \geq n\}}$. Les $F_n$ sont des fermés non vides et décroissants. Supposons $\bigcap_n F_n = \varnothing$. Les ouverts $X \setminus F_n$ recouvrent $X$ ; un nombre fini d'entre eux suffit. Comme ils forment une suite croissante, il existe $N$ tel que $X = X \setminus F_N$, soit $F_N = \varnothing$ : contradiction. Il existe donc $x \in \bigcap_n F_n$.

On construit par récurrence une extraction $\varphi$ : $\varphi(0) = 0$ et, pour $n \geq 1$, comme $x \in F_{\varphi(n-1)+1}$, il existe $\varphi(n) > \varphi(n-1)$ tel que $d(x_{\varphi(n)}, x) < \frac{1}{n}$. Donc $x_{\varphi(n)} \to x$.

**Troisième partie : théorème de Dini.** Posons $g_n = f - f_n$. C'est une suite décroissante de fonctions continues, positives, qui converge simplement vers $0$. Soit $\varepsilon > 0$ et $V_n = \{x \in X : g_n(x) < \varepsilon\}$, **ouvert par continuité de $g_n$**. Pour chaque $x$, $g_n(x) \to 0$, donc $x$ appartient à $V_n$ pour $n$ assez grand : les $V_n$ recouvrent $X$.

Par (BL), un nombre fini d'entre eux recouvre $X$. La suite $(V_n)$ est croissante, car $(g_n)$ décroît : il existe $N$ tel que $V_N = X$. Pour tout $n \geq N$ et tout $x \in X$, $0 \leq g_n(x) \leq g_N(x) < \varepsilon$. La convergence est uniforme. $\blacksquare$`,
        tips: [
          r`Bien distinguer les deux étapes de la première implication : le nombre de Lebesgue et la précompacité utilisent toutes deux (BW), mais de façon différente.`,
          r`Savoir montrer que chaque hypothèse du théorème de Dini compte. Sur $[0 ; 1]$, $x \mapsto -x^n$ croît vers une limite discontinue ; sur $[0 ; 1[$, non compact, la limite est nulle, donc continue, mais la convergence n'est pas uniforme.`,
          r`Une question naturelle est la version séquentielle du théorème de Dini : si $g_n(x_n) \geq \varepsilon$, on extrait $x_{\varphi(n)} \to x$ et on écrit $g_m(x_{\varphi(n)}) \geq g_{\varphi(n)}(x_{\varphi(n)}) \geq \varepsilon$ pour $\varphi(n) \geq m$.`
        ]
      },
      {
        title: 'Théorème du point fixe et équations intégrales de Volterra',
        lessons: agregLecons([201, 205, 221, 226], [226, 227]),
        statement: r`**1.** Soit $(X, d)$ un espace métrique complet non vide et $f : X \to X$ une application dont une itérée $f^p$ ($p \geq 1$) est contractante. Alors $f$ admet un unique point fixe $\ell$ et, pour tout $x_0 \in X$, $f^n(x_0) \to \ell$.
**2.** Soit $K : [a ; b]^2 \to \mathcal{M}_m(\mathbb{R})$ et $g : [a ; b] \to \mathbb{R}^m$ continues. Il existe une unique fonction continue $y : [a ; b] \to \mathbb{R}^m$ telle que
$$\forall x \in [a ; b], \qquad y(x) = g(x) + \int_a^x K(x, t)\,y(t)\,dt.$$
**3.** En particulier, si $A : [a ; b] \to \mathcal{M}_m(\mathbb{R})$ et $B : [a ; b] \to \mathbb{R}^m$ sont continues, le problème $y' = A(x)y + B(x)$, $y(a) = y_0$, a une unique solution sur $[a ; b]$ tout entier.`,
        proof: r`:::idee
On itère l'opérateur intégral. À chaque étape, l'intégrale de $a$ à $x$ fait gagner un facteur $\frac{x - a}{n}$ : le factoriel finit par l'emporter, et une itérée est contractante.
:::

**Partie 1, étape 1 : cas $p = 1$.** Soit $k < 1$ le rapport de contraction. *Unicité.* Si $f(\ell) = \ell$ et $f(\ell') = \ell'$, alors $d(\ell, \ell') \leq k\,d(\ell, \ell')$, donc $d(\ell, \ell') = 0$. *Existence.* Soit $x_0 \in X$ et $x_{n+1} = f(x_n)$. Par récurrence, $d(x_{n+1}, x_n) \leq k^n d(x_1, x_0)$. Pour $q \geq 1$,
$$d(x_{n+q}, x_n) \leq \sum_{j=n}^{n+q-1} k^j d(x_1, x_0) \leq \frac{k^n}{1-k}\,d(x_1, x_0).$$
La suite est de Cauchy, donc converge vers un $\ell \in X$. Comme $f$ est continue (lipschitzienne), $x_{n+1} = f(x_n) \to f(\ell)$, d'où $f(\ell) = \ell$.

**Partie 1, étape 2 : cas général.** L'application $h = f^p$ est contractante ; soit $\ell$ son unique point fixe. Alors $h(f(\ell)) = f(h(\ell)) = f(\ell)$ : $f(\ell)$ est un point fixe de $h$, donc $f(\ell) = \ell$. Tout point fixe de $f$ est point fixe de $h$ : l'unicité en résulte. Enfin, pour $0 \leq s < p$, $f^{pn+s}(x_0) = h^n(f^s(x_0)) \to \ell$. Les $p$ sous-suites correspondantes ont la même limite et recouvrent tous les indices : $f^n(x_0) \to \ell$.

**Partie 2 : équation intégrale.** Soit $E = \mathcal{C}([a ; b], \mathbb{R}^m)$ muni de la norme uniforme : c'est un espace complet, car une limite uniforme de fonctions continues est continue. On munit $\mathcal{M}_m(\mathbb{R})$ de la norme subordonnée à la norme de $\mathbb{R}^m$, et l'on pose $M = \max \|K\|$, qui existe puisque $K$ est continue sur un compact. Pour $y \in E$, soit
$$(Ty)(x) = g(x) + \int_a^x K(x, t)y(t)\,dt.$$
*$Ty$ est continue.* Pour $a \leq x \leq x' \leq b$, la différence des intégrales est
$$\int_a^x \big(K(x', t) - K(x, t)\big)y(t)\,dt + \int_x^{x'} K(x', t)y(t)\,dt.$$
Elle est majorée par $(b-a)\,\|y\|_\infty \sup_t \|K(x', t) - K(x, t)\| + M\|y\|_\infty |x' - x|$. Le premier terme tend vers $0$ quand $|x' - x| \to 0$, car $K$ est uniformément continue (Heine).

*Une itérée de $T$ est contractante.* Soit $y, z \in E$.

Montrons par récurrence sur $n$ que
$$\forall x \in [a ; b], \qquad \|(T^n y)(x) - (T^n z)(x)\| \leq \frac{M^n (x-a)^n}{n!}\,\|y - z\|_\infty.$$
C'est vrai pour $n = 0$. Si c'est vrai au rang $n$, alors
$$\|(T^{n+1} y)(x) - (T^{n+1} z)(x)\| \leq \int_a^x M\,\frac{M^n (t-a)^n}{n!}\,\|y - z\|_\infty\,dt = \frac{M^{n+1}(x-a)^{n+1}}{(n+1)!}\,\|y - z\|_\infty.$$
Donc $T^n$ est lipschitzienne de rapport $\frac{(M(b-a))^n}{n!}$, qui tend vers $0$. Pour $n$ assez grand, ce rapport est strictement inférieur à $1$, et la partie 1 conclut.

**Partie 3 : problème de Cauchy linéaire.** Une fonction $y$ est solution du problème de Cauchy si et seulement si elle est continue et vérifie $y(x) = y_0 + \int_a^x B(t)\,dt + \int_a^x A(t)y(t)\,dt$. C'est l'équation de la partie 2 avec $K(x, t) = A(t)$ et $g(x) = y_0 + \int_a^x B(t)\,dt$. $\blacksquare$`,
        tips: [
          r`Montrer que $T$ lui-même n'est pas toujours contractant : pour $K = 1$ sur $[0 ; 2]$, $\|T y - T z\|_\infty = 2\|y - z\|_\infty$ si $y - z$ est constante.`,
          r`Une variante évite les itérées : la norme $\sup_x e^{-Lx}\|y(x)\|$, avec $L > M$, est équivalente à la norme uniforme et rend $T$ contractante.`,
          r`Le jury peut demander où l'intégrale de $a$ à $x$, et non de $a$ à $b$, est utilisée : c'est elle qui fait apparaître $\frac{1}{n!}$. Avec une borne fixe, l'unicité peut tomber : $y(x) = \int_0^1 y(t)\,dt$ a pour solutions toutes les constantes.`
        ]
      },
      {
        title: 'Connexité de l\'ensemble des valeurs d\'adhérence d\'une suite à accroissements infiniment petits',
        lessons: agregLecons([203, 204, 223, 226], [201, 221, 226, 401, 402, 432]),
        statement: r`**1.** Soit $(X, d)$ un espace métrique compact et $(u_n)$ une suite de $X$ telle que $d(u_n, u_{n+1}) \to 0$. Alors l'ensemble $\Gamma$ des valeurs d'adhérence de $(u_n)$ est connexe.
**2.** Soit $f : [0 ; 1] \to [0 ; 1]$ continue et $(u_n)$ définie par $u_0 \in [0 ; 1]$ et $u_{n+1} = f(u_n)$. La suite $(u_n)$ converge si et seulement si $u_{n+1} - u_n \to 0$.`,
        proof: r`:::idee
Si l'ensemble des valeurs d'adhérence était en deux morceaux, la suite devrait passer de l'un à l'autre une infinité de fois. Ses pas sont trop petits pour franchir l'espace vide sans s'y poser.
:::

**Partie 1, étape 1 : deux morceaux à distance strictement positive.** On a $\Gamma = \bigcap_n \overline{\{u_k : k \geq n\}}$ : c'est un fermé du compact $X$, donc un compact, et il est non vide. Supposons que $\Gamma$ ne soit pas connexe : $\Gamma = A \cup B$, avec $A$ et $B$ disjoints, non vides et fermés dans $\Gamma$, donc compacts. La fonction $(a, b) \mapsto d(a, b)$ est continue et strictement positive sur le compact $A \times B$ : elle y atteint son minimum $\alpha > 0$. Posons
$$A' = \{x \in X : d(x, A) < \tfrac{\alpha}{3}\}, \qquad B' = \{x \in X : d(x, B) < \tfrac{\alpha}{3}\}, \qquad K = X \setminus (A' \cup B').$$
$A'$ et $B'$ sont des ouverts, donc $K$ est fermé dans $X$, donc compact.

**Partie 1, étape 2 : si $x \in A'$ et $y \in B'$, alors $d(x, y) > \frac{\alpha}{3}$.** En effet, il existe $a \in A$ et $b \in B$ tels que $d(x, a) < \frac{\alpha}{3}$ et $d(y, b) < \frac{\alpha}{3}$, et $\alpha \leq d(a, b) \leq d(a, x) + d(x, y) + d(y, b) < d(x, y) + \frac{2\alpha}{3}$. En particulier, $A' \cap B' = \varnothing$.

**Partie 1, étape 3 : la suite passe une infinité de fois dans $K$.** Soit $N$ tel que $d(u_n, u_{n+1}) \leq \frac{\alpha}{3}$ pour $n \geq N$, et soit $n_0 \geq N$. Un élément de $A$ est valeur d'adhérence et $A'$ en est un voisinage : il existe $n \geq n_0$ tel que $u_n \in A'$. De même, il existe des indices supérieurs à $n$ pour lesquels la suite est dans $B'$, donc hors de $A'$.

Soit $m > n$ le **plus petit** indice supérieur à $n$ tel que $u_m \notin A'$. Alors $u_{m-1} \in A'$ et $d(u_{m-1}, u_m) \leq \frac{\alpha}{3}$, donc $u_m \notin B'$. Ainsi $u_m \in K$, avec $m > n_0$.

Il existe donc une sous-suite à valeurs dans le compact $K$, qui a une valeur d'adhérence dans $K$. C'est une valeur d'adhérence de $(u_n)$, donc un élément de $\Gamma \cap K$. Or $\Gamma = A \cup B \subset A' \cup B'$ ne rencontre pas $K$ : contradiction. Donc $\Gamma$ est connexe.

**Partie 2 : suites récurrentes.** Si $(u_n)$ converge, alors $u_{n+1} - u_n \to 0$. Réciproquement, supposons $u_{n+1} - u_n \to 0$. D'après la partie 1, $\Gamma$ est un compact connexe non vide de $\mathbb{R}$ : $\Gamma = [\alpha ; \beta]$ avec $\alpha \leq \beta$.

*Tout élément de $\Gamma$ est un point fixe de $f$.* Si $u_{\varphi(n)} \to \ell$, alors $u_{\varphi(n)+1} = f(u_{\varphi(n)}) \to f(\ell)$ par continuité, et $u_{\varphi(n)+1} = u_{\varphi(n)} + (u_{\varphi(n)+1} - u_{\varphi(n)}) \to \ell$. Donc $f(\ell) = \ell$.

*$\Gamma$ est un singleton.* Supposons $\alpha < \beta$. Le milieu de $[\alpha ; \beta]$ est une valeur d'adhérence et $]\alpha ; \beta[$ en est un voisinage : il existe $N$ tel que $u_N \in {]\alpha ; \beta[} \subset \Gamma$. Alors $u_N$ est un point fixe de $f$, la suite est constante à partir du rang $N$, et $\Gamma = \{u_N\}$ : contradiction.

Ainsi $(u_n)$ est une suite du compact $[0 ; 1]$ qui a une unique valeur d'adhérence : elle converge. $\blacksquare$`,
        tips: [
          r`Savoir justifier la dernière phrase : si $(u_n)$ ne tendait pas vers $\ell$, une sous-suite resterait à distance au moins $\varepsilon$ de $\ell$, et aurait une autre valeur d'adhérence.`,
          r`La compacité de $X$ est indispensable dans la partie 1. Dans $\mathbb{R}^2$, une suite peut parcourir à petits pas la droite $x = 0$, puis la droite $x = 1$, en passant de l'une à l'autre de plus en plus loin : ses valeurs d'adhérence forment deux droites parallèles.`,
          r`Prévoir l'exemple $u_n = \cos(\sqrt{n})$ : les accroissements tendent vers $0$ et $\Gamma = [-1 ; 1]$. La partie 2 utilise donc vraiment la récurrence $u_{n+1} = f(u_n)$.`
        ]
      },
      {
        title: r`Composantes connexes de $GL_n(\mathbb{R})$`,
        lessons: agregLecons([106, 108, 204], [114, 123]),
        statement: r`Soit $n \geq 1$.
**1.** Tout élément de $GL_n(\mathbb{K})$ ($\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$) est produit de matrices de transvection $I_n + \lambda E_{ij}$ ($i \neq j$) et d'une matrice $\operatorname{diag}(1, \dots, 1, \delta)$.
**2.** $GL_n(\mathbb{C})$ et $SL_n(\mathbb{R})$ sont connexes par arcs. $GL_n(\mathbb{R})$ a exactement deux composantes connexes : $GL_n^+(\mathbb{R}) = \{\det > 0\}$ et $GL_n^-(\mathbb{R}) = \{\det < 0\}$, toutes deux connexes par arcs.`,
        proof: r`:::idee
Une transvection se relie à l'identité en faisant tendre son coefficient vers $0$. On déforme tous les facteurs à la fois : seul le déterminant peut faire obstacle.
:::

**Partie 1 : pivot de Gauss.** On procède par récurrence sur $n$. Pour $n = 1$, il n'y a rien à démontrer. Soit $n \geq 2$ et $M \in GL_n(\mathbb{K})$. Multiplier $M$ à gauche (respectivement à droite) par $I_n + \lambda E_{ij}$ revient à effectuer $L_i \leftarrow L_i + \lambda L_j$ (respectivement $C_j \leftarrow C_j + \lambda C_i$).

La première colonne de $M$ n'est pas nulle. Si $m_{i1} = 0$ pour tout $i \geq 2$, alors $m_{11} \neq 0$ et l'opération $L_2 \leftarrow L_2 + L_1$ rend $m_{21}$ non nul. On peut donc supposer qu'il existe $i \geq 2$ tel que $m_{i1} \neq 0$. L'opération $L_1 \leftarrow L_1 + \frac{1 - m_{11}}{m_{i1}} L_i$ donne un coefficient $1$ en position $(1, 1)$.

Avec ce pivot, on annule les autres coefficients de la première colonne par des opérations sur les lignes, puis ceux de la première ligne par des opérations sur les colonnes. Il existe donc des produits $P$ et $Q$ de transvections tels que
$$PMQ = \begin{pmatrix} 1 & 0 \\ 0 & M' \end{pmatrix}, \qquad M' \in GL_{n-1}(\mathbb{K}).$$
On applique l'hypothèse de récurrence à $M'$ : une transvection de taille $n - 1$, bordée par $1$, est une transvection de taille $n$.

L'inverse de $I_n + \lambda E_{ij}$ est $I_n - \lambda E_{ij}$. On obtient $M = T_1 \cdots T_r\,D\,T_{r+1} \cdots T_s$, avec $D = \operatorname{diag}(1, \dots, 1, \delta)$. Une transvection a pour déterminant $1$, donc $\delta = \det M$.

**Partie 2 : des chemins.** Soit $M$ écrite comme ci-dessus, avec $T_q = I_n + \lambda_q E_{i_q j_q}$. Supposons qu'il existe un chemin continu $\delta : [0 ; 1] \to \mathbb{K}^*$ tel que $\delta(0) = 1$ et $\delta(1) = \det M$. Posons, pour $t \in [0 ; 1]$, $T_q(t) = I_n + t\lambda_q E_{i_q j_q}$, $D(t) = \operatorname{diag}(1, \dots, 1, \delta(t))$ et
$$\gamma(t) = T_1(t) \cdots T_r(t)\,D(t)\,T_{r+1}(t) \cdots T_s(t).$$
L'application $\gamma$ est continue, car le produit matriciel l'est ; $\gamma(0) = I_n$, $\gamma(1) = M$ et $\det \gamma(t) = \delta(t) \neq 0$.

• **$GL_n(\mathbb{C})$.** Un chemin $\delta$ existe, car $\mathbb{C}^*$ est connexe par arcs : si $\det M = \rho e^{i\theta}$, on prend $\delta(t) = \rho^t e^{it\theta}$. Toute matrice de $GL_n(\mathbb{C})$ est donc reliée à $I_n$.
• **$GL_n^+(\mathbb{R})$.** Si $\det M > 0$, on prend $\delta(t) = 1 - t + t\det M > 0$. Le chemin $\gamma$ reste dans $GL_n^+(\mathbb{R})$, qui est donc connexe par arcs.
• **$SL_n(\mathbb{R})$.** Si $\det M = 1$, on prend $\delta = 1$ : le chemin reste dans $SL_n(\mathbb{R})$.
• **$GL_n^-(\mathbb{R})$.** Soit $S = \operatorname{diag}(1, \dots, 1, -1)$. L'application $M \mapsto SM$ est un homéomorphisme de $GL_n^+(\mathbb{R})$ sur $GL_n^-(\mathbb{R})$ : ce dernier est connexe par arcs.

Enfin, $GL_n^+(\mathbb{R})$ et $GL_n^-(\mathbb{R})$ sont les images réciproques par $\det$, continue, des ouverts $\mathbb{R}_+^*$ et $\mathbb{R}_-^*$. Ce sont deux ouverts disjoints, non vides, connexes, qui recouvrent $GL_n(\mathbb{R})$. Une partie connexe de $GL_n(\mathbb{R})$ ne peut pas les rencontrer tous les deux : ce sont les composantes connexes. $\blacksquare$`,
        tips: [
          r`Dans une leçon sur la connexité, aller vite sur la partie 1 (pivot de Gauss) et garder du temps pour le chemin et pour la conclusion sur les composantes.`,
          r`Interprétation géométrique : deux bases de $\mathbb{R}^n$ définissent la même orientation si et seulement si l'on peut passer continûment de l'une à l'autre parmi les bases.`,
          r`Autre preuve pour $GL_n(\mathbb{C})$ : la fonction $z \mapsto \det((1-z)I_n + zM)$ est polynomiale et non nulle ; on relie $0$ à $1$ dans $\mathbb{C}$ en évitant ses zéros, en nombre fini. Savoir dire pourquoi l'argument échoue sur $\mathbb{R}$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Dans un espace métrique, toute partie fermée et bornée est compacte.`, v: false, a: r`C'est vrai dans un espace normé de dimension finie, faux en général. Dans l'espace des suites réelles bornées muni de la norme uniforme, la boule unité fermée contient les suites $e_n$ (un seul terme non nul, égal à $1$, au rang $n$), qui vérifient $\|e_n - e_m\|_\infty = 1$ pour $n \neq m$ : aucune sous-suite ne converge.` },
      { q: r`L'image réciproque d'un compact par une application continue est compacte.`, v: false, a: r`Pour une fonction constante $f : \mathbb{R} \to \mathbb{R}$ égale à $0$, $f^{-1}(\{0\}) = \mathbb{R}$. C'est l'image **directe** qui conserve la compacité. L'image réciproque est seulement fermée.` },
      { q: r`La réunion de deux intervalles disjoints non vides de $\mathbb{R}$ n'est jamais connexe.`, v: false, a: r`$[0 ; 1[ \, \cup \, [1 ; 2] = [0 ; 2]$ est connexe. L'énoncé correct demande que les deux intervalles soient séparés, c'est-à-dire que chacun soit disjoint de l'adhérence de l'autre.` },
      { q: r`Soit $K$ un espace métrique compact non vide et $f : K \to K$ telle que $d(f(x), f(y)) < d(x, y)$ pour tous $x \neq y$. Alors $f$ a un unique point fixe.`, v: true, a: r`La fonction $x \mapsto d(x, f(x))$ est continue sur le compact $K$ : elle atteint son minimum en un point $a$. Si $f(a) \neq a$, alors $d(f(a), f(f(a))) < d(a, f(a))$, ce qui contredit la minimalité. L'unicité est immédiate : deux points fixes distincts $a, b$ donneraient $d(a, b) < d(a, b)$.` },
      { q: r`Si deux espaces métriques sont homéomorphes et si l'un est complet, alors l'autre l'est aussi.`, v: false, a: r`$\mathbb{R}$ est complet et homéomorphe à $]-1 ; 1[$ par $x \mapsto \frac{x}{1 + |x|}$, mais $]-1 ; 1[$ n'est pas complet : la suite $1 - \frac{1}{n}$ est de Cauchy et ne converge pas dans cet intervalle.` },
      { q: r`L'adhérence d'une partie connexe est connexe.`, v: true, a: r`Soit $A$ connexe et $g : \overline{A} \to \{0, 1\}$ continue. La restriction de $g$ à $A$ est constante ; comme $A$ est dense dans $\overline{A}$, $g$ est constante. L'énoncé analogue pour la connexité **par arcs** est faux (courbe $y = \sin\frac{1}{x}$).` },
      { q: r`L'image d'un espace compact, connexe et non vide par une fonction continue à valeurs réelles est un segment.`, v: true, a: r`L'image est un connexe de $\mathbb{R}$, donc un intervalle, et c'est un compact non vide : cet intervalle est fermé et borné. C'est un segment, éventuellement réduit à un point.` }
    ],
    traps: [
      r`Écrire « fermé borné, donc compact » sans mentionner la dimension finie. Cet argument est très souvent omis dans les copies, et il est faux en dimension infinie.`,
      r`Confondre **connexe** et **convexe**. L'image réciproque d'un convexe par une application continue n'est en général ni convexe ni connexe : $\{x \in \mathbb{R} : x^2 \geq 1\}$.`,
      r`Appliquer le théorème du point fixe sans vérifier que l'espace est complet et **stable** par $f$, ou se contenter de $|f'(x)| < 1$ en chaque point : il faut un majorant $k < 1$ uniforme.`,
      r`Pour montrer qu'une suite d'un compact converge, extraire une sous-suite convergente et conclure trop vite : il faut encore prouver que toutes les valeurs d'adhérence sont égales.`,
      r`Affirmer que les composantes connexes sont toujours ouvertes. Elles sont toujours fermées ; dans $\mathbb{Q}$ ou dans $\{0\} \cup \{\frac{1}{n} : n \geq 1\}$, certaines ne sont pas ouvertes.`
    ],
    juryQuestions: [
      { q: r`Donner une fonction continue et bornée sur $\mathbb{R}$ qui n'est pas uniformément continue.`, a: r`$f(x) = \sin(x^2)$. Avec $x_n = \sqrt{2\pi n}$ et $y_n = \sqrt{2\pi n + \frac{\pi}{2}}$, on a $y_n - x_n = \frac{\pi/2}{x_n + y_n} \to 0$, alors que $f(y_n) - f(x_n) = 1$.` },
      { q: r`Une fonction continue sur $\mathbb{R}$ qui a des limites finies en $\pm\infty$ est-elle uniformément continue ?`, a: r`Oui. On la prolonge en une fonction continue sur la droite achevée $[-\infty ; +\infty]$, homéomorphe à $[-1 ; 1]$ par un homéomorphisme dont la restriction à $\mathbb{R}$, $x \mapsto \frac{x}{1+|x|}$, est lipschitzienne : $f$ est la composée d'une fonction continue sur un compact, donc uniformément continue, et d'une fonction lipschitzienne.` },
      { q: r`Une intersection décroissante de compacts connexes non vides est-elle connexe ?`, a: r`Oui. Soit $K = \bigcap K_n$. S'il s'écrivait $K = A \cup B$ avec $A$, $B$ compacts disjoints non vides, on choisirait des ouverts disjoints $U \supset A$ et $V \supset B$. Les compacts $K_n \setminus (U \cup V)$ décroissent et leur intersection est vide, donc l'un d'eux est vide : $K_n \subset U \cup V$, en rencontrant les deux, ce qui contredit la connexité de $K_n$. C'est faux pour des fermés non compacts : dans $\mathbb{R}^2$, les ensembles $\{|y| \geq 1\} \cup \{x \geq n\}$ sont connexes et décroissent vers $\{|y| \geq 1\}$, qui ne l'est pas.` },
      { q: r`Peut-on définir sur $]0 ; 1[$ une distance complète qui a les mêmes ouverts que la distance usuelle ?`, a: r`Oui : on transporte la distance de $\mathbb{R}$ par un homéomorphisme $h$ de $]0 ; 1[$ sur $\mathbb{R}$, par exemple $h(x) = \ln\frac{x}{1-x}$, en posant $\delta(x, y) = |h(x) - h(y)|$. Les suites $\frac{1}{n}$ et $1 - \frac{1}{n}$ ne sont plus de Cauchy.` },
      { q: r`Pourquoi un ouvert connexe d'un espace vectoriel normé est-il connexe par arcs ?`, a: r`Soit $\Omega$ cet ouvert, $a \in \Omega$ et $A$ l'ensemble des points que l'on peut joindre à $a$ dans $\Omega$. Si $x \in \Omega$ et $B(x, r) \subset \Omega$, tout point de la boule est relié à $x$ par un segment : si $x \in A$, alors $B(x, r) \subset A$ ; si $x \notin A$, alors $B(x, r) \cap A = \varnothing$. Donc $A$ est ouvert, fermé dans $\Omega$ et non vide : $A = \Omega$.` },
      { q: r`Où sert la compacité dans la preuve de l'intégrabilité d'une fonction continue sur un segment ?`, a: r`Par le théorème de Heine, $f$ est uniformément continue sur $[a ; b]$ : pour tout $\varepsilon > 0$, il existe une subdivision **finie** sur chaque intervalle de laquelle $f$ varie de moins de $\varepsilon$. On l'encadre donc par deux fonctions en escalier dont les intégrales diffèrent d'au plus $\varepsilon(b - a)$.` }
    ],
    recap: [
      r`**Compact** : existence d'un extremum, extraction d'une limite, continuité uniforme.`,
      r`**Connexe** : du local au global, valeurs intermédiaires, distinguer deux espaces.`,
      r`**Complet** : existence d'une limite sans la connaître, point fixe, prolongement.`,
      r`Fermé borné équivaut à compact **en dimension finie seulement**.`,
      r`Image directe : conserve compacité et connexité. Image réciproque : conserve ouverts et fermés.`,
      r`Bijection continue sur un **compact** : homéomorphisme.`,
      r`Connexe par arcs entraîne connexe ; réciproque vraie pour un ouvert d'un espace normé.`,
      r`Point fixe : espace complet non vide, stable, rapport $k < 1$ **uniforme**.`,
      r`La complétude dépend de la distance, pas seulement des ouverts.`
    ],
    flashcards: [
      { q: 'Définition séquentielle de la compacité ?', a: r`Toute suite de $X$ admet une sous-suite qui converge **dans $X$**.` },
      { q: 'Quels sont les compacts d\'un espace normé de dimension finie ?', a: r`Exactement les parties fermées et bornées. C'est faux en dimension infinie.` },
      { q: 'Énoncé du théorème de Heine ?', a: r`Toute application continue sur un espace métrique **compact** est uniformément continue.` },
      { q: 'Caractérisation de la connexité par les fonctions ?', a: r`$X$ est connexe si et seulement si toute application continue de $X$ dans $\{0, 1\}$ est constante.` },
      { q: 'Parties connexes et ouverts de la droite réelle ?', a: r`Les connexes de $\mathbb{R}$ sont les intervalles. Tout ouvert de $\mathbb{R}$ est réunion disjointe, au plus dénombrable, d'intervalles ouverts.` },
      { q: 'Énoncé du théorème du point fixe ?', a: r`Une contraction (rapport $k < 1$) d'un espace métrique **complet non vide** dans lui-même a un unique point fixe, limite de toute suite $x_{n+1} = f(x_n)$, avec $d(x_n, \ell) \leq \frac{k^n}{1-k}d(x_1, x_0)$.` },
      { q: 'Théorème de prolongement : quelles hypothèses ? (externe)', a: r`$A$ **dense** dans $X$, $f : A \to Y$ **uniformément** continue, $Y$ **complet**. Alors $f$ se prolonge de façon unique en une application continue sur $X$, qui est uniformément continue.` },
      { q: 'Un connexe est-il connexe par arcs ?', a: r`Non en général (adhérence du graphe de $\sin\frac{1}{x}$ sur $]0 ; +\infty[$). Oui pour un ouvert d'un espace vectoriel normé.` },
      { q: 'Quand une bijection continue est-elle un homéomorphisme ?', a: r`Dès que l'espace de départ est **compact** : l'image d'un fermé est compacte, donc fermée, et la réciproque est continue.` }
    ]
  };

  // ----- Exercices rédigés : X = réponse à saisir, Q = choix parmi quatre -----
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, extra) => Object.assign({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  }, extra || {});
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });

  const EXERCISES = [
    Q(1, 1, 'Partie fractionnaire de la racine carrée', 'Déterminer des valeurs d\'adhérence',
      r`Pour $n \in \mathbb{N}$, on pose $u_n = \sqrt{n} - \lfloor \sqrt{n} \rfloor$. Quel est l'ensemble des valeurs d'adhérence de $(u_n)$ ?`,
      [r`$[0 ; 1]$`, r`$[0 ; 1[$`, r`$\{0\}$`, r`$\{0 ; 1\}$`], 0,
      r`Étudiez la différence $\sqrt{n+1} - \sqrt{n}$ quand $n$ tend vers l'infini.`,
      r`Un ensemble de valeurs d'adhérence est toujours fermé : cela élimine une des propositions.`,
      r`Entre $p^2$ et $(p+1)^2$, la suite $\sqrt n - p$ croît de $0$ à $1$ (exclu) par pas d'au plus $\frac{1}{2p}$. Tout réel de $[0 ; 1]$ est donc approché à $\frac{1}{2p}$ près par un terme $u_n$ avec $p^2 \leq n < (p+1)^2$, et ceci pour tout $p$. L'ensemble des valeurs d'adhérence est $[0 ; 1]$. La valeur $1$ est atteinte comme limite de $u_{p^2 - 1}$, bien qu'aucun terme ne soit égal à $1$.`),
    X(2, 1, 'Meilleure constante de Lipschitz sur la droite', 'Montrer qu\'une application est lipschitzienne',
      r`Quelle est la plus petite constante $k$ telle que la fonction $f : x \mapsto \dfrac{x}{1 + x^2}$ soit $k$-lipschitzienne sur $\mathbb{R}$ ?`, '1',
      r`Pour une fonction de classe $\mathcal{C}^1$ sur un intervalle, cette constante est la borne supérieure de $|f'|$.`,
      r`$f'(x) = \dfrac{1 - x^2}{(1 + x^2)^2}$. Comparez $|1 - x^2|$ et $(1 + x^2)^2$.`,
      r`Pour tout $x$, $|1 - x^2| \leq 1 + x^2 \leq (1 + x^2)^2$, donc $|f'(x)| \leq 1$, et l'inégalité des accroissements finis montre que $f$ est $1$-lipschitzienne. De plus $f'(0) = 1$ : le taux d'accroissement en $0$ tend vers $1$, donc aucune constante plus petite ne convient. La réponse est **1**.`),
    X(3, 1, 'Plan privé de deux cercles et d\'une droite', 'Compter des composantes connexes',
      r`Combien de composantes connexes a le plan $\mathbb{R}^2$ privé des cercles de centre $O$ et de rayons $1$ et $2$, et de la droite d'équation $y = x$ ?`, '6',
      r`Faites un dessin. Que devient chacune des trois zones délimitées par les cercles quand on retire la droite ?`,
      r`La droite passe par le centre : elle coupe le disque, la couronne et l'extérieur.`,
      r`Les cercles délimitent un disque ouvert, une couronne ouverte et l'extérieur du grand disque. La droite $y = x$ passe par $O$ et coupe chacune de ces zones en deux parties. Dans chaque demi-plan ouvert, les trois morceaux sont connexes par arcs (en coordonnées polaires, ce sont des produits d'intervalles). Il y a donc $3 \times 2 =$ **6** composantes.`),
    X(4, 2, 'Point fixe d\'un opérateur affine sur un espace de fonctions', 'Appliquer le théorème du point fixe',
      r`Sur $\mathcal{C}([0 ; 1], \mathbb{R})$ muni de la norme uniforme, on pose $(Tf)(x) = x + \dfrac{1}{2}\displaystyle\int_0^1 t f(t)\,dt$. Calculez $f(0)$, où $f$ est l'unique point fixe de $T$.`, '2/9',
      r`Quelle est la forme de $Tf$, quelle que soit la fonction $f$ ?`,
      r`Le point fixe s'écrit $f(x) = x + c$. Reportez dans l'équation pour trouver $c$.`,
      r`$|Tf - Tg| \leq \frac{1}{2}\int_0^1 t\,dt\,\|f - g\|_\infty = \frac{1}{4}\|f - g\|_\infty$ : $T$ est une contraction d'un espace complet, elle a un unique point fixe. Il est de la forme $f(x) = x + c$ avec $c = \frac{1}{2}\int_0^1 t(t + c)\,dt = \frac{1}{2}\left(\frac{1}{3} + \frac{c}{2}\right)$. Donc $\frac{3}{4}c = \frac{1}{6}$ et $f(0) = c =$ **2/9**.`),
    X(5, 2, 'Test d\'arrêt d\'une méthode itérative', 'Estimer l\'erreur dans une méthode de point fixe',
      r`Soit $f$ une contraction de rapport $\frac{1}{3}$ d'un espace complet, $x_{n+1} = f(x_n)$ et $\ell$ son point fixe. On observe $d(x_4, x_5) = 0{,}06$. Quel majorant de $d(x_5, \ell)$ l'estimation a posteriori fournit-elle ?`, '0,03',
      r`Majorez $d(x_5, \ell)$ à l'aide de $d(x_4, \ell)$, puis utilisez l'inégalité triangulaire.`,
      r`$d(x_5, \ell) \leq k\,d(x_4, \ell) \leq k\big(d(x_4, x_5) + d(x_5, \ell)\big)$.`,
      r`On a $d(x_5, \ell) = d(f(x_4), f(\ell)) \leq k\,d(x_4, \ell) \leq k\,d(x_4, x_5) + k\,d(x_5, \ell)$, d'où $d(x_5, \ell) \leq \frac{k}{1-k}\,d(x_4, x_5) = \frac{1/3}{2/3} \times 0{,}06 =$ **0,03**. Cette borne est optimale : pour $f(x) = \frac{x}{3}$ sur $\mathbb{R}$, on a $\ell = 0$ et $|x_4 - x_5| = 2|x_5|$, donc $|x_5 - \ell| = 0{,}03$.`),
    Q(6, 2, 'Reconnaître une fonction uniformément continue', 'Étudier la continuité uniforme',
      r`Laquelle de ces fonctions est uniformément continue sur $]0 ; +\infty[$ ?`,
      [r`$x \mapsto x \sin\frac{1}{x}$`, r`$x \mapsto \sin\frac{1}{x}$`, r`$x \mapsto x \sin x$`, r`$x \mapsto \ln x$`], 0,
      r`Étudiez les limites de chaque fonction en $0$ et en $+\infty$.`,
      r`Une fonction continue sur $]0 ; +\infty[$ qui a des limites finies en $0$ et en $+\infty$ est uniformément continue. Une fonction uniformément continue sur $]0 ; 1]$ a une limite finie en $0$.`,
      r`$x\sin\frac{1}{x}$ tend vers $0$ en $0$ et vers $1$ en $+\infty$ : elle se prolonge en une fonction continue sur $[0 ; +\infty]$, compact, donc elle est uniformément continue. En revanche, $\sin\frac1x$ et $\ln x$ n'ont pas de limite finie en $0$. Enfin, avec $x_n = 2\pi n$ et $y_n = 2\pi n + \frac{1}{n}$, $y_n\sin y_n - x_n\sin x_n = (2\pi n + \frac1n)\sin\frac{1}{n} \to 2\pi$ alors que $y_n - x_n \to 0$ : $x\sin x$ n'est pas uniformément continue.`),
    X(7, 3, 'Composantes connexes d\'un ensemble de symétries', 'Compter des composantes connexes',
      r`Combien de composantes connexes a l'ensemble $\{A \in \mathcal{M}_5(\mathbb{R}) : A^2 = I_5\}$ ?`, '6',
      r`Ces matrices sont diagonalisables. Quelle fonction continue ne prend qu'un nombre fini de valeurs sur cet ensemble ?`,
      r`La trace sépare les classes de similitude. Montrez ensuite que chaque classe est connexe par arcs, à l'aide de $GL_5^+(\mathbb{R})$.`,
      r`Si $A^2 = I_5$, alors $A$ est semblable à $D_p = \operatorname{diag}(I_p, -I_{5-p})$, avec $p \in \{0, \dots, 5\}$. La trace, continue, vaut $2p - 5$ : elle prend $6$ valeurs entières distinctes, donc chaque classe est ouverte et fermée dans l'ensemble. Chaque classe est connexe par arcs : si $A = PD_pP^{-1}$ avec $\det P < 0$, on remplace $P$ par $PS$, où $S = \operatorname{diag}(1, \dots, 1, -1)$ commute avec $D_p$ ; ainsi $A$ est l'image d'un élément de $GL_5^+(\mathbb{R})$, connexe par arcs, par l'application continue $P \mapsto PD_pP^{-1}$. Il y a **6** composantes.`),
    X(8, 3, 'Distance d\'une droite à une parabole', 'Démontrer une existence par compacité',
      r`Dans $\mathbb{R}^2$ euclidien, soit $\mathcal{P}$ la parabole d'équation $y = x^2$ et $\mathcal{D}$ la droite d'équation $3x - 4y = 4$. Calculez la distance de $\mathcal{P}$ à $\mathcal{D}$.`, '11/16',
      r`La distance d'un point $(x, y)$ à la droite est $\frac{|3x - 4y - 4|}{5}$.`,
      r`Pour un point de la parabole, étudiez le trinôme $4x^2 - 3x + 4$.`,
      r`Pour $M = (x, x^2) \in \mathcal{P}$, $d(M, \mathcal{D}) = \frac{|3x - 4x^2 - 4|}{5} = \frac{4x^2 - 3x + 4}{5}$, car ce trinôme a un discriminant $9 - 64 < 0$. Il tend vers $+\infty$ quand $|x| \to +\infty$ : le minimum est atteint sur un segment compact, au point où $8x = 3$. Avec $x = \frac{3}{8}$ : $4 \times \frac{9}{64} - \frac{9}{8} + 4 = \frac{9}{16} - \frac{18}{16} + \frac{64}{16} = \frac{55}{16}$. La distance vaut $\frac{55}{80} =$ **11/16**.`),
    Q(9, 3, 'Distance entre deux fermés disjoints', 'Trouver un contre-exemple topologique',
      r`Soit $F$ et $G$ deux parties fermées, non vides et disjointes de $\mathbb{R}^2$. Quelle affirmation est toujours vraie ?`,
      [r`Si $F$ est compacte, alors $d(F, G) > 0$`, r`$d(F, G) > 0$`, r`Il existe $x \in F$ et $y \in G$ tels que $d(x, y) = d(F, G)$`, r`$F + G$ est fermée`], 0,
      r`Pensez à une hyperbole et à son asymptote.`,
      r`Si $F$ est compacte, étudiez sur $F$ la fonction $x \mapsto d(x, G)$.`,
      r`La fonction $x \mapsto d(x, G)$ est continue ; si $F$ est compacte non vide, elle y atteint son minimum en un point $a$, et $d(a, G) > 0$ car $a \notin G = \overline{G}$. Les autres affirmations sont fausses : avec $F = \{xy = 1, x > 0\}$ et $G = \{y = 0\}$, la distance est nulle sans être atteinte. De plus $F + G = \{(x, y) : y > 0\}$ n'est pas fermée.`),
    Q(10, 4, 'Application dilatante d\'un compact', 'Utiliser des valeurs d\'adhérence',
      r`Soit $(K, d)$ un espace métrique compact et $f : K \to K$ (non supposée continue) telle que $d(f(x), f(y)) \geq d(x, y)$ pour tous $x, y$. Que peut-on affirmer ?`,
      [r`$f$ est une isométrie bijective de $K$`, r`$f$ est injective, mais pas toujours continue`, r`$f$ est une isométrie, mais pas toujours surjective`, r`$f$ a un point fixe`], 0,
      r`Étudiez les itérées $f^n(x)$ et $f^n(y)$ : elles ont des valeurs d'adhérence.`,
      r`Par extraction dans $K \times K$, pour tout $\varepsilon > 0$ il existe $p \geq 1$ tel que $d(f^p(x), x) \leq \varepsilon$ et $d(f^p(y), y) \leq \varepsilon$.`,
      r`Soit $x, y \in K$ et $\varepsilon > 0$. La suite $(f^n(x), f^n(y))$ du compact $K^2$ a une sous-suite convergente : il existe $n$ et $p \geq 1$ tels que $d(f^{n+p}(x), f^n(x)) \leq \varepsilon$ et $d(f^{n+p}(y), f^n(y)) \leq \varepsilon$. Comme $f^n$ augmente les distances, $d(f^p(x), x) \leq \varepsilon$ et $d(f^p(y), y) \leq \varepsilon$. Donc $d(f(x), f(y)) \leq d(f^p(x), f^p(y)) \leq d(x, y) + 2\varepsilon$, et, $\varepsilon$ étant arbitraire, $f$ est une isométrie. Elle est continue, donc $f(K)$ est compact ; il est dense, car $f^p(x) \in f(K)$ est à distance au plus $\varepsilon$ de $x$. Donc $f(K) = K$. Une rotation du cercle d'angle $\frac{\pi}{2}$ n'a pas de point fixe.`),
    X(11, 4, 'Première itérée contractante', 'Appliquer le théorème du point fixe',
      r`Sur $\mathcal{C}([0 ; 1], \mathbb{R})$ muni de la norme uniforme, on pose $(Ty)(x) = 3\displaystyle\int_0^x y(t)\,dt$. Quel est le plus petit entier $p \geq 1$ tel que $T^p$ soit une contraction ?`, '7',
      r`Calculez $T^p$ sur la fonction constante égale à $1$ et comparez avec une majoration de $T^p y$.`,
      r`La meilleure constante de Lipschitz de $T^p$ est $\frac{3^p}{p!}$.`,
      r`Par récurrence, $|T^p y(x)| \leq \frac{3^p x^p}{p!}\|y\|_\infty$, avec égalité pour $y = 1$ : la meilleure constante de Lipschitz de $T^p$ est exactement $\frac{3^p}{p!}$. On calcule $\frac{3^5}{5!} = 2{,}025$, $\frac{3^6}{6!} = \frac{729}{720} > 1$ et $\frac{3^7}{7!} = \frac{2187}{5040} < 1$. Les valeurs précédentes, $3$ ; $4{,}5$ ; $4{,}5$ ; $3{,}375$, dépassent $1$. Le plus petit entier est **7**.`),
    X(12, 4, 'Nombre de Lebesgue d\'un recouvrement', 'Utiliser un recouvrement ouvert d\'un compact',
      r`Le segment $[0 ; 1]$ est recouvert par $U = [0 ; \frac{2}{5}[$ et $V = {]\frac{1}{4} ; 1]}$, ouverts de $[0 ; 1]$. Quel est le plus grand réel $\rho$ tel que, pour tout $x \in [0 ; 1]$, la boule ouverte de $[0 ; 1]$ de centre $x$ et de rayon $\rho$ soit contenue dans $U$ ou dans $V$ ?`, '3/40',
      r`Écrivez à quelle condition sur $x$ l'intervalle $]x - \rho ; x + \rho[$ est contenu dans $U$, puis dans $V$.`,
      r`La boule est contenue dans $U$ si $x + \rho \leq \frac{2}{5}$ et dans $V$ si $x - \rho \geq \frac{1}{4}$. Quand existe-t-il un $x$ qui ne vérifie ni l'un ni l'autre ?`,
      r`Pour $\rho \leq \frac{1}{4}$, la boule de centre $x$ est contenue dans $U$ si et seulement si $x \leq \frac{2}{5} - \rho$, et dans $V$ si et seulement si $x \geq \frac{1}{4} + \rho$. Un $x$ défavorable vérifie $\frac{2}{5} - \rho < x < \frac{1}{4} + \rho$ : il en existe si et seulement si $2\rho > \frac{2}{5} - \frac{1}{4} = \frac{3}{20}$. Le plus grand $\rho$ convenable est donc $\frac{3}{40}$, soit **3/40**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-12-ds-01', title: 'Vrai ou faux justifié : topologie des espaces métriques', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Dans un espace métrique complet, l'intersection d'une suite décroissante de fermés non vides est non vide.
2. Une bijection continue d'un espace métrique compact sur un espace métrique est un homéomorphisme.
3. Si $f : \mathbb{R} \to \mathbb{R}$ transforme tout segment en un segment, alors $f$ est continue.
4. Si $D$ est une partie dénombrable de $\mathbb{R}^2$, alors $\mathbb{R}^2 \setminus D$ est connexe par arcs.
5. Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable telle que $|f'(x)| < 1$ pour tout $x$. Alors $f$ a un point fixe.
6. Si $f : X \to Y$ est uniformément continue et si $(x_n)$ est une suite de Cauchy de $X$, alors $(f(x_n))$ est de Cauchy.`,
      solution: r`**1. Faux.** Dans $\mathbb{R}$, les fermés $F_n = [n ; +\infty[$ décroissent et leur intersection est vide. (C'est vrai si les diamètres tendent vers $0$, ou si l'un des $F_n$ est compact.)

**2. Vrai.** Soit $f : K \to Y$ une telle bijection et $F$ un fermé de $K$. Alors $F$ est compact, donc $f(F)$ est compact, donc fermé dans $Y$. Or $f(F) = (f^{-1})^{-1}(F)$ : l'image réciproque par $f^{-1}$ de tout fermé est fermée, et $f^{-1}$ est continue.

**3. Faux.** Soit $f(x) = \sin\frac{1}{x}$ pour $x \neq 0$ et $f(0) = 0$. Si un segment ne contient pas $0$, $f$ y est continue et son image est un segment. S'il contient $0$ et n'est pas réduit à $\{0\}$, il contient un intervalle $]0 ; \eta]$ ou $[-\eta ; 0[$, sur lequel $f$ prend toutes les valeurs de $[-1 ; 1]$ : l'image est $[-1 ; 1]$. Enfin $f(\{0\}) = \{0\}$. Pourtant $f$ n'est pas continue en $0$.

**4. Vrai.** Soit $a \neq b$ deux points de $\mathbb{R}^2 \setminus D$. Par $a$ passe une infinité non dénombrable de droites. Deux droites distinctes passant par $a$ n'ont que $a$ en commun, et $a \notin D$ : seul un ensemble au plus dénombrable de ces droites rencontre $D$. Il existe donc une infinité de droites passant par $a$ et évitant $D$, et de même pour $b$. On choisit une telle droite $\Delta_a$, puis une droite $\Delta_b$ passant par $b$, évitant $D$ et non parallèle à $\Delta_a$. Elles se coupent en un point $c$. Les segments $[a ; c]$ et $[c ; b]$ forment un chemin dans $\mathbb{R}^2 \setminus D$.

**5. Faux.** Pour $f(x) = \sqrt{1 + x^2}$, on a $|f'(x)| = \frac{|x|}{\sqrt{1+x^2}} < 1$, mais $f(x) > |x| \geq x$ pour tout $x$ : $f$ n'a pas de point fixe. Il manque un majorant uniforme strictement inférieur à $1$.

**6. Vrai.** Soit $\varepsilon > 0$ et $\delta > 0$ tel que $d(x, y) < \delta$ entraîne $d(f(x), f(y)) < \varepsilon$. Il existe $N$ tel que $d(x_n, x_m) < \delta$ pour $n, m \geq N$ ; alors $d(f(x_n), f(x_m)) < \varepsilon$. (C'est faux si $f$ est seulement continue : $x \mapsto \frac{1}{x}$ sur $]0 ; 1]$ et $x_n = \frac{1}{n}$.)`
    },
    {
      id: 'agreg-12-ds-02', title: 'Points fixes sans contraction stricte', difficulty: 3, points: 8,
      statement: r`**Partie A.** Soit $(X, d)$ un espace métrique compact non vide et $f : X \to X$ telle que $d(f(x), f(y)) < d(x, y)$ pour tous $x \neq y$.

1. En étudiant la fonction $x \mapsto d(x, f(x))$, montrer que $f$ a un unique point fixe $a$.
2. Soit $x_0 \in X$ et $x_{n+1} = f(x_n)$. Montrer que la suite $(d(x_n, a))$ converge, puis que $x_n \to a$.
3. On prend $X = [0 ; 1]$ et $f(x) = x - \dfrac{x^2}{2}$. Vérifier les hypothèses. Pour $x_0 = 1$, montrer que $x_n \sim \dfrac{2}{n}$. En déduire que $f$ n'est pas une contraction.

**Partie B.** Soit $E$ un espace vectoriel normé, $C$ une partie compacte, **convexe** et non vide de $E$, et $f : C \to C$ une application $1$-lipschitzienne.

4. Soit $a \in C$. Pour $n \geq 1$, on pose $f_n(x) = \dfrac{1}{n}a + \left(1 - \dfrac{1}{n}\right)f(x)$. Montrer que $f_n$ a un unique point fixe, puis que $f$ a au moins un point fixe.
5. Montrer par des exemples que l'unicité peut tomber en défaut, et que l'hypothèse de convexité ne peut pas être supprimée.
6. On suppose que la norme de $E$ est euclidienne. Montrer que l'ensemble des points fixes de $f$ est convexe.`,
      solution: r`**1.** $f$ est $1$-lipschitzienne, donc continue, et $\delta : x \mapsto d(x, f(x))$ est continue sur le compact non vide $X$ : elle atteint son minimum en un point $a$. Si $f(a) \neq a$, alors $\delta(f(a)) = d(f(a), f(f(a))) < d(a, f(a)) = \delta(a)$ : contradiction. Donc $f(a) = a$. Si $b \neq a$ était un autre point fixe, on aurait $d(a, b) = d(f(a), f(b)) < d(a, b)$ : impossible.

**2.** $d(x_{n+1}, a) = d(f(x_n), f(a)) \leq d(x_n, a)$ : la suite est décroissante et positive, donc converge vers un réel $\ell \geq 0$. Soit $b$ une valeur d'adhérence de $(x_n)$, $x_{\varphi(n)} \to b$. Alors $d(b, a) = \ell$. De plus $x_{\varphi(n)+1} \to f(b)$, donc $d(f(b), a) = \ell$ aussi. Si $b \neq a$, alors $\ell = d(f(b), f(a)) < d(b, a) = \ell$ : contradiction. Donc $a$ est la seule valeur d'adhérence de $(x_n)$, et $X$ est compact : $x_n \to a$.

**3.** $f$ est croissante sur $[0 ; 1]$ (dérivée $1 - x \geq 0$), $f(0) = 0$ et $f(1) = \frac{1}{2}$ : $f(X) \subset X$. Pour $x \neq y$ dans $[0 ; 1]$, $|f(x) - f(y)| = |x - y|\left(1 - \frac{x+y}{2}\right) < |x - y|$, car $0 < x + y \leq 2$. Le point fixe est $0$, donc $x_n \to 0$ ; de plus $x_n > 0$ pour tout $n$, par récurrence, car $f(x) = x(1 - \frac{x}{2}) > 0$ sur $]0 ; 1]$. Alors
$$\frac{1}{x_{n+1}} - \frac{1}{x_n} = \frac{1}{x_n}\left(\frac{1}{1 - x_n/2} - 1\right) = \frac{1/2}{1 - x_n/2} \longrightarrow \frac{1}{2}.$$
Par le théorème de Cesàro, $\frac{1}{n x_n} \to \frac{1}{2}$, soit $x_n \sim \frac{2}{n}$. Si $f$ était contractante de rapport $k < 1$, on aurait $x_n \leq k^n$, donc $n x_n \to 0$ : contradiction.

**4.** $f_n$ est à valeurs dans $C$ par convexité, et lipschitzienne de rapport $1 - \frac{1}{n} < 1$. L'espace $C$ est compact, donc complet, et non vide : $f_n$ a un unique point fixe $x_n$. On a $x_n - f(x_n) = \frac{1}{n}(a - f(x_n))$, donc $\|x_n - f(x_n)\| \leq \frac{\operatorname{diam} C}{n} \to 0$. On extrait $x_{\varphi(n)} \to x \in C$. Par continuité de $f$, $x - f(x) = \lim (x_{\varphi(n)} - f(x_{\varphi(n)})) = 0$.

**5.** L'identité de $C$ est $1$-lipschitzienne et tous les points sont fixes. Pour la convexité : le cercle unité de $\mathbb{R}^2$ est compact, et la rotation d'angle $\frac{\pi}{2}$ est une isométrie sans point fixe sur ce cercle.

**6.** Soit $a, b$ deux points fixes et $c = (1-t)a + tb$ avec $t \in [0 ; 1]$ ; $c \in C$. On a $\|f(c) - a\| = \|f(c) - f(a)\| \leq \|c - a\| = t\|b - a\|$ et $\|f(c) - b\| \leq \|c - b\| = (1-t)\|b - a\|$. En sommant, $\|b - a\| \leq \|b - f(c)\| + \|f(c) - a\| \leq \|b - a\|$ : toutes ces inégalités sont des égalités. Pour une norme euclidienne, l'égalité dans l'inégalité triangulaire signifie que $b - f(c)$ et $f(c) - a$ sont positivement liés, donc $f(c)$ appartient au segment $[a ; b]$. Comme $\|f(c) - a\| = t\|b - a\|$, on a $f(c) = a + t(b - a) = c$. L'ensemble des points fixes est convexe.`
    },
    {
      id: 'agreg-12-ds-03', title: 'Ensemble de Cantor et courbe remplissant un carré', difficulty: 4, points: 10,
      statement: r`Soit $\Omega = \{0, 1\}^{\mathbb{N}^*}$ l'ensemble des suites $x = (x_n)_{n \geq 1}$ à valeurs dans $\{0, 1\}$. Pour $x \neq y$, on pose $\nu(x, y) = \min\{n \geq 1 : x_n \neq y_n\}$ et $d(x, y) = 2^{-\nu(x, y)}$ ; on pose $d(x, x) = 0$.

**Partie A**
1. Montrer que $d(x, z) \leq \max(d(x, y), d(y, z))$ pour tous $x, y, z$, et que $d$ est une distance.
2. Montrer que $(\Omega, d)$ est compact.
3. Montrer que les seules parties connexes non vides de $\Omega$ sont les singletons.

**Partie B.** Pour $x \in \Omega$, soit $\varphi(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{2x_n}{3^n}$, et $K = \varphi(\Omega)$.
4. Montrer que, si $\nu(x, y) = N$, alors $3^{-N} \leq |\varphi(x) - \varphi(y)| \leq 3^{-N+1}$. En déduire que $\varphi$ est un homéomorphisme de $\Omega$ sur $K$.
5. Montrer que $K$ est un compact non dénombrable de $[0 ; 1]$, d'intérieur vide et sans point isolé.

**Partie C**
6. Montrer que $\psi : x \mapsto \displaystyle\sum_{n=1}^{+\infty} \frac{x_n}{2^n}$ est une surjection continue de $\Omega$ sur $[0 ; 1]$. En déduire une surjection continue de $K$ sur $[0 ; 1]^2$.
7. Soit $g : K \to \mathbb{R}^2$ continue. On prolonge $g$ à $[0 ; 1]$ en une application $G$ affine sur (l'adhérence de) chaque composante connexe de $[0 ; 1] \setminus K$. Montrer que $G$ est continue. En déduire une surjection continue de $[0 ; 1]$ sur $[0 ; 1]^2$.
8. Existe-t-il une bijection continue de $[0 ; 1]$ sur $[0 ; 1]^2$ ?`,
      solution: r`**1.** Si deux des trois points sont égaux, l'inégalité est claire. Sinon, soit $m = \min(\nu(x, y), \nu(y, z))$. Pour $n < m$, $x_n = y_n = z_n$, donc $\nu(x, z) \geq m$ et $d(x, z) \leq 2^{-m} = \max(d(x, y), d(y, z))$. L'inégalité triangulaire en résulte ; la symétrie et la séparation sont évidentes.

**2.** Remarque : $x^{(k)} \to x$ si et seulement si, pour tout $N$, les $N$ premiers termes de $x^{(k)}$ sont ceux de $x$ pour $k$ assez grand. Soit $(x^{(k)})_k$ une suite de $\Omega$. Une infinité de ses termes ont la même première composante $a_1$ ; parmi ceux-là, une infinité ont la même deuxième composante $a_2$, etc. On construit ainsi $a \in \Omega$ et des indices $k_1 < k_2 < \cdots$ tels que $x^{(k_N)}$ ait pour $N$ premiers termes $a_1, \dots, a_N$. Donc $d(x^{(k_N)}, a) \leq 2^{-N-1} \to 0$.

**3.** Un singleton est connexe. Soit $A$ contenant $x \neq y$ et $N = \nu(x, y)$. L'application $z \mapsto z_N$ est continue de $\Omega$ dans $\{0, 1\}$ (elle est constante sur toute boule de rayon $2^{-N}$) et non constante sur $A$ : $A$ n'est pas connexe.

**4.** Par symétrie, on peut supposer $x_N = 1$ et $y_N = 0$. Alors $\varphi(x) - \varphi(y) = \frac{2}{3^N} + \sum_{n > N} \frac{2(x_n - y_n)}{3^n}$, et la dernière somme est comprise entre $-3^{-N}$ et $3^{-N}$, car $\sum_{n > N} 2 \cdot 3^{-n} = 3^{-N}$. D'où l'encadrement $3^{-N} \leq \varphi(x) - \varphi(y) \leq 3^{-N+1}$. La minoration donne l'injectivité. La majoration donne la continuité : si $d(x^{(k)}, x) \to 0$, alors $\nu(x^{(k)}, x) \to +\infty$ dès que $x^{(k)} \neq x$, et $|\varphi(x^{(k)}) - \varphi(x)| \to 0$. L'application $\varphi$ est une bijection continue du compact $\Omega$ sur $K$ : c'est un homéomorphisme.

**5.** $K$ est compact comme image continue d'un compact, et $0 \leq \varphi(x) \leq \sum 2 \cdot 3^{-n} = 1$. Il est en bijection avec $\Omega$, non dénombrable (argument diagonal). Les parties connexes de $K$ sont les images par $\varphi$ de celles de $\Omega$ : ce sont des singletons, donc $K$ ne contient aucun intervalle non réduit à un point et son intérieur est vide. Enfin, si $x \in \Omega$, la suite $x^{(k)}$ obtenue en changeant le $k$-ième terme de $x$ est formée d'éléments distincts de $x$ et tend vers $x$ : $\Omega$ n'a pas de point isolé, donc $K$ non plus.

**6.** Si $\nu(x, y) = N$, alors $|\psi(x) - \psi(y)| \leq \sum_{n \geq N} 2^{-n} = 2^{-N+1} = 2d(x, y)$ : $\psi$ est continue. Elle est surjective, car tout réel de $[0 ; 1]$ a un développement binaire (et $1 = \sum_{n \geq 1} 2^{-n}$). L'application $\theta : \Omega \to \Omega \times \Omega$, $\theta(x) = \big((x_{2n-1})_{n \geq 1}, (x_{2n})_{n \geq 1}\big)$ est bijective, et continue car chaque composante de $\theta(x)$ dépend d'un nombre fini de termes de $x$ à un rang donné. Donc $g : K \to [0 ; 1]^2$, $g = (\psi \times \psi) \circ \theta \circ \varphi^{-1}$ est une surjection continue.

**7.** $K$ contient $0 = \varphi(0, 0, \dots)$ et $1 = \varphi(1, 1, \dots)$. L'ouvert $[0 ; 1] \setminus K$ de $\mathbb{R}$ est donc réunion disjointe d'intervalles $]a ; b[$ avec $a, b \in K$. Le prolongement $G$ est continu en tout point de $[0 ; 1] \setminus K$. Soit $t_0 \in K$, $t_0 < 1$ ; étudions la continuité à droite, la continuité à gauche étant analogue. Si $t_0$ est l'extrémité gauche d'un intervalle $]a ; b[$ du complémentaire, $G$ est affine sur $[a ; b]$ et le résultat est clair. Sinon, soit $\varepsilon > 0$ et $\eta > 0$ tel que $\|g(t) - g(t_0)\| \leq \varepsilon$ pour tout $t \in K$ vérifiant $|t - t_0| < \eta$. Il existe $c \in K$ tel que $t_0 < c < t_0 + \eta$. Soit $t \in [t_0 ; c]$. Si $t \in K$, $\|G(t) - G(t_0)\| \leq \varepsilon$. Sinon, $t$ appartient à un intervalle $]a ; b[$ du complémentaire, avec $t_0 \leq a < b \leq c$ ; $G(t)$ appartient au segment $[g(a), g(b)]$, contenu dans la boule fermée de centre $g(t_0)$ et de rayon $\varepsilon$, qui est convexe. Donc $G$ est continue à droite en $t_0$.

Avec la fonction $g$ de la question 6, $G$ est à valeurs dans $[0 ; 1]^2$, car ce carré est convexe et contient les images des extrémités des intervalles. Elle est surjective puisque $g$ l'est déjà.

**8.** Non. Ce serait un homéomorphisme, car $[0 ; 1]$ est compact. En retirant $\frac{1}{2}$ à $[0 ; 1]$, on obtient un espace non connexe, alors que le carré privé d'un point quelconque est connexe par arcs. Une courbe continue qui remplit le carré passe donc plusieurs fois par certains points. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    1: [
      r`L'ensemble des valeurs d'adhérence d'une suite est toujours fermé. Regardez aussi les termes $u_{p^2 - 1}$.`,
      r`C'est la limite de la sous-suite $(u_{p^2})$. Que se passe-t-il pour les entiers compris entre $p^2$ et $(p + 1)^2$ ?`,
      r`Ces deux nombres conviennent, mais la suite va de l'un vers l'autre par pas de plus en plus petits : que se passe-t-il entre les deux ?`
    ],
    6: [
      r`Une fonction uniformément continue sur $]0 ; 1]$ a une limite finie en $0$. Est-ce le cas ici ?`,
      r`Comparez les valeurs en $2\pi n$ et en $2\pi n + \frac1n$ : leur écart tend-il vers $0$ ?`,
      r`Une fonction uniformément continue est bornée sur $]0 ; 1]$. Que fait $\ln x$ quand $x \to 0$ ?`
    ],
    9: [
      r`Une branche d'hyperbole et son asymptote sont deux fermés disjoints : quelle est leur distance ?`,
      r`Pensez à une branche d'hyperbole et à son asymptote : la distance de ces deux fermés est-elle atteinte ?`,
      r`Avec $F = \{xy = 1, x > 0\}$ et l'axe des abscisses pour $G$, on trouve $F + G = \{y > 0\}$ : est-ce un fermé ?`
    ],
    10: [
      r`Par compacité, on peut choisir $p \geq 1$ tel que $f^p(x)$ et $f^p(y)$ soient très proches de $x$ et de $y$. Que dire alors de $d(f(x), f(y))$ ?`,
      r`Si un point $a$ n'était pas dans le compact $f(K)$, les itérés $f^n(a)$ resteraient à une distance mutuelle minorée. Est-ce possible dans un compact ?`,
      r`Une rotation d'un quart de tour conserve les distances sur un cercle. A-t-elle un point fixe sur ce cercle ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
