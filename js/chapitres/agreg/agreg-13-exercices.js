// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_BAN(tier) {
    const more = this._L23_more('L3BAN', tier);
    if (more) return more;
    const C = 'L3-BAN';
    if (tier === 1) {
      const fam = this.randInt(0, 2);
      const a = this.randInt(2, 9);
      if (fam === 0) {
        const b = this.randNonZero(-6, 6);
        return this.makeMcq(C, 1, 'Constante de Lipschitz d\'une fonction affine',
          'Déterminer la meilleure constante de Lipschitz',
          `Quelle est la plus petite constante $k$ telle que $f : x \\mapsto \\frac{x}{${a}} ${this.formatSign(b)}$ soit $k$-lipschitzienne sur $\\mathbb{R}$ ?`,
          `$k = ${this.frac(1, a)}$`,
          [`$k = ${a}$`, `$k = ${this.frac(1, a * a)}$`, `$k = ${Math.abs(b)}$`, '$k = 1$'],
          'Pour une fonction affine $x \\mapsto mx + p$, on a $|f(x) - f(y)| = |m|\\,|x - y|$.',
          'Pour une fonction dérivable, la meilleure constante est $\\sup |f\'|$.',
          `$|f(x) - f(y)| = \\frac{1}{${a}}|x - y|$, donc la meilleure constante est $k = ${this.frac(1, a)} < 1$ : $f$ est contractante.`);
      }
      if (fam === 1) {
        let c;
        do { c = this.randInt(1, 12); } while (c === a);
        const k = this.frac(c, a);
        const coef = k === '1' ? '' : k;
        return this.makeMcq(C, 1, 'Constante de Lipschitz d\'une fonction trigonométrique',
          'Utiliser l\'inégalité des accroissements finis',
          `Quelle est la plus petite constante $k$ telle que $f : x \\mapsto ${coef}\\sin(x)$ soit $k$-lipschitzienne sur $\\mathbb{R}$ ?`,
          `$k = ${k}$`,
          [`$k = ${this.frac(a, c)}$`, `$k = ${this.frac(c * c, a * a)}$`, '$k = 1$', `$k = ${this.frac(2 * c, a)}$`],
          'Inégalité des accroissements finis : $|f(x) - f(y)| \\le \\sup|f\'|\\,|x - y|$.',
          'Dérive $f$, puis majore $|\\cos|$ par $1$ (en remarquant que cette borne est atteinte).',
          `$\\sup_{\\mathbb{R}} |f'| = ${k}$ (atteint en $x = 0$) : par les accroissements finis $f$ est $${k}$-lipschitzienne, et aucune constante plus petite ne convient car $\\frac{f(h) - f(0)}{h} \\to ${k}$ quand $h \\to 0$.`);
      }
      const m = this.randInt(1, 6);
      return this.makeMcq(C, 1, 'Constante de Lipschitz sur un segment',
        'Majorer la dérivée sur un segment',
        `Quelle est la plus petite constante $k$ telle que $f : x \\mapsto \\frac{x^2}{${a}}$ soit $k$-lipschitzienne sur $[0 ; ${m}]$ ?`,
        `$k = ${this.frac(2 * m, a)}$`,
        [`$k = ${this.frac(m, a)}$`, `$k = ${this.frac(m * m, a)}$`, `$k = ${this.frac(2, a)}$`, `$k = ${2 * m}$`, `$k = ${this.frac(m * m, 2 * a)}$`, `$k = ${this.frac(2 * m, a * a)}$`, `$k = ${this.frac(4 * m, a)}$`],
        `La meilleure constante est $\\sup_{[0 ; ${m}]} |f'|$.`,
        `$f'(x) = \\frac{2x}{${a}}$ est croissante sur $[0 ; ${m}]$.`,
        `$\\sup_{[0 ; ${m}]} |f'| = f'(${m}) = ${this.frac(2 * m, a)}$, d'où $k = ${this.frac(2 * m, a)}$ ; $f$ ${2 * m < a ? 'est' : 'n\'est pas'} contractante sur ce segment.`);
    }
    if (tier === 2) {
      const a = this.randInt(2, 9);
      const b = this.randNonZero(-9, 9);
      const fam = this.randInt(0, 2);
      let f;
      let num;
      let den;
      let wrong;
      if (fam === 0) { f = `\\frac{x}{${a}} ${this.formatSign(b)}`; num = a * b; den = a - 1; wrong = [this.frac(a * b, a + 1), String(b), this.frac(b, a - 1), String(a * b)]; }
      else if (fam === 1) { f = `-\\frac{x}{${a}} ${this.formatSign(b)}`; num = a * b; den = a + 1; wrong = [this.frac(a * b, a - 1), String(b), this.frac(-a * b, a + 1), this.frac(b, a + 1)]; }
      else { f = `\\frac{x ${this.formatSign(b)}}{${a}}`; num = b; den = a - 1; wrong = [this.frac(b, a), this.frac(b, a + 1), String(b), this.frac(-b, a - 1)]; }
      const ans = this.frac(num, den);
      return this.makeMcq(C, 2, 'Point fixe d\'une contraction affine',
        'Appliquer le théorème de Picard et calculer le point fixe',
        `L'application $f : x \\mapsto ${f}$ est contractante sur $\\mathbb{R}$ complet. Quelle est la limite de toute suite définie par $x_{n+1} = f(x_n)$ ?`,
        `$x^* = ${ans}$`,
        [...wrong, this.frac(num + den, den), this.frac(num, den + 1), this.frac(-num, den)].map((w) => `$x^* = ${w}$`),
        'D\'après le théorème de Picard, la suite converge vers l\'unique point fixe de $f$.',
        'Résous l\'équation $f(x) = x$.',
        `$f$ est $${this.frac(1, a)}$-lipschitzienne avec $${this.frac(1, a)} < 1$, et $\\mathbb{R}$ est complet : la suite converge vers l'unique point fixe. L'équation $f(x) = x$ donne $x = ${ans}$.`);
    }
    if (tier === 3) {
      const q = this.randChoice([2, 3, 4, 5, 10]);
      const d = this.randInt(1, 5);
      const p = this.randInt(2, 6);
      let n = 0;
      const lhs = BigInt(d) * BigInt(q) * 10n ** BigInt(p);
      while (BigInt(q - 1) * BigInt(q) ** BigInt(n) < lhs) n++;
      return this.makeMcq(C, 3, 'Estimation a priori de l\'erreur dans le théorème de Picard',
        'Utiliser $|x_n - x^*| \\le \\frac{k^n}{1 - k}|x_1 - x_0|$',
        `Soit $f$ une application $k$-contractante d'un espace métrique complet, avec $k = ${this.frac(1, q)}$, et $(x_n)$ définie par $x_{n+1} = f(x_n)$ avec $d(x_1, x_0) = ${d}$. D'après l'estimation $d(x_n, x^*) \\le \\frac{k^n}{1 - k} d(x_1, x_0)$, quel est le plus petit entier $n$ garantissant $d(x_n, x^*) \\le 10^{-${p}}$ ?`,
        `$${n}$`,
        [`$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`, `$${Math.max(1, n - 2)}$`, `$${p}$`],
        'Remplace $k$ et $d(x_1, x_0)$ par leurs valeurs dans le majorant $\\frac{k^n}{1 - k} d(x_1, x_0)$, puis cherche le plus petit $n$ pour lequel ce majorant est inférieur ou égal à la précision demandée.',
        `Il faut $${this.frac(q * d, q - 1)} \\times \\left(${this.frac(1, q)}\\right)^n \\le 10^{-${p}}$, soit $${q}^n \\ge ${this.frac(q * d, q - 1)} \\times 10^{${p}}$.`,
        `Ici $\\frac{1}{1 - k} = ${this.frac(q, q - 1)}$, donc $\\frac{k^n}{1 - k} d(x_1, x_0) = ${this.frac(q * d, q - 1)} \\times \\left(${this.frac(1, q)}\\right)^n$. La condition $${this.frac(q * d, q - 1)} \\times \\left(${this.frac(1, q)}\\right)^n \\le 10^{-${p}}$ s'écrit $${q}^n \\ge ${this.frac(q * d, q - 1)} \\times 10^{${p}}$. On a $${q}^{${n - 1}} = ${(BigInt(q) ** BigInt(n - 1)).toString()}$, insuffisant, et $${q}^{${n}} = ${(BigInt(q) ** BigInt(n)).toString()}$, qui convient : $n = ${n}$.`);
    }
    const a = this.randNonZero(-3, 3);
    const b = this.randNonZero(-4, 4);
    const k = this.randInt(2, 3);
    const term = (j, aa, withFact = true) => [this.frac(b * aa ** j, withFact ? this._L3fact(j) : 1), j === 0 ? '' : j === 1 ? 't' : `t^${j}`];
    const it = (kk, aa, wf) => this.poly([...Array(kk + 1).keys()].map((j) => term(j, aa, wf)));
    const ans = it(k, a, true);
    return this.makeMcq(C, 4, 'Itérées de Picard pour une équation différentielle linéaire',
      'Calculer les itérées $y_{k+1}(t) = y_0 + \\int_0^t F(s, y_k(s))\\,ds$',
      `On considère le problème de Cauchy $y' = ${this.coefStr(a, 'y')}$, $y(0) = ${b}$. Les itérées de Picard sont $y_0(t) = ${b}$ et $y_{k+1}(t) = ${b} + \\int_0^t ${a === 1 ? '' : a === -1 ? '-' : a + '\\,'}y_k(s)\\,ds$. Que vaut $y_{${k}}(t)$ ?`,
      `$y_{${k}}(t) = ${ans}$`,
      [`$y_{${k}}(t) = ${it(k, a, false)}$`, `$y_{${k}}(t) = ${it(k - 1, a, true)}$`, `$y_{${k}}(t) = ${it(k + 1, a, true)}$`, `$y_{${k}}(t) = ${it(k, -a, true)}$`],
      'Intègre terme à terme : $\\int_0^t s^j\\,ds = \\frac{t^{j+1}}{j+1}$.',
      `Les itérées sont les sommes partielles du développement de la solution $${b === 1 ? '' : b === -1 ? '-' : b}e^{${this.coefStr(a, 't')}}$.`,
      `$y_1(t) = ${it(1, a, true)}$${k >= 2 ? `, $y_2(t) = ${it(2, a, true)}$` : ''}${k >= 3 ? `, $y_3(t) = ${it(3, a, true)}$` : ''}. En général $y_k(t) = ${b === 1 ? '' : b === -1 ? '-' : b}\\sum_{j=0}^{k} \\frac{(${this.coefStr(a, 't')})^j}{j!}$, qui converge vers la solution $y(t) = ${b === 1 ? '' : b === -1 ? '-' : b}e^{${this.coefStr(a, 't')}}$.`);
  },
