// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_PAR(tier) {
    const more = this._L23_more('L2PAR', tier);
    if (more) return more;
    if (tier === 1) {
      const n = this.randInt(2, 5), a = this.randInt(1, 3), x0 = this.randInt(-3, 3);
      const num = (a + x0) ** n - x0 ** n;
      const at = this.coefStr(a, 't');
      const ans = this.frac(num, a);
      return this.makeMcq('L2-PAR', 1, 'Dérivation sous le signe intégrale',
        'Appliquer le théorème de dérivation d\'une intégrale à paramètre',
        `Soit $F(x) = \\int_0^1 (${at} + x)^${n} \\, dt$. Calculer $F'(${x0})$ en dérivant sous le signe intégrale.`,
        `$F'(${x0}) = ${ans}$`,
        [this.frac(num, 1), this.frac(n * num, a), this.frac((a + x0) ** n, a), this.frac(-num, a), this.frac(n * (a + x0) ** (n - 1), 1)].map((x) => `$F'(${x0}) = ${x}$`),
        `L'intégrande est de classe $\\mathcal{C}^1$ sur $[0 ; 1] \\times \\mathbb{R}$ : $F'(x) = \\int_0^1 ${n}${this.pow(`(${at} + x)`, n - 1)} \\, dt$.`,
        `Une primitive en $t$ de $${this.pow(`(${at} + x)`, n - 1)}$ est $\\frac{(${at} + x)^${n}}{${n * a}}$.`,
        `$F'(x) = ${a === 1 ? `\\left[(t + x)^${n}\\right]_0^1 = (1 + x)^${n} - x^${n}` : `\\left[\\frac{(${at} + x)^${n}}{${a}}\\right]_0^1 = \\frac{(${a} + x)^${n} - x^${n}}{${a}}`}$, donc $F'(${x0}) = ${ans}$.`
      );
    }
    if (tier === 2) {
      const a = this.randInt(0, 9), k = this.randInt(1, 2);
      const sgn = k % 2 ? -1 : 1;
      const fact = k === 1 ? 1 : 2;
      const ans = this.frac(sgn * fact, (a + 1) ** (k + 1));
      const ta = a === 0 ? '' : `${this.pow('t', a)} `;
      const ln = k === 1 ? '\\ln t' : '(\\ln t)^2';
      return this.makeMcq('L2-PAR', 2, 'Dérivées successives d\'une intégrale à paramètre',
        'Dériver $F(x) = \\int_0^1 t^x \\, dt$ par rapport à $x$',
        `Sachant que $F(x) = \\int_0^1 t^x \\, dt = \\frac{1}{x + 1}$ pour $x > -1$, calculer $\\int_0^1 ${ta}${ln} \\, dt$ en dérivant $F$ sous le signe intégrale.`,
        `$\\int_0^1 ${ta}${ln} \\, dt = ${ans}$`,
        [this.frac(-sgn * fact, (a + 1) ** (k + 1)), this.frac(sgn, (a + 1) ** k), this.frac(sgn * fact, (a + 1) ** k), this.frac(sgn * fact, (a + 2) ** (k + 1)), this.frac(sgn * fact * 2, (a + 1) ** (k + 1))].map((x) => `$\\int_0^1 ${ta}${ln} \\, dt = ${x}$`),
        '$\\frac{\\partial}{\\partial x} t^x = t^x \\ln t$.',
        `$F^{(${k})}(x) = \\int_0^1 t^x ${ln} \\, dt$ et $F^{(${k})}(x) = ${k === 1 ? '-\\frac{1}{(x + 1)^2}' : '\\frac{2}{(x + 1)^3}'}$.`,
        `En dérivant $${k}$ fois, $\\int_0^1 t^x ${ln} \\, dt = ${k === 1 ? '-\\frac{1}{(x + 1)^2}' : '\\frac{2}{(x + 1)^3}'}$ ; pour $x = ${a}$ : $\\int_0^1 ${ta}${ln} \\, dt = ${ans}$.`
      );
    }
    if (tier === 3) {
      const a = this.randInt(1, 6), p = this.randInt(0, 5);
      const numer = p === 0 ? String(a) : this.coefStr(a, this.pow('x', p));
      const ans = this.frac(a, p + 1);
      return this.makeMcq('L2-PAR', 3, 'Théorème de convergence dominée',
        'Passer à la limite sous l\'intégrale',
        `Calculer $L = \\lim_{n \\to +\\infty} \\int_0^1 \\frac{${numer}}{1 + x^n} \\, dx$.`,
        `$L = ${ans}$`,
        [this.frac(a, 2 * (p + 1)), this.frac(a, p + 2), '0', p === 0 ? this.frac(a, 3) : this.frac(a, p), String(a + 1)].map((x) => `$L = ${x}$`),
        'Pour $x \\in [0 ; 1[$, $x^n \\to 0$ : étudie la limite simple de l\'intégrande.',
        `Domination : $\\left|\\frac{${numer}}{1 + x^n}\\right| \\leq ${numer}$, intégrable sur $[0 ; 1]$.`,
        `L'intégrande converge presque partout vers $${numer}$ et est dominé par $${numer}$. Par convergence dominée, $L = \\int_0^1 ${numer} \\, dx = ${ans}$.`
      );
    }
    const fam = this.randChoice(['int', 'half', 'fact']);
    if (fam === 'int') {
      const n = this.randInt(2, 8);
      const f = [1, 1, 1, 2, 6, 24, 120, 720, 5040][n];
      return this.makeMcq('L2-PAR', 4, 'Fonction Gamma d\'Euler',
        'Utiliser $\\Gamma(x + 1) = x\\Gamma(x)$',
        `On rappelle $\\Gamma(x) = \\int_0^{+\\infty} t^{x-1} e^{-t} \\, dt$. Calculer $\\Gamma(${n})$.`,
        `$\\Gamma(${n}) = ${f}$`,
        [f * n, f * (n - 1) || 2, [1, 1, 2, 6, 24, 120, 720, 5040, 40320][n] / 2 + 1, n].map((x) => `$\\Gamma(${n}) = ${x}$`),
        '$\\Gamma(1) = 1$ et, par intégration par parties, $\\Gamma(x + 1) = x\\Gamma(x)$.',
        'Donc $\\Gamma(n) = (n - 1)!$ pour $n \\geq 1$ entier.',
        `$\\Gamma(${n}) = ${n - 1}! = ${f}$.`
      );
    }
    if (fam === 'half') {
      const k = this.randInt(1, 4);
      let num = 1;
      for (let j = 1; j <= k; j++) num *= (2 * j - 1);
      const den = 2 ** k;
      const coef = (n, d) => { const f = this.frac(n, d); return f === '1' ? '' : f; };
      const ans = `${coef(num, den)}\\sqrt{\\pi}`;
      return this.makeMcq('L2-PAR', 4, 'Fonction Gamma aux demi-entiers',
        'Utiliser $\\Gamma(x + 1) = x\\Gamma(x)$ et $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$',
        `Sachant que $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$, calculer $\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right)$.`,
        `$\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${ans}$`,
        [`${coef(num, den * 2)}\\sqrt{\\pi}`, `${coef(num * (2 * k + 1), den * 2)}\\sqrt{\\pi}`, `${coef(num, 1)}\\sqrt{\\pi}`, `${coef(num, den)}\\pi`].map((x) => `$\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${x}$`),
        '$\\Gamma(x + 1) = x\\Gamma(x)$ pour $x > 0$.',
        `Descends jusqu'à $\\Gamma\\left(\\frac{1}{2}\\right)$ : $\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${Array.from({ length: k }, (_, j) => `\\frac{${2 * (k - j) - 1}}{2}`).join(' \\times ')} \\times \\Gamma\\left(\\frac{1}{2}\\right)$.`,
        `$\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${Array.from({ length: k }, (_, j) => `\\frac{${2 * (k - j) - 1}}{2}`).join(' \\times ')} \\sqrt{\\pi}${k === 1 ? '' : ` = ${ans}`}$.`
      );
    }
    const n = this.randInt(2, 6), a = this.randInt(1, 3);
    const f = [1, 1, 2, 6, 24, 120, 720][n];
    const ans = this.frac(f, a ** (n + 1));
    const ex = `e^{${this.coefStr(-a, 't')}}`;
    return this.makeMcq('L2-PAR', 4, 'Intégrale se ramenant à la fonction Gamma',
      'Changement de variable $u = at$ dans $\\Gamma(n + 1)$',
      `Calculer $I = \\int_0^{+\\infty} t^${n} ${ex} \\, dt$ à l'aide de la fonction $\\Gamma$.`,
      `$I = ${ans}$`,
      [this.frac(f, a ** n), this.frac([1, 1, 2, 6, 24, 120, 720][n - 1], a ** (n + 1)), this.frac(f * 2, a ** (n + 1)), this.frac(f, (a + 1) ** (n + 1))].map((x) => `$I = ${x}$`),
      '$\\Gamma(n + 1) = \\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.',
      a === 1 ? 'Reconnais directement $\\Gamma(n + 1)$.' : `Pose $u = ${a}t$.`,
      a === 1 ? `$I = \\Gamma(${n + 1}) = ${n}! = ${f}$.` : `Avec $u = ${a}t$ : $I = \\frac{1}{${a}^{${n + 1}}}\\Gamma(${n + 1}) = \\frac{${n}!}{${a ** (n + 1)}} = ${ans}$.`
    );
  },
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
_L2PAR_fams(tier) {
    return {
      1: [this._L2PAR_cont, this._L2PAR_deriv0],
      2: [this._L2PAR_laplaceCos, this._L2PAR_gammaRatio],
      3: [this._L2PAR_domExp, this._L2PAR_gaussMom],
      4: [this._L2PAR_beta, this._L2PAR_laplace]
    }[tier];
  },
