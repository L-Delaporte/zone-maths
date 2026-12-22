// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_NUM(tier) {
    const more = this._L23_more('L3NUM', tier);
    if (more) return more;
    const C = 'L3-NUM';
    if (tier === 1) {
      let a;
      let m;
      let b;
      let d;
      do { a = this.randNonZero(-5, 5); m = this.randNonZero(-3, 3); b = this.randInt(-6, 6); d = this.randInt(-9, 9); } while (d - b * m === 0);
      const c = m * a;
      const u22 = d - b * m;
      const A = this._L3pm([[a, b], [c, d]]);
      if (Math.random() < 0.5) {
        return this.makeMcq(C, 1, 'Factorisation LU d\'une matrice 2×2 : coefficient de $L$',
          'Effectuer une étape d\'élimination de Gauss',
          `On cherche la factorisation $A = LU$ (avec $L$ triangulaire inférieure à diagonale unité) de $A = ${A}$. Que vaut le coefficient $\\ell_{21}$ de $L$ ?`,
          `$\\ell_{21} = ${m}$`,
          [-m, c, this.frac(a, c), u22, m + 1, a, m - 1].map((v) => `$\\ell_{21} = ${v}$`),
          '$\\ell_{21}$ est le multiplicateur de l\'élimination : $\\ell_{21} = \\frac{a_{21}}{a_{11}}$.',
          `On effectue $L_2 \\leftarrow L_2 - \\ell_{21} L_1$ pour annuler $a_{21} = ${c}$.`,
          `$\\ell_{21} = ${c} / ${this.paren(a)} = ${m}$, puis $u_{22} = ${d} - ${this.paren(m)} \\times ${this.paren(b)} = ${u22}$.`);
      }
      return this.makeMcq(C, 1, 'Factorisation LU d\'une matrice 2×2 : coefficient de $U$',
        'Effectuer une étape d\'élimination de Gauss',
        `On cherche la factorisation $A = LU$ (avec $L$ triangulaire inférieure à diagonale unité) de $A = ${A}$. Que vaut le coefficient $u_{22}$ de $U$ ?`,
        `$u_{22} = ${u22}$`,
        [d + b * m, d, a * d - b * c, d - m, d - b, b * m - d, u22 + 1].map((v) => `$u_{22} = ${v}$`),
        '$u_{22} = a_{22} - \\ell_{21} a_{12}$ avec $\\ell_{21} = \\frac{a_{21}}{a_{11}}$.',
        'Calcule d\'abord le multiplicateur $\\ell_{21}$, puis effectue l\'élimination sur la deuxième ligne.',
        `$\\ell_{21} = ${m}$ et $u_{22} = ${d} - ${this.paren(m)} \\times ${this.paren(b)} = ${u22}$. On vérifie que $\\det A = u_{11}u_{22} = ${a} \\times ${this.paren(u22)} = ${a * u22}$.`);
    }
    if (tier === 2 && Math.random() < 0.5) {
      const p = this.randInt(1, 4);
      const q = this.randInt(-4, 4);
      const r = this.randInt(1, 4);
      const A = this._L3pm([[p * p, p * q], [p * q, q * q + r * r]]);
      const L = (rows) => `$L = ${this._L3pm(rows)}$`;
      return this.makeMcq(C, 2, 'Factorisation de Cholesky 2×2',
        'Calculer $L$ triangulaire inférieure à diagonale positive avec $A = L\\,{}^tL$',
        `La matrice symétrique définie positive $A = ${A}$ admet une factorisation de Cholesky $A = L\\,{}^tL$. Que vaut $L$ ?`,
        L([[p, 0], [q, r]]),
        [L([[p, 0], [q, r * r]]), L([[p * p, 0], [p * q, r]]), L([[p, 0], [-q, r]]), L([[p, q], [0, r]]), L([[p, 0], [q, q * q + r * r]]), L([[p, 0], [q + 1, r]]), L([[p, 0], [2 * q + 1, r]]), L([[p + 1, 0], [q, r]])],
        '$\\ell_{11} = \\sqrt{a_{11}}$, $\\ell_{21} = \\frac{a_{21}}{\\ell_{11}}$, $\\ell_{22} = \\sqrt{a_{22} - \\ell_{21}^2}$.',
        `$\\ell_{11} = \\sqrt{${p * p}} = ${p}$.`,
        `$\\ell_{11} = ${p}$, $\\ell_{21} = ${p * q} / ${p} = ${q}$, $\\ell_{22} = \\sqrt{${q * q + r * r} - ${q * q}} = ${r}$. On vérifie $L\\,{}^tL = A$.`);
    }
    if (tier === 3 && Math.random() < 0.5) {
      let a;
      let b;
      let c;
      let d;
      do { a = this.randInt(-5, 5); b = this.randInt(-5, 5); c = this.randInt(-5, 5); d = this.randInt(-5, 5); } while (a * d - b * c === 0 || [a, b, c, d].filter((x) => x === 0).length > 1);
      const det = a * d - b * c;
      const nA = Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(d));
      const nI = Math.max(Math.abs(d) + Math.abs(b), Math.abs(c) + Math.abs(a));
      const ans = this.frac(nA * nI, Math.abs(det));
      return this.makeMcq(C, 3, 'Conditionnement d\'une matrice 2×2',
        'Calculer $\\operatorname{cond}_\\infty(A) = \\|A\\|_\\infty \\|A^{-1}\\|_\\infty$',
        `Calculer le conditionnement $\\operatorname{cond}_\\infty(A) = \\|A\\|_\\infty \\|A^{-1}\\|_\\infty$ de $A = ${this._L3pm([[a, b], [c, d]])}$, où $\\|\\cdot\\|_\\infty$ est la norme subordonnée (maximum des sommes des valeurs absolues sur les lignes).`,
        `$\\operatorname{cond}_\\infty(A) = ${ans}$`,
        [String(nA), this.frac(nA, Math.abs(det)), String(nA * nI), String(Math.abs(det)), this.frac(nI, Math.abs(det))].map((v) => `$\\operatorname{cond}_\\infty(A) = ${v}$`),
        '$A^{-1} = \\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
        'Calcule $\\det A$ et $\\|A\\|_\\infty$, puis $\\|A^{-1}\\|_\\infty$ à partir des sommes $|d| + |b|$ et $|c| + |a|$.',
        `$\\|A\\|_\\infty = ${nA}$, $\\det A = ${det}$ et $\\|A^{-1}\\|_\\infty = ${this.frac(nI, Math.abs(det))}$. Donc $\\operatorname{cond}_\\infty(A) = ${nA} \\times ${this.frac(nI, Math.abs(det))} = ${ans}$.`);
    }
    if (tier === 3) return this._L3NUM_lu3();
    if (tier === 4) return Math.random() < 0.5 ? this._L3NUM_chol3() : this._L3NUM_gs3();
    const a11 = this.randInt(3, 8);
    const a22 = this.randInt(3, 8);
    const a12 = this.randNonZero(-2, 2);
    const a21 = this.randNonZero(-2, 2);
    const b1 = this.randNonZero(-9, 9);
    const b2 = this.randNonZero(-9, 9);
    const sys = `\\begin{cases} ${this.poly([[a11, 'x'], [a12, 'y']])} = ${b1} \\\\ ${this.poly([[a21, 'x'], [a22, 'y']])} = ${b2} \\end{cases}`;
    const pt = (x, y) => `\\left(${x} ; ${y}\\right)`;
    const det = a11 * a22 - a12 * a21;
    const exact = pt(this.frac(b1 * a22 - a12 * b2, det), this.frac(a11 * b2 - a21 * b1, det));
    const x1 = pt(this.frac(b1, a11), this.frac(b2, a22));
    if (Math.random() < 0.5) {
      const ans = pt(this.frac(b1 * a22 - a12 * b2, a11 * a22), this.frac(b2 * a11 - a21 * b1, a11 * a22));
      return this.makeMcq(C, 2, 'Méthode de Jacobi : deux itérations',
        'Appliquer la méthode itérative de Jacobi',
        `On résout le système $${sys}$ par la méthode de Jacobi en partant de $(x^{(0)}, y^{(0)}) = (0 ; 0)$. Que vaut $(x^{(2)}, y^{(2)})$ ?`,
        `$${ans}$`,
        [`$${x1}$`, `$${exact}$`, `$${pt(this.frac(b1 * a22 + a12 * b2, a11 * a22), this.frac(b2 * a11 + a21 * b1, a11 * a22))}$`, `$${pt(this.frac(b2 * a11 - a21 * b1, a11 * a22), this.frac(b1 * a22 - a12 * b2, a11 * a22))}$`],
        'Jacobi : $x^{(k+1)} = \\frac{b_1 - a_{12}y^{(k)}}{a_{11}}$ et $y^{(k+1)} = \\frac{b_2 - a_{21}x^{(k)}}{a_{22}}$.',
        `Première itération : $(x^{(1)}, y^{(1)}) = ${x1}$.`,
        `$(x^{(1)}, y^{(1)}) = ${x1}$, puis $x^{(2)} = \\frac{${b1} - ${this.paren(a12)} \\times ${this.paren(this.frac(b2, a22))}}{${a11}} = ${this.frac(b1 * a22 - a12 * b2, a11 * a22)}$ et $y^{(2)} = \\frac{${b2} - ${this.paren(a21)} \\times ${this.paren(this.frac(b1, a11))}}{${a22}} = ${this.frac(b2 * a11 - a21 * b1, a11 * a22)}$. La matrice est à diagonale strictement dominante, la méthode converge vers $${exact}$.`);
    }
    const ans = pt(this.frac(b1, a11), this.frac(b2 * a11 - a21 * b1, a11 * a22));
    return this.makeMcq(C, 2, 'Méthode de Gauss-Seidel : une itération',
      'Appliquer la méthode itérative de Gauss-Seidel',
      `On résout le système $${sys}$ par la méthode de Gauss-Seidel en partant de $(x^{(0)}, y^{(0)}) = (0 ; 0)$. Que vaut $(x^{(1)}, y^{(1)})$ ?`,
      `$${ans}$`,
      [`$${x1}$`, `$${exact}$`, `$${pt(this.frac(b1, a11), this.frac(b2 * a11 + a21 * b1, a11 * a22))}$`, `$${pt(this.frac(b2, a22), this.frac(b1, a11))}$`],
      'Gauss-Seidel utilise immédiatement la nouvelle valeur $x^{(1)}$ pour calculer $y^{(1)}$.',
      `$x^{(1)} = ${this.frac(b1, a11)}$.`,
      `$x^{(1)} = \\frac{b_1 - a_{12} y^{(0)}}{a_{11}} = ${this.frac(b1, a11)}$, puis $y^{(1)} = \\frac{${b2} - ${this.paren(a21)} \\times ${this.paren(this.frac(b1, a11))}}{${a22}} = ${this.frac(b2 * a11 - a21 * b1, a11 * a22)}$.`);
  },
_L3NUM_fams(tier) {
    return {
      1: [this._L3NUM_newton, this._L3NUM_euler],
      2: [this._L3NUM_jacobiRho, this._L3NUM_lagrange, this._L3NUM_trapeze],
      3: [this._L3NUM_gsRho, this._L3NUM_simpson, this._L3NUM_divdiff],
      4: [this._L3NUM_ntrap, this._L3NUM_gradStep]
    }[tier];
  },
