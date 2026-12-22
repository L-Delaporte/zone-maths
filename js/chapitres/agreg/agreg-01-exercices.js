// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_DET(tier) {
    const more = this._L23_more('L2DET', tier);
    if (more) return more;
    const P = (v) => this.paren(v);
    if (tier === 1) {
      let M;
      do {
        M = [[this.randInt(-6, 6), this.randInt(-6, 6)], [this.randInt(-6, 6), this.randInt(-6, 6)]];
      } while (M.flat().filter((x) => x === 0).length > 1);
      const [[a, b], [c, d]] = M;
      const det = a * d - b * c;
      return this.makeMcq('L2-DET', 1, 'Déterminant 2x2',
        "Calculer un déterminant d'ordre 2",
        `Calculer le déterminant de la matrice $A = ${this._L2_pm(M)}$.`,
        `$\\det(A) = ${det}$`,
        [`$\\det(A) = ${a * d + b * c}$`, `$\\det(A) = ${-det}$`, `$\\det(A) = ${a * b - c * d}$`, `$\\det(A) = ${a * c - b * d}$`, `$\\det(A) = ${det + 2}$`],
        "Pour une matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, le déterminant vaut $ad - bc$.",
        'Produit de la diagonale principale moins produit de l\'antidiagonale.',
        `$\\det(A) = ${a * d !== 0 && b * c !== 0 ? `${P(a)} \\times ${P(d)} - ${P(b)} \\times ${P(c)} = ${a * d} - ${P(b * c)}` : a * d !== 0 ? `${P(a)} \\times ${P(d)}` : b * c !== 0 ? `-${P(b)} \\times ${P(c)}` : '0'} = ${det}$ (produit diagonal moins produit antidiagonal).`
      );
    }
    if (tier === 2) {
      const M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-3, 3)));
      const det = this._L2_det3(M);
      const [a, b, c] = M[0];
      const m1 = M[1][1] * M[2][2] - M[1][2] * M[2][1];
      const m2 = M[1][0] * M[2][2] - M[1][2] * M[2][0];
      const m3 = M[1][0] * M[2][1] - M[1][1] * M[2][0];
      const pos = a * M[1][1] * M[2][2] + b * M[1][2] * M[2][0] + c * M[1][0] * M[2][1];
      return this.makeMcq('L2-DET', 2, 'Déterminant 3x3',
        "Développer un déterminant d'ordre 3 selon une ligne",
        `Calculer le déterminant de la matrice $A = ${this._L2_pm(M)}$.`,
        `$\\det(A) = ${det}$`,
        [`$\\det(A) = ${a * m1 + b * m2 + c * m3}$`, `$\\det(A) = ${-det}$`, `$\\det(A) = ${pos}$`, `$\\det(A) = ${det + 1}$`, `$\\det(A) = ${det - 2}$`],
        'Développe selon la première ligne en alternant les signes $+, -, +$.',
        'Chaque coefficient de la ligne est multiplié par le déterminant $2 \\times 2$ obtenu en supprimant sa ligne et sa colonne (règle de Sarrus possible aussi).',
        `En développant selon la première ligne : $\\det(A) = ${[[a, m1, '+'], [b, m2, '-'], [c, m3, '+']].filter(([x]) => x !== 0).map(([x, m, sg], j) => { const cx = sg === '-' ? -x : x; return `${j === 0 ? (cx < 0 ? '-' : '') : (cx < 0 ? '- ' : '+ ')}${Math.abs(x)} \\times ${P(m)}`; }).join(' ') || '0'} = ${det}$.`
      );
    }
    if (tier === 3) {
      const n = this.randInt(2, 4);
      const a = this.randChoice([-3, -2, -1, 2, 3]);
      const b = this.randChoice([-2, -1, 2, 3, 4]);
      const k = this.randChoice([-1, 2, -2, 3]);
      const p = this.randChoice([-1, 1, 2]);
      const m = this.randChoice([1, 1, 2]);
      const kStr = k === -1 ? '-' : String(k);
      const aStr = p === -1 ? 'A^{-1}' : this.pow('A', p);
      const bStr = m === 1 ? this.randChoice(['B', '{}^{t}B']) : 'B^{2}';
      const expr = `${kStr}${aStr}${bStr.startsWith('{}^') ? '\\,' : ''}${bStr}`;
      const kn = k ** n;
      const num = kn * (p === -1 ? 1 : a ** p) * b ** m;
      const den = p === -1 ? a : 1;
      const ans = this.frac(num, den);
      const numNoN = k * (p === -1 ? 1 : a ** p) * b ** m;
      return this.makeMcq('L2-DET', 3, 'Propriétés algébriques du déterminant',
        'Utiliser la multiplicativité et l\'homogénéité du déterminant',
        `Soient $A, B \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ telles que $\\det(A) = ${a}$ et $\\det(B) = ${b}$. Calculer $\\det(${expr})$.`,
        `$\\det(${expr}) = ${ans}$`,
        [this.frac(numNoN, den), this.frac(-num, den), this.frac(num * k, den), this.frac(num, 2 * den), this.frac(num * (p === -1 ? a * a : 1), den), this.frac(kn * a * b, 1), this.frac(num + den, den)].map((x) => `$\\det(${expr}) = ${x}$`),
        `$\\det(\\lambda M) = \\lambda^{n} \\det(M)$ en dimension $n$ (ici $n = ${n}$).`,
        '$\\det(MN) = \\det(M)\\det(N)$, $\\det({}^{t}M) = \\det(M)$ et $\\det(M^{-1}) = \\frac{1}{\\det(M)}$.',
        `$\\det(${expr}) = ${this.paren(k)}^{${n}} \\times ${p === -1 ? this.paren(this.frac(1, a)) : (p === 1 ? this.paren(a) : `${this.paren(a)}^{${p}}`)} \\times ${m === 1 ? this.paren(b) : `${this.paren(b)}^{2}`} = ${ans}$.`
      );
    }
    let xs;
    do {
      xs = [this.randInt(-3, 5), this.randInt(-3, 5), this.randInt(-3, 5)];
    } while (new Set(xs).size < 3);
    const M = xs.map((x) => [1, x, x * x]);
    const [x1, x2, x3] = xs;
    const det = (x2 - x1) * (x3 - x1) * (x3 - x2);
    return this.makeMcq('L2-DET', 4, 'Déterminant de Vandermonde',
      'Reconnaître et calculer un déterminant de Vandermonde',
      `Calculer le déterminant $V = \\begin{vmatrix} ${M.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{vmatrix}$.`,
      `$V = ${det}$`,
      [`$V = ${-det}$`, `$V = ${(x1 - x2) + (x1 - x3) + (x2 - x3)}$`, `$V = ${(x2 + x1) * (x3 + x1) * (x3 + x2)}$`, `$V = ${2 * det}$`, `$V = ${x1 * x2 * x3}$`],
      'C\'est un déterminant de Vandermonde de lignes $(1, x_i, x_i^2)$.',
      '$V(x_1, x_2, x_3) = \\prod_{i < j} (x_j - x_i) = (x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$.',
      `Avec $x_1 = ${x1}$, $x_2 = ${x2}$, $x_3 = ${x3}$ : $V = ${this.paren(x2 - x1)} \\times ${this.paren(x3 - x1)} \\times ${this.paren(x3 - x2)} = ${det}$.`
    );
  },
