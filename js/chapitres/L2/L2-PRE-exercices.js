// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_PRE(tier) {
    const more = this._L23_more('L2PRE', tier);
    if (more) return more;
    const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    const rv = () => [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    if (tier === 1) {
      const quads = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [1, 12, 12, 17], [8, 9, 12, 17], [2, 5, 14, 15]];
      const qd = this.randChoice(quads);
      const u = this.shuffleArray(qd.slice(0, 3)).map((x) => x * this.randChoice([1, -1]));
      const N = qd[3];
      const abs = u.reduce((s, x) => s + Math.abs(x), 0);
      return this.makeMcq('L2-PRE', 1, 'Norme euclidienne',
        'Calculer la norme associée au produit scalaire canonique',
        `Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, calculer la norme de $u = ${this._L2_tuple(u)}$.`,
        `$\\|u\\| = ${N}$`,
        [`$\\|u\\| = ${N * N}$`, `$\\|u\\| = ${abs}$`, `$\\|u\\| = \\sqrt{${abs}}$`, `$\\|u\\| = ${N + 1}$`],
        '$\\|u\\| = \\sqrt{\\langle u, u \\rangle}$.',
        '$\\langle u, u \\rangle = x^2 + y^2 + z^2$.',
        `$\\|u\\|^2 = ${u.map((x) => this.paren(x) + '^2').join(' + ')} = ${N * N}$, donc $\\|u\\| = ${N}$.`
      );
    }
    if (tier === 2 || tier === 3) {
      let u, v, s;
      do { u = rv(); v = rv(); s = dot(u, v); } while (u.every((x) => x === 0) || s === 0 || (u[0] * v[1] - u[1] * v[0] === 0 && u[1] * v[2] - u[2] * v[1] === 0 && u[0] * v[2] - u[2] * v[0] === 0));
      const n2 = dot(u, u);
      const proj = u.map((x) => s * x);
      if (tier === 2) {
        const ans = `$p(v) = ${this._L2_fracVec(proj, n2)}$`;
        return this._L23_mcq('L2-PRE', 2, 'Projection orthogonale sur une droite',
          'Calculer $p(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$',
          `Dans $\\mathbb{R}^3$ euclidien canonique, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Calculer le projeté orthogonal de $v = ${this._L2_tuple(v)}$ sur $D$.`,
          ans,
          [`$p(v) = ${this._L2_fracVec(u.map((x) => s * x), 1)}$`, `$p(v) = ${this._L2_fracVec(v.map((x) => s * x), dot(v, v))}$`, `$p(v) = ${this._L2_fracVec(v.map((x, i) => x * n2 - proj[i]), n2)}$`, `$p(v) = ${this._L2_fracVec(proj.map((x) => -x), n2)}$`],
          'Le projeté sur $\\mathrm{Vect}(u)$ est $\\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$.',
          `$\\langle u, v \\rangle = ${s}$ et $\\|u\\|^2 = ${n2}$.`,
          `$p(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u = ${this.frac(s, n2)} \\cdot ${this._L2_tuple(u)}$, soit ${ans}.`,
          '(' + proj.map((x) => { const g = this.gcd(Math.abs(x), n2) || 1; return n2 / g === 1 ? String(x / g) : `${x / g}/${n2 / g}`; }).join(';') + ')',
          'Saisir les coordonnées (x;y;z) de p(v), en fractions irréductibles.'
        );
      }
      const w = v.map((x, i) => x * n2 - proj[i]);
      const ans = `$w_2 = ${this._L2_fracVec(w, n2)}$`;
      return this.makeMcq('L2-PRE', 3, 'Procédé de Gram-Schmidt',
        'Orthogonaliser une famille libre de deux vecteurs',
        `Dans $\\mathbb{R}^3$ euclidien canonique, on applique le procédé de Gram-Schmidt (sans normaliser) à $(u_1, u_2)$ avec $u_1 = ${this._L2_tuple(u)}$ et $u_2 = ${this._L2_tuple(v)}$ : $w_1 = u_1$. Que vaut $w_2$ ?`,
        ans,
        [`$w_2 = ${this._L2_fracVec(v.map((x, i) => x * n2 + proj[i]), n2)}$`, `$w_2 = ${this._L2_fracVec(proj, n2)}$`, `$w_2 = ${this._L2_fracVec(v.map((x, i) => x - s * u[i]), 1)}$`, `$w_2 = ${this._L2_fracVec(w.map((x) => -x), n2)}$`],
        '$w_2 = u_2 - \\frac{\\langle u_2, w_1 \\rangle}{\\|w_1\\|^2} w_1$.',
        `$\\langle u_2, u_1 \\rangle = ${s}$ et $\\|u_1\\|^2 = ${n2}$.`,
        `$w_2 = ${this._L2_tuple(v)} ${s > 0 ? '-' : '+'} ${this.frac(Math.abs(s), n2)} \\cdot ${this._L2_tuple(u)} = ${this._L2_fracVec(w, n2)}$. On vérifie $\\langle w_2, w_1 \\rangle = 0$.`
      );
    }
    const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3), d = this.randNonZero(-3, 3);
    const same = Math.random() < 0.3;
    const [cc, dd] = same ? [a, b] : [c, d];
    const P = this.poly([[a, ''], [b, 'X']]);
    const Q = this.poly([[cc, ''], [dd, 'X']]);
    const num = 6 * a * cc + 3 * (a * dd + b * cc) + 2 * b * dd;
    const lhs = same ? '\\|P\\|^2' : '\\langle P, Q \\rangle';
    return this.makeMcq('L2-PRE', 4, 'Produit scalaire intégral',
      'Calculer $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$',
      same
        ? `Sur $\\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$, calculer $\\|P\\|^2$ pour $P = ${P}$.`
        : `Sur $\\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$, calculer $\\langle P, Q \\rangle$ pour $P = ${P}$ et $Q = ${Q}$.`,
      `$${lhs} = ${this.frac(num, 6)}$`,
      [this.frac(num, 3), this.frac(6 * a * cc + 3 * (a * dd + b * cc) + 3 * b * dd, 6), this.frac(num + 6, 6), this.frac(a * cc + b * dd, 1), this.frac(a * cc + a * dd + b * cc + b * dd, 1), this.frac(2 * a * cc + (a * dd + b * cc) + b * dd, 2), this.frac(-num, 6)].map((x) => `$${lhs} = ${x}$`),
      'Développe $P(t)Q(t)$ puis intègre terme à terme sur $[0 ; 1]$.',
      'Utilise $\\int_0^1 t^k \\, dt = \\frac{1}{k + 1}$ pour $k = 0, 1, 2$.',
      `$${same ? 'P(t)^2' : 'P(t)Q(t)'} = ${this.polyX([b * dd, a * dd + b * cc, a * cc], 't')}$, donc $${lhs} = ${this.poly([[a * cc, ''], [this.frac(a * dd + b * cc, 2), ''], [this.frac(b * dd, 3), '']])} = ${this.frac(num, 6)}$.`
    );
  },
