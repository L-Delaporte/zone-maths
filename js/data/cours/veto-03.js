/**
 * Cours veto-03 : suites réelles et séries. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-03'] = {
    title: 'VB-03 : Suites réelles et séries',
    domain: 'Analyse',
    intro: r`Combien d'animaux dans l'élevage l'an prochain, et dans dix ans ? Une suite décrit une grandeur relevée à intervalles réguliers : chaque année, chaque jour, à chaque génération.

**La question du chapitre :** que devient cette grandeur à long terme ? Se stabilise-t-elle, explose-t-elle, oscille-t-elle ?

Les séries répondent à une question voisine : que vaut une somme d'une infinité de termes ? Tu en auras besoin pour les lois géométrique et de Poisson.`,
    prerequis: [{ id: 'veto-01', pour: 'la récurrence, les sommes et la borne supérieure' }, { id: 'veto-02', pour: 'l\'équation du second degré et la forme exponentielle' }],
    objectives: [
      'Exprimer le terme général d\'une suite arithmético-géométrique ou récurrente linéaire d\'ordre 2.',
      'Démontrer une convergence par encadrement, par limite monotone ou avec deux suites adjacentes.',
      'Lever une indétermination avec les croissances comparées et les équivalents.',
      r`Suivre un plan d'étude pour une suite $u_{n+1} = f(u_n)$ et calculer ses termes en Python.`,
      'Trouver la nature d\'une série et calculer sa somme dans les cas de référence.'
    ],
    keyPoints: [
      {
        title: '1. Les suites dont on sait calculer le terme général',
        content: r`:::propriete Rappels
• Arithmétique de raison $r$ : $u_{n+1} = u_n + r$, donc $u_n = u_0 + nr$.
• Géométrique de raison $q$ : $u_{n+1} = qu_n$, donc $u_n = u_0q^n$.
:::

| Raison $q$ | Comportement de $(q^n)$ |
| --- | --- |
| $q > 1$ | tend vers $+\infty$ |
| $q = 1$ | constante, égale à $1$ |
| $-1 < q < 1$ | tend vers $0$ |
| $q \le -1$ | pas de limite |

Une suite **arithmético-géométrique** vérifie $u_{n+1} = au_n + b$, avec $a \neq 1$. Chaque étape multiplie, puis ajoute.

:::methode
1. On cherche la suite constante solution : le réel $\ell$ tel que $\ell = a\ell + b$.
2. On pose $v_n = u_n - \ell$. Alors $v_{n+1} = av_n$ : $(v_n)$ est géométrique.
3. On écrit $v_n$, puis $u_n = v_n + \ell$.
:::

La formule générale n'est pas au programme : refais ces trois étapes à chaque fois.

:::demonstration de l'étape 2
On soustrait les deux égalités $u_{n+1} = au_n + b$ et $\ell = a\ell + b$. Le nombre $b$ disparaît : $u_{n+1} - \ell = a(u_n - \ell)$.
:::

:::exemple Un médicament pris chaque jour
Chaque jour, l'organisme élimine la moitié du produit, puis le chien reçoit $10$ mg : $u_{n+1} = 0{,}5u_n + 10$ et $u_0 = 10$.

On trouve $\ell = 20$, puis $u_n = 20 - 10 \times 0{,}5^n$. La quantité se rapproche de $20$ mg.
:::

**En Python**, une boucle calcule $u_n$ pour toute suite définie par $u_{n+1} = g(u_n)$ :` + py(`def terme(g, u0, n):
    u = u0
    for k in range(n):
        u = g(u)
    return u`) + r`La boucle fait $n$ tours, et chaque tour avance d'un rang : la fonction renvoie bien $u_n$.`
      },
      {
        title: '2. Quand chaque terme dépend des deux précédents',
        content: r`:::theoreme Récurrence linéaire d'ordre 2
Soit $u_{n+2} = au_{n+1} + bu_n$, avec $a$ et $b$ réels et $b \neq 0$. Son **équation caractéristique** est $r^2 = ar + b$.

• Deux racines réelles $r_1 \neq r_2$ : $u_n = \lambda r_1^n + \mu r_2^n$.
• Une racine double $r$ : $u_n = (\lambda + \mu n)r^n$.
• Deux racines conjuguées $\rho e^{\pm i\theta}$ : $u_n = \rho^n\left(\lambda\cos(n\theta) + \mu\sin(n\theta)\right)$.

Les réels $\lambda$ et $\mu$ sont déterminés de façon unique par $u_0$ et $u_1$.
:::

:::idee
On cherche d'abord des solutions géométriques. En remplaçant $u_n$ par $r^n$ dans la relation, puis en simplifiant par $r^n$, il reste $r^2 = ar + b$.
:::

:::exemple Racine double
$u_{n+2} = 4u_{n+1} - 4u_n$, $u_0 = 1$, $u_1 = 4$. L'équation $r^2 - 4r + 4 = 0$ a pour racine double $2$, donc $u_n = (\lambda + \mu n)2^n$. Les conditions donnent $\lambda = 1$ et $\mu = 1$ : $u_n = (1 + n)2^n$.

Contrôle : $u_2 = 16 - 4 = 12$ et $(1 + 2) \times 4 = 12$.
:::

:::exemple Racines complexes : une suite périodique
$u_{n+2} = u_{n+1} - u_n$. L'équation $r^2 - r + 1 = 0$ a pour solutions $e^{\pm i\pi/3}$ (module $1$, argument $\pm\pi/3$). Donc $u_n = \lambda\cos\dfrac{n\pi}{3} + \mu\sin\dfrac{n\pi}{3}$ : la suite reprend les mêmes valeurs tous les $6$ rangs.
:::

:::attention
On écrit la forme générale **avant** d'utiliser $u_0$ et $u_1$. Et ce sont les valeurs de $u_0$ et $u_1$ qui servent, pas celles de $u_1$ et $u_2$ par distraction.
:::`
      },
      {
        title: '3. Ce que veut dire « converger »',
        content: r`:::definition Limite finie
La suite $(u_n)$ converge vers $\ell$ si, pour tout $\varepsilon > 0$, il existe un rang $n_0$ tel que, pour tout $n \ge n_0$, $|u_n - \ell| \le \varepsilon$.

Une suite qui ne converge pas est **divergente** : elle tend vers $\pm\infty$ ou n'a pas de limite.
:::

En clair : aussi étroite que soit la bande autour de $\ell$, tous les termes finissent par y rester. Tu dois comprendre cette phrase ; on ne te demandera pas de calcul technique avec $\varepsilon$.

:::propriete Limites et inégalités
• Si $u_n \to \ell > 0$, alors $u_n > 0$ à partir d'un certain rang.
• **Passage à la limite.** Si $u_n \le v_n$ et si les deux suites convergent, alors $\lim u_n \le \lim v_n$.
:::

:::contre-exemple Une inégalité stricte devient large
Pour tout $n \ge 1$, $0 < \dfrac{1}{n}$. Pourtant la limite vaut exactement $0$.
:::

:::propriete Termes de rangs pairs et impairs
$(u_n)$ converge vers $\ell$ si et seulement si $(u_{2n})$ et $(u_{2n+1})$ convergent **toutes les deux vers $\ell$**.
:::

:::exemple Prouver une divergence
$u_n = (-1)^n + \dfrac{1}{n}$ pour $n \ge 1$. Alors $u_{2n} = 1 + \dfrac{1}{2n} \to 1$ et $u_{2n+1} = -1 + \dfrac{1}{2n+1} \to -1$. Les limites sont différentes : $(u_n)$ diverge.
:::

:::question Une suite bornée converge-t-elle toujours ?
Non : $(-1)^n$ reste entre $-1$ et $1$, sans converger. La réciproque est vraie : toute suite convergente est bornée.
:::`
      },
      {
        title: '4. Trois théorèmes pour prouver une convergence',
        content: r`:::theoreme Encadrement (théorème des gendarmes)
Si $v_n \le u_n \le w_n$ à partir d'un certain rang et si $(v_n)$ et $(w_n)$ convergent vers le même réel $\ell$, alors $(u_n)$ converge vers $\ell$.
:::

De même, si $u_n \ge v_n$ et $v_n \to +\infty$, alors $u_n \to +\infty$.

:::exemple
$-\dfrac{1}{n} \le \dfrac{\sin n}{n} \le \dfrac{1}{n}$, donc $\dfrac{\sin n}{n} \to 0$.
:::

:::theoreme Limite monotone
• Une suite croissante et majorée converge.
• Une suite croissante non majorée tend vers $+\infty$.

Énoncés symétriques pour une suite décroissante, minorée ou non.
:::

:::attention
Ce théorème prouve que la limite **existe**. Il ne dit pas combien elle vaut : une suite croissante majorée par $5$ a une limite inférieure ou égale à $5$, pas forcément égale.
:::

:::definition Suites adjacentes
$(u_n)$ et $(v_n)$ sont adjacentes si l'une est croissante, l'autre décroissante, et si $v_n - u_n \to 0$.
:::

:::theoreme Suites adjacentes
Deux suites adjacentes convergent vers la même limite $\ell$. Si $(u_n)$ est la suite croissante, alors pour tout $n$ : $u_n \le \ell \le v_n$.
:::

:::demonstration
1. La suite $(v_n - u_n)$ est décroissante et tend vers $0$ : elle est donc positive. Ainsi $u_n \le v_n$.
2. Alors $u_n \le v_n \le v_0$ : $(u_n)$ est croissante et majorée, elle converge vers un réel $\ell$.
3. De même, $(v_n)$ est décroissante et minorée par $u_0$ : elle converge vers un réel $\ell'$.
4. $\ell' - \ell = \lim(v_n - u_n) = 0$. L'encadrement vient de la monotonie.
:::

:::exemple Encadrer une limite inconnue
Pour $n \ge 1$, soit $u_n = \sum_{k=1}^{n}\dfrac{1}{k^2}$ et $v_n = u_n + \dfrac{1}{n}$. $(u_n)$ est croissante, $v_n - u_n = \dfrac{1}{n} \to 0$ et
$$v_{n+1} - v_n = \frac{1}{(n+1)^2} - \frac{1}{n(n+1)} = \frac{-1}{n(n+1)^2} < 0$$
Elles sont adjacentes. Avec $n = 10$, on obtient $\ell$ à $0{,}1$ près : $1{,}54 \le \ell \le 1{,}65$.
:::`
      },
      {
        title: '5. Comparer des suites : croissances comparées et équivalents',
        content: r`Face à $\dfrac{n^3}{2^n}$, « l'infini sur l'infini » ne donne rien. Il faut savoir laquelle gagne.

:::theoreme Croissances comparées
Pour $\alpha > 0$ et $a > 1$ :
$$\frac{(\ln n)^\alpha}{n} \to 0 \qquad \frac{n^\alpha}{a^n} \to 0 \qquad \frac{a^n}{n!} \to 0$$
:::

À retenir, du plus lent au plus rapide : logarithme, puissances de $n$, suites géométriques, factorielle.

:::definition Suites équivalentes
Soit $(v_n)$ une suite qui ne s'annule pas à partir d'un certain rang. On dit que $u_n \sim v_n$ si $\dfrac{u_n}{v_n} \to 1$.
:::

:::propriete Usage des équivalents
• Deux suites équivalentes ont la même limite, si l'une en a une.
• On peut multiplier, diviser, élever à une puissance **constante** des équivalents.
• Un polynôme en $n$ est équivalent à son terme de plus haut degré.
:::

:::exemple
$\dfrac{3n^2 + 5n}{n^3 + 1} \sim \dfrac{3n^2}{n^3} = \dfrac{3}{n}$, donc la limite est $0$.
:::

:::contre-exemple On n'additionne pas des équivalents
$n + 1 \sim n$ et $-n \sim -n$. La somme des membres de gauche vaut $1$, celle des membres de droite vaut $0$ : rien ne correspond.
:::`
      },
      {
        title: r`6. Étudier une suite $u_{n+1} = f(u_n)$`,
        content: r`Aucun théorème général n'est exigible : l'énoncé donne toujours un plan. Le voici sur un exemple, avec $u_0 = 0$ et
$$f(x) = \frac{1}{4} + \frac{x}{4} + \frac{x^2}{2}$$

<svg class="geo-svg-figure" viewBox="0 0 400 296" width="400" height="296" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de f et droite d'équation y égale x. En partant de u0 égal à 0, on monte jusqu'à la courbe puis on rejoint horizontalement la droite, et on recommence : l'escalier se rapproche du point d'abscisse un demi où la courbe coupe la droite." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v03-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="42" y1="264" x2="372" y2="264" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v03-g)"/><line x1="42" y1="264" x2="42" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v03-g)"/><polyline points="42,264 361.4,22.1" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-linejoin="round"/><polyline points="42,163.2 46,162.4 50,161.6 54,160.8 58,160 62,159.1 66,158.2 69.9,157.3 73.9,156.4 77.9,155.5 81.9,154.5 85.9,153.5 89.9,152.5 93.9,151.4 97.9,150.4 101.9,149.3 105.9,148.2 109.9,147.1 113.9,145.9 117.8,144.7 121.8,143.5 125.8,142.3 129.8,141.1 133.8,139.8 137.8,138.5 141.8,137.2 145.8,135.9 149.8,134.5 153.8,133.1 157.8,131.7 161.8,130.3 165.8,128.9 169.7,127.4 173.7,125.9 177.7,124.4 181.7,122.8 185.7,121.3 189.7,119.7 193.7,118.1 197.7,116.5 201.7,114.8 205.7,113.1 209.7,111.4 213.7,109.7 217.6,108 221.6,106.2 225.6,104.4 229.6,102.6 233.6,100.8 237.6,98.9 241.6,97 245.6,95.1 249.6,93.2 253.6,91.3 257.6,89.3 261.6,87.3 265.5,85.3 269.5,83.3 273.5,81.2 277.5,79.1 281.5,77 285.5,74.9 289.5,72.7 293.5,70.6 297.5,68.4 301.5,66.1 305.5,63.9 309.5,61.6 313.5,59.3 317.4,57 321.4,54.7 325.4,52.3 329.4,50 333.4,47.6 337.4,45.1 341.4,42.7 345.4,40.2 349.4,37.7 353.4,35.2 357.4,32.7 361.4,30.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="42,264 42,163.2 175.1,163.2 175.1,125.4 225,125.4 225,104.7 252.3,104.7 252.3,91.9 269.2,91.9 269.2,83.5 280.3,83.5 280.3,77.6 288,77.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round"/><line x1="175.1" y1="163.2" x2="175.1" y2="264" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><text x="175.1" y="282" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₁</text><line x1="225" y1="125.4" x2="225" y2="264" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><text x="225" y="282" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₂</text><line x1="252.3" y1="104.7" x2="252.3" y2="264" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><text x="257.3" y="282" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₃</text><circle cx="308.1" cy="62.4" r="4.5" fill="var(--text-main, #0f172a)"/><line x1="308.1" y1="62.4" x2="308.1" y2="264" stroke="var(--text-main, #0f172a)" stroke-width="1" stroke-dasharray="5 4"/><text x="308.1" y="282" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">½</text><text x="38" y="282" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₀</text><text x="371.4" y="46.1" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">y = x</text><text x="116.5" y="122.9" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">y = f(x)</text></svg>

On part de $u_0$ sur l'axe, on monte à la courbe pour lire $u_1$, puis on reporte cette valeur sur l'axe grâce à la droite $y = x$. L'escalier suggère une limite : l'abscisse du premier croisement.

:::methode Le plan d'étude
1. **Points fixes.** On résout $f(x) = x$ : $2x^2 - 3x + 1 = 0$, donc $x = \dfrac{1}{2}$ ou $x = 1$.
2. **Intervalle stable.** $f$ est croissante sur $\left[0 ; \dfrac{1}{2}\right]$, $f(0) = \dfrac{1}{4}$ et $f\left(\dfrac{1}{2}\right) = \dfrac{1}{2}$. Par récurrence, $0 \le u_n \le \dfrac{1}{2}$.
3. **Monotonie.** $u_0 \le u_1$ et $f$ est croissante, donc $u_n \le u_{n+1}$ par récurrence.
4. **Convergence.** Croissante et majorée, $(u_n)$ converge vers un réel $\ell$ de $\left[0 ; \dfrac{1}{2}\right]$.
5. **Valeur de la limite.** $f$ est continue, donc $f(\ell) = \ell$, et $\ell = \dfrac{1}{2}$.
:::

:::propriete Limite et point fixe
Si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$.
:::

:::attention
Les solutions de $f(\ell) = \ell$ sont seulement des **candidats**. Il faut avoir prouvé la convergence avant. Et si $f$ est décroissante, $(u_n)$ n'est pas monotone : on étudie séparément $(u_{2n})$ et $(u_{2n+1})$.
:::

**À quelle vitesse ?** Ici $u_{n+1} - \dfrac{1}{2} = \dfrac{1 + u_n}{2}\left(u_n - \dfrac{1}{2}\right)$. Comme $\dfrac{1 + u_n}{2} \le \dfrac{3}{4}$, une récurrence donne $\left|u_n - \dfrac{1}{2}\right| \le \dfrac{1}{2}\left(\dfrac{3}{4}\right)^n$.

**Recherche de seuil.** Ce programme renvoie le premier rang où $u_n$ dépasse une valeur donnée :` + py(`def seuil(g, u0, valeur):
    u = u0
    n = 0
    while u < valeur:
        u = g(u)
        n = n + 1
    return n`) + r`:::question La boucle s'arrête-t-elle toujours ?
Non. Si la suite reste sous la valeur demandée, la condition est toujours vraie et le programme tourne sans fin. Avec notre exemple, demander $0{,}6$ bloquerait l'ordinateur. On étudie donc la limite avant de lancer le calcul.
:::`
      },
      {
        title: '7. Une somme infinie peut-elle avoir une valeur ?',
        content: r`:::definition Série
La série $\sum u_n$ **converge** si la suite des sommes partielles $S_n = \sum_{k=0}^{n} u_k$ converge. Sa **somme** est alors $\sum_{k=0}^{+\infty} u_k = \lim S_n$.
:::

:::idee
Coupe un gâteau en deux, puis la moitié restante en deux, et ainsi de suite. Les parts $\dfrac{1}{2}, \dfrac{1}{4}, \dfrac{1}{8}, \dots$ sont en nombre infini, et leur somme vaut un gâteau.
:::

:::theoreme Condition nécessaire
Si $\sum u_n$ converge, alors $u_n \to 0$. Donc si $u_n$ ne tend pas vers $0$, la série diverge : on dit qu'elle diverge **grossièrement**.
:::

:::demonstration
Pour $n \ge 1$, $u_n = S_n - S_{n-1}$. Si $S_n \to S$, alors $S_{n-1} \to S$ aussi, donc $u_n \to S - S = 0$.
:::

:::theoreme Séries de référence
Pour $|q| < 1$ :
$$\sum_{n=0}^{+\infty} q^n = \frac{1}{1-q} \qquad \sum_{n=1}^{+\infty} nq^{n-1} = \frac{1}{(1-q)^2}$$
$$\sum_{n=2}^{+\infty} n(n-1)q^{n-2} = \frac{2}{(1-q)^3}$$
Pour $|q| \ge 1$, ces trois séries divergent. Pour tout réel $x$ :
$$\sum_{n=0}^{+\infty}\frac{x^n}{n!} = e^x$$
Enfin, $\sum_{n \ge 1}\dfrac{1}{n^2}$ converge, et la **série harmonique** $\sum_{n \ge 1}\dfrac{1}{n}$ diverge.
:::

:::contre-exemple Le terme tend vers 0, la série diverge
$\dfrac{1}{n} \to 0$. Mais, pour tout $n \ge 1$, les termes de rangs $n + 1$ à $2n$ sont $n$ nombres au moins égaux à $\dfrac{1}{2n}$, donc $S_{2n} - S_n \ge \dfrac{1}{2}$. Si $(S_n)$ convergeait, cette différence tendrait vers $0$.
:::

:::exemple
$\sum_{n=1}^{+\infty}\left(\dfrac{1}{3}\right)^n = \dfrac{1}{1 - 1/3} - 1 = \dfrac{1}{2}$. On retire le terme de rang $0$, car la somme commence à $1$.
:::

:::remarque Hors programme
Le critère général sur les séries $\sum\dfrac{1}{n^\alpha}$ n'est pas au programme. Seuls les cas $\alpha = 1$ et $\alpha = 2$ sont à connaître.
:::`
      },
      {
        title: '8. Trouver la nature d\'une série : quel critère choisir ?',
        content: r`Quand $u_n \ge 0$, la suite $(S_n)$ est croissante : la série converge si et seulement si $(S_n)$ est majorée. De là viennent deux critères.

:::theoreme Séries à termes positifs
On suppose $u_n \ge 0$ et $v_n \ge 0$ à partir d'un certain rang.

• **Comparaison.** Si $u_n \le v_n$ à partir d'un certain rang et si $\sum v_n$ converge, alors $\sum u_n$ converge. Si $\sum u_n$ diverge, alors $\sum v_n$ diverge.
• **Équivalence.** Si $u_n \sim v_n$, les deux séries sont de même nature.
:::

:::theoreme Convergence absolue
Si $\sum |u_n|$ converge, alors $\sum u_n$ converge, et
$$\left|\sum_{n=0}^{+\infty} u_n\right| \le \sum_{n=0}^{+\infty} |u_n|$$
:::

**Dans quel ordre essayer ?**

| Question | Si oui |
| --- | --- |
| $u_n$ ne tend pas vers $0$ ? | la série diverge |
| Géométrique, dérivée ou exponentielle ? | formule de référence |
| Termes de signe variable ? | étudier $\sum \lvert u_n\rvert$ |
| Équivalent simple ? | comparer à $\dfrac{1}{n^2}$, $\dfrac{1}{n}$, $q^n$ |
| Majoration facile ? | critère de comparaison |

:::exemple Deux études rapides
• $\dfrac{n + 2}{n^3 + 1} \sim \dfrac{1}{n^2}$, termes positifs : la série converge.
• $\left|\dfrac{\cos n}{2^n}\right| \le \dfrac{1}{2^n}$ : la série $\sum\dfrac{\cos n}{2^n}$ converge absolument, donc converge.
:::

:::question Peut-on dire que deux séries positives équivalentes ont la même somme ?
Non, seulement la même **nature**. $\dfrac{1}{n(n+1)} \sim \dfrac{1}{n^2}$, mais la première somme vaut $1$ et la seconde dépasse $1{,}5$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : étudier une suite arithmético-géométrique',
        example: r`Un élevage compte $u_0 = 50$ animaux. Chaque année, $20\,\%$ des animaux sont vendus et $20$ jeunes sont introduits : $u_{n+1} = 0{,}8u_n + 20$. Exprimer $u_n$ et sa limite.`,
        steps: [
          r`**Chercher la constante.** $\ell = 0{,}8\ell + 20 \iff \ell = 100$.`,
          r`**Poser la suite auxiliaire.** $v_n = u_n - 100$ vérifie $v_{n+1} = 0{,}8u_n + 20 - 100 = 0{,}8v_n$. Elle est géométrique de raison $0{,}8$, et $v_0 = -50$.`,
          r`**Revenir à $u_n$.** $u_n = 100 - 50 \times 0{,}8^n$.`,
          r`**Conclure.** Comme $|0{,}8| < 1$, $u_n \to 100$ : l'effectif se stabilise vers $100$ animaux. Contrôle : $u_1 = 60$ des deux façons.`
        ]
      },
      {
        title: 'Méthode : résoudre une récurrence linéaire d\'ordre 2',
        example: r`Déterminer $u_n$ sachant que $u_0 = 3$, $u_1 = 0$ et $u_{n+2} = u_{n+1} + 2u_n$.`,
        steps: [
          r`**Équation caractéristique.** $r^2 - r - 2 = 0$ a pour racines $2$ et $-1$, donc $u_n = \lambda 2^n + \mu(-1)^n$.`,
          r`**Conditions initiales.** $\lambda + \mu = 3$ et $2\lambda - \mu = 0$, d'où $\lambda = 1$ et $\mu = 2$.`,
          r`**Conclure et contrôler.** $u_n = 2^n + 2(-1)^n$. La relation donne $u_2 = 0 + 6 = 6$, la formule $4 + 2 = 6$.`
        ]
      },
      {
        title: r`Méthode : étudier une suite $u_{n+1} = f(u_n)$ avec le plan de l'énoncé`,
        example: r`Soit $u_0 = 0$ et $u_{n+1} = \sqrt{2 + u_n}$. Montrer que $(u_n)$ converge et trouver sa limite.`,
        steps: [
          r`**Points fixes.** $\ell = \sqrt{2 + \ell}$ impose $\ell \ge 0$ et $\ell^2 - \ell - 2 = 0$ : $\ell = 2$.`,
          r`**Intervalle stable.** $f(x) = \sqrt{2 + x}$ est croissante sur $[0 ; 2]$, $f(0) = \sqrt 2$ et $f(2) = 2$. Par récurrence, $0 \le u_n \le 2$.`,
          r`**Monotonie.** $u_0 = 0 \le u_1 = \sqrt 2$, et si $u_n \le u_{n+1}$ alors $f(u_n) \le f(u_{n+1})$ : la suite est croissante.`,
          r`**Convergence, puis limite.** Croissante et majorée par $2$, elle converge vers un point fixe de $f$, car $f$ est continue. C'est $2$.`
        ]
      },
      {
        title: 'Méthode : nature et somme d\'une série à termes positifs',
        example: r`Étudier la série $\sum_{n \ge 1}\dfrac{1}{n(n+1)}$ et calculer sa somme.`,
        steps: [
          r`**Nature.** Les termes sont positifs et $\frac{1}{n(n+1)} \sim \frac{1}{n^2}$. La série $\sum\frac{1}{n^2}$ converge, donc la série étudiée converge.`,
          r`**Décomposition.** $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$, donc la somme partielle se télescope : $S_N = 1 - \frac{1}{N+1}$.`,
          r`**Somme.** $S_N \to 1$, donc $\sum_{n=1}^{+\infty}\frac{1}{n(n+1)} = 1$.`
        ]
      }
    ],
    traps: [
      r`$u_n \to 0$ est nécessaire mais **pas suffisant** pour que $\sum u_n$ converge : la série harmonique diverge.`,
      r`Les critères de comparaison et d'équivalence exigent des termes **positifs** à partir d'un certain rang.`,
      r`Une suite majorée par $M$ a une limite inférieure ou égale à $M$, pas forcément égale à $M$.`,
      r`Écrire $f(\ell) = \ell$ ne prouve pas que la suite converge. La suite $u_{n+1} = 2u_n$ avec $u_0 = 1$ a pour point fixe $0$, et tend vers $+\infty$.`,
      r`Attention à l'indice de départ : $\sum_{n=1}^{+\infty} q^n = \dfrac{q}{1-q}$ et non $\dfrac{1}{1-q}$.`,
      r`Écrire $u_n \sim 0$ n'a pas de sens : une suite équivalente ne s'annule pas.`
    ],
    recap: [
      r`Arithmético-géométrique : constante $\ell$, puis $u_n - \ell$ géométrique.`,
      r`Ordre 2 : équation caractéristique, forme générale, puis $u_0$ et $u_1$.`,
      r`Croissante et majorée $\Rightarrow$ convergente ; adjacentes $\Rightarrow$ même limite, avec un encadrement.`,
      r`Si $(u_{2n})$ et $(u_{2n+1})$ ont des limites différentes, $(u_n)$ diverge.`,
      r`$\ln n$, puis $n^\alpha$, puis $a^n$ ($a > 1$), puis $n!$ : du plus lent au plus rapide.`,
      r`Pour $u_{n+1} = f(u_n)$ : intervalle stable, monotonie, convergence, puis $f(\ell) = \ell$.`,
      r`Série : d'abord $u_n \to 0$ ?, puis référence, équivalent, comparaison ou convergence absolue.`,
      r`$\sum q^n = \dfrac{1}{1-q}$, $\sum nq^{n-1} = \dfrac{1}{(1-q)^2}$, $\sum\dfrac{x^n}{n!} = e^x$.`
    ],
    flashcards: [
      { q: r`Comment exprimer $u_n$ si $u_{n+1} = au_n + b$ ($a \neq 1$) ?`, a: r`On cherche $\ell = a\ell + b$ ; la suite $u_n - \ell$ est géométrique de raison $a$.` },
      { q: r`Forme de $u_n$ si l'équation caractéristique a une racine double $r$ ?`, a: r`$u_n = (\lambda + \mu n)r^n$.` },
      { q: r`Forme de $u_n$ si les racines sont $\rho e^{\pm i\theta}$ ?`, a: r`$u_n = \rho^n(\lambda\cos(n\theta) + \mu\sin(n\theta))$.` },
      { q: r`Que sont deux suites adjacentes ?`, a: r`L'une est croissante, l'autre décroissante, et leur différence tend vers $0$.` },
      { q: r`Comment prouver une divergence avec $(u_{2n})$ et $(u_{2n+1})$ ?`, a: r`On montre que ces deux suites ont des limites différentes.` },
      { q: r`Que veut dire $u_n \sim v_n$ ?`, a: r`Que $\dfrac{u_n}{v_n} \to 1$, où $(v_n)$ ne s'annule pas à partir d'un certain rang.` },
      { q: r`Limite de $\dfrac{a^n}{n!}$ pour $a > 1$ ?`, a: r`$0$ : la factorielle l'emporte.` },
      { q: r`Somme de $\sum_{n=0}^{+\infty} q^n$ pour $|q| < 1$ ?`, a: r`$\dfrac{1}{1-q}$.` },
      { q: r`Somme de $\sum_{n=1}^{+\infty} nq^{n-1}$ pour $|q| < 1$ ?`, a: r`$\dfrac{1}{(1-q)^2}$.` },
      { q: r`Nature de $\sum\frac{1}{n^2}$ et de $\sum\frac{1}{n}$ ?`, a: r`La première converge, la série harmonique $\sum\frac{1}{n}$ diverge.` },
      { q: r`Somme de $\sum_{n=0}^{+\infty}\frac{x^n}{n!}$ ?`, a: r`$e^x$, pour tout réel $x$.` }
    ]
  };
})();