_L2PAR_cont() {
    const a = this.randNonZero(-4, 4), b = this.randInt(-4, 4), c = this.randInt(1, 3);
    const g = this.poly([[a, 't'], [b, '']]);
    const ans = this.frac(a + 2 * b, 2);
    return this.makeMcq('L2-PAR', 1, 'Continuité d\'une intégrale à paramètre',
      'Passer à la limite grâce à la continuité de $F$',
      `Soit $F(x) = \\int_0^1 (${g}) e^{${this.coefStr(c, 'xt')}} \\, dt$. Calculer $\\lim_{x \\to 0} F(x)$.`,
      `$\\lim_{x \\to 0} F(x) = ${ans}$`,
      [String(a + b), this.frac(a, 2), '0', this.frac(a + 2 * b, 2 * c)].filter((x) => x !== ans).map((x) => `$\\lim_{x \\to 0} F(x) = ${x}$`),
      'L\'intégrande est continu sur $\\mathbb{R} \\times [0 ; 1]$ et $[0 ; 1]$ est un segment : $F$ est continue.',
      'Donc $\\lim_{x \\to 0} F(x) = F(0)$.',
      `$F$ est continue (domination sur $[-1 ; 1] \\times [0 ; 1]$ par une constante), donc la limite vaut $F(0) = \\int_0^1 (${g}) \\, dt = ${ans}$.`
    );
  },