_L3BAN_fams(tier) {
    return { 2: [this._L3BAN_iter, this._L3BAN_fix2], 3: [this._L3BAN_nIter, this._L3BAN_post], 4: [this._L3BAN_opK, this._L3BAN_maxSol, this._L3BAN_picardVal, this._L3BAN_picardVal] }[tier];
  },
_L3BAN_picardVal() {
    const a = this.randNonZero(-3, 3), c = this.randInt(-3, 3), b = this.randInt(-3, 3), k = this.randInt(2, 3);
    if (b === 0 && c === 0) return this._L3BAN_picardVal();
    const R = (n, d) => { const g = this.gcd(Math.abs(n), Math.abs(d)) || 1; return [n / g, d / g]; };
    const add = (x, y) => R(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
    const iter = (kk, aa, cc) => {
      let y = [[b, 1]];
      for (let s = 0; s < kk; s++) {
        const nx = [[b, 1]];
        y.forEach((co, j) => nx.push(R(aa * co[0] + (j === 0 ? cc * co[1] : 0), co[1] * (j + 1))));
        y = nx;
      }
      return y;
    };
    const at1 = (y) => y.reduce((s, co) => add(s, co), [0, 1]);
    const tex = (y) => this.poly(y.map((co, j) => [this.frac(co[0], co[1]), j === 0 ? '' : j === 1 ? 't' : `t^${j}`]));
    const V = at1(iter(k, a, c));
    const ans = this.frac(V[0], V[1]);
    const alt = [at1(iter(k - 1, a, c)), at1(iter(k + 1, a, c)), at1(iter(k, a, 0)), at1(iter(k, -a, c))].map((v) => this.frac(v[0], v[1]));
    const F = this.poly([[a, 'y'], [c, '']]);
    const Fs = this.poly([[a, 'y_k(s)'], [c, '']]);
    const steps = [1, 2, 3].filter((j) => j <= k).map((j) => `$y_${j}(t) = ${tex(iter(j, a, c))}$`).join(', ');
    return this._L23_mcq('L3-BAN', 4, 'Valeur d\'une itérée de Picard',
      'Calculer les itérées $y_{k+1}(t) = y_0 + \\int_0^t F(s, y_k(s))\\,ds$',
      `On considère le problème de Cauchy $y' = ${F}$, $y(0) = ${b}$. Les itérées de Picard sont $y_0(t) = ${b}$ et $y_{k+1}(t) = ${b} + \\int_0^t \\left(${Fs}\\right) ds$. Calculer $y_${k}(1)$.`,
      `$y_${k}(1) = ${ans}$`,
      [...new Set(alt)].filter((x) => x !== ans).map((x) => `$y_${k}(1) = ${x}$`),
      'Calcule les itérées l\'une après l\'autre en intégrant terme à terme : $\\int_0^t s^j\\,ds = \\frac{t^{j+1}}{j+1}$.',
      `$y_1(t) = ${tex(iter(1, a, c))}$ ; recommence avec $y_1$ pour obtenir $y_2$${k === 3 ? ', puis $y_3$' : ''}, et remplace enfin $t$ par $1$.`,
      `${steps}. En $t = 1$ : $y_${k}(1) = ${ans}$.`,
      this._L23_fin(V[0], V[1]), 'Saisir un entier ou une fraction irréductible.'
    );
  },
_L3BAN_iter() {
    let p, q;
    do { q = this.randInt(2, 5); p = this.randNonZero(-(q - 1), q - 1); } while (this.gcd(p, q) !== 1);
    const b = this.randInt(-4, 4), x0 = this.randInt(-3, 3);
    const x1n = p * x0 + b * q, x1d = q;
    const x2n = p * x1n + b * q * q, x2d = q * q;
    return this.makeMcq('L3-BAN', 2, 'Itérées d\'une contraction',
      'Calculer les premiers termes de la suite des itérées de Picard',
      `Soit $g(x) = ${this.poly([[this.frac(p, q), 'x'], [b, '']])}$, contractante sur $\\mathbb{R}$, et la suite $x_{n+1} = g(x_n)$ avec $x_0 = ${x0}$. Calculer $x_2$.`,
      `$x_2 = ${this.frac(x2n, x2d)}$`,
      [this.frac(x1n, x1d), this.frac(p * p * x0, q * q), this.frac(x2n + b * q * q, x2d), this.frac(b * q, q - p)].filter((x) => x !== this.frac(x2n, x2d)).map((x) => `$x_2 = ${x}$`),
      'Calcule d\'abord $x_1 = g(x_0)$.',
      `$g$ est $${this.frac(Math.abs(p), q)}$-lipschitzienne : la suite converge vers l'unique point fixe, mais on demande seulement $x_2 = g(g(x_0))$.`,
      `$x_1 = g(${x0}) = ${this.frac(x1n, x1d)}$, puis $x_2 = g(x_1) = ${this.frac(x2n, x2d)}$.`
    );
  },
_L3BAN_nIter() {
    const k = this.randChoice([2, 4, 10]), d0 = this.randChoice([1, 2, 5]), m = this.randInt(2, 4);
    const bound = (n) => d0 / (k ** n) / (1 - 1 / k);
    let n = 0; while (bound(n) > 10 ** -m + 1e-15) n++;
    return this.makeMcq('L3-BAN', 3, 'Nombre d\'itérations pour une précision donnée',
      'Utiliser l\'estimation a priori $|x_n - \\ell| \\leq \\frac{k^n}{1 - k}|x_1 - x_0|$',
      `Une application $${this.frac(1, k)}$-contractante d'un espace complet vérifie $|x_1 - x_0| = ${d0}$. Quel est le plus petit $n$ pour lequel l'estimation a priori garantit $|x_n - \\ell| \\leq 10^{-${m}}$ ?`,
      `$n = ${n}$`,
      [n - 1, n + 1, m, n + 2].filter((x) => x >= 0 && x !== n).map((x) => `$n = ${x}$`),
      `Écris $\\frac{k^n}{1 - k} \\times ${d0} \\leq 10^{-${m}}$ avec $k = ${this.frac(1, k)}$.`,
      `$1 - k = ${this.frac(k - 1, k)}$ : il s'agit de trouver le plus petit $n$ tel que $${k}^n \\geq ${this.frac(d0 * k * 10 ** m, k - 1)}$.`,
      `L'inégalité équivaut à $${k}^n \\geq ${this.frac(d0 * k * 10 ** m, k - 1)}$. On a $${k}^{${n - 1}} = ${k ** (n - 1)}$ (insuffisant) et $${k}^{${n}} = ${k ** n}$ (suffisant), donc $n = ${n}$.`
    );
  },
_L3BAN_maxSol() {
    const a = this.randNonZero(-6, 6), c = this.randInt(1, 5);
    const T = this.frac(1, a * c), Tm = this.frac(-1, a * c);
    const left = (x) => `]-\\infty ; ${x}[`, right = (x) => `]${x} ; +\\infty[`;
    const good = a > 0 ? left(T) : right(T);
    const cs = c === 1 ? '' : c;
    const inv = this.poly([[this.frac(1, a), ''], [-c, 't']]);
    const den = this.poly([[1, ''], [-a * c, 't']]);
    return this.makeMcq('L3-BAN', 4, 'Solution maximale d\'un problème de Cauchy',
      'Déterminer l\'intervalle de définition d\'une solution maximale',
      `On considère le problème de Cauchy $y' = ${cs}y^2$, $y(0) = ${a}$. La fonction $(t, y) \\mapsto ${cs}y^2$ étant de classe $\\mathcal{C}^1$ sur $\\mathbb{R}^2$, ce problème admet une unique solution maximale. Sur quel intervalle est-elle définie ?`,
      `$${good}$`,
      [a > 0 ? right(T) : left(T), '\\mathbb{R}', a > 0 ? left(Tm) : right(Tm), a > 0 ? `]${Tm} ; ${T}[` : `]${T} ; ${Tm}[`].map((x) => `$${x}$`),
      'La fonction nulle est solution, donc par unicité $y$ ne s\'annule pas. Divise par $y^2$ et intègre, en remarquant que $\\left(-\\frac{1}{y}\\right)\' = \\frac{y\'}{y^2}$.',
      `Tu dois obtenir $\\frac{1}{y(t)} = ${inv}$ : cherche en quel point cette expression s'annule.`,
      `On obtient $\\frac{1}{y(t)} = ${inv}$, soit $y(t) = ${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${den}}$. Le dénominateur s'annule en $t = ${T}$ et $|y(t)| \\to +\\infty$ en ce point, donc la solution ne se prolonge pas au-delà. Comme l'intervalle contient $0$, la solution maximale est définie sur $${good}$.`
    );
  },
_L3BAN_opK() {
    const lam = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 2]]);
    const kind = this.randChoice(['one', 'xy', 'x']);
    const K = { one: '1', xy: 'xt', x: 't' }[kind];
    const supInt = { one: [1, 1], xy: [1, 2], x: [1, 2] }[kind];
    const kn = lam[0] * supInt[0], kd = lam[1] * supInt[1];
    const ans = this.frac(kn, kd);
    return this.makeMcq('L3-BAN', 4, 'Constante de contraction d\'un opérateur intégral',
      'Majorer $\\|Tf - Tg\\|_\\infty$ sur $(\\mathcal{C}([0 ; 1]), \\|\\cdot\\|_\\infty)$',
      `Sur $\\mathcal{C}([0 ; 1])$ muni de $\\|\\cdot\\|_\\infty$, soit $T(f)(x) = ${this.frac(lam[0], lam[1])}\\int_0^1 ${K === '1' ? '' : K + ' \\,'} f(t) \\, dt + \\sin x$. Quelle est la meilleure constante $k$ telle que $\\|T(f) - T(g)\\|_\\infty \\leq k\\|f - g\\|_\\infty$ ?`,
      `$k = ${ans}$`,
      [this.frac(lam[0], lam[1]), this.frac(lam[0], 2 * lam[1]), this.frac(lam[0], 3 * lam[1]), '1'].filter((x) => x !== ans).map((x) => `$k = ${x}$`),
      `$T(f)(x) - T(g)(x) = ${this.frac(lam[0], lam[1])}\\int_0^1 ${K === '1' ? '' : K + ' \\,'}(f - g)(t) \\, dt$.`,
      `Majore $|f - g|$ par $\\|f - g\\|_\\infty$, puis prends le sup en $x \\in [0 ; 1]$ de $\\int_0^1 ${K === '1' ? '1' : `|${K}|`} \\, dt$.`,
      `$\\sup_{x \\in [0 ; 1]} \\int_0^1 ${K === '1' ? '1' : `|${K}|`} \\, dt = ${this.frac(supInt[0], supInt[1])}$, et la borne est atteinte pour $f - g$ constante : $k = ${this.frac(lam[0], lam[1])} \\times ${this.frac(supInt[0], supInt[1])} = ${ans}$. ${kn < kd ? 'Comme $k < 1$, $T$ est contractante et admet un unique point fixe (Picard).' : 'Ici $k \\geq 1$ : le théorème de Picard ne s\'applique pas directement.'}`
    );
  },
