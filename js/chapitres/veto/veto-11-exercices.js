// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
gen_capes_04(t) {
    if (this._cp_static()) return null;
    const C = 'capes-04';
    if (t === 1) {
      const n = this.randInt(5, 40);
      const d = this.randChoice([2, 3, 4, 5, 6, 10]);
      let k = this.randInt(1, d - 1);
      while (this.gcd(k, d) !== 1) k = this.randInt(1, d - 1);
      const askV = this.randInt(0, 1) === 1;
      const vn = askV ? n * k * (d - k) : n * k; const vd = askV ? d * d : d;
      return this.makeExact(C, 1, askV ? 'Variance d\'une loi binomiale' : 'Espérance d\'une loi binomiale',
        'Connaître espérance et variance des lois classiques',
        `Soit $X$ une variable aléatoire de loi binomiale $\\mathcal{B}\\left(${n} ; ${this.frac(k, d)}\\right)$. Calculer $${askV ? 'V' : 'E'}(X)$.`,
        this._cp_q(vn, vd),
        askV ? '$V(X) = np(1 - p)$.' : '$E(X) = np$.',
        '$X$ est une somme de $n$ variables de Bernoulli indépendantes de paramètre $p$.',
        askV
          ? `$V(X) = np(1-p) = ${n} \\times ${this.frac(k, d)} \\times ${this.frac(d - k, d)} = ${this.frac(vn, vd)}$ (variance d'une somme de variables de Bernoulli indépendantes).`
          : `$E(X) = np = ${n} \\times ${this.frac(k, d)} = ${this.frac(vn, vd)}$ (linéarité de l'espérance appliquée à une somme de variables de Bernoulli).`);
    }
    if (t === 2) {
      if (Math.random() < 0.3) {
        const a = this.randInt(-5, 5); const L = this.randInt(2, 12); const b = a + L;
        const kind = this.randChoice(['E', 'V', 'P']);
        if (kind === 'P') {
          let u; let v;
          do { u = this.randInt(a, b - 1); v = this.randInt(u + 1, b); } while (u === a && v === b);
          return this.makeExact(C, 2, 'Probabilité pour une loi uniforme continue',
            'Calculer une probabilité comme aire sous la densité',
            `Soit $X$ de loi uniforme sur $[${a} ; ${b}]$. Calculer $P(${u} \\le X \\le ${v})$.`,
            this._cp_q(v - u, L),
            'La densité vaut $\\frac{1}{b - a}$ sur $[a ; b]$ : la probabilité est proportionnelle à la longueur de l\'intervalle.',
            `Ici $b - a = ${L}$.`,
            `La densité vaut $${this.frac(1, L)}$ sur $[${a} ; ${b}]$, donc $P(${u} \\le X \\le ${v}) = \\int_{${u}}^{${v}} ${this.frac(1, L)}\\,dt = \\frac{${v} - ${this.paren(u)}}{${L}} = ${this.frac(v - u, L)}$.`);
        }
        if (kind === 'E') {
          return this.makeExact(C, 2, 'Espérance d\'une loi uniforme continue',
            'Connaître espérance et variance de la loi uniforme continue',
            `Soit $X$ de loi uniforme sur $[${a} ; ${b}]$. Calculer $E(X)$.`,
            this._cp_q(a + b, 2),
            '$E(X) = \\int_a^b \\frac{t}{b - a}\\,dt$.',
            'Par symétrie de la densité, l\'espérance est le milieu de $[a ; b]$.',
            `$E(X) = \\frac{a + b}{2} = \\frac{${a} + ${this.paren(b)}}{2} = ${this.frac(a + b, 2)}$.`);
        }
        return this.makeExact(C, 2, 'Variance d\'une loi uniforme continue',
          'Connaître espérance et variance de la loi uniforme continue',
          `Soit $X$ de loi uniforme sur $[${a} ; ${b}]$. Calculer $V(X)$.`,
          this._cp_q(L * L, 12),
          '$V(X) = E(X^2) - E(X)^2$, avec $E(X^2) = \\int_a^b \\frac{t^2}{b - a}\\,dt$.',
          `Le calcul général donne $V(X) = \\frac{(b - a)^2}{12}$ ; ici $b - a = ${L}$.`,
          `$V(X) = \\frac{(b - a)^2}{12} = \\frac{${L}^2}{12} = ${this.frac(L * L, 12)}$.`);
      }
      const m = this.randInt(2, 20);
      const a = 1;
      const P = this.frac(a, m), Q = this.frac(m - a, m);
      const kind = this.randChoice(['E', 'V', 'tail', 'tail']);
      if (kind === 'tail') {
        const k = this.randInt(2, 6);
        const num = (m - a) ** k; const den = m ** k;
        return this.makeExact(C, 2, 'Queue d\'une loi géométrique',
          'Calculer $P(X > k)$ pour une loi géométrique',
          `Soit $X$ de loi géométrique de paramètre $p = ${P}$ (rang du premier succès). Calculer $P(X > ${k})$.`,
          this._cp_q(num, den),
          '$X > k$ signifie : les $k$ premières épreuves sont des échecs.',
          '$P(X > k) = (1 - p)^k$.',
          `$P(X > ${k}) = (1 - p)^{${k}} = \\left(${Q}\\right)^{${k}} = ${this.frac(num, den)}$.`);
      }
      const vn = kind === 'E' ? m : (m - a) * m; const vd = kind === 'E' ? a : a * a;
      return this.makeExact(C, 2, kind === 'E' ? 'Espérance d\'une loi géométrique' : 'Variance d\'une loi géométrique',
        'Connaître espérance et variance de la loi géométrique',
        `Soit $X$ de loi géométrique de paramètre $p = ${P}$. Calculer $${kind}(X)$.`,
        this._cp_q(vn, vd),
        kind === 'E' ? '$E(X) = \\frac{1}{p}$.' : '$V(X) = \\frac{1 - p}{p^2}$.',
        'On peut dériver la série géométrique $\\sum x^k = \\frac{1}{1 - x}$.',
        kind === 'E' ? `$E(X) = \\frac{1}{p} = ${this.frac(m, a)}$.` : `$V(X) = \\frac{1 - p}{p^2} = ${Q} \\times ${this.frac(m * m, a * a)} = ${this.frac(vn, vd)}$.`);
    }
    if (t === 3 && Math.random() < 0.3) {
      if (this.randInt(0, 1) === 1) {
        const lams = [[1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 10], [3, 2], [2, 3]];
        const [a1, b1] = this.randChoice(lams); const [a2, b2] = this.randChoice(lams);
        const S = a1 * b2 + a2 * b1;
        const serie = this.randInt(0, 1) === 1;
        const L = this.frac(a1, b1); const M = this.frac(a2, b2);
        const sum = this.frac(S, b1 * b2);
        const eMin = [b1 * b2, S];
        const eMax = [b1 * a2 * S + b2 * a1 * S - b1 * b2 * a1 * a2, a1 * a2 * S];
        const res = serie ? eMin : eMax;
        return this.makeExact(C, 3, serie ? 'Fiabilité d\'un montage en série' : 'Fiabilité d\'un montage en parallèle',
          'Modéliser une durée de vie par des lois exponentielles indépendantes',
          `Un appareil comporte deux composants dont les durées de vie $X$ et $Y$, en années, sont indépendantes et suivent les lois exponentielles de paramètres $\\lambda = ${L}$ et $\\mu = ${M}$. ${serie ? 'L\'appareil tombe en panne dès qu\'un composant est défaillant (montage en série).' : 'L\'appareil fonctionne tant qu\'au moins un composant fonctionne (montage en parallèle).'} On note $T$ sa durée de vie. Calculer $E(T)$.`,
          this._cp_q(res[0], res[1]),
          serie ? '$T = \\min(X, Y)$. Pour $t \\ge 0$, l\'événement $T > t$ est l\'intersection de $X > t$ et de $Y > t$ : utilise l\'indépendance.' : '$T = \\max(X, Y)$, et $\\min(X, Y) + \\max(X, Y) = X + Y$ : par linéarité, il suffit de connaître $E(\\min(X, Y))$.',
          serie ? `Tu dois obtenir $P(T > t) = e^{-\\lambda t}e^{-\\mu t}$ pour $t \\ge 0$ : reconnais la loi de $T$.` : `$\\min(X, Y)$ vérifie $P(\\min(X, Y) > t) = e^{-(\\lambda + \\mu)t}$ pour $t \\ge 0$ : reconnais sa loi.`,
          serie
            ? `Pour $t \\ge 0$, par indépendance, $P(T > t) = P(X > t)P(Y > t) = e^{-(\\lambda + \\mu)t}$ : $T$ suit la loi exponentielle de paramètre $\\lambda + \\mu = ${sum}$. Donc $E(T) = \\frac{1}{\\lambda + \\mu} = ${this.frac(eMin[0], eMin[1])}$.`
            : `Par indépendance, $P(\\min(X, Y) > t) = P(X > t)P(Y > t) = e^{-(\\lambda + \\mu)t}$ pour $t \\ge 0$ : $\\min(X, Y)$ suit la loi exponentielle de paramètre $\\lambda + \\mu = ${sum}$, d'espérance $${this.frac(eMin[0], eMin[1])}$. Comme $\\max(X, Y) = X + Y - \\min(X, Y)$, $E(T) = \\frac{1}{\\lambda} + \\frac{1}{\\mu} - \\frac{1}{\\lambda + \\mu} = ${this.frac(b1, a1)} + ${this.frac(b2, a2)} - ${this.frac(eMin[0], eMin[1])} = ${this.frac(eMax[0], eMax[1])}$.`);
      }
      const wa = this.randInt(1, 6); const wb = this.randInt(1, 6);
      const n = this.randInt(5, 30);
      const c = this.randInt(1, 5); const d = this.randInt(1, 4);
      const askV = this.randInt(0, 1) === 1;
      const N = wa + wb;
      const res = askV ? [(c + d) ** 2 * n * wa * wb, N * N] : [n * (c * wa - d * wb), N];
      const pts = (x) => `${x} point${x > 1 ? 's' : ''}`;
      return this.makeExact(C, 3, askV ? 'Variance d\'un score (loi binomiale)' : 'Espérance d\'un score (loi binomiale)',
        'Modéliser par une loi binomiale puis utiliser une transformation affine',
        `Une urne contient $${wa}$ boule${wa > 1 ? 's' : ''} blanche${wa > 1 ? 's' : ''} et $${wb}$ boule${wb > 1 ? 's' : ''} noire${wb > 1 ? 's' : ''}. On effectue $${n}$ tirages successifs avec remise. Chaque boule blanche tirée rapporte ${pts(c)}, chaque boule noire tirée en fait perdre ${pts(d)}. On note $G$ le score final. Calculer $${askV ? 'V' : 'E'}(G)$.`,
        this._cp_q(res[0], res[1]),
        'Note $X$ le nombre de boules blanches tirées : $X$ suit une loi binomiale. Exprime $G$ en fonction de $X$, puis ' + (askV ? 'utilise $V(aX + b) = a^2\\,V(X)$.' : 'utilise la linéarité de l\'espérance.'),
        `$X$ suit la loi $\\mathcal{B}\\left(${n} ; ${this.frac(wa, N)}\\right)$ et $G = ${c === 1 ? '' : c}X - ${d === 1 ? '' : d}(${n} - X) = ${c + d}X - ${d * n}$.`,
        askV
          ? `$X$ suit la loi binomiale $\\mathcal{B}\\left(${n} ; ${this.frac(wa, N)}\\right)$, donc $V(X) = ${n} \\times ${this.frac(wa, N)} \\times ${this.frac(wb, N)} = ${this.frac(n * wa * wb, N * N)}$. Comme $G = ${c + d}X - ${d * n}$, $V(G) = ${c + d}^2\\,V(X) = ${this.frac(res[0], res[1])}$.`
          : `$X$ suit la loi binomiale $\\mathcal{B}\\left(${n} ; ${this.frac(wa, N)}\\right)$, donc $E(X) = ${n} \\times ${this.frac(wa, N)} = ${this.frac(n * wa, N)}$. Comme $G = ${c + d}X - ${d * n}$, par linéarité $E(G) = ${c + d} \\times ${this.frac(n * wa, N)} - ${d * n} = ${this.frac(res[0], res[1])}$.`);
    }
    if (t === 3) {
      if (Math.random() < 0.35) {
        const kx = this.randChoice(['E', 'V', 'X2', 'mem', 'mem', 'dens']);
        if (kx === 'mem') {
          const d = this.randChoice([2, 3, 4, 5, 10]);
          let k = this.randInt(1, d - 1);
          while (this.gcd(k, d) !== 1) k = this.randInt(1, d - 1);
          const s = this.randInt(1, 4); const h = this.randInt(2, 4);
          const q = this.frac(k, d);
          const num = k ** h; const den = d ** h;
          const cond = this.randInt(0, 1) === 1;
          const target = cond ? `P(X > ${s + h} \\mid X > ${s})` : `P(X > ${h})`;
          return this.makeExact(C, 3, 'Loi exponentielle et absence de mémoire',
            'Exploiter $P(X > t) = e^{-\\lambda t}$ et l\'absence de mémoire',
            `Soit $X$ de loi exponentielle telle que $P(X > 1) = ${q}$. Calculer $${target}$.`,
            this._cp_q(num, den),
            cond ? 'La loi exponentielle est sans mémoire : $P(X > s + t \\mid X > s) = P(X > t)$.' : 'Pour $t \\ge 0$, $P(X > t) = e^{-\\lambda t}$.',
            `$P(X > t) = \\left(e^{-\\lambda}\\right)^t$ avec $e^{-\\lambda} = ${q}$.`,
            `Pour $t \\ge 0$, $P(X > t) = e^{-\\lambda t}$, donc $e^{-\\lambda} = P(X > 1) = ${q}$. ${cond ? `Par absence de mémoire, $${target} = P(X > ${h})$. ` : ''}Ainsi $P(X > ${h}) = e^{-${h}\\lambda} = \\left(e^{-\\lambda}\\right)^{${h}} = \\left(${q}\\right)^{${h}} = ${this.frac(num, den)}$.`);
        }
        if (kx === 'dens') {
          const p = this.randInt(1, 3); const A = this.randInt(1, 6);
          const tp = this.pow('t', p);
          return this.makeExact(C, 3, 'Densité à normaliser et espérance',
            'Déterminer une constante de normalisation puis une espérance',
            `Soit $c$ un réel et $X$ une variable de densité $f$ définie par $f(t) = c\\,${tp}$ sur $[0 ; ${A}]$ et $f(t) = 0$ ailleurs. Calculer $E(X)$.`,
            this._cp_q((p + 1) * A, p + 2),
            'La condition $\\int_{\\mathbb{R}} f = 1$ détermine $c$.',
            `$\\int_0^{${A}} ${tp}\\,dt = ${this.frac(A ** (p + 1), p + 1)}$, puis $E(X) = \\int_0^{${A}} tf(t)\\,dt$.`,
            `La normalisation donne $c \\times ${this.frac(A ** (p + 1), p + 1)} = 1$, donc $c = ${this.frac(p + 1, A ** (p + 1))}$. Puis $E(X) = c\\int_0^{${A}} t^{${p + 1}}\\,dt = ${this.frac(p + 1, A ** (p + 1))} \\times ${this.frac(A ** (p + 2), p + 2)} = ${this.frac((p + 1) * A, p + 2)}$.`);
        }
        const la0 = this.randInt(1, 9); const lb0 = this.randChoice([1, 1, 2, 3]);
        const g0 = this.gcd(la0, lb0); const la = la0 / g0; const lb = lb0 / g0;
        const lamX = this.frac(la, lb);
        if (kx === 'E') {
          return this.makeExact(C, 3, 'Espérance d\'une loi exponentielle',
            'Calculer une espérance par une intégrale généralisée',
            `Soit $X$ de loi exponentielle de paramètre $\\lambda = ${lamX}$. Calculer $E(X)$.`,
            this._cp_q(lb, la),
            '$E(X) = \\int_0^{+\\infty} \\lambda te^{-\\lambda t}\\,dt$ ; intègre par parties sur $[0 ; x]$.',
            'Le crochet tend vers $0$ et il reste $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt$.',
            `Par parties, $E(X) = \\int_0^{+\\infty} e^{-\\lambda t}\\,dt = \\frac{1}{\\lambda} = ${this.frac(lb, la)}$.`);
        }
        if (kx === 'V') {
          return this.makeExact(C, 3, 'Variance d\'une loi exponentielle',
            'Calculer une variance par des intégrales généralisées',
            `Soit $X$ de loi exponentielle de paramètre $\\lambda = ${lamX}$. Calculer $V(X)$.`,
            this._cp_q(lb * lb, la * la),
            '$V(X) = E(X^2) - E(X)^2$.',
            'Deux intégrations par parties donnent $E(X^2) = \\frac{2}{\\lambda^2}$.',
            `$E(X) = \\frac{1}{\\lambda}$ et $E(X^2) = \\frac{2}{\\lambda^2}$, donc $V(X) = \\frac{1}{\\lambda^2} = ${this.frac(lb * lb, la * la)}$.`);
        }
        return this.makeExact(C, 3, 'Moment d\'ordre 2 d\'une loi exponentielle',
          'Appliquer le théorème de transfert à une variable à densité',
          `Soit $X$ de loi exponentielle de paramètre $\\lambda = ${lamX}$. Calculer $E(X^2)$.`,
          this._cp_q(2 * lb * lb, la * la),
          'Par transfert, $E(X^2) = \\int_0^{+\\infty} \\lambda t^2e^{-\\lambda t}\\,dt$.',
          'Une intégration par parties ramène à $\\frac{2}{\\lambda}E(X)$.',
          `Par parties, $E(X^2) = \\frac{2}{\\lambda}E(X) = \\frac{2}{\\lambda^2} = ${this.frac(2 * lb * lb, la * la)}$.`);
      }
      const ln = this.randInt(1, 9); const ld = this.randChoice([1, 1, 2, 3]);
      const g = this.gcd(ln, ld); const a = ln / g; const b = ld / g;
      const lam = this.frac(a, b);
      const kind = this.randChoice(['X2', 'fact', 'aff']);
      if (kind === 'X2') {
        return this.makeExact(C, 3, 'Moment d\'ordre 2 d\'une loi de Poisson',
          'Utiliser la fonction génératrice $G_X(t) = e^{\\lambda(t-1)}$',
          `Soit $X$ de loi de Poisson de paramètre $\\lambda = ${lam}$. Calculer $E(X^2)$.`,
          this._cp_q(a * a + a * b, b * b),
          '$E(X^2) = V(X) + E(X)^2$.',
          'Pour une loi de Poisson, $E(X) = V(X) = \\lambda$.',
          `$G_X''(1) = E(X(X-1)) = \\lambda^2$ et $E(X) = \\lambda$, d'où $E(X^2) = \\lambda^2 + \\lambda = ${this.frac(a * a, b * b)} + ${lam} = ${this.frac(a * a + a * b, b * b)}$.`);
      }
      if (kind === 'fact') {
        return this.makeExact(C, 3, 'Moment factoriel d\'une loi de Poisson',
          'Dériver la fonction génératrice',
          `Soit $X$ de loi de Poisson de paramètre $\\lambda = ${lam}$, de fonction génératrice $G_X(t) = e^{\\lambda(t - 1)}$. Calculer $E\\big(X(X-1)(X-2)\\big)$.`,
          this._cp_q(a ** 3, b ** 3),
          '$G_X^{(k)}(1) = E\\big(X(X-1)\\cdots(X-k+1)\\big)$.',
          '$G_X^{(3)}(t) = \\lambda^3 e^{\\lambda(t-1)}$.',
          `$G_X^{(3)}(t) = \\lambda^3e^{\\lambda(t-1)}$, donc $E(X(X-1)(X-2)) = G_X^{(3)}(1) = \\lambda^3 = ${this.frac(a ** 3, b ** 3)}$.`);
      }
      const c = this.randNonZero(-4, 4); const dd = this.randInt(-5, 5);
      return this.makeExact(C, 3, 'Variance d\'une transformée affine (Poisson)',
        'Utiliser $V(cX + d) = c^2V(X)$',
        `Soit $X$ de loi de Poisson de paramètre $\\lambda = ${lam}$. Calculer $V(${this.poly([[c, 'X'], [dd, '']])})$.`,
        this._cp_q(c * c * a, b),
        '$V(X) = \\lambda$ pour une loi de Poisson.',
        'Une translation ne change pas la variance.',
        `$V(${this.poly([[c, 'X'], [dd, '']])}) = ${this.paren(c)}^2V(X) = ${c * c} \\times ${lam} = ${this.frac(c * c * a, b)}$.`);
    }
    const kind4 = this.randChoice(['coll', 'coll', 'tcheb', 'tcheb', 'tcheb']);
    if (kind4 === 'coll') {
      const n = this.randInt(2, 12);
      let hn = 0; let hd = 1;
      for (let k = 1; k <= n; k++) { hn = hn * k + hd; hd *= k; const g = this.gcd(hn, hd); hn /= g; hd /= g; }
      return this.makeExact(C, 4, 'Problème du collectionneur',
        'Décomposer un temps d\'attente en somme de variables géométriques',
        `Une collection comporte $${n}$ vignettes différentes ; chaque paquet contient une vignette uniformément au hasard, indépendamment des autres. Soit $T$ le nombre de paquets à acheter pour compléter la collection. Calculer $E(T)$.`,
        this._cp_q(n * hn, hd),
        'Après avoir obtenu $k$ vignettes distinctes, le temps d\'attente d\'une nouvelle vignette suit une loi géométrique.',
        `Ce temps a pour paramètre $\\frac{${n} - k}{${n}}$ ; somme les espérances pour $k = 0, \\dots, ${n - 1}$.`,
        `$T = \\sum_{k=0}^{${n - 1}} T_k$ où $T_k$ suit la loi géométrique de paramètre $\\frac{${n} - k}{${n}}$, d'espérance $\\frac{${n}}{${n} - k}$. Donc $E(T) = ${n}\\left(1 + \\frac{1}{2}${n > 3 ? ' + \\dots' : ''}${n > 2 ? ` + \\frac{1}{${n}}` : ''}\\right) = ${n} \\times ${this.frac(hn, hd)} = ${this.frac(n * hn, hd)}$.`);
    }
    const eps = [1, this.randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50, 60, 80, 100])];
    const al = [1, this.randChoice([2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 1000])];
    const nMin = Math.ceil((eps[1] * eps[1] * al[1]) / (4 * eps[0] * eps[0] * al[0]) - 1e-9);
    return this.makeExact(C, 4, 'Taille d\'échantillon par Bienaymé-Tchebychev',
      'Utiliser l\'inégalité de Bienaymé-Tchebychev et la majoration $p(1-p) \\le \\frac{1}{4}$',
      `On estime une proportion inconnue $p$ par la fréquence $F_n$ observée sur $n$ tirages indépendants. Quelle est la plus petite valeur de $n$ pour laquelle l'inégalité de Bienaymé-Tchebychev, combinée à $p(1-p) \\le \\frac{1}{4}$, garantit $P(|F_n - p| \\ge ${this.frac(eps[0], eps[1])}) \\le ${this.frac(al[0], al[1])}$ ?`,
      String(nMin),
      '$V(F_n) = \\frac{p(1-p)}{n} \\le \\frac{1}{4n}$.',
      `Il suffit que $\\frac{1}{4n\\varepsilon^2} \\le ${this.frac(al[0], al[1])}$.`,
      `Par Bienaymé-Tchebychev, $P(|F_n - p| \\ge \\varepsilon) \\le \\frac{p(1-p)}{n\\varepsilon^2} \\le \\frac{1}{4n\\varepsilon^2}$. Avec $\\varepsilon = ${this.frac(eps[0], eps[1])}$, il suffit que $n \\ge \\frac{1}{4\\varepsilon^2 \\times ${this.frac(al[0], al[1])}} = ${this.frac(eps[1] * eps[1] * al[1], 4 * al[0])}$, soit $n \\ge ${nMin}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_cp_pc(p) {
    return this.dec(p / 100);
  },
gen_capes_13(t) {
    if (this._cp_static()) return null;
    const C = 'capes-13';
    const pc = (p) => this._cp_pc(p);
    if (t === 1) {
      if (this.randInt(0, 1)) {
        const pa = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
        const pab = this.randInt(1, pa / 5 - 1) * 5;
        return this.makeExact(C, 1, 'Calcul d\'une probabilité conditionnelle',
          'Appliquer la définition de $P_A(B)$',
          `On donne $P(A) = ${pc(pa)}$ et $P(A \\cap B) = ${pc(pab)}$. Calculer $P_A(B)$.`,
          this._cp_q(pab, pa),
          'Par définition, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.',
          'Divise la probabilité de l\'intersection par celle de l\'événement par lequel on conditionne.',
          `$P_A(B) = \\frac{${pc(pab)}}{${pc(pa)}} = ${this.frac(pab, pa)}$.`);
      }
      const pa = this.randInt(1, 9) * 10; const pb = this.randInt(1, 19) * 5;
      return this.makeExact(C, 1, 'Probabilités composées',
        'Lire la probabilité d\'un chemin dans un arbre pondéré',
        `On donne $P(A) = ${pc(pa)}$ et $P_A(B) = ${pc(pb)}$. Calculer $P(A \\cap B)$.`,
        this._cp_q(pa * pb, 10000),
        'La probabilité d\'un chemin est le produit des probabilités des branches qui le composent.',
        '$P(A \\cap B) = P(A) \\times P_A(B)$.',
        `$P(A \\cap B) = ${pc(pa)} \\times ${pc(pb)} = ${this.dec(pa * pb / 10000)}$.`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const pa = this.randInt(1, 9) * 10; const b1 = this.randInt(1, 19) * 5; let b2 = this.randInt(1, 19) * 5;
        if (b2 === b1) b2 = b1 === 95 ? 50 : b1 + 5;
        const num = pa * b1 + (100 - pa) * b2;
        return this.makeExact(C, 2, 'Formule des probabilités totales',
          'Utiliser la partition $\\{A, \\bar{A}\\}$',
          `On donne $P(A) = ${pc(pa)}$, $P_A(B) = ${pc(b1)}$ et $P_{\\bar{A}}(B) = ${pc(b2)}$. Calculer $P(B)$.`,
          this._cp_q(num, 10000),
          'Additionner les probabilités des deux chemins de l\'arbre qui mènent à $B$.',
          `$P(\\bar{A}) = ${pc(100 - pa)}$.`,
          `$P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B) = ${pc(pa)} \\times ${pc(b1)} + ${pc(100 - pa)} \\times ${pc(b2)} = ${this.dec(num / 10000)}$.`);
      }
      const pa = this.randInt(1, 9) * 10; const pb = this.randInt(1, 9) * 10;
      const num = 100 * pa + 100 * pb - pa * pb;
      return this.makeExact(C, 2, 'Événements indépendants',
        'Utiliser l\'indépendance pour calculer une réunion',
        `$A$ et $B$ sont deux événements indépendants tels que $P(A) = ${pc(pa)}$ et $P(B) = ${pc(pb)}$. Calculer $P(A \\cup B)$.`,
        this._cp_q(num, 10000),
        'Pour des événements indépendants, $P(A \\cap B) = P(A) \\times P(B)$.',
        '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
        `$P(A \\cap B) = ${pc(pa)} \\times ${pc(pb)} = ${this.dec(pa * pb / 10000)}$, donc $P(A \\cup B) = ${pc(pa)} + ${pc(pb)} - ${this.dec(pa * pb / 10000)} = ${this.dec(num / 10000)}$.`);
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        const pa = this.randChoice([1, 2, 4, 5, 10, 20]); const se = this.randChoice([80, 90, 95, 98, 99]); const fp = this.randChoice([1, 2, 5, 10]);
        const num = pa * se; const den = pa * se + (100 - pa) * fp;
        return this.makeExact(C, 3, 'Formule de Bayes',
          'Inverser un conditionnement',
          `Une maladie touche $${pa}$ % d'une population. Un test est positif chez $${se}$ % des malades et chez $${fp}$ % des personnes saines. On note $M$ l'événement « être malade » et $T$ l'événement « avoir un test positif ». Calculer $P_T(M)$ (valeur exacte).`,
          this._cp_q(num, den),
          'Construire l\'arbre ($M$ ou non, puis $T$ ou non), calculer $P(T)$ par la formule des probabilités totales.',
          `$P_T(M) = \\frac{P(M \\cap T)}{P(T)}$.`,
          `$P(M \\cap T) = ${pc(pa)} \\times ${pc(se)} = ${this.dec(num / 10000)}$ et $P(T) = ${this.dec(num / 10000)} + ${pc(100 - pa)} \\times ${pc(fp)} = ${this.dec(den / 10000)}$, donc $P_T(M) = ${this.frac(num, den)} ${num * 1000 % den ? '\\approx' : '='} ${this.dec(num / den, 3)}$.`);
      }
      const r = this.randInt(2, 8); const nn = this.randInt(2, 8);
      const N = r + nn;
      return this.makeExact(C, 3, 'Deux tirages sans remise',
        'Utiliser un arbre pondéré pour des tirages successifs',
        `Une urne contient $${r}$ boules rouges et $${nn}$ boules noires. On tire successivement et sans remise deux boules. Quelle est la probabilité d'obtenir deux boules de la même couleur ?`,
        this._cp_q(r * (r - 1) + nn * (nn - 1), N * (N - 1)),
        'Les probabilités du second tirage dépendent du résultat du premier.',
        `Additionne les probabilités des chemins « rouge puis rouge » et « noire puis noire ».`,
        `$P = P(R_1 \\cap R_2) + P(N_1 \\cap N_2) = ${this.frac(r, N)} \\times ${this.frac(r - 1, N - 1)} + ${this.frac(nn, N)} \\times ${this.frac(nn - 1, N - 1)} = ${this.frac(r * (r - 1) + nn * (nn - 1), N * (N - 1))}$.`);
    }
    if (this.randInt(0, 1)) {
      const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 50]); const s = this.randChoice([90, 95, 99]);
      let n = 0; let q = 1;
      while (1 - q < s / 100 - 1e-12) { q *= (100 - p) / 100; n++; }
      return this.makeExact(C, 4, 'Au moins un succès',
        'Passer à l\'événement contraire pour des épreuves indépendantes',
        `Un joueur gagne une partie avec probabilité $${pc(p)}$, les parties étant indépendantes. Quel est le nombre minimal $n$ de parties à jouer pour que la probabilité de gagner au moins une fois soit supérieure ou égale à $${pc(s)}$ ?`,
        String(n),
        'L\'événement contraire de « gagner au moins une fois » est « perdre toutes les parties ».',
        `Résous $1 - ${pc(100 - p)}^n \\ge ${pc(s)}$ à l'aide du logarithme népérien.`,
        `La probabilité de gagner au moins une fois en $n$ parties vaut $1 - ${pc(100 - p)}^n$. L'inéquation équivaut à $${pc(100 - p)}^n \\le ${this.dec(1 - s / 100)}$, soit $n \\ge \\frac{\\ln(${this.dec(1 - s / 100)})}{\\ln(${pc(100 - p)})} \\approx ${this.dec(Math.log(1 - s / 100) / Math.log(1 - p / 100), 2)}$ (on divise par un logarithme négatif). Le plus petit entier convenable est $n = ${n}$.`);
    }
    const r = this.randChoice([60, 70, 75, 80, 85, 90, 95]); const s = this.randChoice([5, 10, 15, 20, 25, 30, 40]);
    return this.makeExact(C, 4, 'État stable d\'un système à deux états',
      'Combiner probabilités totales et suites arithmético-géométriques',
      `Chaque mois, un abonné reste abonné le mois suivant avec probabilité $${pc(r)}$, et une personne non abonnée s'abonne le mois suivant avec probabilité $${pc(s)}$. On note $p_n$ la probabilité qu'une personne soit abonnée le mois $n$. La suite $(p_n)$ converge vers $\\ell$. Calculer $\\ell$.`,
      this._cp_q(s, 100 - r + s),
      'Établir une relation de récurrence entre $p_{n+1}$ et $p_n$ par la formule des probabilités totales.',
      `$p_{n+1} = ${pc(r)}\\,p_n + ${pc(s)}(1 - p_n)$ ; la limite est un point fixe.`,
      `$p_{n+1} = ${this.dec((r - s) / 100)}\\,p_n + ${pc(s)}$. La suite est arithmético-géométrique de coefficient compris strictement entre $-1$ et $1$ ; sa limite vérifie $\\ell = ${this.dec((r - s) / 100)}\\,\\ell + ${pc(s)}$, d'où $\\ell = \\frac{${pc(s)}}{${this.dec((100 - r + s) / 100)}} = ${this.frac(s, 100 - r + s)}$.`);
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
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTS1esp(tier) {
    const n = this.randChoice([10, 12, 20, 25, 40, 50, 60, 100, 200]); const p = this.randChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]);
    const E = Math.round(n * p * 100) / 100;
    return this.makeExact('TS1', tier, 'Espérance d\'une loi binomiale',
      'Connaître l\'espérance d\'une variable aléatoire de loi binomiale',
      `On répète $${n}$ fois, de manière indépendante, une épreuve de Bernoulli dont la probabilité de succès est $${this.dec(p)}$. On note $X$ le nombre de succès. Calculer l'espérance $E(X)$.`,
      this._xd(E),
      '$X$ suit une loi binomiale $\\mathcal{B}(n ; p)$, dont l\'espérance est $E(X) = np$.',
      `Ici $n = ${n}$ et $p = ${this.dec(p)}$.`,
      `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$, donc $E(X) = np = ${n} \\times ${this.dec(p)} = ${this.dec(E)}$.`,
      { instruction: 'Saisir la valeur exacte (entier ou nombre décimal).' });
  },
