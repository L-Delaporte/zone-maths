// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_RIE(tier) {
    const more = this._L23_more('L2RIE', tier);
    if (more) return more;
    if (tier === 1 && this.randChoice([true, false])) {
      const al = this.randInt(-2, 2), be = al + this.randInt(1, 3);
      let p, q, r;
      do { p = this.randInt(-3, 3); q = this.randInt(-4, 4); r = this.randInt(-4, 4); } while (p === 0);
      const num = 2 * p * (be ** 3 - al ** 3) + 3 * q * (be ** 2 - al ** 2) + 6 * r * (be - al);
      const f = this.polyX([p, q, r]);
      const F = this.poly([[this.frac(p, 3), 'x^3'], [this.frac(q, 2), 'x^2'], [r, 'x']]);
      return this.makeMcq('L2-RIE', 1, 'Intégrale d\'un polynôme',
        'Utiliser le théorème fondamental de l\'analyse',
        `Calculer $I = \\int_{${al}}^{${be}} \\left(${f}\\right) dx$.`,
        `$I = ${this.frac(num, 6)}$`,
        [this.frac(-num, 6), this.frac(num, 3), this.frac(2 * p * (be ** 3 - al ** 3) + 6 * q * (be ** 2 - al ** 2) + 6 * r * (be - al), 6), this.frac(6 * p * (be ** 2 - al ** 2) + 6 * q * (be - al), 6), this.frac(num + 6, 6)].map((x) => `$I = ${x}$`),
        'Cherche une primitive $F$ de l\'intégrande.',
        'Intègre terme à terme : $x^k$ a pour primitive $\\frac{x^{k+1}}{k + 1}$.',
        `$I = F(${be}) - F(${al}) = ${this.frac(num, 6)}$ avec $F(x) = ${F}$.`
      );
    }
    if (tier === 1) {
      const a = this.randInt(1, 6), p = this.randInt(1, 5), b = this.randInt(0, 4);
      const kn = p === 1 ? '\\frac{k}{n}' : `\\left(\\frac{k}{n}\\right)^{${p}}`;
      const inner = this.poly([[a, kn], [b, '']]);
      const ans = this.frac(a + b * (p + 1), p + 1);
      return this.makeMcq('L2-RIE', 1, 'Limite d\'une somme de Riemann',
        'Reconnaître une somme de Riemann sur $[0 ; 1]$',
        `Calculer $L = \\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} \\left(${inner}\\right)$.`,
        `$L = ${ans}$`,
        [this.frac(a, p), this.frac(a + b * p, p), this.frac(a, p + 1), this.frac(a + b, 1), this.frac(a + b * (p + 1), p + 2), this.frac(a + b * (p + 2), p + 2), this.frac(2 * a + b * (p + 1), p + 1), this.frac(a + b * (p + 1) + 1, p + 1), this.frac(a + 2 * b * (p + 1), 2 * (p + 1)), this.frac(-a - b * (p + 1), p + 1)].map((x) => `$L = ${x}$`),
        'Pour $f$ continue sur $[0 ; 1]$ : $\\frac{1}{n}\\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right) \\to \\int_0^1 f(x) \\, dx$.',
        `Ici $f(x) = ${this.poly([[a, this.pow('x', p)], [b, '']])}$.`,
        `$L = \\int_0^1 \\left(${this.poly([[a, this.pow('x', p)], [b, '']])}\\right) dx = ${b === 0 ? ans : `${this.poly([[this.frac(a, p + 1), ''], [b, '']])} = ${ans}`}$.`
      );
    }
    if (tier === 2) {
      const a = this.randInt(1, 3), b = a + this.randInt(1, 3), m = b + this.randInt(1, 3);
      const c = [this.randNonZero(-4, 5), this.randNonZero(-4, 5), this.randNonZero(-4, 5)];
      const val = c[0] * a + c[1] * (b - a) + c[2] * (m - b);
      return this.makeMcq('L2-RIE', 2, "Intégrale d'une fonction en escalier",
        'Calculer l\'intégrale d\'une fonction en escalier',
        `Soit $f$ définie sur $[0 ; ${m}]$ par $f(x) = \\begin{cases} ${c[0]} & \\text{si } 0 \\leq x < ${a} \\\\ ${c[1]} & \\text{si } ${a} \\leq x < ${b} \\\\ ${c[2]} & \\text{si } ${b} \\leq x \\leq ${m} \\end{cases}$. Calculer $\\int_0^{${m}} f(x) \\, dx$.`,
        `$\\int_0^{${m}} f(x) \\, dx = ${val}$`,
        [c[0] + c[1] + c[2], c[0] * a + c[1] * b + c[2] * m, -val, val + c[1], m * (c[0] + c[1] + c[2])].map((x) => `$\\int_0^{${m}} f(x) \\, dx = ${x}$`),
        'L\'intégrale d\'une fonction en escalier est la somme des (valeur × longueur) sur chaque palier.',
        `Les longueurs des paliers sont $${a}$, $${b - a}$ et $${m - b}$.`,
        `$\\int_0^{${m}} f = ${this.paren(c[0])} \\times ${a} + ${this.paren(c[1])} \\times ${b - a} + ${this.paren(c[2])} \\times ${m - b} = ${val}$.`
      );
    }
    if (tier === 3) {
      let a, b;
      do { a = this.randInt(1, 5); b = this.randInt(1, 5); } while (a === b);
      const lnq = (c, u, v) => {
        const q = this.frac(u, v);
        const lnPart = /^-?\d+$/.test(q) ? `\\ln ${q}` : `\\ln\\left(${q}\\right)`;
        return { s: `${c === 1 ? '' : `\\frac{1}{${c}}`}${lnPart}`, v: Math.log(u / v) / c };
      };
      const good = lnq(b, a + b, a);
      const cands = [lnq(1, a + b, a), lnq(a, a + b, a), lnq(b, a + b, b), { s: this.frac(1, a + b), v: 1 / (a + b) }, { s: `-${lnq(b, a + b, a).s}`, v: -good.v }];
      const distr = [];
      for (const c of cands) if (Math.abs(c.v - good.v) > 1e-9 && !distr.some((d) => Math.abs(d.v - c.v) < 1e-9)) distr.push(c);
      const den = this.poly([[a, 'n'], [b, 'k']]);
      const fx = this.poly([[a, ''], [b, 'x']]);
      return this.makeMcq('L2-RIE', 3, 'Somme de Riemann à faire apparaître',
        'Factoriser pour reconnaître une somme de Riemann',
        `Calculer $L = \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{1}{${den}}$.`,
        `$L = ${good.s}$`,
        distr.map((d) => `$L = ${d.s}$`),
        'Factorise $n$ au dénominateur pour faire apparaître une somme de la forme $\\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$.',
        `Ici $\\frac{1}{${den}} = \\frac{1}{n} \\times \\frac{1}{${this.poly([[a, ''], [b, '\\frac{k}{n}']])}}$ : identifie la fonction $f$ et vérifie qu'elle est continue sur $[0 ; 1]$.`,
        `$\\sum_{k=1}^{n} \\frac{1}{${den}} = \\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$ avec $f(x) = \\frac{1}{${fx}}$, continue sur $[0 ; 1]$. Cette somme de Riemann tend vers $L = \\int_0^1 \\frac{dx}{${fx}} = \\left[${b === 1 ? '' : `\\frac{1}{${b}}`}\\ln(${fx})\\right]_0^1 = ${good.s}$.`
      );
    }
    const k = this.randInt(2, 3), m = this.randInt(1, 3), s = this.randNonZero(-4, 4), c0 = this.randInt(0, 1);
    const g = this.poly([[1, this.pow('t', m)], [s, '']]);
    const ans = `$F'(x) = ${this.poly([[k, this.pow('x', k * m + k - 1)], [k * s, this.pow('x', k - 1)]])}$`;
    return this.makeMcq('L2-RIE', 4, 'Dérivée d\'une intégrale fonction de sa borne',
      'Combiner théorème fondamental et dérivation composée',
      `Soit $F(x) = \\int_{${c0}}^{x^${k}} \\left(${g}\\right) dt$. Calculer $F'(x)$.`,
      ans,
      [
        `$F'(x) = ${this.poly([[1, this.pow('x', k * m)], [s, '']])}$`,
        `$F'(x) = ${this.poly([[k, this.pow('x', k * m)], [k * s, '']])}$`,
        `$F'(x) = ${this.poly([[1, this.pow('x', k * m + k - 1)], [s, this.pow('x', k - 1)]])}$`,
        `$F'(x) = ${this.poly([[k, this.pow('x', k * m + k - 1)], [s, this.pow('x', k - 1)]])}$`
      ],
      'Si $G$ est une primitive de $g$, alors $F(x) = G(x^' + k + ') - G(' + c0 + ')$.',
      `$F'(x) = ${this.coefStr(k, this.pow('x', k - 1))} \\, g(x^${k})$ où $g(t) = ${g}$.`,
      `$F'(x) = ${this.coefStr(k, this.pow('x', k - 1))} \\left(${this.poly([[1, `(x^${k})^${m}`.replace(/\^1$/, '')], [s, '']])}\\right) = ${ans.slice(9, -1)}$.`
    );
  },