generateL2_DUA(tier) {
    const more = this._L23_more('L2DUA', tier);
    if (more) return more;
    if (tier === 1) {
      let c;
      do { c = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (c.filter((x) => x !== 0).length < 2);
      const u = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
      const val = c[0] * u[0] + c[1] * u[1] + c[2] * u[2];
      const phi = this.poly([[c[0], 'e_1^*'], [c[1], 'e_2^*'], [c[2], 'e_3^*']]);
      return this.makeMcq('L2-DUA', 1, "Évaluation d'une forme linéaire",
        'Utiliser les formes coordonnées de la base duale',
        `Dans $\\mathbb{R}^3$ muni de la base canonique $(e_1, e_2, e_3)$ et de sa base duale $(e_1^*, e_2^*, e_3^*)$, on pose $\\varphi = ${phi}$. Calculer $\\varphi(u)$ pour $u = ${this._L2_tuple(u)}$.`,
        `$\\varphi(u) = ${val}$`,
        [`$\\varphi(u) = ${-val}$`, `$\\varphi(u) = ${c[0] + c[1] + c[2] + u[0] + u[1] + u[2]}$`, `$\\varphi(u) = ${c[0] * u[2] + c[1] * u[1] + c[2] * u[0]}$`, `$\\varphi(u) = ${val + 1}$`],
        '$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
        '$\\varphi(x, y, z) = ' + this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]) + '$.',
        `$\\varphi(u) = ${c.map((x, i) => [x, i]).filter(([x]) => x !== 0).map(([x, i], j) => `${j === 0 ? x : this.formatSign(x)} \\times ${this.paren(u[i])}`).join(' ')} = ${val}$.`
      );
    }
    if (tier === 2) {
      const P = this._L2_unimod(3);
      const d = this._L2_det2(P);
      const e1 = [P[0][0], P[1][0]];
      const e2 = [P[0][1], P[1][1]];
      const which = this.randChoice([1, 2]);
      const row1 = [P[1][1] * d, -P[0][1] * d];
      const row2 = [-P[1][0] * d, P[0][0] * d];
      const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
      const target = which === 1 ? row1 : row2;
      const other = which === 1 ? row2 : row1;
      const ans = `$e_${which}^*(x, y) = ${f(target)}$`;
      const bad = [other, which === 1 ? e1 : e2, [-target[0], -target[1]], [target[1], target[0]], [P[0][0], P[0][1]]];
      const isDual = (r) => (r[0] * e1[0] + r[1] * e1[1]) === (which === 1 ? 1 : 0) && (r[0] * e2[0] + r[1] * e2[1]) === (which === 2 ? 1 : 0);
      return this._L23_mcq('L2-DUA', 2, 'Calcul d\'une base duale',
        'Déterminer les formes coordonnées dans une base de $\\mathbb{R}^2$',
        `Dans $\\mathbb{R}^2$, on considère la base $\\mathcal{B} = (e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. Déterminer la forme linéaire $e_${which}^*$ de la base duale.`,
        ans, bad.filter((r) => !isDual(r) && (r[0] !== 0 || r[1] !== 0)).map((r) => `$e_${which}^*(x, y) = ${f(r)}$`),
        '$e_i^*(e_j) = \\delta_{ij}$ (1 si $i = j$, 0 sinon).',
        'Les formes duales sont les lignes de $P^{-1}$, où $P$ a pour colonnes $e_1$ et $e_2$.',
        `$P = ${this._L2_pm(P)}$, $\\det(P) = ${d}$, $P^{-1} = ${this._L2_pm([row1, row2])}$. La ligne ${which} donne ${ans} ; on vérifie $e_${which}^*(e_1) = ${which === 1 ? 1 : 0}$ et $e_${which}^*(e_2) = ${which === 2 ? 1 : 0}$.`,
        `(${target[0]};${target[1]})`, 'Saisir le couple (a;b) des coefficients de la forme cherchée, écrite ax + by.'
      );
    }
    if (tier === 3) {
      let n, p, q, r;
      do { n = this.randInt(4, 9); p = this.randInt(1, n - 1); q = this.randInt(1, n - 1); r = this.randInt(1, Math.min(p, q)); } while (p + q - r > n || r === Math.min(p, q));
      const fam = this.randChoice(['sum', 'inter']);
      const val = fam === 'sum' ? n - (p + q - r) : n - r;
      const target = fam === 'sum' ? 'F^{\\circ} \\cap G^{\\circ}' : 'F^{\\circ} + G^{\\circ}';
      return this.makeMcq('L2-DUA', 3, "Dimension d'orthogonaux dans le dual",
        'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$ et les relations avec somme et intersection',
        `Soit $E$ un espace vectoriel de dimension $${n}$, $F$ et $G$ deux sous-espaces avec $\\dim F = ${p}$, $\\dim G = ${q}$ et $\\dim(F \\cap G) = ${r}$. Que vaut $\\dim(${target})$ ? (On note $H^{\\circ}$ l'orthogonal de $H$ dans $E^*$.)`,
        `$${val}$`,
        [`$${p + q - r}$`, `$${Math.max(n - p - q, 0) === val ? n - p : Math.max(n - p - q, 0)}$`, `$${fam === 'sum' ? n - r : n - (p + q - r)}$`, `$${2 * n - p - q}$`, `$${r}$`],
        '$\\dim H^{\\circ} = \\dim E - \\dim H$.',
        fam === 'sum' ? '$F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ et Grassmann donne $\\dim(F + G)$.' : '$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$.',
        fam === 'sum'
          ? `$\\dim(F + G) = ${p} + ${q} - ${r} = ${p + q - r}$, et $F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ donc sa dimension vaut $${n} - ${p + q - r} = ${val}$.`
          : `$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$, de dimension $${n} - ${r} = ${val}$.`
      );
    }
    let u, v, nrm;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      nrm = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    } while (nrm.every((x) => x === 0) || nrm.filter((x) => x !== 0).length < 2);
    const g = nrm.reduce((s, x) => this.gcd(s, x), 0);
    nrm = nrm.map((x) => x / g);
    const fnz = nrm.find((x) => x !== 0);
    if (fnz < 0) nrm = nrm.map((x) => -x);
    const F = (c) => `$\\varphi(x, y, z) = ${this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']])}$`;
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const bad = [[nrm[0], -nrm[1], nrm[2]], [nrm[2], nrm[1], nrm[0]], u, v, [nrm[1], nrm[0], nrm[2]], [-nrm[0], nrm[1], nrm[2]]]
      .filter((c) => c.some((x) => x !== 0) && !(dot(c, u) === 0 && dot(c, v) === 0));
    return this.makeMcq('L2-DUA', 4, "Hyperplan comme noyau d'une forme linéaire",
      'Déterminer une forme linéaire de noyau donné',
      `Dans $\\mathbb{R}^3$, soit $H = \\mathrm{Vect}(u, v)$ avec $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Laquelle de ces formes linéaires vérifie $\\ker \\varphi = H$ ?`,
      F(nrm), bad.map(F),
      'Une forme non nulle $\\varphi(x, y, z) = ax + by + cz$ a pour noyau $H$ si et seulement si $\\varphi(u) = \\varphi(v) = 0$.',
      'Le vecteur $(a, b, c)$ est orthogonal à $u$ et à $v$ : pense au produit vectoriel $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$.',
      `$u \\wedge v = ${this._L2_tuple(nrm.map((x) => x * g * (fnz < 0 ? -1 : 1)))}$, proportionnel à $${this._L2_tuple(nrm)}$. La forme ${F(nrm)} vérifie $\\varphi(u) = 0$ et $\\varphi(v) = 0$ ; comme $\\dim \\ker \\varphi = 2 = \\dim H$, on a $\\ker \\varphi = H$.`
    );
  },
