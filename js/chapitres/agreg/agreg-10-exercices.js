// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_SER(tier) {
    const more = this._L23_more('L2SER', tier);
    if (more) return more;
    const rq = () => {
      let p, r;
      do { r = this.randInt(2, 9); p = this.randNonZero(-(r - 1), r - 1); } while (this.gcd(p, r) !== 1);
      return [p, r];
    };
    const qs = (p, r) => `\\left(${this.frac(p, r)}\\right)`;
    if (tier === 1) {
      const [p, r] = rq();
      const k = this.randInt(0, 2);
      const num = p ** k * r;
      const den = r ** k * (r - p);
      return this.makeMcq('L2-SER', 1, 'Somme d\'une série géométrique',
        'Calculer $\\sum_{n \\geq k} q^n$ pour $|q| < 1$',
        `Calculer $S = \\sum_{n=${k}}^{+\\infty} ${qs(p, r)}^n$.`,
        `$S = ${this.frac(num, den)}$`,
        [this.frac(r, r - p), this.frac(r, r + p), this.frac(p, r - p), this.frac(p ** (k + 1) * r, r ** (k + 1) * (r - p)), this.frac(-num, den)].map((x) => `$S = ${x}$`),
        'La raison $q$ de cette série géométrique vérifie $|q| < 1$ : elle converge.',
        '$\\sum_{n=k}^{+\\infty} q^n = \\frac{q^k}{1 - q}$.',
        `$S = \\frac{${k === 0 ? '1' : k === 1 ? qs(p, r) : `${qs(p, r)}^{${k}}`}}{1 - ${qs(p, r)}} = \\frac{${this.frac(p ** k, r ** k)}}{${this.frac(r - p, r)}} = ${this.frac(num, den)}$.`
      );
    }
    if (tier === 2) {
      const a = this.randInt(0, 3);
      const b = this.randInt(Math.max(a, 1), a + 3);
      const c = this.randInt(1, 6);
      const d = b - a;
      const numer = a === 0 ? '1' : this.pow('n', a);
      const eq = d === 0 ? '1' : `\\frac{1}{${this.pow('n', d)}}`;
      const S = {
        conv: `Converge : $u_n \\sim ${eq}$, série de Riemann d'exposant $> 1$`,
        div: `Diverge : $u_n \\sim ${eq}$, série de Riemann d'exposant $\\leq 1$`,
        gross: 'Diverge grossièrement : $u_n$ ne tend pas vers $0$',
        fake: 'Converge car $u_n \\to 0$'
      };
      const kind = d >= 2 ? 'conv' : d === 1 ? 'div' : 'gross';
      return this.makeMcq('L2-SER', 2, 'Nature d\'une série à termes positifs',
        'Comparer à une série de Riemann par équivalent',
        `Quelle est la nature de la série $\\sum_{n \\geq 1} u_n$ avec $u_n = \\frac{${numer}}{${this.pow('n', b)} + ${c}}$ ?`,
        S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
        'Cherche un équivalent simple de $u_n$ quand $n \\to +\\infty$.',
        '$\\sum \\frac{1}{n^{\\alpha}}$ converge si et seulement si $\\alpha > 1$ (et les séries à termes positifs équivalents ont même nature).',
        d === 0
          ? `$u_n \\to 1 \\neq 0$ : la série diverge grossièrement.`
          : `$u_n \\sim ${a === 0 ? eq : `\\frac{${numer}}{${this.pow('n', b)}} = ${eq}`}$, terme positif. Exposant $${d} ${d > 1 ? '> 1$ : la série converge' : '\\leq 1$ : la série diverge'} (comparaison par équivalents).`
      );
    }
    if (tier === 3) {
      const k = this.randInt(1, 8);
      const a = this.randInt(1, 6);
      let hn = 0, hd = 1;
      for (let i = 1; i <= k; i++) { hn = hn * i + hd; hd = hd * i; const g = this.gcd(hn, hd); hn /= g; hd /= g; }
      const num = a * hn;
      const den = k * hd;
      const term = `\\frac{${a}}{n(n + ${k})}`;
      return this.makeMcq('L2-SER', 3, 'Série télescopique',
        'Décomposer en éléments simples puis télescoper',
        `Calculer $S = \\sum_{n=1}^{+\\infty} ${term}$.`,
        `$S = ${this.frac(num, den)}$`,
        [this.frac(a, k), this.frac(a, k * (k + 1)), this.frac(num, hd), this.frac(a * (hn * (k + 1) - hd), den * (k + 1)), this.frac(num * 2, den)].map((x) => `$S = ${x}$`),
        `$\\frac{1}{n(n + ${k})} = ${k === 1 ? '' : this.frac(1, k)}\\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right)$.`,
        `Les termes se compensent : il ne reste que ${k === 1 ? '$1$' : k === 2 ? '$1 + \\frac{1}{2}$' : k === 3 ? '$1 + \\frac{1}{2} + \\frac{1}{3}$' : `$1 + \\frac{1}{2} + \\dots + \\frac{1}{${k}}$`}.`,
        `$\\sum_{n=1}^{N} \\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right) = ${k === 1 ? '1 - \\frac{1}{N + 1} \\to 1$' : `\\left(${k === 2 ? '1 + \\frac{1}{2}' : k === 3 ? '1 + \\frac{1}{2} + \\frac{1}{3}' : `1 + \\frac{1}{2} + \\dots + \\frac{1}{${k}}`}\\right) - \\sum_{j=N+1}^{N+${k}} \\frac{1}{j}$. La dernière somme a $${k}$ termes qui tendent vers $0$, donc la somme partielle tend vers $${k === 2 ? '1 + \\frac{1}{2}' : k === 3 ? '1 + \\frac{1}{2} + \\frac{1}{3}' : `1 + \\frac{1}{2} + \\dots + \\frac{1}{${k}}`} = ${this.frac(hn, hd)}$`}. Donc $S = ${a !== k ? `${this.frac(a, k)} \\times ${this.frac(hn, hd)} = ` : ''}${this.frac(num, den)}$.`
      );
    }
    const [p, r] = rq();
    const fam = this.randChoice(['n', 'n1']);
    const num = fam === 'n' ? p * r : r * r;
    const den = (r - p) ** 2;
    const ans = this.frac(num, den);
    return this.makeMcq('L2-SER', 4, 'Série dérivée d\'une série géométrique',
      'Dériver terme à terme $\\sum x^n$ sur $]-1 ; 1[$',
      fam === 'n' ? `Calculer $S = \\sum_{n=1}^{+\\infty} n ${qs(p, r)}^n$.` : `Calculer $S = \\sum_{n=0}^{+\\infty} (n + 1) ${qs(p, r)}^n$.`,
      `$S = ${ans}$`,
      [this.frac(r, r - p), this.frac(p * r, r - p), this.frac(num, (r - p) * r), this.frac(fam === 'n' ? r * r : p * r, den), this.frac(-num, den)].map((x) => `$S = ${x}$`),
      'Pour $|x| < 1$ : $\\sum_{n \\geq 0} x^n = \\frac{1}{1 - x}$, que l\'on peut dériver terme à terme.',
      '$\\sum_{n \\geq 1} n x^{n-1} = \\frac{1}{(1 - x)^2}$.',
      fam === 'n'
        ? `$\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ ; avec $x = ${this.frac(p, r)}$ : $S = \\frac{${this.frac(p, r)}}{${qs(r - p, r)}^2} = ${ans}$.`
        : `$\\sum_{n \\geq 0} (n + 1) x^n = \\frac{1}{(1 - x)^2}$ ; avec $x = ${this.frac(p, r)}$ : $S = \\frac{1}{${qs(r - p, r)}^2} = ${ans}$.`
    );
  },
