/**
 * Cours L3-HOL : fonctions holomorphes, formule de Cauchy, résidus. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-HOL'] = {
    title: r`L3-HOL : Fonctions holomorphes : formule de Cauchy et théorème des résidus`,
    domain: 'Analyse Complexe',
    intro: r`Une fonction de variable réelle peut être dérivable une fois, et pas deux. En variable complexe, c'est impossible : **une fonction dérivable une fois sur un ouvert l'est une infinité de fois**, et elle est même somme d'une série entière autour de chaque point.

**La question du chapitre :** pourquoi la dérivabilité complexe est-elle si forte ? La réponse tient en une formule, celle de Cauchy : les valeurs de la fonction sur un cercle déterminent toutes ses valeurs à l'intérieur.

**Ce qu'on y gagne :** des intégrales réelles difficiles se calculent en quelques lignes, en lisant un seul coefficient par singularité, le **résidu**.`,
    prerequis: [
      { id: 'L3-SER', pour: 'séries entières et première définition des fonctions holomorphes' },
      { id: 'L2-CAL', pour: 'différentielle et dérivées partielles' },
      { id: 'L2-ING', pour: 'convergence d\'une intégrale généralisée' },
      { id: 'L1-CMP', pour: 'module, argument, exponentielle complexe et éléments simples' },
      { id: 'L3-MET', pour: 'ouverts, compacts et connexité' }
    ],
    objectives: [
      r`Reconnaître une fonction holomorphe avec les conditions de Cauchy-Riemann.`,
      r`Utiliser l'exponentielle, la détermination principale du logarithme et la racine carrée sans se tromper de domaine.`,
      r`Calculer et majorer une intégrale le long d'un chemin, et lire un indice sur une figure.`,
      r`Énoncer le théorème et la formule de Cauchy, avec leurs hypothèses.`,
      r`Démontrer l'analyticité, le théorème de Liouville et le théorème de d'Alembert-Gauss.`,
      r`Utiliser le principe des zéros isolés, le prolongement analytique et le principe du maximum.`,
      r`Classer une singularité et calculer un résidu.`,
      r`Calculer une intégrale réelle en choisissant le bon contour.`
    ],
    keyPoints: [
      {
        title: r`1. Dériver une fonction d'une variable complexe`,
        content: r`Dans tout le chapitre, $\Omega$ est un **ouvert** non vide de $\mathbb{C}$ et $f : \Omega \to \mathbb{C}$ est une fonction. On note $D(a, r)$ le disque ouvert de centre $a$ et de rayon $r$, et $\overline{D}(a, r)$ le disque fermé.

:::idee
La définition est la même que sur $\mathbb{R}$. Mais sur $\mathbb{R}$, on s'approche d'un point par deux côtés seulement. Dans $\mathbb{C}$, on peut s'en approcher **par toutes les directions**, et la limite doit toujours être la même.
:::

:::definition Fonction holomorphe
$f$ est **dérivable** (au sens complexe) en $z_0 \in \Omega$ si le quotient
$$\frac{f(z_0 + h) - f(z_0)}{h}$$
a une limite dans $\mathbb{C}$ quand $h \to 0$, avec $h \in \mathbb{C}^*$. Cette limite se note $f'(z_0)$.

• $f$ est **holomorphe** sur $\Omega$ si elle est dérivable en **tout** point de $\Omega$.
• Une fonction holomorphe sur $\mathbb{C}$ tout entier est dite **entière**.
:::

:::exemple Le carré
Pour $f(z) = z^2$ : $\dfrac{(z_0 + h)^2 - z_0^2}{h} = 2z_0 + h$, qui tend vers $2z_0$. Donc $f$ est entière et $f'(z) = 2z$.
:::

:::contre-exemple La conjugaison n'est dérivable en aucun point
Pour $f(z) = \overline{z}$, le quotient vaut $\dfrac{\overline{z_0 + h} - \overline{z_0}}{h} = \dfrac{\overline{h}}{h}$.

• Si $h$ est réel, il vaut $1$.
• Si $h = it$ avec $t$ réel, il vaut $\dfrac{-it}{it} = -1$.

Deux directions donnent deux limites différentes : il n'y a pas de limite. La fonction est pourtant très simple : c'est une symétrie.
:::

:::propriete Mêmes règles de calcul que sur $\mathbb{R}$
• Une fonction dérivable en un point y est continue.
• Somme, produit et composée de fonctions holomorphes sont holomorphes, avec les formules habituelles de dérivation. Un quotient l'est aussi, partout où son dénominateur ne s'annule pas.
• Donc un polynôme en $z$ est une fonction entière, et une fraction rationnelle est holomorphe en dehors des racines de son dénominateur.
• La somme d'une série entière est holomorphe sur son disque ouvert de convergence, et se dérive terme à terme (chapitre L3-SER).
:::

:::contre-exemple Dérivable en un point, mais holomorphe nulle part
Soit $f(z) = |z|^2 = z\overline{z}$.

• En $0$ : $\dfrac{|h|^2}{h} = \overline{h} \to 0$. Donc $f$ est dérivable en $0$, et $f'(0) = 0$.
• En $z_0 \neq 0$ : le quotient vaut $\overline{z_0} + \overline{h} + z_0\dfrac{\overline{h}}{h}$, qui n'a pas de limite.

$f$ n'est dérivable qu'en un point. Aucun ouvert non vide ne convient : $f$ n'est holomorphe sur aucun ouvert.
:::

:::question La fonction $z \mapsto \operatorname{Re}(z)$ est-elle dérivable en $0$ ?
Non. Le quotient est $\frac{\operatorname{Re}(h)}{h}$. Il vaut $1$ si $h$ est réel, et $0$ si $h$ est imaginaire pur. Il n'a pas de limite.
:::`
      },
      {
        title: r`2. Les conditions de Cauchy-Riemann : un test avec les dérivées partielles`,
        content: r`On écrit $z = x + iy$ et $f(x + iy) = P(x, y) + iQ(x, y)$, où $P$ et $Q$ sont à valeurs réelles. On cherche une condition sur $P$ et $Q$.

:::theoreme Conditions de Cauchy-Riemann
$f = P + iQ$ est dérivable au sens complexe en $z_0$ si et seulement si $P$ et $Q$ sont **différentiables** en ce point et vérifient
$$\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y} \qquad \text{et} \qquad \frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}.$$
Dans ce cas, $f'(z_0) = \dfrac{\partial P}{\partial x}(z_0) + i\,\dfrac{\partial Q}{\partial x}(z_0)$.
:::

:::demonstration
1. $f$ est dérivable en $z_0$, de dérivée $c$, si et seulement si $f(z_0 + h) = f(z_0) + ch + o(h)$.
2. Cela signifie que $f$ est différentiable en $z_0$, et que sa différentielle est l'application $h \mapsto ch$.
3. La différentielle d'une fonction différentiable est l'application $\mathbb{R}$-linéaire $L(h) = u\,s + v\,t$ pour $h = s + it$, avec $u = \frac{\partial f}{\partial x}(z_0)$ et $v = \frac{\partial f}{\partial y}(z_0)$.
4. Elle est de la forme $h \mapsto ch$ si et seulement si $us + vt = c(s + it)$ pour tous $s, t$ réels, c'est-à-dire $u = c$ et $v = ic$. La condition est donc $v = iu$.
5. Or $u = \frac{\partial P}{\partial x} + i\frac{\partial Q}{\partial x}$ et $v = \frac{\partial P}{\partial y} + i\frac{\partial Q}{\partial y}$. L'égalité $v = iu$ s'écrit $\frac{\partial P}{\partial y} + i\frac{\partial Q}{\partial y} = -\frac{\partial Q}{\partial x} + i\frac{\partial P}{\partial x}$.
6. On identifie les parties réelles et imaginaires : ce sont les deux conditions annoncées. De plus, $f'(z_0) = c = u$.
:::

En pratique, on vérifie que $P$ et $Q$ sont de classe $\mathcal{C}^1$, ce qui assure la différentiabilité, puis les deux égalités.

:::exemple
Pour $f(z) = z^3$, on développe $(x + iy)^3$ : $P = x^3 - 3xy^2$ et $Q = 3x^2y - y^3$.

• $\dfrac{\partial P}{\partial x} = 3x^2 - 3y^2 = \dfrac{\partial Q}{\partial y}$.
• $\dfrac{\partial P}{\partial y} = -6xy = -\dfrac{\partial Q}{\partial x}$.

Et $f'(z) = 3x^2 - 3y^2 + 6ixy = 3z^2$, comme prévu.
:::

:::contre-exemple
Pour $f(x + iy) = x^2 + iy^2$, la première condition s'écrit $2x = 2y$. Elle n'est vraie que sur la droite $y = x$, qui ne contient aucun disque. Donc $f$ n'est holomorphe sur aucun ouvert.
:::

**Ce que cela veut dire géométriquement.** Près de $z_0$, $f$ agit presque comme $h \mapsto f'(z_0)h$. Si $f'(z_0) \neq 0$, c'est une **similitude directe** : une rotation suivie d'un agrandissement ou d'une réduction.

<svg class="geo-svg-figure" viewBox="0 0 420 230" width="420" height="230" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, un quadrillage du carré de côté 1,5 : droites verticales en bleu, droites horizontales en rouge. À droite, son image par z au carré : les droites deviennent des arcs de paraboles bleus et rouges, qui se coupent encore à angle droit, sauf en 0. Le point 1 + i est envoyé sur 2i." xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="206" x2="176" y2="206" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="24" y1="218" x2="24" y2="52" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="200" y1="206" x2="410" y2="206" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="302" y1="218" x2="302" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="24" y1="206" x2="24" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="24" y1="206" x2="162" y2="206" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><path d="M302 206 L301.9 206 L301.6 206 L301.1 206 L300.4 206 L299.4 206 L298.3 206 L297 206 L295.4 206 L293.7 206 L291.8 206 L289.6 206 L287.2 206 L284.7 206 L281.9 206 L278.9 206 L275.8 206 L272.4 206 L268.8 206 L265 206 L261 206 L256.8 206 L252.4 206 L247.8 206 L243 206 L237.9 206 L232.7 206 L227.3 206 L221.6 206 L215.8 206 L209.8 206" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M302 206 L302.1 206 L302.4 206 L302.9 206 L303.6 206 L304.6 206 L305.7 206 L307 206 L308.6 206 L310.3 206 L312.3 206 L314.4 206 L316.8 206 L319.3 206 L322.1 206 L325.1 206 L328.2 206 L331.6 206 L335.2 206 L339 206 L343 206 L347.2 206 L351.6 206 L356.2 206 L361 206 L366.1 206 L371.3 206 L376.7 206 L382.4 206 L388.2 206 L394.3 206" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><line x1="47" y1="206" x2="47" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1"/><line x1="24" y1="183" x2="162" y2="183" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1"/><path d="M304.6 206 L304.5 205 L304.2 204 L303.6 202.9 L302.9 201.9 L302 200.9 L300.9 199.9 L299.5 198.8 L298 197.8 L296.3 196.8 L294.3 195.8 L292.2 194.7 L289.8 193.7 L287.2 192.7 L284.5 191.7 L281.5 190.6 L278.3 189.6 L274.9 188.6 L271.4 187.6 L267.6 186.5 L263.6 185.5 L259.4 184.5 L255 183.5 L250.3 182.4 L245.5 181.4 L240.5 180.4 L235.3 179.4 L229.8 178.3 L224.2 177.3 L218.4 176.3 L212.3 175.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M299.4 206 L299.5 205 L299.8 204 L300.4 202.9 L301.1 201.9 L302 200.9 L303.1 199.9 L304.5 198.8 L306 197.8 L307.7 196.8 L309.7 195.8 L311.8 194.7 L314.2 193.7 L316.8 192.7 L319.5 191.7 L322.5 190.6 L325.7 189.6 L329.1 188.6 L332.6 187.6 L336.4 186.5 L340.4 185.5 L344.6 184.5 L349 183.5 L353.7 182.4 L358.5 181.4 L363.5 180.4 L368.7 179.4 L374.2 178.3 L379.8 177.3 L385.6 176.3 L391.7 175.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1" stroke-linejoin="round"/><line x1="70" y1="206" x2="70" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="24" y1="160" x2="162" y2="160" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><path d="M312.3 206 L312.1 204 L311.8 201.9 L311.3 199.9 L310.6 197.8 L309.7 195.8 L308.6 193.7 L307.2 191.7 L305.7 189.6 L303.9 187.6 L302 185.5 L299.8 183.5 L297.5 181.4 L294.9 179.4 L292.2 177.3 L289.2 175.3 L286 173.2 L282.6 171.2 L279 169.1 L275.2 167.1 L271.3 165 L267 163 L262.6 160.9 L258 158.9 L253.2 156.8 L248.2 154.8 L243 152.7 L237.5 150.7 L231.9 148.6 L226 146.6 L220 144.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M291.8 206 L291.9 204 L292.2 201.9 L292.7 199.9 L293.4 197.8 L294.3 195.8 L295.4 193.7 L296.8 191.7 L298.3 189.6 L300.1 187.6 L302 185.5 L304.2 183.5 L306.5 181.4 L309.1 179.4 L311.8 177.3 L314.8 175.3 L318 173.2 L321.4 171.2 L325 169.1 L328.8 167.1 L332.8 165 L337 163 L341.4 160.9 L346 158.9 L350.8 156.8 L355.8 154.8 L361 152.7 L366.5 150.7 L372.1 148.6 L378 146.6 L384 144.5" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><line x1="93" y1="206" x2="93" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1"/><line x1="24" y1="137" x2="162" y2="137" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1"/><path d="M325.1 206 L325 202.9 L324.7 199.9 L324.1 196.8 L323.4 193.7 L322.5 190.6 L321.4 187.6 L320 184.5 L318.5 181.4 L316.8 178.3 L314.8 175.3 L312.7 172.2 L310.3 169.1 L307.7 166 L305 163 L302 159.9 L298.8 156.8 L295.4 153.7 L291.9 150.7 L288.1 147.6 L284.1 144.5 L279.9 141.4 L275.5 138.4 L270.8 135.3 L266 132.2 L261 129.1 L255.8 126.1 L250.3 123 L244.7 119.9 L238.9 116.8 L232.8 113.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M278.9 206 L279 202.9 L279.3 199.9 L279.9 196.8 L280.6 193.7 L281.5 190.6 L282.6 187.6 L284 184.5 L285.5 181.4 L287.2 178.3 L289.2 175.3 L291.3 172.2 L293.7 169.1 L296.3 166 L299 163 L302 159.9 L305.2 156.8 L308.6 153.7 L312.1 150.7 L315.9 147.6 L319.9 144.5 L324.1 141.4 L328.5 138.4 L333.2 135.3 L338 132.2 L343 129.1 L348.2 126.1 L353.7 123 L359.3 119.9 L365.1 116.8 L371.2 113.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1" stroke-linejoin="round"/><line x1="116" y1="206" x2="116" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="24" y1="114" x2="162" y2="114" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><path d="M343 206 L342.9 201.9 L342.6 197.8 L342.1 193.7 L341.4 189.6 L340.4 185.5 L339.3 181.4 L338 177.3 L336.4 173.2 L334.7 169.1 L332.8 165 L330.6 160.9 L328.2 156.8 L325.7 152.7 L322.9 148.6 L319.9 144.5 L316.8 140.4 L313.4 136.3 L309.8 132.2 L306 128.1 L302 124 L297.8 119.9 L293.4 115.8 L288.8 111.7 L284 107.6 L278.9 103.5 L273.7 99.4 L268.3 95.3 L262.6 91.2 L256.8 87.1 L250.8 83" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M261 206 L261.1 201.9 L261.4 197.8 L261.9 193.7 L262.6 189.6 L263.6 185.5 L264.7 181.4 L266 177.3 L267.6 173.2 L269.3 169.1 L271.3 165 L273.4 160.9 L275.8 156.8 L278.3 152.7 L281.1 148.6 L284.1 144.5 L287.2 140.4 L290.6 136.3 L294.2 132.2 L298 128.1 L302 124 L306.2 119.9 L310.6 115.8 L315.2 111.7 L320 107.6 L325.1 103.5 L330.3 99.4 L335.7 95.3 L341.4 91.2 L347.2 87.1 L353.3 83" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><line x1="139" y1="206" x2="139" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1"/><line x1="24" y1="91" x2="162" y2="91" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1"/><path d="M366.1 206 L366 200.9 L365.7 195.8 L365.1 190.6 L364.4 185.5 L363.5 180.4 L362.4 175.3 L361 170.1 L359.5 165 L357.8 159.9 L355.8 154.8 L353.7 149.6 L351.3 144.5 L348.7 139.4 L346 134.3 L343 129.1 L339.8 124 L336.4 118.9 L332.9 113.8 L329.1 108.6 L325.1 103.5 L320.9 98.4 L316.5 93.3 L311.8 88.1 L307 83 L302 77.9 L296.8 72.8 L291.3 67.6 L285.7 62.5 L279.9 57.4 L273.8 52.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M237.9 206 L238 200.9 L238.3 195.8 L238.9 190.6 L239.6 185.5 L240.5 180.4 L241.6 175.3 L243 170.1 L244.5 165 L246.2 159.9 L248.2 154.8 L250.3 149.6 L252.7 144.5 L255.3 139.4 L258 134.3 L261 129.1 L264.2 124 L267.6 118.9 L271.1 113.8 L274.9 108.6 L278.9 103.5 L283.1 98.4 L287.5 93.3 L292.2 88.1 L297 83 L302 77.9 L307.2 72.8 L312.7 67.6 L318.3 62.5 L324.1 57.4 L330.2 52.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1" stroke-linejoin="round"/><line x1="162" y1="206" x2="162" y2="68" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><line x1="24" y1="68" x2="162" y2="68" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><path d="M394.3 206 L394.1 199.9 L393.8 193.7 L393.3 187.6 L392.6 181.4 L391.7 175.3 L390.6 169.1 L389.2 163 L387.7 156.8 L385.9 150.7 L384 144.5 L381.8 138.4 L379.5 132.2 L376.9 126.1 L374.2 119.9 L371.2 113.8 L368 107.6 L364.6 101.5 L361 95.3 L357.2 89.2 L353.3 83 L349 76.9 L344.6 70.7 L340 64.6 L335.2 58.4 L330.2 52.3 L325 46.1 L319.5 39.9 L313.9 33.8 L308 27.7 L302 21.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M209.8 206 L209.9 199.9 L210.2 193.7 L210.7 187.6 L211.4 181.4 L212.3 175.3 L213.4 169.1 L214.8 163 L216.3 156.8 L218.1 150.7 L220 144.5 L222.2 138.4 L224.5 132.2 L227.1 126.1 L229.8 119.9 L232.8 113.8 L236 107.6 L239.4 101.5 L243 95.3 L246.8 89.2 L250.8 83 L255 76.9 L259.4 70.7 L264 64.6 L268.8 58.4 L273.8 52.3 L279 46.1 L284.5 39.9 L290.1 33.8 L296 27.7 L302 21.5" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="116" cy="114" r="4" fill="var(--text-main, #0f172a)"/><circle cx="302" cy="124" r="4" fill="var(--text-main, #0f172a)"/><text x="92" y="36" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">z = x + iy</text><text x="250" y="36" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">z²</text><text x="162" y="222" font-family="system-ui, sans-serif" font-size="13" font-weight="500" text-anchor="middle" fill="var(--text-muted, #64748b)">1,5</text><text x="394.3" y="222" font-family="system-ui, sans-serif" font-size="13" font-weight="500" text-anchor="middle" fill="var(--text-muted, #64748b)">2,25</text><text x="215.8" y="222" font-family="system-ui, sans-serif" font-size="13" font-weight="500" text-anchor="middle" fill="var(--text-muted, #64748b)">−2,25</text></svg>

La figure montre l'image d'un quadrillage par $z \mapsto z^2$. Les droites deviennent des arcs de paraboles (sauf les deux axes, envoyés sur l'axe réel). Les courbes se coupent encore **à angle droit**. En $0$ seulement, la dérivée est nulle et les angles sont doublés.

:::corollaire Quand la dérivée ou la partie imaginaire est nulle
Soit $f$ holomorphe sur un ouvert **connexe** $\Omega$.
• Si $f' = 0$ sur $\Omega$, alors $f$ est constante.
• Si $f$ ne prend que des valeurs réelles, alors $f$ est constante.
:::

:::demonstration
1. Si $f' = 0$, la différentielle de $f$ est nulle en tout point de $\Omega$. Comme $\Omega$ est connexe, $f$ est constante.
2. Si $f$ est à valeurs réelles, $Q = 0$. Les conditions de Cauchy-Riemann donnent $\frac{\partial P}{\partial x} = \frac{\partial P}{\partial y} = 0$. Donc $f' = 0$, et le premier point s'applique.
:::

:::question La fonction $P(x, y) = x^2$ peut-elle être la partie réelle d'une fonction holomorphe ?
Non. Il faudrait $\frac{\partial Q}{\partial x} = -\frac{\partial P}{\partial y} = 0$ : sur un petit disque, $Q$ ne dépendrait que de $y$, et $\frac{\partial Q}{\partial y}$ aussi. Mais il faudrait $\frac{\partial Q}{\partial y} = \frac{\partial P}{\partial x} = 2x$, qui dépend de $x$. C'est contradictoire.
:::`
      },
      {
        title: r`3. Exponentielle, logarithme et racine carrée`,
        content: r`:::propriete Exponentielle
La fonction $z \mapsto e^z = \sum\limits_{n \ge 0} \dfrac{z^n}{n!}$ est entière et égale à sa dérivée. De plus :
• $e^{z + w} = e^z e^w$, donc $e^z$ ne s'annule jamais ;
• $|e^z| = e^{\operatorname{Re}(z)}$ ;
• $e^z = e^w$ si et seulement si $z - w$ est un multiple entier de $2i\pi$.
:::

Les fonctions $\cos$ et $\sin$ se définissent par les formules d'Euler. Elles sont entières, et leurs dérivées sont celles qu'on connaît :
$$\cos z = \frac{e^{iz} + e^{-iz}}{2}, \qquad \sin z = \frac{e^{iz} - e^{-iz}}{2i}.$$

:::attention Sur $\mathbb{C}$, cosinus et sinus ne sont pas bornés
$\cos(10i) = \dfrac{e^{-10} + e^{10}}{2}$ : ce nombre dépasse $11\,000$.
:::

**Le problème du logarithme.** On cherche une réciproque de l'exponentielle. Mais $e^z = e^{z + 2i\pi}$ : un même nombre a une infinité de logarithmes. Il faut donc en **choisir** un, et retirer une demi-droite du plan pour que ce choix soit continu.

:::definition Détermination principale du logarithme
Tout $z \in \mathbb{C} \setminus \mathbb{R}_-$ s'écrit d'une seule façon $z = re^{i\theta}$ avec $r > 0$ et $\theta \in {]-\pi ; \pi[}$. On pose
$$\operatorname{Log}(z) = \ln r + i\theta.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 420 206" width="420" height="206" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan complexe privé de la demi-droite des réels négatifs, tracée en rouge. Un point z est repéré par sa distance r à l'origine et son argument θ. Juste au-dessus de la coupure, Log z est proche de ln r + iπ ; juste au-dessous, il est proche de ln r − iπ." xmlns="http://www.w3.org/2000/svg"><line x1="230" y1="105" x2="405" y2="105" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="230" y1="12" x2="230" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="20" y1="105" x2="230" y2="105" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><line x1="230" y1="105" x2="314" y2="42" stroke="var(--text-main, #0f172a)" stroke-width="2"/><circle cx="314" cy="42" r="4" fill="var(--text-main, #0f172a)"/><text x="330" y="39" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">z</text><text x="260" y="67" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">r</text><path d="M272 105 L272 104.5 L272 104.1 L272 103.6 L272 103.2 L271.9 102.7 L271.9 102.3 L271.9 101.8 L271.8 101.4 L271.8 101 L271.8 100.5 L271.7 100.1 L271.7 99.6 L271.6 99.2 L271.5 98.7 L271.5 98.3 L271.4 97.8 L271.3 97.4 L271.2 96.9 L271.1 96.5 L271 96.1 L270.9 95.6 L270.8 95.2 L270.7 94.7 L270.6 94.3 L270.5 93.9 L270.4 93.4 L270.3 93 L270.1 92.6 L270 92.1 L269.8 91.7 L269.7 91.3 L269.6 90.9 L269.4 90.4 L269.2 90 L269.1 89.6 L268.9 89.2 L268.7 88.8 L268.6 88.4 L268.4 87.9 L268.2 87.5 L268 87.1 L267.8 86.7 L267.6 86.3 L267.4 85.9 L267.2 85.5 L267 85.1 L266.8 84.7 L266.6 84.3 L266.3 83.9 L266.1 83.5 L265.9 83.2 L265.6 82.8 L265.4 82.4 L265.2 82 L264.9 81.6 L264.6 81.3 L264.4 80.9 L264.1 80.5 L263.9 80.2 L263.6 79.8" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><text x="286" y="93" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="var(--fig-vert, #047857)">θ</text><circle cx="110" cy="88" r="4" fill="var(--fig-bleu, #2563eb)"/><circle cx="110" cy="122" r="4" fill="var(--fig-violet, #7c3aed)"/><text x="110" y="74" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--fig-bleu, #2563eb)">Log z ≈ ln r + iπ</text><text x="110" y="144" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--fig-violet, #7c3aed)">Log z ≈ ln r − iπ</text><text x="238" y="123" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="start" fill="var(--text-main, #0f172a)">0</text><text x="24" y="190" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="start" fill="var(--fig-rouge, #dc2626)">en rouge : la coupure</text></svg>

De part et d'autre de la demi-droite rouge, appelée **coupure**, les valeurs diffèrent de $2i\pi$. C'est pourquoi on la retire.

:::exemple
• $\operatorname{Log}(i) = \ln 1 + i\dfrac{\pi}{2} = \dfrac{i\pi}{2}$.
• $1 + i\sqrt{3} = 2e^{i\pi/3}$, donc $\operatorname{Log}(1 + i\sqrt{3}) = \ln 2 + \dfrac{i\pi}{3}$.
• $-1 - i = \sqrt{2}\,e^{-3i\pi/4}$, donc $\operatorname{Log}(-1 - i) = \dfrac{\ln 2}{2} - \dfrac{3i\pi}{4}$. L'argument se prend entre $-\pi$ et $\pi$.
:::

:::theoreme
$\operatorname{Log}$ est holomorphe sur $\mathbb{C} \setminus \mathbb{R}_-$, et $\operatorname{Log}'(z) = \dfrac{1}{z}$. Pour $|z| < 1$ :
$$\operatorname{Log}(1 + z) = \sum_{n \ge 1} \frac{(-1)^{n-1}}{n}z^n.$$
:::

:::demonstration
1. **Continuité.** Soit $z = x + iy = re^{i\theta}$ hors de $\mathbb{R}_-$, avec $\theta \in {]-\pi ; \pi[}$. Alors $\dfrac{y}{r + x} = \dfrac{\sin\theta}{1 + \cos\theta} = \tan\dfrac{\theta}{2}$, et $\frac{\theta}{2}$ est dans $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$. Donc $\theta = 2\arctan\dfrac{y}{r + x}$, avec $r = |z|$ : $\theta$ dépend continûment de $z$, et $\operatorname{Log}$ est continue.
2. **Dérivée.** Soit $w = \operatorname{Log}(z)$ et $w_0 = \operatorname{Log}(z_0)$, avec $z \neq z_0$. Alors $e^w = z \neq z_0 = e^{w_0}$, donc $w \neq w_0$, et
$$\frac{\operatorname{Log}(z) - \operatorname{Log}(z_0)}{z - z_0} = \frac{w - w_0}{e^w - e^{w_0}}.$$
3. Quand $z \to z_0$, $w \to w_0$ par continuité. Le quotient tend donc vers $\dfrac{1}{e^{w_0}} = \dfrac{1}{z_0}$.
4. **Développement.** Si $|z| < 1$, $\operatorname{Re}(1 + z) > 0$ : $1 + z$ n'est pas sur la coupure. Sur le disque $D(0, 1)$, qui est connexe, les deux membres ont la même dérivée $\dfrac{1}{1 + z}$ et valent $0$ en $0$. Leur différence est constante, donc nulle.
:::

:::attention La formule $\operatorname{Log}(zz') = \operatorname{Log}(z) + \operatorname{Log}(z')$ peut être fausse
Pour $z = z' = -1 + i = \sqrt{2}\,e^{3i\pi/4}$ : la somme des logarithmes est $\ln 2 + \frac{3i\pi}{2}$. Mais $zz' = -2i$, donc $\operatorname{Log}(zz') = \ln 2 - \frac{i\pi}{2}$. L'écart est $2i\pi$.
:::

:::definition Racine carrée principale
Sur $\mathbb{C} \setminus \mathbb{R}_-$, on pose $\sqrt{z} = \exp\left(\frac{1}{2}\operatorname{Log}(z)\right)$, c'est-à-dire $\sqrt{re^{i\theta}} = \sqrt{r}\,e^{i\theta/2}$ avec $\theta \in {]-\pi ; \pi[}$.
:::

Cette fonction est holomorphe, vérifie $(\sqrt{z})^2 = z$, et sa partie réelle est strictement positive. Par exemple, $\sqrt{i} = e^{i\pi/4} = \dfrac{1 + i}{\sqrt{2}}$.

:::remarque Choisir une autre coupure
On peut retirer une autre demi-droite issue de $0$. Par exemple, hors de $[0 ; +\infty[$, on prend $\theta \in {]0 ; 2\pi[}$ : $\ln r + i\theta$ est alors égal à $\operatorname{Log}(-z) + i\pi$, donc c'est encore une fonction holomorphe de $z$, de dérivée $\frac{1}{z}$.

Une fonction continue $L$ telle que $e^{L(z)} = z$ s'appelle une **détermination** du logarithme. Sur un même ouvert **connexe**, deux déterminations diffèrent d'une constante $2ik\pi$, avec $k \in \mathbb{Z}$ : leur différence est continue et ne prend que de telles valeurs.
:::

:::question A-t-on $\operatorname{Log}(e^z) = z$ pour tout $z$ ?
Non. Pour $z = 2i\pi$, $e^z = 1$ et $\operatorname{Log}(1) = 0 \neq 2i\pi$. L'égalité est vraie si et seulement si la partie imaginaire de $z$ est dans $]-\pi ; \pi[$ (sinon, on obtient un autre logarithme, ou on tombe sur la coupure). En revanche, $e^{\operatorname{Log}(z)} = z$ est vrai pour tout $z \in \mathbb{C} \setminus \mathbb{R}_-$.
:::`
      },
      {
        title: r`4. Intégrer le long d'un chemin`,
        content: r`Sur $\mathbb{R}$, on intègre de $a$ à $b$. Dans le plan, il faut aussi dire **par où l'on passe**.

:::definition Chemin, lacet, intégrale
Un **chemin** de $\Omega$ est une application $\gamma : [a ; b] \to \Omega$ continue et de classe $\mathcal{C}^1$ par morceaux. C'est un **lacet**, ou chemin fermé, si $\gamma(a) = \gamma(b)$.

Pour $f$ continue sur $\Omega$, l'**intégrale curviligne** de $f$ le long de $\gamma$ est
$$\int_\gamma f(z)\,dz = \int_a^b f(\gamma(t))\,\gamma'(t)\,dt.$$
:::

On retient : $z = \gamma(t)$ et $dz = \gamma'(t)\,dt$. Deux chemins reviennent sans cesse :

• le **segment** $[z_1, z_2]$ : $\gamma(t) = (1 - t)z_1 + tz_2$ pour $t \in [0 ; 1]$ ;
• le **cercle** $C(a, r)$, parcouru une fois dans le sens direct : $\gamma(t) = a + re^{it}$ pour $t \in [0 ; 2\pi]$.

Parcourir un chemin en sens inverse change le signe de l'intégrale.

:::exemple Le résultat peut dépendre du chemin
On intègre $f(z) = \overline{z}$ de $0$ à $1 + i$.

• **En ligne droite**, $\gamma(t) = t(1 + i)$ : $\displaystyle\int_0^1 t(1 - i)(1 + i)\,dt = \int_0^1 2t\,dt = 1$.
• **En passant par $1$** : $\displaystyle\int_0^1 t\,dt + \int_0^1 (1 - it)\,i\,dt = \frac{1}{2} + i + \frac{1}{2} = 1 + i$.
:::

:::propriete Majoration
Si $|f| \le M$ sur l'image de $\gamma$, et si $\gamma$ a pour longueur $\ell = \displaystyle\int_a^b |\gamma'(t)|\,dt$, alors
$$\left|\int_\gamma f(z)\,dz\right| \le M\ell.$$
:::

En effet, $\left|\int_a^b f(\gamma(t))\gamma'(t)\,dt\right| \le \int_a^b |f(\gamma(t))|\,|\gamma'(t)|\,dt \le M\ell$. On s'en sert tout le temps pour montrer qu'une intégrale tend vers $0$.

:::exemple Le calcul fondamental
Soit $n \in \mathbb{Z}$. Sur le cercle $C(a, r)$, $z - a = re^{it}$ et $dz = ire^{it}\,dt$, donc
$$\int_{C(a, r)} (z - a)^n\,dz = ir^{n+1}\int_0^{2\pi} e^{i(n+1)t}\,dt.$$
• Si $n \neq -1$, cette intégrale vaut $0$.
• Si $n = -1$, elle vaut $2i\pi$, **quel que soit le rayon**.
:::

:::theoreme Avec une primitive, seules les extrémités comptent
Soit $f$ **continue** sur $\Omega$. Si $f = F'$ avec $F$ holomorphe sur $\Omega$, alors, pour tout chemin $\gamma : [a ; b] \to \Omega$ :
$$\int_\gamma f(z)\,dz = F(\gamma(b)) - F(\gamma(a)).$$
En particulier, l'intégrale de $f$ sur tout **lacet** est nulle.
:::

:::demonstration
Sur chaque morceau où $\gamma$ est $\mathcal{C}^1$, la dérivée de $t \mapsto F(\gamma(t))$ est $F'(\gamma(t))\gamma'(t) = f(\gamma(t))\gamma'(t)$. On intègre chaque morceau. Les valeurs aux points intermédiaires se simplifient, car $\gamma$ est continue.
:::

:::contre-exemple $\frac{1}{z}$ n'a pas de primitive sur $\mathbb{C}^*$
Son intégrale sur le lacet $C(0, 1)$ vaut $2i\pi \neq 0$. Il n'existe donc pas de logarithme holomorphe sur $\mathbb{C}^*$ tout entier : une coupure est indispensable.
:::

:::question Que vaut $\int_\gamma z^2\,dz$ quand $\gamma$ va de $0$ à $1 + i$ ?
Une primitive de $z^2$ est $\frac{z^3}{3}$, sur $\mathbb{C}$ entier. L'intégrale vaut $\frac{(1 + i)^3}{3} = \frac{-2 + 2i}{3}$, quel que soit le chemin suivi.
:::`
      },
      {
        title: r`5. L'indice : combien de fois un lacet tourne-t-il autour d'un point ?`,
        content: r`:::idee
L'intégrale de $\frac{1}{z}$ sur un tour de cercle vaut $2i\pi$. Sur deux tours, elle vaut $4i\pi$. En divisant par $2i\pi$, on **compte les tours**.
:::

:::definition Indice
Soit $\gamma$ un lacet et $z_0$ un point qui n'est **pas** sur $\gamma$. L'indice de $\gamma$ par rapport à $z_0$ est
$$\operatorname{Ind}_\gamma(z_0) = \frac{1}{2i\pi}\int_\gamma \frac{dz}{z - z_0}.$$
:::

:::theoreme Propriétés de l'indice
• $\operatorname{Ind}_\gamma(z_0)$ est un **entier**.
• L'indice est constant sur chaque composante connexe du complémentaire de $\gamma$, c'est-à-dire sur chacune des régions que la courbe délimite.
• Il est nul sur la région non bornée.
:::

:::demonstration
Soit $\gamma : [a ; b] \to \mathbb{C}$ un lacet.
1. On pose $\varphi(t) = \exp\left(\displaystyle\int_a^t \dfrac{\gamma'(s)}{\gamma(s) - z_0}\,ds\right)$. Alors $\varphi' = \dfrac{\gamma'}{\gamma - z_0}\,\varphi$, sauf en un nombre fini de points.
2. On dérive le quotient : $\left(\dfrac{\gamma - z_0}{\varphi}\right)' = \dfrac{\gamma'\varphi - (\gamma - z_0)\varphi'}{\varphi^2} = 0$. Ce quotient est continu, donc constant.
3. Comme $\gamma(a) = \gamma(b)$, on obtient $\varphi(b) = \varphi(a) = 1$. Or $\varphi(b) = \exp(2i\pi\operatorname{Ind}_\gamma(z_0))$. L'indice est donc un entier.
4. L'indice dépend continûment de $z_0$ (intégrale à paramètre sur un segment). Une fonction continue à valeurs entières est constante sur une partie connexe.
5. Si $\ell$ est la longueur de $\gamma$ et $d$ la distance de $z_0$ à la courbe, $|\operatorname{Ind}_\gamma(z_0)| \le \dfrac{\ell}{2\pi d}$. Quand $z_0$ s'éloigne, $d \to +\infty$ : l'indice est nul loin de la courbe, donc sur toute la région non bornée.
:::

<svg class="geo-svg-figure" viewBox="0 0 390 280" width="390" height="280" style="width:100%; max-width:390px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe fermée orientée dans le sens direct qui fait une petite boucle à l'intérieur d'une grande. L'indice vaut 2 dans la petite boucle, 1 entre les deux boucles et 0 à l'extérieur." xmlns="http://www.w3.org/2000/svg"><path d="M292 140 L291.7 131.3 L290.9 122.6 L289.4 114 L287.5 105.6 L284.9 97.2 L281.9 89.1 L278.3 81.2 L274.2 73.6 L269.7 66.3 L264.7 59.4 L259.3 52.7 L253.4 46.5 L247.2 40.7 L240.7 35.4 L233.8 30.5 L226.7 26.1 L219.4 22.2 L211.8 18.9 L204.1 16 L196.3 13.7 L188.4 11.9 L180.5 10.6 L172.5 9.9 L164.6 9.8 L156.8 10.1 L149.1 11 L141.5 12.3 L134.1 14.2 L126.9 16.5 L120 19.3 L113.3 22.5 L107 26.1 L101 30.1 L95.3 34.4 L90.1 39.1 L85.2 44 L80.7 49.2 L76.7 54.7 L73.1 60.3 L70 66 L67.3 71.9 L65.1 77.8 L63.3 83.8 L62 89.8 L61.2 95.7 L60.8 101.6 L60.8 107.4 L61.3 113.1 L62.1 118.6 L63.4 124 L65 129.1 L66.9 133.9 L69.2 138.5 L71.7 142.8 L74.6 146.8 L77.6 150.5 L80.9 153.8 L84.4 156.8 L88 159.4 L91.7 161.7 L95.5 163.5 L99.3 165 L103.2 166.1 L107 166.9 L110.8 167.3 L114.5 167.3 L118.1 166.9 L121.6 166.3 L124.9 165.3 L128 164 L130.8 162.4 L133.5 160.6 L135.9 158.6 L138 156.3 L139.8 153.9 L141.3 151.3 L142.5 148.6 L143.3 145.8 L143.8 142.9 L144 140 L143.8 137.1 L143.3 134.2 L142.5 131.4 L141.3 128.7 L139.8 126.1 L138 123.7 L135.9 121.4 L133.5 119.4 L130.8 117.6 L128 116 L124.9 114.7 L121.6 113.7 L118.1 113.1 L114.5 112.7 L110.8 112.7 L107 113.1 L103.2 113.9 L99.3 115 L95.5 116.5 L91.7 118.3 L88 120.6 L84.4 123.2 L80.9 126.2 L77.6 129.5 L74.6 133.2 L71.7 137.2 L69.2 141.5 L66.9 146.1 L65 150.9 L63.4 156 L62.1 161.4 L61.3 166.9 L60.8 172.6 L60.8 178.4 L61.2 184.3 L62 190.2 L63.3 196.2 L65.1 202.2 L67.3 208.1 L70 214 L73.1 219.7 L76.7 225.3 L80.7 230.8 L85.2 236 L90.1 240.9 L95.3 245.6 L101 249.9 L107 253.9 L113.3 257.5 L120 260.7 L126.9 263.5 L134.1 265.8 L141.5 267.7 L149.1 269 L156.8 269.9 L164.6 270.2 L172.5 270.1 L180.5 269.4 L188.4 268.1 L196.3 266.3 L204.1 264 L211.8 261.1 L219.4 257.8 L226.7 253.9 L233.8 249.5 L240.7 244.6 L247.2 239.3 L253.4 233.5 L259.3 227.3 L264.7 220.6 L269.7 213.7 L274.2 206.4 L278.3 198.8 L281.9 190.9 L284.9 182.8 L287.5 174.4 L289.4 166 L290.9 157.4 L291.7 148.7 L292 140" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><polygon points="168.2,9.7 179.5,16 180.2,4.7" fill="var(--fig-bleu, #2563eb)"/><polygon points="144,135 138.3,146.7 149.7,146.7" fill="var(--fig-bleu, #2563eb)"/><polygon points="181.6,269.3 169.4,264.7 170.4,276" fill="var(--fig-bleu, #2563eb)"/><text x="110.7" y="146" font-family="system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="var(--fig-rouge, #dc2626)">2</text><text x="218" y="146" font-family="system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="var(--fig-rouge, #dc2626)">1</text><text x="329" y="146" font-family="system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="var(--fig-rouge, #dc2626)">0</text><text x="329" y="243.6" font-family="system-ui, sans-serif" font-size="13" font-weight="500" text-anchor="middle" fill="var(--text-muted, #64748b)">extérieur</text><text x="251.3" y="29" font-family="system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="var(--fig-bleu, #2563eb)">γ</text></svg>

:::methode Lire un indice sur une figure
On part de l'extérieur, où l'indice est $0$. On se dirige vers le point, en évitant les endroits où la courbe se recoupe. À chaque traversée de la courbe :
• on ajoute $1$ si l'on passe du côté droit au côté gauche de la courbe orientée ;
• on retire $1$ si l'on passe du côté gauche au côté droit.
:::

On admet cette règle. **Autre façon de compter**, qui donne le même résultat : tracer depuis le point une demi-droite horizontale vers la droite, puis compter $+1$ si la courbe la traverse vers le haut et $-1$ si elle la traverse vers le bas.

:::exemple Le cercle
Pour $C(a, r)$, l'indice vaut $1$ si $|z_0 - a| < r$ et $0$ si $|z_0 - a| > r$. En effet, il est constant dans le disque, et il vaut $1$ au centre d'après le calcul fondamental.
:::

:::question Quel est l'indice par rapport à $0$ du lacet $\gamma(t) = 5e^{-3it}$, avec $t \in [0 ; 2\pi]$ ?
$\frac{\gamma'(t)}{\gamma(t)} = -3i$, donc l'indice vaut $\frac{1}{2i\pi} \times (-3i) \times 2\pi = -3$ : trois tours dans le sens des aiguilles d'une montre.
:::`
      },
      {
        title: r`6. Le théorème de Cauchy et la formule de Cauchy`,
        content: r`:::definition Ouvert étoilé
$\Omega$ est **étoilé** s'il existe $c \in \Omega$ tel que, pour tout $z \in \Omega$, le segment $[c, z]$ soit contenu dans $\Omega$.
:::

Un disque, un demi-plan et tout ouvert convexe sont étoilés. $\mathbb{C} \setminus \mathbb{R}_-$ l'est aussi, avec $c = 1$. $\mathbb{C}^*$ ne l'est pas : le segment qui joint $c$ à $-c$ passe par $0$.

:::idee Le plan de la démonstration
On montre d'abord que l'intégrale est nulle sur le bord d'un **triangle**. On en déduit une **primitive**. Alors l'intégrale est nulle sur tous les lacets.
:::

:::lemme Lemme de Goursat
Soit $f$ **continue** sur $\Omega$ et holomorphe sur $\Omega$, **sauf peut-être en un point** $p$. Pour tout triangle plein $T \subset \Omega$, de bord $\partial T$ : $\displaystyle\int_{\partial T} f(z)\,dz = 0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 330 205" width="330" height="205" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle coupé en quatre triangles deux fois plus petits par les milieux de ses côtés. Les quatre petits triangles sont parcourus dans le même sens : chaque segment intérieur est parcouru deux fois, une fois dans chaque sens." xmlns="http://www.w3.org/2000/svg"><path d="M40 190 L300 190 L120 20 L40 190" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><path d="M170 190 L210 105 L80 105 L170 190" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><line x1="61.5" y1="179.2" x2="137.1" y2="179.2" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="142.1,179.2 133.1,174.9 133.1,183.6" fill="var(--fig-vert, #047857)"/><line x1="142.1" y1="179.2" x2="90" y2="130" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="86.3,126.5 89.9,135.9 95.9,129.6" fill="var(--fig-vert, #047857)"/><line x1="86.3" y1="126.5" x2="63.7" y2="174.7" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="61.5,179.2 69.3,172.9 61.4,169.2" fill="var(--fig-vert, #047857)"/><text x="96.7" y="166.7" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">T₁</text><line x1="191.5" y1="179.2" x2="267.1" y2="179.2" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="272.1,179.2 263.1,174.9 263.1,183.6" fill="var(--fig-vert, #047857)"/><line x1="272.1" y1="179.2" x2="220" y2="130" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="216.3,126.5 219.9,135.9 225.9,129.6" fill="var(--fig-vert, #047857)"/><line x1="216.3" y1="126.5" x2="193.7" y2="174.7" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="191.5,179.2 199.3,172.9 191.4,169.2" fill="var(--fig-vert, #047857)"/><text x="226.7" y="166.7" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">T₂</text><line x1="101.5" y1="94.2" x2="177.1" y2="94.2" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="182.1,94.2 173.1,89.9 173.1,98.6" fill="var(--fig-vert, #047857)"/><line x1="182.1" y1="94.2" x2="130" y2="45" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="126.3,41.5 129.9,50.9 135.9,44.6" fill="var(--fig-vert, #047857)"/><line x1="126.3" y1="41.5" x2="103.7" y2="89.7" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polygon points="101.5,94.2 109.3,87.9 101.4,84.2" fill="var(--fig-vert, #047857)"/><text x="136.7" y="81.7" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">T₃</text><line x1="188.5" y1="115.8" x2="112.9" y2="115.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><polygon points="107.9,115.8 116.9,120.1 116.9,111.4" fill="var(--fig-rouge, #dc2626)"/><line x1="107.9" y1="115.8" x2="160" y2="165" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><polygon points="163.7,168.5 160.1,159.1 154.1,165.4" fill="var(--fig-rouge, #dc2626)"/><line x1="163.7" y1="168.5" x2="186.3" y2="120.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><polygon points="188.5,115.8 180.7,122.1 188.6,125.8" fill="var(--fig-rouge, #dc2626)"/><text x="153.3" y="138.3" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">T₄</text></svg>

:::demonstration quand $p$ n'est pas dans $T$
On note $I$ l'intégrale sur $\partial T$ et $L$ le périmètre de $T$.
1. **Couper en quatre.** Les milieux des côtés découpent $T$ en quatre triangles. Chaque segment intérieur est parcouru dans les deux sens : ses contributions s'annulent. Donc $I$ est la somme des quatre intégrales, et l'une d'elles est de module au moins $\frac{|I|}{4}$.
2. **Recommencer** avec ce triangle. On obtient des triangles emboîtés $T_n$, de périmètre $\frac{L}{2^n}$, tels que $\left|\int_{\partial T_n} f\right| \ge \frac{|I|}{4^n}$.
3. Ces triangles sont des compacts emboîtés dont le diamètre tend vers $0$ : ils ont un unique point commun $c \in T$.
4. **Utiliser la dérivabilité en $c$ :** $f(z) = f(c) + f'(c)(z - c) + \varepsilon(z)(z - c)$, avec $\varepsilon(z) \to 0$ quand $z \to c$. La partie affine a une primitive : son intégrale sur $\partial T_n$ est nulle.
5. **Majorer le reste.** Sur $\partial T_n$, $|z - c| \le \frac{L}{2^n}$. Donc $\left|\int_{\partial T_n} f\right| \le \frac{L}{2^n} \times \frac{L}{2^n} \times \max\limits_{\partial T_n}|\varepsilon|$.
6. En comparant avec l'étape 2 : $|I| \le L^2 \max\limits_{\partial T_n}|\varepsilon|$. Le membre de droite tend vers $0$, donc $I = 0$.
:::

:::demonstration quand $p$ est dans $T$
1. **Si $p$ est un sommet.** On coupe près de $p$ un petit triangle de périmètre $\delta$. Le reste de $T$ se découpe en deux triangles qui ne contiennent pas $p$ : leurs intégrales sont nulles. Donc $|I| \le \delta \max\limits_T |f|$. Comme $\delta$ est aussi petit qu'on veut, $I = 0$.
2. **Sinon,** on joint $p$ aux trois sommets de $T$. L'intégrale $I$ est la somme des intégrales sur trois triangles, éventuellement aplatis, dont $p$ est un sommet. Chacune est nulle.
:::

:::theoreme Théorème de Cauchy
Soit $\Omega$ un ouvert **étoilé** et $f$ holomorphe sur $\Omega$. Alors $f$ a une primitive holomorphe sur $\Omega$, et pour tout **lacet** $\gamma$ de $\Omega$ :
$$\int_\gamma f(z)\,dz = 0.$$
Le résultat reste vrai si $f$ est seulement continue en un point $p$, et holomorphe ailleurs.
:::

:::demonstration
1. On pose $F(z) = \displaystyle\int_{[c, z]} f(w)\,dw$. Le segment $[c, z]$ est dans $\Omega$, car $\Omega$ est étoilé par rapport à $c$.
2. Soit $z \in \Omega$ et $h$ assez petit pour que $[z, z + h] \subset \Omega$. Le triangle plein de sommets $c$, $z$, $z + h$ est contenu dans $\Omega$ : il est formé de segments issus de $c$.
3. Le lemme de Goursat donne $F(z + h) - F(z) = \displaystyle\int_{[z, z+h]} f(w)\,dw$.
4. Comme $\displaystyle\int_{[z, z+h]} dw = h$, on a $\left|\dfrac{F(z + h) - F(z)}{h} - f(z)\right| \le \max\limits_{w \in [z, z+h]} |f(w) - f(z)|$, qui tend vers $0$ car $f$ est continue. Ainsi $F' = f$.
5. $f$ a une primitive : son intégrale sur tout lacet est nulle.
:::

:::attention L'hypothèse sur l'ouvert est essentielle
$\frac{1}{z}$ est holomorphe sur $\mathbb{C}^*$, mais son intégrale sur $C(0, 1)$ vaut $2i\pi$. L'ouvert $\mathbb{C}^*$ n'est pas étoilé : il a un trou.
:::

:::theoreme Formule de Cauchy
Soit $\Omega$ étoilé, $f$ holomorphe sur $\Omega$, $\gamma$ un lacet de $\Omega$ et $z \in \Omega$ un point hors de $\gamma$. Alors
$$\operatorname{Ind}_\gamma(z)\,f(z) = \frac{1}{2i\pi}\int_\gamma \frac{f(w)}{w - z}\,dw.$$
:::

:::demonstration
1. On fixe $z$ et on pose $g(w) = \dfrac{f(w) - f(z)}{w - z}$ si $w \neq z$, et $g(z) = f'(z)$.
2. $g$ est holomorphe sur $\Omega \setminus \{z\}$. Elle est continue en $z$, par définition de la dérivée.
3. Le théorème de Cauchy s'applique à $g$ : $\displaystyle\int_\gamma g(w)\,dw = 0$.
4. On sépare les deux termes : $\displaystyle\int_\gamma \frac{f(w)}{w - z}\,dw = f(z)\int_\gamma \frac{dw}{w - z} = 2i\pi\operatorname{Ind}_\gamma(z)\,f(z)$.
:::

:::corollaire Le cas du cercle, le plus utile
Soit $\Omega$ un ouvert quelconque et $f$ holomorphe sur $\Omega$. Si $\overline{D}(a, r) \subset \Omega$, alors pour tout $z \in D(a, r)$ :
$$f(z) = \frac{1}{2i\pi}\int_{C(a, r)} \frac{f(w)}{w - z}\,dw.$$
:::

En effet, $\overline{D}(a, r)$ est compact : il est contenu dans un disque ouvert un peu plus grand, inclus dans $\Omega$. Ce disque est convexe, donc étoilé. **Les valeurs sur le cercle déterminent toutes les valeurs à l'intérieur.**

:::exemple
$\displaystyle\int_{C(0, 2)} \frac{e^w}{w - 1}\,dw = 2i\pi e$, car $1$ est dans le disque de rayon $2$.

En revanche, $\displaystyle\int_{C(0, 1/2)} \frac{e^w}{w - 1}\,dw = 0$ : la fonction est holomorphe sur $D(0, 1)$, qui contient le cercle.
:::

:::remarque Pour aller plus loin
Les ouverts étoilés suffisent pour tous les calculs du chapitre. On admet ici deux résultats plus généraux.

• **Déformer un lacet.** Si $f$ est holomorphe sur $\Omega$, son intégrale sur un lacet ne change pas quand on le déforme continûment, en restant parmi les lacets de $\Omega$. Les deux lacets sont dits **homotopes** dans $\Omega$.
• **Ouvert « sans trou ».** Un ouvert connexe est **simplement connexe** si tout lacet s'y déforme en un point. Le théorème et la formule de Cauchy y restent vrais.
:::

:::question $f$ est entière et nulle en tout point du cercle $C(0, 1)$. Que vaut $f(0)$ ?
La formule de Cauchy donne $f(0) = \frac{1}{2i\pi}\int_{C(0, 1)} \frac{f(w)}{w}\,dw = 0$. De même, $f(z) = 0$ pour tout $z$ du disque.
:::`
      },
      {
        title: r`7. Une fonction holomorphe est somme d'une série entière`,
        content: r`Voici la réponse à la question du chapitre. Dans la formule de Cauchy, $z$ n'apparaît plus que dans $\frac{1}{w - z}$. Or cette fraction se développe en série géométrique.

:::theoreme Analyticité
Soit $f$ holomorphe sur $\Omega$ et $D(a, R) \subset \Omega$. Alors, pour **tout** $z \in D(a, R)$ :
$$f(z) = \sum_{n \ge 0} a_n (z - a)^n.$$
Pour tout $r \in {]0 ; R[}$, les coefficients sont
$$a_n = \frac{f^{(n)}(a)}{n!} = \frac{1}{2i\pi}\int_{C(a, r)} \frac{f(w)}{(w - a)^{n+1}}\,dw.$$
:::

:::demonstration
1. Soit $z$ tel que $|z - a| < r < R$. La formule de Cauchy donne $f(z) = \dfrac{1}{2i\pi}\displaystyle\int_{C(a, r)} \dfrac{f(w)}{w - z}\,dw$.
2. On fait apparaître $a$ : $\dfrac{1}{w - z} = \dfrac{1}{w - a} \times \dfrac{1}{1 - \frac{z - a}{w - a}} = \displaystyle\sum_{n \ge 0} \dfrac{(z - a)^n}{(w - a)^{n+1}}$, car $\left|\dfrac{z - a}{w - a}\right| = \dfrac{|z - a|}{r} < 1$.
3. $f$ est continue, donc bornée sur le cercle, et la raison a pour module $\dfrac{|z - a|}{r}$, qui ne dépend pas de $w$. La convergence est donc normale quand $w$ parcourt le cercle. On intègre donc terme à terme, et on trouve la série annoncée.
4. Une série entière est indéfiniment dérivable et $a_n = \frac{f^{(n)}(a)}{n!}$ (chapitre L3-SER). Les $a_n$ ne dépendent donc pas de $r$. Le développement est ainsi valable pour tout $z$ tel que $|z - a| < R$.
:::

:::corollaire
• Une fonction holomorphe est **indéfiniment dérivable**, et ses dérivées sont holomorphes.
• Son développement en $a$ converge au moins sur le plus grand disque ouvert de centre $a$ contenu dans $\Omega$.
• Pour $\overline{D}(a, r) \subset \Omega$ et $z \in D(a, r)$ : $\quad\displaystyle\int_{C(a, r)} \frac{f(w)}{(w - z)^{n+1}}\,dw = 2i\pi\,\frac{f^{(n)}(z)}{n!}.$
:::

Le dernier point s'obtient en dérivant $n$ fois la formule de Cauchy par rapport à $z$, sous l'intégrale. C'est permis : la fonction intégrée et ses dérivées sont continues, et on intègre sur un segment.

:::exemple
$\displaystyle\int_{C(0, 1)} \frac{e^{2w}}{w^4}\,dw$ : ici $n = 3$, $z = 0$ et $f(w) = e^{2w}$, donc $f^{(3)}(0) = 2^3 = 8$. L'intégrale vaut $2i\pi \times \dfrac{8}{3!} = \dfrac{8i\pi}{3}$.
:::

:::corollaire Limite uniforme de fonctions holomorphes
Soit $(f_n)$ une suite de fonctions holomorphes sur $\Omega$, qui converge vers $f$ **uniformément sur tout compact** de $\Omega$. Alors $f$ est holomorphe sur $\Omega$.
:::

:::demonstration
1. $f$ est continue, comme limite uniforme sur tout compact de fonctions continues.
2. Soit $D$ un disque ouvert contenu dans $\Omega$ et $T$ un triangle plein de $D$. La convergence est uniforme sur $\partial T$, donc $\displaystyle\int_{\partial T} f = \lim_{n \to +\infty} \int_{\partial T} f_n = 0$.
3. La démonstration du théorème de Cauchy (partie 6) n'utilise que cette nullité et la continuité. Elle donne donc une primitive $F$ de $f$ sur $D$.
4. $F$ est holomorphe, donc sa dérivée $f$ l'est aussi. C'est vrai sur tout disque $D$ de $\Omega$.
:::

Sur $\mathbb{R}$, c'est faux : $\sqrt{x^2 + \frac{1}{n}}$ converge uniformément vers $|x|$, qui n'est pas dérivable en $0$.

**Le contraste avec la variable réelle**

| Affirmation | Sur $\mathbb{R}$ | Sur $\mathbb{C}$ |
|:---|:---|:---|
| Dérivable en tout point, donc indéfiniment dérivable | Faux : $x\lvert x \rvert$ | Vrai |
| Indéfiniment dérivable, donc somme de sa série de Taylor près de chaque point | Faux : $e^{-1/x^2}$, prolongée par $0$ en $0$ | Vrai |
| Dérivable en tout point et bornée, donc constante | Faux : $\sin$ | Vrai |

:::propriete Inégalités de Cauchy
Si $\overline{D}(a, r) \subset \Omega$ et si $|f| \le M$ sur le cercle $C(a, r)$, alors
$$|a_n| = \frac{|f^{(n)}(a)|}{n!} \le \frac{M}{r^n}.$$
:::

C'est la majoration de la partie 4 : sur le cercle, de longueur $2\pi r$, la fonction intégrée est de module au plus $\frac{M}{r^{n+1}}$.

:::theoreme Théorème de Liouville
Une fonction entière et **bornée** est constante.
:::

:::demonstration
1. Soit $M$ tel que $|f| \le M$ sur $\mathbb{C}$. On développe $f$ en $0$ : $f(z) = \sum a_nz^n$ pour tout $z \in \mathbb{C}$.
2. Les inégalités de Cauchy donnent $|a_n| \le \dfrac{M}{r^n}$ pour **tout** $r > 0$, car $f$ est entière.
3. Pour $n \ge 1$, on fait tendre $r$ vers $+\infty$ : $a_n = 0$. Il ne reste que $f(z) = a_0$.
:::

:::corollaire Théorème de d'Alembert-Gauss
Tout polynôme non constant à coefficients complexes a au moins une racine dans $\mathbb{C}$.
:::

:::demonstration
1. On suppose par l'absurde que $P$ est non constant et ne s'annule pas. Alors $\frac{1}{P}$ est entière.
2. Comme $|P(z)| \to +\infty$ quand $|z| \to +\infty$, il existe $R$ tel que $\left|\frac{1}{P}\right| \le 1$ hors du disque $\overline{D}(0, R)$.
3. Sur ce disque compact, $\frac{1}{P}$ est continue, donc bornée. Elle est ainsi bornée sur $\mathbb{C}$.
4. D'après le théorème de Liouville, $\frac{1}{P}$ est constante. Donc $P$ l'est aussi : contradiction.
:::

:::question La fonction $\sin$ est entière et bornée sur $\mathbb{R}$. Pourquoi cela ne contredit-il pas le théorème de Liouville ?
Le théorème demande une fonction bornée **sur $\mathbb{C}$**. Or $\sin(iy) = i\,\frac{e^y - e^{-y}}{2}$ n'est pas borné quand $y \to +\infty$.
:::`
      },
      {
        title: r`8. Zéros isolés, prolongement analytique et maximum`,
        content: r`Une série entière est déterminée par peu de choses : ses coefficients en un seul point. Une fonction holomorphe est donc très « rigide ».

:::theoreme Principe des zéros isolés
Soit $\Omega$ un ouvert **connexe** et $f$ holomorphe sur $\Omega$, non identiquement nulle. Soit $a \in \Omega$ un zéro de $f$.
• Il existe un entier $m \ge 1$, l'**ordre** du zéro, et $g$ holomorphe près de $a$ tels que $f(z) = (z - a)^m g(z)$ et $g(a) \neq 0$.
• Donc $a$ est **isolé** : $f$ ne s'annule pas sur un disque $D(a, r)$ privé de $a$.
:::

:::demonstration
1. On développe $f(z) = \sum a_n(z - a)^n$ sur un disque de centre $a$. Si un des $a_n$ est non nul, soit $a_m$ le premier. On a $m \ge 1$, car $a_0 = f(a) = 0$. On factorise : $f(z) = (z - a)^m g(z)$, où $g$ est somme d'une série entière et $g(a) = a_m \neq 0$. Par continuité, $g$ ne s'annule pas près de $a$.
2. Si tous les $a_n$ étaient nuls, $f$ serait nulle sur un disque. L'ensemble $A$ des points au voisinage desquels $f$ est nulle serait un ouvert non vide.
3. $A$ est aussi fermé dans $\Omega$ : en un point limite de $A$ situé dans $\Omega$, toutes les dérivées de $f$ sont nulles par continuité, donc le développement de $f$ aussi.
4. $\Omega$ est connexe, donc $A = \Omega$ : $f$ serait identiquement nulle, ce qui est exclu.
:::

:::corollaire Principe du prolongement analytique
Soit $f$ et $g$ holomorphes sur $\Omega$ **connexe**. Si $f = g$ sur un ensemble qui a un point d'accumulation **dans $\Omega$**, alors $f = g$ sur $\Omega$ tout entier.
:::

Un point $p$ est un **point d'accumulation** d'un ensemble $E$ s'il est la limite d'une suite de points de $E$, tous différents de $p$. Par exemple, $0$ est un point d'accumulation de $\left\{\frac{1}{n}\right\}$, et tout point de $\mathbb{R}$ est un point d'accumulation de $\mathbb{R}$.

La démonstration du corollaire est courte : par continuité, $f - g$ s'annule aussi au point d'accumulation. Ce zéro n'est pas isolé, donc $f - g$ est nulle.

:::exemple Étendre une formule de $\mathbb{R}$ à $\mathbb{C}$
$\cos^2 z + \sin^2 z$ et la constante $1$ sont deux fonctions entières, égales sur $\mathbb{R}$. Elles sont donc égales sur $\mathbb{C}$ : $\cos^2 z + \sin^2 z = 1$ pour tout $z \in \mathbb{C}$, sans aucun calcul.
:::

:::contre-exemple Le point d'accumulation doit être dans $\Omega$
$f(z) = \sin\dfrac{\pi}{z}$ est holomorphe sur $\mathbb{C}^*$ et s'annule en tous les points $\frac{1}{n}$. Elle n'est pas nulle pour autant : ces zéros s'accumulent en $0$, qui n'est pas dans $\mathbb{C}^*$.
:::

Passons au maximum. La formule de Cauchy au centre du cercle s'écrit, avec $w = a + re^{i\theta}$ :

:::propriete Formule de la moyenne
Si $\overline{D}(a, r) \subset \Omega$ : $\quad f(a) = \displaystyle\frac{1}{2\pi}\int_0^{2\pi} f(a + re^{i\theta})\,d\theta.$
:::

La valeur au centre est la moyenne des valeurs sur le cercle. Son module ne peut donc pas dépasser **tous** les modules pris sur le cercle.

:::theoreme Principe du maximum
Soit $f$ holomorphe sur un ouvert **connexe** $\Omega$.
• Si $|f|$ a un maximum local en un point de $\Omega$, alors $f$ est constante.
• Si $\Omega$ est de plus **borné** et si $f$ est continue sur $\overline{\Omega}$, le maximum de $|f|$ sur $\overline{\Omega}$ est atteint sur le **bord**.
:::

:::demonstration
1. Soit $a$ un maximum local et $M = |f(a)|$. On multiplie $f$ par un nombre de module $1$ : on peut supposer $f(a) = M$.
2. Pour $r$ assez petit, $|f| \le M$ sur le cercle $C(a, r)$. La partie réelle de la formule de la moyenne donne
$$\int_0^{2\pi} \left(M - \operatorname{Re} f(a + re^{i\theta})\right)d\theta = 0.$$
3. La fonction intégrée est continue et positive, car $\operatorname{Re} f \le |f| \le M$. Elle est donc nulle : $\operatorname{Re} f = M$ sur le cercle.
4. Comme $|f| \le M$, la partie imaginaire est nulle aussi. Donc $f = M$ sur le cercle, et cela pour tout $r$ assez petit.
5. $f$ est constante sur un disque, donc sur $\Omega$ par prolongement analytique.
6. **Second point.** $|f|$ atteint son maximum sur le compact $\overline{\Omega}$. Si c'est en un point de $\Omega$, $f$ est constante sur $\Omega$, donc sur $\overline{\Omega}$ par continuité. Le bord n'est pas vide, car $\Omega$ est borné : le maximum y est atteint aussi.
:::

:::exemple
Soit $f(z) = z^2 + 2$ sur le disque unité fermé. Le maximum de $|f|$ se cherche seulement sur le cercle : $|z^2 + 2| \le |z|^2 + 2 = 3$, avec égalité pour $z = \pm 1$. Il vaut $3$.
:::

:::attention
Le **minimum** de $|f|$ peut être atteint à l'intérieur : c'est le cas pour $f(z) = z$, dont le module est nul en $0$. Et sur un ouvert non borné, $|f|$ peut dépasser ses valeurs du bord : $e^z$ est de module $1$ sur l'axe imaginaire, mais n'est pas bornée sur le demi-plan $\operatorname{Re}(z) > 0$.
:::

:::question $f$ est entière et $f\left(\frac{1}{n}\right) = \frac{1}{n^2}$ pour tout entier $n \ge 1$. Que vaut $f(3i)$ ?
$f$ et $z \mapsto z^2$ sont égales aux points $\frac{1}{n}$, qui s'accumulent en $0 \in \mathbb{C}$. Donc $f(z) = z^2$ pour tout $z$, et $f(3i) = -9$.
:::`
      },
      {
        title: r`9. Singularités isolées et séries de Laurent`,
        content: r`Que se passe-t-il près d'un point où $f$ n'est pas définie ? On suppose ici $a \in \Omega$ et $f$ holomorphe sur $\Omega \setminus \{a\}$. On dit que $a$ est une **singularité isolée** de $f$.

Près de $a$, une série entière ne suffit plus. On autorise les puissances **négatives** de $z - a$.

:::theoreme Développement de Laurent (admis)
Soit $f$ holomorphe sur la couronne $\{z \mid r_1 < |z - a| < r_2\}$, avec $0 \le r_1 < r_2 \le +\infty$. Il existe une unique famille $(a_n)_{n \in \mathbb{Z}}$ telle que, sur cette couronne,
$$f(z) = \sum_{n = 0}^{+\infty} a_n(z - a)^n + \sum_{n = 1}^{+\infty} \frac{a_{-n}}{(z - a)^n}.$$
La convergence est normale sur tout compact de la couronne. Pour $r_1 < r < r_2$ et $n \in \mathbb{Z}$ :
$$a_n = \frac{1}{2i\pi}\int_{C(a, r)} \frac{f(w)}{(w - a)^{n+1}}\,dw.$$
:::

La démonstration ressemble à celle de la partie 7 : on applique une formule de Cauchy entre deux cercles. Sur le petit cercle, on développe en puissances de $\frac{w - a}{z - a}$.

Près d'une singularité isolée, on prend $r_1 = 0$. La somme des puissances négatives s'appelle la **partie principale** de $f$ en $a$.

:::definition Trois sortes de singularités
• $a$ est **effaçable** (ou éliminable) si la partie principale est nulle : $f$ se prolonge en une fonction holomorphe en $a$.
• $a$ est un **pôle d'ordre $m \ge 1$** si $a_{-m} \neq 0$ et $a_{-n} = 0$ pour $n > m$.
• $a$ est **essentielle** si une infinité de coefficients $a_{-n}$ sont non nuls.
:::

:::exemple Un cas de chaque sorte, en $0$
• $\dfrac{e^z - 1}{z} = 1 + \dfrac{z}{2} + \dfrac{z^2}{6} + \cdots$ : singularité effaçable.
• $\dfrac{\cos z}{z^3} = \dfrac{1}{z^3} - \dfrac{1}{2z} + \dfrac{z}{24} - \cdots$ : pôle d'ordre $3$.
• $e^{1/z} = 1 + \dfrac{1}{z} + \dfrac{1}{2z^2} + \dfrac{1}{6z^3} + \cdots$ : singularité essentielle.
:::

On peut aussi reconnaître la singularité au comportement de $\lvert f \rvert$ :

| Quand $z \to a$ | Singularité |
|:---|:---|
| $f$ reste bornée | effaçable |
| $\lvert f(z) \rvert \to +\infty$ | pôle |
| ni l'un, ni l'autre | essentielle |

Ce tableau résulte des deux théorèmes qui terminent cette partie.

:::propriete Reconnaître un pôle
$a$ est un pôle d'ordre $m$ de $f$ si et seulement si $f(z) = \dfrac{g(z)}{(z - a)^m}$ près de $a$, avec $g$ holomorphe en $a$ et $g(a) \neq 0$.
:::

Soit $u$ et $v$ holomorphes près de $a$, et non identiquement nulles. Pour le quotient $\frac{u}{v}$, on compare l'ordre $p$ du zéro de $u$ en $a$ et l'ordre $q$ du zéro de $v$ en $a$. L'ordre est $0$ si la fonction ne s'annule pas en $a$. Si $q > p$, alors $a$ est un pôle d'ordre $q - p$. Si $q \le p$, la singularité est effaçable.

:::theoreme Théorème de Riemann
Si $f$ est **bornée** près de $a$, la singularité $a$ est effaçable.
:::

:::demonstration
1. On pose $h(z) = (z - a)^2f(z)$ pour $z \neq a$, et $h(a) = 0$.
2. $\dfrac{h(z) - h(a)}{z - a} = (z - a)f(z) \to 0$, car $f$ est bornée. Donc $h$ est holomorphe aussi en $a$, et $h'(a) = 0$.
3. Son développement en $a$ commence donc au degré $2$ : $h(z) = \sum\limits_{n \ge 2} c_n(z - a)^n$.
4. En divisant par $(z - a)^2$ : $f(z) = \sum\limits_{n \ge 2} c_n(z - a)^{n-2}$. Cette série prolonge $f$ en $a$.
:::

:::theoreme Théorème de Casorati-Weierstrass
Si $a$ est une singularité **essentielle**, alors, aussi près que l'on veut de $a$, $f$ prend des valeurs aussi proches que l'on veut de n'importe quel nombre complexe. Autrement dit, pour tout $r > 0$ tel que $D(a, r) \subset \Omega$, l'ensemble $f\left(D(a, r) \setminus \{a\}\right)$ est dense dans $\mathbb{C}$.
:::

:::demonstration
1. On suppose le contraire : il existe $b \in \mathbb{C}$, $\delta > 0$ et un disque de centre $a$ tels que $|f(z) - b| \ge \delta$ sur ce disque privé de $a$.
2. Alors $k = \dfrac{1}{f - b}$ est holomorphe et bornée par $\frac{1}{\delta}$ près de $a$. D'après le théorème de Riemann, elle se prolonge en $a$.
3. Or $f = b + \dfrac{1}{k}$. Si $k(a) \neq 0$, $f$ se prolonge en $a$. Si $k(a) = 0$, $a$ est un pôle de $f$. Dans les deux cas, $a$ n'est pas essentielle : contradiction.
:::

:::question Quel est l'ordre du pôle $0$ de $\frac{1 - \cos z}{z^5}$ ?
$1 - \cos z = \frac{z^2}{2} - \frac{z^4}{24} + \cdots$ a un zéro d'ordre $2$, et $z^5$ un zéro d'ordre $5$. Le pôle est d'ordre $5 - 2 = 3$.
:::`
      },
      {
        title: r`10. Le théorème des résidus`,
        content: r`Intégrons terme à terme un développement de Laurent sur un petit cercle autour de $a$. D'après le calcul fondamental de la partie 4, **un seul terme survit** : celui en $\frac{1}{z - a}$.

:::definition Résidu
Le **résidu** de $f$ en $a$, noté $\operatorname{Res}(f, a)$, est le coefficient $a_{-1}$ de $\dfrac{1}{z - a}$ dans son développement de Laurent en $a$.
:::

:::theoreme Théorème des résidus
Soit $\Omega$ un ouvert **étoilé**, $S = \{s_1, \dots, s_k\}$ une partie finie de $\Omega$ et $f$ holomorphe sur $\Omega \setminus S$. Pour tout lacet $\gamma$ de $\Omega$ qui ne passe par aucun point de $S$ :
$$\int_\gamma f(z)\,dz = 2i\pi\sum_{j=1}^{k} \operatorname{Ind}_\gamma(s_j)\operatorname{Res}(f, s_j).$$
:::

<svg class="geo-svg-figure" viewBox="0 0 400 205" width="400" height="205" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un contour bleu γ entoure deux points s1 et s2 ; un troisième point s3 est à l'extérieur. Autour de s1 et de s2, deux petits cercles verts tournent dans le même sens que γ." xmlns="http://www.w3.org/2000/svg"><path d="M305 105 L304.6 97.8 L303.3 90.7 L301.1 83.6 L298.1 76.8 L294.3 70.1 L289.7 63.8 L284.4 57.8 L278.3 52.1 L271.5 46.9 L264 42.1 L255.9 37.8 L247.3 34 L238.1 30.7 L228.6 28 L218.6 25.8 L208.3 24.1 L197.7 23 L186.9 22.5 L176 22.5 L165 23 L154 24 L143.1 25.5 L132.3 27.5 L121.7 29.9 L111.4 32.7 L101.4 35.9 L91.9 39.5 L82.7 43.3 L74.1 47.5 L66 51.9 L58.5 56.6 L51.7 61.5 L45.6 66.5 L40.3 71.8 L35.7 77.1 L31.9 82.6 L28.9 88.1 L26.7 93.7 L25.4 99.3 L25 105 L25.4 110.7 L26.7 116.3 L28.9 121.9 L31.9 127.4 L35.7 132.9 L40.3 138.2 L45.6 143.5 L51.7 148.5 L58.5 153.4 L66 158.1 L74.1 162.5 L82.7 166.7 L91.9 170.5 L101.4 174.1 L111.4 177.3 L121.7 180.1 L132.3 182.5 L143.1 184.5 L154 186 L165 187 L176 187.5 L186.9 187.5 L197.7 187 L208.3 185.9 L218.6 184.2 L228.6 182 L238.1 179.3 L247.3 176 L255.9 172.2 L264 167.9 L271.5 163.1 L278.3 157.9 L284.4 152.2 L289.7 146.2 L294.3 139.9 L298.1 133.2 L301.1 126.4 L303.3 119.3 L304.6 112.2 L305 105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><polygon points="223.5,26.9 233.5,35.3 236.2,24.3" fill="var(--fig-bleu, #2563eb)"/><circle cx="110" cy="90" r="26" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2"/><polygon points="104,64.4 114,69 113.8,59.4" fill="var(--fig-vert, #047857)"/><line x1="105.5" y1="85.5" x2="114.5" y2="94.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="105.5" y1="94.5" x2="114.5" y2="85.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="148" y="76" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">s₁</text><circle cx="215" cy="120" r="26" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2"/><polygon points="209,94.4 219,99 218.8,89.4" fill="var(--fig-vert, #047857)"/><line x1="210.5" y1="115.5" x2="219.5" y2="124.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="210.5" y1="124.5" x2="219.5" y2="115.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="253" y="106" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">s₂</text><line x1="350.5" y1="65.5" x2="359.5" y2="74.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="350.5" y1="74.5" x2="359.5" y2="65.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="355" y="56" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">s₃</text><text x="58" y="30" font-family="system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="var(--fig-bleu, #2563eb)">γ</text></svg>

Sur la figure, l'intégrale de $f$ sur $\gamma$ est la somme des intégrales sur les deux petits cercles : $2i\pi\left(\operatorname{Res}(f, s_1) + \operatorname{Res}(f, s_2)\right)$. Le point $s_3$, à l'extérieur, ne compte pas.

:::demonstration
1. Soit $p_j(z) = \sum\limits_{n \ge 1} \dfrac{c_{j,n}}{(z - s_j)^n}$ la partie principale de $f$ en $s_j$. C'est une série entière en $\dfrac{1}{z - s_j}$. Elle converge pour $z$ aussi proche de $s_j$ qu'on veut, donc son rayon de convergence est infini. Elle converge ainsi pour tout $z \neq s_j$, normalement dès que $|z - s_j| \ge \rho > 0$. Donc $p_j$ est holomorphe hors de $s_j$.
2. Soit $h = f - p_1 - \dots - p_k$. Près de $s_j$, on a retiré la partie principale de $f$, et les autres $p_i$ sont holomorphes : $h$ n'a plus que des singularités effaçables. Elle se prolonge en une fonction holomorphe sur $\Omega$, qui est étoilé. Le théorème de Cauchy donne $\displaystyle\int_\gamma h(z)\,dz = 0$.
3. Donc $\displaystyle\int_\gamma f(z)\,dz = \sum_{j=1}^k \int_\gamma p_j(z)\,dz$.
4. $\gamma$ reste à une distance strictement positive de $s_j$. On intègre donc $p_j$ terme à terme.
5. Pour $n \ge 2$, $\dfrac{1}{(z - s_j)^n}$ a une primitive hors de $s_j$ : son intégrale sur $\gamma$ est nulle. Il ne reste que $n = 1$ : $\displaystyle\int_\gamma p_j(z)\,dz = c_{j,1} \times 2i\pi\operatorname{Ind}_\gamma(s_j)$, et $c_{j,1} = \operatorname{Res}(f, s_j)$.
:::

:::propriete Calculer un résidu
• **Pôle simple** : $\operatorname{Res}(f, a) = \lim\limits_{z \to a}(z - a)f(z)$.
• **Quotient** $f = \dfrac{u}{v}$, avec $u$ et $v$ holomorphes près de $a$, $v(a) = 0$ et $v'(a) \neq 0$ : $\operatorname{Res}(f, a) = \dfrac{u(a)}{v'(a)}$.
• **Pôle d'ordre $m$** : on pose $g(z) = (z - a)^mf(z)$, prolongée en $a$. Alors $\operatorname{Res}(f, a) = \dfrac{g^{(m-1)}(a)}{(m - 1)!}$.
• **Singularité essentielle** : on lit le coefficient dans le développement de Laurent.
:::

:::demonstration
1. **Pôle d'ordre $m$.** $g$ est holomorphe en $a$ : $g(z) = \sum\limits_{n \ge 0} b_n(z - a)^n$. Dans $f(z) = \frac{g(z)}{(z - a)^m}$, le coefficient de $\frac{1}{z - a}$ est $b_{m-1} = \dfrac{g^{(m-1)}(a)}{(m-1)!}$.
2. **Pôle simple.** C'est le cas $m = 1$ : le résidu est $g(a)$.
3. **Quotient.** $(z - a)\dfrac{u(z)}{v(z)} = \dfrac{u(z)}{\frac{v(z) - v(a)}{z - a}} \to \dfrac{u(a)}{v'(a)}$.
:::

:::exemple
Soit $f(z) = \dfrac{z + 1}{z^2(z - 2)}$, avec un pôle double en $0$ et un pôle simple en $2$.

• En $2$ : $\operatorname{Res}(f, 2) = \dfrac{2 + 1}{2^2} = \dfrac{3}{4}$.
• En $0$ : $g(z) = \dfrac{z + 1}{z - 2}$ et $g'(z) = \dfrac{-3}{(z - 2)^2}$, donc $\operatorname{Res}(f, 0) = g'(0) = -\dfrac{3}{4}$.

Ainsi $\displaystyle\int_{C(0, 1)} f = 2i\pi \times \left(-\frac{3}{4}\right) = -\frac{3i\pi}{2}$, car seul $0$ est dans le disque. Et $\displaystyle\int_{C(0, 3)} f = 2i\pi\left(\frac{3}{4} - \frac{3}{4}\right) = 0$.
:::

:::attention
La formule $\frac{u(a)}{v'(a)}$ ne vaut que pour un pôle **simple**. Et avant tout calcul, il faut trier : quels pôles sont à l'intérieur du contour ?
:::

:::question Que vaut l'intégrale de $\frac{\cos z}{z^3}$ sur le cercle unité parcouru dans le sens des aiguilles d'une montre ?
Le résidu en $0$ est le coefficient de $\frac{1}{z}$, soit $-\frac{1}{2}$ (partie 9). L'indice est $-1$. L'intégrale vaut $2i\pi \times (-1) \times \left(-\frac{1}{2}\right) = i\pi$.
:::`
      },
      {
        title: r`11. Calculer une intégrale réelle : choisir le contour`,
        content: r`:::idee
On ferme le chemin réel par une courbe dans le plan complexe. L'intégrale sur le contour fermé se calcule avec les résidus. Il faut ensuite montrer que la partie ajoutée tend vers $0$, ou la relier à l'intégrale cherchée.
:::

**Fractions rationnelles sur $\mathbb{R}$.** Le contour est un segment $[-R, R]$ complété par un demi-cercle $C_R$.

<svg class="geo-svg-figure" viewBox="0 0 410 240" width="410" height="240" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Contour formé du segment de −R à R, parcouru vers la droite, et du demi-cercle supérieur C_R de rayon R, parcouru dans le sens direct. Le pôle i est à l'intérieur du contour, le pôle −i est à l'extérieur." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="170" x2="395" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="200" y1="12" x2="200" y2="232" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="60" y1="170" x2="340" y2="170" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><path d="M340 170 L339.8 162.7 L339.2 155.4 L338.3 148.1 L336.9 140.9 L335.2 133.8 L333.1 126.7 L330.7 119.8 L327.9 113.1 L324.7 106.4 L321.2 100 L317.4 93.8 L313.3 87.7 L308.8 81.9 L304 76.3 L299 71 L293.7 66 L288.1 61.2 L282.3 56.7 L276.2 52.6 L270 48.8 L263.6 45.3 L256.9 42.1 L250.2 39.3 L243.3 36.9 L236.2 34.8 L229.1 33.1 L221.9 31.7 L214.6 30.8 L207.3 30.2 L200 30 L192.7 30.2 L185.4 30.8 L178.1 31.7 L170.9 33.1 L163.8 34.8 L156.7 36.9 L149.8 39.3 L143.1 42.1 L136.4 45.3 L130 48.8 L123.8 52.6 L117.7 56.7 L111.9 61.2 L106.3 66 L101 71 L96 76.3 L91.2 81.9 L86.7 87.7 L82.6 93.8 L78.8 100 L75.3 106.4 L72.1 113.1 L69.3 119.8 L66.9 126.7 L64.8 133.8 L63.1 140.9 L61.7 148.1 L60.8 155.4 L60.2 162.7 L60 170" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="3" stroke-linejoin="round"/><polygon points="280,170 268.3,164.3 268.3,175.7" fill="var(--fig-bleu, #2563eb)"/><polygon points="101,71 113.3,66.7 105.3,58.7" fill="var(--fig-rouge, #dc2626)"/><line x1="195.5" y1="110.5" x2="204.5" y2="119.5" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><line x1="195.5" y1="119.5" x2="204.5" y2="110.5" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><text x="214" y="120" font-family="system-ui, sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="var(--fig-vert, #047857)">i</text><line x1="195.5" y1="220.5" x2="204.5" y2="229.5" stroke="var(--text-muted, #64748b)" stroke-width="2.4"/><line x1="195.5" y1="229.5" x2="204.5" y2="220.5" stroke="var(--text-muted, #64748b)" stroke-width="2.4"/><text x="214" y="230" font-family="system-ui, sans-serif" font-size="16" font-weight="700" text-anchor="start" fill="var(--text-muted, #64748b)">−i</text><text x="60" y="190" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">−R</text><text x="340" y="190" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">R</text><text x="318" y="60" font-family="system-ui, sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="var(--fig-rouge, #dc2626)">C</text><text x="328" y="64" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--fig-rouge, #dc2626)">R</text><text x="209" y="188" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">0</text></svg>

:::theoreme
Soit $f = \dfrac{A}{B}$ une fraction rationnelle **sans pôle réel**, avec $\deg B \ge \deg A + 2$. Alors
$$\int_{-\infty}^{+\infty} f(x)\,dx = 2i\pi\sum_{\operatorname{Im}(a) > 0} \operatorname{Res}(f, a).$$
La somme porte sur les pôles du demi-plan supérieur.
:::

:::demonstration
1. La condition sur les degrés donne une constante $K$ telle que $|f(z)| \le \dfrac{K}{|z|^2}$ pour $|z|$ assez grand. L'intégrale converge donc absolument.
2. Pour $R$ assez grand, tous les pôles du demi-plan supérieur sont dans le contour, avec l'indice $1$. Les autres ont l'indice $0$. Le théorème des résidus donne
$$\begin{aligned} &\int_{-R}^R f(x)\,dx + \int_{C_R} f(z)\,dz \\ &\qquad = 2i\pi\sum_{\operatorname{Im}(a) > 0} \operatorname{Res}(f, a). \end{aligned}$$
3. Le demi-cercle a pour longueur $\pi R$ : $\left|\displaystyle\int_{C_R} f(z)\,dz\right| \le \pi R \times \dfrac{K}{R^2} = \dfrac{\pi K}{R} \to 0$. On fait tendre $R$ vers $+\infty$.
:::

:::exemple
Pour $f(z) = \dfrac{1}{1 + z^4}$, les pôles du demi-plan supérieur sont $a_1 = e^{i\pi/4}$ et $a_2 = e^{3i\pi/4}$. Comme $a^4 = -1$, le résidu en $a$ est $\dfrac{1}{4a^3} = \dfrac{a}{4a^4} = -\dfrac{a}{4}$.

Or $a_1 + a_2 = i\sqrt{2}$. Donc $\displaystyle\int_{-\infty}^{+\infty} \frac{dx}{1 + x^4} = 2i\pi \times \left(-\frac{i\sqrt{2}}{4}\right) = \frac{\pi\sqrt{2}}{2}$.
:::

**Avec un cosinus ou un sinus.** On ne prend pas $\cos z$, qui n'est pas borné dans le demi-plan supérieur. On prend $e^{iz}$, car $|e^{iz}| = e^{-\operatorname{Im}(z)} \le 1$ quand $\operatorname{Im}(z) \ge 0$.

:::lemme Lemme de Jordan
Soit $\lambda > 0$ et $f$ continue sur le demi-plan supérieur fermé, sauf peut-être en un nombre fini de points. Si $M(R) = \max\limits_{z \in C_R}|f(z)| \to 0$ quand $R \to +\infty$, alors
$$\int_{C_R} f(z)e^{i\lambda z}\,dz \to 0.$$
:::

:::demonstration
1. Pour $z = Re^{i\theta}$, $|e^{i\lambda z}| = e^{-\lambda R\sin\theta}$. L'intégrale est donc majorée par $M(R)\,R\displaystyle\int_0^\pi e^{-\lambda R\sin\theta}\,d\theta$.
2. Par symétrie, $\displaystyle\int_0^\pi e^{-\lambda R\sin\theta}\,d\theta = 2\int_0^{\pi/2} e^{-\lambda R\sin\theta}\,d\theta$.
3. Sur $\left[0 ; \frac{\pi}{2}\right]$, $\sin$ est concave : sa courbe est au-dessus de sa corde, donc $\sin\theta \ge \dfrac{2\theta}{\pi}$. L'intégrale de l'étape 2 est donc au plus $2\displaystyle\int_0^{\pi/2} e^{-2\lambda R\theta/\pi}\,d\theta = \dfrac{\pi}{\lambda R}\left(1 - e^{-\lambda R}\right) \le \dfrac{\pi}{\lambda R}$.
4. L'intégrale est majorée par $\dfrac{\pi}{\lambda}M(R)$, qui tend vers $0$.
:::

Il suffit donc que $f$ tende vers $0$ à l'infini : pour une fraction rationnelle, $\deg B \ge \deg A + 1$ suffit.

:::exemple
Soit $I = \displaystyle\int_{-\infty}^{+\infty} \frac{x\sin x}{x^2 + 1}\,dx$. On pose $g(z) = \dfrac{ze^{iz}}{z^2 + 1}$. Le seul pôle du demi-plan supérieur est $i$, et $\operatorname{Res}(g, i) = \dfrac{ie^{-1}}{2i} = \dfrac{1}{2e}$.

Le lemme de Jordan s'applique, donc $\displaystyle\lim_{R \to +\infty}\int_{-R}^R g(x)\,dx = \frac{2i\pi}{2e} = \frac{i\pi}{e}$. La partie imaginaire donne $I = \dfrac{\pi}{e}$.

**Pourquoi $I$ converge-t-elle ?** La fonction $\frac{x\sin x}{x^2 + 1}$ est continue et **paire** : son intégrale sur $[-R ; R]$ est le double de celle sur $[0 ; R]$. Puisque la première a une limite, la seconde aussi.
:::

**Fractions rationnelles en $\cos\theta$ et $\sin\theta$ sur $[0 ; 2\pi]$**, dont le dénominateur ne s'annule pas. On pose $z = e^{i\theta}$, qui parcourt le cercle unité :
$$\begin{aligned} \cos\theta &= \frac{1}{2}\left(z + \frac{1}{z}\right), \\ \sin\theta &= \frac{1}{2i}\left(z - \frac{1}{z}\right), \quad d\theta = \frac{dz}{iz}. \end{aligned}$$
Il ne reste qu'à trouver les résidus dans le disque unité.

**Quand il y a un pôle sur le chemin, ou une symétrie de rotation,** on adapte le contour.

<svg class="geo-svg-figure" viewBox="0 0 410 186" width="410" height="186" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux contours. À gauche, un grand demi-cercle supérieur de rayon R ; le segment réel évite 0 par un petit demi-cercle de rayon ε, parcouru dans le sens des aiguilles d'une montre. À droite, un secteur d'angle α : on va de 0 à R sur l'axe réel, puis sur l'arc de cercle, puis on revient à 0 en ligne droite." xmlns="http://www.w3.org/2000/svg"><line x1="6" y1="130" x2="206" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="105" y1="24" x2="105" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="17" y1="130" x2="83" y2="130" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="127" y1="130" x2="193" y2="130" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><path d="M193 130 L192.9 125.4 L192.5 120.8 L191.9 116.2 L191.1 111.7 L190 107.2 L188.7 102.8 L187.2 98.5 L185.4 94.2 L183.4 90 L181.2 86 L178.8 82.1 L176.2 78.3 L173.4 74.6 L170.4 71.1 L167.2 67.8 L163.9 64.6 L160.4 61.6 L156.7 58.8 L152.9 56.2 L149 53.8 L145 51.6 L140.8 49.6 L136.5 47.8 L132.2 46.3 L127.8 45 L123.3 43.9 L118.8 43.1 L114.2 42.5 L109.6 42.1 L105 42 L100.4 42.1 L95.8 42.5 L91.2 43.1 L86.7 43.9 L82.2 45 L77.8 46.3 L73.5 47.8 L69.2 49.6 L65 51.6 L61 53.8 L57.1 56.2 L53.3 58.8 L49.6 61.6 L46.1 64.6 L42.8 67.8 L39.6 71.1 L36.6 74.6 L33.8 78.3 L31.2 82.1 L28.8 86 L26.6 90 L24.6 94.2 L22.8 98.5 L21.3 102.8 L20 107.2 L18.9 111.7 L18.1 116.2 L17.5 120.8 L17.1 125.4 L17 130" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="3" stroke-linejoin="round"/><path d="M83 130 L83 128.8 L83.1 127.7 L83.3 126.6 L83.5 125.4 L83.7 124.3 L84.1 123.2 L84.5 122.1 L84.9 121.1 L85.4 120 L85.9 119 L86.5 118 L87.2 117.1 L87.9 116.2 L88.7 115.3 L89.4 114.4 L90.3 113.7 L91.2 112.9 L92.1 112.2 L93 111.5 L94 110.9 L95 110.4 L96.1 109.9 L97.1 109.5 L98.2 109.1 L99.3 108.7 L100.4 108.5 L101.6 108.3 L102.7 108.1 L103.8 108 L105 108 L106.2 108 L107.3 108.1 L108.4 108.3 L109.6 108.5 L110.7 108.7 L111.8 109.1 L112.9 109.5 L113.9 109.9 L115 110.4 L116 110.9 L117 111.5 L117.9 112.2 L118.8 112.9 L119.7 113.7 L120.6 114.4 L121.3 115.3 L122.1 116.2 L122.8 117.1 L123.5 118 L124.1 119 L124.6 120 L125.1 121.1 L125.5 122.1 L125.9 123.2 L126.3 124.3 L126.5 125.4 L126.7 126.6 L126.9 127.7 L127 128.8 L127 130" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="3" stroke-linejoin="round"/><line x1="101" y1="126" x2="109" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="101" y1="134" x2="109" y2="126" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><polygon points="167,130 156.2,124.8 156.2,135.2" fill="var(--fig-bleu, #2563eb)"/><polygon points="57,130 46.2,124.8 46.2,135.2" fill="var(--fig-bleu, #2563eb)"/><polygon points="42.8,67.8 54.1,63.8 46.7,56.4" fill="var(--fig-rouge, #dc2626)"/><polygon points="108,108 99,103.7 99,112.3" fill="var(--fig-vert, #047857)"/><text x="17" y="149" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">−R</text><text x="193" y="149" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">R</text><text x="129" y="149" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">ε</text><text x="81" y="149" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">−ε</text><text x="105" y="176" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">éviter un pôle réel</text><line x1="228" y1="130" x2="392" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="240" y1="14" x2="240" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="240" y1="130" x2="360" y2="130" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><path d="M360 130 L360 127.9 L359.9 125.8 L359.8 123.7 L359.7 121.6 L359.5 119.5 L359.3 117.5 L359.1 115.4 L358.8 113.3 L358.5 111.2 L358.2 109.2 L357.8 107.1 L357.4 105.1 L356.9 103 L356.4 101 L355.9 98.9 L355.4 96.9 L354.8 94.9 L354.1 92.9 L353.5 90.9 L352.8 89 L352 87 L351.3 85 L350.5 83.1 L349.6 81.2 L348.8 79.3 L347.9 77.4 L346.9 75.5 L346 73.7 L345 71.8 L343.9 70 L342.9 68.2 L341.8 66.4 L340.6 64.6 L339.5 62.9 L338.3 61.2 L337.1 59.5 L335.8 57.8 L334.6 56.1 L333.3 54.5 L331.9 52.9 L330.6 51.3 L329.2 49.7 L327.8 48.2 L326.3 46.6 L324.9 45.1 L323.4 43.7 L321.8 42.2 L320.3 40.8 L318.7 39.4 L317.1 38.1 L315.5 36.7 L313.9 35.4 L312.2 34.2 L310.5 32.9 L308.8 31.7 L307.1 30.5 L305.4 29.4 L303.6 28.2 L301.8 27.1 L300 26.1" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="3" stroke-linejoin="round"/><line x1="240" y1="130" x2="300" y2="26.1" stroke="var(--fig-vert, #047857)" stroke-width="3"/><polygon points="310,130 299.2,124.8 299.2,135.2" fill="var(--fig-bleu, #2563eb)"/><polygon points="341.4,65.9 342.3,77.9 351.4,72.6" fill="var(--fig-rouge, #dc2626)"/><polygon points="265.2,86.4 275.1,79.6 266.1,74.4" fill="var(--fig-vert, #047857)"/><path d="M270 130 L270 129.5 L270 129 L270 128.4 L269.9 127.9 L269.9 127.4 L269.8 126.9 L269.8 126.3 L269.7 125.8 L269.6 125.3 L269.5 124.8 L269.4 124.3 L269.3 123.8 L269.2 123.3 L269.1 122.7 L269 122.2 L268.8 121.7 L268.7 121.2 L268.5 120.7 L268.4 120.2 L268.2 119.7 L268 119.2 L267.8 118.8 L267.6 118.3 L267.4 117.8 L267.2 117.3 L267 116.8 L266.7 116.4 L266.5 115.9 L266.2 115.5 L266 115 L265.7 114.5 L265.4 114.1 L265.2 113.7 L264.9 113.2 L264.6 112.8 L264.3 112.4 L264 111.9 L263.6 111.5 L263.3 111.1 L263 110.7 L262.6 110.3 L262.3 109.9 L261.9 109.5 L261.6 109.2 L261.2 108.8 L260.8 108.4 L260.5 108.1 L260.1 107.7 L259.7 107.4 L259.3 107 L258.9 106.7 L258.5 106.4 L258.1 106 L257.6 105.7 L257.2 105.4 L256.8 105.1 L256.3 104.8 L255.9 104.6 L255.5 104.3 L255 104" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-linejoin="round"/><text x="282" y="116" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">α</text><text x="360" y="149" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">R</text><text x="244" y="149" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="end" fill="var(--text-main, #0f172a)">0</text><text x="315" y="176" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="var(--text-main, #0f172a)">secteur d’angle α</text></svg>

:::lemme Petit demi-cercle autour d'un pôle simple
Soit $a$ un pôle **simple** de $f$, et $c_\varepsilon$ le demi-cercle supérieur de centre $a$ et de rayon $\varepsilon$, parcouru dans le sens **direct**. Alors $\displaystyle\int_{c_\varepsilon} f(z)\,dz \to i\pi\operatorname{Res}(f, a)$ quand $\varepsilon \to 0$.
:::

En effet, $f(z) = \dfrac{\operatorname{Res}(f, a)}{z - a} + h(z)$ avec $h$ bornée près de $a$. Le premier terme donne $\operatorname{Res}(f, a)\displaystyle\int_0^\pi i\,d\theta$, et le second une intégrale majorée par une constante fois $\pi\varepsilon$.

:::exemple L'intégrale de Dirichlet
Avec $f(z) = \dfrac{e^{iz}}{z}$ et le contour de gauche, il n'y a aucun pôle à l'intérieur : l'intégrale totale est nulle. Le grand demi-cercle tend vers $0$ (Jordan). Le petit, parcouru dans le sens indirect, tend vers $-i\pi \times 1$. Donc
$$\int_{\varepsilon < |x| < R} \frac{e^{ix}}{x}\,dx \to i\pi.$$
La fonction $\frac{\sin x}{x}$ se prolonge par continuité en $0$, et elle est paire : on conclut comme dans l'exemple précédent. La partie imaginaire donne $\displaystyle\int_{-\infty}^{+\infty} \frac{\sin x}{x}\,dx = \pi$, et par parité $\displaystyle\int_0^{+\infty} \frac{\sin x}{x}\,dx = \frac{\pi}{2}$.
:::

**Quel contour choisir ?**

| Intégrale | Contour | Pourquoi l'arc disparaît |
|:---|:---|:---|
| $\int_{\mathbb{R}} \frac{A(x)}{B(x)}\,dx$ | demi-cercle | $\deg B \ge \deg A + 2$ |
| $\int_{\mathbb{R}} \frac{A(x)}{B(x)}\,e^{i\lambda x}\,dx$, $\lambda > 0$ | demi-cercle supérieur | lemme de Jordan |
| la même, avec $\lambda < 0$ | demi-cercle inférieur (contour d'indice $-1$) | lemme de Jordan, en posant $w = -z$ |
| $\int_0^{2\pi} F(\cos\theta, \sin\theta)\,d\theta$ | cercle unité | il n'y a pas d'arc à ajouter |
| $\int_0^{+\infty} \frac{dx}{1 + x^n}$ | secteur d'angle $\frac{2\pi}{n}$ | $n \ge 2$ |
| pôle simple réel | demi-cercle évitant le pôle | selon le cas |

:::question Pourquoi le demi-cercle ne convient-il pas pour $\int_0^{+\infty} \frac{dx}{1 + x^3}$ ? Quel contour prendre, et que trouve-t-on ?
La fonction n'est pas paire, et elle a un pôle réel en $-1$. On remarque que $(e^{2i\pi/3}x)^3 = x^3$ : la fonction reprend les mêmes valeurs sur la demi-droite d'angle $\frac{2\pi}{3}$. On prend donc le secteur d'angle $\frac{2\pi}{3}$ : les deux bords donnent la même intégrale, à un facteur près.

**Le calcul.** On note $I$ l'intégrale cherchée et $f(z) = \frac{1}{1 + z^3}$.

• **Arc.** Sa longueur est $\frac{2\pi R}{3}$, et $|1 + z^3| \ge R^3 - 1$ pour $R > 1$. L'intégrale y est donc majorée par $\frac{2\pi R}{3(R^3 - 1)}$, qui tend vers $0$.
• **Retour vers $0$.** $z = e^{2i\pi/3}x$ et $dz = e^{2i\pi/3}\,dx$, où $x$ décroît de $R$ à $0$ : l'intégrale tend vers $-e^{2i\pi/3}I$.
• **Résidu.** Le seul pôle dans le secteur est $a = e^{i\pi/3}$. Comme $a^3 = -1$, son résidu est $\frac{1}{3a^2} = \frac{a}{3a^3} = -\frac{a}{3}$.

Le théorème des résidus donne, à la limite : $\left(1 - e^{2i\pi/3}\right)I = 2i\pi \times \left(-\frac{a}{3}\right) = -\frac{2i\pi}{3}e^{i\pi/3}$. Or $1 - e^{2i\pi/3} = e^{i\pi/3}\left(e^{-i\pi/3} - e^{i\pi/3}\right) = -2i\sin\left(\frac{\pi}{3}\right)e^{i\pi/3}$. On simplifie : $I = \frac{\pi}{3\sin(\pi/3)} = \frac{2\pi\sqrt{3}}{9}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Retrouver une fonction holomorphe à partir de sa partie réelle',
        example: r`Trouver les fonctions entières $f$ de partie réelle $P(x, y) = x^2 - y^2 + 3y$.`,
        steps: [
          r`**Écrire les conditions de Cauchy-Riemann.** On cherche $Q$ telle que $\dfrac{\partial Q}{\partial y} = \dfrac{\partial P}{\partial x} = 2x$ et $\dfrac{\partial Q}{\partial x} = -\dfrac{\partial P}{\partial y} = 2y - 3$.`,
          r`**Intégrer la première.** En $y$, à $x$ fixé : $Q(x, y) = 2xy + \varphi(x)$, où $\varphi$ ne dépend que de $x$.`,
          r`**Reporter dans la seconde.** $2y + \varphi'(x) = 2y - 3$, donc $\varphi'(x) = -3$ et $\varphi(x) = -3x + c$, avec $c \in \mathbb{R}$.`,
          r`**Revenir à $z$.** $f = x^2 - y^2 + 3y + i(2xy - 3x + c)$. On reconnaît $z^2 = x^2 - y^2 + 2ixy$ et $-3iz = 3y - 3ix$. Donc $f(z) = z^2 - 3iz + ic$.`,
          r`**Contrôle.** $f$ est un polynôme en $z$, donc entière. Pour $z = i$ : $f(i) = -1 + 3 + ic$, de partie réelle $2 = P(0, 1)$.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale sur un cercle avec la formule de Cauchy',
        example: r`Calculer $I = \displaystyle\int_{C(0, 2)} \frac{\cos(\pi z)}{(z - 1)^2(z + 3)}\,dz$.`,
        steps: [
          r`**Placer les points singuliers.** $1$ est dans le disque de rayon $2$. $-3$ est à l'extérieur.`,
          r`**Isoler la partie holomorphe.** On pose $f(z) = \dfrac{\cos(\pi z)}{z + 3}$, holomorphe sur $D(0, 3)$, qui contient le disque fermé. Alors $I = \displaystyle\int_{C(0, 2)} \frac{f(z)}{(z - 1)^2}\,dz$.`,
          r`**Reconnaître la formule.** L'exposant est $n + 1 = 2$, donc $n = 1$ et $I = 2i\pi f'(1)$.`,
          r`**Dériver.** $f'(z) = \dfrac{-\pi\sin(\pi z)(z + 3) - \cos(\pi z)}{(z + 3)^2}$, donc $f'(1) = \dfrac{0 + 1}{16} = \dfrac{1}{16}$.`,
          r`**Conclusion.** $I = \dfrac{2i\pi}{16} = \dfrac{i\pi}{8}$. Contrôle de $f'(1)$ : on dérive l'égalité $(z + 3)f(z) = \cos(\pi z)$, puis on prend $z = 1$. On obtient $4f'(1) + f(1) = 0$, avec $f(1) = -\dfrac{1}{4}$ : c'est bien $f'(1) = \dfrac{1}{16}$.`
        ]
      },
      {
        title: 'Méthode : Développer en série de Laurent dans une couronne',
        example: r`Développer $f(z) = \dfrac{1}{(z - 1)(z - 2)}$ sur la couronne $1 < |z| < 2$, puis sur $|z| > 2$.`,
        steps: [
          r`**Décomposer en éléments simples.** $f(z) = \dfrac{1}{z - 2} - \dfrac{1}{z - 1}$.`,
          r`**Règle.** On met en facteur le terme **le plus grand** en module, pour obtenir une série géométrique de raison plus petite que $1$.`,
          r`**Terme $\frac{1}{z - 2}$ quand $|z| < 2$.** $\dfrac{1}{z - 2} = -\dfrac{1}{2} \times \dfrac{1}{1 - \frac{z}{2}} = -\displaystyle\sum_{n \ge 0} \frac{z^n}{2^{n+1}}$.`,
          r`**Terme $\frac{1}{z - 1}$ quand $|z| > 1$.** $\dfrac{1}{z - 1} = \dfrac{1}{z} \times \dfrac{1}{1 - \frac{1}{z}} = \displaystyle\sum_{n \ge 1} \frac{1}{z^n}$.`,
          r`**Couronne $1 < |z| < 2$.** $f(z) = -\displaystyle\sum_{n \ge 0} \frac{z^n}{2^{n+1}} - \sum_{n \ge 1} \frac{1}{z^n}$.`,
          r`**Extérieur $|z| > 2$.** Cette fois $\dfrac{1}{z - 2} = \displaystyle\sum_{n \ge 1} \frac{2^{n-1}}{z^n}$, donc $f(z) = \displaystyle\sum_{n \ge 2} \frac{2^{n-1} - 1}{z^n}$. Le terme $n = 1$ est nul.`,
          r`**Contrôle.** À l'infini, $f(z) \sim \dfrac{1}{z^2}$ : la seconde série commence bien par $\dfrac{1}{z^2}$. **Un développement n'a de sens que si l'on précise la couronne.**`
        ]
      },
      {
        title: 'Méthode : Déterminer une singularité et calculer un résidu',
        example: r`Étudier en $0$ les fonctions $f(z) = \dfrac{z}{\sin z}$, $g(z) = \dfrac{e^z}{z\sin z}$ et $h(z) = z^3e^{2/z}$.`,
        steps: [
          r`**Comparer les ordres des zéros.** $\sin z$ a un zéro simple en $0$. Pour $f$, numérateur et dénominateur ont le même ordre : la singularité est effaçable et $\operatorname{Res}(f, 0) = 0$.`,
          r`**Repérer un pôle multiple.** $z\sin z$ a un zéro d'ordre $2$ en $0$, et $e^0 \neq 0$ : $g$ a un pôle d'ordre $2$.`,
          r`**Faire un développement limité.** $z\sin z = z^2\left(1 - \dfrac{z^2}{6} + \cdots\right)$, donc $g(z) = \dfrac{1}{z^2}(1 + z + \cdots)(1 + \cdots) = \dfrac{1}{z^2} + \dfrac{1}{z} + \cdots$. Ainsi $\operatorname{Res}(g, 0) = 1$.`,
          r`**Traiter une singularité essentielle.** $h(z) = \displaystyle\sum_{n \ge 0} \frac{2^n}{n!}z^{3-n}$ contient une infinité de puissances négatives. Aucune formule de dérivation ne s'applique.`,
          r`**Lire le bon coefficient.** $z^{3-n} = z^{-1}$ pour $n = 4$. Donc $\operatorname{Res}(h, 0) = \dfrac{2^4}{4!} = \dfrac{2}{3}$.`,
          r`**Contrôle.** Une fonction paire a un résidu nul en $0$ : c'est le cas de $f$. Ni $g$ ni $h$ ne sont paires.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'intégrale d\'une fraction rationnelle sur ℝ',
        example: r`Calculer $I = \displaystyle\int_{-\infty}^{+\infty} \frac{dx}{(x^2 + 1)(x^2 + 4)}$.`,
        steps: [
          r`**Vérifier les hypothèses.** Aucun pôle réel, et $\deg B = 4 \ge 0 + 2$. L'intégrale converge et le théorème s'applique.`,
          r`**Garder les pôles du demi-plan supérieur.** Les pôles sont $\pm i$ et $\pm 2i$. On garde $i$ et $2i$, qui sont simples.`,
          r`**Calculer les résidus.** En $i$ : $\dfrac{1}{(i + i)(i^2 + 4)} = \dfrac{1}{2i \times 3} = \dfrac{1}{6i}$. En $2i$ : $\dfrac{1}{((2i)^2 + 1)(2i + 2i)} = \dfrac{1}{-3 \times 4i} = -\dfrac{1}{12i}$.`,
          r`**Conclure.** $I = 2i\pi\left(\dfrac{1}{6i} - \dfrac{1}{12i}\right) = 2\pi \times \dfrac{1}{12} = \dfrac{\pi}{6}$.`,
          r`**Contrôle.** Le résultat est réel et positif. Il est inférieur à $\dfrac{1}{4}\displaystyle\int_{-\infty}^{+\infty} \frac{dx}{x^2 + 1} = \frac{\pi}{4}$, comme il se doit.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale avec cos(λx) ou sin(λx)',
        example: r`Calculer $I = \displaystyle\int_{-\infty}^{+\infty} \frac{\cos(2x)}{x^2 + 9}\,dx$.`,
        steps: [
          r`**Remplacer le cosinus par une exponentielle.** $I = \operatorname{Re}\displaystyle\int_{-\infty}^{+\infty} g(x)\,dx$ avec $g(z) = \dfrac{e^{2iz}}{z^2 + 9}$. Ici $\lambda = 2 > 0$ : on ferme par le demi-cercle **supérieur**.`,
          r`**Traiter l'arc.** $\dfrac{1}{z^2 + 9} \to 0$ quand $|z| \to +\infty$ : le lemme de Jordan montre que l'intégrale sur $C_R$ tend vers $0$.`,
          r`**Calculer le résidu.** Seul $3i$ est dans le demi-plan supérieur : $\operatorname{Res}(g, 3i) = \dfrac{e^{2i \times 3i}}{2 \times 3i} = \dfrac{e^{-6}}{6i}$.`,
          r`**Conclure.** $\displaystyle\int_{-\infty}^{+\infty} g(x)\,dx = 2i\pi \times \dfrac{e^{-6}}{6i} = \dfrac{\pi e^{-6}}{3}$. Ce nombre est réel, donc $I = \dfrac{\pi e^{-6}}{3}$.`,
          r`**Contrôle.** $|I|$ doit être inférieur à $\displaystyle\int_{-\infty}^{+\infty} \frac{dx}{x^2 + 9} = \frac{\pi}{3}$ : c'est vrai, car $e^{-6} < 1$.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale trigonométrique sur un cercle',
        example: r`Calculer $I = \displaystyle\int_0^{2\pi} \frac{d\theta}{5 + 4\cos\theta}$.`,
        steps: [
          r`**Poser $z = e^{i\theta}$.** $\cos\theta = \dfrac{1}{2}\left(z + \dfrac{1}{z}\right)$ et $d\theta = \dfrac{dz}{iz}$. L'intégrale devient une intégrale sur le cercle $C(0, 1)$.`,
          r`**Simplifier.** $I = \displaystyle\int_{C(0, 1)} \frac{1}{5 + 2z + \frac{2}{z}} \times \frac{dz}{iz} = \int_{C(0, 1)} \frac{dz}{i(2z^2 + 5z + 2)}$.`,
          r`**Chercher les pôles.** $2z^2 + 5z + 2 = (2z + 1)(z + 2)$ : les racines sont $-\dfrac{1}{2}$ et $-2$. Seul $-\dfrac{1}{2}$ est dans le disque unité.`,
          r`**Calculer le résidu.** Avec $\dfrac{u(a)}{v'(a)}$ : $\dfrac{1}{i\left(4 \times \left(-\frac{1}{2}\right) + 5\right)} = \dfrac{1}{3i}$.`,
          r`**Conclure.** $I = 2i\pi \times \dfrac{1}{3i} = \dfrac{2\pi}{3}$.`,
          r`**Contrôle.** $\dfrac{1}{5 + 4\cos\theta}$ est comprise entre $\dfrac{1}{9}$ et $1$, donc $I$ est entre $\dfrac{2\pi}{9}$ et $2\pi$.`
        ]
      }
    ],
    traps: [
      r`Une formule qui contient $\overline{z}$, $|z|$, $\operatorname{Re}(z)$ ou $\operatorname{Im}(z)$ n'est en général pas holomorphe. Il faut le vérifier avec les conditions de Cauchy-Riemann.`,
      r`Dérivable en un point ne suffit pas : une fonction holomorphe est dérivable en tout point d'un **ouvert**.`,
      r`$\operatorname{Log}(zz') = \operatorname{Log}(z) + \operatorname{Log}(z')$ et $\sqrt{zz'} = \sqrt{z}\sqrt{z'}$ peuvent être fausses. L'argument principal est toujours dans $]-\pi ; \pi[$.`,
      r`Le théorème de Cauchy demande un ouvert sans trou (étoilé ici). Une fonction holomorphe sur $\mathbb{C}^*$ peut avoir une intégrale non nulle sur un lacet qui entoure $0$.`,
      r`Dans le principe des zéros isolés, l'ouvert doit être **connexe** et le point d'accumulation doit être **dans** l'ouvert.`,
      r`Un développement de Laurent dépend de la couronne. Le résidu en $a$ se lit seulement dans le développement valable **près de $a$**, pour $0 < |z - a| < r_2$.`,
      r`La formule $\frac{u(a)}{v'(a)}$ est réservée aux pôles simples. Pour un pôle double, il faut dériver ou faire un développement limité.`,
      r`On n'intègre pas $\cos z$ ou $\sin z$ sur un grand demi-cercle : ces fonctions n'y sont pas bornées. On prend $e^{i\lambda z}$, avec le demi-cercle supérieur si $\lambda > 0$ et inférieur si $\lambda < 0$.`,
      r`Avec le demi-cercle inférieur, le contour est parcouru dans le sens indirect : l'indice est $-1$, et il faut un signe moins devant $2i\pi$.`
    ],
    recap: [
      r`$f = P + iQ$ est holomorphe sur $\Omega$ si et seulement si, en tout point de $\Omega$, $P$ et $Q$ sont différentiables avec $\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y}$ et $\frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}$.`,
      r`$\operatorname{Log}(re^{i\theta}) = \ln r + i\theta$ avec $\theta \in {]-\pi ; \pi[}$ : holomorphe sur $\mathbb{C} \setminus \mathbb{R}_-$, de dérivée $\frac{1}{z}$.`,
      r`$\left|\int_\gamma f\right| \le$ longueur de $\gamma$ $\times \max_\gamma|f|$, et $\int_{C(a, r)} (z - a)^n\,dz = 2i\pi$ si $n = -1$, $0$ sinon.`,
      r`Théorème de Cauchy : sur un ouvert étoilé, l'intégrale d'une fonction holomorphe sur un lacet est nulle.`,
      r`Formule de Cauchy : si $f$ est holomorphe sur un ouvert qui contient $\overline{D}(a, r)$, $\int_{C(a, r)} \frac{f(w)}{(w - z)^{n+1}}\,dw = 2i\pi\frac{f^{(n)}(z)}{n!}$ pour $z \in D(a, r)$. Donc holomorphe équivaut à analytique.`,
      r`Liouville : entière et bornée donc constante. Maximum : $|f|$ n'a pas de maximum local, sauf si $f$ est constante (ouvert connexe).`,
      r`Sur un ouvert connexe, deux fonctions holomorphes égales sur un ensemble qui a un point d'accumulation dans l'ouvert sont égales partout.`,
      r`Résidu : coefficient de $\frac{1}{z - a}$. Pôle simple de $\frac{u}{v}$ : $\frac{u(a)}{v'(a)}$. Pôle d'ordre $m$ : $\frac{g^{(m-1)}(a)}{(m-1)!}$ avec $g(z) = (z - a)^mf(z)$.`,
      r`Théorème des résidus : si $f$ est holomorphe sur un ouvert étoilé privé d'un nombre fini de points $a$, et si le lacet $\gamma$ évite ces points, $\int_\gamma f = 2i\pi\sum_a \operatorname{Ind}_\gamma(a)\operatorname{Res}(f, a)$.`
    ],
    flashcards: [
      { q: r`Quelle est la définition d'une fonction holomorphe sur un ouvert $\Omega$ ?`, a: r`Pour tout $z_0 \in \Omega$, le quotient $\frac{f(z_0 + h) - f(z_0)}{h}$ a une limite quand $h \to 0$ dans $\mathbb{C}^*$.` },
      { q: r`Écrire les conditions de Cauchy-Riemann pour $f = P + iQ$.`, a: r`$\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y}$ et $\frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}$, avec $P$ et $Q$ différentiables.` },
      { q: r`Pourquoi $z \mapsto \overline{z}$ n'est-elle dérivable en aucun point ?`, a: r`Le quotient $\frac{\overline{h}}{h}$ vaut $1$ pour $h$ réel et $-1$ pour $h$ imaginaire pur.` },
      { q: r`Que vaut $\int_{C(a, r)} \frac{dz}{(z - a)^n}$ pour $n \in \mathbb{Z}$ ?`, a: r`$2i\pi$ si $n = 1$, et $0$ sinon.` },
      { q: r`Énoncer le théorème de Cauchy.`, a: r`Si $f$ est holomorphe sur un ouvert étoilé $\Omega$, son intégrale sur tout lacet de $\Omega$ est nulle, et $f$ a une primitive.` },
      { q: r`Énoncer la formule de Cauchy sur un cercle.`, a: r`Si $f$ est holomorphe sur $\Omega$, si $\overline{D}(a, r) \subset \Omega$ et si $|z - a| < r$ : $f(z) = \frac{1}{2i\pi}\int_{C(a, r)} \frac{f(w)}{w - z}\,dw$.` },
      { q: r`Énoncer les inégalités de Cauchy.`, a: r`Si $f$ est holomorphe sur un ouvert qui contient $\overline{D}(a, r)$, et si $|f| \le M$ sur $C(a, r)$, alors $\frac{|f^{(n)}(a)|}{n!} \le \frac{M}{r^n}$.` },
      { q: r`Énoncer le théorème de Liouville.`, a: r`Une fonction entière et bornée sur $\mathbb{C}$ est constante.` },
      { q: r`Énoncer le principe du prolongement analytique.`, a: r`Deux fonctions holomorphes sur un ouvert connexe $\Omega$, égales sur un ensemble qui a un point d'accumulation dans $\Omega$, sont égales sur $\Omega$.` },
      { q: r`Quelles sont les trois sortes de singularités isolées ?`, a: r`Effaçable : $f$ est bornée près du point. Pôle : $|f| \to +\infty$. Essentielle : ni l'un, ni l'autre.` },
      { q: r`Quel est le résidu de $\frac{u}{v}$ en un zéro simple $a$ de $v$ ?`, a: r`$\frac{u(a)}{v'(a)}$, où $u$ et $v$ sont holomorphes près de $a$.` },
      { q: r`Énoncer le théorème des résidus.`, a: r`$\int_\gamma f(z)\,dz = 2i\pi\sum_a \operatorname{Ind}_\gamma(a)\operatorname{Res}(f, a)$, pour $f$ holomorphe sur un ouvert étoilé $\Omega$ privé d'un nombre fini de points $a$, et $\gamma$ un lacet de $\Omega$ qui évite ces points.` },
      { q: r`À quoi sert le lemme de Jordan ?`, a: r`À montrer que, pour $\lambda > 0$, $\int_{C_R} f(z)e^{i\lambda z}\,dz \to 0$ quand $R \to +\infty$, dès que $f$ tend vers $0$ à l'infini dans le demi-plan supérieur. $C_R$ est le demi-cercle supérieur de centre $0$ et de rayon $R$.` },
      { q: r`Quel changement de variable utiliser pour $\int_0^{2\pi} F(\cos\theta, \sin\theta)\,d\theta$ ?`, a: r`$z = e^{i\theta}$, $\cos\theta = \frac{1}{2}\left(z + \frac{1}{z}\right)$ et $d\theta = \frac{dz}{iz}$.` }
    ]
  };
})();
