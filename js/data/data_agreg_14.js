/**
 * Agrégation, chapitre 14 : suites et séries de fonctions, séries entières, séries génératrices.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-14';

  const COURSE = {
    title: 'AG-14 : Suites et séries de fonctions, séries entières',
    domain: 'Analyse',
    scope: 'both',
    objectives: [
      r`Distinguer convergence simple, uniforme, uniforme sur tout compact et normale, contre-exemples à l'appui.`,
      r`Vérifier les hypothèses des théorèmes d'interversion avant de les utiliser.`,
      r`Déterminer un rayon de convergence, une somme, un développement en série entière.`,
      r`Étudier une série entière au bord de son disque : théorème d'Abel, théorème de Tauber.`,
      r`Traduire un problème de dénombrement par une série génératrice.`
    ],
    keyPoints: [
      {
        title: '1. Modes de convergence',
        content: r`Soit $(f_n)$ une suite de fonctions de $X$ dans $\mathbb{R}$ ou $\mathbb{C}$ (ou dans un espace de Banach), et $\|g\|_\infty = \sup_X|g|$.
• **Simple** : $f_n(x) \to f(x)$ pour chaque $x \in X$.
• **Uniforme** : $\|f_n - f\|_\infty \to 0$. Le rang ne dépend plus de $x$.
• **Uniforme sur tout compact** : uniforme sur chaque compact contenu dans $X$. C'est le mode adapté aux propriétés locales (continuité, dérivabilité).

Pour une **série** $\sum u_n$ :
• convergence **normale** : $\sum\|u_n\|_\infty$ converge, c'est-à-dire qu'il existe une série numérique convergente $\sum a_n$ telle que $|u_n(x)| \leq a_n$ pour **tous** $x$ et $n$ ;
• la convergence normale entraîne la convergence uniforme et, en tout point, la convergence absolue. La réciproque est fausse.
• Une série converge uniformément si et seulement si elle converge simplement et si son reste $R_n$ vérifie $\|R_n\|_\infty \to 0$.

**Critère de Cauchy uniforme.** $(f_n)$ converge uniformément si et seulement si, pour tout $\varepsilon > 0$, il existe $N$ tel que $\|f_p - f_q\|_\infty \leq \varepsilon$ pour tous $p, q \geq N$.

**Réfuter une convergence uniforme.** On cherche une suite $(x_n)$ telle que $f_n(x_n) - f(x_n) \not\to 0$. Exemple : $f_n(x) = x^n$ sur $[0 ; 1[$, avec $x_n = 1 - \frac1n$ : $f_n(x_n) \to \frac1e$. La convergence est uniforme sur tout segment de $[0 ; 1[$, mais pas sur $[0 ; 1[$.`
      },
      {
        title: r`2. Théorèmes de régularité et d'interversion`,
        content: r`**Continuité.** Si les $f_n$ sont continues en $a$ et convergent uniformément vers $f$ au voisinage de $a$, alors $f$ est continue en $a$.
**Double limite.** Si $f_n \to f$ uniformément sur $X$, si $a$ est adhérent à $X$ et si $\lim_{x \to a}f_n(x) = \ell_n$ existe pour tout $n$, alors $(\ell_n)$ converge et $\lim_{x \to a}f(x) = \lim_n\ell_n$.
**Intégration sur un segment.** Si les $f_n$ sont continues et convergent uniformément vers $f$ sur $[a ; b]$, alors $\int_a^bf_n \to \int_a^bf$.
**Dérivation.** Si les $f_n$ sont de classe $\mathcal{C}^1$ sur l'intervalle $I$, si $(f_n)$ converge **simplement** vers $f$ et si $(f_n')$ converge **uniformément sur tout segment** vers $g$, alors $f$ est de classe $\mathcal{C}^1$, $f' = g$, et $(f_n)$ converge uniformément sur tout segment.
Pour la classe $\mathcal{C}^p$ : convergence simple des dérivées d'ordre $0$ à $p - 1$ et uniforme sur tout segment de la dérivée d'ordre $p$.

**Contre-exemples à connaître.**
• $f_n(x) = \sqrt{x^2 + \frac1n}$ converge uniformément sur $\mathbb{R}$ vers $|x|$, qui n'est pas dérivable en $0$.
• $f_n(x) = \frac{\sin(nx)}{\sqrt n}$ converge uniformément vers $0$, mais $f_n'(0) = \sqrt n \to +\infty$.
• $f_n(x) = n^2x(1 - x)^n$ converge simplement vers $0$ sur $[0 ; 1]$, mais $\int_0^1f_n \to 1$.
• Sur un intervalle non borné, la convergence uniforme ne suffit pas pour intégrer : $f_n = \frac1n\mathbf{1}_{[0 ; n]}$.`
      },
      {
        title: r`3. Obtenir la convergence uniforme à partir de la convergence simple`,
        content: r`Ces trois résultats se démontrent en quelques lignes ; il faut savoir le faire si on les cite.
**Théorème de Dini.** Soit $K$ un espace métrique compact et $(f_n)$ une suite **croissante** de fonctions réelles continues sur $K$, qui converge simplement vers une fonction **continue** $f$. Alors la convergence est uniforme.
*Preuve.* Soit $\varepsilon > 0$. Les compacts $K_n = \{x : f(x) - f_n(x) \geq \varepsilon\}$ décroissent et leur intersection est vide. L'un d'eux est donc vide, et les suivants aussi.

**Suites de fonctions monotones.** Soit $(f_n)$ une suite de fonctions **croissantes** sur $[a ; b]$ (pas forcément continues), qui converge simplement vers une fonction **continue** $f$. Alors la convergence est uniforme.

**Fonctions équi-lipschitziennes.** Si les $f_n$ sont toutes $k$-lipschitziennes, avec le même $k$, sur un segment et convergent simplement, alors la convergence est uniforme.

**Transformation d'Abel uniforme.** Si $(a_n(x))_n$ est réelle, décroissante et converge uniformément vers $0$, et si les sommes partielles de $\sum b_n(x)$ sont bornées indépendamment de $n$ et de $x$, alors $\sum a_nb_n$ converge uniformément. Exemple : $\sum\frac{\sin(nx)}{n}$ converge uniformément sur $[\delta ; 2\pi - \delta]$ pour $0 < \delta < \pi$, mais pas sur $[0 ; 2\pi]$.`
      },
      {
        title: r`4. Approximation uniforme : théorèmes de Weierstrass`,
        content: r`**Version polynomiale.** Toute fonction continue sur un segment $[a ; b]$, à valeurs réelles ou complexes, est limite uniforme d'une suite de fonctions polynomiales.
**Version trigonométrique.** Toute fonction continue et $2\pi$-périodique sur $\mathbb{R}$ est limite uniforme de polynômes trigonométriques $\sum_{|k| \leq N}c_ke^{ikx}$.

**Une preuve constructive.** Pour $f$ continue sur $[0 ; 1]$, les polynômes de Bernstein
$$B_n(f)(x) = \sum_{k=0}^n\binom nkf\Big(\frac kn\Big)x^k(1 - x)^{n-k}$$
convergent uniformément vers $f$ (premier développement). Ils conservent le signe, la monotonie et la convexité, mais la convergence est lente : pour $f(x) = x^2$, $B_n(f)(x) - f(x) = \frac{x(1-x)}{n}$.

**Conséquences.**
• Si $f$ est continue sur $[a ; b]$ et si $\int_a^bf(t)t^n\,dt = 0$ pour tout $n \in \mathbb{N}$, alors $f = 0$.
• Une limite uniforme sur $\mathbb{R}$ de polynômes est un polynôme : le théorème est faux sur un intervalle non borné.
• Une fonction de classe $\mathcal{C}^p$ sur un segment peut être approchée uniformément, ainsi que ses $p$ premières dérivées, par un même polynôme (on approche $f^{(p)}$, puis on intègre).`
      },
      {
        title: '5. Séries entières : rayon de convergence',
        content: r`**Lemme d'Abel.** Si la suite $(a_nz_0^n)$ est bornée et si $|z| < |z_0|$, alors $\sum a_nz^n$ converge absolument.
Le **rayon de convergence** est $R = \sup\{\rho \geq 0 : (a_n\rho^n) \text{ est bornée}\} \in [0 ; +\infty]$.
• Si $|z| < R$, la série converge absolument ; si $|z| > R$, elle diverge grossièrement ; si $|z| = R$, tout est possible.
• La convergence est **normale sur tout disque fermé $|z| \leq \rho$ avec $\rho < R$**, donc sur tout compact du disque ouvert. Elle n'est **pas uniforme en général sur le disque ouvert** : $\sum z^n$ sur $|z| < 1$.

**Calcul de $R$.**
• Règle de d'Alembert : si $a_n \neq 0$ et $\left|\frac{a_{n+1}}{a_n}\right| \to \lambda$, alors $R = \frac1\lambda$ (avec $\frac10 = +\infty$ et $\frac{1}{+\infty} = 0$).
• Comparaison : si $a_n = O(b_n)$, alors $R_a \geq R_b$ ; si $|a_n| \sim |b_n|$, alors $R_a = R_b$. De plus, $\sum a_nz^n$ et $\sum na_nz^n$ ont le même rayon.
• Formule de Hadamard (externe) : $\frac1R = \limsup\sqrt[n]{|a_n|}$.
• Série lacunaire : pour $\sum a_nz^{2n}$, on pose $w = z^2$ ; le rayon est $\sqrt R$.

**Opérations.** Pour la somme et le produit de Cauchy de deux séries entières de rayons $R_a$ et $R_b$, le rayon est au moins $\min(R_a, R_b)$. Pour la somme, il y a égalité si $R_a \neq R_b$.`
      },
      {
        title: '6. Propriétés de la somme',
        content: r`Soit $f(z) = \sum_{n \geq 0}a_nz^n$ de rayon $R > 0$.
• $f$ est continue sur le disque ouvert, et dérivable au sens complexe : $f'(z) = \sum_{n \geq 1}na_nz^{n-1}$, série de même rayon. On peut recommencer : $f$ est indéfiniment dérivable et $a_n = \frac{f^{(n)}(0)}{n!}$.
• **Unicité.** Si deux séries entières ont la même somme sur un intervalle $]-r ; r[$, ou seulement sur une suite de points non nuls qui tend vers $0$, elles ont les mêmes coefficients.
• **Primitives.** $\sum\frac{a_n}{n+1}z^{n+1}$ a le même rayon et pour dérivée $f$.
• **Formules intégrales.** Pour $0 < \rho < R$ et $n \in \mathbb{N}$, par convergence normale en $\theta$,
$$a_n\rho^n = \frac{1}{2\pi}\int_0^{2\pi}f(\rho e^{i\theta})e^{-in\theta}\,d\theta, \qquad \sum_{n=0}^{+\infty}|a_n|^2\rho^{2n} = \frac{1}{2\pi}\int_0^{2\pi}|f(\rho e^{i\theta})|^2\,d\theta.$$
On en déduit que $|a_n|\rho^n \leq \sup_{|z| = \rho}|f(z)|$, puis que, si $R = +\infty$ et si $f$ est bornée, alors $f$ est constante.

**Exponentielle.** $e^z = \sum\frac{z^n}{n!}$ a un rayon infini. Le produit de Cauchy donne $e^{z + z'} = e^ze^{z'}$.`
      },
      {
        title: '7. Au bord du disque de convergence',
        content: r`Trois séries de rayon $1$ montrent la diversité des comportements sur le cercle $|z| = 1$ :
• $\sum z^n$ diverge en tout point ;
• $\sum\frac{z^n}{n}$ converge partout, sauf en $1$ (transformation d'Abel) ;
• $\sum\frac{z^n}{n^2}$ converge normalement sur le disque fermé.

**Théorème d'Abel radial.** Si $\sum a_n$ **converge** (rayon $1$), alors $\displaystyle\lim_{x \to 1^-}\sum_{n=0}^{+\infty}a_nx^n = \sum_{n=0}^{+\infty}a_n$. C'est un résultat de **continuité** de la somme en un point du bord où la série converge ; il ne prolonge pas la somme au-delà du disque.
**La réciproque est fausse** : $\sum(-1)^nx^n = \frac{1}{1+x} \to \frac12$, alors que $\sum(-1)^n$ diverge. Elle devient vraie avec une hypothèse supplémentaire (théorèmes taubériens) : $a_n \geq 0$, ou $na_n \to 0$ (Tauber), ou même $na_n$ bornée (Littlewood, plus difficile).

**Équivalents.** Si $a_n \sim b_n$ avec $b_n > 0$, si $\sum b_nx^n$ est de rayon $1$ et si $\sum b_n$ diverge, alors $\sum a_nx^n \sim \sum b_nx^n$ quand $x \to 1^-$. Exemple : si $a_n \sim n$, alors $\sum a_nx^n \sim \frac{1}{(1 - x)^2}$.`
      },
      {
        title: '8. Fonctions développables en série entière',
        content: r`$f$ est **développable en série entière** en $0$ s'il existe $r > 0$ et une série entière dont la somme est égale à $f$ sur $]-r ; r[$. Alors $f$ est de classe $\mathcal{C}^\infty$ et la série est sa série de Taylor. La réciproque est fausse : $x \mapsto e^{-1/x^2}$, prolongée par $0$, a une série de Taylor nulle en $0$.

**Montrer qu'une fonction est développable.**
• **Majorer les dérivées** : s'il existe $M, \rho > 0$ tels que $|f^{(n)}(x)| \leq M\frac{n!}{\rho^n}$ pour tout $n$ et tout $x \in {]-r ; r[}$, alors $f$ est égale à sa série de Taylor sur $]-r_0 ; r_0[$ avec $r_0 = \min(r, \rho)$.
• **Positivité des dérivées** : théorème de Bernstein (troisième sujet d'entraînement).
• **Opérations** : sommes, produits, primitives, décomposition en éléments simples.
• **Équation différentielle** : on cherche une solution série entière, on calcule son rayon, puis on conclut par **unicité** de la solution d'un problème de Cauchy.

**Développements usuels.** Sur $\mathbb{C}$ : $e^z$, $\cos z = \sum\frac{(-1)^nz^{2n}}{(2n)!}$, $\sin z = \sum\frac{(-1)^nz^{2n+1}}{(2n+1)!}$. Pour $|z| < 1$ : $\frac{1}{(1 - z)^{p+1}} = \sum\binom{n+p}{p}z^n$. Pour $x \in {]-1 ; 1[}$ : $\ln(1 + x) = \sum_{n \geq 1}\frac{(-1)^{n-1}}{n}x^n$, $\arctan x = \sum\frac{(-1)^n}{2n+1}x^{2n+1}$, $(1 + x)^\alpha = \sum\frac{\alpha(\alpha-1)\cdots(\alpha - n + 1)}{n!}x^n$.`
      },
      {
        title: r`9. Séries entières et fonctions holomorphes`,
        scope: 'externe',
        content: r`Une fonction est holomorphe sur un ouvert de $\mathbb{C}$ si et seulement si elle est développable en série entière au voisinage de chaque point (**analyticité**). De plus, si $f$ est holomorphe sur le disque ouvert de centre $a$ et de rayon $r$, sa série de Taylor en $a$ converge vers $f$ **sur tout ce disque**.

**Lire un rayon sans calcul.** Le rayon du développement de $f$ en $a$ est le plus grand $r$ tel que $f$ se prolonge en une fonction holomorphe sur $D(a, r)$.
• $\frac{1}{1 + x^2}$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$, mais son développement en $0$ a pour rayon $1$ : les obstacles sont les pôles $\pm i$. En $a \in \mathbb{R}$, le rayon est $\sqrt{1 + a^2}$.
• $\frac{z}{e^z - 1}$, prolongée par $1$ en $0$, a un développement de rayon $2\pi$, à cause des pôles $\pm2i\pi$.
• $\frac{1}{\cos z}$ : le rayon en $0$ est $\frac\pi2$.

**Zéros isolés.** Si $f$ n'est pas identiquement nulle sur un ouvert connexe, ses zéros sont isolés. On en déduit le prolongement des identités : $\cos^2z + \sin^2z = 1$ sur $\mathbb{C}$, puisque c'est vrai sur $\mathbb{R}$.
**Limites.** Une limite uniforme sur tout compact de fonctions holomorphes est holomorphe et les dérivées convergent aussi, uniformément sur tout compact. Le contraste avec le cas réel mérite d'être signalé.`
      },
      {
        title: '10. Séries génératrices et dénombrement',
        content: r`À une suite $(a_n)$ on associe $\sum a_nx^n$ (série **ordinaire**) ou $\sum a_n\frac{x^n}{n!}$ (série **exponentielle**, adaptée aux objets étiquetés, comme les permutations).
• **Produit ordinaire** : $c_n = \sum_ka_kb_{n-k}$ compte les couples d'objets de taille totale $n$.
• **Produit exponentiel** : $c_n = \sum_k\binom nka_kb_{n-k}$ compte les façons de partager $\{1, \dots, n\}$ en deux parties et de munir l'une d'une structure $a$, l'autre d'une structure $b$.

**Exemples.**
• **Monnaie.** Le nombre de solutions dans $\mathbb{N}^k$ de $p_1x_1 + \dots + p_kx_k = n$ est le coefficient de $x^n$ dans $\prod_{i=1}^k\frac{1}{1 - x^{p_i}}$.
• **Nombres de Catalan.** $C_0 = 1$ et $C_{n+1} = \sum_{k=0}^nC_kC_{n-k}$ donnent $C(x) = 1 + xC(x)^2$, donc $C(x) = \frac{1 - \sqrt{1 - 4x}}{2x}$ et $C_n = \frac{1}{n+1}\binom{2n}{n}$.
• **Dérangements** : $\frac{e^{-x}}{1 - x}$. **Involutions** : $e^{x + x^2/2}$. **Partitions d'un ensemble** : $e^{e^x - 1}$.

**Asymptotique.** Une suite vérifie à partir d'un certain rang une récurrence linéaire à coefficients constants si et seulement si sa série génératrice est une fraction rationnelle. Si celle-ci a un unique pôle $\rho$ de module minimal, d'ordre $m$, avec $F(x) \sim \frac{c}{(1 - x/\rho)^m}$ en $\rho$, alors $a_n \sim c\,\frac{n^{m-1}}{(m-1)!}\,\rho^{-n}$.

**Rigueur.** Vérifier que le rayon est non nul (par exemple $0 \leq a_n \leq n!$ pour une série exponentielle), ou annoncer que l'on travaille avec des séries formelles.`
      }
    ],
    methods: [
      {
        title: 'Étudier complètement une suite de fonctions',
        example: r`$f_n(x) = n^\alpha x(1 - x)^n$ sur $[0 ; 1]$, avec $\alpha \in \mathbb{R}$`,
        steps: [
          r`**1. Convergence simple.** $f_n(0) = f_n(1) = 0$ et, pour $0 < x < 1$, $n^\alpha(1 - x)^n \to 0$ : la suite converge simplement vers $0$, quel que soit $\alpha$.`,
          r`**2. Norme uniforme.** $f_n'(x) = n^\alpha(1 - x)^{n-1}\big(1 - (n+1)x\big)$ : le maximum est atteint en $\frac{1}{n+1}$ et $\|f_n\|_\infty = \frac{n^\alpha}{n+1}\Big(1 - \frac{1}{n+1}\Big)^n \sim \frac{n^{\alpha - 1}}{e}$.`,
          r`**3. Conclusion sur $[0 ; 1]$.** La convergence est uniforme si et seulement si $\alpha < 1$. Sur $[\delta ; 1]$ avec $\delta > 0$, elle l'est toujours, car $|f_n| \leq n^\alpha(1 - \delta)^n$.`,
          r`**4. Intégrales.** $\int_0^1f_n = \frac{n^\alpha}{(n+1)(n+2)}$, qui tend vers $0$ si et seulement si $\alpha < 2$. Pour $1 \leq \alpha < 2$, on peut donc intervertir limite et intégrale **sans** convergence uniforme : cette condition est suffisante, pas nécessaire.`,
          r`**5. Série.** Pour $\alpha = 0$, la série $\sum_{n \geq 0}x(1 - x)^n$ a pour somme $1$ si $0 < x \leq 1$ et $0$ si $x = 0$ : la somme n'est pas continue, donc la convergence n'est pas uniforme sur $[0 ; 1]$.`
        ]
      },
      {
        title: 'Calculer un rayon et une somme, y compris au bord',
        example: r`$\displaystyle\sum_{n \geq 0}\frac{n^2 + n + 1}{n!}x^n$, puis $\displaystyle\sum_{n \geq 1}\frac{x^n}{n(n+1)}$`,
        steps: [
          r`**1. Première série.** Le rayon est infini (règle de d'Alembert). On décompose le numérateur sur la base $1, n, n(n-1)$, adaptée à la dérivation : $n^2 + n + 1 = n(n - 1) + 2n + 1$.`,
          r`**2. Somme.** Comme $\sum\frac{n(n-1)}{n!}x^n = x^2e^x$ et $\sum\frac{n}{n!}x^n = xe^x$, la somme vaut $(x^2 + 2x + 1)e^x = (x + 1)^2e^x$.`,
          r`**3. Deuxième série, à l'intérieur.** Le rayon est $1$. Avec $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$, pour $0 < |x| < 1$ : $S(x) = -\ln(1 - x) - \frac1x\big(-\ln(1 - x) - x\big) = 1 + \frac{(1 - x)\ln(1 - x)}{x}$.`,
          r`**4. Au bord.** Comme $\big|\frac{x^n}{n(n+1)}\big| \leq \frac{1}{n^2}$ sur $[-1 ; 1]$, la convergence y est normale et $S$ est continue sur $[-1 ; 1]$. Donc $S(1) = \lim_{x \to 1^-}S(x) = 1$ et $S(-1) = 1 - 2\ln 2$.`,
          r`**5. Contrôle.** $S(1)$ est aussi la somme télescopique $\sum\big(\frac1n - \frac{1}{n+1}\big) = 1$.`
        ]
      },
      {
        title: r`Dénombrer avec une série génératrice`,
        example: r`Nombre $a_n$ de solutions $(x, y, z) \in \mathbb{N}^3$ de $x + 2y + 3z = n$`,
        steps: [
          r`**1. Traduire.** Le produit de trois séries géométriques donne $\displaystyle\sum_{n \geq 0}a_nt^n = \frac{1}{(1 - t)(1 - t^2)(1 - t^3)}$ pour $|t| < 1$.`,
          r`**2. Repérer les pôles.** $1$ est un pôle triple ; $-1$, $j = e^{2i\pi/3}$ et $\bar j$ sont des pôles simples. Tous sont de module $1$, mais seul $1$ est multiple : il donne la partie principale.`,
          r`**3. Asymptotique.** En $1$ : $(1 - t)(1 - t^2)(1 - t^3) \sim 6(1 - t)^3$. Donc $a_n \sim \frac16\cdot\frac{n^2}{2} = \frac{n^2}{12}$.`,
          r`**4. Formule exacte.** La décomposition en éléments simples donne $a_n = \frac{(n+3)^2}{12} - \frac{7}{72} + \frac{(-1)^n}{8} + \frac29\cos\frac{2n\pi}{3}$. Les trois derniers termes ont une somme de valeur absolue au plus $\frac{7 + 9 + 16}{72} = \frac49 < \frac12$ : $a_n$ est l'entier **le plus proche** de $\frac{(n+3)^2}{12}$.`,
          r`**5. Contrôle.** Pour $n = 4$, $\frac{49}{12} \approx 4{,}08$ donne $a_4 = 4$, ce que confirme la liste $(4, 0, 0)$, $(2, 1, 0)$, $(0, 2, 0)$, $(1, 0, 1)$.`
        ]
      }
    ],
    developments: [
      {
        title: 'Théorème de Weierstrass par les polynômes de Bernstein, avec vitesse',
        lessons: agregLecons([201, 209, 228, 241, 264], [231, 408, 413, 433, 434]),
        statement: r`Soit $f : [0 ; 1] \to \mathbb{C}$ continue, et $\omega(\delta) = \sup\{|f(u) - f(v)| : u, v \in [0 ; 1],\ |u - v| \leq \delta\}$ son module de continuité. Pour $n \geq 1$, on pose $B_n(f)(x) = \displaystyle\sum_{k=0}^n\binom nkf\Big(\frac kn\Big)x^k(1 - x)^{n-k}$. Alors
$$\|f - B_n(f)\|_\infty \leq \frac32\,\omega\Big(\frac{1}{\sqrt n}\Big).$$
En particulier, $B_n(f) \to f$ uniformément sur $[0 ; 1]$, et toute fonction continue sur un segment est limite uniforme de polynômes.`,
        proof: r`**Étape 1 : deux propriétés de $\omega$.**
• D'après le théorème de Heine, $f$ est uniformément continue sur $[0 ; 1]$, donc $\omega(\delta) \to 0$ quand $\delta \to 0^+$.
• Pour $\delta > 0$ et $u, v \in [0 ; 1]$, on a
$$|f(u) - f(v)| \leq \Big(1 + \frac{|u - v|}{\delta}\Big)\omega(\delta). \qquad (\ast)$$
En effet, soit $p$ la partie entière de $\frac{|u - v|}{\delta}$. On découpe le segment d'extrémités $u$ et $v$ en $p + 1$ segments de même longueur $\frac{|u - v|}{p + 1} < \delta$. L'inégalité triangulaire donne $|f(u) - f(v)| \leq (p + 1)\,\omega(\delta)$, et $p \leq \frac{|u-v|}{\delta}$.

**Étape 2 : interprétation probabiliste.** Soit $x \in [0 ; 1]$ et $S_n$ une variable aléatoire de loi binomiale de paramètres $n$ et $x$. D'après la formule de transfert,
$$B_n(f)(x) = E\Big(f\Big(\frac{S_n}{n}\Big)\Big).$$
On rappelle que $E(S_n) = nx$ et $V(S_n) = nx(1 - x)$, donc $E\Big(\Big(\frac{S_n}{n} - x\Big)^2\Big) = \frac{x(1-x)}{n} \leq \frac{1}{4n}$. L'inégalité de Cauchy-Schwarz donne alors
$$E\Big(\Big|\frac{S_n}{n} - x\Big|\Big) \leq \sqrt{E\Big(\Big(\frac{S_n}{n} - x\Big)^2\Big)} \leq \frac{1}{2\sqrt n}.$$

**Étape 3 : majoration.** On applique $(\ast)$ avec $\delta = \frac{1}{\sqrt n}$, $u = \frac{S_n}{n}$ et $v = x$, puis on prend l'espérance :
$$|B_n(f)(x) - f(x)| \leq E\Big(\Big|f\Big(\frac{S_n}{n}\Big) - f(x)\Big|\Big) \leq \Big(1 + \sqrt n\,E\Big(\Big|\frac{S_n}{n} - x\Big|\Big)\Big)\omega\Big(\frac{1}{\sqrt n}\Big) \leq \frac32\,\omega\Big(\frac{1}{\sqrt n}\Big).$$
Le majorant ne dépend pas de $x$ : c'est l'inégalité annoncée. Comme $\omega\big(\frac{1}{\sqrt n}\big) \to 0$, la convergence est uniforme.

**Étape 4 : segment quelconque.** Si $g$ est continue sur $[a ; b]$ avec $a < b$, on applique ce qui précède à $f(t) = g(a + t(b - a))$. Si $P_n \to f$ uniformément sur $[0 ; 1]$, les polynômes $x \mapsto P_n\big(\frac{x - a}{b - a}\big)$ convergent uniformément vers $g$ sur $[a ; b]$. $\blacksquare$

**Application (moments).** Soit $f$ continue sur $[0 ; 1]$, à valeurs réelles, telle que $\int_0^1f(t)t^n\,dt = 0$ pour tout $n \in \mathbb{N}$. Par linéarité, $\int_0^1fP = 0$ pour tout polynôme $P$. En choisissant $P_n \to f$ uniformément, on obtient $\int_0^1f^2 = \lim\int_0^1fP_n = 0$. Comme $f^2$ est continue et positive, $f = 0$.`,
        tips: [
          r`Si l'on ne veut pas de probabilités, on calcule directement $\sum_k\binom nk(k - nx)^2x^k(1 - x)^{n-k} = nx(1 - x)$ : préparer ce calcul.`,
          r`La vitesse est optimale en général : pour $f(x) = \big|x - \frac12\big|$, l'écart en $\frac12$ est de l'ordre de $\frac{1}{\sqrt n}$.`,
          r`Pour une fonction $k$-lipschitzienne, on obtient l'estimation simple $\frac{3k}{2\sqrt n}$, et même $\frac{k}{2\sqrt n}$ directement.`
        ]
      },
      {
        title: r`Théorème d'Abel radial et théorème de Tauber`,
        lessons: agregLecons([230, 235, 241, 243], [203, 211, 212, 403, 409, 410]),
        statement: r`Soit $\sum a_nx^n$ une série entière à coefficients complexes, qui converge pour tout $x \in {]-1 ; 1[}$, et $f$ sa somme.
**1. (Abel)** Si $\sum a_n$ converge et a pour somme $S$, alors $f(x) \to S$ quand $x \to 1^-$.
**2. (Tauber)** Réciproquement, si $f(x) \to S \in \mathbb{C}$ quand $x \to 1^-$ et si $na_n \to 0$, alors $\sum a_n$ converge et a pour somme $S$.`,
        proof: r`**1.** Notons $S_n = \sum_{k=0}^na_k$, avec $S_{-1} = 0$. La suite $(S_n)$ est bornée, donc $\sum S_nx^n$ converge absolument pour $|x| < 1$. Comme $a_n = S_n - S_{n-1}$,
$$f(x) = \sum_{n=0}^{+\infty}S_nx^n - \sum_{n=1}^{+\infty}S_{n-1}x^n = (1 - x)\sum_{n=0}^{+\infty}S_nx^n.$$
Or $(1 - x)\sum_{n \geq 0}x^n = 1$, donc
$$f(x) - S = (1 - x)\sum_{n=0}^{+\infty}(S_n - S)x^n.$$
Soit $\varepsilon > 0$ et $N$ tel que $|S_n - S| \leq \varepsilon$ pour tout $n > N$. Pour $x \in [0 ; 1[$,
$$|f(x) - S| \leq (1 - x)\sum_{n=0}^N|S_n - S| + \varepsilon(1 - x)\sum_{n > N}x^n \leq (1 - x)\sum_{n=0}^N|S_n - S| + \varepsilon.$$
L'entier $N$ étant fixé, le premier terme tend vers $0$ quand $x \to 1^-$ : il est inférieur à $\varepsilon$ pour $x$ assez proche de $1$. Alors $|f(x) - S| \leq 2\varepsilon$.

**2.** Pour $N \geq 1$ et $x \in {]0 ; 1[}$, on écrit
$$S_N - f(x) = \sum_{n=1}^Na_n(1 - x^n) - \sum_{n=N+1}^{+\infty}a_nx^n.$$

*Première somme.* On a $1 - x^n = (1 - x)(1 + x + \dots + x^{n-1}) \leq n(1 - x)$, donc elle est majorée en module par $(1 - x)\sum_{n=1}^Nn|a_n|$.

*Deuxième somme.* Soit $\eta_N = \sup_{n > N}n|a_n|$, qui tend vers $0$ quand $N \to +\infty$ par hypothèse. Pour $n > N$, $|a_n| \leq \frac{\eta_N}{n} \leq \frac{\eta_N}{N}$, donc la deuxième somme est majorée en module par $\frac{\eta_N}{N}\sum_{n > N}x^n \leq \frac{\eta_N}{N(1 - x)}$.

On relie maintenant $x$ à $N$ en choisissant $x_N = 1 - \frac1N$, pour $N \geq 2$, de sorte que $N(1 - x_N) = 1$ :
$$|S_N - f(x_N)| \leq \frac1N\sum_{n=1}^Nn|a_n| + \eta_N.$$
Le premier terme tend vers $0$ d'après le théorème de Cesàro, puisque $n|a_n| \to 0$ ; le second aussi. Or $x_N \to 1^-$, donc $f(x_N) \to S$. Ainsi $S_N \to S$. $\blacksquare$

**Applications du théorème d'Abel.**
• Pour $|x| < 1$, $\ln(1 + x) = \sum_{n \geq 1}\frac{(-1)^{n-1}}{n}x^n$. La série converge en $x = 1$ (critère des séries alternées), donc $\sum_{n \geq 1}\frac{(-1)^{n-1}}{n} = \ln 2$. De même, avec $\arctan$, $\sum_{n \geq 0}\frac{(-1)^n}{2n + 1} = \frac\pi4$.
• **Produit de Cauchy.** Si $\sum a_n$, $\sum b_n$ et leur produit de Cauchy $\sum c_n$ convergent, de sommes $A$, $B$, $C$, alors $C = AB$. En effet, pour $|x| < 1$ les séries convergent absolument et $\sum c_nx^n = \big(\sum a_nx^n\big)\big(\sum b_nx^n\big)$ ; on fait tendre $x$ vers $1$.`,
        tips: [
          r`Présenter le théorème d'Abel comme un résultat de continuité en un point du bord où la série converge déjà, jamais comme un prolongement.`,
          r`Montrer que la réciproque du premier point est fausse : $a_n = (-1)^n$. L'hypothèse $na_n \to 0$ n'est pas décorative.`,
          r`Prolongement possible : la même preuve donne la limite quand $z \to 1$ dans un secteur $|1 - z| \leq C(1 - |z|)$ (convergence non tangentielle).`
        ]
      },
      {
        title: r`Nombres de Bell : série génératrice et formule de Dobinski`,
        lessons: agregLecons([190, 243], [212, 310, 404, 410]),
        statement: r`Pour $n \geq 1$, soit $B_n$ le nombre de partitions de l'ensemble $\{1, \dots, n\}$ (en parties non vides, sans ordre), et $B_0 = 1$.
**1.** Pour tout $n \in \mathbb{N}$, $B_{n+1} = \displaystyle\sum_{k=0}^n\binom nkB_k$.
**2.** Pour tout $x \in {]-1 ; 1[}$, $\displaystyle\sum_{n=0}^{+\infty}B_n\frac{x^n}{n!} = e^{e^x - 1}$.
**3. (Dobinski)** Pour tout $n \in \mathbb{N}$, $B_n = \dfrac1e\displaystyle\sum_{k=0}^{+\infty}\frac{k^n}{k!}$, avec la convention $0^0 = 1$.
**4.** Le rayon de convergence de la série du point 2 est infini.`,
        proof: r`**1.** Une partition de $\{1, \dots, n+1\}$ est déterminée par la partie $P$ qui contient $n + 1$, et par la partition induite sur le complémentaire $Q$ de $P$. L'ensemble $Q$ est une partie quelconque de $\{1, \dots, n\}$. S'il a $k$ éléments, il y a $\binom nk$ façons de le choisir, puis $B_k$ façons de le partitionner (une seule si $Q = \varnothing$, d'où $B_0 = 1$). On somme sur $k$.

**2.** *Rayon non nul.* Montrons par récurrence que $B_n \leq n!$. C'est vrai pour $n = 0$. Si c'est vrai jusqu'au rang $n$, alors
$$B_{n+1} \leq \sum_{k=0}^n\binom nkk! = \sum_{k=0}^n\frac{n!}{(n-k)!} \leq (n + 1)\,n! = (n + 1)!.$$
Donc $0 \leq \frac{B_n}{n!} \leq 1$ et la série $S(x) = \sum\frac{B_n}{n!}x^n$ a un rayon au moins égal à $1$.

*Équation différentielle.* Sur $]-1 ; 1[$, on dérive terme à terme et on utilise la relation de récurrence :
$$S'(x) = \sum_{n=0}^{+\infty}\frac{B_{n+1}}{n!}x^n = \sum_{n=0}^{+\infty}\Big(\sum_{k=0}^n\frac{B_k}{k!}\cdot\frac{1}{(n-k)!}\Big)x^n = S(x)\,e^x,$$
car on reconnaît le produit de Cauchy de deux séries absolument convergentes. Ainsi la dérivée de $x \mapsto S(x)e^{-e^x}$ est nulle sur l'intervalle $]-1 ; 1[$. Cette fonction est constante, égale à sa valeur en $0$ : $S(0)e^{-1} = e^{-1}$. Donc $S(x) = e^{e^x - 1}$.

**3.** Posons $A_n = \dfrac1e\displaystyle\sum_{k=0}^{+\infty}\frac{k^n}{k!}$, série convergente d'après la règle de d'Alembert. On a $A_0 = \frac1e\cdot e = 1 = B_0$. Pour $n \geq 0$, le terme $k = 0$ de $A_{n+1}$ est nul et
$$A_{n+1} = \frac1e\sum_{k=1}^{+\infty}\frac{k^n}{(k-1)!} = \frac1e\sum_{m=0}^{+\infty}\frac{(m+1)^n}{m!} = \frac1e\sum_{m=0}^{+\infty}\frac{1}{m!}\sum_{j=0}^n\binom njm^j = \sum_{j=0}^n\binom njA_j,$$
par linéarité de la somme de séries convergentes (il n'y a qu'un nombre fini d'indices $j$). Les suites $(A_n)$ et $(B_n)$ ont le même premier terme et vérifient la même relation de récurrence : elles sont égales.

**4.** Soit $\rho > 0$. Tous les termes étant positifs, on peut échanger les deux sommes :
$$\sum_{n=0}^{+\infty}\frac{B_n}{n!}\rho^n = \frac1e\sum_{n=0}^{+\infty}\sum_{k=0}^{+\infty}\frac{(k\rho)^n}{n!\,k!} = \frac1e\sum_{k=0}^{+\infty}\frac{e^{k\rho}}{k!} = \frac1ee^{e^\rho} < +\infty.$$
La série converge pour tout $\rho > 0$ : son rayon est infini, et l'égalité du point 2 est alors vraie pour tout réel $x$, par le même calcul. $\blacksquare$

**Contrôle.** La récurrence donne $1, 1, 2, 5, 15, 52, 203$ pour $B_0, \dots, B_6$. La formule de Dobinski donne par exemple $\sum_{k \geq 0}\frac{k^3}{k!} = 5e$.`,
        tips: [
          r`Lister les $5$ partitions de $\{1, 2, 3\}$ au tableau : cela fixe les conventions et teste la récurrence.`,
          r`Interprétation probabiliste : si $X$ suit la loi de Poisson de paramètre $1$, alors $E(X^n) = B_n$, et $e^{e^x - 1}$ est la fonction génératrice des moments de $X$.`,
          r`Si le temps manque, énoncer le point 4 sans le détailler : il n'est utilisé dans aucun des trois autres.`
        ]
      },
      {
        title: r`Une fonction continue sur $\mathbb{R}$ et nulle part dérivable`,
        lessons: agregLecons([228, 241], [211, 409]),
        statement: r`Pour $x \in \mathbb{R}$, soit $\varphi(x)$ la distance de $x$ à l'entier le plus proche. La fonction
$$T(x) = \sum_{m=0}^{+\infty}\frac{\varphi(2^mx)}{2^m}$$
est continue sur $\mathbb{R}$ et n'est dérivable en aucun point.`,
        proof: r`**Continuité.** La fonction $\varphi$ est continue (elle est même $1$-lipschitzienne), $1$-périodique, et $0 \leq \varphi \leq \frac12$. Donc $\big|2^{-m}\varphi(2^mx)\big| \leq 2^{-m-1}$ pour tout $x$ : la série de fonctions continues converge normalement sur $\mathbb{R}$, et sa somme $T$ est continue.

**Un lemme.** *Soit $g : \mathbb{R} \to \mathbb{R}$ dérivable en $x$, et $(u_n)$, $(v_n)$ deux suites qui tendent vers $x$, avec $u_n \leq x < v_n$ pour tout $n$. Alors $\dfrac{g(v_n) - g(u_n)}{v_n - u_n} \to g'(x)$.*
On écrit $g(y) = g(x) + (y - x)g'(x) + (y - x)\varepsilon(y)$, avec $\varepsilon(y) \to 0$ quand $y \to x$ et $\varepsilon(x) = 0$. Alors
$$\left|\frac{g(v_n) - g(u_n)}{v_n - u_n} - g'(x)\right| = \left|\frac{(v_n - x)\varepsilon(v_n) + (x - u_n)\varepsilon(u_n)}{v_n - u_n}\right| \leq \max\big(|\varepsilon(u_n)|, |\varepsilon(v_n)|\big) \to 0,$$
car $\frac{v_n - x}{v_n - u_n}$ et $\frac{x - u_n}{v_n - u_n}$ sont positifs, de somme $1$.

**Non-dérivabilité.** Soit $x \in \mathbb{R}$. Pour $n \in \mathbb{N}$, soit $k_n$ la partie entière de $2^nx$, et
$$u_n = \frac{k_n}{2^n} \leq x < v_n = \frac{k_n + 1}{2^n}.$$
Alors $v_n - u_n = 2^{-n}$, et ces deux suites tendent vers $x$. Étudions le taux
$$\tau_n = \frac{T(v_n) - T(u_n)}{v_n - u_n} = \sum_{m=0}^{+\infty}\frac{\varphi(2^mv_n) - \varphi(2^mu_n)}{2^m(v_n - u_n)}.$$

• *Si $m \geq n$*, les nombres $2^mu_n$ et $2^mv_n$ sont entiers, donc $\varphi$ s'y annule : le terme d'indice $m$ est nul.

• *Si $m < n$*, posons $q = n - m \geq 1$. On a $2^mu_n = \frac{k_n}{2^q}$ et $2^mv_n = \frac{k_n + 1}{2^q}$. L'intervalle ouvert délimité par ces deux nombres ne contient aucun multiple de $\frac12$, car $\frac12 = \frac{2^{q-1}}{2^q}$ est un multiple entier de $\frac{1}{2^q}$. Or $\varphi$ est affine, de pente $1$ ou $-1$, sur chaque intervalle $\big[\frac j2 ; \frac{j+1}{2}\big]$ avec $j \in \mathbb{Z}$. Donc $\varphi(2^mv_n) - \varphi(2^mu_n) = \pm2^m(v_n - u_n)$, et le terme d'indice $m$ vaut $1$ ou $-1$.

Ainsi $\tau_n$ est une somme de $n$ termes égaux à $\pm1$ : c'est un **entier de même parité que $n$**. Si $(\tau_n)$ convergeait, cette suite d'entiers serait constante à partir d'un certain rang, alors que sa parité change à chaque étape : c'est impossible. D'après le lemme, $T$ n'est pas dérivable en $x$. $\blacksquare$`,
        tips: [
          r`Dessiner $\varphi$, puis les deux ou trois premières sommes partielles : on voit les pentes $\pm1$ s'ajouter.`,
          r`Attention au lemme : l'encadrement $u_n \leq x < v_n$ est indispensable. Avec deux suites du même côté de $x$, le taux peut ne pas tendre vers $g'(x)$.`,
          r`Remarque utile : la série des $\varphi(2^mx)2^{-m}$ converge normalement, mais celle des dérivées (là où elles existent) a un terme général $\pm1$. On voit pourquoi le théorème de dérivation ne s'applique pas.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si une suite de fonctions continues converge simplement sur $[0 ; 1]$ vers une fonction continue, alors la convergence est uniforme.`, v: false, a: r`$f_n(x) = nx(1 - x)^n$ converge simplement vers $0$, mais $f_n\big(\frac1n\big) = \big(1 - \frac1n\big)^n \to \frac1e$. Il manque une hypothèse, par exemple la monotonie en $n$ (Dini).` },
      { q: r`Une limite uniforme sur $\mathbb{R}$ d'une suite de fonctions polynomiales est polynomiale.`, v: true, a: r`D'après le critère de Cauchy uniforme, il existe $N$ tel que $P_n - P_N$ soit bornée sur $\mathbb{R}$ pour $n \geq N$ : ce polynôme est donc une constante $c_n$. La suite $(c_n)$ converge vers un nombre $c$, et la limite est $P_N + c$.` },
      { q: r`Si une série de fonctions converge uniformément et si elle converge absolument en tout point, alors elle converge normalement.`, v: false, a: r`Sur $\mathbb{R}$, soit $u_n = \frac1n\mathbf{1}_{[n ; n+1[}$, $n \geq 1$. En chaque point, un seul terme au plus est non nul, et $\|R_n\|_\infty = \frac{1}{n+1}$ : la convergence est uniforme et absolue. Mais $\sum\|u_n\|_\infty = \sum\frac1n$ diverge.` },
      { q: r`Si $\sum a_nz^n$ et $\sum b_nz^n$ ont des rayons finis non nuls $R_a$ et $R_b$, alors le rayon de $\sum a_nb_nz^n$ est au moins $R_aR_b$.`, v: true, a: r`Si $0 < \rho < R_a$ et $0 < \sigma < R_b$, les suites $(a_n\rho^n)$ et $(b_n\sigma^n)$ sont bornées, donc $(a_nb_n(\rho\sigma)^n)$ aussi. L'inégalité peut être stricte : $a_n = 1 + (-1)^n$ et $b_n = 1 - (-1)^n$ ont pour produit $0$.` },
      { q: r`Si $f$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ et si sa série de Taylor en $0$ a un rayon infini, alors $f$ est égale à la somme de cette série.`, v: false, a: r`Pour $f(x) = e^{-1/x^2}$, $f(0) = 0$, la série de Taylor en $0$ est nulle, mais $f(x) > 0$ pour $x \neq 0$. Il faut montrer que le reste tend vers $0$.` },
      { q: r`Si $\sum a_nz^n$ est de rayon $1$ et si $\sum a_n$ converge absolument, alors la somme est continue sur le disque fermé $|z| \leq 1$.`, v: true, a: r`On a $|a_nz^n| \leq |a_n|$ pour $|z| \leq 1$ : la convergence est normale sur le disque fermé, et chaque terme est continu.` },
      { q: r`Une limite uniforme de fonctions dérivables sur $\mathbb{R}$ est dérivable.`, v: false, a: r`$\sqrt{x^2 + \frac1n}$ converge uniformément vers $|x|$, car $0 \leq \sqrt{x^2 + \frac1n} - |x| \leq \frac{1}{\sqrt n}$. C'est la convergence uniforme des **dérivées** qui compte.` }
    ],
    traps: [
      r`Affirmer qu'une série entière converge normalement, ou uniformément, sur son disque **ouvert** de convergence : c'est vrai sur les compacts de ce disque, faux en général sur le disque entier.`,
      r`Confondre la convergence simple et la convergence uniforme en écrivant « pour tout $x$, pour tout $\varepsilon$, il existe $N$ » : l'ordre des quantificateurs dit de quoi $N$ dépend.`,
      r`Énoncer le théorème de dérivation avec la convergence uniforme de $(f_n)$ au lieu de celle de $(f_n')$.`,
      r`Présenter le théorème d'Abel radial comme un moyen de prolonger la somme, ou l'utiliser sans avoir vérifié la convergence de $\sum a_n$.`,
      r`Écrire $R = \lim\left|\frac{a_n}{a_{n+1}}\right|$ quand certains coefficients sont nuls ou quand la limite n'existe pas.`
    ],
    juryQuestions: [
      { q: r`Pourquoi le développement en série entière de $\frac{1}{1 + x^2}$ a-t-il pour rayon $1$, alors que la fonction est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ ?`, a: r`Les coefficients $1, 0, -1, 0, \dots$ forment une suite bornée qui ne tend pas vers $0$, donc $R = 1$. L'explication est dans le plan complexe : si $R$ dépassait $1$, la somme serait bornée au voisinage de $i$, alors que $\frac{1}{1 + z^2}$ ne l'est pas.` },
      { q: r`Donner une série de fonctions qui converge uniformément sans converger absolument en aucun point.`, a: r`$\sum_{n \geq 1}\frac{(-1)^n}{n + x^2}$ sur $\mathbb{R}$. Le critère des séries alternées donne $|R_n(x)| \leq \frac{1}{n + 1 + x^2} \leq \frac{1}{n+1}$, d'où la convergence uniforme. En tout point, $\frac{1}{n + x^2} \sim \frac1n$.` },
      { q: r`Le théorème de Weierstrass est-il vrai sur $\mathbb{R}$ ? Et si l'on se limite aux polynômes de degré au plus $d$ sur un segment ?`, a: r`Non dans les deux cas. Sur $\mathbb{R}$, une limite uniforme de polynômes est un polynôme. Sur un segment, les polynômes de degré au plus $d$ forment un sous-espace de dimension finie, donc fermé : une fonction qui n'en fait pas partie n'en est pas limite uniforme.` },
      { q: r`Comment calculer $\sum_{n \geq 0}\frac{(-1)^n}{3n + 1}$ ?`, a: r`La série converge (critère des séries alternées). D'après le théorème d'Abel, sa somme est la limite en $1^-$ de $\sum\frac{(-1)^nx^{3n+1}}{3n+1} = \int_0^x\frac{dt}{1 + t^3}$, donc elle vaut $\int_0^1\frac{dt}{1 + t^3} = \frac13\Big(\ln 2 + \frac{\pi}{\sqrt3}\Big)$.` },
      { q: r`La somme d'une série entière peut-elle être bornée sur $]-1 ; 1[$ alors que la série diverge en $1$ et en $-1$ ?`, a: r`Oui : $\sum(-1)^nx^{2n} = \frac{1}{1 + x^2}$ est bornée sur $]-1 ; 1[$, et la série diverge aux deux extrémités.` },
      { q: r`Que donne la formule $C(x) = 1 + xC(x)^2$ pour les nombres de Catalan ? Pourquoi choisir le signe moins dans la solution ?`, a: r`Pour $0 < |x| < \frac14$, $xC^2 - C + 1 = 0$ a deux racines $\frac{1 \pm \sqrt{1 - 4x}}{2x}$. La somme $C$ est continue en $0$ avec $C(0) = 1$, alors que la racine avec le signe plus n'est pas bornée près de $0$. Comme $1 - 4x$ ne s'annule pas pour $|x| < \frac14$, le signe ne change pas sur chaque demi-intervalle.` }
    ],
    flashcards: [
      { q: r`Hypothèses du théorème de dérivation d'une suite de fonctions ?`, a: r`$f_n$ de classe $\mathcal{C}^1$, $(f_n)$ converge **simplement**, $(f_n')$ converge **uniformément sur tout segment**. Alors $f' = \lim f_n'$.` },
      { q: r`Où une série entière converge-t-elle normalement ?`, a: r`Sur tout compact du disque **ouvert** de convergence ; pas en général sur le disque ouvert entier.` },
      { q: r`Énoncé du théorème de Dini ?`, a: r`Sur un compact, une suite **monotone** de fonctions réelles continues qui converge simplement vers une fonction **continue** converge uniformément.` },
      { q: r`Énoncé du théorème d'Abel radial ?`, a: r`Si $\sum a_n$ converge, alors $\sum a_nx^n \to \sum a_n$ quand $x \to 1^-$.` },
      { q: r`Énoncé du théorème de Tauber ?`, a: r`Si $\sum a_nx^n \to S$ quand $x \to 1^-$ et si $na_n \to 0$, alors $\sum a_n$ converge et vaut $S$.` },
      { q: r`Formule de Hadamard ? (externe)`, a: r`$\dfrac1R = \limsup\sqrt[n]{|a_n|}$.` },
      { q: r`Polynôme de Bernstein de $f$ ?`, a: r`$B_n(f)(x) = \sum_{k=0}^n\binom nkf\big(\frac kn\big)x^k(1-x)^{n-k} = E\big(f\big(\frac{S_n}{n}\big)\big)$, où $S_n$ suit la loi binomiale de paramètres $n$ et $x$.` },
      { q: r`Nombres de Catalan : formule et série génératrice ?`, a: r`$C_n = \frac{1}{n+1}\binom{2n}{n}$ et $\sum C_nx^n = \frac{1 - \sqrt{1 - 4x}}{2x}$, de rayon $\frac14$.` },
      { q: r`Série génératrice exponentielle des dérangements ?`, a: r`$\displaystyle\sum_{n \geq 0}D_n\frac{x^n}{n!} = \frac{e^{-x}}{1 - x}$, d'où $D_n = n!\sum_{k=0}^n\frac{(-1)^k}{k!}$.` },
      { q: r`Fonction de classe $\mathcal{C}^\infty$ non développable en série entière ?`, a: r`$x \mapsto e^{-1/x^2}$ prolongée par $0$ : toutes ses dérivées en $0$ sont nulles, mais elle n'est nulle qu'en $0$.` }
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
    X(1, 1, 'Rayon et coefficients binomiaux centraux', 'Calculer un rayon de convergence',
      r`Quel est le rayon de convergence de $\displaystyle\sum_{n \geq 0}\binom{2n}{n}z^n$ ?`, '1/4',
      r`Les coefficients sont strictement positifs : quelle règle essayer en premier ?`,
      r`Simplifiez $\binom{2n+2}{n+1}\Big/\binom{2n}{n} = \frac{(2n+2)(2n+1)}{(n+1)^2}$.`,
      r`Le quotient de deux coefficients consécutifs vaut $\frac{(2n+2)(2n+1)}{(n+1)^2} = \frac{2(2n+1)}{n+1} \to 4$. D'après la règle de d'Alembert, $R =$ **1/4**.`),
    Q(2, 1, 'Limite uniforme et dérivées', 'Distinguer les modes de convergence',
      r`Pour $n \geq 1$, soit $f_n(x) = \dfrac{x}{1 + nx^2}$ sur $\mathbb{R}$. Que peut-on affirmer ?`,
      [r`$(f_n)$ converge uniformément vers $0$, mais $(f_n'(0))$ ne tend pas vers $0$`, r`$(f_n)$ converge uniformément vers $0$, et $(f_n')$ converge simplement vers $0$ sur $\mathbb{R}$`, r`$(f_n)$ converge simplement vers $0$, mais pas uniformément`, r`$(f_n)$ converge uniformément vers une fonction non nulle`], 0,
      r`Calculez le maximum de $|f_n|$ sur $\mathbb{R}$.`,
      r`L'inégalité $1 + nx^2 \geq 2\sqrt n\,|x|$ donne $|f_n(x)| \leq \frac{1}{2\sqrt n}$. Calculez ensuite $f_n'(0)$.`,
      r`$|f_n(x)| \leq \frac{1}{2\sqrt n}$ : la convergence vers $0$ est uniforme sur $\mathbb{R}$. Mais $f_n'(x) = \frac{1 - nx^2}{(1 + nx^2)^2}$, donc $f_n'(0) = 1$ pour tout $n$, alors que $f_n'(x) \to 0$ si $x \neq 0$. La limite des dérivées n'est pas la dérivée de la limite.`),
    X(3, 1, 'Une somme de carrés pondérés', 'Calculer la somme d\'une série',
      r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{n^2}{2^n}$.`, '6',
      r`Reconnaissez la valeur en $x = \frac12$ de la somme d'une série entière.`,
      r`Pour $|x| < 1$, dérivez deux fois $\frac{1}{1-x}$ et utilisez $n^2 = n(n-1) + n$.`,
      r`Pour $|x| < 1$, $\sum n(n-1)x^n = \frac{2x^2}{(1-x)^3}$ et $\sum nx^n = \frac{x}{(1-x)^2}$, donc $\sum n^2x^n = \frac{x(1 + x)}{(1-x)^3}$. En $x = \frac12$ : $\frac{\frac12\cdot\frac32}{\frac18} =$ **6**.`),
    X(4, 2, 'Reconnaître une dérivée seconde', 'Calculer la somme d\'une série',
      r`Calculez $\displaystyle\sum_{n=0}^{+\infty}\frac{(n+1)(n+2)}{3^n}$.`, '27/4',
      r`De quelle fonction $\sum(n+1)(n+2)x^n$ est-elle la dérivée seconde ?`,
      r`$\sum_{n \geq 0}(n+2)(n+1)x^n$ est la dérivée seconde de $\sum_{m \geq 0}x^m$.`,
      r`Pour $|x| < 1$, $\sum_{n \geq 0}(n+1)(n+2)x^n = \Big(\frac{1}{1-x}\Big)'' = \frac{2}{(1-x)^3}$. En $x = \frac13$ : $\frac{2}{(2/3)^3} = 2 \times \frac{27}{8} =$ **27/4**.`),
    X(5, 2, 'Limite des intégrales, intégrale de la limite', 'Intervertir limite et intégrale',
      r`Pour $n \geq 1$ et $x \in [0 ; 1]$, soit $f_n(x) = n^2x(1 - x)^n$. Calculez $\displaystyle\lim_{n \to +\infty}\int_0^1f_n(x)\,dx$.`, '1',
      r`La suite converge simplement vers $0$, mais on ne peut pas en déduire la limite des intégrales : calculez-les.`,
      r`Effectuez le changement de variable $t = 1 - x$.`,
      r`$\int_0^1x(1-x)^n\,dx = \int_0^1(1 - t)t^n\,dt = \frac{1}{n+1} - \frac{1}{n+2} = \frac{1}{(n+1)(n+2)}$. Donc $\int_0^1f_n = \frac{n^2}{(n+1)(n+2)} \to$ **1**. L'intégrale de la limite simple vaut $0$ : la convergence n'est ni uniforme, ni dominée.`),
    Q(6, 2, 'Une série alternée de fonctions', 'Distinguer les modes de convergence',
      r`Que peut-on dire de la série de fonctions $\displaystyle\sum_{n \geq 1}\frac{(-1)^n}{n + x}$ sur $[0 ; +\infty[$ ?`,
      [r`Elle converge uniformément, mais pas normalement`, r`Elle converge normalement`, r`Elle converge simplement, mais pas uniformément`, r`Elle converge uniformément sur tout segment, mais pas sur $[0 ; +\infty[$`], 0,
      r`Calculez la norme uniforme du terme général, puis majorez le reste.`,
      r`Le critère des séries alternées majore le reste par la valeur absolue de son premier terme, pour chaque $x$.`,
      r`$\sup_{x \geq 0}\frac{1}{n + x} = \frac1n$ : la convergence n'est pas normale. Pour chaque $x \geq 0$, la suite $\frac{1}{n + x}$ décroît vers $0$, donc $|R_n(x)| \leq \frac{1}{n + 1 + x} \leq \frac{1}{n+1}$ : la convergence est uniforme sur $[0 ; +\infty[$.`),
    X(7, 3, 'Permutations égales à leur inverse', 'Dénombrer avec une série génératrice',
      r`Combien le groupe symétrique $S_7$ contient-il de permutations $\sigma$ telles que $\sigma^2 = \mathrm{id}$ (identité comprise) ?`, '232',
      r`Notez $a_n$ ce nombre dans $S_n$ et distinguez selon l'image de $n$.`,
      r`Si $\sigma(n) = n$, il reste $a_{n-1}$ choix ; sinon, $n$ est échangé avec l'un des $n - 1$ autres éléments : $a_n = a_{n-1} + (n-1)a_{n-2}$.`,
      r`Avec $a_0 = a_1 = 1$ et $a_n = a_{n-1} + (n-1)a_{n-2}$, on obtient $a_2 = 2$, $a_3 = 4$, $a_4 = 10$, $a_5 = 26$, $a_6 = 76$ et $a_7 = 76 + 6 \times 26 =$ **232**. La série génératrice exponentielle est $e^{x + x^2/2}$.`),
    X(8, 3, 'Solutions entières d\'une équation', 'Dénombrer avec une série génératrice',
      r`Combien y a-t-il de triplets $(x, y, z) \in \mathbb{N}^3$ tels que $x + 2y + 3z = 20$ ?`, '44',
      r`À $z$ fixé, combien y a-t-il de couples $(x, y)$ ?`,
      r`Pour $x + 2y = m$, il y a $\lfloor m/2\rfloor + 1$ solutions. On peut aussi développer $\frac{1}{(1-t)(1-t^2)(1-t^3)}$.`,
      r`Pour $z = 0, 1, \dots, 6$, on a $m = 20, 17, 14, 11, 8, 5, 2$ et $\lfloor m/2\rfloor + 1 = 11, 9, 8, 6, 5, 3, 2$. La somme vaut **44**. C'est bien l'entier le plus proche de $\frac{23^2}{12} \approx 44{,}08$.`),
    Q(9, 3, 'Réciproque du théorème d\'Abel', 'Étudier une série entière au bord',
      r`Soit $f(x) = \displaystyle\sum_{n \geq 0}a_nx^n$, série entière à coefficients réels de rayon $1$, telle que $f(x)$ ait une limite finie quand $x \to 1^-$. Quelle hypothèse supplémentaire suffit pour conclure que $\sum a_n$ converge ?`,
      [r`$a_n \geq 0$ pour tout $n$`, r`$a_n \to 0$`, r`la suite $(a_n)$ est bornée`, r`$f$ est bornée sur $]-1 ; 1[$`], 0,
      r`Testez chaque hypothèse sur $a_n = (-1)^n$.`,
      r`Si $a_n \geq 0$, comparez $\sum_{n=0}^Na_nx^n$ à $f(x)$, puis faites tendre $x$ vers $1$ à $N$ fixé.`,
      r`Si $a_n \geq 0$, $f$ est croissante sur $[0 ; 1[$, de limite $S$. Pour tout $N$, $\sum_{n=0}^Na_nx^n \leq f(x) \leq S$ ; quand $x \to 1^-$, $\sum_{n=0}^Na_n \leq S$. Les sommes partielles sont majorées : la série converge. La suite $a_n = (-1)^n$, pour laquelle $f(x) \to \frac12$, montre qu'il ne suffit pas que $(a_n)$ soit bornée. Pour $f$ bornée sur $]-1 ; 1[$, on prend $a_{2n} = (-1)^n$ et $a_{2n+1} = 0$. L'hypothèse $a_n \to 0$ ne suffit pas non plus : $a_n = \frac{\cos\sqrt n}{\sqrt n}$ ($n \geq 1$) est un contre-exemple, car ses sommes partielles se comportent comme $2\sin\sqrt n$, à une suite convergente près. Le théorème de Tauber demande $na_n \to 0$.`),
    X(10, 4, 'Ordre de grandeur d\'un dénombrement', 'Exploiter les pôles d\'une série génératrice',
      r`Soit $a_n$ le nombre de solutions $(x, y, z) \in \mathbb{N}^3$ de $2x + 3y + 5z = n$. Calculez $\displaystyle\lim_{n \to +\infty}\frac{a_n}{n^2}$.`, '1/60',
      r`Écrivez la série génératrice et cherchez l'ordre de chacun de ses pôles.`,
      r`Les nombres $2$, $3$ et $5$ sont premiers entre eux deux à deux : seul $1$ est un pôle triple, les autres sont simples.`,
      r`$\sum a_nt^n = \frac{1}{(1-t^2)(1-t^3)(1-t^5)}$. Près de $1$, le dénominateur est équivalent à $30(1-t)^3$. Une racine de l'unité différente de $1$ ne peut annuler deux des facteurs, car $2$, $3$ et $5$ sont deux à deux premiers entre eux : les autres pôles sont simples et contribuent de façon bornée. Donc $a_n \sim \frac{1}{30}\cdot\frac{n^2}{2}$ et la limite est **1/60**.`),
    X(11, 4, 'Équivalent au bord du disque', 'Étudier une série entière au bord',
      r`On note $\lfloor x\rfloor$ la partie entière de $x$, et $f(x) = \displaystyle\sum_{n \geq 0}n\Big\lfloor\frac n3\Big\rfloor x^n$ pour $|x| < 1$. Calculez $\displaystyle\lim_{x \to 1^-}(1 - x)^3f(x)$.`, '2/3',
      r`Trouvez un équivalent simple du coefficient $n\lfloor n/3\rfloor$.`,
      r`Si $a_n \sim b_n$, avec $b_n > 0$ et $\sum b_n$ divergente, alors $\sum a_nx^n \sim \sum b_nx^n$ quand $x \to 1^-$.`,
      r`$n\lfloor n/3\rfloor \sim \frac{n^2}{3} \sim \frac{(n+1)(n+2)}{3}$. Or $\sum(n+1)(n+2)x^n = \frac{2}{(1-x)^3}$, et $\sum(n+1)(n+2)$ diverge. Donc $f(x) \sim \frac{2}{3(1-x)^3}$ et la limite est **2/3**.`),
    X(12, 4, 'Triangulations d\'un octogone', 'Reconnaître les nombres de Catalan',
      r`De combien de façons peut-on découper un octogone convexe en triangles à l'aide de diagonales qui ne se coupent pas à l'intérieur ? (Les sommets sont distingués.)`, '132',
      r`Fixez un côté de l'octogone et choisissez le troisième sommet du triangle qui le contient.`,
      r`Si $t_n$ est le nombre de triangulations d'un polygone à $n + 2$ côtés, alors $t_{n+1} = \sum_{k=0}^nt_kt_{n-k}$ avec $t_0 = 1$.`,
      r`Un triangle s'appuie sur le côté fixé ; son troisième sommet partage le polygone à $n + 3$ côtés en deux polygones à $k + 2$ et $n - k + 2$ côtés ($0 \leq k \leq n$, un polygone à deux côtés étant réduit à un segment). D'où $t_{n+1} = \sum_{k=0}^nt_kt_{n-k}$ : ce sont les nombres de Catalan. L'octogone correspond à $n = 6$ : $C_6 = \frac17\binom{12}{6} = \frac{924}{7} =$ **132**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-14-ds-01', title: 'Vrai ou faux justifié : suites et séries de fonctions', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $(f_n)$ et $(g_n)$ convergent uniformément sur $\mathbb{R}$ vers $f$ et $g$, alors $(f_ng_n)$ converge uniformément vers $fg$.
2. Si $(f_n)$ est une suite de fonctions croissantes sur $[0 ; 1]$ qui converge simplement vers une fonction continue $f$, alors la convergence est uniforme.
3. Si $\sum a_nz^n$ a pour rayon de convergence $1$, alors $\sum a_n^2z^n$ a pour rayon de convergence $1$.
4. Si $\sum a_nx^n$ a pour rayon $1$ et si sa somme est bornée sur $]-1 ; 1[$, alors $\sum a_n$ converge.
5. Si les fonctions $f_n$ sont continues sur $[0 ; 1]$ et si $\sum f_n$ converge uniformément sur $[0 ; 1[$, alors $\sum f_n(1)$ converge.`,
      solution: r`**1. Faux.** Soit $f_n(x) = g_n(x) = x + \frac1n$, qui converge uniformément vers $x$ sur $\mathbb{R}$. Alors $f_n(x)g_n(x) - x^2 = \frac{2x}{n} + \frac{1}{n^2}$ n'est pas bornée sur $\mathbb{R}$. (L'affirmation est vraie si $f$ et $g$ sont bornées.)

**2. Vrai.** Soit $\varepsilon > 0$. La fonction $f$, continue sur un segment, est uniformément continue : il existe une subdivision $0 = x_0 < x_1 < \dots < x_p = 1$ telle que $f(x_{i+1}) - f(x_i) \leq \varepsilon$ pour tout $i$ ($f$ est croissante, comme limite simple de fonctions croissantes). Comme il n'y a qu'un nombre fini de points $x_i$, il existe $N$ tel que $|f_n(x_i) - f(x_i)| \leq \varepsilon$ pour tout $n \geq N$ et tout $i$. Soit $x \in [x_i ; x_{i+1}]$ et $n \geq N$. Alors
$$f_n(x) \leq f_n(x_{i+1}) \leq f(x_{i+1}) + \varepsilon \leq f(x_i) + 2\varepsilon \leq f(x) + 2\varepsilon,$$
et de même $f_n(x) \geq f_n(x_i) \geq f(x_i) - \varepsilon \geq f(x_{i+1}) - 2\varepsilon \geq f(x) - 2\varepsilon$. Donc $\|f_n - f\|_\infty \leq 2\varepsilon$.

**3. Vrai.** Pour $\rho > 0$, la suite $(a_n^2\rho^n)$ est bornée si et seulement si $(|a_n|\sqrt\rho^{\,n})$ l'est. Si $\sqrt\rho < 1$, elle est bornée ; si $\sqrt\rho > 1$, elle ne l'est pas. Le rayon de $\sum a_n^2z^n$ est donc $1$. (En général, c'est $R^2$.)

**4. Faux.** $\sum(-1)^nx^{2n} = \frac{1}{1 + x^2}$ a pour rayon $1$ et sa somme est comprise entre $\frac12$ et $1$ sur $]-1 ; 1[$, mais son terme général en $x = 1$ ne tend pas vers $0$.

**5. Vrai.** Soit $\varepsilon > 0$. D'après le critère de Cauchy uniforme, il existe $N$ tel que, pour $q \geq p \geq N$ et tout $x \in [0 ; 1[$, $\big|\sum_{n=p}^qf_n(x)\big| \leq \varepsilon$. Les entiers $p$ et $q$ étant fixés, cette somme finie est continue sur $[0 ; 1]$ : on fait tendre $x$ vers $1$ et on obtient $\big|\sum_{n=p}^qf_n(1)\big| \leq \varepsilon$. La série $\sum f_n(1)$ vérifie le critère de Cauchy, donc elle converge.`
    },
    {
      id: 'agreg-14-ds-02', title: 'Dérangements et involutions', difficulty: 3, points: 9,
      statement: r`On note $S_n$ le groupe des permutations de $\{1, \dots, n\}$, et par convention $S_0$ a un seul élément.

**Partie A : dérangements**
Un dérangement est une permutation sans point fixe. On note $D_n$ le nombre de dérangements de $S_n$, avec $D_0 = 1$.
1. Montrer que $\displaystyle\sum_{k=0}^n\binom nkD_k = n!$ pour tout $n \in \mathbb{N}$.
2. Montrer que $D(x) = \displaystyle\sum_{n \geq 0}D_n\frac{x^n}{n!}$ a un rayon de convergence au moins égal à $1$, et que $D(x) = \dfrac{e^{-x}}{1 - x}$ sur $]-1 ; 1[$. Quel est exactement ce rayon ?
3. En déduire que $D_n = n!\displaystyle\sum_{k=0}^n\frac{(-1)^k}{k!}$, puis que, pour $n \geq 1$, $D_n$ est l'entier le plus proche de $\dfrac{n!}{e}$.
4. Soit $k \in \mathbb{N}$ fixé. On choisit une permutation de $S_n$ au hasard, avec équiprobabilité. Déterminer la limite, quand $n \to +\infty$, de la probabilité qu'elle ait exactement $k$ points fixes. Quelle loi reconnaît-on ?

**Partie B : involutions**
On note $I_n$ le nombre de $\sigma \in S_n$ telles que $\sigma^2 = \mathrm{id}$, avec $I_0 = 1$.
5. Montrer que $I_{n+1} = I_n + nI_{n-1}$ pour $n \geq 1$.
6. Déterminer la somme $I(x)$ de la série entière $\displaystyle\sum_{n \geq 0}I_n\frac{x^n}{n!}$ sur $]-1 ; 1[$.
7. En déduire une expression de $I_n$ sous forme de somme finie, et calculer $I_6$. Quel est le rayon de convergence de la série ?
8. Montrer que $I_n \geq \sqrt{n!}$ pour tout $n$.`,
      solution: r`**1.** On classe les permutations de $S_n$ selon l'ensemble $F$ de leurs points fixes. Si $F$ a $n - k$ éléments, la permutation induit un dérangement des $k$ autres éléments. Il y a $\binom{n}{n-k} = \binom nk$ choix pour $F$, puis $D_k$ dérangements. En sommant, on obtient $n!$.

**2.** Comme $0 \leq D_n \leq n!$, on a $0 \leq \frac{D_n}{n!} \leq 1$ : le rayon est au moins $1$. Pour $|x| < 1$, le produit de Cauchy de deux séries absolument convergentes donne
$$e^xD(x) = \sum_{n=0}^{+\infty}\Big(\sum_{k=0}^n\frac{D_k}{k!}\cdot\frac{1}{(n-k)!}\Big)x^n = \sum_{n=0}^{+\infty}\frac{1}{n!}\Big(\sum_{k=0}^n\binom nkD_k\Big)x^n = \sum_{n=0}^{+\infty}x^n = \frac{1}{1-x}.$$
D'où $D(x) = \frac{e^{-x}}{1-x}$. Quand $x \to 1^-$, $D(x) \to +\infty$ ; si le rayon était strictement supérieur à $1$, $D$ serait bornée au voisinage de $1$. Le rayon est donc exactement $1$.

**3.** Le produit de Cauchy de $e^{-x} = \sum\frac{(-1)^k}{k!}x^k$ et de $\frac{1}{1-x} = \sum x^n$ donne $\frac{D_n}{n!} = \sum_{k=0}^n\frac{(-1)^k}{k!}$, par unicité des coefficients. Pour $n \geq 1$, la valeur absolue du reste d'une série alternée dont le terme général décroît strictement en valeur absolue est strictement inférieure à celle du premier terme négligé :
$$\Big|\frac{n!}{e} - D_n\Big| = n!\,\Big|\sum_{k=n+1}^{+\infty}\frac{(-1)^k}{k!}\Big| < \frac{n!}{(n+1)!} = \frac{1}{n+1} \leq \frac12.$$
L'entier $D_n$ est donc le plus proche de $\frac{n!}{e}$.

**4.** Pour $n \geq k$, il y a $\binom nkD_{n-k}$ permutations ayant exactement $k$ points fixes. La probabilité vaut $\frac{1}{n!}\binom nkD_{n-k} = \frac{1}{k!}\cdot\frac{D_{n-k}}{(n-k)!}$, qui tend vers $\frac{e^{-1}}{k!}$. On reconnaît la loi de **Poisson de paramètre $1$**.

**5.** Soit $\sigma \in S_{n+1}$ telle que $\sigma^2 = \mathrm{id}$. Si $\sigma(n+1) = n+1$, $\sigma$ induit une involution (ou l'identité) de $\{1, \dots, n\}$ : $I_n$ possibilités. Sinon, $\sigma(n+1) = j \leq n$ et $\sigma(j) = n+1$ : il y a $n$ choix pour $j$, puis $I_{n-1}$ choix sur les $n - 1$ éléments restants.

**6.** Comme $0 \leq I_n \leq n!$, le rayon est au moins $1$. Sur $]-1 ; 1[$, la relation de la question 5 (qui s'écrit $I_1 = I_0$ pour $n = 0$) donne
$$I'(x) = \sum_{n=0}^{+\infty}I_{n+1}\frac{x^n}{n!} = \sum_{n=0}^{+\infty}I_n\frac{x^n}{n!} + \sum_{n=1}^{+\infty}I_{n-1}\frac{x^n}{(n-1)!} = I(x) + xI(x).$$
Avec $I(0) = 1$, l'équation $y' = (1 + x)y$ a pour unique solution $I(x) = e^{x + x^2/2}$.

**7.** On a $e^xe^{x^2/2} = \sum_i\frac{x^i}{i!}\sum_k\frac{x^{2k}}{2^kk!}$, produit de deux séries entières de rayon infini. En identifiant le coefficient de $x^n$,
$$I_n = \sum_{0 \leq 2k \leq n}\frac{n!}{2^kk!(n-2k)!}.$$
Le rayon du produit est infini, et, par unicité, c'est celui de $\sum I_n\frac{x^n}{n!}$. Pour $n = 6$ : $1 + \frac{720}{2 \cdot 24} + \frac{720}{4 \cdot 2 \cdot 2} + \frac{720}{8 \cdot 6} = 1 + 15 + 45 + 15 =$ **76**.

**8.** Par récurrence. C'est vrai pour $n = 0$ et $n = 1$. Soit $n \geq 1$ ; on suppose l'inégalité vraie aux rangs $n - 1$ et $n$. Alors
$$I_{n+1} \geq \sqrt{n!} + n\sqrt{(n-1)!} = \sqrt{n!}\,\big(1 + \sqrt n\big) \geq \sqrt{n!}\,\sqrt{n+1} = \sqrt{(n+1)!},$$
car $(1 + \sqrt n)^2 = 1 + 2\sqrt n + n \geq n + 1$.`
    },
    {
      id: 'agreg-14-ds-03', title: 'Théorème de Bernstein et permutations alternantes', difficulty: 4, points: 10,
      statement: r`**Partie A : un théorème de Bernstein**
Soit $a > 0$ et $f : [0 ; a[ \to \mathbb{R}$ une fonction de classe $\mathcal{C}^\infty$ telle que $f^{(n)}(x) \geq 0$ pour tout $n \in \mathbb{N}$ et tout $x \in [0 ; a[$. On note $R_n(x) = f(x) - \displaystyle\sum_{k=0}^n\frac{f^{(k)}(0)}{k!}x^k$.
1. Montrer que $R_n(x) = \dfrac{x^{n+1}}{n!}\displaystyle\int_0^1(1 - u)^nf^{(n+1)}(xu)\,du$.
2. Montrer que, pour $0 < x < y < a$, $0 \leq R_n(x) \leq \Big(\dfrac xy\Big)^{n+1}f(y)$.
3. En déduire que $f(x) = \displaystyle\sum_{n=0}^{+\infty}\frac{f^{(n)}(0)}{n!}x^n$ pour tout $x \in [0 ; a[$.

**Partie B : permutations alternantes**
Pour $n \geq 2$, on dit qu'une suite de $n$ nombres distincts $(w_1, \dots, w_n)$ est **alternante** si $w_1 < w_2 > w_3 < \cdots$ ou si $w_1 > w_2 < w_3 > \cdots$ On note $E_n$ le nombre de permutations $(\sigma(1), \dots, \sigma(n))$ de $\{1, \dots, n\}$ du premier type, et $E_0 = E_1 = 1$.
4. Montrer qu'il y a autant de permutations de chaque type, puis que, pour $n \geq 1$, $2E_{n+1} = \displaystyle\sum_{k=0}^n\binom nkE_kE_{n-k}$. On pourra raisonner sur la position du plus grand élément.
5. Calculer $E_2, \dots, E_6$.
6. Soit $S(x) = \displaystyle\sum_{n \geq 0}E_n\frac{x^n}{n!}$. Montrer que son rayon $R$ est au moins $1$ et que $2S' = 1 + S^2$ sur $]-1 ; 1[$.
7. En déduire que $S(x) = \tan\Big(\dfrac x2 + \dfrac\pi4\Big) = \dfrac{1}{\cos x} + \tan x$ sur $]-1 ; 1[$.

**Partie C : rayon de convergence**
8. À l'aide de la partie A, montrer que $R \geq \dfrac\pi2$, puis que $R = \dfrac\pi2$.
9. En déduire que, pour $0 < \rho < \dfrac\pi2$, $E_n = O\Big(\dfrac{n!}{\rho^n}\Big)$, et que c'est faux pour $\rho > \dfrac\pi2$. Exprimer $\tan x$ comme somme d'une série entière dont les coefficients sont donnés par les nombres $E_n$.`,
      solution: r`**1.** La formule de Taylor avec reste intégral donne $R_n(x) = \int_0^x\frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt$. On pose $t = xu$.

**2.** L'intégrande est positif, donc $R_n(x) \geq 0$. La fonction $f^{(n+1)}$ est croissante, car $f^{(n+2)} \geq 0$. Pour $u \in [0 ; 1]$, $f^{(n+1)}(xu) \leq f^{(n+1)}(yu)$, donc
$$\frac{R_n(x)}{x^{n+1}} \leq \frac{1}{n!}\int_0^1(1-u)^nf^{(n+1)}(yu)\,du = \frac{R_n(y)}{y^{n+1}}.$$
Enfin $R_n(y) = f(y) - \sum_{k=0}^n\frac{f^{(k)}(0)}{k!}y^k \leq f(y)$, puisque les termes soustraits sont positifs.

**3.** Pour $x = 0$, c'est clair. Pour $0 < x < a$, on choisit $y$ tel que $x < y < a$. Comme $\frac xy < 1$, $\big(\frac xy\big)^{n+1}f(y) \to 0$, donc $R_n(x) \to 0$.

**4.** L'application $(w_1, \dots, w_n) \mapsto (n + 1 - w_1, \dots, n + 1 - w_n)$ échange les deux types : ils sont en même nombre. Pour $n \geq 1$, il y a donc $2E_{n+1}$ permutations alternantes de $\{1, \dots, n+1\}$.
Plaçons le plus grand élément $n + 1$ en position $k + 1$, avec $0 \leq k \leq n$. Il est suivi de $n - k$ éléments et précédé de $k$ éléments ; on choisit l'ensemble de ces derniers de $\binom nk$ façons. La suite complète est alternante si et seulement si les deux conditions suivantes sont réalisées :
• la suite de droite, lue de gauche à droite, est alternante et commence par une montée (si $n - k \geq 2$), puisque l'on vient de descendre depuis $n + 1$ ;
• la suite de gauche, lue de droite à gauche, est alternante et commence par une montée (si $k \geq 2$), pour la même raison.
Seul l'ordre relatif des éléments compte : il y a $E_{n-k}$ suites possibles à droite et $E_k$ à gauche, y compris pour les longueurs $0$ et $1$. En sommant sur $k$, on obtient la relation.

**5.** $2E_2 = 2E_0E_1 = 2$, donc $E_2 = 1$. $2E_3 = 2E_0E_2 + 2E_1^2 = 4$, donc $E_3 = 2$. $2E_4 = 2E_0E_3 + 6E_1E_2 = 10$, donc $E_4 = 5$. $2E_5 = 2E_0E_4 + 8E_1E_3 + 6E_2^2 = 32$, donc $E_5 = 16$. $2E_6 = 2(E_0E_5 + 5E_1E_4 + 10E_2E_3) = 2(16 + 25 + 20)$, donc $E_6 = 61$.

**6.** On a $0 \leq E_n \leq n!$, donc $R \geq 1$. Sur $]-1 ; 1[$, $S(x)^2 = \sum_{n \geq 0}\Big(\sum_{k=0}^n\binom nkE_kE_{n-k}\Big)\frac{x^n}{n!}$ (produit de Cauchy). Le terme constant vaut $1$ et, pour $n \geq 1$, le coefficient de $\frac{x^n}{n!}$ est $2E_{n+1}$. Par ailleurs $2S'(x) = \sum_{n \geq 0}2E_{n+1}\frac{x^n}{n!}$ a pour terme constant $2E_1 = 2$. Donc $2S' = 2 + (S^2 - 1) = 1 + S^2$.

**7.** La fonction $\arctan \circ S$ a pour dérivée $\frac{S'}{1 + S^2} = \frac12$, et $S(0) = 1$. Donc $\arctan S(x) = \frac x2 + \frac\pi4$ et $S(x) = \tan\big(\frac x2 + \frac\pi4\big)$ sur $]-1 ; 1[$. Avec $\theta = \frac x2 + \frac\pi4$, $\sin 2\theta = \cos x$ et $\cos 2\theta = -\sin x$, donc $\tan\theta = \frac{1 - \cos 2\theta}{\sin 2\theta} = \frac{1 + \sin x}{\cos x}$.

**8.** Posons $f(x) = \tan\big(\frac x2 + \frac\pi4\big)$ sur $[0 ; \frac\pi2[$ : elle est de classe $\mathcal{C}^\infty$ et vérifie $2f' = 1 + f^2$. Montrons par récurrence que $f^{(n)} \geq 0$ pour tout $n$. On a $f \geq 1$ et $f' = \frac{1 + f^2}{2} \geq 0$. Si $f, \dots, f^{(n)}$ sont positives, avec $n \geq 1$, la formule de Leibniz donne $2f^{(n+1)} = (f^2)^{(n)} = \sum_{k=0}^n\binom nkf^{(k)}f^{(n-k)} \geq 0$.
D'après la partie A, la série de Taylor de $f$ en $0$ converge vers $f$ sur $[0 ; \frac\pi2[$. Or $f$ et $S$ coïncident sur $[0 ; 1[$, donc elles ont les mêmes dérivées à droite en $0$ : cette série de Taylor est $\sum E_n\frac{x^n}{n!}$. Elle converge sur $[0 ; \frac\pi2[$, donc $R \geq \frac\pi2$, et $S = f$ sur $[0 ; \frac\pi2[$. Si $R$ était strictement supérieur à $\frac\pi2$, $S$ serait bornée au voisinage de $\frac\pi2$, alors que $f(x) \to +\infty$ quand $x \to \frac\pi2^-$. Donc $R = \frac\pi2$.

**9.** Par définition du rayon, la suite $\Big(\frac{E_n}{n!}\rho^n\Big)$ est bornée si $\rho < \frac\pi2$ et ne l'est pas si $\rho > \frac\pi2$. C'est exactement l'énoncé.
Sur $]-\frac\pi2 ; \frac\pi2[$, les fonctions $S$ et $x \mapsto \frac{1}{\cos x} + \tan x$ sont égales : elles sont solutions du même problème de Cauchy $2y' = 1 + y^2$, $y(0) = 1$ (pour $S$, le calcul de la question 6 vaut sur tout l'intervalle $]-R ; R[$). La fonction $\tan$ est la partie impaire de cette somme : pour $|x| < \frac\pi2$,
$$\tan x = \sum_{p=0}^{+\infty}E_{2p+1}\frac{x^{2p+1}}{(2p+1)!} = x + \frac{2x^3}{3!} + \frac{16x^5}{5!} + \cdots \qquad \blacksquare$$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