_L3BAN_fix2() {
    let k, M, X, c;
    for (;;) {
      k = this.randInt(4, 6);
      M = [0, 1].map(() => [0, 1].map(() => this.randInt(-2, 2)));
      if (M.some((r) => Math.abs(r[0]) + Math.abs(r[1]) >= k || (r[0] === 0 && r[1] === 0))) continue;
      X = [this.randInt(-4, 4), this.randInt(-4, 4)];
      c = [0, 1].map((i) => k * X[i] - M[i][0] * X[0] - M[i][1] * X[1]);
      if (c.every((v) => v !== 0) && (X[0] !== 0 || X[1] !== 0)) break;
    }
    const L = (i) => this.poly([[M[i][0], 'x'], [M[i][1], 'y'], [c[i], '']]);
    const K = Math.max(...M.map((r) => Math.abs(r[0]) + Math.abs(r[1])));
    const sys = (i) => `${this.poly([[i === 0 ? k - M[0][0] : -M[1][0], 'x'], [i === 0 ? -M[0][1] : k - M[1][1], 'y']])} = ${c[i]}`;
    return this.makeExact('L3-BAN', 2, 'Point fixe d\'une contraction affine du plan',
      'Appliquer le théorème du point fixe de Picard dans $(\\mathbb{R}^2, \\|\\cdot\\|_\\infty)$',
      `Dans $\\mathbb{R}^2$ muni de $\\|\\cdot\\|_\\infty$, on pose $F(x, y) = \\left(\\frac{${L(0)}}{${k}} ; \\frac{${L(1)}}{${k}}\\right)$. Justifier que $F$ est contractante, puis donner son unique point fixe $(x ; y)$.`,
      `(${X[0]};${X[1]})`,
      `$F$ est affine, de partie linéaire $A = \\frac{1}{${k}}\\begin{pmatrix} ${M[0][0]} & ${M[0][1]} \\\\ ${M[1][0]} & ${M[1][1]} \\end{pmatrix}$ ; pour $\\|\\cdot\\|_\\infty$, sa constante de Lipschitz est la plus grande somme des valeurs absolues d'une ligne de $A$.`,
      `Cette constante vaut $${this.frac(K, k)} < 1$. Le point fixe vérifie $${k}x = ${L(0)}$ et $${k}y = ${L(1)}$ : résous ce système.`,
      `$\\|F(u) - F(v)\\|_\\infty \\leq ${this.frac(K, k)}\\,\\|u - v\\|_\\infty$ avec $${this.frac(K, k)} < 1$, et $\\mathbb{R}^2$ est complet : $F$ a un unique point fixe (Picard). Il vérifie $${sys(0)}$ et $${sys(1)}$, d'où $(x ; y) = (${X[0]} ; ${X[1]})$. Vérification : $F(${X[0]}, ${X[1]}) = (${X[0]} ; ${X[1]})$.`,
      { instruction: 'Saisir le point fixe sous la forme (x;y), par exemple (2;-1).' }
    );
  },
