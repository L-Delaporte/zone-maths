/**
 * Cours L3-PRF : démonstrations fondamentales de L3. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-PRF'] = {
    title: r`L3-PRF : Démonstrations fondamentales de L3 (Lebesgue, Baire & Sylow)`,
    level: 'L3',
    intro: r`Ce chapitre rassemble les grandes démonstrations de L3. Chacune tient en une page, mais elle repose sur **une idée** qu'il faut avoir comprise avant de lire les détails.

**Comment travailler :** pour chaque théorème, lis l'idée et l'énoncé, puis essaie d'écrire la preuve toi-même. Ouvre ensuite la démonstration et compare. Demande-toi à chaque étape quelle hypothèse vient de servir. Les contre-exemples montrent ce qui se passe quand elle manque.`,
    prerequis: [
      { id: 'L3-MES', pour: 'intégrale de Lebesgue, lemme de Fatou' },
      { id: 'L3-BAN', pour: 'espaces complets, point fixe de Picard, applications linéaires continues' },
      { id: 'L2-CAL', pour: 'différentielle, inégalité des accroissements finis' },
      { id: 'L3-GRP2', pour: 'actions de groupes, relation orbite-stabilisateur' }
    ],
    objectives: [
      r`Démontrer le théorème de convergence dominée à partir du lemme de Fatou.`,
      r`Démontrer le théorème de Baire avec des boules emboîtées.`,
      r`Déduire le théorème de Banach-Steinhaus du théorème de Baire.`,
      r`Démontrer le théorème d'inversion locale par le théorème du point fixe, y compris la régularité de la réciproque.`,
      r`Démontrer les trois théorèmes de Sylow à l'aide d'actions de groupes.`,
      r`Dire, pour chaque théorème, où sert chaque hypothèse, et donner un contre-exemple quand elle manque.`
    ],
    keyPoints: [
      {
        title: r`1. Le théorème de convergence dominée de Lebesgue`,
        content: r`Si $f_n \to f$, a-t-on $\int f_n \to \int f$ ? Pas toujours.

:::contre-exemple Une bosse de plus en plus haute
Sur $[0 ; 1]$, soit $f_n$ la fonction qui vaut $n$ sur $\left]0 ; \frac{1}{n}\right]$ et $0$ ailleurs. Pour chaque $x$ fixé, $f_n(x) \to 0$. Pourtant, $\int f_n = 1$ pour tout $n$.
:::

<svg class="geo-svg-figure" viewBox="0 0 330 232" width="330" height="232" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Graphes de f2, f4 et f8 : la fonction fn vaut n entre 0 et 1/n, et 0 ensuite. Les rectangles sont de plus en plus hauts et étroits, et leur aire vaut toujours 1." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><defs><marker id="prf-ax" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="40" y1="205" x2="318" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#prf-ax)"/><line x1="40" y1="205" x2="40" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#prf-ax)"/><polyline points="40,159 165,159 165,205" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><text x="173" y="164" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-weight="700">f₂</text><text x="33" y="164" fill="var(--fig-bleu, #2563eb)" text-anchor="end">2</text><polyline points="40,113 102.5,113 102.5,205" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><text x="110.5" y="118" fill="var(--fig-vert, #047857)" text-anchor="start" font-weight="700">f₄</text><text x="33" y="118" fill="var(--fig-vert, #047857)" text-anchor="end">4</text><polyline points="40,21 71.3,21 71.3,205" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="79.3" y="26" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-weight="700">f₈</text><text x="33" y="26" fill="var(--fig-rouge, #dc2626)" text-anchor="end">8</text><text x="71.3" y="223" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">1/8</text><text x="102.5" y="223" fill="var(--fig-vert, #047857)" text-anchor="middle">1/4</text><text x="165" y="223" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">1/2</text><text x="290" y="223" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="290" y1="201" x2="290" y2="209" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="205" y="60" fill="var(--text-main, #0f172a)" text-anchor="start">Chaque rectangle</text><text x="205" y="79" fill="var(--text-main, #0f172a)" text-anchor="start">a pour aire 1.</text></g></svg>

Le théorème interdit ce phénomène en demandant que toutes les fonctions restent sous une même fonction intégrable.

:::theoreme Convergence dominée
Soit $(X, \mathcal{A}, \mu)$ un espace mesuré et $(f_n)$ une suite de fonctions mesurables à valeurs réelles. On suppose que :
1. $f_n \to f$ presque partout, avec $f$ mesurable ;
2. il existe $g \in L^1(\mu)$ telle que, pour **tout** $n$, $|f_n| \le g$ presque partout.

Alors $f \in L^1(\mu)$ et $\displaystyle\int |f_n - f|\,d\mu \to 0$. En particulier, $\displaystyle\int f_n\,d\mu \to \int f\,d\mu$.
:::

:::idee L'idée de la preuve
Le lemme de Fatou est une inégalité pour des fonctions **positives** : $\int \liminf h_n \le \liminf \int h_n$. On fabrique une fonction positive avec la domination : $h_n = 2g - |f_n - f|$.
:::

:::demonstration
1. **La limite est intégrable.** Une réunion dénombrable d'ensembles négligeables est négligeable. En dehors, $|f_n| \le g$ pour tout $n$. À la limite, $|f| \le g$ presque partout, donc $f \in L^1(\mu)$.
2. **Fabriquer des fonctions positives.** $|f_n - f| \le |f_n| + |f| \le 2g$. Donc $h_n = 2g - |f_n - f| \ge 0$. De plus, $h_n \to 2g$ presque partout.
3. **Appliquer Fatou.**
$$\begin{aligned}&\int 2g\,d\mu \le \liminf \int h_n\,d\mu \\ &= \int 2g\,d\mu - \limsup \int |f_n - f|\,d\mu.\end{aligned}$$
4. **Simplifier.** $\int 2g\,d\mu$ est un nombre **fini** : on peut le soustraire. Il reste $\limsup \int |f_n - f|\,d\mu \le 0$. Donc $\int |f_n - f|\,d\mu \to 0$.
5. **Conclure.** $\left|\int f_n\,d\mu - \int f\,d\mu\right| \le \int |f_n - f|\,d\mu \to 0$.
:::

:::question Pourquoi le théorème ne s'applique-t-il pas à la bosse ?
Une domination $g$ devrait être supérieure à toutes les $f_n$, donc à $\sup_n f_n(x) = \left\lfloor \frac{1}{x} \right\rfloor \ge \frac{1}{x} - 1$ sur $]0 ; 1]$. Cette fonction n'est pas intégrable sur $]0 ; 1]$ : aucune $g$ intégrable ne convient.
:::`
      },
      {
        title: r`2. Le théorème de Baire`,
        content: r`:::theoreme Théorème de Baire
Dans un espace métrique **complet** $E$, toute intersection dénombrable d'ouverts denses est dense.
:::

:::corollaire Forme avec des fermés
Si un espace métrique complet non vide est la réunion d'une suite de fermés $F_n$, alors l'un des $F_n$ contient une boule ouverte.
:::

:::idee L'idée de la preuve
On part d'une boule quelconque. On y choisit une boule plus petite contenue dans $U_0$, puis dans celle-ci une boule contenue dans $U_1$, et ainsi de suite. Les centres forment une suite de Cauchy. Sa limite est dans toutes les boules, donc dans tous les $U_n$.
:::

<svg class="geo-svg-figure" viewBox="0 0 345 210" width="345" height="210" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Des boules emboîtées de plus en plus petites : une boule de départ, puis une boule contenue dans l’ouvert U0, puis une boule contenue dans l’ouvert U1. Leurs centres convergent vers un point commun à toutes les boules." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><circle cx="110" cy="105" r="90" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><circle cx="136" cy="85" r="50" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><circle cx="152" cy="97" r="24" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><circle cx="157" cy="101" r="3.5" fill="var(--text-main, #0f172a)"/><text x="222" y="55" fill="var(--fig-bleu, #2563eb)" text-anchor="start">boule de départ</text><text x="222" y="85" fill="var(--fig-vert, #047857)" text-anchor="start">boule 0, dans U₀</text><text x="222" y="115" fill="var(--fig-rouge, #dc2626)" text-anchor="start">boule 1, dans U₁</text><text x="222" y="145" fill="var(--text-main, #0f172a)" text-anchor="start">point limite</text></g></svg>

:::demonstration
Soient $(U_n)$ une suite d'ouverts denses et $B$ une boule ouverte quelconque. Il faut trouver un point de $B$ qui est dans tous les $U_n$.
1. **Première boule.** $U_0$ est dense, donc $U_0 \cap B$ est un ouvert non vide. Il contient une boule fermée $B_f(x_0, r_0)$ avec $0 < r_0 \le 1$.
2. **Boule suivante.** Si $B_f(x_n, r_n)$ est construite, $U_{n+1} \cap B(x_n, r_n)$ est un ouvert non vide, car $U_{n+1}$ est dense. Il contient une boule fermée $B_f(x_{n+1}, r_{n+1})$ avec $0 < r_{n+1} \le 2^{-(n+1)}$.
3. **Suite de Cauchy.** Si $p, q \ge n$, alors $x_p$ et $x_q$ sont dans $B_f(x_n, r_n)$. Donc $d(x_p, x_q) \le 2r_n \le 2 \times 2^{-n}$.
4. **Limite.** $E$ est complet, donc $x_n \to x$.
5. **La limite est partout.** Pour $n$ fixé, les $x_p$ avec $p \ge n$ sont dans la boule **fermée** $B_f(x_n, r_n)$, donc $x$ aussi. Ainsi $x \in U_n$ pour tout $n$, et $x \in B$.
:::

:::demonstration Le corollaire
1. Supposons qu'aucun $F_n$ ne contienne de boule ouverte. Alors toute boule rencontre $U_n = E \setminus F_n$ : les $U_n$ sont des ouverts denses.
2. D'après le théorème, leur intersection est dense dans $E$ non vide, donc non vide.
3. Un point de cette intersection n'est dans aucun $F_n$ : cela contredit $E = \bigcup F_n$.
:::

:::contre-exemple Sans la complétude
$\mathbb{Q}$ n'est pas complet. Il est dénombrable : $\mathbb{Q} = \{q_0, q_1, \dots\}$. Les ouverts $U_n = \mathbb{Q} \setminus \{q_n\}$ sont denses dans $\mathbb{Q}$, mais leur intersection est vide.
:::

:::question Dans la preuve, pourquoi choisir des boules fermées ?
Pour que la limite y reste. Une limite de points d'une boule ouverte peut être sur son bord, donc sortir de la boule et de l'ouvert $U_n$. Une boule fermée contient ses limites.
:::`
      },
      {
        title: r`3. Le théorème de Banach-Steinhaus`,
        content: r`:::theoreme Banach-Steinhaus
Soit $E$ un espace de **Banach**, $F$ un espace normé et $(T_i)_{i \in I}$ une famille d'applications linéaires continues de $E$ dans $F$. Si
$$\begin{aligned}&\sup_{i \in I} \|T_i(x)\| < +\infty \\ &\text{pour chaque } x \in E,\end{aligned}$$
alors $\sup_{i \in I} \|T_i\| < +\infty$.
:::

:::idee L'idée de la preuve
On range les points $x$ selon la borne qu'ils vérifient. Baire donne une boule entière où la **même** borne convient. Par linéarité, une borne sur une petite boule donne une borne partout.
:::

:::demonstration
1. **Des fermés qui recouvrent $E$.** Pour $n \ge 1$, soit $F_n = \{x \in E \mid \|T_i(x)\| \le n \text{ pour tout } i\}$. C'est une intersection d'ensembles fermés, car chaque $x \mapsto \|T_i(x)\|$ est continue. Donc $F_n$ est fermé.
2. **Baire.** Par hypothèse, tout $x$ est dans l'un des $F_n$ : $E = \bigcup F_n$. Comme $E$ est complet, l'un d'eux, $F_{n_0}$, contient une boule ouverte. Il contient donc aussi une boule fermée $B_f(x_0, \rho)$, avec $\rho > 0$.
3. **Ramener la boule en $0$.** Soit $\|u\| \le 1$. Les points $x_0 + \rho u$ et $x_0$ sont dans $F_{n_0}$. Pour tout $i$ :
$$\begin{aligned}\rho\,\|T_i(u)\| &= \|T_i(x_0 + \rho u) - T_i(x_0)\| \\ &\le n_0 + n_0 = 2n_0.\end{aligned}$$
4. **Conclure.** $\|T_i\| \le \dfrac{2n_0}{\rho}$, et cette borne ne dépend pas de $i$.
:::

:::corollaire Limite simple
Soit $(T_k)$ une suite d'applications linéaires continues sur un espace de Banach $E$. Si $T_k(x) \to T(x)$ pour tout $x$, alors $T$ est linéaire et **continue**, avec $\|T\| \le \sup_k \|T_k\|$.
:::

:::demonstration
1. $T$ est linéaire par passage à la limite.
2. Pour $x$ fixé, la suite $(T_k(x))$ converge, donc elle est bornée. Le théorème donne $M = \sup_k \|T_k\| < +\infty$.
3. $\|T_k(x)\| \le M\|x\|$ pour tout $k$. À la limite, $\|T(x)\| \le M\|x\|$.
:::

:::contre-exemple Sans la complétude
On munit $\mathbb{R}[X]$ de $\left\|\sum a_kX^k\right\| = \max |a_k|$. Cet espace n'est pas complet. Soit $T_n(P) = n\,a_n$.
• Pour $P$ fixé, $T_n(P) = 0$ dès que $n > \deg P$ : la famille est bornée en chaque point.
• Mais $\|T_n\| = n$ : elle n'est pas bornée en norme.
:::

:::question Pour des fonctions non linéaires, le résultat est-il encore vrai ?
Pas sous cette forme : l'étape 3 utilise la linéarité. Baire donne seulement une boule où une même borne convient. On ne peut plus la ramener en $0$ ni l'agrandir.
:::`
      },
      {
        title: r`4. Le théorème d'inversion locale`,
        content: r`:::theoreme Inversion locale
Soit $U$ un ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^1$ et $a \in U$ tel que $df(a)$ soit **inversible**. Il existe un ouvert $V$ contenant $a$ et un ouvert $W$ contenant $f(a)$ tels que $f$ soit une bijection de $V$ sur $W$, de réciproque de classe $\mathcal{C}^1$.
:::

:::idee L'idée de la preuve
Résoudre $f(x) = y$, c'est trouver un point fixe de $\varphi_y(x) = x - f(x) + y$. Si $df(a)$ est l'identité, alors $x - f(x)$ varie très peu près de $a$ : $\varphi_y$ est contractante, et le théorème de Picard s'applique.
:::

La preuve se fait en trois temps. On commence par la bijection.

:::demonstration Première partie : la bijection
1. **Se ramener à un cas simple.** On remplace $f$ par $x \mapsto df(a)^{-1}\big(f(a + x) - f(a)\big)$. On peut donc supposer $a = 0$, $f(0) = 0$ et $df(0) = \text{Id}$.
2. **Choisir un rayon.** Pour $y$ fixé, $\varphi_y(x) = x - f(x) + y$ a pour différentielle $\text{Id} - df(x)$, nulle en $0$. Comme $df$ est continue, il existe $\rho > 0$ tel que $B_f(0, \rho) \subset U$ et $\|\text{Id} - df(x)\| \le \frac{1}{2}$ sur cette boule.
3. **Contraction.** La boule est convexe. L'inégalité des accroissements finis donne $\|\varphi_y(x) - \varphi_y(x')\| \le \frac{1}{2}\|x - x'\|$.
4. **La boule est stable.** Si $\|y\| < \frac{\rho}{2}$, alors $\|\varphi_y(x)\| \le \|\varphi_y(x) - \varphi_y(0)\| + \|y\| < \frac{\rho}{2} + \frac{\rho}{2} = \rho$.
5. **Point fixe.** $B_f(0, \rho)$ est complète. Pour chaque $y \in W = B\left(0, \frac{\rho}{2}\right)$, il existe donc un unique $g(y) \in B_f(0, \rho)$ tel que $f(g(y)) = y$. De plus, $\|g(y)\| < \rho$.
6. **Les ouverts.** Soit $V = B(0, \rho) \cap f^{-1}(W)$. C'est un ouvert qui contient $0$, et $f$ est une bijection de $V$ sur $W$, de réciproque $g$.
:::

:::demonstration Deuxième partie : la réciproque est continue
1. On écrit $x - x' = \big(\varphi_0(x) - \varphi_0(x')\big) + \big(f(x) - f(x')\big)$.
2. Donc $\|x - x'\| \le \frac{1}{2}\|x - x'\| + \|f(x) - f(x')\|$, soit $\|x - x'\| \le 2\|f(x) - f(x')\|$.
3. Avec $x = g(y)$ et $x' = g(y')$ : $\|g(y) - g(y')\| \le 2\|y - y'\|$. La réciproque est lipschitzienne.
:::

:::demonstration Troisième partie : la réciproque est de classe $\mathcal{C}^1$
1. **$df(x)$ est inversible sur $V$.** $\|\text{Id} - df(x)\| \le \frac{1}{2} < 1$, donc la série $\sum (\text{Id} - df(x))^k$ converge vers l'inverse de $df(x)$.
2. **Développer.** Soit $x = g(y)$ et $k = g(y + h) - g(y)$. Comme $f(x + k) = y + h$, on a $h = df(x)k + o(\|k\|)$.
3. **Remplacer $o(\|k\|)$ par $o(\|h\|)$.** On vient de voir que $\|k\| \le 2\|h\|$. Donc $k = df(x)^{-1}h + o(\|h\|)$.
4. **Lire la différentielle.** $g$ est différentiable en $y$ et $dg(y) = df(g(y))^{-1}$.
5. **Continuité de $dg$.** Elle est composée de $g$, de $df$ et de l'inversion des matrices, qui est continue (formule de la comatrice). Donc $g$ est de classe $\mathcal{C}^1$.
:::

:::contre-exemple Le résultat est seulement local
Soit $f(x, y) = (e^x\cos y ; e^x\sin y)$. Son jacobien est $e^{2x}$, jamais nul : le théorème s'applique en tout point. Pourtant, $f$ n'est pas injective, car $f(x, y + 2\pi) = f(x, y)$.
:::

:::contre-exemple Il faut la classe $\mathcal{C}^1$
Soit $f(x) = \frac{x}{2} + x^2\sin\left(\frac{1}{x}\right)$ et $f(0) = 0$. On a $f'(0) = \frac{1}{2} \neq 0$. Mais, pour $x \neq 0$, $f'(x) = \frac{1}{2} + 2x\sin\left(\frac{1}{x}\right) - \cos\left(\frac{1}{x}\right)$ change de signe aussi près de $0$ que l'on veut. $f$ n'est injective sur aucun intervalle ouvert contenant $0$. L'hypothèse qui manque est la continuité de $f'$ en $0$.
:::

:::question Où la complétude sert-elle dans cette démonstration ?
À l'étape du point fixe : la boule fermée $B_f(0, \rho)$ est une partie fermée de $\mathbb{R}^n$, donc elle est complète. C'est pourquoi le théorème reste vrai dans les espaces de Banach.
:::`
      },
      {
        title: r`5. Premier théorème de Sylow : existence`,
        content: r`:::theoreme Existence
Soit $G$ un groupe fini d'ordre $p^\alpha m$, avec $p$ premier, $\alpha \ge 1$ et $p \nmid m$. Alors $G$ possède un sous-groupe d'ordre $p^\alpha$, appelé **$p$-Sylow**.
:::

:::idee L'idée de la preuve
On ne sait pas trouver directement un sous-groupe à $p^\alpha$ éléments. On regarde donc **toutes** les parties à $p^\alpha$ éléments, et on fait agir $G$ dessus. Le sous-groupe cherché sera un stabilisateur.
:::

Il faut d'abord savoir compter ces parties modulo $p$.

:::lemme Lemme arithmétique
$p$ ne divise pas $N = \dbinom{p^\alpha m}{p^\alpha}$.
:::

:::demonstration
On note $v_p(k)$ l'exposant de $p$ dans la décomposition de $k$ en facteurs premiers.
1. On écrit le coefficient binomial comme un produit :
$$N = \prod_{j=0}^{p^\alpha - 1} \frac{p^\alpha m - j}{p^\alpha - j}.$$
2. Le facteur $j = 0$ est égal à $m$, qui n'est pas divisible par $p$.
3. Pour $1 \le j < p^\alpha$, on a $v_p(j) < \alpha$. Donc $v_p(p^\alpha m - j) = v_p(j)$ et $v_p(p^\alpha - j) = v_p(j)$.
4. Dans chacun de ces quotients, les puissances de $p$ se compensent. Donc $v_p(N) = v_p(m) = 0$.
:::

:::demonstration Le théorème
1. **L'action.** Soit $\mathcal{X}$ l'ensemble des parties de $G$ à $p^\alpha$ éléments. Il a $N$ éléments. $G$ agit sur $\mathcal{X}$ par $g \cdot A = gA = \{ga \mid a \in A\}$.
2. **Une bonne orbite.** Les orbites forment une partition de $\mathcal{X}$, et $p \nmid N$. L'une des orbites, celle d'une partie $A$, a donc un cardinal non divisible par $p$.
3. **Le stabilisateur est assez gros.** Soit $H = \{g \in G \mid gA = A\}$. On a $|G| = |\mathcal{O}_A| \times |H|$. Comme $p^\alpha$ divise ce produit et est premier avec $|\mathcal{O}_A|$, il divise $|H|$.
4. **Le stabilisateur n'est pas trop gros.** Soit $a \in A$. Pour $h \in H$, $ha \in hA = A$. L'application $h \mapsto ha$, de $H$ dans $A$, est injective. Donc $|H| \le |A| = p^\alpha$.
5. **Conclusion.** $|H| = p^\alpha$ : $H$ est un $p$-Sylow.
:::

:::exemple Vérifier le lemme
Pour $|G| = 12 = 2^2 \times 3$ et $p = 2$ : $N = \dbinom{12}{4} = 495$, qui est impair. Pour $p = 3$ : $N = \dbinom{12}{3} = 220$, qui n'est pas divisible par $3$.
:::

:::question Pourquoi la preuve ne marche-t-elle pas pour un diviseur quelconque de $|G|$ ?
Le lemme arithmétique n'est plus vrai. Pour $|G| = 12$ et $d = 6$, $\binom{12}{6} = 924$ est divisible par $2$ et par $3$ : on ne trouve pas forcément une orbite de cardinal premier avec $6$. Et de fait, $\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.
:::`
      },
      {
        title: r`6. Deuxième et troisième théorèmes de Sylow`,
        content: r`On garde les notations : $|G| = p^\alpha m$ avec $p \nmid m$. On utilise le résultat sur les points fixes d'un $p$-groupe (chapitre L3-GRP2) : si un $p$-groupe agit sur un ensemble fini $X$, alors $|X|$ est congru, modulo $p$, au nombre de points fixes.

:::theoreme Conjugaison
Soit $P$ un $p$-Sylow de $G$ et $Q$ un sous-groupe d'ordre une puissance de $p$. Il existe $g \in G$ tel que $Q \subset gPg^{-1}$. En particulier, deux $p$-Sylow sont toujours conjugués.
:::

:::idee
On fait agir $Q$ sur les classes $gP$. Un point fixe donne exactement l'inclusion cherchée.
:::

:::demonstration
1. $Q$ agit sur $G/P$ par $q \cdot gP = qgP$. Cet ensemble a $m$ éléments.
2. $Q$ est un $p$-groupe, donc le nombre de points fixes est congru à $m$ modulo $p$. Comme $p \nmid m$, il n'est pas nul.
3. Soit $gP$ un point fixe. Pour tout $q \in Q$, $qgP = gP$, donc $g^{-1}qg \in P$. Ainsi $Q \subset gPg^{-1}$.
4. Si $Q$ est aussi un $p$-Sylow, les deux ensembles ont $p^\alpha$ éléments : $Q = gPg^{-1}$.
:::

:::theoreme Nombre de Sylow
Le nombre $n_p$ de $p$-Sylow vérifie $n_p \mid m$ et $n_p \equiv 1 \pmod p$.
:::

:::demonstration
Soit $\mathcal{S}$ l'ensemble des $p$-Sylow et $P \in \mathcal{S}$.
1. **$n_p$ divise $m$.** $G$ agit sur $\mathcal{S}$ par conjugaison, et il n'y a qu'une orbite. Donc $n_p = [G : N]$, où $N = \{g \mid gPg^{-1} = P\}$.
2. Comme $P \subset N \subset G$, on a $m = [G : P] = [G : N] \times [N : P]$. Donc $n_p \mid m$.
3. **$n_p \equiv 1$.** On fait maintenant agir $P$ sur $\mathcal{S}$ par conjugaison. $P$ est un $p$-groupe, donc $n_p$ est congru au nombre de points fixes. Montrons que $P$ est le seul.
4. Soit $Q$ un point fixe : $gQg^{-1} = Q$ pour tout $g \in P$. Donc $P$ est contenu dans $N' = \{g \mid gQg^{-1} = Q\}$.
5. $P$ et $Q$ sont deux $p$-Sylow de $N'$ : ils sont conjugués dans $N'$. Mais les éléments de $N'$ laissent $Q$ fixe. Donc $P = Q$.
:::

:::exemple Groupes d'ordre 15
$n_3$ divise $5$ et $n_3 \equiv 1 \pmod 3$ : $n_3 = 1$. De même, $n_5$ divise $3$ et $n_5 \equiv 1 \pmod 5$ : $n_5 = 1$. Les deux Sylow sont distingués et n'ont que $e$ en commun. Donc $G \simeq \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$, qui est cyclique.
:::

:::question Pourquoi un $p$-Sylow unique est-il distingué ?
Pour tout $g$, $gPg^{-1}$ est encore un sous-groupe d'ordre $p^\alpha$. S'il n'y en a qu'un, $gPg^{-1} = P$ pour tout $g$. Réciproquement, si $P$ est distingué, tous les $p$-Sylow, qui sont ses conjugués, sont égaux à $P$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Appliquer le théorème de convergence dominée',
        example: r`Calculer $\displaystyle\lim_{n \to +\infty} \int_0^n \left(1 - \frac{x}{n}\right)^n dx$.`,
        steps: [
          r`**Écrire l'intégrale sur un domaine fixe.** Sur $[0 ; +\infty[$, on pose $f_n(x) = \left(1 - \frac{x}{n}\right)^n$ si $x \le n$, et $f_n(x) = 0$ sinon. Ces fonctions sont mesurables.`,
          r`**Limite point par point.** Pour $x$ fixé, $f_n(x) \to e^{-x}$.`,
          r`**Domination.** $\ln(1 - t) \le -t$ pour $t \in [0 ; 1[$, donc $0 \le f_n(x) \le e^{-x}$ pour **tout** $n$. La fonction $g(x) = e^{-x}$ est intégrable et ne dépend pas de $n$.`,
          r`**Conclusion.** La limite vaut $\displaystyle\int_0^{+\infty} e^{-x}\,dx = 1$.`,
          r`**Contrôle.** Le calcul direct donne $\dfrac{n}{n + 1}$, qui tend bien vers $1$.`
        ]
      },
      {
        title: 'Méthode : Utiliser le théorème de Baire',
        example: r`Montrer que $\mathbb{Q}$ n'est pas une intersection dénombrable d'ouverts de $\mathbb{R}$.`,
        steps: [
          r`**Supposer le contraire.** $\mathbb{Q} = \bigcap U_n$, avec $U_n$ ouvert. Chaque $U_n$ contient $\mathbb{Q}$, donc il est dense.`,
          r`**Fabriquer de nouveaux ouverts denses.** On numérote $\mathbb{Q} = \{q_0, q_1, \dots\}$. L'ensemble $V_n = U_n \setminus \{q_n\}$ est encore ouvert et dense dans $\mathbb{R}$.`,
          r`**Calculer l'intersection.** $\bigcap V_n = \mathbb{Q} \setminus \{q_0, q_1, \dots\} = \varnothing$.`,
          r`**Appliquer Baire.** $\mathbb{R}$ est complet, donc $\bigcap V_n$ est dense. En particulier, elle n'est pas vide.`,
          r`**Conclusion.** C'est une contradiction. En général, on écrit l'espace complet comme réunion de fermés, ou un ensemble comme intersection d'ouverts denses.`
        ]
      },
      {
        title: 'Méthode : Utiliser le théorème de Banach-Steinhaus',
        example: r`Soit $(a_n)$ une suite réelle telle que $\sum a_nx_n$ converge pour **toute** suite $x \in \ell^2$. Montrer que $\sum a_n^2$ converge.`,
        steps: [
          r`**Choisir l'espace complet et la famille.** $\ell^2$ est un espace de Banach. On pose $T_N(x) = \displaystyle\sum_{n=0}^N a_nx_n$.`,
          r`**Calculer les normes.** Par Cauchy-Schwarz, $T_N$ est continue et $\|T_N\| \le \sqrt{\sum_{n \le N} a_n^2}$. Il y a égalité, avec $x = (a_0, \dots, a_N, 0, 0, \dots)$ si cette suite n'est pas nulle.`,
          r`**Borne en chaque point.** Pour $x$ fixé, la suite $(T_N(x))$ converge, donc elle est bornée.`,
          r`**Appliquer le théorème.** $\sup_N \|T_N\| < +\infty$.`,
          r`**Conclusion.** Les sommes partielles de $\sum a_n^2$ sont bornées. Comme les termes sont positifs, la série converge.`
        ]
      },
      {
        title: 'Méthode : Utiliser le théorème d\'inversion locale',
        example: r`Montrer que, pour $(u ; v)$ assez proche de $(0 ; 0)$, le système $x + y^2 = u$, $y + x^2 = v$ a une unique solution $(x ; y)$ proche de $(0 ; 0)$.`,
        steps: [
          r`**Traduire.** Soit $f(x, y) = (x + y^2 ; y + x^2)$. On cherche à résoudre $f(x, y) = (u ; v)$, et $f(0, 0) = (0 ; 0)$.`,
          r`**Régularité.** $f$ est polynomiale, donc de classe $\mathcal{C}^1$.`,
          r`**Différentielle.** La matrice jacobienne est $\begin{pmatrix} 1 & 2y \\ 2x & 1 \end{pmatrix}$. En $(0 ; 0)$, c'est l'identité : elle est inversible.`,
          r`**Appliquer le théorème.** Il existe des ouverts $V$ et $W$ contenant $(0 ; 0)$ tels que $f$ soit une bijection de $V$ sur $W$.`,
          r`**Conclusion.** Pour $(u ; v) \in W$, il y a une unique solution dans $V$, et elle dépend de $(u ; v)$ de façon $\mathcal{C}^1$. Attention : il peut y avoir d'autres solutions loin de $(0 ; 0)$. Par exemple, $(-1 ; -1)$ est aussi solution pour $(u ; v) = (0 ; 0)$.`
        ]
      },
      {
        title: 'Méthode : Montrer avec Sylow qu\'un groupe n\'est pas simple',
        example: r`Montrer qu'un groupe d'ordre $30$ n'est pas simple.`,
        steps: [
          r`**Valeurs possibles.** $30 = 2 \times 3 \times 5$. $n_5$ divise $6$ et $n_5 \equiv 1 \pmod 5$ : $n_5 \in \{1, 6\}$. $n_3$ divise $10$ et $n_3 \equiv 1 \pmod 3$ : $n_3 \in \{1, 10\}$.`,
          r`**Supposer le groupe simple.** Alors $n_5 = 6$ et $n_3 = 10$.`,
          r`**Compter les éléments.** Des sous-groupes distincts d'ordre premier $p$ n'ont que $e$ en commun. Il y a donc $6 \times 4 = 24$ éléments d'ordre $5$ et $10 \times 2 = 20$ éléments d'ordre $3$.`,
          r`**Contradiction.** $24 + 20 = 44 > 30$.`,
          r`**Conclusion.** L'un des deux nombres vaut $1$ : le Sylow correspondant est distingué. Le groupe n'est pas simple.`
        ]
      }
    ],
    traps: [
      r`La fonction qui domine ne doit pas dépendre de $n$ : $|f_n| \le g_n$ ne suffit pas.`,
      r`Dans la preuve de la convergence dominée, on soustrait $\int 2g$ : c'est permis seulement parce que cette intégrale est finie.`,
      r`Baire et Banach-Steinhaus demandent un espace **complet**. Sur $\mathbb{Q}$ ou sur $\mathbb{R}[X]$, ils sont faux.`,
      r`L'inversion locale ne donne pas une bijection globale : $(x ; y) \mapsto (e^x\cos y ; e^x\sin y)$ a une différentielle partout inversible, mais n'est pas injective.`,
      r`Dans l'inversion locale, n'oublie pas de vérifier que la boule est envoyée **dans elle-même** avant d'appliquer le théorème du point fixe.`,
      r`Les théorèmes de Sylow ne sont pas une réciproque générale du théorème de Lagrange : $\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`
    ],
    recap: [
      r`Convergence dominée : on applique le lemme de Fatou à $2g - |f_n - f| \ge 0$.`,
      r`Baire : on emboîte des boules fermées dont les rayons tendent vers $0$ ; la complétude donne un point commun.`,
      r`Banach-Steinhaus : on applique Baire aux fermés $F_n = \{x \mid \|T_i(x)\| \le n \text{ pour tout } i\}$, puis la linéarité.`,
      r`Inversion locale : $f(x) = y$ équivaut à un point fixe de $x \mapsto x - f(x) + y$, qui est contractante près de $a$ une fois ramené à $df(a) = \text{Id}$.`,
      r`La différentielle de la réciproque est $dg(y) = df(g(y))^{-1}$.`,
      r`Existence d'un $p$-Sylow : $G$ agit par translation sur ses parties à $p^\alpha$ éléments, et on prend un stabilisateur.`,
      r`Conjugaison et nombre des $p$-Sylow : on fait agir un $p$-groupe et on compte les points fixes modulo $p$.`
    ],
    flashcards: [
      { q: r`À quelles fonctions applique-t-on le lemme de Fatou pour démontrer la convergence dominée ?`, a: r`À $h_n = 2g - |f_n - f| \ge 0$, qui tend vers $2g$. On obtient $\limsup \int |f_n - f| \le 0$.` },
      { q: r`Quelle construction démontre le théorème de Baire ?`, a: r`Des boules fermées emboîtées, la $n$-ième étant contenue dans $U_n$, de rayon au plus $2^{-n}$. Leurs centres forment une suite de Cauchy.` },
      { q: r`Où sert la complétude de $E$ dans la preuve de Banach-Steinhaus ?`, a: r`Pour appliquer le théorème de Baire à $E = \bigcup F_n$, avec les $F_n$ fermés : l'un des $F_n$ contient une boule.` },
      { q: r`Donner une famille de formes linéaires bornée en chaque point, mais pas en norme.`, a: r`Sur $\mathbb{R}[X]$ muni du plus grand coefficient en valeur absolue : $T_n(P) = n\,a_n$, avec $\|T_n\| = n$. Cet espace n'est pas complet.` },
      { q: r`Pourquoi $\varphi_y(x) = x - f(x) + y$ est-elle contractante près de $0$ quand $df(0) = \text{Id}$ ?`, a: r`$d\varphi_y(x) = \text{Id} - df(x)$ est nulle en $0$ et continue. Sur une petite boule, sa norme est au plus $\frac{1}{2}$, et on applique l'inégalité des accroissements finis.` },
      { q: r`Quelle est la différentielle de la réciproque locale $g$ de $f$ ?`, a: r`$dg(y) = df(g(y))^{-1}$.` },
      { q: r`Sur quel ensemble fait-on agir $G$ pour démontrer l'existence d'un $p$-Sylow ?`, a: r`Sur l'ensemble des parties de $G$ à $p^\alpha$ éléments, par translation. Le stabilisateur d'une partie dont l'orbite a un cardinal non divisible par $p$ est un $p$-Sylow.` },
      { q: r`Quelle action montre que deux $p$-Sylow $P$ et $Q$ sont conjugués ?`, a: r`L'action de $Q$ sur $G/P$ par translation. Comme $p$ ne divise pas $|G/P|$, il y a un point fixe $gP$, et $Q = gPg^{-1}$.` }
    ]
  };
})();
