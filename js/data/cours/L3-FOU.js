/**
 * Cours L3-FOU : séries de Fourier. Format : README, « Cours du supérieur ». Contenu original.
 * Convention du chapitre : a_0 est la moyenne de f (partie 2 : lien avec les deux autres écritures).
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-FOU'] = {
    title: 'Séries de Fourier, polynômes trigonométriques et convergence L²',
    domain: 'Analyse Harmonique',
    intro: r`Un son, un battement de cœur, une marée : beaucoup de phénomènes se répètent. **L'idée de Fourier** est de décomposer une fonction périodique en une somme de sinus et de cosinus, comme on décompose un accord en notes.

**Les deux questions du chapitre :** comment calculer la quantité de chaque « note » (les coefficients) ? Et dans quel sens la somme redonne-t-elle la fonction de départ ? Au passage, on obtient des sommes célèbres, comme $\displaystyle\sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
    prerequis: [
      { id: 'L3-SDF', pour: 'convergences simple, uniforme et normale' },
      { id: 'L2-PRE', pour: 'projection orthogonale et théorème de Pythagore' },
      { id: 'L3-MES', pour: 'espace des fonctions de carré intégrable (résultats admis ici)' }
    ],
    objectives: [
      r`Calculer les coefficients de Fourier réels et complexes d'une fonction périodique.`,
      r`Reconnaître la convention utilisée dans un énoncé et passer de l'une à l'autre.`,
      r`Énoncer le théorème de Dirichlet et celui de convergence normale, avec leurs hypothèses.`,
      r`Démontrer l'inégalité de Bessel et l'égalité de Parseval.`,
      r`Énoncer le théorème de Fejér et en déduire la densité des polynômes trigonométriques.`,
      r`Calculer la somme de séries numériques avec Dirichlet ou Parseval.`
    ],
    keyPoints: [
      {
        title: r`1. Les coefficients de Fourier : combien de chaque fréquence ?`,
        content: r`Dans tout le chapitre, $f : \mathbb{R} \to \mathbb{C}$ est $T$-périodique et continue par morceaux. On pose $\omega = \dfrac{2\pi}{T}$. Le cas le plus courant est $T = 2\pi$, donc $\omega = 1$.

:::idee
Les fonctions $\cos(n\omega t)$ et $\sin(n\omega t)$ sont $T$-périodiques et oscillent $n$ fois par période. Pour savoir « combien » $f$ en contient, on multiplie $f$ par cette fonction et on prend la moyenne sur une période.
:::

:::definition Coefficients trigonométriques
On note $a_0(f)$ la **moyenne** de $f$ :
$$a_0(f) = \frac{1}{T}\int_0^T f(t)\,dt.$$
Pour $n \ge 1$, on pose
$$\begin{aligned} a_n(f) &= \frac{2}{T}\int_0^T f(t)\cos(n\omega t)\,dt, \\ b_n(f) &= \frac{2}{T}\int_0^T f(t)\sin(n\omega t)\,dt. \end{aligned}$$
:::

:::definition Coefficients exponentiels
Pour tout $n \in \mathbb{Z}$ :
$$c_n(f) = \frac{1}{T}\int_0^T f(t)\,e^{-in\omega t}\,dt.$$
:::

On peut intégrer sur n'importe quel intervalle de longueur $T$, par exemple $[-\pi ; \pi]$ si $T = 2\pi$ : l'intégrale d'une fonction périodique sur une période ne dépend pas de l'intervalle choisi.

:::definition Série de Fourier
Les **sommes partielles** de Fourier de $f$ sont
$$\begin{aligned} S_N(f)(t) ={} & \sum_{n=-N}^{N} c_n(f)\,e^{in\omega t} \\ ={} & a_0 + \sum_{n=1}^{N} a_n\cos(n\omega t) \\ &+ \sum_{n=1}^{N} b_n\sin(n\omega t). \end{aligned}$$
La **série de Fourier** de $f$ est la suite de ces sommes.
:::

:::exemple La dent de scie
Soit $f$ la fonction $2\pi$-périodique telle que $f(t) = t$ sur $]-\pi ; \pi[$ et $f(\pi) = 0$.

• $f$ est impaire, donc $a_n = 0$ pour tout $n \ge 0$.
• Une intégration par parties donne
$$\begin{aligned} b_n &= \frac{2}{\pi}\int_0^\pi t\sin(nt)\,dt \\ &= \frac{2}{\pi} \times \frac{-\pi\cos(n\pi)}{n} = \frac{2(-1)^{n+1}}{n}. \end{aligned}$$

La série de Fourier est donc $2\left(\sin t - \dfrac{\sin 2t}{2} + \dfrac{\sin 3t}{3} - \dots\right)$.
:::

:::attention
Pour l'instant, rien ne dit que cette série converge, ni que sa somme est $f$. C'est l'objet des parties 5 à 8.
:::`
      },
      {
        title: r`2. Trois écritures pour la même série`,
        content: r`Les livres et les énoncés n'utilisent pas tous les mêmes coefficients. **La série de Fourier est toujours la même** : seule l'écriture change.

Dans ce cours, $a_0$ désigne la moyenne de $f$. D'autres auteurs utilisent la formule $\frac{2}{T}\int_0^T f(t)\cos(n\omega t)\,dt$ aussi pour $n = 0$. Leur $a_0$ est alors le **double** de la moyenne, et la série commence par $\frac{a_0}{2}$.

:::remarque Les trois conventions côte à côte
**1. Celle de ce cours : $a_0$ est la moyenne.**

• Série : $a_0 + \sum\limits_{n \ge 1} \big(a_n\cos(n\omega t) + b_n\sin(n\omega t)\big)$.
• Moyenne de $|f|^2$ : $|a_0|^2 + \frac{1}{2}\sum\limits_{n \ge 1} \left(|a_n|^2 + |b_n|^2\right)$.

**2. L'autre convention réelle : $\frac{a_0}{2}$ est la moyenne.**

• Série : $\frac{a_0}{2} + \sum\limits_{n \ge 1} \big(a_n\cos(n\omega t) + b_n\sin(n\omega t)\big)$.
• Moyenne de $|f|^2$ : $\frac{|a_0|^2}{4} + \frac{1}{2}\sum\limits_{n \ge 1} \left(|a_n|^2 + |b_n|^2\right)$.

**3. Les exponentielles : $c_0$ est la moyenne.**

• Série : $\sum\limits_{n \in \mathbb{Z}} c_n\,e^{in\omega t}$.
• Moyenne de $|f|^2$ : $\sum\limits_{n \in \mathbb{Z}} |c_n|^2$.
:::

La formule qui donne la moyenne de $|f|^2$ s'appelle l'égalité de Parseval. Elle est démontrée dans la partie 8.

:::propriete Passer d'une écriture à l'autre
• Pour $n \ge 1$, les $a_n$ et les $b_n$ sont **les mêmes** dans les deux conventions réelles. Seul $a_0$ change.
• Avec la convention du cours : $c_0 = a_0$ et, pour $n \ge 1$,
$$c_n = \frac{a_n - ib_n}{2}, \qquad c_{-n} = \frac{a_n + ib_n}{2}.$$
• Dans l'autre sens : $a_n = c_n + c_{-n}$ et $b_n = i(c_n - c_{-n})$.
:::

Ces relations viennent des formules d'Euler, par exemple $\cos(n\omega t) = \frac{1}{2}\left(e^{in\omega t} + e^{-in\omega t}\right)$.

:::exemple La même fonction, trois écritures
Soit $f(t) = 3 + 4\cos t$. La moyenne de $f^2$ vaut $17$ avec les trois formules.

| Écriture | Coefficients | Moyenne de $f^2$ |
|:---|:---|:---|
| Ce cours | $a_0 = 3$, $a_1 = 4$ | $3^2 + \frac{4^2}{2} = 17$ |
| Autre convention | $a_0 = 6$, $a_1 = 4$ | $\frac{6^2}{4} + \frac{4^2}{2} = 17$ |
| Exponentielles | $c_0 = 3$, $c_1 = c_{-1} = 2$ | $3^2 + 2^2 + 2^2 = 17$ |
:::

:::methode Le réflexe à prendre
Avant tout calcul, regarde le **premier terme** de la série dans l'énoncé : $a_0$, ou $\frac{a_0}{2}$ ? En cas de doute, teste la formule avec $f = 1$, dont la moyenne vaut $1$.
:::

:::question Un énoncé donne $a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi} f(t)\,dt$. Quelle est la convention, et comment s'écrit la série ?
Pour $f = 1$, on trouve $a_0 = 2$ : c'est le double de la moyenne. La série commence donc par $\frac{a_0}{2}$, et le premier terme de Parseval est $\frac{a_0^2}{4}$.
:::`
      },
      {
        title: r`3. Calculer plus vite : parité et dérivation`,
        content: r`:::propriete Parité
• Si $f$ est **paire**, alors $b_n = 0$ pour tout $n$, et $a_n = \dfrac{4}{T}\int_0^{T/2} f(t)\cos(n\omega t)\,dt$ pour $n \ge 1$.
• Si $f$ est **impaire**, alors $a_n = 0$ pour tout $n \ge 0$, et $b_n = \dfrac{4}{T}\int_0^{T/2} f(t)\sin(n\omega t)\,dt$.
:::

:::propriete Une majoration simple
Pour tout $n \in \mathbb{Z}$ : $\quad |c_n(f)| \le \dfrac{1}{T}\int_0^T |f(t)|\,dt$.
:::

Pour les théorèmes qui suivent, il faut préciser une notion de régularité.

:::definition Fonction $\mathcal{C}^1$ par morceaux
$f$ est $\mathcal{C}^1$ par morceaux s'il existe une subdivision $0 = t_0 < t_1 < \dots < t_p = T$ telle que, sur chaque $]t_j ; t_{j+1}[$, $f$ soit $\mathcal{C}^1$ et que $f$ et $f'$ aient des limites **finies** aux deux bornes.

On note alors $f(t^-)$ et $f(t^+)$ les limites à gauche et à droite de $f$ en $t$.
:::

:::propriete Dérivation
Si $f$ est **continue** et $\mathcal{C}^1$ par morceaux, alors $c_n(f') = in\omega\,c_n(f)$ pour tout $n \in \mathbb{Z}$.
:::

:::demonstration
1. Sur chaque morceau $[t_j ; t_{j+1}]$, on intègre par parties :
$$\begin{gathered} \int_{t_j}^{t_{j+1}} f'(t)\,e^{-in\omega t}\,dt = \left[f(t)\,e^{-in\omega t}\right]_{t_j}^{t_{j+1}} \\ {} + in\omega\int_{t_j}^{t_{j+1}} f(t)\,e^{-in\omega t}\,dt. \end{gathered}$$
2. On additionne sur tous les morceaux. Comme $f$ est continue, les crochets se télescopent. Il reste $f(T)\,e^{-in\omega T} - f(0) = f(T) - f(0) = 0$, par périodicité.
3. On divise par $T$ : $c_n(f') = in\omega\,c_n(f)$.
:::

:::idee La régularité se lit sur les coefficients
D'après cette formule, $c_n(f) = \frac{c_n(f')}{in\omega}$ : pouvoir dériver $f$ fait gagner un facteur $\frac{1}{n}$. **Plus $f$ est régulière, plus ses coefficients tendent vite vers $0$.**
:::

:::exemple Trois vitesses, pour $T = 2\pi$
• La dent de scie (discontinue) : coefficients en $\frac{1}{n}$.
• La fonction égale à $|t|$ sur $[-\pi ; \pi]$ (continue, avec des angles) : coefficients en $\frac{1}{n^2}$.
• Un polynôme trigonométrique, comme $3 + 4\cos t$ : coefficients nuls à partir d'un certain rang.
:::

:::question Pourquoi faut-il que $f$ soit continue dans la formule de dérivation ?
Sinon les crochets ne se compensent plus. Prenons la fonction égale à $-1$ sur $]-\pi ; 0[$ et à $1$ sur $]0 ; \pi[$. Sa dérivée est nulle sur chaque morceau, donc $c_n(f') = 0$ pour tout $n$. Pourtant ses coefficients $c_n(f)$ ne sont pas tous nuls.
:::`
      },
      {
        title: r`4. Une projection orthogonale : l'inégalité de Bessel`,
        content: r`:::idee
On regarde les fonctions comme des vecteurs, avec un produit scalaire. La somme partielle $S_N(f)$ est alors la **projection orthogonale** de $f$ sur un espace de dimension finie : c'est l'élément de cet espace le plus proche de $f$.
:::

:::definition Cadre géométrique
Sur l'espace $L^2$ des fonctions $T$-périodiques de carré intégrable sur une période, on pose
$$\begin{gathered} \langle f, g \rangle = \frac{1}{T}\int_0^T f(t)\,\overline{g(t)}\,dt, \\ \|f\|_2 = \sqrt{\langle f, f \rangle}. \end{gathered}$$
On note $e_n(t) = e^{in\omega t}$ pour $n \in \mathbb{Z}$. Un **polynôme trigonométrique** de degré au plus $N$ est un élément de $\mathcal{P}_N = \text{Vect}(e_n, |n| \le N)$.
:::

On admet ici les propriétés de $L^2$, étudiées dans le chapitre L3-MES. Toute fonction continue par morceaux est dans $L^2$.

:::propriete
La famille $(e_n)_{n \in \mathbb{Z}}$ est orthonormée, et $c_n(f) = \langle f, e_n \rangle$.
:::

En effet, $\langle e_n, e_m \rangle = \frac{1}{T}\int_0^T e^{i(n - m)\omega t}\,dt$ vaut $1$ si $n = m$ et $0$ sinon.

<svg class="geo-svg-figure" viewBox="0 0 420 225" width="420" height="225" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle rectangle : le vecteur f, sa projection orthogonale S N de f sur l'espace P N des polynômes trigonométriques, et un autre élément P de cet espace. La distance de f à sa projection est plus courte que la distance de f à P." xmlns="http://www.w3.org/2000/svg"><defs><marker id="fou-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="fou-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker></defs><path d="M15 200 L365 200 L405 140 L55 140 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.1" stroke="var(--fig-vert, #047857)" stroke-width="1.2" stroke-linejoin="round"/><line x1="40" y1="170" x2="250" y2="45" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#fou-b)"/><line x1="40" y1="170" x2="250" y2="170" stroke="var(--fig-vert, #047857)" stroke-width="2.4" marker-end="url(#fou-v)"/><line x1="250" y1="45" x2="250" y2="170" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="5 4"/><line x1="250" y1="45" x2="340" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="3 4"/><circle cx="340" cy="170" r="4" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M236 170 L236 156 L250 156" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.3" stroke-linejoin="round"/><text x="258" y="40" font-family="system-ui, sans-serif" font-size="17" fill="var(--fig-bleu, #2563eb)" font-weight="700">f</text><text x="196" y="190" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-vert, #047857)" font-weight="700">S</text><text x="206" y="194" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-vert, #047857)" font-weight="700">N</text><text x="217" y="190" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-vert, #047857)" font-weight="700">(f)</text><text x="349" y="175" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" font-weight="700">P</text><text x="34" y="190" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">O</text><text x="244" y="140" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="end">écart minimal</text><text x="20" y="220" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">espace des polynômes trigonométriques de degré ≤ N</text></svg>

:::theoreme Meilleure approximation
$S_N(f)$ est la projection orthogonale de $f$ sur $\mathcal{P}_N$. Pour tout $P \in \mathcal{P}_N$ :
$$\|f - S_N(f)\|_2 \le \|f - P\|_2.$$
:::

:::theoreme Inégalité de Bessel
La série $\sum |c_n(f)|^2$ converge et
$$\sum_{n \in \mathbb{Z}} |c_n(f)|^2 \le \|f\|_2^2 = \frac{1}{T}\int_0^T |f(t)|^2\,dt.$$
:::

:::demonstration des deux théorèmes
1. **Orthogonalité.** Pour $|k| \le N$ : $\langle S_N(f), e_k \rangle = \sum_{|n| \le N} c_n(f)\,\langle e_n, e_k \rangle = c_k(f) = \langle f, e_k \rangle$. Donc $f - S_N(f)$ est orthogonal à tous les éléments de $\mathcal{P}_N$.
2. **Meilleure approximation.** Soit $P \in \mathcal{P}_N$. Alors $S_N(f) - P \in \mathcal{P}_N$, et Pythagore donne
$$\begin{aligned} \|f - P\|_2^2 ={} & \|f - S_N(f)\|_2^2 \\ &+ \|S_N(f) - P\|_2^2 \\ \ge{} & \|f - S_N(f)\|_2^2. \end{aligned}$$
3. **Pythagore encore**, avec $P = 0$ :
$$\begin{gathered} \|f\|_2^2 = \|f - S_N(f)\|_2^2 + \sum_{|n| \le N} |c_n(f)|^2. \\ (\star) \end{gathered}$$
4. **Bessel.** Donc $\sum_{|n| \le N} |c_n(f)|^2 \le \|f\|_2^2$ pour tout $N$. Les sommes partielles d'une série à termes positifs sont majorées : la série converge, et sa somme vérifie la même majoration.
:::

:::corollaire Lemme de Riemann-Lebesgue
$c_n(f) \to 0$ quand $|n| \to +\infty$. De même, $a_n(f) \to 0$ et $b_n(f) \to 0$.
:::

En effet, $|c_n(f)|^2$ est le terme général d'une série convergente. Ce lemme reste vrai pour une fonction seulement **intégrable** sur une période (admis ici ; on approche $f$ par des fonctions continues).

:::exemple Meilleure approximation de la dent de scie
Pour $f(t) = t$ sur $]-\pi ; \pi[$, on a trouvé $b_1 = 2$ et $b_2 = -1$. Parmi toutes les fonctions $\alpha + \beta\cos t + \gamma\sin t$, la plus proche de $f$ au sens de $\|\cdot\|_2$ est donc $2\sin t$.
:::

:::question On passe de $\mathcal{P}_1$ à $\mathcal{P}_2$ pour mieux approcher $f$. Faut-il recalculer les premiers coefficients ?
Non. Chaque $c_n(f) = \langle f, e_n \rangle$ se calcule indépendamment des autres, car la famille est orthonormée. On ajoute simplement les nouveaux termes.
:::`
      },
      {
        title: r`5. En un point fixé : le théorème de Dirichlet`,
        content: r`:::theoreme Dirichlet
Si $f$ est $T$-périodique et **$\mathcal{C}^1$ par morceaux**, alors, pour tout $t \in \mathbb{R}$,
$$S_N(f)(t) \to \frac{f(t^+) + f(t^-)}{2}.$$
En particulier, la série converge vers $f(t)$ en tout point où $f$ est continue.
:::

:::exemple Avec la dent de scie
$f(t) = t$ sur $]-\pi ; \pi[$ est $\mathcal{C}^1$ par morceaux. En $t = \frac{\pi}{2}$, où $f$ est continue :
$$\begin{aligned} \frac{\pi}{2} &= 2\sum_{n \ge 1} \frac{(-1)^{n+1}}{n}\sin\left(\frac{n\pi}{2}\right) \\ &= 2\left(1 - \frac{1}{3} + \frac{1}{5} - \dots\right). \end{aligned}$$
Donc $1 - \dfrac{1}{3} + \dfrac{1}{5} - \dfrac{1}{7} + \dots = \dfrac{\pi}{4}$.
:::

La preuve écrit $S_N(f)$ comme une intégrale contre une fonction explicite.

:::propriete Noyau de Dirichlet
Pour $T = 2\pi$, on pose $D_N(t) = \sum\limits_{n=-N}^{N} e^{int}$. Alors, pour $t \notin 2\pi\mathbb{Z}$,
$$D_N(t) = \frac{\sin\left(\left(N + \frac{1}{2}\right)t\right)}{\sin\left(\frac{t}{2}\right)},$$
et $S_N(f)(x) = \dfrac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)\,D_N(t)\,dt$.
:::

:::demonstration du théorème de Dirichlet, pour $T = 2\pi$
1. $D_N$ est paire et $\frac{1}{2\pi}\int_{-\pi}^{\pi} D_N = 1$, car seul le terme $n = 0$ contribue. Donc $\frac{1}{2\pi}\int_0^\pi D_N = \frac{1}{2}$.
2. On fixe $x$ et on pose $h(t) = f(x + t) + f(x - t)$. On regroupe $t$ et $-t$ dans l'intégrale :
$$S_N(f)(x) = \frac{1}{2\pi}\int_0^\pi h(t)\,D_N(t)\,dt.$$
3. On pose $\ell = \frac{1}{2}\left(f(x^+) + f(x^-)\right)$. D'après l'étape 1, $\ell = \frac{1}{2\pi}\int_0^\pi 2\ell\,D_N(t)\,dt$. Donc
$$\begin{gathered} S_N(f)(x) - \ell \\ {} = \frac{1}{2\pi}\int_0^\pi g(t)\sin\left(\left(N + \tfrac{1}{2}\right)t\right)dt, \end{gathered}$$
où $g(t)$ est le quotient de $h(t) - 2\ell = f(x + t) - f(x^+) + f(x - t) - f(x^-)$ par $\sin\left(\frac{t}{2}\right)$.
4. La fonction $g$ est continue par morceaux sur $]0 ; \pi]$. Comme $f$ est $\mathcal{C}^1$ par morceaux, $g$ a aussi une limite finie en $0^+$, égale à $2\left(f'(x^+) - f'(x^-)\right)$.
5. On développe $\sin\left(\left(N + \frac{1}{2}\right)t\right) = \sin(Nt)\cos\frac{t}{2} + \cos(Nt)\sin\frac{t}{2}$.
6. On prolonge $g(t)\cos\frac{t}{2}$ et $g(t)\sin\frac{t}{2}$ par $0$ sur $]-\pi ; 0[$. Par le lemme de Riemann-Lebesgue, appliqué à ces deux fonctions, l'intégrale tend vers $0$.
:::

:::attention La continuité seule ne suffit pas
Il existe des fonctions continues dont la série de Fourier diverge en un point. Il faut une hypothèse de plus, comme $\mathcal{C}^1$ par morceaux.
:::

**Près d'une discontinuité**, la série converge en chaque point, mais mal. La figure montre le créneau égal à $-1$ puis à $1$, et deux sommes partielles.

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Créneau impair égal à moins 1 puis à 1, et deux sommes partielles de sa série de Fourier. La somme avec 15 termes de fréquence suit mieux le créneau que la somme avec 3, mais elle dépasse encore la valeur 1 près de la discontinuité en 0." xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="110" x2="395" y2="110" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="210" y1="8" x2="210" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M30 184.1 L210 184.1" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.6" stroke-linejoin="round"/><path d="M210 35.9 L390 35.9" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 110 L33 119.9 L36 129.6 L39 139 L42 148.1 L45 156.6 L48 164.6 L51 171.8 L54 178.3 L57 183.9 L60 188.6 L63 192.4 L66 195.3 L69 197.4 L72 198.5 L75 198.9 L78 198.6 L81 197.6 L84 196 L87 194 L90 191.7 L93 189.1 L96 186.4 L99 183.8 L102 181.2 L105 178.9 L108 176.8 L111 175.1 L114 173.9 L117 173.1 L120 172.9 L123 173.1 L126 173.9 L129 175.1 L132 176.8 L135 178.9 L138 181.2 L141 183.8 L144 186.4 L147 189.1 L150 191.7 L153 194 L156 196 L159 197.6 L162 198.6 L165 198.9 L168 198.5 L171 197.4 L174 195.3 L177 192.4 L180 188.6 L183 183.9 L186 178.3 L189 171.8 L192 164.6 L195 156.6 L198 148.1 L201 139 L204 129.6 L207 119.9 L210 110 L213 100.1 L216 90.4 L219 81 L222 71.9 L225 63.4 L228 55.4 L231 48.2 L234 41.7 L237 36.1 L240 31.4 L243 27.6 L246 24.7 L249 22.6 L252 21.5 L255 21.1 L258 21.4 L261 22.4 L264 24 L267 26 L270 28.3 L273 30.9 L276 33.6 L279 36.2 L282 38.8 L285 41.1 L288 43.2 L291 44.9 L294 46.1 L297 46.9 L300 47.1 L303 46.9 L306 46.1 L309 44.9 L312 43.2 L315 41.1 L318 38.8 L321 36.2 L324 33.6 L327 30.9 L330 28.3 L333 26 L336 24 L339 22.4 L342 21.4 L345 21.1 L348 21.5 L351 22.6 L354 24.7 L357 27.6 L360 31.4 L363 36.1 L366 41.7 L369 48.2 L372 55.4 L375 63.4 L378 71.9 L381 81 L384 90.4 L387 100.1 L390 110" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4" stroke-linejoin="round"/><path d="M30 110 L31.4 128.1 L32.8 145.3 L34.2 160.8 L35.5 173.9 L36.9 184.3 L38.3 191.6 L39.7 195.9 L41.1 197.4 L42.5 196.6 L43.8 194.1 L45.2 190.5 L46.6 186.6 L48 182.8 L49.4 179.7 L50.8 177.6 L52.2 176.7 L53.5 177 L54.9 178.3 L56.3 180.3 L57.7 182.6 L59.1 185 L60.5 187.1 L61.8 188.5 L63.2 189.2 L64.6 189.1 L66 188.3 L67.4 186.9 L68.8 185.2 L70.2 183.4 L71.5 181.8 L72.9 180.7 L74.3 180 L75.7 180 L77.1 180.6 L78.5 181.7 L79.8 183.1 L81.2 184.5 L82.6 185.9 L84 186.9 L85.4 187.5 L86.8 187.6 L88.2 187.1 L89.5 186.2 L90.9 185.1 L92.3 183.8 L93.7 182.6 L95.1 181.6 L96.5 181 L97.8 180.9 L99.2 181.3 L100.6 182 L102 183.1 L103.4 184.2 L104.8 185.4 L106.2 186.3 L107.5 186.9 L108.9 187.1 L110.3 186.8 L111.7 186.1 L113.1 185.1 L114.5 184 L115.8 182.9 L117.2 182 L118.6 181.4 L120 181.1 L121.4 181.4 L122.8 182 L124.2 182.9 L125.5 184 L126.9 185.1 L128.3 186.1 L129.7 186.8 L131.1 187.1 L132.5 186.9 L133.8 186.3 L135.2 185.4 L136.6 184.2 L138 183.1 L139.4 182 L140.8 181.3 L142.2 180.9 L143.5 181 L144.9 181.6 L146.3 182.6 L147.7 183.8 L149.1 185.1 L150.5 186.2 L151.8 187.1 L153.2 187.6 L154.6 187.5 L156 186.9 L157.4 185.9 L158.8 184.5 L160.2 183.1 L161.5 181.7 L162.9 180.6 L164.3 180 L165.7 180 L167.1 180.7 L168.5 181.8 L169.8 183.4 L171.2 185.2 L172.6 186.9 L174 188.3 L175.4 189.1 L176.8 189.2 L178.2 188.5 L179.5 187.1 L180.9 185 L182.3 182.6 L183.7 180.3 L185.1 178.3 L186.5 177 L187.8 176.7 L189.2 177.6 L190.6 179.7 L192 182.8 L193.4 186.6 L194.8 190.5 L196.2 194.1 L197.5 196.6 L198.9 197.4 L200.3 195.9 L201.7 191.6 L203.1 184.3 L204.5 173.9 L205.8 160.8 L207.2 145.3 L208.6 128.1 L210 110 L211.4 91.9 L212.8 74.7 L214.2 59.2 L215.5 46.1 L216.9 35.7 L218.3 28.4 L219.7 24.1 L221.1 22.6 L222.5 23.4 L223.8 25.9 L225.2 29.5 L226.6 33.4 L228 37.2 L229.4 40.3 L230.8 42.4 L232.2 43.3 L233.5 43 L234.9 41.7 L236.3 39.7 L237.7 37.4 L239.1 35 L240.5 32.9 L241.8 31.5 L243.2 30.8 L244.6 30.9 L246 31.7 L247.4 33.1 L248.8 34.8 L250.2 36.6 L251.5 38.2 L252.9 39.3 L254.3 40 L255.7 40 L257.1 39.4 L258.5 38.3 L259.8 36.9 L261.2 35.5 L262.6 34.1 L264 33.1 L265.4 32.5 L266.8 32.4 L268.2 32.9 L269.5 33.8 L270.9 34.9 L272.3 36.2 L273.7 37.4 L275.1 38.4 L276.5 39 L277.8 39.1 L279.2 38.7 L280.6 38 L282 36.9 L283.4 35.8 L284.8 34.6 L286.2 33.7 L287.5 33.1 L288.9 32.9 L290.3 33.2 L291.7 33.9 L293.1 34.9 L294.5 36 L295.8 37.1 L297.2 38 L298.6 38.6 L300 38.9 L301.4 38.6 L302.8 38 L304.2 37.1 L305.5 36 L306.9 34.9 L308.3 33.9 L309.7 33.2 L311.1 32.9 L312.5 33.1 L313.8 33.7 L315.2 34.6 L316.6 35.8 L318 36.9 L319.4 38 L320.8 38.7 L322.2 39.1 L323.5 39 L324.9 38.4 L326.3 37.4 L327.7 36.2 L329.1 34.9 L330.5 33.8 L331.8 32.9 L333.2 32.4 L334.6 32.5 L336 33.1 L337.4 34.1 L338.8 35.5 L340.2 36.9 L341.5 38.3 L342.9 39.4 L344.3 40 L345.7 40 L347.1 39.3 L348.5 38.2 L349.8 36.6 L351.2 34.8 L352.6 33.1 L354 31.7 L355.4 30.9 L356.8 30.8 L358.2 31.5 L359.5 32.9 L360.9 35 L362.3 37.4 L363.7 39.7 L365.1 41.7 L366.5 43 L367.8 43.3 L369.2 42.4 L370.6 40.3 L372 37.2 L373.4 33.4 L374.8 29.5 L376.2 25.9 L377.5 23.4 L378.9 22.6 L380.3 24.1 L381.7 28.4 L383.1 35.7 L384.5 46.1 L385.8 59.2 L387.2 74.7 L388.6 91.9 L390 110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><circle cx="210" cy="110" r="4" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="217" y="127" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="388" y="127" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">π</text><text x="36" y="103" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">−π</text><text x="203" y="40.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><text x="218" y="189.1" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">−1</text><line x1="60" y1="243" x2="88" y2="243" stroke="var(--text-main, #0f172a)" stroke-width="2.6"/><text x="94" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">créneau</text><line x1="170" y1="243" x2="198" y2="243" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4"/><text x="204" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)">N = 3</text><line x1="280" y1="243" x2="308" y2="243" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><text x="314" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">N = 15</text></svg>

:::remarque Phénomène de Gibbs
Près d'un saut de hauteur $s$, $S_N(f)$ dépasse $f$ d'environ $9$ % de $s$. Quand $N$ augmente, la bosse se rapproche du saut mais **ne disparaît pas**. La convergence n'est donc pas uniforme.
:::

:::question $f$ vaut $0$ sur $]-\pi ; 0[$ et $5$ sur $]0 ; \pi[$. Que vaut la somme de sa série de Fourier en $0$ ? Et si on pose $f(0) = 5$ ?
Dans les deux cas, la somme vaut $\frac{0 + 5}{2} = 2{,}5$. Changer la valeur de $f$ en un point ne change aucune intégrale, donc aucun coefficient.
:::`
      },
      {
        title: r`6. Convergence normale : quand $f$ est continue`,
        content: r`:::theoreme Convergence normale
Si $f$ est **continue** et $\mathcal{C}^1$ par morceaux, alors $\sum |c_n(f)| < +\infty$, et la série de Fourier de $f$ converge **normalement** vers $f$ sur $\mathbb{R}$.
:::

:::demonstration
1. $f$ est continue et $\mathcal{C}^1$ par morceaux, donc $c_n(f') = in\omega\,c_n(f)$ (partie 3).
2. Pour $n \neq 0$, l'inégalité $xy \le \frac{1}{2}(x^2 + y^2)$ donne
$$\begin{aligned} |c_n(f)| &= \frac{|c_n(f')|}{|n|\omega} \\ &\le \frac{1}{2}\left(\frac{1}{n^2\omega^2} + |c_n(f')|^2\right). \end{aligned}$$
3. $\sum \frac{1}{n^2}$ converge, et $\sum |c_n(f')|^2$ converge par l'inégalité de Bessel appliquée à $f'$. Donc $\sum |c_n(f)|$ converge.
4. Comme $\left|c_n(f)\,e^{in\omega t}\right| = |c_n(f)|$, la série converge normalement sur $\mathbb{R}$.
5. Par le théorème de Dirichlet, sa somme en chaque point est $f(t)$, car $f$ est continue.
:::

:::exemple
La fonction $2\pi$-périodique égale à $t^2$ sur $[-\pi ; \pi]$ est continue, car $(-\pi)^2 = \pi^2$, et $\mathcal{C}^1$ par morceaux. Ses coefficients sont $a_0 = \frac{\pi^2}{3}$ et $a_n = \frac{4(-1)^n}{n^2}$ (voir les méthodes). Donc, pour tout $t \in [-\pi ; \pi]$,
$$t^2 = \frac{\pi^2}{3} + 4\sum_{n \ge 1} \frac{(-1)^n}{n^2}\cos(nt).$$
:::

:::contre-exemple Sans la continuité
La dent de scie est $\mathcal{C}^1$ par morceaux, mais discontinue en $\pi$. Ses coefficients vérifient $|b_n| = \frac{2}{n}$, et $\sum \frac{2}{n}$ diverge. La convergence n'est même pas uniforme : la limite serait continue.
:::

:::attention Continue comme fonction périodique
Il faut vérifier le **raccord** entre deux périodes. La fonction $t \mapsto t$ est continue sur $[-\pi ; \pi]$, mais son prolongement périodique ne l'est pas : les valeurs $-\pi$ et $\pi$ aux deux bornes sont différentes.
:::`
      },
      {
        title: r`7. Le théorème de Fejér : prendre des moyennes`,
        content: r`:::idee
Les sommes $S_N(f)$ peuvent osciller. Leur **moyenne** oscille moins : pour une fonction continue, elle converge toujours, et uniformément.
:::

:::definition Moyennes de Fejér
Pour $N \ge 1$ : $\quad \sigma_N(f) = \dfrac{S_0(f) + S_1(f) + \dots + S_{N-1}(f)}{N}$. C'est un polynôme trigonométrique.
:::

:::theoreme Fejér
Si $f$ est **continue** et $2\pi$-périodique, alors $\sigma_N(f)$ converge **uniformément** vers $f$ sur $\mathbb{R}$.
:::

Comme pour Dirichlet, $\sigma_N(f)$ s'écrit avec un noyau :
$$\sigma_N(f)(x) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)\,F_N(t)\,dt,$$
où $F_N(t) = \dfrac{1}{N}\left(\dfrac{\sin(Nt/2)}{\sin(t/2)}\right)^2$ est le **noyau de Fejér**.

<svg class="geo-svg-figure" viewBox="0 0 420 250" width="420" height="250" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Noyau de Dirichlet pour N égal à 5 et noyau de Fejér pour N égal à 10, entre moins pi et pi. Les deux ont un grand pic en 0. Le noyau de Dirichlet oscille et prend des valeurs négatives ; celui de Fejér reste positif et très petit loin de 0." xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="168.9" x2="395" y2="168.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="210" y1="8" x2="210" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1"/><path d="M30 182.6 L31.5 182.5 L33 182 L34.5 181.4 L36 180.4 L37.5 179.2 L39 177.8 L40.5 176.2 L42 174.5 L43.5 172.6 L45 170.7 L46.5 168.7 L48 166.7 L49.5 164.8 L51 162.9 L52.5 161.1 L54 159.5 L55.5 158.1 L57 156.9 L58.5 155.9 L60 155.2 L61.5 154.8 L63 154.6 L64.5 154.8 L66 155.2 L67.5 155.9 L69 156.9 L70.5 158.2 L72 159.7 L73.5 161.4 L75 163.2 L76.5 165.2 L78 167.3 L79.5 169.5 L81 171.7 L82.5 173.8 L84 175.9 L85.5 177.8 L87 179.6 L88.5 181.2 L90 182.6 L91.5 183.7 L93 184.5 L94.5 185 L96 185.2 L97.5 185.1 L99 184.6 L100.5 183.7 L102 182.6 L103.5 181.2 L105 179.4 L106.5 177.4 L108 175.2 L109.5 172.8 L111 170.3 L112.5 167.7 L114 165.1 L115.5 162.4 L117 159.9 L118.5 157.5 L120 155.2 L121.5 153.2 L123 151.4 L124.5 150 L126 148.9 L127.5 148.2 L129 147.9 L130.5 148 L132 148.6 L133.5 149.6 L135 151.1 L136.5 152.9 L138 155.2 L139.5 157.9 L141 160.8 L142.5 164.1 L144 167.6 L145.5 171.3 L147 175 L148.5 178.8 L150 182.6 L151.5 186.3 L153 189.7 L154.5 192.9 L156 195.8 L157.5 198.2 L159 200.2 L160.5 201.6 L162 202.4 L163.5 202.5 L165 202 L166.5 200.7 L168 198.6 L169.5 195.8 L171 192.1 L172.5 187.8 L174 182.6 L175.5 176.7 L177 170.2 L178.5 163 L180 155.2 L181.5 146.9 L183 138.2 L184.5 129.2 L186 119.9 L187.5 110.5 L189 101.1 L190.5 91.7 L192 82.4 L193.5 73.4 L195 64.9 L196.5 56.7 L198 49.2 L199.5 42.3 L201 36.1 L202.5 30.8 L204 26.3 L205.5 22.8 L207 20.3 L208.5 18.7 L210 18.2 L211.5 18.7 L213 20.3 L214.5 22.8 L216 26.3 L217.5 30.8 L219 36.1 L220.5 42.3 L222 49.2 L223.5 56.7 L225 64.9 L226.5 73.4 L228 82.4 L229.5 91.7 L231 101.1 L232.5 110.5 L234 119.9 L235.5 129.2 L237 138.2 L238.5 146.9 L240 155.2 L241.5 163 L243 170.2 L244.5 176.7 L246 182.6 L247.5 187.8 L249 192.1 L250.5 195.8 L252 198.6 L253.5 200.7 L255 202 L256.5 202.5 L258 202.4 L259.5 201.6 L261 200.2 L262.5 198.2 L264 195.8 L265.5 192.9 L267 189.7 L268.5 186.3 L270 182.6 L271.5 178.8 L273 175 L274.5 171.3 L276 167.6 L277.5 164.1 L279 160.8 L280.5 157.9 L282 155.2 L283.5 152.9 L285 151.1 L286.5 149.6 L288 148.6 L289.5 148 L291 147.9 L292.5 148.2 L294 148.9 L295.5 150 L297 151.4 L298.5 153.2 L300 155.2 L301.5 157.5 L303 159.9 L304.5 162.4 L306 165.1 L307.5 167.7 L309 170.3 L310.5 172.8 L312 175.2 L313.5 177.4 L315 179.4 L316.5 181.2 L318 182.6 L319.5 183.7 L321 184.6 L322.5 185.1 L324 185.2 L325.5 185 L327 184.5 L328.5 183.7 L330 182.6 L331.5 181.2 L333 179.6 L334.5 177.8 L336 175.9 L337.5 173.8 L339 171.7 L340.5 169.5 L342 167.3 L343.5 165.2 L345 163.2 L346.5 161.4 L348 159.7 L349.5 158.2 L351 156.9 L352.5 155.9 L354 155.2 L355.5 154.8 L357 154.6 L358.5 154.8 L360 155.2 L361.5 155.9 L363 156.9 L364.5 158.1 L366 159.5 L367.5 161.1 L369 162.9 L370.5 164.8 L372 166.7 L373.5 168.7 L375 170.7 L376.5 172.6 L378 174.5 L379.5 176.2 L381 177.8 L382.5 179.2 L384 180.4 L385.5 181.4 L387 182 L388.5 182.5 L390 182.6" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4" stroke-linejoin="round"/><path d="M30 168.9 L31.5 168.9 L33 168.8 L34.5 168.7 L36 168.6 L37.5 168.4 L39 168.2 L40.5 168 L42 167.9 L43.5 167.7 L45 167.6 L46.5 167.5 L48 167.5 L49.5 167.5 L51 167.6 L52.5 167.7 L54 167.8 L55.5 168 L57 168.2 L58.5 168.4 L60 168.5 L61.5 168.7 L63 168.8 L64.5 168.9 L66 168.9 L67.5 168.9 L69 168.8 L70.5 168.7 L72 168.5 L73.5 168.3 L75 168.1 L76.5 167.9 L78 167.7 L79.5 167.5 L81 167.3 L82.5 167.2 L84 167.2 L85.5 167.2 L87 167.2 L88.5 167.4 L90 167.5 L91.5 167.7 L93 168 L94.5 168.2 L96 168.4 L97.5 168.6 L99 168.8 L100.5 168.9 L102 168.9 L103.5 168.9 L105 168.8 L106.5 168.6 L108 168.3 L109.5 168 L111 167.7 L112.5 167.4 L114 167 L115.5 166.7 L117 166.5 L118.5 166.3 L120 166.2 L121.5 166.1 L123 166.2 L124.5 166.4 L126 166.6 L127.5 166.9 L129 167.3 L130.5 167.7 L132 168 L133.5 168.4 L135 168.7 L136.5 168.8 L138 168.9 L139.5 168.8 L141 168.6 L142.5 168.3 L144 167.7 L145.5 167.1 L147 166.4 L148.5 165.6 L150 164.8 L151.5 164 L153 163.3 L154.5 162.7 L156 162.3 L157.5 162 L159 162 L160.5 162.2 L162 162.7 L163.5 163.4 L165 164.2 L166.5 165.2 L168 166.2 L169.5 167.2 L171 168.1 L172.5 168.7 L174 168.9 L175.5 168.6 L177 167.8 L178.5 166.2 L180 163.8 L181.5 160.5 L183 156.3 L184.5 151.2 L186 145.1 L187.5 138.2 L189 130.4 L190.5 122 L192 112.9 L193.5 103.5 L195 93.9 L196.5 84.3 L198 74.9 L199.5 65.9 L201 57.6 L202.5 50.2 L204 43.9 L205.5 38.7 L207 35 L208.5 32.7 L210 31.9 L211.5 32.7 L213 35 L214.5 38.7 L216 43.9 L217.5 50.2 L219 57.6 L220.5 65.9 L222 74.9 L223.5 84.3 L225 93.9 L226.5 103.5 L228 112.9 L229.5 122 L231 130.4 L232.5 138.2 L234 145.1 L235.5 151.2 L237 156.3 L238.5 160.5 L240 163.8 L241.5 166.2 L243 167.8 L244.5 168.6 L246 168.9 L247.5 168.7 L249 168.1 L250.5 167.2 L252 166.2 L253.5 165.2 L255 164.2 L256.5 163.4 L258 162.7 L259.5 162.2 L261 162 L262.5 162 L264 162.3 L265.5 162.7 L267 163.3 L268.5 164 L270 164.8 L271.5 165.6 L273 166.4 L274.5 167.1 L276 167.7 L277.5 168.3 L279 168.6 L280.5 168.8 L282 168.9 L283.5 168.8 L285 168.7 L286.5 168.4 L288 168 L289.5 167.7 L291 167.3 L292.5 166.9 L294 166.6 L295.5 166.4 L297 166.2 L298.5 166.1 L300 166.2 L301.5 166.3 L303 166.5 L304.5 166.7 L306 167 L307.5 167.4 L309 167.7 L310.5 168 L312 168.3 L313.5 168.6 L315 168.8 L316.5 168.9 L318 168.9 L319.5 168.9 L321 168.8 L322.5 168.6 L324 168.4 L325.5 168.2 L327 168 L328.5 167.7 L330 167.5 L331.5 167.4 L333 167.2 L334.5 167.2 L336 167.2 L337.5 167.2 L339 167.3 L340.5 167.5 L342 167.7 L343.5 167.9 L345 168.1 L346.5 168.3 L348 168.5 L349.5 168.7 L351 168.8 L352.5 168.9 L354 168.9 L355.5 168.9 L357 168.8 L358.5 168.7 L360 168.5 L361.5 168.4 L363 168.2 L364.5 168 L366 167.8 L367.5 167.7 L369 167.6 L370.5 167.5 L372 167.5 L373.5 167.5 L375 167.6 L376.5 167.7 L378 167.9 L379.5 168 L381 168.2 L382.5 168.4 L384 168.6 L385.5 168.7 L387 168.8 L388.5 168.9 L390 168.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><text x="32" y="201.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">−π</text><text x="388" y="201.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">π</text><line x1="40" y1="233" x2="68" y2="233" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4"/><text x="74" y="238" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)">Dirichlet, N = 5</text><line x1="225" y1="233" x2="253" y2="233" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><text x="259" y="238" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">Fejér, N = 10</text></svg>

Il a trois qualités : il est **positif**, sa moyenne vaut $1$, et il se **concentre** en $0$. Pour tout $\delta \in ]0 ; \pi[$, si $\delta \le |t| \le \pi$, alors $F_N(t) \le \dfrac{1}{N\sin^2(\delta/2)}$, qui tend vers $0$.

:::demonstration du théorème de Fejér
1. Soit $\varepsilon > 0$. Une fonction continue périodique est bornée : $|f| \le M$. Elle est aussi uniformément continue. Il existe donc $\delta \in ]0 ; \pi[$ tel que $|f(x - t) - f(x)| \le \varepsilon$ pour tout $x$ et pour $|t| \le \delta$.
2. La moyenne de $F_N$ vaut $1$ et $F_N \ge 0$. Donc $|\sigma_N(f)(x) - f(x)|$ est inférieur ou égal à
$$\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x - t) - f(x)|\,F_N(t)\,dt.$$
3. **Près de $0$** ($|t| \le \delta$) : la contribution est au plus $\varepsilon \times \frac{1}{2\pi}\int F_N = \varepsilon$.
4. **Loin de $0$** ($|t| \ge \delta$) : la contribution est au plus $\dfrac{2M}{N\sin^2(\delta/2)}$, qui est inférieure à $\varepsilon$ pour $N$ assez grand.
5. Pour $N$ assez grand, $|\sigma_N(f)(x) - f(x)| \le 2\varepsilon$ pour **tout** $x$ : la convergence est uniforme.
:::

:::corollaire
• Toute fonction continue $2\pi$-périodique est limite uniforme de polynômes trigonométriques.
• Si $f$ est continue et si sa série de Fourier converge en un point $x$, alors sa somme est $f(x)$ : la moyenne d'une suite convergente a la même limite.
• Une fonction continue dont tous les coefficients de Fourier sont nuls est la fonction nulle.
:::

:::question Deux fonctions continues ont les mêmes coefficients de Fourier. Sont-elles égales ?
Oui. Leur différence est continue et tous ses coefficients sont nuls : c'est la fonction nulle.
:::`
      },
      {
        title: r`8. L'égalité de Parseval : l'énergie se conserve`,
        content: r`L'inégalité de Bessel est en fait une égalité.

:::theoreme Parseval
Si $f$ est de carré intégrable sur une période, en particulier si $f$ est continue par morceaux, alors $\|f - S_N(f)\|_2 \to 0$ et
$$\sum_{n \in \mathbb{Z}} |c_n(f)|^2 = \frac{1}{T}\int_0^T |f(t)|^2\,dt.$$
Avec les coefficients réels du cours, le membre de gauche s'écrit
$$|a_0|^2 + \frac{1}{2}\sum_{n \ge 1} \left(|a_n|^2 + |b_n|^2\right).$$
:::

:::demonstration
On suppose d'abord $f$ continue, avec $T = 2\pi$ pour simplifier.
1. Soit $\varepsilon > 0$. Par le théorème de Fejér, il existe un polynôme trigonométrique $P \in \mathcal{P}_M$ tel que $\|f - P\|_\infty \le \varepsilon$.
2. Le carré de $\|\cdot\|_2$ est une moyenne, donc $\|f - P\|_2 \le \|f - P\|_\infty \le \varepsilon$.
3. Soit $N \ge M$. Alors $P \in \mathcal{P}_N$, et la propriété de meilleure approximation donne $\|f - S_N(f)\|_2 \le \|f - P\|_2 \le \varepsilon$.
4. Donc $\|f - S_N(f)\|_2 \to 0$. L'égalité $(\star)$ de la partie 4 donne alors
$$\begin{aligned} \sum_{|n| \le N} |c_n(f)|^2 &= \|f\|_2^2 - \|f - S_N(f)\|_2^2 \\ &\to \|f\|_2^2. \end{aligned}$$

**Cas général.** Les fonctions continues périodiques sont denses dans $L^2$ (admis). On approche $f$ par une fonction continue $g$, puis $g$ par un polynôme trigonométrique, et on reprend l'étape 3.
:::

:::exemple La somme des inverses des carrés
Pour la dent de scie, $a_n = 0$ et $b_n = \frac{2(-1)^{n+1}}{n}$. Parseval donne
$$\frac{1}{2}\sum_{n \ge 1} \frac{4}{n^2} = \frac{1}{2\pi}\int_{-\pi}^{\pi} t^2\,dt = \frac{\pi^2}{3}.$$
Donc $\sum\limits_{n \ge 1} \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$.
:::

:::remarque Vocabulaire
On dit que $(e_n)_{n \in \mathbb{Z}}$ est une **base hilbertienne** de $L^2$ : c'est une famille orthonormée dont les combinaisons linéaires sont denses.
:::

**Quel théorème pour quel résultat ?**

| Hypothèse sur $f$ périodique | Ce qui converge vers $f$ |
|:---|:---|
| carré intégrable | $S_N(f)$ en norme $\lVert\cdot\rVert_2$ (Parseval) |
| continue | $\sigma_N(f)$ uniformément (Fejér) |
| $\mathcal{C}^1$ par morceaux | $S_N(f)$ en chaque point, vers la demi-somme des limites (Dirichlet) |
| continue et $\mathcal{C}^1$ par morceaux | $S_N(f)$ normalement |

:::question La convergence de $\|f - S_N(f)\|_2$ vers $0$ entraîne-t-elle la convergence uniforme ?
Non. La norme $\|\cdot\|_2$ mesure un écart **moyen**. Pour le créneau, $\|f - S_N(f)\|_2 \to 0$, alors que la bosse de Gibbs reste : elle est de plus en plus étroite, donc elle compte de moins en moins dans la moyenne.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Calculer $\zeta(2)$ et $\zeta(4)$ avec l'onde parabolique`,
        example: r`On note $\zeta(s) = \sum\limits_{n \ge 1} \frac{1}{n^s}$. Soit $f$ la fonction $2\pi$-périodique égale à $t^2$ sur $[-\pi ; \pi]$. Calculer $\zeta(2)$ et $\zeta(4)$.`,
        steps: [
          r`**Parité et moyenne.** $f$ est paire, donc $b_n = 0$. Sa moyenne est $a_0 = \dfrac{1}{2\pi}\int_{-\pi}^{\pi} t^2\,dt = \dfrac{\pi^2}{3}$.`,
          r`**Coefficients $a_n$.** Pour $n \ge 1$, deux intégrations par parties donnent $a_n = \dfrac{2}{\pi}\int_0^\pi t^2\cos(nt)\,dt = \dfrac{4(-1)^n}{n^2}$.`,
          r`**Dirichlet en $\pi$.** $f$ est continue et $\mathcal{C}^1$ par morceaux. Comme $\cos(n\pi) = (-1)^n$ : $\pi^2 = \dfrac{\pi^2}{3} + 4\sum\limits_{n \ge 1} \dfrac{1}{n^2}$. Donc $\zeta(2) = \dfrac{\pi^2}{6}$.`,
          r`**Parseval.** $\dfrac{1}{2\pi}\int_{-\pi}^{\pi} t^4\,dt = \dfrac{\pi^4}{5}$ et $a_0^2 + \dfrac{1}{2}\sum a_n^2 = \dfrac{\pi^4}{9} + 8\,\zeta(4)$.`,
          r`**Conclusion.** $8\,\zeta(4) = \dfrac{\pi^4}{5} - \dfrac{\pi^4}{9} = \dfrac{4\pi^4}{45}$, donc $\zeta(4) = \dfrac{\pi^4}{90} \approx 1{,}082$. Contrôle : $1 + \frac{1}{16} + \frac{1}{81} \approx 1{,}075$.`
        ]
      },
      {
        title: 'Méthode : Étudier un signal créneau (point de discontinuité)',
        example: r`Soit $g$ la fonction $2\pi$-périodique impaire égale à $1$ sur $]0 ; \pi[$, et à $0$ en $0$ et en $\pi$. Étudier sa série de Fourier.`,
        steps: [
          r`**Coefficients.** $g$ est impaire, donc $a_n = 0$. Ensuite $b_n = \dfrac{2}{\pi}\int_0^\pi \sin(nt)\,dt = \dfrac{2\left(1 - (-1)^n\right)}{n\pi}$ : $b_{2k} = 0$ et $b_{2k+1} = \dfrac{4}{(2k+1)\pi}$.`,
          r`**Point de continuité.** $g$ est $\mathcal{C}^1$ par morceaux. En $t = \frac{\pi}{2}$, Dirichlet donne $1 = \dfrac{4}{\pi}\sum\limits_{k \ge 0} \dfrac{(-1)^k}{2k+1}$. Donc $\sum\limits_{k \ge 0} \dfrac{(-1)^k}{2k+1} = \dfrac{\pi}{4}$.`,
          r`**Point de discontinuité.** En $t = 0$, la somme vaut $\dfrac{1 + (-1)}{2} = 0$. C'est cohérent : tous les sinus sont nuls en $0$.`,
          r`**Parseval.** $\dfrac{1}{2\pi}\int_{-\pi}^{\pi} g^2 = 1 = \dfrac{1}{2}\sum\limits_{k \ge 0} \dfrac{16}{\pi^2(2k+1)^2}$. Donc $\sum\limits_{k \ge 0} \dfrac{1}{(2k+1)^2} = \dfrac{\pi^2}{8}$.`,
          r`**Contrôle avec $\zeta(2)$.** On sépare les entiers pairs et impairs : $\zeta(2) = \dfrac{\pi^2}{8} + \dfrac{1}{4}\zeta(2)$, d'où $\zeta(2) = \dfrac{\pi^2}{6}$.`,
          r`**Nature de la convergence.** La limite est discontinue, donc la convergence n'est pas uniforme : on observe le phénomène de Gibbs près de $0$.`
        ]
      },
      {
        title: 'Méthode : Choisir entre Dirichlet et Parseval pour calculer une somme',
        example: r`Soit $f$ la fonction $2\pi$-périodique égale à $|t|$ sur $[-\pi ; \pi]$. Calculer $\sum\limits_{k \ge 0} \dfrac{1}{(2k+1)^2}$ et $\sum\limits_{k \ge 0} \dfrac{1}{(2k+1)^4}$.`,
        steps: [
          r`**Calculer les coefficients.** $f$ est paire : $b_n = 0$, $a_0 = \dfrac{\pi}{2}$. Pour $n \ge 1$, $a_n = \dfrac{2\left((-1)^n - 1\right)}{\pi n^2}$ : $a_{2k} = 0$ et $a_{2k+1} = -\dfrac{4}{\pi(2k+1)^2}$.`,
          r`**Comparer avec la somme cherchée.** Si elle contient les **coefficients** eux-mêmes, on utilise Dirichlet en un point bien choisi. Si elle contient leurs **carrés**, on utilise Parseval.`,
          r`**Première somme : Dirichlet.** En $t = 0$, tous les cosinus valent $1$ : $0 = \dfrac{\pi}{2} - \dfrac{4}{\pi}\sum\limits_{k \ge 0} \dfrac{1}{(2k+1)^2}$. La somme vaut $\dfrac{\pi^2}{8}$.`,
          r`**Seconde somme : Parseval.** On note $\Sigma$ cette somme. $\dfrac{1}{2\pi}\int_{-\pi}^{\pi} t^2\,dt = \dfrac{\pi^2}{3}$ et $a_0^2 + \dfrac{1}{2}\sum a_n^2 = \dfrac{\pi^2}{4} + \dfrac{8}{\pi^2}\Sigma$.`,
          r`**Conclusion.** $\Sigma = \dfrac{\pi^2}{8}\left(\dfrac{\pi^2}{3} - \dfrac{\pi^2}{4}\right) = \dfrac{\pi^4}{96} \approx 1{,}015$. Contrôle : $1 + \frac{1}{81} \approx 1{,}012$.`
        ]
      },
      {
        title: 'Méthode : Passer des coefficients complexes aux coefficients réels',
        example: r`Une fonction réelle $f$, continue et $2\pi$-périodique, a pour coefficients $c_0 = 1$, $c_1 = 2 - i$, $c_2 = 3i$ et $c_n = 0$ pour $n \ge 3$. Écrire $f$ avec des cosinus et des sinus.`,
        steps: [
          r`**Compléter pour $n < 0$.** $f$ est réelle, donc $c_{-n} = \overline{c_n}$ : $c_{-1} = 2 + i$ et $c_{-2} = -3i$.`,
          r`**Calculer $a_n = c_n + c_{-n}$.** $a_1 = 4$ et $a_2 = 0$. De plus $a_0 = c_0 = 1$.`,
          r`**Calculer $b_n = i(c_n - c_{-n})$.** $b_1 = i \times (-2i) = 2$ et $b_2 = i \times 6i = -6$.`,
          r`**Conclusion.** $f(t) = 1 + 4\cos t + 2\sin t - 6\sin(2t)$.`,
          r`**Contrôle par Parseval.** $\sum |c_n|^2 = 1 + 2 \times 5 + 2 \times 9 = 29$, et $a_0^2 + \frac{1}{2}\left(4^2 + 2^2 + 6^2\right) = 1 + 28 = 29$.`
        ]
      }
    ],
    traps: [
      r`Mélanger deux conventions. Si $a_0$ est la moyenne, la série commence par $a_0$ et Parseval par $a_0^2$. Si la série commence par $\frac{a_0}{2}$, Parseval commence par $\frac{a_0^2}{4}$.`,
      r`La continuité seule n'assure pas la convergence de la série de Fourier en chaque point. Le théorème de Dirichlet suppose $f$ de classe $\mathcal{C}^1$ par morceaux.`,
      r`En un point de discontinuité, la série converge vers la demi-somme $\frac{f(t^+) + f(t^-)}{2}$, quelle que soit la valeur de $f(t)$.`,
      r`Dans la forme réelle de Parseval, ne pas oublier le facteur $\frac{1}{2}$ devant $\sum (a_n^2 + b_n^2)$.`,
      r`Pour la convergence normale, il faut $f$ continue **et** $\mathcal{C}^1$ par morceaux. Penser à vérifier la continuité au raccord entre deux périodes.`,
      r`La formule $c_n(f') = in\omega\,c_n(f)$ est fausse en général si $f$ a une discontinuité.`
    ],
    recap: [
      r`Convention du cours : $a_0 = \frac{1}{T}\int_0^T f$ est la moyenne. Pour $n \ge 1$, $a_n = \frac{2}{T}\int_0^T f\cos(n\omega t)\,dt$ et $b_n = \frac{2}{T}\int_0^T f\sin(n\omega t)\,dt$.`,
      r`$c_n = \frac{1}{T}\int_0^T f(t)\,e^{-in\omega t}\,dt$, avec $c_0 = a_0$ et $c_n = \frac{a_n - ib_n}{2}$ pour $n \ge 1$.`,
      r`$f$ paire : $b_n = 0$. $f$ impaire : $a_n = 0$.`,
      r`Dirichlet : si $f$ est $\mathcal{C}^1$ par morceaux, $S_N(f)(t) \to \frac{f(t^+) + f(t^-)}{2}$.`,
      r`Si $f$ est continue et $\mathcal{C}^1$ par morceaux, la série converge normalement vers $f$.`,
      r`Fejér : si $f$ est continue, les moyennes $\sigma_N(f)$ convergent uniformément vers $f$.`,
      r`$S_N(f)$ est la projection orthogonale de $f$ sur les polynômes trigonométriques de degré au plus $N$.`,
      r`Parseval : $\frac{1}{T}\int_0^T |f|^2 = \sum_{n \in \mathbb{Z}} |c_n|^2$, ou encore $|a_0|^2 + \frac{1}{2}\sum_{n \ge 1} (|a_n|^2 + |b_n|^2)$.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de Dirichlet avec ses hypothèses.`, a: r`Si $f$ est périodique et $\mathcal{C}^1$ par morceaux, sa série de Fourier converge en tout $t$ vers $\frac{f(t^+) + f(t^-)}{2}$.` },
      { q: r`Énoncer l'égalité de Parseval avec les $c_n$.`, a: r`$\sum_{n \in \mathbb{Z}} |c_n(f)|^2 = \frac{1}{T}\int_0^T |f(t)|^2\,dt$.` },
      { q: r`Énoncer l'égalité de Parseval avec $a_n$ et $b_n$, si $a_0$ est la moyenne de $f$.`, a: r`$|a_0|^2 + \frac{1}{2}\sum_{n \ge 1} (|a_n|^2 + |b_n|^2) = \frac{1}{T}\int_0^T |f(t)|^2\,dt$.` },
      { q: r`Une série de Fourier commence par $\frac{a_0}{2}$. Que représente $a_0$ ?`, a: r`Le double de la moyenne de $f$. Pour $n \ge 1$, les coefficients $a_n$ et $b_n$ sont les mêmes que dans la convention où $a_0$ est la moyenne.` },
      { q: r`Pourquoi l'inégalité de Bessel est-elle vraie ?`, a: r`$S_N(f)$ est une projection orthogonale de $f$. Par Pythagore, $\sum_{|n| \le N} |c_n|^2 = \|S_N(f)\|_2^2 \le \|f\|_2^2$.` },
      { q: r`Quel résultat de densité permet de passer de Bessel à Parseval ?`, a: r`La densité des polynômes trigonométriques (théorème de Fejér) : comme $S_N(f)$ est la meilleure approximation, $\|f - S_N(f)\|_2 \to 0$.` },
      { q: r`Énoncer le théorème de Fejér.`, a: r`Si $f$ est continue et $2\pi$-périodique, les moyennes $\sigma_N(f)$ de ses sommes de Fourier convergent uniformément vers $f$.` },
      { q: r`Quand la série de Fourier converge-t-elle normalement vers $f$ ?`, a: r`Quand $f$ est continue et $\mathcal{C}^1$ par morceaux.` },
      { q: r`Que dit le lemme de Riemann-Lebesgue ?`, a: r`$c_n(f) \to 0$ quand $|n| \to +\infty$, dès que $f$ est intégrable sur une période.` }
    ]
  };
})();
