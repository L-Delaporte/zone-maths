// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_iffChain(...steps) {
    const key = s => String(s).replace(/\s+/g, '');
    return steps.filter((s, i) => s !== '' && s != null && (i === 0 || key(s) !== key(steps[i - 1]))).join(' \\iff ');
  },
_1re_iv(lo, hi, loClosed, hiClosed) {
    const L = lo === null ? ']-\\infty' : (loClosed ? '[' : ']') + lo;
    const H = hi === null ? '+\\infty[' : hi + (hiClosed ? ']' : '[');
    return `${L} ; ${H}`;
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
'1A4': { 2: ['_x1A4dec'], 3: ['_x1A4mod'], 4: ['_x1A4ext'] }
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
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
function expoSante(t, id) {
    const fam = t === 1 ? pick(['fac', 'var', 'conc']) : t === 2 ? pick(['conc', 'baisse', 'fac', 'eq'])
      : t === 3 ? pick(['ineq', 'eq', 'baisse', 'inj2']) : pick(['ineq', 'inj2', 'inj2', 'eq']);
    if (fam === 'fac') {
      const k = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.7]), N0 = pick([100, 200, 500, 1000, 2000]);
      const f = rd(Math.exp(k), 2);
      return Q(id, t, 'Facteur de croissance horaire', 'Interpréter $e^{k}$ comme un coefficient multiplicateur',
        `Le nombre de bactéries d'une culture est modélisé par $N(t) = ${NB(N0)}\\,e^{${D(k)}t}$, où $t$ est en heures. Par quel nombre la population est-elle multipliée chaque heure ? Arrondir au centième.`,
        `$${D(f)}$`, distinct(f, [rd(1 + k), rd(Math.E * k, 2), rd(Math.exp(2 * k), 2)]).map((v) => `$${D(v)}$`),
        'Comparer $N(t + 1)$ et $N(t)$ avec la propriété $e^{a + b} = e^a \\times e^b$.',
        `$N(t + 1) = ${NB(N0)}\\,e^{${D(k)}t} \\times e^{${D(k)}}$.`,
        `$N(t + 1) = N(t) \\times e^{${D(k)}}$ et $e^{${D(k)}} \\approx ${D(f)}$ : la population est multipliée par environ $${D(f)}$ chaque heure (hausse d'environ $${D(rd((f - 1) * 100, 0))}\\,\\%$).`, inp(f, 2));
    }
    if (fam === 'var') {
      const A = pick([5, 10, 20, 50, 80]), k = pick([0.1, 0.2, 0.3, 0.5]) * (Math.random() < 0.5 ? -1 : 1);
      const up = k > 0;
      return Q(id, t, 'Sens de variation de $t \\mapsto Ae^{kt}$', 'Déterminer le sens de variation et la valeur initiale de $t \\mapsto Ae^{kt}$',
        `On considère la fonction $f$ définie sur $[0 ; +\\infty[$ par $f(t) = ${A}\\,e^{${D(k)}t}$. Quelle affirmation est correcte ?`,
        `$f$ est ${up ? 'croissante' : 'décroissante'} et $f(0) = ${A}$.`,
        [`$f$ est ${up ? 'décroissante' : 'croissante'} et $f(0) = ${A}$.`, `$f$ est ${up ? 'croissante' : 'décroissante'} et $f(0) = 0$.`, `$f$ est ${up ? 'décroissante' : 'croissante'} et $f(0) = ${D(rd(A * Math.exp(k), 2))}$.`],
        'Pour $A > 0$, $t \\mapsto Ae^{kt}$ a le sens de variation donné par le signe de $k$.',
        '$e^0 = 1$.',
        `Ici $A = ${A} > 0$ et $k = ${D(k)} ${up ? '>' : '<'} 0$, donc $f$ est ${up ? 'croissante (modèle de croissance, par exemple bactérienne)' : 'décroissante (modèle de décroissance, par exemple d\'une concentration)'} ; $f(0) = ${A}e^0 = ${A}$.`, null);
    }
    if (fam === 'conc') {
      const C0 = pick([20, 40, 50, 80, 100]), k = pick([0.1, 0.15, 0.2, 0.25, 0.3]), h = R(2, 8);
      const C = rd(C0 * Math.exp(-k * h), 1);
      return Q(id, t, 'Concentration à un instant donné', 'Calculer une valeur d\'une fonction exponentielle',
        `Après une injection, la concentration d'un médicament dans le sang est modélisée par $C(t) = ${C0}\\,e^{-${D(k)}t}$ (en mg/L), $t$ étant le temps écoulé en heures. Calculer la concentration au bout de $${h}$ heures, arrondie au dixième.`,
        `$${D(C)}$`, distinct(C, [rd(C0 * Math.exp(-k), 1), rd(C0 * (1 - k) ** h, 1), rd(C0 * Math.exp(k * h), 1)]).map((v) => `$${D(v)}$`),
        `Remplacer $t$ par $${h}$ dans l'expression de $C(t)$.`,
        `$C(${h}) = ${C0}\\,e^{-${D(rd(k * h))}}$.`,
        `$C(${h}) = ${C0}\\,e^{-${D(k)} \\times ${h}} = ${C0}\\,e^{-${D(rd(k * h))}} \\approx ${D(C)}$ mg/L.`, inp(C, 1), 'Saisir le nombre seul, en mg/L.');
    }
    if (fam === 'baisse') {
      const k = pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4]), C0 = pick([20, 40, 50, 80]);
      const b = rd(100 * (1 - Math.exp(-k)), 1);
      return Q(id, t, 'Baisse horaire d\'une concentration', 'Traduire $e^{-k}$ en pourcentage de baisse',
        `La concentration d'un médicament est modélisée par $C(t) = ${C0}\\,e^{-${D(k)}t}$ (en mg/L, $t$ en heures). De quel pourcentage la concentration baisse-t-elle chaque heure ? Arrondir au dixième.`,
        `$${D(b)}\\,\\%$`, distinct(b, [rd(100 * k, 1), rd(100 * Math.exp(-k), 1), rd(100 * (Math.exp(k) - 1), 1)]).map((v) => `$${D(v)}\\,\\%$`),
        'Chaque heure, la concentration est multipliée par $e^{-k}$ ; un coefficient multiplicateur $c < 1$ correspond à une baisse de $(1 - c) \\times 100\\,\\%$.',
        `$C(t + 1) = C(t) \\times e^{-${D(k)}}$ et $e^{-${D(k)}} \\approx ${D(rd(Math.exp(-k), 4))}$.`,
        `$1 - e^{-${D(k)}} \\approx ${D(rd(1 - Math.exp(-k), 4))}$ : la concentration baisse d'environ $${D(b)}\\,\\%$ par heure.`, inp(b, 1), 'Saisir le pourcentage sans le symbole %.');
    }
    if (fam === 'eq') {
      let p, r;
      do { p = R(-3, 5); r = R(-3, 5); } while (p === r || p === 0 || r === 0);
      const x = R(-5, 6), qq = R(-6, 6), s = qq + (p - r) * x;
      const lin = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : a}t${b === 0 ? '' : b > 0 ? ' + ' + b : ' - ' + -b}`;
      return Q(id, t, 'Équation avec l\'exponentielle', 'Résoudre une équation $e^{a} = e^{b}$',
        `Résoudre dans $\\mathbb{R}$ l'équation $e^{${lin(p, qq)}} = e^{${lin(r, s)}}$. Donner la solution.`,
        `$${x}$`, distinct(x, [-x, x + 1, x - 1]).map((v) => `$${v}$`),
        'La fonction exponentielle est strictement croissante : $e^a = e^b$ équivaut à $a = b$.',
        `On résout $${lin(p, qq)} = ${lin(r, s)}$.`,
        `$${lin(p, qq)} = ${lin(r, s)} \\iff ${p - r === 1 ? '' : `${p - r === -1 ? '-' : p - r}t = ${s - qq} \\iff `}t = ${x}$.`, String(x));
    }
    if (fam === 'ineq') {
      const a = pick([0.1, 0.2, 0.25, 0.4, 0.5]), tt = pick([4, 5, 6, 8, 10, 12, 15]), b = rd(a * tt), C0 = pick([20, 40, 50, 100]);
      return Q(id, t, 'Inéquation et seuil', 'Résoudre une inéquation $e^{a} \\leqslant e^{b}$',
        `La concentration d'un médicament est modélisée par $C(t) = ${C0}\\,e^{-${D(a)}t}$ (en mg/L, $t$ en heures). On admet que le médicament n'agit plus lorsque $C(t) \\leqslant ${C0}\\,e^{-${D(b)}}$. À partir de quel instant $t$, en heures, le médicament n'agit-il plus ?`,
        `$${tt}$`, distinct(tt, [rd(a * b), rd(b - a), rd(b + a)]).map((v) => `$${D(v)}$`),
        'Diviser par la constante positive, puis utiliser : $e^a \\leqslant e^b$ équivaut à $a \\leqslant b$.',
        `L'inéquation devient $e^{-${D(a)}t} \\leqslant e^{-${D(b)}}$, soit $-${D(a)}t \\leqslant -${D(b)}$.`,
        `$-${D(a)}t \\leqslant -${D(b)} \\iff t \\geqslant \\dfrac{${D(b)}}{${D(a)}} = ${tt}$ (on divise par un nombre négatif : le sens change). Le médicament n'agit plus à partir de $t = ${tt}$ h.`, String(tt));
    }
    const C0 = pick([10, 20, 25, 40]), k = pick([0.1, 0.2, 0.25, 0.3]), T = pick([4, 6, 8, 12]);
    const C = rd(C0 * (1 + Math.exp(-k * T)), 1);
    return Q(id, t, 'Deux injections successives', 'Modéliser deux injections par une somme d\'exponentielles',
      `Une injection fait passer la concentration d'un médicament à $${C0}$ mg/L, puis la concentration est multipliée par $e^{-${D(k)}t}$ au bout de $t$ heures. On refait la même injection $${T}$ heures après la première (elle ajoute $${C0}$ mg/L). Calculer la concentration juste après la deuxième injection, arrondie au dixième.`,
      `$${D(C)}$`, distinct(C, [2 * C0, rd(C0 * Math.exp(-k * T), 1), rd(C0 * (1 + Math.exp(-k)), 1)]).map((v) => `$${D(v)}$`),
      `Calculer d'abord ce qu'il reste de la première injection au bout de $${T}$ heures.`,
      `Il reste $${C0}\\,e^{-${D(k)} \\times ${T}} = ${C0}\\,e^{-${D(rd(k * T))}}$ mg/L de la première injection.`,
      `$C = ${C0}\\,e^{-${D(rd(k * T))}} + ${C0} = ${C0}\\left(1 + e^{-${D(rd(k * T))}}\\right) \\approx ${D(C)}$ mg/L.`, inp(C, 1), 'Saisir le nombre seul, en mg/L.');
  }
