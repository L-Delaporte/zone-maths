/**
 * Sujets complets : agrégation interne et CAERPA de mathématiques, deux écrits de 6 h. Contenu original.
 * Forme vérifiée sur les sujets officiels de 2022 à 2026 : vrai ou faux, questions de cours, puis un long problème en parties ; calculatrice interdite.
 * Tout reste dans le programme de l'interne (session 2027). Format : README et scripts/tests/test_sujets.js. Recalcul : scripts/tests/sujets_verify_agreg_interne.js.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const grave = String.fromCharCode(96).repeat(3);
  const py = (s) => '\n\n' + grave + 'python\n' + s + '\n' + grave + '\n\n';
  window.MATHS_SUJETS = window.MATHS_SUJETS || [];

  window.MATHS_SUJETS.push({
    id: 'agreg-interne-1',
    level: 'agreg',
    concours: 'Agrégation de mathématiques, concours interne et CAERPA',
    epreuve: 'Première épreuve écrite (dominante algèbre et géométrie)',
    titre: 'Sujet 1 : matrices circulantes, polygones et jeu des différences',
    duree: '6 h', points: 20, calculatrice: false,
    titreTag: 'Agrégation interne maths : sujet corrigé, écrit 1',
    description: 'Sujet d’entraînement à l’écrit 1 de l’agrégation interne de maths : matrices circulantes, polygones, arithmétique modulo 2. Corrigé complet et barème.',
    intro: r`Un seul endomorphisme, celui qui décale d'un cran les coordonnées, sert de fil conducteur : il relie la réduction des matrices, la géométrie des polygones et un jeu sur les entiers. Le sujet s'adresse aux candidats à l'agrégation interne et au CAERPA ; il se traite sans calculatrice et reste dans le programme de l'interne.`,
    chapitres: ['agreg-26', 'agreg-02', 'agreg-05', 'agreg-06', 'agreg-08', 'agreg-09', 'agreg-04', 'agreg-03'],
    parties: [
      {
        titre: 'Préliminaires : vrai ou faux et questions de cours', points: 3.5, duree: '45 min', chapitres: ['agreg-02', 'agreg-03', 'agreg-05', 'agreg-09'],
        enonce: r`### Objectif et organisation du sujet

Le problème étudie l'application linéaire qui décale les coordonnées d'un vecteur. La **partie I** décrit l'algèbre qu'elle engendre. Les **parties II à IV** en tirent des résultats sur les polygones du plan, jusqu'à un théorème qui transforme tout polygone en polygone régulier (ou, exceptionnellement, en un point). La **partie V** travaille modulo $2$ et décide pour quelles longueurs un jeu très simple sur les entiers se termine toujours.

Les parties II, III et IV utilisent la partie I ; les parties III et IV utilisent la partie II ; la partie IV est indépendante de la partie III. La partie V n'utilise que les questions 6, 8 et 9 : elle est indépendante des parties II à IV, sauf la question 32, qui fait la synthèse du problème. Un résultat de l'énoncé peut être admis pour traiter la suite.

### Notations

• $n$ est un entier, $n \geqslant 2$, et $\omega = e^{2i\pi/n}$.

• Les corps sont commutatifs. Pour un corps $K$, $\mathcal{M}_n(K)$ est l'algèbre des matrices carrées de taille $n$ à coefficients dans $K$, et $I_n$ la matrice identité. Pour $p$ premier, $\mathbb{F}_p$ désigne le corps $\mathbb{Z}/p\mathbb{Z}$.

• Les vecteurs colonnes de $K^n$ sont **numérotés à partir de $0$** : $x = (x_0, x_1, \ldots, x_{n-1})$. Les indices sont pris **modulo $n$** : pour $k \in \mathbb{Z}$, $x_k$ désigne $x_r$, où $r$ est le reste de la division euclidienne de $k$ par $n$. En particulier $x_n = x_0$.

• Le PGCD de deux entiers, ou de deux polynômes (alors pris unitaire), est noté $a \wedge b$.

### Vrai ou faux

Dire si chacune des affirmations suivantes est vraie ou fausse, en justifiant soigneusement la réponse.

**1.** Soient $A$ et $B$ deux matrices de $\mathcal{M}_n(\mathbb{R})$. *Affirmation :* « si $A$ et $B$ sont diagonalisables, alors $A + B$ est diagonalisable. »

**2.** Soient $f$ une application affine du plan dans lui-même et $A_1, \ldots, A_m$ des points du plan. *Affirmation :* « $f$ envoie l'isobarycentre de $A_1, \ldots, A_m$ sur l'isobarycentre de $f(A_1), \ldots, f(A_m)$. »

**3.** *Affirmation :* « pour tout $m \geqslant 3$, le groupe des isométries du plan qui conservent un polygone régulier à $m$ côtés est commutatif. »

**4.** *Affirmation :* « tout anneau commutatif intègre qui a un nombre fini d'éléments est un corps. »

### Trois résultats de cours

**5.** Soient $E$ un $\mathbb{C}$-espace vectoriel de dimension finie non nulle et $u$ un endomorphisme de $E$. On suppose que $P(u) = 0$, où $P = (X - \lambda_1)\cdots(X - \lambda_m)$ et où les complexes $\lambda_1, \ldots, \lambda_m$ sont deux à deux distincts. Pour $1 \leqslant i \leqslant m$, on pose $E_i = \operatorname{Ker}(u - \lambda_i\,\mathrm{id}_E)$ et

$$L_i = \prod_{j \neq i} \frac{X - \lambda_j}{\lambda_i - \lambda_j}.$$

**5. a)** Montrer que $L_1 + \cdots + L_m = 1$ et que $P$ divise $(X - \lambda_i)L_i$ pour tout $i$.

**5. b)** En déduire que $E = E_1 \oplus \cdots \oplus E_m$, que $u$ est diagonalisable et que $L_i(u)$ est la projection sur $E_i$ parallèlement à la somme des autres $E_j$.

**6.** Soient $p$ un nombre premier et $A$ un anneau commutatif dans lequel $p \cdot 1_A = 0$.

**6. a)** Montrer que $p$ divise $\dbinom{p}{k}$ pour $1 \leqslant k \leqslant p - 1$.

**6. b)** En déduire que, pour tous $a_1, \ldots, a_m \in A$ et tout $r \in \mathbb{N}$,

$$(a_1 + \cdots + a_m)^{p^r} = a_1^{p^r} + \cdots + a_m^{p^r}.$$

**7. a)** Soit $j \in \mathbb{Z}$. Montrer que $\displaystyle\sum_{k=0}^{n-1} \omega^{jk}$ vaut $n$ si $n$ divise $j$, et $0$ sinon.

**7. b)** Soit $j$ un entier premier avec $n$. Montrer que les nombres $\omega^{jk}$, pour $0 \leqslant k \leqslant n - 1$, sont les $n$ racines $n$-ièmes de l'unité, chacune obtenue une seule fois.`,
        corrige: r`**1.** **Fausse.** Pour $n = 2$, prenons

$$\begin{gathered} A = \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}, \\[1mm] A + B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}. \end{gathered}$$

$A$ est triangulaire de valeurs propres $0$ et $1$, distinctes : elle est diagonalisable. $B$ est diagonale. Mais $A + B$ n'a que la valeur propre $0$ et n'est pas nulle ; diagonalisable, elle serait semblable à la matrice nulle, donc nulle. Elle n'est pas diagonalisable. Pour $n > 2$, on complète $A$ et $B$ par des lignes et des colonnes de zéros : on a encore $A^2 = A$, donc $A$, matrice d'un projecteur, est diagonalisable ; $B$ reste diagonale, et $A + B$ est encore non nulle, de seule valeur propre $0$. *(Le résultat devient vrai si $A$ et $B$ commutent.)*

**2.** **Vraie.** Soient $G$ l'isobarycentre de $A_1, \ldots, A_m$ et $\varphi$ l'application linéaire associée à $f$. Par définition, $\sum_{i=1}^m \overrightarrow{GA_i} = \vec{0}$. Comme $\overrightarrow{f(G)f(A_i)} = \varphi\left(\overrightarrow{GA_i}\right)$, la linéarité de $\varphi$ donne

$$\sum_{i=1}^m \overrightarrow{f(G)f(A_i)} = \varphi\left(\sum_{i=1}^m \overrightarrow{GA_i}\right) = \vec{0}.$$

Donc $f(G)$ est l'isobarycentre des points $f(A_i)$.

**3.** **Fausse**, et même fausse pour tout $m \geqslant 3$. Identifions le plan à $\mathbb{C}$ et prenons pour polygone celui dont les sommets sont les racines $m$-ièmes de l'unité ; posons $\zeta = e^{2i\pi/m}$. La rotation $\rho : w \mapsto \zeta w$ et la réflexion $\sigma : w \mapsto \overline{w}$ conservent ce polygone. Or $\rho\sigma(1) = \zeta$ et $\sigma\rho(1) = \overline{\zeta}$. Comme $m \geqslant 3$, $\zeta$ n'est pas réel, donc $\zeta \neq \overline{\zeta}$ et $\rho\sigma \neq \sigma\rho$.

**4.** **Vraie.** Soient $A$ un tel anneau et $a \in A$ non nul. L'application $\mu : A \to A$, $x \mapsto ax$ est un morphisme de groupes additifs, de noyau $\{x,\ ax = 0\} = \{0\}$ car $A$ est intègre. Elle est donc injective, et surjective puisque $A$ est fini. Il existe ainsi $b \in A$ tel que $ab = 1$. Tout élément non nul est inversible, et $1 \neq 0$ car $A$ est intègre : $A$ est un corps.

**5. a)** Le polynôme $Q = L_1 + \cdots + L_m - 1$ est de degré au plus $m - 1$. Comme $L_i(\lambda_j) = \delta_{i,j}$, on a $Q(\lambda_j) = 0$ pour $1 \leqslant j \leqslant m$ : $Q$ a au moins $m$ racines distinctes, donc $Q = 0$.

De plus $(X - \lambda_i)L_i = \dfrac{1}{\prod_{j \neq i}(\lambda_i - \lambda_j)}\,P$, donc $P$ divise $(X - \lambda_i)L_i$.

**5. b)** *Somme.* Soit $x \in E$. La première relation, évaluée en $u$, donne $x = \sum_{i=1}^m L_i(u)(x)$. La seconde donne $(u - \lambda_i\,\mathrm{id}_E) \circ L_i(u) = 0$, donc $L_i(u)(x) \in E_i$. Ainsi $E = E_1 + \cdots + E_m$.

*Somme directe.* Si $x \in E_j$, alors $u^k(x) = \lambda_j^k x$ pour tout $k \in \mathbb{N}$, donc $R(u)(x) = R(\lambda_j)x$ pour tout polynôme $R$. En particulier $L_i(u)(x) = \delta_{i,j}\,x$. Soit alors une relation $x_1 + \cdots + x_m = 0$ avec $x_j \in E_j$. En appliquant $L_i(u)$, on obtient $x_i = 0$, et ceci pour tout $i$. La somme est directe.

*Conclusion.* $E$ est somme directe de ses sous-espaces propres (ceux des $E_i$ qui ne sont pas nuls) : $u$ est diagonalisable. Enfin, si $x = x_1 + \cdots + x_m$ avec $x_j \in E_j$, alors $L_i(u)(x) = x_i$ : c'est la projection annoncée.

**6. a)** Pour $1 \leqslant k \leqslant p - 1$, on a $k!\,(p-k)!\dbinom{p}{k} = p!$. Le nombre premier $p$ divise $p!$, mais il ne divise ni $k!$ ni $(p-k)!$, produits d'entiers compris entre $1$ et $p - 1$ (lemme d'Euclide). Il divise donc $\dbinom{p}{k}$.

**6. b)** Soient $a, b \in A$. L'anneau est commutatif, donc la formule du binôme s'applique :

$$(a + b)^p = a^p + b^p + \sum_{k=1}^{p-1} \binom{p}{k} a^k b^{p-k}.$$

D'après a), chaque $\dbinom{p}{k}$ de la somme est un multiple de $p$, et $p \cdot x = (p \cdot 1_A)x = 0$ pour tout $x \in A$. Donc $(a+b)^p = a^p + b^p$.

L'application $\Phi : a \mapsto a^p$ est ainsi additive ; par récurrence sur $m$, $\Phi(a_1 + \cdots + a_m) = \Phi(a_1) + \cdots + \Phi(a_m)$. En composant $r$ fois, $\Phi^r : a \mapsto a^{p^r}$ est encore additive (pour $r = 0$, c'est l'identité), ce qui est l'égalité demandée.

**7. a)** Si $n$ divise $j$, alors $\omega^{jk} = 1$ pour tout $k$ et la somme vaut $n$. Sinon $\omega^j \neq 1$, et la somme géométrique vaut $\dfrac{1 - (\omega^j)^n}{1 - \omega^j} = 0$ car $\omega^{jn} = 1$.

**7. b)** Chaque $\omega^{jk}$ est une racine $n$-ième de l'unité. Si $\omega^{jk} = \omega^{jl}$ avec $0 \leqslant k, l \leqslant n - 1$, alors $n$ divise $j(k - l)$, donc $n$ divise $k - l$ d'après le lemme de Gauss ; comme $|k - l| < n$, $k = l$. On obtient $n$ nombres distincts parmi les $n$ racines : ce sont toutes les racines, une fois chacune.`,
        bareme: [
          'Questions 1 à 4 : 0,5 point chacune ; rien pour une réponse sans justification',
          'Question 5 : 0,5 point, dont la moitié pour la somme directe',
          'Question 6 : 0,5 point',
          'Question 7 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** La réponse « vrai » ou « faux » écrite en premier, puis une preuve courte et complète. Un contre-exemple se choisit petit et se vérifie : il faut dire pourquoi $A$ et $B$ sont diagonalisables, et pourquoi $A + B$ ne l'est pas.

**Erreurs fréquentes.** Oublier que l'anneau doit être commutatif pour la formule du binôme ; affirmer que $E$ est la somme des $E_i$ sans montrer que cette somme est directe ; confondre polynôme annulateur, polynôme minimal et polynôme caractéristique à la question 5.`
      },
      {
        titre: 'Partie I : l’algèbre des matrices circulantes', points: 4, duree: '1 h 05', chapitres: ['agreg-02', 'agreg-06', 'agreg-08', 'agreg-05'],
        enonce: r`Soit $K$ un corps. On note $S$ la matrice de $\mathcal{M}_n(K)$ qui **décale les coordonnées** : pour tout $x \in K^n$ et tout $k$,

$$\begin{gathered} (Sx)_k = x_{k+1}, \quad \text{c'est-à-dire} \\[1mm] Sx = (x_1, x_2, \ldots, x_{n-1}, x_0). \end{gathered}$$

On dit qu'une matrice est **circulante** si elle est de la forme $a_0 I_n + a_1 S + \cdots + a_{n-1}S^{n-1}$ avec $a_0, \ldots, a_{n-1} \in K$. On note $\mathcal{C}_n(K)$ l'ensemble de ces matrices.

**8. a)** Écrire $S$ et la matrice $a_0 I_4 + a_1 S + a_2 S^2 + a_3 S^3$ pour $n = 4$.

**8. b)** Montrer que $(S^m x)_k = x_{k+m}$ pour tout $m \in \mathbb{N}$. En déduire que $S^n = I_n$, puis que la famille $(I_n, S, \ldots, S^{n-1})$ est libre.

**8. c)** Déterminer le polynôme minimal de $S$.

**9.** On rappelle que $\varphi : K[X] \to \mathcal{M}_n(K)$, $P \mapsto P(S)$ est un morphisme d'algèbres. Déterminer son noyau et son image. En déduire que $\mathcal{C}_n(K)$ est une sous-algèbre commutative de $\mathcal{M}_n(K)$, de dimension $n$, isomorphe à $K[X]/(X^n - 1)$.

**10.** Soit $M \in \mathcal{M}_n(K)$. Montrer que $M$ commute avec $S$ si et seulement si $M$ est circulante. *On pourra s'intéresser à la première ligne de $M$.*

**11.** Soit $P \in K[X]$. Montrer que $P(S)$ est inversible si et seulement si $P \wedge (X^n - 1) = 1$, et que son inverse est alors une matrice circulante.

**12.** Dans cette question, $K = \mathbb{C}$. On munit $\mathbb{C}^n$ du produit scalaire hermitien $\langle x, y \rangle = \sum_{k=0}^{n-1} \overline{x_k}\,y_k$, de norme associée $\|\cdot\|$. Pour $j \in \mathbb{Z}$, on pose

$$v_j = \left(1, \omega^j, \omega^{2j}, \ldots, \omega^{(n-1)j}\right) \in \mathbb{C}^n.$$

**12. a)** Montrer que $S v_j = \omega^j v_j$ et que la famille $\left(\frac{1}{\sqrt{n}}v_0, \ldots, \frac{1}{\sqrt{n}}v_{n-1}\right)$ est une base orthonormale de $\mathbb{C}^n$.

**12. b)** Soit $P \in \mathbb{C}[X]$. Montrer que $P(S)$ est diagonalisable, donner ses valeurs propres et montrer que $\det P(S) = \displaystyle\prod_{j=0}^{n-1} P(\omega^j)$.

**12. c)** Montrer qu'il existe une matrice unitaire $U$, la même pour toutes les matrices circulantes $C \in \mathcal{C}_n(\mathbb{C})$, telle que $U^* C U$ soit diagonale.

**13. a)** Soient $a, b, c \in \mathbb{C}$ et $j = e^{2i\pi/3}$. Calculer de deux façons un déterminant circulant de taille $3$ et en déduire que

$$\begin{gathered} a^3 + b^3 + c^3 - 3abc = \\[1mm] (a + b + c)(a + jb + j^2c)(a + j^2b + jc). \end{gathered}$$

**13. b)** Soient $a, b \in \mathbb{C}$. Calculer, à l'aide de la question 12, le déterminant de la matrice de $\mathcal{M}_n(\mathbb{C})$ dont les coefficients diagonaux valent $a$ et tous les autres $b$.

**14.** Soient $p$ un nombre premier et $a_0, \ldots, a_{p-1}$ des entiers relatifs. On prend $n = p$, $K = \mathbb{Q}$, et on pose $C = a_0 I_p + a_1 S + \cdots + a_{p-1}S^{p-1}$, matrice à coefficients entiers. Montrer que

$$\det C \equiv a_0 + a_1 + \cdots + a_{p-1} \pmod p.$$

*On pourra calculer $\overline{C}^{\,p}$, où $\overline{C} \in \mathcal{M}_p(\mathbb{F}_p)$ est la réduction de $C$ modulo $p$.*`,
        corrige: r`**8. a)** La ligne d'indice $k$ de $S$ a un seul coefficient non nul, égal à $1$, dans la colonne d'indice $k + 1$ modulo $4$. Dans la matrice générale, le coefficient de la ligne $k$ et de la colonne $k + j$ est $a_j$ :

$$S = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}, \quad \begin{pmatrix} a_0 & a_1 & a_2 & a_3 \\ a_3 & a_0 & a_1 & a_2 \\ a_2 & a_3 & a_0 & a_1 \\ a_1 & a_2 & a_3 & a_0 \end{pmatrix}.$$

**8. b)** Par récurrence sur $m$ : c'est vrai pour $m = 0$, et si c'est vrai au rang $m$, alors $(S^{m+1}x)_k = (S(S^m x))_k = (S^m x)_{k+1} = x_{k+1+m}$.

Pour $m = n$ : $(S^n x)_k = x_{k+n} = x_k$ pour tout $x$ et tout $k$, donc $S^n = I_n$.

Soit une relation $\sum_{j=0}^{n-1} a_j S^j = 0$. On l'applique à $x \in K^n$ et on lit la coordonnée d'indice $0$ : $\sum_{j=0}^{n-1} a_j x_j = 0$. En prenant pour $x$ les vecteurs de la base canonique, on obtient $a_j = 0$ pour tout $j$. La famille est libre.

**8. c)** Le polynôme $X^n - 1$ annule $S$ et il est unitaire. Aucun polynôme non nul de degré strictement inférieur à $n$ n'annule $S$, car $(I_n, S, \ldots, S^{n-1})$ est libre. Le polynôme minimal de $S$ est donc $X^n - 1$.

**9.** *Noyau.* C'est l'idéal des polynômes annulateurs de $S$, engendré par le polynôme minimal : $\operatorname{Ker}\varphi = (X^n - 1)$.

*Image.* Elle contient $\mathcal{C}_n(K)$, image des polynômes de degré au plus $n - 1$. Réciproquement, soit $P \in K[X]$. La division euclidienne $P = (X^n - 1)Q + R$, avec $\deg R \leqslant n - 1$, donne $P(S) = R(S) \in \mathcal{C}_n(K)$. Donc $\operatorname{Im}\varphi = \mathcal{C}_n(K)$.

*Conclusion.* L'image d'un morphisme d'algèbres est une sous-algèbre, et elle est commutative car $K[X]$ l'est. Elle a pour base $(I_n, S, \ldots, S^{n-1})$, génératrice par définition et libre d'après 8. b) : sa dimension est $n$. Enfin $\operatorname{Im}\varphi$ est isomorphe à $K[X]/\operatorname{Ker}\varphi = K[X]/(X^n - 1)$.

**10.** Si $M$ est circulante, c'est un polynôme en $S$ : elle commute avec $S$.

Réciproquement, supposons $MS = SM$. Alors $M$ commute avec toutes les puissances de $S$. Notons $(a_0, \ldots, a_{n-1})$ la première ligne de $M$ : pour tout $x \in K^n$, $(Mx)_0 = \sum_{j=0}^{n-1} a_j x_j$. Pour $x \in K^n$ et $0 \leqslant k \leqslant n - 1$, la question 8. b) donne

$$\begin{aligned} (Mx)_k &= (S^k M x)_0 = \left(M(S^k x)\right)_0 \\ &= \sum_{j=0}^{n-1} a_j (S^k x)_j = \sum_{j=0}^{n-1} a_j x_{k+j} \\ &= \sum_{j=0}^{n-1} a_j (S^j x)_k. \end{aligned}$$

Donc $M = \sum_{j=0}^{n-1} a_j S^j$ : $M$ est circulante.

**11.** Notons $D = P \wedge (X^n - 1)$.

*Si $D = 1$.* D'après le théorème de Bézout, il existe $A, B \in K[X]$ tels que $AP + B(X^n - 1) = 1$. En évaluant en $S$ : $A(S)P(S) = I_n$. Donc $P(S)$ est inversible, d'inverse $A(S)$, qui est circulante d'après la question 9.

*Si $D \neq 1$.* Alors $\deg D \geqslant 1$. Écrivons $X^n - 1 = DQ$ et $P = DR$. On a $P(S)Q(S) = R(S)\,(S^n - I_n) = 0$. Or $Q \neq 0$ et $\deg Q < n$, donc $Q(S) \neq 0$ d'après 8. c). Si $P(S)$ était inversible, on aurait $Q(S) = 0$ : contradiction. Donc $P(S)$ n'est pas inversible.

**12. a)** Pour $0 \leqslant k \leqslant n - 1$, $(Sv_j)_k = (v_j)_{k+1} = \omega^{j(k+1)} = \omega^j (v_j)_k$, y compris pour $k = n - 1$, car $\omega^{jn} = 1 = (v_j)_0$. Donc $Sv_j = \omega^j v_j$.

Pour $0 \leqslant j, l \leqslant n - 1$, on a $\langle v_j, v_l \rangle = \sum_{k=0}^{n-1} \omega^{(l - j)k}$. Comme $|l - j| < n$, la question 7. a) donne $n$ si $j = l$ et $0$ sinon. La famille proposée est orthonormale, donc libre ; elle a $n$ éléments dans $\mathbb{C}^n$ : c'est une base orthonormale.

**12. b)** On a $P(S)v_j = P(\omega^j)v_j$ pour tout $j$, et $(v_0, \ldots, v_{n-1})$ est une base : $P(S)$ est diagonalisable, ses valeurs propres sont les $P(\omega^j)$, $0 \leqslant j \leqslant n - 1$, comptées avec leur multiplicité. Son déterminant est leur produit.

**12. c)** Soit $U$ la matrice dont les colonnes sont $\frac{1}{\sqrt{n}}v_0, \ldots, \frac{1}{\sqrt{n}}v_{n-1}$. Ces colonnes forment une base orthonormale, donc $U^*U = I_n$ : $U$ est unitaire et $U^{-1} = U^*$. Si $C$ est circulante, $C = P(S)$ pour un certain $P$, et la formule de changement de base donne

$$U^* C U = \operatorname{diag}\left(P(1), P(\omega), \ldots, P(\omega^{n-1})\right).$$

La matrice $U$ ne dépend pas de $C$.

**13. a)** Prenons $n = 3$, donc $\omega = j$, et $P = a + bX + cX^2$. D'une part, en développant selon la première ligne,

$$\begin{aligned} &\begin{vmatrix} a & b & c \\ c & a & b \\ b & c & a \end{vmatrix} \\ &= a(a^2 - bc) - b(ca - b^2) + c(c^2 - ab) \\ &= a^3 + b^3 + c^3 - 3abc. \end{aligned}$$

D'autre part, d'après 12. b), ce déterminant vaut $P(1)P(j)P(j^2)$, avec $P(1) = a + b + c$, $P(j) = a + jb + j^2c$ et $P(j^2) = a + j^2b + j^4c = a + j^2b + jc$. D'où l'égalité.

**13. b)** Cette matrice est $P(S)$ avec $P = (a - b) + b(1 + X + \cdots + X^{n-1})$. On a $P(1) = a - b + nb = a + (n-1)b$. Pour $1 \leqslant j \leqslant n - 1$, $1 + \omega^j + \cdots + \omega^{(n-1)j} = 0$ d'après 7. a), donc $P(\omega^j) = a - b$. Le déterminant vaut

$$(a - b)^{n-1}\left(a + (n-1)b\right).$$

**14.** La réduction modulo $p$ est un morphisme d'anneaux de $\mathbb{Z}$ dans $\mathbb{F}_p$, et le déterminant est un polynôme à coefficients entiers en les coefficients de la matrice : la classe de $\det C$ est $\det\overline{C}$.

L'anneau $\mathcal{C}_p(\mathbb{F}_p)$ est commutatif (question 9) et $p \cdot I_p = 0$ dans cet anneau. D'après la question 6. b) avec $r = 1$, puis le petit théorème de Fermat et $S^p = I_p$ :

$$\begin{aligned} \overline{C}^{\,p} &= \sum_{j=0}^{p-1} \overline{a_j}^{\,p}\,S^{jp} = \sum_{j=0}^{p-1} \overline{a_j}\,I_p \\ &= \overline{s}\,I_p, \quad \text{où } s = a_0 + \cdots + a_{p-1}. \end{aligned}$$

En prenant les déterminants : $\left(\det\overline{C}\right)^p = \overline{s}^{\,p}$. Or $y^p = y$ pour tout $y \in \mathbb{F}_p$. Donc $\det\overline{C} = \overline{s}$, ce qui est la congruence demandée.

*Vérification :* pour $p = 3$ et $(a_0, a_1, a_2) = (1, 2, 3)$, la question 13. a) donne $\det C = 36 - 18 = 18$, et $s = 6$ : les deux nombres sont bien congrus modulo $3$.`,
        bareme: [
          'Question 8 : 0,5 point',
          'Question 9 : 0,5 point',
          'Question 10 : 0,5 point',
          'Question 11 : 0,5 point, dont la moitié pour le sens « inversible entraîne premiers entre eux »',
          'Question 12 : 1 point (a : 0,5 ; b et c : 0,5)',
          'Question 13 : 0,5 point',
          'Question 14 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** Raisonner avec les coordonnées $(S^m x)_k = x_{k+m}$ plutôt qu'avec de grands tableaux de coefficients ; nommer chaque théorème (Bézout, Fermat, isomorphisme) et vérifier ses hypothèses.

**Erreurs fréquentes.** À la question 9, oublier l'une des deux inclusions pour l'image. À la question 11, ne traiter qu'un sens, ou affirmer $Q(S) \neq 0$ sans citer le polynôme minimal. À la question 12, écrire que les valeurs propres sont « $P(\omega^j)$, distinctes » : elles peuvent être égales, comme le montre 13. b). À la question 14, appliquer la question 6 dans $\mathcal{M}_p(\mathbb{F}_p)$, qui n'est pas commutatif.`
      },
      {
        titre: 'Partie II : décomposer un polygone', points: 2.5, duree: '50 min', chapitres: ['agreg-09', 'agreg-08', 'agreg-04'],
        enonce: r`Dans les parties II, III et IV, **$n \geqslant 3$ et $K = \mathbb{C}$**. Le plan euclidien orienté est identifié à $\mathbb{C}$.

On appelle **polygone à $n$ sommets** tout élément $z = (z_0, z_1, \ldots, z_{n-1})$ de $\mathbb{C}^n$. Ses sommets sont les points d'affixes $z_0, \ldots, z_{n-1}$, dans cet ordre ; ses côtés sont les segments $[z_k\,z_{k+1}]$, pour $0 \leqslant k \leqslant n - 1$, avec $z_n = z_0$. Des sommets peuvent être confondus.

On garde les notations de la question 12. Pour $0 \leqslant j \leqslant n - 1$, on pose

$$\widehat{z}_j = \frac{1}{n}\sum_{k=0}^{n-1} \omega^{-jk} z_k.$$

**15. a)** Montrer que $z = \displaystyle\sum_{j=0}^{n-1} \widehat{z}_j\,v_j$ et que $\|z\|^2 = n\displaystyle\sum_{j=0}^{n-1} |\widehat{z}_j|^2$.

**15. b)** Que représente géométriquement le point d'affixe $\widehat{z}_0$ ? À quelle condition sur les $\widehat{z}_j$ tous les sommets de $z$ sont-ils confondus ?

**16.** Soit $j \in \{1, \ldots, n - 1\}$. On dit que $z$ est **régulier d'indice $j$** s'il existe $g \in \mathbb{C}$ et $c \in \mathbb{C}^*$ tels que $z = g\,v_0 + c\,v_j$, c'est-à-dire $z_k = g + c\,\omega^{jk}$ pour tout $k$.

**16. a)** On suppose $j$ premier avec $n$. Montrer que les sommets d'un polygone régulier d'indice $j$ sont ceux d'un polygone régulier convexe à $n$ côtés. Pour quelles valeurs de $j$ deux sommets consécutifs $z_k$ et $z_{k+1}$ sont-ils toujours voisins sur ce polygone convexe ?

**16. b)** Pour $n = 5$, dessiner les polygones $v_1$ et $v_2$. Pour $n = 6$, décrire $v_2$ et $v_3$.

**17.** On prend $n = 4$. Montrer que $z = (z_0, z_1, z_2, z_3)$ est un parallélogramme (éventuellement aplati) si et seulement si $\widehat{z}_2 = 0$.

**18. a)** Soient $\alpha, \beta, \gamma \in \mathbb{C}$ et $f : \mathbb{C} \to \mathbb{C}$, $w \mapsto \alpha w + \beta\overline{w} + \gamma$. Montrer que $f$ est une application affine du plan, et qu'elle est bijective si et seulement si $|\alpha| \neq |\beta|$.

**18. b)** Montrer que toute application affine du plan dans lui-même s'écrit sous cette forme.

**18. c)** Montrer que $z$ est l'image du polygone $v_1$ par une application affine du plan (au sens où $z_k = f(\omega^k)$ pour tout $k$) si et seulement si $\widehat{z}_j = 0$ pour tout $j \in \{2, \ldots, n - 2\}$. Que retrouve-t-on pour $n = 3$ et pour $n = 4$ ?`,
        corrige: r`**15. a)** La famille $\left(\frac{1}{\sqrt{n}}v_j\right)$ est une base orthonormale. La coordonnée de $z$ sur $\frac{1}{\sqrt{n}}v_j$ est

$$\left\langle \frac{1}{\sqrt{n}}v_j, z \right\rangle = \frac{1}{\sqrt{n}}\sum_{k=0}^{n-1} \overline{\omega^{jk}}\,z_k = \sqrt{n}\;\widehat{z}_j.$$

Donc $z = \sum_j \sqrt{n}\,\widehat{z}_j \times \frac{1}{\sqrt{n}}v_j = \sum_j \widehat{z}_j v_j$, et le théorème de Pythagore donne $\|z\|^2 = \sum_j \left|\sqrt{n}\,\widehat{z}_j\right|^2 = n\sum_j |\widehat{z}_j|^2$.

**15. b)** $\widehat{z}_0 = \frac{1}{n}(z_0 + \cdots + z_{n-1})$ est l'affixe de l'isobarycentre des sommets. Les sommets sont tous confondus si et seulement si $z$ est colinéaire à $v_0 = (1, 1, \ldots, 1)$. La famille $(v_j)$ étant une base, cela équivaut à $\widehat{z}_1 = \cdots = \widehat{z}_{n-1} = 0$.

**16. a)** Les points $1, \omega, \ldots, \omega^{n-1}$ sont, dans cet ordre, les sommets d'un polygone régulier convexe $\mathcal{P}$ inscrit dans le cercle unité. Comme $j \wedge n = 1$, la question 7. b) montre que les $\omega^{jk}$ sont les sommets de $\mathcal{P}$, une fois chacun. L'application $w \mapsto g + cw$, avec $c \neq 0$, est une similitude directe : elle envoie $\mathcal{P}$ sur un polygone régulier convexe à $n$ côtés, dont les sommets sont les $z_k$.

Les sommets de $\mathcal{P}$ voisins de $\omega^{jk}$ sont $\omega^{jk+1}$ et $\omega^{jk-1}$. Donc $z_k$ et $z_{k+1}$ sont voisins si et seulement si $\omega^j = \omega$ ou $\omega^j = \omega^{-1}$, c'est-à-dire $j = 1$ ou $j = n - 1$. Dans les autres cas, le polygone est « étoilé ».

**16. b)** Pour $n = 5$, $v_1$ est le pentagone régulier convexe ; $v_2$ relie ses sommets de deux en deux : c'est le pentagone étoilé.

<svg class="geo-svg-figure" viewBox="0 0 360 205" width="360" height="205" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux polygones réguliers à cinq sommets inscrits dans un cercle. À gauche, v₁ : les sommets z₀ à z₄ sont voisins et forment le pentagone convexe. À droite, v₂ : les mêmes points sont reliés de deux en deux et forment le pentagone étoilé." xmlns="http://www.w3.org/2000/svg"><circle cx="95" cy="95" r="62" fill="none" stroke="var(--text-muted, #64748b)" stroke-dasharray="3 4"/><polygon points="157,95 114.2,36 44.8,58.6 44.8,131.4 114.2,154" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" /><circle cx="157" cy="95" r="3" fill="var(--fig-bleu, #2563eb)"/><text x="171.9" y="100" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₀</text><circle cx="114.2" cy="36" r="3" fill="var(--fig-bleu, #2563eb)"/><text x="118.8" y="26.9" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₁</text><circle cx="44.8" cy="58.6" r="3" fill="var(--fig-bleu, #2563eb)"/><text x="32.8" y="54.8" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₂</text><circle cx="44.8" cy="131.4" r="3" fill="var(--fig-bleu, #2563eb)"/><text x="32.8" y="145.2" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₃</text><circle cx="114.2" cy="154" r="3" fill="var(--fig-bleu, #2563eb)"/><text x="118.8" y="173.1" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₄</text><text x="95" y="195" fill="var(--fig-bleu, #2563eb)" font-size="14" text-anchor="middle">v₁ : convexe</text><circle cx="265" cy="95" r="62" fill="none" stroke="var(--text-muted, #64748b)" stroke-dasharray="3 4"/><polygon points="327,95 214.8,58.6 284.2,154 284.2,36 214.8,131.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" /><circle cx="327" cy="95" r="3" fill="var(--fig-rouge, #dc2626)"/><text x="341.9" y="100" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₀</text><circle cx="214.8" cy="58.6" r="3" fill="var(--fig-rouge, #dc2626)"/><text x="202.8" y="54.8" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₁</text><circle cx="284.2" cy="154" r="3" fill="var(--fig-rouge, #dc2626)"/><text x="288.8" y="173.1" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₂</text><circle cx="284.2" cy="36" r="3" fill="var(--fig-rouge, #dc2626)"/><text x="288.8" y="26.9" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₃</text><circle cx="214.8" cy="131.4" r="3" fill="var(--fig-rouge, #dc2626)"/><text x="202.8" y="145.2" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₄</text><text x="265" y="195" fill="var(--fig-rouge, #dc2626)" font-size="14" text-anchor="middle">v₂ : étoilé</text></svg>

Pour $n = 6$, notons $\zeta = \omega^2 = e^{2i\pi/3}$ : $v_2 = (1, \zeta, \zeta^2, 1, \zeta, \zeta^2)$ est un triangle équilatéral parcouru deux fois. Et $\omega^3 = -1$, donc $v_3 = (1, -1, 1, -1, 1, -1)$ est un segment parcouru six fois.

**17.** Ici $\omega = i$ et $\omega^{-2k} = (-1)^k$, donc $\widehat{z}_2 = \frac{1}{4}(z_0 - z_1 + z_2 - z_3)$. Le quadrilatère est un parallélogramme, éventuellement aplati, si et seulement si $\overrightarrow{z_0z_1} = \overrightarrow{z_3z_2}$, c'est-à-dire $z_1 - z_0 = z_2 - z_3$, ce qui s'écrit $\widehat{z}_2 = 0$.

**18. a)** Soit $\ell : w \mapsto \alpha w + \beta\overline{w}$. Elle est $\mathbb{R}$-linéaire, car la conjugaison l'est. Comme $f(w) = \ell(w) + \gamma$, $f$ est affine, d'application linéaire associée $\ell$. Elle est bijective si et seulement si $\ell$ l'est, c'est-à-dire, en dimension finie, si et seulement si $\operatorname{Ker}\ell = \{0\}$.

• Si $w \neq 0$ et $\ell(w) = 0$, alors $\alpha w = -\beta\overline{w}$ ; en prenant les modules et en divisant par $|w|$, $|\alpha| = |\beta|$. Donc si $|\alpha| \neq |\beta|$, $\ell$ est injective.

• Supposons $|\alpha| = |\beta|$. Si $\alpha = \beta = 0$, $\ell = 0$ n'est pas injective. Sinon, $-\beta/\alpha$ est de module $1$ : il existe $\theta \in \mathbb{R}$ tel que $e^{2i\theta} = -\beta/\alpha$, et alors $\ell(e^{i\theta}) = e^{-i\theta}(\alpha e^{2i\theta} + \beta) = 0$. Donc $\ell$ n'est pas injective.

**18. b)** Une application affine s'écrit $f = \ell + \gamma$ avec $\ell$ $\mathbb{R}$-linéaire et $\gamma = f(0)$. Pour $w = x + iy$, avec $x, y$ réels, $\ell(w) = x\,\ell(1) + y\,\ell(i)$. En remplaçant $x = \frac{w + \overline{w}}{2}$ et $y = \frac{w - \overline{w}}{2i}$, on obtient $\ell(w) = \alpha w + \beta\overline{w}$ avec

$$\alpha = \frac{\ell(1) - i\,\ell(i)}{2}, \quad \beta = \frac{\ell(1) + i\,\ell(i)}{2}.$$

**18. c)** Pour tout $k$, $\overline{\omega^k} = \omega^{-k} = \omega^{(n-1)k}$. D'après a) et b), $z$ est l'image de $v_1$ par une application affine si et seulement s'il existe $\alpha, \beta, \gamma$ tels que, pour tout $k$, $z_k = \gamma + \alpha\omega^k + \beta\omega^{(n-1)k}$, c'est-à-dire $z = \gamma v_0 + \alpha v_1 + \beta v_{n-1}$. Comme $n \geqslant 3$, les indices $0$, $1$ et $n - 1$ sont distincts, et par unicité des coordonnées dans la base $(v_j)$, cela équivaut à $\widehat{z}_j = 0$ pour $2 \leqslant j \leqslant n - 2$. On a alors $\alpha = \widehat{z}_1$, $\beta = \widehat{z}_{n-1}$ et $\gamma = \widehat{z}_0$.

Pour $n = 3$, il n'y a aucune condition : tout triangle est l'image affine d'un triangle équilatéral. Pour $n = 4$, la condition est $\widehat{z}_2 = 0$ : d'après 17, les images affines d'un carré sont exactement les parallélogrammes, aplatis compris.`,
        bareme: [
          'Question 15 : 0,5 point',
          'Question 16 : 0,5 point, figures comprises',
          'Question 17 : 0,5 point',
          'Question 18 : 1 point (a : 0,5 ; b et c : 0,5)'
        ],
        conseils: r`**Ce que le jury valorise.** Le dessin de la question 16, même à main levée, et le passage clair d'une condition géométrique à une égalité entre nombres complexes.

**Erreurs fréquentes.** Placer la conjugaison sur le mauvais facteur du produit scalaire hermitien (ici, il est semi-linéaire à gauche). Oublier le cas $\alpha = \beta = 0$ à la question 18. a). Dire que $w \mapsto \overline{w}$ est $\mathbb{C}$-linéaire : elle n'est que $\mathbb{R}$-linéaire, et c'est cela qui compte ici.`
      },
      {
        titre: 'Partie III : prendre les milieux, encore et encore', points: 3, duree: '1 h', chapitres: ['agreg-02', 'agreg-08', 'agreg-09'],
        enonce: r`Le **polygone des milieux** d'un polygone $z$ est le polygone $z'$ dont les sommets sont les milieux des côtés de $z$ :

$$\begin{gathered} z'_k = \frac{z_k + z_{k+1}}{2} \quad (0 \leqslant k \leqslant n - 1), \\[1mm] \text{c'est-à-dire } z' = Mz, \text{ avec } M = \frac{1}{2}(I_n + S). \end{gathered}$$

On pose $\rho = \cos\frac{\pi}{n}$. Pour $m \in \mathbb{N}$, on note $z^{(m)} = M^m z$ : c'est le polygone obtenu en répétant $m$ fois la construction. On note $g = \widehat{z}_0$ l'affixe de l'isobarycentre de $z$.

**19. a)** Montrer que $M v_j = \mu_j v_j$ avec $\mu_j = \cos\left(\dfrac{\pi j}{n}\right)e^{i\pi j/n}$, pour $0 \leqslant j \leqslant n - 1$.

**19. b)** Montrer que $M$ est inversible si et seulement si $n$ est impair.

**19. c)** On suppose $n$ impair. Des élèves ont effacé un polygone à $n$ sommets et n'ont gardé que les milieux $w_0, \ldots, w_{n-1}$ de ses côtés. Montrer qu'on peut retrouver le polygone, et exprimer $z_0$ en fonction des $w_k$.

**19. d)** On suppose $n$ pair. Montrer qu'un polygone $w$ est le polygone des milieux d'un polygone $z$ si et seulement si $\displaystyle\sum_{k=0}^{n-1} (-1)^k w_k = 0$. Énoncer le résultat obtenu pour $n = 4$.

**20.** Montrer que, pour tout $m \in \mathbb{N}$,

$$\left\|z^{(m)} - g\,v_0\right\| \leqslant \rho^m \left\|z - g\,v_0\right\|,$$

et en déduire la limite de $z^{(m)}$ quand $m$ tend vers $+\infty$.

**21.** Les polygones $z^{(m)}$ se resserrent autour de $g$. On cherche maintenant leur **forme limite**, en les agrandissant dans le rapport $\rho^{-m}$. On suppose $n \geqslant 4$ et on pose

$$\begin{gathered} q = \frac{\cos(2\pi/n)}{\cos(\pi/n)}, \\[1mm] u^{(m)} = \widehat{z}_1\,e^{i\pi m/n}\,v_1 + \widehat{z}_{n-1}\,e^{-i\pi m/n}\,v_{n-1}. \end{gathered}$$

**21. a)** Vérifier que $0 \leqslant q < 1$ et que $|\mu_j| \leqslant q\rho$ pour $2 \leqslant j \leqslant n - 2$.

**21. b)** Montrer que, pour tout $m \geqslant 1$, $\left\|\rho^{-m}\left(z^{(m)} - g\,v_0\right) - u^{(m)}\right\| \leqslant q^m \|z\|$.

**21. c)** On suppose $|\widehat{z}_1| \neq |\widehat{z}_{n-1}|$. Montrer que les sommets de tous les polygones $u^{(m)}$, pour $m \in \mathbb{N}$, sont situés sur une même ellipse de centre $0$, et préciser ses demi-axes. *On pourra écrire $\widehat{z}_1 = |\widehat{z}_1|e^{ia}$ et $\widehat{z}_{n-1} = |\widehat{z}_{n-1}|e^{ib}$.*

**21. d)** Que dire de $u^{(m+2)}$ par rapport à $u^{(m)}$ ? Résumer en une ou deux phrases ce que devient, vu à la loupe, un polygone dont on prend indéfiniment les milieux.`,
        corrige: r`**19. a)** Comme $Sv_j = \omega^j v_j$, on a $Mv_j = \frac{1}{2}(1 + \omega^j)v_j$. En factorisant par l'angle moitié :

$$\begin{aligned} \frac{1 + e^{2i\pi j/n}}{2} &= e^{i\pi j/n}\,\frac{e^{-i\pi j/n} + e^{i\pi j/n}}{2} \\ &= \cos\left(\frac{\pi j}{n}\right)e^{i\pi j/n}. \end{aligned}$$

**19. b)** $M$ est diagonalisable de valeurs propres $\mu_0, \ldots, \mu_{n-1}$ (question 12. b). Pour $0 \leqslant j \leqslant n - 1$, on a $0 \leqslant \frac{\pi j}{n} < \pi$, donc $\mu_j = 0$ si et seulement si $\frac{\pi j}{n} = \frac{\pi}{2}$, c'est-à-dire $n = 2j$. Un tel $j$ existe si et seulement si $n$ est pair. Donc $0$ n'est pas valeur propre, c'est-à-dire que $M$ est inversible, si et seulement si $n$ est impair.

**19. c)** Comme $M$ est inversible, il existe un unique polygone $z$ tel que $Mz = w$ : on peut le retrouver. De plus, la somme alternée se télescope :

$$\begin{aligned} \sum_{k=0}^{n-1} (-1)^k w_k &= \sum_{k=0}^{n-1} \frac{(-1)^k z_k - (-1)^{k+1}z_{k+1}}{2} \\ &= \frac{z_0 - (-1)^n z_n}{2} = z_0, \end{aligned}$$

car $n$ est impair et $z_n = z_0$. Donc $z_0 = w_0 - w_1 + w_2 - \cdots + w_{n-1}$. *(Les autres sommets s'obtiennent ensuite de proche en proche, par $z_{k+1} = 2w_k - z_k$.)*

**19. d)** Soit $H$ le noyau de la forme linéaire $\psi : w \mapsto \sum_{k=0}^{n-1} (-1)^k w_k$, qui n'est pas nulle : $\dim H = n - 1$.

Si $w = Mz$, le calcul précédent donne $\psi(w) = \frac{z_0 - (-1)^n z_n}{2} = 0$ car $n$ est pair. Donc $\operatorname{Im}M \subset H$. De plus, d'après b), $0$ est valeur propre de $M$ pour le seul indice $j = n/2$ ; $M$ étant diagonalisable, $\dim\operatorname{Ker}M = 1$ et, d'après le théorème du rang, $\operatorname{rg}M = n - 1$. Donc $\operatorname{Im}M = H$, ce qui est l'équivalence demandée.

Pour $n = 4$, la condition $w_0 - w_1 + w_2 - w_3 = 0$ caractérise les parallélogrammes (question 17). Les milieux des côtés d'un quadrilatère quelconque forment donc un parallélogramme (théorème de Varignon), et tout parallélogramme s'obtient ainsi, à partir d'une infinité de quadrilatères.

**20.** Comme $Mv_0 = v_0$, on a $z^{(m)} - g\,v_0 = \sum_{j=1}^{n-1} \mu_j^m\,\widehat{z}_j\,v_j$. Pour $1 \leqslant j \leqslant n - 1$, $\frac{\pi j}{n} \in \left[\frac{\pi}{n} ; \pi - \frac{\pi}{n}\right]$ ; le cosinus décroît sur $[0 ; \pi]$, donc $-\rho \leqslant \cos\frac{\pi j}{n} \leqslant \rho$ et $|\mu_j| \leqslant \rho$. D'après 15. a), appliquée à $z^{(m)} - g\,v_0$ puis à $z - g\,v_0$ :

$$\begin{aligned} \left\|z^{(m)} - g\,v_0\right\|^2 &= n\sum_{j=1}^{n-1} |\mu_j|^{2m}\,|\widehat{z}_j|^2 \\ &\leqslant \rho^{2m}\,n\sum_{j=1}^{n-1} |\widehat{z}_j|^2 \\ &= \rho^{2m}\left\|z - g\,v_0\right\|^2. \end{aligned}$$

On prend la racine carrée. Comme $n \geqslant 3$, $0 < \frac{\pi}{n} \leqslant \frac{\pi}{3}$, donc $\frac{1}{2} \leqslant \rho < 1$ et $\rho^m \to 0$ : $z^{(m)}$ tend vers $g\,v_0$. Tous les sommets convergent vers l'isobarycentre de $z$. La figure montre un hexagone ($n = 6$), ses cinq premiers polygones de milieux et leur isobarycentre commun.

<svg class="geo-svg-figure" viewBox="0 0 340 220" width="340" height="220" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un hexagone irrégulier non convexe et ses cinq premiers polygones de milieux. Ceux-ci sont convexes et se resserrent autour de l’isobarycentre, marqué par un point." xmlns="http://www.w3.org/2000/svg"><polygon points="20,150 150,205 318,120 205,95 262,18 70,40" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2" /><polygon points="85,177.5 234,162.5 261.5,107.5 233.5,56.5 166,29 45,95" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-opacity="0.9"/><polygon points="159.5,170 247.8,135 247.5,82 199.8,42.8 105.5,62 65,136.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-opacity="0.9"/><polygon points="203.6,152.5 247.6,108.5 223.6,62.4 152.6,52.4 85.3,99.1 112.3,153.1" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2" stroke-opacity="0.9"/><polygon points="225.6,130.5 235.6,85.4 188.1,57.4 118.9,75.8 98.8,126.1 157.9,152.8" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-opacity="0.9"/><polygon points="230.6,108 211.9,71.4 153.5,66.6 108.8,100.9 128.3,139.5 191.8,141.7" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-opacity="0.9"/><circle cx="170.8" cy="104.7" r="3" fill="var(--fig-rouge, #dc2626)"/></svg>

**21. a)** Comme $n \geqslant 4$, $0 < \frac{\pi}{n} < \frac{2\pi}{n} \leqslant \frac{\pi}{2}$. Le cosinus étant strictement décroissant sur $\left[0 ; \frac{\pi}{2}\right]$, $0 \leqslant \cos\frac{2\pi}{n} < \cos\frac{\pi}{n}$, d'où $0 \leqslant q < 1$.

Pour $2 \leqslant j \leqslant n - 2$, $\frac{\pi j}{n} \in \left[\frac{2\pi}{n} ; \pi - \frac{2\pi}{n}\right]$, donc $|\mu_j| = \left|\cos\frac{\pi j}{n}\right| \leqslant \cos\frac{2\pi}{n} = q\rho$.

**21. b)** On a $\mu_1 = \rho\,e^{i\pi/n}$. De plus

$$\begin{aligned} \mu_{n-1} &= \cos\left(\pi - \frac{\pi}{n}\right)e^{i(\pi - \pi/n)} \\ &= (-\rho)\left(-e^{-i\pi/n}\right) = \rho\,e^{-i\pi/n}. \end{aligned}$$

Ainsi, dans $\rho^{-m}(z^{(m)} - g\,v_0) = \sum_{j=1}^{n-1} (\mu_j/\rho)^m\,\widehat{z}_j\,v_j$, les termes d'indices $1$ et $n - 1$ ont pour somme $u^{(m)}$. Il reste, avec 15. a) et la question précédente :

$$\begin{aligned} &\left\|\rho^{-m}\left(z^{(m)} - g\,v_0\right) - u^{(m)}\right\|^2 \\ &\quad = n\sum_{j=2}^{n-2} \left|\frac{\mu_j}{\rho}\right|^{2m} |\widehat{z}_j|^2 \\ &\quad \leqslant q^{2m}\,n\sum_{j=0}^{n-1} |\widehat{z}_j|^2 = q^{2m}\|z\|^2. \end{aligned}$$

**21. c)** Posons $r = |\widehat{z}_1|$ et $s = |\widehat{z}_{n-1}|$. Le sommet d'indice $k$ de $u^{(m)}$ a pour affixe

$$\begin{gathered} u^{(m)}_k = r\,e^{ia}e^{i\theta} + s\,e^{ib}e^{-i\theta}, \\[1mm] \text{avec } \theta = \frac{\pi m}{n} + \frac{2\pi k}{n}. \end{gathered}$$

Mettons $e^{i(a+b)/2}$ en facteur et posons $\psi = \theta + \frac{a - b}{2}$ :

$$\begin{aligned} u^{(m)}_k &= e^{i(a+b)/2}\left(r\,e^{i\psi} + s\,e^{-i\psi}\right) \\ &= e^{i(a+b)/2}\big((r + s)\cos\psi \\ &\qquad + i(r - s)\sin\psi\big). \end{aligned}$$

Le point entre parenthèses a pour coordonnées $\left((r+s)\cos\psi, (r-s)\sin\psi\right)$. Comme $r \neq s$, $r + s > 0$ et $|r - s| > 0$ : il est sur l'ellipse d'équation $\frac{x^2}{(r+s)^2} + \frac{y^2}{(r-s)^2} = 1$. Les $u^{(m)}_k$ sont donc sur l'image de cette ellipse par la rotation de centre $0$ et d'angle $\frac{a+b}{2}$. C'est une ellipse de centre $0$, de demi-axes $r + s$ et $|r - s|$, qui ne dépend ni de $m$ ni de $k$. *(Si $r = 0$ ou $s = 0$, on peut choisir $a$ ou $b$ quelconque ; l'ellipse est un cercle.)*

**21. d)** Passer de $m$ à $m + 2$ ajoute $\frac{2\pi}{n}$ à $\theta$, comme passer de $k$ à $k + 1$. Donc $u^{(m+2)}_k = u^{(m)}_{k+1}$ : $u^{(m+2)}$ a les mêmes sommets que $u^{(m)}$, renumérotés.

*Conclusion.* Sauf si $|\widehat{z}_1| = |\widehat{z}_{n-1}|$, les polygones de milieux successifs, agrandis à chaque étape, se rapprochent d'images affines du polygone régulier convexe (question 18. c), toutes inscrites dans une même ellipse. Aussi irrégulier que soit le polygone de départ, à force de prendre les milieux, il finit par ressembler alternativement à deux polygones « affinement réguliers ».`,
        bareme: [
          'Question 19 : 1 point (0,5 pour a et b ; 0,5 pour c et d)',
          'Question 20 : 0,5 point',
          'Question 21 : 1,5 point (a et b : 0,5 ; c : 0,5 ; d : 0,5)'
        ],
        conseils: r`**Ce que le jury valorise.** L'usage des coordonnées $\widehat{z}_j$ dans une base **orthogonale** : c'est l'orthogonalité, et non la seule diagonalisation, qui donne la majoration de la question 20. À la question 21. d), une phrase qui a du sens vaut mieux qu'un calcul de plus.

**Erreurs fréquentes.** Écrire $\operatorname{Im}M = H$ après n'avoir montré qu'une inclusion ; oublier que $\cos\frac{\pi j}{n}$ peut être négatif et majorer sans valeur absolue ; se tromper de signe dans $\mu_{n-1}$. À la question 21. c), écrire qu'un point $\alpha e^{i\theta} + \beta e^{-i\theta}$ est « sur une ellipse » sans utiliser l'hypothèse $|\alpha| \neq |\beta|$, faute de quoi la courbe est un segment.`
      },
      {
        titre: 'Partie IV : tout polygone cache un polygone régulier', points: 3, duree: '1 h', chapitres: ['agreg-09', 'agreg-04', 'agreg-02'],
        enonce: r`Soit $j \in \{1, \ldots, n - 1\}$. On construit un triangle isocèle sur chaque côté d'un polygone $z$, tous de même angle au sommet et du même côté, puis on ne garde que leurs sommets principaux. On étudie ici ce que l'on obtient quand on enchaîne ces constructions avec des angles différents.

**22. a)** Soit $k \in \{0, \ldots, n - 1\}$. Montrer qu'il existe un unique point $w_k$ tel que la rotation de centre $w_k$ et d'angle $\frac{2\pi j}{n}$ envoie $z_k$ sur $z_{k+1}$, et que

$$w_k = \frac{z_{k+1} - \omega^j z_k}{1 - \omega^j}.$$

<svg class="geo-svg-figure" viewBox="0 0 345 185" width="345" height="185" style="width:100%; max-width:345px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un côté du polygone, de zₖ à zₖ₊₁, et le triangle isocèle construit sur ce côté. Son sommet principal est wₖ et l’angle en wₖ, du vecteur vers zₖ au vecteur vers zₖ₊₁, vaut 2πj/n." xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="75" x2="90" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="250" y1="150" x2="305" y2="85" stroke="var(--text-muted, #64748b)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="90" y1="150" x2="250" y2="150" stroke="var(--text-main, #0f172a)" stroke-width="2.5" /><line x1="170" y1="82.9" x2="90" y2="150" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" /><line x1="170" y1="82.9" x2="250" y2="150" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" /><path d="M 151.6 98.3 A 24 24 0 0 0 188.4 98.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="90" cy="150" r="3" fill="var(--text-main, #0f172a)"/><circle cx="250" cy="150" r="3" fill="var(--text-main, #0f172a)"/><circle cx="170" cy="82.9" r="4" fill="var(--fig-bleu, #2563eb)"/><text x="82" y="172" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">zₖ</text><text x="260" y="172" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">zₖ₊₁</text><text x="170" y="70.9" fill="var(--fig-bleu, #2563eb)" font-size="14" text-anchor="middle">wₖ</text><text x="170" y="124.9" fill="var(--fig-rouge, #dc2626)" font-size="14" text-anchor="middle">2πj/n</text></svg>

On note $T_j$ la matrice telle que $T_j z = (w_0, \ldots, w_{n-1})$.

**22. b)** Que sont les points $w_k$ lorsque $n = 2j$ ? lorsque $n = 3$ ? lorsque $n = 4$ et $j \in \{1, 3\}$ ?

**23.** Montrer que $T_j$ est circulante, que les matrices $T_1, \ldots, T_{n-1}$ commutent deux à deux et que, pour $0 \leqslant l \leqslant n - 1$,

$$T_j v_l = \frac{\omega^l - \omega^j}{1 - \omega^j}\,v_l.$$

En déduire que $T_j z$ a le même isobarycentre que $z$, et que $T_j v_l = 0$ si et seulement si $l = j$.

**24.** Soit $z$ un polygone. On lui applique successivement, **dans un ordre quelconque**, les $n - 2$ constructions $T_2, T_3, \ldots, T_{n-1}$, et on note $z^*$ le polygone obtenu.

**24. a)** Montrer que $z^* = \widehat{z}_0\,v_0 + c\,v_1$, avec $c = \widehat{z}_1 \displaystyle\prod_{j=2}^{n-1} \frac{\omega - \omega^j}{1 - \omega^j}$.

**24. b)** Calculer ce produit et montrer que $c = -\omega^{-1}\,\widehat{z}_1$.

**24. c)** Conclure : énoncer un théorème sur la nature de $z^*$, sur son centre et sur le rayon de son cercle circonscrit.

**24. d)** Soit $J$ une partie de $\{2, \ldots, n - 1\}$, distincte de $\{2, \ldots, n-1\}$. Montrer qu'il existe un polygone $z$ dont l'image par le produit des $T_j$, $j \in J$ (l'identité si $J$ est vide), n'est ni régulière (au sens de la question 16), ni réduite à un point.

**25.** *(Cas $n = 3$.)* Soit $ABC$ un triangle non aplati, dont les sommets $A$, $B$, $C$ sont parcourus dans le sens direct. On construit, à l'extérieur du triangle, un triangle équilatéral sur chacun des côtés. Montrer que les centres de ces trois triangles forment un triangle équilatéral de même centre de gravité que $ABC$.

**26.** *(Cas $n = 4$.)* Soit $z = (z_0, z_1, z_2, z_3)$ un quadrilatère ; on note $w = T_3 z$. Montrer que $T_2 w$ est un carré ou est réduit à un point. En déduire que les segments $[w_0\,w_2]$ et $[w_1\,w_3]$ ont la même longueur et que, s'ils ne sont pas réduits à un point, ils sont perpendiculaires. Énoncer ce résultat en termes de carrés construits sur les côtés d'un quadrilatère.`,
        corrige: r`**22. a)** La rotation de centre $w$ et d'angle $\frac{2\pi j}{n}$ est l'application $\zeta \mapsto w + \omega^j(\zeta - w)$. Elle envoie $z_k$ sur $z_{k+1}$ si et seulement si $z_{k+1} = w + \omega^j(z_k - w)$, c'est-à-dire $(1 - \omega^j)w = z_{k+1} - \omega^j z_k$. Comme $1 \leqslant j \leqslant n - 1$, $\omega^j \neq 1$ : cette équation a une solution unique, celle de l'énoncé.

*(Si $z_k \neq z_{k+1}$ et $n \neq 2j$, le triangle $w_k z_k z_{k+1}$ est isocèle en $w_k$, et les vecteurs $\overrightarrow{w_kz_k}$ et $\overrightarrow{w_kz_{k+1}}$ font l'angle orienté $\frac{2\pi j}{n}$.)*

**22. b)** Si $z_k = z_{k+1}$, alors $w_k = z_k$. Supposons désormais $z_k \neq z_{k+1}$.

• Si $n = 2j$, $\omega^j = -1$ et $w_k = \frac{z_k + z_{k+1}}{2}$ : c'est le milieu du côté.

• Si $n = 3$, l'angle est $\pm\frac{2\pi}{3}$ modulo $2\pi$. La rotation d'angle $\pm\frac{2\pi}{3}$ autour du centre d'un triangle équilatéral permute ses sommets : par unicité, $w_k$ est le centre d'un des deux triangles équilatéraux de côté $[z_k\,z_{k+1}]$.

• Si $n = 4$ et $j \in \{1, 3\}$, l'angle est $\pm\frac{\pi}{2}$ modulo $2\pi$. De même, $w_k$ est le centre d'un des deux carrés de côté $[z_k\,z_{k+1}]$.

**23.** D'après 22. a), $T_j = \dfrac{1}{1 - \omega^j}\left(S - \omega^j I_n\right)$ : $T_j$ est circulante, et deux matrices circulantes commutent (question 9). Comme $Sv_l = \omega^l v_l$, on obtient l'égalité annoncée.

Pour $l = 0$ : $T_j v_0 = v_0$. En écrivant $z = \sum_l \widehat{z}_l v_l$, la coordonnée de $T_j z$ sur $v_0$ est donc $\widehat{z}_0$ : l'isobarycentre est conservé (question 15. b). Enfin $T_j v_l = 0$ si et seulement si $\omega^l = \omega^j$, c'est-à-dire $l = j$ puisque $0 \leqslant l, j \leqslant n - 1$.

**24. a)** Les $T_j$ commutent, donc $z^* = Tz$ avec $T = T_2T_3\cdots T_{n-1}$, quel que soit l'ordre des constructions. Pour $2 \leqslant l \leqslant n - 1$, $Tv_l = 0$, car $T_l v_l = 0$ et on peut appliquer $T_l$ en premier. De plus $Tv_0 = v_0$ et $Tv_1 = \prod_{j=2}^{n-1} \frac{\omega - \omega^j}{1 - \omega^j}\,v_1$. La linéarité donne $z^* = \widehat{z}_0 v_0 + c\,v_1$.

**24. b)** Posons $\Pi = \prod_{i=1}^{n-1}(1 - \omega^i)$, qui n'est pas nul. D'une part $\prod_{j=2}^{n-1}(1 - \omega^j) = \dfrac{\Pi}{1 - \omega}$. D'autre part, en mettant $\omega$ en facteur dans chacun des $n - 2$ termes et en posant $i = j - 1$ :

$$\begin{aligned} \prod_{j=2}^{n-1}(\omega - \omega^j) &= \omega^{n-2}\prod_{i=1}^{n-2}(1 - \omega^i) \\ &= \frac{\omega^{n-2}\,\Pi}{1 - \omega^{n-1}} = \frac{\omega^{-2}\,\Pi}{1 - \omega^{-1}}. \end{aligned}$$

Le quotient vaut $\omega^{-2} \times \dfrac{1 - \omega}{1 - \omega^{-1}}$. Or $1 - \omega = -\omega(1 - \omega^{-1})$. Il vaut donc $\omega^{-2} \times (-\omega) = -\omega^{-1}$, et $c = -\omega^{-1}\,\widehat{z}_1$.

**24. c)** **Théorème.** *Soit $z$ un polygone à $n \geqslant 3$ sommets. Appliquons-lui, dans un ordre quelconque, les constructions $T_2, \ldots, T_{n-1}$. Le polygone obtenu ne dépend pas de l'ordre. Il est régulier convexe si $\widehat{z}_1 \neq 0$, réduit à un point sinon. Son centre est l'isobarycentre de $z$ et son rayon est $|\widehat{z}_1|$.*

En effet, si $\widehat{z}_1 \neq 0$, alors $c \neq 0$ et $z^*$ est régulier d'indice $1$ ; la question 16. a) s'applique. Ses sommets $\widehat{z}_0 + c\,\omega^k$ sont à la distance $|c| = |\widehat{z}_1|$ du point $\widehat{z}_0$. C'est le théorème de Petr, Douglas et Neumann.

**24. d)** Soit $l \in \{2, \ldots, n - 1\}$ n'appartenant pas à $J$, et soit $z = v_1 + v_l$. D'après 23, l'image de $z$ est $\alpha v_1 + \beta v_l$ avec

$$\alpha = \prod_{j \in J} \frac{\omega - \omega^j}{1 - \omega^j} \neq 0, \qquad \beta = \prod_{j \in J} \frac{\omega^l - \omega^j}{1 - \omega^j} \neq 0,$$

car ni $1$ ni $l$ n'est dans $J$. Ses coordonnées sur $v_1$ et $v_l$ sont toutes deux non nulles. Or un polygone réduit à un point n'a que sa coordonnée sur $v_0$, et un polygone régulier d'indice $j$ n'a que ses coordonnées sur $v_0$ et $v_j$. L'image de $z$ n'est donc ni l'un ni l'autre : aucune des $n - 2$ étapes n'est superflue.

**25.** Soit $z = (z_0, z_1, z_2)$ la famille des affixes de $A$, $B$, $C$. Le triangle est parcouru dans le sens direct : quand on va de $z_k$ à $z_{k+1}$, l'intérieur est à gauche et l'extérieur à droite.

La rotation de centre $w_k$ associée à $T_2$ a pour angle $\frac{4\pi}{3}$, c'est-à-dire $-\frac{2\pi}{3}$ modulo $2\pi$. Vu de $w_k$, on va de $z_k$ à $z_{k+1}$ en tournant dans le sens indirect : $w_k$ est à droite du côté orienté, donc à l'extérieur du triangle. D'après 22. b), $T_2 z$ est ainsi formé des centres des triangles équilatéraux extérieurs.

Pour $n = 3$, la liste $T_2, \ldots, T_{n-1}$ se réduit à $T_2$. D'après 24, $T_2 z$ est un triangle équilatéral de même isobarycentre que $ABC$, sauf si $\widehat{z}_1 = 0$. Ce cas est exclu : on aurait $z = \widehat{z}_0v_0 + \widehat{z}_2v_2$, donc $ABC$ réduit à un point ou équilatéral indirect, puisque $v_2 = (1, \omega^2, \omega)$ est parcouru dans le sens indirect. C'est le théorème de Napoléon.

**26.** Pour $n = 4$, la liste est $T_2, T_3$ et $T_2 w = T_2T_3z = z^*$ : d'après 24, c'est un polygone régulier convexe d'indice $1$, c'est-à-dire un carré, ou un point.

Posons $y = T_2 w = \widehat{z}_0 v_0 + c\,v_1$. Ici $\omega = i$ et $y_{k+1} - y_k = c\,i^k(i - 1)$, donc $y_2 - y_1 = i\,(y_1 - y_0)$. Mais $T_2$ donne les milieux des côtés : $y_k = \frac{w_k + w_{k+1}}{2}$. Donc

$$y_1 - y_0 = \frac{w_2 - w_0}{2} \quad \text{et} \quad y_2 - y_1 = \frac{w_3 - w_1}{2},$$

d'où $w_3 - w_1 = i\,(w_2 - w_0)$. En prenant les modules, $|w_3 - w_1| = |w_2 - w_0|$ ; si cette longueur n'est pas nulle, le vecteur $\overrightarrow{w_1w_3}$ se déduit de $\overrightarrow{w_0w_2}$ par une rotation d'un quart de tour : les segments sont perpendiculaires.

<svg class="geo-svg-figure" viewBox="0 0 428 428" width="428" height="428" style="width:100%; max-width:428px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un quadrilatère convexe z₀z₁z₂z₃ et les carrés construits à l’extérieur sur ses quatre côtés, de centres w₀, w₁, w₂ et w₃. Les segments qui joignent les centres opposés, w₀w₂ et w₁w₃, ont la même longueur et se coupent à angle droit." xmlns="http://www.w3.org/2000/svg"><g transform="translate(24 45)"><polygon points="110,215 244.4,240.2 219.2,374.6 84.8,349.4" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2" stroke-dasharray="4 4"/><polygon points="244.4,240.2 278,122.6 395.6,156.2 362,273.8" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2" stroke-dasharray="4 4"/><polygon points="278,122.6 152,89 185.6,-37 311.6,-3.4" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2" stroke-dasharray="4 4"/><polygon points="152,89 110,215 -16,173 26,47" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2" stroke-dasharray="4 4"/><polygon points="110,215 244.4,240.2 278,122.6 152,89" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2" /><line x1="164.6" y1="294.8" x2="231.8" y2="42.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" /><line x1="320" y1="198.2" x2="68" y2="131" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" /><circle cx="110" cy="215" r="3" fill="var(--text-main, #0f172a)"/><text x="123" y="208" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₀</text><circle cx="244.4" cy="240.2" r="3" fill="var(--text-main, #0f172a)"/><text x="230.4" y="233.2" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₁</text><circle cx="278" cy="122.6" r="3" fill="var(--text-main, #0f172a)"/><text x="262" y="138.6" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₂</text><circle cx="152" cy="89" r="3" fill="var(--text-main, #0f172a)"/><text x="168" y="107" fill="var(--text-main, #0f172a)" font-size="14" text-anchor="middle">z₃</text><circle cx="164.6" cy="294.8" r="4" fill="var(--fig-bleu, #2563eb)"/><text x="164.6" y="313.8" fill="var(--fig-bleu, #2563eb)" font-size="14" text-anchor="middle">w₀</text><circle cx="320" cy="198.2" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="334" y="203.2" fill="var(--fig-rouge, #dc2626)" font-size="14" text-anchor="middle">w₁</text><circle cx="231.8" cy="42.8" r="4" fill="var(--fig-bleu, #2563eb)"/><text x="231.8" y="33.8" fill="var(--fig-bleu, #2563eb)" font-size="14" text-anchor="middle">w₂</text><circle cx="68" cy="131" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="54" y="136" fill="var(--fig-rouge, #dc2626)" font-size="14" text-anchor="middle">w₃</text></g></svg>

*Énoncé* (théorème de Van Aubel) : si on construit un carré sur chaque côté d'un quadrilatère, tous du même côté par rapport au sens de parcours, les segments qui joignent les centres des carrés opposés ont la même longueur et sont perpendiculaires (s'ils ne sont pas réduits à un point). Pour un quadrilatère convexe parcouru dans le sens direct, $T_3$ correspond aux carrés extérieurs, puisque l'angle est $-\frac{\pi}{2}$. Pour les carrés de l'autre côté, on parcourt le quadrilatère en sens inverse, $(z_0, z_3, z_2, z_1)$ : les côtés opposés restent opposés, et le même résultat s'applique.`,
        bareme: [
          'Question 22 : 0,5 point',
          'Question 23 : 0,5 point',
          'Question 24 : 1 point (a et b : 0,5 ; c et d : 0,5)',
          'Question 25 : 0,5 point, dont la moitié pour l’orientation et le cas dégénéré',
          'Question 26 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** L'idée centrale, énoncée clairement : chaque construction supprime **une** coordonnée du polygone et n'en crée aucune ; quand il ne reste que les indices $0$ et $1$, le polygone est régulier. Un théorème final complet, cas dégénéré compris.

**Erreurs fréquentes.** Utiliser la commutation des $T_j$ sans la justifier. Appliquer le théorème à $n = 3$ sans dire pourquoi $T_2$ donne les triangles **extérieurs**. Confondre $z^*$ (qui est régulier) et $w$ (qui ne l'est pas) à la question 26.`
      },
      {
        titre: 'Partie V : le jeu des différences', points: 4, duree: '1 h 20', chapitres: ['agreg-05', 'agreg-06', 'agreg-02'],
        enonce: r`Dans cette partie, $n \geqslant 2$. Le **jeu des différences** consiste à disposer $n$ entiers naturels en cercle, puis à remplacer chacun par l'écart (positif) avec son voisin suivant, et à recommencer. On étudie donc l'application $D : \mathbb{N}^n \to \mathbb{N}^n$ définie par

$$\begin{gathered} D(x)_k = |x_{k+1} - x_k| \quad (0 \leqslant k \leqslant n - 1), \\[1mm] \text{avec } x_n = x_0. \end{gathered}$$

On note $D^m$ l'application $D$ itérée $m$ fois et $\max x$ le plus grand des entiers $x_k$. On dit que le jeu **s'arrête** en partant de $x$ s'il existe $m$ tel que $D^m(x) = (0, \ldots, 0)$.

**27. a)** Calculer les itérés de $(0, 1, 3, 7)$ jusqu'à l'arrêt du jeu.

**27. b)** Calculer les premiers itérés de $(0, 0, 1)$. Le jeu s'arrête-t-il ?

**28.** Montrer que $\max D(x) \leqslant \max x$. En déduire que, pour tout $x \in \mathbb{N}^n$, la suite $(D^m(x))_{m \in \mathbb{N}}$ est périodique à partir d'un certain rang.

**29.** Dans cette question, $n = 2^r$ avec $r \geqslant 1$. On note $\overline{x} \in \mathbb{F}_2^n$ la réduction modulo $2$ de $x \in \mathbb{N}^n$ ; $S$ et $I_n$ désignent ici des matrices de $\mathcal{M}_n(\mathbb{F}_2)$.

**29. a)** Montrer que $\overline{D(x)} = (I_n + S)\,\overline{x}$ pour tout $x \in \mathbb{N}^n$. *(Cette égalité est vraie pour tout $n \geqslant 2$.)*

**29. b)** Montrer que $(I_n + S)^n = 0$. En déduire que toutes les coordonnées de $D^n(x)$ sont paires.

**29. c)** Vérifier que $D(2x) = 2D(x)$, puis montrer que, pour tout $s \in \mathbb{N}$, toutes les coordonnées de $D^{ns}(x)$ sont divisibles par $2^s$.

**29. d)** Conclure que le jeu s'arrête quel que soit $x$, en au plus $ns$ étapes dès que $\max x < 2^s$. Comparer avec la question 27. a).

**30.** Dans cette question, $n$ n'est pas une puissance de $2$ : on écrit $n = 2^r m$ avec $r \geqslant 0$ et $m$ impair, $m \geqslant 3$. On note $e = (0, \ldots, 0, 1) \in \mathbb{N}^n$.

**30. a)** Soit $Q = 1 + X + \cdots + X^{m-1} \in \mathbb{F}_2[X]$. Montrer que $Q$ divise $X^n - 1$ et que $Q$ est premier avec $X + 1$.

**30. b)** En déduire que $X^n - 1$ ne divise $(X + 1)^N$ pour aucun $N \in \mathbb{N}$, puis que la matrice $I_n + S$ de $\mathcal{M}_n(\mathbb{F}_2)$ n'est pas nilpotente.

**30. c)** Montrer que $D^N(e) \neq (0, \ldots, 0)$ pour tout $N \in \mathbb{N}$. Énoncer le théorème démontré dans les questions 29 et 30.

**31.** Dans cette question, $n$ est impair, $n \geqslant 3$, et $s$ désigne l'ordre de $2$ dans le groupe des éléments inversibles de $\mathbb{Z}/n\mathbb{Z}$.

**31. a)** Soit $x \in \{0, 1\}^n$. Montrer que $D^{2^s}(x) = D(x)$. En déduire que la suite $(D^m(x))_{m \geqslant 1}$ est périodique et que sa plus petite période divise $2^s - 1$.

**31. b)** Déterminer cette plus petite période pour $n = 7$ et $x = (0, 0, 0, 0, 0, 0, 1)$.

**32.** *(Synthèse.)* On prend $n = 2^r$ avec $r \geqslant 2$. Décomposer $X^n - 1$ en facteurs irréductibles dans $\mathbb{C}[X]$, puis dans $\mathbb{F}_2[X]$. Expliquer en quelques lignes comment ces deux décompositions, pour une même matrice de décalage, conduisent d'un côté à la géométrie des parties II à IV et de l'autre à l'arrêt du jeu.`,
        corrige: r`**27. a)** On obtient successivement, sans oublier l'écart entre le dernier nombre et le premier :

$$\begin{aligned} (0, 1, 3, 7) &\to (1, 2, 4, 7) \to (1, 2, 3, 6) \\ &\to (1, 1, 3, 5) \to (0, 2, 2, 4) \\ &\to (2, 0, 2, 4) \to (2, 2, 2, 2) \\ &\to (0, 0, 0, 0). \end{aligned}$$

Le jeu s'arrête en $7$ étapes.

**27. b)** $(0, 0, 1) \to (0, 1, 1) \to (1, 0, 1) \to (1, 1, 0) \to (0, 1, 1)$. On retrouve le deuxième terme : la suite est ensuite périodique de période $3$, et aucun de ces termes n'est nul. Le jeu ne s'arrête jamais.

**28.** Pour deux entiers naturels $a$ et $b$, $|a - b| \leqslant \max(a, b)$. Donc chaque coordonnée de $D(x)$ est au plus $\max x$, et $\max D(x) \leqslant \max x$.

Par récurrence, tous les $D^m(x)$ appartiennent à $\{0, 1, \ldots, \max x\}^n$, ensemble fini. D'après le principe des tiroirs, il existe $m_0 < m_1$ tels que $D^{m_0}(x) = D^{m_1}(x)$. En appliquant $D^i$, on a $D^{m_0 + i}(x) = D^{m_1 + i}(x)$ pour tout $i \in \mathbb{N}$ : à partir du rang $m_0$, la suite est périodique, de période $m_1 - m_0$.

**29. a)** Pour deux entiers, $|a - b|$ vaut $a - b$ ou $b - a$, et $a - b \equiv b - a \equiv a + b \pmod 2$. Donc $D(x)_k \equiv x_k + x_{k+1} \pmod 2$, ce qui est la coordonnée d'indice $k$ de $(I_n + S)\overline{x}$.

**29. b)** L'anneau $\mathcal{C}_n(\mathbb{F}_2)$ est commutatif (question 9) et $2 \cdot I_n = 0$. D'après la question 6. b), avec $p = 2$ et $n = 2^r$ :

$$(I_n + S)^{2^r} = I_n^{2^r} + S^{2^r} = I_n + S^n = 2I_n = 0.$$

D'après a), appliqué $n$ fois, $\overline{D^n(x)} = (I_n + S)^n\,\overline{x} = 0$ : les coordonnées de $D^n(x)$ sont paires.

**29. c)** $|2x_{k+1} - 2x_k| = 2|x_{k+1} - x_k|$, donc $D(2x) = 2D(x)$. Par récurrence, $D^m(ax) = aD^m(x)$ pour $a = 2^s$ et tout $m$.

Montrons par récurrence sur $s$ que $D^{ns}(x) \in 2^s\,\mathbb{N}^n$. C'est vrai pour $s = 0$. Si $D^{ns}(x) = 2^s y$ avec $y \in \mathbb{N}^n$, alors $D^{n(s+1)}(x) = D^n(2^s y) = 2^s D^n(y)$. D'après b), $D^n(y) \in 2\mathbb{N}^n$, donc $D^{n(s+1)}(x) \in 2^{s+1}\mathbb{N}^n$.

**29. d)** Soit $x \in \mathbb{N}^n$ et soit $s$ tel que $\max x < 2^s$ ; un tel $s$ existe. Les coordonnées de $D^{ns}(x)$ sont divisibles par $2^s$ et, d'après 28, comprises entre $0$ et $\max x < 2^s$ : elles sont nulles. Le jeu s'arrête donc en au plus $ns$ étapes.

Pour $(0, 1, 3, 7)$, $n = 4$ et $s = 3$ : la majoration annonce au plus $12$ étapes, il en a fallu $7$.

**30. a)** On a $X^m - 1 = (X - 1)Q$. De plus $X^n - 1 = (X^m)^{2^r} - 1$ est divisible par $X^m - 1$, car $Y - 1$ divise $Y^{2^r} - 1$. Donc $Q$ divise $X^n - 1$.

Dans $\mathbb{F}_2[X]$, $X + 1 = X - 1$ est de degré $1$, donc irréductible, et a pour racine $1$. Or $Q(1) = m \cdot 1 = 1 \neq 0$, car $m$ est impair. Donc $X + 1$ ne divise pas $Q$, et ces deux polynômes sont premiers entre eux.

**30. b)** Supposons que $X^n - 1$ divise $(X + 1)^N$. Alors $Q$ divise $(X+1)^N$. Mais $Q$ est premier avec $X + 1$, donc avec $(X + 1)^N$. Donc $Q$ divise $1$ : c'est impossible, car $\deg Q = m - 1 \geqslant 2$.

Le polynôme minimal de $S$ sur $\mathbb{F}_2$ est $X^n - 1$ (question 8. c). Dire que $(I_n + S)^N = 0$, c'est dire que $X^n - 1$ divise $(X + 1)^N$ : ce n'est vrai pour aucun $N$. La matrice $I_n + S$ n'est pas nilpotente.

**30. c)** Supposons que $D^N(e) = 0$. En réduisant modulo $2$ (question 29. a), $(I_n + S)^N\,\overline{e} = 0$. La matrice $S$ commute avec $I_n + S$, donc $(I_n + S)^N\,S^j\overline{e} = 0$ pour tout $j \in \mathbb{N}$. Or les vecteurs $\overline{e}, S\overline{e}, \ldots, S^{n-1}\overline{e}$ sont, à l'ordre près, ceux de la base canonique de $\mathbb{F}_2^n$, puisque $S$ décale l'unique coordonnée non nulle. Donc $(I_n + S)^N = 0$, ce qui contredit b). Le jeu ne s'arrête jamais en partant de $e$.

**Théorème.** *Le jeu des différences à $n$ nombres s'arrête pour toute position de départ si et seulement si $n$ est une puissance de $2$.*

**31. a)** Comme $n$ est impair, $2$ est inversible modulo $n$ : $s$ est bien défini, et $n$ divise $2^s - 1$. La question 6. b) et $S^n = I_n$ donnent, dans $\mathcal{M}_n(\mathbb{F}_2)$,

$$(I_n + S)^{2^s} = I_n + S^{2^s} = I_n + S.$$

Soit $x \in \{0, 1\}^n$. D'après 28, tous les $D^m(x)$ sont dans $\{0, 1\}^n$, et un élément de $\{0, 1\}^n$ est déterminé par sa réduction modulo $2$. Or, d'après 29. a),

$$\overline{D^{2^s}(x)} = (I_n + S)^{2^s}\,\overline{x} = (I_n + S)\,\overline{x} = \overline{D(x)}.$$

Donc $D^{2^s}(x) = D(x)$. En appliquant $D$ encore $m - 1$ fois, on a $D^{m + 2^s - 1}(x) = D^m(x)$ pour tout $m \geqslant 1$ : la suite est périodique dès le rang $1$ et $2^s - 1$ est une période. Soit $t$ la plus petite période. La division euclidienne $2^s - 1 = tq + t'$, avec $0 \leqslant t' < t$, montre que $t'$ est nul, sinon ce serait une période plus petite. Donc $t$ divise $2^s - 1$.

**31. b)** Modulo $7$ : $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 1$. Donc $s = 3$, et la période divise $2^3 - 1 = 7$, qui est premier : elle vaut $1$ ou $7$.

Si elle valait $1$, le vecteur $y = D(x)$ vérifierait $D(y) = y$, donc $(I_7 + S)\overline{y} = \overline{y}$, soit $S\overline{y} = 0$ et $\overline{y} = 0$, car $S$ est inversible. On aurait $D(x) = 0$, ce que la question 30. c) exclut ($n = 7$ n'est pas une puissance de $2$ et $x = e$). La plus petite période est donc $7$.

**32.** *Dans $\mathbb{C}[X]$* : $X^n - 1 = \prod_{j=0}^{n-1}(X - \omega^j)$, produit de $n$ facteurs de degré $1$ **deux à deux distincts**.

*Dans $\mathbb{F}_2[X]$* : comme $n = 2^r$, la question 6. b) dans l'anneau $\mathbb{F}_2[X]$ donne $X^n - 1 = X^n + 1 = (X + 1)^n$ : un **seul** facteur irréductible, avec la multiplicité $n$.

*Conséquences.* Dans les deux cas, $X^n - 1$ est le polynôme minimal de $S$. Sur $\mathbb{C}$, il est scindé à racines simples : $S$ est diagonalisable, $\mathbb{C}^n$ se décompose en $n$ droites stables, et chaque polygone est la somme d'un polygone réduit à un point et de polygones réguliers, que les matrices circulantes étirent ou suppriment séparément. C'est ce qui donne les milieux, la forme limite et le polygone régulier de la partie IV.

Sur $\mathbb{F}_2$, il n'y a qu'une racine : $S$ n'est pas diagonalisable, mais $I_n + S$ est nilpotente. En itérant, tout disparaît modulo $2$, puis modulo $4$, etc. : le jeu s'arrête.`,
        bareme: [
          'Question 27 : 0,5 point',
          'Question 28 : 0,5 point',
          'Question 29 : 1 point (a et b : 0,5 ; c et d : 0,5)',
          'Question 30 : 1 point (a et b : 0,5 ; c : 0,5)',
          'Question 31 : 0,5 point',
          'Question 32 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** Cette partie est accessible sans avoir traité la géométrie : un candidat bloqué en partie III doit y venir. Les questions 27 à 29 ne demandent que du soin. À la question 32, on attend le lien entre racines simples et diagonalisation, entre racine multiple et nilpotence.

**Erreurs fréquentes.** Oublier la différence entre le dernier et le premier nombre. Écrire $D(x) = (I_n + S)x$ dans $\mathbb{N}^n$ : l'égalité n'est vraie que modulo $2$, et $D$ n'est pas linéaire. À la question 30. c), conclure de « $I_n + S$ n'est pas nilpotente » qu'un vecteur **quelconque** ne s'annule jamais : il faut le montrer pour $e$, et c'est faux pour $x = (1, \ldots, 1)$.

**Gestion du temps.** Il n'est pas nécessaire de finir. À la session 2025, la barre d'admissibilité de l'agrégation interne était inférieure à la moitié des points (89 sur 200). Mieux vaut traiter proprement les préliminaires, la partie I et une autre partie que survoler tout le sujet.`
      }
    ]
  });

  window.MATHS_SUJETS.push({
    id: 'agreg-interne-2',
    level: 'agreg',
    concours: 'Agrégation de mathématiques, concours interne et CAERPA',
    epreuve: 'Seconde épreuve écrite (dominante analyse et probabilités)',
    titre: 'Sujet 2 : sommes de nombres au hasard, équation à retard et transformée de Laplace',
    duree: '6 h', points: 20, calculatrice: false,
    titreTag: 'Agrégation interne maths : sujet corrigé, écrit 2',
    description: 'Sujet d’entraînement à l’écrit 2 de l’agrégation interne de maths : sommes de lois uniformes, équation à retard, théorème central limite. Corrigé, barème.',
    intro: r`Combien de nombres tirés au hasard entre $0$ et $1$ faut-il additionner pour dépasser $1$ ? pour dépasser $x$ ? La première réponse est $e$ ; la seconde conduit des séries de fonctions à une équation différentielle à retard, puis à un résultat asymptotique étonnamment précis. Le sujet s'adresse aux candidats à l'agrégation interne et au CAERPA, se traite sans calculatrice et reste dans le programme de l'interne.`,
    chapitres: ['agreg-26', 'agreg-20', 'agreg-21', 'agreg-14', 'agreg-11', 'agreg-16', 'agreg-17', 'agreg-10', 'agreg-22'],
    parties: [
      {
        titre: 'Préliminaires : vrai ou faux et questions de cours', points: 4, duree: '1 h', chapitres: ['agreg-10', 'agreg-11', 'agreg-20', 'agreg-21'],
        enonce: r`### Objectif et organisation du sujet

On tire des nombres au hasard entre $0$ et $1$ et on les additionne jusqu'à dépasser un réel $x \geqslant 0$. Le sujet étudie le nombre $N_x$ de tirages nécessaires et surtout son espérance $m(x)$. On montre que

$$m(x) = 2x + \frac{2}{3} + h(x),$$

où $h(x)$ tend vers $0$ à une vitesse exponentielle.

La **partie I** traite le cas $x \leqslant 1$. La **partie II** établit une équation vérifiée par $m$ et calcule $m$ exactement. La **partie III**, cœur du sujet, démontre le résultat asymptotique. La **partie IV** étudie la loi de $N_x$ ; elle n'utilise que les questions 6, 8 et 9. La **partie V** retrouve la constante $\frac{2}{3}$ par une transformée de Laplace ; elle utilise les questions 15 et 22. Un résultat de l'énoncé peut être admis pour traiter la suite.

Toutes les variables aléatoires sont définies sur un même espace probabilisé $(\Omega, \mathcal{F}, \mathbb{P})$. L'espérance et la variance d'une variable $X$ sont notées $\mathbb{E}(X)$ et $\mathbb{V}(X)$.

### Vrai ou faux

Dire si chacune des affirmations suivantes est vraie ou fausse, en justifiant soigneusement la réponse.

**1.** Soit $f : [0 ; +\infty[ \to \mathbb{R}$ une fonction continue et positive. *Affirmation :* « si l'intégrale $\int_0^{+\infty} f(t)\,dt$ converge, alors $f$ tend vers $0$ en $+\infty$. »

**2.** Soit $(u_n)_{n \geqslant 1}$ une suite **décroissante** de réels positifs. *Affirmation :* « si la série $\sum u_n$ converge, alors $n u_n$ tend vers $0$. »

**3.** Soient $X$ et $Y$ deux variables aléatoires de Bernoulli. *Affirmation :* « si $\operatorname{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes. »

**4.** *Affirmation :* « si une suite $(X_n)$ de variables aléatoires réelles converge en loi vers $X$, alors $X_n - X$ converge en probabilité vers $0$. »

### Quatre résultats de cours

**5.** Soit $X$ une variable aléatoire à valeurs dans $\mathbb{N}$ et soit $G : \mathbb{N} \to \mathbb{R}$ une fonction croissante telle que $G(0) = 0$.

**5. a)** Montrer que, pour tout $K \in \mathbb{N}^*$,

$$\begin{aligned} &\sum_{k=0}^{K} G(k)\,\mathbb{P}(X = k) \\ &\ = \sum_{k=0}^{K-1} \left(G(k+1) - G(k)\right)\mathbb{P}(X > k) \\ &\qquad - G(K)\,\mathbb{P}(X > K). \end{aligned}$$

**5. b)** En déduire que si la série $\sum \left(G(k+1) - G(k)\right)\mathbb{P}(X > k)$ converge, alors $G(X)$ admet une espérance, égale à la somme de cette série. Écrire ce résultat pour $\mathbb{E}(X)$ et pour $\mathbb{E}(X^2)$.

**6.** Énoncer et démontrer l'inégalité de Bienaymé-Tchebychev, en admettant seulement la croissance et la linéarité de l'espérance. En déduire la loi faible des grands nombres pour une suite de variables aléatoires indépendantes, de même loi et admettant une variance.

**7.** Soient $a \in \mathbb{R}$ et $g : [a - 1 ; +\infty[ \to \mathbb{R}$ une fonction continue. Pour $x \geqslant a$, on pose

$$\begin{gathered} F(x) = \int_{x-1}^{x} g(t)\,dt, \\[1mm] J(x) = \int_{x-1}^{x} (t - x + 1)\,g(t)\,dt. \end{gathered}$$

Montrer que $F$ et $J$ sont de classe $\mathcal{C}^1$ sur $[a ; +\infty[$, que $F'(x) = g(x) - g(x - 1)$ et que $J'(x) = g(x) - F(x)$.

**8.** Soit $(X_n)$ une suite de variables aléatoires réelles qui converge en loi vers une variable $X$ dont la fonction de répartition $\Phi$ est continue sur $\mathbb{R}$. Soit $(y_n)$ une suite réelle de limite $y$. Montrer que $\mathbb{P}(X_n \leqslant y_n)$ tend vers $\Phi(y)$.`,
        corrige: r`**1.** **Fausse.** Pour $k \geqslant 2$, posons $I_k = \left[k - \frac{1}{k^2} ; k + \frac{1}{k^2}\right]$ ; ces intervalles sont deux à deux disjoints, car $\frac{1}{k^2} \leqslant \frac{1}{4}$. Soit $f$ la fonction affine par morceaux, nulle hors des $I_k$, dont le graphe forme sur chaque $I_k$ un triangle de hauteur $1$, de sommet au point d'abscisse $k$. L'aire de ce triangle est $\frac{1}{k^2}$. La fonction $f$ est continue et positive. Pour tout $A \geqslant 0$,

$$\int_0^A f(t)\,dt \leqslant \sum_{k=2}^{+\infty} \frac{1}{k^2} < +\infty,$$

donc l'intégrale converge (la fonction $A \mapsto \int_0^A f$ est croissante et majorée). Mais $f(k) = 1$ pour tout $k \geqslant 2$ : $f$ ne tend pas vers $0$.

**2.** **Vraie.** Soit $R_n = \sum_{k > n} u_k$, qui tend vers $0$. La suite étant décroissante, $n\,u_{2n} \leqslant \sum_{k=n+1}^{2n} u_k \leqslant R_n$, donc $2n\,u_{2n} \to 0$. De plus $0 \leqslant (2n+1)u_{2n+1} \leqslant 2n\,u_{2n} + u_{2n}$, qui tend aussi vers $0$. Les termes de rang pair et de rang impair de $(n u_n)$ tendent vers $0$, donc $n u_n \to 0$.

**3.** **Vraie.** Notons $p = \mathbb{P}(X = 1)$ et $q = \mathbb{P}(Y = 1)$. La variable $XY$ est à valeurs dans $\{0, 1\}$, donc $\mathbb{E}(XY) = \mathbb{P}(X = 1, Y = 1)$. L'hypothèse s'écrit donc $\mathbb{P}(X = 1, Y = 1) = pq$. On en déduit les trois autres cas :

• $\mathbb{P}(X = 1, Y = 0) = p - pq = p(1 - q)$ ;

• $\mathbb{P}(X = 0, Y = 1) = q - pq = (1 - p)q$ ;

• $\mathbb{P}(X = 0, Y = 0) = 1 - p - q + pq = (1 - p)(1 - q)$.

Les variables sont indépendantes. *(C'est faux en général : les variables de Bernoulli sont un cas particulier.)*

**4.** **Fausse.** Soit $X$ de loi normale centrée réduite et $X_n = -X$ pour tout $n$. Par symétrie de la densité, $X_n$ a la même loi que $X$, donc $(X_n)$ converge en loi vers $X$. Mais $|X_n - X| = 2|X|$ et $\mathbb{P}(|X_n - X| \geqslant 1) = \mathbb{P}\left(|X| \geqslant \frac{1}{2}\right)$ est un nombre strictement positif qui ne dépend pas de $n$ : il ne tend pas vers $0$.

**5. a)** Pour $k \geqslant 1$, $\mathbb{P}(X = k) = \mathbb{P}(X > k - 1) - \mathbb{P}(X > k)$. Comme $G(0) = 0$,

$$\begin{aligned} &\sum_{k=0}^{K} G(k)\,\mathbb{P}(X = k) \\ &\ = \sum_{k=1}^{K} G(k)\,\mathbb{P}(X > k - 1) \\ &\qquad - \sum_{k=1}^{K} G(k)\,\mathbb{P}(X > k) \\ &\ = \sum_{k=0}^{K-1} G(k + 1)\,\mathbb{P}(X > k) \\ &\qquad - \sum_{k=0}^{K} G(k)\,\mathbb{P}(X > k), \end{aligned}$$

ce qui donne l'égalité en isolant le terme $k = K$ de la seconde somme.

**5. b)** $G$ est croissante et $G(0) = 0$, donc $G \geqslant 0$. Notons $\sigma$ la somme de la série, à termes positifs, supposée convergente. D'après a), $\sum_{k=0}^{K} G(k)\,\mathbb{P}(X = k) \leqslant \sigma$ pour tout $K$ : la série à termes positifs $\sum G(k)\,\mathbb{P}(X = k)$ converge. D'après le théorème de transfert, $G(X)$ admet une espérance.

Reste à voir que le terme $G(K)\,\mathbb{P}(X > K)$ tend vers $0$. Par croissance de $G$,

$$\begin{aligned} 0 \leqslant G(K)\,\mathbb{P}(X > K) &= \sum_{k > K} G(K)\,\mathbb{P}(X = k) \\ &\leqslant \sum_{k > K} G(k)\,\mathbb{P}(X = k), \end{aligned}$$

reste d'une série convergente. En faisant tendre $K$ vers $+\infty$ dans a), $\mathbb{E}(G(X)) = \sigma$.

Avec $G(k) = k$, puis $G(k) = k^2$, sous réserve de convergence :

$$\begin{gathered} \mathbb{E}(X) = \sum_{k=0}^{+\infty} \mathbb{P}(X > k), \\[1mm] \mathbb{E}(X^2) = \sum_{k=0}^{+\infty} (2k + 1)\,\mathbb{P}(X > k). \end{gathered}$$

**6.** *Énoncé.* Si $X$ admet une variance, alors pour tout $\varepsilon > 0$, $\mathbb{P}\left(|X - \mathbb{E}(X)| \geqslant \varepsilon\right) \leqslant \dfrac{\mathbb{V}(X)}{\varepsilon^2}$.

*Démonstration.* Soit $A$ l'événement $\{|X - \mathbb{E}(X)| \geqslant \varepsilon\}$. On a $\varepsilon^2\,\mathbf{1}_A \leqslant (X - \mathbb{E}(X))^2$ : si $\omega \in A$, c'est la définition de $A$ ; sinon, le membre de gauche est nul. En prenant les espérances, $\varepsilon^2\,\mathbb{P}(A) \leqslant \mathbb{V}(X)$.

*Loi faible des grands nombres.* Soient $X_1, X_2, \ldots$ indépendantes, de même loi, d'espérance $\mu$ et de variance $\sigma^2$, et $M_n = \frac{1}{n}(X_1 + \cdots + X_n)$. Alors $\mathbb{E}(M_n) = \mu$ et, par indépendance, $\mathbb{V}(M_n) = \frac{1}{n^2} \times n\sigma^2 = \frac{\sigma^2}{n}$. Donc, pour tout $\varepsilon > 0$, $\mathbb{P}(|M_n - \mu| \geqslant \varepsilon) \leqslant \frac{\sigma^2}{n\varepsilon^2} \to 0$ : $M_n$ converge en probabilité vers $\mu$.

**7.** Soient $\Gamma_0$ et $\Gamma_1$ les primitives sur $[a - 1 ; +\infty[$, nulles en $a - 1$, des fonctions continues $g$ et $t \mapsto t\,g(t)$. Elles sont de classe $\mathcal{C}^1$. Pour $x \geqslant a$, $F(x) = \Gamma_0(x) - \Gamma_0(x - 1)$, donc $F$ est de classe $\mathcal{C}^1$ et $F'(x) = g(x) - g(x - 1)$.

Pour $J$, la fonction intégrée dépend de $x$ : on **développe** d'abord, par linéarité :

$$\begin{aligned} J(x) &= \int_{x-1}^{x} t\,g(t)\,dt - (x - 1)\int_{x-1}^{x} g(t)\,dt \\ &= \Gamma_1(x) - \Gamma_1(x - 1) - (x - 1)F(x). \end{aligned}$$

Donc $J$ est de classe $\mathcal{C}^1$ et

$$\begin{aligned} J'(x) = {}&x\,g(x) - (x - 1)g(x - 1) - F(x) \\ &- (x - 1)\left(g(x) - g(x - 1)\right) \\ = {}&g(x) - F(x). \end{aligned}$$

**8.** Soit $\varepsilon > 0$. Par continuité de $\Phi$ en $y$, il existe $\eta > 0$ tel que $\Phi(y + \eta) \leqslant \Phi(y) + \varepsilon$ et $\Phi(y - \eta) \geqslant \Phi(y) - \varepsilon$. À partir d'un certain rang, $y - \eta \leqslant y_n \leqslant y + \eta$, donc

$$\mathbb{P}(X_n \leqslant y - \eta) \leqslant \mathbb{P}(X_n \leqslant y_n) \leqslant \mathbb{P}(X_n \leqslant y + \eta).$$

Les deux membres extrêmes tendent vers $\Phi(y - \eta)$ et $\Phi(y + \eta)$, car $\Phi$ est continue en ces points. À partir d'un certain rang, on a donc $\Phi(y) - 2\varepsilon \leqslant \mathbb{P}(X_n \leqslant y_n) \leqslant \Phi(y) + 2\varepsilon$.`,
        bareme: [
          'Questions 1 à 4 : 0,5 point chacune ; rien pour une réponse sans justification',
          'Question 5 : 0,5 point, dont la moitié pour la limite du terme de bord',
          'Question 6 : 0,5 point',
          'Question 7 : 0,5 point',
          'Question 8 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** Un contre-exemple vraiment vérifié, un dessin pour la question 1, la conclusion écrite clairement au début ou à la fin de chaque réponse.

**Erreurs fréquentes.** À la question 3, répondre « faux » par réflexe : l'énoncé général est faux, mais pas celui-ci. À la question 5, faire tendre $K$ vers $+\infty$ sans s'occuper du terme $G(K)\,\mathbb{P}(X > K)$. À la question 7, dériver $J$ comme si la fonction sous l'intégrale ne dépendait pas de $x$ : c'est la faute que ce type de question cherche à repérer.`
      },
      {
        titre: 'Partie I : dépasser 1', points: 3.5, duree: '1 h', chapitres: ['agreg-20', 'agreg-21', 'agreg-17'],
        enonce: r`Dans toute la suite, $(U_k)_{k \geqslant 1}$ est une suite de variables aléatoires indépendantes, de loi uniforme sur $[0 ; 1]$. On pose $S_0 = 0$ et, pour $k \geqslant 1$, $S_k = U_1 + \cdots + U_k$. Pour tout réel $x \geqslant 0$, on note

$$\begin{gathered} N_x = \min\{k \geqslant 1,\ S_k > x\}, \\[1mm] \text{avec } N_x = +\infty \text{ si cet ensemble est vide.} \end{gathered}$$

On admet que $N_x$ est une variable aléatoire. Pour $k \in \mathbb{N}$ et $x \in \mathbb{R}$, on pose $F_k(x) = \mathbb{P}(S_k \leqslant x)$. Ainsi $F_0(x) = 1$ si $x \geqslant 0$, et $F_k(x) = 0$ pour tout $k$ si $x < 0$.

**9.** Soit $x \geqslant 0$. Montrer que, pour tout $k \in \mathbb{N}$, les événements $\{N_x > k\}$ et $\{S_k \leqslant x\}$ ont la même probabilité.

**10. a)** Montrer que, pour tout $k \in \mathbb{N}$ et tout $x \in \mathbb{R}$,

$$F_{k+1}(x) = \int_0^1 F_k(x - u)\,du = \int_{x-1}^{x} F_k(t)\,dt.$$

**10. b)** En déduire que, pour tout $k \in \mathbb{N}$ et tout $x \in [0 ; 1]$, $F_k(x) = \dfrac{x^k}{k!}$. Quel volume a-t-on ainsi calculé pour $k = 3$ et $x = 1$ ?

**11. a)** Montrer que $\mathbb{P}(N_1 = +\infty) = 0$, puis déterminer la loi de $N_1$.

**11. b)** Montrer que $\mathbb{E}(N_1) = e$ et que $\mathbb{V}(N_1) = 3e - e^2$. *(Sur l'événement $\{N_1 = +\infty\}$, de probabilité nulle, on donne à $N_1$ la valeur $0$, ce qui ne change rien à la suite. On fera de même pour $N_x$.)*

**12.** On peut donc estimer $e$ en ne tirant que des nombres au hasard. On suppose que `+ '`random()`' + r` renvoie un nombre choisi au hasard, uniformément, dans $[0 ; 1[$.

**12. a)** Écrire en Python, ou en langage naturel, une fonction `+ '`depasse(x)`' + r` qui simule $N_x$, puis une fonction `+ '`moyenne(M)`' + r` qui renvoie la moyenne $\overline{N}_M$ de $M$ simulations indépendantes de $N_1$.

**12. b)** Montrer que $\overline{N}_M$ est un estimateur sans biais et convergent de $e$.

**13.** On donne $2{,}718 < e < 2{,}719$. On veut que l'erreur $|\overline{N}_M - e|$ soit inférieure à $0{,}01$ avec une probabilité d'au moins $0{,}95$.

**13. a)** Montrer que $\mathbb{V}(N_1) \leqslant 0{,}77$, et qu'il suffit de prendre $M = 154\,000$ d'après l'inégalité de Bienaymé-Tchebychev.

**13. b)** Quel ordre de grandeur de $M$ le théorème central limite suggère-t-il ? *On donne $1{,}96^2 \approx 3{,}84$, et $\mathbb{P}(|Z| \leqslant 1{,}96) \approx 0{,}95$ si $Z$ suit la loi normale centrée réduite.* Comparer les deux méthodes.`,
        corrige: r`**9.** Pour $k = 0$, les deux événements sont certains : $N_x \geqslant 1$ et $S_0 = 0 \leqslant x$. Soit $k \geqslant 1$. L'événement $\{N_x > k\}$ signifie que $S_1 \leqslant x, \ldots, S_k \leqslant x$. Les $U_i$ sont positives presque sûrement, donc on a presque sûrement $S_1 \leqslant S_2 \leqslant \cdots \leqslant S_k$ : ces $k$ inégalités équivalent à la dernière. D'où $\mathbb{P}(N_x > k) = \mathbb{P}(S_k \leqslant x) = F_k(x)$.

**10. a)** *Cas $k = 0$.* $F_1(x) = \mathbb{P}(U_1 \leqslant x)$ est la longueur de $\{u \in [0 ; 1],\ u \leqslant x\}$, c'est-à-dire $\int_0^1 F_0(x - u)\,du$, puisque $F_0(x - u)$ vaut $1$ si $u \leqslant x$ et $0$ sinon.

*Cas $k \geqslant 1$.* Les variables $U_1, \ldots, U_{k+1}$ sont indépendantes : le vecteur $(U_1, \ldots, U_{k+1})$ a pour densité l'indicatrice du cube $[0 ; 1]^{k+1}$. En intégrant d'abord par rapport aux $k$ premières variables (théorème de Fubini-Tonelli, la fonction intégrée étant positive) :

$$\begin{aligned} &F_{k+1}(x) \\ &= \int_0^1 \left(\int_{[0 ; 1]^k} \mathbf{1}_{\{u_1 + \cdots + u_k \leqslant x - u\}}\,du_1 \cdots du_k\right)du \\ &= \int_0^1 F_k(x - u)\,du. \end{aligned}$$

Le changement de variable affine $t = x - u$ donne la seconde écriture.

**10. b)** Par récurrence sur $k$. Pour $k = 0$, $F_0(x) = 1$ sur $[0 ; 1]$. Supposons l'égalité vraie au rang $k$ et soit $x \in [0 ; 1]$. Alors $x - 1 \leqslant 0$ et $F_k$ est nulle sur $]-\infty ; 0[$, donc

$$F_{k+1}(x) = \int_0^x F_k(t)\,dt = \int_0^x \frac{t^k}{k!}\,dt = \frac{x^{k+1}}{(k+1)!}.$$

Pour $k = 3$ et $x = 1$ : le tétraèdre $\{(u_1, u_2, u_3) \in [0 ; 1]^3,\ u_1 + u_2 + u_3 \leqslant 1\}$ a pour volume $\frac{1}{6}$.

**11. a)** Pour tout $k$, $\mathbb{P}(N_1 = +\infty) \leqslant \mathbb{P}(N_1 > k) = \frac{1}{k!}$, qui tend vers $0$. Donc $\mathbb{P}(N_1 = +\infty) = 0$. Pour tout $k \geqslant 1$,

$$\begin{aligned} \mathbb{P}(N_1 = k) &= \mathbb{P}(N_1 > k - 1) - \mathbb{P}(N_1 > k) \\ &= \frac{1}{(k-1)!} - \frac{1}{k!} = \frac{k - 1}{k!}. \end{aligned}$$

En particulier $\mathbb{P}(N_1 = 1) = 0$ : il faut presque sûrement au moins deux nombres.

**11. b)** On applique la question 5. La série $\sum \frac{1}{k!}$ converge, donc $\mathbb{E}(N_1) = \sum_{k=0}^{+\infty} \frac{1}{k!} = e$. La série $\sum \frac{2k + 1}{k!}$ converge aussi, et

$$\begin{aligned} \mathbb{E}(N_1^2) &= 2\sum_{k=1}^{+\infty} \frac{1}{(k-1)!} + \sum_{k=0}^{+\infty} \frac{1}{k!} \\ &= 2e + e = 3e. \end{aligned}$$

Donc $\mathbb{V}(N_1) = 3e - e^2$.

**12. a)** Une solution possible :
` + py(`from random import random

def depasse(x):
    somme = 0
    k = 0
    while somme <= x:
        somme = somme + random()
        k = k + 1
    return k

def moyenne(M):
    total = 0
    for i in range(M):
        total = total + depasse(1)
    return total / M`) + r`La boucle s'exécute au moins une fois, puisque $x \geqslant 0$, et s'arrête au premier $k$ tel que $S_k > x$ : la valeur renvoyée est bien $N_x$. La boucle se termine avec la probabilité $1$, mais aucun nombre d'étapes ne peut être garanti à l'avance.

**12. b)** Par linéarité, $\mathbb{E}(\overline{N}_M) = \mathbb{E}(N_1) = e$ : l'estimateur est sans biais. Les simulations sont indépendantes, de même loi, et $N_1$ admet une variance : la loi faible des grands nombres (question 6) montre que $\overline{N}_M$ converge en probabilité vers $e$. L'estimateur est convergent.

**13. a)** La fonction $t \mapsto 3t - t^2$ est décroissante sur $\left[\frac{3}{2} ; +\infty\right[$. Comme $e > 2{,}718$, $\mathbb{V}(N_1) \leqslant 3 \times 2{,}718 - 2{,}718^2 = 8{,}154 - 7{,}387\,524 < 0{,}77$.

L'inégalité de Bienaymé-Tchebychev donne

$$\mathbb{P}\left(|\overline{N}_M - e| \geqslant 0{,}01\right) \leqslant \frac{\mathbb{V}(N_1)}{M \times 0{,}01^2} \leqslant \frac{7\,700}{M}.$$

Ce majorant est inférieur ou égal à $0{,}05$ dès que $M \geqslant \frac{7\,700}{0{,}05} = 154\,000$.

**13. b)** D'après le théorème central limite, pour $M$ grand, $\sqrt{M}\,\dfrac{\overline{N}_M - e}{\sigma}$ suit approximativement la loi normale centrée réduite, avec $\sigma^2 = \mathbb{V}(N_1) \leqslant 0{,}77$. L'erreur est donc inférieure à $\frac{1{,}96\,\sigma}{\sqrt{M}}$ avec une probabilité voisine de $0{,}95$. Il suffit que $\frac{1{,}96\,\sigma}{\sqrt{M}} \leqslant 0{,}01$, ce que garantit

$$\begin{aligned} M &\geqslant 1{,}96^2 \times 0{,}77 \times 10^4 \\ &\approx 3{,}84 \times 7\,700 \approx 29\,600. \end{aligned}$$

C'est environ cinq fois moins. L'inégalité de Bienaymé-Tchebychev est une **garantie**, valable pour toute loi, donc pessimiste. Le théorème central limite donne une **approximation**, bien plus fine, mais sans majoration de l'erreur commise pour un $M$ donné.`,
        bareme: [
          'Question 9 : 0,5 point',
          'Question 10 : 1 point (0,5 pour a ; 0,5 pour b)',
          'Question 11 : 1 point (0,5 pour a ; 0,5 pour b)',
          'Question 12 : 0,5 point',
          'Question 13 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** Dire où sert l'**indépendance** : c'est elle qui donne la densité du vecteur à la question 10. a) et la variance de la moyenne à la question 12. b). À la question 13, distinguer une majoration démontrée et une approximation.

**Erreurs fréquentes.** Écrire que la densité de $S_2$ est la somme des densités. Oublier d'exclure le cas $N_1 = +\infty$. Dans le programme, initialiser le compteur à $1$, ce qui décale le résultat, ou tester `+ '`somme < x`' + r` : presque sûrement sans effet si $x > 0$, mais la fonction renvoie alors $0$ au lieu de $1$ pour $x = 0$.`
      },
      {
        titre: 'Partie II : une équation différentielle à retard', points: 3.5, duree: '1 h 05', chapitres: ['agreg-14', 'agreg-16', 'agreg-11'],
        enonce: r`**14. a)** Montrer que, pour tout $k \in \mathbb{N}$ et tout $x \geqslant 0$, $F_k(x) \leqslant \dfrac{x^k}{k!}$.

**14. b)** En déduire que, pour tout $x \geqslant 0$, $N_x$ est presque sûrement fini et admet une espérance, notée $m(x)$, et que

$$m(x) = \sum_{k=0}^{+\infty} F_k(x) \leqslant e^x.$$

On prolonge $m$ par $m(x) = 0$ pour $x < 0$.

**15. a)** Montrer que $F_k$ est continue sur $[0 ; +\infty[$ pour tout $k \in \mathbb{N}$, puis que $m$ est continue sur $[0 ; +\infty[$.

**15. b)** Montrer que, pour tout $x \geqslant 0$,

$$m(x) = 1 + \int_{x-1}^{x} m(t)\,dt. \qquad (E)$$

**16. a)** Retrouver, à partir de $(E)$, que $m(x) = e^x$ pour tout $x \in [0 ; 1]$.

**16. b)** Montrer que $m$ est de classe $\mathcal{C}^1$ sur $[1 ; +\infty[$ et que, pour tout $x \geqslant 1$ (il s'agit de la dérivée à droite pour $x = 1$),

$$m'(x) = m(x) - m(x - 1). \qquad (E')$$

La fonction $m$ est-elle dérivable en $1$ ?

**17.** Résoudre l'équation $(E')$ sur $[1 ; 2]$ et montrer que, pour tout $x \in [1 ; 2]$, $m(x) = e^x - (x - 1)e^{x-1}$. Combien de nombres faut-il en moyenne pour dépasser $2$ ?

**18. a)** Montrer par récurrence sur $p \in \mathbb{N}$ que, pour tout $x \in [p ; p + 1]$,

$$m(x) = \sum_{j=0}^{p} (-1)^j\,\frac{(x - j)^j}{j!}\,e^{x - j},$$

le terme d'indice $j = 0$ étant égal à $e^x$.

**18. b)** Exprimer $m(3)$ et $m(4)$ à l'aide de $e$. On donne les valeurs approchées

$$\begin{gathered} m(1) \approx 2{,}718\,28, \quad m(2) \approx 4{,}670\,77, \\[1mm] m(3) \approx 6{,}666\,57, \quad m(4) \approx 8{,}666\,60. \end{gathered}$$

Quelle conjecture peut-on faire sur $m(x) - 2x$ ?`,
        corrige: r`**14. a)** Par récurrence sur $k$. Pour $k = 0$, $F_0(x) = 1 = \frac{x^0}{0!}$. Supposons l'inégalité vraie au rang $k$ et soit $x \geqslant 0$. La fonction $F_k$ est positive, et nulle sur $]-\infty ; 0[$, donc

$$\begin{aligned} F_{k+1}(x) &= \int_{x-1}^{x} F_k(t)\,dt \leqslant \int_0^x F_k(t)\,dt \\ &\leqslant \int_0^x \frac{t^k}{k!}\,dt = \frac{x^{k+1}}{(k+1)!}. \end{aligned}$$

La première inégalité est une égalité si $x \leqslant 1$ ; si $x > 1$, on agrandit l'intervalle d'intégration d'une fonction positive.

**14. b)** D'après 9, $\mathbb{P}(N_x = +\infty) \leqslant \mathbb{P}(N_x > k) = F_k(x) \leqslant \frac{x^k}{k!}$ pour tout $k$, et ce majorant tend vers $0$. Donc $N_x$ est presque sûrement fini. La série $\sum \mathbb{P}(N_x > k) = \sum F_k(x)$ converge par comparaison avec $\sum \frac{x^k}{k!}$. D'après 5. b), $N_x$ admet une espérance, égale à $\sum_{k=0}^{+\infty} F_k(x)$, et $m(x) \leqslant \sum_{k=0}^{+\infty} \frac{x^k}{k!} = e^x$.

**15. a)** $F_0$ est constante sur $[0 ; +\infty[$, donc continue. Soit $k \geqslant 1$. La fonction $F_{k-1}$ est continue par morceaux (elle est en escalier si $k = 1$, continue sur $[0 ; +\infty[$ et nulle avant $0$ sinon, par récurrence) et à valeurs dans $[0 ; 1]$. Pour tous $x, y \in \mathbb{R}$, la relation de Chasles donne

$$\begin{aligned} &|F_k(x) - F_k(y)| \\ &\quad = \left|\int_y^x F_{k-1}(t)\,dt - \int_{y-1}^{x-1} F_{k-1}(t)\,dt\right| \\ &\quad \leqslant 2|x - y|. \end{aligned}$$

Donc $F_k$ est lipschitzienne, et continue sur $\mathbb{R}$.

Soit $A > 0$. Pour $x \in [0 ; A]$, $0 \leqslant F_k(x) \leqslant \frac{A^k}{k!}$, terme général d'une série convergente : la série de fonctions $\sum F_k$ converge normalement sur $[0 ; A]$. Sa somme $m$ est continue sur $[0 ; A]$, pour tout $A > 0$, donc sur $[0 ; +\infty[$.

**15. b)** Soit $x \geqslant 0$. En isolant le terme $F_0(x) = 1$ et en utilisant 10. a) :

$$\begin{aligned} m(x) &= 1 + \sum_{k=0}^{+\infty} F_{k+1}(x) \\ &= 1 + \sum_{k=0}^{+\infty} \int_{x-1}^{x} F_k(t)\,dt. \end{aligned}$$

La série $\sum F_k$ converge normalement sur $[0 ; x]$ d'après a) (avec $A = x$, le cas $x = 0$ étant immédiat), et tous ses termes sont nuls sur $]-\infty ; 0[$ : elle converge normalement sur le segment $[x - 1 ; x]$, vers la fonction $m$ prolongée, qui est continue par morceaux. On peut intégrer terme à terme sur ce segment, d'où $(E)$.

**16. a)** Soit $x \in [0 ; 1]$. Comme $x - 1 \leqslant 0$ et $m = 0$ sur $]-\infty ; 0[$, $(E)$ s'écrit $m(x) = 1 + \int_0^x m(t)\,dt$. La fonction $m$ est continue sur $[0 ; 1]$, donc le membre de droite est de classe $\mathcal{C}^1$, et $m' = m$ sur $[0 ; 1]$. Avec $m(0) = 1$, on obtient $m(x) = e^x$.

**16. b)** La fonction $m$ est continue sur $[0 ; +\infty[$. La question 7, avec $a = 1$ et $g = m$, montre que $x \mapsto \int_{x-1}^{x} m(t)\,dt$ est de classe $\mathcal{C}^1$ sur $[1 ; +\infty[$, de dérivée $m(x) - m(x - 1)$. D'après $(E)$, il en est de même de $m$.

En $1$, la dérivée à gauche vaut $e^1 = e$ d'après a), et la dérivée à droite vaut $m(1) - m(0) = e - 1$. Elles sont différentes : $m$ n'est pas dérivable en $1$.

**17.** Pour $x \in [1 ; 2]$, $x - 1 \in [0 ; 1]$ et $(E')$ s'écrit $m'(x) - m(x) = -e^{x-1}$. On multiplie par $e^{-x}$ : la dérivée de $x \mapsto m(x)e^{-x}$ sur $[1 ; 2]$ est la constante $-e^{-1}$. Donc

$$\begin{aligned} m(x)e^{-x} &= m(1)e^{-1} - (x - 1)e^{-1} \\ &= 1 - (x - 1)e^{-1}, \end{aligned}$$

car $m(1) = e$. D'où $m(x) = e^x - (x - 1)e^{x - 1}$.

Pour dépasser $2$, il faut en moyenne $m(2) = e^2 - e \approx 4{,}67$ nombres.

**18. a)** Pour $j \geqslant 1$, posons $a_j(x) = (-1)^j\,\frac{(x - j)^j}{j!}\,e^{x - j}$, et $a_0(x) = e^x$. Notons $A_p = a_0 + \cdots + a_p$. Il s'agit de montrer que $m = A_p$ sur $[p ; p + 1]$. Pour $p = 0$, c'est 16. a).

*Calcul préalable.* On a $a_0' = a_0$. Pour $j \geqslant 1$, en dérivant un produit :

$$\begin{aligned} a_j'(x) &= (-1)^j\,\frac{(x - j)^{j-1}}{(j-1)!}\,e^{x - j} + a_j(x) \\ &= -a_{j-1}(x - 1) + a_j(x), \end{aligned}$$

car $a_{j-1}(x - 1) = (-1)^{j-1}\,\frac{(x - 1 - (j - 1))^{j-1}}{(j-1)!}\,e^{x - 1 - (j - 1)}$. En sommant, pour $p \geqslant 1$ : $A_p'(x) = A_p(x) - A_{p-1}(x - 1)$.

*Hérédité.* Soit $p \geqslant 1$ ; supposons $m = A_{p-1}$ sur $[p - 1 ; p]$. Sur $[p ; p + 1]$, $x - 1 \in [p - 1 ; p]$, donc $m(x - 1) = A_{p-1}(x - 1)$. Les fonctions $m$ et $A_p$ sont ainsi, sur $[p ; p + 1]$, deux solutions de la **même** équation linéaire du premier ordre

$$y'(x) = y(x) - A_{p-1}(x - 1).$$

Elles prennent la même valeur en $p$ : comme $a_p(p) = 0$, $A_p(p) = A_{p-1}(p) = m(p)$. Par unicité de la solution du problème de Cauchy, $m = A_p$ sur $[p ; p + 1]$.

**18. b)** Avec $p = 2$, puis $p = 3$ :

$$\begin{aligned} m(3) &= e^3 - 2e^2 + \frac{e}{2}, \\ m(4) &= e^4 - 3e^3 + \frac{2^2}{2}e^2 - \frac{1}{6}e \\ &= e^4 - 3e^3 + 2e^2 - \frac{e}{6}. \end{aligned}$$

*(Avec $p = 3$, la formule appliquée en $x = 3$ donne le même résultat, puisque $a_3(3) = 0$.)*

Les valeurs de $m(x) - 2x$ sont environ $0{,}718$, $0{,}670\,8$, $0{,}666\,57$ et $0{,}666\,60$. On conjecture que $m(x) - 2x$ tend vers $\frac{2}{3}$, et même très vite.`,
        bareme: [
          'Question 14 : 0,5 point',
          'Question 15 : 1 point (0,5 pour a ; 0,5 pour b)',
          'Question 16 : 0,5 point',
          'Question 17 : 0,5 point',
          'Question 18 : 1 point (a : 0,5 ; b : 0,5)'
        ],
        conseils: r`**Ce que le jury valorise.** Une convergence **normale sur tout segment**, avec sa majoration écrite, puis les deux théorèmes qu'elle autorise : continuité de la somme, intégration terme à terme. Le raccord en $p$ à la question 18. a), sans lequel l'unicité ne s'applique pas.

**Erreurs fréquentes.** Annoncer une convergence normale sur $[0 ; +\infty[$, qui est fausse : $F_k(x)$ tend vers $1$ quand $x$ tend vers $+\infty$. Écrire que $m$ est de classe $\mathcal{C}^1$ sur $[0 ; +\infty[$ : le calcul en $1$ montre le contraire. Oublier que $m$ n'est pas continue en $0$ une fois prolongée par $0$.`
      },
      {
        titre: 'Partie III : pourquoi 2/3 ?', points: 4, duree: '1 h 15', chapitres: ['agreg-11', 'agreg-12', 'agreg-10', 'agreg-20'],
        enonce: r`On pose $g(x) = m(x) - 2x$ pour $x \geqslant 0$ : c'est une fonction continue sur $[0 ; +\infty[$.

**19.** Montrer que, pour tout $x \geqslant 1$, $g(x) = \displaystyle\int_{x-1}^{x} g(t)\,dt$. Interpréter cette égalité.

**20.** Pour $x \geqslant 1$, on pose $J(x) = \displaystyle\int_{x-1}^{x} (t - x + 1)\,g(t)\,dt$. Montrer que $J$ est constante sur $[1 ; +\infty[$ et que cette constante vaut $\frac{1}{3}$.

On pose désormais $h(x) = g(x) - \dfrac{2}{3} = m(x) - 2x - \dfrac{2}{3}$, pour $x \geqslant 0$.

**21. a)** Montrer que, pour tout $x \geqslant 1$,

$$\begin{gathered} h(x) = \int_{x-1}^{x} h(t)\,dt, \\[1mm] \int_{x-1}^{x} (t - x + 1)\,h(t)\,dt = 0. \end{gathered}$$

**21. b)** En déduire que, pour tout $x \geqslant 1$, $h(x) = \displaystyle\int_{x-1}^{x} (x - t)\,h(t)\,dt$, puis que

$$|h(x)| \leqslant \frac{1}{2}\,\max_{[x-1 ; x]} |h|.$$

**22.** Pour $k \in \mathbb{N}^*$, on note $H_k = \displaystyle\max_{[k-1 ; k]} |h|$.

**22. a)** Montrer que $H_{k+1} \leqslant \frac{1}{2}H_k$ pour tout $k \geqslant 1$. *On pourra commencer par montrer que $H_{k+1} \leqslant H_k$.*

**22. b)** On donne $0{,}69 < \ln 2 < 0{,}70$ et $2{,}71 < e < 2{,}72$. Étudier $h$ sur $[0 ; 1]$ et montrer que $H_1 = \frac{1}{3}$.

**22. c)** Conclure que, pour tout $x \geqslant 0$, en notant $\lfloor x \rfloor$ la partie entière de $x$,

$$\left|m(x) - 2x - \frac{2}{3}\right| \leqslant \frac{1}{3 \times 2^{\lfloor x \rfloor}}.$$

**23.** *(Un meilleur taux.)* Soit $\lambda \geqslant 1$. Montrer que $h(x) = \displaystyle\int_{x-1}^{x} \left(1 - \lambda(t - x + 1)\right)h(t)\,dt$ pour tout $x \geqslant 1$. Calculer $\displaystyle\int_0^1 |1 - \lambda s|\,ds$, choisir $\lambda$ au mieux et en déduire que $H_{k+1} \leqslant (\sqrt{2} - 1)H_k$ pour tout $k \geqslant 1$.

**24.** *(De combien dépasse-t-on ?)* Soit $x \geqslant 0$. On note $R_x = S_{N_x} - x$ le dépassement : c'est une variable aléatoire à valeurs dans $[0 ; 1]$ (presque sûrement), et on admet que $R_x$ et les variables introduites ci-dessous ont une espérance, qui est linéaire et croissante.

**24. a)** Soit $k \geqslant 1$. Montrer que $\mathbb{E}\left(U_k\,\mathbf{1}_{\{N_x \geqslant k\}}\right) = \frac{1}{2}\,\mathbb{P}(N_x \geqslant k)$.

**24. b)** Pour $K \geqslant 1$, on pose $N_x \wedge K = \min(N_x, K)$. Exprimer $\mathbb{E}(S_{N_x \wedge K})$ à l'aide des $F_k(x)$. En déduire, en faisant tendre $K$ vers $+\infty$, que $\mathbb{E}(S_{N_x}) = \frac{1}{2}m(x)$.

**24. c)** Déterminer la limite de $\mathbb{E}(R_x)$ quand $x$ tend vers $+\infty$, puis commenter : on aurait pu s'attendre à $\frac{1}{4}$, la moitié de la longueur moyenne d'un pas.`,
        corrige: r`**19.** Soit $x \geqslant 1$. L'intervalle $[x - 1 ; x]$ est inclus dans $[0 ; +\infty[$, et $\int_{x-1}^{x} 2t\,dt = x^2 - (x - 1)^2 = 2x - 1$. D'après $(E)$,

$$\begin{aligned} \int_{x-1}^{x} g(t)\,dt &= \left(m(x) - 1\right) - (2x - 1) \\ &= m(x) - 2x = g(x). \end{aligned}$$

*Interprétation :* la valeur de $g$ en $x$ est sa valeur moyenne sur l'intervalle de longueur $1$ qui précède.

**20.** La fonction $g$ est continue sur $[0 ; +\infty[$. D'après la question 7 (avec $a = 1$), $J$ est de classe $\mathcal{C}^1$ sur $[1 ; +\infty[$ et $J'(x) = g(x) - \int_{x-1}^{x} g(t)\,dt = 0$ d'après 19. Donc $J$ est constante sur l'intervalle $[1 ; +\infty[$.

On calcule $J(1)$ : sur $[0 ; 1]$, $g(t) = e^t - 2t$. En intégrant par parties les fonctions de classe $\mathcal{C}^1$ $t \mapsto t$ et $t \mapsto e^t$, $\int_0^1 t\,e^t\,dt = \left[t\,e^t\right]_0^1 - \int_0^1 e^t\,dt = e - (e - 1) = 1$. Donc

$$J(1) = \int_0^1 t\,e^t\,dt - 2\int_0^1 t^2\,dt = 1 - \frac{2}{3} = \frac{1}{3}.$$

**21. a)** Soit $x \geqslant 1$. L'intervalle $[x - 1 ; x]$ est de longueur $1$, donc

$$\begin{aligned} \int_{x-1}^{x} h(t)\,dt &= \int_{x-1}^{x} g(t)\,dt - \frac{2}{3} \\ &= g(x) - \frac{2}{3} = h(x). \end{aligned}$$

D'autre part, avec $s = t - x + 1$, $\int_{x-1}^{x} (t - x + 1)\,dt = \int_0^1 s\,ds = \frac{1}{2}$, donc

$$\begin{aligned} \int_{x-1}^{x} (t - x + 1)\,h(t)\,dt &= J(x) - \frac{2}{3} \times \frac{1}{2} \\ &= \frac{1}{3} - \frac{1}{3} = 0. \end{aligned}$$

*(C'est ce qui explique le nombre $\frac{2}{3}$ : c'est la seule constante qu'on puisse retrancher à $g$ pour annuler cette seconde intégrale.)*

**21. b)** On soustrait la seconde égalité de la première. Comme $1 - (t - x + 1) = x - t$,

$$h(x) = \int_{x-1}^{x} (x - t)\,h(t)\,dt.$$

Sur $[x - 1 ; x]$, $x - t \geqslant 0$. La fonction $|h|$, continue sur ce segment, y atteint son maximum, noté $\mu$. Donc $|h(x)| \leqslant \mu\int_{x-1}^{x} (x - t)\,dt = \frac{\mu}{2}$.

**22. a)** Soit $k \geqslant 1$. La fonction continue $|h|$ atteint son maximum sur le segment $[k ; k + 1]$ en un point $x$ : $H_{k+1} = |h(x)|$. Comme $x \geqslant 1$ et $[x - 1 ; x] \subset [k - 1 ; k + 1]$, la question 21. b) donne

$$H_{k+1} \leqslant \frac{1}{2}\max(H_k, H_{k+1}).$$

Si on avait $H_{k+1} > H_k$, le maximum serait $H_{k+1}$ et on aurait $H_{k+1} \leqslant \frac{1}{2}H_{k+1}$, donc $H_{k+1} \leqslant 0$ et $H_k < 0$ : c'est absurde. Donc $H_{k+1} \leqslant H_k$, le maximum vaut $H_k$, et $H_{k+1} \leqslant \frac{1}{2}H_k$.

**22. b)** Sur $[0 ; 1]$, $h(x) = e^x - 2x - \frac{2}{3}$ et $h'(x) = e^x - 2$. Donc $h$ décroît sur $[0 ; \ln 2]$, puis croît sur $[\ln 2 ; 1]$. Ses valeurs remarquables sont

$$h(0) = \frac{1}{3}, \quad h(\ln 2) = \frac{4}{3} - 2\ln 2, \quad h(1) = e - \frac{8}{3}.$$

D'après les données, $h(\ln 2) > \frac{4}{3} - 1{,}4 = -\frac{1}{15}$ et $0 < h(1) < 2{,}72 - \frac{8}{3} < 0{,}06$. Sur $[0 ; 1]$, $h$ est donc comprise entre $-\frac{1}{15}$ et $\frac{1}{3}$, et la valeur $\frac{1}{3}$ est atteinte en $0$ : $H_1 = \frac{1}{3}$.

**22. c)** Par récurrence, $H_k \leqslant \frac{1}{2^{k-1}}H_1 = \frac{1}{3 \times 2^{k-1}}$ pour tout $k \geqslant 1$. Soit $x \geqslant 0$ et $k = \lfloor x \rfloor + 1$. Alors $x \in [k - 1 ; k]$, donc $|h(x)| \leqslant H_k \leqslant \frac{1}{3 \times 2^{\lfloor x \rfloor}}$. En particulier $m(x) - 2x$ tend vers $\frac{2}{3}$ quand $x$ tend vers $+\infty$.

<svg class="geo-svg-figure" viewBox="0 0 385 212" width="385" height="212" style="width:100%; max-width:385px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction h sur l’intervalle de 0 à 5. Elle part de 1/3, passe sous zéro vers 0,5, remonte, puis se confond avec l’axe après 2. Deux lignes en escalier, de hauteur divisée par deux à chaque entier, l’encadrent." xmlns="http://www.w3.org/2000/svg"><line x1="48" y1="18" x2="48" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><line x1="48" y1="110" x2="365" y2="110" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><line x1="110" y1="107" x2="110" y2="113" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><text x="110" y="204" fill="var(--text-muted, #64748b)" font-size="13" text-anchor="middle">1</text><line x1="172" y1="107" x2="172" y2="113" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><text x="172" y="204" fill="var(--text-muted, #64748b)" font-size="13" text-anchor="middle">2</text><line x1="234" y1="107" x2="234" y2="113" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><text x="234" y="204" fill="var(--text-muted, #64748b)" font-size="13" text-anchor="middle">3</text><line x1="296" y1="107" x2="296" y2="113" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><text x="296" y="204" fill="var(--text-muted, #64748b)" font-size="13" text-anchor="middle">4</text><line x1="358" y1="107" x2="358" y2="113" stroke="var(--text-muted, #64748b)" stroke-width="1.2" /><text x="358" y="204" fill="var(--text-muted, #64748b)" font-size="13" text-anchor="middle">5</text><path d="M 48 30 L 110 30 L 110 70 L 172 70 L 172 90 L 234 90 L 234 100 L 296 100 L 296 105 L 358 105 " fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M 48 190 L 110 190 L 110 150 L 172 150 L 172 130 L 234 130 L 234 120 L 296 120 L 296 115 L 358 115 " fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M 48 30 L 49.6 35.92 L 51.1 41.69 L 52.7 47.31 L 54.2 52.76 L 55.8 58.04 L 57.3 63.16 L 58.9 68.1 L 60.4 72.86 L 62 77.44 L 63.5 81.83 L 65.1 86.03 L 66.6 90.03 L 68.2 93.83 L 69.7 97.42 L 71.3 100.8 L 72.8 103.96 L 74.4 106.9 L 75.9 109.61 L 77.5 112.08 L 79 114.31 L 80.6 116.29 L 82.1 118.02 L 83.7 119.49 L 85.2 120.69 L 86.8 121.62 L 88.3 122.27 L 89.9 122.63 L 91.4 122.7 L 92.9 122.46 L 94.5 121.92 L 96.1 121.06 L 97.6 119.87 L 99.2 118.35 L 100.7 116.48 L 102.3 114.27 L 103.8 111.7 L 105.4 108.75 L 106.9 105.43 L 108.5 101.72 L 110 97.61 L 111.6 99.25 L 113.1 100.78 L 114.7 102.2 L 116.2 103.52 L 117.8 104.74 L 119.3 105.86 L 120.9 106.88 L 122.4 107.8 L 124 108.63 L 125.5 109.36 L 127.1 110 L 128.6 110.56 L 130.1 111.03 L 131.7 111.42 L 133.3 111.73 L 134.8 111.97 L 136.4 112.13 L 137.9 112.23 L 139.5 112.27 L 141 112.24 L 142.6 112.16 L 144.1 112.04 L 145.6 111.87 L 147.2 111.66 L 148.8 111.42 L 150.3 111.15 L 151.9 110.86 L 153.4 110.56 L 155 110.26 L 156.5 109.96 L 158.1 109.66 L 159.6 109.39 L 161.1 109.14 L 162.7 108.93 L 164.3 108.77 L 165.8 108.66 L 167.4 108.62 L 168.9 108.66 L 170.5 108.78 L 172 109.01 L 173.6 109.28 L 175.1 109.52 L 176.7 109.72 L 178.2 109.89 L 179.8 110.04 L 181.3 110.16 L 182.9 110.25 L 184.4 110.33 L 186 110.38 L 187.5 110.42 L 189 110.43 L 190.6 110.44 L 192.2 110.43 L 193.7 110.41 L 195.3 110.38 L 196.8 110.34 L 198.4 110.3 L 199.9 110.25 L 201.5 110.2 L 203 110.15 L 204.5 110.1 L 206.1 110.04 L 207.7 110 L 209.2 109.95 L 210.8 109.91 L 212.3 109.88 L 213.9 109.85 L 215.4 109.83 L 217 109.81 L 218.5 109.8 L 220.1 109.8 L 221.6 109.81 L 223.2 109.82 L 224.7 109.84 L 226.3 109.87 L 227.8 109.9 L 229.4 109.93 L 230.9 109.96 L 232.5 110 L 234 110.02 L 235.6 110.05 L 237.1 110.06 L 238.7 110.07 L 240.2 110.08 L 241.8 110.08 L 243.3 110.08 L 244.9 110.08 L 246.4 110.07 L 248 110.07 L 249.5 110.06 L 251.1 110.05 L 252.6 110.04 L 254.2 110.03 L 255.7 110.02 L 257.3 110.01 L 258.8 110 L 260.4 109.99 L 261.9 109.99 L 263.5 109.98 L 265 109.98 L 266.5 109.97 L 268.1 109.97 L 269.7 109.97 L 271.2 109.97 L 272.8 109.97 L 274.3 109.97 L 275.9 109.97 L 277.4 109.98 L 279 109.98 L 280.5 109.99 L 282 109.99 L 283.6 109.99 L 285.2 110 L 286.7 110 L 288.3 110.01 L 289.8 110.01 L 291.4 110.01 L 292.9 110.01 L 294.5 110.01 L 296 110.01 L 297.6 110.01 L 299.1 110.01 L 300.7 110.01 L 302.2 110.01 L 303.8 110.01 L 305.3 110.01 L 306.8 110 L 308.4 110 L 310 110 L 311.5 110 L 313.1 110 L 314.6 110 L 316.2 110 L 317.7 110 L 319.3 109.99 L 320.8 109.99 L 322.3 109.99 L 323.9 109.99 L 325.5 109.99 L 327 110 L 328.6 110 L 330.1 110 L 331.7 110 L 333.2 110 L 334.8 110 L 336.3 110 L 337.8 110 L 339.4 110 L 341 110 L 342.5 110 L 344.1 110 L 345.6 110 L 347.2 110 L 348.7 110 L 350.3 110 L 351.8 110 L 353.3 110 L 354.9 110 L 356.5 110 L 358 110 " fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><text x="42" y="35" fill="var(--text-main, #0f172a)" font-size="13" text-anchor="end">1/3</text><text x="42" y="115" fill="var(--text-main, #0f172a)" font-size="13" text-anchor="end">0</text><text x="130" y="95" fill="var(--fig-bleu, #2563eb)" font-size="15" text-anchor="middle">h</text><text x="215" y="48" fill="var(--fig-rouge, #dc2626)" font-size="13" text-anchor="start">majoration de 22. c)</text><text x="372" y="114" fill="var(--text-muted, #64748b)" font-size="13" text-anchor="start">x</text></svg>

**23.** Soit $x \geqslant 1$. On retranche à la première égalité de 21. a) la seconde multipliée par $\lambda$ : c'est l'égalité demandée. En posant $s = t - x + 1$, on obtient

$$\begin{gathered} |h(x)| \leqslant I(\lambda)\max_{[x-1 ; x]} |h|, \\[1mm] \text{avec } I(\lambda) = \int_0^1 |1 - \lambda s|\,ds. \end{gathered}$$

Pour $\lambda \geqslant 1$, $\frac{1}{\lambda} \in \,]0 ; 1]$ et $1 - \lambda s$ change de signe en $\frac{1}{\lambda}$. L'aire cherchée est celle de deux triangles rectangles, de bases $\frac{1}{\lambda}$ et $1 - \frac{1}{\lambda}$, de hauteurs $1$ et $\lambda - 1$ :

$$I(\lambda) = \frac{1}{2\lambda} + \frac{(\lambda - 1)^2}{2\lambda} = \frac{\lambda}{2} + \frac{1}{\lambda} - 1.$$

D'après l'inégalité arithmético-géométrique, $\frac{\lambda}{2} + \frac{1}{\lambda} \geqslant 2\sqrt{\frac{1}{2}} = \sqrt{2}$, avec égalité pour $\lambda = \sqrt{2}$, qui est bien supérieur à $1$. Le meilleur choix donne $I(\sqrt{2}) = \sqrt{2} - 1$.

Posons $\theta = \sqrt{2} - 1 < 1$. Le raisonnement de 22. a) s'applique mot pour mot avec $\theta$ à la place de $\frac{1}{2}$ : $H_{k+1} \leqslant \theta\max(H_k, H_{k+1})$, donc $H_{k+1} \leqslant H_k$ puis $H_{k+1} \leqslant \theta H_k$.

**24. a)** L'événement $\{N_x \geqslant k\} = \{N_x > k - 1\}$ coïncide, à un événement de probabilité nulle près, avec $\{S_{k-1} \leqslant x\}$ (question 9). Il ne dépend que de $U_1, \ldots, U_{k-1}$, donc il est indépendant de $U_k$ (pour $k = 1$, il est certain). L'espérance du produit est ainsi le produit des espérances : $\mathbb{E}(U_k)\,\mathbb{P}(N_x \geqslant k) = \frac{1}{2}\,\mathbb{P}(N_x \geqslant k)$. *(On peut aussi le calculer, pour $k \geqslant 2$, avec la densité de $(U_1, \ldots, U_k)$ : l'intégrale de $u_k\,\mathbf{1}_{\{u_1 + \cdots + u_{k-1} \leqslant x\}}$ sur le cube $[0 ; 1]^k$ vaut $\frac{1}{2}F_{k-1}(x)$, d'après le théorème de Fubini-Tonelli.)*

**24. b)** La variable $U_k$ figure dans la somme $S_{N_x \wedge K}$ si et seulement si $k \leqslant K$ et $k \leqslant N_x$. Donc $S_{N_x \wedge K} = \sum_{k=1}^{K} U_k\,\mathbf{1}_{\{N_x \geqslant k\}}$, et par linéarité

$$\begin{aligned} \mathbb{E}(S_{N_x \wedge K}) &= \frac{1}{2}\sum_{k=1}^{K} \mathbb{P}(N_x > k - 1) \\ &= \frac{1}{2}\sum_{k=0}^{K-1} F_k(x), \end{aligned}$$

qui tend vers $\frac{1}{2}m(x)$ quand $K$ tend vers $+\infty$ (question 14. b).

Comparons avec $S_{N_x}$. Si $N_x \leqslant K$, les deux sommes sont égales. Sinon, $0 \leqslant S_{N_x} - S_K \leqslant S_{N_x} \leqslant x + 1$, car $S_{N_x - 1} \leqslant x$ et $U_{N_x} \leqslant 1$. Donc, presque sûrement,

$$0 \leqslant S_{N_x} - S_{N_x \wedge K} \leqslant (x + 1)\,\mathbf{1}_{\{N_x > K\}}.$$

En prenant les espérances, $0 \leqslant \mathbb{E}(S_{N_x}) - \mathbb{E}(S_{N_x \wedge K}) \leqslant (x + 1)F_K(x)$, qui tend vers $0$. À la limite, $\mathbb{E}(S_{N_x}) = \frac{1}{2}m(x)$.

**24. c)** On a $\mathbb{E}(R_x) = \frac{1}{2}m(x) - x = \frac{1}{2}\left(m(x) - 2x\right)$, qui tend vers $\frac{1}{2} \times \frac{2}{3} = \frac{1}{3}$ d'après 22. c).

*Commentaire.* Le pas qui franchit $x$ n'est pas un pas ordinaire : un grand pas a plus de chances qu'un petit de passer par-dessus un point donné. Ce pas est donc en moyenne plus long que $\frac{1}{2}$, et le dépassement moyen est plus grand que $\frac{1}{4}$.`,
        bareme: [
          'Question 19 : 0,5 point',
          'Question 20 : 0,5 point',
          'Question 21 : 0,5 point',
          'Question 22 : 1 point (0,5 pour a ; 0,5 pour b et c)',
          'Question 23 : 0,5 point',
          'Question 24 : 1 point (a et b : 0,5 ; c : 0,5)'
        ],
        conseils: r`**Ce que le jury valorise.** Voir l'enchaînement : une moyenne glissante (19), une quantité conservée (20), une contraction (21), une conclusion quantifiée (22). La question 22. a) demande un vrai raisonnement, car le majorant de 21. b) fait intervenir $h(x)$ elle-même.

**Erreurs fréquentes.** Déduire directement $H_{k+1} \leqslant \frac{1}{2}H_k$ de 21. b) sans remarquer que $[x - 1 ; x]$ déborde sur $[k ; k + 1]$. Parler de maximum sans rappeler la continuité sur un segment. À la question 24, écrire $\mathbb{E}(S_{N_x}) = \mathbb{E}(N_x) \times \frac{1}{2}$ « par linéarité » : le nombre de termes est aléatoire et dépend des $U_k$, d'où la démonstration demandée.`
      },
      {
        titre: 'Partie IV : la loi du nombre de tirages', points: 2, duree: '45 min', chapitres: ['agreg-21', 'agreg-20'],
        enonce: r`Cette partie n'utilise que les questions 6, 8 et 9. On note $\Phi$ la fonction de répartition de la loi normale centrée réduite.

**25.** Soit $\varepsilon > 0$.

**25. a)** Donner l'espérance et la variance de $S_k$, pour $k \geqslant 1$.

**25. b)** Pour $x \geqslant \frac{2}{\varepsilon}$, on pose $k = \lfloor (2 + \varepsilon)x \rfloor$. Montrer que $\frac{k}{2} - x \geqslant \frac{\varepsilon x}{4}$, puis que $\mathbb{P}\left(N_x > (2 + \varepsilon)x\right)$ tend vers $0$ quand $x$ tend vers $+\infty$.

**25. c)** Montrer de même que, si $\varepsilon < 2$, $\mathbb{P}\left(N_x < (2 - \varepsilon)x\right)$ tend vers $0$, et énoncer le résultat obtenu sur $\dfrac{N_x}{x}$.

**26.** Soit $t \in \mathbb{R}$. Pour $x$ assez grand, on pose $k_x = \left\lfloor 2x + t\sqrt{\frac{2x}{3}} \right\rfloor$ et

$$y_x = \frac{x - k_x/2}{\sqrt{k_x/12}}.$$

**26. a)** Montrer que $y_x$ tend vers $-t$ quand $x$ tend vers $+\infty$.

**26. b)** À l'aide du théorème central limite, en déduire que

$$\mathbb{P}\left(\frac{N_x - 2x}{\sqrt{2x/3}} \leqslant t\right) \xrightarrow[x \to +\infty]{} \Phi(t).$$

**27.** Un atelier met bout à bout des chutes de bois dont les longueurs, en mètres, sont modélisées par des variables indépendantes de loi uniforme sur $[0 ; 1]$. Il faut dépasser une longueur totale de $600$ mètres. À l'aide de la question 26, et de $\Phi(1{,}96) \approx 0{,}975$, estimer combien de chutes il faut prévoir pour que le risque d'en manquer soit d'environ $2{,}5\,\%$.`,
        corrige: r`**25. a)** Pour $U$ de loi uniforme sur $[0 ; 1]$, $\mathbb{E}(U) = \frac{1}{2}$ et $\mathbb{V}(U) = \int_0^1 u^2\,du - \frac{1}{4} = \frac{1}{3} - \frac{1}{4} = \frac{1}{12}$. Par linéarité, et par indépendance pour la variance, $\mathbb{E}(S_k) = \frac{k}{2}$ et $\mathbb{V}(S_k) = \frac{k}{12}$.

**25. b)** Comme $k > (2 + \varepsilon)x - 1$, on a $\frac{k}{2} - x > \frac{\varepsilon x - 1}{2}$. Or $x \geqslant \frac{2}{\varepsilon}$ donne $1 \leqslant \frac{\varepsilon x}{2}$, donc $\frac{k}{2} - x \geqslant \frac{\varepsilon x}{4} > 0$.

Si $N_x > (2 + \varepsilon)x$, alors $N_x > k$. D'après 9, puis l'inégalité de Bienaymé-Tchebychev,

$$\begin{aligned} \mathbb{P}\left(N_x > (2 + \varepsilon)x\right) &\leqslant \mathbb{P}(S_k \leqslant x) \\ &\leqslant \mathbb{P}\left(\left|S_k - \frac{k}{2}\right| \geqslant \frac{\varepsilon x}{4}\right) \\ &\leqslant \frac{k}{12} \times \frac{16}{\varepsilon^2 x^2} \leqslant \frac{4(2 + \varepsilon)}{3\varepsilon^2 x}, \end{aligned}$$

car $k \leqslant (2 + \varepsilon)x$. Ce majorant tend vers $0$ quand $x$ tend vers $+\infty$.

**25. c)** Soit $x \geqslant \frac{2}{\varepsilon}$ et $k = \lceil (2 - \varepsilon)x \rceil$, le plus petit entier supérieur ou égal à $(2 - \varepsilon)x$ ; $k \geqslant 1$. Alors $k < (2 - \varepsilon)x + 1$, donc $x - \frac{k}{2} > \frac{\varepsilon x - 1}{2} \geqslant \frac{\varepsilon x}{4}$. Si $N_x < (2 - \varepsilon)x$, alors $N_x \leqslant k$. D'après 9,

$$\begin{aligned} \mathbb{P}(N_x \leqslant k) &= \mathbb{P}(S_k > x) \\ &\leqslant \mathbb{P}\left(\left|S_k - \frac{k}{2}\right| \geqslant \frac{\varepsilon x}{4}\right) \\ &\leqslant \frac{k}{12} \times \frac{16}{\varepsilon^2 x^2}, \end{aligned}$$

et $k \leqslant 2x + 1$ : ce majorant tend vers $0$.

On a donc, pour tout $\varepsilon \in \,]0 ; 2[$, $\mathbb{P}\left(\left|\frac{N_x}{x} - 2\right| > \varepsilon\right) \to 0$ ; pour $\varepsilon \geqslant 2$, cette probabilité est inférieure à celle obtenue avec $\varepsilon = 1$ et tend aussi vers $0$. Ainsi $\frac{N_x}{x}$ converge en probabilité vers $2$ quand $x$ tend vers $+\infty$.

**26. a)** Par définition de la partie entière, $k_x = 2x + t\sqrt{\frac{2x}{3}} + O(1)$. Donc

$$x - \frac{k_x}{2} = -\frac{t}{2}\sqrt{\frac{2x}{3}} + O(1).$$

De plus $k_x \sim 2x$, donc $\sqrt{\frac{k_x}{12}} \sim \sqrt{\frac{x}{6}}$. Comme $\sqrt{\frac{2x}{3}} = 2\sqrt{\frac{x}{6}}$, on obtient

$$y_x = \frac{-t\sqrt{x/6} + O(1)}{\sqrt{x/6}\,(1 + o(1))} \xrightarrow[x \to +\infty]{} -t.$$

**26. b)** $N_x$ est à valeurs entières, donc $N_x \leqslant 2x + t\sqrt{\frac{2x}{3}}$ équivaut à $N_x \leqslant k_x$. D'après 9, pour $x$ assez grand pour que $k_x \geqslant 1$,

$$\begin{aligned} \mathbb{P}(N_x \leqslant k_x) &= 1 - \mathbb{P}(S_{k_x} \leqslant x) \\ &= 1 - \mathbb{P}\left(S^*_{k_x} \leqslant y_x\right), \end{aligned}$$

où $S^*_k = \dfrac{S_k - k/2}{\sqrt{k/12}}$ est la variable $S_k$ centrée et réduite (question 25. a).

Les $U_i$ sont indépendantes, de même loi, de variance $\frac{1}{12}$ non nulle : d'après le théorème central limite, $S^*_k$ converge en loi vers la loi normale centrée réduite quand $k$ tend vers $+\infty$.

Soit $(x_n)$ une suite quelconque de limite $+\infty$. Alors $k_{x_n} \to +\infty$, donc $\left(S^*_{k_{x_n}}\right)$ converge en loi vers cette même loi. Comme $\Phi$ est continue et $y_{x_n} \to -t$, la question 8 donne $\mathbb{P}\left(S^*_{k_{x_n}} \leqslant y_{x_n}\right) \to \Phi(-t)$. La suite $(x_n)$ étant quelconque, c'est vrai quand $x$ tend vers $+\infty$. La probabilité cherchée tend vers $1 - \Phi(-t) = \Phi(t)$.

**27.** Avec $x = 600$ : $2x = 1\,200$ et $\sqrt{\frac{2x}{3}} = \sqrt{400} = 20$. Avec $k$ chutes, il en manque si et seulement si $S_k \leqslant 600$, c'est-à-dire $N_{600} > k$. D'après 26, pour $k = 1\,200 + 20t$, cette probabilité est voisine de $1 - \Phi(t)$. On veut $1 - \Phi(t) \approx 0{,}025$, donc $t = 1{,}96$ et $k \approx 1\,200 + 39{,}2$. Il faut prévoir environ **$1\,240$ chutes**.

C'est une estimation : le théorème donne une limite, pas une majoration de l'erreur pour $x = 600$.`,
        bareme: [
          'Question 25 : 0,5 point',
          'Question 26 : 1 point (0,5 pour a ; 0,5 pour b)',
          'Question 27 : 0,5 point'
        ],
        conseils: r`**Ce que le jury valorise.** Le passage de $N_x$, dont on ne connaît pas bien la loi, à $S_k$, somme de variables indépendantes. L'emploi explicite de la question 8 : le seuil $y_x$ varie avec $x$, et la convergence en loi, seule, ne permet pas de conclure.

**Erreurs fréquentes.** Appliquer le théorème central limite à $N_x$, qui n'est pas donné comme une somme. Confondre $\{N_x > k\}$ et $\{S_k > x\}$ : ces événements sont **contraires**, à un événement de probabilité nulle près. Oublier de vérifier que $\frac{k}{2} - x$ est positif avant d'utiliser l'inégalité de Bienaymé-Tchebychev.`
      },
      {
        titre: 'Partie V : la même réponse, lue sur une transformée de Laplace', points: 3, duree: '55 min', chapitres: ['agreg-17', 'agreg-11'],
        enonce: r`Pour $s > 0$, on pose, sous réserve de convergence, $L(s) = \displaystyle\int_0^{+\infty} e^{-sx}\,m(x)\,dx$. On pourra utiliser la majoration de la question 22. c).

**28.** Montrer que $m(x) \leqslant 2x + 1$ pour tout $x \geqslant 0$, et que $L(s)$ est bien défini pour tout $s > 0$.

**29. a)** Montrer que, pour tout $s > 0$,

$$\int_0^{+\infty} e^{-sx}\left(\int_{x-1}^{x} m(t)\,dt\right)dx = \frac{1 - e^{-s}}{s}\,L(s).$$

**29. b)** Montrer que $s - 1 + e^{-s} > 0$ pour tout $s > 0$, puis, à l'aide de $(E)$, que

$$L(s) = \frac{1}{s - 1 + e^{-s}}.$$

**30.** Montrer que, lorsque $s$ tend vers $0$ par valeurs strictement positives,

$$L(s) = \frac{2}{s^2} + \frac{2}{3s} + \frac{1}{18} + o(1).$$

Calculer $\displaystyle\int_0^{+\infty} \left(2x + \frac{2}{3}\right)e^{-sx}\,dx$. Que remarque-t-on ?

**31. a)** Montrer que la fonction $h$ de la partie III est intégrable sur $[0 ; +\infty[$ et que

$$\int_0^{+\infty} e^{-sx}\,h(x)\,dx \xrightarrow[s \to 0^+]{} \int_0^{+\infty} h(x)\,dx.$$

**31. b)** En déduire la valeur exacte de

$$\int_0^{+\infty} \left(m(x) - 2x - \frac{2}{3}\right)dx.$$

**31. c)** Un candidat affirme : « Le développement de la question 30 suffit à prouver que $m(x) - 2x$ tend vers $\frac{2}{3}$ ; la partie III est inutile. » Qu'en pensez-vous ? *On pourra calculer $\displaystyle\int_0^{+\infty} e^{-sx}\cos x\,dx$ et sa limite quand $s$ tend vers $0^+$.*`,
        corrige: r`**28.** D'après 22. c), $m(x) \leqslant 2x + \frac{2}{3} + \frac{1}{3} = 2x + 1$. Soit $s > 0$. La fonction $x \mapsto e^{-sx}m(x)$ est continue sur $[0 ; +\infty[$, et $0 \leqslant e^{-sx}m(x) \leqslant (2x + 1)e^{-sx}$. Ce majorant est intégrable, car il est négligeable devant $\frac{1}{x^2}$ en $+\infty$. Donc $L(s)$ est bien défini.

**29. a)** Soit $s > 0$. Comme $m$ est nulle sur $]-\infty ; 0[$, le membre de gauche est l'intégrale de $(x, t) \mapsto e^{-sx}m(t)$ sur la bande $\{(x, t),\ t \geqslant 0,\ t \leqslant x \leqslant t + 1\}$. On intègre donc sur $[0 ; +\infty[^2$ le produit d'une fonction continue positive par l'indicatrice de cette bande. D'après le théorème de Fubini-Tonelli, on peut intégrer d'abord par rapport à $x$ :

$$\begin{aligned} &\int_0^{+\infty} e^{-sx}\left(\int_{x-1}^{x} m(t)\,dt\right)dx \\ &\quad = \int_0^{+\infty} m(t)\left(\int_t^{t+1} e^{-sx}\,dx\right)dt \\ &\quad = \int_0^{+\infty} m(t)\,\frac{e^{-st} - e^{-s(t+1)}}{s}\,dt \\ &\quad = \frac{1 - e^{-s}}{s}\,L(s). \end{aligned}$$

**29. b)** Soit $\delta(s) = s - 1 + e^{-s}$. On a $\delta(0) = 0$ et $\delta'(s) = 1 - e^{-s} > 0$ pour $s > 0$ : $\delta$ est strictement croissante sur $[0 ; +\infty[$, donc $\delta(s) > 0$ pour $s > 0$.

On multiplie $(E)$ par $e^{-sx}$ et on intègre sur $[0 ; +\infty[$ ; toutes les intégrales convergent. Comme $\int_0^{+\infty} e^{-sx}\,dx = \frac{1}{s}$, on obtient

$$\begin{gathered} L(s) = \frac{1}{s} + \frac{1 - e^{-s}}{s}\,L(s), \\[1mm] \text{soit } \left(s - 1 + e^{-s}\right)L(s) = 1. \end{gathered}$$

**30.** Quand $s \to 0$, $e^{-s} = 1 - s + \frac{s^2}{2} - \frac{s^3}{6} + \frac{s^4}{24} + o(s^4)$, donc

$$s - 1 + e^{-s} = \frac{s^2}{2}\left(1 - \frac{s}{3} + \frac{s^2}{12} + o(s^2)\right).$$

Avec $v = \frac{s}{3} - \frac{s^2}{12} + o(s^2)$, qui tend vers $0$, et $\frac{1}{1 - v} = 1 + v + v^2 + o(v^2)$ :

$$\begin{aligned} L(s) &= \frac{2}{s^2}\left(1 + \frac{s}{3} - \frac{s^2}{12} + \frac{s^2}{9} + o(s^2)\right) \\ &= \frac{2}{s^2}\left(1 + \frac{s}{3} + \frac{s^2}{36} + o(s^2)\right) \\ &= \frac{2}{s^2} + \frac{2}{3s} + \frac{1}{18} + o(1). \end{aligned}$$

Par ailleurs $\int_0^{+\infty} x\,e^{-sx}\,dx = \frac{1}{s^2}$ (intégration par parties), donc

$$\int_0^{+\infty} \left(2x + \frac{2}{3}\right)e^{-sx}\,dx = \frac{2}{s^2} + \frac{2}{3s}.$$

Ce sont exactement les deux premiers termes du développement de $L(s)$ : on y lit la droite $y = 2x + \frac{2}{3}$.

**31. a)** $h$ est continue et, d'après 22. c), $\int_0^p |h(x)|\,dx \leqslant \sum_{k=0}^{p-1} \frac{1}{3 \times 2^k} \leqslant \frac{2}{3}$ pour tout $p \in \mathbb{N}^*$. Donc $h$ est intégrable sur $[0 ; +\infty[$.

Soit $(s_n)$ une suite de réels strictement positifs, de limite $0$. Pour tout $x \geqslant 0$, $e^{-s_n x}h(x) \to h(x)$, et $|e^{-s_n x}h(x)| \leqslant |h(x)|$, fonction intégrable et indépendante de $n$. Le théorème de convergence dominée donne $\int_0^{+\infty} e^{-s_n x}h(x)\,dx \to \int_0^{+\infty} h(x)\,dx$. Comme c'est vrai pour toute suite $(s_n)$, on a la limite annoncée.

**31. b)** Pour $s > 0$, la définition de $h$ et la question 30 donnent

$$\begin{aligned} \int_0^{+\infty} e^{-sx}\,h(x)\,dx &= L(s) - \frac{2}{s^2} - \frac{2}{3s} \\ &\xrightarrow[s \to 0^+]{} \frac{1}{18}. \end{aligned}$$

Par unicité de la limite,

$$\int_0^{+\infty} \left(m(x) - 2x - \frac{2}{3}\right)dx = \frac{1}{18}.$$

**31. c)** Le candidat a tort. Pour $s > 0$, en prenant la partie réelle de $\int_0^{+\infty} e^{-(s - i)x}\,dx = \frac{1}{s - i}$ :

$$\int_0^{+\infty} e^{-sx}\cos x\,dx = \frac{s}{s^2 + 1} \xrightarrow[s \to 0^+]{} 0.$$

Si on ajoutait $\cos x$ à $m(x)$, le développement obtenu à la question 30 serait donc inchangé, et pourtant $m(x) + \cos x - 2x$ n'aurait pas de limite. Le comportement de $L(s)$ en $0$ ne voit que des **moyennes** de $m$ : il permet de deviner la constante $\frac{2}{3}$, pas de démontrer la convergence. C'est la partie III, avec sa contraction, qui la prouve.

**Bilan.** *Pour dépasser $x$, il faut en moyenne $2x + \frac{2}{3}$ nombres au hasard : $2x$ parce qu'un pas mesure en moyenne $\frac{1}{2}$, et $\frac{2}{3}$ parce qu'on dépasse le but de $\frac{1}{3}$ en moyenne.*`,
        bareme: [
          'Question 28 : 0,5 point',
          'Question 29 : 1 point (0,5 pour a ; 0,5 pour b)',
          'Question 30 : 0,5 point',
          'Question 31 : 1 point (0,5 pour a et b ; 0,5 pour c)'
        ],
        conseils: r`**Ce que le jury valorise.** La domination par une fonction intégrable **indépendante du paramètre**, écrite noir sur blanc ; le dessin ou la description du domaine avant d'utiliser le théorème de Fubini-Tonelli, et la positivité de la fonction, qui en est l'hypothèse. La question 31. c) évalue le recul : une réponse courte et argumentée suffit.

**Erreurs fréquentes.** S'arrêter trop tôt dans le développement limité de $e^{-s}$ : il faut l'ordre $4$ pour obtenir le terme $\frac{1}{18}$, car on divise par $s^2$. Multiplier l'équation $(E)$ par $e^{-sx}$ et simplifier par $L(s)$ avant d'avoir montré que $L(s)$ est fini.

**Gestion du temps.** Si la partie III résiste, admettre la question 22. c) permet de traiter toute la partie V. La partie IV ne dépend ni de l'une ni de l'autre : ces points sont à prendre avant la dernière heure.`
      }
    ]
  });
})();
