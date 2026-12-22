// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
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
      `$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f'$ est croissante sur ${ans} (on dit que $f$ y est convexe).`);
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
      `La masse d'une culture de levures, de $${N0}$ mg au départ, ${t > 0 ? 'augmente' : 'diminue'} de $${Math.abs(t)}\\,\\%$ par heure. On modélise cette masse, en mg, après $n$ heures par $N(n) = ${N0} \\times ${this.dec(q)}^n$. Calculer $N(${n})$ (arrondir au centième).`,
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
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const lireTangente = (tier) => {
    const [x0, y0, m, a] = tier === 1 ? pick([[4, 4, 1, 0.12], [3, 4, 1, 0.1], [5, 5, 0.5, 0.08], [4, 3, 0.5, 0.06], [2, 3, 1, 0.08], [6, 4, 0.5, 0.05], [5, 3, 0.5, 0.07]]) : pick([[4, 5, -1, 0.1], [5, 4, -0.5, 0.06], [3, 6, -1, 0.09], [6, 3, -0.5, 0.08], [2, 6, -0.5, 0.05], [4, 4, -0.5, 0.07], [5, 5, -1, 0.05]]);
    const u = pick([1, 5, 10]), g = repere(10, 1, 8 * u, u, 't (h)', 'C (mg/L)'), sg = m > 0 ? -1 : 1, f = (x) => u * (y0 + m * (x - x0) + sg * a * (x - x0) ** 2), tg = (x) => u * (y0 + m * (x - x0));
    const ok = (h) => { let i = x0, j = x0; while (i > 0.05 && h(i - 0.05) >= 0 && h(i - 0.05) <= 8 * u) i -= 0.05; while (j < 9.95 && h(j + 0.05) >= 0 && h(j + 0.05) <= 8 * u) j += 0.05; return [i, j]; };
    const [a1, b1] = ok(f), [a2, b2] = ok(tg), d = m > 0 ? 2 : -2, x1 = x0 + (tg(x0 + 2) >= 0 && tg(x0 + 2) <= 8 * u && x0 + 2 <= 10 ? 2 : -2);
    return ex('Vitesse lue sur une tangente', 'Lire un nombre dérivé sur une figure', `La courbe bleue donne la concentration $C$ d'un médicament. La droite rouge est la tangente à la courbe au point d'abscisse $${x0}$.${svg(g.w, g.h, `Courbe de concentration et sa tangente. La tangente passe par les points (${x0} ; ${dec(tg(x0))}) et (${x1} ; ${dec(tg(x1))}). Le temps est en heures, la concentration en mg/L.`, g.b + courbe(g, f, a1, b1) + L(g.X(a2), g.Y(tg(a2)), g.X(b2), g.Y(tg(b2)), { c: ROUGE, w: 2 }) + dot(g.X(x0), g.Y(tg(x0)), ROUGE))}**Quelle est la vitesse de variation de la concentration à l'instant $t = ${x0}$, en mg/L par heure ?**\n\n*Écrire un nombre négatif si la concentration diminue.*`, m * u,
      'La vitesse de variation à un instant est le nombre dérivé, donc la pente de la tangente.', 'Choisis deux points de la droite rouge situés sur des nœuds du quadrillage, puis divise la différence des ordonnées par celle des abscisses.',
      `La tangente passe par $(${x0} ; ${nb(tg(x0))})$ et $(${x1} ; ${nb(tg(x1))})$.\n\n$C'(${x0}) = \\dfrac{${nb(tg(Math.max(x0, x1)))} - ${nb(tg(Math.min(x0, x1)))}}{${Math.max(x0, x1)} - ${Math.min(x0, x1)}} = ${nb(m * u)}$ mg/L par heure.\n\nLa concentration ${d > 0 ? 'augmente' : 'diminue'} à cet instant : le signe est cohérent avec la courbe.`);
  };
const vitesseK = () => {
    const k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), c = pick([4, 6, 8, 10, 12, 20, 30, 40]), t = rnd(2, 6);
    return ex('Vitesse d\'élimination à partir de la concentration', 'Utiliser une vitesse proportionnelle', `La concentration $C$ d'un médicament vérifie $C'(t) = -${nb(k)}\\,C(t)$ ($t$ en heures, $C$ en mg/L). À l'instant $t = ${t}$, on mesure $C(${t}) = ${c}$ mg/L.\n\n**Quelle est la valeur de $C'(${t})$, en mg/L par heure ?**`, -k * c,
      'Remplace $C(t)$ par la mesure dans l\'égalité donnée.', 'La vitesse est proportionnelle à la concentration du moment ; elle est négative quand la concentration baisse.',
      `$C'(${t}) = -${nb(k)} \\times C(${t}) = -${nb(k)} \\times ${c} = ${nb(-k * c)}$ mg/L par heure.\n\nÀ cet instant, la concentration baisse au rythme de $${nb(k * c)}$ mg/L par heure. Ce rythme ralentira ensuite, puisque $C$ diminue.`);
  };
