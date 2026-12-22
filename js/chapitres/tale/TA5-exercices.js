// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const r2 = (v) => Math.round(v * 100) / 100;
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3Dot(X, Y, x, y, name, dx = 8, dy = -7, color = this._G3_C2) {
      return `<circle cx="${r2(X(x))}" cy="${r2(Y(y))}" r="3.4" fill="${color}"/>${name ? this._figT(r2(X(x) + dx), r2(Y(y) + dy), name, { size: 12, weight: 700, fill: color, anchor: dx < 0 ? 'end' : 'start' }) : ''}`;
    },
_g3LnFig(a, b) {
      const f = (x) => a * Math.log(x) + b;
      const vals = [0, b, a + b, f(8)];
      const ymin = Math.max(-5, Math.min(-1, Math.floor(Math.min(...vals)) - 1));
      const ymax = Math.min(5, Math.max(1, Math.ceil(Math.max(...vals)) + 1));
      const inv = (y) => Math.exp((y - b) / a);
      const x0 = inv(a > 0 ? ymin : ymax);
      const x1 = Math.min(8, inv(a > 0 ? ymax : ymin));
      const E = Math.E;
      const label = `Courbe de la fonction f sur ]0 ; 8]. Points marqués : A(1 ; ${b}) et B(e ; ${a + b}), le nombre e (environ 2,718) étant repéré sur l'axe des abscisses.`;
      return this._figPlane({ xmin: -1, xmax: 8, ymin, ymax, label }, (X, Y) => {
        let d = '';
        const n = 220;
        for (let i = 0; i <= n; i++) {
          const x = x0 * Math.pow(x1 / x0, i / n);
          d += `${i ? 'L' : 'M'} ${r2(X(x))} ${r2(Y(f(x)))} `;
        }
        let s = `<path d="${d.trim()}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>`;
        const yB = a + b;
        if (yB !== 0) s += this._g3Dash(X(E), Y(0), X(E), Y(yB), this._FIG_INK, 1.2) + this._g3Dash(X(0), Y(yB), X(E), Y(yB), this._FIG_INK, 1.2);
        if (b !== 0) s += this._g3Dash(X(0), Y(b), X(1), Y(b), this._FIG_INK, 1.2);
        s += `<line x1="${r2(X(E))}" y1="${r2(Y(0) - 4)}" x2="${r2(X(E))}" y2="${r2(Y(0) + 4)}" stroke="${this._FIG_INK}" stroke-width="1.5"/>`;
        s += this._figT(r2(X(E) - 3), r2(Y(0) + (yB > 0 ? 13 : -6)), 'e', { size: 12, weight: 700, anchor: 'end' });
        s += this._g3Dot(X, Y, 1, b, 'A', -7, a > 0 ? -7 : 15);
        s += this._g3Dot(X, Y, E, yB, 'B', 8, a > 0 ? 15 : -7);
        return s;
      });
    },