_xTS1zero(tier) {
    const n = this.randInt(3, 6); const p = this.randInt(1, 9) / 10; const all = Math.random() < 0.5;
    const v = all ? p ** n : (1 - p) ** n;
    const base = all ? this.dec(p) : this.dec(1 - p);
    return this.makeExact('TS1', tier, 'Probabilité de n\'obtenir que des succès ou aucun',
      'Calculer $P(X = 0)$ et $P(X = n)$ pour une loi binomiale',
      `La variable aléatoire $X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$. Calculer $P(X = ${all ? n : 0})$.`,
      this._xd(v, 6),
      `$P(X = k) = \\binom{n}{k}p^k(1 - p)^{n - k}$ ; ici $\\binom{${n}}{${all ? n : 0}} = 1$.`,
      `$P(X = ${all ? n : 0}) = ${base}^{${n}}$.`,
      `Un seul chemin de l'arbre ${all ? `comporte $${n}$ succès` : 'ne comporte aucun succès'} : $P(X = ${all ? n : 0}) = ${all ? `${this.dec(p)}^{${n}}` : `(1 - ${this.dec(p)})^{${n}} = ${base}^{${n}}`} = ${this.dec(v, 6)}$.`,
      { instruction: this._XDEC });
  },
_xTS1pascal(tier) {
    const n = this.randInt(6, 12); const k = this.randInt(1, n - 2);
    const a = this._TGSX_binom(n, k); const b = this._TGSX_binom(n, k + 1);
    return this.makeExact('TS1', tier, 'Relation de Pascal',
      'Utiliser la relation de Pascal entre coefficients binomiaux',
      `On donne $\\binom{${n}}{${k}} = ${a}$ et $\\binom{${n}}{${k + 1}} = ${b}$. En déduire $\\binom{${n + 1}}{${k + 1}}$ sans calculatrice.`,
      String(a + b),
      'Relation de Pascal : $\\binom{n}{k} + \\binom{n}{k + 1} = \\binom{n + 1}{k + 1}$.',
      `$\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}}$.`,
      `D'après la relation de Pascal, $\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}} = ${a} + ${b} = ${a + b}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTS1sig(tier) {
    const [n, p, s] = this.randChoice([[100, 0.5, 5], [16, 0.5, 2], [36, 0.5, 3], [64, 0.5, 4], [100, 0.2, 4], [100, 0.1, 3], [25, 0.2, 2], [400, 0.2, 8], [150, 0.4, 6], [48, 0.25, 3], [192, 0.25, 6], [900, 0.1, 9], [225, 0.2, 6], [196, 0.5, 7]]);
    const ctx = this.randChoice([
      [`Un QCM comporte $${n}$ questions indépendantes ; un candidat répond au hasard et a une probabilité $${this.dec(p)}$ de bien répondre à chacune. On note $X$ le nombre de bonnes réponses.`, 'bonne réponse'],
      [`Un tireur tire $${n}$ fois sur une cible, de façon indépendante ; à chaque tir, il atteint la cible avec la probabilité $${this.dec(p)}$. On note $X$ le nombre de tirs réussis.`, 'tir réussi'],
      [`Un standard reçoit $${n}$ appels indépendants ; chaque appel aboutit à une vente avec la probabilité $${this.dec(p)}$. On note $X$ le nombre de ventes.`, 'vente']
    ]);
    const V = Math.round(n * p * (1 - p) * 100) / 100;
    return this.makeExact('TS1', tier, 'Écart type d\'une loi binomiale',
      'Modéliser par une loi binomiale et calculer son écart type',
      `${ctx[0]} Calculer l'écart type $\\sigma(X)$.`,
      String(s),
      `Reconnais une loi binomiale ($${n}$ épreuves de Bernoulli indépendantes, succès : ${ctx[1]}), puis utilise $V(X) = np(1 - p)$ et $\\sigma(X) = \\sqrt{V(X)}$.`,
      `$V(X) = ${n} \\times ${this.dec(p)} \\times ${this.dec(1 - p)}$.`,
      `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$. Donc $V(X) = ${n} \\times ${this.dec(p)} \\times ${this.dec(1 - p)} = ${this.dec(V)}$ et $\\sigma(X) = \\sqrt{${this.dec(V)}} = ${s}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_TGSX_binom(n, k) {
    let r = 1;
    for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return Math.round(r);
  },
gen_TS1(tier) {
    const xq = this._lyX('TS1', tier, [2, 1, 2, 4][tier - 1]); if (xq) return xq;
    const P = (x) => this.dec(x);
    if (tier === 1 && Math.random() < 0.35) {
      const ctx = this.randChoice([
        [(n) => `On lance ${n} fois un dé équilibré à six faces et on note $X$ le nombre de « 6 » obtenus.`, 1, 6],
        [(n) => `On lance ${n} fois une pièce équilibrée et on note $X$ le nombre de « pile » obtenus.`, 1, 2],
        [(n) => `Une urne contient 3 boules rouges et 7 boules noires. On tire ${n} fois une boule avec remise et on note $X$ le nombre de boules rouges obtenues.`, 3, 10],
        [(n) => `Un QCM comporte ${n} questions indépendantes ayant chacune 4 réponses dont une seule juste. Un candidat répond au hasard ; $X$ est le nombre de bonnes réponses.`, 1, 4],
        [(n) => `Un dé équilibré à six faces est lancé ${n} fois ; $X$ compte le nombre de résultats multiples de 3.`, 1, 3]
      ]);
      const n = this.randInt(5, 20);
      const p = this.frac(ctx[1], ctx[2]);
      const pp = (a, b) => `$\\mathcal{B}\\left(${a} ; ${b}\\right)$`;
      return this._Tx(this.makeMcq('TS1', 1, 'Reconnaître une loi binomiale',
        'Identifier un schéma de Bernoulli et les paramètres de la loi binomiale',
        `${ctx[0](n)} Cette variable aléatoire suit une loi binomiale. Quels sont ses paramètres $n$ et $p$ ?`,
        pp(n, p),
        [pp(n, this.frac(ctx[2] - ctx[1], ctx[2])), pp(p, n), pp(n + 1, p), pp(ctx[2], this.frac(1, n))].filter((x, i, arr) => x !== pp(n, p) && arr.indexOf(x) === i),
        'On répète des épreuves de Bernoulli identiques et indépendantes : $n$ est le nombre de répétitions.',
        '$p$ est la probabilité du succès lors d\'une seule épreuve.',
        `Chaque épreuve n'a que deux issues (succès / échec), on la répète $${n}$ fois de façon identique et indépendante, et $X$ compte les succès. Le succès a pour probabilité $${p}$ à chaque épreuve, donc $X$ suit la loi ${pp(n, p)}.`
      ), [n, this._Tq(ctx[1], ctx[2])], 'Saisir le couple (n ; p), $p$ sous forme de fraction irréductible.');
    }
    if (tier === 1) {
      const n = this.randInt(4, 10);
      const k = this.randInt(2, n - 2);
      const c = this._TGSX_binom(n, k);
      const fact = (m) => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
      const B = (v) => `$\\binom{${n}}{${k}} = ${v}$`;
      const num = Array.from({ length: k }, (_, i) => n - i).join(' \\times ');
      const den = Array.from({ length: k }, (_, i) => k - i).join(' \\times ');
      const ctx = this.randInt(0, 1) === 0
        ? `Calculer le coefficient binomial $\\binom{${n}}{${k}}$.`
        : `On répète ${n} fois de façon indépendante une épreuve de Bernoulli. Combien de chemins de l'arbre comportent exactement ${k} succès ? (On donnera la valeur de $\\binom{${n}}{${k}}$.)`;
      return this.makeMcq('TS1', 1, 'Coefficients binomiaux',
        "Calculer $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$",
        ctx, B(c),
        [B(fact(n) / fact(n - k)), B(n * k), B(c + n), B(this._TGSX_binom(n, k - 1) === c ? c * 2 : this._TGSX_binom(n, k - 1))],
        "$\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}$.",
        `$\\binom{${n}}{${k}} = \\frac{${num}}{${den}}$.`,
        `$\\binom{${n}}{${k}} = \\frac{${num}}{${den}} = ${c}$.`
      );
    }
    if (tier === 2) {
      let n; let k; let p; let val;
      do {
        n = this.randInt(3, 6); k = this.randInt(0, n); p = this.randInt(1, 9) / 10;
        val = this._TGSX_binom(n, k) * p ** k * (1 - p) ** (n - k);
      } while (val < 0.01);
      const fmt = (x) => (this.isDecimal(x, 3) ? `= ${this.dec(x, 3)}` : `\\approx ${this.dec(x, 3)}`);
      const A = (x) => `$P(X = ${k}) ${fmt(x)}$`;
      const c = this._TGSX_binom(n, k);
      const q = 1 - p;
      const cands = [p ** k * q ** (n - k), c * p ** (n - k) * q ** k, c * p ** k, c * q ** (n - k), 1 - val,
        k + 1 <= n ? this._TGSX_binom(n, k + 1) * p ** (k + 1) * q ** (n - k - 1) : null,
        k >= 1 ? this._TGSX_binom(n, k - 1) * p ** (k - 1) * q ** (n - k + 1) : null, p * k / n, val / 2]
        .filter((x) => x !== null && x > 0.0005 && x < 0.9995 && this.dec(x, 3) !== this.dec(val, 3))
        .filter((x, i, arr) => arr.findIndex((y) => this.dec(y, 3) === this.dec(x, 3)) === i).map(A);
      return this.makeMcq('TS1', 2, 'Probabilité avec la loi binomiale',
        "Appliquer $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$",
        `La variable aléatoire $X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. Calculer $P(X = ${k})$ (arrondir au millième si nécessaire).`,
        A(val), cands,
        "$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.",
        `Ici $\\binom{${n}}{${k}} = ${c}$, $p = ${P(p)}$ et $1 - p = ${P(1 - p)}$.`,
        `$P(X = ${k}) = \\binom{${n}}{${k}} \\times ${P(p)}^{${k}} \\times ${P(1 - p)}^{${n - k}} = ${c} \\times ${P(p)}^{${k}} \\times ${P(1 - p)}^{${n - k}} ${fmt(val)}$.`.replace(/\^\{1\}/g, '').replace(/ \\times [0-9{},]+\^\{0\}/g, '')
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.5) {
        const n = this.randChoice([10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200]);
        const pc = this.randChoice([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]);
        const p = pc / 100; const q = (100 - pc) / 100;
        const E = n * pc / 100; const Va = n * pc * (100 - pc) / 10000;
        const C = (a, b) => `$(n ; p) = (${P(a)} ; ${P(b)})$`;
        const good = C(n, p);
        const cand = [[n, q], [E / q, q], [2 * n, p / 2], [n / 2, 2 * p], [Va / p, p], [n + 10, p], [n + 20, q]]
          .filter(([m, r]) => Math.abs(m - Math.round(m)) < 1e-9 && r > 0 && r < 1)
          .map(([m, r]) => C(Math.round(m), Math.round(r * 1000) / 1000));
        const wrongs = cand.filter((w, i, arr) => w !== good && arr.indexOf(w) === i);
        return this._Tx(this.makeMcq('TS1', 3, 'Retrouver les paramètres d\'une loi binomiale',
          'Déterminer $n$ et $p$ à partir de $E(X)$ et de $V(X)$',
          `La variable aléatoire $X$ suit une loi binomiale $\\mathcal{B}(n ; p)$, avec $E(X) = ${P(E)}$ et $V(X) = ${P(Va)}$. Déterminer $n$ et $p$.`,
          good, wrongs,
          'Pour $X \\sim \\mathcal{B}(n ; p)$, $E(X) = np$ et $V(X) = np(1-p)$ : le quotient $\\frac{V(X)}{E(X)}$ ne dépend que de $p$.',
          `$1 - p = \\frac{V(X)}{E(X)} = ${P(Va)} \\div ${P(E)}$. Déduis-en $p$, puis $n$ à l'aide de $E(X) = np$.`,
          `$\\frac{V(X)}{E(X)} = \\frac{np(1-p)}{np} = 1 - p$, donc $1 - p = \\frac{${P(Va)}}{${P(E)}} = ${P(q)}$ et $p = ${P(p)}$. Puis $np = ${P(E)}$ donne $n = \\frac{${P(E)}}{${P(p)}} = ${n}$. Vérification : $${n} \\times ${P(p)} \\times ${P(q)} = ${P(Va)}$.`
        ), [n, this._Tq(pc, 100)], 'Saisir le couple (n ; p), par exemple (20;0,3).');
      }
      const ctx = this.randChoice([
        [(n) => `On lance ${n} fois un dé équilibré à six faces et on note $X$ le nombre de « 6 » obtenus.`, 1, 6],
        [(n) => `On lance ${n} fois une pièce équilibrée et on note $X$ le nombre de « pile » obtenus.`, 1, 2],
        [(n) => `Une urne contient 3 boules rouges et 7 boules noires. On tire ${n} fois une boule avec remise et on note $X$ le nombre de boules rouges obtenues.`, 3, 10],
        [(n) => `Un QCM comporte ${n} questions indépendantes ayant chacune 4 réponses dont une seule juste. Un candidat répond au hasard ; $X$ est le nombre de bonnes réponses.`, 1, 4],
        [(n) => `Un dé équilibré à six faces est lancé ${n} fois ; $X$ compte le nombre de résultats multiples de 3.`, 1, 3]
      ]);
      const [, a, b] = ctx;
      const n = this.randInt(6, 40);
      const V = (num, den) => `$V(X) = ${this.frac(num, den)}$`;
      const good = V(n * a * (b - a), b * b);
      const wrongs = [V(n * a, b), V(n * a * a, b * b), V(n * (b - a), b), V(n * a * (b - a), b), V(n * n * a * (b - a), b * b)]
        .filter((w, i, arr) => w !== good && arr.indexOf(w) === i);
      return this._Tx(this.makeMcq('TS1', 3, 'Variance d\'une loi binomiale en situation',
        'Identifier les paramètres, puis appliquer $V(X) = np(1-p)$',
        `${ctx[0](n)} Calculer la variance $V(X)$.`,
        good, wrongs,
        'Reconnais un schéma de Bernoulli : $X$ suit une loi binomiale $\\mathcal{B}(n ; p)$, et $V(X) = np(1-p)$.',
        `Ici $n = ${n}$ ; détermine la probabilité $p$ du succès lors d'une seule épreuve, puis calcule $np(1-p)$.`,
        `On répète $${n}$ fois, de façon identique et indépendante, une épreuve à deux issues dont le succès a pour probabilité $${this.frac(a, b)}$ : $X$ suit la loi $\\mathcal{B}\\left(${n} ; ${this.frac(a, b)}\\right)$. Donc $V(X) = ${n} \\times ${this.frac(a, b)} \\times ${this.frac(b - a, b)} = ${this.frac(n * a * (b - a), b * b)}$.`
      ), this._Tq(n * a * (b - a), b * b), 'Saisir la valeur exacte : entier ou fraction irréductible (par exemple 25/6).');
    }
    const fam = this.randInt(1, 4);
    if (fam === 4) {
      const alpha = this.randChoice([0.05, 0.1]);
      const lo = alpha / 2; const hi = 1 - alpha / 2;
      let n; let p; let cum; let a; let b; let shown;
      do {
        n = this.randChoice([20, 25, 30, 40, 50]);
        p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
        let s = 0;
        cum = [];
        for (let k = 0; k <= n; k++) { s += this._TGSX_binom(n, k) * p ** k * (1 - p) ** (n - k); cum.push(s); }
        a = cum.findIndex((x) => x > lo);
        b = cum.findIndex((x) => x >= hi);
        shown = [...new Set([a - 1, a, a + 1, b - 1, b, b + 1])].sort((u, v) => u - v);
      } while (a < 1 || b >= n || b - a < 3 || shown.some((k) => Math.abs(cum[k] - lo) < 2e-4 || Math.abs(cum[k] - hi) < 2e-4));
      const C = (k) => `P(X \\le ${k}) \\approx ${this.dec(cum[k], 4)}`;
      const I = (u, v) => `$[${u} ; ${v}]$`;
      const v = cum[b] - cum[a - 1];
      return this._Tx(this.makeMcq('TS1', 4, 'Intervalle pour une loi binomiale',
        "Déterminer $[a ; b]$ tel que $P(a \\le X \\le b) \\ge 1 - \\alpha$ avec des seuils à $\\frac{\\alpha}{2}$",
        `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. On donne : ${shown.map((k) => `$${C(k)}$`).join(' ; ')}. On cherche un intervalle $[a ; b]$ tel que $P(a \\le X \\le b) \\ge ${P(1 - alpha)}$, en laissant au plus $${P(lo)}$ de probabilité de chaque côté : $a$ est le plus petit entier tel que $P(X \\le a) > ${P(lo)}$ et $b$ le plus petit entier tel que $P(X \\le b) \\ge ${P(hi)}$. Déterminer $a$ et $b$.`,
        I(a, b),
        [I(a - 1, b), I(a + 1, b), I(a, b - 1), I(a, b + 1)],
        'La fonction $k \\mapsto P(X \\le k)$ est croissante : repère le premier rang où chaque seuil est franchi.',
        `$${C(a - 1)} \\le ${P(lo)}$ et $${C(a)} > ${P(lo)}$, donc $a = ${a}$. Procède de même pour $b$ avec le seuil $${P(hi)}$.`,
        `$${C(a - 1)} \\le ${P(lo)} < ${C(a)}$, donc $a = ${a}$. $${C(b - 1)} < ${P(hi)} \\le ${C(b)}$, donc $b = ${b}$. On vérifie : $P(${a} \\le X \\le ${b}) = P(X \\le ${b}) - P(X \\le ${a - 1}) \\approx ${this.dec(v, 3)}$, qui est bien supérieur ou égal à $${P(1 - alpha)}$.`
      ), [a, b], 'Saisir le couple (a ; b).');
    }
    if (fam === 1) {
      const p = this.randChoice([0.02, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
      const s = this.randChoice([0.9, 0.95, 0.99]);
      let n = 1;
      while (1 - (1 - p) ** n < s - 1e-12) n++;
      return this.makeMcq('TS1', 4, 'Nombre minimal de répétitions',
        "Résoudre $1 - (1-p)^n \\ge s$ à l'aide du logarithme",
        `On répète de façon indépendante une épreuve dont la probabilité de succès est $${P(p)}$. Quel nombre minimal $n$ de répétitions faut-il pour que la probabilité d'obtenir au moins un succès soit supérieure ou égale à $${P(s)}$ ?`,
        `$n = ${n}$`,
        [n - 1, n + 1, Math.ceil(s / p - 1e-9), n + 2].filter((v, i, arr) => v >= 2 && v !== n && arr.indexOf(v) === i).map((v) => `$n = ${v}$`),
        "Si $X \\sim \\mathcal{B}(n ; p)$, $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1-p)^n$.",
        `Résous $${P(1 - p)}^n \\le ${P(1 - s)}$ en appliquant $\\ln$ (attention : $\\ln(${P(1 - p)}) < 0$).`,
        `$P(X \\ge 1) = 1 - ${P(1 - p)}^n \\ge ${P(s)} \\iff ${P(1 - p)}^n \\le ${P(1 - s)} \\iff n \\ge \\frac{\\ln(${P(1 - s)})}{\\ln(${P(1 - p)})} \\approx ${this.dec(Math.log(1 - s) / Math.log(1 - p), 2)}$. Le plus petit entier convenable est $n = ${n}$.`
      );
    }
    const fmt = (x) => (this.isDecimal(x, 3) ? `= ${this.dec(x, 3)}` : `\\approx ${this.dec(x, 3)}`);
    let n; let p; let q; let val; let cands;
    do {
      n = this.randInt(4, 12);
      p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
      q = 1 - p;
      const p0 = q ** n; const p1 = n * p * q ** (n - 1);
      val = fam === 2 ? 1 - p0 : p0 + p1;
      cands = (fam === 2
        ? [p0, 1 - p ** n, p1, 1 - p0 - p1, n * p, 1 - q * n / 10]
        : [p0, p1, 1 - val, p0 + p * q ** (n - 1), 1 - p0])
        .filter((x) => x > 0.0005 && x < 0.9995 && this.dec(x, 3) !== this.dec(val, 3))
        .filter((x, i, arr) => arr.findIndex((y) => this.dec(y, 3) === this.dec(x, 3)) === i);
    } while (val < 0.02 || val > 0.98 || cands.length < 3);
    if (fam === 2) {
      const A = (x) => `$P(X \\ge 1) ${fmt(x)}$`;
      return this._Tx(this.makeMcq('TS1', 4, 'Probabilité d\'au moins un succès',
        "Passer par l'événement contraire $\\{X = 0\\}$",
        `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. Calculer $P(X \\ge 1)$ (arrondir au millième si nécessaire).`,
        A(val),
        cands.map(A),
        "L'événement contraire de $\\{X \\ge 1\\}$ est $\\{X = 0\\}$.",
        `$P(X = 0) = ${P(q)}^{${n}}$.`,
        `$P(X \\ge 1) = 1 - P(X = 0) = 1 - ${P(q)}^{${n}} ${fmt(val)}$.`
      ), this.dec(val, 3).replace('{,}', ','), 'Saisir la valeur arrondie au millième (virgule décimale).');
    }
    const A = (x) => `$P(X \\le 1) ${fmt(x)}$`;
    return this._Tx(this.makeMcq('TS1', 4, 'Probabilité cumulée',
      "Calculer $P(X \\le 1) = P(X = 0) + P(X = 1)$",
      `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. Calculer $P(X \\le 1)$ (arrondir au millième si nécessaire).`,
      A(val),
      cands.map(A),
      "$P(X \\le 1) = P(X = 0) + P(X = 1)$.",
      `$P(X = 1) = \\binom{${n}}{1} \\times ${P(p)} \\times ${P(q)}^{${n - 1}}$.`,
      `$P(X \\le 1) = ${P(q)}^{${n}} + ${n} \\times ${P(p)} \\times ${P(q)}^{${n - 1}} ${fmt(val)}$.`
    ), this.dec(val, 3).replace('{,}', ','), 'Saisir la valeur arrondie au millième (virgule décimale).');
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TS1: { 1: ['_xTS1esp'], 2: ['_xTS1zero', '_xTS1pascal'], 3: ['_xTS1sig'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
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
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function fracInput(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; }
function queueGeometrique(t, id) {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]]), n = b === 2 ? R(2, 5) : R(2, 3);
    const p = fracTex(a, b), q = fracTex(b - a, b);
    const cadre = pick(['on examine des animaux au hasard, un par un, jusqu\'à trouver un porteur du gène étudié', 'on répète une capture, chaque fois dans les mêmes conditions, jusqu\'au premier succès', 'on teste des colonies de bactéries, une par une, jusqu\'à trouver une colonie résistante']);
    return Q(id, t, 'Queue d\'une loi géométrique', 'Calculer $P(X > n)$ pour une loi géométrique',
      `Dans une étude, ${cadre}. Les essais sont indépendants, de probabilité de succès $p = ${p}$. On note $X$ le rang du premier succès. Calculer $P(X > ${n})$.`,
      `$${fracTex((b - a) ** n, b ** n)}$`,
      [`$${fracTex(b ** n - (b - a) ** n, b ** n)}$`, `$${fracTex(a ** n, b ** n)}$`, `$${fracTex((b - a) ** (n - 1), b ** (n - 1))}$`, `$${fracTex((b - a) ** (n + 1), b ** (n + 1))}$`],
      `$X > ${n}$ signifie que les $${n}$ premiers essais sont des échecs.`,
      `La probabilité d'un échec est $1 - p = ${q}$, et les essais sont indépendants.`,
      `$X > ${n}$ si et seulement si les $${n}$ premiers essais sont des échecs. Par indépendance, $P(X > ${n}) = \\left(${q}\\right)^{${n}} = ${fracTex((b - a) ** n, b ** n)}$.`,
      fracInput((b - a) ** n, b ** n));
  }
function remplacer(q, de, vers) {
    ['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
    return q;
  }
const RETOUCHES = {
'veto-11': {
      'Moment factoriel d\'une loi de Poisson': (q) => {
        q.skill = 'Calculer une espérance par la formule de transfert';
        remplacer(q, ', de fonction génératrice $G_X(t) = e^{\\lambda(t - 1)}$', '');
        q.hint1 = 'Formule de transfert : $E\\big(X(X-1)(X-2)\\big) = \\sum_{n \\geq 3} n(n-1)(n-2)\\,e^{-\\lambda}\\frac{\\lambda^n}{n!}$, car les trois premiers termes sont nuls.';
        q.hint2 = 'Simplifie $\\frac{n(n-1)(n-2)}{n!} = \\frac{1}{(n-3)!}$, puis mets $\\lambda^3$ en facteur.';
        return remplacer(q, /^.*G_X\^\{\(3\)\}\(1\) = \\lambda\^3/, 'Par transfert, puis en posant $k = n - 3$ : $E\\big(X(X-1)(X-2)\\big) = e^{-\\lambda}\\sum_{n \\geq 3} \\frac{\\lambda^n}{(n-3)!} = \\lambda^3e^{-\\lambda}\\sum_{k \\geq 0} \\frac{\\lambda^k}{k!} = \\lambda^3$, car la dernière somme vaut $e^{\\lambda}$. Donc $E\\big(X(X-1)(X-2)\\big) = \\lambda^3');
      },
      'Moment d\'ordre 2 d\'une loi de Poisson': (q) => {
        q.skill = 'Utiliser $E(X^2) = V(X) + E(X)^2$';
        return remplacer(q, '$G_X\'\'(1) = E(X(X-1)) = \\lambda^2$ et $E(X) = \\lambda$, d\'où $E(X^2) = ', 'Comme $V(X) = E(X^2) - E(X)^2$ et $E(X) = V(X) = \\lambda$, on a $E(X^2) = ');
      },
      'Somme de variables de Poisson indépendantes': (q) => remplacer(q, '(fonctions génératrices ou produit de convolution)', '(résultat du cours, obtenu avec les probabilités totales et la formule du binôme)'),
      'Espérance d\'une loi géométrique': (q) => remplacer(q, 'On peut dériver la série géométrique $\\sum x^k = \\frac{1}{1 - x}$.', 'Ce résultat du cours repose sur la série géométrique dérivée : $\\sum_{k \\ge 1} k x^{k-1} = \\frac{1}{(1 - x)^2}$ pour $|x| < 1$.'),
      'Variance d\'une loi géométrique': (q) => remplacer(q, 'On peut dériver la série géométrique $\\sum x^k = \\frac{1}{1 - x}$.', 'Ce résultat du cours repose sur les séries géométriques dérivées $\\sum_{k \\ge 1} k x^{k-1}$ et $\\sum_{k \\ge 2} k(k - 1) x^{k-2}$, pour $|x| < 1$.')
    }
};
function sansChi(q) {
    const DET = '\\det(A - \\lambda I_2)';
    const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
    const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
      if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
      if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
      const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
      return `$${r}$`;
    });
    const texte = (s) => (typeof s !== 'string' ? s : math(s)
      .replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
      .replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
      .replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
      .replace(/polynôme caractéristique/g, `polynôme $${DET}$`));
    ['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
    remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
    remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
    ['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {
'veto-11': { 'Queue d\'une loi géométrique': queueGeometrique }
};
const SOURCES = {
'veto-11': { sup: ['L2-PRB', 'capes-04', 'capes-13'], lyc: ['TS1'] }
};
const EXCLUDED = {};
const AUTORISES = {
'veto-11': [
      'Au moins un succès', 'Calcul d\'une probabilité conditionnelle', 'Deux tirages sans remise',
      'Espérance d\'une loi binomiale', 'Espérance d\'une loi géométrique',
      'Espérance d\'une variable aléatoire discrète', 'État stable d\'un système à deux états',
      'Événements indépendants', 'Formule de Bayes', 'Formule des probabilités totales', 'Loi binomiale : espérance et variance',
      'Loi conditionnelle pour des variables de Poisson', 'Loi du minimum de deux variables géométriques',
      'Loi géométrique : absence de mémoire', 'Loi géométrique : moment d\'ordre 2', 'Moment d\'ordre 2 d\'une loi de Poisson',
      'Moment factoriel d\'une loi de Poisson', 'Nombre d\'échecs avant le premier succès',
      'Probabilité avec la loi binomiale', 'Probabilité pour une loi géométrique',
      'Probabilités composées', 'Problème du collectionneur', 'Queue d\'une loi géométrique', 'Retrouver les paramètres d\'une loi binomiale',
      'Somme de variables de Poisson indépendantes', 'Taille d\'échantillon par Bienaymé-Tchebychev', 'Variance d\'une combinaison avec covariance',
      'Variance d\'une combinaison de variables de Poisson', 'Variance d\'une loi binomiale', 'Variance d\'une loi binomiale en situation',
      'Variance d\'une loi géométrique',
      'Variance d\'une transformée affine (Poisson)'
    ]
};
const TITRES = {
    'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
    'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
    'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
    'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
    'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
    'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
    'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
    'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
    'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
    'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
  };
function harmoniser(q) {
    q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
      .replace(/\b([23])x([23])\b/g, '$1×$2')
      .replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
    remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
    remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
    remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
    remplacer(q, ', d\'où la nilpotence', '');
    remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
    remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
    remplacer(q, ' (point d\'inflexion)', '');
    if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
    if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
    return q;
  }
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
    VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
    _vetoGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const src = SOURCES[chapterId] || {};
      const AG = window.MathsAdvancedGenerators;
      const SD = window.MathsGenerators.SANTE_DEDICATED || {};
      const pool = [];
      if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
        const poids = DED_WEIGHT[chapterId] || 2;
        for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
      }
      if (AG) {
        (src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
        if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
      }
      (src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
      if (!pool.length) return null;
      const exclu = EXCLUDED[chapterId];
      let kind, q = null;
      for (let essai = 0; essai < 40; essai++) {
        const [k, fn] = pick(pool);
        kind = k;
        try {
          q = fn();
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) return null;
        const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
        if (remplace) {
          q = remplace(t, chapterId);
          kind = 'ded';
          break;
        }
        if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
          q = null;
          continue;
        }
        if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
        q = null;
      }
      if (!q) return null;
      const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
      if (retouche) q = retouche(q);
      harmoniser(q);
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._vetoGenerate(id, tier);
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
    for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
    if (q.options) q.options = q.options.map(borne1);
    return q;
  };
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const co = (a) => G.formatCoef(a);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
    const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
    });
  };
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const dixiemes11 = (k) => { let l; do { l = suite(k - 1, () => rnd(1, 6)); l.push(10 - total(l)); } while (l[k - 1] < 1); return G.shuffle(l); };
const tableau11 = (a, x, b, p) => r`$$\begin{array}{c|${'c'.repeat(x.length)}} ${a} & ${x.join(' & ')} \\ \hline ${b} & ${p.join(' & ')} \end{array}$$`;
const repartition11 = (tier) => {
    const n = rnd(3, 4), x = G.shuffle([0, 1, 2, 3, 4, 5]).slice(0, n).sort((a, b) => a - b), p = dixiemes11(n), F = p.map((_, i) => total(p.slice(0, i + 1))), u = 52, X = (t) => 60 + (t + 1) * u, Y = (v) => 262 - v * 23.5;
    let b = '';
    for (let k = 0; k <= 10; k++) b += L(X(-1), Y(k), X(6), Y(k), { c: SOFT, w: 0.5 }) + T(X(-1) - 8, Y(k) + 4, txt(k / 10), { s: 12, w: 500, c: SOFT, a: 'end' });
    for (let k = 0; k <= 5; k++) b += L(X(k), Y(0), X(k), Y(10), { c: SOFT, w: 0.5 }) + T(X(k), Y(0) + 18, String(k), { s: 13, w: 500, c: SOFT });
    b += L(X(-1), Y(0), X(6), Y(0), { w: 1.8 }) + L(X(-1), Y(0), X(x[0]), Y(0), { c: BLUE, w: 3.4 });
    x.forEach((v, i) => { b += L(X(v), Y(F[i]), X(i < n - 1 ? x[i + 1] : 6), Y(F[i]), { c: BLUE, w: 3.4 }) + dot(X(v), Y(F[i]), BLUE, 4.5); });
    const fig = svg(X(6) + 14, Y(0) + 30, `Fonction de répartition en escalier. Avant ${x[0]}, elle vaut 0. ${x.map((v, i) => `À partir de ${v}, elle vaut ${txt(F[i] / 10)}`).join('. ')}`, b);
    const i = rnd(1, n - 1), g = rnd(0, n - 2), d = rnd(g + 1, n - 1), un = tier === 1, v = un ? p[i] : total(p.slice(g + 1, d + 1)), ap = un ? (i ? F[i - 1] : 0) : F[g];
    return exo({
      title: 'Fonction de répartition en escalier', skill: 'Lire une loi sur la fonction de répartition',
      statement: r`$X$ est le nombre de jeunes d'une portée. La figure montre sa fonction de répartition $F : x \mapsto P(X \le x)$.${fig}**Calcule $${un ? `P(X = ${x[i]})` : `P(${x[g]} < X \\le ${x[d]})`}$.**${DEC}`, answer: txt(v / 10), placeholder: 'Un nombre décimal',
      hint1: un ? r`Chaque saut de l'escalier correspond à une valeur prise par $X$.` : r`Exprime cette probabilité avec deux valeurs de $F$.`, hint2: un ? r`$P(X = ${x[i]})$ est la hauteur du saut en $${x[i]}$.` : r`$P(a < X \le b) = F(b) - F(a)$.`,
      solution: un ? r`La fonction $F$ passe de $${nb(ap / 10)}$ à $${nb(F[i] / 10)}$ en $${x[i]}$. La hauteur de ce saut est $${nb(F[i] / 10)} - ${nb(ap / 10)} = ${nb(v / 10)}$, donc $P(X = ${x[i]}) = ${nb(v / 10)}$.

$F(${x[i]}) = ${nb(F[i] / 10)}$ est autre chose : c'est la probabilité que $X$ soit inférieur ou égal à $${x[i]}$.` : r`$P(${x[g]} < X \le ${x[d]}) = F(${x[d]}) - F(${x[g]}) = ${nb(F[d] / 10)} - ${nb(ap / 10)} = ${nb(v / 10)}$.

L'inégalité est stricte à gauche : la valeur $${x[g]}$ n'est pas comptée. C'est bien ce que retire $F(${x[g]})$.`
    });
  };
