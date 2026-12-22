// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2N2(tier) {
    const xq = this._lyX('2N2', tier, [1, 2, 1, 2][tier - 1]);
    if (xq) return xq;
    const L = (a, b) => this._2nd_lin(a, b);
    if (tier === 1) {
      const a = this.randInt(1, 6);
      const b = this.randNonZero(-9, 9);
      const A = `${L(a, b)}^2`;
      const ans = this.polyX([a * a, 2 * a * b, b * b]);
      return this._xa([this._xdev([a * a, 2 * a * b, b * b]), this._XDEV, null, 'developpement'], '2N2', 1, b > 0 ? 'Développement : carré d\'une somme' : 'Développement : carré d\'une différence',
        b > 0 ? 'Appliquer $(u + v)^2 = u^2 + 2uv + v^2$' : 'Appliquer $(u - v)^2 = u^2 - 2uv + v^2$',
        `Développer et réduire l'expression : $A = ${A}$.`,
        `$${ans}$`,
        [`$${this.polyX([a * a, 0, b * b])}$`, `$${this.polyX([a * a, -2 * a * b, b * b])}$`, `$${this.polyX([a, 2 * a * b, b * b])}$`, `$${this.polyX([a * a, a * b, b * b])}$`, `$${this.polyX([a * a, 0, -b * b])}$`],
        b > 0 ? 'Identité remarquable : $(u + v)^2 = u^2 + 2uv + v^2$.' : 'Identité remarquable : $(u - v)^2 = u^2 - 2uv + v^2$.',
        `Ici $u = ${this.coefStr(a, 'x')}$ et $v = ${Math.abs(b)}$ : le double produit vaut $2 \\times ${a === 1 ? 'x' : `${a}x`} \\times ${Math.abs(b)} = ${this.coefStr(2 * a * Math.abs(b), 'x')}$.`,
        `$A = ${A} = ${a === 1 ? 'x^2' : `(${a}x)^2`} ${b > 0 ? '+' : '-'} 2 \\times ${a === 1 ? 'x' : `${a}x`} \\times ${Math.abs(b)} + ${Math.abs(b)}^2 = ${ans}$.`
      );
    }
    if (tier === 2) {
      if (Math.random() < 0.4) {
        const a = this.randInt(1, 7);
        const b = this.randInt(1, 9);
        const B = `${L(a, -b)}${L(a, b)}`;
        const ans = this.polyX([a * a, 0, -b * b]);
        return this._xa([this._xdev([a * a, 0, -b * b]), this._XDEV, null, 'developpement'], '2N2', 2, 'Différence de deux carrés',
          'Développer avec $(u - v)(u + v) = u^2 - v^2$',
          `Développer et réduire l'expression : $B = ${B}$.`,
          `$${ans}$`,
          [`$${this.polyX([a * a, 0, b * b])}$`, `$${this.polyX([a * a, -2 * a * b, -b * b])}$`, `$${this.polyX([a, 0, -b * b])}$`, `$${this.polyX([a * a, -2 * a * b, b * b])}$`],
          'Formule : $(u - v)(u + v) = u^2 - v^2$.',
          'Les termes en $x$ s\'annulent.',
          `$B = ${a === 1 ? 'x^2' : `(${a}x)^2`} - ${b}^2 = ${ans}$.`
        );
      }
      const a = this.randNonZero(-5, 5);
      const b = this.randNonZero(-7, 7);
      const c = this.randNonZero(-5, 5);
      const d = this.randNonZero(-7, 7);
      const B = `${L(a, b)}${L(c, d)}`;
      const ans = this.polyX([a * c, a * d + b * c, b * d]);
      return this._xa([this._xdev([a * c, a * d + b * c, b * d]), this._XDEV, null, 'developpement'], '2N2', 2, 'Double distributivité',
        'Développer un produit de deux facteurs affines',
        `Développer et réduire l'expression : $B = ${B}$.`,
        `$${ans}$`,
        [`$${this.polyX([a * c, 0, b * d])}$`, `$${this.polyX([a * c, a * d - b * c, b * d])}$`, `$${this.polyX([a * c, a * d + b * c, -b * d])}$`, `$${this.polyX([a + c, a * d + b * c, b * d])}$`, `$${this.polyX([a * c, a * b + c * d, b * d])}$`, `$${this.polyX([a * c, 2 * a * d, b * d])}$`, `$${this.polyX([-a * c, a * d + b * c, b * d])}$`, `$${this.polyX([a * c, a * d + b * c, b + d])}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
        'Chaque terme du premier facteur multiplie chaque terme du second.',
        `$B = ${this.coefStr(a, 'x')} \\times ${this.paren(this.coefStr(c, 'x'))} + ${this.coefStr(a, 'x').replace(/^/, '')} \\times ${this.paren(d)} + ${this.paren(b)} \\times ${this.paren(this.coefStr(c, 'x'))} + ${this.paren(b)} \\times ${this.paren(d)}$.`.replace(/\+ -/g, '+ (-').replace(/\(-([^)]*?) \\times/g, '(-$1) \\times'),
        `$B = ${this.poly([[a * c, 'x^2'], [a * d, 'x'], [b * c, 'x'], [b * d, '']])} = ${ans}$.`
      );
    }
    if (tier === 3) {
      let a, b, c, d, e, f, minus, inner;
      do {
        a = this.randInt(1, 5);
        b = this.randNonZero(-7, 7);
        c = this.randInt(1, 4);
        d = this.randNonZero(-6, 6);
        e = this.randInt(1, 4);
        f = this.randNonZero(-6, 6);
        minus = Math.random() < 0.45;
        inner = minus ? [c - e, d - f] : [c + e, d + f];
      } while (inner[0] === 0 || inner[1] === 0 || this.gcd(a, Math.abs(b)) !== 1 || this.gcd(Math.abs(inner[0]), Math.abs(inner[1])) !== 1);
      const F = L(a, b);
      const C = `${F}${L(c, d)} ${minus ? '-' : '+'} ${F}${L(e, f)}`;
      const ans = `${F}${L(inner[0], inner[1])}`;
      const wrongMinus = minus ? `${F}${L(c - e, d + f)}` : `${F}${L(c + e, d - f)}`;
      return this._xa([this._xprod(1, [[a, b], inner]).plain, this._XFAC, null, 'factorisation'], '2N2', 3, 'Factorisation par un facteur commun',
        'Identifier et mettre en facteur une expression commune',
        `Factoriser l'expression : $C = ${C}$.`,
        `$${ans}$`,
        [`$${wrongMinus}$`, `$${F}${L(c * e, d * f)}$`, `$${L(a, -b)}${L(inner[0], inner[1])}$`, `$${F}^2${L(inner[0], inner[1])}$`, `$${F}${L(inner[0], -inner[1])}$`],
        `Le facteur commun est $${F}$.`,
        minus ? 'Attention au signe « - » devant le second produit : il change tous les signes du second facteur.' : 'Mets en facteur, puis réduis le crochet.',
        `$C = ${F}[${this.poly([[c, 'x'], [d, '']])} ${minus ? `- (${this.poly([[e, 'x'], [f, '']])})` : `+ ${this.poly([[e, 'x'], [f, '']])}`}] = ${ans}${inner[0] < 0 || (inner[0] === a && inner[1] === b) ? ` = ${this._xprod(1, [[a, b], inner]).tex}` : ''}$.`.replace(/\+ -/g, '- ')
      );
    }
    const a = this.randInt(1, 4);
    const b = this.randNonZero(-6, 6);
    if (Math.random() < 0.5) {
      const k = this.randInt(1, 7);
      const D = `${L(a, b)}^2 - ${k * k}`;
      const raw = `${L(a, b - k)}${L(a, b + k)}`;
      const full = this._xprod(1, [[a, b - k], [a, b + k]]);
      const ans = full.tex;
      return this._xa([full.plain, this._XFAC, null, 'factorisation'], '2N2', 4, 'Factorisation : différence de deux carrés',
        'Reconnaître $u^2 - v^2 = (u - v)(u + v)$ avec $u$ composé',
        `Factoriser l'expression : $D = ${D}$.`,
        `$${ans}$`,
        [`$${L(a, -k)}${L(a, k)}$`, `$${L(a, b - k * k)}${L(a, b)}$`, `$${L(a, b + k)}^2$`, `$${L(a, b - k)}^2$`, `$${L(a, -b - k)}${L(a, -b + k)}$`],
        `Écris $${k * k} = ${k}^2$ et applique $u^2 - v^2 = (u - v)(u + v)$.`,
        `Ici $u = ${this.poly([[a, 'x'], [b, '']])}$ et $v = ${k}$.`,
        `$D = [${L(a, b)} - ${k}][${L(a, b)} + ${k}] = ${raw}${raw !== ans ? ` = ${ans}` : ''}$.${this._x2N2fin(full, [[a, b - k], [a, b + k]])}`
      );
    }
    let c = this.randInt(1, 4);
    while (c === a) c = this.randInt(1, 4);
    const d = this.randNonZero(-6, 6);
    if (b === d && a === c) return this.gen_2N2(4);
    const D = `${L(a, b)}^2 - ${L(c, d)}^2`;
    const f1 = [a - c, b - d];
    const f2 = [a + c, b + d];
    const raw = `${L(f1[0], f1[1])}${L(f2[0], f2[1])}`;
    const full = this._xprod(1, [f1, f2]);
    const ans = full.tex;
    return this._xa([full.plain, this._XFAC, null, 'factorisation'], '2N2', 4, 'Factorisation : différence de deux carrés',
      'Factoriser $u^2 - v^2$ avec deux expressions affines',
      `Factoriser l'expression : $D = ${D}$.`,
      `$${ans}$`,
      [`$${L(a - c, b + d)}${L(a + c, b - d)}$`, `$${L(f1[0], f1[1])}^2$`, `$${L(a - c, b - d)}${L(a - c, b + d)}$`, `$${L(a + c, b + d)}^2$`, `$${L(a * a - c * c, b * b - d * d)}$`],
      'Applique $u^2 - v^2 = (u - v)(u + v)$ sans développer.',
      `Ici $u = ${this.poly([[a, 'x'], [b, '']])}$ et $v = ${this.poly([[c, 'x'], [d, '']])}$ ; attention aux parenthèses dans $u - v$.`,
      `$D = [${L(a, b)} - ${L(c, d)}][${L(a, b)} + ${L(c, d)}] = ${raw}${raw !== ans ? ` = ${ans}` : ''}$.${this._x2N2fin(full, [f1, f2])}`
    );
  },