_g3TA5ab(tier) {
      const mode = tier === 1 ? this.randChoice(['a', 'b']) : 'ab';
      const a = mode === 'b' ? 1 : this.randChoice(tier === 1 ? [-3, -2, -1, 2, 3] : [-2, -1, 1, 2, 3]);
      const b = mode === 'a' ? 0 : this.randChoice([-3, -2, -1, 1, 2, 3].filter((v) => a + v !== 0 && (tier === 1 || Math.abs(a + v) <= 4)));
      const fig = this._g3LnFig(a, b);
      const fx = mode === 'a' ? 'a\\ln(x)' : mode === 'b' ? '\\ln(x) + b' : 'a\\ln(x) + b';
      const intro = `La courbe ci-dessous représente la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = ${fx}$, où $${mode === 'ab' ? 'a' : mode}$ ${mode === 'ab' ? 'et $b$ sont des réels' : 'est un réel'}. Elle passe par les points $A$ et $B$ marqués.\n${fig}`;
      if (mode === 'a') {
        return this.makeExact('TA5', 1, 'Coefficient de $a\\ln(x)$ lu sur la courbe',
          'Utiliser $\\ln(e) = 1$ pour exploiter une lecture graphique',
          `${intro}Déterminer la valeur de $a$.`,
          String(a),
          'Le point $B$ a pour abscisse $e$, et $\\ln(e) = 1$.',
          'Lis l\'ordonnée du point $B$ et exprime $f(e)$ en fonction de $a$.',
          `Le point $B(e ; ${a})$ est sur la courbe, donc $f(e) = ${a}$. Or $f(e) = a\\ln(e) = a$ car $\\ln(e) = 1$. Donc $a = ${a}$.`,
          { instruction: 'Saisir la valeur de a (un entier).' });
      }
      if (mode === 'b') {
        return this.makeExact('TA5', 1, 'Constante de $\\ln(x) + b$ lue sur la courbe',
          'Utiliser $\\ln(1) = 0$ pour exploiter une lecture graphique',
          `${intro}Déterminer la valeur de $b$.`,
          String(b),
          'Le point $A$ a pour abscisse $1$, et $\\ln(1) = 0$.',
          'Lis l\'ordonnée du point $A$ et exprime $f(1)$ en fonction de $b$.',
          `Le point $A(1 ; ${b})$ est sur la courbe, donc $f(1) = ${b}$. Or $f(1) = \\ln(1) + b = b$ car $\\ln(1) = 0$. Donc $b = ${b}$. On peut contrôler avec $B$ : $f(e) = 1 ${this.formatSign(b)} = ${1 + b}$.`,
          { instruction: 'Saisir la valeur de b (un entier).' });
      }
      return this.makeExact('TA5', 2, 'Retrouver $a$ et $b$ sur la courbe de $a\\ln(x) + b$',
        'Déterminer une expression de fonction logarithme à partir de deux points de sa courbe',
        `${intro}Déterminer $a$ et $b$.`,
        `(${a};${b})`,
        'Utilise les valeurs remarquables $\\ln(1) = 0$ et $\\ln(e) = 1$ : les abscisses de $A$ et $B$ ont été choisies pour cela.',
        'Le point $A$ donne $b$ directement ; le point $B$ donne ensuite $a + b$.',
        `$A(1 ; ${b})$ est sur la courbe : $f(1) = a\\ln(1) + b = b$, donc $b = ${b}$. $B(e ; ${a + b})$ est sur la courbe : $f(e) = a\\ln(e) + b = a ${this.formatSign(b)} = ${a + b}$, donc $a = ${a}$. Ainsi $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}\\ln(x) ${this.formatSign(b)}$.`,
        { instruction: 'Saisir le couple sous la forme (a ; b), par exemple (2;-1).' });
    },