const affine = (tier) => {
    const [q, u, uT, N, d, h] = pick([['Le nombre de cas cumulés d\'une épidémie', 'cas', 'jours', 100 * rnd(3, 30), 10 * rnd(1, 9), pick([0.5, 2, 3])], ['La masse d\'un nourrisson', 'g', 'jours', 100 * rnd(30, 45), 5 * rnd(4, 7), pick([2, 3, 4])], ['La concentration d\'un médicament', 'mg/L', 'heures', rnd(12, 40), -pick([1.5, 2, 2.5, 3, 4]), pick([0.1, 0.2, 0.5])], ['La température d\'un patient', '°C', 'heures', arr(38 + rnd(0, 20) / 10, 1), -pick([0.2, 0.3, 0.4]), pick([0.5, 0.25, 2])]]);
    const t = rnd(3, 12), inv = tier === 2, v = arr(N + d * h, 4), unit = u === 'cas' ? '' : ` en ${u},`;
    if (!inv) return ex('Prévoir une valeur proche', 'Utiliser l\'approximation affine', `${q}${unit ? ',' : ''}${unit} est modélisé${/^La/.test(q) ? 'e' : ''} par une fonction $f$ du temps, en ${uT}. On sait que $f(${t}) = ${nb(N)}$ et $f'(${t}) = ${nb(d)}$.\n\n**Quelle valeur approchée de $f(${nb(t + h)})$ obtient-on avec la tangente ?**`, v,
      `$f'(${t})$ est le rythme de variation à l'instant $${t}$.`, `Pour $h$ petit, $f(${t} + h) \\approx f(${t}) + h\\,f'(${t})$.`,
      `Ici $h = ${nb(t + h)} - ${t} = ${nb(h)}$.\n\n$f(${nb(t + h)}) \\approx ${nb(N)} + ${nb(h)} \\times ${d < 0 ? `(${nb(d)})` : nb(d)} = ${nb(v)}$.\n\nC'est l'ordonnée du point de la tangente d'abscisse $${nb(t + h)}$ : l'approximation n'est bonne que pour $h$ petit.`);
    return ex('Estimer une vitesse avec deux mesures', 'Approcher un nombre dérivé', `${q}${unit ? ',' : ''}${unit} est modélisé${/^La/.test(q) ? 'e' : ''} par une fonction $f$ du temps, en ${uT}. On mesure $f(${t}) = ${nb(N)}$ et $f(${nb(t + h)}) = ${nb(v)}$.\n\n**Quelle valeur approchée de $f'(${t})$ ces deux mesures donnent-elles ?**\n\n*Écrire un nombre négatif si la quantité diminue.*`, d,
      'Un nombre dérivé s\'approche par un taux de variation sur un petit intervalle.', '$f\'(a) \\approx \\dfrac{f(a + h) - f(a)}{h}$.',
      `$h = ${nb(t + h)} - ${t} = ${nb(h)}$.\n\n$f'(${t}) \\approx \\dfrac{${nb(v)} - ${nb(N)}}{${nb(h)}} = \\dfrac{${nb(arr(d * h, 4))}}{${nb(h)}} = ${nb(d)}$ ${u} par ${uT.replace(/s$/, '')}.\n\nPlus les deux mesures sont proches, meilleure est l'approximation, tant que la précision des mesures le permet.`);
  };
