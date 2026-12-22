// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_SYM(tier) {
    const more = this._L23_more('L2SYM', tier);
    if (more) return more;
    if (tier === 1) {
      const trip = this.randChoice([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
      let [p, q] = Math.random() < 0.5 ? [trip[0], trip[1]] : [trip[1], trip[0]];
      const r = trip[2];
      if (Math.random() < 0.5) p = -p;
      if (Math.random() < 0.5) q = -q;
      const kind = this.randChoice(['rot', 'ref', 'non']);
      const M = kind === 'rot' ? [[p, -q], [q, p]] : kind === 'ref' ? [[p, q], [q, -p]] : [[p, q], [q, p]];
      const S = {
        rot: '$A$ est orthogonale et $\\det(A) = 1$ : c\'est une rotation',
        ref: '$A$ est orthogonale et $\\det(A) = -1$ : c\'est une réflexion',
        non: '$A$ n\'est pas orthogonale',
        bad: '$A$ est orthogonale et $\\det(A) = 0$'
      };
      const detN = this._L2_det2(M);
      return this.makeMcq('L2-SYM', 1, 'Matrice orthogonale 2x2',
        'Reconnaître une matrice orthogonale et sa nature (rotation ou réflexion)',
        `Soit $A = \\frac{1}{${r}}${this._L2_pm(M)}$. Que peut-on dire de $A$ ?`,
        S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
        '$A$ est orthogonale si et seulement si ses colonnes forment une base orthonormée (${}^{t}A\\,A = I_2$).',
        'Une matrice orthogonale a un déterminant égal à $1$ (rotation) ou $-1$ (réflexion).',
        kind === 'non'
          ? `Les deux colonnes ont pour produit scalaire $\\frac{${2 * Math.abs(p * q)}}{${r * r}} \\neq 0$ (au signe près) : elles ne sont pas orthogonales, donc $A$ n'est pas orthogonale.`
          : `Chaque colonne est de norme $\\frac{\\sqrt{${p * p} + ${q * q}}}{${r}} = 1$ et les colonnes sont orthogonales, donc \${}^{t}A\\,A = I_2$. De plus $\\det(A) = \\frac{1}{${r * r}} \\times ${this.paren(detN)} = ${detN / (r * r)}$ : ${kind === 'rot' ? 'c\'est une rotation' : 'c\'est une réflexion (symétrie orthogonale par rapport à une droite)'}.`
      );
    }
    if (tier === 2) {
      const [diff, twob] = this.randChoice([[3, 4], [8, 6], [5, 12], [6, 8], [15, 8], [0, 2], [0, 4], [4, 6], [2, 4]].filter((x) => Number.isInteger(Math.sqrt(x[0] * x[0] + x[1] * x[1]))));
      const a = this.randInt(-3, 5);
      const c = a - (Math.random() < 0.5 ? diff : -diff);
      const b = (twob / 2) * this.randChoice([1, -1]);
      const sq = Math.sqrt((a - c) ** 2 + 4 * b * b);
      const l1 = (a + c - sq) / 2;
      const l2 = (a + c + sq) / 2;
      const vp = (x, y) => `$\\lambda_1 = ${Math.min(x, y)}$ et $\\lambda_2 = ${Math.max(x, y)}$`;
      return this.makeMcq('L2-SYM', 2, "Valeurs propres d'une matrice symétrique réelle",
        'Appliquer le théorème spectral en dimension 2',
        `Déterminer les valeurs propres de la matrice symétrique $S = ${this._L2_pm([[a, b], [b, c]])}$.`,
        vp(l1, l2),
        [vp(a, c), vp(-l1, -l2), vp(l1 + 1, l2 + 1), 'Aucune valeur propre réelle'],
        'Le théorème spectral garantit des valeurs propres réelles.',
        '$\\chi_S(X) = X^2 - \\mathrm{Tr}(S)X + \\det(S)$.',
        `$\\mathrm{Tr}(S) = ${a + c}$, $\\det(S) = ${a * c - b * b}$, donc $\\chi_S(X) = ${this.polyX([1, -(a + c), a * c - b * b], 'X')} = ${this._L2_fx(Math.min(l1, l2))}${this._L2_fx(Math.max(l1, l2))}$. Valeurs propres : $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$.`
      );
    }
    if (tier === 3) {
      let a, b, c;
      do { a = this.randInt(-4, 4); b = this.randInt(-3, 3); c = this.randInt(-4, 4); } while ((a === 0 && b === 0 && c === 0) || (a === 0 && c === 0));
      const d = a * c - b * b;
      let sig;
      if (d > 0) sig = a > 0 ? [2, 0] : [0, 2];
      else if (d < 0) sig = [1, 1];
      else sig = a + c > 0 ? [1, 0] : [0, 1];
      const f = (s) => `$(s, t) = (${s[0]}, ${s[1]})$`;
      const all = [[2, 0], [0, 2], [1, 1], [1, 0], [0, 1]];
      const qf = this.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']]);
      return this.makeMcq('L2-SYM', 3, "Signature d'une forme quadratique",
        'Déterminer la signature à l\'aide de la matrice symétrique associée',
        `Déterminer la signature $(s, t)$ de la forme quadratique $q(x, y) = ${qf}$ sur $\\mathbb{R}^2$ ($s$ : nombre de valeurs propres strictement positives de sa matrice, $t$ : nombre de valeurs propres strictement négatives).`,
        f(sig), all.filter((s) => s[0] !== sig[0] || s[1] !== sig[1]).map(f),
        `La matrice de $q$ est $S = ${this._L2_pm([[a, b], [b, c]])}$${b !== 0 ? ' (le coefficient de $xy$ se partage en deux)' : ''} ; la signature compte ses valeurs propres $> 0$ et $< 0$.`,
        'Le signe de $\\det(S)$ (produit des valeurs propres) et celui de la trace (leur somme) suffisent.',
        `$\\det(S) = ${d}$ et $\\mathrm{Tr}(S) = ${a + c}$. ${d > 0 ? `Les deux valeurs propres sont de même signe, celui de la trace (${a + c > 0 ? 'positif' : 'négatif'})` : d < 0 ? 'Les valeurs propres sont de signes opposés' : `Une valeur propre est nulle, l'autre vaut $${a + c}$`} : la signature est $(${sig[0]}, ${sig[1]})$.`
      );
    }
    const target = this.randChoice(['pos', 'neg', 'ind']);
    let S, d1, d2, d3, kind;
    for (let it = 0; it < 500; it++) {
      const diag = target === 'ind' ? [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)] : [this.randInt(2, 6), this.randInt(2, 6), this.randInt(2, 6)];
      const off = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)];
      S = [[diag[0], off[0], off[1]], [off[0], diag[1], off[2]], [off[1], off[2], diag[2]]];
      if (target === 'neg') S = S.map((r) => r.map((x) => -x));
      d1 = S[0][0]; d2 = S[0][0] * S[1][1] - S[0][1] ** 2; d3 = this._L2_det3(S);
      kind = d1 > 0 && d2 > 0 && d3 > 0 ? 'pos' : d1 < 0 && d2 > 0 && d3 < 0 ? 'neg' : 'ind';
      if (d3 !== 0 && kind === target) break;
    }
    if (d3 === 0) { S = [[2, 1, 0], [1, 2, 1], [0, 1, 2]]; d1 = 2; d2 = 3; d3 = 4; kind = 'pos'; }
    const L = {
      pos: 'Définie positive',
      neg: 'Définie négative',
      ind: 'Ni positive ni négative (non dégénérée, de signature $(1, 2)$ ou $(2, 1)$)',
      semi: 'Positive mais non définie'
    };
    return this.makeMcq('L2-SYM', 4, 'Nature d\'une forme quadratique (critère de Sylvester)',
      'Utiliser les mineurs principaux dominants',
      `Soit $q$ la forme quadratique sur $\\mathbb{R}^3$ de matrice $S = ${this._L2_pm(S)}$ dans la base canonique. Quelle est sa nature ?`,
      L[kind], Object.keys(L).filter((k) => k !== kind).map((k) => L[k]),
      'Calcule les mineurs principaux dominants $\\Delta_1$, $\\Delta_2$, $\\Delta_3$.',
      'Définie positive : $\\Delta_1, \\Delta_2, \\Delta_3$ tous $> 0$. Définie négative : signes alternés $-, +, -$. Si $\\det(S) \\neq 0$ et qu\'on n\'est dans aucun de ces deux cas, la forme, non dégénérée, n\'est ni positive ni négative.',
      `$\\Delta_1 = ${d1}$, $\\Delta_2 = ${d2}$, $\\Delta_3 = \\det(S) = ${d3}$. ${kind === 'pos' ? 'Tous strictement positifs : $q$ est définie positive.' : kind === 'neg' ? 'Signes $-, +, -$ : $q$ est définie négative.' : 'Ni tous positifs, ni alternés $-, +, -$, et $\\det(S) \\neq 0$ : $q$ est non dégénérée sans être définie, donc ni positive ni négative.'}`
    );
  },
