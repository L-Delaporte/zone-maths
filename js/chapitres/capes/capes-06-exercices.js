// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_06(t) {
    if (this._cp_static()) return null;
    const C = 'capes-06';
    if (t === 1) {
      if (Math.random() < 0.3) {
        const kg = this.randChoice(['inf', 'zero', 'shift']);
        const c0 = this.randNonZero(-9, 9);
        if (kg === 'zero') {
          const q = this.randInt(2, 6);
          return this.makeExact(C, 1, 'Intégrale généralisée en une borne finie',
            'Calculer une intégrale généralisée par passage à la limite',
            `Calculer $\\displaystyle \\int_0^1 \\frac{${c0}}{t^{1/${q}}}\\,dt$.`,
            this._cp_q(c0 * q, q - 1),
            'Calcule l\'intégrale sur $[x ; 1]$ avec $0 \\lt x \\lt 1$, puis fais tendre $x$ vers $0$.',
            `Une primitive de $t^{-1/${q}}$ est $${this.frac(q, q - 1)}\\,t^{${this.frac(q - 1, q)}}$.`,
            `Pour $0 \\lt x \\lt 1$, $\\int_{x}^{1} \\frac{${c0}}{t^{1/${q}}}\\,dt = ${c0 === 1 ? '' : `${this.paren(c0)} \\times `}${this.frac(q, q - 1)}\\left(1 - x^{${this.frac(q - 1, q)}}\\right)$, qui tend vers $${this.frac(c0 * q, q - 1)}$ quand $x \\to 0^+$. La limite est finie, donc l'intégrale converge.`);
        }
        const p0 = this.randInt(2, 7);
        const shifted = kg === 'shift';
        const base = shifted ? '(1 + t)' : 't';
        const lo = shifted ? 0 : 1;
        const upX = `${shifted ? '(1 + x)' : 'x'}^{${1 - p0}}`;
        const limFac = p0 === 2 ? (c0 === 1 ? `1 - ${upX}` : `\\left(1 - ${upX}\\right)`) : `\\frac{1 - ${upX}}{${p0 - 1}}`;
        return this.makeExact(C, 1, 'Intégrale généralisée sur un intervalle non borné',
          'Calculer une intégrale généralisée par passage à la limite',
          `Calculer $\\displaystyle \\int_${lo}^{+\\infty} \\frac{${c0}}{${base}^{${p0}}}\\,dt$.`,
          this._cp_q(c0, p0 - 1),
          `Calcule l'intégrale sur $[${lo} ; x]$, puis fais tendre $x$ vers $+\\infty$.`,
          `Une primitive de $${base}^{-${p0}}$ est $${p0 === 2 ? `-${base}^{-1}` : `\\frac{${base}^{${1 - p0}}}{${1 - p0}}`}$.`,
          `Pour $x > ${lo}$, $\\int_${lo}^{x} \\frac{${c0}}{${base}^{${p0}}}\\,dt = ${c0 === 1 ? '' : `${this.paren(c0)} \\times `}${limFac}$, qui tend vers $${this.frac(c0, p0 - 1)}$ quand $x \\to +\\infty$ : la limite est finie, donc l'intégrale converge.`);
      }
      const p = this.randInt(2, 6); const c = this.randNonZero(-5, 5);
      const co = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k));
      const shift = this.randInt(0, 1) === 1;
      if (shift) {
        return this.makeExact(C, 1, 'Limite d\'une somme de Riemann',
          'Reconnaître une somme de Riemann',
          `Calculer $\\displaystyle \\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} ${c === 1 ? '' : c === -1 ? '-' : c}\\left(1 + \\frac{k}{n}\\right)^{${p}}$.`,
          this._cp_q(c * (2 ** (p + 1) - 1), p + 1),
          '$\\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right) \\to \\int_0^1 f$ pour $f$ continue sur $[0 ; 1]$.',
          `Ici $f(x) = ${c === 1 ? '' : c === -1 ? '-' : c}(1 + x)^{${p}}$.`,
          `C'est une somme de Riemann de $x \\mapsto ${c === 1 ? '' : c === -1 ? '-' : c}(1 + x)^{${p}}$, continue sur $[0 ; 1]$ : la limite vaut $${c === 1 ? '' : c === -1 ? '-' : c}\\int_0^1 (1 + x)^{${p}}\\,dx = ${this.paren(c)} \\times \\frac{2^{${p + 1}} - 1}{${p + 1}} = ${this.frac(c * (2 ** (p + 1) - 1), p + 1)}$.`);
      }
      return this.makeExact(C, 1, 'Limite d\'une somme de Riemann',
        'Reconnaître une somme de Riemann',
        `Calculer $\\displaystyle \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} ${c < 0 ? '-' : ''}\\frac{${co(Math.abs(c))}k^{${p}}}{n^{${p + 1}}}$.`,
        this._cp_q(c, p + 1),
        'Factorise par $\\frac{1}{n}$ pour faire apparaître $\\left(\\frac{k}{n}\\right)^p$.',
        `La somme vaut $\\frac{1}{n}\\sum_{k=1}^n ${co(c)}\\left(\\frac{k}{n}\\right)^{${p}}$.`,
        `$\\sum_{k=1}^{n} ${c < 0 ? '-' : ''}\\frac{${co(Math.abs(c))}k^{${p}}}{n^{${p + 1}}} = \\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right)$ avec $f(x) = ${co(c)}x^{${p}}$ continue, d'où la limite $\\int_0^1 ${co(c)}x^{${p}}\\,dx = ${this.frac(c, p + 1)}$.`);
    }
    if (t === 2) {
      if (Math.random() < 0.35) {
        const k = this.randInt(1, 9);
        if (this.randInt(0, 1) === 1) {
          return this.makeExact(C, 2, 'Seuil de convergence d\'une intégrale généralisée',
            'Déterminer la nature d\'une intégrale généralisée par équivalent',
            `Déterminer le plus petit entier naturel $\\alpha$ pour lequel $\\displaystyle \\int_1^{+\\infty} \\frac{${this.pow('t', k)}}{1 + t^{\\alpha}}\\,dt$ converge.`,
            String(k + 2),
            'Pour $\\alpha > 0$, cherche un équivalent positif de l\'intégrande en $+\\infty$.',
            `L'intégrande est équivalent à $t^{${k} - \\alpha}$ ; compare à $\\int_1^{+\\infty}\\frac{dt}{t^{\\beta}}$.`,
            `Pour $\\alpha = 0$, l'intégrande vaut $\\frac{${this.pow('t', k)}}{2}$ et l'intégrale diverge. Pour $\\alpha > 0$, l'intégrande, positif, est équivalent à $t^{${k} - \\alpha}$ en $+\\infty$ : l'intégrale converge si et seulement si $\\alpha - ${k} > 1$, soit $\\alpha > ${k + 1}$. Le plus petit entier convenable est $${k + 2}$.`,
            { instruction: 'Saisir un nombre entier.' });
        }
        const sinT = k === 1 ? '\\sin t' : `\\sin^{${k}} t`;
        return this.makeExact(C, 2, 'Seuil de convergence d\'une intégrale généralisée',
          'Déterminer la nature d\'une intégrale généralisée par équivalent',
          `Déterminer le plus grand entier naturel $\\alpha$ pour lequel $\\displaystyle \\int_0^1 \\frac{${sinT}}{t^{\\alpha}}\\,dt$ converge.`,
          String(k),
          'Cherche un équivalent positif de l\'intégrande en $0$.',
          `L'intégrande est équivalent à $t^{${k} - \\alpha}$ ; compare à $\\int_0^1\\frac{dt}{t^{\\beta}}$.`,
          `Sur $]0 ; 1]$ l'intégrande est positif, équivalent à $t^{${k} - \\alpha}$ en $0$ : l'intégrale converge si et seulement si $\\alpha - ${k} \\lt 1$, soit $\\alpha \\lt ${k + 1}$. Le plus grand entier convenable est $${k}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const m = this.randInt(1, 10); const n = this.randInt(1, 10);
      const num = this._cp_fact(m) * this._cp_fact(n); const den = this._cp_fact(m + n + 1);
      return this.makeExact(C, 2, 'Intégrale de type Bêta',
        'Intégrer par parties de façon répétée',
        `Calculer $\\displaystyle I = \\int_0^1 ${this.pow('t', m)}${this.pow('(1 - t)', n)}\\,dt$.`,
        this._cp_q(num, den),
        `Intègre par parties en dérivant $${this.pow('(1 - t)', 'n')}$ : $I_{m,n} = \\frac{n}{m + 1}I_{m+1, n-1}$.`,
        'On aboutit à $I_{m,n} = \\frac{m!\\,n!}{(m + n + 1)!}$.',
        `Par parties, $I_{m,n} = \\left[\\frac{t^{m+1}}{m+1}(1 - t)^n\\right]_0^1 + \\frac{n}{m+1}I_{m+1,n-1} = \\frac{n}{m+1}I_{m+1,n-1}$, et $I_{m+n,0} = \\frac{1}{m+n+1}$. Donc $I = \\frac{${m}!\\,${n}!}{${m + n + 1}!} = ${this.frac(num, den)}$.`);
    }
    if (t === 3 && this.randInt(0, 2) === 0) {
      const p = this.randInt(1, 6);
      const c = this.randInt(1, 5);
      const isSin = this.randInt(0, 1) === 1;
      const ex = 2 * p + 1;
      let wn = 1; let wd = 1;
      const facts = [];
      for (let j = 1; j <= p; j++) { wn *= 2 * j; wd *= 2 * j + 1; facts.push(`\\frac{${2 * j}}{${2 * j + 1}}`); }
      const fn = isSin ? '\\sin' : '\\cos';
      return this.makeExact(C, 3, 'Intégrales de Wallis',
        'Établir et exploiter une relation de récurrence par intégration par parties',
        `Calculer $\\displaystyle \\int_0^{\\pi/2} ${c === 1 ? '' : c}${fn}^{${ex}} t\\,dt$.`,
        this._cp_q(c * wn, wd),
        'Note $W_n = \\int_0^{\\pi/2} \\sin^n t\\,dt$ et écris $\\sin^{n+2} t = \\sin^{n+1} t \\cdot \\sin t$ pour intégrer par parties : tu obtiens une relation entre $W_{n+2}$ et $W_n$.',
        isSin ? 'La relation est $W_{n+2} = \\frac{n+1}{n+2}W_n$ ; pour un exposant impair, on part de $W_1 = 1$.' : 'Le changement de variable $u = \\frac{\\pi}{2} - t$ ramène à $W_n$ ; ensuite, $W_{n+2} = \\frac{n+1}{n+2}W_n$ et $W_1 = 1$.',
        `${isSin ? '' : `Le changement de variable $u = \\frac{\\pi}{2} - t$ donne $\\int_0^{\\pi/2} \\cos^{${ex}} t\\,dt = W_{${ex}}$. `}Par parties, $W_{n+2} = \\left[-\\sin^{n+1} t\\cos t\\right]_0^{\\pi/2} + (n+1)\\int_0^{\\pi/2} \\sin^n t\\cos^2 t\\,dt = (n+1)(W_n - W_{n+2})$, d'où $W_{n+2} = \\frac{n+1}{n+2}W_n$. Avec $W_1 = 1$ : $W_{${ex}} = ${p > 1 ? `${facts.join(' \\times ')} = ` : ''}${this.frac(wn, wd)}$, et l'intégrale vaut $${this.frac(c * wn, wd)}$.`);
    }
    if (t === 3) {
      if (Math.random() < 0.4) {
        const n = this.randInt(1, 6); const a = this.randInt(1, 6);
        const ea = a === 1 ? '' : a;
        const num = this._cp_fact(n); const den = a ** (n + 1);
        return this.makeExact(C, 3, 'Dérivation sous le signe intégrale',
          'Dériver une intégrale à paramètre',
          `Pour $x > 0$, $G(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = \\frac{1}{x}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^{+\\infty} ${this.pow('t', n)}e^{-${ea}t}\\,dt$.`,
          this._cp_q(num, den),
          '$\\frac{\\partial^k}{\\partial x^k}e^{-xt} = (-t)^k e^{-xt}$.',
          `L'intégrale cherchée vaut $${n === 1 ? `-G'(${a})` : `(-1)^{${n}}G^{(${n})}(${a})`}$, avec $G^{(k)}(x) = \\frac{(-1)^k k!}{x^{k+1}}$.`,
          `La domination $t^k e^{-xt} \\le t^k e^{-ct}$ sur tout $[c ; +\\infty[$, $c > 0$, justifie la dérivation : $G^{(k)}(x) = (-1)^k\\int_0^{+\\infty} t^k e^{-xt}\\,dt = \\frac{(-1)^k k!}{x^{k+1}}$. Pour $k = ${n}$ et $x = ${a}$ : $\\int_0^{+\\infty} ${this.pow('t', n)}e^{-${ea}t}\\,dt = \\frac{${n}!}{${a}^{${n + 1}}} = ${this.frac(num, den)}$.`);
      }
      const m = this.randInt(1, 12); const k = this.randInt(1, 5);
      const num = (k % 2 ? -1 : 1) * this._cp_fact(k); const den = (m + 1) ** (k + 1);
      return this.makeExact(C, 3, 'Dérivation sous le signe intégrale',
        'Dériver une intégrale à paramètre',
        `Pour $x > -1$, $F(x) = \\int_0^1 t^x\\,dt = \\frac{1}{x + 1}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^1 ${this.pow('t', m)}${k === 1 ? '\\ln t' : `(\\ln t)^{${k}}`}\\,dt$.`,
        this._cp_q(num, den),
        '$\\frac{\\partial^k}{\\partial x^k}t^x = (\\ln t)^k t^x$.',
        `L'intégrale cherchée vaut $F^{(${k})}(${m})$, avec $F^{(k)}(x) = \\frac{(-1)^k k!}{(x+1)^{k+1}}$.`,
        `La domination sur $[a ; b] \\subset ]-1 ; +\\infty[$ justifie la dérivation : $F^{(k)}(x) = \\int_0^1 (\\ln t)^k t^x\\,dt = \\frac{(-1)^k k!}{(x+1)^{k+1}}$. Pour $k = ${k}$ et $x = ${m}$ : $\\frac{${k % 2 ? '-' : ''}${this._cp_fact(k)}}{${m + 1}^{${k + 1}}} = ${this.frac(num, den)}$.`);
    }
    if (this.randInt(0, 1)) {
      let a2; let b2;
      do { a2 = this.randInt(1, 6); b2 = this.randInt(1, 6); } while (a2 === b2);
      const isCos = this.randInt(0, 1) === 1;
      const S = a2 * a2 + b2 * b2;
      const nm = isCos ? a2 * a2 - b2 * b2 : 2 * a2 * b2;
      const fn = isCos ? '\\cos' : '\\sin';
      const arg = b2 === 1 ? 't' : `${b2}t`;
      const expo = a2 === 1 ? 't' : `${a2}t`;
      const Fx = isCos ? `\\frac{x}{x^2 + ${b2 * b2}}` : `\\frac{${b2}}{x^2 + ${b2 * b2}}`;
      const dF = isCos ? `\\frac{${b2 * b2} - x^2}{(x^2 + ${b2 * b2})^2}` : `-\\frac{${2 * b2}x}{(x^2 + ${b2 * b2})^2}`;
      return this.makeExact(C, 4, 'Intégrale oscillante et dérivation par rapport au paramètre',
        'Dériver une intégrale généralisée à paramètre sous une hypothèse de domination',
        `On admet que, pour tout $x > 0$, $F(x) = \\int_0^{+\\infty} e^{-xt}${fn}(${arg})\\,dt = ${Fx}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^{+\\infty} t\\,e^{-${expo}}${fn}(${arg})\\,dt$.`,
        this._cp_q(nm, S * S),
        '$\\frac{\\partial}{\\partial x}e^{-xt} = -t\\,e^{-xt}$ : l\'intégrale cherchée s\'exprime à l\'aide d\'une valeur de $F\'$.',
        `L'intégrale cherchée vaut $-F'(${a2})$ ; dérive $F$ comme un quotient.`,
        `Pour $x \\ge c > 0$, $\\left|t\\,e^{-xt}${fn}(${arg})\\right| \\le t\\,e^{-ct}$, intégrable sur $[0 ; +\\infty[$ : le théorème de dérivation sous le signe intégrale s'applique sur tout $[c ; +\\infty[$, donc sur $]0 ; +\\infty[$, et $F'(x) = -\\int_0^{+\\infty} t\\,e^{-xt}${fn}(${arg})\\,dt$. Or $F'(x) = ${dF}$. En $x = ${a2}$, l'intégrale vaut $-F'(${a2}) = ${this.frac(nm, S * S)}$.`);
    }
    const n = this.randInt(1, 9); const a = this.randInt(2, 9);
    const num = this._cp_fact(n); const den = a ** (n + 1);
    return this.makeExact(C, 4, 'Intégrale généralisée et fonction Gamma',
      'Calculer une intégrale généralisée à l\'aide de $\\Gamma(n+1) = n!$',
      `Calculer $\\displaystyle \\int_0^{+\\infty} ${this.pow('t', n)}e^{-${a === 1 ? '' : a}t}\\,dt$.`,
      this._cp_q(num, den),
      `Pose $u = ${a === 1 ? '' : a}t$.`,
      '$\\int_0^{+\\infty} u^n e^{-u}\\,du = \\Gamma(n+1) = n!$.',
      `L'intégrale converge : par croissances comparées, $${this.pow('t', n)}e^{-${a === 1 ? '' : a}t} \\le e^{-${a % 2 === 0 ? (a === 2 ? '' : a / 2) + 't' : (a === 1 ? '' : a) + 't/2'}}$ pour $t$ assez grand, et on conclut par comparaison de fonctions positives. Avec $u = ${a === 1 ? '' : a}t$ : $\\int_0^{+\\infty} ${this.pow('t', n)}e^{-${a === 1 ? '' : a}t}\\,dt = \\frac{\\Gamma(${n + 1})}{${a}^{${n + 1}}} = \\frac{${n}!}{${a ** (n + 1)}} = ${this.frac(num, den)}$.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-06"] = "263852";