const reunion11 = () => {
    let a, b, c; do { a = rnd(15, 60); b = rnd(10, 60); c = rnd(3, Math.min(a, b) - 2); } while (a + b - c > 95 || a === b);
    const ctx = pick([['un chien d\'un refuge', 'il est vacciné', 'il est pucé'], ['une vache d\'un troupeau', 'elle est gestante', 'elle a plus de cinq ans'], ['un chat vu en consultation', 'il est en surpoids', 'il vit en appartement'], ['une ruche', 'elle a des varroas', 'elle est affaiblie']]), non = Math.random() < 0.5, v = non ? 100 - a - b + c : a + b - c;
    return exo({
      title: 'Probabilité de « ou », de « ni l\'un ni l\'autre »', skill: 'Compter une seule fois l\'intersection',
      statement: r`On choisit au hasard ${ctx[0]}. On note $A$ : « ${ctx[1]} » et $B$ : « ${ctx[2]} ». On sait que $P(A) = ${nb(a / 100)}$, $P(B) = ${nb(b / 100)}$ et $P(A \cap B) = ${nb(c / 100)}$.

**Calcule la probabilité que ${non ? 'ni $A$ ni $B$ ne soit réalisé' : 'l\'un au moins des deux événements $A$, $B$ soit réalisé'}.**${DEC}`, answer: txt(v / 100), placeholder: 'Un nombre décimal',
      hint1: non ? r`Quel est le contraire de « ni $A$ ni $B$ » ?` : r`« L'un au moins » se traduit par $A \cup B$.`, hint2: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$${non ? ', puis on passe au contraire' : ' : sans la soustraction, l\'intersection serait comptée deux fois'}.`,
      solution: r`$P(A \cup B) = ${nb(a / 100)} + ${nb(b / 100)} - ${nb(c / 100)} = ${nb((a + b - c) / 100)}$.${non ? r`

« Ni $A$ ni $B$ » est le contraire de $A \cup B$ : la probabilité cherchée est $1 - ${nb((a + b - c) / 100)} = ${nb(v / 100)}$.` : ''}

**Contrôle.** ${non ? r`Les quatre cas ($A$ seul, $B$ seul, les deux, aucun) ont pour probabilités $${nb((a - c) / 100)}$, $${nb((b - c) / 100)}$, $${nb(c / 100)}$ et $${nb(v / 100)}$, de somme $1$.` : r`$A$ seul : $${nb((a - c) / 100)}$ ; $B$ seul : $${nb((b - c) / 100)}$ ; les deux : $${nb(c / 100)}$. La somme est bien $${nb(v / 100)}$.`}`
    });
  };
const transfert11 = () => {
    const n = 4, x = G.shuffle([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, n).sort((a, b) => a - b), p = dixiemes11(n), f = pick([[r`X^2`, (t) => t * t, 'son carré', (t) => `${par(t)}^2`], [r`|X|`, Math.abs, 'sa valeur absolue', (t) => `|${t}|`], [r`2^X`, (t) => 2 ** t, 'la puissance de 2 correspondante', (t) => `2^{${t}}`]]);
    if (f[0] !== 'X^2' && f[0] !== '|X|') x.splice(0, n, ...pick([[0, 1, 2, 3], [0, 1, 2, 4], [0, 1, 3, 4], [1, 2, 3, 4], [0, 2, 3, 4]]));
    if (f[0] !== '2^X' && x[0] >= 0) return transfert11();
    const y = x.map(f[1]), v = total(y.map((t, i) => t * p[i])) / 10;
    return exo({
      title: 'Théorème de transfert', skill: 'Calculer E(u(X)) sans chercher la loi de u(X)',
      statement: r`La loi de $X$ est donnée par le tableau :

${tableau11('x', x, 'P(X = x)', p.map((k) => nb(k / 10)))}

**Calcule $E(${f[0]})$.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`Remplace chaque valeur $x$ par ${f[2]}, en gardant sa probabilité.`, hint2: r`$E(u(X)) = \sum_x u(x)P(X = x)$.`,
      solution: r`D'après le théorème de transfert :

$E(${f[0]}) = ${y.map((t, i) => (t ? r`${t} \times ${nb(p[i] / 10)}` : null)).filter(Boolean).join(' + ')} = ${nb(v)}$${y.includes(0) ? ' (la valeur $0$ apporte un terme nul)' : ''}.

Ce n'est pas ${f[0] === '2^X' ? '$2^{E(X)}$' : f[0] === 'X^2' ? '$E(X)^2$' : '$|E(X)|$'} : ici, $E(X) = ${nb(total(x.map((t, i) => t * p[i])) / 10)}$.`
    });
  };
