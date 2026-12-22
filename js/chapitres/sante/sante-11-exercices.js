// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {};
DEDICATED['sante-11'] = function (t, id) {
    const k = t === 1 ? R(0, 1) : t === 2 ? R(0, 3) : R(2, 6);
    if (k === 0) {
      const a = pick([2, 4, 6, 8]), b0 = R(2, 7), B = R(2, 5);
      const v = a * B * B / 2 + b0 * B;
      return Q(id, t, 'Calcul d\'une intégrale', 'Calculer une intégrale à l\'aide d\'une primitive',
        `Calculer $\\displaystyle\\int_0^{${B}} (${a}x + ${b0})\\,\\mathrm{d}x$.`,
        `$${v}$`, [`$${a * B + b0}$`, `$${a * B * B + b0 * B}$`, `$${v - b0 * B}$`],
        `Une primitive de $${a}x + ${b0}$ est $F(x) = ${a / 2 === 1 ? '' : a / 2}x^2 + ${b0}x$.`,
        'L\'intégrale vaut $F(b) - F(a)$, avec ici $F(0) = 0$.',
        `$\\displaystyle\\int_0^{${B}} (${a}x + ${b0})\\,\\mathrm{d}x = \\left[${a / 2 === 1 ? '' : a / 2}x^2 + ${b0}x\\right]_0^{${B}} = ${a / 2 * B * B} + ${b0 * B} = ${v}$.`, String(v));
    }
    if (k === 1) {
      const a = pick([2, 4, 6, 10]), b0 = R(1, 9), B = pick([2, 4, 6]);
      const m = a * B / 2 + b0;
      const integ = a * B * B / 2 + b0 * B;
      const coefT = a === 10 ? '' : D(a / 10);
      const primT = `${D(a / 20)}t^2 + ${D(b0 / 10)}t`;
      return Q(id, t, 'Valeur moyenne', 'Calculer la valeur moyenne d\'une fonction sur un intervalle',
        `La température (en °C, écart à $37$ °C) d'un patient est modélisée par $f(t) = ${coefT}t + ${D(b0 / 10)}$ pour $t \\in [0 ; ${B}]$ (en heures). Calculer la valeur moyenne de $f$ sur $[0 ; ${B}]$.`,
        `$${D(m / 10)}$`, [`$${D((a * B + b0) / 10)}$`, `$${D(m * B / 10)}$`, `$${D((a * B / 2) / 10)}$`],
        'La valeur moyenne de $f$ sur $[a ; b]$ est $\\dfrac{1}{b - a}\\displaystyle\\int_a^b f(t)\\,\\mathrm{d}t$.',
        `Une primitive de $f$ est $F(t) = ${primT}$.`,
        `$\\displaystyle\\int_0^{${B}} f(t)\\,\\mathrm{d}t = \\Big[${primT}\\Big]_0^{${B}} = ${D(integ / 10)}$, donc la valeur moyenne est $\\dfrac{${D(integ / 10)}}{${B}} = ${D(m / 10)}$.\nRemarque : pour une fonction affine, on retrouve la moyenne des valeurs aux bornes : $\\dfrac{f(0) + f(${B})}{2} = \\dfrac{${D(b0 / 10)} + ${D((a * B + b0) / 10)}}{2} = ${D(m / 10)}$.`, inp(m / 10));
    }
    if (k === 2) {
      const [C0, kk] = pick([[4, 0.5], [5, 0.25], [8, 0.4], [10, 0.2], [12, 0.25], [6, 0.5], [9, 0.3], [20, 0.4]]);
      const auc = rd(C0 / kk);
      return Q(id, t, 'Aire sous la courbe (AUC)', 'Calculer l\'aire sous la courbe d\'une concentration',
        `Après une injection intraveineuse, la concentration plasmatique d'un médicament est $C(t) = ${C0}e^{-${D(kk)}t}$ (en mg/L, $t$ en heures). On admet que l'aire sous la courbe totale est $\\displaystyle\\lim_{T \\to +\\infty} \\int_0^{T} C(t)\\,\\mathrm{d}t$. Calculer cette aire (en mg·h/L).`,
        `$${D(auc)}$`, [`$${D(C0 * kk)}$`, `$${D(C0 / kk / 2)}$`, `$${D(rd(C0 * Math.LN2 / kk, 2))}$`],
        `Une primitive de $e^{-kt}$ est $-\\dfrac{1}{k}e^{-kt}$.`,
        `$\\displaystyle\\int_0^{T} C(t)\\,\\mathrm{d}t = \\dfrac{${C0}}{${D(kk)}}\\left(1 - e^{-${D(kk)}T}\\right)$ ; faire tendre $T$ vers $+\\infty$.`,
        `$\\displaystyle\\int_0^{T} ${C0}e^{-${D(kk)}t}\\,\\mathrm{d}t = \\dfrac{${C0}}{${D(kk)}}\\left(1 - e^{-${D(kk)}T}\\right) \\xrightarrow[T \\to +\\infty]{} \\dfrac{${C0}}{${D(kk)}} = ${D(auc)}$ mg·h/L.`, inp(auc), 'Saisir le nombre seul.');
    }
    if (k === 3) {
      const ys = [R(4, 9) * 2]; for (let i = 1; i < 5; i++) ys.push(Math.max(1, ys[i - 1] - R(1, 3)));
      if ((ys[0] + ys[4]) % 2) ys[4] += 1;
      const area = (ys[0] + ys[4]) / 2 + ys[1] + ys[2] + ys[3];
      return Q(id, t, 'Méthode des trapèzes', 'Estimer une aire sous la courbe par la méthode des trapèzes',
        `On mesure la concentration d'un médicament (en mg/L) toutes les heures : $\\begin{array}{c|ccccc} t\\ (\\mathrm{h}) & 0 & 1 & 2 & 3 & 4 \\\\ \\hline C & ${ys.join(' & ')} \\end{array}$. Estimer l'aire sous la courbe entre $0$ et $4$ h par la méthode des trapèzes (en mg·h/L).`,
        `$${D(area)}$`, [`$${ys.reduce((s, y) => s + y, 0)}$`, `$${ys[0] + ys[1] + ys[2] + ys[3]}$`, `$${D(area + (ys[0] + ys[4]) / 2)}$`],
        'Chaque trapèze a une largeur de 1 h et une aire égale à la moyenne de ses deux hauteurs.',
        'Les mesures extrêmes comptent pour moitié, les mesures intermédiaires en entier.',
        `$\\mathcal{A} \\approx 1 \\times \\left(\\dfrac{${ys[0]} + ${ys[4]}}{2} + ${ys[1]} + ${ys[2]} + ${ys[3]}\\right) = ${D(area)}$ mg·h/L.`, inp(area));
    }
    if (k === 4) {
      const [dose, auc] = pick([[500, 50], [400, 80], [600, 40], [250, 25], [1000, 125], [300, 60]]);
      const cl = dose / auc;
      return Q(id, t, 'Clairance', 'Exploiter une aire sous la courbe : clairance',
        `Après l'injection intraveineuse d'une dose de $${dose}$ mg, l'aire sous la courbe des concentrations vaut $${auc}$ mg·h/L. La clairance totale est $CL = \\dfrac{\\text{dose}}{\\text{AUC}}$. Calculer $CL$ en L/h.`,
        `$${D(cl)}$`, [`$${D(auc / dose)}$`, `$${dose * auc}$`, `$${D(cl * 10)}$`],
        'Appliquer la formule donnée avec des unités cohérentes.',
        'mg divisé par mg·h/L donne des L/h.',
        `$CL = \\dfrac{${dose}}{${auc}} = ${D(cl)}$ L/h.`, inp(cl), 'Saisir le nombre seul, en L/h.');
    }
    if (k === 6) {
      if (Math.random() < 0.5) {
        const [aIV, aOr] = pick([[50, 40], [80, 60], [40, 24], [120, 90], [60, 30], [100, 70], [25, 20], [90, 54]]);
        const F = rd(aOr / aIV);
        return Q(id, t, 'Biodisponibilité', 'Calculer une biodisponibilité à partir de deux aires sous la courbe',
          `Un même patient reçoit la même dose d'un médicament, une fois par voie intraveineuse, une autre fois par voie orale. Les aires sous la courbe des concentrations valent $${aIV}$ mg·h/L par voie intraveineuse et $${aOr}$ mg·h/L par voie orale. Calculer la biodisponibilité $F$ du médicament par voie orale (nombre décimal entre $0$ et $1$).`,
          `$${D(F)}$`, distinct(F, [rd(1 - F), rd(aOr / (aIV + aOr), 2), rd(F / 2, 2), rd((aIV - aOr) / aOr, 2), rd(F * F, 2), rd(aOr / 100, 2), rd(F > 0.5 ? F - 0.1 : F + 0.1, 2)]).filter((v) => v > 0 && v < 1).slice(0, 3).map((v) => `$${D(v)}$`),
          'La biodisponibilité est la fraction de la dose qui atteint la circulation générale : on compare les aires sous la courbe obtenues à dose égale par voie orale et par voie intraveineuse (pour laquelle $F = 1$).',
          `$F = \\dfrac{\\text{AUC}_{\\text{orale}}}{\\text{AUC}_{\\text{IV}}}$, avec $\\text{AUC}_{\\text{orale}} = ${aOr}$ et $\\text{AUC}_{\\text{IV}} = ${aIV}$.`,
          `$F = \\dfrac{${aOr}}{${aIV}} = ${D(F)}$ : seuls $${D(rd(F * 100))}\\,\\%$ de la dose prise par voie orale atteignent la circulation générale.`, inp(F), 'Saisir un nombre décimal.');
      }
      const [F, dose, auc] = pick([[0.8, 500, 40], [0.5, 400, 25], [0.6, 300, 36], [0.75, 400, 60], [0.9, 1000, 150], [0.4, 250, 20], [0.7, 600, 84]]);
      const cl = rd(F * dose / auc);
      return Q(id, t, 'Clairance et biodisponibilité', 'Calculer une clairance après une prise par voie orale',
        `Un patient prend par voie orale une dose de $${dose}$ mg d'un médicament dont la biodisponibilité est $F = ${D(F)}$. L'aire sous la courbe des concentrations vaut $${auc}$ mg·h/L. Calculer la clairance totale $CL$ en L/h.`,
        `$${D(cl)}$`, distinct(cl, [rd(dose / auc, 2), rd(dose / (F * auc), 2), rd(F * auc / dose, 3)]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Par voie orale, seule la fraction $F$ de la dose atteint la circulation générale : la dose effective est $F \\times D$.',
        `$CL = \\dfrac{F \\times D}{\\text{AUC}}$, avec $F \\times D = ${D(F)} \\times ${dose} = ${D(rd(F * dose))}$ mg.`,
        `$CL = \\dfrac{${D(rd(F * dose))}}{${auc}} = ${D(cl)}$ L/h.`, inp(cl), 'Saisir le nombre seul, en L/h.');
    }
    const n = R(1, 3), A = pick([8, 16, 24, 40, 80]);
    const part = rd(A * (1 - 2 ** -n));
    return Q(id, t, 'Aire et demi-vie', 'Calculer une intégrale d\'exponentielle et l\'interpréter',
      `La concentration d'un médicament est $C(t) = C_0e^{-kt}$, avec une demi-vie $T_{1/2} = \\dfrac{\\ln 2}{k}$, et l'aire totale sous la courbe vaut $\\dfrac{C_0}{k} = ${A}$ mg·h/L. Calculer l'aire sous la courbe entre $t = 0$ et $t = ${n === 1 ? 'T_{1/2}' : n + 'T_{1/2}'}$.`,
      `$${D(part)}$`, [`$${D(A / 2 ** n)}$`, `$${D(A * n / (n + 1))}$`, `$${D(A / 2)}$`].filter((x) => x !== `$${D(part)}$`),
      `$\\displaystyle\\int_0^{T} C_0e^{-kt}\\,\\mathrm{d}t = \\dfrac{C_0}{k}\\left(1 - e^{-kT}\\right)$.`,
      `Pour $T = ${n === 1 ? '' : n}T_{1/2}$, $e^{-kT} = 2^{-${n}}$.`,
      `$\\mathcal{A} = ${A}\\left(1 - \\dfrac{1}{${2 ** n}}\\right) = ${D(part)}$ mg·h/L : ${n === 1 ? 'la moitié' : 'l\'essentiel'} de l'exposition totale.`, inp(part));
  };
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {
'sante-11': /par parties/
};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
    const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
    const saved = {};
    if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
    try {
      for (let essai = 0; essai < 30; essai++) {
        const src = pick(lycee);
        const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
        let q = null;
        try {
          q = window.MathsAdvancedGenerators.generate(src, srcTier);
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) continue;
        const txt = `${q.title || ''} ${q.statement}`;
        const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
        if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
        return q;
      }
      return null;
    } finally {
      if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
    }
  }
