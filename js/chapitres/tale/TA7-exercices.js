// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA7(tier) {
    const xq = this._lyX('TA7', tier, [2, 3, 2, 2][tier - 1]); if (xq) return xq;
    const T = 'TA7';
    if (tier === 1) {
      const r1 = Math.random();
      if (r1 < 0.3) {
        const a = this.randInt(2, 9); const k = this.randChoice([1, 1, 2, 3, -2]);
        const I = k * (a - 1);
        return this.makeMcq(T, 1, 'Intégrale de l\'exponentielle',
          'Utiliser la primitive $e^{x}$ de $e^{x}$ et $e^{\\ln(a)} = a$',
          `Calculer $I = \\int_{0}^{\\ln(${a})} ${this.coefStr(k, 'e^{x}')} \\, dx$.`,
          `$I = ${I}$`,
          [k * a, k * (a + 1), k * (Math.round(Math.exp(a)) - 1), -I, k * (a - 2)].filter((x, i, arr) => x !== I && arr.indexOf(x) === i).map((x) => `$I = ${x}$`),
          `Une primitive de $${this.coefStr(k, 'e^{x}')}$ est $${this.coefStr(k, 'e^{x}')}$.`,
          `$e^{\\ln(${a})} = ${a}$ et $e^{0} = 1$.`,
          `$I = \\left[${this.coefStr(k, 'e^{x}')}\\right]_{0}^{\\ln(${a})} = ${k === 1 ? '' : k === -1 ? '-' : k}(e^{\\ln(${a})} - e^{0}) = ${k === 1 ? '' : k === -1 ? '-' : k}(${a} - 1) = ${I}$.`
        );
      }
      if (r1 < 0.65) {
        const c = this.randNonZero(-4, 4); const b = this.randInt(1, 6);
        const I = c * b ** 3;
        return this.makeMcq(T, 1, 'Calcul d\'une intégrale par primitive',
          'Calculer $\\int_a^b f(x)\\,dx = F(b) - F(a)$',
          `Calculer l'intégrale $I = \\int_{0}^{${b}} ${this.coefStr(c, 'x^2')} \\, dx$.`,
          `$I = ${this.frac(I, 3)}$`,
          [`$I = ${c * b * b}$`, `$I = ${I}$`, `$I = ${this.frac(I, 2)}$`, `$I = ${2 * c * b}$`, `$I = ${this.frac(c * b * b, 3)}$`, `$I = ${this.frac(I, 6)}$`, `$I = ${this.frac(I + 3 * c, 3)}$`, `$I = ${-c * b * b * b}$`],
          `Une primitive de $${this.coefStr(c, 'x^2')}$ est $${this.coefStr(this.frac(c, 3), 'x^3')}$.`,
          'Applique $I = F(b) - F(0)$.',
          `$I = \\left[${this.coefStr(this.frac(c, 3), 'x^3')}\\right]_{0}^{${b}} = ${this.frac(c, 3) === '1' ? '' : this.frac(c, 3) === '-1' ? '-' : this.frac(c, 3) + ' \\times '}${b}^{3} = ${this.frac(I, 3)}$.`
        );
      }
      const m = this.randNonZero(-5, 5); const p = this.randInt(-6, 6);
      const lo = this.randInt(-3, 2); const hi = this.randInt(lo + 1, 5);
      const num = m * (hi * hi - lo * lo) + 2 * p * (hi - lo);
      const F = this.poly([[this.frac(m, 2), 'x^2'], [p, 'x']]);
      return this.makeMcq(T, 1, 'Calcul d\'une intégrale par primitive',
        'Calculer $\\int_a^b f(x)\\,dx = F(b) - F(a)$',
        `Calculer l'intégrale $I = \\int_{${lo}}^{${hi}} (${this.poly([[m, 'x'], [p, '']])}) \\, dx$.`,
        `$I = ${this.frac(num, 2)}$`,
        [`$I = ${this.frac(m * hi * hi + 2 * p * hi, 2)}$`, `$I = ${m * (hi - lo)}$`, `$I = ${this.frac(m * (hi * hi + lo * lo) + 2 * p * (hi - lo), 2)}$`, `$I = ${m * (hi * hi - lo * lo) + p * (hi - lo)}$`, `$I = ${this.frac(num + 2, 2)}$`, `$I = ${this.frac(-num, 2)}$`, `$I = ${this.frac(num - 2, 2)}$`],
        `Une primitive de la fonction intégrée est $F : x \\mapsto ${F}$.`,
        `Calcule $F(${hi}) - F(${lo})$.`,
        `$I = \\left[${F}\\right]_{${lo}}^{${hi}} = F(${hi}) - F(${lo})${m * lo * lo + 2 * p * lo === 0 ? '' : ` = ${this.frac(m * hi * hi + 2 * p * hi, 2)} - ${this.paren(this.frac(m * lo * lo + 2 * p * lo, 2))}`} = ${this.frac(num, 2)}$.`
      );
    }
    if (tier === 2) {
      const f = this.randInt(1, 3);
      if (f === 1) {
        const k = this.randNonZero(-4, 4);
        const ek = k === 1 ? 'e' : `e^{${k}}`;
        const ans = k === 1 ? 'e - 1' : k === -1 ? '1 - e^{-1}' : k > 0 ? `\\frac{${ek} - 1}{${k}}` : `\\frac{1 - ${ek}}{${-k}}`;
        return this._Tx(this.makeMcq(T, 2, 'Intégrale d\'une exponentielle',
          'Utiliser une primitive de $e^{kx}$',
          `Calculer $I = \\int_{0}^{1} e^{${this.coefStr(k, 'x')}} \\, dx$.`,
          `$I = ${ans}$`,
          [`$I = ${ek} - 1$`.replace('$I = e - 1$', '$I = e + 1$'), `$I = ${Math.abs(k) === 1 ? ek : `\\frac{${ek}}{${Math.abs(k)}}`}$`, `$I = ${k === 1 ? '1 - e' : k > 0 ? `${k}(${ek} - 1)` : k === -1 ? '2(1 - e^{-1})' : `${-k}(1 - ${ek})`}$`, `$I = ${ek} + 1$`, `$I = 1 - ${ek}$`.replace('$I = 1 - e$', '$I = 2 - e$')],
          `Une primitive de $e^{kx}$ est $\\frac{1}{k}e^{kx}$.`,
          `$I = \\left[${this.poly([[this.frac(1, k), `e^{${this.coefStr(k, 'x')}}`]])}\\right]_{0}^{1}$.`,
          `$I = ${k === 1 ? '' : (k === -1 ? '-' : this.frac(1, k)) + '('}${ek} - e^{0}${k === 1 ? '' : ')'} = ${ans}$.`
        ), [this._Tq(1, k), this._Tq(-1, k)], `On écrit $I = \\alpha ${ek} + \\beta$ avec $\\alpha$, $\\beta$ rationnels : saisir (α ; β).`);
      }
      if (f === 2) {
        const a = this.randInt(2, 9); const c = this.randInt(1, 5);
        const ans = this.coefStr(c, `\\ln(${a})`);
        return this._Tx(this.makeMcq(T, 2, 'Intégrale de $\\frac{1}{x}$',
          'Utiliser la primitive $\\ln$ de $\\frac{1}{x}$ sur $]0 ; +\\infty[$',
          `Calculer $I = \\int_{1}^{${a}} \\frac{${c}}{x} \\, dx$.`,
          `$I = ${ans}$`,
          [`$I = ${this.frac(c, a)}$`, `$I = ${this.poly([[c, `\\ln(${a})`], [-c, '']])}$`, `$I = ${this.frac(c * (a * a - 1), 2 * a * a)}$`, `$I = ${this.coefStr(c, `\\ln(${a + 1})`)}$`],
          'Une primitive de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ est $\\ln(x)$.',
          '$\\ln(1) = 0$.',
          `$I = \\left[${this.coefStr(c, '\\ln(x)')}\\right]_{1}^{${a}} = ${this.coefStr(c, `\\ln(${a})`)} - ${this.coefStr(c, '\\ln(1)')} = ${ans}$.`
        ), c, `On écrit $I = \\lambda\\ln(${a})$ : saisir $\\lambda$.`);
      }
      const b = this.randInt(1, 6); const p = this.randInt(-5, 5);
      const mu = this.frac(b * b + 3 * p, 3);
      return this.makeMcq(T, 2, 'Valeur moyenne d\'une fonction',
        'Calculer $\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$',
        `Calculer la valeur moyenne $\\mu$ de la fonction $f(x) = ${this.poly([[1, 'x^2'], [p, '']])}$ sur l'intervalle $[0 ; ${b}]$.`,
        `$\\mu = ${mu}$`,
        [`$\\mu = ${this.frac(b ** 3 + 3 * p * b, 3)}$`, `$\\mu = ${this.frac(b * b + 2 * p, 2)}$`, `$\\mu = ${b * b + p}$`, `$\\mu = ${this.frac(b * b + 3 * p, 6)}$`],
        'La valeur moyenne est $\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.',
        `Une primitive de $f$ est $${this.poly([['\\frac{1}{3}', 'x^3'], [p, 'x']])}$.`,
        b === 1
          ? `$\\int_{0}^{1} f(x)\\,dx = ${mu}$ ; ici $b - a = 1$, donc $\\mu = ${mu}$.`
          : `$\\int_{0}^{${b}} f(x)\\,dx = ${this.frac(b ** 3 + 3 * p * b, 3)}$, donc $\\mu = \\frac{1}{${b}} \\times ${this.paren(this.frac(b ** 3 + 3 * p * b, 3))} = ${mu}$.`
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.6) {
        const r1 = this.randInt(-3, 2); const r2 = this.randInt(r1 + 1, 4);
        const g = this.poly([[r1 + r2, 'x'], [-r1 * r2, '']]);
        const A = this.frac((r2 - r1) ** 3, 6);
        return this.makeMcq(T, 3, 'Aire entre deux courbes',
          'Calculer $\\int_a^b (g - f)$ quand $g \\ge f$',
          `Soient $f(x) = x^2$ et $g(x) = ${g}$. Ces courbes se coupent en $x = ${r1}$ et $x = ${r2}$, et $g \\ge f$ entre ces deux valeurs. Calculer l'aire $\\mathcal{A}$ (en unités d'aire) du domaine compris entre les deux courbes.`,
          `$\\mathcal{A} = ${A}$`,
          [`$\\mathcal{A} = ${this.frac((r2 - r1) ** 3, 3)}$`, `$\\mathcal{A} = ${this.frac((r2 - r1) ** 3, 2)}$`, `$\\mathcal{A} = ${this.frac(r2 ** 3 - r1 ** 3, 3)}$`, `$\\mathcal{A} = ${(r2 - r1) ** 2}$`, `$\\mathcal{A} = ${this.frac((r2 - r1) ** 3, 12)}$`, `$\\mathcal{A} = ${this.frac((r2 - r1) ** 3 + 6, 6)}$`, `$\\mathcal{A} = ${(r2 - r1) ** 3}$`],
          '$\\mathcal{A} = \\int_{a}^{b} (g(x) - f(x))\\,dx$.',
          `$g(x) - f(x) = -(x - ${this.paren(r1)})(x - ${this.paren(r2)})$.`.replace(/x - \((-\d+)\)/g, (m0, v) => `x + ${-v}`).replace('x - 0', 'x'),
          `$\\mathcal{A} = \\int_{${r1}}^{${r2}} (${this.poly([[-1, 'x^2'], [r1 + r2, 'x'], [-r1 * r2, '']])})\\,dx = ${A}$.`
        );
      }
      const s = this.randInt(1, 4); const c = this.randInt(1, 3);
      const A = this.frac(4 * c * s ** 3, 3);
      return this.makeMcq(T, 3, 'Aire sous une parabole',
        'Calculer une aire avec une intégrale',
        `Calculer l'aire $\\mathcal{A}$ (en unités d'aire) du domaine compris entre l'axe des abscisses et la courbe de $f(x) = ${this.poly([[-c, 'x^2'], [c * s * s, '']])}$ pour $x \\in [${-s} ; ${s}]$.`,
        `$\\mathcal{A} = ${A}$`,
        [`$\\mathcal{A} = ${this.frac(2 * c * s ** 3, 3)}$`, `$\\mathcal{A} = ${2 * c * s ** 3}$`, `$\\mathcal{A} = ${this.frac(8 * c * s ** 3, 3)}$`, `$\\mathcal{A} = ${this.frac(4 * c * s ** 3, 3) === '0' ? 1 : c * s ** 3}$`],
        '$f \\ge 0$ sur l\'intervalle : l\'aire est l\'intégrale de $f$.',
        `Une primitive de $f$ est $${this.poly([[this.frac(-c, 3), 'x^3'], [c * s * s, 'x']])}$.`,
        `$\\mathcal{A} = \\int_{${-s}}^{${s}} (${this.poly([[-c, 'x^2'], [c * s * s, '']])})\\,dx = \\left[${this.poly([[this.frac(-c, 3), 'x^3'], [c * s * s, 'x']])}\\right]_{${-s}}^{${s}} = ${A}$.`
      );
    }
    const f = this.randInt(0, 3);
    if (f === 0) {
      const a = this.randInt(-3, 1); const b = a + this.randInt(1, 3); const c = b + this.randInt(1, 3);
      const p = this.randNonZero(-6, 6); const qv = this.randNonZero(-6, 6); const r = this.randNonZero(-6, 6);
      const al = this.randChoice([-3, -2, 2, 3, 4]); const be = this.randChoice([-2, -1, 1, 2, 3]);
      const rev = Math.random() < 0.5;
      const qq = rev ? -qv : qv;
      const I = al * (p + qq) + be * r;
      const lin = this.poly([[al, 'f(x)'], [be, 'g(x)']]);
      return this.makeMcq(T, 4, 'Linéarité et relation de Chasles',
        'Combiner linéarité, relation de Chasles et inversion des bornes',
        `Les fonctions $f$ et $g$ sont continues sur $\\mathbb{R}$ et vérifient $\\int_{${a}}^{${b}} f(x)\\,dx = ${p}$, $\\int_{${rev ? c : b}}^{${rev ? b : c}} f(x)\\,dx = ${qv}$ et $\\int_{${a}}^{${c}} g(x)\\,dx = ${r}$. Calculer $I = \\int_{${a}}^{${c}} (${lin})\\,dx$.`,
        `$I = ${I}$`,
        [al * (p - qq) + be * r, al * (p + qq) - be * r, al * p + be * r, al * (p + qv) + be * r + (rev ? 0 : 2 * al), (al + be) * (p + qq + r)].filter((x) => x !== I).map((x) => `$I = ${x}$`),
        'Utilise la linéarité : $\\int (\\alpha f + \\beta g) = \\alpha\\int f + \\beta\\int g$.',
        `Relation de Chasles : $\\int_{${a}}^{${c}} f = \\int_{${a}}^{${b}} f + \\int_{${b}}^{${c}} f$${rev ? ', et $\\int_{' + b + '}^{' + c + '} f = -\\int_{' + c + '}^{' + b + '} f$' : ''}.`,
        `${rev ? `En inversant les bornes, $\\int_{${b}}^{${c}} f(x)\\,dx = ${qq}$. ` : ''}Par la relation de Chasles, $\\int_{${a}}^{${c}} f(x)\\,dx = ${p} ${this.formatSign(qq)} = ${p + qq}$. Par linéarité, $I = ${al} \\times ${this.paren(p + qq)} ${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be) + ' \\times '}${this.paren(r)} = ${I}$.`
      );
    }
    if (f === 1) {
      const b = this.randInt(-4, 5); const m = this.randInt(1, 3);
      const lin = this.poly([[m, 'x'], [b, '']]);
      const ans = this.poly([[b, 'e'], [m - b, '']]);
      return this._Tx(this.makeMcq(T, 4, 'Intégration par parties',
        'Appliquer $\\int_a^b u\'v = [uv]_a^b - \\int_a^b uv\'$',
        `Calculer $I = \\int_{0}^{1} (${lin})e^{x} \\, dx$.`,
        `$I = ${ans}$`,
        [this.poly([[m + b, 'e'], [-b, '']]), this.poly([[b, 'e'], [-b, '']]), this.poly([[m + b, 'e'], [-b - m, '']]), this.poly([[b - m, 'e'], [2 * m - b, '']]), this.poly([[b + 1, 'e'], [m - b, '']])].map((d) => `$I = ${d}$`),
        `Pose $v(x) = ${lin}$ et $u'(x) = e^{x}$.`,
        `$v'(x) = ${m}$ et $u(x) = e^{x}$.`,
        `$I = \\left[(${lin})e^{x}\\right]_{0}^{1} - \\int_{0}^{1} ${this.coefStr(m, 'e^{x}')}\\,dx = ${this.poly([[m + b, 'e'], [-b, '']])} - ${m === 1 ? '' : m}(e - 1) = ${ans}$.`
      ), [b, m - b], 'On écrit $I = \\alpha e + \\beta$ : saisir (α ; β).');
    }
    if (f === 2) {
      const a = this.randInt(2, 6);
      const ans = this.poly([[a, `\\ln(${a})`], [1 - a, '']]);
      return this._Tx(this.makeMcq(T, 4, 'Intégration par parties',
        'Calculer $\\int_1^a \\ln(x)\\,dx$ par parties',
        `Calculer $I = \\int_{1}^{${a}} \\ln(x) \\, dx$.`,
        `$I = ${ans}$`,
        [this.poly([[a, `\\ln(${a})`], [-a, '']]), this.poly([[a, `\\ln(${a})`]]), this.frac(1, a), this.poly([[a, `\\ln(${a})`], [a - 1, '']])].map((d) => `$I = ${d}$`),
        'Pose $v(x) = \\ln(x)$ et $u\'(x) = 1$.',
        '$v\'(x) = \\frac{1}{x}$ et $u(x) = x$.',
        `$I = \\left[x\\ln(x)\\right]_{1}^{${a}} - \\int_{1}^{${a}} 1\\,dx = ${a}\\ln(${a}) - (${a} - 1) = ${ans}$.`
      ), [a, 1 - a], `On écrit $I = \\alpha\\ln(${a}) + \\beta$ : saisir (α ; β).`);
    }
    const a = this.randInt(2, 5);
    const ans = this.poly([[a - 1, `e^{${a}}`], [1, '']]);
    return this._Tx(this.makeMcq(T, 4, 'Intégration par parties',
      'Appliquer $\\int_a^b u\'v = [uv]_a^b - \\int_a^b uv\'$',
      `Calculer $I = \\int_{0}^{${a}} xe^{x} \\, dx$.`,
      `$I = ${ans}$`,
      [this.poly([[a, `e^{${a}}`]]), this.poly([[a - 1, `e^{${a}}`]]), this.poly([[a + 1, `e^{${a}}`], [-1, '']]), this.poly([[a, `e^{${a}}`], [-1, '']])].map((d) => `$I = ${d}$`),
      'Pose $v(x) = x$ et $u\'(x) = e^{x}$.',
      '$v\'(x) = 1$ et $u(x) = e^{x}$.',
      `$I = \\left[xe^{x}\\right]_{0}^{${a}} - \\int_{0}^{${a}} e^{x}\\,dx = ${a}e^{${a}} - (e^{${a}} - 1) = ${ans}$.`
    ), [a - 1, 1], `On écrit $I = \\alpha e^{${a}} + \\beta$ : saisir (α ; β).`);
  },
