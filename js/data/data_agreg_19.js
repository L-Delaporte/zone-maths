/**
 * Agrégation, chapitre 19 : séries de Fourier et transformation de Fourier.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-19';

  const COURSE = {
    title: 'AG-19 : Séries de Fourier et transformation de Fourier',
    domain: 'Analyse',
    scope: 'both',
    objectives: [
      r`Calculer des coefficients de Fourier et relier leur décroissance à la régularité de la fonction.`,
      r`Énoncer sans les confondre les théorèmes de Dirichlet, de Fejér et de Parseval.`,
      r`Utiliser le point de vue hilbertien : projection, meilleure approximation, isométrie.`,
      r`Appliquer les séries de Fourier : sommes de séries, inégalités, équation de la chaleur.`,
      r`Manier la transformation de Fourier sur $L^1$, sur l'espace de Schwartz et sur $L^2$ (externe).`
    ],
    keyPoints: [
      {
        title: '1. Coefficients et série de Fourier',
        content: r`Soit $f : \mathbb{R} \to \mathbb{C}$ une fonction $2\pi$-périodique, continue par morceaux (programme interne) ou intégrable sur $[-\pi ; \pi]$ (programme externe). Ses coefficients de Fourier sont
$$c_n(f) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(t)e^{-int}\,dt, \quad a_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\cos(nt)\,dt, \quad b_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\sin(nt)\,dt.$$
Les sommes partielles **symétriques** sont $S_N(f)(x) = \displaystyle\sum_{n=-N}^Nc_n(f)e^{inx} = \frac{a_0(f)}{2} + \sum_{n=1}^N\big(a_n(f)\cos(nx) + b_n(f)\sin(nx)\big)$.
• Pour $n \geq 1$ : $a_n = c_n + c_{-n}$ et $b_n = i(c_n - c_{-n})$. Si $f$ est paire, les $b_n$ sont nuls ; si elle est impaire, les $a_n$ sont nuls. Si $f$ est réelle, $c_{-n} = \overline{c_n}$.
• Translation : si $g(x) = f(x + h)$, $c_n(g) = e^{inh}c_n(f)$.
• **Dérivation** : si $f$ est **continue** et de classe $\mathcal{C}^1$ par morceaux, $c_n(f') = in\,c_n(f)$. C'est faux si $f$ a des sauts.
• **Convolution** : avec $(f * g)(x) = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)g(t)\,dt$, on a $c_n(f * g) = c_n(f)c_n(g)$. De plus, $S_N(f) = f * D_N$.
Pour une fonction $T$-périodique, on remplace $e^{int}$ par $e^{2i\pi nt/T}$ et la moyenne sur $[-\pi ; \pi]$ par la moyenne sur une période.`
      },
      {
        title: '2. Lemme de Riemann-Lebesgue, régularité et décroissance',
        content: r`**Lemme de Riemann-Lebesgue.** $c_n(f) \to 0$ quand $|n| \to +\infty$, pour toute $f$ intégrable sur une période.
**Régularité $\Rightarrow$ décroissance.** Si $f$ est de classe $\mathcal{C}^k$, alors $c_n(f) = \dfrac{c_n(f^{(k)})}{(in)^k} = o\left(\dfrac{1}{|n|^k}\right)$. Si $f$ est de classe $\mathcal{C}^\infty$, ses coefficients décroissent plus vite que toute puissance de $\frac{1}{|n|}$.
**Décroissance $\Rightarrow$ régularité.** Si $f$ est continue et si $\displaystyle\sum_{n \in \mathbb{Z}}|n|^k|c_n(f)| < +\infty$, alors $f$ est de classe $\mathcal{C}^k$ et sa série de Fourier se dérive $k$ fois terme à terme. C'est le cas si $c_n(f) = O(|n|^{-k-1-\varepsilon})$ avec $\varepsilon > 0$.
Ces deux énoncés ne sont pas exactement réciproques : on perd un peu plus d'une puissance de $n$.
• Une fonction $\mathcal{C}^1$ par morceaux, avec un saut, a des coefficients en $O\left(\frac{1}{|n|}\right)$, mais pas en $o\left(\frac{1}{|n|}\right)$.
• La régularité **globale**, sur $\mathbb{R}$, est celle qui compte : la fonction $2\pi$-périodique égale à $x$ sur $]-\pi ; \pi]$ n'est pas continue.`
      },
      {
        title: '3. Noyaux de Dirichlet et de Fejér',
        content: r`Le **noyau de Dirichlet** est $D_N(x) = \displaystyle\sum_{n=-N}^Ne^{inx} = \frac{\sin\left(\left(N + \frac{1}{2}\right)x\right)}{\sin\frac{x}{2}}$. Le **noyau de Fejér** est la moyenne $K_N = \dfrac{D_0 + D_1 + \cdots + D_{N-1}}{N}$ :
$$K_N(x) = \sum_{|n| < N}\left(1 - \frac{|n|}{N}\right)e^{inx} = \frac{1}{N}\left(\frac{\sin\frac{Nx}{2}}{\sin\frac{x}{2}}\right)^2.$$

| Propriété | $D_N$ | $K_N$ |
| --- | --- | --- |
| Moyenne sur une période | $1$ | $1$ |
| Signe | variable | positif |
| Masse hors de $[-\delta ; \delta]$ | ne tend pas vers $0$ en valeur absolue | tend vers $0$ |
| Norme $L^1$ (moyenne de la valeur absolue) | équivalente à $\frac{4}{\pi^2}\ln N$ | $1$ |

$(K_N)$ est une **approximation de l'unité** ; $(D_N)$ n'en est pas une. C'est ce qui explique que les moyennes $\sigma_N(f) = \dfrac{S_0(f) + \cdots + S_{N-1}(f)}{N} = f * K_N$ se comportent mieux que les sommes partielles. Comme $\|D_N\|_1$ n'est pas bornée, il existe des fonctions continues dont la série de Fourier diverge en un point (théorème de Banach-Steinhaus, hors programme, ou construction explicite).`
      },
      {
        title: '4. Théorème de Dirichlet et convergence normale',
        content: r`**Théorème de Dirichlet.** Soit $f$ une fonction $2\pi$-périodique de classe $\mathcal{C}^1$ **par morceaux**. Pour tout $x \in \mathbb{R}$,
$$S_N(f)(x) \xrightarrow[N \to +\infty]{} \frac{f(x^+) + f(x^-)}{2}.$$
En un point de continuité, la limite est $f(x)$.
**Théorème (convergence normale).** Si $f$ est de plus **continue** sur $\mathbb{R}$, alors $\displaystyle\sum_{n \in \mathbb{Z}}|c_n(f)| < +\infty$ et la série de Fourier converge normalement vers $f$.
**Preuve du second.** $|c_n(f)| = \dfrac{|c_n(f')|}{|n|} \leq \dfrac{1}{2}\left(\dfrac{1}{n^2} + |c_n(f')|^2\right)$, et $\sum|c_n(f')|^2$ converge (Bessel). La somme est continue et a les mêmes coefficients de Fourier que $f$ : elle est égale à $f$.
• **Critère utile** : si $f$ est continue et si $\sum|c_n(f)|$ converge, la série de Fourier de $f$ converge normalement vers $f$, sans autre hypothèse.
• **Phénomène de Gibbs** : au voisinage d'un saut, la convergence n'est pas uniforme. Le dépassement des sommes partielles ne tend pas vers $0$ : il tend vers environ $9\,\%$ de la hauteur du saut.
• Dirichlet est un résultat **ponctuel** : il ne dit rien sur la convergence uniforme. Celle-ci est impossible si $f$ a un saut, car une limite uniforme de fonctions continues est continue.`
      },
      {
        title: '5. Théorème de Fejér et conséquences',
        content: r`**Théorème de Fejér.** Si $f$ est continue et $2\pi$-périodique, $\sigma_N(f) \to f$ **uniformément** sur $\mathbb{R}$. Si $f$ est seulement continue par morceaux, $\sigma_N(f)(x) \to \frac{f(x^+) + f(x^-)}{2}$ en tout point. (Programme externe : si $f \in L^p$ avec $1 \leq p < +\infty$, alors $\|\sigma_N(f) - f\|_p \to 0$.)
**Conséquences.**
• **Weierstrass trigonométrique** : les polynômes trigonométriques sont denses dans l'espace des fonctions continues $2\pi$-périodiques, pour la norme uniforme.
• **Injectivité** : deux fonctions continues $2\pi$-périodiques qui ont les mêmes coefficients de Fourier sont égales.
• **Identification de la limite** : si $f$ est continue et si $S_N(f)(x_0)$ converge, alors sa limite est $f(x_0)$. En effet, les moyennes de Cesàro convergent vers la même limite, et elles tendent vers $f(x_0)$.
Contrairement aux sommes partielles, $\sigma_N(f)$ vérifie $\min f \leq \sigma_N(f) \leq \max f$ pour $f$ réelle : il n'y a pas de phénomène de Gibbs.`
      },
      {
        title: '6. Point de vue hilbertien : Bessel, Parseval',
        content: r`On munit l'espace des fonctions $2\pi$-périodiques de carré intégrable (ou des fonctions continues) du produit scalaire $\langle f, g\rangle = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}\overline{f(t)}g(t)\,dt$. La famille $(e_n)_{n \in \mathbb{Z}}$, $e_n(t) = e^{int}$, est **orthonormée**, et $c_n(f) = \langle e_n, f\rangle$.
• **Meilleure approximation** : $S_N(f)$ est la projection orthogonale de $f$ sur l'espace $\mathcal{T}_N$ des polynômes trigonométriques de degré au plus $N$. Pour tout $P \in \mathcal{T}_N$, $\|f - S_N(f)\|_2 \leq \|f - P\|_2$.
• **Inégalité de Bessel** : $\displaystyle\sum_{n=-N}^N|c_n(f)|^2 \leq \|f\|_2^2$.
**Théorème de Parseval.** Pour $f$ de carré intégrable sur une période (à l'interne : continue par morceaux), $\|f - S_N(f)\|_2 \to 0$ et
$$\frac{1}{2\pi}\int_{-\pi}^{\pi}|f(t)|^2\,dt = \sum_{n \in \mathbb{Z}}|c_n(f)|^2 = \frac{|a_0(f)|^2}{4} + \frac{1}{2}\sum_{n \geq 1}\big(|a_n(f)|^2 + |b_n(f)|^2\big).$$
En termes de structure (externe) : $(e_n)$ est une **base hilbertienne** de $L^2(\mathbb{T})$, et $f \mapsto (c_n(f))_{n \in \mathbb{Z}}$ est un **isomorphisme isométrique** de $L^2(\mathbb{T})$ sur $\ell^2(\mathbb{Z})$. La surjectivité (théorème de Riesz-Fischer) utilise la complétude de $L^2$.
La convergence en moyenne quadratique n'entraîne pas la convergence en un point donné.`
      },
      {
        title: '7. Applications classiques des séries de Fourier',
        content: r`**Sommes de séries.** Le théorème de Dirichlet et l'égalité de Parseval appliqués à $x$, $x^2$ ou $|x|$ donnent $\zeta(2) = \frac{\pi^2}{6}$, $\zeta(4) = \frac{\pi^4}{90}$, $\sum_{k \geq 0}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$, $\sum_{k \geq 0}\frac{(-1)^k}{2k+1} = \frac{\pi}{4}$.
**Inégalité de Wirtinger.** Si $f$ est $2\pi$-périodique, de classe $\mathcal{C}^1$ et de moyenne nulle, $\int_0^{2\pi}|f|^2 \leq \int_0^{2\pi}|f'|^2$, avec égalité si et seulement si $f(t) = \alpha\cos t + \beta\sin t$. Elle entraîne l'inégalité isopérimétrique.
**Équations différentielles et aux dérivées partielles.** La solution $2\pi$-périodique de $x'' + \lambda x = f(t)$ s'obtient coefficient par coefficient : $(\lambda - n^2)c_n(x) = c_n(f)$. Elle existe et est unique si $\lambda$ n'est pas le carré d'un entier. Pour l'équation de la chaleur sur le cercle, $u(t, x) = \sum_nc_n(f)e^{-n^2t}e^{inx}$ (sujet 2) : les hautes fréquences s'amortissent très vite.
**Équirépartition (critère de Weyl).** Si $\alpha$ est irrationnel, $\frac{1}{N}\sum_{k=1}^Nf(2\pi k\alpha) \to \frac{1}{2\pi}\int_0^{2\pi}f$ pour toute $f$ continue $2\pi$-périodique : on le vérifie sur les $e_n$, puis on conclut par densité des polynômes trigonométriques.`
      },
      {
        title: '8. Un exemple d\'intégrale à paramètre : la transformée de la gaussienne',
        content: r`Pour $f$ continue par morceaux et intégrable sur $\mathbb{R}$, la fonction $\hat f(\xi) = \displaystyle\int_{-\infty}^{+\infty}f(x)e^{-ix\xi}\,dx$ est continue et bornée par $\int_{\mathbb{R}}|f|$ (convergence dominée). Si $x \mapsto xf(x)$ est aussi intégrable, elle est de classe $\mathcal{C}^1$, et $\hat f\,'(\xi) = -i\displaystyle\int_{-\infty}^{+\infty}xf(x)e^{-ix\xi}\,dx$.
**Gaussienne.** Pour $f(x) = e^{-x^2/2}$, une intégration par parties donne
$$\hat f\,'(\xi) = -i\int_{-\infty}^{+\infty}xe^{-x^2/2}e^{-ix\xi}\,dx = -\xi\hat f(\xi),$$
donc $\hat f(\xi) = \hat f(0)e^{-\xi^2/2} = \sqrt{2\pi}\,e^{-\xi^2/2}$. Par changement de variable, pour $a > 0$, la transformée de $e^{-ax^2}$ est $\sqrt{\dfrac{\pi}{a}}\,e^{-\xi^2/(4a)}$ : plus une gaussienne est étroite, plus sa transformée est étalée.
**Deux autres exemples.** La transformée de $e^{-|x|}$ est $\dfrac{2}{1 + \xi^2}$ ; celle de la fonction indicatrice de $[-a ; a]$ est $\dfrac{2\sin(a\xi)}{\xi}$, qui n'est **pas** intégrable.
La normalisation varie selon les usages : $e^{-ix\xi}$ (choisie ici), $e^{-2i\pi x\xi}$, ou un facteur $\frac{1}{\sqrt{2\pi}}$. L'annoncer d'emblée et s'y tenir.`
      },
      {
        title: r`9. Transformation de Fourier sur $L^1(\mathbb{R})$`,
        scope: 'externe',
        content: r`Pour $f \in L^1(\mathbb{R})$, on pose $\hat f(\xi) = \displaystyle\int_{\mathbb{R}}f(x)e^{-ix\xi}\,dx$. Sur $\mathbb{R}^d$, on remplace $x\xi$ par $\langle x, \xi\rangle$.
• $\hat f$ est continue, $\|\hat f\|_\infty \leq \|f\|_1$, et $\hat f(\xi) \to 0$ à l'infini (**Riemann-Lebesgue**).
• **Règles de calcul** :

| Fonction | Transformée |
| --- | --- |
| $f(x - a)$ | $e^{-ia\xi}\hat f(\xi)$ |
| $e^{iax}f(x)$ | $\hat f(\xi - a)$ |
| $f(\lambda x)$, $\lambda \neq 0$ | $\frac{1}{\lvert\lambda\rvert}\hat f\left(\frac{\xi}{\lambda}\right)$ |
| $f'(x)$ ($f$ de classe $\mathcal{C}^1$, $f, f' \in L^1$) | $i\xi\hat f(\xi)$ |
| $-ixf(x)$ ($xf \in L^1$) | $\hat f\,'(\xi)$ |
| $(f * g)(x) = \int f(x - y)g(y)\,dy$ | $\hat f(\xi)\hat g(\xi)$ |

• **Formule de transfert** : pour $f, g \in L^1$, $\displaystyle\int_{\mathbb{R}}\hat fg = \int_{\mathbb{R}}f\hat g$ (Fubini).
**Théorème d'inversion.** Si $f \in L^1$ **et** $\hat f \in L^1$, alors $f(x) = \displaystyle\frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{ix\xi}\,d\xi$ pour presque tout $x$, et partout si $f$ est continue. En particulier, la transformation de Fourier est **injective** sur $L^1$.
Elle n'est pas surjective de $L^1$ sur l'espace des fonctions continues de limite nulle à l'infini.
**En probabilités**, la fonction caractéristique de $X$ est $\varphi_X(\xi) = \mathbb{E}(e^{i\xi X})$ : l'injectivité, qui s'étend aux mesures de probabilité, dit qu'elle caractérise la loi, et la règle de convolution traduit la somme de variables indépendantes.`
      },
      {
        title: r`10. Espace de Schwartz, théorie $L^2$, applications`,
        scope: 'externe',
        content: r`L'**espace de Schwartz** $\mathcal{S}(\mathbb{R})$ est l'ensemble des fonctions $\mathcal{C}^\infty$ telles que $x^pf^{(q)}(x)$ soit bornée pour tous $p, q \in \mathbb{N}$. La transformation de Fourier est une **bijection** de $\mathcal{S}(\mathbb{R})$ sur lui-même : elle échange dérivation et multiplication par la variable, donc régularité et décroissance.
**Théorème de Plancherel.** Pour $f \in L^1 \cap L^2$, $\hat f \in L^2$ et $\displaystyle\int_{\mathbb{R}}|\hat f|^2 = 2\pi\int_{\mathbb{R}}|f|^2$. Par densité, la transformation de Fourier se prolonge de façon unique en une application linéaire continue $\mathcal{F}$ de $L^2(\mathbb{R})$ dans lui-même, et $\frac{1}{\sqrt{2\pi}}\mathcal{F}$ est une **isométrie bijective**.
• Pour $f \in L^2 \setminus L^1$, $\mathcal{F}f$ n'est pas donnée par l'intégrale, qui n'a pas de sens : c'est la limite dans $L^2$ de $\int_{-A}^Af(x)e^{-ix\xi}\,dx$ quand $A \to +\infty$.
• Pour $f, g \in L^2$ : $\displaystyle\int\overline{\hat f}\hat g = 2\pi\int\bar fg$.
**Formule de Poisson** : $\displaystyle\sum_{n \in \mathbb{Z}}f(n) = \sum_{n \in \mathbb{Z}}\hat f(2\pi n)$ pour $f \in \mathcal{S}(\mathbb{R})$.
**Échantillonnage (Shannon).** Si $f \in L^2(\mathbb{R})$ et si $\hat f$ est nulle hors de $[-\pi ; \pi]$, alors $f$ est presque partout égale à une fonction continue, encore notée $f$, et $f(x) = \displaystyle\sum_{n \in \mathbb{Z}}f(n)\frac{\sin(\pi(x - n))}{\pi(x - n)}$ et $\displaystyle\int_{\mathbb{R}}|f|^2 = \sum_{n \in \mathbb{Z}}|f(n)|^2$. C'est une isométrie entre un espace de fonctions et $\ell^2(\mathbb{Z})$, obtenue en développant $\hat f$ en série de Fourier.
**Équation de la chaleur sur $\mathbb{R}$** : pour $\partial_tu = \partial_x^2u$, $u(0, \cdot) = f$, on obtient $\hat u(t, \xi) = e^{-t\xi^2}\hat f(\xi)$, donc $u(t, \cdot) = f * \dfrac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$.`
      }
    ],
    methods: [
      {
        title: 'Calculer une série de Fourier et en déduire des sommes',
        example: r`$f$ est $2\pi$-périodique et $f(x) = x^2$ sur $[-\pi ; \pi]$.`,
        steps: [
          r`**1. Parité et régularité.** $f$ est paire : $b_n = 0$. Comme $f(\pi) = f(-\pi)$, elle est continue sur $\mathbb{R}$, et de classe $\mathcal{C}^1$ par morceaux : la série convergera normalement vers $f$.`,
          r`**2. Coefficients.** $a_0 = \displaystyle\frac{2}{\pi}\int_0^\pi x^2\,dx = \frac{2\pi^2}{3}$. Pour $n \geq 1$, deux intégrations par parties donnent $a_n = \displaystyle\frac{2}{\pi}\int_0^\pi x^2\cos(nx)\,dx = \frac{4(-1)^n}{n^2}$. Ne pas oublier que le terme constant de la série est $\dfrac{a_0}{2}$.`,
          r`**3. Développement.** Pour $x \in [-\pi ; \pi]$, $x^2 = \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n \geq 1}\frac{(-1)^n}{n^2}\cos(nx)$.`,
          r`**4. Valeurs particulières.** En $x = \pi$ : $\pi^2 = \frac{\pi^2}{3} + 4\zeta(2)$, d'où $\zeta(2) = \frac{\pi^2}{6}$. En $x = 0$ : $\displaystyle\sum_{n \geq 1}\frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}$.`,
          r`**5. Parseval.** $\displaystyle\frac{1}{2\pi}\int_{-\pi}^\pi x^4\,dx = \frac{\pi^4}{5} = \frac{\pi^4}{9} + \frac{1}{2}\sum_{n \geq 1}\frac{16}{n^4}$, d'où $\zeta(4) = \dfrac{1}{8}\left(\dfrac{\pi^4}{5} - \dfrac{\pi^4}{9}\right) = \dfrac{\pi^4}{90}$.`
        ]
      },
      {
        title: 'Choisir le bon théorème de convergence',
        example: r`Le créneau (signe de $x$ sur $]-\pi ; \pi[$), la fonction $|x|$, une fonction seulement continue, une fonction de carré intégrable.`,
        steps: [
          r`**Créneau** : $\mathcal{C}^1$ par morceaux, avec sauts. Le théorème de Dirichlet donne la convergence en tout point, vers $0$ (demi-somme) aux points de $\pi\mathbb{Z}$. Pas de convergence uniforme.`,
          r`**$|x|$ sur $[-\pi ; \pi]$** : continue et $\mathcal{C}^1$ par morceaux. Convergence normale.`,
          r`**Fonction seulement continue** : on ne sait rien, en général, sur $S_N(f)$. Le théorème de Fejér assure la convergence uniforme des moyennes $\sigma_N(f)$. Si l'on sait par ailleurs que $\sum|c_n(f)|$ converge, la série de Fourier converge normalement vers $f$.`,
          r`**Fonction de carré intégrable** : convergence de $S_N(f)$ vers $f$ en moyenne quadratique, égalité de Parseval.`,
          ['**Observer le phénomène de Gibbs.**', '```python', 'import numpy as np', '', 'def S(N, x):', '    """Somme partielle de la série de Fourier du créneau."""', '    k = np.arange(1, N + 1, 2)', '    return (4 / np.pi) * (np.sin(np.outer(x, k)) / k).sum(axis=1)', '', 'x = np.linspace(1e-4, np.pi / 2, 20001)', 'for N in (11, 51, 201):', '    print(N, S(N, x).max())   # environ 1,18 : le maximum ne tend pas vers 1', '```'].join('\n')
        ]
      },
      {
        title: r`Résoudre une équation par transformation de Fourier (externe)`,
        example: r`Trouver $u \in \mathcal{S}(\mathbb{R})$ telle que $-u'' + u = f$, avec $f \in \mathcal{S}(\mathbb{R})$ donnée.`,
        steps: [
          r`**1. Analyse.** Si $u$ convient, on applique la transformation de Fourier : $\widehat{u''}(\xi) = (i\xi)^2\hat u(\xi) = -\xi^2\hat u(\xi)$, donc $(1 + \xi^2)\hat u(\xi) = \hat f(\xi)$ et $\hat u(\xi) = \dfrac{\hat f(\xi)}{1 + \xi^2}$. L'injectivité donne l'unicité.`,
          r`**2. Reconnaître un produit de transformées.** $\dfrac{1}{1 + \xi^2}$ est la transformée de $E(x) = \dfrac{1}{2}e^{-|x|}$. Donc $\hat u = \hat E\hat f = \widehat{E * f}$ et $u(x) = \displaystyle\frac{1}{2}\int_{\mathbb{R}}e^{-|x - y|}f(y)\,dy$.`,
          r`**3. Synthèse.** $\xi \mapsto \frac{\hat f(\xi)}{1 + \xi^2}$ est dans $\mathcal{S}(\mathbb{R})$, car $\frac{1}{1 + \xi^2}$ est $\mathcal{C}^\infty$ et toutes ses dérivées sont bornées. C'est donc la transformée d'un unique $u \in \mathcal{S}(\mathbb{R})$, qui est bien solution.`,
          r`**4. Interprétation.** Les solutions de l'équation homogène, $\alpha e^x + \beta e^{-x}$, ne sont pas bornées sauf la solution nulle : imposer la décroissance suffit à sélectionner une unique solution. Contrôle : $u \geq 0$ si $f \geq 0$, et $\int u = \int f$ (valeur en $\xi = 0$).`
        ]
      }
    ],
    developments: [
      {
        title: 'Théorème de Fejér et théorèmes de Weierstrass',
        lessons: agregLecons([201, 209, 241, 246], [213, 411, 413, 434]),
        statement: r`Soit $f : \mathbb{R} \to \mathbb{C}$ continue et $2\pi$-périodique, et $\sigma_N(f) = \dfrac{1}{N}\displaystyle\sum_{n=0}^{N-1}S_n(f)$. Alors $\sigma_N(f) \to f$ uniformément sur $\mathbb{R}$.
**Conséquence.** Toute fonction continue sur un segment de $\mathbb{R}$ est limite uniforme sur ce segment d'une suite de polynômes.`,
        proof: r`**Étape 1 : le noyau de Fejér.** On a
$$S_n(f)(x) = \sum_{k=-n}^n\frac{1}{2\pi}\int_{-\pi}^{\pi}f(u)e^{ik(x - u)}\,du = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)D_n(t)\,dt, \qquad D_n(t) = \sum_{k=-n}^ne^{ikt},$$
grâce au changement de variable $t = x - u$ et à la périodicité. Donc $\sigma_N(f)(x) = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)K_N(t)\,dt$ avec $K_N = \frac{1}{N}\sum_{n=0}^{N-1}D_n$.

Pour $t \notin 2\pi\mathbb{Z}$, une somme géométrique donne $D_n(t)\sin\frac{t}{2} = \sin\left(\left(n + \frac{1}{2}\right)t\right)$, puis
$$NK_N(t)\sin\frac{t}{2} = \operatorname{Im}\left(\sum_{n=0}^{N-1}e^{i(n + 1/2)t}\right) = \operatorname{Im}\left(\frac{e^{iNt} - 1}{e^{it/2} - e^{-it/2}}\right) = \frac{1 - \cos(Nt)}{2\sin\frac{t}{2}} = \frac{\sin^2\frac{Nt}{2}}{\sin\frac{t}{2}}.$$
Finalement
$$K_N(t) = \frac{1}{N}\left(\frac{\sin\frac{Nt}{2}}{\sin\frac{t}{2}}\right)^2.$$

**Étape 2 : trois propriétés.**
• **(a)** $K_N \geq 0$.
• **(b)** $\displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}K_N(t)\,dt = 1$, car chaque $D_n$ est de moyenne $1$ (seul le terme $k = 0$ contribue).
• **(c)** Pour $0 < \delta < \pi$ et $\delta \leq |t| \leq \pi$, $0 \leq K_N(t) \leq \dfrac{1}{N\sin^2\frac{\delta}{2}}$, qui tend vers $0$ quand $N \to +\infty$.

**Étape 3 : convergence uniforme.** Soit $\varepsilon > 0$. La fonction $f$ est continue et périodique, donc bornée et uniformément continue : il existe $\delta \in ]0 ; \pi[$ tel que $|f(x - t) - f(x)| \leq \varepsilon$ pour tout $x$ et tout $|t| \leq \delta$. D'après (b), puis (a),
$$|\sigma_N(f)(x) - f(x)| = \left|\frac{1}{2\pi}\int_{-\pi}^{\pi}\big(f(x - t) - f(x)\big)K_N(t)\,dt\right| \leq \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x - t) - f(x)|\,K_N(t)\,dt.$$
On coupe l'intégrale. Sur $|t| \leq \delta$, la contribution est au plus $\varepsilon$, d'après (a) et (b). Sur $\delta \leq |t| \leq \pi$, elle est au plus $2\|f\|_\infty\dfrac{1}{N\sin^2\frac{\delta}{2}}$, d'après (c). Donc
$$\|\sigma_N(f) - f\|_\infty \leq \varepsilon + \frac{2\|f\|_\infty}{N\sin^2\frac{\delta}{2}} \leq 2\varepsilon$$
pour $N$ assez grand. C'est la convergence uniforme.

**Étape 4 : théorème de Weierstrass.** Par une bijection affine, on se ramène à une fonction $g$ continue sur $[-1 ; 1]$. La fonction $f : \theta \mapsto g(\cos\theta)$ est continue, $2\pi$-périodique et **paire**. Ses coefficients $b_k$ sont nuls, donc $\sigma_N(f)(\theta)$ est une combinaison linéaire de $1, \cos\theta, \dots, \cos((N-1)\theta)$. Or, pour tout $k$, il existe un polynôme $T_k$ tel que $\cos(k\theta) = T_k(\cos\theta)$ (récurrence $T_{k+1} = 2XT_k - T_{k-1}$, avec $T_0 = 1$ et $T_1 = X$). Donc $\sigma_N(f)(\theta) = P_N(\cos\theta)$ avec $P_N$ polynôme, et
$$\sup_{x \in [-1 ; 1]}|P_N(x) - g(x)| = \sup_{\theta \in \mathbb{R}}|\sigma_N(f)(\theta) - f(\theta)| \to 0. \qquad \blacksquare$$

**Prolongement (programme externe).** Pour $f \in L^p(\mathbb{T})$, $1 \leq p < +\infty$, l'inégalité de Jensen pour la mesure de probabilité $K_N(t)\frac{dt}{2\pi}$ et le théorème de Fubini donnent $\|\sigma_N(f)\|_p \leq \|f\|_p$. On en déduit $\|\sigma_N(f) - f\|_p \to 0$ : on approche $f$ dans $L^p$ par $g$ continue, et $\|\sigma_N(f) - f\|_p \leq 2\|f - g\|_p + \|\sigma_N(g) - g\|_\infty$.`,
        tips: [
          r`Dire où sert la **positivité** : c'est elle qui permet de majorer par $K_N$ lui-même. Avec $D_N$, il faudrait $|D_N|$, dont l'intégrale tend vers $+\infty$.`,
          r`Question probable : peut-on remplacer $\sigma_N(f)$ par $S_N(f)$ ? Non pour une fonction seulement continue.`,
          r`Pour la leçon sur les espaces de fonctions, conclure par la densité des polynômes trigonométriques dans $L^2(\mathbb{T})$, qui donne la base hilbertienne $(e^{int})_{n \in \mathbb{Z}}$.`
        ]
      },
      {
        title: r`Inégalité isopérimétrique par les séries de Fourier`,
        lessons: agregLecons([219, 246], [213, 220, 411, 418]),
        statement: r`**1. (Wirtinger)** Soit $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$, $2\pi$-périodique, telle que $\int_0^{2\pi}f = 0$. Alors $\displaystyle\int_0^{2\pi}f^2 \leq \int_0^{2\pi}f'^2$, avec égalité si et seulement si $f(t) = \alpha\cos t + \beta\sin t$.
**2.** Soit $\Gamma$ une courbe plane fermée simple, de classe $\mathcal{C}^1$ et régulière, de longueur $L$, et $\mathcal{A}$ l'aire du domaine qu'elle délimite. Alors
$$L^2 \geq 4\pi\mathcal{A},$$
avec égalité si et seulement si $\Gamma$ est un cercle.`,
        proof: r`**Étape 1 : inégalité de Wirtinger.** Une intégration par parties donne $c_n(f') = in\,c_n(f)$ pour tout $n \in \mathbb{Z}$, car le terme de bord est nul par périodicité. Les fonctions $f$ et $f'$ sont continues : l'égalité de Parseval s'applique aux deux. Comme $c_0(f) = 0$,
$$\frac{1}{2\pi}\int_0^{2\pi}(f'^2 - f^2) = \sum_{n \in \mathbb{Z}}(n^2 - 1)|c_n(f)|^2 = \sum_{|n| \geq 2}(n^2 - 1)|c_n(f)|^2 \geq 0.$$
Il y a égalité si et seulement si $c_n(f) = 0$ pour $|n| \geq 2$. Dans ce cas, $f$ et $t \mapsto c_1(f)e^{it} + c_{-1}(f)e^{-it}$ sont continues et ont les mêmes coefficients de Fourier : elles sont égales. Comme $f$ est réelle, elle est de la forme $\alpha\cos t + \beta\sin t$. Réciproquement, ces fonctions donnent l'égalité.

**Étape 2 : choix d'un bon paramétrage.** La courbe est régulière : on peut la paramétrer proportionnellement à l'abscisse curviligne. On obtient $\gamma = (x, y) : \mathbb{R} \to \mathbb{R}^2$ de classe $\mathcal{C}^1$, $2\pi$-périodique, injective sur $[0 ; 2\pi[$, telle que
$$x'(t)^2 + y'(t)^2 = \left(\frac{L}{2\pi}\right)^2 \qquad (t \in \mathbb{R}).$$
Une translation ne change ni $L$ ni $\mathcal{A}$ : on peut supposer $\displaystyle\int_0^{2\pi}x(t)\,dt = 0$.

**Étape 3 : majoration de l'aire.** La formule de Green-Riemann donne $\mathcal{A} = \left|\displaystyle\int_0^{2\pi}x(t)y'(t)\,dt\right|$. Quitte à changer le sens de parcours, on suppose cette intégrale positive. Alors
$$2\mathcal{A} = \int_0^{2\pi}2xy'\,dt \leq \int_0^{2\pi}(x^2 + y'^2)\,dt \leq \int_0^{2\pi}(x'^2 + y'^2)\,dt = 2\pi\left(\frac{L}{2\pi}\right)^2 = \frac{L^2}{2\pi},$$
la première inégalité venant de $2xy' \leq x^2 + y'^2$, la seconde de l'inégalité de Wirtinger appliquée à $x$, de moyenne nulle. D'où $L^2 \geq 4\pi\mathcal{A}$.

**Étape 4 : cas d'égalité.** S'il y a égalité, les deux inégalités sont des égalités. La seconde donne $x(t) = \alpha\cos t + \beta\sin t$. La première donne $\int_0^{2\pi}(x - y')^2 = 0$, donc $y' = x$ par continuité, et $y(t) = \alpha\sin t - \beta\cos t + y_0$. Ainsi
$$x(t)^2 + (y(t) - y_0)^2 = \alpha^2 + \beta^2 :$$
$\Gamma$ est contenue dans un cercle de rayon $R = \sqrt{\alpha^2 + \beta^2}$, et $R > 0$ car $\gamma$ est injective sur $[0 ; 2\pi[$. En posant $\alpha = R\cos\varphi$ et $\beta = R\sin\varphi$, on a $\gamma(t) = (R\cos(t - \varphi), y_0 + R\sin(t - \varphi))$ : tout le cercle est décrit. Réciproquement, pour un cercle de rayon $R$, $L^2 = 4\pi^2R^2 = 4\pi\mathcal{A}$. $\blacksquare$`,
        tips: [
          r`Dire clairement ce qui est admis : la formule de Green-Riemann (absente du programme interne : l'énoncer avec ses hypothèses) et le fait qu'une courbe fermée simple délimite un domaine borné (théorème de Jordan).`,
          r`Le paramétrage est essentiel : sans vitesse constante, $\int(x'^2 + y'^2)$ ne s'exprime pas en fonction de $L$. L'inégalité de Cauchy-Schwarz donne alors seulement $\int_0^{2\pi}(x'^2 + y'^2) \geq \frac{L^2}{2\pi}$, dans le mauvais sens.`,
          r`Se préparer à une question sur la moyenne nulle : sans elle, l'inégalité de Wirtinger est fausse pour les constantes.`
        ]
      },
      {
        title: r`Inversion de Fourier dans $L^1(\mathbb{R})$ par les gaussiennes`,
        scope: 'externe',
        lessons: agregLecons([234, 236, 239, 250], []),
        statement: r`**1.** Pour tout $u \in \mathbb{R}$, $\displaystyle\int_{\mathbb{R}}e^{-s^2/2}e^{ius}\,ds = \sqrt{2\pi}\,e^{-u^2/2}$.
**2.** Soit $f \in L^1(\mathbb{R})$ telle que $\hat f \in L^1(\mathbb{R})$. Pour presque tout $x \in \mathbb{R}$,
$$f(x) = \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{ix\xi}\,d\xi,$$
et l'égalité a lieu partout si $f$ est continue.
**Application.** $\displaystyle\int_{\mathbb{R}}\frac{e^{ixt}}{1 + t^2}\,dt = \pi e^{-|x|}$ pour tout $x \in \mathbb{R}$.`,
        proof: r`**1.** Posons $G(u) = \displaystyle\int_{\mathbb{R}}e^{-s^2/2}e^{ius}\,ds$. La dérivée de l'intégrande par rapport à $u$ est majorée en module par $|s|e^{-s^2/2}$, intégrable et indépendante de $u$ : $G$ est de classe $\mathcal{C}^1$, et une intégration par parties donne
$$G'(u) = \int_{\mathbb{R}}ise^{-s^2/2}e^{ius}\,ds = \left[-ie^{-s^2/2}e^{ius}\right]_{-\infty}^{+\infty} + i\int_{\mathbb{R}}e^{-s^2/2} \cdot iue^{ius}\,ds = -uG(u).$$
Donc $G(u) = G(0)e^{-u^2/2}$. Enfin, $G(0) > 0$ et, par le théorème de Tonelli puis un passage en coordonnées polaires,
$$G(0)^2 = \iint_{\mathbb{R}^2}e^{-(s^2 + t^2)/2}\,ds\,dt = 2\pi\int_0^{+\infty}\rho e^{-\rho^2/2}\,d\rho = 2\pi.$$

**2. Étape 1 : régularisation.** On ne peut pas remplacer directement $\hat f$ par sa définition et permuter les intégrales : $(y, \xi) \mapsto f(y)e^{i(x - y)\xi}$ n'est pas intégrable sur $\mathbb{R}^2$. On introduit un facteur gaussien. Pour $\varepsilon > 0$, posons
$$J_\varepsilon(x) = \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{-\varepsilon^2\xi^2/2}e^{ix\xi}\,d\xi.$$
Comme $(y, \xi) \mapsto |f(y)|e^{-\varepsilon^2\xi^2/2}$ est intégrable sur $\mathbb{R}^2$, le théorème de Fubini s'applique :
$$J_\varepsilon(x) = \int_{\mathbb{R}}f(y)\left(\frac{1}{2\pi}\int_{\mathbb{R}}e^{-\varepsilon^2\xi^2/2}e^{i(x - y)\xi}\,d\xi\right)dy = \int_{\mathbb{R}}f(y)\gamma_\varepsilon(x - y)\,dy,$$
où, d'après la partie 1 et le changement de variable $s = \varepsilon\xi$, $\gamma_\varepsilon(v) = \dfrac{1}{\varepsilon\sqrt{2\pi}}e^{-v^2/(2\varepsilon^2)}$. Ainsi $J_\varepsilon = f * \gamma_\varepsilon$, et $\gamma_\varepsilon$ est positive, d'intégrale $1$.

**Étape 2 : limite ponctuelle.** Comme $\hat f \in L^1$, la convergence dominée (domination par $|\hat f|$) donne, pour **tout** $x$,
$$J_\varepsilon(x) \xrightarrow[\varepsilon \to 0]{} \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{ix\xi}\,d\xi =: g(x).$$

**Étape 3 : limite dans $L^1$.** Avec $y = x - \varepsilon v$, $J_\varepsilon(x) - f(x) = \displaystyle\int_{\mathbb{R}}\big(f(x - \varepsilon v) - f(x)\big)\gamma_1(v)\,dv$. Par le théorème de Tonelli,
$$\|J_\varepsilon - f\|_1 \leq \int_{\mathbb{R}}\omega(\varepsilon v)\gamma_1(v)\,dv, \qquad \omega(h) = \int_{\mathbb{R}}|f(x - h) - f(x)|\,dx.$$
Or $\omega \leq 2\|f\|_1$ et $\omega(h) \to 0$ quand $h \to 0$ : c'est la continuité des translations dans $L^1$, claire pour une fonction continue à support compact et étendue par densité. La convergence dominée donne $\|J_\varepsilon - f\|_1 \to 0$.

**Étape 4 : conclusion.** Il existe une suite $\varepsilon_k \to 0$ telle que $J_{\varepsilon_k} \to f$ presque partout. Avec l'étape 2, $f = g$ presque partout. La fonction $g$ est continue (convergence dominée) : si $f$ l'est aussi, l'ensemble $\{f \neq g\}$ est un ouvert de mesure nulle, donc vide.

**Application.** Pour $f(x) = e^{-|x|}$, continue et intégrable,
$$\hat f(\xi) = \int_0^{+\infty}e^{-x}(e^{-ix\xi} + e^{ix\xi})\,dx = \frac{1}{1 + i\xi} + \frac{1}{1 - i\xi} = \frac{2}{1 + \xi^2},$$
qui est intégrable. L'inversion donne $e^{-|x|} = \displaystyle\frac{1}{2\pi}\int_{\mathbb{R}}\frac{2}{1 + \xi^2}e^{ix\xi}\,d\xi$, d'où la formule annoncée. $\blacksquare$`,
        tips: [
          r`Expliquer le rôle de la gaussienne : elle rend l'intégrale double absolument convergente, et sa transformée est une approximation de l'unité.`,
          r`Corollaire à citer : si $f \in L^1$ et $\hat f = 0$, alors $f = 0$ presque partout.`,
          r`Prolongement naturel : pour $f \in \mathcal{S}(\mathbb{R})$, l'inversion et la formule de transfert donnent $\int|\hat f|^2 = 2\pi\int|f|^2$, puis le théorème de Plancherel par densité.`
        ]
      },
      {
        title: 'Formule sommatoire de Poisson et fonction thêta',
        scope: 'externe',
        lessons: agregLecons([246, 250], []),
        statement: r`Soit $f : \mathbb{R} \to \mathbb{C}$ de classe $\mathcal{C}^1$. On suppose qu'il existe $C > 0$ tel que $|f(x)| + |f'(x)| \leq \dfrac{C}{1 + x^2}$ pour tout $x$. Alors, pour tout $x \in \mathbb{R}$,
$$\sum_{n \in \mathbb{Z}}f(x + n) = \sum_{n \in \mathbb{Z}}\hat f(2\pi n)e^{2i\pi nx},$$
les deux séries convergeant absolument.
**Application.** La fonction $\theta(t) = \displaystyle\sum_{n \in \mathbb{Z}}e^{-\pi n^2t}$, définie pour $t > 0$, vérifie $\theta(t) = \dfrac{1}{\sqrt{t}}\,\theta\left(\dfrac{1}{t}\right)$. En particulier, $\theta(t) \sim \dfrac{1}{\sqrt{t}}$ quand $t \to 0^+$.`,
        proof: r`**Étape 1 : la fonction périodisée.** Soit $A > 0$. Pour $|x| \leq A$ et $|n| \geq 2A$, $|x + n| \geq |n| - A \geq \frac{|n|}{2}$, donc
$$|f(x + n)| + |f'(x + n)| \leq \frac{C}{1 + n^2/4}.$$
C'est le terme général d'une série convergente. Les séries $\sum_nf(x + n)$ et $\sum_nf'(x + n)$ convergent donc normalement sur tout segment. Par conséquent, $F(x) = \displaystyle\sum_{n \in \mathbb{Z}}f(x + n)$ définit une fonction de classe $\mathcal{C}^1$ sur $\mathbb{R}$. En décalant l'indice, $F(x + 1) = F(x)$ : elle est $1$-périodique.

**Étape 2 : série de Fourier de $F$.** Une fonction de classe $\mathcal{C}^1$ et $1$-périodique est somme de sa série de Fourier, qui converge normalement :
$$F(x) = \sum_{k \in \mathbb{Z}}c_k(F)e^{2i\pi kx}, \qquad c_k(F) = \int_0^1F(x)e^{-2i\pi kx}\,dx.$$

**Étape 3 : calcul des coefficients.** La série qui définit $F$ converge normalement sur $[0 ; 1]$, donc
$$c_k(F) = \sum_{n \in \mathbb{Z}}\int_0^1f(x + n)e^{-2i\pi kx}\,dx = \sum_{n \in \mathbb{Z}}\int_n^{n+1}f(y)e^{-2i\pi ky}\,dy = \int_{\mathbb{R}}f(y)e^{-2i\pi ky}\,dy = \hat f(2\pi k).$$
On a posé $y = x + n$ et utilisé $e^{2i\pi kn} = 1$. La dernière égalité vient de l'intégrabilité de $f$. La formule de Poisson en résulte.

**Étape 4 : fonction thêta.** Fixons $t > 0$ et soit $f(x) = e^{-\pi tx^2}$. Elle vérifie les hypothèses, car $f$ et $f'$ sont négligeables devant $\frac{1}{1 + x^2}$ à l'infini. La transformée de $e^{-ax^2}$ est $\sqrt{\frac{\pi}{a}}e^{-\xi^2/(4a)}$. Avec $a = \pi t$ et $\xi = 2\pi n$,
$$\hat f(2\pi n) = \frac{1}{\sqrt{t}}\,e^{-4\pi^2n^2/(4\pi t)} = \frac{1}{\sqrt{t}}\,e^{-\pi n^2/t}.$$
La formule de Poisson en $x = 0$ s'écrit $\theta(t) = \frac{1}{\sqrt{t}}\theta\left(\frac{1}{t}\right)$.

**Étape 5 : équivalent en $0$.** Pour $s \geq 1$, comme $n^2 \geq n$ si $n \geq 1$,
$$0 \leq \theta(s) - 1 = 2\sum_{n \geq 1}e^{-\pi n^2s} \leq 2\sum_{n \geq 1}e^{-\pi ns} = \frac{2e^{-\pi s}}{1 - e^{-\pi s}} \xrightarrow[s \to +\infty]{} 0.$$
Avec $s = \frac{1}{t}$, on obtient $\sqrt{t}\,\theta(t) = \theta\left(\frac{1}{t}\right) \to 1$, et même $\sqrt{t}\,\theta(t) = 1 + O(e^{-\pi/t})$. $\blacksquare$`,
        tips: [
          r`Bien vérifier les deux interversions : la dérivation terme à terme (étape 1) et l'intégration terme à terme (étape 3).`,
          r`Intérêt numérique : pour $t = 0{,}01$, il faut une trentaine de termes pour calculer $\theta(t)$ à $10^{-12}$ près directement, et un seul avec la formule.`,
          r`Autre application : avec $f(x) = \frac{1}{x^2 + a^2}$, $a > 0$, on obtient $\displaystyle\sum_{n \in \mathbb{Z}}\frac{1}{n^2 + a^2} = \frac{\pi}{a}\cdot\frac{1 + e^{-2\pi a}}{1 - e^{-2\pi a}}$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`La série de Fourier d'une fonction continue $2\pi$-périodique converge en tout point.`, v: false, a: r`Il existe des fonctions continues dont la série de Fourier diverge en $0$. Avec le théorème de Banach-Steinhaus (hors programme) : les formes linéaires $f \mapsto S_N(f)(0)$ ont pour norme $\|D_N\|_1$, qui tend vers $+\infty$ ; elles ne peuvent donc pas être bornées en tout $f$.` },
      { q: r`Une fonction continue $2\pi$-périodique dont tous les coefficients de Fourier sont nuls est nulle.`, v: true, a: r`Les moyennes $\sigma_N(f)$ sont toutes nulles et convergent uniformément vers $f$ (Fejér). On peut aussi utiliser Parseval : $\int|f|^2 = 0$ avec $f$ continue.` },
      { q: r`Si $f$ est continue, $2\pi$-périodique et si $c_n(f) = O\left(\frac{1}{n^2}\right)$, la série de Fourier de $f$ converge uniformément vers $f$.`, v: true, a: r`Elle converge normalement, vers une fonction continue $g$. En intégrant terme à terme, $c_n(g) = c_n(f)$ pour tout $n$, donc $g = f$ par injectivité.` },
      { q: r`La série $\sum_{n \geq 1}\frac{\sin(nx)}{\sqrt{n}}$, qui converge pour tout $x$, est la série de Fourier d'une fonction continue par morceaux.`, v: false, a: r`Les coefficients d'une telle fonction seraient de carré sommable (Bessel). Or $b_n^2 = \frac{1}{n}$, terme général d'une série divergente. La convergence en tout point s'obtient par une transformation d'Abel.` },
      { q: r`(Programme externe.) Si $f \in L^1(\mathbb{R})$, alors $\hat f \in L^1(\mathbb{R})$.`, v: false, a: r`Pour $f$ indicatrice de $[-1 ; 1]$, $\hat f(\xi) = \frac{2\sin\xi}{\xi}$ n'est pas intégrable. Autre argument : si $\hat f$ était intégrable, $f$ serait presque partout égale à une fonction continue.` },
      { q: r`Une fonction continue $2\pi$-périodique $f$ est de classe $\mathcal{C}^\infty$ si et seulement si $n^kc_n(f) \to 0$ pour tout $k \in \mathbb{N}$.`, v: true, a: r`Si $f$ est $\mathcal{C}^\infty$, $n^kc_n(f) = (-i)^kc_n(f^{(k)}) \to 0$. Réciproquement, $|c_n(f)| \leq \frac{C_k}{|n|^{k+2}}$ permet de dériver $k$ fois terme à terme la série de Fourier, qui converge normalement vers $f$.` },
      { q: r`Si $f$ est continue $2\pi$-périodique et si $S_N(f)(0)$ converge, sa limite est $f(0)$.`, v: true, a: r`Si $S_N(f)(0) \to \ell$, les moyennes de Cesàro $\sigma_N(f)(0)$ tendent vers $\ell$. Or elles tendent vers $f(0)$ d'après le théorème de Fejér.` }
    ],
    traps: [
      r`Confondre les hypothèses des théorèmes : « continue » ne suffit pas pour la convergence de la série de Fourier, et « $\mathcal{C}^1$ par morceaux » sans continuité ne donne pas la convergence uniforme.`,
      r`Tracer ou étudier $f$ sur $]-\pi ; \pi[$ sans vérifier le raccord aux bornes : une fonction très régulière sur l'intervalle peut avoir un saut en $\pi$ une fois prolongée par périodicité.`,
      r`Se tromper de constante : oublier le facteur $\frac{1}{2}$ dans $\frac{a_0}{2}$ ou dans l'égalité de Parseval écrite avec $a_n$ et $b_n$, ou mélanger deux conventions de la transformation de Fourier.`,
      r`Écrire $\hat f(\xi) = \int f(x)e^{-ix\xi}\,dx$ pour $f \in L^2$ quelconque : l'intégrale peut ne pas avoir de sens. La définition passe par la densité de $L^1 \cap L^2$.`,
      r`Dériver terme à terme une série de Fourier dès qu'elle converge : pour $\sum\frac{(-1)^{n+1}}{n}\sin(nx)$, la série dérivée diverge grossièrement.`
    ],
    juryQuestions: [
      { q: r`Pourquoi le noyau de Dirichlet se prête-t-il moins bien à l'approximation que celui de Fejér ?`, a: r`Tous deux sont de moyenne $1$, mais $D_N$ change de signe et $\frac{1}{2\pi}\int|D_N|$ tend vers $+\infty$ comme $\ln N$. Dans la preuve de Fejér, la majoration utilise la positivité. Avec $D_N$, on ne peut conclure qu'en exploitant des oscillations, donc une régularité de $f$.` },
      { q: r`Interprétez géométriquement l'égalité de Parseval.`, a: r`C'est le théorème de Pythagore en dimension infinie : $\|f\|^2$ est la somme des carrés des coordonnées de $f$ dans la base hilbertienne $(e_n)$. L'application $f \mapsto (c_n(f))$ est une isométrie de $L^2(\mathbb{T})$ sur $\ell^2(\mathbb{Z})$, et l'égalité équivaut à la densité des polynômes trigonométriques.` },
      { q: r`Une fonction développable en série trigonométrique partout convergente a-t-elle cette série pour série de Fourier ?`, a: r`Si la convergence est uniforme, oui : on intègre terme à terme. Si elle est seulement simple, pas toujours : $\sum_{n \geq 2}\frac{\sin(nx)}{\ln n}$ converge en tout point (transformation d'Abel), mais ses coefficients ne sont pas de carré sommable. Ce n'est donc la série de Fourier d'aucune fonction de carré intégrable, ni même, résultat plus fin, d'aucune fonction intégrable.` },
      { q: r`Que se passe-t-il pour la série de Fourier d'une fonction $\pi$-périodique vue comme fonction $2\pi$-périodique ?`, a: r`Seuls les coefficients d'indice pair peuvent être non nuls : $c_n(f) = e^{in\pi}c_n(f)$, donc $c_n(f) = 0$ si $n$ est impair. De même, si $f(x + \pi) = -f(x)$, seuls les coefficients d'indice impair subsistent.` },
      { q: r`(Externe.) Une fonction non nulle peut-elle être à support compact ainsi que sa transformée de Fourier ?`, a: r`Non. Si $f \in L^1$ est à support compact, $\hat f$ se prolonge en une fonction entière $z \mapsto \int f(x)e^{-ixz}\,dx$. Si $\hat f$ est nulle hors d'un compact de $\mathbb{R}$, elle est nulle sur un intervalle, donc partout par le principe des zéros isolés, et $f = 0$ par injectivité.` },
      { q: r`(Externe.) Trouvez une fonction qui soit vecteur propre de la transformation de Fourier.`, a: r`$e^{-x^2/2}$, pour la valeur propre $\sqrt{2\pi}$. Avec la normalisation unitaire, $\mathcal{F}^2f(x) = f(-x)$, donc $\mathcal{F}^4 = \mathrm{id}$ et les valeurs propres sont parmi $1, -1, i, -i$. Par exemple, $xe^{-x^2/2}$ est associée à $-i$.` }
    ],
    flashcards: [
      { q: r`Relation entre $c_n(f')$ et $c_n(f)$, et hypothèses ?`, a: r`$c_n(f') = in\,c_n(f)$ si $f$ est continue sur $\mathbb{R}$, $2\pi$-périodique et $\mathcal{C}^1$ par morceaux.` },
      { q: 'Énoncé du théorème de Dirichlet ?', a: r`Si $f$ est $2\pi$-périodique et $\mathcal{C}^1$ par morceaux, $S_N(f)(x) \to \frac{f(x^+) + f(x^-)}{2}$ pour tout $x$.` },
      { q: 'Quand la série de Fourier converge-t-elle normalement ?', a: r`Si $f$ est continue et $\mathcal{C}^1$ par morceaux ; plus généralement si $f$ est continue et $\sum|c_n(f)| < +\infty$.` },
      { q: 'Énoncé du théorème de Fejér ?', a: r`Si $f$ est continue et $2\pi$-périodique, les moyennes $\sigma_N(f)$ des sommes partielles convergent uniformément vers $f$.` },
      { q: r`Expression et propriétés du noyau de Fejér ?`, a: r`$K_N(x) = \frac{1}{N}\left(\frac{\sin(Nx/2)}{\sin(x/2)}\right)^2$ : positif, de moyenne $1$, uniformément petit hors de tout voisinage de $0$ (modulo $2\pi$).` },
      { q: r`Égalité de Parseval avec $a_n$ et $b_n$ ?`, a: r`$\displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2 = \frac{|a_0|^2}{4} + \frac{1}{2}\sum_{n \geq 1}(|a_n|^2 + |b_n|^2)$.` },
      { q: 'Inégalité de Wirtinger ?', a: r`Si $f$ est $\mathcal{C}^1$, $2\pi$-périodique et de moyenne nulle : $\int_0^{2\pi}|f|^2 \leq \int_0^{2\pi}|f'|^2$.` },
      { q: r`Transformée de Fourier de $e^{-ax^2}$, $a > 0$ (convention $e^{-ix\xi}$) ?`, a: r`$\sqrt{\dfrac{\pi}{a}}\,e^{-\xi^2/(4a)}$.` },
      { q: r`Formule d'inversion et hypothèses (externe) ?`, a: r`Si $f$ et $\hat f$ sont dans $L^1(\mathbb{R})$ : $f(x) = \frac{1}{2\pi}\int\hat f(\xi)e^{ix\xi}\,d\xi$ presque partout.` },
      { q: 'Théorème de Plancherel (externe) ?', a: r`$\int|\hat f|^2 = 2\pi\int|f|^2$ sur $L^1 \cap L^2$, et prolongement en une bijection de $L^2(\mathbb{R})$, isométrique à un facteur $\sqrt{2\pi}$ près.` }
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
    X(1, 1, 'Coefficient de Fourier sans intégrale', 'Calculer un coefficient de Fourier',
      r`Soit $f(x) = 8\cos^3x$. Calculez $c_1(f) = \dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)e^{-ix}\,dx$.`, '3',
      r`Aucune intégrale n'est nécessaire : linéarisez.`,
      r`Remplacez $\cos x$ par $\frac{1}{2}(e^{ix} + e^{-ix})$ et développez le cube.`,
      r`$8\cos^3x = (e^{ix} + e^{-ix})^3 = e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}$. Par orthogonalité des $e^{inx}$, $c_1(f)$ est le coefficient de $e^{ix}$ : **3**.`),
    Q(2, 1, 'Somme de la série en un point de saut', 'Appliquer le théorème de Dirichlet',
      r`Soit $f$ la fonction $2\pi$-périodique telle que $f(x) = e^x$ sur $]-\pi ; \pi]$. Vers quoi converge sa série de Fourier au point $\pi$ ?`,
      [r`$\operatorname{ch}(\pi)$`, r`$e^\pi$`, r`$e^{-\pi}$`, r`Elle diverge`], 0,
      r`Quelles sont les limites à gauche et à droite de $f$ en $\pi$ ?`,
      r`La limite à droite en $\pi$ est, par périodicité, la limite à droite en $-\pi$.`,
      r`$f$ est $\mathcal{C}^1$ par morceaux. $f(\pi^-) = e^\pi$ et $f(\pi^+) = f((-\pi)^+) = e^{-\pi}$. Le théorème de Dirichlet donne la limite $\frac{e^\pi + e^{-\pi}}{2} = \operatorname{ch}(\pi)$, différente de $f(\pi) = e^\pi$.`),
    X(3, 1, 'Énergie d\'un polynôme trigonométrique', 'Appliquer l\'égalité de Parseval',
      r`Soit $f(x) = 1 + 2\cos x - 3\sin(2x)$. Calculez $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)^2\,dx$.`, '15/2',
      r`Ne développez pas le carré : les fonctions qui interviennent sont deux à deux orthogonales.`,
      r`La moyenne de $\cos^2(nx)$ ou de $\sin^2(nx)$ sur une période vaut $\frac{1}{2}$ pour $n \geq 1$.`,
      r`Par orthogonalité (Parseval), la moyenne de $f^2$ est $1^2 + \frac{2^2}{2} + \frac{(-3)^2}{2} = 1 + 2 + \frac{9}{2} =$ **15/2**.`),
    X(4, 2, 'Somme des inverses des carrés impairs', 'Déduire une somme d\'une série de Fourier',
      r`À l'aide de la fonction $2\pi$-périodique égale à $|x|$ sur $[-\pi ; \pi]$, on obtient $\displaystyle\sum_{k \geq 0}\frac{1}{(2k + 1)^2} = \lambda\pi^2$. Donnez $\lambda$.`, '1/8',
      r`Cette fonction est paire, continue et $\mathcal{C}^1$ par morceaux. Calculez ses coefficients $a_n$.`,
      r`$a_n = \dfrac{2((-1)^n - 1)}{\pi n^2}$ pour $n \geq 1$. En quel point évaluer la série ?`,
      r`$a_0 = \pi$ et $a_n = \frac{2((-1)^n - 1)}{\pi n^2}$, nul si $n$ est pair, égal à $-\frac{4}{\pi n^2}$ si $n$ est impair. Il y a convergence normale : $|x| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k \geq 0}\frac{\cos((2k+1)x)}{(2k+1)^2}$. En $x = 0$, $\sum_{k \geq 0}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$ : $\lambda =$ **1/8**.`),
    X(5, 2, 'Sinus redressé', 'Calculer un coefficient de Fourier',
      r`Soit $f(x) = |\sin x|$ et $a_2 = \dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}f(x)\cos(2x)\,dx$. Calculez $\pi a_2$.`, '-4/3',
      r`Utilisez la parité pour vous ramener à $[0 ; \pi]$, où $|\sin x| = \sin x$.`,
      r`$\sin x\cos(2x) = \frac{1}{2}\big(\sin(3x) - \sin x\big)$.`,
      r`$\pi a_2 = 2\int_0^\pi\sin x\cos(2x)\,dx = \int_0^\pi\big(\sin(3x) - \sin x\big)\,dx = \frac{2}{3} - 2 =$ **-4/3**.`),
    Q(6, 2, 'Quelle conclusion est justifiée ?', 'Choisir un théorème de convergence',
      r`Soit $f$ la fonction $2\pi$-périodique telle que $f(x) = \sqrt{|x|}$ sur $[-\pi ; \pi]$. Laquelle de ces conclusions est correctement justifiée ?`,
      [r`Les moyennes $\sigma_N(f)$ convergent uniformément vers $f$, car $f$ est continue`, r`La série de Fourier converge normalement vers $f$, car toute fonction continue a cette propriété`, r`$S_N(f) \to f$ uniformément, car $f$ est de classe $\mathcal{C}^1$ par morceaux`, r`$c_n(f) = o\left(\frac{1}{n}\right)$, car $f$ est de classe $\mathcal{C}^1$`], 0,
      r`Étudiez la dérivée de $f$ au voisinage de $0$.`,
      r`« $\mathcal{C}^1$ par morceaux » exige que $f'$ ait des limites finies aux points de subdivision.`,
      r`$f$ est continue sur $\mathbb{R}$, mais $f'(x) = \frac{1}{2\sqrt{x}} \to +\infty$ quand $x \to 0^+$ : elle n'est ni $\mathcal{C}^1$, ni $\mathcal{C}^1$ par morceaux. Seul le théorème de Fejér s'applique directement. La continuité seule n'assure pas la convergence de la série de Fourier.`),
    X(7, 3, 'Meilleure approximation quadratique', 'Exploiter la projection orthogonale',
      r`Quelle est la plus petite valeur de $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}\big(8\cos^4x - \alpha - \beta\cos x - \gamma\sin x\big)^2\,dx$ quand $(\alpha, \beta, \gamma)$ décrit $\mathbb{R}^3$ ?`, '17/2',
      r`Il s'agit de la distance de $8\cos^4x$ à un sous-espace : quelle est la projection ?`,
      r`Linéarisez $8\cos^4x$, puis utilisez le théorème de Pythagore.`,
      r`$8\cos^4x = 2(1 + \cos 2x)^2 = 3 + 4\cos(2x) + \cos(4x)$. La projection orthogonale sur $\operatorname{Vect}(1, \cos, \sin)$ est la constante $3$. Le minimum est la moyenne de $\big(4\cos(2x) + \cos(4x)\big)^2$, soit $\frac{16}{2} + \frac{1}{2} =$ **17/2**.`),
    X(8, 3, 'Puissance quatrième du sinus cardinal (externe)', 'Appliquer le théorème de Plancherel',
      r`On écrit $\displaystyle\int_{\mathbb{R}}\left(\frac{\sin x}{x}\right)^4dx = k\pi$. Donnez $k$.`, '2/3',
      r`De quelle fonction $\left(\frac{\sin\xi}{\xi}\right)^2$ est-elle la transformée de Fourier, à une constante près ?`,
      r`La transformée de l'indicatrice $\chi$ de $[-1 ; 1]$ est $\frac{2\sin\xi}{\xi}$ ; calculez $\chi * \chi$.`,
      r`$(\chi * \chi)(x) = \max(2 - |x|, 0)$, de transformée $\frac{4\sin^2\xi}{\xi^2}$. Par Plancherel, $\int_{\mathbb{R}}\frac{16\sin^4\xi}{\xi^4}\,d\xi = 2\pi\int_{-2}^2(2 - |x|)^2\,dx = 2\pi \times \frac{16}{3} = \frac{32\pi}{3}$. Donc $\int_{\mathbb{R}}\left(\frac{\sin x}{x}\right)^4dx = \frac{2\pi}{3}$ : $k =$ **2/3**.`),
    X(9, 3, 'Une inégalité de type Wirtinger', 'Utiliser coefficients et dérivation',
      r`Quelle est la plus petite constante $C$ telle que $\displaystyle\int_0^{2\pi}|f|^2 \leq C\int_0^{2\pi}|f''|^2$ pour toute fonction $f$ de classe $\mathcal{C}^2$, $2\pi$-périodique, vérifiant $\displaystyle\int_0^{2\pi}f(t)\,dt = \int_0^{2\pi}f(t)\cos t\,dt = \int_0^{2\pi}f(t)\sin t\,dt = 0$ ?`, '1/16',
      r`Traduisez les trois conditions sur les coefficients $c_n(f)$.`,
      r`Exprimez les deux intégrales par l'égalité de Parseval, sachant que $c_n(f'') = -n^2c_n(f)$.`,
      r`Les conditions signifient $c_0(f) = c_1(f) = c_{-1}(f) = 0$. Donc $\int|f''|^2 = 2\pi\sum_{|n| \geq 2}n^4|c_n(f)|^2 \geq 16 \times 2\pi\sum_{|n| \geq 2}|c_n(f)|^2 = 16\int|f|^2$. L'égalité a lieu pour $f(t) = \cos(2t)$. La meilleure constante est **1/16**.`),
    X(10, 4, 'Équivalent d\'une somme de gaussiennes (externe)', 'Appliquer la formule de Poisson',
      r`Calculez $\displaystyle\lim_{t \to 0^+}\sqrt{t}\sum_{n \in \mathbb{Z}}e^{-\pi n^2t/9}$.`, '3',
      r`Une seule valeur de $n$ domine quand $t$ est grand, mais pas quand $t \to 0$ : quelle formule échange les deux régimes ?`,
      r`Avec $\theta(s) = \sum_ne^{-\pi n^2s}$, on a $\theta(s) = s^{-1/2}\theta(1/s)$.`,
      r`La somme est $\theta\left(\frac{t}{9}\right) = \sqrt{\frac{9}{t}}\,\theta\left(\frac{9}{t}\right)$. Quand $t \to 0^+$, $\frac{9}{t} \to +\infty$ et $\theta\left(\frac{9}{t}\right) \to 1$. Donc $\sqrt{t}\,\theta\left(\frac{t}{9}\right) \to$ **3**. (On retrouve ce résultat en comparant la somme à l'intégrale $\int_{\mathbb{R}}e^{-\pi tx^2/9}\,dx$.)`),
    Q(11, 4, 'Reconnaître une transformée de Fourier (externe)', 'Connaître les propriétés de la transformation de Fourier',
      r`Parmi ces fonctions de $\xi$, laquelle est la transformée de Fourier d'une fonction de $L^1(\mathbb{R})$ ?`,
      [r`$\dfrac{1}{1 + \xi^2}$`, r`$\dfrac{\xi^2}{1 + \xi^2}$`, r`L'indicatrice de $[-1 ; 1]$`, r`$\sin\xi$`], 0,
      r`Quelles propriétés a toujours la transformée d'une fonction intégrable ?`,
      r`Elle est continue et tend vers $0$ à l'infini. Éliminez trois fonctions.`,
      r`La transformée d'une fonction intégrable est continue et tend vers $0$ à l'infini. $\frac{\xi^2}{1 + \xi^2}$ tend vers $1$, l'indicatrice n'est pas continue (ni égale presque partout à une fonction continue), $\sin\xi$ n'a pas de limite. Et $\frac{1}{1 + \xi^2}$ est la transformée de $\frac{1}{2}e^{-|x|}$.`),
    X(12, 4, 'Intégrale par le noyau de Poisson', 'Appliquer l\'égalité de Parseval',
      r`Calculez $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}\frac{9}{(5 - 4\cos x)^2}\,dx$.`, '5/3',
      r`Cherchez la série de Fourier de $\dfrac{3}{5 - 4\cos x}$ sans calculer d'intégrale.`,
      r`Calculez $\displaystyle\sum_{n \in \mathbb{Z}}\rho^{|n|}e^{inx}$ pour $0 < \rho < 1$, puis choisissez $\rho$.`,
      r`Pour $0 < \rho < 1$, $\sum_{n \in \mathbb{Z}}\rho^{|n|}e^{inx} = \frac{1 - \rho^2}{1 - 2\rho\cos x + \rho^2}$. Avec $\rho = \frac{1}{2}$, on trouve $\frac{3/4}{5/4 - \cos x} = \frac{3}{5 - 4\cos x}$. La convergence est normale, donc $c_n = 2^{-|n|}$. Par Parseval, l'intégrale vaut $\sum_{n \in \mathbb{Z}}4^{-|n|} = 1 + 2 \times \frac{1/4}{3/4} =$ **5/3**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-19-ds-01', title: 'Vrai ou faux justifié : séries de Fourier', difficulty: 2, points: 6,
      statement: r`Toutes les fonctions sont $2\pi$-périodiques, et $(f * g)(x) = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)g(t)\,dt$. Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $f$ est continue, à valeurs réelles, et si tous ses coefficients $c_n(f)$ sont réels, alors $f$ est paire.
2. Si $f$ est continue et si $\displaystyle\sum_{n \in \mathbb{Z}}n^2|c_n(f)|^2 < +\infty$, alors $f$ est de classe $\mathcal{C}^1$.
3. Si $f$ est continue et si $\displaystyle\sum_{n \in \mathbb{Z}}n^2|c_n(f)|^2 < +\infty$, alors la série de Fourier de $f$ converge normalement vers $f$.
4. Toute suite $(c_n)_{n \in \mathbb{Z}}$ de limite nulle en $\pm\infty$ est la suite des coefficients de Fourier d'une fonction continue.
5. Si $f$ est continue et vérifie $f * f = f$, alors $f$ est un polynôme trigonométrique.`,
      solution: r`**1. Vrai.** Soit $g(x) = f(-x)$. Alors $c_n(g) = c_{-n}(f) = \overline{c_n(f)}$, car $f$ est réelle, et $\overline{c_n(f)} = c_n(f)$ par hypothèse. Les fonctions continues $f$ et $g$ ont les mêmes coefficients de Fourier : elles sont égales.

**2. Faux.** Soit $f$ égale à $|x|$ sur $[-\pi ; \pi]$. Ses coefficients sont $c_n(f) = \frac{(-1)^n - 1}{\pi n^2}$ pour $n \neq 0$, donc $n^2|c_n(f)|^2 \leq \frac{4}{\pi^2n^2}$, terme général d'une série convergente. Pourtant $f$ n'est pas dérivable en $0$.

**3. Vrai.** Pour $n \neq 0$, $|c_n(f)| = \frac{1}{|n|} \cdot |n||c_n(f)| \leq \frac{1}{2}\left(\frac{1}{n^2} + n^2|c_n(f)|^2\right)$. Donc $\sum|c_n(f)|$ converge, et la série de Fourier converge normalement vers une fonction continue $g$. En intégrant terme à terme, $c_n(g) = c_n(f)$ pour tout $n$, donc $g = f$.

**4. Faux.** Pour $f$ continue, l'inégalité de Bessel donne $\sum|c_n(f)|^2 < +\infty$. La suite définie par $c_0 = 0$ et $c_n = \frac{1}{\sqrt{|n|}}$ pour $n \neq 0$ tend vers $0$, mais $\sum\frac{1}{|n|}$ diverge.

**5. Vrai.** On a $c_n(f)^2 = c_n(f * f) = c_n(f)$, donc $c_n(f) \in \{0, 1\}$ pour tout $n$. Or $c_n(f) \to 0$ quand $|n| \to +\infty$ (Riemann-Lebesgue ou Bessel) : seul un nombre fini de coefficients valent $1$. La fonction $f$ et le polynôme trigonométrique $\displaystyle\sum_{c_n(f) = 1}e^{inx}$ sont continus et ont les mêmes coefficients : ils sont égaux.`
    },
    {
      id: 'agreg-19-ds-02', title: 'Équation de la chaleur sur un anneau', difficulty: 3, points: 8,
      statement: r`Soit $f : \mathbb{R} \to \mathbb{R}$ continue, $2\pi$-périodique et de classe $\mathcal{C}^1$ par morceaux. On cherche une fonction $u : [0 ; +\infty[ \times \mathbb{R} \to \mathbb{R}$, continue, $2\pi$-périodique en $x$, de classe $\mathcal{C}^2$ sur $]0 ; +\infty[ \times \mathbb{R}$, telle que
$$\frac{\partial u}{\partial t} = \frac{\partial^2u}{\partial x^2} \quad \text{pour } t > 0, \qquad u(0, x) = f(x).$$

1. Montrer que $u(t, x) = \displaystyle\sum_{n \in \mathbb{Z}}c_n(f)e^{-n^2t}e^{inx}$ définit une solution, et qu'elle est de classe $\mathcal{C}^\infty$ sur $]0 ; +\infty[ \times \mathbb{R}$.
2. Montrer que c'est la seule. On pourra étudier $N(t) = \displaystyle\int_0^{2\pi}v(t, x)^2\,dx$, où $v$ est la différence de deux solutions.
3. Montrer qu'il existe $K > 0$ tel que $|u(t, x) - c_0(f)| \leq Ke^{-t}$ pour tous $t \geq 0$ et $x \in \mathbb{R}$. Interpréter.
4. On prend $f(x) = |x|$ sur $[-\pi ; \pi]$. Écrire $u(t, x)$, puis montrer que
$$\left|u(t, 0) - \left(\frac{\pi}{2} - \frac{4}{\pi}e^{-t}\right)\right| \leq 0{,}3\,e^{-9t} \qquad (t \geq 0).$$
5. Soit $T > 0$. Montrer que la fonction $f$ de la question 4 ne peut pas être l'état à l'instant $T$ d'une solution issue d'une donnée initiale continue et $\mathcal{C}^1$ par morceaux.
6. On pose $E(t) = \displaystyle\frac{1}{2\pi}\int_0^{2\pi}u(t, x)^2\,dx$. Montrer que, pour $0 < t < T$, $E(t) \leq E(0)^{1 - t/T}E(T)^{t/T}$.`,
      solution: r`On note $c_n = c_n(f)$. Comme $f$ est continue et $\mathcal{C}^1$ par morceaux, $\sum|c_n| < +\infty$ et $f(x) = \sum c_ne^{inx}$.

**1.** *Continuité.* Pour $t \geq 0$, $|c_ne^{-n^2t}e^{inx}| \leq |c_n|$ : la série converge normalement sur $[0 ; +\infty[ \times \mathbb{R}$. Donc $u$ y est continue, $2\pi$-périodique en $x$, et $u(0, \cdot) = f$. Elle est réelle, car $c_{-n} = \overline{c_n}$.
*Régularité.* Soit $t_0 > 0$. Une dérivée partielle quelconque du terme général, $j$ fois en $t$ et $k$ fois en $x$, est majorée sur $[t_0 ; +\infty[ \times \mathbb{R}$ par $|c_n|\,|n|^{2j + k}e^{-n^2t_0}$, terme général d'une série convergente. On peut donc dériver terme à terme à tout ordre sur $]t_0 ; +\infty[ \times \mathbb{R}$, pour tout $t_0 > 0$ : $u$ est $\mathcal{C}^\infty$. Chaque terme vérifie l'équation ($\partial_t$ et $\partial_x^2$ le multiplient tous deux par $-n^2$), donc $u$ aussi.

**2.** Soit $v$ la différence de deux solutions : elle vérifie l'équation et $v(0, \cdot) = 0$. Pour $t > 0$, on dérive sous l'intégrale (fonction $\mathcal{C}^1$ sur un segment) puis on intègre par parties, les termes de bord s'annulant par périodicité :
$$N'(t) = 2\int_0^{2\pi}v\,\partial_tv\,dx = 2\int_0^{2\pi}v\,\partial_x^2v\,dx = -2\int_0^{2\pi}(\partial_xv)^2\,dx \leq 0.$$
De plus, $N$ est continue sur $[0 ; +\infty[$ et $N(0) = 0$. Comme $N \geq 0$ et $N$ décroît, $N = 0$. La fonction continue $v(t, \cdot)$ est donc nulle pour tout $t$.

**3.** $|u(t, x) - c_0| \leq \displaystyle\sum_{n \neq 0}|c_n|e^{-n^2t} \leq e^{-t}\sum_{n \neq 0}|c_n|$, car $n^2 \geq 1$. On prend $K = 1 + \sum_{n \neq 0}|c_n|$. La température tend uniformément, à vitesse exponentielle, vers la moyenne de la température initiale.

**4.** On a $|x| = \frac{\pi}{2} - \frac{4}{\pi}\displaystyle\sum_{k \geq 0}\frac{\cos((2k+1)x)}{(2k+1)^2}$ sur $[-\pi ; \pi]$, donc
$$u(t, x) = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k \geq 0}\frac{e^{-(2k+1)^2t}}{(2k+1)^2}\cos((2k+1)x).$$
L'écart demandé est $\displaystyle\frac{4}{\pi}\sum_{k \geq 1}\frac{e^{-(2k+1)^2t}}{(2k+1)^2} \leq \frac{4}{\pi}e^{-9t}\left(\frac{\pi^2}{8} - 1\right)$, et $\frac{4}{\pi}\left(\frac{\pi^2}{8} - 1\right) = \frac{\pi}{2} - \frac{4}{\pi} < 0{,}3$ (valeur approchée : $0{,}298$).

**5.** Si $f = w(T, \cdot)$, où $w$ est la solution issue de $g$, alors $f$ est de classe $\mathcal{C}^\infty$ d'après la question 1. Or $x \mapsto |x|$ n'est pas dérivable en $0$. (Plus précisément, on aurait $c_n(f) = c_n(g)e^{-n^2T}$, décroissance bien plus rapide que $\frac{1}{n^2}$.) On ne peut pas remonter le temps : l'équation régularise de façon irréversible.

**6.** Par Parseval, $E(t) = \displaystyle\sum_{n \in \mathbb{Z}}|c_n|^2e^{-2n^2t}$. Posons $\lambda = \frac{t}{T} \in ]0 ; 1[$. Alors
$$|c_n|^2e^{-2n^2t} = \big(|c_n|^2\big)^{1 - \lambda}\big(|c_n|^2e^{-2n^2T}\big)^\lambda.$$
L'inégalité de Hölder pour les séries, avec les exposants conjugués $\frac{1}{1 - \lambda}$ et $\frac{1}{\lambda}$, donne $E(t) \leq E(0)^{1 - \lambda}E(T)^\lambda$. (Autrement dit, $\ln E$ est convexe si $f \neq 0$.)`
    },
    {
      id: 'agreg-19-ds-03', title: 'Fonctions höldériennes et convergence absolue', difficulty: 4, points: 10,
      statement: r`Soit $0 < \alpha \leq 1$. On note $H^\alpha$ l'ensemble des fonctions $f : \mathbb{R} \to \mathbb{C}$, $2\pi$-périodiques, pour lesquelles il existe $K \geq 0$ tel que $|f(x) - f(y)| \leq K|x - y|^\alpha$ pour tous $x, y \in \mathbb{R}$. On note $\|f\|_2^2 = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2$.

**Partie A : un théorème de convergence absolue**
Soit $f \in H^\alpha$, avec la constante $K$.
1. Montrer que, pour $n \neq 0$, $c_n(f) = \displaystyle\frac{1}{4\pi}\int_{-\pi}^{\pi}\left(f(x) - f\left(x + \frac{\pi}{n}\right)\right)e^{-inx}\,dx$. En déduire que $|c_n(f)| \leq \dfrac{K}{2}\left(\dfrac{\pi}{|n|}\right)^\alpha$.
2. Pour $h > 0$, soit $g_h(x) = f(x + h) - f(x - h)$. Exprimer $c_n(g_h)$, puis montrer que
$$4\sum_{n \in \mathbb{Z}}\sin^2(nh)\,|c_n(f)|^2 \leq K^2(2h)^{2\alpha}.$$
3. Pour $p \in \mathbb{N}$, soit $B_p = \{n \in \mathbb{Z} : 2^p \leq |n| < 2^{p+1}\}$. En choisissant $h = \dfrac{\pi}{2^{p+2}}$, montrer que $\displaystyle\sum_{n \in B_p}|c_n(f)|^2 \leq \frac{K^2}{2}\left(\frac{\pi}{2^{p+1}}\right)^{2\alpha}$.
4. On suppose $\alpha > \dfrac{1}{2}$. Montrer que $\displaystyle\sum_{n \in \mathbb{Z}}|c_n(f)| < +\infty$. Que peut-on en déduire sur la série de Fourier de $f$ ?

**Partie B : un exemple**
Soit $0 < \alpha < 1$ et $w(x) = \displaystyle\sum_{k \geq 0}2^{-k\alpha}\cos(2^kx)$.
5. Montrer que $w$ est bien définie et continue, et calculer ses coefficients de Fourier.
6. Montrer que $w \in H^\alpha$. On pourra, pour $0 < |h| \leq 1$, couper la somme en $N$ tel que $2^{-N-1} < |h| \leq 2^{-N}$.
7. La majoration de la question 1 est-elle optimale ? La réciproque de la question 4 (« si $f \in H^\alpha$ et si $\sum|c_n(f)| < +\infty$, alors $\alpha > \frac{1}{2}$ ») est-elle vraie ?`,
      solution: r`**1.** Par périodicité, le changement de variable $x \to x + \frac{\pi}{n}$ donne
$$c_n(f) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f\left(x + \frac{\pi}{n}\right)e^{-inx}e^{-i\pi}\,dx = -\frac{1}{2\pi}\int_{-\pi}^{\pi}f\left(x + \frac{\pi}{n}\right)e^{-inx}\,dx.$$
La demi-somme de cette expression et de la définition de $c_n(f)$ est la formule annoncée. L'intégrande est majorée par $K\left(\frac{\pi}{|n|}\right)^\alpha$, d'où $|c_n(f)| \leq \frac{2\pi}{4\pi}K\left(\frac{\pi}{|n|}\right)^\alpha$.

**2.** $c_n(g_h) = (e^{inh} - e^{-inh})c_n(f) = 2i\sin(nh)c_n(f)$. L'égalité de Parseval, appliquée à la fonction continue $g_h$, donne
$$4\sum_{n \in \mathbb{Z}}\sin^2(nh)|c_n(f)|^2 = \|g_h\|_2^2 \leq \|g_h\|_\infty^2 \leq \big(K(2h)^\alpha\big)^2.$$

**3.** Pour $n \in B_p$ et $h = \frac{\pi}{2^{p+2}}$, on a $\frac{\pi}{4} \leq |n|h < \frac{\pi}{2}$, donc $\sin^2(nh) \geq \frac{1}{2}$. Comme $2h = \frac{\pi}{2^{p+1}}$, la question 2 donne
$$2\sum_{n \in B_p}|c_n(f)|^2 \leq 4\sum_{n \in B_p}\sin^2(nh)|c_n(f)|^2 \leq K^2\left(\frac{\pi}{2^{p+1}}\right)^{2\alpha}.$$

**4.** L'ensemble $B_p$ a $2 \times 2^p = 2^{p+1}$ éléments. Par l'inégalité de Cauchy-Schwarz,
$$\sum_{n \in B_p}|c_n(f)| \leq \sqrt{2^{p+1}}\left(\sum_{n \in B_p}|c_n(f)|^2\right)^{1/2} \leq \frac{K\pi^\alpha}{\sqrt{2}}\,2^{(p+1)\left(\frac{1}{2} - \alpha\right)}.$$
Si $\alpha > \frac{1}{2}$, c'est le terme général d'une série géométrique convergente. Les $B_p$ forment une partition de $\mathbb{Z} \setminus \{0\}$ : en sommant sur $p$, $\sum_n|c_n(f)| < +\infty$. Comme $f$ est continue, sa série de Fourier converge **normalement vers $f$** : la somme est une fonction continue ayant les mêmes coefficients que $f$.

**5.** $|2^{-k\alpha}\cos(2^kx)| \leq 2^{-k\alpha}$, terme général d'une série géométrique convergente : la convergence est normale sur $\mathbb{R}$, et $w$ est continue et $2\pi$-périodique. On peut calculer les coefficients terme à terme : $c_n(w) = \frac{1}{2}2^{-k\alpha}$ si $|n| = 2^k$ avec $k \in \mathbb{N}$, et $c_n(w) = 0$ sinon.

**6.** Soit $0 < |h| \leq 1$ et $N \in \mathbb{N}$ tel que $2^{-N-1} < |h| \leq 2^{-N}$. On a $|\cos(2^k(x + h)) - \cos(2^kx)| \leq \min(2^k|h|, 2)$, donc
$$|w(x + h) - w(x)| \leq |h|\sum_{k=0}^N2^{k(1 - \alpha)} + 2\sum_{k > N}2^{-k\alpha}.$$
*Première somme.* Elle est géométrique de raison $2^{1-\alpha} > 1$ : elle est majorée par $C_1(2^N)^{1-\alpha} \leq C_1|h|^{\alpha - 1}$, car $2^N \leq \frac{1}{|h|}$. La contribution est au plus $C_1|h|^\alpha$.
*Seconde somme.* Elle vaut $\frac{2^{-(N+1)\alpha}}{1 - 2^{-\alpha}} \leq C_2|h|^\alpha$, car $2^{-(N+1)} < |h|$.
Pour $|h| > 1$, $|w(x + h) - w(x)| \leq 2\|w\|_\infty \leq 2\|w\|_\infty|h|^\alpha$. Donc $w \in H^\alpha$.

**7.** *Optimalité.* Oui, pour l'ordre de grandeur : pour $n = 2^k$, $|c_n(w)| = \frac{1}{2}n^{-\alpha}$. On ne peut donc pas remplacer $O(|n|^{-\alpha})$ par $o(|n|^{-\alpha})$ pour toutes les fonctions de $H^\alpha$ (cas $0 < \alpha < 1$).
*Réciproque.* Non. Pour tout $\alpha \in ]0 ; 1[$, même petit, $w \in H^\alpha$ et $\sum_n|c_n(w)| = \sum_k2^{-k\alpha} < +\infty$. La condition $\alpha > \frac{1}{2}$ est suffisante, et non nécessaire pour une fonction donnée. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
