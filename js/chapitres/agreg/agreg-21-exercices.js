// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_PRC(tier) {
    const more = this._L23_more('L3PRC', tier);
    if (more) return more;
    const C = 'L3-PRC';
    if (tier === 1) {
      if (Math.random() < 0.55) {
        const l = this.randInt(1, 8);
        const le = l === 1 ? '' : l;
        const which = this.randInt(0, 2);
        if (which === 2) {
          const t = this.randInt(1, 4);
          return this.makeMcq(C, 1, 'Loi exponentielle : fonction de survie',
            'Calculer $P(X > t)$ pour une loi exponentielle',
            `Soit $X$ une variable aléatoire de loi exponentielle de paramètre $\\lambda = ${l}$. Calculer $P(X > ${t})$.`,
            `$e^{-${l * t}}$`,
            [`$1 - e^{-${l * t}}$`, `$e^{-${t}}$`, `$${l === 1 ? 2 : l}e^{-${l * t}}$`, `$e^{-${this.frac(t, l)}}$`, `$e^{-${l + t}}$`, `$1 - e^{-${t}}$`].filter((x) => x !== `$e^{-${l * t}}$`),
            'La densité est $f(x) = \\lambda e^{-\\lambda x}$ sur $[0 ; +\\infty[$.',
            '$P(X > t) = \\int_t^{+\\infty} \\lambda e^{-\\lambda x}\\,dx$.',
            `$P(X > ${t}) = \\int_{${t}}^{+\\infty} ${le}e^{-${le}x}\\,dx = e^{-${l * t}}$.`);
        }
        if (which === 0) {
          const m = this.randInt(1, 6);
          const me = m === 1 ? '' : m;
          const ans = this.frac(1, l + m);
          return this.makeMcq(C, 1, 'Minimum de deux lois exponentielles indépendantes',
            'Déterminer la loi du minimum de variables exponentielles indépendantes',
            `Soient $X \\sim \\mathcal{E}(${l})$ et $Y \\sim \\mathcal{E}(${m})$ indépendantes, et $T = \\min(X, Y)$. Que vaut $E(T)$ ?`,
            `$E(T) = ${ans}$`,
            [this.frac(1, l * m), this.frac(l + m, l * m), this.frac(1, Math.min(l, m)), this.frac(1, 2 * (l + m)), this.frac(2, l + m)].filter((w) => w !== ans).map((w) => `$E(T) = ${w}$`),
            'Calcule la fonction de survie $P(T > t)$ : l\'événement $\\{T > t\\}$ est l\'intersection de $\\{X > t\\}$ et $\\{Y > t\\}$, et tu peux utiliser l\'indépendance.',
            `Pour $t \\geq 0$, $P(T > t) = P(X > t)\\,P(Y > t) = e^{-${le}t} \\times e^{-${me}t}$ : reconnais une loi usuelle.`,
            `Pour $t \\geq 0$, par indépendance, $P(T > t) = P(X > t)\\,P(Y > t) = e^{-${le}t}\\,e^{-${me}t} = e^{-${l + m}t}$. Donc $T \\sim \\mathcal{E}(${l + m})$ et $E(T) = ${ans}$ (et non la somme ou le minimum des espérances).`);
        }
        const s = this.randInt(1, 4), t = this.randInt(1, 4);
        const ans = `e^{-${l * t}}`;
        return this.makeMcq(C, 1, 'Loi exponentielle : absence de mémoire',
          'Utiliser la propriété d\'absence de mémoire',
          `Soit $X$ une variable aléatoire de loi exponentielle de paramètre $\\lambda = ${l}$. Calculer la probabilité conditionnelle $P(X > ${s + t} \\mid X > ${s})$.`,
          `$${ans}$`,
          [`e^{-${l * (s + t)}}`, `e^{-${l * s}}`, `1 - e^{-${l * t}}`, `e^{-${l * s * t}}`, `e^{-${t}}`].filter((w) => w !== ans).map((w) => `$${w}$`),
          `Écris la définition $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ et remarque que $\\{X > ${s + t}\\} \\subset \\{X > ${s}\\}$ ; utilise $P(X > u) = e^{-\\lambda u}$.`,
          `$P(X > ${s + t} \\mid X > ${s}) = \\frac{P(X > ${s + t})}{P(X > ${s})} = \\frac{e^{-${l * (s + t)}}}{e^{-${l * s}}}$.`,
          `Comme $\\{X > ${s + t}\\} \\subset \\{X > ${s}\\}$, $P(X > ${s + t} \\mid X > ${s}) = \\frac{e^{-${l * (s + t)}}}{e^{-${l * s}}} = e^{-${l * t}} = P(X > ${t})$ : la loi exponentielle est sans mémoire.`);
      }
      const a = this.randInt(-5, 4);
      const b = a + this.randInt(1, 8);
      const ans = this.frac(a * a + a * b + b * b, 3);
      const P = (v) => (v < 0 ? `(${v})` : `${v}`);
      const k = b - a === 1 ? '' : `${this.frac(1, b - a)} \\times `;
      const raw = `\\frac{${b ** 3 - a ** 3}}{${3 * (b - a)}}`;
      const step = raw === ans ? '' : ` = ${raw}`;
      return this.makeMcq(C, 1, 'Loi uniforme continue : moment d\'ordre 2',
        'Calculer un moment par la formule de transfert',
        `Soit $X$ une variable aléatoire de loi uniforme sur $[${a} ; ${b}]$. Que vaut $E(X^2)$ ?`,
        `$E(X^2) = ${ans}$`,
        [this.frac((a + b) ** 2, 4), this.frac((b - a) ** 2, 12), this.frac(a * a + b * b, 2), this.frac(b ** 3 - a ** 3, 3), this.frac((b - a) ** 2, 3)].filter((w) => w !== ans).map((w) => `$E(X^2) = ${w}$`),
        'Formule de transfert : $E(X^2) = \\int x^2 f(x)\\,dx$, où $f$ est la densité de $X$ (constante sur le segment, nulle ailleurs).',
        `Ici $f = ${this.frac(1, b - a)}$ sur $[${a} ; ${b}]$, donc $E(X^2) = ${k}\\int_{${a}}^{${b}} x^2\\,dx = ${k}\\frac{${P(b)}^3 - ${P(a)}^3}{3}$.`,
        `$E(X^2) = ${k}\\frac{${P(b)}^3 - ${P(a)}^3}{3}${step} = ${ans}$. Contrôle : $E(X^2) = \\text{Var}(X) + E(X)^2 = ${this.frac((b - a) ** 2, 12)} + \\left(${this.frac(a + b, 2)}\\right)^2$.`);
    }
    const N = (m, v) => `$\\mathcal{N}(${m}, ${v})$`;
    if (tier === 2) {
      if (Math.random() < 0.5) {
        const mu = this.randInt(-5, 8);
        const s2 = this.randInt(1, 9);
        const a = this.randNonZero(-4, 4);
        const b = this.randInt(-6, 6);
        return this._L23_mcq(C, 2, 'Transformation affine d\'une variable gaussienne',
          'Déterminer la loi de $aX + b$ pour $X$ gaussienne',
          `Soit $X \\sim \\mathcal{N}(${mu}, ${s2})$ (moyenne $${mu}$, variance $${s2}$). Quelle est la loi de $Y = ${this.poly([[a, 'X'], [b, '']])}$ ?`,
          N(a * mu + b, a * a * s2),
          [N(a * mu + b, Math.abs(a) * s2), N(a * mu, a * a * s2), N(a * mu + b, a * a * s2 + b * b), N(mu + b, a * a * s2), N(a * mu + b, s2), N(a * mu - b, a * a * s2), N(a * mu + b, a * a * s2 + 1), N(a * mu + b + 1, a * a * s2)],
          'Une transformation affine d\'une gaussienne est gaussienne : il suffit de calculer son espérance avec $E(aX + b) = aE(X) + b$ et sa variance avec $\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$.',
          `$E(Y) = ${a} \\times ${this.paren(mu)}${b ? ' ' + this.formatSign(b) : ''} = ${a * mu + b}$ ; reste la variance, où le terme constant n'intervient pas.`,
          `$Y$ est gaussienne, d'espérance $${a} \\times ${this.paren(mu)}${b ? ' ' + this.formatSign(b) : ''} = ${a * mu + b}$ et de variance $${this.paren(a)}^2 \\times ${s2} = ${a * a * s2}$.`,
          `(${a * mu + b};${a * a * s2})`, 'La loi de $Y$ est une loi normale $\\mathcal{N}(m, v)$ : saisir (m;v), moyenne puis variance, par exemple (3;8).');
      }
      const m1 = this.randInt(-5, 6);
      const m2 = this.randInt(-5, 6);
      const v1 = this.randInt(1, 9);
      const v2 = this.randInt(1, 9);
      const minus = Math.random() < 0.5;
      return this._L23_mcq(C, 2, 'Somme de variables gaussiennes indépendantes',
        'Additionner moyennes et variances de gaussiennes indépendantes',
        `Soient $X \\sim \\mathcal{N}(${m1}, ${v1})$ et $Y \\sim \\mathcal{N}(${m2}, ${v2})$ indépendantes (paramètres : moyenne, variance). Quelle est la loi de $X ${minus ? '-' : '+'} Y$ ?`,
        N(minus ? m1 - m2 : m1 + m2, v1 + v2),
        [N(minus ? m1 - m2 : m1 + m2, Math.abs(v1 - v2)), N(minus ? m1 + m2 : m1 - m2, v1 + v2), N(minus ? m1 - m2 : m1 + m2, (v1 + v2) ** 2), N(minus ? m1 - m2 : m1 + m2, v1 * v2), N(minus ? m1 - m2 : m1 + m2, v1 + v2 + 1), N(m2 - m1 === m1 - m2 ? m1 + m2 + 1 : (minus ? m2 - m1 : m1 + m2 + 1), v1 + v2)],
        'La somme ou la différence de deux gaussiennes indépendantes est gaussienne : calcule son espérance par linéarité, puis sa variance grâce à l\'indépendance.',
        `$E(X ${minus ? '-' : '+'} Y) = ${m1 && m2 ? `${m1} ${minus ? '-' : '+'} ${this.paren(m2)} = ` : ''}${minus ? m1 - m2 : m1 + m2}$ ; pour la variance, les variances s'ajoutent pour des variables indépendantes, même pour une différence.`,
        `$X ${minus ? '-' : '+'} Y$ est gaussienne d'espérance $${m1 && m2 ? `${m1} ${minus ? '-' : '+'} ${this.paren(m2)} = ` : ''}${minus ? m1 - m2 : m1 + m2}$ et de variance $${v1} + ${v2} = ${v1 + v2}$ (indépendance).`,
        `(${minus ? m1 - m2 : m1 + m2};${v1 + v2})`, `La loi de $X ${minus ? '-' : '+'} Y$ est une loi normale $\\mathcal{N}(m, v)$ : saisir (m;v), moyenne puis variance, par exemple (3;8).`);
    }
    if (tier === 3) {
      let s1;
      let s2;
      let c;
      do { s1 = this.randInt(1, 9); s2 = this.randInt(1, 9); c = this.randInt(-4, 4); } while (s1 * s2 <= c * c || c === 0);
      const cov = this._L3pm([[s1, c], [c, s2]]);
      const a = this.randNonZero(-3, 3);
      const b = this.randNonZero(-3, 3);
      if (Math.random() < 0.6) {
        const ans = a * a * s1 + 2 * a * b * c + b * b * s2;
        return this.makeMcq(C, 3, 'Vecteur gaussien : variance d\'une combinaison linéaire',
          'Utiliser la matrice de covariance $\\Sigma$ : $\\text{Var}({}^tu\\,Z) = {}^tu\\,\\Sigma u$',
          `Soit $(X, Y)$ un vecteur gaussien centré de matrice de covariance $\\Sigma = ${cov}$. Que vaut $\\text{Var}(${this.poly([[a, 'X'], [b, 'Y']])})$ ?`,
          `$${ans}$`,
          [a * a * s1 + b * b * s2, a * a * s1 + a * b * c + b * b * s2, a * a * s1 - 2 * a * b * c + b * b * s2, a * s1 + b * s2, ans + 2 * c].map((v) => `$${v}$`),
          '$\\text{Var}(aX + bY) = a^2\\text{Var}(X) + 2ab\\,\\mathrm{Cov}(X, Y) + b^2\\text{Var}(Y)$.',
          `Ici $\\text{Var}(X) = ${s1}$, $\\text{Var}(Y) = ${s2}$, $\\mathrm{Cov}(X, Y) = ${c}$.`,
          `$V = ${this.paren(a)}^2 \\times ${s1} + 2 \\times ${this.paren(a)} \\times ${this.paren(b)} \\times ${this.paren(c)} + ${this.paren(b)}^2 \\times ${s2} = ${ans}$.`);
      }
      const ans = a * s1 + b * c;
      return this.makeMcq(C, 3, 'Vecteur gaussien : covariance',
        'Calculer une covariance par bilinéarité',
        `Soit $(X, Y)$ un vecteur gaussien centré de matrice de covariance $\\Sigma = ${cov}$. Que vaut $\\mathrm{Cov}(${this.poly([[a, 'X'], [b, 'Y']])}, X)$ ?`,
        `$${ans}$`,
        [a * s1, a * s1 + b * s2, a * c + b * s1, ans + c, -ans].map((v) => `$${v}$`),
        'La covariance est bilinéaire.',
        '$\\mathrm{Cov}(X, X) = \\text{Var}(X)$.',
        `$\\mathrm{Cov}(aX + bY, X) = a \\text{Var}(X) + b\\,\\mathrm{Cov}(Y, X) = ${this.paren(a)} \\times ${s1} + ${this.paren(b)} \\times ${this.paren(c)} = ${ans}$. ${ans === 0 ? 'Ces deux variables, conjointement gaussiennes et non corrélées, sont indépendantes.' : ''}`);
    }
    const m = this.randChoice([6, 8, 10, 12, 16, 20]);
    const n = m * m;
    const mu = this.randInt(1, 9);
    const sigma = this.randInt(1, 6);
    const z = this.randChoice([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
    const s = n * mu + z * sigma * m;
    const Phi = (v) => `$\\Phi(${this.dec(v)})$`;
    return this.makeMcq(C, 4, 'Théorème central limite : approximation gaussienne',
      'Centrer et réduire une somme de variables i.i.d.',
      `Soient $X_1, \\dots, X_{${n}}$ des variables i.i.d. d'espérance $${mu}$ et d'écart-type $${sigma}$, et $S = X_1 + \\dots + X_{${n}}$. D'après le théorème central limite, $P(S \\le ${s})$ est approximativement égale à (où $\\Phi$ est la fonction de répartition de $\\mathcal{N}(0, 1)$) :`,
      Phi(z),
      [Phi(-z), Phi(z * m), Phi(z * sigma), Phi((z * m) / 2), Phi(z * sigma * m)],
      '$\\frac{S - n\\mu}{\\sigma\\sqrt{n}}$ suit approximativement $\\mathcal{N}(0, 1)$.',
      `Ici $n\\mu = ${n * mu}$ et $\\sigma\\sqrt{n} = ${sigma * m}$.`,
      `$P(S \\le ${s}) = P\\left(\\frac{S - ${n * mu}}{${sigma * m}} \\le \\frac{${s} - ${n * mu}}{${sigma * m}}\\right) \\approx \\Phi(${this.dec(z)})$.`);
  },
_L3pm(rows) {
    return `\\begin{pmatrix} ${rows.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
  },
_L3PRC_fams(tier) {
    return {
      1: [this._L3PRC_risk, this._L3PRC_bias],
      2: [this._L3PRC_norm, this._L3PRC_ciHalf],
      3: [this._L3PRC_test, this._L3PRC_gaussIndep],
      4: [this._L3PRC_tclParams, this._L3PRC_ciProp, this._L3PRC_emv]
    }[tier];
  },
_L3PRC_risk() {
    const n = this.randChoice([4, 5, 8, 10, 16, 20, 25, 50, 100]);
    const v = this.randInt(1, 20);
    if (v === n) return this._L3PRC_risk();
    const T = (x) => `$R = ${x}$`;
    const ans = this.frac(v, n);
    return this.makeMcq('L3-PRC', 1, 'Risque quadratique de la moyenne empirique',
      'Calculer le risque d\'un estimateur sans biais',
      `Soit $(X_1, \\dots, X_{${n}})$ un échantillon i.i.d. d'espérance $\\mu$ et de variance $\\sigma^2 = ${v}$. Calculer le risque quadratique $R = \\mathbb{E}\\left[(\\bar{X}_n - \\mu)^2\\right]$ de la moyenne empirique.`,
      T(ans),
      [this.frac(v * v, n), this.frac(v, n * n), String(v), this.frac(n, v)].filter((x) => x !== ans).map(T),
      'Le risque quadratique est la somme de la variance et du carré du biais.',
      'La moyenne empirique est sans biais : il reste à calculer sa variance.',
      `$\\bar{X}_n$ est sans biais, donc $R = \\text{Var}(\\bar{X}_n) = \\frac{\\sigma^2}{n} = ${ans === `\\frac{${v}}{${n}}` ? ans : `\\frac{${v}}{${n}} = ${ans}`}$.`
    );
  },
