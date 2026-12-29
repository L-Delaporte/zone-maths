/**
 * Agrégation, chapitre 07 : extensions de corps et corps finis (externe seulement).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-07';

  const py = (lines) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + lines.join('\n') + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  const CODE_F8 = py([
    '# Un élément de F_8 est un entier de 0 à 7 : 0b101 représente a^2 + 1, avec a^3 = a + 1',
    'def produit(x, y, P=0b1011, n=3):',
    '    res = 0',
    '    while y:',
    '        if y & 1:',
    '            res ^= x          # addition dans F_2[X]',
    '        x <<= 1               # multiplication par X',
    '        if x >> n & 1:',
    '            x ^= P            # réduction modulo P',
    '        y >>= 1',
    '    return res',
    '',
    'puissance = 1',
    'for k in range(8):',
    '    print(k, format(puissance, "03b"))',
    '    puissance = produit(puissance, 0b010)   # a est d\'ordre 7'
  ]);

  const COURSE = {
    title: 'AG-07 : Extensions de corps et corps finis',
    domain: 'Algèbre et géométrie',
    scope: 'externe',
    intro: r`Pourquoi ne peut-on pas dupliquer un cube à la règle et au compas ? Comment calcule-t-on dans un corps à $8$ éléments, alors que $\mathbb{Z}/8\mathbb{Z}$ n'est pas un corps ? Les deux réponses reposent sur une même idée : un corps plus grand est un **espace vectoriel** sur le plus petit, et sa dimension est un invariant très contraignant.

**La question du chapitre :** comment agrandir un corps pour y trouver les racines d'un polynôme, et que nous apprend la dimension obtenue ?`,
    prerequis: [
      { id: 'L3-ANN', pour: r`anneaux, idéaux, corps` },
      { id: 'agreg-05', pour: r`anneaux principaux et quotients, structure de $\mathbb{Z}/n\mathbb{Z}$` },
      { id: 'agreg-06', pour: r`polynômes irréductibles, critère d'Eisenstein, polynômes cyclotomiques` }
    ],
    objectives: [
      r`Calculer un degré d'extension avec la multiplicativité des degrés et des arguments de divisibilité.`,
      r`Déterminer le polynôme minimal d'un nombre algébrique et calculer dans un corps de rupture.`,
      r`Distinguer corps de rupture et corps de décomposition, avec des exemples sur $\mathbb{Q}$ et sur $\mathbb{F}_p$.`,
      r`Construire un corps fini donné, y calculer un produit, un inverse, un ordre.`,
      r`Reconnaître et compter les carrés d'un corps fini, et utiliser la loi de réciprocité quadratique.`
    ],
    keyPoints: [
      {
        title: r`1. Caractéristique et morphisme de Frobenius`,
        content: r`Dans ce chapitre, tous les corps sont commutatifs.

:::definition Caractéristique
Le noyau du morphisme $\mathbb{Z} \to K$, $n \mapsto n \cdot 1_K$, est un idéal premier de $\mathbb{Z}$ : c'est $\{0\}$ ou $p\mathbb{Z}$ avec $p$ premier. La **caractéristique** de $K$ est $0$ ou $p$ selon le cas.
:::

:::propriete Sous-corps premier
Le plus petit sous-corps de $K$ est isomorphe à $\mathbb{Q}$ en caractéristique $0$, et à $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$ en caractéristique $p$.
:::

Tout morphisme de corps est injectif, car son noyau est un idéal qui ne contient pas $1$.

:::attention
Un corps fini est de caractéristique $p > 0$, mais un corps de caractéristique $p$ peut être infini : $\mathbb{F}_p(T)$.
:::

:::theoreme Morphisme de Frobenius
Si $K$ est de caractéristique $p$, l'application $F : x \mapsto x^p$ est un morphisme de corps, donc injectif.
• Si $K$ est **fini**, $F$ est un automorphisme.
• L'ensemble des points fixes de $F$ est le sous-corps premier $\mathbb{F}_p$.
:::

:::demonstration
1. $F(xy) = F(x)F(y)$ et $F(1) = 1$ sont immédiats.
2. $(x + y)^p = \sum_{k=0}^p \binom pk x^ky^{p-k}$, et $p$ divise $\binom pk$ pour $0 < k < p$. Il reste $x^p + y^p$.
3. Si $K$ est fini, une injection de $K$ dans $K$ est bijective.
4. Les points fixes sont les racines de $X^p - X$ : il y en a au plus $p$. Les $p$ éléments de $\mathbb{F}_p$ conviennent, d'après le petit théorème de Fermat.
:::

:::corollaire
Pour $P \in \mathbb{F}_p[X]$, $P(X)^p = P(X^p)$.
:::

:::exemple
Dans $\mathbb{F}_2[X]$, $(X^2 + X + 1)^2 = X^4 + X^2 + 1$.
:::

:::contre-exemple Frobenius non surjectif
Sur $\mathbb{F}_p(T)$, $T$ n'est pas une puissance $p$-ième : si $T = \left(\frac AB\right)^p$, alors $TB^p = A^p$, et les degrés sont différents modulo $p$.
:::`
      },
      {
        title: r`2. Degré d'une extension`,
        content: r`:::definition
Une **extension** $L/K$ est un corps $L$ contenant $K$ comme sous-corps. $L$ est alors un $K$-espace vectoriel ; sa dimension est le **degré** $[L : K]$. L'extension est **finie** si ce degré est fini.
:::

:::theoreme Base télescopique
Soit $K \subset L \subset M$. Si $(e_i)_{i \in I}$ est une base de $L$ sur $K$ et $(f_j)_{j \in J}$ une base de $M$ sur $L$, alors $(e_if_j)_{(i,j)}$ est une base de $M$ sur $K$. Donc
$$[M : K] = [M : L]\,[L : K].$$
:::

:::demonstration
1. **Génératrice.** Tout $x \in M$ s'écrit $x = \sum_j y_jf_j$ avec $y_j \in L$, et chaque $y_j = \sum_i a_{ij}e_i$ avec $a_{ij} \in K$. Donc $x = \sum_{i,j} a_{ij}e_if_j$.
2. **Libre.** Si $\sum_{i,j} a_{ij}e_if_j = 0$, alors $\sum_j\left(\sum_i a_{ij}e_i\right)f_j = 0$. Les $f_j$ sont libres sur $L$ : $\sum_i a_{ij}e_i = 0$ pour tout $j$.
3. Les $e_i$ sont libres sur $K$ : tous les $a_{ij}$ sont nuls.
:::

:::exemple
$[\mathbb{Q}(\sqrt 2, \sqrt 3) : \mathbb{Q}] = 4$, de base $(1, \sqrt 2, \sqrt 3, \sqrt 6)$ : on compose deux extensions de degré $2$, car $\sqrt 3 \notin \mathbb{Q}(\sqrt 2)$.
:::

:::corollaire Raisonner par divisibilité
• Si $[M : K]$ est fini, le degré de tout corps intermédiaire divise $[M : K]$. Une extension de degré premier n'a pas de corps intermédiaire strict.
• Si $\alpha$ et $\beta$ sont algébriques sur $K$ de degrés $m$ et $n$, alors $[K(\alpha, \beta) : K] \leq mn$, avec **égalité si $m \wedge n = 1$** : ce degré est alors divisible par $m$ et par $n$.
• Si $P$ est irréductible sur $K$ de degré $n$ et si $[L : K]$ est fini et premier avec $n$, alors $P$ reste irréductible sur $L$.
:::

:::corollaire
Un corps fini de caractéristique $p$ est un $\mathbb{F}_p$-espace vectoriel de dimension finie $n$ : son cardinal est $p^n$.
:::`
      },
      {
        title: r`3. Éléments algébriques, polynôme minimal`,
        content: r`Soit $L/K$ une extension et $\alpha \in L$.

:::definition
• $\alpha$ est **algébrique** sur $K$ s'il est racine d'un polynôme non nul de $K[X]$. Sinon, il est **transcendant**.
• S'il est algébrique, l'idéal $\{P \in K[X] : P(\alpha) = 0\}$ a un unique générateur unitaire $\pi_\alpha$ : c'est le **polynôme minimal** de $\alpha$ sur $K$.
:::

$\pi_\alpha$ est irréductible. Réciproquement, un polynôme unitaire **irréductible** qui annule $\alpha$ est $\pi_\alpha$.

:::theoreme
Sont équivalents : $\alpha$ est algébrique sur $K$ ; $K[\alpha] = K(\alpha)$ ; $[K(\alpha) : K]$ est fini. Dans ce cas, avec $d = \deg\pi_\alpha$ :
• $[K(\alpha) : K] = d$, de base $(1, \alpha, \dots, \alpha^{d-1})$ ;
• $K(\alpha) \simeq K[X]/(\pi_\alpha)$.
:::

:::methode Calculer un inverse dans $K(\alpha)$
Si $P(\alpha) \neq 0$, alors $P \wedge \pi_\alpha = 1$. Une relation de Bézout $UP + V\pi_\alpha = 1$ donne $P(\alpha)^{-1} = U(\alpha)$.
:::

:::exemple
Avec $\pi = X^3 - 2$ : $X^3 + 1 = (X + 1)(X^2 - X + 1)$, donc $(\sqrt[3]2 + 1)(\sqrt[3]4 - \sqrt[3]2 + 1) = 3$, et
$$\frac{1}{1 + \sqrt[3]2} = \frac{1 - \sqrt[3]2 + \sqrt[3]4}{3}.$$
:::

:::corollaire
• Une extension finie est **algébrique** : tous ses éléments sont algébriques.
• L'ensemble des éléments de $L$ algébriques sur $K$ est un sous-corps de $L$.
:::

Pour le second point : si $\alpha$ et $\beta$ sont algébriques, $K(\alpha, \beta)$ est de degré fini. Il contient $\alpha + \beta$, $\alpha\beta$, et $\alpha^{-1}$ si $\alpha \neq 0$ : ces éléments sont donc algébriques, sans qu'on ait à trouver de polynôme annulateur.`
      },
      {
        title: r`4. Corps de rupture, corps de décomposition`,
        content: r`:::definition Corps de rupture
Soit $P \in K[X]$ **irréductible**. C'est une extension $K(\alpha)$ engendrée par **une** racine $\alpha$ de $P$.
:::

:::definition Corps de décomposition
Soit $P \in K[X]$ non constant. C'est une extension $L$ de $K$ dans laquelle $P$ est scindé, et qui est engendrée par **toutes** les racines de $P$.
:::

:::theoreme Existence et unicité
• Le corps $K[X]/(P)$, où $\alpha$ est la classe de $X$, est un corps de rupture de $P$. Il est unique à isomorphisme près et de degré $\deg P$.
• Il existe un corps de décomposition, unique à $K$-isomorphisme près, et $[L : K] \leq (\deg P)!$. L'isomorphisme, lui, n'est pas unique.
:::

:::exemple À bien distinguer : $P = X^3 - 2$ sur $\mathbb{Q}$
• $\mathbb{Q}(\sqrt[3]2)$ est un corps de rupture, de degré $3$. Il est contenu dans $\mathbb{R}$ : il ne contient pas les deux autres racines, $j\sqrt[3]2$ et $j^2\sqrt[3]2$.
• $\mathbb{Q}(\sqrt[3]2, j)$ est le corps de décomposition, de degré $6$ : ce degré est divisible par $3$, au plus égal à $6$, et différent de $3$ puisque le corps n'est pas réel.
:::

:::propriete Quand les deux notions coïncident
Pour un polynôme cyclotomique $\Phi_n$ sur $\mathbb{Q}$, ou pour un polynôme irréductible sur un corps fini, un corps de rupture est déjà un corps de décomposition.
:::

**En algèbre linéaire** : une matrice est trigonalisable sur le corps de décomposition de son polynôme caractéristique.`
      },
      {
        title: r`5. Corps algébriquement clos, nombres algébriques`,
        content: r`:::definition
Un corps $K$ est **algébriquement clos** si tout polynôme non constant de $K[X]$ a une racine dans $K$. Tout polynôme non constant y est alors scindé.
:::

:::exemple
$\mathbb{C}$ est algébriquement clos. $\mathbb{R}$, $\mathbb{Q}$ et les corps finis ne le sont pas : si $K$ est fini, $1 + \prod_{a \in K}(X - a)$ vaut $1$ en tout point de $K$.
:::

:::theoreme Le corps $\overline{\mathbb{Q}}$ des nombres algébriques
L'ensemble $\overline{\mathbb{Q}}$ des nombres complexes algébriques sur $\mathbb{Q}$ est un corps algébriquement clos, dénombrable, et $[\overline{\mathbb{Q}} : \mathbb{Q}]$ est infini.
:::

:::demonstration
1. **Clos.** Soit $z \in \mathbb{C}$ une racine de $\sum_{k=0}^n a_kX^k$, polynôme non constant à coefficients dans $\overline{\mathbb{Q}}$. Alors $K = \mathbb{Q}(a_0, \dots, a_n)$ est de degré fini sur $\mathbb{Q}$, et $K(z)$ de degré fini sur $K$. Donc $z$ est algébrique sur $\mathbb{Q}$.
2. **Dénombrable.** $\mathbb{Q}[X]$ est dénombrable, et chaque polynôme non nul a un nombre fini de racines.
3. **Degré infini.** $\sqrt[n]2$ est de degré $n$ pour tout $n$ (critère d'Eisenstein).
:::

Comme $\mathbb{C}$ n'est pas dénombrable (chapitre « Suites et séries numériques »), l'ensemble des nombres transcendants n'est pas dénombrable. Les nombres $e$ et $\pi$ sont transcendants : résultats à connaître, preuves non exigibles.

:::contre-exemple
$\overline{\mathbb{Q}}/\mathbb{Q}$ est algébrique mais **non finie** : une extension algébrique n'est pas toujours finie.
:::

:::propriete Extensions quadratiques
Si $K$ est de caractéristique différente de $2$ et $[L : K] = 2$, il existe $d \in K$, non carré dans $K$, tel que $L = K(\sqrt d)$.

Pour $a, b \in \mathbb{Q}^*$, $\mathbb{Q}(\sqrt a) = \mathbb{Q}(\sqrt b)$ si et seulement si $ab$ est un carré de $\mathbb{Q}$.
:::

:::question L'un des nombres $e + \pi$ et $e\pi$ est transcendant. Pourquoi ?
Sinon, $e$ et $\pi$ seraient racines de $X^2 - (e + \pi)X + e\pi$, à coefficients dans $\overline{\mathbb{Q}}$. Ce corps étant algébriquement clos, $e$ et $\pi$ seraient algébriques, ce qui est faux.
:::`
      },
      {
        title: r`6. Corps finis : existence, unicité, structure`,
        content: r`:::theoreme
Le cardinal d'un corps fini est de la forme $q = p^n$, avec $p$ premier et $n \geq 1$. Pour chaque $q = p^n$, il existe un corps à $q$ éléments, unique à isomorphisme près : c'est le corps de décomposition de $X^q - X$ sur $\mathbb{F}_p$. On le note $\mathbb{F}_q$.
:::

:::propriete Structure de $\mathbb{F}_q$
• $X^q - X = \displaystyle\prod_{a \in \mathbb{F}_q}(X - a)$.
• $\mathbb{F}_q^\times$ est **cyclique**, d'ordre $q - 1$. Plus généralement, tout sous-groupe fini du groupe multiplicatif d'un corps est cyclique.
• Le groupe des automorphismes de $\mathbb{F}_{p^n}$ est cyclique d'ordre $n$, engendré par le Frobenius.
:::

:::attention
Pour $n \geq 2$, $\mathbb{F}_{p^n}$ n'est **pas** $\mathbb{Z}/p^n\mathbb{Z}$, qui n'est même pas intègre. Son groupe additif est $(\mathbb{Z}/p\mathbb{Z})^n$, qui n'est pas cyclique.
:::

:::theoreme Sous-corps
$\mathbb{F}_{p^d}$ est (isomorphe à) un sous-corps de $\mathbb{F}_{p^n}$ si et seulement si $d$ **divise** $n$. Ce sous-corps est alors unique : c'est $\{x : x^{p^d} = x\}$.
:::

:::exemple Les sous-corps de $\mathbb{F}_{2^{12}}$
Ils correspondent aux diviseurs de $12$ : $1, 2, 3, 4, 6, 12$. Chaque trait relie un corps à un corps plus grand qui le contient. On voit que $\mathbb{F}_4 \not\subset \mathbb{F}_8$.
:::

<svg class="geo-svg-figure" viewBox="0 0 290 250" width="290" height="250" style="width:100%; max-width:290px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Treillis des sous-corps de F 4096. F2 est contenu dans F4 et F8 ; F4 dans F16 et F64 ; F8 dans F64 ; F16 et F64 dans F4096." xmlns="http://www.w3.org/2000/svg"><g stroke="var(--text-muted, #64748b)" stroke-width="1.8"><line x1="180" y1="225" x2="110" y2="160"/><line x1="180" y1="225" x2="235" y2="160"/><line x1="110" y1="160" x2="60" y2="92"/><line x1="110" y1="160" x2="180" y2="92"/><line x1="235" y1="160" x2="180" y2="92"/><line x1="60" y1="92" x2="110" y2="25"/><line x1="180" y1="92" x2="110" y2="25"/></g><g fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"><rect x="154" y="209" width="52" height="30" rx="7"/><rect x="84" y="145" width="52" height="30" rx="7"/><rect x="209" y="145" width="52" height="30" rx="7"/><rect x="32" y="77" width="56" height="30" rx="7"/><rect x="152" y="77" width="56" height="30" rx="7"/><rect x="74" y="10" width="72" height="30" rx="7"/></g><g font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle"><text x="180" y="229">F<tspan font-size="13" dy="4">2</tspan></text><text x="110" y="165">F<tspan font-size="13" dy="4">4</tspan></text><text x="235" y="165">F<tspan font-size="13" dy="4">8</tspan></text><text x="60" y="97">F<tspan font-size="13" dy="4">16</tspan></text><text x="180" y="97">F<tspan font-size="13" dy="4">64</tspan></text><text x="110" y="30">F<tspan font-size="13" dy="4">4096</tspan></text></g></svg>

:::methode Construire un corps fini
$\mathbb{F}_{p^n} \simeq \mathbb{F}_p[X]/(P)$, avec $P$ **irréductible** de degré $n$ sur $\mathbb{F}_p$ :
$\mathbb{F}_4 = \mathbb{F}_2[X]/(X^2 + X + 1)$ ; $\mathbb{F}_8 = \mathbb{F}_2[X]/(X^3 + X + 1)$ ; $\mathbb{F}_9 = \mathbb{F}_3[X]/(X^2 + 1)$ ; $\mathbb{F}_{16} = \mathbb{F}_2[X]/(X^4 + X + 1)$.
:::

Sur ordinateur, un élément de $\mathbb{F}_{2^n}$ est une suite de $n$ bits. L'addition est le « ou exclusif » ; le produit se calcule comme suit.

${CODE_F8}`
      },
      {
        title: r`7. Polynômes irréductibles sur $\mathbb{F}_q$`,
        content: r`:::theoreme
Pour $n \geq 1$, $X^{q^n} - X$ est le produit de tous les polynômes unitaires irréductibles de $\mathbb{F}_q[X]$ dont le degré **divise** $n$.
:::

:::corollaire Dénombrement
Soit $I(n)$ le nombre de polynômes unitaires irréductibles de degré $n$ sur $\mathbb{F}_q$, et $\mu$ la fonction de Möbius. Alors
$$q^n = \sum_{d \mid n} d\,I(d), \qquad I(n) = \frac1n\sum_{d \mid n}\mu\left(\frac nd\right)q^d.$$
De plus, $I(n) \geq 1$ et $I(n) \sim \dfrac{q^n}{n}$.
:::

Un polynôme unitaire de degré $n$ tiré au hasard est donc irréductible avec une probabilité proche de $\frac1n$ : c'est ainsi qu'on en trouve en pratique.

:::exemple Petits degrés sur $\mathbb{F}_2$
• Degré $2$ : $X^2 + X + 1$.
• Degré $3$ : $X^3 + X + 1$ et $X^3 + X^2 + 1$.
• Degré $4$ : $X^4 + X + 1$, $X^4 + X^3 + 1$ et $X^4 + X^3 + X^2 + X + 1$. On vérifie $I(4) = \frac{16 - 4}{4} = 3$.
:::

:::methode Tester l'irréductibilité
$P$ de degré $n$ est irréductible sur $\mathbb{F}_q$ si et seulement si $P$ divise $X^{q^n} - X$ et est premier avec $X^{q^{n/\ell}} - X$ pour tout facteur premier $\ell$ de $n$.
:::

:::propriete Racines et polynômes cyclotomiques
• Si $P$ est irréductible de degré $n$ sur $\mathbb{F}_q$ et si $\alpha$ est une racine, ses racines sont $\alpha, \alpha^q, \dots, \alpha^{q^{n-1}}$.
• Si $p$ ne divise pas $n$, $\bar\Phi_n$ est, sur $\mathbb{F}_p$, le produit de $\frac{\varphi(n)}{r}$ irréductibles distincts de degré $r$, où $r$ est l'ordre de $p$ dans $(\mathbb{Z}/n\mathbb{Z})^\times$.
:::

:::question Pourquoi $\Phi_8 = X^4 + 1$ est-il réductible modulo tout nombre premier ?
Modulo $2$, $X^4 + 1 = (X + 1)^4$. Pour $p$ impair, $r$ est l'ordre de $p$ dans $(\mathbb{Z}/8\mathbb{Z})^\times \simeq (\mathbb{Z}/2\mathbb{Z})^2$, donc $r \leq 2$. Les facteurs irréductibles sont de degré au plus $2$.
:::`
      },
      {
        title: r`8. Carrés dans $\mathbb{F}_q$ et réciprocité quadratique`,
        content: r`:::propriete Compter les carrés
• **Si $q$ est pair**, tout élément est un carré, de façon unique (Frobenius).
• **Si $q$ est impair**, il y a $\frac{q-1}{2}$ carrés non nuls, donc $\frac{q+1}{2}$ carrés en comptant $0$ : le morphisme $x \mapsto x^2$ de $\mathbb{F}_q^\times$ a pour noyau $\{-1, 1\}$.
:::

Dans la suite de cette partie, $q$ est impair.

:::theoreme Critère d'Euler
Pour $a \in \mathbb{F}_q^\times$, $a^{\frac{q-1}{2}}$ vaut $1$ si $a$ est un carré, et $-1$ sinon.
:::

:::corollaire
• Le produit de deux non-carrés est un carré.
• $-1$ est un carré si et seulement si $q \equiv 1 \pmod 4$.
• Pour $a \neq 0$, $ax^2 + bx + c = 0$ a dans $\mathbb{F}_q$ deux, une ou zéro solutions selon que $b^2 - 4ac$ est un carré non nul, nul, ou un non-carré.
:::

:::attention
En caractéristique $2$, on ne peut pas diviser par $2$ : la formule du discriminant ne s'applique pas. Ainsi, $X^2 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$, alors que $b^2 - 4ac = 1$ est un carré.
:::

:::propriete Somme de deux carrés
Tout élément $a$ de $\mathbb{F}_q$ est somme de deux carrés : les ensembles $\{x^2\}$ et $\{a - y^2\}$ ont chacun $\frac{q+1}{2}$ éléments, donc se rencontrent.
:::

:::definition Symbole de Legendre
Pour $p$ premier impair et $a \in \mathbb{Z}$, $\left(\frac ap\right)$ vaut $0$ si $p \mid a$, $1$ si $\bar a$ est un carré non nul, $-1$ sinon. Il est multiplicatif en $a$.
:::

:::theoreme Loi de réciprocité quadratique
Pour $p$ et $q$ premiers impairs distincts,
$$\left(\frac pq\right)\left(\frac qp\right) = (-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}.$$
**Compléments** : $\left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}}$ et $\left(\frac 2p\right) = (-1)^{\frac{p^2-1}{8}}$, soit $1$ si et seulement si $p \equiv \pm 1 \pmod 8$.
:::

:::exemple
$5$ est-il un carré modulo $43$ ? Comme $5 \equiv 1 \pmod 4$, $\left(\frac{5}{43}\right) = \left(\frac{43}{5}\right) = \left(\frac 35\right) = -1$, car les carrés modulo $5$ sont $0, 1, 4$. Donc $5$ n'est pas un carré modulo $43$.
:::`
      },
      {
        title: r`9. Constructions à la règle et au compas`,
        content: r`:::theoreme Wantzel
Un réel est constructible si et seulement s'il appartient au dernier corps d'une tour $\mathbb{Q} = K_0 \subset K_1 \subset \cdots \subset K_m \subset \mathbb{R}$ avec $[K_{i+1} : K_i] = 2$.
:::

:::corollaire
Un nombre constructible est algébrique, et son degré est une puissance de $2$.
:::

L'étape clé est la construction d'une racine carrée. Sur la figure, $AH$ et $BH$ sont perpendiculaires, car $[AB]$ est un diamètre. La hauteur vérifie $OH^2 = OA \times OB = x$.

<svg class="geo-svg-figure" viewBox="0 0 300 165" width="300" height="165" style="width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Demi-cercle de diamètre A B. Le point O est sur ce diamètre, avec O A égal à 1 et O B égal à x. La perpendiculaire en O coupe le demi-cercle en H, et O H est égal à racine de x." xmlns="http://www.w3.org/2000/svg"><path d="M 30 130 A 120 120 0 0 1 270 130" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="30" y1="130" x2="270" y2="130" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="90" y1="130" x2="90" y2="26.08" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><polyline points="30,130 90,26.08 270,130" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polyline points="90,118 102,118 102,130" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4"/><g font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)"><text x="14" y="135">A</text><text x="276" y="135">B</text><text x="84" y="152">O</text><text x="80" y="19">H</text><text x="55" y="148" font-weight="400">1</text><text x="178" y="148" font-weight="400" font-style="italic">x</text><text x="98" y="84" fill="var(--fig-rouge, #dc2626)">√x</text></g></svg>

:::exemple Duplication du cube
$\sqrt[3]2$ est de degré $3$ sur $\mathbb{Q}$, qui n'est pas une puissance de $2$ : il n'est pas constructible.
:::

:::contre-exemple La condition sur le degré ne suffit pas
La racine réelle strictement positive de $X^4 - X - 1$ est de degré $4$ et n'est pas constructible (admis).
:::

:::theoreme Gauss-Wantzel
Le polygone régulier à $n \geq 3$ côtés est constructible si et seulement si $\varphi(n)$ est une puissance de $2$, c'est-à-dire si $n$ est le produit d'une puissance de $2$ et de nombres premiers de Fermat **distincts**.
:::

Les seuls nombres premiers de Fermat connus sont $3$, $5$, $17$, $257$ et $65537$. Le pentagone régulier est donc constructible, mais pas l'heptagone ($\varphi(7) = 6$), ni le polygone à $9$ côtés ($\varphi(9) = 6$).`
      },
      {
        title: r`10. Autres applications des corps finis`,
        content: r`:::propriete Irréductibilité sur $\mathbb{Q}$
On réduit modulo $p$ et on travaille dans $\mathbb{F}_p[X]$. Par exemple, $X^p - X - 1$ est irréductible sur $\mathbb{F}_p$, donc sur $\mathbb{Q}$.
:::

:::propriete Algèbre linéaire sur $\mathbb{F}_q$
• $|GL_n(\mathbb{F}_q)| = \displaystyle\prod_{k=0}^{n-1}(q^n - q^k)$.
• Un endomorphisme $u$ d'un $\mathbb{F}_q$-espace vectoriel de dimension finie est diagonalisable si et seulement si $u^q = u$.
:::

:::exemple
$|GL_2(\mathbb{F}_2)| = (4 - 1)(4 - 2) = 6$ : on choisit une première colonne non nulle, puis une seconde non colinéaire à la première.
:::

:::definition Codes correcteurs
Un **code linéaire** de longueur $n$ et de dimension $k$ est un sous-espace de $\mathbb{F}_q^n$. Son taux d'information est $\frac kn$. S'il est de distance minimale $d$, il corrige $\left\lfloor\frac{d-1}{2}\right\rfloor$ erreurs.
:::

:::exemple Le code de Hamming binaire
Il est de longueur $7$, de dimension $4$ et de distance $3$. Les colonnes de sa matrice de contrôle sont les sept éléments non nuls de $\mathbb{F}_8 \simeq \mathbb{F}_2^3$. Si une seule erreur se produit, le produit du mot reçu par cette matrice est la colonne de la position erronée : on la corrige.
:::

**Théorème de Wedderburn** (énoncé) : tout corps gauche fini est commutatif.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer un polynôme minimal et un degré',
        example: r`$\alpha = \sqrt 3 + \sqrt 5$ sur $\mathbb{Q}$`,
        steps: [
          r`**1. Trouver un polynôme annulateur.** $\alpha^2 = 8 + 2\sqrt{15}$, donc $(\alpha^2 - 8)^2 = 60$ : $\alpha$ est racine de $P = X^4 - 16X^2 + 4$.`,
          r`**2. Encadrer le degré.** $[\mathbb{Q}(\sqrt 3) : \mathbb{Q}] = 2$. De plus $\sqrt 5 \notin \mathbb{Q}(\sqrt 3)$ : si $\sqrt 5 = a + b\sqrt 3$ avec $a, b \in \mathbb{Q}$, alors $5 = a^2 + 3b^2 + 2ab\sqrt 3$, donc $ab = 0$, et ni $5$ ni $\frac53$ n'est un carré de $\mathbb{Q}$. Donc $[\mathbb{Q}(\sqrt 3, \sqrt 5) : \mathbb{Q}] = 2 \times 2 = 4$.`,
          r`**3. Montrer que $\alpha$ engendre tout le corps.** $\alpha^3 = 18\sqrt 3 + 14\sqrt 5$, donc $\alpha^3 - 14\alpha = 4\sqrt 3$. Ainsi $\sqrt 3 \in \mathbb{Q}(\alpha)$, puis $\sqrt 5 = \alpha - \sqrt 3 \in \mathbb{Q}(\alpha)$.`,
          r`**4. Conclure.** $[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4 = \deg P$ : $P$ est le polynôme minimal de $\alpha$. On obtient au passage l'irréductibilité de $P$, sans critère.`
        ]
      },
      {
        title: r`Méthode : Construire $\mathbb{F}_8$ et y calculer`,
        example: r`$\mathbb{F}_8 = \mathbb{F}_2[X]/(X^3 + X + 1)$, avec $a$ la classe de $X$`,
        steps: [
          r`**1. Justifier.** $X^3 + X + 1$ est de degré $3$ sans racine dans $\mathbb{F}_2$ (il vaut $1$ en $0$ et en $1$), donc irréductible. Le quotient est un corps à $2^3 = 8$ éléments, de base $(1, a, a^2)$ sur $\mathbb{F}_2$.`,
          r`**2. Table des puissances.** Avec $a^3 = a + 1$ : $a^4 = a^2 + a$, $a^5 = a^2 + a + 1$, $a^6 = a^2 + 1$, $a^7 = 1$. Comme $7$ est premier, tout élément différent de $0$ et $1$ engendre $\mathbb{F}_8^\times$.`,
          r`**3. Multiplier.** $(a^2 + 1)(a^2 + a + 1) = a^6 \cdot a^5 = a^{11} = a^4 = a^2 + a$.`,
          r`**4. Inverser.** $(a + 1)^{-1} = (a^3)^{-1} = a^4 = a^2 + a$. Sans la table, on utilise l'algorithme d'Euclide : $X^3 + X + 1 = (X + 1)(X^2 + X) + 1$ dans $\mathbb{F}_2[X]$, ce qui donne le même résultat.`,
          r`**5. Polynôme minimal d'un élément.** Les conjugués de $a^3$ sont $a^3$, $a^6$ et $a^{12} = a^5$. Le polynôme minimal de $a^3 = a + 1$ est $(X + 1)^3 + (X + 1) + 1 = X^3 + X^2 + 1$.`
        ]
      },
      {
        title: 'Méthode : Décider si un entier est un carré modulo un nombre premier',
        example: r`$83$ est-il un carré modulo $131$ ? Résoudre $x^2 + x - 8 = 0$ dans $\mathbb{F}_{131}$.`,
        steps: [
          r`**1. Réciprocité.** $83$ et $131$ sont premiers et congrus à $3$ modulo $4$ : $\left(\frac{83}{131}\right) = -\left(\frac{131}{83}\right) = -\left(\frac{48}{83}\right)$.`,
          r`**2. Facteurs carrés, puis nouvelle réciprocité.** $48 = 4^2 \times 3$, donc on obtient $-\left(\frac{3}{83}\right)$. Comme $3$ et $83$ sont congrus à $3$ modulo $4$, $\left(\frac{3}{83}\right) = -\left(\frac{83}{3}\right) = -\left(\frac23\right) = 1$. Finalement $\left(\frac{83}{131}\right) = -1$ : $83$ n'est pas un carré modulo $131$.`,
          r`**3. Équation.** Le discriminant est $1 + 32 = 33 = 3 \times 11$. $\left(\frac{3}{131}\right) = -\left(\frac{131}{3}\right) = -\left(\frac23\right) = 1$ et $\left(\frac{11}{131}\right) = -\left(\frac{131}{11}\right) = -\left(\frac{-1}{11}\right) = 1$. Donc $33$ est un carré : il y a deux solutions.`,
          r`**4. Racine carrée explicite.** Comme $131 \equiv 3 \pmod 4$, une racine carrée de $33$ est $33^{\frac{131+1}{4}} = 33^{33} = 65$, car $\left(33^{33}\right)^2 = 33^{65} \cdot 33 = 33$.`,
          r`**5. Solutions.** $x = \frac{-1 \pm 65}{2}$, soit $x = 32$ et $x = -33 = 98$. Contrôle : $32^2 + 32 - 8 = 1048 = 8 \times 131$.`
        ]
      }
    ],
    developments: [
      {
        title: 'Existence et unicité des corps finis, sous-corps',
        lessons: agregLecons([123, 125, 141], []),
        statement: r`Soit $p$ un nombre premier, $n \geq 1$ et $q = p^n$.
**1.** Il existe un corps à $q$ éléments.
**2.** Deux corps à $q$ éléments sont isomorphes.
**3.** Un corps à $p^n$ éléments contient un sous-corps à $p^d$ éléments si et seulement si $d$ divise $n$ ; ce sous-corps est alors unique.
On utilise que le groupe multiplicatif d'un corps fini est cyclique.`,
        proof: r`:::idee
Dans un corps à $q$ éléments, tout élément vérifie $x^q = x$. On lit cette relation dans les deux sens : les racines de $X^q - X$ forment un corps, et tout corps à $q$ éléments est formé de ces racines.
:::

**Étape 1 : existence (point 1).** Soit $L$ un corps de décomposition de $P = X^q - X$ sur $\mathbb{F}_p$, et $R$ l'ensemble des racines de $P$ dans $L$.

*$R$ a $q$ éléments.* On a $P' = qX^{q-1} - 1 = -1$, car $p$ divise $q$. Donc $P$ et $P'$ sont sans racine commune : les racines de $P$, qui est scindé dans $L$, sont simples, et il y en a exactement $q$.

*$R$ est un sous-corps de $L$.* L'application $F^n : x \mapsto x^{p^n} = x^q$ est la composée $n$-ième du morphisme de Frobenius : c'est un morphisme de corps de $L$ dans $L$. Or $R = \{x \in L : F^n(x) = x\}$. Cet ensemble contient $1$ ; il est stable par différence, par produit et par passage à l'inverse d'un élément non nul.

Donc $R$ est un corps à $q$ éléments. (On a même $R = L$, puisque $L$ est engendré par les racines de $P$.)

**Étape 2 : unicité (point 2).** Soit $K$ et $K'$ deux corps à $q = p^n$ éléments. Leur caractéristique est $p$ : ils contiennent chacun $\mathbb{F}_p$, à un unique isomorphisme près.

Le groupe $K^\times$ est d'ordre $q - 1$, donc $x^{q-1} = 1$ pour $x \in K^\times$ d'après le théorème de Lagrange, et $x^q = x$ pour tout $x \in K$. Ainsi $X^q - X$ a $q$ racines dans $K$, et de même dans $K'$ : il est scindé sur chacun de ces corps.

**C'est ici que sert la cyclicité de $K^\times$.** Soit $\theta$ un générateur de ce groupe. Alors $K = \mathbb{F}_p(\theta)$. Soit $\pi$ le polynôme minimal de $\theta$ sur $\mathbb{F}_p$ : on a $K \simeq \mathbb{F}_p[X]/(\pi)$, d'où $\deg\pi = n$.

Comme $\theta$ est racine de $X^q - X$, $\pi$ divise $X^q - X$ dans $\mathbb{F}_p[X]$. Or $X^q - X$ est scindé sur $K'$, donc $\pi$ aussi : il a une racine $\theta' \in K'$. Le morphisme d'évaluation $\mathbb{F}_p[X] \to K'$, $Q \mapsto Q(\theta')$, s'annule sur $(\pi)$ et induit un morphisme de corps
$$K \simeq \mathbb{F}_p[X]/(\pi) \longrightarrow K'.$$
Il est injectif, comme tout morphisme de corps, et bijectif car $K$ et $K'$ ont le même cardinal fini.

**Étape 3 : sous-corps (point 3).** Soit $K$ un corps à $p^n$ éléments.

*Condition nécessaire.* Si $k$ est un sous-corps à $p^d$ éléments, $K$ est un $k$-espace vectoriel de dimension finie $m$, donc $p^n = (p^d)^m$ et $n = dm$.

*Condition suffisante.* Supposons $n = dm$. Posons $N = p^d - 1$. Comme $p^n - 1 = (p^d)^m - 1$ est divisible par $N$, le polynôme $X^{N} - 1$ divise $X^{p^n - 1} - 1$ (si $M = Nt$, alors $X^M - 1 = (X^N)^t - 1$ est divisible par $X^N - 1$).

En multipliant par $X$, $X^{p^d} - X$ divise $X^{p^n} - X$, qui est scindé à racines simples sur $K$. Donc $X^{p^d} - X$ a exactement $p^d$ racines dans $K$, et l'ensemble $k_d$ de ces racines est un sous-corps, comme dans le point 1.

*Unicité.* Si $k$ est un sous-corps à $p^d$ éléments, tout $x \in k$ vérifie $x^{p^d} = x$, donc $k \subset k_d$, et il y a égalité par cardinalité. $\blacksquare$`,
        tips: [
          r`Bien séparer les deux rôles de $X^q - X$ : il construit le corps, puis il en caractérise tous les éléments.`,
          r`On peut aussi déduire l'unicité de celle du corps de décomposition : $K$ est un corps de décomposition de $X^q - X$ sur $\mathbb{F}_p$. Annoncer clairement le résultat utilisé.`,
          r`Exemple à avoir prêt : les sous-corps de $\mathbb{F}_{2^{12}}$ correspondent aux diviseurs de $12$, soit $\mathbb{F}_2$, $\mathbb{F}_4$, $\mathbb{F}_8$, $\mathbb{F}_{16}$, $\mathbb{F}_{64}$ et $\mathbb{F}_{4096}$ ; $\mathbb{F}_4$ n'est pas contenu dans $\mathbb{F}_8$.`
        ]
      },
      {
        title: 'Loi de réciprocité quadratique par les sommes de Gauss',
        lessons: agregLecons([120, 121, 123], []),
        statement: r`Soit $p$ et $q$ deux nombres premiers impairs distincts. Alors
$$\left(\frac pq\right)\left(\frac qp\right) = (-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}.$$
De plus, $\left(\dfrac 2p\right) = 1$ si $p \equiv \pm 1 \pmod 8$, et $-1$ si $p \equiv \pm 3 \pmod 8$.`,
        proof: r`:::idee
On fabrique, dans une extension de $\mathbb{F}_q$, une racine carrée $\tau$ de $\pm p$. On calcule ensuite $\tau^q$ de deux façons : par le Frobenius, qui fait apparaître $\left(\frac qp\right)$, et par $\tau^2$, qui fait apparaître $\left(\frac pq\right)$.
:::

**Rappel (critère d'Euler).** Pour $\ell$ premier impair et $a \in \mathbb{Z}$, $\left(\frac a\ell\right) \equiv a^{\frac{\ell-1}{2}} \pmod \ell$. Le symbole est donc multiplicatif. De plus $\sum_{x \in \mathbb{F}_p^\times}\left(\frac xp\right) = 0$, car il y a autant de carrés que de non-carrés dans $\mathbb{F}_p^\times$.

**Étape 1 : la somme de Gauss.** Soit $K$ un corps de décomposition de $X^p - 1$ sur $\mathbb{F}_q$.

La dérivée $pX^{p-1}$ ne s'annule qu'en $0$, car $p \neq 0$ dans $\mathbb{F}_q$ : le polynôme $X^p - 1$ a donc $p$ racines distinctes dans $K$. Soit $\omega \neq 1$ l'une d'elles. Comme $\omega^p = 1$ et $p$ est premier, $\omega$ est d'ordre $p$, et $\omega^x$ a un sens pour $x \in \mathbb{F}_p$. On pose
$$\tau = \sum_{x \in \mathbb{F}_p^\times}\left(\frac xp\right)\omega^x \in K.$$

**Étape 2 : $\tau^2 = \left(\frac{-1}{p}\right)p$ dans $K$.** On développe, puis on pose $y = xt$ avec $t \in \mathbb{F}_p^\times$ :
$$\tau^2 = \sum_{x, y \in \mathbb{F}_p^\times}\left(\frac{xy}{p}\right)\omega^{x+y} = \sum_{t \in \mathbb{F}_p^\times}\left(\frac tp\right)\sum_{x \in \mathbb{F}_p^\times}\omega^{x(1+t)},$$
car $\left(\frac{x^2t}{p}\right) = \left(\frac tp\right)$.

Si $t = -1$, la somme intérieure vaut $p - 1$. Si $t \neq -1$, l'application $x \mapsto x(1 + t)$ est une bijection de $\mathbb{F}_p^\times$, et la somme vaut $\omega + \omega^2 + \cdots + \omega^{p-1} = -1$. Donc
$$\tau^2 = \left(\frac{-1}p\right)(p - 1) - \sum_{t \neq 0, -1}\left(\frac tp\right) = \left(\frac{-1}p\right)(p-1) + \left(\frac{-1}p\right) = \left(\frac{-1}p\right)p.$$
En particulier, $\tau \neq 0$, car $p \neq 0$ dans $K$, de caractéristique $q$.

**Étape 3 : $\tau^q = \left(\frac qp\right)\tau$.** Le Frobenius $z \mapsto z^q$ est un morphisme de $K$. Comme $q$ est impair, $\left(\frac xp\right)^q = \left(\frac xp\right)$, donc
$$\tau^q = \sum_{x \in \mathbb{F}_p^\times}\left(\frac xp\right)\omega^{qx} = \left(\frac qp\right)\sum_{x \in \mathbb{F}_p^\times}\left(\frac{qx}p\right)\omega^{qx} = \left(\frac qp\right)\tau,$$
puisque $x \mapsto qx$ est une bijection de $\mathbb{F}_p^\times$.

**Étape 4 : conclusion.** Comme $\tau \neq 0$, on a dans $K$ :
$$\left(\frac qp\right) = \tau^{q-1} = \left(\tau^2\right)^{\frac{q-1}{2}} = \left(\frac{-1}p\right)^{\frac{q-1}2}p^{\frac{q-1}2} = (-1)^{\frac{p-1}2 \cdot \frac{q-1}2}\left(\frac pq\right).$$
Les deux membres extrêmes sont des entiers égaux à $\pm 1$, et $1 \neq -1$ dans $K$ puisque $q$ est impair : l'égalité est vraie dans $\mathbb{Z}$. On multiplie par $\left(\frac pq\right)$ pour obtenir la formule.

**Étape 5 : cas de $2$.** Soit $K$ un corps de décomposition de $X^8 - 1$ sur $\mathbb{F}_p$. Ce polynôme y a $8$ racines distinctes, car $8 \neq 0$ dans $\mathbb{F}_p$ ; elles forment un groupe cyclique, engendré par un élément $\omega$ d'ordre $8$. Alors $\omega^4 = -1$.

Posons $\tau = \omega + \omega^{-1}$. On a $\tau^2 = \omega^2 + 2 + \omega^{-2} = 2$, car $\omega^2 + \omega^{-2} = \omega^{-2}(\omega^4 + 1) = 0$. En particulier, $\tau \neq 0$. Donc $\left(\frac 2p\right) = 2^{\frac{p-1}{2}} = \tau^{p-1}$ dans $K$.

Or $\tau^p = \omega^p + \omega^{-p}$ ne dépend que de la classe de $p$ modulo $8$ :
• si $p \equiv \pm 1 \pmod 8$, $\tau^p = \tau$, donc $\left(\frac 2p\right) = 1$ ;
• si $p \equiv \pm 3 \pmod 8$, $\tau^p = \omega^3 + \omega^{-3} = \omega^4(\omega^{-1} + \omega^{-7}) = -(\omega^{-1} + \omega) = -\tau$, donc $\left(\frac 2p\right) = -1$. $\blacksquare$`,
        tips: [
          r`En 15 minutes, traiter les étapes 1 à 4 et garder l'étape 5 pour les questions, ou l'inverse si la leçon s'y prête.`,
          r`Insister sur le fait que tout se passe dans une extension finie de $\mathbb{F}_q$ : c'est ce qui rend le Frobenius utilisable.`,
          r`Avoir un calcul prêt : $\left(\frac{83}{131}\right) = -1$, obtenu en deux réciprocités.`
        ]
      },
      {
        title: r`Dénombrement des polynômes irréductibles sur $\mathbb{F}_q$`,
        lessons: agregLecons([123, 141, 190], []),
        statement: r`Soit $q$ une puissance d'un nombre premier et, pour $n \geq 1$, $\mathcal{I}_n$ l'ensemble des polynômes unitaires irréductibles de degré $n$ de $\mathbb{F}_q[X]$, de cardinal $I(n)$.
**1.** $X^{q^n} - X = \displaystyle\prod_{d \mid n}\prod_{P \in \mathcal{I}_d}P$.
**2.** $I(n) = \displaystyle\frac1n\sum_{d \mid n}\mu\left(\frac nd\right)q^d$, où $\mu$ est la fonction de Möbius.
**3.** $I(n) \geq 1$ pour tout $n \geq 1$, et $I(n) \sim \dfrac{q^n}n$ quand $n \to +\infty$.`,
        proof: r`:::idee
Au lieu de compter directement les polynômes irréductibles, on les range tous dans un seul polynôme, $X^{q^n} - X$. La comparaison des degrés donne une relation que l'on inverse.
:::

**Étape 1 : la factorisation (point 1).** *Pas de facteur multiple.* La dérivée de $X^{q^n} - X$ est $-1$, car $q = 0$ dans $\mathbb{F}_q$. Ce polynôme est donc premier avec sa dérivée, et sans facteur carré. Il est unitaire : il suffit de montrer qu'un polynôme $P$ unitaire irréductible de degré $d$ divise $X^{q^n} - X$ si et seulement si $d$ divise $n$.

Soit $K = \mathbb{F}_q[X]/(P)$, corps à $q^d$ éléments, et $x$ la classe de $X$, de sorte que $K = \mathbb{F}_q(x)$. On a : $P$ divise $X^{q^n} - X$ si et seulement si $x^{q^n} = x$.

• *Si $d$ divise $n$.* Le groupe $K^\times$ est d'ordre $q^d - 1$, donc $x^{q^d} = x$. En itérant $\frac nd$ fois l'application $y \mapsto y^{q^d}$, on obtient $x^{q^n} = x$.

• *Si $x^{q^n} = x$.* L'ensemble $\{y \in K : y^{q^n} = y\}$ est un sous-corps de $K$ (points fixes d'une puissance du Frobenius).

Il contient $\mathbb{F}_q$ et $x$, donc il est égal à $K$. Soit $g$ un générateur du groupe cyclique $K^\times$, d'ordre $q^d - 1$. De $g^{q^n - 1} = 1$, on déduit que $q^d - 1$ divise $q^n - 1$.

Écrivons $n = ad + s$ avec $0 \leq s < d$. Modulo $q^d - 1$, on a $q^d \equiv 1$, donc $0 \equiv q^n - 1 \equiv q^s - 1$. Comme $0 \leq q^s - 1 < q^d - 1$, il vient $q^s = 1$ et $s = 0$ : $d$ divise $n$.

**Étape 2 : le dénombrement (point 2).** En comparant les degrés dans le point 1,
$$q^n = \sum_{d \mid n}d\,I(d) \qquad \text{pour tout } n \geq 1.$$
La formule d'inversion de Möbius, appliquée à la fonction $n \mapsto nI(n)$, donne $nI(n) = \sum_{d \mid n}\mu\left(\frac nd\right)q^d$.

Rappelons sa preuve : comme $\sum_{e \mid m}\mu(e)$ vaut $1$ si $m = 1$ et $0$ sinon,
$$\sum_{d \mid n}\mu\left(\frac nd\right)q^d = \sum_{d \mid n}\mu\left(\frac nd\right)\sum_{c \mid d}c\,I(c) = \sum_{c \mid n}c\,I(c)\sum_{e \mid \frac nc}\mu(e) = n\,I(n),$$
où l'on a posé $e = \frac nd$, qui décrit les diviseurs de $\frac nc$ quand $d$ décrit les multiples de $c$ divisant $n$.

**Étape 3 : l'équivalent (point 3).** Pour $n = 1$, $I(1) = q$. Soit $n \geq 2$. Les diviseurs de $n$ autres que $n$ sont au plus égaux à $\left\lfloor\frac n2\right\rfloor$ et $|\mu| \leq 1$, donc
$$\left|nI(n) - q^n\right| \leq \sum_{d=1}^{\lfloor n/2 \rfloor}q^d < \frac{q}{q - 1}\,q^{\lfloor n/2 \rfloor} \leq 2q^{n/2}.$$
En divisant par $q^n$, $\left|\frac{nI(n)}{q^n} - 1\right| \leq 2q^{-n/2} \to 0$, d'où l'équivalent.

De plus, pour $n \geq 2$, $nI(n) > q^n - 2q^{n/2} = q^{n/2}\left(q^{n/2} - 2\right) \geq 0$, car $q^{n/2} \geq q \geq 2$. Donc $I(n) > 0$, et comme $I(n)$ est entier, $I(n) \geq 1$. $\blacksquare$

**Exemples.** Sur $\mathbb{F}_2$ : $I(2) = \frac{4 - 2}2 = 1$, $I(3) = \frac{8 - 2}3 = 2$, $I(4) = \frac{16 - 4}4 = 3$, $I(6) = \frac{64 - 8 - 4 + 2}6 = 9$.`,
        tips: [
          r`Conséquence à énoncer : pour tout $n$, il existe $P \in \mathcal{I}_n$, donc $\mathbb{F}_q[X]/(P)$ est un corps à $q^n$ éléments. Attention à la circularité : le point 1 n'utilise pas l'existence de $\mathbb{F}_{q^n}$.`,
          r`Interpréter l'équivalent : un polynôme unitaire de degré $n$ est irréductible avec une probabilité proche de $\frac1n$. On en déduit un algorithme probabiliste pour en trouver un.`,
          r`Savoir écrire les irréductibles de petit degré sur $\mathbb{F}_2$ et vérifier leur nombre.`
        ]
      },
      {
        title: r`Nombres constructibles à la règle et au compas : théorème de Wantzel`,
        lessons: agregLecons([125, 127, 191], []),
        statement: r`Dans le plan euclidien $\mathbb{R}^2$, on part des points $(0, 0)$ et $(1, 0)$. Un point est **constructible** s'il s'obtient en un nombre fini d'étapes, chaque nouveau point étant commun à deux lignes distinctes parmi : les droites passant par deux points déjà obtenus, les cercles centrés en un point déjà obtenu et de rayon la distance de deux points déjà obtenus. Un réel est constructible si c'est l'une des coordonnées d'un point constructible.
**1.** Un réel $x$ est constructible si et seulement s'il existe une tour de corps $\mathbb{Q} = K_0 \subset K_1 \subset \cdots \subset K_m \subset \mathbb{R}$ telle que $[K_{i+1} : K_i] = 2$ et $x \in K_m$.
**2.** Un réel constructible est algébrique sur $\mathbb{Q}$, de degré une puissance de $2$.
**3.** On ne peut, à la règle et au compas, ni dupliquer le cube, ni couper un angle quelconque en trois parties égales.`,
        proof: r`:::idee
Couper des droites et des cercles, c'est résoudre des équations de degré au plus $2$. Chaque étape de construction multiplie donc le degré par $1$ ou par $2$.
:::

**Étape 1 : condition nécessaire du point 1.** Soit $K$ un sous-corps de $\mathbb{R}$. Supposons les points déjà obtenus à coordonnées dans $K$. Une droite passant par deux tels points a une équation $aX + bY + c = 0$ à coefficients dans $K$. Un cercle admis a une équation $X^2 + Y^2 + aX + bY + c = 0$ à coefficients dans $K$, car le carré de son rayon est dans $K$. Examinons un point commun $M$ à deux de ces lignes distinctes.

• *Deux droites.* Elles sont sécantes : les formules de Cramer montrent que $M$ est à coordonnées dans $K$.
• *Une droite et un cercle.* L'équation de la droite permet d'exprimer une coordonnée comme fonction affine de l'autre, à coefficients dans $K$. En reportant dans l'équation du cercle, on obtient une équation du second degré à coefficients dans $K$, de discriminant $\delta \geq 0$. Les coordonnées de $M$ sont dans $K(\sqrt\delta)$, extension de degré $1$ ou $2$ de $K$ contenue dans $\mathbb{R}$.
• *Deux cercles.* Par différence des équations, $M$ appartient à la droite d'équation $(a - a')X + (b - b')Y + c - c' = 0$. C'est bien une droite, car deux cercles distincts de même centre ne se rencontrent pas. On est ramené au cas précédent.

En partant de $K_0 = \mathbb{Q}$ et en suivant les étapes de la construction, on obtient une tour d'extensions de degré $1$ ou $2$. On supprime les étapes de degré $1$.

**Étape 2 : condition suffisante du point 1.** Montrons que l'ensemble $\mathcal{C}$ des réels constructibles est un sous-corps de $\mathbb{R}$ stable par racine carrée des éléments positifs.

À la règle et au compas, on sait mener par un point la parallèle et la perpendiculaire à une droite donnée. On en déduit que $(x, y)$ est constructible si et seulement si $x$ et $y$ le sont, et que l'on peut reporter une longueur sur un axe.

• *Somme, opposé* : report de longueurs au compas sur l'axe des abscisses.
• *Produit* : la parallèle à la droite passant par $(0, 1)$ et $(x, 0)$, menée par $(0, y)$, coupe l'axe des abscisses en $(xy, 0)$, d'après le théorème de Thalès.
• *Inverse de $x \neq 0$* : la parallèle à la droite passant par $(0, x)$ et $(1, 0)$, menée par $(0, 1)$, coupe l'axe des abscisses en $\left(\frac1x, 0\right)$.
• *Racine carrée de $x > 0$* : le cercle de diamètre $[AB]$ avec $A(-1, 0)$ et $B(x, 0)$ coupe l'axe des ordonnées en $H(0, h)$ avec $h > 0$. Le triangle $AHB$ est rectangle en $H$, et la hauteur issue de $H$ vérifie $h^2 = 1 \times x$.

Soit maintenant une tour comme dans l'énoncé. On a $K_0 = \mathbb{Q} \subset \mathcal{C}$.

Si $K_i \subset \mathcal{C}$, soit $y \in K_{i+1} \setminus K_i$. Il est racine d'un polynôme $X^2 + bX + c \in K_i[X]$, donc $y = \frac{-b \pm \sqrt\delta}2$ avec $\delta = b^2 - 4c \geq 0$ dans $K_i$, car $y$ est réel. Ainsi $y \in \mathcal{C}$ et $K_{i+1} \subset \mathcal{C}$. Par récurrence, $K_m \subset \mathcal{C}$.

**Étape 3 : le degré (point 2).** Si $x \in K_m$, la multiplicativité des degrés donne $[K_m : \mathbb{Q}] = 2^m = [K_m : \mathbb{Q}(x)]\,[\mathbb{Q}(x) : \mathbb{Q}]$. Donc $[\mathbb{Q}(x) : \mathbb{Q}]$ est fini et divise $2^m$ : c'est une puissance de $2$.

**Étape 4 : deux impossibilités (point 3).** *Duplication du cube.* Il s'agit de construire $\sqrt[3]2$. Le polynôme $X^3 - 2$ est irréductible sur $\mathbb{Q}$ (critère d'Eisenstein avec $p = 2$), donc $\sqrt[3]2$ est de degré $3$, qui n'est pas une puissance de $2$.

*Trisection.* L'angle $\frac\pi3$ est constructible, car $\cos\frac\pi3 = \frac12$. Si l'on savait le couper en trois, $u = 2\cos\frac\pi9$ serait constructible. Or $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ donne, pour $\theta = \frac\pi9$, $u^3 - 3u = 2\cos\frac\pi3 = 1$.

Le polynôme $X^3 - 3X - 1$ n'a pas de racine rationnelle, les seules candidates étant $\pm 1$, où il vaut $-3$ et $1$. Étant de degré $3$, il est irréductible sur $\mathbb{Q}$, et $u$ est de degré $3$ : contradiction. $\blacksquare$`,
        tips: [
          r`Pour tenir en 15 minutes, admettre les constructions élémentaires (parallèle, perpendiculaire, report) et dessiner celles du produit et de la racine carrée.`,
          r`Le point 2 n'est pas une équivalence : un réel de degré $4$ peut ne pas être constructible. Le dire avant que le jury ne le demande.`,
          r`Quadrature du cercle : il faudrait construire $\sqrt\pi$, qui n'est pas algébrique puisque $\pi$ est transcendant (théorème admis).`
        ]
      }
    ],
    trueFalse: [
      { q: r`Le corps $\mathbb{F}_8$ contient un sous-corps isomorphe à $\mathbb{F}_4$.`, v: false, a: r`Sinon, $\mathbb{F}_8$ serait un $\mathbb{F}_4$-espace vectoriel et $8$ serait une puissance de $4$. Autre argument : $\mathbb{F}_4^\times$, d'ordre $3$, serait un sous-groupe de $\mathbb{F}_8^\times$, d'ordre $7$. La condition est « $2$ divise $3$ », et non « $2 \leq 3$ ».` },
      { q: r`Toute extension algébrique est finie.`, v: false, a: r`Le corps $\overline{\mathbb{Q}}$ des nombres algébriques est algébrique sur $\mathbb{Q}$ par définition, mais il contient $\sqrt[n]2$, de degré $n$, pour tout $n$ : son degré est infini. La réciproque est vraie.` },
      { q: r`Si $\alpha$ et $\beta$ sont algébriques sur $K$, de degrés $m$ et $n$ premiers entre eux, alors $[K(\alpha, \beta) : K] = mn$.`, v: true, a: r`Ce degré est divisible par $m = [K(\alpha) : K]$ et par $n = [K(\beta) : K]$, donc par $mn$. Il est au plus $mn$, car $\beta$ est de degré au plus $n$ sur $K(\alpha)$.` },
      { q: r`Tout élément d'un corps fini est la somme de deux carrés.`, v: true, a: r`En caractéristique $2$, tout élément est un carré. Si $q$ est impair, les ensembles $\{x^2 : x \in \mathbb{F}_q\}$ et $\{a - y^2 : y \in \mathbb{F}_q\}$ ont chacun $\frac{q+1}2$ éléments ; la somme des cardinaux dépasse $q$, donc ils ont un élément commun.` },
      { q: r`Un corps fini peut être algébriquement clos.`, v: false, a: r`Si $K$ est fini, le polynôme $1 + \prod_{a \in K}(X - a)$ est non constant et vaut $1$ en tout point de $K$.` },
      { q: r`Le groupe additif de $\mathbb{F}_9$ est cyclique.`, v: false, a: r`Tout élément vérifie $3x = 0$ : le groupe $(\mathbb{F}_9, +)$ est isomorphe à $(\mathbb{Z}/3\mathbb{Z})^2$. C'est le groupe **multiplicatif** $\mathbb{F}_9^\times$, d'ordre $8$, qui est cyclique.` },
      { q: r`Un corps de rupture d'un polynôme irréductible $P \in \mathbb{F}_q[X]$ est aussi un corps de décomposition de $P$.`, v: true, a: r`Soit $n = \deg P$ et $\alpha$ une racine de $P$ dans $L = \mathbb{F}_q(\alpha)$, corps à $q^n$ éléments. Alors $\alpha^{q^n} = \alpha$, donc $P$ divise $X^{q^n} - X$, qui est scindé sur $L$. C'est faux sur $\mathbb{Q}$, comme le montre $X^3 - 2$.` }
    ],
    traps: [
      r`Confondre $\mathbb{F}_{p^n}$ et $\mathbb{Z}/p^n\mathbb{Z}$ pour $n \geq 2$, ou n'avoir pour exemples de corps finis que les $\mathbb{Z}/p\mathbb{Z}$.`,
      r`Écrire $[K(\alpha, \beta) : K] = [K(\alpha) : K]\,[K(\beta) : K]$ sans justification : c'est faux pour $\alpha = \sqrt 2$, $\beta = \sqrt 8$, et aussi pour $\alpha = \sqrt[3]2$, $\beta = j\sqrt[3]2$, où le degré est $6$ et non $9$.`,
      r`Affirmer que $K[X]/(P)$ est un corps sans avoir vérifié que $P$ est irréductible : $\mathbb{F}_2[X]/(X^2 + 1)$ a $4$ éléments, mais la classe de $X + 1$ y est nilpotente.`,
      r`Confondre corps de rupture et corps de décomposition : $\mathbb{Q}(\sqrt[3]2)$ ne contient qu'une seule racine de $X^3 - 2$.`,
      r`Croire que $\mathbb{F}_{p^m} \subset \mathbb{F}_{p^n}$ dès que $m \leq n$ : il faut que $m$ **divise** $n$.`
    ],
    juryQuestions: [
      { q: r`Construire un corps à $16$ éléments.`, a: r`$\mathbb{F}_2[X]/(X^4 + X + 1)$. Ce polynôme n'a pas de racine dans $\mathbb{F}_2$. S'il était réductible, ce serait le carré du seul irréductible de degré $2$ ; or $(X^2 + X + 1)^2 = X^4 + X^2 + 1$. Il est donc irréductible.` },
      { q: r`Comment calculer une racine carrée d'un carré $a$ de $\mathbb{F}_q$ quand $q \equiv 3 \pmod 4$ ?`, a: r`$b = a^{\frac{q+1}4}$ convient : $b^2 = a^{\frac{q+1}2} = a^{\frac{q-1}2} \cdot a = a$, par le critère d'Euler. Quand $q \equiv 1 \pmod 4$, il faut un algorithme plus élaboré, par exemple celui de Tonelli et Shanks.` },
      { q: r`Quels sont les automorphismes de $\mathbb{F}_{p^n}$ ?`, a: r`Les puissances du Frobenius $F$. Un automorphisme fixe $\mathbb{F}_p$ et est déterminé par l'image d'un générateur $\theta$ de $\mathbb{F}_{p^n}^\times$, qui doit être une racine de son polynôme minimal, de degré $n$ : il y en a au plus $n$. Or $\mathrm{id}, F, \dots, F^{n-1}$ sont distincts, car $F^k = \mathrm{id}$ entraîne que $X^{p^k} - X$ a $p^n$ racines, donc $k \geq n$ si $k \geq 1$.` },
      { q: r`Quel est le degré sur $\mathbb{Q}$ du corps de décomposition de $X^4 - 2$ ?`, a: r`$8$. Ce corps est $\mathbb{Q}(\sqrt[4]2, i)$. Or $[\mathbb{Q}(\sqrt[4]2) : \mathbb{Q}] = 4$ (critère d'Eisenstein) et $i \notin \mathbb{Q}(\sqrt[4]2) \subset \mathbb{R}$, donc $i$ est de degré $2$ sur ce corps.` },
      { q: r`Que peut-on dire des nombres $e + \pi$ et $e\pi$ ?`, a: r`L'un au moins est transcendant. Sinon, $e$ et $\pi$ seraient racines de $X^2 - (e + \pi)X + e\pi$, à coefficients dans le corps $\overline{\mathbb{Q}}$ : ils seraient algébriques, car $\overline{\mathbb{Q}}$ est algébriquement clos. Or ils sont transcendants.` },
      { q: r`Trouver un polynôme annulateur de $\sqrt 2 + \sqrt[3]2$ sans résultant.`, a: r`Soit $\alpha = \sqrt 2 + \sqrt[3]2$. De $(\alpha - \sqrt 2)^3 = 2$, on tire $\alpha^3 + 6\alpha - 2 = \sqrt 2(3\alpha^2 + 2)$. En élevant au carré, $\alpha$ annule $(X^3 + 6X - 2)^2 - 2(3X^2 + 2)^2$, de degré $6$. C'est son polynôme minimal : l'égalité précédente montre que $\sqrt 2 \in \mathbb{Q}(\alpha)$, donc $\sqrt[3]2$ aussi, et le degré est divisible par $2$ et par $3$.` }
    ],
    recap: [
      r`$[M : K] = [M : L]\,[L : K]$ : les degrés se multiplient, donc le degré d'un corps intermédiaire divise le degré total.`,
      r`$\alpha$ est algébrique si et seulement si $[K(\alpha) : K]$ est fini ; ce degré est celui du polynôme minimal.`,
      r`Corps de rupture : une racine suffit. Corps de décomposition : toutes les racines.`,
      r`Pour chaque $q = p^n$, il existe un unique corps à $q$ éléments : les racines de $X^q - X$. Son groupe multiplicatif est cyclique.`,
      r`$\mathbb{F}_{p^d} \subset \mathbb{F}_{p^n}$ si et seulement si $d$ divise $n$.`,
      r`$X^{q^n} - X$ est le produit des irréductibles unitaires de degré divisant $n$.`,
      r`Critère d'Euler : $a^{\frac{q-1}{2}} = 1$ si et seulement si $a \neq 0$ est un carré ($q$ impair).`,
      r`Un nombre constructible a pour degré une puissance de $2$ ; la réciproque est fausse.`
    ],
    flashcards: [
      { q: 'Énoncé du théorème de la base télescopique ?', a: r`Si $K \subset L \subset M$, avec $(e_i)$ base de $L/K$ et $(f_j)$ base de $M/L$, alors $(e_if_j)$ est une base de $M/K$. Donc $[M : K] = [M : L][L : K]$.` },
      { q: r`Caractérisations d'un élément $\alpha$ algébrique sur $K$ ?`, a: r`Il annule un polynôme non nul de $K[X]$ ; $K[\alpha]$ est un corps ; $[K(\alpha) : K]$ est fini. Ce degré est celui du polynôme minimal.` },
      { q: r`Condition pour que $\mathbb{F}_{p^d}$ soit un sous-corps de $\mathbb{F}_{p^n}$ ?`, a: r`$d$ divise $n$. Le sous-corps est unique : $\{x : x^{p^d} = x\}$.` },
      { q: r`Factorisation de $X^{q^n} - X$ sur $\mathbb{F}_q$ ?`, a: r`Produit de tous les polynômes unitaires irréductibles de degré divisant $n$, chacun une fois.` },
      { q: r`Critère d'Euler dans $\mathbb{F}_q$, $q$ impair ?`, a: r`Pour $a \neq 0$, $a^{\frac{q-1}2} = 1$ si $a$ est un carré, et $-1$ sinon.` },
      { q: 'Énoncé de la loi de réciprocité quadratique ?', a: r`$\left(\frac pq\right)\left(\frac qp\right) = (-1)^{\frac{p-1}2 \cdot \frac{q-1}2}$ pour $p \neq q$ premiers impairs. Le signe est $-1$ seulement si $p \equiv q \equiv 3 \pmod 4$.` },
      { q: r`Quand $2$ est-il un carré modulo $p$ impair ?`, a: r`Si et seulement si $p \equiv \pm 1 \pmod 8$.` },
      { q: r`Degré des facteurs irréductibles de $\Phi_n$ modulo $p$, si $p \nmid n$ ?`, a: r`L'ordre de $p$ dans $(\mathbb{Z}/n\mathbb{Z})^\times$. Ils sont tous de ce degré et deux à deux distincts.` },
      { q: r`Condition nécessaire pour qu'un réel soit constructible à la règle et au compas ?`, a: r`Être algébrique sur $\mathbb{Q}$, de degré une puissance de $2$. Cette condition n'est pas suffisante.` }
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
    X(1, 1, 'Degré engendré par trois racines carrées', 'Calculer le degré d\'une extension',
      r`Quel est le degré de $\mathbb{Q}(\sqrt 2, \sqrt 5, \sqrt{10})$ sur $\mathbb{Q}$ ?`, '4',
      r`L'un des trois générateurs est superflu : lequel, et pourquoi ?`,
      r`$\sqrt{10} = \sqrt 2 \times \sqrt 5$. Il reste à voir si $\sqrt 5$ appartient à $\mathbb{Q}(\sqrt 2)$.`,
      r`$\sqrt{10} = \sqrt 2\sqrt 5 \in \mathbb{Q}(\sqrt 2, \sqrt 5)$. De plus $\sqrt 5 \notin \mathbb{Q}(\sqrt 2)$, car ni $5$ ni $\frac52$ n'est un carré de $\mathbb{Q}$. Par multiplicativité des degrés, on obtient $2 \times 2 =$ **4**.`),
    X(2, 1, 'Nombre de carrés d\'un corps fini', 'Compter les carrés d\'un corps fini',
      r`Combien le corps $\mathbb{F}_{49}$ possède-t-il de carrés, en comptant $0$ ?`, '25',
      r`Étudiez le morphisme $x \mapsto x^2$ du groupe multiplicatif.`,
      r`Son noyau est $\{-1, 1\}$, de cardinal $2$ puisque la caractéristique est impaire.`,
      r`L'image de $x \mapsto x^2$ sur $\mathbb{F}_{49}^\times$ est de cardinal $\frac{48}2 = 24$. Avec $0$, cela fait **25** carrés.`),
    Q(3, 1, 'Reconnaître un corps parmi des quotients', 'Construire un corps fini',
      r`Lequel de ces anneaux est un corps ?`,
      [r`$\mathbb{F}_2[X]/(X^3 + X^2 + 1)$`, r`$\mathbb{F}_2[X]/(X^2 + 1)$`, r`$\mathbb{F}_3[X]/(X^2 + 2)$`, r`$\mathbb{F}_5[X]/(X^2 + 1)$`], 0,
      r`$K[X]/(P)$ est un corps si et seulement si $P$ est irréductible sur $K$.`,
      r`En degré $2$ ou $3$, cherchez les racines dans le corps de base.`,
      r`$X^3 + X^2 + 1$ vaut $1$ en $0$ et en $1$ : de degré $3$ sans racine, il est irréductible sur $\mathbb{F}_2$, et le quotient est un corps à $8$ éléments. Les autres polynômes ont une racine : $1$ pour $X^2 + 1$ sur $\mathbb{F}_2$, $1$ pour $X^2 + 2 = X^2 - 1$ sur $\mathbb{F}_3$, et $2$ pour $X^2 + 1$ sur $\mathbb{F}_5$.`),
    X(4, 2, 'Nombre de sous-corps', 'Étudier les sous-corps d\'un corps fini',
      r`Combien le corps à $2^{12}$ éléments possède-t-il de sous-corps, lui-même compris ?`, '6',
      r`Quels sont les cardinaux possibles d'un sous-corps ?`,
      r`Il y a exactement un sous-corps à $2^d$ éléments pour chaque diviseur $d$ de $12$.`,
      r`Les sous-corps de $\mathbb{F}_{2^{12}}$ correspondent aux diviseurs de $12$, qui sont $1, 2, 3, 4, 6, 12$. Il y en a **6**.`),
    X(5, 2, 'Logarithme discret dans un corps à huit éléments', 'Calculer dans un corps fini',
      r`Dans $\mathbb{F}_8 = \mathbb{F}_2(a)$ avec $a^3 = a + 1$, quel est l'entier $k \in \{0, \dots, 6\}$ tel que $a^k = a^2 + 1$ ?`, '6',
      r`Dressez la table des puissances de $a$.`,
      r`$a^4 = a^2 + a$ et $a^5 = a^3 + a^2 = a^2 + a + 1$.`,
      r`$a^3 = a + 1$, $a^4 = a^2 + a$, $a^5 = a^3 + a^2 = a^2 + a + 1$, $a^6 = a^3 + a^2 + a = (a + 1) + a^2 + a = a^2 + 1$. Donc $k =$ **6**.`),
    X(6, 2, 'Polynôme minimal d\'une somme de radicaux', 'Déterminer un polynôme minimal',
      r`Le polynôme minimal de $\sqrt 2 + \sqrt 7$ sur $\mathbb{Q}$ est de la forme $X^4 + bX^2 + c$. Que vaut $c$ ?`, '25',
      r`Élevez $\alpha = \sqrt 2 + \sqrt 7$ au carré, isolez le radical, puis recommencez.`,
      r`$\alpha^2 = 9 + 2\sqrt{14}$.`,
      r`$\alpha^2 - 9 = 2\sqrt{14}$, donc $(\alpha^2 - 9)^2 = 56$ et $\alpha^4 - 18\alpha^2 + 25 = 0$. Ce polynôme est bien minimal, car $[\mathbb{Q}(\sqrt 2, \sqrt 7) : \mathbb{Q}] = 4$ et $\alpha$ engendre ce corps. Donc $c =$ **25**, qui est aussi le produit des conjugués $\pm\sqrt 2 \pm \sqrt 7$, soit $(7 - 2)^2$.`),
    X(7, 3, 'Compter les polynômes irréductibles de degré 6', 'Dénombrer des polynômes irréductibles',
      r`Combien y a-t-il de polynômes irréductibles de degré $6$ dans $\mathbb{F}_2[X]$ ?`, '9',
      r`Utilisez la factorisation de $X^{64} - X$ sur $\mathbb{F}_2$.`,
      r`$64 = I(1) + 2I(2) + 3I(3) + 6I(6)$, avec $I(1) = 2$, $I(2) = 1$ et $I(3) = 2$.`,
      r`$X^{64} - X$ est le produit des irréductibles de degré $1$, $2$, $3$ et $6$. En comparant les degrés, $64 = 2 + 2 \times 1 + 3 \times 2 + 6I(6)$, donc $6I(6) = 54$ et $I(6) =$ **9**.`),
    X(8, 3, 'Corps de décomposition d\'un binôme', 'Calculer le degré d\'une extension',
      r`Quel est le degré sur $\mathbb{Q}$ du corps de décomposition de $X^5 - 3$ ?`, '20',
      r`Écrivez les cinq racines complexes : quels sont les deux nombres qui engendrent le corps ?`,
      r`Le corps est $\mathbb{Q}(\sqrt[5]3, \omega)$ avec $\omega = e^{2i\pi/5}$. Quels sont les degrés de chacun de ces nombres ?`,
      r`Les racines sont $\omega^k\sqrt[5]3$ avec $\omega = e^{2i\pi/5}$ : le corps de décomposition est $\mathbb{Q}(\sqrt[5]3, \omega)$. $\sqrt[5]3$ est de degré $5$ (critère d'Eisenstein avec $p = 3$) et $\omega$ de degré $\varphi(5) = 4$. Comme $5 \wedge 4 = 1$, le degré est $5 \times 4 =$ **20**.`),
    Q(9, 3, 'Polynôme cyclotomique modulo 2', 'Factoriser sur un corps fini',
      r`Comment $\Phi_{15}$, de degré $8$, se factorise-t-il dans $\mathbb{F}_2[X]$ ?`,
      [r`En deux facteurs irréductibles de degré $4$`, r`Il est irréductible`, r`En quatre facteurs irréductibles de degré $2$`, r`En huit facteurs de degré $1$`], 0,
      r`Une racine est un élément d'ordre $15$ : dans quel corps $\mathbb{F}_{2^r}$ apparaît-il ?`,
      r`Cherchez le plus petit $r$ tel que $15$ divise $2^r - 1$.`,
      r`Une racine $\alpha$ de $\bar\Phi_{15}$ est d'ordre $15$ dans le groupe multiplicatif de $\mathbb{F}_2(\alpha) = \mathbb{F}_{2^r}$. Le degré de $\alpha$ est le plus petit $r$ tel que $15 \mid 2^r - 1$, soit $r = 4$. Il y a donc $\frac84 = 2$ facteurs de degré $4$ : $(X^4 + X + 1)(X^4 + X^3 + 1)$.`),
    X(10, 4, 'Équation de puissances dans un corps fini', 'Calculer dans un corps fini',
      r`Combien l'équation $x^{12} = 1$ a-t-elle de solutions dans $\mathbb{F}_{125}$ ?`, '4',
      r`Quelle est la structure du groupe $\mathbb{F}_{125}^\times$ ?`,
      r`Dans un groupe cyclique d'ordre $N$, l'équation $x^k = 1$ a $k \wedge N$ solutions.`,
      r`$\mathbb{F}_{125}^\times$ est cyclique d'ordre $124 = 4 \times 31$. L'équation $x^{12} = 1$ y a $12 \wedge 124 =$ **4** solutions : ce sont les éléments non nuls de $\mathbb{F}_5$.`),
    X(11, 4, 'Éléments qui engendrent un corps fini', 'Étudier les sous-corps d\'un corps fini',
      r`Combien d'éléments $\alpha$ du corps $\mathbb{F}_{3^6}$ vérifient $\mathbb{F}_3(\alpha) = \mathbb{F}_{3^6}$ ?`, '696',
      r`Un élément qui n'engendre pas le corps appartient à un sous-corps strict : lesquels sont maximaux ?`,
      r`Les sous-corps stricts maximaux sont $\mathbb{F}_{3^3}$ et $\mathbb{F}_{3^2}$, d'intersection $\mathbb{F}_3$.`,
      r`$\alpha$ n'engendre pas $\mathbb{F}_{3^6}$ si et seulement s'il appartient à $\mathbb{F}_{27} \cup \mathbb{F}_9$, avec $\mathbb{F}_{27} \cap \mathbb{F}_9 = \mathbb{F}_3$. Cette réunion a $27 + 9 - 3 = 33$ éléments. Il reste $729 - 33 =$ **696** éléments, à distinguer des générateurs du groupe multiplicatif, qui sont moins nombreux.`),
    Q(12, 4, 'Polygone régulier non constructible', 'Exploiter le degré d\'une extension',
      r`Pour laquelle de ces valeurs de $n$ le polygone régulier à $n$ côtés n'est-il **pas** constructible à la règle et au compas ?`,
      [r`$n = 18$`, r`$n = 17$`, r`$n = 15$`, r`$n = 24$`], 0,
      r`Si ce polygone est constructible, $2\cos\frac{2\pi}n$ est de degré une puissance de $2$ sur $\mathbb{Q}$.`,
      r`Pour $n \geq 3$, ce degré est $\frac{\varphi(n)}2$.`,
      r`Le degré de $2\cos\frac{2\pi}n$ est $\frac{\varphi(n)}2$. Pour $n = 18$, il vaut $\frac62 = 3$, qui n'est pas une puissance de $2$ : le polygone n'est pas constructible. Pour $17$, $15 = 3 \times 5$ et $24 = 2^3 \times 3$, $\varphi(n)$ vaut $16$, $8$ et $8$, et le théorème de Gauss-Wantzel assure la constructibilité.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-07-ds-01', title: 'Vrai ou faux justifié : extensions et corps finis', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple. On note $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$.

1. Si $\alpha$ est algébrique sur $K$, de degré impair, alors $K(\alpha^2) = K(\alpha)$.
2. Deux extensions de $\mathbb{Q}$ de même degré fini sont isomorphes comme corps.
3. L'anneau $\mathbb{F}_2[X]/(X^4 + X^2 + 1)$ est un corps.
4. Si $P \in \mathbb{F}_p[X]$ est irréductible, alors $P' \neq 0$.
5. Le polynôme $X^3 - 2$ est irréductible sur $\mathbb{Q}(i)$.
6. Un corps dont le groupe multiplicatif est cyclique est fini.`,
      solution: r`**1. Vrai.** $\alpha$ est racine de $X^2 - \alpha^2 \in K(\alpha^2)[X]$, donc $[K(\alpha) : K(\alpha^2)] \in \{1, 2\}$. Ce nombre divise $[K(\alpha) : K]$, qui est impair : il vaut $1$.

**2. Faux.** $\mathbb{Q}(\sqrt 2)$ et $\mathbb{Q}(\sqrt 3)$ sont de degré $2$. Un isomorphisme $f$ du premier sur le second fixerait $\mathbb{Q}$ et donnerait $f(\sqrt 2)^2 = 2$. Or $2$ n'est pas un carré dans $\mathbb{Q}(\sqrt 3)$ : $(a + b\sqrt 3)^2 = 2$ avec $a, b \in \mathbb{Q}$ impose $ab = 0$, puis $a^2 = 2$ ou $3b^2 = 2$, impossible.

**3. Faux.** Dans $\mathbb{F}_2[X]$, $X^4 + X^2 + 1 = (X^2 + X + 1)^2$. La classe de $X^2 + X + 1$ est non nulle et de carré nul.

**4. Vrai.** Si $P' = 0$, seuls les exposants multiples de $p$ interviennent : $P = \sum_k a_kX^{pk}$. Or $a_k = a_k^p$ dans $\mathbb{F}_p$, donc $P = \left(\sum_k a_kX^k\right)^p$, qui n'est pas irréductible.

**5. Vrai.** $X^3 - 2$ est irréductible sur $\mathbb{Q}$ (critère d'Eisenstein), donc une racine $\alpha$ est de degré $3$ sur $\mathbb{Q}$. Le degré $[\mathbb{Q}(i, \alpha) : \mathbb{Q}]$ est divisible par $2$ et par $3$, donc par $6$, et $[\mathbb{Q}(i, \alpha) : \mathbb{Q}(i)] = \frac{1}{2}[\mathbb{Q}(i, \alpha) : \mathbb{Q}] \geq 3$. Le polynôme minimal de $\alpha$ sur $\mathbb{Q}(i)$ divise $X^3 - 2$ et est de degré au moins $3$ : il lui est égal.

**6. Vrai.** Soit $K$ un corps infini et supposons $K^\times$ cyclique : il est infini, donc isomorphe à $\mathbb{Z}$, et $1$ est son seul élément d'ordre fini. Comme $(-1)^2 = 1$, on a $-1 = 1$ : $K$ est de caractéristique $2$. Soit $x$ un générateur. On a $x \neq 1$, donc $1 + x \neq 0$ et $1 + x = x^k$ avec $k \in \mathbb{Z}$. On a $k \neq 0$, sinon $x = 0$ ; et $k \neq 1$, sinon $1 = 0$. Si $k \geq 2$, $x$ est racine de $X^k + X + 1$ ; si $k < 0$, $x$ est racine de $X^{-k+1} + X^{-k} + 1$. Ces polynômes de $\mathbb{F}_2[X]$ sont non nuls, donc $x$ est algébrique sur $\mathbb{F}_2$ et $\mathbb{F}_2(x)$ est un corps fini : $x$ est d'ordre fini, contradiction.`
    },
    {
      id: 'agreg-07-ds-02', title: 'Carrés et coniques sur un corps fini', difficulty: 3, points: 9,
      statement: r`Soit $q$ une puissance d'un nombre premier **impair**. On définit $\eta : \mathbb{F}_q \to \{-1, 0, 1\}$ par $\eta(0) = 0$, $\eta(a) = 1$ si $a$ est un carré non nul, et $\eta(a) = -1$ sinon.

1. Montrer que $\mathbb{F}_q^\times$ contient $\frac{q-1}2$ carrés, et que $\eta(a) = a^{\frac{q-1}2}$ dans $\mathbb{F}_q$ pour tout $a$. En déduire que $\eta(ab) = \eta(a)\eta(b)$.
2. À quelle condition sur $q$ l'élément $-1$ est-il un carré de $\mathbb{F}_q$ ?
3. Soit $a, c \in \mathbb{F}_q^\times$. On note $N$ le nombre de couples $(x, y) \in \mathbb{F}_q^2$ tels que $x^2 - ay^2 = c$.
a) On suppose que $a$ est un carré. Montrer que $N = q - 1$.
b) On suppose que $a$ n'est pas un carré. Soit $\delta$ une racine carrée de $a$ dans $\mathbb{F}_{q^2}$. Montrer que $\delta^q = -\delta$, puis que $(x + y\delta)^{q+1} = x^2 - ay^2$ pour $x, y \in \mathbb{F}_q$. En déduire que $N = q + 1$.
4. Soit $a, b, c \in \mathbb{F}_q^\times$. Montrer que l'équation $ax^2 + by^2 = c$ a exactement $q - \eta(-ab)$ solutions dans $\mathbb{F}_q^2$.
5. En déduire que l'équation $ax^2 + by^2 + cz^2 = 0$ a exactement $q^2$ solutions dans $\mathbb{F}_q^3$. Que peut-on dire d'une forme quadratique non dégénérée sur $\mathbb{F}_q^3$ ?`,
      solution: r`**1.** L'application $x \mapsto x^2$ est un endomorphisme du groupe $\mathbb{F}_q^\times$, de noyau $\{x : (x-1)(x+1) = 0\} = \{-1, 1\}$, de cardinal $2$ car $1 \neq -1$. Son image a donc $\frac{q-1}2$ éléments.
Si $a = x^2 \neq 0$, alors $a^{\frac{q-1}2} = x^{q-1} = 1$. Le polynôme $X^{\frac{q-1}2} - 1$ a au plus $\frac{q-1}2$ racines : ce sont exactement les carrés non nuls. Si $a$ n'est pas un carré, $u = a^{\frac{q-1}2} \neq 1$ et $u^2 = a^{q-1} = 1$, donc $u = -1$. Enfin $0^{\frac{q-1}2} = 0$. La multiplicativité résulte de $(ab)^{\frac{q-1}2} = a^{\frac{q-1}2}b^{\frac{q-1}2}$, les valeurs $-1, 0, 1$ étant distinctes dans $\mathbb{F}_q$.

**2.** $\eta(-1) = (-1)^{\frac{q-1}2}$ : $-1$ est un carré si et seulement si $\frac{q-1}2$ est pair, soit $q \equiv 1 \pmod 4$.

**3. a)** Écrivons $a = e^2$ avec $e \neq 0$. L'application $(x, y) \mapsto (u, v) = (x - ey, x + ey)$ est linéaire, de déterminant $2e \neq 0$, donc bijective de $\mathbb{F}_q^2$ sur lui-même. L'équation devient $uv = c$ : pour chaque $u \in \mathbb{F}_q^\times$, il y a un unique $v = \frac cu$. Donc $N = q - 1$.

**b)** Le polynôme $X^2 - a$ est irréductible sur $\mathbb{F}_q$, donc son corps de rupture est un corps à $q^2$ éléments : $\mathbb{F}_{q^2} = \mathbb{F}_q(\delta)$, de base $(1, \delta)$. On a $\delta^{q-1} = (\delta^2)^{\frac{q-1}2} = a^{\frac{q-1}2} = -1$, donc $\delta^q = -\delta$. Pour $x, y \in \mathbb{F}_q$, l'application $z \mapsto z^q$ est un morphisme de corps qui fixe $\mathbb{F}_q$, donc $(x + y\delta)^q = x - y\delta$, et
$$(x + y\delta)^{q+1} = (x + y\delta)(x - y\delta) = x^2 - ay^2.$$
Ainsi $N$ est le nombre d'éléments $z \in \mathbb{F}_{q^2}^\times$ tels que $z^{q+1} = c$. L'application $\nu : z \mapsto z^{q+1}$ est un morphisme de $\mathbb{F}_{q^2}^\times$ dans $\mathbb{F}_q^\times$, d'après la formule précédente. Le groupe $\mathbb{F}_{q^2}^\times$ est cyclique d'ordre $(q-1)(q+1)$, donc le noyau de $\nu$ a $q + 1$ éléments et son image en a $q - 1$ : $\nu$ est surjective. Chaque $c \in \mathbb{F}_q^\times$ a donc exactement $q + 1$ antécédents, et $N = q + 1$.

**4.** L'équation équivaut à $x^2 - \left(-\frac ba\right)y^2 = \frac ca$, avec $-\frac ba \neq 0$ et $\frac ca \neq 0$. D'après la question 3, elle a $q - \eta\left(-\frac ba\right)$ solutions. Or $-\frac ba = \frac{-ab}{a^2}$, donc $\eta\left(-\frac ba\right) = \eta(-ab)$.

**5.** Posons $\varepsilon = \eta(-ab)$. *Solutions avec $z = 0$.* L'équation $ax^2 + by^2 = 0$ a la solution $(0, 0)$. Si $y \neq 0$, elle équivaut à $\left(\frac xy\right)^2 = -\frac ba$, qui a $1 + \varepsilon$ solutions en $\frac xy$ ; si $y = 0$, alors $x = 0$. Il y a donc $1 + (q-1)(1 + \varepsilon)$ solutions.
*Solutions avec $z \neq 0$.* Pour chacune des $q - 1$ valeurs de $z$, l'équation $ax^2 + by^2 = -cz^2$ a $q - \varepsilon$ solutions d'après la question 4.
Total : $1 + (q-1)(1 + \varepsilon) + (q-1)(q - \varepsilon) = 1 + (q-1)(q+1) = q^2$.
Une forme quadratique non dégénérée sur $\mathbb{F}_q^3$ s'écrit, dans une base orthogonale (la caractéristique n'est pas $2$), $ax^2 + by^2 + cz^2$ avec $a, b, c$ non nuls. Elle a $q^2 > 1$ zéros, donc un vecteur isotrope **non nul**. $\blacksquare$`
    },
    {
      id: 'agreg-07-ds-03', title: r`Deux familles de polynômes sur $\mathbb{F}_p$`, difficulty: 4, points: 10,
      statement: r`Soit $p$ un nombre premier. On rappelle que le groupe multiplicatif d'un corps fini est cyclique, et que tout corps fini de caractéristique $p$ et de degré $m$ sur $\mathbb{F}_p$ a $p^m$ éléments.

**Partie A : les polynômes $X^p - X - a$**
Soit $a \in \mathbb{F}_p^\times$ et $P = X^p - X - a \in \mathbb{F}_p[X]$.
1. Soit $x$ une racine de $P$ dans une extension $L$ de $\mathbb{F}_p$. Montrer que les racines de $P$ dans $L$ sont les $x + i$, $i \in \mathbb{F}_p$.
2. Montrer que $P$ est irréductible sur $\mathbb{F}_p$. On pourra étudier la somme des racines d'un facteur unitaire de $P$.
3. En déduire que, pour tout entier $a$ non divisible par $p$, le polynôme $X^p - X - a$ est irréductible sur $\mathbb{Q}$.

**Partie B : polynômes cyclotomiques modulo $p$**
Soit $n \geq 1$ un entier **non divisible** par $p$ et $\bar\Phi_n \in \mathbb{F}_p[X]$ la réduction modulo $p$ du polynôme cyclotomique $\Phi_n \in \mathbb{Z}[X]$.
4. Soit $\alpha$ une racine de $\bar\Phi_n$ dans une extension finie de $\mathbb{F}_p$. Montrer que $\alpha$ est d'ordre $n$ dans le groupe multiplicatif de cette extension.
5. Montrer que tous les facteurs irréductibles de $\bar\Phi_n$ ont pour degré l'ordre $r$ de $p$ dans $(\mathbb{Z}/n\mathbb{Z})^\times$.
6. À quelle condition $\bar\Phi_n$ est-il irréductible ? En déduire que $\Phi_8$ et $\Phi_{12}$ sont réductibles modulo **tout** nombre premier (traiter aussi les nombres premiers qui divisent $8$ ou $12$).
7. Factoriser $X^4 + 1$ dans $\mathbb{F}_{17}[X]$ et dans $\mathbb{F}_3[X]$.`,
      solution: r`**1.** Pour $i \in \mathbb{F}_p$, $i^p = i$, donc $P(x + i) = x^p + i^p - x - i - a = P(x) = 0$. On obtient ainsi $p$ racines distinctes dans $L$ d'un polynôme de degré $p$ : ce sont toutes ses racines.

**2.** Soit $L$ un corps de décomposition de $P$ et $x$ une racine de $P$ dans $L$. Soit $Q$ un diviseur unitaire de $P$ dans $\mathbb{F}_p[X]$, de degré $d$ avec $0 < d < p$. D'après la question 1, $Q$ est scindé dans $L$ et ses racines sont $x + i_1, \dots, x + i_d$ avec $i_k \in \mathbb{F}_p$. La somme de ces racines est, au signe près, un coefficient de $Q$ : $dx + (i_1 + \cdots + i_d) \in \mathbb{F}_p$. Comme $d$ est inversible dans $\mathbb{F}_p$, on en déduit $x \in \mathbb{F}_p$. Alors $x^p = x$ et $P(x) = -a \neq 0$ : contradiction. Donc $P$ est irréductible.

**3.** Le polynôme $X^p - X - a \in \mathbb{Z}[X]$ est unitaire, et sa réduction modulo $p$ est irréductible d'après la question 2, puisque $\bar a \neq 0$. S'il était réductible sur $\mathbb{Q}$, il s'écrirait, d'après le lemme de Gauss, $QR$ avec $Q, R \in \mathbb{Z}[X]$ unitaires non constants. En réduisant modulo $p$, on aurait une factorisation en deux polynômes de mêmes degrés, donc non constants : contradiction.

**4.** $\bar\Phi_n$ divise $X^n - \bar 1$, donc $\alpha^n = 1$. Soit $e$ l'ordre de $\alpha$ : $e$ divise $n$. Supposons $e < n$. Comme $X^e - 1 = \prod_{d \mid e}\Phi_d$, il existe $d \mid e$ tel que $\bar\Phi_d(\alpha) = 0$, avec $d \mid n$ et $d \neq n$. Alors $\bar\Phi_d\bar\Phi_n$ divise $X^n - \bar 1$ et $\alpha$ en est racine multiple. Or la dérivée $\bar nX^{n-1}$ ne s'annule pas en $\alpha$, car $\bar n \neq 0$ et $\alpha \neq 0$ : contradiction. Donc $e = n$.

**5.** Soit $Q$ un facteur irréductible unitaire de $\bar\Phi_n$, de degré $m$, et $\alpha$ une racine de $Q$ dans un corps de rupture : $\mathbb{F}_p(\alpha)$ a $p^m$ éléments. D'après la question 4, $\alpha$ est d'ordre $n$, donc $n$ divise $p^m - 1$ (théorème de Lagrange), c'est-à-dire $p^m \equiv 1 \pmod n$ : $r$ divise $m$. D'autre part, $p^r \equiv 1 \pmod n$ donne $\alpha^{p^r - 1} = 1$, soit $\alpha^{p^r} = \alpha$. L'ensemble $\{y \in \mathbb{F}_p(\alpha) : y^{p^r} = y\}$ est un sous-corps contenant $\alpha$ : il est égal à $\mathbb{F}_p(\alpha)$. Il a au plus $p^r$ éléments, donc $m \leq r$. Finalement $m = r$.

**6.** Comme $\deg\Phi_n = \varphi(n)$, $\bar\Phi_n$ est irréductible si et seulement si $r = \varphi(n)$, c'est-à-dire si la classe de $p$ **engendre** $(\mathbb{Z}/n\mathbb{Z})^\times$. Ce groupe doit donc être cyclique. Or $(\mathbb{Z}/8\mathbb{Z})^\times$ et $(\mathbb{Z}/12\mathbb{Z})^\times$ sont isomorphes à $(\mathbb{Z}/2\mathbb{Z})^2$ : pour $p$ ne divisant pas $n$, $\bar\Phi_8$ et $\bar\Phi_{12}$ sont réductibles. Il reste les nombres premiers qui divisent $n$ :
• modulo $2$, $\Phi_8 = X^4 + 1 = (X + 1)^4$ et $\Phi_{12} = X^4 - X^2 + 1 = X^4 + X^2 + 1 = (X^2 + X + 1)^2$ ;
• modulo $3$, $\Phi_{12} = X^4 - X^2 + 1 = X^4 + 2X^2 + 1 = (X^2 + 1)^2$.
Pourtant $\Phi_8$ et $\Phi_{12}$ sont irréductibles sur $\mathbb{Q}$ : la réduction modulo $p$ ne donne qu'une condition suffisante.

**7.** $17 \equiv 1 \pmod 8$ : $r = 1$ et $X^4 + 1$ est scindé sur $\mathbb{F}_{17}$. Comme $2^4 = 16 = -1$, $2$ est d'ordre $8$, et les racines sont $2$, $2^3 = 8$, $2^5 = 15$ et $2^7 = 9$. Donc $X^4 + 1 = (X - 2)(X - 8)(X - 9)(X - 15)$.
Dans $\mathbb{F}_3$, $3^2 \equiv 1 \pmod 8$ et $r = 2$ : il y a deux facteurs de degré $2$. On écrit $X^4 + 1 = (X^2 - 1)^2 + 2X^2 = (X^2 - 1)^2 - X^2$, donc $X^4 + 1 = (X^2 + X - 1)(X^2 - X - 1)$. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    3: [
      r`Sur $\mathbb{F}_2$, $X^2 + 1 = (X + 1)^2$ : que dire de la classe de $X + 1$ dans le quotient ?`,
      r`Sur $\mathbb{F}_3$, $X^2 + 2 = X^2 - 1$ : ce polynôme a-t-il des racines ?`,
      r`Sur $\mathbb{F}_5$, calculez $2^2 + 1$ : ce polynôme est-il irréductible ?`
    ],
    9: [
      r`$\Phi_{15}$ est irréductible sur $\mathbb{Q}$, mais pas forcément modulo $2$ : cherchez le plus petit $r$ tel que $15$ divise $2^r - 1$.`,
      r`Un facteur de degré $2$ aurait ses racines dans $\mathbb{F}_4$, dont le groupe multiplicatif a $3$ éléments : y trouve-t-on un élément d'ordre $15$ ?`,
      r`Les racines seraient dans $\mathbb{F}_2$, dont le seul élément non nul est $1$. Or une racine de $\Phi_{15}$ modulo $2$ est d'ordre $15$.`
    ],
    12: [
      r`$17 = 2^4 + 1$ est un nombre premier de Fermat. Que dit alors le théorème de Gauss-Wantzel ?`,
      r`$15 = 3 \times 5$ est le produit de deux nombres premiers de Fermat distincts. Que dit alors le théorème de Gauss-Wantzel ?`,
      r`$24 = 2^3 \times 3$ : on part d'un triangle équilatéral et on trace des bissectrices.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