_L3NUM_lu3() {
    const C = 'L3-NUM';
    const l21 = this.randNonZero(-3, 3), l31 = this.randNonZero(-3, 3), l32 = this.randNonZero(-2, 2);
    const u11 = this.randNonZero(-3, 3), u12 = this.randInt(-3, 3), u13 = this.randInt(-3, 3);
    const u22 = this.randNonZero(-3, 3), u23 = this.randNonZero(-3, 3), u33 = this.randNonZero(-5, 5);
    const L = [[1, 0, 0], [l21, 1, 0], [l31, l32, 1]];
    const U = [[u11, u12, u13], [0, u22, u23], [0, 0, u33]];
    const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => L[i][0] * U[0][j] + L[i][1] * U[1][j] + L[i][2] * U[2][j]));
    const a33p = A[2][2] - l31 * u13;
    const T = (v) => `$u_{33} = ${v}$`;
    return this.makeMcq(C, 3, 'Factorisation LU d\'une matrice 3×3',
      'Enchaîner deux étapes d\'élimination de Gauss',
      `On cherche la factorisation $A = LU$ ($L$ triangulaire inférieure à diagonale unité, $U$ triangulaire supérieure) de $A = ${this._L3pm(A)}$. Que vaut le coefficient $u_{33}$ de $U$ ?`,
      T(u33),
      [a33p, A[2][2], u33 + 2 * l32 * u23, A[2][2] - l31 * u13 + l32 * u23, u11 * u22 * u33, -u33].map(T),
      'Première étape : $L_2 \\leftarrow L_2 - \\ell_{21} L_1$ et $L_3 \\leftarrow L_3 - \\ell_{31} L_1$ avec $\\ell_{i1} = \\frac{a_{i1}}{a_{11}}$ ; deuxième étape sur la sous-matrice $2 \\times 2$ restante.',
      `Ici $\\ell_{21} = ${l21}$ et $\\ell_{31} = ${l31}$ : après la première étape, la deuxième ligne devient $(0, ${u22}, ${u23})$ et la troisième $(0, ${l32 * u22}, ${a33p})$.`,
      `Première étape : $\\ell_{21} = ${A[1][0]} \\div ${this.paren(u11)} = ${l21}$, $\\ell_{31} = ${A[2][0]} \\div ${this.paren(u11)} = ${l31}$ ; les lignes $2$ et $3$ deviennent $(0, ${u22}, ${u23})$ et $(0, ${l32 * u22}, ${a33p})$. Deuxième étape : $\\ell_{32} = ${l32 * u22} \\div ${this.paren(u22)} = ${l32}$, puis $u_{33} = ${a33p} - ${this.paren(l32)} \\times ${this.paren(u23)} = ${u33}$. Contrôle : $\\det A = u_{11}u_{22}u_{33} = ${u11 * u22 * u33}$.`
    );
  },
_L3NUM_chol3() {
    const C = 'L3-NUM';
    const p = this.randInt(1, 3), r = this.randInt(1, 3), u = this.randInt(1, 3);
    const q = this.randNonZero(-3, 3), s = this.randNonZero(-3, 3), t = this.randInt(-3, 3);
    const L = [[p, 0, 0], [q, r, 0], [s, t, u]];
    const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => L[i][0] * L[j][0] + L[i][1] * L[j][1] + L[i][2] * L[j][2]));
    const T = (a, b, c) => `$(\\ell_{31} ; \\ell_{32} ; \\ell_{33}) = (${a} ; ${b} ; ${c})$`;
    const t2 = this.frac(A[2][1], r);
    return this.makeMcq(C, 4, 'Factorisation de Cholesky 3×3',
      'Calculer la factorisation de Cholesky $A = L\\,{}^tL$ colonne par colonne',
      `La matrice symétrique définie positive $A = ${this._L3pm(A)}$ admet une factorisation de Cholesky $A = L\\,{}^tL$, avec $L$ triangulaire inférieure à diagonale strictement positive. Que vaut la troisième ligne $(\\ell_{31} ; \\ell_{32} ; \\ell_{33})$ de $L$ ?`,
      T(s, t, u),
      [T(s, t, u * u), T(s, t2, u), T(-s, t, u), T(s, -t, u), T(this.frac(A[2][0], p * p), t, u), T(t, s, u)],
      'Colonne par colonne : $\\ell_{11} = \\sqrt{a_{11}}$, $\\ell_{i1} = \\frac{a_{i1}}{\\ell_{11}}$, puis $\\ell_{22} = \\sqrt{a_{22} - \\ell_{21}^2}$, $\\ell_{32} = \\frac{a_{32} - \\ell_{31}\\ell_{21}}{\\ell_{22}}$ et $\\ell_{33} = \\sqrt{a_{33} - \\ell_{31}^2 - \\ell_{32}^2}$.',
      `Ici $\\ell_{11} = ${p}$, $\\ell_{21} = ${q}$ et $\\ell_{22} = ${r}$ ; calcule $\\ell_{31} = \\frac{a_{31}}{\\ell_{11}}$, puis $\\ell_{32}$.`,
      `$\\ell_{11} = \\sqrt{${A[0][0]}} = ${p}$, $\\ell_{21} = \\frac{${A[1][0]}}{${p}} = ${q}$, $\\ell_{31} = \\frac{${A[2][0]}}{${p}} = ${s}$, $\\ell_{22} = \\sqrt{${A[1][1]} - ${q * q}} = ${r}$, $\\ell_{32} = \\frac{${A[2][1]} - ${this.paren(s)} \\times ${this.paren(q)}}{${r}} = ${t}$, $\\ell_{33} = \\sqrt{${A[2][2]} - ${s * s} - ${t * t}} = ${u}$.`
    );
  },
_L3NUM_gs3() {
    const C = 'L3-NUM';
    const d = [this.randInt(3, 6), this.randInt(3, 6), this.randInt(3, 6)];
    const o = () => this.randChoice([-1, 1]);
    const M = [[d[0], o(), this.randInt(-1, 1)], [o(), d[1], this.randInt(-1, 1)], [this.randInt(-1, 1), o(), d[2]]];
    const b = [this.randNonZero(-9, 9), this.randNonZero(-9, 9), this.randInt(-9, 9)];
    const v = ['x', 'y', 'z'];
    const sys = `\\begin{cases} ${M.map((row, i) => `${this.poly(row.map((c, j) => [c, v[j]]))} = ${b[i]}`).join(' \\\\ ')} \\end{cases}`;
    const F = (n, dd) => { const g = this.gcd(Math.abs(n), Math.abs(dd)) || 1; return [n / g * Math.sign(dd), Math.abs(dd) / g]; };
    const sub = (x, y) => F(x[0] * y[1] - y[0] * x[1], x[1] * y[1]);
    const mulI = (k, x) => F(k * x[0], x[1]);
    const divI = (x, k) => F(x[0], x[1] * k);
    const tex = (x) => this.frac(x[0], x[1]);
    const x1 = F(b[0], d[0]);
    const y1 = divI(sub([b[1], 1], mulI(M[1][0], x1)), d[1]);
    const z1 = divI(sub(sub([b[2], 1], mulI(M[2][0], x1)), mulI(M[2][1], y1)), d[2]);
    const yJ = F(b[1], d[1]);
    const zJ = F(b[2], d[2]);
    const zMix = divI(sub(sub([b[2], 1], mulI(M[2][0], x1)), mulI(M[2][1], yJ)), d[2]);
    if (z1[0] === x1[0] && z1[1] === x1[1]) return this._L3NUM_gs3();
    const zSign = divI(sub([b[2], 1], [-(mulI(M[2][0], x1)[0] * mulI(M[2][1], y1)[1] + mulI(M[2][1], y1)[0] * mulI(M[2][0], x1)[1]), mulI(M[2][0], x1)[1] * mulI(M[2][1], y1)[1]]), d[2]);
    const T = (x) => `$z^{(1)} = ${tex(x)}$`;
    return this.makeMcq(C, 4, 'Méthode de Gauss-Seidel sur un système 3×3',
      'Appliquer une itération de Gauss-Seidel en réutilisant les valeurs mises à jour',
      `On résout le système $${sys}$ par la méthode de Gauss-Seidel en partant de $(x^{(0)}, y^{(0)}, z^{(0)}) = (0 ; 0 ; 0)$. Que vaut $z^{(1)}$ ?`,
      T(z1),
      [T(zJ), T(zMix), T(zSign), T(F(z1[0] + z1[1], z1[1]))],
      'Gauss-Seidel : chaque nouvelle composante est calculée avec les composantes déjà mises à jour de la même itération.',
      `$x^{(1)} = ${tex(x1)}$, puis $y^{(1)} = \\frac{${b[1]} - ${this.paren(M[1][0])} \\times ${this.paren(tex(x1))}}{${d[1]}}$ ; utilise ces deux valeurs dans la troisième équation.`,
      `$x^{(1)} = ${tex(x1) === `\\frac{${b[0]}}{${d[0]}}` ? tex(x1) : `\\frac{${b[0]}}{${d[0]}} = ${tex(x1)}`}$ ; $y^{(1)} = \\frac{${b[1]} - ${this.paren(M[1][0])} \\times ${this.paren(tex(x1))}}{${d[1]}} = ${tex(y1)}$ ; $z^{(1)} = \\frac{${b[2]}${M[2][0] === 0 ? '' : ` - ${this.paren(M[2][0])} \\times ${this.paren(tex(x1))}`} - ${this.paren(M[2][1])} \\times ${this.paren(tex(y1))}}{${d[2]}} = ${tex(z1)}$. La matrice est à diagonale strictement dominante, la méthode converge.`
    );
  },
_L3NUM_newton() {
    const cube = Math.random() < 0.4;
    const n = cube ? 3 : 2;
    const x0 = this.randInt(1, 6);
    const a = this.randInt(2, cube ? 40 : 30);
    if (x0 ** n === a) return this._L3NUM_newton();
    const p = x0 ** n, d = n * x0 ** (n - 1);
    const T = (v) => `$x_1 = ${v}$`;
    const ans = this.frac((n - 1) * p + a, d);
    const dist = cube
      ? [this.frac(4 * p - a, d), String(x0 - p + a), this.frac(a, x0 * x0), this.frac(p + a, d)]
      : [this.frac(3 * p - a, d), String(x0 - p + a), this.frac(a, x0), this.frac(p + a, x0)];
    return this.makeMcq('L3-NUM', 1, 'Méthode de Newton : une itération',
      'Appliquer la méthode de Newton',
      `On cherche un zéro de $f(x) = x^${n} - ${a}$ par la méthode de Newton, en partant de $x_0 = ${x0}$. Calculer $x_1$ sous forme de fraction irréductible.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      'La méthode de Newton s\'écrit $x_{k+1} = x_k - \\frac{f(x_k)}{f\'(x_k)}$.',
      `Ici $f(x_0) = ${p - a}$ ; calcule $f'(x_0)$.`,
      `$f'(x) = ${n === 2 ? '2x' : '3x^2'}$, donc $f'(x_0) = ${d}$ et $x_1 = ${x0} - ${this.paren(this.frac(p - a, d))} = ${ans}$.`
    );
  },