const SOURCES = {
'sante-11': ['TA7']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
    SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
    SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
    _santeGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
      const ded = DEDICATED[chapterId];
      let useDed = ded && (!lycee.length || Math.random() < 0.67);
      let q = null;
      try {
        if (useDed) q = ded(t, chapterId);
        else if (lycee.length) {
          q = lyceeDraw(chapterId, t, lycee);
          if (!q && ded) { useDed = true; q = ded(t, chapterId); }
        }
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._santeGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };
const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false;
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
const surdosage = () => {
    const p = pick([25, 50, 75, 100, 125, 150, 250]), f = pick([10, 100, 1000]);
    return ex('Repérer un surdosage', 'Comparer deux doses écrites dans des unités différentes',
      `Une prescription indique $${p}$ **microgrammes** de médicament A. La dose préparée est de $${nb(p * f / 1000)}$ **mg**.\n\n**Par combien la dose prescrite a-t-elle été multipliée ?**`, f,
      'Écris les deux doses dans la même unité avant de les comparer.', '$1$ mg $= 1\\,000$ µg. Le facteur est la dose préparée divisée par la dose prescrite.',
      `Dose préparée : $${nb(p * f / 1000)}$ mg $= ${nb(p * f)}$ µg.\n\n$\\dfrac{${nb(p * f)}}{${p}} = ${nb(f)}$ : la dose préparée est $${nb(f)}$ fois trop forte.\n\n**Contrôle.** $${p}$ µg s'écrit $${nb(p / 1000)}$ mg : une virgule mal placée suffit à provoquer cette erreur. C'est pourquoi on écrit « microgrammes » en toutes lettres.`, { placeholder: 'Un entier' });
  };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const unTrapeze = () => {
    const h = pick([0.5, 1, 2, 3, 4, 6]), a = rnd(4, 30), b = rnd(1, 29);
    if (a === b) return unTrapeze();
    const t = rnd(1, 6), v = (a + b) / 2 * h;
    return ex('Aire d\'un seul trapèze', 'Calculer l\'aire d\'un trapèze', `À $t = ${t}$ h, la concentration d'un médicament est de $${a}$ mg/L ; à $t = ${nb(t + h)}$ h, elle est de $${b}$ mg/L.\n\n**Quelle est l'aire du trapèze correspondant, en mg·h/L ?**`, v,
      'Les deux concentrations sont les bases du trapèze ; sa hauteur est une durée.', 'Aire $=$ moyenne des deux bases $\\times$ hauteur.',
      `Durée : $${nb(t + h)} - ${t} = ${nb(h)}$ h. Moyenne des deux concentrations : $\\dfrac{${a} + ${b}}{2} = ${nb((a + b) / 2)}$ mg/L.\n\nAire : $${nb((a + b) / 2)} \\times ${nb(h)} = ${nb(v)}$ mg·h/L.`);
  };
const aucC0k = () => {
    let C0, k; do { C0 = pick([4, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 40]); k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]); } while (arr(C0 / k, 1) !== G.roundNum(C0 / k, 8));
    return ex('Aire totale d\'une élimination exponentielle', 'Utiliser la formule $\\dfrac{C_0}{k}$', `Après une injection intraveineuse, $C(t) = ${C0}\\,e^{-${nb(k)}t}$ (en mg/L, $t$ en heures).\n\n**Quelle est l'aire totale sous la courbe, de $0$ à l'infini, en mg·h/L ?**`, C0 / k,
      'Repère $C_0$ et $k$ dans l\'expression de $C(t)$.', 'Pour $C(t) = C_0\\,e^{-kt}$, l\'aire totale est $\\dfrac{C_0}{k}$.',
      `$C_0 = ${C0}$ et $k = ${nb(k)}$ : $\\text{AUC} = \\dfrac{${C0}}{${nb(k)}} = ${nb(C0 / k)}$ mg·h/L.\n\nLe signe « moins » appartient à l'exposant : $k$ est positif, et l'aire aussi.`);
  };
