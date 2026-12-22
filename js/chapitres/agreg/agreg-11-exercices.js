// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_TAY(tier) {
    const more = this._PSA_more('L1TAY', tier);
    if (more) return more;
    const R = this._L1Q();
    const arg = (a) => this.coefStr(a, 'x');
    const name = {
      exp: (a) => `e^{${arg(a)}}`,
      sin: (a) => `\\sin(${arg(a)})`,
      cos: (a) => `\\cos(${arg(a)})`,
      ln: (a) => `\\ln(1 ${a > 0 ? '+' : '-'} ${this.coefStr(Math.abs(a), 'x')})`,
      geo: (a) => `\\dfrac{1}{1 ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}`
    };
    const variants = (co, n) => {
      const idx = co.map((c, k) => (c[0] !== 0 ? k : -1)).filter((k) => k > 0);
      const out = [];
      const last = idx[idx.length - 1];
      const first = idx[0];
      const mod = (f) => { const c2 = co.map((c) => c.slice()); f(c2); return `$${this._L1dl(c2, n)}$`; };
      out.push(mod((c) => { c[last] = R.neg(c[last]); }));
      if (first !== last) out.push(mod((c) => { c[first] = R.neg(c[first]); }));
      out.push(mod((c) => { c[last] = R.mul(c[last], R.Q(2)); }));
      out.push(mod((c) => { c[last] = R.mul(c[last], R.Q(1, 2)); }));
      return out;
    };
    if (tier === 1 && Math.random() < 0.4) {
      const kind = this.randChoice(['exp', 'sin', 'cos', 'ln', 'geo']);
      const a = this.randChoice([-3, -2, -1, 2, 3]);
      const k = kind === 'sin' ? 3 : kind === 'cos' ? this.randChoice([2, 4]) : this.randChoice([2, 3, 4]);
      const fk = (j) => (j <= 1 ? 1 : j * fk(j - 1));
      const co = this._L1TAYbase(kind, a, k);
      const c = co[k];
      const D = (c[0] * fk(k)) / c[1];
      const ans = `$f^{(${k})}(0) = ${D}$`;
      const wrong = [R.s(c), String(-D), String(D * k), R.s(R.Q(D, k)), R.s(R.mul(c, R.Q(fk(k - 1))))];
      return this._L1x(this.makeMcq(
        'L1-TAY', 1, 'Dérivée en 0 lue sur un développement limité',
        'Relier les coefficients d\'un DL aux dérivées successives (Taylor-Young)',
        `Soit $f(x) = ${name[kind](a)}$. À l'aide du développement limité de $f$ en $0$, calculer $f^{(${k})}(0)$.`,
        ans, [...new Set(wrong)].filter((w) => w !== String(D)).map((w) => `$f^{(${k})}(0) = ${w}$`),
        `D'après la formule de Taylor-Young, le coefficient de $x^${k}$ dans le DL de $f$ en $0$ vaut $\\frac{f^{(${k})}(0)}{${k}!}$.`,
        `Le DL usuel donne $${name[kind](a)} = ${this._L1dl(co, k)}$ : repère le coefficient de $x^${k}$.`,
        `$${name[kind](a)} = ${this._L1dl(co, k)}$. Par unicité du DL et d'après Taylor-Young, le coefficient de $x^${k}$ vaut $\\frac{f^{(${k})}(0)}{${k}!}$, donc $f^{(${k})}(0) = ${k}! \\times ${this.paren(R.s(c))} = ${D}$.`
      ), String(D), 'Saisir un entier.');
    }
    if (tier === 3 && Math.random() < 0.4) {
      const V = this.randInt(0, 2);
      let expr; let c; let p; let dl1; let sol;
      if (V === 0) {
        const a = this.randChoice([1, 2, 3]); const b = this.randChoice([1, 2, 3]);
        c = R.Q(a * (3 * b * b - a * a), 6); p = 3;
        expr = `\\sin(${arg(a)}) - ${arg(a)}\\cos(${arg(b)})`;
        dl1 = `\\sin(${arg(a)}) = ${this.poly([[a, 'x'], [R.s(R.Q(-(a ** 3), 6)), 'x^3']])} + o(x^3)`;
        sol = `$${dl1}$ et $${arg(a)}\\cos(${arg(b)}) = ${arg(a)}\\left(${this.poly([[1, ''], [R.s(R.Q(-b * b, 2)), 'x^2']])} + o(x^2)\\right) = ${this.poly([[a, 'x'], [R.s(R.Q(-a * b * b, 2)), 'x^3']])} + o(x^3)$`;
      } else if (V === 1) {
        const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
        c = R.Q(a * a); p = 2;
        expr = `e^{${arg(a)}} - 1 - ${name.ln(a)}`;
        dl1 = `e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x'], [R.s(R.Q(a * a, 2)), 'x^2']])} + o(x^2)`;
        sol = `$${dl1}$ et $${name.ln(a)} = ${this.poly([[a, 'x'], [R.s(R.Q(-a * a, 2)), 'x^2']])} + o(x^2)$`;
      } else {
        let a; let b;
        do { a = this.randChoice([1, 2, 3]); b = this.randChoice([1, 2, 3, 4]); } while (2 * b === a * a);
        c = R.Q(2 * b - a * a, 2); p = 2;
        expr = `\\cos(${arg(a)}) - \\dfrac{1}{1 + ${this.coefStr(b, 'x^2')}}`;
        dl1 = `\\cos(${arg(a)}) = ${this.poly([[1, ''], [R.s(R.Q(-a * a, 2)), 'x^2']])} + o(x^2)`;
        sol = `$${dl1}$ et $\\frac{1}{1 + ${this.coefStr(b, 'x^2')}} = ${this.poly([[1, ''], [-b, 'x^2']])} + o(x^2)$`;
      }
      const eq = (cc, pp) => `$f(x) \\underset{0}{\\sim} ${this.coefStr(R.s(cc), pp === 1 ? 'x' : `x^${pp}`)}$`;
      const right = eq(c, p);
      const wrong = [eq(R.neg(c), p), eq(c, p - 1), eq(c, p + 1), eq(R.mul(c, R.Q(2)), p), eq(R.mul(c, R.Q(1, 2)), p)];
      return this._L1x(this.makeMcq(
        'L1-TAY', 3, 'Équivalent en 0 par développement limité',
        'Obtenir un équivalent à partir du premier terme non nul d\'un DL',
        `Soit $f(x) = ${expr}$. Déterminer un équivalent de $f$ en $0$ de la forme $c\\,x^p$, avec $c \\neq 0$.`,
        right, [...new Set(wrong)].filter((w) => w !== right),
        'Développe chaque terme en $0$ à un ordre suffisant : les premiers termes se compensent, le premier terme non nul de la différence donne l\'équivalent.',
        `Commence par $${dl1}$, puis développe l'autre terme au même ordre.`,
        `${sol}. Les termes de plus bas degré se compensent : $f(x) = ${this.coefStr(R.s(c), `x^${p}`)} + o(x^${p})$, donc $f(x) \\underset{0}{\\sim} ${this.coefStr(R.s(c), `x^${p}`)}$.`
      ), this._L1tup([[c[0], c[1]], p]), 'Saisir le couple (c ; p), par exemple (-1/3;3) pour un équivalent -x³/3.');
    }
    if (tier === 1) {
      const kind = this.randChoice(['exp', 'sin', 'cos', 'ln', 'geo']);
      const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
      const n = kind === 'cos' ? 4 : 3;
      const co = this._L1TAYbase(kind, a, n);
      const ref = { exp: 'e^u = 1 + u + \\frac{u^2}{2} + \\frac{u^3}{6} + o(u^3)', sin: '\\sin u = u - \\frac{u^3}{6} + o(u^3)', cos: '\\cos u = 1 - \\frac{u^2}{2} + \\frac{u^4}{24} + o(u^4)', ln: '\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} + o(u^3)', geo: '\\frac{1}{1 - u} = 1 + u + u^2 + u^3 + o(u^3)' }[kind];
      const ans = `$${this._L1dl(co, n)}$`;
      const idx = kind === 'cos' ? [0, 2, 4] : kind === 'sin' ? [1, 3] : [0, 1, 2, 3];
      const lett = ['a', 'b', 'c', 'd'];
      const form = this.poly(idx.map((k, i) => [1, `${lett[i]}${k === 0 ? '' : k === 1 ? 'x' : `x^${k}`}`]));
      return this._L1x(this.makeMcq(
        'L1-TAY', 1, 'Développement limité usuel en 0',
        a === 1 ? 'Connaître les DL usuels en 0' : 'Composer un DL usuel par substitution',
        `Quel est le développement limité à l'ordre ${n} en $0$ de $f(x) = ${name[kind](a)}$ ?`,
        ans, variants(co, n),
        `Pars du DL usuel : $${ref}$.`,
        a === 1 ? `Ici $u = x$ : écris le DL usuel jusqu'à l'ordre ${n}.` : `Substitue $u = ${arg(a)}$ (qui tend vers $0$) et développe chaque puissance.`,
        `Avec $u = ${arg(a)}$ dans $${ref}$, on obtient $${name[kind](a)} = ${this._L1dl(co, n)}$.`
      ), this._L1tup(idx.map((k) => co[k])),
      this._L1dlInstr(form, n, idx.length));
    }
    if (tier === 2) {
      const fam = this.randChoice(['prod', 'quot', 'pow']);
      if (fam === 'pow') {
        const al = this.randChoice([[1, 2], [-1, 2], [1, 3], [-1, 3], [3, 2], [2, 3], [-2, 1], [-3, 1], [5, 2], [-3, 2]]);
        const A = R.Q(al[0], al[1]);
        const c2 = R.mul(R.mul(A, R.sub(A, R.Q(1))), R.Q(1, 2));
        const co = [R.Q(1), A, c2];
        const powStr = al[1] === 1 ? `${al[0]}` : `${al[0] < 0 ? '-' : ''}\\frac{${Math.abs(al[0])}}{${al[1]}}`;
        const f = `(1 + x)^{${powStr}}`;
        return this._L1x(this.makeMcq(
          'L1-TAY', 2, 'DL de $(1 + x)^\\alpha$',
          'Appliquer la formule du binôme généralisé',
          `Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
          `$${this._L1dl(co, 2)}$`,
          [...variants(co, 2), `$${this._L1dl([R.Q(1), A, R.mul(R.mul(A, R.add(A, R.Q(1))), R.Q(1, 2))], 2)}$`],
          '$(1 + x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha - 1)}{2} x^2 + o(x^2)$.',
          `Ici $\\alpha = ${R.s(A)}$ et $\\alpha - 1 = ${R.s(R.sub(A, R.Q(1)))}$.`,
          `$\\frac{\\alpha(\\alpha - 1)}{2} = \\frac{${this.paren(R.s(A))} \\times ${this.paren(R.s(R.sub(A, R.Q(1))))}}{2} = ${R.s(c2)}$, d'où $${f} = ${this._L1dl(co, 2)}$.`
        ), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
      }
      const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
      const b = this.randChoice([-3, -2, -1, 1, 2, 3]);
      const n = 2;
      const E = this._L1TAYbase('exp', a, n);
      let co; let f; let how;
      if (fam === 'prod') {
        co = [R.Q(1), R.add(E[1], R.Q(b)), R.add(E[2], R.mul(R.Q(b), E[1]))];
        f = `(${this.poly([[1, ''], [b, 'x']])})e^{${arg(a)}}`;
        how = `$(${this.poly([[1, ''], [b, 'x']])})\\left(${this._L1dl(E, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right) + o(x^2)$ ; on ne garde que les termes de degré $\\le 2$`;
      } else {
        const G = this._L1TAYbase('geo', b, n);
        co = [0, 1, 2].map((k) => {
          let s = R.Q(0);
          for (let i = 0; i <= k; i++) s = R.add(s, R.mul(E[i], G[k - i]));
          return s;
        });
        f = `\\dfrac{e^{${arg(a)}}}{${this.poly([[1, ''], [-b, 'x']])}}`;
        how = `$e^{${arg(a)}} \\times \\frac{1}{${this.poly([[1, ''], [-b, 'x']])}} = \\left(${this._L1dl(E, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right)\\left(${this._L1dl(G, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right) + o(x^2)$`;
      }
      return this._L1x(this.makeMcq(
        'L1-TAY', 2, 'Produit de développements limités',
        'Multiplier des DL en tronquant à l\'ordre voulu',
        `Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
        `$${this._L1dl(co, 2)}$`,
        [...variants(co, 2), `$${this._L1dl([R.Q(1), co[1], E[2]], 2)}$`],
        `Écris le DL à l'ordre 2 de chaque facteur.`,
        'Développe le produit et ne conserve que les termes de degré au plus 2.',
        `${how}. On obtient $f(x) = ${this._L1dl(co, 2)}$.`
      ), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
    }
    if (tier === 3) {
      const fam = this.randChoice(['exp2', 'cos2', 'sin3', 'ln2', 'expdiff', 'sinratio']);
      const a = this.randChoice([-3, -2, -1, 2, 3, 4]);
      const L = (v) => `$\\ell = ${v}$`;
      let expr; let val; let d; let sol;
      if (fam === 'exp2') {
        expr = `\\dfrac{e^{${arg(a)}} - 1 ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}{x^2}`;
        val = R.Q(a * a, 2); d = [R.Q(a * a), R.Q(a, 2), R.Q(-a * a, 2), R.Q(0)];
        sol = `$e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x'], [R.s(R.Q(a * a, 2)), 'x^2']])} + o(x^2)$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
      } else if (fam === 'cos2') {
        expr = `\\dfrac{1 - \\cos(${arg(a)})}{x^2}`;
        val = R.Q(a * a, 2); d = [R.Q(a * a), R.Q(-a * a, 2), R.Q(1, 2), R.Q(0)];
        sol = `$\\cos(${arg(a)}) = 1 - \\frac{${this.coefStr(a * a, 'x^2')}}{2} + o(x^2)$, donc $1 - \\cos(${arg(a)}) = ${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
      } else if (fam === 'sin3') {
        expr = `\\dfrac{${arg(a)} - \\sin(${arg(a)})}{x^3}`;
        val = R.Q(a ** 3, 6); d = [R.Q(-(a ** 3), 6), R.Q(a ** 3), R.Q(a, 6), R.Q(0)];
        sol = `$\\sin(${arg(a)}) = ${arg(a)} - \\frac{(${arg(a)})^3}{6} + o(x^3)$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^3')} + o(x^3)$`;
      } else if (fam === 'ln2') {
        expr = `\\dfrac{\\ln(1 ${a > 0 ? '+' : '-'} ${this.coefStr(Math.abs(a), 'x')}) ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}{x^2}`;
        val = R.Q(-a * a, 2); d = [R.Q(a * a, 2), R.Q(-a * a), R.Q(a, 2), R.Q(0)];
        sol = `$\\ln(1 + u) = u - \\frac{u^2}{2} + o(u^2)$ avec $u = ${arg(a)}$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
      } else if (fam === 'expdiff') {
        let b = this.randChoice([-3, -2, -1, 1, 2, 3, 5]);
        if (b === a) b = a + 1;
        expr = `\\dfrac{e^{${arg(a)}} - e^{${arg(b)}}}{x}`;
        val = R.Q(a - b); d = [R.Q(a + b), R.Q(a * b), R.Q(b - a), R.Q(1)];
        sol = `$e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x']])} + o(x)$ et $e^{${arg(b)}} = ${this.poly([[1, ''], [b, 'x']])} + o(x)$, donc le numérateur vaut $${this.coefStr(a - b, 'x')} + o(x)$`;
      } else {
        const b = this.randChoice([2, 3, 5, 7].filter((v) => v !== Math.abs(a)));
        expr = `\\dfrac{\\sin(${arg(a)})}{\\tan(${b}x)}`;
        val = R.Q(a, b); d = [R.Q(b, a), R.Q(a * b), R.Q(1), R.Q(0)];
        sol = `$\\sin(${arg(a)}) \\sim ${arg(a)}$ et $\\tan(${b}x) \\sim ${b}x$ en $0$, donc le quotient est équivalent à $\\frac{${arg(a)}}{${b}x}$`;
      }
      return this.makeMcq(
        'L1-TAY', 3, 'Calcul de limite par développement limité',
        'Utiliser un DL (ou un équivalent) pour lever une indétermination',
        `Déterminer $\\ell = \\lim\\limits_{x \\to 0} ${expr}$.`,
        L(R.s(val)), d.map((v) => L(R.s(v))),
        'Développe le numérateur jusqu\'au premier terme non nul.',
        'Le premier terme non nul du DL donne un équivalent du numérateur.',
        `${sol}. Ainsi $\\ell = ${R.s(val)}$.`
      );
    }
    if (Math.random() < 0.3) return this._L1TAY_asym();
    const fam = this.randChoice(['lncomp', 'invcomp', 'expcomp', 'sqrt']);
    const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
    const b = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
    const inner = this.poly([[a, 'x'], [b, 'x^2']]);
    let f; let co; let how;
    if (fam === 'lncomp') {
      f = `\\ln(1 + ${inner})`.replace('+ -', '- ');
      co = [R.Q(0), R.Q(a), R.Q(2 * b - a * a, 2)];
      how = `Avec $u = ${inner}$ : $\\ln(1 + u) = u - \\frac{u^2}{2} + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
    } else if (fam === 'invcomp') {
      f = `\\dfrac{1}{1 + ${inner}}`.replace('+ -', '- ');
      co = [R.Q(1), R.Q(-a), R.Q(a * a - b)];
      how = `Avec $u = ${inner}$ : $\\frac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
    } else if (fam === 'expcomp') {
      f = `e^{${inner}}`;
      co = [R.Q(1), R.Q(a), R.Q(2 * b + a * a, 2)];
      how = `Avec $u = ${inner}$ : $e^u = 1 + u + \\frac{u^2}{2} + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
    } else {
      const k = this.randChoice([-4, -2, 2, 4, 6, 1, -1, 3]);
      f = `\\sqrt{1 ${k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(k), 'x')}}`;
      co = [R.Q(1), R.Q(k, 2), R.Q(-k * k, 8)];
      how = `$\\sqrt{1 + u} = 1 + \\frac{u}{2} - \\frac{u^2}{8} + o(u^2)$ avec $u = ${arg(k)}$`;
    }
    const askPos = this.randInt(0, 1) === 1 && co[2][0] !== 0;
    if (askPos) {
      const c2 = co[2];
      const tang = this.poly([[R.s(co[0]), ''], [R.s(co[1]), 'x']].reverse());
      const pos = c2[0] > 0 ? 'au-dessus' : 'en dessous';
      const ans = `$y = ${tang}$, et la courbe est localement ${pos} de sa tangente`;
      return this.makeMcq(
        'L1-TAY', 4, 'Tangente et position relative par DL',
        'Lire tangente et position locale sur un DL d\'ordre 2',
        `Soit $f(x) = ${f}$. Quelle est l'équation de la tangente à la courbe de $f$ en $0$ et la position locale de la courbe par rapport à cette tangente ?`,
        ans,
        [
          `$y = ${tang}$, et la courbe est localement ${c2[0] > 0 ? 'en dessous' : 'au-dessus'} de sa tangente`,
          `$y = ${this.poly([[R.s(R.neg(co[1])), 'x'], [R.s(co[0]), '']])}$, et la courbe est localement ${pos} de sa tangente`,
          `$y = ${this.poly([[R.s(co[1]), 'x'], [R.s(co[0]), '']])}$, et la courbe traverse sa tangente (point d'inflexion)`
        ],
        'Calcule le DL de $f$ à l\'ordre 2 en $0$ : $f(x) = a_0 + a_1 x + a_2 x^2 + o(x^2)$.',
        'La tangente est $y = a_0 + a_1 x$ ; le signe de $a_2 \\neq 0$ donne la position.',
        `${how}, d'où $f(x) = ${this._L1dl(co, 2)}$. La tangente en $0$ est $y = ${tang}$ et $f(x) - (${tang}) \\sim ${this.coefStr(R.s(c2), 'x^2')}$, de signe ${c2[0] > 0 ? 'positif' : 'négatif'} : la courbe est ${pos} de sa tangente au voisinage de $0$.`
      );
    }
    return this._L1x(this.makeMcq(
      'L1-TAY', 4, 'DL d\'une fonction composée',
      'Composer des développements limités à l\'ordre 2',
      `Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
      `$${this._L1dl(co, 2)}$`,
      variants(co, 2),
      'Pose $u$ égal à l\'expression qui tend vers $0$ et compose avec le DL usuel.',
      'Ne garde que les termes de degré au plus 2 dans $u$ et $u^2$.',
      `${how}, d'où $f(x) = ${this._L1dl(co, 2)}$.`
    ), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
  },
_L1Q() {
    const Q = (n, d = 1) => {
      if (d < 0) { n = -n; d = -d; }
      const k = this.gcd(n, d);
      return [n / k, d / k];
    };
    return {
      Q,
      add: (x, y) => Q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]),
      sub: (x, y) => Q(x[0] * y[1] - y[0] * x[1], x[1] * y[1]),
      mul: (x, y) => Q(x[0] * y[0], x[1] * y[1]),
      neg: (x) => [-x[0], x[1]],
      s: (x) => this.frac(x[0], x[1]),
      isZero: (x) => x[0] === 0
    };
  },