_L3PRC_bias() {
    const p = this.randInt(1, 5);
    const q = this.randInt(2, 5);
    if (this.gcd(p, q) !== 1) return this._L3PRC_bias();
    const m = this.randNonZero(-12, 12);
    const T = (x) => `$b = ${x}$`;
    const ans = this.frac((p - q) * m, q);
    return this.makeMcq('L3-PRC', 1, 'Biais d\'un estimateur',
      'Calculer le biais d\'un estimateur',
      `Soit $\\bar{X}_n$ la moyenne empirique d'un échantillon d'espérance $\\mu = ${m}$. On estime $\\mu$ par $T = ${this.frac(p, q)}\\,\\bar{X}_n$. Calculer le biais $b = \\mathbb{E}[T] - \\mu$.`,
      T(ans),
      [this.frac(p * m, q), this.frac((q - p) * m, q), this.frac(p - q, q), this.frac((p + q) * m, q)].filter((x) => x !== ans).map(T),
      'Utilise la linéarité de l\'espérance et $\\mathbb{E}[\\bar{X}_n] = \\mu$.',
      `Ici $\\mathbb{E}[T] = ${this.frac(p, q)}\\,\\mu$.`,
      `$\\mathbb{E}[T] = ${this.frac(p, q)} \\times ${this.paren(m)} = ${this.frac(p * m, q)}$, donc $b = ${this.frac(p * m, q)} - ${this.paren(m)} = ${ans}$.`
    );
  },