_L3BAN_post() {
    const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]]);
    const n = this.randInt(3, 9);
    const d = (q - p) * this.randInt(1, 9), x0 = this.randInt(1000, 2999) / 1000, sg = this.randChoice([-1, 1]);
    const x1 = x0 + sg * d / 1000;
    const tx = (v) => String(Math.round(v * 1000) / 1000).replace('.', '{,}');
    const ansN = p * d, ansD = (q - p) * 1000, ansT = tx(ansN / ansD);
    return this.makeExact('L3-BAN', 3, 'Estimation a posteriori de l\'erreur',
      'Majorer l\'erreur d\'une itérée à partir de deux itérées consécutives',
      `Soit $f$ une application $${this.frac(p, q)}$-contractante d'un intervalle fermé $I$ dans lui-même, de point fixe $\\ell$, et $(x_n)$ définie par $x_{k+1} = f(x_k)$. On a obtenu $x_{${n - 1}} = ${tx(x0)}$ et $x_{${n}} = ${tx(x1)}$. Quel majorant de $|x_{${n}} - \\ell|$ l'estimation a posteriori fournit-elle ?`,
      ansT.replace('{,}', ','),
      'Estimation a posteriori : $|x_n - \\ell| \\leq \\frac{k}{1 - k}\\,|x_n - x_{n-1}|$, qui découle de $|x_n - \\ell| \\leq k\\,|x_{n-1} - \\ell|$ et de l\'inégalité triangulaire.',
      `Ici $\\frac{k}{1 - k} = ${this.frac(p, q - p)}$ et $|x_{${n}} - x_{${n - 1}}| = ${tx(d / 1000)}$.`,
      `$|x_{${n}} - \\ell| \\leq ${this.frac(p, q - p)} \\times ${tx(d / 1000)} = ${ansT}$. Cette majoration n'utilise que les itérées déjà calculées, contrairement à l'estimation a priori.`,
      { instruction: 'Saisir un nombre décimal, par exemple 0,012.' }
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-13': ['L3-BAN']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-13"] = "f181bc";