_L2_piCoef(n, d) {
    const g = this.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return n === 1 ? '\\pi' : `${n}\\pi`;
    return `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`;
  },
_L23_sh(X, l, I) {
    return `(${this.poly([[1, X], [-l, I]])})`;
  },
_L2SYM_fams(tier) {
    return {
      1: [this._L2SYM_qmat, this._L2SYM_angle],
      2: [this._L2SYM_vpVec, this._L2SYM_gauss],
      3: [this._L2SYM_rank1, this._L2SYM_maxSphere],
      4: [this._L2SYM_rot3, this._L2SYM_minSphere3, this._L2SYM_isoNeg3]
    }[tier];
  },
_L2SYM_qmat() {
    let a, b2, c;
    do { a = this.randInt(-5, 5); b2 = this.randInt(-6, 6); c = this.randInt(-5, 5); } while (a === 0 || b2 === 0 || c === 0);
    const qf = this.poly([[a, 'x^2'], [b2, 'xy'], [c, 'y^2']]);
    const T = (x, y, z) => `$(s_{11} ; s_{12} ; s_{22}) = ${this._L23_tup([x, y, z])}$`;
    return this._L23_mcq('L2-SYM', 1, "Matrice d'une forme quadratique",
      'Écrire la matrice symétrique associée à une forme quadratique',
      `Soit la forme quadratique $q(x, y) = ${qf}$ sur $\\mathbb{R}^2$, et $S = \\begin{pmatrix} s_{11} & s_{12} \\\\ s_{12} & s_{22} \\end{pmatrix}$ sa matrice symétrique dans la base canonique. Donner $(s_{11} ; s_{12} ; s_{22})$.`,
      T(a, this.frac(b2, 2), c),
      [T(a, b2, c), T(c, this.frac(b2, 2), a), T(a, this.frac(-b2, 2), c), T(a, this.frac(b2, 4), c)],
      '$q(x, y) = s_{11} x^2 + 2 s_{12} xy + s_{22} y^2$.',
      'Le coefficient de $xy$ se répartit à parts égales entre $s_{12}$ et $s_{21}$.',
      `Par identification : $s_{11} = ${a}$, $2 s_{12} = ${b2}$ donc $s_{12} = ${this.frac(b2, 2)}$, et $s_{22} = ${c}$.`,
      `(${a};${this._L23_fin(b2, 2)};${c})`, 'Saisir (s11;s12;s22), fractions acceptées (par exemple (2;-3/2;1)).'
    );
  },