_L2RIE_fams(tier) {
    return {
      1: [this._L2RIE_mean, this._L2RIE_leftSum],
      2: [this._L2RIE_floor, this._L2RIE_unif],
      3: [this._L2RIE_varBounds, this._L2RIE_limQuot],
      4: [this._L2RIE_wallis, this._L2RIE_riemBeta, this._L2RIE_riemBeta]
    }[tier];
  },
_L2RIE_mean() {
    const al = this.randNonZero(-3, 3) * 3, be = this.randInt(-4, 4), m = this.randInt(1, 4);
    const ans = this.frac(al * m * m + 3 * be, 3);
    const f = this.poly([[al, 'x^2'], [be, '']]);
    return this.makeMcq('L2-RIE', 1, 'Valeur moyenne d\'une fonction',
      'Calculer $\\frac{1}{b - a}\\int_a^b f$',
      `Calculer la valeur moyenne $\\mu = \\frac{1}{${m}}\\int_0^{${m}} \\left(${f}\\right) dx$ de $f(x) = ${f}$ sur $[0 ; ${m}]$.`.replace('\\frac{1}{1}', ''),
      `$\\mu = ${ans}$`,
      [this.frac(al * m * m * m + 3 * be * m, 3), this.frac(al * m * m + be, 1), this.frac(al * m * m + 2 * be, 2), this.frac(-(al * m * m + 3 * be), 3)].map((x) => `$\\mu = ${x}$`),
      'La valeur moyenne de $f$ sur $[a ; b]$ est $\\frac{1}{b - a} \\int_a^b f(x) \\, dx$.',
      `Une primitive de $f$ est $F(x) = ${this.poly([[al / 3, 'x^3'], [be, 'x']])}$.`,
      `$\\int_0^{${m}} f = F(${m}) - F(0) = ${al / 3 * m ** 3 + be * m}$, donc $\\mu = \\frac{${al / 3 * m ** 3 + be * m}}{${m}} = ${ans}$.`.replace(`\\frac{${al / 3 * m ** 3 + be * m}}{1} = `, '')
    );
  },