_L2PAR_deriv0() {
    const a = this.randNonZero(-3, 3), b = this.randInt(-4, 4);
    const g = this.poly([[a, 't^2'], [b, '']]);
    const ans = this.frac(a * 2 + b * 4, 8);
    return this.makeMcq('L2-PAR', 1, 'Dérivée en 0 d\'une intégrale à paramètre',
      'Dériver sous le signe intégrale',
      `Soit $F(x) = \\int_0^1 (${g}) e^{xt} \\, dt$. Calculer $F'(0)$.`,
      `$F'(0) = ${ans}$`,
      [this.frac(a + 3 * b, 3), this.frac(a + 2 * b, 2), this.frac(a + b, 1), this.frac(-(a * 2 + b * 4), 8)].filter((x) => x !== ans).map((x) => `$F'(0) = ${x}$`),
      `En notant $g(t) = ${g}$, la dérivée partielle $\\frac{\\partial}{\\partial x}\\left(g(t) e^{xt}\\right) = t \\, g(t) e^{xt}$ est continue sur $\\mathbb{R} \\times [0 ; 1]$ : tu peux dériver sous le signe intégrale.`,
      'Tu obtiens $F\'(0) = \\int_0^1 t \\, g(t) \\, dt$ : développe $t \\, g(t)$ avant d\'intégrer.',
      `$F'(0) = \\int_0^1 (${this.poly([[a, 't^3'], [b, 't']])}) \\, dt = ${b === 0 ? '' : `${this.poly([[this.frac(a, 4), ''], [this.frac(b, 2), '']])} = `}${ans}$.`
    );
  },