_L3NUM_euler() {
    const p = this.randChoice([2, 4, 5, 10]);
    const a = this.randNonZero(-4, 4);
    const b = this.randInt(-5, 5);
    const y0 = this.randInt(-5, 5);
    if (a * y0 + b === 0 || p + a === 0) return this._L3NUM_euler();
    const q = p + a;
    const T = (v) => `$y_2 = ${v}$`;
    const y1 = this.frac(q * y0 + b, p);
    const ans = this.frac(q * q * y0 + q * b + p * b, p * p);
    if (ans === y1) return this._L3NUM_euler();
    const r = p - a;
    const dist = [y1, this.frac(p * y0 + 2 * a * y0 + 2 * b, p), this.frac(r * r * y0 + r * b + p * b, p * p), this.frac(q * q * y0 + q * b, p * p)];
    const eq = this.poly([[a, 'y'], [b, '']]);
    return this.makeMcq('L3-NUM', 1, 'Schéma d\'Euler explicite : deux pas',
      'Appliquer le schéma d\'Euler explicite',
      `Pour le problème $y' = ${eq}$, $y(0) = ${y0}$, on applique le schéma d'Euler explicite de pas $h = \\frac{1}{${p}}$. Calculer $y_2$.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      `Le schéma s'écrit $y_{n+1} = y_n + h\\,(${eq.replace(/y/g, 'y_n')})$.`,
      `On trouve $y_1 = ${y1}$ ; recommence à partir de $y_1$.`,
      `Avec $g(y) = ${eq}$ : $g(y_0) = ${a * y0 + b}$, donc $y_1 = ${y0} + \\frac{1}{${p}} \\times ${this.paren(a * y0 + b)} = ${y1}$. Puis $g(y_1) = ${this.frac(a * (q * y0 + b) + b * p, p)}$, donc $y_2 = ${y1} + \\frac{1}{${p}} \\times ${this.paren(this.frac(a * (q * y0 + b) + b * p, p))} = ${ans}$.`
    );
  },
_L3NUM_lagrange() {
    const x0 = this.randInt(-3, 1);
    const x1 = x0 + this.randInt(1, 2);
    const x2 = x1 + this.randInt(1, 3);
    const xs = [x0, x1, x2];
    const ys = [this.randInt(-5, 5), this.randInt(-5, 5), this.randInt(-5, 5)];
    const t = this.randInt(x0 - 1, x2 + 1);
    if (xs.includes(t) || (ys[0] === ys[1] && ys[1] === ys[2])) return this._L3NUM_lagrange();
    const Di = xs.map((xi, i) => xs.reduce((pr, xj, j) => (j === i ? pr : pr * (xi - xj)), 1));
    const Ni = xs.map((_, i) => xs.reduce((pr, xj, j) => (j === i ? pr : pr * (t - xj)), 1));
    const D = Di[0] * Di[1] * Di[2];
    const co = Ni.map((nv, i) => nv * D / Di[i]);
    const num = co.reduce((s, c, i) => s + c * ys[i], 0);
    const T = (v) => `$P(${t}) = ${v}$`;
    const ans = this.frac(num, D);
    const dist = [
      this.frac(ys[0] * (x1 - x0) + (ys[1] - ys[0]) * (t - x0), x1 - x0),
      this.frac(ys[0] + ys[1] + ys[2], 3),
      this.frac(num - 2 * co[1] * ys[1], D),
      this.frac(co.reduce((s, c, i) => s + Math.abs(c) * ys[i], 0), Math.abs(D)),
      this.frac(co[0] * ys[0], D)
    ];
    const L = (i) => this.frac(Ni[i], Di[i]);
    if (L(0) === ans) return this._L3NUM_lagrange();
    return this.makeMcq('L3-NUM', 2, 'Polynôme d\'interpolation de Lagrange',
      'Évaluer un polynôme d\'interpolation',
      `Soit $P$ le polynôme de degré au plus $2$ tel que $P(${x0}) = ${ys[0]}$, $P(${x1}) = ${ys[1]}$ et $P(${x2}) = ${ys[2]}$. Calculer $P(${t})$.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      'Utilise $P = y_0 L_0 + y_1 L_1 + y_2 L_2$, où $L_i(x) = \\prod_{j \\neq i} \\frac{x - x_j}{x_i - x_j}$.',
      `Par exemple, $L_0(${t}) = ${L(0)}$ ; calcule de même $L_1(${t})$ et $L_2(${t})$.`,
      `$L_0(${t}) = ${L(0)}$, $L_1(${t}) = ${L(1)}$, $L_2(${t}) = ${L(2)}$. Donc $P(${t}) = y_0\\,L_0(${t}) + y_1\\,L_1(${t}) + y_2\\,L_2(${t}) = ${ans}$.`
    );
  },
_L3NUM_trapeze() {
    const al = this.randNonZero(-3, 3);
    const be = this.randInt(-4, 4);
    const ga = this.randInt(-4, 4);
    const a = this.randInt(-2, 2);
    const q = this.randChoice([1, 2]);
    const Len = q === 1 ? this.randChoice([2, 3]) : this.randChoice([1, 2]);
    const b = a + Len, N = Len * q;
    const V = [];
    for (let i = 0; i <= N; i++) { const n = a * q + i; V.push(al * n * n + be * n * q + ga * q * q); }
    const inner = V.slice(1, N).reduce((s, v) => s + v, 0);
    const all = V.reduce((s, v) => s + v, 0);
    const T = (v) => `$T = ${v}$`;
    const ans = this.frac(V[0] + V[N] + 2 * inner, 2 * q ** 3);
    const dist = [
      this.frac(2 * al * (b ** 3 - a ** 3) + 3 * be * (b * b - a * a) + 6 * ga * (b - a), 6),
      this.frac(all - V[N], q ** 3),
      this.frac(all, q ** 3),
      this.frac(V[0] + V[N] + 2 * inner, 2 * q * q),
      this.frac((V[0] + V[N]) * Len, 2 * q * q)
    ];
    const fx = this.poly([[al, 'x^2'], [be, 'x'], [ga, '']]);
    const hT = q === 1 ? '1' : '\\frac{1}{2}';
    const vals = V.map((v, i) => `f(${this.frac(a * q + i, q)}) = ${this.frac(v, q * q)}`).join(', \\; ');
    return this.makeMcq('L3-NUM', 2, 'Méthode composite des trapèzes',
      'Appliquer la formule composite des trapèzes',
      `Calculer l'approximation $T$ de $\\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$ donnée par la méthode composite des trapèzes, avec $f(x) = ${fx}$ et le pas $h = ${hT}$.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      '$T = h\\left(\\frac{f(a) + f(b)}{2} + \\sum_{i=1}^{N-1} f(x_i)\\right)$, avec $x_i = a + ih$.',
      `Il y a ici $N = ${N}$ sous-intervalles : commence par calculer $f$ aux points $x_i$.`,
      `$${vals}$. Les valeurs extrêmes comptant pour moitié, la somme pondérée vaut $${this.frac(V[0] + V[N] + 2 * inner, 2 * q * q)}$, donc $T = ${q === 1 ? '' : `${hT} \\times ${this.paren(this.frac(V[0] + V[N] + 2 * inner, 2 * q * q))} = `}${ans}$.`
    );
  },
_L3NUM_simpson() {
    const c3 = this.randNonZero(-2, 2);
    const c2 = this.randInt(-3, 3);
    const c1 = this.randInt(-4, 4);
    const c0 = this.randInt(-5, 5);
    const a = this.randInt(-3, 1);
    const b = a + this.randChoice([2, 4]);
    const m = (a + b) / 2;
    const f = (x) => c3 * x ** 3 + c2 * x * x + c1 * x + c0;
    const [fa, fm, fb] = [f(a), f(m), f(b)];
    const w = fa + 4 * fm + fb;
    const T = (v) => `$S = ${v}$`;
    const ans = this.frac((b - a) * w, 6);
    const dist = [this.frac((b - a) * (fa + fb), 2), String((b - a) * fm), this.frac((b - a) * w, 3), this.frac((b - a) * (fa + fm + fb), 6)];
    const fx = this.poly([[c3, 'x^3'], [c2, 'x^2'], [c1, 'x'], [c0, '']]);
    return this.makeMcq('L3-NUM', 3, 'Formule de Simpson',
      'Appliquer la formule de Simpson et connaître son degré d\'exactitude',
      `Calculer l'approximation $S$ de $\\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$ donnée par la formule de Simpson simple, avec $f(x) = ${fx}$.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      '$S = \\frac{b - a}{6}\\left(f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right)$.',
      `Le milieu de l'intervalle est $${m}$, et $f(${m}) = ${fm}$.`,
      `$f(${a}) = ${fa}$, $f(${m}) = ${fm}$, $f(${b}) = ${fb}$, donc $f(a) + 4f(m) + f(b) = ${w}$ et $S = ${this.frac(b - a, 6)} \\times ${this.paren(w)} = ${ans}$. Comme $f$ est de degré $3$ et que la formule est de degré d'exactitude $3$, $S$ est la valeur exacte de l'intégrale.`
    );
  },
_L3NUM_divdiff() {
    const x0 = this.randInt(-3, 3);
    const x1 = this.randInt(-3, 3);
    const x2 = this.randInt(-3, 3);
    if (x0 === x1 || x1 === x2 || x0 === x2) return this._L3NUM_divdiff();
    const y0 = this.randInt(-6, 6), y1 = this.randInt(-6, 6), y2 = this.randInt(-6, 6);
    const num = (y2 - y1) * (x1 - x0) - (y1 - y0) * (x2 - x1);
    const den = (x2 - x1) * (x1 - x0);
    if (num === 0) return this._L3NUM_divdiff();
    const T = (v) => `$f[x_0, x_1, x_2] = ${v}$`;
    const ans = this.frac(num, den * (x2 - x0));
    if (ans === this.frac(y1 - y0, x1 - x0)) return this._L3NUM_divdiff();
    const dist = [this.frac(num, den), this.frac(num, den * (x2 - x1)), this.frac(-num, den * (x2 - x0)), this.frac(num, den * (x1 - x0))];
    return this.makeMcq('L3-NUM', 3, 'Différence divisée d\'ordre 2',
      'Calculer des différences divisées',
      `Soit $f$ une fonction telle que $f(${x0}) = ${y0}$, $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. On pose $x_0 = ${x0}$, $x_1 = ${x1}$, $x_2 = ${x2}$. Calculer la différence divisée $f[x_0, x_1, x_2]$.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      '$f[x_0, x_1] = \\frac{f(x_1) - f(x_0)}{x_1 - x_0}$ et $f[x_0, x_1, x_2] = \\frac{f[x_1, x_2] - f[x_0, x_1]}{x_2 - x_0}$.',
      `On trouve $f[x_0, x_1] = ${this.frac(y1 - y0, x1 - x0)}$ ; calcule $f[x_1, x_2]$.`,
      `$f[x_0, x_1] = ${this.frac(y1 - y0, x1 - x0)}$ et $f[x_1, x_2] = ${this.frac(y2 - y1, x2 - x1)}$. Donc $f[x_0, x_1, x_2] = \\frac{${this.frac(y2 - y1, x2 - x1)} - ${this.paren(this.frac(y1 - y0, x1 - x0))}}{${x2 - x0}} = ${ans}$.`
    );
  },
_L3NUM_ntrap() {
    const Len = this.randInt(1, 4);
    const M = this.randChoice([1, 2, 3, 4, 6, 8]);
    const k = this.randChoice([2, 3, 4]);
    const K = Len ** 3 * M * 10 ** k;
    const minN = (c) => { let n = 1; while (c * n * n < K) n++; return n; };
    const N = minN(12);
    const T = (v) => `$N = ${v}$`;
    const dist = [N + 1, N - 1, minN(8), minN(24)];
    return this.makeMcq('L3-NUM', 4, 'Méthode des trapèzes : nombre de sous-intervalles',
      'Choisir le pas à partir de la majoration d\'erreur',
      `Soit $f$ de classe $\\mathcal{C}^2$ sur $[0 ; ${Len}]$ avec $|f''| \\le ${M}$. Pour la méthode composite des trapèzes à $N$ sous-intervalles, de pas $h$, l'erreur est majorée par $\\frac{(b - a)h^2}{12}\\sup|f''|$, donc ici par $\\frac{(b - a)h^2}{12} \\times ${M}$. Quel est le plus petit entier $N$ pour lequel ce majorant $\\frac{(b - a)h^2}{12} \\times ${M}$ est inférieur ou égal à $10^{-${k}}$ ?`,
      T(N),
      dist.filter((x) => x !== N && x > 0).map(T),
      `Remplace $h$ par $\\frac{${Len}}{N}$ dans la majoration.`,
      `La condition équivaut à $12N^2 \\ge ${K}$.`,
      `La majoration vaut $\\frac{${Len ** 3 * M}}{12N^2}$. La condition équivaut à $12N^2 \\ge ${K}$. Or $12 \\times ${N - 1}^2 = ${12 * (N - 1) ** 2} < ${K}$ et $12 \\times ${N}^2 = ${12 * N * N} \\ge ${K}$, donc le plus petit entier convenable est $N = ${N}$.`
    );
  },