_L2RIE_leftSum() {
    const p = this.randChoice([1, 2]), n = this.randInt(2, 8);
    let S = 0; for (let k = 0; k < n; k++) S += k ** p;
    const den = n ** (p + 1);
    const fx = p === 1 ? 'x' : 'x^2';
    return this.makeMcq('L2-RIE', 1, 'Somme de Riemann à gauche',
      'Calculer une somme de Riemann pour une subdivision régulière',
      `Calculer la somme de Riemann à gauche $R_{${n}} = \\frac{1}{${n}} \\sum_{k=0}^{${n - 1}} f\\left(\\frac{k}{${n}}\\right)$ de $f(x) = ${fx}$ sur $[0 ; 1]$.`,
      `$R_{${n}} = ${this.frac(S, den)}$`,
      [this.frac(S + n ** p, den), this.frac(1, p + 1), this.frac(S, n ** p), this.frac(S, den * n)].map((x) => `$R_{${n}} = ${x}$`),
      `La somme porte sur les points $\\frac{k}{${n}}$ pour $k = 0, \\dots, ${n - 1}$ : le point $1$ (obtenu pour $k = ${n}$) est exclu.`,
      p === 1 ? '$\\sum_{k=0}^{n-1} k = \\frac{n(n - 1)}{2}$.' : '$\\sum_{k=0}^{n-1} k^2 = \\frac{(n - 1)n(2n - 1)}{6}$.',
      `$R_{${n}} = \\frac{1}{${n ** (p + 1)}} \\sum_{k=0}^{${n - 1}} k${p === 1 ? '' : '^2'} = \\frac{${S}}{${den}} = ${this.frac(S, den)}$ (à comparer avec $\\int_0^1 ${fx} \\, dx = ${this.frac(1, p + 1)}$).`.replace(`\\frac{${S}}{${den}} = ${this.frac(S, den)}`, this.frac(S, den) === `\\frac{${S}}{${den}}` ? this.frac(S, den) : `\\frac{${S}}{${den}} = ${this.frac(S, den)}`)
    );
  },
