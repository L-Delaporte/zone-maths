/**
 * Agrégation : générateurs dédiés de calcul numérique et de modélisation (agreg-22, agreg-24, agreg-25).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_numerique.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const sum = (l) => l.reduce((x, y) => x + y, 0);
  const mod = (a, n) => ((a % n) + n) % n;
  const $ = (x) => `$${x}$`;
  /** Fraction réduite en texte brut (saisie attendue) */
  const txt = (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  };

  /** exact : saisie attendue ; null : question à choix ; sans exact : conversion automatique si la réponse s'y prête */
  function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = String(exact);
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, t);
  }
  const FRAC = 'Donnez un entier ou une fraction irréductible.';
  /** Réponse rationnelle n/d ; distracteurs [n, d] ou [n, d, message] */
  const askFrac = (id, t, title, skill, statement, n, d, distractors, h1, h2, sol) =>
    ask(id, t, title, skill, statement, $(U.frac(n, d)), distractors.map((x) => (Array.isArray(x) ? (x[2] ? [$(U.frac(x[0], x[1])), x[2]] : $(U.frac(x[0], x[1]))) : $(x))), h1, h2, sol, txt(n, d), FRAC);

  const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  };
  const phi = (n) => {
    let c = 0;
    for (let i = 1; i <= n; i++) if (U.gcd(i, n) === 1) c++;
    return c;
  };
  /** Euclide étendu : lignes [reste, coefficient de b] ; r_i = b v_i modulo n */
  const euclid = (b, n) => {
    const rows = [[n, 0], [b, 1]];
    const divs = [];
    while (rows[rows.length - 1][0] > 0) {
      const [p, q] = rows.slice(-2);
      const k = Math.floor(p[0] / q[0]);
      divs.push([p[0], k, q[0], p[0] - k * q[0]]);
      rows.push([p[0] - k * q[0], p[1] - k * q[1]]);
    }
    rows.pop();
    return { v: rows[rows.length - 1][1], rows, inverse: mod(rows[rows.length - 1][1], n) };
  };
  const euclidTex = (e) => e.rows.map(([x, v]) => r`(${x} ; ${v})`).join(', ');

  const DEDICATED = {
    // ------------------------------------------------------------------ agreg-22 : méthodes numériques
    'agreg-22'(t, id) {
      const fam = {
        norme() {
          const A = [0, 1, 2].map(() => [0, 1, 2].map(() => R(-6, 6)));
          const inf = Math.random() < 0.5;
          const rows = A.map((l) => sum(l.map(Math.abs)));
          const cols = [0, 1, 2].map((j) => sum(A.map((l) => Math.abs(l[j]))));
          const v = Math.max(...(inf ? rows : cols));
          return ask(id, t, 'Norme subordonnée d\'une matrice', 'Calculer une norme matricielle',
            r`Soit $A = ${mat(A)}$. Calculez $\|A\|_{${inf ? r`\infty` : '1'}}$, norme subordonnée à la norme $\|\cdot\|_{${inf ? r`\infty` : '1'}}$ de $\mathbb{R}^3$.`,
            $(v), [$(Math.max(...(inf ? cols : rows))), $(Math.max(...A.flat().map(Math.abs))), $(sum(rows)), $(v + 1)],
            r`Il s'agit d'un maximum de sommes de valeurs absolues : sur les lignes ou sur les colonnes ?`,
            inf ? r`$\|A\|_\infty = \max_i\sum_j|a_{ij}|$ : on additionne sur chaque ligne.` : r`$\|A\|_1 = \max_j\sum_i|a_{ij}|$ : on additionne sur chaque colonne.`,
            r`Les sommes des valeurs absolues sur les ${inf ? 'lignes' : 'colonnes'} sont $${(inf ? rows : cols).join(', ')}$. Le maximum est $${v}$.`, v);
        },
        dichotomie() {
          const a = R(-4, 6), L = R(1, 12), k = R(2, 8);
          let n = 0;
          while (L * 10 ** k > 2 ** n) n++;
          return ask(id, t, 'Nombre d\'étapes d\'une dichotomie', 'Prévoir le coût d\'une méthode itérative',
            r`Une fonction continue change de signe sur $[${a} ; ${a + L}]$. On applique la méthode de dichotomie. Quel est le plus petit nombre d'étapes $n$ qui garantit un encadrement d'une racine de longueur au plus $10^{-${k}}$ ?`,
            $(n), [$(n - 1), $(n + 1), $(k), $(2 * n)],
            r`Que devient la longueur de l'intervalle à chaque étape ?`,
            r`Après $n$ étapes, la longueur est $\frac{${L}}{2^n}$. Résolvez $2^n \geq ${L === 1 ? '' : r`${L} \times `}10^{${k}}$.`,
            r`Il faut $\frac{${L}}{2^n} \leq 10^{-${k}}$, soit $n \geq \log_2(${L === 1 ? '' : r`${L} \times `}10^{${k}}) \approx ${U.dec(Math.log2(L * 10 ** k), 2)}$. Le plus petit entier est $n = ${n}$.`, n);
        },
        disques() {
          const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? R(5, 14) : R(-4, 4))));
          const lows = A.map((l, i) => l[i] - sum(l.map((x, j) => (i === j ? 0 : Math.abs(x)))));
          const m = Math.min(...lows);
          return ask(id, t, 'Localiser un spectre avec les disques', 'Localiser les valeurs propres',
            r`Soit $A = ${mat(A)}$. Quelle est la meilleure minoration $m$ de la partie réelle des valeurs propres de $A$ que donnent les disques de Gershgorin associés aux **lignes** de $A$ ?`,
            $(m), [$(Math.max(...lows)), $(Math.min(...A.map((l, i) => l[i]))), $(m - 1), $(m + 2)],
            r`Le disque numéro $i$ a pour centre le coefficient diagonal $a_{ii}$.`,
            r`Le rayon du disque $i$ est $\sum_{j \neq i}|a_{ij}|$ ; cherchez le point le plus à gauche des trois disques.`,
            r`Toute valeur propre est dans l'un des disques. Le point le plus à gauche du disque $i$ est $a_{ii} - \sum_{j \neq i}|a_{ij}|$, ce qui donne $${lows.join(', ')}$. Le minimum est $m = ${m}$.${m > 0 ? r` En particulier, $A$ est inversible.` : ''}`, m);
        },
        pivot() {
          const L = [[1, 0, 0], [NZ(-3, 3), 1, 0], [R(-3, 3), NZ(-3, 3), 1]];
          const V = [[NZ(-3, 4), R(-4, 4), R(-4, 4)], [0, NZ(-4, 4), R(-4, 4)], [0, 0, NZ(-6, 6)]];
          const A = L.map((l) => [0, 1, 2].map((j) => sum(l.map((x, k) => x * V[k][j]))));
          const u = V[2][2];
          const l2 = [0, 1, 2].map((j) => A[1][j] - L[1][0] * A[0][j]), l3 = [0, 1, 2].map((j) => A[2][j] - L[2][0] * A[0][j]);
          return ask(id, t, 'Dernier pivot d\'une factorisation LU', 'Factoriser une matrice',
            r`Soit $A = ${mat(A)} = LU$, avec $L$ triangulaire inférieure à diagonale unité et $U$ triangulaire supérieure. Calculez $u_{33}$.`,
            $(u), [[$(A[2][2]), r`C'est le coefficient $a_{33}$ de départ : l'élimination l'a modifié.`],
              [$(l3[2]), r`C'est la valeur après la première étape de l'élimination. Il reste à utiliser la deuxième ligne.`],
              [$(l3[2] + L[2][1] * l2[2]), r`À la seconde étape, reprenez les signes : on retranche un multiple de la deuxième ligne.`],
              [$(V[0][0] * V[1][1] * u), r`C'est $\det A$, le produit des trois pivots. L'énoncé demande seulement le dernier.`]],
            r`Appliquez l'élimination de Gauss sans échange de lignes.`,
            r`On peut aussi remarquer que $u_{33}$ est le quotient de $\det A$ par le mineur principal d'ordre $2$.`,
            r`On retranche à la ligne $2$ la ligne $1$ multipliée par $${L[1][0]}$, et à la ligne $3$ la ligne $1$ multipliée par $${L[2][0]}$ : on obtient $(${l2.join(' ; ')})$ et $(${l3.join(' ; ')})$. On retranche enfin à la troisième la deuxième multipliée par $${L[2][1]}$ : il reste $(0 ; 0 ; ${u})$, donc $u_{33} = ${u}$.`, u);
        },
        cond() {
          let a, b, c, d, D;
          do { a = R(-6, 6); b = R(-6, 6); c = R(-6, 6); d = R(-6, 6); D = a * d - b * c; } while (D === 0 || Math.abs(D) > 12 || !a || !d || (!b && !c));
          const na = Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(d));
          const ni = Math.max(Math.abs(d) + Math.abs(b), Math.abs(c) + Math.abs(a));
          const AD = Math.abs(D);
          return askFrac(id, t, 'Conditionnement pour la norme infinie', 'Mesurer la sensibilité d\'un système linéaire',
            r`Soit $A = ${mat([[a, b], [c, d]])}$. Calculez son conditionnement $\operatorname{cond}_\infty(A) = \|A\|_\infty\|A^{-1}\|_\infty$.`,
            na * ni, AD, [[na * ni, 1], [na, 1], [na * na, AD], [ni, AD]],
            r`Il faut l'inverse de $A$ : quel est son déterminant ?`,
            r`$\det A = ${D}$ et $\|M\|_\infty$ est la plus grande somme de valeurs absolues sur une ligne.`,
            r`$\|A\|_\infty = ${na}$. $A^{-1} = ${D === 1 ? '' : D === -1 ? '-' : U.frac(1, D)}${mat([[d, -b], [-c, a]])}$, donc $\|A^{-1}\|_\infty = ${U.frac(ni, AD)}$. Le conditionnement est $${na} \times ${U.frac(ni, AD)} = ${U.frac(na * ni, AD)}$.`);
        },
        interpolation() {
          const X = pick([[0, 1, 2], [-1, 0, 1], [0, 1, 3], [-1, 0, 2], [0, 2, 3]]);
          const Y = [0, 1, 2].map(() => R(-6, 9));
          let x = R(-3, 6);
          while (X.includes(x)) x = R(-3, 6);
          const d1 = [Y[1] - Y[0], X[1] - X[0]], d2 = [Y[2] - Y[1], X[2] - X[1]];
          // différence divisée d'ordre 2
          const nn = d2[0] * d1[1] - d1[0] * d2[1], dd = d1[1] * d2[1] * (X[2] - X[0]);
          const D = d1[1] * dd;
          const N = Y[0] * D + d1[0] * dd * (x - X[0]) + nn * d1[1] * (x - X[0]) * (x - X[1]);
          return askFrac(id, t, 'Extrapoler avec trois mesures', 'Interpoler une fonction',
            r`On a mesuré $f(${X[0]}) = ${Y[0]}$, $f(${X[1]}) = ${Y[1]}$ et $f(${X[2]}) = ${Y[2]}$. Soit $P$ le polynôme de degré au plus $2$ qui interpole ces valeurs. Calculez $P(${x})$.`,
            N, D, [[Y[0] * d1[1] + d1[0] * (x - X[0]), d1[1], r`C'est la valeur en $${x}$ de la droite qui passe par les deux premières mesures : la troisième n'est pas utilisée.`],
              [Y[1] * d2[1] + d2[0] * (x - X[1]), d2[1], r`C'est la valeur en $${x}$ de la droite qui passe par les deux dernières mesures : la première n'est pas utilisée.`],
              [Y[0] * D + d1[0] * dd * (x - X[0]) + nn * d1[1] * (X[2] - X[0]) * (x - X[0]) * (x - X[1]), D, r`Pour la différence divisée d'ordre $2$, il faut diviser par $${X[2] - X[0]}$, l'écart entre les abscisses extrêmes.`],
              [Y[0] * D + d1[0] * dd * (x - X[0]) + nn * d1[1] * (x - X[0]) * (x - X[2]), D, r`Dans la base de Newton, le dernier produit s'annule aux deux premiers points de mesure, pas au troisième.`],
              [-N, D, r`Reprenez les signes des différences divisées, puis contrôlez votre polynôme aux trois points de mesure.`]],
            r`Écrivez $P$ dans la base de Newton : $P = \alpha + \beta(X ${U.formatSign(-X[0])}) + \gamma(X ${U.formatSign(-X[0])})(X ${U.formatSign(-X[1])})$.`.replace(/\(X \+ 0\)/g, ' X'),
            r`$\alpha = ${Y[0]}$ et $\beta = ${U.frac(...d1)}$. La troisième mesure donne $\gamma$.`,
            r`Avec les différences divisées : $\alpha = ${Y[0]}$, $\beta = ${U.frac(...d1)}$ et $\gamma = ${U.frac(nn, dd)}$. Donc $P(${x}) = ${Y[0]} + ${U.paren(U.frac(...d1))} \times ${U.paren(x - X[0])} + ${U.paren(U.frac(nn, dd))} \times ${U.paren(x - X[0])} \times ${U.paren(x - X[1])} = ${U.frac(N, D)}$.`);
        },
        puissanceInverse() {
          let L, m, d;
          do {
            L = U.pickDistinct([-9, -7, -6, -4, -3, -1, 1, 2, 4, 5, 7, 8, 10, 12], 3).sort((x, y) => x - y);
            m = R(-8, 11);
            d = L.map((l) => Math.abs(l - m)).sort((x, y) => x - y);
          } while (d[0] === 0 || d[0] === d[1]);
          const near = L.find((l) => Math.abs(l - m) === d[0]);
          return askFrac(id, t, 'Facteur de convergence de la puissance inverse', 'Approcher une valeur propre',
            r`Une matrice symétrique réelle $A$ de taille $3$ a pour valeurs propres $${L.join(', ')}$. On itère $x_{n+1} = \frac{(A - \mu I_3)^{-1}x_n}{\|(A - \mu I_3)^{-1}x_n\|}$ avec $\mu = ${m}$ et un vecteur $x_0$ ayant une composante non nulle sur chaque direction propre. Par quel facteur l'écart entre la droite $\mathbb{R}x_n$ et la droite propre limite est-il asymptotiquement multiplié à chaque étape ?`,
            d[0], d[1], [[d[0], d[2]], [d[1], d[2]], [1, d[0] * d[1] + 1], [d[0] + d[1], d[0] + d[1] + d[2]]],
            r`Quelles sont les valeurs propres de $(A - \mu I_3)^{-1}$ ?`,
            r`C'est la méthode de la puissance pour $(A - \mu I_3)^{-1}$ : le facteur est le quotient des deux plus grandes valeurs propres en module.`,
            r`Les valeurs propres de $(A - \mu I_3)^{-1}$ sont les $\frac{1}{\lambda - \mu}$. Les distances de $\mu = ${m}$ aux valeurs propres sont, dans l'ordre, $${d.join(', ')}$. La droite limite est celle de $\lambda = ${near}$, la plus proche de $\mu$, et le facteur est $\frac{1/${d[1]}}{1/${d[0]}} = ${U.frac(d[0], d[1])}$.`);
        },
        gaussSeidel() {
          let a, b, N, D;
          do {
            a = [R(3, 9), R(5, 12), R(3, 9)];
            b = [NZ(-3, 3), NZ(-3, 3), NZ(-3, 3), NZ(-3, 3)];   // a12, a21, a23, a32
            D = a[0] * a[1] * a[2];
            N = b[0] * b[1] * a[2] + b[2] * b[3] * a[0];
          } while (N === 0 || Math.abs(N) >= D);
          const s = [[a[0], b[0], 0], [b[1], a[1], b[2]], [0, b[3], a[2]]];
          return askFrac(id, t, 'Gauss-Seidel pour une matrice tridiagonale', 'Étudier une méthode itérative',
            r`Quel est le rayon spectral de la matrice d'itération de la méthode de Gauss-Seidel pour $A = ${mat(s)}$ ?`,
            Math.abs(N), D, [[Math.abs(N) + 1, D], [Math.abs(b[0] * b[1]), a[0] * a[1]], [Math.abs(b[2] * b[3]), a[1] * a[2]], [Math.abs(N), 2 * D]],
            r`La matrice est tridiagonale : comparez avec la méthode de Jacobi.`,
            r`$\rho(\mathcal{L}_1) = \rho(J)^2$, et le polynôme caractéristique de $J$ est $X^3 - \Big(\frac{a_{12}a_{21}}{a_{11}a_{22}} + \frac{a_{23}a_{32}}{a_{22}a_{33}}\Big)X$.`,
            r`Le polynôme caractéristique de la matrice de Jacobi est $X(X^2 - s)$, avec $s = \frac{a_{12}a_{21}}{a_{11}a_{22}} + \frac{a_{23}a_{32}}{a_{22}a_{33}} = ${U.frac(b[0] * b[1], a[0] * a[1])} + ${U.paren(U.frac(b[2] * b[3], a[1] * a[2]))} = ${U.frac(N, D)}$. Comme $A$ est tridiagonale, les valeurs propres non nulles de Gauss-Seidel sont les carrés de celles de Jacobi : $\rho = |s| = ${U.frac(Math.abs(N), D)}$.`);
        },
        richardson() {
          const b = R(1, 6), a = R(b + 1, b + 9);
          return askFrac(id, t, 'Meilleur facteur de contraction', 'Étudier une méthode itérative',
            r`Pour résoudre $Ax = c$ avec $A = ${mat([[a, b, b], [b, a, b], [b, b, a]])}$, on itère $x_{n+1} = x_n - \alpha(Ax_n - c)$, avec $\alpha > 0$. Quelle est la plus petite valeur possible du rayon spectral de $I_3 - \alpha A$ quand $\alpha$ varie ?`,
            3 * b, 2 * a + b, [[2, 2 * a + b], [a - b, a + 2 * b], [3 * b, a + 2 * b], [b, a]],
            r`Déterminez les valeurs propres de $A = ${a - b}I_3 + ${b === 1 ? '' : b}J$, où $J$ est la matrice dont tous les coefficients valent $1$.`,
            r`Les valeurs propres de $A$ sont $${a - b}$ et $${a + 2 * b}$. Minimisez $\max(|1 - ${a - b === 1 ? '' : a - b}\alpha|, |1 - ${a + 2 * b}\alpha|)$.`,
            r`Les valeurs propres de $A$ sont $\lambda = ${a - b}$ (double) et $\Lambda = ${a + 2 * b}$. Le maximum de $|1 - \alpha\lambda|$ et $|1 - \alpha\Lambda|$ est minimal quand $1 - \alpha\lambda = \alpha\Lambda - 1$, soit $\alpha = \frac{2}{\lambda + \Lambda} = ${U.frac(2, 2 * a + b)}$. Il vaut alors $\frac{\Lambda - \lambda}{\Lambda + \lambda} = ${U.frac(3 * b, 2 * a + b)}$.`);
        },
        acceleration() {
          const m = R(1, 3), s = R(-6, 4), g = s + R(2, 8);
          const f = U.polyX([m, -m * (g + s), m * g * s]);
          return askFrac(id, t, 'Régler une itération pour la rendre quadratique', 'Résoudre une équation numérique',
            r`Soit $f(x) = ${f}$ et $x_*$ sa **plus grande** racine. Pour quelle valeur de $\lambda$ l'itération $x_{n+1} = x_n - \lambda f(x_n)$ converge-t-elle au moins quadratiquement vers $x_*$, si $x_0$ est assez proche de $x_*$ ?`,
            1, m * (g - s), [[-1, m * (g - s)], [1, m * (g - s) + 1], [2, m * (g - s)], [1, 2 * m * (g - s)]],
            r`Posez $g(x) = x - \lambda f(x)$. Quelle condition sur $g'(x_*)$ donne une convergence quadratique ?`,
            r`Il faut $1 - \lambda f'(x_*) = 0$. Ici $x_* = ${g}$.`,
            r`Les racines de $f$ sont $${s}$ et $x_* = ${g}$. La convergence est au moins quadratique si $g'(x_*) = 1 - \lambda f'(x_*) = 0$. Or $f'(x_*) = ${m === 1 ? '' : r`${m} \times `}(${g} - ${U.paren(s)}) = ${m * (g - s)}$, donc $\lambda = ${U.frac(1, m * (g - s))}$. La méthode de Newton fait ce réglage automatiquement, à chaque étape.`);
        }
      };
      const byTier = {
        1: ['norme', 'dichotomie', 'disques'],
        2: ['pivot', 'cond', 'interpolation'],
        3: ['puissanceInverse', 'gaussSeidel', 'interpolation'],
        4: ['richardson', 'acceleration', 'gaussSeidel']
      };
      return fam[pick(byTier[t])]();
    },

    // ------------------------------------------------------------------ agreg-24 : modélisation, option B
    'agreg-24'(t, id) {
      const fam = {
        implicite() {
          const [la, m] = pick([[1, 1], [1, 2], [2, 4], [1, 4], [2, 2], [3, 2], [3, 6], [2, 8]]);
          const g = U.gcd(la, m), p = m / g, q = (m + la) / g;
          const s = R(10, 25), k = R(1, Math.max(1, Math.floor(90 / (q * q))));
          const T0 = s + k * q * q, T2 = s + k * p * p;
          const h = m === 1 ? '1' : r`\frac{1}{${m}}`;
          return ask(id, t, 'Refroidissement par un schéma implicite', 'Mettre en œuvre un schéma en temps',
            r`La température d'un objet vérifie $T' = -${la === 1 ? '' : la}(T - ${s})$ avec $T(0) = ${T0}$. On applique deux pas du schéma d'Euler **implicite** avec $\Delta t = ${h}$. Quelle valeur $T_2$ obtient-on ?`,
            $(T2), [[$(s + k * p * q), r`C'est $T_1$ : il reste un pas à effectuer.`],
              [$(U.frac(s * p * p + k * q * q * (2 * p - q) ** 2, p * p)), r`C'est le résultat du schéma d'Euler **explicite**, où le second membre est pris à l'instant $t_n$.`],
              [$(k * p * p), r`C'est l'écart entre $T_2$ et la température extérieure, et non la température elle-même.`],
              [$(U.frac(T0 * p * p, q * q)), r`Le facteur de réduction s'applique à l'écart $T - ${s}$ avec la température extérieure, et non à $T$.`]],
            r`Le schéma s'écrit $T_{n+1} = T_n - ${la === 1 ? '' : r`${la}`}\Delta t\,(T_{n+1} - ${s})$.`,
            r`Posez $\theta_n = T_n - ${s}$ : alors $\theta_{n+1} = \frac{\theta_n}{1 + ${la === 1 ? '' : la}\Delta t}$.`,
            r`Avec $\theta_n = T_n - ${s}$, on a $\theta_{n+1} = \frac{\theta_n}{1 + ${U.frac(la, m)}} = ${U.frac(p, q)}\,\theta_n$. Donc $\theta_2 = \big(${U.frac(p, q)}\big)^2 \times ${T0 - s} = ${k * p * p}$ et $T_2 = ${s} + ${k * p * p} = ${T2}$.`, T2);
        },
        operations() {
          const n = R(8, 60);
          const v = pick([
            [r`résoudre un système triangulaire supérieur de taille $${n}$, à diagonale quelconque inversible, par remontée`, n * n, r`$1 + 3 + 5 + \cdots + (2n - 1) = n^2$`, r`Le calcul de $x_{n-i}$ demande $i$ multiplications, $i$ soustractions et une division.`],
            [r`résoudre un système triangulaire inférieur de taille $${n}$ à diagonale **unité** par descente`, n * (n - 1), r`$0 + 2 + 4 + \cdots + 2(n - 1) = n(n - 1)$`, r`Le calcul de $x_i$ demande $i - 1$ multiplications et $i - 1$ soustractions, sans division.`],
            [r`calculer le produit d'une matrice pleine de taille $${n} \times ${n}$ par un vecteur`, n * (2 * n - 1), r`$n(n + (n - 1)) = n(2n - 1)$`, r`Chaque coordonnée demande $n$ multiplications et $n - 1$ additions.`]
          ]);
          const sys = v[1] !== n * (2 * n - 1), unite = v[1] === n * (n - 1);
          return ask(id, t, 'Compter les opérations d\'un algorithme', 'Estimer le coût d\'un algorithme',
            r`Combien d'opérations élémentaires (additions, soustractions, multiplications, divisions) faut-il pour ${v[0]} ?`,
            $(v[1]), [[$(n * n), sys ? r`Vous avez compté des divisions : sont-elles utiles quand la diagonale est formée de $1$ ?` : r`C'est le nombre de multiplications seules. Combien d'additions faut-il en plus ?`],
              [$(n * (n - 1)), sys ? r`Vous avez compté les multiplications et les soustractions. Et les divisions par les coefficients diagonaux ?` : r`C'est le nombre d'additions seules. Combien de multiplications faut-il en plus ?`],
              [$(n * (2 * n - 1)), r`C'est le coût du produit d'une matrice pleine par un vecteur. Ici, près de la moitié des coefficients sont nuls.`],
              [$(2 * n * n), sys ? r`Cela fait deux opérations pour chacun des $n^2$ coefficients d'une matrice pleine. Ici, près de la moitié des coefficients sont nuls.` : r`Pour ajouter $n$ produits, combien d'additions faut-il exactement ?`],
              [$(n * (n + 1) / 2), sys ? r`C'est le nombre de coefficients d'une matrice triangulaire. Hors de la diagonale, chacun demande ${unite ? 'une multiplication et une soustraction' : 'deux opérations, et non une seule'}.` : r`C'est le nombre de coefficients d'une matrice triangulaire. Ici, la matrice est pleine.`]],
            r`Comptez les opérations nécessaires pour une seule coordonnée du résultat.`, v[3],
            r`${v[3]} Au total : ${v[2]}, soit $${v[1]}$ pour $n = ${n}$.`, v[1]);
        },
        pasChaleur() {
          const nu = R(1, 6), m = R(4, 20);
          return askFrac(id, t, 'Pas de temps et principe du maximum', 'Étudier la stabilité d\'un schéma',
            r`On discrétise $\partial_tu = ${nu === 1 ? '' : nu}\,\partial_{xx}u$ par le schéma explicite centré
$$u_j^{n+1} = u_j^n + ${nu === 1 ? '' : nu}\frac{\Delta t}{\Delta x^2}\big(u_{j+1}^n - 2u_j^n + u_{j-1}^n\big), \qquad \Delta x = \frac{1}{${m}}.$$
Quel est le plus grand pas $\Delta t$ pour lequel $u_j^{n+1}$ est une moyenne pondérée, à coefficients positifs ou nuls, de $u_{j-1}^n$, $u_j^n$ et $u_{j+1}^n$ ?`,
            1, 2 * nu * m * m, [[1, nu * m * m], [1, 2 * nu * m], [1, 4 * nu * m * m], [2, nu * m * m + 1]],
            r`Regroupez les termes : quel est le coefficient de $u_j^n$ ?`,
            r`Le coefficient de $u_j^n$ est $1 - ${2 * nu}\frac{\Delta t}{\Delta x^2}$ ; il doit rester positif ou nul.`,
            r`Avec $\lambda = ${nu === 1 ? '' : nu}\frac{\Delta t}{\Delta x^2}$, $u_j^{n+1} = \lambda u_{j-1}^n + (1 - 2\lambda)u_j^n + \lambda u_{j+1}^n$. Les coefficients sont positifs ou nuls si et seulement si $\lambda \leq \frac{1}{2}$, soit $\Delta t \leq \frac{\Delta x^2}{${2 * nu}} = \frac{1}{${2 * nu} \times ${m}^2} = \frac{1}{${2 * nu * m * m}}$.`);
        },
        pasDeSchema() {
          const q = pick([2, 3, 4]);
          const u = [0, 1, 2, 3, 4].map(() => R(0, 9) * (q === 4 ? 2 : 1));
          const step = (v) => v.map((x, j) => (v[j - 1] || 0) + (v[j + 1] || 0) + (q - 2) * x);
          const w = step(step(u)), j = R(2, 4);
          const one = step(u);
          return askFrac(id, t, 'Deux pas d\'un schéma pour la chaleur', 'Mettre en œuvre un schéma en temps',
            r`Une barre a ses deux extrémités maintenues à la température $0$. On connaît la température aux cinq points intérieurs : $u^0 = (${u.join(' ; ')})$. On applique deux fois le schéma explicite $u_j^{n+1} = u_j^n + \lambda(u_{j+1}^n - 2u_j^n + u_{j-1}^n)$ avec $\lambda = \frac{1}{${q}}$. Que vaut $u_{${j}}^2$, la température au point numéro $${j}$ après deux pas ?`,
            w[j - 1], q * q, [[one[j - 1], q, r`C'est la température au point $${j}$ après un seul pas.`],
              [w[j], q * q, r`C'est la température après deux pas, mais au point $${j + 1}$.`], [w[j - 2], q * q, r`C'est la température après deux pas, mais au point $${j - 1}$.`],
              [u[j - 1], 1, r`C'est la température de départ au point $${j}$ : elle change à chaque pas.`]],
            r`Calculez d'abord $u^1$ aux points voisins du point $${j}$.`,
            r`Avec $\lambda = \frac{1}{${q}}$, $u_j^{n+1} = \frac{u_{j-1}^n + ${q === 2 ? '' : q === 3 ? 'u_j^n + ' : '2u_j^n + '}u_{j+1}^n}{${q}}$, avec $u_0^n = u_6^n = 0$.`,
            r`Premier pas : $u^1 = \big(${one.map((x) => U.frac(x, q)).join(' ; ')}\big)$. Au second pas, le point $${j}$ reçoit $\lambda$ fois la somme de ses deux voisins${q === 2 ? '' : r`, plus $${U.frac(q - 2, q)}$ de sa propre valeur`} : $u_{${j}}^2 = ${U.frac(w[j - 1], q * q)}$.`);
        },
        pasSysteme() {
          const b = NZ(-9, 9), a = Math.abs(b) + R(1, 12), S = a + Math.abs(b);
          return askFrac(id, t, 'Pas critique pour un système amorti', 'Étudier la stabilité d\'un schéma',
            r`On applique le schéma d'Euler **explicite** au système $X' = -MX$, avec $M = ${mat([[a, b], [b, a]])}$. Quel est le plus grand pas $\Delta t$ pour lequel la suite $(X_n)$ est bornée pour toute donnée initiale ?`,
            2, S, [[2, a - Math.abs(b)], [1, S], [2, a], [2, 2 * a]],
            r`La matrice $M$ est symétrique : diagonalisez-la.`,
            r`Les valeurs propres de $M$ sont $${a - b}$ et $${a + b}$. Il faut $|1 - \lambda\Delta t| \leq 1$ pour chacune.`,
            r`$X_{n+1} = (I_2 - \Delta t\,M)X_n$, et $M$ est diagonalisable en base orthonormée, de valeurs propres $${a - b}$ et $${a + b}$. La suite est toujours bornée si et seulement si $-1 \leq 1 - \lambda\Delta t$ pour chaque valeur propre $\lambda$, soit $\Delta t \leq \frac{2}{\lambda_{\max}} = ${U.frac(2, S)}$. La plus grande valeur propre impose le pas.`);
        },
        tridiagonale() {
          const n = R(3, 6), d = R(2, 5), b = -R(1, 3), c = b;
          const D = [1, d];
          for (let i = 2; i <= n; i++) D.push(d * D[i - 1] - b * c * D[i - 2]);
          return ask(id, t, 'Déterminant d\'une matrice de discrétisation', 'Exploiter la structure d\'une matrice',
            r`Soit $D_n$ le déterminant de la matrice tridiagonale de taille $n$ dont les coefficients diagonaux valent $${d}$ et dont les coefficients situés juste au-dessus et juste au-dessous de la diagonale valent $${b}$. Calculez $D_{${n}}$.`,
            $(D[n]), [$(D[n] + 1), $(D[n - 1]), $(d ** n), $(d * D[n - 1]), $(D[n] - 2)],
            r`Développez selon la dernière ligne pour obtenir une relation de récurrence.`,
            r`$D_n = ${d}D_{n-1} - ${b * c === 1 ? '' : b * c}D_{n-2}$, avec $D_0 = 1$ et $D_1 = ${d}$.`,
            r`En développant selon la dernière ligne, $D_n = ${d}D_{n-1} - ${b * c === 1 ? '' : b * c}D_{n-2}$, avec la convention $D_0 = 1$. On obtient successivement $${D.slice(1).map((x, i) => `D_{${i + 1}} = ${x}`).join(', ')}$. Trois coefficients par ligne suffisent : le calcul est en $O(n)$ et non en $O(n^3)$.`, D[n]);
        },
        gradient() {
          let a, b, c, g, n, D;
          do {
            a = R(1, 8); c = R(1, 8); b = R(-3, 3); g = [NZ(-4, 4), NZ(-4, 4)];
            n = g[0] ** 2 + g[1] ** 2; D = a * g[0] ** 2 + 2 * b * g[0] * g[1] + c * g[1] ** 2;
          } while (a * c - b * b <= 0);
          return askFrac(id, t, 'Premier pas de la méthode du gradient', 'Minimiser une fonctionnelle quadratique',
            r`Soit $J(X) = \frac{1}{2}\langle AX, X\rangle - \langle B, X\rangle$ avec $A = ${mat([[a, b], [b, c]])}$ et $B = ${mat([[g[0]], [g[1]]])}$. On part de $X_0 = 0$ et on pose $X_1 = X_0 - \rho\,\nabla J(X_0)$. Quelle valeur de $\rho$ rend $J(X_1)$ minimal ?`,
            n, D, [[D, n], [n, 2 * D], [2, a + c], [1, Math.max(a, c)], [2 * n, D]],
            r`Calculez $\nabla J(0)$, puis étudiez $J(\rho B)$ en fonction de $\rho$.`,
            r`$J(\rho B) = \frac{\rho^2}{2}\langle AB, B\rangle - \rho\|B\|^2$ est un trinôme en $\rho$.`,
            r`$\nabla J(X) = AX - B$, donc $\nabla J(0) = -B$ et $X_1 = \rho B$. Le trinôme $J(\rho B) = \frac{\rho^2}{2}\langle AB, B\rangle - \rho\|B\|^2$ est minimal pour $\rho = \frac{\|B\|^2}{\langle AB, B\rangle}$. Ici $\|B\|^2 = ${n}$ et $\langle AB, B\rangle = ${D}$, d'où $\rho = ${U.frac(n, D)}$.`);
        },
        repartition() {
          const a = R(1, 6), b = R(1, 6), p = R(1, 4), q = R(1, 4), c = R(2, 12);
          const N = c * c * a * b, D = p * p * b + q * q * a;
          return askFrac(id, t, 'Répartir un effort au moindre coût', 'Optimiser sous contrainte',
            r`Deux machines fournissent $x$ et $y$ unités, avec la contrainte $${U.poly([[p, 'x'], [q, 'y']])} = ${c}$. Le coût est $C(x, y) = ${U.poly([[a, 'x^2'], [b, 'y^2']])}$. Quel est le coût minimal ?`,
            N, D, [[c * c, D], [N, 2 * D], [c * c * (a + b), (p + q) ** 2], [N + D, D]],
            r`Écrivez que le gradient du coût est proportionnel au gradient de la contrainte.`,
            r`$${2 * a}x = ${p === 1 ? '' : p}\mu$ et $${2 * b}y = ${q === 1 ? '' : q}\mu$ : exprimez $x$ et $y$ en fonction du multiplicateur $\mu$, puis utilisez la contrainte.`,
            r`$C$ est strictement convexe et la contrainte est affine : le minimum est l'unique point critique lié. On a $x = \frac{${p === 1 ? '' : p}\mu}{${2 * a}}$ et $y = \frac{${q === 1 ? '' : q}\mu}{${2 * b}}$ ; la contrainte donne $\mu = ${U.frac(2 * a * b * c, D)}$. Le coût vaut $\frac{\mu}{2} \times ${c}$ (en multipliant les deux équations par $x$ et $y$ et en les ajoutant), soit $${U.frac(N, D)}$.`);
        },
        barre() {
          const m = pick([4, 5, 6, 8]), j = R(1, m - 1), al = R(0, 8), be = R(0, 8), f = R(1, 12);
          // u = al + (be - al) x + f x (1 - x) / 2, x = j / m
          const N = 2 * m * m * al + 2 * m * (be - al) * j + f * j * (m - j), D = 2 * m * m;
          return askFrac(id, t, 'Température d\'équilibre aux différences finies', 'Discrétiser un problème aux limites',
            r`On résout $-u'' = ${f}$ sur $]0 ; 1[$ avec $u(0) = ${al}$ et $u(1) = ${be}$ par le schéma
$$\frac{-u_{j-1} + 2u_j - u_{j+1}}{h^2} = ${f}, \qquad 1 \leq j \leq ${m - 1}, \qquad h = \frac{1}{${m}}, \quad u_0 = ${al}, \quad u_{${m}} = ${be}.$$
Quelle est la valeur de $u_{${j}}$ ?`,
            N, D, [[N - f * j * (m - j), D], [N + f * j * (m - j), D], [f * j * (m - j) + 1, D], [N + 1, D], [al + be, 2]],
            r`Que donne la différence seconde d'un polynôme de degré $2$ ?`,
            r`Pour un polynôme de degré au plus $3$, la différence seconde est exacte : la solution du schéma coïncide avec celle du problème continu aux points $jh$.`,
            r`La solution exacte est le polynôme $u(x) = ${U.poly([[al, ''], [be - al, 'x']])} + \frac{${f}}{2}x(1 - x)$. La différence seconde d'un polynôme de degré $2$ est exacte, donc les $u(jh)$ vérifient le schéma, dont la matrice est inversible. Ainsi $u_{${j}} = u\big(\frac{${j}}{${m}}\big) = ${U.frac(N, D)}$. En général, le schéma ne serait que d'ordre $2$.`);
        },
        jacobienne() {
          const x = R(1, 4), d = R(1, 3), c = d * x, e = R(1, 3), b = R(1, 4), a = e * x + R(1, 6);
          const det = c * (a - e * x), tr = -e * x, wantDet = Math.random() < 0.5;
          const y = U.frac(a - e * x, b), k = (v) => (v === 1 ? '' : v);
          const v = wantDet ? det : tr;
          return ask(id, t, 'Équilibre d\'un modèle à deux populations', 'Étudier la stabilité d\'un équilibre',
            r`Deux populations vérifient $x' = x(${a} - ${k(e)}x - ${k(b)}y)$ et $y' = y(-${c} + ${k(d)}x)$. Soit $(x_*, y_*)$ l'équilibre dont les deux coordonnées sont strictement positives. Calculez ${wantDet ? 'le déterminant' : 'la trace'} de la matrice jacobienne du système en ce point.`,
            $(v), [$(wantDet ? tr : det), $(-v), $(wantDet ? a * c : a - c), $(v + 1), $(wantDet ? det + c : tr - e)],
            r`À l'équilibre, les deux parenthèses sont nulles.`,
            r`$x_* = ${x}$ et $y_* = ${y}$. En dérivant, les termes contenant une parenthèse nulle disparaissent.`,
            r`$x_* = \frac{${c}}{${d}} = ${x}$ et $y_* = ${y}$. La jacobienne y vaut $\begin{pmatrix} -${k(e)}x_* & -${k(b)}x_* \\ ${k(d)}y_* & 0 \end{pmatrix}$. Sa trace est $${tr}$ et son déterminant $${b * d === 1 ? '' : b * d}x_*y_* = ${det}$. La trace est strictement négative et le déterminant strictement positif : l'équilibre est asymptotiquement stable.`, v);
        }
      };
      const byTier = {
        1: ['implicite', 'operations', 'pasChaleur'],
        2: ['pasDeSchema', 'pasSysteme', 'tridiagonale'],
        3: ['gradient', 'repartition', 'barre'],
        4: ['jacobienne', 'repartition', 'barre', 'gradient']
      };
      return fam[pick(byTier[t])]();
    },

    // ------------------------------------------------------------------ agreg-25 : modélisation, option C
    'agreg-25'(t, id) {
      const fam = {
        exponentiation() {
          const n = R(11, 500), bin = n.toString(2);
          const sq = bin.length - 1, pr = [...bin].filter((c) => c === '1').length - 1, v = sq + pr;
          return ask(id, t, 'Coût d\'une exponentiation rapide', 'Estimer le coût d\'un algorithme',
            r`On calcule $x^{${n}}$ par l'algorithme récursif $x^{2k} = (x^k)^2$, $x^{2k+1} = x \cdot (x^k)^2$, arrêté à $x^1 = x$. Combien de multiplications effectue-t-on, élévations au carré comprises ?`,
            $(v), [[$(sq), r`Vous avez compté les élévations au carré seules. Que se passe-t-il quand l'exposant est impair ?`],
              [$(n - 1), r`C'est le coût de la méthode naïve, qui multiplie par $x$ à chaque étape.`],
              [$(2 * sq), r`C'est le maximum pour un exposant de cette taille, atteint quand tous les chiffres en base $2$ sont des $1$. Est-ce le cas ?`],
              [$(v + 1), r`Vous avez compté une opération pour le premier chiffre en base $2$ : or l'algorithme s'arrête à $x^1 = x$, sans calcul.`],
              [$(v + 2), r`Vous avez compté un carré et un produit pour le premier chiffre en base $2$ : or l'algorithme s'arrête à $x^1 = x$, sans calcul.`]],
            r`Écrivez $${n}$ en base $2$.`,
            r`$${n}$ s'écrit $${bin}$ en base $2$. Chaque chiffre après le premier coûte une élévation au carré, et chaque $1$ après le premier coûte un produit de plus.`,
            r`$${n}$ s'écrit $${bin}$ en base $2$ : $${sq}$ élévations au carré et $${pr}$ ${pr > 1 ? 'multiplications' : 'multiplication'} par $x$, soit $${v}$ au total, au lieu de $${n - 1}$ par la méthode naïve.`, v);
        },
        inverse() {
          let n, b;
          do { n = R(20, 120); b = R(5, n - 3); } while (U.gcd(n, b) !== 1);
          const e = euclid(b, n);
          const essai = (x) => [$(x), r`Contrôlez par une multiplication : $${b} \times ${x} = ${b * x}$, dont le reste modulo $${n}$ est $${(b * x) % n}$.`];
          return ask(id, t, 'Inverse par Euclide étendu', 'Calculer dans les entiers modulaires',
            r`Quel est l'inverse de $${b}$ modulo $${n}$ ? Donnez l'entier compris entre $0$ et $${n - 1}$.`,
            $(e.inverse), [[$(n - e.inverse), r`Reprenez le signe du coefficient de $${b}$ dans la relation de Bézout : votre nombre est l'inverse de $-${b}$.`],
              essai(mod(e.inverse + 2, n)), [$(n - b), r`C'est l'opposé de $${b}$ modulo $${n}$ : le produit par l'inverse doit être congru à $1$.`], essai(mod(e.inverse - 1, n))],
            r`Appliquez l'algorithme d'Euclide étendu à $${n}$ et $${b}$, en ne gardant que le coefficient de $${b}$.`,
            r`Partez des couples $(${n} ; 0)$ et $(${b} ; 1)$, et conservez la propriété « reste $\equiv ${b} \times$ coefficient modulo $${n}$ ».`,
            r`Couples (reste ; coefficient de $${b}$) : $${euclidTex(e).replace(/\), \(/g, ')$, $(')}$. Le dernier donne $${b} \times ${U.paren(e.v)} \equiv 1 \pmod{${n}}$, donc l'inverse est $${e.inverse}$. Contrôle : $${b} \times ${e.inverse} = ${b * e.inverse} = ${(b * e.inverse - 1) / n} \times ${n} + 1$.`, e.inverse);
        },
        hamming() {
          const c = Array(8).fill(0);
          [3, 5, 6, 7].forEach((i) => { c[i] = R(0, 1); });
          c[1] = c[3] ^ c[5] ^ c[7]; c[2] = c[3] ^ c[6] ^ c[7]; c[4] = c[5] ^ c[6] ^ c[7];
          const pos = R(1, 7);
          c[pos] ^= 1;
          const y = c.slice(1);
          const s = pos.toString(2).padStart(3, '0');
          return ask(id, t, 'Localiser une erreur de transmission', 'Étudier un code correcteur linéaire',
            r`On utilise le code de Hamming binaire de longueur $7$ de matrice de contrôle $H = ${mat([[0, 0, 0, 1, 1, 1, 1], [0, 1, 1, 0, 0, 1, 1], [1, 0, 1, 0, 1, 0, 1]])}$. On reçoit le mot $${y.join('')}$, avec au plus une erreur. À quelle position (de $1$ à $7$, à partir de la gauche) l'erreur se trouve-t-elle ?`,
            $(pos), [1, 2, 3, 4, 5, 6, 7].filter((i) => i !== pos).map((i) => [$(i), r`Une erreur en position $${i}$ donnerait le syndrome $(${i.toString(2).padStart(3, '0').split('').join(' ; ')})$, qui est la colonne $${i}$ de $H$. Calculez $Hy^{\mathsf T}$ modulo $2$.`]),
            r`Calculez le syndrome $Hy^{\mathsf T}$ dans $\mathbb{F}_2$.`,
            r`Pour une seule erreur, le syndrome est la colonne de $H$ à la position fautive ; cette colonne est l'écriture binaire de la position.`,
            r`Le syndrome est $(${s.split('').join(' ; ')})$. C'est la colonne $${pos}$ de $H$ ($${s}$ est l'écriture de $${pos}$ en base $2$) : l'erreur est en position $${pos}$.`, pos);
        },
        rsa() {
          let p, q, e, f, E;
          do {
            [p, q] = U.pickDistinct([5, 7, 11, 13, 17, 19, 23], 2).sort((x, y) => x - y);
            f = (p - 1) * (q - 1);
            e = pick([3, 5, 7, 9, 11, 13, 17, 19, 23, 25, 27, 29, 31]);
            E = U.gcd(e, f) === 1 && e < f ? euclid(e, f) : null;
          } while (!E || E.inverse === e || E.inverse === 1);
          return ask(id, t, 'Retrouver une clé privée', 'Mettre en œuvre le chiffrement RSA',
            r`Une clé publique RSA est $(n, e) = (${p * q}, ${e})$. Factorisez $n$, puis calculez l'exposant privé $d$, compris entre $1$ et $\varphi(n)$.`,
            $(E.inverse), [$(f - E.inverse), $(mod(E.inverse + 2, f)), $(f), $(E.inverse + 4)],
            r`$n = ${p} \times ${q}$. Que vaut $\varphi(n)$ ?`,
            r`$d$ est l'inverse de $${e}$ modulo $\varphi(n) = ${f}$ : utilisez l'algorithme d'Euclide étendu.`,
            r`$${p * q} = ${p} \times ${q}$ et $\varphi(n) = ${p - 1} \times ${q - 1} = ${f}$. Couples (reste ; coefficient de $${e}$) : $${euclidTex(E).replace(/\), \(/g, ')$, $(')}$. Donc $d = ${E.inverse}$ ; contrôle : $${e} \times ${E.inverse} = ${e * E.inverse} \equiv 1 \pmod{${f}}$. La facilité de cette attaque vient seulement de la petite taille de $n$.`, E.inverse);
        },
        distance() {
          // Distance choisie d'abord ; 4 demande au moins quatre symboles de contrôle
          const vise = pick([1, 2, 2, 2, 3, 3, 3, 4, 4, 4]), m = vise === 4 ? pick([4, 5, 5]) : pick([3, 4, 4]);
          let G, words, w, d;
          do {
            const P = [0, 1, 2].map(() => Array.from({ length: m }, () => R(0, 1)));
            G = P.map((l, i) => [0, 1, 2].map((j) => (i === j ? 1 : 0)).concat(l));
            words = [];
            for (let k = 1; k < 8; k++) words.push(G[0].map((_, j) => ((k & 1) * G[0][j] + (k >> 1 & 1) * G[1][j] + (k >> 2 & 1) * G[2][j]) % 2));
            w = words.map(sum); d = Math.min(...w);
          } while (d !== vise);
          const best = words[w.indexOf(d)];
          return ask(id, t, 'Distance minimale d\'un petit code', 'Étudier un code correcteur linéaire',
            r`Quelle est la distance minimale du code linéaire binaire de matrice génératrice $G = ${mat(G)}$ (mots $mG$, avec $m \in \mathbb{F}_2^3$) ?`,
            $(d), [1, 2, 3, 4, 5].filter((x) => x !== d).map((x) => $(x)),
            r`Pour un code linéaire, la distance minimale est le plus petit poids d'un mot non nul.`,
            r`Il n'y a que $2^3 - 1 = 7$ mots non nuls : les lignes, leurs sommes deux à deux et la somme des trois.`,
            r`Les sept mots non nuls sont ${words.map((x) => `$${x.join('')}$`).join(', ')}, de poids $${w.join(', ')}$. Le minimum est $${d}$, atteint par $${best.join('')}$. ${['Une seule erreur peut donc transformer un mot du code en un autre : ce code ne détecte même pas toutes les erreurs simples.', 'Ce code détecte donc une erreur, mais n\'en corrige aucune.', 'Ce code corrige donc une erreur.', 'Ce code permet donc de corriger une erreur, ou bien d\'en détecter jusqu\'à trois sans les corriger.'][d - 1]}`, d);
        },
        fourier() {
          const [p, w] = pick([[5, 2], [13, 5], [13, 8], [17, 4], [17, 13]]);
          const a = [0, 1, 2, 3].map(() => R(0, Math.min(9, p - 1))), k = R(1, 3);
          const x = mod(w ** k, p);
          let v = 0;
          [...a].reverse().forEach((c) => { v = mod(v * x + c, p); });
          const val = (l, m) => mod(l.reduce((z, c, i) => z + c * mod(w ** (m * i), p), 0), p);
          return ask(id, t, 'Transformée de Fourier dans un corps premier', 'Calculer une transformée de Fourier discrète',
            r`Dans $\mathbb{F}_{${p}}$, l'élément $\omega = ${w}$ est d'ordre $4$. Soit $a = (${a.join(' ; ')})$ et $\widehat a_k = \sum_{j=0}^3a_j\omega^{jk}$. Calculez $\widehat a_{${k}}$ (entier entre $0$ et $${p - 1}$).`,
            $(v), [[$(mod(sum(a), p)), r`C'est la somme des coefficients, donc $\widehat a_0$. Les puissances de $\omega^{${k}}$ ne sont pas toutes égales à $1$.`],
              ...[1, 2, 3].filter((m) => m !== k).map((m) => [$(val(a, m)), m + k === 4 ? r`C'est $\widehat a_{${m}}$ : vous avez utilisé l'inverse de $\omega^{${k}}$, comme dans la transformée inverse.` : r`C'est $\widehat a_{${m}}$ : l'indice demandé est $${k}$, il faut donc les puissances de $\omega^{${k}}$.`]),
              [$(val([...a].reverse(), k)), r`Vous avez pris les coefficients dans l'ordre inverse : $a_0$ est le premier de la liste, et il est multiplié par $1$.`]],
            r`$\widehat a_{${k}}$ est la valeur d'un polynôme en un point : lequel ?`,
            r`Il s'agit de $A(\omega^{${k}})$, avec $A = ${U.poly(a.map((c, i) => [c, i === 0 ? '' : i === 1 ? 'X' : `X^${i}`]))}$ et $\omega^{${k}} = ${x}$. Utilisez le schéma de Horner.`,
            r`$\omega^{${k}} = ${x}$ dans $\mathbb{F}_{${p}}$, de puissances $1, ${x}, ${mod(x * x, p)}, ${mod(x ** 3, p)}$. Donc $\widehat a_{${k}} = ${a.map((c, i) => r`${c} \times ${mod(x ** i, p)}`).join(' + ')} = ${sum(a.map((c, i) => c * mod(x ** i, p)))} \equiv ${v} \pmod{${p}}$.`, v);
        },
        resultant() {
          let u, v, c, d;
          do { u = R(-4, 4); v = R(-4, 4); c = R(-4, 4); d = R(-6, 6); } while (c === -u - v && d === u * v);
          const Q = (x) => x * x + c * x + d, res = Q(u) * Q(v);
          return ask(id, t, 'Résultant de deux trinômes', 'Éliminer une variable à l\'aide d\'un résultant',
            r`Soit $A = ${U.polyX([1, -u - v, u * v], 'X')}$ et $B = ${U.polyX([1, c, d], 'X')}$ dans $\mathbb{Q}[X]$. Calculez $\operatorname{Res}(A, B)$.`,
            $(res), [$(Q(u) + Q(v)), $(-res), $(Q(0) * u * v), $(res + 2), $(res - 3)],
            r`$A$ se factorise sur $\mathbb{Z}$ : quelles sont ses racines ?`,
            r`$A$ est unitaire de racines $\alpha_1, \alpha_2$, donc $\operatorname{Res}(A, B) = B(\alpha_1)B(\alpha_2)$.`,
            r`Les racines de $A$ sont $${u}$ et $${v}$${u === v ? ' (racine double)' : ''}. Donc $\operatorname{Res}(A, B) = B(${u})B(${v}) = ${U.paren(Q(u))} \times ${U.paren(Q(v))} = ${res}$. ${res === 0 ? r`Il est nul : $A$ et $B$ ont une racine commune.` : r`Il n'est pas nul : $A$ et $B$ sont premiers entre eux.`}`, res);
        },
        inverseCorps() {
          const p = pick([7, 11, 19, 23]), a = R(1, p - 1), b = R(1, p - 1);
          const n = mod(a * a + b * b, p), ni = euclid(n, p).inverse, u = mod(a * ni, p), v = mod(-b * ni, p);
          const re = Math.random() < 0.5, ans = re ? u : v;
          return ask(id, t, 'Inverse dans un corps à p² éléments', 'Calculer dans un corps fini',
            r`Soit $K = \mathbb{F}_{${p}}[X]/(X^2 + 1)$ et $i$ la classe de $X$. L'inverse de $${a} + ${b === 1 ? '' : b}i$ s'écrit $u + vi$, avec $u$ et $v$ entiers entre $0$ et $${p - 1}$. Que vaut $${re ? 'u' : 'v'}$ ?`,
            $(ans), [$(re ? v : u), $(mod(-ans, p)), $(mod(ans + 1, p)), $(mod(ans + 3, p))],
            r`Procédez comme pour les nombres complexes, en multipliant par $${a} - ${b === 1 ? '' : b}i$.`,
            r`$(${a} + ${b === 1 ? '' : b}i)(${a} - ${b === 1 ? '' : b}i) = ${a}^2 + ${b}^2 \equiv ${n} \pmod{${p}}$, dont l'inverse modulo $${p}$ est à calculer.`,
            r`$X^2 + 1$ est irréductible sur $\mathbb{F}_{${p}}$, car $${p} \equiv 3 \pmod 4$. On a $(${a} + ${b === 1 ? '' : b}i)(${a} - ${b === 1 ? '' : b}i) \equiv ${n}$, et $${n}^{-1} \equiv ${ni} \pmod{${p}}$. L'inverse est $${ni}(${a} - ${b === 1 ? '' : b}i) = ${u} + ${v}i$, donc $${re ? 'u' : 'v'} = ${ans}$.`, ans);
        },
        secret() {
          const p = pick([11, 13, 17, 19, 23]), k = t === 4 ? 3 : 2;
          const s = R(0, p - 1), a = Array.from({ length: k - 1 }, () => R(1, p - 1));
          const P = (x) => mod(s + a.reduce((acc, c, i) => acc + c * x ** (i + 1), 0), p);
          const I = U.pickDistinct([1, 2, 3, 4, 5, 6], k).sort((x, y) => x - y);
          const L = I.map((i) => I.reduce((acc, j) => (j === i ? acc : mod(acc * j * euclid(mod(j - i, p), p).inverse, p)), 1));
          const list = I.map((i) => `P(${i}) = ${P(i)}`);
          return ask(id, t, 'Reconstituer un secret partagé', 'Interpoler sur un corps fini',
            r`Un secret $s \in \mathbb{F}_{${p}}$ est caché dans un polynôme $P \in \mathbb{F}_{${p}}[X]$ de degré au plus $${k - 1}$, avec $P(0) = s$. On connaît $${list.slice(0, -1).join('$, $')}$ et $${list[k - 1]}$. Que vaut $s$ (entier entre $0$ et $${p - 1}$) ?`,
            $(s), [$(mod(s + 1, p)), $(mod(-s, p)), $(mod(s + 4, p)), $(mod(s - 2, p))],
            r`$${k}$ valeurs déterminent un polynôme de degré au plus $${k - 1}$ : utilisez l'interpolation de Lagrange, en $0$.`,
            r`$s = \sum_iP(i)\,\ell_i$ avec $\ell_i = \prod_{j \neq i}\frac{j}{j - i}$ dans $\mathbb{F}_{${p}}$. Contrôle utile : $\sum_i\ell_i = 1$.`,
            r`Les coefficients de Lagrange en $0$ sont, modulo $${p}$ : $${I.map((i, x) => r`\ell_{${i}} = ${L[x]}`).join(', ')}$. Donc $s = ${I.map((i, x) => r`${P(i)} \times ${L[x]}`).join(' + ')} = ${sum(I.map((i, x) => P(i) * L[x]))} \equiv ${s} \pmod{${p}}$. Avec une valeur de moins, tous les secrets seraient également possibles.`, s);
        },
        premierCommun() {
          let a, b, c, d, res, p;
          do {
            a = R(-3, 3); b = NZ(-5, 5); c = R(-3, 3); d = NZ(-5, 5);
            res = (d - b) ** 2 - (c - a) * (a * d - b * c);
            p = 0;
            for (let i = 2; i <= Math.abs(res); i++) if (res % i === 0 && isPrime(i)) p = i;
          } while (res === 0 || p < 5 || a === c || (mod(a - c, p) === 0 && mod(b - d, p) === 0));
          const n = Math.abs(res);
          return ask(id, t, 'Racine commune modulo un nombre premier', 'Éliminer une variable à l\'aide d\'un résultant',
            r`Soit $A = ${U.polyX([1, a, b], 'X')}$ et $B = ${U.polyX([1, c, d], 'X')}$. Quel est le plus grand nombre premier $p$ pour lequel les réductions de $A$ et $B$ modulo $p$ ont une racine commune dans $\mathbb{F}_p$ ?`,
            $(p), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].filter((x) => x !== p).map((x) => $(x)),
            r`Les réductions de $A$ et $B$ gardent le degré $2$ : que devient leur résultant ?`,
            r`Une racine commune existe dans une extension de $\mathbb{F}_p$ si et seulement si $p$ divise l'entier $\operatorname{Res}(A, B)$. Pour deux trinômes unitaires, calculez le déterminant de Sylvester $4 \times 4$.`,
            r`Le déterminant de Sylvester donne $\operatorname{Res}(A, B) = ${res}$. $A$ et $B$ sont unitaires, donc le résultant des réductions est la réduction du résultant : il est nul si et seulement si $p$ divise $${n}$, dont le plus grand facteur premier est $${p}$. Modulo $${p}$, $A$ et $B$ sont distincts : leur PGCD est de degré $1$, donc la racine commune est bien dans $\mathbb{F}_{${p}}$.`, p);
        },
        menteurs() {
          // n = pq, p^2 ou pqr ; le nombre de menteurs est choisi d'abord, avec un poids limité pour les plus fréquents
          const par = {}, PR = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43];
          const range = (l, n, g) => { const c = g.reduce((x, y) => x * y, 1); (par[c] = par[c] || []).push({ l, n, g, c }); };
          PR.forEach((p, i) => {
            if (p > 3 && p < 38) range([p, p], p * p, [p - 1]);
            PR.slice(i + 1).forEach((q, j) => {
              if (p * q < 1500) range([p, q], p * q, [p, q].map((x) => U.gcd(p * q - 1, x - 1)));
              PR.slice(i + j + 2).forEach((s) => { const n = p * q * s; if (n < 1500) range([p, q, s], n, [p, q, s].map((x) => U.gcd(n - 1, x - 1))); });
            });
          });
          const { l, n, g, c } = pick(pick(Object.values(par).flatMap((x) => Array(Math.min(x.length, 5)).fill(x))));
          const carre = l[0] === l[1], ph = carre ? n - l[0] : l.reduce((x, y) => x * (y - 1), 1);
          return ask(id, t, 'Compter les menteurs du test de Fermat', 'Tester la primalité',
            r`Soit $n = ${n}$. Combien d'entiers $a \in \{1, \dots, ${n - 1}\}$ vérifient $a^{${n - 1}} \equiv 1 \pmod{${n}}$, bien que $n$ soit composé ?`,
            $(c), [$(ph), $(2 * c), $(c + 1), $(sum(g) + 1), $(U.gcd(n - 1, ph) + 2)],
            carre ? r`$${n} = ${l[0]}^2$ : quelle est la structure du groupe $(\mathbb{Z}/${n}\mathbb{Z})^\times$ ?` : r`$${n} = ${l.join(r` \times `)}$ : utilisez le théorème chinois.`,
            r`Dans un groupe cyclique d'ordre $m$, l'équation $x^k = 1$ a $\operatorname{pgcd}(k, m)$ solutions.`,
            carre ? r`$${l[0]}$ est premier impair, donc $(\mathbb{Z}/${l[0]}^2\mathbb{Z})^\times$ est cyclique d'ordre $${l[0]} \times ${l[0] - 1} = ${ph}$. L'équation $a^{${n - 1}} = 1$ y a $\operatorname{pgcd}(${n - 1}, ${ph}) = ${c}$ solutions. Un tel $a$ est nécessairement inversible modulo $n$ : il y a $${c}$ menteurs.`
              : r`$(\mathbb{Z}/${n}\mathbb{Z})^\times \cong ${l.map((x) => r`\mathbb{F}_{${x}}^\times`).join(r` \times `)}$, produit de groupes cycliques d'ordres ${l.slice(0, -1).map((x) => `$${x - 1}$`).join(', ')} et $${l[l.length - 1] - 1}$. Les nombres de solutions dans ces groupes sont ${l.map((x, i) => r`$\operatorname{pgcd}(${n - 1}, ${x - 1}) = ${g[i]}$`).join(', ')}, soit $${g.join(r` \times `)} = ${c}$ au total. Un tel $a$ est nécessairement inversible modulo $n$.${c === ph ? r` Tous les éléments inversibles sont donc des menteurs : $${n}$ est un nombre de Carmichael.` : ''}`, c);
        },
        ordre() {
          const [q, dec] = pick([[9, '3^2'], [16, '2^4'], [25, '5^2'], [27, '3^3'], [32, '2^5'], [49, '7^2'], [64, '2^6'], [81, '3^4'], [121, '11^2'], [125, '5^3']]);
          const m = q - 1;
          if (Math.random() < 0.5) {
            const k = R(4, 40), g = U.gcd(k, m);
            return ask(id, t, 'Équation dans un groupe multiplicatif fini', 'Calculer dans un corps fini',
              r`Combien l'équation $x^{${k}} = 1$ a-t-elle de solutions dans le corps $\mathbb{F}_{${q}}$, où $${q} = ${dec}$ ?`,
              $(g), [$(k), $(m), $(g + 1), $(2 * g), $(phi(g) + 3)],
              r`Quelle est la structure du groupe $\mathbb{F}_{${q}}^\times$ ?`,
              r`Il est cyclique d'ordre $${m}$. Écrivez $x = \gamma^j$ avec $\gamma$ un générateur.`,
              r`$\mathbb{F}_{${q}}^\times$ est cyclique d'ordre $${m}$, engendré par $\gamma$. $(\gamma^j)^{${k}} = 1$ si et seulement si $${m}$ divise $${k}j$, c'est-à-dire si $j$ est multiple de $\frac{${m}}{\operatorname{pgcd}(${k}, ${m})}$. Il y a donc $\operatorname{pgcd}(${k}, ${m}) = ${g}$ solutions.`, g);
          }
          const divs = [];
          for (let i = 3; i <= m; i++) if (m % i === 0) divs.push(i);
          const N = pick(divs), f = phi(N);
          return ask(id, t, 'Éléments d\'ordre donné dans un corps fini', 'Calculer dans un corps fini',
            r`Combien d'éléments du groupe multiplicatif $\mathbb{F}_{${q}}^\times$, où $${q} = ${dec}$, sont d'ordre exactement $${N}$ ?`,
            $(f), [$(N), $(m / N), $(f + 1), $(N - 1), $(2 * f)],
            r`Quelle est la structure du groupe $\mathbb{F}_{${q}}^\times$ ?`,
            r`Il est cyclique d'ordre $${m}$, multiple de $${N}$ : il contient un unique sous-groupe d'ordre $${N}$, lui-même cyclique.`,
            r`$\mathbb{F}_{${q}}^\times$ est cyclique d'ordre $${m} = ${m / N} \times ${N}$. Ses éléments d'ordre $${N}$ sont les générateurs de son unique sous-groupe d'ordre $${N}$ : il y en a $\varphi(${N}) = ${f}$. Ce sont les racines primitives $${N}$-ièmes de l'unité dans $\mathbb{F}_{${q}}$.`, f);
        }
      };
      const byTier = {
        1: ['exponentiation', 'inverse', 'hamming'],
        2: ['rsa', 'distance', 'fourier'],
        3: ['resultant', 'inverseCorps', 'secret'],
        4: ['premierCommun', 'menteurs', 'ordre', 'secret']
      };
      return fam[pick(byTier[t])]();
    }
  };

  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
