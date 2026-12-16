// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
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
'sante-09': /dé équilibré|pièce|[Uu]rne|QCM|€|jeu /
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
(window.MathsChapitres = window.MathsChapitres || {})["sante-09"] = "f5caba";
