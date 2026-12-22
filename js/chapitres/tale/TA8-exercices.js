// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_ta4Path(f, df, a, b, X, Y) {
    const r = (v) => Math.round(v * 100) / 100;
    const n = Math.round((b - a) * 4);
    const st = (b - a) / n;
    const h = st / 3;
    let d = `M ${r(X(a))} ${r(Y(f(a)))}`;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * st;
      const x1 = x0 + st;
      d += ` C ${r(X(x0 + h))} ${r(Y(f(x0) + df(x0) * h))} ${r(X(x1 - h))} ${r(Y(f(x1) - df(x1) * h))} ${r(X(x1))} ${r(Y(f(x1)))}`;
    }
    return d;
  },
_TA8_k(c, e) { return c === 1 ? e : c === -1 ? `-${e}` : `${c}${e}`; },
_TA8_fr(c, num, den) { return `${c < 0 ? '-' : ''}\\frac{${num}}{${den}}`; },
gen_TA8(tier) {
    const xq = this._lyX('TA8', tier, 3); if (xq) return xq;
    const T = 'TA8';
    const L = (a, b) => this.poly([[a, 'x'], [b, '']]);
    const Q = (a, p, q) => this.poly([[a, 'x^2'], [p, 'x'], [q, '']]);
    const K = (c, e) => this._TA8_k(c, e);
    const F = (s) => `$f'(x) = ${s}$`;
    const F2 = (s) => `$f''(x) = ${s}$`;
    const ex = (arg) => `e^{${arg}}`;
    if (tier === 1) {
      const fam = this.randInt(0, 4);
      const a = this.randNonZero(-5, 5); const b = this.randNonZero(-7, 7);
      const u = L(a, b);
      if (fam === 0) {
        const n = this.randInt(2, 5);
        const P = (e) => this.pow(`(${u})`, e);
        return this._Tx(this.makeMcq(T, 1, 'Dérivée de $(ax + b)^n$', 'Dériver $x \\mapsto g(ax + b)$',
          `Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(K(n * a, P(n - 1))),
          [F(K(n, P(n - 1))), F(K(n * a, P(n))), F(K(a, P(n - 1))), F(K((n - 1) * a, P(n - 1))), F(K(n * a * a, P(n - 1)))],
          'Utilise $(u^n)\' = n u\' u^{n-1}$ avec $u(x) = ax + b$.',
          `Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
          `$f'(x) = ${n} \\times ${this.paren(a)} \\times ${P(n - 1)} = ${K(n * a, P(n - 1))}$.`),
          [n * a, n - 1], `On écrit $f'(x) = k(${u})^{m}$ : saisir (k ; m).`);
      }
      if (fam === 1) {
        const c = this.randChoice([1, 1, 2, 3, -2]);
        return this._Tx(this.makeMcq(T, 1, 'Dérivée de $e^{ax + b}$', 'Dériver $x \\mapsto e^{u(x)}$',
          `Soit $f(x) = ${K(c, ex(u))}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(K(c * a, ex(u))),
          [F(K(c, ex(u))), F(K(c * b, ex(u))), F(`${K(c, `(${u})`)}${ex(L(a, b - 1))}`), F(K(c * a, ex(L(a, b - 1)))), F(K(c * a, ex('x')))],
          'Utilise $(e^u)\' = u\' e^u$.',
          `Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
          `$f'(x) = ${c === 1 ? '' : `${this.paren(c)} \\times `}${this.paren(a)} \\times ${ex(u)} = ${K(c * a, ex(u))}$.`),
          c * a, `On écrit $f'(x) = k${ex(u)}$ : saisir $k$.`);
      }
      if (fam === 2) {
        const sq = `\\sqrt{${u}}`;
        const ans = a % 2 === 0 ? this._TA8_fr(a, Math.abs(a / 2), sq) : this._TA8_fr(a, Math.abs(a), `2${sq}`);
        return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\sqrt{ax + b}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
          `Soit $f(x) = ${sq}$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
          F(ans),
          [F(`\\frac{1}{2${sq}}`), F(this._TA8_fr(a, Math.abs(a), sq)), F(`${K(a, sq)}`), F(this._TA8_fr(-a, Math.abs(a), `2${sq}`)), F(`\\frac{${u}}{2${sq}}`)],
          'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
          `Ici $u'(x) = ${a}$.`,
          `$f'(x) = \\frac{u'(x)}{2\\sqrt{u(x)}}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
          this._Tq(a, 2), `On écrit $f'(x) = \\frac{k}{${sq}}$ : saisir $k$ (entier ou fraction).`);
      }
      if (fam === 3) {
        const ans = this._TA8_fr(-a, Math.abs(a), `(${u})^2`);
        return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\frac{1}{ax + b}$', 'Dériver $x \\mapsto \\frac{1}{u(x)}$',
          `Soit $f(x) = \\frac{1}{${u}}$, définie et dérivable sur un intervalle où $${u} \\neq 0$. Déterminer $f'(x)$.`,
          F(ans),
          [F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`-\\frac{1}{(${u})^2}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(`-\\frac{1}{${u}}`)],
          'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
          `Ici $u'(x) = ${a}$.`,
          `$f'(x) = -\\frac{u'(x)}{u(x)^2}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
          -a, `On écrit $f'(x) = \\frac{k}{(${u})^2}$ : saisir $k$.`);
      }
      const ans = this._TA8_fr(a, Math.abs(a), u);
      return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\ln(ax + b)$', 'Dériver $x \\mapsto \\ln(u(x))$',
        `Soit $f(x) = \\ln(${u})$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
        F(ans),
        [F(`\\frac{1}{${u}}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`${a}\\ln(${u})`)],
        'Utilise $(\\ln u)\' = \\frac{u\'}{u}$.',
        `Ici $u'(x) = ${a}$.`,
        `$f'(x) = \\frac{u'(x)}{u(x)} = ${ans}$.`),
        a, `On écrit $f'(x) = \\frac{k}{${u}}$ : saisir $k$.`);
    }
    if (tier === 2) {
      const fam = this.randInt(0, 4);
      if (fam === 0) {
        const p = this.randNonZero(-6, 6); const q = this.randNonZero(-9, 9); const n = this.randInt(2, 4);
        const u = Q(1, p, q); const du = L(2, p);
        const P = (e) => this.pow(`(${u})`, e);
        return this._Tx(this.makeMcq(T, 2, 'Dérivée de $u^n$', 'Dériver une puissance d\'une fonction',
          `Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(`${n}(${du})${P(n - 1)}`),
          [F(`${n}${P(n - 1)}`), F(`(${du})${P(n - 1)}`), F(`${n}(${du})${P(n)}`), F(`${n}${this.pow(`(${du})`, n - 1)}`), F(`${n - 1}(${du})${P(n - 1)}`)],
          'Utilise $(u^n)\' = n\\,u\'\\,u^{n-1}$.',
          `Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
          `$f'(x) = ${n} \\times (${du}) \\times ${P(n - 1)} = ${n}(${du})${P(n - 1)}$.`),
          [2 * n, n * p, n - 1], `On écrit $f'(x) = (\\alpha x + \\beta)(${u})^{m}$ : saisir (α ; β ; m).`);
      }
      if (fam === 1) {
        const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5);
        const u = Q(a, b, 0); const du = L(2 * a, b);
        return this._Tx(this.makeMcq(T, 2, 'Dérivée de $e^{u}$', 'Dériver $x \\mapsto e^{u(x)}$',
          `Soit $f(x) = ${ex(u)}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(`(${du})${ex(u)}`),
          [F(ex(u)), F(`(${u})${ex(L(2 * a, b))}`), F(`(${L(a, b)})${ex(u)}`), F(`(${du})${ex(du)}`), F(`(${du})${ex(Q(a, b, -1))}`)],
          'Utilise $(e^u)\' = u\'\\,e^u$.',
          `Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
          `$f'(x) = u'(x)e^{u(x)} = (${du})${ex(u)}$.`),
          [2 * a, b], `On écrit $f'(x) = (\\alpha x + \\beta)${ex(u)}$ : saisir (α ; β).`);
      }
      if (fam === 2) {
        const a = this.randInt(1, 4); const c = this.randInt(1, 9);
        const u = Q(a, 0, c); const sq = `\\sqrt{${u}}`;
        return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\sqrt{u}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
          `Soit $f(x) = ${sq}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(`\\frac{${this.coefStr(a, 'x')}}{${sq}}`),
          [F(`\\frac{${this.coefStr(2 * a, 'x')}}{${sq}}`), F(`\\frac{1}{2${sq}}`), F(`\\frac{${this.coefStr(a, 'x')}}{2${sq}}`), F(`${this.coefStr(2 * a, 'x')}${sq}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`)],
          'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
          `Ici $u(x) = ${u} > 0$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
          `$f'(x) = \\frac{${this.coefStr(2 * a, 'x')}}{2${sq}} = \\frac{${this.coefStr(a, 'x')}}{${sq}}$.`),
          a, `On écrit $f'(x) = \\frac{kx}{${sq}}$ : saisir $k$.`);
      }
      if (fam === 3) {
        const a = this.randInt(1, 5); const c = this.randInt(1, 9);
        const u = Q(a, 0, c);
        return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\ln(u)$', 'Dériver $x \\mapsto \\ln(u(x))$',
          `Soit $f(x) = \\ln(${u})$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`),
          [F(`\\frac{1}{${u}}`), F(`\\frac{${this.coefStr(a, 'x')}}{${u}}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{(${u})^2}`), F(`${this.coefStr(2 * a, 'x')}\\ln(${u})`)],
          'Utilise $(\\ln u)\' = \\frac{u\'}{u}$, valable car $u > 0$.',
          `Ici $u(x) = ${u}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
          `$f'(x) = \\frac{u'(x)}{u(x)} = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$.`),
          2 * a, `On écrit $f'(x) = \\frac{kx}{${u}}$ : saisir $k$.`);
      }
      const p = this.randNonZero(-6, 6); const qq = Math.floor(p * p / 4) + this.randInt(1, 8);
      const u = Q(1, p, qq); const du = L(2, p);
      return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\frac{1}{u}$', 'Dériver l\'inverse d\'une fonction',
        `Soit $f(x) = \\frac{1}{${u}}$ sur $\\mathbb{R}$ (le dénominateur ne s'annule pas). Déterminer $f'(x)$.`,
        F(`-\\frac{${du}}{(${u})^2}`),
        [F(`\\frac{${du}}{(${u})^2}`), F(`-\\frac{1}{(${u})^2}`), F(`-\\frac{${du}}{${u}}`), F(`\\frac{1}{${du}}`)],
        'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
        `Ici $u'(x) = ${du}$.`,
        `$f'(x) = -\\frac{u'(x)}{u(x)^2} = -\\frac{${du}}{(${u})^2}$.`),
        [-2, -p], `On écrit $f'(x) = \\frac{\\alpha x + \\beta}{(${u})^2}$ : saisir (α ; β).`);
    }
    if (tier === 3) {
      const fam = this.randInt(0, 4);
      if (fam === 0 || fam === 3) {
        const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5); const n = this.randInt(3, 5);
        const u = L(a, b);
        const P = (e) => this.pow(`(${u})`, e);
        if (fam === 0) {
          return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $(ax + b)^n$', 'Calculer une dérivée seconde',
            `Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
            F2(K(n * (n - 1) * a * a, P(n - 2))),
            [F2(K(n * (n - 1), P(n - 2))), F2(K(n * a, P(n - 1))), F2(K(n * (n - 1) * a, P(n - 2))), F2(K(n * n * a * a, P(n - 2))), F2(K(n * (n - 1) * a * a, P(n - 1)))],
            'Calcule d\'abord $f\'(x)$, puis dérive à nouveau.',
            `$f'(x) = ${K(n * a, P(n - 1))}$.`,
            `$f'(x) = ${K(n * a, P(n - 1))}$, puis $f''(x) = ${n * a} \\times ${n - 1} \\times ${this.paren(a)} \\times ${P(n - 2)} = ${K(n * (n - 1) * a * a, P(n - 2))}$.`),
            [n * (n - 1) * a * a, n - 2], `On écrit $f''(x) = k(${u})^{m}$ : saisir (k ; m).`);
        }
        let x0; let w;
        do { x0 = this.randInt(-3, 3); w = a * x0 + b; } while (Math.abs(w) > 3 || (n - 2 > 1 && w === 0));
        const v = n * (n - 1) * a * a * w ** (n - 2);
        const A = (val) => `$f''(${x0}) = ${val}$`;
        return this.makeMcq(T, 3, 'Valeur d\'une dérivée seconde', 'Calculer $f\'\'(a)$',
          `Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Calculer $f''(${x0})$.`,
          A(v),
          [A(n * a * w ** (n - 1)), A(n * (n - 1) * w ** (n - 2)), A(n * (n - 1) * a * w ** (n - 2)), A(w ** n), A(-v)],
          'Exprime $f\'\'(x)$, puis remplace $x$ par la valeur demandée.',
          'Dérive deux fois avec $(u^n)\' = n\\,u\'\\,u^{n-1}$, où $u\'$ est constant.',
          `$f'(x) = ${K(n * a, P(n - 1))}$ et $f''(x) = ${K(n * (n - 1) * a * a, P(n - 2))}$. En $x = ${x0}$ : $${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = ${w}$, donc $f''(${x0}) = ${n * (n - 1) * a * a} \\times ${this.pow(this.paren(w), n - 2)} = ${v}$.`);
      }
      if (fam === 1) {
        const a = this.randNonZero(-3, 3);
        const e = ex(this.coefStr(a, 'x^2'));
        return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $e^{ax^2}$', 'Dériver deux fois une composée',
          `Soit $f(x) = ${e}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
          F2(`(${this.poly([[4 * a * a, 'x^2'], [2 * a, '']])})${e}`),
          [F2(`${this.coefStr(2 * a, 'x')}${e}`), F2(`(${this.poly([[4 * a * a, 'x^2'], [2 * a, 'x']])})${e}`), F2(`(${this.poly([[2 * a * a, 'x^2'], [2 * a, '']])})${e}`), F2(`${4 * a * a}x^2${e}`), F2(`(${this.poly([[4 * a * a, 'x^2'], [-2 * a, '']])})${e}`)],
          'Calcule $f\'(x)$ avec $(e^u)\' = u\'e^u$, puis dérive le produit obtenu.',
          `$f'(x) = ${this.coefStr(2 * a, 'x')}${e}$.`,
          `$f'(x) = ${this.coefStr(2 * a, 'x')}${e}$. Avec $(uv)' = u'v + uv'$ : $f''(x) = ${K(2 * a, e)} + (${this.coefStr(2 * a, 'x')})^2${e} = (${this.poly([[4 * a * a, 'x^2'], [2 * a, '']])})${e}$.`),
          [4 * a * a, 0, 2 * a], `On écrit $f''(x) = (\\alpha x^2 + \\beta x + \\gamma)${e}$ : saisir (α ; β ; γ).`);
      }
      if (fam === 2) {
        const k = this.randNonZero(-4, 4);
        const e = ex(this.coefStr(k, 'x'));
        return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $xe^{kx}$', 'Dériver deux fois un produit avec une composée',
          `Soit $f(x) = x${e}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
          F2(`(${this.poly([[k * k, 'x'], [2 * k, '']])})${e}`),
          [F2(`(${this.poly([[k, 'x'], [1, '']])})${e}`), F2(`(${this.poly([[k * k, 'x'], [k, '']])})${e}`), F2(`${this.coefStr(k * k, 'x')}${e}`), F2(`(${this.poly([[k * k, 'x'], [2, '']])})${e}`), F2(`(${this.poly([[k, 'x'], [2 * k, '']])})${e}`)],
          'Dérive le produit $x \\times e^{kx}$ en utilisant $(e^{kx})\' = ke^{kx}$.',
          `$f'(x) = (${this.poly([[k, 'x'], [1, '']])})${e}$.`,
          `$f'(x) = ${e} ${k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(k), 'x')}${e} = (${this.poly([[k, 'x'], [1, '']])})${e}$, puis $f''(x) = ${K(k, e)} ${k > 0 ? '+' : '-'} ${K(Math.abs(k), `(${this.poly([[k, 'x'], [1, '']])})`)}${e} = (${this.poly([[k * k, 'x'], [2 * k, '']])})${e}$.`),
          [k * k, 2 * k], `On écrit $f''(x) = (\\alpha x + \\beta)${e}$ : saisir (α ; β).`);
      }
      const a = this.randInt(1, 4); const b = this.randNonZero(-6, 6);
      const u = L(a, b); const sq = `\\sqrt{${u}}`;
      const ans = a % 2 === 0 ? `-\\frac{${a * a / 4}}{(${u})${sq}}` : `-\\frac{${a * a}}{4(${u})${sq}}`;
      const d1 = a % 2 === 0 ? `\\frac{${a / 2}}{${sq}}` : `\\frac{${a}}{2${sq}}`;
      return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $\\sqrt{ax + b}$', 'Dériver deux fois une racine composée',
        `Soit $f(x) = ${sq}$, définie sur l'intervalle où $${u} > 0$. Déterminer $f''(x)$.`,
        F2(ans),
        [F2(a % 2 === 0 ? `\\frac{${a * a / 4}}{(${u})${sq}}` : `\\frac{${a * a}}{4(${u})${sq}}`), F2(`-\\frac{${a}}{(${u})${sq}}`), F2(`-\\frac{${a * a}}{2${sq}}`), F2(`-\\frac{1}{4(${u})${sq}}`), F2(`-\\frac{${a * a}}{2(${u})${sq}}`)],
        `On a $f'(x) = ${d1}$ : dérive cette expression de la forme $\\frac{k}{\\sqrt{u}}$.`,
        '$\\left(\\frac{1}{\\sqrt{u}}\\right)\' = -\\frac{u\'}{2u\\sqrt{u}}$.',
        `$f'(x) = ${d1}$, puis $f''(x) = ${a % 2 === 0 ? (a === 2 ? '' : `${a / 2} \\times `) : `\\frac{${a}}{2} \\times `}\\left(-\\frac{${a}}{2(${u})${sq}}\\right) = ${ans}$.`),
        this._Tq(-a * a, 4), `On écrit $f''(x) = \\frac{k}{(${u})${sq}}$ : saisir $k$ (entier ou fraction).`);
    }
    const fam = this.randInt(0, 3);
    if (fam === 0) {
      const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4, 5]); const s = this.randInt(1, 5); const x0 = this.randInt(-4, 6);
      const b = s * s - a * x0;
      if (b === 0) return this.gen_TA8(4);
      const u = L(a, b);
      const m = this.frac(a, 2 * s); const p = this.frac(2 * s * s - a * x0, 2 * s);
      const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
      return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe d\'une racine composée', 'Utiliser $(\\sqrt{u})\'$ pour une équation de tangente',
        `Soit $f(x) = \\sqrt{${u}}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
        y(m, p),
        [y(this.frac(a, s), this.frac(s * s - a * x0, s)), y(m, String(s)), y(this.frac(1, 2 * s), this.frac(2 * s * s - x0, 2 * s)), y(this.frac(a, 2 * s), this.frac(2 * s * s + a * x0, 2 * s))],
        'La tangente en $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
        `$f(${x0}) = \\sqrt{${s * s}} = ${s}$ et $f'(x) = \\frac{${a}}{2\\sqrt{${u}}}$.`,
        `$f(${x0}) = ${s}$ et $f'(${x0}) = \\frac{${a}}{2 \\times ${s}} = ${m}$. Donc $y = ${m === '1' ? '' : m === '-1' ? '-' : m}${x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`} + ${s}$, soit ${y(m, p)}.`),
        this._xeq([a, 2 * s], [2 * s * s - a * x0, 2 * s]), this._XDROITE, null, 'equationDroite');
    }
    if (fam === 1) {
      const a = this.randNonZero(-4, 4); const x0 = this.randNonZero(-4, 4);
      const b = -a * x0;
      const u = L(a, b);
      const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
      return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe de $e^{ax + b}$', 'Utiliser $(e^u)\'$ pour une équation de tangente',
        `Soit $f(x) = ${ex(u)}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
        y(a, 1 - a * x0),
        [y(a, 1), y(1, 1 - x0), y(a, 1 + a * x0), y(a, -a * x0), y(-a, 1 + a * x0)],
        `Il faut $f(${x0})$ et $f'(${x0})$, puis l'équation $y = f'(${x0})(x ${this.formatSign(-x0)}) + f(${x0})$.`,
        `$${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = 0$, donc $f(${x0}) = e^0 = 1$.`,
        `$f'(x) = ${K(a, ex(u))}$, donc $f'(${x0}) = ${a}$ et $f(${x0}) = 1$. La tangente : $y = ${K(a, `(x ${this.formatSign(-x0)})`)} + 1$, soit ${y(a, 1 - a * x0)}.`),
        this._xeq(a, 1 - a * x0), this._XDROITE, null, 'equationDroite');
    }
    if (fam === 2) {
      const p = this.randNonZero(-8, 8);
      const form = this.randInt(0, 3);
      let f; let up;
      if (form === 0) { f = ex(Q(1, p, 0)); up = true; } else if (form === 1) { f = ex(Q(-1, p, 0)); up = false; } else {
        const q = Math.floor(p * p / 4) + this.randInt(1, 6);
        f = form === 2 ? `\\ln(${Q(1, p, q)})` : `\\sqrt{${Q(1, p, q)}}`; up = true;
      }
      const c = up ? this.frac(-p, 2) : this.frac(p, 2);
      const mc = up ? this.frac(p, 2) : this.frac(-p, 2);
      const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
      const ans = up ? R(c) : Lf(c);
      const du = up ? L(2, p) : L(-2, p);
      return this.makeMcq(T, 4, 'Variations d\'une fonction composée', 'Étudier le signe de la dérivée d\'une composée',
        `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${f}$. Sur quel intervalle $f$ est-elle croissante ?`,
        ans,
        [up ? Lf(c) : R(c), R(mc), Lf(mc), '$\\mathbb{R}$'],
        'Dérive la composée, puis étudie le signe de $f\'(x)$ : seul le facteur $u\'(x)$ peut changer de signe.',
        `Le signe de $f'(x)$ est celui de $${du}$.`,
        `$f'(x)$ est le produit de $${du}$ par un facteur strictement positif. Or $${du} \\ge 0 \\iff x ${up ? '\\ge' : '\\le'} ${c}$. Donc $f$ est croissante sur ${ans}.`);
    }
    const a = this.randNonZero(-3, 3); const b = this.randNonZero(-9, 9); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
    const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
    const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
    const x0 = this.frac(-b, 3 * a);
    const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
    const ans = a > 0 ? R(x0) : Lf(x0);
    return this.makeMcq(T, 4, 'Dérivée seconde et variations de $f\'$', 'Lire les variations de $f\'$ sur le signe de $f\'\'$',
      `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Sur quel intervalle la fonction dérivée $f'$ est-elle croissante ?`,
      ans,
      [a > 0 ? Lf(x0) : R(x0), R(this.frac(b, 3 * a)), Lf(this.frac(b, 3 * a)), R(this.frac(-b, a)), '$\\mathbb{R}$'],
      '$f\'\'$ est la dérivée de $f\'$ : $f\'$ est croissante là où $f\'\' \\ge 0$.',
      `$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $f''(x) = ${f2}$.`,
      `$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f'$ est croissante sur ${ans} (et $f$ y est convexe, voir le chapitre TA4).`);
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({

}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const r2 = (v) => Math.round(v * 100) / 100;
const cl = (v) => Math.round(v * 1e6) / 1e6;
const lab = (v) => String(cl(v)).replace('.', ',');
const pts = (P) => P.map(([x, y]) => `(${lab(x)} ; ${lab(y)})`).join(', ');
const iv = (a, b) => `$[${a} ; ${b}]$`;
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3Dot(X, Y, x, y, name, dx = 8, dy = -7, color = this._G3_C2) {
      return `<circle cx="${r2(X(x))}" cy="${r2(Y(y))}" r="3.4" fill="${color}"/>${name ? this._figT(r2(X(x) + dx), r2(Y(y) + dy), name, { size: 12, weight: 700, fill: color, anchor: dx < 0 ? 'end' : 'start' }) : ''}`;
    },
_g3PolyFig(f, df, a, b, descr, extra) {
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = 0; i <= 240; i++) {
        const v = f(a + (i * (b - a)) / 240);
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      const P = [];
      for (let x = a; x <= b; x++) P.push([x, f(x)]);
      const label = `${descr} sur l'intervalle [${a} ; ${b}], passant par les points ${pts(P)}.${extra ? ' ' + extra.label : ''}`;
      return this._figPlane({ xmin: Math.min(-1, a - 1), xmax: Math.max(1, b + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1), label },
        (X, Y) => `<path d="${this._ta4Path(f, df, a, b, X, Y)}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>${extra ? extra.draw(X, Y) : ''}`);
    },
_g3TA8fp(tier) {
      if (tier === 1) {
        const c = this.randInt(-2, 2);
        const r = this.randInt(1, 2);
        const s = this.randChoice([-1, 1]);
        const f = (x) => (s * ((x - c) ** 2 - r * r)) / 2;
        const df = (x) => s * (x - c);
        const neg = Math.random() < 0.5;
        const G = iv(c - 3, c);
        const D = iv(c, c + 3);
        const ans = neg === (s > 0) ? G : D;
        const fig = this._g3PolyFig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée f\', parabole');
        const dec = s > 0 ? G : D;
        const cro = s > 0 ? D : G;
        return this._xa('keep', 'TA8', 1, 'Signe de $f\'\'$ lu sur la courbe de $f\'$',
          'Relier le signe de $f\'\'$ aux variations de $f\'$',
          `La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles a-t-on $f''(x) ${neg ? '\\le' : '\\ge'} 0$ ?`,
          ans,
          [ans === G ? D : G, iv(c - r, c + r), iv(c - 3, c + 3)],
          '$f\'\'$ est la dérivée de $f\'$ : son signe donne le sens de variation de $f\'$.',
          'Ne regarde pas le signe de $f\'$ (au-dessus ou en dessous de l\'axe) mais si sa courbe monte ou descend.',
          `La courbe de $f'$ descend sur ${dec} et monte sur ${cro} : $f'$ est décroissante sur ${dec}, donc $f'' \\le 0$ sur cet intervalle, et croissante sur ${cro}, donc $f'' \\ge 0$ sur celui-ci. La réponse est ${ans}. L'intervalle ${iv(c - r, c + r)} est celui où $f'$ est ${s > 0 ? 'négative' : 'positive'} : il renseigne sur les variations de $f$, pas sur le signe de $f''$.`);
      }
      const r1 = this.randInt(-3, 1);
      const r2v = r1 + this.randInt(2, 3);
      const s = this.randChoice([-1, 1]);
      const f = (x) => (s * (x - r1) * (x - r2v)) / 2;
      const df = (x) => (s * (2 * x - r1 - r2v)) / 2;
      const max = Math.random() < 0.5;
      const ans = max === (s > 0) ? r1 : r2v;
      const other = ans === r1 ? r2v : r1;
      const fig = this._g3PolyFig(f, df, r1 - 1, r2v + 1, 'Courbe de la fonction dérivée seconde f\'\', parabole');
      const sg = (v) => (v > 0 ? 'positive' : 'négative');
      return this.makeExact('TA8', 4, 'Extremum de $f\'$ lu sur la courbe de $f\'\'$',
        'Déduire les variations de $f\'$ du signe de $f\'\'$',
        `La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${iv(r1 - 1, r2v + 1)}.\n${fig}La fonction dérivée $f'$ admet un ${max ? 'maximum' : 'minimum'} local sur $]${r1 - 1} ; ${r2v + 1}[$. En quelle valeur de $x$ est-il atteint ?`,
        String(ans),
        '$f\'\'$ est la dérivée de $f\'$ : là où $f\'\' > 0$, $f\'$ est croissante ; là où $f\'\' < 0$, elle est décroissante.',
        `Un ${max ? 'maximum' : 'minimum'} local de $f'$ correspond à un changement de signe de $f''$ ${max ? 'de + vers −' : 'de − vers +'}.`,
        `On lit le signe de $f''$ : ${sg(s)} sur $[${r1 - 1} ; ${r1}[$, ${sg(-s)} sur $]${r1} ; ${r2v}[$, ${sg(s)} sur $]${r2v} ; ${r2v + 1}]$. Donc $f'$ est ${s > 0 ? 'croissante puis décroissante puis croissante' : 'décroissante puis croissante puis décroissante'} : elle admet un ${max ? 'maximum' : 'minimum'} local en $x = ${ans}$ (et un ${max ? 'minimum' : 'maximum'} local en $x = ${other}$).`,
        { instruction: 'Saisir la valeur de x (un entier).' });
    },
