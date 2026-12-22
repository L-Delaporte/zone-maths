// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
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
_xdev(coeffs) {
    return this.polyX(coeffs).replace(/\s+/g, '');
  },
_X2A3IV: 'Écrire l\'ensemble sous forme d\'intervalle ou de réunion d\'intervalles (symbole ∪ ou U), par exemple [-3;-1[∪]2;3].',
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
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A3': { 1: ['_x1A3nd', '_x1A3som'], 2: ['_x1A3xn'], 3: ['_x1A3pt', '_x1A3par'], 4: ['_x1A3ineg'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const COL = 'var(--primary, #2563eb)';
const R = (v) => Math.round(v * 100) / 100;
const pt = (x, y) => `(${x} ; ${y})`;
const par = (v) => (v < 0 ? `(${v})` : String(v));
const segs = (f, xa, xb, ymin, ymax) => {
    const inside = (x) => { const y = f(x); return y >= ymin - 1e-9 && y <= ymax + 1e-9; };
    const edge = (u, v) => {
      const iu = inside(u);
      for (let k = 0; k < 40; k++) { const m = (u + v) / 2; if (inside(m) === iu) u = m; else v = m; }
      return iu ? u : v;
    };
    const n = 600;
    const out = [];
    let start = inside(xa) ? xa : null;
    let prev = xa;
    for (let i = 1; i <= n; i++) {
      const x = xa + ((xb - xa) * i) / n;
      const ins = inside(x);
      if (start === null && ins) start = edge(prev, x);
      else if (start !== null && !ins) { out.push([start, edge(prev, x)]); start = null; }
      prev = x;
    }
    if (start !== null) out.push([start, xb]);
    return out.filter(([u, v]) => v - u > 1e-6);
  };
const bez = (f, df, u, v, X, Y) => {
    const h = (v - u) / 3;
    return `M ${R(X(u))} ${R(Y(f(u)))} C ${R(X(u + h))} ${R(Y(f(u) + df(u) * h))} ${R(X(v - h))} ${R(Y(f(v) - df(v) * h))} ${R(X(v))} ${R(Y(f(v)))}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1Curve(f, df, xa, xb, win, label, extra) {
      return this._figPlane(Object.assign({}, win, { label }), (X, Y) => {
        const d = segs(f, xa, xb, win.ymin, win.ymax).map(([u, v]) => bez(f, df, u, v, X, Y)).join(' ');
        return `<path d="${d}" fill="none" stroke="${COL}" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`;
      });
    },
_g1A3pick() {
      for (;;) {
        const D = this.randChoice([2, 2, 3, 4]);
        const H = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
        const p = this.randInt(-3, 3 - D);
        const q = p + D;
        const yP = this.randInt(-3, 3);
        const yQ = yP + H;
        if (Math.abs(yQ) > 5) continue;
        const xa = p - 1;
        const xb = q + 1;
        const f = (x) => { const s = (x - p) / D; return yP + H * (3 * s * s - 2 * s * s * s); };
        const df = (x) => { const s = (x - p) / D; return (H * 6 * s * (1 - s)) / D; };
        let lo = Infinity;
        let hi = -Infinity;
        for (let i = 0; i <= 200; i++) { const y = f(xa + ((xb - xa) * i) / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); }
        const win = { xmin: Math.min(-1, xa - 1), xmax: Math.max(1, xb + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1) };
        if (win.ymax - win.ymin > 12 || win.xmax - win.xmin > 11) continue;
        const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}] (fonction polynôme de degré 3), à tangentes horizontales aux points ${pt(p, yP)} et ${pt(q, yQ)}.`;
        const fig = this._g1Curve(f, df, xa, xb, win, label,
          (X, Y) => `<circle cx="${R(X(xa))}" cy="${R(Y(f(xa)))}" r="3.2" fill="${COL}"/><circle cx="${R(X(xb))}" cy="${R(Y(f(xb)))}" r="3.2" fill="${COL}"/>`);
        return { D, H, p, q, yP, yQ, xa, xb, f, df, fig, up: H > 0 };
      }
    },
_g1A3desc(kinds, bounds, ends = ['[', ']']) {
      const iv = (i) => `$${i === 0 ? ends[0] : '['}${bounds[i] === -Infinity ? '-\\infty' : bounds[i]} ; ${bounds[i + 1] === Infinity ? '+\\infty' : bounds[i + 1]}${i === kinds.length - 1 ? ends[1] : ']'}$`;
      const parts = kinds.map((k, i) => `${k ? 'croissante' : 'décroissante'} sur ${iv(i)}`);
      return `$f$ est ${parts.length < 2 ? parts[0] : `${parts.slice(0, -1).join(', ')} puis ${parts[parts.length - 1]}`}`;
    },
