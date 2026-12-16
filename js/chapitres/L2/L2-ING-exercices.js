// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_ING(tier) {
    const more = this._L23_more('L2ING', tier);
    if (more) return more;
    if (tier === 1) {
      const fam = this.randChoice(['inf', 'zero']);
      let p, q;
      if (fam === 'inf') {
        do { q = this.randInt(1, 4); p = this.randInt(q + 1, 4 * q + 2); } while (this.gcd(p, q) !== 1);
      } else {
        do { q = this.randInt(2, 5); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
      }
      const alpha = this.frac(p, q);
      const xa = q === 1 ? `x^${p}` : `x^{${alpha}}`;
      const val = fam === 'inf' ? this.frac(q, p - q) : this.frac(q, q - p);
      const I = fam === 'inf' ? `\\int_1^{+\\infty} \\frac{dx}{${xa}}` : `\\int_0^1 \\frac{dx}{${xa}}`;
      return this.makeMcq('L2-ING', 1, 'Intégrale de Riemann de référence',
        'Calculer $\\int \\frac{dx}{x^{\\alpha}}$ en $+\\infty$ ou en $0$',
        `Justifier la convergence et calculer $I = ${I}$.`,
        `$I = ${val}$`,
        [fam === 'inf' ? this.frac(q, q - p) : this.frac(q, p - q), this.frac(p, q), this.frac(q, p), this.frac(q, p + q), 'Diverge'].map((x) => x === 'Diverge' ? 'L\'intégrale diverge' : `$I = ${x}$`),
        fam === 'inf' ? '$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha > 1$.' : '$\\int_0^1 \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha < 1$.',
        `Une primitive de $x^{-\\alpha}$ est $\\frac{x^{1 - \\alpha}}{1 - \\alpha}$ avec ici $\\alpha = ${alpha}$.`,
        fam === 'inf'
          ? `$\\alpha = ${alpha} > 1$ : $\\int_1^{A} \\frac{dx}{${xa}} = \\frac{1 - A^{1 - \\alpha}}{\\alpha - 1} \\to \\frac{1}{\\alpha - 1} = ${val}$.`
          : `$\\alpha = ${alpha} < 1$ : $\\int_{\\varepsilon}^{1} \\frac{dx}{${xa}} = \\frac{1 - \\varepsilon^{1 - \\alpha}}{1 - \\alpha} \\to \\frac{1}{1 - \\alpha} = ${val}$.`
      );
    }
    if (tier === 2) {
      const n = this.randInt(0, 3), a = this.randInt(1, 5);
      const fact = [1, 1, 2, 6][n];
      const ex = `e^{${this.coefStr(-a, 'x')}}`;
      const integrand = n === 0 ? ex : `${this.pow('x', n)} ${ex}`;
      const ans = this.frac(fact, a ** (n + 1));
      return this.makeMcq('L2-ING', 2, 'Intégrale généralisée avec exponentielle',
        'Calculer $\\int_0^{+\\infty} x^n e^{-ax} \\, dx$ par intégrations par parties',
        `Calculer $I = \\int_0^{+\\infty} ${integrand} \\, dx$.`,
        `$I = ${ans}$`,
        [this.frac(fact, a ** n), this.frac(1, a ** (n + 1)), this.frac(fact * a, 1), this.frac(n + 1, a ** (n + 1)), this.frac(fact, a ** (n + 2))].map((x) => `$I = ${x}$`),
        n === 0 ? `Une primitive de $${ex}$ est $${a === 1 ? '-' : this.frac(-1, a)}${ex}$.` : 'Intègre par parties en dérivant la puissance de $x$ (les termes de bord sont nuls).',
        '$\\int_0^{+\\infty} x^n e^{-ax} \\, dx = \\frac{n!}{a^{n+1}}$ (récurrence sur $n$).',
        `Par ${n === 0 ? 'calcul direct' : `$${n}$ intégration${n > 1 ? 's' : ''} par parties`}, $I = \\frac{${n}!}{${a}^{${n + 1}}} = ${ans}$.`.replace(`^{1}`, '')
      );
    }
    if (tier === 3) {
      const p = this.randInt(0, 3), q = this.randInt(Math.max(p, 1), p + 3), c = this.randInt(1, 5);
      const d = q - p;
      const numer = p === 0 ? '1' : this.pow('x', p);
      const eq = d === 0 ? '1' : `\\frac{1}{${this.pow('x', d)}}`;
      const S = {
        conv: `Converge : $f(x) \\sim ${eq}$ en $+\\infty$, intégrable (Riemann, exposant $> 1$)`,
        div: `Diverge : $f(x) \\sim ${eq}$ en $+\\infty$, non intégrable (exposant $\\leq 1$)`,
        fake: 'Converge car $f(x) \\to 0$ en $+\\infty$',
        cont: 'Converge car $f$ est continue sur $[1 ; +\\infty[$',
        nc: 'On ne peut pas conclure sans calculer une primitive de $f$'
      };
      const kind = d >= 2 ? 'conv' : 'div';
      return this.makeMcq('L2-ING', 3, 'Nature d\'une intégrale généralisée',
        'Utiliser le critère d\'équivalence pour les fonctions positives',
        `Quelle est la nature de $\\int_1^{+\\infty} f(x) \\, dx$ avec $f(x) = \\frac{${numer}}{${this.pow('x', q)} + ${c}}$ ?`,
        S[kind], Object.keys(S).filter((k) => k !== kind && !(kind === 'div' && d === 0 && k === 'fake')).map((k) => S[k]),
        '$f$ est continue et positive sur $[1 ; +\\infty[$ : cherche un équivalent en $+\\infty$.',
        '$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha > 1$.',
        `$f(x) \\sim ${eq}$ en $+\\infty$. ${d >= 2 ? `Exposant $${d} > 1$ : l'intégrale converge` : `Exposant $${d} \\leq 1$ : l'intégrale diverge`} (critère d'équivalence pour les fonctions positives).`
      );
    }
    const alphas = [[1, 2], [1, 1], [2, 1], [3, 2], [3, 1]];
    const betas = [[-1, 1], [1, 2], [1, 1], [2, 1], [3, 1]];
    const [ap, aq] = this.randChoice(alphas);
    const [bp, bq] = this.randChoice(betas);
    const al = ap / aq, be = bp / bq;
    const aStr = this.frac(ap, aq), bStr = this.frac(bp, bq);
    const xa = this.pow('x', aStr);
    const lnPow = (e) => e === '1' ? '\\ln x' : `(\\ln x)^{${e}}`;
    let fx;
    if (be < 0) fx = `\\frac{${lnPow(this.frac(-bp, bq))}}{${xa}}`;
    else fx = `\\frac{1}{${xa} ${lnPow(bStr)}}`;
    const kind = al > 1 ? 'a' : al < 1 ? 'c' : be > 1 ? 'b' : 'd';
    const S = {
      a: 'Converge (car $\\alpha > 1$)',
      b: 'Converge (car $\\alpha = 1$ et $\\beta > 1$)',
      c: 'Diverge (car $\\alpha < 1$)',
      d: 'Diverge (car $\\alpha = 1$ et $\\beta \\leq 1$)'
    };
    return this.makeMcq('L2-ING', 4, 'Intégrales de Bertrand',
      'Discuter la nature de $\\int_2^{+\\infty} \\frac{dx}{x^{\\alpha}(\\ln x)^{\\beta}}$',
      `Quelle est la nature de $\\int_2^{+\\infty} ${fx} \\, dx$ ? (On l'écrit sous la forme $\\frac{1}{x^{\\alpha}(\\ln x)^{\\beta}}$.)`,
      S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
      `Identifie $\\alpha = ${aStr}$ et $\\beta = ${bStr}$.`,
      'Si $\\alpha \\neq 1$, le logarithme est négligeable devant toute puissance ; si $\\alpha = 1$, le changement de variable $u = \\ln x$ ramène à une intégrale de Riemann en $u$.',
      kind === 'a' ? `$\\alpha = ${aStr} > 1$ : on compare à $\\frac{1}{x^{\\gamma}}$ avec $1 < \\gamma < \\alpha$, l'intégrale converge.`
        : kind === 'c' ? `$\\alpha = ${aStr} < 1$ : $\\frac{1}{x^{\\alpha}(\\ln x)^{\\beta}}$ domine $\\frac{1}{x}$ au voisinage de $+\\infty$, l'intégrale diverge.`
          : `$\\alpha = 1$ : avec $u = \\ln x$, on obtient $\\int_{\\ln 2}^{+\\infty} \\frac{du}{u^{\\beta}}$, avec $\\beta = ${bStr}$ : ${kind === 'b' ? 'convergente car $\\beta > 1$' : 'divergente car $\\beta \\leq 1$'}.`
    );
  },