const jugerParabole = (tier) => {
    let a, b, t1; do { a = pick([0.5, 1, 1.5, 2, 3]); b = pick([4, 6, 8, 10, 12]); t1 = rnd(1, b - 1); } while (2 * t1 === b);
    const f = (t) => G.roundNum(a * t * (b - t), 6), ab = a * b, A = a === 1 ? '' : nb(a);
    return juger('Concentration après une prise : juger la courbe', 'Étudier un modèle par sa dérivée', `Après une prise orale, on modélise la concentration d'un médicament, en mg/L, par $C(t) = ${nb(ab)}t - ${A}t^{2}$, pour $t$ entre $0$ et $${b}$ heures.`,
      () => [
        Ct((y) => `Pour tout $t$ de $[0 ; ${b}]$, $C'(t) = ${y}$.`, `${nb(ab)} - ${nb(2 * a)}t`, [`${nb(ab)} - ${A}t`, `${nb(ab)}t - ${nb(2 * a)}t`], `La dérivée de $${nb(ab)}t$ est $${nb(ab)}$ et celle de $${A}t^{2}$ est $${nb(2 * a)}t$.`),
        C((y) => `La concentration est maximale au bout de $${y}$ h.`, b / 2, [b, b / 4, ab], `$C'(t) = 0$ pour $t = \\dfrac{${nb(ab)}}{${nb(2 * a)}} = ${nb(b / 2)}$, et $C'$ passe de positive à négative.`),
        C((y) => `La concentration maximale est de $${y}$ mg/L.`, f(b / 2), [ab, f(b / 2) * 2, f(1)], `$C(${nb(b / 2)}) = ${nb(ab)} \\times ${nb(b / 2)} - ${a === 1 ? '' : `${nb(a)} \\times `}${nb(b / 2)}^{2} = ${nb(f(b / 2))}$.`),
        C((y) => `Juste après la prise, la concentration augmente au rythme de $${y}$ mg/L par heure.`, ab, [f(1), 2 * a, 0], `$C'(0) = ${nb(ab)}$.`),
        P(`À l'instant $t = ${t1}$, la concentration est en train d'augmenter.`, 2 * t1 < b, `$C'(${t1}) = ${nb(ab)} - ${nb(2 * a * t1)} = ${nb(ab - 2 * a * t1)}$ : elle ${2 * t1 < b ? 'augmente' : 'diminue'}.`),
        P(`La concentration est nulle à l'instant $t = ${b}$.`, true, `$C(${b}) = ${nb(ab)} \\times ${b} - ${a === 1 ? '' : `${nb(a)} \\times `}${b}^{2} = 0$.`),
        P(`Au moment du pic, la vitesse de variation est maximale.`, false, 'Au pic, la vitesse de variation est nulle : la tangente est horizontale.')
      ], 'Calcule d\'abord $C\'(t)$ et étudie son signe.', 'Pic : là où $C\'$ s\'annule en passant de positive à négative.', tier === 2 ? 4 : 5);
  };
const picExp = () => {
    let A, k, v; do { A = pick([4, 5, 6, 8, 10, 12, 15, 20, 30]); k = pick([0.2, 0.25, 0.4, 0.5, 1, 2]); v = A / k / Math.E; } while (!clair(v, 1));
    return ex('Concentration maximale après une prise', 'Calculer la valeur d\'un maximum', `Après une prise orale, la concentration d'un médicament est $C(t) = ${A}t\\,e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$, en mg/L ($t$ en heures, $t \\geq 0$).\n\n**Quelle est la concentration maximale, en mg/L ?**${calc(1)}`, arr(v, 1),
      'Cherche d\'abord l\'instant où la dérivée s\'annule.', `$C'(t) = ${A}\\left(1 - ${k === 1 ? '' : nb(k)}t\\right)e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$. Ensuite, remplace $t$ dans $C(t)$, et non dans $C'(t)$.`,
      `Produit $u = ${A}t$, $v = e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$ : $C'(t) = ${A}\\left(1 - ${k === 1 ? '' : nb(k)}t\\right)e^{${k === 1 ? '-t' : `-${nb(k)}t`}}$, du signe de $1 - ${k === 1 ? '' : nb(k)}t$.\n\n$C$ augmente jusqu'à $t = \\dfrac{1}{${nb(k)}} = ${nb(1 / k)}$ h, puis diminue.\n\nMaximum : $C(${nb(1 / k)}) = ${A} \\times ${nb(1 / k)} \\times e^{-1} \\approx ${nb(arr(v, 1))}$ mg/L.`);
  };