_XFAC: 'Écrire la forme factorisée.',
_XDEV: 'Écrire l\'expression développée et réduite.',
_xdev(coeffs) {
    return this.polyX(coeffs).replace(/\s+/g, '');
  },
_xprod(k, facs) {
    const fs = [];
    for (const [a, b] of facs) {
      const g = (this.gcd(Math.abs(a), Math.abs(b)) || 1) * (a < 0 ? -1 : 1);
      k *= g;
      fs.push([a / g, b / g]);
    }
    const groups = [];
    for (const f of fs) {
      const gr = groups.find((x) => x.f[0] === f[0] && x.f[1] === f[1]);
      if (gr) gr.n++; else groups.push({ f, n: 1 });
    }
    groups.sort((u, v) => (u.f[1] === 0 ? 0 : 1) - (v.f[1] === 0 ? 0 : 1));
    const body = groups.map(({ f, n }) => {
      const base = f[1] === 0 && f[0] === 1 ? 'x' : `(${this.poly([[f[0], 'x'], [f[1], '']])})`;
      return n > 1 ? `${base}^${n}` : base;
    }).join('');
    const tex = `${k === 1 ? '' : k === -1 ? '-' : k}${body}`;
    return { tex, plain: tex.replace(/\s+/g, ''), k };
  },
