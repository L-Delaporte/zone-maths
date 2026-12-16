// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L1in(x) {
    if (!Array.isArray(x)) return String(x);
    let [n, d] = x;
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_PRF_in(n, d = 1) {
    return this._L1in([n, d]);
  },
_PRF_sym2() {
    for (;;) {
      const a = this.randInt(-5, 5), d = this.randInt(-5, 5), b = this.randNonZero(-4, 4);
      const disc = (a - d) ** 2 + 4 * b * b;
      const s = Math.round(Math.sqrt(disc));
      if (s * s !== disc || (a + d + s) % 2 !== 0) continue;
      return { a, b, d, l1: (a + d - s) / 2, l2: (a + d + s) / 2 };
    }
  },
_PRF_qf(a, b, d, c) {
    const t = [[a, 'x^2'], [2 * b, 'xy'], [d, 'y^2']];
    if (c !== undefined) t.push([c, 'z^2']);
    return this.poly(t);
  },
_PRF_chi3(M) {
    const t = M[0][0] + M[1][1] + M[2][2];
    const m2 = (i, j) => M[i][i] * M[j][j] - M[i][j] * M[j][i];
    return [t, m2(0, 1) + m2(0, 2) + m2(1, 2), this._L2_det3(M)];
  },
generateL2_PRF(tier) {
    const fams = {
      1: [this._L2PRF_csMax, this._L2PRF_eig2, this._L2PRF_ch2],
      2: [this._L2PRF_csMin, this._L2PRF_rayleigh, this._L2PRF_cube, this._L2PRF_dsi0],
      3: [this._L2PRF_ch3, this._L2PRF_sig3, this._L2PRF_abel, this._L2PRF_dsiN],
      4: [this._L2PRF_pow, this._L2PRF_dsiLap, this._L2PRF_minmax3]
    }[tier] || [this._L2PRF_csMax];
    return this.randChoice(fams).call(this);
  },
_L2PRF_csMax() {
    const V2 = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25]];
    const V3 = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9]];
    const three = Math.random() < 0.5;
    const base = this.randChoice(three ? V3 : V2);
    const N = base[base.length - 1];
    const u = this.shuffleArray(base.slice(0, -1)).map((x) => (Math.random() < 0.5 ? -x : x));
    const vars = three ? ['x', 'y', 'z'] : ['x', 'y'];
    const r = this.randInt(1, 4);
    const sph = this.poly(vars.map((v) => [1, `${v}^2`]));
    const sumAbs = u.reduce((s, x) => s + Math.abs(x), 0);
    const args = vars.join(', ');
    return this._L23_mcq('L2-PRF', 1, 'Cauchy-Schwarz : maximum d\'une forme linéaire sur une sphère euclidienne',
      'Appliquer l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
      `On munit $\\mathbb{R}^{${vars.length}}$ du produit scalaire canonique. Déterminer le maximum de $f(${args}) = ${this._L23_lin(u, vars)}$ sur ${three ? 'la sphère' : 'le cercle'} d'équation $${sph} = ${r * r}$.`,
      `$\\max f = ${N * r}$`,
      [N, r * sumAbs, N * N * r, N * r * r, sumAbs].map((x) => `$\\max f = ${x}$`),
      'Écris $f(X) = \\langle u, X \\rangle$ et utilise $|\\langle u, X \\rangle| \\leq \\|u\\| \\, \\|X\\|$.',
      'Le cas d\'égalité de Cauchy-Schwarz est atteint pour $X$ colinéaire à $u$ et de même sens.',
      `Avec $u = ${this._L23_tup(u)}$, $\\|u\\| = \\sqrt{${u.map((x) => x * x).join(' + ')}} = ${N}$ et $\\|X\\| = ${r}$. Cauchy-Schwarz donne $f(X) \\leq ${N} \\times ${r} = ${N * r}$, avec égalité pour $X = ${this.frac(r, N)} \\, u$, point de la sphère. Donc $\\max f = ${N * r}$.`,
      String(N * r), 'Saisir un nombre entier.');
  },