_g3TA8u(tier) {
      const kinds = tier === 2 ? ['carre', 'cube', 'exp'] : ['racine', 'ln', 'inv'];
      for (;;) {
        const kind = this.randChoice(kinds);
        const a = this.randInt(-2, 2);
        const c = this.randChoice([-1, 1]) / 2;
        const m = this.randChoice([-2, -1, 1, 2]);
        const u0 = { carre: this.randChoice([-3, -2, -1, 1, 2, 3]), cube: this.randChoice([-2, -1, 1, 2]), exp: 0, racine: this.randChoice([1, 4]), ln: this.randInt(1, 4), inv: this.randChoice([-2, -1, 1, 2]) }[kind];
        const u = (x) => c * (x - a) ** 2 + m * (x - a) + u0;
        const du = (x) => 2 * c * (x - a) + m;
        const vs = [];
        for (let x = a - 2; x <= a + 2; x++) vs.push(u(x));
        if (Math.max(...vs) > 6 || Math.min(...vs) < -5) continue;
        const xB = a + 1;
        const yB = u0 + m;
        const T = (x) => u0 + m * (x - a);
        const ext = {
          label: `Tangente à la courbe de u au point A(${a} ; ${u0}) : droite en pointillés passant par les points A(${a} ; ${u0}) et B(${xB} ; ${yB}).`,
          draw: (X, Y) => {
            const lo = Math.min(-1, Math.floor(Math.min(...vs)) - 1);
            const hi = Math.max(1, Math.ceil(Math.max(...vs)) + 1);
            let t0 = a - 2;
            let t1 = a + 2;
            const cut = (y) => a + (y - u0) / m;
            const ya = T(t0);
            const yb = T(t1);
            if (ya < lo || ya > hi) t0 = cut(ya < lo ? lo : hi);
            if (yb < lo || yb > hi) t1 = cut(yb < lo ? lo : hi);
            return this._g3Dash(X(t0), Y(T(t0)), X(t1), Y(T(t1))) + this._g3Dot(X, Y, a, u0, 'A', -8, -7) + this._g3Dot(X, Y, xB, yB, 'B', 8, m > 0 ? 15 : -7);
          }
        };
        const fig = this._g3PolyFig(u, du, a - 2, a + 2, 'Courbe de la fonction u, parabole', ext);
        const F = { carre: '\\left(u(x)\\right)^2', cube: '\\left(u(x)\\right)^3', exp: 'e^{u(x)}', racine: '\\sqrt{u(x)}', ln: '\\ln\\left(u(x)\\right)', inv: '\\frac{1}{u(x)}' }[kind];
        const formule = {
          carre: '\\left(u^2\\right)\' = 2u\'u', cube: '\\left(u^3\\right)\' = 3u\'u^2', exp: '\\left(e^{u}\\right)\' = u\'e^{u}',
          racine: '\\left(\\sqrt{u}\\right)\' = \\frac{u\'}{2\\sqrt{u}}', ln: '\\left(\\ln(u)\\right)\' = \\frac{u\'}{u}', inv: '\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}'
        }[kind];
        const [n, d] = {
          carre: [2 * m * u0, 1], cube: [3 * m * u0 * u0, 1], exp: [m, 1], racine: [m, 2 * Math.sqrt(u0)], ln: [m, u0], inv: [-m, u0 * u0]
        }[kind];
        const P = (v) => this.paren(v);
        const calc = {
          carre: `2 \\times ${P(m)} \\times ${P(u0)}`, cube: `3 \\times ${P(m)} \\times ${P(u0)}^2`, exp: `${P(m)} \\times e^{0}`,
          racine: `\\frac{${m}}{2 \\times ${Math.sqrt(u0)}}`, ln: `\\frac{${m}}{${u0}}`, inv: `${m > 0 ? '-' : ''}\\frac{${Math.abs(m)}}{${P(u0)}^2}`
        }[kind];
        const dom = { racine: 'strictement positive', ln: 'strictement positive', inv: 'non nulle' }[kind];
        return this.makeExact('TA8', tier, 'Dérivée d\'une composée lue sur la courbe de $u$',
          'Appliquer la formule de dérivation d\'une fonction composée à partir d\'une lecture graphique',
          `On a tracé ci-dessous la courbe d'une fonction $u$ dérivable sur $\\mathbb{R}$ et sa tangente au point $A$ d'abscisse $${a}$ (en pointillés, elle passe aussi par le point $B$).\n${fig}${dom ? `La fonction $u$ est ${dom} au voisinage de $${a}$, et l` : 'L'}a fonction $f$ est définie au voisinage de $${a}$ par $f(x) = ${F}$. Calculer $f'(${a})$.`,
          this._Tq(n, d),
          `Il faut lire deux nombres : $u(${a})$, ordonnée du point $A$, et $u'(${a})$, coefficient directeur de la tangente en $A$.`,
          `Utilise la formule $${formule}$, puis remplace $u(${a})$ et $u'(${a})$ par les valeurs lues.`,
          `On lit $u(${a}) = ${u0}$. La tangente passe par $A(${a} ; ${u0})$ et $B(${xB} ; ${yB})$, donc $u'(${a}) = \\frac{${yB} - ${P(u0)}}{${xB} - ${P(a)}} = ${m}$. Avec $${formule}$ : $f'(${a}) = ${calc} = ${ftex(n, d)}$.`,
          { instruction: 'Saisir la valeur exacte (entier ou fraction irréductible).' });
      }
    }
});
reg('TA8', 1, '_g3TA8fp');
reg('TA8', 2, '_g3TA8u');
reg('TA8', 3, '_g3TA8u');
reg('TA8', 4, '_g3TA8fp');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA8() {
      const a = rnd(2, 6), b = rnd(1, 9), n = rnd(3, 5);
      return {
        type: 'relations', sujet: 'dérivée d\'une composée', intro: `Soit $f(x) = (${a}x + ${b})^${n}$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x + ${b}$.`, fausse: 3, v: { xs: XS, "f'": (x) => n * a * (a * x + b) ** (n - 1), "u'": () => a, f: (x) => (a * x + b) ** n, u: (x) => a * x + b },
        lignes: [`$f(x) = (u(x))^${n}$`, `$u'(x) = ${a}$`, `$f'(x) = ${n}(${a}x + ${b})^${n - 1}$`],
        pourquoi: `Il manque le facteur $u'(x)$ : la dérivée de $u^${n}$ est $${n}u'u^{${n - 1}}$.`,
        correction: `$f'(x) = ${n} \\times ${a} \\times (${a}x + ${b})^${n - 1} = ${n * a}(${a}x + ${b})^${n - 1}$.`,
        demande: `On écrit $f'(x) = k(${a}x + ${b})^${n - 1}$. Combien vaut $k$ ?`, reponse: n * a, cible: `${n}*${a}`,
        indice: 'Que fait-on de $u\'(x)$, calculé à la ligne 2 ?', indice2: '$(g \\circ u)\' = u\' \\times (g\' \\circ u)$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA8"] = "b826ea";