_L3PRC_ciHalf() {
    const k = this.randChoice([4, 5, 8, 10, 16, 20, 25]);
    const s = this.randInt(1, 9);
    const T = (x) => `$\\delta = ${x}$`;
    const dv = (x) => this.dec(x, 4);
    const ans = 1.96 * s / k;
    const dist = [1.96 * s * s / k, 1.96 * s / (k * k), 1.96 * s / (2 * k), 1.645 * s / k];
    return this.makeMcq('L3-PRC', 2, 'Demi-largeur d\'un intervalle de confiance',
      'Construire un intervalle de confiance sur une moyenne',
      `Pour un échantillon de taille $n = ${k * k}$ d'une loi gaussienne d'écart type connu $\\sigma = ${s}$, on construit l'intervalle de confiance de niveau $95\\,\\%$ de la moyenne, avec le quantile $1{,}96$. Calculer sa demi-largeur $\\delta$.`,
      T(dv(ans)),
      dist.filter((x) => Math.abs(x - ans) > 1e-9).map((x) => T(dv(x))),
      'L\'intervalle est $\\bar{x} \\pm 1{,}96\\,\\frac{\\sigma}{\\sqrt{n}}$.',
      `Ici $\\sqrt{n} = ${k}$.`,
      `$\\delta = 1{,}96 \\times \\frac{${s}}{${k}} = ${dv(ans)}$.`
    );
  },