_L2PRF_csMin() {
    let u;
    do { u = [this.randNonZero(-3, 3), this.randNonZero(-3, 3), this.randInt(-3, 3)]; } while (u[2] === 0 && Math.random() < 0.7);
    const d = this.randInt(1, 9);
    const S = u.reduce((s, x) => s + x * x, 0);
    const ans = this.frac(d * d, S);
    return this._L23_mcq('L2-PRF', 2, 'Cauchy-Schwarz : distance minimale sous une contrainte linéaire',
      'Minimiser une norme sous contrainte par Cauchy-Schwarz',
      `Déterminer le minimum de $x^2 + y^2 + z^2$ lorsque $(x, y, z)$ décrit le plan d'équation $${this._L23_lin(u)} = ${d}$.`,
      `$\\min = ${ans}$`,
      [this.frac(d, S), this.frac(d * d, S * S), this.frac(d, Math.round(Math.sqrt(S)) || 1), this.frac(d * d, u.reduce((s, x) => s + Math.abs(x), 0)), this.frac(S, d * d)].map((x) => `$\\min = ${x}$`),
      'Avec $u$ le vecteur des coefficients, la contrainte s\'écrit $\\langle u, X \\rangle = d$ : applique Cauchy-Schwarz.',
      'On obtient $d^2 \\leq \\|u\\|^2 \\|X\\|^2$ ; l\'égalité a lieu pour $X$ colinéaire à $u$.',
      `Soit $u = ${this._L23_tup(u)}$, $\\|u\\|^2 = ${S}$. Pour $X$ dans le plan, $${d * d} = \\langle u, X \\rangle^2 \\leq ${S} \\, \\|X\\|^2$, donc $\\|X\\|^2 \\geq ${ans}$. Le point $X = ${this.frac(d, S)} \\, u$ est dans le plan et réalise l'égalité : le minimum vaut $${ans}$ (carré de la distance de l'origine au plan).`,
      this._PRF_in(d * d, S));
  },
_L2PRF_eig2() {
    const { a, b, d, l1, l2 } = this._PRF_sym2();
    const T = (x, y) => `$(\\lambda_1 ; \\lambda_2) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L2-PRF', 1, 'Théorème spectral : valeurs propres d\'une matrice symétrique 2x2',
      'Calculer le spectre réel d\'une matrice symétrique',
      `Soit $A = ${this._L2_pm([[a, b], [b, d]])} \\in \\mathcal{S}_2(\\mathbb{R})$. D'après le théorème spectral, $A$ est diagonalisable dans une base orthonormée. Donner ses valeurs propres $\\lambda_1 < \\lambda_2$.`,
      T(l1, l2),
      [T(Math.min(a, d), Math.max(a, d) + (a === d ? 1 : 0)), T(-l2, -l1), T(l1 - 1, l2 + 1), T(l1 + b, l2 - b), T(a + d, a * d - b * b)],
      'Les valeurs propres sont les racines de $\\chi_A(\\lambda) = \\lambda^2 - \\mathrm{Tr}(A)\\lambda + \\det(A)$.',
      'Calcule $\\mathrm{Tr}(A)$ et $\\det(A)$, puis résous l\'équation du second degré (son discriminant est positif car $A$ est symétrique réelle).',
      `$\\mathrm{Tr}(A) = ${a + d}$ et $\\det(A) = ${a * d - b * b}$, donc $\\chi_A(\\lambda) = ${this.polyX([1, -(a + d), a * d - b * b], '\\lambda')}$, de racines $${l1}$ et $${l2}$. Les sous-espaces propres associés sont deux droites orthogonales.`,
      `(${l1};${l2})`, 'Saisir (λ1;λ2) avec λ1 < λ2, par exemple (-1;4).');
  },
