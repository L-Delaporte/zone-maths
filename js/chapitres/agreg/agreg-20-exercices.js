// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_PRB(tier) {
    const more = this._L23_more('L2PRB', tier);
    if (more) return more;
    if (tier === 1) {
      let xs;
      do { xs = [this.randInt(-5, 10), this.randInt(-5, 10), this.randInt(-5, 10)].sort((a, b) => a - b); } while (new Set(xs).size < 3);
      const p1 = this.randInt(1, 7), p2 = this.randInt(1, 8 - p1), p3 = 10 - p1 - p2;
      const ps = [p1, p2, p3];
      const e10 = xs[0] * p1 + xs[1] * p2 + xs[2] * p3;
      const ans = this.dec(e10 / 10);
      return this.makeMcq('L2-PRB', 1, 'Espérance d\'une variable aléatoire discrète',
        'Calculer $E(X) = \\sum x_i P(X = x_i)$',
        `Une variable aléatoire $X$ suit la loi : $\\begin{array}{c|ccc} x_i & ${xs.join(' & ')} \\\\ \\hline P(X = x_i) & ${ps.map((p) => this.dec(p / 10)).join(' & ')} \\end{array}$. Calculer $E(X)$.`,
        `$E(X) = ${ans}$`,
        [this.dec((xs[0] + xs[1] + xs[2]) / 3, 2), this.dec(e10), this.dec(-e10 / 10), this.dec((xs[0] * p3 + xs[1] * p2 + xs[2] * p1) / 10), this.dec(e10 / 10 + 1)].map((x) => `$E(X) = ${x}$`),
        '$E(X) = \\sum_i x_i \\, P(X = x_i)$.',
        'Vérifie d\'abord que les probabilités somment à $1$.',
        `$E(X) = ${xs.map((x, i) => `${this.paren(x)} \\times ${this.dec(ps[i] / 10)}`).join(' + ')} = ${ans}$.`
      );
    }
    if (tier === 2) {
      const n = this.randInt(2, 20) * 5, p10 = this.randInt(1, 9);
      const ask = this.randChoice(['E', 'V']);
      const E = n * p10 / 10, Vv = n * p10 * (10 - p10) / 100;
      const val = ask === 'E' ? E : Vv;
      const lab = ask === 'E' ? 'E(X)' : 'V(X)';
      return this.makeMcq('L2-PRB', 2, 'Loi binomiale : espérance et variance',
        'Utiliser $E(X) = np$ et $V(X) = np(1 - p)$',
        `$X$ suit la loi binomiale $\\mathcal{B}(${n}, ${this.dec(p10 / 10)})$. Calculer $${lab}$.`,
        `$${lab} = ${this.dec(val)}$`,
        [ask === 'E' ? Vv : E, n * (p10 / 10) ** 2, n * p10 * (10 - p10) ** 2 / 1000, val + 1, n * (10 - p10) / 10].map((x) => `$${lab} = ${this.dec(x)}$`),
        '$X$ compte les succès de $n$ épreuves de Bernoulli indépendantes de paramètre $p$.',
        '$E(X) = np$ et $V(X) = np(1 - p)$.',
        ask === 'E' ? `$E(X) = ${n} \\times ${this.dec(p10 / 10)} = ${this.dec(E)}$.` : `$V(X) = ${n} \\times ${this.dec(p10 / 10)} \\times ${this.dec((10 - p10) / 10)} = ${this.dec(Vv)}$.`
      );
    }
    if (tier === 3) {
      let a, b;
      do { b = this.randInt(2, 10); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
      const ask = this.randChoice(['E2', 'Y', 'mem']);
      const pS = this.frac(a, b), qS = this.frac(b - a, b);
      const ctx = `On répète une épreuve de Bernoulli de paramètre $p = ${pS}$ de façon indépendante, et on note $X$ le rang du premier succès, de sorte que $X$ suit la loi géométrique $\\mathcal{G}\\left(${pS}\\right)$.`;
      if (ask === 'E2') {
        const ans = this.frac(b * (2 * b - a), a * a);
        return this.makeMcq('L2-PRB', 3, 'Loi géométrique : moment d\'ordre 2',
          'Relier $E(X^2)$ à l\'espérance et à la variance',
          `${ctx} Calculer $E(X^2)$.`,
          `$E(X^2) = ${ans}$`,
          [this.frac(b * b, a * a), this.frac(b * (b - a), a * a), this.frac(2 * b * b, a * a), this.frac(2 * b - a, a)].filter((x) => x !== ans).map((x) => `$E(X^2) = ${x}$`),
          '$E(X) = \\frac{1}{p}$ et $V(X) = \\frac{1 - p}{p^2}$.',
          'La formule de König-Huygens $V(X) = E(X^2) - E(X)^2$ donne $E(X^2)$ à partir de $V(X)$ et de $E(X)$.',
          `$E(X^2) = V(X) + E(X)^2 = \\frac{1 - p}{p^2} + \\frac{1}{p^2} = \\frac{2 - p}{p^2}$. Avec $p = ${pS}$ : $E(X^2) = \\frac{${this.frac(2 * b - a, b)}}{${this.frac(a * a, b * b)}} = ${ans}$.`
        );
      }
      if (ask === 'Y') {
        const T = (e, v) => `$E(Y) = ${e}$ et $V(Y) = ${v}$`;
        const eY = this.frac(b - a, a), vY = this.frac(b * (b - a), a * a);
        const ans = T(eY, vY);
        return this.makeMcq('L2-PRB', 3, 'Nombre d\'échecs avant le premier succès',
          'Transférer espérance et variance par une transformation affine',
          `${ctx} On note $Y = X - 1$ le nombre d'échecs avant le premier succès. Calculer $E(Y)$ et $V(Y)$.`,
          ans,
          [T(this.frac(b, a), vY), T(eY, this.frac(b - a, a * a)), T(eY, this.frac((b - a) * (b - a), a * a)), T(this.frac(b - a, b), vY), T(this.frac(b, a), this.frac(b - a, a * a))].filter((x) => x !== ans),
          'Pour des réels $\\alpha$ et $\\beta$ : $E(\\alpha X + \\beta) = \\alpha E(X) + \\beta$ et $V(\\alpha X + \\beta) = \\alpha^2 V(X)$.',
          '$E(X) = \\frac{1}{p}$ et $V(X) = \\frac{1 - p}{p^2}$ ; une translation ne change pas la variance.',
          `$E(Y) = E(X) - 1 = \\frac{1}{p} - 1 = \\frac{1 - p}{p} = ${eY}$ et $V(Y) = V(X) = \\frac{1 - p}{p^2} = ${vY}$.`
        );
      }
      const m = this.randInt(2, 6), k = this.randInt(2, 3);
      const pw = (x) => this.frac((b - a) ** x, b ** x);
      const ans = pw(k);
      const lab = `P(X > ${m + k} \\mid X > ${m})`;
      return this.makeMcq('L2-PRB', 3, 'Loi géométrique : absence de mémoire',
        'Calculer $P(X > n)$ et utiliser l\'absence de mémoire',
        `${ctx} Calculer $${lab}$.`,
        `$${lab} = ${ans}$`,
        [pw(m + k), pw(m), this.frac((b - a) ** (k - 1) * a, b ** k), this.frac(b ** k - (b - a) ** k, b ** k), this.frac(a ** k, b ** k)].filter((x) => x !== ans).map((x) => `$${lab} = ${x}$`),
        `L'événement $X > n$ signifie que les $n$ premières épreuves sont des échecs : $P(X > n) = (1 - p)^n$.`,
        `$P(X > ${m + k} \\mid X > ${m}) = \\frac{P(X > ${m + k})}{P(X > ${m})}$, car l'événement $X > ${m + k}$ est inclus dans $X > ${m}$.`,
        `Comme $\\{X > ${m + k}\\} \\subset \\{X > ${m}\\}$ : $${lab} = \\frac{(1 - p)^{${m + k}}}{(1 - p)^{${m}}} = (1 - p)^{${k}} = \\left(${qS}\\right)^{${k}} = ${ans}$. C'est $P(X > ${k})$ : la loi géométrique est sans mémoire.`
      );
    }
    const l1 = this.randInt(1, 3), l2 = this.randInt(1, 3), k = this.randInt(0, 4);
    const lam = l1 + l2;
    const fact = [1, 1, 2, 6, 24][k];
    const f = (num, den, lm) => { const c = this.frac(num, den); return `${c === '1' ? '' : c}e^{-${lm}}`; };
    const ans = `$P(X + Y = ${k}) = ${f(lam ** k, fact, lam)}$`;
    return this.makeMcq('L2-PRB', 4, 'Somme de variables de Poisson indépendantes',
      'Utiliser la stabilité de la loi de Poisson par somme indépendante',
      `$X$ et $Y$ sont indépendantes, $X \\sim \\mathcal{P}(${l1})$ et $Y \\sim \\mathcal{P}(${l2})$. Calculer $P(X + Y = ${k})$.`,
      ans,
      [f((l1 * l2) ** k, fact, l1 * l2), f(lam ** k, fact, l1 * l2), f(lam ** k, 1, lam), f(l1 ** k * l2 ** k, fact * fact, lam), f(lam ** (k + 1), fact * (k + 1), lam)].map((x) => `$P(X + Y = ${k}) = ${x}$`),
      '$X + Y \\sim \\mathcal{P}(\\lambda_1 + \\lambda_2)$ (fonctions génératrices ou produit de convolution).',
      '$P(Z = k) = e^{-\\lambda}\\frac{\\lambda^k}{k!}$.',
      `$X + Y \\sim \\mathcal{P}(${lam})$, donc $P(X + Y = ${k}) = e^{-${lam}} \\frac{${lam}^{${k}}}{${k}!} = ${f(lam ** k, fact, lam)}$.`
    );
  },
