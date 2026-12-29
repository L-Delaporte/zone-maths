/**
 * Agrégation : générateurs dédiés de dualité et groupe linéaire (agreg-01), groupes (agreg-03), groupes et géométrie (agreg-04).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_groupes.js.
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
  const prod = (l) => l.reduce((x, y) => x * y, 1);
  /** Fraction réduite en saisie : plain(6, -4) -> "-3/2" */
  const plain = (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  };
  /** Couple ou triplet de fractions [[n, d], …] : LaTeX et saisie */
  const tupTex = (l) => `(${l.map(([n, d]) => U.frac(n, d)).join(' ; ')})`;
  const tupIn = (l) => `(${l.map(([n, d]) => plain(n, d)).join(';')})`;
  const vec = (l) => `(${l.join(' ; ')})`;
  const divisors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  const phi = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => U.gcd(k, n) === 1).length;
  const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));

  /** exact : saisie attendue ; null : question à choix ; sans exact : conversion automatique si la réponse s'y prête */
  function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = String(exact);
      // « à rotation près » serait pris pour une demande de valeur arrondie
      if (instruction || /\bprès/.test(statement)) q.exactInstruction = instruction || 'Saisir un nombre entier.';
    }
    return U.applyExactPolicy(q, t);
  }

  /** Rang par élimination, coefficients entiers (sans division) */
  function rank(rows) {
    const M = rows.map((l) => l.slice());
    let rk = 0;
    for (let c = 0; c < M[0].length && rk < M.length; c++) {
      const p = M.findIndex((l, i) => i >= rk && l[c] !== 0);
      if (p < 0) continue;
      [M[rk], M[p]] = [M[p], M[rk]];
      for (let i = rk + 1; i < M.length; i++) {
        const f = M[i][c];
        if (f) M[i] = M[i].map((x, j) => x * M[rk][c] - f * M[rk][j]);
      }
      rk++;
    }
    return rk;
  }

  /** Cycles d'une permutation donnée par ses images (indices à partir de 1), points fixes compris */
  function cyclesOf(img) {
    const seen = new Set(), out = [];
    for (let i = 1; i < img.length; i++) {
      if (seen.has(i)) continue;
      const c = [];
      for (let j = i; !seen.has(j); j = img[j]) { seen.add(j); c.push(j); }
      out.push(c);
    }
    return out;
  }
  const cycTex = (cs) => cs.filter((c) => c.length > 1).map((c) => `(${c.join(r`\;`)})`).join('') || r`\mathrm{id}`;
  const lcmAll = (l) => l.reduce((x, y) => U.lcm(x, y), 1);

  /** Partitions de n en parts décroissantes */
  const partitions = (n, max) => (n === 0 ? [[]] : Array.from({ length: Math.min(n, max || n) }, (_, i) => i + 1)
    .flatMap((k) => partitions(n - k, k).map((p) => [k, ...p])));

  /** Nombre complexe a + ib à coefficients entiers */
  const cpx = (a, b) => (b === 0 ? String(a) : U.poly([[a, ''], [b, 'i']]));

  /** Types de rotations conservant un solide : [nombre, cycles sur les emplacements] */
  const SOLIDS = [
    { nom: r`les faces d'un cube`, n: 6, types: [[1, 6], [6, 3], [3, 4], [6, 3], [8, 2]], ordre: 24 },
    { nom: r`les sommets d'un cube`, n: 8, types: [[1, 8], [6, 2], [3, 4], [6, 4], [8, 4]], ordre: 24 },
    { nom: r`les arêtes d'un cube`, n: 12, types: [[1, 12], [6, 3], [3, 6], [6, 7], [8, 4]], ordre: 24 },
    { nom: r`les faces d'un tétraèdre régulier`, n: 4, types: [[1, 4], [8, 2], [3, 2]], ordre: 12 },
    { nom: r`les arêtes d'un tétraèdre régulier`, n: 6, types: [[1, 6], [8, 2], [3, 4]], ordre: 12 }
  ];

  const DEDICATED = {
    /** Dualité, déterminants, opérations élémentaires, groupe linéaire */
    'agreg-01'(t, id) {
      const fam = {
        /** Règles de calcul : homogénéité, transposée, inverse, comatrice */
        regles() {
          const n = R(2, 5), a = pick([2, 3, -2, -3, 4, 5]), b = pick([2, -2, 3, 5, -5]), l = pick([2, -2, 3, -1]);
          const s = r`Soit $A$ et $B$ dans $\mathcal{M}_{${n}}(\mathbb{R})$ telles que $\det A = ${a}$ et $\det B = ${b}$. `;
          const ln = Math.pow(l, n);
          const homog = r`Le facteur $${l}$ multiplie chacune des $${n}$ colonnes : combien de fois sort-il du déterminant ?`, signe = r`Reprenez les signes, en particulier celui des puissances de nombres négatifs.`;
          const v = pick([
            { e: r`\det(${l === -1 ? '-' : l}AB^{-1})`, num: ln * a, den: b,
              d: [[l * a, b, homog], [ln * a * b, 1, r`Vous avez multiplié par $\det B$ : que vaut $\det(B^{-1})$ ?`], [a, b, r`Vous avez oublié le facteur $${l}$ placé devant la matrice.`], [-ln * a, b, signe]], why: r`$\det(${l === -1 ? '-' : l}AB^{-1}) = ${U.paren(l)}^{${n}} \det(A) \det(B)^{-1}$` },
            { e: r`\det(${l === -1 ? '-' : l}A^{\mathsf T}A)`, num: ln * a * a, den: 1,
              d: [[l * a * a, 1, homog], [ln * a, 1, r`Il y a deux facteurs, $A^{\mathsf T}$ et $A$ : que vaut le déterminant de chacun ?`], [ln, 1, r`Vous avez traité $A^{\mathsf T}$ comme l'inverse de $A$ : c'est le cas seulement si $A$ est orthogonale.`], [a * a, 1, r`Vous avez oublié le facteur $${l}$ placé devant la matrice.`], [-ln * a * a, 1, signe]], why: r`$\det(A^{\mathsf T}) = \det(A)$, donc $\det(${l === -1 ? '-' : l}A^{\mathsf T}A) = ${U.paren(l)}^{${n}} \det(A)^2$` },
            { e: r`\det(\operatorname{com}(A))`, num: Math.pow(a, n - 1), den: 1,
              d: [[Math.pow(a, n), 1, r`C'est le déterminant de $\det(A)I_{${n}} = A\operatorname{com}(A)^{\mathsf T}$, produit de deux matrices : que vaut celui du second facteur ?`], [a, 1, r`La comatrice n'a pas toujours le même déterminant que $A$ : partez de $A\operatorname{com}(A)^{\mathsf T} = \det(A)I_{${n}}$.`], [1, a, r`C'est le déterminant de $A^{-1}$. Or $\operatorname{com}(A)^{\mathsf T} = \det(A)A^{-1}$.`], [-Math.pow(a, n - 1), 1, signe]], why: r`$A\operatorname{com}(A)^{\mathsf T} = \det(A) I_{${n}}$, donc $\det(A)\det(\operatorname{com}(A)) = \det(A)^{${n}}$ et $\det(\operatorname{com}(A)) = \det(A)^{${n - 1}}$` },
            { e: r`\det(B^{-1}A^2B^2)`, num: a * a * b, den: 1,
              d: [[a * a * b * b * b, 1, r`Vous avez compté $\det(B^{-1})$ comme $\det B$ : quel est le lien entre ces deux nombres ?`], [a * a, 1, r`Vous avez fait disparaître $B$ : les facteurs $B^{-1}$ et $B^2$ se compensent-ils entièrement ?`], [a * b, 1, r`Vous avez compté $A$ une seule fois : que vaut $\det(A^2)$ ?`], [-a * a * b, 1, signe]], why: r`$\det(B^{-1}A^2B^2) = \det(B)^{-1}\det(A)^2\det(B)^2 = \det(A)^2\det(B)$` }
          ]);
          return ask(id, t, 'Règles de calcul sur les déterminants', 'Appliquer les propriétés du déterminant',
            s + r`Calculez $${v.e}$.`,
            `$${U.frac(v.num, v.den)}$`, v.d.map(([x, y, m]) => [`$${U.frac(x, y)}$`, m]),
            r`Le déterminant est multiplicatif, mais il n'est pas linéaire.`,
            r`Pour $M \in \mathcal{M}_{${n}}(\mathbb{R})$, $\det(\lambda M) = \lambda^{${n}}\det M$.`,
            r`${v.why}. Avec $\det A = ${a}$ et $\det B = ${b}$, on trouve $${U.frac(v.num, v.den)}$.`, plain(v.num, v.den));
        },
        /** Valeur d'une forme de la base duale */
        coordDuale() {
          let P, d;
          const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
          do {
            P = [0, 1, 2].map(() => [R(-1, 2), R(-1, 2), R(-1, 2)]);
            d = det3(P);
          } while (Math.abs(d) < 1 || Math.abs(d) > 3 || sum(P.flat().map((x) => (x ? 1 : 0))) < 5);
          const c = [R(-4, 4), R(-4, 4), R(-4, 4)], k = R(0, 2);
          const v = [0, 1, 2].map((j) => c[0] * P[0][j] + c[1] * P[1][j] + c[2] * P[2][j]);
          return ask(id, t, 'Forme coordonnée d\'une base', 'Déterminer une base duale',
            r`Dans $\mathbb{R}^3$, on considère la base $e_1 = ${vec(P[0])}$, $e_2 = ${vec(P[1])}$, $e_3 = ${vec(P[2])}$ et sa base duale $(e_1^*, e_2^*, e_3^*)$. Calculez $e_${k + 1}^*(v)$ pour $v = ${vec(v)}$.`,
            `$${c[k]}$`, [`$${c[(k + 1) % 3]}$`, `$${c[(k + 2) % 3]}$`, `$${v[k]}$`, `$${-c[k]}$`, `$${sum(v.map((x, j) => x * P[k][j]))}$`],
            r`$e_${k + 1}^*(v)$ n'est pas un produit scalaire avec $e_${k + 1}$ : c'est une coordonnée de $v$.`,
            r`Résolvez $v = ae_1 + be_2 + ce_3$ : la valeur cherchée est ${['$a$', '$b$', '$c$'][k]}.`,
            r`On résout $v = ae_1 + be_2 + ce_3$, système de déterminant $${d}$ (non nul). On trouve $(a, b, c) = ${vec(c)}$, ce que l'on vérifie en recalculant $v$. Donc $e_${k + 1}^*(v) = ${c[k]}$.`, c[k]);
        },
        /** det(id + f(.)a) = 1 + f(a) */
        perturbation() {
          const f = [NZ(-3, 3), NZ(-3, 3), R(-3, 3)], a = [R(-3, 3), NZ(-3, 3), NZ(-3, 3)];
          const fa = sum(f.map((x, i) => x * a[i]));
          const F = U.poly([[f[0], 'x'], [f[1], 'y'], [f[2], 'z']]);
          const nat = fa === 0 ? 'C\'est une transvection.' : fa === -1 ? 'L\'application n\'est pas inversible.' : r`C'est une dilatation de rapport $${1 + fa}$.`;
          return ask(id, t, 'Déterminant d\'une perturbation de rang 1', 'Distinguer transvections et dilatations',
            r`Dans $\mathbb{R}^3$, soit $f$ la forme linéaire $(x, y, z) \mapsto ${F}$ et $a = ${vec(a)}$. Calculez le déterminant de l'endomorphisme $u : v \mapsto v + f(v)a$.`,
            `$${1 + fa}$`, [`$${fa}$`, `$${1 - fa}$`, '$1$', `$${2 + fa}$`],
            r`$u$ fixe tous les vecteurs du plan $\ker f$ : choisissez une base adaptée.`,
            r`Dans une base dont les deux premiers vecteurs sont dans $\ker f$, la matrice de $u$ est triangulaire. Que vaut son dernier coefficient diagonal ?`,
            r`Soit $e$ tel que $f(e) = 1$ et $(e_1, e_2)$ une base de $\ker f$. Alors $u(e) = e + a$ et $a - f(a)e \in \ker f$ : dans la base $(e_1, e_2, e)$, la matrice de $u$ est triangulaire, de coefficients diagonaux $1, 1, 1 + f(a)$. Ici $f(a) = ${f.map((x, i) => `${i ? U.paren(x) : x} \\times ${U.paren(a[i])}`).join(' + ')} = ${fa}$, donc $\det u = ${1 + fa}$. ${nat}`, 1 + fa);
        },
        /** Matrice a sur la diagonale, b ailleurs */
        deuxCoefficients() {
          const n = R(3, 6), b = NZ(-3, 3);
          let a = R(-4, 5);
          while (a === b) a = R(-4, 5);
          const v = Math.pow(a - b, n - 1) * (a + (n - 1) * b);
          return ask(id, t, 'Déterminant d\'une matrice à deux coefficients', 'Calculer un déterminant par opérations élémentaires',
            r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{R})$ la matrice dont tous les coefficients diagonaux valent $${a}$ et tous les autres $${b}$. Calculez $\det A$.`,
            `$${v}$`, [`$${Math.pow(a - b, n)}$`, `$${Math.pow(a - b, n - 1) * (a + n * b)}$`, `$${-v}$`, `$${Math.pow(a, n) - Math.pow(b, n)}$`],
            r`Ajoutez toutes les colonnes à la première : que remarquez-vous ?`,
            r`Après $C_1 \leftarrow C_1 + \dots + C_{${n}}$, la première colonne est constante ; retranchez ensuite la première ligne aux autres.`,
            r`Après $C_1 \leftarrow C_1 + \dots + C_{${n}}$, la première colonne a tous ses coefficients égaux à $${a} ${U.formatSign((n - 1) * b)} = ${a + (n - 1) * b}$. Les opérations $L_i \leftarrow L_i - L_1$ donnent une matrice triangulaire, dont les autres coefficients diagonaux valent $${a} ${U.formatSign(-b)} = ${a - b}$. Donc $\det A = ${U.paren(a + (n - 1) * b)} \times ${U.paren(a - b)}^{${n - 1}} = ${v}$.`, v);
        },
        /** Dimension d'une intersection de noyaux de formes éventuellement liées */
        noyaux() {
          const n = R(4, 6), p = R(3, 4);
          const form = () => { let f; do f = Array.from({ length: n }, () => pick([-2, -1, 0, 0, 1, 1, 2])); while (f.filter((x) => x).length < 2); return f; };
          const fs = [form(), form()];
          while (fs.length < p) {
            if (Math.random() < 0.6) {
              const a = pick([1, -1, 2]), b = pick([1, -1, 1, -2]);
              const g = fs[0].map((x, i) => a * x + b * fs[1][i]);
              if (g.some((x) => x)) fs.push(g);
            } else fs.push(form());
          }
          const rk = rank(fs);
          const list = fs.map((f, i) => r`$\varphi_${i + 1} = ${U.poly(f.map((c, j) => [c, `x_${j + 1}`]))}$`).join(', ');
          return ask(id, t, 'Dimension d\'une intersection de noyaux', 'Utiliser l\'orthogonalité',
            r`Sur $\mathbb{R}^{${n}}$, on considère les formes linéaires ${list}. Quelle est la dimension de l'intersection de leurs noyaux ?`,
            `$${n - rk}$`, [`$${n - p}$`, `$${rk}$`, `$${n - rk + 1}$`, `$${n - 1}$`, `$${n - rk - 1}$`],
            r`Le nombre de formes ne suffit pas : il faut leur rang.`,
            r`Échelonnez la matrice dont les lignes sont les coefficients des ${p} formes.`,
            r`La matrice des coefficients (une ligne par forme) est de rang $${rk}$${rk < p ? r` : les formes sont liées` : ''}. La dimension de l'intersection des noyaux est $${n} - ${rk} = ${n - rk}$.`, n - rk);
        },
        /** Déterminant tridiagonal à coefficients constants */
        tridiagonal() {
          const n = R(4, 6), a = R(1, 4), b = pick([-2, -1, 1, 2]), c = pick([-2, -1, 1, 2, 3]);
          const D = [1, a];
          for (let k = 2; k <= n; k++) D.push(a * D[k - 1] - b * c * D[k - 2]);
          const rec = U.poly([[a, 'D_{k-1}'], [-b * c, 'D_{k-2}']]);
          return ask(id, t, 'Déterminant tridiagonal', 'Calculer un déterminant par récurrence',
            r`Soit $D_n$ le déterminant de la matrice de taille $n$ dont les coefficients diagonaux valent $${a}$, ceux juste au-dessus de la diagonale $${b}$, ceux juste au-dessous $${c}$, et tous les autres $0$. Calculez $D_{${n}}$.`,
            `$${D[n]}$`, [`$${Math.pow(a, n)}$`, `$${D[n - 1]}$`, `$${-D[n]}$`, `$${a * D[n - 1] + b * c * D[n - 2]}$`],
            r`Développez selon la dernière ligne : quelle relation lie $D_k$, $D_{k-1}$ et $D_{k-2}$ ?`,
            r`La relation est $D_k = ${rec}$, avec $D_1 = ${a}$ et $D_2 = ${D[2]}$.`,
            r`En développant selon la dernière ligne, puis selon la dernière colonne du second mineur, $D_k = ${rec}$. À partir de $D_1 = ${a}$ et $D_2 = ${D[2]}$, on obtient $${D.slice(3).map((x, i) => `D_{${i + 3}} = ${x}`).join('$, $')}$.`, D[n]);
        },
        /** Coefficient d'une formule de quadrature exacte sur R_2[X] : base antéduale (Lagrange) */
        quadrature() {
          const x = U.pickDistinct([-2, -1, 0, 1, 2, 3], 3).sort((u, v) => u - v);
          const [A, B] = pick([[0, 1], [-1, 1], [0, 2], [-1, 2], [1, 2]]);
          const i = R(0, 2), [p, q] = x.filter((_, j) => j !== i);
          const num = 2 * (B ** 3 - A ** 3) - 3 * (p + q) * (B * B - A * A) + 6 * p * q * (B - A);
          const den = 6 * (x[i] - p) * (x[i] - q);
          const lag = `\\frac{${[p, q].map((v) => (v === 0 ? 'X' : `(X ${U.formatSign(-v)})`)).join('')}}{${(x[i] - p) * (x[i] - q)}}`;
          const wrong = (k) => `$${U.frac(num + k * den / Math.abs(den), den)}$`;
          return ask(id, t, 'Coefficient d\'une formule de quadrature', 'Exploiter une base du dual',
            r`Il existe des réels uniques $\alpha, \beta, \gamma$ tels que, pour tout $P \in \mathbb{R}_2[X]$, $\displaystyle\int_{${A}}^{${B}} P(t)\,\mathrm{d}t = \alpha P(${x[0]}) + \beta P(${x[1]}) + \gamma P(${x[2]})$. Calculez $${['\\alpha', '\\beta', '\\gamma'][i]}$.`,
            `$${U.frac(num, den)}$`, [wrong(6), wrong(-6), `$${U.frac(-num, den)}$`, `$${U.frac(B - A, 3)}$`, wrong(12)],
            r`Les trois évaluations forment une base du dual de $\mathbb{R}_2[X]$. Quelle est sa base antéduale ?`,
            r`Appliquez la formule au polynôme de degré $2$ qui vaut $1$ en $${x[i]}$ et s'annule en $${p}$ et en $${q}$.`,
            r`Le polynôme $L = ${lag}$ vaut $1$ en $${x[i]}$ et s'annule en $${p}$ et $${q}$. En appliquant la formule à $L$, le coefficient cherché est $\displaystyle\int_{${A}}^{${B}} L(t)\,\mathrm{d}t = ${U.frac(num, den)}$.`, plain(num, den));
        },
        /** Nombre de matrices de rang donné, ou de déterminant 1, sur un corps fini */
        corpsFini() {
          const [m, n, q] = pick([[2, 2, 2], [2, 2, 3], [2, 2, 5], [2, 2, 7], [2, 3, 2], [2, 3, 3], [2, 3, 5], [3, 2, 3], [3, 2, 2], [3, 3, 2], [3, 3, 3], [2, 4, 2], [2, 4, 3], [4, 2, 2], [3, 4, 2]]);
          const cnt = (k) => {
            let N = 1, Dn = 1;
            for (let i = 0; i < k; i++) { N *= (q ** m - q ** i) * (q ** n - q ** i); Dn *= q ** k - q ** i; }
            return N / Dn;
          };
          if (m === n && q > 2 && Math.random() < 0.4) {
            const g = cnt(n), s = g / (q - 1);
            return ask(id, t, 'Dénombrer des matrices sur un corps fini', 'Dénombrer en algèbre linéaire',
              r`Combien y a-t-il de matrices de déterminant $1$ dans $\mathcal{M}_{${n}}(\mathbb{F}_{${q}})$ ?`,
              `$${s}$`, [`$${g}$`, `$${q ** (n * n - 1)}$`, `$${s + q}$`, `$${s * q}$`],
              r`Comptez d'abord les matrices inversibles, colonne par colonne.`,
              r`Le déterminant est un morphisme surjectif de $GL_{${n}}(\mathbb{F}_{${q}})$ sur $\mathbb{F}_{${q}}^*$, qui a $${q - 1}$ éléments.`,
              r`$|GL_{${n}}(\mathbb{F}_{${q}})| = ${Array.from({ length: n }, (_, i) => `(${q ** n} - ${q ** i})`).join('')} = ${g}$. $SL_{${n}}(\mathbb{F}_{${q}})$ est le noyau du déterminant, surjectif sur $\mathbb{F}_{${q}}^*$ : son ordre est $\frac{${g}}{${q - 1}} = ${s}$.`, s);
          }
          const k = R(1, Math.min(m, n)), v = cnt(k);
          return ask(id, t, 'Dénombrer des matrices sur un corps fini', 'Dénombrer en algèbre linéaire',
            r`Combien y a-t-il de matrices de rang $${k}$ dans $\mathcal{M}_{${m},${n}}(\mathbb{F}_{${q}})$ ?`,
            `$${v}$`, [`$${v * (q === 2 ? 2 : q - 1)}$`, `$${q ** (m * n) - v}$`, `$${v + q}$`, `$${q ** (m * n) - 1}$`],
            r`Une matrice de rang $${k}$ est déterminée par son image, sous-espace de dimension $${k}$ de $\mathbb{F}_{${q}}^{${m}}$, et par une application surjective sur cette image.`,
            k === 1 ? r`Une matrice de rang $1$ s'écrit $XY^{\mathsf T}$ avec deux colonnes non nulles : quels couples $(X, Y)$ donnent la même matrice ?`
              : r`Le nombre de familles libres de $${k}$ vecteurs dans $\mathbb{F}_q^N$ est $${Array.from({ length: k }, (_, i) => `(q^N - ${['1', 'q', 'q^2'][i]})`).join('')}$.`,
            k === 1 ? r`Une matrice de rang $1$ s'écrit $XY^{\mathsf T}$ avec $X$ et $Y$ non nuls, et les couples qui donnent la même matrice sont les $(\lambda X, \lambda^{-1}Y)$, $\lambda \in \mathbb{F}_{${q}}^*$. Il y a donc $\frac{(${q}^{${m}} - 1)(${q}^{${n}} - 1)}{${q} - 1} = ${v}$ matrices de rang $1$.` : r`Notons $\ell(N)$ le nombre de familles libres de $${k}$ vecteurs de $\mathbb{F}_{${q}}^N$. Il y a $\frac{\ell(${m})}{\ell(${k})}$ sous-espaces de dimension $${k}$ dans $\mathbb{F}_{${q}}^{${m}}$, et $\ell(${n})$ applications linéaires surjectives de $\mathbb{F}_{${q}}^{${n}}$ sur un espace de dimension $${k}$ (matrices $${k} \times ${n}$ de rang $${k}$). Le nombre cherché est $\frac{\ell(${m})\,\ell(${n})}{\ell(${k})} = ${v}$.`, v);
        },
        /** Dimension d'un espace de solutions d'équations matricielles */
        equationsMatricielles() {
          const n = R(4, 7), a = R(1, n - 1), b = R(1, n - 1);
          const both = Math.random() < 0.5;
          const v = both ? (n - a) * (n - b) : n * n - a * b;
          return ask(id, t, 'Dimension d\'un espace de matrices défini par des équations', 'Utiliser le rang d\'une matrice',
            r`Soit $A, B \in \mathcal{M}_{${n}}(\mathbb{R})$ telles que $\operatorname{rg} A = ${a}$ et $\operatorname{rg} B = ${b}$. Quelle est la dimension de l'espace des matrices $M \in \mathcal{M}_{${n}}(\mathbb{R})$ telles que ${both ? '$AM = 0$ et $MB = 0$' : '$AMB = 0$'} ?`,
            `$${v}$`, [`$${both ? n * n - a * b : (n - a) * (n - b)}$`, `$${a * b}$`, `$${n * n - a - b}$`, `$${v + 1}$`, `$${n * (n - a)}$`],
            both ? r`Traduisez les deux conditions en termes d'image et de noyau de $M$.` : r`Remplacez $A$ et $B$ par des matrices équivalentes simples.`,
            both ? r`$\operatorname{Im} M \subset \ker A$ et $\operatorname{Im} B \subset \ker M$ : $M$ induit une application de $\mathbb{R}^{${n}}/\operatorname{Im} B$ dans $\ker A$.` : r`Avec $A = PJ_{${a}}Q$ et $B = P'J_{${b}}Q'$, la condition porte sur un bloc de la matrice $QMP'$.`,
            both ? r`Les conditions équivalent à $\operatorname{Im} M \subset \ker A$ et $\operatorname{Im} B \subset \ker M$. L'espace cherché est isomorphe à $\mathcal{L}(\mathbb{R}^{${n}}/\operatorname{Im} B, \ker A)$, de dimension $(${n} - ${b})(${n} - ${a}) = ${v}$.`
              : r`On écrit $A = PJ_{${a}}Q$ et $B = P'J_{${b}}Q'$. La condition équivaut à $J_{${a}}NJ_{${b}} = 0$ avec $N = QMP'$ : le bloc $${a} \times ${b}$ en haut à gauche de $N$ est nul. La dimension est $${n}^2 - ${a} \times ${b} = ${v}$.`, v);
        },
        /** Paramètre pour lequel id + f(.)a est une transvection */
        parametre() {
          const f = [NZ(-4, 4), NZ(-4, 4), NZ(-4, 4)], p = NZ(-4, 4), q = R(-4, 4);
          const num = -(f[0] * p + f[1] * q), den = f[2];
          const F = U.poly([[f[0], 'x'], [f[1], 'y'], [f[2], 'z']]);
          return ask(id, t, 'Paramètre d\'une transvection', 'Distinguer transvections et dilatations',
            r`Dans $\mathbb{R}^3$, soit $f : (x, y, z) \mapsto ${F}$ et $a = (${p} ; ${q} ; m)$. Pour quelle valeur du réel $m$ l'endomorphisme $v \mapsto v + f(v)a$ est-il une transvection ?`,
            `$${U.frac(num, den)}$`, [`$${U.frac(-num, den)}$`, `$${U.frac(num - 1, den)}$`, `$${U.frac(num + 1, den)}$`, `$${U.frac(num + 2, den)}$`],
            r`Une transvection et une dilatation fixent toutes deux un hyperplan : comment les distinguer ?`,
            r`Le déterminant de $v \mapsto v + f(v)a$ vaut $1 + f(a)$.`,
            r`L'endomorphisme fixe $\ker f$ et son déterminant est $1 + f(a)$. Comme $f \neq 0$ et $a \neq 0$, c'est une transvection si et seulement si $f(a) = 0$, c'est-à-dire $${U.poly([[f[0] * p + f[1] * q, ''], [f[2], 'm']])} = 0$, soit $m = ${U.frac(num, den)}$.`, plain(num, den));
        }
      };
      const byTier = {
        1: ['regles', 'coordDuale', 'perturbation'],
        2: ['noyaux', 'coordDuale', 'deuxCoefficients', 'tridiagonal'],
        3: ['quadrature', 'corpsFini', 'equationsMatricielles', 'tridiagonal'],
        4: ['corpsFini', 'equationsMatricielles', 'quadrature', 'parametre']
      };
      return fam[pick(byTier[t])]();
    },

    /** Groupes, actions, permutations */
    'agreg-03'(t, id) {
      const randCycle = (n, len) => U.pickDistinct(Array.from({ length: n }, (_, i) => i + 1), len);
      /** Images d'une permutation aléatoire de {1, …, n} (indice 0 inutilisé), différente de l'identité */
      const randPerm = (n) => { let p; do p = [0, ...U.shuffleArray(Array.from({ length: n }, (_, i) => i + 1))]; while (p.every((x, i) => x === i)); return p; };
      /** Permutation de type donné, à support aléatoire */
      const ofType = (type) => {
        const pts = U.shuffleArray(Array.from({ length: sum(type) }, (_, i) => i + 1));
        const cs = [];
        type.forEach((l) => cs.push(pts.splice(0, l)));
        return cs;
      };
      const centralizer = (type) => prod([...new Set(type)].map((k) => { const m = type.filter((x) => x === k).length; return k ** m * fact(m); }));
      const centTex = (type) => [...new Set(type)].map((k) => { const m = type.filter((x) => x === k).length; return `(${k}^{${m}} \\times ${m}!)`; }).join(r` \times `);
      const NECK = [[3, 5], [3, 6], [4, 5], [5, 5], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2], [12, 2]];
      const fam = {
        /** Ordre d'un produit de cycles, à supports disjoints ou non */
        ordre() {
          const n = R(6, 9);
          let cs;
          if (t === 1) {
            const l1 = R(2, 5), l2 = R(2, Math.min(5, n - l1));
            const pts = randCycle(n, l1 + l2);
            cs = [pts.slice(0, l1), pts.slice(l1)];
          } else cs = [randCycle(n, R(3, 5)), randCycle(n, R(2, 5))];
          const img = Array.from({ length: n + 1 }, (_, i) => i);
          for (let i = 1; i <= n; i++) {
            let x = i;
            [...cs].reverse().forEach((c) => { const k = c.indexOf(x); if (k >= 0) x = c[(k + 1) % c.length]; });
            img[i] = x;
          }
          const dec = cyclesOf(img), ls = dec.map((c) => c.length), o = lcmAll(ls);
          return ask(id, t, 'Ordre d\'un produit de cycles', 'Décomposer une permutation',
            r`Quel est l'ordre de $\sigma = ${cycTex(cs)}$ dans $\mathfrak{S}_{${n}}$ ? (On compose de droite à gauche.)`,
            `$${o}$`, [`$${cs[0].length * cs[1].length}$`, `$${U.lcm(cs[0].length, cs[1].length)}$`, `$${cs[0].length + cs[1].length}$`, `$${2 * o}$`, `$${o + 1}$`],
            t === 1 ? r`Les supports sont-ils disjoints ?` : r`Vérifiez d'abord si les supports sont disjoints ; sinon, calculez les images une à une.`,
            r`Une fois $\sigma$ écrite en cycles à supports disjoints, son ordre est le ppcm des longueurs.`,
            o === 1 ? r`On vérifie que $\sigma = \mathrm{id}$, d'ordre $1$.`
              : r`La décomposition de $\sigma$ en cycles à supports disjoints est $${cycTex(dec)}$. Les longueurs sont $${ls.filter((l) => l > 1).join(', ')}$, de ppcm $${o}$ : c'est l'ordre de $\sigma$.`, o);
        },
        /** Image par une grande puissance */
        puissance() {
          const n = R(7, 9), img = randPerm(n), N = R(50, 2030);
          const dec = cyclesOf(img), big = dec.reduce((x, y) => (y.length > x.length ? y : x));
          const a = pick(big), l = big.length, res = N % l, i = big.indexOf(a), v = big[(i + res) % l];
          return ask(id, t, 'Image par une puissance de permutation', 'Décomposer une permutation',
            r`Soit $\sigma \in \mathfrak{S}_{${n}}$ la permutation dont les images successives $\sigma(1), \dots, \sigma(${n})$ sont $${img.slice(1).join(' ; ')}$. Calculez $\sigma^{${N}}(${a})$.`,
            `$${v}$`, big.filter((x) => x !== v).map((x) => `$${x}$`).concat(dec.flat().filter((x) => x !== v).map((x) => `$${x}$`)).slice(0, 4),
            r`Quelle est l'orbite de $${a}$ sous l'action de $\langle \sigma \rangle$ ?`,
            r`$${a}$ appartient à un cycle de longueur $${l}$ : réduisez l'exposant modulo $${l}$.`,
            r`Le cycle de $\sigma$ contenant $${a}$ est $${cycTex([big])}$, de longueur $${l}$. Or $${N} = ${l} \times ${(N - res) / l} + ${res}$, donc $\sigma^{${N}}(${a}) = \sigma^{${res}}(${a}) = ${v}$.`, v);
        },
        /** Nombre minimal de transpositions : n - c(sigma) */
        transpositions() {
          const n = R(6, 7), img = randPerm(n), dec = cyclesOf(img), v = n - dec.length;
          return ask(id, t, 'Nombre minimal de transpositions', 'Utiliser les générateurs du groupe symétrique',
            r`Soit $\sigma \in \mathfrak{S}_{${n}}$ la permutation dont les images successives $\sigma(1), \dots, \sigma(${n})$ sont $${img.slice(1).join(' ; ')}$. Quel est le plus petit nombre de transpositions dont $\sigma$ est le produit ?`,
            `$${v}$`, [`$${v + 1}$`, `$${dec.length}$`, `$${v + 2}$`, `$${n - 1}$`, `$${n}$`],
            r`Décomposez $\sigma$ en cycles à supports disjoints, sans oublier les points fixes.`,
            r`Multiplier par une transposition change le nombre d'orbites de $\pm 1$ exactement.`,
            r`$\sigma = ${cycTex(dec)}$ a $${dec.length}$ orbite${dec.length > 1 ? 's, points fixes compris' : ''}. L'identité en a $${n}$, et chaque multiplication par une transposition modifie ce nombre de $1$ : il faut au moins $${n} - ${dec.length} = ${v}$ transpositions. Ce nombre suffit, car un cycle de longueur $k$ est un produit de $k - 1$ transpositions.`, v);
        },
        /** Morphismes entre groupes cycliques, ou depuis un produit */
        morphismes() {
          const a = R(4, 30), b = R(4, 30);
          if (t >= 2 && Math.random() < 0.5) {
            const c = R(2, 12), v = U.gcd(a, b) * U.gcd(c, b);
            return ask(id, t, 'Morphismes entre groupes cycliques', 'Utiliser une partie génératrice',
              r`Combien y a-t-il de morphismes de groupes de $\mathbb{Z}/${a}\mathbb{Z} \times \mathbb{Z}/${c}\mathbb{Z}$ dans $\mathbb{Z}/${b}\mathbb{Z}$ ?`,
              `$${v}$`, [`$${U.gcd(a * c, b)}$`, `$${U.gcd(a, b) + U.gcd(c, b)}$`, `$${b}$`, `$${v + 1}$`],
              r`Un morphisme est déterminé par les images de $(\bar 1, \bar 0)$ et de $(\bar 0, \bar 1)$.`,
              r`L'image de $(\bar 1, \bar 0)$ doit être un élément $x$ tel que $${a}x = 0$ dans $\mathbb{Z}/${b}\mathbb{Z}$.`,
              r`On choisit $x$ et $y$ dans $\mathbb{Z}/${b}\mathbb{Z}$ tels que $${a}x = 0$ et $${c}y = 0$ ; ce groupe étant abélien, tout tel couple convient. Le nombre de choix est $\operatorname{pgcd}(${a}, ${b}) = ${U.gcd(a, b)}$ pour $x$ et $\operatorname{pgcd}(${c}, ${b}) = ${U.gcd(c, b)}$ pour $y$. Le nombre de morphismes est donc $${U.gcd(a, b)} \times ${U.gcd(c, b)} = ${v}$.`, v);
          }
          const v = U.gcd(a, b);
          return ask(id, t, 'Morphismes entre groupes cycliques', 'Utiliser une partie génératrice',
            r`Combien y a-t-il de morphismes de groupes de $\mathbb{Z}/${a}\mathbb{Z}$ dans $\mathbb{Z}/${b}\mathbb{Z}$ ?`,
            `$${v}$`, [`$${a}$`, `$${b}$`, `$${U.lcm(a, b)}$`, `$${phi(b)}$`, '$1$'],
            r`Un morphisme est déterminé par l'image de $\bar 1$.`,
            r`L'image $x$ de $\bar 1$ doit vérifier $${a}x = 0$ dans $\mathbb{Z}/${b}\mathbb{Z}$.`,
            r`Un morphisme est déterminé par l'image $x$ de $\bar 1$, qui peut être n'importe quel élément de $\mathbb{Z}/${b}\mathbb{Z}$ tel que $${a}x = 0$. Ces éléments forment l'unique sous-groupe d'ordre $\operatorname{pgcd}(${a}, ${b}) = ${v}$. ${v === 1 ? 'Le seul morphisme est le morphisme nul.' : r`Il y a donc $${v}$ morphismes.`}`, v);
        },
        /** Cardinal d'une classe de conjugaison de S_n */
        classe() {
          const n = R(5, 7);
          const type = pick(partitions(n).filter((p) => p[0] > 1));
          const c = centralizer(type), v = fact(n) / c;
          return ask(id, t, 'Cardinal d\'une classe de conjugaison', 'Décrire une classe de conjugaison',
            r`Combien $\mathfrak{S}_{${n}}$ contient-il de permutations dont les cycles, points fixes compris, ont pour longueurs $${type.join(', ')}$ ?`,
            `$${v}$`, [`$${c}$`, `$${fact(n) / prod(type)}$`, `$${2 * v}$`, `$${v + n}$`],
            r`Ces permutations forment une classe de conjugaison : reliez son cardinal à celui d'un centralisateur.`,
            r`Écrivez les $${n}$ éléments dans des parenthèses de longueurs imposées, puis demandez-vous combien d'écritures donnent la même permutation.`,
            r`Le centralisateur d'une telle permutation est de cardinal $${centTex(type)} = ${c}$ (rotation de chaque cycle, échange des cycles de même longueur). La classe a donc $\frac{${n}!}{${c}} = ${v}$ éléments.`, v);
        },
        /** Cardinal du centralisateur d'une permutation */
        centralisateur() {
          const n = R(5, 7);
          const type = pick(partitions(n).filter((p) => p[0] > 1));
          const c = centralizer(type), cs = ofType(type);
          return ask(id, t, 'Cardinal d\'un centralisateur', 'Déterminer un centralisateur',
            r`Combien d'éléments de $\mathfrak{S}_{${n}}$ commutent avec $\sigma = ${cycTex(cs)}$ ?`,
            `$${c}$`, [`$${prod(type)}$`, `$${fact(n) / c}$`, `$${lcmAll(type)}$`, `$${2 * c}$`],
            r`$g$ commute avec $\sigma$ si et seulement si $g\sigma g^{-1} = \sigma$. Comment agit la conjugaison sur les cycles ?`,
            r`$g$ permute les cycles de même longueur de $\sigma$, points fixes compris, et fait « tourner » chacun d'eux.`,
            r`Les cycles de $\sigma$, points fixes compris, ont pour longueurs $${type.join(', ')}$. S'il y a $m_k$ cycles de longueur $k$, il y a $k^{m_k}m_k!$ façons de les envoyer les uns sur les autres. Le centralisateur est de cardinal $${centTex(type)} = ${c}$.`, c);
        },
        /** Éléments d'ordre donné dans un produit de deux groupes cycliques */
        ordreProduit() {
          const a = R(4, 24), b = R(4, 24);
          const h = (m) => U.gcd(m, a) * U.gcd(m, b); // solutions de m x = 0
          const d = pick(divisors(U.lcm(a, b)).filter((x) => x > 1));
          let v = 0;
          for (let x = 1; x <= a; x++) for (let y = 1; y <= b; y++) if (U.lcm(a / U.gcd(x, a), b / U.gcd(y, b)) === d) v++;
          return ask(id, t, 'Éléments d\'ordre donné dans un produit', 'Calculer des ordres dans un produit',
            r`Combien le groupe $\mathbb{Z}/${a}\mathbb{Z} \times \mathbb{Z}/${b}\mathbb{Z}$ a-t-il d'éléments d'ordre $${d}$ ?`,
            `$${v}$`, [`$${phi(d)}$`, `$${h(d)}$`, `$${2 * v}$`, `$${v + 1}$`, `$${d}$`],
            r`L'ordre de $(x, y)$ est le ppcm des ordres de $x$ et de $y$.`,
            r`Dans $\mathbb{Z}/n\mathbb{Z}$, il y a $\varphi(k)$ éléments d'ordre $k$ pour chaque diviseur $k$ de $n$.`,
            r`On somme $\varphi(k)\varphi(l)$ sur les couples $(k, l)$ tels que $k \mid ${a}$, $l \mid ${b}$ et $\operatorname{ppcm}(k, l) = ${d}$ : ${divisors(a).flatMap((k) => divisors(b).filter((l) => U.lcm(k, l) === d).map((l) => `(${k}, ${l})`)).map((x) => `$${x}$`).join(', ')}. On obtient $${v}$ éléments.`, v);
        },
        /** Nombre minimal de points fixes d'un p-groupe */
        pointsFixes() {
          const p = pick([2, 3, 5, 7]), e = R(1, p === 2 ? 4 : 3), N = R(10, 60), v = N % p;
          return ask(id, t, 'Points fixes d\'un p-groupe', 'Utiliser la formule des classes',
            r`Un groupe $G$ d'ordre $${p ** e}$ agit sur un ensemble $X$ à $${N}$ éléments. Quel est le plus petit nombre possible de points de $X$ fixes par tous les éléments de $G$, quand on considère toutes les actions possibles ?`,
            `$${v}$`, [`$${N % (p ** e) === v ? v + p : N % (p ** e)}$`, `$${p - v}$`, `$${v + 1}$`, `$${v + p}$`],
            r`Le cardinal de chaque orbite divise $${p ** e}$.`,
            r`Les orbites non réduites à un point ont un cardinal multiple de $${p}$ : que vaut $|X|$ modulo $${p}$ ?`,
            r`Les orbites qui ne sont pas réduites à un point ont pour cardinal une puissance de $${p}$ autre que $1$. Donc le nombre $f$ de points fixes vérifie $f \equiv ${N} \equiv ${v} \pmod{${p}}$, et $f \geq ${v}$. Cette valeur est atteinte : $G$ a un sous-groupe d'indice $${p}$, donc agit transitivement sur un ensemble à $${p}$ éléments, et l'on obtient $X$ avec $${N} = ${(N - v) / p} \times ${p} ${U.formatSign(v)}$ : des orbites à $${p}$ éléments${v ? r` et $${v}$ point${v > 1 ? 's' : ''} fixe${v > 1 ? 's' : ''}` : ''}.`, v);
        },
        /** Colliers à rotation près */
        colliers() {
          const [n, k] = pick(NECK);
          const ds = divisors(n), v = sum(ds.map((d) => phi(d) * k ** (n / d))) / n;
          return ask(id, t, 'Colliers à rotation près', 'Appliquer la formule de Burnside',
            r`On place $${n}$ perles régulièrement sur un cercle, chacune étant d'une couleur choisie parmi $${k}$. Combien de colliers différents obtient-on, si l'on identifie deux colliers qui se déduisent l'un de l'autre par une **rotation** (et seulement par une rotation) ?`,
            `$${v}$`, [`$${Math.floor(k ** n / n)}$`, `$${v + 1}$`, `$${v - 1}$`, `$${k ** n}$`],
            r`Faites agir $\mathbb{Z}/${n}\mathbb{Z}$ sur les $${k}^{${n}}$ coloriages.`,
            r`Une rotation d'ordre $d$ a $\frac{${n}}{d}$ cycles sur les perles, et il y a $\varphi(d)$ rotations d'ordre $d$.`,
            r`D'après la formule de Burnside, le nombre cherché est $\frac{1}{${n}}\big(${ds.map((d) => `${phi(d)} \\times ${k}^{${n / d}}`).join(' + ')}\big) = \frac{${v * n}}{${n}} = ${v}$.`, v);
        },
        /** Bracelets : rotations et retournements */
        bracelets() {
          const [n, k] = pick(NECK);
          const ds = divisors(n), rot = sum(ds.map((d) => phi(d) * k ** (n / d)));
          const ref = n % 2 ? n * k ** ((n + 1) / 2) : (n / 2) * (k ** (n / 2 + 1) + k ** (n / 2));
          const v = (rot + ref) / (2 * n);
          return ask(id, t, 'Bracelets que l\'on peut retourner', 'Appliquer la formule de Burnside',
            r`On colorie les sommets d'un polygone régulier à $${n}$ côtés avec $${k}$ couleurs (toutes ne sont pas forcément utilisées). Combien y a-t-il de coloriages différents, à isométrie du polygone près ?`,
            `$${v}$`, [`$${rot / n}$`, `$${v + 1}$`, `$${v - 1}$`, `$${Math.floor(k ** n / (2 * n))}$`],
            r`Le groupe qui agit est $D_{${n}}$, d'ordre $${2 * n}$ : n'oubliez pas les réflexions.`,
            n % 2 ? r`Chaque axe de réflexion passe par un seul sommet : combien de cycles a une réflexion ?` : r`Il y a deux sortes de réflexions, selon que l'axe passe ou non par des sommets.`,
            r`Rotations : la somme des $${k}^{c(g)}$ vaut $${ds.map((d) => `${phi(d)} \\times ${k}^{${n / d}}`).join(' + ')} = ${rot}$. Réflexions : ${n % 2 ? `$${n} \\times ${k}^{${(n + 1) / 2}} = ${ref}$` : `$${n / 2} \\times ${k}^{${n / 2 + 1}} + ${n / 2} \\times ${k}^{${n / 2}} = ${ref}$`}. Le nombre cherché est $\frac{${rot} + ${ref}}{${2 * n}} = ${v}$.`, v);
        },
        /** Groupes abéliens d'ordre donné */
        abeliens() {
          const e = [[2, R(2, 6)], [3, R(0, 4)], [5, R(0, 2)], [7, R(0, 2)]].filter(([, a]) => a > 0);
          const N = prod(e.map(([p, a]) => p ** a)), P = e.map(([, a]) => partitions(a).length), v = prod(P);
          return ask(id, t, 'Groupes abéliens finis à isomorphisme près', 'Appliquer le théorème de structure',
            r`(Programme de l'externe.) Combien y a-t-il, à isomorphisme près, de groupes abéliens d'ordre $${e.map(([p, a]) => (a > 1 ? `${p}^{${a}}` : p)).join(r` \times `)} = ${N}$ ?`,
            `$${v}$`, [`$${sum(P)}$`, `$${prod(e.map(([, a]) => a))}$`, `$${prod(e.map(([, a]) => a + 1))}$`, `$${v + 1}$`, `$${2 * v}$`],
            r`Un groupe abélien fini est le produit de ses composantes associées aux différents nombres premiers.`,
            r`Le nombre de groupes abéliens d'ordre $p^a$ est le nombre de partitions de l'entier $a$.`,
            r`Un groupe abélien d'ordre $p^a$ est isomorphe à un unique produit $\mathbb{Z}/p^{a_1}\mathbb{Z} \times \dots \times \mathbb{Z}/p^{a_s}\mathbb{Z}$ avec $a_1 \geq \dots \geq a_s \geq 1$ et $a_1 + \dots + a_s = a$. Il suffit de compter les partitions des exposants : ${e.map(([p, a], i) => `$${P[i]}$ pour $${p}$ (exposant $${a}$)`).join(', ')}. Le nombre cherché est $${P.length > 1 ? `${P.join(r` \times `)} = ${v}` : v}$.`, v);
        }
      };
      const byTier = {
        1: ['ordre', 'puissance', 'morphismes'],
        2: ['ordre', 'transpositions', 'classe', 'morphismes', 'pointsFixes'],
        3: ['centralisateur', 'colliers', 'ordreProduit', 'pointsFixes', 'abeliens'],
        4: ['bracelets', 'abeliens', 'centralisateur', 'ordreProduit']
      };
      return fam[pick(byTier[t])]();
    },

    /** Isométries, polygones et polyèdres réguliers */
    'agreg-04'(t, id) {
      const fam = {
        /** Éléments d'ordre d dans D_n */
        diedral() {
          const n = R(5, 30), d = pick(divisors(n).concat(2).filter((x) => x > 1));
          const v = d === 2 ? (n % 2 ? n : n + 1) : phi(d);
          return ask(id, t, 'Éléments d\'ordre donné dans un groupe diédral', 'Déterminer le groupe des isométries d\'une figure',
            r`Parmi les isométries du plan qui laissent stable un polygone régulier à $${n}$ côtés, combien sont d'ordre $${d}$ ?`,
            `$${v}$`, [`$${d === 2 ? phi(d) : v + n}$`, `$${n}$`, `$${2 * n}$`, `$${d}$`, `$${v + 2}$`],
            r`Le groupe est formé de $${n}$ rotations et de $${n}$ réflexions.`,
            d === 2 ? r`Toutes les réflexions sont d'ordre $2$. Une rotation du groupe peut-elle l'être aussi ?` : r`Une réflexion est d'ordre $2$ : il reste à compter les rotations d'ordre $${d}$, dans un groupe cyclique d'ordre $${n}$.`,
            d === 2 ? r`Les $${n}$ réflexions sont d'ordre $2$. ${n % 2 ? r`Comme $${n}$ est impair, aucune rotation du groupe n'est d'ordre $2$.` : r`Comme $${n}$ est pair, la symétrie centrale est la seule rotation d'ordre $2$ du groupe.`} Le total est $${v}$.`
              : r`Les réflexions sont d'ordre $2$. Les rotations forment un groupe cyclique d'ordre $${n}$, qui contient $\varphi(${d}) = ${v}$ éléments d'ordre $${d}$.`, v);
        },
        /** Centre d'une similitude directe à coefficients entiers de Gauss */
        centreSimilitude() {
          let a, b;
          do { a = R(-3, 3); b = R(-3, 3); } while ((a === 1 && b === 0) || (a === 0 && b === 0));
          const x = R(-5, 5), y = R(-5, 5);
          // beta = c (1 - alpha), avec alpha = a + ib et c = x + iy
          const p = x * (1 - a) + y * b, q = y * (1 - a) - x * b;
          const A = b === 0 ? (a === -1 ? '-' : String(a)) : a === 0 ? cpx(0, b) : `(${cpx(a, b)})`;
          const tail = p === 0 && q === 0 ? '' : q === 0 ? ` ${U.formatSign(p)}` : p === 0 ? ` ${q < 0 ? '-' : '+'} ${cpx(0, Math.abs(q))}` : ` ${p < 0 ? '-' : '+'} ${Math.abs(p)} ${q < 0 ? '-' : '+'} ${cpx(0, Math.abs(q))}`;
          return ask(id, t, 'Centre d\'une similitude directe', 'Étudier une similitude directe',
            r`Dans le plan complexe, soit $f$ la similitude directe $z \mapsto ${A}z${tail}$. Donnez les coordonnées de son centre.`,
            `$${vec([x, y])}$`, [[`$${vec([p, q])}$`, r`Ce sont les coordonnées de l'image de l'origine, $f(0)$. Le centre est le point fixe de $f$.`],
              [`$${vec([-x, -y])}$`, r`Reprenez les signes en résolvant $\alpha z + \beta = z$ : de quel côté faut-il regrouper les termes en $z$ ?`],
              [`$${vec([y, x])}$`, r`Dans l'affixe du centre, quelle partie donne l'abscisse, et laquelle donne l'ordonnée ?`],
              [`$${vec([p * (1 - a) + q * b, q * (1 - a) - p * b])}$`, r`Vous avez multiplié $\beta$ par $1 - \alpha$ : reprenez la résolution de $\alpha z + \beta = z$.`],
              [`$${vec([a, b])}$`, r`Ce sont les coordonnées du point d'affixe $\alpha$, le coefficient de $z$. Il donne le rapport et l'angle, pas le centre.`],
              [`$${vec([1 - a, -b])}$`, r`C'est $1 - \alpha$, le coefficient de $z$ dans l'équation $(1 - \alpha)z = \beta$ : il reste à la résoudre.`],
              [`$${vec([1, 0])}$`, r`Remplacez $z$ par $1$ dans la formule : obtenez-vous $1$ ? Le centre est le point fixe de $f$.`]],
            r`Le centre est l'unique point fixe de $f$.`,
            r`Résolvez $f(z) = z$ : son affixe est $\frac{\beta}{1 - \alpha}$ si $f(z) = \alpha z + \beta$.`,
            r`$f(z) = \alpha z + \beta$ avec $\alpha = ${cpx(a, b)}$ et $\beta = ${cpx(p, q)}$. Le centre a pour affixe $\frac{\beta}{1 - \alpha} = \frac{${cpx(p, q)}}{${cpx(1 - a, -b)}} = ${cpx(x, y)}$, donc pour coordonnées $${vec([x, y])}$.`, `(${x};${y})`);
        },
        /** Nature d'une isométrie donnée par une matrice de permutation signée */
        nature() {
          const LABELS = {
            '1|-1': 'Un demi-tour', '1|0': r`Une rotation d'angle $\pm\frac{2\pi}{3}$`, '1|1': r`Une rotation d'angle $\pm\frac{\pi}{2}$`,
            '-1|1': 'Une réflexion', '-1|0': r`La composée d'une rotation d'angle $\pm\frac{\pi}{3}$ et d'une réflexion de plan orthogonal à l'axe`,
            '-1|-1': r`La composée d'une rotation d'angle $\pm\frac{\pi}{2}$ et d'une réflexion de plan orthogonal à l'axe`
          };
          const low = (s) => s[0].toLowerCase() + s.slice(1);
          let M, tr, d;
          do {
            const p =U.shuffleArray([0, 1, 2]), s = [0, 1, 2].map(() => pick([-1, 1]));
            M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? s[i] : 0)));
            tr = M[0][0] + M[1][1] + M[2][2];
            const inv = (p[0] > p[1]) + (p[0] > p[2]) + (p[1] > p[2]);
            d = (inv % 2 ? -1 : 1) * prod(s);
          } while (Math.abs(tr) === 3);
          const key = `${d}|${tr}`;
          /** Le déterminant, puis la trace, écartent la nature de clé k = « déterminant|trace » */
          const dit = (k) => {
            const [dk, tk] = k.split('|').map(Number);
            if (dk !== d) return dk === 1 ? r`Cette isométrie est une rotation : son déterminant vaut $1$. Calculez celui de la matrice donnée.` : r`Cette isométrie change l'orientation : son déterminant vaut $-1$. Calculez celui de la matrice donnée.`;
            return r`Le déterminant convient, mais la trace d'une telle isométrie vaut $${tk}$. Calculez celle de la matrice donnée.`;
          };
          return ask(id, t, 'Nature d\'une isométrie vectorielle', 'Classer une isométrie vectorielle',
            r`Dans une base orthonormée de l'espace, un endomorphisme $u$ a pour matrice $${mat(M)}$. Quelle est sa nature ?`,
            LABELS[key], Object.keys(LABELS).filter((k) => k !== key).map((k) => [LABELS[k], dit(k)]),
            r`Les colonnes forment une base orthonormée : calculez le déterminant et la trace.`,
            d === 1 ? r`Le déterminant vaut $1$ : $u$ est une rotation, et $\operatorname{tr} u = 1 + 2\cos\theta$.` : r`Le déterminant vaut $-1$ : $\operatorname{tr} u = -1 + 2\cos\theta$, où $\theta$ est l'angle de la rotation associée.`,
            d === 1 ? r`$\det u = 1$ et $\operatorname{tr} u = ${tr} = 1 + 2\cos\theta$, donc $\cos\theta = ${U.frac(tr - 1, 2)}$ : $u$ est ${low(LABELS[key])}.`
              : r`$\det u = -1$ et $\operatorname{tr} u = ${tr} = -1 + 2\cos\theta$, donc $\cos\theta = ${U.frac(tr + 1, 2)}$ : $u$ est ${low(LABELS[key])}.`, null);
        },
        /** Cosinus de l'angle d'une rotation à coefficients rationnels */
        angle() {
          let q, N;
          do { q = [R(0, 3), R(-3, 3), R(-3, 3), R(-3, 3)]; N = sum(q.map((x) => x * x)); } while (N < 3 || N > 15 || q.slice(1).filter((x) => x).length < 2 || q.reduce((x, y) => U.gcd(x, y) * (x || y ? 1 : 0), 0) > 1);
          const [a, b, c, d] = q;
          let M = [
            [a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)],
            [2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)],
            [2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d]
          ];
          const g = M.flat().reduce((x, y) => (x || y ? U.gcd(x, y) : 0), N), D = N / g;
          M = M.map((l) => l.map((x) => x / g));
          const tr = M[0][0] + M[1][1] + M[2][2];
          return ask(id, t, 'Cosinus de l\'angle d\'une rotation', 'Déterminer les éléments d\'une rotation',
            r`La matrice $${D === 1 ? '' : `\\frac{1}{${D}}`}${mat(M)}$ est celle, dans une base orthonormée, d'une rotation d'angle $\theta$. Calculez $\cos\theta$.`,
            `$${U.frac(tr - D, 2 * D)}$`, [[`$${U.frac(tr, D)}$`, r`C'est la trace de la matrice. Quel est son lien avec $\cos\theta$ ?`],
              [`$${U.frac(tr + D, 2 * D)}$`, r`Vous avez utilisé la formule des isométries qui changent l'orientation. Pour une rotation, quelle est la valeur propre associée à l'axe ?`],
              [`$${U.frac(-(tr - D), 2 * D)}$`, r`Reprenez les signes en résolvant l'équation qui relie la trace à $\cos\theta$.`],
              [`$${U.frac(tr, 2 * D)}$`, r`La trace vaut $2\cos\theta$ pour une rotation du plan. Dans l'espace, l'axe apporte une valeur propre de plus.`]],
            r`Quel invariant de la matrice ne dépend pas de la base ?`,
            r`Dans une base orthonormée adaptée, la trace vaut $1 + 2\cos\theta$.`,
            r`La trace vaut $${U.frac(tr, D)}$ et est égale à $1 + 2\cos\theta$. Donc $\cos\theta = ${U.frac(tr - D, 2 * D)}$.`, plain(tr - D, 2 * D));
        },
        /** Nombre minimal de réflexions d'une isométrie vectorielle */
        reflexions() {
          const p = R(0, 3), q = R(0, 3), s = R(1, 3), n = p + q + 2 * s, v = q + 2 * s;
          const ang = Array.from({ length: s }, () => pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6], [1, 2], [2, 7]]));
          const rot = ang.map(([a, b]) => `$\\frac{${a === 1 ? '' : a}\\pi}{${b}}$`).join(', ');
          const parts = [];
          const coefs = (k, v0) => (k > 1 ? r`$${k}$ coefficients égaux à $${v0}$` : r`un coefficient égal à $${v0}$`);
          if (p) parts.push(coefs(p, 1));
          if (q) parts.push(coefs(q, -1));
          parts.push(s > 1 ? r`$${s}$ blocs de rotation plane d'angles ${rot}` : r`un bloc de rotation plane d'angle ${rot}`);
          return ask(id, t, 'Nombre minimal de réflexions', 'Écrire une isométrie comme composée de réflexions',
            r`Dans un espace euclidien de dimension $${n}$, une isométrie vectorielle $u$ a, dans une base orthonormée, une matrice diagonale par blocs : ${parts.join(', ')}. Quel est le plus petit nombre de réflexions dont $u$ est la composée ?`,
            `$${v}$`, [[`$${n}$`, r`C'est le maximum, atteint quand $u$ ne fixe aucun vecteur non nul. Ici, $u$ en fixe : comptez les coefficients égaux à $1$.`],
              [`$${q + s}$`, r`Vous avez compté une réflexion par bloc de rotation : le déterminant d'un tel bloc vaut $1$, et celui d'une réflexion $-1$.`],
              [`$${p + q}$`, r`Les coefficients égaux à $1$ ne demandent aucune réflexion, contrairement aux blocs de rotation.`],
              [`$${n + 1}$`, r`Dans un espace de dimension $${n}$, $${n}$ réflexions suffisent toujours. Combien de directions $u$ laisse-t-elle fixes ?`],
              ...[v + 1, v - 1].map((x) => [`$${x}$`, r`Une composée de $${x}$ réflexion${x > 1 ? 's' : ''} a pour déterminant $${x % 2 ? -1 : 1}$. Que vaut $\det u$ ?`])],
            r`Une composée de $k$ réflexions fixe au moins un sous-espace de dimension $${n} - k$.`,
            r`Le nombre minimal est $\operatorname{rg}(u - \mathrm{id})$, c'est-à-dire $${n} - \dim\ker(u - \mathrm{id})$.`,
            r`Le sous-espace des vecteurs fixes est de dimension $${p}$. Une composée de $k$ réflexions fixe l'intersection de $k$ hyperplans, donc $${p} \geq ${n} - k$ et $k \geq ${v}$. Ce nombre suffit : une réflexion par coefficient $-1$ et deux par bloc de rotation, soit $${q} + 2 \times ${s} = ${v}$.`, v);
        },
        /** Image d'un point par une réflexion de l'espace */
        imageReflexion() {
          const n = pick([[1, 1, 0], [1, 0, -1], [0, 1, 1], [1, 1, 1], [1, -1, 1], [1, 1, -1], [2, 1, 2], [1, 2, 2], [2, -2, 1], [1, 2, 1], [2, 1, -1], [1, -1, 2]]);
          const N = sum(n.map((x) => x * x));
          let M, d, k;
          do {
            M = [R(-4, 4), R(-4, 4), R(-4, 4)]; d = R(-6, 6);
            k = 2 * (sum(n.map((x, i) => x * M[i])) - d) / N;
          } while (!Number.isInteger(k) || k === 0);
          const I = M.map((x, i) => x - k * n[i]);
          const eq = `${U.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = ${d}`;
          return ask(id, t, 'Image d\'un point par une réflexion', 'Calculer avec une réflexion',
            r`Dans l'espace euclidien $\mathbb{R}^3$, soit $s$ la réflexion par rapport au plan d'équation $${eq}$. Donnez les coordonnées de l'image du point $M${vec(M)}$.`,
            `$${vec(I)}$`, [`$${vec(I.map((x) => -x))}$`, `$${vec(M.map((x, i) => x + k * n[i]))}$`, `$${vec(M.map((x, i) => x - 2 * k * n[i]))}$`, `$${vec(M.map((x) => -x))}$`],
            r`$\overrightarrow{Ms(M)}$ est orthogonal au plan, et le milieu de $[Ms(M)]$ appartient au plan.`,
            r`Écrivez $s(M) = M - \lambda n$ avec $n = ${vec(n)}$, et déterminez $\lambda$ avec le milieu.`,
            r`Avec $n = ${vec(n)}$, normal au plan et de norme au carré $${N}$, $s(M) = M - 2\,\frac{\langle n, M \rangle ${U.formatSign(-d)}}{${N}}\,n$. Ici $\langle n, M \rangle = ${sum(n.map((x, i) => x * M[i]))}$, d'où $s(M) = M ${k < 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}n = ${vec(I)}$.`, `(${I.join(';')})`);
        },
        /** Vecteur d'une symétrie glissée z -> a conj(z) + b */
        symetrieGlissee() {
          // a : 1, -1, i, -i ; vecteur v = projection de b sur l'axe vectoriel
          const [an, proj] = pick([
            [r`\bar z`, (x, y) => [[x, 1], [0, 1]]], [r`-\bar z`, (x, y) => [[0, 1], [y, 1]]],
            [r`i\bar z`, (x, y) => [[x + y, 2], [x + y, 2]]], [r`-i\bar z`, (x, y) => [[x - y, 2], [y - x, 2]]]
          ]);
          let x, y, v;
          do { x = R(-6, 6); y = R(-6, 6); v = proj(x, y); } while (v.every(([n]) => n === 0));
          const tail = `${x ? ` ${U.formatSign(x)}` : ''}${y ? ` ${y < 0 ? '-' : '+'} ${cpx(0, Math.abs(y))}` : ''}`;
          const dbl = v.map(([n, d]) => (2 * n) / d);
          return ask(id, t, 'Vecteur d\'une symétrie glissée', 'Étudier une isométrie affine sans point fixe',
            r`Dans le plan complexe, l'application $f : z \mapsto ${an}${tail}$ est une symétrie glissée, composée d'une réflexion et d'une translation de vecteur $v$ dirigeant son axe. Donnez les coordonnées de $v$.`,
            `$${tupTex(v)}$`, [`$${vec([x, y])}$`, `$${vec(dbl)}$`, `$${tupTex(v.map(([n, d]) => [-n, d]))}$`, `$${tupTex([v[1], [v[0][0] + v[0][1], v[0][1]]])}$`, `$${vec([y, x])}$`],
            r`Calculez $f \circ f$.`,
            r`La translation et la réflexion commutent, donc $f \circ f$ est la translation de vecteur $2v$.`,
            r`On calcule $f(f(z)) = z ${dbl[0] ? U.formatSign(dbl[0]) : ''} ${dbl[1] ? `${dbl[1] < 0 ? '-' : '+'} ${cpx(0, Math.abs(dbl[1]))}` : ''}$ : c'est la translation de vecteur $2v = ${vec(dbl)}$. Donc $v = ${tupTex(v)}$.`, tupIn(v));
        },
        /** Centre de la composée de deux rotations d'angles multiples de pi/2 */
        composee() {
          const ROT = [[r`\frac{\pi}{2}`, 0, 1], [r`\pi`, -1, 0], [r`-\frac{\pi}{2}`, 0, -1]];
          let A, B, a, b;
          do {
            A = pick(ROT); B = pick(ROT);
            a = [R(-4, 4), R(-4, 4)]; b = [R(-4, 4), R(-4, 4)];
          } while ((a[0] === b[0] && a[1] === b[1]) || (A[1] * B[1] - A[2] * B[2] === 1));
          const mul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
          const al = [A[1], A[2]], be = [B[1], B[2]];
          const shift = (w, c) => mul([1 - w[0], -w[1]], c);
          const s1 = shift(al, a), s2 = shift(be, b);
          const w = mul(al, be), m = mul(be, s1), c = [m[0] + s2[0], m[1] + s2[1]];
          // centre : c / (1 - w)
          const D = (1 - w[0]) ** 2 + w[1] ** 2, num = mul(c, [1 - w[0], w[1]]);
          const O = [[num[0], D], [num[1], D]];
          const W = w[0] === -1 ? '-z' : w[1] === 1 ? 'iz' : '-iz';
          const tail = `${c[0] ? ` ${U.formatSign(c[0])}` : ''}${c[1] ? ` ${c[1] < 0 ? '-' : '+'} ${cpx(0, Math.abs(c[1]))}` : ''}`;
          return ask(id, t, 'Centre d\'une composée de rotations', 'Composer des isométries du plan',
            r`Dans le plan orienté, soit $r$ la rotation de centre $A${vec(a)}$ et d'angle $${A[0]}$, et $r'$ la rotation de centre $B${vec(b)}$ et d'angle $${B[0]}$. Donnez les coordonnées du centre de la rotation $r' \circ r$.`,
            `$${tupTex(O)}$`, [`$${tupTex([[a[0] + b[0], 2], [a[1] + b[1], 2]])}$`, `$${tupTex([[a[0], 1], [b[1], 1]])}$`, `$${tupTex([O[1], O[0]])}$`, `$${tupTex([[num[0] + D, D], [num[1], D]])}$`, `$${tupTex([[num[0], D], [num[1] - D, D]])}$`],
            r`La somme des angles n'est pas un multiple de $2\pi$ : la composée est bien une rotation. Utilisez les nombres complexes.`,
            r`$r(z) = \alpha(z - a) + a$ et $r'(z) = \beta(z - b) + b$, avec $\alpha, \beta \in \{i, -1, -i\}$. Cherchez le point fixe de $r' \circ r$.`,
            r`Avec les affixes, $r'(r(z)) = ${W}${tail}$. En résolvant $z = ${W}${tail}$, on trouve le centre $${tupTex(O)}$.`, tupIn(O));
        },
        /** Coloriages d'un solide à rotation près (formule de Burnside) */
        coloriages() {
          const S = pick(SOLIDS), k = R(2, S.n > 8 ? 3 : 5);
          const tot = sum(S.types.map(([m, c]) => m * k ** c)), v = tot / S.ordre;
          return ask(id, t, 'Coloriages d\'un solide à rotation près', 'Appliquer la formule de Burnside en géométrie',
            r`On colorie ${S.nom} avec $${k}$ couleurs (toutes ne sont pas forcément utilisées). Combien y a-t-il de coloriages différents, à **rotation** du solide près ?`,
            `$${v}$`, [`$${Math.floor(k ** S.n / S.ordre)}$`, `$${v + 1}$`, `$${v - 1}$`, `$${k ** S.n}$`],
            r`Le groupe des rotations de ce solide est d'ordre $${S.ordre}$ : appliquez la formule de Burnside.`,
            r`Classez les rotations selon leur axe et comptez, pour chaque type, le nombre de cycles sur les ${S.n} emplacements.`,
            S.ordre === 24
              ? r`Nombre de cycles : identité $${S.types[0][1]}$ ; $6$ rotations de $\pm 90^\circ$ (axes de faces) $${S.types[1][1]}$ ; $3$ demi-tours (axes de faces) $${S.types[2][1]}$ ; $6$ demi-tours (axes d'arêtes) $${S.types[3][1]}$ ; $8$ rotations de $\pm 120^\circ$ $${S.types[4][1]}$. Le nombre cherché est $\frac{1}{24}\big(${S.types.map(([m, c]) => `${m === 1 ? '' : `${m} \\times `}${k}^{${c}}`).join(' + ')}\big) = \frac{${tot}}{24} = ${v}$.`
              : r`Nombre de cycles : identité $${S.types[0][1]}$ ; $8$ rotations de $\pm 120^\circ$ autour d'une hauteur $${S.types[1][1]}$ ; $3$ demi-tours $${S.types[2][1]}$. Le nombre cherché est $\frac{1}{12}\big(${S.types.map(([m, c]) => `${m === 1 ? '' : `${m} \\times `}${k}^{${c}}`).join(' + ')}\big) = \frac{${tot}}{12} = ${v}$.`, v);
        }
      };
      const byTier = {
        1: ['diedral', 'centreSimilitude', 'nature'],
        2: ['angle', 'reflexions', 'imageReflexion', 'nature'],
        3: ['composee', 'angle', 'symetrieGlissee', 'coloriages'],
        4: ['coloriages', 'composee', 'reflexions', 'symetrieGlissee']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