_L2SER_fams(tier) {
    return {
      1: [this._L2SER_tele1, this._L2SER_alembert],
      2: [this._L2SER_altBound, this._L2SER_cauchy],
      3: [this._L2SER_cauchyProd, this._L2SER_altRank],
      4: [this._L2SER_tele3, this._L2SER_n2q]
    }[tier];
  },
_L2SER_tele1() {
    const a = this.randInt(1, 9), b = this.randInt(0, 5), p = this.randInt(1, 4);
    const term = `\\frac{${a}}{n + ${b}} - \\frac{${a}}{n + ${b + 1}}`.replace('n + 0', 'n');
    return this.makeMcq('L2-SER', 1, 'Série télescopique simple',
      'Calculer la somme d\'une série télescopique',
      `Calculer $S = \\sum_{n=${p}}^{+\\infty} \\left(${term}\\right)$.`,
      `$S = ${this.frac(a, p + b)}$`,
      [this.frac(a, p + b + 1), String(a), this.frac(a, p + b - 1 || 1), '0', this.frac(-a, p + b)].map((x) => `$S = ${x}$`),
      `Les sommes partielles se simplifient : écris $S_N$ pour quelques valeurs de $N$.`,
      'Pour une série télescopique $\\sum (u_n - u_{n+1})$ avec $u_n \\to 0$, la somme vaut le premier terme $u_{n_0}$.',
      `Avec $u_n = \\frac{${a}}{n + ${b}}$ (qui tend vers $0$) : $S_N = \\sum_{n=${p}}^{N} (u_n - u_{n+1}) = u_{${p}} - u_{N+1} \\to u_{${p}}$, donc $S = ${this.frac(a, p + b)}$.`.replace(/n \+ 0/g, 'n')
    );
  },