_L2_fracVec(nums, den) {
    return '(' + nums.map((x) => this.frac(x, den)).join(', ') + ')';
  },
_L2PRE_fams(tier) {
    return {
      1: [this._L2PRE_orthParam, this._L2PRE_gram],
      2: [this._L2PRE_isPS, this._L2PRE_distLine],
      3: [this._L2PRE_distPlane, this._L2PRE_projPlane],
      4: [this._L2PRE_lsq, this._L2PRE_gramDet]
    }[tier];
  },
_L2PRE_orthParam() {
    let u, v, m;
    do {
      u = [this.randInt(-4, 4), this.randInt(-4, 4), this.randChoice([-2, -1, 1, 2])];
      v = [this.randInt(-4, 4), this.randInt(-4, 4)];
      m = -(u[0] * v[0] + u[1] * v[1]) / u[2];
    } while (!Number.isInteger(m) || (u[0] === 0 && u[1] === 0) || (v[0] === 0 && v[1] === 0) || m === 0);
    return this.makeMcq('L2-PRE', 1, 'Orthogonalité dans $\\mathbb{R}^3$ euclidien',
      'Traduire l\'orthogonalité par un produit scalaire nul',
      `Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, pour quelle valeur de $m$ les vecteurs $u = ${this._L2_tuple(u)}$ et $v = (${v[0]}, ${v[1]}, m)$ sont-ils orthogonaux ?`,
      `$m = ${m}$`,
      [-m, m + 1, u[0] * v[0] + u[1] * v[1], this.frac(u[2], u[0] * v[0] + u[1] * v[1] || 1)].map((x) => `$m = ${x}$`),
      '$u \\perp v \\iff \\langle u, v \\rangle = 0$.',
      '$\\langle u, v \\rangle = u_1 v_1 + u_2 v_2 + u_3 v_3$ est une expression affine en $m$.',
      `$\\langle u, v \\rangle = ${this.poly([[u[0] * v[0] + u[1] * v[1], ''], [u[2], 'm']])}$, nul pour $m = ${m}$.`
    );
  },
