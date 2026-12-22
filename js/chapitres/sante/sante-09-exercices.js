// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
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
  },
_1re_sg(v) {
    return v === 0 ? '' : ' ' + this.formatSign(v);
  },
_1re_p(c) {
    return this.dec(c / 100);
  },
_x1S2cum(tier) {
    const k = this.randInt(4, 5);
    const xs = this.pickDistinct([-5, -3, -2, -1, 0, 1, 2, 3, 4, 5, 8, 10], k).sort((u, v) => u - v);
    let ps;
    do {
      ps = Array.from({ length: k - 1 }, () => this.randInt(1, 6) * 5);
      ps.push(100 - ps.reduce((s, x) => s + x, 0));
    } while (ps[k - 1] < 5 || ps[k - 1] > 40);
    const a = xs[this.randInt(1, k - 2)];
    const op = this.randChoice(['\\le', '<', '>', '\\ge']);
    const ok = (x) => (op === '\\le' ? x <= a : op === '<' ? x < a : op === '>' ? x > a : x >= a);
    const res = xs.reduce((s, x, i) => s + (ok(x) ? ps[i] : 0), 0) / 100;
    return this.makeExact('1S2', tier, 'Probabilité d\'un événement $\\{X \\le a\\}$',
      'Interpréter et calculer $P(X \\le a)$ à partir de la loi de $X$',
      `La loi de probabilité d'une variable aléatoire $X$ est donnée par le tableau :${this._xtab(['$x_i$', ...xs.map((x) => `$${x}$`)], [['$P(X = x_i)$', ...ps.map((p) => `$${this.dec(p / 100)}$`)]])}Calculer $P(X ${op} ${a})$.`,
      this._xd(res),
      `L'événement $\\{X ${op} ${a}\\}$ est réalisé pour certaines valeurs $x_i$ seulement.`,
      `Repère les valeurs $x_i$ telles que $x_i ${op} ${a}$${op === '<' || op === '>' ? ` (attention : $${a}$ est exclu)` : ` (attention : $${a}$ est inclus)`}, puis additionne leurs probabilités.`,
      xs.filter(ok).length === 1
        ? `Seule la valeur $${xs.filter(ok)[0]}$ convient. Donc $P(X ${op} ${a}) = P(X = ${xs.filter(ok)[0]}) = ${this.dec(res)}$.`
        : `Les valeurs qui conviennent sont $${xs.filter(ok).join('$, $')}$. Donc $P(X ${op} ${a}) = ${xs.map((x, i) => (ok(x) ? this.dec(ps[i] / 100) : null)).filter((v) => v !== null).join(' + ')} = ${this.dec(res)}$.`,
      { instruction: 'Saisir un nombre décimal, par exemple 0,45.' });
  },
_x1S2jeu() {
    const faces = 6;
    const win = this.randInt(1, 3);
    const g = this.randInt(2, 10);
    const m = this.randInt(1, 4);
    const ask = this.randInt(0, 1);
    const pw = this.frac(win, faces);
    return this.makeExact('1S2', 2, 'Loi d\'un gain',
      'Modéliser un jeu par une variable aléatoire et déterminer sa loi',
      `On lance un dé équilibré à 6 faces. Si l'on obtient ${win === 1 ? 'un 6' : win === 2 ? 'un 5 ou un 6' : 'un 4, un 5 ou un 6'}, on gagne $${g}$ € ; sinon on perd $${m}$ €. On note $X$ le gain algébrique. ${ask === 0 ? `Calculer $P(X = ${g})$.` : `Calculer $P(X = -${m})$.`}`,
      ask === 0 ? this._xf(win, faces) : this._xf(faces - win, faces),
      'Les six faces sont équiprobables.',
      ask === 0 ? 'Compte les faces qui font gagner.' : 'Compte les faces qui font perdre.',
      `$X$ prend les valeurs $${g}$ et $-${m}$. $P(X = ${g}) = ${pw}$ et $P(X = -${m}) = ${this.frac(faces - win, faces)}$ (la somme vaut 1).`,
      { instruction: 'Saisir une fraction irréductible, par exemple 1/3.' });
  },
_x1S2sd() {
    const xs = this.pickDistinct([-4, -2, -1, 0, 1, 2, 3, 5, 6], 3).sort((u, v) => u - v);
    let ps;
    do { ps = [this.randInt(1, 8), this.randInt(1, 8)].map((x) => x * 10); } while (ps[0] + ps[1] >= 100);
    ps.push(100 - ps[0] - ps[1]);
    const E = xs.reduce((s, x, i) => s + x * ps[i], 0) / 100;
    const Vv = xs.reduce((s, x, i) => s + (x - E) ** 2 * ps[i], 0) / 100;
    if (Vv === 0) return this._x1S2sd();
    return this.makeExact('1S2', 4, 'Écart type d\'une variable aléatoire',
      'Calculer l\'écart type $\\sigma(X) = \\sqrt{V(X)}$',
      `La loi de $X$ est donnée par :${this._xtab(['$x_i$', ...xs.map((x) => `$${x}$`)], [['$P(X = x_i)$', ...ps.map((p) => `$${this.dec(p / 100)}$`)]])}Calculer l'écart type $\\sigma(X)$, arrondi au centième.`,
      this._xd(Math.round(Math.sqrt(Vv) * 100) / 100, 2),
      'Calcule d\'abord l\'espérance $E(X)$.',
      '$V(X) = \\sum p_i (x_i - E(X))^2$ (ou $E(X^2) - E(X)^2$), puis $\\sigma(X) = \\sqrt{V(X)}$.',
      `$E(X) = ${xs.map((x, i) => `${this.dec(ps[i] / 100)} \\times ${this.paren(x)}`).join(' + ')} = ${this.dec(E)}$. $V(X) = ${this.dec(Vv, 6)}$, donc $\\sigma(X) = \\sqrt{${this.dec(Vv, 6)}} \\approx ${this.dec(Math.sqrt(Vv), 2)}$.`,
      { instruction: 'Saisir la valeur arrondie au centième, par exemple 1,73.' });
  },