_L2SER_alembert() {
    const kind = this.randChoice(['geo', 'fact']);
    if (kind === 'geo') {
      let c, d;
      do { c = this.randInt(1, 7); d = this.randInt(2, 9); } while (c === d || this.gcd(c, d) !== 1);
      const k = this.randInt(1, 3);
      const L = this.frac(c, d);
      return this.makeMcq('L2-SER', 1, 'Règle de d\'Alembert',
        'Calculer la limite du rapport $\\frac{u_{n+1}}{u_n}$',
        `Soit $u_n = ${this.pow('n', k)} \\left(${this.frac(c, d)}\\right)^n$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$.`,
        `$\\ell = ${L}$`,
        [this.frac(d, c), '1', '0', this.frac(c * (k + 1), d)].map((x) => `$\\ell = ${x}$`),
        `Écris $\\frac{u_{n+1}}{u_n}$ en séparant le facteur polynomial et le facteur géométrique.`,
        '$\\left(\\frac{n + 1}{n}\\right)^k \\to 1$ quand $n \\to +\\infty$.',
        `$\\frac{u_{n+1}}{u_n} = \\left(\\frac{n + 1}{n}\\right)^{${k}} \\times ${this.frac(c, d)} \\to ${L}$. Comme $\\ell ${c < d ? '< 1' : '> 1'}$, la série $\\sum u_n$ ${c < d ? 'converge' : 'diverge'} (règle de d'Alembert).`.replace('^{1}', '')
      );
    }
    const c = this.randInt(2, 9), k = this.randInt(1, 2);
    return this.makeMcq('L2-SER', 1, 'Règle de d\'Alembert',
      'Calculer la limite du rapport $\\frac{u_{n+1}}{u_n}$',
      `Soit $u_n = \\frac{${this.pow(String(c), 'n')}}{${k === 1 ? 'n!' : '(2n)!'}}$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$.`,
      '$\\ell = 0$',
      [String(c), '1', this.frac(1, c), this.frac(c, 2)].map((x) => `$\\ell = ${x}$`),
      `Simplifie $\\frac{${k === 1 ? '(n + 1)!' : '(2n + 2)!'}}{${k === 1 ? 'n!' : '(2n)!'}}$.`,
      'Le numérosur reste constant alors que le dénominateur tend vers $+\\infty$.'.replace('numérosur', 'numérateur'),
      `$\\frac{u_{n+1}}{u_n} = \\frac{${c}}{${k === 1 ? 'n + 1' : '(2n + 1)(2n + 2)'}} \\to 0 < 1$ : la série $\\sum u_n$ converge (règle de d'Alembert).`
    );
  },
_L2SER_altBound() {
    const a = this.randInt(1, 3), b = this.randInt(0, 4), N = this.randInt(3, 12);
    const den = `${this.coefStr(a, 'n')}${b ? ` + ${b}` : ''}`;
    const nxt = a * (N + 1) + b;
    return this._L23_mcq('L2-SER', 2, 'Série alternée : majoration du reste',
      'Appliquer le critère spécial des séries alternées',
      `Soit $S = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{${den}${b === 0 ? ' + 1' : ''}}$ et $R_{${N}} = \\sum_{n=${N + 1}}^{+\\infty} \\frac{(-1)^n}{${den}${b === 0 ? ' + 1' : ''}}$ son reste d'ordre $${N}$. Donner le majorant de $|R_{${N}}|$ fourni par le critère spécial des séries alternées.`,
      `$|R_{${N}}| \\leq ${this.frac(1, nxt + (b === 0 ? 1 : 0))}$`,
      [this.frac(1, a * N + b + (b === 0 ? 1 : 0)), this.frac(1, a * (N + 2) + b + (b === 0 ? 1 : 0)), this.frac(1, N + 1), this.frac(2, nxt + (b === 0 ? 1 : 0))].map((x) => `$|R_{${N}}| \\leq ${x}$`),
      'La suite $\\left(\\frac{1}{an + b}\\right)$ est décroissante et tend vers $0$ : le critère spécial s\'applique.',
      'Le reste est majoré en valeur absolue par la valeur absolue de son premier terme.',
      `Le premier terme du reste est obtenu pour $n = ${N + 1}$ : $|R_{${N}}| \\leq \\frac{1}{${a === 1 ? '' : a + ' \\times '}${N + 1}${b === 0 ? ' + 1' : ` + ${b}`}} = ${this.frac(1, nxt + (b === 0 ? 1 : 0))}$, et $R_{${N}}$ est du signe de $(-1)^{${N + 1}}$.`,
      `1/${nxt + (b === 0 ? 1 : 0)}`, 'Saisir le majorant sous forme de fraction.'
    );
  },