_L2PRE_gram() {
    let a, b, c;
    do { a = this.randInt(1, 5); b = this.randInt(-3, 3); c = this.randInt(1, 5); } while (a * c - b * b <= 0 || b === 0);
    const u = [this.randInt(-3, 3), this.randInt(-3, 3)], v = [this.randInt(-3, 3), this.randInt(-3, 3)];
    if (u.every((x) => x === 0)) u[0] = 1;
    if (v.every((x) => x === 0)) v[1] = 1;
    const ip = (x, y) => a * x[0] * y[0] + b * (x[0] * y[1] + x[1] * y[0]) + c * x[1] * y[1];
    const ans = ip(u, v);
    const form = this.poly([[a, 'x_1y_1'], [b, 'x_1y_2'], [b, 'x_2y_1'], [c, 'x_2y_2']]);
    return this.makeMcq('L2-PRE', 1, 'Calcul dans un produit scalaire non canonique',
      'Calculer avec un produit scalaire défini par une matrice symétrique',
      `Sur $\\mathbb{R}^2$, on considère le produit scalaire $\\langle x, y \\rangle = ${form}$. Calculer $\\langle u, v \\rangle$ pour $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$.`,
      `$\\langle u, v \\rangle = ${ans}$`,
      [u[0] * v[0] + u[1] * v[1], a * u[0] * v[0] + c * u[1] * v[1], ans + b * (u[0] * v[1] + u[1] * v[0]), -ans].map((x) => `$\\langle u, v \\rangle = ${x}$`),
      'Remplace $(x_1, x_2)$ par les coordonnées de $u$ et $(y_1, y_2)$ par celles de $v$.',
      `La matrice de ce produit scalaire est $${this._L2_pm([[a, b], [b, c]])}$ : $\\langle u, v \\rangle = {}^{t}U S V$, où $U$ et $V$ sont les colonnes des coordonnées de $u$ et $v$.`,
      `$\\langle u, v \\rangle = ${this.paren(a)} \\times ${this.paren(u[0])} \\times ${this.paren(v[0])} + ${this.paren(b)} \\times ${this.paren(u[0])} \\times ${this.paren(v[1])} + ${this.paren(b)} \\times ${this.paren(u[1])} \\times ${this.paren(v[0])} + ${this.paren(c)} \\times ${this.paren(u[1])} \\times ${this.paren(v[1])} = ${ans}$.`
    );
  },
