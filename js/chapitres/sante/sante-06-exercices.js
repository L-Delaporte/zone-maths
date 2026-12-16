// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_x1A3nd(tier) {
    const kind = this.randInt(0, 3);
    let f; let fp; let x0; let ans; let calc;
    if (kind === 0) {
      x0 = this.randNonZero(-4, 4); f = 'x^3'; fp = '3x^2'; ans = String(3 * x0 * x0);
      calc = `3 \\times ${this.paren(x0)}^2 = ${3 * x0 * x0}`;
    } else if (kind === 1) {
      x0 = this.randNonZero(-5, 5); f = '\\frac{1}{x}'; fp = '-\\frac{1}{x^2}'; ans = this._xf(-1, x0 * x0);
      calc = `-\\frac{1}{${this.paren(x0)}^2} = ${this.frac(-1, x0 * x0)}`;
    } else if (kind === 2) {
      const r = this.randInt(1, 7); x0 = r * r; f = '\\sqrt{x}'; fp = '\\frac{1}{2\\sqrt{x}}'; ans = this._xf(1, 2 * r);
      calc = `\\frac{1}{2\\sqrt{${x0}}} = \\frac{1}{2 \\times ${r}} = ${this.frac(1, 2 * r)}`;
    } else {
      x0 = this.randNonZero(-3, 3); f = 'x^4'; fp = '4x^3'; ans = String(4 * x0 ** 3);
      calc = `4 \\times ${this.paren(x0)}^3 = ${4 * x0 ** 3}`;
    }
    return this.makeExact('1A3', tier, 'Nombre dérivé d\'une fonction de référence',
      'Utiliser les dérivées des fonctions de référence',
      `Soit $f(x) = ${f}$. Calculer $f'(${x0})$.`,
      ans,
      'Écris d\'abord l\'expression de $f\'(x)$ à l\'aide du tableau des dérivées usuelles, puis remplace $x$ par la valeur donnée.',
      `$f'(x) = ${fp}$.`,
      `$f'(x) = ${fp}$, donc $f'(${x0}) = ${calc}$.`,
      { instruction: this._XQ });
  },
_x1A3som(tier) {
    const kind = this.randInt(0, 2);
    const a = this.randNonZero(-4, 4); const b = this.randNonZero(-5, 5);
    let f; let fp; let x0; let ans; let calc;
    if (kind === 0) {
      x0 = this.randChoice([-2, -1, 1, 2]);
      f = `${this.poly([[a, 'x^2']])} ${b > 0 ? '+' : '-'} \\frac{${Math.abs(b)}}{x}`;
      fp = `${this.poly([[2 * a, 'x']])} ${b > 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{x^2}`;
      ans = this._xf(2 * a * x0 ** 3 - b, x0 * x0);
      calc = `${2 * a} \\times ${this.paren(x0)} ${b > 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{${this.paren(x0)}^2} = ${this.frac(2 * a * x0 ** 3 - b, x0 * x0)}`;
    } else if (kind === 1) {
      const r = this.randInt(1, 4); x0 = r * r;
      f = this.poly([[a, '\\sqrt{x}'], [b, 'x']]);
      fp = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{2\\sqrt{x}} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
      ans = this._xf(a + 2 * b * r, 2 * r);
      calc = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{2 \\times ${r}} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${this.frac(a + 2 * b * r, 2 * r)}`;
    } else {
      x0 = this.randNonZero(-3, 3);
      f = this.poly([[a, 'x^3'], [b, 'x']]);
      fp = this.poly([[3 * a, 'x^2'], [b, '']]);
      ans = String(3 * a * x0 * x0 + b);
      calc = `${3 * a} \\times ${this.paren(x0)}^2 ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${3 * a * x0 * x0 + b}`;
    }
    return this.makeExact('1A3', tier, 'Dérivée d\'une somme de fonctions de référence',
      'Dériver une somme et le produit d\'une fonction par une constante',
      `Soit $f(x) = ${f}$${kind === 0 ? ' pour tout réel $x \\neq 0$' : kind === 1 ? ' sur $]0 ; +\\infty[$' : ''}. Calculer $f'(${x0})$.`,
      ans,
      'La dérivée d\'une somme est la somme des dérivées, et $(ku)\' = ku\'$ : dérive chaque terme à l\'aide des dérivées usuelles.',
      `$f'(x) = ${fp}$.`,
      `$f'(x) = ${fp}$, donc $f'(${x0}) = ${calc}$.`,
      { instruction: this._XQ });
  },