_x1S2urne() {
    const cols = [['rouge', 'rouges'], ['verte', 'vertes'], ['bleue', 'bleues']];
    const n = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
    const N = n[0] + n[1] + n[2];
    const pool = [-5, -4, -3, -2, 0, 2, 3, 4, 5, 6, 8, 10];
    const g = [this.randChoice(pool)];
    do { g[1] = this.randChoice(pool); } while (g[1] === g[0]);
    do { g[2] = this.randChoice(pool); } while (g[2] === g[0] || g[2] === g[1]);
    const shared = Math.random() < 0.35;
    if (shared) g[1] = g[0];
    const val = shared && Math.random() < 0.8 ? g[0] : this.randChoice(g);
    const idx = [0, 1, 2].filter((i) => g[i] === val);
    const k = idx.reduce((t, i) => t + n[i], 0);
    const G = (i) => `Une boule ${cols[i][0]} ${g[i] > 0 ? `rapporte $${g[i]}$ euros` : g[i] < 0 ? `fait perdre $${-g[i]}$ euros` : 'ne rapporte rien'}.`;
    const B = (i) => `$${n[i]}$ boule${n[i] > 1 ? 's' : ''} ${cols[i][n[i] > 1 ? 1 : 0]}`;
    return this.makeExact('1S2', 1, 'Loi de probabilité à partir d\'une urne',
      'Calculer une probabilité $P(X = a)$ dans une situation d\'équiprobabilité',
      `Une urne contient ${B(0)}, ${B(1)} et ${B(2)}, indiscernables au toucher. On tire une boule au hasard. ${G(0)} ${G(1)} ${G(2)} On note $X$ le gain algébrique, en euros. Calculer $P(X = ${val})$.`,
      this._xf(k, N),
      'Les boules ont toutes la même probabilité d\'être tirées : $P(X = a) = \\dfrac{\\text{nombre de boules donnant le gain } a}{\\text{nombre total de boules}}$.',
      `L'urne contient $${n[0]} + ${n[1]} + ${n[2]} = ${N}$ boules. Repère les couleurs qui donnent un gain de $${val}$ euros.`,
      `L'urne contient $${N}$ boules. L'événement $\\{X = ${val}\\}$ est réalisé quand on tire ${idx.length > 1 ? `une boule ${idx.map((i) => cols[i][0]).join(' ou ')}` : `une boule ${cols[idx[0]][0]}`} : il y a $${idx.map((i) => n[i]).join(' + ')}${idx.length > 1 ? ` = ${k}` : ''}$ boule${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''}. Donc $P(X = ${val}) = \\dfrac{${k}}{${N}}${this.frac(k, N) === `\\frac{${k}}{${N}}` ? '' : ` = ${this.frac(k, N)}`}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 1/3.' });
  },
_x1S2espm() {
    const m = this.randInt(3, 4);
    let xs;
    do { xs = Array.from({ length: m }, () => this.randInt(-10, 20)).sort((u, v) => u - v); } while (new Set(xs).size < m);
    let ps;
    do { ps = Array.from({ length: m }, () => this.randInt(1, 6)); } while (ps.reduce((t, p) => t + p, 0) !== 10);
    const k = this.randInt(0, m - 1);
    const S = xs.reduce((t, x, i) => t + x * ps[i], 0);
    const E = S / 10;
    const known = S - xs[k] * ps[k];
    const P = (p) => this.dec(p / 10);
    const lhs = known === 0 ? `${P(ps[k])}a` : `${this.dec(known / 10)} + ${P(ps[k])}a`;
    const tab = this._xtab(['$x_i$', ...xs.map((x, i) => (i === k ? '$a$' : `$${x}$`))], [['$P(X = x_i)$', ...ps.map((p) => `$${P(p)}$`)]]);
    const terms = xs.map((x, i) => (i === k ? `${P(ps[i])}a` : `${this.paren(x)} \\times ${P(ps[i])}`)).join(' + ');
    return this.makeExact('1S2', 2, 'Espérance : valeur manquante',
      'Utiliser l\'espérance pour retrouver une valeur de la loi',
      `La loi de probabilité d'une variable aléatoire $X$ est donnée ci-dessous, où $a$ est un nombre réel.${tab}On sait que $E(X) = ${this.dec(E)}$. Déterminer $a$.`,
      String(xs[k]),
      '$E(X) = \\sum x_i \\, P(X = x_i)$ : écris cette somme avec l\'inconnue $a$, puis résous l\'équation obtenue.',
      `$${terms} = ${this.dec(E)}$.`,
      `$E(X) = ${terms} = ${lhs}$. ${known === 0 ? `L'équation $${lhs} = ${this.dec(E)}$ donne` : `L'équation $${lhs} = ${this.dec(E)}$ donne $${P(ps[k])}a = ${this.dec((S - known) / 10)}$, donc`} $a = ${xs[k]}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1S2kh() {
    const E = this.randNonZero(-30, 40) / 10;
    const Vv = this.randInt(1, 60) / 10;
    const m2 = Math.round((Vv + E * E) * 100) / 100;
    return this.makeExact('1S2', 3, 'Formule de König-Huygens',
      'Calculer une variance avec $V(X) = E(X^2) - E(X)^2$',
      `Pour une variable aléatoire $X$, on sait que $E(X) = ${this.dec(E)}$ et $E(X^2) = ${this.dec(m2)}$. Calculer $V(X)$.`,
      this._xd(m2 - E * E),
      'Formule de König-Huygens : $V(X) = E(X^2) - \\left(E(X)\\right)^2$.',
      `Calcule d'abord $\\left(E(X)\\right)^2 = ${this.paren(this.dec(E))}^2$.`,
      `$V(X) = ${this.dec(m2)} - ${this.paren(this.dec(E))}^2 = ${this.dec(m2)} - ${this.dec(E * E)} = ${this.dec(m2 - E * E)}$.`,
      { instruction: 'Saisir un nombre décimal.' });
  },
_1S2_law(k, step = 5) {
    const vals = this.pickDistinct([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 8, 10], k).sort((a, b) => a - b);
    const units = 100 / step;
    let cuts;
    do {
      cuts = this.pickDistinct([...Array(units - 1).keys()].map((i) => i + 1), k - 1).sort((a, b) => a - b);
    } while (false);
    const pr = [];
    let prev = 0;
    for (const c of [...cuts, units]) { pr.push((c - prev) * step); prev = c; }
    return { vals, pr };
  },
_1S2_lawText(vals, pr, hideIdx = -1) {
    return vals.map((v, i) => `$P(X = ${v}) = ${i === hideIdx ? 'p' : this._1re_p(pr[i])}$`).join(', ');
  },