_L23_mat3(lo = -2, hi = 3, dmax = 6) {
    let M, d;
    do {
      M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(lo, hi)));
      d = this._L2_det3(M);
    } while (d === 0 || Math.abs(d) > dmax || M.flat().filter((x) => x === 0).length > 3);
    return M;
  },
_L23_lin(c, vars = ['x', 'y', 'z']) {
    return this.poly(c.map((x, i) => [x, vars[i]]));
  },
_L2DET_fams(tier) {
    return {
      1: [this._L2DET_param2, this._L2DET_com2],
      2: [this._L2DET_cramer2, this._L2DET_invcoef],
      3: [this._L2DET_ops, this._L2DET_struct],
      4: [this._L2DET_param3, this._L2DET_cramer3]
    }[tier];
  },
_L2DET_param2() {
    let a, c, k;
    do { a = this.randNonZero(-5, 5); c = this.randNonZero(-4, 4); k = this.randNonZero(-3, 3); } while (Math.abs(c * k) > 9 || a * k === c);
    const x = a * k;
    const M = `\\begin{pmatrix} ${a} & x \\\\ ${c} & ${c * k} \\end{pmatrix}`;
    return this.makeMcq('L2-DET', 1, 'Matrice 2x2 non inversible : valeur du paramètre',
      'Utiliser le critère $\\det(A) = 0$',
      `Pour quelle valeur du réel $x$ la matrice $A = ${M}$ n'est-elle pas inversible ?`,
      `$x = ${x}$`,
      [`$x = ${-x}$`, `$x = ${this.frac(c * k, a)}$`, `$x = ${a * c * k}$`, `$x = ${this.frac(a * c, c * k)}$`, `$x = ${k}$`],
      '$A$ est inversible si et seulement si $\\det(A) \\neq 0$.',
      `$\\det(A) = ${this.paren(a)} \\times ${this.paren(c * k)} - ${this.paren(c)} \\cdot x$ : résous $\\det(A) = 0$.`,
      `$\\det(A) = ${a * c * k} ${c > 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x$, qui s'annule pour $x = ${x}$. Pour cette valeur, les colonnes de $A$ sont proportionnelles et $A$ n'est pas inversible.`
    );
  },