_x1A3ineg(tier) {
    const a = this.randInt(1, 4); const k = this.randChoice([1, 1, 2]); const b = this.randInt(-20, 30);
    const m = b - 2 * k * a ** 3;
    const f = this.polyX([k, 0, -3 * k * a * a, b]);
    return this.makeExact('1A3', tier, 'Démontrer une inégalité par l\'étude des variations',
      'Étudier les variations d\'une fonction pour établir une inégalité',
      `Soit $f(x) = ${f}$ pour $x \\ge 0$. Déterminer le plus grand réel $m$ tel que $f(x) \\ge m$ pour tout réel $x \\ge 0$.`,
      String(m),
      'Étudie les variations de $f$ sur $[0 ; +\\infty[$ : le plus grand minorant cherché est le minimum de $f$.',
      `$f'(x) = ${this.polyX([3 * k, 0, -3 * k * a * a])} = ${3 * k}(x - ${a})(x + ${a})$, du signe de $x - ${a}$ sur $[0 ; +\\infty[$.`,
      `$f'(x) = ${3 * k}(x - ${a})(x + ${a})$. Sur $[0 ; +\\infty[$, $x + ${a} > 0$, donc $f'(x)$ a le signe de $x - ${a}$ : $f$ est décroissante sur $[0 ; ${a}]$ et croissante sur $[${a} ; +\\infty[$. Son minimum sur $[0 ; +\\infty[$ est $f(${a}) = ${k === 1 ? '' : `${k} \\times `}${a}^3 - ${3 * k * a * a} \\times ${a}${b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}`} = ${m}$. Ainsi $f(x) \\ge ${m}$ pour tout $x \\ge 0$, et aucun réel plus grand ne convient puisque cette valeur est atteinte en $x = ${a}$ : $m = ${m}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_XDER(k) { return `Écrire $f${"'".repeat(k)}(x)$ sous forme développée et réduite.`; },
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_xdev(coeffs) {
    return this.polyX(coeffs).replace(/\s+/g, '');
  },
_iffChain(...steps) {
    const key = s => String(s).replace(/\s+/g, '');
    return steps.filter((s, i) => s !== '' && s != null && (i === 0 || key(s) !== key(steps[i - 1]))).join(' \\iff ');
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
  },
_1re_iv(lo, hi, loClosed, hiClosed) {
    const L = lo === null ? ']-\\infty' : (loClosed ? '[' : ']') + lo;
    const H = hi === null ? '+\\infty[' : hi + (hiClosed ? ']' : '[');
    return `${L} ; ${H}`;
  },
_x1A3xn() {
    const a = this.randNonZero(-6, 6);
    const n = this.randInt(1, 4);
    const k = -n * a;
    return this.makeExact('1A3', 2, 'Dérivée de $x^n$ avec $n$ entier négatif',
      'Dériver $x \\mapsto x^n$ pour $n \\in \\mathbb{Z}$',
      `Pour $x \\neq 0$, on pose $f(x) = ${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${this.pow('x', n)}}$. On a $f'(x) = \\dfrac{k}{x^p}$ : saisir $(k ; p)$.`,
      `(${k};${n + 1})`,
      `Écris $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^{${-n}}$.`,
      '$(x^m)\' = mx^{m-1}$ reste vraie pour $m$ entier négatif.',
      `$f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^{${-n}}$, donc $f'(x) = ${a} \\times (${-n})x^{${-n - 1}} = ${this.coefStr(k, `x^{${-n - 1}}`)} = \\dfrac{${k}}{x^{${n + 1}}}$.`,
      { instruction: 'Saisir (k ; p), par exemple (-6;3).' });
  },
_x1A3pt() {
    const a = this.randNonZero(-4, 4);
    const b = this.randInt(-5, 5);
    const c = this.randNonZero(-3, 3);
    const d = this.randNonZero(-6, 6);
    const x0 = this.randNonZero(-3, 3);
    if (a * x0 + b === 0 || c * x0 * x0 + d === 0) return this._x1A3pt();
    const v = a * (c * x0 * x0 + d) + (a * x0 + b) * 2 * c * x0;
    return this.makeExact('1A3', 3, 'Nombre dérivé d\'un produit',
      'Dériver un produit puis calculer un nombre dérivé',
      `Soit $f(x) = (${this.polyX([a, b])})(${this.polyX([c, 0, d])})$. Calculer $f'(${x0})$.`,
      String(v),
      `Pose $u(x) = ${this.polyX([a, b])}$ et $v(x) = ${this.polyX([c, 0, d])}$ : $f' = u'v + uv'$.`,
      `$u'(x) = ${a}$ et $v'(x) = ${this.coefStr(2 * c, 'x')}$.`,
      `$f'(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(${this.polyX([c, 0, d])}) + ${b === 0 && a > 0 ? this.polyX([a, b]) : `(${this.polyX([a, b])})`} \\times ${this.paren(this.coefStr(2 * c, 'x'))}$. En $x = ${x0}$ : $u(${x0}) = ${a * x0 + b}$, $v(${x0}) = ${c * x0 * x0 + d}$, $v'(${x0}) = ${2 * c * x0}$, donc $f'(${x0}) = ${a} \\times ${this.paren(c * x0 * x0 + d)} + ${this.paren(a * x0 + b)} \\times ${this.paren(2 * c * x0)} = ${v}$.`);
  },
_x1A3par() {
    const a = this.randNonZero(-5, 5);
    const b = this.randNonZero(-6, 6);
    const kind = this.randInt(0, 3);
    let f; let ans; let sol;
    if (kind === 0) { f = this.poly([[a, 'x^4'], [b, 'x^2']]); ans = 'Paire'; sol = `$f(-x) = ${this.poly([[a, '(-x)^4'], [b, '(-x)^2']])} = f(x)$ : $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées.`; }
    else if (kind === 1) { f = this.poly([[a, 'x^3'], [b, 'x']]); ans = 'Impaire'; sol = `$f(-x) = ${this.poly([[a, '(-x)^3'], [b, '(-x)']])} = ${this.poly([[-a, 'x^3'], [-b, 'x']])} = -f(x)$ : $f$ est impaire, sa courbe est symétrique par rapport à l'origine.`; }
    else if (kind === 2) { f = `${this.coefStr(a, 'x')}\\sqrt{x^2 + ${Math.abs(b)}}`; ans = 'Impaire'; sol = `$\\sqrt{(-x)^2 + ${Math.abs(b)}} = \\sqrt{x^2 + ${Math.abs(b)}}$, donc $f(-x) = -f(x)$ : $f$ est impaire.`; }
    else { f = this.poly([[a, 'x^2'], [b, 'x'], [1, '']]); ans = 'Ni paire ni impaire'; sol = `$f(1) = ${a + b + 1}$ et $f(-1) = ${a - b + 1}$ : on n'a ni $f(-1) = f(1)$ ni $f(-1) = -f(1)$, donc $f$ n'est ni paire ni impaire.`; }
    if (kind === 3 && (a - b + 1 === a + b + 1 || a - b + 1 === -(a + b + 1))) return this._x1A3par();
    return this._xa('keep', '1A3', 3, 'Parité d\'une fonction',
      'Reconnaître une fonction paire ou impaire et la symétrie de sa courbe',
      `La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$ est-elle paire, impaire, ou ni l'un ni l'autre ?`,
      ans, ['Paire', 'Impaire', 'Ni paire ni impaire', 'Paire et impaire'].filter((s) => s !== ans),
      'Calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$.',
      'Paire : $f(-x) = f(x)$ (symétrie par rapport à l\'axe des ordonnées) ; impaire : $f(-x) = -f(x)$ (symétrie par rapport à l\'origine).',
      sol);
  },
_x1A4ext() {
    const a = this.randNonZero(-4, 4);
    const b = this.randInt(-6, 6);
    const k = this.randChoice([1, 1, 2, -1, -2, 3]);
    return this.makeExact('1A4', 4, 'Abscisse de l\'extremum de $(ax + b)e^{kx}$',
      'Étudier le signe de la dérivée d\'une fonction $(ax + b)e^{kx}$',
      `Soit $f(x) = (${this.polyX([a, b])})${k === 1 ? 'e^{x}' : `e^{${this.coefStr(k, 'x')}}`}$ sur $\\mathbb{R}$. La fonction $f$ admet un extremum : en quelle abscisse ?`,
      this._xf(-(a + b * k), a * k),
      'Dérive avec $(uv)\' = u\'v + uv\'$ et $(e^{kx})\' = ke^{kx}$.',
      'Comme $e^{kx} > 0$, $f\'(x)$ a le signe d\'une expression affine : cherche où elle s\'annule.',
      `$f'(x) = ${this.coefStr(a, `e^{${this.coefStr(k, 'x')}}`)} + (${this.polyX([a, b])}) \\times ${k === 1 ? '' : this.paren(k)}e^{${this.coefStr(k, 'x')}} = (${this.polyX([a * k, a + b * k])})e^{${this.coefStr(k, 'x')}}$. Elle s'annule en changeant de signe pour $x = ${this.frac(-(a + b * k), a * k)}$ : c'est l'abscisse de l'extremum.`.replace(/e\^\{x\}/g, 'e^{x}'),
      { instruction: 'Saisir la valeur exacte (entier ou fraction).' });
  },
_x1A4mod() {
    const N0 = this.randChoice([100, 200, 500, 1000, 2000]);
    const t = this.randChoice([2, 5, 10, 20, -10, -20, -5]);
    const n = this.randInt(2, 5);
    const q = 1 + t / 100;
    const v = Math.round(N0 * q ** n * 100) / 100;
    return this.makeExact('1A4', 3, 'Croissance exponentielle discrète',
      'Modéliser une évolution à taux constant (lien avec les suites géométriques)',
      `Une population de $${N0}$ individus ${t > 0 ? 'augmente' : 'diminue'} de $${Math.abs(t)}\\,\\%$ par an. On modélise son effectif après $n$ années par $N(n) = ${N0} \\times ${this.dec(q)}^n$. Calculer $N(${n})$ (arrondir au centième).`,
      this._xd(v, 2),
      `${t > 0 ? 'Augmenter' : 'Diminuer'} de $${Math.abs(t)}\\,\\%$ revient à multiplier par $${this.dec(q)}$.`,
      `Calcule $${this.dec(q)}^{${n}}$ puis multiplie par $${N0}$.`,
      `$N(${n}) = ${N0} \\times ${this.dec(q)}^{${n}} \\approx ${this.dec(v, 2)}$. La suite $(N(n))$ est géométrique de raison $${this.dec(q)}$ : c'est une évolution exponentielle.`,
      { instruction: 'Saisir la valeur arrondie au centième, par exemple 1102,5.' });
  },
_x1A4dec() {
    const N0 = this.randChoice([50, 80, 100, 200, 500, 1000]);
    const k = this.randChoice([0.1, 0.2, 0.25, 0.5, 0.05, 2, 3]);
    return this.makeExact('1A4', 2, 'Décroissance exponentielle $e^{-kt}$',
      'Dériver une fonction $t \\mapsto Ae^{-kt}$',
      `La quantité d'un médicament dans le sang est modélisée par $Q(t) = ${N0}e^{-${this.dec(k)}t}$ (en mg, $t$ en heures). Calculer $Q'(0)$, vitesse d'évolution de la quantité à l'instant $t = 0$ (en mg/h).`,
      this._xd(-k * N0),
      'Pour tout réel $a$, la dérivée de $t \\mapsto e^{at}$ est $t \\mapsto ae^{at}$.',
      `Ici $a = -${this.dec(k)}$ et $e^0 = 1$.`,
      `$Q'(t) = ${N0} \\times (-${this.dec(k)})e^{-${this.dec(k)}t} = ${this.dec(-k * N0)}e^{-${this.dec(k)}t}$, donc $Q'(0) = ${this.dec(-k * N0)}$ : la quantité diminue (fonction décroissante).`,
      { instruction: 'Saisir un nombre (avec son signe).' });
  },
gen_1A3(tier) {
    const xq = this._lyX('1A3', tier, [2, 4, 2, 2][tier - 1]);
    if (xq) return xq;
    if (tier === 1) {
      if (this.randInt(0, 2) === 0) {
        const a = this.randNonZero(-6, 7);
        const n = this.randInt(3, 7);
        const b = this.randInt(-5, 5);
        const fs = this.poly([[a, `x^${n}`], [b, 'x']]);
        const ds = this.poly([[a * n, this.pow('x', n - 1)], [b, '']]);
        return this._xa([this._xdev([a * n, ...Array(n - 2).fill(0), b]), this._XDER(1), null, 'developpement'], '1A3', 1, 'Dérivée d\'une fonction polynôme',
          "Appliquer $(x^n)' = nx^{n-1}$",
          `Déterminer la dérivée de $f(x) = ${fs}$.`,
          `$f'(x) = ${ds}$`,
          [`$f'(x) = ${this.poly([[a, this.pow('x', n - 1)], [b, '']])}$`, `$f'(x) = ${this.poly([[a * n, `x^${n}`], [b, '']])}$`, `$f'(x) = ${this.poly([[a * n, this.pow('x', n - 1)], [b, 'x']])}$`, `$f'(x) = ${this.poly([[a * (n - 1), this.pow('x', n - 1)], [b, '']])}$`, `$f'(x) = ${this.poly([[-a * n, this.pow('x', n - 1)], [b, '']])}$`, `$f'(x) = ${this.poly([[a * (n + 1), this.pow('x', n - 1)], [b, '']])}$`],
          "$(x^n)' = nx^{n-1}$ et $(kx)' = k$.",
          `Multiplie le coefficient par l'exposant ${n}, puis diminue l'exposant de 1.`,
          `$f'(x) = ${a} \\times ${n}${this.pow('x', n - 1)}${b === 0 ? '' : ' ' + this.formatSign(b)} = ${ds}$.`
        );
      }
      const a = this.randNonZero(-4, 4);
      const b = this.randInt(-6, 6);
      const c = this.randInt(-9, 9);
      const d = this.randInt(-9, 9);
      const fs = this.polyX([a, b, c, d]);
      const ds = this.polyX([3 * a, 2 * b, c]);
      return this._xa([this._xdev([3 * a, 2 * b, c]), this._XDER(1), null, 'developpement'], '1A3', 1, 'Dérivée d\'une fonction polynôme',
        "Dériver terme à terme un polynôme",
        `Déterminer la dérivée de $f(x) = ${fs}$.`,
        `$f'(x) = ${ds}$`,
        [`$f'(x) = ${this.polyX([3 * a, 2 * b, c, d])}$`, `$f'(x) = ${this.polyX([3 * a, b, c])}$`, `$f'(x) = ${this.polyX([a, b, c])}$`, `$f'(x) = ${this.polyX([3 * a, 2 * b, 0])}$`, `$f'(x) = ${this.polyX([-3 * a, 2 * b, c])}$`, `$f'(x) = ${this.polyX([2 * a, b, c])}$`],
        "La dérivée d'une somme est la somme des dérivées ; la dérivée d'une constante est nulle.",
        "$(x^3)' = 3x^2$, $(x^2)' = 2x$, $(x)' = 1$.",
        `$f'(x) = ${a} \\times 3x^2 ${this.formatSign(b)} \\times 2x ${this.formatSign(c)} = ${ds}$.`.replace(/[+-] 0 \\times 2x /, '').replace(/ [+-] 0 = /, ' = ')
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const a = this.randNonZero(-4, 5);
        const b = this.randNonZero(-6, 6);
        const c = this.randNonZero(-4, 5);
        const d = this.randNonZero(-6, 6);
        const ds = this.polyX([2 * a * c, a * d + b * c]);
        return this._xa([this._xdev([2 * a * c, a * d + b * c]), this._XDER(1), null, 'developpement'], '1A3', 2, 'Dérivée d\'un produit',
          "Appliquer $(uv)' = u'v + uv'$",
          `Déterminer la dérivée de $f(x) = (${this.polyX([a, b])})(${this.polyX([c, d])})$.`,
          `$f'(x) = ${ds}$`,
          [`$f'(x) = ${a * c}$`, `$f'(x) = ${this.polyX([a * c, a * d + b * c])}$`, `$f'(x) = ${this.polyX([2 * a * c, a * d - b * c])}$`, `$f'(x) = ${this.polyX([2 * a * c, b * d])}$`],
          "Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = " + this.polyX([c, d]) + "$.",
          `$u'(x) = ${a}$ et $v'(x) = ${c}$.`,
          `$f'(x) = u'v + uv' = ${a}(${this.polyX([c, d])}) ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}(${this.polyX([a, b])}) = ${ds}$.`
        );
      }
      if (fam === 1) {
        let a; let b; let c; let d;
        do { a = this.randNonZero(-4, 4); b = this.randInt(-5, 5); c = this.randChoice([1, 1, 2, -1]); d = this.randNonZero(-5, 5); } while (a * d - b * c === 0);
        const N = a * d - b * c;
        const den = `(${this.polyX([c, d])})^2`;
        const ans = `${N < 0 ? '-' : ''}\\frac{${Math.abs(N)}}{${den}}`;
        const wr = (n) => `$f'(x) = ${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${den}}$`;
        return this._xa([String(N), `On a $f'(x) = \\dfrac{k}{${den}}$ : saisir $k$.`], '1A3', 2, 'Dérivée d\'un quotient',
          "Appliquer $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$",
          `Déterminer la dérivée de $f(x) = \\frac{${this.polyX([a, b])}}{${this.polyX([c, d])}}$ sur son ensemble de définition.`,
          `$f'(x) = ${ans}$`,
          [wr(-N), wr(a * d + b * c), wr(a * d), `$f'(x) = \\frac{${this.polyX([a, b])}}{${den}}`.replace(/$/, '$')],
          "Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = " + this.polyX([c, d]) + "$.",
          `$u'(x) = ${a}$ et $v'(x) = ${c}$ ; développe le numérateur $u'v - uv'$.`,
          `$f'(x) = \\frac{${a}(${this.polyX([c, d])}) - ${this.paren(c)}(${this.polyX([a, b])})}{${den}} = ${ans}$.`
        );
      }
      if (fam === 2) {
        const a = this.randNonZero(-4, 4);
        const b = this.randNonZero(-6, 6);
        const k = this.randChoice([1, 2, 3, 5, -1, -2]);
        const N = -k * a;
        const den = `(${this.polyX([a, b])})^2`;
        const mk = (n) => `$f'(x) = ${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${den}}$`;
        return this._xa([String(N), `On a $f'(x) = \\dfrac{k}{${den}}$ : saisir $k$.`], '1A3', 2, 'Dérivée de l\'inverse d\'une fonction',
          "Appliquer $\\left(\\frac{1}{v}\\right)' = -\\frac{v'}{v^2}$",
          `Déterminer la dérivée de $f(x) = ${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{${this.polyX([a, b])}}$.`,
          mk(N),
          [mk(-N), mk(k), `$f'(x) = ${N < 0 ? '-' : ''}\\frac{${Math.abs(N)}}{${this.polyX([a, b])}}$`, mk(N * 2)],
          "$\\left(\\frac{k}{v}\\right)' = -\\frac{k v'}{v^2}$.",
          `Ici $v(x) = ${this.polyX([a, b])}$ et $v'(x) = ${a}$.`,
          `$f'(x) = -\\frac{${this.paren(k)} \\times ${this.paren(a)}}{${den}} = ${mk(N).slice(9, -1)}$.`
        );
      }
      const a = this.randNonZero(-3, 4);
      const b = this.randNonZero(-6, 6);
      const top = this.polyX([3 * a, b]);
      return this._xa([`(${3 * a};${b})`, 'Écrire $f\'(x) = \\dfrac{mx + p}{2\\sqrt{x}}$ et saisir (m ; p).'], '1A3', 2, 'Dérivée d\'un produit avec la racine carrée',
        "Appliquer $(uv)' = u'v + uv'$ avec $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$",
        `Déterminer la dérivée sur $]0 ; +\\infty[$ de $f(x) = (${this.polyX([a, b])})\\sqrt{x}$.`,
        `$f'(x) = \\frac{${top}}{2\\sqrt{x}}$`,
        [`$f'(x) = \\frac{${a}}{2\\sqrt{x}}$`, `$f'(x) = \\frac{${this.polyX([2 * a, b])}}{2\\sqrt{x}}$`, `$f'(x) = \\frac{${this.polyX([3 * a, -b])}}{2\\sqrt{x}}$`, `$f'(x) = ${this.coefStr(a, '\\sqrt{x}')}`.replace(/$/, '$')],
        "Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = \\sqrt{x}$.",
        "Mets tout au même dénominateur $2\\sqrt{x}$ en utilisant $\\sqrt{x} \\times \\sqrt{x} = x$.",
        `$f'(x) = ${a}\\sqrt{x} + \\frac{${this.polyX([a, b])}}{2\\sqrt{x}} = \\frac{${2 * a}x + ${this.polyX([a, b])}}{2\\sqrt{x}} = \\frac{${top}}{2\\sqrt{x}}$.`.replace('+ -', '- ')
      );
    }
    if (tier === 3) {
      if (this.randInt(0, 2) === 0) {
        const a = this.randNonZero(-3, 3);
        const al = this.randInt(-5, 5);
        const b = -2 * a * al;
        const c = this.randInt(-6, 6);
        const wantInc = this.randInt(0, 1) === 1;
        const right = (a > 0) === wantInc;
        const ans = right ? `$[${al} ; +\\infty[$` : `$]-\\infty ; ${al}]$`;
        return this.makeMcq('1A3', 3, 'Variations d\'une fonction polynôme du second degré',
          "Étudier le signe de $f'(x)$",
          `Soit $f(x) = ${this.polyX([a, b, c])}$. Quel est le plus grand intervalle sur lequel $f$ est ${wantInc ? 'croissante' : 'décroissante'} ?`,
          ans,
          [right ? `$]-\\infty ; ${al}]$` : `$[${al} ; +\\infty[$`, `$[${-al} ; +\\infty[$`, `$]-\\infty ; ${-al}]$`, `$[${2 * al} ; +\\infty[$`],
          "Calcule $f'(x)$ puis étudie son signe.",
          `$f'(x) = ${this.polyX([2 * a, b])}$ s'annule en $x = ${al}$.`,
          `$f'(x) = ${this.polyX([2 * a, b])}$ est ${a > 0 ? 'négative puis positive' : 'positive puis négative'} (elle change de signe en $${al}$). Donc $f$ est ${wantInc ? 'croissante' : 'décroissante'} sur ${ans}.`
        );
      }
      const s = this.randChoice([1, -1]);
      const r1 = this.randInt(-4, 2);
      const r2 = r1 + this.randInt(1, 5);
      const A = 2 * s;
      const B = -3 * s * (r1 + r2);
      const C = 6 * s * r1 * r2;
      const D = this.randInt(-6, 6);
      const wantInc = this.randInt(0, 1) === 1;
      const insideInc = s < 0;
      const inside = `$[${r1} ; ${r2}]$`;
      const outside = `$]-\\infty ; ${r1}]$ et sur $[${r2} ; +\\infty[$`;
      const ans = (wantInc === insideInc) ? inside : outside;
      const q3 = this.makeMcq('1A3', 3, 'Variations d\'une fonction polynôme de degré 3',
        "Factoriser $f'(x)$ et dresser son tableau de signes",
        `Soit $f(x) = ${this.polyX([A, B, C, D])}$. Déterminer le ou les plus grands intervalles sur lesquels $f$ est ${wantInc ? 'croissante' : 'décroissante'}.`,
        `Sur ${ans}`,
        [`Sur ${ans === inside ? outside : inside}`, `Sur $[${-r2} ; ${-r1}]$`, `Sur $]-\\infty ; ${-r2}]$ et sur $[${-r1} ; +\\infty[$`, `Sur $[${r1} ; +\\infty[$`, `Sur $]-\\infty ; ${r2}]$`],
        "Calcule $f'(x)$, puis cherche ses racines.",
        `$f'(x) = ${this.polyX([3 * A, 2 * B, C])} = ${6 * s}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$.`.replace('(x + 0)', 'x').replace('(x - 0)', 'x'),
        `$f'(x) = ${6 * s}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$ s'annule en $${r1}$ et $${r2}$ ; elle est du signe de $${6 * s}$ à l'extérieur des racines. Donc $f$ est ${wantInc ? 'croissante' : 'décroissante'} sur ${ans}.`.replace('(x + 0)', 'x').replace('(x - 0)', 'x')
      );
      return ans === inside ? this._Tx(q3, `[${r1};${r2}]`, 'Écrire l\'intervalle avec des bornes exactes, par exemple [-1;3].', null, 'intervalle') : q3;
    }
    if (this.randInt(0, 2) > 0) {
      const s = this.randChoice([1, -1]);
      const r1 = this.randInt(-3, 2);
      const r2 = r1 + this.randInt(1, 4);
      const A = 2 * s;
      const B = -3 * s * (r1 + r2);
      const C = 6 * s * r1 * r2;
      const D = this.randInt(-6, 6);
      const f = (x) => A * x ** 3 + B * x * x + C * x + D;
      const wantMax = this.randInt(0, 1) === 1;
      const xe = (wantMax === (s > 0)) ? r1 : r2;
      const xo = xe === r1 ? r2 : r1;
      const typ = wantMax ? 'maximum' : 'minimum';
      return this._xa([`(${xe};${f(xe)})`, 'Saisir (x ; y) : abscisse où l\'extremum est atteint, puis sa valeur.'], '1A3', 4, 'Extremum local d\'une fonction polynôme',
        "Repérer un changement de signe de $f'$",
        `Soit $f(x) = ${this.polyX([A, B, C, D])}$ définie sur $\\mathbb{R}$. Quel est le ${typ} local de $f$ ?`,
        `$${f(xe)}$, atteint en $x = ${xe}$`,
        [`$${f(xo)}$, atteint en $x = ${xo}$`, `$${f(xe) + 1}$, atteint en $x = ${xe}$`, `$${xe}$, atteint en $x = ${f(xe)}$`, `$${f(-xe)}$, atteint en $x = ${-xe}$`],
        "Un extremum local est atteint là où $f'$ s'annule en changeant de signe.",
        `$f'(x) = ${6 * s}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$.`.replace('(x + 0)', 'x').replace('(x - 0)', 'x'),
        `$f'$ s'annule en $${r1}$ et $${r2}$. ${wantMax ? 'Elle passe du positif au négatif' : 'Elle passe du négatif au positif'} en $${xe}$ : $f$ y admet un ${typ} local égal à $f(${xe}) = ${f(xe)}$.`
      );
    }
    const a = this.randInt(1, 5);
    const t = this.randInt(1, 6);
    const b = a * t * t;
    return this._xa([`(${t};${2 * a * t})`, 'Saisir (x ; m) : abscisse où le minimum est atteint, puis la valeur $m$ du minimum.'], '1A3', 4, 'Optimisation sur $]0 ; +\\infty[$',
      "Étudier les variations pour trouver un minimum",
      `Soit $f(x) = ${this.coefStr(a, 'x')} + \\frac{${b}}{x}$ sur $]0 ; +\\infty[$. Quel est le minimum de $f$ ?`,
      `$${2 * a * t}$, atteint en $x = ${t}$`,
      [`$${a * t + b}$, atteint en $x = 1$`, `$${a * t}$, atteint en $x = ${t}$`, `$${2 * a * t}$, atteint en $x = ${t * t}$`, `$${a + b}$, atteint en $x = 1$`],
      "Calcule $f'(x)$ et mets-la au même dénominateur.",
      `$f'(x) = ${a} - \\frac{${b}}{x^2} = \\frac{${this.coefStr(a, 'x^2')} - ${b}}{x^2}$.`,
      `$f'(x) = \\frac{${this.coefStr(a, 'x^2')} - ${b}}{x^2}$ est négative sur $]0 ; ${t}]$ et positive sur $[${t} ; +\\infty[$. Le minimum est $f(${t}) = ${a * t} + ${b / t} = ${2 * a * t}$.`
    );
  },
_1A4_exp(k) {
    return k === 0 ? '1' : `e^{${this.coefStr(k, 'x')}}`;
  },
gen_1A4(tier) {
    const xq = this._lyX('1A4', tier, [3, 3, 3, 3][tier - 1]);
    if (xq) return xq;
    if (tier === 1) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const a = this.randNonZero(-5, 6);
        const b = this.randNonZero(-5, 6);
        let c = this.randNonZero(-4, 5);
        const k = a + b - c;
        return this._xa(k === 1 ? null : [String(k), 'Le résultat s\'écrit $e^{kx}$ : saisir $k$.'], '1A4', 1, 'Propriétés algébriques de l\'exponentielle',
          "Utiliser $e^a e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$",
          `Simplifier l'expression : $A = \\frac{${this._1A4_exp(a)} \\times ${this._1A4_exp(b)}}{${this._1A4_exp(c)}}$.`,
          `$A = ${this._1A4_exp(k)}$`,
          [`$A = ${this._1A4_exp(a * b - c)}$`, `$A = ${this._1A4_exp(a + b + c)}$`, `$A = ${this._1A4_exp(a - b - c)}$`, `$A = ${this._1A4_exp(c - a - b)}$`, `$A = ${this._1A4_exp(k + 1)}$`, `$A = ${this._1A4_exp(k - 1)}$`],
          "$e^u \\times e^v = e^{u+v}$ et $\\frac{e^u}{e^w} = e^{u-w}$.",
          `Additionne les exposants du numérateur puis soustrais celui du dénominateur.`,
          `$A = e^{${this.coefStr(a, 'x')} ${this.formatSign(b).replace(/(\d+)$/, '$1x').replace(/^([+-]) 1x$/, '$1 x')} ${this.formatSign(-c).replace(/(\d+)$/, '$1x').replace(/^([+-]) 1x$/, '$1 x')}} = ${this._1A4_exp(k)}$.`
        );
      }
      if (fam === 1) {
        const a = this.randNonZero(-4, 4);
        const n = this.randInt(2, 4);
        const b = this.randNonZero(-5, 5);
        const k = a * n + b;
        return this._xa(k === 1 ? null : [String(k), 'Le résultat s\'écrit $e^{kx}$ : saisir $k$.'], '1A4', 1, 'Puissance d\'une exponentielle',
          "Utiliser $(e^a)^n = e^{na}$",
          `Simplifier l'expression : $B = \\left(${this._1A4_exp(a)}\\right)^${n} \\times ${this._1A4_exp(b)}$.`,
          `$B = ${this._1A4_exp(k)}$`,
          [`$B = ${this._1A4_exp(a + n + b)}$`, `$B = ${this._1A4_exp(a * n * b)}$`, `$B = ${this._1A4_exp(a ** n + b)}$`, `$B = ${this._1A4_exp(a * n - b)}$`, `$B = ${this._1A4_exp(k + 1)}$`, `$B = ${this._1A4_exp(k - 1)}$`],
          "$(e^a)^n = e^{na}$.",
          `$\\left(${this._1A4_exp(a)}\\right)^${n} = ${this._1A4_exp(a * n)}$.`,
          `$B = ${this._1A4_exp(a * n)} \\times ${this._1A4_exp(b)} = ${this._1A4_exp(k)}$.`
        );
      }
      const a = this.randInt(2, 9);
      const b = this.randNonZero(-6, 6);
      const c = this.randInt(2, 7);
      const k = a + b - c;
      const E = (n) => (n === 0 ? '1' : n === 1 ? 'e' : `e^{${n}}`);
      return this._xa(k === 1 ? null : [String(k), 'Le résultat s\'écrit $e^{n}$ : saisir $n$.'], '1A4', 1, 'Calcul avec des puissances de $e$',
        "Utiliser $e^a e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$",
        `Écrire sous la forme d'une seule puissance de $e$ : $C = \\frac{${E(a)} \\times ${E(b)}}{${E(c)}}$.`,
        `$C = ${E(k)}$`,
        [`$C = ${E(a * b - c)}$`, `$C = ${E(a + b + c)}$`, `$C = ${E(a * b === c ? k + 2 : Math.round(a * b / c) === a * b / c ? a * b / c : k - 1)}$`, `$C = ${E(-k)}$`],
        "$e^a \\times e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$.",
        `Calcule l'exposant $${a} ${this.formatSign(b)} - ${c}$.`,
        `$C = e^{${a} ${this.formatSign(b)} - ${c}} = ${E(k)}$.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        let k;
        do { k = this.randNonZero(-6, 7); } while (k === 1);
        const c = this.randNonZero(-4, 5);
        const d = this.randInt(-6, 6);
        const E = `e^{${this.coefStr(k, 'x')}}`;
        const val = c * k + d;
        return this._xa([String(val), 'Saisir la valeur de $f\'(0)$.'], '1A4', 2, 'Nombre dérivé en $0$ avec $e^{kx}$',
          "Appliquer $(e^{kx})' = ke^{kx}$ puis $e^0 = 1$",
          `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[c, E], [d, 'x']])}$. Déterminer $f'(x)$, puis calculer $f'(0)$.`,
          `$f'(0) = ${val}$`,
          [`$f'(0) = ${c + d}$`, `$f'(0) = ${k + d}$`, `$f'(0) = ${c * k}$`, `$f'(0) = ${c * k - d}$`, `$f'(0) = ${-val}$`],
          "Dérive chaque terme avec $(e^{kx})' = k\\,e^{kx}$, puis remplace $x$ par $0$ en utilisant $e^0 = 1$.",
          `Commence par la dérivée de $${E}$, qui est $${this.coefStr(k, E)}$.`,
          `$f'(x) = ${this.poly([[c * k, E], [d, '']])}$ et $e^0 = 1$, donc $f'(0) = ${d === 0 ? val : `${c * k} ${this.formatSign(d)} = ${val}`}$.`
        );
      }
      if (fam === 1) {
        const a = this.randNonZero(-4, 5);
        const b = this.randInt(-6, 6);
        const ans = `$f'(x) = (${this.polyX([a, a + b])})e^{x}$`;
        return this._xa([`(${a};${a + b})`, 'Écrire $f\'(x) = (mx + p)e^{x}$ et saisir (m ; p).'], '1A4', 2, 'Dérivée d\'un produit avec $e^x$',
          "Appliquer $(uv)' = u'v + uv'$",
          `Déterminer la dérivée de $f(x) = (${this.polyX([a, b])})e^{x}$.`,
          ans,
          [`$f'(x) = ${this.coefStr(a, 'e^{x}')}$`, `$f'(x) = (${this.polyX([a, b])})e^{x}$`, `$f'(x) = (${this.polyX([a, b - a])})e^{x}$`, `$f'(x) = (${this.polyX([a, a * b])})e^{x}$`],
          "Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = e^x$.",
          `$u'(x) = ${a}$ et $v'(x) = e^x$ ; factorise par $e^x$.`,
          `$f'(x) = ${this.coefStr(a, 'e^{x}')} + (${this.polyX([a, b])})e^{x} = (${this.polyX([a, a + b])})e^{x}$.`
        );
      }
      const a = this.randNonZero(-3, 4);
      const b = this.randInt(-5, 5);
      const k = this.randChoice([-3, -2, -1, 2, 3]);
      const ek = `e^{${this.coefStr(k, 'x')}}`;
      const ans = `$f'(x) = (${this.polyX([a * k, a + b * k])})${ek}$`;
      return this._xa([`(${a * k};${a + b * k})`, `Écrire $f'(x) = (mx + p)${ek}$ et saisir (m ; p).`], '1A4', 2, 'Dérivée de $(ax + b)e^{kx}$',
        "Combiner produit et $(e^{kx})' = ke^{kx}$",
        `Déterminer la dérivée de $f(x) = (${this.polyX([a, b])})${ek}$.`,
        ans,
        [`$f'(x) = (${this.polyX([a * k, a + b])})${ek}$`, `$f'(x) = ${this.coefStr(a * k, ek)}$`, `$f'(x) = (${this.polyX([a, a + b * k])})${ek}$`, `$f'(x) = (${this.polyX([a * k, b * k - a])})${ek}$`],
        `Pose $u(x) = ${this.polyX([a, b])}$ et $v(x) = ${ek}$, donc $v'(x) = ${this.coefStr(k, ek)}$.`,
        "Factorise par l'exponentielle.",
        `$f'(x) = ${this.coefStr(a, ek)} + (${this.polyX([a, b])}) \\times ${this.paren(k)}${ek} = (${this.polyX([a * k, a + b * k])})${ek}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      let a; let b; let c; let d;
      do { a = this.randNonZero(-4, 4); c = this.randInt(-4, 4); } while (a === c);
      b = this.randInt(-6, 6);
      d = this.randInt(-6, 6);
      const L = this.poly([[a, 'x'], [b, '']]);
      if (fam === 0) {
        const R = this.poly([[c, 'x'], [d, '']]);
        const xs = this.frac(d - b, a - c);
        return this._xa([this._xf(d - b, a - c)], '1A4', 3, 'Équation avec des exponentielles',
          "Utiliser $e^A = e^B \\iff A = B$",
          `Résoudre dans $\\mathbb{R}$ l'équation : $e^{${L}} = ${this.pow('e', R)}$.`,
          `$S = \\{${xs}\\}$`,
          [`$S = \\{${this.frac(d + b, a - c)}\\}$`, `$S = \\{${this.frac(d - b, a + c === 0 ? 1 : a + c)}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(b - d, a - c)}\\}$`, `$S = \\{${this.frac(d - b + 1, a - c)}\\}$`, `$S = \\{${this.frac(d - b - 1, a - c)}\\}$`],
          "La fonction exponentielle est strictement croissante : $e^A = e^B \\iff A = B$.",
          `Résous l'équation du premier degré $${L} = ${R}$.`,
          `$${this._iffChain(`e^{${L}} = ${this.pow('e', R)}`, `${L} = ${R}`, `${this.coefStr(a - c, 'x')} = ${d - b}`, `x = ${xs}`)}$.`
        );
      }
      if (fam === 1) {
        const xs = this.frac(-b, a);
        const k = this.randChoice([1, 1, 2, 3]);
        const lhs = k === 1 ? `e^{${L}} = 1` : `${k}e^{${L}} = ${k}`;
        return this._xa([this._xf(-b, a)], '1A4', 3, 'Équation $e^{u(x)} = 1$',
          "Utiliser $e^A = 1 \\iff A = 0$",
          `Résoudre dans $\\mathbb{R}$ l'équation : $${lhs}$.`,
          `$S = \\{${xs}\\}$`,
          [`$S = \\{${this.frac(b, a)}\\}$`, `$S = \\{${this.frac(1 - b, a)}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(-a, b === 0 ? 1 : b)}\\}$`],
          "$e^A = 1 = e^0 \\iff A = 0$.",
          `Résous $${L} = 0$.`,
          `$${this._iffChain(lhs, `e^{${L}} = e^{0}`, `${L} = 0`, `x = ${xs}`)}$.`
        );
      }
      const R = this.poly([[c, 'x'], [d, '']]);
      const op = this.randChoice(['>', '<', '\\ge', '\\le']);
      const closed = op === '\\ge' || op === '\\le';
      const greater = op === '>' || op === '\\ge';
      const k = a - c;
      const xs = this.frac(d - b, k);
      const right = greater === (k > 0);
      const ans = right ? `$S = ${this._1re_iv(xs, null, closed, false)}$` : `$S = ${this._1re_iv(null, xs, false, closed)}$`;
      const opp = right ? `$S = ${this._1re_iv(null, xs, false, closed)}$` : `$S = ${this._1re_iv(xs, null, closed, false)}$`;
      return this.makeMcq('1A4', 3, 'Inéquation avec des exponentielles',
        "Utiliser $e^A < e^B \\iff A < B$",
        `Résoudre dans $\\mathbb{R}$ l'inéquation : $e^{${L}} ${op} ${this.pow('e', R)}$.`,
        ans,
        [opp, right ? `$S = ${this._1re_iv(xs, null, !closed, false)}$` : `$S = ${this._1re_iv(null, xs, false, !closed)}$`, `$S = ${this._1re_iv(this.frac(b - d, k), null, closed, false)}$`, `$S = ${this._1re_iv(null, this.frac(b - d, k), false, closed)}$`],
        "La fonction exponentielle est strictement croissante : elle conserve l'ordre.",
        `Résous l'inéquation $${L} ${op} ${R}$ ; attention si tu divises par un nombre négatif.`,
        `$${this._iffChain(`e^{${L}} ${op} ${this.pow('e', R)}`, `${L} ${op} ${R}`, `${this.coefStr(k, 'x')} ${op} ${d - b}`)}$. ${k < 0 ? 'On divise par $' + k + ' < 0$ : le sens de l\'inégalité change. ' : ''}Donc ${ans}.`
      );
    }
    const fam = this.randInt(0, 2);
    if (fam === 0) {
      const a = this.randNonZero(-3, 3);
      const b = this.randInt(-5, 5);
      const xe = this.frac(-(a + b), a);
      const typ = a > 0 ? 'minimum' : 'maximum';
      const ivC = (x, right) => `$${right ? this._1re_iv(x, null, true, false) : this._1re_iv(null, x, false, true)}$`;
      return this.makeMcq('1A4', 4, 'Étude d\'une fonction $(ax + b)e^x$',
        "Étudier le signe de $f'(x)$ sachant que $e^x > 0$",
        `Soit $f(x) = (${this.polyX([a, b])})e^{x}$ sur $\\mathbb{R}$. Déterminer le plus grand intervalle sur lequel $f$ est croissante.`,
        ivC(xe, a > 0),
        [ivC(xe, a < 0), ivC(this.frac(-b, a), a > 0), ivC(this.frac(a + b, a), a > 0), '$\\mathbb{R}$'],
        "Dérive avec $(uv)' = u'v + uv'$ puis factorise par $e^x$.",
        `$f'(x) = (${this.polyX([a, a + b])})e^{x}$, du signe de $${this.polyX([a, a + b])}$.`,
        `$f'(x) = (${this.polyX([a, a + b])})e^{x}$. Comme $e^x > 0$, $f'(x)$ a le signe de $${this.polyX([a, a + b])}$, qui s'annule en $${xe}$ en passant ${a > 0 ? 'du négatif au positif' : 'du positif au négatif'}. Donc $f$ est croissante sur ${ivC(xe, a > 0)} et décroissante sur ${ivC(xe, a < 0)} : elle admet un ${typ} en $x = ${xe}$.`
      );
    }
    if (fam === 1) {
      const k = this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
      const c = this.randChoice([1, 2, 3, -1, -2]);
      const ek = `e^{${this.coefStr(k, 'x')}}`;
      const xe = this.frac(-1, k);
      const typ = (c * k < 0) ? 'maximum' : 'minimum';
      const ivD = (x, right) => `$${right ? this._1re_iv(x, null, true, false) : this._1re_iv(null, x, false, true)}$`;
      const decRight = c * k < 0;
      return this.makeMcq('1A4', 4, 'Extremum d\'une fonction $cxe^{kx}$',
        "Étudier le signe de $f'(x)$ sachant que $e^{kx} > 0$",
        `Soit $f(x) = ${this.coefStr(c, 'x')}${ek}$ sur $\\mathbb{R}$. Déterminer le plus grand intervalle sur lequel $f$ est décroissante.`,
        ivD(xe, decRight),
        [ivD(xe, !decRight), ivD(this.frac(1, k), decRight), ivD(String(k), decRight), ivD('0', decRight)],
        "$f'(x) = u'v + uv'$ avec $u(x) = " + this.coefStr(c, 'x') + "$.",
        `$f'(x) = ${c === 1 ? '' : c === -1 ? '-' : c}(${this.polyX([k, 1])})${ek}$.`,
        `$f'(x) = ${this.poly([[c, ek], [c * k, 'x' + ek]])} = ${c === 1 ? '' : c === -1 ? '-' : c}(${this.polyX([k, 1])})${ek}$, qui s'annule en $x = ${xe}$ en changeant de signe. Le coefficient de $x$ dans $f'(x)/e^{${this.coefStr(k, 'x')}}$ vaut $${c * k}$, donc $f'$ passe ${c * k > 0 ? 'du négatif au positif' : 'du positif au négatif'} : $f$ est décroissante sur ${ivD(xe, decRight)} et croissante sur ${ivD(xe, !decRight)} ; elle admet un ${typ} en $x = ${xe}$.`.replace('(x)/e', '(x) / e')
      );
    }
    const a = this.randNonZero(-4, 4);
    const b = this.randNonZero(-6, 6);
    const r = this.frac(-b, a);
    const pos = a > 0;
    const ans = pos ? `$${this._1re_iv(r, null, true, false)}$` : `$${this._1re_iv(null, r, false, true)}$`;
    const opp = pos ? `$${this._1re_iv(null, r, false, true)}$` : `$${this._1re_iv(r, null, true, false)}$`;
    return this.makeMcq('1A4', 4, 'Signe d\'une expression avec exponentielle',
      "Utiliser $e^x > 0$ pour tout réel $x$",
      `Sur quel ensemble la fonction $f(x) = (${this.polyX([a, b])})e^{x}$ est-elle positive ou nulle ?`,
      ans,
      [opp, `$${this._1re_iv(this.frac(b, a), null, true, false)}$`, '$\\mathbb{R}$', `$${this._1re_iv(null, this.frac(b, a), false, true)}$`],
      "Pour tout réel $x$, $e^x > 0$ : le signe de $f(x)$ est celui de l'autre facteur.",
      `Étudie le signe de $${this.polyX([a, b])}$.`,
      `$e^x > 0$, donc $f(x) \\ge 0 \\iff ${this.polyX([a, b])} \\ge 0 \\iff x ${pos ? '\\ge' : '\\le'} ${r}$${pos ? '' : ' (on divise par un nombre négatif)'}. L'ensemble cherché est ${ans}.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A3': { 1: ['_x1A3nd', '_x1A3som'], 2: ['_x1A3xn'], 3: ['_x1A3pt', '_x1A3par'], 4: ['_x1A3ineg'] },
'1A4': { 2: ['_x1A4dec'], 3: ['_x1A4mod'], 4: ['_x1A4ext'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const pick = (arr) => U.randChoice(arr);
const DEDICATED = {};
const THEMES = {};
const LYC_EXCLUDE = {};
const LYC_ONLY = {
'sante-06': { '1A4': /[Dd]érivée|dérivé|Étude d'une fonction|[Ee]xtremum/ }
};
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
'sante-06': ['1A3', 'TA8', '1A4']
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
(window.MathsChapitres = window.MathsChapitres || {})["sante-06"] = "f5caba";
