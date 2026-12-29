/**
 * Agrégation, chapitre 18 : fonctions holomorphes et méromorphes (programme de l'externe).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-18';

  const COURSE = {
    title: 'AG-18 : Fonctions holomorphes et méromorphes',
    domain: 'Analyse',
    scope: 'externe',
    intro: r`Être dérivable une fois au sens complexe suffit pour l'être indéfiniment, et même pour être somme d'une série entière. Rien de tel sur $\mathbb{R}$ : la dérivabilité complexe est une hypothèse très forte.

**Les conséquences à maîtriser :** une fonction holomorphe est déterminée par ses valeurs sur un tout petit ensemble, son module n'a pas de maximum local, et une intégrale le long d'un contour se calcule en lisant quelques coefficients, les **résidus**.`,
    prerequis: [
      { id: 'L3-SER', pour: r`séries entières et fonctions analytiques` },
      { id: 'agreg-12', pour: r`connexité et compacité` },
      { id: 'agreg-14', pour: r`convergence normale, propriétés de la somme d'une série entière` },
      { id: 'agreg-17', pour: r`convergence dominée` }
    ],
    objectives: [
      r`Reconnaître une fonction holomorphe et exploiter les conditions de Cauchy-Riemann.`,
      r`Énoncer et utiliser les formules de Cauchy, l'analyticité et les inégalités qui en découlent.`,
      r`Appliquer le principe des zéros isolés, le prolongement analytique et le principe du maximum, avec les bonnes hypothèses de connexité.`,
      r`Classer une singularité isolée, calculer un résidu, et en déduire des intégrales réelles.`,
      r`Étudier une limite ou une somme de fonctions holomorphes, et une fonction définie par une intégrale.`
    ],
    keyPoints: [
      {
        title: '1. Dériver au sens complexe : les conditions de Cauchy-Riemann',
        content: r`Soit $\Omega$ un ouvert de $\mathbb{C}$ et $f : \Omega \to \mathbb{C}$.

:::definition Fonction holomorphe
$f$ est **holomorphe** sur $\Omega$ si, pour tout $z_0 \in \Omega$, le quotient $\dfrac{f(z) - f(z_0)}{z - z_0}$ a une limite, notée $f'(z_0)$, quand $z \to z_0$.
:::

La limite doit être la même quelle que soit la direction d'approche : c'est ce qui rend la condition si forte.

:::theoreme Conditions de Cauchy-Riemann
$f = P + iQ$ est dérivable au sens complexe en $z_0$ si et seulement si elle y est **différentiable** au sens réel et si
$$\frac{\partial f}{\partial y}(z_0) = i\,\frac{\partial f}{\partial x}(z_0),$$
c'est-à-dire $\dfrac{\partial P}{\partial x} = \dfrac{\partial Q}{\partial y}$ et $\dfrac{\partial P}{\partial y} = -\dfrac{\partial Q}{\partial x}$.
:::

:::demonstration
1. $f$ est dérivable au sens complexe en $z_0$, de dérivée $c$, si et seulement si $f(z_0 + h) = f(z_0) + ch + o(h)$.
2. Cela signifie que $f$ est différentiable et que sa différentielle est $h \mapsto ch$, la multiplication par $c$.
3. Une application $\mathbb{R}$-linéaire $L$ est la multiplication par un complexe si et seulement si $L(i) = iL(1)$.
4. Or $L(1) = \frac{\partial f}{\partial x}(z_0)$ et $L(i) = \frac{\partial f}{\partial y}(z_0)$ : c'est la condition annoncée, et $c = \frac{\partial f}{\partial x}(z_0)$.
:::

:::exemple
• $f(z) = z^2 = (x^2 - y^2) + 2ixy$ : $\frac{\partial P}{\partial x} = 2x = \frac{\partial Q}{\partial y}$ et $\frac{\partial P}{\partial y} = -2y = -\frac{\partial Q}{\partial x}$. Elle est holomorphe, et $f'(z) = 2z$.
• $z \mapsto \bar z$ : $P = x$ et $Q = -y$, donc $1 \neq -1$. Elle n'est holomorphe sur aucun ouvert non vide. De même pour $|z|$ et $\operatorname{Re} z$.
:::

:::contre-exemple La différentiabilité ne peut pas être omise
La fonction $f(z) = e^{-1/z^4}$, prolongée par $f(0) = 0$, a des dérivées partielles nulles en $0$ : les égalités y sont vérifiées. Pourtant $f$ n'est pas continue en $0$, car $f(te^{i\pi/4}) = e^{1/t^4} \to +\infty$.
:::

:::propriete Deux conséquences
• Si $f'(z_0) \neq 0$, la différentielle en $z_0$ est une similitude directe : $f$ conserve les angles orientés.
• Si $\Omega$ est **connexe** et si $f' = 0$, $f$ est constante. De même si $f$ est holomorphe et à valeurs réelles.
:::

:::question Pourquoi une fonction holomorphe à valeurs réelles, sur un ouvert connexe, est-elle constante ?
Ici $Q = 0$. Les conditions de Cauchy-Riemann donnent $\frac{\partial P}{\partial x} = \frac{\partial P}{\partial y} = 0$, donc $f' = 0$.
:::`
      },
      {
        title: '2. Séries entières, exponentielle et logarithmes',
        content: r`:::propriete Première source d'exemples
La somme d'une série entière $\sum a_nz^n$ est holomorphe sur son disque ouvert de convergence et se dérive terme à terme. Ainsi $\exp$, $\cos$ et $\sin$ sont **entières**, c'est-à-dire holomorphes sur $\mathbb{C}$.
:::

L'exponentielle est $2i\pi$-périodique : elle n'est pas injective. Définir un logarithme demande donc de faire un choix.

:::definition Détermination du logarithme
Soit $\Omega$ un ouvert connexe de $\mathbb{C}^*$. Une **détermination du logarithme** sur $\Omega$ est une fonction continue $L$ telle que $e^{L(z)} = z$ pour tout $z \in \Omega$.

Elle est alors holomorphe, de dérivée $\frac{1}{z}$. Deux déterminations diffèrent d'une constante de $2i\pi\mathbb{Z}$.
:::

:::exemple Détermination principale
Elle est définie sur $\mathbb{C} \setminus \mathbb{R}_-$ par $\operatorname{Log}(re^{i\theta}) = \ln r + i\theta$, avec $\theta \in {]-\pi ; \pi[}$. Par exemple $\operatorname{Log}(i) = \frac{i\pi}{2}$ et $\operatorname{Log}(1 + i) = \frac12\ln 2 + \frac{i\pi}{4}$.
:::

:::contre-exemple Pas de logarithme sur $\mathbb{C}^*$ entier
Il fournirait une primitive de $\frac1z$ sur $\mathbb{C}^*$. Or l'intégrale de $\frac1z$ sur le cercle unité vaut $2i\pi \neq 0$.
:::

:::attention
$\operatorname{Log}(zz') = \operatorname{Log}z + \operatorname{Log}z'$ n'est vrai qu'à un multiple de $2i\pi$ près. Pour $z = z' = e^{3i\pi/4}$ : $zz' = e^{3i\pi/2} = -i$, donc $\operatorname{Log}(zz') = -\frac{i\pi}{2}$, alors que $\operatorname{Log}z + \operatorname{Log}z' = \frac{3i\pi}{2}$.
:::

**Puissances.** Pour $\alpha \in \mathbb{C}$, on pose $z^\alpha = e^{\alpha L(z)}$ : la valeur dépend de la détermination choisie.`
      },
      {
        title: '3. Intégrer le long d\'un chemin : primitives et indice',
        content: r`:::definition Intégrale le long d'un chemin
Soit $\gamma : [a ; b] \to \Omega$ de classe $\mathcal{C}^1$ par morceaux et $f$ continue sur $\Omega$. On pose
$$\int_\gamma f(z)\,dz = \int_a^b f(\gamma(t))\gamma'(t)\,dt, \qquad \left|\int_\gamma f\right| \leq \operatorname{long}(\gamma)\,\sup_\gamma|f|.$$
:::

:::exemple Le calcul fondamental
Sur le cercle $\gamma(t) = e^{it}$, $0 \leq t \leq 2\pi$, et pour $n \in \mathbb{Z}$ : $\int_\gamma z^n\,dz = \int_0^{2\pi}ie^{i(n + 1)t}\,dt$. Cette intégrale vaut $0$ si $n \neq -1$, et $2i\pi$ si $n = -1$. Toute la théorie des résidus est là.
:::

:::theoreme Primitives
$f$ a une primitive holomorphe sur $\Omega$ si et seulement si $\int_\gamma f = 0$ pour tout chemin **fermé** $\gamma$ dans $\Omega$.

Si $F$ est une primitive, $\int_\gamma f = F(\gamma(b)) - F(\gamma(a))$.
:::

:::definition Indice
Pour $\gamma$ fermé et $z_0 \notin \gamma([a ; b])$, l'indice est
$$\operatorname{Ind}_\gamma(z_0) = \frac{1}{2i\pi}\int_\gamma\frac{dz}{z - z_0}.$$
C'est un **entier** : le nombre algébrique de tours de $\gamma$ autour de $z_0$.
:::

:::propriete
$\operatorname{Ind}_\gamma$ est constante sur chaque composante connexe du complémentaire de l'image de $\gamma$, et nulle sur la composante non bornée. Pour un cercle parcouru une fois dans le sens direct, l'indice vaut $1$ dans le disque ouvert et $0$ à l'extérieur du disque fermé.
:::

:::question Pourquoi $\frac{1}{z^2}$ a-t-elle une primitive sur $\mathbb{C}^*$, et pas $\frac1z$ ?
$-\frac1z$ est une primitive de $\frac{1}{z^2}$ sur $\mathbb{C}^*$ : toutes ses intégrales sur des chemins fermés sont nulles. Pour $\frac1z$, l'intégrale sur le cercle unité vaut $2i\pi$.
:::`
      },
      {
        title: '4. Théorème et formule de Cauchy : l\'analyticité',
        content: r`:::theoreme Théorème de Cauchy
Si $\Omega$ est un ouvert **étoilé** (par exemple convexe) et si $f$ est holomorphe sur $\Omega$, alors $f$ a une primitive sur $\Omega$, et $\int_\gamma f = 0$ pour tout chemin fermé $\gamma$ dans $\Omega$. Le résultat subsiste sur un ouvert simplement connexe.
:::

:::theoreme Formule de Cauchy
Sous les mêmes hypothèses, pour $z \in \Omega$ hors de l'image de $\gamma$ :
$$\operatorname{Ind}_\gamma(z)f(z) = \frac{1}{2i\pi}\int_\gamma\frac{f(w)}{w - z}\,dw.$$
:::

Les valeurs de $f$ sur un cercle déterminent donc toutes ses valeurs à l'intérieur.

:::theoreme Analyticité
Si $f$ est holomorphe sur $\Omega$ quelconque et si $D(a, R) \subset \Omega$, alors $f(z) = \displaystyle\sum_{n \geq 0}a_n(z - a)^n$ sur **tout** ce disque. Pour $0 < r < R$,
$$a_n = \frac{f^{(n)}(a)}{n!} = \frac{1}{2i\pi}\int_{|w - a| = r}\frac{f(w)}{(w - a)^{n+1}}\,dw.$$
Une fonction holomorphe est donc indéfiniment dérivable.
:::

:::demonstration de l'analyticité
1. Soit $|z - a| < r < R$. La formule de Cauchy sur le cercle $|w - a| = r$ donne $f(z) = \frac{1}{2i\pi}\int\frac{f(w)}{w - z}\,dw$.
2. On développe : $\frac{1}{w - z} = \frac{1}{(w - a) - (z - a)} = \sum_{n \geq 0}\frac{(z - a)^n}{(w - a)^{n+1}}$, car $\left|\frac{z - a}{w - a}\right| < 1$.
3. La convergence est normale en $w$ sur le cercle : on intègre terme à terme, et on trouve les $a_n$ annoncés. Ils ne dépendent pas de $r$, par unicité du développement.
:::

:::corollaire Trois conséquences
• **Inégalités de Cauchy** : $|a_n| \leq \dfrac{1}{r^n}\displaystyle\max_{|z - a| = r}|f(z)|$.
• **Théorème de Liouville** : une fonction entière bornée est constante. Plus généralement, si $f$ est entière et $|f(z)| \leq C(1 + |z|)^\alpha$ avec $\alpha \geq 0$, $f$ est un polynôme de degré au plus $\alpha$.
• **Théorème de Morera** : une fonction continue dont l'intégrale est nulle sur le bord de tout triangle plein contenu dans $\Omega$ est holomorphe.
:::

:::exemple Théorème de d'Alembert-Gauss
Si un polynôme $P$ non constant n'avait pas de racine, $\frac1P$ serait entière. Comme $|P(z)| \to +\infty$ quand $|z| \to +\infty$, elle serait bornée, donc constante : contradiction.
:::`
      },
      {
        title: '5. Zéros isolés et prolongement analytique',
        content: r`Soit $\Omega$ un ouvert **connexe** et $f$ holomorphe sur $\Omega$, non identiquement nulle.

:::theoreme Zéros isolés
• Chaque zéro $a$ de $f$ a un **ordre** fini $m \geq 1$ : $f(z) = (z - a)^mg(z)$, avec $g$ holomorphe et $g(a) \neq 0$.
• L'ensemble des zéros n'a **pas de point d'accumulation dans $\Omega$**. Il est fini dans tout compact de $\Omega$, donc au plus dénombrable.
:::

:::corollaire Principe du prolongement analytique
Si deux fonctions holomorphes sur $\Omega$ connexe coïncident sur une partie ayant un point d'accumulation **dans $\Omega$**, elles sont égales.
:::

:::contre-exemple Le point d'accumulation doit être dans l'ouvert
$z \mapsto \sin\frac{1}{z}$ s'annule en les $\frac{1}{n\pi}$, qui tendent vers $0$. Elle n'est pas nulle : $0 \notin \mathbb{C}^*$, les zéros s'accumulent au bord.
:::

:::exemple Étendre une identité
$\int_{\mathbb{R}}e^{-x^2/2 + zx}\,dx = \sqrt{2\pi}\,e^{z^2/2}$ se démontre facilement pour $z \in \mathbb{R}$. Les deux membres sont des fonctions entières de $z$ : l'identité est donc vraie pour tout $z \in \mathbb{C}$ (troisième méthode).
:::

:::question Existe-t-il $f$ holomorphe sur $\mathbb{C}$ telle que $f\big(\frac1n\big) = \frac{(-1)^n}{n}$ pour tout $n \geq 1$ ?
Non. Pour $n$ pair, $f$ coïncide avec $z \mapsto z$ sur les $\frac{1}{2k}$, qui s'accumulent en $0$ : donc $f(z) = z$ partout. Pour $n$ impair, le même argument donne $f(z) = -z$. C'est contradictoire.
:::

:::remarque Traduction algébrique
Si $\Omega \neq \varnothing$, l'anneau $\mathcal{H}(\Omega)$ des fonctions holomorphes est intègre si et seulement si $\Omega$ est connexe.
:::`
      },
      {
        title: '6. Principe du maximum, lemme de Schwarz, application ouverte',
        content: r`:::propriete Propriété de la moyenne
Si $\overline{D}(a, r) \subset \Omega$, alors $f(a) = \displaystyle\frac{1}{2\pi}\int_0^{2\pi}f(a + re^{i\theta})\,d\theta$. C'est la formule de Cauchy au centre du cercle.
:::

:::theoreme Principe du maximum
• **Local.** Soit $\Omega$ connexe et $f$ holomorphe sur $\Omega$. Si $|f|$ a un maximum **local** en un point de $\Omega$, alors $f$ est constante.
• **Global.** Si $\Omega$ est **borné**, si $f$ est continue sur $\overline{\Omega}$ et holomorphe sur $\Omega$, alors $\displaystyle\max_{\overline{\Omega}}|f| = \max_{\partial\Omega}|f|$.
:::

:::contre-exemple Sur un ouvert non borné
Sur le demi-plan $\{\operatorname{Re}z > 0\}$, $e^z$ est de module $1$ sur le bord, mais elle n'est pas bornée à l'intérieur.
:::

:::exemple
Pour $f(z) = z^2 + 2z$ sur le disque unité fermé, le maximum de $|f|$ est atteint sur le cercle : $|e^{2i\theta} + 2e^{i\theta}| = |e^{i\theta} + 2|$, maximal pour $\theta = 0$. Il vaut $3$, en $z = 1$.
:::

:::theoreme Lemme de Schwarz
Soit $f : \mathbb{D} \to \mathbb{D}$ holomorphe sur le disque unité ouvert, avec $f(0) = 0$. Alors $|f(z)| \leq |z|$ et $|f'(0)| \leq 1$.

S'il y a égalité en un point $z \neq 0$, ou si $|f'(0)| = 1$, alors $f$ est une rotation $z \mapsto e^{i\alpha}z$.
:::

:::theoreme Application ouverte
Une fonction holomorphe non constante sur un ouvert connexe envoie tout ouvert sur un ouvert. Si $f$ est holomorphe et injective, $f'$ ne s'annule pas et $f^{-1}$ est holomorphe sur l'ouvert $f(\Omega)$.
:::

Le contraste avec le cas réel est net : $x \mapsto x^2$ n'est pas ouverte sur $\mathbb{R}$, et $x \mapsto x^3$ est injective avec une dérivée nulle en $0$.`
      },
      {
        title: '7. Singularités isolées, séries de Laurent, fonctions méromorphes',
        content: r`:::theoreme Développement de Laurent
Si $f$ est holomorphe sur la couronne $\{r_1 < |z - a| < r_2\}$, il existe une unique famille $(a_n)_{n \in \mathbb{Z}}$ telle que $f(z) = \displaystyle\sum_{n \in \mathbb{Z}}a_n(z - a)^n$, avec convergence normale sur les compacts de la couronne. Pour $r_1 < r < r_2$,
$$a_n = \frac{1}{2i\pi}\int_{|w - a| = r}\frac{f(w)}{(w - a)^{n+1}}\,dw.$$
:::

Soit $f$ holomorphe sur $\Omega \setminus \{a\}$. La nature du point $a$ se lit sur les coefficients d'indice négatif.

| Singularité en $a$ | Coefficients $a_n$, $n < 0$ | Comportement de $f$ près de $a$ |
|:---|:---|:---|
| Éliminable | tous nuls | bornée, se prolonge |
| Pôle d'ordre $m \geq 1$ | $a_{-m} \neq 0$, puis tous nuls | $\lvert f(z)\rvert \to +\infty$ |
| Essentielle | une infinité non nuls | ni bornée, ni de module tendant vers $+\infty$ |

:::theoreme Deux critères
• **Riemann.** Si $f$ est bornée au voisinage de $a$, ou même si $(z - a)f(z) \to 0$, la singularité est éliminable.
• **Casorati-Weierstrass.** Si $a$ est une singularité essentielle, l'image de tout voisinage pointé de $a$ est **dense** dans $\mathbb{C}$.
:::

:::exemple Un cas de chaque sorte, en $0$
• $\frac{\sin z}{z} = 1 - \frac{z^2}{6} + \cdots$ : éliminable.
• $\frac{e^z}{z^2} = \frac{1}{z^2} + \frac1z + \frac12 + \cdots$ : pôle double.
• $e^{1/z} = \sum_{n \geq 0}\frac{1}{n!\,z^n}$ : essentielle.
:::

:::definition Fonction méromorphe
$f$ est **méromorphe** sur $\Omega$ si elle est holomorphe sur $\Omega \setminus S$, où $S$ est une partie sans point d'accumulation dans $\Omega$, et si chaque point de $S$ est un pôle (ou une singularité éliminable). Si $\Omega$ est connexe, les fonctions méromorphes sur $\Omega$ forment un corps.
:::

:::question $\frac{1}{\sin(1/z)}$ est-elle méromorphe sur $\mathbb{C}$ ?
Non. Ses pôles $\frac{1}{n\pi}$ s'accumulent en $0$. Elle est méromorphe sur $\mathbb{C}^*$ seulement.
:::`
      },
      {
        title: '8. Théorème des résidus',
        content: r`:::definition Résidu
Le **résidu** de $f$ en $a$, noté $\operatorname{Res}(f, a)$, est le coefficient $a_{-1}$ de son développement de Laurent en $a$. C'est le seul terme dont l'intégrale autour de $a$ n'est pas nulle (partie 3).
:::

:::theoreme Théorème des résidus
Soit $\Omega$ un ouvert étoilé (ou simplement connexe), $S$ une partie finie de $\Omega$, $f$ holomorphe sur $\Omega \setminus S$ et $\gamma$ un chemin fermé dans $\Omega \setminus S$. Alors
$$\int_\gamma f(z)\,dz = 2i\pi\sum_{a \in S}\operatorname{Ind}_\gamma(a)\operatorname{Res}(f, a).$$
:::

:::methode Calculer un résidu
• **Pôle simple** : $\operatorname{Res}(f, a) = \displaystyle\lim_{z \to a}(z - a)f(z)$. Si $f = \frac{g}{h}$ avec $h(a) = 0$ et $h'(a) \neq 0$, c'est $\dfrac{g(a)}{h'(a)}$.
• **Pôle d'ordre $m$** : $\operatorname{Res}(f, a) = \dfrac{1}{(m - 1)!}\displaystyle\lim_{z \to a}\frac{d^{m-1}}{dz^{m-1}}\big((z - a)^mf(z)\big)$. Un développement limité est souvent plus rapide.
• **Singularité essentielle** : seul le développement de Laurent convient.
:::

:::exemple
$\int_{\mathbb{R}}\frac{dx}{1 + x^2}$ : le contour est un grand demi-cercle supérieur. Le seul pôle intérieur est $i$, de résidu $\frac{1}{2i}$. L'intégrale vaut $2i\pi \times \frac{1}{2i} = \pi$, comme avec $\arctan$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 235" width="400" height="235" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Contour formé du segment de −R à R et du demi-cercle supérieur de rayon R, parcouru dans le sens direct. Le pôle −1 + i est à l'intérieur, le pôle −1 − i est à l'extérieur." xmlns="http://www.w3.org/2000/svg"><defs><marker id="a18-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker></defs><line x1="30" y1="170" x2="375" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="200" y1="225" x2="200" y2="15" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M330,170 L329.8,163.2 L329.3,156.4 L328.4,149.7 L327.2,143 L325.6,136.4 L323.6,129.8 L321.4,123.4 L318.8,117.1 L315.8,111 L312.6,105 L309,99.2 L305.2,93.6 L301,88.2 L296.6,83 L291.9,78.1 L287,73.4 L281.8,69 L276.4,64.8 L270.8,61 L265,57.4 L259,54.2 L252.9,51.2 L246.6,48.6 L240.2,46.4 L233.6,44.4 L227,42.8 L220.3,41.6 L213.6,40.7 L206.8,40.2 L200,40 L193.2,40.2 L186.4,40.7 L179.7,41.6 L173,42.8 L166.4,44.4 L159.8,46.4 L153.4,48.6 L147.1,51.2 L141,54.2 L135,57.4 L129.2,61 L123.6,64.8 L118.2,69 L113,73.4 L108.1,78.1 L103.4,83 L99,88.2 L94.8,93.6 L91,99.2 L87.4,105 L84.2,111 L81.2,117.1 L78.6,123.4 L76.4,129.8 L74.4,136.4 L72.8,143 L71.6,149.7 L70.7,156.4 L70.2,163.2 L70,170" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="70" y1="170" x2="330" y2="170" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.8"/><line x1="110" y1="170" x2="140" y2="170" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.8" marker-end="url(#a18-b)"/><line x1="270.2" y1="60.6" x2="263.6" y2="56.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#a18-b)"/><circle cx="155" cy="125" r="5" fill="var(--fig-rouge, #dc2626)"/><circle cx="155" cy="215" r="4" fill="var(--text-main, #0f172a)"/><text x="97" y="117" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">−1 + i</text><text x="97" y="221" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">−1 − i</text><text x="70" y="190" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−R</text><text x="330" y="190" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">R</text><text x="206" y="188" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text></svg>

La figure correspond à la première méthode : seul le pôle situé dans le demi-plan supérieur compte.

:::theoreme Compter des zéros
• **Principe de l'argument.** Si $f$ est méromorphe, sans zéro ni pôle sur un cercle $C$ dont le disque fermé est contenu dans $\Omega$, alors $\displaystyle\frac{1}{2i\pi}\int_C\frac{f'}{f} = Z - P$ : nombre de zéros moins nombre de pôles dans le disque, comptés avec leurs ordres.
• **Théorème de Rouché.** Si $f$ et $g$ sont holomorphes au voisinage du disque fermé et si $|f - g| < |f|$ sur $C$, alors $f$ et $g$ ont le même nombre de zéros dans le disque, comptés avec multiplicité.
:::

:::exemple Rouché
$P(z) = z^5 + 5z + 1$ sur $|z| = 1$ : avec $f(z) = 5z$, $|P(z) - f(z)| \leq 2 < 5 = |f(z)|$. Donc $P$ a exactement un zéro dans le disque unité, comme $5z$.
:::`
      },
      {
        title: '9. Suites, séries et intégrales de fonctions holomorphes',
        content: r`:::theoreme Théorème de Weierstrass
Soit $(f_n)$ une suite de fonctions holomorphes sur $\Omega$ qui converge uniformément **sur tout compact** vers $f$. Alors $f$ est holomorphe et $f_n^{(k)} \to f^{(k)}$ uniformément sur tout compact, pour tout $k$.
:::

Il n'y a **aucune hypothèse sur les dérivées** : c'est une différence majeure avec les fonctions de variable réelle.

:::demonstration de l'holomorphie de la limite
1. $f$ est continue, comme limite uniforme sur tout compact.
2. Soit $T$ un triangle plein contenu dans $\Omega$. Il est contenu dans un ouvert convexe de $\Omega$, donc $\int_{\partial T}f_n = 0$ par le théorème de Cauchy.
3. La convergence est uniforme sur $\partial T$ : $\int_{\partial T}f = \lim\int_{\partial T}f_n = 0$.
4. D'après le théorème de Morera, $f$ est holomorphe.
:::

:::theoreme Holomorphie sous le signe intégral
Soit $(X, \mu)$ un espace mesuré et $F : \Omega \times X \to \mathbb{C}$ telle que :
• $F(\cdot, x)$ est holomorphe pour presque tout $x$, et $F(z, \cdot)$ est mesurable pour tout $z$ ;
• pour tout compact $K \subset \Omega$, il existe $g_K$ **intégrable** avec $|F(z, x)| \leq g_K(x)$ pour $z \in K$.

Alors $z \mapsto \int_XF(z, x)\,d\mu(x)$ est holomorphe sur $\Omega$, et se dérive sous le signe intégral. Inutile de dominer la dérivée.
:::

:::exemple La fonction Gamma
$\Gamma(z) = \displaystyle\int_0^{+\infty}t^{z-1}e^{-t}\,dt$ est holomorphe sur $\{\operatorname{Re}z > 0\}$. La relation $\Gamma(z + 1) = z\Gamma(z)$ la prolonge en une fonction méromorphe sur $\mathbb{C}$. Ses pôles sont les $-n$, $n \in \mathbb{N}$ : ils sont simples, de résidu $\dfrac{(-1)^n}{n!}$.
:::

:::exemple La fonction zêta
$\zeta(s) = \displaystyle\sum_{n \geq 1}n^{-s}$ est holomorphe sur $\{\operatorname{Re}s > 1\}$ : pour $\operatorname{Re}s \geq a > 1$, $|n^{-s}| \leq n^{-a}$, d'où la convergence normale.
:::

:::remarque Séries de fonctions méromorphes
On dit qu'une telle série converge sur un compact si, après suppression d'un nombre fini de termes, les autres n'y ont pas de pôle et convergent normalement (troisième développement).
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une intégrale réelle par le théorème des résidus',
        example: r`$I = \displaystyle\int_{-\infty}^{+\infty}\frac{\cos x}{x^2 + 2x + 2}\,dx$`,
        steps: [
          r`**1. Choisir la fonction.** On ne prend pas $\cos z$, dont le module croît comme $e^{|\operatorname{Im}z|}$, mais $f(z) = \dfrac{e^{iz}}{z^2 + 2z + 2}$, car $|e^{iz}| = e^{-\operatorname{Im}z} \leq 1$ dans le demi-plan supérieur. L'intégrale $I$ converge absolument et $I = \operatorname{Re}\displaystyle\int_{\mathbb{R}}f(x)\,dx$.`,
          r`**2. Pôles.** $z^2 + 2z + 2 = (z + 1)^2 + 1$ s'annule en $-1 \pm i$. Seul $a = -1 + i$ est dans le demi-plan supérieur ; il est simple, et $\operatorname{Res}(f, a) = \dfrac{e^{ia}}{2a + 2} = \dfrac{e^{-1 - i}}{2i}$.`,
          r`**3. Contour.** Segment $[-R ; R]$ puis demi-cercle supérieur de rayon $R > \sqrt{2}$. Sur le demi-cercle, $|f(z)| \leq \dfrac{1}{R^2 - 2R - 2}$ pour $R$ assez grand, donc la contribution est majorée par $\dfrac{\pi R}{R^2 - 2R - 2} \to 0$.`,
          r`**4. Conclusion.** $\displaystyle\int_{\mathbb{R}}f = 2i\pi\cdot\frac{e^{-1 - i}}{2i} = \frac{\pi}{e}\,e^{-i}$, donc $I = \dfrac{\pi\cos 1}{e}$. Contrôle : $I$ est réelle, positive, et $I \leq \int_{\mathbb{R}}\frac{dx}{(x + 1)^2 + 1} = \pi$.`
        ]
      },
      {
        title: 'Méthode : Déterminer la nature d\'une singularité et le résidu',
        example: r`$f(z) = \dfrac{1 - \cos z}{z^4}$, $\quad g(z) = \dfrac{e^z}{z^2(z - 1)}$, $\quad h(z) = z^2e^{1/z}$`,
        steps: [
          r`**1. Comparer les ordres d'annulation.** $1 - \cos z$ s'annule à l'ordre $2$ en $0$ et $z^4$ à l'ordre $4$ : $f$ a un pôle d'ordre $4 - 2 = 2$. Plus précisément, $f(z) = \dfrac{1}{2z^2} - \dfrac{1}{24} + O(z^2)$ : le résidu est **nul**, ce que la parité de $f$ laissait prévoir.`,
          r`**2. Pôle simple.** En $1$, $\operatorname{Res}(g, 1) = \lim_{z \to 1}(z - 1)g(z) = e$.`,
          r`**3. Pôle double.** En $0$, $z^2g(z) = \dfrac{e^z}{z - 1} = -(1 + z + \cdots)(1 + z + \cdots) = -1 - 2z + O(z^2)$. Le coefficient de $\frac{1}{z}$ dans $g$ est donc $-2$.`,
          r`**4. Singularité essentielle.** $h(z) = \displaystyle\sum_{n \geq 0}\frac{z^{2 - n}}{n!}$ a une infinité de termes d'exposant négatif. Le résidu est le coefficient de $z^{-1}$, obtenu pour $n = 3$ : $\dfrac{1}{6}$. Aucune formule de dérivation ne s'applique ici, seul le développement donne la réponse.`
        ]
      },
      {
        title: 'Méthode : Étendre une formule par prolongement analytique',
        example: r`Calcul de $\displaystyle\int_{\mathbb{R}}e^{-x^2/2}e^{-i\xi x}\,dx$ pour $\xi \in \mathbb{R}$.`,
        steps: [
          r`**1. Introduire un paramètre complexe.** On pose $F(z) = \displaystyle\int_{\mathbb{R}}e^{-x^2/2 + zx}\,dx$ pour $z \in \mathbb{C}$.`,
          r`**2. Holomorphie.** Pour $|z| \leq A$, $|e^{-x^2/2 + zx}| \leq e^{-x^2/2 + A|x|}$, fonction intégrable et indépendante de $z$. La fonction sous l'intégrale est holomorphe en $z$ : $F$ est entière.`,
          r`**3. Calcul sur un ensemble assez grand.** Pour $z = t \in \mathbb{R}$, $-\frac{x^2}{2} + tx = -\frac{(x - t)^2}{2} + \frac{t^2}{2}$, donc $F(t) = \sqrt{2\pi}\,e^{t^2/2}$ par translation. Ce changement de variable n'est légitime que pour $t$ **réel**.`,
          r`**4. Prolongement.** Les fonctions entières $F$ et $z \mapsto \sqrt{2\pi}\,e^{z^2/2}$ coïncident sur $\mathbb{R}$, qui a des points d'accumulation dans l'ouvert connexe $\mathbb{C}$ : elles sont égales. En $z = -i\xi$, on obtient $\sqrt{2\pi}\,e^{-\xi^2/2}$.`
        ]
      }
    ],
    developments: [
      {
        title: r`L'intégrale $\int_0^{+\infty}\frac{t^{\alpha - 1}}{1 + t}\,dt$ et la formule des compléments`,
        lessons: agregLecons([236, 239, 245], []),
        statement: r`Pour $\alpha \in \mathbb{C}$ tel que $0 < \operatorname{Re}\alpha < 1$,
$$I(\alpha) = \int_0^{+\infty}\frac{t^{\alpha - 1}}{1 + t}\,dt = \frac{\pi}{\sin(\pi\alpha)}.$$
On en déduit, pour $\alpha \in ]0 ; 1[$, la formule des compléments $\Gamma(\alpha)\Gamma(1 - \alpha) = \dfrac{\pi}{\sin(\pi\alpha)}$, puis $\displaystyle\int_0^{+\infty}\frac{dx}{1 + x^n} = \frac{\pi/n}{\sin(\pi/n)}$ pour tout entier $n \geq 2$.`,
        proof: r`:::idee
Après le changement de variable $t = e^x$, la fonction à intégrer est presque périodique : la translater de $2i\pi$ la multiplie par une constante. On intègre donc sur un rectangle de hauteur $2\pi$, qui ne contient qu'un pôle.
:::

Posons $\alpha = a + ib$ avec $0 < a < 1$.

**Étape 1 : une intégrale sur $\mathbb{R}$.** Le changement de variable $t = e^x$ donne
$$I(\alpha) = \int_{-\infty}^{+\infty}\frac{e^{\alpha x}}{1 + e^x}\,dx.$$
Le module de l'intégrande est $\frac{e^{ax}}{1 + e^x}$, équivalent à $e^{ax}$ en $-\infty$ et à $e^{-(1 - a)x}$ en $+\infty$ : l'intégrale converge absolument car $0 < a < 1$.

**Étape 2 : résidus sur un rectangle.** Soit $f(z) = \dfrac{e^{\alpha z}}{1 + e^z}$. Elle est méromorphe sur $\mathbb{C}$. Son dénominateur s'annule en $i\pi + 2i\pi\mathbb{Z}$, et sa dérivée $e^z$ y vaut $-1$ : ces pôles sont simples. Pour $R > 0$, soit $\gamma_R$ le bord, parcouru dans le sens direct, du rectangle $[-R ; R] + i[0 ; 2\pi]$. On applique le théorème des résidus dans la bande $\{-\pi < \operatorname{Im}z < 3\pi\}$, convexe, où $f$ a pour seul pôle $i\pi$, d'indice $1$, et
$$\operatorname{Res}(f, i\pi) = \frac{e^{i\pi\alpha}}{e^{i\pi}} = -e^{i\pi\alpha}.$$

<svg class="geo-svg-figure" viewBox="0 0 400 218" width="400" height="218" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Contour rectangulaire de sommets −R, R, R + 2iπ et −R + 2iπ, parcouru dans le sens direct. Le seul pôle intérieur est iπ, au centre." xmlns="http://www.w3.org/2000/svg"><defs><marker id="a18-c" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker></defs><line x1="25" y1="190" x2="378" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="200" y1="212" x2="200" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M57,190 L343,190 L343,39.2 L57,39.2 L57,190" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="238.5" y1="190" x2="255" y2="190" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#a18-c)"/><line x1="343" y1="130" x2="343" y2="118" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#a18-c)"/><line x1="161.5" y1="39.2" x2="145" y2="39.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#a18-c)"/><line x1="57" y1="103.6" x2="57" y2="115.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#a18-c)"/><circle cx="200" cy="114.6" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="209" y="119.6" font-family="system-ui, sans-serif" font-size="15" fill="var(--fig-rouge, #dc2626)">iπ</text><text x="207" y="31.2" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">2iπ</text><text x="57" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−R</text><text x="343" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">R</text><text x="207" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text></svg>

*Côtés horizontaux.* Comme $f(z + 2i\pi) = e^{2i\pi\alpha}f(z)$, leur contribution totale est $(1 - e^{2i\pi\alpha})\displaystyle\int_{-R}^Rf(x)\,dx$, le côté supérieur étant parcouru de droite à gauche.
*Côtés verticaux.* Pour $z = \pm R + iy$ avec $0 \leq y \leq 2\pi$, $|e^{\alpha z}| = e^{\pm aR - by} \leq e^{2\pi|b|}e^{\pm aR}$ et $|1 + e^z| \geq |1 - e^{\pm R}|$. Les deux contributions sont donc majorées par
$$2\pi e^{2\pi|b|}\frac{e^{aR}}{e^R - 1} \quad \text{et} \quad 2\pi e^{2\pi|b|}\frac{e^{-aR}}{1 - e^{-R}},$$
qui tendent vers $0$ quand $R \to +\infty$, puisque $a < 1$ et $a > 0$.

Le théorème des résidus donne, à la limite, $(1 - e^{2i\pi\alpha})I(\alpha) = -2i\pi e^{i\pi\alpha}$. Comme $\alpha \notin \mathbb{Z}$, on peut diviser :
$$I(\alpha) = \frac{-2i\pi e^{i\pi\alpha}}{1 - e^{2i\pi\alpha}} = \frac{2i\pi}{e^{i\pi\alpha} - e^{-i\pi\alpha}} = \frac{\pi}{\sin(\pi\alpha)}.$$

**Étape 3 : formule des compléments.** Soit $\alpha \in ]0 ; 1[$. Toutes les fonctions sont positives : le théorème de Tonelli s'applique, et
$$\Gamma(1 - \alpha)\Gamma(\alpha) = \int_0^{+\infty}u^{-\alpha}e^{-u}\left(\int_0^{+\infty}s^{\alpha - 1}e^{-s}\,ds\right)du.$$
Dans l'intégrale intérieure, à $u > 0$ fixé, on pose $s = tu$ : elle vaut $u^\alpha\int_0^{+\infty}t^{\alpha - 1}e^{-tu}\,dt$. Donc
$$\Gamma(1 - \alpha)\Gamma(\alpha) = \int_0^{+\infty}t^{\alpha - 1}\left(\int_0^{+\infty}e^{-(1 + t)u}\,du\right)dt = \int_0^{+\infty}\frac{t^{\alpha - 1}}{1 + t}\,dt = I(\alpha).$$

**Étape 4 : application.** Avec $t = x^n$, soit $x = t^{1/n}$ et $dx = \frac{1}{n}t^{\frac{1}{n} - 1}dt$ :
$$\int_0^{+\infty}\frac{dx}{1 + x^n} = \frac{1}{n}\int_0^{+\infty}\frac{t^{\frac{1}{n} - 1}}{1 + t}\,dt = \frac{1}{n}I\left(\frac{1}{n}\right) = \frac{\pi/n}{\sin(\pi/n)},$$
car $0 < \frac{1}{n} < 1$. Pour $\alpha = \frac{1}{2}$, l'étape 3 redonne $\Gamma\left(\frac{1}{2}\right) = \sqrt{\pi}$, donc $\int_{\mathbb{R}}e^{-x^2}\,dx = \sqrt{\pi}$. $\blacksquare$`,
        tips: [
          r`L'idée du contour : on choisit une translation ($2i\pi$) qui laisse le dénominateur invariant et multiplie le numérateur par une constante.`,
          r`Variante : prouver la formule pour $\alpha$ réel, puis l'étendre à la bande $0 < \operatorname{Re}\alpha < 1$ par prolongement analytique. Il faut alors justifier l'holomorphie de $I$ par domination sur $\{\varepsilon \leq \operatorname{Re}\alpha \leq 1 - \varepsilon\}$.`,
          r`Conséquence à mentionner : $\Gamma$ ne s'annule pas, et la formule des compléments s'étend à $\mathbb{C} \setminus \mathbb{Z}$.`
        ]
      },
      {
        title: 'Principe des zéros isolés et principe du maximum',
        lessons: agregLecons([204, 243, 245], []),
        statement: r`Soit $\Omega$ un ouvert **connexe** non vide de $\mathbb{C}$ et $f$ holomorphe sur $\Omega$.
**1.** Si $f$ n'est pas identiquement nulle, l'ensemble de ses zéros n'a pas de point d'accumulation dans $\Omega$.
**2.** Si $|f|$ a un maximum local en un point de $\Omega$, alors $f$ est constante.
**3. (Schwarz)** Si $g : \mathbb{D} \to \mathbb{D}$ est holomorphe et $g(0) = 0$, alors $|g(z)| \leq |z|$ pour tout $z \in \mathbb{D}$ ; s'il y a égalité en un point $z_0 \neq 0$, il existe $\lambda$ de module $1$ tel que $g(z) = \lambda z$.`,
        proof: r`:::idee
Localement, une fonction holomorphe est une série entière : elle est nulle près d'un point dès que toutes ses dérivées y sont nulles. La connexité propage cette information à tout l'ouvert. Le principe du maximum vient de la propriété de la moyenne : une moyenne ne peut égaler le maximum que si la fonction est constante sur le cercle.
:::

On utilise l'analyticité : si $D(a, r) \subset \Omega$, alors $f(z) = \displaystyle\sum_{n \geq 0}\frac{f^{(n)}(a)}{n!}(z - a)^n$ sur $D(a, r)$.

**Étape 1 (point 1) : un argument de connexité.** Soit
$$A = \{a \in \Omega : f^{(n)}(a) = 0 \text{ pour tout } n \in \mathbb{N}\}.$$
• $A$ est **fermé** dans $\Omega$ : c'est l'intersection des ensembles $\{f^{(n)} = 0\}$, fermés car les $f^{(n)}$ sont continues.
• $A$ est **ouvert** : si $a \in A$ et $D(a, r) \subset \Omega$, le développement ci-dessus montre que $f$ est nulle sur $D(a, r)$, donc $D(a, r) \subset A$.
Comme $\Omega$ est connexe, $A = \varnothing$ ou $A = \Omega$. Si $f$ n'est pas identiquement nulle, $A \neq \Omega$, donc $A = \varnothing$.

**Étape 2 : les zéros sont isolés.** Soit $a$ un zéro de $f$. Comme $a \notin A$, il existe un plus petit entier $m \geq 1$ tel que $f^{(m)}(a) \neq 0$. Sur un disque $D(a, r) \subset \Omega$,
$$f(z) = (z - a)^mg(z), \qquad g(z) = \sum_{k \geq 0}\frac{f^{(m + k)}(a)}{(m + k)!}(z - a)^k.$$
La fonction $g$ est continue et $g(a) \neq 0$ : elle ne s'annule pas au voisinage de $a$, donc $a$ est le seul zéro de $f$ dans un voisinage de $a$.

**Étape 3 : conclusion du point 1.** Si l'ensemble des zéros avait un point d'accumulation $a \in \Omega$, on aurait $f(a) = 0$ par continuité, et $a$ serait un zéro non isolé : contradiction.

**Étape 4 : principe du maximum (point 2).** Soit $a \in \Omega$ et $r_0 > 0$ tels que $D(a, r_0) \subset \Omega$ et $|f(z)| \leq |f(a)|$ sur ce disque. Si $f(a) = 0$, $f$ est nulle sur $D(a, r_0)$. Sinon, soit $u = \frac{|f(a)|}{f(a)}$, de module $1$, et $h = \operatorname{Re}(uf)$. Pour $0 < r < r_0$, en intégrant terme à terme la série entière (convergence normale sur le cercle), on obtient la propriété de la moyenne :
$$f(a) = \frac{1}{2\pi}\int_0^{2\pi}f(a + re^{i\theta})\,d\theta, \qquad \text{d'où} \qquad \frac{1}{2\pi}\int_0^{2\pi}\big(|f(a)| - h(a + re^{i\theta})\big)\,d\theta = 0.$$
Or $h \leq |uf| = |f| \leq |f(a)|$ : l'intégrande est continue et positive, donc nulle. Ainsi $\operatorname{Re}(uf(z)) = |f(a)|$ sur le cercle, et comme $|uf(z)| \leq |f(a)|$, la partie imaginaire de $uf(z)$ est nulle : $uf(z) = |f(a)|$, c'est-à-dire $f(z) = f(a)$.

Ceci vaut pour tout $r < r_0$ : $f - f(a)$ est nulle sur $D(a, r_0)$. D'après la partie 1, elle est nulle sur $\Omega$.

**Étape 5 : lemme de Schwarz (point 3).** Comme $g(0) = 0$, la fonction $z \mapsto \frac{g(z)}{z}$ se prolonge en une fonction $h$ holomorphe sur $\mathbb{D}$ (série entière), avec $h(0) = g'(0)$. Soit $z \in \mathbb{D}$ et $r$ tel que $|z| < r < 1$. La fonction $|h|$ est continue sur le compact $\overline{D}(0, r)$ : elle y atteint son maximum, et la partie 2 montre que ce maximum est atteint sur le bord (sinon $h$ est constante sur $D(0, r)$, et le résultat subsiste). Donc
$$|h(z)| \leq \max_{|w| = r}\frac{|g(w)|}{r} \leq \frac{1}{r}.$$
En faisant tendre $r$ vers $1$ : $|h(z)| \leq 1$, soit $|g(z)| \leq |z|$. Si $|g(z_0)| = |z_0|$ avec $z_0 \neq 0$, alors $|h|$ a un maximum en $z_0 \in \mathbb{D}$ : $h$ est constante, de module $1$. $\blacksquare$`,
        tips: [
          r`Insister sur le passage du local au global : l'ensemble $A$ est à la fois ouvert et fermé. C'est ce qui justifie la place de ce développement dans la leçon sur la connexité.`,
          r`Avoir les contre-exemples : ouvert non connexe pour la partie 1 ; $\sin\frac{1}{z}$ sur $\mathbb{C}^*$ pour une accumulation au bord.`,
          r`Pour la leçon sur les séries entières, énoncer la partie 1 pour une fonction développable en série entière au voisinage de chaque point ; la preuve est la même.`
        ]
      },
      {
        title: r`La somme $\sum_{n \in \mathbb{Z}}\frac{1}{(z - n)^2}$ et les valeurs $\zeta(2)$, $\zeta(4)$`,
        lessons: agregLecons([230, 241, 245], []),
        statement: r`Pour tout $z \in \mathbb{C} \setminus \mathbb{Z}$,
$$\sum_{n \in \mathbb{Z}}\frac{1}{(z - n)^2} = \frac{\pi^2}{\sin^2(\pi z)}.$$
On en déduit $\zeta(2) = \dfrac{\pi^2}{6}$ et $\zeta(4) = \dfrac{\pi^4}{90}$.`,
        proof: r`:::idee
Les deux membres sont $1$-périodiques et ont les mêmes pôles, avec les mêmes parties principales. Leur différence est donc entière. On montre qu'elle est bornée et tend vers $0$ : d'après le théorème de Liouville, elle est nulle.
:::

**Étape 1 : le membre de gauche est méromorphe.** Soit $R > 0$. Pour $|z| \leq R$ et $|n| \geq 2R$, $|z - n| \geq |n| - R \geq \frac{|n|}{2}$, donc $\left|\frac{1}{(z - n)^2}\right| \leq \frac{4}{n^2}$. La série des termes d'indice $|n| \geq 2R$, $n \neq 0$, converge normalement sur $\overline{D}(0, R)$ : sa somme est holomorphe sur $D(0, R)$ par le théorème de Weierstrass. Il reste un nombre fini de fractions rationnelles. Donc la somme $S$ est méromorphe sur $\mathbb{C}$, ses pôles sont les entiers, et $S(z) - \frac{1}{(z - n)^2}$ est holomorphe au voisinage de $n$. De plus, en décalant l'indice, $S(z + 1) = S(z)$.

**Étape 2 : comparaison des pôles.** Soit $h(z) = \frac{\pi^2}{\sin^2(\pi z)}$. Elle est méromorphe sur $\mathbb{C}$, $1$-périodique, et ses pôles sont les entiers. Quand $u \to 0$, $\sin u = u\left(1 - \frac{u^2}{6} + \frac{u^4}{120} + O(u^6)\right)$, d'où
$$\frac{1}{\sin^2u} = \frac{1}{u^2}\left(1 - \frac{u^2}{3} + \frac{2u^4}{45} + O(u^6)\right)^{-1} = \frac{1}{u^2} + \frac{1}{3} + \frac{u^2}{15} + O(u^4),$$
puis
$$h(z) = \frac{1}{z^2} + \frac{\pi^2}{3} + \frac{\pi^4}{15}z^2 + O(z^4) \qquad (z \to 0).$$
Donc $h(z) - \frac{1}{z^2}$ est holomorphe au voisinage de $0$ et, par périodicité, $h(z) - \frac{1}{(z - n)^2}$ l'est au voisinage de $n$. Ainsi $g = h - S$ n'a que des singularités éliminables : elle se prolonge en une fonction **entière**, $1$-périodique.

**Étape 3 : $g$ tend vers $0$ quand $|\operatorname{Im}z| \to +\infty$.** Par périodicité, on se limite à $z = x + iy$ avec $0 \leq x \leq 1$ et $|y| \geq 1$.
• On a $|\sin(\pi z)|^2 = \sin^2(\pi x) + \operatorname{sh}^2(\pi y) \geq \operatorname{sh}^2(\pi y)$, donc $|h(z)| \leq \frac{\pi^2}{\operatorname{sh}^2(\pi y)} \to 0$ quand $|y| \to +\infty$, uniformément en $x$.
• Posons $d_n = \max(|n| - 1, 0)$. Pour $x \in [0 ; 1]$, $|x - n| \geq d_n$, donc
$$|S(z)| \leq \sum_{n \in \mathbb{Z}}\frac{1}{(x - n)^2 + y^2} \leq \sum_{n \in \mathbb{Z}}\frac{1}{d_n^2 + y^2}.$$
Le terme général de la dernière série tend vers $0$ quand $|y| \to +\infty$ et il est majoré par $\frac{1}{d_n^2 + 1}$, sommable. Par convergence dominée, la somme tend vers $0$, uniformément en $x$.

**Étape 4 : conclusion par le théorème de Liouville.** Il existe $M \geq 1$ tel que $|g| \leq 1$ sur $\{0 \leq x \leq 1, |y| \geq M\}$. Sur le compact $[0 ; 1] + i[-M ; M]$, la fonction continue $g$ est bornée. Par périodicité, $g$ est bornée sur $\mathbb{C}$ : elle est constante. Comme $g(iy) \to 0$ quand $y \to +\infty$, cette constante est $0$, et $S = h$.

**Étape 5 : valeurs de $\zeta$.** Pour $|z| < 1$,
$$S(z) - \frac{1}{z^2} = \sum_{n \neq 0}\frac{1}{(n - z)^2} = \sum_{n \geq 1}\left(\frac{1}{(n - z)^2} + \frac{1}{(n + z)^2}\right).$$
D'après l'étape 1, on peut dériver terme à terme au voisinage de $0$. En $z = 0$, la valeur est $2\zeta(2)$. La dérivée seconde de $\frac{1}{(n - z)^2}$ est $\frac{6}{(n - z)^4}$, donc le coefficient de $z^2$ est $\frac{1}{2} \times 2 \times 6\,\zeta(4) = 6\zeta(4)$. Par identification avec le développement de $h$ :
$$2\zeta(2) = \frac{\pi^2}{3}, \qquad 6\zeta(4) = \frac{\pi^4}{15}, \qquad \text{soit} \qquad \zeta(2) = \frac{\pi^2}{6}, \quad \zeta(4) = \frac{\pi^4}{90}. \qquad \blacksquare$$`,
        tips: [
          r`Faire dessiner ou décrire la bande $0 \leq \operatorname{Re}z \leq 1$ : la périodicité ramène tout à cette bande.`,
          r`Une question probable : en déduire $\pi\operatorname{cotan}(\pi z) = \frac{1}{z} + \sum_{n \geq 1}\frac{2z}{z^2 - n^2}$. Les deux membres sont impairs et ont la même dérivée sur l'ouvert connexe $\mathbb{C} \setminus \mathbb{Z}$.`,
          r`Pour gagner du temps, préparer le développement de $\frac{1}{\sin^2u}$ avant de commencer.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $f$ est holomorphe sur un ouvert $\Omega$ et si $f' = 0$, alors $f$ est constante.`, v: false, a: r`Il faut $\Omega$ connexe. Sur $D(0, 1) \cup D(5, 1)$, la fonction valant $0$ sur le premier disque et $1$ sur le second est holomorphe, de dérivée nulle, et n'est pas constante.` },
      { q: r`La seule fonction entière telle que $f\left(\frac{1}{n}\right) = \frac{1}{n^2}$ pour tout $n \geq 1$ est $z \mapsto z^2$.`, v: true, a: r`$f(z) - z^2$ s'annule en les points $\frac{1}{n}$, qui s'accumulent en $0 \in \mathbb{C}$. Comme $\mathbb{C}$ est connexe, cette fonction est nulle.` },
      { q: r`Il existe une fonction $f$ holomorphe au voisinage de $0$ telle que $f\left(\frac{1}{n}\right) = f\left(-\frac{1}{n}\right) = \frac{1}{n^3}$ pour tout $n$ assez grand.`, v: false, a: r`Les égalités $f\left(\frac{1}{n}\right) = \frac{1}{n^3}$ imposent $f(z) = z^3$ au voisinage de $0$. Mais alors $f\left(-\frac{1}{n}\right) = -\frac{1}{n^3}$ : contradiction.` },
      { q: r`Toute fonction holomorphe sur un ouvert $\Omega$ y admet une primitive.`, v: false, a: r`$\frac{1}{z}$ n'a pas de primitive sur $\mathbb{C}^*$, car $\int_{|z| = 1}\frac{dz}{z} = 2i\pi \neq 0$. C'est vrai si $\Omega$ est étoilé, et localement dans tous les cas.` },
      { q: r`Une fonction entière dont la partie réelle est majorée est constante.`, v: true, a: r`Si $\operatorname{Re}f \leq M$, alors $|e^f| = e^{\operatorname{Re}f} \leq e^M$ : la fonction entière $e^f$ est bornée, donc constante. Sa dérivée $f'e^f$ est nulle, donc $f' = 0$.` },
      { q: r`Si $f$ a une singularité isolée en $a$, le résidu de $f'$ en $a$ est nul.`, v: true, a: r`En dérivant terme à terme le développement de Laurent de $f$, le terme $a_0$ disparaît et les autres donnent des exposants $n - 1$ avec $n \neq 0$ : l'exposant $-1$ n'apparaît jamais. Autre preuve : $f'$ a une primitive sur un voisinage pointé de $a$.` },
      { q: r`Si des fonctions $f_n$ holomorphes sur $\Omega$ convergent uniformément sur tout compact, il en est de même de leurs dérivées.`, v: true, a: r`C'est le théorème de Weierstrass. Si $\overline{D}(a, 2r) \subset \Omega$ et $z \in D(a, r)$, la formule de Cauchy donne $|f_n'(z) - f'(z)| \leq \frac{2}{r}\sup_{|w - a| = 2r}|f_n(w) - f(w)|$. Le résultat analogue est faux pour les fonctions de variable réelle : $\frac{\sin(nx)}{n}$.` }
    ],
    traps: [
      r`Oublier l'hypothèse de **connexité** dans le prolongement analytique et le principe du maximum, ou placer le point d'accumulation des zéros au bord de l'ouvert : il doit être **dans** $\Omega$.`,
      r`Intégrer $\cos z$ ou $\sin z$ sur un grand demi-cercle : ces fonctions n'y sont pas bornées. On travaille avec $e^{iz}$, puis on prend une partie réelle ou imaginaire.`,
      r`Appliquer la formule $\frac{g(a)}{h'(a)}$ à un pôle double, ou oublier l'indice et l'orientation du contour dans le théorème des résidus.`,
      r`Utiliser le principe du maximum sur un ouvert **non borné** : il faut alors contrôler la fonction à l'infini.`,
      r`Donner une définition floue d'une fonction méromorphe. Il faut préciser que l'ensemble des pôles n'a pas de point d'accumulation dans $\Omega$ : $\frac{1}{\sin(1/z)}$ est méromorphe sur $\mathbb{C}^*$, pas sur $\mathbb{C}$.`
    ],
    juryQuestions: [
      { q: r`Démontrer le théorème de d'Alembert-Gauss à l'aide de l'analyse complexe.`, a: r`Soit $P$ un polynôme non constant sans racine complexe. Alors $\frac{1}{P}$ est entière. Comme $|P(z)| \to +\infty$ quand $|z| \to +\infty$, $\frac{1}{P}$ est bornée, donc constante par le théorème de Liouville : contradiction.` },
      { q: r`Qu'est-ce qui distingue une fonction holomorphe d'une fonction de classe $\mathcal{C}^\infty$ de $\mathbb{R}$ dans $\mathbb{R}$ ?`, a: r`Une fonction $\mathcal{C}^\infty$ peut être nulle sur un intervalle sans être nulle, comme $x \mapsto e^{-1/x}$ prolongée par $0$ sur $\mathbb{R}_-$. Elle peut avoir une série de Taylor divergente, ou convergente vers une autre fonction. Une fonction holomorphe est déterminée par ses valeurs sur une suite convergente (dans l'ouvert connexe).` },
      { q: r`Le rayon de convergence de la série de Taylor en $0$ de $\frac{1}{1 + x^2}$ est $1$, alors que la fonction est $\mathcal{C}^\infty$ sur $\mathbb{R}$. Pourquoi ?`, a: r`La fonction $\frac{1}{1 + z^2}$ est holomorphe sur $\mathbb{C} \setminus \{i, -i\}$. Son développement en $0$ converge sur le plus grand disque ouvert où elle est holomorphe, de rayon $1$. Il ne peut pas converger au-delà, car la fonction n'est pas bornée au voisinage de $i$.` },
      { q: r`Une limite uniforme sur $\mathbb{R}$ de polynômes est un polynôme. Qu'en est-il d'une limite uniforme sur tout compact de $\mathbb{C}$ ?`, a: r`C'est une fonction entière, par le théorème de Weierstrass, et toute fonction entière s'obtient ainsi : prendre les sommes partielles de sa série de Taylor. En revanche, $z \mapsto \bar z$ n'est pas limite uniforme de polynômes en $z$ sur le disque unité fermé.` },
      { q: r`Quelle est l'image de $\mathbb{C}^*$ par $z \mapsto e^{1/z}$, et est-ce cohérent avec le théorème de Casorati-Weierstrass ?`, a: r`C'est $\mathbb{C}^*$ : pour $w \neq 0$, on résout $\frac{1}{z} = \ell + 2ik\pi$ où $e^\ell = w$. On obtient même des solutions $z_k \to 0$ : toute valeur non nulle est atteinte une infinité de fois au voisinage de $0$. C'est plus fort que la densité.` },
      { q: r`Comment montrer que $\Gamma$ se prolonge en une fonction méromorphe sur $\mathbb{C}$ ?`, a: r`On pose $\Gamma(z) = \frac{\Gamma(z + n + 1)}{z(z + 1)\cdots(z + n)}$ sur $\{\operatorname{Re}z > -n - 1\}$. Les prolongements obtenus pour différents $n$ coïncident par prolongement analytique. Autre méthode : couper l'intégrale en $1$ ; sur $[0 ; 1]$, développer $e^{-t}$, ce qui donne $\sum_{n \geq 0}\frac{(-1)^n}{n!(z + n)}$.` }
    ],
    recap: [
      r`$f = P + iQ$ est holomorphe si et seulement si elle est différentiable avec $\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y}$ et $\frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}$.`,
      r`$\int_{|z| = 1}z^n\,dz = 0$ pour $n \neq -1$, et $2i\pi$ pour $n = -1$.`,
      r`Holomorphe sur $D(a, R)$ $\Rightarrow$ somme de sa série de Taylor sur tout ce disque.`,
      r`Zéros isolés, prolongement : ouvert **connexe** et point d'accumulation **dans** l'ouvert.`,
      r`Maximum local de $|f|$ sur un ouvert connexe $\Rightarrow$ $f$ constante. Schwarz : $|f(z)| \leq |z|$.`,
      r`Éliminable : bornée. Pôle : $|f| \to +\infty$. Essentielle : image dense.`,
      r`Résidus : $\int_\gamma f = 2i\pi\sum\operatorname{Ind}_\gamma(a)\operatorname{Res}(f, a)$ ; pôle simple de $\frac gh$ : $\frac{g(a)}{h'(a)}$.`,
      r`Limite uniforme sur tout compact de fonctions holomorphes : holomorphe, et les dérivées convergent.`
    ],
    flashcards: [
      { q: 'Conditions de Cauchy-Riemann ?', a: r`$f$ différentiable au sens réel et $\dfrac{\partial f}{\partial y} = i\dfrac{\partial f}{\partial x}$.` },
      { q: r`Quand une fonction holomorphe sur $\Omega$ a-t-elle une primitive ?`, a: r`Si et seulement si son intégrale sur tout chemin fermé de $\Omega$ est nulle. C'est toujours le cas si $\Omega$ est étoilé.` },
      { q: 'Inégalités de Cauchy ?', a: r`Si $f(z) = \sum a_n(z - a)^n$ sur un disque contenant le cercle de centre $a$ et de rayon $r$ : $|a_n| \leq r^{-n}\max_{|z - a| = r}|f(z)|$.` },
      { q: 'Énoncé du principe du prolongement analytique ?', a: r`Deux fonctions holomorphes sur un ouvert **connexe** $\Omega$ qui coïncident sur une partie ayant un point d'accumulation **dans** $\Omega$ sont égales.` },
      { q: r`Résidu de $\frac{g}{h}$ en un zéro simple $a$ de $h$ ?`, a: r`$\dfrac{g(a)}{h'(a)}$, avec $g$ et $h$ holomorphes au voisinage de $a$.` },
      { q: 'Comment reconnaître un pôle, une singularité éliminable, une singularité essentielle ?', a: r`Pôle : $|f| \to +\infty$. Éliminable : $f$ bornée au voisinage du point. Essentielle : ni l'un ni l'autre ; les images des voisinages pointés sont denses.` },
      { q: 'Énoncé du lemme de Schwarz ?', a: r`Si $f : \mathbb{D} \to \mathbb{D}$ est holomorphe et $f(0) = 0$, alors $|f(z)| \leq |z|$ et $|f'(0)| \leq 1$, avec égalité (en un $z \neq 0$, ou pour $f'(0)$) seulement pour les rotations.` },
      { q: 'Théorème de Rouché ?', a: r`Si $|f - g| < |f|$ sur un cercle, $f$ et $g$ (holomorphes au voisinage du disque fermé) ont autant de zéros dans le disque, avec multiplicité.` },
      { q: r`Pôles et résidus de $\Gamma$ ?`, a: r`Pôles simples en $-n$, $n \in \mathbb{N}$, de résidu $\dfrac{(-1)^n}{n!}$.` }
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
    X(1, 1, 'Résidu en un pôle triple', 'Calculer un résidu',
      r`Calculez le résidu en $0$ de $f(z) = \dfrac{e^{2z}}{z^3}$.`, '2',
      r`Le résidu est un coefficient du développement de Laurent : lequel ?`,
      r`Il faut le coefficient de $z^2$ dans le développement de $e^{2z}$.`,
      r`$e^{2z} = 1 + 2z + \frac{(2z)^2}{2} + \cdots$, donc $f(z) = \frac{1}{z^3} + \frac{2}{z^2} + \frac{2}{z} + \cdots$. Le résidu est le coefficient de $\frac{1}{z}$ : **2**.`),
    Q(2, 1, 'Reconnaître une singularité', 'Classer une singularité isolée',
      r`Quelle est la nature de la singularité en $0$ de $f(z) = \dfrac{\sin z}{z^2}$ ?`,
      [r`Un pôle simple`, r`Un pôle double`, r`Une singularité éliminable`, r`Une singularité essentielle`], 0,
      r`Comparez l'ordre d'annulation du numérateur et celui du dénominateur en $0$.`,
      r`Écrivez les premiers termes du développement de $\sin z$, puis divisez par $z^2$.`,
      r`$\sin z = z - \frac{z^3}{6} + \cdots$, donc $f(z) = \frac{1}{z} - \frac{z}{6} + \cdots$ : pôle simple, de résidu $1$. Le dénominateur s'annule à l'ordre $2$, mais le numérateur s'annule à l'ordre $1$.`),
    X(3, 1, 'Nombre de tours d\'un chemin fermé', 'Calculer un indice',
      r`Soit $\gamma(t) = e^{it} + 3e^{-2it}$ pour $t \in [0 ; 2\pi]$. Calculez l'indice de $\gamma$ par rapport à $0$.`, '-2',
      r`Lequel des deux termes a le plus grand module ? Mettez-le en facteur.`,
      r`$\gamma(t) = 3e^{-2it}\left(1 + \frac{1}{3}e^{3it}\right)$, et le second facteur reste dans le disque $D(1, 1)$.`,
      r`$\gamma(t) = 3e^{-2it}w(t)$ avec $w(t) = 1 + \frac{1}{3}e^{3it}$. L'indice d'un produit est la somme des indices, car $\frac{\gamma'}{\gamma}$ est la somme des dérivées logarithmiques. Le chemin $w$ reste dans $D\left(1, \frac{1}{2}\right)$, qui ne contient pas $0$ : son indice est nul. Celui de $t \mapsto 3e^{-2it}$ est $-2$. Réponse : **-2**.`),
    X(4, 2, 'Rayon de convergence sans calcul de coefficients', 'Exploiter l\'analyticité',
      r`Quel est le rayon de convergence de la série de Taylor en $z_0 = 3$ de la fonction $f(z) = \dfrac{z}{z^2 + 16}$ ?`, '5',
      r`Où la fonction cesse-t-elle d'être holomorphe ?`,
      r`Le rayon est la distance de $z_0$ au pôle le plus proche.`,
      r`$f$ est holomorphe sur $\mathbb{C} \setminus \{4i, -4i\}$. Sa série de Taylor en $3$ converge sur le plus grand disque ouvert centré en $3$ où $f$ est holomorphe, de rayon $|3 - 4i| = \sqrt{9 + 16} = 5$. Elle ne converge pas sur un disque plus grand, car $|f(z)| \to +\infty$ en $\pm 4i$. Réponse : **5**.`),
    X(5, 2, 'Une intégrale trigonométrique', 'Appliquer le théorème des résidus',
      r`On écrit $\displaystyle\int_0^{2\pi}\frac{d\theta}{5 + 4\cos\theta} = k\pi$. Donnez $k$.`, '2/3',
      r`Posez $z = e^{i\theta}$ : l'intégrale devient une intégrale sur le cercle unité.`,
      r`$\cos\theta = \frac{1}{2}\left(z + \frac{1}{z}\right)$ et $d\theta = \frac{dz}{iz}$. Quel pôle est dans le disque unité ?`,
      r`On obtient $\displaystyle\int_{|z| = 1}\frac{dz}{i(2z^2 + 5z + 2)} = \int_{|z| = 1}\frac{dz}{i(2z + 1)(z + 2)}$. Seul le pôle $-\frac{1}{2}$ est dans le disque unité, de résidu $\frac{1}{i} \times \frac{1}{2 \times \frac{3}{2}} = \frac{1}{3i}$. L'intégrale vaut $2i\pi \times \frac{1}{3i} = \frac{2\pi}{3}$ : $k =$ **2/3**.`),
    Q(6, 2, 'Identifier une fonction par ses valeurs', 'Utiliser le prolongement analytique',
      r`Combien existe-t-il de fonctions $f$ holomorphes sur le disque unité ouvert telles que $f\left(\dfrac{1}{n}\right) = \dfrac{1}{n + 1}$ pour tout entier $n \geq 2$ ?`,
      [r`Une seule : $f(z) = \dfrac{z}{1 + z}$`, r`Une seule : $f(z) = \dfrac{1}{1 + z}$`, r`Aucune`, r`Une infinité`], 0,
      r`Écrivez $\frac{1}{n + 1}$ comme une fonction de $\frac{1}{n}$.`,
      r`L'ensemble $\left\{\frac{1}{n}\right\}$ a-t-il un point d'accumulation dans le disque ?`,
      r`$\frac{1}{n + 1} = \frac{1/n}{1 + 1/n}$. La fonction $z \mapsto \frac{z}{1 + z}$ est holomorphe sur le disque unité ouvert (son pôle $-1$ est au bord) et convient. Les points $\frac{1}{n}$ s'accumulent en $0$, qui est dans le disque, ouvert connexe : c'est la seule.`),
    X(7, 3, 'Compter des zéros par comparaison', 'Appliquer le théorème de Rouché',
      r`Combien le polynôme $P(z) = z^8 - 4z^5 + z^2 - 1$ a-t-il de zéros, comptés avec multiplicité, dans le disque unité ouvert ?`, '5',
      r`Quel terme domine les autres quand $|z| = 1$ ?`,
      r`Comparez $P$ à $f(z) = -4z^5$ sur le cercle unité.`,
      r`Pour $|z| = 1$, $|P(z) + 4z^5| = |z^8 + z^2 - 1| \leq 3 < 4 = |-4z^5|$. Par le théorème de Rouché, $P$ et $-4z^5$ ont le même nombre de zéros dans $\mathbb{D}$, comptés avec multiplicité : **5**.`),
    X(8, 3, 'Fonctions entières à croissance contrôlée', 'Utiliser les inégalités de Cauchy',
      r`Soit $E$ l'espace vectoriel complexe des fonctions entières $f$ pour lesquelles il existe $C > 0$ tel que $|f(z)| \leq C(1 + |z|)^{7/2}$ pour tout $z \in \mathbb{C}$. Quelle est la dimension de $E$ ?`, '4',
      r`Majorez les coefficients de la série de Taylor de $f$ en $0$.`,
      r`$|a_n| \leq C\dfrac{(1 + r)^{7/2}}{r^n}$ pour tout $r > 0$ : que se passe-t-il quand $r \to +\infty$ ?`,
      r`Pour $n \geq 4$, les inégalités de Cauchy donnent $|a_n| \leq C\frac{(1 + r)^{7/2}}{r^n} \to 0$ quand $r \to +\infty$, donc $a_n = 0$ : $f$ est un polynôme de degré au plus $3$. Réciproquement, ces polynômes conviennent, car $|z|^k \leq (1 + |z|)^{7/2}$ pour $k \leq 3$. Donc $E = \mathbb{C}_3[X]$, de dimension **4**.`),
    Q(9, 3, 'Comportement en 0 et à l\'infini', 'Utiliser les singularités éliminables',
      r`Soit $f$ holomorphe sur $\mathbb{C}^*$, bornée au voisinage de $0$, et telle que $f(z) \to 0$ quand $|z| \to +\infty$. Quelle est la conclusion la plus précise ?`,
      [r`$f$ est nulle`, r`$f$ est constante, mais pas forcément nulle`, r`$f(z) = \dfrac{c}{z}$ avec $c \in \mathbb{C}$`, r`$f$ est un polynôme en $\dfrac{1}{z}$`], 0,
      r`Que dit le théorème de Riemann sur la singularité en $0$ ?`,
      r`Une fois prolongée en $0$, $f$ est entière. Est-elle bornée ?`,
      r`$f$ est bornée au voisinage de $0$ : la singularité est éliminable et $f$ se prolonge en une fonction entière. Elle tend vers $0$ à l'infini, donc elle est bornée, donc constante (Liouville), et sa limite à l'infini est $0$ : $f = 0$. La fonction $\frac{1}{z}$ n'est pas bornée au voisinage de $0$.`),
    X(10, 4, 'Résidus et comportement à l\'infini', 'Appliquer le théorème des résidus',
      r`Calculez $\displaystyle\frac{1}{2i\pi}\int_{|z| = 2}\frac{z^{14}}{(z^5 - 1)^2}\,dz$, le cercle étant parcouru une fois dans le sens direct.`, '2',
      r`Les dix pôles (comptés avec leurs ordres) sont tous dans le disque : il y a plus simple que de calculer cinq résidus.`,
      r`Développez la fonction en puissances de $\frac{1}{z}$ pour $|z| > 1$, puis intégrez terme à terme.`,
      r`Pour $|z| > 1$, $\frac{z^{14}}{(z^5 - 1)^2} = z^4(1 - z^{-5})^{-2} = z^4\sum_{k \geq 0}(k + 1)z^{-5k} = z^4 + 2z^{-1} + 3z^{-6} + \cdots$, avec convergence normale sur le cercle $|z| = 2$. En intégrant terme à terme, seul le terme en $z^{-1}$ contribue : l'intégrale vaut **2**.`),
    X(11, 4, 'Un problème extrémal', 'Utiliser le principe du maximum',
      r`Parmi les fonctions $f$ holomorphes de $\mathbb{D}$ dans $\mathbb{D}$ telles que $f(0) = 0$ et $f\left(\frac{1}{2}\right) = 0$, quelle est la plus grande valeur possible de $|f'(0)|$ ?`, '1/2',
      r`Dans la preuve du lemme de Schwarz, on divise $f$ par $z$. Par quoi diviser ici ?`,
      r`La fonction $b(z) = \dfrac{z - \frac{1}{2}}{1 - \frac{z}{2}}$ est de module $1$ sur le cercle unité.`,
      r`La fonction $g(z) = \frac{f(z)}{zb(z)}$ a deux singularités éliminables et se prolonge en une fonction holomorphe sur $\mathbb{D}$. Pour $r < 1$ proche de $1$, le principe du maximum donne $|g| \leq \max_{|w| = r}\frac{1}{r|b(w)|}$ sur $D(0, r)$, et ce maximum tend vers $1$ quand $r \to 1$ : $|g| \leq 1$. Donc $|f'(0)| = |g(0)|\,|b(0)| \leq \frac{1}{2}$. L'égalité est atteinte par $f(z) = zb(z)$. Réponse : **1/2**.`),
    X(12, 4, 'Un résidu de la fonction Gamma', 'Prolonger une fonction',
      r`On prolonge $\Gamma$ en une fonction méromorphe sur $\mathbb{C}$ à l'aide de $\Gamma(z + 1) = z\Gamma(z)$. Calculez son résidu en $-3$.`, '-1/6',
      r`Exprimez $\Gamma(z)$ à l'aide de $\Gamma(z + 4)$.`,
      r`$\Gamma(z) = \dfrac{\Gamma(z + 4)}{z(z + 1)(z + 2)(z + 3)}$, et $z + 4$ vaut $1$ en $z = -3$.`,
      r`$\Gamma(z) = \frac{\Gamma(z + 4)}{z(z + 1)(z + 2)(z + 3)}$ sur $\{\operatorname{Re}z > -4\}$. En $-3$, le pôle est simple et $\operatorname{Res}(\Gamma, -3) = \frac{\Gamma(1)}{(-3)(-2)(-1)} = -\frac{1}{6}$. Réponse : **-1/6**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-18-ds-01', title: 'Vrai ou faux justifié : fonctions holomorphes', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple. On note $\Omega$ un ouvert connexe non vide de $\mathbb{C}$ et $\mathbb{D}$ le disque unité ouvert.

1. Si $f$ et $g$ sont holomorphes sur $\Omega$ et $fg = 0$, alors $f = 0$ ou $g = 0$.
2. Si $f$ est holomorphe sur $\Omega$ et $|f|$ est constante, alors $f$ est constante.
3. Si $f$ est holomorphe sur $\mathbb{D} \setminus \{0\}$ et $|f(z)| \leq \dfrac{1}{\sqrt{|z|}}$, alors $f$ se prolonge en une fonction holomorphe sur $\mathbb{D}$.
4. Il existe une fonction entière $f$ telle que $f(z)^2 = z$ pour tout $z \in \mathbb{C}$.
5. Une fonction entière qui ne s'annule pas est constante.`,
      solution: r`**1. Vrai.** Supposons $f \neq 0$ : il existe $a \in \Omega$ tel que $f(a) \neq 0$. Par continuité, $f$ ne s'annule pas sur un disque $D(a, r) \subset \Omega$, donc $g$ est nulle sur ce disque. Comme $\Omega$ est connexe, $g = 0$ par prolongement analytique.

**2. Vrai.** Tout point de $\Omega$ est un maximum local de $|f|$ : le principe du maximum s'applique. Preuve directe : si $|f|^2 = c$ avec $c \neq 0$, alors $\bar f = \frac{c}{f}$ est holomorphe, donc $f + \bar f$ et $\frac{f - \bar f}{i}$ sont holomorphes et à valeurs réelles, donc constantes.

**3. Vrai.** $|zf(z)| \leq \sqrt{|z|} \to 0$ quand $z \to 0$. Vérifions que la singularité est éliminable : pour $0 < r < 1$ et $n \geq 1$, le coefficient $a_{-n}$ du développement de Laurent vérifie $|a_{-n}| \leq r^n\max_{|z| = r}|f(z)| \leq r^{n - 1/2}$, qui tend vers $0$ quand $r \to 0$. Donc $a_{-n} = 0$ pour tout $n \geq 1$, et $f$ est la somme d'une série entière sur $\mathbb{D} \setminus \{0\}$.

**4. Faux.** On aurait $f(0) = 0$, et en dérivant $2f(z)f'(z) = 1$, d'où $0 = 1$ en $z = 0$. Autre argument : l'ordre du zéro de $f^2$ en $0$ serait pair, alors que celui de $z$ est $1$.

**5. Faux.** $z \mapsto e^z$ ne s'annule pas et n'est pas constante. (En revanche, une fonction entière sans zéro est de la forme $e^g$ avec $g$ entière, car $\frac{f'}{f}$ a une primitive sur $\mathbb{C}$.)`
    },
    {
      id: 'agreg-18-ds-02', title: 'Intégrales oscillantes : sinus cardinal et Fresnel', difficulty: 3, points: 8,
      statement: r`Pour $R > 0$, on note $C_R$ le demi-cercle $\theta \mapsto Re^{i\theta}$, $\theta \in [0 ; \pi]$.

1. Soit $g$ une fonction continue sur $\{z : |z| \geq R_0, \operatorname{Im}z \geq 0\}$ et $M(R) = \max_{C_R}|g|$. Montrer que $\left|\displaystyle\int_{C_R}g(z)e^{iz}\,dz\right| \leq \pi M(R)$. Qu'en déduit-on si $g(z) \to 0$ quand $|z| \to +\infty$ ?
2. Soit $f$ une fonction ayant un pôle simple en $0$, de résidu $c$. Montrer que $\displaystyle\int_{C_\varepsilon}f(z)\,dz \to i\pi c$ quand $\varepsilon \to 0^+$.
3. En déduire que $\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,dx = \frac{\pi}{2}$. Cette intégrale est-elle absolument convergente ?
4. Calculer $\displaystyle\int_0^{+\infty}\frac{1 - \cos x}{x^2}\,dx$, puis, pour $a, b \geq 0$, $\displaystyle\int_0^{+\infty}\frac{\cos(ax) - \cos(bx)}{x^2}\,dx$.
5. En intégrant $e^{iz^2}$ sur le bord du secteur $\{re^{i\theta} : 0 \leq r \leq R, 0 \leq \theta \leq \frac{\pi}{4}\}$, montrer que
$$\int_0^{+\infty}e^{ix^2}\,dx = \frac{\sqrt{\pi}}{2}\,e^{i\pi/4},$$
et en déduire $\displaystyle\int_0^{+\infty}\cos(x^2)\,dx$. On rappelle que $\displaystyle\int_0^{+\infty}e^{-t^2}\,dt = \frac{\sqrt{\pi}}{2}$.`,
      solution: r`**1.** Sur $C_R$, $|e^{iz}| = e^{-R\sin\theta}$. Donc, par symétrie autour de $\frac{\pi}{2}$ et avec l'inégalité de convexité $\sin\theta \geq \frac{2\theta}{\pi}$ sur $\left[0 ; \frac{\pi}{2}\right]$,
$$\left|\int_{C_R}g(z)e^{iz}\,dz\right| \leq M(R)R\int_0^\pi e^{-R\sin\theta}\,d\theta \leq 2M(R)R\int_0^{\pi/2}e^{-2R\theta/\pi}\,d\theta \leq 2M(R)R \times \frac{\pi}{2R} = \pi M(R).$$
Si $g(z) \to 0$ à l'infini, l'intégrale tend vers $0$ quand $R \to +\infty$ (lemme de Jordan). La longueur du demi-cercle tend pourtant vers l'infini : c'est la décroissance de $|e^{iz}|$ qui compense.

**2.** Au voisinage de $0$, $f(z) = \frac{c}{z} + h(z)$ avec $h$ holomorphe, donc bornée. Alors
$$\int_{C_\varepsilon}f(z)\,dz = c\int_0^\pi\frac{i\varepsilon e^{i\theta}}{\varepsilon e^{i\theta}}\,d\theta + \int_{C_\varepsilon}h(z)\,dz = i\pi c + O(\varepsilon).$$

**3.** Soit $f(z) = \frac{e^{iz}}{z}$ et $0 < \varepsilon < R$. Elle est holomorphe sur $\mathbb{C} \setminus i\mathbb{R}_-$, ouvert étoilé par rapport à $i$. Son intégrale est nulle sur le contour formé de $[\varepsilon ; R]$, de $C_R$, de $[-R ; -\varepsilon]$ et de $C_\varepsilon$ parcouru en sens inverse. Or
$$\int_{-R}^{-\varepsilon}\frac{e^{ix}}{x}\,dx + \int_\varepsilon^R\frac{e^{ix}}{x}\,dx = \int_\varepsilon^R\frac{e^{ix} - e^{-ix}}{x}\,dx = 2i\int_\varepsilon^R\frac{\sin x}{x}\,dx.$$
Quand $R \to +\infty$, l'intégrale sur $C_R$ tend vers $0$ (question 1 avec $g(z) = \frac{1}{z}$). Quand $\varepsilon \to 0$, celle sur $C_\varepsilon$ tend vers $i\pi$ (question 2, $c = 1$). Donc $2i\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,dx - i\pi = 0$.
L'intégrale n'est pas absolument convergente : $\displaystyle\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx \geq \frac{2}{(k + 1)\pi}$, terme général d'une série divergente.

**4.** On intègre par parties sur $[\varepsilon ; A]$ :
$$\int_\varepsilon^A\frac{1 - \cos x}{x^2}\,dx = \left[-\frac{1 - \cos x}{x}\right]_\varepsilon^A + \int_\varepsilon^A\frac{\sin x}{x}\,dx.$$
Le crochet tend vers $0$ aux deux bornes, donc l'intégrale vaut $\frac{\pi}{2}$. Pour $a > 0$, le changement de variable $u = ax$ donne $\displaystyle\int_0^{+\infty}\frac{1 - \cos(ax)}{x^2}\,dx = \frac{\pi a}{2}$, formule encore vraie pour $a = 0$. Par différence,
$$\int_0^{+\infty}\frac{\cos(ax) - \cos(bx)}{x^2}\,dx = \frac{\pi}{2}(b - a).$$

**5.** La fonction $e^{iz^2}$ est entière : son intégrale sur le bord du secteur est nulle. Sur le rayon $z = te^{i\pi/4}$, $iz^2 = i \cdot it^2 = -t^2$, donc
$$\int_0^Re^{ix^2}\,dx + \int_0^{\pi/4}e^{iR^2e^{2i\theta}}iRe^{i\theta}\,d\theta - e^{i\pi/4}\int_0^Re^{-t^2}\,dt = 0.$$
Sur l'arc, $\left|e^{iR^2e^{2i\theta}}\right| = e^{-R^2\sin(2\theta)} \leq e^{-4R^2\theta/\pi}$ (car $0 \leq 2\theta \leq \frac{\pi}{2}$). L'intégrale sur l'arc est majorée par $R\displaystyle\int_0^{+\infty}e^{-4R^2\theta/\pi}\,d\theta = \frac{\pi}{4R} \to 0$. On obtient la convergence et la valeur annoncée quand $R \to +\infty$. En prenant la partie réelle,
$$\int_0^{+\infty}\cos(x^2)\,dx = \frac{\sqrt{\pi}}{2} \times \frac{\sqrt{2}}{2} = \frac{\sqrt{2\pi}}{4}.$$`
    },
    {
      id: 'agreg-18-ds-03', title: 'Zéros, limites et injectivité', difficulty: 4, points: 10,
      statement: r`Soit $\Omega$ un ouvert **connexe** de $\mathbb{C}$. On admet que $\Omega \setminus \{a\}$ est connexe pour tout $a \in \Omega$. Les zéros sont comptés avec multiplicité.

**Partie A : compter les zéros**
1. Soit $f$ holomorphe sur $\Omega$, $\overline{D}(a, r) \subset \Omega$, et $C$ le cercle de centre $a$ et de rayon $r$, parcouru une fois dans le sens direct. On suppose que $f$ ne s'annule pas sur $C$. Montrer que $\displaystyle\frac{1}{2i\pi}\int_C\frac{f'(z)}{f(z)}\,dz$ est le nombre de zéros de $f$ dans $D(a, r)$.
2. Soit $g$ holomorphe sur $\Omega$ telle que $|f - g| < |f|$ sur $C$. Montrer que $f$ et $g$ ont le même nombre de zéros dans $D(a, r)$.

**Partie B : passage à la limite**
Soit $(f_n)$ une suite de fonctions holomorphes sur $\Omega$, convergeant vers $f$ uniformément sur tout compact.

3. On suppose qu'aucune $f_n$ ne s'annule sur $\Omega$. Montrer que $f$ est identiquement nulle ou ne s'annule pas.
4. On suppose les $f_n$ injectives. Montrer que $f$ est injective ou constante.
5. Soit $P_n(z) = \displaystyle\sum_{k=0}^n\frac{z^k}{k!}$ et $R > 0$. Montrer que, pour $n$ assez grand, tous les zéros de $P_n$ sont de module strictement supérieur à $R$.

**Partie C : fonctions injectives**
6. Soit $f$ holomorphe non constante sur $\Omega$, $a \in \Omega$, et $m$ l'ordre du zéro de $f - f(a)$ en $a$. Montrer qu'il existe $r, s > 0$ tels que tout $w$ vérifiant $0 < |w - f(a)| < s$ ait exactement $m$ antécédents distincts dans $D(a, r)$. En déduire que $f(\Omega)$ est ouvert et que, si $f$ est injective, $f'$ ne s'annule pas.
7. Déterminer toutes les fonctions entières injectives.`,
      solution: r`**1.** $f$ n'est pas identiquement nulle, donc ses zéros dans le compact $\overline{D}(a, r)$ sont en nombre fini, et il existe $r' > r$ tel que $D(a, r') \subset \Omega$ et que $f$ n'ait pas d'autre zéro dans $D(a, r')$. En un zéro $b$ d'ordre $m$, $f(z) = (z - b)^mh(z)$ avec $h(b) \neq 0$, donc $\frac{f'}{f} = \frac{m}{z - b} + \frac{h'}{h}$ a un pôle simple en $b$, de résidu $m$. Le théorème des résidus dans $D(a, r')$ donne le résultat, les indices valant $1$.

**2.** L'inégalité stricte entraîne que $f$ et $g$ ne s'annulent pas sur $C$ : si $f(z) = 0$, on aurait $|g(z)| < 0$ ; si $g(z) = 0$, on aurait $|f(z)| < |f(z)|$. Soit $h = \frac{g}{f}$, définie et holomorphe au voisinage de $C$. Alors $\frac{h'}{h} = \frac{g'}{g} - \frac{f'}{f}$. Sur $C$, $|h - 1| < 1$, donc $h$ y est à valeurs dans $D(1, 1)$, où la détermination principale du logarithme est holomorphe. Par compacité de $C$, $h$ est encore à valeurs dans $D(1, 1)$ au voisinage de $C$, et $\frac{h'}{h}$ y a pour primitive $\operatorname{Log} \circ h$. Donc $\int_C\frac{h'}{h} = 0$, et la question 1 conclut.

**3.** $f$ est holomorphe par le théorème de Weierstrass. Supposons $f$ non identiquement nulle et $f(a) = 0$. Le zéro $a$ est isolé : il existe $r > 0$ tel que $\overline{D}(a, r) \subset \Omega$ et que $f$ ne s'annule pas sur le cercle $C$. Soit $\mu = \min_C|f| > 0$. Pour $n$ assez grand, $|f_n - f| < \mu \leq |f|$ sur $C$. Par la question 2, $f_n$ a autant de zéros que $f$ dans $D(a, r)$, donc au moins un : contradiction.

**4.** Supposons $f$ non injective : $f(a) = f(b)$ avec $a \neq b$. Sur l'ouvert connexe $\Omega' = \Omega \setminus \{a\}$, les fonctions $g_n(z) = f_n(z) - f_n(a)$ ne s'annulent pas, car $f_n$ est injective. Elles convergent uniformément sur tout compact vers $g = f - f(a)$, qui s'annule en $b \in \Omega'$. Par la question 3, $g$ est identiquement nulle, donc $f$ est constante.

**5.** Sur $\overline{D}(0, R)$, $|e^z| = e^{\operatorname{Re}z} \geq e^{-R}$. La suite $(P_n)$ converge vers $\exp$ uniformément sur ce disque : pour $n$ assez grand, $|P_n(z) - e^z| < e^{-R} \leq |e^z|$, donc $P_n(z) \neq 0$ pour $|z| \leq R$.

**6.** Les fonctions $f - f(a)$ et $f'$ ne sont pas identiquement nulles ($\Omega$ est connexe et $f$ n'est pas constante), donc leurs zéros sont isolés. On choisit $r > 0$ tel que $\overline{D}(a, r) \subset \Omega$ et que $f(z) \neq f(a)$ et $f'(z) \neq 0$ pour $0 < |z - a| \leq r$. Soit $s = \min_{|z - a| = r}|f(z) - f(a)| > 0$ et $w$ tel que $0 < |w - f(a)| < s$. Sur le cercle,
$$\big|(f(z) - f(a)) - (f(z) - w)\big| = |w - f(a)| < s \leq |f(z) - f(a)|.$$
D'après la question 2, $f - w$ a autant de zéros que $f - f(a)$ dans $D(a, r)$, c'est-à-dire $m$. Aucun n'est égal à $a$, car $w \neq f(a)$, donc $f'$ ne s'y annule pas : ces zéros sont simples, donc distincts. Il y a bien $m$ antécédents.
*Conséquences.* $f(\Omega)$ contient $D(f(a), s)$ pour tout $a \in \Omega$ : c'est un ouvert. Si $f$ est injective, $m = 1$ pour tout $a$, c'est-à-dire $f'(a) \neq 0$.

**7.** Soit $f$ entière injective ; elle n'est pas constante. L'image $U = f(\mathbb{D})$ est un ouvert non vide (question 6), et par injectivité $f(\{|z| > 1\})$ ne rencontre pas $U$ : elle n'est pas dense dans $\mathbb{C}$. Donc $g(z) = f\left(\frac{1}{z}\right)$, holomorphe sur $\mathbb{D} \setminus \{0\}$, n'a pas de singularité essentielle en $0$ (Casorati-Weierstrass). C'est un pôle ou une singularité éliminable : il existe $k \in \mathbb{N}$ et $K > 0$ tels que $|f(z)| \leq K|z|^k$ pour $|z|$ assez grand. Les inégalités de Cauchy montrent que $f$ est un polynôme. D'après la question 6, le polynôme $f'$ n'a pas de racine dans $\mathbb{C}$ : il est constant, non nul. Donc $f(z) = \alpha z + \beta$ avec $\alpha \neq 0$, et réciproquement ces fonctions conviennent. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Le dénominateur s'annule à l'ordre $2$, mais le numérateur s'annule lui aussi en $0$ : à quel ordre ?`,
      r`Une singularité éliminable demande que $f$ soit bornée près de $0$. Que fait $\frac{\sin z}{z^2}$ quand $z \to 0$ ?`,
      r`Une singularité essentielle demande une infinité de puissances négatives. Combien en reste-t-il quand on divise le développement de $\sin z$ par $z^2$ ?`
    ],
    6: [
      r`Vérifiez en $z = \frac1n$ : cette fonction y vaut $\frac{n}{n + 1}$.`,
      r`Divisez le numérateur et le dénominateur de $\frac{1}{n + 1}$ par $n$ : que devient cette valeur en fonction de $\frac1n$ ?`,
      r`Les points $\frac1n$ s'accumulent en $0$, qui appartient au disque : que dit le principe des zéros isolés ?`
    ],
    9: [
      r`Une constante non nulle tend-elle vers $0$ à l'infini ?`,
      r`Si $c \neq 0$, cette fonction est-elle bornée au voisinage de $0$ ?`,
      r`Un polynôme non constant en $\frac1z$ est-il borné au voisinage de $0$ ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
