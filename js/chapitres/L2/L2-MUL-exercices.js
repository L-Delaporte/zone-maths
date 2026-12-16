// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_MUL(tier) {
    const more = this._L23_more('L2MUL', tier);
    if (more) return more;
    if (tier === 1) {
      let a, b, p, q;
      do { a = this.randInt(1, 3); b = this.randInt(1, 3); p = this.randInt(0, 3); q = this.randInt(0, 3); } while (p + q === 0);
      const integ = [p ? this.pow('x', p) : '', q ? this.pow('y', q) : ''].filter(Boolean).join(' ');
      const num = a ** (p + 1) * b ** (q + 1), den = (p + 1) * (q + 1);
      const ans = this.frac(num, den);
      return this.makeMcq('L2-MUL', 1, 'Théorème de Fubini sur un rectangle',
        'Séparer les variables dans une intégrale double',
        `Calculer $I = \\iint_{[0 ; ${a}] \\times [0 ; ${b}]} ${integ} \\, dx \\, dy$.`,
        `$I = ${ans}$`,
        [this.frac(num, (p + 2) * (q + 2)), this.frac(a ** p * b ** q, 1), this.frac(num, p + q + 2), this.frac(a ** (p + 1) * b ** (q + 1), 1), this.frac(num, 2 * den)].map((x) => `$I = ${x}$`),
        'Fubini : l\'intégrande est un produit $f(x)g(y)$, l\'intégrale double est le produit des intégrales simples.',
        '$\\int_0^{c} t^k \\, dt = \\frac{c^{k+1}}{k + 1}$.',
        `$I = \\left(\\int_0^{${a}} ${p ? this.pow('x', p) : '1'} \\, dx\\right)\\left(\\int_0^{${b}} ${q ? this.pow('y', q) : '1'} \\, dy\\right) = ${this.frac(a ** (p + 1), p + 1)} \\times ${this.frac(b ** (q + 1), q + 1)} = ${ans}$.`
      );
    }
    if (tier === 2) {
      let c, d;
      do { c = this.randInt(-3, 4); d = this.randInt(-3, 4); } while (c === 0 || d === 0 || 2 * c + d === 0);
      const a = this.randInt(1, 4);
      const ans = this.frac((2 * c + d) * a ** 3, 6);
      return this.makeMcq('L2-MUL', 2, 'Intégrale double sur un triangle',
        'Appliquer Fubini sur un domaine non rectangulaire',
        `Calculer $I = \\iint_{T} (${this.poly([[c, 'x'], [d, 'y']])}) \\, dx \\, dy$ où $T = \\{(x, y) \\in \\mathbb{R}^2 : 0 \\leq y \\leq x \\leq ${a}\\}$.`,
        `$I = ${ans}$`,
        [this.frac((c + d) * a ** 3, 3), this.frac((2 * c + d) * a ** 3, 3), this.frac((c + d) * a ** 3, 2), this.frac((2 * c + d) * a ** 2, 4), this.frac((c + 2 * d) * a ** 3, 6)].map((x) => `$I = ${x}$`),
        `Pour $x \\in [0 ; ${a}]$ fixé, $y$ varie dans $[0 ; x]$.`,
        `$I = \\int_0^{${a}} \\left(\\int_0^{x} (${this.poly([[c, 'x'], [d, 'y']])}) \\, dy\\right) dx$.`,
        `$\\int_0^{x} (${this.poly([[c, 'x'], [d, 'y']])}) \\, dy = ${this.poly([[this.frac(2 * c + d, 2), 'x^2']])}$, puis $I = \\int_0^{${a}} ${this.poly([[this.frac(2 * c + d, 2), 'x^2']])} \\, dx = ${ans}$.`
      );
    }
    if (tier === 3) {
      const k = this.randInt(0, 2);
      const ann = Math.random() < 0.4;
      const R2 = this.randInt(1, 3), R1 = ann ? this.randInt(1, R2 - 1 || 1) : 0;
      if (ann && R1 >= R2) return this.generateL2_MUL(3);
      const e = 2 * k + 2;
      const num = R2 ** e - R1 ** e;
      const ans = this._L2_piCoef(num, k + 1);
      const integ = k === 0 ? '1' : k === 1 ? '(x^2 + y^2)' : '(x^2 + y^2)^2';
      const dom = ann ? `D = \\{(x, y) : ${R1 * R1} \\leq x^2 + y^2 \\leq ${R2 * R2}\\}` : `D = \\{(x, y) : x^2 + y^2 \\leq ${R2 * R2}\\}`;
      return this.makeMcq('L2-MUL', 3, 'Passage en coordonnées polaires',
        'Utiliser $dx \\, dy = r \\, dr \\, d\\theta$',
        `Calculer $I = \\iint_{D} ${integ} \\, dx \\, dy$ où $${dom}$.`,
        `$I = ${ans}$`,
        [this._L2_piCoef(2 * (R2 ** (e - 1) - R1 ** (e - 1)), e - 1), this._L2_piCoef(2 * num, k + 1), this._L2_piCoef(num, 2 * (k + 1)), this._L2_piCoef(num + 1, k + 1), this._L2_piCoef(4 * num, k + 1), this.frac(num, k + 1)].map((x) => `$I = ${x}$`),
        'En polaires : $x^2 + y^2 = r^2$ et $dx \\, dy = r \\, dr \\, d\\theta$.',
        `$I = \\int_0^{2\\pi} \\int_{${R1}}^{${R2}} r^{${2 * k}} \\cdot r \\, dr \\, d\\theta$.`.replace('r^{0} \\cdot ', '').replace('r^{2} \\cdot r', 'r^2 \\cdot r'),
        `$I = 2\\pi \\int_{${R1}}^{${R2}} ${this.pow('r', 2 * k + 1)} \\, dr = 2\\pi \\left[\\frac{r^{${e}}}{${e}}\\right]_{${R1}}^{${R2}} = ${ans}$.`.replace('r^{2}}', 'r^2}')
      );
    }
    let a, b, c, d, det;
    do { a = this.randInt(-3, 3); b = this.randInt(-3, 3); c = this.randInt(-3, 3); d = this.randInt(-3, 3); det = a * d - b * c; } while (det === 0 || [a, b, c, d].filter((x) => x === 0).length > 1 || (a === 0 && b === 0) || (c === 0 && d === 0));
    const m = this.randInt(1, 4), n = this.randInt(1, 4);
    const fam = this.randChoice(['aire', 'int']);
    const U = this.poly([[a, 'x'], [b, 'y']]), Vv = this.poly([[c, 'x'], [d, 'y']]);
    const ad = Math.abs(det);
    const val = fam === 'aire' ? this.frac(m * n, ad) : this.frac(m * m * n, 2 * ad);
    const lab = fam === 'aire' ? '\\mathcal{A}(D)' : `\\iint_D (${U}) \\, dx \\, dy`;
    return this.makeMcq('L2-MUL', 4, 'Changement de variables affine',
      'Utiliser le jacobien d\'un changement de variables linéaire',
      `Soit $D = \\{(x, y) : 0 \\leq ${U} \\leq ${m}, \\ 0 \\leq ${Vv} \\leq ${n}\\}$. Calculer $${lab}$ à l'aide du changement de variables $u = ${U}$, $v = ${Vv}$.`,
      `$${lab} = ${val}$`,
      (fam === 'aire' ? [this.frac(m * n * ad, 1), this.frac(m * n, 1), this.frac(m * n, ad * 2), this.frac(m + n, ad), this.frac(m * n + 1, ad), this.frac(2 * m * n, ad)] : [this.frac(m * m * n * ad, 2), this.frac(m * m * n, 2), this.frac(m * n, 2 * ad), this.frac(m * m * n, ad), this.frac(m * n * n, 2 * ad), this.frac(m * m * n + 1, 2 * ad), this.frac(m * m * n, 4 * ad)]).map((x) => `$${lab} = ${x}$`),
      `Le jacobien de $(x, y) \\mapsto (u, v)$ vaut $J = \\det${this._L2_pm([[a, b], [c, d]])} = ${det}$.`,
      '$du \\, dv = |J| \\, dx \\, dy$, donc $dx \\, dy = \\frac{du \\, dv}{|J|}$.',
      `$|J| = ${ad}$ et le domaine devient le rectangle $[0 ; ${m}] \\times [0 ; ${n}]$ en $(u, v)$. ${fam === 'aire' ? `$\\mathcal{A}(D) = ${ad === 1 ? '' : `\\frac{1}{${ad}}`}\\iint_{[0 ; ${m}] \\times [0 ; ${n}]} du \\, dv` : `$\\iint_D u \\, dx \\, dy = ${ad === 1 ? '' : `\\frac{1}{${ad}}`}\\int_0^{${m}} u \\, du \\int_0^{${n}} dv`} = ${val}$.`
    );
  },