_L2PRB_fams(tier) {
    return {
      1: [this._L2PRB_geoP, this._L2PRB_total],
      2: [this._L2PRB_genE, this._L2PRB_poisVar],
      3: [this._L2PRB_minGeo, this._L2PRB_cov],
      4: [this._L2PRB_binSum, this._L2PRB_poisCond]
    }[tier];
  },
_L2PRB_geoP() {
    let a, b;
    do { b = this.randInt(2, 6); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    const k = this.randInt(2, 4);
    const num = (b - a) ** (k - 1) * a, den = b ** k;
    return this.makeMcq('L2-PRB', 1, 'Probabilité pour une loi géométrique',
      'Utiliser $P(X = k) = (1 - p)^{k-1} p$',
      `$X$ suit la loi géométrique de paramètre $p = ${this.frac(a, b)}$ (rang du premier succès). Calculer $P(X = ${k})$.`,
      `$P(X = ${k}) = ${this.frac(num, den)}$`,
      [this.frac(a ** (k - 1) * (b - a), den), this.frac((b - a) ** k * a, b ** (k + 1)), this.frac((b - a) ** (k - 1), b ** (k - 1)), this.frac(a ** k, b ** k)].filter((v) => v !== this.frac(num, den)).map((v) => `$P(X = ${k}) = ${v}$`),
      `$X = ${k}$ signifie : $${k - 1}$ échec${k > 2 ? 's' : ''} puis un succès.`,
      'Les épreuves sont indépendantes : multiplie les probabilités.',
      `$P(X = ${k}) = \\left(${this.frac(b - a, b)}\\right)^{${k - 1}} \\times ${this.frac(a, b)} = ${this.frac(num, den)}$.`.replace('^{1}', '')
    );
  },
_L2PRB_total() {
    const pA = this.randInt(1, 9), u = this.randInt(1, 9), v = this.randInt(1, 9);
    const num = pA * u + (10 - pA) * v;
    return this.makeMcq('L2-PRB', 1, 'Formule des probabilités totales',
      'Décomposer selon un système complet d\'événements',
      `On a $P(A) = ${this.dec(pA / 10)}$, $P(B \\mid A) = ${this.dec(u / 10)}$ et $P(B \\mid \\overline{A}) = ${this.dec(v / 10)}$. Calculer $P(B)$.`,
      `$P(B) = ${this.dec(num / 100)}$`,
      [this.dec(pA * u / 100), this.dec((u + v) / 20), this.dec((pA * u + pA * v) / 100), this.dec((pA * v + (10 - pA) * u) / 100)].filter((x) => x !== this.dec(num / 100)).map((x) => `$P(B) = ${x}$`),
      '$(A, \\overline{A})$ est un système complet d\'événements.',
      '$P(B) = P(A)P(B \\mid A) + P(\\overline{A})P(B \\mid \\overline{A})$.',
      `$P(B) = ${this.dec(pA / 10)} \\times ${this.dec(u / 10)} + ${this.dec(1 - pA / 10)} \\times ${this.dec(v / 10)} = ${this.dec(num / 100)}$.`
    );
  },
_L2PRB_genE() {
    const p = [this.randInt(1, 4), this.randInt(0, 4), this.randInt(1, 4)];
    const S = p[0] + p[1] + p[2];
    const G = this.poly([[this.frac(p[2], S), 't^2'], [this.frac(p[1], S), 't'], [this.frac(p[0], S), '']]);
    const ask = this.randChoice(['E', 'V']);
    const E = this.frac(p[1] + 2 * p[2], S);
    const E2n = p[1] + 4 * p[2];
    const Vn = E2n * S - (p[1] + 2 * p[2]) ** 2, Vd = S * S;
    const ans = ask === 'E' ? E : this.frac(Vn, Vd);
    const lab = ask === 'E' ? 'E(X)' : 'V(X)';
    return this.makeMcq('L2-PRB', 2, 'Fonction génératrice : espérance et variance',
      'Utiliser $E(X) = G_X\'(1)$ et $V(X) = G_X\'\'(1) + G_X\'(1) - G_X\'(1)^2$',
      `La variable $X$ a pour fonction génératrice $G_X(t) = ${G}$. Calculer $${lab}$.`,
      `$${lab} = ${ans}$`,
      [ask === 'E' ? this.frac(Vn, Vd) : E, this.frac(2 * p[2], S), this.frac(E2n, S), this.frac(p[1] + p[2], S)].filter((v) => v !== ans).map((v) => `$${lab} = ${v}$`),
      '$G_X(t) = \\sum_k P(X = k) t^k$ : on lit la loi de $X$ sur les coefficients.',
      ask === 'E' ? '$E(X) = G_X\'(1)$.' : '$G_X\'\'(1) = E(X(X - 1))$, donc $V(X) = G_X\'\'(1) + G_X\'(1) - G_X\'(1)^2$.',
      ask === 'E'
        ? `$G_X'(t) = ${this.poly([[this.frac(2 * p[2], S), 't'], [this.frac(p[1], S), '']])}$, donc $E(X) = G_X'(1) = ${E}$.`
        : `$G_X'(1) = ${E}$ et $G_X''(1) = ${this.frac(2 * p[2], S)}$, donc $V(X) = ${this.frac(2 * p[2], S)} + ${E} - \\left(${E}\\right)^2 = ${ans}$.`
    );
  },
_L2PRB_poisVar() {
    const l = this.randInt(1, 5), m = this.randInt(1, 5), a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randInt(-5, 5);
    const ans = a * a * l + b * b * m;
    const Z = this.poly([[a, 'X'], [b, 'Y'], [c, '']]);
    return this.makeMcq('L2-PRB', 2, 'Variance d\'une combinaison de variables de Poisson',
      'Utiliser $V(aX + bY) = a^2V(X) + b^2V(Y)$ pour $X, Y$ indépendantes',
      `$X \\sim \\mathcal{P}(${l})$ et $Y \\sim \\mathcal{P}(${m})$ sont indépendantes. Calculer $V(${Z})$.`,
      `$V(${Z}) = ${ans}$`,
      [a * l + b * m, a * a * l + b * b * m + c * c, (a + b) ** 2 * (l + m), a * a * l - b * b * m].filter((v) => v !== ans).map((v) => `$V(${Z}) = ${v}$`),
      'Pour une loi de Poisson $\\mathcal{P}(\\lambda)$, la variance vaut $\\lambda$.',
      'Une constante ajoutée ne change pas la variance ; l\'indépendance annule la covariance.',
      `$V(${Z}) = ${this.paren(a)}^2 \\times ${l} + ${this.paren(b)}^2 \\times ${m} = ${ans}$.`
    );
  },
_L2PRB_minGeo() {
    let a, b, c, d;
    do { b = this.randInt(2, 6); a = this.randInt(1, b - 1); d = this.randInt(2, 6); c = this.randInt(1, d - 1); } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
    const num = b * d - (b - a) * (d - c), den = b * d;
    const ans = this.frac(num, den);
    return this.makeMcq('L2-PRB', 3, 'Loi du minimum de deux variables géométriques',
      'Utiliser $P(\\min(X, Y) > k) = P(X > k)P(Y > k)$',
      `$X \\sim \\mathcal{G}\\left(${this.frac(a, b)}\\right)$ et $Y \\sim \\mathcal{G}\\left(${this.frac(c, d)}\\right)$ sont indépendantes. On admet que $Z = \\min(X, Y)$ suit une loi géométrique : calculer son paramètre $r$.`,
      `$r = ${ans}$`,
      [this.frac(a * c, b * d), this.frac(a * d + b * c, 2 * b * d), this.frac((b - a) * (d - c), b * d), this.frac(a * d + c * b, b * d)].filter((v) => v !== ans).map((v) => `$r = ${v}$`),
      'Pour $T \\sim \\mathcal{G}(p)$ : $P(T > k) = (1 - p)^k$.',
      '$\\min(X, Y) > k \\iff (X > k \\text{ et } Y > k)$.',
      `$P(Z > k) = \\left(${this.frac(b - a, b)}\\right)^k \\left(${this.frac(d - c, d)}\\right)^k = \\left(${this.frac((b - a) * (d - c), b * d)}\\right)^k$, donc $Z \\sim \\mathcal{G}(r)$ avec $r = 1 - ${this.frac((b - a) * (d - c), b * d)} = ${ans}$.`
    );
  },
_L2PRB_cov() {
    const vx = this.randInt(1, 9), vy = this.randInt(1, 9), c = this.randInt(-3, 3), a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3);
    if (c * c > vx * vy) return this._L2PRB_cov();
    const ans = a * a * vx + b * b * vy + 2 * a * b * c;
    const Z = this.poly([[a, 'X'], [b, 'Y']]);
    return this.makeMcq('L2-PRB', 3, 'Variance d\'une combinaison avec covariance',
      'Développer $V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\\,\\mathrm{Cov}(X, Y)$',
      `On a $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\\mathrm{Cov}(X, Y) = ${c}$. Calculer $V(${Z})$.`,
      `$V(${Z}) = ${ans}$`,
      [a * a * vx + b * b * vy, a * vx + b * vy + 2 * c, a * a * vx + b * b * vy + a * b * c, a * a * vx + b * b * vy - 2 * a * b * c].filter((v) => v !== ans).map((v) => `$V(${Z}) = ${v}$`),
      'La variance est une forme quadratique : $V(U + W) = V(U) + V(W) + 2\\,\\mathrm{Cov}(U, W)$.',
      '$V(aX) = a^2V(X)$ et $\\mathrm{Cov}(aX, bY) = ab\\,\\mathrm{Cov}(X, Y)$.',
      `$V(${Z}) = ${this.paren(a)}^2 \\times ${vx} + ${this.paren(b)}^2 \\times ${vy} + 2 \\times ${this.paren(a)} \\times ${this.paren(b)} \\times ${this.paren(c)} = ${ans}$.`
    );
  },