const bioF = () => {
    const F = pick([20, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90]), I = 20 * rnd(2, 15), O = I * F / 100;
    return ex('Biodisponibilité à dose égale', 'Comparer deux aires', `La même dose de médicament A donne une aire sous la courbe de $${I}$ mg·h/L par voie intraveineuse et de $${nb(O)}$ mg·h/L par voie orale.\n\n**Quelle est la biodisponibilité par voie orale, en pourcentage ?**`, F,
      'La voie intraveineuse est la référence : toute la dose arrive dans le sang.', '$F = \\dfrac{\\text{AUC}_{\\text{orale}}}{\\text{AUC}_{\\text{IV}}}$ à dose égale.',
      `$F = \\dfrac{${nb(O)}}{${I}} = ${nb(F / 100)}$, soit $${F}$ %.\n\nUne biodisponibilité ne peut pas dépasser $100$ % : si tu trouves plus, le quotient est inversé.`);
  };
const aireBrisee = () => {
    let t, c, u, S; do { u = pick([1, 2, 5]); t = [0, 1, 2, 4, 8].map((x) => x); c = [0, rnd(2, 6), rnd(5, 8), rnd(3, 6), rnd(1, 2)].map((x) => x * u); S = 0; for (let i = 1; i < 5; i++) S += (c[i] + c[i - 1]) / 2 * (t[i] - t[i - 1]); } while (c[2] <= c[1] || c[3] >= c[2]);
    const g = repere(8, 1, 8 * u, u, 't (h)', 'C (mg/L)');
    return ex('Aire sous une ligne brisée', 'Appliquer la méthode des trapèzes sur une figure', `On a relié par des segments cinq mesures de concentration.${svg(g.w, g.h, `Ligne brisée passant par les points ${t.map((x, i) => `(${x} ; ${c[i]})`).join(', ')}. Le temps est en heures, la concentration en mg/L.`, g.b + `<path d="M${g.X(0)},${g.Y(0)} ${t.map((x, i) => `L${R1(g.X(x))},${R1(g.Y(c[i]))}`).join(' ')} L${g.X(8)},${g.Y(0)} Z" fill="${BLEU}" fill-opacity="0.15"/><path d="${t.map((x, i) => `${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(c[i]))}`).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.4"/>` + t.map((x, i) => dot(g.X(x), g.Y(c[i]))).join(''))}**Quelle est l'aire sous cette ligne entre $0$ et $8$ h, en mg·h/L ?**`, S,
      'Découpe la figure en quatre morceaux, un par segment. Les durées ne sont pas toutes égales.', 'Pour chaque morceau : moyenne des deux concentrations $\\times$ durée.',
      `${t.slice(1).map((x, i) => `De $${t[i]}$ à $${x}$ h : $\\dfrac{${c[i]} + ${c[i + 1]}}{2} \\times ${x - t[i]} = ${nb((c[i] + c[i + 1]) / 2 * (x - t[i]))}$.`).join('\n\n')}\n\nTotal : $${nb(S)}$ mg·h/L.`);
  };