_L2DET_com2() {
    let M;
    do { M = [[this.randInt(-6, 6), this.randInt(-6, 6)], [this.randInt(-6, 6), this.randInt(-6, 6)]]; } while (M.flat().some((x) => x === 0) || M[0][1] === M[1][0] || M[0][0] === M[1][1]);
    const [[a, b], [c, d]] = M;
    const T = (v) => `$${this._L23_tup(v)}$`;
    return this._L23_mcq('L2-DET', 1, "Comatrice d'une matrice 2x2",
      'Calculer les cofacteurs $C_{ij} = (-1)^{i+j} \\Delta_{ij}$',
      `Soit $A = ${this._L2_pm(M)}$. On note $\\mathrm{com}(A) = \\begin{pmatrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{pmatrix}$ sa comatrice. Donner $(\\alpha ; \\beta ; \\gamma ; \\delta)$.`,
      T([d, -c, -b, a]),
      [T([d, -b, -c, a]), T([d, c, b, a]), T([a, -b, -c, d]), T([-d, c, b, -a])],
      'Le cofacteur $C_{ij}$ vaut $(-1)^{i+j}$ fois le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$.',
      `En dimension $2$, supprimer la ligne $1$ et la colonne $1$ laisse $${d}$ ; attention au signe $(-1)^{i+j}$ des cofacteurs non diagonaux.`,
      `$C_{11} = ${d}$, $C_{12} = ${c < 0 ? `-${this.paren(c)} = ` : ''}${-c}$, $C_{21} = ${b < 0 ? `-${this.paren(b)} = ` : ''}${-b}$, $C_{22} = ${a}$. Donc $\\mathrm{com}(A) = ${this._L2_pm([[d, -c], [-b, a]])}$ ; on vérifie $A \\, {}^{t}\\mathrm{com}(A) = \\det(A) I_2$ avec $\\det(A) = ${a * d - b * c}$.`,
      `(${d};${-c};${-b};${a})`, 'Saisir (α;β;γ;δ), par exemple (2;-1;0;5).'
    );
  },
_L2DET_cramer2() {
    let a, b, c, d, D, x, y;
    do {
      a = this.randNonZero(-5, 5); b = this.randNonZero(-5, 5); c = this.randNonZero(-5, 5); d = this.randNonZero(-5, 5);
      D = a * d - b * c; x = this.randInt(-4, 4); y = this.randInt(-4, 4);
    } while (D === 0 || x === y || (x === 0 && y === 0));
    const e = a * x + b * y, f = c * x + d * y;
    const Dx = e * d - b * f, Dy = a * f - e * c;
    const T = (u, v) => `$(x ; y) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-DET', 2, 'Système de Cramer 2x2',
      'Résoudre un système de Cramer à l\'aide des déterminants',
      `Résoudre le système $\\begin{cases} ${this._L23_lin([a, b])} = ${e} \\\\ ${this._L23_lin([c, d])} = ${f} \\end{cases}$ par les formules de Cramer.`,
      T(x, y),
      [T(y, x), T(-x, -y), T(x, -y), T(this.frac(Dx, -D), this.frac(Dy, -D))],
      `Le déterminant du système vaut $${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)}$ : s'il est non nul, le système est de Cramer.`,
      '$x = \\frac{\\det(A_x)}{\\det(A)}$ où $A_x$ s\'obtient en remplaçant la première colonne par le second membre ; de même pour $y$ avec la deuxième colonne.',
      `$\\det(A) = ${D} \\neq 0$, $\\det(A_x) = \\begin{vmatrix} ${e} & ${b} \\\\ ${f} & ${d} \\end{vmatrix} = ${Dx}$ et $\\det(A_y) = \\begin{vmatrix} ${a} & ${e} \\\\ ${c} & ${f} \\end{vmatrix} = ${Dy}$. Donc $x = \\frac{\\det(A_x)}{\\det(A)} = ${x}$ et $y = \\frac{\\det(A_y)}{\\det(A)} = ${y}$.`,
      `(${x};${y})`, 'Saisir la solution sous la forme (x;y).'
    );
  },
_L2DET_invcoef() {
    const M = this._L23_mat3(-2, 3, 6);
    const D = this._L2_det3(M);
    const i = this.randInt(1, 3), j = this.randInt(1, 3);
    const minor = (r, s) => { const R = M.filter((_, k) => k !== r - 1).map((row) => row.filter((_, k) => k !== s - 1)); return R[0][0] * R[1][1] - R[0][1] * R[1][0]; };
    const cof = (r, s) => ((r + s) % 2 ? -1 : 1) * minor(r, s);
    const C = cof(j, i);
    const lab = `(A^{-1})_{${i}${j}}`;
    return this.makeMcq('L2-DET', 2, "Coefficient de l'inverse par la comatrice",
      'Calculer un coefficient de $A^{-1} = \\frac{1}{\\det A} {}^{t}\\mathrm{com}(A)$',
      `Soit $A = ${this._L2_pm(M)}$, de déterminant $${D}$. Calculer le coefficient $${lab}$ (ligne $${i}$, colonne $${j}$) de $A^{-1}$.`,
      `$${lab} = ${this.frac(C, D)}$`,
      [this.frac(cof(i, j), D), this.frac(-C, D), this.frac(minor(j, i) * ((i + j) % 2 ? 1 : -1), D), String(C), this.frac(D, C || 1)].map((x) => `$${lab} = ${x}$`),
      '$A^{-1} = \\frac{1}{\\det(A)} {}^{t}\\mathrm{com}(A)$ : attention à la transposition.',
      `Le coefficient $(${i}, ${j})$ de $A^{-1}$ est le cofacteur $C_{${j}${i}}$ divisé par $\\det(A)$ ; on supprime la ligne $${j}$ et la colonne $${i}$ de $A$.`,
      `Le mineur $\\Delta_{${j}${i}}$ (ligne $${j}$ et colonne $${i}$ supprimées) vaut $${minor(j, i)}$, d'où $C_{${j}${i}} = (-1)^{${i + j}} \\times ${this.paren(minor(j, i))} = ${C}$ et $${lab} = \\frac{C_{${j}${i}}}{\\det(A)} = ${this.frac(C, D)}$.`
    );
  },