_L2_piCoef(n, d) {
    const g = this.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return n === 1 ? '\\pi' : `${n}\\pi`;
    return `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`;
  },
_L2MUL_fams(tier) {
    return {
      1: [this._L2MUL_rectLin, this._L2MUL_area],
      2: [this._L2MUL_swap, this._L2MUL_parab],
      3: [this._L2MUL_centroid, this._L2MUL_shell, this._L2MUL_tri],
      4: [this._L2MUL_moment, this._L2MUL_gauss2]
    }[tier];
  },
_L2MUL_rectLin() {
    const a = this.randInt(1, 4), b = this.randInt(1, 4), al = this.randNonZero(-4, 4), be = this.randNonZero(-4, 4);
    const num = al * a * a * b + be * a * b * b;
    const ans = this.frac(num, 2);
    return this.makeMcq('L2-MUL', 1, 'Intégrale double d\'une fonction affine sur un rectangle',
      'Appliquer le théorème de Fubini sur un rectangle',
      `Calculer $I = \\iint_{[0 ; ${a}] \\times [0 ; ${b}]} (${this.poly([[al, 'x'], [be, 'y']])}) \\, dx \\, dy$.`,
      `$I = ${ans}$`,
      [this.frac(al * a * a + be * b * b, 2), this.frac(al * a + be * b, 1), String(num), this.frac(al * a * a * b + be * a * b * b, 4)].map((x) => `$I = ${x}$`),
      'Par linéarité, sépare l\'intégrale de $x$ et celle de $y$.',
      `$\\iint_{[0 ; ${a}] \\times [0 ; ${b}]} x \\, dx \\, dy = \\left(\\int_0^{${a}} x \\, dx\\right) \\times ${b}$.`,
      `$I = ${this.paren(al)} \\times ${this.frac(a * a, 2)} \\times ${b} + ${this.paren(be)} \\times ${a} \\times ${this.frac(b * b, 2)} = ${ans}$.`
    );
  },