_L3PRC_test() {
    const k = this.randChoice([4, 5, 10, 20]);
    const s = this.randChoice([2, 4, 5, 10]);
    const m0 = this.randInt(10, 50);
    const z = this.randChoice([-3, -2.5, -2, -1.75, -1.5, -1.25, -1, -0.5, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]);
    const xb = m0 + z * s / k;
    if (!this.isDecimal(xb, 4)) return this._L3PRC_test();
    const decide = (u) => (Math.abs(u) > 1.96 ? 'on rejette $H_0$' : 'on ne rejette pas $H_0$');
    const other = (u) => (Math.abs(u) > 1.96 ? 'on ne rejette pas $H_0$' : 'on rejette $H_0$');
    const T = (u, d) => `$z = ${this.dec(u, 4)}$ : ${d}`;
    const q = this.makeMcq('L3-PRC', 3, 'Test bilatéral sur une moyenne',
      'Conduire un test sur une moyenne à variance connue',
      `Sur un échantillon gaussien de taille $n = ${k * k}$, d'écart type connu $\\sigma = ${s}$, on observe $\\bar{x} = ${this.dec(xb, 4)}$. On teste au niveau $5\\,\\%$ l'hypothèse $H_0 : \\mu = ${m0}$ contre $H_1 : \\mu \\neq ${m0}$, avec la statistique $z = \\sqrt{n}\\,\\frac{\\bar{x} - ${m0}}{\\sigma}$ et le seuil $1{,}96$. Quelle est la bonne conclusion ?`,
      T(z, decide(z)),
      [T(z, other(z)), T(z / k, decide(z / k)), T(z * k, decide(z * k)), T(-z, other(z))],
      'Calcule $z$, puis compare $|z|$ au seuil.',
      `Ici $\\sqrt{n} = ${k}$ : attention à ne pas utiliser $n$ à la place de $\\sqrt{n}$.`,
      `$z = ${k} \\times \\frac{${this.dec(xb, 4)} - ${m0}}{${s}} = ${this.dec(z, 4)}$ et $|z| ${Math.abs(z) > 1.96 ? '>' : '<'} 1{,}96$, donc ${decide(z)} au niveau $5\\,\\%$.`
    );
    q.keepMcq = true;
    return q;
  },
_L3PRC_gaussIndep() {
    const v1 = this.randInt(1, 9);
    const v2 = this.randInt(1, 9);
    const c = this.randNonZero(-8, 8);
    if (c * c >= v1 * v2) return this._L3PRC_gaussIndep();
    const T = (x) => `$a = ${x}$`;
    const ans = this.frac(c, v1);
    return this.makeMcq('L3-PRC', 3, 'Décorréler deux composantes gaussiennes',
      'Utiliser le critère d\'indépendance dans un vecteur gaussien',
      `Soit $(X, Y)$ un vecteur gaussien centré avec $\\text{Var}(X) = ${v1}$, $\\text{Var}(Y) = ${v2}$ et $\\text{Cov}(X, Y) = ${c}$. Pour quelle valeur de $a$ les variables $Y - aX$ et $X$ sont-elles indépendantes ?`,
      T(ans),
      [this.frac(c, v2), this.frac(v1, c), this.frac(c, v1 * v2), this.frac(-c, v1)].filter((x) => x !== ans).map(T),
      '$(X, Y - aX)$ est l\'image linéaire d\'un vecteur gaussien : c\'est un vecteur gaussien, donc l\'indépendance équivaut à une covariance nulle.',
      'Développe $\\text{Cov}(Y - aX, X)$ par bilinéarité.',
      `$(X, Y - aX)$ est gaussien, et $\\text{Cov}(Y - aX, X) = \\text{Cov}(X, Y) - a\\,\\text{Var}(X) = ${c} - ${v1 === 1 ? '' : v1}a$. Cette covariance est nulle si et seulement si $a = ${ans}$.`
    );
  },