_L3NUM_gradStep() {
    const s = this.randInt(2, 12);
    const t = this.randNonZero(1 - s, s - 1);
    const at = Math.abs(t);
    const A = this._L3pm([[s, t], [t, s]]);
    const lam = `Les valeurs propres de $A$ sont $${s} - ${at} = ${s - at}$ et $${s} + ${at} = ${s + at}$.`;
    const v = this.randInt(0, 2);
    const title = 'Méthode du gradient : pas et convergence';
    const skill = 'Étudier la méthode du gradient à pas fixe';
    const start = `Soit $A = ${A}$, symétrique définie positive. On résout $Ax = b$ par la méthode du gradient à pas fixe $\\alpha$.`;
    const h1 = 'Le facteur d\'erreur est $\\rho(I - \\alpha A) = \\max_i |1 - \\alpha\\lambda_i|$ : commence par les valeurs propres de $A$.';
    if (v === 0) {
      const T = (x) => `$\\alpha^* = ${x}$`;
      const ans = this.frac(1, s);
      return this.makeMcq('L3-NUM', 4, title, skill, `${start} Déterminer le pas $\\alpha^*$ qui minimise le facteur de convergence.`,
        T(ans), [this.frac(1, s + at), this.frac(2, s), this.frac(2, s + at), this.frac(1, s - at)].filter((x) => x !== ans).map(T),
        h1, 'Le meilleur pas fixe est $\\alpha^* = \\frac{2}{\\lambda_{\\min} + \\lambda_{\\max}}$.',
        `${lam} Donc $\\alpha^* = \\frac{2}{${s - at} + ${s + at}} = ${ans}$.`);
    }
    if (v === 1) {
      const T = (x) => `$\\rho^* = ${x}$`;
      const ans = this.frac(at, s);
      return this.makeMcq('L3-NUM', 4, title, skill, `${start} Avec le meilleur pas fixe, que vaut le facteur de convergence $\\rho^*$ ?`,
        T(ans), [this.frac(s - at, s + at), this.frac(at, s + at), this.frac(2 * at, s), this.frac(s - at, s)].filter((x) => x !== ans).map(T),
        h1, 'Le facteur optimal est $\\frac{\\kappa_2(A) - 1}{\\kappa_2(A) + 1} = \\frac{\\lambda_{\\max} - \\lambda_{\\min}}{\\lambda_{\\max} + \\lambda_{\\min}}$.',
        `${lam} Donc $\\rho^* = \\frac{${s + at} - ${s - at}}{${s + at} + ${s - at}} = \\frac{${2 * at}}{${2 * s}} = ${ans}$.`);
    }
    const T = (x) => `$B = ${x}$`;
    const ans = this.frac(2, s + at);
    return this.makeMcq('L3-NUM', 4, title, skill, `${start} La méthode converge pour tout $x_0$ si et seulement si $0 < \\alpha < B$. Déterminer $B$.`,
      T(ans), [this.frac(2, s - at), this.frac(1, s + at), this.frac(2, s), this.frac(1, s)].filter((x) => x !== ans).map(T),
      h1, 'On doit avoir $|1 - \\alpha\\lambda| < 1$ pour **chaque** valeur propre $\\lambda$ : laquelle est la plus contraignante ?',
      `${lam} La condition $|1 - \\alpha\\lambda| < 1$ équivaut à $0 < \\alpha < \\frac{2}{\\lambda}$ ; la plus contraignante est celle de $\\lambda_{\\max}$, donc $B = ${ans === `\\frac{2}{${s + at}}` ? ans : `\\frac{2}{${s + at}} = ${ans}`}$.`);
  },
_L3NUM_jrho() {
    let a, b, c, d;
    do { a = this.randNonZero(-6, 6); d = this.randNonZero(-6, 6); b = this.randNonZero(-4, 4); c = this.randNonZero(-4, 4); } while (Math.abs(b * c) >= Math.abs(a * d) || this.gcd(Math.abs(b * c), Math.abs(a * d)) === Math.abs(a * d));
    return { a, b, c, d, r2: this.frac(Math.abs(b * c), Math.abs(a * d)) };
  },
_L3NUM_jacobiRho() {
    const { a, b, c, d, r2 } = this._L3NUM_jrho();
    return this.makeMcq('L3-NUM', 2, 'Rayon spectral de la matrice de Jacobi',
      'Étudier la convergence de la méthode de Jacobi',
      `Soit $A = ${this._L3pm([[a, b], [c, d]])}$ et $J = D^{-1}(D - A)$ la matrice d'itération de Jacobi ($D$ = diagonale de $A$). Calculer $\\rho(J)^2$.`,
      `$\\rho(J)^2 = ${r2}$`,
      [this.frac(Math.abs(b * c), a * a + d * d), this.frac(Math.abs(b) + Math.abs(c), Math.abs(a) + Math.abs(d)), this.frac(Math.abs(a * d), Math.abs(b * c)), this.frac(b * b * c * c, a * a * d * d)].filter((x) => x !== r2).map((x) => `$\\rho(J)^2 = ${x}$`),
      `$J = \\begin{pmatrix} 0 & -\\frac{a_{12}}{a_{11}} \\\\ -\\frac{a_{21}}{a_{22}} & 0 \\end{pmatrix}$.`,
      'Les valeurs propres $\\mu$ de $J$ vérifient $\\mu^2 = \\frac{a_{12}a_{21}}{a_{11}a_{22}}$.',
      `$\\mu^2 = \\frac{${b} \\times ${this.paren(c)}}{${a} \\times ${this.paren(d)}}$, donc $\\rho(J)^2 = ${r2} < 1$ : la méthode de Jacobi converge.`
    );
  },
_L3NUM_gsRho() {
    const { a, b, c, d, r2 } = this._L3NUM_jrho();
    return this.makeMcq('L3-NUM', 3, 'Rayon spectral de la matrice de Gauss-Seidel',
      'Comparer Jacobi et Gauss-Seidel pour une matrice $2 \\times 2$',
      `Soit $A = ${this._L3pm([[a, b], [c, d]])}$. Calculer le rayon spectral $\\rho(G)$ de la matrice d'itération de Gauss-Seidel $G = (D - E)^{-1}F$ (où $A = D - E - F$, $D$ diagonale, $-E$ strictement inférieure, $-F$ strictement supérieure).`,
      `$\\rho(G) = ${r2}$`,
      [this.frac(Math.abs(b), Math.abs(a)), this.frac(Math.abs(c), Math.abs(d)), this.frac(Math.abs(a * d), Math.abs(b * c)), this.frac(Math.abs(b * c), a * a + d * d)].filter((x) => x !== r2).map((x) => `$\\rho(G) = ${x}$`),
      'Écris la première itération : $x_1$ est calculé avec l\'ancien $x_2$, puis $x_2$ avec le nouveau $x_1$.',
      '$G = \\begin{pmatrix} 0 & -\\frac{a_{12}}{a_{11}} \\\\ 0 & \\frac{a_{12}a_{21}}{a_{11}a_{22}} \\end{pmatrix}$ est triangulaire.',
      `$G$ a pour valeurs propres $0$ et $\\frac{${b} \\times ${this.paren(c)}}{${a} \\times ${this.paren(d)}}$, donc $\\rho(G) = ${r2}$, le carré du rayon spectral de Jacobi : Gauss-Seidel converge deux fois plus vite.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const lin = (c, v) => {
    let s = '';
    c.forEach((k, i) => {
      if (!k) return;
      const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    return s || '0';
  };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const dec = (x) => G.formatDecimal(x);
const mille = (n) => G.formatThousands(n);
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
    });
  };
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir: retenir[0].toUpperCase() + retenir.slice(1), indice, competence: 'Organiser une démonstration' });
const REEL = '*Entier, décimal ou fraction irréductible.*';
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const ligne = (pts, c, d) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
    const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
    return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
  };
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const code = (l) => '\n\n```python\n' + l.join('\n') + '\n```\n\n';
const numerote = (l) => { const w = Math.max(...l.map((x) => x.length)) + 3; return code(l.map((x, i) => x.padEnd(w) + '# ' + (i + 1))); };
const numErreur = () => {
    const [bas, haut] = pick([[0.5, 10], [0.2, 8], [0.1, 6], [2, 50], [0.5, 20], [4, 60], [0.25, 12], [1, 45], [0.4, 14], [3, 90]]), K = Math.round(haut / bas), s = pick([1, -1]), mid = rnd(Math.ceil(bas) + 1, haut - 1);
    const vp = melange([bas, haut * s, mid * pick([1, -1])]), e = pick([0.1, 0.2, 0.05, 0.3, 0.02]), v = Math.round(K * e * 1000) / 1000;
    return exo({
      title: 'Conditionnement et erreur sur la solution', skill: 'Majorer l\'effet d\'une erreur sur les données',
      statement: r`On résout $Ax = b$, où $A$ est une matrice symétrique réelle de valeurs propres $${vp.map(dec).join('$, $').replace(/\$, \$([^$]*)$/, '$ et $$$1')}$. Le second membre $b$ est connu avec une erreur relative d'au plus $${dec(e)}\,\%$, en norme euclidienne.

**Quelle majoration, en pourcentage, peut-on garantir pour l'erreur relative sur $x$ ?**`,
      answer: String(v), placeholder: 'Un nombre, sans le symbole %',
      hint1: r`Quel nombre, calculé avec $A$, mesure la façon dont une erreur relative peut grossir ?`, hint2: r`$\dfrac{\|\delta x\|}{\|x\|} \le \kappa_2(A)\,\dfrac{\|\delta b\|}{\|b\|}$. Pour une matrice symétrique, $\kappa_2(A) = \dfrac{\max|\lambda|}{\min|\lambda|}$.`,
      solution: r`$A$ est symétrique : $\|A\|_2$ est la plus grande valeur propre en valeur absolue, et $\|A^{-1}\|_2$ est l'inverse de la plus petite. Donc
$$\kappa_2(A) = \dfrac{${haut}}{${dec(bas)}} = ${K}.$$

L'erreur relative peut être multipliée par $${K}$ au plus : $${K} \times ${dec(e)}\,\% = ${dec(v)}\,\%$.

Cette borne est atteinte pour certains couples $(b, \delta b)$ : on ne peut pas garantir mieux.`
    });
  };