_L2PAR_laplaceCos() {
    const a = this.randInt(1, 4), x0 = this.randInt(-3, 3);
    const ans = this.frac(a, a * a + x0 * x0);
    return this.makeMcq('L2-PAR', 2, 'Intégrale à paramètre calculée explicitement',
      'Calculer $\\int_0^{+\\infty} e^{-at}\\cos(xt) \\, dt$',
      `On admet que $F(x) = \\int_0^{+\\infty} e^{${this.coefStr(-a, 't')}} \\cos(xt) \\, dt$ vaut $\\frac{${a}}{${a * a} + x^2}$ (deux intégrations par parties, ou partie réelle de $\\int_0^{+\\infty} e^{(-${a === 1 ? '' : a} + ix)t} dt$). Calculer $F(${x0})$, puis vérifier le résultat.`.replace('(-1 +', '(-1 +'),
      `$F(${x0}) = ${ans}$`,
      [this.frac(1, a * a + x0 * x0), this.frac(x0, a * a + x0 * x0) === ans ? this.frac(a, a * a) : this.frac(x0, a * a + x0 * x0), this.frac(a, a * a - x0 * x0 || 1), this.frac(a, a + x0 * x0)].filter((x) => x !== ans).map((x) => `$F(${x0}) = ${x}$`),
      `La domination $|e^{${this.coefStr(-a, 't')}} \\cos(xt)| \\leq e^{${this.coefStr(-a, 't')}}$ assure l'existence de $F(x)$.`,
      'Remplace $x$ par sa valeur dans l\'expression de $F$.',
      `$F(${x0}) = \\frac{${a}}{${a * a} + ${x0 * x0}} = ${ans}$.${x0 === 0 ? ` Vérification directe : $\\int_0^{+\\infty} e^{${this.coefStr(-a, 't')}} \\, dt = ${this.frac(1, a)}$.` : ''}`
    );
  },