_L2PRF_rayleigh() {
    const { a, b, d, l1, l2 } = this._PRF_sym2();
    const isMax = Math.random() < 0.5;
    const ans = isMax ? l2 : l1;
    const w = isMax ? 'maximum' : 'minimum';
    return this._L23_mcq('L2-PRF', 2, 'Théorème spectral : extremum d\'une forme quadratique sur le cercle unité',
      'Relier les extremums d\'une forme quadratique sur la sphère aux valeurs propres',
      `Déterminer le ${w} de $q(x, y) = ${this._PRF_qf(a, b, d)}$ sur le cercle unité $x^2 + y^2 = 1$.`,
      `$\\${isMax ? 'max' : 'min'} q = ${ans}$`,
      [isMax ? l1 : l2, isMax ? Math.max(a, d) : Math.min(a, d), a + d, isMax ? l2 + Math.abs(b) : l1 - Math.abs(b), -ans].map((x) => `$\\${isMax ? 'max' : 'min'} q = ${x}$`),
      'Écris $q(X) = {}^{t}X A X$ avec $A$ symétrique, puis diagonalise $A$ en base orthonormée.',
      'Dans une base orthonormée de vecteurs propres, $q = \\lambda_1 X_1^2 + \\lambda_2 X_2^2$ avec $X_1^2 + X_2^2 = 1$.',
      `La matrice de $q$ est $A = ${this._L2_pm([[a, b], [b, d]])}$, de valeurs propres $${l1}$ et $${l2}$ ($\\mathrm{Tr} = ${a + d}$, $\\det = ${a * d - b * b}$). En base orthonormée propre, $q = ${this.poly([[l1, 'X_1^2'], [l2, 'X_2^2']])}$ avec $X_1^2 + X_2^2 = 1$ : $q$ varie entre $${l1}$ et $${l2}$, valeurs atteintes en des vecteurs propres unitaires. Le ${w} vaut $${ans}$.`,
      String(ans), 'Saisir un nombre entier.');
  },
_L2PRF_ch2() {
    let M;
    do { M = [[this.randInt(-5, 5), this.randNonZero(-5, 5)], [this.randNonZero(-5, 5), this.randInt(-5, 5)]]; } while (M[0][0] + M[1][1] === 0 || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
    const t = M[0][0] + M[1][1], d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    const T = (x, y) => `$(\\alpha ; \\beta) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L2-PRF', 1, 'Cayley-Hamilton : relation $A^2 = \\alpha A + \\beta I_2$',
      'Appliquer le théorème de Cayley-Hamilton en dimension 2',
      `Soit $A = ${this._L2_pm(M)}$. D'après le théorème de Cayley-Hamilton, il existe des réels $\\alpha, \\beta$ tels que $A^2 = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
      T(t, -d), [T(t, d), T(-t, d), T(-t, -d), T(d, -t)],
      'Le polynôme caractéristique annule la matrice : $\\chi_A(A) = 0$.',
      'En dimension 2, $\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$.',
      `$\\mathrm{Tr}(A) = ${t}$, $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ et $\\chi_A(A) = 0$ donne $A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$ : $(\\alpha ; \\beta) = ${this._L23_tup([t, -d])}$.`,
      `(${t};${-d})`, 'Saisir (α;β), par exemple (3;-2).');
  },