_L2ING_fams(tier) {
    return {
      1: [this._L2ING_shift, this._L2ING_alpha],
      2: [this._L2ING_ippExp, this._L2ING_gaussOdd],
      3: [this._L2ING_threshold, this._L2ING_finite],
      4: [this._L2ING_bertrandVal, this._L2ING_count]
    }[tier];
  },
_L2ING_shift() {
    const k = this.randInt(2, 4), a = this.randInt(0, 3), b = this.randInt(1, 3), c = this.randInt(1, 6);
    const num = c, den = (k - 1) * (a + b) ** (k - 1);
    return this.makeMcq('L2-ING', 1, 'Intégrale impropre d\'une puissance',
      'Calculer une intégrale convergente sur $[a ; +\\infty[$',
      `Calculer $I = \\int_{${a}}^{+\\infty} \\frac{${c}}{(x + ${b})^{${k}}} \\, dx$.`,
      `$I = ${this.frac(num, den)}$`,
      [this.frac(c, k * (a + b) ** (k - 1)), this.frac(c, (k - 1) * (a + b) ** k), this.frac(c, (a + b) ** (k - 1)), this.frac(-num, den)].map((x) => `$I = ${x}$`),
      `Une primitive de $(x + ${b})^{-${k}}$ est $\\frac{(x + ${b})^{-${k - 1}}}{-${k - 1}}$.`.replace('{-1}}{-1}', '{-1}}{-1}'),
      'Calcule l\'intégrale sur $[a ; A]$, puis fais tendre $A$ vers $+\\infty$.',
      `$\\int_{${a}}^{A} \\frac{${c} \\, dx}{(x + ${b})^{${k}}} = ${c === k - 1 ? '' : this.frac(c, k - 1)}\\left(${this.frac(1, (a + b) ** (k - 1))} - \\frac{1}{${this.pow(`(A + ${b})`, k - 1)}}\\right) \\to ${this.frac(num, den)}$ quand $A \\to +\\infty$.`
    );
  },