_L2SYM_angle() {
    const C = { 0: ['1', '0'], 1: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 2: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 3: ['0', '1'], 4: ['-\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 5: ['-\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 6: ['-1', '0'] };
    let k;
    do { k = this.randInt(-5, 6); } while (k === 0);
    const [c, s0] = C[Math.abs(k)];
    const neg = (x) => (x === '0' ? '0' : x.startsWith('-') ? x.slice(1) : '-' + x);
    const s = k < 0 ? neg(s0) : s0;
    const M = [[c, neg(s)], [s, c]];
    return this.makeMcq('L2-SYM', 1, "Angle d'une rotation du plan",
      'Identifier la rotation associée à une matrice de $SO_2(\\mathbb{R})$',
      `La matrice $R = ${this._L2_pm(M)}$ est celle d'une rotation d'angle $\\theta \\in \\left]-\\pi ; \\pi\\right]$. On écrit $\\theta = \\frac{k\\pi}{6}$ avec $k$ entier. Donner $k$.`,
      `$k = ${k}$`,
      [-k, k === 6 ? 3 : 6 - k, k + (k > 0 ? -1 : 1) * 3 === 0 ? 1 : k + (k > 0 ? -1 : 1) * 3, 2 * k > 6 ? 2 * k - 12 : 2 * k].map((x) => `$k = ${x}$`),
      'Une rotation d\'angle $\\theta$ a pour matrice $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.',
      'Lis $\\cos\\theta$ dans la première colonne et $\\sin\\theta$ en dessous : le signe du sinus fixe le signe de l\'angle.',
      `$\\cos\\theta = ${c}$ et $\\sin\\theta = ${s}$, donc $\\theta = ${k === 6 ? '\\pi' : this._L2_piCoef(Math.abs(k), 6).replace(/^/, k < 0 ? '-' : '')}$ et $k = ${k}$.`
    );
  },
_L2SYM_symMat() {
    for (;;) {
      const v = this.randChoice([[1, 1], [1, -1], [1, 2], [2, 1], [1, -2], [2, -1], [1, 3], [3, 1], [1, -3]]);
      const m = this.randInt(-4, 4), k = this.randChoice([-1, 1, 2]);
      const n = v[0] ** 2 + v[1] ** 2;
      const S = [[m + k * v[0] * v[0], k * v[0] * v[1]], [k * v[0] * v[1], m + k * v[1] * v[1]]];
      if (S.flat().some((x) => Math.abs(x) > 25)) continue;
      const lv = m + k * n, lw = m;
      return { S, l1: Math.min(lv, lw), l2: Math.max(lv, lw), v, lv, w: [-v[1], v[0]], lw };
    }
  },
_L2SYM_vpVec() {
    const D = this._L2SYM_symMat();
    const useV = Math.random() < 0.5;
    const vec = useV ? D.v : D.w, l = useV ? D.lv : D.lw, other = useV ? D.lw : D.lv;
    const k = this.randChoice([1, 2, -1]);
    const x = vec.map((c) => c * k);
    return this.makeMcq('L2-SYM', 2, 'Vecteur propre d\'une matrice symétrique',
      'Identifier la valeur propre associée à un vecteur propre',
      `Soit la matrice symétrique $S = ${this._L2_pm(D.S)}$. Le vecteur $x = ${this._L2_col(x)}$ est vecteur propre de $S$ : pour quelle valeur propre $\\lambda$ ?`,
      `$\\lambda = ${l}$`,
      [other, -l, D.S[0][0] + D.S[1][1], l + 1].map((y) => `$\\lambda = ${y}$`),
      'Calcule $Sx$ et compare avec $x$.',
      'Les vecteurs propres associés à deux valeurs propres distinctes d\'une matrice symétrique sont orthogonaux.',
      `$Sx = ${this._L2_col([D.S[0][0] * x[0] + D.S[0][1] * x[1], D.S[1][0] * x[0] + D.S[1][1] * x[1]])} = ${l} \\cdot x$, donc $\\lambda = ${l}$. L'autre valeur propre est $${other}$, associée au vecteur orthogonal $${this._L2_tuple(useV ? D.w : D.v)}$.`
    );
  },
_L2SYM_gauss() {
    let a, k, c;
    do { a = this.randChoice([-3, -2, -1, 1, 2, 3]); k = this.randNonZero(-3, 3); c = this.randInt(-6, 8); } while (c - a * k * k === 0);
    const b = a * k;
    const qf = this.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']]);
    const T = (x, y) => `$(\\alpha ; \\beta) = ${this._L23_tup([x, y])}$`;
    const beta = c - a * k * k;
    return this._L23_mcq('L2-SYM', 2, 'Réduction de Gauss d\'une forme quadratique',
      'Écrire une forme quadratique comme combinaison de carrés',
      `On écrit $q(x, y) = ${qf}$ sous la forme $q(x, y) = ${this.coefStr(a, '(x + \\alpha y)^2')} + \\beta y^2$. Donner $(\\alpha ; \\beta)$.`,
      T(k, beta), [T(2 * k, beta), T(k, c + a * k * k), T(-k, beta), T(k, c - k * k)].filter((x) => x !== T(k, beta)),
      `Factorise par $${a}$ les termes en $x$ : $${this.poly([[a, 'x^2'], [2 * b, 'xy']])} = ${this.coefStr(a, `(${this.poly([[1, 'x^2'], [2 * k, 'xy']])})`)}$.`,
      'Complète le carré : $x^2 + 2\\alpha xy = (x + \\alpha y)^2 - \\alpha^2 y^2$.',
      `$q(x, y) = ${this.poly([[a, `(${this.poly([[1, 'x'], [k, 'y']])})^2`], [-a * k * k, 'y^2']])}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${this.coefStr(Math.abs(c), 'y^2')} = ${this.poly([[a, `(${this.poly([[1, 'x'], [k, 'y']])})^2`], [beta, 'y^2']])}`}$, donc $(\\alpha ; \\beta) = ${this._L23_tup([k, beta])}$. Signature : $(${(a > 0) + (beta > 0)}, ${(a < 0) + (beta < 0)})$.`,
      `(${k};${beta})`, 'Saisir (α;β).'
    );
  },
_L2SYM_rank1() {
    let u;
    do { u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (u.filter((x) => x !== 0).length < 2);
    const a = this.randInt(-3, 3);
    const n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
    const S = u.map((x, i) => u.map((y, j) => x * y + (i === j ? a : 0)));
    const sp = [a, a, a + n2].sort((x, y) => x - y);
    const T = (v) => `$(\\lambda_1 ; \\lambda_2 ; \\lambda_3) = ${this._L23_tup(v)}$`;
    return this._L23_mcq('L2-SYM', 3, 'Spectre d\'une matrice symétrique $aI_3 + u\\,{}^{t}u$',
      'Diagonaliser une matrice symétrique de structure simple',
      `Soit $S = ${this._L2_pm(S)}$${a === 0 ? '' : `, qui s'écrit $S = ${this.coefStr(a, 'I_3')} + u\\,{}^{t}u$ avec $u = ${this._L2_tuple(u)}$`}. Déterminer ses valeurs propres $\\lambda_1 \\leq \\lambda_2 \\leq \\lambda_3$ (avec multiplicité).`,
      T(sp),
      [T([a, a + n2, a + n2].sort((x, y) => x - y)), T([0, 0, n2]), T([a, a, a + n2 * n2].sort((x, y) => x - y)), T([a - 1, a, a + n2].sort((x, y) => x - y))].filter((x) => x !== T(sp)),
      a === 0 ? 'Toutes les lignes de $S$ sont proportionnelles : quel est son rang ?' : `$${this._L23_sh('S', a, 'I_3').slice(1, -1)}$ est de rang $1$.`,
      'Une matrice symétrique de rang $1$ a pour valeurs propres $0$ (double) et sa trace.',
      `${a === 0 ? `$S = u\\,{}^{t}u$ avec $u = ${this._L2_tuple(u)}$` : `$S = ${this.coefStr(a, 'I_3')} + u\\,{}^{t}u$`} : $u\\,{}^{t}u$ est de rang $1$, de trace $\\|u\\|^2 = ${n2}$, donc de valeurs propres $0, 0, ${n2}$ ($u^{\\perp}$ est le noyau, $u$ est propre). Le spectre de $S$ est donc $${sp.join(', ')}$.`.replace(/\$S - 1I_3\$/, '$S - I_3$'),
      `(${sp.join(';')})`, 'Saisir les valeurs propres dans l\'ordre croissant, avec multiplicité : (λ1;λ2;λ3).'
    );
  },
_L2SYM_maxSphere() {
    const D = this._L2SYM_symMat();
    const ask = this.randChoice(['max', 'min']);
    const qf = this.poly([[D.S[0][0], 'x^2'], [2 * D.S[0][1], 'xy'], [D.S[1][1], 'y^2']]);
    const ans = ask === 'max' ? D.l2 : D.l1;
    return this.makeMcq('L2-SYM', 3, 'Extremum d\'une forme quadratique sur le cercle unité',
      'Appliquer le théorème spectral : $\\lambda_{\\min} \\|x\\|^2 \\leq q(x) \\leq \\lambda_{\\max} \\|x\\|^2$',
      `Soit $q(x, y) = ${qf}$. Déterminer la valeur ${ask === 'max' ? 'maximale' : 'minimale'} de $q$ sur le cercle unité $x^2 + y^2 = 1$.`,
      `$${ask} = ${ans}$`,
      [ask === 'max' ? D.l1 : D.l2, D.S[0][0], D.S[1][1], -ans].map((y) => `$${ask} = ${y}$`),
      `La matrice de $q$ est $S = ${this._L2_pm(D.S)}$ ; diagonalise-la dans une base orthonormée.`,
      'Dans une base orthonormée de vecteurs propres, $q = \\lambda_1 X^2 + \\lambda_2 Y^2$ avec $X^2 + Y^2 = 1$.',
      `$\\mathrm{Tr}(S) = ${D.l1 + D.l2}$ et $\\det(S) = ${D.l1 * D.l2}$ : les valeurs propres sont $${D.l1}$ et $${D.l2}$. Sur le cercle unité, $q$ varie entre $${D.l1}$ et $${D.l2}$, valeurs atteintes en des vecteurs propres unitaires. Le ${ask === 'max' ? 'maximum' : 'minimum'} vaut donc $${ans}$.`
    );
  },
_L2SYM_rot3() {
    let M, tr;
    for (;;) {
      const p = this.shuffleArray([0, 1, 2]);
      const s = [this.randChoice([1, -1]), this.randChoice([1, -1]), this.randChoice([1, -1])];
      M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? s[i] : 0)));
      tr = M[0][0] + M[1][1] + M[2][2];
      if (this._L2_det3(M) === 1 && tr !== 3) break;
    }
    const cos = this.frac(tr - 1, 2);
    return this.makeMcq('L2-SYM', 4, 'Rotation de l\'espace : angle',
      'Utiliser $\\mathrm{Tr}(R) = 1 + 2\\cos\\theta$ pour une rotation de $\\mathbb{R}^3$',
      `La matrice $R = ${this._L2_pm(M)}$ est orthogonale de déterminant $1$ : c'est une rotation d'angle $\\theta \\in [0 ; \\pi]$ autour d'un axe. Calculer $\\cos\\theta$.`,
      `$\\cos\\theta = ${cos}$`,
      [this.frac(tr, 2), this.frac(tr, 3), this.frac(1 - tr, 2), this.frac(tr + 1, 2)].map((x) => `$\\cos\\theta = ${x}$`),
      'Dans une base orthonormée adaptée (premier vecteur sur l\'axe), $R$ s\'écrit $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}$.',
      'La trace est invariante par changement de base.',
      `$\\mathrm{Tr}(R) = ${tr} = 1 + 2\\cos\\theta$, donc $\\cos\\theta = ${cos}$${tr === -1 ? ' : c\'est un demi-tour ($\\theta = \\pi$)' : tr === 0 ? ' : $\\theta = \\frac{2\\pi}{3}$' : tr === 1 ? ' : $\\theta = \\frac{\\pi}{2}$' : ''}.`
    );
  },