const chaineProduit = () => {
    let A, k, t, e; do { A = pick([4, 5, 10, 20, 30]); k = pick([0.1, 0.2, 0.3, 0.5]); t = rnd(1, 6); e = arr(Math.exp(-k * t), 3); } while (!clair(Math.exp(-k * t), 3) || Math.abs(k * (t - 1) - 1) < 1e-6 || Math.abs(k * t - 1) < 1e-6);
    return travail({
      sujet: 'vitesse à un instant donné', corriger: Math.random() < 0.5 && `**Quelle est la bonne valeur de $C'(${t})$ ?**\n\n*Garder l'exponentielle arrondie au millième, comme dans le calcul.*`,
      intro: `La concentration d'un médicament est $C(t) = u(t)\\,v(t)$, avec $u(t) = ${A}t$ et $v(t) = e^{-${nb(k)}t}$. On calcule $C'(${t})$.`,
      etapes: [
        { juste: () => A * t, dire: (w) => `$u(${t}) = ${A} \\times ${t} = ${nb(w[0])}$` },
        { juste: () => A, dire: () => `$u'(${t}) = ${A}$` },
        { juste: () => e, dire: (w) => `$v(${t}) \\approx ${nb(w[2])}$` },
        { juste: (w) => arr(-k * w[2], 5), faux: (w) => w[2], dire: (w, f) => (f ? `$v'(${t}) = v(${t}) \\approx ${nb(w[3])}$` : `$v'(${t}) = -${nb(k)} \\times ${nb(w[2])} = ${nb(w[3])}$`), pourquoi: `La dérivée de $e^{-${nb(k)}t}$ est $-${nb(k)}\\,e^{-${nb(k)}t}$ : on a oublié le facteur $-${nb(k)}$.` },
        { juste: (w) => arr(w[1] * w[2] + w[0] * w[3], 4), faux: (w) => arr(w[1] * w[3], 4), dire: (w, f) => (f ? `$C'(${t}) = u'v' = ${nb(w[1])} \\times ${w[3] < 0 ? `(${nb(w[3])})` : nb(w[3])} \\approx ${nb(w[4])}$` : `$C'(${t}) = u'v + uv' = ${nb(w[1])} \\times ${nb(w[2])} + ${nb(w[0])} \\times ${w[3] < 0 ? `(${nb(w[3])})` : nb(w[3])} \\approx ${nb(w[4])}$`), pourquoi: 'La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$.' }
      ],
      indice: 'Contrôle chaque dérivée séparément, puis la formule finale.', indice2: '$(e^{-kt})\' = -k\\,e^{-kt}$ et $(uv)\' = u\'v + uv\'$.',
      controle: `Le pic a lieu à $t = \\dfrac{1}{${nb(k)}} ${eg(1 / k, 1)}$ h : à $t = ${t}$ h, la vitesse doit être ${k * t < 1 ? 'positive' : 'négative'}.`
    });
  };
