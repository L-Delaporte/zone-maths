// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
erreur_TA6() {
      const m = rnd(2, 5), a = 3 * m, b = rnd(2, 9);
      return {
        type: 'relations', sujet: 'chercher une primitive', intro: `Soit $f(x) = ${a}x^2 + ${b}$. ${nom()} cherche la primitive $F$ de $f$ telle que $F(0) = 0$.`, fausse: 2, v: { xs: XS, F: (x) => m * x ** 3 + b * x },
        lignes: [{ t: `Une primitive de $x \\mapsto ${b}$ est $x \\mapsto ${b}x$.`, c: `${b} = ${b}` }, { t: `Une primitive de $x \\mapsto ${a}x^2$ est $x \\mapsto ${a}x^3$.`, c: `${a}*3 = ${a}` }, `$F(x) = ${poly(a, 0, b, 0)}$`],
        pourquoi: `La dérivée de $${a}x^3$ est $${3 * a}x^2$, et non $${a}x^2$ : il faut diviser par $3$.`,
        correction: `Une primitive de $x \\mapsto ${a}x^2$ est $x \\mapsto ${m}x^3$, donc $F(x) = ${poly(m, 0, b, 0)}$.`,
        demande: 'Quelle est l\'expression juste de $F(x)$ ?', reponse: poly(m, 0, b, 0), cible: 'F(x)', plus: { answerType: 'developpement', placeholder: 'Par exemple 2x^3 + 5x' },
        indice: 'Dérive chaque résultat proposé.', indice2: 'Une primitive de $x \\mapsto x^n$ est $x \\mapsto \\frac{x^{n+1}}{n+1}$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA6"] = "d78987";