_L2PAR_gaussMom() {
    const n = this.randInt(1, 3), s = this.randInt(1, 4);
    let df = 1; for (let k = 2 * n - 1; k > 1; k -= 2) df *= k;
    const ans = df * s ** (2 * n);
    const ex = `e^{-\\frac{x^2}{${2 * s * s}}}`;
    return this.makeMcq('L2-PAR', 3, 'Moments gaussiens',
      'Établir une relation de récurrence par intégration par parties',
      `Sachant que $\\int_{-\\infty}^{+\\infty} e^{-\\frac{x^2}{2\\sigma^2}} \\, dx = \\sigma\\sqrt{2\\pi}$, calculer $M = \\frac{1}{${s === 1 ? '' : s}\\sqrt{2\\pi}} \\int_{-\\infty}^{+\\infty} x^{${2 * n}} ${ex} \\, dx$.`,
      `$M = ${ans}$`,
      [s ** (2 * n), df * s ** n, (2 * n - 1) * s ** (2 * n), ans * 2, df * (2 * n + 1) * s ** (2 * n), df * s ** (2 * n + 2)].filter((x) => x !== ans).map((x) => `$M = ${x}$`),
      'Note $I_{2k} = \\int_{-\\infty}^{+\\infty} x^{2k} e^{-\\frac{x^2}{2\\sigma^2}} \\, dx$ et intègre par parties en écrivant $x^{2k} e^{-\\frac{x^2}{2\\sigma^2}} = x^{2k-1} \\times x \\, e^{-\\frac{x^2}{2\\sigma^2}}$ : une primitive de $x \\, e^{-\\frac{x^2}{2\\sigma^2}}$ est $-\\sigma^2 e^{-\\frac{x^2}{2\\sigma^2}}$.',
      'Le crochet est nul, car l\'exponentielle l\'emporte sur toute puissance de $x$ : on obtient $I_{2k} = (2k - 1)\\,\\sigma^2 \\, I_{2k-2}$ pour $k \\geq 1$, avec $I_0 = \\sigma\\sqrt{2\\pi}$.',
      `Ici $\\sigma = ${s}$. Pour $k \\geq 1$, une intégration par parties (crochet nul aux bornes) donne $I_{2k} = (2k - 1)\\,\\sigma^2 \\, I_{2k-2}$, d'où $I_{${2 * n}} = ${n === 1 ? '' : `${Array.from({ length: n }, (_, i) => 2 * i + 1).join(' \\times ')} \\times `}\\sigma^{${2 * n}} \\, I_0$ et $M = \\frac{I_{${2 * n}}}{\\sigma\\sqrt{2\\pi}} = ${df === 1 ? '' : `${Array.from({ length: n }, (_, i) => 2 * i + 1).join(' \\times ')} \\times `}${s}^{${2 * n}} = ${ans}$. Interprétation : $M$ est le moment d'ordre $${2 * n}$ d'une variable de loi normale $\\mathcal{N}(0, ${s * s})$, loi étudiée en L3-PRC.`
    );
  },
_L2PAR_domExp() {
    const a = this.randInt(2, 5);
    const ans = this.frac(1, a - 1);
    return this.makeMcq('L2-PAR', 3, 'Convergence dominée sur un intervalle non borné',
      'Majorer $\\left(1 + \\frac{x}{n}\\right)^n \\leq e^x$ pour dominer',
      `Calculer $L = \\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\left(1 + \\frac{x}{n}\\right)^n e^{${this.coefStr(-a, 'x')}} \\, dx$.`,
      `$L = ${ans}$`,
      [this.frac(1, a), this.frac(1, a + 1), '1', this.frac(a, a - 1)].filter((x) => x !== ans).map((x) => `$L = ${x}$`),
      'Pour $x \\geq 0$, $\\left(1 + \\frac{x}{n}\\right)^n \\to e^x$ et $\\ln(1 + u) \\leq u$.',
      `Domination : $\\left(1 + \\frac{x}{n}\\right)^n e^{${this.coefStr(-a, 'x')}} \\leq e^{${this.coefStr(1 - a, 'x')}}$, intégrable sur $[0 ; +\\infty[$.`,
      `Par convergence dominée, $L = \\int_0^{+\\infty} e^{${this.coefStr(1 - a, 'x')}} \\, dx = ${ans}$.`
    );
  },
_L2PAR_gammaRatio() {
    const k = this.randInt(1, 4), m = this.randInt(1, 2);
    let num = 1, den = 1;
    for (let j = 0; j < m; j++) { num *= 2 * (k + j) + 1; den *= 2; }
    const A = this.frac(2 * (k + m) + 1, 2), B = this.frac(2 * k + 1, 2);
    const ans = this.frac(num, den);
    return this.makeMcq('L2-PAR', 2, 'Quotient de valeurs de la fonction Gamma',
      'Utiliser $\\Gamma(x + 1) = x\\Gamma(x)$',
      `Calculer $Q = \\frac{\\Gamma\\left(${A}\\right)}{\\Gamma\\left(${B}\\right)}$.`,
      `$Q = ${ans}$`,
      [this.frac(num * (2 * (k + m) + 1), den * 2), this.frac(2 * k + 1, 2), this.frac(2 * (k + m) + 1, 2 * k + 1), this.frac(num, den * 2)].filter((x) => x !== ans).map((x) => `$Q = ${x}$`),
      '$\\Gamma(x + 1) = x \\, \\Gamma(x)$ pour tout $x > 0$.',
      `Applique la relation ${m === 1 ? 'une fois' : 'deux fois'} en partant de $\\Gamma\\left(${A}\\right)$.`,
      `$\\Gamma\\left(${A}\\right) = ${Array.from({ length: m }, (_, j) => `\\frac{${2 * (k + m - 1 - j) + 1}}{2}`).join(' \\times ')} \\times \\Gamma\\left(${B}\\right)$, donc $Q = ${ans}$ (inutile de connaître $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$).`
    );
  },