_L2DET_ops() {
    const d = this.randNonZero(-5, 5);
    const pi = this.shuffleArray([1, 2, 3]);
    const al = this.randChoice([-3, -2, 2, 3, 4]), be = this.randChoice([-2, -1, 2, 3]), k = this.randNonZero(-3, 3);
    const inv = (p) => { let s = 1; for (let x = 0; x < 3; x++) for (let y = x + 1; y < 3; y++) if (p[x] > p[y]) s = -s; return s; };
    const ans = al * be * inv(pi) * d;
    const R1 = this.poly([[al, `L_${pi[0]}`]]);
    const R2 = this.poly([[1, `L_${pi[1]}`], [k, `L_${pi[0]}`]]);
    const R3 = this.poly([[be, `L_${pi[2]}`]]);
    return this.makeMcq('L2-DET', 3, 'Opérations élémentaires sur les lignes',
      'Utiliser la multilinéarité et le caractère alterné du déterminant',
      `Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ de lignes $L_1, L_2, L_3$, avec $\\det(A) = ${d}$. On note $B$ la matrice de lignes $R_1 = ${R1}$, $R_2 = ${R2}$, $R_3 = ${R3}$. Calculer $\\det(B)$.`,
      `$\\det(B) = ${ans}$`,
      [-ans, al * be * d * (inv(pi) === 1 ? 1 : 1) === ans ? -ans * 2 : al * be * d, (al + k) * be * inv(pi) * d, al * be * k * inv(pi) * d, ans + d].map((x) => `$\\det(B) = ${x}$`),
      'Le déterminant est linéaire par rapport à chaque ligne et change de signe quand on échange deux lignes.',
      `Ajouter à une ligne un multiple d'une autre ligne ne change pas le déterminant : élimine d'abord $${this.coefStr(k, `L_${pi[0]}`)}$ dans $R_2$.`,
      `Le terme $${this.coefStr(k, `L_${pi[0]}`)}$ de $R_2$ est colinéaire à $R_1$ : l'opération $R_2 \\leftarrow ${this.poly([[1, 'R_2'], [this.frac(-k, al), 'R_1']])}$ ne change pas le déterminant, donc $\\det(B) = \\det(${R1}, L_${pi[1]}, ${R3})$. Par linéarité par rapport à la première et à la troisième ligne, on sort $${al}$ et $${be}$ : $\\det(B) = ${this.paren(al)} \\times ${this.paren(be)} \\times \\det(L_${pi[0]}, L_${pi[1]}, L_${pi[2]})$. La permutation $(${pi.join(', ')})$ a pour signature $${inv(pi)}$, donc $\\det(B) = ${al * be} \\times ${this.paren(inv(pi))} \\times ${this.paren(d)} = ${ans}$.`
    );
  },
_L2DET_struct() {
    const n = this.randInt(3, 5);
    let a, b;
    do { a = this.randInt(-3, 5); b = this.randNonZero(-3, 3); } while (a === b || a + (n - 1) * b === 0);
    const M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? a : b)));
    const det = (a - b) ** (n - 1) * (a + (n - 1) * b);
    return this.makeMcq('L2-DET', 3, "Déterminant d'ordre n à structure",
      'Calculer un déterminant $n \\times n$ par opérations élémentaires',
      `Calculer le déterminant de la matrice de taille $${n}$ : $A = ${this._L2_pm(M)}$.`,
      `$\\det(A) = ${det}$`,
      [(a - b) ** n, (a - b) ** (n - 1) * (a + n * b), a ** n - b ** n, (a - b) * (a + (n - 1) * b) ** (n - 1), -det].map((x) => `$\\det(A) = ${x}$`),
      'Ajoute toutes les colonnes à la première : elle devient constante, et l\'on peut factoriser.',
      `Après factorisation par la somme d'une ligne, soustrais la première ligne aux autres : la matrice devient triangulaire.`,
      `La somme de chaque ligne vaut $${a} ${this.formatSign((n - 1) * b)} = ${a + (n - 1) * b}$. En remplaçant $C_1$ par $C_1 + \\dots + C_${n}$ puis en factorisant, et en retranchant la première ligne aux autres, on obtient une matrice triangulaire de diagonale $(1, ${Array(n - 1).fill(a - b).join(', ')})$. Donc $\\det(A) = ${this.paren(a + (n - 1) * b)} \\times ${this.paren(a - b)}^{${n - 1}} = ${det}$.`
    );
  },
_L2DET_param3() {
    let s, b;
    do { s = this.randInt(-3, 3); b = this.randNonZero(-3, 3); } while (s + b === s - 2 * b);
    const r1 = s + b, r2 = s - 2 * b;
    const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
    const dg = this.poly([[1, 'm'], [-s, '']]);
    const M = [[dg, b, b], [b, dg, b], [b, b, dg]];
    const T = (u, v) => `$(m_1 ; m_2) = ${this._L23_tup([u, v])}$`;
    const cand = [[s - b, s + 2 * b], [-hi, -lo], [s, s + b], [s - 2 * b, s + 2 * b], [lo, hi + 1]]
      .filter(([u, v]) => u < v && !(u === lo && v === hi));
    return this._L23_mcq('L2-DET', 4, "Valeurs d'un paramètre annulant un déterminant",
      'Factoriser un déterminant dépendant d\'un paramètre',
      `Soit $M(m) = ${this._L2_pm(M)}$. Déterminer les deux valeurs $m_1 < m_2$ du réel $m$ pour lesquelles $M(m)$ n'est pas inversible.`,
      T(lo, hi), cand.map(([u, v]) => T(u, v)),
      'Additionne les trois colonnes dans la première : on peut alors factoriser par la somme d\'une ligne.',
      `Après factorisation, soustrais la première ligne aux deux autres : il apparaît des facteurs $(${dg} ${this.formatSign(-b)})$.`,
      `La somme de chaque ligne vaut $${this.poly([[1, 'm'], [-s + 2 * b, '']])}$, et l'on obtient $\\det M(m) = (${this.poly([[1, 'm'], [-s + 2 * b, '']])})(${this.poly([[1, 'm'], [-s - b, '']])})^2$. Il s'annule pour $m = ${r2}$ et $m = ${r1}$ (racine double), donc $(m_1 ; m_2) = ${this._L23_tup([lo, hi])}$.`,
      `(${lo};${hi})`, 'Saisir les deux valeurs dans l\'ordre croissant : (m1;m2).'
    );
  },