const clairance = () => {
    let D, A; do { D = pick([100, 200, 250, 300, 400, 500, 600, 800, 1000]); A = pick([20, 25, 40, 50, 80, 100, 125, 160, 200]); } while (arr(D / A, 2) !== G.roundNum(D / A, 8) || D / A > 25 || D / A < 1);
    return ex('Clairance après une injection', 'Relier dose, aire et clairance', `Une injection intraveineuse de $${nb(D)}$ mg de médicament A donne une aire sous la courbe de $${A}$ mg·h/L.\n\n**Quelle est la clairance, en L/h ?**`, D / A,
      'La clairance est un volume par unité de temps : quelle division donne des L/h ?', '$CL = \\dfrac{\\text{Dose}}{\\text{AUC}}$.',
      `$CL = \\dfrac{${nb(D)}}{${A}} = ${nb(D / A)}$ L/h.\n\n**Unités.** mg divisés par mg·h/L donnent bien des L/h : chaque heure, l'équivalent de $${nb(D / A)}$ L de sang est débarrassé du médicament.`);
  };
const jugerAUC = (tier) => {
    let C0, k, D; do { C0 = pick([5, 8, 10, 12, 16, 20]); k = pick([0.1, 0.2, 0.25, 0.4, 0.5]); D = pick([100, 200, 400, 500]); } while (arr(C0 / k, 1) !== G.roundNum(C0 / k, 8) || arr(D * k / C0, 2) !== G.roundNum(D * k / C0, 8));
    const A = C0 / k, T = arr(Math.log(2) / k, 1);
    return juger('Aire sous la courbe : juger des affirmations', 'Interpréter une aire sous la courbe', `Après l'injection intraveineuse de $${D}$ mg de médicament A, $C(t) = ${C0}\\,e^{-${nb(k)}t}$ (en mg/L, $t$ en heures).`,
      () => [
        C((y) => `L'aire totale sous la courbe est de $${y}$ mg·h/L.`, A, [C0 * k, D / C0], `$\\dfrac{C_0}{k} = \\dfrac{${C0}}{${nb(k)}} = ${nb(A)}$.`),
        C((y) => `La clairance est de $${y}$ L/h.`, D / A, [A / D, D / C0], `$\\dfrac{\\text{Dose}}{\\text{AUC}} = \\dfrac{${D}}{${nb(A)}} = ${nb(D / A)}$.`),
        P('Si on double la dose, l\'aire totale double.', true, '$C_0$ double et $k$ ne change pas : $\\dfrac{C_0}{k}$ double.'),
        P('Si on double la dose, la clairance double.', false, 'La dose et l\'aire doublent toutes les deux : leur quotient ne change pas.'),
        P(`Entre $0$ et une demi-vie (environ $${nb(T)}$ h), on a la moitié de l'aire totale.`, true, 'L\'aire de $0$ à $T$ est $\\dfrac{C_0}{k}\\left(1 - e^{-kT}\\right)$, et $e^{-kT} = \\dfrac{1}{2}$.'),
        P('La courbe ne touche jamais l\'axe, donc l\'aire totale est infinie.', false, `L'aire jusqu'à l'instant $T$ tend vers une limite finie, $${nb(A)}$.`),
        P('Une élimination plus rapide, avec la même concentration initiale, donne une aire plus petite.', true, 'Si $k$ augmente, $\\dfrac{C_0}{k}$ diminue.')
      ], 'Calcule d\'abord $\\dfrac{C_0}{k}$.', '$\\text{AUC} = \\dfrac{C_0}{k}$ et $CL = \\dfrac{\\text{Dose}}{\\text{AUC}}$.', tier === 2 ? 4 : 5);
  };