_L2SER_cauchy() {
    let a, b, c, d;
    do { a = this.randInt(1, 6); c = this.randInt(1, 6); b = this.randInt(-3, 4); d = this.randInt(1, 5); } while (a === c || this.gcd(a, c) !== 1);
    const L = this.frac(a, c);
    return this.makeMcq('L2-SER', 2, 'Règle de Cauchy',
      'Calculer la limite de $\\sqrt[n]{u_n}$',
      `Soit $u_n = \\left(\\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}}\\right)^n$ pour $n \\geq 1$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\sqrt[n]{u_n}$.`,
      `$\\ell = ${L}$`,
      [this.frac(c, a), '1', '0', this.frac(a + b, c + d)].map((x) => `$\\ell = ${x}$`),
      'Pour $n$ assez grand, $u_n > 0$ et $\\sqrt[n]{u_n}$ est la fraction entre parenthèses.',
      'Une fraction rationnelle en $n$ tend vers le quotient des coefficients dominants.',
      `$\\sqrt[n]{u_n} = \\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}} \\to ${L}$. Comme $\\ell ${a < c ? '< 1' : '> 1'}$, la série $\\sum u_n$ ${a < c ? 'converge' : 'diverge grossièrement'} (règle de Cauchy).`
    );
  },
_L2SER_cauchyProd() {
    const pick = () => { let p, r; do { r = this.randInt(2, 5); p = this.randNonZero(-(r - 1), r - 1); } while (this.gcd(p, r) !== 1); return [p, r]; };
    let A, B;
    do { A = pick(); B = pick(); } while (A[0] * B[1] === A[1] * B[0]);
    const num = A[1] * B[1], den = (A[1] - A[0]) * (B[1] - B[0]);
    const fa = this.frac(A[0], A[1]), fb = this.frac(B[0], B[1]);
    return this.makeMcq('L2-SER', 3, 'Produit de Cauchy de deux séries géométriques',
      'Calculer la somme d\'un produit de Cauchy de séries absolument convergentes',
      `On pose $c_n = \\sum_{k=0}^{n} \\left(${fa}\\right)^k \\left(${fb}\\right)^{n-k}$. Calculer $S = \\sum_{n=0}^{+\\infty} c_n$.`,
      `$S = ${this.frac(num, den)}$`,
      [this.frac(A[1], A[1] - A[0]), this.frac(A[1] * (B[1] - B[0]) + B[1] * (A[1] - A[0]), den), this.frac(num, den * 2), this.frac(-num, den)].map((x) => `$S = ${x}$`),
      '$(c_n)$ est le produit de Cauchy de deux séries géométriques.',
      'Les deux séries géométriques convergent absolument : la somme du produit de Cauchy est le produit des sommes.',
      `$\\sum \\left(${fa}\\right)^n = \\frac{1}{1 - \\left(${fa}\\right)} = ${this.frac(A[1], A[1] - A[0])}$ et $\\sum \\left(${fb}\\right)^n = ${this.frac(B[1], B[1] - B[0])}$, donc $S = ${this.frac(A[1], A[1] - A[0])} \\times ${this.frac(B[1], B[1] - B[0])} = ${this.frac(num, den)}$.`
    );
  },