const inflexionCas = (tier) => {
    const a = pick([4, 5, 6, 8, 9, 10, 12, 15]), jour = tier === 3;
    return ex(jour ? 'Moment où une épidémie ralentit' : 'Rythme maximal d\'une épidémie', 'Exploiter la dérivée seconde', `Le nombre cumulé de cas d'une épidémie est modélisé par $N(t) = -t^{3} + ${3 * a}t^{2}$, pour $t$ entre $0$ et $${2 * a}$ jours. Le rythme de l'épidémie est $N'(t)$, en cas par jour.\n\n${jour ? '**Au bout de combien de jours le rythme est-il maximal ?**' : '**Quel est le rythme maximal, en cas par jour ?**'}`, jour ? a : 3 * a * a,
      'Le rythme est la fonction $N\'$ : c\'est elle qu\'il faut maximiser.', `La dérivée de $N'$ est $N''(t) = -6t + ${6 * a}$. Étudie son signe.`,
      `$N'(t) = -3t^{2} + ${6 * a}t$ et $N''(t) = -6t + ${6 * a}$.\n\n$N''(t) > 0$ avant $t = ${a}$ et $N''(t) < 0$ après : $N'$ augmente puis diminue, elle est maximale pour $t = ${a}$.\n\n${jour ? `Le rythme est donc maximal au bout de $${a}$ jours. C'est l'abscisse du point d'inflexion de la courbe de $N$ : les cas continuent d'augmenter, mais de moins en moins vite.` : `$N'(${a}) = -3 \\times ${a}^{2} + ${6 * a} \\times ${a} = ${nb(3 * a * a)}$ cas par jour. Il ne faut pas calculer $N(${a})$, qui est le nombre total de cas à cet instant.`}`);
  };
const ordrePic = () => {
    const A = pick([6, 8, 10, 12, 20]), k = pick([0.2, 0.25, 0.4, 0.5]);
    return G._orderQuestion({
      titre: 'Établir le pic d\'une concentration', competence: 'Ordonner une étude de fonction', sujet: `La concentration d'un médicament est $C(t) = ${A}t\\,e^{-${nb(k)}t}$ pour $t \\geq 0$. On veut montrer qu'elle passe par un maximum et le calculer.`,
      etapes: [`$C$ est un produit : $C = uv$, avec $u(t) = ${A}t$ et $v(t) = e^{-${nb(k)}t}$, dérivables.`, `On applique $(uv)' = u'v + uv'$ : $C'(t) = ${A}\\,e^{-${nb(k)}t} + ${A}t \\times (-${nb(k)})\\,e^{-${nb(k)}t}$.`, `On factorise : $C'(t) = ${A}\\left(1 - ${nb(k)}t\\right)e^{-${nb(k)}t}$, du signe de $1 - ${nb(k)}t$ car une exponentielle est positive.`, `Ce facteur est positif avant $t = ${nb(1 / k)}$ et négatif après : $C$ augmente puis diminue.`, `Le maximum est donc $C(${nb(1 / k)}) = ${nb(A / k)}\\,e^{-1}$, soit environ $${nb(arr(A / k / Math.E, 1))}$ mg/L.`],
      retenir: 'Dériver, factoriser, étudier le signe, puis calculer la valeur du maximum.', indice: 'On ne peut pas parler de signe avant d\'avoir factorisé.'
    });
  };
const retrouverPic = () => {
    let t, m, v, A, sens = Math.random() < 0.5; do { t = pick([0.5, 1.5, 2, 2.5, 4, 5]); m = pick([3, 4, 5, 6, 8, 9, 10, 12, 15]); v = m * Math.E / t; } while (!clair(v, 1));
    A = arr(v, 1);
    return ex('Retrouver un modèle à partir du pic', 'Déterminer les paramètres d\'un modèle', `La concentration d'un médicament est modélisée par $C(t) = A\\,t\\,e^{-kt}$ ($t$ en heures, $C$ en mg/L). On observe un pic de $${m}$ mg/L au bout de $${nb(t)}$ h.\n\n${sens ? '**Quelle est la valeur de $A$ ?**' : '**Quelle est la vitesse de montée initiale $C\'(0)$, en mg/L par heure ?**'}${calc(1)}`, A,
      'L\'instant du pic donne $k$ ; la hauteur du pic donne ensuite $A$.', '$C\'(t) = A(1 - kt)\\,e^{-kt}$ s\'annule pour $t = \\dfrac{1}{k}$. La valeur du pic est donc $\\dfrac{A}{k}\\,e^{-1}$.',
      `Le pic a lieu à $t = \\dfrac{1}{k}$, donc $k = \\dfrac{1}{${nb(t)}} ${eg(1 / t, 2)}$.\n\nHauteur du pic : $A \\times ${nb(t)} \\times e^{-1} = ${m}$, donc $A = \\dfrac{${m}\\,e}{${nb(t)}} \\approx ${nb(A)}$.${sens ? '' : `\n\n$C'(0) = A(1 - 0)\\,e^{0} = A$ : la vitesse initiale est $A \\approx ${nb(A)}$ mg/L par heure.`}`);
  };
const doseOptimale = () => {
    const a = pick([6, 9, 12, 15, 18, 30, 60, 90]), c = pick([0.2, 0.4, 0.5, 2]);
    return ex('Dose d\'effet maximal', 'Optimiser une fonction du troisième degré', `Dans un modèle, l'effet d'une dose $x$ de médicament A (en mg, entre $0$ et $${a}$) est $E(x) = ${nb(c)}\\,x^{2}(${a} - x)$.\n\n**Quelle dose donne l'effet maximal, en mg ?**`, 2 * a / 3,
      'Développe $E(x)$, puis dérive.', `$E'(x)$ a pour facteur $x(${2 * a} - 3x)$. Étudie son signe entre $0$ et $${a}$.`,
      `$E(x) = ${nb(c)}\\left(${a}x^{2} - x^{3}\\right)$, donc $E'(x) = ${nb(c)}\\left(${2 * a}x - 3x^{2}\\right) = ${nb(c)}\\,x\\left(${2 * a} - 3x\\right)$.\n\nSur $]0 ; ${a}[$, $E'(x)$ est positif si $x < ${2 * a / 3}$ et négatif si $x > ${2 * a / 3}$.\n\nL'effet est maximal pour $x = ${2 * a / 3}$ mg. **Contrôle.** $E(0) = E(${a}) = 0$ : le maximum est bien à l'intérieur de l'intervalle, mais pas au milieu.`);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-06'(tier) {
      return tire(tier, { 1: [lireTangente, vitesseK, affine], 2: [lireTangente, affine, jugerParabole, picExp], 3: [jugerParabole, picExp, chaineProduit, chaineProduit, inflexionCas, ordrePic], 4: [inflexionCas, retrouverPic, doseOptimale] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-06"] = "7f033f";