DEDICATED['sante-04'] = expoSante;
const THEMES = {};
const LYC_EXCLUDE = {
'sante-04': /[Dd]érivée|dérivé|Étude d'une fonction|[Ee]xtremum/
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
'sante-04': ['1A4']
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
const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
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
const equaDiff = () => {
    const c = pick([4, 6, 8, 12, 15, 20, 35, 40, 60]), k = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.6]), haut = Math.random() < 0.4;
    const [nom, u, f] = haut ? ['Le nombre $N(t)$ de bactéries d\'une culture, en milliers,', 'N', '+'] : ['La concentration $C(t)$ d\'un médicament, en mg/L,', 'C', '-'], sg = haut ? '' : '-';
    return ex('Du taux de variation à la formule', 'Traduire une équation différentielle par une exponentielle',
      `${nom} vérifie $${u}'(t) = ${sg}${nb(k)}\\,${u}(t)$ ($t$ en heures) et $${u}(0) = ${c}$.\n\nOn écrit $${u}(t) = A\\,e^{kt}$. **Donne le couple $(A ; k)$.**`, `(${c} ; ${txt(haut ? k : -k)})`,
      'Quelle fonction est proportionnelle à sa propre dérivée ?', `La dérivée de $A\\,e^{kt}$ est $k \\times A\\,e^{kt}$, et $e^{0} = 1$.`,
      `Si $${u}(t) = A\\,e^{kt}$, alors $${u}'(t) = k\\,${u}(t)$. Donc $k = ${sg}${nb(k)}$.\n\nEn $t = 0$ : $${u}(0) = A\\,e^{0} = A$, donc $A = ${c}$.\n\nAinsi $${u}(t) = ${c}\\,e^{${sg}${nb(k)}t}$, ${haut ? 'croissante, car $k > 0$' : 'décroissante, car $k < 0$'}.`, { placeholder: '(A ; k)' });
  };