_L2DET_cramer3() {
    const M = this._L23_mat3(-2, 3, 5);
    let X;
    do { X = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (new Set(X).size < 2);
    const B = M.map((r) => r[0] * X[0] + r[1] * X[1] + r[2] * X[2]);
    const D = this._L2_det3(M);
    const T = (v) => `$(x ; y ; z) = ${this._L23_tup(v)}$`;
    const sys = M.map((r, i) => `${this._L23_lin(r)} = ${B[i]}`).join(' \\\\ ');
    return this._L23_mcq('L2-DET', 4, 'Système de Cramer 3x3',
      'Résoudre un système de Cramer d\'ordre 3',
      `Résoudre le système $\\begin{cases} ${sys} \\end{cases}$ (de déterminant $${D}$).`,
      T(X),
      [T([X[1], X[0], X[2]]), T(X.map((x) => -x)), T([X[0], X[1], -X[2]]), T([X[2], X[1], X[0]]), T([X[0] + 1, X[1], X[2] - 1])],
      'Le déterminant du système est non nul : il y a une unique solution (système de Cramer).',
      '$x = \\frac{\\det(A_1)}{\\det(A)}$, où $A_1$ s\'obtient en remplaçant la première colonne par le second membre (de même pour $y$ et $z$) ; le pivot de Gauss est aussi possible.',
      `$\\det(A) = ${D}$. Les formules de Cramer donnent $x = ${X[0]}$, $y = ${X[1]}$, $z = ${X[2]}$ ; on vérifie en substituant ces valeurs dans les trois équations.`,
      `(${X.join(';')})`, 'Saisir la solution sous la forme (x;y;z).'
    );
  },
_L2DUA_fams(tier) {
    return {
      1: [this._L2DUA_dimOrth, this._L2DUA_kerParam],
      2: [this._L2DUA_prescribed, this._L2DUA_transp],
      3: [this._L2DUA_orthLine, this._L2DUA_planEq],
      4: [this._L2DUA_antedual, this._L2DUA_dimEq]
    }[tier];
  },
_L2DUA_transp() {
    const R = () => this.randInt(-3, 3);
    let M;
    do { M = [[R(), R()], [R(), R()]]; } while (M.some((r) => r[0] === 0 && r[1] === 0) || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
    const al = this.randNonZero(-3, 3), be = this.randNonZero(-3, 3);
    const a = al * M[0][0] + be * M[1][0], b = al * M[0][1] + be * M[1][1];
    const r0 = this.poly([[M[0][0], 'x'], [M[0][1], 'y']]), r1 = this.poly([[M[1][0], 'x'], [M[1][1], 'y']]);
    const cA = al === 1 ? '' : al === -1 ? '-' : String(al);
    const cB = `${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be)}`;
    return this.makeExact('L2-DUA', 2, 'Transposée : composée d\'une forme linéaire', 'Calculer une transposée',
      `Soit $u$ l'endomorphisme de $\\mathbb{R}^2$ défini par $u(x, y) = (${r0}, \\ ${r1})$ et $\\varphi$ la forme linéaire $\\varphi(x, y) = ${this.poly([[al, 'x'], [be, 'y']])}$. On écrit ${'$'}{}^{t}u(\\varphi)(x, y) = ax + by$.\n**Déterminer $(a ; b)$.**`,
      `(${a};${b})`,
      'Par définition de la transposée, ${}^{t}u(\\varphi) = \\varphi \\circ u$ : remplace $(x, y)$ par $u(x, y)$ dans l\'expression de $\\varphi$.',
      `${'$'}{}^{t}u(\\varphi)(x, y) = \\varphi(u(x, y)) = ${cA}(${r0}) ${cB}(${r1})$ ; il reste à développer.`,
      `${'$'}{}^{t}u(\\varphi)(x, y) = ${cA}(${r0}) ${cB}(${r1}) = ${this.poly([[a, 'x'], [b, 'y']])}$, donc $(a ; b) = (${a} ; ${b})$. Matriciellement, le vecteur des coefficients est ${'$'}{}^{t}\\!M$ appliquée à $(${al} ; ${be})$.`,
      { instruction: 'Saisir le couple (a;b), par exemple (2;-3).' });
  },
_L2DUA_planEq() {
    let a, b;
    do { a = this.randInt(-3, 3); b = this.randInt(-3, 3); } while (a === 0 && b === 0);
    let p1, q1, p2, q2;
    do { p1 = this.randInt(-2, 2); q1 = this.randInt(-2, 2); p2 = this.randInt(-2, 2); q2 = this.randInt(-2, 2); } while (p1 * q2 - p2 * q1 === 0);
    const u = [p1, q1, -a * p1 - b * q1], v = [p2, q2, -a * p2 - b * q2];
    const P = this.poly.bind(this);
    return this.makeExact('L2-DUA', 3, 'Équation cartésienne d\'un plan vectoriel', 'Décrire un hyperplan comme noyau d\'une forme linéaire',
      `Dans $\\mathbb{R}^3$, soit $\\Pi = \\operatorname{Vect}(u, v)$ avec $u = ${this._L23_tup(u)}$ et $v = ${this._L23_tup(v)}$. Il existe un unique couple $(a ; b)$ tel que $\\Pi = \\ker \\varphi$, où $\\varphi(x, y, z) = ax + by + z$.\n**Déterminer $(a ; b)$.**`,
      `(${a};${b})`,
      'La forme linéaire $\\varphi$ doit s\'annuler sur les deux vecteurs générateurs $u$ et $v$ du plan.',
      `$\\varphi(u) = 0$ et $\\varphi(v) = 0$ donnent le système $\\begin{cases} ${P([[u[0], 'a'], [u[1], 'b']])} = ${-u[2]} \\\\ ${P([[v[0], 'a'], [v[1], 'b']])} = ${-v[2]} \\end{cases}$.`,
      `Le système (de déterminant $${p1 * q2 - p2 * q1} \\neq 0$) donne $a = ${a}$ et $b = ${b}$. Alors $\\ker \\varphi$ est un plan contenant $u$ et $v$, non colinéaires : c'est $\\Pi$.`,
      { instruction: 'Saisir le couple (a;b), par exemple (2;-1).' });
  },
_L2DUA_dimEq() {
    const rank = (rows) => {
      const M = rows.map((r) => r.slice());
      let rk = 0;
      for (let c = 0; c < 4 && rk < M.length; c++) {
        const p = M.findIndex((r, i) => i >= rk && Math.abs(r[c]) > 1e-9);
        if (p < 0) continue;
        [M[rk], M[p]] = [M[p], M[rk]];
        for (let i = 0; i < M.length; i++) if (i !== rk) { const f = M[i][c] / M[rk][c]; for (let j = 0; j < 4; j++) M[i][j] -= f * M[rk][j]; }
        rk++;
      }
      return rk;
    };
    const r = this.randChoice([1, 2, 2, 3, 3]);
    let rows;
    for (;;) {
      const base = [];
      while (base.length < r) {
        const row = [0, 0, 0, 0].map(() => this.randInt(-2, 2));
        if (row.filter((x) => x !== 0).length >= 2 && rank([...base, row]) === base.length + 1) base.push(row);
      }
      rows = base.slice();
      while (rows.length < 3) {
        const lam = base.map(() => this.randChoice([-2, -1, 0, 1, 1, 2]));
        const row = [0, 1, 2, 3].map((j) => base.reduce((s, b, i) => s + lam[i] * b[j], 0));
        if (row.some((x) => x !== 0) && row.every((x) => Math.abs(x) <= 6)) rows.push(row);
      }
      if (rank(rows) === r) break;
    }
    for (let i = rows.length - 1; i > 0; i--) { const j = this.randInt(0, i); [rows[i], rows[j]] = [rows[j], rows[i]]; }
    const V = ['x', 'y', 'z', 't'];
    const eq = (row) => `${this.poly(row.map((c, j) => [c, V[j]]))} = 0`;
    return this.makeExact('L2-DUA', 4, 'Dimension d\'un sous-espace défini par des équations', 'Relier dimension et rang d\'une famille de formes linéaires',
      `Dans $\\mathbb{R}^4$, on considère le sous-espace $F$ défini par le système $\\begin{cases} ${rows.map(eq).join(' \\\\ ')} \\end{cases}$\n**Quelle est la dimension de $F$ ?**`,
      String(4 - r),
      '$F$ est l\'intersection des noyaux de trois formes linéaires sur $\\mathbb{R}^4$ : sa dimension vaut $4 - r$, où $r$ est le rang de ces formes.',
      `La matrice des coefficients est $${this._L2_pm(rows)}$ : détermine son rang par la méthode du pivot.`,
      `La matrice des coefficients est de rang $${r}$${r < 3 ? ` (${r === 1 ? 'les trois lignes sont proportionnelles' : 'une ligne est combinaison linéaire des deux autres'})` : ''}. Donc $\\dim F = 4 - ${r} = ${4 - r}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_L2DUA_dimOrth() {
    const u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    if (u.every((x) => x === 0)) u[0] = 1;
    const prop = Math.random() < 0.35;
    let v;
    if (prop) { const k = this.randChoice([-2, -1, 2, 3]); v = u.map((x) => k * x); } else {
      do { v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (v.every((x, i) => x * u.find((y) => y !== 0) === u[i] * v[u.findIndex((y) => y !== 0)]));
    }
    const r = prop ? 1 : 2;
    const ans = 4 - r;
    return this.makeMcq('L2-DUA', 1, "Dimension de l'orthogonal d'un sous-espace",
      'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$',
      `Dans $E = \\mathbb{R}^4$, soit $F = \\mathrm{Vect}(u, v)$ avec $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Quelle est la dimension de l'orthogonal $F^{\\circ} = \\{\\varphi \\in E^* : \\varphi_{|F} = 0\\}$ ?`,
      `$\\dim F^{\\circ} = ${ans}$`,
      [1, 2, 3, 4].filter((x) => x !== ans).map((x) => `$\\dim F^{\\circ} = ${x}$`),
      '$\\dim F^{\\circ} = \\dim E - \\dim F$.',
      'Commence par déterminer $\\dim F$ : les vecteurs $u$ et $v$ sont-ils colinéaires ?',
      `${prop ? '$v$ est colinéaire à $u$' : '$u$ et $v$ ne sont pas colinéaires'}, donc $\\dim F = ${r}$ et $\\dim F^{\\circ} = 4 - ${r} = ${ans}$.`
    );
  },
_L2DUA_kerParam() {
    let c, p, r, m;
    do {
      c = [this.randInt(-4, 4), this.randNonZero(-3, 3), this.randInt(-4, 4)];
      p = this.randInt(-3, 3); r = this.randInt(-3, 3);
      m = -(c[0] * p + c[2] * r) / c[1];
    } while (!Number.isInteger(m) || (c[0] === 0 && c[2] === 0) || (p === 0 && r === 0));
    const phi = this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]);
    return this.makeMcq('L2-DUA', 1, "Vecteur du noyau d'une forme linéaire",
      'Écrire $\\ker \\varphi$ comme un hyperplan d\'équation $\\varphi = 0$',
      `Soit $\\varphi \\in (\\mathbb{R}^3)^*$ définie par $\\varphi(x, y, z) = ${phi}$. Pour quelle valeur de $m$ le vecteur $u = (${p}, m, ${r})$ appartient-il à $\\ker \\varphi$ ?`,
      `$m = ${m}$`,
      [-m, m + 1, this.frac(c[0] * p + c[2] * r, 1), c[1]].map((x) => `$m = ${x}$`),
      '$u \\in \\ker \\varphi \\iff \\varphi(u) = 0$.',
      `Remplace $x = ${p}$ et $z = ${r}$ dans $\\varphi(x, y, z) = 0$, puis isole $y = m$.`,
      `$\\varphi(u) = ${c[0] * p + c[2] * r} ${c[1] > 0 ? '+' : '-'} ${Math.abs(c[1]) === 1 ? '' : Math.abs(c[1])}m = 0$, donc $m = ${m}$.`
    );
  },
