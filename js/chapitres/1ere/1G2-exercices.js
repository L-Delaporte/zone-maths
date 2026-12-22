// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xpi(k) {
    const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
    if (!m) return null;
    if (m[2] === '0') return '0';
    return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
  },
_1re_rad(n) {
    let k = 1;
    let m = n;
    for (let d = 2; d * d <= m; d++) {
      while (m % (d * d) === 0) { m /= d * d; k *= d; }
    }
    return [k, m];
  },
_1re_sqrt(n) {
    if (n === 0) return '0';
    const [k, m] = this._1re_rad(n);
    if (m === 1) return String(k);
    return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
  },
_1re_radFrac(num, den, r = 1) {
    if (num === 0) return '0';
    const [k, m] = this._1re_rad(r);
    num *= k;
    if (den < 0) { num = -num; den = -den; }
    const g = this.gcd(num, den);
    num /= g;
    den /= g;
    const sgn = num < 0 ? '-' : '';
    const a = Math.abs(num);
    const top = m === 1 ? String(a) : (a === 1 ? '' : a) + `\\sqrt{${m}}`;
    return den === 1 ? sgn + top : `${sgn}\\frac{${top}}{${den}}`;
  },
_1re_pi(p, d) {
    if (p === 0) return '0';
    if (d < 0) { p = -p; d = -d; }
    const g = this.gcd(p, d);
    p /= g;
    d /= g;
    const sgn = p < 0 ? '-' : '';
    const a = Math.abs(p);
    const top = (a === 1 ? '' : a) + '\\pi';
    return d === 1 ? sgn + top : `${sgn}\\frac{${top}}{${d}}`;
  },
_1re_pz(v) {
    return v <= 0 ? `(${v})` : String(v);
  },
_xTri3() {
    let a; let b; let c;
    do { a = this.randInt(2, 12); b = this.randInt(2, 12); c = this.randInt(2, 12); }
    while (a >= b + c || b >= a + c || c >= a + b || (a === b && b === c));
    return [a, b, c];
  },
