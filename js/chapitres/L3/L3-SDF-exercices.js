// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_SDF(tier) {
    const more = this._L23_more('L3SDF', tier);
    if (more) return more;
    const C = 'L3-SDF';
    if (tier === 1) {
      if (Math.random() < 0.6) {
        const a = this.randInt(1, 9);
        const [cn, cd] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [1, 1], [1, 1], [2, 1], [3, 1], [3, 2], [5, 2]]);
        const ctex = this.frac(cn, cd);
        const v = cn / cd;
        const ans = v < 1 ? '0' : v === 1 ? this.frac(1, a + 1) : '1';
        return this.makeMcq(C, 1, 'Limite simple d\'une suite de fonctions',
          'Calculer la limite simple en un point',
          `On pose $f_n(x) = \\frac{x^n}{${a} + x^n}$ pour $x \\geq 0$. Que vaut $\\ell = \\lim\\limits_{n \\to +\\infty} f_n\\left(${ctex}\\right)$ ?`,
          `$\\ell = ${ans}$`,
          ['0', '1', this.frac(1, a + 1), this.frac(1, a), this.frac(a, a + 1), '+\\infty'].map((v) => `$\\ell = ${v}$`),
          'Distingue les cas $0 \\le x < 1$, $x = 1$ et $x > 1$.',
          'Pour $x > 1$, divise numérateur et dénominateur par $x^n$.',
          `Ici $x = ${ctex}$. ${v < 1 ? 'Comme $x < 1$, $x^n \\to 0$ et $f_n(x) \\to 0$.' : v === 1 ? `Pour $x = 1$, $f_n(1) = ${this.frac(1, a + 1)}$ pour tout $n$.` : `Comme $x > 1$, $f_n(x) = \\frac{1}{${this.coefStr(a, 'x^{-n}')} + 1} \\to 1$.`} La limite simple est donc discontinue en $1$.`);
      }
      const a = this.randInt(1, 9);
      const [cn, cd] = this.randChoice([[0, 1], [1, 2], [1, 1], [2, 1], [3, 1], [1, 3], [5, 2]]);
      const ctex = this.frac(cn, cd);
      const ans = cn === 0 ? '0' : this.frac(1, a);
      return this.makeMcq(C, 1, 'Limite simple d\'une suite de fonctions rationnelles',
        'Calculer la limite simple en un point',
        `On pose $f_n(x) = \\frac{nx}{1 + ${this.coefStr(a, 'nx')}}$ pour $x \\geq 0$. Que vaut $\\ell = \\lim\\limits_{n \\to +\\infty} f_n\\left(${ctex}\\right)$ ?`,
        `$\\ell = ${ans}$`,
        ['0', '1', this.frac(1, a), String(a), '+\\infty', this.frac(1, a + 1)].map((v) => `$\\ell = ${v}$`),
        'Traite à part le cas $x = 0$.',
        'Pour $x > 0$, divise numérateur et dénominateur par $nx$.',
        cn === 0 ? 'Pour $x = 0$, $f_n(0) = 0$ pour tout $n$, donc la limite vaut $0$.' : `Pour $x > 0$, $f_n(x) = \\frac{1}{\\frac{1}{nx} + ${a}} \\to ${this.frac(1, a)}$. La limite simple vaut $0$ en $0$ et $${this.frac(1, a)}$ ailleurs : elle est discontinue.`);
    }
    if (tier === 2) {
      const a = this.randInt(1, 9);
      const fam = this.randInt(0, 2);
      const ax = a === 1 ? 'x' : `${a}x`;
      let f;
      let ans;
      let wrong;
      let sol;
      if (fam === 0) {
        f = `${ax}e^{-nx}`;
        ans = `\\frac{${a}}{ne}`;
        wrong = [`\\frac{${a}}{n}`, `\\frac{${a}}{e}`, `\\frac{${a === 1 ? '' : a}e}{n}`, `\\frac{${a}}{2n}`];
        sol = `$f_n'(x) = ${a === 1 ? '' : a}(1 - nx)e^{-nx}$ s'annule en $x = \\frac{1}{n}$ (maximum). Donc $\\|f_n\\|_\\infty = f_n\\left(\\frac{1}{n}\\right) = \\frac{${a}}{ne} \\to 0$ : convergence uniforme vers $0$ sur $[0 ; +\\infty[$.`;
      } else if (fam === 1) {
        f = `\\frac{${ax}}{1 + n^2x^2}`;
        ans = a % 2 === 0 ? (a === 2 ? '\\frac{1}{n}' : `\\frac{${a / 2}}{n}`) : `\\frac{${a}}{2n}`;
        wrong = [a === 1 ? '\\frac{1}{n}' : `\\frac{${a}}{n}`, `\\frac{${a}}{n^2}`, this.frac(a, 2), a % 2 === 0 ? `\\frac{${a / 2}}{n^2}` : `\\frac{${a}}{2n^2}`];
        sol = `$f_n$ est maximale en $x = \\frac{1}{n}$ (car $1 + n^2x^2 \\ge 2nx$, égalité en $x = \\frac{1}{n}$). Donc $\\|f_n\\|_\\infty = f_n\\left(\\frac{1}{n}\\right) = ${ans} \\to 0$ : convergence uniforme vers $0$.`;
      } else {
        f = `\\frac{${a === 1 ? '' : a}nx}{1 + n^2x^2}`;
        ans = this.frac(a, 2);
        wrong = [`\\frac{${a}}{2n}`, String(a), '0', `\\frac{${a}}{n}`];
        sol = `Le maximum est atteint en $x = \\frac{1}{n}$ et vaut $${ans}$, indépendant de $n$. La suite converge simplement vers $0$ mais pas uniformément sur $[0 ; +\\infty[$.`;
      }
      return this.makeMcq(C, 2, 'Norme uniforme et convergence uniforme',
        'Calculer $\\|f_n\\|_\\infty$ par étude de fonction',
        `On pose $f_n(x) = ${f}$ pour $x \\in [0 ; +\\infty[$. Que vaut $\\|f_n\\|_\\infty = \\sup_{x \\geq 0} |f_n(x)|$ ?`,
        `$\\|f_n\\|_\\infty = ${ans}$`,
        wrong.map((w) => `$\\|f_n\\|_\\infty = ${w}$`),
        'Étudie les variations de $f_n$ sur $[0 ; +\\infty[$.',
        'Le maximum est atteint en un point qui dépend de $n$.',
        sol);
    }
    if (tier === 3) {
      const alphas = [['\\frac{1}{2}', '1/2', 0.5], ['1', '', 1], ['\\frac{3}{2}', '3/2', 1.5], ['2', '2', 2], ['3', '3', 3], ['\\frac{5}{2}', '5/2', 2.5], ['\\frac{3}{4}', '3/4', 0.75], ['\\frac{4}{3}', '4/3', 4 / 3], ['\\frac{2}{3}', '2/3', 2 / 3], ['\\frac{5}{4}', '5/4', 1.25], ['4', '4', 4], ['\\frac{1}{3}', '1/3', 1 / 3], ['\\frac{7}{2}', '7/2', 3.5]];
      const [atex, aexp, av] = this.randChoice(alphas);
      const np = aexp === '' ? 'n' : `n^{${aexp}}`;
      const fam = this.randInt(0, 2);
      const f = [`\\frac{\\cos(nx)}{${np}}`, `\\frac{1}{${np} + x^2}`, `\\frac{x}{${np}(1 + x^2)}`][fam];
      const sup = fam === 2 ? `\\frac{1}{2${np}}` : `\\frac{1}{${np}}`;
      const wsup = fam === 2 ? `\\frac{1}{${np}}` : `\\frac{1}{2${np}}`;
      const yes = 'la série converge normalement sur $\\mathbb{R}$';
      const no = 'la série ne converge pas normalement sur $\\mathbb{R}$';
      const ok = av > 1;
      return this.makeMcq(C, 3, 'Convergence normale d\'une série de fonctions',
        'Calculer $\\|f_n\\|_\\infty$ et comparer à une série de Riemann',
        `On considère la série de fonctions $\\sum_{n \\geq 1} f_n$ avec $f_n(x) = ${f}$ sur $\\mathbb{R}$ (ici $\\alpha = ${atex}$). Quelle affirmation est exacte ?`,
        `$\\|f_n\\|_\\infty = ${sup}$ et ${ok ? yes : no}`,
        [`$\\|f_n\\|_\\infty = ${sup}$ et ${ok ? no : yes}`, `$\\|f_n\\|_\\infty = ${wsup}$ et ${ok ? no : yes}`, `$\\|f_n\\|_\\infty = ${wsup}$ et ${ok ? yes : no}`],
        'La convergence normale signifie que $\\sum \\|f_n\\|_\\infty$ converge.',
        '$\\sum \\frac{1}{n^\\alpha}$ converge si et seulement si $\\alpha > 1$ (Riemann).',
        `${['$|\\cos(nx)| \\le 1$ avec égalité en $x = 0$', '$n^\\alpha + x^2 \\ge n^\\alpha$ avec égalité en $x = 0$', '$\\frac{|x|}{1 + x^2} \\le \\frac{1}{2}$ avec égalité en $x = 1$'][fam]}, donc $\\|f_n\\|_\\infty = ${sup}$. Avec $\\alpha = ${atex}$, la série de Riemann $\\sum \\|f_n\\|_\\infty$ ${ok ? 'converge' : 'diverge'} : ${ok ? yes : no}.`);
    }
    const c = this.randInt(1, 6);
    const b = this.randInt(1, 4);
    const cb = c * b;
    const plus = Math.random() < 0.5;
    const cx = c === 1 ? 'x' : `${c}x`;
    const integrand = `\\left(1 ${plus ? '+' : '-'} \\frac{${cx}}{n}\\right)^n`;
    const E = this.pow('e', plus ? cb : -cb);
    const Eabs = this.pow('e', cb);
    const divc = (u) => (c === 1 ? u : `\\frac{${u}}{${c}}`), mulc = (u) => (c === 1 ? u : `${c}(${u})`);
    const ans = plus ? divc(`${E} - 1`) : divc(`1 - ${E}`);
    const wrong = (plus
      ? [`${Eabs} - 1`, divc(Eabs), Eabs, '+\\infty', String(b), mulc(`${Eabs} - 1`)]
      : [`1 - ${E}`, divc(E), '0', String(b), mulc(`1 - ${E}`), divc(`${Eabs} - 1`)])
      .filter((w, i, arr) => w !== ans && arr.indexOf(w) === i);
    return this.makeMcq(C, 4, 'Interversion limite-intégrale par convergence uniforme',
      'Justifier la convergence uniforme sur un segment puis intervertir',
      `Calculer $L = \\lim\\limits_{n \\to +\\infty} \\int_0^{${b}} ${integrand} \\, dx$.`,
      `$L = ${ans}$`,
      wrong.map((w) => `$L = ${w}$`),
      `Pour $x$ fixé, $${integrand} \\to e^{${plus ? '' : '-'}${cx}}$.`,
      `La convergence est uniforme sur le segment $[0 ; ${b}]$, ce qui permet d'intervertir limite et intégrale.`,
      `Sur $[0 ; ${b}]$, $${integrand}$ converge uniformément vers $e^{${plus ? '' : '-'}${cx}}$ (développement de $n\\ln(1 ${plus ? '+' : '-'} u/n)$ uniforme pour $u$ borné). Donc la limite vaut $\\int_0^{${b}} e^{${plus ? '' : '-'}${cx}}\\,dx = ${ans}$.`);
  },
