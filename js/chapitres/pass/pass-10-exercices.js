// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XQ: 'Saisir la valeur exacte (entier ou fraction irréductible).',
gen_TA6(tier) {
    const xq = this._lyX('TA6', tier, [2, 2, 2, 3][tier - 1]); if (xq) return xq;
    const T = 'TA6';
    const ex = (k, v = 'x') => `e^{${this.coefStr(k, v)}}`;
    if (tier === 1) {
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6); const c = this.randInt(-7, 7);
        const f = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
        const F = this.poly([[this.frac(a, 3), 'x^3'], [this.frac(b, 2), 'x^2'], [c, 'x']]);
        return this._Tx(this.makeMcq(T, 1, 'Primitive d\'une fonction polynôme',
          'Utiliser les primitives de $x^n$',
          `Soit $f(x) = ${f}$. Déterminer la primitive $F$ de $f$ sur $\\mathbb{R}$ qui vérifie $F(0) = 0$.`,
          `$F(x) = ${F}$`,
          [`$F(x) = ${this.poly([[2 * a, 'x'], [b, '']])}$`, `$F(x) = ${this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x']])}$`, `$F(x) = ${this.poly([[this.frac(a, 2), 'x^3'], [b, 'x^2'], [c, 'x']])}$`, `$F(x) = ${this.poly([[this.frac(a, 3), 'x^3'], [b, 'x^2'], [c, 'x']])}$`],
          'Une primitive de $x^n$ est $\\frac{x^{n+1}}{n+1}$.',
          'Vérifie en dérivant : on doit retrouver $f$.',
          `On prend une primitive de chaque terme ($x^n$ a pour primitive $\\frac{x^{n+1}}{n+1}$), sans constante puisque $F(0) = 0$ : $F(x) = ${F}$, et on vérifie que $F'(x) = ${f} = f(x)$.`
        ), this.polyPlain([[a, 3], [b, 2], c, 0]), 'Écrire $F(x)$ sous forme développée et réduite.', null, 'developpement');
      }
      const a = this.randNonZero(-6, 6);
      const k = this.randChoice([-4, -3, -2, -1, 2, 3, 4]);
      const k2 = k === -1 ? -2 : k + 1;
      const F = this.poly([[this.frac(a, k), ex(k)]]);
      return this._Tx(this.makeMcq(T, 1, 'Primitive de $e^{kx}$',
        'Utiliser une primitive de $e^{kx}$',
        `Soit $f(x) = ${this.poly([[a, ex(k)]])}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
        `$F(x) = ${F}$`,
        [`$F(x) = ${this.poly([[a * k, ex(k)]])}$`, `$F(x) = ${this.poly([[a, ex(k)]])}$`, `$F(x) = ${this.poly([[this.frac(a, k2), ex(k2)]])}$`, `$F(x) = ${this.poly([[this.frac(a, k), ex(k)], [this.frac(a, k), 'x']])}$`],
        'Une primitive de $e^{kx}$ est $\\frac{1}{k}e^{kx}$ pour $k \\neq 0$.',
        'Vérifie en dérivant.',
        `Comme $(${ex(k)})' = ${this.coefStr(k, ex(k))}$, on a $F'(x) = ${this.frac(a, k)} \\times ${this.paren(k)} \\times ${ex(k)} = ${this.poly([[a, ex(k)]])} = f(x)$.`
      ), this._Tq(a, k), `Une primitive s'écrit $F(x) = \\lambda ${ex(k)}$ : saisir $\\lambda$.`);
    }
    if (tier === 2) {
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-5, 5); const b = this.randNonZero(-9, 9);
        const y0 = this.frac(-b, a);
        return this._Tx(this.makeMcq(T, 2, 'Solution constante de $y\' = ay + b$',
          'Chercher une solution particulière constante',
          `Quelle est la solution constante de l'équation différentielle $y' = ${this.poly([[a, 'y'], [b, '']])}$ ?`,
          `$y = ${y0}$`,
          [`$y = ${this.frac(b, a)}$`, `$y = ${this.frac(-a, b)}$`, `$y = ${b}$`, `$y = ${-b}$`, `$y = ${a}$`],
          'Une fonction constante a une dérivée nulle.',
          `Résous $0 = ${this.poly([[a, 'y'], [b, '']])}$.`,
          `Si $y$ est constante, $y' = 0$ donc $${this.poly([[a, 'y'], [b, '']])} = 0$, soit $y = ${y0}$.`
        ), this._Tq(-b, a), 'Saisir la valeur de la constante (entier ou fraction irréductible).');
      }
      const a = this.randNonZero(-4, 4); const y0 = this.randNonZero(-5, 6);
      const ans = this.poly([[y0, ex(a)]]);
      const ds = [this.poly([[y0, ex(-a)]]), this.poly([[y0 * a, ex(a)]]), this.poly([[1, ex(a)], [y0 - 1, '']]), this.poly([[a, ex(y0)]]), this.poly([[y0, ex(a === -1 ? -2 : a + 1)]]), this.poly([[y0 + 1, ex(a)]]), this.poly([[y0, ex(a)], [a, '']])];
      return this._Tx(this.makeMcq(T, 2, 'Équation $y\' = ay$ avec condition initiale',
        'Résoudre $y\' = ay$ et utiliser une condition initiale',
        `Déterminer la solution $y$ de l'équation différentielle $y' = ${this.coefStr(a, 'y')}$ vérifiant $y(0) = ${y0}$.`,
        `$y(x) = ${ans}$`,
        ds.map((d) => `$y(x) = ${d}$`),
        'Les solutions de $y\' = ay$ sont les fonctions $x \\mapsto Ce^{ax}$.',
        'Détermine $C$ avec $y(0)$.',
        `$y(x) = C${ex(a)}$ et $y(0) = C = ${y0}$, donc $y(x) = ${ans}$.`
      ), [y0, a], 'La solution s\'écrit $y(x) = Ce^{kx}$ : saisir (C ; k).');
    }
    if (tier === 3) {
      if (Math.random() < 0.35) {
        const k = this.randInt(1, 5); const b = this.randNonZero(-12, 12); const c = this.randInt(-6, 6);
        const L = this.frac(b, k);
        if (L === String(c)) return this.gen_TA6(3);
        const eqn = `y' = ${this.poly([[-k, 'y'], [b, '']])}`;
        return this.makeMcq(T, 3, 'Limite en $+\\infty$ d\'une solution de $y\' = ay + b$',
          'Résoudre $y\' = ay + b$ et étudier le comportement de la solution en $+\\infty$',
          `Soit $y$ la solution de l'équation différentielle $${eqn}$ vérifiant $y(0) = ${c}$. Déterminer $\\lim_{x \\to +\\infty} y(x)$.`,
          `$${L}$`,
          (b % k === 0 ? [`$${c}$`, '$0$', '$+\\infty$', `$${this.frac(-b, k)}$`, `$${b}$`]
            : [`$${this.frac(-b, k)}$`, `$${this.frac(b, k + 1)}$`, `$${this.frac(b, 2 * k)}$`, `$${this.frac(c * k - b, k)}$`, '$+\\infty$'].filter((x) => !/^\$-?\d+\$$/.test(x)))
            .filter((x, i, arr) => x !== `$${L}$` && arr.indexOf(x) === i),
          `Les solutions s'écrivent $y(x) = Ce^{${-k === -1 ? '-' : -k}x} + d$ où $d$ est la solution constante.`,
          `Comme $${-k} < 0$, $e^{${-k === -1 ? '-' : -k}x}$ tend vers $0$ en $+\\infty$.`,
          `La solution constante vérifie $0 = ${this.poly([[-k, 'd'], [b, '']])}$, soit $d = ${L}$. Donc $y(x) = Ce^{${-k === -1 ? '-' : -k}x} ${b / k < 0 ? '-' : '+'} ${this.frac(Math.abs(b), k)}$ avec $C = ${c} ${b / k < 0 ? '+' : '-'} ${this.frac(Math.abs(b), k)}$ (condition initiale). Comme $e^{${-k === -1 ? '-' : -k}x} \\to 0$, $\\lim_{x \\to +\\infty} y(x) = ${L}$, quelle que soit la condition initiale.`
        );
      }
      const a = this.randNonZero(-4, 4); const m = this.randNonZero(-5, 5); const b = -a * m;
      let c = this.randInt(-5, 6); if (c === m) c = m + 1;
      const K = c - m;
      const ans = this.poly([[K, ex(a)], [m, '']]);
      const form = Math.random() < 0.5;
      const eq = form ? `y' = ${this.poly([[a, 'y'], [b, '']])}` : `${this.poly([[1, "y'"], [-a, 'y']])} = ${b}`;
      const ds = [this.poly([[c, ex(a)], [m, '']]), this.poly([[K, ex(a)], [-m, '']]), this.poly([[c + m, ex(a)], [-m, '']]), this.poly([[K, ex(-a)], [m, '']])];
      return this._Tx(this.makeMcq(T, 3, 'Équation $y\' = ay + b$ avec condition initiale',
        'Résoudre une équation différentielle linéaire du premier ordre',
        `Déterminer la solution de l'équation différentielle $${eq}$ vérifiant $y(0) = ${c}$.`,
        `$y(x) = ${ans}$`,
        ds.map((d) => `$y(x) = ${d}$`),
        'Les solutions sont de la forme $y(x) = Ce^{ax} - \\frac{b}{a}$.',
        `La solution constante est $y = ${m}$.`,
        `${form ? '' : `L'équation s'écrit $y' = ${this.poly([[a, 'y'], [b, '']])}$. `}Les solutions sont $y(x) = ${this.poly([['C', ex(a)], [m, '']])}$. Avec $y(0) = C ${this.formatSign(m)} = ${c}$, on trouve $C = ${K}$, d'où $y(x) = ${ans}$.`
      ), [K, a, m], 'La solution s\'écrit $y(x) = Ce^{kx} + d$ : saisir (C ; k ; d).');
    }
    const f = this.randInt(1, 3);
    if (f === 1) {
      const k = this.randNonZero(-4, 4); const al = this.randNonZero(-4, 4); const be = this.randInt(-4, 4);
      const m = -k * al; const p = al - k * be;
      const ans = this.poly([[al, 'x'], [be, '']]);
      return this._Tx(this.makeMcq(T, 4, 'Solution particulière affine',
        'Chercher une solution particulière d\'une forme donnée',
        `On considère l'équation différentielle $y' = ${this.poly([[k, 'y'], [m, 'x'], [p, '']])}$. Quelle fonction affine $x \\mapsto \\alpha x + \\beta$ en est solution ?`,
        `$y = ${ans}$`,
        [`$y = ${this.poly([[-al, 'x'], [be, '']])}$`, `$y = ${this.poly([[al, 'x'], [-be, '']])}$`, `$y = ${this.poly([[m, 'x'], [p, '']])}$`, `$y = ${this.poly([[al, 'x'], [be + 1, '']])}$`, `$y = ${this.poly([[al + 1, 'x'], [be, '']])}$`, `$y = ${this.poly([[al, 'x'], [be - 2, '']])}$`],
        'Remplace $y$ par $\\alpha x + \\beta$ et $y\'$ par $\\alpha$.',
        'Identifie les coefficients de $x$ et les termes constants.',
        `En remplaçant, $\\alpha = ${this.poly([[k, '\\alpha x'], [k, '\\beta'], [m, 'x'], [p, '']])}$ pour tout $x$, d'où $${this.poly([[k, '\\alpha'], [m, '']])} = 0$ et $\\alpha = ${this.poly([[k, '\\beta'], [p, '']])}$. On obtient $\\alpha = ${al}$ et $\\beta = ${be}$ : $y = ${ans}$.`
      ), [al, be], 'Saisir le couple (α ; β).');
    }
    if (f === 2) {
      const k = this.randNonZero(-3, 3); const b = this.randInt(-4, 4);
      let c = this.randInt(1, 9); while (b * b >= 4 * c) c++;
      const den = this.poly([[1, 'x^2'], [b, 'x'], [c, '']]);
      const num = this.poly([[2 * k, 'x'], [k * b, '']]);
      const ans = this.coefStr(k, `\\ln(${den})`);
      return this._Tx(this.makeMcq(T, 4, 'Primitive de la forme $\\frac{u\'}{u}$',
        'Reconnaître une forme $\\frac{u\'}{u}$',
        `Soit $f(x) = \\frac{${num}}{${den}}$ sur $\\mathbb{R}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
        `$F(x) = ${ans}$`,
        [`$F(x) = ${this.coefStr(2 * k, `\\ln(${den})`)}$`, `$F(x) = \\frac{${k}}{${den}}$`.replace('\\frac{1}{', '\\frac{1}{'), `$F(x) = ${this.coefStr(-k, `\\ln(${den})`)}$`, `$F(x) = \\ln(${num.replace(/^-/, '')})$`].map((s) => s.replace(/\\frac\{-(\d+)\}/, '-\\frac{$1}')),
        `Le numérateur est-il proportionnel à la dérivée de $${den}$ ?`,
        `$(${den})' = ${this.poly([[2, 'x'], [b, '']])}$ et $${den} > 0$ sur $\\mathbb{R}$.`,
        `$f = ${k === 1 ? '' : k === -1 ? '-' : k + ' \\times '}\\frac{u'}{u}$ avec $u(x) = ${den} > 0$, donc $F(x) = ${ans}$ est une primitive de $f$.`
      ), k, `Une primitive s'écrit $F(x) = \\lambda\\ln(${den})$ : saisir $\\lambda$.`);
    }
    const k = this.randNonZero(-6, 6); const a = this.randNonZero(-3, 3);
    const E = ex(a, 'x^2');
    const ans = this.poly([[this.frac(k, 2 * a), E]]);
    return this._Tx(this.makeMcq(T, 4, 'Primitive de la forme $u\'e^{u}$',
      'Reconnaître une forme $u\'e^{u}$',
      `Soit $f(x) = ${this.poly([[k, 'x' + E]])}$ sur $\\mathbb{R}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
      `$F(x) = ${ans}$`,
      [this.poly([[k, E]]), this.poly([[2 * a * k, E]]), this.poly([[this.frac(k, 2), 'x^2' + E]]), this.poly([[this.frac(k, a), E]])].map((d) => `$F(x) = ${d}$`),
      'Une primitive de $u\'e^{u}$ est $e^{u}$.',
      `Ici $u(x) = ${this.coefStr(a, 'x^2')}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
      `$f(x) = ${this.frac(k, 2 * a) === '1' ? '' : this.frac(k, 2 * a) === '-1' ? '-' : this.frac(k, 2 * a) + ' \\times '}(${this.coefStr(2 * a, 'x')})${E}$, donc $F(x) = ${ans}$ (on vérifie $F' = f$).`
    ), this._Tq(k, 2 * a), `Une primitive s'écrit $F(x) = \\lambda ${E}$ : saisir $\\lambda$.`);
  },