const facteurDuree = () => {
    let k, a, b; do { k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); a = rnd(1, 6); b = a + rnd(2, 10); } while (Math.abs(arr(k * (b - a), 1) - k * (b - a)) > 1e-9);
    const A = pick([8, 12, 20, 50, 90]);
    return ex('Facteur entre deux instants', 'Écrire un rapport d\'exponentielles', `La concentration d'un médicament est $C(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures).\n\nEntre $t = ${a}$ et $t = ${b}$, elle est multipliée par $e^{n}$. **Combien vaut $n$ ?**`, -k * (b - a),
      `Écris le quotient $\\dfrac{C(${b})}{C(${a})}$.`, '$\\dfrac{e^{x}}{e^{y}} = e^{x - y}$.',
      `$\\dfrac{C(${b})}{C(${a})} = \\dfrac{${A}\\,e^{-${nb(k * b)}}}{${A}\\,e^{-${nb(k * a)}}} = e^{-${nb(k * b)} + ${nb(k * a)}} = e^{-${nb(k * (b - a))}}$.\n\nDonc $n = -${nb(k * (b - a))}$. Le facteur ne dépend que de la durée écoulée, $${b - a}$ h, et non de la valeur $${A}$.`);
  };
const lireSeuil = () => {
    const T0 = pick([1, 2, 3]), C0 = pick([8, 16, 40, 80]), n = rnd(1, 3), pas = C0 / 8, g = repere(12, 1, C0, pas, 't (h)', 'C (mg/L)'), f = (t) => C0 * 2 ** (-t / T0);
    return ex('Lire un instant sur une courbe d\'élimination', 'Lire un antécédent sur une courbe', `La courbe donne la concentration d'un médicament dans le sang en fonction du temps.${svg(g.w, g.h, `Courbe décroissante de concentration : ${[0, 1, 2, 3].map((i) => `C(${i * T0}) = ${dec(C0 / 2 ** i)}`).join(' ; ')}. Le temps est en heures, la concentration en mg/L.`, g.b + courbe(g, f, 0, 12))}**Au bout de combien d'heures la concentration est-elle égale à $${nb(C0 / 2 ** n)}$ mg/L ?**`, n * T0,
      `Place-toi à la hauteur $${nb(C0 / 2 ** n)}$ sur l'axe vertical.`, 'Rejoins la courbe horizontalement, puis descends lire le temps.',
      `La droite horizontale de hauteur $${nb(C0 / 2 ** n)}$ coupe la courbe au point d'abscisse $${n * T0}$ : la concentration vaut $${nb(C0 / 2 ** n)}$ mg/L au bout de $${n * T0}$ h.\n\nComme la fonction est strictement décroissante, il n'y a qu'un seul instant possible.`);
  };
