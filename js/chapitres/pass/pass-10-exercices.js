// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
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
const scie = (x) => { const [m, e] = x.toExponential(6).split('e'); return [+m, +e]; };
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
const c0 = () => {
    const V = pick([10, 15, 20, 25, 30, 40, 50]), C = pick([2, 4, 5, 6, 8, 10, 12, 1.5]), D = V * C, q = rnd(0, 2);
    const e = [['Volume de distribution', `Juste après l'injection intraveineuse de $${nb(D)}$ mg de médicament A, la concentration sanguine est de $${nb(C)}$ mg/L.\n\n**Quel est le volume de distribution, en litres ?**`, V, `$V = \\dfrac{D}{C_0} = \\dfrac{${nb(D)}}{${nb(C)}} = ${V}$ L.\n\nCe volume est **apparent** : il peut dépasser le volume du corps si le médicament se fixe dans les tissus.`], ['Concentration juste après l\'injection', `On injecte en une fois $${nb(D)}$ mg de médicament A par voie intraveineuse. Son volume de distribution est de $${V}$ L.\n\n**Quelle est la concentration initiale, en mg/L ?**`, C, `$C_0 = \\dfrac{D}{V} = \\dfrac{${nb(D)}}{${V}} = ${nb(C)}$ mg/L.\n\nContrôle : $${nb(C)}$ mg dans chacun des $${V}$ L font bien $${nb(D)}$ mg.`], ['Dose pour une concentration visée', `Le volume de distribution du médicament A est de $${V}$ L. On vise une concentration de $${nb(C)}$ mg/L juste après une injection intraveineuse.\n\n**Quelle dose faut-il injecter, en milligrammes ?**`, D, `$D = C_0 \\times V = ${nb(C)} \\times ${V} = ${nb(D)}$ mg.\n\nLe résultat dépend du volume de distribution du patient : ce modèle à un compartiment reste une approximation.`]][q];
    return ex(e[0], 'Relier dose, volume et concentration', e[1], e[2], 'Au moment de l\'injection, toute la dose se répartit dans le volume de distribution.', '$C_0 = \\dfrac{D}{V}$.', e[3]);
  };
const clair1 = () => {
    let k, V, Cl; do { k = pick([0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3]); V = pick([10, 20, 30, 40, 50, 60]); Cl = arr(k * V, 4); } while (Cl > 14);
    const q = Math.random() < 0.5;
    return q ? ex('Clairance à partir de k et V', 'Calculer une clairance', `Un médicament A a une constante d'élimination $k = ${nb(k)}$ h$^{-1}$ et un volume de distribution de $${V}$ L.\n\n**Quelle est sa clairance, en L/h ?**`, Cl, 'La clairance est le volume de sang totalement débarrassé du médicament par heure.', '$Cl = kV$.', `$Cl = ${nb(k)} \\times ${V} = ${nb(Cl)}$ L/h.\n\nContrôle des unités : h$^{-1}$ multiplié par des litres donne bien des L/h.`)
      : ex('Constante d\'élimination à partir de la clairance', 'Exploiter une clairance', `Un médicament A a une clairance de $${nb(Cl)}$ L/h et un volume de distribution de $${V}$ L.\n\n**Quelle est sa constante d'élimination $k$, en h$^{-1}$ ?**`, k, 'Pars de la relation entre clairance, constante d\'élimination et volume.', '$Cl = kV$, donc $k = \\dfrac{Cl}{V}$.', `$k = \\dfrac{${nb(Cl)}}{${V}} = ${nb(k)}$ h$^{-1}$.\n\nÀ clairance égale, un plus grand volume de distribution ralentit l'élimination : la demi-vie s'allonge.`);
  };
