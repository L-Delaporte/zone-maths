/**
 * Cours crpe-08 : Grandeurs et mesures : longueurs, aires, volumes, durées et conversions. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-08'] = {
    title: r`PE-08 : Grandeurs et mesures : longueurs, aires, volumes, durées et conversions`,
    domain: r`Grandeurs et mesures`,
    intro: r`Combien de carreaux pour carreler une pièce ? Combien de litres dans un aquarium ? À quelle heure arrivera le train ? Mesurer, c'est répondre à des questions de tous les jours.

**La question du chapitre :** qu'est-ce que mesurer, et comment calculer une longueur, une aire, un volume ou une durée ? Les formules ne sont pas à apprendre au hasard : presque toutes viennent du **rectangle** et du **pavé droit**, par découpage.`,
    prerequis: [
      { id: 'crpe-02', pour: r`nombres décimaux et fractions` },
      { id: 'crpe-03', pour: r`puissances de $10$, carrés et cubes` }
    ],
    objectives: [
      r`Distinguer une grandeur de sa mesure, et le périmètre de l'aire.`,
      r`Convertir des longueurs, des masses, des aires, des volumes, des contenances et des durées.`,
      r`Calculer le périmètre et l'aire des figures usuelles, en expliquant d'où viennent les formules.`,
      r`Calculer le volume des solides usuels.`,
      r`Calculer avec des heures et des minutes.`,
      r`Connaître et justifier l'effet d'un agrandissement sur les longueurs, les aires et les volumes.`
    ],
    keyPoints: [
      {
        title: r`1. Grandeur et mesure : deux idées à ne pas confondre`,
        content: r`Avec deux bandes de papier, on peut dire laquelle est la plus longue en les superposant. Aucun nombre n'est nécessaire.

:::definition Grandeur, unité, mesure
• Une **grandeur** est une propriété que l'on peut comparer : longueur, aire, volume, contenance, masse, durée.
• Une **unité** est une grandeur choisie comme référence : le mètre, le gramme.
• La **mesure** est le **nombre** qui dit combien d'unités il faut.
:::

:::exemple Une seule longueur, deux mesures
Un même bureau mesure $1{,}5$ en mètres et $150$ en centimètres. La longueur n'a pas changé : seule la mesure dépend de l'unité.
:::

:::attention
On ne compare et on n'additionne des mesures que dans la **même unité**. $30$ est plus grand que $3$, mais $30$ cm et $3$ dm désignent la même longueur.
:::

:::question Comment comparer deux aires sans rien calculer ?
On découpe une surface et on essaie de la recoller sur l'autre. En classe, on commence toujours par comparer, puis par mesurer avec une unité simple (un carreau), et seulement ensuite par calculer.
:::`
      },
      {
        title: r`2. Périmètre ou aire ?`,
        content: r`Pour poser une clôture autour d'un jardin, on cherche le **périmètre**. Pour y semer du gazon, on cherche l'**aire**.

:::definition
• Le **périmètre** est la longueur du contour. Il se mesure en m, cm, etc.
• L'**aire** est l'étendue de la surface à l'intérieur. Elle se mesure en m², cm², etc. $1$ cm² est l'aire d'un carré de $1$ cm de côté.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 142" width="345" height="142" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un rectangle de 8 cm sur 2 cm et un carré de 5 cm : même périmètre, 20 cm ; aires de 16 cm² et 25 cm²." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="14" y="34" width="144" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="32" y1="34" x2="32" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="50" y1="34" x2="50" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="68" y1="34" x2="68" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="86" y1="34" x2="86" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="104" y1="34" x2="104" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="122" y1="34" x2="122" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="140" y1="34" x2="140" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="14" y1="52" x2="158" y2="52" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><rect x="222" y="12" width="90" height="90" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="240" y1="12" x2="240" y2="102" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="258" y1="12" x2="258" y2="102" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="276" y1="12" x2="276" y2="102" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="294" y1="12" x2="294" y2="102" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="222" y1="30" x2="312" y2="30" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="222" y1="48" x2="312" y2="48" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="222" y1="66" x2="312" y2="66" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><line x1="222" y1="84" x2="312" y2="84" stroke="var(--fig-orange, #b45309)" stroke-width="0.7"/><text x="86" y="28" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">8 cm</text><text x="172" y="56" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13">2 cm</text><text x="318" y="60" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13">5</text><text x="86" y="120" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">aire : 16 carreaux</text><text x="267" y="120" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">aire : 25 carreaux</text><text x="86" y="138" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">périmètre : 20 cm</text><text x="267" y="138" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">périmètre : 20 cm</text></g></svg>

:::exemple Même périmètre, aires différentes
Les deux figures ont un périmètre de $20$ cm. L'une a une aire de $16$ cm², l'autre de $25$ cm².
:::

:::exemple Même aire, périmètres différents
Un rectangle de $9$ cm sur $4$ cm et un carré de $6$ cm de côté ont la même aire, $36$ cm². Leurs périmètres sont $26$ cm et $24$ cm.
:::

:::attention L'un ne détermine pas l'autre
Connaître le périmètre ne donne pas l'aire. Les deux grandeurs ne sont pas pour autant sans lien : parmi les rectangles de périmètre $20$ cm, aucun n'a une aire supérieure à celle du carré, $25$ cm².
:::

:::question Un rectangle a un plus grand périmètre qu'un autre. A-t-il forcément une plus grande aire ?
Non. Un rectangle de $10$ cm sur $1$ cm a un périmètre de $22$ cm et une aire de $10$ cm². Le carré de $5$ cm a un périmètre plus petit, $20$ cm, et une aire plus grande, $25$ cm².
:::`
      },
      {
        title: r`3. Convertir : longueurs, masses, aires`,
        content: r`Pour les longueurs, les masses et les contenances, chaque unité vaut **dix fois** la suivante.

| kilo | hecto | déca | unité | déci | centi | milli |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| km | hm | dam | **m** | dm | cm | mm |
| kg | hg | dag | **g** | dg | cg | mg |
| | hL | daL | **L** | dL | cL | mL |

:::exemple
• $2{,}35$ km $= 2{,}35 \times 1\,000$ m $= 2\,350$ m.
• $450$ g $= 450 \div 1\,000$ kg $= 0{,}45$ kg.
• Une **tonne** vaut $1\,000$ kg : $2{,}35$ t $= 2\,350$ kg.
:::

**Pour les aires, on compte cent par cent.** La figure explique pourquoi.

<svg class="geo-svg-figure" viewBox="0 0 330 184" width="330" height="184" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un carré de 1 dm de côté contient 10 lignes de 10 petits carrés de 1 cm de côté, soit 100 cm²." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="30" y="12" width="140" height="140" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="44" y1="12" x2="44" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="58" y1="12" x2="58" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="72" y1="12" x2="72" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="86" y1="12" x2="86" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="100" y1="12" x2="100" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="114" y1="12" x2="114" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="128" y1="12" x2="128" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="142" y1="12" x2="142" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="156" y1="12" x2="156" y2="152" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="26" x2="170" y2="26" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="40" x2="170" y2="40" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="54" x2="170" y2="54" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="68" x2="170" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="82" x2="170" y2="82" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="96" x2="170" y2="96" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="110" x2="170" y2="110" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="124" x2="170" y2="124" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><line x1="30" y1="138" x2="170" y2="138" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.7"/><rect x="30" y="138" width="14" height="14" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4"/><text x="100" y="174" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">1 dm = 10 cm</text><text x="258" y="62" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">10 lignes</text><text x="258" y="82" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">de 10 carreaux</text><text x="258" y="116" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">100 cm²</text><text x="258" y="146" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">en rouge : 1 cm²</text></g></svg>

:::propriete Unités d'aire
$$\begin{aligned} 1 \text{ dm}^2 &= 10 \times 10 \text{ cm}^2 = 100 \text{ cm}^2 \\ 1 \text{ m}^2 &= 100 \text{ dm}^2 = 10\,000 \text{ cm}^2 \end{aligned}$$
Pour les terrains : $1$ hectare (ha) $= 10\,000$ m², l'aire d'un carré de $100$ m de côté.
:::

:::exemple
$3{,}2$ m² $= 3{,}2 \times 10\,000$ cm² $= 32\,000$ cm².
:::

:::question Un élève écrit $1$ m² $= 100$ cm². Comment lui montrer son erreur ?
On trace un carré de $1$ m de côté. Chaque côté contient $100$ cm. On peut donc y ranger $100$ lignes de $100$ petits carrés, soit $10\,000$ carrés de $1$ cm².
:::`
      },
      {
        title: r`4. L'aire des figures : tout vient du rectangle`,
        content: r`Un rectangle de $5$ cm sur $3$ cm contient $3$ lignes de $5$ carreaux : $15$ cm². D'où la formule longueur $\times$ largeur. Les autres s'en déduisent.

<svg class="geo-svg-figure" viewBox="0 0 345 142" width="345" height="142" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, un parallélogramme dont on déplace un triangle pour former un rectangle de base b et de hauteur h. À droite, deux triangles identiques formant un parallélogramme : un triangle en est la moitié." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="40,20 140,20 110,80 10,80" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><polygon points="10,80 40,20 40,80" fill="var(--fig-orange, #b45309)" fill-opacity="0.45" stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-linejoin="round"/><polygon points="110,80 140,20 140,80" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="5 4"/><line x1="40" y1="20" x2="40" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="48,80 48,72 40,72" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-linejoin="round"/><text x="48" y="55" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-weight="700">h</text><text x="62" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">b</text><path d="M24 92 Q73 118 122 92" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><polygon points="122,92 117.3,98.5 114,92.3" fill="var(--fig-orange, #b45309)"/><text x="75" y="132" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">parallélogramme : b × h</text><polygon points="200,80 290,80 235,20" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.25" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><polygon points="290,80 235,20 325,20" fill="var(--fig-vert, #047857)" fill-opacity="0.12" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="5 4"/><line x1="235" y1="20" x2="235" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="243,80 243,72 235,72" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-linejoin="round"/><text x="230" y="58" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-weight="700">h</text><text x="245" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">b</text><text x="262" y="132" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">triangle : la moitié</text></g></svg>

:::propriete Formules
| Figure | Aire |
|:---|:---|
| Rectangle | $L \times \ell$ |
| Carré | $c \times c = c^2$ |
| Parallélogramme | $b \times h$ |
| Triangle | $\frac{b \times h}{2}$ |
| Trapèze | $\frac{(B + b) \times h}{2}$ |

Ici, $b$ (ou $B$) est une base et $h$ la hauteur, **perpendiculaire** à cette base.
:::

:::idee D'où viennent ces formules ?
• **Parallélogramme** : on coupe un triangle d'un côté et on le recolle de l'autre. On obtient un rectangle.
• **Triangle** : deux triangles identiques forment un parallélogramme. Un seul en est la moitié.
• **Trapèze** : une diagonale le coupe en deux triangles de même hauteur, de bases $B$ et $b$.
:::

:::exemple Aire d'un triangle
Un triangle a un côté de $8$ cm, et la hauteur correspondante mesure $5$ cm. Son aire est $\dfrac{8 \times 5}{2} = 20$ cm².
:::

:::attention
La hauteur n'est pas un côté oblique. Dans un triangle, on peut choisir n'importe quel côté comme base, à condition de prendre la hauteur qui lui correspond.
:::

:::question Un trapèze a des bases de $7$ cm et $3$ cm et une hauteur de $4$ cm. Quelle est son aire ?
$\dfrac{(7 + 3) \times 4}{2} = 20$ cm². On retrouve la somme des deux triangles : $\dfrac{7 \times 4}{2} + \dfrac{3 \times 4}{2} = 14 + 6 = 20$.
:::`
      },
      {
        title: r`5. Le cercle et le disque`,
        content: r`Quand on mesure le tour d'une assiette et son diamètre, on trouve toujours le même quotient, un peu plus que $3$. Ce nombre s'appelle $\pi$ (« pi »).

:::propriete Cercle et disque de rayon $r$
• Longueur du cercle : $2 \times \pi \times r$.
• Aire du disque : $\pi \times r^2$.

$\pi \approx 3{,}14$.
:::

<svg class="geo-svg-figure" viewBox="0 0 356 160" width="356" height="160" style="width:100%; max-width:356px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un disque découpé en 16 parts. Rangées tête-bêche, elles forment presque un rectangle de longueur π r et de hauteur r." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><path d="M68 74 L124 74 A56 56 0 0 1 119.7 95.4 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L119.7 95.4 A56 56 0 0 1 107.6 113.6 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L107.6 113.6 A56 56 0 0 1 89.4 125.7 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L89.4 125.7 A56 56 0 0 1 68 130 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L68 130 A56 56 0 0 1 46.6 125.7 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L46.6 125.7 A56 56 0 0 1 28.4 113.6 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L28.4 113.6 A56 56 0 0 1 16.3 95.4 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L16.3 95.4 A56 56 0 0 1 12 74 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L12 74 A56 56 0 0 1 16.3 52.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L16.3 52.6 A56 56 0 0 1 28.4 34.4 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L28.4 34.4 A56 56 0 0 1 46.6 22.3 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L46.6 22.3 A56 56 0 0 1 68 18 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L68 18 A56 56 0 0 1 89.4 22.3 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L89.4 22.3 A56 56 0 0 1 107.6 34.4 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L107.6 34.4 A56 56 0 0 1 119.7 52.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M68 74 L119.7 52.6 A56 56 0 0 1 124 74 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M156.9 46 L146 100.9 A56 56 0 0 0 167.9 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M167.9 100.9 L156.9 46 A56 56 0 0 1 178.8 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M178.8 46 L167.9 100.9 A56 56 0 0 0 189.7 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M189.7 100.9 L178.8 46 A56 56 0 0 1 200.6 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M200.6 46 L189.7 100.9 A56 56 0 0 0 211.6 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M211.6 100.9 L200.6 46 A56 56 0 0 1 222.5 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M222.5 46 L211.6 100.9 A56 56 0 0 0 233.4 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M233.4 100.9 L222.5 46 A56 56 0 0 1 244.3 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M244.3 46 L233.4 100.9 A56 56 0 0 0 255.3 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M255.3 100.9 L244.3 46 A56 56 0 0 1 266.2 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M266.2 46 L255.3 100.9 A56 56 0 0 0 277.1 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M277.1 100.9 L266.2 46 A56 56 0 0 1 288 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M288 46 L277.1 100.9 A56 56 0 0 0 299 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M299 100.9 L288 46 A56 56 0 0 1 309.9 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M309.9 46 L299 100.9 A56 56 0 0 0 320.8 100.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><path d="M320.8 100.9 L309.9 46 A56 56 0 0 1 331.7 46 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="0.9"/><line x1="228.9" y1="30" x2="155.2" y2="30" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><polygon points="148,30 156.2,26.3 156.2,33.7" fill="var(--fig-rouge, #dc2626)"/><line x1="248.9" y1="30" x2="322.5" y2="30" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><polygon points="329.7,30 321.5,33.7 321.5,26.3" fill="var(--fig-rouge, #dc2626)"/><text x="238.9" y="20" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">environ πr</text><text x="345.7" y="80" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">r</text><text x="68" y="150" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">16 parts</text><text x="238.9" y="134" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">aire proche de πr × r</text></g></svg>

:::idee Pourquoi $\pi r^2$ ?
On découpe le disque en parts fines et on les range tête-bêche. On obtient presque un rectangle. Sa hauteur est $r$ et sa longueur est la moitié du tour, $\pi r$. Son aire est donc proche de $\pi r \times r = \pi r^2$. Plus les parts sont fines, plus c'est exact.
:::

:::exemple Un disque de rayon $5$ cm
• Son tour mesure $2 \times \pi \times 5 = 10\pi \approx 31{,}4$ cm.
• Son aire vaut $\pi \times 5^2 = 25\pi \approx 78{,}5$ cm².
:::

:::attention
• Il faut lire si l'on donne le **rayon** ou le **diamètre**.
• $r^2$ signifie $r \times r$, et non $2 \times r$.
:::`
      },
      {
        title: r`6. Les volumes`,
        content: r`Remplissons une boîte avec des cubes de $1$ cm d'arête. On compte les cubes d'une couche, puis le nombre de couches.

<svg class="geo-svg-figure" viewBox="0 0 345 158" width="345" height="158" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un pavé de 4 cubes sur 3, haut de 2 cubes : deux couches de 12 cubes, soit 24 cubes." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="30,128 58,128 58,100 30,100" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="30,100 58,100 58,72 30,72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="58,128 86,128 86,100 58,100" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="58,100 86,100 86,72 58,72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="86,128 114,128 114,100 86,100" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="86,100 114,100 114,72 86,72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="114,128 142,128 142,100 114,100" fill="var(--fig-orange, #b45309)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="114,100 142,100 142,72 114,72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="142,128 155,117 155,89 142,100" fill="var(--fig-orange, #b45309)" fill-opacity="0.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="142,100 155,89 155,61 142,72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="155,117 168,106 168,78 155,89" fill="var(--fig-orange, #b45309)" fill-opacity="0.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="155,89 168,78 168,50 155,61" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="168,106 181,95 181,67 168,78" fill="var(--fig-orange, #b45309)" fill-opacity="0.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="168,78 181,67 181,39 168,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="30,72 58,72 71,61 43,61" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="43,61 71,61 84,50 56,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="56,50 84,50 97,39 69,39" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="58,72 86,72 99,61 71,61" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="71,61 99,61 112,50 84,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="84,50 112,50 125,39 97,39" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="86,72 114,72 127,61 99,61" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="99,61 127,61 140,50 112,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="112,50 140,50 153,39 125,39" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="114,72 142,72 155,61 127,61" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="127,61 155,61 168,50 140,50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="140,50 168,50 181,39 153,39" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-linejoin="round"/><text x="86" y="148" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">4</text><text x="170" y="124" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">3</text><text x="18" y="105" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">2</text><text x="262" y="66" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">couche du haut : 12</text><text x="262" y="100" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">couche du bas : 12</text><text x="262" y="132" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">total : 24 cubes</text></g></svg>

:::exemple Compter les cubes
La couche du bas contient $4 \times 3 = 12$ cubes. Il y a $2$ couches : le volume est $12 \times 2 = 24$ cm³.
:::

:::propriete Volumes usuels
| Solide | Volume |
|:---|:---|
| Pavé droit | $L \times \ell \times h$ |
| Prisme droit, cylindre | aire de la base $\times$ hauteur |
| Pyramide, cône | $\frac{1}{3} \times$ aire de la base $\times$ hauteur |
| Boule de rayon $r$ | $\frac{4}{3}\pi r^3$ |

L'aire d'une **sphère** de rayon $r$ est $4\pi r^2$.
:::

:::idee Deux familles
Un prisme ou un cylindre garde la même section du bas jusqu'en haut : on empile des couches identiques. Une pyramide ou un cône finit en pointe : il ne contient qu'un **tiers** du volume. On le constate en versant de l'eau : trois cônes pleins remplissent un cylindre de même base et de même hauteur.
:::

:::exemple Cylindre et cône de rayon $3$ cm et de hauteur $5$ cm
• Aire de la base : $\pi \times 3^2 = 9\pi$ cm².
• Cylindre : $9\pi \times 5 = 45\pi \approx 141{,}4$ cm³.
• Cône : $\dfrac{45\pi}{3} = 15\pi \approx 47{,}1$ cm³.
:::

**Volumes et contenances.** Les unités de volume vont de mille en mille, car un cube de $10$ sur $10$ sur $10$ contient $1\,000$ petits cubes.

| Volume | Contenance |
|:---|:---|
| $1$ m³ $= 1\,000$ dm³ | $1\,000$ L |
| $1$ dm³ $= 1\,000$ cm³ | $1$ L |
| $1$ cm³ | $1$ mL |

:::question Un litre d'eau a une masse d'environ $1$ kg. Quelle est la masse d'un mètre cube d'eau ?
$1$ m³ $= 1\,000$ L, donc environ $1\,000$ kg : une tonne. Bien des élèves sont surpris.
:::`
      },
      {
        title: r`7. Calculer avec des durées`,
        content: r`Les durées ne se comptent pas de dix en dix : $1$ jour $= 24$ h, $\ 1$ h $= 60$ min et $1$ min $= 60$ s. Donc $1$ h $= 3\,600$ s.

:::exemple Additionner
$1$ h $45$ min $+ 30$ min $= 1$ h $75$ min. Or $75$ min $= 1$ h $15$ min. La somme est $2$ h $15$ min.
:::

:::exemple Soustraire
$2$ h $15$ min $- 1$ h $50$ min. On ne peut pas retirer $50$ de $15$ : on échange une heure contre $60$ minutes. $2$ h $15$ min $= 1$ h $75$ min. Il reste $75 - 50 = 25$ min.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 114" width="345" height="114" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Ligne du temps : 13 minutes de 9 h 47 à 10 h, 3 heures jusqu’à 13 h, puis 22 minutes jusqu’à 13 h 22, soit 3 h 35 min." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="10" y1="52" x2="330.8" y2="52" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><polygon points="338,52 329.8,55.7 329.8,48.3" fill="var(--text-main, #0f172a)"/><line x1="30" y1="45" x2="30" y2="59" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="30" y="78" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">9 h 47</text><line x1="80" y1="45" x2="80" y2="59" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="86" y="78" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">10 h</text><line x1="238" y1="45" x2="238" y2="59" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="232" y="78" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">13 h</text><line x1="298" y1="45" x2="298" y2="59" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="298" y="78" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">13 h 22</text><path d="M32 48 Q55 30 78 48" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polygon points="78,48 70.2,46.3 74.5,40.8" fill="var(--fig-bleu, #2563eb)"/><path d="M82 48 Q159 20 236 48" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><polygon points="236,48 228,48.8 230.4,42.3" fill="var(--fig-orange, #b45309)"/><path d="M240 48 Q268 30 296 48" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polygon points="296,48 288.1,47 291.8,41.2" fill="var(--fig-bleu, #2563eb)"/><text x="55" y="30" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-weight="700">13 min</text><text x="159" y="24" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="15" font-weight="700">3 h</text><text x="268" y="30" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-weight="700">22 min</text><text x="170" y="104" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">de 9 h 47 à 13 h 22 : 3 h 35 min</text></g></svg>

:::attention Écriture décimale
$2{,}5$ h, c'est $2$ heures et **demie**, soit $2$ h $30$ min, et non $2$ h $50$ min.
:::

:::question Convertir $200$ minutes en heures et minutes.
On divise par $60$ : $200 = 60 \times 3 + 20$. Donc $200$ min $= 3$ h $20$ min. C'est une division euclidienne, et le reste donne les minutes.
:::`
      },
      {
        title: r`8. Agrandir ou réduire`,
        content: r`On double toutes les longueurs d'un carré. Son aire est-elle doublée ? La figure montre que non.

<svg class="geo-svg-figure" viewBox="0 0 330 168" width="330" height="168" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un carré, puis le même carré agrandi deux fois et trois fois : il contient 4 puis 9 carrés de départ." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="24" y="84" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="41" y="138" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">côté × 1</text><text x="41" y="158" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">1 carré</text><rect x="98" y="84" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="98" y="50" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="132" y="84" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="132" y="50" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="132" y="138" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">côté × 2</text><text x="132" y="158" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">4 carrés</text><rect x="208" y="84" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="208" y="50" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="208" y="16" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="242" y="84" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="242" y="50" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="242" y="16" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="276" y="84" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="276" y="50" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><rect x="276" y="16" width="34" height="34" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="259" y="138" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">côté × 3</text><text x="259" y="158" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">9 carrés</text></g></svg>

:::propriete Agrandissement ou réduction de rapport $k$
Si toutes les longueurs sont multipliées par $k$ (avec $k > 0$) :
• les **aires** sont multipliées par $k^2$ ;
• les **volumes** sont multipliés par $k^3$ ;
• les **angles** ne changent pas.
:::

:::demonstration Dans le cas du rectangle et du pavé
1. Un rectangle de côtés $L$ et $\ell$ devient un rectangle de côtés $kL$ et $k\ell$.
2. Son aire devient $kL \times k\ell = k^2 \times L\ell$. Elle est donc multipliée par $k^2$.
3. Pour un pavé, le volume devient $kL \times k\ell \times kh = k^3 \times L\ell h$.
4. Une autre figure se remplit aussi finement que l'on veut avec de petits carrés (ou de petits cubes), et chacun suit la même règle.
:::

:::exemple Une maquette au dixième
Le rapport est $k = 0{,}1$. Les longueurs sont divisées par $10$, les aires par $10^2 = 100$ et les volumes par $10^3 = 1\,000$.
:::

:::question Une pizza a un diamètre de $40$ cm, une autre de $20$ cm. Combien de petites pizzas valent une grande ?
Le diamètre est doublé, donc l'aire est multipliée par $2^2 = 4$. Il faut quatre petites pizzas.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| $1$ m² $= 100$ cm² | Il convertit comme une longueur. | Dessiner le carré de $1$ m de côté et ses carreaux. |
| « $30$ cm est plus long que $3$ dm. » | Il compare les nombres sans les unités. | Superposer les deux bandes. |
| « Plus grand périmètre, donc plus grande aire. » | Il croit que les deux varient ensemble. | Comparer $10 \times 1$ et $5 \times 5$. |
| $2$ h $15 - 1$ h $50 = 0$ h $65$ | Il calcule comme avec des nombres décimaux. | Avancer sur une ligne du temps. |

:::exemple Rédiger une analyse
« L'élève pose la soustraction $215 - 150 = 65$, comme si une heure valait $100$ minutes. La bonne réponse est $25$ min : $10$ min pour aller de $1$ h $50$ à $2$ h, puis $15$ min. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Calculer une durée entre deux horaires`,
        example: r`Un train part à 9 h 47 et arrive à 13 h 22. Quelle est la durée du trajet ?`,
        steps: [
          r`**Aller à l'heure ronde.** De 9 h 47 à 10 h : $13$ min.`,
          r`**Compter les heures entières.** De 10 h à 13 h : $3$ h.`,
          r`**Finir.** De 13 h à 13 h 22 : $22$ min.`,
          r`**Conclure.** $3$ h et $13 + 22 = 35$ min : le trajet dure $3$ h $35$ min.`
        ]
      },
      {
        title: r`Méthode : Calculer un volume, puis une contenance`,
        example: r`Un aquarium a pour dimensions intérieures $60$ cm, $30$ cm et $40$ cm. Combien de litres d'eau contient-il quand il est rempli aux trois quarts ?`,
        steps: [
          r`**Choisir l'unité.** On veut des litres, et $1$ dm³ $= 1$ L. On convertit donc en décimètres : $6$ dm, $3$ dm et $4$ dm.`,
          r`**Calculer le volume.** $6 \times 3 \times 4 = 72$ dm³, soit $72$ L.`,
          r`**Prendre les trois quarts.** $\dfrac{3}{4} \times 72 = 54$.`,
          r`**Conclure.** Il contient $54$ L. Contrôle : c'est bien moins que $72$ L.`
        ]
      },
      {
        title: r`Méthode : Calculer l'aire d'une figure composée`,
        example: r`Une pièce a la forme d'un rectangle de $6$ m sur $4$ m, prolongé par un demi-disque de $4$ m de diamètre. Quelle est son aire ?`,
        steps: [
          r`**Découper.** Un rectangle et un demi-disque de rayon $4 \div 2 = 2$ m.`,
          r`**Calculer chaque aire.** Rectangle : $6 \times 4 = 24$ m². Demi-disque : $\dfrac{\pi \times 2^2}{2} = 2\pi$ m².`,
          r`**Additionner.** $24 + 2\pi \approx 30{,}3$ m².`,
          r`**Contrôler.** Le demi-disque tient dans un rectangle de $4$ m sur $2$ m, d'aire $8$ m². Le total est bien inférieur à $24 + 8 = 32$ m².`
        ]
      },
      {
        title: r`Méthode : Convertir une aire ou un volume`,
        example: r`Convertir $0{,}75$ m² en cm², puis $4\,500$ cm³ en litres.`,
        steps: [
          r`**Repartir des longueurs.** $1$ m $= 100$ cm, donc $1$ m² $= 100 \times 100 = 10\,000$ cm².`,
          r`**Multiplier.** $0{,}75 \times 10\,000 = 7\,500$ cm².`,
          r`**Passer au volume.** $1$ L $= 1$ dm³ $= 1\,000$ cm³.`,
          r`**Diviser.** $4\,500 \div 1\,000 = 4{,}5$ L.`
        ]
      }
    ],
    traps: [
      r`Toutes les longueurs d'un calcul doivent être dans la **même unité**.`,
      r`La hauteur d'un triangle est perpendiculaire à la base ; ce n'est pas un côté oblique (sauf dans un triangle rectangle, où un côté de l'angle droit convient).`,
      r`$2{,}5$ h n'est pas $2$ h $50$ min, mais $2$ h $30$ min.`,
      r`$1$ m² $= 10\,000$ cm², et non $100$ cm².`,
      r`Il ne faut pas confondre rayon et diamètre dans les formules du disque.`,
      r`Doubler les longueurs multiplie l'aire par $4$ et le volume par $8$.`
    ],
    recap: [
      r`La mesure est un nombre ; elle dépend de l'unité. La grandeur n'en dépend pas.`,
      r`Rectangle : $L \times \ell$. Triangle : $\frac{b \times h}{2}$. Parallélogramme : $b \times h$.`,
      r`Cercle : $2\pi r$. Disque : $\pi r^2$.`,
      r`Prisme et cylindre : base $\times$ hauteur. Pyramide et cône : un tiers de ce produit.`,
      r`Boule : $\frac{4}{3}\pi r^3$. Sphère : $4\pi r^2$.`,
      r`$1$ m² $= 10\,000$ cm² ; $\ 1$ dm³ $= 1$ L ; $\ 1$ m³ $= 1\,000$ L.`,
      r`Une heure fait $60$ minutes : on échange $1$ h contre $60$ min.`,
      r`Rapport $k$ : longueurs $\times k$, aires $\times k^2$, volumes $\times k^3$.`
    ],
    flashcards: [
      { q: r`Convertir $3{,}2$ m² en cm².`, a: r`$32\,000$ cm².` },
      { q: r`Combien de litres dans $1$ m³ ?`, a: r`$1\,000$ L.` },
      { q: r`Quel est l'effet d'un agrandissement de rapport $3$ sur une aire ?`, a: r`Elle est multipliée par $9$.` },
      { q: r`Quel est le volume d'un cône de rayon $3$ cm et de hauteur $5$ cm ?`, a: r`$\frac{1}{3}\pi \times 9 \times 5 = 15\pi \approx 47{,}1$ cm³.` },
      { q: r`Convertir $3{,}75$ t en kilogrammes.`, a: r`$3\,750$ kg.` },
      { q: r`Quelle différence entre une grandeur et sa mesure ?`, a: r`La grandeur ne dépend pas de l'unité ; sa mesure est le nombre qui l'exprime dans l'unité choisie.` },
      { q: r`Combien font $2$ h $15$ min $- 1$ h $50$ min ?`, a: r`$25$ min.` },
      { q: r`Pourquoi l'aire d'un triangle est-elle la moitié de $b \times h$ ?`, a: r`Deux triangles identiques forment un parallélogramme d'aire $b \times h$.` }
    ]
  };
})();