const chaineTrap = () => {
    let t, c, a; do { t = [0, pick([1, 2]), pick([4, 5]), pick([8, 10])]; c = [2 * rnd(8, 15), 2 * rnd(5, 9), 2 * rnd(2, 5), 2 * rnd(1, 2)]; a = [1, 2, 3].map((i) => (c[i] + c[i - 1]) / 2 * (t[i] - t[i - 1])); } while (c[1] >= c[0] || c[2] >= c[1] || c[3] >= c[2]);
    const li = (i) => ({
      juste: () => a[i - 1], faux: i === 1 ? undefined : i === 2 ? () => (c[1] + c[2]) / 2 * t[2] : () => (c[2] + c[3]) * (t[3] - t[2]),
      dire: (v, f) => (i === 2 && f ? `de $${t[1]}$ à $${t[2]}$ h : $${(c[1] + c[2]) / 2} \\times ${t[2]} = ${nb(v[1])}$` : i === 3 && f ? `de $${t[2]}$ à $${t[3]}$ h : $(${c[2]} + ${c[3]}) \\times ${t[3] - t[2]} = ${nb(v[2])}$` : `de $${t[i - 1]}$ à $${t[i]}$ h : $${(c[i] + c[i - 1]) / 2} \\times ${t[i] - t[i - 1]} = ${nb(v[i - 1])}$`),
      pourquoi: i === 2 ? `La hauteur du trapèze est la **durée** entre les deux mesures, $${t[2]} - ${t[1]} = ${t[2] - t[1]}$ h, et non l'instant $${t[2]}$.` : `Il faut la **moyenne** des deux concentrations, donc diviser leur somme par $2$.`
    });
    return travail({
      sujet: 'méthode des trapèzes', corriger: Math.random() < 0.5 && '**Quelle est la bonne aire, en mg·h/L ?**',
      intro: `${tableau(t, 'Temps (h)', c, 'Concentration (mg/L)')}\n\nOn calcule l'aire sous la courbe par la méthode des trapèzes : concentration moyenne $\\times$ durée.`,
      etapes: [li(1), li(2), li(3), { juste: (v) => v[0] + v[1] + v[2], dire: (v) => `aire totale : $${nb(v[0])} + ${nb(v[1])} + ${nb(v[2])} = ${nb(v[3])}$` }],
      indice: 'Contrôle, à chaque ligne, la moyenne des concentrations puis la durée.', indice2: 'Aire d\'un trapèze : $\\dfrac{C_1 + C_2}{2} \\times (t_2 - t_1)$.',
      controle: `L'aire doit être inférieure à celle du rectangle de hauteur $${c[0]}$ et de longueur $${t[3]}$, soit $${c[0] * t[3]}$ mg·h/L.`
    });
  };