const biodispo = () => {
    const iv = pick([20, 40, 50, 80, 100, 120]), F = pick([0.25, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), or = iv * F;
    return ex('Biodisponibilité à dose égale', 'Calculer une biodisponibilité', `Une même dose de médicament A donne une aire sous la courbe de $${iv}$ mg·h/L par voie intraveineuse et de $${nb(or)}$ mg·h/L par voie orale.\n\n**Quelle est la biodisponibilité de la forme orale, en pourcentage ?**`, 100 * F,
      'La voie intraveineuse sert de référence : toute la dose atteint le sang.', '$F = \\dfrac{\\text{AUC orale}}{\\text{AUC intraveineuse}}$, à dose égale.',
      `$F = \\dfrac{${nb(or)}}{${iv}} = ${nb(F)}$, soit $${arr(100 * F)}$ %.\n\nLe reste, $${arr(100 - 100 * F)}$ % de la dose, n'a pas été absorbé ou a été éliminé avant d'atteindre la circulation générale.`);
  };
const jugerPK = () => {
    let D, V, T, Ci, k, Cl, A; do { D = pick([100, 200, 300, 400, 500]); V = pick([10, 20, 25, 40, 50]); T = pick([2, 3, 4, 6, 8, 12]); Ci = D / V; k = Math.log(2) / T; Cl = k * V; A = Ci / k; } while (!clair(k, 3) || !clair(Cl, 1) || !clair(A, 0) || Ci < 2 || Cl < 0.8);
    return juger('Une injection intraveineuse : juger des affirmations', 'Exploiter le modèle à un compartiment', `On injecte $${D}$ mg de médicament A en une fois. Son volume de distribution est de $${V}$ L et sa demi-vie de $${T}$ h (modèle à un compartiment). Calculatrice utile.`,
      () => [
        CI(D, V, Ci),
        C((y) => `Après $${3 * T}$ h, la concentration est de $${y}$ mg/L.`, Ci / 8, [arr(Ci / 6, 3), arr(Ci / 3, 3)], `Trois demi-vies : $\\dfrac{${nb(Ci)}}{2^{3}} = ${nb(Ci / 8)}$ mg/L.`),
        C((y) => `La constante d'élimination est d'environ $${y}$ h$^{-1}$.`, arr(k, 3), [arr(1 / T, 3), arr(T * Math.log(2), 3)], `$k = \\dfrac{\\ln 2}{${T}} \\approx ${nb(arr(k, 3))}$.`),
        C((y) => `La clairance est d'environ $${y}$ L/h.`, arr(Cl, 1), [arr(k, 1) || 0.1, arr(V / T, 1)], `$Cl = kV = \\dfrac{\\ln 2}{${T}} \\times ${V} \\approx ${nb(arr(Cl, 1))}$.`),
        C((y) => `L'aire sous la courbe est d'environ $${y}$ mg·h/L.`, arr(A), [arr(Ci * T), arr(A / 2)], `$\\dfrac{C_0}{k} = \\dfrac{${nb(Ci)} \\times ${T}}{\\ln 2} \\approx ${nb(arr(A))}$.`),
        P('Si l\'on double la dose, la demi-vie double.', false, 'La demi-vie ne dépend que de $k$. En doublant la dose, on ne gagne qu\'une demi-vie avant de retrouver la même concentration.'),
        P('Si l\'on double la dose, l\'aire sous la courbe double.', true, '$\\text{AUC} = \\dfrac{D}{Cl}$ est proportionnelle à la dose dans ce modèle.')
      ], 'Calcule d\'abord $C_0$ et $k$.', '$C_0 = \\dfrac{D}{V}$, $k = \\dfrac{\\ln 2}{t_{1/2}}$, $Cl = kV$, $\\text{AUC} = \\dfrac{D}{Cl}$.');
  };
const CI = (D, V, x) => C((y) => `La concentration initiale est de $${y}$ mg/L.`, x, [arr(V / D, 3), D], `$\\dfrac{${D}}{${V}} = ${nb(x)}$.`);
const aucCl = () => {
    let D, Cl, A; do { Cl = pick([2, 2.5, 4, 5, 6, 8, 10, 12]); A = pick([12.5, 20, 25, 40, 50, 60, 75, 80]); D = Cl * A; } while (D < 50 || D > 800 || !Number.isInteger(D));
    const q = Math.random() < 0.5, f = pick([2, 3, 4].filter((z) => arr(D / z, 1) === G.roundNum(D / z, 8)));
    return q ? ex('Clairance à partir de l\'aire sous la courbe', 'Exploiter une aire sous la courbe', `Après l'injection intraveineuse de $${D}$ mg de médicament A, l'aire sous la courbe de concentration, de $0$ à l'infini, vaut $${nb(A)}$ mg·h/L.\n\n**Quelle est la clairance du médicament, en L/h ?**`, Cl, 'L\'aire sous la courbe mesure l\'exposition totale au médicament.', '$\\text{AUC} = \\dfrac{D}{Cl}$.', `$Cl = \\dfrac{D}{\\text{AUC}} = \\dfrac{${D}}{${nb(A)}} = ${nb(Cl)}$ L/h.\n\nUnités : des mg divisés par des mg·h/L donnent des L/h.\n\nCette méthode ne demande de connaître ni $k$, ni le volume de distribution.`)
      : ex('Exposition et insuffisance rénale', 'Prévoir l\'effet d\'une clairance réduite', `Chez un sujet sain, $${D}$ mg de médicament A injectés donnent une aire sous la courbe de $${nb(A)}$ mg·h/L. Chez un patient insuffisant rénal, la clairance est divisée par $${f}$.\n\n**Quelle dose donnerait à ce patient la même exposition, en milligrammes ?**`, D / f, 'Que devient l\'aire sous la courbe si la dose ne change pas ?', '$\\text{AUC} = \\dfrac{D}{Cl}$ : pour garder le même quotient, on modifie la dose comme la clairance.', `Avec la même dose, l'exposition serait multipliée par $${f}$ : $${nb(A)} \\times ${f} = ${nb(A * f)}$ mg·h/L.\n\nPour retrouver $${nb(A)}$ mg·h/L, on divise la dose par $${f}$ : $\\dfrac{${D}}{${f}} = ${nb(arr(D / f, 2))}$ mg.\n\nC'est un calcul de modèle ; en pratique, l'adaptation d'une dose est une décision médicale.`);
  };
const lirePK = () => {
    const T = pick([2, 3, 4, 5]), c = pick([8, 16, 12, 20, 24, 40]), xm = 5 * T, ym = c * 1.25, py = c / 8, g = repere(xm, T / 2 === 1.5 || T / 2 === 2.5 ? T / 2 : T / 2, ym, py, 'temps (h)', 'C (mg/L)');
    const fig = svg(g.w, g.h, `Courbe d'élimination exponentielle, temps de 0 à ${xm} h, concentration en mg/L. Points marqués : (0 ; ${dec(c)}), (${T} ; ${dec(c / 2)}), (${2 * T} ; ${dec(c / 4)}).`, g.b + courbe(g, (x) => c * 2 ** (-x / T), 0, xm) + [0, 1, 2].map((i) => dot(g.X(i * T), g.Y(c / 2 ** i), ROUGE)).join(''));
    const q = Math.random() < 0.5, V = pick([5, 10, 20, 25]);
    return q ? ex('Demi-vie lue sur une courbe d\'élimination', 'Lire une courbe de concentration', `La courbe donne la concentration du médicament A après une injection intraveineuse.${fig}**Donne le couple (concentration initiale en mg/L ; demi-vie en h).**`, `(${txt(c)} ; ${T})`, 'La concentration initiale se lit au temps $0$.', 'Cherche le temps où la concentration est la moitié de la valeur initiale.', `Au temps $0$ : $C_0 = ${nb(c)}$ mg/L.\n\nLa moitié, $${nb(c / 2)}$ mg/L, est atteinte à $${T}$ h : $t_{1/2} = ${T}$ h.\n\nContrôle : à $${2 * T}$ h, la concentration est de $${nb(c / 4)}$ mg/L, encore divisée par $2$.`, { placeholder: '(C₀ ; demi-vie)' })
      : ex('Dose retrouvée sur une courbe', 'Lire une courbe de concentration', `La courbe donne la concentration du médicament A après une injection intraveineuse. Son volume de distribution est de $${V}$ L.${fig}**Quelle dose a été injectée, en milligrammes ?**`, c * V, 'Quelle concentration faut-il lire : au début ou à la fin ?', '$C_0 = \\dfrac{D}{V}$, avec $C_0$ lue au temps $0$.', `Au temps $0$, la courbe donne $C_0 = ${nb(c)}$ mg/L.\n\n$D = C_0 \\times V = ${nb(c)} \\times ${V} = ${nb(c * V)}$ mg.\n\nLe reste de la courbe renseigne sur l'élimination, pas sur la dose.`);
  };
const jugerPerf = () => {
    let R, Cl, S, T; do { Cl = pick([2, 4, 5, 8, 10]); S = pick([2, 4, 5, 8, 10, 12, 16, 20]); R = Cl * S; T = pick([2, 3, 4, 5]); } while (R > 100 || R < 8);
    const xm = 6 * T, g = repere(xm, T, S * 1.25, S / 4, 'temps (h)', 'C (mg/L)'), fig = svg(g.w, g.h, `Courbe d'une perfusion à débit constant. La concentration part de 0, vaut ${dec(S / 2)} mg/L à ${T} h et ${dec(3 * S / 4)} mg/L à ${2 * T} h, et tend vers le plateau ${dec(S)} mg/L (en pointillés).`, g.b + L(g.X(0), g.Y(S), g.X(xm), g.Y(S), { c: ROUGE, w: 1.5, d: '6 4' }) + courbe(g, (x) => S * (1 - 2 ** (-x / T)), 0, xm) + dot(g.X(T), g.Y(S / 2)) + dot(g.X(2 * T), g.Y(3 * S / 4)));
    return juger('Une perfusion continue : juger des affirmations', 'Interpréter une courbe de perfusion', `On perfuse le médicament A à débit constant, $${R}$ mg/h. La courbe donne la concentration en fonction du temps.${fig}`,
      () => [
        C((y) => `La demi-vie du médicament est de $${y}$ h.`, T, [2 * T, 5 * T], `La moitié du plateau est atteinte au bout d'une demi-vie : ici à $${T}$ h.`),
        C((y) => `La clairance est de $${y}$ L/h.`, Cl, [R * S, arr(S / R, 3)], `$Cl = \\dfrac{R_0}{C_{ss}} = \\dfrac{${R}}{${nb(S)}} = ${nb(Cl)}$.`),
        C((y) => `Avec un débit de $${2 * R}$ mg/h, le plateau serait de $${y}$ mg/L.`, 2 * S, [S, 4 * S], 'Le plateau est proportionnel au débit.'),
        P('Avec un débit double, on atteindrait la moitié du nouveau plateau deux fois plus vite.', false, 'Le temps pour atteindre la moitié du plateau est toujours la demi-vie : il ne dépend pas du débit.'),
        P('Au plateau, la quantité éliminée chaque heure est égale à la quantité perfusée.', true, 'La concentration ne varie plus : les entrées compensent les sorties.'),
        C((y) => `À $${3 * T}$ h, la concentration est à $${y}$ % du plateau.`, 87.5, [75, 100], `Il manque $\\dfrac{1}{2^{3}} = 12{,}5$ % du plateau après trois demi-vies.`),
        P('Si l\'on arrête la perfusion au plateau, la concentration devient nulle après deux demi-vies.', false, 'Il reste alors $\\dfrac{1}{4}$ de la concentration du plateau.')
      ], 'Repère le plateau, puis le temps où la moitié du plateau est atteinte.', '$C_{ss} = \\dfrac{R_0}{Cl}$ et $C(t) = C_{ss}\\left(1 - e^{-kt}\\right)$.');
  };
const cmaxRep = () => {
    const m = pick([1, 2, 3]), T = pick([4, 6, 8, 12]), V = pick([10, 20, 25, 40]), dC = pick([3, 6, 7, 9, 12, 14, 15, 21]), D = V * dC, q = 2 ** m, mx = dC * q / (q - 1), mn = mx / q;
    if (arr(mx, 2) !== G.roundNum(mx, 8) || arr(mn, 2) !== G.roundNum(mn, 8) || D > 600) return cmaxRep();
    return ex('Maximum et minimum à l\'équilibre', 'Étudier des injections répétées', `On injecte $${D}$ mg de médicament A toutes les $${m * T}$ h. Son volume de distribution est de $${V}$ L et sa demi-vie de $${T}$ h.\n\n**À l'équilibre, donne le couple (concentration juste après une injection ; concentration juste avant la suivante), en mg/L.**`, `(${txt(mx)} ; ${txt(mn)})`,
      `Combien de demi-vies y a-t-il entre deux injections ?`, `Chaque injection ajoute $\\dfrac{D}{V}$ ; entre deux injections, la concentration est divisée par $${q}$.`,
      `Chaque injection ajoute $\\dfrac{${D}}{${V}} = ${nb(dC)}$ mg/L.\n\nEntre deux injections, $${m}$ demi-vie${m > 1 ? 's' : ''} : la concentration est divisée par $${m > 1 ? `2^{${m}} = ` : ''}${q}$.\n\nÀ l'équilibre, $C_{\\max} = \\dfrac{C_{\\max}}{${q}} + ${nb(dC)}$, donc $C_{\\max} = ${nb(dC)} \\times \\dfrac{${q}}{${q - 1}} = ${nb(mx)}$ mg/L.\n\nJuste avant l'injection suivante : $\\dfrac{${nb(mx)}}{${q}} = ${nb(mn)}$ mg/L.\n\nContrôle : l'écart entre les deux vaut bien $${nb(dC)}$ mg/L.`, { placeholder: '(maximum ; minimum)' });
  };
const cmoyRep = () => {
    let D, F, Cl, t, v; do { D = pick([100, 200, 250, 400, 500, 600]); F = pick([0.5, 0.6, 0.75, 0.8, 0.9]); Cl = pick([2, 2.5, 4, 5, 8, 10]); t = pick([6, 8, 12, 24]); v = F * D / (Cl * t); } while (arr(v, 2) !== G.roundNum(v, 8) || v < 0.5 || v > 20);
    const q = Math.random() < 0.5;
    return q ? ex('Concentration moyenne à l\'équilibre', 'Étudier des prises répétées', `Un patient prend $${D}$ mg de médicament A par voie orale toutes les $${t}$ h. La biodisponibilité est de $${arr(100 * F)}$ % et la clairance de $${nb(Cl)}$ L/h.\n\n**Quelle est la concentration moyenne à l'équilibre, en mg/L ?**`, v, 'Calcule d\'abord la quantité qui atteint réellement le sang.', '$C_{\\text{moy}} = \\dfrac{F \\times D}{Cl \\times \\tau}$.', `Quantité absorbée par prise : $${nb(F)} \\times ${D} = ${nb(F * D)}$ mg, soit $\\dfrac{${nb(F * D)}}{${t}}$ mg par heure.\n\n$C_{\\text{moy}} = \\dfrac{${nb(F * D)}}{${nb(Cl)} \\times ${t}} = ${nb(v)}$ mg/L.\n\nC'est la formule du plateau d'une perfusion, avec le débit moyen de médicament.`)
      : ex('Dose pour une concentration moyenne visée', 'Adapter une dose', `On vise une concentration moyenne de $${nb(v)}$ mg/L à l'équilibre, avec une prise orale toutes les $${t}$ h. Le médicament A a une biodisponibilité de $${arr(100 * F)}$ % et une clairance de $${nb(Cl)}$ L/h.\n\n**Quelle dose faut-il à chaque prise, en milligrammes ?**`, D, 'Quelle quantité est éliminée entre deux prises, à la concentration visée ?', '$F \\times D = C_{\\text{moy}} \\times Cl \\times \\tau$.', `Quantité éliminée en $${t}$ h : $${nb(v)} \\times ${nb(Cl)} \\times ${t} = ${nb(arr(v * Cl * t, 4))}$ mg.\n\nCette quantité doit être absorbée à chaque prise : $${nb(F)} \\times D = ${nb(arr(v * Cl * t, 4))}$, donc $D = ${D}$ mg.\n\nLa dose avalée est plus grande que la dose éliminée, car une partie n'atteint pas le sang.`);
  };
const chainePK = () => {
    let c1, n, dt, V, k, Cl; do { n = pick([4, 8, 2]); c1 = n * pick([2, 3, 4, 5, 10]); dt = pick([4, 6, 8, 12]); V = pick([10, 20, 30, 40, 50]); k = Math.log(n) / dt; Cl = arr(k, 3) * V; } while (!clair(k, 3) || !clair(Cl, 1) || c1 - c1 / n === n);
    const c2 = c1 / n;
    return travail({
      sujet: 'clairance à partir de deux dosages', corriger: Math.random() < 0.5 && '**Quelle est la bonne clairance, en L/h, arrondie au dixième ?**',
      intro: `Après une injection intraveineuse de médicament A, on mesure $${c1}$ mg/L, puis $${c2}$ mg/L $${dt}$ h plus tard. Le volume de distribution est de $${V}$ L. On calcule la clairance.`,
      etapes: [
        { juste: () => n, faux: () => c1 - c2, dire: (v, f) => (f ? `comparaison des concentrations : $${c1} - ${c2} = ${v[0]}$` : `quotient des concentrations : $${c1} \\div ${c2} = ${v[0]}$`), pourquoi: 'L\'élimination est exponentielle : c\'est le **quotient** des concentrations qui compte, pas leur différence.' },
        { juste: (v) => arr(Math.log(v[0]), 3), dire: (v) => `logarithme népérien : $\\ln(${v[0]}) \\approx ${nb(v[1])}$` },
        { juste: (v) => arr(v[1] / dt, 3), faux: (v) => arr(v[1] * dt, 3), dire: (v, f) => (f ? `constante d'élimination : $${nb(v[1])} \\times ${dt} ${eg(v[1] * dt, 3)}$` : `constante d'élimination : $${nb(v[1])} \\div ${dt} ${eg(v[1] / dt, 3)}$`), pourquoi: '$k = \\dfrac{\\ln(C_1/C_2)}{\\Delta t}$ : on **divise** par la durée. Le résultat est en h$^{-1}$.' },
        { juste: (v) => arr(v[2] * V, 1), faux: (v) => arr(v[2] / V, 4), dire: (v, f) => (f ? `clairance : $${nb(v[2])} \\div ${V} ${eg(v[2] / V, 4)}$` : `clairance : $${nb(v[2])} \\times ${V} ${eg(v[2] * V, 1)}$`), pourquoi: '$Cl = kV$ : on **multiplie** par le volume. Le résultat doit être en L/h.' }
      ],
      indice: 'Contrôle l\'unité de chaque ligne.', indice2: '$k = \\dfrac{\\ln(C_1/C_2)}{\\Delta t}$ en h$^{-1}$, puis $Cl = kV$ en L/h.',
      controle: `De $${c1}$ à $${c2}$ mg/L, il y a $${Math.log2(n)}$ demi-vie${n > 2 ? 's' : ''} en $${dt}$ h : la demi-vie est de $${nb(arr(dt / Math.log2(n), 2))}$ h environ.`
    });
  };
const ordrePK = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer la formule du plateau', competence: 'Ordonner une démonstration', sujet: 'La concentration pendant une perfusion vérifie $C\'(t) = \\dfrac{R_0}{V} - kC(t)$ et $C(0) = 0$, avec $k > 0$. On veut démontrer que $C(t) = \\dfrac{R_0}{kV}\\left(1 - e^{-kt}\\right)$.',
    etapes: ['On reconnaît une équation de la forme $y\' = ay + b$, avec $a = -k$ et $b = \\dfrac{R_0}{V}$.', 'Ses solutions sont les fonctions $C(t) = Ke^{-kt} + \\dfrac{R_0}{kV}$, où $K$ est un réel.', 'On écrit la condition initiale : $0 = K + \\dfrac{R_0}{kV}$, donc $K = -\\dfrac{R_0}{kV}$.', 'On remplace $K$ et on met $\\dfrac{R_0}{kV}$ en facteur, ce qui donne la formule.'],
    retenir: 'Quand $t$ devient grand, $e^{-kt}$ tend vers $0$ et $C$ tend vers le plateau $\\dfrac{R_0}{kV}$.', indice: 'La condition initiale sert après la résolution générale.'
  }) : G._orderQuestion({
    titre: 'Démontrer le maximum à l\'équilibre', competence: 'Ordonner une démonstration', sujet: 'On injecte la même dose $D$ toutes les $\\tau$ heures. On admet qu\'un régime d\'équilibre s\'installe, et on note $C_{\\max}$ la concentration juste après chaque injection.',
    etapes: ['Entre deux injections, la concentration est multipliée par $e^{-k\\tau}$ : juste avant la suivante, elle vaut $C_{\\max}e^{-k\\tau}$.', 'L\'injection suivante ajoute $\\dfrac{D}{V}$ : la concentration devient $C_{\\max}e^{-k\\tau} + \\dfrac{D}{V}$.', 'À l\'équilibre, ce nouveau maximum est égal au précédent : $C_{\\max} = C_{\\max}e^{-k\\tau} + \\dfrac{D}{V}$.', 'On regroupe : $C_{\\max}\\left(1 - e^{-k\\tau}\\right) = \\dfrac{D}{V}$.', 'On divise par $1 - e^{-k\\tau}$, qui n\'est pas nul : $C_{\\max} = \\dfrac{D/V}{1 - e^{-k\\tau}}$.'],
    retenir: 'À l\'équilibre, ce qui est éliminé entre deux injections est exactement remplacé.', indice: 'On suit la concentration pendant un intervalle complet, puis on écrit l\'équilibre.'
  }));