_L2PRF_cube() {
    let M;
    do { M = [[this.randInt(-3, 3), this.randNonZero(-3, 3)], [this.randNonZero(-3, 3), this.randInt(-3, 3)]]; } while (M[0][0] + M[1][1] === 0 || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
    const t = M[0][0] + M[1][1], d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    const p = t * t - d, q = -t * d;
    const T = (x, y) => `$(p ; q) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L2-PRF', 2, 'Cayley-Hamilton : réduction de $A^3$',
      'Exprimer une puissance de $A$ à l\'aide de Cayley-Hamilton',
      `Soit $A = ${this._L2_pm(M)}$. Déterminer les réels $p, q$ tels que $A^3 = pA + qI_2$.`,
      T(p, q), [T(t * t, q), T(t * t + d, -q), T(t, -d), T(p, -q), T(q, p)],
      'Commence par écrire $A^2$ comme combinaison de $A$ et $I_2$ grâce à Cayley-Hamilton.',
      'Multiplie ensuite la relation obtenue par $A$ et remplace à nouveau $A^2$.',
      `$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, donc $A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$. Alors $A^3 = ${this.poly([[t, 'A^2'], [-d, 'A']])} = ${t === 1 ? '' : t === -1 ? '-' : t}(${this.poly([[t, 'A'], [-d, 'I_2']])}) ${d < 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}A = ${this.poly([[p, 'A'], [q, 'I_2']])}$ : $(p ; q) = ${this._L23_tup([p, q])}$.`,
      `(${p};${q})`, 'Saisir (p;q), par exemple (7;-6).');
  },
_L2PRF_dsiF(tier) {
    const k = this.randInt(0, 4);
    const a = this.randNonZero(tier === 2 ? -5 : -3, tier === 2 ? 5 : 3);
    const n = tier === 2 ? 1 : this.randInt(2, 3);
    const tk = this.pow('t', k);
    const F = `\\int_0^1 ${tk === '1' ? '' : tk + ' '}e^{${this.coefStr(a, 'xt')}} \\, dt`;
    const ansN = a ** n, ansD = k + n + 1;
    const der = n === 1 ? "F'(0)" : n === 2 ? "F''(0)" : 'F^{(3)}(0)';
    const fact = n === 3 ? 6 : n;
    const lab = (x) => `$${der} = ${x}$`;
    return this._L23_mcq('L2-PRF', tier, n === 1 ? 'Dérivation sous le signe intégrale' : 'Dérivées successives sous le signe intégrale',
      'Justifier et appliquer la dérivation sous le signe intégrale',
      `On pose, pour $x \\in \\mathbb{R}$, $F(x) = ${F}$. Après avoir justifié que $F$ est de classe $\\mathcal{C}^{${n === 1 ? 1 : '\\infty'}}$, calculer $${der}$.`,
      lab(this.frac(ansN, ansD)),
      [this.frac(ansN, k + n), this.frac(ansN, k + 1), this.frac(1, ansD), this.frac(fact * ansN, ansD), this.frac(a ** (n - 1) || 1, ansD), this.frac(-ansN, ansD)].map(lab),
      'Sur $[-M ; M]$, la dérivée partielle par rapport à $x$ est dominée par une constante (intégrable sur $[0 ; 1]$).',
      `Dérive sous l'intégrale${n === 1 ? '' : ` $${n}$ fois`} : chaque dérivation en $x$ fait apparaître un facteur $${this.coefStr(a, 't')}$.`,
      `Pour $|x| \\leq M$ et $t \\in [0 ; 1]$, $\\left|\\frac{\\partial^{j}}{\\partial x^{j}} \\left(${tk === '1' ? '' : tk}e^{${this.coefStr(a, 'xt')}}\\right)\\right| \\leq ${Math.abs(a) === 1 ? '' : Math.abs(a) + '^j '}e^{${Math.abs(a) === 1 ? '' : Math.abs(a)}M}$ : la domination est uniforme, donc on peut dériver sous l'intégrale. $${der} = \\int_0^1 ${a ** n === 1 ? '' : a ** n === -1 ? '-' : a ** n + ' '}${this.pow('t', k + n)} \\, dt = ${this.frac(ansN, ansD)}$.`,
      this._PRF_in(ansN, ansD));
  },
