/**
 * Cours crpe-09 : Triangles : Pythagore, Thalès, trigonométrie et angles. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-09'] = {
    title: r`PE-09 : Triangles : Pythagore, Thalès, trigonométrie et angles`,
    domain: r`Espace et géométrie`,
    intro: r`Comment connaître la hauteur d'un arbre sans y grimper ? Comment vérifier qu'un mur est bien d'équerre ? Le triangle répond à ces deux questions.

**La question du chapitre :** que peut-on **déduire** d'un triangle dont on connaît seulement quelques mesures ? Chaque théorème est un outil. Il faut savoir à quoi il sert, vérifier qu'on a le droit de l'utiliser, puis rédiger.

En géométrie, une figure ne prouve rien : on raisonne avec des propriétés.`,
    prerequis: [
      { id: 'crpe-02', pour: r`fractions égales` },
      { id: 'crpe-03', pour: r`carrés et racines carrées` },
      { id: 'crpe-04', pour: r`résoudre une équation comme $\dfrac{x}{5} = \dfrac{6}{4}$` },
      { id: 'crpe-05', pour: r`proportionnalité, produit en croix` }
    ],
    objectives: [
      r`Calculer un angle avec la somme des angles d'un triangle et avec deux droites parallèles.`,
      r`Dire si trois longueurs permettent de construire un triangle ; utiliser les cas d'égalité des triangles.`,
      r`Connaître les droites remarquables, le cercle circonscrit et la droite des milieux.`,
      r`Calculer une longueur avec le théorème de Pythagore ; démontrer qu'un triangle est rectangle ou ne l'est pas.`,
      r`Calculer une longueur avec le théorème de Thalès ; démontrer que deux droites sont parallèles ou ne le sont pas.`,
      r`Reconnaître des triangles semblables.`,
      r`Calculer une longueur ou un angle avec la trigonométrie.`
    ],
    keyPoints: [
      {
        title: r`1. Les angles`,
        content: r`Un angle mesure une ouverture : un tour complet fait $360°$, un angle plat $180°$, un angle droit $90°$.

:::definition Vocabulaire
• Deux angles sont **adjacents** s'ils ont le même sommet, un côté commun, et sont de part et d'autre de ce côté.
• Ils sont **supplémentaires** si leur somme est $180°$, **complémentaires** si elle est $90°$.
• Ils sont **opposés par le sommet** si les côtés de l'un prolongent les côtés de l'autre.
:::

:::propriete
Deux angles opposés par le sommet sont égaux.
:::

:::idee Pourquoi ?
Deux droites se coupent. Chacun des deux angles opposés forme un angle plat avec le **même** angle voisin. Chacun vaut donc $180°$ moins cet angle.
:::

**Deux droites parallèles coupées par une sécante** forment des angles égaux deux à deux.

<svg class="geo-svg-figure" viewBox="0 0 345 168" width="345" height="168" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux droites parallèles coupées par une sécante. À gauche, deux angles alternes-internes égaux, entre les parallèles et de part et d’autre de la sécante. À droite, deux angles correspondants égaux, du même côté de la sécante et placés de la même façon." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><path d="M89.3 44 L67.3 44 A22 22 0 0 0 78.7 63.3 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity=".25" stroke="none"/><path d="M67.3 44 A22 22 0 0 0 78.7 63.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M56.3 104 L78.3 104 A22 22 0 0 0 66.9 84.7 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity=".25" stroke="none"/><path d="M78.3 104 A22 22 0 0 0 66.9 84.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="8" y1="44" x2="158" y2="44" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="8" y1="104" x2="158" y2="104" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="108" y1="10" x2="38.7" y2="136" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="83" y="158" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">alternes-internes</text><path d="M267.3 44 L289.3 44 A22 22 0 0 0 277.9 24.7 Z" fill="var(--fig-vert, #047857)" fill-opacity=".25" stroke="none"/><path d="M289.3 44 A22 22 0 0 0 277.9 24.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><path d="M234.3 104 L256.3 104 A22 22 0 0 0 244.9 84.7 Z" fill="var(--fig-vert, #047857)" fill-opacity=".25" stroke="none"/><path d="M256.3 104 A22 22 0 0 0 244.9 84.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><line x1="186" y1="44" x2="336" y2="44" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="186" y1="104" x2="336" y2="104" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="286" y1="10" x2="216.7" y2="136" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="261" y="158" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">correspondants</text></g></svg>

:::propriete Angles et parallèles
• Si deux droites sont parallèles, les angles **alternes-internes** sont égaux, et les angles **correspondants** aussi.
• Réciproquement, si deux angles alternes-internes (ou correspondants) sont égaux, les droites sont parallèles.
:::

:::theoreme Somme des angles d'un triangle
La somme des trois angles d'un triangle vaut $180°$.
:::

<svg class="geo-svg-figure" viewBox="0 0 330 172" width="330" height="172" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle ABC et la parallèle à (BC) passant par A. Les angles en B et en C se retrouvent en A, de part et d’autre de l’angle du triangle : les trois angles forment un angle plat." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><path d="M50 140 L66.8 120.2 A26 26 0 0 1 76 140 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity=".25" stroke="none"/><path d="M66.8 120.2 A26 26 0 0 1 76 140" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M140 34 L114 34 A26 26 0 0 0 123.2 53.8 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity=".25" stroke="none"/><path d="M114 34 A26 26 0 0 0 123.2 53.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M280 140 L256.1 121.9 A30 30 0 0 0 250 140 Z" fill="var(--fig-vert, #047857)" fill-opacity=".25" stroke="none"/><path d="M256.1 121.9 A30 30 0 0 0 250 140" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><path d="M140 34 L170 34 A30 30 0 0 1 163.9 52.1 Z" fill="var(--fig-vert, #047857)" fill-opacity=".25" stroke="none"/><path d="M170 34 A30 30 0 0 1 163.9 52.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><path d="M140 34 L125.8 50.8 A22 22 0 0 0 157.5 47.3 Z" fill="var(--fig-orange, #b45309)" fill-opacity=".25" stroke="none"/><path d="M125.8 50.8 A22 22 0 0 0 157.5 47.3" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><line x1="20" y1="34" x2="310" y2="34" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-dasharray="5 4"/><polygon points="140,34 50,140 280,140" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2" stroke-linejoin="round"/><text x="140" y="24" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="38" y="154" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="292" y="154" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="300" y="26" fill="var(--text-main, #0f172a)" text-anchor="middle">(d)</text></g></svg>

:::demonstration
1. Soit $ABC$ un triangle. On trace la droite $(d)$ parallèle à $(BC)$ passant par $A$.
2. Les droites $(d)$ et $(BC)$ sont parallèles, coupées par $(AB)$. Les deux angles bleus sont alternes-internes, donc égaux.
3. De même avec la sécante $(AC)$ : les deux angles verts sont égaux.
4. En $A$, l'angle bleu, l'angle du triangle et l'angle vert forment un angle plat : leur somme est $180°$.
5. C'est aussi la somme des trois angles du triangle.
:::

:::exemple
Un triangle a deux angles de $50°$ et $70°$. Le troisième mesure $180 - (50 + 70) = 60$ degrés.
:::

:::propriete Triangles particuliers
• Triangle **isocèle** : les deux angles à la base sont égaux.
• Triangle **équilatéral** : chaque angle mesure $180° \div 3 = 60°$.
• Triangle **rectangle** : les deux angles aigus sont complémentaires.
:::

:::question Un triangle isocèle a un angle au sommet de $40°$. Combien mesurent les deux autres ?
Il reste $180 - 40 = 140$ degrés pour deux angles égaux : $140 \div 2 = 70$ degrés chacun.
:::`
      },
      {
        title: r`2. Construire un triangle : est-il possible ? Est-il unique ?`,
        content: r`Prenez trois baguettes de $3$, $4$ et $8$ cm. Impossible de former un triangle : les deux petites, bout à bout, ne font que $7$ cm.

:::theoreme Inégalité triangulaire
Pour trois points $A$, $B$ et $C$ : $\ AC \leq AB + BC$. Il y a égalité si et seulement si $B$ est sur le segment $[AC]$.
:::

**En pratique, on compare la plus grande longueur à la somme des deux autres.**

| La plus grande longueur est… | Conclusion | Exemple |
|:---|:---|:---|
| inférieure à la somme | le triangle existe | $4$, $6$, $9$ : $9 < 10$ |
| égale à la somme | les points sont alignés (triangle aplati) | $3$, $5$, $8$ : $8 = 8$ |
| supérieure à la somme | aucun triangle | $3$, $4$, $8$ : $8 > 7$ |

**Quand un triangle est-il entièrement fixé ?** Il suffit de trois informations bien choisies.

:::definition Triangles égaux
Deux triangles sont **égaux** si leurs côtés sont deux à deux de même longueur. Ils sont alors superposables, et leurs angles sont aussi égaux deux à deux.
:::

:::theoreme Cas d'égalité des triangles
Deux triangles sont égaux s'ils ont :
• leurs **trois côtés** de mêmes longueurs ;
• ou **un angle** de même mesure compris **entre deux côtés** de mêmes longueurs ;
• ou **un côté** de même longueur compris **entre deux angles** de mêmes mesures.
:::

:::contre-exemple Trois angles égaux ne suffisent pas
Deux triangles équilatéraux de côtés $2$ cm et $5$ cm ont les mêmes angles, mais ils ne sont pas superposables. On dira qu'ils sont **semblables** (partie 6).
:::

:::question $O$ est le milieu de $[AC]$ et de $[BD]$. Pourquoi les triangles $OAB$ et $OCD$ sont-ils égaux ?
$OA = OC$ et $OB = OD$, car $O$ est le milieu des deux segments. Les angles en $O$ sont opposés par le sommet, donc égaux. Un angle égal entre deux côtés égaux : les triangles sont égaux. On en déduit $AB = CD$.
:::`
      },
      {
        title: r`3. Les droites remarquables d'un triangle`,
        content: r`Quatre familles de droites portent un nom. On les confond facilement : le tableau dit ce qui les définit.

| Droite | Passe par… | Condition | Les trois se coupent |
|:---|:---|:---|:---|
| **Médiatrice** | le milieu d'un côté | perpendiculaire à ce côté | au centre du cercle circonscrit |
| **Hauteur** | un sommet | perpendiculaire au côté opposé | à l'orthocentre |
| **Médiane** | un sommet | passe par le milieu du côté opposé | au centre de gravité |
| **Bissectrice** | un sommet | partage l'angle en deux angles égaux | au centre du cercle inscrit |

<svg class="geo-svg-figure" viewBox="0 0 350 316" width="350" height="316" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre triangles ABC identiques avec une droite remarquable : la médiatrice de [BC], perpendiculaire en son milieu ; la hauteur issue de A, perpendiculaire à (BC) ; la médiane issue de A, qui joint le milieu de [BC] ; la bissectrice issue de A, qui partage l’angle en deux." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="87" y1="128" x2="87" y2="22" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><polyline points="95,110 95,102 87,102" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-linejoin="round"/><line x1="52.3" y1="115" x2="52.3" y2="105" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="56.8" y1="115" x2="56.8" y2="105" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="117.3" y1="115" x2="117.3" y2="105" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="121.8" y1="115" x2="121.8" y2="105" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="67,26 22,110 152,110" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.9" stroke-linejoin="round"/><text x="67" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="13" y="124" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="161" y="124" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="87" y="146" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">médiatrice de [BC]</text><line x1="245" y1="26" x2="245" y2="110" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polyline points="253,110 253,102 245,102" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4" stroke-linejoin="round"/><polygon points="245,26 200,110 330,110" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.9" stroke-linejoin="round"/><text x="245" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="191" y="124" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="339" y="124" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="265" y="146" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">hauteur issue de A</text><line x1="67" y1="186" x2="87" y2="270" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><line x1="52.3" y1="275" x2="52.3" y2="265" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="56.8" y1="275" x2="56.8" y2="265" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="117.3" y1="275" x2="117.3" y2="265" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="121.8" y1="275" x2="121.8" y2="265" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="67,186 22,270 152,270" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.9" stroke-linejoin="round"/><text x="67" y="178" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="13" y="284" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="161" y="284" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="87" y="306" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">médiane issue de A</text><path d="M245 186 L235.6 203.6 A20 20 0 0 0 248 205.8 Z" fill="var(--fig-orange, #b45309)" fill-opacity=".25" stroke="none"/><path d="M235.6 203.6 A20 20 0 0 0 248 205.8" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><path d="M245 186 L248.7 210.7 A25 25 0 0 0 262.8 203.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity=".25" stroke="none"/><path d="M248.7 210.7 A25 25 0 0 0 262.8 203.6" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><line x1="245" y1="186" x2="257.7" y2="270" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><polygon points="245,186 200,270 330,270" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.9" stroke-linejoin="round"/><text x="245" y="178" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="191" y="284" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="339" y="284" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="265" y="306" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">bissectrice issue de A</text></g></svg>

:::propriete Médiatrice et distance
Un point est sur la médiatrice de $[AB]$ si et seulement s'il est à la **même distance** de $A$ et de $B$.
:::

:::demonstration Les trois médiatrices se coupent en un même point
1. Les médiatrices de $[AB]$ et de $[BC]$ se coupent en un point $O$.
2. $O$ est sur la première : $OA = OB$. Il est sur la seconde : $OB = OC$.
3. Donc $OA = OC$ : $O$ est aussi sur la médiatrice de $[AC]$.
4. Le cercle de centre $O$ qui passe par $A$ passe par $B$ et $C$ : c'est le **cercle circonscrit**.
:::

:::exemple À quoi sert la médiane ?
Une médiane partage le triangle en deux triangles de **même aire**. Leurs bases sont les deux moitiés d'un même côté, et ils ont la même hauteur.
:::

:::attention
Dans un triangle qui a un angle obtus (plus de $90°$), certaines hauteurs tombent **à l'extérieur** du triangle, sur le prolongement du côté. L'orthocentre et le centre du cercle circonscrit sont aussi à l'extérieur.
:::

:::question Dans un triangle isocèle en $A$, que dire des droites issues de $A$ ?
La hauteur, la médiane et la bissectrice issues de $A$ sont une seule et même droite. C'est aussi la médiatrice de $[BC]$ et l'axe de symétrie du triangle.
:::`
      },
      {
        title: r`4. La droite des milieux`,
        content: r`On relie les milieux de deux côtés d'un triangle. On obtient un petit segment qui « ressemble » au troisième côté.

<svg class="geo-svg-figure" viewBox="0 0 330 170" width="330" height="170" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle ABC avec I milieu de [AB] et J milieu de [AC] : la droite (IJ) est parallèle à (BC) et IJ est la moitié de BC." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="130,26 40,140 270,140" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--text-main, #0f172a)" stroke-width="2" stroke-linejoin="round"/><line x1="44.8" y1="83" x2="240.3" y2="83" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="103.6" y1="51.4" x2="111.4" y2="57.6" stroke="var(--fig-vert, #047857)" stroke-width="1.7"/><line x1="58.6" y1="108.4" x2="66.4" y2="114.6" stroke="var(--fig-vert, #047857)" stroke-width="1.7"/><line x1="160.1" y1="57" x2="166.4" y2="49.2" stroke="var(--fig-vert, #047857)" stroke-width="1.7"/><line x1="163.6" y1="59.8" x2="169.9" y2="52" stroke="var(--fig-vert, #047857)" stroke-width="1.7"/><line x1="230.1" y1="114" x2="236.4" y2="106.2" stroke="var(--fig-vert, #047857)" stroke-width="1.7"/><line x1="233.6" y1="116.8" x2="239.9" y2="109" stroke="var(--fig-vert, #047857)" stroke-width="1.7"/><circle cx="85" cy="83" r="3.2" fill="var(--fig-rouge, #dc2626)"/><circle cx="200" cy="83" r="3.2" fill="var(--fig-rouge, #dc2626)"/><text x="130" y="17" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="28" y="152" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="282" y="152" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="73" y="77" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">I</text><text x="212" y="77" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">J</text></g></svg>

:::theoreme Droite des milieux
Dans un triangle $ABC$, soit $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$.
1. $(IJ)$ est parallèle à $(BC)$.
2. $IJ = \dfrac{BC}{2}$.
3. La parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en son milieu.
:::

:::demonstration Points 1 et 2
1. Soit $K$ le point tel que $J$ est le milieu de $[IK]$.
2. $J$ est aussi le milieu de $[AC]$. Les diagonales de $AICK$ ont le même milieu : c'est un parallélogramme.
3. Donc les segments $[AI]$ et $[KC]$ sont parallèles et de même longueur, dans le même sens de $A$ vers $I$ et de $K$ vers $C$.
4. Comme $I$ est le milieu de $[AB]$, on peut remplacer $[AI]$ par $[IB]$. Donc $IBCK$ est un parallélogramme.
5. Ainsi $(IK)$ est parallèle à $(BC)$ et $IK = BC$. Or $IJ$ est la moitié de $IK$ : $IJ = \dfrac{BC}{2}$.
:::

:::demonstration Point 3
Par $I$, il ne passe qu'une seule parallèle à $(BC)$. D'après le point 1, c'est la droite $(IJ)$. Elle coupe $[AC]$ en $J$, son milieu.
:::

:::exemple
Si $BC = 10$ cm, alors $IJ = 5$ cm. On peut aussi raisonner dans l'autre sens : si $IJ = 3{,}7$ cm, alors $BC = 7{,}4$ cm.
:::`
      },
      {
        title: r`5. Le théorème de Pythagore`,
        content: r`Il relie les trois côtés d'un triangle rectangle. Le côté opposé à l'angle droit est l'**hypoténuse** : c'est le plus long.

<svg class="geo-svg-figure" viewBox="0 0 345 192" width="345" height="192" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle rectangle en A de côtés 3, 4 et 5. Les carrés construits sur les côtés de l’angle droit ont pour aires 9 et 16 ; le carré construit sur l’hypoténuse a pour aire 25." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="118,128 118,89 79,89 79,128" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.25" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="118,128 170,128 170,180 118,180" fill="var(--fig-vert, #047857)" fill-opacity="0.22" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="118,89 170,128 209,76 157,37" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="118,128 118,89 170,128" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="118,120 126,120 126,128" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-linejoin="round"/><text x="108" y="144" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="108" y="84" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="184" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="98.5" y="113.5" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="17" font-weight="700">9</text><text x="144" y="159" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="17" font-weight="700">16</text><text x="163.5" y="87.5" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="17" font-weight="700">25</text><text x="285" y="96" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">AB = 3</text><text x="285" y="120" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">AC = 4</text><text x="285" y="144" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">BC = 5</text><text x="285" y="174" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">9 + 16 = 25</text></g></svg>

:::theoreme Pythagore
Si un triangle $ABC$ est rectangle en $A$, alors
$$BC^2 = AB^2 + AC^2.$$
:::

:::demonstration
On note $a = BC$ l'hypoténuse, $b = AC$ et $c = AB$.
1. On place quatre triangles identiques dans un carré de côté $b + c$, un dans chaque coin.
2. Au milieu, il reste une figure à quatre côtés de longueur $a$. Ses angles sont droits, car les deux angles aigus du triangle font $90°$ à eux deux : c'est un carré, d'aire $a^2$.
3. L'aire totale est $(b + c)^2 = b^2 + 2bc + c^2$. C'est aussi $4 \times \dfrac{bc}{2} + a^2 = 2bc + a^2$.
4. Donc $b^2 + 2bc + c^2 = 2bc + a^2$, et on retire $2bc$ : $a^2 = b^2 + c^2$.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 176" width="345" height="176" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un carré de côté b + c contient quatre triangles rectangles identiques, un dans chaque coin, et un carré central de côté a." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="40,22 90,22 40,112" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="180,22 180,72 90,22" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="180,162 130,162 180,72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="40,162 40,112 130,162" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="90,22 180,72 130,162 40,112" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.15" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><text x="110" y="98" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="19" font-weight="700">a²</text><text x="65" y="16" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">c</text><text x="135" y="16" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">b</text><text x="29" y="71" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">b</text><text x="29" y="141" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">c</text><text x="127" y="67" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">a</text><text x="265" y="70" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">4 triangles</text><text x="265" y="90" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">d’aire bc/2</text><text x="265" y="124" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">1 carré d’aire a²</text></g></svg>

:::exemple Calculer l'hypoténuse, puis un autre côté
• Côtés de l'angle droit $6$ et $8$ : $BC^2 = 36 + 64 = 100$, donc $BC = 10$.
• Hypoténuse $13$, un côté $5$ : $AC^2 = 169 - 25 = 144$, donc $AC = 12$.
:::

**Le théorème marche dans les deux sens.** C'est ce qui permet de prouver qu'un angle est droit. On note $[BC]$ le plus grand côté.

| On constate | On conclut | Nom |
|:---|:---|:---|
| $BC^2 = AB^2 + AC^2$ | le triangle est rectangle en $A$ | **réciproque** |
| $BC^2 \neq AB^2 + AC^2$ | le triangle n'est **pas** rectangle | **contraposée** |

:::question Un triangle a pour côtés $5$, $6$ et $8$ cm. Est-il rectangle ?
Le plus grand côté est $8$ : $8^2 = 64$. Et $5^2 + 6^2 = 25 + 36 = 61$. Comme $64 \neq 61$, d'après la contraposée du théorème de Pythagore, il n'est pas rectangle.
:::

:::attention
On calcule toujours **séparément** le carré du plus grand côté et la somme des deux autres carrés, puis on compare. Écrire l'égalité dès le début, c'est supposer ce qu'on veut prouver.
:::`
      },
      {
        title: r`6. Le théorème de Thalès et les triangles semblables`,
        content: r`Quand on agrandit un triangle, toutes ses longueurs sont multipliées par le même nombre. C'est tout le contenu du théorème de Thalès.

<svg class="geo-svg-figure" viewBox="0 0 350 188" width="350" height="188" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux configurations de Thalès. À gauche, le triangle AMN est dans le triangle ABC. À droite, les points M et N sont de l’autre côté de A. Dans les deux cas, (MN) est parallèle à (BC)." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="70,24 14,140 158,140" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.9" stroke-linejoin="round"/><line x1="42" y1="82" x2="114" y2="82" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="14" y1="140" x2="158" y2="140" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><text x="70" y="16" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="29" y="85" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">M</text><text x="126" y="85" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">N</text><text x="12" y="157" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="162" y="157" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="86" y="178" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">triangles emboîtés</text><line x1="293" y1="20.1" x2="212" y2="140" stroke="var(--text-main, #0f172a)" stroke-width="1.9"/><line x1="219.8" y1="20.1" x2="330" y2="140" stroke="var(--text-main, #0f172a)" stroke-width="1.9"/><line x1="293" y1="20.1" x2="219.8" y2="20.1" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="212" y1="140" x2="330" y2="140" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><text x="247" y="71" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="305" y="20.1" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">M</text><text x="208.8" y="20.1" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">N</text><text x="210" y="157" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="334" y="157" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="270" y="178" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">« papillon »</text></g></svg>

:::theoreme Thalès
Soient $A$, $M$, $B$ alignés et $A$, $N$, $C$ alignés, dans l'une des deux configurations de la figure. Si $(MN)$ est parallèle à $(BC)$, alors
$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}.$$
:::

:::idee Comment ne pas se tromper de quotients ?
En haut, les trois côtés d'un triangle : $AM$, $AN$, $MN$. En bas, les trois côtés **correspondants** de l'autre : $AB$, $AC$, $BC$. Le tableau à deux lignes est un tableau de proportionnalité.
:::

:::exemple
$AM = 4$, $AB = 10$, $BC = 15$, et $(MN)$ est parallèle à $(BC)$. Alors $\dfrac{4}{10} = \dfrac{MN}{15}$, donc $MN = 15 \times 0{,}4 = 6$.
:::

**Pour savoir si deux droites sont parallèles**, on compare $\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$.

| Ce qu'on constate | Ce qu'on conclut | Nom |
|:---|:---|:---|
| Les quotients sont **égaux**, et les points sont alignés **dans le même ordre** | $(MN)$ et $(BC)$ sont parallèles | **réciproque** |
| Les quotients sont **différents** | $(MN)$ et $(BC)$ ne sont pas parallèles | **contraposée** |

:::question $AM = 3$, $AB = 7$, $AN = 4$, $AC = 9$ (triangles emboîtés). Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?
$\dfrac{3}{7} = \dfrac{27}{63}$ et $\dfrac{4}{9} = \dfrac{28}{63}$. Les quotients sont différents. Si les droites étaient parallèles, le théorème de Thalès donnerait des quotients égaux. Donc elles ne sont **pas** parallèles.
:::

:::definition Triangles semblables
Deux triangles sont **semblables** s'ils ont les mêmes angles. Leurs côtés correspondants sont alors proportionnels : l'un est un agrandissement de l'autre.
:::

:::remarque
Il suffit de vérifier **deux** angles : le troisième est alors le même, puisque la somme vaut toujours $180°$.
:::`
      },
      {
        title: r`7. Trigonométrie : relier angles et longueurs`,
        content: r`Dans tous les triangles rectangles qui ont le même angle aigu, les côtés sont proportionnels, car ces triangles sont semblables. Les quotients de leurs côtés ne dépendent donc que de l'angle. On leur a donné des noms.

<svg class="geo-svg-figure" viewBox="0 0 330 164" width="330" height="164" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle rectangle en A. Pour l’angle en B : [AB] est le côté adjacent, [AC] le côté opposé, [BC] l’hypoténuse." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><path d="M40 130 L76 130 A36 36 0 0 0 72.1 113.8 Z" fill="var(--fig-orange, #b45309)" fill-opacity=".25" stroke="none"/><path d="M76 130 A36 36 0 0 0 72.1 113.8" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><line x1="40" y1="130" x2="250" y2="130" stroke="var(--fig-vert, #047857)" stroke-width="3"/><line x1="250" y1="130" x2="250" y2="24" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="40" y1="130" x2="250" y2="24" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><polyline points="239,130 239,119 250,119" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-linejoin="round"/><text x="262" y="144" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="28" y="142" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="262" y="24" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="145" y="152" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">côté adjacent</text><text x="258" y="82" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-weight="700">opposé</text><text x="118" y="66" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">hypoténuse</text></g></svg>

:::definition Cosinus, sinus, tangente
Pour un angle aigu d'un triangle **rectangle** :
$$\begin{aligned} \cos &= \frac{\text{côté adjacent}}{\text{hypoténuse}} \\ \sin &= \frac{\text{côté opposé}}{\text{hypoténuse}} \\ \tan &= \frac{\text{côté opposé}}{\text{côté adjacent}} \end{aligned}$$
:::

**Choisir la bonne formule** : on repère le côté connu et le côté cherché.

| Les deux côtés en jeu | Formule |
|:---|:---|
| adjacent et hypoténuse | cosinus |
| opposé et hypoténuse | sinus |
| opposé et adjacent | tangente |

:::exemple Calculer un angle
Dans un triangle rectangle, le côté opposé à l'angle $\widehat{B}$ mesure $3$ et le côté adjacent $4$. Alors $\tan \widehat{B} = \dfrac{3}{4} = 0{,}75$. La touche $\tan^{-1}$ (ou arctan) donne $\widehat{B} \approx 37°$.
:::

:::attention
La calculatrice doit être en **degrés**. Test rapide : $\cos 60°$ doit afficher $0{,}5$.
:::

:::question Peut-on trouver $\sin \widehat{B} = 1{,}2$ ?
Non. L'hypoténuse est le plus long côté, donc le sinus et le cosinus d'un angle aigu sont toujours compris entre $0$ et $1$. Un résultat de $1{,}2$ signale une erreur.
:::`
      },
      {
        title: r`8. Triangle rectangle et cercle`,
        content: r`Prenez un cercle et un de ses diamètres. Reliez les deux extrémités à n'importe quel autre point du cercle : l'angle est toujours droit.

<svg class="geo-svg-figure" viewBox="0 0 330 196" width="330" height="196" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle de diamètre [BC] et de centre O. Un point A du cercle, relié à B et à C, forme un angle droit ; un autre point du cercle aussi." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><circle cx="165" cy="104" r="78" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><line x1="87" y1="104" x2="217.2" y2="46" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="217.2" y1="46" x2="243" y2="104" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="209,49.7 212.6,57.9 220.9,54.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.4" stroke-linejoin="round"/><polygon points="128.4,35.1 87,104 243,104" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><polyline points="123.2,43.7 131.8,48.9 137,40.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-linejoin="round"/><line x1="165" y1="104" x2="128.4" y2="35.1" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><circle cx="165" cy="104" r="3.2" fill="var(--text-main, #0f172a)"/><text x="122.4" y="26.1" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="74" y="110" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="256" y="110" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="165" y="124" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">O</text><line x1="126" y1="109" x2="126" y2="99" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="204" y1="109" x2="204" y2="99" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><line x1="151.1" y1="67.2" x2="142.3" y2="71.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/></g></svg>

:::theoreme
• Si $ABC$ est rectangle en $A$, alors son cercle circonscrit a pour diamètre l'hypoténuse $[BC]$. Son centre $O$ est le milieu de $[BC]$, et $OA = OB = OC = \dfrac{BC}{2}$.
• Réciproquement, si $A$ est sur le cercle de diamètre $[BC]$, distinct de $B$ et de $C$, alors $ABC$ est rectangle en $A$.
:::

:::demonstration
Soit $O$ le milieu de $[BC]$, et $D$ le point tel que $O$ est le milieu de $[AD]$.
1. Les diagonales de $ABDC$ ont le même milieu : c'est un parallélogramme.
2. **Sens direct.** Si l'angle en $A$ est droit, ce parallélogramme est un rectangle. Ses diagonales sont égales : $AD = BC$. Donc $OA = \dfrac{AD}{2} = \dfrac{BC}{2}$.
3. **Réciproque.** Si $OA = \dfrac{BC}{2}$, alors $AD = BC$. Un parallélogramme dont les diagonales ont la même longueur est un rectangle. L'angle en $A$ est donc droit.
:::

:::exemple Tracer un angle droit sans équerre
On trace un cercle, un diamètre $[BC]$, puis un point $A$ sur le cercle, distinct de $B$ et de $C$. L'angle $\widehat{BAC}$ est droit.
:::

:::question Un triangle rectangle a une hypoténuse de $10$ cm. Quelle est la longueur de la médiane issue de l'angle droit ?
Cette médiane joint le sommet de l'angle droit au milieu de l'hypoténuse, qui est le centre du cercle. C'est un rayon : $5$ cm.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| Il applique Pythagore dans un triangle quelconque. | Il oublie la condition « rectangle ». | Faire écrire d'abord « Dans le triangle … rectangle en … ». |
| $AB^2 = BC^2 + AC^2$ alors que l'hypoténuse est $[BC]$. | Il ne repère pas l'hypoténuse. | La colorier : elle est en face de l'angle droit. |
| Il confond médiane et médiatrice. | Les deux passent par un milieu. | La médiane part d'un sommet ; la médiatrice est perpendiculaire. |
| $\frac{AM}{MB} = \frac{MN}{BC}$ | Il prend un morceau de côté au lieu du côté entier. | Dessiner les deux triangles séparément. |
| « On voit que c'est un angle droit. » | Il s'appuie sur le dessin. | Demander quelle propriété le prouve. |

:::exemple Rédiger une analyse
« L'élève utilise $MB$, qui n'est pas un côté du grand triangle $ABC$. Les rapports du théorème de Thalès comparent les côtés de $AMN$ à ceux de $ABC$. Il faut donc écrire $\dfrac{AM}{AB} = \dfrac{MN}{BC}$. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Démontrer qu'un triangle est rectangle, ou ne l'est pas`,
        example: r`$EFG$ a pour côtés $EF = 7{,}2$ cm, $FG = 9$ cm et $EG = 5{,}4$ cm. Est-il rectangle ?`,
        steps: [
          r`**Repérer le plus grand côté.** C'est $[FG]$. On calcule $FG^2 = 9^2 = 81$.`,
          r`**Calculer la somme des deux autres carrés.** $EF^2 + EG^2 = 51{,}84 + 29{,}16 = 81$.`,
          r`**Comparer.** $FG^2 = EF^2 + EG^2$.`,
          r`**Conclure.** D'après la **réciproque** du théorème de Pythagore, $EFG$ est rectangle en $E$, le sommet opposé à $[FG]$. Si les deux résultats étaient différents, on citerait la contraposée.`
        ]
      },
      {
        title: r`Méthode : Calculer une longueur avec le théorème de Thalès`,
        example: r`Un bâton de $1{,}5$ m a une ombre de $2$ m. Au même moment, un arbre a une ombre de $12$ m. Le bâton et l'arbre sont verticaux. Quelle est la hauteur de l'arbre ?`,
        steps: [
          r`**Vérifier les conditions.** Le bâton et l'arbre sont tous les deux perpendiculaires au sol, donc parallèles. On place les deux ombres sur une même droite, avec la même extrémité.`,
          r`**Écrire les quotients.** $\dfrac{\text{ombre du bâton}}{\text{ombre de l'arbre}} = \dfrac{\text{hauteur du bâton}}{\text{hauteur de l'arbre}}$, soit $\dfrac{2}{12} = \dfrac{1{,}5}{h}$.`,
          r`**Calculer.** $h = \dfrac{12 \times 1{,}5}{2} = 9$.`,
          r`**Conclure et contrôler.** L'arbre mesure $9$ m. Son ombre est $6$ fois plus longue que celle du bâton, et $6 \times 1{,}5 = 9$.`
        ]
      },
      {
        title: r`Méthode : Démontrer que deux droites sont parallèles, ou ne le sont pas`,
        example: r`$A$, $M$, $B$ sont alignés dans cet ordre, $A$, $N$, $C$ aussi. $AM = 6$, $AB = 15$, $AN = 8$, $AC = 20$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?`,
        steps: [
          r`**Calculer séparément.** $\dfrac{AM}{AB} = \dfrac{6}{15} = 0{,}4$ et $\dfrac{AN}{AC} = \dfrac{8}{20} = 0{,}4$.`,
          r`**Comparer.** Les quotients sont égaux, et les points sont alignés dans le même ordre.`,
          r`**Conclure.** D'après la **réciproque** du théorème de Thalès, $(MN)$ et $(BC)$ sont parallèles.`,
          r`**Autre cas.** Avec $AC = 21$, on aurait $\dfrac{8}{21} \approx 0{,}38$. Les quotients seraient différents : d'après la **contraposée**, les droites ne seraient pas parallèles.`
        ]
      },
      {
        title: r`Méthode : Calculer une hauteur inaccessible avec la trigonométrie`,
        example: r`À $12$ m du pied d'un arbre, on vise son sommet sous un angle de $35°$ avec l'horizontale. L'œil est au niveau du sol. Quelle est la hauteur de l'arbre ?`,
        steps: [
          r`**Repérer le triangle rectangle.** L'arbre est vertical et le sol horizontal : l'angle est droit au pied de l'arbre.`,
          r`**Nommer les côtés.** On cherche la hauteur $h$, côté **opposé** à l'angle. On connaît $12$ m, le côté **adjacent**.`,
          r`**Choisir la formule.** Opposé et adjacent : la tangente. $\tan 35° = \dfrac{h}{12}$.`,
          r`**Calculer.** $h = 12 \times \tan 35° \approx 8{,}4$ m.`,
          r`**Contrôler.** À $45°$, la hauteur serait égale à $12$ m. Avec un angle plus petit, on trouve moins : c'est cohérent.`
        ]
      },
      {
        title: r`Méthode : Utiliser la droite des milieux`,
        example: r`Dans le triangle $RST$, $M$ est le milieu de $[RS]$, $N$ celui de $[RT]$, et $ST = 7{,}4$ cm. Démontrer que $(MN)$ est parallèle à $(ST)$ et calculer $MN$.`,
        steps: [
          r`**Citer les données.** Dans le triangle $RST$, $M$ et $N$ sont les milieux des côtés $[RS]$ et $[RT]$.`,
          r`**Citer le théorème.** D'après le théorème de la droite des milieux, $(MN)$ est parallèle à $(ST)$ et $MN = \dfrac{ST}{2}$.`,
          r`**Conclure.** $MN = 7{,}4 \div 2 = 3{,}7$ cm.`
        ]
      }
    ],
    traps: [
      r`Une figure ou une mesure ne prouve rien : il faut citer une propriété et vérifier ses hypothèses.`,
      r`Pythagore, cosinus, sinus et tangente ne s'utilisent que dans un triangle **rectangle**.`,
      r`Pour montrer qu'un triangle n'est **pas** rectangle, on cite la contraposée de Pythagore, pas la réciproque.`,
      r`La réciproque de Thalès exige des points alignés **dans le même ordre**.`,
      r`$BC^2 = 100$ donne $BC = 10$, et non $100$ : il ne faut pas oublier la racine carrée.`,
      r`On garde les valeurs exactes jusqu'au bout, et on n'arrondit qu'à la fin.`,
      r`Trois angles égaux donnent des triangles semblables, pas forcément égaux.`
    ],
    recap: [
      r`La somme des angles d'un triangle vaut $180°$.`,
      r`Un triangle existe si le plus grand côté est plus court que la somme des deux autres.`,
      r`Droite des milieux : parallèle au troisième côté et moitié de sa longueur.`,
      r`Pythagore : triangle rectangle en $A$ si et seulement si $BC^2 = AB^2 + AC^2$.`,
      r`Thalès : si $(MN)$ est parallèle à $(BC)$, $\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$.`,
      r`Quotients différents : les droites ne sont pas parallèles (contraposée de Thalès).`,
      r`$\cos = \frac{\text{adjacent}}{\text{hypoténuse}}$, $\ \sin = \frac{\text{opposé}}{\text{hypoténuse}}$, $\ \tan = \frac{\text{opposé}}{\text{adjacent}}$.`,
      r`$A$ sur le cercle de diamètre $[BC]$, distinct de $B$ et $C$ : $ABC$ est rectangle en $A$.`
    ],
    flashcards: [
      { q: r`Quelle est l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent $6$ et $8$ ?`, a: r`$10$.` },
      { q: r`Le triangle de côtés $5$, $12$, $13$ est-il rectangle ?`, a: r`Oui : $25 + 144 = 169 = 13^2$.` },
      { q: r`Quelle est la formule de la tangente dans un triangle rectangle ?`, a: r`$\frac{\text{opposé}}{\text{adjacent}}$.` },
      { q: r`Combien vaut la somme des angles d'un quadrilatère convexe ?`, a: r`$360°$ : une diagonale le coupe en deux triangles.` },
      { q: r`Que peut-on dire de deux angles opposés par le sommet ?`, a: r`Ils ont la même mesure.` },
      { q: r`Peut-on construire un triangle de côtés $2$, $3$ et $6$ cm ?`, a: r`Non : $6 > 2 + 3$.` },
      { q: r`Quel est le rayon du cercle circonscrit à un triangle rectangle d'hypoténuse $10$ cm ?`, a: r`$5$ cm : son centre est le milieu de l'hypoténuse.` },
      { q: r`En quel point se coupent les médiatrices d'un triangle ?`, a: r`Au centre du cercle circonscrit, à la même distance des trois sommets.` },
      { q: r`Quelle différence entre la médiane et la hauteur issues de $A$ dans $ABC$ ?`, a: r`La médiane passe par le milieu de $[BC]$ ; la hauteur est perpendiculaire à $(BC)$.` },
      { q: r`$I$ et $J$ sont les milieux de $[AB]$ et $[AC]$, et $BC = 10$ cm. Que vaut $IJ$ ?`, a: r`$5$ cm (droite des milieux).` },
      { q: r`$\frac{AM}{AB} \neq \frac{AN}{AC}$ : que conclure sur $(MN)$ et $(BC)$ ?`, a: r`Elles ne sont pas parallèles (contraposée du théorème de Thalès).` },
      { q: r`Citer les trois cas d'égalité des triangles.`, a: r`Trois côtés ; un angle entre deux côtés ; un côté entre deux angles.` },
      { q: r`Comment vérifier sans équerre qu'un quadrilatère est un rectangle ?`, a: r`On vérifie que ses côtés opposés sont égaux deux à deux (parallélogramme), puis que ses diagonales sont égales.` }
    ]
  };
})();