_L2SER_altRank() {
    const a = this.randInt(1, 4), b = this.randInt(1, 6);
    const M = this.randChoice([50, 100, 200, 500, 1000]);
    const N = Math.max(0, Math.ceil((M - b) / a) - 1);
    return this.makeMcq('L2-SER', 3, 'Série alternée : rang garantissant une précision',
      'Utiliser la majoration du reste d\'une série alternée',
      `Soit $S = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{${this.poly([[a, 'n'], [b, '']])}}$ et $S_N$ sa somme partielle d'indice $N$. Quel est le plus petit entier $N$ pour lequel le critère spécial des séries alternées garantit $|S - S_N| \\leq ${this.frac(1, M)}$ ?`,
      `$N = ${N}$`,
      [N + 1, N - 1, M, Math.ceil(M / a)].filter((x) => x >= 0 && x !== N).map((x) => `$N = ${x}$`),
      '$|S - S_N| = |R_N|$ est majoré par le premier terme négligé.',
      `Cherche le plus petit $N$ tel que $\\frac{1}{${this.poly([[a, '(N + 1)'], [b, '']])}} \\leq ${this.frac(1, M)}$.`,
      `$|R_N| \\leq \\frac{1}{${this.poly([[a, '(N + 1)'], [b, '']])}}$, qui est $\\leq ${this.frac(1, M)}$ si et seulement si $${this.poly([[a, '(N + 1)'], [b, '']])} \\geq ${M}$, soit $N \\geq ${this.frac(M - b, a)} - 1$. Le plus petit entier convenable est $N = ${N}$.`
    );
  },
_L2SER_tele3() {
    const a = this.randInt(0, 4), c = this.randChoice([1, 3, 4, 5, 6]);
    const ans = this.frac(c, 2 * (a + 1) * (a + 2));
    const f = (k) => (a + k === 0 ? 'n' : `n + ${a + k}`);
    return this.makeMcq('L2-SER', 4, 'Série télescopique d\'ordre 2',
      'Décomposer en éléments simples et télescoper',
      `Calculer $S = \\sum_{n=1}^{+\\infty} \\frac{${c}}{(${f(0)})(${f(1)})(${f(2)})}$.`.replace('(n)', 'n'),
      `$S = ${ans}$`,
      [this.frac(c, (a + 1) * (a + 2)), this.frac(c, (a + 1) * (a + 2) * (a + 3)), this.frac(c, 4 * (a + 1) * (a + 2)), this.frac(c, 2 * (a + 1))].map((x) => `$S = ${x}$`),
      `Écris $\\frac{1}{(${f(0)})(${f(1)})(${f(2)})}$ comme la moitié de $\\frac{1}{(${f(0)})(${f(1)})} - \\frac{1}{(${f(1)})(${f(2)})}$.`.replace('(n)', 'n').replace('(n)', 'n'),
      'C\'est une différence $v_n - v_{n+1}$ : la somme vaut $\\frac{1}{2} v_1$.',
      `Avec $v_n = \\frac{1}{(${f(0)})(${f(1)})}$ : $S = ${this.frac(c, 2)} \\sum_{n \\geq 1} (v_n - v_{n+1}) = ${this.frac(c, 2)} v_1 = \\frac{${c}}{2 \\times ${a + 1} \\times ${a + 2}} = ${ans}$.`.replace('(n)', 'n')
    );
  },
_L2SER_n2q() {
    let p, r;
    do { r = this.randInt(2, 5); p = this.randNonZero(-(r - 1), r - 1); } while (this.gcd(p, r) !== 1);
    const num = p * (r + p) * r, den = (r - p) ** 3;
    const x = this.frac(p, r);
    return this.makeMcq('L2-SER', 4, 'Série $\\sum n^2 x^n$',
      'Dériver deux fois la série géométrique',
      `Calculer $S = \\sum_{n=1}^{+\\infty} n^2 \\left(${x}\\right)^n$.`,
      `$S = ${this.frac(num, den)}$`,
      [this.frac(p * r, (r - p) ** 2), this.frac(p * r * r, den), this.frac(num, (r - p) ** 2 * r), this.frac(2 * p * r * r, den)].map((y) => `$S = ${y}$`),
      'Pour $|x| < 1$, $\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ ; dérive et multiplie par $x$.',
      '$\\sum_{n \\geq 1} n^2 x^n = \\frac{x(1 + x)}{(1 - x)^3}$.',
      `Avec $x = ${x}$ : $1 + x = ${this.frac(r + p, r)}$ et $1 - x = ${this.frac(r - p, r)}$, donc $S = \\frac{${x} \\times ${this.frac(r + p, r)}}{\\left(${this.frac(r - p, r)}\\right)^3} = ${this.frac(num, den)}$.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-10': ['L2-SER']
};
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-10"] = "f181bc";