_xTA7chas(tier) {
    const a = this.randInt(-3, 1); const b = a + this.randInt(1, 3); const c = b + this.randInt(1, 3);
    const I1 = this.randNonZero(-9, 9); const I2 = this.randNonZero(-9, 9);
    const it = (u, v) => `\\int_{${u}}^{${v}} f(x)\\,\\mathrm{d}x`;
    const v = this.randInt(0, 2);
    const intro = 'Soit $f$ une fonction continue sur $\\mathbb{R}$.';
    if (v === 0) {
      return this.makeExact('TA7', tier, 'Intégrale par la relation de Chasles', 'Utiliser la relation de Chasles',
        `${intro} On sait que $${it(a, b)} = ${I1}$ et $${it(b, c)} = ${I2}$. Calculer $${it(a, c)}$.`,
        String(I1 + I2),
        'Relation de Chasles : $\\int_a^b f + \\int_b^c f = \\int_a^c f$.',
        `Découpe l'intervalle $[${a} ; ${c}]$ en $[${a} ; ${b}]$ et $[${b} ; ${c}]$.`,
        `D'après la relation de Chasles, $${it(a, c)} = ${it(a, b)} + ${it(b, c)} = ${I1} + ${this.paren(I2)} = ${I1 + I2}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (v === 1) {
      const T = I1 + I2;
      return this.makeExact('TA7', tier, 'Intégrale par la relation de Chasles', 'Utiliser la relation de Chasles',
        `${intro} On sait que $${it(a, c)} = ${T}$ et $${it(a, b)} = ${I1}$. Calculer $${it(b, c)}$.`,
        String(I2),
        'Relation de Chasles : $\\int_a^b f + \\int_b^c f = \\int_a^c f$.',
        `Écris $${it(a, c)} = ${it(a, b)} + ${it(b, c)}$.`,
        `D'après la relation de Chasles, $${it(b, c)} = ${it(a, c)} - ${it(a, b)} = ${T} - ${this.paren(I1)} = ${I2}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    return this.makeExact('TA7', tier, 'Intégrale par la relation de Chasles', 'Utiliser la relation de Chasles',
      `${intro} On sait que $${it(a, b)} = ${I1}$ et $${it(b, c)} = ${I2}$. Calculer $${it(c, a)}$.`,
      String(-(I1 + I2)),
      'Relation de Chasles : $\\int_a^b f + \\int_b^c f = \\int_a^c f$ ; de plus, échanger les bornes change le signe.',
      `Calcule d'abord $${it(a, c)}$.`,
      `$${it(a, c)} = ${I1} + ${this.paren(I2)} = ${I1 + I2}$ (relation de Chasles), et $${it(c, a)} = -${it(a, c)} = ${-(I1 + I2)}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA7trig(tier) {
    const B = { 0: ['0', [0, 1], [1, 1]], 6: ['\\frac{\\pi}{6}', [1, 2], [1, 2, 'r3']], 3: ['\\frac{\\pi}{3}', [1, 2, 'r3'], [1, 2]], 2: ['\\frac{\\pi}{2}', [1, 1], [0, 1]], 1: ['\\pi', [0, 1], [-1, 1]] };
    const [fn, lo, hi] = this.randChoice([['cos', 0, 2], ['cos', 0, 6], ['cos', 0, 3], ['cos', 2, 1], ['cos', 6, 2], ['sin', 0, 1], ['sin', 0, 2], ['sin', 0, 3], ['sin', 3, 1], ['sin', 2, 1]]);
    const k = this.randInt(2, 6);
    const tex = (v) => (v[2] ? (v[0] === 1 ? `\\frac{\\sqrt{3}}{${v[1]}}` : `\\frac{${v[0]}\\sqrt{3}}{${v[1]}}`) : this.frac(v[0], v[1]));
    const sinv = (x) => B[x][1]; const cosv = (x) => B[x][2];
    const P = fn === 'cos' ? sinv : cosv;
    const sgn = fn === 'cos' ? 1 : -1;
    const vh = P(hi); const vl = P(lo);
    let ans; let ansTex;
    if (vh[2] || vl[2]) {
      const v = vh[2] ? vh : vl; const s = sgn * (vh[2] ? 1 : -1) * k;
      const g = this.gcd(Math.abs(s), 2); const n = s / g; const d = 2 / g;
      ans = d === 1 ? `${n === 1 ? '' : n === -1 ? '-' : n}√3` : `${n === 1 ? '' : n === -1 ? '-' : n}√3/${d}`;
      ansTex = d === 1 ? `${n === 1 ? '' : n === -1 ? '-' : n}\\sqrt{3}` : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n) === 1 ? '' : Math.abs(n)}\\sqrt{3}}{${d}}`;
      if (v[0] !== 1 || v[1] !== 2) throw new Error('_xTA7trig : valeur inattendue');
    } else {
      const num = sgn * k * (vh[0] * vl[1] - vl[0] * vh[1]); const den = vh[1] * vl[1];
      ans = this._Tq(num, den); ansTex = this.frac(num, den);
    }
    const prim = fn === 'cos' ? `${k}\\sin(x)` : `-${k}\\cos(x)`;
    const F = fn === 'cos' ? '\\sin' : '\\cos';
    const p = (v) => { const t = tex(v); return /^-/.test(t) ? `\\left(${t}\\right)` : t; };
    return this.makeExact('TA7', tier, 'Intégrale d\'une fonction trigonométrique',
      'Calculer une intégrale à l\'aide d\'une primitive de $\\sin$ ou de $\\cos$',
      `Calculer $\\displaystyle\\int_{${B[lo][0]}}^{${B[hi][0]}} ${k}\\${fn}(x)\\,\\mathrm{d}x$.`,
      ans,
      'Une primitive de $\\cos$ est $\\sin$ et une primitive de $\\sin$ est $-\\cos$ ; utilise ensuite les valeurs exactes du cercle trigonométrique.',
      `L'intégrale vaut $\\left[${prim}\\right]_{${B[lo][0]}}^{${B[hi][0]}}$.`,
      `$\\displaystyle\\int_{${B[lo][0]}}^{${B[hi][0]}} ${k}\\${fn}(x)\\,\\mathrm{d}x = \\left[${prim}\\right]_{${B[lo][0]}}^{${B[hi][0]}} = ${sgn > 0 ? '' : '-'}${k}\\left(${F}\\left(${B[hi][0]}\\right) - ${F}\\left(${B[lo][0]}\\right)\\right)${vh[0] === 0 || vl[0] === 0 ? '' : ` = ${sgn > 0 ? '' : '-'}${k}\\left(${tex(vh)} - ${p(vl)}\\right)`} = ${ansTex}$.`,
      { instruction: 'Saisir la valeur exacte : entier, fraction ou racine carrée (par exemple 3√3/2, touche √ ou « sqrt »).' });
  },
_xTA7uun(tier) {
    const n = this.randInt(2, 3);
    if (Math.random() < 0.5) {
      const a = this.randInt(1, 3);
      const num = a * (2 ** (n + 1) - 1); const den = n + 1;
      return this.makeExact('TA7', tier, 'Intégrale d\'une fonction de la forme $u\'u^n$',
        'Reconnaître la dérivée de $u^{n+1}$ pour calculer une intégrale',
        `Calculer $\\displaystyle\\int_{0}^{1} ${2 * a}x\\left(x^2 + 1\\right)^{${n}}\\,\\mathrm{d}x$.`,
        this._Tq(num, den),
        'Reconnais la forme $u\'u^n$, dont une primitive est $\\frac{u^{n+1}}{n+1}$.',
        'Avec $u(x) = x^2 + 1$, on a $u\'(x) = 2x$.',
        `$${2 * a}x\\left(x^2 + 1\\right)^{${n}} = ${a === 1 ? '' : `${a} \\times `}u'(x)u(x)^{${n}}$ avec $u(x) = x^2 + 1$. Une primitive est $${a === 1 ? '' : `${a} \\times `}\\frac{\\left(x^2 + 1\\right)^{${n + 1}}}{${n + 1}}$, donc l'intégrale vaut $${a === 1 ? '' : `${a} \\times `}\\frac{2^{${n + 1}} - 1^{${n + 1}}}{${n + 1}} = ${this.frac(num, den)}$.`,
        { instruction: this._XQ });
    }
    const m = this.randInt(1, 3); const b = this.randInt(1, 2);
    const num = (m + b) ** (n + 1) - b ** (n + 1); const den = n + 1;
    const u = this.poly([[m, 'x'], [b, '']]);
    return this.makeExact('TA7', tier, 'Intégrale d\'une fonction de la forme $u\'u^n$',
      'Reconnaître la dérivée de $u^{n+1}$ pour calculer une intégrale',
      `Calculer $\\displaystyle\\int_{0}^{1} ${m === 1 ? '' : m}\\left(${u}\\right)^{${n}}\\,\\mathrm{d}x$.`,
      this._Tq(num, den),
      'Reconnais la forme $u\'u^n$, dont une primitive est $\\frac{u^{n+1}}{n+1}$.',
      `Avec $u(x) = ${u}$, on a $u'(x) = ${m}$.`,
      `L'intégrande est $u'(x)u(x)^{${n}}$ avec $u(x) = ${u}$. Une primitive est $\\frac{\\left(${u}\\right)^{${n + 1}}}{${n + 1}}$, donc l'intégrale vaut $\\frac{${m + b}^{${n + 1}} - ${b}^{${n + 1}}}{${n + 1}} = ${this.frac(num, den)}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA7: { 1: ['_xTA7chas'], 3: ['_xTA7trig'], 4: ['_xTA7uun'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const cl = (v) => Math.round(v * 1e6) / 1e6;
const lab = (v) => String(cl(v)).replace('.', ',');
const tex = (v) => String(cl(v)).replace('.', '{,}');
const pts = (P) => P.map(([x, y]) => `(${lab(x)} ; ${lab(y)})`).join(', ');
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G3_FILL: 'var(--fig-area, rgba(37, 99, 235, 0.2))',
_G3_FILL2: 'var(--fig-area-2, rgba(220, 38, 38, 0.18))',
_g3Broken(series, label, shade) {
      const all = series.flatMap((s) => s.P);
      const xs = all.map((p) => p[0]);
      const ys = all.map((p) => p[1]);
      const xmin = Math.min(-1, Math.min(...xs) - 1);
      const xmax = Math.max(1, Math.max(...xs) + 1);
      const ymin = Math.min(-1, Math.min(...ys) - 1);
      const ymax = Math.max(1, Math.max(...ys) + 1);
      return this._figPlane({ xmin, xmax, ymin, ymax, label }, (X, Y) => {
        let s = shade ? shade(X, Y) : '';
        series.forEach((S) => {
          const c = S.color || this._G3_C1;
          if (S.step) {
            for (let i = 0; i < S.P.length - 1; i++) {
              const [x0, y] = S.P[i];
              const x1 = S.P[i + 1][0];
              s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${c}" stroke-width="2.4"/>`;
            }
          } else {
            s += `<polyline points="${S.P.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"${S.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
            s += S.P.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="${c}"/>`).join('');
          }
          if (S.name) {
            const [x, y] = S.P[S.labelAt || 0];
            s += this._figT(X(x) + 4, Y(y) + (S.below ? 16 : -7), S.name, { size: 13, weight: 700, fill: c, anchor: 'start' });
          }
        });
        return s;
      });
    },