_x2N2dev() {
    const k = this.randNonZero(-5, 6);
    const a = this.randNonZero(-5, 5);
    const b = this.randNonZero(-7, 7);
    const m = this.randInt(1, 5);
    const c = this.randNonZero(-5, 5);
    const d = this.randNonZero(-7, 7);
    const A = k * a - m * c;
    const B = k * b - m * d;
    if (A === 0) return this._x2N2dev();
    const e = `${k === 1 ? '' : k === -1 ? '-' : k}${this._2nd_lin(a, b)} - ${m === 1 ? '' : m}${this._2nd_lin(c, d)}`;
    const q = this.makeExact('2N2', 1, 'Développer et réduire',
      'Distribuer un facteur et un signe « - » devant une parenthèse',
      `Développer et réduire $E = ${e}$.\n**${this._XDEV}**`,
      this._xdev([A, B]),
      'Distribue chaque facteur sur la parenthèse qui le suit.',
      'Le signe « - » devant la seconde parenthèse change le signe de chacun de ses termes.',
      `$E = ${this.poly([[k * a, 'x'], [k * b, '']])} ${m === 1 ? '-' : `- ${m} \\times`} (${this.poly([[c, 'x'], [d, '']])})$ $= ${this.poly([[k * a, 'x'], [k * b, '']])} ${this.poly([[-m * c, 'x'], [-m * d, '']]).replace(/^(?!-)/, '+ ').replace(/^-/, '- ')} = ${this.poly([[A, 'x'], [B, '']])}$.`,
      { instruction: false });
    q.answerType = 'developpement';
    return q;
  },