const jugerModele = (tier) => {
    let C0, k, t; do { C0 = pick([5, 10, 20, 25, 40, 50, 80]); k = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); t = rnd(2, 6); } while (!clair(C0 * Math.exp(-k * t), 1) || !clair((1 - Math.exp(-k)) * 100, 0));
    const f = arr(C0 * Math.exp(-k * t), 1), b = arr((1 - Math.exp(-k)) * 100);
    return juger('Modèle d\'élimination : juger des affirmations', 'Exploiter un modèle exponentiel', `La concentration d'un médicament est $C(t) = ${C0}\\,e^{-${nb(k)}t}$, en mg/L, avec $t$ en heures. Calculatrice utile.`,
      () => [
        C((y) => `$C(${t}) \\approx ${y}$ mg/L`, f, [arr(C0 * Math.exp(-k), 1), arr(C0 * (1 - k * t), 1) > 0 ? arr(C0 * (1 - k * t), 1) : arr(C0 * Math.exp(-k * t) / 2, 1)], `$${C0}\\,e^{-${nb(k * t)}} \\approx ${nb(f)}$.`),
        C((y) => `La concentration baisse d'environ $${y}$ % chaque heure (arrondi à l'unité).`, b, [k * 100, arr(Math.exp(-k) * 100)], `Le facteur horaire est $e^{-${nb(k)}} \\approx ${nb(arr(Math.exp(-k), 3))}$ : la baisse est d'environ $${b}$ %.`),
        C((y) => `La vitesse de variation à l'instant $0$ est $C'(0) = ${y}$ mg/L par heure.`, -k * C0, [-C0, k * C0, -k], `$C'(t) = -${nb(k)}\\,C(t)$, donc $C'(0) = -${nb(k)} \\times ${C0} = ${nb(-k * C0)}$.`),
        P(`La concentration baisse du même nombre de mg/L chaque heure.`, false, 'Elle baisse du même **pourcentage** : la baisse en mg/L diminue avec le temps.'),
        P(`Pour tout $t \\geq 0$, $C'(t) = -${nb(k)}\\,C(t)$.`, true, `La dérivée de $e^{-${nb(k)}t}$ est $-${nb(k)}\\,e^{-${nb(k)}t}$.`),
        P(`Au bout d'un temps assez long, la concentration devient négative.`, false, 'Une exponentielle est toujours strictement positive : la concentration tend vers $0$ sans l\'atteindre.'),
        C((y) => `La concentration est divisée par $e$ toutes les $${y}$ heures.`, 1 / k, [k * 10, arr(2 / k, 1)], `$e^{-${nb(k)}t} = e^{-1}$ pour $t = \\dfrac{1}{${nb(k)}} ${eg(1 / k, 1)}$.`)
      ].filter((p) => !/toutes les/.test(p.t) || [0.1, 0.2, 0.25, 0.4, 0.5].includes(k)), 'Vérifie chaque affirmation par le calcul ; ne confonds pas $k$ et le pourcentage de baisse.', 'Facteur horaire : $e^{-k}$. Vitesse : $C\'(t) = -k\\,C(t)$.', tier === 2 ? 4 : 5);
  };
