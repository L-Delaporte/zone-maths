// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_sqrtParts(n) {
    let a = 1;
    let b = n;
    for (let k = 2; k * k <= b; k++) {
      while (b % (k * k) === 0) { b /= k * k; a *= k; }
    }
    return [a, b];
  },
_2nd_sqrtTex(n) {
    const [a, b] = this._2nd_sqrtParts(n);
    if (b === 1) return String(a);
    return (a === 1 ? '' : a) + `\\sqrt{${b}}`;
  },
gen_2A3(tier) {
    const xq = this._lyX('2A3', tier, [3, 2, 3, 0][tier - 1]);
    if (xq) return xq;
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    if (tier === 1) {
      const kind = this.randInt(0, 3);
      if (kind === 0) {
        let p = this.randInt(1, 9);
        const q = this.randInt(2, 7);
        while (this.gcd(p, q) !== 1) p = this.randInt(1, 9);
        const s = this.randChoice([1, -1]);
        const x = (s < 0 ? '-' : '') + `\\frac{${p}}{${q}}`;
        return this.makeMcq('2A3', 1, 'Image par la fonction carré',
          'Calculer le carré d\'une fraction',
          `Calculer l'image de $${x}$ par la fonction carré.`,
          `$${this.frac(p * p, q * q)}$`,
          [`$${this.frac(-p * p, q * q)}$`, `$${this.frac(p * p, q)}$`, `$${this.frac(2 * p, q)}$`, `$${this.frac(p, q * q)}$`, `$${this.frac(2 * p, 2 * q + 1)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
          'Le carré d\'un nombre est toujours positif.',
          '$\\left(\\frac{a}{b}\\right)^2 = \\frac{a^2}{b^2}$.',
          `$\\left(${x}\\right)^2 = \\frac{${p * p}}{${q * q}}$.`.replace(`\\frac{${p * p}}{${q * q}}`, this.frac(p * p, q * q))
        );
      }
      if (kind === 1) {
        const x = this.randNonZero(-5, 5);
        return this.makeMcq('2A3', 1, 'Image par la fonction cube',
          'Calculer le cube d\'un entier relatif',
          `Calculer l'image de $${x}$ par la fonction cube $x \\mapsto x^3$.`,
          `$${x ** 3}$`,
          [`$${-(x ** 3)}$`, `$${3 * x}$`, `$${x * x}$`, `$${x ** 3 + x}$`],
          'Le cube d\'un nombre a le même signe que ce nombre.',
          `$${this.paren(x)}^3 = ${this.paren(x)} \\times ${this.paren(x)} \\times ${this.paren(x)}$.`,
          `$${this.paren(x)}^3 = ${x ** 3}$.`
        );
      }
      if (kind === 2) {
        let p = this.randInt(1, 9);
        let q = this.randInt(2, 9);
        while (this.gcd(p, q) !== 1 || p === q) { p = this.randInt(1, 9); q = this.randInt(2, 9); }
        const s = this.randChoice([1, -1]);
        const x = this.frac(s * p, q);
        return this.makeMcq('2A3', 1, 'Image par la fonction inverse',
          'Calculer l\'inverse d\'un nombre',
          `Calculer l'image de $${x}$ par la fonction inverse $x \\mapsto \\frac{1}{x}$.`,
          `$${this.frac(s * q, p)}$`,
          [`$${this.frac(-s * q, p)}$`, `$${this.frac(-s * p, q)}$`, `$${this.frac(s * p * p, q * q)}$`, `$${this.frac(s * (q + 1), p)}$`, `$${this.frac(s * q, p + 1)}$`, `$${this.frac(s * q * q, p * p)}$`].filter((o) => !/^\$-?\d+\$$/.test(o) || /^\$-?\d+\$$/.test(`$${this.frac(s * q, p)}$`)),
          'L\'inverse de $\\frac{a}{b}$ est $\\frac{b}{a}$, de même signe.',
          'Ne confonds pas inverse et opposé.',
          s < 0
            ? `Diviser par $\\frac{${p}}{${q}}$ revient à multiplier par $${this.frac(q, p)}$, et l'inverse d'un nombre négatif est négatif : $1 \\div \\left(${x}\\right) = ${this.frac(s * q, p)}$.`
            : `Diviser par $\\frac{${p}}{${q}}$ revient à multiplier par $${this.frac(q, p)}$ : $1 \\div ${x} = ${this.frac(s * q, p)}$.`
        );
      }
      const r = this.randInt(2, 15);
      let k = this.randInt(2, 9);
      while (k === r) k = this.randInt(2, 9);
      return this.makeMcq('2A3', 1, 'Image par la fonction racine carrée',
        'Calculer une racine carrée exacte',
        `Calculer l'image de $${r * r * k * k}$ par la fonction racine carrée.`,
        `$${r * k}$`,
        [`$${(r * r * k * k) / 2}$`.replace(/\./, '{,}'), `$${-r * k}$`, `$${r * k + 1}$`, `$${r + k}$`],
        'Cherche le nombre positif dont le carré vaut ce nombre.',
        `$${r * r * k * k} = ${r * r} \\times ${k * k}$.`,
        `$\\sqrt{${r * r * k * k}} = \\sqrt{${r * r}} \\times \\sqrt{${k * k}} = ${r} \\times ${k} = ${r * k}$.`
      );
    }
    if (tier === 2) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const sub = this.randInt(0, 3);
        let k;
        let ans;
        let sol;
        if (sub === 0) { k = -this.randInt(1, 20); ans = 'S = \\emptyset'; sol = `Un carré est toujours positif ou nul, donc $x^2 = ${k}$ n'a pas de solution.`; }
        else if (sub === 1) { const r = this.randInt(1, 12); k = r * r; ans = `S = \\{-${r} ; ${r}\\}`; sol = `$x^2 = ${k} \\iff x = -\\sqrt{${k}}$ ou $x = \\sqrt{${k}}$, soit $x = -${r}$ ou $x = ${r}$.`; }
        else { k = this.randChoice([2, 3, 5, 6, 7, 8, 12, 18, 20, 27, 28, 32, 45, 50]); const t = this._2nd_sqrtTex(k); ans = `S = \\{-${t} ; ${t}\\}`; sol = `$x^2 = ${k} \\iff x = -\\sqrt{${k}}$ ou $x = \\sqrt{${k}}$${t !== `\\sqrt{${k}}` ? `, avec $\\sqrt{${k}} = ${t}$` : ''}.`; }
        const t = k > 0 ? this._2nd_sqrtTex(k) : this._2nd_sqrtTex(-k);
        return this._xa(sub === 1 ? [`(${-Math.sqrt(k)};${Math.sqrt(k)})`, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'] : null, '2A3', 2, 'Équation $x^2 = k$',
          'Résoudre une équation avec la fonction carré',
          `Résoudre dans $\\mathbb{R}$ l'équation $x^2 = ${k}$.`,
          `$${ans}$`,
          [`$S = \\{${t}\\}$`, `$S = \\{-${t} ; ${t}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(k, 2)}\\}$`, `$S = \\{-${this.frac(Math.abs(k), 2)} ; ${this.frac(Math.abs(k), 2)}\\}$`, `$S = \\{-${Math.abs(k)} ; ${Math.abs(k)}\\}$`],
          'Si $k > 0$, l\'équation $x^2 = k$ a deux solutions opposées ; si $k < 0$, aucune.',
          'Pense aux deux solutions, positive et négative.',
          `${sol} Donc $${ans}$.`
        );
      }
      if (kind === 1) {
        const x = this.randNonZero(-5, 5);
        const k = x ** 3;
        return this._xa([String(x)], '2A3', 2, 'Équation $x^3 = k$',
          'Résoudre une équation avec la fonction cube',
          `Résoudre dans $\\mathbb{R}$ l'équation $x^3 = ${k}$.`,
          `$S = \\{${x}\\}$`,
          [`$S = \\{-${Math.abs(x)} ; ${Math.abs(x)}\\}$`, `$S = \\{${-x}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(k, 3)}\\}$`],
          'La fonction cube est strictement croissante sur $\\mathbb{R}$ : chaque réel a un unique antécédent.',
          `Cherche le nombre dont le cube vaut $${k}$.`,
          `$${this.paren(x)}^3 = ${k}$ et la fonction cube est strictement croissante, donc l'unique solution est $${x}$ : $S = \\{${x}\\}$.`
        );
      }
      let p = this.randNonZero(-9, 9);
      let q = this.randInt(1, 9);
      while (this.gcd(p, q) !== 1) { p = this.randNonZero(-9, 9); q = this.randInt(1, 9); }
      const k = this.frac(p, q);
      return this._xa([this._xf(q, p)], '2A3', 2, 'Équation $\\frac{1}{x} = k$',
        'Résoudre une équation avec la fonction inverse',
        `Résoudre dans $\\mathbb{R}^*$ l'équation $\\dfrac{1}{x} = ${k}$.`,
        `$S = \\left\\{${this.frac(q, p)}\\right\\}$`,
        [`$S = \\left\\{${this.frac(-p, q)}\\right\\}$`, `$S = \\left\\{${this.frac(-q, p)}\\right\\}$`, '$S = \\emptyset$', `$S = \\left\\{${k}\\right\\}$`],
        'Pour tout réel $x$ non nul, $\\frac{1}{1/x} = x$ : prends l\'inverse des deux membres.',
        'Si $\\frac{1}{x} = k$ avec $k \\neq 0$, alors $x$ est l\'inverse de $k$.',
        `$\\frac{1}{x} = ${k} \\iff x = ${this.frac(q, p)}$, donc $S = \\left\\{${this.frac(q, p)}\\right\\}$.`
      );
    }
    if (tier === 3) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const r = this.randInt(1, 9);
        const k = r * r;
        const less = Math.random() < 0.5;
        const large = Math.random() < 0.5;
        const sym = less ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
        const inS = iv(large, -r, r, large);
        const outS = `${iv(false, '-\\infty', -r, large)} \\cup ${iv(large, r, '+\\infty', false)}`;
        const ans = less ? inS : outS;
        return this.makeMcq('2A3', 3, 'Inéquation avec la fonction carré',
          'Résoudre $x^2 < k$ ou $x^2 > k$ à l\'aide de la parabole',
          `Résoudre dans $\\mathbb{R}$ l'inéquation $x^2 ${sym} ${k}$.`,
          `$S = ${ans}$`,
          [`$S = ${less ? outS : inS}$`, `$S = ${less ? iv(false, '-\\infty', r, large) : iv(large, r, '+\\infty', false)}$`, `$S = ${less ? iv(large, -k, k, large) : `${iv(false, '-\\infty', -k, large)} \\cup ${iv(large, k, '+\\infty', false)}`}$`, `$S = ${less ? iv(!large, -r, r, !large) : `${iv(false, '-\\infty', -r, !large)} \\cup ${iv(!large, r, '+\\infty', false)}`}$`],
          `Trace la parabole $y = x^2$ et la droite $y = ${k}$.`,
          `$x^2 = ${k}$ pour $x = -${r}$ et $x = ${r}$.`,
          `La parabole est ${less ? 'en dessous' : 'au-dessus'} de la droite $y = ${k}$ ${less ? 'entre' : 'à l\'extérieur de'} $-${r}$ et $${r}$. Donc $S = ${ans}$.`
        );
      }
      if (kind === 1) {
        const k = this.randInt(1, 12);
        const large = Math.random() < 0.5;
        const ans = iv(true, 0, k * k, large);
        return this.makeMcq('2A3', 3, 'Inéquation avec la fonction racine carrée',
          'Résoudre $\\sqrt{x} \\le k$ en tenant compte de l\'ensemble de définition',
          `Résoudre dans $[0 ; +\\infty[$ l'inéquation $\\sqrt{x} ${large ? '\\le' : '<'} ${k}$.`,
          `$S = ${ans}$`,
          [`$S = ${iv(false, '-\\infty', k * k, large)}$`, `$S = ${iv(true, 0, k, large)}$`, `$S = ${iv(true, 0, 2 * k, large)}$`, `$S = ${iv(true, 0, k * k, !large)}$`],
          'La fonction racine carrée est strictement croissante sur $[0 ; +\\infty[$.',
          'N\'oublie pas que $x$ doit être positif ou nul.',
          `Sur $[0 ; +\\infty[$, $\\sqrt{x} ${large ? '\\le' : '<'} ${k} \\iff x ${large ? '\\le' : '<'} ${k}^2 = ${k * k}$. Donc $S = ${ans}$.`
        );
      }
      let p = this.randInt(1, 9);
      let q = this.randInt(1, 6);
      while (this.gcd(p, q) !== 1) { p = this.randInt(1, 9); q = this.randInt(1, 6); }
      const k = this.frac(p, q);
      const inv = this.frac(q, p);
      const ans = `${iv(false, '-\\infty', 0, false)} \\cup ${iv(false, inv, '+\\infty', false)}`;
      return this.makeMcq('2A3', 3, 'Inéquation avec la fonction inverse',
        'Résoudre $\\frac{1}{x} < k$ en distinguant le signe de $x$',
        `Résoudre dans $\\mathbb{R}^*$ l'inéquation $\\dfrac{1}{x} < ${k}$.`,
        `$S = ${ans}$`,
        [`$S = ${iv(false, inv, '+\\infty', false)}$`, `$S = ${iv(false, 0, inv, false)}$`, `$S = ${iv(false, '-\\infty', inv, false)}$`, `$S = ${iv(false, '-\\infty', 0, false)} \\cup ${iv(false, k, '+\\infty', false)}$`],
        'Si $x < 0$, alors $\\frac{1}{x} < 0$ : l\'inégalité est automatiquement vraie.',
        'Si $x > 0$, la fonction inverse est décroissante sur $]0 ; +\\infty[$.',
        `Pour $x < 0$ : $\\frac{1}{x} < 0 < ${k}$, toujours vrai. Pour $x > 0$ : $\\frac{1}{x} < ${k} \\iff x > ${inv}$. Donc $S = ${ans}$.`
      );
    }
    return null;
  },