_g1A3var() {
      const { p, q, xa, xb, yP, yQ, fig, up } = this._g1A3pick();
      const k = [!up, up, !up];
      const good = this._g1A3desc(k, [xa, p, q, xb]);
      const pool = [this._g1A3desc(k.map((v) => !v), [xa, p, q, xb]), this._g1A3desc([k[0], k[1]], [xa, q, xb]), this._g1A3desc([k[1], k[2]], [xa, p, xb])];
      return this._xa('keep', '1A3', 1, 'Variations lues sur la courbe d\'une fonction',
        'Lire graphiquement les variations d\'une fonction',
        `On a tracé ci-dessous la courbe d'une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${fig}Quelle affirmation décrit les variations de $f$ ?`,
        good, pool,
        'Une fonction est croissante sur un intervalle lorsque sa courbe « monte » de la gauche vers la droite sur cet intervalle.',
        'Repère les abscisses des points où la courbe change de sens : ce sont elles qui délimitent les intervalles (pas les ordonnées).',
        `La courbe ${up ? 'descend' : 'monte'} jusqu'au point $${pt(p, yP)}$, ${up ? 'monte' : 'descend'} jusqu'au point $${pt(q, yQ)}$, puis ${up ? 'descend' : 'monte'} jusqu'à l'abscisse $${xb}$. Donc ${good}.`);
    },
