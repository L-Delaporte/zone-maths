// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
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
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const parF = (a, b = 1) => (a * b < 0 ? r`\left(${fr(a, b)}\right)` : fr(a, b));
const vir = (x) => String(+x.toFixed(6)).replace('.', ',');
const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
    });
  };
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
      statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
      options: b.h, hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
    });
  };
const refuter = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Choisir un contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
      statement: `Un étudiant affirme : « ${b.a} »\n\nC'est faux. **Quel exemple le prouve ?**`,
      options: b.o, hint1: indice, hint2: indice2, solution: `Le contre-exemple est : ${b.o[0]}\n\n${b.p}`
    });
  };
const critique = (o) => exo(Object.assign({
    title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
    statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
    hint1: o.indice, hint2: o.indice2,
    solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
  }, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const prevoir = (o) => exo({
    title: `Prévoir une erreur d'élève : ${o.titre}`, skill: 'Comprendre une procédure d\'élève',
    statement: `${o.contexte}\n\n${o.copies.map((c) => `• ${c}`).join('\n\n')}\n\nIl fait toujours la même erreur. **${o.demande}**${o.note ? `\n\n*${o.note}*` : ''}`,
    answer: o.answer, placeholder: o.placeholder || 'Ce que l\'élève écrirait',
    hint1: 'Refaire les calculs de l\'élève pour trouver la règle qu\'il applique, au lieu de chercher tout de suite le bon résultat.', hint2: o.indice,
    solution: `**La règle de l'élève.** ${o.regle}\n\n**Ce qu'il répondrait.** ${o.calcul}\n\n**Le bon résultat.** ${o.juste}\n\n**Pour l'aider.** ${o.aide}`
  });
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const conjointe = () => {
    const D = pick([10, 20]), xs = [0, 1], ys = pick([[0, 1, 2], [-1, 0, 1], [0, 1, 3]]); let n;
    do n = xs.map(() => ys.map(() => rnd(1, D === 10 ? 3 : 6))); while (n.flat().reduce((a, b) => a + b) !== D);
    const S = (f) => xs.reduce((s, x, i) => s + ys.reduce((t, y, j) => t + f(x, y) * n[i][j], 0), 0);
    const tab = r`\begin{array}{c|ccc} X \backslash Y & ${ys.join(' & ')} \\ \hline ${xs.map((x, i) => `${x} & ${n[i].map((k) => nb(k / D)).join(' & ')}`).join(r` \\ `)} \end{array}`;
    return { D, xs, ys, n, tab, ex: S((x) => x), ey: S((x, y) => y), exy: S((x, y) => x * y), ey2: S((x, y) => y * y) };
  };
const probVarSomme = () => {
    const vx = rnd(2, 9), vy = rnd(2, 9), m = Math.floor(Math.sqrt(vx * vy)), c = rnd(-m, m, [0]), a = rnd(1, 3), b = rnd(-3, 3, [0]), v = a * a * vx + b * b * vy + 2 * a * b * c;
    return exo({
      title: 'Variance d\'une combinaison de deux variables', skill: 'Ne pas oublier la covariance',
      statement: r`Deux variables aléatoires vérifient $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\mathrm{Cov}(X, Y) = ${c}$.

**Calculer $V(${lin([[a, 'X'], [b, 'Y']])})$.**`,
      answer: String(v), placeholder: 'Un entier',
      hint1: 'Les deux variables ne sont pas indépendantes : leur covariance n\'est pas nulle.', hint2: r`$V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\,\mathrm{Cov}(X, Y)$.`,
      solution: r`La variance se développe comme un carré : $V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\,\mathrm{Cov}(X, Y)$, ici avec $a = ${a}$ et $b = ${b}$.

$V(${lin([[a, 'X'], [b, 'Y']])}) = ${a * a} \times ${vx} + ${b * b} \times ${vy} + 2 \times ${a} \times ${par(b)} \times ${par(c)} = ${a * a * vx} + ${b * b * vy} ${pm(2 * a * b * c)} = ${v}$.`
    });
  };
const probTransfert = () => {
    const xs = pick([[-2, -1, 0, 1], [-1, 0, 1, 2], [-3, -1, 1, 2], [-2, 0, 1, 3]]); let n; do n = xs.map(() => rnd(1, 4)); while (n.reduce((a, b) => a + b) !== 10);
    const k = pick([['X^2', (x) => x * x], ['(X - 1)^2', (x) => (x - 1) ** 2], ['|X|', (x) => Math.abs(x)], ['X^3', (x) => x ** 3]]), e = xs.reduce((s, x, i) => s + k[1](x) * n[i], 0) / 10;
    return exo({
      title: 'Espérance d\'une fonction de X', skill: 'Appliquer le théorème de transfert',
      statement: r`La loi de $X$ est donnée par le tableau :
$$\begin{array}{c|cccc} x & ${xs.join(' & ')} \\ \hline P(X = x) & ${n.map((i) => nb(i / 10)).join(' & ')} \end{array}$$

**Calculer $E(${k[0]})$.**`,
      answer: vir(e), placeholder: 'Un nombre décimal',
      hint1: r`Il n'est pas nécessaire de chercher la loi de $${k[0]}$.`, hint2: r`Théorème de transfert : $E(g(X)) = \sum_x g(x)\,P(X = x)$.`,
      solution: r`Par le théorème de transfert : $E(${k[0]}) = ${xs.map((x, i) => (!k[1](x) ? '' : r`${nb(k[1](x)).replace(/^(-.*)$/, '($1)')} \times ${nb(n[i] / 10)}`)).filter(Boolean).join(' + ')} = ${nb(e)}$.

Attention : $E(${k[0]})$ n'est pas l'image de $E(X)$ par la même fonction. Ici $E(X) = ${nb(xs.reduce((s, x, i) => s + x * n[i], 0) / 10)}$.`
    });
  };
const probCase = () => {
    const a = rnd(1, 9), b = rnd(1, 9), w = rnd(0, 3), P = [[a * b, a * (10 - b)], [(10 - a) * b, (10 - a) * (10 - b)]], [i, j] = [w >> 1, w & 1], n = P[i][j];
    return exo({
      title: 'Loi conjointe de deux variables indépendantes', skill: 'Utiliser l\'indépendance pour remplir une loi conjointe',
      statement: r`$X$ et $Y$ sont **indépendantes** et prennent les valeurs $0$ et $1$. On sait que $P(X = 0) = ${nb(a / 10)}$ et $P(Y = 0) = ${nb(b / 10)}$.

**Calculer $P(X = ${i} \text{ et } Y = ${j})$.**`,
      answer: vir(n / 100), placeholder: 'Un nombre décimal',
      hint1: r`Commencer par les probabilités $P(X = ${i})$ et $P(Y = ${j})$.`, hint2: r`Deux variables sont indépendantes si $P(X = x \text{ et } Y = y) = P(X = x)\,P(Y = y)$ pour **tous** les couples $(x, y)$.`,
      solution: r`$P(X = ${i}) = ${nb((i ? 10 - a : a) / 10)}$ et $P(Y = ${j}) = ${nb((j ? 10 - b : b) / 10)}$.

Les variables sont indépendantes, donc on multiplie : $${nb((i ? 10 - a : a) / 10)} \times ${nb((j ? 10 - b : b) / 10)} = ${nb(n / 100)}$.`
    });
  };
const probCov = () => {
    const t = conjointe(), c = t.exy * t.D - t.ex * t.ey;
    return exo({
      title: 'Covariance calculée avec une loi conjointe', skill: 'Calculer une covariance',
      statement: r`La loi du couple $(X, Y)$ est donnée par le tableau des $P(X = x \text{ et } Y = y)$ :
$$${t.tab}$$

**Calculer $\mathrm{Cov}(X, Y)$.**

*Valeur exacte, décimale ou fraction.*`,
      answer: vir(c / t.D / t.D), placeholder: 'Un nombre',
      hint1: r`Calculer d'abord $E(X)$, $E(Y)$ et $E(XY)$.`, hint2: r`$\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Pour $E(XY)$, seules les cases où $x$ et $y$ sont non nuls comptent.`,
      solution: r`Les sommes des lignes et des colonnes donnent les lois de $X$ et de $Y$ : $E(X) = ${nb(t.ex / t.D)}$ et $E(Y) = ${nb(t.ey / t.D)}$.

Dans $E(XY)$, seule la ligne $X = 1$ compte : $E(XY) = ${t.ys.map((y, j) => [y, j]).filter(([y]) => y).map(([y, j]) => r`${par(y)} \times ${nb(t.n[1][j] / t.D)}`).join(' + ')} = ${nb(t.exy / t.D)}$.

$\mathrm{Cov}(X, Y) = ${nb(t.exy / t.D)} - ${nb(t.ex / t.D)} \times ${par(t.ey / t.D)} = ${nb(c / t.D / t.D)}$.${c ? ' Cette covariance n\'est pas nulle : $X$ et $Y$ ne sont pas indépendantes.' : ' Cela ne suffit pas pour dire que $X$ et $Y$ sont indépendantes.'}`
    });
  };
const probEleve = () => {
    const va = [rnd(2, 5), rnd(6, 9)], a = rnd(2, 5), b = rnd(1, 9), a2 = rnd(2, 6, [a]), b2 = rnd(1, 9, [b]), v = rnd(2, 9);
    const e = (a0, b0, v0) => a0 * v0 + b0;
    if (b === a || b === a * a || e(a2, b2, v) === a2 * a2 * v || va.some((x) => e(a, b, x) === a * a * x)) return probEleve();
    return prevoir({
      titre: 'variance de aX + b', contexte: 'Voici deux réponses d\'un étudiant.',
      copies: [r`$V(X) = ${va[0]}$, donc $V(${a}X + ${b}) = ${e(a, b, va[0])}$`, r`$V(X) = ${va[1]}$, donc $V(${a}X + ${b}) = ${e(a, b, va[1])}$`],
      demande: r`Que répondrait-il pour $V(${a2}X + ${b2})$, avec $V(X) = ${v}$ ?`, answer: String(e(a2, b2, v)), placeholder: 'Un entier',
      indice: r`Comparer $${e(a, b, va[0])}$ à $${a} \times ${va[0]}$.`,
      regle: r`Il calcule $aV(X) + b$ : $${a} \times ${va[0]} + ${b} = ${e(a, b, va[0])}$ et $${a} \times ${va[1]} + ${b} = ${e(a, b, va[1])}$. Il applique à la variance la formule de l'espérance.`,
      calcul: r`$${a2} \times ${v} + ${b2} = ${e(a2, b2, v)}$.`, juste: r`$V(aX + b) = a^2V(X)$ : ici $${a2}^2 \times ${v} = ${a2 * a2 * v}$.`,
      aide: r`Lui faire décrire l'effet d'une translation sur la dispersion : ajouter $b$ déplace toutes les valeurs, sans changer les écarts à la moyenne.`
    });
  };
const probTirage = () => {
    const N = rnd(4, 12), K = rnd(2, N - 2), a = -K * (N - K), b = N * N * (N - 1);
    return exo({
      title: 'Covariance de deux tirages sans remise', skill: 'Étudier deux variables dépendantes',
      statement: r`Une urne contient $${N}$ boules, dont $${K}$ blanches. On tire deux boules successivement, **sans remise**. On note $X_i = 1$ si la $i$-ième boule est blanche, et $X_i = 0$ sinon.

**Calculer $\mathrm{Cov}(X_1, X_2)$.**

*Fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Une fraction',
      hint1: r`$X_1X_2$ vaut $1$ si les deux boules sont blanches, et $0$ sinon.`, hint2: r`$X_1$ et $X_2$ suivent la même loi de Bernoulli : par symétrie, la deuxième boule tirée a autant de chances que la première d'être blanche.`,
      solution: r`Par symétrie, $P(X_1 = 1) = P(X_2 = 1) = \frac{${K}}{${N}}$, donc $E(X_1)E(X_2) = \left(\frac{${K}}{${N}}\right)^2$.

$E(X_1X_2) = P(X_1 = 1 \text{ et } X_2 = 1) = \frac{${K}}{${N}} \times \frac{${K - 1}}{${N - 1}}$.

$\mathrm{Cov}(X_1, X_2) = \frac{${K * (K - 1)}}{${N * (N - 1)}} - \frac{${K * K}}{${N * N}} = ${fr(a, b)}$.

Elle est négative : tirer une boule blanche rend moins probable d'en tirer une autre.`
    });
  };
const probCritique = (juste) => {
    const N = rnd(5, 12), K = rnd(2, N - 2), bad = juste === true ? 3 : rnd(1, 3), q = N - K, p = `${fr(K, N)}`, va = [2 * K * q, N * N], vv = [2 * K * q * (N - 2), N * N * (N - 1)];
    return critique({
      titre: 'nombre de succès sans remise', enonce: r`Une urne contient $${N}$ boules, dont $${K}$ blanches. On en tire deux successivement, sans remise. On note $S$ le nombre de boules blanches obtenues. Calculer $E(S)$ et $V(S)$.`,
      etapes: [bad === 1 ? r`On pose $X_i = 1$ si la $i$-ième boule est blanche, $0$ sinon. $X_1$ suit la loi $\mathcal{B}(${p})$. Le tirage est sans remise, donc $X_2$ ne suit pas la même loi que $X_1$.` : r`On pose $X_i = 1$ si la $i$-ième boule est blanche, $0$ sinon. Par symétrie, $X_1$ et $X_2$ suivent toutes les deux la loi $\mathcal{B}(${p})$.`,
        bad === 1 ? r`On a $S = X_1 + X_2$, donc il faut calculer séparément $E(X_1)$ et $E(X_2)$, puis les ajouter.` : bad === 2 ? r`On a $S = X_1 + X_2$. Comme $X_1$ et $X_2$ sont indépendantes, $E(S) = 2 \times ${parF(K, N)} = ${fr(2 * K, N)}$.` : r`On a $S = X_1 + X_2$. Par linéarité de l'espérance, $E(S) = 2 \times ${parF(K, N)} = ${fr(2 * K, N)}$.`,
        bad === 3 ? r`Pour la variance, on ajoute aussi : $V(S) = V(X_1) + V(X_2)$.` : r`Pour la variance, il faut tenir compte de la covariance : $V(S) = V(X_1) + V(X_2) + 2\,\mathrm{Cov}(X_1, X_2)$.`,
        bad === 3 ? r`Donc $V(S) = 2 \times ${parF(K, N)} \times ${parF(q, N)} = ${fr(...va)}$.` : r`On calcule cette covariance avec $E(X_1X_2) = P(X_1 = 1 \text{ et } X_2 = 1)$, et on termine.`],
      fausse: bad,
      pourquoi: [r`Sans information sur le premier tirage, la deuxième boule est une boule quelconque de l'urne : $P(X_2 = 1) = ${p}$. C'est la loi de $X_2$ **sachant** $X_1$ qui change.`,
        r`Sans remise, $X_1$ et $X_2$ ne sont pas indépendantes. Le résultat est juste, mais la raison donnée est fausse : la linéarité de l'espérance ne demande aucune indépendance.`,
        r`$V(X_1 + X_2) = V(X_1) + V(X_2)$ demande que la covariance soit nulle. Ici le tirage est sans remise et $\mathrm{Cov}(X_1, X_2) < 0$.`][bad - 1],
      correction: r`$E(S) = ${fr(2 * K, N)}$ par linéarité. $\mathrm{Cov}(X_1, X_2) = \frac{${K}}{${N}} \times \frac{${K - 1}}{${N - 1}} - \left(\frac{${K}}{${N}}\right)^2 = ${fr(-K * q, N * N * (N - 1))}$, donc $V(S) = ${fr(...va)} + 2 \times ${parF(-K * q, N * N * (N - 1))} = ${fr(...vv)}$.`,
      indice: 'Repérer les deux endroits où l\'on pourrait utiliser une indépendance : est-elle vraie, est-elle nécessaire ?', indice2: r`$E(X + Y) = E(X) + E(Y)$ toujours ; $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$.`,
      juste: juste === true ? { demande: r`**Donner la valeur exacte de $V(S)$.**

*Fraction irréductible.*`, answer: ft(...vv), placeholder: 'Une fraction' } : null
    });
  };
const probRectifier = () => probCritique(true);
const probParam = () => {
    const vy = rnd(2, 9), vx = rnd(2, 9), m = Math.floor(Math.sqrt(vx * vy) - 1e-9), c = rnd(-m, m, [0]);
    return exo({
      title: 'Rendre deux variables non corrélées', skill: 'Utiliser la bilinéarité de la covariance',
      statement: r`On sait que $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\mathrm{Cov}(X, Y) = ${c}$. On cherche le réel $a$ tel que $\mathrm{Cov}(X + aY, Y) = 0$.

**Donner le couple $(a ; V(X + aY))$ pour cette valeur de $a$.**

*Entiers ou fractions irréductibles.*`,
      answer: rep([ft(-c, vy), ft(vx * vy - c * c, vy)]), placeholder: '(a ; V(X + aY))',
      hint1: r`Développer $\mathrm{Cov}(X + aY, Y)$ : la covariance est bilinéaire.`, hint2: r`$\mathrm{Cov}(Y, Y) = V(Y)$. Ensuite, $V(X + aY) = V(X) + 2a\,\mathrm{Cov}(X, Y) + a^2V(Y)$.`,
      solution: r`$\mathrm{Cov}(X + aY, Y) = \mathrm{Cov}(X, Y) + aV(Y) = ${c} + ${vy}a$. Elle est nulle pour $a = ${fr(-c, vy)}$.

$V(X + aY) = ${vx} + 2 \times ${parF(-c, vy)} \times ${par(c)} + \left(${fr(-c, vy)}\right)^2 \times ${vy} = ${vx} - ${fr(c * c, vy)} = ${fr(vx * vy - c * c, vy)}$.

Cette variance est positive : on retrouve l'inégalité $\mathrm{Cov}(X, Y)^2 \le V(X)V(Y)$.`
    });
  };
const probCases = () => {
    const k = rnd(3, 6), n = rnd(2, 4), a = (k - 1) ** n, b = k ** (n - 1), [o, l] = pick([['boules', 'urnes'], ['élèves', 'ateliers'], ['courriers', 'boîtes']]);
    return exo({
      title: 'Nombre moyen de cases vides', skill: 'Décomposer une variable en somme d\'indicatrices',
      statement: r`On répartit $${n}$ ${o} dans $${k}$ ${l}, au hasard et de façon indépendante. On note $N$ le nombre ${l === 'ateliers' ? 'd\'ateliers sans élève' : `d${/^[aeiou]/.test(l) ? '\'' : 'e '}${l} vides`}.

**Calculer $E(N)$.**

*Entier ou fraction irréductible.*`,
      answer: ft(a, b), placeholder: 'Un nombre',
      hint1: r`Écrire $N$ comme une somme de $${k}$ variables de Bernoulli, une par emplacement.`, hint2: r`Un emplacement donné est évité par un seul objet avec la probabilité $\frac{${k - 1}}{${k}}$. L'espérance est linéaire, même si les variables ne sont pas indépendantes.`,
      solution: r`On pose $X_i = 1$ si l'emplacement $i$ est vide, et $0$ sinon : $N = X_1 + \ldots + X_{${k}}$.

L'emplacement $i$ est vide si les $${n}$ objets vont ailleurs : $P(X_i = 1) = \left(\frac{${k - 1}}{${k}}\right)^${n}$.

Par linéarité, $E(N) = ${k} \times \left(\frac{${k - 1}}{${k}}\right)^${n} = ${fr(a, b)}$. Les $X_i$ ne sont pas indépendantes, mais la linéarité n'en a pas besoin.`
    });
  };
const probManque = () => manque([
    { s: r`$X$ et $Y$ ont une variance.`, c: r`$V(X + Y) = V(X) + V(Y)$.`, h: [r`$\mathrm{Cov}(X, Y) = 0$.`, r`$X$ et $Y$ ont la même loi.`, r`$E(X) = E(Y)$.`, r`$X$ et $Y$ sont positives.`],
      p: r`$V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$. L'indépendance suffit, mais elle n'est pas nécessaire. Avec $Y = X$, les deux variables ont la même loi et $V(2X) = 4V(X)$.` },
    { s: r`$X$ et $Y$ ont une espérance.`, c: r`$E(XY) = E(X)E(Y)$.`, h: [r`$X$ et $Y$ sont indépendantes.`, r`$X$ et $Y$ ont la même loi.`, r`$X$ et $Y$ sont bornées.`, r`$X$ et $Y$ sont positives.`],
      p: r`Avec $X = Y$ suivant la loi $\mathcal{B}(0{,}5)$ : même loi, bornées, positives, mais $E(XY) = 0{,}5$ et $E(X)E(Y) = 0{,}25$.` },
    { s: r`$X$ a une espérance et $a > 0$.`, c: r`$P(X \ge a) \le \frac{E(X)}{a}$.`, h: [r`$X$ est à valeurs positives.`, r`$X$ a une variance.`, r`$X$ est bornée.`, r`$a > E(X)$.`],
      p: r`C'est l'inégalité de Markov. Si $X$ vaut $-1$ ou $1$ avec probabilité $0{,}5$, elle est bornée et a une variance, mais $E(X) = 0$ et $P(X \ge 1) = 0{,}5$.` },
    { s: r`$X_1, \ldots, X_n$ suivent la même loi de Bernoulli de paramètre $p$, et $S = X_1 + \ldots + X_n$.`, c: r`$S$ suit la loi $\mathcal{B}(n, p)$.`, h: [r`Les $X_i$ sont mutuellement indépendantes.`, r`$n$ est assez grand.`, r`$E(S) = np$.`, r`$p$ est différent de $0$ et de $1$.`],
      p: r`Si toutes les $X_i$ sont égales, $S$ vaut $0$ ou $n$ : ce n'est pas une loi binomiale dès que $n \ge 2$. L'égalité $E(S) = np$ est toujours vraie, par linéarité : elle n'apporte rien.` }
  ], 'Construire un cas extrême, par exemple $Y = X$, et voir si la conclusion reste vraie.', 'Distinguer ce qui est toujours vrai (la linéarité de l\'espérance) de ce qui demande une hypothèse.');
const probRefuter = () => refuter([
    { a: 'Si la covariance de X et Y est nulle, alors X et Y sont indépendantes.', o: [r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$`, r`$X$ uniforme sur $\{1 ; 2 ; 3\}$ et $Y = X^2$`, r`$X$ et $Y$, résultats de deux lancers successifs d'un dé`, r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = 2X$`],
      p: r`$E(XY) = E(X^3) = 0$ et $E(X) = 0$, donc la covariance est nulle. Mais $Y$ se déduit de $X$ : $P(X = 0 \text{ et } Y = 1) = 0$ alors que $P(X = 0)P(Y = 1) = \frac{2}{9}$.` },
    { a: 'Si deux variables ont la même loi, elles sont égales.', o: [r`$X$ : nombre de « pile » en un lancer d'une pièce équilibrée ; $Y = 1 - X$`, r`$X$ : nombre de « pile » en un lancer d'une pièce équilibrée ; $Y = 2X$`, r`$X$ : résultat d'un dé ; $Y$ : le même résultat, relu une seconde fois`, r`$X$ : résultat d'un dé ; $Y = X + 1$`],
      p: r`$X$ et $1 - X$ suivent toutes les deux la loi $\mathcal{B}(0{,}5)$, et pourtant elles ne sont jamais égales. Pour $Y = 2X$ et $Y = X + 1$, les lois sont différentes.` },
    { a: 'Pour toute variable X, l\'espérance de X² est le carré de l\'espérance de X.', o: [r`$X$ qui vaut $-1$ ou $1$ avec la même probabilité`, r`$X$ constante égale à $3$`, r`$X$ constante égale à $-1$`, r`$X$ constante égale à $0$`],
      p: r`$E(X^2) = 1$ et $E(X)^2 = 0$. La différence $E(X^2) - E(X)^2$ est la variance : elle est nulle seulement pour une variable presque sûrement constante.` },
    { a: 'Une variable aléatoire qui a une espérance finie prend un nombre fini de valeurs.', o: [r`une variable de loi géométrique $\mathcal{G}(0{,}5)$`, r`une variable de loi binomiale $\mathcal{B}(100 ; 0{,}5)$`, r`une variable uniforme sur $\{1 ; 2 ; \ldots ; 1\,000\}$`, r`une variable constante`],
      p: r`Elle peut prendre toutes les valeurs $1, 2, 3, \ldots$, et son espérance est $\frac{1}{0{,}5} = 2$.` }
  ], 'Un contre-exemple doit vérifier l\'hypothèse et contredire la conclusion.', 'Vérifier les deux points sur chaque proposition, par un calcul court.');
const probJuger = (n) => juger({
    titre: 'Variables aléatoires : juger des affirmations', sujet: r`$X$ et $Y$ sont deux variables aléatoires réelles qui ont une variance.`,
    indice: r`Séparer ce qui est vrai sans condition et ce qui demande l'indépendance.`, indice2: r`Essayer $Y = X$, puis $Y = -X$ : ce sont deux cas extrêmes qui suffisent souvent à réfuter.`
  }, [
    [r`$E(X + Y) = E(X) + E(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.`, r`La linéarité de l'espérance ne demande aucune hypothèse d'indépendance.`],
    [r`$V(X - Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes.`, r`$V(X - Y) = V(X) + (-1)^2V(Y) - 2\,\mathrm{Cov}(X, Y)$ et la covariance est nulle.`],
    [r`$\mathrm{Cov}(X, X) = V(X)$.`, r`$E(X \times X) - E(X)^2$ est la formule de König-Huygens.`],
    [r`Si $X$ et $Y$ sont indépendantes, alors $\mathrm{Cov}(X, Y) = 0$.`, r`Dans ce cas, $E(XY) = E(X)E(Y)$. La réciproque est fausse.`],
    [r`$|\mathrm{Cov}(X, Y)| \le \sigma(X)\sigma(Y)$.`, r`C'est l'inégalité de Cauchy-Schwarz.`],
    [r`$V(X) = 0$ signifie que $X$ est égale à une constante avec probabilité $1$.`, r`$E((X - E(X))^2) = 0$ avec une variable positive : elle est nulle presque sûrement.`]
  ], [
    [r`$V(X + Y) = V(X) + V(Y)$ pour toutes variables $X$ et $Y$.`, r`Avec $Y = X$, on aurait $4V(X) = 2V(X)$.`],
    [r`$V(-X) = -V(X)$.`, r`$V(-X) = (-1)^2V(X) = V(X)$ : une variance n'est jamais négative.`],
    [r`Si $\mathrm{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, r`Faux pour $X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$.`],
    [r`$\sigma(X + Y) = \sigma(X) + \sigma(Y)$ si $X$ et $Y$ sont indépendantes.`, r`Ce sont les **variances** qui s'ajoutent, pas les écarts-types.`],
    [r`$E\left(\frac{1}{X}\right) = \frac{1}{E(X)}$ dès que $X$ est strictement positive.`, r`Si $X$ vaut $1$ ou $2$ avec probabilité $\frac{1}{2}$, le premier nombre est $\frac{3}{4}$ et le second $\frac{2}{3}$.`],
    [r`La loi du couple $(X, Y)$ se déduit toujours des lois de $X$ et de $Y$.`, r`Avec deux lois $\mathcal{B}(0{,}5)$, $Y = X$ et $Y = 1 - X$ donnent deux lois conjointes différentes.`]
  ], n);
const probOrdre = () => pick([
    () => preuve('inégalité de Markov', r`Soit $X$ une variable discrète **positive** qui a une espérance, et $a > 0$. On veut démontrer que $P(X \ge a) \le \frac{E(X)}{a}$.`, [
      r`On écrit l'espérance par sa définition : $E(X) = \sum_x x\,P(X = x)$.`, r`Tous les termes de cette somme sont positifs, donc on la diminue en gardant seulement les $x \ge a$ : $E(X) \ge \sum_{x \ge a} x\,P(X = x)$.`, r`Dans la somme restante, on minore $x$ par $a$ : $E(X) \ge a\sum_{x \ge a} P(X = x)$.`, r`La dernière somme est égale à $P(X \ge a)$, donc $E(X) \ge a\,P(X \ge a)$.`, r`On divise par $a > 0$ : c'est l'inégalité annoncée.`
    ], 'La positivité de $X$ sert à un endroit précis : pour supprimer des termes de la somme en la diminuant.'),
    () => preuve('variance d\'une somme', r`Soit $X$ et $Y$ deux variables qui ont une variance. On veut démontrer que $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$.`, [
      r`On pose $X' = X - E(X)$ et $Y' = Y - E(Y)$. Alors $V(X) = E(X'^2)$ et $V(Y) = E(Y'^2)$.`, r`Par linéarité de l'espérance, $X + Y - E(X + Y) = X' + Y'$, donc $V(X + Y) = E((X' + Y')^2)$.`, r`On développe ce carré : $(X' + Y')^2 = X'^2 + 2X'Y' + Y'^2$.`, r`On prend l'espérance de ce développement, terme par terme : $V(X + Y) = E(X'^2) + 2E(X'Y') + E(Y'^2)$.`, r`On reconnaît les trois termes : ce sont $V(X)$, $2\,\mathrm{Cov}(X, Y)$ et $V(Y)$.`
    ], 'La covariance est le double produit. Il disparaît quand elle est nulle, en particulier si les variables sont indépendantes.'),
    () => preuve('inégalité de Bienaymé-Tchebychev', r`Soit $X$ une variable d'espérance $m$ et de variance $V(X)$, et $\varepsilon > 0$. On admet l'inégalité de Markov. On veut démontrer que $P(|X - m| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`, [
      r`On pose $Z = (X - m)^2$. Cette variable est positive et son espérance est $V(X)$.`, r`On applique l'inégalité de Markov à $Z$ avec le réel $\varepsilon^2 > 0$ : $P(Z \ge \varepsilon^2) \le \frac{E(Z)}{\varepsilon^2}$.`, r`Dans cette inégalité, on remplace $E(Z)$ par $V(X)$ : $P(Z \ge \varepsilon^2) \le \frac{V(X)}{\varepsilon^2}$.`, r`Il reste à traduire l'événement : comme $\varepsilon > 0$, $(X - m)^2 \ge \varepsilon^2$ équivaut à $|X - m| \ge \varepsilon$.`, r`Les deux événements ont donc la même probabilité, et $P(|X - m| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`
    ], 'On ne peut pas appliquer Markov directement à $X - m$, qui n\'est pas positive. Le carré règle ce problème et fait apparaître la variance.'),
    () => preuve('loi faible des grands nombres', r`Soit $X_1, \ldots, X_n$ des variables indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$, et $M_n$ leur moyenne. Soit $\varepsilon > 0$. On veut démontrer que $P(|M_n - m| \ge \varepsilon) \to 0$.`, [
      r`Par linéarité, l'espérance de $M_n$ est $\frac{1}{n} \times nm = m$.`, r`On calcule aussi la variance. Les variables sont indépendantes, donc $V(M_n) = \frac{1}{n^2} \times n\sigma^2 = \frac{\sigma^2}{n}$.`, r`On connaît maintenant l'espérance et la variance de $M_n$ : on peut lui appliquer l'inégalité de Bienaymé-Tchebychev.`, r`Elle donne $0 \le P(|M_n - m| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$.`, r`Le réel $\varepsilon$ est fixé, donc ce majorant tend vers $0$ quand $n \to +\infty$. On conclut par encadrement.`
    ], r`L'indépendance sert seulement au calcul de la variance. Le réel $\varepsilon$ est fixé avant de faire tendre $n$ vers $+\infty$.`)
  ])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-04'(tier) {
      return tire(tier, {
        1: [probVarSomme, probTransfert, probCase],
        2: [probCov, probVarSomme, probEleve, probCritique],
        3: [probTirage, probCov, probCritique, probManque, probRefuter, () => probJuger(4), probOrdre],
        4: [probParam, probCases, probRectifier, () => probJuger(5), probOrdre]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-04"] = "6d206a";