_XFIGSOL: 'Saisir la ou les solutions dans l\'ordre croissant, séparées par un point-virgule (par exemple -2;3), ou le mot « aucune ».',
_figListe(xs) {
    const s = xs.map((x) => `$${x}$`);
    return s.length < 2 ? s.join('') : `${s.slice(0, -1).join(', ')} et ${s[s.length - 1]}`;
  },
_figAns(sols, mot) {
    return !sols.length ? mot : sols.length === 1 ? String(sols[0]) : `(${sols.join(';')})`;
  },
_figEns(sols) {
    return sols.length ? `$\\mathcal{S} = \\{${sols.join(' ; ')}\\}$` : '$\\mathcal{S} = \\varnothing$';
  },
_figRef(kind) {
    if (kind === 'carre') {
      return { f: (x) => x * x, tex: 'x^2', win: { xmin: -4, xmax: 4, ymin: -1, ymax: 10 },
        desc: 'Courbe en forme de U, de sommet l\'origine, passant par les points (-3 ; 9), (-2 ; 4), (-1 ; 1), (0 ; 0), (1 ; 1), (2 ; 4) et (3 ; 9).' };
    }
    if (kind === 'abs') {
      return { f: (x) => Math.abs(x), tex: '|x|', win: { xmin: -5, xmax: 5, ymin: -1, ymax: 5 },
        desc: 'Courbe en forme de V, de sommet l\'origine, passant par les points (-4 ; 4), (-2 ; 2), (0 ; 0), (2 ; 2) et (4 ; 4).' };
    }
    return { f: (x) => 1 / x, tex: '\\frac{1}{x}', win: { xmin: -4, xmax: 4, ymin: -4, ymax: 4 },
      desc: 'Courbe formée de deux branches séparées par l\'axe des ordonnées, passant par les points (-2 ; -0,5), (-1 ; -1), (1 ; 1) et (2 ; 0,5).' };
  },