_g3Shade(P, X, Y) {
      let s = '';
      for (let i = 0; i < P.length - 1; i++) {
        const [x0, y0] = P[i];
        const [x1, y1] = P[i + 1];
        if (y0 === 0 && y1 === 0) continue;
        const fill = y0 + y1 > 0 ? this._G3_FILL : this._G3_FILL2;
        s += `<polygon points="${X(x0)},${Y(0)} ${X(x0)},${Y(y0)} ${X(x1)},${Y(y1)} ${X(x1)},${Y(0)}" fill="${fill}" stroke="none"/>`;
      }
      return s;
    },
_g3StepShade(P, X, Y) {
      let s = '';
      for (let i = 0; i < P.length - 1; i++) {
        const [x0, y] = P[i];
        const x1 = P[i + 1][0];
        s += `<rect x="${X(x0)}" y="${Math.min(Y(0), Y(y))}" width="${X(x1) - X(x0)}" height="${Math.abs(Y(y) - Y(0))}" fill="${y > 0 ? this._G3_FILL : this._G3_FILL2}" stroke="none"/>`;
      }
      return s;
    },
_g3Nodes(n, signed) {
      for (;;) {
        const x0 = this.randInt(-2, 1);
        const P = [];
        for (let i = 0; i <= n; i++) P.push([x0 + i, signed ? this.randInt(-3, 3) : this.randInt(0, 4)]);
        let ok = true;
        for (let i = 0; i < n; i++) if (P[i][1] * P[i + 1][1] < 0) ok = false;
        if (!ok) continue;
        if (signed && !(P.some((p) => p[1] > 0) && P.some((p) => p[1] < 0))) continue;
        if (!signed && P.filter((p) => p[1] > 0).length < 2) continue;
        if (P.every((p) => p[1] === P[0][1])) continue;
        return P;
      }
    },