_L2PRE_isPS() {
    const kind = this.randChoice(['ok', 'sym', 'pos', 'deg']);
    let a, b, b2, c;
    for (;;) {
      a = this.randInt(-2, 5); c = this.randInt(-2, 5); b = this.randInt(-3, 3); b2 = b;
      if (kind === 'sym') { b2 = b + this.randChoice([-2, -1, 1, 2]); if (a > 0 && c > 0) break; continue; }
      const D = a * c - b * b;
      if (kind === 'ok' && a > 0 && D > 0 && b !== 0) break;
      if (kind === 'pos' && D < 0 && b !== 0 && (a > 0 || c > 0)) break;
      if (kind === 'deg' && D === 0 && a > 0 && b !== 0) break;
    }
    const form = this.poly([[a, 'x_1y_1'], [b, 'x_1y_2'], [b2, 'x_2y_1'], [c, 'x_2y_2']]);
    const S = {
      ok: 'C\'est un produit scalaire',
      sym: 'Ce n\'est pas un produit scalaire : $\\varphi$ n\'est pas symétrique',
      pos: 'Ce n\'est pas un produit scalaire : $\\varphi(x, x)$ prend des valeurs strictement négatives',
      deg: 'Ce n\'est pas un produit scalaire : $\\varphi$ est positive mais pas définie'
    };
    const D = a * c - b * b;
    const sol = {
      ok: `$\\varphi$ est bilinéaire et symétrique, de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$ avec $s_{11} = ${a} > 0$ et $\\det(S) = ${D} > 0$ : les deux valeurs propres sont strictement positives, $\\varphi$ est définie positive. C'est un produit scalaire.`,
      sym: `Le coefficient de $x_1y_2$ ($${b}$) diffère de celui de $x_2y_1$ ($${b2}$) : $\\varphi(e_1, e_2) \\neq \\varphi(e_2, e_1)$, donc $\\varphi$ n'est pas symétrique.`,
      pos: `$\\varphi$ est symétrique de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$, mais $\\det(S) = ${D} < 0$ : $S$ a une valeur propre strictement négative, et $\\varphi(x, x) < 0$ pour un vecteur propre associé.`,
      deg: `$\\varphi$ est symétrique de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$, avec $\\det(S) = 0$ et $\\mathrm{Tr}(S) > 0$ : $\\varphi$ est positive mais il existe $x \\neq 0$ (dans $\\ker S$) avec $\\varphi(x, x) = 0$.`
    };
    const q = this.makeMcq('L2-PRE', 2, 'Reconnaître un produit scalaire',
      'Vérifier qu\'une forme bilinéaire est un produit scalaire',
      `Sur $\\mathbb{R}^2$, on pose $\\varphi(x, y) = ${form}$. Que peut-on dire de $\\varphi$ ?`,
      S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
      'Un produit scalaire est une forme bilinéaire symétrique définie positive.',
      'Vérifie la symétrie (coefficients de $x_1y_2$ et $x_2y_1$), puis le signe des valeurs propres de la matrice $S$ (trace et déterminant).',
      sol[kind]
    );
    q.keepMcq = true;
    return q;
  },
_L2PRE_distLine() {
    let u, v, s, n2;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
    } while (n2 === 0 || s === 0 || (v[0] * n2 - s * u[0] === 0 && v[1] * n2 - s * u[1] === 0 && v[2] * n2 - s * u[2] === 0));
    const v2 = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
    const num = v2 * n2 - s * s;
    return this.makeMcq('L2-PRE', 2, 'Distance à une droite vectorielle',
      'Calculer la distance associée à une projection orthogonale',
      `Dans $\\mathbb{R}^3$ euclidien canonique, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Calculer le carré de la distance de $v = ${this._L2_tuple(v)}$ à $D$, c'est-à-dire $d(v, D)^2$.`,
      `$d(v, D)^2 = ${this.frac(num, n2)}$`,
      [this.frac(s * s, n2), this.frac(v2 * n2 + s * s, n2), String(v2), this.frac(num, n2 * n2), this.frac(v2 * n2 - s, n2)].map((x) => `$d(v, D)^2 = ${x}$`),
      '$d(v, D) = \\|v - p_D(v)\\|$ où $p_D(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$.',
      'Par Pythagore : $d(v, D)^2 = \\|v\\|^2 - \\frac{\\langle u, v \\rangle^2}{\\|u\\|^2}$.',
      `$\\|v\\|^2 = ${v2}$, $\\langle u, v \\rangle = ${s}$, $\\|u\\|^2 = ${n2}$. Donc $d(v, D)^2 = ${v2} - \\frac{${s * s}}{${n2}} = ${this.frac(num, n2)}$.`
    );
  },
