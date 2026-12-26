/**
 * Sujets complets : agrégation externe de mathématiques, concours standard (mathématiques générales ; analyse et probabilités). Contenu original.
 * Format : README et scripts/tests/test_sujets.js. Recalcul : scripts/tests/sujets_verify_agreg_externe.js.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_SUJETS = window.MATHS_SUJETS || [];

  // -------------------------------------------------------------------------
  // Mathématiques générales : codes autoduaux, MacWilliams, Gleason, Golay
  // -------------------------------------------------------------------------
  window.MATHS_SUJETS.push({
    id: 'agreg-externe-mg-1',
    level: 'agreg',
    concours: 'Agrégation externe de mathématiques, concours standard',
    epreuve: 'Composition de mathématiques générales',
    titre: 'Sujet 1 : codes autoduaux, groupe fini et polynômes invariants',
    duree: '6 h', points: 20, calculatrice: false, noteCalculatrice: 'Calculatrices, documents et appareils électroniques sont interdits à cette épreuve.',
    titreTag: 'Agrégation externe : sujet corrigé de maths générales',
    description: 'Sujet original de mathématiques générales pour l’agrégation externe : corps finis, formes bilinéaires, groupe fini, invariants. Corrigé et barème.',
    intro: r`Deux exercices de cours, puis un problème en cinq parties qui part de l'algèbre linéaire sur $\mathbb{F}_2$ et arrive au théorème de Gleason et au code de Golay. Il fait travailler ensemble corps finis, dualité, groupes finis, trace et polynômes.`,
    chapitres: ['agreg-01', 'agreg-02', 'agreg-03', 'agreg-04', 'agreg-05', 'agreg-06', 'agreg-07', 'agreg-08', 'agreg-25', 'agreg-26'],
    parties: [
      {
        titre: 'Exercice 1 : une matrice d’ordre 24', points: 2, duree: '30 min', chapitres: ['agreg-02', 'agreg-04'],
        enonce: r`Le sujet comprend deux exercices et un problème. Les questions sont numérotées de 1 à 30, sans interruption. L'exercice 1 sert dans les parties III et IV du problème, l'exercice 2 dans la partie I. Tout résultat de l'énoncé peut être admis pour traiter la suite, à condition de citer le numéro de la question.

Les réponses doivent être justifiées. La précision des hypothèses et la clarté de la rédaction entrent dans l'appréciation de la copie.

### Notations de l'exercice

On note $\zeta = e^{i\pi/4}$, de sorte que $\zeta^2 = i$ et $\zeta^4 = -1$. On note $I_2$ la matrice identité de $\mathcal{M}_2(\mathbb{C})$ et on pose

$$A = \frac{1}{\sqrt 2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}.$$

**1. a)** Calculer $A^2$. En déduire que $A$ est diagonalisable et donner ses valeurs propres avec leur multiplicité.

**1. b)** La matrice $A$ est réelle. Quelle est la nature géométrique de l'endomorphisme du plan euclidien $\mathbb{R}^2$ canoniquement associé à $A$ ? Préciser ses éléments caractéristiques.

**2.** On pose $M = AD$.

**2. a)** Montrer que les valeurs propres de $M$ sont $\zeta^{-1}e^{i\pi/3}$ et $\zeta^{-1}e^{-i\pi/3}$.

**2. b)** En déduire que $M^3 = \zeta I_2$, puis que $M$ est d'ordre $24$ dans le groupe $GL_2(\mathbb{C})$.

**3.** Soit $N \in GL_2(\mathbb{C})$ une matrice d'ordre fini. Montrer que $N$ est diagonalisable et que ses valeurs propres sont des racines de l'unité. Ce résultat reste-t-il vrai si l'on remplace $\mathbb{C}$ par un corps algébriquement clos de caractéristique $2$ ?`,
        corrige: r`**1. a)** On calcule

$$A^2 = \frac12\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}^2 = \frac12\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = I_2.$$

Le polynôme $X^2 - 1 = (X-1)(X+1)$ annule $A$. Il est scindé à racines simples, donc $A$ est diagonalisable et ses valeurs propres appartiennent à $\{-1, 1\}$. La trace de $A$ est nulle : les deux valeurs propres, comptées avec multiplicité, ont pour somme $0$. Ce sont donc $1$ et $-1$, chacune de multiplicité $1$.

**1. b)** La matrice $A$ est symétrique et vérifie $A^2 = I_2$, donc $A^{\mathsf T}A = I_2$ : elle est orthogonale. Comme $\det A = \frac12(-1-1) = -1$, l'endomorphisme associé est une réflexion orthogonale. En écrivant

$$A = \begin{pmatrix} \cos\frac{\pi}{4} & \sin\frac{\pi}{4} \\ \sin\frac{\pi}{4} & -\cos\frac{\pi}{4} \end{pmatrix},$$

on reconnaît la réflexion par rapport à la droite dirigée par $\left(\cos\frac{\pi}{8}, \sin\frac{\pi}{8}\right)$. En effet, les formules d'addition donnent pour image de ce vecteur

$$\left(\cos\left(\tfrac{\pi}{4} - \tfrac{\pi}{8}\right), \sin\left(\tfrac{\pi}{4} - \tfrac{\pi}{8}\right)\right),$$

c'est-à-dire le vecteur lui-même.

**2. a)** On a

$$M = AD = \frac{1}{\sqrt 2}\begin{pmatrix} 1 & i \\ 1 & -i \end{pmatrix}.$$

Donc $\operatorname{tr}M = \dfrac{1-i}{\sqrt 2} = e^{-i\pi/4} = \zeta^{-1}$ et $\det M = \dfrac{-i-i}{2} = -i = \zeta^{-2}$. Les deux nombres $\zeta^{-1}e^{i\pi/3}$ et $\zeta^{-1}e^{-i\pi/3}$ ont pour somme $\zeta^{-1} \times 2\cos\frac{\pi}{3} = \zeta^{-1}$ et pour produit $\zeta^{-2}$. Ils sont donc les deux racines du polynôme caractéristique $X^2 - (\operatorname{tr}M)X + \det M$ : ce sont les valeurs propres de $M$.

**2. b)** Les deux valeurs propres sont distinctes, donc $M$ est diagonalisable : $M = P\Delta P^{-1}$ avec $\Delta$ diagonale. Le cube de chaque valeur propre est

$$\zeta^{-3}e^{\pm i\pi} = -\zeta^{-3} = \zeta^{4-3} = \zeta.$$

Donc $\Delta^3 = \zeta I_2$, et $M^3 = P(\zeta I_2)P^{-1} = \zeta I_2$.

*Ordre de $M$.* Comme $\zeta$ est d'ordre $8$, on a $M^{24} = \zeta^8I_2 = I_2$ : l'ordre de $M$ divise $24$. Par ailleurs, si $M^k = I_2$, toute valeur propre $\lambda$ de $M$ vérifie $\lambda^k = 1$. Or $\zeta^{-1}e^{i\pi/3} = e^{i\pi/12} = e^{2i\pi/24}$ est une racine primitive $24$-ième de l'unité, donc $24$ divise $k$. L'ordre de $M$ est $24$.

**3.** Soit $k \geqslant 1$ tel que $N^k = I_2$. Le polynôme $X^k - 1$ annule $N$. Sur $\mathbb{C}$, il est scindé à racines simples, car il est premier avec sa dérivée $kX^{k-1}$ (la seule racine de celle-ci, $0$, n'est pas racine de $X^k - 1$). Donc $N$ est diagonalisable, et ses valeurs propres, racines de $X^k - 1$, sont des racines de l'unité.

En caractéristique $2$, l'argument tombe quand $k$ est pair, et le résultat est faux. La matrice $N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ vérifie $N^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = I_2$. Sa seule valeur propre est $1$ ; si elle était diagonalisable, elle serait égale à $I_2$, ce qui n'est pas le cas. Seule la diagonalisabilité est en défaut : les valeurs propres, racines de $X^k - 1$, restent des racines de l'unité.`,
        bareme: ['Question 1 : 0,5 point, dont la moitié pour les éléments géométriques', 'Question 2 : 1 point, dont 0,5 pour l’ordre exact', 'Question 3 : 0,5 point, contre-exemple compris'],
        conseils: r`Cet exercice doit rapporter tous ses points. Pour l'ordre de $M$, montrer que $M^{24} = I_2$ ne suffit pas : il faut aussi exclure les diviseurs stricts de $24$. À la question 1, invoquer le théorème spectral est correct, à condition de citer ses hypothèses : matrice symétrique et **réelle**. À la question 3, le mot « simples » est décisif, et c'est lui qui explique l'échec en caractéristique $2$.`
      },
      {
        titre: 'Exercice 2 : le corps à huit éléments', points: 2, duree: '30 min', chapitres: ['agreg-05', 'agreg-07'],
        enonce: r`On note $\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}$ et on considère les deux polynômes de $\mathbb{F}_2[X]$

$$\pi_1 = X^3 + X + 1, \qquad \pi_2 = X^3 + X^2 + 1.$$

**4.** Déterminer tous les polynômes irréductibles de degré $3$ de $\mathbb{F}_2[X]$.

**5.** On pose $K = \mathbb{F}_2[X]/(\pi_1)$ et on note $\alpha$ la classe de $X$ dans $K$.

**5. a)** Montrer que $K$ est un corps à $8$ éléments et que tout élément de $K \setminus \{0, 1\}$ engendre le groupe $K^\times$.

**5. b)** Montrer que les racines de $\pi_1$ dans $K$ sont $\alpha$, $\alpha^2$ et $\alpha^4$.

**5. c)** Déterminer les racines de $\pi_2$ dans $K$. *On pourra comparer $\pi_2(X)$ et $X^3\pi_1(1/X)$.*

**6. a)** Montrer que $X^7 - 1 = (X-1)\,\pi_1\,\pi_2$ dans $\mathbb{F}_2[X]$.

**6. b)** Soit $P \in \mathbb{F}_2[X]$ un polynôme de degré au plus $6$, divisible par $\pi_1$ et par $\pi_2$. Montrer que $P = 0$ ou $P = 1 + X + X^2 + X^3 + X^4 + X^5 + X^6$.`,
        corrige: r`**4.** Un polynôme de degré $3$ sur un corps est irréductible si et seulement s'il n'a pas de racine dans ce corps : une factorisation non triviale contient un facteur de degré $1$. Soit $P = X^3 + aX^2 + bX + c$ dans $\mathbb{F}_2[X]$ (le coefficient dominant, non nul, vaut $1$). On a $P(0) = c$ et $P(1) = 1 + a + b + c$. Donc $P$ est irréductible si et seulement si $c = 1$ et $a + b = 1$, ce qui laisse exactement deux polynômes :

$$\pi_1 = X^3 + X + 1, \quad \pi_2 = X^3 + X^2 + 1.$$

**5. a)** L'anneau $\mathbb{F}_2[X]$ est principal et $\pi_1$ y est irréductible, donc l'idéal $(\pi_1)$ est maximal et $K$ est un corps. Par division euclidienne, $(1, \alpha, \alpha^2)$ est une base du $\mathbb{F}_2$-espace vectoriel $K$, donc $|K| = 2^3 = 8$.

Le groupe $K^\times$ a $7$ éléments. L'ordre d'un élément divise $7$, qui est premier : tout élément différent de $1$ est d'ordre $7$ et engendre $K^\times$.

**5. b)** Par construction, $\pi_1(\alpha) = 0$. Le corps $K$ est de caractéristique $2$, donc $x \mapsto x^2$ est un morphisme de corps, qui fixe les éléments de $\mathbb{F}_2$. Comme $\pi_1$ est à coefficients dans $\mathbb{F}_2$, on a $\pi_1(x^2) = \pi_1(x)^2$ pour tout $x \in K$. Donc $\alpha^2$ puis $\alpha^4$ sont racines de $\pi_1$. Or $\alpha \notin \{0, 1\}$ est d'ordre $7$, donc $\alpha$, $\alpha^2$ et $\alpha^4$ sont distincts. Un polynôme de degré $3$ a au plus trois racines : ce sont toutes les racines de $\pi_1$.

**5. c)** On a $X^3\pi_1(1/X) = 1 + X^2 + X^3 = \pi_2(X)$. Comme $\pi_1(0) = \pi_2(0) = 1$, les racines des deux polynômes sont non nulles, et $x \in K^\times$ est racine de $\pi_2$ si et seulement si $x^{-1}$ est racine de $\pi_1$. Avec $\alpha^7 = 1$, les racines de $\pi_2$ sont donc

$$\alpha^{-1} = \alpha^6, \qquad \alpha^{-2} = \alpha^5, \qquad \alpha^{-4} = \alpha^3.$$

**6. a)** Tout $x \in K^\times$ vérifie $x^7 = 1$ d'après le théorème de Lagrange. Le polynôme unitaire $X^7 - 1$, de degré $7$, a donc pour racines les $7$ éléments de $K^\times = \{1, \alpha, \dots, \alpha^6\}$, toutes simples. D'après la question 5, en regroupant les facteurs dans $K[X]$ :

$$\begin{aligned} X^7 - 1 &= (X - 1) \times \prod_{j \in \{1, 2, 4\}}(X - \alpha^j) \\ &\quad \times \prod_{j \in \{3, 5, 6\}}(X - \alpha^j) \\ &=(X-1)\,\pi_1\,\pi_2. \end{aligned}$$

Les deux membres sont dans $\mathbb{F}_2[X]$ : l'égalité y est vraie.

**6. b)** Les polynômes $\pi_1$ et $\pi_2$ sont irréductibles, unitaires et distincts, donc premiers entre eux. D'après le théorème de Gauss, $P$ est divisible par leur produit, qui est

$$\begin{aligned} \pi_1\pi_2 &= \frac{X^7 - 1}{X - 1} \\ &= 1 + X + X^2 + X^3 \\ &\quad + X^4 + X^5 + X^6. \end{aligned}$$

Comme $\deg P \leqslant 6$, le quotient est une constante de $\mathbb{F}_2$, donc $0$ ou $1$. D'où le résultat.`,
        bareme: ['Question 4 : 0,5 point', 'Question 5 : 1 point, dont 0,5 pour la question c)', 'Question 6 : 0,5 point'],
        conseils: r`« Pas de racine, donc irréductible » n'est valable qu'en degré $2$ ou $3$ : il faut le dire, sous peine de perdre le point. À la question 5, bien distinguer l'anneau $\mathbb{F}_2[X]$, où $\pi_1$ est irréductible, et l'anneau $K[X]$, où il est scindé. À la question 6. b), le mot attendu est « premiers entre eux ».`
      },
      {
        titre: 'Problème, partie I : codes binaires et orthogonalité', points: 3.5, duree: '50 min', chapitres: ['agreg-01', 'agreg-08', 'agreg-25'],
        enonce: r`### Présentation du problème

Un code binaire est un sous-espace vectoriel de $\mathbb{F}_2^n$. À chaque code, on associe un polynôme qui compte ses éléments selon leur poids. Pour une classe de codes très symétriques, ce polynôme est invariant sous l'action d'un groupe fini de matrices. On détermine tous les polynômes invariants par ce groupe (**théorème de Gleason**, parties III et IV), puis on applique ce théorème à un code remarquable de longueur $24$, que l'on construit (partie V).

La partie II n'utilise, de la partie I, que la question 7, sauf la question 16. b), qui porte sur le code des questions 11 et 12. La partie III utilise les parties I et II ainsi que l'exercice 1. La partie IV utilise la question 3, le code $H$ et son polynôme $W_H$ (questions 11 et 16), et la partie III. La partie V utilise la partie I, la question 18 et le théorème de Gleason.

### Notations du problème

Soit $n \in \mathbb{N}^*$. Les éléments de $\mathbb{F}_2^n$ sont appelés **mots**. Pour $x = (x_1, \dots, x_n)$ et $y = (y_1, \dots, y_n)$ dans $\mathbb{F}_2^n$, on note :

- $w(x)$ le **poids** de $x$, c'est-à-dire le nombre entier d'indices $j$ tels que $x_j = 1$ ;
- $x \cdot y = \sum_{j=1}^n x_jy_j \in \mathbb{F}_2$, et $x * y = (x_1y_1, \dots, x_ny_n) \in \mathbb{F}_2^n$ ;
- $\mathbf{1}_n = (1, 1, \dots, 1)$.

L'application $(x, y) \mapsto x \cdot y$ est une forme bilinéaire symétrique sur $\mathbb{F}_2^n$. Un **code** de longueur $n$ est un sous-espace vectoriel $C$ de $\mathbb{F}_2^n$. Son **orthogonal** est le code

$$C^\perp = \{x \in \mathbb{F}_2^n : \forall c \in C,\ x \cdot c = 0\}.$$

Le code $C$ est dit **autodual** si $C = C^\perp$. Il est dit **doublement pair** si le poids de tous ses mots est divisible par $4$.

### Partie I

**7.** Soit $x$ et $y$ dans $\mathbb{F}_2^n$. Montrer que $w(x+y) = w(x) + w(y) - 2w(x*y)$, que $x \cdot y$ est la classe de $w(x * y)$ modulo $2$, et que $x \cdot x = x \cdot \mathbf{1}_n$.

**8.** Soit $C$ un code de longueur $n$.

**8. a)** Montrer que $\dim C + \dim C^\perp = n$ et que $(C^\perp)^\perp = C$.

**8. b)** Donner un code $C$ de longueur $2$ tel que $C \cap C^\perp \neq \{0\}$. Pourquoi une telle situation est-elle impossible dans $\mathbb{R}^n$ muni de son produit scalaire usuel ?

**9.** Soit $C$ un code autodual de longueur $n$. Montrer que $n$ est pair, que $\dim C = \frac n2$, que tous les mots de $C$ sont de poids pair et que $\mathbf{1}_n \in C$.

**10. a)** Montrer que, si $C$ est un code doublement pair, alors $C \subset C^\perp$.

**10. b)** Soit $C$ un code engendré par des mots $c_1, \dots, c_r$ dont les poids sont divisibles par $4$ et qui vérifient $c_j \cdot c_k = 0$ pour $j \neq k$. Montrer que $C$ est doublement pair.

**10. c)** Montrer qu'un code doublement pair de longueur $n$ et de dimension $\frac n2$ est autodual.

**11.** On indexe les coordonnées de $\mathbb{F}_2^8$ par $0, 1, \dots, 7$. Pour $x = (x_0, \dots, x_7) \in \mathbb{F}_2^8$, on pose $P_x = \sum_{j=0}^6 x_jX^j \in \mathbb{F}_2[X]$. Avec les polynômes $\pi_1$ et $\pi_2$ de l'exercice 2, on définit

$$\begin{aligned} H = \big\{ & x \in \mathbb{F}_2^8 : \pi_1 \text{ divise } P_x \\ & \text{et } x_7 = x_0 + x_1 + \dots + x_6\big\}, \end{aligned}$$

et on définit $H'$ de la même façon, en remplaçant $\pi_1$ par $\pi_2$.

**11. a)** Montrer que $H$ est un code de dimension $4$, et en donner une base formée de mots de poids $4$. On admettra que le même raisonnement donne une base de $H'$ formée de quatre mots de poids $4$, deux à deux orthogonaux.

**11. b)** Montrer que $H$ est doublement pair et autodual. *Il en est donc de même de $H'$.*

**12. a)** Combien $H$ a-t-il de mots de chaque poids ?

**12. b)** Montrer que $H \cap H' = \{0, \mathbf{1}_8\}$.`,
        corrige: r`**7.** Comptons les indices $j$ tels que $x_j + y_j = 1$ : ce sont ceux pour lesquels exactement un des deux éléments $x_j$, $y_j$ vaut $1$. Le nombre $w(x) + w(y)$ compte deux fois les indices où $x_j = y_j = 1$, qui sont au nombre de $w(x*y)$. En les retirant deux fois, on obtient $w(x+y) = w(x) + w(y) - 2w(x*y)$.

L'élément $x \cdot y$ est la somme dans $\mathbb{F}_2$ des $x_jy_j$, dont exactement $w(x*y)$ valent $1$ : c'est la classe de $w(x*y)$ modulo $2$.

Enfin, tout élément $a$ de $\mathbb{F}_2$ vérifie $a^2 = a$, donc $x \cdot x = \sum x_j^2 = \sum x_j = x \cdot \mathbf{1}_n$.

**8. a)** Notons $C^*$ l'espace dual de $C$ et considérons l'application linéaire

$$\Phi : \mathbb{F}_2^n \to C^*, \qquad x \mapsto (c \mapsto x \cdot c).$$

Son noyau est $C^\perp$. Montrons qu'elle est surjective. Soit $\ell \in C^*$. On prolonge $\ell$ en une forme linéaire $L$ sur $\mathbb{F}_2^n$, par exemple par $0$ sur un supplémentaire de $C$. En posant $x_j = L(e_j)$, où $(e_j)$ est la base canonique, on a $L(y) = x \cdot y$ pour tout $y$, donc $\Phi(x) = \ell$. Le théorème du rang donne

$$\begin{aligned} n &= \dim C^\perp + \dim C^* \\ &= \dim C^\perp + \dim C. \end{aligned}$$

Tout mot de $C$ est orthogonal à tous les mots de $C^\perp$, donc $C \subset (C^\perp)^\perp$. En appliquant deux fois la formule, $\dim(C^\perp)^\perp = n - \dim C^\perp = \dim C$. L'inclusion est donc une égalité.

**8. b)** Le code $C = \{(0, 0), (1, 1)\}$ convient : $(1, 1) \cdot (1, 1) = 1 + 1 = 0$, donc $C \subset C^\perp$, et même $C = C^\perp$ par égalité des dimensions.

Dans $\mathbb{R}^n$, si $F$ est un sous-espace vectoriel et si $x \in F \cap F^\perp$, alors $x \cdot x = \sum x_j^2 = 0$, donc $x = 0$ : la forme est **définie**. Sur $\mathbb{F}_2$, il existe des vecteurs non nuls orthogonaux à eux-mêmes.

**9.** La question 8 donne $n = 2\dim C$ : $n$ est pair et $\dim C = \frac n2$. Soit $x \in C$. Comme $C = C^\perp$, on a $x \cdot x = 0$. D'après la question 7, $x \cdot x$ est la classe de $w(x * x) = w(x)$ : le poids de $x$ est pair. De plus $x \cdot \mathbf{1}_n = x \cdot x = 0$. Ceci vaut pour tout $x \in C$, donc $\mathbf{1}_n \in C^\perp = C$.

**10. a)** Soit $x$ et $y$ dans $C$. Alors $x + y \in C$, et les trois entiers $w(x)$, $w(y)$, $w(x+y)$ sont divisibles par $4$. D'après la question 7, $2w(x*y)$ est divisible par $4$, donc $w(x*y)$ est pair et $x \cdot y = 0$. Ainsi $C \subset C^\perp$.

**10. b)** Tout mot de $C$ est une somme de générateurs distincts. Montrons par récurrence sur $s \geqslant 0$ que toute somme de $s$ générateurs d'indices distincts a un poids divisible par $4$. C'est vrai pour $s = 0$, car $w(0) = 0$. Supposons la propriété vraie au rang $s$. Soit $z = z' + c_k$, où $z'$ est la somme de $s$ générateurs d'indices différents de $k$. Alors $z' \cdot c_k = 0$ par bilinéarité, donc $w(z' * c_k)$ est pair d'après la question 7, et

$$w(z) = w(z') + w(c_k) - 2w(z' * c_k)$$

est une somme de trois multiples de $4$. La propriété est vraie au rang $s + 1$.

**10. c)** D'après a), $C \subset C^\perp$. D'après la question 8, $\dim C^\perp = n - \frac n2 = \frac n2 = \dim C$. Donc $C = C^\perp$.

**11. a)** Soit $E$ l'espace des polynômes de $\mathbb{F}_2[X]$ de degré au plus $6$. L'application $x \mapsto P_x$ est linéaire, et sa restriction à $\{x \in \mathbb{F}_2^8 : x_7 = x_0 + \dots + x_6\}$ est un isomorphisme sur $E$ : un polynôme de $E$ détermine $x_0, \dots, x_6$, puis $x_7$. L'ensemble $H$ correspond au sous-espace $\{\pi_1Q : Q \in \mathbb{F}_2[X],\ \deg Q \leqslant 3\}$. C'est donc un code, et $\dim H = 4$.

Une base de ce sous-espace est $(\pi_1, X\pi_1, X^2\pi_1, X^3\pi_1)$. Chacun de ces polynômes a trois coefficients non nuls, donc $x_7 = 1 + 1 + 1 = 1$. Les mots correspondants, de poids $4$, sont :

| Polynôme | Mot $(x_0, \dots, x_6 \mid x_7)$ | Positions des $1$ |
| --- | --- | --- |
| $\pi_1$ | $1101000 \mid 1$ | $\{0, 1, 3, 7\}$ |
| $X\pi_1$ | $0110100 \mid 1$ | $\{1, 2, 4, 7\}$ |
| $X^2\pi_1$ | $0011010 \mid 1$ | $\{2, 3, 5, 7\}$ |
| $X^3\pi_1$ | $0001101 \mid 1$ | $\{3, 4, 6, 7\}$ |

**11. b)** Deux quelconques de ces ensembles de positions ont exactement deux éléments communs : $7$ et un autre. Ce sont, dans l'ordre des paires, $\{1, 7\}$, $\{3, 7\}$, $\{3, 7\}$, $\{2, 7\}$, $\{4, 7\}$, $\{3, 7\}$. D'après la question 7, ces quatre mots sont donc deux à deux orthogonaux, et leurs poids sont divisibles par $4$. La question 10. b) montre que $H$ est doublement pair. Comme $\dim H = 4 = \frac82$, la question 10. c) montre que $H$ est autodual.

**12. a)** Les poids des mots de $H$ sont des multiples de $4$ compris entre $0$ et $8$. Le seul mot de poids $0$ est $0$. Le seul mot de poids $8$ de $\mathbb{F}_2^8$ est $\mathbf{1}_8$, et il appartient à $H$ d'après la question 9. Comme $|H| = 2^4 = 16$, il reste $14$ mots, tous de poids $4$.

**12. b)** Soit $x \in H \cap H'$. Le polynôme $P_x$, de degré au plus $6$, est divisible par $\pi_1$ et par $\pi_2$. D'après la question 6. b), $P_x = 0$ ou $P_x = 1 + X + \dots + X^6$. Dans le premier cas, $x_7 = 0$ et $x = 0$. Dans le second, $x_7$ est la somme de sept termes égaux à $1$, donc $x_7 = 1$ et $x = \mathbf{1}_8$. Réciproquement, $0$ et $\mathbf{1}_8$ appartiennent aux deux codes, d'après la question 9 appliquée à $H$ et à $H'$, qui sont autoduaux.`,
        bareme: ['Question 7 : 0,5 point', 'Question 8 : 0,5 point', 'Question 9 : 0,5 point', 'Question 10 : 0,5 point', 'Question 11 : 1 point, dont 0,5 pour la base et 0,5 pour le caractère autodual', 'Question 12 : 0,5 point'],
        conseils: r`La question 8 est la plus discriminante de cette partie. Sur $\mathbb{F}_2$, on ne peut pas écrire que $C$ et $C^\perp$ sont supplémentaires : c'est faux en général, et la question 8. b) le montre. La formule des dimensions vient de la non-dégénérescence, pas d'une somme directe. À la question 10. b), une récurrence rédigée en entier est attendue. L'énoncé ne donne $c_j \cdot c_k = 0$ que pour $j \neq k$ : dire que les générateurs d'une même somme ont des indices distincts, ou remarquer que $c_k \cdot c_k = 0$ aussi, car $w(c_k)$ est pair.`
      },
      {
        titre: 'Problème, partie II : l’identité de MacWilliams', points: 2.5, duree: '40 min', chapitres: ['agreg-01', 'agreg-03', 'agreg-06'],
        enonce: r`Pour $\varepsilon \in \mathbb{F}_2$, on note $(-1)^\varepsilon$ le nombre $1$ si $\varepsilon = 0$ et le nombre $-1$ si $\varepsilon = 1$. On a donc $(-1)^{\varepsilon + \varepsilon'} = (-1)^\varepsilon(-1)^{\varepsilon'}$.

Le **polynôme énumérateur des poids** d'un code $C$ de longueur $n$ est le polynôme homogène de degré $n$

$$\begin{aligned} W_C(X, Y) &= \sum_{c \in C}X^{n - w(c)}Y^{w(c)} \\ &= \sum_{j=0}^n A_j\,X^{n-j}Y^j \in \mathbb{C}[X, Y], \end{aligned}$$

où $A_j$ est le nombre de mots de $C$ de poids $j$.

**13.** Soit $C$ un code de longueur $n$ et $u \in \mathbb{F}_2^n$. Montrer que

$$\sum_{c \in C}(-1)^{u \cdot c} = \begin{cases} |C| & \text{si } u \in C^\perp, \\ 0 & \text{sinon.} \end{cases}$$

**14.** Soit $V$ un $\mathbb{C}$-espace vectoriel et $F : \mathbb{F}_2^n \to V$ une application. Pour $u \in \mathbb{F}_2^n$, on pose $\widehat F(u) = \displaystyle\sum_{v \in \mathbb{F}_2^n}(-1)^{u \cdot v}F(v)$. Montrer que, pour tout code $C$ de longueur $n$,

$$\sum_{v \in C^\perp}F(v) = \frac{1}{|C|}\sum_{u \in C}\widehat F(u).$$

**15. a)** Soit $F : \mathbb{F}_2^n \to \mathbb{C}[X, Y]$ définie par $F(v) = X^{n - w(v)}Y^{w(v)}$. Montrer que, pour tout $u \in \mathbb{F}_2^n$,

$$\widehat F(u) = (X + Y)^{n - w(u)}(X - Y)^{w(u)}.$$

**15. b)** En déduire l'**identité de MacWilliams** : pour tout code $C$ de longueur $n$,

$$W_{C^\perp}(X, Y) = \frac{1}{|C|}\,W_C(X + Y, X - Y).$$

**16. a)** Soit $C = \{0, \mathbf{1}_n\}$. Décrire $C^\perp$ sans calcul, puis vérifier que l'identité de MacWilliams donne le bon nombre de mots de chaque poids.

**16. b)** Écrire $W_H$, où $H$ est le code de la question 11, et vérifier par un calcul direct que $W_H(X+Y, X-Y) = 16\,W_H(X, Y)$.`,
        corrige: r`**13.** Si $u \in C^\perp$, tous les termes valent $1$ et la somme vaut $|C|$. Sinon, il existe $c_0 \in C$ tel que $u \cdot c_0 = 1$. L'application $c \mapsto c + c_0$ est une bijection de $C$ sur $C$. En notant $S$ la somme,

$$\begin{aligned} S &= \sum_{c \in C}(-1)^{u \cdot (c + c_0)} \\ &= (-1)^{u \cdot c_0}\sum_{c \in C}(-1)^{u \cdot c} \\ &= -S, \end{aligned}$$

donc $S = 0$.

**14.** Les sommes sont finies : on peut échanger leur ordre. Avec la question 13,

$$\begin{aligned} \sum_{u \in C}\widehat F(u) &= \sum_{u \in C}\sum_{v \in \mathbb{F}_2^n}(-1)^{u \cdot v}F(v) \\ &= \sum_{v \in \mathbb{F}_2^n}\Big(\sum_{u \in C}(-1)^{v \cdot u}\Big)F(v) \\ &= |C|\sum_{v \in C^\perp}F(v). \end{aligned}$$

**15. a)** Posons $f(0) = X$ et $f(1) = Y$. Alors $F(v) = \prod_{j=1}^n f(v_j)$. En développant un produit de $n$ sommes,

$$\begin{aligned} \widehat F(u) &= \sum_{(v_1, \dots, v_n) \in \mathbb{F}_2^n}\ \prod_{j=1}^n(-1)^{u_jv_j}f(v_j) \\ &= \prod_{j=1}^n\ \sum_{a \in \mathbb{F}_2}(-1)^{u_ja}f(a). \end{aligned}$$

Le facteur d'indice $j$ vaut $X + Y$ si $u_j = 0$, et $X - Y$ si $u_j = 1$. Le premier cas se produit $n - w(u)$ fois, le second $w(u)$ fois.

**15. b)** On applique la question 14 à cette fonction $F$, avec $V = \mathbb{C}[X, Y]$. Le membre de gauche est $W_{C^\perp}(X, Y)$. Le membre de droite est

$$\begin{aligned} & \frac{1}{|C|}\sum_{u \in C}(X + Y)^{n - w(u)}(X - Y)^{w(u)} \\ &= \frac{1}{|C|}W_C(X+Y, X-Y). \end{aligned}$$

**16. a)** Un mot $x$ est orthogonal à $\mathbf{1}_n$ si et seulement si $\sum x_j = 0$ : $C^\perp$ est l'ensemble des mots de poids pair. Il a donc $\binom nj$ mots de poids $j$ si $j$ est pair, et aucun sinon.

Par ailleurs $W_C = X^n + Y^n$, et l'identité de MacWilliams donne

$$\begin{aligned} W_{C^\perp} &= \frac12\big((X+Y)^n + (X-Y)^n\big) \\ &= \sum_{j=0}^n\binom nj\frac{1 + (-1)^j}{2}X^{n-j}Y^j. \end{aligned}$$

Le coefficient vaut $\binom nj$ si $j$ est pair et $0$ sinon : c'est bien le même résultat.

**16. b)** D'après la question 12, $W_H = X^8 + 14X^4Y^4 + Y^8$. Calculons séparément :

$$\begin{aligned} & (X+Y)^8 + (X-Y)^8 \\ &= 2X^8 + 56X^6Y^2 + 140X^4Y^4 \\ &\quad + 56X^2Y^6 + 2Y^8, \end{aligned}$$

$$\begin{aligned} & 14(X+Y)^4(X-Y)^4 = 14(X^2 - Y^2)^4 \\ &= 14X^8 - 56X^6Y^2 + 84X^4Y^4 \\ &\quad - 56X^2Y^6 + 14Y^8. \end{aligned}$$

La somme est $16X^8 + 224X^4Y^4 + 16Y^8 = 16\,W_H(X, Y)$. C'est l'identité de MacWilliams pour $H = H^\perp$, avec $|H| = 16$.`,
        bareme: ['Question 13 : 0,5 point', 'Question 14 : 0,5 point', 'Question 15 : 1 point, dont 0,5 pour la factorisation de la somme', 'Question 16 : 0,5 point'],
        conseils: r`La question 13 est l'orthogonalité des caractères d'un groupe abélien fini : la translation par un élément bien choisi est la démonstration la plus courte. À la question 15, on attend que l'échange entre somme et produit soit **montré**, en écrivant que $v$ décrit un produit cartésien. Une « vérification sur $n = 1$ et $n = 2$ » ne rapporte rien.`
      },
      {
        titre: 'Problème, partie III : un groupe de 192 matrices', points: 3, duree: '55 min', chapitres: ['agreg-02', 'agreg-03', 'agreg-06'],
        enonce: r`On reprend les matrices $A$ et $D$ de l'exercice 1 et on note $G$ le sous-groupe de $GL_2(\mathbb{C})$ engendré par $A$ et $D$.

Pour $P \in \mathbb{C}[X, Y]$ et $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in GL_2(\mathbb{C})$, on pose

$$P^M(X, Y) = P(aX + bY,\ cX + dY).$$

On dit que $P$ est **invariant** par $M$ si $P^M = P$. L'application $P \mapsto P^M$ est un morphisme d'algèbres de $\mathbb{C}[X, Y]$ dans lui-même : on ne demande pas de le vérifier.

**17. a)** Montrer que $(P^M)^N = P^{MN}$ pour tout $P \in \mathbb{C}[X, Y]$ et toutes matrices $M$ et $N$ de $GL_2(\mathbb{C})$. En déduire que l'ensemble des matrices de $GL_2(\mathbb{C})$ par lesquelles $P$ est invariant est un sous-groupe de $GL_2(\mathbb{C})$.

**17. b)** Soit $C$ un code autodual et doublement pair. Montrer que $W_C$ est invariant par tous les éléments de $G$.

**18. a)** Soit $C_1$ et $C_2$ deux codes autoduaux et doublement pairs, de longueurs $n_1$ et $n_2$. On note $(x \mid y) \in \mathbb{F}_2^{n_1 + n_2}$ le mot obtenu en écrivant $x$ puis $y$, et

$$C_1 \oplus C_2 = \{(x \mid y) : x \in C_1,\ y \in C_2\}.$$

Montrer que $C_1 \oplus C_2$ est autodual et doublement pair, et que $W_{C_1 \oplus C_2} = W_{C_1}W_{C_2}$.

**18. b)** Montrer qu'il existe un code autodual et doublement pair de longueur $n$ **si et seulement si** $n$ est divisible par $8$. *On pourra utiliser la question 2.*

**19.** On considère l'ensemble $\Gamma$ des matrices de l'une des trois formes suivantes, où $k \in \{0, \dots, 7\}$ et où $a, b, m$ sont dans $\{0, 1, 2, 3\}$ :

$$\begin{aligned} \text{(i)}\quad & \zeta^k\begin{pmatrix} 1 & 0 \\ 0 & i^m \end{pmatrix}, \\ \text{(ii)}\quad & \zeta^k\begin{pmatrix} 0 & 1 \\ i^m & 0 \end{pmatrix}, \\ \text{(iii)}\quad & \frac{\zeta^k}{\sqrt 2}\begin{pmatrix} 1 & i^b \\ i^a & -i^{a+b} \end{pmatrix}. \end{aligned}$$

**19. a)** Montrer que $\Gamma$ a $192$ éléments.

**19. b)** Calculer $AD^2A$ et montrer que $\Gamma \subset G$.

**19. c)** Montrer que, si $M \in \Gamma$, alors $DM \in \Gamma$ et $AM \in \Gamma$.

**19. d)** En déduire que $G = \Gamma$. Le groupe $G$ a donc $192$ éléments.`,
        corrige: r`**17. a)** Écrivons $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ et $N = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}$. On obtient $(P^M)^N$ en remplaçant, dans $P(aX + bY, cX + dY)$, $X$ par $a'X + b'Y$ et $Y$ par $c'X + d'Y$. La première variable de $P$ devient

$$\begin{aligned}  &a(a'X + b'Y) + b(c'X + d'Y) \\ &= (aa' + bc')X + (ab' + bd')Y, \end{aligned}$$

et la seconde $(ca' + dc')X + (cb' + dd')Y$. Les coefficients sont ceux de $MN$, donc $(P^M)^N = P^{MN}$.

Soit $S_P$ l'ensemble des $M \in GL_2(\mathbb{C})$ telles que $P^M = P$. Il contient $I_2$. Si $M, N \in S_P$, alors $P^{MN} = (P^M)^N = P^N = P$, donc $MN \in S_P$. Si $M \in S_P$, alors $P^{M^{-1}} = (P^M)^{M^{-1}} = P^{I_2} = P$, donc $M^{-1} \in S_P$. C'est un sous-groupe.

**17. b)** Soit $n$ la longueur de $C$. D'après la question 9, $|C| = 2^{n/2}$. Le polynôme $W_C$ est homogène de degré $n$, donc, avec la question 15 et $C^\perp = C$,

$$\begin{aligned} W_C^A(X, Y) &= W_C\Big(\frac{X+Y}{\sqrt2}, \frac{X-Y}{\sqrt2}\Big) \\ &= 2^{-n/2}\,W_C(X+Y, X-Y) \\ &= W_{C^\perp}(X, Y) = W_C(X, Y). \end{aligned}$$

Par ailleurs $W_C^D(X, Y) = W_C(X, iY) = \sum_{c \in C}i^{w(c)}X^{n-w(c)}Y^{w(c)}$. Comme tous les poids sont divisibles par $4$, on a $i^{w(c)} = 1$ et $W_C^D = W_C$.

L'ensemble des matrices laissant $W_C$ invariant est un sous-groupe qui contient $A$ et $D$ : il contient $G$.

**18. a)** On a $w((x \mid y)) = w(x) + w(y)$, somme de deux multiples de $4$ : le code $C_1 \oplus C_2$ est doublement pair. Il est isomorphe à $C_1 \times C_2$, donc sa dimension est $\frac{n_1}{2} + \frac{n_2}{2}$, la moitié de sa longueur. D'après la question 10. c), il est autodual. Enfin

$$\begin{aligned} & W_{C_1 \oplus C_2} \\ &= \sum_{x \in C_1}\sum_{y \in C_2}X^{n_1 - w(x)}Y^{w(x)}\,X^{n_2 - w(y)}Y^{w(y)} \\ &= W_{C_1}W_{C_2}. \end{aligned}$$

**18. b)** *Condition nécessaire.* Soit $C$ un tel code, de longueur $n$. D'après la question 2, $\zeta I_2 = (AD)^3 \in G$. La question 17 donne $W_C^{\zeta I_2} = W_C$. Or $W_C$ est homogène de degré $n$, donc

$$\begin{aligned} W_C^{\zeta I_2}(X, Y) &= W_C(\zeta X, \zeta Y) \\ &= \zeta^nW_C(X, Y). \end{aligned}$$

Comme $W_C \neq 0$ (le coefficient de $X^n$ vaut $1$), on obtient $\zeta^n = 1$. L'élément $\zeta$ est d'ordre $8$, donc $8$ divise $n$.

*Condition suffisante.* Si $n = 8m$ avec $m \geqslant 1$, la somme $H \oplus H \oplus \dots \oplus H$ de $m$ exemplaires du code $H$ convient, d'après la question 11 et la question a) appliquée $m - 1$ fois.

**19. a)** Les trois formes sont disjointes : une matrice (i) a ses coefficients non diagonaux nuls, une matrice (ii) ses coefficients diagonaux nuls, une matrice (iii) n'a aucun coefficient nul. Dans la forme (i), le coefficient $(1, 1)$ est $\zeta^k$ : il détermine $k \in \{0, \dots, 7\}$, puis le coefficient $(2, 2)$ détermine $i^m$, donc $m$. De même pour la forme (ii), avec les coefficients $(1, 2)$ et $(2, 1)$. Dans la forme (iii), le coefficient $(1, 1)$ détermine $k$, puis les coefficients $(1, 2)$ et $(2, 1)$ déterminent $b$ et $a$. Le nombre d'éléments est donc

$$\begin{aligned}  &8 \times 4 + 8 \times 4 + 8 \times 4 \times 4 \\ &= 32 + 32 + 128 = 192. \end{aligned}$$

**19. b)** Comme $D^2 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$,

$$\begin{aligned} AD^2A &= \frac12\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \\ &= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}. \end{aligned}$$

Notons $S$ cette matrice, qui appartient à $G$. On sait aussi que $\zeta I_2 = (AD)^3 \in G$, donc $\zeta^kI_2 \in G$. Les matrices de $\Gamma$ s'écrivent alors :

- forme (i) : $\zeta^kD^m$ ;
- forme (ii) : $\zeta^kD^mS$ ;
- forme (iii) : $\zeta^kD^aAD^b$. En effet, multiplier à gauche par $D^a$ multiplie la seconde ligne par $i^a$, et multiplier à droite par $D^b$ multiplie la seconde colonne par $i^b$.

Elles sont toutes dans $G$.

**19. c)** Les coefficients $i^m$, $i^a$, $i^b$ ne dépendent que des classes de $m$, $a$, $b$ modulo $4$, et $\zeta^k$ de celle de $k$ modulo $8$. On peut donc prendre ces entiers dans $\mathbb{Z}$.

*Multiplication par $D$.* Elle multiplie la seconde ligne par $i$ : dans les formes (i) et (ii), $m$ devient $m + 1$ ; dans la forme (iii), $a$ devient $a + 1$.

*Multiplication par $A$.* Les facteurs $\zeta^k$ commutent avec $A$ : on suppose $k = 0$. Pour la forme (i),

$$A\begin{pmatrix} 1 & 0 \\ 0 & i^m \end{pmatrix} = \frac{1}{\sqrt2}\begin{pmatrix} 1 & i^m \\ 1 & -i^m \end{pmatrix},$$

de la forme (iii) avec $a = 0$ et $b = m$. Pour la forme (ii),

$$\begin{aligned} A\begin{pmatrix} 0 & 1 \\ i^m & 0 \end{pmatrix} &= \frac{1}{\sqrt2}\begin{pmatrix} i^m & 1 \\ -i^m & 1 \end{pmatrix} \\ &= \frac{\zeta^{2m}}{\sqrt2}\begin{pmatrix} 1 & i^{-m} \\ i^2 & -i^{2-m} \end{pmatrix}, \end{aligned}$$

de la forme (iii) avec $a = 2$ et $b = -m$. Pour la forme (iii),

$$\begin{aligned}  &A \cdot \frac{1}{\sqrt2}\begin{pmatrix} 1 & i^b \\ i^a & -i^{a+b} \end{pmatrix} \\ &= \frac12\begin{pmatrix} 1 + i^a & i^b(1 - i^a) \\ 1 - i^a & i^b(1 + i^a) \end{pmatrix}. \end{aligned}$$

On distingue selon $a$ :

- $a = 0$ : on obtient $\begin{pmatrix} 1 & 0 \\ 0 & i^b \end{pmatrix}$, de la forme (i) ;
- $a = 2$ : on obtient $\begin{pmatrix} 0 & i^b \\ 1 & 0 \end{pmatrix} = \zeta^{2b}\begin{pmatrix} 0 & 1 \\ i^{-b} & 0 \end{pmatrix}$, de la forme (ii) ;
- $a = 1$ : $\frac{1+i}{2} = \frac{\zeta}{\sqrt2}$ et $\frac{1-i}{1+i} = -i = i^{-1}$, d'où $\dfrac{\zeta}{\sqrt2}\begin{pmatrix} 1 & i^{b-1} \\ i^{-1} & i^b \end{pmatrix}$, de la forme (iii) avec les exposants $-1$ et $b - 1$, car $-i^{b-2} = i^b$ ;
- $a = 3$ : $\frac{1-i}{2} = \frac{\zeta^{-1}}{\sqrt2}$ et $\frac{1+i}{1-i} = i$, d'où $\dfrac{\zeta^{-1}}{\sqrt2}\begin{pmatrix} 1 & i^{b+1} \\ i & i^b \end{pmatrix}$, de la forme (iii) avec les exposants $1$ et $b + 1$, car $-i^{b+2} = i^b$.

Dans tous les cas, $AM \in \Gamma$.

**19. d)** Comme $A^2 = I_2$ et $D^4 = I_2$, on a $A^{-1} = A$ et $D^{-1} = D^3$. Tout élément de $G$ est donc un produit fini de facteurs égaux à $A$ ou à $D$. La matrice $I_2$ est dans $\Gamma$ (forme (i), $k = m = 0$). D'après c), une récurrence sur le nombre de facteurs montre que tous ces produits sont dans $\Gamma$ : $G \subset \Gamma$. Avec b), $G = \Gamma$, et $|G| = 192$ d'après a).`,
        bareme: ['Question 17 : 1 point, dont 0,5 pour l’invariance par A et D', 'Question 18 : 1 point, dont 0,5 pour la condition nécessaire', 'Question 19 : 1 point, dont 0,5 pour la stabilité par produit'],
        conseils: r`Dans la question 17, l'ordre des facteurs compte : on a une action **à droite**. Dire « action de groupe » sans contrôler l'ordre est une imprécision que les correcteurs relèvent. La question 18. b) est un « si et seulement si » : les deux sens sont notés, et l'existence se montre en donnant un code. À la question 19, l'argument-clé de d) est que les générateurs sont d'ordre fini, ce qui dispense de manipuler des inverses.`
      },
      {
        titre: 'Problème, partie IV : le théorème de Gleason', points: 4, duree: '1 h 25', chapitres: ['agreg-01', 'agreg-02', 'agreg-03', 'agreg-06'],
        enonce: r`Pour $d \in \mathbb{N}$, on note $R_d$ l'espace vectoriel formé du polynôme nul et des polynômes de $\mathbb{C}[X, Y]$ homogènes de degré $d$. Il est de dimension $d + 1$. On note $R_d^G$ le sous-espace des polynômes de $R_d$ invariants par tous les éléments de $G$.

Pour $M \in G$, on note $\rho_d(M)$ l'endomorphisme $P \mapsto P^M$ de $R_d$.

**20.** Soit $p_d = \dfrac{1}{192}\displaystyle\sum_{M \in G}\rho_d(M)$. Montrer que $p_d$ est un projecteur d'image $R_d^G$. En déduire que

$$\dim R_d^G = \frac{1}{192}\sum_{M \in G}\operatorname{tr}\rho_d(M).$$

**21.** Soit $M \in G$, de valeurs propres $\lambda$ et $\mu$ (éventuellement égales). Montrer que

$$\operatorname{tr}\rho_d(M) = \sum_{j=0}^d\lambda^{d-j}\mu^j.$$

*On pourra commencer par le cas $d = 1$, puis chercher une base de $R_d$ formée de vecteurs propres.*

**22. a)** Montrer que $R_d^G = \{0\}$ si $d$ n'est pas divisible par $8$.

**22. b)** Soit $m \in \mathbb{N}$. On note $\Gamma_0$ l'ensemble des $24$ matrices de $\Gamma$ obtenues pour $k = 0$. Montrer que

$$\dim R_{8m}^G = \frac{1}{24}\sum_{M \in \Gamma_0}\operatorname{tr}\rho_{8m}(M).$$

**23.** Soit $m \in \mathbb{N}$ et $M \in \Gamma_0$, de valeurs propres $\lambda$ et $\mu$.

**23. a)** On suppose $\lambda^8 = \mu^8 = 1$ et $\lambda \neq \mu$. Montrer que $\operatorname{tr}\rho_{8m}(M) = 1$.

**23. b)** On suppose que $\lambda = \omega e^{i\pi/3}$ et $\mu = \omega e^{-i\pi/3}$, avec $\omega^8 = 1$. Montrer que $\operatorname{tr}\rho_{8m}(M) = \varepsilon_m$, où

$$\varepsilon_m = \frac{\sin\big((8m+1)\frac{\pi}{3}\big)}{\sin\frac{\pi}{3}},$$

puis que $\varepsilon_m$ vaut $1$, $0$ ou $-1$ selon que $m$ est congru à $0$, $1$ ou $2$ modulo $3$.

**23. c)** Montrer que, parmi les $24$ matrices de $\Gamma_0$, une est l'identité, quinze relèvent du cas a) et huit du cas b). *Pour les matrices de la forme (iii), on pourra discuter selon la classe de $a + b$ modulo $4$.*

**23. d)** En déduire que $\dim R_{8m}^G = \left\lfloor\dfrac m3\right\rfloor + 1$.

**24.** On pose

$$\begin{aligned} \theta &= X^8 + 14X^4Y^4 + Y^8, \\ \varphi &= X^4Y^4(X^4 - Y^4)^4. \end{aligned}$$

**24. a)** Montrer que $\theta$ et $\varphi$ sont invariants par $G$.

**24. b)** Soit $m \in \mathbb{N}$. Montrer que les polynômes $\theta^{m - 3b}\varphi^b$, pour $0 \leqslant b \leqslant \left\lfloor\frac m3\right\rfloor$, forment une base de $R_{8m}^G$.

**25.** Démontrer le **théorème de Gleason** : si $C$ est un code autodual et doublement pair de longueur $8m$, il existe une unique famille de nombres complexes $(c_b)$ telle que

$$W_C = \sum_{b=0}^{\lfloor m/3 \rfloor}c_b\,\theta^{m-3b}\varphi^b.$$

Montrer de plus que $c_0 = 1$ et que tous les $c_b$ sont des entiers relatifs.`,
        corrige: r`**20.** Chaque $\rho_d(M)$ est linéaire et envoie $R_d$ dans $R_d$, car $aX + bY$ et $cX + dY$ sont homogènes de degré $1$. Donc $p_d$ est un endomorphisme de $R_d$.

*Son image est contenue dans $R_d^G$.* Soit $P \in R_d$ et $N \in G$. D'après la question 17,

$$\begin{aligned} p_d(P)^N &= \frac{1}{192}\sum_{M \in G}(P^M)^N \\ &= \frac{1}{192}\sum_{M \in G}P^{MN} = p_d(P), \end{aligned}$$

car $M \mapsto MN$ est une bijection de $G$ sur $G$.

*Il fixe $R_d^G$.* Si $P \in R_d^G$, tous les termes de la somme valent $P$, et il y en a $192$ : $p_d(P) = P$.

Ces deux points donnent $\operatorname{Im}p_d = R_d^G$ et $p_d \circ p_d = p_d$. La trace d'un projecteur est égale à son rang (l'écrire dans une base adaptée à la somme directe du noyau et de l'image, en caractéristique $0$). Par linéarité de la trace, on obtient la formule annoncée.

**21.** Le groupe $G$ est fini, donc $M$ est d'ordre fini et la question 3 montre que $M$ est diagonalisable.

*Cas $d = 1$.* Dans la base $(X, Y)$ de $R_1$, la matrice de $\rho_1(M)$ est $M^{\mathsf T}$, car $X^M = aX + bY$ et $Y^M = cX + dY$. La matrice $M^{\mathsf T}$ est diagonalisable comme $M$, avec les mêmes valeurs propres et les mêmes multiplicités : si $M = Q\Delta Q^{-1}$, alors $M^{\mathsf T} = (Q^{\mathsf T})^{-1}\Delta Q^{\mathsf T}$. Il existe donc une base $(U, V)$ de $R_1$ telle que $U^M = \lambda U$ et $V^M = \mu V$.

*Cas général.* Comme $(U, V)$ est une base de $R_1$, le changement de variables linéaire de $(X, Y)$ vers $(U, V)$ est inversible. Il transforme la base $(X^{d-j}Y^j)_{0 \leqslant j \leqslant d}$ de $R_d$ en la famille $(U^{d-j}V^j)_{0 \leqslant j \leqslant d}$, qui est donc aussi une base. L'application $P \mapsto P^M$ est un morphisme d'algèbres, donc

$$(U^{d-j}V^j)^M = \lambda^{d-j}\mu^j\,U^{d-j}V^j.$$

Dans cette base, $\rho_d(M)$ est diagonale, et sa trace est la somme annoncée. (Pour $d = 0$, la formule donne $1$, ce qui est correct.)

**22. a)** On a $\zeta I_2 \in G$. Si $P \in R_d^G$, alors $P = P^{\zeta I_2} = \zeta^dP$. Si $8$ ne divise pas $d$, $\zeta^d \neq 1$, donc $P = 0$.

**22. b)** D'après la question 19, toute matrice de $G$ s'écrit de façon unique $\zeta^kM$ avec $k \in \{0, \dots, 7\}$ et $M \in \Gamma_0$. Pour $P \in R_{8m}$, on a $P^{\zeta^kM} = (P^{\zeta^kI_2})^M = \zeta^{8mk}P^M = P^M$. Donc $\rho_{8m}(\zeta^kM) = \rho_{8m}(M)$. En regroupant les $192$ termes de la question 20 par paquets de $8$,

$$\begin{aligned} \dim R_{8m}^G &= \frac{8}{192}\sum_{M \in \Gamma_0}\operatorname{tr}\rho_{8m}(M) \\ &= \frac{1}{24}\sum_{M \in \Gamma_0}\operatorname{tr}\rho_{8m}(M). \end{aligned}$$

**23. a)** Posons $q = \mu/\lambda$. On a $q \neq 1$ et $q^8 = 1$. La question 21 donne

$$\begin{aligned} \operatorname{tr}\rho_{8m}(M) &= \lambda^{8m}\sum_{j=0}^{8m}q^j \\ &= 1 \times \frac{q^{8m+1} - 1}{q - 1} = \frac{q - 1}{q - 1} = 1. \end{aligned}$$

**23. b)** Avec $q = \mu/\lambda = e^{-2i\pi/3} \neq 1$ et $\omega^{8m} = 1$,

$$\begin{aligned} & \operatorname{tr}\rho_{8m}(M) \\ &= e^{8im\pi/3}\,\frac{1 - e^{-2i(8m+1)\pi/3}}{1 - e^{-2i\pi/3}} \\ &= e^{8im\pi/3}\,\frac{e^{-i(8m+1)\pi/3}}{e^{-i\pi/3}}\,\frac{\sin\big((8m+1)\frac\pi3\big)}{\sin\frac\pi3} \\ &= \varepsilon_m. \end{aligned}$$

Si l'on augmente $m$ de $3$, l'angle $(8m+1)\frac\pi3$ augmente de $8\pi$ : $\varepsilon_m$ ne dépend que de $m$ modulo $3$. Enfin $\varepsilon_0 = 1$, $\varepsilon_1 = \dfrac{\sin 3\pi}{\sin(\pi/3)} = 0$ et $\varepsilon_2 = \dfrac{\sin(17\pi/3)}{\sin(\pi/3)} = \dfrac{\sin(-\pi/3)}{\sin(\pi/3)} = -1$.

**23. c)** Dans les formes (i) et (ii), notons $h \in \{0, 1, 2, 3\}$ l'exposant de $i$, appelé $m$ à la question 19, car $m$ désigne ici un autre entier.

*Forme (i).* Les valeurs propres sont $1$ et $i^h$. Pour $h = 0$, c'est l'identité. Pour $h \in \{1, 2, 3\}$, elles sont distinctes et de puissance huitième égale à $1$ : trois matrices du cas a).

*Forme (ii).* La trace est nulle et le déterminant est $-i^h$ : les valeurs propres sont $s$ et $-s$, avec $s^2 = i^h$. Elles sont distinctes, et $s^8 = (i^h)^4 = 1$ : quatre matrices du cas a).

*Forme (iii).* Posons $c = a + b$. La trace vaut $\dfrac{1 - i^c}{\sqrt2}$ et le déterminant $\dfrac12(-i^c - i^c) = -i^c$. Pour chaque classe de $c$ modulo $4$, il y a quatre couples $(a, b)$.

| $c$ modulo $4$ | Trace | Déterminant | Valeurs propres | Cas |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $-1$ | $1$ et $-1$ | a) |
| $1$ | $\zeta^{-1}$ | $\zeta^{-2}$ | $\zeta^{-1}e^{\pm i\pi/3}$ | b), $\omega = \zeta^{-1}$ |
| $2$ | $\sqrt2$ | $1$ | $\zeta$ et $\zeta^{-1}$ | a) |
| $3$ | $\zeta$ | $\zeta^2$ | $\zeta e^{\pm i\pi/3}$ | b), $\omega = \zeta$ |

Dans chaque ligne, la somme et le produit des valeurs propres proposées sont bien la trace et le déterminant. Au total : $1$ identité, $3 + 4 + 4 + 4 = 15$ matrices du cas a), et $4 + 4 = 8$ matrices du cas b).

**23. d)** Pour l'identité, $\operatorname{tr}\rho_{8m}(I_2) = \dim R_{8m} = 8m + 1$. Donc

$$\begin{aligned} \dim R_{8m}^G &= \frac{(8m + 1) + 15 + 8\varepsilon_m}{24} \\ &= \frac{m + 2 + \varepsilon_m}{3}. \end{aligned}$$

- Si $m = 3q$ : $\dfrac{3q + 3}{3} = q + 1$.
- Si $m = 3q + 1$ : $\dfrac{3q + 3 + 0}{3} = q + 1$.
- Si $m = 3q + 2$ : $\dfrac{3q + 4 - 1}{3} = q + 1$.

Dans les trois cas, $q = \left\lfloor\frac m3\right\rfloor$ : la formule est démontrée.

**24. a)** On reconnaît $\theta = W_H$ (question 16), où $H$ est autodual et doublement pair : $\theta$ est invariant par $G$ d'après la question 17.

Pour $\varphi$, posons $\psi = XY(X^4 - Y^4) = XY(X^2 - Y^2)(X^2 + Y^2)$, de sorte que $\varphi = \psi^4$. L'action de $A$ remplace $X$ par $\frac{X+Y}{\sqrt2}$ et $Y$ par $\frac{X-Y}{\sqrt2}$. Elle transforme donc

- $XY$ en $\frac12(X^2 - Y^2)$ ;
- $X^2 - Y^2$ en $\frac12\big((X+Y)^2 - (X-Y)^2\big) = 2XY$ ;
- $X^2 + Y^2$ en $\frac12\big((X+Y)^2 + (X-Y)^2\big) = X^2 + Y^2$.

Le produit donne $\psi^A = \frac12(X^2 - Y^2) \times 2XY \times (X^2 + Y^2) = \psi$, donc $\varphi^A = \varphi$. L'action de $D$ remplace $Y$ par $iY$ : $\psi^D = iXY(X^4 - Y^4) = i\psi$, donc $\varphi^D = i^4\varphi = \varphi$. Le polynôme $\varphi$ est invariant par $A$ et par $D$, donc par $G$ (question 17. a)).

**24. b)** Le polynôme $\theta^{m-3b}\varphi^b$ est homogène de degré $8(m - 3b) + 24b = 8m$, et il est invariant par $G$ comme produit de polynômes invariants : il appartient à $R_{8m}^G$.

*Liberté.* Le polynôme $\theta$ contient le terme $X^8$, et $\varphi = X^{20}Y^4 + {}$ des termes de degré strictement supérieur à $4$ en $Y$. Donc

$$\theta^{m-3b}\varphi^b = X^{8m-4b}Y^{4b} + E_b,$$

où $E_b$ ne contient que des termes de degré en $Y$ strictement supérieur à $4b$.

Les plus petits exposants de $Y$ sont deux à deux distincts quand $b$ varie. Dans une combinaison linéaire nulle à coefficients non tous nuls, le plus petit $b$ dont le coefficient est non nul fournirait un terme en $X^{8m-4b}Y^{4b}$ que rien ne compense : la famille est libre.

Elle a $\left\lfloor\frac m3\right\rfloor + 1$ éléments, ce qui est la dimension de $R_{8m}^G$ (question 23). C'est une base.

**25.** D'après la question 17, $W_C \in R_{8m}^G$. La question 24 donne l'existence et l'unicité des $c_b$.

*Entiers.* Les polynômes $\theta$ et $\varphi$ sont à coefficients entiers. Notons $A_{4b}$ le nombre de mots de poids $4b$ de $C$ et $e_{b,b'}$ le coefficient, entier, de $X^{8m-4b}Y^{4b}$ dans $\theta^{m-3b'}\varphi^{b'}$. D'après le calcul précédent, $e_{b,b} = 1$ et $e_{b,b'} = 0$ si $b' > b$. En comparant les coefficients de $X^{8m-4b}Y^{4b}$, pour $0 \leqslant b \leqslant \lfloor\frac m3\rfloor$,

$$c_b = A_{4b} - \sum_{b' < b}e_{b,b'}\,c_{b'}.$$

Pour $b = 0$, on obtient $c_0 = A_0 = 1$, car $0$ est le seul mot de poids $0$. Une récurrence forte sur $b$ montre alors que tous les $c_b$ sont des entiers relatifs.

En particulier, les $\left\lfloor\frac m3\right\rfloor$ nombres $A_4, A_8, \dots, A_{4\lfloor m/3 \rfloor}$ déterminent tous les autres.`,
        bareme: ['Question 20 : 0,5 point', 'Question 21 : 0,5 point', 'Question 22 : 0,5 point', 'Question 23 : 1 point, dont 0,5 pour le dénombrement des cas', 'Question 24 : 1 point, dont 0,5 pour la base', 'Question 25 : 0,5 point, dont la moitié pour les coefficients entiers'],
        conseils: r`Question 20 : il faut montrer **les deux** inclusions de l'égalité $\operatorname{Im}p_d = R_d^G$, et dire que la trace d'un projecteur est son rang. Question 21 : la diagonalisabilité de $M$ n'est pas automatique ; elle vient de la question 3, à citer. Question 23 : un tableau évite les erreurs et montre au correcteur que tous les cas sont traités. Question 24 : pour établir la liberté, regarder le terme de plus petit degré en $Y$ ; un argument de « degrés différents » est faux ici, car tous les polynômes ont le même degré total.`
      },
      {
        titre: 'Problème, partie V : longueurs 16 et 24, code de Golay', points: 3, duree: '1 h 10', chapitres: ['agreg-06', 'agreg-07', 'agreg-25'],
        enonce: r`Dans cette partie, on applique le théorème de Gleason (question 25), que l'on peut admettre. Deux codes de longueur $n$ sont dits **équivalents** si l'un est l'image de l'autre par une permutation des $n$ coordonnées.

**26.** *Longueur $16$.*

**26. a)** Soit $C$ un code autodual et doublement pair de longueur $16$. Combien $C$ a-t-il de mots de poids $4$ et de poids $8$ ?

**26. b)** Soit $C_{16} = \{(u \mid u + \varepsilon\mathbf{1}_8) : u \in \mathbb{F}_2^8,\ w(u) \text{ pair},\ \varepsilon \in \mathbb{F}_2\}$. Montrer que $C_{16}$ est un code autodual et doublement pair.

**26. c)** Montrer que $C_{16}$ et $H \oplus H$ ont le même polynôme énumérateur des poids, mais ne sont pas équivalents. *On pourra considérer le sous-espace engendré par les mots de poids $4$.*

**27.** *Longueur $24$.* Soit $C$ un code autodual et doublement pair de longueur $24$, et $A_j$ le nombre de ses mots de poids $j$.

**27. a)** Montrer que $W_C = \theta^3 + (A_4 - 42)\varphi$.

**27. b)** On suppose $A_4 = 0$. Montrer que $A_8 = 759$, puis déterminer $A_{12}$, $A_{16}$, $A_{20}$ et $A_{24}$.

**27. c)** En déduire que, dans tous les cas, $C$ contient un mot non nul de poids au plus $8$.

**28.** *Un code sans mot de poids $4$.* On reprend les codes $H$ et $H'$ de la question 11, et on pose

$$\begin{aligned} \mathcal{G} = \big\{ & (a + x \mid b + x \mid a + b + x) : \\ & a \in H,\ b \in H,\ x \in H'\big\} \subset \mathbb{F}_2^{24}. \end{aligned}$$

**28. a)** Montrer que $\mathcal{G}$ est un code de dimension $12$, autodual et doublement pair. *On pourra utiliser les mots $(a \mid 0 \mid a)$, $(0 \mid b \mid b)$ et $(x \mid x \mid x)$.*

**28. b)** Soit $z = (z_1 \mid z_2 \mid z_3) \in \mathcal{G}$, avec $z_1, z_2, z_3 \in \mathbb{F}_2^8$. Montrer que les poids de $z_1$, $z_2$ et $z_3$ sont pairs.

**28. c)** Montrer que $\mathcal{G}$ n'a aucun mot de poids $4$. Combien a-t-il de mots de poids $8$ ?

**29.** On appelle **octade** l'ensemble des positions des $1$ dans un mot de $\mathcal{G}$ de poids $8$ : c'est une partie à $8$ éléments de $\{1, \dots, 24\}$. Montrer que deux octades distinctes ont au plus $4$ éléments communs, puis que toute partie à $5$ éléments de $\{1, \dots, 24\}$ est contenue dans **exactement une** octade.

**30.** Soit $\mathcal{G}'$ l'ensemble des mots de longueur $23$ obtenus en supprimant la dernière coordonnée des mots de $\mathcal{G}$. Montrer que, pour tout $y \in \mathbb{F}_2^{23}$, il existe un unique mot $c \in \mathcal{G}'$ tel que $w(y - c) \leqslant 3$.`,
        corrige: r`**26. a)** Ici $m = 2$ et $\left\lfloor\frac23\right\rfloor = 0$ : le théorème de Gleason donne $W_C = \theta^2$. Or

$$\begin{aligned} \theta^2 &= (X^8 + 14X^4Y^4 + Y^8)^2 \\ &= X^{16} + 28X^{12}Y^4 + 198X^8Y^8 \\ &\quad + 28X^4Y^{12} + Y^{16}. \end{aligned}$$

Le code a donc $28$ mots de poids $4$ et $196 + 2 = 198$ mots de poids $8$. (Contrôle : $1 + 28 + 198 + 28 + 1 = 256 = 2^8$.)

**26. b)** Les mots $u \in \mathbb{F}_2^8$ de poids pair forment le noyau de la forme linéaire non nulle $u \mapsto u \cdot \mathbf{1}_8$, donc un sous-espace de dimension $7$. L'ensemble $C_{16}$ est l'image de l'application linéaire $(u, \varepsilon) \mapsto (u \mid u + \varepsilon\mathbf{1}_8)$. Celle-ci est injective : si l'image est nulle, $u = 0$, puis $\varepsilon = 0$. Donc $C_{16}$ est un code de dimension $8 = \frac{16}{2}$.

Si $\varepsilon = 0$, le poids du mot est $2w(u)$, divisible par $4$ car $w(u)$ est pair. Si $\varepsilon = 1$, le poids est $w(u) + (8 - w(u)) = 8$. Le code est doublement pair, donc autodual d'après la question 10. c).

**26. c)** Les deux codes sont autoduaux et doublement pairs, de longueur $16$ ($H \oplus H$ d'après la question 18). D'après a), ils ont le même polynôme énumérateur, $\theta^2$.

Une permutation des coordonnées est un automorphisme linéaire de $\mathbb{F}_2^{16}$ qui conserve les poids. Si deux codes sont équivalents, les sous-espaces engendrés par leurs mots de poids $4$ ont donc la même dimension.

- Dans $C_{16}$, les mots obtenus pour $\varepsilon = 1$ sont de poids $8$. Les mots de poids $4$ sont donc de la forme $(u \mid u)$ : ils engendrent un sous-espace de dimension au plus $7$.
- Dans $H \oplus H$, les mots $(h \mid 0)$ et $(0 \mid h)$, où $h$ décrit la base de $H$ de la question 11, sont de poids $4$ et engendrent $H \oplus H$, de dimension $8$.

Les deux codes ne sont pas équivalents.

**27. a)** Ici $m = 3$ : $W_C = c_0\theta^3 + c_1\varphi$ avec $c_0 = 1$. Le coefficient de $X^{20}Y^4$ vaut $A_4$ dans $W_C$, $3 \times 14 = 42$ dans $\theta^3$ et $1$ dans $\varphi$. Donc $c_1 = A_4 - 42$.

**27. b)** Posons $x = X^4$ et $y = Y^4$, pour alléger. Alors

$$\begin{aligned} \theta^3 &= (x^2 + 14xy + y^2)^3 \\ &= x^6 + 42x^5y + 591x^4y^2 \\ &\quad + 2828x^3y^3 + 591x^2y^4 \\ &\quad + 42xy^5 + y^6. \end{aligned}$$

En effet, le coefficient de $x^4y^2$ est $3 \times 14^2 + 3 = 591$, et celui de $x^3y^3$ est $14^3 + 6 \times 14 = 2828$. De plus

$$\begin{aligned} \varphi &= xy(x - y)^4 \\ &= x^5y - 4x^4y^2 + 6x^3y^3 \\ &\quad - 4x^2y^4 + xy^5. \end{aligned}$$

Si $A_4 = 0$, alors $W_C = \theta^3 - 42\varphi$, d'où

$$\begin{aligned} A_8 &= A_{16} = 591 + 168 = 759, \\ A_{12} &= 2828 - 252 = 2576, \\ A_{20} &= 42 - 42 = 0, \qquad A_{24} = 1. \end{aligned}$$

Contrôle : $1 + 759 + 2576 + 759 + 1 = 4096 = 2^{12}$.

**27. c)** Si $A_4 \neq 0$, le code contient un mot de poids $4$. Sinon $A_8 = 759 > 0$, et il contient un mot de poids $8$. Dans les deux cas, il existe un mot non nul de poids au plus $8$.

**28. a)** L'application $(a, b, x) \mapsto (a + x \mid b + x \mid a + b + x)$, de $H \times H \times H'$ dans $\mathbb{F}_2^{24}$, est linéaire. Elle est injective : si l'image est nulle, on a $a = x$ et $b = x$ (on est en caractéristique $2$), puis $a + b + x = 3x = x = 0$, donc $a = b = x = 0$. Son image $\mathcal{G}$ est donc un code de dimension $4 + 4 + 4 = 12$.

Ce code est engendré par les mots $(a \mid 0 \mid a)$, $(0 \mid b \mid b)$ et $(x \mid x \mid x)$, où $a$, $b$ décrivent $H$ et $x$ décrit $H'$. Leurs poids sont $2w(a)$, $2w(b)$ et $3w(x)$, tous divisibles par $4$. Vérifions que ces mots sont deux à deux orthogonaux, en utilisant que $H$ et $H'$ sont autoduaux :

$$\begin{aligned} (a \mid 0 \mid a) \cdot (a' \mid 0 \mid a') &= 2\,a \cdot a' = 0, \\ (0 \mid b \mid b) \cdot (0 \mid b' \mid b') &= 2\,b \cdot b' = 0, \\ (a \mid 0 \mid a) \cdot (0 \mid b \mid b) &= a \cdot b = 0, \\ (a \mid 0 \mid a) \cdot (x \mid x \mid x) &= 2\,a \cdot x = 0, \\ (0 \mid b \mid b) \cdot (x \mid x \mid x) &= 2\,b \cdot x = 0, \\ (x \mid x \mid x) \cdot (x' \mid x' \mid x') &= 3\,x \cdot x' = 0. \end{aligned}$$

D'après la question 10. b), $\mathcal{G}$ est doublement pair. Comme $12 = \frac{24}{2}$, il est autodual d'après la question 10. c).

**28. b)** On a $z_1 = a + x$, donc $w(z_1) = w(a) + w(x) - 2w(a * x)$ est pair, car $w(a)$ et $w(x)$ sont divisibles par $4$. Le même calcul s'applique à $z_2 = b + x$, et à $z_3 = (a + b) + x$ car $a + b \in H$.

**28. c)** Supposons que $z \in \mathcal{G}$ soit de poids $4$. Les poids de $z_1$, $z_2$, $z_3$ sont trois entiers pairs de somme $4$ : l'un au moins est nul (sinon la somme serait au moins $6$). Donc $x$ est égal à $a$, à $b$ ou à $a + b$ : dans tous les cas $x \in H$. Ainsi $x \in H \cap H' = \{0, \mathbf{1}_8\}$ (question 12).

Alors $z_1$, $z_2$ et $z_3$ sont tous dans $H$, donc de poids $0$, $4$ ou $8$. Leur somme valant $4$, exactement un d'entre eux est non nul, et il est de poids $4$. Par suite $z_1 + z_2 + z_3$, égal à ce mot, est de poids $4$. Or

$$z_1 + z_2 + z_3 = 2a + 2b + 3x = x,$$

de poids $0$ ou $8$ : contradiction. Le code $\mathcal{G}$ n'a donc aucun mot de poids $4$. D'après la question 27, il a $759$ mots de poids $8$.

**29.** Soit $O_1$ et $O_2$ deux octades distinctes, associées aux mots $z$ et $z'$. Le mot $z + z'$ est un mot non nul de $\mathcal{G}$. Son poids est un multiple non nul de $4$, différent de $4$ : il est au moins égal à $8$. La question 7 donne

$$8 \leqslant w(z + z') = 8 + 8 - 2|O_1 \cap O_2|,$$

donc $|O_1 \cap O_2| \leqslant 4$.

*Unicité.* Si une partie à $5$ éléments était contenue dans deux octades distinctes, celles-ci auraient au moins $5$ éléments communs : c'est impossible.

*Existence.* Chaque octade contient $\binom85 = 56$ parties à $5$ éléments. D'après l'unicité, ces parties sont différentes d'une octade à l'autre. Les $759$ octades contiennent donc en tout

$$759 \times 56 = 42\,504$$

parties à $5$ éléments. Or le nombre total de parties à $5$ éléments de $\{1, \dots, 24\}$ est

$$\begin{aligned} \binom{24}{5} &= \frac{24 \times 23 \times 22 \times 21 \times 20}{120} \\ &= 42\,504. \end{aligned}$$

Elles sont donc toutes atteintes.

**30.** Si deux mots distincts de $\mathcal{G}$ sont donnés, leur somme est de poids au moins $8$. Après suppression d'une coordonnée, leurs images diffèrent encore en au moins $7$ positions. En particulier la suppression est injective sur $\mathcal{G}$, et $|\mathcal{G}'| = 2^{12}$.

Pour $c \in \mathbb{F}_2^{23}$, notons $B(c)$ l'ensemble des $y \in \mathbb{F}_2^{23}$ tels que $w(y - c) \leqslant 3$. Son cardinal est

$$\begin{aligned} & \binom{23}{0} + \binom{23}{1} + \binom{23}{2} + \binom{23}{3} \\ &= 1 + 23 + 253 + 1771 = 2048 = 2^{11}. \end{aligned}$$

*Unicité.* Si $y \in B(c) \cap B(c')$ avec $c, c' \in \mathcal{G}'$, alors, d'après la question 7, $w(c - c') \leqslant w(y - c) + w(y - c') \leqslant 6 < 7$, donc $c = c'$. Les ensembles $B(c)$, pour $c \in \mathcal{G}'$, sont ainsi deux à deux disjoints.

*Existence.* Leur réunion a $2^{12} \times 2^{11} = 2^{23}$ éléments : c'est $\mathbb{F}_2^{23}$ tout entier.

:::remarque Ce que démontre ce problème
Les polynômes énumérateurs des codes autoduaux et doublement pairs sont des polynômes en $\theta$ et $\varphi$ (**théorème de Gleason**). En longueur $24$, cette contrainte algébrique suffit à compter les mots d'un code avant même de le construire. Le code $\mathcal{G}$ est le **code de Golay étendu**. Les questions 29 et 30 disent que ses octades forment un système de Steiner $S(5, 8, 24)$, et que le code poinçonné $\mathcal{G}'$ (une coordonnée supprimée) corrige trois erreurs sans gaspiller un seul mot : c'est un **code parfait**.
:::`,
        bareme: ['Question 26 : 0,5 point, dont la moitié pour la non-équivalence', 'Question 27 : 0,5 point', 'Question 28 : 1 point, dont 0,5 pour la question c)', 'Question 29 : 0,5 point', 'Question 30 : 0,5 point'],
        conseils: r`Cette partie récompense les candidats qui ont lu tout le sujet : les questions 26 à 30 se traitent en admettant le théorème de Gleason. Les questions 29 et 30 ont la même structure, « au plus un, puis on compte, donc exactement un » : annoncer ce plan avant de calculer. À la question 26. c), pour montrer que deux objets ne sont pas équivalents, il faut un **invariant** ; comparer deux bases ne prouve rien. Contrôler les totaux, $256$ et $4096$, prend dix secondes et évite les fautes de calcul.`
      }
    ]
  });

  // -------------------------------------------------------------------------
  // Analyse et probabilités : théorèmes de Raïkov et de Cramér
  // -------------------------------------------------------------------------
  window.MATHS_SUJETS.push({
    id: 'agreg-externe-ap-1',
    level: 'agreg',
    concours: 'Agrégation externe de mathématiques, concours standard',
    epreuve: 'Composition d’analyse et probabilités',
    titre: 'Sujet 1 : décomposer une loi, théorèmes de Raïkov et de Cramér',
    duree: '6 h', points: 20, calculatrice: false, noteCalculatrice: 'Calculatrices, documents et appareils électroniques sont interdits à cette épreuve.',
    titreTag: 'Agrégation externe : sujet corrigé, analyse et probabilités',
    description: 'Sujet original d’analyse et probabilités pour l’agrégation externe : fonctions caractéristiques, holomorphie, théorème de Cramér. Corrigé, barème.',
    intro: r`Deux exercices, puis un problème en cinq parties : si une somme de deux variables aléatoires indépendantes suit une loi normale, ou presque, en est-il de même de chacune des deux ? La réponse passe par les fonctions entières, les fonctions caractéristiques et le théorème d'Ascoli.`,
    chapitres: ['agreg-06', 'agreg-08', 'agreg-12', 'agreg-13', 'agreg-14', 'agreg-16', 'agreg-17', 'agreg-18', 'agreg-19', 'agreg-20', 'agreg-21', 'agreg-26'],
    parties: [
      {
        titre: 'Exercice 1 : la loi uniforme se décompose', points: 2, duree: '35 min', chapitres: ['agreg-20', 'agreg-21'],
        enonce: r`Le sujet comprend deux exercices et un problème. Les questions sont numérotées de 1 à 30, sans interruption. L'exercice 2 sert dans les parties III et IV du problème ; l'exercice 1 n'est utilisé qu'à la question 25. c). Tout résultat de l'énoncé peut être admis pour traiter la suite, à condition de citer le numéro de la question.

### Conventions, valables dans tout le sujet

Les variables aléatoires sont réelles et définies sur des espaces probabilisés. La **fonction caractéristique** d'une variable aléatoire $X$ est la fonction $\varphi_X : \mathbb{R} \to \mathbb{C}$, $t \mapsto \mathbb{E}(e^{itX})$. On rappelle qu'elle est continue, bornée par $1$, qu'elle vaut $1$ en $0$, qu'elle vérifie $\varphi_X(-t) = \overline{\varphi_X(t)}$ et qu'elle **caractérise la loi** de $X$. Si $X$ et $Y$ sont indépendantes, $\varphi_{X+Y} = \varphi_X\varphi_Y$.

On pourra utiliser le **théorème de Lévy** :

- une suite $(X_n)$ converge en loi vers $X$ si et seulement si $\varphi_{X_n}(t) \to \varphi_X(t)$ pour tout $t \in \mathbb{R}$ ;
- si $\varphi_{X_n}$ converge simplement sur $\mathbb{R}$ vers une fonction **continue en** $0$, cette limite est la fonction caractéristique d'une variable aléatoire.

### Exercice 1

**1.** Soit $U$ une variable aléatoire de loi uniforme sur $[-1 ; 1]$. Calculer $\varphi_U$.

Soit $(\varepsilon_k)_{k \geqslant 1}$ une suite de variables aléatoires indépendantes, à valeurs dans $\{-1, 1\}$, telles que $\mathbb{P}(\varepsilon_k = 1) = \mathbb{P}(\varepsilon_k = -1) = \frac12$. Pour $n \geqslant 1$, on pose $S_n = \displaystyle\sum_{k=1}^n\frac{\varepsilon_k}{2^k}$.

**2. a)** Montrer que $(S_n)$ converge en tout point vers une variable aléatoire $S$.

**2. b)** Montrer que, pour tout $t \in \mathbb{R}$ et tout $n \geqslant 1$,

$$2^n\sin\Big(\frac{t}{2^n}\Big)\,\varphi_{S_n}(t) = \sin t.$$

**2. c)** En déduire que $S$ suit la loi uniforme sur $[-1 ; 1]$.

**3.** On pose $S' = \displaystyle\sum_{j=1}^{+\infty}\frac{\varepsilon_{2j}}{4^j}$ et $S'' = \displaystyle\sum_{j=1}^{+\infty}\frac{\varepsilon_{2j-1}}{2^{2j-1}}$. Montrer que $S'$ et $S''$ sont indépendantes, que $|S'| \geqslant \frac16$, et qu'aucune des deux ne suit une loi uniforme sur un intervalle. Conclure : la loi uniforme sur $[-1 ; 1]$ est la loi d'une somme de deux variables indépendantes dont aucune ne suit une loi uniforme sur un intervalle.`,
        corrige: r`**1.** On a $\varphi_U(0) = 1$. Pour $t \neq 0$, le théorème de transfert donne

$$\begin{aligned} \varphi_U(t) &= \frac12\int_{-1}^1e^{itx}\,dx = \frac{e^{it} - e^{-it}}{2it} \\ &= \frac{\sin t}{t}. \end{aligned}$$

**2. a)** Pour tout $\omega$, $\left|\dfrac{\varepsilon_k(\omega)}{2^k}\right| = \dfrac{1}{2^k}$, terme général d'une série convergente. La série $\sum\frac{\varepsilon_k(\omega)}{2^k}$ converge donc absolument. Sa somme $S$ est mesurable, comme limite simple de variables aléatoires.

**2. b)** Pour $k \geqslant 1$, la variable $\frac{\varepsilon_k}{2^k}$ a pour fonction caractéristique $t \mapsto \cos\frac{t}{2^k}$. Par indépendance, $\varphi_{S_n}(t) = \prod_{k=1}^n\cos\frac{t}{2^k}$.

Montrons la formule par récurrence sur $n$. Pour $n = 1$, $2\sin\frac t2\cos\frac t2 = \sin t$. Supposons-la vraie au rang $n$. Comme $2\sin\frac{t}{2^{n+1}}\cos\frac{t}{2^{n+1}} = \sin\frac{t}{2^n}$,

$$\begin{aligned} & 2^{n+1}\sin\Big(\frac{t}{2^{n+1}}\Big)\varphi_{S_{n+1}}(t) \\ &= 2^{n+1}\sin\Big(\frac{t}{2^{n+1}}\Big)\cos\Big(\frac{t}{2^{n+1}}\Big)\varphi_{S_n}(t) \\ &= 2^n\sin\Big(\frac{t}{2^n}\Big)\varphi_{S_n}(t) = \sin t. \end{aligned}$$

**2. c)** Soit $t \neq 0$. Quand $n \to +\infty$, $2^n\sin\frac{t}{2^n} \to t \neq 0$. Pour $n$ assez grand, on peut donc diviser, et $\varphi_{S_n}(t) \to \frac{\sin t}{t}$. Par ailleurs $S_n \to S$ en tout point et $|e^{itS_n}| = 1$ : le théorème de convergence dominée donne $\varphi_{S_n}(t) \to \varphi_S(t)$. Donc $\varphi_S(t) = \frac{\sin t}{t} = \varphi_U(t)$ pour $t \neq 0$, et aussi pour $t = 0$. La fonction caractéristique caractérise la loi : $S$ suit la loi uniforme sur $[-1 ; 1]$.

**3.** La variable $S'$ est une fonction mesurable de la famille $(\varepsilon_{2j})_{j \geqslant 1}$, et $S''$ de la famille $(\varepsilon_{2j-1})_{j \geqslant 1}$. Ces deux familles disjointes de variables indépendantes engendrent des tribus indépendantes, donc $S'$ et $S''$ sont indépendantes.

L'inégalité triangulaire donne

$$\begin{aligned} |S'| &\geqslant \frac14 - \sum_{j=2}^{+\infty}\frac{1}{4^j} \\ &= \frac14 - \frac{1/16}{1 - 1/4} = \frac14 - \frac{1}{12} = \frac16. \end{aligned}$$

Supposons que $S'$ suive la loi uniforme sur un intervalle d'extrémités $a < b$. Les suites $(\varepsilon_k)$ et $(-\varepsilon_k)$ ont la même loi, donc $S'$ et $-S'$ aussi ; comme $S'$ est bornée, $\mathbb{E}(S') = 0$, d'où $a = -b$. Alors $\mathbb{P}\big(|S'| < \frac16\big) = \min\big(1, \frac{1}{6b}\big) > 0$, ce qui contredit $|S'| \geqslant \frac16$.

Enfin $S'' = 2\sum_{j \geqslant 1}\frac{\varepsilon_{2j-1}}{4^j}$ a la même loi que $2S'$. Si $S''$ suivait une loi uniforme sur un intervalle, $\frac12S''$ aussi, donc $S'$ aussi : c'est exclu.

Comme $S = S' + S''$ (la série converge absolument, on peut regrouper ses termes), la loi uniforme sur $[-1 ; 1]$ se décompose bien en deux lois qui ne sont pas uniformes sur un intervalle.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 1 point, dont 0,5 pour le passage à la limite', 'Question 3 : 0,5 point'],
        conseils: r`À la question 2. c), deux limites sont en jeu : celle de la formule explicite et celle de $\varphi_{S_n}(t)$ vers $\varphi_S(t)$. La seconde demande un théorème, cité avec sa domination. Attention à la division par $\sin\frac{t}{2^n}$, qui peut s'annuler pour les petites valeurs de $n$ : préciser « pour $n$ assez grand » vaut des points. À la question 3, l'indépendance de $S'$ et $S''$ se justifie par le regroupement de familles disjointes.`
      },
      {
        titre: 'Exercice 2 : fonctions entières à croissance contrôlée', points: 2.5, duree: '40 min', chapitres: ['agreg-18'],
        enonce: r`Une **fonction entière** est une fonction holomorphe sur $\mathbb{C}$. Le but de l'exercice est de montrer qu'une fonction entière sans zéro, dont le module ne croît pas trop vite, est l'exponentielle d'un polynôme.

Soit $h$ une fonction entière, $h(z) = \sum_{n \geqslant 0}a_nz^n$ son développement en série entière, et $u = \operatorname{Re}h$ sa partie réelle. Pour $r > 0$, on pose $M(r) = \displaystyle\max_{|z| = r}u(z)$.

**4. a)** Montrer que, pour tout $r > 0$ et tout entier $n \geqslant 1$,

$$a_nr^n = \frac1\pi\int_0^{2\pi}u(re^{i\theta})e^{-in\theta}\,d\theta,$$

et que $2\operatorname{Re}a_0 = \dfrac1\pi\displaystyle\int_0^{2\pi}u(re^{i\theta})\,d\theta$.

**4. b)** En déduire que, pour tout $r > 0$ et tout $n \geqslant 1$, $|a_n|r^n \leqslant 4\max(M(r), 0) - 2\operatorname{Re}a_0$. *On pourra écrire $|u| + u = 2\max(u, 0)$.*

**5.** On suppose qu'il existe des réels $A \geqslant 0$, $B \geqslant 0$ et un entier $p \geqslant 1$ tels que $u(z) \leqslant A + B|z|^p$ pour tout $z \in \mathbb{C}$. Montrer que $h$ est un polynôme de degré au plus $p$.

**6.** Soit $F$ une fonction entière qui ne s'annule pas. Montrer qu'il existe une fonction entière $h$ telle que $F = e^h$.

**7. a)** Soit $F$ une fonction entière qui ne s'annule pas. On suppose qu'il existe $K > 0$, $B \geqslant 0$ et un entier $p \geqslant 1$ tels que $|F(z)| \leqslant Ke^{B|z|^p}$ pour tout $z \in \mathbb{C}$. Montrer que $F = e^Q$, où $Q$ est un polynôme de degré au plus $p$.

**7. b)** Montrer, par un exemple non polynomial, que la conclusion est fausse si l'on ne suppose pas que $F$ ne s'annule pas.`,
        corrige: r`**4. a)** Fixons $r > 0$. La série entière converge normalement sur le cercle $|z| = r$, car son rayon de convergence est infini. On peut donc intégrer terme à terme

$$\begin{aligned} 2u(re^{i\theta}) &= h(re^{i\theta}) + \overline{h(re^{i\theta})} \\ &= \sum_{k \geqslant 0}a_kr^ke^{ik\theta} + \sum_{k \geqslant 0}\overline{a_k}r^ke^{-ik\theta}, \end{aligned}$$

après multiplication par $e^{-in\theta}$. Comme $\int_0^{2\pi}e^{ij\theta}\,d\theta$ vaut $2\pi$ si $j = 0$ et $0$ si $j \in \mathbb{Z}^*$ :

- pour $n \geqslant 1$, seul le terme $k = n$ de la première somme contribue, car $-k - n \neq 0$ dans la seconde. On obtient $2\int_0^{2\pi}u(re^{i\theta})e^{-in\theta}\,d\theta = 2\pi a_nr^n$ ;
- pour $n = 0$, les deux termes $k = 0$ contribuent, et $2\int_0^{2\pi}u(re^{i\theta})\,d\theta = 2\pi(a_0 + \overline{a_0}) = 4\pi\operatorname{Re}a_0$.

Ce sont les deux formules demandées.

**4. b)** Pour $n \geqslant 1$, la première formule donne $|a_n|r^n \leqslant \frac1\pi\int_0^{2\pi}|u(re^{i\theta})|\,d\theta$. En ajoutant la seconde,

$$\begin{aligned} & |a_n|r^n + 2\operatorname{Re}a_0 \\ &\leqslant \frac1\pi\int_0^{2\pi}\big(|u| + u\big)(re^{i\theta})\,d\theta \\ &= \frac2\pi\int_0^{2\pi}\max\big(u(re^{i\theta}), 0\big)\,d\theta \\ &\leqslant \frac2\pi \times 2\pi\max(M(r), 0). \end{aligned}$$

**5.** Soit $n > p$. L'hypothèse donne $\max(M(r), 0) \leqslant A + Br^p$. La question 4 donne donc, pour tout $r > 0$,

$$|a_n| \leqslant \frac{4(A + Br^p) - 2\operatorname{Re}a_0}{r^n}.$$

Le membre de droite tend vers $0$ quand $r \to +\infty$, car $n > p \geqslant 1$. Donc $a_n = 0$ pour tout $n > p$ : $h$ est un polynôme de degré au plus $p$.

**6.** La fonction $\frac{F'}{F}$ est holomorphe sur $\mathbb{C}$, car $F$ ne s'annule pas. L'ouvert $\mathbb{C}$ est convexe, donc cette fonction y admet une primitive holomorphe $h_0$. Alors

$$\big(Fe^{-h_0}\big)' = \big(F' - Fh_0'\big)e^{-h_0} = 0.$$

Comme $\mathbb{C}$ est connexe, $Fe^{-h_0}$ est une constante $\kappa$, non nulle. L'exponentielle est surjective de $\mathbb{C}$ sur $\mathbb{C}^*$ : il existe $\kappa_0 \in \mathbb{C}$ tel que $\kappa = e^{\kappa_0}$. La fonction $h = h_0 + \kappa_0$ convient.

**7. a)** Soit $h$ une fonction entière telle que $F = e^h$ (question 6). On a $|F| = e^{\operatorname{Re}h}$, donc

$$\begin{aligned} \operatorname{Re}h(z) &= \ln|F(z)| \\ &\leqslant \ln K + B|z|^p \\ &\leqslant \max(\ln K, 0) + B|z|^p. \end{aligned}$$

La question 5, avec $A = \max(\ln K, 0)$, montre que $h$ est un polynôme de degré au plus $p$.

**7. b)** Prenons $F(z) = \sin z = \dfrac{e^{iz} - e^{-iz}}{2i}$. On a $|F(z)| \leqslant \frac{e^{|z|} + e^{|z|}}{2} = e^{|z|}$ : la majoration est vraie avec $p = 1$. Mais $F(0) = 0$, alors qu'une exponentielle ne s'annule jamais. Donc $F$ n'est pas de la forme $e^Q$.`,
        bareme: ['Question 4 : 1 point, dont 0,5 pour l’inégalité b)', 'Question 5 : 0,5 point', 'Question 6 : 0,5 point', 'Question 7 : 0,5 point'],
        conseils: r`On ne contrôle ici que la **partie réelle** de $h$, et seulement par le haut : les inégalités de Cauchy ne s'appliquent pas directement, et le dire montre que l'on a compris l'exercice. À la question 6, écrire « $h = \ln F$ » est sanctionné : il n'existe pas de logarithme holomorphe sur $\mathbb{C}^*$. La construction par primitive demande un ouvert étoilé ou simplement connexe, à citer.`
      },
      {
        titre: 'Problème, partie I : fonction caractéristique et moments', points: 2, duree: '35 min', chapitres: ['agreg-17', 'agreg-19', 'agreg-20'],
        enonce: r`### Présentation du problème

L'exercice 1 montre que les termes d'une somme de variables indépendantes peuvent avoir une loi très différente de celle de la somme. On établit ici que la loi de Poisson et la loi normale se comportent tout autrement :

- **théorème de Raïkov** (partie III) : si la somme de deux variables indépendantes à valeurs dans $\mathbb{N}$ suit une loi de Poisson, chacune suit une loi de Poisson ;
- **théorème de Cramér** (partie IV) : si la somme de deux variables indépendantes suit une loi normale, chacune suit une loi normale ;
- **stabilité** (partie V) : si la somme est *presque* de loi normale, chacune l'est aussi.

La partie II donne une autre caractérisation de la loi normale ; elle utilise les questions 8 et 9. La partie III n'utilise que l'exercice 2. La partie IV utilise l'exercice 2 et la question 9 ; la partie V utilise les questions 8, 9 et 10 et le théorème de Cramér, que l'on pourra admettre.

**Convention.** Pour $m \in \mathbb{R}$ et $\sigma \geqslant 0$, on note $\mathcal{N}(m, \sigma^2)$ la loi normale d'espérance $m$ et de variance $\sigma^2$. Si $\sigma = 0$, c'est par convention la loi d'une variable presque sûrement égale à $m$. De même, $\mathcal{P}(0)$ désigne la loi d'une variable presque sûrement nulle.

### Partie I

Soit $X$ une variable aléatoire, de fonction caractéristique $\varphi$.

**8. a)** On suppose $\mathbb{E}(|X|) < +\infty$. Montrer que $\varphi$ est de classe $C^1$, que $\varphi'(t) = i\,\mathbb{E}(Xe^{itX})$ pour tout $t \in \mathbb{R}$, et que $|\varphi(t) - \varphi(s)| \leqslant \mathbb{E}(|X|)\,|t - s|$ pour tous $s, t \in \mathbb{R}$.

**8. b)** On suppose $\mathbb{E}(X^2) < +\infty$. Montrer que $\varphi$ est de classe $C^2$ et que $\varphi''(t) = -\mathbb{E}(X^2e^{itX})$ pour tout $t \in \mathbb{R}$.

**9.** Soit $Z$ une variable de loi $\mathcal{N}(0, 1)$. Montrer que $\varphi_Z$ est solution d'une équation différentielle linéaire du premier ordre. En déduire $\varphi_Z$, puis la fonction caractéristique de la loi $\mathcal{N}(m, \sigma^2)$.

**10. a)** On suppose $\mathbb{E}(X^2) < +\infty$. Montrer que, pour tout réel $s \neq 0$,

$$\frac{2\big(1 - \operatorname{Re}\varphi(s)\big)}{s^2} \leqslant \mathbb{E}(X^2).$$

**10. b)** Réciproquement, on suppose qu'il existe un réel $K$ tel que $\dfrac{2(1 - \operatorname{Re}\varphi(s))}{s^2} \leqslant K$ pour tout réel $s \neq 0$. Montrer que $\mathbb{E}(X^2) \leqslant K$.`,
        corrige: r`**8. a)** Pour tout $\omega$, la fonction $t \mapsto e^{itX(\omega)}$ est de classe $C^1$ sur $\mathbb{R}$, de dérivée $t \mapsto iX(\omega)e^{itX(\omega)}$, dont le module est majoré par $|X(\omega)|$. Cette majoration est indépendante de $t$, et $|X|$ est intégrable. Le théorème de dérivation sous le signe $\int$ montre que $\varphi$ est de classe $C^1$, avec $\varphi'(t) = \mathbb{E}(iXe^{itX}) = i\,\mathbb{E}(Xe^{itX})$.

Donc $|\varphi'| \leqslant \mathbb{E}(|X|)$ sur $\mathbb{R}$, et l'inégalité des accroissements finis donne la majoration demandée.

**8. b)** Si $\mathbb{E}(X^2) < +\infty$, alors $\mathbb{E}(|X|) < +\infty$, car $|X| \leqslant 1 + X^2$. On applique le même théorème à $t \mapsto iXe^{itX}$, de dérivée $-X^2e^{itX}$, dominée par $X^2$, intégrable. Donc $\varphi'$ est de classe $C^1$ et $\varphi''(t) = -\mathbb{E}(X^2e^{itX})$.

**9.** La variable $Z$ est intégrable, donc la question 8 s'applique. Une intégration par parties donne

$$\begin{aligned} \varphi_Z'(t) &= \frac{i}{\sqrt{2\pi}}\int_{\mathbb{R}}xe^{-x^2/2}e^{itx}\,dx \\ &= \frac{i}{\sqrt{2\pi}}\Big[-e^{-x^2/2}e^{itx}\Big]_{-\infty}^{+\infty} \\ &\quad + \frac{i \times it}{\sqrt{2\pi}}\int_{\mathbb{R}}e^{-x^2/2}e^{itx}\,dx \\ &= -t\,\varphi_Z(t). \end{aligned}$$

Le crochet est nul, car $|e^{-x^2/2}e^{itx}| = e^{-x^2/2}$ tend vers $0$ à l'infini. Avec $\varphi_Z(0) = 1$, l'unique solution est $\varphi_Z(t) = e^{-t^2/2}$.

Si $\sigma \geqslant 0$, la variable $m + \sigma Z$ suit la loi $\mathcal{N}(m, \sigma^2)$ (y compris pour $\sigma = 0$, avec la convention). Sa fonction caractéristique est

$$t \mapsto e^{imt}\varphi_Z(\sigma t) = \exp\Big(imt - \frac{\sigma^2t^2}{2}\Big).$$

**10. a)** Pour tout réel $v$, $1 - \cos v \leqslant \frac{v^2}{2}$, car $1 - \cos v = 2\sin^2\frac v2$ et $|\sin\frac v2| \leqslant \frac{|v|}{2}$. Avec $v = sX$ et par croissance de l'espérance,

$$\begin{aligned} 1 - \operatorname{Re}\varphi(s) &= \mathbb{E}\big(1 - \cos(sX)\big) \\ &\leqslant \frac{s^2}{2}\mathbb{E}(X^2). \end{aligned}$$

**10. b)** Pour $k \geqslant 1$, posons $s_k = \frac1k$ et $T_k = \dfrac{2(1 - \cos(s_kX))}{s_k^2} \geqslant 0$. Comme $1 - \cos v \sim \frac{v^2}{2}$ en $0$, on a $T_k(\omega) \to X(\omega)^2$ pour tout $\omega$ (c'est immédiat si $X(\omega) = 0$). Le lemme de Fatou, applicable car les $T_k$ sont positives, donne

$$\begin{aligned} \mathbb{E}(X^2) &= \mathbb{E}\Big(\liminf_{k \to +\infty}T_k\Big) \\ &\leqslant \liminf_{k \to +\infty}\mathbb{E}(T_k) \\ &= \liminf_{k \to +\infty}\frac{2(1 - \operatorname{Re}\varphi(s_k))}{s_k^2} \leqslant K. \end{aligned}$$`,
        bareme: ['Question 8 : 0,5 point', 'Question 9 : 0,5 point', 'Question 10 : 1 point, dont 0,5 pour l’emploi correct du lemme de Fatou'],
        conseils: r`Questions de cours, donc rédaction exigeante : une dérivation sous l'espérance s'écrit avec sa domination, **indépendante de $t$** et intégrable. À la question 10. b), le théorème de convergence dominée est inutilisable, car on ignore si $X^2$ est intégrable : c'est ce que l'on cherche. Le lemme de Fatou est l'outil prévu ; signaler la positivité.`
      },
      {
        titre: 'Problème, partie II : moyenne et variance empiriques', points: 3.5, duree: '1 h', chapitres: ['agreg-08', 'agreg-16', 'agreg-20', 'agreg-21'],
        enonce: r`Soit $n \geqslant 2$ un entier et $X_1, \dots, X_n$ des variables aléatoires indépendantes et de même loi, telles que $\mathbb{E}(X_1^2) < +\infty$. On note $m$ leur espérance, $\sigma^2$ leur variance, supposée **strictement positive**, et $\varphi$ leur fonction caractéristique. On pose

$$\begin{aligned} & S = \sum_{j=1}^nX_j, \qquad \overline X = \frac Sn, \\ & V = \frac1n\sum_{j=1}^n\big(X_j - \overline X\big)^2. \end{aligned}$$

On se propose de démontrer que $\overline X$ et $V$ sont indépendantes **si et seulement si** la loi commune des $X_j$ est une loi normale.

**11.** Montrer que $V = \dfrac1n\displaystyle\sum_{j=1}^nX_j^2 - \overline X^2$ et que $\mathbb{E}(V) = \dfrac{n-1}{n}\sigma^2$.

**12.** Montrer que, pour tout $t \in \mathbb{R}$,

$$\begin{aligned} & \mathbb{E}\big(Ve^{itS}\big) \\ &= \frac{n-1}{n}\,\varphi(t)^{n-2}\Big(\varphi'(t)^2 - \varphi''(t)\varphi(t)\Big), \end{aligned}$$

avec la convention $\varphi(t)^0 = 1$.

**13.** On suppose que $\overline X$ et $V$ sont indépendantes. Montrer que, pour tout réel $t$ tel que $\varphi(t) \neq 0$,

$$\varphi''(t)\varphi(t) - \varphi'(t)^2 = -\sigma^2\varphi(t)^2.$$

**14.** On garde l'hypothèse de la question 13.

**14. a)** Soit $J$ un intervalle ouvert contenant $0$ sur lequel $\varphi$ ne s'annule pas. En étudiant $\dfrac{\varphi'}{\varphi}$, montrer que $\varphi(t) = \exp\Big(imt - \dfrac{\sigma^2t^2}{2}\Big)$ pour tout $t \in J$.

**14. b)** Montrer que $\varphi$ ne s'annule pas sur $\mathbb{R}$. Conclure.

**15.** Réciproquement, on suppose que les $X_j$ suivent la loi $\mathcal{N}(m, \sigma^2)$. Montrer que $\overline X$ et $V$ sont indépendantes. *On pourra écrire $X_j = m + \sigma Z_j$ et transformer le vecteur $(Z_1, \dots, Z_n)$ par une matrice orthogonale dont la première ligne est $\big(\frac{1}{\sqrt n}, \dots, \frac{1}{\sqrt n}\big)$.*`,
        corrige: r`**11.** En développant,

$$\begin{aligned} V &= \frac1n\sum_{j=1}^nX_j^2 - \frac2n\overline X\sum_{j=1}^nX_j + \overline X^2 \\ &= \frac1n\sum_{j=1}^nX_j^2 - \overline X^2. \end{aligned}$$

On a $\mathbb{E}(X_j^2) = \sigma^2 + m^2$. Par indépendance, $\operatorname{Var}(\overline X) = \frac{\sigma^2}{n}$, donc $\mathbb{E}(\overline X^2) = \frac{\sigma^2}{n} + m^2$. Par différence, $\mathbb{E}(V) = \sigma^2 - \frac{\sigma^2}{n} = \frac{n-1}{n}\sigma^2$.

**12.** Toutes les espérances ci-dessous sont celles de variables intégrables, car $\mathbb{E}(X_1^2) < +\infty$ et $|X_jX_k| \leqslant \frac12(X_j^2 + X_k^2)$. D'après la question 8, $\mathbb{E}(X_1e^{itX_1}) = -i\varphi'(t)$ et $\mathbb{E}(X_1^2e^{itX_1}) = -\varphi''(t)$. En écrivant $e^{itS} = \prod_je^{itX_j}$ et en utilisant l'indépendance :

- pour tout $j$, $\mathbb{E}(X_j^2e^{itS}) = -\varphi''(t)\varphi(t)^{n-1}$ ;
- pour $j \neq k$, $\mathbb{E}(X_jX_ke^{itS}) = (-i\varphi'(t))^2\varphi(t)^{n-2} = -\varphi'(t)^2\varphi(t)^{n-2}$.

En développant $\overline X^2 = \frac{1}{n^2}\Big(\sum_jX_j^2 + \sum_{j \neq k}X_jX_k\Big)$, où la seconde somme a $n(n-1)$ termes,

$$\begin{aligned} \mathbb{E}(\overline X^2e^{itS}) &= -\frac1n\varphi''(t)\varphi(t)^{n-1} \\ &\quad - \frac{n-1}{n}\varphi'(t)^2\varphi(t)^{n-2}. \end{aligned}$$

La question 11 donne alors

$$\begin{aligned} & \mathbb{E}(Ve^{itS}) \\ &= -\varphi''(t)\varphi(t)^{n-1} + \frac1n\varphi''(t)\varphi(t)^{n-1} \\ &\quad + \frac{n-1}{n}\varphi'(t)^2\varphi(t)^{n-2} \\ &= \frac{n-1}{n}\varphi(t)^{n-2}\big(\varphi'(t)^2 - \varphi''(t)\varphi(t)\big). \end{aligned}$$

**13.** La variable $V$ est intégrable, et $e^{itS} = e^{itn\overline X}$ est une fonction bornée de $\overline X$. Par indépendance,

$$\mathbb{E}(Ve^{itS}) = \mathbb{E}(V)\,\mathbb{E}(e^{itS}) = \frac{n-1}{n}\sigma^2\varphi(t)^n.$$

En comparant avec la question 12 et en simplifiant par $\frac{n-1}{n} \neq 0$,

$$\varphi(t)^{n-2}\big(\varphi'(t)^2 - \varphi''(t)\varphi(t)\big) = \sigma^2\varphi(t)^n.$$

Si $\varphi(t) \neq 0$, on divise par $\varphi(t)^{n-2}$ et on change les signes.

**14. a)** Sur $J$, la fonction $\psi = \frac{\varphi'}{\varphi}$ est de classe $C^1$ (question 8), et

$$\psi' = \frac{\varphi''\varphi - \varphi'^2}{\varphi^2} = -\sigma^2.$$

De plus $\psi(0) = \varphi'(0) = i\,\mathbb{E}(X_1) = im$. Comme $J$ est un intervalle, $\psi(t) = im - \sigma^2t$ sur $J$. Ainsi $\varphi$ est solution sur $J$ de l'équation différentielle linéaire $y' = (im - \sigma^2t)y$ avec $y(0) = 1$, d'où $\varphi(t) = \exp\big(imt - \frac{\sigma^2t^2}{2}\big)$.

**14. b)** Supposons que $\varphi$ s'annule. Comme $\varphi(-t) = \overline{\varphi(t)}$, l'ensemble de ses zéros est symétrique par rapport à $0$, donc $\{t \geqslant 0 : \varphi(t) = 0\}$ n'est pas vide ; cet ensemble est fermé, car $\varphi$ est continue. Il a donc un plus petit élément $\tau$, et $\tau > 0$ car $\varphi(0) = 1$. Toujours par symétrie, $\varphi$ ne s'annule pas sur $J = {]-\tau ; \tau[}$, et la question a) y donne $|\varphi(t)| = e^{-\sigma^2t^2/2}$. Par continuité en $\tau$, $|\varphi(\tau)| = e^{-\sigma^2\tau^2/2} > 0$ : contradiction.

Donc $\varphi$ ne s'annule pas, et l'on peut prendre $J = \mathbb{R}$. D'après la question 9, $\varphi$ est la fonction caractéristique de la loi $\mathcal{N}(m, \sigma^2)$, qui est donc la loi commune des $X_j$.

**15.** Posons $Z_j = \frac{X_j - m}{\sigma}$. Les $Z_j$ sont indépendantes, de loi $\mathcal{N}(0, 1)$, et le vecteur $Z = (Z_1, \dots, Z_n)$ a pour densité $z \mapsto (2\pi)^{-n/2}e^{-\|z\|^2/2}$ sur $\mathbb{R}^n$.

Le vecteur $\big(\frac{1}{\sqrt n}, \dots, \frac{1}{\sqrt n}\big)$ est de norme $1$. On le complète en une base orthonormale : soit $P$ la matrice orthogonale dont les lignes sont les vecteurs de cette base, celui-ci en premier, et soit $Y = PZ$. Le changement de variables $y = Pz$ est de jacobien $\pm1$ et conserve la norme. Donc $Y$ a la même densité que $Z$ : les variables $Y_1, \dots, Y_n$ sont indépendantes, de loi $\mathcal{N}(0, 1)$.

Notons $\overline Z = \frac1n\sum_jZ_j$. On a $Y_1 = \frac{1}{\sqrt n}\sum_jZ_j = \sqrt n\,\overline Z$, donc $\overline X = m + \sigma\overline Z = m + \frac{\sigma}{\sqrt n}Y_1$. Par ailleurs $X_j - \overline X = \sigma(Z_j - \overline Z)$, et la question 11 appliquée aux $Z_j$ donne

$$\begin{aligned} V &= \frac{\sigma^2}{n}\Big(\sum_{j=1}^nZ_j^2 - n\overline Z^2\Big) \\ &= \frac{\sigma^2}{n}\Big(\sum_{j=1}^nY_j^2 - Y_1^2\Big) \\ &= \frac{\sigma^2}{n}\sum_{j=2}^nY_j^2. \end{aligned}$$

Ainsi $\overline X$ ne dépend que de $Y_1$ et $V$ que de $(Y_2, \dots, Y_n)$ : elles sont indépendantes.`,
        bareme: ['Question 11 : 0,5 point', 'Question 12 : 1 point', 'Question 13 : 0,5 point', 'Question 14 : 1 point, dont 0,5 pour le passage à la droite réelle entière', 'Question 15 : 0,5 point'],
        conseils: r`La question 12 est un calcul : annoncer les deux espérances élémentaires, puis assembler. L'erreur la plus fréquente est le signe de $(-i\varphi')^2$. À la question 14, diviser par $\varphi$ sans avoir montré qu'elle ne s'annule pas coûte la moitié des points : c'est la raison d'être de b). À la question 15, « orthogonal donc indépendant » n'est pas un argument en soi ; c'est l'invariance de la densité gaussienne par les isométries qui conclut.`
      },
      {
        titre: 'Problème, partie III : le théorème de Raïkov', points: 3, duree: '50 min', chapitres: ['agreg-06', 'agreg-14', 'agreg-18', 'agreg-20'],
        enonce: r`Soit $X$ et $Y$ deux variables aléatoires **indépendantes**, à valeurs dans $\mathbb{N}$. Pour $k \in \mathbb{N}$, on note $p_k = \mathbb{P}(X = k)$ et $q_k = \mathbb{P}(Y = k)$. On note $G_X(z) = \sum_{k \geqslant 0}p_kz^k$ et $G_Y(z) = \sum_{k \geqslant 0}q_kz^k$ les séries génératrices, considérées comme des séries entières de la variable complexe $z$.

Dans les questions 16 à 18, on suppose que $X + Y$ suit la loi de Poisson $\mathcal{P}(\lambda)$, avec $\lambda > 0$.

**16.** Montrer que $p_0q_0 = e^{-\lambda}$, puis que $p_k \leqslant \dfrac{e^{-\lambda}}{q_0}\,\dfrac{\lambda^k}{k!}$ pour tout $k \in \mathbb{N}$.

**17. a)** En déduire que $G_X$ est une fonction entière et que $|G_X(z)| \leqslant \dfrac{e^{-\lambda}}{q_0}\,e^{\lambda|z|}$ pour tout $z \in \mathbb{C}$.

**17. b)** Montrer que $G_X(z)G_Y(z) = e^{\lambda(z-1)}$ pour tout $z \in \mathbb{C}$.

**18.** Démontrer le **théorème de Raïkov** : il existe $\mu \in [0 ; \lambda]$ tel que $X$ suive la loi $\mathcal{P}(\mu)$ et $Y$ la loi $\mathcal{P}(\lambda - \mu)$. *On pourra utiliser l'exercice 2.*

**19.** *Le cas de la loi binomiale.* On suppose maintenant que $X + Y$ suit la loi binomiale $\mathcal{B}(n, p)$, avec $n \geqslant 1$ et $0 < p < 1$. Montrer que $G_X$ et $G_Y$ sont des polynômes, puis qu'il existe $k \in \{0, \dots, n\}$ tel que $X$ suive la loi $\mathcal{B}(k, p)$ et $Y$ la loi $\mathcal{B}(n - k, p)$. (On convient que $\mathcal{B}(0, p)$ est la loi d'une variable presque sûrement nulle.)

**20.** *L'indépendance est nécessaire.* Soit $T$ une variable de loi $\mathcal{P}(\lambda)$, avec $\lambda > 0$. En distinguant selon la parité de $T$, construire deux variables $X$ et $Y$ à valeurs dans $\mathbb{N}$, de somme $T$, dont aucune ne suit une loi de Poisson.`,
        corrige: r`**16.** Les variables $X$ et $Y$ sont à valeurs dans $\mathbb{N}$, donc $\{X + Y = 0\} = \{X = 0\} \cap \{Y = 0\}$. Par indépendance, $p_0q_0 = \mathbb{P}(X + Y = 0) = e^{-\lambda}$. En particulier $p_0 > 0$ et $q_0 > 0$.

Pour $k \in \mathbb{N}$, l'événement $\{X = k\} \cap \{Y = 0\}$ est contenu dans $\{X + Y = k\}$. Par indépendance,

$$p_kq_0 \leqslant \mathbb{P}(X + Y = k) = e^{-\lambda}\frac{\lambda^k}{k!},$$

et on divise par $q_0 > 0$.

**17. a)** Pour tout $z \in \mathbb{C}$, $\displaystyle\sum_{k \geqslant 0}p_k|z|^k \leqslant \frac{e^{-\lambda}}{q_0}\sum_{k \geqslant 0}\frac{(\lambda|z|)^k}{k!} = \frac{e^{-\lambda}}{q_0}e^{\lambda|z|} < +\infty$. Le rayon de convergence de $G_X$ est donc infini : $G_X$ est une fonction entière, et la majoration annoncée résulte de l'inégalité triangulaire.

**17. b)** Par symétrie, $G_Y$ est aussi une fonction entière. Les deux séries convergent absolument en tout $z \in \mathbb{C}$. Par indépendance de $X$ et $Y$, leur produit de Cauchy a pour coefficients

$$\begin{aligned} \sum_{j=0}^kp_jq_{k-j} &= \sum_{j=0}^k\mathbb{P}(X = j, Y = k - j) \\ &= \mathbb{P}(X + Y = k). \end{aligned}$$

Donc $G_X(z)G_Y(z) = \displaystyle\sum_{k \geqslant 0}e^{-\lambda}\frac{\lambda^k}{k!}z^k = e^{\lambda(z-1)}$.

**18.** D'après la question 17. b), le produit $G_XG_Y$ ne s'annule pas sur $\mathbb{C}$, donc $G_X$ non plus. Avec la majoration 17. a), la question 7. a) s'applique pour $p = 1$ : il existe $\alpha, \beta \in \mathbb{C}$ tels que $G_X(z) = e^{\alpha z + \beta}$ pour tout $z \in \mathbb{C}$. Or $G_X(1) = \sum p_k = 1$, donc $e^{\alpha + \beta} = 1$ et

$$G_X(z) = e^{\alpha z + \beta} = e^{\alpha(z - 1)}.$$

En dérivant en $1$ (la série entière a un rayon de convergence infini) : $\alpha = G_X'(1) = \sum_kkp_k = \mathbb{E}(X)$, qui est un réel positif ou nul. Posons $\mu = \alpha$. Par unicité du développement en série entière, $p_k = e^{-\mu}\frac{\mu^k}{k!}$ pour tout $k$ : $X$ suit la loi $\mathcal{P}(\mu)$.

Alors $G_Y(z) = \dfrac{e^{\lambda(z-1)}}{e^{\mu(z-1)}} = e^{(\lambda - \mu)(z-1)}$. Le même argument donne $\lambda - \mu = G_Y'(1) = \mathbb{E}(Y) \geqslant 0$, et $Y$ suit la loi $\mathcal{P}(\lambda - \mu)$. En particulier $0 \leqslant \mu \leqslant \lambda$.

**19.** Comme à la question 16, $p_0q_0 = \mathbb{P}(X + Y = 0) = (1-p)^n > 0$, donc $q_0 > 0$. Pour $k > n$, $p_kq_0 \leqslant \mathbb{P}(X + Y = k) = 0$, donc $p_k = 0$. Ainsi $G_X$ est un polynôme, et de même $G_Y$. Leur produit est

$$\begin{aligned} G_X(z)G_Y(z) &= \sum_{k=0}^n\binom nkp^k(1-p)^{n-k}z^k \\ &= (1 - p + pz)^n. \end{aligned}$$

L'anneau $\mathbb{C}[z]$ est factoriel et $1 - p + pz$, de degré $1$, y est irréductible. Le diviseur $G_X$ de $(1 - p + pz)^n$ est donc de la forme $c(1 - p + pz)^k$, avec $c \in \mathbb{C}^*$ et $0 \leqslant k \leqslant n$. Comme $G_X(1) = 1$, on a $c = 1$ : $G_X$ est la série génératrice de la loi $\mathcal{B}(k, p)$, et $X$ suit cette loi. En simplifiant, $G_Y(z) = (1 - p + pz)^{n-k}$ : $Y$ suit la loi $\mathcal{B}(n-k, p)$.

**20.** Posons $X = T\mathbf{1}_{\{T \text{ pair}\}}$ et $Y = T\mathbf{1}_{\{T \text{ impair}\}}$. Ces variables sont à valeurs dans $\mathbb{N}$, et $X + Y = T$.

On a $\mathbb{P}(X = 1) = 0$ et $\mathbb{P}(X = 2) = \mathbb{P}(T = 2) > 0$. Or une loi $\mathcal{P}(\mu)$ avec $\mu > 0$ charge $1$, et la loi $\mathcal{P}(0)$ ne charge pas $2$ : $X$ ne suit pas une loi de Poisson.

De même $\mathbb{P}(Y = 2) = 0$ et $\mathbb{P}(Y = 1) = \mathbb{P}(T = 1) > 0$. Une loi $\mathcal{P}(\mu)$ avec $\mu > 0$ charge $2$, et la loi $\mathcal{P}(0)$ ne charge pas $1$ : $Y$ ne suit pas une loi de Poisson. (D'après le théorème de Raïkov, $X$ et $Y$ ne sont donc pas indépendantes ; on le voit aussi directement, car $\mathbb{P}(X = 2, Y = 1) = 0$.)`,
        bareme: ['Question 16 : 0,5 point', 'Question 17 : 0,5 point', 'Question 18 : 1 point, dont 0,5 pour la détermination complète des paramètres', 'Question 19 : 0,5 point', 'Question 20 : 0,5 point'],
        conseils: r`À la question 18, trois points distinguent une bonne copie : dire pourquoi $G_X$ ne s'annule pas, montrer que $\alpha$ est un **réel positif**, et traiter $Y$. L'identité 17. b) est demandée sur $\mathbb{C}$ entier : la formule habituelle, sur le disque unité, ne suffit pas. La question 19 est indépendante de l'exercice 2 ; elle rappelle qu'un argument d'algèbre remplace parfois l'analyse.`
      },
      {
        titre: 'Problème, partie IV : le théorème de Cramér', points: 4, duree: '1 h 15', chapitres: ['agreg-17', 'agreg-18', 'agreg-20'],
        enonce: r`Soit $X$ et $Y$ deux variables aléatoires réelles **indépendantes**. On suppose que $X + Y$ suit une loi normale $\mathcal{N}(m, \sigma^2)$ avec $\sigma > 0$. On veut montrer que $X$ et $Y$ suivent des lois normales, au sens de la convention de la partie I.

**21. a)** Montrer qu'il suffit de traiter le cas $m = 0$ et $\sigma = 1$.

**21. b)** Soit $Z$ une variable de loi $\mathcal{N}(0, 1)$. Montrer que $\mathbb{P}(|Z| > t) \leqslant 2e^{-t^2/2}$ pour tout $t \geqslant 0$. *On pourra majorer $\mathbb{P}(Z > t)$ à l'aide de $\mathbb{E}(e^{tZ})$.*

Dans la suite de cette partie, on suppose que $X + Y$ suit la loi $\mathcal{N}(0, 1)$.

**22. a)** Justifier l'existence d'un réel $M > 0$ tel que $\mathbb{P}(|Y| \leqslant M) \geqslant \frac12$.

**22. b)** Montrer que, pour tout $t \geqslant M$, $\mathbb{P}(|X| > t) \leqslant 4e^{-(t - M)^2/2}$.

**22. c)** Montrer que $\mathbb{E}\big(e^{X^2/4}\big) = 1 + \displaystyle\int_0^{+\infty}\frac t2\,e^{t^2/4}\,\mathbb{P}(|X| > t)\,dt$, et en déduire que cette espérance est finie.

**23. a)** Montrer que la formule $F_X(z) = \mathbb{E}(e^{izX})$ définit une fonction entière, et que, en posant $K = \mathbb{E}(e^{X^2/4})$,

$$|F_X(z)| \leqslant K\,e^{|z|^2} \qquad\text{pour tout } z \in \mathbb{C}.$$

**23. b)** On définit de même $F_Y$. Montrer que $F_X(z)F_Y(z) = e^{-z^2/2}$ pour tout $z \in \mathbb{C}$.

**24. a)** Montrer qu'il existe $\alpha, \beta \in \mathbb{C}$ tels que $F_X(z) = e^{\alpha z + \beta z^2}$ pour tout $z \in \mathbb{C}$.

**24. b)** Montrer que $\alpha \in i\mathbb{R}$ et que $\beta$ est un réel négatif ou nul. Conclure : c'est le **théorème de Cramér**.

**25. a)** Soit $n \geqslant 2$ et $X_1, \dots, X_n$ des variables indépendantes dont la somme suit une loi normale de variance non nulle. Montrer que chaque $X_j$ suit une loi normale.

**25. b)** Donner deux variables aléatoires dont la somme suit la loi $\mathcal{N}(0, 1)$, sans qu'aucune suive une loi normale.

**25. c)** On remplace la loi $\mathcal{N}(0, 1)$ par la loi uniforme sur $[-1 ; 1]$. Quelle étape de la démonstration tombe en défaut ?`,
        corrige: r`**21. a)** Posons $X' = \frac{X - m}{\sigma}$ et $Y' = \frac Y\sigma$. Ces variables sont indépendantes, et $X' + Y' = \frac{X + Y - m}{\sigma}$ suit la loi $\mathcal{N}(0, 1)$. Si $X'$ et $Y'$ suivent des lois normales, $X = \sigma X' + m$ et $Y = \sigma Y'$ aussi, car une fonction affine d'une variable de loi normale suit une loi normale.

**21. b)** Pour $t \geqslant 0$, on a $\{Z > t\} \subset \{e^{tZ} \geqslant e^{t^2}\}$, et l'inégalité de Markov appliquée à $e^{tZ}$ donne

$$\mathbb{P}(Z > t) \leqslant \mathbb{P}\big(e^{tZ} \geqslant e^{t^2}\big) \leqslant e^{-t^2}\,\mathbb{E}(e^{tZ}).$$

Or, en écrivant $tx - \frac{x^2}{2} = \frac{t^2}{2} - \frac{(x-t)^2}{2}$,

$$\begin{aligned} \mathbb{E}(e^{tZ}) &= \frac{1}{\sqrt{2\pi}}\int_{\mathbb{R}}e^{tx - x^2/2}\,dx \\ &= e^{t^2/2}\,\frac{1}{\sqrt{2\pi}}\int_{\mathbb{R}}e^{-(x-t)^2/2}\,dx \\ &= e^{t^2/2}. \end{aligned}$$

Donc $\mathbb{P}(Z > t) \leqslant e^{-t^2/2}$. Comme $-Z$ a la même loi que $Z$, $\mathbb{P}(|Z| > t) = \mathbb{P}(Z > t) + \mathbb{P}(-Z > t) \leqslant 2e^{-t^2/2}$.

**22. a)** La suite d'événements $\{|Y| \leqslant k\}$, $k \in \mathbb{N}^*$, est croissante et sa réunion est l'univers, car $Y$ est à valeurs réelles. Par continuité croissante, $\mathbb{P}(|Y| \leqslant k) \to 1$ : il suffit de choisir pour $M$ un entier $k$ assez grand.

**22. b)** Soit $t \geqslant M$. Si $|X| > t$ et $|Y| \leqslant M$, alors $|X + Y| \geqslant |X| - |Y| > t - M$. Par indépendance de $X$ et $Y$,

$$\begin{aligned} \frac12\,\mathbb{P}(|X| > t) &\leqslant \mathbb{P}(|Y| \leqslant M)\,\mathbb{P}(|X| > t) \\ &= \mathbb{P}(|X| > t,\ |Y| \leqslant M) \\ &\leqslant \mathbb{P}(|X + Y| > t - M) \\ &\leqslant 2e^{-(t-M)^2/2}, \end{aligned}$$

la dernière inégalité venant de la question 21, car $t - M \geqslant 0$.

**22. c)** Pour tout réel $x$, $e^{x^2/4} = 1 + \displaystyle\int_0^{|x|}\frac t2e^{t^2/4}\,dt = 1 + \int_0^{+\infty}\frac t2e^{t^2/4}\,\mathbf{1}_{\{t < |x|\}}\,dt$. On prend $x = X(\omega)$, puis l'espérance. La fonction $(t, \omega) \mapsto \frac t2e^{t^2/4}\mathbf{1}_{\{t < |X(\omega)|\}}$ est mesurable et positive : le théorème de Fubini-Tonelli permet d'échanger, ce qui donne la formule, avec des valeurs dans $[0 ; +\infty]$.

Sur $[0 ; M]$, l'intégrande est majorée par $\frac M2e^{M^2/4}$. Pour $t \geqslant M$, elle est majorée, d'après b), par

$$\begin{aligned} & 2t\exp\Big(\frac{t^2}{4} - \frac{(t-M)^2}{2}\Big) \\ &= 2t\exp\Big(-\frac{t^2}{4} + Mt - \frac{M^2}{2}\Big), \end{aligned}$$

qui est intégrable sur $[M ; +\infty[$, car négligeable devant $\frac{1}{t^2}$ à l'infini. L'espérance est donc finie.

**23. a)** Pour $z \in \mathbb{C}$ et $x \in \mathbb{R}$, on a $|e^{izx}| = e^{-x\operatorname{Im}z} \leqslant e^{|z||x|}$. De plus, $\big(\frac{|x|}{2} - |z|\big)^2 \geqslant 0$ donne $|z||x| \leqslant \frac{x^2}{4} + |z|^2$. Donc

$$|e^{izX}| \leqslant e^{X^2/4}\,e^{|z|^2}.$$

Le second membre est intégrable d'après la question 22, donc $F_X(z)$ est bien définie. Vérifions les hypothèses du théorème d'holomorphie sous le signe intégral :

- pour tout $\omega$, $z \mapsto e^{izX(\omega)}$ est entière ;
- pour tout $z$, $\omega \mapsto e^{izX(\omega)}$ est mesurable ;
- pour tout $R > 0$ et tout $z$ tel que $|z| \leqslant R$, $|e^{izX}| \leqslant e^{R^2}e^{X^2/4}$, intégrable et indépendante de $z$.

Donc $F_X$ est holomorphe sur $\mathbb{C}$. En prenant l'espérance dans la majoration, $|F_X(z)| \leqslant Ke^{|z|^2}$.

**23. b)** Les variables $X$ et $Y$ jouent des rôles symétriques : $F_Y$ est aussi une fonction entière. Pour $z = t$ réel, $F_X(t)F_Y(t) = \varphi_X(t)\varphi_Y(t) = \varphi_{X+Y}(t) = e^{-t^2/2}$, par indépendance et d'après la question 9. Les deux fonctions entières $F_XF_Y$ et $z \mapsto e^{-z^2/2}$ coïncident sur $\mathbb{R}$, qui possède des points d'accumulation dans l'ouvert connexe $\mathbb{C}$. D'après le principe des zéros isolés, elles sont égales sur $\mathbb{C}$.

**24. a)** Le produit $F_XF_Y$ ne s'annule pas, donc $F_X$ non plus. Avec la question 23. a), la question 7. a) s'applique pour $p = 2$ : $F_X = e^Q$, où $Q$ est un polynôme de degré au plus $2$. Comme $F_X(0) = 1$, on a $Q(0) \in 2i\pi\mathbb{Z}$. En retranchant à $Q$ la constante $Q(0)$, on ne change pas $e^Q$, et l'on obtient $F_X(z) = e^{\alpha z + \beta z^2}$.

**24. b)** Pour $t$ réel, $\varphi_X(-t) = \overline{\varphi_X(t)}$ s'écrit $e^{-\alpha t + \beta t^2} = e^{\overline\alpha t + \overline\beta t^2}$. La fonction

$$\begin{aligned} t \mapsto {} & (-\alpha t + \beta t^2) - (\overline\alpha t + \overline\beta t^2) \\ &= -2\operatorname{Re}(\alpha)\,t + 2i\operatorname{Im}(\beta)\,t^2 \end{aligned}$$

est donc à valeurs dans $2i\pi\mathbb{Z}$. Elle est continue sur $\mathbb{R}$, connexe, et $2i\pi\mathbb{Z}$ est discret : elle est constante, égale à sa valeur $0$ en $0$. Donc $\operatorname{Re}\alpha = 0$ et $\operatorname{Im}\beta = 0$. Enfin $|\varphi_X(t)| = e^{\beta t^2} \leqslant 1$ pour tout $t$, donc $\beta \leqslant 0$.

Écrivons $\alpha = ia$ avec $a \in \mathbb{R}$, et $\beta = -\frac{s^2}{2}$ avec $s \geqslant 0$. Alors $\varphi_X(t) = \exp\big(iat - \frac{s^2t^2}{2}\big)$. D'après la question 9 et l'injectivité de la fonction caractéristique, $X$ suit la loi $\mathcal{N}(a, s^2)$. Par symétrie, $Y$ suit aussi une loi normale. Avec la réduction de la question 21, le théorème de Cramér est démontré.

**25. a)** Soit $j \in \{1, \dots, n\}$. Les variables $X_j$ et $\sum_{k \neq j}X_k$ sont indépendantes (regroupement de familles disjointes), et leur somme suit une loi normale de variance non nulle. Le théorème de Cramér montre que $X_j$ suit une loi normale.

**25. b)** Soit $Z$ de loi $\mathcal{N}(0, 1)$. Posons $X = |Z|$ et $Y = Z - |Z|$, de sorte que $X + Y = Z$. La variable $X$ est positive et n'est pas presque sûrement constante. Or une loi normale de variance non nulle charge $]-\infty ; 0[$ et $]0 ; +\infty[$, et une loi normale de variance nulle est constante : $X$ ne suit pas une loi normale. De même $Y \leqslant 0$ et $Y$ n'est pas presque sûrement constante ($Y = 0$ si $Z \geqslant 0$, et $Y = 2Z$ si $Z < 0$) : $Y$ ne suit pas une loi normale.

**25. c)** Les questions 22 et 23 s'adaptent. Comme $|X + Y| \leqslant 1$ presque sûrement, le raisonnement de la question 22. b) donne $\mathbb{P}(|X| > t) = 0$ dès que $t \geqslant M + 1$ : $X$ est presque sûrement bornée, et $Y$ aussi par symétrie. Donc $F_X$ et $F_Y$ sont entières et vérifient la majoration de la question 23. a). Mais on a alors $F_X(z)F_Y(z) = \frac{\sin z}{z}$, qui **s'annule** en $k\pi$, $k \in \mathbb{Z}^*$. On ne peut plus affirmer que $F_X$ est sans zéro, ni donc écrire $F_X = e^Q$ : la question 24. a) tombe en défaut. L'exercice 1 montre d'ailleurs que la conclusion est fausse.`,
        bareme: ['Question 21 : 0,5 point', 'Question 22 : 1 point, dont 0,5 pour l’espérance finie', 'Question 23 : 1 point, dont 0,5 pour le prolongement analytique', 'Question 24 : 1 point, dont 0,5 pour la conclusion b)', 'Question 25 : 0,5 point'],
        conseils: r`C'est le cœur du sujet. L'idée tient en une phrase : une fonction caractéristique qui se prolonge en une fonction entière **sans zéro**, de croissance au plus quadratique dans l'exponentielle, est celle d'une loi normale. Écrire cette phrase avant de se lancer aide le correcteur. Points surveillés : la domination uniforme sur les compacts à la question 23, le recours au principe des zéros isolés pour passer de $\mathbb{R}$ à $\mathbb{C}$, et l'argument de connexité à la question 24. b), sans lequel les conditions sur $\alpha$ et $\beta$ ne sont vraies que modulo $2i\pi$.`
      },
      {
        titre: 'Problème, partie V : stabilité de la décomposition', points: 3, duree: '1 h 05', chapitres: ['agreg-12', 'agreg-13', 'agreg-20', 'agreg-21'],
        enonce: r`Dans cette partie, on admet au besoin le théorème de Cramér (question 24). Soit $\sigma \in {]0 ; 1[}$ et, pour tout $n \in \mathbb{N}$, deux variables aléatoires **indépendantes** $X_n$ et $Y_n$ telles que

$$\begin{aligned} & \mathbb{E}(X_n) = \mathbb{E}(Y_n) = 0, \\ & \operatorname{Var}(X_n) = \sigma^2, \qquad \operatorname{Var}(Y_n) = 1 - \sigma^2. \end{aligned}$$

On suppose que $X_n + Y_n$ **converge en loi** vers la loi $\mathcal{N}(0, 1)$. On note $f_n$ et $g_n$ les fonctions caractéristiques de $X_n$ et de $Y_n$. Le but est de montrer que $X_n$ converge en loi vers $\mathcal{N}(0, \sigma^2)$ et $Y_n$ vers $\mathcal{N}(0, 1 - \sigma^2)$.

**26. a)** Montrer que, pour tout $n$, les fonctions $f_n$ et $g_n$ sont $1$-lipschitziennes sur $\mathbb{R}$.

**26. b)** Montrer que, de toute suite strictement croissante d'entiers, on peut extraire une suite $(n_k)$ telle que $(f_{n_k})$ et $(g_{n_k})$ convergent uniformément sur tout segment de $\mathbb{R}$. *On pourra appliquer le théorème d'Ascoli sur chaque segment $[-N ; N]$, $N \in \mathbb{N}^*$.*

Dans les questions 27 et 28, on fixe une telle suite $(n_k)$, et on note $f$ et $g$ les limites de $(f_{n_k})$ et $(g_{n_k})$.

**27.** Montrer qu'il existe deux variables aléatoires indépendantes $X$ et $Y$, de fonctions caractéristiques $f$ et $g$, et que $X + Y$ suit la loi $\mathcal{N}(0, 1)$.

**28. a)** Montrer que $\mathbb{E}(X^2) \leqslant \sigma^2$ et $\mathbb{E}(Y^2) \leqslant 1 - \sigma^2$. *On pourra utiliser la question 10.*

**28. b)** En déduire que $X$ suit la loi $\mathcal{N}(0, \sigma^2)$ et $Y$ la loi $\mathcal{N}(0, 1 - \sigma^2)$.

**29.** Démontrer que $X_n$ converge en loi vers $\mathcal{N}(0, \sigma^2)$ et $Y_n$ vers $\mathcal{N}(0, 1 - \sigma^2)$.

**30.** *Application.* Soit $(\xi_k)_{k \geqslant 1}$ une suite de variables aléatoires indépendantes, centrées, de variance $1$, **pas nécessairement de même loi**, et $\Sigma_n = \xi_1 + \dots + \xi_n$. Soit $(N_j)$ une suite strictement croissante d'entiers **pairs** strictement positifs. On suppose que $\dfrac{\Sigma_{N_j}}{\sqrt{N_j}}$ converge en loi vers $\mathcal{N}(0, 1)$ quand $j \to +\infty$. Montrer que, si $M_j = \frac{N_j}{2}$, alors $\dfrac{\Sigma_{M_j}}{\sqrt{M_j}}$ converge aussi en loi vers $\mathcal{N}(0, 1)$.`,
        corrige: r`**26. a)** L'inégalité de Cauchy-Schwarz donne $\mathbb{E}(|X_n|) \leqslant \sqrt{\mathbb{E}(X_n^2)} = \sigma \leqslant 1$. D'après la question 8, $f_n$ est donc $1$-lipschitzienne. De même $\mathbb{E}(|Y_n|) \leqslant \sqrt{1 - \sigma^2} \leqslant 1$, et $g_n$ est $1$-lipschitzienne.

**26. b)** Soit $N \in \mathbb{N}^*$. Les restrictions des $f_n$ au segment $[-N ; N]$ forment une partie de $C([-N ; N], \mathbb{C})$ qui est bornée en tout point, car $|f_n| \leqslant 1$, et équicontinue, car les $f_n$ sont $1$-lipschitziennes. D'après le théorème d'Ascoli, elle est relativement compacte pour la norme de la convergence uniforme. De toute suite d'indices, on peut donc extraire une suite le long de laquelle $(f_n)$ converge uniformément sur $[-N ; N]$. Il en est de même pour $(g_n)$, par une seconde extraction.

*Procédé diagonal.* Partons d'une suite strictement croissante d'entiers, notée $(n^{(0)}_k)_k$. On construit par récurrence des extractions successives : la suite $(n^{(N)}_k)_k$ est extraite de $(n^{(N-1)}_k)_k$, et le long de cette suite $(f_n)$ et $(g_n)$ convergent uniformément sur $[-N ; N]$. Posons $n_k = n^{(k)}_k$. La suite $(n_k)$ est strictement croissante, et pour tout $N$, $(n_k)_{k \geqslant N}$ est extraite de $(n^{(N)}_k)_k$. Donc $(f_{n_k})$ et $(g_{n_k})$ convergent uniformément sur chaque $[-N ; N]$, et ainsi sur tout segment.

**27.** La fonction $f$ est continue sur $\mathbb{R}$, comme limite uniforme sur tout segment de fonctions continues. En particulier elle est continue en $0$, et $f_{n_k} \to f$ simplement. Le théorème de Lévy montre que $f$ est la fonction caractéristique d'une loi de probabilité $\mu$ sur $\mathbb{R}$. De même, $g$ est celle d'une loi $\nu$.

Sur l'espace probabilisé $(\mathbb{R}^2, \mathcal{B}(\mathbb{R}^2), \mu \otimes \nu)$, les deux projections $X : (x, y) \mapsto x$ et $Y : (x, y) \mapsto y$ sont indépendantes, de lois $\mu$ et $\nu$.

Soit $t \in \mathbb{R}$. Par indépendance de $X_{n_k}$ et $Y_{n_k}$, $f_{n_k}(t)g_{n_k}(t) = \varphi_{X_{n_k} + Y_{n_k}}(t)$. Le premier membre tend vers $f(t)g(t) = \varphi_{X+Y}(t)$, le second vers $e^{-t^2/2}$ par hypothèse (théorème de Lévy et question 9). Donc $\varphi_{X+Y}(t) = e^{-t^2/2}$ : $X + Y$ suit la loi $\mathcal{N}(0, 1)$.

**28. a)** On a $\mathbb{E}(X_{n_k}^2) = \sigma^2$. La question 10. a) donne, pour tout $k$ et tout $s \neq 0$,

$$\frac{2(1 - \operatorname{Re}f_{n_k}(s))}{s^2} \leqslant \sigma^2.$$

On fixe $s$ et on fait tendre $k$ vers $+\infty$ : $\frac{2(1 - \operatorname{Re}f(s))}{s^2} \leqslant \sigma^2$ pour tout $s \neq 0$. La question 10. b) donne $\mathbb{E}(X^2) \leqslant \sigma^2$. Le même raisonnement donne $\mathbb{E}(Y^2) \leqslant 1 - \sigma^2$.

**28. b)** D'après le théorème de Cramér, $X$ suit une loi $\mathcal{N}(a, s^2)$ et $Y$ une loi $\mathcal{N}(b, s'^2)$. L'espérance et la variance de $X + Y$ donnent $a + b = 0$ et $s^2 + s'^2 = 1$. La question a) s'écrit

$$a^2 + s^2 \leqslant \sigma^2, \qquad b^2 + s'^2 \leqslant 1 - \sigma^2.$$

En ajoutant, $a^2 + b^2 + 1 \leqslant 1$, donc $a = b = 0$. Il reste $s^2 \leqslant \sigma^2$ et $s'^2 \leqslant 1 - \sigma^2$, avec $s^2 + s'^2 = \sigma^2 + (1 - \sigma^2)$ : les deux inégalités sont des égalités. Donc $X$ suit la loi $\mathcal{N}(0, \sigma^2)$ et $Y$ la loi $\mathcal{N}(0, 1 - \sigma^2)$.

**29.** D'après le théorème de Lévy et la question 9, il suffit de montrer que, pour tout $t \in \mathbb{R}$, $f_n(t) \to e^{-\sigma^2t^2/2}$. Supposons que ce soit faux pour un certain $t$. Il existe alors $\eta > 0$ et une suite strictement croissante d'entiers le long de laquelle $|f_n(t) - e^{-\sigma^2t^2/2}| \geqslant \eta$. D'après la question 26, on peut en extraire une suite $(n_k)$ telle que $(f_{n_k})$ et $(g_{n_k})$ convergent uniformément sur tout segment. D'après la question 28, la limite de $f_{n_k}(t)$ est $e^{-\sigma^2t^2/2}$ : contradiction.

Donc $X_n$ converge en loi vers $\mathcal{N}(0, \sigma^2)$. Le même raisonnement s'applique à $Y_n$, avec la limite $\mathcal{N}(0, 1 - \sigma^2)$.

**30.** Pour $j \in \mathbb{N}$, posons

$$X_j = \frac{\Sigma_{M_j}}{\sqrt{N_j}}, \qquad Y_j = \frac{\Sigma_{N_j} - \Sigma_{M_j}}{\sqrt{N_j}}.$$

La variable $X_j$ ne dépend que de $\xi_1, \dots, \xi_{M_j}$ et $Y_j$ que de $\xi_{M_j + 1}, \dots, \xi_{N_j}$ : elles sont indépendantes. Elles sont centrées. Comme $N_j = 2M_j$, chacune est la somme de $M_j$ variables indépendantes de variance $1$, divisée par $\sqrt{N_j}$ : $\operatorname{Var}(X_j) = \operatorname{Var}(Y_j) = \frac{M_j}{N_j} = \frac12$. Enfin $X_j + Y_j = \frac{\Sigma_{N_j}}{\sqrt{N_j}}$ converge en loi vers $\mathcal{N}(0, 1)$.

La question 29, avec $\sigma^2 = \frac12$, montre que $X_j$ converge en loi vers $\mathcal{N}\big(0, \frac12\big)$. Or $\frac{\Sigma_{M_j}}{\sqrt{M_j}} = \sqrt2\,X_j$, dont la fonction caractéristique en $t$ tend vers $\exp\big(-\frac12 \times \frac{(\sqrt2\,t)^2}{2}\big) = e^{-t^2/2}$. D'après le théorème de Lévy, $\frac{\Sigma_{M_j}}{\sqrt{M_j}}$ converge en loi vers $\mathcal{N}(0, 1)$.

:::remarque Ce que démontre ce problème
La loi normale est **indécomposable en autre chose qu'elle-même** : si une somme de variables indépendantes est de loi normale, chaque terme l'est (théorème de Cramér) ; si elle en est proche, chaque terme en est proche (partie V). C'est une réciproque partielle du théorème central limite : si la loi normale apparaît sur la somme entière au temps $N_j$, elle était déjà là sur la première moitié des termes.
:::`,
        bareme: ['Question 26 : 1 point, dont 0,5 pour l’extraction diagonale', 'Question 27 : 0,5 point', 'Question 28 : 0,5 point', 'Question 29 : 0,5 point', 'Question 30 : 0,5 point'],
        conseils: r`Le schéma « compacité, puis identification de la seule limite possible » est à savoir annoncer : il sert dans de nombreux problèmes. À la question 26, rappeler les deux hypothèses du théorème d'Ascoli et décrire l'extraction diagonale. À la question 27, la continuité de $f$ en $0$ est l'hypothèse indispensable du théorème de Lévy. À la question 28, écrire « $\operatorname{Var}(X) = \sigma^2$ par passage à la limite » est faux en général : la convergence en loi ne conserve pas les variances, et c'est pourquoi l'on passe par des inégalités.`
      }
    ]
  });
})();