_x2N2fac() {
    const g = this.randInt(1, 6);
    let p = this.randInt(1, 6);
    let q = this.randNonZero(-9, 9);
    while (this.gcd(p, Math.abs(q)) !== 1) { p = this.randInt(1, 6); q = this.randNonZero(-9, 9); }
    const a = g * p;
    const b = g * q;
    const ex = this.makeExact('2N2', 2, 'Factoriser $ax^2 + bx$',
      'Mettre en facteur le plus grand facteur commun',
      `Factoriser au maximum $F = ${this.polyX([a, b, 0])}$.\n**${this._XFAC}**`,
      this._xprod(g, [[1, 0], [p, q]]).plain,
      'Les deux termes contiennent le facteur $x$.',
      `Cherche aussi le plus grand diviseur commun de $${a}$ et $${Math.abs(b)}$.`,
      `$${this.polyX([a, b, 0])} = ${g === 1 ? '' : g}x \\times ${this.coefStr(p, 'x')} ${q > 0 ? '+' : '-'} ${g === 1 ? '' : g}x \\times ${Math.abs(q)} = ${g === 1 ? '' : g}x${this._2nd_lin(p, q)}$ : les coefficients $${p}$ et $${q}$ restant dans la parenthèse n'ont plus de diviseur commun autre que 1, la factorisation est complète.`,
      { instruction: false });
    ex.answerType = 'factorisation';
    return ex;
  },
_x2N2fin(full, facs) {
    const affines = facs.filter((f) => f[1] !== 0);
    if (affines.some((f) => this.gcd(Math.abs(f[0]), Math.abs(f[1])) > 1)) return ' On met en facteur les nombres communs aux coefficients de chaque facteur pour obtenir la forme factorisée complète.';
    if (full.k < 0 && affines.some((f) => f[0] < 0)) return ' On a seulement sorti le signe « - » devant le produit.';
    return '';
  },
_x2N2den() {
    const p = this.randNonZero(-7, 7);
    const a = this.randNonZero(-9, 9);
    const b = this.randNonZero(-6, 6);
    const lin = this.poly([[1, 'x'], [p, '']]);
    const minus = b < 0;
    const m = b;
    const n = a + b * p;
    return this.makeExact('2N2', 3, 'Réduire au même dénominateur',
      'Écrire une somme sous la forme d\'un seul quotient',
      `Pour $x \\neq ${-p}$, écrire $B = \\dfrac{${a}}{${lin}} ${minus ? '-' : '+'} ${Math.abs(b)}$ sous la forme $\\dfrac{mx + n}{${lin}}$. Saisir $(m ; n)$.`,
      `(${m};${n})`,
      `Écris $${Math.abs(b)} = \\dfrac{${Math.abs(b)}(${lin})}{${lin}}$.`,
      'Additionne (ou soustrais) les numérateurs une fois le dénominateur commun obtenu.',
      `$B = \\dfrac{${a}}{${lin}} ${minus ? '-' : '+'} \\dfrac{${Math.abs(b)}(${lin})}{${lin}} = \\dfrac{${a} ${minus ? '-' : '+'} (${this.poly([[Math.abs(b), 'x'], [Math.abs(b) * p, '']])})}{${lin}} = \\dfrac{${this.poly([[m, 'x'], [n, '']])}}{${lin}}$. Donc $(m ; n) = (${m} ; ${n})$.`,
      { instruction: 'Saisir (m ; n), par exemple (2;-5).' });
  },