const reconnaitre11 = (tier) => {
    const n = rnd(8, 40), p = pick([10, 20, 30, 40, 60, 70, 80, 90]), k = rnd(3, 12), N = rnd(7, 30), P = nb(p / 100);
    const cas = pick([
      { s: r`Chaque œuf éclot avec la probabilité $${P}$, indépendamment des autres. On met $${n}$ œufs en couveuse et $X$ est le nombre d'éclosions.`, v: [n * p, 100], l: r`$\mathcal{B}(${n}, ${P})$`, q: `on compte les succès parmi $${n}$ essais indépendants`, f: r`np = ${n} \times ${P}` },
      { s: r`Un vétérinaire examine des animaux l'un après l'autre jusqu'au premier porteur d'une puce. Chaque animal en porte une avec la probabilité $\dfrac{1}{${k}}$, indépendamment des autres. $X$ est le nombre d'animaux examinés.`, v: [k, 1], l: r`$\mathcal{G}\left(\dfrac{1}{${k}}\right)$`, q: 'on compte les essais jusqu\'au premier succès, succès compris', f: r`\dfrac{1}{p}` },
      { s: r`On tire au hasard une des $${N}$ fiches d'un classeur, numérotées de $1$ à $${N}$. $X$ est le numéro de la fiche.`, v: [N + 1, 2], l: r`uniforme sur $\{1, \dots, ${N}\}$`, q: 'toutes les valeurs ont la même probabilité', f: r`\dfrac{${N} + 1}{2}` }
    ].concat(tier === 1 ? [] : [
      { s: r`Un saumon tente de franchir une chute. Chaque essai réussit avec la probabilité $\dfrac{1}{${k}}$, indépendamment des autres. $X$ est le nombre d'**échecs** avant la première réussite.`, v: [k - 1, 1], l: r`celle de $Y - 1$, où $Y \sim \mathcal{G}\left(\dfrac{1}{${k}}\right)$ compte tous les essais`, q: 'le succès n\'est pas compté dans $X$', f: r`E(Y) - 1 = ${k} - 1` },
      { s: r`Un test donne un résultat faux avec la probabilité $${P}$, indépendamment d'un animal à l'autre. On teste $${n}$ animaux, et chaque résultat faux coûte $${k}$ euros. $X$ est le coût total des erreurs, en euros.`, v: [n * p * k, 100], l: r`celle de $${k}Y$, où $Y \sim \mathcal{B}(${n}, ${P})$ est le nombre d'erreurs`, q: 'on compte les erreurs, puis on multiplie par le coût', f: r`${k}E(Y) = ${k} \times ${n} \times ${P}` },
      { s: r`On répartit au hasard $${n}$ animaux entre $${k}$ enclos : chacun va dans l'un des enclos avec la même probabilité, indépendamment des autres. $X$ est le nombre d'animaux dans l'enclos n° 1.`, v: [n, k], l: r`$\mathcal{B}\left(${n}, \dfrac{1}{${k}}\right)$`, q: `chaque animal va dans l'enclos n° 1 avec la probabilité $\\dfrac{1}{${k}}$`, f: r`${n} \times \dfrac{1}{${k}}` }
    ]));
    const E = G.fracAnswer(cas.v[0], cas.v[1]), val0 = cas.v[0] / cas.v[1], dec = Number.isInteger(val0 * 100);
    return exo({
      title: 'Reconnaître une loi pour donner une espérance', skill: 'Identifier la loi d\'une variable dans une situation',
      statement: r`${cas.s}

**Calcule $E(X)$.**

*Écrire un entier, un nombre décimal exact ou une fraction irréductible.*`, answer: dec ? txt(val0) : E, placeholder: 'Un nombre',
      hint1: r`Que compte $X$ : des succès parmi $n$ essais, des essais jusqu'au premier succès, un numéro tiré au hasard ?`, hint2: r`$\mathcal{B}(n, p)$ : $E(X) = np$. $\mathcal{G}(p)$ : $E(X) = \dfrac{1}{p}$. Uniforme sur $1, \dots, n$ : $E(X) = \dfrac{n + 1}{2}$.`,
      solution: r`La loi de $X$ est ${cas.l} : ${cas.q}.

Donc $E(X) = ${cas.f}${cas.f === `${k} - 1` ? '' : ` = ${dec ? nb(val0) : fr(cas.v[0], cas.v[1])}`}$.`
    });
  };
