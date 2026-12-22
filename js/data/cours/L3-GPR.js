/**
 * Cours L3-GPR : géométrie affine et projective, inversion. Format : README, « Cours du supérieur ». Contenu original.
 * Convention du birapport : [A, B, C, D] = (d - b)(c - a) / ((d - a)(c - b)), la même dans les exercices et les devoirs.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-GPR'] = {
    title: 'Géométrie affine, projective et groupe d\'inversion',
    domain: 'Géométrie',
    intro: r`Sur une photo, deux rails parallèles semblent se rejoindre à l'horizon. **La géométrie projective** prend ce dessin au sérieux : elle ajoute au plan des « points à l'infini », où les parallèles se rencontrent. Les énoncés deviennent plus simples : deux droites distinctes ont toujours exactement un point commun.

**Le plan du chapitre :** on revoit d'abord la géométrie affine (barycentres, applications affines). On construit ensuite les espaces projectifs et leurs transformations. On termine par les coniques, puis par l'inversion, qui échange des droites et des cercles.`,
    prerequis: [
      { id: 'L1-MAT', pour: 'matrices, systèmes linéaires et déterminants 3 × 3' },
      { id: 'L2-RED1', pour: 'valeurs propres d\'une matrice' },
      { id: 'L2-PRE', pour: 'formes quadratiques et signature (partie 8)' },
      { id: 'L3-GRP1', pour: 'groupes et groupes quotients' }
    ],
    objectives: [
      r`Calculer avec les barycentres et déterminer la nature d'une application affine.`,
      r`Démontrer et utiliser les théorèmes de Ménélaüs et de Ceva.`,
      r`Définir l'espace projectif, ses sous-espaces et les coordonnées homogènes.`,
      r`Énoncer les théorèmes de Desargues et de Pappus avec leurs hypothèses.`,
      r`Déterminer une homographie par l'image d'un repère projectif.`,
      r`Calculer un birapport et démontrer son invariance par homographie.`,
      r`Reconnaître la nature affine d'une conique par ses points à l'infini.`,
      r`Déterminer l'image d'une droite ou d'un cercle par une inversion.`
    ],
    keyPoints: [
      {
        title: r`1. Points, vecteurs et barycentres`,
        content: r`Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

:::idee
Dans un espace affine, il n'y a pas d'origine imposée. On peut soustraire deux points (on obtient un vecteur), mais pas les additionner. On peut en revanche en faire des **moyennes pondérées** : ce sont les barycentres.
:::

:::definition Espace affine
Un **espace affine** $\mathcal{E}$ de direction $E$ est un ensemble de points sur lequel l'espace vectoriel $E$ agit par translation : pour deux points $A$ et $B$, il existe un unique vecteur $\vec{u}$ tel que $B = A + \vec{u}$. On le note $\overrightarrow{AB}$.

• **Relation de Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
• Un **sous-espace affine** est un ensemble $A + F$, où $F$ est un sous-espace vectoriel de $E$.
• Un **repère affine** est une famille $(A_0, \dots, A_n)$ telle que $(\overrightarrow{A_0A_1}, \dots, \overrightarrow{A_0A_n})$ soit une base de $E$.
:::

:::theoreme Barycentre
Soit $A_1, \dots, A_p$ des points et $\lambda_1, \dots, \lambda_p$ des poids de somme $s \neq 0$. Il existe un unique point $G$ tel que $\sum\limits_i \lambda_i\overrightarrow{GA_i} = \vec{0}$. Pour tout point $O$ :
$$\overrightarrow{OG} = \frac{1}{s}\sum_i \lambda_i\overrightarrow{OA_i}.$$
On le note $G = \text{bar}\{(A_1, \lambda_1), \dots, (A_p, \lambda_p)\}$.
:::

:::demonstration
On fixe un point $O$. Par la relation de Chasles, $\sum \lambda_i\overrightarrow{GA_i} = \sum \lambda_i\overrightarrow{OA_i} - s\,\overrightarrow{OG}$. Cette somme est nulle si et seulement si $\overrightarrow{OG} = \frac{1}{s}\sum \lambda_i\overrightarrow{OA_i}$. Comme $s \neq 0$, cette égalité définit un point $G$ et un seul.
:::

:::propriete Associativité
On peut remplacer une partie des points par leur barycentre, affecté de la somme de leurs poids, si cette somme est non nulle.
:::

:::definition Coordonnées barycentriques
Soit $ABC$ un triangle non aplati. Tout point $M$ du plan s'écrit de façon unique $M = \text{bar}\{(A, \alpha), (B, \beta), (C, \gamma)\}$ avec $\alpha + \beta + \gamma = 1$. Cela signifie
$$\overrightarrow{AM} = \beta\,\overrightarrow{AB} + \gamma\,\overrightarrow{AC}.$$
Les nombres $(\alpha, \beta, \gamma)$ sont les coordonnées barycentriques **normalisées** de $M$. Sans la condition de somme $1$, elles sont définies à un facteur non nul près.
:::

:::propriete Alignement
Trois points sont alignés si et seulement si le déterminant de leurs coordonnées barycentriques est nul.
:::

:::exemple
Soit $A(0 ; 0)$, $B(3 ; 0)$, $C(0 ; 3)$ et $M(1 ; 1)$. On a $\overrightarrow{AM} = \frac{1}{3}\overrightarrow{AB} + \frac{1}{3}\overrightarrow{AC}$. Donc $\beta = \gamma = \frac{1}{3}$ et $\alpha = \frac{1}{3}$ : $M$ est le centre de gravité du triangle.
:::

:::question Où se trouve $\text{bar}\{(A, 1), (B, 2)\}$ sur la droite $(AB)$ ?
On prend $O = A$ dans la formule : $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AB}$. Le point est sur $[AB]$, plus près de $B$, qui a le plus grand poids.
:::`
      },
      {
        title: r`2. Applications affines : une partie linéaire et une translation`,
        content: r`:::definition Application affine
$f : \mathcal{E} \to \mathcal{E}$ est **affine** s'il existe une application linéaire $\vec{f} : E \to E$, sa **partie linéaire**, telle que, pour tous points $M$ et $N$,
$$\overrightarrow{f(M)f(N)} = \vec{f}(\overrightarrow{MN}).$$
En coordonnées, $f(X) = AX + B$, où $A$ est la matrice de $\vec{f}$.
:::

:::propriete
• $f$ conserve les barycentres, donc l'alignement et les milieux.
• $f$ est bijective si et seulement si $\vec{f}$ l'est.
• La partie linéaire de $f \circ g$ est $\vec{f} \circ \vec{g}$. Les bijections affines forment le **groupe affine** $\text{GA}(\mathcal{E})$. Le noyau du morphisme $f \mapsto \vec{f}$ est le groupe des translations.
:::

:::theoreme Points fixes
• Si $1$ n'est pas valeur propre de $\vec{f}$, alors $f$ a un **unique** point fixe.
• Sinon, l'ensemble des points fixes est vide, ou c'est un sous-espace affine de direction $\text{Ker}(\vec{f} - \text{Id})$.
:::

:::demonstration
$X$ est fixe si et seulement si $AX + B = X$, c'est-à-dire $(A - I)X = -B$.
1. Si $1$ n'est pas valeur propre, $A - I$ est inversible : ce système a une unique solution.
2. Sinon, si le système a une solution $X_0$, les solutions sont les $X_0 + V$ avec $(A - I)V = 0$.
:::

:::definition Homothétie
L'homothétie de centre $\Omega$ et de rapport $k \neq 0$ est l'application $M \mapsto \Omega + k\,\overrightarrow{\Omega M}$. Sa partie linéaire est $k\,\text{Id}$.
:::

:::propriete Reconnaître homothéties et translations
Soit $f$ une application affine de partie linéaire $k\,\text{Id}$, avec $k \neq 0$.
• Si $k = 1$, $f$ est une translation.
• Si $k \neq 1$, $f$ est l'homothétie de rapport $k$ dont le centre est l'unique point fixe de $f$.
:::

:::exemple Composée de deux homothéties
Soit $h_1$ et $h_2$ de rapports $k_1$ et $k_2$. La partie linéaire de $h_1 \circ h_2$ est $k_1k_2\,\text{Id}$.
• Rapports $4$ et $\frac{1}{2}$ : la composée est une homothétie de rapport $2$.
• Rapports $4$ et $\frac{1}{4}$ : la composée est une **translation**.
:::

:::question La translation $f(x ; y) = (x + 1 ; y)$ a-t-elle un point fixe ? Est-ce cohérent avec le théorème ?
Non : $x = x + 1$ est impossible. C'est cohérent : la partie linéaire est $\text{Id}$, dont $1$ est valeur propre. On est dans le second cas, avec un ensemble vide.
:::`
      },
      {
        title: r`3. Dans un triangle : les théorèmes de Ménélaüs et de Ceva`,
        content: r`:::idee
On place un point sur chaque côté d'un triangle. Ces trois points sont-ils alignés ? Les droites qui les joignent aux sommets opposés sont-elles concourantes ? Un simple **produit de trois rapports** répond aux deux questions.
:::

:::theoreme Ménélaüs et Ceva
Soit $ABC$ un triangle non aplati, et $P \in (BC)$, $Q \in (CA)$, $R \in (AB)$, distincts des sommets. On note $\alpha, \beta, \gamma$ les réels tels que
$$\begin{gathered} \overrightarrow{PB} = \alpha\,\overrightarrow{PC}, \quad \overrightarrow{QC} = \beta\,\overrightarrow{QA}, \\ \overrightarrow{RA} = \gamma\,\overrightarrow{RB}. \end{gathered}$$
• **Ménélaüs** : $P$, $Q$, $R$ sont alignés si et seulement si $\alpha\beta\gamma = 1$.
• **Ceva** : $(AP)$, $(BQ)$, $(CR)$ sont concourantes ou parallèles si et seulement si $\alpha\beta\gamma = -1$.
:::

:::demonstration avec les coordonnées barycentriques
1. $\overrightarrow{PB} - \alpha\overrightarrow{PC} = \vec{0}$, et $\alpha \neq 1$ car $B \neq C$. Donc $P$ a pour coordonnées $(0, 1, -\alpha)$. De même, $Q$ a pour coordonnées $(-\beta, 0, 1)$ et $R$ a pour coordonnées $(1, -\gamma, 0)$.
2. **Ménélaüs.** $P, Q, R$ sont alignés si et seulement si
$$\begin{vmatrix} 0 & 1 & -\alpha \\ -\beta & 0 & 1 \\ 1 & -\gamma & 0 \end{vmatrix} = 1 - \alpha\beta\gamma = 0.$$
3. **Ceva.** Un point $(x, y, z)$ est sur $(AP)$ si et seulement si $z + \alpha y = 0$. De même, $(BQ)$ a pour équation $x + \beta z = 0$, et $(CR)$ a pour équation $y + \gamma x = 0$.
4. On remplace : $z = -\alpha y$, puis $x = \alpha\beta y$, puis $y = -\alpha\beta\gamma\,y$. Il y a une solution non nulle si et seulement si $\alpha\beta\gamma = -1$. C'est alors $(\alpha\beta, 1, -\alpha)$.
5. Si la somme $\alpha\beta + 1 - \alpha$ est non nulle, cette solution est un point commun aux trois droites. Sinon, c'est une direction commune : les droites sont parallèles.
:::

:::exemple Les médianes
Si $P$, $Q$, $R$ sont les milieux des côtés, alors $\overrightarrow{PB} = -\overrightarrow{PC}$, donc $\alpha = -1$. De même $\beta = \gamma = -1$. Le produit vaut $-1$ : les médianes sont concourantes ou parallèles. Le point commun a pour coordonnées $(1, 1, 1)$ : c'est le centre de gravité.
:::

:::attention
Les rapports sont **algébriques**. Leur signe est négatif si le point est entre les deux sommets, positif sinon. C'est ce signe qui distingue les deux théorèmes.
:::

:::question Trois points situés à l'intérieur des trois côtés peuvent-ils être alignés ?
Non. Les trois rapports sont négatifs, donc leur produit est négatif. Il ne peut pas valoir $1$.
:::`
      },
      {
        title: r`4. L'espace projectif : ajouter des points à l'infini`,
        content: r`:::idee
Un œil placé en $0$ ne distingue pas deux points situés sur la même droite passant par $0$. On décide donc que chaque **droite vectorielle** est un « point ». Une droite horizontale, qui ne rencontre pas l'écran, donne un nouveau point : un point à l'infini.
:::

:::definition Espace projectif
Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n + 1$. L'**espace projectif** $\mathbb{P}(E)$ est l'ensemble des droites vectorielles de $E$. Sa dimension est $n$. On note $\mathbb{P}^n(\mathbb{K}) = \mathbb{P}(\mathbb{K}^{n+1})$.
:::

:::definition Coordonnées homogènes
Le point défini par le vecteur **non nul** $(x_0, \dots, x_n)$ se note $[x_0 : x_1 : \dots : x_n]$. Deux vecteurs proportionnels donnent le même point :
$$[x_0 : \dots : x_n] = [\lambda x_0 : \dots : \lambda x_n]$$
pour tout $\lambda \neq 0$.
:::

:::exemple
$[2 : 4 : 6] = [1 : 2 : 3]$ est un seul point de $\mathbb{P}^2(\mathbb{R})$. En revanche, $[0 : 0 : 0]$ ne désigne aucun point.
:::

**La droite projective.** Chaque droite vectorielle du plan coupe la droite $x_0 = 1$ en un point, sauf une.

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan vectoriel de coordonnées x zéro et x un. Chaque droite passant par l'origine coupe la droite x zéro égale 1 en un point : c'est son paramètre. Seule la droite verticale x zéro égale 0 ne la coupe pas : elle donne le point à l'infini." xmlns="http://www.w3.org/2000/svg"><defs><marker id="gpr-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="210" y1="12" x2="210" y2="250" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="20" y1="190" x2="330" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#gpr-g)"/><line x1="79.5" y1="238.6" x2="277.5" y2="1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="210" cy="82" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="79.5" y1="211.3" x2="277.5" y2="107.3" stroke="var(--fig-vert, #047857)" stroke-width="2"/><circle cx="210" cy="142.8" r="4.5" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="1.5"/><line x1="79.5" y1="173.3" x2="277.5" y2="255" stroke="var(--fig-violet, #7c3aed)" stroke-width="2"/><circle cx="210" cy="227.1" r="4.5" fill="var(--fig-violet, #7c3aed)" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.5"/><line x1="120" y1="12" x2="120" y2="250" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-dasharray="7 4"/><circle cx="120" cy="190" r="4" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="126" y="213" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="334" y="195" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">x</text><text x="342" y="199" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)">0</text><text x="159" y="24" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">x</text><text x="167" y="28" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)">0</text><text x="178" y="24" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">= 1</text><text x="201" y="79" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-weight="700">m</text><text x="300" y="24" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" font-weight="700">[1 : m]</text><text x="112" y="26" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-weight="700">[0 : 1] = ∞</text><text x="222" y="176" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text></svg>

On obtient ainsi $\mathbb{P}^1(\mathbb{K}) = \mathbb{K} \cup \{\infty\}$. Le point $[x_0 : x_1]$ a pour paramètre $\frac{x_1}{x_0}$ si $x_0 \neq 0$, et $[0 : 1]$ correspond à $\infty$.

:::propriete Carte affine et hyperplan à l'infini
L'ensemble des points tels que $x_0 \neq 0$ s'identifie à $\mathbb{K}^n$ :
$$[x_0 : \dots : x_n] \mapsto \left(\frac{x_1}{x_0}, \dots, \frac{x_n}{x_0}\right).$$
Les autres points forment l'**hyperplan à l'infini** $H_\infty = \{x_0 = 0\}$, qui est un espace projectif de dimension $n - 1$.
:::

:::exemple Dans le plan
La droite affine $y = 2x + 3$ s'écrit $x_2 = 2x_1 + 3x_0$ en coordonnées homogènes, avec $x = \frac{x_1}{x_0}$ et $y = \frac{x_2}{x_0}$. Pour $x_0 = 0$, on trouve $x_2 = 2x_1$ : elle contient un unique point à l'infini, $[0 : 1 : 2]$. C'est sa **direction** $(1 ; 2)$.
:::

:::question Où se coupent les droites $y = 2x + 3$ et $y = 2x - 1$ dans le plan projectif ?
Elles sont parallèles, de direction $(1 ; 2)$. Elles se coupent en $[0 : 1 : 2]$, sur la droite à l'infini.
:::`
      },
      {
        title: r`5. Incidence : Desargues et Pappus`,
        content: r`:::definition Sous-espace projectif
C'est un ensemble $\mathbb{P}(F)$, où $F$ est un sous-espace vectoriel de $E$. Sa dimension est $\dim F - 1$. Une **droite projective** correspond donc à $\dim F = 2$, un **hyperplan** à $\dim F = n$.
:::

:::theoreme Incidence
Si $\dim\mathbb{P}(F) + \dim\mathbb{P}(G) \ge n$, alors $\mathbb{P}(F)$ et $\mathbb{P}(G)$ ont au moins un point commun.

En particulier, dans un plan projectif, deux droites distinctes ont **exactement un** point commun. Et par deux points distincts passe une unique droite.
:::

:::demonstration
$\dim(F \cap G) \ge \dim F + \dim G - (n + 1)$. Par hypothèse, $\dim F + \dim G \ge n + 2$. Donc $\dim(F \cap G) \ge 1$ : $F \cap G$ contient une droite vectorielle, c'est-à-dire un point projectif.

Pour deux plans vectoriels distincts de $\mathbb{K}^3$, l'intersection est exactement de dimension $1$.
:::

:::exemple Calculer avec un produit vectoriel
La droite d'équation $u_0x_0 + u_1x_1 + u_2x_2 = 0$ est représentée par $(u_0, u_1, u_2)$. Le point commun à deux droites est orthogonal aux deux vecteurs. Pour $(1, -2, 1)$ et $(2, 1, -3)$, le produit vectoriel est $(5, 5, 5)$ : c'est le point $[1 : 1 : 1]$.
:::

:::theoreme Desargues
Soit $ABC$ et $A'B'C'$ deux triangles non aplatis d'un plan projectif, dont les sommets correspondants sont distincts et les côtés correspondants sont distincts. On pose
$$\begin{gathered} I = (AB) \cap (A'B'), \\ J = (BC) \cap (B'C'), \\ K = (CA) \cap (C'A'). \end{gathered}$$
Alors les droites $(AA')$, $(BB')$, $(CC')$ sont concourantes **si et seulement si** $I$, $J$, $K$ sont alignés.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 300" width="420" height="300" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Configuration de Desargues : deux triangles ABC et A'B'C' tels que les droites AA', BB' et CC' passent par un même point O. Les côtés correspondants se coupent en trois points I, J et K situés sur une même droite." xmlns="http://www.w3.org/2000/svg"><line x1="104" y1="63" x2="260.1" y2="146.4" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="104" y1="63" x2="212.3" y2="257.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="104" y1="63" x2="33.3" y2="265" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="205.4" y1="117.2" x2="302.7" y2="47.1" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="260.1" y1="146.4" x2="302.7" y2="47.1" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="154.5" y1="153.9" x2="308.2" y2="254.1" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="212.3" y1="257.9" x2="308.2" y2="254.1" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="205.4" y1="117.2" x2="304.7" y2="123.1" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="260.1" y1="146.4" x2="304.7" y2="123.1" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="302.2" y1="30.6" x2="308.7" y2="270.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><path d="M205.4 117.2 L154.5 153.9 L87.5 110.2 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M260.1 146.4 L212.3 257.9 L33.3 265 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.12" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="104" cy="63" r="4" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><circle cx="302.7" cy="47.1" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="308.2" cy="254.1" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="304.7" cy="123.1" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="96" y="68" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end" font-weight="700">O</text><text x="205.4" y="109.2" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">A</text><text x="147.5" y="168.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-weight="700">B</text><text x="79.5" y="122.2" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-weight="700">C</text><text x="267.1" y="160.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">A'</text><text x="221.3" y="260.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">B'</text><text x="25.3" y="279" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="end" font-weight="700">C'</text><text x="311.7" y="52.1" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">I</text><text x="317.2" y="259.1" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">J</text><text x="313.7" y="128.1" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">K</text></svg>

:::demonstration
**Sens direct.** Soit $O$ le point commun aux trois droites, supposé distinct des sommets. On note $o, a, a', \dots$ des vecteurs qui représentent les points.
1. $O$, $A$, $A'$ sont alignés et distincts. En changeant $a$ et $a'$ d'un facteur, on peut écrire $o = a - a'$. De même, $o = b - b'$ et $o = c - c'$.
2. Donc $a - b = a' - b'$. Ce vecteur est non nul car $A \neq B$. Il représente un point de $(AB)$ et de $(A'B')$ : c'est $I$.
3. De même, $b - c$ représente $J$ et $c - a$ représente $K$.
4. La somme $(a - b) + (b - c) + (c - a)$ est nulle : les trois vecteurs sont liés, donc $I$, $J$, $K$ sont alignés.

Si $O$ est un sommet, par exemple $O = A$, alors $B' \in (AB)$ et $C' \in (AC)$, donc $I = B'$ et $K = C'$. Ils sont alignés avec $J \in (B'C')$.

**Réciproque, par dualité.** La droite $u_0x_0 + u_1x_1 + u_2x_2 = 0$ peut être vue comme le point $[u_0 : u_1 : u_2]$ d'un autre plan projectif. Des droites concourantes y deviennent des points alignés, et inversement. Le sens direct, appliqué aux six côtés vus comme des points, est exactement la réciproque.
:::

Le devoir « Le théorème de Desargues » propose une autre preuve du sens direct, avec des homothéties et des translations.

:::theoreme Pappus
Soit $D$ et $D'$ deux droites distinctes d'un plan projectif. Soit $A, B, C$ trois points distincts de $D$ et $A', B', C'$ trois points distincts de $D'$, tous différents de $D \cap D'$. Alors les trois points
$$\begin{gathered} (AB') \cap (A'B), \quad (BC') \cap (B'C), \\ (CA') \cap (C'A) \end{gathered}$$
sont alignés.
:::

La preuve est l'objet du devoir « Le théorème de Pappus ».

:::question $A'B'C'$ est l'image de $ABC$ par une homothétie de centre $O$ et de rapport $2$. Où est la droite de Desargues, si $O$ n'est sur aucun côté prolongé ?
Les côtés correspondants sont parallèles et distincts. Ils se coupent donc sur la **droite à l'infini** : c'est elle, la droite qui contient $I$, $J$ et $K$.
:::`
      },
      {
        title: r`6. Homographies : les transformations projectives`,
        content: r`:::definition Homographie
Soit $u$ une bijection linéaire de $E$. L'**homographie** associée est l'application de $\mathbb{P}(E)$ dans lui-même qui envoie la droite engendrée par $x$ sur la droite engendrée par $u(x)$.

Deux bijections linéaires proportionnelles donnent la même homographie, et c'est le seul cas. Le groupe des homographies est donc le quotient
$$\text{PGL}(E) = \text{GL}(E) / \mathbb{K}^{\ast}\text{Id}.$$
Pour $\mathbb{P}^n(\mathbb{K})$, on le note $\text{PGL}_{n+1}(\mathbb{K})$.
:::

:::exemple Sur la droite projective
Les homographies de $\mathbb{P}^1(\mathbb{K}) = \mathbb{K} \cup \{\infty\}$ sont les
$$z \mapsto \frac{az + b}{cz + d}, \quad ad - bc \neq 0.$$
Si $c \neq 0$ : $-\frac{d}{c}$ a pour image $\infty$, et $\infty$ a pour image $\frac{a}{c}$. Si $c = 0$ : $\infty$ est fixe, et l'homographie est affine sur $\mathbb{K}$.
:::

Pour connaître une application linéaire, il suffit de connaître l'image d'une base. L'équivalent projectif demande **un point de plus**.

:::definition Repère projectif
Un repère projectif de $\mathbb{P}^n$ est une famille de $n + 2$ points telle que $n + 1$ quelconques d'entre eux proviennent d'une base de $E$.
• Sur $\mathbb{P}^1$ : trois points distincts.
• Dans $\mathbb{P}^2$ : quatre points dont trois ne sont jamais alignés.
:::

:::theoreme Théorème fondamental
Soit $(P_0, \dots, P_{n+1})$ et $(Q_0, \dots, Q_{n+1})$ deux repères projectifs de $\mathbb{P}^n(\mathbb{K})$. Il existe une **unique** homographie $h$ telle que $h(P_i) = Q_i$ pour tout $i$.
:::

:::demonstration
1. **Bien choisir les vecteurs.** Soit $p_0, \dots, p_{n+1}$ des vecteurs qui représentent les $P_i$. On écrit $p_{n+1} = \sum_{i \le n} \alpha_i p_i$. Tous les $\alpha_i$ sont non nuls, par définition d'un repère. En remplaçant $p_i$ par $\alpha_i p_i$, on se ramène à $p_{n+1} = p_0 + \dots + p_n$. On fait de même avec les $Q_i$.
2. **Existence.** L'application linéaire $u$ telle que $u(p_i) = q_i$ pour $i \le n$ est bijective. De plus, $u(p_{n+1}) = q_0 + \dots + q_n = q_{n+1}$. L'homographie associée convient.
3. **Unicité.** Soit $v$ une autre solution : $v(p_i) = \lambda_i q_i$ pour $i \le n + 1$. Alors $\sum_{i \le n} \lambda_i q_i = v(p_{n+1}) = \lambda_{n+1}\sum_{i \le n} q_i$. Donc tous les $\lambda_i$ sont égaux : $v$ est proportionnelle à $u$, et définit la même homographie.
:::

:::contre-exemple $n + 1$ points ne suffisent pas
Sur $\mathbb{P}^1$, toutes les homothéties $z \mapsto \alpha z$ avec $\alpha \neq 0$ fixent $0$ et $\infty$. Il faut un troisième point pour les distinguer.
:::

:::propriete Lien avec la géométrie affine
Les homographies de $\mathbb{P}^n$ qui conservent $H_\infty$ sont exactement les prolongements des bijections affines de $\mathbb{K}^n$.
:::

:::question Une homographie de $\mathbb{P}^1$ fixe trois points distincts. Que peut-on dire ?
C'est l'identité, par unicité dans le théorème fondamental.
:::`
      },
      {
        title: r`7. Le birapport : la quantité conservée`,
        content: r`Les homographies ne conservent ni les distances, ni les rapports de distances, ni les milieux. Que conservent-elles sur une droite ? Un **rapport de rapports**.

:::definition Birapport
Soit $A, B, C$ trois points distincts de $\mathbb{P}^1(\mathbb{K})$ et $D$ un point quelconque. Le birapport $[A, B, C, D]$ est l'image de $D$ par l'unique homographie qui envoie $A, B, C$ sur $\infty, 0, 1$.
:::

:::propriete Formule
Si les points ont pour paramètres $a, b, c, d \in \mathbb{K}$ :
$$[A, B, C, D] = \frac{(c - a)(d - b)}{(c - b)(d - a)}.$$
Si un point est $\infty$, on supprime les deux facteurs où il figure. Par exemple, $[A, B, C, \infty] = \dfrac{c - a}{c - b}$.
:::

En effet, $h(z) = \dfrac{(c - a)(z - b)}{(c - b)(z - a)}$ vérifie $h(a) = \infty$, $h(b) = 0$ et $h(c) = 1$.

:::exemple
Pour les paramètres $0, 1, 2, 3$ : $\dfrac{(2 - 0)(3 - 1)}{(2 - 1)(3 - 0)} = \dfrac{4}{3}$.
:::

:::attention Conventions
Le birapport se note aussi $[A, B ; C, D]$. Selon les livres, l'ordre des points peut changer, et donc la valeur : $[A, B, D, C]$ est l'inverse de $[A, B, C, D]$. Dans ce chapitre, c'est toujours la formule ci-dessus.
:::

:::theoreme Invariance
Soit $g$ une homographie de $\mathbb{P}^1(\mathbb{K})$. Alors
$$[g(A), g(B), g(C), g(D)] = [A, B, C, D].$$
:::

:::demonstration
1. Soit $h$ l'homographie qui envoie $A, B, C$ sur $\infty, 0, 1$. Par définition, $[A, B, C, D] = h(D)$.
2. L'homographie $k = h \circ g^{-1}$ envoie $g(A), g(B), g(C)$ sur $\infty, 0, 1$.
3. Par unicité, c'est elle qui définit le birapport des images : $[g(A), g(B), g(C), g(D)] = k(g(D))$.
4. Or $k(g(D)) = h(D) = [A, B, C, D]$.
:::

:::corollaire Projection centrale
Dans un plan projectif, projeter une droite sur une autre depuis un point conserve le birapport. En effet, une telle projection est une homographie entre les deux droites.
:::

:::definition Division harmonique
Si $[A, B, C, D] = -1$, on dit que $D$ est le **conjugué harmonique** de $C$ par rapport à $A$ et $B$.
:::

:::exemple Le milieu, vu en géométrie projective
$[A, B, C, \infty] = -1$ signifie $c - a = -(c - b)$, donc $c = \dfrac{a + b}{2}$. Le conjugué harmonique du point à l'infini est le **milieu** de $[AB]$.
:::

:::remarque Six valeurs
Si l'on change l'ordre des quatre points, le birapport $\lambda$ ne prend que six valeurs au plus : $\lambda$, $\frac{1}{\lambda}$, $1 - \lambda$, $\frac{1}{1 - \lambda}$, $\frac{\lambda - 1}{\lambda}$ et $\frac{\lambda}{\lambda - 1}$.
:::

:::question Existe-t-il une homographie qui envoie $0, 1, 2, 3$ sur $0, 1, 2, 4$ dans cet ordre ?
Non. Le birapport de $0, 1, 2, 3$ vaut $\frac{4}{3}$. Celui de $0, 1, 2, 4$ vaut $\frac{2 \times 3}{1 \times 4} = \frac{3}{2}$. Ils sont différents.
:::`
      },
      {
        title: r`8. Les coniques et la droite à l'infini`,
        content: r`:::definition Conique projective
Soit $q$ une forme quadratique non nulle sur $\mathbb{K}^3$. La conique associée est l'ensemble des points $[x]$ de $\mathbb{P}^2(\mathbb{K})$ tels que $q(x) = 0$. Elle est **propre** si $q$ est non dégénérée.
:::

:::theoreme Classification projective
• Sur $\mathbb{C}$, toutes les coniques propres sont équivalentes par homographie à $x_0^2 + x_1^2 + x_2^2 = 0$.
• Sur $\mathbb{R}$, une conique propre est vide, ou équivalente à $x_1^2 + x_2^2 - x_0^2 = 0$, c'est-à-dire à un cercle.
:::

:::demonstration
On réduit $q$ en somme de carrés par un changement de base, c'est-à-dire par une homographie. Sur $\mathbb{C}$, on peut rendre tous les coefficients égaux à $1$.

Sur $\mathbb{R}$, la loi d'inertie de Sylvester donne la signature. Quitte à changer $q$ en $-q$, ce qui ne change pas la conique, elle vaut $(3, 0)$ (conique vide) ou $(2, 1)$.
:::

:::idee
Ellipse, parabole et hyperbole sont donc **la même courbe projective**. Seule change la position de la droite que l'on choisit d'envoyer à l'infini.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 215" width="420" height="215" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Le même cercle est placé de trois façons par rapport à la droite à l'infini. Si elle ne le coupe pas, on voit une ellipse. Si elle lui est tangente, une parabole. Si elle le coupe en deux points, une hyperbole." xmlns="http://www.w3.org/2000/svg"><text x="210" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">en rouge : la droite envoyée à l'infini</text><circle cx="72" cy="100" r="44" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="14" y1="40" x2="130" y2="40" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><text x="72" y="178" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">ellipse</text><text x="72" y="197" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">aucun point</text><circle cx="210" cy="100" r="44" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="152" y1="56" x2="268" y2="56" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><text x="210" y="178" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">parabole</text><text x="210" y="197" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1 point double</text><circle cx="348" cy="100" r="44" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="290" y1="80" x2="406" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><text x="348" y="178" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">hyperbole</text><text x="348" y="197" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2 points</text><circle cx="210" cy="56" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="308.8" cy="80" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="387.2" cy="80" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/></svg>

:::theoreme Nature affine
Soit une conique propre et non vide de $\mathbb{P}^2(\mathbb{R})$. On la regarde dans la carte $x_0 = 1$ et on cherche ses points sur la droite à l'infini $x_0 = 0$.

| Points à l'infini | Nature |
|:---|:---|
| aucun point réel | ellipse |
| un point double (tangence) | parabole |
| deux points distincts | hyperbole ; ces points donnent les directions des asymptotes |
:::

:::exemple Trois courbes connues
• $x^2 + y^2 = 1$ devient $x_1^2 + x_2^2 = x_0^2$. Pour $x_0 = 0$ : $x_1^2 + x_2^2 = 0$, aucun point réel. C'est une ellipse (un cercle).
• $y = x^2$ devient $x_0x_2 = x_1^2$. Pour $x_0 = 0$ : $x_1^2 = 0$, un point double, $[0 : 0 : 1]$. C'est une parabole.
• $xy = 1$ devient $x_1x_2 = x_0^2$. Pour $x_0 = 0$ : $x_1x_2 = 0$, deux points. C'est une hyperbole.
:::

:::attention
« Milieu », « parallèle », « ellipse » ou « parabole » ne sont pas des notions projectives : elles dépendent du choix de la droite à l'infini.
:::

:::methode Simplifier un problème
Pour démontrer un énoncé projectif, on envoie souvent une droite bien choisie à l'infini par une homographie. Des droites concourantes en un point de cette droite deviennent **parallèles**, et l'énoncé devient un exercice de géométrie affine.
:::

:::question Quelle est la nature de $x^2 + xy + y^2 = 1$ ?
À l'infini : $x_1^2 + x_1x_2 + x_2^2 = 0$. Son discriminant, pour $x_2 = 1$, vaut $1 - 4 = -3 < 0$ : aucun point réel. La conique contient $(1 ; 0)$, elle est non vide et propre : c'est une ellipse.
:::`
      },
      {
        title: r`9. L'inversion : échanger droites et cercles`,
        content: r`On se place dans le plan euclidien, identifié à $\mathbb{C}$.

:::definition Inversion
L'inversion de centre $O$ et de puissance $k > 0$ associe à tout point $M \neq O$ le point $M'$ de la demi-droite $[OM)$ tel que $OM \times OM' = k$. Autrement dit,
$$\overrightarrow{OM'} = \frac{k}{OM^2}\,\overrightarrow{OM}, \qquad \text{ou } z' = \frac{k}{\overline{z}}.$$
:::

:::propriete
• L'inversion est une **involution** : l'image de $M'$ est $M$.
• Ses points fixes forment le cercle de centre $O$ et de rayon $\sqrt{k}$.
• Pour $M, N \neq O$ : $\quad M'N' = \dfrac{k \times MN}{OM \times ON}$.
• Elle conserve les angles géométriques, mais renverse leur orientation.
:::

La formule des distances vient du calcul $\left|\frac{k}{\overline{z}} - \frac{k}{\overline{w}}\right| = \frac{k\,|w - z|}{|z|\,|w|}$.

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Inversion de centre O et de puissance 12. La droite D, à la distance 3 de O, a pour image le cercle de diamètre O H prime, avec O H prime égal à 4. Le point M de D et son image M prime sont alignés avec O." xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="89" x2="410" y2="89" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="150" cy="131" r="84" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><line x1="150" y1="215" x2="318" y2="89" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="150" y1="215" x2="150" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="150" y1="47" x2="230.6" y2="154.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="150" cy="215" r="4" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><circle cx="150" cy="89" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="150" cy="47" r="4.5" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="1.5"/><circle cx="318" cy="89" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="230.6" cy="154.5" r="4.5" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="1.5"/><text x="146" y="235" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">O</text><text x="141" y="107" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-weight="700">H</text><text x="146" y="38" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">H'</text><text x="318" y="79" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">M</text><text x="240.6" y="164.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">M'</text><text x="398" y="80" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" font-weight="700">D</text><text x="248" y="210" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">image de D</text></svg>

:::theoreme Images des droites et des cercles
(On retire $O$ des figures quand il y appartient.)

| Figure | Image |
|:---|:---|
| droite passant par $O$ | elle-même |
| droite $D$ ne passant pas par $O$ | cercle de diamètre $[OH']$, où $H'$ est l'image du projeté orthogonal $H$ de $O$ sur $D$ |
| cercle passant par $O$ | droite ne passant pas par $O$, perpendiculaire au diamètre issu de $O$ |
| cercle ne passant pas par $O$ | cercle ne passant pas par $O$ |
:::

:::demonstration
1. **Droite ne passant pas par $O$.** Soit $M \in D$, $M \neq H$. De $OM \times OM' = OH \times OH'$, on tire $\frac{OM'}{OH} = \frac{OH'}{OM}$. Les triangles $OM'H'$ et $OHM$ ont le même angle en $O$ : ils sont semblables.
2. L'angle en $H$ du triangle $OHM$ est droit. Donc l'angle en $M'$ du triangle $OM'H'$ l'est aussi : $M'$ est sur le cercle de diamètre $[OH']$. Réciproquement, tout point de ce cercle, sauf $O$, est obtenu.
3. **Cercle passant par $O$.** L'inversion est une involution : on lit le cas précédent à l'envers.
4. **Cercle ne passant pas par $O$.** Soit $p \neq 0$ la puissance de $O$ par rapport au cercle, et $N$ le second point commun à $(OM)$ et au cercle. Alors $\overrightarrow{ON} = \frac{p}{OM^2}\overrightarrow{OM}$, donc $\overrightarrow{OM'} = \frac{k}{p}\overrightarrow{ON}$.
5. L'image du cercle est donc son image par l'homothétie de centre $O$ et de rapport $\frac{k}{p}$ : c'est un cercle.
:::

:::exemple
Sur la figure, $k = 12$ et la droite $D$ est à la distance $3$ de $O$. Donc $OH' = \frac{12}{3} = 4$. L'image de $D$ est le cercle de diamètre $[OH']$, de rayon $2$.
:::

:::propriete Lien avec les homographies de $\mathbb{P}^1(\mathbb{C})$
• On ajoute un point $\infty$, échangé avec $O$. L'inversion devient une bijection de $\mathbb{C} \cup \{\infty\} = \mathbb{P}^1(\mathbb{C})$.
• Une droite est alors un « cercle passant par $\infty$ ». Les inversions conservent la famille des **cercles-droites**.
• Comme $z' = \frac{k}{\overline{z}}$, une inversion est la composée de la conjugaison et d'une homographie. Le birapport des images est donc le **conjugué** du birapport de départ.
:::

:::remarque Groupe circulaire
Les inversions et les réflexions engendrent le **groupe circulaire**. Il est formé des homographies de $\mathbb{P}^1(\mathbb{C})$ et de leurs composées avec la conjugaison.
:::

:::question Un cercle de centre $O$ et de rayon $2$ est transformé par l'inversion de centre $O$ et de puissance $12$. Quelle est son image ?
Tout point tel que $OM = 2$ a une image telle que $OM' = \frac{12}{2} = 6$. L'image est le cercle de centre $O$ et de rayon $6$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer la nature d\'une application affine du plan',
        example: r`Le plan est rapporté à un repère orthonormé direct. Soit $f(x ; y) = (-y + 3 ; x + 1)$. Déterminer la nature de $f$.`,
        steps: [
          r`**Lire la partie linéaire.** $f(X) = AX + B$ avec $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$. $A$ est la matrice de la rotation vectorielle d'angle $\dfrac{\pi}{2}$.`,
          r`**Tester la valeur propre $1$.** $\det(A - I_2) = \begin{vmatrix} -1 & -1 \\ 1 & -1 \end{vmatrix} = 2 \neq 0$ : $f$ a un unique point fixe.`,
          r`**Chercher ce point fixe.** $x = -y + 3$ et $y = x + 1$, d'où $2x = 2$. On trouve $(x ; y) = (1 ; 2)$.`,
          r`**Conclusion.** $f$ est la rotation de centre $\Omega(1 ; 2)$ et d'angle $\dfrac{\pi}{2}$. Contrôle : $f(1 ; 2) = (-2 + 3 ; 1 + 1) = (1 ; 2)$.`
        ]
      },
      {
        title: r`Méthode : Trouver une homographie de $\mathbb{P}^1$ par trois points`,
        example: r`Trouver l'homographie $h$ telle que $h(0) = 1$, $h(1) = 2$ et $h(2) = 5$.`,
        steps: [
          r`**Écrire la forme générale.** $h(z) = \dfrac{az + b}{cz + d}$. Comme $h(0) = \dfrac{b}{d}$ est fini, $d \neq 0$ : on peut choisir $d = 1$.`,
          r`**Traduire les conditions.** $h(0) = 1$ donne $b = 1$. $h(1) = 2$ donne $a + 1 = 2(c + 1)$. $h(2) = 5$ donne $2a + 1 = 5(2c + 1)$.`,
          r`**Résoudre.** $a = 2c + 1$, puis $4c + 3 = 10c + 5$, donc $c = -\dfrac{1}{3}$ et $a = \dfrac{1}{3}$.`,
          r`**Simplifier.** On multiplie par $3$ : $h(z) = \dfrac{z + 3}{3 - z}$. Elle est inversible : $ad - bc = 1 \times 3 - 3 \times (-1) = 6 \neq 0$.`,
          r`**Contrôle.** $h(0) = 1$, $h(1) = \dfrac{4}{2} = 2$, $h(2) = \dfrac{5}{1} = 5$. De plus, $h(3) = \infty$ et $h(\infty) = -1$.`
        ]
      },
      {
        title: 'Méthode : Calculer un conjugué harmonique et vérifier l\'invariance',
        example: r`$A, B, C$ ont pour paramètres $0, 1, 3$. Trouver $D$ tel que $[A, B, C, D] = -1$, puis contrôler avec l'homographie $g(z) = \dfrac{1}{z + 1}$.`,
        steps: [
          r`**Écrire l'équation.** $[A, B, C, D] = \dfrac{(3 - 0)(d - 1)}{(3 - 1)(d - 0)} = \dfrac{3(d - 1)}{2d}$.`,
          r`**Résoudre.** $\dfrac{3(d - 1)}{2d} = -1$ équivaut à $3d - 3 = -2d$, donc $d = \dfrac{3}{5}$.`,
          r`**Calculer les images par $g$.** $g(0) = 1$, $g(1) = \dfrac{1}{2}$, $g(3) = \dfrac{1}{4}$ et $g\left(\dfrac{3}{5}\right) = \dfrac{5}{8}$.`,
          r`**Contrôle.** Le birapport des images vaut $\dfrac{\left(\frac{1}{4} - 1\right)\left(\frac{5}{8} - \frac{1}{2}\right)}{\left(\frac{1}{4} - \frac{1}{2}\right)\left(\frac{5}{8} - 1\right)} = \dfrac{-\frac{3}{32}}{\frac{3}{32}} = -1$ : il est bien conservé.`
        ]
      },
      {
        title: 'Méthode : Déterminer la nature affine d\'une conique',
        example: r`Soit la conique d'équation homogène $x_1^2 - 2x_1x_2 - x_0x_2 = 0$. Déterminer sa nature dans la carte $x_0 = 1$.`,
        steps: [
          r`**Vérifier qu'elle est propre.** La matrice de $q$ est $\begin{pmatrix} 0 & 0 & -\frac{1}{2} \\ 0 & 1 & -1 \\ -\frac{1}{2} & -1 & 0 \end{pmatrix}$, de déterminant $-\dfrac{1}{4} \neq 0$.`,
          r`**Chercher les points à l'infini.** Pour $x_0 = 0$ : $x_1^2 - 2x_1x_2 = x_1(x_1 - 2x_2) = 0$.`,
          r`**Les compter.** On trouve deux points réels distincts : $[0 : 0 : 1]$ et $[0 : 2 : 1]$.`,
          r`**Conclusion.** Avec $x = x_1$ et $y = x_2$, la courbe $x^2 - 2xy - y = 0$ est une **hyperbole**. Ses asymptotes ont pour directions $(0 ; 1)$ et $(2 ; 1)$.`
        ]
      },
      {
        title: 'Méthode : Déterminer l\'image d\'une droite ou d\'un cercle par une inversion',
        example: r`Dans un repère orthonormé d'origine $O$, on considère l'inversion de centre $O$ et de puissance $16$. Déterminer les images de la droite $y = 4$ et du cercle $\mathcal{C}$ de centre $(3 ; 0)$ et de rayon $1$.`,
        steps: [
          r`**Regarder si $O$ appartient à la figure.** $O$ n'est ni sur la droite, ni sur le cercle $\mathcal{C}$. Les deux images sont donc des cercles. Le premier passe par $O$ (privé de $O$), le second non.`,
          r`**Droite : projeter $O$.** $H(0 ; 4)$ et $OH = 4$, donc $OH' = \dfrac{16}{4} = 4$ et $H' = H$. L'image est le cercle de diamètre $[OH]$, de centre $(0 ; 2)$ et de rayon $2$.`,
          r`**Cercle : utiliser le diamètre porté par une droite passant par $O$.** L'axe des abscisses coupe $\mathcal{C}$ en $(2 ; 0)$ et $(4 ; 0)$. Leurs images sont $(8 ; 0)$ et $(4 ; 0)$.`,
          r`**Conclure pour le cercle.** Cet axe est un axe de symétrie de $\mathcal{C}$, de $O$ et donc de l'image. L'image est le cercle de diamètre d'extrémités $(4 ; 0)$ et $(8 ; 0)$ : centre $(6 ; 0)$, rayon $2$.`,
          r`**Contrôle.** La puissance de $O$ par rapport à $\mathcal{C}$ est $3^2 - 1^2 = 8$. Le rapport d'homothétie est $\dfrac{16}{8} = 2$ : centre $(6 ; 0)$ et rayon $2$. Attention, le centre de l'image n'est pas l'image du centre, qui est $\left(\frac{16}{3} ; 0\right)$.`
        ]
      }
    ],
    traps: [
      r`Le triplet $(0, 0, 0)$ ne définit aucun point projectif : $[0 : 0 : 0]$ n'existe pas.`,
      r`Deux droites distinctes du plan projectif ne sont jamais disjointes. Deux parallèles se coupent sur la droite à l'infini.`,
      r`Une homographie de $\mathbb{P}^n$ est déterminée par $n + 2$ points en position générale, pas par $n + 1$. Sur $\mathbb{P}^1$, il en faut trois.`,
      r`Le birapport dépend de l'ordre des points et de la convention choisie : $[A, B, C, D]$ et $[A, B, D, C]$ sont inverses.`,
      r`Milieu, parallélisme, ellipse et parabole ne sont pas des notions projectives.`,
      r`Si $k_1k_2 = 1$, la composée de deux homothéties est une translation, et non une homothétie.`,
      r`Les coordonnées barycentriques normalisées ont pour somme $1$. Sans normalisation, elles sont définies à un facteur non nul près.`,
      r`L'inversion n'est pas définie en son centre et n'est pas affine. Le centre d'un cercle n'a pas pour image le centre du cercle image.`,
      r`Dans le théorème de Desargues, les côtés correspondants doivent être distincts. Sinon, leur point commun n'est pas défini.`
    ],
    recap: [
      r`Barycentre : $\overrightarrow{OG} = \frac{1}{s}\sum \lambda_i\overrightarrow{OA_i}$, si $s = \sum \lambda_i \neq 0$.`,
      r`Application affine $X \mapsto AX + B$ : un unique point fixe si et seulement si $1$ n'est pas valeur propre de $A$.`,
      r`Ménélaüs : alignement si et seulement si $\alpha\beta\gamma = 1$. Ceva : concours ou parallélisme si et seulement si $\alpha\beta\gamma = -1$.`,
      r`$\mathbb{P}^n(\mathbb{K})$ est formé de $\mathbb{K}^n$ et d'un hyperplan à l'infini. Dans $\mathbb{P}^2$, deux droites distinctes ont exactement un point commun.`,
      r`Une homographie est déterminée par l'image d'un repère projectif, de $n + 2$ points.`,
      r`$[A, B, C, D] = \frac{(c - a)(d - b)}{(c - b)(d - a)}$ est invariant par homographie. Il vaut $-1$ pour une division harmonique.`,
      r`Points à l'infini d'une conique : aucun pour une ellipse, un double pour une parabole, deux pour une hyperbole.`,
      r`Inversion : $OM \times OM' = k$. Une droite ne passant pas par $O$ a pour image un cercle passant par $O$, privé de $O$.`
    ],
    flashcards: [
      { q: r`Combien de points forment un repère projectif de $\mathbb{P}^n$ ?`, a: r`$n + 2$ points, dont $n + 1$ quelconques proviennent toujours d'une base.` },
      { q: r`Définir le birapport de quatre points d'une droite projective.`, a: r`$[A, B, C, D] = h(D)$, où $h$ est l'unique homographie qui envoie $A, B, C$ sur $\infty, 0, 1$. En paramètres : $\frac{(c - a)(d - b)}{(c - b)(d - a)}$.` },
      { q: r`Pourquoi le birapport est-il invariant par homographie ?`, a: r`Si $h$ définit $[A, B, C, \cdot]$, alors $h \circ g^{-1}$ envoie $g(A), g(B), g(C)$ sur $\infty, 0, 1$. Par unicité, il définit le birapport des images, et $h \circ g^{-1}(g(D)) = h(D)$.` },
      { q: r`Quel est le groupe des homographies de $\mathbb{P}^n(\mathbb{K})$ ?`, a: r`$\text{PGL}_{n+1}(\mathbb{K}) = \text{GL}_{n+1}(\mathbb{K}) / \mathbb{K}^{\ast}I_{n+1}$.` },
      { q: r`Comment distinguer ellipse, parabole et hyperbole avec la droite à l'infini ?`, a: r`L'ellipse ne la rencontre pas, la parabole lui est tangente (un point double), l'hyperbole la coupe en deux points réels distincts.` },
      { q: r`Énoncer le théorème de Desargues.`, a: r`Soit deux triangles non aplatis $ABC$ et $A'B'C'$, à sommets et côtés correspondants distincts. $(AA')$, $(BB')$, $(CC')$ sont concourantes si et seulement si les points communs aux côtés correspondants sont alignés.` },
      { q: r`Énoncer le théorème de Pappus.`, a: r`$A, B, C$ distincts sur $D$, $A', B', C'$ distincts sur $D' \neq D$, tous différents de $D \cap D'$. Alors $(AB') \cap (A'B)$, $(BC') \cap (B'C)$, $(CA') \cap (C'A)$ sont alignés.` },
      { q: r`Comment reconnaître les homothéties et les translations parmi les applications affines ?`, a: r`Leur partie linéaire est $k\,\text{Id}$ avec $k \neq 0$ : translation si $k = 1$, homothétie de rapport $k$ sinon.` },
      { q: r`À quelle condition une application affine a-t-elle un unique point fixe ?`, a: r`Si et seulement si $1$ n'est pas valeur propre de sa partie linéaire.` },
      { q: r`Quelle est l'image, par une inversion de centre $O$, d'une droite ne passant pas par $O$ ?`, a: r`Le cercle de diamètre $[OH']$ privé de $O$, où $H'$ est l'image du projeté orthogonal de $O$ sur la droite.` }
    ]
  };
})();
