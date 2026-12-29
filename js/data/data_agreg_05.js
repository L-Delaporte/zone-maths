/**
 * Agrégation, chapitre 05 : anneaux, idéaux, arithmétique, anneau Z/nZ, entiers de Gauss, cryptographie.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-05';

  const py = (lines) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + lines.join('\n') + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  const CODE_RECURSIF = py([
    'def pgcd(a, b):',
    '    """PGCD de deux entiers naturels, version récursive."""',
    '    if b == 0:              # cas de base',
    '        return a',
    '    return pgcd(b, a % b)   # appel sur un couple plus petit',
    '',
    'print(pgcd(96, 35), pgcd(84, 60))  # 1 12'
  ]);
  const CODE_RSA = py([
    'def bezout(a, b):',
    '    """Renvoie (d, u, v) avec d = pgcd(a, b) = a*u + b*v."""',
    '    u0, v0, u1, v1 = 1, 0, 0, 1',
    '    while b:',
    '        q = a // b',
    '        a, b = b, a - q * b',
    '        u0, u1 = u1, u0 - q * u1',
    '        v0, v1 = v1, v0 - q * v1',
    '    return a, u0, v0',
    '',
    'def puissance(a, k, n):',
    '    """Calcule a^k modulo n par exponentiation rapide."""',
    '    res = 1',
    '    while k:',
    '        if k % 2:',
    '            res = res * a % n',
    '        a, k = a * a % n, k // 2',
    '    return res',
    '',
    'p, q, e = 11, 23, 3',
    'n, phi = p * q, (p - 1) * (q - 1)',
    'd = bezout(e, phi)[1] % phi      # d = 147',
    'c = puissance(100, e, n)         # chiffrement de 100',
    'print(d, c, puissance(c, d, n))  # le dernier nombre est 100'
  ]);

  const COURSE = {
    title: r`AG-05 : Anneaux, idéaux, arithmétique et anneau $\mathbb{Z}/n\mathbb{Z}$`,
    domain: 'Algèbre et géométrie',
    scope: 'both',
    intro: r`Pourquoi $13$ est-il somme de deux carrés, et pas $7$ ? Pourquoi un message chiffré avec RSA se déchiffre-t-il toujours ? Ces questions portent sur $\mathbb{Z}$, mais leur réponse passe par d'autres anneaux.

**La question du chapitre :** quelles propriétés de $\mathbb{Z}$ (division, PGCD, facteurs premiers) subsistent dans un anneau plus général, et que gagne-t-on à travailler dans les quotients $\mathbb{Z}/n\mathbb{Z}$ ?`,
    prerequis: [
      { id: 'L3-ANN', pour: r`anneaux, idéaux, corps` },
      { id: 'agreg-03', pour: r`groupes cycliques, quotients, théorème de Lagrange` },
      { id: 'L1-CMP', pour: r`arithmétique des polynômes` }
    ],
    objectives: [
      r`Lire les propriétés d'un idéal sur l'anneau quotient, et manipuler le théorème chinois dans les deux sens.`,
      r`Distinguer anneaux euclidiens, principaux et factoriels (externe), avec un contre-exemple prêt pour chaque implication réciproque.`,
      r`Exécuter l'algorithme d'Euclide étendu, le programmer de façon récursive, en connaître le coût et les applications.`,
      r`Décrire l'anneau $\mathbb{Z}/n\mathbb{Z}$ : idéaux, inversibles, diviseurs de zéro, structure du groupe des inversibles.`,
      r`Relier l'écriture décimale d'un rationnel à l'ordre de $10$ modulo son dénominateur.`,
      r`Utiliser les entiers de Gauss pour résoudre un problème posé sur $\mathbb{Z}$, et justifier le chiffrement RSA.`
    ],
    keyPoints: [
      {
        title: r`1. Idéaux, quotients et algèbres`,
        content: r`Les anneaux sont unitaires et, sauf mention contraire, **commutatifs**.

:::definition
• Un **idéal** $I$ de $A$ est un sous-groupe additif stable par multiplication par tout élément de $A$. Le quotient $A/I$ est alors un anneau.
• Un anneau est **intègre** s'il est non nul et si $ab = 0$ entraîne $a = 0$ ou $b = 0$.
:::

:::theoreme
• Tout morphisme d'anneaux $f : A \to B$ induit un isomorphisme $A/\ker f \simeq \operatorname{Im} f$.
• Les idéaux de $A/I$ correspondent aux idéaux de $A$ qui contiennent $I$.
:::

:::exemple
L'évaluation en $i$, $\mathbb{R}[X] \to \mathbb{C}$, $P \mapsto P(i)$, est surjective, de noyau $(X^2 + 1)$. Donc $\mathbb{R}[X]/(X^2 + 1) \simeq \mathbb{C}$.
:::

:::definition Idéaux premiers, idéaux maximaux (programme de l'externe)
Soit $I \neq A$.
• $I$ est **premier** si $ab \in I$ entraîne $a \in I$ ou $b \in I$. Cela équivaut à : $A/I$ est intègre.
• $I$ est **maximal** si les seuls idéaux contenant $I$ sont $I$ et $A$. Cela équivaut à : $A/I$ est un corps.
:::

À l'interne, raisonnez directement sur le quotient. Un corps est intègre, donc un idéal maximal est premier.

:::contre-exemple Premier mais non maximal
Dans $\mathbb{Z}[X]$, l'idéal $(X)$ est premier, car $\mathbb{Z}[X]/(X) \simeq \mathbb{Z}$ est intègre. Il n'est pas maximal : il est contenu strictement dans $(2, X)$, dont le quotient $\mathbb{Z}[X]/(2, X) \simeq \mathbb{Z}/2\mathbb{Z}$ est un corps.
:::

:::definition Algèbre associative
Soit $K$ un corps commutatif. Une **$K$-algèbre** (associative et unitaire) est un anneau $B$, pas forcément commutatif, qui est aussi un $K$-espace vectoriel et dont le produit est bilinéaire : $\lambda(ab) = (\lambda a)b = a(\lambda b)$.

Un morphisme d'algèbres est un morphisme d'anneaux qui est linéaire.
:::

:::exemple
$K[X]$, $\mathcal{M}_n(K)$, $\mathcal{L}(E)$ et $\mathcal{F}(X, K)$ sont des $K$-algèbres. Le corps $\mathbb{C}$ est une $\mathbb{R}$-algèbre de dimension $2$. Pour $b$ dans une algèbre $B$, l'évaluation $P \mapsto P(b)$ est un morphisme d'algèbres de $K[X]$ dans $B$ : c'est lui qui définit le polynôme minimal.
:::`
      },
      {
        title: r`2. Le théorème chinois`,
        content: r`Un reste modulo $mn$ contient-il plus d'information que deux restes, modulo $m$ et modulo $n$ ? Non, si $m$ et $n$ sont premiers entre eux.

:::theoreme Théorème chinois
Soit $I$ et $J$ deux idéaux de $A$ tels que $I + J = A$. Alors $I \cap J = IJ$, et l'application $x \mapsto (x \bmod I, x \bmod J)$ induit un isomorphisme d'anneaux
$$A/IJ \simeq A/I \times A/J.$$
En particulier, si $m, n \geq 1$ sont **premiers entre eux**, $\mathbb{Z}/mn\mathbb{Z} \simeq \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$, comme anneaux.
:::

:::demonstration
1. Le noyau de $\Phi : x \mapsto (x \bmod I, x \bmod J)$ est $I \cap J$.
2. Par hypothèse, il existe $i \in I$ et $j \in J$ tels que $i + j = 1$. Alors $\Phi(bi + aj) = (a \bmod I, b \bmod J)$ : $\Phi$ est surjective.
3. On a toujours $IJ \subset I \cap J$. Réciproquement, si $x \in I \cap J$, alors $x = xi + xj \in IJ$.
:::

:::methode Forme effective dans $\mathbb{Z}$
Si $um + vn = 1$, alors $x = b\,um + a\,vn$ vérifie $x \equiv a \pmod m$ et $x \equiv b \pmod n$.
:::

:::exemple
Cherchons $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$. On a $3 \times 5 - 2 \times 7 = 1$, donc $u = 3$ et $v = -2$. Alors $x = 3 \times 15 - 2 \times 14 = 17$. Les solutions forment la classe de $17$ modulo $35$.
:::

:::propriete Modules non premiers entre eux
Le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ a une solution si et seulement si $m \wedge n$ divise $a - b$. Les solutions forment alors une classe modulo $m \vee n$.
:::

:::contre-exemple L'hypothèse est nécessaire
Si $d = m \wedge n > 1$, les groupes additifs $\mathbb{Z}/mn\mathbb{Z}$ et $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ ne sont pas isomorphes : dans le second, tout élément est annulé par $\frac{mn}{d} < mn$.
:::

:::corollaire
Si $m \wedge n = 1$, alors $(\mathbb{Z}/mn\mathbb{Z})^\times \simeq (\mathbb{Z}/m\mathbb{Z})^\times \times (\mathbb{Z}/n\mathbb{Z})^\times$.
:::

:::question Un calendrier suit deux cycles, de $260$ et de $365$ jours. Au bout de combien de jours une même combinaison revient-elle ?
Au bout de $260 \vee 365$ jours. Comme $260 = 5 \times 52$ et $365 = 5 \times 73$, c'est $5 \times 52 \times 73 = 18\,980$ jours, soit $52$ cycles de $365$ jours. Le PGCD vaut $5$ : une combinaison donnée n'apparaît que si les deux numéros de jour sont congrus modulo $5$.
:::`
      },
      {
        title: r`3. Anneaux euclidiens et anneaux principaux`,
        content: r`:::definition
• Un anneau intègre $A$ est **euclidien** s'il existe $N : A \setminus \{0\} \to \mathbb{N}$ telle que, pour tous $a \in A$ et $b \in A \setminus \{0\}$, on puisse écrire $a = bq + r$ avec $r = 0$ ou $N(r) < N(b)$.
• Un anneau intègre est **principal** si tout idéal est de la forme $(a)$.
:::

:::theoreme
Tout anneau euclidien est principal.
:::

:::demonstration
1. Soit $I$ un idéal non nul et $b \in I$, $b \neq 0$, de valeur $N(b)$ minimale.
2. Pour $a \in I$, on divise : $a = bq + r$. Alors $r = a - bq \in I$.
3. Si $r \neq 0$, $N(r) < N(b)$ contredit la minimalité. Donc $r = 0$, $a \in (b)$, et $I = (b)$.
:::

| Euclidiens | Non principaux |
|:---|:---|
| $\mathbb{Z}$ ; $K[X]$ si $K$ est un **corps** | $\mathbb{Z}[X]$, avec l'idéal $(2, X)$ |
| $\mathbb{Z}[i]$, $\mathbb{Z}[i\sqrt 2]$, $\mathbb{Z}[j]$ | $K[X ; Y]$, avec l'idéal $(X, Y)$ |
| $\mathbb{D}$, l'anneau des nombres décimaux | $\mathbb{Z}[i\sqrt 5]$ |

Plus précisément, $A[X]$ n'est principal que si $A$ est un corps.

:::theoreme Arithmétique d'un anneau principal
• **Bézout** : $(a) + (b) = (d)$ avec $d = a \wedge b$. En particulier, $a$ et $b$ sont premiers entre eux si et seulement s'il existe $u, v$ tels que $au + bv = 1$.
• **Gauss** : si $a$ divise $bc$ et $a \wedge b = 1$, alors $a$ divise $c$.
• **Euclide** : un élément irréductible qui divise un produit divise l'un des facteurs.
• Tout élément non nul et non inversible est produit d'irréductibles, de façon unique à l'ordre et aux inversibles près.
:::

:::propriete Quand le quotient est-il un corps ?
Dans un anneau principal, pour $p \neq 0$, sont équivalents : $p$ est irréductible ; $(p)$ est premier ; $(p)$ est maximal ; $A/(p)$ est un corps.
:::

:::exemple
Dans $\mathbb{R}[X]$, $X^2 + 1$ est irréductible, et $\mathbb{R}[X]/(X^2 + 1) \simeq \mathbb{C}$ est bien un corps. Dans $\mathbb{Z}$, $\mathbb{Z}/6\mathbb{Z}$ n'est pas un corps, car $6 = 2 \times 3$.
:::`
      },
      {
        title: r`4. Anneaux factoriels`,
        scope: 'externe',
        content: r`:::definition
Soit $A$ un anneau intègre et $p \in A$ non nul et non inversible.
• $p$ est **irréductible** si $p = ab$ entraîne que $a$ ou $b$ est inversible.
• $p$ est **premier** si l'idéal $(p)$ est premier : si $p$ divise $ab$, il divise $a$ ou $b$.
• $A$ est **factoriel** si tout élément non nul et non inversible se décompose en produit d'irréductibles, de façon unique à l'ordre et aux inversibles près.
:::

Premier entraîne irréductible ; la réciproque est fausse en général. Quand l'existence des décompositions est acquise, leur unicité équivaut à : tout irréductible est premier.

:::theoreme Hiérarchie
Euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel $\Rightarrow$ intègre, et aucune réciproque n'est vraie.
:::

**Un contre-exemple prêt pour chaque réciproque.**

| Anneau | Propriété | Défaut |
|:---|:---|:---|
| $\mathbb{Z}\big[\frac{1 + i\sqrt{19}}{2}\big]$ | principal | non euclidien (à citer sans preuve) |
| $\mathbb{Z}[X]$ | factoriel | non principal : $(2, X)$ |
| $\mathbb{Z}[i\sqrt 5]$ | intègre | non factoriel |

:::contre-exemple Pourquoi $\mathbb{Z}[i\sqrt 5]$ n'est pas factoriel
On a $6 = 2 \times 3 = (1 + i\sqrt 5)(1 - i\sqrt 5)$. La norme $N(a + ib\sqrt 5) = a^2 + 5b^2$ ne prend ni la valeur $2$ ni la valeur $3$ : ces quatre facteurs, de normes $4$, $9$, $6$ et $6$, sont irréductibles.

Les inversibles étant $\pm 1$, les deux décompositions sont essentiellement différentes. L'élément $2$ est irréductible mais non premier.
:::

:::theoreme Gauss
Si $A$ est factoriel, alors $A[X]$ est factoriel. Donc $\mathbb{Z}[X]$ et $K[X_1, \dots, X_n]$ le sont.
:::

:::attention
Dans un anneau factoriel, PGCD et PPCM existent, mais la relation de Bézout peut tomber en défaut. Dans $\mathbb{Z}[X]$, $2 \wedge X = 1$, alors que $1 \notin (2, X)$.
:::`
      },
      {
        title: r`5. PGCD et algorithme d'Euclide`,
        content: r`:::propriete
Dans $\mathbb{Z}$ (comme dans tout anneau principal), $a\mathbb{Z} + b\mathbb{Z} = (a \wedge b)\mathbb{Z}$ et $a\mathbb{Z} \cap b\mathbb{Z} = (a \vee b)\mathbb{Z}$. Pour $a, b \geq 1$, $(a \wedge b)(a \vee b) = ab$.
:::

:::idee
L'algorithme d'Euclide repose sur une seule égalité : $a \wedge b = b \wedge (a \bmod b)$. On remplace un problème par le même problème, avec des nombres plus petits. C'est le principe d'un algorithme **récursif**.
:::

:::definition Fonction récursive
Une fonction est **récursive** si sa définition fait appel à elle-même. Pour qu'un appel se termine, il faut :
• un **cas de base**, traité sans nouvel appel ;
• une quantité entière positive qui **diminue strictement** à chaque appel.
:::

${CODE_RECURSIF}

Ici, le cas de base est $b = 0$, et $b$ diminue strictement, puisque le reste vérifie $0 \leq a \bmod b < b$. La version **étendue** calcule en même temps $u$ et $v$ tels que $au + bv = a \wedge b$.

:::theoreme Coût (Lamé)
Pour $a > b \geq 1$, le nombre de divisions est au plus cinq fois le nombre de chiffres décimaux de $b$. Les pires cas sont deux nombres de Fibonacci consécutifs (développement 4).
:::

:::attention Une récursivité peut coûter cher
Programmer $F_n = F_{n-1} + F_{n-2}$ avec deux appels récursifs recalcule sans cesse les mêmes termes : le nombre d'appels croît comme $\phi^n$, où $\phi = \frac{1 + \sqrt 5}{2}$. Une boucle qui garde les deux derniers termes ne fait que $n$ additions.
:::

:::propriete Algorithme binaire
On n'utilise que des soustractions et des divisions par $2$ :
• si $a$ et $b$ sont pairs, $a \wedge b = 2\left(\frac{a}{2} \wedge \frac{b}{2}\right)$ ;
• si seul $a$ est pair, $a \wedge b = \frac{a}{2} \wedge b$ ;
• s'ils sont impairs avec $a > b$, $a \wedge b = \frac{a - b}{2} \wedge b$.
:::

:::remarque Écriture matricielle
Chaque division $a = bq + r$ s'écrit $\begin{pmatrix} b \\ r \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & -q \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix}$, avec une matrice de $GL_2(\mathbb{Z})$.
:::

:::theoreme Équation $ax + by = c$
Soit $a, b$ non tous deux nuls et $d = a \wedge b$. Il y a des solutions entières si et seulement si $d$ divise $c$. À partir d'une solution $(x_0, y_0)$, les solutions sont les couples $\left(x_0 + k\frac{b}{d},\ y_0 - k\frac{a}{d}\right)$, $k \in \mathbb{Z}$.
:::

:::exemple
$6x + 10y = 8$ : $d = 2$ divise $8$, et $(3, -1)$ est solution, car $18 - 10 = 8$. Les solutions sont les $(3 + 5k, -1 - 3k)$.
:::`
      },
      {
        title: r`6. L'anneau $\mathbb{Z}/n\mathbb{Z}$`,
        content: r`Soit $n \geq 2$.

:::theoreme Inversibles et diviseurs de zéro
$\bar a$ est inversible si et seulement si $a \wedge n = 1$, si et seulement si $\bar a$ engendre le groupe additif. Un élément non nul est ou bien inversible, ou bien diviseur de zéro.
:::

:::demonstration
1. $\bar a$ est inversible si et seulement s'il existe $u, v$ tels que $au + nv = 1$ : c'est la relation de Bézout.
2. Si $d = a \wedge n > 1$ et $\bar a \neq 0$, alors $a \times \frac{n}{d} = \frac{a}{d} \times n \equiv 0$, et $\frac{n}{d}$ n'est pas multiple de $n$ : $\bar a$ est un diviseur de zéro.
:::

:::corollaire
$\mathbb{Z}/n\mathbb{Z}$ est un corps si et seulement s'il est intègre, si et seulement si $n$ est premier.
:::

:::propriete Idéaux, nilpotents, morphismes
• **Idéaux** : ce sont les sous-groupes additifs $d\mathbb{Z}/n\mathbb{Z}$, un pour chaque diviseur positif $d$ de $n$. Le quotient par cet idéal est isomorphe à $\mathbb{Z}/d\mathbb{Z}$.
• **Nilpotents** : ce sont les classes des multiples du produit des facteurs premiers de $n$. Le seul nilpotent est $0$ si et seulement si $n$ est sans facteur carré.
• **Morphismes** : il y a $m \wedge n$ morphismes de groupes de $\mathbb{Z}/n\mathbb{Z}$ dans $\mathbb{Z}/m\mathbb{Z}$. Il existe un morphisme d'anneaux si et seulement si $m$ divise $n$, et il est alors unique.
:::

:::propriete Équation $ax = b$
Avec $d = a \wedge n$, elle a exactement $d$ solutions dans $\mathbb{Z}/n\mathbb{Z}$ si $d$ divise $b$, et aucune sinon.
:::

:::exemple
Dans $\mathbb{Z}/12\mathbb{Z}$, $8x = 4$ : $d = 8 \wedge 12 = 4$ divise $4$, il y a donc $4$ solutions. On simplifie $8x \equiv 4 \pmod{12}$ en $2x \equiv 1 \pmod 3$, soit $x \equiv 2 \pmod 3$ : ce sont $2, 5, 8, 11$.
:::

:::attention Simplifier une congruence
De $ac \equiv bc \pmod n$, on déduit $a \equiv b \pmod{\frac{n}{n \wedge c}}$, et non $a \equiv b \pmod n$.
:::`
      },
      {
        title: r`7. Indicatrice d'Euler et groupe des inversibles`,
        content: r`:::definition
$\varphi(n)$ est le nombre d'entiers de $\{1, \dots, n\}$ premiers avec $n$. Pour $n \geq 2$, c'est le cardinal de $(\mathbb{Z}/n\mathbb{Z})^\times$.
:::

:::propriete Calculer $\varphi$
• Si $m \wedge n = 1$, alors $\varphi(mn) = \varphi(m)\varphi(n)$. Donc $\varphi(n) = n\displaystyle\prod_{p \mid n}\left(1 - \frac{1}{p}\right)$.
• $\displaystyle\sum_{d \mid n}\varphi(d) = n$ : on classe les fractions $\frac{k}{n}$, $1 \leq k \leq n$, selon leur dénominateur réduit.
:::

:::exemple
$\varphi(360) = 360 \times \frac{1}{2} \times \frac{2}{3} \times \frac{4}{5} = 96$.
:::

:::theoreme Trois congruences classiques
• **Euler** : si $a \wedge n = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$.
• **Fermat** : si $p$ est premier, $a^p \equiv a \pmod p$ pour tout $a$.
• **Wilson** : $n \geq 2$ est premier si et seulement si $(n-1)! \equiv -1 \pmod n$.
:::

:::theoreme Structure
Soit $\alpha \geq 1$.
• Si $p$ est premier impair, $(\mathbb{Z}/p^\alpha\mathbb{Z})^\times$ est **cyclique**, d'ordre $p^{\alpha - 1}(p-1)$.
• Si $\alpha \geq 2$, $(\mathbb{Z}/2^\alpha\mathbb{Z})^\times \simeq \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2^{\alpha-2}\mathbb{Z}$.
• $(\mathbb{Z}/n\mathbb{Z})^\times$ est cyclique si et seulement si $n \in \{1, 2, 4\}$, ou $n = p^\alpha$, ou $n = 2p^\alpha$, avec $p$ premier impair.
:::

:::question Le théorème d'Euler donne-t-il le meilleur exposant ?
Non en général. L'exposant du groupe se calcule comme un PPCM, facteur par facteur. Pour $n = 1001 = 7 \times 11 \times 13$, il vaut $6 \vee 10 \vee 12 = 60$, alors que $\varphi(1001) = 720$.
:::`
      },
      {
        title: r`8. Écriture décimale des rationnels`,
        content: r`Pourquoi $\frac{1}{7} = 0{,}142857\,142857\dots$ se répète-t-il tous les six chiffres ? Parce que $10$ est d'ordre $6$ modulo $7$.

:::definition
Tout réel $x \in [0 ; 1[$ a une unique **écriture décimale propre** $x = \displaystyle\sum_{k \geq 1}\frac{c_k}{10^k}$, avec $c_k \in \{0, \dots, 9\}$, qui ne se termine pas par une infinité de $9$. Elle est **périodique à partir d'un certain rang** s'il existe $T \geq 1$ et $k_0$ tels que $c_{k+T} = c_k$ pour tout $k > k_0$.
:::

:::theoreme
Un réel est rationnel si et seulement si son écriture décimale propre est périodique à partir d'un certain rang.
:::

:::demonstration
1. **Rationnel $\Rightarrow$ périodique.** Pour $x = \frac{a}{b}$, on pose la division : les restes successifs $r_0 = a$ et $r_{k+1} = 10r_k \bmod b$ sont dans $\{0, \dots, b-1\}$.
2. Deux restes sont donc égaux, disons $r_{k_0} = r_{k_0 + T}$. Comme chaque reste détermine le chiffre et le reste suivants, tout se répète avec la période $T$.
3. **Périodique $\Rightarrow$ rationnel.** Quitte à multiplier par une puissance de $10$ et à retrancher un entier, on suppose la périodicité dès le premier chiffre.
4. Si $m$ est l'entier formé des $T$ premiers chiffres, $x = \displaystyle\sum_{j \geq 1}\frac{m}{10^{jT}} = \frac{m}{10^T - 1}$, qui est rationnel.
:::

:::propriete Longueur de la période
Soit $\frac{a}{b}$ une fraction irréductible de $]0 ; 1[$, avec $b = 2^s5^tb'$ et $b' \wedge 10 = 1$.
• Si $b' = 1$, le nombre est décimal.
• Sinon, la plus petite période est l'**ordre de $10$** dans $(\mathbb{Z}/b'\mathbb{Z})^\times$. Elle divise donc $\varphi(b')$, et elle commence après $\max(s, t)$ chiffres.
:::

:::demonstration quand $b \wedge 10 = 1$
1. Si $10^T \equiv 1 \pmod b$, on pose $10^T - 1 = bk$. Alors $\frac{a}{b} = \frac{ak}{10^T - 1}$, avec $0 < ak < 10^T - 1$ : l'écriture est périodique de période $T$ dès le premier chiffre.
2. Réciproquement, si l'écriture a la période $T$ à partir d'un certain rang $k_0$, alors $10^{k_0}(10^T - 1)\frac{a}{b}$ est un entier. Comme $b$ est premier avec $a$ et avec $10$, $b$ divise $10^T - 1$.
3. Les périodes sont donc les $T \geq 1$ tels que $10^T \equiv 1 \pmod b$ : la plus petite est l'ordre de $10$.
:::

:::exemple
• $\frac{1}{13}$ : $10^2 \equiv 9$ et $10^3 \equiv 90 \equiv -1$, donc $10$ est d'ordre $6$. En effet, $\frac{1}{13} = 0{,}076923\,076923\dots$
• $\frac{1}{12}$ : $12 = 2^2 \times 3$, donc deux chiffres avant la période, puis une période $1$ : $0{,}08333\dots$
:::

:::attention Écriture impropre
$0{,}999\dots = 1$. Un décimal non nul a deux écritures, l'une finie, l'autre terminée par une infinité de $9$. L'unicité ne vaut que pour l'écriture propre.
:::`
      },
      {
        title: r`9. Nombres premiers et tests de primalité`,
        content: r`:::theoreme Théorème fondamental
Tout entier $n \geq 1$ s'écrit de façon unique $n = \prod_p p^{v_p(n)}$. Les nombres premiers sont en nombre infini : un facteur premier de $p_1 \cdots p_r + 1$ n'est pas dans la liste $p_1, \dots, p_r$.
:::

:::remarque Répartition (à savoir énoncer, sans preuve exigible)
• Si $\pi(x)$ est le nombre de nombres premiers inférieurs ou égaux à $x$, alors $\pi(x) \sim \dfrac{x}{\ln x}$ en $+\infty$.
• Dirichlet : si $a \wedge n = 1$, il y a une infinité de nombres premiers congrus à $a$ modulo $n$.
:::

**Tester la primalité de $n$ impair.**

| Test | Principe | Limite |
|:---|:---|:---|
| Division | essayer les entiers jusqu'à $\sqrt n$ | coût exponentiel en le nombre de chiffres |
| Fermat | si $a^{n-1} \not\equiv 1 \pmod n$ avec $a \wedge n = 1$, $n$ est composé | les nombres de Carmichael le trompent |
| Miller-Rabin | étudier les racines carrées de $1$ | au plus un quart des $a$ trompent le test |

:::contre-exemple Le test de Fermat n'a pas de réciproque
$561 = 3 \times 11 \times 17$ est un **nombre de Carmichael**, c'est-à-dire un entier composé tel que $a^n \equiv a \pmod n$ pour tout $a$.
:::

:::theoreme Test de Miller-Rabin
On écrit $n - 1 = 2^sd$ avec $d$ impair. Si $n$ est premier et ne divise pas $a$, alors $a^d \equiv 1$, ou l'un des $a^{2^kd}$, $0 \leq k < s$, est congru à $-1$ modulo $n$.

Pour $n$ composé impair, au plus un quart des $a \in \{1, \dots, n-1\}$ passent ce test (admis).
:::

La raison : dans un corps, $\pm 1$ sont les seules racines carrées de $1$.

:::exemple
Pour $n = 561$ et $a = 2$ : $560 = 2^4 \times 35$. Les puissances successives $2^{35}, 2^{70}, 2^{140}, 2^{280}$ valent $263, 166, 67, 1$. Comme $67^2 \equiv 1$ avec $67 \not\equiv \pm 1$, $561$ est composé.
:::`
      },
      {
        title: r`10. Entiers de Gauss et sommes de deux carrés`,
        content: r`:::definition
$\mathbb{Z}[i] = \{a + ib : a, b \in \mathbb{Z}\}$ est muni de la **norme** $N(a + ib) = a^2 + b^2$, multiplicative et à valeurs entières. Ses inversibles sont les éléments de norme $1$ : $1, -1, i, -i$.
:::

:::theoreme
$\mathbb{Z}[i]$ est euclidien pour $N$, donc principal.
:::

Pour diviser $z$ par $w \neq 0$, on prend pour quotient un entier de Gauss $q$ le plus proche de $\frac{z}{w}$.

<svg class="geo-svg-figure" viewBox="0 0 290 210" width="290" height="210" style="width:100%; max-width:290px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Réseau des entiers de Gauss. Le point z sur w est dans le carré de côté 1 centré en l'entier de Gauss q le plus proche. Ce carré est contenu dans le disque de centre q et de rayon 1." xmlns="http://www.w3.org/2000/svg"><circle cx="140" cy="80" r="50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><rect x="115" y="55" width="50" height="50" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="5 4"/><g fill="var(--text-muted, #64748b)"><circle cx="40" cy="30" r="3"/><circle cx="90" cy="30" r="3"/><circle cx="140" cy="30" r="3"/><circle cx="190" cy="30" r="3"/><circle cx="240" cy="30" r="3"/><circle cx="40" cy="80" r="3"/><circle cx="90" cy="80" r="3"/><circle cx="190" cy="80" r="3"/><circle cx="240" cy="80" r="3"/><circle cx="40" cy="130" r="3"/><circle cx="90" cy="130" r="3"/><circle cx="140" cy="130" r="3"/><circle cx="190" cy="130" r="3"/><circle cx="240" cy="130" r="3"/><circle cx="40" cy="180" r="3"/><circle cx="90" cy="180" r="3"/><circle cx="140" cy="180" r="3"/><circle cx="190" cy="180" r="3"/><circle cx="240" cy="180" r="3"/></g><circle cx="140" cy="80" r="5" fill="var(--fig-bleu, #2563eb)"/><circle cx="157" cy="98" r="4.5" fill="var(--fig-rouge, #dc2626)"/><g font-family="system-ui, sans-serif" font-size="15" font-weight="700"><text x="122" y="76" fill="var(--fig-bleu, #2563eb)">q</text><text x="170" y="112" fill="var(--fig-rouge, #dc2626)">z/w</text></g></svg>

:::demonstration
1. On choisit $q = a + ib$ tel que les parties réelle et imaginaire de $\frac{z}{w} - q$ soient au plus $\frac{1}{2}$ en valeur absolue.
2. Alors $\left|\frac{z}{w} - q\right|^2 \leq \frac14 + \frac14 = \frac12 < 1$.
3. En multipliant par $|w|^2$ : $N(z - qw) < N(w)$. Le reste $z - qw$ convient.
:::

Le quotient n'est pas unique, mais cela ne gêne pas : la définition d'un anneau euclidien ne le demande pas.

:::theoreme Irréductibles de $\mathbb{Z}[i]$, à un facteur inversible près
• $1 + i$, avec $2 = -i(1 + i)^2$ ;
• les nombres premiers $p \equiv 3 \pmod 4$ ;
• les $a + ib$ et $a - ib$ tels que $a^2 + b^2 = p$, avec $p$ premier, $p \equiv 1 \pmod 4$. Ces deux éléments ne sont pas associés.
:::

:::theoreme Sommes de deux carrés
Un entier $n \geq 1$ est somme de deux carrés si et seulement si $v_p(n)$ est pair pour tout nombre premier $p \equiv 3 \pmod 4$. Le nombre de couples $(a, b) \in \mathbb{Z}^2$ tels que $a^2 + b^2 = n$ vaut alors $\displaystyle 4\prod_{p \equiv 1 [4]}(v_p(n) + 1)$.
:::

:::exemple
• $325 = 5^2 \times 13$ a $4 \times 3 \times 2 = 24$ représentations.
• $21 = 3 \times 7$ n'est pas somme de deux carrés, car $v_3(21) = 1$. Mais $45 = 3^2 \times 5 = 6^2 + 3^2$ l'est.
:::`
      },
      {
        title: r`11. Applications à la cryptographie`,
        content: r`:::methode Le chiffrement RSA
1. On choisit deux nombres premiers distincts $p$ et $q$. On pose $n = pq$, donc $\varphi(n) = (p-1)(q-1)$.
2. On prend $e$ premier avec $\varphi(n)$, et $d$ tel que $ed \equiv 1 \pmod{\varphi(n)}$.
3. La clé publique est $(n, e)$, la clé secrète est $d$.
4. On chiffre $m$ par $c = m^e \bmod n$, et on déchiffre par $c^d \bmod n$.
:::

:::theoreme
Pour **tout** entier $m$, $m^{ed} \equiv m \pmod n$.
:::

:::demonstration
1. **Modulo $p$, si $p$ divise $m$** : les deux membres sont nuls.
2. **Modulo $p$, sinon** : $m^{p-1} \equiv 1$ (Fermat) et $ed \equiv 1 \pmod{p-1}$, donc $m^{ed} \equiv m$.
3. De même modulo $q$. Comme $p$ et $q$ sont premiers entre eux, la congruence est vraie modulo $pq$.
:::

:::question Pourquoi ne pas appliquer directement le théorème d'Euler modulo $n$ ?
Il suppose $m \wedge n = 1$. Or un message $m$ peut être multiple de $p$ ou de $q$. Le raisonnement modulo $p$, puis modulo $q$, couvre tous les cas.
:::

:::propriete Échange de clé de Diffie-Hellman
Dans un groupe cyclique $\langle g \rangle$, Alice publie $g^a$, Bob publie $g^b$, et leur secret commun est $g^{ab}$. La sécurité repose sur la difficulté du **logarithme discret**.
:::

Deux outils suffisent : l'exponentiation rapide (un nombre d'opérations proportionnel au nombre de chiffres de l'exposant) et l'algorithme d'Euclide étendu, pour calculer $d$.

${CODE_RSA}`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre un système de congruences, modules premiers entre eux ou non',
        example: r`$x \equiv 5 \pmod{12}$, $x \equiv 11 \pmod{18}$, $x \equiv 3 \pmod 5$`,
        steps: [
          r`**1. Compatibilité.** $12 \wedge 18 = 6$ divise $11 - 5 = 6$ : les deux premières congruences sont compatibles. Les solutions éventuelles forment une classe modulo $12 \vee 18 \vee 5 = 180$.`,
          r`**2. Deux premières congruences.** On écrit $x = 5 + 12k$. La deuxième devient $12k \equiv 6 \pmod{18}$, soit, en divisant tout par $6$, $2k \equiv 1 \pmod 3$, donc $k \equiv 2 \pmod 3$. D'où $x \equiv 29 \pmod{36}$.`,
          r`**3. Troisième congruence.** On écrit $x = 29 + 36m$. Modulo $5$ : $4 + m \equiv 3$, donc $m \equiv 4 \pmod 5$ et $x \equiv 29 + 144 = 173 \pmod{180}$.`,
          r`**4. Contrôle.** $173 = 12 \times 14 + 5 = 18 \times 9 + 11 = 5 \times 34 + 3$. L'ensemble des solutions est $173 + 180\mathbb{Z}$.`,
          r`**À retenir.** Quand on divise une congruence par un entier, on divise aussi le module, par le PGCD de cet entier et du module.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'un anneau de nombres est euclidien, ou qu\'il n\'est pas factoriel (externe)',
        example: r`Les anneaux $\mathbb{Z}[i\sqrt 2]$ et $\mathbb{Z}[i\sqrt 5]$`,
        steps: [
          r`**1. Norme.** Pour $z = a + ib\sqrt d$, on pose $N(z) = |z|^2 = a^2 + db^2 \in \mathbb{N}$. Elle est multiplicative. Donc $z$ est inversible si et seulement si $N(z) = 1$, soit $z = \pm 1$ pour $d \geq 2$.`,
          r`**2. Cas $d = 2$ : approcher le quotient.** Soit $w \neq 0$. On écrit $\frac{z}{w} = x + iy\sqrt 2$ avec $x, y \in \mathbb{Q}$, puis on prend $q = a + ib\sqrt 2$ avec $a, b$ entiers tels que $|x - a| \leq \frac12$ et $|y - b| \leq \frac12$. Alors $\left|\frac{z}{w} - q\right|^2 \leq \frac14 + \frac24 = \frac34 < 1$, donc $N(z - qw) < N(w)$ : l'anneau est euclidien, donc principal.`,
          r`**3. Cas $d = 5$ : la même majoration donne $\frac14 + \frac54 > 1$** et ne permet pas de conclure. Un échec de méthode n'est pas une preuve : il faut exhiber un défaut.`,
          r`**4. Défaut de factorialité.** $2$ est irréductible, car $2 = zw$ avec $z, w$ non inversibles imposerait $N(z) = 2$, valeur que $a^2 + 5b^2$ ne prend pas. Il divise $(1 + i\sqrt 5)(1 - i\sqrt 5) = 6$, mais aucun des deux facteurs. Dans un anneau factoriel, un irréductible qui divise un produit divise un facteur : $\mathbb{Z}[i\sqrt 5]$ n'est pas factoriel, donc pas principal.`
        ]
      },
      {
        title: r`Méthode : Déterminer la structure de $(\mathbb{Z}/n\mathbb{Z})^\times$`,
        example: r`$n = 360 = 2^3 \times 3^2 \times 5$`,
        steps: [
          r`**1. Théorème chinois.** $(\mathbb{Z}/360\mathbb{Z})^\times \simeq (\mathbb{Z}/8\mathbb{Z})^\times \times (\mathbb{Z}/9\mathbb{Z})^\times \times (\mathbb{Z}/5\mathbb{Z})^\times$.`,
          r`**2. Chaque facteur.** $(\mathbb{Z}/8\mathbb{Z})^\times \simeq (\mathbb{Z}/2\mathbb{Z})^2$ ; les deux autres sont cycliques, d'ordres $\varphi(9) = 6$ et $\varphi(5) = 4$.`,
          r`**3. Mise en forme.** Comme $\mathbb{Z}/6\mathbb{Z} \simeq \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ et $\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z} \simeq \mathbb{Z}/12\mathbb{Z}$, on obtient $(\mathbb{Z}/2\mathbb{Z})^3 \times \mathbb{Z}/12\mathbb{Z}$, d'ordre $96 = \varphi(360)$.`,
          r`**4. Exploitation.** L'exposant est $12$ : $a^{12} \equiv 1 \pmod{360}$ dès que $a \wedge 360 = 1$, ce qui est bien plus fort que $a^{96} \equiv 1$. L'équation $x^2 = 1$ a $2^4 = 16$ solutions, donc le groupe possède $15$ éléments d'ordre $2$ : il n'est pas cyclique.`
        ]
      }
    ],
    developments: [
      {
        title: 'Entiers de Gauss et théorème des deux carrés',
        lessons: agregLecons([121, 122, 127], [105, 304, 306, 307]),
        statement: r`**1.** L'anneau $\mathbb{Z}[i]$ est euclidien pour la norme $N(a + ib) = a^2 + b^2$.
**2.** Soit $p$ un nombre premier impair. Sont équivalents : (i) $p \equiv 1 \pmod 4$ ; (ii) $-1$ est un carré dans $\mathbb{Z}/p\mathbb{Z}$ ; (iii) $p$ est somme de deux carrés d'entiers.
**3.** Un entier $n \geq 1$ est somme de deux carrés si et seulement si, pour tout nombre premier $p \equiv 3 \pmod 4$, la valuation $v_p(n)$ est paire.`,
        proof: r`:::idee
Dans $\mathbb{Z}[i]$, $a^2 + b^2 = (a + ib)(a - ib)$. Une question sur les sommes de carrés devient une question de divisibilité, que l'on sait traiter parce que $\mathbb{Z}[i]$ est principal.
:::

**Étape 1 : $\mathbb{Z}[i]$ est euclidien (point 1).** La norme $N(z) = |z|^2$ est multiplicative et à valeurs dans $\mathbb{N}$. Soit $z, w \in \mathbb{Z}[i]$ avec $w \neq 0$. Écrivons $\frac{z}{w} = x + iy$ avec $x, y \in \mathbb{Q}$, et choisissons des entiers $a, b$ tels que $|x - a| \leq \frac12$ et $|y - b| \leq \frac12$. Posons $q = a + ib$ et $\rho = z - qw \in \mathbb{Z}[i]$. Alors
$$N(\rho) = N(w)\left|\frac{z}{w} - q\right|^2 \leq N(w)\left(\frac14 + \frac14\right) < N(w).$$
L'anneau est donc euclidien, et par conséquent principal.

Ses inversibles sont les éléments de norme $1$ : si $zz' = 1$, alors $N(z)N(z') = 1$, donc $N(z) = 1$ ; réciproquement, si $N(z) = z\bar z = 1$, alors $z$ est inversible, d'inverse $\bar z$.

**Étape 2 : cas d'un nombre premier impair (point 2).**

*(i) $\Rightarrow$ (ii).* Le polynôme $X^{\frac{p-1}{2}} - 1$ a au plus $\frac{p-1}{2}$ racines dans le corps $\mathbb{Z}/p\mathbb{Z}$. Il existe donc $x \neq 0$ tel que $x^{\frac{p-1}{2}} \neq 1$. Or $\left(x^{\frac{p-1}{2}}\right)^2 = x^{p-1} = 1$ d'après le théorème de Fermat, donc $x^{\frac{p-1}{2}} = -1$. Comme $4$ divise $p - 1$, l'élément $y = x^{\frac{p-1}{4}}$ existe, et $y^2 = -1$.

*(ii) $\Rightarrow$ (iii).* **C'est ici que sert la principalité.** Soit $y \in \mathbb{Z}$ tel que $p$ divise $y^2 + 1 = (y + i)(y - i)$. Dans $\mathbb{Z}[i]$, $p$ ne divise ni $y + i$ ni $y - i$, car $\frac{y}{p} \pm \frac{i}{p}$ n'est pas un entier de Gauss.

Dans un anneau principal, un élément irréductible qui divise un produit divise l'un des facteurs. Donc $p$ n'est pas irréductible dans $\mathbb{Z}[i]$. Il n'est ni nul ni inversible, donc $p = zw$ avec $z$ et $w$ non inversibles. Alors $N(z)N(w) = N(p) = p^2$, avec $N(z) \neq 1$ et $N(w) \neq 1$, d'où $N(z) = p$. Si $z = a + ib$, on obtient $p = a^2 + b^2$.

*(iii) $\Rightarrow$ (i).* Un carré est congru à $0$ ou $1$ modulo $4$, donc une somme de deux carrés est congrue à $0$, $1$ ou $2$. Comme $p$ est impair, $p \equiv 1 \pmod 4$.

**Étape 3 : cas général (point 3).**

*Condition suffisante.* L'ensemble $\Sigma$ des entiers de la forme $N(z)$, $z \in \mathbb{Z}[i]$, est stable par produit, car $N$ est multiplicative. Il contient $1$, $2 = 1^2 + 1^2$, les nombres premiers $p \equiv 1 \pmod 4$ d'après le point 2, et les carrés $p^2 = p^2 + 0^2$. Si $v_p(n)$ est pair pour tout $p \equiv 3 \pmod 4$, alors $n$ est un produit de tels nombres, donc $n \in \Sigma$.

*Condition nécessaire.* Soit $p \equiv 3 \pmod 4$. Montrons par récurrence forte sur $n \geq 1$ que, si $n = a^2 + b^2$, alors $v_p(n)$ est pair. Si $p$ ne divise pas $n$, c'est clair. Sinon, supposons que $p$ ne divise pas $b$. Alors $\bar b$ est inversible dans $\mathbb{Z}/p\mathbb{Z}$ et $(\bar a\, \bar b^{-1})^2 = -1$, ce qui contredit le point 2. Donc $p$ divise $b$, puis $p$ divise $a^2$, donc $a$. Ainsi $p^2$ divise $n$ et
$$\frac{n}{p^2} = \left(\frac{a}{p}\right)^2 + \left(\frac{b}{p}\right)^2.$$
Par hypothèse de récurrence, $v_p\left(\frac{n}{p^2}\right) = v_p(n) - 2$ est pair, donc $v_p(n)$ l'est aussi. $\blacksquare$`,
        tips: [
          r`Annoncer l'idée directrice : une question sur $\mathbb{Z}$ devient une question de divisibilité dans $\mathbb{Z}[i]$, grâce à $a^2 + b^2 = (a + ib)(a - ib)$.`,
          r`Le point délicat est (ii) $\Rightarrow$ (iii) : c'est là que sert la principalité. Savoir dire pourquoi l'argument échoue dans $\mathbb{Z}[i\sqrt 5]$.`,
          r`Avoir un exemple calculé : $13 = (3 + 2i)(3 - 2i)$, $5 = (2 + i)(2 - i)$, donc $65 = 8^2 + 1^2 = 7^2 + 4^2$, selon le groupement choisi.`
        ]
      },
      {
        title: r`Structure du groupe $(\mathbb{Z}/p^\alpha\mathbb{Z})^\times$`,
        lessons: agregLecons([104, 108, 120], [101, 103, 301, 307]),
        statement: r`**1.** Si $p$ est un nombre premier impair et $\alpha \geq 1$, le groupe $(\mathbb{Z}/p^\alpha\mathbb{Z})^\times$ est cyclique, d'ordre $p^{\alpha-1}(p - 1)$.
**2.** Si $\alpha \geq 2$, alors $(\mathbb{Z}/2^\alpha\mathbb{Z})^\times \simeq \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2^{\alpha - 2}\mathbb{Z}$, avec pour générateurs les classes de $-1$ et de $5$. Ce groupe n'est pas cyclique si $\alpha \geq 3$.`,
        proof: r`:::idee
On trouve séparément un élément d'ordre $p - 1$, qui vient du corps $\mathbb{Z}/p\mathbb{Z}$, et un élément d'ordre $p^{\alpha - 1}$, la classe de $1 + p$. Leurs ordres étant premiers entre eux, leur produit engendre le groupe.
:::

**Étape 1 : $(\mathbb{Z}/p\mathbb{Z})^\times$ est cyclique.** Pour $d$ divisant $p - 1$, notons $\psi(d)$ le nombre d'éléments d'ordre $d$ de ce groupe. S'il existe un élément $x$ d'ordre $d$, les $d$ éléments de $\langle x \rangle$ sont racines de $X^d - 1$, qui a au plus $d$ racines dans le corps $\mathbb{Z}/p\mathbb{Z}$. Tous les éléments d'ordre $d$ sont donc dans $\langle x \rangle$, et ce sont ses générateurs, au nombre de $\varphi(d)$. Ainsi $\psi(d) \in \{0, \varphi(d)\}$. Or
$$\sum_{d \mid p-1} \psi(d) = p - 1 = \sum_{d \mid p-1} \varphi(d),$$
donc $\psi(d) = \varphi(d)$ pour tout $d$. En particulier $\psi(p-1) = \varphi(p - 1) \geq 1$ : il existe un élément d'ordre $p - 1$.

**Étape 2 : ordre de $1 + p$, pour $p$ impair.** Montrons par récurrence sur $k \geq 0$ que
$$(1 + p)^{p^k} = 1 + \lambda_k p^{k+1}, \qquad \lambda_k \in \mathbb{Z} \text{ non divisible par } p.$$
C'est vrai pour $k = 0$, avec $\lambda_0 = 1$. Si c'est vrai au rang $k$, la formule du binôme donne
$$(1 + p)^{p^{k+1}} = (1 + \lambda_k p^{k+1})^p = 1 + \lambda_k p^{k+2} + \sum_{j=2}^{p-1} \binom{p}{j} \lambda_k^j p^{j(k+1)} + \lambda_k^p p^{p(k+1)}.$$
Pour $2 \leq j \leq p - 1$, $p$ divise $\binom{p}{j}$, donc le terme d'indice $j$ est divisible par $p^{1 + 2(k+1)}$, et $2k + 3 \geq k + 3$. Le dernier terme est divisible par $p^{3(k+1)}$, **car $p \geq 3$**, et $3k + 3 \geq k + 3$. Donc $(1 + p)^{p^{k+1}} = 1 + p^{k+2}(\lambda_k + p\mu)$ avec $\mu \in \mathbb{Z}$, et $\lambda_{k+1} = \lambda_k + p\mu$ n'est pas divisible par $p$.

Par suite $(1+p)^{p^{\alpha-1}} \equiv 1 \pmod{p^\alpha}$ et, si $\alpha \geq 2$, $(1+p)^{p^{\alpha-2}} \not\equiv 1 \pmod{p^\alpha}$ : la classe de $1 + p$ est d'ordre $p^{\alpha-1}$ dans $(\mathbb{Z}/p^\alpha\mathbb{Z})^\times$. C'est encore vrai pour $\alpha = 1$.

**Étape 3 : conclusion pour $p$ impair.** Soit $x \in \mathbb{Z}$ dont la classe modulo $p$ est d'ordre $p - 1$ (étape 1). Soit $s$ l'ordre de la classe de $x$ modulo $p^\alpha$. Alors $x^s \equiv 1 \pmod p$, donc $s = (p-1)t$ avec $t \geq 1$, et $y = x^t$ est d'ordre $p - 1$ modulo $p^\alpha$.

Les éléments $y$ et $1 + p$ commutent et leurs ordres $p - 1$ et $p^{\alpha-1}$ sont premiers entre eux : leur produit est d'ordre $(p-1)p^{\alpha-1} = \varphi(p^\alpha)$. Il engendre donc le groupe.

**Étape 4 : cas $p = 2$, $\alpha \geq 2$.** De même, $5^{2^k} = 1 + 2^{k+2}\mu_k$ avec $\mu_k$ impair : c'est vrai pour $k = 0$, et
$$(1 + 2^{k+2}\mu_k)^2 = 1 + 2^{k+3}\left(\mu_k + 2^{k+1}\mu_k^2\right).$$
La classe de $5$ est donc d'ordre $2^{\alpha-2}$ modulo $2^\alpha$. Toute puissance de $5$ est congrue à $1$ modulo $4$, donc $-1 \notin \langle 5 \rangle$ et $\langle -1 \rangle \cap \langle 5 \rangle = \{1\}$. Le morphisme
$$\langle -1 \rangle \times \langle 5 \rangle \to (\mathbb{Z}/2^\alpha\mathbb{Z})^\times, \qquad (a, b) \mapsto ab$$
est injectif, entre deux groupes de même cardinal $2 \times 2^{\alpha - 2} = 2^{\alpha-1} = \varphi(2^\alpha)$ : c'est un isomorphisme. Pour $\alpha \geq 3$, tout élément du produit est annulé par $2^{\alpha-2}$, donc le groupe n'est pas cyclique. $\blacksquare$`,
        tips: [
          r`Dire où l'on utilise que $p$ est impair : dans la majoration du dernier terme du binôme. Pour $p = 2$, $1 + 2 = 3$ vérifie $3^2 = 1 + 8$, et l'énoncé de l'étape 2 est faux dès $k = 1$.`,
          r`Conséquence à énoncer : $(\mathbb{Z}/n\mathbb{Z})^\times$ est cyclique si et seulement si $n = 1, 2, 4, p^\alpha$ ou $2p^\alpha$. Sinon, le point 2 ou le théorème chinois fait apparaître deux facteurs d'ordre pair, donc au moins trois éléments d'ordre $2$.`,
          r`Vérifier un exemple : $2$ engendre $(\mathbb{Z}/9\mathbb{Z})^\times$, ses puissances successives étant $2, 4, 8, 7, 5, 1$.`
        ]
      },
      {
        title: 'Théorème chinois effectif et systèmes de congruences dans un anneau principal',
        lessons: agregLecons([120, 122, 142], [103, 104, 106, 107, 304, 305]),
        statement: r`Soit $A$ un anneau principal.
**1.** Soit $m, n \in A$ non nuls, $a, b \in A$, $d = m \wedge n$ et $\ell = m \vee n$. Le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ a une solution si et seulement si $d$ divise $a - b$. L'ensemble des solutions est alors une classe modulo $\ell$.
**2.** Soit $m_1, \dots, m_s$ non nuls, **deux à deux premiers entre eux**, et $M = m_1 \cdots m_s$. L'application $x \mapsto (x \bmod m_i)_i$ induit un isomorphisme d'anneaux $A/(M) \simeq \prod_i A/(m_i)$, dont l'inverse est calculable par des relations de Bézout.
**3.** Pour $m, n \geq 1$ entiers, les groupes $\mathbb{Z}/mn\mathbb{Z}$ et $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ sont isomorphes si et seulement si $m \wedge n = 1$.`,
        proof: r`:::idee
Une relation de Bézout fabrique des éléments qui valent $1$ modulo un seul des modules et $0$ modulo les autres. Toute solution en est une combinaison, exactement comme avec les polynômes de Lagrange.
:::

**Étape 1 : deux congruences (point 1).** *Condition nécessaire.* Si $x = a + mu = b + nv$, alors $a - b = nv - mu$ est divisible par $d$, qui divise $m$ et $n$.

*Condition suffisante.* Supposons $a - b = dc$. **L'anneau est principal** : il existe $u_0, v_0 \in A$ tels que $d = mu_0 + nv_0$. Alors $a - b = mu_0c + nv_0c$, donc l'élément
$$x_0 = a - mu_0c = b + nv_0c$$
est solution.

*Ensemble des solutions.* $x$ est solution si et seulement si $x - x_0 \in (m) \cap (n) = (\ell)$, par définition du PPCM.

**Étape 2 : plusieurs congruences (point 2).** L'application $\Phi : A \to \prod_i A/(m_i)$ définie par $x \mapsto (x \bmod m_i)_i$ est un morphisme d'anneaux.

*Noyau.* C'est $(m_1) \cap \cdots \cap (m_s)$. Montrons par récurrence qu'il est égal à $(M)$. Si $x$ est multiple de $m_1 \cdots m_{k}$ et de $m_{k+1}$, écrivons $x = m_1 \cdots m_k y$.

L'élément $m_{k+1}$ est premier avec chacun des $m_1, \dots, m_k$, donc avec leur produit : en multipliant les relations $u_jm_j + v_jm_{k+1} = 1$, on obtient une relation de Bézout entre $m_1 \cdots m_k$ et $m_{k+1}$. D'après le théorème de Gauss, $m_{k+1}$ divise $y$, donc $m_1 \cdots m_{k+1}$ divise $x$. L'autre inclusion est immédiate.

*Surjectivité.* Posons $M_i = \prod_{j \neq i} m_j$. Comme ci-dessus, $M_i$ et $m_i$ sont premiers entre eux : l'algorithme d'Euclide étendu (si $A$ est euclidien) fournit $u_i, v_i$ tels que $u_iM_i + v_im_i = 1$. Posons $e_i = u_iM_i$. Alors
$$e_i \equiv 1 \pmod{m_i}, \qquad e_i \equiv 0 \pmod{m_j} \text{ pour } j \neq i.$$
Pour tous $a_1, \dots, a_s \in A$, l'élément $x = a_1e_1 + \cdots + a_se_s$ vérifie donc $x \equiv a_i \pmod{m_i}$ pour tout $i$. Ainsi $\Phi$ est surjective et, par passage au quotient, $A/(M) \simeq \prod_i A/(m_i)$ ; l'inverse est $(a_i)_i \mapsto \sum_i a_ie_i \bmod M$.

**Étape 3 : la réciproque dans $\mathbb{Z}$ (point 3).** Si $m \wedge n = 1$, c'est le point 2. Sinon, $d = m \wedge n > 1$ et $\ell = \frac{mn}{d} < mn$ est un multiple commun de $m$ et de $n$ : tout élément $(x, y)$ de $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ vérifie $\ell(x, y) = 0$. Ce groupe n'a donc pas d'élément d'ordre $mn$, contrairement à $\mathbb{Z}/mn\mathbb{Z}$.

**Deux applications.**

*Dans $\mathbb{Z}$.* Cherchons $x \equiv 2 \pmod 7$ et $x \equiv 5 \pmod{11}$. On a $2 \times 11 - 3 \times 7 = 1$, donc $e_1 = 22$, $e_2 = -21$, et $x \equiv 2 \times 22 - 5 \times 21 = -61 \equiv 16 \pmod{77}$.

*Dans $K[X]$.* Soit $x_1, \dots, x_s \in K$ distincts et $m_i = X - x_i$. Les $m_i$ sont deux à deux premiers entre eux et $P \equiv P(x_i) \pmod{X - x_i}$. Ici $M_i(x_i) \neq 0$ et l'on peut prendre $e_i = \frac{M_i}{M_i(x_i)} = \prod_{j \neq i} \frac{X - x_j}{x_i - x_j}$ : le théorème chinois est alors le théorème d'**interpolation de Lagrange**. Avec $m_i = (X - x_i)^{k_i}$, on obtient l'interpolation de Hermite, où l'on impose aussi des dérivées (en caractéristique nulle). $\blacksquare$`,
        tips: [
          r`Mettre en avant l'aspect effectif : le calcul des $e_i$ est fait une fois pour toutes et sert pour tous les seconds membres.`,
          r`Avec $s$ grand, on peut aussi résoudre les congruences une par une, ce qui limite la taille des nombres manipulés.`,
          r`Question naturelle : où sert l'hypothèse « principal » ? Elle donne la relation de Bézout. Dans $\mathbb{Z}[X]$, $2$ et $X$ sont premiers entre eux, mais aucun polynôme n'est congru à $1$ modulo $2$ et à $0$ modulo $X$.`
        ]
      },
      {
        title: r`Algorithme d'Euclide étendu : correction, taille des coefficients et théorème de Lamé`,
        lessons: agregLecons([142], [107, 305]),
        statement: r`Soit $a > b \geq 1$ deux entiers. On pose $r_0 = a$, $r_1 = b$ et, tant que $r_k \neq 0$, on effectue la division $r_{k-1} = q_kr_k + r_{k+1}$ avec $0 \leq r_{k+1} < r_k$. Soit $n$ le nombre de divisions, de sorte que $r_n \neq 0$ et $r_{n+1} = 0$. On définit $(u_0, v_0) = (1, 0)$, $(u_1, v_1) = (0, 1)$ et $u_{k+1} = u_{k-1} - q_ku_k$, $v_{k+1} = v_{k-1} - q_kv_k$.
**1.** $r_n = a \wedge b$ et $r_k = au_k + bv_k$ pour tout $k$. En particulier $a \wedge b = au_n + bv_n$.
**2.** Avec $d = a \wedge b$, on a $|u_n| \leq \dfrac{b}{2d}$ et $|v_n| \leq \dfrac{a}{2d}$.
**3. (Lamé)** Si $(F_k)$ est la suite de Fibonacci ($F_1 = F_2 = 1$), alors $a \geq F_{n+2}$ et $b \geq F_{n+1}$. Le nombre de divisions est au plus cinq fois le nombre de chiffres décimaux de $b$.`,
        proof: r`:::idee
On suit trois suites à la fois : les restes, qui donnent le PGCD, et les coefficients $u_k$, $v_k$, dont les signes alternent. Lues à l'envers, les mêmes relations minorent $a$ et $b$ par des nombres de Fibonacci.
:::

L'algorithme se termine, car $(r_k)_{k \geq 1}$ est une suite strictement décroissante d'entiers naturels.

**Étape 1 : correction (point 1).** De $r_{k-1} = q_kr_k + r_{k+1}$, on déduit que les diviseurs communs de $r_{k-1}$ et $r_k$ sont ceux de $r_k$ et $r_{k+1}$. Donc $a \wedge b = r_n \wedge r_{n+1} = r_n \wedge 0 = r_n$. L'égalité $r_k = au_k + bv_k$ est vraie pour $k = 0$ et $k = 1$. Si elle l'est aux rangs $k - 1$ et $k$, alors
$$r_{k+1} = r_{k-1} - q_kr_k = a(u_{k-1} - q_ku_k) + b(v_{k-1} - q_kv_k) = au_{k+1} + bv_{k+1}.$$

**Étape 2 : taille des coefficients (point 2).** Posons $\delta_k = u_kv_{k+1} - u_{k+1}v_k$. On a $\delta_0 = 1$ et, en remplaçant $u_{k+1}$ et $v_{k+1}$ par leur expression, $\delta_k = u_kv_{k-1} - u_{k-1}v_k = -\delta_{k-1}$. Donc $\delta_n = \pm 1$, et $u_{n+1}$ et $v_{n+1}$ sont premiers entre eux.

Écrivons $a = da'$ et $b = db'$ avec $a' \wedge b' = 1$. Comme $0 = r_{n+1} = au_{n+1} + bv_{n+1}$, on a $a'u_{n+1} = -b'v_{n+1}$. D'après le théorème de Gauss, $b'$ divise $u_{n+1}$ et $u_{n+1}$ divise $b'$. Donc $|u_{n+1}| = b'$ et, de même, $|v_{n+1}| = a'$.

Par récurrence, $(-1)^ku_k \geq 0$ et $(-1)^{k+1}v_k \geq 0$ : les termes $u_{k-1}$ et $-q_ku_k$ ont le même signe (au sens large), donc
$$|u_{k+1}| = |u_{k-1}| + q_k|u_k| \quad \text{et} \quad |v_{k+1}| = |v_{k-1}| + q_k|v_k|.$$
Enfin $q_n \geq 2$, car $r_{n-1} = q_nr_n$ et $r_{n-1} > r_n$ (pour $n = 1$, c'est l'hypothèse $a > b$). Donc $b' = |u_{n+1}| \geq 2|u_n|$ et $a' = |v_{n+1}| \geq 2|v_n|$, ce qui donne les deux majorations.

**Étape 3 : théorème de Lamé (point 3).** Montrons par récurrence descendante que $r_k \geq F_{n+2-k}$ pour $0 \leq k \leq n$. On a $r_n \geq 1 = F_2$ et $r_{n-1} \geq r_n + 1 \geq 2 = F_3$. Si l'inégalité est vraie aux rangs $k$ et $k + 1$, avec $1 \leq k \leq n-1$, alors, comme $q_k \geq 1$,
$$r_{k-1} \geq r_k + r_{k+1} \geq F_{n+2-k} + F_{n+1-k} = F_{n+3-k}.$$
Pour $k = 0$ et $k = 1$, on obtient $a \geq F_{n+2}$ et $b \geq F_{n+1}$.

Soit $\phi = \frac{1 + \sqrt 5}{2}$, qui vérifie $\phi^2 = \phi + 1$. Une récurrence immédiate donne $F_{k+2} \geq \phi^k$ pour $k \geq 0$, car $F_2 = 1$, $F_3 = 2 \geq \phi$ et $\phi^{k} = \phi^{k-1} + \phi^{k-2}$. Donc $b \geq \phi^{n-1}$. Si $b$ a $s$ chiffres décimaux, $\phi^{n-1} \leq b < 10^s$. Or $\phi^5 = 5\phi + 3 > 11 > 10$, donc $10^s < \phi^{5s}$ et $n - 1 < 5s$, c'est-à-dire $n \leq 5s$. $\blacksquare$`,
        tips: [
          r`Les bornes de Lamé sont optimales : pour $a = F_{n+2}$ et $b = F_{n+1}$, tous les quotients valent $1$, sauf le dernier qui vaut $2$, et l'algorithme fait exactement $n$ divisions.`,
          r`L'intérêt pratique du point 2 : les coefficients de Bézout calculés ne dépassent jamais la taille des données, sans réduction supplémentaire.`,
          r`Montrer l'exécution sur un exemple court, par exemple $a = 96$ et $b = 35$, puis en déduire l'inverse de $35$ modulo $96$, qui est $11$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Dans un anneau principal, tout idéal premier non nul est maximal. (externe)`, v: true, a: r`Soit $(p)$ premier non nul et $(p) \subset (a)$. Alors $p = ab$, donc $a \in (p)$ ou $b \in (p)$. Dans le premier cas, $(a) = (p)$. Dans le second, $b = pc$, d'où $p = apc$, puis $ac = 1$ par intégrité, et $(a) = A$. L'hypothèse « non nul » est nécessaire : $(0)$ est premier et non maximal dans $\mathbb{Z}$.` },
      { q: r`Un sous-anneau d'un anneau principal est principal.`, v: false, a: r`$\mathbb{Z}[X]$ est un sous-anneau de $\mathbb{Q}[X]$, qui est principal. Pourtant l'idéal $(2, X)$ de $\mathbb{Z}[X]$ n'est pas principal : un générateur diviserait $2$ et $X$, donc vaudrait $\pm 1$, alors que les éléments de $(2, X)$ ont un terme constant pair.` },
      { q: r`Tout anneau intègre fini est un corps.`, v: true, a: r`Soit $a \neq 0$. L'application $x \mapsto ax$ est injective par intégrité, donc surjective car l'anneau est fini. Il existe donc $x$ tel que $ax = 1$.` },
      { q: r`Si $a^{n-1} \equiv 1 \pmod n$ pour tout entier $a$ premier avec $n$, et si $n \geq 2$, alors $n$ est premier.`, v: false, a: r`$n = 561 = 3 \times 11 \times 17$ est un contre-exemple. Les entiers $2$, $10$ et $16$ divisent $560$ ; si $a \wedge 561 = 1$, le théorème de Fermat donne $a^{560} \equiv 1$ modulo $3$, $11$ et $17$, donc modulo $561$.` },
      { q: r`Un entier de Gauss dont la norme est un nombre premier est irréductible.`, v: true, a: r`Si $z = uv$, alors $N(u)N(v) = N(z)$ est premier, donc $N(u) = 1$ ou $N(v) = 1$ : l'un des facteurs est inversible. La réciproque est fausse : $3$ est irréductible et $N(3) = 9$.` },
      { q: r`Pour tous $m, n \geq 1$, $\varphi(mn) = \varphi(m)\varphi(n)$.`, v: false, a: r`$\varphi(4) = 2$ alors que $\varphi(2)^2 = 1$. L'égalité est vraie si $m \wedge n = 1$. En général, $\varphi(mn) = \varphi(m)\varphi(n)\dfrac{d}{\varphi(d)}$ avec $d = m \wedge n$ : elle est donc vraie **seulement** si $d = 1$.` },
      { q: r`L'équation $x^2 = 1$ peut avoir plus de deux solutions dans $\mathbb{Z}/n\mathbb{Z}$.`, v: true, a: r`Dans $\mathbb{Z}/8\mathbb{Z}$, $1, 3, 5, 7$ sont quatre solutions. Un polynôme de degré $d$ a au plus $d$ racines dans un anneau **intègre** ; $\mathbb{Z}/8\mathbb{Z}$ ne l'est pas.` }
    ],
    traps: [
      r`Écrire une relation de Bézout dans un anneau factoriel quelconque. Elle caractérise les éléments premiers entre eux dans un anneau principal, pas dans $\mathbb{Z}[X]$ ni dans $K[X ; Y]$.`,
      r`Confondre « $a$ ne divise pas $n$ » et « $a$ est premier avec $n$ » : $6$ ne divise pas $9$, et pourtant $6 \wedge 9 = 3$.`,
      r`Simplifier une congruence sans toucher au module : $6x \equiv 6 \pmod 9$ équivaut à $x \equiv 1 \pmod 3$, et non à $x \equiv 1 \pmod 9$.`,
      r`Invoquer le théorème d'Euler pour tous les messages dans la preuve de RSA : il suppose $m \wedge n = 1$. On raisonne modulo $p$, puis modulo $q$.`,
      r`Présenter des algorithmes de PGCD en parlant d'anneaux principaux ou factoriels : l'existence du PGCD vaut dans ce cadre, mais l'algorithme demande une division euclidienne.`
    ],
    juryQuestions: [
      { q: r`Calculer l'inverse de $35$ dans $\mathbb{Z}/96\mathbb{Z}$.`, a: r`Euclide : $96 = 2 \times 35 + 26$, $35 = 26 + 9$, $26 = 2 \times 9 + 8$, $9 = 8 + 1$. En remontant : $1 = 9 - 8 = 3 \times 9 - 26 = 3 \times 35 - 4 \times 26 = 11 \times 35 - 4 \times 96$. L'inverse est $11$. Contrôle : $35 \times 11 = 385 = 4 \times 96 + 1$.` },
      { q: r`Combien l'équation $x^2 = 1$ a-t-elle de solutions dans $\mathbb{Z}/n\mathbb{Z}$ ?`, a: r`Par le théorème chinois, on multiplie les nombres de solutions modulo chaque $p^\alpha$. Pour $p$ impair, il y en a $2$ (groupe cyclique d'ordre pair). Pour $2^\alpha$ : $1$ si $\alpha = 1$, $2$ si $\alpha = 2$, $4$ si $\alpha \geq 3$. Pour $n = 105$, on trouve $2^3 = 8$.` },
      { q: r`Exhiber un idéal non principal de $\mathbb{Z}[i\sqrt 5]$.`, a: r`$I = (2, 1 + i\sqrt 5)$. Si $I = (z)$, alors $N(z)$ divise $N(2) = 4$ et $N(1 + i\sqrt 5) = 6$, donc $N(z) \in \{1, 2\}$. La valeur $2$ n'est pas atteinte par $a^2 + 5b^2$, et $N(z) = 1$ donnerait $1 \in I$. Or tout élément $a + ib\sqrt 5$ de $I$ vérifie $a \equiv b \pmod 2$ : contradiction.` },
      { q: r`Combien y a-t-il de morphismes de groupes de $\mathbb{Z}/12\mathbb{Z}$ dans $\mathbb{Z}/18\mathbb{Z}$ ? Et de morphismes d'anneaux ?`, a: r`Un morphisme de groupes est déterminé par l'image $y$ de $\bar 1$, avec la seule condition $12y = 0$ : il y a $12 \wedge 18 = 6$ choix. Un morphisme d'anneaux (unitaires) envoie $\bar 1$ sur $\bar 1$, ce qui exigerait que $18$ divise $12$ : il n'y en a aucun.` },
      { q: r`Pourquoi la connaissance de $n = pq$ et de $\varphi(n)$ permet-elle de factoriser $n$ ?`, a: r`On a $p + q = n + 1 - \varphi(n)$ : $p$ et $q$ sont les racines de $X^2 - (n + 1 - \varphi(n))X + n$. Dans RSA, calculer $\varphi(n)$ est donc aussi difficile que factoriser $n$.` },
      { q: r`Quels sont les inversibles et les idéaux de l'anneau $\mathbb{D}$ des nombres décimaux ?`, a: r`Les inversibles sont les $\pm 2^a5^b$ avec $a, b \in \mathbb{Z}$. Tout idéal $I$ est engendré par un générateur de $I \cap \mathbb{Z}$ : si $x \in I$, alors $10^kx \in I \cap \mathbb{Z}$ pour un certain $k$. L'anneau $\mathbb{D}$ est donc principal, et chaque idéal non nul a un unique générateur entier strictement positif premier avec $10$.` },
      { q: r`L'écriture décimale de $\frac{1}{p}$, pour $p$ premier différent de $2$ et de $5$, a-t-elle toujours une période de longueur $p - 1$ ?`, a: r`Non. La longueur est l'ordre de $10$ modulo $p$ : elle divise $p - 1$. Elle vaut $p - 1$ pour $p = 7$, mais $1$ pour $p = 3$, $2$ pour $p = 11$ et $6$ pour $p = 13$.` }
    ],
    recap: [
      r`$I$ est premier si et seulement si $A/I$ est intègre, maximal si et seulement si $A/I$ est un corps (externe).`,
      r`Théorème chinois : si $m \wedge n = 1$, $\mathbb{Z}/mn\mathbb{Z} \simeq \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ ; sinon, le système est compatible si et seulement si $m \wedge n$ divise $a - b$.`,
      r`Euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel $\Rightarrow$ intègre, sans aucune réciproque.`,
      r`$\bar a$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $a \wedge n = 1$ ; $\mathbb{Z}/n\mathbb{Z}$ est un corps si et seulement si $n$ est premier.`,
      r`Euler : $a^{\varphi(n)} \equiv 1 \pmod n$ si $a \wedge n = 1$ ; $(\mathbb{Z}/p^\alpha\mathbb{Z})^\times$ est cyclique pour $p$ impair.`,
      r`Un réel est rationnel si et seulement si son écriture décimale est périodique à partir d'un certain rang ; la période est l'ordre de $10$.`,
      r`$n$ est somme de deux carrés si et seulement si $v_p(n)$ est pair pour tout $p \equiv 3 \pmod 4$.`,
      r`RSA : $m^{ed} \equiv m \pmod{pq}$ pour tout $m$, par Fermat modulo $p$ et modulo $q$.`
    ],
    flashcards: [
      { q: r`Lire sur $A/I$ que $I$ est premier, puis maximal ? (externe)`, a: r`$I$ est premier si et seulement si $A/I$ est intègre ; $I$ est maximal si et seulement si $A/I$ est un corps. Donc maximal entraîne premier.` },
      { q: r`Condition d'existence d'une solution au système $x \equiv a \pmod m$, $x \equiv b \pmod n$ ?`, a: r`$m \wedge n$ divise $a - b$. Les solutions forment alors une classe modulo $m \vee n$.` },
      { q: r`Un anneau factoriel non principal ? (externe)`, a: r`$\mathbb{Z}[X]$ : l'idéal $(2, X)$ n'est pas principal. Ou $K[X ; Y]$, avec l'idéal $(X, Y)$.` },
      { q: r`Un anneau intègre non factoriel ? (externe)`, a: r`$\mathbb{Z}[i\sqrt 5]$, car $6 = 2 \times 3 = (1 + i\sqrt 5)(1 - i\sqrt 5)$ avec quatre facteurs irréductibles et des inversibles réduits à $\pm 1$.` },
      { q: r`Nombre de solutions de $ax = b$ dans $\mathbb{Z}/n\mathbb{Z}$ ?`, a: r`Avec $d = a \wedge n$ : $d$ solutions si $d$ divise $b$, aucune sinon.` },
      { q: r`Pour quels $n$ le groupe $(\mathbb{Z}/n\mathbb{Z})^\times$ est-il cyclique ?`, a: r`$n = 1, 2, 4, p^\alpha, 2p^\alpha$ avec $p$ premier impair et $\alpha \geq 1$.` },
      { q: r`Structure de $(\mathbb{Z}/2^\alpha\mathbb{Z})^\times$ pour $\alpha \geq 2$ ?`, a: r`$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2^{\alpha-2}\mathbb{Z}$, engendré par $-1$ et $5$.` },
      { q: 'Quels entiers sont sommes de deux carrés ?', a: r`Les $n \geq 1$ tels que $v_p(n)$ soit pair pour tout nombre premier $p \equiv 3 \pmod 4$ (et $0$).` },
      { q: r`Irréductibles de $\mathbb{Z}[i]$ ?`, a: r`À un inversible près : $1 + i$, les nombres premiers $p \equiv 3 \pmod 4$, et les $a \pm ib$ avec $a^2 + b^2 = p$ premier, $p \equiv 1 \pmod 4$.` },
      { q: r`Pourquoi le déchiffrement RSA est-il correct pour tout message ?`, a: r`Parce que $m^{ed} \equiv m$ modulo $p$ et modulo $q$ (cas $p \mid m$ compris), donc modulo $pq$ puisque $p \neq q$.` },
      { q: r`Longueur de la période de $\frac{a}{b}$ irréductible, avec $b \wedge 10 = 1$ ?`, a: r`L'ordre de $10$ dans $(\mathbb{Z}/b\mathbb{Z})^\times$. Elle divise $\varphi(b)$.` },
      { q: r`Les deux conditions pour qu'une fonction récursive se termine ?`, a: r`Un cas de base sans appel, et une quantité entière positive qui diminue strictement à chaque appel.` }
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
    X(1, 1, 'Calcul d\'une indicatrice d\'Euler', 'Utiliser l\'indicatrice d\'Euler',
      r`Combien l'anneau $\mathbb{Z}/720\mathbb{Z}$ a-t-il d'éléments inversibles ?`, '192',
      r`Commencez par décomposer $720$ en produit de facteurs premiers.`,
      r`$720 = 2^4 \times 3^2 \times 5$, et $\varphi(p^\alpha) = p^{\alpha-1}(p - 1)$.`,
      r`$720 = 2^4 \times 3^2 \times 5$. L'indicatrice est multiplicative sur les facteurs premiers entre eux : $\varphi(720) = 2^3 \times (3 \times 2) \times 4 = 8 \times 6 \times 4 =$ **192**.`),
    Q(2, 1, 'Reconnaître un idéal maximal (externe)', 'Lire un idéal sur le quotient',
      r`Lequel de ces idéaux de $\mathbb{Z}[X]$ est maximal ?`,
      [r`$(3, X)$`, r`$(X)$`, r`$(3)$`, r`$(X^2 + 1)$`], 0,
      r`Déterminez chaque anneau quotient.`,
      r`Un idéal est maximal si et seulement si le quotient est un corps.`,
      r`$\mathbb{Z}[X]/(3, X) \simeq \mathbb{Z}/3\mathbb{Z}$ est un corps : $(3, X)$ est maximal. Les autres quotients sont $\mathbb{Z}$, $(\mathbb{Z}/3\mathbb{Z})[X]$ et $\mathbb{Z}[i]$ : ils sont intègres mais ne sont pas des corps, donc ces idéaux sont premiers et non maximaux.`),
    X(3, 1, 'Grande puissance modulo 15', 'Calculer dans Z/nZ',
      r`Quel est le reste de la division euclidienne de $7^{2026}$ par $15$ ?`, '4',
      r`Cherchez une petite puissance de $7$ congrue à $1$ modulo $15$.`,
      r`$7^2 = 49 \equiv 4$, donc $7^4 \equiv 16 \equiv 1 \pmod{15}$.`,
      r`$7^2 \equiv 4$ et $7^4 \equiv 16 \equiv 1 \pmod{15}$. Or $2026 = 4 \times 506 + 2$, donc $7^{2026} \equiv 7^2 \equiv 4 \pmod{15}$. Le reste est **4**.`),
    X(4, 2, 'Système à modules non premiers entre eux', 'Résoudre un système de congruences',
      r`Quel est le plus petit entier naturel $x$ tel que $x \equiv 4 \pmod 9$ et $x \equiv 7 \pmod{12}$ ?`, '31',
      r`Vérifiez d'abord que le système est compatible, puis écrivez $x = 4 + 9k$.`,
      r`$9k \equiv 3 \pmod{12}$ se simplifie en $3k \equiv 1 \pmod 4$.`,
      r`$9 \wedge 12 = 3$ divise $7 - 4$ : le système a des solutions, uniques modulo $9 \vee 12 = 36$. Avec $x = 4 + 9k$, il vient $9k \equiv 3 \pmod{12}$, donc $3k \equiv 1 \pmod 4$ et $k \equiv 3 \pmod 4$. La plus petite solution est $4 + 27 =$ **31**.`),
    X(5, 2, 'Racines carrées de l\'unité', 'Utiliser le théorème chinois',
      r`Combien l'équation $x^2 = 1$ a-t-elle de solutions dans $\mathbb{Z}/840\mathbb{Z}$ ?`, '32',
      r`Décomposez $840$ et appliquez le théorème chinois.`,
      r`Traitez à part le facteur $8$ : combien l'équation a-t-elle de solutions dans $\mathbb{Z}/8\mathbb{Z}$ ?`,
      r`$840 = 8 \times 3 \times 5 \times 7$. L'équation a $4$ solutions modulo $8$ (les classes de $1, 3, 5, 7$) et $2$ solutions modulo chacun des nombres premiers $3$, $5$ et $7$. Le théorème chinois donne $4 \times 2^3 =$ **32** solutions.`),
    Q(6, 2, 'Irréductible mais non premier (externe)', 'Distinguer irréductible et premier',
      r`Dans lequel de ces anneaux l'élément $2$ est-il irréductible sans que l'idéal $(2)$ soit premier ?`,
      [r`$\mathbb{Z}[i\sqrt 5]$`, r`$\mathbb{Z}$`, r`$\mathbb{Z}[i]$`, r`$\mathbb{Z}[i\sqrt 2]$`], 0,
      r`Dans un anneau principal, irréductible et premier sont équivalents.`,
      r`Trois de ces anneaux sont euclidiens. Pour deux d'entre eux, $2$ est un carré à un inversible près.`,
      r`Les trois autres anneaux sont euclidiens, donc un irréductible y engendre un idéal premier : ils sont exclus. (Dans $\mathbb{Z}[i]$, $2 = -i(1+i)^2$ et dans $\mathbb{Z}[i\sqrt 2]$, $2 = -(i\sqrt 2)^2$ : $2$ n'y est même pas irréductible.) Dans $\mathbb{Z}[i\sqrt 5]$, $2$ est irréductible, car la norme $a^2 + 5b^2$ ne prend pas la valeur $2$ ; mais $2$ divise $(1 + i\sqrt 5)(1 - i\sqrt 5) = 6$ sans diviser l'un des facteurs.`),
    X(7, 3, 'Exposant optimal dans le théorème d\'Euler', 'Déterminer la structure du groupe des inversibles',
      r`Quel est le plus petit entier $k \geq 1$ tel que $a^k \equiv 1 \pmod{1001}$ pour **tout** entier $a$ premier avec $1001$ ?`, '60',
      r`$1001 = 7 \times 11 \times 13$ : décrivez le groupe des inversibles comme un produit de groupes cycliques.`,
      r`L'exposant d'un produit de groupes est le PPCM des exposants.`,
      r`$(\mathbb{Z}/1001\mathbb{Z})^\times \simeq \mathbb{Z}/6\mathbb{Z} \times \mathbb{Z}/10\mathbb{Z} \times \mathbb{Z}/12\mathbb{Z}$, car le groupe des inversibles de $\mathbb{Z}/p\mathbb{Z}$ est cyclique. L'exposant est $6 \vee 10 \vee 12 =$ **60**, alors que $\varphi(1001) = 720$.`),
    X(8, 3, 'Nombre de représentations comme somme de deux carrés', 'Exploiter les entiers de Gauss',
      r`Combien y a-t-il de couples $(a, b) \in \mathbb{Z}^2$ tels que $a^2 + b^2 = 325$ ?`, '24',
      r`Il s'agit de compter les entiers de Gauss de norme $325 = 5^2 \times 13$.`,
      r`Écrivez $5 = \pi\bar\pi$ et $13 = \rho\bar\rho$ dans $\mathbb{Z}[i]$, puis comptez les $z$ tels que $N(z) = 5^2 \times 13$ à l'aide de l'unicité de la décomposition.`,
      r`Un élément $z$ de norme $5^2 \times 13$ s'écrit de façon unique $z = \varepsilon\,\pi^{k}\bar\pi^{2-k}\rho^{l}\bar\rho^{1-l}$, avec $\pi = 2 + i$, $\rho = 3 + 2i$, $\varepsilon$ inversible, $0 \leq k \leq 2$ et $0 \leq l \leq 1$. Il y a $4 \times 3 \times 2 =$ **24** possibilités : elles proviennent de $325 = 1^2 + 18^2 = 6^2 + 17^2 = 10^2 + 15^2$, aux signes et à l'ordre près.`),
    Q(9, 3, 'Groupe des inversibles cyclique', 'Déterminer la structure du groupe des inversibles',
      r`Pour lequel de ces entiers $n$ le groupe $(\mathbb{Z}/n\mathbb{Z})^\times$ est-il cyclique ?`,
      [r`$n = 50$`, r`$n = 8$`, r`$n = 15$`, r`$n = 12$`], 0,
      r`Un groupe cyclique d'ordre pair possède un seul élément d'ordre $2$.`,
      r`Comptez les solutions de $x^2 = 1$, ou utilisez le théorème chinois.`,
      r`$(\mathbb{Z}/50\mathbb{Z})^\times \simeq (\mathbb{Z}/2\mathbb{Z})^\times \times (\mathbb{Z}/25\mathbb{Z})^\times \simeq (\mathbb{Z}/25\mathbb{Z})^\times$ est cyclique d'ordre $20$, car $25$ est une puissance d'un nombre premier impair. Les trois autres groupes ont plusieurs éléments d'ordre $2$ : $3, 5, 7$ modulo $8$ ; $4, 11, 14$ modulo $15$ ; $5, 7, 11$ modulo $12$.`),
    X(10, 4, 'Pire cas de l\'algorithme d\'Euclide', 'Évaluer le coût de l\'algorithme d\'Euclide',
      r`On applique l'algorithme d'Euclide à deux entiers $a > b \geq 1$ avec $b < 1000$. Quel est le nombre maximal de divisions euclidiennes effectuées, y compris la dernière, de reste nul ?`, '15',
      r`Quels sont les plus petits entiers qui demandent $n$ divisions ?`,
      r`S'il y a $n$ divisions, alors $b \geq F_{n+1}$, où $F_1 = F_2 = 1$. On a $F_{16} = 987$ et $F_{17} = 1597$.`,
      r`Le théorème de Lamé donne $b \geq F_{n+1}$. Comme $b < 1000 < F_{17} = 1597$, on a $n + 1 \leq 16$, donc $n \leq 15$. La valeur est atteinte pour $a = F_{17} = 1597$ et $b = F_{16} = 987$. Le maximum est **15**.`),
    X(11, 4, 'Idéaux d\'un quotient de l\'anneau des entiers de Gauss', 'Exploiter les entiers de Gauss',
      r`Combien l'anneau $\mathbb{Z}[i]/(10)$ a-t-il d'idéaux ?`, '12',
      r`Les idéaux du quotient correspondent aux idéaux de $\mathbb{Z}[i]$ qui contiennent $10$.`,
      r`$\mathbb{Z}[i]$ est principal : comptez les diviseurs de $10$ à un inversible près, après l'avoir décomposé en irréductibles.`,
      r`Les idéaux de $\mathbb{Z}[i]/(10)$ correspondent aux idéaux $(z)$ avec $z$ diviseur de $10$, à un inversible près. Or $10 = -i(1 + i)^2(2 + i)(2 - i)$, où $1 + i$, $2 + i$ et $2 - i$ sont irréductibles et deux à deux non associés. Il y a donc $3 \times 2 \times 2 =$ **12** diviseurs à un inversible près.`),
    X(12, 4, 'Nombres de Carmichael multiples de 91', 'Étudier un test de primalité',
      r`Un entier composé $n$ est un nombre de Carmichael si et seulement s'il est sans facteur carré et si $p - 1$ divise $n - 1$ pour tout diviseur premier $p$ de $n$. Combien y a-t-il de nombres premiers $p > 13$ tels que $7 \times 13 \times p$ soit un nombre de Carmichael ?`, '2',
      r`Écrivez les trois conditions de divisibilité. Laquelle ne laisse qu'un nombre fini de candidats ?`,
      r`$p - 1$ divise $91p - 1 = 91(p - 1) + 90$, donc $p - 1$ divise $90$.`,
      r`$p - 1$ divise $91p - 1 = 91(p-1) + 90$, donc $p - 1$ divise $90$ : avec $p > 13$ premier, $p \in \{19, 31\}$ (les autres diviseurs de $90$ donnent $16$, $46$ et $91$, composés). Il faut aussi $6 \mid 13p - 1$, soit $p \equiv 1 \pmod 6$, et $12 \mid 7p - 1$, soit $p \equiv 7 \pmod{12}$. Les deux candidats conviennent : $1729$ et $2821$. La réponse est **2**.`),
    X(13, 2, 'Deux cycles d\'un calendrier', 'Résoudre un système de congruences',
      r`Un calendrier numérote les jours selon deux cycles indépendants, l'un de $260$ jours, l'autre de $365$ jours. Aujourd'hui, les deux cycles sont à leur jour $0$. Dans combien de jours, au minimum, le premier cycle sera-t-il à son jour $0$ et le second à son jour $5$ ?`, '17160',
      r`Traduisez par le système $x \equiv 0 \pmod{260}$ et $x \equiv 5 \pmod{365}$. Est-il compatible ?`,
      r`Écrivez $x = 260k$. La seconde congruence se simplifie en $52k \equiv 1 \pmod{73}$.`,
      r`$260 \wedge 365 = 5$ divise $5 - 0$ : le système est compatible, et sa solution est unique modulo $260 \vee 365 = 18\,980$. Avec $x = 260k$, on obtient $260k \equiv 5 \pmod{365}$, soit $52k \equiv 1 \pmod{73}$.

L'algorithme d'Euclide donne $5 \times 73 - 7 \times 52 = 1$, donc $k \equiv -7 \equiv 66 \pmod{73}$ et $x = 260 \times 66 =$ **17160**. Contrôle : $17\,160 = 365 \times 47 + 5$.`),
    X(14, 3, 'Longueur d\'une période décimale', 'Relier écriture décimale et ordre d\'un élément',
      r`Quelle est la longueur de la plus petite période de l'écriture décimale de $\dfrac{1}{2870}$ ?`, '30',
      r`$2870 = 10 \times 287$. Que change la multiplication par $10$ à la période ?`,
      r`$287 = 7 \times 41$. Déterminez l'ordre de $10$ modulo $7$, puis modulo $41$ (calculez $10^5$).`,
      r`$2870 = 2 \times 5 \times 7 \times 41$. Le facteur $10$ ne fait que décaler la virgule : la période est l'ordre de $10$ modulo $287$.

• Modulo $7$ : $10 \equiv 3$, d'ordre $6$.
• Modulo $41$ : $10^2 \equiv 18$, $10^4 \equiv 324 \equiv 37 \equiv -4$, $10^5 \equiv -40 \equiv 1$. L'ordre divise $5$ et n'est pas $1$ : il vaut $5$.

D'après le théorème chinois, l'ordre modulo $287$ est $6 \vee 5 =$ **30**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-05-ds-01', title: 'Vrai ou faux justifié : anneaux et arithmétique', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Pour $n \geq 2$ et $a, b \in \mathbb{Z}$, si $a^2 \equiv b^2 \pmod n$, alors $a \equiv b \pmod n$ ou $a \equiv -b \pmod n$.
2. Pour tout $n \geq 1$, $\displaystyle\sum_{d \mid n} \varphi(d) = n$.
3. L'anneau $\mathbb{D} = \left\{\frac{a}{10^k} : a \in \mathbb{Z}, k \in \mathbb{N}\right\}$ des nombres décimaux est principal.
4. Les groupes additifs $\mathbb{Z}/12\mathbb{Z} \times \mathbb{Z}/18\mathbb{Z}$ et $\mathbb{Z}/6\mathbb{Z} \times \mathbb{Z}/36\mathbb{Z}$ sont isomorphes.
5. Si $p$ est un nombre premier congru à $3$ modulo $4$, l'anneau $\mathbb{Z}[i]/(p)$ est un corps à $p^2$ éléments.
6. Il existe un morphisme d'anneaux de $\mathbb{Z}[i]$ dans $\mathbb{Z}/7\mathbb{Z}$.`,
      solution: r`**1. Faux.** Modulo $8$ : $1^2 \equiv 3^2$, mais $3 \not\equiv \pm 1 \pmod 8$. (C'est vrai si $n$ est premier, car $\mathbb{Z}/n\mathbb{Z}$ est alors intègre.)

**2. Vrai.** Pour $1 \leq k \leq n$, posons $\delta = k \wedge n$. Le nombre de $k$ tels que $k \wedge n = \delta$ est le nombre d'entiers $k' \in \left\{1, \dots, \frac{n}{\delta}\right\}$ premiers avec $\frac{n}{\delta}$, soit $\varphi\left(\frac{n}{\delta}\right)$. En sommant sur les diviseurs $\delta$ de $n$, on obtient $n = \sum_{\delta \mid n} \varphi\left(\frac{n}{\delta}\right) = \sum_{d \mid n} \varphi(d)$.

**3. Vrai.** $\mathbb{D}$ est intègre, car contenu dans $\mathbb{Q}$. Soit $I$ un idéal de $\mathbb{D}$. L'ensemble $I \cap \mathbb{Z}$ est un idéal de $\mathbb{Z}$, donc de la forme $a\mathbb{Z}$, et $a\mathbb{D} \subset I$. Réciproquement, si $x \in I$, il existe $k$ tel que $10^kx \in \mathbb{Z}$ ; alors $10^kx \in I \cap \mathbb{Z} = a\mathbb{Z}$, donc $x = \frac{am}{10^k} \in a\mathbb{D}$. Ainsi $I = a\mathbb{D}$.

**4. Vrai.** Le théorème chinois donne $\mathbb{Z}/12\mathbb{Z} \times \mathbb{Z}/18\mathbb{Z} \simeq (\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}) \times (\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/9\mathbb{Z})$ et $\mathbb{Z}/6\mathbb{Z} \times \mathbb{Z}/36\mathbb{Z} \simeq (\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}) \times (\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/9\mathbb{Z})$. Ce sont les mêmes facteurs, à l'ordre près.

**5. Vrai.** Le groupe additif $\mathbb{Z}[i]/(p)$ est isomorphe à $(\mathbb{Z}/p\mathbb{Z})^2$ : il a $p^2$ éléments. L'élément $p$ est irréductible dans $\mathbb{Z}[i]$ : il n'est pas inversible et, si $p = zw$ avec $z, w$ non inversibles, alors $N(z) = p$ serait une somme de deux carrés, impossible pour $p \equiv 3 \pmod 4$. L'anneau $\mathbb{Z}[i]$ est principal, donc le quotient par l'idéal engendré par un irréductible est un corps : si $z \notin (p)$, alors $z \wedge p = 1$, et une relation de Bézout $zu + pv = 1$ fournit l'inverse de $z$ modulo $p$.

**6. Faux.** Un tel morphisme $f$ vérifierait $f(i)^2 = f(-1) = -\bar 1$. Or les carrés de $\mathbb{Z}/7\mathbb{Z}$ sont $0, 1, 2, 4$, et $-1 = 6$ n'en est pas un.`
    },
    {
      id: 'agreg-05-ds-02', title: 'Nombres de Carmichael et test de Fermat', difficulty: 3, points: 9,
      statement: r`On dit qu'un entier composé $n \geq 4$ est un **nombre de Carmichael** si $a^n \equiv a \pmod n$ pour tout $a \in \mathbb{Z}$. On admet que, pour $p$ premier, le groupe $(\mathbb{Z}/p\mathbb{Z})^\times$ est cyclique.

1. **Critère de Korselt.** Soit $n \geq 4$ composé.
a) On suppose que $n$ est un nombre de Carmichael. Montrer que $n$ est sans facteur carré.
b) Montrer de plus que $p - 1$ divise $n - 1$ pour tout diviseur premier $p$ de $n$.
c) Démontrer la réciproque.
2. Montrer qu'un nombre de Carmichael est impair et possède au moins trois facteurs premiers.
3. Soit $k \geq 1$ tel que $6k + 1$, $12k + 1$ et $18k + 1$ soient premiers. Montrer que leur produit est un nombre de Carmichael. Donner un exemple.
4. Soit $n$ composé qui n'est pas un nombre de Carmichael.
a) Montrer qu'il existe $a$ premier avec $n$ tel que $a^{n-1} \not\equiv 1 \pmod n$. On distinguera deux cas, selon que $n$ est ou non sans facteur carré ; dans le second, on pourra considérer $a = 1 + \frac{n}{p}$, où $p^2$ divise $n$.
b) En déduire qu'au moins la moitié des éléments de $(\mathbb{Z}/n\mathbb{Z})^\times$ vérifient $a^{n-1} \neq 1$.
5. Décrire un algorithme probabiliste fondé sur ce qui précède, estimer sa probabilité d'erreur et préciser sa limite.`,
      solution: r`**1. a)** Supposons que $p^2$ divise $n$, avec $p$ premier. Avec $a = p$, on a $p^n \equiv p \pmod{n}$, donc $p^n \equiv p \pmod{p^2}$. Comme $n \geq 2$, $p^2$ divise $p^n$, donc $p^2$ divise $p$ : contradiction.

**b)** Soit $p$ un diviseur premier de $n$ et $g$ un entier dont la classe engendre $(\mathbb{Z}/p\mathbb{Z})^\times$. De $g^n \equiv g \pmod p$ et $p \nmid g$, on tire $g^{n-1} \equiv 1 \pmod p$. L'ordre de $g$ modulo $p$, qui est $p - 1$, divise donc $n - 1$.

**c)** Supposons $n$ composé, sans facteur carré, et $p - 1 \mid n - 1$ pour tout premier $p$ divisant $n$. Soit $a \in \mathbb{Z}$ et $p$ un tel diviseur. Si $p \mid a$, alors $a^n \equiv 0 \equiv a \pmod p$. Sinon, $a^{p-1} \equiv 1 \pmod p$, donc $a^{n-1} \equiv 1$ et $a^n \equiv a \pmod p$. Ainsi $a^n - a$ est divisible par tous les facteurs premiers de $n$, qui sont distincts et de produit $n$ : $n$ divise $a^n - a$.

**2.** Supposons $n$ pair. Étant composé et sans facteur carré, $n$ a un facteur premier impair $p$. Alors $p - 1$, pair, diviserait $n - 1$, impair : contradiction.
Supposons $n = pq$ avec $p > q$ premiers. Alors $p - 1$ divise $pq - 1 = q(p - 1) + (q - 1)$, donc $p - 1$ divise $q - 1$, avec $0 < q - 1 < p - 1$ : contradiction. Comme $n$ est composé et sans facteur carré, il a au moins trois facteurs premiers.

**3.** Posons $n = (6k+1)(12k+1)(18k+1)$. En développant, $n = 1 + 36k + 396k^2 + 1296k^3$, donc $n - 1 = 36k(1 + 11k + 36k^2)$ est divisible par $6k$, $12k$ et $18k$. Les trois facteurs sont premiers et distincts : le critère s'applique. Pour $k = 1$, on obtient $7 \times 13 \times 19 = 1729$.

**4. a)** *Premier cas : $n$ est sans facteur carré.* D'après le critère, il existe un premier $p$ divisant $n$ tel que $p - 1 \nmid n - 1$. Soit $g$ un entier dont la classe engendre $(\mathbb{Z}/p\mathbb{Z})^\times$. Comme $p$ et $\frac{n}{p}$ sont premiers entre eux, il existe $a$ tel que $a \equiv g \pmod p$ et $a \equiv 1 \pmod{\frac np}$. Alors $a$ est premier avec $n$ et $a^{n-1} \equiv g^{n-1} \not\equiv 1 \pmod p$, donc $a^{n-1} \not\equiv 1 \pmod n$.

*Second cas : $p^2$ divise $n$.* Soit $a = 1 + \frac np$. Comme $n$ divise $\left(\frac np\right)^2 = n \cdot \frac{n}{p^2}$, la formule du binôme donne $a^j \equiv 1 + j\frac np \pmod n$ pour tout $j \geq 0$. Donc $a^p \equiv 1 \pmod n$ : $a$ est premier avec $n$. De plus $a^{n-1} \equiv 1 + (n-1)\frac np \pmod n$, et $n$ ne divise pas $(n-1)\frac np$, car $p$ ne divise pas $n - 1$. Donc $a^{n-1} \not\equiv 1 \pmod n$.

**b)** L'ensemble $H = \{x \in (\mathbb{Z}/n\mathbb{Z})^\times : x^{n-1} = 1\}$ est le noyau du morphisme $x \mapsto x^{n-1}$ : c'est un sous-groupe, distinct du groupe entier d'après a). Son indice est au moins $2$, donc $|H| \leq \frac{\varphi(n)}{2}$.

**5.** On tire au hasard $a \in \{1, \dots, n - 1\}$. Si $a \wedge n \neq 1$ ou si $a^{n-1} \not\equiv 1 \pmod n$, on conclut que $n$ est composé, avec certitude. Sinon, on recommence, $k$ fois, avec des tirages indépendants. Si $n$ est composé et n'est pas un nombre de Carmichael, la probabilité de ne rien détecter est au plus $2^{-k}$. Le calcul de $a^{n-1}$ se fait par exponentiation rapide. **Limite** : pour un nombre de Carmichael, le test ne détecte rien, sauf si $a \wedge n \neq 1$, événement rare quand les facteurs premiers sont grands. On lui préfère le test de Miller-Rabin, qui examine les racines carrées de $1$ rencontrées et n'a pas de telle exception.`
    },
    {
      id: 'agreg-05-ds-03', title: r`L'anneau $\mathbb{Z}[i\sqrt 2]$ et deux applications`, difficulty: 4, points: 10,
      statement: r`On pose $A = \mathbb{Z}[i\sqrt 2] = \{a + ib\sqrt 2 : a, b \in \mathbb{Z}\}$ et $N(a + ib\sqrt 2) = a^2 + 2b^2$.

**Partie A : étude de l'anneau**
1. Montrer que $N$ est multiplicative et déterminer les éléments inversibles de $A$.
2. Montrer que $A$ est euclidien.

**Partie B : l'équation $y^2 + 2 = x^3$**
Soit $(x, y) \in \mathbb{Z}^2$ une solution.
3. Montrer que $y$ est impair.
4. Montrer que $y + i\sqrt 2$ et $y - i\sqrt 2$ sont premiers entre eux dans $A$.
5. En déduire que $y + i\sqrt 2$ est un cube dans $A$, puis déterminer toutes les solutions.

**Partie C : les nombres premiers de la forme $a^2 + 2b^2$**
Soit $p$ un nombre premier impair.
6. Montrer que $p$ est de la forme $a^2 + 2b^2$ avec $a, b \in \mathbb{Z}$ si et seulement si $-2$ est un carré modulo $p$.
7. Montrer que, dans ce cas, le couple $(|a|, |b|)$ est unique.
8. On remplace $A$ par $B = \mathbb{Z}[i\sqrt 5]$. Montrer que $-5$ est un carré modulo $3$, mais que $3$ n'est pas de la forme $a^2 + 5b^2$. Quel argument de la question 6 tombe en défaut ?`,
      solution: r`**1.** $N(z) = |z|^2$ pour $z \in A$, d'où $N(zw) = N(z)N(w)$. Si $zw = 1$, alors $N(z)N(w) = 1$ avec des entiers naturels, donc $N(z) = a^2 + 2b^2 = 1$, ce qui impose $b = 0$ et $a = \pm 1$. Les inversibles sont $1$ et $-1$.

**2.** Soit $z, w \in A$, $w \neq 0$. On écrit $\frac zw = \frac{z \bar w}{N(w)} = s + it\sqrt 2$ avec $s, t \in \mathbb{Q}$. On choisit $a, b \in \mathbb{Z}$ tels que $|s - a| \leq \frac12$ et $|t - b| \leq \frac12$, et on pose $q = a + ib\sqrt 2$. Alors $N(z - qw) = N(w)\left|\frac zw - q\right|^2 \leq N(w)\left(\frac14 + \frac24\right) < N(w)$. Donc $A$ est euclidien, et par suite principal et factoriel.

**3.** Si $y$ était pair, $x^3 = y^2 + 2$ serait pair, donc $x$ aussi, et $8$ diviserait $y^2 + 2$. Or $y^2 + 2 \equiv 2 \pmod 4$ : contradiction.

**4.** Soit $\delta$ un diviseur commun. Il divise la différence $2i\sqrt 2$, donc $N(\delta)$ divise $N(2i\sqrt 2) = 8$. De plus $N(\delta)$ divise $N(y + i\sqrt 2) = y^2 + 2$, qui est impair d'après la question 3. Donc $N(\delta) = 1$ et $\delta$ est inversible.

**5.** On a $(y + i\sqrt 2)(y - i\sqrt 2) = x^3$, et les deux facteurs sont premiers entre eux. Soit $\pi$ un irréductible de $A$ qui divise $y + i\sqrt 2$ : il ne divise pas $y - i\sqrt 2$, donc son exposant dans $y + i\sqrt 2$ est celui de $x^3$, multiple de $3$. Ainsi $y + i\sqrt 2 = \varepsilon z^3$ avec $\varepsilon \in \{-1, 1\}$ et $z \in A$. Comme $-1 = (-1)^3$, $y + i\sqrt 2$ est un cube :
$$y + i\sqrt 2 = (a + ib\sqrt 2)^3 = (a^3 - 6ab^2) + i\sqrt 2\,(3a^2b - 2b^3).$$
Donc $b(3a^2 - 2b^2) = 1$, d'où $b = \pm 1$. Si $b = 1$, $3a^2 = 3$ et $a = \pm 1$. Si $b = -1$, $3a^2 - 2 = -1$, impossible. Alors $y = a^3 - 6a = \mp 5$ et $x^3 = 27$, donc $x = 3$. Réciproquement, $5^2 + 2 = 27 = 3^3$. Les solutions sont $(3, 5)$ et $(3, -5)$.

**6.** *Condition nécessaire.* Si $p = a^2 + 2b^2$, alors $p$ ne divise pas $b$ : sinon $p$ diviserait $a$ et $p^2$ diviserait $p$. Donc $\bar b$ est inversible modulo $p$ et $(\bar a\,\bar b^{-1})^2 = -2$.
*Condition suffisante.* Soit $y \in \mathbb{Z}$ tel que $p$ divise $y^2 + 2 = (y + i\sqrt 2)(y - i\sqrt 2)$. Dans $A$, $p$ ne divise aucun des deux facteurs, car $\frac{y}{p} \pm \frac{i\sqrt 2}{p} \notin A$. L'anneau $A$ est principal, donc $p$ n'est pas irréductible. On écrit $p = zw$ avec $z, w$ non inversibles : $N(z)N(w) = p^2$ impose $N(z) = p$, c'est-à-dire $p = a^2 + 2b^2$ avec $z = a + ib\sqrt 2$.

**7.** Supposons $p = N(z) = N(z')$. Les éléments $z, \bar z, z', \bar z'$ sont de norme $p$ première, donc irréductibles, et $p = z\bar z = z'\bar z'$. Par unicité de la décomposition, $z'$ est associé à $z$ ou à $\bar z$. Les inversibles étant $\pm 1$, $z' \in \{\pm z, \pm\bar z\}$, d'où l'égalité des couples de valeurs absolues.

**8.** $-5 \equiv 1 = 1^2 \pmod 3$. Pourtant $a^2 + 5b^2 = 3$ impose $b = 0$ et $a^2 = 3$, impossible. L'argument qui tombe en défaut est « un irréductible qui divise un produit divise l'un des facteurs » : dans $B$, $3$ est irréductible (aucun élément n'est de norme $3$) et divise $(1 + i\sqrt 5)(1 - i\sqrt 5) = 6$ sans diviser l'un des facteurs. L'anneau $B$ n'est pas principal, ni même factoriel. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Le quotient $\mathbb{Z}[X]/(X)$ est isomorphe à $\mathbb{Z}$ : est-ce un corps ?`,
      r`Le quotient est $(\mathbb{Z}/3\mathbb{Z})[X]$ : $X$ y est-il inversible ?`,
      r`Le quotient est $\mathbb{Z}[i]$ : il est intègre, mais $2$ y est-il inversible ?`
    ],
    6: [
      r`Dans $\mathbb{Z}$, $2$ est bien irréductible, mais $\mathbb{Z}/2\mathbb{Z}$ est un corps : que dire de l'idéal $(2)$ ?`,
      r`Dans cet anneau, $2 = (1 + i)(1 - i)$, et ces deux facteurs ne sont pas inversibles : $2$ y est-il irréductible ?`,
      r`Dans cet anneau, $2 = -(i\sqrt 2)^2$, et $i\sqrt 2$ n'est pas inversible : $2$ y est-il irréductible ?`
    ],
    9: [
      r`Modulo $8$, les classes de $3$, $5$ et $7$ sont toutes d'ordre $2$. Combien un groupe cyclique a-t-il d'éléments d'ordre $2$, au plus ?`,
      r`Modulo $15$, les classes de $4$ et $11$ sont toutes deux d'ordre $2$. Est-ce possible dans un groupe cyclique ?`,
      r`Modulo $12$, les classes de $5$ et $7$ sont toutes deux d'ordre $2$. Est-ce possible dans un groupe cyclique ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