const scieFig = (mx, mn, tau, n, ym, py) => { const g = repere(n * tau, tau / 2, ym, py, 'temps (h)', 'C (mg/L)'); let b = g.b; for (let i = 0; i < n; i++) { b += courbe(g, (x) => mx * (mn / mx) ** ((x - i * tau) / tau), i * tau, (i + 1) * tau); if (i) b += L(g.X(i * tau), g.Y(mn), g.X(i * tau), g.Y(mx), { c: BLEU, w: 2.5 }); } return svg(g.w, g.h, `Concentration en dents de scie à l'équilibre : toutes les ${tau} h, elle remonte à ${dec(mx)} mg/L puis redescend à ${dec(mn)} mg/L.`, b); };
const jugerRep = () => {
    const m = pick([1, 2]), q = 2 ** m, mn = pick([2, 3, 4, 5]), mx = mn * q, tau = pick([6, 8, 12]), V = pick([10, 20, 25, 40]), T = tau / m, D = (mx - mn) * V, py = mx > 12 ? 4 : mx > 6 ? 2 : 1;
    return juger('Prises répétées : juger des affirmations', 'Interpréter une courbe à l\'équilibre', `On injecte la même dose de médicament A à intervalles réguliers. Le volume de distribution est de $${V}$ L. La courbe est tracée une fois l'équilibre atteint ; le temps est compté à partir d'une injection.${scieFig(mx, mn, tau, 3, py * Math.ceil(mx * 1.15 / py), py)}`,
      () => [
        C((y) => `On injecte une dose toutes les $${y}$ h.`, tau, [tau / 2, 2 * tau], `La concentration remonte brutalement toutes les $${tau}$ h.`),
        C((y) => `La demi-vie du médicament est de $${y}$ h.`, T, [2 * T, T / 2], `En $${tau}$ h, la concentration est divisée par $${q}$ : $${m}$ demi-vie${m > 1 ? 's' : ''}.`),
        C((y) => `Chaque dose est de $${y}$ mg.`, D, [mx * V, mn * V === D ? 2 * mx * V : mn * V], `Une injection ajoute $${mx} - ${mn} = ${mx - mn}$ mg/L, dans $${V}$ L : $${D}$ mg.`),
        P(`Si l'on saute une injection, la concentration descend à $${nb(mn / q)}$ mg/L avant l'injection suivante.`, true, `Pendant $${tau}$ h de plus, elle est encore divisée par $${q}$ : $\\dfrac{${mn}}{${q}} = ${nb(mn / q)}$.`),
        P('Avec une dose deux fois plus faible, injectée deux fois plus souvent, l\'écart entre maximum et minimum serait plus petit.', true, 'Chaque injection ajouterait deux fois moins de médicament, pour la même concentration moyenne.'),
        P('Si l\'on double la dose, l\'équilibre est atteint plus vite.', false, 'Les concentrations doublent, mais le délai ne dépend que de la demi-vie.'),
        P(`La concentration moyenne est exactement $\\dfrac{${mx} + ${mn}}{2} = ${nb((mx + mn) / 2)}$ mg/L.`, false, 'La décroissance est exponentielle, donc plus rapide au début : la moyenne sur un intervalle est plus petite que le milieu.')
      ], 'Lis le maximum, le minimum et l\'intervalle entre deux injections.', 'Une injection ajoute $\\dfrac{D}{V} = C_{\\max} - C_{\\min}$ ; entre deux injections, la concentration est multipliée par $e^{-k\\tau}$.');
  };
