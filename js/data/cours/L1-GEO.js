/**
 * Cours L1-GEO : produit scalaire, droites, cercles, coniques, barycentres, complexes et géométrie de l'espace. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-GEO'] = {
    title: r`L1-GEO : Géométrie euclidienne plane, repères orthonormés et coniques`,
    domain: 'Géométrie Fondamentale',
    intro: r`L'orbite d'une planète, le reflet d'un phare de voiture, l'ombre d'une lampe sur un mur : ce sont des ellipses, des paraboles, des hyperboles. Toutes ces courbes ont une équation très simple, du second degré.

**La question du chapitre :** comment transformer une figure en calcul, et un calcul en figure ? L'outil principal est le **produit scalaire** : il donne les longueurs, les angles et les distances. Il s'applique dans le plan, puis dans l'espace.`,
    prerequis: [
      { pour: 'vecteurs, coordonnées, équation d\'une droite, trigonométrie' },
      { id: 'L1-CMP', pour: 'module, argument et forme exponentielle' },
      { id: 'L1-CNT', pour: 'fonctions cosh et sinh, dérivées' },
      { id: 'L1-MAT', pour: 'déterminants de taille 2 et 3' }
    ],
    objectives: [
      r`Utiliser le produit scalaire et l'inégalité de Cauchy-Schwarz.`,
      r`Calculer la distance d'un point à une droite ou à un plan.`,
      r`Reconnaître un cercle et écrire l'équation d'une tangente.`,
      r`Identifier une conique et donner ses éléments : foyers, directrices, excentricité, asymptotes.`,
      r`Utiliser un barycentre pour simplifier une somme de vecteurs ou trouver un ensemble de points.`,
      r`Traduire une transformation du plan par une écriture complexe.`,
      r`Écrire l'équation d'un plan de l'espace avec un produit vectoriel.`
    ],
    keyPoints: [
      {
        title: r`1. Produit scalaire et longueurs`,
        content: r`On se place dans un repère **orthonormé**.

:::definition
Pour $u = (x, y)$ et $v = (x', y')$ :
$$\langle u, v \rangle = xx' + yy' \qquad \text{et} \qquad \|u\| = \sqrt{\langle u, u \rangle} = \sqrt{x^2 + y^2}.$$
$u$ et $v$ sont **orthogonaux** si $\langle u, v \rangle = 0$.
:::

Si $u$ et $v$ sont non nuls et forment un angle $\theta$, alors $\langle u, v \rangle = \|u\| \times \|v\| \times \cos\theta$.

:::exemple
Pour $u = (1, 2)$ et $v = (3, 1)$ : $\langle u, v \rangle = 5$, $\|u\| = \sqrt{5}$ et $\|v\| = \sqrt{10}$. Donc $\cos\theta = \dfrac{5}{\sqrt{50}} = \dfrac{\sqrt{2}}{2}$ et $\theta = \dfrac{\pi}{4}$.
:::

:::propriete
• $\|u + v\|^2 = \|u\|^2 + 2\langle u, v \rangle + \|v\|^2$.
• **Pythagore** : $u$ et $v$ sont orthogonaux si et seulement si $\|u + v\|^2 = \|u\|^2 + \|v\|^2$.
• **Polarisation** : $\langle u, v \rangle = \dfrac{1}{2}\big(\|u + v\|^2 - \|u\|^2 - \|v\|^2\big)$. Le produit scalaire se calcule donc avec des longueurs.
:::

:::theoreme Inégalité de Cauchy-Schwarz
$$|\langle u, v \rangle| \le \|u\| \times \|v\|,$$
avec égalité si et seulement si $u$ et $v$ sont colinéaires.
:::

:::demonstration
1. Si $v = 0$, les deux membres sont nuls et $u$, $v$ sont colinéaires. On suppose $v \neq 0$.
2. Pour $t \in \mathbb{R}$, on pose $P(t) = \|u + tv\|^2 = \|v\|^2t^2 + 2\langle u, v \rangle t + \|u\|^2$. Ce trinôme est toujours positif ou nul.
3. Son discriminant est donc négatif ou nul : $4\langle u, v \rangle^2 - 4\|u\|^2\|v\|^2 \le 0$. C'est l'inégalité.
4. Il y a égalité si et seulement si $P$ a une racine $t_0$, c'est-à-dire $u + t_0v = 0$ : $u$ et $v$ sont colinéaires.
:::

:::corollaire Inégalité triangulaire
$\|u + v\| \le \|u\| + \|v\|$.
:::

:::exemple Une inégalité numérique
Avec $u = (a, b)$ et $v = (1, 1)$ : $(a + b)^2 \le 2(a^2 + b^2)$ pour tous réels $a$ et $b$.
:::`
      },
      {
        title: r`2. Droites et distances dans le plan`,
        content: r`:::propriete Équation d'une droite
Une droite a une équation $ax + by + c = 0$ avec $(a, b) \neq (0, 0)$.
• $\vec{n} = (a, b)$ est un vecteur **normal** (orthogonal à la droite).
• $\vec{u} = (-b, a)$ est un vecteur **directeur**.

Avec un point $M_0$ de la droite, elle a aussi la représentation paramétrique $M = M_0 + t\vec{u}$, $t \in \mathbb{R}$.
:::

:::exemple
La droite passant par $A(1, 2)$ et de vecteur normal $(3, -1)$ a pour équation $3(x - 1) - (y - 2) = 0$, soit $3x - y - 1 = 0$.
:::

:::propriete Colinéarité et aire
On pose $\det(u, v) = xy' - x'y$. Les vecteurs $u$ et $v$ sont colinéaires si et seulement si $\det(u, v) = 0$. De plus, $|\det(u, v)|$ est l'aire du parallélogramme construit sur $u$ et $v$.
:::

:::theoreme Distance d'un point à une droite
La distance de $A(x_A, y_A)$ à la droite $\mathcal{D} : ax + by + c = 0$ est
$$d(A, \mathcal{D}) = \frac{|ax_A + by_A + c|}{\sqrt{a^2 + b^2}}.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 380 215" width="380" height="215" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite D, point A en dehors de la droite et son projeté orthogonal H. Le vecteur normal n est orthogonal à D. Un autre point M de D est plus loin de A que H." xmlns="http://www.w3.org/2000/svg"><defs><marker id="geoa-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker></defs><line x1="28.1" y1="183.2" x2="360.2" y2="62.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.3"/><line x1="154.5" y1="35.4" x2="187.2" y2="125.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.3"/><line x1="154.5" y1="35.4" x2="291" y2="87.6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M183.2,114.3 L194.2,110.2 L198.3,121.3" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="73" y1="166.9" x2="54.2" y2="115" stroke="var(--fig-vert, #047857)" stroke-width="2.3" marker-end="url(#geoa-v)"/><circle cx="154.5" cy="35.4" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="187.2" cy="125.3" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="291" cy="87.6" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="146.5" y="33.4" fill="var(--text-main, #0f172a)" text-anchor="end">A</text><text x="185.2" y="146.3" fill="var(--fig-rouge, #dc2626)">H</text><text x="289" y="108.6" fill="var(--text-main, #0f172a)">M</text><text x="62.2" y="121" fill="var(--fig-vert, #047857)">n</text><text x="349.8" y="86.2" fill="var(--fig-bleu, #2563eb)">D</text></g></svg>

:::demonstration
1. Soit $H$ le projeté orthogonal de $A$ sur $\mathcal{D}$. Pour $M \in \mathcal{D}$, $AM^2 = AH^2 + HM^2 \ge AH^2$ : la plus courte distance est $AH$.
2. $\overrightarrow{HA}$ est colinéaire à $\vec{n}$, donc $|\langle \overrightarrow{HA}, \vec{n} \rangle| = AH \times \|\vec{n}\|$.
3. On calcule aussi ce produit avec les coordonnées : $a(x_A - x_H) + b(y_A - y_H) = ax_A + by_A + c$, car $ax_H + by_H = -c$.
4. En divisant par $\|\vec{n}\| = \sqrt{a^2 + b^2}$, on obtient la formule.
:::

:::exemple
La distance de $A(2, 1)$ à $3x + 4y - 5 = 0$ est $\dfrac{|6 + 4 - 5|}{\sqrt{9 + 16}} = 1$.
:::`
      },
      {
        title: r`3. Cercles`,
        content: r`:::propriete
Le cercle de centre $\Omega(x_0, y_0)$ et de rayon $R > 0$ a pour équation
$$(x - x_0)^2 + (y - y_0)^2 = R^2,$$
et pour paramétrage $x = x_0 + R\cos t$, $y = y_0 + R\sin t$.
:::

**Reconnaître un cercle.** Devant $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$, on complète les carrés :
$$\left(x + \frac{\alpha}{2}\right)^2 + \left(y + \frac{\beta}{2}\right)^2 = \frac{\alpha^2 + \beta^2}{4} - \gamma.$$
Selon le signe du second membre, on trouve un cercle ($> 0$), un point ($= 0$) ou l'ensemble vide ($< 0$).

:::exemple
$x^2 + y^2 - 2x + 4y - 4 = 0$ s'écrit $(x - 1)^2 + (y + 2)^2 = 9$ : cercle de centre $(1, -2)$ et de rayon $3$.
:::

:::propriete Cercle de diamètre $[AB]$
$M$ est sur le cercle de diamètre $[AB]$ si et seulement si $\langle \overrightarrow{MA}, \overrightarrow{MB} \rangle = 0$.
:::

:::propriete Droite et cercle
Soit $d$ la distance du centre à la droite.
• $d < R$ : deux points communs (droite **sécante**).
• $d = R$ : un seul point commun (droite **tangente**).
• $d > R$ : aucun point commun.

La tangente en $M_0$ est la droite passant par $M_0$ et orthogonale à $\overrightarrow{\Omega M_0}$.
:::

:::exemple Tangente
Au point $M_0(3, 4)$ du cercle $x^2 + y^2 = 25$, le vecteur $\overrightarrow{OM_0} = (3, 4)$ est normal à la tangente. Son équation est $3x + 4y = 25$.
:::`
      },
      {
        title: r`4. Coniques : une seule définition pour trois courbes`,
        content: r`:::definition
Soient $F$ un point (le **foyer**), $\mathcal{D}$ une droite qui ne passe pas par $F$ (la **directrice**) et $e > 0$ (l'**excentricité**). La **conique** correspondante est l'ensemble des points $M$ tels que
$$MF = e \times d(M, \mathcal{D}).$$
• $0 < e < 1$ : **ellipse**.
• $e = 1$ : **parabole**.
• $e > 1$ : **hyperbole**.
:::

:::exemple La parabole
On prend $F\left(\frac{p}{2}, 0\right)$ et $\mathcal{D} : x = -\frac{p}{2}$, avec $p > 0$. La condition $MF^2 = d(M, \mathcal{D})^2$ s'écrit
$$\left(x - \frac{p}{2}\right)^2 + y^2 = \left(x + \frac{p}{2}\right)^2, \quad \text{soit} \quad y^2 = 2px.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 320 300" width="320" height="300" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Parabole d’équation y² = 2px, son foyer F, sa directrice verticale, et un point M de la courbe. La distance de M à F est égale à la distance de M à la directrice." xmlns="http://www.w3.org/2000/svg"><defs><marker id="geob-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="6" y1="149.8" x2="314" y2="149.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#geob-m)"/><line x1="98.9" y1="294" x2="98.9" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#geob-m)"/><path d="M98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8 L98.9,149.8" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2"/><path d="M191.3,284.2 L186.3,280.5 L181.3,276.8 L176.6,273 L171.9,269.3 L167.4,265.5 L163.1,261.8 L158.9,258.1 L154.8,254.3 L150.9,250.6 L147.1,246.9 L143.5,243.1 L140,239.4 L136.6,235.7 L133.4,231.9 L130.3,228.2 L127.4,224.5 L124.6,220.7 L122,217 L119.5,213.3 L117.1,209.5 L114.9,205.8 L112.9,202.1 L110.9,198.3 L109.2,194.6 L107.5,190.9 L106,187.1 L104.7,183.4 L103.5,179.7 L102.4,175.9 L101.5,172.2 L100.7,168.5 L100,164.7 L99.5,161 L99.2,157.2 L99,153.5 L98.9,149.8 L99,146 L99.2,142.3 L99.5,138.6 L100,134.8 L100.7,131.1 L101.5,127.4 L102.4,123.6 L103.5,119.9 L104.7,116.2 L106,112.4 L107.5,108.7 L109.2,105 L110.9,101.2 L112.9,97.5 L114.9,93.8 L117.1,90 L119.5,86.3 L122,82.6 L124.6,78.8 L127.4,75.1 L130.3,71.4 L133.4,67.6 L136.6,63.9 L140,60.1 L143.5,56.4 L147.1,52.7 L150.9,48.9 L154.8,45.2 L158.9,41.5 L163.1,37.7 L167.4,34 L171.9,30.3 L176.6,26.5 L181.3,22.8 L186.3,19.1 L191.3,15.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="50" y1="284.2" x2="50" y2="15.3" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="147.8" y1="149.8" x2="163.5" y2="37.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="50" y1="37.3" x2="163.5" y2="37.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="147.8" cy="149.8" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="163.5" cy="37.3" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="169.5" y="51.3" fill="var(--text-main, #0f172a)">M</text><text x="147.8" y="169.8" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">F</text><text x="58" y="267.1" fill="var(--fig-orange, #b45309)">directrice</text></g></svg>

:::theoreme Équations réduites
Dans un repère bien choisi, une conique a pour équation :
• ellipse : $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$, avec $a > b > 0$ ;
• hyperbole : $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ ;
• parabole : $y^2 = 2px$.
:::

:::demonstration pour l'ellipse et l'hyperbole
1. On pose $e = \dfrac{c}{a}$ avec $a, c > 0$ et $c \neq a$. On choisit le repère pour que $F(c, 0)$ et $\mathcal{D} : x = \dfrac{a^2}{c}$.
2. $MF^2 = e^2d(M, \mathcal{D})^2$ s'écrit $(x - c)^2 + y^2 = \dfrac{c^2}{a^2}\left(x - \dfrac{a^2}{c}\right)^2 = \left(\dfrac{cx}{a} - a\right)^2$.
3. On développe. Les termes $-2cx$ disparaissent : $x^2\left(1 - \dfrac{c^2}{a^2}\right) + y^2 = a^2 - c^2$.
4. On divise par $a^2 - c^2$ : $\dfrac{x^2}{a^2} + \dfrac{y^2}{a^2 - c^2} = 1$.
5. Si $e < 1$, on pose $b^2 = a^2 - c^2$ : ellipse. Si $e > 1$, on pose $b^2 = c^2 - a^2$ : hyperbole.
:::

:::remarque
Un cercle n'a pas de directrice. On le voit comme une ellipse particulière, avec $a = b$, et on lui associe $e = 0$.
:::`
      },
      {
        title: r`5. Ellipse, hyperbole, parabole : les éléments à connaître`,
        content: r`<svg class="geo-svg-figure" viewBox="0 0 420 235" width="420" height="235" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Ellipse de demi-axes a et b, ses foyers F′ et F sur le grand axe, et un point M. La somme MF + MF′ est égale à 2a." xmlns="http://www.w3.org/2000/svg"><defs><marker id="geoc-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="6" y1="120.2" x2="414" y2="120.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#geoc-m)"/><line x1="210" y1="229" x2="210" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#geoc-m)"/><line x1="380" y1="116.2" x2="380" y2="124.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="40" y1="116.2" x2="40" y2="124.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="206" y1="23.3" x2="214" y2="23.3" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="206" y1="217.1" x2="214" y2="217.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><path d="M380,120.2 L379.4,111.8 L377.4,103.4 L374.2,95.1 L369.7,87.1 L364.1,79.2 L357.2,71.8 L349.3,64.6 L340.2,57.9 L330.2,51.7 L319.3,46 L307.5,40.8 L295,36.3 L281.8,32.4 L268.1,29.1 L254,26.6 L239.5,24.8 L224.8,23.7 L210,23.3 L195.2,23.7 L180.5,24.8 L166,26.6 L151.9,29.1 L138.2,32.4 L125,36.3 L112.5,40.8 L100.7,46 L89.8,51.7 L79.8,57.9 L70.7,64.6 L62.8,71.7 L55.9,79.2 L50.3,87.1 L45.8,95.1 L42.6,103.4 L40.6,111.8 L40,120.2 L40.6,128.6 L42.6,137 L45.8,145.3 L50.3,153.3 L55.9,161.2 L62.8,168.7 L70.7,175.8 L79.8,182.5 L89.8,188.7 L100.7,194.4 L112.5,199.6 L125,204.1 L138.2,208 L151.9,211.3 L166,213.8 L180.5,215.6 L195.2,216.7 L210,217.1 L224.8,216.7 L239.5,215.6 L254,213.8 L268.1,211.3 L281.8,208 L295,204.1 L307.5,199.6 L319.3,194.4 L330.2,188.7 L340.2,182.5 L349.3,175.8 L357.2,168.6 L364.1,161.2 L369.7,153.3 L374.2,145.3 L377.4,137 L379.4,128.6 L380,120.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="70.3" y1="120.2" x2="308.9" y2="41.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="349.7" y1="120.2" x2="308.9" y2="41.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="70.3" cy="120.2" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="349.7" cy="120.2" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="308.9" cy="41.4" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="380" y="138.2" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400"></text><text x="40" y="138.2" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400"></text><text x="202" y="28.3" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="202" y="222.1" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="70.3" y="140.2" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">F′</text><text x="349.7" y="140.2" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">F</text><text x="314.9" y="34.4" fill="var(--text-main, #0f172a)">M</text><text x="387" y="138.2" fill="var(--text-muted, #64748b)">a</text><text x="35" y="138.2" fill="var(--text-muted, #64748b)" text-anchor="end">−a</text><text x="203" y="41.3" fill="var(--text-muted, #64748b)" text-anchor="end">b</text></g></svg>

<svg class="geo-svg-figure" viewBox="0 0 400 290" width="400" height="290" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Hyperbole à deux branches, ses sommets −a et a, ses foyers F′ et F, et ses deux asymptotes qui se croisent au centre." xmlns="http://www.w3.org/2000/svg"><defs><marker id="geod-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="6" y1="146" x2="394" y2="146" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#geod-m)"/><line x1="200" y1="284" x2="200" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#geod-m)"/><line x1="263.4" y1="142" x2="263.4" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="136.6" y1="142" x2="136.6" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="20.9" y1="277.6" x2="379.1" y2="14.3" stroke="var(--fig-orange, #b45309)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="20.9" y1="14.3" x2="379.1" y2="277.6" stroke="var(--fig-orange, #b45309)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M377.2,267.6 L369.6,261.7 L362.5,255.9 L355.6,250.5 L349.1,245.2 L343,240.2 L337.1,235.4 L331.6,230.7 L326.3,226.3 L321.3,222 L316.6,217.9 L312.2,214 L307.9,210.2 L304,206.5 L300.2,203 L296.7,199.6 L293.4,196.4 L290.3,193.2 L287.4,190.1 L284.6,187.2 L282.1,184.3 L279.7,181.5 L277.6,178.8 L275.6,176.2 L273.7,173.6 L272,171.1 L270.5,168.6 L269.1,166.2 L267.9,163.9 L266.9,161.5 L265.9,159.2 L265.2,157 L264.5,154.8 L264.1,152.5 L263.7,150.3 L263.5,148.1 L263.4,146 L263.5,143.8 L263.7,141.6 L264.1,139.4 L264.5,137.2 L265.2,134.9 L265.9,132.7 L266.9,130.4 L267.9,128.1 L269.1,125.7 L270.5,123.3 L272,120.8 L273.7,118.3 L275.6,115.8 L277.6,113.1 L279.7,110.4 L282.1,107.6 L284.6,104.8 L287.4,101.8 L290.3,98.7 L293.4,95.6 L296.7,92.3 L300.2,88.9 L304,85.4 L307.9,81.7 L312.2,77.9 L316.6,74 L321.3,69.9 L326.3,65.6 L331.6,61.2 L337.1,56.6 L343,51.7 L349.1,46.7 L355.6,41.5 L362.5,36 L369.6,30.3 L377.2,24.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><path d="M22.8,267.6 L30.4,261.7 L37.5,255.9 L44.4,250.5 L50.9,245.2 L57,240.2 L62.9,235.4 L68.4,230.7 L73.7,226.3 L78.7,222 L83.4,217.9 L87.8,214 L92.1,210.2 L96,206.5 L99.8,203 L103.3,199.6 L106.6,196.4 L109.7,193.2 L112.6,190.1 L115.4,187.2 L117.9,184.3 L120.3,181.5 L122.4,178.8 L124.4,176.2 L126.3,173.6 L128,171.1 L129.5,168.6 L130.9,166.2 L132.1,163.9 L133.1,161.5 L134.1,159.2 L134.8,157 L135.5,154.8 L135.9,152.5 L136.3,150.3 L136.5,148.1 L136.6,146 L136.5,143.8 L136.3,141.6 L135.9,139.4 L135.5,137.2 L134.8,134.9 L134.1,132.7 L133.1,130.4 L132.1,128.1 L130.9,125.7 L129.5,123.3 L128,120.8 L126.3,118.3 L124.4,115.8 L122.4,113.1 L120.3,110.4 L117.9,107.6 L115.4,104.8 L112.6,101.8 L109.7,98.7 L106.6,95.6 L103.3,92.3 L99.8,88.9 L96,85.4 L92.1,81.7 L87.8,77.9 L83.4,74 L78.7,69.9 L73.7,65.6 L68.4,61.2 L62.9,56.6 L57,51.7 L50.9,46.7 L44.4,41.5 L37.5,36 L30.4,30.3 L22.8,24.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="278.7" cy="146" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="121.3" cy="146" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="263.4" y="164" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400"></text><text x="136.6" y="164" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400"></text><text x="282.7" y="166" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">F</text><text x="117.3" y="166" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">F′</text><text x="258.4" y="164" fill="var(--text-muted, #64748b)" text-anchor="end">a</text><text x="140.6" y="164" fill="var(--text-muted, #64748b)">−a</text><text x="280.9" y="59.8" fill="var(--fig-orange, #b45309)" text-anchor="middle">asymptote</text></g></svg>

| | Ellipse | Hyperbole |
|:---|:---|:---|
| Équation | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Relation | $c^2 = a^2 - b^2$ | $c^2 = a^2 + b^2$ |
| Foyers | $(\pm c, 0)$ | $(\pm c, 0)$ |
| Excentricité | $e = \frac{c}{a} < 1$ | $e = \frac{c}{a} > 1$ |
| Directrices | $x = \pm\frac{a^2}{c}$ | $x = \pm\frac{a^2}{c}$ |
| Sommets | $(\pm a, 0)$, $(0, \pm b)$ | $(\pm a, 0)$ |
| Asymptotes | aucune | $y = \pm\frac{b}{a}x$ |
| Paramétrage | $x = a\cos t$, $\ y = b\sin t$ | $x = \pm a\cosh t$, $\ y = b\sinh t$ |

($\cosh$ et $\sinh$ se notent aussi $\text{ch}$ et $\text{sh}$.) Pour la **parabole** $y^2 = 2px$ : foyer $\left(\frac{p}{2}, 0\right)$, directrice $x = -\frac{p}{2}$, sommet $O$, $e = 1$.

:::exemple
$\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ : $a = 5$, $b = 3$, $c = 4$. Les foyers sont $(\pm 4, 0)$ et $e = 0{,}8$.
:::

:::theoreme Définition par les deux foyers
• L'ellipse est l'ensemble des points $M$ tels que $MF + MF' = 2a$.
• L'hyperbole est l'ensemble des points $M$ tels que $|MF - MF'| = 2a$.
:::

C'est le tracé « du jardinier » : une corde de longueur $2a$ attachée aux deux foyers, et un piquet qui la tend, dessinent une ellipse.

:::demonstration pour un point de l'ellipse
1. On a vu que $MF^2 = \left(\dfrac{cx}{a} - a\right)^2$. Comme $|x| \le a$ et $c < a$, $MF = a - \dfrac{cx}{a}$.
2. Par symétrie, $MF' = a + \dfrac{cx}{a}$. La somme vaut $2a$.
:::

(La réciproque, un calcul du même type, est admise.)

:::propriete Tangente au point $M_0(x_0, y_0)$ de la courbe
On « dédouble » l'équation :
• ellipse : $\dfrac{x_0x}{a^2} + \dfrac{y_0y}{b^2} = 1$ ;
• hyperbole : $\dfrac{x_0x}{a^2} - \dfrac{y_0y}{b^2} = 1$ ;
• parabole : $y_0y = p(x + x_0)$.
:::

:::demonstration pour l'ellipse
1. $M_0 = (a\cos t, b\sin t)$. La tangente est dirigée par la dérivée $(-a\sin t, b\cos t)$.
2. Le vecteur $\left(\dfrac{x_0}{a^2}, \dfrac{y_0}{b^2}\right) = \left(\dfrac{\cos t}{a}, \dfrac{\sin t}{b}\right)$ lui est orthogonal : le produit scalaire vaut $-\cos t\sin t + \sin t\cos t = 0$.
3. La droite proposée a donc la bonne direction. Elle passe par $M_0$, car $\dfrac{x_0^2}{a^2} + \dfrac{y_0^2}{b^2} = 1$.
:::

:::propriete Équation polaire
On place l'origine au foyer $F$. Soit $d > 0$ la distance de $F$ à la directrice et $p = ed$ le **paramètre**. Si la directrice est à droite de $F$ ($x = d$), les points situés du côté de $F$ vérifient
$$\rho = \frac{p}{1 + e\cos\theta}.$$
Si elle est à gauche ($x = -d$), $\rho = \dfrac{p}{1 - e\cos\theta}$. Pour l'ellipse et l'hyperbole, $p = \dfrac{b^2}{a}$.
:::

:::demonstration
Si $M$ a pour coordonnées polaires $(\rho, \theta)$, alors $MF = \rho$ et $d(M, \mathcal{D}) = d - \rho\cos\theta$. L'égalité $\rho = e(d - \rho\cos\theta)$ donne $\rho(1 + e\cos\theta) = ed$.
:::

:::remarque
Pour une directrice perpendiculaire à la direction d'angle $\theta_0$ (de $F$ vers $\mathcal{D}$), la formule devient $\rho = \dfrac{p}{1 + e\cos(\theta - \theta_0)}$. Pour l'hyperbole, on obtient avec $\rho > 0$ la branche située du côté de $F$.
:::

:::question Quels sont les foyers de $\dfrac{x^2}{9} + \dfrac{y^2}{25} = 1$ ?
Ici, le grand axe est **vertical**, car $25 > 9$. On a $c^2 = 25 - 9 = 16$ : les foyers sont $(0, 4)$ et $(0, -4)$.
:::`
      },
      {
        title: r`6. Reconnaître une conique à son équation`,
        content: r`On part d'une équation $Ax^2 + Cy^2 + Dx + Ey + F = 0$, avec $(A, C) \neq (0, 0)$ et sans terme en $xy$. On complète les carrés, puis on change d'origine.

| Signe de $AC$ | Cas général | Cas particuliers |
|:---|:---|:---|
| $AC > 0$ | ellipse (ou cercle) | un point, ou rien |
| $AC < 0$ | hyperbole | deux droites sécantes |
| $AC = 0$ | parabole | deux droites parallèles, une droite, ou rien |

:::exemple
$x^2 + 4y^2 - 2x + 8y + 1 = 0$ s'écrit $(x - 1)^2 + 4(y + 1)^2 = 4$, soit
$$\frac{(x - 1)^2}{4} + (y + 1)^2 = 1.$$
C'est une ellipse de centre $(1, -1)$, avec $a = 2$ et $b = 1$. Donc $c = \sqrt{3}$, les foyers sont $(1 \pm \sqrt{3}, -1)$ et $e = \dfrac{\sqrt{3}}{2}$.
:::

:::exemple Un cas particulier
$x^2 - y^2 - 2x + 1 = 0$ s'écrit $(x - 1)^2 = y^2$, donc $y = x - 1$ ou $y = 1 - x$ : ce sont deux droites sécantes, pas une hyperbole.
:::

:::remarque
S'il y a un terme en $xy$, on commence par tourner le repère pour le faire disparaître. Cette technique est vue en L2, avec la diagonalisation des matrices symétriques.
:::`
      },
      {
        title: r`7. Barycentres et ensembles de points`,
        content: r`:::idee
Le barycentre est un point d'équilibre : on place des masses en plusieurs points, et on cherche où poser le doigt pour que l'ensemble tienne.
:::

:::theoreme
Soient $A_1, \dots, A_n$ des points et $\alpha_1, \dots, \alpha_n$ des réels de somme $S \neq 0$. Il existe un unique point $G$ tel que
$$\alpha_1\overrightarrow{GA_1} + \dots + \alpha_n\overrightarrow{GA_n} = \vec{0}.$$
$G$ est le **barycentre** des points $A_i$ affectés des coefficients $\alpha_i$. De plus, pour **tout** point $M$ :
$$\alpha_1\overrightarrow{MA_1} + \dots + \alpha_n\overrightarrow{MA_n} = S\,\overrightarrow{MG}.$$
:::

:::demonstration
1. On fixe un point $O$. Par la relation de Chasles, $\displaystyle\sum \alpha_i\overrightarrow{GA_i} = S\,\overrightarrow{GO} + \sum \alpha_i\overrightarrow{OA_i}$.
2. Cette somme est nulle si et seulement si $\overrightarrow{OG} = \dfrac{1}{S}\displaystyle\sum \alpha_i\overrightarrow{OA_i}$. Cela détermine un seul point $G$.
3. La même relation, avec $M$ à la place de $O$, donne $\displaystyle\sum \alpha_i\overrightarrow{MA_i} = S\,\overrightarrow{MG}$.
:::

:::propriete Calculer un barycentre
• **Coordonnées** : $x_G = \dfrac{1}{S}\displaystyle\sum \alpha_ix_i$ et $y_G = \dfrac{1}{S}\displaystyle\sum \alpha_iy_i$.
• **Deux points** $(A, a)$ et $(B, b)$ : $\overrightarrow{AG} = \dfrac{b}{a + b}\overrightarrow{AB}$. $G$ est sur la droite $(AB)$.
• **Homogénéité** : multiplier tous les coefficients par un même réel non nul ne change pas $G$.
• **Associativité** : on peut remplacer plusieurs points par leur barycentre, affecté de la somme de leurs coefficients (si elle n'est pas nulle).
:::

:::exemple Le centre de gravité d'un triangle
$G$ est le barycentre de $(A, 1)$, $(B, 1)$, $(C, 1)$. On remplace $B$ et $C$ par le milieu $I$ de $[BC]$, avec le coefficient $2$. Donc $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AI}$. Le même calcul depuis $B$ et $C$ montre que les trois médianes se coupent en $G$.
:::

<svg class="geo-svg-figure" viewBox="0 0 360 235" width="360" height="235" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle ABC et ses trois médianes, qui joignent chaque sommet au milieu du côté opposé. Elles se coupent au point G, situé aux deux tiers de chaque médiane en partant du sommet. I est le milieu de [BC]." xmlns="http://www.w3.org/2000/svg"><path d="M96.5,44.6 L37.3,194.2 L319.2,183.8 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.3"/><line x1="37.3" y1="194.2" x2="207.8" y2="114.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="319.2" y1="183.8" x2="66.9" y2="119.4" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="96.5" y1="44.6" x2="178.3" y2="189" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="151" cy="140.8" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="178.3" cy="189" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="66.9" cy="119.4" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="207.8" cy="114.2" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="96.5" y="36.6" fill="var(--text-main, #0f172a)" text-anchor="middle">A</text><text x="30.3" y="202.2" fill="var(--text-main, #0f172a)" text-anchor="end">B</text><text x="326.2" y="191.8" fill="var(--text-main, #0f172a)">C</text><text x="178.3" y="209" fill="var(--text-main, #0f172a)" text-anchor="middle">I</text><text x="152" y="127.8" fill="var(--fig-rouge, #dc2626)">G</text></g></svg>

:::exemple Un ensemble de points
Soient $A$ et $B$ avec $AB = 4$, et $I$ le milieu de $[AB]$. Pour tout $M$, $MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$. L'ensemble des points $M$ tels que $MA^2 + MB^2 = 26$ vérifie $2MI^2 = 18$ : c'est le cercle de centre $I$ et de rayon $3$.
:::

:::question Que vaut $\overrightarrow{MA} - 3\overrightarrow{MB} + 2\overrightarrow{MC}$ quand $M$ varie ?
La somme des coefficients est $1 - 3 + 2 = 0$ : il n'y a pas de barycentre. Le vecteur ne dépend pas de $M$. En prenant $M = A$, il vaut $-3\overrightarrow{AB} + 2\overrightarrow{AC}$.
:::`
      },
      {
        title: r`8. Transformer le plan avec des nombres complexes`,
        content: r`Le point $M(x, y)$ est repéré par son **affixe** $z = x + iy$. Si $A$ et $B$ ont pour affixes $a$ et $b$, alors $AB = |b - a|$.

:::propriete Quotient et angle
Pour $A$, $B$, $C$ distincts, $\dfrac{c - a}{b - a} = \dfrac{AC}{AB}e^{i\theta}$, où $\theta$ est une mesure de l'angle $(\overrightarrow{AB}, \overrightarrow{AC})$.
:::

:::exemple Triangle équilatéral
$ABC$ est équilatéral si et seulement si $\dfrac{c - a}{b - a} = e^{i\pi/3}$ ou $e^{-i\pi/3}$ : les longueurs $AB$ et $AC$ sont égales, et l'angle en $A$ vaut $60°$.
:::

:::definition Transformations usuelles

| Transformation | Écriture complexe |
|:---|:---|
| translation de vecteur d'affixe $b$ | $z' = z + b$ |
| homothétie de centre $\omega$, rapport $k \neq 0$ | $z' - \omega = k(z - \omega)$ |
| rotation de centre $\omega$, angle $\theta$ | $z' - \omega = e^{i\theta}(z - \omega)$ |
| symétrie par rapport à l'axe réel | $z' = \overline{z}$ |
:::

:::theoreme Similitudes directes
Soit $f : z \mapsto az + b$, avec $a \neq 0$.
• Si $a = 1$, $f$ est une translation.
• Si $a \neq 1$, $f$ a un unique point fixe $\omega = \dfrac{b}{1 - a}$, et $z' - \omega = a(z - \omega)$. C'est une rotation d'angle $\arg a$ suivie d'une homothétie de rapport $|a|$, toutes deux de centre $\omega$.

$f$ multiplie les distances par $|a|$ et conserve les angles orientés.
:::

<svg class="geo-svg-figure" viewBox="0 0 340 260" width="340" height="260" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Similitude de centre Ω, d’angle θ et de rapport k. Le triangle bleu est transformé en triangle rouge, tourné de l’angle θ et agrandi k fois." xmlns="http://www.w3.org/2000/svg"><line x1="144.1" y1="219.5" x2="230.4" y2="215.2" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="144.1" y1="219.5" x2="174.6" y2="109.6" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="5 4"/><path d="M230.4,215.2 L295.2,206.5 L247.7,167.7 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><path d="M174.6,109.6 L190.8,24.9 L122.3,68.2 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.14" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><path d="M176.4,217.9 L176.3,215.8 L176,213.8 L175.6,211.9 L175,209.9 L174.4,208 L173.6,206.1 L172.7,204.3 L171.7,202.6 L170.6,200.9 L169.4,199.2 L168.1,197.7 L166.7,196.3 L165.2,194.9 L163.6,193.6 L161.9,192.5 L160.2,191.4 L158.4,190.4 L156.6,189.6 L154.7,188.9 L152.8,188.3" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><circle cx="144.1" cy="219.5" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="230.4" cy="215.2" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="174.6" cy="109.6" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="136.1" y="225.5" fill="var(--text-main, #0f172a)" text-anchor="end">Ω</text><text x="175.9" y="199.9" fill="var(--fig-orange, #b45309)">θ</text><text x="230.4" y="235.2" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">M</text><text x="182.6" y="123.6" fill="var(--fig-rouge, #dc2626)">M′</text></g></svg>

:::demonstration
1. $z = az + b$ équivaut à $(1 - a)z = b$ : une seule solution si $a \neq 1$.
2. On soustrait $\omega = a\omega + b$ à $z' = az + b$ : $z' - \omega = a(z - \omega)$.
3. On écrit $a = |a|e^{i\theta}$ : multiplier par $e^{i\theta}$ fait tourner, multiplier par $|a|$ agrandit.
4. Pour deux points, $|z'_1 - z'_2| = |a| \times |z_1 - z_2|$. Et le quotient $\dfrac{z_3 - z_1}{z_2 - z_1}$ ne change pas : les angles sont conservés.
:::

:::exemple
$z' = 2iz + 1$ : $|2i| = 2$, $\arg(2i) = \dfrac{\pi}{2}$ et $\omega = \dfrac{1}{1 - 2i} = \dfrac{1 + 2i}{5}$. C'est la similitude de centre $\left(\frac{1}{5}, \frac{2}{5}\right)$, de rapport $2$ et d'angle $\dfrac{\pi}{2}$.
:::`
      },
      {
        title: r`9. Géométrie de l'espace`,
        content: r`Dans un repère orthonormé de l'espace, $\langle u, v \rangle = xx' + yy' + zz'$. Toute la partie 1 reste vraie. Un nouvel outil fabrique un vecteur orthogonal à deux autres.

:::definition Produit vectoriel
Pour $u = (x, y, z)$ et $v = (x', y', z')$ dans un repère orthonormé direct :
$$u \wedge v = (yz' - zy',\ \ zx' - xz',\ \ xy' - yx').$$
:::

:::propriete
• $u \wedge v$ est **orthogonal** à $u$ et à $v$.
• $u \wedge v = \vec{0}$ si et seulement si $u$ et $v$ sont colinéaires.
• $\|u \wedge v\| = \|u\|\|v\|\sin\theta$ : c'est l'**aire** du parallélogramme construit sur $u$ et $v$.
• $v \wedge u = -(u \wedge v)$ : l'ordre compte.
:::

:::demonstration
1. **Orthogonalité.** $x(yz' - zy') + y(zx' - xz') + z(xy' - yx') = 0$ : les termes se détruisent deux à deux. De même avec $v$.
2. **Norme.** En développant, on vérifie que $\|u \wedge v\|^2 + \langle u, v \rangle^2 = \|u\|^2\|v\|^2$. Donc $\|u \wedge v\|^2 = \|u\|^2\|v\|^2(1 - \cos^2\theta)$.
3. **Colinéarité.** $u \wedge v = \vec{0}$ est donc le cas d'égalité de Cauchy-Schwarz.
:::

:::exemple
$u = (1, 2, 0)$ et $v = (0, 1, 3)$ : $u \wedge v = (2 \times 3 - 0,\ 0 - 1 \times 3,\ 1 \times 1 - 0) = (6, -3, 1)$. Contrôle : $\langle u, u \wedge v \rangle = 6 - 6 + 0 = 0$.
:::

:::propriete Plans, droites, sphères
• Un **plan** a une équation $ax + by + cz + d = 0$, et $\vec{n} = (a, b, c) \neq \vec{0}$ lui est normal.
• Une **droite** se décrit par un point et un vecteur directeur : $M = A + tu$, $t \in \mathbb{R}$. C'est aussi l'intersection de deux plans non parallèles.
• La **sphère** de centre $\Omega$ et de rayon $R$ a pour équation $(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2 = R^2$.
:::

:::theoreme Distances
• D'un point $A$ à un plan : $\dfrac{|ax_A + by_A + cz_A + d|}{\sqrt{a^2 + b^2 + c^2}}$.
• D'un point $A$ à la droite passant par $B$ et dirigée par $u$ : $\dfrac{\|\overrightarrow{BA} \wedge u\|}{\|u\|}$.
• Entre deux droites non parallèles, passant par $A$ et $B$, dirigées par $u$ et $v$ : $\dfrac{|\langle \overrightarrow{AB}, u \wedge v \rangle|}{\|u \wedge v\|}$.
:::

:::demonstration
1. **Plan.** La preuve de la partie 2 s'applique mot pour mot, avec une coordonnée de plus.
2. **Droite.** $\|\overrightarrow{BA} \wedge u\|$ est l'aire du parallélogramme de base $\|u\|$. Sa hauteur est la distance cherchée.
3. **Deux droites.** $n = u \wedge v$ est orthogonal aux deux droites. Pour $M$ et $N$ sur ces droites, $\langle \overrightarrow{MN}, n \rangle = \langle \overrightarrow{AB}, n \rangle$. D'après Cauchy-Schwarz, $MN \ge \dfrac{|\langle \overrightarrow{AB}, n \rangle|}{\|n\|}$. L'égalité a lieu pour la perpendiculaire commune.
:::

:::exemple Une sphère et un plan
La sphère de centre $O$ et de rayon $3$ et le plan $2x + 2y + z = 6$ : la distance de $O$ au plan est $\dfrac{6}{3} = 2 < 3$. L'intersection est un cercle, de rayon $\sqrt{9 - 4} = \sqrt{5}$.
:::

:::remarque
$\langle u, v \wedge w \rangle = \det(u, v, w)$. Sa valeur absolue est le **volume** du parallélépipède construit sur $u$, $v$ et $w$. Les trois vecteurs sont dans un même plan si et seulement si ce nombre est nul.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer la nature et les éléments d\'une conique',
        example: r`Identifier la conique d'équation $9x^2 + 25y^2 - 225 = 0$ et donner ses éléments.`,
        steps: [
          r`**Mettre sous forme réduite.** On divise par $225$ : $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$.`,
          r`**Donner la nature.** Deux signes $+$ : c'est une ellipse. $25 > 9$, donc le grand axe est horizontal : $a = 5$ et $b = 3$.`,
          r`**Calculer $c$ et $e$.** $c^2 = a^2 - b^2 = 16$, donc $c = 4$ et $e = \dfrac{4}{5}$.`,
          r`**Conclure.** Foyers $(\pm 4, 0)$, sommets $(\pm 5, 0)$ et $(0, \pm 3)$, directrices $x = \pm\dfrac{25}{4}$.`,
          r`**Contrôler.** Au sommet $(0, 3)$ : $MF + MF' = 5 + 5 = 10 = 2a$.`
        ]
      },
      {
        title: 'Méthode : Réduire une équation par complétion des carrés',
        example: r`Déterminer la nature de $\mathcal{C} : x^2 - 4y^2 + 4x + 8y - 4 = 0$.`,
        steps: [
          r`**Regrouper.** $(x^2 + 4x) - 4(y^2 - 2y) - 4 = 0$.`,
          r`**Compléter les carrés.** $(x + 2)^2 - 4 - 4\big((y - 1)^2 - 1\big) - 4 = 0$, soit $(x + 2)^2 - 4(y - 1)^2 = 4$.`,
          r`**Changer d'origine.** Avec $X = x + 2$ et $Y = y - 1$ : $\dfrac{X^2}{4} - Y^2 = 1$. C'est une hyperbole de centre $(-2, 1)$, avec $a = 2$ et $b = 1$.`,
          r`**Éléments.** $c = \sqrt{4 + 1} = \sqrt{5}$ : foyers $(-2 \pm \sqrt{5}, 1)$, $e = \dfrac{\sqrt{5}}{2}$, asymptotes $y - 1 = \pm\dfrac{1}{2}(x + 2)$.`,
          r`**Contrôler.** Le sommet $(0, 1)$ vérifie l'équation de départ : $0 - 4 + 0 + 8 - 4 = 0$.`
        ]
      },
      {
        title: 'Méthode : Trouver une similitude directe',
        example: r`Trouver la similitude directe $f$ qui envoie $A(1)$ sur $A'(3 + i)$ et $B(i)$ sur $B'(-1 + i)$. Donner son centre, son rapport et son angle.`,
        steps: [
          r`**Écrire $z' = \alpha z + \beta$ et soustraire.** $\alpha = \dfrac{b' - a'}{b - a} = \dfrac{-4}{i - 1} = 2 + 2i$.`,
          r`**Trouver $\beta$.** $\beta = 3 + i - (2 + 2i) = 1 - i$.`,
          r`**Rapport et angle.** $|\alpha| = 2\sqrt{2}$ et $\arg\alpha = \dfrac{\pi}{4}$.`,
          r`**Centre.** $\omega = \dfrac{\beta}{1 - \alpha} = \dfrac{1 - i}{-1 - 2i} = \dfrac{(1 - i)(-1 + 2i)}{5} = \dfrac{1 + 3i}{5}$.`,
          r`**Contrôler.** $(2 + 2i)i + 1 - i = -2 + 2i + 1 - i = -1 + i$ : c'est bien $B'$.`
        ]
      },
      {
        title: 'Méthode : Trouver un ensemble de points',
        example: r`Soient $A(0, 0)$ et $B(3, 0)$. Déterminer l'ensemble des points $M$ tels que $MA = 2MB$.`,
        steps: [
          r`**Élever au carré.** Les longueurs sont positives, donc $MA = 2MB$ équivaut à $MA^2 = 4MB^2$.`,
          r`**Passer aux coordonnées.** $x^2 + y^2 = 4\big((x - 3)^2 + y^2\big)$, soit $3x^2 + 3y^2 - 24x + 36 = 0$.`,
          r`**Réduire.** On divise par $3$ : $x^2 + y^2 - 8x + 12 = 0$, soit $(x - 4)^2 + y^2 = 4$.`,
          r`**Conclure.** C'est le cercle de centre $(4, 0)$ et de rayon $2$. Contrôle avec $M(2, 0)$ : $MA = 2$ et $MB = 1$.`
        ]
      },
      {
        title: 'Méthode : Écrire l\'équation d\'un plan et calculer une distance',
        example: r`Soient $A(1, 0, 0)$, $B(0, 2, 0)$ et $C(0, 0, 3)$. Trouver une équation du plan $(ABC)$, la distance de l'origine à ce plan et l'aire du triangle $ABC$.`,
        steps: [
          r`**Deux vecteurs du plan.** $\overrightarrow{AB} = (-1, 2, 0)$ et $\overrightarrow{AC} = (-1, 0, 3)$.`,
          r`**Un vecteur normal.** $\overrightarrow{AB} \wedge \overrightarrow{AC} = (6 - 0,\ 0 + 3,\ 0 + 2) = (6, 3, 2)$.`,
          r`**L'équation.** $6x + 3y + 2z + d = 0$ passe par $A$, donc $d = -6$ : $6x + 3y + 2z = 6$. On contrôle avec $B$ et $C$ : $6 = 6$.`,
          r`**La distance.** $\dfrac{|-6|}{\sqrt{36 + 9 + 4}} = \dfrac{6}{7}$.`,
          r`**L'aire.** La moitié de l'aire du parallélogramme : $\dfrac{\|(6, 3, 2)\|}{2} = \dfrac{7}{2}$. Contrôle par le volume de $OABC$ : $\dfrac{1}{3} \times \dfrac{7}{2} \times \dfrac{6}{7} = 1$, et aussi $\dfrac{1 \times 2 \times 3}{6} = 1$.`
        ]
      }
    ],
    traps: [
      r`Ellipse : $c^2 = a^2 - b^2$. Hyperbole : $c^2 = a^2 + b^2$. Ne pas échanger.`,
      r`Si le plus grand dénominateur est sous $y^2$, le grand axe de l'ellipse est vertical et les foyers sont sur $(Oy)$.`,
      r`$x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ n'est pas toujours un cercle : $(x - 1)^2 + (y + 2)^2 = -1$ est l'ensemble vide.`,
      r`Dans la distance à une droite ou à un plan, ne pas oublier de diviser par la norme du vecteur normal.`,
      r`Pas de barycentre si la somme des coefficients est nulle.`,
      r`$u \wedge v$ change de signe si on échange $u$ et $v$. Vérifier l'orthogonalité pour repérer une erreur de calcul.`,
      r`Dans l'espace, une seule équation $ax + by + cz + d = 0$ décrit un plan, pas une droite.`
    ],
    recap: [
      r`$\langle u, v \rangle = xx' + yy' = \|u\|\|v\|\cos\theta$, et $|\langle u, v \rangle| \le \|u\|\|v\|$.`,
      r`Distance à la droite $ax + by + c = 0$ : $\frac{|ax_A + by_A + c|}{\sqrt{a^2 + b^2}}$.`,
      r`Conique : $MF = e\,d(M, \mathcal{D})$. Ellipse si $e < 1$, parabole si $e = 1$, hyperbole si $e > 1$.`,
      r`Ellipse : $MF + MF' = 2a$. Hyperbole : $|MF - MF'| = 2a$.`,
      r`Devant une équation du second degré : compléter les carrés.`,
      r`Barycentre : $\sum \alpha_i\overrightarrow{MA_i} = S\,\overrightarrow{MG}$ pour tout $M$, si $S \neq 0$.`,
      r`$z' = az + b$ : rapport $|a|$, angle $\arg a$, centre $\frac{b}{1 - a}$ (si $a \neq 1$).`,
      r`Dans l'espace, $u \wedge v$ est orthogonal à $u$ et $v$, et sa norme est une aire.`
    ],
    flashcards: [
      { q: r`Énoncer l'inégalité de Cauchy-Schwarz et son cas d'égalité.`, a: r`$|\langle u, v \rangle| \le \|u\|\|v\|$, avec égalité si et seulement si $u$ et $v$ sont colinéaires.` },
      { q: r`Distance du point $A(x_A, y_A)$ à la droite $ax + by + c = 0$ ?`, a: r`$\dfrac{|ax_A + by_A + c|}{\sqrt{a^2 + b^2}}$.` },
      { q: r`Selon l'excentricité $e$, quelle est la nature d'une conique ?`, a: r`$0 < e < 1$ : ellipse ; $e = 1$ : parabole ; $e > 1$ : hyperbole.` },
      { q: r`Foyer et directrice de la parabole $y^2 = 2px$ ?`, a: r`Foyer $\left(\frac{p}{2}, 0\right)$, directrice $x = -\frac{p}{2}$.` },
      { q: r`Asymptotes de l'hyperbole $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ ?`, a: r`Les droites $y = \frac{b}{a}x$ et $y = -\frac{b}{a}x$.` },
      { q: r`Coordonnées du barycentre de $(A, a)$ et $(B, b)$ avec $a + b \neq 0$ ?`, a: r`$x_G = \dfrac{ax_A + bx_B}{a + b}$ et $y_G = \dfrac{ay_A + by_B}{a + b}$.` },
      { q: r`Comment définir l'ellipse avec ses deux foyers ?`, a: r`C'est l'ensemble des points $M$ tels que $MF + MF' = 2a$, avec $2a > FF'$.` },
      { q: r`Écriture complexe de la rotation de centre $\omega$ et d'angle $\theta$ ?`, a: r`$z' - \omega = e^{i\theta}(z - \omega)$.` },
      { q: r`Que représente $\|u \wedge v\|$ ?`, a: r`L'aire du parallélogramme construit sur $u$ et $v$ : $\|u\|\|v\|\sin\theta$.` },
      { q: r`Équation de la tangente à l'ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ au point $(x_0, y_0)$ ?`, a: r`$\frac{x_0x}{a^2} + \frac{y_0y}{b^2} = 1$.` }
    ]
  };
})();