const aucPartielle = () => {
    let C0, k, T0, v; do { C0 = pick([5, 8, 10, 12, 15, 20, 30]); k = pick([0.1, 0.15, 0.2, 0.3, 0.4]); T0 = pick([2, 3, 4, 6, 8]); v = C0 / k * (1 - Math.exp(-k * T0)); } while (!clair(v, 1));
    return ex('Aire sous la courbe jusqu\'à un instant', 'Calculer une intégrale d\'exponentielle', `Après une injection, $C(t) = ${C0}\\,e^{-${nb(k)}t}$ (en mg/L, $t$ en heures).\n\n**Calcule l'aire sous la courbe entre $0$ et $${T0}$ h, en mg·h/L.**${calc(1)}`, arr(v, 1),
      'Cherche une primitive de $C$.', `Une primitive de $e^{-kt}$ est $-\\dfrac{1}{k}e^{-kt}$.`,
      `$\\displaystyle\\int_0^{${T0}} ${C0}\\,e^{-${nb(k)}t}\\,dt = \\left[-\\dfrac{${C0}}{${nb(k)}}\\,e^{-${nb(k)}t}\\right]_0^{${T0}} = \\dfrac{${C0}}{${nb(k)}}\\left(1 - e^{-${nb(k * T0)}}\\right) \\approx ${nb(arr(v, 1))}$ mg·h/L.\n\n**Contrôle.** L'aire totale est $\\dfrac{${C0}}{${nb(k)}} ${eg(C0 / k, 1)}$ : on en a déjà environ $${arr((1 - Math.exp(-k * T0)) * 100)}$ %.`);
  };
