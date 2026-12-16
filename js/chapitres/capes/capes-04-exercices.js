// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
        `$T = \\sum_{k=0}^{${n - 1}} T_k$ où $T_k$ suit la loi géométrique de paramètre $\\frac{${n} - k}{${n}}$, d'espérance $\\frac{${n}}{${n} - k}$. Donc $E(T) = ${n}\\left(1 + \\frac{1}{2} + \\dots + \\frac{1}{${n}}\\right) = ${n} \\times ${this.frac(hn, hd)} = ${this.frac(n * hn, hd)}$.`);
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
(window.MathsChapitres = window.MathsChapitres || {})["capes-04"] = "263852";