const tirageCumul11 = () => {
    const n = rnd(4, 5), p = n === 5 ? pick([[1, 2, 3, 3, 1], [2, 1, 4, 1, 2], [3, 2, 2, 2, 1], [1, 3, 1, 3, 2], [2, 2, 2, 3, 1], [1, 1, 4, 2, 2]]) : dixiemes11(4), k0 = rnd(1, n - 1), av = total(p.slice(0, k0)), u = (av + rnd(0, p[k0] - 1)) / 10 + 0.05, cum = p.map((_, i) => total(p.slice(0, i + 1)) / 10), s = txt(u).replace(',', '.');
    return exo({
      title: 'Programme : tirer une valeur par cumul', skill: 'Suivre un algorithme de simulation',
      statement: `La liste P contient les probabilités de P(X = 0), P(X = 1), etc. L'argument u est un nombre tiré au hasard entre 0 et 1.${code(['def tirage(P, u):', '    k = 0', '    s = P[0]', '    while u >= s:', '        k = k + 1', '        s = s + P[k]', '    return k'])}**Que renvoie \`tirage([${p.map((x) => `0.${x}`).join(', ')}], ${s})\` ?**`, answer: String(k0), placeholder: 'Un entier',
      hint1: r`Calcule les valeurs successives de s : ce sont des probabilités cumulées.`, hint2: r`La boucle s'arrête dès que s dépasse strictement u, c'est-à-dire $${nb(u)}$.`,
      solution: r`Les cumuls sont $${cum.slice(0, k0 + 1).map(nb).join('$, $')}$. Le premier qui dépasse $${nb(u)}$ est $${nb(cum[k0])}$, obtenu pour $k = ${k0}$.

Le programme renvoie $${k0}$. Il le fait pour tout $u$ entre $${nb(cum[k0 - 1])}$ et $${nb(cum[k0])}$, un intervalle de longueur $${nb(p[k0] / 10)} = P(X = ${k0})$ : c'est pourquoi il simule bien la loi de $X$.`
    });
  };