const intervalle = () => {
    let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
    return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
      'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
      `$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
  };
const demiVieEff = () => {
    const [a, b, e] = pick([[6, 3, 2], [6, 12, 4], [8, 24, 6], [12, 4, 3], [10, 15, 6], [20, 5, 4], [30, 6, 5], [24, 12, 8], [6, 6, 3], [36, 18, 12], [60, 12, 10], [40, 10, 8]]);
    return ex('Demi-vie effective d\'un traceur', 'Combiner deux éliminations', `Un traceur radioactif a une demi-vie physique de $${a}$ h. L'organisme l'élimine en plus avec une demi-vie biologique de $${b}$ h.\n\n**Quelle est la demi-vie effective du traceur dans l'organisme, en heures ?**`, e,
      'Les deux phénomènes agissent en même temps : ce sont leurs constantes qui s\'additionnent.', '$k_{\\text{total}} = \\dfrac{\\ln 2}{T_1} + \\dfrac{\\ln 2}{T_2}$, donc $\\dfrac{1}{T} = \\dfrac{1}{T_1} + \\dfrac{1}{T_2}$.',
      `$\\dfrac{1}{T} = \\dfrac{1}{${a}} + \\dfrac{1}{${b}} = \\dfrac{${a + b}}{${a * b}}$, donc $T = \\dfrac{${a * b}}{${a + b}} = ${e}$ h.\n\nContrôle : la demi-vie effective est plus courte que chacune des deux, $${a}$ h et $${b}$ h. Additionner les demi-vies donnerait une disparition plus lente, ce qui est absurde.`);
  };
