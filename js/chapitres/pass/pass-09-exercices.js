// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XQ: 'Saisir la valeur exacte (entier ou fraction irréductible).',
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_TA_lim(q, lhs) {
    const w = (o) => (/^\$[^$]*\$$/.test(o) ? `$${lhs} = ${o.slice(1, -1).replace(/\\frac/g, '\\dfrac')}$` : o);
    const opts = q.options.map(w);
    q.options = opts;
    q.choices = opts;
    q.answer = w(q.answer);
    q.correctIndex = opts.indexOf(q.answer);
    return q;
  },
gen_TA5(tier) {
    const xq = this._lyX('TA5', tier, [2, 2, 3, 3][tier - 1]); if (xq) return xq;
    const T = 'TA5';
    if (tier === 1) {
      if (Math.random() < 0.55) {
        const p = this.randChoice([2, 3, 5]);
        let e1; let e2; let e3; let k;
        do { e1 = this.randInt(2, 5); e2 = this.randInt(1, 3); e3 = this.randInt(2, 5); k = e1 + e2 - e3; } while (k === 0 || e3 === e1 || e3 === e2 || p ** e3 > 300 || p ** e1 > 300);
        const L = `\\ln(${p})`;
        const A = `\\ln(${p ** e1}) + \\ln(${p ** e2}) - \\ln(${p ** e3})`;
        return this._Tx(this.makeMcq(T, 1, 'Propriétés algébriques du logarithme',
          'Utiliser $\\ln(ab) = \\ln(a) + \\ln(b)$ et $\\ln(a^n) = n\\ln(a)$',
          `Écrire $A = ${A}$ sous la forme $k\\ln(${p})$.`,
          `$A = ${this.coefStr(k, L)}$`,
          [`$A = ${this.coefStr(e1 + e2 + e3, L)}$`, `$A = ${this.coefStr(e1 * e2 - e3 || 7, L)}$`, `$A = ${this.coefStr(k + 1, L)}$`, `$A = ${this.coefStr(-k, L)}$`],
          `Écris chaque nombre comme une puissance de $${p}$.`,
          [e1, e2, e3].filter((e) => e > 1).map((e) => `$${p ** e} = ${p}^{${e}}$`).join(', ') + '.',
          `$A = ${e1}\\ln(${p}) + ${e2}\\ln(${p}) - ${e3}\\ln(${p}) = ${this.coefStr(k, L)}$.`.replace(/(^|[^0-9])1\\ln/g, '$1\\ln')
        ), k, 'Saisir l\'entier $k$.');
      }
      const a = this.randInt(2, 6);
      const k = this.randChoice([2, 3]);
      const m = this.randNonZero(-5, 5);
      const val = a ** k - m;
      return this.makeMcq(T, 1, 'Logarithme et exponentielle',
        'Utiliser $e^{\\ln(a)} = a$ et $\\ln(e^{b}) = b$',
        `Calculer $B = e^{${k}\\ln(${a})} - \\ln(${this.pow('e', m)})$.`,
        `$B = ${val}$`,
        [`$B = ${k * a - m}$`, `$B = ${a ** k + m}$`, `$B = ${k * a + m}$`, `$B = ${a - m}$`],
        `$${k}\\ln(${a}) = \\ln(${a}^{${k}})$.`,
        `$e^{\\ln(x)} = x$ pour $x > 0$ et $\\ln(e^{y}) = y$.`,
        `$e^{${k}\\ln(${a})} = e^{\\ln(${a ** k})} = ${a ** k}$ et $\\ln(${this.pow('e', m)}) = ${m}$, donc $B = ${a ** k} ${this.formatSign(-m)} = ${val}$.`
      );
    }
    if (tier === 2) {
      const r2 = Math.random();
      if (r2 < 0.34) {
        const a = this.randInt(2, 5); const k = this.randChoice([2, 3]); const b = this.randInt(2, 7);
        const plus = Math.random() < 0.5;
        if (!plus && b === a) return this.gen_TA5(2);
        const num = plus ? a ** k * b : a ** k; const den = plus ? 1 : b;
        const sol = this.frac(num, den);
        const ds = [this.frac(k * a + (plus ? b : -b), 1), this.frac(plus ? a ** k + b : a ** k - b, 1), this.frac(plus ? k * a * b : k * a, plus ? 1 : b), this.frac(plus ? a * b : a, plus ? 1 : b)]
          .filter((d) => d !== sol && !/^-|^0$/.test(d));
        return this.makeMcq(T, 2, 'Équation $\\ln(x) = \\ln(c)$',
          'Regrouper des logarithmes puis utiliser $\\ln(x) = \\ln(c) \\iff x = c$',
          `Résoudre dans $]0 ; +\\infty[$ l'équation $\\ln(x) = ${k}\\ln(${a}) ${plus ? '+' : '-'} \\ln(${b})$.`,
          `$x = ${sol}$`,
          ds.map((d) => `$x = ${d}$`),
          `Écris le membre de droite comme un seul logarithme : $${k}\\ln(${a}) = \\ln(${a}^{${k}})$.`,
          plus ? '$\\ln(a) + \\ln(b) = \\ln(ab)$.' : '$\\ln(a) - \\ln(b) = \\ln\\left(\\frac{a}{b}\\right)$.',
          `$${k}\\ln(${a}) ${plus ? '+' : '-'} \\ln(${b}) = \\ln(${a ** k}) ${plus ? '+' : '-'} \\ln(${b}) = ${plus ? `\\ln(${a ** k} \\times ${b}) = ` : this.gcd(a ** k, b) === 1 ? '' : `\\ln(${a ** k} \\div ${b}) = `}\\ln\\left(${sol}\\right)$. Comme $\\ln$ est strictement croissante sur $]0 ; +\\infty[$, l'équation équivaut à $x = ${sol}$, qui est bien strictement positif.`
        );
      }
      if (r2 < 0.67) {
        const x0 = this.randInt(-3, 5);
        const [a, c] = this.pickDistinct([1, 2, 3, 4, 5], 2);
        const valid = Math.random() < 0.75;
        const v = valid ? this.randInt(1, 9) : -this.randInt(1, 6);
        const b = v - a * x0;
        const d = v - c * x0;
        const ans = valid ? `$S = \\{${x0}\\}$` : '$S = \\emptyset$';
        return this._Tx(this.makeMcq(T, 2, 'Équation avec logarithmes',
          'Résoudre $\\ln(u) = \\ln(v)$ en tenant compte du domaine',
          `Résoudre dans $\\mathbb{R}$ l'équation $\\ln(${this.poly([[a, 'x'], [b, '']])}) = \\ln(${this.poly([[c, 'x'], [d, '']])})$.`,
          ans,
          [valid ? '$S = \\emptyset$' : `$S = \\{${x0}\\}$`, `$S = \\{${-x0 === x0 ? x0 + 1 : -x0}\\}$`, `$S = \\{${v}\\}$`, `$S = \\{${x0 + 1}\\}$`],
          'Les deux logarithmes doivent être définis : les expressions doivent être strictement positives.',
          '$\\ln$ est strictement croissante, donc $\\ln(u) = \\ln(v) \\iff u = v$ (avec $u > 0$).',
          `$${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])} \\iff x = ${x0}$. Pour $x = ${x0}$, les deux expressions valent $${v}$${valid ? ', strictement positif : la solution convient. $S = \\{' + x0 + '\\}$.' : ' : elles ne sont pas strictement positives, donc la valeur est exclue. $S = \\emptyset$.'}`
        ), valid ? x0 : 'aucune', 'Saisir la solution, ou « aucune » si l\'équation n\'a pas de solution.');
      }
      const a = this.randInt(1, 6); const r = this.randInt(1, 6); const b = r * (r + a);
      return this._Tx(this.makeMcq(T, 2, 'Équation avec logarithmes',
        'Résoudre $\\ln(u) + \\ln(v) = \\ln(w)$ sans oublier le domaine',
        `Résoudre dans $]0 ; +\\infty[$ l'équation $\\ln(x) + \\ln(x + ${a}) = \\ln(${b})$.`,
        `$S = \\{${r}\\}$`,
        [`$S = \\{${-r - a} ; ${r}\\}$`, `$S = \\{${-r - a}\\}$`, '$S = \\emptyset$', `$S = \\{${b}\\}$`],
        'Sur $]0 ; +\\infty[$, $\\ln(x) + \\ln(x + ' + a + ') = \\ln(x(x + ' + a + '))$.',
        `Résous $x^2 + ${this.coefStr(a, 'x')} - ${b} = 0$ puis vérifie le domaine.`,
        `L'équation équivaut à $x(x + ${a}) = ${b}$, soit $(x - ${r})(x + ${r + a}) = 0$. Seule $x = ${r} > 0$ convient : $S = \\{${r}\\}$.`
      ), r, 'Saisir la solution, ou « aucune » si l\'équation n\'a pas de solution.');
    }
    if (tier === 3) {
      const f = this.randInt(1, 3);
      if (f === 1) {
        const a = this.randInt(1, 5); const b = this.randInt(1, 9);
        const u = this.poly([[a, 'x^2'], [b, '']]);
        return this._Tx(this.makeMcq(T, 3, 'Dérivée de $\\ln(u)$',
          'Appliquer $(\\ln u)\' = \\frac{u\'}{u}$',
          `Soit $f(x) = \\ln(${u})$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          `$f'(x) = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$`,
          [`$f'(x) = \\frac{1}{${u}}$`, `$f'(x) = \\frac{${this.coefStr(a, 'x')}}{${u}}$`, `$f'(x) = \\ln(${this.coefStr(2 * a, 'x')})$`, `$f'(x) = \\frac{${u}}{${this.coefStr(2 * a, 'x')}}$`],
          'Pour $u > 0$ dérivable, $(\\ln u)\' = \\frac{u\'}{u}$.',
          `Ici $u(x) = ${u}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
          `$f'(x) = \\frac{u'(x)}{u(x)} = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$.`
        ), 2 * a, `On écrit $f'(x) = \\frac{kx}{${u}}$ : saisir $k$.`);
      }
      if (f === 2) {
        const a = this.randNonZero(-4, 4); const b = this.randNonZero(-6, 6);
        const lin = this.poly([[a, 'x'], [b, '']]);
        const ans = `${this.coefStr(a, '\\ln(x)')} + \\frac{${lin}}{x}`;
        return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'un produit avec $\\ln$',
          'Appliquer $(uv)\' = u\'v + uv\'$',
          `Soit $f(x) = (${lin})\\ln(x)$ sur $]0 ; +\\infty[$. Déterminer $f'(x)$.`,
          `$f'(x) = ${ans}$`,
          [`$f'(x) = \\frac{${a}}{x}$`, `$f'(x) = ${this.coefStr(a, '\\ln(x)')}$`, `$f'(x) = ${this.coefStr(a, '\\ln(x)')} + \\frac{1}{x}$`, `$f'(x) = \\frac{${lin}}{x}$`],
          'Produit : $(uv)\' = u\'v + uv\'$.',
          `$u(x) = ${lin}$, $v(x) = \\ln(x)$.`,
          `$f'(x) = ${a} \\times \\ln(x) + (${lin}) \\times \\frac{1}{x} = ${ans}$.`
        ), [a, a, b], 'On écrit $f\'(x) = \\alpha\\ln(x) + \\beta + \\frac{\\gamma}{x}$ : saisir (α ; β ; γ).');
      }
      const a = this.randInt(1, 6);
      const num = this.poly([[a, ''], [-a, '\\ln(x)']]);
      return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'un quotient avec $\\ln$',
        'Appliquer $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$',
        `Soit $f(x) = \\frac{${this.coefStr(a, '\\ln(x)')}}{x}$ sur $]0 ; +\\infty[$. Déterminer $f'(x)$.`,
        `$f'(x) = \\frac{${num}}{x^2}`.concat('$'),
        [`$f'(x) = \\frac{${a}}{x^2}$`, `$f'(x) = \\frac{${this.poly([[a, ''], [a, '\\ln(x)']])}}{x^2}$`, `$f'(x) = \\frac{${this.poly([[a, '\\ln(x)'], [-a, '']])}}{x^2}$`, `$f'(x) = \\frac{${a}}{x}$`],
        'Quotient : $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$.',
        `$u(x) = ${this.coefStr(a, '\\ln(x)')}$, $u'(x) = \\frac{${a}}{x}$, $v(x) = x$.`,
        `$f'(x) = \\frac{\\frac{${a}}{x} \\times x - ${this.coefStr(a, '\\ln(x)')}}{x^2} = \\frac{${num}}{x^2}$.`
      ), [a, -a], 'On écrit $f\'(x) = \\frac{\\alpha + \\beta\\ln(x)}{x^2}$ : saisir (α ; β).');
    }
    const f = this.randInt(1, 3);
    if (f === 1) {
      const Q = this.randChoice([['0{,}8', 0.8], ['0{,}9', 0.9], ['0{,}95', 0.95], ['0{,}85', 0.85], ['0{,}7', 0.7], ['0{,}6', 0.6]]);
      const S = this.randChoice([['0{,}01', 0.01], ['0{,}05', 0.05], ['0{,}001', 0.001], ['0{,}1', 0.1]]);
      let n = 0; while (Q[1] ** n >= S[1]) n++;
      return this.makeMcq(T, 4, 'Seuil et logarithme',
        'Résoudre une inéquation $q^n < s$ avec le logarithme',
        `Déterminer le plus petit entier naturel $n$ tel que $(${Q[0]})^n < ${S[0]}$.`,
        `$n = ${n}$`,
        [`$n = ${n - 1}$`, `$n = ${n + 1}$`, `$n = ${n + 2}$`, `$n = ${Math.max(1, Math.round(n / 2))}$`],
        'Applique $\\ln$, strictement croissante, aux deux membres.',
        `Attention : $\\ln(${Q[0]}) < 0$, le sens de l'inégalité change quand on divise.`,
        `$(${Q[0]})^n < ${S[0]} \\iff n\\ln(${Q[0]}) < \\ln(${S[0]}) \\iff n > \\frac{\\ln(${S[0]})}{\\ln(${Q[0]})} \\approx ${this.dec(Math.log(S[1]) / Math.log(Q[1]), 2)}$. Le plus petit entier est $n = ${n}$.`
      );
    }
    if (f === 2) {
      const t = this.randChoice([2, 3, 4, 5, 6, 8]); const k = this.randChoice([2, 3]);
      const q = 1 + t / 100;
      let n = 0; while (q ** n < k) n++;
      return this._Tx(this.makeMcq(T, 4, 'Placement à intérêts composés',
        'Déterminer un seuil avec le logarithme',
        `Un capital est placé à intérêts composés au taux annuel de $${t}\\,\\%$. Au bout de combien d'années (nombre entier minimal) aura-t-il au moins été multiplié par $${k}$ ?`,
        `$${n}$ ans`,
        [`$${n - 1}$ ans`, `$${n + 1}$ ans`, `$${Math.ceil(100 * (k - 1) / t)}$ ans`, `$${Math.ceil(n / 2)}$ ans`].filter((x) => x !== `$${n}$ ans`),
        `Le capital est multiplié par $${this.dec(q)}$ chaque année.`,
        `Résous $${this.dec(q)}^n \\ge ${k}$ avec le logarithme.`,
        `$${this.dec(q)}^n \\ge ${k} \\iff n \\ge \\frac{\\ln(${k})}{\\ln(${this.dec(q)})} \\approx ${this.dec(Math.log(k) / Math.log(q), 2)}$. Il faut donc $${n}$ ans.`
      ), n, 'Saisir un nombre entier d\'années.');
    }
    const g = this.randInt(1, 4);
    const a = this.randInt(1, 5); const b = this.randInt(1, 5); const p = this.randInt(1, 3);
    let expr; let to; let ans; let sol;
    if (g === 1) { expr = `\\frac{\\ln(x)}{${this.pow('x', p)}}`; to = '+\\infty'; ans = '$0$'; sol = `Par croissances comparées, $\\lim\\limits_{x \\to +\\infty} \\frac{\\ln(x)}{${this.pow('x', p)}} = 0$.`; }
    else if (g === 2) { expr = `${this.coefStr(a, 'x')} - ${this.coefStr(b, '\\ln(x)')}`; to = '+\\infty'; ans = '$+\\infty$'; sol = `On factorise : $x\\left(${a} - ${b}\\frac{\\ln(x)}{x}\\right)$ ; comme $\\frac{\\ln(x)}{x} \\to 0$, la parenthèse tend vers $${a}$, donc la limite est $+\\infty$.`.replace(` - 1\\frac`, ' - \\frac'); }
    else if (g === 3) { expr = `${this.pow('x', p)}\\ln(x)`; to = '0^{+}'; ans = '$0$'; sol = `Par croissances comparées, $\\lim\\limits_{x \\to 0^{+}} ${this.pow('x', p)}\\ln(x) = 0$.`; }
    else { expr = `x\\ln\\left(1 + \\frac{${a}}{x}\\right)`; to = '+\\infty'; ans = `$${a}$`; sol = `Avec $h = \\frac{${a}}{x} \\to 0$ : $x\\ln(1 + h) = ${a} \\times \\frac{\\ln(1 + h)}{h} \\to ${a} \\times 1 = ${a}$.`; }
    return this._TA_lim(this.makeMcq(T, 4, 'Croissances comparées',
      'Lever une indétermination avec les croissances comparées',
      `Déterminer $\\ell = \\lim_{x \\to ${to}} ${g === 2 ? '(' + expr + ')' : expr}$.`,
      ans,
      ['$0$', '$+\\infty$', '$-\\infty$', '$1$', `$${a + 1}$`].filter((x) => x !== ans),
      'Les puissances de $x$ l\'emportent sur le logarithme.',
      g === 4 ? 'Pense à $\\lim_{h \\to 0} \\frac{\\ln(1 + h)}{h} = 1$.' : 'Identifie la forme indéterminée puis factorise.',
      sol
    ), '\\ell');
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
_xTA5dom(tier) {
    const a = this.randNonZero(-5, 5); const b = this.randNonZero(-9, 9);
    const u = this.poly([[a, 'x'], [b, '']]);
    const al = this.frac(-b, a);
    return this.makeExact('TA5', tier, 'Ensemble de définition avec le logarithme',
      'Déterminer l\'ensemble de définition d\'une fonction $\\ln(u)$',
      `Soit $f$ la fonction définie par $f(x) = \\ln(${u})$. Son ensemble de définition est de la forme ${a > 0 ? '$]\\alpha ; +\\infty[$' : '$]-\\infty ; \\alpha[$'}. Déterminer $\\alpha$.`,
      this._Tq(-b, a),
      '$\\ln(u(x))$ existe si et seulement si $u(x) > 0$.',
      `Résous l'inéquation $${u} > 0$.`,
      `$${u} > 0 \\iff ${this.coefStr(a, 'x')} > ${-b} \\iff x ${a > 0 ? '>' : '<'} ${al}$ (on divise par $${a}$, ${a > 0 ? 'positif' : 'négatif : le sens de l\'inégalité change'}). L'ensemble de définition est $${a > 0 ? `\\left]${al} ; +\\infty\\right[` : `\\left]-\\infty ; ${al}\\right[`}$, donc $\\alpha = ${al}$.`,
      { instruction: this._XQ });
  },