_xTA6pv(tier) {
    const a = this.randNonZero(-3, 3); const b = this.randInt(-4, 4); const c = this.randInt(-5, 5);
    const x1 = this.randChoice([-2, -1, 1, 2]); const y1 = this.randInt(-9, 9);
    const G = a * x1 ** 3 + b * x1 ** 2 + c * x1;
    const K = y1 - G;
    const Gx = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x']]);
    return this.makeExact('TA6', tier, 'Primitive prenant une valeur donnée',
      'Déterminer la primitive qui vérifie une condition',
      `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $F$ la primitive de $f$ sur $\\mathbb{R}$ telle que $F(${x1}) = ${y1}$. Calculer $F(0)$.`,
      String(K),
      'Détermine une primitive de $f$, ajoute une constante $K$, puis fixe $K$ grâce à la condition donnée.',
      `Les primitives de $f$ sont les fonctions $x \\mapsto ${Gx} + K$.`,
      `$F(x) = ${Gx} + K$. $F(${x1}) = ${G} + K = ${y1}$, donc $K = ${K}$. Ainsi $F(0) = K = ${K}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA6edv(tier) {
    const k = this.randChoice([-3, -2, -1, 1, 2, 3]); const C = this.randNonZero(-5, 5); const m = this.randNonZero(-6, 6);
    const ex = `e^{${this.coefStr(k, 'x')}}`;
    const f = `${this.coefStr(C, ex)} ${m < 0 ? '-' : '+'} ${Math.abs(m)}`;
    return this.makeExact('TA6', tier, 'Équation différentielle vérifiée par une fonction',
      'Reconnaître l\'équation $y\' = ay + b$ dont une fonction est solution',
      `La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$ est solution d'une équation différentielle de la forme $y' = ay + b$, où $a$ et $b$ sont des réels. Déterminer $a$ et $b$.`,
      `(${k};${-k * m})`,
      'Calcule $f\'(x)$, puis exprime-la en fonction de $f(x)$.',
      `$f'(x) = ${this.coefStr(C * k, ex)}$.`,
      `$f'(x) = ${this.coefStr(C * k, ex)} = ${this.paren(k)}\\left(${f}\\right) - ${this.paren(k)} \\times ${this.paren(m)} = ${this.coefStr(k, 'f(x)')} ${-k * m < 0 ? '-' : '+'} ${Math.abs(k * m)}$. Donc $a = ${k}$ et $b = ${-k * m}$ (identification unique, car $e^{${this.coefStr(k, 'x')}}$ n'est pas constante).`,
      { instruction: 'Saisir la réponse sous la forme (a;b), par exemple (2;-6).' });
  },