_L2PRE_distPlane() {
    let n, v, s;
    do {
      n = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
      s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
    } while (n.filter((x) => x !== 0).length < 2 || s === 0);
    const n2 = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
    const eq = this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
    return this.makeMcq('L2-PRE', 3, 'Distance à un plan vectoriel',
      'Utiliser un vecteur normal pour calculer une distance',
      `Dans $\\mathbb{R}^3$ euclidien canonique, soit le plan $P : ${eq} = 0$ et $v = ${this._L2_tuple(v)}$. Calculer $d(v, P)^2$.`,
      `$d(v, P)^2 = ${this.frac(s * s, n2)}$`,
      [this.frac(Math.abs(s), n2), this.frac(s * s, n2 * n2), String(s * s), this.frac((v[0] ** 2 + v[1] ** 2 + v[2] ** 2) * n2 - s * s, n2)].map((x) => `$d(v, P)^2 = ${x}$`),
      `$n = ${this._L2_tuple(n)}$ est normal à $P$ : la distance à $P$ est la norme du projeté de $v$ sur $\\mathrm{Vect}(n)$.`,
      '$d(v, P) = \\frac{|\\langle n, v \\rangle|}{\\|n\\|}$.',
      `$\\langle n, v \\rangle = ${s}$ et $\\|n\\|^2 = ${n2}$, donc $d(v, P)^2 = \\frac{\\langle n, v \\rangle^2}{\\|n\\|^2} = ${this.frac(s * s, n2)}$.`
    );
  },
_L2PRE_projPlane() {
    let n, v, s, n2;
    do {
      n = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2]; n2 = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
    } while (n.filter((x) => x !== 0).length < 2 || s === 0);
    const p = v.map((x, i) => x * n2 - s * n[i]);
    const T = (w, d) => `$p(v) = ${this._L23_tup(w.map((x) => this.frac(x, d)))}$`;
    const eq = this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
    return this._L23_mcq('L2-PRE', 3, 'Projection orthogonale sur un plan',
      'Calculer $p_P(v) = v - \\frac{\\langle n, v \\rangle}{\\|n\\|^2} n$',
      `Dans $\\mathbb{R}^3$ euclidien canonique, calculer le projeté orthogonal $p(v)$ de $v = ${this._L2_tuple(v)}$ sur le plan $P : ${eq} = 0$.`,
      T(p, n2),
      [T(n.map((x) => s * x), n2), T(v.map((x, i) => x * n2 + s * n[i]), n2), T(v.map((x, i) => x - s * n[i]), 1), T(p.map((x) => -x), n2)],
      `$n = ${this._L2_tuple(n)}$ est normal à $P$ : $v$ se décompose en sa projection sur $P$ et sa projection sur $\\mathrm{Vect}(n)$.`,
      '$p_P(v) = v - \\frac{\\langle n, v \\rangle}{\\|n\\|^2} n$.',
      `$\\langle n, v \\rangle = ${s}$, $\\|n\\|^2 = ${n2}$, donc $p(v) = ${this._L2_tuple(v)} ${s > 0 ? '-' : '+'} ${this.frac(Math.abs(s), n2)} ${this._L2_tuple(n)} = ${this._L23_tup(p.map((x) => this.frac(x, n2)))}$ ; on vérifie que $p(v)$ satisfait l'équation de $P$.`,
      `(${p.map((x) => this._L23_fin(x, n2)).join(';')})`, 'Saisir les coordonnées de p(v) sous la forme (x;y;z), fractions acceptées (par exemple (1/3;-2;5/3)).'
    );
  },