_L2RIE_floor() {
    const a = this.randInt(-3, 2), half = Math.random() < 0.5;
    const b = a + this.randInt(2, 5);
    let num2 = 0; for (let k = a; k < b; k++) num2 += 2 * k;
    if (half) num2 += b;
    const up = half ? this.frac(2 * b + 1, 2) : String(b);
    return this.makeMcq('L2-RIE', 2, 'Intégrale de la partie entière',
      'Intégrer une fonction en escalier',
      `Calculer $I = \\int_{${a}}^{${up}} \\lfloor x \\rfloor \\, dx$, où $\\lfloor x \\rfloor$ désigne la partie entière de $x$.`,
      `$I = ${this.frac(num2, 2)}$`,
      [this.frac(num2 + 2 * (b - a), 2), this.frac(b * b - a * a, 2), this.frac(-num2, 2), this.frac(num2 + 1, 2)].map((x) => `$I = ${x}$`),
      '$\\lfloor x \\rfloor$ est constante égale à $k$ sur chaque intervalle $[k ; k + 1[$ : c\'est une fonction en escalier.',
      `Découpe $[${a} ; ${up}]$ selon les entiers et ajoute les contributions (valeur × longueur).`,
      `$I = ${(() => { const s = `${Array.from({ length: b - a }, (_, i) => a + i).filter((x) => x !== 0).map((x) => this.paren(x)).join(' + ') || '0'}${half ? ` + ${this.paren(b)} \\times \\frac{1}{2}` : ''}`; return s === this.frac(num2, 2) ? s : `${s} = ${this.frac(num2, 2)}`; })()}$.`
    );
  },