_L2DUA_prescribed() {
    const P = this._L2_unimod(3);
    const e1 = [P[0][0], P[1][0]], e2 = [P[0][1], P[1][1]];
    let al, be;
    do { al = this.randInt(-5, 5); be = this.randInt(-5, 5); } while (al === 0 && be === 0);
    const d = this._L2_det2(P);
    const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
    const p = al * Pi[0][0] + be * Pi[1][0], q = al * Pi[0][1] + be * Pi[1][1];
    const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-DUA', 2, 'Forme linéaire prescrite sur une base',
      'Déterminer une forme linéaire par ses valeurs sur une base',
      `Dans $\\mathbb{R}^2$, soit la base $(e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. On cherche la forme linéaire $\\varphi(x, y) = px + qy$ telle que $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$. Donner $(p ; q)$.`,
      T(p, q), [T(q, p), T(al, be), T(-p, -q), T(p, -q)].filter((x) => x !== T(p, q)),
      'Écris les deux conditions $\\varphi(e_1)$ et $\\varphi(e_2)$ : c\'est un système linéaire d\'inconnues $p$ et $q$.',
      `Le système est $${this._L23_lin([e1[0], e1[1]], ['p', 'q'])} = ${al}$, $${this._L23_lin([e2[0], e2[1]], ['p', 'q'])} = ${be}$.`,
      `On résout : $p = ${p}$, $q = ${q}$, donc $\\varphi = ${this.poly([[p, '\\varepsilon_1^*'], [q, '\\varepsilon_2^*']])}$, où $(\\varepsilon_1^*, \\varepsilon_2^*)$ est la base duale de la base canonique $(\\varepsilon_1, \\varepsilon_2)$ de $\\mathbb{R}^2$, soit $\\varphi(x, y) = ${this.poly([[p, 'x'], [q, 'y']])}$. Vérification : $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$.`,
      `(${p};${q})`, 'Saisir (p;q).'
    );
  },