_L2ING_alpha() {
    const p = this.randInt(0, 3), q = p + this.randInt(1, 4), c = this.randInt(1, 5), d = this.randInt(1, 5);
    const N = p === 0 ? String(d + 1) : this.poly([[1, p === 1 ? 'x' : `x^${p}`], [d, '']]);
    const D = this.poly([[1, q === 1 ? 'x' : `x^${q}`], [c, '']]);
    const al = q - p;
    return this.makeMcq('L2-ING', 1, 'Équivalent de Riemann en $+\\infty$',
      'Trouver l\'exposant $\\alpha$ tel que $f(x) \\sim \\frac{C}{x^{\\alpha}}$',
      `Soit $f(x) = \\frac{${N}}{${D}}$. Déterminer le réel $\\alpha$ tel que $f(x) \\sim \\frac{C}{x^{\\alpha}}$ en $+\\infty$ (avec $C > 0$).`,
      `$\\alpha = ${al}$`,
      [q + p, q, -al, al + 1].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
      'Garde les termes dominants du numérateur et du dénominateur.',
      'L\'intégrale $\\int_1^{+\\infty} f$ converge si et seulement si $\\alpha > 1$ (critère de Riemann par équivalence).',
      `$f(x) \\sim ${p === 0 ? `\\frac{${d + 1}}{x^{${q}}}` : `\\frac{${this.pow('x', p)}}{x^{${q}}} = \\frac{1}{x^{${al}}}`}$ en $+\\infty$, donc $\\alpha = ${al}$ : l'intégrale $\\int_1^{+\\infty} f$ ${al > 1 ? 'converge' : 'diverge'}.`.replace(/x\^\{1\}/g, 'x')
    );
  },