const doseOrale = () => {
    let D, F; do { D = pick([50, 80, 100, 120, 150, 200, 250, 300]); F = pick([20, 25, 30, 40, 50, 60, 75, 80]); } while ((D * 100 / F) % 1);
    return ex('Passer de la voie intraveineuse à la voie orale', 'Compenser une biodisponibilité', `Un patient reçoit $${D}$ mg de médicament A par injection intraveineuse. On veut passer à la voie orale en gardant la même aire sous la courbe. La biodisponibilité orale est de $${F}$ %.\n\n**Quelle dose orale faut-il donner, en mg ?**`, D * 100 / F,
      'Par voie orale, seule une partie de la dose atteint le sang : la dose doit-elle être plus grande ou plus petite ?', 'La quantité qui arrive dans le sang est $F \\times \\text{dose orale}$.',
      `$${nb(F / 100)} \\times D_{\\text{orale}} = ${D}$, donc $D_{\\text{orale}} = \\dfrac{${D}}{${nb(F / 100)}} = ${nb(D * 100 / F)}$ mg.\n\n**Contrôle.** $${F}$ % de $${nb(D * 100 / F)}$ mg font $${D}$ mg. Multiplier $${D}$ par $${nb(F / 100)}$ donnerait une dose trop faible.`);
  };
const ordreAUC = () => {
    const C0 = pick([6, 8, 10, 12, 20]), k = pick([0.1, 0.2, 0.4, 0.5]);
    return G._orderQuestion({
      titre: 'Démontrer la valeur de l\'aire totale', competence: 'Ordonner une démonstration', sujet: `On veut démontrer que l'aire totale sous la courbe de $C(t) = ${C0}\\,e^{-${nb(k)}t}$ est $${nb(C0 / k)}$.`,
      etapes: [`On cherche une primitive de $C$ : $F(t) = -\\dfrac{${C0}}{${nb(k)}}\\,e^{-${nb(k)}t}$ convient, car $F'(t) = C(t)$.`, `Pour $T > 0$, l'aire entre $0$ et $T$ est donc $F(T) - F(0)$.`, `Comme $F(0) = -${nb(C0 / k)}$, cette aire vaut $${nb(C0 / k)} - ${nb(C0 / k)}\\,e^{-${nb(k)}T}$.`, `On fait tendre $T$ vers $+\\infty$ : $e^{-${nb(k)}T}$ tend vers $0$.`, `L'aire tend donc vers $${nb(C0 / k)}$ : c'est l'aire totale sous la courbe.`],
      retenir: 'Une aire « jusqu\'à l\'infini » est la limite d\'une intégrale entre $0$ et $T$.', indice: 'On calcule d\'abord l\'aire jusqu\'à un instant $T$, puis on passe à la limite.'
    });
  };
const adapterDose = () => {
    let D, c1, c2; do { D = pick([200, 300, 400, 500, 600, 800]); c1 = pick([4, 5, 6, 8, 10]); c2 = pick([1.5, 2, 2.5, 3, 4]); } while (c2 >= c1 || (D * c2 / c1) % 5);
    return ex('Adapter une dose à la clairance', 'Garder la même exposition au médicament', `Pour un adulte dont la clairance est de $${c1}$ L/h, la dose intraveineuse habituelle de médicament A est de $${D}$ mg. Un patient insuffisant rénal a une clairance de $${nb(c2)}$ L/h.\n\n**Quelle dose donne à ce patient la même aire sous la courbe, en mg ?**`, D * c2 / c1,
      'Le patient élimine moins vite : la dose doit-elle augmenter ou diminuer ?', '$\\text{Dose} = CL \\times \\text{AUC}$ : à AUC égale, la dose est proportionnelle à la clairance.',
      `Aire visée : $\\text{AUC} = \\dfrac{${D}}{${c1}} ${eg(D / c1, 1)}$ mg·h/L.\n\nDose adaptée : $${D} \\times \\dfrac{${nb(c2)}}{${c1}} = ${nb(D * c2 / c1)}$ mg.\n\nAvec la dose habituelle, l'aire serait multipliée par $${eg(c1 / c2, 2).replace(/^= /, '').replace(/^\\approx /, '')}$${arr(c1 / c2, 2) === G.roundNum(c1 / c2, 8) ? '' : ' environ'} : c'est un risque de surdosage.`);
  };