_L2PRB_binSum() {
    const n = this.randInt(1, 3), m = this.randInt(1, 3);
    let a, b;
    do { b = this.randInt(2, 5); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    const N = n + m, k = this.randInt(0, 1);
    const num = (k === 0 ? 1 : N * a) * (b - a) ** (N - k), den = b ** N;
    const ans = this.frac(num, den);
    return this.makeMcq('L2-PRB', 4, 'Somme de binomiales indépendantes (fonction génératrice)',
      'Utiliser $G_{X+Y} = G_X G_Y$',
      `$X \\sim \\mathcal{B}\\left(${n}, ${this.frac(a, b)}\\right)$ et $Y \\sim \\mathcal{B}\\left(${m}, ${this.frac(a, b)}\\right)$ sont indépendantes. Calculer $P(X + Y = ${k})$.`,
      `$P(X + Y = ${k}) = ${ans}$`,
      [this.frac((k === 0 ? 1 : a) * (b - a) ** (N - k), den), this.frac((k === 0 ? 1 : N * a) * (b - a) ** (N - k), b ** (N + 1)), this.frac(k === 0 ? (b - a) ** n : n * a * (b - a) ** (n - 1), b ** n), this.frac(a ** (N - k) * (k === 0 ? 1 : N * (b - a)), den)].filter((v) => v !== ans).map((v) => `$P(X + Y = ${k}) = ${v}$`),
      'Fonction génératrice de $\\mathcal{B}(n, p)$ : $G(t) = (1 - p + pt)^n$.',
      'Le produit $G_X G_Y$ est la fonction génératrice d\'une loi binomiale : laquelle ?',
      `$G_{X+Y}(t) = (1 - p + pt)^{${n}}(1 - p + pt)^{${m}} = (1 - p + pt)^{${N}}$, donc $X + Y \\sim \\mathcal{B}\\left(${N}, ${this.frac(a, b)}\\right)$ et $P(X + Y = ${k}) = ${k === 0 ? `\\left(${this.frac(b - a, b)}\\right)^{${N}}` : `${N} \\times ${this.frac(a, b)} \\times \\left(${this.frac(b - a, b)}\\right)^{${N - 1}}`} = ${ans}$.`.replace(/\^\{1\}/g, '')
    );
  },
_L2PRB_poisCond() {
    const l = this.randInt(1, 4), mu = this.randInt(1, 4), n = this.randInt(2, 4);
    const k = this.randInt(0, n);
    const C = [1, n, n * (n - 1) / 2, n * (n - 1) * (n - 2) / 6, 1][Math.min(k, n - k)];
    const num = C * l ** k * mu ** (n - k), den = (l + mu) ** n;
    const ans = this.frac(num, den);
    const gq = this.gcd(num, den);
    return this._L23_mcq('L2-PRB', 4, 'Loi conditionnelle pour des variables de Poisson',
      'Montrer que la loi de $X$ sachant $X + Y = n$ est binomiale',
      `$X \\sim \\mathcal{P}(${l})$ et $Y \\sim \\mathcal{P}(${mu})$ sont indépendantes. Calculer $P(X = ${k} \\mid X + Y = ${n})$.`,
      `$P(X = ${k} \\mid X + Y = ${n}) = ${ans}$`,
      [this.frac(l ** k * mu ** (n - k), den), this.frac(C * mu ** k * l ** (n - k), den), this.frac(C * l ** k, (l + mu) ** k), this.frac(1, n + 1)].filter((v) => v !== ans).map((v) => `$P(X = ${k} \\mid X + Y = ${n}) = ${v}$`),
      `$P(X = ${k} \\mid X + Y = ${n}) = \\frac{P(X = ${k}) P(Y = ${n - k})}{P(X + Y = ${n})}$ et $X + Y \\sim \\mathcal{P}(${l + mu})$.`,
      'Les exponentielles se simplifient : il reste une probabilité binomiale.',
      `On trouve $\\binom{${n}}{${k}} ${k === 0 ? '' : this.pow(`\\left(${this.frac(l, l + mu)}\\right)`, k)} ${n - k === 0 ? '' : this.pow(`\\left(${this.frac(mu, l + mu)}\\right)`, n - k)}$ : la loi conditionnelle est $\\mathcal{B}\\left(${n}, ${this.frac(l, l + mu)}\\right)$, d'où $${ans}$.`,
      den / gq === 1 ? String(num / gq) : `${num / gq}/${den / gq}`, 'Saisir la probabilité sous forme de fraction irréductible.'
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-20': ['L2-PRB']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-20"] = "f181bc";