_L2PRF_dsi0() { return this._L2PRF_dsiF(2); },
_L2PRF_dsiN() { return this._L2PRF_dsiF(3); },
_L2PRF_ch3() {
    let M;
    do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-2, 3))); } while (M.flat().filter((x) => x === 0).length > 4 || this._L2_det3(M) === 0);
    const [t, s, D] = this._PRF_chi3(M);
    const T = (x, y, z) => `$(a ; b ; c) = ${this._L23_tup([x, y, z])}$`;
    return this._L23_mcq('L2-PRF', 3, 'Cayley-Hamilton en dimension 3',
      'Calculer le polynôme caractéristique d\'une matrice 3x3 et l\'utiliser comme annulateur',
      `Soit $A = ${this._L2_pm(M)}$. D'après le théorème de Cayley-Hamilton, $A^3 = aA^2 + bA + cI_3$ pour des réels $a, b, c$. Donner $(a ; b ; c)$.`,
      T(t, -s, D), [T(t, s, D), T(t, -s, -D), T(-t, s, -D), T(t, s, -D), T(D, -s, t)],
      '$\\chi_A(X) = X^3 - \\mathrm{Tr}(A) X^2 + s_2 X - \\det(A)$, où $s_2$ est la somme des trois mineurs principaux d\'ordre 2.',
      'Calcule séparément $\\mathrm{Tr}(A)$, $s_2$ et $\\det(A)$, puis écris $\\chi_A(A) = 0$.',
      `$\\mathrm{Tr}(A) = ${t}$, $s_2 = ${s}$ et $\\det(A) = ${D}$, donc $\\chi_A(X) = ${this.polyX([1, -t, s, -D], 'X')}$. Le théorème de Cayley-Hamilton donne $A^3 = ${this.poly([[t, 'A^2'], [-s, 'A'], [D, 'I_3']])}$ : $(a ; b ; c) = ${this._L23_tup([t, -s, D])}$.`,
      `(${t};${-s};${D})`, 'Saisir (a;b;c), par exemple (2;-1;3).');
  },
_L2PRF_sig3() {
    let a, b, d, c;
    do { a = this.randInt(-4, 4); b = this.randNonZero(-3, 3); d = this.randInt(-4, 4); c = this.randNonZero(-4, 4); } while (a === 0 && d === 0);
    const det = a * d - b * b, tr = a + d;
    let p = 0, n = 0;
    if (det > 0) { if (tr > 0) p += 2; else n += 2; } else if (det < 0) { p++; n++; } else if (tr > 0) p++; else n++;
    if (c > 0) p++; else n++;
    const pairs = [];
    for (let i = 0; i <= 3; i++) for (let j = 0; i + j <= 3; j++) if (i !== p || j !== n) pairs.push([i, j]);
    const T = (x, y) => `$(s ; t) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L2-PRF', 3, 'Théorème spectral : signature d\'une forme quadratique',
      'Lire la signature sur le signe des valeurs propres',
      `Déterminer la signature $(s ; t)$ de la forme quadratique $q(x, y, z) = ${this._PRF_qf(a, b, d, c)}$ sur $\\mathbb{R}^3$ ($s$ : nombre de valeurs propres strictement positives de sa matrice, $t$ : nombre de valeurs propres strictement négatives).`,
      T(p, n), this.shuffleArray(pairs).slice(0, 5).map(([x, y]) => T(x, y)),
      'Dans une base orthonormée de vecteurs propres de la matrice symétrique de $q$, $q = \\lambda_1 X_1^2 + \\lambda_2 X_2^2 + \\lambda_3 X_3^2$.',
      'La matrice est diagonale par blocs : étudie le bloc en $(x, y)$ par le signe de son déterminant et de sa trace.',
      `La matrice de $q$ est $${this._L2_pm([[a, b, 0], [b, d, 0], [0, 0, c]])}$. Le bloc $${this._L2_pm([[a, b], [b, d]])}$ a pour déterminant $${det}$ (produit des deux valeurs propres) et pour trace $${tr}$ (leur somme) ; la troisième valeur propre est $${c}$. D'où $(s ; t) = ${this._L23_tup([p, n])}$.`,
      `(${p};${n})`, 'Saisir (s;t), par exemple (2;1).');
  },
