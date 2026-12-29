/**
 * Agrégation externe, chapitre 25 : épreuve de modélisation, option C (algèbre et calcul formel).
 * Cours, développements rédigés, exercices et textes de modélisation (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Les programmes Python cités ont été exécutés ; les valeurs affichées dans le texte en proviennent.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-25';
  const PY = (...lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';

  const FIG_DRONE = '<svg class="geo-svg-figure" viewBox="0 0 300 240" role="img" aria-label="Trajectoire du drone : une boucle qui se croise au point de coordonnées 3 et 0, et la clôture circulaire centrée à l\'origine, coupée en deux points d\'abscisse 1" style="max-width:360px;width:100%;height:auto" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="10" y1="120" x2="290" y2="120" stroke-width="1"/><line x1="40" y1="5" x2="40" y2="235" stroke-width="1"/><path stroke-width="2.4" d="M242 238 L222 194 L203 156 L186 123 L169 96 L153 73 L139 55 L125 42 L113 32 L101 26 L90 24 L81 25 L72 28 L65 34 L58 43 L53 53 L48 64 L45 77 L42 91 L41 105 L40 120 L41 135 L42 149 L45 163 L48 176 L53 187 L58 197 L65 206 L72 212 L81 215 L90 216 L101 214 L113 208 L125 198 L139 185 L153 167 L169 144 L186 117 L203 84 L222 46 L242 2"/><path d="M40 12.7 A107.3 107.3 0 0 1 40 227.3" stroke-dasharray="6 4"/><g fill="currentColor" stroke="none" font-size="13"><circle cx="88" cy="24" r="4"/><circle cx="88" cy="216" r="4"/><circle cx="184" cy="120" r="4"/><text x="192" y="114">(3 ; 0)</text><text x="96" y="16">(1 ; 2)</text><text x="96" y="234">(1 ; -2)</text><text x="280" y="135">x</text><text x="46" y="15">y</text></g></svg>';

  const COURSE = {
    title: 'AG-25 : Modélisation, option C : algèbre et calcul formel',
    domain: 'Modélisation',
    scope: 'externe',
    intro: r`Un théorème d'algèbre affirme souvent qu'un objet existe. L'option C pose deux questions de plus : **sait-on le calculer, et à quel coût ?** Factoriser un entier est toujours possible en théorie ; que ce soit trop long en pratique fait la sécurité du chiffrement RSA.

Le chapitre part des calculs de base (entiers, polynômes, algorithme d'Euclide), passe aux corps finis et à l'algèbre linéaire exacte, puis présente les applications classiques des textes : cryptographie, codes correcteurs, transformée de Fourier rapide, élimination.`,
    prerequis: [
      { id: 'agreg-05', pour: r`arithmétique, anneaux $\mathbb{Z}/n\mathbb{Z}$` },
      { id: 'agreg-06', pour: r`polynômes, polynômes symétriques` },
      { id: 'agreg-07', pour: r`corps finis` },
      { id: 'agreg-01', pour: r`déterminant, pivot de Gauss` }
    ],
    objectives: [
      r`Se demander, pour chaque objet, s'il est calculable, par quelle méthode et à quel coût.`,
      r`Mettre en œuvre l'algorithme d'Euclide étendu, l'exponentiation rapide et la transformée de Fourier rapide.`,
      r`Calculer dans un corps fini $\mathbb{F}_q$ avec $q$ non premier.`,
      r`Construire, analyser et décoder un code correcteur linéaire.`,
      r`Éliminer une variable à l'aide d'un résultant et interpréter le résultat.`
    ],
    keyPoints: [
      {
        title: r`1. La démarche : effectivité, puis efficacité`,
        content: r`L'épreuve part d'un texte : quatre heures de préparation avec un ordinateur, puis un exposé de 35 minutes au plus, suivi d'un échange.

:::methode Trois questions pour lire un texte de l'option C
**1. Peut-on calculer cet objet ?** Une preuve d'existence par compacité ou par dimension ne donne pas d'algorithme.
**2. Par quelle méthode ?** Énoncer l'algorithme, prouver qu'il termine et qu'il est correct.
**3. À quel coût ?** Dire quelle opération on compte, et **dans quel anneau**. Un produit de deux polynômes de degré $n$ est une seule opération dans $K[X]$, mais environ $2n^2$ opérations dans $K$ par la méthode scolaire.
:::

Une fois ce travail fait, on revient au problème : le système est-il utilisable en pratique ? Quel est le coût d'une attaque, d'une erreur, d'une donnée plus grande ?

:::contre-exemple Tester une égalité avec des flottants
Le déterminant de $\begin{pmatrix} 0{,}1 & 0{,}3 \\ 0{,}3 & 0{,}9 \end{pmatrix}$ est nul. En flottants, on obtient environ $1{,}4 \times 10^{-17}$ : le test « déterminant égal à $0$ » répond non. Il n'a pas de sens sans estimation d'erreur.
:::

Les entiers, les rationnels et les éléments de $\mathbb{F}_q$ se représentent **exactement**. Le prix à payer est la **croissance des coefficients** : un pivot de Gauss sur $\mathbb{Q}$ manipule des fractions de plus en plus longues, alors que la taille est constante dans $\mathbb{F}_p$.

:::remarque Vocabulaire
On dit chiffrer et déchiffrer ; « décrypter » signifie retrouver le message sans connaître la clé.
:::`
      },
      {
        title: '2. Entiers et polynômes : coûts de base',
        content: r`Pour des entiers de $N$ chiffres binaires, on compte des opérations sur les chiffres. Pour des polynômes de degré au plus $n$ sur un corps $K$, on compte des opérations dans $K$.

| Opération | Entiers de $N$ bits | Polynômes de degré $\leq n$ |
|:---|:---|:---|
| Addition | $O(N)$ | $O(n)$ |
| Produit, méthode scolaire | $O(N^2)$ | $O(n^2)$ |
| Produit de Karatsuba | $O(N^{\log_23})$ | $O(n^{\log_23})$ |
| Produit par transformée de Fourier rapide | presque linéaire | $O(n\log n)$ si $K$ contient les racines de l'unité voulues |
| Division euclidienne, méthode scolaire | $O(N^2)$ | $O(n^2)$ |
| Euclide étendu | $O(N^2)$ | $O(n^2)$ |

:::propriete Karatsuba
$(a_0 + a_1Y)(b_0 + b_1Y)$ se calcule avec **trois** produits : $a_0b_0$, $a_1b_1$ et $(a_0 + a_1)(b_0 + b_1)$. En découpant récursivement, $T(2n) = 3T(n) + O(n)$, d'où l'exposant $\log_23 \approx 1{,}585$.
:::

:::exemple
Pour $47 \times 36$ : $4 \times 3 = 12$, $7 \times 6 = 42$ et $(4 + 7)(3 + 6) = 99$. Le terme du milieu est $99 - 12 - 42 = 45$. Résultat : $1200 + 450 + 42 = 1692$.
:::

:::propriete Évaluer et interpoler
• **Horner** : $P(x) = (\cdots(a_nx + a_{n-1})x + \cdots)x + a_0$ demande $n$ multiplications et $n$ additions.
• **Lagrange** : l'interpolation en $n + 1$ points distincts coûte $O(n^2)$.
:::

:::contre-exemple Diviser dans $A[X]$
Dans $\mathbb{Z}[X]$, on ne peut pas diviser $X^2$ par $2X$. La division euclidienne exige que le coefficient dominant du diviseur soit **inversible** dans l'anneau $A$.
:::`
      },
      {
        title: r`3. Euclide étendu et exponentiation rapide`,
        content: r`:::theoreme Algorithme d'Euclide étendu
On part de $(r_0, u_0, v_0) = (a, 1, 0)$ et $(r_1, u_1, v_1) = (b, 0, 1)$. Avec $q_i$ le quotient de $r_{i-1}$ par $r_i$, on pose
$$(r_{i+1}, u_{i+1}, v_{i+1}) = (r_{i-1}, u_{i-1}, v_{i-1}) - q_i(r_i, u_i, v_i).$$
L'**invariant** $r_i = au_i + bv_i$ se conserve. Le dernier reste non nul est le PGCD, donné directement avec une relation de Bézout.
:::

Aucune « remontée » n'est nécessaire. Si $a > b \geq 1$, le nombre de divisions est au plus $1 + \log_\varphi b$, avec $\varphi = \frac{1 + \sqrt 5}{2}$ (Lamé, troisième développement).

:::exemple Inverse de $7$ modulo $26$
On ne garde que les couples $(r_i ; v_i)$ : $(26 ; 0)$, $(7 ; 1)$, puis $(5 ; -3)$, $(2 ; 4)$, $(1 ; -11)$. L'inverse est $-11 \equiv 15$. Contrôle : $7 \times 15 = 105 = 4 \times 26 + 1$.
:::

**Applications.** Inverse modulo $n$, restes chinois effectifs, inverse dans $K[X]/(P)$, donc dans un corps fini.

:::propriete Exponentiation rapide
$x^{2k} = (x^k)^2$ et $x^{2k+1} = x(x^k)^2$. Pour calculer $x^n$, il faut au plus $2\lfloor\log_2n\rfloor$ multiplications, dans n'importe quel anneau : entiers modulo $m$, matrices, corps finis.
:::

:::attention
Dans $\mathbb{Z}$, le nombre d'opérations reste petit, mais la taille des nombres explose : $3^{1000}$ a $478$ chiffres. Modulo $m$, elle reste bornée, à condition de réduire **à chaque étape**.
:::`
      },
      {
        title: '4. Test de Fermat et chiffrement RSA',
        content: r`:::propriete Test de Fermat
Si $n$ est premier et $a$ non multiple de $n$, $a^{n-1} \equiv 1 \pmod n$. Si l'on trouve $a \in \{1, \dots, n-1\}$ tel que $a^{n-1} \not\equiv 1$, alors $n$ est **composé** : c'est une preuve, qui ne fournit pourtant aucun facteur.
:::

:::contre-exemple La réciproque est fausse
$2^{340} \equiv 1 \pmod{341}$ avec $341 = 11 \times 31$. La base $3$ le démasque : $3^{340} \equiv 56 \pmod{341}$.
:::

Il existe même des nombres composés, dits de **Carmichael**, pour lesquels la congruence a lieu pour tout $a$ premier avec $n$ : le plus petit est $561 = 3 \times 11 \times 17$. Si $n$ est composé et n'est pas de Carmichael, au moins la moitié des $a \in (\mathbb{Z}/n\mathbb{Z})^\times$ révèlent que $n$ est composé, car les autres forment un sous-groupe strict.

:::definition RSA
Soit $p \neq q$ deux grands nombres premiers, $n = pq$, $e$ premier avec $\varphi(n) = (p-1)(q-1)$, et $d$ l'inverse de $e$ modulo $\varphi(n)$. La clé publique est $(n, e)$, la clé privée $d$.
• Chiffrement : $c = m^e \bmod n$.
• Déchiffrement : $m = c^d \bmod n$.
:::

:::theoreme Correction
$m^{ed} \equiv m \pmod n$ pour **tout** $m$, même non premier avec $n$. (Preuve : troisième développement.)
:::

:::exemple
Avec $p = 3$, $q = 11$ : $n = 33$, $\varphi(n) = 20$. Pour $e = 3$, $d = 7$ car $21 \equiv 1 \pmod{20}$. Le message $m = 4$ devient $64 \equiv 31$, et $31^7 \equiv (-2)^7 = -128 \equiv 4 \pmod{33}$.
:::

:::attention Sécurité
• Qui sait factoriser $n$ retrouve $d$. Connaître $\varphi(n)$ équivaut à factoriser $n$, car $p + q = n + 1 - \varphi(n)$. En revanche, on ne sait pas démontrer que casser RSA est aussi difficile que factoriser.
• Le chiffrement « brut » est déterministe : un même message donne toujours le même chiffré. En pratique, on ajoute de l'aléa.
:::

:::question On sait que $n = 187$ et $\varphi(n) = 160$. Retrouver $p$ et $q$ sans factoriser.
$p + q = 187 + 1 - 160 = 28$ et $pq = 187$ : $p$ et $q$ sont les racines de $X^2 - 28X + 187$, de discriminant $784 - 748 = 36$. Donc $\{p, q\} = \{11, 17\}$.
:::`
      },
      {
        title: r`5. Corps finis : représentation et calcul`,
        content: r`:::theoreme Existence et unicité
Pour tout $q = p^n$ avec $p$ premier et $n \geq 1$, il existe un corps à $q$ éléments, unique à isomorphisme près. On le représente par $\mathbb{F}_q = \mathbb{F}_p[X]/(P)$, avec $P$ **irréductible** de degré $n$ sur $\mathbb{F}_p$.
:::

Un élément est donc un vecteur de $n$ coordonnées dans $\mathbb{F}_p$. Coûts, en opérations dans $\mathbb{F}_p$ : addition $O(n)$ ; produit $O(n^2)$ (produit de polynômes, puis reste modulo $P$) ; inverse $O(n^2)$ par Euclide étendu.

:::exemple Le corps $\mathbb{F}_8$
$P = X^3 + X + 1$ est irréductible sur $\mathbb{F}_2$ (degré $3$, sans racine). Avec $\alpha$ la classe de $X$, $\alpha^3 = \alpha + 1$, puis $\alpha^4 = \alpha^2 + \alpha$, $\alpha^5 = \alpha^2 + \alpha + 1$, $\alpha^6 = \alpha^2 + 1$ et $\alpha^7 = 1$.

Un produit devient une addition d'exposants : $(\alpha^2 + 1)(\alpha + 1) = \alpha^6\alpha^3 = \alpha^9 = \alpha^2$.
:::

:::contre-exemple Ce que $\mathbb{F}_{p^n}$ n'est pas
Pour $n \geq 2$, $\mathbb{Z}/p^n\mathbb{Z}$ n'est pas un corps : dans $\mathbb{Z}/4\mathbb{Z}$, $2 \times 2 = 0$. De même, $\mathbb{F}_q$ est isomorphe à $\mathbb{F}_p^n$ comme espace vectoriel, **pas** comme anneau : dans $\mathbb{F}_p^2$, $(1, 0)(0, 1) = (0, 0)$.
:::

:::propriete Structure
• Le groupe $\mathbb{F}_q^\times$ est **cyclique**, d'ordre $q - 1$. Pour $q$ petit, une table de logarithmes transforme les produits en additions modulo $q - 1$.
• Le **Frobenius** $x \mapsto x^p$ est un automorphisme de corps, linéaire sur $\mathbb{F}_p$.
• $\mathbb{F}_{p^m}$ est contenu dans $\mathbb{F}_{p^n}$ si et seulement si $m$ divise $n$.
:::

:::methode Trouver un polynôme irréductible
On a $X^{p^n} - X = \prod P$, produit des polynômes unitaires irréductibles sur $\mathbb{F}_p$ de degré divisant $n$. Parmi les polynômes unitaires de degré $n$, une proportion d'environ $\frac1n$ est irréductible : on en tire au hasard et on teste.
:::`
      },
      {
        title: '6. Algèbre linéaire exacte',
        content: r`:::propriete Coût du pivot
Le pivot de Gauss sur un corps $K$ donne le rang, le déterminant, l'inverse et les solutions d'un système de taille $n$ en $O(n^3)$ opérations dans $K$. Le développement d'un déterminant selon une ligne en demande de l'ordre de $n!$ : pour $n = 20$, plus de $2 \times 10^{18}$.
:::

**Sur $\mathbb{Q}$**, le nombre d'opérations n'est pas le coût réel. Pour une matrice entière dont les coefficients sont majorés par $B$ en valeur absolue, l'inégalité de Hadamard donne $|\det A| \leq (B\sqrt n)^n$. Le résultat a jusqu'à $n\log_2(B\sqrt n)$ chiffres binaires. Les fractions intermédiaires, quotients de mineurs, peuvent avoir un numérateur et un dénominateur de cette taille.

:::methode Méthode modulaire
**1.** Calculer $\det A$ modulo plusieurs nombres premiers dont le produit dépasse $2(B\sqrt n)^n$.
**2.** Reconstruire l'entier par le théorème chinois : c'est l'unique représentant de valeur absolue assez petite.

Les calculs intermédiaires restent petits, et se font en parallèle.
:::

:::exemple
Pour $A = \begin{pmatrix} 4 & 1 & -2 \\ 2 & -3 & 1 \\ 1 & 5 & 3 \end{pmatrix}$, $B = 5$ et $(5\sqrt 3)^3 < 650$. Le pivot donne $14$ modulo $101$ et $16$ modulo $103$. Comme $101 \times 103 > 1300$, un seul entier de valeur absolue inférieure à $650$ convient : $-87$.
:::

**Sur $\mathbb{F}_q$**, tout pivot non nul convient : il n'y a pas d'erreur d'arrondi, et la recherche du plus grand pivot n'a pas de sens.

:::contre-exemple Plus de positivité
Sur $\mathbb{F}_2$, le vecteur $x = (1, 1)$ vérifie $x_1^2 + x_2^2 = 0$. L'égalité $\operatorname{rg}(A^{\mathsf T}A) = \operatorname{rg}A$, vraie sur $\mathbb{R}$, est donc fausse : prendre pour $A$ la colonne de coefficients $1$ et $1$.
:::`
      },
      {
        title: '7. Codes correcteurs linéaires',
        content: r`:::definition Code linéaire
Un code linéaire $[n, k, d]_q$ est un sous-espace $C$ de $\mathbb{F}_q^n$, de dimension $k \geq 1$, dont la **distance minimale** (de Hamming) est $d = \min\{w(c) : c \in C, c \neq 0\}$, où $w(c)$ est le nombre de coordonnées non nulles.
• **Matrice génératrice** $G$, de taille $k \times n$, dont les lignes forment une base : on encode $m \in \mathbb{F}_q^k$ par $mG$.
• **Matrice de contrôle** $H$, de taille $(n-k) \times n$ et de rang $n - k$ : $c \in C$ si et seulement si $Hc^{\mathsf T} = 0$.
:::

:::propriete Distance et correction
• $d$ est le plus petit nombre de colonnes **linéairement dépendantes** de $H$.
• Le code détecte $d - 1$ erreurs et en corrige $t = \lfloor\frac{d-1}{2}\rfloor$.
:::

Le **rendement** $\frac{k}{n}$ est la part de symboles utiles. On voudrait $\frac{k}{n}$ et $\frac{d}{n}$ grands à la fois, mais ces objectifs s'opposent.

:::theoreme Bornes
• Singleton : $k + d \leq n + 1$.
• Hamming (empilement de sphères) : $q^k\displaystyle\sum_{i=0}^t\binom{n}{i}(q-1)^i \leq q^n$. Un code qui atteint cette égalité est dit **parfait**.
:::

:::demonstration
1. **Singleton.** On efface les $d - 1$ dernières coordonnées. Deux mots distincts du code diffèrent en au moins $d$ places, donc restent distincts : $q^k \leq q^{n-d+1}$.
2. **Hamming.** Les boules de rayon $t$ centrées aux mots du code sont disjointes, car $2t < d$. Chacune contient $\sum_{i=0}^t\binom ni(q-1)^i$ mots, et leur réunion est incluse dans $\mathbb{F}_q^n$.
:::

:::exemple Trois familles
• Répétition : $[n, 1, n]_q$.
• Parité : $[n, n-1, 2]_2$.
• **Hamming binaire** : pour $s \geq 2$, les colonnes de $H$ sont tous les vecteurs non nuls de $\mathbb{F}_2^s$ ; on obtient un code $[2^s - 1, 2^s - 1 - s, 3]_2$, parfait.
:::

:::methode Décodage par syndrome
Si $y = c + \varepsilon$ est reçu, $Hy^{\mathsf T} = H\varepsilon^{\mathsf T}$ ne dépend que de l'erreur. Pour un code de Hamming et une seule erreur, le syndrome est la colonne de $H$ à la position fautive.
:::

<svg class="geo-svg-figure" viewBox="0 0 385 250" width="385" height="250" style="width:100%; max-width:385px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois cercles pour les trois lignes de la matrice de contrôle : y4, y5, y6, y7 dans le premier, y2, y3, y6, y7 dans le deuxième, y1, y3, y5, y7 dans le troisième. Chacun contient un nombre impair de 1 ; seul y7 est dans les trois." xmlns="http://www.w3.org/2000/svg"><circle cx="150" cy="92" r="78" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.09" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="230" cy="92" r="78" fill="var(--fig-vert, #047857)" fill-opacity="0.09" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><circle cx="190" cy="160" r="78" fill="var(--fig-orange, #b45309)" fill-opacity="0.09" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><text x="190" y="203" font-family="system-ui, sans-serif" font-size="19" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="205" y="209" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₁</text><text x="262" y="79" font-family="system-ui, sans-serif" font-size="19" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="277" y="85" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₂</text><text x="238" y="145" font-family="system-ui, sans-serif" font-size="19" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="253" y="151" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₃</text><text x="118" y="79" font-family="system-ui, sans-serif" font-size="19" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="133" y="85" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₄</text><text x="134" y="147" font-family="system-ui, sans-serif" font-size="19" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="149" y="153" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₅</text><text x="190" y="69" font-family="system-ui, sans-serif" font-size="19" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="205" y="75" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₆</text><circle cx="190" cy="110" r="19" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="190" y="115" font-family="system-ui, sans-serif" font-size="19" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">1</text><text x="190" y="142" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-muted, #64748b)" text-anchor="middle">y₇</text><text x="8" y="40" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">ligne 1</text><text x="312" y="40" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">ligne 2</text><text x="275" y="215" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)">ligne 3</text></svg>

Sur la figure (mot $1011011$ de la deuxième méthode), chaque ligne de $H$ est un cercle, qui doit contenir un nombre **pair** de $1$. Les trois contrôles échouent : l'erreur est dans la zone commune aux trois cercles.

:::question Le code de répétition $[3, 1, 3]_2$ est-il parfait ? et le code $[5, 1, 5]_2$ ?
Oui pour les deux. $2(1 + 3) = 8 = 2^3$ avec $t = 1$, et $2(1 + 5 + 10) = 32 = 2^5$ avec $t = 2$.
:::`
      },
      {
        title: r`8. Racines : bornes et fonctions symétriques`,
        content: r`:::propriete Borne sur les racines
Soit $P = a_nX^n + \cdots + a_0 \in \mathbb{C}[X]$ avec $a_n \neq 0$ et $n \geq 1$. Toute racine $z$ vérifie $|z| \leq 1 + M$, où $M = \max_{0 \leq i < n}\left|\frac{a_i}{a_n}\right|$.
:::

:::demonstration
1. Si $|z| \leq 1$, c'est clair.
2. Si $|z| > 1$, $z^n = -\sum_{i<n}\frac{a_i}{a_n}z^i$, donc $|z|^n \leq M\frac{|z|^n - 1}{|z| - 1} \leq \frac{M|z|^n}{|z| - 1}$.
3. On simplifie par $|z|^n$ : $|z| - 1 \leq M$.
:::

On sait donc où chercher : dichotomie sur $\mathbb{R}$, méthode de Newton pour affiner.

:::propriete Racines rationnelles
Si $\frac{u}{v}$ irréductible est racine d'un polynôme à coefficients entiers, $u$ divise $a_0$ et $v$ divise $a_n$.
:::

:::theoreme Polynômes symétriques
Soit $A$ un anneau commutatif. Tout polynôme symétrique de $A[X_1, \dots, X_n]$ s'écrit de façon unique comme polynôme à coefficients dans $A$ en les polynômes symétriques élémentaires $\sigma_1, \dots, \sigma_n$.
:::

La preuve est un algorithme : on classe les monômes par ordre lexicographique et on élimine le plus grand en retranchant un produit de $\sigma_i$.

:::corollaire
Si $P$ est unitaire à coefficients entiers, toute expression polynomiale entière et symétrique de ses racines complexes est un **entier**, calculable exactement sans calculer les racines.
:::

:::exemple
Pour $X^3 + pX + q$, $\sum x_i^2 = -2p$ et $\prod_{i<j}(x_i - x_j)^2 = -4p^3 - 27q^2$. Ainsi, pour $X^3 - 3X + 1$, la somme des carrés des racines est $6$ et le discriminant $81$, positif : les trois racines sont réelles et distinctes.
:::`
      },
      {
        title: '9. Transformée de Fourier discrète',
        content: r`:::definition Transformée discrète
Soit $K$ un corps, $N \geq 1$ et $\omega \in K$ une racine **primitive** $N$-ième de l'unité, c'est-à-dire d'ordre exactement $N$ dans $K^\times$. (Alors la caractéristique de $K$ ne divise pas $N$.) Pour $a = (a_0, \dots, a_{N-1})$, on pose $A = \sum_ja_jX^j$ et
$$\widehat a_k = A(\omega^k) = \sum_{j=0}^{N-1}a_j\omega^{jk}, \qquad 0 \leq k \leq N - 1.$$
:::

:::theoreme Inversion et convolution
• **Inversion** : $a_j = \frac{1}{N}\sum_k\widehat a_k\omega^{-jk}$.
• **Convolution** : le produit terme à terme $\widehat a_k\widehat b_k$ est la transformée de la suite des coefficients de $AB \bmod (X^N - 1)$. Si $\deg A + \deg B < N$, on obtient le produit $AB$ lui-même.
:::

:::demonstration
1. Pour $1 \leq m \leq N - 1$, $\omega^m \neq 1$, donc $\sum_k\omega^{mk} = \frac{\omega^{mN} - 1}{\omega^m - 1} = 0$ ; pour $m = 0$, cette somme vaut $N$.
2. $\sum_k\widehat a_k\omega^{-jk} = \sum_ia_i\sum_k\omega^{(i-j)k} = Na_j$.
3. Comme $(\omega^k)^N = 1$, le reste de $AB$ dans la division par $X^N - 1$ prend en $\omega^k$ la valeur $A(\omega^k)B(\omega^k)$.
:::

:::exemple Un produit dans $\mathbb{F}_5$
$\omega = 2$ est d'ordre $4$ modulo $5$. Pour $A = 1 + X$, les valeurs en $1, 2, 4, 3$ sont $(2, 3, 0, 4)$. En élevant au carré terme à terme : $(4, 4, 0, 1)$. L'inversion redonne $(1, 2, 1, 0)$, c'est-à-dire $1 + 2X + X^2$.
:::

:::propriete Transformée rapide
Pour $N = 2^s$, on écrit $A(X) = A_0(X^2) + XA_1(X^2)$. Le coût est $\frac{N}{2}\log_2N$ multiplications par des puissances de $\omega$ et $N\log_2N$ additions.
:::

:::methode Choisir le corps
Dans $\mathbb{C}$, on prend $e^{2i\pi/N}$, avec des erreurs d'arrondi. Dans $\mathbb{F}_p$, une racine primitive $N$-ième existe si et seulement si $N$ divise $p - 1$, et le calcul est exact.
:::`
      },
      {
        title: '10. Résultant et élimination',
        content: r`:::definition Résultant
Soit $A = \sum a_iX^i$ de degré $m \geq 1$ et $B = \sum b_iX^i$ de degré $n \geq 1$ sur un corps $K$. Le **résultant** $\operatorname{Res}(A, B)$ est le déterminant de la matrice de Sylvester, de taille $m + n$, formée de $n$ lignes de coefficients de $A$ décalés et de $m$ lignes de coefficients de $B$ décalés.
:::

:::theoreme Propriétés
• $\operatorname{Res}(A, B) = 0$ si et seulement si $A$ et $B$ ont un facteur commun non constant, c'est-à-dire une racine commune dans une clôture algébrique.
• Si $A = a_m\prod(X - \alpha_i)$, alors $\operatorname{Res}(A, B) = a_m^n\prod_iB(\alpha_i) = (-1)^{mn}\operatorname{Res}(B, A)$.
• Il existe $U, V$ à coefficients dans l'anneau engendré par les $a_i$ et $b_j$ tels que $\operatorname{Res}(A, B) = UA + VB$.
:::

:::propriete Discriminant
Pour $m \geq 2$, en caractéristique nulle, $\operatorname{Res}(A, A') = (-1)^{m(m-1)/2}a_m\operatorname{disc}(A)$ : il s'annule si et seulement si $A$ a une racine multiple.
:::

:::exemple
Pour $A = X^2 + bX + c$ et $A' = 2X + b$ : $\operatorname{Res}(A, A') = \begin{vmatrix} 1 & b & c \\ 2 & b & 0 \\ 0 & 2 & b \end{vmatrix} = 4c - b^2$. On retrouve $\operatorname{disc}(A) = b^2 - 4c$.
:::

:::theoreme Élimination
Pour $P, Q \in K[X ; Y]$, $R(X) = \operatorname{Res}_Y(P, Q) \in K[X]$ s'annule en l'abscisse de tout point commun aux deux courbes. Réciproquement, si $R(x_0) = 0$ et si les coefficients dominants en $Y$ ne s'annulent pas **tous les deux** en $x_0$, il existe $y_0$ dans une clôture algébrique tel que $P(x_0, y_0) = Q(x_0, y_0) = 0$.
:::

:::contre-exemple Coefficients dominants nuls ensemble
$P = XY - 1$ et $Q = XY - 2$ n'ont aucun point commun. Pourtant $\operatorname{Res}_Y(P, Q) = \begin{vmatrix} X & -1 \\ X & -2 \end{vmatrix} = -X$ s'annule en $0$, où les deux coefficients dominants s'annulent.
:::

:::methode Coût en pratique
Le déterminant de Sylvester coûte $O((m+n)^3)$ opérations dans $K$ ; une variante de l'algorithme d'Euclide, $O(mn)$. Pour deux polynômes de $K[X ; Y]$, on évalue en suffisamment de valeurs de $X$, on calcule les résultants dans $K$, puis on interpole.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Fabriquer une clé RSA avec l'algorithme d'Euclide étendu`,
        example: r`$p = 11$, $q = 17$, $n = 187$, $\varphi(n) = 160$ et $e = 27$. Trouver $d$, puis chiffrer $m = 5$.`,
        steps: [
          r`**1. Tableau.** On ne garde que les coefficients $v_i$ tels que $r_i \equiv 27v_i \pmod{160}$. Départ : $(160 ; 0)$ et $(27 ; 1)$.`,
          r`**2. Divisions.** $160 = 5 \times 27 + 25$, d'où $(25 ; 0 - 5 \times 1) = (25 ; -5)$. Puis $27 = 1 \times 25 + 2$, d'où $(2 ; 1 + 5) = (2 ; 6)$. Puis $25 = 12 \times 2 + 1$, d'où $(1 ; -5 - 12 \times 6) = (1 ; -77)$.`,
          r`**3. Conclusion.** $27 \times (-77) \equiv 1 \pmod{160}$, donc $d = 160 - 77 = 83$. Contrôle : $27 \times 83 = 2241 = 14 \times 160 + 1$.`,
          r`**4. Chiffrement par exponentiation rapide.** $27 = 16 + 8 + 2 + 1$. Modulo $187$ : $5^2 = 25$, $5^4 = 625 \equiv 64$, $5^8 \equiv 4096 \equiv 169 \equiv -18$, $5^{16} \equiv 324 \equiv 137 \equiv -50$. Donc $5^{27} \equiv (-50)(-18) \times 25 \times 5 = 900 \times 125$. Or $900 \equiv 152 \equiv -35$, et $-35 \times 125 = -4375 \equiv 113$. Le chiffré est $113$, obtenu avec $7$ multiplications au lieu de $26$.`,
          r`**5. Commentaire.** Le destinataire calcule $113^{83} \bmod 187 = 5$. Ici, l'attaque est immédiate : on factorise $187$ à la main. Avec des nombres premiers de $1024$ bits, les mêmes calculs restent rapides, alors qu'aucune méthode de factorisation connue du public n'aboutit.`
        ]
      },
      {
        title: r`Méthode : Décoder avec un code de Hamming`,
        example: r`Code $[7, 4, 3]_2$ de matrice de contrôle $H = \begin{pmatrix} 0 & 0 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 1 & 0 & 1 \end{pmatrix}$. On reçoit $y = 1011011$.`,
        steps: [
          r`**1. Lire $H$.** La colonne $j$ est l'écriture binaire de $j$, bit de poids fort en haut. Toutes les colonnes sont non nulles et distinctes, donc deux colonnes sont toujours indépendantes ; et la somme des colonnes $1$, $2$ et $3$ est nulle : $d = 3$.`,
          r`**2. Syndrome.** Ligne $1$ : $y_4 + y_5 + y_6 + y_7 = 1 + 0 + 1 + 1 = 1$. Ligne $2$ : $y_2 + y_3 + y_6 + y_7 = 0 + 1 + 1 + 1 = 1$. Ligne $3$ : $y_1 + y_3 + y_5 + y_7 = 1 + 1 + 0 + 1 = 1$.`,
          r`**3. Localiser.** Le syndrome est $111$, c'est-à-dire la colonne $7$ : s'il y a une seule erreur, elle est en position $7$. Le mot corrigé est $1011010$.`,
          r`**4. Contrôler.** $1011010$ : ligne $1$ : $1 + 0 + 1 + 0 = 0$ ; ligne $2$ : $0 + 1 + 1 + 0 = 0$ ; ligne $3$ : $1 + 1 + 0 + 0 = 0$. C'est un mot du code.`,
          r`**5. Interpréter.** Le rendement est $\frac{4}{7}$. S'il y a eu **deux** erreurs, le décodage propose un mot du code, mais faux, sans avertir. Ce code convient donc si deux erreurs dans un même bloc de $7$ bits sont très improbables.`
        ]
      },
      {
        title: r`Méthode : Résoudre un système polynomial par élimination`,
        example: r`Trouver les points communs au cercle $x^2 + y^2 = 5$ et à l'hyperbole $xy = 2$.`,
        steps: [
          r`**1. Choisir la variable à éliminer.** On regarde $P = Y^2 + (x^2 - 5)$ et $Q = xY - 2$ comme des polynômes en $Y$, de degrés $2$ et $1$.`,
          r`**2. Matrice de Sylvester.** Une ligne pour $P$ et deux pour $Q$ : $R(x) = \begin{vmatrix} 1 & 0 & x^2 - 5 \\ x & -2 & 0 \\ 0 & x & -2 \end{vmatrix} = 4 + x^2(x^2 - 5) = x^4 - 5x^2 + 4$.`,
          r`**3. Racines.** $R(x) = (x^2 - 1)(x^2 - 4)$ : $x \in \{-2, -1, 1, 2\}$.`,
          r`**4. Remonter.** Le coefficient dominant de $P$ en $Y$ est $1$, jamais nul : chaque racine de $R$ se relève. On calcule $y$ avec $xy = 2$ : les points sont $(1 ; 2)$, $(2 ; 1)$, $(-1 ; -2)$ et $(-2 ; -1)$.`,
          r`**5. Vérifier et commenter.** On reporte dans les deux équations. Il y a $4 = 2 \times 2$ points, le maximum possible pour deux coniques sans composante commune. En général, certaines racines de $R$ sont complexes, ou correspondent à une ordonnée complexe : il faut toujours remonter.`
        ]
      }
    ],
    developments: [
      {
        title: r`Un drone repasse-t-il par le même point ? Résultant et élimination`,
        lessons: agregLecons([142, 144, 149], []),
        statement: r`**Question.** Un drone suit la trajectoire $x(t) = t^2$, $y(t) = t^3 - 3t$, $t \in \mathbb{R}$. Repasse-t-il par un même point ? Où franchit-il la clôture circulaire d'équation $x^2 + y^2 = 5$ ? On veut des réponses **exactes**.
**Outil.** Soit $K$ un corps, $A, B \in K[T]$ de degrés $m, n \geq 1$, et $\operatorname{Res}(A, B)$ le déterminant de leur matrice de Sylvester.
• **(a)** $\operatorname{Res}(A, B) = 0$ si et seulement si $A$ et $B$ ont un facteur commun non constant dans $K[T]$, ce qui équivaut à l'existence d'une racine commune dans une clôture algébrique $\overline K$ de $K$.
• **(b)** Soit $f, g \in K[T]$ de degrés $m, n \geq 1$. Pour $x, y \in K$, posons $F(x, y) = \operatorname{Res}_T(f(T) - x, g(T) - y)$. Alors $F$ est un polynôme en $x$ et $y$, et $F(x, y) = 0$ si et seulement s'il existe $t \in \overline K$ tel que $x = f(t)$ et $y = g(t)$.
• **(c)** Pour le drone, l'équation de la trajectoire est $y^2 = x(x - 3)^2$. Il repasse par le point $(3 ; 0)$ et par aucun autre, et il coupe la clôture exactement aux points $(1 ; -2)$ et $(1 ; 2)$.`,
        proof: r`:::idee
Dire que deux polynômes ont un facteur commun, c'est dire qu'une certaine application linéaire n'est pas injective : son déterminant est le résultant. Pour une courbe paramétrée, le résultant élimine le paramètre et donne une équation, que l'on étudie ensuite à la main.
:::

**Étape 1 : résultant et facteur commun (point a).** Notons $K_d[T]$ l'espace des polynômes de degré au plus $d$, de dimension $d + 1$. Considérons
$$\Phi : K_{n-1}[T] \times K_{m-1}[T] \to K_{m+n-1}[T], \qquad (U, V) \mapsto UA + VB.$$
Les deux espaces sont de dimension $m + n$. Dans les bases de monômes rangés par degrés décroissants, la matrice de $\Phi$ est la transposée de la matrice de Sylvester. Donc $\operatorname{Res}(A, B) = 0$ si et seulement si $\Phi$ n'est pas injective.
*Si $A$ et $B$ ont un facteur commun $D$ non constant*, on écrit $A = DA_1$ et $B = DB_1$. Alors $\deg B_1 \leq n - 1$, $\deg A_1 \leq m - 1$ et $\Phi(B_1, -A_1) = 0$ avec $B_1 \neq 0$ : $\Phi$ n'est pas injective.
*Si $A \wedge B = 1$*, soit $(U, V)$ tel que $UA + VB = 0$. Alors $A$ divise $VB$, donc divise $V$ (lemme de Gauss). Comme $\deg V < \deg A$, $V = 0$, puis $UA = 0$ et $U = 0$ : $\Phi$ est injective.
Enfin, le PGCD se calcule par l'algorithme d'Euclide, donc ne change pas quand on agrandit le corps. Il est non constant si et seulement s'il a une racine dans $\overline K$, et cette racine est commune à $A$ et $B$.

**Étape 2 : éliminer le paramètre (point b).** Les coefficients de la matrice de Sylvester sont des constantes ou des polynômes de degré $1$ en $x$ ou en $y$ : son déterminant est un polynôme en $x$ et $y$. Comme $m, n \geq 1$, retrancher $x$ ou $y$ ne change ni les degrés ni les coefficients dominants : pour tout $(x, y)$, $F(x, y)$ est bien le résultant des deux polynômes $f - x$ et $g - y$, de degrés $m$ et $n$. On applique (a).

**Étape 3 : le cas du drone (point c).** *Équation.* Ici, $A = T^2 - x$ et $B = T^3 - 3T - y$. Remplacer $B$ par son reste modulo $A$, soit $(x - 3)T - y$, se fait par des opérations sur les lignes de la matrice de Sylvester, qui ne changent pas le déterminant. On obtient
$$F(x, y) = \begin{vmatrix} 1 & 0 & -x & 0 & 0 \\ 0 & 1 & 0 & -x & 0 \\ 0 & 0 & 1 & 0 & -x \\ 0 & 0 & x - 3 & -y & 0 \\ 0 & 0 & 0 & x - 3 & -y \end{vmatrix} = \begin{vmatrix} 1 & 0 & -x \\ x - 3 & -y & 0 \\ 0 & x - 3 & -y \end{vmatrix} = y^2 - x(x - 3)^2.$$
D'après (b), tout point de la trajectoire vérifie $F(x, y) = 0$. Réciproquement, soit $x, y$ réels tels que $y^2 = x(x - 3)^2$. Alors $x \geq 0$, et (b) fournit $t \in \mathbb{C}$ tel que $t^2 = x$ et $t^3 - 3t = y$. Comme $t^2 \geq 0$, $t$ est réel : le point est bien sur la trajectoire.
*Points doubles.* Si $t \neq s$ sont deux réels et $x(t) = x(s)$, alors $s = -t$ et $t \neq 0$. L'égalité $y(t) = y(-t)$ donne $y(t) = 0$, c'est-à-dire $t^2 = 3$. Le seul point double est $(3 ; 0)$, atteint pour $t = \pm\sqrt 3$.
*Clôture.* Si $(x, y)$ est sur la trajectoire et sur le cercle, on élimine $y^2$ : $x(x - 3)^2 + x^2 - 5 = 0$, soit
$$x^3 - 5x^2 + 9x - 5 = (x - 1)(x^2 - 4x + 5) = 0.$$
Le second facteur a pour discriminant $-4$ : la seule solution réelle est $x = 1$, et $y^2 = 4$. Les points $(1 ; -2)$ et $(1 ; 2)$ sont atteints pour $t = 1$ et $t = -1$. $\blacksquare$

@FIG@

**Illustration.** Le programme calcule des résultants exacts et contrôle les deux équations obtenues.@CODE@La première ligne affiche True : la formule est confirmée en $121$ points d'une grille. La deuxième affiche les valeurs $400, 25, 0, 1, 16, 225, 1600$ de $R$ en $-1, 0, \dots, 5$. La troisième confirme que $R(x) = (x - 1)^2(x^2 - 4x + 5)^2$ en sept points ; comme $\deg R \leq 6$, l'identité est vraie partout. Chaque racine de $R$ est **double**, car deux points symétriques ont la même abscisse.

**Coût.** Un résultant de deux polynômes de degrés $m$ et $n$ coûte $O((m+n)^3)$ opérations par le pivot, et $O(mn)$ par une variante de l'algorithme d'Euclide.
**Retour à la question et critique.** Le drone repasse par un seul point, et franchit la clôture deux fois. Pour la clôture, il était plus rapide de reporter la paramétrisation : $t^4 + t^2(t^2 - 3)^2 = 5$. L'équation implicite est surtout utile pour tester si un point donné est sur la trajectoire. Attention aux solutions **fantômes** : pour $y(t) = t^3 + 3t$, l'équation serait $y^2 = x(x + 3)^2$, et le point $(-3 ; 0)$ la vérifie, alors que le drone n'y passe jamais (il correspond à $t = \pm i\sqrt 3$).`
          .replace('@FIG@', FIG_DRONE).replace('@CODE@', PY(
            'from fractions import Fraction',
            '',
            'def determinant(M):                         # pivot de Gauss exact sur les rationnels',
            '    M, d, n = [[Fraction(z) for z in l] for l in M], Fraction(1), len(M)',
            '    for j in range(n):',
            '        p = next((i for i in range(j, n) if M[i][j] != 0), None)',
            '        if p is None:',
            '            return Fraction(0)',
            '        if p != j:',
            '            M[j], M[p], d = M[p], M[j], -d',
            '        d *= M[j][j]',
            '        for i in range(j + 1, n):',
            '            c = M[i][j] / M[j][j]',
            '            M[i] = [a - c * b for a, b in zip(M[i], M[j])]',
            '    return d',
            '',
            'def resultant(A, B):                        # coefficients par degrés décroissants',
            '    m, n = len(A) - 1, len(B) - 1',
            '    lignes = [[0]*i + A + [0]*(n - 1 - i) for i in range(n)]',
            '    lignes += [[0]*i + B + [0]*(m - 1 - i) for i in range(m)]',
            '    return determinant(lignes)',
            '',
            '# 1. Équation implicite de la trajectoire',
            'print(all(resultant([1, 0, -x], [1, 0, -3, -y]) == y**2 - x * (x - 3)**2',
            '          for x in range(-5, 6) for y in range(-5, 6)))',
            '',
            '# 2. Franchissement de la clôture : R(x) = Res_Y(Y^2 - x(x-3)^2, Y^2 + x^2 - 5)',
            'def R(x):',
            '    return resultant([1, 0, -x * (x - 3)**2], [1, 0, x**2 - 5])',
            'print([int(R(x)) for x in range(-1, 6)])',
            'print(all(R(x) == ((x - 1) * (x**2 - 4*x + 5))**2 for x in range(7)))')),
        tips: [
          r`En quinze minutes, démontrer (a), énoncer (b), traiter (c), puis commenter le programme.`,
          r`Le jury demandera pourquoi les coefficients dominants comptent. Exemple : $xY - 1$ et $xY - 2$ n'ont aucun point commun, mais leur résultant en $Y$ est $-x$ (au signe près), nul en $0$, où les deux coefficients dominants s'annulent.`,
          r`Savoir donner la formule $\operatorname{Res}(A, B) = a_m^n\prod_iB(\alpha_i)$ et retrouver ici $B(\sqrt x)B(-\sqrt x) = y^2 - x(x - 3)^2$.`
        ]
      },
      {
        title: r`Corriger deux erreurs dans un bloc de quinze bits`,
        lessons: agregLecons([123, 144], []),
        statement: r`**Question.** Une sonde transmet des blocs de $7$ bits. Chaque bit reçu est faux avec une probabilité $p$ faible. Répéter chaque bit trois fois triple la durée d'émission. Peut-on faire mieux ?
**Construction.** Soit $\alpha$ la classe de $X$ dans $\mathbb{F}_{16} = \mathbb{F}_2[X]/(X^4 + X + 1)$. On identifie un mot $c \in \mathbb{F}_2^{15}$ au polynôme $c(X) = \sum_{j=0}^{14}c_jX^j$ et on pose
$$C = \{c \in \mathbb{F}_2^{15} : c(\alpha) = 0 \text{ et } c(\alpha^3) = 0\}.$$
• **(a)** $\alpha$ est d'ordre $15$ dans $\mathbb{F}_{16}^\times$, et $C$ est un code linéaire de longueur $15$ et de dimension $7$.
• **(b)** Sa distance minimale est $5$ : il corrige deux erreurs.
• **(c) Décodage.** Soit $y = c + \varepsilon$ le mot reçu, avec $c \in C$ et au plus deux erreurs. On calcule $S_1 = y(\alpha)$ et $S_3 = y(\alpha^3)$. Si $S_1 = S_3 = 0$, il n'y a pas d'erreur. Si $S_1 \neq 0$ et $S_3 = S_1^3$, il y a une seule erreur, à la position $i$ telle que $\alpha^i = S_1$. Sinon, il y a deux erreurs, aux positions $i, j$ telles que $\alpha^i$ et $\alpha^j$ soient les racines de
$$Z^2 + S_1Z + \frac{S_3 + S_1^3}{S_1}.$$`,
        proof: r`:::idee
Un mot est vu comme un polynôme, et le code est formé des multiples d'un polynôme $g$. Comme $g$ s'annule en quatre puissances consécutives $\alpha, \alpha^2, \alpha^3, \alpha^4$, un déterminant de Vandermonde interdit les mots de poids au plus $4$. Au décodage, les valeurs en $\alpha$ et $\alpha^3$ donnent la somme et le produit des deux positions fautives.
:::

**Étape 1 : ordre de $\alpha$ et dimension (point a).** *Irréductibilité.* $M_1 = X^4 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$. Le seul polynôme irréductible de degré $2$ sur $\mathbb{F}_2$ est $X^2 + X + 1$, et $(X^2 + X + 1)^2 = X^4 + X^2 + 1 \neq M_1$. Donc $M_1$ est irréductible et $\mathbb{F}_{16}$ est bien un corps.
*Ordre de $\alpha$.* Il divise $15$. Or $\alpha^3 \neq 1$, car $1, \alpha, \alpha^2, \alpha^3$ est une base sur $\mathbb{F}_2$, et $\alpha^5 = \alpha \cdot \alpha^4 = \alpha^2 + \alpha \neq 1$. L'ordre est donc $15$.
*Dimension.* L'élément $\beta = \alpha^3$ est d'ordre $5$, donc racine de $M_3 = X^4 + X^3 + X^2 + X + 1$, puisque $\beta^5 - 1 = (\beta - 1)M_3(\beta)$. Ce polynôme n'a pas de racine dans $\mathbb{F}_2$ et n'est pas $(X^2 + X + 1)^2$ : il est irréductible. Les polynômes minimaux de $\alpha$ et de $\alpha^3$ sont donc $M_1$ et $M_3$, distincts et irréductibles. Ainsi $c \in C$ si et seulement si $g = M_1M_3$ divise $c(X)$, et $C = \{g\,h : \deg h \leq 6\}$ est de dimension $15 - 8 = 7$.

**Étape 2 : distance minimale (point b).** Soit $c \in C$ non nul, de poids $w$, et $x_1, \dots, x_w$ les éléments $\alpha^j$ associés à ses coordonnées non nulles. Ils sont distincts, car $\alpha$ est d'ordre $15$. En caractéristique $2$, comme les coefficients de $c$ sont dans $\mathbb{F}_2$, $c(z)^2 = c(z^2)$. Donc $c(\alpha^2) = c(\alpha)^2 = 0$ et $c(\alpha^4) = 0$, d'où
$$\sum_{i=1}^wx_i^s = 0 \quad \text{pour } s = 1, 2, 3, 4.$$
Supposons $w \leq 4$. Les $w$ premières de ces relations disent que la somme des colonnes de la matrice $(x_i^s)_{1 \leq s \leq w,\, 1 \leq i \leq w}$ est nulle. Or le déterminant de cette matrice est $\prod_ix_i\prod_{i<j}(x_j - x_i)$ (Vandermonde), non nul puisque les $x_i$ sont non nuls et distincts. C'est une contradiction, donc $w \geq 5$. De plus, $g = X^8 + X^7 + X^6 + X^4 + 1$ est un mot du code de poids $5$ : $d = 5$. Le code corrige $\lfloor\frac{5 - 1}{2}\rfloor = 2$ erreurs.

**Étape 3 : décodage (point c).** Comme $c(\alpha) = c(\alpha^3) = 0$, $S_1 = \varepsilon(\alpha)$ et $S_3 = \varepsilon(\alpha^3)$ ne dépendent que de l'erreur.
• Aucune erreur : $S_1 = S_3 = 0$.
• Une erreur en position $i$, avec $x = \alpha^i$ : $S_1 = x \neq 0$ et $S_3 = x^3 = S_1^3$.
• Deux erreurs, avec $x \neq y$ : $S_1 = x + y \neq 0$. En caractéristique $2$, $(x + y)^3 = x^3 + y^3 + xy(x + y)$, donc $S_3 + S_1^3 = xy\,S_1$, qui n'est pas nul.
Ces trois cas s'excluent, et on les distingue par $S_1$ et $S_3 + S_1^3$. Dans le dernier, on connaît la somme $S_1$ et le produit $\frac{S_3 + S_1^3}{S_1}$ de $x$ et $y$ : ce sont les racines du trinôme annoncé (les signes n'importent pas en caractéristique $2$). $\blacksquare$

**Illustration.** L'erreur seule compte : on teste **tous** les motifs d'erreurs, ce qui constitue une vérification complète.@CODE@

| Nombre d'erreurs | Motifs possibles | Bien corrigés | Signalés comme non corrigibles |
| :---: | :---: | :---: | :---: |
| $0$, $1$ ou $2$ | $121$ | $121$ | $0$ |
| $3$ | $455$ | $0$ | $275$ |

Avec trois erreurs, le code en signale une partie ($275$ motifs sur $455$) et se trompe silencieusement pour les autres.

**Retour à la question.** Voici la probabilité qu'un message de $7$ bits soit mal reçu, les erreurs étant supposées indépendantes.

| Procédé | Bits émis | Rendement | $p = 0{,}01$ | $p = 0{,}001$ |
| :--- | :---: | :---: | :---: | :---: |
| Aucune protection | $7$ | $1$ | $6{,}8 \times 10^{-2}$ | $7{,}0 \times 10^{-3}$ |
| Chaque bit répété $3$ fois | $21$ | $\frac{1}{3}$ | $2{,}1 \times 10^{-3}$ | $2{,}1 \times 10^{-5}$ |
| Code $C$ | $15$ | $\frac{7}{15}$ | $4{,}2 \times 10^{-4}$ | $4{,}5 \times 10^{-7}$ |

Le code $C$ émet moins de bits **et** se trompe moins souvent : la réponse est oui. **Limite du modèle** : les parasites réels arrivent souvent par rafales, et l'hypothèse d'indépendance est alors fausse. On peut entrelacer plusieurs blocs, ou utiliser un code dont les symboles sont des éléments de $\mathbb{F}_{256}$.`
          .replace('@CODE@', PY(
            'from itertools import combinations',
            '',
            'EXP = [1]                                   # EXP[i] = alpha^i, codé sur 4 bits',
            'for _ in range(14):',
            '    z = EXP[-1] << 1                        # multiplication par alpha',
            '    EXP.append(z ^ 0b10011 if z & 16 else z)      # alpha^4 = alpha + 1',
            'LOG = {z: i for i, z in enumerate(EXP)}',
            '',
            'def mul(a, b):',
            '    return EXP[(LOG[a] + LOG[b]) % 15] if a and b else 0',
            '',
            'def syndromes(positions):                   # l\'addition de F_16 est le « ou exclusif »',
            '    s1 = s3 = 0',
            '    for j in positions:',
            '        s1, s3 = s1 ^ EXP[j], s3 ^ EXP[3 * j % 15]',
            '    return s1, s3',
            '',
            'def localise(s1, s3):                       # positions des erreurs, ou None',
            '    if s1 == 0:',
            '        return () if s3 == 0 else None',
            '    cube = mul(s1, mul(s1, s1))',
            '    if s3 == cube:',
            '        return (LOG[s1],)',
            '    p = mul(s3 ^ cube, EXP[-LOG[s1] % 15])  # produit des deux localisateurs',
            '    sol = [i for i in range(15) if mul(EXP[i], EXP[i]) ^ mul(s1, EXP[i]) ^ p == 0]',
            '    return tuple(sol) or None',
            '',
            'for w in range(4):',
            '    motifs = list(combinations(range(15), w))',
            '    justes = sum(localise(*syndromes(e)) == e for e in motifs)',
            '    signales = sum(localise(*syndromes(e)) is None for e in motifs)',
            "    print(w, 'erreur(s) :', len(motifs), 'motifs,', justes, 'corrigés,', signales, 'signalés')")),
        tips: [
          r`Dire où sert chaque hypothèse : la caractéristique $2$ donne gratuitement $c(\alpha^2) = c(\alpha^4) = 0$, l'ordre de $\alpha$ donne des $x_i$ distincts.`,
          r`Savoir calculer à la main dans $\mathbb{F}_{16}$ : par exemple $\alpha^5 = \alpha^2 + \alpha$ et $\alpha^{-1} = \alpha^3 + 1$.`,
          r`Question naturelle : ce code est-il parfait ? Non, car $2^7 \times 121 = 15\,488 < 2^{15} = 32\,768$.`
        ]
      },
      {
        title: r`Combien coûte une clé RSA, et combien coûte une attaque ?`,
        lessons: agregLecons([120, 121, 142], []),
        statement: r`**Question.** Un site doit chiffrer des messages avec des clés de $N$ bits. Quel travail cela demande-t-il, et que devient ce travail si l'on double $N$ pour plus de sécurité ?
• **(a) Lamé.** Soit $a > b \geq 1$ deux entiers. Si l'algorithme d'Euclide appliqué à $(a, b)$ effectue $n$ divisions, alors $b \geq F_{n+1}$, où $F_1 = F_2 = 1$ et $F_{k+2} = F_{k+1} + F_k$. Donc $n \leq 1 + \log_\varphi b$, avec $\varphi = \frac{1 + \sqrt 5}{2}$.
• **(b) Euclide étendu.** Avec $q_i$ le quotient de $r_{i-1}$ par $r_i$, les suites $(u_0, u_1) = (1, 0)$, $(v_0, v_1) = (0, 1)$, $u_{i+1} = u_{i-1} - q_iu_i$, $v_{i+1} = v_{i-1} - q_iv_i$ vérifient $r_i = au_i + bv_i$. Si $a \wedge b = 1$, on obtient l'inverse de $b$ modulo $a$ en même temps que le PGCD.
• **(c) RSA.** Soit $p \neq q$ deux nombres premiers, $n = pq$, et $e, d \geq 1$ tels que $ed \equiv 1 \pmod{(p-1)(q-1)}$. Alors $m^{ed} \equiv m \pmod n$ pour tout $m \in \mathbb{Z}$.
• **(d) Coût.** Pour $n$ de $N$ bits, le calcul de $d$ demande $O(N)$ divisions, et chaque chiffrement ou déchiffrement au plus $2N$ multiplications modulo $n$.`,
        proof: r`:::idee
Les restes de l'algorithme d'Euclide décroissent au moins aussi vite que la suite de Fibonacci lue à l'envers : le nombre de divisions est donc proportionnel au nombre de chiffres. Tous les calculs d'une clé se ramènent à cet algorithme et à l'exponentiation rapide.
:::

**Étape 1 : théorème de Lamé (point a).** Notons $r_0 = a$, $r_1 = b$, et $r_{i-1} = q_ir_i + r_{i+1}$ avec $0 \leq r_{i+1} < r_i$, jusqu'à $r_n \geq 1$ et $r_{n+1} = 0$ : c'est l'algorithme avec $n$ divisions. Comme $r_{i-1} > r_i$ pour tout $i \in \{1, \dots, n\}$, chaque quotient $q_i$ est au moins $1$, donc
$$r_{i-1} \geq r_i + r_{i+1}.$$
De plus, $r_n \geq 1 = F_2$ et $r_{n-1} \geq 2 = F_3$, car $r_{n-1} > r_n \geq 1$. Par récurrence descendante, $r_{n-k} \geq F_{k+2}$ pour $0 \leq k \leq n$. Pour $k = n - 1$, $b = r_1 \geq F_{n+1}$.
Montrons que $F_{k+1} \geq \varphi^{k-1}$ pour $k \geq 1$ : $F_2 = 1 = \varphi^0$, $F_3 = 2 \geq \varphi$, et si l'inégalité est vraie aux rangs $k$ et $k + 1$, alors $F_{k+3} = F_{k+2} + F_{k+1} \geq \varphi^k + \varphi^{k-1} = \varphi^{k-1}(\varphi + 1) = \varphi^{k+1}$. Donc $b \geq \varphi^{n-1}$, et $n \leq 1 + \log_\varphi b$.

**Étape 2 : l'invariant d'Euclide étendu (point b).** La relation est vraie pour $i = 0$ et $i = 1$. Si elle l'est aux rangs $i - 1$ et $i$, alors $r_{i+1} = r_{i-1} - q_ir_i = a(u_{i-1} - q_iu_i) + b(v_{i-1} - q_iv_i) = au_{i+1} + bv_{i+1}$. Si $a \wedge b = 1$, le dernier reste non nul est $r_n = 1$, donc $bv_n \equiv 1 \pmod a$.

**Étape 3 : le déchiffrement redonne le message (point c).** Écrivons $ed = 1 + k(p-1)(q-1)$ avec $k \in \mathbb{N}$. Si $p$ ne divise pas $m$, le petit théorème de Fermat donne $m^{p-1} \equiv 1 \pmod p$, donc $m^{ed} = m \cdot (m^{p-1})^{k(q-1)} \equiv m \pmod p$. Si $p$ divise $m$, les deux membres sont nuls modulo $p$, car $ed \geq 1$. Dans tous les cas, $p$ divise $m^{ed} - m$. De même, $q$ divise $m^{ed} - m$. Comme $p$ et $q$ sont premiers et distincts, $pq$ divise $m^{ed} - m$.

**Étape 4 : bilan des coûts (point d).** D'après (a), avec $b \leq 2^N$, le nombre de divisions est au plus $1 + \frac{N}{\log_2\varphi} \leq 1 + 1{,}45N$. L'exponentiation rapide d'exposant inférieur à $2^N$ fait au plus $N$ élévations au carré et $N$ autres produits. $\blacksquare$

**Illustration.** On compte les opérations au lieu de mesurer un temps, qui dépendrait de la machine.@CODE@

| Taille $N$ | Divisions (Euclide étendu) | Produits (déchiffrement) | Attaque naïve |
| :---: | :---: | :---: | :---: |
| $128$ | $71$ | $199$ | $2^{64}$ |
| $256$ | $155$ | $380$ | $2^{128}$ |
| $512$ | $303$ | $765$ | $2^{256}$ |
| $1024$ | $576$ | $1540$ | $2^{512}$ |
| $2048$ | $1185$ | $3043$ | $2^{1024}$ |

La dernière colonne est l'ordre de grandeur du nombre de divisions nécessaires pour trouver un facteur de $n$ en essayant tous les entiers jusqu'à $\sqrt n$.

**Retour à la question.** Quand $N$ double, le nombre d'opérations double. Chaque produit de nombres de $N$ bits coûte $O(N^2)$ par la méthode scolaire : le déchiffrement coûte $O(N^3)$, et il est multiplié par $8$. L'attaque naïve, elle, est **élevée au carré**. C'est cet écart entre un coût polynomial et un coût exponentiel qui rend le procédé utilisable.
**Critique.** Il existe des attaques bien meilleures que les divisions successives, de coût intermédiaire entre polynomial et exponentiel : une clé de $512$ bits est déjà à la portée des attaquants, et on recommande au moins $2048$ bits. En pratique, on choisit $e = 65\,537$, premier et d'écriture binaire presque vide : le chiffrement ne demande que $17$ multiplications. Enfin, RSA est trop lent pour de longs messages : on s'en sert pour transmettre une clé secrète, employée ensuite par un procédé plus rapide.`
          .replace('@CODE@', PY(
            'import random',
            'from math import gcd',
            '',
            'random.seed(2027)                           # résultats reproductibles',
            "compteur = {'divisions': 0, 'produits': 0}",
            '',
            'def inverse(b, a):                          # Euclide étendu, sans remontée',
            '    r0, r1, v0, v1 = a, b, 0, 1             # invariant : r_i = b * v_i modulo a',
            '    while r1:',
            '        q = r0 // r1',
            '        r0, r1, v0, v1 = r1, r0 - q * r1, v1, v0 - q * v1',
            "        compteur['divisions'] += 1",
            '    return v0 % a                           # r0 vaut 1 si b est premier avec a',
            '',
            'def puissance(x, e, n):                     # exponentiation rapide',
            '    y = 1',
            '    while e:',
            '        if e & 1:',
            '            y = y * x % n',
            "            compteur['produits'] += 1",
            '        x, e = x * x % n, e >> 1',
            "        compteur['produits'] += 1",
            '    return y',
            '',
            'def nombre_premier(bits):                   # test de Fermat, dix bases au hasard',
            '    while True:',
            '        p = random.getrandbits(bits) | (3 << (bits - 2)) | 1',
            '        if all(pow(random.randrange(2, p - 1), p - 1, p) == 1 for _ in range(10)):',
            '            return p',
            '',
            'for N in (128, 256, 512, 1024, 2048):',
            '    p, q = nombre_premier(N // 2), nombre_premier(N // 2)',
            '    n, phi = p * q, (p - 1) * (q - 1)',
            '    e = random.randrange(3, phi, 2)         # exposant quelconque, pour le comptage',
            '    while gcd(e, phi) > 1:',
            '        e = random.randrange(3, phi, 2)',
            '    compteur.update(divisions=0, produits=0)',
            '    d, message = inverse(e, phi), random.randrange(n)',
            '    assert puissance(pow(message, e, n), d, n) == message',
            '    print(N, compteur)')),
        tips: [
          r`Présenter l'algorithme d'Euclide étendu sous forme de tableau, et non par une remontée des divisions.`,
          r`Au point (c), traiter le cas où $m$ n'est pas premier avec $n$ : c'est l'oubli classique. Et préciser où sert $p \neq q$.`,
          r`Bien dire ce que l'on compte : divisions dans $\mathbb{Z}$, multiplications dans $\mathbb{Z}/n\mathbb{Z}$, puis opérations sur les bits.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Le corps $\mathbb{F}_9$ est isomorphe à l'anneau $\mathbb{Z}/9\mathbb{Z}$.`, v: false, a: r`Dans $\mathbb{Z}/9\mathbb{Z}$, $3 \times 3 = 0$ avec $3 \neq 0$ : ce n'est pas un corps. On construit $\mathbb{F}_9 = \mathbb{F}_3[X]/(X^2 + 1)$, car $X^2 + 1$ n'a pas de racine dans $\mathbb{F}_3$. Son groupe additif est isomorphe à $(\mathbb{Z}/3\mathbb{Z})^2$, sans élément d'ordre $9$.` },
      { q: r`Un code de distance minimale $d$ permet de corriger $\left\lfloor\frac{d-1}{2}\right\rfloor$ erreurs.`, v: true, a: r`Soit $t = \lfloor\frac{d-1}{2}\rfloor$, $c$ le mot émis et $y$ le mot reçu, à distance au plus $t$ de $c$. Si $c'$ était un autre mot du code à distance au plus $t$ de $y$, l'inégalité triangulaire donnerait $d(c, c') \leq 2t \leq d - 1$ : c'est impossible. Donc $c$ est l'unique mot du code le plus proche de $y$.` },
      { q: r`Si $2^{n-1} \equiv 1 \pmod n$ avec $n \geq 3$ impair, alors $n$ est premier.`, v: false, a: r`$341 = 11 \times 31$ et $2^{10} = 1024 = 3 \times 341 + 1$, donc $2^{340} = (2^{10})^{34} \equiv 1 \pmod{341}$. La congruence est nécessaire, pas suffisante.` },
      { q: r`Pour multiplier deux polynômes de degré $1$ à coefficients dans un corps, il faut au moins quatre multiplications dans ce corps.`, v: false, a: r`Trois suffisent (Karatsuba) : avec $u = a_0b_0$, $v = a_1b_1$ et $w = (a_0 + a_1)(b_0 + b_1)$, on a $(a_0 + a_1X)(b_0 + b_1X) = u + (w - u - v)X + vX^2$. Les additions sont plus nombreuses, mais elles coûtent moins cher quand les coefficients sont eux-mêmes de grands polynômes ou de grands entiers.` },
      { q: r`L'application $x \mapsto x^p$ est un automorphisme du corps $\mathbb{F}_{p^n}$, linéaire sur $\mathbb{F}_p$.`, v: true, a: r`$(xy)^p = x^py^p$, et $(x + y)^p = x^p + y^p$ car $p$ divise $\binom{p}{k}$ pour $0 < k < p$. Ce morphisme de corps est injectif, donc bijectif puisque le corps est fini. Pour $\lambda \in \mathbb{F}_p$, $\lambda^p = \lambda$ : l'application est $\mathbb{F}_p$-linéaire.` },
      { q: r`Soit $A, B \in \mathbb{Z}[X]$ unitaires non constants, sans racine complexe commune. Alors il n'existe qu'un nombre fini de nombres premiers $p$ pour lesquels les réductions de $A$ et $B$ modulo $p$ ont une racine commune dans une extension de $\mathbb{F}_p$.`, v: true, a: r`$\operatorname{Res}(A, B)$ est un entier non nul. Comme $A$ et $B$ sont unitaires, leurs réductions gardent les mêmes degrés, et leur résultant est la réduction de $\operatorname{Res}(A, B)$ modulo $p$. Il est nul si et seulement si $p$ divise cet entier non nul : cela n'arrive que pour un nombre fini de $p$.` },
      { q: r`Il existe un code binaire linéaire de longueur $7$, de dimension $5$ et de distance minimale $3$.`, v: false, a: r`Un tel code corrigerait une erreur. Les $2^5$ boules de rayon $1$ centrées aux mots du code seraient disjointes, avec $1 + 7 = 8$ éléments chacune. Or $2^5 \times 8 = 256 > 2^7 = 128$. La dimension maximale est $4$, atteinte par le code de Hamming.` }
    ],
    traps: [
      r`Donner un coût sans dire quelles opérations on compte ni dans quel anneau. « Exponentiation rapide en $O(\log n)$ » compte des multiplications, pas des opérations sur les chiffres.`,
      r`Obtenir une relation de Bézout par une longue remontée des divisions, alors que l'algorithme d'Euclide **étendu** la donne au fur et à mesure.`,
      r`N'avoir que $\mathbb{Z}/p\mathbb{Z}$ comme exemple de corps fini, ou confondre $\mathbb{F}_{p^n}$ avec $\mathbb{Z}/p^n\mathbb{Z}$.`,
      r`Oublier la condition sur les coefficients dominants quand on spécialise un résultant, ou oublier que la racine commune peut être hors du corps de départ.`,
      r`Exposer tout le système RSA sur un texte qui n'en parle pas : une comparaison de coûts en une phrase suffit.`
    ],
    juryQuestions: [
      { q: r`Comment calculer un inverse dans $\mathbb{F}_8 = \mathbb{F}_2[X]/(X^3 + X + 1)$ ? Donner celui de $\alpha^2 + 1$.`, a: r`On applique l'algorithme d'Euclide étendu à $X^3 + X + 1$ et $X^2 + 1$. Ici, $X^3 + X + 1 = X(X^2 + 1) + 1$, donc $X(X^2 + 1) \equiv 1$ (en caractéristique $2$) : l'inverse de $\alpha^2 + 1$ est $\alpha$. Autre méthode : $x^{-1} = x^{6}$, puisque le groupe multiplicatif est d'ordre $7$.` },
      { q: r`Que signifie concrètement le rapport $\frac{k}{n}$ d'un code ?`, a: r`C'est la proportion de symboles qui portent de l'information : pour transmettre $k$ symboles utiles, on en émet $n$. Avec un rendement $\frac{4}{7}$, l'émission dure $\frac{7}{4}$ fois plus longtemps. On compare donc deux codes en regardant à la fois le rendement et le nombre d'erreurs corrigées par bloc, rapporté à la longueur.` },
      { q: r`Pourquoi le test de Fermat ne suffit-il pas à certifier qu'un nombre est premier ?`, a: r`Parce que certains nombres composés le réussissent. Pour $n$ composé qui n'est pas de Carmichael, au moins la moitié des bases le démasquent, et $k$ essais indépendants laissent passer $n$ avec une probabilité au plus $2^{-k}$. Mais pour un nombre de Carmichael, seules les bases non premières avec $n$ le révèlent, et elles sont rares si les facteurs premiers de $n$ sont grands. Des tests plus fins évitent ce défaut.` },
      { q: r`Comment trouver un polynôme annulateur de $\sqrt 2 + \sqrt 3$ avec un résultant ?`, a: r`Le nombre $z = \sqrt 2 + \sqrt 3$ est tel que $Y^2 - 2$ et $(z - Y)^2 - 3$ aient la racine commune $\sqrt 2$. Donc $z$ est racine de $R(X) = \operatorname{Res}_Y(Y^2 - 2, (X - Y)^2 - 3) = X^4 - 10X^2 + 1$. La méthode est générale : elle montre que la somme de deux nombres algébriques est algébrique, et donne un polynôme explicite.` },
      { q: r`Pourquoi préfère-t-on parfois calculer un déterminant entier modulo plusieurs nombres premiers ?`, a: r`Le pivot sur $\mathbb{Q}$ fait apparaître des fractions énormes. Modulo $p$, toutes les opérations portent sur des nombres de taille fixe. L'inégalité de Hadamard fournit une borne $M$ sur $|\det A|$ : dès que le produit des nombres premiers choisis dépasse $2M$, le théorème chinois détermine le résultat. Les calculs modulo chaque nombre premier sont indépendants, donc parallélisables.` },
      { q: r`Quel est le lien entre l'interpolation de Lagrange et le théorème chinois ?`, a: r`C'est le même énoncé dans $\mathbb{Z}$ et dans $K[X]$ : pour des $x_i$ distincts, les $X - x_i$ sont premiers entre eux deux à deux, donc $K[X]/\prod(X - x_i) \cong \prod K[X]/(X - x_i) \cong K^n$, et l'isomorphisme est $P \mapsto (P(x_1), \dots, P(x_n))$. Interpoler, c'est calculer l'isomorphisme réciproque.` }
    ],
    recap: [
      r`Trois questions : est-ce calculable, par quelle méthode, à quel coût (quelle opération, dans quel anneau) ?`,
      r`Euclide étendu : invariant $r_i = au_i + bv_i$, au plus $1 + \log_\varphi b$ divisions. Exponentiation rapide : au plus $2\lfloor\log_2n\rfloor$ produits.`,
      r`Produits : $O(n^2)$ scolaire, $O(n^{\log_23})$ Karatsuba, $O(n\log n)$ par transformée de Fourier rapide.`,
      r`RSA : $n = pq$, $ed \equiv 1 \pmod{\varphi(n)}$, $m^{ed} \equiv m \pmod n$ pour tout $m$.`,
      r`$\mathbb{F}_{p^n} = \mathbb{F}_p[X]/(P)$ avec $P$ irréductible de degré $n$ ; $\mathbb{F}_q^\times$ est cyclique. Ce n'est pas $\mathbb{Z}/p^n\mathbb{Z}$.`,
      r`Code $[n, k, d]_q$ : corrige $\lfloor\frac{d-1}{2}\rfloor$ erreurs ; Singleton $k + d \leq n + 1$ ; $d$ se lit sur les colonnes de $H$.`,
      r`Syndrome : $Hy^{\mathsf T}$ ne dépend que de l'erreur.`,
      r`$\operatorname{Res}(A, B) = 0$ si et seulement s'il y a une racine commune dans une clôture algébrique. Surveiller les coefficients dominants.`
    ],
    flashcards: [
      { q: r`Coût de l'algorithme d'Euclide sur des entiers de $N$ bits ?`, a: r`$O(N)$ divisions (Lamé), et $O(N^2)$ opérations sur les bits au total.` },
      { q: r`Nombre de multiplications pour calculer $x^n$ par exponentiation rapide ?`, a: r`Au plus $2\lfloor\log_2n\rfloor$, dans l'anneau où vit $x$.` },
      { q: r`Comment construire un corps à $p^n$ éléments ?`, a: r`$\mathbb{F}_p[X]/(P)$, avec $P \in \mathbb{F}_p[X]$ irréductible de degré $n$.` },
      { q: r`Borne de Singleton et borne de Hamming pour un code $[n, k, d]_q$ ?`, a: r`$k + d \leq n + 1$, et $q^k\sum_{i=0}^t\binom{n}{i}(q-1)^i \leq q^n$ avec $t = \lfloor\frac{d-1}{2}\rfloor$.` },
      { q: r`Paramètres des codes de Hamming binaires ?`, a: r`$[2^s - 1,\ 2^s - 1 - s,\ 3]$ pour $s \geq 2$ : ils corrigent une erreur et sont parfaits.` },
      { q: r`Quand $\operatorname{Res}(A, B)$ est-il nul ?`, a: r`Si et seulement si $A$ et $B$ (non constants, sur un corps) ont un facteur commun non constant, soit une racine commune dans une clôture algébrique.` },
      { q: r`Formule du résultant par les racines ?`, a: r`Si $A = a_m\prod_i(X - \alpha_i)$ et $\deg B = n$, $\operatorname{Res}(A, B) = a_m^n\prod_iB(\alpha_i)$.` },
      { q: r`Quand $\mathbb{F}_p$ contient-il une racine primitive $N$-ième de l'unité ?`, a: r`Si et seulement si $N$ divise $p - 1$, car $\mathbb{F}_p^\times$ est cyclique d'ordre $p - 1$.` },
      { q: r`Où sont les racines complexes de $a_nX^n + \cdots + a_0$ ($a_n \neq 0$) ?`, a: r`Dans le disque $|z| \leq 1 + \max_{i<n}\left|\dfrac{a_i}{a_n}\right|$.` }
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
    X(1, 1, 'Compter les éléments inversibles', 'Calculer dans les entiers modulaires',
      r`Combien d'éléments inversibles l'anneau $\mathbb{Z}/77\mathbb{Z}$ contient-il ?`, '60',
      r`$77$ est le produit de deux nombres premiers distincts.`,
      r`$\varphi(pq) = (p - 1)(q - 1)$.`,
      r`$77 = 7 \times 11$, donc $\varphi(77) = 6 \times 10 =$ **60**. C'est l'entier modulo lequel on inverse l'exposant public dans RSA avec $n = 77$.`),
    X(2, 1, 'Rendement d\'un code de Hamming', 'Étudier un code correcteur linéaire',
      r`Quel est le rendement du code de Hamming binaire de longueur $15$ ? Donnez une fraction irréductible.`, '11/15',
      r`Combien de lignes sa matrice de contrôle possède-t-elle ?`,
      r`Les colonnes de $H$ sont les $15$ vecteurs non nuls de $\mathbb{F}_2^4$, et $k = n - 4$.`,
      r`$15 = 2^4 - 1$, donc $H$ a $4$ lignes et rang $4$. La dimension est $k = 15 - 4 = 11$, et le rendement $\frac{k}{n} = \frac{11}{15}$ (**11/15**).`),
    Q(3, 1, 'Un corps à quatre éléments', 'Calculer dans un corps fini',
      r`Lequel de ces anneaux est un corps à quatre éléments ?`,
      [r`$\mathbb{F}_2[X]/(X^2 + X + 1)$`, r`$\mathbb{F}_2[X]/(X^2 + 1)$`, r`$\mathbb{Z}/4\mathbb{Z}$`, r`$\mathbb{F}_2 \times \mathbb{F}_2$`], 0,
      r`Un corps n'a pas de diviseur de zéro.`,
      r`Un quotient $\mathbb{F}_2[X]/(P)$ est un corps si et seulement si $P$ est irréductible.`,
      r`$X^2 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$ : de degré $2$, il est irréductible, et le quotient est un corps à $2^2 = 4$ éléments. $X^2 + 1 = (X + 1)^2$ est réductible. Dans $\mathbb{Z}/4\mathbb{Z}$, $2 \times 2 = 0$. Dans $\mathbb{F}_2 \times \mathbb{F}_2$, $(1, 0)(0, 1) = 0$.`),
    X(4, 2, 'Compter les produits de Karatsuba', 'Estimer le coût d\'un algorithme',
      r`On multiplie deux polynômes à $16$ coefficients sur un corps $K$ par l'algorithme de Karatsuba, appliqué récursivement jusqu'aux polynômes constants. Combien de multiplications dans $K$ effectue-t-on ?`, '81',
      r`Chaque découpage en deux moitiés remplace un produit de taille $n$ par trois produits de taille $\frac{n}{2}$.`,
      r`$M(2n) = 3M(n)$ et $M(1) = 1$. Combien de fois divise-t-on $16$ par $2$ ?`,
      r`$16 = 2^4$ : il y a $4$ niveaux, donc $M(16) = 3^4 =$ **81**, au lieu de $16^2 = 256$ par la méthode scolaire.`),
    X(5, 2, 'Compter des polynômes irréductibles', 'Calculer dans un corps fini',
      r`Combien y a-t-il de polynômes unitaires irréductibles de degré $3$ dans $\mathbb{F}_5[X]$ ?`, '40',
      r`Utilisez la factorisation de $X^{5^3} - X$ dans $\mathbb{F}_5[X]$.`,
      r`$X^{125} - X$ est le produit des polynômes unitaires irréductibles de degré $1$ ou $3$.`,
      r`$X^{125} - X$ est le produit de tous les polynômes unitaires irréductibles de degré divisant $3$. Il y en a $5$ de degré $1$ et $N$ de degré $3$ : $125 = 5 + 3N$, donc $N =$ **40**. Sur les $125$ polynômes unitaires de degré $3$, environ un sur trois est irréductible.`),
    Q(6, 2, 'D\'une paramétrisation à une équation', 'Éliminer une variable à l\'aide d\'un résultant',
      r`Une courbe est paramétrée par $x = t^2 + t$, $y = t^2 - t$, $t \in \mathbb{R}$. Quelle équation obtient-on en éliminant $t$ ?`,
      [r`$(x - y)^2 = 2(x + y)$`, r`$(x - y)^2 = x + y$`, r`$(x + y)^2 = 2(x - y)$`, r`$x^2 - y^2 = 4xy$`], 0,
      r`Exprimez $x + y$ et $x - y$ en fonction de $t$.`,
      r`$x - y = 2t$ et $x + y = 2t^2$.`,
      r`$x - y = 2t$, donc $(x - y)^2 = 4t^2 = 2(x + y)$. C'est une parabole. Le résultant $\operatorname{Res}_T(T^2 + T - x, T^2 - T - y)$ vaut $(x - y)^2 - 2(x + y)$ : il conduit à la même équation.`),
    X(7, 3, 'Racine double et discriminant', 'Éliminer une variable à l\'aide d\'un résultant',
      r`Pour quelle valeur strictement positive de $c$ le polynôme $X^3 - 3X + c$ a-t-il une racine double dans $\mathbb{C}$ ?`, '2',
      r`Le polynôme et sa dérivée doivent avoir une racine commune.`,
      r`Le discriminant de $X^3 + pX + q$ est $-4p^3 - 27q^2$.`,
      r`Avec $p = -3$ et $q = c$, le discriminant est $108 - 27c^2$, nul si et seulement si $c^2 = 4$. La valeur positive est **2** : $X^3 - 3X + 2 = (X - 1)^2(X + 2)$. Contrôle direct : les racines de la dérivée sont $\pm 1$, et $1 - 3 + c = 0$ donne $c = 2$.`),
    X(8, 3, 'Dimension autorisée par la borne de Hamming', 'Étudier un code correcteur linéaire',
      r`Un code binaire linéaire de longueur $15$ corrige deux erreurs. Quelle est la plus grande dimension $k$ compatible avec la borne de Hamming ?`, '8',
      r`Comptez les mots à distance au plus $2$ d'un mot donné.`,
      r`Une boule de rayon $2$ contient $1 + 15 + \binom{15}{2}$ mots.`,
      r`La boule contient $1 + 15 + 105 = 121$ mots. Il faut $2^k \times 121 \leq 2^{15}$, soit $2^k \leq 270{,}8$, donc $k \leq$ **8**. La borne n'assure pas l'existence d'un tel code : la construction classique avec $\mathbb{F}_{16}$ donne $k = 7$.`),
    X(9, 3, 'Générateurs du groupe multiplicatif', 'Calculer dans un corps fini',
      r`Combien d'éléments de $\mathbb{F}_{16}^\times$ engendrent ce groupe ?`, '8',
      r`Quelle est la structure du groupe multiplicatif d'un corps fini ?`,
      r`Un groupe cyclique d'ordre $m$ a $\varphi(m)$ générateurs.`,
      r`$\mathbb{F}_{16}^\times$ est cyclique d'ordre $15$. Il a $\varphi(15) = 2 \times 4 =$ **8** générateurs. Les autres éléments ont pour ordre $1$, $3$ ou $5$.`),
    X(10, 4, 'Bases trompeuses pour le test de Fermat', 'Tester la primalité',
      r`Combien d'éléments $a$ de $(\mathbb{Z}/15\mathbb{Z})^\times$ vérifient $a^{14} = 1$ ?`, '4',
      r`Utilisez l'isomorphisme $(\mathbb{Z}/15\mathbb{Z})^\times \cong \mathbb{F}_3^\times \times \mathbb{F}_5^\times$.`,
      r`Dans un groupe cyclique d'ordre $m$, l'équation $x^k = 1$ a $\operatorname{pgcd}(k, m)$ solutions.`,
      r`$\mathbb{F}_3^\times$ est cyclique d'ordre $2$ : $\operatorname{pgcd}(14, 2) = 2$ solutions. $\mathbb{F}_5^\times$ est cyclique d'ordre $4$ : $\operatorname{pgcd}(14, 4) = 2$ solutions. Au total $2 \times 2 =$ **4** : ce sont $1, 4, 11, 14$. Sur les $8$ bases possibles, la moitié révèlent que $15$ est composé.`),
    X(11, 4, 'Somme symétrique sans calculer les points', 'Éliminer une variable à l\'aide d\'un résultant',
      r`Les courbes d'équations $x^2 + y^2 = 7$ et $xy = 3$ ont quatre points communs dans $\mathbb{C}^2$, d'abscisses distinctes $x_1, x_2, x_3, x_4$. Calculez $x_1^4 + x_2^4 + x_3^4 + x_4^4$.`, '62',
      r`Éliminez $y$ : de quel polynôme les $x_i$ sont-ils les racines ?`,
      r`$R(X) = X^4 - 7X^2 + 9$. Posez $u = x^2$.`,
      r`$x \neq 0$ car $xy = 3$, donc $y = \frac{3}{x}$ et $x^4 - 7x^2 + 9 = 0$. Les valeurs $u = x^2$ sont les deux racines $u_1, u_2$ de $U^2 - 7U + 9$, distinctes et non nulles, et chacune est le carré de deux abscisses. La somme cherchée est $2(u_1^2 + u_2^2) = 2(7^2 - 2 \times 9) = 2 \times 31 =$ **62**.`),
    Q(12, 4, 'Comparer chiffrement et attaque', 'Estimer le coût d\'un algorithme',
      r`On augmente la taille d'une clé RSA de $N$ à $2N$ bits, avec des produits calculés par la méthode scolaire. Comment évoluent à peu près le temps de déchiffrement et le nombre de divisions de l'attaque naïve, qui essaie tous les facteurs jusqu'à $\sqrt n$ ?`,
      [r`Le temps est multiplié par $8$ ; l'attaque passe de $2^{N/2}$ à $2^N$ divisions`, r`Le temps est multiplié par $2$ ; l'attaque passe de $2^{N/2}$ à $2^N$ divisions`, r`Le temps est multiplié par $8$ ; l'attaque demande deux fois plus de divisions`, r`Le temps est élevé au carré ; l'attaque demande huit fois plus de divisions`], 0,
      r`Séparez le nombre de multiplications modulo $n$ et le coût de chacune.`,
      r`Le déchiffrement fait $O(N)$ produits de nombres de $N$ bits. L'attaque va jusqu'à $\sqrt n \approx 2^{N/2}$.`,
      r`Le nombre de produits double et chaque produit coûte quatre fois plus : le temps est multiplié par $8$, car le coût total est en $O(N^3)$. L'attaque naïve essaie environ $\sqrt n$ diviseurs : on passe de $2^{N/2}$ à $2^N$, c'est-à-dire au carré du nombre précédent.`)
  ];

  // ----- Textes de modélisation (courts et originaux), avec questions et corrigé -----
  const DS = [
    {
      id: 'agreg-25-ds-01', title: 'Texte : un numéro de dossier impossible à mal recopier ?', difficulty: 2, points: 6,
      statement: r`**Le texte.** Une administration identifie ses dossiers par un entier $N$ d'au plus neuf chiffres, saisi à la main. Pour repérer les fautes de frappe, on ajoute deux chiffres de contrôle $K$, avec $0 \leq K \leq 96$, choisis pour que le numéro complet $M = 100N + K$ soit un multiple de $97$. Le logiciel refuse tout numéro qui n'est pas multiple de $97$. Les erreurs les plus fréquentes sont la modification d'un seul chiffre et l'échange de deux chiffres voisins. On écrit toujours $M$ avec onze chiffres, en complétant par des zéros à gauche.

1. Montrer que $K$ existe et est unique. Le calculer pour $N = 314\,159\,265$.
2. Montrer que toute modification d'un seul chiffre est détectée.
3. Montrer que tout échange de deux chiffres distincts, voisins ou non, est détecté. On calculera les restes modulo $97$ des puissances $10^1, \dots, 10^{10}$.
4. Que se passerait-il si l'on remplaçait $97$ par $9$ ? par $11$ ?
5. Un numéro refusé peut-il toujours être corrigé automatiquement, si l'on sait qu'un seul chiffre est faux ? On pourra comparer les dossiers $290$ et $291$.
6. On saisit onze chiffres au hasard, uniformément. Avec quelle probabilité le numéro est-il un numéro complet valide ? Commenter le choix de l'administration.`,
      solution: r`**1.** La condition est $K \equiv -100N \pmod{97}$. Parmi les $97$ entiers de $0$ à $96$, un seul est congru à $-100N$ modulo $97$. Pour $N = 314\,159\,265$ : $100 \equiv 3$, et $N \equiv 30 \pmod{97}$ (car $N = 97 \times 3\,238\,755 + 30$), donc $-100N \equiv -90 \equiv 7$. La clé est $07$ et le numéro complet $314\,159\,265\,07$.

**2.** Modifier le chiffre de rang $i$ (à partir de $0$ pour les unités) change $M$ de $a \cdot 10^i$, avec $1 \leq |a| \leq 9$. Le nombre premier $97$ ne divise ni $10^i$, ni $a$ : d'après le lemme d'Euclide, il ne divise pas leur produit. Donc $M + a \cdot 10^i$ n'est pas multiple de $97$, et l'erreur est détectée.

**3.** Échanger les chiffres $c \neq c'$ de rangs $i < j$ change $M$ de $\pm(c - c')(10^j - 10^i) = \pm(c - c')10^i(10^{j-i} - 1)$. Comme $1 \leq |c - c'| \leq 9$, ce nombre est multiple de $97$ si et seulement si $10^{j-i} \equiv 1 \pmod{97}$, avec $1 \leq j - i \leq 10$. Or les restes de $10^1, \dots, 10^{10}$ sont
$$10,\ 3,\ 30,\ 9,\ 90,\ 27,\ 76,\ 81,\ 34,\ 49.$$
Aucun ne vaut $1$ : tout échange est détecté. (En fait, $10$ est d'ordre $96$ modulo $97$ : le résultat resterait vrai jusqu'à $96$ chiffres.)

**4.** *Modulo $9$* : $10 \equiv 1$, donc $M$ est congru à la somme de ses chiffres. Aucun échange n'est détecté, ni le remplacement d'un $0$ par un $9$. *Modulo $11$* : $10 \equiv -1$. Une modification d'un seul chiffre est détectée, car $11$ ne divise pas $a$ si $1 \leq |a| \leq 9$. Un échange de chiffres voisins aussi, car $10^1 - 1 = 9$ est premier avec $11$. Mais $10^2 \equiv 1$ : un échange de deux chiffres séparés par un seul autre n'est jamais détecté.
Un programme le confirme, en testant toutes les altérations de ce type sur $2000$ numéros tirés au hasard.` + PY(
        'import random',
        '',
        'random.seed(5)',
        '',
        'def ratees(m, alterations, essais=2000):    # part (%) des altérations non détectées',
        '    manquees = total = 0',
        '    for _ in range(essais):',
        '        N = random.randrange(10**9)',
        '        M = 100 * N + (-100 * N) % m        # numéro complet, multiple de m',
        "        mot = [int(z) for z in '%011d' % M]",
        '        for autre in alterations(mot):',
        '            if autre != mot:',
        '                total += 1',
        "                manquees += int(''.join(map(str, autre))) % m == 0",
        '    return 100 * manquees / total',
        '',
        'def un_chiffre(mot):',
        '    return [mot[:i] + [z] + mot[i+1:] for i in range(11) for z in range(10)]',
        '',
        'def echange(ecart):',
        '    def f(mot):',
        '        res = []',
        '        for i in range(11 - ecart):',
        '            autre = mot[:]',
        '            autre[i], autre[i + ecart] = mot[i + ecart], mot[i]',
        '            res.append(autre)',
        '        return res',
        '    return f',
        '',
        'for m in (9, 11, 97):',
        "    print(m, ['%.1f' % ratees(m, f) for f in (un_chiffre, echange(1), echange(2))])") + r`

| Module | Un chiffre modifié | Voisins échangés | Échange à distance $2$ |
| :---: | :---: | :---: | :---: |
| $9$ | $2{,}9\,\%$ non détectés | $100\,\%$ | $100\,\%$ |
| $11$ | $0\,\%$ | $0\,\%$ | $100\,\%$ |
| $97$ | $0\,\%$ | $0\,\%$ | $0\,\%$ |

**5.** Non. Pour $N = 290$, $100N = 29\,000 = 97 \times 298 + 94$, donc $K = 3$ et $M = 29\,003 = 97 \times 299$. Pour $N = 291 = 3 \times 97$, $K = 0$ et $M' = 29\,100 = 97 \times 300$. Les numéros $29003$ et $29100$ sont valides et diffèrent par deux chiffres. Si l'on reçoit $29103$, une seule faute de frappe a pu le produire à partir de l'un **ou** de l'autre : on ne peut pas trancher. Dans le vocabulaire des codes, la distance minimale est exactement $2$ : le procédé **détecte** une erreur, il n'en corrige aucune.

**6.** Il y a $10^{11}$ suites de onze chiffres, et $10^9$ numéros complets valides (un par valeur de $N$) : la probabilité est $\frac{1}{100}$. Avec deux chiffres de contrôle, il y a $100$ suffixes possibles et un seul est bon : on ne peut pas faire mieux. Le logiciel du texte est un peu moins strict : il accepte tous les multiples de $97$, même si les deux derniers chiffres forment $97$, $98$ ou $99$, soit une probabilité d'environ $\frac{1}{97}$. Il suffit d'ajouter le contrôle $K \leq 96$.
*Commentaire.* Le choix de $97$, plus grand nombre premier inférieur à $100$, est bon : redondance faible (deux chiffres sur onze) et toutes les erreurs courantes sont détectées. Mais ce n'est pas une protection contre la **fraude** : la clé est publique et chacun peut la calculer. Pour cela, il faudrait un procédé utilisant un secret.`
    },
    {
      id: 'agreg-25-ds-02', title: 'Texte : partager un secret entre plusieurs personnes', difficulty: 3, points: 8,
      statement: r`**Le texte.** Le code d'un coffre ne doit être connu d'aucun des $n$ membres d'un bureau, mais $k$ membres réunis, quels qu'ils soient, doivent pouvoir le retrouver ($2 \leq k \leq n$). Voici un procédé. On choisit un nombre premier $p > n$ et on représente le code par $s \in \mathbb{F}_p$. On tire $a_1, \dots, a_{k-1}$ dans $\mathbb{F}_p$, uniformément et indépendamment, et on pose
$$P = s + a_1X + \cdots + a_{k-1}X^{k-1} \in \mathbb{F}_p[X].$$
Le membre numéro $i$ reçoit en secret la valeur $y_i = P(i)$, pour $1 \leq i \leq n$. Puis on détruit $P$.

1. Montrer que $k$ membres, de numéros formant une partie $I$, retrouvent $s$ par la formule $s = \displaystyle\sum_{i \in I}y_i\prod_{j \in I, j \neq i}\frac{j}{j - i}$. Où sert l'hypothèse $p > n$ ?
2. Exemple : $p = 97$, $k = 3$. Les membres $1$, $2$ et $5$ apportent $22$, $25$ et $75$. Retrouver le code.
3. Soit $J$ un ensemble de $k - 1$ membres. Montrer que, pour chaque valeur possible du secret, la famille $(y_i)_{i \in J}$ suit la loi uniforme sur $\mathbb{F}_p^{k-1}$. Interpréter.
4. Quel est, en opérations dans $\mathbb{F}_p$, le coût de la fabrication des $n$ parts et celui de la reconstruction ?
5. Un membre ment sur sa part. Montrer que $k$ membres ne peuvent pas s'en apercevoir, mais que $k + 1$ membres le peuvent. Montrer que l'ensemble des $(P(1), \dots, P(n))$, pour $\deg P < k$, est un code linéaire de dimension $k$ et de distance minimale $n - k + 1$. Combien de menteurs peut-on démasquer si les $n$ membres sont réunis ?
6. Pourquoi ne pas travailler simplement avec des entiers, sans réduire modulo $p$ ? On étudiera le cas $k = 2$ et la part numéro $2$.
7. Proposer une illustration informatique et discuter les limites du procédé.`,
      solution: r`**1.** Les éléments $i \in I$ sont distincts dans $\mathbb{F}_p$, car $1 \leq i \leq n < p$. $P$ est de degré au plus $k - 1$ et ses valeurs sont connues en $k$ points distincts : c'est le polynôme d'interpolation de Lagrange, $P = \sum_{i \in I}y_i\prod_{j \neq i}\frac{X - j}{i - j}$. On évalue en $0$ : $\frac{0 - j}{i - j} = \frac{j}{j - i}$. L'hypothèse $p > n$ assure que les points sont distincts, et aussi qu'aucun membre n'a le numéro $0$ modulo $p$, dont la part serait le secret lui-même.

**2.** Coefficient de $y_1$ : $\frac{2}{1} \times \frac{5}{4} = \frac{10}{4}$. Coefficient de $y_2$ : $\frac{1}{-1} \times \frac{5}{3} = -\frac{5}{3}$. Coefficient de $y_5$ : $\frac{1}{-4} \times \frac{2}{-3} = \frac{1}{6}$. Modulo $97$, $4^{-1} = 73$, $3^{-1} = 65$ et $6^{-1} = 81$. Les coefficients sont donc $730 \equiv 51$, $-325 \equiv 63$ et $81$ (leur somme est $195 \equiv 1$, ce que l'on attend en prenant $P$ constant). Alors
$$s = 51 \times 22 + 63 \times 25 + 81 \times 75 = 1122 + 1575 + 6075 = 8772 \equiv 42 \pmod{97}.$$
Le code est $42$.

**3.** Fixons $s$. L'application $(a_1, \dots, a_{k-1}) \mapsto (P(i))_{i \in J}$, de $\mathbb{F}_p^{k-1}$ dans lui-même, est bijective : pour $(z_i)_{i \in J}$ donné, il existe un unique polynôme de degré au plus $k - 1$ qui vaut $s$ en $0$ et $z_i$ en $i$ pour $i \in J$, puisque ces $k$ points sont distincts. L'image de la loi uniforme par une bijection est la loi uniforme. Ainsi la loi des $k - 1$ parts est la même, quel que soit le secret : $k - 1$ membres réunis n'apprennent **rien** sur $s$, même avec une puissance de calcul illimitée. (Pour moins de $k - 1$ membres, on complète le groupe.) C'est bien plus fort que RSA, dont la sécurité dépend de la difficulté supposée d'un calcul.

**4.** *Fabrication* : évaluer $P$ par la méthode de Horner coûte $k - 1$ multiplications et $k - 1$ additions, soit $O(nk)$ pour les $n$ parts. *Reconstruction* : chaque coefficient demande $O(k)$ multiplications et une inversion, soit $O(k^2)$ multiplications et $k$ inversions. Une inversion coûte $O((\log p)^2)$ opérations sur les bits par Euclide étendu. Tout cela est instantané.

**5.** *Avec $k$ membres* : quelles que soient les valeurs annoncées, il existe un polynôme de degré au plus $k - 1$ qui les prend. Rien ne semble anormal, et le code obtenu est faux. *Avec $k + 1$ membres dont un menteur* : les $k$ valeurs justes déterminent $P$, et la valeur annoncée par le menteur n'est pas celle de $P$ : aucun polynôme de degré au plus $k - 1$ ne passe par les $k + 1$ points. On détecte donc le mensonge, mais on ne sait pas qui a menti.
*Le code.* L'application $P \mapsto (P(1), \dots, P(n))$ est linéaire sur l'espace des polynômes de degré au plus $k - 1$. Un polynôme non nul de cet espace a au plus $k - 1$ racines, donc son image a au moins $n - k + 1 \geq 1$ coordonnées non nulles : l'application est injective, la dimension est $k$ et la distance minimale au moins $n - k + 1$. Le polynôme $\prod_{i=1}^{k-1}(X - i)$ atteint l'égalité (c'est la borne de Singleton).
Les $n$ membres réunis peuvent donc corriger $\big\lfloor\frac{n - k}{2}\big\rfloor$ réponses fausses, c'est-à-dire retrouver le code et démasquer jusqu'à $\big\lfloor\frac{n - k}{2}\big\rfloor$ menteurs.

**6.** Avec des entiers et $k = 2$, $P(2) = s + 2a_1$ a la même parité que $s$ : le membre numéro $2$ connaît la parité du code. De plus, on ne peut pas tirer uniformément un entier dans $\mathbb{Z}$ tout entier : la taille des parts donne aussi des renseignements. Dans $\mathbb{F}_p$, la multiplication par $2$ est bijective et la question 3 garantit le secret parfait.

**7.** Programme avec un nombre premier de $127$ bits, $k = 3$ et $n = 6$ :` + PY(
        'import random                               # pour un vrai secret : le module secrets',
        '',
        'p = 2**127 - 1                              # nombre premier',
        '',
        'def partage(s, k, n):',
        '    coefs = [s] + [random.randrange(p) for _ in range(k - 1)]',
        '    def P(x):                               # schéma de Horner',
        '        y = 0',
        '        for c in reversed(coefs):',
        '            y = (y * x + c) % p',
        '        return y',
        '    return [(i, P(i)) for i in range(1, n + 1)]',
        '',
        'def reconstruit(parts):                     # interpolation de Lagrange en 0',
        '    s = 0',
        '    for i, y in parts:',
        '        num = den = 1',
        '        for j, _ in parts:',
        '            if j != i:',
        '                num, den = num * j % p, den * (j - i) % p',
        '        s = (s + y * num * pow(den, -1, p)) % p',
        '    return s',
        '',
        'code = 73194052',
        'parts = partage(code, 3, 6)',
        'print(reconstruit(parts[:3]) == code, reconstruit(parts[1:6:2]) == code)',
        'print(reconstruit(parts[:2]))               # deux parts : valeur sans rapport',
        '',
        'i, y = parts[0]',
        'faux = [(i, y + 1)] + parts[1:]             # le membre 1 ment',
        'valeurs = [reconstruit([faux[a], faux[b], faux[c]])',
        '           for a in range(6) for b in range(a) for c in range(b)]',
        'print(len(set(valeurs)), valeurs.count(code))') + r`Les deux premiers tests affichent True. Avec deux parts, on obtient un nombre d'une quarantaine de chiffres en général, sans rapport avec le code. Quand le membre $1$ ment, les $20$ trios possibles donnent $11$ valeurs différentes : les $10$ trios sans lui s'accordent sur le vrai code, et les $10$ autres donnent $10$ valeurs fausses et distinctes. Un **vote majoritaire** démasque le menteur, ce qui illustre la question 5 : $\lfloor\frac{6 - 3}{2}\rfloor = 1$.
*Limites.* Il faut faire confiance à la personne qui fabrique les parts. Après une utilisation, le code est connu des présents : il faut le changer. Les nombres aléatoires doivent être imprévisibles. Enfin, le dernier à parler peut attendre les autres parts, puis calculer seul le vrai code et en annoncer un faux.`
    },
    {
      id: 'agreg-25-ds-03', title: 'Texte : multiplier de très grands nombres', difficulty: 4, points: 10,
      statement: r`**Le texte.** Pour calculer des millions de décimales d'une constante, il faut multiplier des entiers de $D$ chiffres, avec $D$ très grand. La méthode apprise à l'école demande $D^2$ produits de chiffres. Si $a = \sum_ja_j10^j$ et $b = \sum_jb_j10^j$, on considère les polynômes $A = \sum_ja_jX^j$ et $B = \sum_jb_jX^j$ : $ab = A(10)B(10)$, et il suffit de calculer $C = AB$, puis de propager les retenues. L'idée est d'évaluer $A$ et $B$ en des points bien choisis, de multiplier les valeurs, puis d'interpoler. Avec des nombres complexes, les calculs sont approchés ; on propose donc de travailler dans un corps fini.

Soit $K$ un corps, $N \geq 2$, et $\omega \in K$ d'ordre exactement $N$ dans $K^\times$. Pour $a = (a_0, \dots, a_{N-1}) \in K^N$ et $A = \sum_ja_jX^j$, on pose $\mathcal{F}_\omega(a) = \big(A(1), A(\omega), \dots, A(\omega^{N-1})\big)$.

1. Montrer que $\sum_{k=0}^{N-1}\omega^{k\ell}$ vaut $N \cdot 1_K$ si $N$ divise $\ell$ et $0$ sinon. Montrer que $N \cdot 1_K \neq 0$, et que $\mathcal{F}_\omega$ est bijective, de réciproque $\frac{1}{N}\mathcal{F}_{\omega^{-1}}$.
2. Soit $A, B \in K[X]$ tels que $\deg A + \deg B < N$. Expliquer comment calculer $AB$ avec trois transformations et $N$ multiplications dans $K$.
3. On suppose $N = 2M$ avec $M \geq 2$. On écrit $A = A_0(X^2) + XA_1(X^2)$. Montrer que $\omega^2$ est d'ordre $M$, que $\omega^M = -1$ et que, pour $0 \leq k < M$,
$$A(\omega^k) = A_0(\omega^{2k}) + \omega^kA_1(\omega^{2k}), \qquad A(\omega^{k+M}) = A_0(\omega^{2k}) - \omega^kA_1(\omega^{2k}).$$
En déduire, pour $N = 2^s$, un algorithme effectuant $\frac{N}{2}\log_2N$ multiplications par des puissances de $\omega$ (supposées déjà calculées).
4. À quelle condition $\mathbb{F}_p$ contient-il un élément d'ordre $N$ ? Vérifier que $4$ est d'ordre $4$ modulo $17$, puis calculer $21 \times 13$ par cette méthode avec $p = 17$ et $N = 4$.
5. On admet que $p = 998\,244\,353 = 119 \times 2^{23} + 1$ est premier. À quelles conditions sur $D$ peut-on multiplier ainsi deux entiers de $D$ chiffres ? Combien de multiplications dans $\mathbb{F}_p$ effectue-t-on pour $D = 2^m$, en comptant $\frac{N}{2}\log_2N$ par transformation, $N$ pour les produits terme à terme et $N$ pour la division par $N$ ?
6. Pourquoi ne pas travailler avec $p = 101$ ? Commenter une expérience numérique et discuter l'intérêt de la méthode selon la taille des nombres.`,
      solution: r`**1.** Si $N$ divise $\ell$, tous les termes valent $1$. Sinon, $\zeta = \omega^\ell \neq 1$, car $\omega$ est d'ordre exactement $N$, et $(\zeta - 1)\sum_{k=0}^{N-1}\zeta^k = \zeta^N - 1 = 0$, donc la somme est nulle.
*$N \cdot 1_K \neq 0$.* Les $N$ éléments $\omega^k$, $0 \leq k < N$, sont des racines distinctes de $X^N - 1$, de degré $N$ : ce polynôme est donc à racines simples. Sa dérivée $NX^{N-1}$ ne s'annule pas en $1$, donc $N \cdot 1_K \neq 0$.
*Inversion.* La coordonnée d'indice $j$ de $\mathcal{F}_{\omega^{-1}}(\mathcal{F}_\omega(a))$ est
$$\sum_{k=0}^{N-1}\Big(\sum_{i=0}^{N-1}a_i\omega^{ik}\Big)\omega^{-jk} = \sum_{i=0}^{N-1}a_i\sum_{k=0}^{N-1}\omega^{k(i-j)} = Na_j,$$
car $|i - j| < N$. Donc $\frac{1}{N}\mathcal{F}_{\omega^{-1}} \circ \mathcal{F}_\omega = \mathrm{id}$. En dimension finie, $\mathcal{F}_\omega$ est bijective et sa réciproque est $\frac{1}{N}\mathcal{F}_{\omega^{-1}}$.

**2.** On complète les coefficients de $A$ et $B$ par des zéros. $C = AB$ est de degré strictement inférieur à $N$, donc est représenté par un vecteur $c \in K^N$, et $C(\omega^k) = A(\omega^k)B(\omega^k)$. On calcule $\mathcal{F}_\omega(a)$ et $\mathcal{F}_\omega(b)$, on les multiplie terme à terme ($N$ multiplications), puis on applique $\frac{1}{N}\mathcal{F}_{\omega^{-1}}$.

**3.** $\omega^{2k} = 1$ si et seulement si $2M$ divise $2k$, donc si $M$ divise $k$ : $\omega^2$ est d'ordre $M$. Par ailleurs $(\omega^M)^2 = 1$ et $\omega^M \neq 1$, donc $\omega^M = -1$ dans le corps $K$. La première formule est l'évaluation de $A = A_0(X^2) + XA_1(X^2)$ en $\omega^k$. Pour la seconde, $(\omega^{k+M})^2 = \omega^{2k}$ et $\omega^{k+M} = -\omega^k$.
*Algorithme.* On calcule récursivement $\mathcal{F}_{\omega^2}(a_0, a_2, \dots)$ et $\mathcal{F}_{\omega^2}(a_1, a_3, \dots)$, de taille $M$, puis les $M$ produits $\omega^kA_1(\omega^{2k})$, $0 \leq k < M$, chacun servant deux fois. Le nombre de multiplications vérifie $T(1) = 0$ et $T(N) = 2T\big(\frac{N}{2}\big) + \frac{N}{2}$. (Pour $N = 2$, $\omega = -1$ et les formules restent vraies, avec $A_0$ et $A_1$ constants.) Donc $\frac{T(2^s)}{2^s} = \frac{T(2^{s-1})}{2^{s-1}} + \frac{1}{2}$, d'où $T(2^s) = \frac{s\,2^s}{2} = \frac{N}{2}\log_2N$.

**4.** $\mathbb{F}_p^\times$ est cyclique d'ordre $p - 1$ : il contient un élément d'ordre $N$ si et seulement si $N$ divise $p - 1$. Modulo $17$, $4^2 = 16 = -1$ et $4^4 = 1$ : $4$ est d'ordre $4$, et ses puissances sont $1, 4, 16, 13$.
$a = 21$ donne $A = 1 + 2X$, et $b = 13$ donne $B = 3 + X$. Modulo $17$ :

| $x$ | $1$ | $4$ | $16$ | $13$ |
| :--- | :---: | :---: | :---: | :---: |
| $A(x)$ | $3$ | $9$ | $16$ | $10$ |
| $B(x)$ | $4$ | $7$ | $2$ | $16$ |
| $C(x)$ | $12$ | $12$ | $15$ | $7$ |

On a $\omega^{-1} = 13$ et $\frac{1}{4} = 13$ modulo $17$. Alors $c_0 = 13(12 + 12 + 15 + 7) \equiv 13 \times 12 \equiv 3$, $c_1 = 13(12 + 12 \times 13 + 15 \times 16 + 7 \times 4) \equiv 13 \times 11 \equiv 7$, $c_2 = 13(12 + 12 \times 16 + 15 + 7 \times 16) \equiv 13 \times 8 \equiv 2$ et $c_3 = 13(12 + 12 \times 4 + 15 \times 16 + 7 \times 13) \equiv 0$. Donc $C = 3 + 7X + 2X^2$, et $C(10) = 273 = 21 \times 13$. Les vrais coefficients, $3$, $7$ et $2$, sont inférieurs à $17$ : leur reste les détermine.

**5.** Il faut un élément d'ordre $N$, où $N = 2^s$ dépasse $\deg A + \deg B$, au plus $2D - 2$ : $N \geq 2D - 1$, avec $N \leq 2^{23}$. Il faut aussi que les coefficients entiers de $C$ soient déterminés par leurs restes : ils sont compris entre $0$ et $81D$, donc $81D < p$ suffit, soit $D \leq 12\,324\,004$. La première condition est la plus contraignante : $D \leq 2^{22} = 4\,194\,304$.
Pour $D = 2^m$, on prend $N = 2^{m+1}$. Le total est $3 \times \frac{N}{2}\log_2N + 2N = 2^m\big(3(m + 1) + 4\big) = D(3\log_2D + 7)$.

**6.** Avec $p = 101$, les coefficients de $C$ peuvent dépasser $100$ dès que $D \geq 2$ (jusqu'à $162$) : on ne les retrouve pas. De plus $p - 1 = 100 = 2^2 \times 25$ limite $N$ à $4$.` + PY(
        'import random',
        '',
        'p, g = 998244353, 3                         # 3 engendre le groupe multiplicatif',
        'produits = 0',
        '',
        'def tfd(a, w):                              # len(a) = puissance de 2 = ordre de w',
        '    global produits',
        '    n = len(a)',
        '    if n == 1:',
        '        return a',
        '    pair, impair = tfd(a[::2], w * w % p), tfd(a[1::2], w * w % p)',
        '    res, z = [0] * n, 1',
        '    for k in range(n // 2):',
        '        t = z * impair[k] % p',
        '        res[k], res[k + n // 2] = (pair[k] + t) % p, (pair[k] - t) % p',
        '        z = z * w % p                       # puissances de w : non comptées',
        '        produits += 1',
        '    return res',
        '',
        'def multiplie(a, b):                        # listes de chiffres, unités en tête',
        '    global produits',
        '    N = 1',
        '    while N < len(a) + len(b) - 1:',
        '        N *= 2',
        '    w = pow(g, (p - 1) // N, p)',
        '    A = tfd(a + [0] * (N - len(a)), w)',
        '    B = tfd(b + [0] * (N - len(b)), w)',
        '    c = tfd([x * y % p for x, y in zip(A, B)], pow(w, -1, p))',
        '    produits += 2 * N',
        '    return [x * pow(N, -1, p) % p for x in c]',
        '',
        'def valeur(chiffres):                       # Horner en 10 : les retenues se font ici',
        '    v = 0',
        '    for c in reversed(chiffres):',
        '        v = 10 * v + c',
        '    return v',
        '',
        'for D in (64, 1024, 16384):',
        '    a = [random.randrange(10) for _ in range(D)]',
        '    b = [random.randrange(10) for _ in range(D)]',
        '    produits = 0',
        '    juste = valeur(multiplie(a, b)) == valeur(a) * valeur(b)',
        '    print(D, juste, produits, D * D)') + r`

| $D$ | Produits effectués | Méthode scolaire $D^2$ | Rapport |
| :---: | :---: | :---: | :---: |
| $64$ | $1600$ | $4096$ | $2{,}6$ |
| $1024$ | $37\,888$ | $1\,048\,576$ | $28$ |
| $16\,384$ | $802\,816$ | $268\,435\,456$ | $334$ |

Les produits calculés sont exacts, et les comptages confirment la formule $D(3\log_2D + 7)$.
*Commentaire.* Le gain croît avec $D$. Mais les opérations comptées ne sont pas les mêmes : un produit de deux chiffres d'un côté, un produit modulo un nombre de $30$ bits de l'autre. Pour de petits nombres, la méthode scolaire reste la plus rapide ; pour des tailles moyennes, l'algorithme de Karatsuba est un bon compromis. En pratique, on ne découpe pas en chiffres décimaux, mais en blocs plus gros, sous la contrainte que les coefficients de $C$ restent inférieurs à $p$. Pour dépasser les limites de la question 5, on calcule modulo plusieurs nombres premiers et on conclut par le théorème chinois. Enfin, l'algorithme utilise une mémoire proportionnelle à $D$, qui peut devenir le vrai facteur limitant.`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    3: [
      r`Sur $\mathbb{F}_2$, $X^2 + 1 = (X + 1)^2$ : que dire de la classe de $X + 1$ dans le quotient ?`,
      r`Dans cet anneau, $2 \times 2 = 0$ : est-ce possible dans un corps ?`,
      r`Dans cet anneau, calculez $(1, 0) \times (0, 1)$ : est-ce possible dans un corps ?`
    ],
    6: [
      r`Testez avec $t = 1$, qui donne le point $(2 ; 0)$ : ses coordonnées vérifient-elles cette équation ?`,
      r`Vous avez échangé les rôles de $x + y$ et de $x - y$ : lequel des deux est du premier degré en $t$ ? Contrôlez avec $t = 2$.`,
      r`Testez avec $t = 1$, qui donne le point $(2 ; 0)$ : ses coordonnées vérifient-elles cette équation ?`
    ],
    12: [
      r`Il y a bien deux fois plus de produits, mais que devient le coût de chacun quand les nombres ont deux fois plus de chiffres ?`,
      r`L'attaque essaie les facteurs jusqu'à $\sqrt n$, qui est de l'ordre de $2^{N/2}$. Que devient ce nombre quand $N$ double ?`,
      r`Vous avez échangé les deux croissances : laquelle dépend de $N$ comme une puissance, laquelle comme une exponentielle ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