_L3SDF_fams(tier) {
    return {
      1: [this._L3SDF_rank],
      2: [this._L3SDF_supNorm, this._L3SDF_polyNorm, this._L3SDF_polyNorm, this._L3SDF_noUnif, this._L3SDF_noUnif],
      3: [this._L3SDF_normal, this._L3SDF_normal, this._L3SDF_normGeo, this._L3SDF_normGeo],
      4: [this._L3SDF_fourierSwap, this._L3SDF_deriv],
    }[tier];
  },
_L3SDF_supNorm() {
    let n, m;
    do { n = this.randInt(1, 4); m = this.randInt(1, 3); } while (n + m > 6);
    const num = n ** n * m ** m, den = (n + m) ** (n + m);
    const ans = this.frac(num, den);
    const fx = `${this.pow('x', n)}${m === 1 ? '(1 - x)' : `(1 - x)^{${m}}`}`.replace('x^{1}', 'x');
    const der = `${n === 1 ? '' : this.pow('x', n - 1)}${m === 1 ? '' : m === 2 ? '(1 - x)' : `(1 - x)^{${m - 1}}`}(${this.poly([[n, ''], [-(n + m), 'x']])})`.replace('x^{1}', 'x');
    return this._L23_mcq('L3-SDF', 2, 'Norme uniforme d\'une fonction',
      'Calculer $\\|f\\|_\\infty$ par étude de fonction',
      `Calculer $\\|f\\|_\\infty = \\sup_{x \\in [0 ; 1]} |f(x)|$ pour $f(x) = ${fx}$.`,
      `$\\|f\\|_\\infty = ${ans}$`,
      [this.frac(1, n + m), this.frac(n, n + m), this.frac(num, (n + m) ** n), this.frac(1, 4), this.frac(m, n + m)].filter((x) => x !== ans).map((x) => `$\\|f\\|_\\infty = ${x}$`),
      '$f$ est positive sur $[0 ; 1]$ et nulle aux bornes : son maximum est atteint en un point critique intérieur.',
      `$f'(x) = ${der}$.`,
      `$f'$ s'annule sur $]0 ; 1[$ en $x = ${this.frac(n, n + m)}$, d'où $\\|f\\|_\\infty = f\\left(${this.frac(n, n + m)}\\right) = ${ans}$.`,
      this._L23_fin(num, den), 'Saisir une fraction irréductible.'
    );
  },
