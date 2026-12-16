// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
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
(window.MathsChapitres = window.MathsChapitres || {})["sante-04"] = "f5caba";