_L2PAR_beta() {
    const p = this.randInt(1, 4), q = this.randInt(1, 4);
    const f = (k) => [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][k];
    const ans = this.frac(f(p - 1) * f(q - 1), f(p + q - 1));
    return this.makeMcq('L2-PAR', 4, 'Fonction Bêta',
      'Utiliser $B(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p + q)}$',
      `On pose $B(p, q) = \\int_0^1 t^{p-1}(1 - t)^{q-1} \\, dt$ et l'on admet $B(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p + q)}$. Calculer $B(${p}, ${q})$.`,
      `$B(${p}, ${q}) = ${ans}$`,
      [this.frac(f(p) * f(q), f(p + q)), this.frac(f(p - 1) * f(q - 1), f(p + q)), this.frac(1, p * q), this.frac(f(p) * f(q), f(p + q + 1))].filter((x) => x !== ans).map((x) => `$B(${p}, ${q}) = ${x}$`),
      'Pour $n$ entier $\\geq 1$, $\\Gamma(n) = (n - 1)!$.',
      `$B(${p}, ${q}) = \\frac{(${p} - 1)! \\, (${q} - 1)!}{(${p} + ${q} - 1)!}$.`,
      `$B(${p}, ${q}) = \\frac{${p - 1}! \\times ${q - 1}!}{${p + q - 1}!} = \\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}} = ${ans}$.`.replace(`\\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}} = ${ans}`, this.frac(f(p - 1) * f(q - 1), f(p + q - 1)) === `\\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}}` ? ans : `\\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}} = ${ans}`)
    );
  },
_L2PAR_laplace() {
    const n = this.randInt(0, 3), b = this.randInt(-2, 2);
    const s = Math.max(b, 0) + this.randInt(1, 3);
    const f = [1, 1, 2, 6][n];
    const ans = this.frac(f, (s - b) ** (n + 1));
    const g = `${n === 0 ? '' : this.pow('t', n) + ' '}${b === 0 ? '' : `e^{${this.coefStr(b, 't')}}`}`.trim() || '1';
    return this.makeMcq('L2-PAR', 4, 'Transformée de Laplace',
      'Calculer $\\mathcal{L}f(s) = \\int_0^{+\\infty} f(t) e^{-st} \\, dt$',
      `Pour $f(t) = ${g}$, calculer $\\mathcal{L}f(${s}) = \\int_0^{+\\infty} f(t) e^{-${s === 1 ? '' : s}t} \\, dt$.`,
      `$\\mathcal{L}f(${s}) = ${ans}$`,
      [this.frac(f, s ** (n + 1)), this.frac(f, (s - b) ** n), this.frac(f, (s - b + 1) ** (n + 1)), this.frac(n + 1, (s - b) ** (n + 1))].filter((x) => x !== ans).map((x) => `$\\mathcal{L}f(${s}) = ${x}$`),
      'Regroupe les exponentielles : l\'intégrande est $t^n e^{-(s - b)t}$.',
      '$\\int_0^{+\\infty} t^n e^{-ct} \\, dt = \\frac{n!}{c^{n+1}}$ pour $c > 0$ (dérivations successives par rapport à $c$).',
      `Ici $c = ${s} ${this.formatSign(-b)} = ${s - b} > 0$, donc $\\mathcal{L}f(${s}) = \\frac{${n}!}{${s - b}^{${n + 1}}} = ${ans}$.`.replace(` ${this.formatSign(0)} = `, ' = ')
    );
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-17': ['L2-PAR', 'L2-MUL']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-17"] = "f181bc";
