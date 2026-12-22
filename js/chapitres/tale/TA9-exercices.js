// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xpi(k) {
    const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
    if (!m) return null;
    if (m[2] === '0') return '0';
    return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
  },
_TA9_pi(p, q) {
    if (p === 0) return '0';
    const g = this.gcd(p, q);
    p /= g; q /= g;
    if (q < 0) { p = -p; q = -q; }
    const sg = p < 0 ? '-' : '';
    const nu = Math.abs(p) === 1 ? '\\pi' : `${Math.abs(p)}\\pi`;
    return q === 1 ? sg + nu : `${sg}\\frac{${nu}}{${q}}`;
  },
_TA9_vals(withOnes = true) {
    const v = [['0', 0], ['\\frac{1}{2}', 0.5], ['-\\frac{1}{2}', -0.5], ['\\frac{\\sqrt{2}}{2}', Math.SQRT2 / 2], ['-\\frac{\\sqrt{2}}{2}', -Math.SQRT2 / 2],
      ['\\frac{\\sqrt{3}}{2}', Math.sqrt(3) / 2], ['-\\frac{\\sqrt{3}}{2}', -Math.sqrt(3) / 2]];
    return withOnes ? v.concat([['1', 1], ['-1', -1]]) : v;
  },
_TA9_ivs() {
    return [
      { tex: '[0 ; 2\\pi[', lo: 0, hi: 24, lc: true, rc: false },
      { tex: ']-\\pi ; \\pi]', lo: -12, hi: 12, lc: false, rc: true },
      { tex: '[0 ; \\pi]', lo: 0, hi: 12, lc: true, rc: true },
      { tex: '\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', lo: -6, hi: 6, lc: true, rc: true },
      { tex: '[-\\pi ; 0]', lo: -12, hi: 0, lc: true, rc: true },
      { tex: '[\\pi ; 3\\pi]', lo: 12, hi: 36, lc: true, rc: true },
      { tex: '[0 ; 2\\pi]', lo: 0, hi: 24, lc: true, rc: true }
    ];
  },
_TA9_solve(fn, v, I) {
    const out = [];
    for (let k = I.lo; k <= I.hi; k++) {
      if ((k === I.lo && !I.lc) || (k === I.hi && !I.rc)) continue;
      if (Math.abs(fn(k * Math.PI / 12) - v) < 1e-9) out.push(k);
    }
    return out;
  },
_TA9_set(ks, nom = 'S') {
    return ks.length ? `${nom} = \\left\\{${ks.map((k) => this._TA9_pi(k, 12)).join(' ; ')}\\right\\}` : `${nom} = \\emptyset`;
  },
_TA9_ineq(pred, g, I) {
    const bps = [I.lo];
    for (let k = I.lo + 1; k < I.hi; k++) if (Math.abs(g(k * Math.PI / 12)) < 1e-9) bps.push(k);
    bps.push(I.hi);
    const X = (k) => k * Math.PI / 12;
    const inc = (k) => !((k === I.lo && !I.lc) || (k === I.hi && !I.rc)) && pred(X(k));
    const pieces = [];
    let cur = null;
    for (let i = 0; i + 1 < bps.length; i++) {
      const a = bps[i]; const b = bps[i + 1];
      const on = pred(X((a + b) / 2));
      if (on) {
        if (cur && cur.b === a && inc(a)) cur.b = b;
        else { if (cur) pieces.push(cur); cur = { a, b }; }
      } else if (cur) { pieces.push(cur); cur = null; }
    }
    if (cur) pieces.push(cur);
    if (!pieces.length) return 'S = \\emptyset';
    return 'S = ' + pieces.map((p) => `${inc(p.a) ? '[' : ']'}${this._TA9_pi(p.a, 12)} ; ${this._TA9_pi(p.b, 12)}${inc(p.b) ? ']' : '['}`).join(' \\cup ');
  },