_g3TA5res(tier) {
      for (;;) {
        const a = this.randChoice([-2, -1, 1, 2, 3]);
        const b = this.randChoice([-3, -2, -1, 1, 2, 3]);
        if (Math.abs(a + b) > 4 || a + b === 0) continue;
        const k = tier === 3 ? 0 : this.randInt(-3, 3);
        if (k === b) continue;
        const ge = Math.random() < 0.5;
        const p = k - b;
        const etex = (n, d) => {
          const g = gcd(n, d);
          n /= g; d /= g;
          if (d < 0) { n = -n; d = -d; }
          if (n === 0) return '1';
          if (n === 1 && d === 1) return 'e';
          return `e^{${ftex(n, d)}}`;
        };
        const t = etex(p, a);
        const t2 = etex(-p, a);
        const right = ge === (a > 0);
        const S = (th, r) => (r ? `$[${th} ; +\\infty[$` : `$]0 ; ${th}]$`);
        const ans = S(t, right);
        const fig = this._g3LnFig(a, b);
        const op = ge ? '\\ge' : '\\le';
        const sens = a > 0 ? 'strictement croissante' : 'strictement décroissante';
        const expr = `${a === 1 ? '' : a === -1 ? '-' : a}\\ln(x) ${this.formatSign(b)}`;
        const ineq = `${expr} ${op} ${k}`;
        const step2 = `${a === 1 ? '' : a === -1 ? '-' : a}\\ln(x) ${op} ${p}`;
        const fl = a > 0 ? op : (ge ? '\\le' : '\\ge');
        return this._xa('keep', 'TA5', tier, tier === 3 ? 'Lecture graphique puis inéquation $f(x) \\ge 0$ ou $f(x) \\le 0$' : 'Lecture graphique puis inéquation avec un logarithme',
          'Déterminer une expression de fonction logarithme par lecture graphique et résoudre une inéquation',
          `La courbe ci-dessous représente la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = a\\ln(x) + b$, où $a$ et $b$ sont des réels. Elle passe par les points $A$ et $B$ marqués.\n${fig}Après avoir déterminé $a$ et $b$, résoudre sur $]0 ; +\\infty[$ l'inéquation $f(x) ${op} ${k}$.`,
          ans,
          [S(t, !right), S(t2, right), S(t2, !right)],
          'Commence par lire $b = f(1)$ et $a + b = f(e)$, en te servant de $\\ln(1) = 0$ et $\\ln(e) = 1$.',
          `Isole $\\ln(x)$, puis applique la fonction exponentielle ; attention au sens de l'inégalité quand on divise par ${a > 0 ? 'un nombre positif' : 'un nombre négatif'}.`,
          `On lit $A(1 ; ${b})$ donc $b = ${b}$, et $B(e ; ${a + b})$ donc $a + b = ${a + b}$ et $a = ${a}$ : $f(x) = ${expr}$. Sur $]0 ; +\\infty[$ : $${ineq} \\iff ${a === 1 ? '' : `${step2} \\iff `}\\ln(x) ${fl} ${ftex(p, a)} \\iff x ${fl} ${t}$, car la fonction exponentielle est strictement croissante${a < 0 ? ' (le sens change quand on divise par un nombre négatif)' : ''}. Donc $S = ${ans.slice(1, -1)}$. On le retrouve sur la courbe : $f$ est ${sens}.`);
      }
    }
});
reg('TA5', 1, '_g3TA5ab');
reg('TA5', 2, '_g3TA5ab');
reg('TA5', 3, '_g3TA5res');
reg('TA5', 4, '_g3TA5res');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const ff = (n, d) => G.formatFraction(n, d);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA5() {
      const c = rnd(2, 5), a = c * rnd(2, 4), b = rnd(2, 7);
      if (a + b === a * b) return this.erreur_TA5();
      return {
        type: 'calcul', sujet: 'propriétés du logarithme', intro: `Voici le calcul ${de(nom())}.`, fausse: 2,
        lignes: [`$\\ln(${a}) + \\ln(${b}) - \\ln(${c})$`, `$= \\ln(${a + b}) - \\ln(${c})$`, `$= \\ln\\left(${ff(a + b, c)}\\right)$`],
        pourquoi: 'Le logarithme transforme un **produit** en somme : $\\ln(a) + \\ln(b) = \\ln(ab)$.',
        correction: `$\\ln(${a * b}) - \\ln(${c}) = \\ln(${a * b / c})$.`,
        demande: 'Le résultat s\'écrit $\\ln(k)$. Combien vaut $k$ ?', reponse: a * b / c, cible: `${a}*${b}/${c}`,
        indice: 'Vérifie chaque ligne à la calculatrice.', indice2: 'Une somme de logarithmes est le logarithme d\'un produit.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_TA5(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'Soit $a$ et $b$ deux réels strictement positifs. On veut démontrer que $\\ln(ab) = \\ln(a) + \\ln(b)$ à partir des propriétés de l\'exponentielle. Les étapes sont mélangées.',
        etapes: ['On calcule d\'abord l\'exponentielle du second membre : $e^{\\ln(a) + \\ln(b)} = e^{\\ln(a)} \\times e^{\\ln(b)}$.', 'Comme $e^{\\ln(a)} = a$ et $e^{\\ln(b)} = b$, ce produit est égal à $ab$.', 'Or $ab > 0$, donc on a aussi $e^{\\ln(ab)} = ab$ : les nombres $\\ln(ab)$ et $\\ln(a) + \\ln(b)$ ont la même exponentielle.', 'La fonction exponentielle est strictement croissante : deux nombres qui ont la même exponentielle sont égaux, d\'où la formule.'],
        retenir: 'Pour démontrer une propriété du logarithme, on passe souvent à l\'exponentielle, puis on utilise le fait qu\'elle ne prend jamais deux fois la même valeur.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA5"] = "b826ea";