const numDominante = () => {
    const s = () => rnd(-5, 5, [0]), a = [s(), s()], b = [s(), s()], c = [s(), s()], k = rnd(-3, 3), S = (l) => Math.abs(l[0]) + Math.abs(l[1]), d = S(b) + rnd(1, 3), v = Math.max(S(a) + 1, S(c) + 1 - k);
    if (v + k <= 0) return numDominante();
    return exo({
      title: 'Rendre une matrice à diagonale strictement dominante', skill: 'Tester un critère de convergence',
      statement: r`Soit $m$ un entier positif et $A = ${mat([['m', a[0], a[1]], [b[0], d, b[1]], [c[0], c[1], k ? `m ${pm(k)}` : 'm']])}$.

**Quel est le plus petit $m$ pour lequel $A$ est à diagonale strictement dominante ?** La méthode de Jacobi converge alors pour tout vecteur de départ.`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Le critère se vérifie ligne par ligne. Que compares-tu dans chaque ligne ?`, hint2: r`Pour chaque $i$ : $|a_{ii}| > \displaystyle\sum_{j \neq i} |a_{ij}|$, avec une inégalité stricte et des valeurs absolues.`,
      solution: r`• Ligne 1 : $m > ${Math.abs(a[0])} + ${Math.abs(a[1])} = ${S(a)}$.

• Ligne 2 : $${d} > ${Math.abs(b[0])} + ${Math.abs(b[1])} = ${S(b)}$ : c'est toujours vrai.

• Ligne 3 : $${k ? `m ${pm(k)}` : 'm'} > ${Math.abs(c[0])} + ${Math.abs(c[1])} = ${S(c)}$${k ? `, soit $m > ${S(c) - k}$` : ''}.

Il faut donc $m > ${v - 1}$. L'inégalité est stricte : le plus petit entier est $m = ${v}$.

Le critère est suffisant, pas nécessaire : la méthode peut converger pour des valeurs plus petites.`
    });
  };
const numRayleigh = () => {
    let A, x; const s = () => rnd(-3, 4); do { const [a, b, c, d, e, f] = [s(), s(), s(), s(), s(), s()]; A = [[a, b, c], [b, d, e], [c, e, f]]; x = [rnd(-2, 3), rnd(-2, 3), rnd(-2, 3)]; } while (x.filter(Boolean).length < 2 || new Set(x.map(Math.abs)).size < 2);
    const y = A.map((l) => l.reduce((t, a, j) => t + a * x[j], 0)), num = x.reduce((t, a, i) => t + a * y[i], 0), den = x.reduce((t, a) => t + a * a, 0);
    return exo({
      title: 'Quotient de Rayleigh', skill: 'Estimer une valeur propre',
      statement: r`Soit $A = ${mat(A)}$ et $x = ${mat(x.map((a) => [a]))}$.

**Calculer le quotient de Rayleigh $R(x) = \dfrac{{}^tx\,A\,x}{{}^tx\,x}$.** Il donne une estimation de valeur propre dans la méthode de la puissance itérée.

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 17/6',
      hint1: r`Calcule d'abord le vecteur $Ax$.`, hint2: r`Ensuite, $R(x) = \dfrac{\langle x, Ax \rangle}{\|x\|_2^2}$ : deux produits scalaires suffisent.`,
      solution: r`$Ax = ${mat(y.map((a) => [a]))}$.

$\langle x, Ax \rangle = ${x.map((a, i) => [a, y[i]]).filter(([a]) => a).map(([a, b], i) => `${i ? par(a) : a} \\times ${par(b)}`).join(' + ')} = ${num}$ et $\|x\|_2^2 = ${den}$.

Donc $R(x) = ${num === 0 ? '0' : r`\dfrac{${num}}{${den}}${pgcd(num, den) > 1 ? ` = ${ff(num, den)}` : ''}`}$.

Comme $A$ est symétrique, ce nombre est compris entre la plus petite et la plus grande valeur propre de $A$. Il est exact si $x$ est un vecteur propre.`
    });
  };
const numPuissance = () => {
    let A, x0, x1, x2; do { A = [[rnd(1, 5), rnd(-2, 4)], [rnd(-2, 4), rnd(1, 5)]]; x0 = pick([[1, 0], [0, 1], [1, 1], [1, -1]]); const m = (x) => A.map((l) => l[0] * x[0] + l[1] * x[1]); x1 = m(x0); x2 = m(x1); } while (!x1[0] || !x2[0] || !A[0][1] || !A[1][0] || x1[0] * x2[1] === x1[1] * x2[0] || (A[0][0] - A[1][1]) ** 2 + 4 * A[0][1] * A[1][0] <= 0);
    return exo({
      title: 'Deux étapes de la puissance itérée', skill: 'Approcher la valeur propre dominante',
      statement: r`Soit $A = ${mat(A)}$ et $x_0 = ${mat(x0.map((a) => [a]))}$. On calcule, sans normaliser, $x_1 = Ax_0$ puis $x_2 = Ax_1$.

On estime la valeur propre dominante par le quotient $\lambda \approx \dfrac{(x_2)_1}{(x_1)_1}$ des premières coordonnées. **Quelle valeur obtient-on ?**

${REEL}`,
      answer: qa(x2[0], x1[0]), placeholder: 'Ex. : 13/4',
      hint1: r`Calcule $x_1$, puis $x_2$, avec deux produits matrice-vecteur. Il est inutile de calculer $A^2$.`, hint2: r`Si $x_k \approx c\,\lambda^kv$, alors le quotient de deux coordonnées successives tend vers $\lambda$.`,
      solution: r`$x_1 = Ax_0 = ${mat(x1.map((a) => [a]))}$ et $x_2 = Ax_1 = ${mat(x2.map((a) => [a]))}$.

L'estimation est $\lambda \approx ${x2[0] % x1[0] || x1[0] < 0 ? r`\dfrac{${x2[0]}}{${x1[0]}}${pgcd(x2[0], x1[0]) > 1 || x1[0] < 0 ? ` = ${ff(x2[0], x1[0])}` : ''}` : x2[0] / x1[0]}$.

Après deux étapes seulement, ce n'est qu'un ordre de grandeur. L'erreur est multipliée à chaque étape par un nombre proche de $\left|\dfrac{\lambda_2}{\lambda_1}\right|$. En pratique, on normalise $x_k$ pour éviter des nombres trop grands.`
    });
  };
const numRelaxation = () => {
    const [p, q] = [pick([2, 4, 5]), pick([2, 4, 5])], a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), f = rnd(-8, 9, [0]), g = rnd(-8, 9), w = pick([1.2, 0.5, 1.5, 0.8, 1.4]), x0 = Math.random() < 0.5 ? [0, 0] : [rnd(-2, 2), rnd(-2, 2)];
    const R4 = (x) => Math.round(x * 1e6) / 1e6 + 0, gx = R4((f - a * x0[1]) / p), x = R4((1 - w) * x0[0] + w * gx), gy = R4((g - b * x) / q), y = R4((1 - w) * x0[1] + w * gy), cst = R4(1 - w);
    if ([x, y].some((t) => String(t).length > 7)) return numRelaxation();
    const pd = (t) => (t < 0 ? `(${dec(t)})` : dec(t));
    return exo({
      title: 'Une étape de relaxation', skill: 'Appliquer la méthode de relaxation',
      statement: r`On résout le système
$$\begin{cases} ${lin([p, a], ['x', 'y'])} = ${f} \\ ${lin([b, q], ['x', 'y'])} = ${g} \end{cases}$$
par la méthode de relaxation (SOR) de paramètre $\omega = ${dec(w)}$, à partir de $(x_0, y_0) = (${x0.join(', ')})$.

**Donner le couple $(x_1 ; y_1)$ obtenu après une étape.**

*Écrire les valeurs exactes, par exemple (1,2 ; -0,35).*`,
      answer: rep([x, y]), placeholder: '(x₁ ; y₁)',
      hint1: r`À chaque ligne, calcule d'abord la valeur que donnerait Gauss-Seidel, puis mélange-la avec l'ancienne valeur.`, hint2: r`$x_1 = (1 - \omega)x_0 + \omega\,\tilde{x}$. Pour la seconde ligne, utilise la valeur $x_1$ que tu viens de calculer.`,
      solution: r`**Première ligne.** Gauss-Seidel donnerait $\tilde{x} = \dfrac{${f} - ${par(a)} \times ${par(x0[1])}}{${p}} = ${dec(gx)}$. Donc
$$x_1 = ${pd(cst)} \times ${par(x0[0])} + ${dec(w)} \times ${pd(gx)} = ${dec(x)}.$$

**Seconde ligne**, avec la nouvelle valeur $x_1$ : $\tilde{y} = \dfrac{${g} - ${par(b)} \times ${pd(x)}}{${q}} = ${dec(gy)}$. Donc
$$y_1 = ${pd(cst)} \times ${par(x0[1])} + ${dec(w)} \times ${pd(gy)} = ${dec(y)}.$$

Avec $\omega = 1$, on retrouverait exactement Gauss-Seidel.`
    });
  };
