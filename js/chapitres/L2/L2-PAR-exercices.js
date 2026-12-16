// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-PAR"] = "a38f78";