const covTableau11 = () => {
    const p = [[rnd(0, 4), rnd(0, 4), rnd(0, 4)], [rnd(0, 4), rnd(0, 4), rnd(0, 4)]], s = total(p.flat()); if (s !== 10 || p.flat().filter((x) => !x).length > 1 || !p[1][1] && !p[1][2]) return covTableau11();
    const mx = total(p[1]), my = p[0].map((x, j) => x + p[1][j]), EY = my[1] + 2 * my[2], EXY = p[1][1] + 2 * p[1][2], v = (10 * EXY - mx * EY) / 100, d = (x) => nb(x / 10), terme = [[1, p[1][1]], [2, p[1][2]]].filter((t) => t[1]).map(([c, x]) => r`1 \times ${c} \times ${d(x)}`).join(' + ');
    return exo({
      title: 'Covariance à partir d\'une loi conjointe', skill: 'Exploiter un tableau à double entrée',
      statement: r`Pour un animal choisi au hasard, $X$ vaut $1$ s'il est traité et $0$ sinon ; $Y$ est le nombre de rechutes. La loi conjointe est :

$$\begin{array}{c|ccc} & Y = 0 & Y = 1 & Y = 2 \\ \hline X = 0 & ${p[0].map(d).join(' & ')} \\ X = 1 & ${p[1].map(d).join(' & ')} \end{array}$$

**Calcule $\text{Cov}(X, Y)$.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`Calcule d'abord les lois marginales en additionnant les lignes et les colonnes.`, hint2: r`$\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Dans $E(XY)$, seules les cases avec $X = 1$ et $Y \ge 1$ comptent.`,
      solution: r`• $E(X) = P(X = 1) = ${p[1].filter((x) => x).map(d).join(' + ')} = ${d(mx)}$.
• $P(Y = 1) = ${d(my[1])}$ et $P(Y = 2) = ${d(my[2])}$, donc $E(Y) = ${d(my[1])} + 2 \times ${d(my[2])} = ${d(EY)}$.
• $E(XY) = ${terme} = ${d(EXY)}$.

$\text{Cov}(X, Y) = ${d(EXY)} - ${d(mx)} \times ${d(EY)} = ${nb(v)}$.

${v < 0 ? 'La covariance est négative : les animaux traités ont en moyenne moins de rechutes. Cela ne prouve pas à soi seul que le traitement en est la cause.' : v > 0 ? 'La covariance est positive : les animaux traités ont ici en moyenne plus de rechutes.' : r`La covariance est nulle. Cela ne suffit pas pour dire que $X$ et $Y$ sont indépendantes : il faudrait vérifier chaque case.`}`
    });
  };
const indicatrices11 = (tier) => {
    if (tier === 2) {
      const N = pick([10, 12, 15, 20, 24, 25, 30, 40]), K = rnd(3, N - 4), n = rnd(3, Math.min(8, N - 2));
      return exo({
        title: 'Espérance par somme d\'indicatrices', skill: 'Utiliser la linéarité sans indépendance',
        statement: r`Un troupeau compte $${N}$ animaux, dont $${K}$ sont porteurs d'un virus. On en choisit $${n}$ au hasard, **sans remise**. $X$ est le nombre de porteurs parmi les animaux choisis.

**Calcule $E(X)$.**${IRR}`, answer: qa(n * K, N), placeholder: 'Fraction irréductible',
        hint1: r`Pose $X_i = 1$ si le $i$-ième animal choisi est porteur, et $X_i = 0$ sinon.`, hint2: r`Chaque $X_i$ a la même espérance : le $i$-ième animal a autant de chances d'être n'importe quel animal du troupeau.`,
        solution: r`$X = X_1 + \dots + X_{${n}}$, où $X_i$ vaut $1$ si le $i$-ième animal est porteur.

Pour chaque $i$, $P(X_i = 1) = ${fr(K, N)}$ : par symétrie, le $i$-ième animal choisi est n'importe lequel des $${N}$ avec la même probabilité.

Par linéarité, $E(X) = ${n} \times ${fr(K, N)} = ${fr(n * K, N)}$.

Les $X_i$ ne sont pas indépendantes, et $X$ ne suit pas une loi binomiale. Mais la linéarité de l'espérance n'a pas besoin de l'indépendance.`
      });
    }
    const m = rnd(3, 5), n = m === 5 ? rnd(2, 3) : rnd(2, 4), vide = Math.random() < 0.5, D = m ** (n - 1), a = (m - 1) ** n, ctx = pick([['oiseaux', 'nichoirs', 'nichoir', 'oiseau'], ['larves', 'feuilles', 'feuille', 'larve'], ['escargots', 'pots', 'pot', 'escargot']]), fem = ctx[2] === 'feuille';
    return exo({
      title: 'Espérance par somme d\'indicatrices', skill: 'Utiliser la linéarité sans indépendance',
      statement: r`$${n}$ ${ctx[0]} se posent au hasard sur $${m}$ ${ctx[1]}. Chaque ${ctx[3]} choisit ${fem ? 'une feuille' : `un ${ctx[2]}`} avec la même probabilité, indépendamment des autres. $X$ est le nombre de ${ctx[1]} ${vide ? `qui restent vides` : fem ? 'occupées (au moins une fois)' : 'occupés (au moins une fois)'}.

**Calcule $E(X)$.**${IRR}`, answer: vide ? qa(a, D) : qa(m * D - a, D), placeholder: 'Fraction irréductible',
      hint1: r`Pose $Y_i = 1$ si l'emplacement n° $i$ reste vide, et $Y_i = 0$ sinon.`, hint2: r`$P(Y_i = 1) = \left(${fr(m - 1, m)}\right)^{${n}}$, puis on additionne les espérances.`,
      solution: r`Pour chaque emplacement $i$, on pose $Y_i = 1$ s'il reste vide. Les $${n}$ choix sont indépendants et chacun évite cet emplacement avec la probabilité $${fr(m - 1, m)}$ :

$E(Y_i) = P(Y_i = 1) = \left(${fr(m - 1, m)}\right)^{${n}} = \dfrac{${a}}{${m ** n}}$.

Par linéarité, le nombre moyen d'emplacements vides est $${m} \times \dfrac{${a}}{${m ** n}} = ${fr(a, D)}$.${vide ? '' : r`

Le nombre d'emplacements occupés est $${m}$ moins le nombre d'emplacements vides : $E(X) = ${m} - ${fr(a, D)} = ${fr(m * D - a, D)}$.`}

Les $Y_i$ ne sont pas indépendantes, mais la linéarité n'en a pas besoin.`
    });
  };