_L2MUL_area() {
    const k = this.randInt(1, 5);
    const ans = this.frac(k ** 3, 6);
    return this.makeMcq('L2-MUL', 1, 'Aire d\'un domaine plan',
      'Calculer une aire comme intégrale double $\\iint_D dx \\, dy$',
      `Calculer l'aire du domaine $D = \\{(x, y) \\in \\mathbb{R}^2 : x^2 \\leq y \\leq ${this.coefStr(k, 'x')}\\}$.`,
      `$\\mathcal{A}(D) = ${ans}$`,
      [this.frac(k ** 3, 3), this.frac(k ** 3, 2), this.frac(k ** 2, 6), this.frac(k ** 3, 12)].map((x) => `$\\mathcal{A}(D) = ${x}$`),
      `Les deux courbes se coupent en $x = 0$ et $x = ${k}$.`,
      `$\\mathcal{A}(D) = \\int_0^{${k}} \\left(\\int_{x^2}^{${this.coefStr(k, 'x')}} dy\\right) dx$.`,
      `$\\mathcal{A}(D) = \\int_0^{${k}} (${this.poly([[k, 'x'], [-1, 'x^2']])}) \\, dx = ${this.frac(k ** 3, 2)} - ${this.frac(k ** 3, 3)} = ${ans}$.`
    );
  },
