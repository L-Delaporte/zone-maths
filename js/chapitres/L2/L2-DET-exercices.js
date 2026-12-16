// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
_L23_mat3(lo = -2, hi = 3, dmax = 6) {
    let M, d;
    do {
      M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(lo, hi)));
      d = this._L2_det3(M);
    } while (d === 0 || Math.abs(d) > dmax || M.flat().filter((x) => x === 0).length > 3);
    return M;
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
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-DET"] = "a38f78";