const prolonger = () => {
    let a, d, n, q, A; do { q = pick([[1, 2], [3, 4], [4, 5], [9, 10], [2, 5], [3, 5], [1, 4]]); A = pick([16, 25, 32, 40, 50, 64, 80, 100]); n = rnd(2, 3); a = A * q[0] / q[1]; d = pick([2, 3, 4, 6]); } while (arr(a, 1) !== a || arr(A * (q[0] / q[1]) ** n, 2) !== G.roundNum(A * (q[0] / q[1]) ** n, 8));
    const res = arr(A * (q[0] / q[1]) ** n, 2);
    return ex('Prolonger un modèle sans calculer $k$', 'Utiliser un facteur constant sur des durées égales', `Une concentration suit un modèle $C(t) = C_0\\,e^{-kt}$. Elle vaut $${A}$ mg/L à l'instant $0$ et $${nb(a)}$ mg/L au bout de $${d}$ h.\n\n**Quelle est la concentration au bout de $${n * d}$ h, en mg/L ?**\n\n*Donner la valeur exacte.*`, res,
      `De $0$ à $${d}$ h, par combien la concentration a-t-elle été multipliée ?`, `Sur des durées égales, le facteur est le même. Ici, il y a $${n}$ périodes de $${d}$ h.`,
      `Facteur sur $${d}$ h : $\\dfrac{${nb(a)}}{${A}} = ${nb(q[0] / q[1])}$.\n\n$${n * d}$ h contiennent $${n}$ périodes de $${d}$ h : $${A} \\times ${nb(q[0] / q[1])}^{${n}} = ${nb(res)}$ mg/L.\n\nIl n'est pas nécessaire de calculer $k$. Retirer chaque fois $${nb(A - a)}$ mg/L serait faux : la baisse n'est pas constante.`);
  };