_L3PRC_ciProp() {
    const m = this.randChoice([10, 20, 50, 100]);
    const [p, s] = this.randChoice([[0.5, 0.5], [0.2, 0.4], [0.8, 0.4], [0.1, 0.3], [0.9, 0.3]]);
    const T = (x) => `$\\delta = ${x}$`;
    const dv = (x) => this.dec(x, 5);
    const ans = 1.96 * s / m;
    const dist = [1.96 * s * s / m, 1.96 * s / (m * m), 1.96 * s, 1.645 * s / m];
    return this.makeMcq('L3-PRC', 4, 'Intervalle de confiance sur une proportion',
      'Construire un intervalle de confiance asymptotique',
      `Sur $n = ${m * m}$ observations d'une loi de Bernoulli, la fréquence observée est $\\hat{p} = ${this.dec(p, 1)}$. Calculer la demi-largeur $\\delta$ de l'intervalle de confiance asymptotique de niveau $95\\,\\%$, avec le quantile $1{,}96$.`,
      T(dv(ans)),
      dist.filter((x) => Math.abs(x - ans) > 1e-9).map((x) => T(dv(x))),
      'L\'intervalle est $\\hat{p} \\pm 1{,}96\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$.',
      `Ici $\\sqrt{n} = ${m}$ ; calcule $\\sqrt{\\hat{p}(1 - \\hat{p})}$.`,
      `$\\sqrt{\\hat{p}(1 - \\hat{p})} = ${this.dec(s, 1)}$, donc $\\delta = 1{,}96 \\times \\frac{${this.dec(s, 1)}}{${m}} = ${dv(ans)}$.`
    );
  },
_L3PRC_emv() {
    const n = this.randChoice([5, 8, 10, 12, 20]);
    const S = this.randInt(10, 60);
    const expo = Math.random() < 0.5;
    const T = (x) => `$\\hat{\\lambda} = ${x}$`;
    const ans = expo ? this.frac(n, S) : this.frac(S, n);
    const dist = expo
      ? [this.frac(S, n), this.frac(n - 1, S), this.frac(1, S), this.frac(n * n, S)]
      : [this.frac(n, S), this.frac(S, n - 1), this.frac(S, n * n), String(S)];
    const lik = expo
      ? `\\ell(\\lambda) = ${n} \\ln \\lambda - ${S}\\lambda`
      : `\\ell(\\lambda) = ${S} \\ln \\lambda - ${n}\\lambda + c`;
    return this.makeMcq('L3-PRC', 4, 'Estimateur du maximum de vraisemblance',
      'Déterminer un estimateur du maximum de vraisemblance',
      `On dispose de $n = ${n}$ observations $x_1, \\dots, x_n$ de somme $\\sum_i x_i = ${S}$, modélisées par un échantillon de loi ${expo ? 'exponentielle $\\mathcal{E}(\\lambda)$' : 'de Poisson $\\mathcal{P}(\\lambda)$'}, $\\lambda > 0$. Déterminer l'estimation du maximum de vraisemblance $\\hat{\\lambda}$.`,
      T(ans),
      dist.filter((x) => x !== ans).map(T),
      'Écris la log-vraisemblance $\\ell(\\lambda) = \\sum_i \\ln(\\ldots)$, puis annule sa dérivée.',
      `On obtient $${lik}$${expo ? '' : ', où $c$ ne dépend pas de $\\lambda$'}.`,
      `$${lik}$${expo ? '' : ' ($c$ ne dépend pas de $\\lambda$)'}. La fonction $\\ell$ est strictement concave, et $\\ell'(\\lambda) = ${expo ? `\\frac{${n}}{\\lambda} - ${S}` : `\\frac{${S}}{\\lambda} - ${n}`}$ s'annule en $\\hat{\\lambda} = ${ans}$.`
    );
  },
_L3PRC_norm() {
    const k = this.randInt(1, 3), a = this.randInt(2, 3);
    const ans = this.frac(k + 1, a ** (k + 1));
    return this.makeMcq('L3-PRC', 2, 'Constante de normalisation d\'une densité',
      'Imposer $\\int f = 1$',
      `Pour quelle valeur de $c$ la fonction $f(x) = ${this.pow('cx', k).replace('cx^', 'cx^')}$ sur $[0 ; ${a}]$ (et $0$ ailleurs) est-elle une densité de probabilité ?`.replace(`cx^{${k}}`, `c x^{${k}}`),
      `$c = ${ans}$`,
      [this.frac(1, a ** (k + 1)), this.frac(k + 1, a ** k), this.frac(k, a ** (k + 1)), this.frac(a ** (k + 1), k + 1)].filter((x) => x !== ans).map((x) => `$c = ${x}$`),
      'Une densité est positive et d\'intégrale égale à $1$.',
      `$\\int_0^{${a}} ${this.pow('x', k)} \\, dx = \\frac{${a}^{${k + 1}}}{${k + 1}}$.`,
      `$c \\times \\frac{${a ** (k + 1)}}{${k + 1}} = 1$, donc $c = ${ans}$ (et $f \\geq 0$).`
    );
  },