_L2SYM_isoNeg3() {
    let M, tr;
    for (;;) {
      const p = this.shuffleArray([0, 1, 2]);
      const s = [this.randChoice([1, -1]), this.randChoice([1, -1]), this.randChoice([1, -1])];
      M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? s[i] : 0)));
      tr = M[0][0] + M[1][1] + M[2][2];
      if (this._L2_det3(M) === -1 && tr !== -3) break;
    }
    const cos = this.frac(tr + 1, 2);
    const refl = 'La réflexion par rapport à un plan';
    const anti = (a) => `Une antirotation d'angle $\\pm${a}$`;
    const pi2 = anti('\\frac{\\pi}{2}'), pi3 = anti('\\frac{\\pi}{3}'), pi23 = anti('\\frac{2\\pi}{3}');
    const ans = tr === 1 ? refl : tr === -1 ? pi2 : pi3;
    const fin = tr === 1
      ? `$\\theta = 0$ : $M$ est la réflexion par rapport au plan $\\mathrm{Ker}(M - I_3)$.`
      : `$\\theta = \\pm${tr === -1 ? '\\frac{\\pi}{2}' : '\\frac{\\pi}{3}'}$ : $M$ est une antirotation, composée d'une rotation et de la réflexion par rapport au plan orthogonal à son axe.`;
    return this.makeMcq('L2-SYM', 4, 'Isométrie de l\'espace de déterminant $-1$',
      'Identifier une isométrie de $\\mathbb{R}^3$ de déterminant $-1$ par sa trace',
      `La matrice $M = ${this._L2_pm(M)}$ est orthogonale de déterminant $-1$. Quelle est sa nature ?`,
      ans,
      [refl, pi2, pi3, pi23].filter((x) => x !== ans),
      `Dans une base orthonormée adaptée, une isométrie de déterminant $-1$ s'écrit $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}$.`,
      `Ici $\\mathrm{Tr}(M) = ${tr}$, à comparer à $2\\cos\\theta - 1$.`,
      `$\\mathrm{Tr}(M) = ${tr} = 2\\cos\\theta - 1$, donc $\\cos\\theta = ${cos}$ et ${fin}`
    );
  },