_L3SDF_polyNorm() {
    const a = this.randNonZero(-3, 3);
    let b;
    if (Math.random() < 0.6) b = -Math.sign(a) * this.randInt(1, 2 * Math.abs(a) - 1);
    else b = this.randInt(-6, 6);
    const c = this.randInt(-4, 4);
    const inside = -b * Math.sign(a) > 0 && -b * Math.sign(a) < 2 * Math.abs(a);
    const v0 = [c, 1], v1 = [a + b + c, 1], vs = [Math.sign(a) * (4 * a * c - b * b), 4 * Math.abs(a)];
    const cand = inside ? [v0, v1, vs] : [v0, v1];
    const best = cand.reduce((u, w) => (Math.abs(w[0] / w[1]) > Math.abs(u[0] / u[1]) ? w : u));
    const N = Math.abs(best[0]), D = best[1];
    const ans = this.frac(N, D);
    const fx = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
    const xs = this.frac(-b, 2 * a);
    const F = (v) => this.frac(v[0], v[1]);
    const wrong = [this.frac(Math.max(Math.abs(c), Math.abs(a + b + c)), 1), this.frac(Math.abs(vs[0]), vs[1]), F([Math.max(c, a + b + c), 1]), String(Math.abs(a) + Math.abs(b) + Math.abs(c)), this.frac(Math.abs(c), 1)];
    return this._L23_mcq('L3-SDF', 2, 'Norme uniforme d\'une fonction',
      'Calculer $\\|f\\|_\\infty$ en comparant extrémités et sommet',
      `Calculer $\\|f\\|_\\infty = \\sup_{x \\in [0 ; 1]} |f(x)|$ pour $f(x) = ${fx}$.`,
      `$\\|f\\|_\\infty = ${ans}$`,
      [...new Set(wrong)].filter((x) => x !== ans).map((x) => `$\\|f\\|_\\infty = ${x}$`),
      'Une fonction continue sur un segment atteint ses bornes : aux extrémités ou en un point critique intérieur.',
      `Le sommet de la parabole a pour abscisse $-\\frac{b}{2a}$ (ici $a = ${a}$ et $b = ${b}$) : vérifie s'il appartient à $]0 ; 1[$.`,
      `$f(0) = ${c}$, $f(1) = ${a + b + c}$${inside ? ` et $f\\left(${xs}\\right) = ${F(vs)}$` : ''}. Donc $\\|f\\|_\\infty = \\max\\left(${cand.map((v) => this.frac(Math.abs(v[0]), v[1])).join(', ')}\\right) = ${ans}$.`,
      this._L23_fin(N, D), 'Saisir un entier ou une fraction irréductible.'
    );
  },
