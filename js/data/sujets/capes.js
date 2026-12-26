/**
 * Sujets complets : CAPES externe de mathématiques, voie bac+3 (deux premiers écrits, deux écrits sur documents). Contenu original, documents compris.
 * Format : README et scripts/tests/test_sujets.js. Recalcul : scripts/tests/sujets_verify_capes.js.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_SUJETS = window.MATHS_SUJETS || [];

  window.MATHS_SUJETS.push({
    id: 'capes-bac3-ecrit1-1',
    level: 'capes',
    concours: 'CAPES externe de mathématiques, voie bac+3',
    epreuve: 'Première épreuve écrite',
    titre: 'Sujet 1 : involutions et série entière, réduction, durées de vie',
    duree: '4 h', points: 20, calculatrice: false, noteCalculatrice: 'Ce sujet est conçu pour s’en passer ; vérifiez la règle de votre session.',
    titreTag: 'CAPES maths bac+3 : sujet corrigé de l’écrit 1, n° 1',
    description: 'Sujet d’entraînement au premier écrit du CAPES de maths bac+3 : vrai ou faux, permutations, réduction, probabilités. Corrigé rédigé et barème.',
    intro: r`Quatre exercices indépendants sur le programme de licence : un vrai ou faux à justifier, un problème qui va du dénombrement aux séries entières, une étude de matrices et un exercice de probabilités. Tout se traite sans calculatrice.`,
    chapitres: ['L1-LOG', 'L1-CMP', 'L2-RED1', 'L2-RED2', 'L2-EDO', 'L3-SER', 'L3-GRP2', 'L2-PRB', 'L3-PRC', 'capes-02', 'capes-04'],
    parties: [
      {
        titre: 'Exercice 1 : vrai ou faux', points: 4, duree: '35 min', chapitres: ['L1-LOG', 'L1-CMP', 'L1-SUI', 'L1-CNT', 'L2-RED1', 'L2-EDO', 'capes-10', 'capes-14'],
        enonce: r`Les quatre exercices du sujet sont indépendants. Dans un exercice, un résultat de l'énoncé peut être admis pour traiter la suite.

Pour chacune des assertions suivantes, dites si elle est vraie ou fausse, puis **justifiez** : une démonstration si elle est vraie, un contre-exemple vérifié si elle est fausse. Une réponse sans justification n'est pas prise en compte.

**1.** Soit $f$ une application d'un ensemble $E$ dans un ensemble $F$. Pour toutes parties $A$ et $B$ de $E$, on a $f(A \cap B) = f(A) \cap f(B)$.

**2.** Pour tout entier naturel $n$, le nombre $3^{2n+1} + 2^{n+2}$ est divisible par $7$.

**3.** Soit $(u_n)$ une suite réelle. Si $u_{n+1} - u_n$ tend vers $0$ quand $n$ tend vers $+\infty$, alors la suite $(u_n)$ converge.

**4.** La fonction $x \mapsto x^2$ est uniformément continue sur $\mathbb{R}$.

**5.** On note $j = e^{2i\pi/3}$. Soient $A$, $B$, $C$ trois points deux à deux distincts du plan complexe, d'affixes $a$, $b$, $c$. Si $a + jb + j^2c = 0$, alors le triangle $ABC$ est équilatéral.

**6.** Soit $n \geqslant 1$. Toute matrice $A \in \mathcal{M}_n(\mathbb{R})$ telle que $A^3 = A$ est diagonalisable sur $\mathbb{R}$.

**7.** Quand on ajoute à une série statistique une valeur égale à sa moyenne, l'écart type de la série ne change pas.

**8.** Toute solution sur $\mathbb{R}$ de l'équation différentielle $y'' + 4y = 0$ admet $\pi$ pour période.`,
        corrige: r`**1.** **Fausse.** Prenons $E = F = \mathbb{R}$, $f : x \mapsto x^2$, $A = \{-1\}$ et $B = \{1\}$. Alors $A \cap B = \varnothing$, donc $f(A \cap B) = \varnothing$, alors que $f(A) \cap f(B) = \{1\}$.

Seule l'inclusion $f(A \cap B) \subset f(A) \cap f(B)$ est toujours vraie ; il y a égalité pour toutes les parties $A$ et $B$ exactement quand $f$ est injective.

**2.** **Vraie.** On travaille modulo $7$. Comme $3^2 = 9 \equiv 2 \pmod 7$, on a, pour tout $n \in \mathbb{N}$ :

$$\begin{aligned} 3^{2n+1} + 2^{n+2} &= 3 \times 9^n + 4 \times 2^n \\ &\equiv 3 \times 2^n + 4 \times 2^n \\ &= 7 \times 2^n \\ &\equiv 0 \pmod 7. \end{aligned}$$

**3.** **Fausse.** Prenons $u_n = \sqrt{n}$. Alors

$$u_{n+1} - u_n = \frac{1}{\sqrt{n+1} + \sqrt{n}} \xrightarrow[n \to +\infty]{} 0,$$

et pourtant $u_n$ tend vers $+\infty$ : la suite diverge.

**4.** **Fausse.** L'uniforme continuité s'écrit : pour tout $\varepsilon > 0$, il existe $\eta > 0$ tel que, pour tous réels $x$ et $y$, $|x - y| \leqslant \eta$ entraîne $|x^2 - y^2| \leqslant \varepsilon$.

Prenons $\varepsilon = 1$ et soit $\eta > 0$ quelconque. Choisissons un entier $n \geqslant 1$ tel que $\frac{1}{n} \leqslant \eta$, puis $x = n$ et $y = n + \frac{1}{n}$. Alors $|x - y| \leqslant \eta$ mais

$$|x^2 - y^2| = 2 + \frac{1}{n^2} > 1.$$

Aucun $\eta$ ne convient pour $\varepsilon = 1$.

**5.** **Vraie.** On utilise $1 + j + j^2 = 0$ et $a = -jb - j^2c$. D'une part,

$$\begin{aligned} a - b &= -(1+j)b - j^2c \\ &= j^2b - j^2c \\ &= j^2(b - c). \end{aligned}$$

D'autre part,

$$\begin{aligned} a - c &= -jb - (j^2 + 1)c \\ &= -jb + jc \\ &= j(c - b). \end{aligned}$$

Comme $|j| = |j^2| = 1$, on obtient $|a - b| = |b - c| = |a - c|$, c'est-à-dire $AB = BC = AC$. Les points sont distincts : le triangle est équilatéral.

**6.** **Vraie.** Le polynôme $X^3 - X = X(X-1)(X+1)$ annule $A$. Il est scindé sur $\mathbb{R}$, à racines simples. Une matrice annulée par un tel polynôme est diagonalisable sur $\mathbb{R}$.

**7.** **Fausse.** La série $0 ; 2$ a pour moyenne $1$ et pour variance $\frac{(0-1)^2 + (2-1)^2}{2} = 1$. La série $0 ; 1 ; 2$ a encore pour moyenne $1$, mais pour variance $\frac{1 + 0 + 1}{3} = \frac{2}{3}$. L'écart type passe de $1$ à $\sqrt{2/3} < 1$.

En général, soit une série de $n$ valeurs. Quand on lui ajoute une valeur égale à sa moyenne, la moyenne ne change pas, et la somme des carrés des écarts à la moyenne non plus ; mais on divise cette somme par $n + 1$ au lieu de $n$ : l'écart type diminue, sauf s'il était nul.

**8.** **Vraie.** L'équation caractéristique $r^2 + 4 = 0$ a pour racines $2i$ et $-2i$. Les solutions sur $\mathbb{R}$ sont donc les fonctions $y : x \mapsto \lambda\cos(2x) + \mu\sin(2x)$, avec $(\lambda, \mu) \in \mathbb{R}^2$. Comme $2(x + \pi) = 2x + 2\pi$, on a $y(x + \pi) = y(x)$ pour tout réel $x$.`,
        bareme: ['Questions 1 à 8 : 0,5 point chacune, soit 4 points. Aucun point pour « vrai » ou « faux » sans justification ; un contre-exemple doit être vérifié'],
        conseils: r`Une assertion fausse se réfute par **un** exemple précis, vérifié en une ligne. Une assertion vraie se démontre dans le cas général : traiter quelques valeurs de $n$ à la question 2 ne prouve rien. À la question 6, le mot-clé est « à racines simples » : « scindé » ne suffit pas.`
      },
      {
        titre: 'Exercice 2 : dénombrer les involutions', points: 6, duree: '1 h 15', chapitres: ['L3-GRP2', 'L3-SER', 'L2-EDO', 'L1-SUI', 'capes-07', 'capes-15'],
        enonce: r`Pour tout entier $n \geqslant 1$, on note $\mathfrak{S}_n$ le groupe des permutations de $\{1, 2, \ldots, n\}$. On appelle **involution** toute permutation $\sigma$ telle que $\sigma \circ \sigma = \mathrm{id}$ ; l'identité est donc une involution.

On note $I_n$ le nombre d'involutions de $\mathfrak{S}_n$ et on convient que $I_0 = 1$.

### Partie A : dénombrement

**1. a)** Donnez $I_1$, $I_2$ et $I_3$ en citant les involutions.

**1. b)** L'ensemble des involutions de $\mathfrak{S}_3$ est-il un sous-groupe de $\mathfrak{S}_3$ ?

**2. a)** Démontrez que, pour tout entier $n \geqslant 1$, $I_{n+1} = I_n + n\,I_{n-1}$. *On pourra distinguer deux cas selon l'image de $n + 1$.*

**2. b)** Calculez $I_4$, $I_5$ et $I_6$.

### Partie B : une série entière

Pour tout $n \in \mathbb{N}$, on pose $a_n = \dfrac{I_n}{n!}$, et on note $R$ le rayon de convergence de la série entière $\sum a_n x^n$. Pour $x \in {]-R ; R[}$, on note $f(x) = \displaystyle\sum_{n=0}^{+\infty} a_n x^n$.

**3. a)** Justifiez que $0 \leqslant a_n \leqslant 1$ pour tout $n \in \mathbb{N}$. Déduisez-en que $R \geqslant 1$.

**3. b)** Vérifiez que, pour tout $n \geqslant 1$, $(n+1)\,a_{n+1} = a_n + a_{n-1}$.

**4. a)** Démontrez que $f$ vérifie, pour tout $x \in {]-1 ; 1[}$, $f'(x) = (1 + x) f(x)$.

**4. b)** Déduisez-en que, pour tout $x \in {]-1 ; 1[}$, $f(x) = \exp\left(x + \dfrac{x^2}{2}\right)$.

**5.** On rappelle que si deux séries entières $\sum b_n x^n$ et $\sum c_n x^n$ ont un rayon de convergence infini, alors leur produit est, pour tout réel $x$, la somme de la série entière $\sum d_n x^n$, où $d_n = \sum_{k=0}^{n} b_k c_{n-k}$.

**5. a)** Démontrez que $R = +\infty$ et que, pour tout $n \in \mathbb{N}$,

$$I_n = \sum_{k=0}^{\lfloor n/2 \rfloor} \frac{n!}{2^k\,k!\,(n-2k)!}.$$

**5. b)** Retrouvez la valeur de $I_6$ par cette formule, puis interprétez le terme d'indice $k$ comme le cardinal d'un ensemble de permutations.

### Partie C : comportement asymptotique

Pour tout $n \in \mathbb{N}$, on pose $r_n = \dfrac{I_{n+1}}{I_n}$.

**6. a)** Vérifiez que $r_n = 1 + \dfrac{n}{r_{n-1}}$ pour tout $n \geqslant 1$.

**6. b)** Démontrez que, pour tout $n \geqslant 2$, $\sqrt{n^2 - 1} + \sqrt{n+1} - \sqrt{n-1} \leqslant n + 1$.

**6. c)** Démontrez par récurrence que, pour tout $n \geqslant 1$, $\sqrt{n+1} \leqslant r_n \leqslant 1 + \sqrt{n}$.

**6. d)** Déduisez-en un équivalent simple de $r_n$, puis l'inégalité $I_n \geqslant \sqrt{n!}$ pour tout $n \geqslant 1$.`,
        corrige: r`**1. a)** Dans $\mathfrak{S}_1$, il n'y a que l'identité : $I_1 = 1$. Dans $\mathfrak{S}_2$, l'identité et la transposition $(1\ 2)$ sont des involutions : $I_2 = 2$.

$\mathfrak{S}_3$ contient $6$ éléments : l'identité, les trois transpositions $(1\ 2)$, $(1\ 3)$, $(2\ 3)$, qui sont des involutions, et les deux cycles de longueur $3$, qui sont d'ordre $3$ et n'en sont donc pas. Ainsi $I_3 = 4$.

**1. b)** Non. Les transpositions $(1\ 2)$ et $(2\ 3)$ sont des involutions, mais leur composée $(1\ 2)(2\ 3) = (1\ 2\ 3)$ est un cycle d'ordre $3$ : l'ensemble n'est pas stable par composition.

*Autre argument :* d'après le théorème de Lagrange, le cardinal d'un sous-groupe de $\mathfrak{S}_3$ divise $6$ ; or $4$ ne divise pas $6$.

**2. a)** Soit $n \geqslant 1$ et soit $\sigma$ une involution de $\{1, \ldots, n+1\}$. Deux cas s'excluent.

• **Premier cas :** $\sigma(n+1) = n+1$. Alors $\sigma$ induit une permutation de $\{1, \ldots, n\}$, qui est une involution. Réciproquement, toute involution de $\{1, \ldots, n\}$ se prolonge d'une seule façon en fixant $n+1$. Il y a $I_n$ involutions de ce type.

• **Second cas :** $\sigma(n+1) = k$ avec $k \in \{1, \ldots, n\}$. Comme $\sigma \circ \sigma = \mathrm{id}$, on a $\sigma(k) = n+1$. Donc $\sigma$ échange $k$ et $n+1$, et induit une involution de l'ensemble des $n - 1$ autres éléments. Réciproquement, $k$ étant choisi, toute involution de ces $n - 1$ éléments se prolonge d'une seule façon en une involution qui échange $k$ et $n+1$. Il y a $n$ choix pour $k$, puis $I_{n-1}$ choix pour l'involution induite (un seul si $n = 1$, d'où la convention $I_0 = 1$).

En additionnant : $I_{n+1} = I_n + n\,I_{n-1}$.

**2. b)** $I_4 = I_3 + 3I_2 = 4 + 6 = 10$, puis $I_5 = I_4 + 4I_3 = 10 + 16 = 26$ et $I_6 = I_5 + 5I_4 = 26 + 50 = 76$.

**3. a)** L'ensemble des involutions est une partie de $\mathfrak{S}_n$, qui a $n!$ éléments. Donc $0 \leqslant I_n \leqslant n!$ et $0 \leqslant a_n \leqslant 1$ pour $n \geqslant 1$ ; c'est vrai aussi pour $n = 0$ car $a_0 = 1$.

Soit $x$ tel que $|x| < 1$. Alors $|a_n x^n| \leqslant |x|^n$, terme général d'une série géométrique convergente. Par comparaison, $\sum a_n x^n$ converge absolument. Donc $R \geqslant 1$.

**3. b)** Soit $n \geqslant 1$. On divise par $n!$ la relation de la question 2. a) :

$$\frac{I_{n+1}}{n!} = \frac{I_n}{n!} + \frac{n\,I_{n-1}}{n!} = \frac{I_n}{n!} + \frac{I_{n-1}}{(n-1)!}.$$

Or $\dfrac{I_{n+1}}{n!} = (n+1)\dfrac{I_{n+1}}{(n+1)!} = (n+1)a_{n+1}$. D'où $(n+1)a_{n+1} = a_n + a_{n-1}$.

**4. a)** La somme d'une série entière est dérivable sur son intervalle ouvert de convergence, et on dérive terme à terme. Pour $x \in {]-1 ; 1[}$, en isolant le terme $a_1$ :

$$\begin{aligned} f'(x) &= \sum_{n=0}^{+\infty} (n+1)a_{n+1}x^n \\ &= a_1 + \sum_{n=1}^{+\infty} (a_n + a_{n-1})x^n \\ &= a_1 + \sum_{n=1}^{+\infty} a_n x^n + x\sum_{n=1}^{+\infty} a_{n-1}x^{n-1}. \end{aligned}$$

On a pu séparer la somme car les deux séries convergent. Comme $a_1 = 1 = a_0$, on obtient $f'(x) = f(x) + xf(x) = (1+x)f(x)$.

**4. b)** L'équation $y' = (1+x)y$ est linéaire, homogène, du premier ordre, à coefficient continu sur $]-1 ; 1[$. Une primitive de $x \mapsto 1 + x$ est $x \mapsto x + \frac{x^2}{2}$. Il existe donc un réel $\lambda$ tel que $f(x) = \lambda \exp\left(x + \frac{x^2}{2}\right)$ sur $]-1 ; 1[$. Enfin $f(0) = a_0 = 1$ donne $\lambda = 1$.

**5. a)** Pour tout réel $x$, $e^x = \displaystyle\sum_{n=0}^{+\infty} \frac{x^n}{n!}$ et $e^{x^2/2} = \displaystyle\sum_{k=0}^{+\infty} \frac{x^{2k}}{2^k k!}$ : ce sont deux séries entières de rayon infini. D'après le rappel, leur produit est la somme, pour tout réel $x$, d'une série entière $\sum d_n x^n$ de rayon infini. Dans la seconde série, seuls les exposants pairs apparaissent ; en notant $2k$ l'exposant, avec $2k \leqslant n$ :

$$d_n = \sum_{k=0}^{\lfloor n/2 \rfloor} \frac{1}{2^k k!} \times \frac{1}{(n-2k)!}.$$

Sur $]-1 ; 1[$, les séries $\sum a_n x^n$ et $\sum d_n x^n$ ont la même somme $\exp\left(x + \frac{x^2}{2}\right)$. Par unicité du développement en série entière, $a_n = d_n$ pour tout $n$. Donc $R = +\infty$, et la formule demandée s'obtient en multipliant par $n!$.

**5. b)** Pour $n = 6$ :

$$\begin{aligned} I_6 &= 1 + \frac{720}{2 \times 24} + \frac{720}{4 \times 2 \times 2} + \frac{720}{8 \times 6} \\ &= 1 + 15 + 45 + 15 \\ &= 76. \end{aligned}$$

Une involution se décompose en produit de transpositions à supports disjoints : ses cycles sont de longueur $1$ ou $2$. Le terme d'indice $k$ compte les involutions qui ont **exactement $k$ transpositions** et $n - 2k$ points fixes.

En effet, on choisit une liste de $k$ paires disjointes, de $\binom{n}{2}\binom{n-2}{2}\cdots\binom{n-2k+2}{2} = \frac{n!}{2^k(n-2k)!}$ façons ; l'ordre des paires ne compte pas, on divise donc par $k!$.

**6. a)** Les nombres $I_n$ sont strictement positifs (l'identité est une involution), donc $r_n$ est bien défini et strictement positif. Pour $n \geqslant 1$, on divise la relation de 2. a) par $I_n$ :

$$r_n = 1 + n\,\frac{I_{n-1}}{I_n} = 1 + \frac{n}{r_{n-1}}.$$

**6. b)** Soit $n \geqslant 2$. D'une part $\sqrt{n^2 - 1} \leqslant n$. D'autre part, par la quantité conjuguée,

$$\begin{aligned} \sqrt{n+1} - \sqrt{n-1} &= \frac{2}{\sqrt{n+1} + \sqrt{n-1}} \\ &\leqslant \frac{2}{\sqrt{3} + 1} < 1. \end{aligned}$$

On additionne ces deux inégalités.

**6. c)** *Initialisation.* $r_1 = \frac{I_2}{I_1} = 2$, et $\sqrt{2} \leqslant 2 \leqslant 1 + \sqrt{1}$.

*Hérédité.* Soit $n \geqslant 2$. On suppose $\sqrt{n} \leqslant r_{n-1} \leqslant 1 + \sqrt{n-1}$. Tous ces nombres sont strictement positifs et la fonction inverse est décroissante sur $]0 ; +\infty[$, donc

$$\begin{aligned} 1 + \frac{n}{1 + \sqrt{n-1}} &\leqslant r_n \\ &\leqslant 1 + \frac{n}{\sqrt{n}} \\ &= 1 + \sqrt{n}. \end{aligned}$$

Il reste à voir que $\frac{n}{1 + \sqrt{n-1}} \geqslant \sqrt{n+1} - 1$, c'est-à-dire $n \geqslant (\sqrt{n+1} - 1)(1 + \sqrt{n-1})$. En développant, le membre de droite vaut $\sqrt{n^2-1} + \sqrt{n+1} - \sqrt{n-1} - 1$, qui est inférieur ou égal à $n$ d'après 6. b). Donc $r_n \geqslant \sqrt{n+1}$.

*Conclusion.* L'encadrement est vrai pour tout $n \geqslant 1$.

**6. d)** On divise par $\sqrt{n} > 0$ :

$$\sqrt{1 + \frac{1}{n}} \leqslant \frac{r_n}{\sqrt{n}} \leqslant 1 + \frac{1}{\sqrt{n}}.$$

Les deux membres extrêmes tendent vers $1$. D'après le théorème des gendarmes, $\dfrac{r_n}{\sqrt{n}} \to 1$, c'est-à-dire $r_n \sim \sqrt{n}$.

Montrons $I_n \geqslant \sqrt{n!}$ par récurrence. On a $I_1 = 1 = \sqrt{1!}$. Si $I_n \geqslant \sqrt{n!}$ pour un entier $n \geqslant 1$, alors

$$I_{n+1} = r_n I_n \geqslant \sqrt{n+1}\,\sqrt{n!} = \sqrt{(n+1)!}.$$

L'inégalité est donc vraie pour tout $n \geqslant 1$.`,
        bareme: [
          'Question 1 : 0,5 point pour les trois valeurs et le contre-exemple du b)',
          'Question 2 : 1 point, dont 0,5 pour la disjonction des cas et 0,5 pour les calculs',
          'Question 3 : 1 point, dont 0,5 pour la comparaison à une série géométrique',
          'Question 4 : 1 point, dont 0,5 pour la dérivation terme à terme et le traitement du terme constant',
          'Question 5 : 1 point, dont 0,5 pour l’unicité du développement en série entière',
          'Question 6 : 1,5 point, dont 1 pour la récurrence du c)'
        ],
        conseils: r`Un rayon de convergence est un nombre positif ou $+\infty$, jamais un intervalle. À la question 4, le terme d'indice $0$ se traite à part, car la relation 3. b) ne vaut qu'à partir de $n = 1$. À la question 6. c), chaque passage à l'inverse demande un argument de signe.`
      },
      {
        titre: 'Exercice 3 : une famille de matrices et un système différentiel', points: 5, duree: '1 h 05', chapitres: ['L2-DET', 'L2-RED1', 'L2-RED2', 'L2-EDO', 'capes-01', 'capes-02'],
        enonce: r`Pour tout réel $m$, on considère la matrice

$$A_m = \begin{pmatrix} 1-m & m & 1+m \\ -1 & 2 & 1 \\ -m & m & 2+m \end{pmatrix} \in \mathcal{M}_3(\mathbb{R}).$$

On note $I_3$ la matrice identité, et on identifie les vecteurs de $\mathbb{R}^3$ aux matrices colonnes.

**1. a)** Démontrez que le polynôme caractéristique de $A_m$ est $(X-1)(X-2)^2$. *On pourra commencer par soustraire la troisième ligne à la première.*

**1. b)** Déterminez, selon les valeurs de $m$, les sous-espaces propres de $A_m$. Pour quelles valeurs de $m$ la matrice $A_m$ est-elle diagonalisable ?

**2.** Dans cette question, $m = 0$.

**2. a)** Justifiez que $(A_0 - I_3)(A_0 - 2I_3) = 0$.

**2. b)** Soit $n \in \mathbb{N}$. Déterminez le reste de la division euclidienne de $X^n$ par $(X-1)(X-2)$, puis exprimez $A_0^n$ en fonction de $A_0$, de $I_3$ et de $n$.

**3.** Dans cette question, $m = 1$. On pose $u = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $v = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ et $w = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$.

**3. a)** Vérifiez que $(u, v, w)$ est une base de $\mathbb{R}^3$, et écrivez la matrice $T$, dans cette base, de l'endomorphisme canoniquement associé à $A_1$.

**3. b)** Calculez $T^n$ pour tout $n \in \mathbb{N}$.

**4.** Résolvez le système différentiel suivant, où $x$, $y$ et $z$ sont des fonctions dérivables sur $\mathbb{R}$ :

$$\begin{gathered} \begin{cases} x' = y + 2z \\ y' = -x + 2y + z \\ z' = -x + y + 3z \end{cases} \\[1mm] \text{avec} \quad \begin{cases} x(0) = 1 \\ y(0) = 0 \\ z(0) = 0. \end{cases} \end{gathered}$$

**5. a)** Les matrices $A_0$ et $A_1$ ont-elles le même polynôme caractéristique ? la même trace ? le même déterminant ? Sont-elles semblables ?

**5. b)** Démontrez que l'ensemble des matrices $M \in \mathcal{M}_3(\mathbb{R})$ qui commutent avec $A_0$ est un sous-espace vectoriel de dimension $5$ de $\mathcal{M}_3(\mathbb{R})$. *On pourra démontrer que $M$ commute avec $A_0$ si, et seulement si, les sous-espaces propres de $A_0$ sont stables par $M$.*`,
        corrige: r`**1. a)** Soit $\lambda \in \mathbb{R}$. On calcule $\det(A_m - \lambda I_3)$ en effectuant $L_1 \leftarrow L_1 - L_3$, ce qui ne change pas le déterminant :

$$\det(A_m - \lambda I_3) = \begin{vmatrix} 1-\lambda & 0 & \lambda - 1 \\ -1 & 2-\lambda & 1 \\ -m & m & 2+m-\lambda \end{vmatrix}.$$

On effectue ensuite $C_3 \leftarrow C_3 + C_1$ :

$$\begin{vmatrix} 1-\lambda & 0 & 0 \\ -1 & 2-\lambda & 0 \\ -m & m & 2-\lambda \end{vmatrix} = (1-\lambda)(2-\lambda)^2.$$

Le polynôme caractéristique $\det(XI_3 - A_m) = (-1)^3\det(A_m - XI_3)$ vaut donc $(X-1)(X-2)^2$. Il ne dépend pas de $m$.

**1. b)** Les valeurs propres de $A_m$ sont $1$ (simple) et $2$ (double). Soit $X$ le vecteur de coordonnées $(x, y, z)$.

*Valeur propre 1.* Le système $(A_m - I_3)X = 0$ s'écrit

$$\begin{cases} -mx + my + (1+m)z = 0 \\ -x + y + z = 0 \\ -mx + my + (1+m)z = 0 \end{cases}$$

En retranchant $m$ fois la deuxième équation à la première, on trouve $z = 0$, puis $x = y$. Donc $\ker(A_m - I_3) = \mathrm{Vect}\,(1, 1, 0)$ pour tout $m$.

*Valeur propre 2.* Le système $(A_m - 2I_3)X = 0$ s'écrit

$$\begin{cases} -(1+m)x + my + (1+m)z = 0 \\ -x + z = 0 \\ -mx + my + mz = 0 \end{cases}$$

La deuxième équation donne $x = z$, et les deux autres deviennent $my = 0$.

• Si $m \neq 0$, alors $y = 0$ et $\ker(A_m - 2I_3) = \mathrm{Vect}\,(1, 0, 1)$, de dimension $1$.

• Si $m = 0$, alors $y$ est quelconque et $\ker(A_0 - 2I_3) = \mathrm{Vect}\,\big((1, 0, 1), (0, 1, 0)\big)$, de dimension $2$.

La matrice est diagonalisable si, et seulement si, la somme des dimensions des sous-espaces propres vaut $3$. C'est le cas **seulement pour $m = 0$**.

**2. a)** $A_0$ est diagonalisable, de valeurs propres $1$ et $2$. Il existe donc $P$ inversible telle que $A_0 = PDP^{-1}$ avec $D = \mathrm{diag}(1, 2, 2)$. Alors $(A_0 - I_3)(A_0 - 2I_3) = P(D - I_3)(D - 2I_3)P^{-1}$, et

$$\begin{aligned} (D - I_3)&(D - 2I_3) \\ &= \mathrm{diag}(0, 1, 1) \times \mathrm{diag}(-1, 0, 0) = 0. \end{aligned}$$

*Autre méthode :* on calcule directement le produit des deux matrices.

**2. b)** Le reste est de degré au plus $1$ : $X^n = (X-1)(X-2)Q_n(X) + \alpha_n X + \beta_n$. On évalue en $1$ puis en $2$ :

$$\alpha_n + \beta_n = 1 \qquad \text{et} \qquad 2\alpha_n + \beta_n = 2^n.$$

Donc $\alpha_n = 2^n - 1$ et $\beta_n = 2 - 2^n$. On évalue l'égalité polynomiale en $A_0$ ; d'après 2. a), le premier terme est nul :

$$\begin{aligned} A_0^n &= (2^n - 1)A_0 + (2 - 2^n)I_3 \\ &= \begin{pmatrix} 1 & 0 & 2^n - 1 \\ 1 - 2^n & 2^n & 2^n - 1 \\ 0 & 0 & 2^n \end{pmatrix}. \end{aligned}$$

*Contrôle :* pour $n = 0$ on trouve $I_3$, et pour $n = 1$ on trouve $A_0$.

**3. a)** Le déterminant de la famille $(u, v, w)$ dans la base canonique est

$$\begin{aligned} \begin{vmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{vmatrix} &= 1 \times (0 - 1) - 1 \times (0 - 0) \\ &= -1 \neq 0, \end{aligned}$$

donc $(u, v, w)$ est une base. D'après 1. b), $A_1u = u$ et $A_1v = 2v$. Enfin $A_1w$ est la deuxième colonne de $A_1$ :

$$\begin{gathered} A_1w = \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix} = v + 2w, \\[1mm] \text{d'où}\ T = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}. \end{gathered}$$

**3. b)** Montrons par récurrence que, pour tout $n \in \mathbb{N}$,

$$T^n = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2^n & n2^{n-1} \\ 0 & 0 & 2^n \end{pmatrix}.$$

Pour $n = 0$, c'est $I_3$. Si la formule est vraie au rang $n$, le coefficient de la ligne $2$ et de la colonne $3$ de $T^{n+1} = T^nT$ vaut $2^n \times 1 + n2^{n-1} \times 2 = (n+1)2^n$ ; les autres coefficients sont immédiats.

*Autre méthode :* le bloc de taille $2$ s'écrit $2I_2 + N$ avec $N^2 = 0$, et on applique la formule du binôme, car $2I_2$ et $N$ commutent.

**4.** Le système s'écrit $X' = A_1X$. Soit $P$ la matrice de colonnes $u$, $v$, $w$ : $A_1 = PTP^{-1}$. On pose $Y = P^{-1}X$. Comme $P$ est constante, $X' = A_1X$ équivaut à $Y' = TY$, soit

$$\begin{cases} y_1' = y_1 \\ y_2' = 2y_2 + y_3 \\ y_3' = 2y_3 \end{cases}$$

*Condition initiale.* $X(0) = (1, 0, 0) = u - w$, donc $Y(0) = (1, 0, -1)$.

On obtient $y_1(t) = e^t$ et $y_3(t) = -e^{2t}$. La deuxième équation devient $y_2' - 2y_2 = -e^{2t}$, c'est-à-dire $\left(y_2e^{-2t}\right)' = -1$. Avec $y_2(0) = 0$, il vient $y_2(t) = -te^{2t}$.

Enfin $X = y_1u + y_2v + y_3w$. L'unique solution est donc, pour tout $t \in \mathbb{R}$ :

$$\begin{cases} x(t) = e^t - te^{2t} \\ y(t) = e^t - e^{2t} \\ z(t) = -te^{2t}. \end{cases}$$

*Contrôle :* $y(t) + 2z(t) = e^t - e^{2t} - 2te^{2t}$, qui est bien $x'(t)$.

**5. a)** D'après 1. a), les deux matrices ont le même polynôme caractéristique, donc la même trace ($5$) et le même déterminant ($4$). Pourtant, elles **ne sont pas semblables** : $A_0$ est diagonalisable, et toute matrice semblable à une matrice diagonalisable l'est aussi ; or $A_1$ ne l'est pas.

Deux matrices semblables ont le même polynôme caractéristique, mais la réciproque est fausse : cet exemple le montre.

**5. b)** Notons $E_1 = \ker(A_0 - I_3)$ et $E_2 = \ker(A_0 - 2I_3)$. Comme $A_0$ est diagonalisable, $\mathbb{R}^3 = E_1 \oplus E_2$.

*Sens direct.* Supposons $MA_0 = A_0M$. Soit $i \in \{1, 2\}$ et $X \in E_i$, c'est-à-dire $A_0X = iX$. Alors $A_0(MX) = M(A_0X) = i\,MX$, donc $MX \in E_i$ : $E_i$ est stable par $M$.

*Réciproque.* Supposons $E_1$ et $E_2$ stables par $M$. Si $X \in E_i$, alors $MX \in E_i$, donc $A_0MX = i\,MX = M(iX) = MA_0X$. Les matrices $A_0M$ et $MA_0$ coïncident sur $E_1$ et sur $E_2$, donc sur leur somme $\mathbb{R}^3$ : elles sont égales.

*Dimension.* La base $(u, v, w)$ est adaptée à $\mathbb{R}^3 = E_1 \oplus E_2$ : $u$ engendre $E_1$ et $(v, w)$ est une base de $E_2$. Soit $P$ la matrice de colonnes $u$, $v$, $w$, comme à la question 4. D'après ce qui précède, $M$ commute avec $A_0$ si, et seulement si, $P^{-1}MP$ est de la forme

$$\begin{pmatrix} a & 0 & 0 \\ 0 & b & c \\ 0 & d & e \end{pmatrix}, \qquad (a, b, c, d, e) \in \mathbb{R}^5.$$

Ces matrices forment un sous-espace vectoriel de dimension $5$. L'application $N \mapsto PNP^{-1}$ est un automorphisme de l'espace vectoriel $\mathcal{M}_3(\mathbb{R})$ : l'image de ce sous-espace est l'ensemble cherché, qui est donc un sous-espace vectoriel de dimension $5$.`,
        bareme: [
          'Question 1 : 1 point, dont 0,5 pour la discussion selon les valeurs de m',
          'Question 2 : 1 point, dont 0,5 pour le reste de la division euclidienne',
          'Question 3 : 1 point, dont 0,5 pour les puissances de T',
          'Question 4 : 1 point, dont 0,5 pour le changement de fonction inconnue et la condition initiale',
          'Question 5 : 1 point, dont 0,5 pour l’équivalence du b)'
        ],
        conseils: r`Une valeur propre double n'empêche pas la diagonalisation : il faut comparer la **dimension** du sous-espace propre à la multiplicité. À la question 4, vérifiez toujours la condition initiale et une des trois équations : ce contrôle prend une minute.`
      },
      {
        titre: 'Exercice 4 : durées de vie, du continu au discret', points: 5, duree: '1 h 05', chapitres: ['L2-PRB', 'L3-PRC', 'L2-SER', 'capes-04', 'capes-13'],
        enonce: r`Toutes les variables aléatoires sont définies sur un même espace probabilisé. Soit $\lambda$ un réel strictement positif. La durée de vie d'une ampoule, en jours, est modélisée par une variable aléatoire $T$ qui suit la loi exponentielle de paramètre $\lambda$. Une densité de $T$ est donc nulle sur $]-\infty ; 0[$ et vaut $\lambda e^{-\lambda t}$ pour $t \geqslant 0$.

On rappelle qu'une variable aléatoire $X$ suit la loi géométrique de paramètre $p \in {]0 ; 1[}$ si elle prend ses valeurs dans $\mathbb{N}^*$ et si $P(X = k) = p(1-p)^{k-1}$ pour tout $k \in \mathbb{N}^*$. Sa variance vaut alors $\dfrac{1-p}{p^2}$.

**1. a)** Démontrez que $P(T > t) = e^{-\lambda t}$ pour tout $t \geqslant 0$, puis que $P(T > s + t \mid T > s) = P(T > t)$ pour tous réels positifs $s$ et $t$. Interprétez.

**1. b)** Calculez l'espérance de $T$.

**2.** L'état de l'ampoule n'est relevé qu'à la fin de chaque journée. On note $N$ le numéro du jour où l'on constate la panne : $N = \lfloor T \rfloor + 1$, où $\lfloor T \rfloor$ est la partie entière de $T$.

**2. a)** Démontrez que $N$ suit la loi géométrique de paramètre $p = 1 - e^{-\lambda}$.

**2. b)** Démontrez que $E(N) = \dfrac{1}{p}$. *On pourra dériver la somme d'une série entière.*

**2. c)** Sans étudier de fonction, démontrez que $\dfrac{1}{\lambda} \leqslant \dfrac{1}{1 - e^{-\lambda}} \leqslant \dfrac{1}{\lambda} + 1$.

**2. d)** Démontrez que $E(N) - E(T)$ tend vers $\dfrac{1}{2}$ quand $\lambda$ tend vers $0$. Interprétez.

**3.** On allume le même jour deux ampoules qui fonctionnent indépendamment. Soient $N_1$ et $N_2$ les numéros des jours où l'on constate leurs pannes : ces variables sont indépendantes et suivent la loi géométrique de paramètre $p$. On note $q = 1 - p$ et

$$\begin{gathered} M = \min(N_1, N_2), \\[1mm] S = \max(N_1, N_2), \\[1mm] D = S - M. \end{gathered}$$

**3. a)** Calculez $P(M \geqslant m)$ pour $m \in \mathbb{N}^*$. Déduisez-en que $M$ suit la loi géométrique de paramètre $1 - q^2$.

**3. b)** Soient $m \in \mathbb{N}^*$ et $d \in \mathbb{N}$. Calculez $P(M = m \text{ et } D = d)$ ; on distinguera $d = 0$ et $d \geqslant 1$.

**3. c)** Déterminez la loi de $D$, et démontrez que $M$ et $D$ sont indépendantes.

**3. d)** Calculez la covariance de $M$ et $S$. Les variables $M$ et $S$ sont-elles indépendantes ?

**4.** Soit $a$ un réel strictement positif. Une ville allume le même jour $n$ ampoules indépendantes, dont la durée de vie suit la loi exponentielle de paramètre $\frac{a}{n}$. On note $K_n$ le nombre d'ampoules dont la panne est constatée dès le premier jour. Précisez la loi de $K_n$ puis, pour $k \in \mathbb{N}$ fixé, déterminez $\displaystyle\lim_{n \to +\infty} P(K_n = k)$. Quelle loi reconnaît-on ?`,
        corrige: r`**1. a)** Pour $t \geqslant 0$ :

$$\begin{aligned} P(T > t) &= 1 - \int_0^t \lambda e^{-\lambda x}\,dx \\ &= 1 - \left[-e^{-\lambda x}\right]_0^t \\ &= e^{-\lambda t}. \end{aligned}$$

Soient $s, t \geqslant 0$. L'événement $\{T > s + t\}$ est inclus dans $\{T > s\}$, et $P(T > s) = e^{-\lambda s} \neq 0$. Donc

$$\begin{aligned} P(T > s+t \mid T > s) &= \frac{P(T > s+t)}{P(T > s)} \\ &= \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} \\ &= e^{-\lambda t} \\ &= P(T > t). \end{aligned}$$

La loi est **sans mémoire** : une ampoule qui a déjà fonctionné $s$ jours a la même loi de durée de vie restante qu'une ampoule neuve.

**1. b)** Soit $B > 0$. On intègre par parties, avec $x \mapsto x$ et $x \mapsto -e^{-\lambda x}$ de classe $\mathcal{C}^1$ :

$$\begin{aligned} \int_0^B \lambda xe^{-\lambda x}\,dx &= \left[-xe^{-\lambda x}\right]_0^B + \int_0^B e^{-\lambda x}\,dx \\ &= -Be^{-\lambda B} + \frac{1 - e^{-\lambda B}}{\lambda}. \end{aligned}$$

Quand $B$ tend vers $+\infty$, $Be^{-\lambda B}$ tend vers $0$ par croissances comparées. L'intégrale converge (la fonction est positive), donc $T$ a une espérance et $E(T) = \dfrac{1}{\lambda}$.

**2. a)** $T$ est positive presque sûrement, donc $N$ prend presque sûrement ses valeurs dans $\mathbb{N}^*$. Soit $k \in \mathbb{N}^*$. On a $N = k$ si, et seulement si, $\lfloor T \rfloor = k - 1$, c'est-à-dire $k - 1 \leqslant T < k$. Comme $T$ a une densité, $P(T \geqslant t) = P(T > t)$, donc

$$\begin{aligned} P(N = k) &= e^{-\lambda(k-1)} - e^{-\lambda k} \\ &= \left(e^{-\lambda}\right)^{k-1}\left(1 - e^{-\lambda}\right). \end{aligned}$$

Avec $p = 1 - e^{-\lambda} \in {]0 ; 1[}$, on lit $P(N = k) = p(1-p)^{k-1}$ : c'est la loi géométrique de paramètre $p$.

**2. b)** La série entière $\sum x^k$ a pour rayon de convergence $1$ et pour somme $\frac{1}{1-x}$ sur $]-1 ; 1[$. On dérive terme à terme : $\displaystyle\sum_{k=1}^{+\infty} kx^{k-1} = \frac{1}{(1-x)^2}$ pour $|x| < 1$. La série à termes positifs $\sum kP(N = k)$ converge donc, et

$$E(N) = p\sum_{k=1}^{+\infty} k(1-p)^{k-1} = \frac{p}{p^2} = \frac{1}{p}.$$

**2. c)** Par définition de la partie entière, $\lfloor T \rfloor \leqslant T < \lfloor T \rfloor + 1$, c'est-à-dire $N - 1 \leqslant T < N$, ou encore $T < N \leqslant T + 1$. L'espérance est croissante et linéaire, donc $E(T) \leqslant E(N) \leqslant E(T) + 1$. On remplace $E(T)$ par $\frac{1}{\lambda}$ et $E(N)$ par $\frac{1}{1 - e^{-\lambda}}$.

**2. d)** Quand $\lambda$ tend vers $0$, $e^{-\lambda} = 1 - \lambda + \frac{\lambda^2}{2} + o(\lambda^2)$, donc $1 - e^{-\lambda} = \lambda\left(1 - \frac{\lambda}{2} + o(\lambda)\right)$ et

$$\begin{aligned} E(N) &= \frac{1}{\lambda} \times \frac{1}{1 - \frac{\lambda}{2} + o(\lambda)} \\ &= \frac{1}{\lambda}\left(1 + \frac{\lambda}{2} + o(\lambda)\right) \\ &= \frac{1}{\lambda} + \frac{1}{2} + o(1). \end{aligned}$$

Ainsi $E(N) - E(T) \to \frac{1}{2}$. Quand les ampoules durent longtemps, relever l'état une fois par jour fait surestimer la durée de vie d'une demi-journée en moyenne : l'instant de la panne se répartit à peu près uniformément dans la journée.

**3. a)** Pour $m \in \mathbb{N}^*$, $P(N_1 \geqslant m) = \displaystyle\sum_{k=m}^{+\infty} pq^{k-1} = p\,\frac{q^{m-1}}{1-q} = q^{m-1}$. Le minimum est supérieur ou égal à $m$ quand les deux nombres le sont. Par indépendance,

$$\begin{aligned} P(M \geqslant m) &= P(N_1 \geqslant m)P(N_2 \geqslant m) \\ &= q^{2(m-1)}. \end{aligned}$$

Comme $M$ est à valeurs entières,

$$\begin{aligned} P(M = m) &= P(M \geqslant m) - P(M \geqslant m+1) \\ &= q^{2(m-1)} - q^{2m} \\ &= \left(q^2\right)^{m-1}\left(1 - q^2\right). \end{aligned}$$

$M$ suit donc la loi géométrique de paramètre $1 - q^2$.

**3. b)** *Cas $d = 0$.* L'événement est $\{N_1 = m\} \cap \{N_2 = m\}$. Par indépendance, sa probabilité est $\left(pq^{m-1}\right)^2 = p^2q^{2(m-1)}$.

*Cas $d \geqslant 1$.* L'événement est la réunion des deux événements incompatibles $\{N_1 = m,\ N_2 = m + d\}$ et $\{N_1 = m + d,\ N_2 = m\}$, de même probabilité $pq^{m-1} \times pq^{m+d-1}$. Donc

$$P(M = m \text{ et } D = d) = 2p^2q^{2(m-1)+d}.$$

**3. c)** Les événements $\{M = m\}$, $m \in \mathbb{N}^*$, forment un système complet d'événements. D'après la formule des probabilités totales, et comme $\displaystyle\sum_{m=1}^{+\infty} q^{2(m-1)} = \frac{1}{1-q^2}$ avec $1 - q^2 = (1-q)(1+q) = p(1+q)$ :

$$\begin{gathered} P(D = 0) = \frac{p^2}{1-q^2} = \frac{p}{1+q}, \\[1mm] P(D = d) = \frac{2p^2q^d}{1-q^2} = \frac{2pq^d}{1+q} \quad (d \geqslant 1). \end{gathered}$$

Vérifions l'indépendance. Pour $m \in \mathbb{N}^*$ et $d \geqslant 1$ :

$$\begin{aligned} P(M &= m)P(D = d) \\ &= q^{2(m-1)}(1-q^2) \times \frac{2p^2q^d}{1-q^2} \\ &= 2p^2q^{2(m-1)+d} \\ &= P(M = m \text{ et } D = d). \end{aligned}$$

Le même calcul, sans le facteur $2q^d$, donne l'égalité pour $d = 0$. Donc $M$ et $D$ sont **indépendantes** : le jour de la première panne ne renseigne pas sur l'écart entre les deux pannes.

**3. d)** On a $S = M + D$. Les variables $N_1$ et $N_2$ ont une variance, donc $M$, $S$ et $D$ aussi (car $0 \leqslant M$, $S$, $D \leqslant N_1 + N_2$). Par linéarité à droite de la covariance, et comme $M$ et $D$ sont indépendantes,

$$\begin{aligned} \mathrm{Cov}(M, S) &= V(M) + \mathrm{Cov}(M, D) \\ &= V(M) + 0 \\ &= \frac{q^2}{(1-q^2)^2}. \end{aligned}$$

On a utilisé la variance de la loi géométrique de paramètre $1 - q^2$. Comme $0 < q < 1$, cette covariance n'est pas nulle : $M$ et $S$ **ne sont pas indépendantes**.

**4.** Chaque ampoule tombe en panne le premier jour avec la probabilité $p_n = 1 - e^{-a/n}$, d'après 2. a). On répète $n$ fois, de façon indépendante, une même épreuve de Bernoulli de probabilité de succès $p_n$ : $K_n$ suit la loi binomiale de paramètres $n$ et $p_n$.

Soit $k \in \mathbb{N}$ fixé et $n \geqslant k$ :

$$\begin{aligned} P(K_n = k) &= \binom{n}{k}p_n^k(1-p_n)^{n-k} \\ &= \binom{n}{k}p_n^k\,e^{-a(n-k)/n}. \end{aligned}$$

Quand $n$ tend vers $+\infty$ :

• $\displaystyle\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!} \sim \frac{n^k}{k!}$, car c'est un produit de $k$ facteurs équivalents à $n$, avec $k$ fixé ;

• $p_n = 1 - e^{-a/n} \sim \frac{a}{n}$, donc $p_n^k \sim \frac{a^k}{n^k}$ ;

• $e^{-a(n-k)/n} = e^{-a}e^{ak/n} \to e^{-a}$.

Par produit, $\displaystyle\lim_{n \to +\infty} P(K_n = k) = e^{-a}\frac{a^k}{k!}$. On reconnaît la loi de Poisson de paramètre $a$.`,
        bareme: [
          'Question 1 : 1 point, dont 0,5 pour l’espérance, avec la convergence de l’intégrale',
          'Question 2 : 1,5 point, dont 0,5 pour la loi de N et 0,5 pour l’encadrement et la limite',
          'Question 3 : 2 points, dont 0,5 pour la loi de M, 1 pour la loi du couple et l’indépendance, 0,5 pour la covariance',
          'Question 4 : 0,5 point, avec la justification de la loi binomiale'
        ],
        conseils: r`Distinguez toujours la variable aléatoire $M$, l'événement $\{M = m\}$ et le nombre $P(M = m)$. Pour l'indépendance de deux variables, l'égalité $P(M = m \text{ et } D = d) = P(M = m)P(D = d)$ se vérifie pour **tous** les couples $(m, d)$, y compris ceux où $d = 0$. À la question 4, l'exposant $k$ est fixé : c'est ce qui autorise à élever un équivalent à la puissance $k$.`
      }
    ]
  });

  window.MATHS_SUJETS.push({
    id: 'capes-bac3-ecrit1-2',
    level: 'capes',
    concours: 'CAPES externe de mathématiques, voie bac+3',
    epreuve: 'Première épreuve écrite',
    titre: 'Sujet 2 : équation fonctionnelle, périodes décimales, courbe et triangle',
    duree: '4 h', points: 20, calculatrice: false, noteCalculatrice: 'Ce sujet est conçu pour s’en passer ; vérifiez la règle de votre session.',
    titreTag: 'CAPES maths bac+3 : sujet corrigé de l’écrit 1, n° 2',
    description: 'Deuxième sujet d’entraînement au premier écrit du CAPES de maths bac+3 : séries de fonctions, arithmétique, groupes, géométrie. Corrigé détaillé.',
    intro: r`Quatre exercices indépendants, complémentaires de ceux du sujet 1 : un vrai ou faux, une équation fonctionnelle résolue par une série de fonctions, l'arithmétique des développements décimaux et un exercice de géométrie. Tout se traite sans calculatrice.`,
    chapitres: ['L1-CMP', 'L1-TAY', 'L1-INT', 'L1-GEO', 'L2-SER', 'L2-ING', 'L2-CRB', 'L2-CAL', 'L3-SDF', 'L3-GRP1', 'L3-ANN', 'capes-09', 'capes-10', 'capes-11'],
    parties: [
      {
        titre: 'Exercice 1 : vrai ou faux', points: 4, duree: '35 min', chapitres: ['L1-LOG', 'L1-CMP', 'L1-TAY', 'L2-CAL', 'L2-PRB', 'L3-ANN', 'capes-10', 'capes-11'],
        enonce: r`Les quatre exercices du sujet sont indépendants. Dans un exercice, un résultat de l'énoncé peut être admis pour traiter la suite.

Pour chacune des assertions suivantes, dites si elle est vraie ou fausse, puis **justifiez** : une démonstration si elle est vraie, un contre-exemple vérifié si elle est fausse. Une réponse sans justification n'est pas prise en compte.

**1.** Sur $\mathbb{R}$, la relation définie par « $x \mathrel{\mathcal{R}} y$ si, et seulement si, $|x - y| \leqslant 1$ » est une relation d'équivalence.

**2.** Soient $(u_n)$ et $(v_n)$ deux suites de réels strictement positifs. Si $u_n \sim v_n$, alors $e^{u_n} \sim e^{v_n}$.

**3.** Le polynôme $X^4 + 1$ est irréductible dans $\mathbb{R}[X]$.

**4.** $\displaystyle\lim_{x \to 0} (\cos x)^{1/x^2} = \frac{1}{\sqrt{e}}$.

**5.** Si deux variables aléatoires ont une covariance nulle, alors elles sont indépendantes.

**6.** Dans le plan euclidien, la composée de deux symétries orthogonales par rapport à des droites est une translation ou une rotation (l'identité étant comptée parmi les translations).

**7.** La fonction $f$ définie sur $\mathbb{R}^2$ par $f(0, 0) = 0$ et $f(x, y) = \dfrac{x^2y}{x^4 + y^2}$ si $(x, y) \neq (0, 0)$ est continue en $(0, 0)$.

**8.** Dans l'anneau $\mathbb{Z}/100\mathbb{Z}$, la classe de $37$ est inversible, et son inverse est la classe de $73$.`,
        corrige: r`**1.** **Fausse.** La relation est réflexive et symétrique, mais elle n'est pas transitive : $|0 - 1| \leqslant 1$ et $|1 - 2| \leqslant 1$, alors que $|0 - 2| = 2 > 1$.

**2.** **Fausse.** Prenons $u_n = n + 1$ et $v_n = n + 2$. On a $\frac{u_n}{v_n} \to 1$, donc $u_n \sim v_n$. Mais $\dfrac{e^{u_n}}{e^{v_n}} = e^{-1}$ pour tout $n$, et ce quotient ne tend pas vers $1$.

En fait, $e^{u_n} \sim e^{v_n}$ équivaut à $u_n - v_n \to 0$, ce qui est une autre condition.

**3.** **Fausse.** On complète un carré :

$$\begin{aligned} X^4 + 1 &= (X^2 + 1)^2 - 2X^2 \\ &= \left(X^2 + \sqrt{2}X + 1\right) \\ &\quad \times \left(X^2 - \sqrt{2}X + 1\right). \end{aligned}$$

C'est un produit de deux polynômes réels non constants. Ne pas avoir de racine réelle ne suffit donc pas pour être irréductible dans $\mathbb{R}[X]$ : les irréductibles sont les polynômes de degré $1$ et ceux de degré $2$ sans racine réelle.

**4.** **Vraie.** Pour $x$ proche de $0$ et non nul, $\cos x > 0$ et $(\cos x)^{1/x^2} = \exp\left(\frac{\ln(\cos x)}{x^2}\right)$. Or $\cos x = 1 - \frac{x^2}{2} + o(x^2)$, donc $\ln(\cos x) = -\frac{x^2}{2} + o(x^2)$ et $\frac{\ln(\cos x)}{x^2} \to -\frac{1}{2}$. Par continuité de l'exponentielle, la limite est $e^{-1/2} = \frac{1}{\sqrt{e}}$.

**5.** **Fausse.** Soit $X$ de loi uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$. Alors $E(X) = 0$ et $E(XY) = E(X^3) = 0$, donc $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0$.

Pourtant $P(X = 0 \text{ et } Y = 1) = 0$, alors que $P(X = 0)P(Y = 1) = \frac{1}{3} \times \frac{2}{3} \neq 0$ : les variables ne sont pas indépendantes. Seule la réciproque de l'assertion est vraie, pour des variables qui ont une variance.

**6.** **Vraie.** Dans le plan complexe, une symétrie orthogonale par rapport à une droite s'écrit $z \mapsto a\bar{z} + b$ avec $|a| = 1$. Soient $s_1 : z \mapsto a_1\bar{z} + b_1$ et $s_2 : z \mapsto a_2\bar{z} + b_2$. Alors

$$\begin{aligned} s_1 \circ s_2(z) &= a_1\overline{(a_2\bar{z} + b_2)} + b_1 \\ &= a_1\overline{a_2}\,z + a_1\overline{b_2} + b_1. \end{aligned}$$

C'est une application $z \mapsto \alpha z + \beta$ avec $|\alpha| = |a_1||a_2| = 1$. Si $\alpha = 1$, c'est une translation. Sinon, elle a un unique point fixe et c'est une rotation d'angle $\arg \alpha$.

*Autre méthode, géométrique :* si les droites sont parallèles, la composée est une translation ; si elles sont sécantes en $\Omega$, c'est une rotation de centre $\Omega$, d'angle double de l'angle des droites.

**7.** **Fausse.** Pour tout réel $x \neq 0$, $f(x, x^2) = \dfrac{x^4}{x^4 + x^4} = \dfrac{1}{2}$. Quand $x$ tend vers $0$, le point $(x, x^2)$ tend vers $(0, 0)$ mais $f(x, x^2)$ ne tend pas vers $f(0, 0) = 0$.

*Remarque :* le long de chaque droite passant par l'origine, $f$ tend pourtant vers $0$. Étudier les droites ne suffit pas.

**8.** **Vraie.** $37 \times 73 = 2701 = 27 \times 100 + 1$, donc $37 \times 73 \equiv 1 \pmod{100}$.`,
        bareme: ['Questions 1 à 8 : 0,5 point chacune, soit 4 points. Aucun point pour « vrai » ou « faux » sans justification ; un contre-exemple doit être vérifié'],
        conseils: r`À la question 8, il suffit de vérifier l'inverse proposé : inutile de dérouler l'algorithme d'Euclide. À la question 2, retenez qu'on ne compose pas un équivalent par une fonction, même continue ; on peut seulement le multiplier, le diviser ou l'élever à une puissance fixe.`
      },
      {
        titre: 'Exercice 2 : une équation fonctionnelle', points: 6, duree: '1 h 15', chapitres: ['L3-SDF', 'L2-SER', 'L2-ING', 'L1-INT', 'capes-06', 'capes-09'],
        enonce: r`On cherche les fonctions $f : {]0 ; +\infty[} \to \mathbb{R}$, **décroissantes** sur $]0 ; +\infty[$, telles que

$$(E) \qquad \forall x > 0, \quad f(x) + f(x+1) = \frac{1}{x}.$$

### Partie A : propriétés d'une solution

Dans cette partie, $f$ est une fonction décroissante sur $]0 ; +\infty[$ qui vérifie $(E)$.

**1. a)** Démontrez que $f(x) \geqslant \dfrac{1}{2x}$ pour tout $x > 0$, et que $f(x) \leqslant \dfrac{1}{2(x-1)}$ pour tout $x > 1$.

**1. b)** Déduisez-en un équivalent simple de $f(x)$ quand $x$ tend vers $+\infty$.

**1. c)** Démontrez que $f(x) \sim \dfrac{1}{x}$ quand $x$ tend vers $0$ par valeurs strictement positives.

**2.** Soit $g$ une fonction décroissante sur $]0 ; +\infty[$ qui vérifie aussi $(E)$, et $h = f - g$.

**2. a)** Exprimez $h(x + n)$ en fonction de $h(x)$, pour $x > 0$ et $n \in \mathbb{N}$.

**2. b)** Démontrez que $f = g$. *Le problème a donc au plus une solution.*

### Partie B : construction de la solution

Pour $x > 0$ et $n \in \mathbb{N}$, on pose $u_n(x) = \dfrac{(-1)^n}{n + x}$.

**3. a)** Démontrez que la série $\sum u_n(x)$ converge pour tout $x > 0$. On note $S(x)$ sa somme. Vérifiez que $S$ vérifie $(E)$.

**3. b)** Démontrez que la série de fonctions $\sum u_n$ converge uniformément sur $]0 ; +\infty[$. Converge-t-elle normalement sur cet intervalle ?

**4. a)** Démontrez que $S$ est de classe $\mathcal{C}^1$ sur $]0 ; +\infty[$ et exprimez $S'(x)$ comme somme d'une série.

**4. b)** Déduisez-en que $S$ est décroissante, puis concluez.

### Partie C : une forme intégrale

**5.** Démontrez que, pour tout $x > 0$, l'intégrale $J(x) = \displaystyle\int_0^1 \frac{t^{x-1}}{1+t}\,dt$ converge, puis que $J = S$. *On utilisera la question 2.*

**6.** Calculez $S(1)$ et $S\left(\frac{1}{2}\right)$ (on pourra poser $t = u^2$). Déduisez-en la valeur de $\displaystyle\sum_{n=0}^{+\infty} \frac{(-1)^n}{2n+1}$, puis celle de $S\left(\frac{5}{2}\right)$.

**7.** Démontrez, à l'aide de deux intégrations par parties, que

$$S(x) \underset{x \to +\infty}{=} \frac{1}{2x} + \frac{1}{4x^2} + o\left(\frac{1}{x^2}\right).$$`,
        corrige: r`**1. a)** Soit $x > 0$. Comme $f$ est décroissante, $f(x+1) \leqslant f(x)$. Donc

$$\begin{aligned} 2f(x+1) &\leqslant f(x) + f(x+1) \\ &= \frac{1}{x} \\ &\leqslant 2f(x). \end{aligned}$$

L'inégalité de droite donne $f(x) \geqslant \frac{1}{2x}$. L'inégalité de gauche s'écrit $f(x+1) \leqslant \frac{1}{2x}$ pour tout $x > 0$. En l'appliquant à $x - 1$, avec $x > 1$, on obtient $f(x) \leqslant \frac{1}{2(x-1)}$.

**1. b)** Pour $x > 1$, on multiplie l'encadrement par $2x > 0$ : $1 \leqslant 2xf(x) \leqslant \frac{x}{x-1}$. Le membre de droite tend vers $1$, donc, par encadrement, $2xf(x) \to 1$. Ainsi $f(x) \sim \dfrac{1}{2x}$ quand $x \to +\infty$.

**1. c)** Pour $x > 0$, $xf(x) = 1 - xf(x+1)$. D'après 1. a), $f$ est positive, et comme $f$ est décroissante, $0 \leqslant f(x+1) \leqslant f(1)$. Donc $xf(x+1) \to 0$ quand $x \to 0^+$, puis $xf(x) \to 1$, c'est-à-dire $f(x) \sim \frac{1}{x}$.

**2. a)** En soustrayant les deux relations $(E)$, on obtient $h(x) + h(x+1) = 0$, donc $h(x+1) = -h(x)$ pour tout $x > 0$. Par une récurrence immédiate, $h(x+n) = (-1)^nh(x)$ pour tout $n \in \mathbb{N}$.

**2. b)** D'après 1. b), $f$ et $g$ tendent vers $0$ en $+\infty$, donc $h$ aussi. Fixons $x > 0$. Pour tout $n \in \mathbb{N}$, $|h(x)| = |h(x+n)|$. Quand $n$ tend vers $+\infty$, le membre de droite tend vers $0$, et le membre de gauche ne dépend pas de $n$ : $h(x) = 0$. C'est vrai pour tout $x > 0$, donc $f = g$.

**3. a)** Soit $x > 0$. La suite $\left(\frac{1}{n+x}\right)_{n \in \mathbb{N}}$ est positive, décroissante et tend vers $0$. D'après la règle spéciale des séries alternées, $\sum u_n(x)$ converge. De plus, en changeant d'indice ($k = n + 1$) :

$$\begin{aligned} S(x+1) &= \sum_{n=0}^{+\infty} \frac{(-1)^n}{n+1+x} \\ &= -\sum_{k=1}^{+\infty} \frac{(-1)^k}{k+x} \\ &= -\left(S(x) - \frac{1}{x}\right). \end{aligned}$$

Donc $S(x) + S(x+1) = \frac{1}{x}$.

**3. b)** Pour une série alternée, le reste est majoré en valeur absolue par le premier terme négligé. Pour tout $n \in \mathbb{N}$ et tout $x > 0$ :

$$\left|\sum_{k=n+1}^{+\infty} u_k(x)\right| \leqslant \frac{1}{n+1+x} \leqslant \frac{1}{n+1}.$$

Le majorant ne dépend pas de $x$ et tend vers $0$ : la convergence est **uniforme** sur $]0 ; +\infty[$.

Elle n'est **pas normale** : pour $n \geqslant 1$, la borne supérieure de $|u_n(x)| = \frac{1}{n+x}$ sur $]0 ; +\infty[$ vaut $\frac{1}{n}$, et la série de terme général $\frac{1}{n}$ diverge.

**4. a)** Chaque $u_n$ est de classe $\mathcal{C}^1$ sur $]0 ; +\infty[$, avec $u_n'(x) = \dfrac{(-1)^{n+1}}{(n+x)^2}$. Pour $n \geqslant 1$ et $x > 0$, $|u_n'(x)| \leqslant \frac{1}{n^2}$, terme général d'une série de Riemann convergente. La série $\sum u_n'$ converge donc normalement (à partir du rang $1$), donc uniformément, sur $]0 ; +\infty[$. Comme $\sum u_n$ converge simplement, le théorème de dérivation terme à terme s'applique : $S$ est de classe $\mathcal{C}^1$ et

$$S'(x) = \sum_{n=0}^{+\infty} \frac{(-1)^{n+1}}{(n+x)^2}.$$

**4. b)** Soit $x > 0$. Cette série est alternée, et la valeur absolue de son terme général décroît vers $0$. Sa somme est donc du signe de son premier terme, $-\frac{1}{x^2} < 0$. Ainsi $S'(x) \leqslant 0$ : $S$ est décroissante.

*Conclusion :* $S$ est décroissante et vérifie $(E)$. D'après la question 2, c'est **l'unique solution** du problème.

**5.** La fonction $t \mapsto \frac{t^{x-1}}{1+t}$ est continue et positive sur $]0 ; 1]$, et majorée par $t^{x-1} = \frac{1}{t^{1-x}}$. Comme $1 - x < 1$, l'intégrale de Riemann $\int_0^1 \frac{dt}{t^{1-x}}$ converge. Par comparaison, $J(x)$ existe.

*$J$ vérifie $(E)$.* Pour $x > 0$, par linéarité,

$$\begin{aligned} J(x) + J(x+1) &= \int_0^1 \frac{t^{x-1} + t^x}{1+t}\,dt \\ &= \int_0^1 t^{x-1}\,dt \\ &= \frac{1}{x}. \end{aligned}$$

*$J$ est décroissante.* Si $0 < x \leqslant y$, alors, pour tout $t \in {]0 ; 1]}$, $t^{y-1} \leqslant t^{x-1}$. Par croissance de l'intégrale, $J(y) \leqslant J(x)$.

Le problème a une unique solution, donc $J = S$.

**6.** $S(1) = \displaystyle\int_0^1 \frac{dt}{1+t} = \big[\ln(1+t)\big]_0^1 = \ln 2$.

Pour $x = \frac{1}{2}$, on pose $t = u^2$, changement de variable de classe $\mathcal{C}^1$ et strictement croissant de $]0 ; 1]$ sur $]0 ; 1]$, avec $dt = 2u\,du$ et $t^{-1/2} = \frac{1}{u}$ :

$$\begin{aligned} S\left(\tfrac{1}{2}\right) &= \int_0^1 \frac{t^{-1/2}}{1+t}\,dt \\ &= \int_0^1 \frac{2\,du}{1+u^2} \\ &= 2\arctan 1 \\ &= \frac{\pi}{2}. \end{aligned}$$

Or $S\left(\frac{1}{2}\right) = \displaystyle\sum_{n=0}^{+\infty} \frac{(-1)^n}{n + \frac{1}{2}} = 2\sum_{n=0}^{+\infty} \frac{(-1)^n}{2n+1}$. Donc $\displaystyle\sum_{n=0}^{+\infty} \frac{(-1)^n}{2n+1} = \frac{\pi}{4}$.

On applique deux fois $(E)$ : $S\left(\frac{3}{2}\right) = 2 - \frac{\pi}{2}$, puis

$$S\left(\tfrac{5}{2}\right) = \frac{2}{3} - S\left(\tfrac{3}{2}\right) = \frac{\pi}{2} - \frac{4}{3}.$$

**7.** Soit $x > 1$. Les fonctions $t \mapsto \frac{t^x}{x}$ et $t \mapsto \frac{1}{1+t}$ sont de classe $\mathcal{C}^1$ sur $[0 ; 1]$ : on peut intégrer par parties, en intégrant $t^{x-1}$ et en dérivant $\frac{1}{1+t}$ :

$$\begin{aligned} J(x) &= \left[\frac{t^x}{x(1+t)}\right]_0^1 + \frac{1}{x}\int_0^1 \frac{t^x}{(1+t)^2}\,dt \\ &= \frac{1}{2x} + \frac{1}{x}\int_0^1 \frac{t^x}{(1+t)^2}\,dt. \end{aligned}$$

On recommence avec la dernière intégrale, où $t \mapsto \frac{t^{x+1}}{x+1}$ et $t \mapsto \frac{1}{(1+t)^2}$ sont aussi de classe $\mathcal{C}^1$ sur $[0 ; 1]$ :

$$\begin{aligned} \int_0^1 &\frac{t^x}{(1+t)^2}\,dt \\ &= \frac{1}{4(x+1)} + \frac{2}{x+1}\int_0^1 \frac{t^{x+1}}{(1+t)^3}\,dt. \end{aligned}$$

Enfin $0 \leqslant \displaystyle\int_0^1 \frac{t^{x+1}}{(1+t)^3}\,dt \leqslant \int_0^1 t^{x+1}\,dt = \frac{1}{x+2}$. En rassemblant,

$$\begin{gathered} S(x) = \frac{1}{2x} + \frac{1}{4x(x+1)} + R(x), \\[1mm] 0 \leqslant R(x) \leqslant \frac{2}{x(x+1)(x+2)} \leqslant \frac{2}{x^3}. \end{gathered}$$

Donc $R(x) = o\left(\frac{1}{x^2}\right)$. De plus $\frac{1}{4x(x+1)} \sim \frac{1}{4x^2}$, c'est-à-dire $\frac{1}{4x(x+1)} = \frac{1}{4x^2} + o\left(\frac{1}{x^2}\right)$. On obtient le développement annoncé.`,
        bareme: [
          'Question 1 : 1 point, dont 0,5 pour les deux inégalités',
          'Question 2 : 1 point, dont 0,5 pour le passage à la limite à x fixé',
          'Question 3 : 1 point, dont 0,5 pour la majoration uniforme du reste',
          'Question 4 : 1 point, dont 0,5 pour les hypothèses du théorème de dérivation',
          'Question 5 : 0,5 point, convergence comprise',
          'Question 6 : 0,5 point pour les quatre valeurs',
          'Question 7 : 1 point, dont 0,5 pour la majoration du dernier terme'
        ],
        conseils: r`Ce problème montre l'intérêt d'un résultat d'**unicité** : pour prouver que $J = S$, on ne calcule rien, on vérifie que $J$ remplit les conditions. À la question 3, la convergence uniforme ne peut pas se déduire d'une convergence normale, qui n'a pas lieu ici : il faut majorer le reste.`
      },
      {
        titre: 'Exercice 3 : la période d’un développement décimal', points: 5, duree: '1 h 05', chapitres: ['capes-10', 'L3-GRP1', 'L3-GRP2', 'L3-ANN', 'L2-SER'],
        enonce: r`Dans tout l'exercice, $n$ désigne un entier supérieur ou égal à $2$ et **premier avec $10$**. On note $\overline{k}$ la classe d'un entier $k$ dans $\mathbb{Z}/n\mathbb{Z}$, et $G_n$ le groupe multiplicatif des éléments inversibles de l'anneau $\mathbb{Z}/n\mathbb{Z}$. Son cardinal est $\varphi(n)$, où $\varphi$ est l'indicatrice d'Euler.

On rappelle que, dans un groupe fini, l'ordre d'un élément divise le cardinal du groupe, et que si $x$ est d'ordre $\omega$, alors $x^k$ est l'élément neutre si, et seulement si, $\omega$ divise $k$.

**1. a)** Justifiez que $\overline{10}$ appartient à $G_n$. On note $\omega(n)$ son ordre dans $G_n$.

**1. b)** Déterminez $\omega(3)$, $\omega(7)$, $\omega(11)$, $\omega(13)$ et $\omega(37)$.

**2.** On pose $\ell = \omega(n)$ et $a = \dfrac{10^\ell - 1}{n}$.

**2. a)** Justifiez que $a$ est un entier tel que $1 \leqslant a < 10^\ell$, puis que $\dfrac{1}{n} = \displaystyle\sum_{j=1}^{+\infty} \frac{a}{10^{j\ell}}$. Que peut-on dire des décimales de $\frac{1}{n}$ ?

**2. b)** Donnez le développement décimal de $\frac{1}{7}$ et de $\frac{1}{37}$.

**2. c)** Réciproquement, soit $k \in \mathbb{N}^*$. On suppose que les décimales de $\frac{1}{n}$ se répètent par blocs de longueur $k$ dès la virgule, c'est-à-dire qu'il existe un entier $b$ tel que $\frac{1}{n} = \displaystyle\sum_{j=1}^{+\infty} \frac{b}{10^{jk}}$. Démontrez que $\omega(n)$ divise $k$. *La longueur de la plus petite période est donc $\omega(n)$.*

**3.** Déterminez tous les entiers $n$ (premiers avec $10$, supérieurs ou égaux à $2$) tels que $\omega(n) = 1$, puis $\omega(n) = 2$, puis $\omega(n) = 3$.

**4.** Soient $u$ et $v$ deux entiers supérieurs ou égaux à $2$, premiers entre eux et premiers avec $10$. Démontrez que $\omega(uv)$ est le ppcm de $\omega(u)$ et de $\omega(v)$. Calculez $\omega(407)$, sachant que $407 = 11 \times 37$.

**5.** Dans cette question, $p$ est un nombre premier, différent de $2$ et de $5$, tel que $\omega(p)$ est **pair** : on pose $\omega(p) = 2m$. La période de $\frac{1}{p}$ comporte donc $2m$ chiffres (on écrit les zéros de tête). On note $A$ le nombre formé par les $m$ premiers et $B$ le nombre formé par les $m$ derniers.

**5. a)** Démontrez que $10^m \equiv -1 \pmod p$.

**5. b)** On pose $c = \dfrac{10^m + 1}{p}$. Démontrez que $A = c - 1$ et $B = 10^m - c$, puis calculez $A + B$. Vérifiez le résultat pour $p = 7$.

**5. c)** Calculez les six chiffres de la période de $\frac{1}{21}$. Le résultat de 5. b) reste-t-il vrai si $p$ n'est pas premier ?

**6.** On fait agir le sous-groupe $H$ de $G_{13}$ engendré par $\overline{10}$ sur l'ensemble $G_{13}$ par multiplication : $(h, x) \mapsto hx$.

**6. a)** Déterminez les orbites de cette action.

**6. b)** Expliquez pourquoi les périodes des douze fractions $\frac{1}{13}, \frac{2}{13}, \ldots, \frac{12}{13}$ s'obtiennent toutes à partir de deux d'entre elles, par permutation circulaire des chiffres.`,
        corrige: r`**1. a)** Comme $n$ et $10$ sont premiers entre eux, le théorème de Bézout donne deux entiers $s$ et $t$ tels que $10s + nt = 1$. Donc $\overline{10} \times \overline{s} = \overline{1}$ : $\overline{10}$ est inversible.

**1. b)** On calcule les puissances successives de $10$ jusqu'à trouver $1$.

• Modulo $3$ : $10 \equiv 1$, donc $\omega(3) = 1$.

• Modulo $7$ : $10 \equiv 3$, $10^2 \equiv 2$, $10^3 \equiv 6$. L'ordre divise $\varphi(7) = 6$ et ne vaut ni $1$, ni $2$, ni $3$. Donc $\omega(7) = 6$.

• Modulo $11$ : $10 \equiv -1$ et $10^2 \equiv 1$, donc $\omega(11) = 2$.

• Modulo $13$ : $10 \equiv -3$, $10^2 \equiv 9$, $10^3 \equiv -27 \equiv -1$, $10^4 \equiv 3$ et $10^6 \equiv 1$. L'ordre divise $6$, et ne vaut ni $1$, ni $2$, ni $3$. Donc $\omega(13) = 6$.

• Modulo $37$ : $10 \not\equiv 1$ et $10^3 - 1 = 999 = 27 \times 37$. L'ordre divise $3$ et ne vaut pas $1$ : $\omega(37) = 3$.

**2. a)** Par définition de $\ell$, $10^\ell \equiv 1 \pmod n$, donc $n$ divise $10^\ell - 1$ et $a$ est un entier. Comme $\ell \geqslant 1$, on a $10^\ell - 1 > 0$, donc $a \geqslant 1$ ; et $a \leqslant 10^\ell - 1$ car $n \geqslant 1$.

La série proposée est géométrique, de raison $10^{-\ell} \in {]0 ; 1[}$. Sa somme est

$$a \times \frac{10^{-\ell}}{1 - 10^{-\ell}} = \frac{a}{10^\ell - 1} = \frac{1}{n}.$$

Comme $1 \leqslant a < 10^\ell$, l'entier $a$ s'écrit avec $\ell$ chiffres, en ajoutant au besoin des zéros à gauche. Le terme $\frac{a}{10^{j\ell}}$ place ces $\ell$ chiffres dans le $j$-ième bloc de $\ell$ décimales. Les décimales de $\frac{1}{n}$ sont donc **périodiques dès la virgule** : le bloc de $\ell$ chiffres formé par $a$ se répète indéfiniment. (Ces chiffres ne sont pas tous égaux à $9$, car $a = \frac{10^\ell - 1}{n} < 10^\ell - 1$ : c'est bien le développement décimal propre.)

**2. b)** $\frac{10^6 - 1}{7} = 142\,857$, donc $\frac{1}{7} = 0{,}142\,857\,142\,857\ldots$

$\frac{10^3 - 1}{37} = 27$, donc $\frac{1}{37} = 0{,}027\,027\,027\ldots$

**2. c)** Le même calcul de somme géométrique donne $\frac{1}{n} = \frac{b}{10^k - 1}$, donc $10^k - 1 = nb$ et $10^k \equiv 1 \pmod n$. D'après le rappel, $\omega(n)$ divise $k$.

**3.** Si $\omega(n) = k$, alors $n$ divise $10^k - 1$. Réciproquement, tout diviseur $n \geqslant 2$ de $10^k - 1$ est premier avec $10$, et alors $\omega(n)$ divise $k$. Pour $k = 2$ et $k = 3$, qui sont premiers, $\omega(n)$ vaut donc $1$ ou $k$ : on prend les diviseurs de $10^k - 1$ et on retire ceux de $9$.

• $\omega(n) = 1$ : diviseurs de $9$, soit $n \in \{3 ; 9\}$.

• $\omega(n) = 2$ : diviseurs de $99 = 3^2 \times 11$ qui ne divisent pas $9$, soit $n \in \{11 ; 33 ; 99\}$.

• $\omega(n) = 3$ : diviseurs de $999 = 3^3 \times 37$ qui ne divisent pas $9$, soit $n \in \{27 ; 37 ; 111 ; 333 ; 999\}$.

**4.** Soit $k \in \mathbb{N}^*$. Comme $u$ et $v$ sont premiers entre eux, $uv$ divise $10^k - 1$ si, et seulement si, $u$ et $v$ le divisent (c'est l'injectivité du morphisme du théorème des restes chinois). Donc

$$\begin{aligned} &10^k \equiv 1 \pmod{uv} \\ &\iff \begin{cases} 10^k \equiv 1 \pmod u \\ 10^k \equiv 1 \pmod v \end{cases} \\ &\iff \begin{cases} \omega(u) \text{ divise } k \\ \omega(v) \text{ divise } k. \end{cases} \end{aligned}$$

Les entiers $k \geqslant 1$ qui conviennent sont les multiples communs de $\omega(u)$ et $\omega(v)$. Le plus petit est leur ppcm : $\omega(uv) = \mathrm{ppcm}(\omega(u), \omega(v))$.

Ainsi $\omega(407) = \mathrm{ppcm}(2, 3) = 6$.

**5. a)** On a $\left(10^m\right)^2 = 10^{2m} \equiv 1 \pmod p$, donc $p$ divise $(10^m - 1)(10^m + 1)$. Comme $p$ est premier, il divise l'un des deux facteurs (lemme d'Euclide). Il ne divise pas $10^m - 1$, car $0 < m < \omega(p)$. Donc $p$ divise $10^m + 1$, c'est-à-dire $10^m \equiv -1 \pmod p$.

**5. b)** D'après 5. a), $c$ est un entier, et $c \geqslant 1$. Comme $p \geqslant 3$, on a $c \leqslant \frac{10^m + 1}{3} \leqslant 10^m$. L'entier $a$ dont les $2m$ chiffres forment la période est

$$\begin{aligned} a &= \frac{10^{2m} - 1}{p} \\ &= c\,(10^m - 1) \\ &= (c - 1) \times 10^m + (10^m - c). \end{aligned}$$

De plus $0 \leqslant c - 1 < 10^m$ et $0 \leqslant 10^m - c < 10^m$. Cette écriture est donc la division euclidienne de $a$ par $10^m$ : le quotient $c - 1$ est formé des $m$ premiers chiffres et le reste $10^m - c$ des $m$ derniers. Ainsi $A = c - 1$, $B = 10^m - c$ et

$$A + B = 10^m - 1.$$

La somme des deux moitiés ne s'écrit qu'avec des $9$. Pour $p = 7$ : $m = 3$, $A = 142$, $B = 857$ et $142 + 857 = 999$.

**5. c)** $21 = 3 \times 7$ donc $\omega(21) = \mathrm{ppcm}(1, 6) = 6$. On calcule $\frac{999\,999}{21} = 47\,619$ : la période est $047\,619$. Or $47 + 619 = 666 \neq 999$. Le résultat est **faux en général** si $p$ n'est pas premier.

L'argument qui tombe est le lemme d'Euclide : $21$ divise le produit $(10^3 - 1)(10^3 + 1)$ sans diviser aucun des deux facteurs. En effet, $7$ ne divise pas $10^3 - 1 = 999 = 3^3 \times 37$, et $3$ ne divise pas $10^3 + 1 = 1001 = 7 \times 11 \times 13$.

**6. a)** D'après 1. b), $H$ est d'ordre $6$ et, en calculant les puissances de $10$ modulo $13$, $H = \{\overline{1}, \overline{10}, \overline{9}, \overline{12}, \overline{3}, \overline{4}\}$. C'est l'orbite de $\overline{1}$.

L'orbite de $\overline{2}$ est $2H = \{\overline{2}, \overline{7}, \overline{5}, \overline{11}, \overline{6}, \overline{8}\}$. Ces deux orbites contiennent les douze éléments de $G_{13}$ : il n'y en a pas d'autre.

**6. b)** Soit $r \in \{1, \ldots, 12\}$. Multiplier $\frac{r}{13}$ par $10$ décale la virgule d'un rang. Notons $d$ la première décimale de $\frac{r}{13}$, c'est-à-dire la partie entière de $\frac{10r}{13}$, et $r'$ le reste de $10r$ dans la division par $13$ :

$$\frac{10r}{13} = d + \frac{r'}{13}.$$

Les décimales de $\frac{r'}{13}$ sont donc celles de $\frac{r}{13}$, sans la première. Comme ces décimales sont périodiques de période $6$ (car $10^6r \equiv r \pmod{13}$), la période de $\frac{r'}{13}$ s'obtient à partir de celle de $\frac{r}{13}$ en faisant passer le premier chiffre à la fin : c'est une permutation circulaire.

Or $\overline{r'} = \overline{10} \times \overline{r}$. En répétant l'opération, on parcourt l'orbite de $\overline{r}$. Toutes les fractions dont le numérateur est dans une même orbite ont donc la même période, à permutation circulaire près. Il y a deux orbites, donc deux périodes à calculer : $\frac{1}{13}$ donne $076\,923$, et $\frac{2}{13}$ donne $153\,846$.`,
        bareme: [
          'Question 1 : 1 point, dont 0,5 pour les cinq ordres',
          'Question 2 : 1 point, dont 0,5 pour la réciproque du c)',
          'Question 3 : 0,5 point pour les trois listes justifiées',
          'Question 4 : 0,5 point, application comprise',
          'Question 5 : 1 point, dont 0,5 pour le b)',
          'Question 6 : 1 point, dont 0,5 pour les orbites'
        ],
        conseils: r`Le nombre $10$ n'est pas « d'ordre $k$ dès que $10^k \equiv 1$ » : l'ordre est le **plus petit** exposant strictement positif, et il faut exclure les diviseurs propres. À la question 5. a), dites où sert l'hypothèse « $p$ premier » : la question 5. c) montre qu'elle est indispensable.`
      },
      {
        titre: 'Exercice 4 : une boucle dans un triangle équilatéral', points: 5, duree: '1 h 05', chapitres: ['L2-CRB', 'L2-CAL', 'L1-GEO', 'L1-INT', 'L3-GRP2', 'capes-11'],
        enonce: r`Le plan est muni d'un repère orthonormé $(O, \vec{\imath}, \vec{\jmath})$. On considère la courbe $\Gamma$ de paramétrage

$$M(t) : \begin{cases} x(t) = 3t - t^3 \\ y(t) = 3t^2 \end{cases} \qquad t \in \mathbb{R}.$$

### Partie A : la courbe

**1. a)** Quelle symétrie de $\Gamma$ permet de limiter l'étude à $t \geqslant 0$ ? Dressez le tableau de variations de $x$ et $y$ sur $[0 ; +\infty[$. Précisez les points où la tangente est horizontale ou verticale, et la branche infinie.

**1. b)** Démontrez que $\Gamma$ a un seul point double, le point $A$ de coordonnées $(0, 9)$.

**1. c)** Déterminez les deux tangentes à $\Gamma$ en $A$. Démontrez que ces deux droites et la tangente à $\Gamma$ en $O$ délimitent un triangle équilatéral $ABC$. On notera $B$ le sommet d'abscisse négative. Tracez l'allure de $\Gamma$ et ce triangle.

**2.** On appelle *boucle* l'arc de $\Gamma$ décrit quand $t$ parcourt $\left[-\sqrt{3} ; \sqrt{3}\right]$.

**2. a)** Calculez la longueur de la boucle.

**2. b)** Calculez l'aire du domaine qu'elle délimite. *On pourra exprimer, pour $y \in [0 ; 9]$, la largeur du domaine à l'ordonnée $y$, puis poser $y = 3t^2$.*

### Partie B : le triangle

On admet que les sommets du triangle sont $A(0, 9)$, $B\left(-3\sqrt{3}, 0\right)$ et $C\left(3\sqrt{3}, 0\right)$. Pour tout point $M$ de coordonnées $(x, y)$, on pose $f(x, y) = MA^2 + MB^2 + MC^2$.

**3. a)** Soit $G$ l'isobarycentre de $A$, $B$ et $C$. Démontrez que $f(x, y) = 3MG^2 + 108$.

**3. b)** Retrouvez le minimum de $f$ sur $\mathbb{R}^2$ en cherchant ses points critiques et en étudiant sa hessienne. Quelles sont les lignes de niveau de $f$ ? Laquelle contient $A$, $B$ et $C$ ?

**3. c)** Déterminez les points de la boucle où $f$ est minimale, et la valeur de ce minimum.

**4.** Soit $\mathcal{D}$ l'ensemble des isométries affines $g$ du plan telles que $g(\{A, B, C\}) = \{A, B, C\}$. On admet que c'est un groupe pour la composition.

**4. a)** Démontrez que tout élément de $\mathcal{D}$ fixe $G$, et que l'application qui à $g \in \mathcal{D}$ associe la permutation induite sur $\{A, B, C\}$ est un morphisme de groupes injectif.

**4. b)** Décrivez tous les éléments de $\mathcal{D}$. À quel groupe usuel $\mathcal{D}$ est-il isomorphe ?`,
        corrige: r`**1. a)** Pour tout $t$, $x(-t) = -x(t)$ et $y(-t) = y(t)$ : les points $M(t)$ et $M(-t)$ sont symétriques par rapport à l'axe des ordonnées. On étudie donc $\Gamma$ pour $t \geqslant 0$, puis on complète par cette symétrie.

$x'(t) = 3 - 3t^2 = 3(1-t)(1+t)$ et $y'(t) = 6t$.

| $t$ | $0$ | | $1$ | | $\sqrt{3}$ | | $+\infty$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $x'(t)$ | $3$ | $+$ | $0$ | $-$ | $-6$ | $-$ | |
| $x(t)$ | $0$ | croissante | $2$ | décroissante | $0$ | décroissante | $-\infty$ |
| $y'(t)$ | $0$ | $+$ | $6$ | $+$ | $6\sqrt{3}$ | $+$ | |
| $y(t)$ | $0$ | croissante | $3$ | croissante | $9$ | croissante | $+\infty$ |

Les dérivées $x'$ et $y'$ ne s'annulent jamais en même temps : tous les points sont réguliers.

• Tangente horizontale : $y'(t) = 0$ pour $t = 0$, au point $O$.

• Tangentes verticales : $x'(t) = 0$ pour $t = 1$ et $t = -1$, aux points $(2, 3)$ et $(-2, 3)$.

• Branche infinie : quand $t \to +\infty$, $x(t) \to -\infty$, $y(t) \to +\infty$ et $\frac{y(t)}{x(t)} = \frac{3t}{3 - t^2} \to 0$. C'est une branche parabolique de direction l'axe des abscisses.

**1. b)** On cherche $s \neq t$ tels que $M(s) = M(t)$. L'égalité des ordonnées donne $s^2 = t^2$, donc $s = -t$ avec $t \neq 0$. L'égalité des abscisses devient $x(-t) = x(t)$, soit $x(t) = 0$, c'est-à-dire $t(3 - t^2) = 0$. Comme $t \neq 0$, $t = \sqrt{3}$ ou $t = -\sqrt{3}$. Il y a donc un seul point double, $M(\sqrt{3}) = M(-\sqrt{3})$, de coordonnées $(0, 9)$.

**1. c)** En $t = \sqrt{3}$, le vecteur dérivé est $(-6, 6\sqrt{3})$, de pente $-\sqrt{3}$. En $t = -\sqrt{3}$, c'est $(-6, -6\sqrt{3})$, de pente $\sqrt{3}$. Les tangentes en $A$ ont donc pour équations

$$y = -\sqrt{3}\,x + 9 \qquad \text{et} \qquad y = \sqrt{3}\,x + 9.$$

La tangente en $O$ est l'axe des abscisses. Elle coupe les deux droites aux points d'abscisses $\frac{9}{\sqrt{3}} = 3\sqrt{3}$ et $-3\sqrt{3}$. On obtient $A(0, 9)$, $B(-3\sqrt{3}, 0)$ et $C(3\sqrt{3}, 0)$. Alors $BC = 6\sqrt{3}$ et $AB = AC = \sqrt{27 + 81} = \sqrt{108} = 6\sqrt{3}$ : le triangle est équilatéral.

<svg class="geo-svg-figure" viewBox="0 0 360 335" width="360" height="335" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe paramétrée symétrique par rapport à l’axe des ordonnées. Elle forme une boucle qui part de l’origine O, atteint les points (2 ; 3) et (−2 ; 3) à tangente verticale et se referme au point double A (0 ; 9). Ses deux tangentes en A et sa tangente en O forment le triangle équilatéral ABC, de centre G (0 ; 3)." xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="305" x2="352" y2="305" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="180" y1="328" x2="180" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="34.5" y1="305" x2="180" y2="53" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.6"/><line x1="325.5" y1="305" x2="180" y2="53" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.6"/><line x1="34.5" y1="305" x2="325.5" y2="305" stroke="var(--fig-violet, #7c3aed)" stroke-width="1.6"/><line x1="236" y1="246.2" x2="236" y2="195.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="124" y1="246.2" x2="124" y2="195.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="202.5,16.6 193.4,30.8 184.9,44.7 177,58.2 169.8,71.4 163.2,84.2 157.1,96.6 151.6,108.7 146.7,120.4 142.3,131.8 138.4,142.8 135,153.4 132.1,163.7 129.7,173.6 127.8,183.1 126.2,192.3 125.1,201.2 124.4,209.6 124,217.8 124.1,225.5 124.4,232.9 125.2,239.9 126.2,246.6 127.5,252.9 129.1,258.9 131,264.4 133.2,269.7 135.5,274.5 138.1,279 140.9,283.2 143.9,287 147,290.4 150.3,293.5 153.7,296.2 157.3,298.5 160.9,300.5 164.6,302.1 168.4,303.4 172.2,304.3 176.1,304.8 180,305 183.9,304.8 187.8,304.3 191.6,303.4 195.4,302.1 199.1,300.5 202.7,298.5 206.3,296.2 209.7,293.5 213,290.4 216.1,287 219.1,283.2 221.9,279 224.5,274.5 226.8,269.7 229,264.4 230.9,258.9 232.5,252.9 233.8,246.6 234.8,239.9 235.6,232.9 235.9,225.5 236,217.8 235.6,209.6 234.9,201.2 233.8,192.3 232.2,183.1 230.3,173.6 227.9,163.7 225,153.4 221.6,142.8 217.7,131.8 213.3,120.4 208.4,108.7 202.9,96.6 196.8,84.2 190.2,71.4 183,58.2 175.1,44.7 166.6,30.8 157.5,16.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><circle cx="180" cy="53" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="180" cy="305" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="180" cy="221" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="236" cy="221" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="124" cy="221" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="325.5" cy="305" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="34.5" cy="305" r="3.4" fill="var(--text-main, #0f172a)"/><text x="195" y="58" font-size="14" text-anchor="start" fill="var(--text-main, #0f172a)">A</text><text x="34.5" y="325" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">B</text><text x="325.5" y="325" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">C</text><text x="172" y="325" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">O</text><text x="172" y="226" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">G</text><text x="229" y="226" font-size="14" text-anchor="end" fill="var(--fig-rouge, #dc2626)">(2 ; 3)</text></svg>

**2. a)** Pour tout $t$ :

$$\begin{aligned} x'(t)^2 + y'(t)^2 &= 9(1 - t^2)^2 + 36t^2 \\ &= 9(1 + 2t^2 + t^4) \\ &= 9(1 + t^2)^2. \end{aligned}$$

Comme $1 + t^2 > 0$, la longueur est, par parité,

$$\begin{aligned} L &= \int_{-\sqrt{3}}^{\sqrt{3}} 3(1+t^2)\,dt \\ &= 2\left[3t + t^3\right]_0^{\sqrt{3}} \\ &= 2\left(3\sqrt{3} + 3\sqrt{3}\right) \\ &= 12\sqrt{3}. \end{aligned}$$

**2. b)** Quand $t$ parcourt $[0 ; \sqrt{3}]$, $y = 3t^2$ croît de $0$ à $9$ et $x(t) \geqslant 0$. À l'ordonnée $y = 3t^2$, le domaine est donc le segment compris entre $-x(t)$ et $x(t)$, de largeur $2x(t)$. Son aire est $\int_0^9 2x\,dy$. On pose $y = 3t^2$, $dy = 6t\,dt$ :

$$\begin{aligned} \mathcal{A} &= \int_0^{\sqrt{3}} 2(3t - t^3) \times 6t\,dt \\ &= 12\int_0^{\sqrt{3}} (3t^2 - t^4)\,dt \\ &= 12\left[t^3 - \frac{t^5}{5}\right]_0^{\sqrt{3}}. \end{aligned}$$

Or $\sqrt{3}^{\,3} = 3\sqrt{3}$ et $\sqrt{3}^{\,5} = 9\sqrt{3}$. Donc $\mathcal{A} = 12\left(3\sqrt{3} - \frac{9\sqrt{3}}{5}\right) = \dfrac{72\sqrt{3}}{5}$.

*Contrôle :* l'aire du triangle est $\frac{1}{2} \times 6\sqrt{3} \times 9 = 27\sqrt{3}$, et $\frac{72}{5} = 14{,}4 < 27$ : la boucle tient dans le triangle, le résultat est plausible.

**3. a)** $G$ a pour coordonnées la moyenne de celles des sommets : $G(0, 3)$. Pour tout point $M$, par la relation de Chasles,

$$\begin{aligned} MA^2 &= \left\|\overrightarrow{MG} + \overrightarrow{GA}\right\|^2 \\ &= MG^2 + 2\,\overrightarrow{MG} \cdot \overrightarrow{GA} + GA^2, \end{aligned}$$

et de même avec $B$ et $C$. On additionne ; comme $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$, les produits scalaires disparaissent :

$$f(x, y) = 3MG^2 + GA^2 + GB^2 + GC^2.$$

Or $GA^2 = 6^2 = 36$ et $GB^2 = GC^2 = 27 + 9 = 36$. Donc $f(x, y) = 3MG^2 + 108$.

**3. b)** On développe : $f(x, y) = 3x^2 + 3(y-3)^2 + 108 = 3x^2 + 3y^2 - 18y + 135$. C'est une fonction de classe $\mathcal{C}^2$ sur $\mathbb{R}^2$, de gradient $(6x, 6y - 18)$. Le seul point critique est $(0, 3)$, c'est-à-dire $G$. La hessienne vaut $6I_2$ en tout point : ses valeurs propres sont strictement positives, donc $f$ a un minimum local en $G$. La question 3. a) montre qu'il est **global** : $f(x, y) \geqslant 108$, avec égalité seulement si $M = G$.

La ligne de niveau $k$ est l'ensemble des points $M$ tels que $MG^2 = \frac{k - 108}{3}$. Elle est vide si $k < 108$, réduite à $G$ si $k = 108$, et c'est le cercle de centre $G$ et de rayon $\sqrt{\frac{k-108}{3}}$ si $k > 108$.

Comme $GA = GB = GC = 6$, les sommets sont sur la ligne de niveau $k = 3 \times 36 + 108 = 216$ : c'est le cercle circonscrit au triangle.

**3. c)** D'après 3. a), $f$ est minimale quand $MG$ l'est. Sur la boucle, avec $s = t^2 \in [0 ; 3]$ :

$$\begin{aligned} MG^2 &= (3t - t^3)^2 + (3t^2 - 3)^2 \\ &= s(3-s)^2 + 9(s-1)^2 \\ &= s^3 + 3s^2 - 9s + 9. \end{aligned}$$

Soit $\psi(s)$ ce polynôme. Sa dérivée est $\psi'(s) = 3s^2 + 6s - 9 = 3(s-1)(s+3)$, négative sur $[0 ; 1]$ et positive sur $[1 ; 3]$. Le minimum est donc atteint pour $s = 1$ seulement, et $\psi(1) = 4$.

Les points cherchés correspondent à $t = 1$ et $t = -1$ : ce sont $(2, 3)$ et $(-2, 3)$, les points à tangente verticale. La valeur du minimum est $3 \times 4 + 108 = 120$.

**4. a)** Soit $g \in \mathcal{D}$. Une isométrie affine conserve les barycentres : $g(G)$ est l'isobarycentre de $g(A)$, $g(B)$, $g(C)$. Ces trois points sont $A$, $B$, $C$ dans un certain ordre, et l'isobarycentre ne dépend pas de l'ordre. Donc $g(G) = G$.

Notons $\Phi(g)$ la permutation de $\{A, B, C\}$ induite par $g$ (c'est bien une bijection, car $g$ est injective). Si $g, g' \in \mathcal{D}$, alors $g \circ g'$ induit la composée des permutations : $\Phi(g \circ g') = \Phi(g) \circ \Phi(g')$, donc $\Phi$ est un morphisme de groupes.

Si $\Phi(g) = \mathrm{id}$, alors $g$ fixe $A$, $B$ et $C$. Ces points ne sont pas alignés, donc ils forment un repère affine du plan ; une application affine est déterminée par les images d'un repère affine, donc $g = \mathrm{id}$. Le noyau est réduit à l'identité : $\Phi$ est injectif.

**4. b)** D'après 4. a), $\mathcal{D}$ a au plus $3! = 6$ éléments. Or on en connaît six, deux à deux distincts :

• l'identité et les rotations de centre $G$ et d'angles $\frac{2\pi}{3}$ et $-\frac{2\pi}{3}$, qui permutent circulairement les sommets ;

• les symétries orthogonales par rapport aux trois médiatrices du triangle, qui fixent chacune un sommet et échangent les deux autres.

Donc $\mathcal{D}$ est formé de ces six isométries, $\Phi$ est bijectif et $\mathcal{D}$ est isomorphe au groupe symétrique $\mathfrak{S}_3$. En particulier, il n'est pas commutatif.`,
        bareme: [
          'Question 1 : 1,5 point, dont 0,5 pour les variations et la branche infinie, 0,5 pour le point double, 0,5 pour le triangle et la figure',
          'Question 2 : 1 point, dont 0,5 pour la longueur',
          'Question 3 : 1,5 point, 0,5 par sous-question',
          'Question 4 : 1 point, dont 0,5 pour le morphisme injectif'
        ],
        conseils: r`Une figure même rapide aide à contrôler les calculs : symétrie, tangentes, ordre de grandeur de l'aire. À la question 3. b), une hessienne définie positive ne donne qu'un minimum **local** ; c'est l'expression $3MG^2 + 108$ qui prouve que le minimum est global.`
      }
    ]
  });

  window.MATHS_SUJETS.push({
    id: 'capes-bac3-ecrit2-1',
    level: 'capes',
    concours: 'CAPES externe de mathématiques, voie bac+3',
    epreuve: 'Seconde épreuve écrite, analyse de documents',
    titre: 'Sujet 3 : solutions à critiquer, convergence uniforme, orthocentre et cercle',
    duree: '4 h', points: 20, calculatrice: false, noteCalculatrice: 'Ce sujet est conçu pour s’en passer ; vérifiez la règle de votre session.',
    titreTag: 'CAPES maths bac+3 : sujet corrigé de l’écrit 2, n° 1',
    description: 'Sujet d’entraînement au second écrit du CAPES de maths bac+3 : solutions fausses à critiquer, extrait de cours, extrait de manuel. Corrigé et barème.',
    intro: r`Trois parties indépendantes, comme dans l'épreuve : des solutions fausses à critiquer puis à réécrire, des questions sur un extrait de cours de licence, des questions sur un extrait de manuel. Tous les documents ont été écrits pour ce sujet. Tout se traite sans calculatrice.`,
    chapitres: ['L1-LOG', 'L1-CNT', 'L2-SER', 'L3-SDF', 'L1-GEO', 'capes-09', 'capes-10', 'capes-11'],
    parties: [
      {
        titre: 'Partie 1 : critiquer et rédiger', points: 6, duree: '1 h', chapitres: ['L2-SER', 'L1-CNT', 'L3-ANN', 'L1-LOG', 'capes-09', 'capes-10'],
        enonce: r`Les trois parties du sujet sont indépendantes. Pour chacun des trois exercices ci-dessous, une réponse est fournie. Ces réponses ont été rédigées pour le sujet, et chacune contient plusieurs erreurs.

Pour chaque exercice :

• **a)** relevez toutes les erreurs de raisonnement de la réponse fournie et expliquez précisément chacune d'elles ; dites si les résultats annoncés sont exacts ;

• **b)** rédigez une réponse correcte et complète.

**1.** *Exercice 1.* Soit $(u_n)$ une suite de réels **positifs** telle que la série $\sum u_n$ converge.

(i) Démontrer que la série $\sum u_n^2$ converge.

(ii) Ce résultat reste-t-il vrai si l'on ne suppose plus les $u_n$ positifs ?

:::remarque Réponse fournie à l'exercice 1
(i) La série $\sum u_n$ converge, donc elle tend vers $0$. On a donc $u_n \leqslant 1$ pour tout $n$, d'où $u_n^2 \leqslant u_n$ pour tout $n$. La suite $(u_n)$ converge et la suite $(u_n^2)$ est plus petite, donc $(u_n^2)$ converge aussi. Ainsi, la série $\sum u_n^2$ converge.

(ii) Oui. Le signe de $u_n$ n'a servi nulle part et, de toute façon, $u_n^2$ est toujours positif.
:::

**2.** *Exercice 2.* Soit $f : \mathbb{R} \to \mathbb{R}$ une fonction dérivable telle que $f'(x)$ tend vers $0$ quand $x$ tend vers $+\infty$.

(i) Démontrer que $f(x+1) - f(x)$ tend vers $0$ quand $x$ tend vers $+\infty$.

(ii) La fonction $f$ a-t-elle nécessairement une limite finie en $+\infty$ ?

:::remarque Réponse fournie à l'exercice 2
(i) D'après l'égalité des accroissements finis, il existe un réel $c$ tel que, pour tout réel $x$, $f(x+1) - f(x) = f'(c)$. Quand $x$ tend vers $+\infty$, $c$ tend aussi vers $+\infty$, donc $f'(c)$ tend vers $0$.

(ii) Oui. D'après (i), $\displaystyle\lim_{x \to +\infty} f(x+1) = \lim_{x \to +\infty} f(x)$, donc $f$ a une limite. De plus, une fonction dont la dérivée est nulle est constante : comme $f'$ tend vers $0$, $f$ devient constante à l'infini. Sa limite est donc finie.
:::

**3.** *Exercice 3.* Résoudre dans $\mathbb{Z}$ la congruence $x^2 \equiv 1 \pmod{15}$.

:::remarque Réponse fournie à l'exercice 3
La congruence équivaut à $(x-1)(x+1) \equiv 0 \pmod{15}$. Un produit est nul si, et seulement si, l'un de ses facteurs est nul. On peut aussi le voir avec le théorème de Gauss : $15$ divise le produit $(x-1)(x+1)$, donc $15$ divise $x - 1$ ou $15$ divise $x + 1$. On trouve $x \equiv 1$ ou $x \equiv -1 \pmod{15}$. L'équation a donc deux solutions, $x = 1$ et $x = 14$, ce qui était prévisible : une équation du second degré a au plus deux solutions.
:::`,
        corrige: r`**1. a)** Le résultat annoncé en (i) est exact, mais la démonstration ne l'est pas. La réponse (ii) est fausse.

• **« La série tend vers $0$ » :** confusion entre une série et son terme général. C'est la **suite** $(u_n)$ qui tend vers $0$ ; la suite des sommes partielles, elle, tend vers la somme de la série, qui n'est pas nulle en général.

• **« Donc $u_n \leqslant 1$ pour tout $n$ » :** de $u_n \to 0$, on déduit seulement que $u_n \leqslant 1$ **à partir d'un certain rang**. Par exemple, la série de terme général $\frac{5}{2^n}$ converge et $u_0 = 5$.

• **« La suite $(u_n)$ converge et $(u_n^2)$ est plus petite, donc $(u_n^2)$ converge » :** une suite, même positive, majorée par une suite convergente ne converge pas forcément : ainsi, $0 \leqslant \frac{1 + (-1)^n}{2} \leqslant 1$, et le terme du milieu vaut alternativement $1$ et $0$. (Ici, $(u_n^2)$ converge bien, mais comme carré d'une suite convergente.)

• **« Ainsi, la série $\sum u_n^2$ converge » :** la convergence de la suite $(u_n^2)$ n'entraîne pas celle de la série. Il fallait comparer des séries **à termes positifs**.

• **« Le signe n'a servi nulle part » :** c'est faux. L'inégalité $u_n^2 \leqslant u_n$ n'est vraie que si $0 \leqslant u_n \leqslant 1$, et le théorème de comparaison demande des termes positifs.

• **« De toute façon, $u_n^2$ est toujours positif » :** c'est vrai, mais cela ne prouve rien. Les sommes partielles de $\sum u_n^2$ sont alors croissantes ; elles ne convergent que si elles sont majorées.

**1. b)** (i) La série $\sum u_n$ converge, donc $u_n \to 0$. Il existe un rang $N$ tel que, pour tout $n \geqslant N$, $0 \leqslant u_n \leqslant 1$. En multipliant par $u_n \geqslant 0$, on obtient, pour tout $n \geqslant N$, $0 \leqslant u_n^2 \leqslant u_n$. La série $\sum u_n$ converge. D'après le théorème de comparaison des séries à termes positifs, $\sum u_n^2$ converge ; les premiers termes, en nombre fini, ne changent pas la nature de la série.

(ii) Non. Pour $n \geqslant 1$, posons $u_n = \frac{(-1)^n}{\sqrt{n}}$. La suite $\left(\frac{1}{\sqrt{n}}\right)$ décroît vers $0$ : d'après la règle spéciale des séries alternées, $\sum u_n$ converge. Or $u_n^2 = \frac{1}{n}$ et la série harmonique diverge.

**2. a)** Le résultat annoncé en (i) est exact, mais la démonstration ne l'est pas. La réponse (ii) est fausse.

• **« Il existe $c$ tel que, pour tout $x$… » :** les quantificateurs sont dans le mauvais ordre. L'égalité des accroissements finis s'applique à $x$ **fixé** : pour tout $x$, il existe $c$, qui **dépend de $x$**. Tel qu'il est écrit, l'énoncé affirme que $f(x+1) - f(x)$ est constant, ce qui est faux en général.

• **« Quand $x$ tend vers $+\infty$, $c$ tend aussi vers $+\infty$ » :** cela contredit la phrase précédente, où $c$ ne dépend pas de $x$. Il manque la localisation $c \in {]x ; x+1[}$, qui seule justifie ce passage à la limite. Les hypothèses du théorème ne sont pas citées non plus.

• **« $\lim f(x+1) = \lim f(x)$, donc $f$ a une limite » :** on écrit des limites avant d'avoir prouvé qu'elles existent. Que la différence tende vers $0$ ne prouve l'existence d'aucune des deux limites.

• **« $f'$ tend vers $0$, donc $f$ devient constante » :** confusion entre une dérivée **nulle** sur un intervalle et une dérivée **qui tend vers** $0$. De petites variations peuvent s'accumuler sans fin.

**2. b)** (i) Soit $x \in \mathbb{R}$. La fonction $f$ est dérivable sur $\mathbb{R}$, donc continue sur $[x ; x+1]$ et dérivable sur $]x ; x+1[$. D'après l'égalité des accroissements finis, il existe $c_x \in {]x ; x+1[}$ tel que

$$f(x+1) - f(x) = f'(c_x).$$

Comme $c_x > x$, $c_x$ tend vers $+\infty$ quand $x$ tend vers $+\infty$. Par composition des limites, $f'(c_x) \to 0$. Donc $f(x+1) - f(x) \to 0$.

(ii) Non. Prenons $f(x) = \ln(1 + x^2)$ : elle est dérivable sur $\mathbb{R}$ et $f'(x) = \frac{2x}{1+x^2} \to 0$ quand $x \to +\infty$. Pourtant $f(x) \to +\infty$.

*Complément :* $f$ peut même n'avoir aucune limite, finie ou infinie. C'est le cas de $x \mapsto \sin\left(\ln(1+x^2)\right)$, dont la dérivée $\frac{2x}{1+x^2}\cos\left(\ln(1+x^2)\right)$ tend aussi vers $0$.

**3. a)** Le résultat annoncé est faux : il manque des solutions. Par exemple, $4^2 - 1 = 15$, donc $x = 4$ convient.

• **« Un produit est nul si, et seulement si, l'un de ses facteurs est nul » :** c'est vrai dans un anneau intègre, comme $\mathbb{Z}$ ou $\mathbb{R}$. Mais $\mathbb{Z}/15\mathbb{Z}$ n'est pas intègre, car $15$ n'est pas premier : $3 \times 5 \equiv 0 \pmod{15}$.

• **Le théorème de Gauss :** il dit que si $a$ divise $bc$ **et si $a$ est premier avec $b$**, alors $a$ divise $c$. L'hypothèse est oubliée. La phrase « $15$ divise l'un des facteurs » serait le lemme d'Euclide, valable pour un diviseur **premier**. Ici, pour $x = 4$, $15$ divise $3 \times 5$ sans diviser ni $3$ ni $5$.

• **« Deux solutions, $x = 1$ et $x = 14$ » :** confusion entre une classe modulo $15$ et un entier. Dans $\mathbb{Z}$, chaque classe solution fournit une infinité de solutions.

• **« Une équation du second degré a au plus deux solutions » :** ce résultat vaut dans un corps, ou plus généralement dans un anneau commutatif intègre. Il est faux dans $\mathbb{Z}/15\mathbb{Z}$.

**3. b)** Comme $3$ et $5$ sont premiers entre eux, $15$ divise $x^2 - 1$ si, et seulement si, $3$ et $5$ divisent $x^2 - 1 = (x-1)(x+1)$. Comme $3$ et $5$ sont premiers, le lemme d'Euclide s'applique à chacun :

$$\begin{aligned} &x^2 \equiv 1 \pmod{15} \\ &\iff \begin{cases} x \equiv 1 \text{ ou } x \equiv -1 \pmod 3 \\ x \equiv 1 \text{ ou } x \equiv -1 \pmod 5. \end{cases} \end{aligned}$$

D'après le théorème des restes chinois, chacune des quatre combinaisons correspond à une seule classe modulo $15$ :

| | $x \equiv 1 \pmod 5$ | $x \equiv -1 \pmod 5$ |
|:---:|:---:|:---:|
| $x \equiv 1 \pmod 3$ | $x \equiv 1$ | $x \equiv 4$ |
| $x \equiv -1 \pmod 3$ | $x \equiv 11$ | $x \equiv 14$ |

L'ensemble des solutions est donc

$$\big\{c + 15k \mid c \in \{1, 4, 11, 14\},\ k \in \mathbb{Z}\big\}.$$

*Contrôle :* $4^2 = 16 \equiv 1$ et $11^2 = 121 = 8 \times 15 + 1 \equiv 1 \pmod{15}$.`,
        bareme: [
          'Question 1 : 2 points, dont 1 pour la critique (série et suite, « à partir d’un certain rang », rôle du signe) et 1 pour la rédaction et le contre-exemple',
          'Question 2 : 2 points, dont 1 pour la critique (ordre des quantificateurs, existence des limites, dérivée nulle ou de limite nulle) et 1 pour la rédaction',
          'Question 3 : 2 points, dont 1 pour la critique (intégrité, hypothèse du théorème de Gauss, classes et entiers) et 1 pour la résolution'
        ],
        conseils: r`Une critique utile cite la phrase fausse, nomme l'erreur et, si possible, donne un contre-exemple. Écrire « c'est mal rédigé » ne rapporte rien. Distinguez un résultat faux d'un résultat vrai mal démontré : les exercices 1 et 2 contiennent les deux. Soyez bref et précis.`
      },
      {
        titre: 'Partie 2 : questions sur un extrait de cours de licence', points: 9, duree: '2 h', chapitres: ['L3-SDF', 'L1-CNT', 'L1-INT', 'L2-ING'],
        enonce: r`Le document 1 est un extrait de cours écrit pour ce sujet. Les questions qui le suivent sont posées dans l'ordre du document et gardent ses notations. Pour démontrer un résultat du document, on peut utiliser tous ceux qui le précèdent.

### Document 1 : convergence simple, convergence uniforme

Dans tout le document, $I$ est un intervalle de $\mathbb{R}$ qui contient plus d'un point. Les fonctions sont définies sur $I$, à valeurs réelles.

:::definition 1 (convergence simple)
La suite de fonctions $(f_n)$ converge simplement vers $f$ sur $I$ si, pour tout $x \in I$, la suite réelle $(f_n(x))$ converge vers $f(x)$.
:::

:::definition 2 (convergence uniforme)
La suite $(f_n)$ converge uniformément vers $f$ sur $I$ si, pour tout $\varepsilon > 0$, il existe $N \in \mathbb{N}$ tel que, pour tout $n \geqslant N$ et tout $x \in I$, $|f_n(x) - f(x)| \leqslant \varepsilon$.
:::

:::propriete 1
$(f_n)$ converge uniformément vers $f$ sur $I$ si, et seulement si, $f_n - f$ est bornée sur $I$ à partir d'un certain rang et $\displaystyle\sup_{x \in I}|f_n(x) - f(x)|$ tend vers $0$. La convergence uniforme entraîne la convergence simple, vers la même fonction.
:::

:::exemple 1
Pour $n \in \mathbb{N}^*$, soit $f_n : x \mapsto x^n$. La suite $(f_n)$ converge simplement, mais pas uniformément, sur $[0 ; 1]$. Elle converge uniformément sur $[0 ; a]$ pour tout $a \in {]0 ; 1[}$.
:::

:::propriete 2 (pour réfuter une convergence uniforme)
S'il existe une suite $(x_n)$ d'éléments de $I$ telle que $f_n(x_n) - f(x_n)$ ne tende pas vers $0$, alors $(f_n)$ ne converge pas uniformément vers $f$ sur $I$.
:::

:::theoreme 1 (continuité)
Si les fonctions $f_n$ sont continues sur $I$ et si $(f_n)$ converge uniformément vers $f$ sur $I$, alors $f$ est continue sur $I$.
:::

*Commentaire sur la démonstration.* On majore $|f(x) - f(x_0)|$ par une somme de trois termes en faisant intervenir $f_n(x)$ et $f_n(x_0)$, pour un entier $n$ bien choisi.

:::theoreme 2 (intégration sur un segment)
Si les fonctions $f_n$ sont continues sur le **segment** $[a ; b]$ et si $(f_n)$ converge uniformément vers $f$ sur $[a ; b]$, alors $\displaystyle\int_a^b f_n(t)\,dt$ tend vers $\displaystyle\int_a^b f(t)\,dt$.
:::

:::remarque 1
Ce théorème donne une condition suffisante, qui n'est pas nécessaire. De plus, il ne s'étend pas tel quel aux intégrales généralisées.
:::

:::theoreme 3 (dérivation)
Soit $(f_n)$ une suite de fonctions de classe $\mathcal{C}^1$ sur $[a ; b]$. On suppose que la suite réelle $(f_n(a))$ converge et que la suite $(f_n')$ converge **uniformément** sur $[a ; b]$ vers une fonction $g$. Alors $(f_n)$ converge uniformément sur $[a ; b]$ vers une fonction $f$ de classe $\mathcal{C}^1$, et $f' = g$.
:::

*Commentaire sur la démonstration.* On écrit $f_n(x) = f_n(a) + \displaystyle\int_a^x f_n'(t)\,dt$.

:::remarque 2
La convergence uniforme de $(f_n)$ ne suffit pas pour dériver la limite. Par ailleurs, la somme de deux suites uniformément convergentes converge uniformément ; le produit aussi, à condition que les fonctions soient **bornées**.
:::

### Questions

**1.** Écrivez les définitions 1 et 2 avec des quantificateurs. Qu'est-ce qui les distingue ? Écrivez ensuite la négation de la convergence uniforme.

**2.** Justifiez toutes les affirmations de l'exemple 1. La convergence est-elle uniforme sur $[0 ; 1[$ ?

**3.** Démontrez la propriété 2. Appliquez-la à la suite $(g_n)$ définie sur $\mathbb{R}_+$ par $g_n(x) = \dfrac{nx}{1 + n^2x^2}$, pour $n \in \mathbb{N}^*$.

**4.** Rédigez une démonstration complète du théorème 1.

**5.** Si une suite de fonctions continues converge simplement vers une fonction continue, la convergence est-elle uniforme ?

**6.** Démontrez le théorème 2.

**7.** Pour $n \in \mathbb{N}^*$ et $x \geqslant 0$, on pose $h_n(x) = \dfrac{1}{n}e^{-x/n}$. Quel point de la remarque 1 cette suite illustre-t-elle ? Expliquez à quel endroit la démonstration de la question 6 ne s'applique plus.

**8.** Justifiez, à l'aide de l'exemple 1, que la condition du théorème 2 n'est pas nécessaire.

**9.** Rédigez une démonstration complète du théorème 3.

**10.** Pour $n \in \mathbb{N}^*$ et $x \in \mathbb{R}$, on pose $k_n(x) = \dfrac{\sin(nx)}{\sqrt{n}}$. Étudiez la convergence uniforme de $(k_n)$ sur $\mathbb{R}$, puis le comportement de la suite $(k_n'(0))$. Quelle phrase du document est ainsi justifiée ?

**11.** Donnez un exemple qui montre que le mot « bornées » est nécessaire dans la remarque 2.

Les trois dernières questions portent sur la suite $(p_n)$ de fonctions définies sur $[-1 ; 1]$ par $p_0 = 0$ et, pour tout $n \in \mathbb{N}$, $p_{n+1}(x) = p_n(x) + \dfrac{x^2 - p_n(x)^2}{2}$.

**12.** Vérifiez que, pour tout $x \in [-1 ; 1]$,

$$\begin{aligned} |x| &- p_{n+1}(x) \\ &= \big(|x| - p_n(x)\big)\left(1 - \frac{|x| + p_n(x)}{2}\right), \end{aligned}$$

puis démontrez que $0 \leqslant p_n(x) \leqslant |x|$ pour tout $n \in \mathbb{N}$.

**13.** Démontrez que $0 \leqslant |x| - p_n(x) \leqslant |x|\left(1 - \dfrac{|x|}{2}\right)^n \leqslant \dfrac{2}{n+1}$ pour tout $x \in [-1 ; 1]$ et tout $n \in \mathbb{N}$.

**14.** Quelle est la nature des fonctions $p_n$ ? Que vient-on de démontrer pour la fonction valeur absolue ? Pourquoi cela ne contredit-il pas le théorème 3 ? Que peut-on en déduire pour la suite $(p_n')$ ?`,
        corrige: r`**1.** Convergence simple :

$$\begin{gathered} \forall x \in I,\ \forall \varepsilon > 0,\ \exists N \in \mathbb{N}, \\ \forall n \geqslant N,\ |f_n(x) - f(x)| \leqslant \varepsilon. \end{gathered}$$

Convergence uniforme :

$$\begin{gathered} \forall \varepsilon > 0,\ \exists N \in \mathbb{N}, \\ \forall n \geqslant N,\ \forall x \in I,\ |f_n(x) - f(x)| \leqslant \varepsilon. \end{gathered}$$

La différence est la place de « $\forall x \in I$ ». Dans la première, le rang $N$ peut dépendre de $\varepsilon$ **et de $x$** ; dans la seconde, il ne dépend que de $\varepsilon$ : le même rang convient pour tous les $x$.

Négation de la convergence uniforme :

$$\begin{gathered} \exists \varepsilon > 0,\ \forall N \in \mathbb{N}, \\ \exists n \geqslant N,\ \exists x \in I,\ |f_n(x) - f(x)| > \varepsilon. \end{gathered}$$

**2.** *Convergence simple sur $[0 ; 1]$.* Si $0 \leqslant x < 1$, $x^n \to 0$ ; et $1^n = 1$. La limite simple est la fonction $f$ nulle sur $[0 ; 1[$, avec $f(1) = 1$.

*Pas de convergence uniforme sur $[0 ; 1]$, ni sur $[0 ; 1[$.* Pour $x \in [0 ; 1[$, $|f_n(x) - f(x)| = x^n$, et cette quantité tend vers $1$ quand $x$ tend vers $1$ ($n$ étant fixé). Donc $\sup_{[0 ; 1[} |f_n - f| = 1$ pour tout $n$, ce qui ne tend pas vers $0$. La convergence n'est pas uniforme sur $[0 ; 1[$ ; elle ne l'est donc pas non plus sur $[0 ; 1]$, qui le contient.

*Convergence uniforme sur $[0 ; a]$, avec $0 < a < 1$.* La limite est nulle et $\sup_{[0 ; a]} |f_n| = a^n \to 0$.

**3.** On démontre la contraposée. Supposons que $(f_n)$ converge uniformément vers $f$ sur $I$. Soit $(x_n)$ une suite d'éléments de $I$. À partir d'un certain rang, $f_n - f$ est bornée et

$$0 \leqslant |f_n(x_n) - f(x_n)| \leqslant \sup_{x \in I}|f_n(x) - f(x)|.$$

Le majorant tend vers $0$, donc $f_n(x_n) - f(x_n) \to 0$.

*Application.* Pour $x > 0$, $g_n(x) \sim \frac{nx}{n^2x^2} = \frac{1}{nx} \to 0$, et $g_n(0) = 0$ : la suite $(g_n)$ converge simplement vers la fonction nulle. Avec $x_n = \frac{1}{n}$, $g_n(x_n) = \frac{1}{1+1} = \frac{1}{2}$, qui ne tend pas vers $0$. La convergence n'est pas uniforme sur $\mathbb{R}_+$.

**4.** Soit $x_0 \in I$ et soit $\varepsilon > 0$. Par convergence uniforme, il existe un entier $n$, que l'on **fixe**, tel que $|f_n(t) - f(t)| \leqslant \frac{\varepsilon}{3}$ pour tout $t \in I$. La fonction $f_n$ est continue en $x_0$ : il existe $\eta > 0$ tel que, pour tout $x \in I$ vérifiant $|x - x_0| \leqslant \eta$, $|f_n(x) - f_n(x_0)| \leqslant \frac{\varepsilon}{3}$. Pour un tel $x$, l'inégalité triangulaire donne

$$\begin{aligned} |f(x) - f(x_0)| \leqslant{}& |f(x) - f_n(x)| \\ &+ |f_n(x) - f_n(x_0)| \\ &+ |f_n(x_0) - f(x_0)| \leqslant \varepsilon. \end{aligned}$$

Donc $f$ est continue en $x_0$. Comme $x_0$ est quelconque dans $I$, $f$ est continue sur $I$.

**5.** Non. Les fonctions $g_n$ de la question 3 sont continues sur $\mathbb{R}_+$ et convergent simplement vers la fonction nulle, qui est continue ; pourtant la convergence n'est pas uniforme. La réciproque du théorème 1 est donc fausse. Le même exemple convient sur le segment $[0 ; 1]$, puisque $\frac{1}{n} \in [0 ; 1]$.

**6.** D'après le théorème 1, $f$ est continue sur $[a ; b]$, donc son intégrale a un sens. Par linéarité et par l'inégalité $\left|\int_a^b \varphi\right| \leqslant \int_a^b |\varphi|$ (avec $a < b$) :

$$\begin{aligned} \left|\int_a^b f_n - \int_a^b f\right| &\leqslant \int_a^b |f_n(t) - f(t)|\,dt \\ &\leqslant (b-a)\sup_{[a ; b]}|f_n - f|. \end{aligned}$$

La dernière inégalité vient de la croissance de l'intégrale. Le majorant tend vers $0$, d'où le résultat.

**7.** Pour tout $x \geqslant 0$, $0 \leqslant h_n(x) \leqslant \frac{1}{n}$ : la suite $(h_n)$ converge uniformément vers la fonction nulle sur $[0 ; +\infty[$. Pourtant, pour tout $n$,

$$\int_0^{+\infty} h_n(x)\,dx = \lim_{B \to +\infty}\left[-e^{-x/n}\right]_0^B = 1,$$

qui ne tend pas vers $\int_0^{+\infty} 0\,dx = 0$. Cette suite montre que le théorème 2 ne s'étend pas aux intégrales généralisées.

La démonstration échoue à la dernière majoration : le facteur $b - a$, longueur de l'intervalle, serait ici infini.

**8.** Sur $[0 ; 1]$, la suite $(x \mapsto x^n)$ ne converge pas uniformément. Pourtant $\int_0^1 x^n\,dx = \frac{1}{n+1} \to 0$, et l'intégrale de la limite simple $f$ est nulle aussi, car $f$ est nulle sauf en un point. L'échange de la limite et de l'intégrale est donc possible sans convergence uniforme.

*Variante, avec une limite continue :* la suite $x \mapsto x^n(1-x^n) = x^n - x^{2n}$ converge simplement vers la fonction nulle, et son intégrale $\frac{1}{n+1} - \frac{1}{2n+1}$ tend vers $0$. Pourtant la convergence n'est pas uniforme, car ces fonctions valent $\frac{1}{4}$ en $2^{-1/n}$ (propriété 2).

**9.** Les fonctions $f_n'$ sont continues et convergent uniformément vers $g$ ; d'après le théorème 1, $g$ est continue sur $[a ; b]$. Notons $\alpha$ la limite de $(f_n(a))$ et posons, pour $x \in [a ; b]$,

$$f(x) = \alpha + \int_a^x g(t)\,dt.$$

Comme $g$ est continue, $f$ est de classe $\mathcal{C}^1$ et $f' = g$, d'après le théorème fondamental de l'analyse. Il reste à prouver que $(f_n)$ converge uniformément vers $f$. Chaque $f_n$ est de classe $\mathcal{C}^1$, donc $f_n(x) = f_n(a) + \int_a^x f_n'(t)\,dt$. Pour tout $x \in [a ; b]$ :

$$\begin{aligned} &|f_n(x) - f(x)| \\ &\quad\leqslant |f_n(a) - \alpha| + \int_a^x |f_n'(t) - g(t)|\,dt \\ &\quad\leqslant |f_n(a) - \alpha| + (b-a)\sup_{[a ; b]}|f_n' - g|. \end{aligned}$$

Le majorant ne dépend pas de $x$ et tend vers $0$ : la convergence est uniforme.

**10.** Pour tout réel $x$, $|k_n(x)| \leqslant \frac{1}{\sqrt{n}}$ : $(k_n)$ converge uniformément vers la fonction nulle sur $\mathbb{R}$. Or $k_n'(x) = \sqrt{n}\cos(nx)$, donc $k_n'(0) = \sqrt{n} \to +\infty$, alors que la dérivée de la limite vaut $0$ en $0$. Cela justifie la première phrase de la remarque 2 : la convergence uniforme de $(f_n)$ ne suffit pas pour dériver la limite.

**11.** Sur $\mathbb{R}$, soit $f_n(x) = x + \frac{1}{n}$. Comme $|f_n(x) - x| = \frac{1}{n}$, la suite $(f_n)$ converge uniformément vers $x \mapsto x$. Mais

$$f_n(x)^2 - x^2 = \frac{2x}{n} + \frac{1}{n^2}$$

n'est pas une fonction bornée sur $\mathbb{R}$, quel que soit $n$. Le produit $f_n \times f_n$ ne converge donc pas uniformément vers $x \mapsto x^2$. Avec la propriété 2 et $x_n = n$ : la différence vaut $2 + \frac{1}{n^2}$ et tend vers $2$.

**12.** Comme $x^2 = |x|^2$,

$$\begin{aligned} |x| &- p_{n+1}(x) \\ &= |x| - p_n(x) \\ &\quad - \frac{\big(|x| - p_n(x)\big)\big(|x| + p_n(x)\big)}{2}, \end{aligned}$$

et l'on factorise par $|x| - p_n(x)$ : c'est l'identité annoncée.

Soit $x \in [-1 ; 1]$. Montrons par récurrence que $0 \leqslant p_n(x) \leqslant |x|$. C'est vrai pour $n = 0$. Supposons-le vrai pour un entier $n$. Alors $0 \leqslant \frac{|x| + p_n(x)}{2} \leqslant |x| \leqslant 1$, donc les deux facteurs de l'identité sont positifs et $p_{n+1}(x) \leqslant |x|$. De plus $p_n(x)^2 \leqslant x^2$, donc $p_{n+1}(x) \geqslant p_n(x) \geqslant 0$. La propriété est vraie au rang $n+1$.

**13.** Comme $p_n(x) \geqslant 0$, on a $0 \leqslant 1 - \frac{|x| + p_n(x)}{2} \leqslant 1 - \frac{|x|}{2}$. En multipliant par $|x| - p_n(x) \geqslant 0$ :

$$\begin{aligned} 0 &\leqslant |x| - p_{n+1}(x) \\ &\leqslant \big(|x| - p_n(x)\big)\left(1 - \frac{|x|}{2}\right). \end{aligned}$$

Par récurrence, à partir de $|x| - p_0(x) = |x|$, on obtient $0 \leqslant |x| - p_n(x) \leqslant |x|\left(1 - \frac{|x|}{2}\right)^n$.

Pour la dernière inégalité, posons $s = \frac{|x|}{2} \in \left[0 ; \frac{1}{2}\right]$ ; il s'agit de majorer $2s(1-s)^n$. Pour $n = 0$, on a $2s \leqslant 1 \leqslant 2$. Pour $n \geqslant 1$, soit $\theta(s) = s(1-s)^n$ sur $[0 ; 1]$ :

$$\theta'(s) = (1-s)^{n-1}\big(1 - (n+1)s\big).$$

La fonction $\theta$ croît sur $\left[0 ; \frac{1}{n+1}\right]$ puis décroît : son maximum est $\theta\left(\frac{1}{n+1}\right) = \frac{1}{n+1}\left(1 - \frac{1}{n+1}\right)^n \leqslant \frac{1}{n+1}$. Donc $2s(1-s)^n \leqslant \frac{2}{n+1}$.

**14.** Par récurrence, les $p_n$ sont des fonctions **polynomiales** : $p_0 = 0$ et, si $p_n$ est polynomiale, $p_{n+1}$ l'est aussi. La question 13 donne $\sup_{[-1 ; 1]}\big||x| - p_n(x)\big| \leqslant \frac{2}{n+1} \to 0$. On a donc démontré que la valeur absolue est, sur $[-1 ; 1]$, **limite uniforme d'une suite de polynômes**.

Or les polynômes sont de classe $\mathcal{C}^1$ et la valeur absolue n'est pas dérivable en $0$. Ce n'est pas une contradiction : le théorème 3 suppose la convergence uniforme de la suite des **dérivées**, pas seulement celle des fonctions.

On en déduit même que $(p_n')$ **ne converge pas uniformément** sur $[-1 ; 1]$. Sinon, comme $p_n(-1)$ converge vers $1$, le théorème 3 affirmerait que la limite est de classe $\mathcal{C}^1$, ce qui est faux.`,
        bareme: [
          'Question 1 : 0,5 point, négation comprise',
          'Question 2 : 1 point, dont 0,5 pour les deux cas sans convergence uniforme',
          'Question 3 : 1 point, dont 0,5 pour l’application',
          'Question 4 : 1 point, dont 0,5 pour l’ordre des choix (n est fixé avant η)',
          'Question 5 : 0,5 point',
          'Question 6 : 0,5 point',
          'Question 7 : 0,5 point',
          'Question 8 : 0,5 point',
          'Question 9 : 1 point, dont 0,5 pour l’introduction de f et la continuité de g',
          'Question 10 : 0,5 point',
          'Question 11 : 0,5 point',
          'Question 12 : 0,5 point',
          'Question 13 : 0,5 point',
          'Question 14 : 0,5 point, avec l’hypothèse du théorème 3 citée'
        ],
        conseils: r`Appuyez-vous sur le document : citez les résultats par leur numéro (« d'après le théorème 1 »), et ne redémontrez pas ce qui précède la question. À la question 4, l'ordre des choix est l'essentiel : d'abord $\varepsilon$, puis $n$, puis $\eta$. Si vous manquez de temps, les questions 7, 8, 10 et 11 demandent peu de rédaction.`
      },
      {
        titre: 'Partie 3 : questions sur un extrait de manuel', points: 5, duree: '1 h', chapitres: ['L1-GEO', 'capes-11', 'L3-GPR'],
        enonce: r`Le document 2 a la forme d'une page de manuel de lycée. Il a été écrit pour ce sujet. Toutes les réponses doivent être justifiées ; une figure peut guider une démonstration, elle ne la remplace pas.

### Document 2 : angles et cercles

**À savoir**

:::propriete A (angle au centre, angle inscrit)
Soient $A$ et $B$ deux points d'un cercle de centre $O$, non diamétralement opposés. Si $M$ est un point du cercle situé du même côté de la droite $(AB)$ que $O$, alors $\widehat{AOB} = 2\,\widehat{AMB}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 340 265" width="340" height="265" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle de centre O passant par A, B et M. Le point M est du même côté de la droite (AB) que O. L’angle au centre AOB et l’angle inscrit AMB, qui interceptent le même arc AB, sont marqués." xmlns="http://www.w3.org/2000/svg"><circle cx="170" cy="135" r="105" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><line x1="142.8" y1="33.6" x2="84" y2="195.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="142.8" y1="33.6" x2="256" y2="195.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="170" y1="135" x2="84" y2="195.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><line x1="170" y1="135" x2="256" y2="195.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><polyline points="152,147.6 153.6,149.7 155.5,151.5 157.6,153.2 159.8,154.5 162.3,155.6 164.8,156.4 167.4,156.8 170,157 172.6,156.8 175.2,156.4 177.7,155.6 180.2,154.5 182.4,153.2 184.5,151.5 186.4,149.7 188,147.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="132.6,61.8 134.3,62.3 136,62.8 137.8,63.1 139.6,63.4 141.4,63.5 143.2,63.6 144.9,63.5 146.7,63.3 148.5,63 150.3,62.6 152,62.1 153.7,61.5 155.4,60.8 157,60 158.5,59.1 160,58.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="170" cy="135" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="84" cy="195.2" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="256" cy="195.2" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="142.8" cy="33.6" r="3.4" fill="var(--text-main, #0f172a)"/><text x="170" y="126" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">O</text><text x="74" y="209.2" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">A</text><text x="266" y="209.2" font-size="14" text-anchor="start" fill="var(--text-main, #0f172a)">B</text><text x="138.8" y="23.6" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">M</text></svg>

*Pour comprendre.* On trace le diamètre issu de $M$, et l'on compare les angles dans les triangles isocèles de sommet $O$.

:::propriete B
Soient $A$ et $B$ deux points distincts et $M$ un point distinct de $A$ et de $B$. L'angle $\widehat{AMB}$ est droit si, et seulement si, $M$ appartient au cercle de diamètre $[AB]$.
:::

**Exercice : l'orthocentre et ses reflets**

$ABC$ est un triangle, $O$ est le centre de son cercle circonscrit et $H$ est son orthocentre, c'est-à-dire le point commun à ses trois hauteurs. Sur la figure, on a pris, dans un repère orthonormé, $A(1, 3)$, $B(0, 0)$ et $C(4, 0)$.

<svg class="geo-svg-figure" viewBox="0 0 345 320" width="345" height="320" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle ABC avec A (1 ; 3), B (0 ; 0) et C (4 ; 0), son cercle circonscrit de centre O (2 ; 1) et ses trois hauteurs en pointillés, qui se coupent en H (1 ; 1). La hauteur issue de A est prolongée sous la droite (BC) jusqu’au point H′, symétrique de H." xmlns="http://www.w3.org/2000/svg"><circle cx="170" cy="160" r="134.2" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><polyline points="110,40 50,220 290,220 110,40" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="110" y1="40" x2="110" y2="280" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="50" y1="220" x2="170" y2="100" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="290" y1="220" x2="74" y2="148" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="110" cy="40" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="50" cy="220" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="290" cy="220" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="110" cy="160" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="110" cy="280" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="170" cy="160" r="3.4" fill="var(--text-main, #0f172a)"/><text x="106" y="30" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">A</text><text x="40" y="236" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">B</text><text x="299" y="236" font-size="14" text-anchor="start" fill="var(--text-main, #0f172a)">C</text><text x="123" y="163" font-size="14" text-anchor="start" fill="var(--fig-rouge, #dc2626)">H</text><text x="104" y="300" font-size="14" text-anchor="middle" fill="var(--fig-rouge, #dc2626)">H′</text><text x="178" y="155" font-size="14" text-anchor="start" fill="var(--text-main, #0f172a)">O</text></svg>

• Conjecturer la position du symétrique $H'$ de $H$ par rapport à la droite $(BC)$.

• *Défi.* Que peut-on dire des points $O$ et $H$ et du centre de gravité $G$ ?

### Questions

**1.** Démontrez la propriété A dans les deux cas suivants : **a)** $O$ appartient au segment $[MB]$ ; **b)** $O$ est à l'intérieur du triangle $AMB$.

**2.** Démontrez la propriété B à l'aide du produit scalaire. *On pourra introduire le milieu $I$ de $[AB]$.*

**3.** Dans cette question, $A(1, 3)$, $B(0, 0)$ et $C(4, 0)$. Déterminez une équation du cercle circonscrit au triangle $ABC$, son centre et son rayon, puis les coordonnées de $H$ et de $H'$. La conjecture attendue est-elle vérifiée ?

Dans la suite, $ABC$ est un triangle quelconque, $O$ est le centre de son cercle circonscrit, noté $\mathcal{C}$, et $R$ est son rayon.

**4.** Le document admet que les trois hauteurs sont concourantes. Démontrez-le, en considérant le point $H$ défini par $\overrightarrow{OH} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}$.

**5.** Soit $O'$ le symétrique de $O$ par rapport à $(BC)$. Démontrez que $\overrightarrow{OO'} = \overrightarrow{OB} + \overrightarrow{OC}$, puis que $O'H = R$. Déduisez-en que $H'$ appartient à $\mathcal{C}$. La démonstration demande-t-elle que les angles du triangle soient aigus ?

**6.** Répondez au « défi » du document. Dans quel cas les points $O$ et $H$ sont-ils confondus ?

**7.** Soit $h$ l'homothétie de centre $H$ et de rapport $\frac{1}{2}$. Démontrez que le cercle $h(\mathcal{C})$ passe par les milieux des trois côtés du triangle, par les pieds de ses trois hauteurs et par les milieux des segments $[HA]$, $[HB]$ et $[HC]$. Précisez son rayon et la position de son centre.`,
        corrige: r`**1. a)** On suppose $O \in [MB]$ : $[MB]$ est un diamètre. Le triangle $OAM$ est isocèle en $O$ car $OA = OM$, donc $\widehat{OAM} = \widehat{OMA}$. La somme des angles du triangle $OAM$ donne $\widehat{AOM} = 180° - 2\,\widehat{OMA}$. Comme $M$, $O$ et $B$ sont alignés dans cet ordre, $\widehat{AOB} = 180° - \widehat{AOM} = 2\,\widehat{OMA}$. Enfin $\widehat{OMA} = \widehat{AMB}$ car $O \in [MB]$. Donc $\widehat{AOB} = 2\,\widehat{AMB}$.

Par symétrie des rôles de $A$ et $B$, le résultat vaut aussi si $O \in [MA]$.

**1. b)** On suppose $O$ à l'intérieur du triangle $AMB$. Soit $N$ le point du cercle diamétralement opposé à $M$. La demi-droite $[MO)$ coupe le segment $[AB]$ en un point $J$ intérieur à ce segment, et $O$ est entre $M$ et $J$. Les points $A$ et $B$ sont donc de part et d'autre de la droite $(MN)$, et la demi-droite $[MN)$ partage l'angle $\widehat{AMB}$ :

$$\widehat{AMB} = \widehat{AMN} + \widehat{NMB}.$$

De même, comme $O$ est entre $M$ et $J$, le point $J$ est sur la demi-droite $[ON)$. Cette demi-droite est donc à l'intérieur de l'angle $\widehat{AOB}$, et $\widehat{AOB} = \widehat{AON} + \widehat{NOB}$. Le point $O$ appartient à $[MN]$ : on applique le cas a) aux points $A$ et $N$, puis aux points $B$ et $N$ :

$$\widehat{AOB} = 2\,\widehat{AMN} + 2\,\widehat{NMB} = 2\,\widehat{AMB}.$$

*(Quand $O$ est à l'extérieur du triangle, on procède de même avec une différence d'angles.)*

**2.** Soit $I$ le milieu de $[AB]$ : $\overrightarrow{IB} = -\overrightarrow{IA}$. Pour tout point $M$ du plan,

$$\begin{aligned} \overrightarrow{MA} \cdot \overrightarrow{MB} &= \left(\overrightarrow{MI} + \overrightarrow{IA}\right) \cdot \left(\overrightarrow{MI} - \overrightarrow{IA}\right) \\ &= MI^2 - IA^2. \end{aligned}$$

Si $M$ est distinct de $A$ et de $B$, l'angle $\widehat{AMB}$ est droit si, et seulement si, $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$, c'est-à-dire $MI = IA$. Cela signifie que $M$ est sur le cercle de centre $I$ et de rayon $IA$, qui est le cercle de diamètre $[AB]$. On a raisonné par équivalences : les deux sens sont démontrés.

**3.** Le cercle a une équation de la forme $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$. Il passe par $B(0, 0)$, donc $\gamma = 0$ ; par $C(4, 0)$, donc $16 + 4\alpha = 0$ et $\alpha = -4$ ; par $A(1, 3)$, donc $10 - 4 + 3\beta = 0$ et $\beta = -2$. Ainsi

$$\begin{aligned} &x^2 + y^2 - 4x - 2y = 0 \\ &\iff (x-2)^2 + (y-1)^2 = 5. \end{aligned}$$

Le centre est $O(2, 1)$ et le rayon est $\sqrt{5}$. (Dans cette question, $O$ n'est donc pas l'origine du repère.)

La hauteur issue de $A$ est perpendiculaire à $(BC)$, qui est l'axe des abscisses : elle a pour équation $x = 1$. La hauteur issue de $B$ est l'ensemble des points $(x, y)$ tels que $3x - 3y = 0$, car $\overrightarrow{AC}$ a pour coordonnées $(3, -3)$ : c'est la droite $y = x$. Leur point commun est $H(1, 1)$. *Contrôle :* $\overrightarrow{CH}(-3, 1)$ et $\overrightarrow{AB}(-1, -3)$ sont bien orthogonaux.

Le symétrique de $H$ par rapport à l'axe des abscisses est $H'(1, -1)$. Or $(1-2)^2 + (-1-1)^2 = 1 + 4 = 5$ : $H'$ est sur le cercle circonscrit. La conjecture attendue est vérifiée sur cet exemple, ce qui ne la démontre pas en général.

**4.** Soit $H$ le point défini par $\overrightarrow{OH} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}$. Alors $\overrightarrow{AH} = \overrightarrow{OH} - \overrightarrow{OA} = \overrightarrow{OB} + \overrightarrow{OC}$ et

$$\begin{aligned} \overrightarrow{AH} \cdot \overrightarrow{BC} &= \left(\overrightarrow{OB} + \overrightarrow{OC}\right) \cdot \left(\overrightarrow{OC} - \overrightarrow{OB}\right) \\ &= OC^2 - OB^2 \\ &= R^2 - R^2 \\ &= 0. \end{aligned}$$

Donc $H$ appartient à la perpendiculaire à $(BC)$ passant par $A$, c'est-à-dire à la hauteur issue de $A$. La définition de $H$ est symétrique en $A$, $B$ et $C$ : le même calcul montre que $H$ est sur les deux autres hauteurs. Les trois hauteurs sont donc concourantes en $H$ ; elles n'ont pas d'autre point commun, car elles sont perpendiculaires à des droites non parallèles.

**5.** Soit $I$ le milieu de $[BC]$. Comme $OB = OC$, $O$ est sur la médiatrice de $[BC]$. Le projeté orthogonal de $O$ sur $(BC)$ est donc $I$ (avec $I = O$ si $O \in (BC)$). Par conséquent $\overrightarrow{OO'} = 2\,\overrightarrow{OI} = \overrightarrow{OB} + \overrightarrow{OC}$.

Alors $\overrightarrow{O'H} = \overrightarrow{OH} - \overrightarrow{OO'} = \overrightarrow{OA}$, donc $O'H = OA = R$.

La symétrie par rapport à $(BC)$ conserve les distances. Elle envoie $O'$ sur $O$ et $H$ sur $H'$, donc $OH' = O'H = R$ : le point $H'$ appartient à $\mathcal{C}$.

La démonstration n'utilise **aucune condition sur les angles**. Le résultat vaut pour tout triangle. Par exemple, si le triangle est rectangle en $A$, alors $H = A$ et $H'$ est le symétrique de $A$ par rapport au diamètre $[BC]$ : il est bien sur le cercle.

**6.** Le centre de gravité vérifie $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$, donc $\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\,\overrightarrow{OG}$. D'après la question 4,

$$\overrightarrow{OH} = 3\,\overrightarrow{OG}.$$

Les points $O$, $G$ et $H$ sont donc **toujours alignés**, et $G$ est au tiers de $[OH]$ à partir de $O$ (c'est la droite d'Euler, quand $O \neq H$).

$O$ et $H$ sont confondus si, et seulement si, $\overrightarrow{OG} = \vec{0}$, c'est-à-dire $O = G$. Dans ce cas, la médiane issue de $A$ passe par $O$ et par le milieu $I$ de $[BC]$. Si $O \neq I$, cette médiane est la droite $(OI)$, donc la médiatrice de $[BC]$ ; ainsi $AB = AC$. Le cas $O = I$ est impossible, car $G$ n'est pas sur $[BC]$. De même $BA = BC$ : le triangle est **équilatéral**. Réciproquement, dans un triangle équilatéral, les médianes sont aussi les médiatrices, donc $O = G$ et $O = H$.

**7.** Une homothétie de rapport $\frac{1}{2}$ transforme un cercle de rayon $R$ en un cercle de rayon $\frac{R}{2}$. Pour tout point $M$, $h(M)$ est le milieu de $[HM]$. Le cercle $h(\mathcal{C})$ contient donc les milieux de $[HM]$ pour tous les points $M$ de $\mathcal{C}$.

• **Milieux de $[HA]$, $[HB]$, $[HC]$ :** ce sont les images de $A$, $B$ et $C$, qui sont sur $\mathcal{C}$.

• **Pieds des hauteurs :** soit $K$ le pied de la hauteur issue de $A$. Le point $H$ est sur cette hauteur, donc son projeté orthogonal sur $(BC)$ est $K$, et $K$ est le milieu de $[HH']$ (si $H$ est sur $(BC)$, alors $H = H' = K$). Donc $K = h(H')$, et $H' \in \mathcal{C}$ d'après la question 5. De même pour les deux autres.

• **Milieux des côtés :** soit $A_1$ le point de $\mathcal{C}$ diamétralement opposé à $A$ : $\overrightarrow{OA_1} = -\overrightarrow{OA}$. Le point $h(A_1)$, milieu de $[HA_1]$, vérifie

$$\begin{aligned} \overrightarrow{Oh(A_1)} &= \frac{\overrightarrow{OH} + \overrightarrow{OA_1}}{2} \\ &= \frac{\overrightarrow{OB} + \overrightarrow{OC}}{2} \\ &= \overrightarrow{OI}. \end{aligned}$$

Donc $I = h(A_1)$ est sur $h(\mathcal{C})$. De même pour les milieux des deux autres côtés.

Le cercle $h(\mathcal{C})$ passe donc par ces neuf points (certains peuvent être confondus, par exemple dans un triangle rectangle ou isocèle). Son rayon est $\frac{R}{2}$ et son centre est $h(O)$, **milieu de $[OH]$**.`,
        bareme: [
          'Question 1 : 1 point, dont 0,5 pour le second cas (position des points justifiée)',
          'Question 2 : 0,5 point, les deux sens étant traités',
          'Question 3 : 1 point, dont 0,5 pour le cercle',
          'Question 4 : 0,5 point',
          'Question 5 : 0,5 point',
          'Question 6 : 0,5 point, cas d’égalité compris',
          'Question 7 : 1 point, dont 0,5 pour les pieds des hauteurs et les milieux des côtés'
        ],
        conseils: r`Dans un problème de géométrie, choisissez l'outil : angles pour la question 1, produit scalaire pour la question 2, coordonnées pour la question 3, vecteurs et transformations ensuite. Une démonstration vectorielle évite les discussions de cas de figure. Ne confondez pas « vérifié sur un exemple » (question 3) et « démontré » (question 5).`
      }
    ]
  });

  window.MATHS_SUJETS.push({
    id: 'capes-bac3-ecrit2-2',
    level: 'capes',
    concours: 'CAPES externe de mathématiques, voie bac+3',
    epreuve: 'Seconde épreuve écrite, analyse de documents',
    titre: 'Sujet 4 : solutions à critiquer, projections orthogonales, ajustement affine',
    duree: '4 h', points: 20, calculatrice: false, noteCalculatrice: 'Ce sujet est conçu pour s’en passer ; vérifiez la règle de votre session.',
    titreTag: 'CAPES maths bac+3 : sujet corrigé de l’écrit 2, n° 2',
    description: 'Deuxième sujet d’entraînement au second écrit du CAPES de maths bac+3 : erreurs à corriger, projections orthogonales, régression linéaire. Corrigé.',
    intro: r`Trois parties indépendantes, au format de l'épreuve d'analyse de documents : trois solutions fausses, un extrait de cours sur les espaces euclidiens et une page de manuel sur l'ajustement affine. Tous les documents ont été écrits pour ce sujet. Tout se traite sans calculatrice.`,
    chapitres: ['L1-APP', 'L1-INT', 'L2-EDO', 'L2-PRE', 'L2-SYM', 'L2-CAL', 'capes-01', 'capes-05', 'capes-14'],
    parties: [
      {
        titre: 'Partie 1 : critiquer et rédiger', points: 6, duree: '1 h', chapitres: ['L3-SDF', 'L1-APP', 'L2-EDO', 'capes-01', 'capes-06'],
        enonce: r`Les trois parties du sujet sont indépendantes. Pour chacun des trois exercices ci-dessous, une réponse est fournie. Ces réponses ont été rédigées pour le sujet, et chacune contient plusieurs erreurs.

Pour chaque exercice :

• **a)** relevez toutes les erreurs de raisonnement de la réponse fournie et expliquez précisément chacune d'elles ; dites si les résultats annoncés sont exacts ;

• **b)** rédigez une réponse correcte et complète.

**1.** *Exercice 1.* Pour $n \in \mathbb{N}$, soit $I_n = \displaystyle\int_0^1 nx(1-x^2)^n\,dx$. Déterminer la limite de la suite $(I_n)$.

:::remarque Réponse fournie à l'exercice 1
Pour tout $x \in [0 ; 1]$, on a $0 \leqslant 1 - x^2 < 1$, donc $(1-x^2)^n$ tend vers $0$ et, par produit, $nx(1-x^2)^n$ tend vers $0$. Les fonctions $x \mapsto nx(1-x^2)^n$ sont continues sur le segment $[0 ; 1]$ et convergent vers la fonction nulle, qui est continue : la convergence est donc uniforme. On peut échanger la limite et l'intégrale, donc $I_n$ tend vers $\int_0^1 0\,dx = 0$.
:::

**2.** *Exercice 2.* Soient $E$ un espace vectoriel et $u$ un endomorphisme de $E$ tel que $\ker u = \ker u^2$, où $u^2 = u \circ u$.

(i) On suppose $E$ de dimension finie. Démontrer que $E = \ker u \oplus \mathrm{Im}\,u$.

(ii) Ce résultat reste-t-il vrai si $E$ est de dimension infinie ?

:::remarque Réponse fournie à l'exercice 2
(i) D'après le théorème du rang, $\dim \ker u + \dim \mathrm{Im}\,u = \dim E$. Donc $E = \ker u \oplus \mathrm{Im}\,u$. On remarque que l'hypothèse $\ker u = \ker u^2$ ne sert pas. Elle est d'ailleurs toujours vérifiée : si $u(u(x)) = 0$, alors on simplifie par $u$ et $u(x) = 0$ ; la réciproque est évidente.

(ii) Oui, puisque la démonstration n'utilise que le théorème du rang.
:::

**3.** *Exercice 3.* Déterminer toutes les fonctions $y$ dérivables sur $\mathbb{R}$ telles que, pour tout réel $x$, $xy'(x) - 2y(x) = 0$.

:::remarque Réponse fournie à l'exercice 3
On écrit $\dfrac{y'}{y} = \dfrac{2}{x}$. En intégrant, $\ln|y| = 2\ln|x| + c$, donc $y = e^cx^2$. Les solutions sont les fonctions $x \mapsto Cx^2$, où $C$ est une constante réelle. Elles forment un espace vectoriel de dimension $1$, ce qui était prévisible : l'ensemble des solutions d'une équation différentielle linéaire homogène du premier ordre est toujours une droite vectorielle.
:::`,
        corrige: r`**1. a)** Le résultat annoncé est faux : la limite n'est pas $0$.

• **« Pour tout $x \in [0 ; 1]$, $1 - x^2 < 1$ » :** c'est faux pour $x = 0$, où $(1-x^2)^n = 1$ pour tout $n$. (Le cas $x = 0$ se traite à part : $nx(1-x^2)^n = 0$.)

• **« Par produit, $nx(1-x^2)^n$ tend vers $0$ » :** pour $x > 0$, $nx$ tend vers $+\infty$ et $(1-x^2)^n$ vers $0$. C'est une forme indéterminée ; il faut invoquer les croissances comparées. La limite simple annoncée, elle, est exacte.

• **« Les fonctions sont continues et la limite aussi, donc la convergence est uniforme » :** c'est la réciproque, fausse, du théorème de continuité. La convergence uniforme de fonctions continues entraîne la continuité de la limite, mais la continuité de la limite n'entraîne pas la convergence uniforme.

• **L'échange de la limite et de l'intégrale** n'est donc pas justifié. Le calcul montre qu'il est même faux ici.

**1. b)** Une primitive de $x \mapsto x(1-x^2)^n$ est $x \mapsto -\dfrac{(1-x^2)^{n+1}}{2(n+1)}$. Donc, pour tout $n \in \mathbb{N}$,

$$\begin{aligned} I_n &= n\left[-\frac{(1-x^2)^{n+1}}{2(n+1)}\right]_0^1 \\ &= \frac{n}{2(n+1)} \\ &\xrightarrow[n \to +\infty]{} \frac{1}{2}. \end{aligned}$$

*Complément :* la convergence simple vers $0$ n'est donc pas uniforme sur $[0 ; 1]$. Sinon, $I_n$ tendrait vers $0$. Le graphe forme une bosse de plus en plus haute et étroite près de $0$, dont l'aire tend vers $\frac{1}{2}$.

**2. a)** Le résultat (i) est exact, mais la démonstration ne l'est pas. La réponse (ii) est fausse.

• **« $\dim \ker u + \dim \mathrm{Im}\,u = \dim E$, donc $E = \ker u \oplus \mathrm{Im}\,u$ » :** l'égalité des dimensions ne suffit pas. Il faut aussi que l'intersection $\ker u \cap \mathrm{Im}\,u$ soit réduite à $\{0\}$. Contre-exemple : sur $\mathbb{R}^2$, soit $u(x, y) = (y, 0)$. Alors $\ker u = \mathrm{Im}\,u = \mathrm{Vect}\,(1, 0)$, et leur somme n'est pas $\mathbb{R}^2$.

• **« L'hypothèse ne sert pas » :** le même contre-exemple montre qu'elle est indispensable. Une hypothèse qui semble inutile doit alerter.

• **« On simplifie par $u$ » :** $u(a) = 0$ n'entraîne $a = 0$ que si $u$ est injectif, ou au moins si $\ker u \cap \mathrm{Im}\,u = \{0\}$, puisque $a = u(x)$ est ici dans l'image ; c'est justement ce qu'il faut démontrer. Dans l'exemple ci-dessus, $u^2 = 0$, donc $\ker u^2 = \mathbb{R}^2 \neq \ker u$. En général, seule l'inclusion $\ker u \subset \ker u^2$ est toujours vraie.

• **(ii) :** le théorème du rang, écrit avec des dimensions, suppose $E$ de dimension finie. Il ne peut pas servir en dimension infinie.

**2. b)** (i) Montrons que $\ker u \cap \mathrm{Im}\,u = \{0\}$. Soit $y$ dans cette intersection. Il existe $x \in E$ tel que $y = u(x)$, et $u(y) = 0$. Donc $u^2(x) = u(y) = 0$, c'est-à-dire $x \in \ker u^2 = \ker u$. Ainsi $y = u(x) = 0$.

La somme $\ker u + \mathrm{Im}\,u$ est donc directe, et sa dimension est $\dim \ker u + \dim \mathrm{Im}\,u = \dim E$ d'après le théorème du rang. Un sous-espace de $E$ de même dimension finie que $E$ est égal à $E$ : $E = \ker u \oplus \mathrm{Im}\,u$.

(ii) Non. Soit $E = \mathbb{R}[X]$ et $u : P \mapsto XP$. L'endomorphisme $u$ est injectif, et $u^2 : P \mapsto X^2P$ aussi, donc $\ker u = \ker u^2 = \{0\}$. Mais $\mathrm{Im}\,u$ est l'ensemble des polynômes dont le terme constant est nul : il ne contient pas $1$. Donc $\ker u \oplus \mathrm{Im}\,u = \mathrm{Im}\,u \neq E$.

(La somme est encore directe, par la même démonstration ; c'est l'argument de dimension qui tombe.)

**3. a)** Le résultat annoncé est faux : l'ensemble des solutions est plus grand.

• **On divise par $x$ :** c'est interdit en $x = 0$, alors qu'on cherche des solutions sur $\mathbb{R}$. Il faut résoudre sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$, puis étudier le raccordement en $0$.

• **On divise par $y$ :** on suppose sans le dire que $y$ ne s'annule pas. La fonction nulle est pourtant solution, et toute solution s'annule en $0$ (on le voit en faisant $x = 0$ dans l'équation).

• **De $\ln|y|$ à $y$ :** on obtient $|y| = e^cx^2$, pas $y = e^cx^2$. La valeur absolue a été oubliée, puis la constante $e^c > 0$ est devenue sans explication une constante réelle quelconque.

• **Une seule constante :** l'intégration sur deux intervalles disjoints donne deux constantes, qui n'ont pas de raison d'être égales.

• **« Toujours une droite vectorielle » :** le théorème concerne les équations $y' = a(x)y$ avec $a$ continue sur un **intervalle**. Ici, le coefficient de $y'$ s'annule en $0$, et l'équation ne peut pas se mettre sous cette forme sur $\mathbb{R}$.

**3. b)** *Analyse.* Soit $y$ une solution sur $\mathbb{R}$. Sur $]0 ; +\infty[$, l'équation équivaut à $y' = \frac{2}{x}y$, linéaire homogène à coefficient continu. Une primitive de $x \mapsto \frac{2}{x}$ est $x \mapsto 2\ln x$, donc il existe un réel $\alpha$ tel que $y(x) = \alpha e^{2\ln x} = \alpha x^2$ pour tout $x > 0$. De même, il existe un réel $\beta$ tel que $y(x) = \beta x^2$ pour tout $x < 0$. Enfin, l'équation en $x = 0$ donne $y(0) = 0$.

*Synthèse.* Soient $\alpha$ et $\beta$ deux réels, et $y$ la fonction définie par

$$y(x) = \begin{cases} \alpha x^2 & \text{si } x \geqslant 0 \\ \beta x^2 & \text{si } x < 0. \end{cases}$$

Elle est dérivable sur $\mathbb{R}^*$ et vérifie l'équation sur chacun des deux intervalles. En $0$ : pour $x \neq 0$, $\left|\frac{y(x) - y(0)}{x}\right| \leqslant \max(|\alpha|, |\beta|)\,|x|$, qui tend vers $0$. Donc $y$ est dérivable en $0$, $y'(0) = 0$, et l'équation est vérifiée en $0$.

Les solutions sont exactement ces fonctions. Elles forment un espace vectoriel de **dimension 2**, dont une base est formée des deux fonctions obtenues pour $(\alpha, \beta) = (1, 0)$ et $(\alpha, \beta) = (0, 1)$.`,
        bareme: [
          'Question 1 : 2 points, dont 1 pour la critique (forme indéterminée, réciproque fausse, échange non justifié) et 1 pour le calcul',
          'Question 2 : 2 points, dont 1 pour la critique avec un contre-exemple et 1 pour la démonstration et le cas de la dimension infinie',
          'Question 3 : 2 points, dont 1 pour la critique (divisions par x et par y, deux constantes) et 1 pour l’analyse et la synthèse'
        ],
        conseils: r`Avant de critiquer, refaites l'exercice de votre côté : vous saurez si le résultat est juste. À l'exercice 2, un endomorphisme non nul de $\mathbb{R}^2$, mais de carré nul, suffit à réfuter trois phrases d'un coup. À l'exercice 3, n'oubliez pas la synthèse : la dérivabilité en $0$ fait partie de la réponse.`
      },
      {
        titre: 'Partie 2 : questions sur un extrait de cours de licence', points: 9, duree: '2 h', chapitres: ['L2-PRE', 'L2-SYM', 'L2-RED1', 'capes-05', 'L1-MAT'],
        enonce: r`Le document 1 est un extrait de cours écrit pour ce sujet. Les questions qui le suivent sont posées dans l'ordre du document et gardent ses notations. Pour démontrer un résultat du document, on peut utiliser tous ceux qui le précèdent.

### Document 1 : projections orthogonales et moindres carrés

Dans tout le document, $E$ est un espace euclidien, c'est-à-dire un espace vectoriel réel de **dimension finie** muni d'un produit scalaire, noté $\langle x, y \rangle$. La norme associée est $\|x\| = \sqrt{\langle x, x \rangle}$. On rappelle qu'un produit scalaire est une forme bilinéaire, symétrique et définie positive. On admet que tout sous-espace vectoriel de $E$ possède une base orthonormée.

:::exemple 1
• $\mathbb{R}^n$ muni du produit scalaire canonique : $\langle X, Y \rangle = X^\top Y$ (les vecteurs sont des colonnes).

• $\mathbb{R}_n[X]$, espace des polynômes de degré au plus $n$, muni de $\langle P, Q \rangle = \displaystyle\int_0^1 P(t)Q(t)\,dt$.
:::

:::theoreme 1 (inégalité de Cauchy-Schwarz)
Pour tous $x$ et $y$ de $E$, $|\langle x, y \rangle| \leqslant \|x\|\,\|y\|$. Il y a égalité si, et seulement si, $x$ et $y$ sont colinéaires.
:::

*Commentaire sur la démonstration.* Si $y \neq 0$, on étudie le signe de la fonction $t \mapsto \|x + ty\|^2$.

:::definition 1
Soit $F$ un sous-espace vectoriel de $E$. L'orthogonal de $F$ est $F^\perp = \{x \in E \mid \forall y \in F,\ \langle x, y \rangle = 0\}$.
:::

:::propriete 1
$F^\perp$ est un sous-espace vectoriel de $E$, et $F \cap F^\perp = \{0\}$.
:::

:::propriete 2
Une famille orthogonale de vecteurs **non nuls** est libre.
:::

:::theoreme 2 (projection orthogonale)
Soit $F$ un sous-espace vectoriel de $E$ et $(e_1, \ldots, e_p)$ une base orthonormée de $F$. Pour tout $x \in E$, il existe un unique vecteur $y \in F$ tel que $x - y \in F^\perp$. On le note $p_F(x)$, et

$$p_F(x) = \sum_{i=1}^{p} \langle x, e_i \rangle\,e_i.$$

En particulier, $E = F \oplus F^\perp$.
:::

<svg class="geo-svg-figure" viewBox="0 0 350 215" width="350" height="215" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un plan F contenant l’origine. Un vecteur x, hors du plan, et sa projection orthogonale p_F(x) dans le plan. Le segment pointillé qui représente x moins p_F(x) est perpendiculaire au plan." xmlns="http://www.w3.org/2000/svg"><polygon points="30,195 250,195 335,115 115,115" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><line x1="95" y1="170" x2="225" y2="140" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="95" y1="170" x2="225" y2="30" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="225" y1="30" x2="225" y2="140" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="5 4"/><polyline points="215,142.3 215,132.3 225,130" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><circle cx="95" cy="170" r="3.4" fill="var(--text-main, #0f172a)"/><circle cx="225" cy="30" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="225" cy="140" r="3.4" fill="var(--fig-bleu, #2563eb)"/><text x="82" y="184" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">0</text><text x="234" y="33" font-size="14" text-anchor="start" fill="var(--fig-rouge, #dc2626)">x</text><text x="233" y="155" font-size="14" text-anchor="start" fill="var(--fig-bleu, #2563eb)">p<tspan font-size="13" dy="3">F</tspan><tspan dy="-3">(x)</tspan></text><text x="233" y="90" font-size="14" text-anchor="start" fill="var(--fig-vert, #047857)">x − p<tspan font-size="13" dy="3">F</tspan><tspan dy="-3">(x)</tspan></text><text x="296" y="131" font-size="14" text-anchor="start" fill="var(--text-muted, #64748b)">F</text></svg>

:::theoreme 3 (distance à un sous-espace)
Soit $x \in E$. Pour tout $y \in F$, $\|x - y\| \geqslant \|x - p_F(x)\|$, avec égalité si, et seulement si, $y = p_F(x)$.
:::

:::propriete 3
Soit $p$ un endomorphisme de $E$ tel que $p \circ p = p$. Alors $p$ est la projection orthogonale sur $\mathrm{Im}\,p$ si, et seulement si, $\langle p(x), y \rangle = \langle x, p(y) \rangle$ pour tous $x$ et $y$ de $E$.
:::

:::remarque 1
On rappelle que si $p \circ p = p$, alors $E = \mathrm{Im}\,p \oplus \ker p$ et $p$ est la projection sur $\mathrm{Im}\,p$ parallèlement à $\ker p$. Une telle projection n'est pas toujours orthogonale.
:::

:::propriete 4 (équations normales)
Soit $A \in \mathcal{M}_{n,p}(\mathbb{R})$ une matrice de rang $p$ et $B \in \mathbb{R}^n$. Alors $A^\top A$ est inversible, et la fonction $X \mapsto \|AX - B\|$ atteint son minimum sur $\mathbb{R}^p$ en un seul point : la solution du système $A^\top AX = A^\top B$.
:::

### Questions

**1.** Démontrez que la seconde application de l'exemple 1 est bien un produit scalaire sur $\mathbb{R}_n[X]$.

**2.** Rédigez une démonstration complète du théorème 1, cas d'égalité compris.

**3.** Déduisez du théorème 1 que, pour tous réels $x_1, \ldots, x_n$, $\left(\displaystyle\sum_{i=1}^{n} x_i\right)^2 \leqslant n\sum_{i=1}^{n} x_i^2$. Dans quels cas y a-t-il égalité ?

**4.** Démontrez la propriété 1.

**5.** Démontrez la propriété 2. Le mot « non nuls » est-il nécessaire ?

**6. a)** Démontrez le théorème 2. **b)** Déduisez-en que $\left(F^\perp\right)^\perp = F$.

**7.** Démontrez le théorème 3.

**8.** Déterminez les réels $a$ et $b$ pour lesquels l'intégrale $\displaystyle\int_0^1 (t^2 - at - b)^2\,dt$ est minimale, et la valeur de ce minimum.

**9.** Dans $\mathbb{R}^3$ muni du produit scalaire canonique, soit $F$ le plan d'équation $x + y + z = 0$. Déterminez une base de $F^\perp$, puis la matrice, dans la base canonique, de la projection orthogonale sur $F$, et celle de la symétrie orthogonale par rapport à $F$. Calculez la distance du vecteur $(1, 2, 3)$ à $F$.

**10.** Démontrez la propriété 3. *On pourra utiliser le résultat rappelé au début de la remarque 1.*

**11.** Soit $p$ l'endomorphisme de $\mathbb{R}^2$ canoniquement associé à $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$. Vérifiez que $p$ illustre la dernière phrase de la remarque 1. Démontrez qu'une projection orthogonale vérifie toujours $\|p(x)\| \leqslant \|x\|$ ; est-ce le cas de $p$ ?

**12.** Soit $S \in \mathcal{M}_n(\mathbb{R})$ une matrice symétrique telle que $S^2 = S$. Quelle est la nature géométrique de l'endomorphisme de $\mathbb{R}^n$ canoniquement associé à $S$ ? Démontrez que le rang de $S$ est égal à sa trace.

**13.** Démontrez la propriété 4. *On pourra commencer par montrer que $\ker(A^\top A) = \ker A$.*

**14.** Déterminez les réels $a$ et $b$ qui rendent minimale la somme $b^2 + (a + b - 1)^2 + (2a + b - 5)^2$. Interprétez graphiquement le résultat.`,
        corrige: r`**1.** Notons $\varphi(P, Q) = \int_0^1 P(t)Q(t)\,dt$. L'intégrale existe, car $PQ$ est continue sur le segment $[0 ; 1]$.

• *Symétrie :* $PQ = QP$.

• *Bilinéarité :* l'intégrale est linéaire, donc $\varphi(\lambda P_1 + P_2, Q) = \lambda\varphi(P_1, Q) + \varphi(P_2, Q)$ ; la linéarité à droite suit par symétrie.

• *Positivité :* $\varphi(P, P) = \int_0^1 P(t)^2\,dt \geqslant 0$, car on intègre une fonction positive avec des bornes dans l'ordre croissant.

• *Caractère défini :* si $\varphi(P, P) = 0$, alors $t \mapsto P(t)^2$ est **continue**, positive et d'intégrale nulle sur $[0 ; 1]$ ; elle est donc nulle sur $[0 ; 1]$. Le polynôme $P$ a une infinité de racines, donc $P = 0$.

**2.** Si $y = 0$, les deux membres sont nuls et $x$, $y$ sont colinéaires : tout est vrai. Supposons $y \neq 0$. Pour tout réel $t$,

$$\|x + ty\|^2 = \|y\|^2t^2 + 2\langle x, y \rangle t + \|x\|^2 \geqslant 0.$$

C'est un trinôme du second degré en $t$, car $\|y\|^2 \neq 0$. Il est toujours positif, donc son discriminant est négatif ou nul :

$$4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \leqslant 0.$$

D'où $\langle x, y \rangle^2 \leqslant \|x\|^2\|y\|^2$, et l'inégalité annoncée en prenant les racines carrées.

*Cas d'égalité.* S'il y a égalité, le discriminant est nul et le trinôme a une racine réelle $t_0$ : $\|x + t_0y\| = 0$, donc $x = -t_0y$, et $x$, $y$ sont colinéaires. Réciproquement, si $x = \lambda y$ (ce qui est la colinéarité quand $y \neq 0$), alors $|\langle x, y \rangle| = |\lambda|\,\|y\|^2 = \|x\|\,\|y\|$.

**3.** Dans $\mathbb{R}^n$ muni du produit scalaire canonique, on applique le théorème 1 à $x = (x_1, \ldots, x_n)$ et $y = (1, \ldots, 1)$. Alors $\langle x, y \rangle = \sum x_i$ et $\|y\|^2 = n$. En élevant l'inégalité au carré, on obtient le résultat. Il y a égalité si, et seulement si, $x$ est colinéaire à $(1, \ldots, 1)$, c'est-à-dire si **tous les $x_i$ sont égaux**.

**4.** Le vecteur nul est orthogonal à tous les vecteurs : $0 \in F^\perp$. Soient $x, x' \in F^\perp$ et $\lambda \in \mathbb{R}$. Pour tout $y \in F$, $\langle \lambda x + x', y \rangle = \lambda\langle x, y \rangle + \langle x', y \rangle = 0$, donc $\lambda x + x' \in F^\perp$. Ainsi $F^\perp$ est un sous-espace vectoriel.

Soit $x \in F \cap F^\perp$. Alors $x$ est orthogonal à tout vecteur de $F$, en particulier à lui-même : $\|x\|^2 = \langle x, x \rangle = 0$, donc $x = 0$. Réciproquement, $0$ est dans les deux sous-espaces.

**5.** Soit $(v_1, \ldots, v_k)$ une famille orthogonale de vecteurs non nuls, et des réels tels que $\sum_{i=1}^{k} \lambda_iv_i = 0$. Soit $j \in \{1, \ldots, k\}$. On fait le produit scalaire avec $v_j$ ; seul le terme d'indice $j$ peut être non nul :

$$0 = \sum_{i=1}^{k} \lambda_i\langle v_i, v_j \rangle = \lambda_j\|v_j\|^2.$$

Comme $v_j \neq 0$, $\|v_j\|^2 \neq 0$ et $\lambda_j = 0$. La famille est libre.

Le mot est nécessaire : une famille qui contient le vecteur nul est toujours liée, même si elle est orthogonale.

**6. a)** *Existence.* Soit $y = \sum_{i=1}^{p} \langle x, e_i \rangle e_i$, qui appartient à $F$. Pour tout $j$, comme la base est orthonormée,

$$\begin{aligned} \langle x - y, e_j \rangle &= \langle x, e_j \rangle - \sum_{i=1}^{p} \langle x, e_i \rangle\langle e_i, e_j \rangle \\ &= \langle x, e_j \rangle - \langle x, e_j \rangle \\ &= 0. \end{aligned}$$

Le vecteur $x - y$ est orthogonal à tous les vecteurs d'une base de $F$, donc, par linéarité, à tous les vecteurs de $F$ : $x - y \in F^\perp$.

*Unicité.* Si $y$ et $y'$ conviennent, alors $y - y' \in F$ et $y - y' = (x - y') - (x - y) \in F^\perp$. D'après la propriété 1, $y - y' = 0$.

*Somme directe.* Tout $x \in E$ s'écrit $x = p_F(x) + (x - p_F(x))$ : $E = F + F^\perp$. La somme est directe d'après la propriété 1.

**6. b)** Si $x \in F$, alors $x$ est orthogonal à tout vecteur de $F^\perp$, par définition de $F^\perp$. Donc $F \subset (F^\perp)^\perp$. De plus, a) appliqué à $F$ puis à $F^\perp$ donne $\dim F = \dim E - \dim F^\perp = \dim (F^\perp)^\perp$. Une inclusion entre sous-espaces de même dimension finie est une égalité.

**7.** Soit $y \in F$. On écrit $x - y = \big(x - p_F(x)\big) + \big(p_F(x) - y\big)$. Le premier vecteur est dans $F^\perp$ et le second dans $F$ : ils sont orthogonaux. D'après le théorème de Pythagore,

$$\begin{aligned} \|x - y\|^2 &= \|x - p_F(x)\|^2 + \|p_F(x) - y\|^2 \\ &\geqslant \|x - p_F(x)\|^2. \end{aligned}$$

Il y a égalité si, et seulement si, $\|p_F(x) - y\| = 0$, c'est-à-dire $y = p_F(x)$. On conclut en prenant les racines carrées.

**8.** On se place dans $\mathbb{R}_2[X]$ muni du produit scalaire $\int_0^1 PQ$, avec $F = \mathbb{R}_1[X]$. L'intégrale vaut $\|X^2 - (aX + b)\|^2$ : d'après le théorème 3, elle est minimale pour un seul polynôme, $aX + b = p_F(X^2)$. D'après le théorème 2, ce polynôme est caractérisé par $X^2 - aX - b \in F^\perp$, c'est-à-dire par l'orthogonalité à $1$ et à $X$ :

$$\begin{cases} \displaystyle\int_0^1 (t^2 - at - b)\,dt = \frac{1}{3} - \frac{a}{2} - b = 0 \\[2mm] \displaystyle\int_0^1 (t^2 - at - b)\,t\,dt = \frac{1}{4} - \frac{a}{3} - \frac{b}{2} = 0. \end{cases}$$

La première équation donne $b = \frac{1}{3} - \frac{a}{2}$. En reportant, $\frac{1}{4} - \frac{a}{3} - \frac{1}{6} + \frac{a}{4} = 0$, donc $a = 1$, puis $b = -\frac{1}{6}$.

Soit $R = X^2 - X + \frac{1}{6}$. Comme $R$ est orthogonal à $F$, $\|R\|^2 = \langle R, X^2 \rangle$, ce qui évite de développer un carré :

$$\begin{aligned} \|R\|^2 &= \int_0^1 \left(t^4 - t^3 + \frac{t^2}{6}\right)dt \\ &= \frac{1}{5} - \frac{1}{4} + \frac{1}{18} \\ &= \frac{1}{180}. \end{aligned}$$

**9.** L'équation $x + y + z = 0$ exprime que $(x, y, z)$ est orthogonal à $n = (1, 1, 1)$. Donc $F = \mathrm{Vect}\,(n)^\perp$ et, d'après 6. b), $F^\perp = \mathrm{Vect}\,(n)$ : $(n)$ est une base de $F^\perp$.

La projection orthogonale sur $F^\perp$ est $v \mapsto \frac{\langle v, n \rangle}{\|n\|^2}n$, avec $\|n\|^2 = 3$. Donc $p_F(v) = v - \frac{\langle v, n \rangle}{3}n$. La symétrie orthogonale par rapport à $F$ est $s = 2p_F - \mathrm{id}$. Leurs matrices sont

$$\begin{gathered} \frac{1}{3}\begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix} \\[1mm] \text{et}\ \frac{1}{3}\begin{pmatrix} 1 & -2 & -2 \\ -2 & 1 & -2 \\ -2 & -2 & 1 \end{pmatrix}. \end{gathered}$$

Pour $v = (1, 2, 3)$, $\langle v, n \rangle = 6$, donc $v - p_F(v) = 2n$. La distance de $v$ à $F$ est $\|2n\| = 2\sqrt{3}$, d'après le théorème 3.

**10.** *Sens direct.* Supposons que $p$ est la projection orthogonale sur $F = \mathrm{Im}\,p$. Soient $x, y \in E$. Comme $p(x) \in F$ et $y - p(y) \in F^\perp$,

$$\begin{aligned} \langle p(x), y \rangle &= \langle p(x), p(y) \rangle + \langle p(x), y - p(y) \rangle \\ &= \langle p(x), p(y) \rangle. \end{aligned}$$

De même $\langle x, p(y) \rangle = \langle p(x), p(y) \rangle$. Les deux quantités sont égales.

*Réciproque.* Supposons $\langle p(x), y \rangle = \langle x, p(y) \rangle$ pour tous $x$, $y$. D'après le rappel de la remarque 1, $p$ est la projection sur $\mathrm{Im}\,p$ parallèlement à $\ker p$. Il suffit de montrer que $\ker p = (\mathrm{Im}\,p)^\perp$. Soit $x \in \ker p$ et $p(z)$ un vecteur de $\mathrm{Im}\,p$ :

$$\langle x, p(z) \rangle = \langle p(x), z \rangle = \langle 0, z \rangle = 0.$$

Donc $\ker p \subset (\mathrm{Im}\,p)^\perp$. Ces deux sous-espaces ont la même dimension, $\dim E - \dim \mathrm{Im}\,p$ (théorème du rang et théorème 2) : ils sont égaux.

**11.** Notons $M$ la matrice. On vérifie que $M^2 = M$ : $p$ est une projection. On a $\mathrm{Im}\,p = \mathrm{Vect}\,(1, 0)$ et $\ker p = \mathrm{Vect}\,(1, -1)$. Comme $\langle (1, 0), (1, -1) \rangle = 1 \neq 0$, $\ker p$ n'est pas l'orthogonal de $\mathrm{Im}\,p$ : la projection $p$ n'est pas orthogonale. (On pouvait aussi remarquer que $M$ n'est pas symétrique.)

Si $p_F$ est une projection orthogonale, $x = p_F(x) + (x - p_F(x))$ est une somme de deux vecteurs orthogonaux. D'après le théorème de Pythagore, $\|x\|^2 = \|p_F(x)\|^2 + \|x - p_F(x)\|^2 \geqslant \|p_F(x)\|^2$.

Ce n'est pas le cas de $p$ : pour $x = (1, 1)$, $p(x) = (2, 0)$, donc $\|p(x)\| = 2 > \sqrt{2} = \|x\|$.

**12.** Soit $p$ l'endomorphisme associé à $S$. Comme $S^2 = S$, $p \circ p = p$. Comme $S$ est symétrique, pour tous $X, Y \in \mathbb{R}^n$,

$$\begin{aligned} \langle p(X), Y \rangle &= (SX)^\top Y \\ &= X^\top S^\top Y \\ &= X^\top SY \\ &= \langle X, p(Y) \rangle. \end{aligned}$$

D'après la propriété 3, $p$ est la **projection orthogonale** sur $\mathrm{Im}\,p$.

Soit $r$ le rang de $S$. Dans une base adaptée à $\mathbb{R}^n = \mathrm{Im}\,p \oplus \ker p$, la matrice de $p$ est diagonale, avec $r$ coefficients égaux à $1$ et $n - r$ coefficients nuls. La trace ne dépend pas de la base, donc $\mathrm{tr}\,S = r$.

*Contrôle :* à la question 9, la première matrice a pour trace $\frac{6}{3} = 2 = \dim F$.

**13.** *Noyau.* Si $AX = 0$, alors $A^\top AX = 0$. Réciproquement, si $A^\top AX = 0$, alors $X^\top A^\top AX = 0$, c'est-à-dire $\|AX\|^2 = 0$, donc $AX = 0$. Ainsi $\ker(A^\top A) = \ker A$.

*Inversibilité.* $A$ a $p$ colonnes et est de rang $p$ ; d'après le théorème du rang, $\ker A = \{0\}$. La matrice $A^\top A$, carrée d'ordre $p$, a donc un noyau réduit à $\{0\}$ : elle est inversible.

*Minimum.* Soit $F = \{AX \mid X \in \mathbb{R}^p\}$, sous-espace vectoriel de $\mathbb{R}^n$. D'après le théorème 3, $\|AX - B\|$ est minimale si, et seulement si, $AX = p_F(B)$. D'après le théorème 2, cela équivaut à $B - AX \in F^\perp$, c'est-à-dire, pour tout $Y \in \mathbb{R}^p$, $(AY)^\top(B - AX) = 0$, ou encore $Y^\top\big(A^\top(B - AX)\big) = 0$. Le vecteur $A^\top(B - AX)$ est orthogonal à tout vecteur de $\mathbb{R}^p$ si, et seulement si, il est nul. La condition s'écrit donc $A^\top AX = A^\top B$. Ce système a une solution unique, puisque $A^\top A$ est inversible.

**14.** La somme est $\|AX - B\|^2$ avec

$$\begin{gathered} A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}, \\[1mm] X = \begin{pmatrix} b \\ a \end{pmatrix}, \\[1mm] B = \begin{pmatrix} 0 \\ 1 \\ 5 \end{pmatrix}. \end{gathered}$$

Les deux colonnes de $A$ ne sont pas colinéaires : $A$ est de rang $2$. D'après la propriété 4, le minimum est atteint en un seul point, solution de $A^\top AX = A^\top B$ :

$$\begin{cases} 3b + 3a = 6 \\ 3b + 5a = 11 \end{cases} \iff \begin{cases} a = \frac{5}{2} \\ b = -\frac{1}{2}. \end{cases}$$

La valeur du minimum est $\left(-\frac{1}{2}\right)^2 + 1^2 + \left(-\frac{1}{2}\right)^2 = \frac{3}{2}$.

*Interprétation.* On cherche la droite d'équation $y = ax + b$ qui passe au plus près des trois points $(0, 0)$, $(1, 1)$ et $(2, 5)$, au sens de la somme des carrés des écarts verticaux. C'est la droite des moindres carrés, d'équation $y = \frac{5}{2}x - \frac{1}{2}$.`,
        bareme: [
          'Question 1 : 0,5 point, avec l’argument de continuité',
          'Question 2 : 1 point, dont 0,5 pour le cas d’égalité',
          'Question 3 : 0,5 point',
          'Question 4 : 0,5 point',
          'Question 5 : 0,5 point',
          'Question 6 : 1 point, dont 0,5 pour l’existence',
          'Question 7 : 0,5 point',
          'Question 8 : 1 point, dont 0,5 pour la traduction en projection orthogonale',
          'Question 9 : 1 point, dont 0,5 pour les deux matrices',
          'Question 10 : 0,5 point',
          'Question 11 : 0,5 point',
          'Question 12 : 0,5 point',
          'Question 13 : 0,5 point',
          'Question 14 : 0,5 point, interprétation comprise'
        ],
        conseils: r`Un même schéma sert partout : $x - p_F(x)$ est orthogonal à $F$. C'est ainsi que l'on calcule la projection (questions 8, 9 et 14) sans chercher de base orthonormée. À la question 8, ne développez pas le carré : l'orthogonalité du reste suffit.`
      },
      {
        titre: 'Partie 3 : questions sur un extrait de manuel', points: 5, duree: '1 h', chapitres: ['capes-14', 'L2-CAL', 'capes-05'],
        enonce: r`Le document 2 a la forme d'une page de manuel de lycée. Il a été écrit pour ce sujet, et ses données sont fictives. Toutes les réponses doivent être justifiées.

### Document 2 : ajuster un nuage de points par une droite

On mesure chaque semaine la hauteur d'un plant de tomate.

| Semaine $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Hauteur $y_i$ (en cm) | $3$ | $5$ | $6$ | $10$ | $11$ |

<svg class="geo-svg-figure" viewBox="0 0 350 268" width="350" height="268" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage des cinq points (0 ; 3), (1 ; 5), (2 ; 6), (3 ; 10) et (4 ; 11), avec la semaine en abscisse et la hauteur en centimètres en ordonnée. Une droite croissante passe près des points et par le point moyen G (2 ; 7)." xmlns="http://www.w3.org/2000/svg"><line x1="55" y1="225" x2="340" y2="225" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="55" y1="225" x2="55" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="55" y1="225" x2="55" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="55" y="246" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">0</text><line x1="117" y1="225" x2="117" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="117" y="246" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">1</text><line x1="179" y1="225" x2="179" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="179" y="246" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">2</text><line x1="241" y1="225" x2="241" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="241" y="246" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">3</text><line x1="303" y1="225" x2="303" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="303" y="246" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">4</text><line x1="50" y1="192" x2="55" y2="192" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="45" y="197" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">2</text><line x1="50" y1="159" x2="55" y2="159" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="45" y="164" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">4</text><line x1="50" y1="126" x2="55" y2="126" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="45" y="131" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">6</text><line x1="50" y1="93" x2="55" y2="93" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="45" y="98" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">8</text><line x1="50" y1="60" x2="55" y2="60" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="45" y="65" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">10</text><line x1="50" y1="27" x2="55" y2="27" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="45" y="32" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">12</text><line x1="55" y1="178.8" x2="327.8" y2="26.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="55" cy="175.5" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="117" cy="142.5" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="179" cy="126" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="241" cy="60" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="303" cy="43.5" r="3.4" fill="var(--fig-rouge, #dc2626)"/><circle cx="179" cy="109.5" r="3.4" fill="var(--text-main, #0f172a)"/><text x="170" y="103.5" font-size="14" text-anchor="end" fill="var(--text-main, #0f172a)">G</text><text x="336" y="262" font-size="14" text-anchor="end" fill="var(--text-muted, #64748b)">semaine</text><text x="63" y="22" font-size="14" text-anchor="start" fill="var(--text-muted, #64748b)">hauteur (cm)</text></svg>

**Vocabulaire.** Soit une série statistique à deux variables $(x_i, y_i)$, avec $1 \leqslant i \leqslant n$. On note $\bar{x}$ et $\bar{y}$ les moyennes ; le **point moyen** est $G(\bar{x}, \bar{y})$. On pose

$$\begin{gathered} V(x) = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2, \\[1mm] \mathrm{Cov}(x, y) = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y}). \end{gathered}$$

:::propriete A (droite des moindres carrés)
La droite d'équation $y = ax + b$ qui rend minimale la somme $\displaystyle\sum_{i=1}^{n}(y_i - ax_i - b)^2$ est obtenue pour

$$a = \frac{\mathrm{Cov}(x, y)}{V(x)} \qquad \text{et} \qquad b = \bar{y} - a\bar{x}.$$
:::

:::definition B (coefficient de corrélation linéaire)
C'est le nombre $r = \dfrac{\mathrm{Cov}(x, y)}{\sqrt{V(x)}\sqrt{V(y)}}$. Il est compris entre $-1$ et $1$. Plus $|r|$ est proche de $1$, plus les points sont proches de la droite.
:::

**Exercice d'application.** Déterminer la droite des moindres carrés, puis estimer la hauteur du plant à la semaine $6$.

**Le mot de la fin.** Si $r = 0$, il n'y a pas de lien *affine* entre les deux grandeurs.

### Questions

**1.** Quelles hypothèses manquent à la propriété A et à la définition B ? Déterminez ensuite la droite des moindres carrés pour les données du document, et vérifiez que $r^2 = \dfrac{441}{460}$.

**2.** Le document admet la propriété A. On pose $S(a, b) = \displaystyle\sum_{i=1}^{n}(y_i - ax_i - b)^2$ pour $(a, b) \in \mathbb{R}^2$.

**2. a)** Démontrez que $S$ a un unique point critique et retrouvez les formules du document.

**2. b)** Calculez la hessienne de $S$. Que peut-on en déduire au point critique ?

**2. c)** Démontrez que $S(a, b) = n\big(V(y) - 2a\,\mathrm{Cov}(x, y) + a^2V(x)\big) + n(\bar{y} - a\bar{x} - b)^2$, puis que le minimum est global.

**3.** Déduisez-en que la valeur minimale de $S$ est $nV(y)(1 - r^2)$, puis justifiez les deux affirmations de la définition B : $|r| \leqslant 1$, et le lien entre $|r|$ et la proximité des points à la droite. Que dire du cas $|r| = 1$ ? Calculez ce minimum pour les données du document.

**4.** Un lecteur retient du « mot de la fin » que, si $r = 0$, les deux grandeurs n'ont aucun lien. Montrez, avec une série de quatre points, que c'est faux.

**5.** On exprime maintenant le temps en jours et la hauteur en millimètres. Que deviennent $r$ et l'équation de la droite ? Énoncez et démontrez un résultat général sur l'effet, sur $r$, d'un changement $x' = \alpha x + \beta$, $y' = \gamma y + \delta$, avec $\alpha > 0$ et $\gamma > 0$.

**6.** On ajuste cette fois $x$ en fonction de $y$ : on cherche la droite d'équation $x = a'y + b'$ qui minimise $\displaystyle\sum_{i=1}^{n}(x_i - a'y_i - b')^2$. Donnez $a'$, démontrez que $aa' = r^2$, et déterminez à quelle condition les deux droites sont confondues. Est-ce le cas ici ?

**7. a)** Répondez à l'exercice d'application. Que vaudrait l'estimation à la semaine $40$ ? Commentez.

**7. b)** On considère la série formée des points $(0, 0)$, $(1, 1)$, $(2, 4)$, $(3, 9)$, $(4, 16)$. Démontrez que $r^2 > 0{,}9$. Un coefficient de corrélation proche de $1$ prouve-t-il que le bon modèle est affine ?`,
        corrige: r`**1.** *Hypothèses manquantes.* La propriété A divise par $V(x)$ : il faut $V(x) \neq 0$, c'est-à-dire que les $x_i$ ne soient pas tous égaux (sinon les points sont sur une droite verticale). La définition B demande de plus $V(y) \neq 0$ : les $y_i$ ne sont pas tous égaux.

*Calculs.* $\bar{x} = \frac{10}{5} = 2$ et $\bar{y} = \frac{35}{5} = 7$.

| $x_i - \bar{x}$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $y_i - \bar{y}$ | $-4$ | $-2$ | $-1$ | $3$ | $4$ |
| produit | $8$ | $2$ | $0$ | $3$ | $8$ |

Donc $V(x) = \frac{4+1+0+1+4}{5} = 2$, $V(y) = \frac{16+4+1+9+16}{5} = \frac{46}{5}$ et $\mathrm{Cov}(x, y) = \frac{21}{5}$. On en déduit

$$\begin{gathered} a = \frac{21}{10} = 2{,}1 \\[1mm] \text{et}\ b = 7 - 2{,}1 \times 2 = 2{,}8. \end{gathered}$$

La droite a pour équation $y = 2{,}1x + 2{,}8$. De plus

$$r^2 = \frac{\left(\frac{21}{5}\right)^2}{2 \times \frac{46}{5}} = \frac{441}{25} \times \frac{5}{92} = \frac{441}{460}.$$

**2. a)** $S$ est polynomiale en $(a, b)$, donc de classe $\mathcal{C}^2$. Ses dérivées partielles sont

$$\begin{gathered} \frac{\partial S}{\partial a}(a, b) = -2\sum_{i=1}^{n} x_i(y_i - ax_i - b), \\[1mm] \frac{\partial S}{\partial b}(a, b) = -2\sum_{i=1}^{n}(y_i - ax_i - b). \end{gathered}$$

La seconde s'annule si, et seulement si, $n\bar{y} - an\bar{x} - nb = 0$, soit $b = \bar{y} - a\bar{x}$ : la droite cherchée passe par $G$. Alors $y_i - ax_i - b = (y_i - \bar{y}) - a(x_i - \bar{x})$, et la somme de ces nombres est nulle. On peut donc remplacer $x_i$ par $x_i - \bar{x}$ dans la première condition :

$$\sum_{i=1}^{n}(x_i - \bar{x})\big((y_i - \bar{y}) - a(x_i - \bar{x})\big) = 0,$$

c'est-à-dire $n\,\mathrm{Cov}(x, y) - an\,V(x) = 0$.

Comme $V(x) \neq 0$, il y a une seule solution, $a = \dfrac{\mathrm{Cov}(x, y)}{V(x)}$. On retrouve les formules du document.

**2. b)** La hessienne est la même en tout point :

$$\mathcal{H} = 2\begin{pmatrix} \sum x_i^2 & \sum x_i \\ \sum x_i & n \end{pmatrix}, $$

$$\begin{aligned} \det \mathcal{H} &= 4\left(n\sum x_i^2 - \left(\sum x_i\right)^2\right) \\ &= 4n^2V(x) > 0. \end{aligned}$$

Cette matrice est symétrique, donc ses deux valeurs propres sont réelles. Leur produit, $\det \mathcal{H}$, et leur somme, la trace, sont strictement positifs : elles sont donc strictement positives. Au point critique, $S$ a un **minimum local** strict. Pour conclure à un minimum global, il faut un argument de plus.

**2. c)** On écrit $y_i - ax_i - b = \big((y_i - \bar{y}) - a(x_i - \bar{x})\big) + c$, avec $c = \bar{y} - a\bar{x} - b$, qui ne dépend pas de $i$. On élève au carré et on somme. Le double produit est nul, car $\sum(y_i - \bar{y}) = \sum(x_i - \bar{x}) = 0$. Donc

$$S(a, b) = \sum_{i=1}^{n}\big((y_i - \bar{y}) - a(x_i - \bar{x})\big)^2 + nc^2.$$

En développant le carré, on obtient $n\big(V(y) - 2a\,\mathrm{Cov}(x, y) + a^2V(x)\big) + n(\bar{y} - a\bar{x} - b)^2$.

On met le trinôme en $a$ sous forme canonique :

$$\begin{aligned} S(a, b) ={}& nV(x)\left(a - \frac{\mathrm{Cov}(x, y)}{V(x)}\right)^2 \\ &+ n(\bar{y} - a\bar{x} - b)^2 \\ &+ n\left(V(y) - \frac{\mathrm{Cov}(x, y)^2}{V(x)}\right). \end{aligned}$$

Les deux premiers termes sont positifs, et le troisième ne dépend ni de $a$ ni de $b$. Le minimum est donc **global**. Il est atteint exactement quand les deux carrés sont nuls, c'est-à-dire au point critique trouvé en a).

**3.** D'après 2. c), la valeur minimale est

$$\begin{aligned} m &= n\left(V(y) - \frac{\mathrm{Cov}(x, y)^2}{V(x)}\right) \\ &= nV(y)\left(1 - \frac{\mathrm{Cov}(x, y)^2}{V(x)V(y)}\right) \\ &= nV(y)(1 - r^2). \end{aligned}$$

C'est une somme de carrés, donc $m \geqslant 0$. Comme $nV(y) > 0$, on a $1 - r^2 \geqslant 0$, soit $|r| \leqslant 1$. (C'est aussi l'inégalité de Cauchy-Schwarz appliquée aux vecteurs de coordonnées $x_i - \bar{x}$ et $y_i - \bar{y}$.)

Plus $|r|$ est proche de $1$, plus $m$, somme des carrés des écarts verticaux à la droite, est petite **par rapport à $nV(y)$**, la dispersion totale des ordonnées.

Si $|r| = 1$, alors $m = 0$ : tous les écarts sont nuls, donc tous les points sont sur la droite. Réciproquement, si les points sont alignés sur une droite non verticale et non horizontale, $m = 0$ et $|r| = 1$.

Pour les données du document, $m = 46 \times \left(1 - \frac{441}{460}\right) = 46 \times \frac{19}{460} = 1{,}9$.

**4.** Prenons les points $(1, 0)$, $(0, 1)$, $(-1, 0)$ et $(0, -1)$. Alors $\bar{x} = \bar{y} = 0$, $V(x) = V(y) = \frac{1}{2} \neq 0$ et $\mathrm{Cov}(x, y) = 0$ car chaque produit $x_iy_i$ est nul. Donc $r = 0$. Pourtant les deux grandeurs sont liées : $x_i^2 + y_i^2 = 1$ pour tout $i$, les points sont sur un cercle.

Le coefficient $r$ ne mesure que la liaison **affine**, comme le dit le document. Le lecteur a perdu cet adjectif.

**5.** *Résultat général.* Si $x_i' = \alpha x_i + \beta$ et $y_i' = \gamma y_i + \delta$ avec $\alpha > 0$ et $\gamma > 0$, alors **$r$ ne change pas**.

*Démonstration.* La moyenne est linéaire : $\overline{x'} = \alpha\bar{x} + \beta$, donc $x_i' - \overline{x'} = \alpha(x_i - \bar{x})$, et de même $y_i' - \overline{y'} = \gamma(y_i - \bar{y})$. On en déduit $V(x') = \alpha^2V(x)$, $V(y') = \gamma^2V(y)$ et $\mathrm{Cov}(x', y') = \alpha\gamma\,\mathrm{Cov}(x, y)$. Comme $\sqrt{\alpha^2} = \alpha$ et $\sqrt{\gamma^2} = \gamma$,

$$r' = \frac{\alpha\gamma\,\mathrm{Cov}(x, y)}{\alpha\sqrt{V(x)}\,\gamma\sqrt{V(y)}} = r.$$

(Si $\alpha$ et $\gamma$ étaient de signes contraires, $r$ serait changé en $-r$.)

*Application.* Ici $\alpha = 7$, $\gamma = 10$ et $\beta = \delta = 0$. Le coefficient $r$ est inchangé. La nouvelle pente est $\frac{\alpha\gamma\,\mathrm{Cov}(x, y)}{\alpha^2V(x)} = \frac{\gamma}{\alpha}a = \frac{10}{7} \times 2{,}1 = 3$, et l'ordonnée à l'origine est $10 \times 2{,}8 = 28$. La droite devient $y' = 3x' + 28$ : le plant grandit d'environ $3$ mm par jour.

**6.** On échange les rôles de $x$ et de $y$ dans la propriété A : $a' = \dfrac{\mathrm{Cov}(x, y)}{V(y)}$. Donc

$$aa' = \frac{\mathrm{Cov}(x, y)^2}{V(x)V(y)} = r^2.$$

Les deux droites passent par $G$. Elles sont donc confondues si, et seulement si, elles ont la même direction. La première est dirigée par $(1, a)$ et la seconde par $(a', 1)$ ; ces vecteurs sont colinéaires si, et seulement si, $1 - aa' = 0$, c'est-à-dire $r^2 = 1$ : les points sont alignés.

Ici $a' = \frac{21}{46}$ et $r^2 = \frac{441}{460} \neq 1$ : les droites sont distinctes. La seconde a pour pente $\frac{1}{a'} = \frac{46}{21} \approx 2{,}19$, au lieu de $2{,}1$. Exprimer $x$ en fonction de $y$ dans l'équation de la première droite ne donne donc pas la seconde.

**7. a)** À la semaine $6$ : $2{,}1 \times 6 + 2{,}8 = 15{,}4$. On estime la hauteur à environ $15{,}4$ cm. À la semaine $40$ : $2{,}1 \times 40 + 2{,}8 = 86{,}8$ cm.

Dans les deux cas, on sort de l'intervalle des mesures, de $0$ à $4$ semaines : c'est une **extrapolation**. À la semaine $6$, elle est raisonnable si les conditions restent les mêmes, mais rien ne la garantit. À la semaine $40$, elle n'a guère de sens : la croissance d'une plante n'est pas affine pendant toute sa vie, et cinq mesures sur un mois ne permettent pas de le savoir. Une **interpolation**, par exemple à la semaine $2{,}5$, serait plus sûre.

**7. b)** $\bar{x} = 2$ et $\bar{y} = \frac{30}{5} = 6$. Les écarts en $y$ sont $-6$, $-5$, $-2$, $3$ et $10$. Donc

$$\begin{aligned} \sum(x_i - \bar{x})(y_i - \bar{y}) &= 12 + 5 + 0 + 3 + 20 \\ &= 40, \end{aligned}$$

$\sum(x_i - \bar{x})^2 = 10$ et $\sum(y_i - \bar{y})^2 = 36 + 25 + 4 + 9 + 100 = 174$. Ainsi

$$r^2 = \frac{40^2}{10 \times 174} = \frac{1600}{1740} = \frac{80}{87}.$$

Comme $0{,}9 \times 87 = 78{,}3 < 80$, on a bien $r^2 > 0{,}9$.

Pourtant les cinq points sont exactement sur la parabole d'équation $y = x^2$. Un coefficient proche de $1$ **ne prouve pas** que le modèle affine est le bon : il faut regarder le nuage et la façon dont les écarts se répartissent. Ici, les écarts à la droite $y = 4x - 2$ sont $2$, $-1$, $-2$, $-1$ et $2$ : positifs aux extrémités, négatifs au milieu, ce qui révèle la courbure.`,
        bareme: [
          'Question 1 : 0,5 point, hypothèses comprises',
          'Question 2 : 1,5 point, 0,5 par sous-question',
          'Question 3 : 1 point, dont 0,5 pour les deux affirmations justifiées',
          'Question 4 : 0,5 point, avec V(x) et V(y) non nulles',
          'Question 5 : 0,5 point',
          'Question 6 : 0,5 point',
          'Question 7 : 0,5 point pour les deux commentaires argumentés'
        ],
        conseils: r`À la question 2, la hessienne ne donne qu'un minimum local : c'est la forme canonique qui permet de conclure. À la question 6, l'erreur classique consiste à croire que $a' = \frac{1}{a}$ : c'est faux dès que les points ne sont pas alignés. Dans les commentaires, citez l'intervalle des données : c'est lui qui distingue interpolation et extrapolation.`
      }
    ]
  });
})();