_L2PRE_lsq() {
    let al, be;
    do { al = this.randInt(-3, 3); be = this.randInt(-2, 2); } while (al === 0 && be === 0);
    const bN = 10 * al + 9 * be, bD = 10;
    const aN = -5 * al - 6 * be, aD = 30;
    const T = (x, y) => `$(a ; b) = ${this._L23_tup([x, y])}$`;
    const f = this.poly([[al, 't^2'], [be, 't^3']]);
    const fin = (n, d) => this._L23_fin(n, d);
    return this._L23_mcq('L2-PRE', 4, 'Meilleure approximation affine en moyenne quadratique',
      'Projeter orthogonalement sur $\\mathbb{R}_1[X]$ (équations normales)',
      `Sur $\\mathcal{C}([0 ; 1])$ muni de $\\langle f, g \\rangle = \\int_0^1 f(t) g(t) \\, dt$, on cherche le projeté orthogonal $p(t) = a + bt$ de $f(t) = ${f}$ sur $\\mathbb{R}_1[X]$. Donner $(a ; b)$.`,
      T(this.frac(aN, aD), this.frac(bN, bD)),
      [T(this.frac(-aN, aD), this.frac(bN, bD)), T(this.frac(4 * al + 3 * be, 12), 0), T(this.frac(aN, aD), this.frac(al + be, 1)), T(this.frac(bN, bD), this.frac(aN, aD))],
      '$f - p$ doit être orthogonal à $1$ et à $t$ : $\\langle f - p, 1 \\rangle = 0$ et $\\langle f - p, t \\rangle = 0$.',
      '$\\int_0^1 t^k \\, dt = \\frac{1}{k + 1}$ : les équations normales forment un système $2 \\times 2$ en $(a, b)$.',
      `Les équations normales s'écrivent $a + \\frac{b}{2} = \\int_0^1 f = ${this.frac(4 * al + 3 * be, 12)}$ et $\\frac{a}{2} + \\frac{b}{3} = \\int_0^1 t f(t) \\, dt = ${this.frac(5 * al + 4 * be, 20)}$. On obtient $b = ${this.frac(bN, bD)}$ et $a = ${this.frac(aN, aD)}$.`,
      `(${fin(aN, aD)};${fin(bN, bD)})`, 'Saisir (a;b), fractions irréductibles acceptées.'
    );
  },
_L2PRE_gramDet() {
    let u, v, w;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    } while (w.every((x) => x === 0));
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const G = [[dot(u, u), dot(u, v)], [dot(u, v), dot(v, v)]];
    const ans = G[0][0] * G[1][1] - G[0][1] ** 2;
    return this.makeMcq('L2-PRE', 4, 'Déterminant de Gram',
      'Relier le déterminant de Gram à l\'aire d\'un parallélogramme',
      `Dans $\\mathbb{R}^3$ euclidien canonique, soit $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Calculer le déterminant de Gram $G(u, v) = \\det \\begin{pmatrix} \\langle u, u \\rangle & \\langle u, v \\rangle \\\\ \\langle v, u \\rangle & \\langle v, v \\rangle \\end{pmatrix}$, carré de l'aire du parallélogramme construit sur $u$ et $v$.`,
      `$G(u, v) = ${ans}$`,
      [G[0][0] * G[1][1] + G[0][1] ** 2, G[0][0] * G[1][1], G[0][0] * G[1][1] - G[0][1], Math.abs(w[0]) + Math.abs(w[1]) + Math.abs(w[2])].map((x) => `$G(u, v) = ${x}$`),
      'Calcule les trois produits scalaires $\\langle u, u \\rangle$, $\\langle u, v \\rangle$ et $\\langle v, v \\rangle$.',
      '$G(u, v) = \\|u\\|^2 \\|v\\|^2 - \\langle u, v \\rangle^2$ ; c\'est aussi $\\|u \\wedge v\\|^2$, où $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$ est le produit vectoriel.',
      `$\\|u\\|^2 = ${G[0][0]}$, $\\|v\\|^2 = ${G[1][1]}$, $\\langle u, v \\rangle = ${G[0][1]}$, donc $G(u, v) = ${G[0][0]} \\times ${G[1][1]} - ${this.paren(G[0][1])}^2 = ${ans}$. Contrôle : $u \\wedge v = ${this._L2_tuple(w)}$ et $\\|u \\wedge v\\|^2 = ${ans}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-PRE"] = "a38f78";