_g1A3zer() {
      const { p, q, xa, xb, yP, yQ, fig } = this._g1A3pick();
      return this.makeExact('1A3', 2, 'Lire les solutions de $f\'(x) = 0$ sur une courbe',
        'Relier les tangentes horizontales et l\'annulation de la dérivée',
        `On a tracé ci-dessous la courbe d'une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${fig}Résoudre graphiquement l'équation $f'(x) = 0$ sur $]${xa} ; ${xb}[$.`,
        `(${p};${q})`,
        '$f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ : $f\'(a) = 0$ signifie que cette tangente est horizontale.',
        'Cherche les points où la courbe change de sens : la tangente y est horizontale.',
        `La courbe admet une tangente horizontale en ses deux points où elle change de sens, $${pt(p, yP)}$ et $${pt(q, yQ)}$, et nulle part ailleurs. Les solutions de $f'(x) = 0$ sont donc $${p}$ et $${q}$.`,
        { instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2).' });
    },
_g1A3sgn() {
      const { p, q, xa, xb, yP, yQ, fig, up } = this._g1A3pick();
      const [op, wantPos, strict] = this.randChoice([['>', true, true], ['<', false, true], ['\\ge', true, false], ['\\le', false, false]]);
      const middle = up === wantPos;
      let raw;
      let tex;
      if (middle) {
        raw = strict ? `]${p};${q}[` : `[${p};${q}]`;
        tex = strict ? `]${p} ; ${q}[` : `[${p} ; ${q}]`;
      } else {
        raw = strict ? `[${xa};${p}[∪]${q};${xb}]` : `[${xa};${p}]∪[${q};${xb}]`;
        tex = strict ? `[${xa} ; ${p}[ \\cup ]${q} ; ${xb}]` : `[${xa} ; ${p}] \\cup [${q} ; ${xb}]`;
      }
      const q2 = this.makeExact('1A3', 3, 'Signe de la dérivée lu sur la courbe de $f$',
        'Déduire le signe de la dérivée des variations lues sur la courbe',
        `On a tracé ci-dessous la courbe d'une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${fig}Résoudre graphiquement l'inéquation $f'(x) ${op} 0$ sur $[${xa} ; ${xb}]$.\n**${this._X2A3IV}**`,
        raw,
        `$f'(x) ${wantPos ? '> 0' : '< 0'}$ là où $f$ est strictement ${wantPos ? 'croissante' : 'décroissante'}, et $f'(x) = 0$ là où la tangente est horizontale.`,
        'Lis les abscisses des points où la courbe change de sens, puis le sens de variation de $f$ entre ces abscisses.',
        `$f$ est ${up ? 'décroissante' : 'croissante'} sur $[${xa} ; ${p}]$, ${up ? 'croissante' : 'décroissante'} sur $[${p} ; ${q}]$ et ${up ? 'décroissante' : 'croissante'} sur $[${q} ; ${xb}]$ ; la tangente est horizontale aux points $${pt(p, yP)}$ et $${pt(q, yQ)}$, donc $f'(${p}) = f'(${q}) = 0$. `
          + `$f'(x)$ est ${wantPos ? 'positive' : 'négative'} là où $f$ est ${wantPos ? 'croissante' : 'décroissante'}${strict ? `, en excluant les abscisses $${p}$ et $${q}$ où elle s'annule` : `, en incluant les abscisses $${p}$ et $${q}$ où elle s'annule`}. Donc $S = ${tex}$.`,
        { instruction: false });
      q2.answerType = 'intervalle';
      return q2;
    },
_g1A3der() {
      const [a, h] = this.randChoice([[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2]]);
      const s = this.randInt(-2, 2);
      const r1 = s - h;
      const r2 = s + h;
      const be = -a * h * h;
      const g = (x) => a * (x - s) * (x - s) + be;
      const dg = (x) => 2 * a * (x - s);
      const win = { xmin: Math.min(-1, s - 4), xmax: Math.max(1, s + 4), ymin: Math.min(-1, be - 1), ymax: Math.max(1, be + 1) };
      if (a > 0) win.ymax = Math.max(win.ymax, be + Math.min(6, 4 * a));
      else win.ymin = Math.min(win.ymin, be - Math.min(6, -4 * a));
      const fig = this._g1Curve(g, dg, win.xmin, win.xmax, win,
        `Courbe de la fonction dérivée f' (parabole) passant par les points ${pt(s, be)}, ${pt(r1, 0)} et ${pt(r2, 0)}.`,
        (X, Y) => {
          const sg = s >= 0 ? 1 : -1;
          const xl = s + sg * Math.sqrt((0.6 * ((a > 0 ? win.ymax : win.ymin) - be)) / a);
          return this._figT(R(X(xl) + 7 * sg), R(Y(g(xl)) + 4), 'C<tspan dy="3" font-size="10">f′</tspan>', { size: 13, weight: 700, fill: COL, anchor: sg > 0 ? 'start' : 'end' });
        });
      const k = a > 0 ? [true, false, true] : [false, true, false];
      const B = [-Infinity, r1, r2, Infinity];
      const E = [']', '['];
      const good = this._g1A3desc(k, B, E);
      const pool = [this._g1A3desc(k.map((v) => !v), B, E), this._g1A3desc([a < 0, a > 0], [-Infinity, s, Infinity], E), this._g1A3desc([a > 0, a < 0], [-Infinity, s, Infinity], E)];
      return this._xa('keep', '1A3', 4, 'Variations de $f$ lues sur la courbe de $f\'$',
        'Déduire les variations d\'une fonction de la courbe de sa dérivée',
        `Une fonction $f$ est dérivable sur $\\mathbb{R}$. On a tracé ci-dessous la courbe représentative de sa fonction dérivée $f'$ (et non celle de $f$).\n${fig}Quelle affirmation décrit les variations de $f$ ?`,
        good, pool,
        'Les variations de $f$ se déduisent du signe de $f\'$ : on regarde si la courbe de $f\'$ est au-dessus ou en dessous de l\'axe des abscisses, pas si elle monte ou descend.',
        'Lis les abscisses des points où la courbe de $f\'$ coupe l\'axe des abscisses, puis le signe de $f\'(x)$ de part et d\'autre.',
        `La courbe de $f'$ coupe l'axe des abscisses en $${r1}$ et $${r2}$. Elle est ${a > 0 ? 'au-dessus' : 'en dessous'} de l'axe sur $]-\\infty ; ${r1}[$ et sur $]${r2} ; +\\infty[$, et ${a > 0 ? 'en dessous' : 'au-dessus'} sur $]${r1} ; ${r2}[$. `
          + `Donc $f'(x) ${a > 0 ? '>' : '<'} 0$ à l'extérieur des racines et $f'(x) ${a > 0 ? '<' : '>'} 0$ entre elles : ${good}. Attention : le sommet de la courbe de $f'$, d'abscisse $${s}$, ne correspond à aucun changement de sens de $f$.`);
    }
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A3', 1, '_g1A3var');
reg('1A3', 2, '_g1A3zer');
reg('1A3', 3, '_g1A3sgn');
reg('1A3', 4, '_g1A3der');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A3() {
      const a = rnd(2, 5), b = rnd(1, 7), c = rnd(2, 5), d = rnd(-7, 7, [0]);
      if (a * d + b * c === 0) return this.erreur_1A3();
      return {
        type: 'relations', sujet: 'dérivée d\'un produit', intro: `Soit $f(x) = (${poly(a, b)})(${poly(c, d)})$. ${nom()} calcule $f'(x)$, avec $u(x) = ${poly(a, b)}$ et $v(x) = ${poly(c, d)}$.`, fausse: 3,
        v: { xs: XS, "u'": () => a, "v'": () => c, "f'": (x) => 2 * a * c * x + a * d + b * c },
        lignes: [`$u'(x) = ${a}$`, `$v'(x) = ${c}$`, `$f'(x) = ${a} \\times ${c}$`, `$f'(x) = ${a * c}$`],
        pourquoi: 'La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$.',
        correction: `$f'(x) = ${a}(${poly(c, d)}) + ${c}(${poly(a, b)}) = ${poly(2 * a * c, a * d + b * c)}$.`,
        demande: 'Quelle est l\'expression juste de $f\'(x)$, développée et réduite ?', reponse: poly(2 * a * c, a * d + b * c), cible: "f'(x)", plus: { answerType: 'developpement', placeholder: 'Par exemple 6x + 5' },
        indice: 'Développe $f(x)$ : quel est son degré ? Et celui de sa dérivée ?', indice2: 'La formule contient deux termes, un par facteur dérivé.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1A3(tier) {
      const CONSIGNE = '\n\n*Écrire un intervalle ou une réunion d\'intervalles.*', INF = '+∞';
      const dessus = Math.random() < 0.5, mot = dessus ? 'au-dessus' : 'au-dessous', signe = dessus ? '>' : '<', nature = dessus ? 'strictement positive' : 'strictement négative';
      const brut = (I) => I.map(([a, b]) => `]${a};${b}[`).join('∪'), tex = (I) => I.map(([a, b]) => `]${String(a).replace('∞', '\\infty')} ; ${String(b).replace('∞', '\\infty')}[`).join(' \\cup ');
      const facteur = (r) => (r === 0 ? 'x' : `(x ${sg(-r)})`), produit = (a, ...r) => `${a === 1 ? '' : a === -1 ? '-' : a}${r.map(facteur).join('')}`;
      const question = `Sur quel ensemble la courbe $\\mathcal{C}_f$ est-elle strictement ${mot} de la courbe $\\mathcal{C}_g$ ?${CONSIGNE}`;
      const pose = (f, g) => `On considère les fonctions $f$ et $g$ définies sur $\\mathbb{R}$ par $f(x) = ${G.formatPoly(f)}$ et $g(x) = ${G.formatPoly(g)}$. ${question}`;
      const plus = (u, v) => { const n = Math.max(u.length, v.length), z = (w) => suite(n - w.length, () => 0).concat(w); return z(u).map((c, i) => c + z(v)[i]); };
      const commun = {
        title: 'Position relative de deux courbes', skill: 'Étudier le signe de f(x) − g(x)', answerType: 'intervalle',
        hint1: 'La position relative des deux courbes est donnée par le signe de la différence $f(x) - g(x)$.'
      };
      const affine = () => {
        const a = pick([1, 2, -1, 3]), m = pick([1, 2, 3, 4, -1, -2, -3, -4]), r = rnd(-6, 6, [0]), g = [a, rnd(-5, 5), rnd(-6, 6)], d = [m, -m * r], f = plus(g, d);
        const droite = (m > 0) === dessus, I = [droite ? [r, INF] : ['-∞', r]];
        return exo(Object.assign({}, commun, {
          statement: pose(f, g), answer: brut(I), hint2: 'Réduis la différence : les termes en $x^2$ s\'éliminent, et il reste une inéquation du premier degré.',
          solution: `$f(x) - g(x) = ${G.formatPoly(d)}$ : les termes en $x^2$ s'éliminent.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{C}_g$ lorsque $${G.formatPoly(d)} ${signe} 0$, soit $${G.formatPoly([m, 0])} ${signe} ${m * r}$, c'est-à-dire $x ${droite ? '>' : '<'} ${r}$${m < 0 ? ` (on divise par $${m}$, qui est strictement négatif : le sens de l'inégalité change)` : ''}.\n\nL'ensemble cherché est $${tex(I)}$. Les courbes se coupent au point d'abscisse $${r}$.`
        }));
      };
      const trinome = () => {
        const a = tier === 2 ? pick([1, -1]) : pick([1, -1, 2, -2]), r = rnd(-5, 2), s = r + rnd(2, 6), d = [a, -a * (r + s), a * r * s];
        let g; do { g = tier === 2 ? [0, rnd(-5, 5, [0]), rnd(-6, 6)] : [rnd(-3, 3, [0]), rnd(-5, 5), rnd(-6, 6)]; } while (g[0] + a === 0);
        const f = plus(g, d), dehors = (a > 0) === dessus, I = dehors ? [['-∞', r], [s, INF]] : [[r, s]];
        return exo(Object.assign({}, commun, {
          statement: pose(f, tier === 2 ? g.slice(1) : g), answer: brut(I), hint2: 'La différence est un trinôme du second degré : cherche ses racines, puis applique la règle du signe.',
          solution: `$f(x) - g(x) = ${G.formatPoly(d)} = ${produit(a, r, s)}$ : ce trinôme a pour racines $${r}$ et $${s}$.\n\nLe coefficient de $x^2$ est ${a > 0 ? 'strictement positif' : 'strictement négatif'} : la différence est ${a > 0 ? 'strictement négative' : 'strictement positive'} entre les racines et ${a > 0 ? 'strictement positive' : 'strictement négative'} à l'extérieur.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{C}_g$ lorsque la différence est ${nature}, c'est-à-dire sur $${tex(I)}$.`
        }));
      };
      const cubique = () => {
        const p = rnd(-4, 3, [0]), q = rnd(p + 1, 5, [0]), d = [1, -(p + q), p * q, 0], g = [rnd(-2, 2), rnd(-4, 4), rnd(-5, 5)], f = plus(g, d), [a, b, c] = [0, p, q].sort((x, y) => x - y);
        const I = dessus ? [[a, b], [c, INF]] : [['-∞', a], [b, c]], P = [[a, b], [c, INF]], N = [['-∞', a], [b, c]];
        return exo(Object.assign({}, commun, {
          statement: pose(f, G.formatPoly(g) === '0' ? [0] : g), answer: brut(I), hint2: 'Dans la différence, $x$ est en facteur. Factorise, puis dresse un tableau de signes.',
          solution: `$f(x) - g(x) = ${G.formatPoly(d)} = x(${G.formatPoly(d.slice(0, 3))})$.\n\nLe trinôme $${G.formatPoly(d.slice(0, 3))}$ a pour racines $${p}$ et $${q}$ : la différence est égale à $x${facteur(p)}${facteur(q)}$.\n\nUn tableau de signes montre qu'elle est strictement négative sur $${tex(N)}$ et strictement positive sur $${tex(P)}$.\n\nLa courbe $\\mathcal{C}_f$ est donc strictement ${mot} de $\\mathcal{C}_g$ sur $${tex(I)}$.`
        }));
      };
      const tangente = () => {
        const a = pick([-2, -1, 1, 2]), s = rnd(-4, 4, [a]), b = -s - 2 * a, c = rnd(-4, 4), e = rnd(-5, 5), f = [1, b, c, e], F = (x) => x ** 3 + b * x * x + c * x + e, m = 3 * a * a + 2 * b * a + c, t = [m, F(a) - m * a];
        const d = plus(f, t.map((x) => -x)), I = dessus ? (s < a ? [[s, a], [a, INF]] : [[s, INF]]) : (s < a ? [['-∞', s]] : [['-∞', a], [a, s]]);
        return exo({
          title: 'Position relative d\'une courbe et d\'une tangente', skill: 'Étudier la position d\'une courbe par rapport à une tangente', answerType: 'intervalle',
          statement: `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${G.formatPoly(f)}$, et la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $${a}$. Sur quel ensemble la courbe $\\mathcal{C}_f$ est-elle strictement ${mot} de $\\mathcal{T}$ ?${CONSIGNE}`, answer: brut(I),
          hint1: 'Détermine l\'équation réduite de la tangente, puis étudie le signe de la différence entre $f(x)$ et l\'expression obtenue.', hint2: `La différence s'annule en $${a}$, et même deux fois : elle se factorise par $${facteur(a)}^2$.`,
          solution: `$f'(x) = ${G.formatPoly([3, 2 * b, c])}$, donc $f'(${a}) = ${m}$. De plus, $f(${a}) = ${F(a)}$.\n\nLa tangente a pour équation $y = ${G.formatPoly(t)}$.\n\nLa différence est $d(x) = f(x) - (${G.formatPoly(t)}) = ${G.formatPoly(d)} = ${facteur(a)}^2${facteur(s)}$ (on le vérifie en développant).\n\nOn a $${facteur(a)}^2 > 0$ pour $x \\neq ${a}$, donc $d(x)$ est du signe de $${G.formatPoly([1, -s])}$ et s'annule en $${a}$ et en $${s}$.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{T}$ sur $${tex(I)}$.`
        });
      };
      return tire(tier, { 1: [affine], 2: [trinome], 3: [trinome, cubique], 4: [tangente] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A3"] = "d1ac43";