const programmeSimule11 = (tier) => {
    const [a, b, c] = [rnd(1, 9), rnd(1, 9), rnd(1, 9)], f = (x) => `0.${x}`, d = (x) => nb(x / 10);
    if (a === b || b === c) return programmeSimule11(tier);
    const cas = pick([
      { l: [`        if random() < ${f(a)} and random() < ${f(b)}:`, '            c = c + 1'], v: a * b / 100, s: r`Les deux appels à random() donnent deux tirages **indépendants**. La condition est vraie avec la probabilité $${d(a)} \times ${d(b)} = ${nb(a * b / 100)}$.` },
      { l: [`        if random() < ${f(a)} or random() < ${f(b)}:`, '            c = c + 1'], v: 1 - (10 - a) * (10 - b) / 100, s: r`La condition est fausse quand les deux tests échouent. Les deux tirages sont **indépendants**, donc cela arrive avec la probabilité $${d(10 - a)} \times ${d(10 - b)} = ${nb((10 - a) * (10 - b) / 100)}$. La condition est vraie avec la probabilité $1 - ${nb((10 - a) * (10 - b) / 100)} = ${nb(1 - (10 - a) * (10 - b) / 100)}$.` },
      { l: ['        u = random()', `        if u > ${f(Math.min(a, b))} and u < ${f(Math.max(a, b))}:`, '            c = c + 1'], v: Math.abs(a - b) / 10, s: r`Un **seul** nombre u est tiré : il doit tomber entre $${d(Math.min(a, b))}$ et $${d(Math.max(a, b))}$. La probabilité est la longueur de cet intervalle : $${d(Math.abs(a - b))}$.` },
      { l: [`        if random() < ${f(a)}:`, `            if random() < ${f(b)}:`, '                c = c + 1', '        else:', `            if random() < ${f(c)}:`, '                c = c + 1'], v: (a * b + (10 - a) * c) / 100, s: r`On reconnaît un arbre : la première branche a la probabilité $${d(a)}$, l'autre $${d(10 - a)}$. D'après la formule des probabilités totales, la probabilité d'augmenter c est $${d(a)} \times ${d(b)} + ${d(10 - a)} \times ${d(c)} = ${nb((a * b + (10 - a) * c) / 100)}$.`, t: 4 }
    ].filter((x) => tier === 4 || !x.t));
    return exo({
      title: 'Programme : de quelle probabilité approche-t-on ?', skill: 'Interpréter une simulation',
      statement: `On étudie ce programme.${code(['from random import random', 'def frequence(n):', '    c = 0', '    for i in range(n):'].concat(cas.l, ['    return c / n']))}Quand n est très grand, \`frequence(n)\` est proche d'un nombre fixe. **Lequel ?**${DEC}`, answer: txt(cas.v), placeholder: 'Un nombre décimal',
      hint1: 'Que compte la variable c ? Cherche la probabilité qu\'elle augmente à un tour de boucle.', hint2: 'random() donne un nombre au hasard entre 0 et 1 : le test random() < p est vrai avec la probabilité p. Deux appels donnent deux tirages indépendants.',
      solution: r`Le programme renvoie la fréquence des tours où c augmente. Quand n est grand, cette fréquence est proche de la probabilité de cet événement (loi des grands nombres).

${cas.s}`
    });
  };
const rapportPoisson11 = () => {
    const k = rnd(1, 5), n = rnd(1, 9), d = rnd(1, 4), L0 = (k + 1) * n / d, inv = Math.random() < 0.5, ctx = pick(['d\'appels reçus en une heure par une clinique', 'de tiques trouvées sur un chien', 'de cas signalés en une semaine', 'de mutations dans un fragment d\'ADN']);
    if (L0 > 12 || L0 < 0.5 || n === d || !Number.isInteger(L0 * 2) || pgcd11(n, d) > 1) return rapportPoisson11();
    const A = inv ? k + 1 : k, B = inv ? k : k + 1, c = inv ? [d, n] : [n, d], rap = c[1] === 1 ? (c[0] === 1 ? '' : `${c[0]}\\,`) : `${fr(...c)}\\,`;
    return exo({
      title: 'Retrouver le paramètre d\'une loi de Poisson', skill: 'Former le quotient de deux probabilités',
      statement: r`Le nombre $X$ ${ctx} suit une loi de Poisson de paramètre $\lambda > 0$. On observe que $P(X = ${B}) = ${rap}P(X = ${A})$.

**Calcule $\lambda$.**

*Écrire un entier ou un nombre décimal exact.*`, answer: txt(L0), placeholder: 'Un nombre',
      hint1: r`Écris les deux probabilités, puis leur quotient : beaucoup de facteurs se simplifient.`, hint2: r`$P(X = k) = e^{-\lambda}\dfrac{\lambda^k}{k!}$, donc $\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \dfrac{\lambda}{${k + 1}}$.`,
      solution: r`$\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \dfrac{\lambda^{${k + 1}}}{${k + 1}!} \times \dfrac{${k}!}{\lambda^{${k}}} = \dfrac{\lambda}{${k + 1}}$.

L'énoncé donne $\dfrac{P(X = ${k + 1})}{P(X = ${k})} = ${fr(n, d)}$, donc $\lambda = ${k + 1} \times ${fr(n, d)} = ${nb(L0)}$.

On peut diviser car $P(X = ${k}) \neq 0$. En moyenne, on observe donc $${nb(L0)}$ ${ctx.replace(/^(d'|de )/, '')}.`
    });
  };
const pgcd11 = (a, b) => (b ? pgcd11(b, a % b) : a);
const maxUniforme11 = () => {
    const N = rnd(4, 9), k = N > 6 ? 2 : rnd(2, 3), m = rnd(2, N - 1), mn = Math.random() < 0.35, a = mn ? N - m + 1 : m, num0 = a ** k - (a - 1) ** k, F = (x) => r`\left(${fr(x, N)}\right)^{${k}}`;
    return exo({
      title: 'Plus grand numéro tiré', skill: 'Passer par P(M ≤ m)',
      statement: r`Un sac contient $${N}$ bagues d'oiseaux numérotées de $1$ à $${N}$. On tire $${k}$ fois une bague, **avec remise**. $M$ est le plus ${mn ? 'petit' : 'grand'} des ${k === 2 ? 'deux' : 'trois'} numéros obtenus.

**Calcule $P(M = ${m})$.**${IRR}`, answer: qa(num0, N ** k), placeholder: 'Fraction irréductible',
      hint1: mn ? r`Calcule d'abord $P(M \ge ${m})$ : tous les numéros sont supérieurs ou égaux à $${m}$.` : r`Calcule d'abord $P(M \le ${m})$ : tous les numéros sont inférieurs ou égaux à $${m}$.`, hint2: mn ? r`$P(M = ${m}) = P(M \ge ${m}) - P(M \ge ${m + 1})$.` : r`$P(M = ${m}) = P(M \le ${m}) - P(M \le ${m - 1})$.`,
      solution: r`Le plus ${mn ? 'petit' : 'grand'} numéro est ${mn ? 'supérieur' : 'inférieur'} ou égal à $${m}$ quand **tous** les numéros le sont. Les tirages sont indépendants :

$P(M ${mn ? r`\ge` : r`\le`} ${m}) = ${F(a)} = \dfrac{${a ** k}}{${N ** k}}$ et $P(M ${mn ? r`\ge ${m + 1}` : r`\le ${m - 1}`}) = ${F(a - 1)} = \dfrac{${(a - 1) ** k}}{${N ** k}}$.

Par différence, $P(M = ${m}) = \dfrac{${a ** k} - ${(a - 1) ** k}}{${N ** k}} = ${fr(num0, N ** k)}$.`
    });
  };
const extinction11 = (tier) => {
    const a = rnd(1, 5), b = rnd(1, 5), c = 10 - a - b, d = (x) => nb(x / 10); if (c < 1) return extinction11(tier);
    const q = tier === 3 ? 0 : 1, v = q === 0 ? (100 * a + 10 * a * b + a * a * c) / 1000 : (b * b * 10 + 2 * a * b * c) / 1000;
    return exo({
      title: 'Descendance sur deux générations', skill: 'Conditionner par la première génération',
      statement: r`Une bactérie laisse $0$, $1$ ou $2$ descendantes, avec les probabilités $${d(a)}$, $${d(b)}$ et $${d(c)}$, puis disparaît. Chaque descendante fait de même, indépendamment des autres. On part d'une seule bactérie.

$Z_2$ est le nombre de bactéries à la deuxième génération. **Calcule $P(Z_2 = ${q})$.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`Distingue les cas selon le nombre $Z_1$ de bactéries à la première génération.`, hint2: q === 0 ? r`Si $Z_1 = 2$, les **deux** bactéries doivent ne laisser aucune descendante.` : r`Si $Z_1 = 2$, l'une des deux laisse une descendante et l'autre aucune : il y a deux façons.`,
      solution: q === 0 ? r`Les événements $(Z_1 = 0)$, $(Z_1 = 1)$ et $(Z_1 = 2)$ forment un système complet.

• $Z_1 = 0$ (probabilité $${d(a)}$) : $Z_2 = 0$ à coup sûr.
• $Z_1 = 1$ (probabilité $${d(b)}$) : $Z_2 = 0$ avec la probabilité $${d(a)}$.
• $Z_1 = 2$ (probabilité $${d(c)}$) : il faut que les deux lignées s'arrêtent, soit $${d(a)}^2 = ${nb(a * a / 100)}$.

$P(Z_2 = 0) = ${d(a)} + ${d(b)} \times ${d(a)} + ${d(c)} \times ${nb(a * a / 100)} = ${nb(v)}$.` : r`Les événements $(Z_1 = 0)$, $(Z_1 = 1)$ et $(Z_1 = 2)$ forment un système complet.

• $Z_1 = 0$ : $Z_2 = 1$ est impossible.
• $Z_1 = 1$ (probabilité $${d(b)}$) : $Z_2 = 1$ avec la probabilité $${d(b)}$.
• $Z_1 = 2$ (probabilité $${d(c)}$) : une lignée donne $1$ et l'autre $0$, dans un ordre ou dans l'autre, soit $2 \times ${d(a)} \times ${d(b)} = ${nb(2 * a * b / 100)}$.

$P(Z_2 = 1) = ${d(b)} \times ${d(b)} + ${d(c)} \times ${nb(2 * a * b / 100)} = ${nb(v)}$.`
    });
  };
const porteurs11 = (tier) => {
    if (tier === 3) {
      const k = rnd(3, 40);
      return exo({
        title: 'Porteurs sains d\'un gène récessif', skill: 'Calculer une probabilité conditionnelle en génétique',
        statement: r`Dans une population, chaque animal reçoit deux allèles, choisis au hasard et indépendamment. Chacun est l'allèle récessif $a$ avec la probabilité $\dfrac{1}{${k}}$, et l'allèle $A$ sinon. Seuls les animaux $aa$ sont malades.

Un animal n'est pas malade. **Quelle est la probabilité qu'il soit porteur de l'allèle $a$ ?**${IRR}`, answer: qa(2, k + 1), placeholder: 'Fraction irréductible',
        hint1: r`Calcule $P(Aa)$ et $P(aa)$. Attention : $Aa$ peut s'obtenir de deux façons.`, hint2: r`On cherche $\dfrac{P(Aa)}{1 - P(aa)}$.`,
        solution: r`$P(aa) = \left(${fr(1, k)}\right)^2 = ${fr(1, k * k)}$ et $P(Aa) = 2 \times ${fr(1, k)} \times ${fr(k - 1, k)} = \dfrac{${2 * (k - 1)}}{${k * k}}$.

Un animal $Aa$ n'est pas malade, donc :

$P_{\text{sain}}(Aa) = \dfrac{P(Aa)}{1 - P(aa)} = \dfrac{${2 * (k - 1)}}{${k * k - 1}} = ${fr(2, k + 1)}$.

La maladie touche un animal sur $${k * k}$ seulement, mais l'allèle est présent chez bien plus d'animaux sains.`
      });
    }
    const frere = Math.random() < 0.5, aa = Math.random() < 0.5, n = rnd(1, aa ? 5 : 3), pr = frere ? [2, 3] : [1, 2], x = aa ? [1, 2] : [3, 4], P = pr[0] * x[0] ** n, S = P + (pr[1] - pr[0]) * x[1] ** n;
    return exo({
      title: 'Porteurs sains d\'un gène récessif', skill: 'Réviser une probabilité après une observation',
      statement: r`Une maladie n'atteint que les chiens $aa$. Un chien sain est $AA$ ou $Aa$. ${frere ? r`Ses deux parents sont $Aa$ : on a donc $P(Aa) = \dfrac{2}{3}$ au départ.` : r`D'après son ascendance, $P(Aa) = \dfrac{1}{2}$ au départ.`}

On le croise avec une chienne ${aa ? 'malade ($aa$)' : 'porteuse ($Aa$)'}. ${n === 1 ? 'Leur unique petit est sain' : `Leurs $${n}$ petits sont tous sains`}. **Quelle est maintenant la probabilité que ce chien soit $Aa$ ?**${IRR}`, answer: qa(P, S), placeholder: 'Fraction irréductible',
      hint1: r`Si le chien est $AA$, tous ses petits sont sains. S'il est $Aa$, avec quelle probabilité un petit est-il sain ?`, hint2: r`Chaque petit reçoit un allèle de chaque parent. Si le chien est $Aa$, un petit est sain avec la probabilité $${fr(...x)}$. Utilise ensuite la formule de Bayes.`,
      solution: r`On note $E$ : « ${n === 1 ? 'le petit est sain' : `les $${n}$ petits sont sains`} ».

• Si le chien est $AA$, $P_{AA}(E) = 1$.
• Si le chien est $Aa$, chaque petit est sain avec la probabilité $${fr(...x)}$, donc $P_{Aa}(E) = ${n === 1 ? fr(...x) : r`\left(${fr(...x)}\right)^{${n}} = ${fr(x[0] ** n, x[1] ** n)}`}$.

D'après la formule de Bayes :

$P_E(Aa) = \dfrac{${fr(...pr)} \times ${fr(x[0] ** n, x[1] ** n)}}{${fr(...pr)} \times ${fr(x[0] ** n, x[1] ** n)} + ${fr(pr[1] - pr[0], pr[1])}} = ${fr(P, S)}$.

**Contrôle.** La probabilité a baissé par rapport à $${fr(...pr)}$ : chaque petit sain est un indice en faveur de $AA$, sans jamais être une preuve.`
    });
  };