_L2PRF_abel() {
    const k = this.randChoice([2, 3]);
    const m = k === 2 ? this.randInt(2, 6) : this.randInt(2, 4);
    const c = m ** k, j = this.randInt(0, 2);
    const num = j === 0 ? '' : j === 1 ? 'n ' : 'n^2 ';
    return this._L23_mcq('L2-PRF', 3, 'Lemme d\'Abel : rayon d\'une série lacunaire',
      'Déterminer un rayon de convergence par le lemme d\'Abel',
      `Déterminer le rayon de convergence $R$ de la série entière $\\displaystyle\\sum_{n \\geq 1} \\frac{${num}z^{${k}n}}{${c}^n}$.`,
      `$R = ${m}$`,
      [c, this.frac(1, m), this.frac(1, c), k * m, m * m === c ? m + 1 : m * m].map((x) => `$R = ${x}$`),
      'Lemme d\'Abel : si la suite $(a_n r^n)$ est bornée, la série $\\sum a_n z^n$ converge absolument pour $|z| < r$.',
      `Étudie, pour $z$ fixé, la suite $\\left(\\frac{|z|^{${k}}}{${c}}\\right)^n$ : est-elle bornée ?`,
      `Pour $|z|^{${k}} < ${c}$, le terme général vaut $${j ? num : ''}q^n$ avec $q = \\frac{|z|^{${k}}}{${c}} < 1$ : la série converge absolument. Pour $|z|^{${k}} > ${c}$, le terme général ne tend pas vers $0$. Le rayon vérifie donc $R^{${k}} = ${c}$, soit $R = ${m}$.`,
      String(m), 'Saisir un nombre entier.');
  },
_L2PRF_pow() {
    let l, u, P, A;
    do {
      l = this.randInt(-3, 3); u = this.randInt(-3, 3);
      const p = this.randInt(-2, 2), q = this.randInt(-2, 2);
      P = [[1 + p * q, p], [q, 1]];
      const Pi = [[1, -p], [-q, 1 + p * q]];
      const PD = [[P[0][0] * l, P[0][1] * u], [P[1][0] * l, P[1][1] * u]];
      A = [[PD[0][0] * Pi[0][0] + PD[0][1] * Pi[1][0], PD[0][0] * Pi[0][1] + PD[0][1] * Pi[1][1]], [PD[1][0] * Pi[0][0] + PD[1][1] * Pi[1][0], PD[1][0] * Pi[0][1] + PD[1][1] * Pi[1][1]]];
    } while (l >= u || l === 0 || u === 0 || A[0][1] === 0 || A[1][0] === 0 || A.flat().some((x) => Math.abs(x) > 9));
    const n = this.randInt(4, 6);
    const al = (u ** n - l ** n) / (u - l), be = (u * l ** n - l * u ** n) / (u - l);
    const T = (x, y) => `$(\\alpha ; \\beta) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L2-PRF', 4, 'Cayley-Hamilton : puissance $n$-ième d\'une matrice 2x2',
      'Calculer $A^n$ par division euclidienne de $X^n$ par $\\chi_A$',
      `Soit $A = ${this._L2_pm(A)}$. On écrit $A^{${n}} = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
      T(al, be), [T(be, al), T(al, -be), T(u ** n + l ** n, be), T(al, l * u ** n - u * l ** n), T(u ** n - l ** n, be)],
      `Divise $X^{${n}}$ par $\\chi_A$ : le reste $\\alpha X + \\beta$ donne $A^{${n}}$ puisque $\\chi_A(A) = 0$.`,
      'Évalue l\'égalité $X^n = Q(X) \\chi_A(X) + \\alpha X + \\beta$ en les deux racines (distinctes) de $\\chi_A$.',
      `$\\chi_A(X) = ${this.polyX([1, -(l + u), l * u], 'X')} = (X ${l < 0 ? '+' : '-'} ${Math.abs(l)})(X ${u < 0 ? '+' : '-'} ${Math.abs(u)})$. En évaluant en $${l}$ et $${u}$ : $${this.coefStr(l, '\\alpha')} + \\beta = ${l ** n}$ et $${this.coefStr(u, '\\alpha')} + \\beta = ${u ** n}$, d'où $\\alpha = ${al}$ et $\\beta = ${be}$. Cayley-Hamilton donne $A^{${n}} = ${this.poly([[al, 'A'], [be, 'I_2']])}$.`,
      `(${al};${be})`, 'Saisir (α;β), par exemple (31;-30).');
  },
