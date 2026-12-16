// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
const DEDICATED = {
'sante-05'(t, id) {
      const k = t === 1 ? R(0, 1) : t === 2 ? R(0, 2) : R(1, 4);
      if (k === 0) {
        const T = pick([2, 3, 4, 5, 6, 8, 12]), n = R(2, 5);
        const m0 = pick([80, 160, 200, 320, 400, 640, 800]);
        const m = rd(m0 / 2 ** n);
        return Q(id, t, 'Demi-vie', 'Exploiter la demi-vie d\'un médicament',
          `Un médicament a une demi-vie d'élimination de $${T}$ heures. On administre $${m0}\\ \\mathrm{mg}$. Quelle quantité, en $\\mathrm{mg}$, reste-t-il dans l'organisme au bout de $${n * T}$ heures ?`,
          `$${D(m)}$`, [`$${D(m0 / (2 * n))}$`, `$${D(m0 - n * m0 / 4)}$`, `$${D(m * 2)}$`],
          'À chaque demi-vie, la quantité restante est divisée par $2$.',
          `$${n * T}$ heures correspondent à $${n}$ demi-vies.`,
          `$${n * T} = ${n} \\times ${T}$, donc la quantité est divisée par $2^{${n}} = ${2 ** n}$ : $\\dfrac{${m0}}{${2 ** n}} = ${D(m)}\\ \\mathrm{mg}$.`, inp(m), 'Saisir le nombre seul, en mg.');
      }
      if (k === 1) {
        const n = R(1, 13);
        return Q(id, t, 'pH', 'Calculer un pH à partir de la concentration en ions oxonium',
          `Une solution a une concentration en ions oxonium $[\\mathrm{H_3O^+}] = 10^{-${n}}\\ \\mathrm{mol/L}$. Quel est son pH, sachant que $\\mathrm{pH} = -\\log [\\mathrm{H_3O^+}]$ ?`,
          `$${n}$`, [`$${-n}$`, `$${14 - n === n ? n + 1 : 14 - n}$`, `$${D(Math.LN10 * n, 2)}$`],
          '$\\log(10^{a}) = a$.',
          `$-\\log(10^{-${n}}) = -(-${n})$.`,
          `$\\mathrm{pH} = -\\log(10^{-${n}}) = ${n}$.`, String(n));
      }
      if (k === 2) {
        const T = pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const kk = Math.LN2 / T;
        return Q(id, t, 'Constante d\'élimination', 'Relier demi-vie et constante d\'élimination',
          `La concentration d'un médicament vérifie $C(t) = C_0\\,e^{-kt}$ ($t$ en heures) et sa demi-vie vaut $${T}$ h. Calculer $k$, en $\\mathrm{h^{-1}}$, arrondi au millième.`,
          `$${D(kk, 3)}$`, [`$${D(T / Math.LN2, 3)}$`, `$${D(1 / (2 * T), 3)}$`, `$${D(Math.LN2 * T, 3)}$`],
          'À $t = T_{1/2}$, on a $C(t) = \\dfrac{C_0}{2}$.',
          `$e^{-k T} = \\dfrac{1}{2}$ donne $kT = \\ln 2$.`,
          `$k = \\dfrac{\\ln 2}{${T}} \\approx ${D(kk, 3)}\\ \\mathrm{h^{-1}}$.`, inp(kk, 3));
      }
      if (k === 4) {
        const r = pick([5, 8, 10, 12, 15, 20, 25]), m = pick([2, 3, 5, 10]), cq = rd(1 + r / 100);
        let n = 1;
        while (cq ** n < m) n++;
        const xr = Math.log(m) / Math.log(cq);
        return Q(id, t, 'Seuil de croissance bactérienne', 'Résoudre une inéquation $q^n \\geqslant m$ avec le logarithme',
          `Une population de bactéries augmente de $${r}\\,\\%$ par heure. Au bout de combien d'heures entières aura-t-elle été multipliée par $${m}$ pour la première fois ?`,
          `$${n}$`, [n - 1, n + 1, Math.round(100 * (m - 1) / r)].filter((v, i, a) => v !== n && a.indexOf(v) === i).map((v) => `$${v}$`),
          `Chaque heure, la population est multipliée par $${D(cq)}$ : on cherche le plus petit entier $n$ tel que $${D(cq)}^n \\geqslant ${m}$.`,
          `La fonction $\\ln$ est croissante : $n\\ln(${D(cq)}) \\geqslant \\ln(${m})$, avec $\\ln(${D(cq)}) > 0$.`,
          `$n \\geqslant \\dfrac{\\ln(${m})}{\\ln(${D(cq)})} \\approx ${D(xr, 2)}$, donc la population est multipliée par $${m}$ pour la première fois au bout de $${n}$ heures.`, String(n));
      }
      const T = pick([2, 3, 4, 5, 6, 8]), p = pick([10, 20, 5]);
      const tt = T * Math.log(100 / p) / Math.LN2;
      return Q(id, t, 'Durée d\'élimination', 'Résoudre une équation avec le logarithme népérien',
        `La concentration d'un médicament vérifie $C(t) = C_0\\,e^{-kt}$ avec une demi-vie de $${T}$ h. Au bout de combien d'heures la concentration ne vaut-elle plus que $${p}\\,\\%$ de $C_0$ ? Arrondir au dixième.`,
        `$${D(tt, 1)}$`, [`$${D(T * 100 / p / 2, 1)}$`, `$${D(T * Math.log(p / 100) / -Math.LN2 / 2, 1)}$`, `$${D(tt + T, 1)}$`],
        `On cherche $t$ tel que $e^{-kt} = ${D(p / 100)}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
        `Prendre le logarithme : $-kt = \\ln(${D(p / 100)})$.`,
        `$t = \\dfrac{\\ln(${100 / p})}{k} = ${T} \\times \\dfrac{\\ln(${100 / p})}{\\ln 2} \\approx ${D(tt, 1)}$ h.`, inp(tt, 1));
    }
};
const THEMES = {};
const LYC_EXCLUDE = {
'sante-05': /[Dd]érivée|dérivé|Croissances comparées|intérêts composés|[Pp]lacement/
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
'sante-05': ['TA5']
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
(window.MathsChapitres = window.MathsChapitres || {})["sante-05"] = "f5caba";