_L3SDF_normal() {
    let p, q;
    do { q = this.randInt(2, 16); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
    const ans = this.frac(p, q - p);
    return this._L23_mcq('L3-SDF', 3, 'Série des normes uniformes',
      'Calculer $\\sum \\|f_n\\|_\\infty$ pour établir la convergence normale',
      `Sur $\\left[0 ; ${this.frac(p, q)}\\right]$, on considère $f_n(x) = x^n$ ($n \\geq 1$). Calculer $\\sum_{n=1}^{+\\infty} \\|f_n\\|_\\infty$.`,
      `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${ans}$`,
      [this.frac(q, q - p), this.frac(p, q), this.frac(p * p, q * (q - p)), '1'].filter((x) => x !== ans).map((x) => `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${x}$`),
      '$x \\mapsto x^n$ est croissante sur l\'intervalle : sa norme uniforme est sa valeur à droite.',
      'On obtient une série géométrique de raison strictement inférieure à $1$.',
      `$\\|f_n\\|_\\infty = \\left(${this.frac(p, q)}\\right)^n$ et $\\sum_{n \\geq 1} \\left(${this.frac(p, q)}\\right)^n = \\frac{${this.frac(p, q)}}{1 - ${this.frac(p, q)}} = ${ans}$ : la série $\\sum f_n$ converge normalement sur ce segment.`,
      this._L23_fin(p, q - p), 'Saisir un entier ou une fraction irréductible.'
    );
  },
_L3SDF_normGeo() {
    const k = this.randInt(1, 6), c = this.randInt(2, 7);
    const V = this.randChoice([
      { g: '\\frac{x}{1 + x^2}', I: '\\mathbb{R}', m: 2,
        why: '$\\left|\\frac{x}{1 + x^2}\\right| \\leq \\frac{1}{2}$ car $1 + x^2 - 2|x| = (1 - |x|)^2 \\geq 0$, avec égalité en $x = 1$' },
      { g: 'x(1 - x)', I: '[0 ; 1]', m: 4,
        why: '$x(1 - x) = \\frac{1}{4} - \\left(x - \\frac{1}{2}\\right)^2$ est positive sur $[0 ; 1]$ et maximale en $x = \\frac{1}{2}$, où elle vaut $\\frac{1}{4}$' }
    ]);
    const ans = this.frac(k, V.m * (c - 1));
    const fn = `\\frac{${k === 1 ? '' : k}${V.g === 'x(1 - x)' ? 'x(1 - x)' : 'x'}}{${c}^n${V.m === 2 ? '(1 + x^2)' : ''}}`;
    const wrong = [this.frac(k, c - 1), this.frac(k, V.m * c), this.frac(k * c, V.m * (c - 1)), this.frac(k, (6 - V.m) * (c - 1)), this.frac(k, V.m * (c + 1))];
    return this._L23_mcq('L3-SDF', 3, 'Somme des normes uniformes d\'une série de fonctions',
      'Calculer $\\|f_n\\|_\\infty$ par étude de fonction puis sommer une série géométrique',
      `Sur $${V.I}$, on pose $f_n(x) = ${fn}$ pour $n \\geq 1$. Calculer $\\sum_{n=1}^{+\\infty} \\|f_n\\|_\\infty$.`,
      `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${ans}$`,
      [...new Set(wrong)].filter((x) => x !== ans).map((x) => `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${x}$`),
      `Écris $f_n(x) = \\frac{${k}}{${c}^n} \\, g(x)$ avec $g(x) = ${V.g}$ : il suffit de calculer $\\|g\\|_\\infty$ sur $${V.I}$.`,
      `Le maximum de $|g|$ sur $${V.I}$ vaut $\\frac{1}{${V.m}}$ ; on en déduit $\\|f_n\\|_\\infty$, puis il reste une série géométrique de raison $\\frac{1}{${c}}$.`,
      `${V.why}, donc $\\|f_n\\|_\\infty = \\frac{${k}}{${V.m} \\times ${c}^n}$. Ainsi ${k === V.m ? `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = \\sum_{n \\geq 1} \\left(\\frac{1}{${c}}\\right)^n = \\frac{1/${c}}{1 - 1/${c}} = ${ans}$` : `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${this.frac(k, V.m)} \\sum_{n \\geq 1} \\left(\\frac{1}{${c}}\\right)^n = ${this.frac(k, V.m)} \\times \\frac{1/${c}}{1 - 1/${c}} = ${this.frac(k, V.m)} \\times ${this.frac(1, c - 1)} = ${ans}$`} : la série $\\sum f_n$ converge normalement sur $${V.I}$.`,
      this._L23_fin(k, V.m * (c - 1)), 'Saisir un entier ou une fraction irréductible.'
    );
  },
_L3SDF_fourierSwap() {
    const c = this.randInt(2, 9), k = this.randInt(1, c <= 3 ? 5 : 4), a = 1;
    const fn = 'cos', n0 = 0;
    const al = this.frac(a, c ** k);
    const kx = `${k === 1 ? '' : k}x`;
    return this._L23_mcq('L3-SDF', 4, 'Interversion série-intégrale par convergence normale',
      'Intégrer terme à terme une série normalement convergente',
      `Soit $S(x) = \\sum_{n=${n0}}^{+\\infty} \\frac{${a === 1 ? '' : a}\\${fn}(nx)}{${c}^n}$. On écrit $\\int_0^{2\\pi} S(x)\\${fn}(${kx}) \\, dx = \\alpha\\pi$. Donner $\\alpha$.`,
      `$\\alpha = ${al}$`,
      [this.frac(2 * a, c ** k), this.frac(a, c ** (k + 1)), this.frac(a, c), this.frac(a * c, c - 1), this.frac(1, c ** k)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
      `$\\left|\\frac{${a === 1 ? '' : a}\\${fn}(nx)}{${c}^n}\\right| \\leq \\frac{${a}}{${c}^n}$ : la série converge normalement sur $[0 ; 2\\pi]$, on peut intégrer terme à terme.`,
      `$\\int_0^{2\\pi} \\${fn}(nx)\\${fn}(kx) \\, dx$ vaut $\\pi$ si $n = k \\geq 1$ et $0$ si $n \\neq k$ ($n, k \\geq ${n0}$).`,
      `Seul le terme $n = ${k}$ contribue : $\\int_0^{2\\pi} S(x)\\${fn}(${kx}) \\, dx = \\frac{${a === 1 ? '' : a}\\pi}{${c ** k}}$, donc $\\alpha = ${al}$.`,
      this._L23_fin(a, c ** k), 'Saisir une fraction irréductible.'
    );
  },
_L3SDF_rank() {
    let a, b, E, N;
    do { a = this.randInt(2, 9); b = this.randInt(1, 9); E = this.randChoice([10, 100, 1000]); N = a * E - b; } while (N < 2);
    const eps = { 10: '0{,}1', 100: '0{,}01', 1000: '0{,}001' }[E];
    return this.makeExact('L3-SDF', 1, 'Rang à partir duquel l\'écart uniforme est petit',
      'Exploiter la norme uniforme pour quantifier la convergence uniforme',
      `Pour $n \\geq 1$, on pose $f_n(x) = \\frac{${a}\\cos(nx)}{n + ${b}}$ sur $\\mathbb{R}$. La suite $(f_n)$ converge uniformément vers la fonction nulle. Déterminer le plus petit entier $n$ tel que $\\|f_n\\|_\\infty \\leq ${eps}$.`,
      String(N),
      `$\\|f_n\\|_\\infty = \\sup_{x \\in \\mathbb{R}} |f_n(x)|$ ; ici $|\\cos(nx)| \\leq 1$, avec égalité en $x = 0$.`,
      `Donc $\\|f_n\\|_\\infty = \\frac{${a}}{n + ${b}}$ : résous l'inéquation $\\frac{${a}}{n + ${b}} \\leq ${eps}$ d'inconnue entière $n$.`,
      `$\\|f_n\\|_\\infty = \\frac{${a}}{n + ${b}}$ et $\\frac{${a}}{n + ${b}} \\leq ${eps} \\iff n + ${b} \\geq ${a * E} \\iff n \\geq ${N}$. Le plus petit entier convenable est $n = ${N}$.`
    );
  },
_L3SDF_noUnif() {
    const c = this.randInt(2, 9), A = Math.random() < 0.5;
    const f = A ? `${c}\\,n\\,x(1 - x^2)^n` : `${c}\\,n^2\\,x(1 - x)^n`;
    const ans = A ? this._cp_q(c, 2) : String(c);
    return this.makeExact('L3-SDF', 2, 'Limite des intégrales sans convergence uniforme',
      'Calculer une limite d\'intégrales lorsque l\'interversion n\'est pas justifiée',
      `Pour $n \\geq 1$, on pose $f_n(x) = ${f}$ sur $[0 ; 1]$. La suite $(f_n)$ converge simplement vers $0$ sur $[0 ; 1]$. Calculer $\\lim_{n \\to +\\infty} \\int_0^1 f_n(x) \\, dx$.`,
      ans,
      A ? 'Pour calculer $\\int_0^1 x(1 - x^2)^n \\, dx$, reconnais à un facteur près la dérivée de $(1 - x^2)^{n+1}$.'
        : 'Pour calculer $\\int_0^1 x(1 - x)^n \\, dx$, pose $u = 1 - x$.',
      A ? 'Tu dois trouver $\\int_0^1 x(1 - x^2)^n \\, dx = \\frac{1}{2(n + 1)}$.'
        : 'Tu dois trouver $\\int_0^1 x(1 - x)^n \\, dx = \\int_0^1 (1 - u)u^n \\, du = \\frac{1}{n + 1} - \\frac{1}{n + 2}$.',
      A ? `$\\int_0^1 f_n = ${c}n \\left[-\\frac{(1 - x^2)^{n+1}}{2(n + 1)}\\right]_0^1 = \\frac{${c}n}{2(n + 1)} \\to ${this.frac(c, 2)}$. La limite des intégrales ne vaut pas $\\int_0^1 0 \\, dx = 0$ : la convergence n'est pas uniforme.`
        : `$\\int_0^1 f_n = ${c}n^2 \\left(\\frac{1}{n + 1} - \\frac{1}{n + 2}\\right) = \\frac{${c}n^2}{(n + 1)(n + 2)} \\to ${c}$. La limite des intégrales ne vaut pas $\\int_0^1 0 \\, dx = 0$ : la convergence n'est pas uniforme.`
    );
  },
_L3SDF_deriv() {
    const a = this.randInt(1, 4), q = this.randInt(2, 5), sinCase = Math.random() < 0.5;
    const ca = a === 1 ? '' : String(a);
    const ans = sinCase ? this._cp_q(a * q, (q - 1) ** 2) : this._cp_q(-a * q * (q + 1), (q - 1) ** 3);
    const ansT = sinCase ? this.frac(a * q, (q - 1) ** 2) : this.frac(-a * q * (q + 1), (q - 1) ** 3);
    return this.makeExact('L3-SDF', 4, 'Dérivation terme à terme d\'une série trigonométrique',
      'Dériver une série de fonctions sous convergence normale des dérivées',
      sinCase
        ? `On pose $S(x) = \\sum_{n \\geq 1} \\frac{${ca}\\sin(nx)}{${q}^n}$ pour $x \\in \\mathbb{R}$. Justifier que $S$ est de classe $\\mathcal{C}^1$ et calculer $S'(0)$.`
        : `On pose $S(x) = \\sum_{n \\geq 1} \\frac{${ca}\\cos(nx)}{${q}^n}$ pour $x \\in \\mathbb{R}$. Justifier que $S$ est de classe $\\mathcal{C}^2$ et calculer $S''(0)$.`,
      ans,
      sinCase
        ? `La série des dérivées $\\sum \\frac{${ca}n\\cos(nx)}{${q}^n}$ converge normalement sur $\\mathbb{R}$ (majorant $\\frac{${ca}n}{${q}^n}$) : tu peux dériver terme à terme.`
        : `Les séries des dérivées premières et secondes sont normalement convergentes sur $\\mathbb{R}$ (majorants $\\frac{${ca}n}{${q}^n}$ et $\\frac{${ca}n^2}{${q}^n}$) : tu peux dériver deux fois terme à terme.`,
      sinCase
        ? `$S'(0) = ${a === 1 ? '' : a}\\sum_{n \\geq 1} n\\,r^n$ avec $r = \\frac{1}{${q}}$, et $\\sum_{n \\geq 1} n r^n = \\frac{r}{(1 - r)^2}$ pour $|r| < 1$.`
        : `$S''(0) = -${a === 1 ? '' : a}\\sum_{n \\geq 1} n^2 r^n$ avec $r = \\frac{1}{${q}}$, et $\\sum_{n \\geq 1} n^2 r^n = \\frac{r(1 + r)}{(1 - r)^3}$ pour $|r| < 1$.`,
      sinCase
        ? `$S'(x) = \\sum_{n \\geq 1} \\frac{${ca}n\\cos(nx)}{${q}^n}$, donc $S'(0) = ${a === 1 ? '' : a + ' \\times '}\\frac{1/${q}}{(1 - 1/${q})^2} = ${ansT}$.`
        : `$S''(x) = -\\sum_{n \\geq 1} \\frac{${ca}n^2\\cos(nx)}{${q}^n}$, donc $S''(0) = -${a === 1 ? '' : a + ' \\times '}\\frac{\\frac{1}{${q}}\\left(1 + \\frac{1}{${q}}\\right)}{(1 - 1/${q})^3} = ${ansT}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-SDF"] = "ea8663";