_figFn(f, a, b, w, X, Y, color, dash) {
    const r = (v) => Math.round(v * 100) / 100;
    let d = '';
    let pen = false;
    const n = Math.round((b - a) * 20);
    for (let i = 0; i <= n; i++) {
      const x = a + i / 20;
      const y = f(x);
      if (!(y >= w.ymin && y <= w.ymax)) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'} ${r(X(x))} ${r(Y(y))} `;
      pen = true;
    }
    return `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="${dash ? 2 : 2.2}"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
  },
_figRefPlot(R, { a, b, win, k, dots, label }) {
    const w = win || R.win;
    const A = a === undefined ? w.xmin : a;
    const B = b === undefined ? w.xmax : b;
    return this._figPlane({ ...w, label }, (X, Y) => {
      let s = this._figFn(R.f, A, B, w, X, Y, '#2563eb');
      if (k !== undefined) s += `<line x1="${X(w.xmin)}" y1="${Y(k)}" x2="${X(w.xmax)}" y2="${Y(k)}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>`;
      (dots || []).forEach((x) => { s += `<circle cx="${X(x)}" cy="${Y(R.f(x))}" r="3.2" fill="#2563eb"/>`; });
      return s;
    });
  },
_x2A3gid(tier) {
    const kind = this.randChoice(['carre', 'abs', 'inv']);
    const R = this._figRef(kind);
    const fig = this._figRefPlot(R, { label: R.desc });
    const mode = this.randChoice(['id', 'sens', 'img']);
    if (mode === 'id') {
      const opt = { carre: '$x \\mapsto x^2$', abs: '$x \\mapsto |x|$', inv: '$x \\mapsto \\frac{1}{x}$', lin: '$x \\mapsto x$' };
      const h2 = {
        carre: 'La courbe passe par les points $(2 ; 4)$ et $(-2 ; 4)$ : quelle expression donne $4$ pour $x = 2$ comme pour $x = -2$ ?',
        abs: 'La courbe passe par les points $(3 ; 3)$ et $(-3 ; 3)$ : quelle expression donne $3$ pour $x = 3$ comme pour $x = -3$ ?',
        inv: 'La courbe passe par les points $(1 ; 1)$ et $\\left(2 ; \\frac{1}{2}\\right)$, et elle n\'a aucun point d\'abscisse $0$ : pour quelle expression $x = 0$ est-il interdit ?',
      };
      const sol = {
        carre: 'La courbe est une parabole de sommet l\'origine, symétrique par rapport à l\'axe des ordonnées, et elle passe par $(2 ; 4)$ et $(-2 ; 4)$ : c\'est la fonction carré $x \\mapsto x^2$.',
        abs: 'La courbe est formée de deux demi-droites de même origine, symétriques par rapport à l\'axe des ordonnées, et elle passe par $(3 ; 3)$ et $(-3 ; 3)$ : c\'est la fonction valeur absolue $x \\mapsto |x|$.',
        inv: 'La courbe est une hyperbole à deux branches, sans point d\'abscisse $0$, et elle passe par $(1 ; 1)$ et $\\left(2 ; \\frac{1}{2}\\right)$ : c\'est la fonction inverse $x \\mapsto \\frac{1}{x}$.',
      };
      return this._xa('keep', '2A3', tier, 'Reconnaître une courbe de référence',
        'Associer une fonction de référence à sa courbe',
        `La courbe ci-dessous représente une fonction de référence.\n${fig}Quelle est cette fonction ?`,
        opt[kind], Object.keys(opt).filter((c) => c !== kind).map((c) => opt[c]),
        'Compare la forme de la courbe à celles du cours, puis teste un ou deux points de la courbe.', h2[kind], sol[kind]);
    }
    if (mode === 'sens') {
      const up = kind !== 'inv' && Math.random() < 0.5;
      const right = kind === 'inv' ? Math.random() < 0.5 : up;
      const mot = up ? 'croissante' : 'décroissante';
      const zone = kind === 'inv' ? (right ? ']0 ; +\\infty[' : ']-\\infty ; 0[') : (up ? '[0 ; +\\infty[' : ']-\\infty ; 0]');
      const wrong = kind === 'inv' ? ['\\mathbb{R}^{*}', ']-1 ; 1[', '[-2 ; 2]'] : [up ? ']-\\infty ; 0]' : '[0 ; +\\infty[', '\\mathbb{R}', '[-1 ; 1]'];
      return this._xa('keep', '2A3', tier, 'Sens de variation lu sur une courbe de référence',
        'Lire le sens de variation d\'une fonction de référence sur sa courbe',
        `La courbe ci-dessous représente la fonction $x \\mapsto ${R.tex}$.\n${fig}Sur lequel de ces intervalles cette fonction est-elle ${mot} ?`,
        `$${zone}$`, wrong.map((w) => `$${w}$`),
        `Une fonction est ${mot} sur un intervalle si sa courbe y ${up ? 'monte' : 'descend'} quand on la parcourt de gauche à droite.`,
        kind === 'inv' ? 'La courbe est coupée en deux branches de part et d\'autre de $x = 0$ : un intervalle qui contient $0$ peut-il convenir ?' : 'Parcours la courbe de gauche à droite et repère l\'abscisse à laquelle elle change de sens.',
        kind === 'inv' ? `La fonction inverse n'est pas définie en $0$ : on étudie chaque branche séparément. Sur $${zone}$, la courbe descend quand on la parcourt de gauche à droite, donc la fonction y est décroissante. Attention : elle n'est pas décroissante sur $\\mathbb{R}^{*}$, qui n'est pas un intervalle.`
          : `La courbe descend jusqu'à l'origine, puis remonte. La fonction est donc décroissante sur $]-\\infty ; 0]$ et croissante sur $[0 ; +\\infty[$ : la bonne réponse est $${zone}$.`);
    }
    const a = kind === 'inv' ? this.randChoice([-1, 1]) : this.randNonZero(kind === 'abs' ? -4 : -3, kind === 'abs' ? 4 : 3);
    const v = R.f(a);
    const calc = kind === 'carre' ? `${a < 0 ? `(${a})` : a}^2 = ${v}` : kind === 'abs' ? `|${a}| = ${v}` : `f(${a}) = ${a < 0 ? `1 \\div (${a})` : `\\frac{1}{${a}}`} = ${v}`;
    return this.makeExact('2A3', tier, 'Lire une image sur une courbe de référence',
      'Lire graphiquement l\'image d\'un nombre par une fonction de référence',
      `La courbe ci-dessous représente la fonction $f : x \\mapsto ${R.tex}$.\n${fig}Lire graphiquement l'image de $${a}$ par $f$.`,
      String(v),
      'L\'image d\'un nombre $a$ est l\'ordonnée du point de la courbe d\'abscisse $a$.',
      `Place-toi en $x = ${a}$ sur l'axe des abscisses, va à la verticale jusqu'à la courbe, puis lis l'ordonnée.`,
      `Le point de la courbe d'abscisse $${a}$ a pour ordonnée $${v}$, donc $f(${a}) = ${v}$. Par le calcul, on retrouve $${calc}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2A3gsol(tier) {
    const kind = this.randChoice(['carre', 'abs', 'inv']);
    const R = this._figRef(kind);
    let k;
    let sols;
    let t;
    if (kind === 'inv') {
      const c = this.randChoice([[1, [1], '1'], [-1, [-1], '-1'], [0.5, [2], '\\frac{1}{2}'], [-0.5, [-2], '-\\frac{1}{2}'], [0, [], '0']]);
      [k, sols, t] = c;
    } else {
      const r = kind === 'carre' ? this.randChoice([null, 0, 1, 2, 3]) : this.randChoice([null, 0, 1, 2, 3, 4]);
      k = r === null ? -1 : kind === 'carre' ? r * r : r;
      sols = r === null ? [] : r === 0 ? [0] : [-r, r];
      t = String(k);
    }
    const eq = `${R.tex} = ${t}`;
    const fig = this._figRefPlot(R, { k, label: `${R.desc} Une droite horizontale d'équation y = ${String(k).replace('.', ',')} est tracée en pointillés.` });
    const fin = !sols.length
      ? `La droite d'équation $y = ${t}$ ne rencontre pas la courbe : l'équation n'a aucune solution, $\\mathcal{S} = \\varnothing$.`
      : sols.length === 1
        ? `La droite d'équation $y = ${t}$ rencontre la courbe en un seul point, d'abscisse $${sols[0]}$ : ${this._figEns(sols)}.`
        : `La droite d'équation $y = ${t}$ rencontre la courbe en deux points, d'abscisses ${this._figListe(sols)} : ${this._figEns(sols)}.`;
    return this.makeExact('2A3', tier, 'Résoudre graphiquement $f(x) = k$ (fonction de référence)',
      'Résoudre graphiquement une équation à l\'aide d\'une courbe de référence',
      `On a tracé ci-dessous la courbe de la fonction $x \\mapsto ${R.tex}$ et, en pointillés, la droite d'équation $y = ${t}$.\n${fig}Résoudre graphiquement dans $\\mathbb{R}$ l'équation $${eq}$.`,
      this._figAns(sols, 'aucune'),
      'Les solutions sont les abscisses des points d\'intersection de la courbe et de la droite.',
      `Repère les points où la droite d'équation $y = ${t}$ rencontre la courbe : combien y en a-t-il ?`,
      fin,
      { instruction: this._XFIGSOL });
  },
_figPos(sym) {
    return { '\\le': 'sur ou au-dessous de', '<': 'strictement au-dessous de', '\\ge': 'sur ou au-dessus de', '>': 'strictement au-dessus de' }[sym];
  },
_X2A3IV: 'Écrire l\'ensemble sous forme d\'intervalle ou de réunion d\'intervalles (symbole ∪ ou U), par exemple [-3;-1[∪]2;3].',
_x2A3gine(tier) {
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    const kind = this.randChoice(['carre', 'abs', 'inv']);
    const R = this._figRef(kind);
    const sym = this.randChoice(['\\le', '<', '\\ge', '>']);
    const strict = sym === '<' || sym === '>';
    const below = sym === '\\le' || sym === '<';
    const key = { '\\le': 'le', '<': 'lt', '\\ge': 'ge', '>': 'gt' }[sym];
    const flip = { le: 'lt', lt: 'le', ge: 'gt', gt: 'ge' }[key];
    const comp = { le: 'ge', lt: 'gt', ge: 'le', gt: 'lt' }[key];
    let all;
    let wrong;
    let dom;
    let t;
    let k;
    let r;
    let plot;
    if (kind === 'inv') {
      [k, r, t] = this.randChoice([[1, 1, '1'], [0.5, 2, '\\frac{1}{2}']]);
      dom = ']0 ; 4]';
      all = { le: iv(true, r, 4, true), lt: iv(false, r, 4, true), ge: iv(false, 0, r, true), gt: iv(false, 0, r, false) };
      wrong = [all[flip], all[comp], all[{ le: 'gt', lt: 'ge', ge: 'lt', gt: 'le' }[key]]];
      plot = { a: 0, b: 4, win: { xmin: -1, xmax: 5, ymin: -1, ymax: 5 }, dots: [4] };
    } else {
      const D = kind === 'carre' ? 3 : 5;
      r = kind === 'carre' ? this.randInt(1, 2) : this.randInt(1, 4);
      k = kind === 'carre' ? r * r : r;
      t = String(k);
      dom = `[-${D} ; ${D}]`;
      const out = (lc, rc) => `${iv(true, -D, -r, lc)} \\cup ${iv(rc, r, D, true)}`;
      all = { le: iv(true, -r, r, true), lt: iv(false, -r, r, false), ge: out(true, true), gt: out(false, false) };
      wrong = [all[flip], all[comp], below ? iv(!strict, 0, r, !strict) : iv(!strict, r, D, true)];
      plot = { a: -D, b: D, dots: [-D, D], win: kind === 'abs' ? { xmin: -6, xmax: 6, ymin: -1, ymax: 6 } : undefined };
    }
    const pos = this._figPos(sym);
    const cuts = kind === 'inv' ? `au point d'abscisse $${r}$` : `aux points d'abscisses $${-r}$ et $${r}$`;
    const fig = this._figRefPlot(R, { ...plot, k, label: `${R.desc} La courbe est tracée sur l'intervalle ${dom}. Une droite horizontale d'équation y = ${String(k).replace('.', ',')} est tracée en pointillés.` });
    return this._xa([this._xIv(`$${all[key]}$`), this._X2A3IV, null, 'intervalle'], '2A3', tier, 'Résoudre graphiquement une inéquation $f(x) \\le k$',
      'Résoudre graphiquement une inéquation à l\'aide d\'une courbe de référence',
      `On a tracé ci-dessous la courbe de la fonction $x \\mapsto ${R.tex}$ sur l'intervalle $${dom}$ et, en pointillés, la droite d'équation $y = ${t}$.\n${fig}Par lecture graphique, quel est l'ensemble des solutions sur $${dom}$ de l'inéquation $${R.tex} ${sym} ${t}$ ?`,
      `$${all[key]}$`, wrong.map((w) => `$${w}$`),
      `On cherche les abscisses des points de la courbe situés ${pos} la droite.`,
      kind === 'inv' ? `La droite rencontre la courbe ${cuts}. De quel côté de cette abscisse la courbe est-elle ${below ? 'au-dessous' : 'au-dessus'} de la droite ?` : `La droite rencontre la courbe ${cuts}. Entre ces deux abscisses, la courbe est-elle au-dessus ou au-dessous de la droite ?`,
      `La droite rencontre la courbe ${cuts}. Les points de la courbe situés ${pos} la droite ont pour abscisses les nombres de $${all[key]}$. ${strict ? 'L\'inégalité est stricte : les abscisses des points d\'intersection sont exclues.' : 'L\'inégalité est large : les abscisses des points d\'intersection sont incluses.'} Donc $\\mathcal{S} = ${all[key]}$.`);
  },
_x2A3gfg(tier) {
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    const asIne = Math.random() < 0.5;
    const L = asIne ? 2 : 3;
    const a = this.randInt(-L, L - 2);
    const b = this.randInt(a + 2, L);
    const m = a + b;
    const p = -a * b;
    const tex = this.poly([[m, 'x'], [p, '']]);
    const R = this._figRef('carre');
    const lo = asIne ? -3 : -4;
    const hi = asIne ? 3 : 4;
    const label = `Parabole d'équation y = x² et droite passant par les points (${a} ; ${a * a}) et (${b} ; ${b * b}).`;
    const fig = this._figPlane({ ...R.win, label }, (X, Y) => this._figFn(R.f, lo, hi, R.win, X, Y, '#2563eb') + this._figFn((x) => m * x + p, lo, hi, R.win, X, Y, '#dc2626', true));
    const pts = `aux points d'abscisses $${a}$ et $${b}$`;
    const intro = `On a tracé ci-dessous${asIne ? ', sur l\'intervalle $[-3 ; 3]$,' : ''} la parabole d'équation $y = x^2$ et, en pointillés, la droite d'équation $y = ${tex}$.\n${fig}`;
    if (!asIne) {
      return this.makeExact('2A3', tier, 'Résoudre graphiquement $x^2 = mx + p$',
        'Résoudre graphiquement une équation avec une parabole et une droite',
        `${intro}Résoudre graphiquement l'équation $x^2 = ${tex}$.`,
        `(${a};${b})`,
        'Les solutions sont les abscisses des points d\'intersection de la parabole et de la droite.',
        'Repère les deux points communs à la parabole et à la droite, puis descends jusqu\'à l\'axe des abscisses.',
        `La parabole et la droite se coupent ${pts}, c'est-à-dire aux points $(${a} ; ${a * a})$ et $(${b} ; ${b * b})$ : $\\mathcal{S} = \\{${a} ; ${b}\\}$.`,
        { instruction: this._XFIGSOL });
    }
    const sym = this.randChoice(['\\le', '<', '\\ge', '>']);
    const key = { '\\le': 'le', '<': 'lt', '\\ge': 'ge', '>': 'gt' }[sym];
    const strict = sym === '<' || sym === '>';
    const out = (lc, rc) => `${iv(true, -3, a, lc)} \\cup ${iv(rc, b, 3, true)}`;
    const all = { le: iv(true, a, b, true), lt: iv(false, a, b, false), ge: out(true, true), gt: out(false, false) };
    const third = { le: iv(true, -3, b, true), lt: iv(false, a, 3, true), ge: iv(true, b, 3, true), gt: iv(false, b, 3, true) };
    const wrong = [all[{ le: 'lt', lt: 'le', ge: 'gt', gt: 'ge' }[key]], all[{ le: 'ge', lt: 'gt', ge: 'le', gt: 'lt' }[key]], third[key]];
    const pos = this._figPos(sym);
    return this._xa([this._xIv(`$${all[key]}$`), this._X2A3IV, null, 'intervalle'], '2A3', tier, 'Résoudre graphiquement $x^2 \\le mx + p$',
      'Résoudre graphiquement une inéquation avec une parabole et une droite',
      `${intro}Par lecture graphique, quel est l'ensemble des solutions sur $[-3 ; 3]$ de l'inéquation $x^2 ${sym} ${tex}$ ?`,
      `$${all[key]}$`, wrong.map((w) => `$${w}$`),
      `On cherche les abscisses des points de la parabole situés ${pos} la droite.`,
      `La parabole et la droite se coupent ${pts}. Entre ces deux abscisses, laquelle des deux est au-dessus de l'autre ?`,
      `La parabole et la droite se coupent ${pts}. Entre ces deux abscisses, la parabole est au-dessous de la droite ; en dehors, elle est au-dessus. Les points de la parabole situés ${pos} la droite ont pour abscisses les nombres de $${all[key]}$. ${strict ? 'L\'inégalité est stricte : les abscisses des points d\'intersection sont exclues.' : 'L\'inégalité est large : les abscisses des points d\'intersection sont incluses.'} Donc $\\mathcal{S} = ${all[key]}$.`);
  },
_x2A3sq(tier) {
    const a = this.randNonZero(-6, 6);
    const r = this.randInt(1, 8);
    const lin = this.poly([[1, 'x'], [-a, '']]);
    if (tier <= 3) {
      return this.makeExact('2A3', tier, 'Équation $(x - a)^2 = k$',
        'Résoudre une équation avec la fonction carré',
        `Résoudre dans $\\mathbb{R}$ l'équation $(${lin})^2 = ${r * r}$.`,
        `(${a - r};${a + r})`,
        'L\'équation $X^2 = k$ (avec $k > 0$) a deux solutions : $X = -\\sqrt{k}$ et $X = \\sqrt{k}$.',
        `Pose $X = ${lin}$ et résous $X^2 = ${r * r}$.`,
        `$(${lin})^2 = ${r * r} \\iff ${lin} = -${r}$ ou $${lin} = ${r}$, soit $x = ${a - r}$ ou $x = ${a + r}$.`,
        { instruction: 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).' });
    }
    const less = Math.random() < 0.5;
    const large = Math.random() < 0.5;
    const sym = less ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
    const S = less ? this._2nd_iv(large, a - r, a + r, large) : `${this._2nd_iv(false, '-\\infty', a - r, large)} \\cup ${this._2nd_iv(large, a + r, '+\\infty', false)}`;
    return this.makeExact('2A3', 4, 'Inéquation $(x - a)^2 \\le k$',
      'Résoudre une inéquation avec la fonction carré',
      `L'ensemble des solutions de l'inéquation $(${lin})^2 ${sym} ${r * r}$ est ${less ? 'un intervalle' : 'la réunion de deux intervalles'} dont les bornes finies sont $m < M$. Saisir $(m ; M)$.`,
      `(${a - r};${a + r})`,
      `Pose $X = ${lin}$ : résous d'abord $X^2 ${sym} ${r * r}$ avec la parabole $y = X^2$.`,
      `$X^2 ${sym} ${r * r}$ équivaut à ${less ? `$-${r} ${large ? '\\le' : '<'} X ${large ? '\\le' : '<'} ${r}$` : `$X ${large ? '\\le' : '<'} -${r}$ ou $X ${large ? '\\ge' : '>'} ${r}$`}.`,
      `On revient à $x = X ${this.formatSign(a)}$ : $S = ${S}$. Les bornes sont $${a - r}$ et $${a + r}$.`,
      { instruction: 'Saisir (m ; M), par exemple (-3;5).' });
  },
_x2A3sqrt() {
    const a = this.randNonZero(-5, 5);
    const k = this.randInt(1, 7);
    const b = this.randInt(-9, 9);
    const lin = this.poly([[a, 'x'], [b, '']]);
    return this.makeExact('2A3', 4, 'Équation $\\sqrt{ax + b} = k$',
      'Résoudre une équation avec la fonction racine carrée',
      `Résoudre l'équation $\\sqrt{${lin}} = ${k}$.`,
      this._xf(k * k - b, a),
      'Pour $k \\ge 0$ : $\\sqrt{X} = k \\iff X = k^2$.',
      `Résous $${lin} = ${k * k}$.`,
      `Comme $${k} \\ge 0$ : $${this._iffChain(`\\sqrt{${lin}} = ${k}`, `${lin} = ${k * k}`, `${this.coefStr(a, 'x')} = ${k * k - b}`, `x = ${this.frac(k * k - b, a)}`)}$. (Pour cette valeur, $${lin} = ${k * k} \\ge 0$.)`);
  },
_x2A3abs(tier) {
    if (tier <= 2) {
      const a = this.randNonZero(-15, 15);
      const b = this.randNonZero(-15, 15);
      return this.makeExact('2A3', tier, 'Fonction valeur absolue',
        'Connaître la fonction valeur absolue',
        `Soit $f$ la fonction valeur absolue : $f(x) = |x|$. Calculer $f(${a}) - f(${b})$.`,
        String(Math.abs(a) - Math.abs(b)),
        '$|x| = x$ si $x \\ge 0$ et $|x| = -x$ si $x < 0$.',
        'Calcule séparément chaque image : elles sont positives ou nulles.',
        `$f(${a}) = |${a}| = ${Math.abs(a)}$ et $f(${b}) = |${b}| = ${Math.abs(b)}$, donc $f(${a}) - f(${b}) = ${Math.abs(a)} - ${Math.abs(b)} = ${Math.abs(a) - Math.abs(b)}$.`);
    }
    if (tier === 3) {
      const k = this.randInt(1, 12);
      const large = Math.random() < 0.5;
      return this.makeExact('2A3', 3, 'Inéquation avec la fonction valeur absolue',
        'Résoudre $|x| \\le k$ à l\'aide de la courbe de la fonction valeur absolue',
        `L'ensemble des solutions de l'inéquation $|x| ${large ? '\\le' : '<'} ${k}$ est un intervalle de bornes $m < M$. Saisir $(m ; M)$.`,
        `(${-k};${k})`,
        'La courbe de $x \\mapsto |x|$ est formée de deux demi-droites symétriques par rapport à l\'axe des ordonnées.',
        `$|x|$ est la distance de $x$ à $0$ : cherche les réels à distance ${large ? 'au plus' : 'strictement inférieure à'} ${k} de $0$.`,
        `$|x| ${large ? '\\le' : '<'} ${k} \\iff -${k} ${large ? '\\le' : '<'} x ${large ? '\\le' : '<'} ${k}$ : $S = ${this._2nd_iv(large, -k, k, large)}$, bornes $-${k}$ et $${k}$.`,
        { instruction: 'Saisir (m ; M), par exemple (-4;4).' });
    }
    const c = this.randNonZero(-5, 5);
    const k = this.randInt(-6, 6);
    const d1 = this.randInt(1, 7);
    let d2 = this.randInt(1, 7);
    if (d2 === d1) d2 = d1 === 7 ? 1 : d1 + 1;
    const a = c - d1;
    const b = c + d2;
    const D = Math.max(d1, d2);
    const m = k;
    const M = k + D;
    const fx = `|x ${this.formatSign(-c)}|${k ? ` ${this.formatSign(k)}` : ''}`;
    const plusK = k ? ` ${this.formatSign(k)}` : '';
    return this.makeExact('2A3', 4, 'Extremums d\'une fonction avec valeur absolue',
      'Utiliser la valeur absolue comme distance pour trouver des extremums',
      `Soit $f(x) = ${fx}$ sur l'intervalle $[${a} ; ${b}]$. Donner le minimum $m$ et le maximum $M$ de $f$ sur cet intervalle : saisir $(m ; M)$.`,
      `(${m};${M})`,
      `$|x ${this.formatSign(-c)}|$ est la distance entre $x$ et $${c}$ : elle est la plus petite quand $x = ${c}$.`,
      `Pour le maximum, compare les distances de $${c}$ aux deux bornes $${a}$ et $${b}$.`,
      `$${c}$ appartient à $[${a} ; ${b}]$ : le minimum est $f(${c}) = ${k ? `0${plusK} = ${m}` : '0'}$. La plus grande distance de $x$ à $${c}$ est atteinte en $x = ${d1 > d2 ? a : b}$ et vaut $${D}$, donc le maximum est $${k ? `${D}${plusK} = ${M}` : `f(${d1 > d2 ? a : b}) = ${M}`}$.`,
      { instruction: 'Saisir (m ; M), par exemple (-2;7).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2A3': { 1: ['_x2A3abs', '_x2A3gid', '_x2A3gsol'], 2: ['_x2A3gine', '_x2A3gfg'], 3: ['_x2A3sq', '_x2A3abs'], 4: ['_x2A3sqrt', '_x2A3sq', '_x2A3abs'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2A3() {
      const r = rnd(2, 9), b = rnd(1, 9);
      if (Math.random() < 0.5) {
        return {
          type: 'equivalence', sujet: 'inéquation avec un carré', intro: `${nom()} résout l'inéquation $x^2 + ${b} \\leqslant ${r * r + b}$.`, fausse: 3, v: { xs: essais(r, -r) },
          lignes: [`$x^2 + ${b} \\leqslant ${r * r + b}$`, `$x^2 \\leqslant ${r * r}$`, `$x \\leqslant ${r}$`],
          pourquoi: `$-${r + 1}$ est inférieur à $${r}$, mais son carré dépasse $${r * r}$ : la fonction carré n'est pas croissante sur $\\mathbb{R}$.`,
          correction: `L'ensemble des solutions est $[-${r} ; ${r}]$.`,
          demande: 'L\'ensemble des solutions est un intervalle $[\\alpha ; ' + r + ']$. Combien vaut $\\alpha$ ?', reponse: -r, cible: String(-r),
          indice: 'Trace la parabole et la droite horizontale.', indice2: 'Teste un nombre négatif très éloigné de $0$.'
        };
      }
      const p = rnd(2, 5), q = p + rnd(1, 5);
      return {
        type: 'relations', sujet: 'comparer des inverses', intro: `${nom()} compare $A = ${fr(1, p)} + 1$ et $B = ${fr(1, q)} + 1$.`, fausse: 2, v: { A: 1 / p + 1, B: 1 / q + 1 },
        lignes: [`$0 < ${p} < ${q}$`, `$${fr(1, p)} < ${fr(1, q)}$`, '$A < B$'],
        pourquoi: 'La fonction inverse est **décroissante** sur $]0 ; +\\infty[$ : l\'ordre s\'inverse.',
        correction: `$${fr(1, p)} > ${fr(1, q)}$, donc $A > B$.`,
        indice: 'Compare une part de gâteau partagé en $' + p + '$ et une part de gâteau partagé en $' + q + '$.', indice2: 'Quel est le sens de variation de la fonction inverse ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2A3"] = "bd01ca";