_xTA5ineq(tier) {
    const a = this.randInt(1, 5); const b = this.randNonZero(-6, 6); const c = this.randInt(1, 9);
    const lt = Math.random() < 0.5;
    const u = this.poly([[a, 'x'], [b, '']]);
    const lo = this.frac(-b, a); const hi = this.frac(c - b, a);
    const I = (x, y) => `$\\left]${x} ; ${y}\\right[$`;
    const both = I(lo, hi); const right = I(hi, '+\\infty'); const left = I('-\\infty', hi); const dom = I(lo, '+\\infty');
    const ans = lt ? both : right;
    const q = this.makeMcq('TA5', tier, 'Inéquation avec logarithmes',
      'Résoudre une inéquation avec le logarithme en tenant compte de l\'ensemble de définition',
      `Résoudre dans $\\mathbb{R}$ l'inéquation $\\ln(${u}) ${lt ? '<' : '>'} \\ln(${c})$.`,
      ans, [lt ? right : both, left, dom],
      'La fonction $\\ln$ est strictement croissante sur $]0 ; +\\infty[$ : $\\ln(A) < \\ln(B) \\iff A < B$ pour $A > 0$ et $B > 0$. N\'oublie pas la condition d\'existence $' + u + ' > 0$.',
      `L'inéquation est définie pour $x > ${lo}$.`,
      lt
        ? `Pour $x > ${lo}$, $\\ln(${u}) < \\ln(${c}) \\iff ${u} < ${c} \\iff x < ${hi}$. L'ensemble des solutions est ${both}.`
        : `Pour $x > ${lo}$, $\\ln(${u}) > \\ln(${c}) \\iff ${u} > ${c} \\iff x > ${hi}$ ; ces réels vérifient bien $x > ${lo}$. L'ensemble des solutions est ${right}.`);
    return this._Tx(q, this._xIv(ans), this._XIV, null, 'intervalle');
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA5: { 1: ['_xTA5dom'], 2: ['_xTA5ineq'] }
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
Object.assign(DEDICATED, {
'pass-09'(t, id) {
      const k = t <= 2 ? pick([0, 2, 3]) : R(0, 1);
      if (k === 2) {
        const diff = Math.random() < 0.5;
        const d1 = pick([0.1, 0.2, 0.5]), d2 = pick([0.1, 0.2, 0.3]);
        const m1 = rd(R(1200, 3000) / 10, 1), m2 = rd(R(150, 900) / 10, 1);
        const ans = rd(d1 + d2);
        const enonce = diff
          ? `La masse d'un prélèvement est obtenue par différence de deux pesées : $m = m_1 - m_2$, avec $m_1 = ${D(m1)} \\pm ${D(d1)}\\ \\mathrm{g}$ (flacon plein) et $m_2 = ${D(m2)} \\pm ${D(d2)}\\ \\mathrm{g}$ (flacon vide).`
          : `Un volume total est obtenu en ajoutant deux volumes mesurés : $V = V_1 + V_2$, avec $V_1 = ${D(m1)} \\pm ${D(d1)}\\ \\mathrm{mL}$ et $V_2 = ${D(m2)} \\pm ${D(d2)}\\ \\mathrm{mL}$.`;
        return Q(id, t, diff ? 'Incertitude sur une différence' : 'Incertitude sur une somme', 'Propager des incertitudes absolues (somme, différence)',
          `${enonce} Quelle est l'incertitude absolue sur $${diff ? 'm' : 'V'}$, en $\\mathrm{${diff ? 'g' : 'mL'}}$ ?`,
          `$${D(ans)}$`, distinct(ans, [rd(Math.abs(d1 - d2)), rd(Math.sqrt(d1 * d1 + d2 * d2), 3), rd(d1 * d2, 3), rd(Math.max(d1, d2))]).slice(0, 3).map((v) => `$${D(v)}$`),
          'Pour une somme ou une différence, ce sont les incertitudes **absolues** qui s\'ajoutent : $\\Delta(x \\pm y) = \\Delta x + \\Delta y$.',
          `${diff ? 'Même pour une différence, on ajoute' : 'On ajoute'} : $\\Delta ${diff ? 'm' : 'V'} = ${D(d1)} + ${D(d2)}$.`,
          `$\\Delta ${diff ? 'm' : 'V'} = ${D(d1)} + ${D(d2)} = ${D(ans)}\\ \\mathrm{${diff ? 'g' : 'mL'}}$${diff ? ' : une différence ne réduit pas l\'incertitude' : ''}.`, inp(ans), `Saisir le nombre seul, en ${diff ? 'g' : 'mL'}.`);
      }
      if (k === 3) {
        const [lab, formule, ex1, v1, ex2, v2] = pick([
          ['Le débit sanguin dans un vaisseau suit la loi de Poiseuille', 'Q = k\\,\\dfrac{r^4}{L}', 4, 'r', 1, 'L'],
          ['Le volume d\'une cellule sphérique vaut', 'V = \\dfrac{4}{3}\\pi r^3', 3, 'r', 0, ''],
          ['Le volume d\'un segment de vaisseau cylindrique vaut', 'V = \\pi r^2 h', 2, 'r', 1, 'h'],
          ['L\'énergie cinétique d\'un patient sur un tapis de course vaut', 'E = \\dfrac{1}{2} m v^2', 2, 'v', 1, 'm'],
          ['L\'aire d\'une section de vaisseau vaut', 'S = \\pi r^2', 2, 'r', 0, '']]);
        const r1 = pick([0.5, 1, 1.5, 2, 2.5]), r2 = ex2 ? pick([1, 2, 3]) : 0;
        const ans = rd(ex1 * r1 + ex2 * r2);
        const donnees = `$${v1}$ est mesuré à $${D(r1)}\\,\\%$ près${ex2 ? ` et $${v2}$ à $${D(r2)}\\,\\%$ près` : ''}`;
        return Q(id, t, 'Incertitude et puissance', 'Propager des incertitudes relatives avec une puissance',
          `${lab} $${formule}$ (constantes connues exactement). ${donnees.charAt(0).toUpperCase() + donnees.slice(1)}. Quelle est, au premier ordre, l'incertitude relative sur $${formule.split(' ')[0]}$, en $\\%$ ?`,
          `$${D(ans)}$`, distinct(ans, [rd(r1 + r2), rd(r1 ** ex1 + r2, 3), rd(ex1 * (r1 + r2)), rd(Math.abs(ex1 * r1 - r2))]).slice(0, 3).map((v) => `$${D(v)}$`),
          'Différentielle logarithmique : pour $f = k\\,x^a y^b$, $\\dfrac{\\Delta f}{f} = |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y}$.',
          `L'exposant $${ex1}$ multiplie l'incertitude relative sur $${v1}$ : $${ex1} \\times ${D(r1)}\\,\\%$.`,
          `$\\dfrac{\\Delta ${formule.split(' ')[0]}}{${formule.split(' ')[0]}} = ${ex1} \\times ${D(r1)}\\,\\%${ex2 ? ` + ${D(r2)}\\,\\%` : ''} = ${D(ans)}\\,\\%$.`, inp(ans), 'Saisir le pourcentage sans le symbole %.');
      }
      if (k === 0) {
        const r1 = pick([1, 2, 3, 4, 5]), r2 = pick([0.5, 1, 1.5, 2, 2.5]);
        const quot = Math.random() < 0.5;
        const ans = rd(r1 + r2);
        return Q(id, t, 'Incertitude relative', 'Propager des incertitudes relatives (produit, quotient)',
          `Une grandeur est calculée par $G = ${quot ? '\\dfrac{a}{b}' : 'a \\times b'}$. Les incertitudes relatives valent $${D(r1)}\\,\\%$ sur $a$ et $${D(r2)}\\,\\%$ sur $b$. Quelle est, au premier ordre, l'incertitude relative sur $G$, en $\\%$ ?`,
          `$${D(ans)}$`, [`$${D(Math.abs(r1 - r2)) === D(ans) ? D(ans + 1) : D(Math.abs(r1 - r2))}$`, `$${D(r1 * r2)}$`, `$${D(Math.sqrt(r1 * r1 + r2 * r2), 2)}$`],
          'Différentielle logarithmique : $\\dfrac{\\mathrm{d}G}{G} = \\dfrac{\\mathrm{d}a}{a} ' + (quot ? '-' : '+') + ' \\dfrac{\\mathrm{d}b}{b}$.',
          'Au premier ordre, les incertitudes relatives s\'additionnent, pour un produit comme pour un quotient.',
          `$\\dfrac{\\Delta G}{G} = ${D(r1)}\\,\\% + ${D(r2)}\\,\\% = ${D(ans)}\\,\\%$.`, inp(ans), 'Saisir le pourcentage sans le symbole %.');
      }
      const rm = pick([0.5, 1, 2]), rh = pick([0.5, 1, 1.5]);
      const ans = rd(rm + 2 * rh);
      return Q(id, t, 'Incertitude sur l\'IMC', 'Propager des incertitudes relatives avec une puissance',
        `L'indice de masse corporelle vaut $\\mathrm{IMC} = \\dfrac{m}{h^2}$. La masse est mesurée à $${D(rm)}\\,\\%$ près et la taille à $${D(rh)}\\,\\%$ près. Quelle est, au premier ordre, l'incertitude relative sur l'IMC, en $\\%$ ?`,
        `$${D(ans)}$`, [`$${D(rm + rh)}$`, `$${D(rm + rh * rh)}$`, `$${D(Math.abs(rm - 2 * rh)) === D(ans) ? D(ans + 0.5) : D(Math.abs(rm - 2 * rh))}$`],
        '$\\ln(\\mathrm{IMC}) = \\ln m - 2\\ln h$.',
        'L\'exposant $2$ multiplie l\'incertitude relative sur $h$.',
        `$\\dfrac{\\Delta \\mathrm{IMC}}{\\mathrm{IMC}} = ${D(rm)}\\,\\% + 2 \\times ${D(rh)}\\,\\% = ${D(ans)}\\,\\%$.`, inp(ans), 'Saisir le pourcentage sans le symbole %.');
    }
});
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {
'pass-09': /intérêts composés|[Pp]lacement/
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
'pass-09': ['TA8', 'TA5']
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-09"] = "ea282b";