_L2PRF_dsiLap() {
    const k = this.randInt(0, 3), x0 = this.randInt(1, 4);
    const fa = [1, 1, 2, 6, 24, 120];
    const tk = this.pow('t', k);
    const ans = this.frac(-fa[k + 1], x0 ** (k + 2));
    const lab = (x) => `$F'(${x0}) = ${x}$`;
    return this._L23_mcq('L2-PRF', 4, 'Dérivation sous l\'intégrale sur un intervalle non borné',
      'Dominer localement pour dériver une intégrale à paramètre',
      `Pour $x > 0$, on pose $F(x) = \\int_0^{+\\infty} ${tk === '1' ? '' : tk + ' '}e^{-xt} \\, dt$. Justifier que $F$ est dérivable sur $]0 ; +\\infty[$ et calculer $F'(${x0})$.`,
      lab(ans),
      [this.frac(fa[k + 1], x0 ** (k + 2)), this.frac(-fa[k], x0 ** (k + 1)), this.frac(-fa[k + 1], x0 ** (k + 1)), this.frac(-fa[k], x0 ** (k + 2)), this.frac(-fa[k + 1] * (k + 2), x0 ** (k + 3))].map(lab),
      'La domination doit être locale : on se place sur $[a ; +\\infty[$ avec $a > 0$.',
      `Pour $x \\geq a$, $\\left|\\frac{\\partial}{\\partial x} ${tk === '1' ? '' : tk}e^{-xt}\\right| \\leq ${this.pow('t', k + 1)} e^{-at}$, intégrable sur $[0 ; +\\infty[$.`,
      `La domination sur tout $[a ; +\\infty[$ ($a > 0$) permet de dériver sous l'intégrale : $F'(x) = -\\int_0^{+\\infty} ${this.pow('t', k + 1)} e^{-xt} \\, dt = -\\frac{${fa[k + 1]}}{x^{${k + 2}}}$ (intégrations par parties successives, ou $\\int_0^{+\\infty} t^m e^{-xt} \\, dt = \\frac{m!}{x^{m+1}}$). Donc $F'(${x0}) = ${ans}$.`,
      this._PRF_in(-fa[k + 1], x0 ** (k + 2)));
  },
_L2PRF_minmax3() {
    const { a, b, d, l1, l2 } = this._PRF_sym2();
    let c;
    do { c = this.randInt(-6, 6); } while (c === l1 || c === l2);
    const lo = Math.min(l1, c), hi = Math.max(l2, c);
    const T = (x, y) => `$(m ; M) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L2-PRF', 4, 'Théorème spectral : bornes d\'une forme quadratique sur la sphère unité',
      'Encadrer une forme quadratique par ses valeurs propres extrêmes',
      `Soit $q(x, y, z) = ${this._PRF_qf(a, b, d, c)}$. Déterminer le minimum $m$ et le maximum $M$ de $q$ sur la sphère unité $x^2 + y^2 + z^2 = 1$.`,
      T(lo, hi), [T(Math.min(a, d, c), Math.max(a, d, c)), T(l1, l2), T(Math.min(l1, c), l2), T(l1, Math.max(l2, c)), T(-hi, -lo), T(lo - Math.abs(b), hi + Math.abs(b))].filter((x) => x !== T(lo, hi)),
      'Sur la sphère unité, une forme quadratique est comprise entre la plus petite et la plus grande valeur propre de sa matrice.',
      'La matrice est diagonale par blocs : cherche les valeurs propres du bloc en $(x, y)$ puis ajoute le coefficient de $z^2$.',
      `La matrice de $q$ est $${this._L2_pm([[a, b, 0], [b, d, 0], [0, 0, c]])}$. Le bloc $2 \\times 2$ a pour trace $${a + d}$ et déterminant $${a * d - b * b}$, donc pour valeurs propres $${l1}$ et $${l2}$ ; la troisième est $${c}$. En base orthonormée propre, $q = \\sum \\lambda_i X_i^2$ avec $\\sum X_i^2 = 1$ : $m = ${lo}$ et $M = ${hi}$, atteints en des vecteurs propres unitaires.`,
      `(${lo};${hi})`, 'Saisir (m;M), par exemple (-2;5).');
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-PRF"] = "a38f78";