gen_1S2(tier) {
    const xq = this._lyX('1S2', tier, [1, 1, 2, 1][tier - 1]);
    if (xq) return xq;
    const P = (c) => this._1re_p(c);
    if (tier === 1) {
      const k = this.randInt(3, 4);
      const { vals, pr } = this._1S2_law(k);
      const h = this.randInt(0, k - 1);
      const s = 100 - pr[h];
      return this.makeMcq('1S2', 1, 'Loi de probabilité : probabilité manquante',
        "Utiliser que la somme des probabilités vaut 1",
        `Une variable aléatoire $X$ prend les valeurs ${vals.map((v) => `$${v}$`).join(', ')} avec ${this._1S2_lawText(vals, pr, h)}. Que vaut $p$ ?`,
        `$p = ${P(pr[h])}$`,
        [`$p = ${P(s)}$`, `$p = ${P(Math.max(5, pr[h] - 10))}$`, `$p = ${P(Math.min(95, pr[h] + 10))}$`, `$p = ${P(Math.round(100 / k))}$`],
        "La somme des probabilités d'une loi vaut 1.",
        `Les probabilités connues ont pour somme $${P(s)}$.`,
        `$p = 1 - ${P(s)} = ${P(pr[h])}$.`
      );
    }
    if (tier === 2) {
      const k = this.randInt(3, 4);
      const { vals, pr } = this._1S2_law(k);
      const E = vals.reduce((a, v, i) => a + v * pr[i], 0);
      return this.makeMcq('1S2', 2, 'Calcul de l\'espérance',
        "Appliquer $E(X) = \\sum x_i P(X = x_i)$",
        `Une variable aléatoire $X$ suit la loi : ${this._1S2_lawText(vals, pr)}. Calculer $E(X)$.`,
        `$E(X) = ${P(E)}$`,
        [`$E(X) = ${this.dec(vals.reduce((a, v) => a + v, 0) / k, 2)}$`, `$E(X) = ${P(-E)}$`, `$E(X) = ${P(E + 50)}$`, `$E(X) = ${P(vals.reduce((a, v, i) => a + Math.abs(v) * pr[i], 0))}$`, `$E(X) = ${P(E - 30)}$`],
        "$E(X) = x_1 P(X = x_1) + x_2 P(X = x_2) + \\dots$",
        "Fais la somme des produits valeur × probabilité.",
        `$E(X) = ${vals.map((v, i) => `${this.paren(v)} \\times ${P(pr[i])}`).join(' + ')} = ${P(E)}$.`
      );
    }
    if (tier === 3) {
      if (this.randInt(0, 1) === 0) {
        const a = this.randNonZero(-5, 5); const b = this.randInt(-9, 9);
        const E = this.randInt(-30, 30) / 10;
        const Y = this.poly([[a, 'X'], [b, '']]);
        return this.makeMcq('1S2', 3, 'Espérance de $aX + b$',
            "Utiliser la linéarité $E(aX + b) = aE(X) + b$",
            `On sait que $E(X) = ${this.dec(E)}$. On pose $Y = ${Y}$. Calculer $E(Y)$.`,
            `$E(Y) = ${this.dec(a * E + b)}$`,
            [`$E(Y) = ${this.dec(a * E)}$`, `$E(Y) = ${this.dec(a * a * E + b)}$`, `$E(Y) = ${this.dec(a * E - b)}$`, `$E(Y) = ${this.dec(a * (E + b))}$`],
            "$E(aX + b) = aE(X) + b$.",
            `Ici $a = ${a}$ et $b = ${b}$.`,
            `$E(Y) = ${a} \\times ${this.paren(this.dec(E))}${this._1re_sg(b)} = ${this.dec(a * E + b)}$.`
          );
      }
      const k = 3;
      const { vals, pr } = this._1S2_law(k, 10);
      const gains = vals.map((v) => Math.abs(v) * this.randChoice([1, 2, 5]) + this.randInt(0, 3));
      const G = gains.reduce((a, g, i) => a + g * pr[i], 0);
      return this.makeMcq('1S2', 3, 'Jeu équitable',
        "Un jeu est équitable si l'espérance du gain algébrique est nulle",
        `Un jeu rapporte ${gains.map((g, i) => `$${g}$ € avec la probabilité $${P(pr[i])}$`).join(', ')}. Quelle mise $m$ (en euros) faut-il demander pour que le jeu soit équitable ?`,
        `$m = ${P(G)}$`,
        [`$m = ${this.dec(gains.reduce((a, g) => a + g, 0) / k, 2)}$`, `$m = ${P(G + 100)}$`, `$m = ${P(G / 2)}$`, `$m = ${Math.max(...gains)}$`, `$m = ${P(Math.max(0, G - 50))}$`],
        "Le gain algébrique est $X - m$ ; le jeu est équitable si $E(X - m) = 0$.",
        "$E(X - m) = E(X) - m$.",
        `$E(X) = ${gains.map((g, i) => `${g} \\times ${P(pr[i])}`).join(' + ')} = ${P(G)}$. Le jeu est équitable si $E(X) - m = 0$, soit $m = ${P(G)}$ €.`
      );
    }
    const k = this.randInt(2, 3);
    const { vals, pr } = this._1S2_law(k, k === 2 ? 10 : 10);
    const E = vals.reduce((a, v, i) => a + v * pr[i], 0) / 100;
    const E2 = vals.reduce((a, v, i) => a + v * v * pr[i], 0) / 100;
    const Vv = E2 - E * E;
    const askSigma = false;
    return this.makeMcq('1S2', 4, 'Calcul de la variance',
      "Utiliser $V(X) = E(X^2) - E(X)^2$ (formule de König-Huygens)",
      `Une variable aléatoire $X$ suit la loi : ${this._1S2_lawText(vals, pr)}. Calculer $V(X)$.`,
      `$V(X) = ${this.dec(Vv)}$`,
      [`$V(X) = ${this.dec(E2)}$`, `$V(X) = ${this.dec(E2 + E * E)}$`, `$V(X) = ${this.dec(Math.sqrt(Math.abs(Vv)))}`.replace(/$/, '$'), `$V(X) = ${this.dec(Vv + 1)}$`, `$V(X) = ${this.dec(E2 - E)}$`],
      "Calcule $E(X)$ puis $E(X^2) = \\sum x_i^2 P(X = x_i)$.",
      "Calcule $E(X)$ et $E(X^2)$, puis retranche $E(X)^2$ à $E(X^2)$.",
      `$E(X) = ${this.dec(E)}$, $E(X^2) = ${vals.map((v, i) => `${this.paren(v)}^2 \\times ${P(pr[i])}`).join(' + ')} = ${this.dec(E2)}$. Donc $V(X) = ${this.dec(E2)} - ${this.paren(this.dec(E))}^2 = ${this.dec(Vv)}$${askSigma ? '' : ''}.`
    );
  },