_L3PRC_tclParams() {
    const n = this.randChoice([50, 100, 200, 400]), m = this.randInt(-3, 5), v = this.randInt(1, 9);
    const T = (a, b) => `$(\\mu ; \\sigma^2) = ${this._L23_tup([a, b])}$`;
    return this._L23_mcq('L3-PRC', 4, 'Théorème central limite : loi approchante d\'une somme',
      'Identifier les paramètres de l\'approximation normale',
      `Soit $S = X_1 + \\dots + X_{${n}}$ où les $X_i$ sont indépendantes, de même loi, d'espérance $${m}$ et de variance $${v}$. D'après le théorème central limite, la loi de $S$ est approchée par $\\mathcal{N}(\\mu, \\sigma^2)$. Donner $(\\mu ; \\sigma^2)$.`,
      T(n * m, n * v), [T(m, v), T(n * m, v), T(n * m, n * n * v), T(m, this.frac(v, n))].filter((x) => x !== T(n * m, n * v)),
      'Espérance et variance d\'une somme de variables indépendantes s\'additionnent.',
      'Le TCL dit que $\\frac{S - E(S)}{\\sqrt{\\text{Var}(S)}}$ converge en loi vers $\\mathcal{N}(0, 1)$.',
      `$E(S) = ${n} \\times ${this.paren(m)} = ${n * m}$ et $\\text{Var}(S) = ${n} \\times ${v} = ${n * v}$, d'où $(\\mu ; \\sigma^2) = ${this._L23_tup([n * m, n * v])}$.`,
      `(${n * m};${n * v})`, 'Saisir (μ;σ²).'
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = String(exact);
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, t);
  }
function Q(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    n /= g; d /= g;
    return { n, d, tex: U.frac(n, d), txt: d === 1 ? String(n) : `${n}/${d}` };
  }