const chaineInjection = (tier) => {
    let C0, k, t, D, e, c; do { C0 = pick([10, 20, 30, 40, 50, 60]); k = pick([0.1, 0.2, 0.3, 0.4, 0.5]); t = rnd(2, 6); D = C0; e = Math.exp(-k * t); c = arr(e, 3) * C0; } while (!clair(e, 3) || !clair(e, 1));
    return travail({
      sujet: 'seconde injection', corriger: tier === 3 && Math.random() < 0.6 && '**Quelle est la bonne concentration juste après la seconde injection, en mg/L ?**\n\n*Garder l\'exponentielle arrondie au millième, comme dans le calcul.*',
      intro: `Une injection crée une concentration de $${C0}$ mg/L, qui évolue selon $C(t) = ${C0}\\,e^{-${nb(k)}t}$ ($t$ en heures). Au bout de $${t}$ h, on fait une seconde injection identique, qui ajoute $${D}$ mg/L. On calcule la concentration juste après.`,
      etapes: [
        { juste: () => -arr(k * t, 4), faux: () => -arr(k + t, 4), dire: (v, f) => (f ? `exposant : $-(${nb(k)} + ${t}) = ${nb(v[0])}$` : `exposant : $-${nb(k)} \\times ${t} = ${nb(v[0])}$`), pourquoi: `Dans $e^{-${nb(k)}t}$, on **multiplie** $${nb(k)}$ par le temps.` },
        { juste: (v) => arr(Math.exp(v[0]), 3), dire: (v) => `$e^{${nb(v[0])}} \\approx ${nb(v[1])}$` },
        { juste: (v) => arr(C0 * v[1], 3), faux: (v) => arr(C0 * (1 - v[1]), 3), dire: (v, f) => (f ? `concentration restante : $${C0} \\times (1 - ${nb(v[1])}) = ${nb(v[2])}$` : `concentration restante : $${C0} \\times ${nb(v[1])} = ${nb(v[2])}$`), pourquoi: '$1 - e^{-kt}$ est la part **éliminée**. La part restante est $e^{-kt}$.' },
        { juste: (v) => arr(v[2] + D, 3), faux: (v) => arr(v[2] * 2, 3), dire: (v, f) => (f ? `après la seconde injection : $${nb(v[2])} \\times 2 = ${nb(v[3])}$` : `après la seconde injection : $${nb(v[2])} + ${D} = ${nb(v[3])}$`), pourquoi: `L'injection **ajoute** $${D}$ mg/L à ce qui reste ; elle ne double pas la concentration du moment.` }
      ],
      indice: 'Suis le médicament : que reste-t-il de la première injection, et qu\'apporte la seconde ?', indice2: 'Concentration restante : $C_0 \\times e^{-kt}$. Puis on ajoute l\'apport de la seconde injection.',
      controle: `Le résultat doit être compris entre $${D}$ mg/L (rien ne reste de la première) et $${C0 + D}$ mg/L (rien n'a été éliminé).`
    });
  };
