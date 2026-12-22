/**
 * Cours L3-MET : espaces métriques et espaces vectoriels normés. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-MET'] = {
    title: r`L3-MET : Espaces métriques et Espaces vectoriels normés`,
    domain: 'Topologie',
    intro: r`Dire que $x_n$ tend vers $\ell$ dans $\mathbb{R}$, c'est dire que $|x_n - \ell|$ tend vers $0$. Pour des vecteurs, des matrices ou des fonctions, il suffit de remplacer $|x_n - \ell|$ par une **distance**.

**La question du chapitre :** que reste-t-il de l'analyse de $\mathbb{R}$ (limites, continuité, suites de Cauchy) quand on ne connaît que la distance entre deux points ? Presque tout. Mais il faut se méfier de quelques habitudes, surtout en dimension infinie.`,
    prerequis: [
      { id: 'L1-SUI', pour: 'limites de suites réelles, suites de Cauchy' },
      { id: 'L1-REL', pour: 'borne supérieure, intervalles, densité de $\\mathbb{Q}$' },
      { id: 'L1-EV1', pour: 'espaces vectoriels, dimension finie' }
    ],
    objectives: [
      r`Vérifier qu'une application est une distance ou une norme.`,
      r`Montrer qu'une partie est ouverte, fermée, dense, ou qu'elle ne l'est pas.`,
      r`Déterminer l'adhérence, l'intérieur et la frontière d'une partie.`,
      r`Caractériser la continuité par les suites et par les images réciproques.`,
      r`Utiliser les suites de Cauchy et reconnaître un espace complet.`,
      r`Comparer deux normes et prouver qu'elles ne sont pas équivalentes.`,
      r`Montrer qu'une application linéaire est continue et calculer sa norme.`
    ],
    keyPoints: [
      {
        title: r`1. Distances et normes`,
        content: r`:::definition Distance
Une **distance** sur un ensemble $E$ est une application $d : E \times E \to [0 ; +\infty[$ telle que, pour tous $x, y, z$ :
1. $d(x, y) = 0$ si et seulement si $x = y$ ;
2. $d(x, y) = d(y, x)$ ;
3. $d(x, z) \le d(x, y) + d(y, z)$ (**inégalité triangulaire**).

$(E, d)$ est alors un **espace métrique**.
:::

Dans un espace vectoriel, on peut aussi mesurer la « longueur » d'un vecteur.

:::definition Norme
Une **norme** sur un espace vectoriel $E$ (réel ou complexe) est une application $x \mapsto \|x\|$, à valeurs dans $[0 ; +\infty[$, telle que :
1. $\|x\| = 0$ si et seulement si $x = 0$ ;
2. $\|\lambda x\| = |\lambda|\,\|x\|$ ;
3. $\|x + y\| \le \|x\| + \|y\|$.

Une norme définit une distance : $d(x, y) = \|x - y\|$.
:::

:::exemple Les trois normes usuelles de $\mathbb{R}^n$
$$\begin{aligned}\|x\|_1 &= \sum_i |x_i|, \\ \|x\|_2 &= \sqrt{\sum_i x_i^2}, \\ \|x\|_\infty &= \max_i |x_i|.\end{aligned}$$
Pour $x = (3 ; -4)$ : $\|x\|_1 = 7$, $\|x\|_2 = \sqrt{9 + 16} = 5$ et $\|x\|_\infty = 4$.
:::

L'ensemble des vecteurs de norme $1$ dépend de la norme choisie :

<svg class="geo-svg-figure" viewBox="0 0 370 240" width="370" height="240" style="width:100%; max-width:370px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les sphères unités de trois normes de R², toutes centrées à l’origine et passant par (1, 0) et (0, 1) : un losange pour la norme 1, contenu dans le cercle de la norme 2, lui-même contenu dans le carré de la norme infinie." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><defs><marker id="met-ax" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="12" y1="120" x2="238" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#met-ax)"/><line x1="125" y1="232" x2="125" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#met-ax)"/><polygon points="210,35 40,35 40,205 210,205" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><circle cx="125" cy="120" r="85" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><polygon points="210,120 125,35 40,120 125,205" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="258" y1="75" x2="284" y2="75" stroke="var(--fig-vert, #047857)" stroke-width="2.6"/><text x="292" y="80" fill="var(--text-main, #0f172a)" text-anchor="start">norme ∞</text><line x1="258" y1="120" x2="284" y2="120" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><text x="292" y="125" fill="var(--text-main, #0f172a)" text-anchor="start">norme 2</text><line x1="258" y1="165" x2="284" y2="165" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><text x="292" y="170" fill="var(--text-main, #0f172a)" text-anchor="start">norme 1</text><text x="219" y="137" fill="var(--text-main, #0f172a)" text-anchor="start">1</text><text x="132" y="28" fill="var(--text-main, #0f172a)" text-anchor="start">1</text></g></svg>

:::exemple Des fonctions et des ensembles quelconques
• Sur les fonctions continues sur $[0 ; 1]$ : $\|f\|_\infty = \sup |f|$ et $\|f\|_1 = \displaystyle\int_0^1 |f(t)|\,dt$ sont deux normes.
• Sur un ensemble quelconque, la **distance discrète** vaut $1$ entre deux points différents et $0$ sinon.
:::

:::propriete Inégalité triangulaire renversée
$|d(x, z) - d(y, z)| \le d(x, y)$. Pour une norme : $\big|\|x\| - \|y\|\big| \le \|x - y\|$.
:::

:::demonstration
$d(x, z) \le d(x, y) + d(y, z)$ donne $d(x, z) - d(y, z) \le d(x, y)$. En échangeant $x$ et $y$, on obtient l'autre inégalité.
:::

:::question $N(x) = |x_1|$ est-elle une norme sur $\mathbb{R}^2$ ?
Non. $N((0 ; 1)) = 0$ alors que $(0 ; 1)$ n'est pas le vecteur nul. Les deux autres axiomes sont pourtant vérifiés.
:::`
      },
      {
        title: r`2. Boules, ouverts et fermés`,
        content: r`:::definition Boules
Pour $x \in E$ et $\rho > 0$ :
• la **boule ouverte** est $B(x, \rho) = \{y \in E \mid d(x, y) < \rho\}$ ;
• la **boule fermée** est $B_f(x, \rho) = \{y \in E \mid d(x, y) \le \rho\}$ ;
• la **sphère** est $S(x, \rho) = \{y \in E \mid d(x, y) = \rho\}$.
:::

:::idee
Une partie est ouverte si, autour de chacun de ses points, il reste un peu de place : on peut bouger légèrement dans toutes les directions sans en sortir.
:::

:::definition Ouvert et fermé
• $U \subset E$ est **ouvert** si, pour tout $x \in U$, il existe $\rho > 0$ tel que $B(x, \rho) \subset U$.
• $F \subset E$ est **fermé** si son complémentaire $E \setminus F$ est ouvert.
:::

:::propriete
Une boule ouverte est un ouvert. Une boule fermée est un fermé.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 205" width="380" height="205" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une boule ouverte de centre x et de rayon r. Un point y de cette boule est le centre d’une boule plus petite, de rayon r moins la distance de x à y, entièrement contenue dans la grande." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><circle cx="110" cy="105" r="85" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-dasharray="7 5"/><line x1="110" y1="105" x2="41.9" y2="155.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="84" y="141" fill="var(--text-main, #0f172a)" text-anchor="middle">r</text><circle cx="148" cy="77" r="37.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-dasharray="5 4"/><circle cx="110" cy="105" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="148" cy="77" r="3.5" fill="var(--fig-rouge, #dc2626)"/><text x="100" y="97" fill="var(--text-main, #0f172a)" text-anchor="middle">x</text><text x="159" y="92" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">y</text><text x="215" y="75" fill="var(--fig-bleu, #2563eb)" text-anchor="start">Grand cercle : B(x, r)</text><text x="215" y="105" fill="var(--fig-rouge, #dc2626)" text-anchor="start">Petit cercle : boule de</text><text x="215" y="125" fill="var(--fig-rouge, #dc2626)" text-anchor="start">centre y et de rayon</text><text x="215" y="145" fill="var(--fig-rouge, #dc2626)" text-anchor="start">r − d(x, y)</text></g></svg>

:::demonstration Boule ouverte
1. Soit $y \in B(x, r)$. On pose $\rho = r - d(x, y)$, qui est strictement positif.
2. Si $z \in B(y, \rho)$, alors $d(x, z) \le d(x, y) + d(y, z) < d(x, y) + \rho = r$.
3. Donc $B(y, \rho) \subset B(x, r)$.
:::

:::propriete Opérations
• Toute **réunion** d'ouverts est un ouvert. Toute intersection **finie** d'ouverts est un ouvert.
• Toute **intersection** de fermés est un fermé. Toute réunion **finie** de fermés est un fermé.
:::

:::contre-exemple Pourquoi « finie » ?
Les intervalles $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ sont ouverts. Leur intersection pour tous les $n \ge 1$ est $\{0\}$, qui n'est pas ouvert dans $\mathbb{R}$.
:::

:::exemple Dans $\mathbb{R}$
• $]0 ; 1[$ est ouvert, $[0 ; 1]$ est fermé.
• $[0 ; 1[$ n'est ni ouvert (il n'y a pas de place à gauche de $0$) ni fermé.
• $\varnothing$ et $\mathbb{R}$ sont à la fois ouverts et fermés.
:::

:::remarque Se placer dans une partie
Une partie $A$ de $E$ est elle-même un espace métrique, avec la même distance : c'est la **distance induite**. Le mot « ouvert » dépend alors de l'espace où l'on travaille. Par exemple, $[0 ; 1[$ est ouvert **dans** $[0 ; 2]$. Les ouverts de $A$ sont exactement les $U \cap A$, avec $U$ ouvert de $E$.
:::

:::question Avec la distance discrète, quelles sont les parties ouvertes ?
Toutes. En effet, $B\left(x, \frac{1}{2}\right) = \{x\}$, donc tout point d'une partie $A$ a une boule contenue dans $A$. Par passage au complémentaire, toutes les parties sont aussi fermées.
:::`
      },
      {
        title: r`3. Suites convergentes et fermés`,
        content: r`:::definition
Une suite $(x_n)$ de $E$ **converge** vers $\ell \in E$ si $d(x_n, \ell) \to 0$. La limite, si elle existe, est unique.

Une **valeur d'adhérence** de $(x_n)$ est la limite d'une suite extraite $(x_{\varphi(n)})$.
:::

:::exemple Convergence dans $\mathbb{R}^p$
Avec la norme $\|\cdot\|_\infty$, une suite de vecteurs converge si et seulement si chaque coordonnée converge. Ainsi, $\left(\frac{1}{n} ; \frac{n}{n+1}\right) \to (0 ; 1)$.
:::

Pour montrer qu'une partie est fermée, les suites sont souvent plus commodes que les boules.

:::theoreme Caractérisation des fermés par les suites
$F$ est fermé si et seulement si toute suite d'éléments de $F$ qui converge dans $E$ a sa limite dans $F$.
:::

:::demonstration
1. **Sens direct.** Soit $F$ fermé et $x_n \in F$ avec $x_n \to \ell$. Supposons $\ell \notin F$. Le complémentaire de $F$ est ouvert, donc il contient une boule $B(\ell, \rho)$.
2. À partir d'un certain rang, $x_n \in B(\ell, \rho)$. Donc $x_n \notin F$ : c'est une contradiction.
3. **Réciproque.** Supposons $F$ non fermé. Son complémentaire n'est pas ouvert : il contient un point $\ell$ dont aucune boule $B\left(\ell, \frac{1}{n}\right)$ n'évite $F$.
4. On choisit $x_n \in F \cap B\left(\ell, \frac{1}{n}\right)$. Alors $x_n \to \ell$ et $\ell \notin F$ : la propriété des suites est fausse.
:::

:::exemple
$]0 ; 1]$ n'est pas fermé dans $\mathbb{R}$ : la suite $\left(\frac{1}{n}\right)$ est à valeurs dans $]0 ; 1]$, mais sa limite $0$ n'y est pas.
:::

:::question $\mathbb{Z}$ est-il fermé dans $\mathbb{R}$ ?
Oui. Une suite d'entiers qui converge est constante à partir d'un certain rang, car deux entiers distincts sont à distance au moins $1$. Sa limite est donc un entier.
:::`
      },
      {
        title: r`4. Intérieur, adhérence, frontière, densité`,
        content: r`Une partie quelconque $A$ n'est ni ouverte ni fermée. On l'encadre par le plus grand ouvert qu'elle contient et le plus petit fermé qui la contient.

:::definition
• L'**intérieur** $\mathring{A}$ est le plus grand ouvert contenu dans $A$ : $x \in \mathring{A}$ si une boule de centre $x$ est contenue dans $A$.
• L'**adhérence** $\overline{A}$ est le plus petit fermé qui contient $A$.
• La **frontière** de $A$ est $\partial A = \overline{A} \setminus \mathring{A}$.
:::

:::propriete Reconnaître un point adhérent
Les trois affirmations suivantes sont équivalentes :
• $x \in \overline{A}$ ;
• toute boule ouverte de centre $x$ rencontre $A$ ;
• $x$ est la limite d'une suite d'éléments de $A$.
:::

:::exemple $A = {]0 ; 1]} \cup \{2\}$ dans $\mathbb{R}$
• $\mathring{A} = {]0 ; 1[}$ : autour de $1$ ou de $2$, toute boule sort de $A$.
• $\overline{A} = [0 ; 1] \cup \{2\}$ : on ajoute $0$, limite de $\left(\frac{1}{n}\right)$.
• $\partial A = \{0 ; 1 ; 2\}$.
:::

:::definition Point isolé et partie dense
• $a \in A$ est **isolé** dans $A$ s'il existe $\rho > 0$ tel que $B(a, \rho) \cap A = \{a\}$. Dans l'exemple, $2$ est un point isolé.
• $A$ est **dense** dans $E$ si $\overline{A} = E$ : on peut approcher tout point de $E$ par des points de $A$.
:::

:::exemple $\mathbb{Q}$ dans $\mathbb{R}$
Tout intervalle ouvert non vide contient un rationnel et un irrationnel. Donc $\overline{\mathbb{Q}} = \mathbb{R}$ et $\mathring{\mathbb{Q}} = \varnothing$. La frontière de $\mathbb{Q}$ est $\mathbb{R}$ tout entier.
:::

:::definition Distance à une partie
Pour $A$ non vide, $d(x, A) = \inf\{d(x, a) \mid a \in A\}$. On a $d(x, A) = 0$ si et seulement si $x \in \overline{A}$.
:::

:::attention Boule fermée et adhérence de la boule ouverte
Dans un espace normé non réduit à $\{0\}$, l'adhérence de $B(x, \rho)$ est $B_f(x, \rho)$. C'est faux dans un espace métrique quelconque. Pour la distance discrète sur un ensemble $E$ d'au moins deux points, $B(x, 1) = \{x\}$ est fermée, alors que $B_f(x, 1) = E$.
:::

:::question Quelle est la frontière de $A = \left\{\frac{1}{n} \mid n \ge 1\right\}$ ?
Aucun intervalle n'est contenu dans $A$, donc $\mathring{A} = \varnothing$. L'adhérence est $A \cup \{0\}$. La frontière est donc $A \cup \{0\}$.
:::`
      },
      {
        title: r`5. Applications continues`,
        content: r`:::definition
Soit $f : E \to F$ entre deux espaces métriques. $f$ est **continue en $a$** si, pour tout $\varepsilon > 0$, il existe $\eta > 0$ tel que
$$d(x, a) < \eta \implies d(f(x), f(a)) < \varepsilon.$$
$f$ est **continue** si elle est continue en tout point.
:::

:::theoreme Trois façons de dire « continue »
Les affirmations suivantes sont équivalentes :
1. $f$ est continue sur $E$ ;
2. si $x_n \to a$ dans $E$, alors $f(x_n) \to f(a)$ dans $F$ ;
3. l'image **réciproque** de tout ouvert de $F$ est un ouvert de $E$.

On peut remplacer « ouvert » par « fermé » dans le point 3.
:::

:::demonstration
1. **De 1 à 2.** Soit $\varepsilon > 0$ et $\eta$ associé. À partir d'un certain rang, $d(x_n, a) < \eta$, donc $d(f(x_n), f(a)) < \varepsilon$.
2. **De 2 à 3.** On raisonne avec les fermés. Soit $G$ fermé de $F$ et $x_n \in f^{-1}(G)$ avec $x_n \to a$. Alors $f(x_n) \in G$ et $f(x_n) \to f(a)$, donc $f(a) \in G$. Ainsi $f^{-1}(G)$ est fermé.
3. On passe aux ouverts par complémentaire : $f^{-1}(F \setminus G) = E \setminus f^{-1}(G)$.
4. **De 3 à 1.** Soit $\varepsilon > 0$. L'ensemble $f^{-1}\big(B(f(a), \varepsilon)\big)$ est un ouvert qui contient $a$. Il contient donc une boule $B(a, \eta)$ : c'est la définition de la continuité en $a$.
:::

:::exemple Reconnaître un ouvert sans calcul
$U = \{(x ; y) \in \mathbb{R}^2 \mid xy > 1\}$ est l'image réciproque de l'ouvert $]1 ; +\infty[$ par la fonction continue $(x ; y) \mapsto xy$. Donc $U$ est ouvert.
:::

:::attention
L'image **directe** d'un ouvert par une fonction continue n'est pas toujours ouverte : $x \mapsto x^2$ envoie $]-1 ; 1[$ sur $[0 ; 1[$.
:::

:::definition Trois niveaux de régularité
• $f$ est **$k$-lipschitzienne** si $d(f(x), f(y)) \le k\,d(x, y)$ pour tous $x, y$.
• $f$ est **uniformément continue** si, dans la définition de la continuité, $\eta$ peut être choisi indépendamment du point $a$.
:::

$$\begin{aligned}&\text{lipschitzienne} \\ &\Rightarrow \text{uniformément continue} \\ &\Rightarrow \text{continue}\end{aligned}$$

:::definition Homéomorphisme
Un **homéomorphisme** est une bijection continue dont la réciproque est continue. Deux espaces homéomorphes ont les mêmes propriétés pour tout ce qui ne dépend que des ouverts.
:::

:::exemple
$x \mapsto \tan\left(\frac{\pi x}{2}\right)$ est un homéomorphisme de $]-1 ; 1[$ sur $\mathbb{R}$.
:::

:::remarque Espace produit
Sur $E \times F$, on utilise par exemple $d\big((x, y), (x', y')\big) = \max\big(d(x, x'), d(y, y')\big)$. Une suite $(x_n, y_n)$ converge si et seulement si $(x_n)$ et $(y_n)$ convergent. Une application à valeurs dans $E \times F$ est continue si et seulement si ses deux composantes le sont.
:::

:::question Deux fonctions continues $f$ et $g$ de $\mathbb{R}$ dans $\mathbb{R}$ sont égales sur $\mathbb{Q}$. Sont-elles égales partout ?
Oui. Soit $x \in \mathbb{R}$ et $(q_n)$ une suite de rationnels qui tend vers $x$. Alors $f(x) = \lim f(q_n) = \lim g(q_n) = g(x)$. Le même argument vaut pour toute partie dense.
:::`
      },
      {
        title: r`6. Suites de Cauchy et espaces complets`,
        content: r`Peut-on prouver qu'une suite converge sans connaître sa limite ? Dans certains espaces, oui : il suffit que ses termes se rapprochent les uns des autres.

:::definition
• $(x_n)$ est une **suite de Cauchy** si, pour tout $\varepsilon > 0$, il existe $N$ tel que $d(x_p, x_q) < \varepsilon$ pour tous $p, q \ge N$.
• $E$ est **complet** si toute suite de Cauchy de $E$ converge dans $E$.
:::

Toute suite convergente est de Cauchy, et toute suite de Cauchy est bornée. La réciproque du premier point est justement la propriété de complétude.

:::exemple
• $\mathbb{R}$ et $\mathbb{R}^n$ sont complets.
• $\mathbb{Q}$ ne l'est pas : les valeurs approchées $1$ ; $1{,}4$ ; $1{,}41$ ; $1{,}414$ ; … de $\sqrt{2}$ forment une suite de Cauchy de $\mathbb{Q}$, sans limite dans $\mathbb{Q}$.
:::

:::theoreme
Une suite de Cauchy qui a une valeur d'adhérence $\ell$ converge vers $\ell$.
:::

:::demonstration
1. Soit $\varepsilon > 0$. Comme la suite est de Cauchy, il existe $N$ tel que $d(x_p, x_q) < \frac{\varepsilon}{2}$ pour $p, q \ge N$.
2. Soit $(x_{\varphi(n)})$ une suite extraite de limite $\ell$. On choisit $n \ge N$ tel que $d(x_{\varphi(n)}, \ell) < \frac{\varepsilon}{2}$. On a $\varphi(n) \ge n \ge N$.
3. Pour tout $p \ge N$ :
$$\begin{aligned}d(x_p, \ell) &\le d(x_p, x_{\varphi(n)}) + d(x_{\varphi(n)}, \ell) \\ &< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.\end{aligned}$$
4. Donc $x_p \to \ell$.
:::

:::theoreme Complet et fermé
1. Une partie **fermée** d'un espace **complet** est complète.
2. Une partie **complète** d'un espace métrique quelconque est fermée.
:::

:::demonstration
1. Soit $F$ fermé dans $E$ complet, et $(x_n)$ une suite de Cauchy de $F$. Elle converge vers un $\ell \in E$, car $E$ est complet. Comme $F$ est fermé, $\ell \in F$.
2. Soit $A$ complète et $a_n \in A$ avec $a_n \to x \in E$. La suite $(a_n)$ converge, donc elle est de Cauchy. Elle a donc une limite $a \in A$. Par unicité de la limite, $x = a \in A$.
:::

:::exemple
$[0 ; 1]$ est complet, car il est fermé dans $\mathbb{R}$. $]0 ; 1]$ n'est pas complet : $\left(\frac{1}{n}\right)$ y est de Cauchy, mais n'y converge pas.
:::

:::question $\mathbb{R}$ et $]-1 ; 1[$ sont homéomorphes. Sont-ils tous les deux complets ?
Non : $\mathbb{R}$ est complet, $]-1 ; 1[$ ne l'est pas, car il n'est pas fermé. La complétude dépend de la **distance**, pas seulement des ouverts.
:::`
      },
      {
        title: r`7. Comparer deux normes`,
        content: r`Changer de norme change la forme des boules. Cela change-t-il les limites ?

:::definition Normes équivalentes
Deux normes $N_1$ et $N_2$ sur $E$ sont **équivalentes** s'il existe $\alpha, \beta > 0$ tels que, pour tout $x \in E$ :
$$\alpha N_1(x) \le N_2(x) \le \beta N_1(x).$$
:::

Deux normes équivalentes ont les mêmes suites convergentes, les mêmes suites de Cauchy et les mêmes ouverts.

:::exemple Sur $\mathbb{R}^n$
$$\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le n\,\|x\|_\infty.$$
Sur la figure de la partie 1, ces inégalités se voient : le losange est dans le disque, et le disque est dans le carré.
:::

:::demonstration
1. Si $|x_j|$ est la plus grande des $|x_i|$, alors $\|x\|_\infty^2 = x_j^2 \le \sum x_i^2 = \|x\|_2^2$.
2. En développant, $\left(\sum |x_i|\right)^2 \ge \sum x_i^2$, donc $\|x\|_2 \le \|x\|_1$.
3. Chaque $|x_i|$ est inférieur ou égal à $\|x\|_\infty$, donc $\|x\|_1 \le n\,\|x\|_\infty$.
:::

:::theoreme Dimension finie
Sur un espace vectoriel de **dimension finie**, toutes les normes sont équivalentes.
:::

La démonstration utilise la compacité : elle est au chapitre L3-CMP.

:::corollaire
• Tout espace normé de dimension finie est complet.
• Tout sous-espace de dimension finie d'un espace normé est fermé.
:::

:::contre-exemple En dimension infinie
Sur les fonctions continues sur $[0 ; 1]$, soit $f_n(t) = t^n$. Alors $\|f_n\|_\infty = 1$ et $\|f_n\|_1 = \dfrac{1}{n + 1}$. La suite $(f_n)$ tend vers $0$ pour $\|\cdot\|_1$, mais pas pour $\|\cdot\|_\infty$. Ces deux normes ne sont pas équivalentes.
:::

:::question Pour montrer que $x_n \to 0$ dans $\mathbb{R}^3$, peut-on choisir la norme ?
Oui. La dimension est finie, donc toutes les normes donnent les mêmes limites. On choisit la plus commode, souvent $\|\cdot\|_\infty$.
:::`
      },
      {
        title: r`8. Applications linéaires continues`,
        content: r`Entre espaces normés, une application linéaire est continue dès qu'elle ne « dilate » pas trop les vecteurs.

:::theoreme
Soit $u : E \to F$ linéaire entre deux espaces normés. Les affirmations suivantes sont équivalentes :
1. $u$ est continue ;
2. $u$ est continue en $0$ ;
3. il existe $M \ge 0$ tel que $\|u(x)\| \le M\|x\|$ pour tout $x \in E$ ;
4. $u$ est lipschitzienne.
:::

:::demonstration
1. **De 1 à 2** : c'est évident.
2. **De 2 à 3.** Il existe $\eta > 0$ tel que $\|x\| \le \eta$ entraîne $\|u(x)\| \le 1$. Pour $x \neq 0$, le vecteur $\eta\,\dfrac{x}{\|x\|}$ est de norme $\eta$. Donc $\left\|u\left(\eta\,\dfrac{x}{\|x\|}\right)\right\| \le 1$, soit $\|u(x)\| \le \dfrac{1}{\eta}\|x\|$.
3. **De 3 à 4.** Par linéarité, $\|u(x) - u(y)\| = \|u(x - y)\| \le M\|x - y\|$.
4. **De 4 à 1** : toute application lipschitzienne est continue.
:::

:::definition Norme subordonnée
Si $u$ est linéaire et continue, sa **norme** est la plus petite constante $M$ possible :
$$\|u\| = \sup_{x \neq 0} \frac{\|u(x)\|}{\|x\|} = \sup_{\|x\| \le 1} \|u(x)\|.$$
:::

:::propriete
C'est une norme sur l'espace $\mathcal{L}_c(E, F)$ des applications linéaires continues. De plus, $\|v \circ u\| \le \|v\|\,\|u\|$.

Si $E$ est de dimension finie, **toute** application linéaire de $E$ dans $F$ est continue.
:::

:::propriete Deux formules pour une matrice $A = (a_{ij})$
• Pour la norme $\|\cdot\|_\infty$ : $\|A\|_\infty$ est la plus grande somme $\sum_j |a_{ij}|$ sur une **ligne**.
• Pour la norme $\|\cdot\|_1$ : $\|A\|_1$ est la plus grande somme $\sum_i |a_{ij}|$ sur une **colonne**.
:::

:::exemple
Pour $A = \begin{pmatrix} 2 & -2 \\ -3 & -4 \end{pmatrix}$ : les lignes donnent $4$ et $7$, donc $\|A\|_\infty = 7$. Les colonnes donnent $5$ et $6$, donc $\|A\|_1 = 6$.
:::

:::contre-exemple Une application linéaire non continue
Sur $\mathbb{R}[X]$ muni de $\|P\| = \sup_{[0 ; 1]} |P|$, soit $u(P) = P'(1)$. Avec $P = X^n$, on a $\|P\| = 1$ et $u(P) = n$. Aucune constante $M$ ne convient : $u$ n'est pas continue.
:::

:::question Pour calculer $\|u\|$, pourquoi ne suffit-il pas de trouver $M$ tel que $\|u(x)\| \le M\|x\|$ ?
On obtient seulement $\|u\| \le M$. Il faut encore montrer que $M$ est le meilleur : soit avec un vecteur qui donne l'égalité, soit avec une suite de vecteurs pour laquelle le rapport tend vers $M$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Montrer qu\'une partie est ouverte ou fermée',
        example: r`Dans $\mathbb{R}^2$, étudier $A = \{(x ; y) \mid x^2 + 2y^2 \le 3\}$ et $B = \{(x ; y) \mid x > 0, \; y \ge 0\}$.`,
        steps: [
          r`**Chercher une fonction continue.** $A = f^{-1}(]-\infty ; 3])$ avec $f(x ; y) = x^2 + 2y^2$, qui est continue.`,
          r`**Conclure pour $A$.** $]-\infty ; 3]$ est fermé, donc $A$ est fermé.`,
          r`**$B$ n'est pas fermé.** $\left(\frac{1}{n} ; 0\right) \in B$ et cette suite tend vers $(0 ; 0) \notin B$.`,
          r`**$B$ n'est pas ouvert.** $(1 ; 0) \in B$, mais $\left(1 ; -\frac{1}{n}\right) \notin B$ : toute boule de centre $(1 ; 0)$ sort de $B$.`,
          r`**Conclusion.** $A$ est fermé. $B$ n'est ni ouvert ni fermé. Repère : des inégalités larges donnent un fermé, des inégalités strictes un ouvert.`
        ]
      },
      {
        title: 'Méthode : Déterminer une adhérence et un intérieur dans $\\mathbb{R}$',
        example: r`Soit $A = [-2 ; 2[ \; \cup \; \{5\} \; \cup \; \big(]7 ; 9[ \; \cap \; \mathbb{Q}\big)$. Déterminer $\overline{A}$, $\mathring{A}$ et $\partial A$.`,
        steps: [
          r`**L'intervalle $[-2 ; 2[$.** Son adhérence est $[-2 ; 2]$ et son intérieur $]-2 ; 2[$.`,
          r`**Le point isolé $5$.** Il est adhérent, mais pas intérieur.`,
          r`**La partie $]7 ; 9[ \; \cap \; \mathbb{Q}$.** $\mathbb{Q}$ est dense, donc l'adhérence est $[7 ; 9]$. Les irrationnels sont denses aussi, donc l'intérieur est vide.`,
          r`**Assembler.** $\overline{A} = [-2 ; 2] \cup \{5\} \cup [7 ; 9]$ et $\mathring{A} = {]-2 ; 2[}$.`,
          r`**Frontière.** $\partial A = \overline{A} \setminus \mathring{A} = \{-2 ; 2 ; 5\} \cup [7 ; 9]$.`
        ]
      },
      {
        title: 'Méthode : Calculer la norme d\'une forme linéaire',
        example: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, calculer la norme de $\varphi(f) = \displaystyle\int_0^1 t\,f(t)\,dt$.`,
        steps: [
          r`**Majorer.** $|\varphi(f)| \le \displaystyle\int_0^1 t\,|f(t)|\,dt \le \|f\|_\infty \int_0^1 t\,dt = \dfrac{1}{2}\|f\|_\infty$. Donc $\varphi$ est continue et $\|\varphi\| \le \dfrac{1}{2}$.`,
          r`**Chercher l'égalité.** Il faut $f(t)$ constamment égal à $\|f\|_\infty$ : on essaie $f = 1$.`,
          r`**Évaluer.** $\|f\|_\infty = 1$ et $\varphi(f) = \dfrac{1}{2}$, donc $\|\varphi\| \ge \dfrac{1}{2}$.`,
          r`**Conclusion.** $\|\varphi\| = \dfrac{1}{2}$. Si l'égalité n'est jamais atteinte, on cherche une suite $(f_n)$ telle que $\dfrac{|\varphi(f_n)|}{\|f_n\|}$ tende vers la constante.`
        ]
      },
      {
        title: 'Méthode : Montrer que deux normes ne sont pas équivalentes',
        example: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$, comparer $\|f\|_1$ et $\|f\|_\infty$.`,
        steps: [
          r`**Une inégalité facile.** $|f(t)| \le \|f\|_\infty$ sur $[0 ; 1]$, donc $\|f\|_1 \le \|f\|_\infty$.`,
          r`**Chercher une suite** pour laquelle le rapport explose : une fonction haute mais d'aire petite, comme $f_n(t) = t^n$.`,
          r`**Calculer le rapport.** $\|f_n\|_\infty = 1$ et $\|f_n\|_1 = \dfrac{1}{n + 1}$, donc $\dfrac{\|f_n\|_\infty}{\|f_n\|_1} = n + 1 \to +\infty$.`,
          r`**Conclusion.** Il n'existe pas de $\beta$ tel que $\|f\|_\infty \le \beta\|f\|_1$ pour tout $f$ : les normes ne sont pas équivalentes. En particulier, $E$ est de dimension infinie.`
        ]
      },
      {
        title: 'Méthode : Calculer la distance d\'un point à une droite pour $\\|\\cdot\\|_1$',
        example: r`Dans $\mathbb{R}^2$ muni de $\|\cdot\|_1$, calculer la distance de $P(1 ; 1)$ à la droite $D : 3x - 2y = 6$.`,
        steps: [
          r`**Traduire.** Un point de $D$ s'écrit $M = P + (u ; v)$ avec $3(1 + u) - 2(1 + v) = 6$, soit $3u - 2v = 5$. On cherche le minimum de $|u| + |v|$.`,
          r`**Minorer.** $5 = |3u - 2v| \le 3|u| + 2|v| \le 3(|u| + |v|)$. Donc $\|M - P\|_1 \ge \dfrac{5}{3}$.`,
          r`**Atteindre.** L'égalité demande $v = 0$, puis $u = \dfrac{5}{3}$. Le point $M\left(\dfrac{8}{3} ; 1\right)$ est sur $D$, car $8 - 2 = 6$.`,
          r`**Conclusion.** $d(P, D) = \dfrac{5}{3}$. Pour $\|\cdot\|_1$, on divise par le plus grand des coefficients en valeur absolue.`
        ]
      }
    ],
    traps: [
      r`« Fermé » n'est pas le contraire d'« ouvert » : $[0 ; 1[$ n'est ni l'un ni l'autre dans $\mathbb{R}$, et $\mathbb{R}$ est les deux.`,
      r`Une intersection **infinie** d'ouverts n'est pas toujours ouverte, et une réunion infinie de fermés n'est pas toujours fermée.`,
      r`Pour la continuité, ce sont les images **réciproques** des ouverts qui sont ouvertes. Pour les images directes, c'est faux en général.`,
      r`En dimension infinie, deux normes ne sont pas toujours équivalentes, et une application linéaire n'est pas toujours continue.`,
      r`La complétude dépend de la distance, pas seulement des ouverts. Sur $\mathbb{R}$, avec $d(x, y) = |\arctan x - \arctan y|$, les ouverts sont les mêmes que d'habitude. Pourtant, la suite $(n)$ est de Cauchy et ne converge pas.`,
      r`Dans un espace métrique quelconque, $B_f(x, \rho)$ peut être plus grande que l'adhérence de $B(x, \rho)$.`,
      r`Une inégalité $\|u(x)\| \le M\|x\|$ ne donne que $\|u\| \le M$. Il faut une seconde étape pour obtenir l'égalité.`
    ],
    recap: [
      r`$U$ est ouvert si tout point de $U$ est le centre d'une boule contenue dans $U$ ; $F$ est fermé si son complémentaire est ouvert.`,
      r`$F$ est fermé si et seulement si toute suite de $F$ qui converge a sa limite dans $F$.`,
      r`$\overline{A}$ est l'ensemble des limites de suites de $A$ ; $\partial A = \overline{A} \setminus \mathring{A}$ ; $A$ est dense si $\overline{A} = E$.`,
      r`$f$ est continue si et seulement si l'image réciproque de tout ouvert est ouverte, ou encore si $x_n \to a$ entraîne $f(x_n) \to f(a)$.`,
      r`$E$ est complet si toute suite de Cauchy y converge. Un fermé d'un complet est complet ; une partie complète est fermée.`,
      r`En dimension finie, toutes les normes sont équivalentes et toutes les applications linéaires sont continues.`,
      r`$u$ linéaire est continue si et seulement s'il existe $M$ tel que $\|u(x)\| \le M\|x\|$. La plus petite constante est $\|u\|$.`
    ],
    flashcards: [
      { q: r`Quels sont les trois axiomes d'une distance ?`, a: r`$d(x, y) = 0$ si et seulement si $x = y$ ; $d(x, y) = d(y, x)$ ; $d(x, z) \le d(x, y) + d(y, z)$.` },
      { q: r`Comment reconnaître un fermé avec des suites ?`, a: r`$F$ est fermé si et seulement si toute suite d'éléments de $F$ qui converge a sa limite dans $F$.` },
      { q: r`Comment caractériser la continuité avec les ouverts ?`, a: r`$f : E \to F$ est continue si et seulement si l'image réciproque de tout ouvert de $F$ est un ouvert de $E$.` },
      { q: r`Qu'est-ce qu'un point isolé de $A$ ?`, a: r`Un point $a \in A$ pour lequel il existe $\rho > 0$ tel que $B(a, \rho) \cap A = \{a\}$.` },
      { q: r`Une suite de Cauchy qui a une valeur d'adhérence est-elle convergente ?`, a: r`Oui, vers cette valeur d'adhérence : on passe par un terme de la suite extraite et on applique l'inégalité triangulaire.` },
      { q: r`Une partie fermée d'un espace complet est-elle complète ?`, a: r`Oui. Une suite de Cauchy de $F$ converge dans $E$, et sa limite est dans $F$ car $F$ est fermé.` },
      { q: r`Donner une suite de Cauchy qui ne converge pas.`, a: r`Dans $\mathbb{Q}$, la suite des valeurs décimales approchées de $\sqrt{2}$. Ou $\left(\frac{1}{n}\right)$ dans $]0 ; 1]$.` },
      { q: r`Quel est le critère de continuité d'une application linéaire ?`, a: r`Il existe $M \ge 0$ tel que $\|u(x)\| \le M\|x\|$ pour tout $x$. La plus petite constante possible est $\|u\|$.` },
      { q: r`Que dit le théorème d'équivalence des normes ?`, a: r`Sur un espace vectoriel de dimension finie, toutes les normes sont équivalentes.` }
    ]
  };
})();