_L2ING_ippExp() {
    const a = this.randInt(-2, 3), b = this.randInt(-3, 3), c = this.randInt(-3, 4), k = this.randInt(1, 3);
    if (a === 0 && b === 0) return this._L2ING_ippExp();
    const num = 2 * a + b * k + c * k * k, den = k ** 3;
    const P = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
    const ex = `e^{${this.coefStr(-k, 'x')}}`;
    return this.makeMcq('L2-ING', 2, 'Intégrale de polynôme × exponentielle',
      'Intégrer par parties sur $[0 ; +\\infty[$',
      `Calculer $I = \\int_0^{+\\infty} (${P}) ${ex} \\, dx$.`,
      `$I = ${this.frac(num, den)}$`,
      [this.frac(a + b * k + c * k * k, den), this.frac(2 * a + b + c, 1), this.frac(num, k * k), this.frac(-num, den)].map((x) => `$I = ${x}$`),
      'Utilise la linéarité et $\\int_0^{+\\infty} x^n e^{-kx} \\, dx = \\frac{n!}{k^{n+1}}$ (intégrations par parties successives).',
      'Les termes de bord des intégrations par parties sont nuls en $0$ (facteur $x$) ou en $+\\infty$ (croissances comparées), sauf le terme constant.',
      `$I = ${this.paren(a)} \\times ${this.frac(2, k ** 3)} + ${this.paren(b)} \\times ${this.frac(1, k ** 2)} + ${this.paren(c)} \\times ${this.frac(1, k)} = ${this.frac(num, den)}$.`
    );
  },