const ordreEquaDiff = () => {
    const y = pick(['y', 'C', 'N', 'f']), k = pick([0.1, 0.2, 0.3, 0.4, 0.5]);
    if (Math.random() < 0.5) return G._orderQuestion({
      titre: 'Démontrer la formule du modèle exponentiel', competence: 'Ordonner une démonstration', sujet: `La fonction $${y}$ est dérivable et vérifie $${y}'(t) = -${nb(k)}\\,${y}(t)$ pour tout $t \\geq 0$. On veut démontrer que $${y}(t) = ${y}(0)\\,e^{-${nb(k)}t}$.`,
      etapes: [`On pose $g(t) = ${y}(t)\\,e^{${nb(k)}t}$, pour tout $t \\geq 0$.`, `On dérive ce produit : $g'(t) = ${y}'(t)\\,e^{${nb(k)}t} + ${nb(k)}\\,${y}(t)\\,e^{${nb(k)}t}$.`, `On remplace $${y}'(t)$ par $-${nb(k)}\\,${y}(t)$ : les deux termes se compensent, donc $g'(t) = 0$.`, `La dérivée de $g$ est nulle sur un intervalle, donc $g$ est constante, égale à $g(0) = ${y}(0)$.`, `On a donc $${y}(t)\\,e^{${nb(k)}t} = ${y}(0)$ ; en multipliant par $e^{-${nb(k)}t}$, on obtient la formule.`],
      retenir: 'Multiplier par l\'exponentielle opposée transforme l\'équation en « dérivée nulle ».', indice: 'Commence par la fonction auxiliaire, puis étudie sa dérivée.'
    });
    const A = pick([12, 20, 40, 60]), q = pick([2, 4, 5, 10]);
    return G._orderQuestion({
      titre: 'Rédiger la recherche d\'un seuil', competence: 'Ordonner une résolution', sujet: `La concentration d'un médicament est $C(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures). On cherche quand elle devient inférieure à $${nb(A / q)}$ mg/L.`,
      etapes: [`On traduit la question par une inéquation : $${A}\\,e^{-${nb(k)}t} < ${nb(A / q)}$.`, `On divise par $${A}$, qui est positif : $e^{-${nb(k)}t} < ${nb(1 / q)}$.`, `La fonction $\\ln$ est strictement croissante : $-${nb(k)}t < \\ln(${nb(1 / q)})$.`, `On divise par $-${nb(k)}$, qui est négatif : le sens change et $t > \\dfrac{\\ln(${nb(1 / q)})}{-${nb(k)}}$.`, `On calcule : $t > ${nb(arr(Math.log(q) / k, 1))}$ environ ; c'est la durée cherchée, en heures.`],
      retenir: 'On isole l\'exponentielle avant de prendre le logarithme, et diviser par un nombre négatif change le sens.', indice: 'La question devient d\'abord une inéquation ; la conclusion en heures vient en dernier.'
    });
  };
const remonterC0 = () => {
    let k, t, C0, m; do { k = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35]); t = rnd(2, 8); C0 = rnd(12, 90); m = arr(C0 * Math.exp(-k * t), 1); } while (m < 2 || !clair(m * Math.exp(k * t), 1));
    return ex('Remonter à la concentration initiale', 'Isoler $C_0$ dans un modèle exponentiel', `Un médicament est éliminé selon $C(t) = C_0\\,e^{-${nb(k)}t}$ ($t$ en heures). Une prise de sang faite $${t}$ h après l'injection donne $${nb(m)}$ mg/L.\n\n**Quelle était la concentration initiale $C_0$, en mg/L ?**${calc(1)}`, arr(m * Math.exp(k * t), 1),
      `Écris l'égalité $C(${t}) = ${nb(m)}$.`, 'Diviser par $e^{-a}$ revient à multiplier par $e^{a}$.',
      `$C_0\\,e^{-${nb(k * t)}} = ${nb(m)}$, donc $C_0 = \\dfrac{${nb(m)}}{e^{-${nb(k * t)}}} = ${nb(m)}\\,e^{${nb(k * t)}} \\approx ${nb(arr(m * Math.exp(k * t), 1))}$ mg/L.\n\n**Contrôle.** $C_0$ est bien plus grand que $${nb(m)}$ : la concentration diminue avec le temps.`);
  };
const plateauMesure = () => {
    let k, t, S, m; do { k = pick([0.1, 0.15, 0.2, 0.3, 0.4]); t = rnd(2, 8); S = rnd(8, 60); m = arr(S * (1 - Math.exp(-k * t)), 1); } while (!clair(m / (1 - Math.exp(-k * t)), 1) || k * t > 2.2);
    const v = m / (1 - Math.exp(-k * t));
    return ex('Prévoir le plateau d\'une perfusion', 'Déterminer un paramètre d\'un modèle', `Pendant une perfusion à débit constant, la concentration est $C(t) = P\\left(1 - e^{-${nb(k)}t}\\right)$, où $P$ est la valeur du plateau ($t$ en heures). Au bout de $${t}$ h, on mesure $${nb(m)}$ mg/L.\n\n**Quelle valeur du plateau $P$ peut-on prévoir, en mg/L ?**${calc(1)}`, arr(v, 1),
      `Remplace $t$ par $${t}$ : quelle fraction du plateau est atteinte ?`, `$P$ est la mesure divisée par $1 - e^{-${nb(k * t)}}$.`,
      `$1 - e^{-${nb(k * t)}} \\approx ${nb(arr(1 - Math.exp(-k * t), 4))}$ : au bout de $${t}$ h, on a atteint environ $${nb(arr((1 - Math.exp(-k * t)) * 100))}$ % du plateau.\n\n$P = \\dfrac{${nb(m)}}{1 - e^{-${nb(k * t)}}} \\approx ${nb(arr(v, 1))}$ mg/L.\n\nQuand $t$ tend vers $+\\infty$, $e^{-${nb(k)}t}$ tend vers $0$ : la concentration se rapproche de $P$.`);
  };