_xTA6der0(tier) {
    const a = this.randNonZero(-4, 4); const b = this.randNonZero(-9, 9);
    const eq = `y' = ${this.poly([[a, 'y'], [b, '']])}`;
    if (Math.random() < 0.5) {
      const y0 = this.randInt(-6, 6);
      return this.makeExact('TA6', tier, 'Nombre dérivé d\'une solution sans résoudre l\'équation',
        'Exploiter directement une équation différentielle',
        `Soit $f$ la solution sur $\\mathbb{R}$ de l'équation différentielle $${eq}$ telle que $f(0) = ${y0}$. Sans résoudre l'équation, calculer $f'(0)$.`,
        String(a * y0 + b),
        '$f$ est solution : pour tout réel $x$, $f\'(x) = af(x) + b$. Applique cette égalité en $x = 0$.',
        `$f'(0) = ${this.paren(a)} \\times f(0) ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
        `Comme $f$ est solution, $f'(0) = ${this.paren(a)} \\times ${this.paren(y0)} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${a * y0 + b}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const s = this.randInt(-9, 9);
    return this.makeExact('TA6', tier, 'Nombre dérivé d\'une solution sans résoudre l\'équation',
      'Exploiter directement une équation différentielle',
      `Soit $f$ une solution sur $\\mathbb{R}$ de l'équation différentielle $${eq}$. La tangente à sa courbe au point d'abscisse $0$ a pour coefficient directeur $${s}$. Sans résoudre l'équation, calculer $f(0)$.`,
      this._Tq(s - b, a),
      'Le coefficient directeur de la tangente en $0$ est $f\'(0)$, et $f\'(0) = af(0) + b$ car $f$ est solution.',
      `On a $${s} = ${this.poly([[a, 'f(0)'], [b, '']])}$.`,
      `$f'(0) = ${s}$ et $f'(0) = ${this.poly([[a, 'f(0)'], [b, '']])}$, donc $${this.coefStr(a, 'f(0)')} = ${s - b}$ et $f(0) = ${this.frac(s - b, a)}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA6: { 1: ['_xTA6pv'], 2: ['_xTA6edv'], 3: ['_xTA6der0'] }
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
'pass-10'(t, id) {
      const k = t === 1 ? 0 : t === 2 ? R(0, 1) : R(1, 2);
      if (k === 0) {
        const T = pick([2, 3, 4, 6, 8]), n = R(1, 4), C0 = pick([16, 32, 40, 64, 80, 160]);
        const C = rd(C0 / 2 ** n);
        return Q(id, t, 'Décroissance exponentielle', 'Utiliser la solution de $C\' = -kC$',
          `Après une injection intraveineuse, la concentration plasmatique vérifie $C'(t) = -k\\,C(t)$, avec $C(0) = ${C0}\\ \\mathrm{mg/L}$ et une demi-vie de $${T}$ h. Que vaut $C(${n * T})$, en $\\mathrm{mg/L}$ ?`,
          `$${D(C)}$`, [`$${D(C0 / (2 * n))}$`, `$${D(C * 2)}$`, `$${D(C0 - n * T)}$`],
          'La solution est $C(t) = C_0\\,e^{-kt}$ : la concentration est divisée par $2$ à chaque demi-vie.',
          `$${n * T}$ h $= ${n}$ demi-vie${n > 1 ? 's' : ''}.`,
          `$C(${n * T}) = \\dfrac{${C0}}{2^{${n}}} = ${D(C)}\\ \\mathrm{mg/L}$.`, inp(C), 'Saisir le nombre seul, en mg/L.');
      }
      if (k === 1) {
        const kk = pick([0.1, 0.2, 0.25, 0.5]), b = pick([2, 3, 4, 5, 10]);
        const L = rd(b / kk);
        return Q(id, t, 'Concentration d\'équilibre', 'Déterminer la solution constante de $y\' = ay + b$',
          `Lors d'une perfusion continue, la concentration (en mg/L) vérifie $C'(t) = -${D(kk)}\\,C(t) + ${b}$. Vers quelle valeur la concentration tend-elle quand $t \\to +\\infty$ ?`,
          `$${D(L)}$`, [`$${D(b * kk)}$`, `$${D(kk / b, 3)}$`, `$${D(-L)}$`],
          'La solution générale de $y\' = ay + b$ est $y = K e^{at} - \\dfrac{b}{a}$.',
          `Ici $a = -${D(kk)} < 0$, donc $K e^{at} \\to 0$ ; la limite est la solution constante.`,
          `La solution constante vérifie $0 = -${D(kk)}\\,C + ${b}$, d'où $C = \\dfrac{${b}}{${D(kk)}} = ${D(L)}\\ \\mathrm{mg/L}$, limite de toutes les solutions.`, inp(L), 'Saisir le nombre seul, en mg/L.');
      }
      const kk = pick([0.1, 0.2, 0.25, 0.3, 0.5]), p = pick([10, 20, 25, 50]);
      const tt = Math.log(100 / p) / kk;
      return Q(id, t, 'Temps d\'élimination', 'Résoudre $e^{-kt} = p$ avec le logarithme',
        `La concentration d'un médicament vérifie $C(t) = C_0\\,e^{-${D(kk)}\\,t}$ ($t$ en heures). Au bout de combien d'heures ne reste-t-il que $${p}\\,\\%$ de la concentration initiale ? Arrondir au dixième.`,
        `$${D(tt, 1)}$`, [`$${D(Math.log(p / 100) / kk + 2 * tt, 1)}$`, `$${D((100 - p) / 100 / kk, 1)}$`, `$${D(Math.log(100 / p) * kk, 1)}$`],
        `On résout $e^{-${D(kk)}\\,t} = ${D(p / 100)}$.`,
        `$-${D(kk)}\\,t = \\ln(${D(p / 100)})$.`,
        `$t = \\dfrac{\\ln(${100 / p})}{${D(kk)}} \\approx ${D(tt, 1)}$ h.`, inp(tt, 1));
    }
});
const THEMES = {};
const LYC_EXCLUDE = {};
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
'pass-10': ['TA6']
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-10"] = "ea282b";