_L2ING_gaussOdd() {
    const n = this.randInt(0, 2), a = this.randInt(1, 4);
    const f = [1, 1, 2][n];
    const ans = this.frac(f, 2 * a ** (n + 1));
    const ex = `e^{${this.coefStr(-a, 'x^2')}}`;
    return this.makeMcq('L2-ING', 2, 'Intégrale de type gaussien (puissance impaire)',
      'Changement de variable $u = ax^2$',
      `Calculer $I = \\int_0^{+\\infty} ${this.pow('x', 2 * n + 1)} ${ex} \\, dx$.`,
      `$I = ${ans}$`,
      [this.frac(f, a ** (n + 1)), this.frac(f, 2 * a ** n), this.frac(f * 2, a ** (n + 1)), this.frac(1, 2 * a)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
      'Pose $u = ' + this.coefStr(a, 'x^2') + '$ : $du = ' + this.coefStr(2 * a, 'x') + ' \\, dx$.',
      'On se ramène à $\\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.',
      `Avec $u = ${this.coefStr(a, 'x^2')}$ : $I = \\frac{1}{${2 * a ** (n + 1)}} \\int_0^{+\\infty} ${n === 0 ? '' : this.pow('u', n) + ' '}e^{-u} \\, du = \\frac{${n}!}{${2 * a ** (n + 1)}} = ${ans}$.`
    );
  },
_L2ING_threshold() {
    const b = this.randInt(2, 7), c = this.randInt(1, 4);
    const ans = b - 2;
    return this._L23_mcq('L2-ING', 3, 'Seuil de convergence d\'une intégrale',
      'Utiliser le critère de Riemann par équivalence',
      `Quel est le plus grand entier $a \\geq 0$ pour lequel $\\int_1^{+\\infty} \\frac{x^a}{x^{${b}} + ${c}} \\, dx$ converge ?`,
      `$a = ${ans}$`,
      [b - 1, b, b + 1, ans - 1].filter((x) => x >= 0 && x !== ans).map((x) => `$a = ${x}$`),
      'L\'intégrande est continu et positif sur $[1 ; +\\infty[$ : cherche un équivalent en $+\\infty$.',
      `$\\frac{x^a}{x^{${b}} + ${c}} \\sim \\frac{1}{x^{${b} - a}}$ : critère de Riemann.`,
      `L'intégrale converge si et seulement si $${b} - a > 1$, c'est-à-dire $a < ${b - 1}$. Le plus grand entier convenable est $a = ${ans}$ (pour $a = ${b - 1}$, l'intégrande est équivalent à $\\frac{1}{x}$ et l'intégrale diverge).`,
      String(ans), 'Saisir la valeur de a.'
    );
  },
_L2ING_finite() {
    const a = this.randInt(-3, 3), k = this.randInt(1, 4), c = this.randInt(1, 5);
    const ans = 2 * c * k;
    const xa = a === 0 ? 'x' : `x ${this.formatSign(-a)}`;
    return this.makeMcq('L2-ING', 3, 'Intégrale impropre en une borne finie',
      'Étudier une singularité intégrable en une borne finie',
      `Justifier la convergence et calculer $I = \\int_{${a}}^{${a + k * k}} \\frac{${c}}{\\sqrt{${xa}}} \\, dx$.`,
      `$I = ${ans}$`,
      [c * k, 4 * c * k, 2 * c * k * k, c * k * k].map((x) => `$I = ${x}$`),
      `En $${a}$, l'intégrande se comporte comme $\\frac{1}{(x - a)^{1/2}}$ : exposant $\\frac{1}{2} < 1$, c'est intégrable (critère de Riemann en une borne finie).`.replace('(x - a)', `(${xa})`),
      `Une primitive de $\\frac{1}{\\sqrt{${xa}}}$ est $2\\sqrt{${xa}}$.`,
      `$\\int_{${a} + \\varepsilon}^{${a + k * k}} \\frac{${c} \\, dx}{\\sqrt{${xa}}} = ${2 * c}\\left(${k} - \\sqrt{\\varepsilon}\\right) \\to ${ans}$ quand $\\varepsilon \\to 0^+$.`
    );
  },
_L2ING_bertrandVal() {
    const k = this.randInt(2, 4), m = this.randInt(1, 3);
    const ans = this.frac(1, (k - 1) * m ** (k - 1));
    const lo = m === 1 ? 'e' : `e^{${m}}`;
    return this.makeMcq('L2-ING', 4, 'Calcul d\'une intégrale de Bertrand',
      'Changement de variable $u = \\ln x$',
      `Calculer $I = \\int_{${lo}}^{+\\infty} \\frac{dx}{x (\\ln x)^{${k}}}$.`,
      `$I = ${ans}$`,
      [this.frac(1, k * m ** (k - 1)), this.frac(1, (k - 1) * m ** k), this.frac(1, m ** (k - 1)), this.frac(1, k - 1 + m)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
      'Pose $u = \\ln x$, d\'où $du = \\frac{dx}{x}$.',
      `On obtient l'intégrale d'une puissance, $\\int \\frac{du}{u^{${k}}}$ sur $[${m} ; +\\infty[$, à calculer à l'aide d'une primitive.`,
      `Avec $u = \\ln x$ : $I = \\int_{${m}}^{+\\infty} \\frac{du}{u^{${k}}} = \\left[-\\frac{1}{${k === 2 ? '' : k - 1}${this.pow('u', k - 1)}}\\right]_{${m}}^{+\\infty} = ${ans}$.`
    );
  },
_L2ING_count() {
    const be = this.randInt(2, 6), lo = this.randInt(-4, -1), hi = this.randInt(be, be + 4);
    let cnt = 0; for (let a = lo; a <= hi; a++) if (a > -1 && a < be - 1) cnt++;
    return this.makeMcq('L2-ING', 4, 'Convergence aux deux bornes',
      'Étudier séparément la convergence en $0$ et en $+\\infty$',
      `Combien d'entiers $a \\in \\{${lo}, \\dots, ${hi}\\}$ rendent convergente l'intégrale $\\int_0^{+\\infty} \\frac{x^a}{1 + x^{${be}}} \\, dx$ ?`,
      `$${cnt}$`,
      [cnt + 1, cnt - 1, be, hi - lo + 1, be - 2].filter((x) => x >= 0 && x !== cnt).map((x) => `$${x}$`),
      'Coupe en $1$ : étudie le comportement en $0^+$ puis en $+\\infty$.',
      `En $0^+$, l'intégrande est équivalent à $x^a$ ; en $+\\infty$, à $x^{a - ${be}}$.`,
      `En $0$ : convergence si et seulement si $a > -1$. En $+\\infty$ : si et seulement si $${be} - a > 1$, soit $a < ${be - 1}$. Les entiers convenables sont ceux de $\\{0, \\dots, ${be - 2}\\}$ : il y en a $${cnt}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-ING"] = "a38f78";