const aucReste = () => {
    let t, c, k, S, v; do { t = [0, 2, 4, 8]; c = [2 * rnd(8, 15), 2 * rnd(5, 9), 2 * rnd(3, 5), rnd(1, 4)]; k = pick([0.1, 0.2, 0.25, 0.4, 0.5]); S = 0; for (let i = 1; i < 4; i++) S += (c[i] + c[i - 1]) / 2 * (t[i] - t[i - 1]); v = S + c[3] / k; } while (c[1] >= c[0] || c[2] >= c[1] || c[3] >= c[2] || arr(v, 1) !== G.roundNum(v, 8));
    return ex('Aire totale à partir de mesures', 'Compléter la méthode des trapèzes', `${tableau(t, 'Temps (h)', c, 'Concentration (mg/L)')}\n\nAprès la dernière mesure, l'élimination est exponentielle, avec $k = ${nb(k)}$ h$^{-1}$.\n\n**Estime l'aire totale sous la courbe, de $0$ à l'infini, en mg·h/L.**`, v,
      'Sépare l\'aire en deux : jusqu\'à la dernière mesure, puis après.', `Trapèzes de $0$ à $8$ h ; ensuite, l'aire restante est $\\dfrac{C_{\\text{dernière}}}{k}$.`,
      `Trapèzes : $${[1, 2, 3].map((i) => `${nb((c[i] + c[i - 1]) / 2)} \\times ${t[i] - t[i - 1]}`).join(' + ')} = ${nb(S)}$.\n\nAprès $8$ h : la concentration repart de $${c[3]}$, donc l'aire restante est $\\dfrac{${c[3]}}{${nb(k)}} = ${nb(c[3] / k)}$.\n\nTotal : $${nb(S)} + ${nb(c[3] / k)} = ${nb(v)}$ mg·h/L.\n\nS'arrêter à la dernière mesure sous-estimerait l'aire d'environ $${nb(arr(c[3] / k / v * 100))}$ %.`);
  };
const demiVieAUC = () => {
    let C0, A, v; do { C0 = pick([5, 6, 8, 10, 12, 15, 20, 25]); A = pick([20, 30, 40, 50, 60, 80, 100, 120]); v = A * Math.log(2) / C0; } while (!clair(v, 1) || v < 1.5 || v > 15);
    return ex('Retrouver la demi-vie avec l\'aire', 'Combiner deux formules', `Après une injection intraveineuse, la concentration initiale est de $${C0}$ mg/L et l'aire totale sous la courbe de $${A}$ mg·h/L. L'élimination est exponentielle.\n\n**Quelle est la demi-vie, en heures ?**${calc(1)}`, arr(v, 1),
      'L\'aire totale et $C_0$ permettent de trouver $k$.', '$\\text{AUC} = \\dfrac{C_0}{k}$, puis $T = \\dfrac{\\ln 2}{k}$.',
      `On cherche d'abord la constante d'élimination : $k = \\dfrac{C_0}{\\text{AUC}} = \\dfrac{${C0}}{${A}} ${eg(C0 / A, 4)}$ h$^{-1}$.\n\nOn en déduit la demi-vie : $T = \\dfrac{\\ln 2}{k} = \\ln 2 \\times \\dfrac{${A}}{${C0}} \\approx ${nb(arr(v, 1))}$ h.`);
  };
const aireDeuxExp = () => {
    let A, a, b, v; do { A = pick([4, 5, 6, 8, 10, 12, 15, 20]); a = pick([0.1, 0.2, 0.25]); b = pick([0.5, 1, 2]); v = A * (1 / a - 1 / b); } while (arr(v, 2) !== G.roundNum(v, 8));
    return ex('Aire d\'un modèle d\'absorption', 'Utiliser la linéarité de l\'intégrale', `Après une prise orale, $C(t) = ${A}\\left(e^{-${nb(a)}t} - e^{${b === 1 ? '-t' : `-${nb(b)}t`}}\\right)$, en mg/L ($t$ en heures).\n\n**Quelle est l'aire totale sous la courbe, de $0$ à l'infini, en mg·h/L ?**`, v,
      'Sépare l\'intégrale en deux exponentielles.', 'L\'aire totale sous $e^{-kt}$ est $\\dfrac{1}{k}$.',
      `Par linéarité, l'aire vaut $${A}\\left(\\dfrac{1}{${nb(a)}} - \\dfrac{1}{${nb(b)}}\\right) = ${A}(${nb(1 / a)} - ${nb(1 / b)}) = ${nb(v)}$ mg·h/L.\n\nC'est moins que l'aire sous $${A}\\,e^{-${nb(a)}t}$ seule, $${nb(A / a)}$ : la seconde exponentielle, qui décrit l'absorption, retire une aire au début.`);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-11'(tier) {
      return tire(tier, { 1: [unTrapeze, aucC0k, bioF], 2: [aireBrisee, clairance, jugerAUC], 3: [jugerAUC, chaineTrap, chaineTrap, aucPartielle, doseOrale, ordreAUC], 4: [adapterDose, aucReste, demiVieAUC, aireDeuxExp] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-11"] = "7f033f";