_x1S2equi(tier) {
    let n; let k; let m;
    do { n = this.randChoice([4, 5, 6, 8, 10]); k = this.randInt(1, n - 1); m = this.randInt(1, 5); } while ((m * n * 100) % k !== 0);
    const G = m * n / k;
    return this.makeExact('1S2', tier, 'Rendre un jeu équitable',
      'Déterminer un paramètre pour que l\'espérance du gain soit nulle',
      `Une roue est partagée en $${n}$ secteurs de même taille, dont $${k}$ ${k === 1 ? 'est gagnant' : 'sont gagnants'}. Une partie coûte $${m}$ € ; si la roue s'arrête sur un secteur gagnant, le joueur reçoit $G$ € (sa mise ne lui est pas rendue), sinon il ne reçoit rien. On note $X$ le gain algébrique du joueur (somme reçue moins la mise). Quelle valeur de $G$ rend le jeu équitable ?`,
      this._xd(G, 2),
      'Le jeu est équitable lorsque l\'espérance du gain algébrique est nulle : $E(X) = 0$.',
      `$X$ prend la valeur $G - ${m}$ avec la probabilité $${this.frac(k, n)}$ et la valeur $-${m}$ avec la probabilité $${this.frac(n - k, n)}$.`,
      `$E(X) = ${this.frac(k, n)}(G - ${m}) + ${this.frac(n - k, n)} \\times (-${m}) = ${this.frac(k, n)}G - ${m}$. Donc $E(X) = 0 \\iff G = ${m} \\times ${this.frac(n, k)} = ${this.dec(G)}$ €.`,
      { instruction: 'Saisir un nombre décimal, par exemple 7,5.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1S2': { 1: ['_x1S2cum', '_x1S2urne'], 2: ['_x1S2jeu', '_x1S2espm'], 3: ['_x1S2kh'], 4: ['_x1S2sd', '_x1S2equi'] },
TS1: { 1: ['_xTS1esp'], 2: ['_xTS1zero', '_xTS1pascal'], 3: ['_xTS1sig'] }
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
const DEDICATED = {};
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const Cnk = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
function optsMil(ans, cands, minGap) {
    const f3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
    const out = [], seen = new Set([f3(ans)]);
    const add = (v) => {
      if (out.length >= 3 || !Number.isFinite(v)) return;
      const r = rd(v, 3), str = f3(v);
      if (r > 0 && r < 1 && Math.abs(r - rd(ans, 3)) >= minGap - 1e-9 && !seen.has(str)) { seen.add(str); out.push(`$${str}$`); }
    };
    cands.forEach(add);
    [0.05, -0.05, 0.1, -0.1, 0.02, -0.02, 0.2, -0.2].forEach((d) => add(ans + d));
    return out;
  }
const BIN_CTX = [
    { intro: 'Un traitement provoque un effet indésirable chez un patient avec la probabilité', pop: 'patients traités', succ: 'présentant un effet indésirable', ev: 'le patient présente un effet indésirable', one: 'patient présentant un effet indésirable', ps: [0.05, 0.1, 0.15, 0.2] },
    { intro: 'La probabilité qu\'un donneur de sang soit du groupe O est', pop: 'donneurs', succ: 'du groupe O', ev: 'le donneur est du groupe O', one: null, ps: [0.4, 0.45] },
    { intro: 'Un vaccin protège une personne vaccinée avec la probabilité', pop: 'personnes vaccinées', succ: 'effectivement protégées', ev: 'la personne est effectivement protégée', one: null, ps: [0.8, 0.9, 0.95] },
    { intro: 'Un test de dépistage donne un résultat faussement positif chez une personne saine avec la probabilité', pop: 'personnes saines testées', succ: 'ayant un résultat faussement positif', ev: 'le résultat de la personne est faussement positif', one: 'résultat faussement positif', ps: [0.02, 0.05, 0.1] }
  ];
function binomSante(t, id) {
    const fam = t === 1 ? pick(['esp', 'esp', 'reco'])
      : t === 2 ? pick(['esp', 'var', 'pk', 'pk', 'reco'])
        : t === 3 ? pick(['pk', 'aumoins', 'aumoins', 'le1', 'var'])
          : pick(['aumoins', 'le1', 'le1', 'nmin', 'nmin']);
    const c = pick(fam === 'nmin' ? BIN_CTX.filter((x) => x.one) : ['pk', 'aumoins', 'le1'].includes(fam) ? BIN_CTX.filter((x) => x.ps[0] < 0.5) : BIN_CTX), p = pick(c.ps), q = rd(1 - p);
    const big = fam === 'esp' || fam === 'var' || fam === 'reco';
    const n = big ? pick([20, 40, 50, 60, 80, 100, 120, 150, 200]) : R(5, 10);
    const ctx = `${c.intro} $${D(p)}$. On choisit au hasard, de façon indépendante, $${n}$ ${c.pop} et on note $X$ le nombre de ${c.pop} ${c.succ}.`;
    const ctxN = `${c.intro} $${D(p)}$. On choisit au hasard, de façon indépendante, $n$ ${c.pop}.`;
    const B = `\\mathcal{B}(${n}\\,;\\,${D(p)})`;
    const F3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
    const opts = (ans, cands) => optsMil(ans, cands, 0.002);
    if (fam === 'reco') {
      return Q(id, t, 'Reconnaître une loi binomiale', 'Justifier qu\'une variable aléatoire suit une loi binomiale',
        `${ctx} Quelle est la loi de $X$ ?`,
        `$${B}$`, [`$\\mathcal{B}(${n}\\,;\\,${D(q)})$`, `$\\mathcal{B}(${D(p)}\\,;\\,${n})$`, `La loi uniforme sur $\\{0, 1, \\dots, ${n}\\}$`],
        'Repérer une épreuve à deux issues, répétée de façon identique et indépendante.',
        `Le succès est « ${c.ev} », de probabilité $${D(p)}$.`,
        `On répète $${n}$ fois, de façon indépendante, une épreuve de Bernoulli dont le succès est « ${c.ev} », de probabilité $${D(p)}$ : $X$ compte les succès, donc $X$ suit la loi $${B}$.`, null);
    }
    if (fam === 'esp' || fam === 'var') {
      const E = rd(n * p), V = rd(n * p * q);
      const isE = fam === 'esp';
      return Q(id, t, isE ? 'Espérance d\'une loi binomiale' : 'Variance d\'une loi binomiale', isE ? 'Calculer et interpréter l\'espérance d\'une loi binomiale' : 'Calculer la variance d\'une loi binomiale',
        `${ctx} Calculer ${isE ? 'l\'espérance $E(X)$' : 'la variance $V(X)$'}.`,
        `$${D(isE ? E : V)}$`, (isE ? distinct(E, [rd(n * q), V, rd(n * p * p)]) : distinct(V, [E, rd(n * p * p), rd(n * q)])).map((v) => `$${D(v)}$`),
        `$X$ suit la loi binomiale $${B}$.`,
        isE ? '$E(X) = np$.' : '$V(X) = np(1 - p)$.',
        isE ? `$E(X) = ${n} \\times ${D(p)} = ${D(E)}$ : sur un grand nombre de groupes de $${n}$ ${c.pop}, le nombre moyen de ${c.pop} ${c.succ} par groupe est $${D(E)}$.`
          : `$V(X) = ${n} \\times ${D(p)} \\times ${D(q)} = ${D(V)}$.`,
        inp(isE ? E : V));
    }
    if (fam === 'pk') {
      let k = R(0, 3), P = Cnk(n, k) * p ** k * q ** (n - k), guard = 0;
      while (P < 0.01 && guard++ < 20) { k = R(0, 3); P = Cnk(n, k) * p ** k * q ** (n - k); }
      const P3 = rd(P, 3);
      return Q(id, t, 'Probabilité d\'une loi binomiale', 'Calculer $P(X = k)$ pour une loi binomiale',
        `${ctx} Calculer $P(X = ${k})$, arrondie au millième.`,
        `$${F3(P3)}$`, opts(P3, [p ** k * q ** (n - k), Cnk(n, k) * p ** k, Cnk(n, k) * q ** k * p ** (n - k), Cnk(n, k + 1) * p ** (k + 1) * q ** (n - k - 1), Cnk(n, k - 1) * p ** (k - 1) * q ** (n - k + 1), 1 - P3]),
        `$X$ suit la loi $${B}$ et $P(X = k) = \\dbinom{n}{k}p^k(1 - p)^{n - k}$.`,
        `Ici $\\dbinom{${n}}{${k}} = ${Cnk(n, k)}$.`,
        `$P(X = ${k}) = \\dbinom{${n}}{${k}} \\times ${D(p)}^{${k}} \\times ${D(q)}^{${n - k}} \\approx ${F3(P3)}$.`, inp(P3, 3));
    }
    if (fam === 'aumoins') {
      const P3 = rd(1 - q ** n, 3);
      return Q(id, t, 'Au moins un succès', 'Calculer la probabilité d\'au moins un succès',
        `${ctx} Calculer $P(X \\geqslant 1)$, arrondie au millième.`,
        `$${F3(P3)}$`, opts(P3, [q ** n, 1 - p ** n, n * p <= 1 ? n * p : n * p * q ** (n - 1), 1 - q ** (n - 1), 1 - q ** (n + 1), n * p * q ** (n - 1)]),
        'Passer par l\'événement contraire : $P(X \\geqslant 1) = 1 - P(X = 0)$.',
        `$P(X = 0) = ${D(q)}^{${n}}$.`,
        `$P(X \\geqslant 1) = 1 - ${D(q)}^{${n}} \\approx ${F3(P3)}$.`, inp(P3, 3));
    }
    if (fam === 'le1') {
      const p0 = q ** n, p1 = n * p * q ** (n - 1), P3 = rd(p0 + p1, 3);
      return Q(id, t, 'Au plus un succès', 'Calculer $P(X \\leqslant 1)$ pour une loi binomiale',
        `${ctx} Calculer $P(X \\leqslant 1)$, arrondie au millième.`,
        `$${F3(P3)}$`, opts(P3, [p1, p0, 1 - p0 - p1, q ** n + p * q ** (n - 1), 1 - p0]),
        '$P(X \\leqslant 1) = P(X = 0) + P(X = 1)$.',
        `$P(X = 0) = ${D(q)}^{${n}}$ et $P(X = 1) = ${n} \\times ${D(p)} \\times ${D(q)}^{${n - 1}}$.`,
        `$P(X \\leqslant 1) = ${D(q)}^{${n}} + ${n} \\times ${D(p)} \\times ${D(q)}^{${n - 1}} ${F3(rd(rd(p0, 4) + rd(p1, 4), 3)) === F3(P3) ? `\\approx ${rd(p0, 4).toFixed(4).replace('.', '{,}')} + ${rd(p1, 4).toFixed(4).replace('.', '{,}')} ` : ''}\\approx ${F3(P3)}$.`, inp(P3, 3));
    }
    const s = pick([0.9, 0.95, 0.99]);
    let m = 1;
    while (1 - q ** m < s - 1e-12) m++;
    const xr = Math.log(1 - s) / Math.log(q);
    return Q(id, t, 'Effectif minimal', 'Déterminer un effectif minimal avec le logarithme',
      `${ctxN} Combien faut-il en considérer au minimum pour que la probabilité d'observer au moins un ${c.one} soit supérieure ou égale à $${D(s)}$ ?`,
      `$${m}$`, distinct(m, [m - 1, m + 1, Math.ceil(s / p)]).map((v) => `$${v}$`),
      `La probabilité d'au moins un ${c.one} parmi $n$ vaut $1 - ${D(q)}^n$.`,
      `Résoudre $${D(q)}^n \\leqslant ${D(rd(1 - s))}$ en appliquant $\\ln$, sans oublier que $\\ln(${D(q)}) < 0$.`,
      `$n\\ln(${D(q)}) \\leqslant \\ln(${D(rd(1 - s))})$ donne $n \\geqslant \\dfrac{\\ln(${D(rd(1 - s))})}{\\ln(${D(q)})} \\approx ${D(xr, 2)}$, donc $n = ${m}$.`, String(m));
  }
DEDICATED['sante-09'] = binomSante;
const THEMES = {};
const LYC_EXCLUDE = {
'sante-09': /dé équilibré|pièce|[Uu]rne|QCM|€|jeu |[Uu]sine|tireur|vente|[Rr]oue |colis/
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
'sante-09': ['TS1', '1S2']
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };
const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false;
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const comb = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };
const bin = (n, p, k) => comb(n, k) * p ** k * (1 - p) ** (n - k);
const cum = (n, p, a, b) => { let x = 0; for (let k = a; k <= b; k++) x += bin(n, p, k); return x; };
const SUCCES = [['$n$ patients reçoivent le même traitement', 'guérisons', 'guéri'], ['On fait $n$ fois le même test', 'tests positifs', 'positif'], ['On choisit au hasard $n$ personnes dans une grande population', 'personnes allergiques', 'allergique'], ['On interroge $n$ adultes pris au hasard dans une grande ville', 'fumeurs', 'fumeur']];
const sac = (n) => { const x = pick(SUCCES); return [x[0].replace('$n$', `$${n}$`), x[1], x[2]]; };
const chemins = () => {
    const n = rnd(3, 7), k = rnd(2, n - 1), [d, c] = sac(n);
    return ex('Nombre de chemins d\'un arbre', 'Interpréter un coefficient binomial', `${d}. On dessine l'arbre complet des résultats : chaque chemin est une suite de $${n}$ succès ou échecs.\n\n**Combien de chemins comportent exactement $${k}$ ${c} ?**`, comb(n, k),
      `Il faut choisir les places des $${k}$ succès parmi les $${n}$ répétitions.`, `Ce nombre est le coefficient binomial $\\dbinom{${n}}{${k}}$, à lire sur la calculatrice ou dans le triangle de Pascal.`,
      `$\\dbinom{${n}}{${k}} = ${comb(n, k)}$ : il y a $${comb(n, k)}$ façon${s(comb(n, k))} de placer $${k}$ succès parmi $${n}$ répétitions.\n\n**Contrôle.** C'est aussi $\\dbinom{${n}}{${n - k}}$ : choisir les places des succès ou celles des échecs revient au même. L'arbre entier compte $2^{${n}} = ${2 ** n}$ chemins.`, { placeholder: 'Un entier' });
  };
const traduire = () => {
    const n = pick([10, 12, 15, 20, 25, 30]), k = rnd(2, 8), m = pick(['au moins', 'plus de', 'moins de', 'au plus']), [d, c] = sac(n);
    const [a, b] = { 'au moins': [k, n], 'plus de': [k + 1, n], 'moins de': [0, k - 1], 'au plus': [0, k] }[m];
    return ex('Traduire « au moins », « moins de »', 'Traduire une phrase par un encadrement', `${d}. On note $X$ le nombre de ${c}.\n\n« Il y a ${m} $${k}$ ${c} » s'écrit $a \\leq X \\leq b$, avec $a$ et $b$ entiers, les plus proches possible.\n\n**Donne le couple $(a ; b)$.**`, `(${a} ; ${b})`,
      `Quelles sont toutes les valeurs possibles de $X$ ? Lesquelles conviennent ?`, `« Au moins $${k}$ » et « au plus $${k}$ » contiennent $${k}$ ; « plus de $${k}$ » et « moins de $${k}$ » ne le contiennent pas.`,
      `$X$ prend les valeurs entières de $0$ à $${n}$.\n\n« ${m[0].toUpperCase() + m.slice(1)} $${k}$ » : la valeur $${k}$ ${/^au/.test(m) ? 'convient' : 'ne convient pas'}. On obtient $${a} \\leq X \\leq ${b}$.\n\nL'événement contraire est ${a === 0 ? `$X \\geq ${b + 1}$` : `$X \\leq ${a - 1}$`}.`, { placeholder: '(a ; b)' });
  };
const probaChemin = () => {
    let n, k, p, v; do { n = rnd(3, 5); k = rnd(1, n - 1); p = pick([0.1, 0.2, 0.3, 0.4, 0.5]); v = arr(p ** k * (1 - p) ** (n - k), 8); } while (String(v).length > 8);
    const suite = melange([...Array(k).fill(1), ...Array(n - k).fill(0)]), [d, , adj] = sac(n);
    return ex('Probabilité d\'un seul chemin', 'Multiplier des probabilités indépendantes', `${d}, de façon indépendante. À chaque fois, la probabilité du succès $S$ (« ${adj} ») est $${nb(p)}$.\n\n**Quelle est la probabilité d'obtenir, dans cet ordre, les résultats ${suite.map((x) => (x ? '$S$' : '$\\overline{S}$')).join(', ')} ?**\n\n*Donner la valeur exacte, sous forme décimale.*`, v,
      'L\'ordre est imposé : il n\'y a qu\'un seul chemin.', `Le long du chemin, on multiplie : $${nb(p)}$ pour $S$ et $${nb(1 - p)}$ pour $\\overline{S}$.`,
      `$${suite.map((x) => nb(x ? p : 1 - p)).join(' \\times ')} = ${nb(v)}$.\n\nChaque chemin avec $${k}$ succès a cette même probabilité. Pour « exactement $${k}$ succès, dans n'importe quel ordre », on multiplierait par $\\dbinom{${n}}{${k}} = ${comb(n, k)}$.`);
  };
const batons = (tier) => {
    const n = tier === 1 ? 5 : pick([6, 8]), p = pick([0.2, 0.3, 0.4, 0.5, 0.6]), f = Array.from({ length: n + 1 }, (_, k) => arr(bin(n, p, k), 2));
    if (arr(f.reduce((x, y) => x + y, 0), 4) !== 1) return batons(tier);
    const m = Math.ceil(Math.max(...f) * 20) / 20, g = repere(n + 1, 1, m, 0.05, 'k', 'P(X = k)');
    let b = g.b; f.forEach((y, k) => { if (y > 0) b += L(g.X(k), g.Y(0), g.X(k), g.Y(y), { c: BLEU, w: 6 }); b += T(g.X(k) + (k ? 0 : 14), g.Y(y) - 7, dec(y), { s: 12 }); });
    const k = rnd(1, n - 2), haut = Math.random() < 0.5, l = haut ? f.slice(k) : f.slice(0, k + 1), v = arr(l.reduce((x, y) => x + y, 0), 2), [, c] = pick(SUCCES);
    return ex('Probabilité lue sur un diagramme en bâtons', 'Additionner des probabilités', `Le diagramme donne la loi du nombre $X$ de ${c} sur $${n}$ répétitions (valeurs arrondies au centième).${svg(g.w, g.h, `Diagramme en bâtons. ${f.map((y, i) => `P(X = ${i}) = ${dec(y)}`).join(' ; ')}.`, b)}**Quelle est la probabilité ${haut ? `d'avoir au moins $${k}$` : `d'avoir au plus $${k}$`} ${c} ?**\n\n*Utiliser les valeurs du diagramme.*`, v,
      `Quelles valeurs de $X$ correspondent à « ${haut ? 'au moins' : 'au plus'} $${k}$ » ?`, 'Additionne les hauteurs des bâtons correspondants, valeur limite comprise.',
      `$P(X ${haut ? '\\geq' : '\\leq'} ${k}) = ${l.filter((x) => x).map(nb).join(' + ')}${l.filter((x) => x).length > 1 ? ` = ${nb(v)}` : ''}$.\n\n${haut ? `On peut aussi passer par le contraire, $1 - P(X \\leq ${k - 1})$ : le résultat est le même, aux arrondis près.` : `La valeur $X = ${k}$ est comprise, car « au plus » contient l'égalité.`}`);
  };
const espAffine = () => {
    let n, p, a, b, E; do { n = pick([20, 25, 40, 50, 80, 100, 200]); p = pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4]); a = pick([15, 20, 25, 30, 50, 80]); b = pick([100, 150, 200, 300, 500]); E = n * p; } while (arr(E, 1) !== arr(E, 6));
    const [d, c, u] = pick([['Un laboratoire analyse $n$ échantillons par jour. Chacun a la probabilité $p$ de devoir être refait, indépendamment des autres.', 'Une nouvelle analyse coûte $a$ €, et les frais fixes sont de $b$ € par jour.', 'échantillons à refaire'], ['Un centre programme $n$ rendez-vous par jour. Chacun a la probabilité $p$ d\'être annulé, indépendamment des autres.', 'Une annulation coûte $a$ €, et les frais fixes sont de $b$ € par jour.', 'annulations']]);
    const m = (t) => t.replace('$n$', `$${n}$`).replace('$p$', `$${nb(p)}$`).replace('$a$', `$${a}$`).replace('$b$', `$${b}$`);
    return ex('Coût moyen avec une loi binomiale', 'Calculer l\'espérance de aX + b', `${m(d)} ${m(c)}\n\n**Quel est le coût moyen par jour, en euros ?**`, a * E + b,
      `Note $X$ le nombre d'${u}. Quelle est sa loi, et son espérance ?`, '$E(X) = np$ et $E(aX + b) = a\\,E(X) + b$.',
      `$X$ suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$, donc $E(X) = ${n} \\times ${nb(p)} = ${nb(E)}$.\n\nCoût : $${a}X + ${b}$. Coût moyen : $${a} \\times ${nb(E)} + ${b} = ${nb(a * E + b)}$ €.\n\nLes frais fixes s'ajoutent une seule fois.`);
  };
const intervalleCum = (tier) => {
    let n, p, a, b, v; do { n = pick([10, 12, 15, 20]); p = pick([0.1, 0.2, 0.25, 0.3, 0.4]); a = rnd(1, 4); b = a + rnd(1, 4); v = cum(n, p, a, b); } while (!clair(v, 3) || v < 0.2);
    const [d, c] = sac(n), F = (k) => arr(cum(n, p, 0, k), 4), donne = tier === 2, w = arr(F(b) - F(a - 1), 4);
    return ex(donne ? 'Probabilité d\'un intervalle avec les cumulées' : 'Probabilité d\'un intervalle à la calculatrice', 'Utiliser les probabilités cumulées', donne ? `${d}. Le nombre $X$ de ${c} suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$. La calculatrice donne :\n\n| $k$ | ${[a - 1, a, b - 1, b].filter((x, i, l) => l.indexOf(x) === i).map((k) => `$${k}$`).join(' | ')} |\n|${' --- |'.repeat(1 + new Set([a - 1, a, b - 1, b]).size)}\n| $P(X \\leq k)$ | ${[a - 1, a, b - 1, b].filter((x, i, l) => l.indexOf(x) === i).map((k) => `$${nb(F(k))}$`).join(' | ')} |\n\n**Calcule $P(${a} \\leq X \\leq ${b})$ avec ces valeurs, sans arrondir.**` : `${d}, de façon indépendante. La probabilité d'un succès est $${nb(p)}$ ; $X$ est le nombre de ${c}.\n\n**Calcule $P(${a} \\leq X \\leq ${b})$.**${calc(3)}`, donne ? w : arr(v, 3),
      `De « au plus $${b}$ », il faut retirer les valeurs trop petites. Lesquelles ?`, `$P(${a} \\leq X \\leq ${b}) = P(X \\leq ${b}) - P(X \\leq ${a - 1})$ : la valeur $${a}$ doit rester.`,
      `$P(${a} \\leq X \\leq ${b}) = P(X \\leq ${b}) - P(X \\leq ${a - 1}) ${donne ? '=' : '\\approx'} ${nb(F(b))} - ${nb(F(a - 1))} ${donne ? '=' : '\\approx'} ${nb(donne ? w : arr(v, 3))}$.\n\nSoustraire $P(X \\leq ${a})$ retirerait à tort la valeur $${a}$.`);
  };
const jugerBinom = (tier) => {
    let n, p, k; do { n = pick([5, 6, 8, 10, 20]); p = pick([0.1, 0.2, 0.3, 0.4]); k = rnd(1, 3); } while (!clair(bin(n, p, k), 3) || !clair(1 - (1 - p) ** n, 3) || arr(1 - (1 - p) ** n, 3) === 1 || !clair(p ** k * (1 - p) ** (n - k), 3) || !clair(n * p ** k, 3));
    const [d, c] = sac(n), E = arr(n * p, 4), V = arr(n * p * (1 - p), 4);
    return juger('Loi binomiale : juger des calculs', 'Contrôler des calculs de loi binomiale', `${d}, de façon indépendante. Le nombre $X$ de ${c} suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$. Les valeurs approchées sont données au millième. Calculatrice utile.`,
      () => [
        C((y) => `$P(X = ${k}) \\approx ${y}$`, arr(bin(n, p, k), 3), [arr(p ** k * (1 - p) ** (n - k), 3), arr(cum(n, p, 0, k), 3)].filter((x) => x > 0 && x < 1), `$\\dbinom{${n}}{${k}} \\times ${nb(p)}${k > 1 ? `^{${k}}` : ''} \\times ${nb(1 - p)}^{${n - k}} \\approx ${nb(arr(bin(n, p, k), 3))}$.`),
        C((y) => `$P(X \\geq 1) \\approx ${y}$`, arr(1 - (1 - p) ** n, 3), [arr((1 - p) ** n, 3), arr(1 - p ** n, 3)].filter((x) => x > 0 && x < 1), `$1 - P(X = 0) = 1 - ${nb(1 - p)}^{${n}} \\approx ${nb(arr(1 - (1 - p) ** n, 3))}$.`),
        C((y) => `$E(X) = ${y}$`, E, [V, arr(n * (1 - p), 4)], `$E(X) = np = ${n} \\times ${nb(p)} = ${nb(E)}$.`),
        C((y) => `La variance de $X$ est $${y}$.`, V, [E, arr(E * E, 4), arr(n * p * p, 4)], `$np(1 - p) = ${nb(E)} \\times ${nb(1 - p)} = ${nb(V)}$.`),
        P(`Le nombre d'échecs suit la loi $\\mathcal{B}(${n} ; ${nb(1 - p)})$.`, true, `C'est la même expérience, où l'on compte l'autre issue, de probabilité $1 - ${nb(p)} = ${nb(1 - p)}$.`),
        P('$X$ prend toujours une valeur proche de son espérance.', false, 'L\'espérance est une moyenne sur un grand nombre d\'expériences : pour une seule, des valeurs éloignées sont possibles.'),
        P(`$P(X \\leq ${k}) = 1 - P(X \\geq ${k})$`, false, `Le contraire de $X \\leq ${k}$ est $X \\geq ${k + 1}$ : la valeur $${k}$ serait comptée des deux côtés.`)
      ], 'Repère $n$ et $p$, puis refais chaque calcul.', '$P(X = k) = \\dbinom{n}{k}p^{k}(1 - p)^{n - k}$ ; $E(X) = np$ ; $V(X) = np(1 - p)$.', tier === 2 ? 4 : 5);
  };
const jugerSituations = () => juger('Loi binomiale ou non : juger des situations', 'Reconnaître les conditions d\'une loi binomiale', 'Dans chaque situation, $X$ suit-elle une loi binomiale ? Une proposition est juste si **oui**.',
    () => [
      P('On lance $10$ fois un dé équilibré ; $X$ est le nombre de six.', true, '$10$ répétitions identiques et indépendantes, deux issues : six ou non.'),
      P('Le même test, dont la fiabilité est constante, est fait sur $50$ personnes choisies au hasard dans tout le pays ; $X$ est le nombre de tests positifs.', true, 'La population est très grande : les tirages se comportent comme des répétitions indépendantes.'),
      P('Une naissance donne une fille avec une probabilité constante ; $X$ est le nombre de filles parmi $20$ naissances sans lien entre elles.', true, 'Nombre de répétitions fixé, probabilité constante, indépendance.'),
      P('Deux parents porteurs sains d\'une même maladie récessive ont $4$ enfants ; $X$ est le nombre d\'enfants atteints, chacun ayant la probabilité $\\dfrac{1}{4}$ de l\'être.', true, 'À chaque naissance, le tirage recommence avec la même probabilité, sans mémoire.'),
      P('Un patient répond au hasard à $12$ questions à trois choix, dont un seul est juste ; $X$ est le nombre de bonnes réponses.', true, '$12$ répétitions indépendantes, de probabilité $\\dfrac{1}{3}$.'),
      P('Dans une chambre de $4$ patients, $X$ est le nombre de patients contaminés par une grippe qui se transmet entre eux.', false, 'La contamination de l\'un change la probabilité pour les autres : pas d\'indépendance.'),
      P('On fait passer des patients jusqu\'au premier test positif ; $X$ est le nombre de patients testés.', false, 'Le nombre de répétitions n\'est pas fixé à l\'avance.'),
      P('Dans un groupe de $10$ personnes, dont $3$ sont allergiques, on en choisit $4$ différentes ; $X$ est le nombre d\'allergiques.', false, 'Sans remise dans un petit groupe, la probabilité change à chaque tirage.'),
      P('On mesure la température de $20$ patients ; $X$ est la température moyenne.', false, '$X$ n\'est pas un nombre de succès.'),
      P('On compte le nombre $X$ d\'appels reçus par un service d\'urgence en une heure.', false, 'Il n\'y a pas un nombre fixé de répétitions à deux issues.'),
      P('$30$ patients d\'âges très différents reçoivent un traitement dont l\'efficacité dépend de l\'âge ; $X$ est le nombre de guérisons.', false, 'La probabilité de succès n\'est pas la même pour tous.')
    ], 'Vérifie quatre conditions : nombre de répétitions fixé, deux issues, même probabilité, indépendance.', 'Une contagion, un tirage sans remise dans un petit groupe ou un arrêt au premier succès font échouer une condition.');
const chaineBinom = () => {
    let n, p, k, a, b, c; do { n = pick([4, 5, 6, 8, 10]); p = pick([0.1, 0.2, 0.3, 0.4]); k = 2; a = arr(p ** 2, 4); b = arr((1 - p) ** (n - 2), 4); c = comb(n, 2); } while (!clair((1 - p) ** (n - 2), 4) || !clair((1 - p) ** n, 4) || !clair(c * a * b, 3) || !clair(c * a * arr((1 - p) ** n, 4), 3) || !clair(n * a * b, 3) || !clair(a * b, 3));
    const [d, x] = sac(n);
    return travail({
      sujet: 'loi binomiale', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité ?**\n\n*Calculatrice utile. Arrondir au millième.*',
      intro: `${d}, de façon indépendante. La probabilité d'un succès est $${nb(p)}$. On calcule la probabilité d'avoir exactement $2$ ${x}.`,
      etapes: [
        { juste: () => c, faux: () => n, dire: (v, f) => (f ? `nombre de chemins : $${v[0]}$` : `nombre de chemins : $\\dbinom{${n}}{2} = ${v[0]}$`), pourquoi: `Il faut choisir $2$ places parmi $${n}$ : il y a $\\dbinom{${n}}{2} = ${c}$ façons.` },
        { juste: () => a, dire: (v) => `$2$ succès : $${nb(p)}^{2} = ${nb(v[1])}$` },
        { juste: () => b, faux: () => arr((1 - p) ** n, 4), dire: (v, f) => `$${f ? n : n - 2}$ échecs : $${nb(1 - p)}^{${f ? n : n - 2}} \\approx ${nb(v[2])}$`, pourquoi: `Avec $2$ succès sur $${n}$ répétitions, il y a $${n} - 2 = ${n - 2}$ échecs.` },
        { juste: (v) => arr(v[0] * v[1] * v[2], 3), faux: (v) => arr(v[1] * v[2], 3), dire: (v, f) => (f ? `probabilité : $${nb(v[1])} \\times ${nb(v[2])} \\approx ${nb(v[3])}$` : `probabilité : $${v[0]} \\times ${nb(v[1])} \\times ${nb(v[2])} \\approx ${nb(v[3])}$`), pourquoi: 'C\'est la probabilité d\'un seul chemin : il faut multiplier par le nombre de chemins.' }
      ],
      indice: `Compte les succès et les échecs : le total doit faire $${n}$.`, indice2: `$P(X = 2) = \\dbinom{${n}}{2} \\times ${nb(p)}^{2} \\times ${nb(1 - p)}^{${n - 2}}$.`
    });
  };
const plage = () => {
    let n, p, E, sg; do { [n, p] = pick([[100, 0.2], [100, 0.5], [100, 0.1], [400, 0.5], [400, 0.1], [400, 0.2], [900, 0.5], [225, 0.2], [225, 0.1], [900, 0.1], [25, 0.2], [25, 0.5], [64, 0.5], [36, 0.5]]); E = n * p; sg = arr(Math.sqrt(n * p * (1 - p)), 4); } while (arr(sg, 2) !== sg);
    const bas = Math.random() < 0.5, [d, c] = sac(n);
    return ex('Plage habituelle d\'une loi binomiale', 'Utiliser l\'espérance et l\'écart type', `${d}, de façon indépendante ; la probabilité d'un succès est $${nb(p)}$. On considère comme habituel un nombre de ${c} compris entre $E(X) - 2\\sigma$ et $E(X) + 2\\sigma$.\n\n**Quelle est la borne ${bas ? 'inférieure' : 'supérieure'} de cette plage ?**`, bas ? E - 2 * sg : E + 2 * sg,
      'Calcule l\'espérance, puis la variance, puis l\'écart type.', '$E(X) = np$ et $\\sigma = \\sqrt{np(1 - p)}$ : n\'oublie pas la racine carrée.',
      `$E(X) = ${n} \\times ${nb(p)} = ${nb(E)}$.\n\n$V(X) = ${nb(E)} \\times ${nb(1 - p)} = ${nb(E * (1 - p))}$, donc $\\sigma = \\sqrt{${nb(E * (1 - p))}} = ${nb(sg)}$.\n\nPlage : de $${nb(E)} - 2 \\times ${nb(sg)} = ${nb(E - 2 * sg)}$ à $${nb(E)} + 2 \\times ${nb(sg)} = ${nb(E + 2 * sg)}$.\n\nUn résultat en dehors de cette plage est rare : il invite à vérifier la valeur de $p$.`);
  };
const retrouverP = () => {
    let n, p, q; do { n = rnd(2, 4); p = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]); q = arr((1 - p) ** n, 6); } while (String(q).length > 7);
    const [d, evt] = pick([[`Un appareil de contrôle est utilisé $${n}$ fois de suite. La probabilité de ne détecter aucune anomalie`, 'l\'appareil détecte une anomalie'], [`$${n}$ patients reçoivent le même traitement. La probabilité qu'aucun n'ait d'effet indésirable`, 'le patient ait un effet indésirable'], [`On prélève $${n}$ échantillons d'une eau de grand volume. La probabilité qu'aucun ne soit contaminé`, 'l\'échantillon soit contaminé']]);
    return ex('Retrouver la probabilité d\'un succès', 'Résoudre un problème inverse', `${d} est $${nb(q)}$. Les ${n === 2 ? 'deux' : n === 3 ? 'trois' : 'quatre'} résultats sont indépendants et de même probabilité.\n\n**Pour un seul essai, quelle est la probabilité $p$ que ${evt} ?**`, p,
      `Exprime $P(X = 0)$ en fonction de $p$, avec $n = ${n}$.`, `$(1 - p)^{${n}} = ${nb(q)}$ : prends la racine ${n === 2 ? 'carrée' : n === 3 ? 'cubique' : 'quatrième'}.`,
      `$P(X = 0) = (1 - p)^{${n}} = ${nb(q)}$.\n\nComme $1 - p \\geq 0$ : $1 - p = ${nb(q)}^{1/${n}} = ${nb(1 - p)}$, car $${nb(1 - p)}^{${n}} = ${nb(q)}$.\n\nDonc $p = 1 - ${nb(1 - p)} = ${nb(p)}$. Diviser $1 - ${nb(q)}$ par $${n}$ serait faux : les probabilités se multiplient.`);
  };