const clOrale = () => {
    let D, F, A, Cl; do { D = pick([200, 250, 400, 500, 600, 800]); F = pick([0.4, 0.5, 0.6, 0.75, 0.8]); A = pick([20, 25, 30, 40, 50, 60]); Cl = F * D / A; } while (arr(Cl, 1) !== G.roundNum(Cl, 8) || Cl < 1.5 || Cl > 15);
    const V = pick([20, 30, 40, 50]), T = Math.log(2) * V / Cl, q = Math.random() < 0.5; if (!clair(T, 1)) return clOrale();
    return q ? ex('Clairance après une prise orale', 'Tenir compte de la biodisponibilité', `Une prise orale de $${D}$ mg de médicament A, de biodisponibilité $${arr(100 * F)}$ %, donne une aire sous la courbe de $${A}$ mg·h/L.\n\n**Quelle est la clairance, en L/h ?**`, Cl, 'Toute la dose avalée n\'atteint pas la circulation générale.', '$Cl = \\dfrac{F \\times D}{\\text{AUC}}$.', `Dose qui atteint le sang : $${nb(F)} \\times ${D} = ${nb(F * D)}$ mg.\n\n$Cl = \\dfrac{${nb(F * D)}}{${A}} = ${nb(Cl)}$ L/h.\n\nOublier la biodisponibilité donnerait $${nb(arr(D / A, 2))}$ L/h environ : la clairance serait surestimée.`)
      : ex('De l\'exposition à la demi-vie', 'Enchaîner plusieurs relations', `Une prise orale de $${D}$ mg de médicament A, de biodisponibilité $${arr(100 * F)}$ %, donne une aire sous la courbe de $${A}$ mg·h/L. Le volume de distribution est de $${V}$ L.\n\n**Quelle est la demi-vie d'élimination, en heures ?**${calc(1)}`, arr(T, 1), 'Cherche d\'abord la clairance, puis la constante d\'élimination.', '$Cl = \\dfrac{F \\times D}{\\text{AUC}}$, $k = \\dfrac{Cl}{V}$, $t_{1/2} = \\dfrac{\\ln 2}{k}$.', `$Cl = \\dfrac{${nb(F)} \\times ${D}}{${A}} = ${nb(Cl)}$ L/h.\n\n$k = \\dfrac{${nb(Cl)}}{${V}} ${eg(Cl / V, 4)}$ h$^{-1}$.\n\n$t_{1/2} = \\dfrac{\\ln 2}{k} = \\dfrac{${V} \\times \\ln 2}{${nb(Cl)}} ${eg(T, 1)}$ h.\n\nLa demi-vie dépend à la fois de la clairance et du volume : elle ne suffit pas à décrire la capacité d'élimination.`);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-10'(tier) {
      return tire(tier, { 1: [c0, clair1, biodispo], 2: [jugerPK, aucCl, lirePK], 3: [jugerPerf, cmaxRep, cmoyRep, chainePK, chainePK, ordrePK], 4: [jugerRep, intervalle, demiVieEff, clOrale] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-10"] = "a943a5";