_x2N2form() {
    const al = this.randNonZero(-6, 6);
    let k = this.randInt(1, 7);
    while (k === Math.abs(al)) k = this.randInt(1, 7);
    const dev = this.polyX([1, -2 * al, al * al - k * k]);
    const can = `${this._2nd_lin(1, -al)}^2 - ${k * k}`;
    const fac = `${this._2nd_lin(1, -al - k)}${this._2nd_lin(1, -al + k)}`;
    const ask = this.randInt(0, 2);
    const q = ['Calculer $f(0)$.', 'Résoudre $f(x) = 0$.', `Calculer $f(${al})$.`][ask];
    const ans = [String(al * al - k * k), `(${al - k};${al + k})`, String(-k * k)][ask];
    const form = ['développée', 'factorisée', 'avec un carré'][ask];
    const sol = [
      `Avec la forme développée, $f(0)$ est le terme constant : $f(0) = ${al * al - k * k}$.`,
      `Avec la forme factorisée : $f(x) = 0 \\iff x ${this.formatSign(-al - k)} = 0$ ou $x ${this.formatSign(-al + k)} = 0$, soit $x = ${al + k}$ ou $x = ${al - k}$.`,
      `Avec l'écriture contenant un carré : $f(${al}) = (${al} - ${this.paren(al)})^2 - ${k * k} = 0 - ${k * k} = ${-k * k}$.`
    ][ask];
    return this.makeExact('2N2', 4, 'Choisir la forme adaptée',
      'Choisir l\'écriture la plus adaptée à la question',
      `On admet que, pour tout réel $x$ : $f(x) = ${dev} = ${can} = ${fac}$. En choisissant la forme la plus adaptée, ${q.charAt(0).toLowerCase() + q.slice(1)}`,
      ans,
      'Chaque forme est adaptée à un type de question.',
      `Ici, la forme ${form} donne la réponse presque sans calcul.`,
      sol,
      { instruction: ask === 1 ? 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).' : 'Saisir un nombre entier.' });
  },
_x2N2car() {
    let a; let b;
    do { a = this.randInt(1, 5); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
    const s = Math.random() < 0.5 ? 1 : -1;
    const k = this.randChoice([1, 1, 1, 1, 1, 1, 1, 2, 3, 5, -1, -2]);
    const C = this.polyX([k * a * a, 2 * k * s * a * b, k * b * b]);
    const T = this.polyX([a * a, 2 * s * a * b, b * b]);
    const ax = a === 1 ? 'x' : `${a}x`;
    const sq = a === 1 ? 'x^2' : `(${a}x)^2`;
    const lin = this.poly([[a, 'x'], [s * b, '']]);
    const kS = k === 1 ? '' : k === -1 ? '-' : String(k);
    const full = this._xprod(k, [[a, s * b], [a, s * b]]);
    const ex = this.makeExact('2N2', 3, 'Factorisation : carré parfait',
      'Reconnaître une identité remarquable $a^2 \\pm 2ab + b^2$',
      `Factoriser au maximum $C = ${C}$.\n**${this._XFAC}**`,
      full.plain,
      `${k === 1 ? '' : `Mets d'abord $${k === -1 ? '-1' : k}$ en facteur, puis reconnais`}${k === 1 ? 'Reconnais' : ''} l'identité remarquable $a^2 ${s > 0 ? '+' : '-'} 2ab + b^2 = (a ${s > 0 ? '+' : '-'} b)^2$.`,
      `${k === 1 ? '' : `$C = ${kS}(${T})$. `}${a === 1 ? '' : `$${a * a}x^2 = ${sq}$ et `}$${b * b} = ${b}^2$ : vérifie le double produit $2 \\times ${ax} \\times ${b}$.`,
      `${k === 1 ? '' : `$C = ${kS}(${T})$ et `}$${T} = ${sq} ${s > 0 ? '+' : '-'} 2 \\times ${ax} \\times ${b} + ${b}^2 = (${lin})^2$, donc $C = ${full.tex}$.`,
      { instruction: false });
    ex.answerType = 'factorisation';
    return ex;
  },
_x2N2dcar(tier) {
    let a; let b; let c; let d;
    do {
      a = this.randInt(1, 4); c = this.randInt(1, 4); b = this.randInt(-6, 6); d = this.randInt(-6, 6);
    } while (a === c || (b === 0 && d === 0) || b - d === 0 || b + d === 0);
    const L1 = this.poly([[a, 'x'], [b, '']]); const L2 = this.poly([[c, 'x'], [d, '']]);
    const facs = [[a - c, b - d], [a + c, b + d]];
    const full = this._xprod(1, facs);
    const f1 = this.poly([[a - c, 'x'], [b - d, '']]); const f2 = this.poly([[a + c, 'x'], [b + d, '']]);
    const ex = this.makeExact('2N2', tier, 'Factorisation : différence des carrés de deux binômes',
      'Reconnaître et factoriser une expression de la forme $A^2 - B^2$',
      `Factoriser au maximum $F = (${L1})^2 - (${L2})^2$.\n**${this._XFAC}**`,
      full.plain,
      'Reconnais l\'identité remarquable $A^2 - B^2 = (A - B)(A + B)$.',
      `Avec $A = ${L1}$ et $B = ${L2}$ : $F = \\left[(${L1}) - (${L2})\\right]\\left[(${L1}) + (${L2})\\right]$. Réduis chaque crochet.`,
      `$F = \\left[(${L1}) - (${L2})\\right]\\left[(${L1}) + (${L2})\\right] = (${f1})(${f2})$, soit $F = ${full.tex}$.${this._x2N2fin(full, facs)}`,
      { instruction: false });
    ex.answerType = 'factorisation';
    return ex;
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N2': { 1: ['_x2N2dev'], 2: ['_x2N2fac'], 3: ['_x2N2den', '_x2N2car'], 4: ['_x2N2form', '_x2N2dcar'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N2() {
      const a = rnd(2, 5), b = rnd(2, 7), c = rnd(2, 9);
      if (Math.random() < 0.6) {
        return {
          type: 'calcul', sujet: 'carré d\'une différence', intro: `Voici le développement ${de(nom())}.`, fausse: 2,
          lignes: [`$(${a}x - ${b})^2 + ${c}x$`, `$= ${a * a}x^2 - ${b * b} + ${c}x$`, `$= ${poly(a * a, c, -b * b)}$`],
          pourquoi: `$(a - b)^2 = a^2 - 2ab + b^2$ : il manque le double produit, et le carré de $${b}$ est précédé du signe $+$.`,
          correction: `$(${a}x - ${b})^2 = ${poly(a * a, -2 * a * b, b * b)}$, donc l'expression est égale à $${poly(a * a, c - 2 * a * b, b * b)}$.`,
          demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: poly(a * a, c - 2 * a * b, b * b), plus: { answerType: 'developpement', placeholder: 'Par exemple x^2 - 5x + 4' },
          indice: 'Teste les lignes avec $x = 0$.', indice2: 'Écris le carré comme un produit de deux parenthèses.'
        };
      }
      const k = rnd(2, 9), m = k * rnd(2, 5);
      return {
        type: 'calcul', sujet: 'simplifier un quotient', intro: `Voici la simplification ${de(nom())}.`, fausse: 2,
        lignes: [`$${fr(`${k}x + ${m}`, k)}$`, `$= x + ${m}$`],
        pourquoi: `On ne peut simplifier que par un **facteur** du numérateur entier : $${k}x + ${m} = ${k}(x + ${m / k})$.`,
        correction: `$${fr(`${k}(x + ${m / k})`, k)} = x + ${m / k}$.`,
        demande: 'Quelle est l\'expression simplifiée juste ?', reponse: `x + ${m / k}`, plus: { answerType: 'developpement', placeholder: 'Par exemple x + 8' },
        indice: 'Teste les deux lignes avec $x = 0$.', indice2: 'Factorise le numérateur avant de simplifier.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N2"] = "73cef3";