_L2RIE_unif() {
    const al = this.randNonZero(-3, 3), be = this.randInt(-3, 3), c = this.randInt(1, 6);
    const p = this.poly([[al, 'x^2'], [be, 'x']]);
    const ans = this.frac(2 * al + 3 * be, 6);
    return this.makeMcq('L2-RIE', 2, 'Limite d\'intégrales par convergence uniforme',
      'Intervertir limite et intégrale sous convergence uniforme sur un segment',
      `Pour $n \\geq 1$, soit $f_n(x) = \\frac{n(${p}) + ${c}}{n + 1}$ sur $[0 ; 1]$. Calculer $L = \\lim_{n \\to +\\infty} \\int_0^1 f_n(x) \\, dx$.`,
      `$L = ${ans}$`,
      [this.frac(2 * al + 3 * be + 6 * c, 6), this.frac(al + be, 1), this.frac(3 * al + 2 * be, 6), '0'].map((x) => `$L = ${x}$`),
      `Étudie la limite de $f_n$ et majore $|f_n(x) - (${p})|$ indépendamment de $x \\in [0 ; 1]$.`,
      'Si $f_n \\to f$ uniformément sur $[a ; b]$, alors $\\int_a^b f_n \\to \\int_a^b f$.',
      `$f_n(x) - (${p}) = \\frac{${c} - (${p})}{n + 1}$, majoré en valeur absolue par $\\frac{C}{n + 1}$ : la convergence est uniforme sur $[0 ; 1]$. Donc $L = \\int_0^1 (${p}) \\, dx = ${be === 0 ? '' : `${this.poly([[this.frac(al, 3), ''], [this.frac(be, 2), '']])} = `}${ans}$.`
    );
  },
_L2RIE_varBounds() {
    const a = this.randNonZero(-3, 3), b = this.randInt(-4, 4);
    const x0 = this.randChoice([-2, -1, 2, 3]);
    const g = (t) => a * t + b;
    const ans = 2 * x0 * g(x0 * x0) - g(x0);
    const gs = this.poly([[a, 't'], [b, '']]);
    return this.makeMcq('L2-RIE', 3, 'Dérivée d\'une intégrale à bornes variables',
      'Dériver $\\int_{u(x)}^{v(x)} g(t) \\, dt$',
      `Soit $F(x) = \\int_{x}^{x^2} (${gs}) \\, dt$. Calculer $F'(${x0})$.`,
      `$F'(${x0}) = ${ans}$`,
      [g(x0 * x0) - g(x0), 2 * x0 * g(x0 * x0) + g(x0), 2 * x0 * g(x0 * x0), -ans].map((x) => `$F'(${x0}) = ${x}$`),
      'Si $G$ est une primitive de $g$, alors $F(x) = G(x^2) - G(x)$.',
      '$F\'(x) = 2x \\, g(x^2) - g(x)$ (dérivation d\'une composée).',
      `$g(${x0 * x0}) = ${g(x0 * x0)}$ et $g(${x0}) = ${g(x0)}$, donc $F'(${x0}) = 2 \\times ${this.paren(x0)} \\times ${this.paren(g(x0 * x0))}${g(x0) === 0 ? '' : ` - ${this.paren(g(x0))}`} = ${ans}$.`
    );
  },
_L2RIE_limQuot() {
    const c0 = this.randInt(-3, 3), c1 = this.randNonZero(-6, 6), c2 = this.randInt(-3, 3);
    const g = this.poly([[c2, 't^2'], [c1, 't'], [c0, '']]);
    const ans = this.frac(c1, 2);
    return this.makeMcq('L2-RIE', 3, 'Limite d\'une intégrale par développement limité',
      'Calculer une limite d\'intégrale par encadrement ou développement',
      `Soit $g(t) = ${g}$. Calculer $L = \\lim_{x \\to 0} \\frac{1}{x^2} \\int_0^x \\left(g(t) - g(0)\\right) dt$.`,
      `$L = ${ans}$`,
      [String(c1), this.frac(c0, 2), '0', this.frac(c1, 3)].map((x) => `$L = ${x}$`),
      `Calcule $g(t) - g(0)$, puis intègre terme à terme sur $[0 ; x]$.`,
      'Seul le terme de plus bas degré en $x$ compte dans la limite.',
      `$g(t) - g(0) = ${this.poly([[c2, 't^2'], [c1, 't']])}$, donc $\\int_0^x (g(t) - g(0)) \\, dt = ${this.poly([[this.frac(c1, 2), 'x^2'], [this.frac(c2, 3), 'x^3']])}$ ; divisé par $x^2$, cela tend vers $${ans}$ (c'est $\\frac{g'(0)}{2}$).`
    );
  },