gen_TA9(tier) {
    const xq = this._lyX('TA9', tier, 3); if (xq) return xq;
    const T = 'TA9';
    const L = (a, b) => this.poly([[a, 'x'], [b, '']]);
    const K = (c, e) => (c === 1 ? e : c === -1 ? `-${e}` : `${c}${e}`);
    const F = (s) => `$f'(x) = ${s}$`;
    const sin = Math.sin; const cos = Math.cos;
    if (tier === 1) {
      const r = Math.random();
      if (r < 0.5) {
        const b = this.randInt(-5, 5); const a = b === 0 ? this.randInt(1, 5) : this.randNonZero(-5, 5); const k = this.randChoice([1, 1, 2, 3, -1, -2, 4]);
        const arg = L(a, b);
        const isSin = Math.random() < 0.5;
        const S = `\\sin(${arg})`; const Cs = `\\cos(${arg})`;
        const f = K(k, isSin ? S : Cs);
        const ans = isSin ? K(k * a, Cs) : K(-k * a, S);
        return this._Tx(this.makeMcq(T, 1, `Dérivée de $${isSin ? '\\sin' : '\\cos'}(ax + b)$`, 'Dériver $x \\mapsto \\sin(ax + b)$ et $x \\mapsto \\cos(ax + b)$',
          `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          F(ans),
          isSin ? [F(K(-k * a, Cs)), F(K(k, Cs)), F(K(k * a, S)), F(K(-k, Cs)), F(K(k * a, `\\cos(${a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`})`)), F(K(-k * a, S))]
            : [F(K(k * a, S)), F(K(-k, S)), F(K(-k * a, Cs)), F(K(k, S)), F(K(-k * a, `\\sin(${a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`})`)), F(K(k * a, Cs))],
          '$\\sin\' = \\cos$, $\\cos\' = -\\sin$, et la dérivée de $x \\mapsto \\varphi(ax + b)$ est $x \\mapsto a\\,\\varphi\'(ax + b)$.',
          `Ici la fonction intérieure $${arg}$ a pour dérivée $${a}$.`,
          `$f'(x) = ${k === 1 ? '' : `${this.paren(k)} \\times `}${this.paren(a)} \\times ${isSin ? Cs : `(-${S})`} = ${ans}$.`),
          isSin ? [0, k * a] : [-k * a, 0], `On écrit $f'(x) = \\alpha\\sin(${arg}) + \\beta\\cos(${arg})$ : saisir (α ; β).`);
      }
      if (r < 0.75) {
        const a = this.randInt(2, 6); const b = this.randInt(-4, 4); const k = this.randChoice([1, 2, 3, -1, 5]);
        const isSin = Math.random() < 0.5;
        const f = K(k, `\\${isSin ? 'sin' : 'cos'}(${L(a, b)})`);
        const A = (p, q) => `$T = ${this._TA9_pi(p, q)}$`;
        return this._Tx(this.makeMcq(T, 1, 'Période d\'une fonction trigonométrique', 'Déterminer la période de $x \\mapsto \\sin(ax + b)$',
          `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Quelle est la plus petite période $T > 0$ de la fonction $f$ ?`,
          A(2, a),
          [A(1, a), A(2, 1), A(2 * a, 1), A(4, a), A(a, 2)],
          '$\\sin$ et $\\cos$ sont $2\\pi$-périodiques.',
          `$f(x + T) = f(x)$ pour tout $x$ dès que $${a}T$ est un multiple de $2\\pi$.`,
          `Pour tout réel $x$, $${a}\\left(x + \\frac{2\\pi}{${a}}\\right)${b === 0 ? '' : ` ${this.formatSign(b)}`} = ${L(a, b)} + 2\\pi$, donc $f\\left(x + \\frac{2\\pi}{${a}}\\right) = f(x)$. La plus petite période est $T = ${this._TA9_pi(2, a)}$.`),
          this._Tq(2, a), 'On écrit $T = k\\pi$ : saisir $k$ (entier ou fraction).');
      }
      const fam = this.randChoice([['x\\sin(x)', 0], ['x\\cos(x)', 1], ['x^2\\cos(x)', 0], ['x^2\\sin(x)', 1], ['\\sin(x)\\cos(x)', 1], ['\\cos(x) + x^2', 0],
        ['\\sin(x) + x', 1], ['\\sin(x) + \\cos(x)', 2], ['x + \\cos(x)', 2], ['\\cos(2x) - 3', 0], ['\\sin(3x)', 1], ['x^3\\cos(x)', 1], ['\\cos(x - 1)', 2], ['x\\sin(x) + 1', 0], ['\\sin(x) - 2', 2]]);
      const k = this.randChoice([1, 2, 3, 5, -1, -4]);
      const f = K(k, fam[0]);
      const labs = ['La fonction $f$ est paire', 'La fonction $f$ est impaire', 'La fonction $f$ n\'est ni paire ni impaire', 'La fonction $f$ est à la fois paire et impaire'];
      return this.makeMcq(T, 1, 'Parité et fonctions trigonométriques', 'Utiliser la parité de $\\sin$ et $\\cos$',
        `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Que peut-on dire de la parité de $f$ ?`,
        labs[fam[1]], labs.filter((_, i) => i !== fam[1]),
        '$\\cos(-x) = \\cos(x)$ (cosinus est paire) et $\\sin(-x) = -\\sin(x)$ (sinus est impaire).',
        'Calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$.',
        fam[1] === 0 ? 'Pour tout réel $x$, on vérifie que $f(-x) = f(x)$ : $f$ est paire (sa courbe est symétrique par rapport à l\'axe des ordonnées).'
          : fam[1] === 1 ? 'Pour tout réel $x$, on vérifie que $f(-x) = -f(x)$ : $f$ est impaire (sa courbe est symétrique par rapport à l\'origine).'
            : 'On trouve un réel $x$ (par exemple $x = \\frac{\\pi}{2}$ ou $x = 1$) tel que $f(-x) \\neq f(x)$ et $f(-x) \\neq -f(x)$ : $f$ n\'est ni paire ni impaire.');
    }
    if (tier === 2) {
      if (Math.random() < 0.4) {
        const a = this.randNonZero(-4, 4); const b = this.randInt(-5, 5);
        const u = L(a, b); const isSin = Math.random() < 0.5;
        const S = '\\sin(x)'; const Cs = '\\cos(x)';
        const prod = (c, e) => (u === 'x' ? `x${e}` : u === '-x' ? `-x${e}` : `(${u})${e}`);
        const f = prod(1, isSin ? S : Cs);
        const cl = (t) => t.replace('+ -', '- ').replace('- -', '+ ');
        const ans = isSin ? `${K(a, S)} + ${prod(1, Cs)}` : `${K(a, Cs)} - ${prod(1, S)}`;
        const w1 = isSin ? `${K(a, S)} - ${prod(1, Cs)}` : `${K(a, Cs)} + ${prod(1, S)}`;
        const w2 = isSin ? K(a, Cs) : K(-a, S);
        const w3 = isSin ? `${K(a, Cs)} + ${prod(1, S)}` : `${K(-a, S)} + ${prod(1, Cs)}`;
        const w4 = isSin ? prod(1, Cs) : (prod(1, S).startsWith('-') ? prod(1, S).slice(1) : `-${prod(1, S)}`);
        return this._Tx(this.makeMcq(T, 2, 'Dérivée d\'un produit avec sinus ou cosinus', 'Dériver $u \\times \\sin$ ou $u \\times \\cos$',
          `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
          cl(F(ans)), [F(w1), F(w2), F(w3), F(w4)].map(cl),
          'Utilise $(uv)\' = u\'v + uv\'$.',
          `Ici $u(x) = ${u}$, $u'(x) = ${a}$ et $v(x) = ${isSin ? S : Cs}$, $v'(x) = ${isSin ? Cs : `-${S}`}$.`,
          `$f'(x) = ${a} \\times ${isSin ? S : Cs} + ${u === 'x' ? 'x' : `(${u})`} \\times ${isSin ? Cs : `(-${S})`} = ${cl(ans)}$.`),
          isSin ? [0, a, a, b] : [-a, -b, 0, a], 'On écrit $f\'(x) = (\\alpha x + \\beta)\\sin(x) + (\\gamma x + \\delta)\\cos(x)$ : saisir (α ; β ; γ ; δ).');
      }
      const isSin = Math.random() < 0.5;
      const fn = isSin ? sin : cos;
      const [vt, v] = this.randChoice(this._TA9_vals());
      const I = this._TA9_ivs()[0];
      const sol = this._TA9_solve(fn, v, I);
      const wrongs = [this._TA9_set(this._TA9_solve(fn, -v, I)), this._TA9_set(this._TA9_solve(isSin ? cos : sin, v, I)), this._TA9_set(sol.slice(0, 1)),
        this._TA9_set(sol.map((k) => -k).sort((x, y) => x - y)), this._TA9_set(this._TA9_solve(fn, v, { lo: -12, hi: 12, lc: false, rc: true }))].map((s) => `$${s}$`);
      return this._Tx(this.makeMcq(T, 2, `Équation $\\${isSin ? 'sin' : 'cos'}(x) = a$ sur $[0 ; 2\\pi[$`, 'Résoudre une équation trigonométrique sur un intervalle',
        `Résoudre dans l'intervalle $I = ${I.tex}$ l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$.`,
        `$${this._TA9_set(sol)}$`, wrongs,
        `Repère sur le cercle trigonométrique les points ${isSin ? 'd\'ordonnée' : 'd\'abscisse'} $${vt}$.`,
        isSin ? 'Si $\\alpha$ est solution, $\\pi - \\alpha$ l\'est aussi (à $2\\pi$ près).' : 'Si $\\alpha$ est solution, $-\\alpha$ l\'est aussi (à $2\\pi$ près).',
        sol.length ? `Les solutions dans $I$ sont les réels de $I$ associés aux points du cercle ${isSin ? 'd\'ordonnée' : 'd\'abscisse'} $${vt}$ : $${this._TA9_set(sol)}$.` : `Aucun réel de $I$ ne convient : $S = \\emptyset$.`),
        ...this._TA9_exact(sol));
    }
    if (tier === 3) {
      const r = Math.random();
      if (r < 0.4) {
        const isSin = Math.random() < 0.5;
        const fn = isSin ? sin : cos;
        const [vt, v] = this.randChoice(this._TA9_vals());
        const ivs = this._TA9_ivs();
        const I = this.randChoice(ivs.slice(1, 6));
        const sol = this._TA9_solve(fn, v, I);
        const wrongs = [this._TA9_set(this._TA9_solve(fn, v, ivs[0])), this._TA9_set(this._TA9_solve(fn, -v, I)), this._TA9_set(this._TA9_solve(isSin ? cos : sin, v, I)),
          this._TA9_set(sol.slice(0, 1)), this._TA9_set(sol.map((k) => -k).sort((x, y) => x - y)), this._TA9_set(this._TA9_solve(fn, v, { lo: I.lo - 12, hi: I.hi + 12, lc: true, rc: true }))]
          .filter((s) => s !== this._TA9_set(sol)).map((s) => `$${s}$`);
        return this._Tx(this.makeMcq(T, 3, `Équation $\\${isSin ? 'sin' : 'cos'}(x) = a$ sur un intervalle`, 'Résoudre une équation trigonométrique sur un intervalle donné',
          `Résoudre dans l'intervalle $I = ${I.tex}$ l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$.`,
          `$${this._TA9_set(sol)}$`, wrongs,
          'Commence par les solutions dans $[0 ; 2\\pi[$, puis ajoute ou retire des multiples de $2\\pi$ pour revenir dans $I$.',
          `Attention aux bornes de $I = ${I.tex}$.`,
          sol.length ? `On cherche les réels de $I$ dont l'image sur le cercle trigonométrique a ${isSin ? 'pour ordonnée' : 'pour abscisse'} $${vt}$ ; en tenant compte de la $2\\pi$-périodicité et des bornes : $${this._TA9_set(sol)}$.`
            : `Les solutions de l'équation sont, à $2\\pi$ près, en dehors de $I = ${I.tex}$ : $S = \\emptyset$.`),
          ...this._TA9_exact(sol));
      }
      if (r < 0.65) {
        const a = this.randNonZero(-7, 7); const b = this.randInt(1, 6);
        const num = `\\sin(${this.coefStr(a, 'x')})`;
        const A = (p, q) => `$\\ell = ${this.frac(p, q).replace('\\frac', '\\dfrac')}$`;
        return this.makeMcq(T, 3, 'Pour aller plus loin : limite de référence $\\frac{\\sin(x)}{x}$', 'Utiliser $\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1$',
          `**Pour aller plus loin** (cette limite n'est pas un attendu du programme). Déterminer $\\ell = \\lim_{x \\to 0} \\frac{${num}}{${this.coefStr(b, 'x')}}$.`,
          A(a, b),
          [A(b, a), A(1, b), A(0, 1), A(a * b, 1), A(-a, b), A(a, 1)],
          '$\\lim\\limits_{X \\to 0} \\frac{\\sin(X)}{X} = 1$ (c\'est le nombre dérivé de $\\sin$ en $0$).',
          `Fais apparaître $\\frac{\\sin(X)}{X}$ avec $X = ${this.coefStr(a, 'x')}$ : multiplie et divise par $${a}$.`,
          `Pour $x \\neq 0$, $\\frac{${num}}{${this.coefStr(b, 'x')}} = ${this.frac(a, b)} \\times \\frac{\\sin(X)}{X}$ avec $X = ${this.coefStr(a, 'x')}$ qui tend vers $0$. Donc $\\ell = ${this.frac(a, b)} \\times 1 = ${this.frac(a, b)}$.`.replace(/1 \\times \\frac/, '\\frac').replace(/= 1 \\times 1 = 1\$/, '= 1$'));
      }
      const kind = this.randInt(0, 3);
      const k = this.randChoice([1, 2, 3, -1, -2]); const c = this.randInt(2, 5);
      let f; let ans; let ws; let h; let lam; let form;
      if (kind === 0) {
        const e = `e^{${K(k, '\\sin(x)')}}`;
        f = e; lam = k; form = `\\lambda\\cos(x)${e}`; ans = `${K(k, '\\cos(x)')}${e}`; ws = [`\\cos(x)${e}`, `${K(-k, '\\cos(x)')}${e}`, `${K(k, '\\sin(x)')}${e}`, `e^{${K(k, '\\cos(x)')}}`]; h = '$(e^u)\' = u\'e^u$ avec $u(x) = ' + K(k, '\\sin(x)') + '$.';
      } else if (kind === 1) {
        const kx = this.coefStr(k, 'x^2');
        f = `\\cos(${kx})`; lam = -2 * k; form = `\\lambda x\\sin(${kx})`; ans = `${this.coefStr(-2 * k, 'x')}\\sin(${kx})`; ws = [`-\\sin(${kx})`, `${this.coefStr(2 * k, 'x')}\\sin(${kx})`, `${this.coefStr(-2 * k, 'x')}\\cos(${kx})`, `${this.coefStr(-k, 'x')}\\sin(${kx})`]; h = '$(\\cos(u))\' = -u\'\\sin(u)$.';
      } else if (kind === 2) {
        f = `\\ln(${c} + \\cos(x))`; lam = -1; form = `\\frac{\\lambda\\sin(x)}{${c} + \\cos(x)}`; ans = `-\\frac{\\sin(x)}{${c} + \\cos(x)}`; ws = [`\\frac{\\sin(x)}{${c} + \\cos(x)}`, `\\frac{1}{${c} + \\cos(x)}`, `-\\frac{\\cos(x)}{${c} + \\cos(x)}`, `-\\frac{\\sin(x)}{(${c} + \\cos(x))^2}`]; h = `$(\\ln(u))' = \\frac{u'}{u}$, avec $u(x) = ${c} + \\cos(x) > 0$.`;
      } else {
        f = `\\sqrt{${c} + \\sin(x)}`; lam = '1/2'; form = `\\frac{\\lambda\\cos(x)}{\\sqrt{${c} + \\sin(x)}}`; ans = `\\frac{\\cos(x)}{2\\sqrt{${c} + \\sin(x)}}`; ws = [`\\frac{\\cos(x)}{\\sqrt{${c} + \\sin(x)}}`, `-\\frac{\\cos(x)}{2\\sqrt{${c} + \\sin(x)}}`, `\\frac{1}{2\\sqrt{${c} + \\sin(x)}}`, `\\frac{\\sin(x)}{2\\sqrt{${c} + \\sin(x)}}`]; h = `$(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$, avec $u(x) = ${c} + \\sin(x) > 0$.`;
      }
      return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'une composée trigonométrique', 'Dériver une composée faisant intervenir $\\sin$ ou $\\cos$',
        `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
        F(ans), ws.map(F),
        'Repère la fonction intérieure $u$ et utilise $(g \\circ u)\' = u\' \\times g\'(u)$.',
        h,
        `En appliquant la formule de dérivation d'une composée : $f'(x) = ${ans}$.`),
        lam, `On écrit $f'(x) = ${form}$ : saisir $\\lambda$ (entier ou fraction).`);
    }
    const ivs = this._TA9_ivs();
    const r4 = Math.random();
    if (r4 < 0.3) {
      const k = this.randInt(2, 4);
      const isSin = Math.random() < 0.5;
      const [vt, v] = this.randChoice(this._TA9_vals().filter((e) => e[1] !== 0 || !isSin));
      const ext = Math.abs(v) === 1;
      const n = ext ? k : 2 * k;
      const fn = `\\${isSin ? 'sin' : 'cos'}(${k}x)`;
      return this.makeMcq(T, 4, 'Nombre de solutions d\'une équation trigonométrique',
        'Utiliser la périodicité pour dénombrer les solutions',
        `Combien l'équation $${fn} = ${vt}$ admet-elle de solutions dans l'intervalle $[0 ; 2\\pi[$ ?`,
        `$${n}$`,
        [n === 2 ? 4 : 2, ext ? 2 * k : k, n + 1, 2 * k + 2].filter((x, i, arr) => x !== n && arr.indexOf(x) === i).map((x) => `$${x}$`),
        `Pose $X = ${k}x$ : quand $x$ parcourt $[0 ; 2\\pi[$, $X$ parcourt $[0 ; ${2 * k}\\pi[$.`,
        `Sur un intervalle de longueur $2\\pi$, l'équation $\\${isSin ? 'sin' : 'cos'}(X) = ${vt}$ a ${ext ? 'une seule solution' : 'deux solutions'}.`,
        `Avec $X = ${k}x$, il s'agit de résoudre $\\${isSin ? 'sin' : 'cos'}(X) = ${vt}$ pour $X \\in [0 ; ${2 * k}\\pi[$, intervalle formé de $${k}$ périodes. Sur chaque période, ${ext ? `$${vt}$ est une valeur extrême : une seule solution` : `il y a exactement deux solutions (points du cercle ${isSin ? 'd\'ordonnée' : 'd\'abscisse'} $${vt}$)`}. D'où $${k} \\times ${ext ? 1 : 2} = ${n}$ solutions pour $x$.`
      );
    }
    if (r4 < 0.72) {
      const isSin = Math.random() < 0.5;
      const fn = isSin ? sin : cos;
      const [vt, v] = this.randChoice(this._TA9_vals(false).filter((e) => !isSin || e[1] !== 0));
      const op = this.randChoice(['\\ge', '\\le', '>', '<']);
      const I = this.randChoice([ivs[0], ivs[1]]);
      const cmp = { '\\ge': (x, y) => x >= y - 1e-12, '\\le': (x, y) => x <= y + 1e-12, '>': (x, y) => x > y + 1e-12, '<': (x, y) => x < y - 1e-12 };
      const anti = { '\\ge': '<', '\\le': '>', '>': '\\le', '<': '\\ge' };
      const flipS = { '\\ge': '>', '\\le': '<', '>': '\\ge', '<': '\\le' };
      const S = (f2, w, o, J = I) => `$${this._TA9_ineq((x) => cmp[o](f2(x), w), (x) => f2(x) - w, J)}$`;
      const ans = S(fn, v, op);
      return this.makeMcq(T, 4, `Inéquation trigonométrique`, 'Résoudre une inéquation $\\cos(x) \\ge a$ ou $\\sin(x) \\le a$ sur un intervalle',
        `Résoudre dans l'intervalle $I = ${I.tex}$ l'inéquation $\\${isSin ? 'sin' : 'cos'}(x) ${op} ${vt}$.`,
        ans,
        [S(fn, v, anti[op]), S(fn, -v, op), S(isSin ? cos : sin, v, op), S(fn, v, flipS[op]), S(fn, v, op, I === ivs[0] ? ivs[1] : ivs[0])],
        `Résous d'abord l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$ dans $I$.`,
        `Sur le cercle trigonométrique, repère les points ${isSin ? 'dont l\'ordonnée' : 'dont l\'abscisse'} est ${{ '\\ge': 'supérieure ou égale', '\\le': 'inférieure ou égale', '>': 'strictement supérieure', '<': 'strictement inférieure' }[op]} à $${vt}$.`,
        `L'ensemble des solutions de l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$ dans $I$ est $${this._TA9_set(this._TA9_solve(fn, v, I), 'E')}$ : ses éléments délimitent les intervalles cherchés. En lisant le cercle trigonométrique (ou la courbe de $\\${isSin ? 'sin' : 'cos'}$ sur $I$), on obtient ${ans}${/^\$S = [\]\[]/.test(ans) && /[<>]/.test(op) ? ' (les éléments de $E$ sont exclus car l\'inégalité est stricte)' : ''}.`);
    }
    const [ct, c] = this.randChoice([['', 1], ['\\sqrt{2}', Math.SQRT2], ['\\sqrt{3}', Math.sqrt(3)]]);
    const kind = this.randInt(0, 3);
    const half = { 1: '\\frac{1}{2}', [Math.SQRT2]: '\\frac{\\sqrt{2}}{2}', [Math.sqrt(3)]: '\\frac{\\sqrt{3}}{2}' }[c];
    const defs = [
      { f: `${ct}x - 2\\sin(x)`, d: `${ct || 1} - 2\\cos(x)`, g: (x) => c - 2 * cos(x), eq: `\\cos(x) \\le ${half}` },
      { f: `${ct}x + 2\\sin(x)`, d: `${ct || 1} + 2\\cos(x)`, g: (x) => c + 2 * cos(x), eq: `\\cos(x) \\ge -${half}` },
      { f: `${ct}x + 2\\cos(x)`, d: `${ct || 1} - 2\\sin(x)`, g: (x) => c - 2 * sin(x), eq: `\\sin(x) \\le ${half}` },
      { f: `${ct}x - 2\\cos(x)`, d: `${ct || 1} + 2\\sin(x)`, g: (x) => c + 2 * sin(x), eq: `\\sin(x) \\ge -${half}` }
    ];
    const D = defs[kind];
    const I = this.randChoice([ivs[6], ivs[1]]);
    const S = (g, J = I) => `$${this._TA9_ineq((x) => g(x) >= -1e-12, g, J)}$`;
    return this.makeMcq(T, 4, 'Signe de la dérivée et variations', 'Étudier le signe d\'une dérivée trigonométrique',
      `Soit $f(x) = ${D.f}$ sur $I = ${I.tex}$. Déterminer l'ensemble $S$ des réels $x$ de $I$ tels que $f'(x) \\ge 0$ (ce qui donne les intervalles sur lesquels $f$ est croissante).`,
      S(D.g),
      [S((x) => -D.g(x)), S(defs[kind ^ 1].g), S(defs[kind ^ 2].g), S(defs[kind ^ 3].g)],
      'Dérive : $\\sin\' = \\cos$ et $\\cos\' = -\\sin$.',
      `$f'(x) = ${D.d}$, et $f'(x) \\ge 0 \\iff ${D.eq}$.`,
      `$f'(x) = ${D.d}$. Or $f'(x) \\ge 0 \\iff ${D.eq}$. En lisant le cercle trigonométrique sur $I = ${I.tex}$, on obtient ${S(D.g)}.`);
  },
_TA9_exact(ks) {
    const ins = 'Saisir les solutions dans l\'ordre croissant, entre parenthèses et séparées par « ; » s\'il y en a plusieurs, par exemple (π/6;5π/6) (touche π ou « pi ») ; on peut aussi saisir leurs quotients par $\\pi$, par exemple (1/6;5/6). Une seule solution : la saisir seule ; aucune : saisir « aucune ».';
    if (!ks.length) return ['aucune', ins];
    const v = ks.map((k) => this._Tq(k, 12));
    const p = v.map((x) => this._xpi(x));
    return [v.length === 1 ? v[0] : v, ins, [p.length === 1 ? p[0] : `(${p.join(';')})`]];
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
const tex = (v) => String(cl(v)).replace('.', '{,}');
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const piLab = (k) => {
    if (k === 0) return '0';
    const g = gcd(k, 4);
    const n = k / g;
    const d = 4 / g;
    return `${n < 0 ? '-' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}π${d > 1 ? '/' + d : ''}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3Fine(f, t0, t1, X, Y, ymin, ymax, n = 200, color = this._G3_C1) {
      let d = '';
      let pen = false;
      for (let i = 0; i <= n; i++) {
        const t = t0 + ((t1 - t0) * i) / n;
        const y = f(t);
        if (!(y >= ymin - 1e-9 && y <= ymax + 1e-9)) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'} ${r2(X(t))} ${r2(Y(y))} `;
        pen = true;
      }
      return `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="2.2"/>`;
    },
_g3Trig(q0, q1, ym, label, draw) {
      const ux = 34;
      const uy = 40;
      const ml = 30;
      const mt = 14;
      const W = ml + (q1 - q0) * ux + 18;
      const H = mt + 2 * ym * uy + 22;
      const X = (t) => ml + ((2 * t) / Math.PI - q0) * ux;
      const Y = (y) => mt + (ym - y) * uy;
      const t0 = (q0 * Math.PI) / 2;
      const t1 = (q1 * Math.PI) / 2;
      let s = '';
      for (let q = q0; q <= q1; q++) s += this._figL(r2(X((q * Math.PI) / 2)), Y(ym), r2(X((q * Math.PI) / 2)), Y(-ym), this._FIG_GRID);
      for (let j = -2 * ym; j <= 2 * ym; j++) s += this._figL(X(t0), Y(j / 2), r2(X(t1)), Y(j / 2), this._FIG_GRID);
      s += this._figL(X(t0), Y(0), r2(X(t1) + 10), Y(0), this._FIG_INK, 1.5) + this._figTip(r2(X(t1) + 12), Y(0), 0);
      s += this._figL(r2(X(0)), Y(-ym), r2(X(0)), Y(ym) - 8, this._FIG_INK, 1.5) + this._figTip(r2(X(0)), Y(ym) - 10, -90);
      for (let q = q0; q <= q1; q++) if (q) s += this._figT(r2(X((q * Math.PI) / 2)), Y(0) + 13, piLab(2 * q).replace('-', '−'), { size: 9 });
      for (let j = -2 * ym; j <= 2 * ym; j++) if (j) s += this._figT(r2(X(0) - 4), Y(j / 2) + 3.5, lab(j / 2).replace('-', '−'), { size: 9, anchor: 'end' });
      s += this._figT(r2(X(0) - 4), Y(0) + 13, '0', { size: 9, anchor: 'end' });
      s += draw(X, Y, t0, t1);
      return this._figWrap(r2(W), H, s, `${label} Repère : une graduation horizontale vaut π/2, une graduation verticale vaut 0,5.`, 340);
    },
_g3TrigPts(f, q0, q1, stepQ) {
      const out = [];
      for (let k = 2 * q0; k <= 2 * q1; k += stepQ) out.push(`(${piLab(k)} ; ${lab(f((k * Math.PI) / 4))})`);
      return out.join(', ');
    },
_g3TrigTex(k, a, fn) {
      return `${k === 1 ? '' : k === -1 ? '-' : k}\\${fn}(${a === 1 ? 'x' : a + 'x'})`;
    },
_g3TA9par() {
      const kind = this.randChoice(['imp', 'pair', 'ni']);
      const h = this.randChoice([2, 3, 4]);
      let k = this.randChoice([1, -1, 2, -2]);
      let a = this.randChoice([1, 2]);
      let c = 0;
      let fn = kind === 'imp' ? 'sin' : kind === 'pair' ? 'cos' : 'sin';
      if (kind === 'pair' && Math.random() < 0.4) { k = 1; c = this.randChoice([-0.5, 0.5]); }
      if (kind === 'ni') { k = 1; a = 1; c = this.randChoice([-1, -0.5, 0.5, 1]); fn = 'sin'; }
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const f = (t) => k * g(a * t) + c;
      const ym = Math.ceil(2 * (Math.abs(k) + Math.abs(c))) / 2 + 0.5;
      const stepQ = a === 2 ? 1 : 2;
      const label = `Courbe de la fonction f sur [${piLab(-2 * h)} ; ${piLab(2 * h)}], passant par les points ${this._g3TrigPts(f, -h, h, stepQ)}.`;
      const fig = this._g3Trig(-h, h, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 40 * 2 * h));
      const opt = { imp: '$f$ est impaire', pair: '$f$ est paire', ni: '$f$ n\'est ni paire ni impaire' };
      const v = (t) => tex(f(t));
      const x0 = a === 2 ? '\\frac{\\pi}{4}' : '\\frac{\\pi}{2}';
      const t0 = a === 2 ? Math.PI / 4 : Math.PI / 2;
      const why = {
        imp: `la courbe est symétrique par rapport à l'origine du repère : par exemple $f\\left(-${x0}\\right) = ${v(-t0)}$ et $f\\left(${x0}\\right) = ${v(t0)}$ sont opposés, et plus généralement $f(-x) = -f(x)$`,
        pair: `la courbe est symétrique par rapport à l'axe des ordonnées : par exemple $f\\left(-${x0}\\right) = f\\left(${x0}\\right) = ${v(t0)}$, et plus généralement $f(-x) = f(x)$`,
        ni: `$f\\left(-${x0}\\right) = ${v(-t0)}$ et $f\\left(${x0}\\right) = ${v(t0)}$ ne sont ni égaux ni opposés : la courbe n'est symétrique ni par rapport à l'axe des ordonnées, ni par rapport à l'origine`
      }[kind];
      return this._xa('keep', 'TA9', 1, 'Parité conjecturée sur une courbe trigonométrique',
        'Reconnaître graphiquement la parité d\'une fonction trigonométrique',
        `La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, tracée sur $[${this._TA9_pi(-h, 2)} ; ${this._TA9_pi(h, 2)}]$.\n${fig}Que peut-on conjecturer sur la parité de $f$ ?`,
        opt[kind],
        Object.keys(opt).filter((x) => x !== kind).map((x) => opt[x]).concat(['$f$ est à la fois paire et impaire']),
        'Une fonction paire a une courbe symétrique par rapport à l\'axe des ordonnées ; une fonction impaire, une courbe symétrique par rapport à l\'origine.',
        'Compare les ordonnées de deux points d\'abscisses opposées, par exemple de part et d\'autre de l\'axe des ordonnées.',
        `On conjecture que ${opt[kind]} : ${why}.`);
    },
_g3TA9nb() {
      const fn = this.randChoice(['sin', 'cos']);
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const q0 = this.randInt(-4, 0);
      const q1 = Math.min(q0 + this.randInt(4, 8), 6);
      if (q1 - q0 < 4 || q1 < 1) return this._g3TA9nb();
      const big = Math.random() < 0.15;
      const k = this.randChoice([-1, 1]) * (big ? 1.5 : 0.5);
      const ym = big ? 2 : 1.5;
      const t0 = (q0 * Math.PI) / 2;
      const t1 = (q1 * Math.PI) / 2;
      let n = 0;
      const N = 4000;
      for (let i = 0; i < N; i++) {
        const u = t0 + ((t1 - t0) * i) / N;
        const w = u + (t1 - t0) / N;
        if ((g(u) - k) * (g(w) - k) < 0) n++;
      }
      const I = `[${this._TA9_pi(q0, 2)} ; ${this._TA9_pi(q1, 2)}]`;
      const kt = `${k < 0 ? '-' : ''}${big ? '\\frac{3}{2}' : '\\frac{1}{2}'}`;
      const nom = fn === 'sin' ? 'sinus' : 'cosinus';
      const label = `Courbe de la fonction ${nom} sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}] et droite en pointillés d'équation y = ${lab(k)}.`;
      const fig = this._g3Trig(q0, q1, ym, label, (X, Y) => this._g3Fine(g, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)) + this._g3Dash(X(t0), Y(k), X(t1), Y(k)));
      return this.makeExact('TA9', 2, `Nombre de solutions de $\\${fn}(x) = k$ lu sur la courbe`,
        'Dénombrer graphiquement les solutions d\'une équation trigonométrique sur un intervalle',
        `On a tracé ci-dessous la courbe de la fonction ${nom} sur $I = ${I}$ et la droite d'équation $y = ${kt}$.\n${fig}Combien de solutions l'équation $\\${fn}(x) = ${kt}$ admet-elle sur $I$ ?`,
        String(n),
        `Les solutions de $\\${fn}(x) = ${kt}$ sont les abscisses des points d'intersection de la courbe et de la droite.`,
        big ? `Compare $${kt}$ aux valeurs extrêmes de la fonction ${nom}.` : 'Compte les intersections arche par arche, sans oublier les extrémités de l\'intervalle tracé.',
        big ? `Pour tout réel $x$, $-1 \\le \\${fn}(x) \\le 1$ : la droite d'équation $y = ${kt}$ ne coupe pas la courbe. L'équation n'a aucune solution sur $I$ : la réponse est $0$.`
          : `La droite d'équation $y = ${kt}$ coupe la courbe en $${n}$ points sur $I = ${I}$ (la fonction ${nom} est $2\\pi$-périodique : deux solutions par période). L'équation $\\${fn}(x) = ${kt}$ admet donc $${n}$ solutions sur $I$.`,
        { instruction: 'Saisir le nombre de solutions (un entier).' });
    },