const surreservation = () => {
    let places, plus, p, v; do { places = pick([8, 10, 12, 15, 18]); plus = pick([1, 2]); p = pick([0.8, 0.85, 0.9]); v = cum(places + plus, p, places + 1, places + plus); } while (!clair(v, 3) || (places + plus) * p > places - 0.5);
    const n = places + plus;
    return ex('Surréserver des consultations', 'Calculer une probabilité dans une situation de décision', `Une consultation dispose de $${places}$ créneaux. Comme chaque patient se présente avec une probabilité de $${nb(p)}$, indépendamment des autres, on donne $${n}$ rendez-vous.\n\n**Quelle est la probabilité que trop de patients se présentent ?**${calc(3)}`, arr(v, 3),
      'Combien de patients présents faut-il pour dépasser les créneaux ?', `$X$, le nombre de patients présents, suit la loi $\\mathcal{B}(${n} ; ${nb(p)})$ ; on cherche $P(X > ${places})$.`,
      `$P(X > ${places}) = ${plus === 1 ? `P(X = ${n})` : `P(X = ${places + 1}) + P(X = ${n})`}$.\n\n${plus === 1 ? `$P(X = ${n}) = ${nb(p)}^{${n}} \\approx ${nb(arr(v, 3))}$.` : `$${n} \\times ${nb(p)}^{${n - 1}} \\times ${nb(1 - p)} + ${nb(p)}^{${n}} \\approx ${nb(arr(bin(n, p, n - 1), 4))} + ${nb(arr(p ** n, 4))}$, soit environ $${nb(arr(v, 3))}$.`}\n\nEn moyenne, $${n} \\times ${nb(p)} = ${nb(n * p)}$ patients se présentent : le dépassement est possible même si la moyenne est inférieure à $${places}$.`);
  };