_L2RIE_wallis() {
    const n = this.randChoice([3, 5, 7, 9, 11, 13]);
    let num = 1, den = 1;
    for (let k = n - 1; k >= 2; k -= 2) num *= k;
    for (let k = n; k >= 1; k -= 2) den *= k;
    const ans = this.frac(num, den);
    return this.makeMcq('L2-RIE', 4, 'Intégrales de Wallis',
      'Établir et utiliser la relation $W_n = \\frac{n - 1}{n} W_{n-2}$',
      `On pose $W_n = \\int_0^{\\pi/2} \\sin^n t \\, dt$. Sachant que $W_n = \\frac{n - 1}{n} W_{n-2}$ pour $n \\geq 2$ (intégration par parties), calculer $W_{${n}}$.`,
      `$W_{${n}} = ${ans}$`,
      [this.frac(num, den * 2), this.frac(n - 1, n), this.frac(num * (n + 1), den * n), this.frac(den, num * (n + 1))].map((x) => `$W_{${n}} = ${x}$`),
      `$${n}$ est impair : descends jusqu'à $W_1$.`,
      '$W_1 = \\int_0^{\\pi/2} \\sin t \\, dt = 1$.',
      `$W_{${n}} = ${Array.from({ length: (n - 1) / 2 }, (_, i) => `\\frac{${n - 1 - 2 * i}}{${n - 2 * i}}`).join(' \\times ')} \\times W_1 = ${ans}$.`
    );
  },
_L2RIE_riemBeta() {
    const p = this.randInt(1, 5), q = this.randInt(1, 4), c = this.randChoice([1, 1, 1, 2, 3, 4, 5, 6]);
    const f = (k) => [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800, 39916800][k];
    const fr = (u, v) => this.frac(c * u, v);
    const ans = fr(f(p) * f(q), f(p + q + 1));
    const cs = c === 1 ? '' : String(c);
    const term = `${cs}\\left(\\frac{k}{n}\\right)^{${p}}\\left(1 - \\frac{k}{n}\\right)^{${q}}`.replace(/\^\{1\}/g, '');
    const bin = (m, j) => f(m) / (f(j) * f(m - j));
    const dev = Array.from({ length: q + 1 }, (_, j) => `${j === 0 ? '' : j % 2 ? ' - ' : ' + '}${this.frac(bin(q, j), p + j + 1)}`).join('');
    const distr = [fr(1, (p + 1) * (q + 1)), fr(f(p) * f(q), f(p + q)), fr(1, p + q + 1), fr(f(p) * f(q), f(p + q + 2))];
    if (c > 1) distr.push(this.frac(f(p) * f(q), f(p + q + 1)));
    return this.makeMcq('L2-RIE', 4, 'Limite de somme de Riemann (intégrale bêta)',
      'Reconnaître une somme de Riemann puis intégrer',
      `Calculer $L = \\lim_{n \\to +\\infty} \\frac{1}{n} \\sum_{k=1}^{n} ${term}$.`,
      `$L = ${ans}$`,
      distr.filter((x) => x !== ans).map((x) => `$L = ${x}$`),
      `C'est une somme de Riemann de $f(x) = ${cs}${this.pow('x', p)}${this.pow('(1 - x)', q)}$ sur $[0 ; 1]$.`,
      'Développe $(1 - x)^q$ et intègre terme à terme (ou intègre par parties).',
      `$L = ${cs}\\int_0^1 ${this.pow('x', p)}${this.pow('(1 - x)', q)} \\, dx = ${c === 1 ? dev : `${c}\\left(${dev}\\right)`} = ${ans}$ (de manière générale $\\int_0^1 x^p(1 - x)^q \\, dx = \\frac{p! \\, q!}{(p + q + 1)!}$).`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-RIE"] = "a38f78";