_L1x(q, input, instruction, answerType) {
    if (q && q.type === 'mcq') {
      q.exactAnswer = typeof input === 'string' ? input : this._L1in(input);
      if (instruction) q.exactInstruction = instruction;
      if (answerType) q.exactAnswerType = answerType;
    }
    return q;
  },
_L1in(x) {
    if (!Array.isArray(x)) return String(x);
    let [n, d] = x;
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_L1TAY_asym() {
    const R = this._L1Q();
    const fam = this.randChoice(['exp', 'sqrt', 'ln']);
    const ov = (k, pw = '') => `${k < 0 ? '-' : '+'} \\frac{${Math.abs(k)}}{${pw}}`;
    let f; let m; let p; let c; let dev; let ref;
    if (fam === 'exp') {
      const al = this.randChoice([1, 1, 2, -1]);
      const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
      let be = this.randInt(-3, 3);
      if (al * a + 2 * be === 0) be += 1;
      const lin = this.poly([[al, 'x'], [be, '']]);
      const ua = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`;
      f = `${be === 0 && al === 1 ? 'x' : `(${lin})`}e^{${ua}}`;
      m = R.Q(al); p = R.Q(be + al * a); c = R.Q(al * a * a + 2 * be * a, 2);
      ref = `e^{u} = 1 + u + \\frac{u^2}{2} + o(u^2)$ avec $u = ${ua}`;
      dev = `f(x) = (${lin})\\left(1 ${ov(a, 'x')} + \\frac{${a * a}}{2x^2} + o\\left(\\frac{1}{x^2}\\right)\\right)`;
    } else if (fam === 'sqrt') {
      const b = this.randChoice([-6, -4, -3, -2, 2, 3, 4, 6]);
      let k = this.randNonZero(-5, 9);
      if (4 * k === b * b) k += 1;
      f = `\\sqrt{${this.poly([[1, 'x^2'], [b, 'x'], [k, '']])}}`;
      m = R.Q(1); p = R.Q(b, 2); c = R.Q(4 * k - b * b, 8);
      const u = `${b < 0 ? '-' : ''}\\frac{${Math.abs(b)}}{x} ${ov(k, 'x^2')}`;
      ref = `\\sqrt{1 + u} = 1 + \\frac{u}{2} - \\frac{u^2}{8} + o(u^2)$ avec $u = ${u}`;
      dev = `f(x) = x\\sqrt{1 + u}$ pour $x > 0$, avec $u = ${u}`;
    } else {
      const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
      const ua = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`;
      f = `x^2 \\ln\\left(1 ${ov(a, 'x')}\\right)`;
      m = R.Q(a); p = R.Q(-a * a, 2); c = R.Q(a ** 3, 3);
      ref = `\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} + o(u^3)$ avec $u = ${ua}`;
      dev = `f(x) = x^2\\left(${ua} - \\frac{${a * a}}{2x^2} ${ov(c[0], `${c[1] === 1 ? '' : c[1]}x^3`)} + o\\left(\\frac{1}{x^3}\\right)\\right)`;
    }
    const aff = (mm, pp) => this.poly([[R.s(mm), 'x'], [R.s(pp), '']]);
    const line = (mm, pp) => `$y = ${aff(mm, pp)}$`;
    const cx = `\\frac{${Math.abs(c[0])}}{${c[1] === 1 ? '' : c[1]}x}`;
    const posTxt = `$f(x) - (${aff(m, p)}) \\sim ${c[0] < 0 ? '-' : ''}${cx}$, de signe ${c[0] > 0 ? 'positif' : 'négatif'} pour $x > 0$ : la courbe est ${c[0] > 0 ? 'au-dessus' : 'en dessous'} de son asymptote au voisinage de $+\\infty$.`;
    return this._L1x(this.makeMcq(
      'L1-TAY', 4, 'Asymptote oblique par développement asymptotique',
      'Étudier la position d\'une courbe par rapport à son asymptote',
      `Soit $f(x) = ${f}$. Déterminer l'équation $y = mx + p$ de l'asymptote oblique à la courbe de $f$ en $+\\infty$.`,
      line(m, p),
      [line(m, R.neg(p)), line(m, R.Q(0)), line(m, R.mul(p, R.Q(2))), line(R.add(m, R.Q(1)), p), line(m, R.add(p, R.Q(1))), line(R.neg(m), p), line(m, R.sub(p, R.Q(1)))],
      'Développe $f(x)$ en puissances de $\\frac{1}{x}$ : $f(x) = mx + p + \\frac{c}{x} + o\\left(\\frac{1}{x}\\right)$.',
      `Utilise $${ref}$.`,
      `$${dev}$, d'où $f(x) = ${aff(m, p)} ${c[0] < 0 ? '-' : '+'} ${cx} + o\\left(\\frac{1}{x}\\right)$. L'asymptote est la droite ${line(m, p)} ; ${posTxt}`
    ), `y=${this.polyPlain([m, p])}`, 'Écrire l\'équation réduite sous la forme $y = mx + p$.', 'equationDroite');
  },
_L1dlInstr(form, n, k, fname = 'f(x)') {
    const ex = { 2: '(2;-1/3)', 3: '(1;-2;1/2)', 4: '(1;-2;1/2;0)' }[k];
    return `Écrire $${fname} = ${form} + o(x^${n})$ et saisir (${['a', 'b', 'c', 'd'].slice(0, k).join(' ; ')}), par exemple ${ex}.`;
  },
_L1tup(arr) {
    return `(${arr.map((x) => this._L1in(x)).join(';')})`;
  },
_L1dl(coeffs, n, v = 'x') {
    const R = this._L1Q();
    const terms = coeffs.map((c, k) => [R.s(c), k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`]).map(([c, m]) => [c, m.replace(/\^\{(\d)\}$/, '^$1')]);
    return `${this.poly(terms)} + o(${n === 1 ? v : v + '^' + n})`;
  },
_L1TAYbase(kind, a, n) {
    const R = this._L1Q();
    const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
    const out = [];
    for (let k = 0; k <= n; k++) {
      let c = R.Q(0);
      if (kind === 'exp') c = R.Q(a ** k, fact(k));
      else if (kind === 'sin') c = k % 2 === 1 ? R.Q((k % 4 === 1 ? 1 : -1) * a ** k, fact(k)) : R.Q(0);
      else if (kind === 'cos') c = k % 2 === 0 ? R.Q((k % 4 === 0 ? 1 : -1) * a ** k, fact(k)) : R.Q(0);
      else if (kind === 'ln') c = k === 0 ? R.Q(0) : R.Q((k % 2 === 1 ? 1 : -1) * a ** k, k);
      else if (kind === 'geo') c = R.Q(a ** k);
      out.push(c);
    }
    return out;
  },
_PSA_more(code, tier) {
    const g = this[`_${code}_psa`];
    const d = g ? g.call(this, tier) : null;
    if (!d || !d.f || !d.f.length || Math.random() >= d.p) return null;
    return this.randChoice(d.f).call(this, tier);
  },
_L1TAY_psa(tier) {
    return { 1: { p: 0.34, f: [this._PSA_tayPoly] }, 2: { p: 0.34, f: [this._PSA_tayQuot] }, 3: { p: 0.34, f: [this._PSA_tayPuiss] } }[tier] || null;
  },
_PSA_tayPoly() {
    const c3 = this.randNonZero(-3, 3), c2 = this.randInt(-4, 4), c1 = this.randInt(-4, 4), c0 = this.randInt(-5, 5);
    const asc = [c0, c1, c2, c3], x0 = this.randNonZero(-2, 2), k = this.randChoice([1, 2]);
    const C = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]];
    let bk = 0;
    for (let j = k; j <= 3; j++) bk += asc[j] * C[j][k] * x0 ** (j - k);
    const der = k === 1 ? [3 * c3, 2 * c2, c1] : [6 * c3, 2 * c2];
    const fk = k === 1 ? 1 : 2, dname = k === 1 ? "P'" : "P''";
    return this.makeExact('L1-TAY', 1, 'Formule de Taylor pour un polynôme', 'Appliquer la formule de Taylor aux polynômes',
      `Soit $P(x) = ${this.polyX([c3, c2, c1, c0])}$. On écrit $P(x) = \\displaystyle\\sum_{k=0}^{3} b_k (x ${this.formatSign(-x0)})^k$.\n**Calculer $b_${k}$.**`,
      String(bk),
      `D'après la formule de Taylor pour les polynômes, $b_k = \\dfrac{P^{(k)}(${x0})}{k!}$.`,
      `Tu as $${dname}(x) = ${this.polyX(der)}$ ; évalue-la en $${x0}$.`,
      `$${dname}(${x0}) = ${bk * fk}$, donc $b_${k} = \\dfrac{${bk * fk}}{${k}!} = ${bk}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_PSA_tayQuot() {
    let a, b;
    do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); } while (a === b);
    const num = this.poly([[1, ''], [a, 'x']]), den = this.poly([[1, ''], [b, 'x']]);
    return this.makeExact('L1-TAY', 2, 'Développement limité d\'un quotient', 'Développer un quotient en 0',
      `Soit $f(x) = \\dfrac{${num}}{${den}}$.\n**Déterminer le coefficient de $x^2$ dans le développement limité de $f$ à l'ordre $2$ en $0$.**`,
      String(b * b - a * b),
      'Utilise $\\dfrac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ quand $u \\to 0$, puis multiplie par le numérateur en ne gardant que les termes de degré au plus $2$.',
      `Avec $u = ${this.coefStr(b, 'x')}$ : $\\dfrac{1}{${den}} = ${this.poly([[1, ''], [-b, 'x'], [b * b, 'x^2']])} + o(x^2)$.`,
      `$f(x) = (${num})(${this.poly([[1, ''], [-b, 'x'], [b * b, 'x^2']])}) + o(x^2) = ${this.poly([[1, ''], [a - b, 'x'], [b * b - a * b, 'x^2']])} + o(x^2)$. Le coefficient de $x^2$ est $${b * b - a * b}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_PSA_tayPuiss() {
    if (Math.random() < 0.5) {
      const a = this.randNonZero(-5, 5), b = this.randInt(1, 4);
      const inner = `1 ${a < 0 ? '-' : '+'} \\frac{${Math.abs(a)}}{x}`;
      return this.makeExact('L1-TAY', 3, 'Forme indéterminée $1^{\\infty}$', 'Lever une indétermination par un équivalent',
        `On admet que $L = \\displaystyle \\lim_{x \\to +\\infty} \\left(${inner}\\right)^{${this.coefStr(b, 'x')}}$ existe et s'écrit $L = e^k$.\n**Déterminer $k$.**`,
        String(a * b),
        'Écris $u^v = e^{v \\ln u}$, puis utilise l\'équivalent $\\ln(1 + h) \\sim h$ quand $h \\to 0$.',
        `L'exposant devient $${this.coefStr(b, 'x')} \\ln\\left(${inner}\\right)$, et $\\ln\\left(${inner}\\right) \\sim ${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}$.`,
        `$${this.coefStr(b, 'x')} \\ln\\left(${inner}\\right) \\sim ${this.coefStr(b, 'x')} \\times ${a < 0 ? '\\left(-' : ''}\\frac{${Math.abs(a)}}{x}${a < 0 ? '\\right)' : ''} = ${a * b}$, donc l'exposant tend vers $${a * b}$ et $L = ${a * b === 1 ? 'e' : `e^{${a * b}}`}$ : $k = ${a * b}$.`,
        { instruction: 'Saisir k (nombre entier).' });
    }
    const a = this.randNonZero(-6, 6), b = this.randInt(1, 5);
    const base = this.poly([[1, ''], [a, 'x']]), bx = this.coefStr(b, 'x');
    return this.makeExact('L1-TAY', 3, 'Forme indéterminée $1^{\\infty}$', 'Lever une indétermination par un équivalent',
      `On admet que $L = \\displaystyle \\lim_{x \\to 0} \\left(${base}\\right)^{\\frac{1}{${bx}}}$ existe et s'écrit $L = e^k$.\n**Déterminer $k$.**`,
      this._L1in([a, b]),
      'Écris $u^v = e^{v \\ln u}$, puis utilise l\'équivalent $\\ln(1 + h) \\sim h$ quand $h \\to 0$.',
      `L'exposant devient $\\dfrac{\\ln(${base})}{${bx}}$, et $\\ln(${base}) \\sim ${this.coefStr(a, 'x')}$ en $0$.`,
      `$\\dfrac{\\ln(${base})}{${bx}} \\sim \\dfrac{${this.coefStr(a, 'x')}}{${bx}} = ${this.frac(a, b)}$, donc $L = ${a === b ? 'e' : `e^{${this.frac(a, b)}}`}$ : $k = ${this.frac(a, b)}$.`,
      { instruction: 'Saisir k, sous forme de fraction irréductible si besoin.' });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-11': ['L1-TAY']
};
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-11"] = "f181bc";