_L2MUL_swap() {
    const a = this.randInt(2, 3), n = this.randInt(0, 3), c = this.randInt(1, 6);
    const ans = this.frac(c * a ** (n + 2), n + 2);
    const fx = n === 0 ? String(c) : this.coefStr(c, n === 1 ? 'x' : `x^${n}`);
    return this.makeMcq('L2-MUL', 2, 'Inversion de l\'ordre d\'intégration',
      'Réécrire le domaine pour intervertir les intégrales (Fubini)',
      `Calculer $I = \\int_0^${a} \\left(\\int_y^${a} ${fx} \\, dx\\right) dy$ en intervertissant l'ordre d'intégration.`,
      `$I = ${ans}$`,
      [this.frac(c * a ** (n + 1), n + 1), this.frac(c * a ** (n + 2), (n + 1) * (n + 2)), this.frac(c * a ** (n + 2), n + 1), this.frac(c * a ** (n + 1), n + 2)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
      `Le domaine est $\\{(x, y) : 0 \\leq y \\leq x \\leq ${a}\\}$ : décris-le avec $x$ à l'extérieur.`,
      `Pour $x \\in [0 ; ${a}]$ fixé, $y$ varie de $0$ à $x$ : l'intégrale intérieure en $y$ vaut $x \\times ${fx}$.`,
      `$I = \\int_0^{${a}} \\left(\\int_0^{x} dy\\right) ${fx} \\, dx = \\int_0^{${a}} ${this.coefStr(c, this.pow('x', n + 1))} \\, dx = ${ans}$.`
    );
  },
_L2MUL_parab() {
    const R = this.randInt(1, 3), h = this.randInt(1, 6);
    const al = this.frac(h * R * R, 2);
    return this._L23_mcq('L2-MUL', 2, 'Volume sous un paraboloïde',
      'Calculer un volume en coordonnées polaires',
      `Calculer le volume $V$ du solide $\\{(x, y, z) : x^2 + y^2 \\leq ${R * R}, \\ 0 \\leq z \\leq ${h}\\left(1 - \\frac{x^2 + y^2}{${R * R}}\\right)\\}$. On écrit $V = \\alpha\\pi$ ; donner $\\alpha$.`.replace('\\frac{x^2 + y^2}{1}', '(x^2 + y^2)'),
      `$\\alpha = ${al}$`,
      [this.frac(h * R * R, 1), this.frac(h * R * R, 4), this.frac(h * R * R, 3), this.frac(h * R, 2)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
      `$V = \\iint_{x^2 + y^2 \\leq ${R * R}} ${h}\\left(1 - \\frac{x^2 + y^2}{${R * R}}\\right) dx \\, dy$ ; passe en polaires.`.replace('\\frac{x^2 + y^2}{1}', '(x^2 + y^2)'),
      '$dx \\, dy = r \\, dr \\, d\\theta$.',
      `$V = 2\\pi \\int_0^{${R}} ${h}\\left(1 - \\frac{r^2}{${R * R}}\\right) r \\, dr = 2\\pi \\times ${h} \\times \\left(${this.frac(R * R, 2)} - ${this.frac(R * R, 4)}\\right) = ${al === '1' ? '' : al}\\pi$, donc $\\alpha = ${al}$.`.replace('\\frac{r^2}{1}', 'r^2')
    );
  },
_L2MUL_centroid() {
    const n = this.randInt(1, 3), k = this.randInt(1, 4), a = this.randInt(1, 4);
    const xg = this.frac((n + 1) * a, n + 2);
    const ygN = k * a ** n * (n + 1), ygD = 2 * (2 * n + 1);
    const yg = this.frac(ygN, ygD);
    const T = (u, v) => `$(x_G ; y_G) = ${this._L23_tup([u, v])}$`;
    const fx = this.coefStr(k, this.pow('x', n));
    return this._L23_mcq('L2-MUL', 3, 'Centre de gravité d\'une plaque homogène',
      'Calculer un centre de gravité par intégrales doubles',
      `Déterminer le centre de gravité $G = (x_G, y_G)$ de la plaque homogène $D = \\{(x, y) : 0 \\leq x \\leq ${a}, \\ 0 \\leq y \\leq ${fx}\\}$. Donner $(x_G ; y_G)$.`,
      T(xg, yg),
      [T(this.frac(a, 2), yg), T(xg, this.frac(ygN, 2 * ygD)), T(yg, xg), T(this.frac(a * (n + 1), n + 2), this.frac(k * a ** n, 2))].filter((x) => x !== T(xg, yg)),
      '$x_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D x \\, dx \\, dy$ et $y_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D y \\, dx \\, dy$.',
      `$\\mathcal{A}(D) = \\int_0^{${a}} ${fx} \\, dx$ ; pour $y_G$, l'intégrale intérieure $\\int_0^{${fx}} y \\, dy$ vaut $\\frac{(${fx})^2}{2}$.`,
      `$\\mathcal{A}(D) = ${this.frac(k * a ** (n + 1), n + 1)}$, $\\iint_D x = ${this.frac(k * a ** (n + 2), n + 2)}$, $\\iint_D y = ${this.frac(k * k * a ** (2 * n + 1), 2 * (2 * n + 1))}$. Donc $x_G = ${xg}$ et $y_G = ${yg}$.`,
      `(${this._L23_fin((n + 1) * a, n + 2)};${this._L23_fin(ygN, ygD)})`, 'Saisir (xG;yG), fractions acceptées.'
    );
  },
_L2MUL_shell() {
    const R1 = this.randInt(0, 3), R2 = R1 + this.randInt(1, 3);
    const al = this.frac(4 * (R2 ** 3 - R1 ** 3), 3);
    return this._L23_mcq('L2-MUL', 3, 'Volume en coordonnées sphériques',
      'Utiliser $dx \\, dy \\, dz = r^2 \\sin\\varphi \\, dr \\, d\\varphi \\, d\\theta$',
      `Calculer le volume $V$ de ${R1 === 0 ? `la boule $\\{x^2 + y^2 + z^2 \\leq ${R2 * R2}\\}$` : `la coquille $\\{${R1 * R1} \\leq x^2 + y^2 + z^2 \\leq ${R2 * R2}\\}$`} par un passage en coordonnées sphériques. On écrit $V = \\alpha\\pi$ ; donner $\\alpha$.`,
      `$\\alpha = ${al}$`,
      [this.frac(4 * (R2 ** 2 - R1 ** 2), 3), this.frac(2 * (R2 ** 3 - R1 ** 3), 3), this.frac(4 * (R2 - R1) ** 3, 3), this.frac(R2 ** 3 - R1 ** 3, 3)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
      'En sphériques, le jacobien vaut $r^2 \\sin\\varphi$ avec $\\varphi \\in [0 ; \\pi]$ et $\\theta \\in [0 ; 2\\pi]$.',
      '$\\int_0^{\\pi} \\sin\\varphi \\, d\\varphi = 2$.',
      `$V = \\int_0^{2\\pi} \\int_0^{\\pi} \\int_{${R1}}^{${R2}} r^2 \\sin\\varphi \\, dr \\, d\\varphi \\, d\\theta = 2\\pi \\times 2 \\times \\frac{${R2 ** 3} - ${R1 ** 3}}{3} = ${al}\\pi$.`.replace(' - 0}{3}', '}{3}')
    );
  },
_L2MUL_tri() {
    const n = this.randInt(1, 2), k = this.randInt(1, 3), d = this.randInt(1, 3), a = this.randInt(1, 3);
    const An = k * a ** (n + 1) + d * a * (n + 1);
    const xN = (2 * k * a ** (n + 2) + d * a * a * (n + 2)) * (n + 1), xD = 2 * (n + 2) * An;
    const yN = k * k * a ** (2 * n + 1) * (n + 1) + 2 * k * d * a ** (n + 1) * (2 * n + 1) + d * d * a * (2 * n + 1) * (n + 1);
    const yD = 2 * (2 * n + 1) * An;
    const xg = this.frac(xN, xD), yg = this.frac(yN, yD);
    const T = (u, v) => `$(x_G ; y_G) = ${this._L23_tup([u, v])}$`;
    const gx = `${this.coefStr(k, this.pow('x', n))} + ${d}`;
    const good = T(xg, yg);
    const distr = [T(this.frac(a, 2), yg), T(xg, this.frac(yN, 2 * yD)), T(yg, xg), T(this.frac((n + 1) * a, n + 2), yg), T(xg, this.frac(k * a ** n + d, 2))];
    return this._L23_mcq('L2-MUL', 3, 'Centre de gravité d\'une plaque homogène',
      'Calculer un centre de gravité par intégrales doubles',
      `Déterminer le centre de gravité $G = (x_G, y_G)$ de la plaque homogène $D = \\{(x, y) : 0 \\leq x \\leq ${a}, \\ 0 \\leq y \\leq ${gx}\\}$. Donner $(x_G ; y_G)$.`,
      good,
      [...new Set(distr)].filter((x) => x !== good),
      '$x_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D x \\, dx \\, dy$ et $y_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D y \\, dx \\, dy$.',
      `L'intégrale intérieure $\\int_0^{${gx}} y \\, dy$ vaut $\\frac{(${gx})^2}{2}$ : développe ce carré avant d'intégrer en $x$.`,
      `$\\mathcal{A}(D) = \\int_0^{${a}} (${gx}) \\, dx = ${this.frac(An, n + 1)}$, $\\iint_D x = ${this.frac(2 * k * a ** (n + 2) + d * a * a * (n + 2), 2 * (n + 2))}$, $\\iint_D y = ${this.frac(yN, 2 * (2 * n + 1) * (n + 1))}$. Donc $x_G = ${xg}$ et $y_G = ${yg}$.`,
      `(${this._L23_fin(xN, xD)};${this._L23_fin(yN, yD)})`, 'Saisir (xG;yG), fractions acceptées.'
    );
  },
_L2MUL_moment() {
    const R = this.randInt(1, 3), a = this.randInt(1, 4), b = this.randInt(0, 4);
    const al = this.frac((a + b) * R ** 4, 4);
    const f = this.poly([[a, 'x^2'], [b, 'y^2']]);
    return this._L23_mcq('L2-MUL', 4, 'Moment d\'inertie d\'un disque',
      'Exploiter les symétries et les coordonnées polaires',
      `Calculer $I = \\iint_{x^2 + y^2 \\leq ${R * R}} (${f}) \\, dx \\, dy$. On écrit $I = \\alpha\\pi$ ; donner $\\alpha$.`,
      `$\\alpha = ${al}$`,
      [this.frac((a + b) * R ** 4, 2), this.frac((a + b) * R ** 3, 3), this.frac(a * R ** 4, 4), this.frac((a + b) * R ** 4, 8)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
      'Par symétrie du disque, $\\iint x^2 \\, dx \\, dy$ et $\\iint y^2 \\, dx \\, dy$ sont égales, chacune à la moitié de $\\iint (x^2 + y^2) \\, dx \\, dy$.',
      '$\\iint_{r \\leq R} (x^2 + y^2) \\, dx \\, dy = 2\\pi \\int_0^{R} r^3 \\, dr$.',
      `$\\iint (x^2 + y^2) = 2\\pi \\times \\frac{${R ** 4}}{4} = ${this._L2_piCoef(R ** 4, 2)}$, donc $\\iint x^2 = \\iint y^2 = ${this._L2_piCoef(R ** 4, 4)}$ et $I = ${a + b} \\times ${this._L2_piCoef(R ** 4, 4)} = ${al === '1' ? '' : al}\\pi$.`
    );
  },
_L2MUL_gauss2() {
    const k = this.randInt(0, 2), a = this.randInt(1, 3);
    const f = [1, 1, 2][k];
    const al = this.frac(f, a ** (k + 1));
    const w = k === 0 ? '' : k === 1 ? '(x^2 + y^2) ' : '(x^2 + y^2)^2 ';
    return this._L23_mcq('L2-MUL', 4, 'Intégrale gaussienne sur le plan',
      'Intégrer sur $\\mathbb{R}^2$ en coordonnées polaires',
      `Calculer $I = \\iint_{\\mathbb{R}^2} ${w}e^{-${a === 1 ? '' : a}(x^2 + y^2)} \\, dx \\, dy$. On écrit $I = \\alpha\\pi$ ; donner $\\alpha$.`,
      `$\\alpha = ${al}$`,
      [this.frac(f, 2 * a ** (k + 1)), this.frac(f * 2, a ** (k + 1)), this.frac(f, a ** k), this.frac(k + 1, a ** (k + 1))].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
      'Passe en polaires : $\\iint_{\\mathbb{R}^2} g(x^2 + y^2) \\, dx \\, dy = 2\\pi \\int_0^{+\\infty} g(r^2) \\, r \\, dr$.',
      `Pose ensuite $u = ${this.coefStr(a, 'r^2')}$ pour te ramener à $\\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.`,
      `$I = 2\\pi \\int_0^{+\\infty} ${this.pow('r', 2 * k + 1)} e^{-${a === 1 ? '' : a}r^2} \\, dr = ${a === 1 ? '\\pi' : `\\frac{\\pi}{${a ** (k + 1)}}`} \\int_0^{+\\infty} ${k === 0 ? '' : this.pow('u', k) + ' '}e^{-u} \\, du$, donc $\\alpha = ${al}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-MUL"] = "a38f78";