_g3Pieces(P) {
      const out = [];
      for (let i = 0; i < P.length - 1; i++) out.push((P[i][1] + P[i + 1][1]) / 2);
      return out;
    },
_g3Sum(vals) {
      const nz = vals.filter((v) => v !== 0);
      if (!nz.length) return '0';
      return nz.map((v, i) => (i === 0 ? tex(v) : v < 0 ? `- ${tex(-v)}` : `+ ${tex(v)}`)).join(' ');
    },
_g3TA7aire() {
      const step = Math.random() < 0.35;
      if (step) {
        const x0 = this.randInt(-2, 1);
        const P = [[x0, this.randInt(1, 4)]];
        const k = this.randInt(3, 4);
        for (let i = 0; i < k; i++) {
          const x = P[P.length - 1][0] + this.randChoice([1, 1, 2]);
          let y;
          do { y = this.randInt(1, 4); } while (y === P[P.length - 1][1]);
          P.push([x, y]);
        }
        const a = P[0][0];
        const b = P[P.length - 1][0];
        const rect = [];
        for (let i = 0; i < P.length - 1; i++) rect.push([P[i + 1][0] - P[i][0], P[i][1]]);
        const I = rect.reduce((s, [w, h]) => s + w * h, 0);
        const label = `Fonction en escalier f sur [${a} ; ${b}] : ${rect.map(([w, h], i) => `f(x) = ${h} pour x dans ]${P[i][0]} ; ${P[i + 1][0]}[`).join(', ')}. Le domaine sous la courbe est colorié.`;
        const fig = this._g3Broken([{ P, step: true }], label, (X, Y) => this._g3StepShade(P, X, Y));
        return this.makeExact('TA7', 1, 'Intégrale d\'une fonction en escalier',
          'Interpréter l\'intégrale d\'une fonction positive comme une aire',
          `La fonction $f$ représentée ci-dessous est positive et constante sur chacun des intervalles ouverts délimités par les sauts. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
          String(I),
          'Une fonction en escalier positive délimite avec l\'axe des abscisses une réunion de rectangles : son intégrale est l\'aire totale de ces rectangles.',
          'Le domaine colorié est formé de rectangles : additionne leurs aires (largeur × hauteur).',
          `Le domaine se décompose en rectangles d'aires ${rect.map(([w, h]) => `$${w} \\times ${h} = ${w * h}$`).join(', ')}. Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${rect.map(([w, h]) => w * h).join(' + ')} = ${I}$ unités d'aire.`,
          { instruction: 'Saisir la valeur exacte (un entier).' });
      }
      const P = this._g3Nodes(this.randInt(3, 5), false);
      const a = P[0][0];
      const b = P[P.length - 1][0];
      const pc = this._g3Pieces(P);
      const I = pc.reduce((s, v) => s + v, 0);
      const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Le domaine sous la courbe est colorié.`;
      const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
      return this.makeExact('TA7', 1, 'Intégrale lue comme une aire sous une ligne brisée',
        'Interpréter l\'intégrale d\'une fonction positive comme une aire',
        `La fonction $f$ représentée ci-dessous est positive et affine entre deux points consécutifs marqués. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
        lab(I),
        'Pour une fonction positive, l\'intégrale est l\'aire, en unités d\'aire, du domaine compris entre la courbe, l\'axe des abscisses et les droites verticales aux bornes.',
        'Découpe le domaine colorié en bandes verticales de largeur $1$ : ce sont des trapèzes, des rectangles ou des triangles ; l\'aire d\'un trapèze vaut (petite base + grande base) × hauteur ÷ 2.',
        `Sur chaque intervalle de longueur $1$, l'aire vaut la moyenne des deux ordonnées : ${pc.map((v, i) => `$\\frac{${P[i][1]} + ${P[i + 1][1]}}{2} = ${tex(v)}$`).join(', ')}. Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${this._g3Sum(pc)} = ${tex(I)}$ unités d'aire.`,
        { instruction: 'Saisir la valeur exacte (entier ou décimal), par exemple 7,5.' });
    },
_g3TA7sig() {
      const P = this._g3Nodes(this.randInt(4, 6), true);
      const a = P[0][0];
      const b = P[P.length - 1][0];
      const pc = this._g3Pieces(P);
      const I = pc.reduce((s, v) => s + v, 0);
      const Ap = pc.filter((v) => v > 0).reduce((s, v) => s + v, 0);
      const Am = -pc.filter((v) => v < 0).reduce((s, v) => s + v, 0);
      const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Les domaines entre la courbe et l'axe des abscisses sont coloriés.`;
      const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
      return this.makeExact('TA7', 2, 'Intégrale d\'une fonction qui change de signe',
        'Interpréter une intégrale comme une somme d\'aires comptées algébriquement',
        `La fonction $f$ représentée ci-dessous est affine entre deux points consécutifs marqués. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
        lab(I),
        'Là où $f$ est négative, l\'aire du domaine compris entre la courbe et l\'axe des abscisses compte négativement dans l\'intégrale.',
        'Calcule séparément l\'aire totale au-dessus de l\'axe et l\'aire totale en dessous, puis fais la différence.',
        `Au-dessus de l'axe des abscisses, l'aire totale vaut $${tex(Ap)}$ ; en dessous, elle vaut $${tex(Am)}$ (aires des trapèzes et triangles de largeur $1$). Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${tex(Ap)} - ${tex(Am)} = ${tex(I)}$.`,
        { instruction: 'Saisir la valeur exacte (entier ou décimal, éventuellement négatif), par exemple -2,5.' });
    },
_g3TA7moy() {
      const signed = Math.random() < 0.4;
      const P = this._g3Nodes(this.randInt(3, 6), signed);
      const a = P[0][0];
      const b = P[P.length - 1][0];
      const pc = this._g3Pieces(P);
      const I2 = pc.reduce((s, v) => s + 2 * v, 0);
      const n = b - a;
      const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Les domaines entre la courbe et l'axe des abscisses sont coloriés.`;
      const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
      const m = this._Tq(I2, 2 * n);
      const mt = ftex(I2, 2 * n);
      return this.makeExact('TA7', 3, 'Valeur moyenne lue sur une ligne brisée',
        'Calculer la valeur moyenne d\'une fonction sur un intervalle à l\'aide d\'aires',
        `La fonction $f$ représentée ci-dessous est affine entre deux points consécutifs marqués. Le repère est orthonormé.\n${fig}Déterminer la valeur moyenne $\\mu$ de $f$ sur $[${a} ; ${b}]$.`,
        m,
        `La valeur moyenne de $f$ sur $[${a} ; ${b}]$ est $\\mu = \\frac{1}{${b} - ${this.paren(a)}} \\int_{${a}}^{${b}} f(x)\\,dx$.`,
        `Calcule d'abord l'intégrale à l'aide des aires (${signed ? 'les aires sous l\'axe comptent négativement' : 'trapèzes de largeur $1$'}), puis divise par la longueur de l'intervalle.`,
        `Par les aires : $\\int_{${a}}^{${b}} f(x)\\,dx = ${this._g3Sum(pc)} = ${tex(I2 / 2)}$. L'intervalle a pour longueur $${n}$, donc $\\mu = \\frac{1}{${n}} \\times ${tex(I2 / 2)} = ${mt}$.`,
        { instruction: 'Saisir la valeur exacte (entier, décimal ou fraction irréductible), par exemple 7/4.' });
    },
_g3TA7deux() {
      for (;;) {
        const n = this.randInt(3, 5);
        const x0 = this.randInt(-2, 1);
        const line = Math.random() < 0.5;
        const g0 = this.randInt(-3, 1);
        const gs = this.randChoice([-1, 0, 0, 1]);
        const G = []; const F = [];
        let ok = true;
        for (let i = 0; i <= n; i++) {
          const gy = line ? g0 + gs * i : this.randInt(-3, 1);
          const fy = gy + this.randInt(0, 3);
          if (fy > 4 || gy < -3) ok = false;
          G.push([x0 + i, gy]);
          F.push([x0 + i, fy]);
        }
        if (!ok) continue;
        const D = F.map((p, i) => [p[0], p[1] - G[i][1]]);
        if (D.filter((p) => p[1] > 0).length < 2) continue;
        if (F.every((p, i) => i === 0 || p[1] - F[i - 1][1] === F[1][1] - F[0][1]) && line) continue;
        const pc = this._g3Pieces(D);
        const A = pc.reduce((s, v) => s + v, 0);
        const a = x0;
        const b = x0 + n;
        const lf = F.reduce((bi, p, i) => (p[0] !== 0 && i > 0 && i < n && (bi < 0 || D[i][1] > D[bi][1]) ? i : bi), -1);
        if (lf < 0) continue;
        const label = `Deux lignes brisées sur [${a} ; ${b}]. La courbe C_f relie les points ${pts(F)}. La courbe C_g, en pointillés, relie les points ${pts(G)}. Le domaine compris entre les deux courbes est colorié.`;
        const fig = this._g3Broken([
          { P: G, color: this._G3_C2, dash: true, name: 'C<tspan dy="3" font-size="10">g</tspan>', labelAt: lf, below: true },
          { P: F, name: 'C<tspan dy="3" font-size="10">f</tspan>', labelAt: lf }
        ], label, (X, Y) => `<polygon points="${[...F, ...G.slice().reverse()].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${this._G3_FILL}" stroke="none"/>`);
        return this.makeExact('TA7', 4, 'Aire entre deux courbes lue sur un graphique',
          'Calculer l\'aire comprise entre deux courbes comme une intégrale de f - g',
          `Les fonctions $f$ et $g$ représentées ci-dessous sont affines entre deux points consécutifs marqués, et $f(x) \\ge g(x)$ sur $[${a} ; ${b}]$. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer, en unités d'aire, l'aire $\\mathcal{A}$ du domaine compris entre $\\mathcal{C}_f$, $\\mathcal{C}_g$ et les droites d'équations $x = ${a}$ et $x = ${b}$.`,
          lab(A),
          `Comme $f \\ge g$ sur $[${a} ; ${b}]$, l'aire cherchée est $\\int_{${a}}^{${b}} \\left(f(x) - g(x)\\right)dx$.`,
          'La fonction $f - g$ est elle aussi affine entre deux abscisses entières consécutives : calcule ses valeurs aux nœuds, puis l\'aire sous sa courbe par des trapèzes.',
          `Aux abscisses $${F.map((p) => p[0]).join(' ; ')}$, la fonction $f - g$ prend les valeurs $${D.map((p) => p[1]).join(' ; ')}$. Sur chaque intervalle de longueur $1$, l'aire vaut la moyenne des deux valeurs : $\\mathcal{A} = ${this._g3Sum(pc)} = ${tex(A)}$ unités d'aire.`,
          { instruction: 'Saisir la valeur exacte (entier ou décimal), par exemple 7,5.' });
      }
    }
});
reg('TA7', 1, '_g3TA7aire');
reg('TA7', 2, '_g3TA7sig');
reg('TA7', 3, '_g3TA7moy');
reg('TA7', 4, '_g3TA7deux');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA7() {
      const a = rnd(1, 4), c = a + rnd(1, 4), b = rnd(1, 4), Fb = b * b + c * b, Fa = a * a - c * a;
      return {
        type: 'relations', sujet: 'calculer une intégrale', intro: `${nom()} calcule $I = \\displaystyle\\int_{-${a}}^{${b}} (2x + ${c})\\,dx$ avec la primitive $F(x) = x^2 + ${c}x$.`, fausse: 3, v: { F: (x) => x * x + c * x, I: Fb - Fa },
        lignes: [`$F(${b}) = ${Fb}$`, `$F(-${a}) = ${a * a} - ${a * c} = ${Fa}$`, `$I = ${Fb} - ${-Fa}$`, `$I = ${Fb + Fa}$`],
        pourquoi: `$I = F(${b}) - F(-${a}) = ${Fb} - (${Fa})$ : soustraire un nombre négatif revient à ajouter son opposé.`,
        correction: `$I = ${Fb} + ${-Fa} = ${Fb - Fa}$.`,
        demande: 'Combien vaut $I$ ?', reponse: Fb - Fa, cible: 'I',
        indice: 'Écris la formule avec des parenthèses avant de remplacer.', indice2: 'Que devient $- F(-' + a + ')$ quand $F(-' + a + ')$ est négatif ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_TA7(tier) {
      const COUPLE_FRAC = '\n\n*Écrire un couple de fractions irréductibles, par exemple (1/3 ; 1/2).*';
      const f2 = (n, d) => { const s = ff(n, d); return `${fr(n, d)}${G.gcd(n, d) > 1 ? ` = ${s}` : ''}`; };
      const encadrer = () => {
        const a = rnd(0, 2), l = rnd(1, 3), b = a + l, k = rnd(1, 6), carre = Math.random() < 0.5, c = rnd(1, 5), D = (x) => (carre ? x * x : x) + c;
        const den = carre ? `x^2 + ${c}` : `x + ${c}`, fx = `\\dfrac{${k}}{${den}}`, bas = [k, D(b)], haut = [k, D(a)], t = ([n, d]) => ff(n, d);
        return exo({
          title: 'Encadrer une intégrale par comparaison', skill: 'Encadrer une intégrale à partir d\'un encadrement de la fonction',
          statement: `La fonction $f : x \\mapsto ${fx}$ est décroissante sur $[${a} ; ${b}]$. On note $I = \\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$.\n\nEn encadrant $f$ par son minimum et son maximum sur $[${a} ; ${b}]$, on obtient un encadrement $m' \\leqslant I \\leqslant M'$. Donner le couple $(m' ; M')$.${COUPLE_FRAC}`, answer: `(${qa(k * l, D(b))} ; ${qa(k * l, D(a))})`,
          hint1: `La fonction est décroissante : en quelle borne de l'intervalle atteint-elle son maximum ? son minimum ?`, hint2: 'N\'oublie pas de tenir compte de la longueur de l\'intervalle : l\'intégrale d\'une constante est l\'aire d\'un rectangle.',
          solution: `La fonction $f$ est décroissante sur $[${a} ; ${b}]$ : pour tout $x$ de cet intervalle, $f(${b}) \\leqslant f(x) \\leqslant f(${a})$, avec $f(${b}) = ${t(bas)}$ et $f(${a}) = ${t(haut)}$.\n\nPar croissance de l'intégrale, ${l > 1 ? `comme l'intervalle a pour longueur $${l}$, ` : `comme l'intervalle a pour longueur $1$, `}$${l} \\times ${t(bas)} \\leqslant I \\leqslant ${l} \\times ${t(haut)}$.\n\nDonc $${ff(k * l, D(b))} \\leqslant I \\leqslant ${ff(k * l, D(a))}$.`
        });
      };
      const variation = () => {
        const c = rnd(1, 6), g = pick([[`\\dfrac{x^n}{x + ${c}}`, `x + ${c} > 0`, 'x'], [`\\dfrac{x^n}{x^2 + ${c}}`, `x^2 + ${c} > 0`, 'x'], [`x^n e^{${c > 1 ? c : ''}x}`, `e^{${c > 1 ? c : ''}x} > 0`, 'x'], [`x^n e^{-${c > 1 ? c : ''}x}`, `e^{-${c > 1 ? c : ''}x} > 0`, 'x']]);
        const [A, B, dec, puiss, expr, pos] = pick([['0', '1', true, 'x', g[0], g[1]], ['0', '1', true, 'x', g[0], g[1]], ['1', String(rnd(2, 4)), false, 'x', g[0], g[1]], ['1', 'e', true, '(\\ln x)', c > 1 ? `x^${c}(\\ln x)^n` : 'x(\\ln x)^n', c > 1 ? `x^${c} > 0` : 'x > 0']]);
        const base = puiss === 'x' ? 'x' : '\\ln x', op = dec ? '\\leqslant' : '\\geqslant', non = dec ? '\\geqslant' : '\\leqslant', [oui, faux] = dec ? ['décroissante', 'croissante'] : ['croissante', 'décroissante'];
        return qcm({
          title: 'Sens de variation d\'une suite d\'intégrales', skill: 'Comparer deux intégrales par comparaison de fonctions',
          statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_{${A}}^{${B}} ${expr}\\,dx$. Quel est le sens de variation de la suite $(I_n)$ ?`,
          options: [`Elle est ${oui}, car $${puiss}^{n+1} ${op} ${puiss}^n$ sur $[${A} ; ${B}]$.`, `Elle est ${faux}, car $${puiss}^{n+1} ${non} ${puiss}^n$ sur $[${A} ; ${B}]$.`, `Elle est ${dec ? 'croissante, car on intègre une fonction positive' : 'décroissante, car on intègre une fonction positive'}.`, 'On ne peut pas conclure sans calculer $I_n$ en fonction de $n$.'],
          hint1: `Compare les fonctions intégrées aux rangs $n$ et $n + 1$ sur $[${A} ; ${B}]$.`, hint2: `Sur cet intervalle, compare $${base}$ avec $1$, puis multiplie par une quantité positive.`,
          solution: `Sur $[${A} ; ${B}]$, on a $${dec ? `0 \\leqslant ${base} \\leqslant 1` : `${base} \\geqslant 1`}$. En multipliant par $${puiss}^n$, qui est positif, on obtient $${puiss}^{n+1} ${op} ${puiss}^n$.\n\nDe plus, $${pos}$ sur cet intervalle : l'inégalité est conservée pour les fonctions intégrées.\n\nPar croissance de l'intégrale, $I_{n+1} ${op} I_n$ : la suite est ${oui}. Il n'est pas nécessaire de calculer $I_n$.`
        });
      };
      const relation = () => {
        const a = rnd(2, 6), k = rnd(1, 9);
        return exo({
          title: 'Suite d\'intégrales : relation de récurrence', skill: 'Établir une relation de récurrence par linéarité',
          statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$.\n\nCalculer $I_{${k + 1}} + ${a}I_{${k}}$.${IRR}`, answer: qa(1, k + 1),
          hint1: 'Regroupe les deux intégrales en une seule, par linéarité.', hint2: `Au numérateur, mets $x^{${k}}$ en facteur : une simplification apparaît.`,
          solution: `Par linéarité, $I_{${k + 1}} + ${a}I_{${k}} = \\displaystyle\\int_0^1 \\dfrac{x^{${k + 1}} + ${a}x^{${k}}}{x + ${a}}\\,dx = \\int_0^1 \\dfrac{x^{${k}}(x + ${a})}{x + ${a}}\\,dx = \\int_0^1 x^{${k}}\\,dx$.\n\nOr $\\displaystyle\\int_0^1 x^{${k}}\\,dx = \\left[\\dfrac{x^{${k + 1}}}{${k + 1}}\\right]_0^1 = \\dfrac{1}{${k + 1}}$.\n\nLe même calcul donne, pour tout $n$, la relation $I_{n+1} + ${a}I_n = \\dfrac{1}{n + 1}$.`
        });
      };
      const encadrerSuite = () => {
        const a = rnd(1, 6), k = rnd(2, 9);
        return exo({
          title: 'Encadrer le terme d\'une suite d\'intégrales', skill: 'Encadrer une intégrale par comparaison de fonctions',
          statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$.\n\nEn encadrant $\\dfrac{1}{x + ${a}}$ par son minimum et son maximum sur $[0 ; 1]$, puis en multipliant par $x^{${k}}$, on obtient un encadrement $m' \\leqslant I_{${k}} \\leqslant M'$. Donner le couple $(m' ; M')$.${COUPLE_FRAC}`, answer: `(${qa(1, (a + 1) * (k + 1))} ; ${qa(1, a * (k + 1))})`,
          hint1: `Sur $[0 ; 1]$, entre quelles valeurs $x + ${a}$ est-il compris ? Passe ensuite à l'inverse.`, hint2: `Il reste à calculer l'intégrale de $x^{${k}}$ sur $[0 ; 1]$.`,
          solution: `Sur $[0 ; 1]$, $${a} \\leqslant x + ${a} \\leqslant ${a + 1}$, donc $\\dfrac{1}{${a + 1}} \\leqslant \\dfrac{1}{x + ${a}} \\leqslant ${ff(1, a)}$.\n\nOn multiplie par $x^{${k}}$, qui est positif, puis on intègre. Par croissance de l'intégrale : $\\dfrac{1}{${a + 1}} \\displaystyle\\int_0^1 x^{${k}}\\,dx \\leqslant I_{${k}} \\leqslant ${a > 1 ? `\\dfrac{1}{${a}} ` : ''}\\int_0^1 x^{${k}}\\,dx$, avec $\\displaystyle\\int_0^1 x^{${k}}\\,dx = \\dfrac{1}{${k + 1}}$.\n\nDonc $\\dfrac{1}{${(a + 1) * (k + 1)}} \\leqslant I_{${k}} \\leqslant \\dfrac{1}{${a * (k + 1)}}$.`
        });
      };
      const parParties = () => {
        const k = rnd(1, 6);
        if (Math.random() < 0.5) {
          const m = rnd(1, 5), xm = m > 1 ? `x^${m}` : 'x', F = `\\dfrac{x^${m + 1}}{${m + 1}}`;
          return exo({
            title: 'Suite d\'intégrales et intégration par parties', skill: 'Établir une relation de récurrence par intégration par parties',
            statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_1^e ${xm}(\\ln x)^n\\,dx$.\n\nÀ l'aide d'une intégration par parties, trouver le réel $c$ tel que $I_{${k + 1}} = \\dfrac{e^${m + 1}}{${m + 1}} + c\\,I_{${k}}$.${IRR}`, answer: qa(-(k + 1), m + 1),
            hint1: `Dérive la puissance du logarithme et prends une primitive de $${xm}$.`, hint2: `La dérivée de $(\\ln x)^{${k + 1}}$ se calcule avec la formule $(u^n)' = n\\,u'\\,u^{n-1}$.`,
            solution: `On pose $u'(x) = ${xm}$ et $v(x) = (\\ln x)^{${k + 1}}$, donc $u(x) = ${F}$ et $v'(x) = \\dfrac{${k + 1}}{x}${k > 1 ? `(\\ln x)^{${k}}` : '\\ln x'}$.\n\n$I_{${k + 1}} = \\left[${F}(\\ln x)^{${k + 1}}\\right]_1^e - \\displaystyle\\int_1^e ${F} \\times \\dfrac{${k + 1}}{x}(\\ln x)^{${k}}\\,dx$.\n\nLe crochet vaut $\\dfrac{e^${m + 1}}{${m + 1}}$, car $\\ln e = 1$ et $\\ln 1 = 0$. Dans l'intégrale, $\\dfrac{x^${m + 1}}{x} = ${xm}$.\n\nDonc $I_{${k + 1}} = \\dfrac{e^${m + 1}}{${m + 1}} - ${fr(k + 1, m + 1)}I_{${k}}$ : on trouve $c = ${G.gcd(k + 1, m + 1) > 1 ? `-${fr(k + 1, m + 1)} = ` : ''}${ff(-(k + 1), m + 1)}$.`
          });
        }
        const a = rnd(2, 6);
        return exo({
          title: 'Suite d\'intégrales et intégration par parties', skill: 'Établir une relation de récurrence par intégration par parties',
          statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_0^1 x^n e^{${a}x}\\,dx$.\n\nÀ l'aide d'une intégration par parties, trouver le réel $c$ tel que $I_{${k + 1}} = \\dfrac{e^${a}}{${a}} + c\\,I_{${k}}$.${IRR}`, answer: qa(-(k + 1), a),
          hint1: 'Dérive la puissance de $x$ et prends une primitive de l\'exponentielle.', hint2: `Une primitive de $x \\mapsto e^{ax}$ est $x \\mapsto \\dfrac{e^{ax}}{a}$, pour $a$ non nul.`,
          solution: `On pose $u'(x) = e^{${a}x}$ et $v(x) = x^{${k + 1}}$, donc $u(x) = \\dfrac{e^{${a}x}}{${a}}$ et $v'(x) = ${k + 1}x^{${k}}$.\n\n$I_{${k + 1}} = \\left[\\dfrac{e^{${a}x}}{${a}}x^{${k + 1}}\\right]_0^1 - \\displaystyle\\int_0^1 \\dfrac{e^{${a}x}}{${a}} \\times ${k + 1}x^{${k}}\\,dx$.\n\nLe crochet vaut $\\dfrac{e^${a}}{${a}}$.\n\nDonc $I_{${k + 1}} = \\dfrac{e^${a}}{${a}} - ${fr(k + 1, a)}I_{${k}}$ : on trouve $c = ${G.gcd(k + 1, a) > 1 ? `-${fr(k + 1, a)} = ` : ''}${ff(-(k + 1), a)}$.`
        });
      };
      const majoration = () => {
        const a = pick([1, 2, 4, 5]), p = pick([10, 20, 50, 100, 200, 500, 1000]), N = p / a;
        if (!Number.isInteger(N) || N < 3) return majoration();
        return exo({
          title: 'Majorer une suite d\'intégrales', skill: 'Majorer une intégrale et utiliser la majoration',
          statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$. En minorant $x + ${a}$ par $${a}$ sur $[0 ; 1]$, on obtient une majoration $I_n \\leqslant M_n$, où $M_n$ s'exprime simplement en fonction de $n$.\n\nQuel est le plus petit entier $n$ tel que $M_n \\leqslant ${nb(1 / p)}$ ?`, answer: String(N - 1),
          hint1: `Majore $\\dfrac{x^n}{x + ${a}}$ par une fonction dont tu connais une primitive.`, hint2: 'Exprime $M_n$ en fonction de $n$, puis résous l\'inéquation en passant à l\'inverse : les deux membres sont strictement positifs.',
          solution: `Sur $[0 ; 1]$, $x + ${a} \\geqslant ${a}$, donc $\\dfrac{x^n}{x + ${a}} \\leqslant ${a > 1 ? `\\dfrac{x^n}{${a}}` : 'x^n'}$.\n\nPar croissance de l'intégrale, $I_n \\leqslant ${a > 1 ? `\\dfrac{1}{${a}}` : ''}\\displaystyle\\int_0^1 x^n\\,dx = ${a > 1 ? `\\dfrac{1}{${a}(n + 1)}` : '\\dfrac{1}{n + 1}'}$ : c'est $M_n$.\n\n$M_n \\leqslant ${nb(1 / p)}$ équivaut à $${a > 1 ? `${a}(n + 1)` : 'n + 1'} \\geqslant ${nb(p)}$, soit $n \\geqslant ${nb(N - 1)}$. Le plus petit entier est $${nb(N - 1)}$.`
        });
      };
      return tire(tier, { 2: [encadrer, variation], 3: [relation, encadrerSuite], 4: [parParties, majoration] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA7"] = "b826ea";