_g3TA9zer() {
      const kind = this.randChoice(['sin1', 'sin2', 'cos1']);
      const k = this.randChoice([1, -1, 2, -2]);
      const a = kind === 'sin2' ? 2 : 1;
      const fn = kind === 'cos1' ? 'cos' : 'sin';
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const f = (t) => k * g(a * t);
      const q0 = this.randInt(-4, 0);
      const q1 = Math.min(q0 + this.randInt(3, 8), 6);
      if (q1 - q0 < 3 || q1 < 1) return this._g3TA9zer();
      const ym = Math.abs(k) + 0.5;
      const stepQ = a === 2 ? 1 : 2;
      const sol = [];
      for (let q = q0; q <= q1; q++) if (Math.abs(f((q * Math.PI) / 2)) < 1e-9) sol.push(6 * q);
      if (sol.length > 4) return this._g3TA9zer();
      const I ={ lo: 6 * q0, hi: 6 * q1 };
      const It = `[${this._TA9_pi(q0, 2)} ; ${this._TA9_pi(q1, 2)}]`;
      const label = `Courbe de la fonction f sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}], passant par les points ${this._g3TrigPts(f, q0, q1, stepQ)}.`;
      const fig = this._g3Trig(q0, q1, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)));
      const set = (ks) => `$${this._TA9_set(ks)}$`;
      const ans = set(sol);
      const inner = sol.filter((x) => x !== I.lo && x !== I.hi);
      const ext = [];
      for (let q = 2 * q0; q <= 2 * q1; q++) if (Math.abs(Math.abs(f((q * Math.PI) / 4)) - Math.abs(k)) < 1e-9) ext.push(3 * q);
      const g2 = fn === 'sin' ? Math.cos : Math.sin;
      const other = [];
      for (let q = q0; q <= q1; q++) if (Math.abs(g2((a * q * Math.PI) / 2)) < 1e-9) other.push(6 * q);
      const shifted = sol.map((x) => x + 6).filter((x) => x <= I.hi);
      const mir = sol.map((x) => -x).filter((x) => x >= I.lo && x <= I.hi).sort((x, y) => x - y);
      const both = sol.concat(ext).sort((x, y) => x - y);
      const wr = [...new Set([set(inner), set(ext), set(other), set(shifted), set(mir), set(sol.filter((x) => x >= 0)), set(both)])].filter((s) => s !== ans);
      return this._Tx(this.makeMcq('TA9', 3, 'Zéros d\'une fonction trigonométrique lus sur sa courbe',
        'Résoudre graphiquement une équation trigonométrique sur un intervalle',
        `La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, tracée sur l'intervalle $I = ${It}$.\n${fig}Résoudre graphiquement l'équation $f(x) = 0$ sur $I$.`,
        ans, wr,
        'Les solutions de $f(x) = 0$ sont les abscisses des points où la courbe coupe l\'axe des abscisses.',
        `L'intervalle $I = ${It}$ est fermé : regarde aussi ce qui se passe à ses extrémités.`,
        `La courbe coupe (ou touche) l'axe des abscisses aux points d'abscisses ${sol.map((x) => `$${this._TA9_pi(x, 12)}$`).join(', ')}, qui sont des graduations de l'axe. Donc ${ans}.`),
      ...this._TA9_exact(sol));
    },