const numProgramme = () => {
    const [prog, res, quoi, tr] = pick([
      () => {
        const y0 = rnd(1, 4), n = 3, [e, f, m] = pick([['t - y', (t, y) => t - y, 'y\' = t - y'], ['2 * t + y', (t, y) => 2 * t + y, 'y\' = 2t + y'], ['y - 1', (t, y) => y - 1, 'y\' = y - 1'], ['t * y', (t, y) => t * y, 'y\' = ty'], ['4 - 2 * y', (t, y) => 4 - 2 * y, 'y\' = 4 - 2y']]), h = 0.5;
        let t = 0, y = y0; const l = []; for (let k = 0; k < n; k++) { y = y + h * f(t, y); t += h; l.push(r`• tour ${k + 1} : $y = ${dec(y)}$, puis $t = ${dec(t)}$`); }
        return [[`y = ${y0}`, 't = 0', 'h = 0.5', `for k in range(${n}):`, `    y = y + h * (${e})`, '    t = t + h', 'print(y)'], y, r`C'est la méthode d'Euler explicite pour $${m}$, avec un pas de $${dec(0.5)}$ et $${n}$ étapes. L'ordre des deux lignes compte : $y$ est calculé avec l'ancienne valeur de $t$.`, l];
      },
      () => {
        const N = rnd(2, 60, [4, 9, 16, 25, 36, 49]), a0 = Math.floor(Math.sqrt(N)), n = rnd(3, 4); let a = a0, b = a0 + 1; const l = [];
        for (let k = 0; k < n; k++) { const c = (a + b) / 2; if (c * c > N) b = c; else a = c; l.push(r`• tour ${k + 1} : $c = ${dec(c)}$ et $c^2 ${c * c > N ? '>' : '<'} ${N}$, donc $${c * c > N ? 'b' : 'a'} = ${dec(c)}$`); }
        return [[`a = ${a0}`, `b = ${a0 + 1}`, `for k in range(${n}):`, '    c = (a + b) / 2', `    if c ** 2 > ${N}:`, '        b = c', '    else:', '        a = c', 'print(a)'], a, r`C'est une dichotomie : $a$ est une valeur approchée par défaut de $\sqrt{${N}}$. L'intervalle a pour longueur $\dfrac{1}{2^{${n}}}$ à la fin.`, l];
      },
      () => {
        const p = [rnd(-3, 3, [0]), rnd(-4, 4), rnd(-5, 5), rnd(-6, 6)], x = rnd(-3, 4, [0, 1]); let s = 0; const l = [];
        p.forEach((c, k) => { s = s * x + c; l.push(r`• tour ${k + 1} : $s = ${s}$`); });
        return [[`p = [${p.join(', ')}]`, `x = ${x}`, 's = 0', 'for c in p:', '    s = s * x + c', 'print(s)'], s, r`C'est le schéma de Hörner : il calcule $P(${x})$ pour $P(X) = ${lin(p, ['X^3', 'X^2', 'X', ''])}$, avec une seule multiplication par coefficient.`, l];
      },
      () => {
        const n = rnd(4, 9), l = []; let c = 0; for (let k = 0; k < n - 1; k++) { c += (n - 1 - k) * (n - k); l.push(r`• $k = ${k}$ : la boucle intérieure fait $${n - 1 - k}$ tour${n - 1 - k > 1 ? 's' : ''} et ajoute chaque fois $${n - k}$, donc $c = ${c}$`); }
        return [[`n = ${n}`, 'c = 0', 'for k in range(n - 1):', '    for i in range(k + 1, n):', '        c = c + n - k', 'print(c)'], c, r`Ce programme compte les multiplications et divisions du pivot de Gauss sur la partie matrice, pour une taille $${n}$. Le total est $\dfrac{(n - 1)n(n + 1)}{3}$, de l'ordre de $\dfrac{n^3}{3}$.`, l];
      },
      () => {
        const n = rnd(3, 4), a = rnd(0, 2), [e, f, m] = pick([['x ** 2', (x) => x * x, 'x^2'], ['x ** 2 + 1', (x) => x * x + 1, 'x^2 + 1'], ['x * (4 - x)', (x) => x * (4 - x), 'x(4 - x)'], ['6 - x', (x) => 6 - x, '6 - x']]); let s = 0; const l = [];
        for (let k = 0; k < n; k++) { const x = a + (k + 0.5) * 0.5; s += f(x); l.push(r`• $k = ${k}$ : $x = ${dec(x)}$, puis $s = ${dec(s)}$`); }
        return [[`a = ${a}`, 'h = 0.5', 's = 0', `for k in range(${n}):`, '    x = a + (k + 0.5) * h', `    s = s + ${e.includes(' + ') || e.includes(' - ') && !e.includes('(') ? `(${e})` : e}`, 'print(h * s)'], s / 2, r`C'est la méthode du point milieu pour $\displaystyle\int_{${a}}^{${dec(a + n / 2)}} (${m})\,dx$. Il ne faut pas oublier le facteur $h = ${dec(0.5)}$ de la dernière ligne.`, l];
      }
    ])();
    return exo({
      title: 'Prévoir l\'affichage d\'un programme', skill: 'Suivre l\'exécution d\'un programme de calcul',
      statement: r`On exécute ce programme Python.${code(prog)}**Quelle valeur affiche-t-il ?**`,
      answer: String(res), placeholder: 'Un nombre',
      hint1: r`Fais un tableau avec une colonne par variable et une ligne par tour de boucle.`, hint2: r`Dans une boucle, chaque ligne utilise les valeurs les plus récentes. \`range(n)\` donne les entiers de $0$ à $n - 1$.`.replace(/\\`/g, '`'),
      solution: r`On suit les variables tour par tour :

${tr.join(' ;\n\n')}.

Le programme affiche $${dec(res)}$.

**Ce qu'il fait.** ${quoi}`
    });
  };
const numTangente = () => {
    let x0, y0, dx, dy; do { x0 = rnd(3, 6); y0 = rnd(2, 6); dx = rnd(1, 3); dy = rnd(1, 5); } while (pgcd(dx, dy) > 1 || y0 * dx % dy === 0 || 1.27 * y0 * dx / dy >= x0 || y0 - dy < -2);
    const m = dy / dx, c = m * m / (6 * y0), P = plan(0, 7, -2, 7, 38, 30), f = (x) => y0 + m * (x - x0) + c * (x - x0) ** 2, tg = (x) => y0 + m * (x - x0);
    const cr = []; for (let i = 0; i <= 140; i++) { const x = i / 20; if (f(x) >= -2 && f(x) <= 7 && (y0 <= 4 || x > x0 - 3 * y0 / m)) cr.push([P.X(x), P.Y(f(x))]); }
    const xa = Math.max(0, x0 - (y0 + 2) / m), xb = Math.min(7, x0 + (7 - y0) / m), B = [x0 - dx, y0 - dy];
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. Courbe bleue de f, qui passe par le point (${x0}, ${y0}). Droite rouge en pointillés : tangente à la courbe en ce point, elle passe aussi par le point (${B[0]}, ${B[1]}).`,
      P.body + ligne(cr, BLUE) + L(P.X(xa), P.Y(tg(xa)), P.X(xb), P.Y(tg(xb)), { c: RED, d: '7 4' }) + dot(P.X(x0), P.Y(y0), BLUE, 5) + dot(P.X(B[0]), P.Y(B[1]), RED, 4));
    return exo({
      title: 'Une étape de Newton lue sur une figure', skill: 'Interpréter la méthode de Newton par la tangente',
      statement: r`On cherche un zéro de $f$ par la méthode de Newton, à partir de $x_0 = ${x0}$. La figure montre la courbe de $f$ et sa tangente au point d'abscisse $${x0}$, qui passe par les deux points marqués.${fig}**Quelle est la valeur exacte de $x_1$ ?**

${REEL}`,
      answer: qa(x0 * dy - y0 * dx, dy), placeholder: 'Ex. : 7/3',
      hint1: r`Où se trouve $x_1$ sur la figure ? Une lecture approchée ne suffit pas : calcule-le.`, hint2: r`$x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}$, où $f'(x_0)$ est la pente de la tangente. Lis-la entre les deux points marqués.`,
      solution: r`On lit $f(${x0}) = ${y0}$. La tangente passe par $(${x0}, ${y0})$ et $(${B[0]}, ${B[1]})$ : sa pente est $f'(${x0}) = \dfrac{${y0} - ${par(B[1])}}{${x0} - ${par(B[0])}} = ${ff(dy, dx)}$.

$x_1$ est l'abscisse du point où cette tangente coupe l'axe des abscisses :
$$x_1 = ${x0} - \dfrac{${y0}}{${ff(dy, dx)}} = ${x0} - ${ff(y0 * dx, dy)} = ${ff(x0 * dy - y0 * dx, dy)}.$$

Le zéro de $f$ le plus proche de $x_0$ est un peu à gauche de $x_1$ : ici, la courbe est au-dessus de sa tangente.`
    });
  };