_x1G2col() {
    const a = this.randInt(2, 12);
    let c = this.randInt(2, 12);
    const same = Math.random() < 0.5;
    if (same) while (c === a) c = this.randInt(2, 12);
    const u = Math.random() < 0.6 ? 'AB' : 'BA';
    const sg = (same ? 1 : -1) * (u === 'AB' ? 1 : -1);
    const pos = same ? 'le point $C$ appartient à la demi-droite $[AB)$' : 'le point $A$ appartient au segment $[BC]$';
    const sens = sg > 0 ? 'de même sens' : 'de sens contraires';
    return this.makeExact('1G2', 1, 'Produit scalaire de vecteurs colinéaires',
      'Calculer le produit scalaire de deux vecteurs colinéaires',
      `Les points $A$, $B$ et $C$ sont alignés, avec $AB = ${a}$ et $AC = ${c}$ ; de plus, ${pos}. Calculer $\\overrightarrow{${u}} \\cdot \\overrightarrow{AC}$.`,
      String(sg * a * c),
      'Pour deux vecteurs colinéaires, $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\|$ s\'ils sont de même sens et $\\vec{u} \\cdot \\vec{v} = -\\|\\vec{u}\\| \\times \\|\\vec{v}\\|$ s\'ils sont de sens contraires.',
      `Fais une figure : les vecteurs $\\overrightarrow{${u}}$ et $\\overrightarrow{AC}$ sont ${sens}.`,
      `${same ? '$C$ est sur la demi-droite $[AB)$, donc $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont de même sens' : '$A$ est entre $B$ et $C$, donc $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont de sens contraires'}${u === 'BA' ? `. Comme $\\overrightarrow{BA} = -\\overrightarrow{AB}$, les vecteurs $\\overrightarrow{BA}$ et $\\overrightarrow{AC}$ sont ${sens}` : ''}. Ainsi $\\overrightarrow{${u}} \\cdot \\overrightarrow{AC} = ${sg < 0 ? '-' : ''}${u === 'BA' ? 'BA' : 'AB'} \\times AC = ${sg < 0 ? '-' : ''}${a} \\times ${c} = ${sg * a * c}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1G2pol() {
    const [a, b, c] = this._xTri3();
    const L = { AB: c, AC: b, BC: a };
    const len = (X, Y) => L[[X, Y].sort().join('')];
    const [S, P, Q] = this.randChoice([['A', 'B', 'C'], ['B', 'A', 'C'], ['C', 'A', 'B']]);
    const sp = len(S, P); const sq = len(S, Q); const pq = len(P, Q);
    const num = sp * sp + sq * sq - pq * pq;
    const v = `\\overrightarrow{${S}${P}} \\cdot \\overrightarrow{${S}${Q}}`;
    return this.makeExact('1G2', 2, 'Produit scalaire à partir des longueurs',
      'Calculer un produit scalaire à partir des trois longueurs d\'un triangle',
      `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Calculer $${v}$.`,
      this._xf(num, 2),
      `Comme $\\overrightarrow{${Q}${P}} = \\overrightarrow{${S}${P}} - \\overrightarrow{${S}${Q}}$, on a $${v} = \\dfrac{1}{2}\\left(${S}${P}^2 + ${S}${Q}^2 - ${P}${Q}^2\\right)$.`,
      `Ici $${S}${P}^2 = ${sp * sp}$, $${S}${Q}^2 = ${sq * sq}$ et $${P}${Q}^2 = ${pq * pq}$.`,
      `$${v} = \\dfrac{1}{2}\\left(${S}${P}^2 + ${S}${Q}^2 - ${P}${Q}^2\\right) = \\dfrac{1}{2}\\left(${sp * sp} + ${sq * sq} - ${pq * pq}\\right) = ${num === 0 ? '0' : `${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{2}${num % 2 === 0 ? ` = ${num / 2}` : ''}`}$.`,
      { instruction: this._XQ });
  },
_1G1_exact(v) {
    const table = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT2 / 2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1']];
    for (const [x, s] of table) {
      if (Math.abs(Math.abs(v) - x) < 1e-9) return (v < 0 && x !== 0 ? '-' : '') + s;
    }
    return null;
  },
gen_1G2(tier) {
    const xq = this._lyX('1G2', tier, [2, 2, 4, 4][tier - 1]);
    if (xq) return xq;
    const V = (x, y) => `(${x} ; ${y})`;
    if (tier === 1) {
      if (this.randInt(0, 1) === 0) {
        const x1 = this.randNonZero(-6, 6); const y1 = this.randInt(-6, 6);
        const x2 = this.randInt(-6, 6); const y2 = this.randNonZero(-6, 6);
        const dot = x1 * x2 + y1 * y2;
        return this.makeMcq('1G2', 1, 'Produit scalaire en repère orthonormé',
          "Calculer $\\vec{u} \\cdot \\vec{v} = xx' + yy'$",
          `Dans un repère orthonormé, on donne $\\vec{u}${V(x1, y1)}$ et $\\vec{v}${V(x2, y2)}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
          [`$\\vec{u} \\cdot \\vec{v} = ${x1 * y2 - y1 * x2}$`, `$\\vec{u} \\cdot \\vec{v} = ${x1 * y1 + x2 * y2}$`, `$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${x1 * x2 - y1 * y2}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot + 1}$`],
          "Dans un repère orthonormé : $\\vec{u} \\cdot \\vec{v} = xx' + yy'$.",
          `Calcule $${this.paren(x1)} \\times ${this.paren(x2)} + ${this._1re_pz(y1)} \\times ${this.paren(y2)}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${this.paren(x1)} \\times ${this.paren(x2)} + ${this._1re_pz(y1)} \\times ${this.paren(y2)} = ${x1 * x2} + ${this._1re_pz(y1 * y2)} = ${dot}$.`
        );
      }
      const A = [this.randInt(-5, 5), this.randInt(-5, 5)];
      const B = [this.randInt(-5, 5), this.randInt(-5, 5)];
      const C = [this.randInt(-5, 5), this.randInt(-5, 5)];
      if (B[0] === A[0] && B[1] === A[1]) B[0] += 2;
      if (C[0] === A[0] && C[1] === A[1]) C[1] += 3;
      const u = [B[0] - A[0], B[1] - A[1]];
      const v = [C[0] - A[0], C[1] - A[1]];
      const dot = u[0] * v[0] + u[1] * v[1];
      return this.makeMcq('1G2', 1, 'Produit scalaire à partir de points',
        "Calculer les coordonnées des vecteurs puis $xx' + yy'$",
        `Dans un repère orthonormé, on donne $A${V(A[0], A[1])}$, $B${V(B[0], B[1])}$ et $C${V(C[0], C[1])}$. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
        `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${dot}$`,
        [(B[0] + A[0]) * (C[0] + A[0]) + (B[1] + A[1]) * (C[1] + A[1]), -dot, u[0] * v[1] - u[1] * v[0], B[0] * C[0] + B[1] * C[1], dot + 2].map((w) => `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${w}$`),
        "$\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$.",
        `$\\overrightarrow{AB}${V(u[0], u[1])}$ et $\\overrightarrow{AC}${V(v[0], v[1])}$.`,
        `$\\overrightarrow{AB}${V(u[0], u[1])}$, $\\overrightarrow{AC}${V(v[0], v[1])}$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${this.paren(u[0])} \\times ${this.paren(v[0])} + ${this._1re_pz(u[1])} \\times ${this.paren(v[1])} = ${dot}$.`
      );
    }
    if (tier === 2) {
      if (this.randInt(0, 1) === 0) {
        const a = this.randInt(2, 9); const b = this.randInt(2, 9);
        const angs = [[1, 3, 1, 2, 1], [2, 3, -1, 2, 1], [1, 4, 1, 2, 2], [3, 4, -1, 2, 2], [1, 6, 1, 2, 3], [5, 6, -1, 2, 3], [1, 2, 0, 1, 1], [0, 1, 1, 1, 1], [1, 1, -1, 1, 1]];
        const [p, d, cn, cd, rr] = this.randChoice(angs);
        const ans = this._1re_radFrac(a * b * cn, cd, rr);
        const theta = p === 0 ? '0' : this._1re_pi(p, d);
        const cosS = cn === 0 ? '0' : this._1re_radFrac(cn, cd, rr);
        return this.makeMcq('1G2', 2, 'Produit scalaire avec normes et angle',
          "Appliquer $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\vec{u}, \\vec{v})$",
          `On donne $\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $(\\vec{u}, \\vec{v}) = ${theta}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${ans}$`,
          [`$\\vec{u} \\cdot \\vec{v} = ${a * b}$`, `$\\vec{u} \\cdot \\vec{v} = ${this._1re_radFrac(-a * b * cn, cd, rr)}$`, `$\\vec{u} \\cdot \\vec{v} = ${this._1re_radFrac(a * b * (cn === 0 ? 1 : cn), cd * 2, rr === 1 ? 3 : 1)}$`, `$\\vec{u} \\cdot \\vec{v} = ${a + b}$`, `$\\vec{u} \\cdot \\vec{v} = ${this._1re_radFrac(a * b, 2, rr === 3 ? 1 : 3)}$`],
          "$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\theta)$.",
          `$\\cos\\left(${theta}\\right) = ${cosS}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${a} \\times ${b} \\times \\cos\\left(${theta}\\right) = ${a * b} \\times ${this.paren(cosS)} = ${ans}$.`
        );
      }
      const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6); const c = this.randNonZero(-6, 6);
      const m = this.frac(-a * b, c);
      return this.makeMcq('1G2', 2, 'Orthogonalité et paramètre',
        "Traduire l'orthogonalité par $\\vec{u} \\cdot \\vec{v} = 0$",
        `Dans un repère orthonormé, on donne $\\vec{u}${V(a, 'm')}$ et $\\vec{v}${V(b, c)}$. Pour quelle valeur de $m$ les vecteurs sont-ils orthogonaux ?`,
        `$m = ${m}$`,
        [`$m = ${this.frac(a * b, c)}$`, `$m = ${this.frac(-a * c, b)}$`, `$m = ${this.frac(-c, a * b)}$`, `$m = ${this.frac(a * c, b)}$`],
        "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
        `$\\vec{u} \\cdot \\vec{v} = ${a} \\times ${this.paren(b)} + m \\times ${this.paren(c)}$.`,
        `$${this._iffChain(`\\vec{u} \\cdot \\vec{v} = ${a * b} ${c > 0 ? '+' : '-'} ${this.coefStr(Math.abs(c), 'm')} = 0`, `${this.coefStr(c, 'm')} = ${-a * b}`, `m = ${m}`)}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const ab = this.randInt(2, 12); const ah = this.randInt(1, 10);
        const same = this.randInt(0, 1) === 1;
        const val = (same ? 1 : -1) * ab * ah;
        return this.makeMcq('1G2', 3, 'Produit scalaire et projection orthogonale',
          "Utiliser $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$",
          `$H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. On sait que $AB = ${ab}$, $AH = ${ah}$ et que ${same ? '$H$ appartient à la demi-droite $[AB)$' : '$A$ est situé entre $H$ et $B$'}. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
          `$${val}$`,
          [`$${-val}$`, `$${ab + ah}$`, `$${ab * ab}$`, `$${ab * ah * 2}$`],
          "Le produit scalaire ne change pas si on remplace $C$ par son projeté orthogonal $H$ sur $(AB)$.",
          `${same ? 'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AH}$ sont de même sens.' : 'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AH}$ sont de sens contraires.'}`,
          `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH} = ${same ? '' : '-'}AB \\times AH = ${val}$.`
        );
      }
      if (fam === 1) {
        const nu = this.randInt(2, 8); const nv = this.randInt(2, 8);
        const dot = this.randInt(-nu * nv + 1, nu * nv - 1);
        const plus = this.randInt(0, 1) === 1;
        const s2 = nu * nu + nv * nv + (plus ? 2 : -2) * dot;
        if (s2 === nu * nu || s2 === nv * nv) return this.gen_1G2(3);
        const target = this.randInt(0, 1) === 1;
        if (target) {
          return this.makeMcq('1G2', 3, 'Norme d\'une somme et produit scalaire',
            `Développer $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2$`,
            `On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\vec{u} \\cdot \\vec{v} = ${dot}$. Calculer $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2$.`,
            `$${s2}$`,
            [`$${nu * nu + nv * nv}$`, `$${nu * nu + nv * nv + (plus ? -2 : 2) * dot}$`, `$${(nu + nv) ** 2}$`, `$${nu * nu + nv * nv + (plus ? 1 : -1) * dot}$`],
            `$\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 ${plus ? '+' : '-'} 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.`,
            `$\\|\\vec{u}\\|^2 = ${nu * nu}$ et $\\|\\vec{v}\\|^2 = ${nv * nv}$.`,
            `$\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = ${nu * nu} ${plus ? '+' : '-'} 2 \\times ${this.paren(dot)} + ${nv * nv} = ${s2}$.`
          );
        }
        return this.makeMcq('1G2', 3, 'Produit scalaire par polarisation',
          "Utiliser $\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right)$",
          `On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = ${s2}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
          [`$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${2 * dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${s2 - nu * nu - nv * nv}$`, `$\\vec{u} \\cdot \\vec{v} = ${s2 - nu - nv}$`],
          `Développe $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2$.`,
          `$\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 ${plus ? '+' : '-'} 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.`,
          `$${s2} = ${nu * nu} ${plus ? '+' : '-'} 2\\vec{u} \\cdot \\vec{v} + ${nv * nv}$, donc $${plus ? '' : '-'}2\\vec{u} \\cdot \\vec{v} = ${s2 - nu * nu - nv * nv}$ et $\\vec{u} \\cdot \\vec{v} = ${dot}$.`
        );
      }
      const nu = this.randInt(1, 5); const nv = this.randInt(1, 5);
      const dMax = Math.min(6, nu * nv); const d = this.randInt(-dMax, dMax);
      const a = this.randNonZero(-3, 3); const b = this.randNonZero(-3, 3); const c = this.randNonZero(-3, 3); const e = this.randNonZero(-3, 3);
      const val = a * c * nu * nu + (a * e + b * c) * d + b * e * nv * nv;
      const L = this.poly([[a, '\\vec{u}'], [b, '\\vec{v}']]);
      const Rr = this.poly([[c, '\\vec{u}'], [e, '\\vec{v}']]);
      return this.makeMcq('1G2', 3, 'Bilinéarité du produit scalaire',
        "Développer un produit scalaire par bilinéarité",
        `On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\vec{u} \\cdot \\vec{v} = ${d}$. Calculer $(${L}) \\cdot (${Rr})$.`,
        `$${val}$`,
        [`$${a * c * nu * nu + b * e * nv * nv}$`, `$${a * c * nu + (a * e + b * c) * d + b * e * nv}$`, `$${a * c * nu * nu + (a * e - b * c) * d + b * e * nv * nv}$`, `$${-val}$`, `$${val + d}$`],
        "Développe comme un produit, avec $\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$ et $\\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u}$.",
        `$(${L}) \\cdot (${Rr}) = ${this.poly([[a * c, '\\|\\vec{u}\\|^2'], [a * e + b * c, '\\,\\vec{u} \\cdot \\vec{v}'], [b * e, '\\|\\vec{v}\\|^2']])}$.`,
        `$(${L}) \\cdot (${Rr}) = ${a * c} \\times ${nu * nu}${a * e + b * c === 0 ? '' : ' ' + this.formatSign(a * e + b * c) + ' \\times ' + this.paren(d)} ${this.formatSign(b * e)} \\times ${nv * nv} = ${val}$.`
      );
    }
    if (this.randInt(0, 1) === 0) {
      const pairs = [[[1, 0], [1, 1], 1, 4], [[1, 0], [0, 1], 1, 2], [[1, 0], [-1, 1], 3, 4], [[2, 1], [1, 3], 1, 4], [[1, 2], [-1, 3], 1, 4], [[3, 1], [1, 2], 1, 4], [[1, 0], [-1, 0], 1, 1], [[2, 1], [-1, 2], 1, 2], [[2, 1], [-3, 1], 3, 4], [[1, 1], [-1, 0], 3, 4], [[1, 1], [1, 0], 1, 4]];
      let [u, v, p, d] = this.randChoice(pairs);
      const ku = this.randInt(1, 3); const kv = this.randInt(1, 3);
      const rot = this.randInt(0, 3);
      const R = (w) => { let [x, y] = w; for (let i = 0; i < rot; i++) [x, y] = [-y, x]; return [x, y]; };
      u = R(u).map((t) => t * ku); v = R(v).map((t) => t * kv);
      if (this.randInt(0, 1)) [u, v] = [v, u];
      const dot = u[0] * v[0] + u[1] * v[1];
      const n2u = u[0] ** 2 + u[1] ** 2; const n2v = v[0] ** 2 + v[1] ** 2;
      const ang = this._1re_pi(p, d);
      return this._xa([this._xf(p, d), 'La mesure s\'écrit $k\\pi$ avec $0 \\le k \\le 1$ : la saisir, par exemple 3π/4 (touche π ou « pi »), ou saisir seulement $k$ (par exemple 3/4).', [this._xpi(this._xf(p, d))]], '1G2', 4, 'Angle entre deux vecteurs',
        "Calculer $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\times \\|\\vec{v}\\|}$",
        `Dans un repère orthonormé, on donne $\\vec{u}${V(u[0], u[1])}$ et $\\vec{v}${V(v[0], v[1])}$. Quelle est la mesure dans $[0 ; \\pi]$ de l'angle géométrique entre $\\vec{u}$ et $\\vec{v}$ ?`,
        `$${ang}$`,
        ['\\frac{\\pi}{4}', '\\frac{\\pi}{2}', '\\frac{3\\pi}{4}', '\\frac{\\pi}{3}', '\\frac{2\\pi}{3}', '\\frac{\\pi}{6}', '\\pi'].filter((s) => s !== ang).map((s) => `$${s}$`),
        "Calcule le produit scalaire et les normes.",
        `$\\vec{u} \\cdot \\vec{v} = ${dot}$, $\\|\\vec{u}\\| = ${this._1re_sqrt(n2u)}$ et $\\|\\vec{v}\\| = ${this._1re_sqrt(n2v)}$.`,
        `$\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\times \\|\\vec{v}\\|} = \\frac{${dot}}{${this._1re_sqrt(n2u)} \\times ${this._1re_sqrt(n2v)}} = ${this._1G1_exact(dot / Math.sqrt(n2u * n2v))}$, donc $\\theta = ${ang}$.`
      );
    }
    const a = this.randInt(2, 9);
    const fig = this.randInt(0, 3);
    if (fig === 0) {
      const asks = [['\\overrightarrow{AB} \\cdot \\overrightarrow{AC}', a * a, 'Le projeté de $C$ sur $(AB)$ est $B$.'], ['\\overrightarrow{AB} \\cdot \\overrightarrow{AD}', 0, 'Les côtés $[AB]$ et $[AD]$ sont perpendiculaires.'], ['\\overrightarrow{AC} \\cdot \\overrightarrow{BD}', 0, 'Les diagonales d\'un carré sont perpendiculaires.'], ['\\overrightarrow{AB} \\cdot \\overrightarrow{CD}', -a * a, '$\\overrightarrow{CD} = -\\overrightarrow{AB}$.'], ['\\overrightarrow{AC} \\cdot \\overrightarrow{AC}', 2 * a * a, '$AC^2 = 2a^2$ (diagonale du carré).']];
      const [e, v, why] = this.randChoice(asks);
      return this.makeMcq('1G2', 4, 'Produit scalaire dans un carré',
        "Choisir la bonne méthode (projection, orthogonalité, colinéarité)",
        `$ABCD$ est un carré de côté $${a}$. Calculer $${e}$.`,
        `$${e} = ${v}$`,
        [a * a, -a * a, 0, 2 * a * a, a, 2 * a].filter((w) => w !== v).map((w) => `$${e} = ${w}$`),
        "Place $A$ à l'origine d'un repère orthonormé, avec $B(" + a + " ; 0)$ et $D(0 ; " + a + ")$.",
        why,
        `Avec $A(0 ; 0)$, $B(${a} ; 0)$, $C(${a} ; ${a})$, $D(0 ; ${a})$ : ${why} Donc $${e} = ${v}$.`
      );
    }
    if (fig === 1) {
      const asks = [['\\overrightarrow{AB} \\cdot \\overrightarrow{AC}', a * a, 2], ['\\overrightarrow{AB} \\cdot \\overrightarrow{BC}', -a * a, 2], ['\\overrightarrow{BA} \\cdot \\overrightarrow{BC}', a * a, 2]];
      const [e, n, dd] = this.randChoice(asks);
      const v = this.frac(n, dd);
      return this.makeMcq('1G2', 4, 'Produit scalaire dans un triangle équilatéral',
        "Utiliser $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\vec{u}, \\vec{v})$",
        `$ABC$ est un triangle équilatéral de côté $${a}$. Calculer $${e}$.`,
        `$${e} = ${v}$`,
        [this.frac(-n, dd), String(a * a), this._1re_radFrac(a * a, 2, 3), '0', this.frac(n, 4)].map((w) => `$${e} = ${w}$`),
        "Les angles d'un triangle équilatéral mesurent $\\frac{\\pi}{3}$.",
        n < 0 ? "Attention : l'angle entre $\\overrightarrow{AB}$ et $\\overrightarrow{BC}$ vaut $\\frac{2\\pi}{3}$ (mets les vecteurs bout à bout depuis la même origine)." : "$\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$.",
        `$${e} = ${a} \\times ${a} \\times \\cos\\left(${n < 0 ? '\\frac{2\\pi}{3}' : '\\frac{\\pi}{3}'}\\right) = ${a * a} \\times ${n < 0 ? '\\left(-\\frac{1}{2}\\right)' : '\\frac{1}{2}'} = ${v}$.`
      );
    }
    let L = this.randInt(2, 9); let l = this.randInt(1, 8);
    if (L === l) L++;
    const asks = [['\\overrightarrow{AB} \\cdot \\overrightarrow{AC}', L * L, `Le projeté de $C$ sur $(AB)$ est $B$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB^2 = ${L * L}$.`], ['\\overrightarrow{AD} \\cdot \\overrightarrow{AC}', l * l, `Le projeté de $C$ sur $(AD)$ est $D$, donc $\\overrightarrow{AD} \\cdot \\overrightarrow{AC} = AD^2 = ${l * l}$.`], ['\\overrightarrow{AC} \\cdot \\overrightarrow{BD}', l * l - L * L, `En repère : $\\overrightarrow{AC}(${L} ; ${l})$ et $\\overrightarrow{BD}(${-L} ; ${l})$, donc $\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = ${-L * L} + ${l * l} = ${l * l - L * L}$.`]];
    const [e, v, sol] = this.randChoice(asks);
    return this.makeMcq('1G2', 4, 'Produit scalaire dans un rectangle',
      "Choisir la bonne méthode (projection ou coordonnées)",
      `$ABCD$ est un rectangle tel que $AB = ${L}$ et $AD = ${l}$. Calculer $${e}$.`,
      `$${e} = ${v}$`,
      [L * L, l * l, L * l, L * L - l * l, L * L + l * l, 0].filter((w) => w !== v).map((w) => `$${e} = ${w}$`),
      "Utilise un projeté orthogonal ou un repère orthonormé d'origine $A$.",
      `Prends $A(0 ; 0)$, $B(${L} ; 0)$, $C(${L} ; ${l})$ et $D(0 ; ${l})$.`,
      sol
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1G2': { 1: ['_x1G2col'], 2: ['_x1G2pol'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1G2() {
      const a = rnd(2, 7), b = rnd(1, 6), c = rnd(2, 7), d = rnd(1, 6);
      return {
        type: 'relations', sujet: 'produit scalaire en coordonnées', intro: `Dans un repère orthonormé, $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur produit scalaire.`, fausse: 2, v: { S: a * c - b * d },
        lignes: [[`${a} \\times ${c} + (-${b}) \\times ${d}`], [`${a * c} + ${b * d}`], [`${a * c + b * d}`]].map(([e]) => ({ t: `$\\vec{u} \\cdot \\vec{v} = ${e}$`, c: `S = ${e}` })),
        pourquoi: `$(-${b}) \\times ${d} = -${b * d}$ : le produit de deux nombres de signes contraires est négatif.`,
        correction: `$\\vec{u} \\cdot \\vec{v} = ${a * c} - ${b * d} = ${a * c - b * d}$${a * c === b * d ? ' : les vecteurs sont orthogonaux' : ''}.`,
        demande: 'Combien vaut $\\vec{u} \\cdot \\vec{v}$ ?', reponse: a * c - b * d, cible: 'S',
        indice: 'Refais chaque produit en faisant attention à son signe.', indice2: '$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$, avec les signes des coordonnées.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const arrow = (x1, y1, x2, y2, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 11 * Math.cos(a + t))},${R(y2 - 11 * Math.sin(a + t))}`;
    return `${L(x1, y1, x2, y2, { c, w: 2.6 })}<polygon points="${R(x2)},${R(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
const plane = (xmin, xmax, ymin, ymax, u, origine = '0') => {
    const X = (x) => 16 + (x - xmin) * u, Y = (y) => 12 + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
    body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
    body += T(X(0) - 8, Y(0) + 15, origine, { s: 12 }) + T(X(1), Y(0) + 15, '1', { s: 12 }) + T(X(0) - 9, Y(1) + 4, '1', { s: 12 });
    return { X, Y, body, w: 32 + (xmax - xmin) * u, h: 24 + (ymax - ymin) * u };
  };
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1G2(tier) {
      if (tier > 3) return null;
      const horizontal = tier === 1;
      const u = horizontal ? [rnd(2, 5), 0] : [rnd(1, 5), rnd(-2, 3, [0])], v = [rnd(-3, 5, [0]), rnd(1, 4)];
      if (u[0] * v[1] === u[1] * v[0]) return this.schema_1G2(tier);
      const { X, Y, body, w, h } = plane(-4, 6, -3, 5, 26, 'A'), s = u[0] * v[0] + u[1] * v[1];
      const lab = ([x, y], n) => { const l = Math.hypot(x, y); return T(X(x + 0.45 * x / l) + 4, Y(y + 0.45 * y / l) + (y ? 5 : -7), n); };
      const fig = svg(w, h, `Repère orthonormé quadrillé. A(0 ; 0), B(${u.join(' ; ')}), C(${v.join(' ; ')}). Vecteurs AB et AC.`, body + arrow(X(0), Y(0), X(u[0]), Y(u[1]), BLUE) + arrow(X(0), Y(0), X(v[0]), Y(v[1]), RED) + lab(u, 'B') + lab(v, 'C'));
      return exo({
        title: horizontal ? 'Produit scalaire par projection sur un quadrillage' : 'Produit scalaire lu sur un quadrillage', skill: 'Calculer un produit scalaire à partir d\'une figure',
        statement: `${fig}Le repère est orthonormé et les points sont sur des nœuds du quadrillage. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`, answer: String(s),
        hint1: horizontal ? 'Projette $C$ sur la droite $(AB)$ : où tombe le projeté $H$ ?' : 'Lis les coordonnées des deux vecteurs.', hint2: horizontal ? '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$ : le signe dépend du sens des deux vecteurs.' : 'Dans un repère orthonormé, $\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.',
        solution: horizontal ? `Le projeté orthogonal de $C$ sur $(AB)$ est $H(${v[0]} ; 0)$, et $\\overrightarrow{AH}$ est ${v[0] > 0 ? 'de même sens que' : 'de sens contraire à'} $\\overrightarrow{AB}$.\n\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${v[0] < 0 ? '-' : ''}${u[0]} \\times ${Math.abs(v[0])} = ${s}$.`
          : `On lit $\\overrightarrow{AB}(${u.join(' ; ')})$ et $\\overrightarrow{AC}(${v.join(' ; ')})$.\n\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${u[0]} \\times ${v[0] < 0 ? `(${v[0]})` : v[0]} + ${u[1] < 0 ? `(${u[1]})` : u[1]} \\times ${v[1]} = ${s}$.${s === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1G2"] = "d1ac43";