const modeBinomiale11 = () => {
    const n = rnd(7, 30), p = pick([1, 2, 3, 4, 6, 7, 8, 9]), t = (n + 1) * p; if (t % 10 === 0) return modeBinomiale11();
    const v = Math.floor(t / 10), d = nb(p / 10), q = nb(1 - p / 10);
    return exo({
      title: 'Valeur la plus probable d\'une loi binomiale', skill: 'Étudier le quotient de deux probabilités successives',
      statement: r`Chaque graine germe avec la probabilité $${d}$, indépendamment des autres. On en sème $${n}$, et $X$ est le nombre de graines qui germent.

**Quelle est la valeur de $k$ pour laquelle $P(X = k)$ est la plus grande ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Compare $P(X = k)$ et $P(X = k - 1)$ en formant leur quotient.`, hint2: r`$\dfrac{P(X = k)}{P(X = k - 1)} = \dfrac{(n - k + 1)p}{k(1 - p)}$. Pour quels $k$ ce quotient dépasse-t-il $1$ ?`,
      solution: r`$X \sim \mathcal{B}(${n}, ${d})$. Pour $1 \le k \le ${n}$ :

$\dfrac{P(X = k)}{P(X = k - 1)} = \dfrac{(${n + 1} - k) \times ${d}}{k \times ${q}}$.

Ce quotient est supérieur à $1$ quand $${d} \times (${n + 1} - k) > ${q}\,k$, soit $${d} \times ${n + 1} > k$, donc $k < ${nb(t / 10)}$.

Les probabilités augmentent jusqu'à $k = ${v}$, puis diminuent : la valeur la plus probable est $${v}$. Elle est proche de $E(X) = ${nb(n * p / 10)}$.`
    });
  };
const VRAI11 = [
    [r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline B$ le sont aussi.`, r`$P(A \cap \overline B) = P(A) - P(A)P(B) = P(A)P(\overline B)$.`],
    [r`Pour toutes variables $X$ et $Y$ qui ont une espérance, $E(X + Y) = E(X) + E(Y)$.`, r`La linéarité ne demande pas l'indépendance.`],
    [r`Si $V(X) = 0$, alors $X$ est constante avec une probabilité égale à $1$.`, r`$E((X - m)^2) = 0$ avec des termes positifs : seules les valeurs égales à $m$ ont une probabilité non nulle.`],
    [r`Si $X \sim \mathcal{B}(n, p)$, alors $n - X \sim \mathcal{B}(n, 1 - p)$.`, r`$n - X$ compte les échecs parmi les mêmes $n$ essais.`],
    [r`Si $X$ et $Y$ sont indépendantes, alors $V(X - Y) = V(X) + V(Y)$.`, r`$V(-Y) = V(Y)$ : les variances s'ajoutent toujours.`],
    [r`La somme de deux variables de Poisson indépendantes, de paramètres $\lambda$ et $\mu$, suit une loi de Poisson de paramètre $\lambda + \mu$.`, r`C'est un résultat du cours, qui se démontre avec la formule du binôme.`]
  ];
const FAUX11 = [
    [r`Deux événements incompatibles, de probabilités non nulles, sont indépendants.`, r`$P(A \cap B) = 0$, alors que $P(A)P(B) > 0$.`],
    [r`Si $\text{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, r`Pour $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$, la covariance est nulle, mais $Y$ dépend de $X$.`],
    [r`Pour tous événements de probabilité non nulle, $P_A(B) = P_B(A)$.`, r`Les deux ont le même numérateur, mais on divise par $P(A)$ ou par $P(B)$.`],
    [r`Si $X$ a une espérance non nulle, alors $E\left(\dfrac{1}{X}\right) = \dfrac{1}{E(X)}$.`, r`Pour $X$ qui vaut $1$ ou $2$ avec la probabilité $\dfrac{1}{2}$, on trouve $\dfrac{3}{4}$ et $\dfrac{2}{3}$.`],
    [r`Dans un groupe de $30$ animaux, dont $12$ porteurs, on en choisit $10$ au hasard **sans remise**. Le nombre de porteurs choisis suit une loi binomiale.`, r`Les tirages ne sont pas indépendants : il faudrait une remise.`],
    [r`Si $X$ et $Y$ suivent la loi $\mathcal{B}(n, p)$, alors $X + Y$ suit toujours la loi $\mathcal{B}(2n, p)$.`, r`Il faut l'indépendance. Avec $Y = X$, on obtient $2X$, qui ne prend que des valeurs paires.`]
  ];
const juger11 = () => juger({
    titre: 'Probabilités : juger des affirmations', competence: 'Vérifier les hypothèses d\'un résultat de probabilités', sujet: r`$A$ et $B$ sont des événements, $X$ et $Y$ des variables aléatoires discrètes qui ont une variance.`,
    vrais: VRAI11, faux: FAUX11, indice: 'Pour chaque affirmation, cherche l\'hypothèse qui manque peut-être : indépendance, remise.', indice2: r`Teste avec un cas extrême : $Y = X$, ou une variable qui ne prend que deux valeurs.`
  });
const ordre11 = () => pick([
    () => preuve({
      titre: 'de Markov à Bienaymé-Tchebychev', sujet: r`$X$ a pour espérance $m$ et pour variance $V(X)$. On admet l'inégalité de Markov, et on veut démontrer que $P(|X - m| \ge \varepsilon) \le \dfrac{V(X)}{\varepsilon^2}$ pour tout $\varepsilon > 0$.`,
      etapes: [
        r`On pose $Y = (X - m)^2$. Cette variable est positive.`,
        r`L'espérance de $Y$ est, par définition, $V(X)$ : elle existe, et on peut appliquer à $Y$ l'inégalité de Markov.`,
        r`Avec le seuil $\varepsilon^2 > 0$, cette inégalité s'écrit $P(Y \ge \varepsilon^2) \le \dfrac{V(X)}{\varepsilon^2}$.`,
        r`Enfin, $(Y \ge \varepsilon^2)$ et $(|X - m| \ge \varepsilon)$ sont le même événement : on obtient l'inégalité voulue.`
      ],
      retenir: r`Une inégalité sur les carrés donne une inégalité sur les écarts à la moyenne.`
    }),
    () => preuve({
      titre: 'la formule de König-Huygens', sujet: r`$X$ est une variable qui a une variance. On note $m = E(X)$ et on veut démontrer que $V(X) = E(X^2) - m^2$.`,
      etapes: [
        r`On part de la définition : $V(X) = E\left((X - m)^2\right)$.`,
        r`On développe le carré : $V(X) = E(X^2 - 2mX + m^2)$.`,
        r`Par linéarité, et comme $m$ est une constante, $V(X) = E(X^2) - 2mE(X) + m^2$.`,
        r`On remplace $E(X)$ par $m$ : $V(X) = E(X^2) - 2m^2 + m^2$.`,
        r`Il reste $V(X) = E(X^2) - m^2$.`
      ],
      retenir: r`L'espérance $m$ est un nombre : on peut le sortir de l'espérance.`
    }),
    () => preuve({
      titre: 'l\'espérance d\'une loi de Poisson', sujet: r`$X$ suit la loi $\mathcal{P}(\lambda)$. On veut démontrer que $E(X) = \lambda$. La convergence de la série est admise.`,
      etapes: [
        r`Par définition, $E(X) = \sum_{k=0}^{+\infty} k\,e^{-\lambda}\dfrac{\lambda^k}{k!}$.`,
        r`Le terme $k = 0$ est nul : on peut commencer cette somme à $k = 1$.`,
        r`Pour $k \ge 1$, $\dfrac{k}{k!} = \dfrac{1}{(k-1)!}$, donc $E(X) = \lambda e^{-\lambda}\sum_{k=1}^{+\infty}\dfrac{\lambda^{k-1}}{(k-1)!}$.`,
        r`On pose $j = k - 1$ dans cette dernière somme, qui devient $\sum_{j=0}^{+\infty}\dfrac{\lambda^j}{j!}$.`,
        r`On reconnaît la série de l'exponentielle, de somme $e^{\lambda}$. Donc $E(X) = \lambda e^{-\lambda}e^{\lambda} = \lambda$.`
      ],
      retenir: r`On simplifie $k$ avec $k!$, puis on change d'indice pour retrouver une série connue.`
    }),
    () => preuve({
      titre: 'la loi géométrique n\'a pas de mémoire', sujet: r`$X$ suit la loi $\mathcal{G}(p)$, avec $0 < p < 1$ et $q = 1 - p$. On veut démontrer que $P_{(X > n)}(X > n + k) = P(X > k)$ pour tous entiers naturels $n$ et $k$.`,
      etapes: [
        r`L'événement $(X > j)$ signifie que les $j$ premiers essais échouent, donc $P(X > j) = q^j$ pour tout $j \ge 0$.`,
        r`Par définition, $P_{(X > n)}(X > n + k) = \dfrac{P\left((X > n + k) \cap (X > n)\right)}{P(X > n)}$.`,
        r`Au numérateur de ce quotient, l'intersection se simplifie : $(X > n + k)$ entraîne $(X > n)$. Il reste $P(X > n + k)$.`,
        r`Avec la formule de la première étape, on obtient $\dfrac{q^{n + k}}{q^n} = q^k$.`,
        r`Or $q^k = P(X > k)$ : l'égalité est démontrée.`
      ],
      retenir: r`On calcule d'abord $P(X > j)$. Une intersection d'événements emboîtés est égale au plus petit des deux.`
    })
  ])();
const erreurBayes11 = () => {
    const a = pick([1, 2, 4, 5, 10, 20]), s = pick([80, 90, 95, 98]), f = pick([2, 5, 10, 20]), d = (x) => nb(x / 100), h = (x) => nb(G.roundNum(x / 10000, 6)), A = a * s, B = (100 - a) * f, S = A + B, faux = pick([1, 2, 3, 4]);
    const a1 = faux === 1 ? s * 100 : A, b1 = faux === 2 ? pick([f * 100, a * f]) : B, t = faux === 3 ? Math.abs(a1 - b1) : a1 + b1, num1 = faux === 4 ? b1 : a1, res = num1 / t; if (t <= 0 || t > 10000 || a1 === b1 || (faux === 4 && Math.abs(num1 - A) < 200)) return erreurBayes11();
    const ar = (x) => nb(Math.round(x * 100) / 100);
    if (ar(res) === ar(A / S) || res > 1) return erreurBayes11();
    return G._errorQuestion({
      sujet: 'un test de dépistage', competence: 'Contrôler une application de la formule de Bayes',
      intro: r`Une maladie touche $${a}\,\%$ d'un cheptel. Le test est positif chez $${s}\,\%$ des animaux malades et chez $${f}\,\%$ des animaux sains. On note $M$ : « l'animal est malade » et $T$ : « le test est positif ». Un étudiant calcule $P_T(M)$.`,
      lignes: [r`$P(M \cap T) = ${h(a1)}$`, r`$P(\overline M \cap T) = ${h(b1)}$`, r`$P(T) = ${h(t)}$`, r`$P_T(M) \approx ${ar(res)}$ (arrondi au centième)`],
      fausse: faux, pourquoi: { 1: r`$${h(a1)}$ est $P_M(T)$. Il faut multiplier par $P(M)$ : $${d(a)} \times ${d(s)} = ${h(A)}$.`, 2: b1 === f * 100 ? r`$${h(b1)}$ est $P_{\overline M}(T)$. Il faut multiplier par $P(\overline M) = ${d(100 - a)}$ : on trouve $${h(B)}$.` : r`Il faut multiplier par la probabilité d'être **sain** : $${d(100 - a)} \times ${d(f)} = ${h(B)}$.`, 3: r`D'après la formule des probabilités totales, on **additionne** : $${h(A)} + ${h(B)} = ${h(S)}$.`, 4: r`Le numérateur doit être $P(M \cap T)$, et non $P(\overline M \cap T)$ : ce résultat est la probabilité d'être sain sachant que le test est positif.` }[faux],
      correction: r`$P(M \cap T) = ${h(A)}$, $P(\overline M \cap T) = ${h(B)}$, $P(T) = ${h(S)}$, donc $P_T(M) = \dfrac{${h(A)}}{${h(S)}} \approx ${ar(A / S)}$.`,
      indice: r`Fais un arbre, ou imagine un cheptel de $10\,000$ animaux et compte.`, indice2: r`$P_T(M) = \dfrac{P(M)P_M(T)}{P(M)P_M(T) + P(\overline M)P_{\overline M}(T)}$.`
    }, 'veto-11', 3);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-11'(tier) {
      return tire(tier, { 1: [repartition11, reunion11, transfert11, reconnaitre11], 2: [repartition11, reconnaitre11, tirageCumul11, covTableau11, indicatrices11, juger11], 3: [programmeSimule11, rapportPoisson11, maxUniforme11, extinction11, porteurs11, juger11, ordre11, erreurBayes11], 4: [porteurs11, indicatrices11, modeBinomiale11, extinction11, programmeSimule11, ordre11] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-11"] = "7f5dd9";