const doseEntretien = () => {
    let A, k, t; do { A = pick([100, 200, 250, 300, 400, 500, 600, 800]); k = pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]); t = pick([4, 6, 8, 12]); } while (!clair(A * (1 - Math.exp(-k * t)), 0));
    const v = A * (1 - Math.exp(-k * t));
    return ex('Dose d\'entretien', 'Calculer une quantité éliminée', `Une première dose met $${A}$ mg de médicament A dans l'organisme. La quantité présente évolue ensuite selon $Q(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures). Toutes les $${t}$ heures, on veut revenir exactement à $${A}$ mg.\n\n**Quelle dose faut-il redonner toutes les $${t}$ heures, en mg ?**${calc(0)}`, arr(v),
      'La nouvelle dose doit remplacer ce qui a été éliminé.', `Quantité éliminée : $${A} - Q(${t})$.`,
      `Quantité restante au bout de $${t}$ h : $${A}\\,e^{-${nb(k * t)}} \\approx ${nb(arr(A - v, 1))}$ mg.\n\nQuantité éliminée : $${A} - ${nb(arr(A - v, 1))} = ${nb(A - arr(A - v, 1))}$ mg, soit environ $${nb(arr(v))}$ mg à redonner.\n\nRedonner $${A}$ mg à chaque fois ferait monter la quantité au-dessus de $${A}$ mg.`);
  };
const troisDoses = () => {
    let A, k, t, v; do { A = pick([10, 20, 30, 40, 50, 80]); k = pick([0.05, 0.1, 0.12, 0.15, 0.2]); t = pick([4, 6, 8, 12]); const q = Math.exp(-k * t); v = A * (q + q * q); } while (!clair(v, 1) || k * t < 0.3 || k * t > 1.8);
    return ex('Juste avant la troisième injection', 'Additionner les effets de plusieurs injections', `Toutes les $${t}$ h, une injection ajoute $${A}$ mg/L à la concentration. Entre deux injections, la concentration est multipliée par $e^{-${nb(k)}t}$ après une durée de $t$ heures. La première injection a lieu à l'instant $0$.\n\n**Quelle est la concentration juste avant la troisième injection, en mg/L ?**${calc(1)}`, arr(v, 1),
      `Juste avant la troisième injection, il s'est écoulé $${2 * t}$ h depuis la première et $${t}$ h depuis la deuxième.`, 'Calcule ce qui reste de chaque injection, puis additionne.',
      `Il reste de la première injection : $${A}\\,e^{-${nb(2 * k * t)}}$ (durée $${2 * t}$ h), et de la deuxième : $${A}\\,e^{-${nb(k * t)}}$ (durée $${t}$ h).\n\nTotal : $${A}\\left(e^{-${nb(2 * k * t)}} + e^{-${nb(k * t)}}\\right) \\approx ${nb(arr(v, 1))}$ mg/L.\n\nLa troisième injection n'est pas encore faite : on ne l'ajoute pas.`);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-04'(tier) {
      return tire(tier, { 1: [equaDiff, facteurDuree, lireSeuil], 2: [lireSeuil, jugerModele, prolonger, chaineInjection], 3: [jugerModele, prolonger, chaineInjection, chaineInjection, ordreEquaDiff, ordreEquaDiff, remonterC0, plateauMesure], 4: [remonterC0, plateauMesure, doseEntretien, troisDoses] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-04"] = "7f033f";