_L2SYM_minSphere3() {
    let a, b;
    do { a = this.randInt(-3, 5); b = this.randNonZero(-3, 3); } while (false);
    const S = [[a, b, b], [b, a, b], [b, b, a]];
    const ask = this.randChoice(['max', 'min']);
    const v1 = a + 2 * b, v2 = a - b;
    const ans = ask === 'max' ? Math.max(v1, v2) : Math.min(v1, v2);
    const qf = this.poly([[a, 'x^2'], [a, 'y^2'], [a, 'z^2'], [2 * b, 'xy'], [2 * b, 'xz'], [2 * b, 'yz']]);
    return this.makeMcq('L2-SYM', 4, 'Extremum d\'une forme quadratique sur la sphère unité',
      'Réduire une forme quadratique de $\\mathbb{R}^3$ par le théorème spectral',
      `Soit $q(x, y, z) = ${qf}$. Déterminer la valeur ${ask === 'max' ? 'maximale' : 'minimale'} de $q$ sur la sphère unité $x^2 + y^2 + z^2 = 1$.`,
      `$${ask} = ${ans}$`,
      [ask === 'max' ? Math.min(v1, v2) : Math.max(v1, v2), a, a + 3 * b, a + b, -ans].map((y) => `$${ask} = ${y}$`),
      `La matrice de $q$ est $S = ${this._L2_pm(S)}$.`,
      `$S = ${this.poly([[a - b, 'I_3'], [b, 'J']])}$ où $J$ est la matrice remplie de $1$ : cherche les valeurs propres de $J$.`,
      `$J$ a pour valeurs propres $3$ (vecteur $(1, 1, 1)$) et $0$ (double, sur le plan orthogonal). Donc $S$ a pour valeurs propres $${v1}$ (simple) et $${v2}$ (double). Sur la sphère unité, $q$ varie entre la plus petite et la plus grande valeur propre : le ${ask === 'max' ? 'maximum' : 'minimum'} vaut $${ans}$.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-08': ['L2-SYM']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-08"] = "f181bc";