_L2DUA_orthLine() {
    let u, a, b, c;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randChoice([-1, 1])];
      a = this.randInt(-4, 4); b = this.randInt(-4, 4);
      c = -(a * u[0] + b * u[1]) / u[2];
    } while ((a === 0 && b === 0) || (u[0] === 0 && u[1] === 0) || c === 0);
    const phi = this.poly([[a, 'e_1^*'], [b, 'e_2^*'], [1, 'c \\, e_3^*']]);
    return this.makeMcq('L2-DUA', 3, "Forme linéaire de l'orthogonal d'une droite",
      'Représenter un sous-espace par des équations duales',
      `Dans $\\mathbb{R}^3$, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Pour quelle valeur de $c$ la forme $\\varphi = ${phi}$ appartient-elle à l'orthogonal $D^{\\circ}$ ?`,
      `$c = ${c}$`,
      [-c, a * u[0] + b * u[1], c + 1, a + b].map((x) => `$c = ${x}$`),
      '$\\varphi \\in D^{\\circ} \\iff \\varphi(u) = 0$.',
      '$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
      `$\\varphi(u) = ${[[a, u[0]], [b, u[1]]].filter(([x, y]) => x !== 0 && y !== 0).map(([x, y]) => `${this.paren(x)} \\times ${this.paren(y)} + `).join('')}c \\times ${this.paren(u[2])} = ${this.poly([[a * u[0] + b * u[1], ''], [u[2], 'c']])}$, nul pour $c = ${c}$. ($D^{\\circ}$ est un plan de $(\\mathbb{R}^3)^*$ : $\\dim D^{\\circ} = 3 - 1 = 2$.)`
    );
  },
_L2DUA_antedual() {
    let M, d;
    do { M = [[this.randInt(-3, 3), this.randInt(-3, 3)], [this.randInt(-3, 3), this.randInt(-3, 3)]]; d = this._L2_det2(M); } while (Math.abs(d) !== 1 || M.flat().filter((x) => x === 0).length > 1);
    const which = this.randChoice([1, 2]);
    const Mi = [[M[1][1] * d, -M[0][1] * d], [-M[1][0] * d, M[0][0] * d]];
    const e = [Mi[0][which - 1], Mi[1][which - 1]];
    const other = [Mi[0][2 - which], Mi[1][2 - which]];
    const T = (v) => `$e_${which} = ${this._L23_tup(v)}$`;
    const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
    return this._L23_mcq('L2-DUA', 4, 'Base antéduale',
      'Déterminer la base dont une base de formes donnée est la duale',
      `Dans $\\mathbb{R}^2$, on considère les formes $\\varphi_1(x, y) = ${f(M[0])}$ et $\\varphi_2(x, y) = ${f(M[1])}$, qui forment une base de $(\\mathbb{R}^2)^*$. Déterminer le vecteur $e_${which}$ de la base antéduale $(e_1, e_2)$, c'est-à-dire tel que $\\varphi_i(e_j) = \\delta_{ij}$.`,
      T(e), [T(other), T([M[which - 1][0], M[which - 1][1]]), T(e.map((x) => -x)), T([e[1], e[0]])].filter((x) => x !== T(e)),
      `$e_${which}$ vérifie $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
      'Les vecteurs de la base antéduale sont les colonnes de l\'inverse de la matrice dont les lignes sont les coefficients des formes.',
      `$M = ${this._L2_pm(M)}$, $\\det(M) = ${d}$, $M^{-1} = ${this._L2_pm(Mi)}$. La colonne ${which} donne $e_${which} = ${this._L2_tuple(e)}$ ; vérification : $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
      `(${e.join(';')})`, `Saisir les coordonnées de e${which} : (x;y).`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-01': ['L2-DET', 'L2-DUA']
};
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-01"] = "f181bc";