_g3TA9expr() {
      const fn = this.randChoice(['sin', 'cos']);
      const k = this.randChoice([1, -1, 2, -2]);
      const a = this.randChoice([1, 2]);
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const f = (t) => k * g(a * t);
      const [q0, q1] = this.randChoice([[-4, 4], [-2, 4], [-4, 2], [-2, 6]]);
      const ym = Math.abs(k) + 0.5;
      const label = `Courbe de la fonction f sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}], passant par les points ${this._g3TrigPts(f, q0, q1, 1)}.`;
      const fig = this._g3Trig(q0, q1, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)));
      const E = (kk, aa, ff) => `$f(x) = ${this._g3TrigTex(kk, aa, ff)}$`;
      const of = fn === 'sin' ? 'cos' : 'sin';
      const ka = k > 0 ? 3 - k : -3 - k;
      const wr = this.shuffleArray([E(k, a, of), E(k, 3 - a, fn), E(-k, a, fn), E(ka, a, fn)]);
      const per = a === 1 ? '2\\pi' : '\\pi';
      return this._xa('keep', 'TA9', 4, 'Reconnaître une fonction trigonométrique sur sa courbe',
        'Relier amplitude, période et valeur en 0 à l\'expression $k\\sin(ax)$ ou $k\\cos(ax)$',
        `La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, de la forme $x \\mapsto k\\sin(ax)$ ou $x \\mapsto k\\cos(ax)$ avec $k$ réel non nul et $a$ entier strictement positif.\n${fig}Quelle est l'expression de $f(x)$ ?`,
        E(k, a, fn),
        wr.slice(0, 3),
        'Trois lectures suffisent : la valeur en $0$, la valeur maximale et la période.',
        `Une fonction $x \\mapsto k\\sin(ax)$ s'annule en $0$, une fonction $x \\mapsto k\\cos(ax)$ y vaut $k$ ; la période est $\\frac{2\\pi}{a}$.`,
        `On lit $f(0) = ${f(0) === 0 ? 0 : k}$ : ${fn === 'sin' ? 'c\'est une fonction du type $k\\sin(ax)$' : `c'est une fonction du type $k\\cos(ax)$ avec $k = ${k}$`}. Les valeurs de $f$ restent entre $${-Math.abs(k)}$ et $${Math.abs(k)}$${fn === 'sin' ? ` et, juste après $0$, la courbe ${k > 0 ? 'monte' : 'descend'} : $k = ${k}$` : ''}. Le motif se répète tous les $${per}$, donc $\\frac{2\\pi}{a} = ${per}$ et $a = ${a}$. Ainsi ${E(k, a, fn)}.`);
    }
});
reg('TA9', 1, '_g3TA9par');
reg('TA9', 2, '_g3TA9nb');
reg('TA9', 3, '_g3TA9zer');
reg('TA9', 4, '_g3TA9expr');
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
erreur_TA9() {
      const a = rnd(2, 6), m = rnd(2, 6), s = Math.random() < 0.5;
      return {
        type: 'relations', sujet: 'dériver sinus et cosinus', intro: `Soit $f(x) = ${m}\\cos(${a}x)$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x$.`, fausse: 2, v: { xs: XS, radians: true, "u'": () => a, "f'": (x) => -m * a * Math.sin(a * x) },
        lignes: [`$u'(x) = ${a}$`, s ? `$f'(x) = ${m} \\times ${a} \\times \\sin(${a}x)$` : `$f'(x) = -${m}\\sin(${a}x)$`].concat(s ? [`$f'(x) = ${m * a}\\sin(${a}x)$`] : []),
        pourquoi: s ? 'La dérivée du cosinus est **l\'opposé** du sinus.' : `Il manque le facteur $u'(x) = ${a}$.`,
        correction: `$f'(x) = ${m} \\times ${a} \\times (-\\sin(${a}x)) = -${m * a}\\sin(${a}x)$.`,
        demande: `On écrit $f'(x) = k\\sin(${a}x)$. Combien vaut $k$ ?`, reponse: -m * a, cible: `-${m}*${a}`,
        indice: 'La fonction cosinus est décroissante juste après $0$ : quel est le signe de sa dérivée ?', indice2: '$(\\cos u)\' = -u\'\\sin u$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA9"] = "b826ea";