const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const mul = (x, y) => Q(x.n * y.n, x.d * y.d);
const div = (x, y) => Q(x.n * y.d, x.d * y.n);
const $ = (x) => `$${x.tex}$`;
const wrong = (list, lo, hi) => list.filter((x) => (lo === undefined || x.n / x.d > lo) && (hi === undefined || x.n / x.d < hi)).map($);
const sum = (l) => l.reduce((x, y) => x + y, 0);
const DEDICATED = {
'agreg-21'(t, id) {
      const fam = {
        tchebychev() {
          const f = R(3, 12), eps = pick([[1, 2], [1, 1], [1, 4]]);
          const vx = Q(f * f - 1, 12);
          let n, v, i = 0;
          do {
            n = pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 1000]) * (eps[1] === 4 ? 10 : 1);
            v = Q(vx.n * eps[1] ** 2, vx.d * n * eps[0] ** 2);
            i++;
          } while (v.n >= v.d && i < 50);
          const e = U.frac(eps[0], eps[1]);
          return ask(id, t, 'Majoration d\'un écart à la moyenne', 'Appliquer l\'inégalité de Bienaymé-Tchebychev',
            r`On lance $${n}$ fois un dé équilibré à $${f}$ faces, numérotées de $1$ à $${f}$. Soit $\overline{X}$ la moyenne des résultats et $m$ l'espérance d'un lancer. Quelle majoration de $\mathbb{P}\big(|\overline{X} - m| \geq ${e}\big)$ l'inégalité de Bienaymé-Tchebychev fournit-elle ?`,
            $(v), wrong([mul(v, Q(eps[0], eps[1])), mul(v, Q(1, 2)), Q(eps[1] ** 2, n), Q(v.n + 1, v.d + 1), mul(v, Q(2, 1))], 0),
            r`Il faut la variance d'un seul lancer, puis celle de la moyenne.`,
            r`La variance de la loi uniforme sur $\{1, \dots, f\}$ est $\frac{f^2-1}{12}$ ; celle de la moyenne est $n$ fois plus petite.`,
            r`$\operatorname{Var}(X_1) = \frac{${f}^2 - 1}{12} = ${vx.tex}$, donc $\operatorname{Var}(\overline{X}) = \frac{1}{${n}} \times ${vx.tex}$ par indépendance. On divise par $\varepsilon^2 = ${U.frac(eps[0] ** 2, eps[1] ** 2)}$ : la majoration est $${v.tex}$.`, v.txt);
        },
        taille() {
          const s = R(1, 12), e = pick([10, 20, 25, 40, 50, 80]);
          const num = (196 * s) ** 2, den = e * e;
          const v = Math.ceil(num / den - 1e-12);
          const ed = U.dec(e / 100);
          return ask(id, t, 'Taille minimale d\'un échantillon', 'Dimensionner un échantillon',
            r`On observe un échantillon d'une loi d'écart type connu $\sigma = ${s}$ et d'espérance inconnue $m$. Quelle est la plus petite taille $n$ pour laquelle l'intervalle de confiance asymptotique $\Big[\overline{X}_n \pm 1{,}96\,\frac{\sigma}{\sqrt{n}}\Big]$ a une demi-largeur au plus égale à $${ed}$ ?`,
            `$${v}$`, [`$${Math.ceil(196 * s / e)}$`, `$${Math.max(1, v - 1)}$`, `$${Math.ceil(num * s / den) + 1}$`, `$${4 * v}$`],
            r`Écrivez l'inégalité que doit vérifier $\sqrt{n}$.`,
            r`Il faut $n \geq \Big(\frac{1{,}96 \times ${s}}{${ed}}\Big)^2$, et $n$ est entier.`,
            r`$1{,}96\frac{${s}}{\sqrt{n}} \leq ${ed}$ équivaut à $n \geq \Big(\frac{1{,}96 \times ${s}}{${ed}}\Big)^2 ${U.isDecimal(num / den, 2) ? '=' : r`\approx`} ${U.dec(num / den, 2)}$. Le plus petit entier convenable est $${v}$.`, v);
        },
        regression() {
          const x0 = R(0, 3), xs = pick([[0, 1, 2, 3], [0, 1, 2, 5], [0, 2, 3, 3], [0, 1, 3, 4], [0, 2, 4, 6]]).map((x) => x + x0);
          const s = pick([-2, -1, 1, 2, 3]), k = R(0, 9);
          const ys = xs.map((x) => s * x + k + R(-2, 2));
          const n = 4, sx = sum(xs), sy = sum(ys), sxy = sum(xs.map((x, i) => x * ys[i])), sxx = sum(xs.map((x) => x * x)), syy = sum(ys.map((y) => y * y));
          const v = Q(n * sxy - sx * sy, n * sxx - sx * sx);
          const vyy = n * syy - sy * sy;
          return ask(id, t, 'Pente d\'une droite de régression', 'Calculer une droite de régression',
            r`On observe les points $${xs.map((x, i) => `(${x} ; ${ys[i]})`).join('$, $')}$. Calculez le coefficient directeur de la droite de régression de $y$ en $x$ (méthode des moindres carrés).`,
            $(v), [$(Q(ys[3] - ys[0], xs[3] - xs[0])), vyy ? $(Q(n * sxy - sx * sy, vyy)) : '', sx ? $(Q(sy, sx)) : '', $(Q(v.n + v.d, v.d))],
            r`Calculez les moyennes $\bar{x}$ et $\bar{y}$, puis la covariance des deux séries.`,
            r`Le coefficient directeur est $\frac{\sum(x_i - \bar{x})(y_i - \bar{y})}{\sum(x_i - \bar{x})^2}$.`,
            r`$\bar{x} = ${U.frac(sx, n)}$ et $\bar{y} = ${U.frac(sy, n)}$. $\sum(x_i - \bar{x})(y_i - \bar{y}) = ${sxy} - 4\bar{x}\bar{y} = ${U.frac(n * sxy - sx * sy, n)}$ et $\sum(x_i - \bar{x})^2 = ${sxx} - 4\bar{x}^2 = ${U.frac(n * sxx - sx * sx, n)}$. Le quotient vaut $${v.tex}$.`, v.txt);
        },
        minimum() {
          const a = R(1, 6), b = R(0, 6), c = R(b === 0 ? 1 : 0, 6);
          const v = Q(6 * a, 6 * a + 3 * b + 2 * c);
          const poly = U.poly([[a, ''], [b, 'x'], [c, 'x^2']]);
          return ask(id, t, 'Loi limite d\'un minimum', 'Étudier une convergence en loi',
            r`Soit $X_1, X_2, \dots$ des variables indépendantes de même densité $f(x) = \kappa(${poly})$ sur $[0 ; 1]$ (nulle ailleurs), où $\kappa$ est la constante qui convient. La suite $n\min(X_1, \dots, X_n)$ converge en loi vers une loi exponentielle. Quel est son paramètre ?`,
            $(v), wrong([Q(a, 1), Q(v.d, v.n), Q(a + b + c, 1), Q(6 * (a + b + c), 6 * a + 3 * b + 2 * c), Q(1, a + b + c)], 0),
            r`Calculez $\mathbb{P}(n\min(X_1, \dots, X_n) > u)$ pour $u > 0$ fixé.`,
            r`Cette probabilité est $\big(1 - F\big(\frac{u}{n}\big)\big)^n$ : quel est le développement limité de $F$ en $0^+$ ?`,
            r`$\mathbb{P}(n\min X_i > u) = \big(1 - F\big(\frac{u}{n}\big)\big)^n$ et $F\big(\frac{u}{n}\big) = \frac{f(0)u}{n} + o\big(\frac{1}{n}\big)$ : la limite est $e^{-f(0)u}$. Or $\frac{1}{\kappa} = \int_0^1(${poly})\,dx = ${U.frac(6 * a + 3 * b + 2 * c, 6)}$, donc le paramètre est $f(0) = ${a === 1 ? '' : a}\kappa = ${v.tex}$.`, v.txt);
        },
        delta() {
          const law = pick(['P', 'E', 'B']);
          let m, s2, txt;
          if (law === 'P') { const l = R(1, 6); m = Q(l, 1); s2 = Q(l, 1); txt = r`de Poisson de paramètre $${l}$`; }
          if (law === 'E') { const l = R(1, 4); m = Q(1, l); s2 = Q(1, l * l); txt = r`exponentielle de paramètre $${l}$`; }
          if (law === 'B') { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]); m = Q(a, b); s2 = Q(a * (b - a), b * b); txt = r`de Bernoulli de paramètre $\frac{${a}}{${b}}$`; }
          const [g, gp, gpt] = pick([
            ['x^2', mul(Q(2, 1), m), '2x'],
            ['x^3', mul(Q(3, 1), mul(m, m)), '3x^2'],
            [r`\frac{1}{x}`, div(Q(-1, 1), mul(m, m)), r`-\frac{1}{x^2}`]
          ]);
          const v = mul(mul(gp, gp), s2);
          return ask(id, t, 'Variance asymptotique d\'une fonction de la moyenne', 'Utiliser la méthode delta',
            r`(Externe.) Soit $\overline{X}_n$ la moyenne empirique d'un $n$-échantillon de la loi ${txt}, d'espérance $m$, et $g(x) = ${g}$${/frac/.test(g) ? ', avec une valeur arbitraire en 0' : ''}. La suite $\sqrt{n}\,\big(g(\overline{X}_n) - g(m)\big)$ converge en loi vers une loi normale centrée. Quelle est la variance de cette loi ?`,
            $(v), wrong([s2, mul(Q(Math.abs(gp.n), gp.d), s2), mul(gp, gp), add(v, s2)], 0),
            r`Le théorème central limite donne la limite en loi de $\sqrt{n}(\overline{X}_n - m)$ : avec quelle variance ?`,
            r`On écrit $g(\overline{X}_n) - g(m) \approx g'(m)(\overline{X}_n - m)$, ce que justifie le lemme de Slutsky.`,
            r`Ici $m = ${m.tex}$ et $\sigma^2 = ${s2.tex}$. Avec $g'(x) = ${gpt}$, $g'(m) = ${gp.tex}$. Par la méthode delta, la variance limite est $g'(m)^2\sigma^2 = ${mul(gp, gp).tex} \times ${s2.tex} = ${v.tex}$.`, v.txt);
        },
        risque() {
          const n = R(3, 12), a = R(1, 3), b = 2 * a, [pn, pd] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]);
          const p = Q(pn, pd);
          const vr = Q(n * pn * (pd - pn), pd * pd * (n + b) ** 2);
          const bi = Q(a * pd - b * pn, pd * (n + b));
          const v = add(vr, mul(bi, bi));
          return ask(id, t, 'Risque quadratique d\'un estimateur', 'Calculer un risque quadratique',
            r`Soit $X_1, \dots, X_{${n}}$ un échantillon de la loi de Bernoulli de paramètre $p$, $S = X_1 + \dots + X_{${n}}$, et $T = \dfrac{S + ${a}}{${n + b}}$, estimateur de $p$. Calculez le risque quadratique $\mathbb{E}\big((T - p)^2\big)$ lorsque $p = ${p.tex}$.`,
            $(v), wrong([vr, Q(pn * (pd - pn), pd * pd * n), add(vr, Q(Math.abs(bi.n), bi.d)), add(v, vr)], 0),
            r`Décomposez le risque en variance et carré du biais.`,
            r`$\mathbb{E}(S) = ${n}p$ et $\operatorname{Var}(S) = ${n}p(1-p)$. Attention : une constante ajoutée ne change pas la variance, mais le facteur $\frac{1}{${n + b}}$ la divise par son carré.`,
            r`Biais : $\frac{${n}p + ${a}}{${n + b}} - p = \frac{${a} - ${b}p}{${n + b}} = ${bi.tex}$. Variance : $\frac{${n}p(1-p)}{${n + b}^2} = ${vr.tex}$. Risque : $${vr.tex} + \big(${bi.tex}\big)^2 = ${v.tex}$.`, v.txt);
        },
        exposants() {
          let u, w, be, v;
          do {
            [u, w] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [3, 4], [1, 1], [2, 7], [3, 5]]);
            be = R(1, 5);
            v = Math.ceil((be * w) / u - 1e-9) - 1;
          } while (v < 1);
          const al = u === w ? '' : `^{${u}/${w}}`;
          const bt = be === 1 ? 'n' : `n^{${be}}`;
          return ask(id, t, 'Exposants de convergence dans Lᵖ', 'Comparer les modes de convergence',
            r`Pour $n \geq 2$, soit $X_n$ une variable telle que $\mathbb{P}(X_n = n${al}) = \frac{1}{${bt}}$ et $\mathbb{P}(X_n = 0) = 1 - \frac{1}{${bt}}$. Combien y a-t-il d'entiers $p \geq 1$ tels que $X_n$ tende vers $0$ dans $L^p$ ?`,
            `$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${be}$`],
            r`Calculez $\mathbb{E}(|X_n|^p)$ : c'est une puissance de $n$.`,
            r`Cette puissance doit avoir un exposant **strictement** négatif.`,
            r`$\mathbb{E}(|X_n|^p) = n^{${u === w ? 'p' : r`\frac{${u === 1 ? '' : u}p}{${w}}`} - ${be}}$ tend vers $0$ si et seulement si $p < ${U.frac(be * w, u)}$. Il y a donc $${v}$ entier${v > 1 ? 's' : ''} $p \geq 1$ convenable${v > 1 ? 's' : ''}. La convergence en probabilité, elle, a toujours lieu.`, v);
        },
        quotient() {
          const b = R(1, 6), a = b + R(1, 6), k = R(1, 3);
          const v = Q(k * (b + 1), a + 1);
          const pw = (i, e) => (e === 1 ? `x_${i}` : `x_${i}^{${e}}`);
          return ask(id, t, 'Limite d\'une intégrale sur un cube', 'Utiliser la loi des grands nombres en analyse',
            r`Calculez $$\lim_{n \to +\infty}\int_{[0 ; 1]^n}\frac{${k === 1 ? '' : `${k}(`}${pw(1, a)} + \dots + ${pw('n', a)}${k === 1 ? '' : ')'}}{${pw(1, b)} + \dots + ${pw('n', b)}}\,dx_1 \cdots dx_n.$$`,
            $(v), wrong([Q(k * b, a), Q(k, a - b + 1), Q(a + 1, b + 1), Q(k, a + 1), Q(k * (b + 1), a + 2)], 0),
            r`Écrivez cette intégrale comme l'espérance d'un quotient de moyennes empiriques de variables uniformes.`,
            r`La loi forte des grands nombres donne la limite du quotient ; comme $x^{${a}} \leq x^{${b}}$ sur $[0 ; 1]$, il est borné.`,
            r`Avec $U_1, U_2, \dots$ indépendantes uniformes sur $[0 ; 1]$, l'intégrale est l'espérance de $R_n = ${k === 1 ? '' : r`${k}\,`}\frac{\frac{1}{n}\sum U_i^{${a}}}{\frac{1}{n}\sum U_i${b === 1 ? '' : `^{${b}}`}}$. Presque sûrement, $R_n \to ${k === 1 ? '' : r`${k} \times `}\frac{1/${a + 1}}{1/${b + 1}} = ${v.tex}$. Comme $0 \leq R_n \leq ${k}$, la convergence dominée donne la limite $${v.tex}$.`, v.txt);
        }
      };
      const byTier = {
        1: ['tchebychev', 'taille', 'regression'],
        2: ['taille', 'regression', 'risque', 'exposants'],
        3: ['minimum', 'delta', 'quotient', 'exposants'],
        4: ['minimum', 'delta', 'quotient', 'risque']
      };
      return fam[pick(byTier[t])]();
    }
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-21': ['L3-PRC']
};
const EXTERNE = new Set([
    'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
    'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
    'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
    'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale'
  ]);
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
      if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-21"] = "f181bc";
