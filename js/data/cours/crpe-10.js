/**
 * Cours crpe-10 : Figures, transformations et géométrie dans l'espace. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-10'] = {
    title: r`PE-10 : Figures, transformations et géométrie dans l'espace`,
    domain: r`Espace et géométrie`,
    intro: r`Un carré posé sur la pointe est-il encore un carré ? Un carré est-il un rectangle ? Beaucoup d'élèves répondent « non » aux deux questions. Pourtant, la réponse est « oui ».

**La question du chapitre :** comment décrire une figure sans se fier à son apparence ? On apprend à reconnaître les figures par leurs **propriétés**, à les déplacer, puis à passer du plan à l'espace.`,
    prerequis: [
      { id: 'crpe-08', pour: r`aires et volumes` },
      { id: 'crpe-09', pour: r`parallèles, triangles, théorème de Pythagore, cosinus` }
    ],
    objectives: [
      r`Connaître les définitions et les propriétés des quadrilatères usuels, et les utiliser pour justifier.`,
      r`Reconnaître et construire l'image d'une figure par une symétrie, une translation, une rotation ou une homothétie.`,
      r`Relier translation, parallélogramme et vecteurs ; utiliser l'égalité, l'opposé, la somme et la relation de Chasles.`,
      r`Décrire un solide : faces, arêtes, sommets ; reconnaître un patron.`,
      r`Déterminer la section d'un pavé, d'un cylindre, d'une pyramide, d'un cône ou d'une sphère par un plan.`,
      r`Se repérer sur une droite, dans le plan, dans un pavé droit et sur la Terre.`
    ],
    keyPoints: [
      {
        title: r`1. Les quadrilatères : une grande famille`,
        content: r`Un quadrilatère est une figure à quatre côtés. Les plus connus sont définis par leurs côtés et leurs angles.

:::definition
• **Parallélogramme** : ses côtés opposés sont parallèles deux à deux.
• **Rectangle** : il a quatre angles droits.
• **Losange** : il a quatre côtés de même longueur.
• **Carré** : il a quatre angles droits **et** quatre côtés de même longueur.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 162" width="345" height="162" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Ensemble des parallélogrammes contenant les rectangles et les losanges. Les carrés sont dans la partie commune aux rectangles et aux losanges." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="6" y="6" width="333" height="150" rx="16" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2"/><text x="172" y="26" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">parallélogrammes</text><ellipse cx="126" cy="92" rx="100" ry="52" fill="var(--fig-bleu, #2563eb)" fill-opacity=".1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><ellipse cx="219" cy="92" rx="100" ry="52" fill="var(--fig-orange, #b45309)" fill-opacity=".1" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><text x="82" y="96" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">rectangles</text><text x="266" y="96" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">losanges</text><text x="172" y="96" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700">carrés</text></g></svg>

:::idee Lire ce schéma
Un carré a quatre angles droits : c'est donc un rectangle. Il a quatre côtés égaux : c'est donc aussi un losange. Mais un rectangle n'est pas toujours un carré. C'est comme « tous les chats sont des animaux, mais tous les animaux ne sont pas des chats ».
:::

:::exemple Un carré sur la pointe
On fait tourner un carré d'un huitième de tour. Ses angles sont toujours droits, ses côtés toujours égaux : c'est toujours un carré. La position sur la feuille ne compte pas.
:::

:::question Un quadrilatère a deux angles droits. Est-ce un rectangle ?
Pas forcément. Un trapèze peut avoir exactement deux angles droits. Avec **trois** angles droits, en revanche, le quatrième l'est aussi : la somme des quatre angles vaut $360°$, et $360 - 3 \times 90 = 90$.
:::`
      },
      {
        title: r`2. Reconnaître un quadrilatère : les diagonales`,
        content: r`Au concours, on demande souvent de **démontrer** la nature d'une figure. On passe presque toujours par le parallélogramme.

<svg class="geo-svg-figure" viewBox="0 0 350 126" width="350" height="126" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre quadrilatères et leurs diagonales : dans le parallélogramme elles ont le même milieu ; dans le rectangle elles sont aussi égales ; dans le losange, aussi perpendiculaires ; dans le carré, égales et perpendiculaires." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="24,16 84,16 66,66 6,66" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="24" y1="16" x2="66" y2="66" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="84" y1="16" x2="6" y2="66" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><text x="52" y="96" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">parallélogramme</text><text x="52" y="116" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13">même milieu</text><polygon points="110,20 170,20 170,62 110,62" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="110" y1="20" x2="170" y2="62" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="170" y1="20" x2="110" y2="62" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><text x="140" y="96" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">rectangle</text><text x="140" y="116" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13">et égales</text><polygon points="225,8 250,41 225,74 200,41" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="225" y1="8" x2="225" y2="74" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="250" y1="41" x2="200" y2="41" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="232,41 232,34 225,34" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-linejoin="round"/><text x="225" y="96" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">losange</text><text x="225" y="116" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13">et perpend.</text><polygon points="283,16 333,16 333,66 283,66" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="283" y1="16" x2="333" y2="66" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="333" y1="16" x2="283" y2="66" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="312.9,36.1 308,31.1 303.1,36.1" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-linejoin="round"/><text x="308" y="96" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">carré</text><text x="308" y="116" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13">les deux</text></g></svg>

:::propriete Reconnaître un parallélogramme
Un quadrilatère est un parallélogramme si et seulement si ses **diagonales ont le même milieu**.

Pour un quadrilatère dont les côtés ne se croisent pas, il suffit aussi que :
• les côtés opposés soient de même longueur deux à deux ;
• ou deux côtés opposés soient parallèles **et** de même longueur.
:::

:::remarque
« Si et seulement si » veut dire que la propriété marche dans les deux sens. Elle permet donc de **déduire** quelque chose de la figure, mais aussi de la **reconnaître**.
:::

:::propriete Du parallélogramme aux autres
| Un parallélogramme est… | s'il a **un** de ces éléments |
|:---|:---|
| un **rectangle** | un angle droit, ou des diagonales de même longueur |
| un **losange** | deux côtés consécutifs égaux, ou des diagonales perpendiculaires |
| un **carré** | des diagonales de même longueur **et** perpendiculaires |
:::

:::contre-exemple Des diagonales de même longueur ne suffisent pas
Dans un trapèze isocèle, les diagonales ont la même longueur. Pourtant, ce n'est en général pas un rectangle : elles n'ont pas le même milieu. Il faut **d'abord** prouver que la figure est un parallélogramme.
:::

:::question Un cerf-volant a des diagonales perpendiculaires. Est-ce toujours un losange ?
Non. Il ne l'est que si ses diagonales ont aussi le même milieu. Sinon, ses quatre côtés n'ont pas tous la même longueur.
:::`
      },
      {
        title: r`3. Déplacer une figure : symétries, translation, rotation`,
        content: r`Plier une feuille, faire glisser une pièce, tourner une roue : ces gestes correspondent à des transformations.

<svg class="geo-svg-figure" viewBox="0 0 345 226" width="345" height="226" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre transformations d’une même figure bleue ; l’image est en rouge : symétrie par rapport à une droite, symétrie par rapport à un point O, translation suivant une flèche, rotation d’un quart de tour autour de O." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="36,64 36,30 60,30 60,42 46,42 46,64" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="122,64 122,30 98,30 98,42 112,42 112,64" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.35" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round"/><line x1="79" y1="16" x2="79" y2="78" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="79" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">symétrie axiale</text><polygon points="212,52 212,18 236,18 236,30 222,30 222,52" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="312,44 312,78 288,78 288,66 302,66 302,44" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.35" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="262" cy="48" r="4" fill="var(--fig-vert, #047857)"/><text x="262" y="40" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">O</text><text x="262" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">symétrie centrale</text><polygon points="26,186 26,152 50,152 50,164 36,164 36,186" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="98,172 98,138 122,138 122,150 108,150 108,172" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.35" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round"/><line x1="26" y1="186" x2="90.9" y2="173.4" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polygon points="98,172 90.6,177.2 89.2,170" fill="var(--fig-vert, #047857)"/><text x="79" y="216" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">translation</text><polygon points="204,176 204,142 228,142 228,154 214,154 214,176" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><polygon points="260,140 294,140 294,164 282,164 282,150 260,150" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.35" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="250" cy="186" r="4" fill="var(--fig-vert, #047857)"/><path d="M226 134 A57 57 0 0 1 276 135.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><line x1="272" y1="133.4" x2="274.6" y2="134.8" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polygon points="281,138.2 272,137.6 275.5,131.1" fill="var(--fig-vert, #047857)"/><text x="242" y="200" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">O</text><text x="262" y="216" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">rotation</text></g></svg>

:::definition
• **Symétrie axiale** d'axe $(d)$ : on plie le long de $(d)$. La droite $(d)$ est la médiatrice du segment qui joint un point à son image.
• **Symétrie centrale** de centre $O$ : on fait un demi-tour autour de $O$. Le point $O$ est le milieu du segment qui joint un point à son image.
• **Translation** : la figure glisse, sans tourner, d'une longueur donnée dans une direction et un sens donnés.
• **Rotation** : la figure tourne autour d'un **centre**, d'un **angle** donné, dans un **sens** donné.
:::

:::propriete Ce qui ne change pas
Ces quatre transformations conservent les longueurs, les angles, les aires et l'alignement. L'image d'une figure lui est donc superposable (en la retournant pour la symétrie axiale).
:::

:::exemple Symétrie centrale et droites
L'image d'une droite par une symétrie centrale est une droite **parallèle**. Si la droite passe par le centre, elle est sa propre image.
:::

:::attention Droite ou segment ?
L'image d'un **segment** est un segment de même longueur, porté par une droite parallèle. Même si le centre est sur la droite qui porte le segment, l'image n'est en général pas le même segment : elle est décalée le long de la droite. Le segment est sa propre image seulement si le centre est **son milieu**.
:::

<svg class="geo-svg-figure" viewBox="0 0 350 96" width="350" height="96" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Le centre O est sur la droite (AB), en dehors du segment [AB]. L’image [A′B′] est de l’autre côté de O, sur la même droite : ce n’est pas le même segment." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="10" y1="56" x2="340" y2="56" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="40" y1="56" x2="120" y2="56" stroke="var(--fig-bleu, #2563eb)" stroke-width="5"/><line x1="40" y1="49" x2="40" y2="63" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="120" y1="49" x2="120" y2="63" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="200" y1="56" x2="280" y2="56" stroke="var(--fig-rouge, #dc2626)" stroke-width="5"/><line x1="200" y1="49" x2="200" y2="63" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="280" y1="49" x2="280" y2="63" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="160" cy="56" r="5" fill="var(--fig-vert, #047857)"/><text x="40" y="40" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="120" y="40" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="200" y="40" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">B′</text><text x="280" y="40" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">A′</text><text x="160" y="40" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">O</text><text x="80" y="84" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">segment</text><text x="240" y="84" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">image</text></g></svg>

:::question Une symétrie centrale est aussi une rotation. De quel angle ?
C'est la rotation de même centre et d'angle $180°$. Le sens n'a pas d'importance : un demi-tour vers la droite ou vers la gauche mène au même endroit.
:::`
      },
      {
        title: r`4. Agrandir : l'homothétie`,
        content: r`Une lampe projette sur un mur l'ombre agrandie d'une main. L'homothétie fait la même chose à partir d'un point, le **centre**.

<svg class="geo-svg-figure" viewBox="0 0 335 154" width="335" height="154" style="width:100%; max-width:335px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Homothétie de centre O et de rapport 2 : le triangle image est deux fois plus loin de O, ses longueurs sont doublées et son aire est multipliée par 4." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="34" y1="128" x2="122" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="34" y1="128" x2="190" y2="116" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="34" y1="128" x2="190" y2="40" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><polygon points="78,122 112,122 112,84" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><polygon points="122,116 190,116 190,40" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.18" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-linejoin="round"/><circle cx="34" cy="128" r="4" fill="var(--fig-vert, #047857)"/><text x="24" y="146" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">O</text><text x="262" y="60" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">image</text><text x="262" y="80" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">longueurs × 2</text><text x="262" y="100" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">aires × 4</text></g></svg>

:::definition Homothétie de centre $O$ et de rapport $k$ (avec $k \neq 0$)
L'image d'un point $M$ différent de $O$ est le point $M'$ de la droite $(OM)$ tel que $OM' = |k| \times OM$ :
• si $k > 0$, $M'$ est du même côté de $O$ que $M$ ;
• si $k < 0$, $M'$ est de l'autre côté de $O$.

Le centre $O$ est sa propre image. ($|k|$ est la distance de $k$ à zéro : $|-2| = 2$.)
:::

:::propriete
Une homothétie de rapport $k$ conserve les angles. Elle multiplie les longueurs par $|k|$ et les aires par $k^2$. Elle transforme une droite en une droite parallèle.
:::

:::exemple
• Rapport $2$ : un segment de $3$ cm devient un segment de $6$ cm ; une aire de $5$ cm² devient $2^2 \times 5 = 20$ cm².
• Rapport $-1$ : on retrouve la symétrie centrale de centre $O$.
:::

:::question Une homothétie transforme un segment de $4$ cm en un segment de $1$ cm. Quels sont les rapports possibles ?
On a $|k| = \dfrac{1}{4}$, donc $k = 0{,}25$ ou $k = -0{,}25$. Dans les deux cas, c'est une réduction.
:::`
      },
      {
        title: r`5. Translations et vecteurs`,
        content: r`Pour décrire une translation, trois informations suffisent : une direction, un sens, une longueur. Une flèche les donne d'un coup : c'est l'idée du **vecteur**.

:::definition Vecteur
La translation qui transforme $A$ en $B$ est la translation de vecteur $\overrightarrow{AB}$.
Si $A \neq B$, ce vecteur a une **direction** (celle de la droite $(AB)$), un **sens** (de $A$ vers $B$) et une **longueur** ($AB$).
:::

:::propriete Vecteurs égaux
$\overrightarrow{AB} = \overrightarrow{CD}$ signifie que la translation qui transforme $A$ en $B$ transforme aussi $C$ en $D$. Cela revient à dire que $ABDC$ est un parallélogramme (éventuellement aplati).
:::

<svg class="geo-svg-figure" viewBox="0 0 345 178" width="345" height="178" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les flèches de A vers B et de C vers D ont la même direction, le même sens et la même longueur : ABDC est un parallélogramme." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><polygon points="50,106 170,70 230,122 110,158" fill="var(--text-muted, #64748b)" fill-opacity="0.1" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="5 4"/><line x1="50" y1="106" x2="163.1" y2="72.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><polygon points="170,70 163.2,75.9 161.1,68.8" fill="var(--fig-bleu, #2563eb)"/><line x1="110" y1="158" x2="223.1" y2="124.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><polygon points="230,122 223.2,127.9 221.1,120.8" fill="var(--fig-bleu, #2563eb)"/><circle cx="50" cy="106" r="3.2" fill="var(--text-main, #0f172a)"/><circle cx="110" cy="158" r="3.2" fill="var(--text-main, #0f172a)"/><text x="38" y="106" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="174" y="60" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="100" y="170" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="244" y="128" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">D</text><text x="284" y="70" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">même flèche :</text><text x="284" y="88" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-weight="700">vecteurs égaux</text></g></svg>

:::attention L'ordre des lettres
C'est $ABDC$, et non $ABCD$. On fait le tour de la figure : de $A$ à $B$, puis $D$, puis $C$.
:::

:::propriete Additionner des vecteurs
• Enchaîner les translations de vecteurs $\vec{u}$ et $\vec{v}$, c'est faire la translation de vecteur $\vec{u} + \vec{v}$.
• **Relation de Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
• **Règle du parallélogramme** : si $ABDC$ est un parallélogramme, $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AD}$.
• **Vecteur nul** : $\overrightarrow{AA} = \vec{0}$. **Opposé** : $\overrightarrow{BA} = -\overrightarrow{AB}$ (même direction, même longueur, sens contraire).
:::

<svg class="geo-svg-figure" viewBox="0 0 330 154" width="330" height="154" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois points A, B, C. Aller de A à B puis de B à C revient à aller de A à C : c’est la relation de Chasles." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="40" y1="120" x2="143.7" y2="63.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><polygon points="150,60 144.5,67.2 141,60.7" fill="var(--fig-bleu, #2563eb)"/><line x1="150" y1="60" x2="273.3" y2="107.4" stroke="var(--fig-vert, #047857)" stroke-width="2.6"/><polygon points="280,110 271,110.5 273.6,103.6" fill="var(--fig-vert, #047857)"/><line x1="40" y1="120" x2="272.8" y2="110.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><polygon points="280,110 271.9,114 271.6,106.7" fill="var(--fig-rouge, #dc2626)"/><circle cx="40" cy="120" r="3.2" fill="var(--text-main, #0f172a)"/><text x="26" y="126" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">A</text><text x="150" y="50" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">B</text><text x="296" y="116" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">C</text><text x="170" y="142" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">aller de A à C, directement</text></g></svg>

:::exemple D'où vient la règle du parallélogramme
Si $ABDC$ est un parallélogramme, alors $\overrightarrow{AC} = \overrightarrow{BD}$. Donc $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BD} = \overrightarrow{AD}$, d'après la relation de Chasles.
:::

:::question Simplifier $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA}$.
On part de $A$, on passe par $B$ et $C$, puis on revient en $A$ : $\overrightarrow{AA} = \vec{0}$. On n'a pas bougé.
:::`
      },
      {
        title: r`6. Les solides et leurs patrons`,
        content: r`Une boîte, une tente, une conserve, un ballon : les solides sont autour de nous.

| Solide | Bases | Faces latérales |
|:---|:---|:---|
| Pavé droit | $2$ rectangles | $4$ rectangles |
| Prisme droit | $2$ polygones superposables | des rectangles |
| Pyramide | $1$ polygone | des triangles, avec un sommet commun |
| Cylindre | $2$ disques | une surface courbe |
| Cône | $1$ disque | une surface courbe |

:::definition Patron
Un **patron** est une figure plane en un seul morceau. En la pliant, on obtient le solide, sans trou ni superposition.
:::

<svg class="geo-svg-figure" viewBox="0 0 350 176" width="350" height="176" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, un patron du cube : six carrés en croix. À droite, un cube en perspective cavalière avec trois arêtes cachées en pointillés." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="62" y="22" width="36" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="26" y="58" width="36" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="62" y="58" width="36" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="98" y="58" width="36" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="134" y="58" width="36" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="62" y="94" width="36" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><text x="98" y="152" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">un patron du cube</text><line x1="260" y1="88.8" x2="236" y2="108" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="260" y1="88.8" x2="322" y2="88.8" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="260" y1="88.8" x2="260" y2="26.8" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><polygon points="236,108 298,108 298,46 236,46" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><polygon points="298,108 322,88.8 322,26.8 298,46" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><polygon points="236,46 298,46 322,26.8 260,26.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><text x="280" y="152" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">arêtes cachées en</text><text x="280" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13">pointillés</text></g></svg>

:::exemple Un solide peut avoir plusieurs patrons
Le cube en a $11$ différents. Six carrés ne suffisent pas : six carrés alignés ne forment pas un patron, car deux faces se superposent au pliage.
:::

:::propriete Relation d'Euler
Pour un polyèdre convexe (un solide à faces planes, sans creux), avec $S$ sommets, $A$ arêtes et $F$ faces :
$$S - A + F = 2.$$
:::

:::exemple Vérifier un comptage
• Cube : $8$ sommets, $12$ arêtes, $6$ faces, et $8 - 12 + 6 = 2$.
• Pyramide à base carrée : $5$ sommets, $8$ arêtes, $5$ faces, et $5 - 8 + 5 = 2$.
:::

:::remarque Dessiner en perspective cavalière
La face avant est dessinée en vraie forme. Les droites parallèles restent parallèles. Les arêtes cachées sont en pointillés. En revanche, les longueurs et les angles des autres faces ne sont pas conservés.
:::

:::question Pourquoi une pyramide à base carrée a-t-elle $8$ arêtes ?
Il y a $4$ arêtes autour de la base et $4$ autres qui relient chaque sommet de la base au sommet de la pyramide.
:::`
      },
      {
        title: r`7. Couper un solide par un plan`,
        content: r`On coupe un saucisson bien droit : la tranche est un disque. La figure obtenue en coupant un solide s'appelle une **section**.

<svg class="geo-svg-figure" viewBox="0 0 352 196" width="352" height="196" style="width:100%; max-width:352px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois sections. Un cylindre coupé par un plan perpendiculaire à l’axe : un disque. Un cylindre coupé par un plan parallèle à l’axe : un rectangle. Une sphère coupée par un plan : un cercle de centre H, avec le triangle OHM rectangle en H." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><ellipse cx="62" cy="30" rx="44" ry="13" fill="none" fill-opacity="0" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M18 136 A44 13 0 0 0 106 136" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M18 136 A44 13 0 0 1 106 136" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="18" y1="30" x2="18" y2="136" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="106" y1="30" x2="106" y2="136" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><ellipse cx="62" cy="86" rx="44" ry="13" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><text x="62" y="170" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">perpendiculaire</text><text x="62" y="187" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">à l’axe : disque</text><ellipse cx="178" cy="30" rx="44" ry="13" fill="none" fill-opacity="0" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M134 136 A44 13 0 0 0 222 136" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M134 136 A44 13 0 0 1 222 136" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="134" y1="30" x2="134" y2="136" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="222" y1="30" x2="222" y2="136" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="144.1,38.3 219.3,34.5 219.3,140.5 144.1,144.3" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-linejoin="round"/><text x="178" y="170" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">parallèle à l’axe :</text><text x="178" y="187" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">rectangle</text><circle cx="290" cy="84" r="52" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><ellipse cx="290" cy="58" rx="45.033320996790806" ry="12" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="290" y1="84" x2="290" y2="58" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="290" y1="58" x2="335" y2="58" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="290" y1="84" x2="335" y2="58" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><circle cx="290" cy="84" r="3.2" fill="var(--text-main, #0f172a)"/><text x="280" y="92" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">O</text><text x="280" y="60" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">H</text><text x="345" y="52" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">M</text><text x="290" y="170" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="700">sphère :</text><text x="290" y="187" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700">cercle</text></g></svg>

| Solide | Le plan est… | Section |
|:---|:---|:---|
| Pavé droit | parallèle à une face | un rectangle superposable à cette face |
| Pavé droit | parallèle à une arête | un rectangle |
| Cylindre | perpendiculaire à l'axe | un disque de même rayon que la base |
| Cylindre | parallèle à l'axe | un **rectangle** |
| Pyramide, cône | parallèle à la base | une réduction de la base |
| Sphère | à moins de $R$ du centre | un cercle |

:::exemple Un cône coupé à mi-hauteur
Le cône a une base de rayon $6$ cm. À mi-hauteur, le rapport de réduction est $\dfrac{1}{2}$ : la section est un disque de rayon $3$ cm. Le petit cône du haut a un volume $2^3 = 8$ fois plus petit que le grand.
:::

:::definition Sphère et boule
La **sphère** de centre $O$ et de rayon $R$ est l'ensemble des points situés à la distance $R$ de $O$ : c'est la peau du ballon. La **boule** contient aussi l'intérieur : distance inférieure ou égale à $R$.
:::

Pour rappel, l'aire de la sphère est $4\pi R^2$ et le volume de la boule $\dfrac{4}{3}\pi R^3$.

:::propriete Section d'une sphère par un plan à la distance $d$ de $O$
• Si $d < R$ : un cercle de rayon $r = \sqrt{R^2 - d^2}$.
• Si $d = R$ : un seul point. Le plan est **tangent** à la sphère.
• Si $d > R$ : rien, le plan ne touche pas la sphère.
:::

:::demonstration Le rayon $r = \sqrt{R^2 - d^2}$
1. Soit $H$ le pied de la perpendiculaire au plan menée de $O$ : $OH = d$. On suppose $0 < d < R$.
2. Soit $M$ un point du plan. La droite $(OH)$ est perpendiculaire au plan, donc à $(HM)$. Si $M \neq H$, le triangle $OHM$ est rectangle en $H$.
3. D'après le théorème de Pythagore, $OM^2 = d^2 + HM^2$.
4. $M$ est sur la sphère si et seulement si $OM = R$, donc si et seulement si $HM^2 = R^2 - d^2$.
5. Les points de la section sont donc ceux du plan situés à la distance $\sqrt{R^2 - d^2}$ de $H$ : c'est un cercle.
:::

:::exemple
Une sphère de rayon $5$ cm est coupée à $3$ cm du centre : $r = \sqrt{25 - 9} = \sqrt{16} = 4$ cm.
:::

:::question Que se passe-t-il si le plan passe par le centre de la sphère ?
Alors $d = 0$ et $r = R$ : on obtient un **grand cercle**, le plus grand possible. Sur la Terre, l'équateur en est un.
:::`
      },
      {
        title: r`8. Se repérer`,
        content: r`Pour retrouver un endroit, on a besoin d'un ou plusieurs nombres. Leur quantité dépend du lieu.

| Où ? | Combien de nombres ? | Lesquels ? |
|:---|:---:|:---|
| Sur une droite graduée | $1$ | l'abscisse |
| Dans le plan | $2$ | $(x ; y)$ : abscisse, ordonnée |
| Dans un pavé droit | $3$ | $(x ; y ; z)$ : abscisse, ordonnée, altitude |
| Sur la Terre | $2$ | latitude et longitude |

<svg class="geo-svg-figure" viewBox="0 0 330 206" width="330" height="206" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Repère d’un pavé droit. Pour atteindre M(4 ; 2 ; 3), on avance de 4 sur l’axe des x, de 2 sur l’axe des y, puis on monte de 3 sur l’axe des z." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="92" y1="140" x2="288.8" y2="140" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><polygon points="296,140 287.8,143.7 287.8,136.3" fill="var(--text-main, #0f172a)"/><line x1="92" y1="140" x2="34.6" y2="185.9" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><polygon points="29,190.4 33.1,182.4 37.7,188.1" fill="var(--text-main, #0f172a)"/><line x1="92" y1="140" x2="92" y2="27.2" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><polygon points="92,20 95.7,28.2 88.3,28.2" fill="var(--text-main, #0f172a)"/><line x1="228" y1="140" x2="198" y2="164" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="62" y1="164" x2="198" y2="164" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="62" y1="164" x2="62" y2="74" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="198" y1="164" x2="198" y2="74" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="228" y1="140" x2="228" y2="50" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="92" y1="50" x2="228" y2="50" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="92" y1="50" x2="62" y2="74" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="62" y1="74" x2="198" y2="74" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="228" y1="50" x2="198" y2="74" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="92" y1="140" x2="228" y2="140" stroke="var(--fig-bleu, #2563eb)" stroke-width="3.4"/><line x1="228" y1="140" x2="198" y2="164" stroke="var(--fig-vert, #047857)" stroke-width="3.4"/><line x1="198" y1="164" x2="198" y2="74" stroke="var(--fig-rouge, #dc2626)" stroke-width="3.4"/><circle cx="198" cy="74" r="4.5" fill="var(--text-main, #0f172a)"/><text x="146" y="96" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="16" font-weight="700">M(4 ; 2 ; 3)</text><text x="294" y="160" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">x</text><text x="20" y="194.4" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">y</text><text x="80" y="28" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">z</text><text x="168" y="133" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">4</text><text x="229" y="160" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">2</text><text x="188" y="124" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">3</text></g></svg>

:::attention L'ordre compte
Le point $(4 ; 2)$ n'est pas le point $(2 ; 4)$. L'abscisse se lit sur l'axe horizontal, l'ordonnée sur l'axe vertical.
:::

:::definition Latitude et longitude
• La **latitude** est un angle entre $0°$ (équateur) et $90°$ (pôle), vers le nord ou vers le sud.
• La **longitude** est un angle entre $0°$ (méridien de Greenwich) et $180°$, vers l'est ou vers l'ouest.
:::

<svg class="geo-svg-figure" viewBox="0 0 330 206" width="330" height="206" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La Terre, de centre O et de rayon R. Le parallèle de latitude phi, passant par M, est un cercle de rayon r, plus petit que l’équateur. Le triangle rectangle formé a pour hypoténuse R et l’angle phi au centre." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><circle cx="120" cy="110" r="88" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><path d="M32 110 A88 20 0 0 0 208 110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M32 110 A88 20 0 0 1 208 110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M52.6 53.4 A67.4 14 0 0 0 187.4 53.4" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><path d="M52.6 53.4 A67.4 14 0 0 1 187.4 53.4" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M120 110 L150 110 A30 30 0 0 0 143 90.7 Z" fill="var(--fig-orange, #b45309)" fill-opacity=".25" stroke="none"/><path d="M150 110 A30 30 0 0 0 143 90.7" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><line x1="120" y1="110" x2="187.4" y2="53.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="120" y1="110" x2="208" y2="110" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="120" y1="110" x2="120" y2="53.4" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="120" y1="53.4" x2="187.4" y2="53.4" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><polyline points="120,61.4 128,61.4 128,53.4" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="120" cy="110" r="3.2" fill="var(--text-main, #0f172a)"/><circle cx="187.4" cy="53.4" r="3.2" fill="var(--fig-rouge, #dc2626)"/><text x="110" y="115" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">O</text><text x="146" y="81" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">R</text><text x="158" y="103" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="16" font-weight="700">φ</text><text x="139" y="50.4" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700">r</text><text x="203.4" y="51.4" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700">M</text><text x="218" y="115" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-weight="700">équateur</text><text x="218" y="80" fill="var(--fig-vert, #047857)" text-anchor="start" font-weight="700">parallèle de</text><text x="218" y="97" fill="var(--fig-vert, #047857)" text-anchor="start" font-weight="700">latitude φ</text></g></svg>

:::propriete Rayon d'un parallèle
Le parallèle de latitude $\varphi$ est un cercle de rayon $R \cos \varphi$, où $R$ est le rayon de la Terre.
:::

:::idee Pourquoi le cosinus ?
Sur la figure, le triangle rectangle a pour hypoténuse $R$. Le rayon $r$ du parallèle est le côté adjacent à un angle égal à la latitude. Donc $\cos \varphi = \dfrac{r}{R}$.
:::

:::exemple À la latitude $60°$
$\cos 60° = 0{,}5$ : le tour de la Terre le long de ce parallèle est deux fois plus court que le long de l'équateur.
:::

:::question L'équateur est un grand cercle. Et les méridiens ? Et les autres parallèles ?
Un méridien est un **demi**-grand cercle, d'un pôle à l'autre. Les autres parallèles sont des cercles plus petits : leur centre n'est pas celui de la Terre.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce que fait l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| « Un carré n'est pas un rectangle. » | Il pense aux images habituelles, pas à la définition. | Vérifier un par un les critères du rectangle. |
| Il ne reconnaît plus un carré sur la pointe. | Il se fie à la position. | Faire tourner la figure, ou la feuille. |
| Pour une symétrie axiale, il fait glisser la figure. | Il confond avec une translation. | Plier la feuille ou utiliser un calque. |
| $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{BC}$ | Les vecteurs ne s'enchaînent pas. | Suivre le trajet du doigt. |

:::exemple Rédiger une analyse
« L'élève reconnaît le carré à son aspect, avec des côtés horizontaux et verticaux. Il n'utilise pas encore les propriétés. On peut lui faire contrôler les angles à l'équerre et les longueurs au compas, quelle que soit la position. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Démontrer qu'un quadrilatère est un rectangle`,
        example: r`$ABCD$ a des diagonales $[AC]$ et $[BD]$ de même milieu $O$, et $AC = BD$.`,
        steps: [
          r`**Prouver le parallélogramme.** Les diagonales de $ABCD$ ont le même milieu : c'est donc un parallélogramme.`,
          r`**Ajouter l'information.** Les diagonales de ce parallélogramme ont la même longueur.`,
          r`**Conclure.** Un parallélogramme dont les diagonales ont la même longueur est un rectangle : $ABCD$ est un rectangle.`
        ]
      },
      {
        title: r`Méthode : Compter les éléments d'un prisme`,
        example: r`Combien de sommets, d'arêtes et de faces a un prisme droit à base hexagonale ?`,
        steps: [
          r`**Sommets.** $6$ sur chaque base, soit $12$.`,
          r`**Arêtes.** $6$ par base et $6$ latérales, soit $18$.`,
          r`**Faces.** $2$ bases et $6$ faces latérales, soit $8$.`,
          r`**Contrôler.** Relation d'Euler : $12 - 18 + 8 = 2$.`
        ]
      },
      {
        title: r`Méthode : Simplifier une somme de vecteurs`,
        example: r`Simplifier $\overrightarrow{MN} + \overrightarrow{PM}$.`,
        steps: [
          r`**Enchaîner.** On change l'ordre pour que la fin de l'un soit le début de l'autre : $\overrightarrow{PM} + \overrightarrow{MN}$.`,
          r`**Appliquer la relation de Chasles.** $\overrightarrow{PM} + \overrightarrow{MN} = \overrightarrow{PN}$.`,
          r`**Contrôler avec le trajet.** De $P$ à $M$, puis de $M$ à $N$ : on est bien allé de $P$ à $N$.`
        ]
      },
      {
        title: r`Méthode : Construire l'image d'un point par une transformation`,
        example: r`On veut construire l'image $M'$ d'un point $M$, avec une règle, une équerre et un compas.`,
        steps: [
          r`**Symétrie axiale d'axe $(d)$.** On trace la perpendiculaire à $(d)$ passant par $M$. On reporte la même distance de l'autre côté de $(d)$.`,
          r`**Symétrie centrale de centre $O$.** On trace la demi-droite $[MO)$ et on reporte $OM' = OM$ de l'autre côté de $O$.`,
          r`**Translation qui transforme $A$ en $B$.** On place $M'$ pour que $ABM'M$ soit un parallélogramme.`,
          r`**Contrôler.** Avec un calque : on plie, on tourne ou on glisse.`
        ]
      }
    ],
    traps: [
      r`Une figure dessinée ne prouve rien : on justifie avec des propriétés, pas avec des mesures.`,
      r`Des diagonales de même longueur ne suffisent pas pour un rectangle : il faut d'abord un parallélogramme.`,
      r`Une rotation se définit par un centre, un angle **et** un sens.`,
      r`Une homothétie de rapport $2$ multiplie les aires par $4$, pas par $2$.`,
      r`Si $\overrightarrow{AB} = \overrightarrow{CD}$, le parallélogramme est $ABDC$, pas $ABCD$.`,
      r`L'image d'un segment par une symétrie centrale n'est pas toujours le même segment, même si le centre est sur la droite qui le porte.`,
      r`La relation d'Euler ne prouve pas qu'un comptage est juste, mais si elle échoue, le comptage est faux.`
    ],
    recap: [
      r`Diagonales de même milieu : parallélogramme. Et de même longueur : rectangle. Et perpendiculaires : losange. Les trois à la fois : carré.`,
      r`Un carré est à la fois un rectangle et un losange.`,
      r`Symétries, translations et rotations conservent les longueurs, les angles et les aires.`,
      r`Homothétie de rapport $k$ : longueurs multipliées par $|k|$, aires par $k^2$.`,
      r`$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ (relation de Chasles).`,
      r`$S - A + F = 2$ pour un polyèdre convexe.`,
      r`Cylindre coupé parallèlement à l'axe : rectangle ; perpendiculairement : disque.`,
      r`Sphère coupée à la distance $d$ du centre : cercle de rayon $\sqrt{R^2 - d^2}$.`
    ],
    flashcards: [
      { q: r`Comment appelle-t-on un parallélogramme dont les diagonales sont perpendiculaires ?`, a: r`Un losange.` },
      { q: r`Quelle est la relation d'Euler pour un polyèdre convexe ?`, a: r`$S - A + F = 2$.` },
      { q: r`Combien d'arêtes possède une pyramide à base carrée ?`, a: r`$8$ arêtes.` },
      { q: r`Quelles transformations conservent les longueurs ?`, a: r`Les symétries, les translations et les rotations (pas les homothéties, sauf de rapport $1$ ou $-1$).` },
      { q: r`Quelle est la définition du rectangle ?`, a: r`Un quadrilatère qui a quatre angles droits.` },
      { q: r`Quelle est la relation de Chasles ?`, a: r`$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, pour tous points $A$, $B$, $C$.` },
      { q: r`La translation qui transforme $A$ en $B$ transforme $C$ en $D$ : quel quadrilatère est un parallélogramme ?`, a: r`$ABDC$ (éventuellement aplati).` },
      { q: r`Quel est le rayon de la section d'une sphère de rayon $R$ par un plan à la distance $d < R$ du centre ?`, a: r`$\sqrt{R^2 - d^2}$ ; si $d = 0$, c'est un grand cercle de rayon $R$.` },
      { q: r`Quelle est la section d'un cylindre par un plan parallèle à son axe ?`, a: r`Un rectangle (si le plan est à une distance de l'axe plus petite que le rayon).` },
      { q: r`Quel est l'ensemble des points d'un segment qui restent fixes par une symétrie centrale dont le centre est son milieu ?`, a: r`Le milieu seulement ; le segment, lui, est globalement sa propre image.` }
    ]
  };
})();