const plusProbable = () => {
    let n, p, t; do { n = rnd(8, 40); p = pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.7]); t = (n + 1) * p; } while (Math.abs(t - Math.round(t)) < 0.03);
    const k = Math.floor(t), [d, c] = sac(n);
    return ex('Nombre de succès le plus probable', 'Comparer les probabilités d\'une loi binomiale', `${d}, de façon indépendante. La probabilité d'un succès est $${nb(p)}$ ; $X$ est le nombre de ${c}.\n\n**Quelle est la valeur de $X$ la plus probable ?**\n\n*Calculatrice utile.*`, k,
      `Calcule l'espérance : la valeur la plus probable est tout près.`, 'Compare $P(X = k)$ pour les entiers voisins de l\'espérance.',
      `$E(X) = ${n} \\times ${nb(p)} = ${nb(n * p)}$.\n\nÀ la calculatrice : ${[k - 1, k, k + 1].filter((x) => x >= 0 && x <= n).map((x) => `$P(X = ${x}) \\approx ${nb(arr(bin(n, p, x), 4))}$`).join(' ; ')}.\n\nLa plus grande est $P(X = ${k})$.${Number.isInteger(arr(n * p, 6)) ? '' : ' L\'espérance n\'est pas entière : elle n\'est donc pas une valeur possible de $X$.'}`, { placeholder: 'Un entier' });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-09'(tier) {
      return tire(tier, { 1: [chemins, traduire, probaChemin, batons], 2: [batons, espAffine, intervalleCum, jugerBinom], 3: [intervalleCum, jugerBinom, jugerSituations, chaineBinom, chaineBinom, plage], 4: [retrouverP, surreservation, plusProbable] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-09"] = "7f033f";