const numCorriger = () => {
    const [sujet, prog, bugs] = pick([
      [r`cette fonction doit calculer une valeur approchée de $\displaystyle\int_a^b f(x)\,dx$ par la méthode des trapèzes, avec $n$ sous-intervalles`,
        ['def trapezes(f, a, b, n):', '    h = (b - a) / n', '    s = (f(a) + f(b)) / 2', '    for k in range(1, n):', '        s = s + f(a + k * h)', '    return h * s'],
        [[3, '    s = f(a) + f(b)', r`les valeurs aux deux bouts comptent chacune pour moitié`], [4, '    for k in range(0, n):', r`$f(a)$ est déjà compté dans la ligne 3 : la boucle doit commencer à $1$`], [2, '    h = (b - a) / (n - 1)', r`il y a $n$ sous-intervalles, donc le pas est $\frac{b - a}{n}$`], [6, '    return s', r`il manque la largeur $h$ de chaque trapèze`]]],
      [r`cette fonction doit effectuer **une** étape de la méthode de Jacobi pour le système $Ax = b$, à partir du vecteur $x$`,
        ['def jacobi(A, b, x):', '    n = len(b)', '    y = [0] * n', '    for i in range(n):', '        s = 0', '        for j in range(n):', '            if j != i:', '                s = s + A[i][j] * x[j]', '        y[i] = (b[i] - s) / A[i][i]', '    return y'],
        [[3, '    y = x', r`$y$ et $x$ désignent alors la même liste : les nouvelles valeurs remplacent les anciennes pendant le calcul, ce qui donne la méthode de Gauss-Seidel`], [9, '        y[i] = (s - b[i]) / A[i][i]', r`on isole $x_i$ : c'est $b_i$ moins la somme des autres termes, et non l'inverse`], [9, '        y[i] = (b[i] - s) / A[0][0]', r`on divise par le coefficient diagonal de la ligne $i$`], [8, '                s = s + A[j][i] * x[j]', r`la ligne $i$ du système contient les coefficients $a_{ij}$, pas $a_{ji}$`]]],
      [r`cette fonction doit approcher par dichotomie un zéro de $f$, continue sur $[a ; b]$, avec $f(a)$ et $f(b)$ de signes contraires`,
        ['def dichotomie(f, a, b, eps):', '    while b - a > eps:', '        c = (a + b) / 2', '        if f(a) * f(c) <= 0:', '            b = c', '        else:', '            a = c', '    return (a + b) / 2'],
        [[4, '        if f(a) * f(c) > 0:', r`si $f(a)$ et $f(c)$ ont le même signe, le zéro est dans $[c ; b]$ : c'est $a$ qu'il faut remplacer`], [2, '    while b - a < eps:', r`il faut continuer tant que l'intervalle est trop grand. Ici, la boucle ne démarre pas`], [3, '        c = (b - a) / 2', r`$\frac{b - a}{2}$ est la demi-longueur, pas le milieu`]]],
      [r`cette fonction doit effectuer $n$ étapes de la méthode d'Euler explicite, de pas $h$, pour $y' = F(t, y)$`,
        ['def euler(F, t, y, h, n):', '    for k in range(n):', '        y = y + h * F(t, y)', '        t = t + h', '    return y'],
        [[3, '        y = y + F(t, y)', r`l'accroissement de $y$ est la pente multipliée par le pas $h$`], [3, '        y = h * F(t, y)', r`il faut partir de l'ancienne valeur de $y$`], [4, '        t = t * h', r`le temps avance de $h$ à chaque étape : c'est une addition`]]],
      [r`cette fonction doit calculer $P(x)$ par le schéma de Hörner, où la liste \`p\` contient les coefficients de $P$ par degrés **décroissants**`.replace(/\\`/g, '`'),
        ['def horner(p, x):', '    s = p[0]', '    for k in range(1, len(p)):', '        s = s * x + p[k]', '    return s'],
        [[4, '        s = s + x * p[k]', r`c'est la somme déjà calculée qui doit être multipliée par $x$`], [5, '    return s * x', r`le dernier tour de boucle a ajouté le terme constant, donc $s$ vaut déjà $P(x)$`], [2, '    s = 1', r`le calcul doit partir du coefficient dominant`]]]
    ]), [n, faux, why] = pick(bugs), l = prog.slice(); l[n - 1] = faux;
    return exo({
      title: 'Trouver la ligne à corriger dans un programme', skill: 'Vérifier un programme de calcul numérique',
      statement: r`Le numéro de chaque ligne est écrit en commentaire. En principe, ${sujet}. Une seule ligne est fausse.${numerote(l)}**Quel est le numéro de cette ligne ?**`,
      answer: String(n), placeholder: 'Un numéro de ligne',
      hint1: r`Teste le programme à la main sur un cas très simple, dont tu connais le résultat.`, hint2: r`Regarde d'abord l'initialisation, puis les bornes de la boucle, puis la formule, et enfin la valeur renvoyée.`,
      solution: r`L'erreur est à la **ligne ${n}** : ${why}.

Ligne corrigée :
${code([prog[n - 1].trim()])}
Pour trouver ce genre d'erreur, on compare le programme à un calcul fait à la main sur un petit exemple.`
    });
  };
const sci = (x) => { let e = Math.floor(Math.log10(x)), m = Math.round(x / 10 ** e * 10) / 10; if (m >= 10) { m /= 10; e++; } return e === 0 ? dec(m) : r`${dec(m)} \times 10^{${e}}`; };
const numOrdreMethode = () => {
    const p = rnd(1, 4), N0 = pick([5, 10, 20, 50]), q = pick([2, 2, 3, 10]), C = rnd(12, 95) / 10, e0 = C * 10 ** -rnd(1, 3), N = [N0, N0 * q, N0 * q * q], e = N.map((n, i) => e0 / q ** (p * i) * (1 + rnd(-10, 10) / 1000));
    return exo({
      title: 'Ordre d\'une méthode lu sur ses erreurs', skill: 'Mesurer l\'ordre de convergence d\'une méthode',
      statement: r`On teste une méthode numérique sur un problème dont la solution est connue. Avec $N$ sous-intervalles, donc un pas $h$ proportionnel à $\dfrac{1}{N}$, on mesure ces erreurs :

| $N$ | $${mille(N[0])}$ | $${mille(N[1])}$ | $${mille(N[2])}$ |
| --- | --- | --- | --- |
| Erreur | $${sci(e[0])}$ | $${sci(e[1])}$ | $${sci(e[2])}$ |

L'erreur se comporte comme $C\,h^p$. **Quel est l'entier $p$, l'ordre de la méthode ?**`,
      answer: String(p), placeholder: 'Un entier',
      hint1: r`Par combien l'erreur est-elle divisée quand $N$ est multiplié par $${q}$ ?`, hint2: r`Si l'erreur est $C\,h^p$, diviser $h$ par $${q}$ divise l'erreur par $${q}^p$.`,
      solution: r`Quand $N$ est multiplié par $${q}$, le pas $h$ est divisé par $${q}$.

L'erreur est alors divisée par environ $\dfrac{${sci(e[0])}}{${sci(e[1])}} \approx ${mille(q ** p)}$, et le second quotient donne le même ordre de grandeur.

Or ${p === 1 ? r`$${q} = ${q}^p$ pour $p = 1$` : r`$${mille(q ** p)} = ${q}^{${p}}$`} : la méthode est d'ordre $p = ${p}$.

${['C\'est le comportement de la méthode d\'Euler explicite.', 'C\'est le comportement de la méthode des trapèzes ou de celle du point milieu.', 'Un tel ordre demande une méthode plus élaborée, comme certaines méthodes de Runge-Kutta.', 'C\'est le comportement de la méthode de Simpson, ou de la méthode de Runge-Kutta classique.'][p - 1]}`
    });
  };
const numJacobi = () => {
    const sym = Math.random() < 0.4; let a, b, c, n, d;
    do { a = rnd(2, 9); c = rnd(2, 9); b = rnd(-6, 6, [0]); [n, d] = sym ? [Math.round(Math.sqrt(a * c)), 1] : [a * c, Math.abs(b)]; } while ((sym && n * n !== a * c) || (!sym && n % d === 0 && Math.random() < 0.6));
    const A = sym ? [[a, 't'], ['t', c]] : pick([[[a, 't'], [b, c]], [[a, b], ['t', c]]]), prod = sym ? 't^2' : lin([b], ['t']);
    return exo({
      title: 'Convergence de Jacobi selon un paramètre', skill: 'Calculer un rayon spectral avec un paramètre',
      statement: r`Pour $t \in \mathbb{R}$, on applique la méthode de Jacobi à un système de matrice $A = ${mat(A)}$.

**Pour quelles valeurs de $t$ la méthode converge-t-elle, quel que soit le vecteur de départ ?**

*Écrire un intervalle, avec des entiers ou des fractions irréductibles, par exemple ]-5/2 ; 5/2[.*`,
      answer: `]${qa(-n, d)};${qa(n, d)}[`, placeholder: ']… ; …[',
      hint1: r`Écris la matrice d'itération $J$, puis cherche ses valeurs propres en fonction de $t$.`, hint2: r`$J$ a une diagonale nulle : ses valeurs propres vérifient $\lambda^2 = \dfrac{a_{12}a_{21}}{a_{11}a_{22}}$. Elles peuvent être complexes, et c'est leur module qui compte.`,
      solution: r`La matrice de Jacobi est $J = ${mat([['0', r`-\frac{${A[0][1]}}{${a}}`], [r`-\frac{${A[1][0]}}{${c}}`, '0']]).replace(/-\\frac\{-(\d+)\}/g, '\\frac{$1}')}$. Son polynôme caractéristique est $\lambda^2 - \dfrac{${prod}}{${a * c}}$.

Les deux valeurs propres, réelles ou imaginaires pures, ont le même module : $\rho(J)^2 = \dfrac{|${prod}|}{${a * c}}$.

La méthode converge pour tout départ si et seulement si $\rho(J) < 1$, donc $|${prod}| < ${a * c}$, soit $|t| < ${ff(n, d)}$.

L'ensemble cherché est $\left]${ff(-n, d)} ; ${ff(n, d)}\right[$. Le critère de la diagonale strictement dominante demanderait ${sym ? r`$|t| < ${Math.min(a, c)}$${a === c ? ' : ici, il donne le même résultat' : ', ce qui est plus restrictif'}` : 'des conditions sur chaque ligne : il est suffisant, mais pas nécessaire'}.`
    });
  };
const numOmega = () => {
    let A, l, m; do { const a = rnd(1, 9), c = rnd(1, 9), b = rnd(-4, 4, [0]), D = (a - c) ** 2 + 4 * b * b, s = Math.round(Math.sqrt(D)); A = [[a, b], [b, c]]; l = (a + c - s) / 2; m = (a + c + s) / 2; if (s * s !== D) l = 0; } while (l <= 0);
    return exo({
      title: 'Meilleur pas pour le gradient à pas fixe', skill: 'Optimiser un rayon spectral',
      statement: r`Pour résoudre $Ax = b$ avec $A = ${mat(A)}$, symétrique définie positive, on utilise l'itération
$$x_{k+1} = x_k - \alpha\,(Ax_k - b), \quad \alpha > 0.$$

On choisit le pas $\alpha$ qui rend le rayon spectral $\rho$ de la matrice d'itération le plus petit possible. **Donner le couple $(\alpha ; \rho)$.**

*Écrire des fractions irréductibles.*`,
      answer: rep([qa(2, l + m), qa(m - l, l + m)]), placeholder: '(2/7 ; 3/7)',
      hint1: r`La matrice d'itération est $I - \alpha A$. Quelles sont ses valeurs propres, en fonction de celles de $A$ ?`, hint2: r`$\rho = \max\big(|1 - \alpha\lambda_1|, |1 - \alpha\lambda_2|\big)$. Le minimum est atteint quand les deux valeurs absolues sont égales.`,
      solution: r`**Valeurs propres de $A$.** Trace $${l + m}$, déterminant $${l * m}$ : ce sont $\lambda_1 = ${l}$ et $\lambda_2 = ${m}$.

**Rayon spectral.** $I - \alpha A$ a pour valeurs propres $1 - ${lin([l], [r`\alpha`])}$ et $1 - ${lin([m], [r`\alpha`])}$. Quand $\alpha$ augmente à partir de $0$, $|1 - ${lin([l], [r`\alpha`])}|$ diminue d'abord, mais $|1 - ${lin([m], [r`\alpha`])}|$ finit par augmenter. Le meilleur choix est celui où les deux sont égales :
$$1 - ${lin([l], [r`\alpha`])} = ${lin([m], [r`\alpha`])} - 1, \quad \text{d'où } \alpha = \dfrac{2}{${l} + ${m}} = ${ff(2, l + m)}.$$

Alors $\rho = 1 - ${l === 1 ? '' : `${l} \\times `}${ff(2, l + m)} = ${ff(m - l, l + m)}$.

On retrouve $\rho = \dfrac{\kappa_2(A) - 1}{\kappa_2(A) + 1}$ avec $\kappa_2(A) = ${ff(m, l)}$ : plus $A$ est mal conditionnée, plus la méthode est lente.`
    });
  };
const numJuger = () => juger({
    titre: 'Méthodes numériques : juger des affirmations', competence: 'Connaître les garanties d\'une méthode',
    sujet: r`$A$ est une matrice réelle inversible, et les fonctions sont aussi dérivables que nécessaire.`,
    indice: r`Pour chaque affirmation, cherche un petit exemple : une matrice diagonale, une fonction comme $\arctan$, un polynôme.`,
    vrai: [
      propo(r`Si $A$ est à diagonale strictement dominante, la méthode de Jacobi converge pour tout vecteur de départ.`, 1, r`Dans ce cas $\|J\|_\infty < 1$, donc $\rho(J) < 1$.`),
      propo(r`Multiplier $A$ par $1\,000$ ne change pas son conditionnement.`, 1, r`$\|1\,000A\|$ est multiplié par $1\,000$ et $\|(1\,000A)^{-1}\|$ est divisé par $1\,000$.`),
      propo(r`Si $A$ est orthogonale, alors $\kappa_2(A) = 1$.`, 1, r`$A$ et $A^{-1}$ conservent la norme euclidienne : leur norme subordonnée vaut $1$.`),
      propo(r`La méthode de Simpson est exacte pour tous les polynômes de degré $3$.`, 1, r`Son degré d'exactitude est $3$, un de plus que ce que donne l'interpolation, grâce à la symétrie.`),
      propo(r`$x_{k+1} = Bx_k + c$ peut converger pour tout départ même si $\|B\|_\infty > 1$.`, 1, r`Seul compte $\rho(B) < 1$. Par exemple, $B = \begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}$ a un rayon spectral nul.`),
      propo(r`Près d'un zéro simple, l'erreur de la méthode de Newton est à peu près élevée au carré à chaque étape, à une constante près.`, 1, r`C'est la convergence quadratique : le nombre de décimales justes double environ à chaque étape.`)
    ],
    faux: [
      propo(r`Une matrice de déterminant très petit est toujours mal conditionnée.`, 0, r`$10^{-3}I$ a un déterminant minuscule, mais un conditionnement égal à $1$.`),
      propo(r`La méthode de Newton converge quel que soit le point de départ.`, 0, r`Pour $\arctan$, elle diverge si l'on part trop loin de $0$. Le théorème est local.`),
      propo(r`Quand on augmente le nombre de points équidistants, le polynôme d'interpolation d'une fonction $\mathcal{C}^\infty$ converge toujours uniformément vers elle.`, 0, r`C'est le phénomène de Runge : pour $\frac{1}{1 + x^2}$ sur $[-5 ; 5]$, l'écart explose près des bords.`),
      propo(r`Si le résidu $\|b - A\tilde{x}\|$ est petit, alors $\tilde{x}$ est proche de la solution, quelle que soit la matrice.`, 0, r`L'erreur relative peut être $\kappa(A)$ fois plus grande que le résidu relatif.`),
      propo(r`Si la méthode de Jacobi converge pour une matrice, celle de Gauss-Seidel converge aussi.`, 0, r`C'est faux en général : il existe des matrices $3 \times 3$ pour lesquelles seule la méthode de Jacobi converge.`),
      propo(r`Diviser le pas par $2$ divise l'erreur de la méthode des trapèzes par $2$ environ.`, 0, r`L'erreur est de l'ordre de $h^2$ : elle est divisée par $4$ environ.`)
    ]
  });
const numOrdre = () => pick([
    () => preuve('rôle du conditionnement', r`$A$ est inversible, $Ax = b$ avec $b \neq 0$, et $A(x + \delta x) = b + \delta b$. On veut montrer que $\frac{\|\delta x\|}{\|x\|} \le \|A\|\,\|A^{-1}\|\,\frac{\|\delta b\|}{\|b\|}$.`, [
      r`On soustrait les deux systèmes : $A\,\delta x = \delta b$.`,
      r`On inverse cette relation : $\delta x = A^{-1}\delta b$, donc $\|\delta x\| \le \|A^{-1}\|\,\|\delta b\|$.`,
      r`Il reste à diviser par $\|x\|$, qu'il faut donc minorer. Du premier système, on tire $\|b\| = \|Ax\| \le \|A\|\,\|x\|$.`,
      r`Cette minoration s'écrit $\frac{1}{\|x\|} \le \frac{\|A\|}{\|b\|}$, car $b \neq 0$ et $x \neq 0$.`,
      r`On multiplie membre à membre les majorations de $\|\delta x\|$ et de $\frac{1}{\|x\|}$ : c'est l'inégalité cherchée.`
    ], r`l'inégalité utilise $A^{-1}$ pour majorer l'erreur, et $A$ pour minorer la solution.`),
    () => preuve('Jacobi et diagonale dominante', r`$A$ est à diagonale strictement dominante. On veut montrer que la méthode de Jacobi converge pour tout vecteur de départ.`, [
      r`Les $a_{ii}$ ne sont pas nuls, donc la matrice d'itération $J$ existe. Ses coefficients sont $0$ sur la diagonale et $-\frac{a_{ij}}{a_{ii}}$ ailleurs.`,
      r`Pour la ligne $i$ de cette matrice, la somme des valeurs absolues est $\frac{1}{|a_{ii}|}\sum_{j \neq i} |a_{ij}|$, strictement inférieure à $1$ par hypothèse.`,
      r`On prend le maximum de ces sommes sur toutes les lignes : $\|J\|_\infty < 1$.`,
      r`Le rayon spectral est majoré par cette norme subordonnée, donc $\rho(J) < 1$.`,
      r`Un rayon spectral strictement inférieur à $1$ entraîne la convergence pour tout départ.`
    ], r`une norme facile à calculer suffit souvent à majorer le rayon spectral.`),
    () => preuve('erreur d\'interpolation', r`$f$ est de classe $\mathcal{C}^{\,n+1}$ sur un intervalle $I$, $P$ est le polynôme de degré au plus $n$ qui interpole $f$ en des points distincts $x_0, \dots, x_n$ de $I$, et $\pi(t) = \prod_{i=0}^{n} (t - x_i)$. Pour $x \in I$ distinct des $x_i$, on veut écrire $f(x) - P(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\,\pi(x)$, avec $\xi \in I$.`, [
      r`On pose $g(t) = f(t) - P(t) - K\pi(t)$, où la constante $K$ est choisie pour que $g(x) = 0$.`,
      r`Ainsi définie, $g$ s'annule en $x$ et aux $n + 1$ points $x_i$ : elle a au moins $n + 2$ zéros distincts.`,
      r`On applique le théorème de Rolle entre ces zéros, puis entre ceux de $g'$, et ainsi de suite : $g^{(n+1)}$ s'annule en un point $\xi$.`,
      r`Or $P^{(n+1)} = 0$ et $\pi^{(n+1)} = (n+1)!$. L'égalité $g^{(n+1)}(\xi) = 0$ donne donc $K = \frac{f^{(n+1)}(\xi)}{(n+1)!}$.`,
      r`On reporte cette valeur de $K$ dans $g(x) = 0$ : c'est la formule annoncée.`
    ], r`on fabrique une fonction qui a un zéro de trop, puis on utilise le théorème de Rolle.`)
  ])();
const numPoids = () => {
    const ch = [[0, 1], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [1, 1]], V = [[[0, 1], [1, 2], [1, 1]]].map(String); let n, w, den = 1; const h = pick([1, 1, 2, 3]);
    do {
      n = melange(ch).slice(0, 3).sort((a, b) => a[0] / a[1] - b[0] / b[1]);
      const x = n.map(([a, b]) => a * 12 / b);
      w = x.map((xi, i) => { const [p, q] = x.filter((_, j) => j !== i); return [2 * 144 - 3 * 12 * (p + q) + 6 * p * q, 6 * (xi - p) * (xi - q)]; }).map(([a, b]) => { const g = pgcd(a, b) * Math.sign(b); return [a / g, b / g]; });
    } while (V.includes(String(n)) || w.some(([a, b]) => b > 24 || !a));
    const noeuds = n.map(([a, b]) => { const g = pgcd(a * h, b); return [a * h / g, b / g]; }), po = w.map(([a, b]) => { const g = pgcd(a * h, b); return [a * h / g, b / g]; });
    return exo({
      title: 'Trouver les poids d\'une formule de quadrature', skill: 'Imposer un degré d\'exactitude',
      statement: r`On cherche des réels $\alpha$, $\beta$ et $\gamma$ tels que la formule
$$\int_0^{\,${h}} f(x)\,dx \approx \alpha f\left(${ff(...noeuds[0])}\right) + \beta f\left(${ff(...noeuds[1])}\right) + \gamma f\left(${ff(...noeuds[2])}\right)$$
soit exacte pour tous les polynômes de degré au plus $2$. **Donner le triplet $(\alpha ; \beta ; \gamma)$.**

*Écrire des fractions irréductibles.*`,
      answer: rep(po.map((x) => qa(...x))), placeholder: '(2/3 ; -1/3 ; 2/3)',
      hint1: r`Par linéarité, il suffit que la formule soit exacte pour trois polynômes simples. Lesquels ?`, hint2: r`Écris l'égalité pour $f = 1$, $f = x$ et $f = x^2$ : on obtient un système de trois équations.`,
      solution: r`La formule est linéaire en $f$ : il suffit de la vérifier pour $1$, $x$ et $x^2$.
$$\begin{cases} \alpha + \beta + \gamma = ${h} \\ ${noeuds.map((x, i) => [x, [r`\alpha`, r`\beta`, r`\gamma`][i]]).filter(([x]) => x[0]).map(([x, s]) => `${x[0] === x[1] ? '' : ff(...x) + r`\,`}${s}`).join(' + ')} = ${ff(h * h, 2)} \\ ${noeuds.map((x, i) => [x, [r`\alpha`, r`\beta`, r`\gamma`][i]]).filter(([x]) => x[0]).map(([x, s]) => `${x[0] === x[1] ? '' : ff(x[0] ** 2, x[1] ** 2) + r`\,`}${s}`).join(' + ')} = ${ff(h ** 3, 3)} \end{cases}$$

La résolution donne $\alpha = ${ff(...po[0])}$, $\beta = ${ff(...po[1])}$ et $\gamma = ${ff(...po[2])}$. La solution est unique, car les trois nœuds sont distincts : le déterminant du système est un déterminant de Vandermonde.

**Contrôle.** La somme des poids est bien $${h}$, la longueur de l'intervalle.${po.some(([a]) => a < 0) ? ' Un poids négatif est possible, mais il rend la formule plus sensible aux erreurs d\'arrondi.' : ''}`
    });
  };
const numStabilite = () => {
    const l = rnd(1, 4), m = rnd(12, 90), p = rnd(-2, 2, [0]), q = rnd(-2, 2), T = pick([1, 2, 5, 10]), P = [[1, p], [q, 1 + p * q]];
    const A = [[-l * P[1][1] * P[0][0] + m * P[0][1] * P[1][0], l * P[0][0] * P[0][1] - m * P[0][1] * P[0][0]], [-l * P[1][0] * P[1][1] + m * P[1][1] * P[1][0], l * P[1][0] * P[0][1] - m * P[1][1] * P[0][0]]], N = Math.floor(m * T / 2) + 1;
    return exo({
      title: 'Stabilité de la méthode d\'Euler explicite', skill: 'Choisir un pas qui garantit la stabilité',
      statement: r`Le système différentiel $Y' = AY$, avec $A = ${mat(A)}$, a toutes ses solutions qui tendent vers $0$. On le résout sur $[0 ; ${T}]$ par la méthode d'Euler explicite avec $N$ pas égaux.

On impose que l'itération $Y_{k+1} = (I + hA)Y_k$ soit stable, c'est-à-dire que $Y_k \to 0$ quand $k \to +\infty$ pour tout $Y_0$. **Quel est le plus petit $N$ possible ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`Cherche les valeurs propres de $A$, avec sa trace et son déterminant. Que deviennent-elles pour $I + hA$ ?`, hint2: r`Il faut $|1 + h\lambda| < 1$ pour **chaque** valeur propre $\lambda$. C'est la plus grande en valeur absolue qui impose le pas.`,
      solution: r`**Valeurs propres de $A$.** La trace vaut $${-l - m}$ et le déterminant $${mille(l * m)}$ : ce sont $${-l}$ et $${-m}$.

**Stabilité.** Les valeurs propres de $I + hA$ sont $1 ${l === 1 ? '- h' : `- ${l}h`}$ et $1 - ${m}h$. Il faut $\rho(I + hA) < 1$, donc $|1 ${l === 1 ? '- h' : `- ${l}h`}| < 1$ et $|1 - ${m}h| < 1$. La seconde condition est la plus forte : $h < ${ff(2, m)}$.

**Nombre de pas.** Avec $h = \dfrac{${T}}{N}$, on obtient $N > \dfrac{${T} \times ${m}}{2} = ${ff(T * m, 2)}$. L'inégalité est stricte : $N = ${N}$.

La composante en $e^{-${m}t}$ disparaît presque tout de suite de la solution exacte, mais elle impose un pas très petit : le problème est **raide**.`
    });
  };
const numEtapes = () => {
    const [prog, n, sol] = pick([
      () => { const a = rnd(0, 3), L0 = pick([1, 2, 3, 4, 5]), k = rnd(2, 6), eps = 10 ** -k; let n = 0, d = L0; while (d > eps) { d /= 2; n++; }
        const N = (a + rnd(2, 8) / 10 * L0) ** 2;
        return [[`a, b, n = ${a}, ${a + L0}, 0`, `while b - a > ${eps < 1e-4 ? `1e-${k}` : String(eps)}:`, '    c = (a + b) / 2', `    if c ** 2 > ${Math.round(N * 10) / 10}:`, '        b = c', '    else:', '        a = c', '    n = n + 1', 'print(n)'], n,
          r`À chaque tour, la longueur $b - a$ est divisée par $2$, quel que soit le côté choisi. Après $n$ tours, elle vaut $\dfrac{${L0}}{2^n}$.

La boucle s'arrête dès que $\dfrac{${L0}}{2^n} \le 10^{-${k}}$, soit $2^n \ge ${mille(L0 * 10 ** k)}$.

Or $2^{${n - 1}} = ${mille(2 ** (n - 1))}$ et $2^{${n}} = ${mille(2 ** n)}$ : le programme affiche $${n}$.`]; },
      () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [2, 5], [3, 5], [1, 5]]), k = rnd(2, 5), E = rnd(1, 9), eps = 10 ** -k; let n = 0, e = E; while (e > eps) { e = p * e / q; n++; }
        const v = (m) => { const x = E * (p / q) ** m; return sci(x); };
        return [[`e, n = ${E}, 0`, `while e > ${eps < 1e-4 ? `1e-${k}` : String(eps)}:`, `    e = ${p === 1 ? '' : `${p} * `}e / ${q}`, '    n = n + 1', 'print(n)'], n,
          r`Ce programme prévoit le nombre d'étapes d'une méthode itérative dont l'erreur, au départ $${E}$, est multipliée par $\rho = ${ff(p, q)}$ à chaque étape. Après $n$ tours, elle vaut $${E === 1 ? '' : `${E} \\times `}\left(${ff(p, q)}\right)^n$.

La boucle s'arrête dès que ce nombre est au plus $10^{-${k}}$, soit $n \ge \dfrac{${k}\ln 10${E === 1 ? '' : ` + \\ln ${E}`}}{-\ln\left(${ff(p, q)}\right)}$.

On trouve $n = ${n}$. En effet, après $${n - 1}$ tours l'erreur vaut environ $${v(n - 1)}$, et après $${n}$ tours environ $${v(n)}$.`]; }
    ])();
    return exo({
      title: 'Nombre de tours d\'une boucle while', skill: 'Prévoir le nombre d\'itérations d\'une méthode',
      statement: r`On exécute ce programme Python.${code(prog)}**Quelle valeur affiche-t-il ?** Il faut raisonner, pas suivre la boucle tour par tour. La calculatrice est permise.`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Quelle quantité décide de l'arrêt ? Comment change-t-elle à chaque tour ?`, hint2: r`C'est une suite géométrique : écris sa valeur après $n$ tours, puis l'inégalité qui arrête la boucle.`,
      solution: sol
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-NUM'(tier) {
      return tire(tier, {
        1: [numErreur, numDominante, numRayleigh],
        2: [numPuissance, numRelaxation, numProgramme, numTangente],
        3: [numCorriger, numOrdreMethode, numJacobi, numOmega, numJuger, numOrdre],
        4: [numPoids, numStabilite, numEtapes, numOrdre]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-NUM"] = "1b3731";
