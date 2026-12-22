// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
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
Object.assign(DEDICATED, {
'pass-04'(t, id) {
      const k = t <= 2 ? R(0, 1) : R(1, 2);
      if (k === 0) {
        const n = pick([20, 50, 100, 200, 400]), p = pick([0.05, 0.1, 0.2, 0.25, 0.5]);
        const askV = t === 2 && Math.random() < 0.6;
        const ans = askV ? n * p * (1 - p) : n * p;
        return Q(id, t, askV ? 'Variance d\'une binomiale' : 'Espérance d\'une binomiale', 'Utiliser l\'espérance et la variance de la loi binomiale',
          `Chaque patient d'un service a une probabilité $${D(p)}$ de présenter un effet indésirable, indépendamment des autres. Sur $${n}$ patients, $X$ compte ceux qui le présentent. Calculer ${askV ? '$V(X)$' : '$E(X)$'}.`,
          `$${D(ans)}$`, askV ? [`$${D(n * p)}$`, `$${D(Math.sqrt(ans), 3)}$`, `$${D(n * p * p)}$`] : [`$${D(n * p * (1 - p))}$`, `$${D(n * (1 - p))}$`, `$${D(p)}$`],
          '$X$ suit la loi binomiale $\\mathcal{B}(n\\,;\\,p)$.',
          askV ? '$V(X) = np(1-p)$.' : '$E(X) = np$.',
          askV ? `$V(X) = ${n} \\times ${D(p)} \\times ${D(1 - p)} = ${D(ans)}$.` : `$E(X) = ${n} \\times ${D(p)} = ${D(ans)}$.`, inp(ans));
      }
      const lam = pick([0.5, 1, 1.5, 2, 2.5, 3, 4]);
      const kk = k === 1 ? 0 : pick([1, 2]);
      const fact = kk === 2 ? 2 : 1;
      const pr = Math.exp(-lam) * lam ** kk / fact;
      const F3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
      return Q(id, t, 'Loi de Poisson', 'Calculer une probabilité avec la loi de Poisson',
        `Le nombre d'admissions aux urgences pédiatriques entre 3 h et 4 h du matin suit la loi de Poisson de paramètre $\\lambda = ${D(lam)}$. Calculer la probabilité d'avoir exactement ${kk === 0 ? 'zéro admission' : kk === 1 ? 'une admission' : 'deux admissions'}, arrondie au millième.`,
        `$${F3(pr)}$`, [`$${F3(Math.exp(-lam) * lam ** (kk + 1) / (kk + 1))}$`, `$${F3(1 - pr)}$`, `$${F3(Math.exp(-1 / lam))}$`],
        '$P(X = k) = e^{-\\lambda}\\,\\dfrac{\\lambda^{k}}{k!}$.',
        `Ici $k = ${kk}$, donc $P(X = ${kk}) = e^{-${D(lam)}} \\times \\dfrac{${D(lam)}^{${kk}}}{${kk}!}$.`,
        `$P(X = ${kk}) = e^{-${D(lam)}} \\times \\dfrac{${D(lam)}^{${kk}}}{${fact}} \\approx ${F3(pr)}$.`, inp(pr, 3));
    }
});
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const THEMES = {};
const LYC_EXCLUDE = {
'pass-04': /dé équilibré|pièce|[Uu]rne|QCM|€|jeu |[Uu]sine|tireur|vente|[Rr]oue |colis/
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
'pass-04': ['TS1']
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
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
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
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const comb = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };
const bin = (n, p, k) => comb(n, k) * p ** k * (1 - p) ** (n - k);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const frac = (a, b) => { const d = pgcd(a, b); return { t: `${a / d}/${b / d}`, l: `\\dfrac{${a / d}}{${b / d}}` }; };
const FI = '\n\n*Donner une fraction irréductible.*';
const poi = (l, k) => { let x = Math.exp(-l); for (let i = 1; i <= k; i++) x *= l / i; return x; };
const CP = ['appels reçus par le SAMU', 'admissions aux urgences', 'demandes d\'analyses urgentes', 'arrivées d\'ambulances'];
const autreDuree = () => {
    let l, d, e, v; const [u, U] = pick([['minutes', 60], ['heures', 24]]); do { l = rnd(2, 30); d = pick(U === 60 ? [10, 15, 20, 30, 45, 90, 120] : [2, 4, 6, 8, 12, 36, 48]); v = l * d / U; } while (arr(v, 2) !== G.roundNum(v, 8));
    e = U === 60 ? 'par heure' : 'par jour';
    return ex('Paramètre pour une autre durée', 'Adapter le paramètre d\'une loi de Poisson', `Le nombre d'événements (${pick(CP)}) suit une loi de Poisson, avec en moyenne $${l}$ événements ${e}, à un rythme constant.\n\n**Quel est le paramètre de la loi suivie par le nombre d'événements en $${d}$ ${u} ?**`, v,
      'Convertis d\'abord la durée dans l\'unité du rythme.', 'Le paramètre est proportionnel à la durée d\'observation.',
      `$${d}$ ${u} représentent $\\dfrac{${d}}{${U}}$ de ${U === 60 ? 'l\'heure' : 'la journée'}.\n\n$\\lambda = ${l} \\times \\dfrac{${d}}{${U}} = ${nb(v)}$.\n\nC'est aussi le nombre moyen d'événements attendus pendant cette durée. Il n'a pas à être entier.`);
  };
const ecartBin = () => {
    const [n, p] = pick([[100, 0.5], [100, 0.1], [100, 0.2], [400, 0.5], [400, 0.1], [400, 0.2], [900, 0.1], [225, 0.2], [225, 0.36], [25, 0.2], [25, 0.36], [75, 0.25], [48, 0.25], [300, 0.25], [150, 0.4], [600, 0.4], [96, 0.4], [54, 1 / 3], [84, 0.3], [100, 0.9], [100, 0.8], [64, 0.5], [36, 0.5]]), v = n * p * (1 - p), sg = Math.sqrt(v), P0 = p === 1 / 3 ? '\\dfrac{1}{3}' : nb(p), Q0 = p === 1 / 3 ? '\\dfrac{2}{3}' : nb(arr(1 - p, 4));
    if (arr(sg, 2) !== G.roundNum(sg, 7)) return ecartBin();
    return ex('Écart type d\'une loi binomiale', 'Calculer un écart type', `Chacun des $${n}$ patients d'un groupe présente un effet indésirable avec la probabilité $${P0}$, indépendamment des autres. $X$ est le nombre de patients concernés.\n\n**Quel est l'écart type de $X$ ?**`, sg,
      'Commence par la variance.', '$V(X) = np(1 - p)$, puis $\\sigma = \\sqrt{V(X)}$.',
      `$V(X) = ${n} \\times ${P0} \\times ${Q0} = ${nb(arr(v, 6))}$.\n\n$\\sigma(X) = \\sqrt{${nb(arr(v, 6))}} = ${nb(arr(sg, 6))}$ patients.\n\nL'écart type est dans la même unité que $X$ ; il indique la fluctuation habituelle autour de la moyenne $${nb(arr(n * p, 6))}$.`);
  };
const varCombi = () => {
    const a = pick([1, 1, 2, 3]), b = pick([1, 2, 3]), m = Math.random() < 0.6, x = rnd(1, 9), y = rnd(1, 9), k = (c) => (c === 1 ? '' : c), v = a * a * x + b * b * y, z = `${k(a)}X ${m ? '-' : '+'} ${k(b)}Y`;
    const ca = (c, w) => (c === 1 ? `${w}` : `${c}^{2} \\times ${w}`);
    return ex('Variance d\'une combinaison', 'Appliquer les règles sur les variances', `Deux mesures $X$ et $Y$ sont **indépendantes**, avec $V(X) = ${x}$ et $V(Y) = ${y}$.\n\n**Calcule $V(${z})$.**`, v,
      'Un coefficient devant une variable agit sur la variance par son carré.', `$V(aX + bY) = a^{2}V(X) + b^{2}V(Y)$ quand $X$ et $Y$ sont indépendantes, quel que soit le signe de $b$.`,
      `$V(${z}) = ${ca(a, 'V(X)')} + ${ca(b, 'V(Y)')} = ${ca(a, x)} + ${ca(b, y)} = ${v}$.\n\n${m ? 'Soustraire deux mesures incertaines additionne leurs variances : une variance ne se retranche jamais ici.' : 'Les variances s\'additionnent parce que les variables sont indépendantes.'}`);
  };
const espTableau = () => {
    const n = rnd(3, 4), x = Array.from({ length: n + 1 }, (_, i) => i), c = x.map(() => rnd(1, 9)), s = c.reduce((a, b) => a + b, 0), p = c.map((y) => Math.round(y / s * 20) / 20), d = arr(1 - p.reduce((a, b) => a + b, 0), 2); p[0] = arr(p[0] + d, 2);
    if (p.some((y) => y <= 0)) return espTableau();
    const j = rnd(1, n), E = arr(x.reduce((a, y, i) => a + y * p[i], 0), 4), E2 = x.reduce((a, y, i) => a + y * y * p[i], 0), V = arr(E2 - E * E, 6), va = Math.random() < 0.5, [o, w] = pick([['le nombre de crises de migraine par semaine', 'crises'], ['le nombre de réveils nocturnes', 'réveils'], ['le nombre de prises oubliées par semaine', 'oublis']]);
    const T0 = tableau(x, '$k$', p.map((y, i) => (i === j ? 'q' : nb(y))), '$P(X = k)$'), sm = (f) => x.filter((y) => y > 0).map((y) => f(y, p[y])).join(' + ');
    const deb = `$q = 1 - (${p.filter((y, i) => i !== j).map(nb).join(' + ')}) = ${nb(p[j])}$.\n\n$E(X) = ${sm((y, z) => `${y} \\times ${nb(z)}`)} = ${nb(E)}$ (le terme $k = 0$ ne compte pas).`;
    if (va) return ex('Loi donnée par un tableau : variance', 'Calculer une variance', `$X$ est ${o} d'un patient. Sa loi est donnée par le tableau, où $q$ est à déterminer.\n\n${T0}\n\n**Calcule la variance de $X$.**\n\n*Calculatrice utile. Donner la valeur exacte.*`, V, 'Trouve d\'abord $q$, puis l\'espérance.', 'La somme des probabilités vaut $1$. Ensuite, $V(X) = E(X^{2}) - E(X)^{2}$.',
      `${deb}\n\n$E(X^{2}) = ${sm((y, z) => `${y}^{2} \\times ${nb(z)}`.replace('1^{2} \\times ', '1 \\times '))} = ${nb(arr(E2, 4))}$.\n\n$V(X) = ${nb(arr(E2, 4))} - ${nb(E)}^{2} = ${nb(V)}$.\n\nAttention : $E(X^{2})$ n'est pas égale à $E(X)^{2}$.`);
    return ex('Loi donnée par un tableau : espérance', 'Calculer une espérance', `$X$ est ${o} d'un patient. Sa loi est donnée par le tableau, où $q$ est à déterminer.\n\n${T0}\n\n**Calcule l'espérance de $X$.**`, E, 'Trouve d\'abord $q$.', 'La somme des probabilités vaut $1$, et $E(X) = \\sum k\\,P(X = k)$.', `${deb}\n\nSur un grand nombre de patients, on attend en moyenne $${nb(E)}$ ${w} par patient.`);
  };
const jugerBin = () => {
    let n, p, q0; do { n = pick([4, 5, 6, 8, 10]); p = pick([0.1, 0.2, 0.3, 0.4]); q0 = (1 - p) ** n; } while (!clair(q0, 2) || !clair(1 - q0, 2) || !clair(bin(n, p, 1), 2) || !clair(bin(n, p, 2), 2));
    const q = arr(1 - p, 2), k = 2;
    return juger('Loi binomiale : juger des affirmations', 'Exploiter une loi binomiale', `Un traitement provoque des nausées chez $${nb(100 * p)}$ % des patients. On l'administre à $${n}$ patients, indépendants les uns des autres. $X$ est le nombre de patients qui ont des nausées. Les valeurs approchées sont données au centième. Calculatrice utile.`,
      () => [
        C((y) => `$P(X = 0) \\approx ${y}$`, arr(q0, 2), [arr(p ** n, 2), arr(1 - n * p, 2)].filter((y) => y > 0), `$${nb(q)}^{${n}} \\approx ${nb(arr(q0, 2))}$ : aucun des $${n}$ patients n'a de nausées.`),
        C((y) => `La probabilité qu'au moins un patient ait des nausées est d'environ $${y}$.`, arr(1 - q0, 2), [arr(Math.min(n * p, 1), 2), p], `$1 - ${nb(q)}^{${n}} \\approx ${nb(arr(1 - q0, 2))}$. Additionner $${n}$ fois $${nb(p)}$ compterait plusieurs fois les mêmes cas.`),
        C((y) => `$P(X = ${k}) \\approx ${y}$`, arr(bin(n, p, k), 2), [arr(p * p, 2), arr(p ** k * q ** (n - k), 2)].filter((y) => y > 0), `$\\dbinom{${n}}{${k}} \\times ${nb(p)}^{${k}} \\times ${nb(q)}^{${n - k}} \\approx ${nb(arr(bin(n, p, k), 2))}$.`),
        C((y) => `$E(X) = ${y}$`, arr(n * p, 4), [arr(n * p * q, 4), Math.round(n * p) + 1], `$np = ${n} \\times ${nb(p)} = ${nb(arr(n * p, 4))}$.`),
        C((y) => `$V(X) = ${y}$`, arr(n * p * q, 4), [arr(n * p, 4), arr(p * q, 4)], `$np(1 - p) = ${n} \\times ${nb(p)} \\times ${nb(q)} = ${nb(arr(n * p * q, 4))}$.`),
        P('Si les patients étaient tous de la même famille, le modèle binomial resterait valable à coup sûr.', false, 'Des patients apparentés peuvent réagir de façon semblable : l\'indépendance ne serait plus assurée.')
      ], 'Repère $n$, $p$ et ce qu\'est un succès ; un succès n\'est pas forcément une bonne nouvelle.', '$P(X = k) = \\dbinom{n}{k}p^{k}(1 - p)^{n - k}$, $E(X) = np$, $V(X) = np(1 - p)$.');
  };
const batonsLoi = (p) => {
    const ym = Math.ceil((Math.max(...p) + 0.02) * 20) / 20, py = ym > 0.3 ? 0.1 : 0.05, w = 440, h = 270, X = (k) => 70 + k * 350 / (p.length - 1 || 1), Y = (y) => 225 - y / ym * 185; let b = '';
    for (let y = 0; y <= ym + 1e-9; y += py) b += L(45, Y(y), 430, Y(y), { c: SOFT, w: 0.5 }) + T(40, Y(y) + 4.5, dec(y), { c: SOFT, a: 'end' });
    p.forEach((y, k) => { b += L(X(k), Y(0), X(k), Y(y), { c: BLEU, w: 9 }) + T(X(k), Y(y) - 6, dec(y), { s: 12 }) + T(X(k), 243, String(k)); });
    return svg(w, h, `Diagramme en bâtons de la loi de X. ${p.map((y, k) => `P(X = ${k}) = ${dec(y)}`).join(' ; ')}.`, b + L(45, 225, 430, 225) + T(430, 262, 'k', { a: 'end' }));
  };
const lireLoi = () => {
    let p; do { const n = rnd(5, 6), c = Array.from({ length: n + 1 }, (_, i) => bin(n, rnd(25, 55) / 100, i)), s = c.reduce((a, b) => a + b, 0); p = c.map((x) => Math.max(0.01, arr(x / s, 2))); p[2] = arr(p[2] + 1 - p.reduce((a, b) => a + b, 0), 2); } while (p[2] < 0.1);
    const n = p.length - 1, som = (a, b) => p.slice(a, b + 1).map(nb).join(' + '), k = rnd(1, n - 2), l = rnd(k + 1, n - 1), [d, a, b] = pick([[`P(X \\geq ${k + 1})`, k + 1, n], [`P(X > ${k})`, k + 1, n], [`P(X < ${k + 1})`, 0, k], [`P(X \\leq ${k})`, 0, k], [`P(${k} \\leq X \\leq ${l})`, k, l], [`P(${k} < X \\leq ${l})`, k + 1, l]]);
    const v = arr(p.slice(a, b + 1).reduce((x, y) => x + y, 0), 2);
    return ex('Lire une loi sur un diagramme en bâtons', 'Calculer une probabilité cumulée', `$X$ est le nombre de lits libres un matin donné dans un service.${batonsLoi(p)}**Calcule $${d}$.**`, v,
      'Repère les valeurs de $k$ concernées : la borne est-elle comprise ?', '« $\\geq$ » et « $\\leq$ » comprennent la borne ; « $<$ » et « $>$ » l\'excluent.',
      `Valeurs concernées : ${a === b ? `$${a}$ seulement` : `de $${a}$ à $${b}$`}.\n\n$${d} = ${som(a, b)}${a === b ? '' : ` = ${nb(v)}`}$.\n\nPour une variable à valeurs entières, oublier ou ajouter une borne change le résultat.`);
  };
const poissonAuMoins = () => {
    let l, d, m, v; do { l = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5]); d = rnd(2, 5); m = arr(l * d, 4); v = 1 - Math.exp(-m); } while (!clair(v, 2) || v > 0.985);
    return ex('Au moins un événement, sur une autre durée', 'Combiner changement de durée et événement contraire', `Dans un hôpital, on enregistre en moyenne $${nb(l)}$ infections graves par semaine. Le nombre de cas suit une loi de Poisson.\n\n**Quelle est la probabilité d'observer au moins un cas en $${d}$ semaines ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      `Quel est le nombre moyen de cas en $${d}$ semaines ?`, 'Passe par le contraire : $P(X \\geq 1) = 1 - P(X = 0) = 1 - e^{-\\lambda}$.',
      `En $${d}$ semaines : $\\lambda = ${d} \\times ${nb(l)} = ${nb(m)}$.\n\n$P(X = 0) = e^{-${nb(m)}} \\approx ${nb(arr(Math.exp(-m), 3))}$.\n\n$P(X \\geq 1) \\approx 1 - ${nb(arr(Math.exp(-m), 3))}$, soit environ $${nb(arr(v, 2))}$.\n\nUne série sans aucun cas n'est donc pas une preuve que le risque a disparu.`);
  };
const jugerPoisson = () => {
    let l, a, b; do { l = pick([1, 2, 3, 4]); a = Math.exp(-l); b = a * l; } while (!clair(a, 3) || !clair(b, 3));
    const l2 = 2 * l, d3 = (x) => arr(x, 3);
    return juger('Loi de Poisson : juger des affirmations', 'Exploiter une loi de Poisson', `Un service reçoit en moyenne $${l}$ urgence${l > 1 ? 's' : ''} par heure. Le nombre $X$ d'urgences en une heure suit une loi de Poisson ; les urgences arrivent indépendamment, à un rythme constant. Calculatrice utile.`,
      () => [
        C((y) => `$P(X = 0) \\approx ${y}$`, d3(a), [d3(1 / (l + 1)), d3(1 - a)], `$e^{-${l}} \\approx ${nb(d3(a))}$.`),
        C((y) => `$P(X \\leq 1) \\approx ${y}$`, arr(a + b, 2), [arr(b, 2), arr(1 - a, 2)].filter((y) => y !== arr(a + b, 2)), `$e^{-${l}} + ${l}\\,e^{-${l}} = ${l + 1}\\,e^{-${l}} \\approx ${nb(arr(a + b, 2))}$.`.replace('+ 1\\,e', '+ e')),
        C((y) => `L'écart type de $X$ est d'environ $${y}$.`, arr(Math.sqrt(l), 2), [l * l, l / 2, l === 1 ? 2 : l], `La variance vaut $${l}$, donc l'écart type vaut $\\sqrt{${l}} ${eg(Math.sqrt(l), 2)}$.`),
        C((y) => `Le nombre d'urgences en deux heures suit une loi de Poisson de paramètre $${y}$.`, l2, [l, l * l === l2 ? l + 3 : l * l], `Le paramètre est proportionnel à la durée : $2 \\times ${l} = ${l2}$.`),
        P('La probabilité de n\'avoir aucune urgence en deux heures est le carré de celle de n\'en avoir aucune en une heure.', true, `$e^{-${l2}} = \\left(e^{-${l}}\\right)^{2}$ : les deux heures sont indépendantes.`),
        P('Après une heure sans urgence, l\'heure suivante sera probablement plus chargée que d\'habitude.', false, 'Les arrivées sont indépendantes : l\'heure passée ne change rien à la loi de l\'heure suivante.'),
        P('$X$ ne peut pas dépasser $24$.', false, 'Une variable de Poisson n\'a pas de valeur maximale ; les grandes valeurs sont seulement très peu probables.')
      ].filter((x) => clair(a + b, 2) || !/leq 1/.test(x.t)), 'Le paramètre se lit directement dans l\'énoncé.', '$P(X = k) = e^{-\\lambda}\\dfrac{\\lambda^{k}}{k!}$ ; $E(X) = V(X) = \\lambda$.');
  };
const choisirLoi = () => juger('Choisir une loi : juger des modélisations', 'Vérifier les hypothèses d\'un modèle', 'Un étudiant propose une loi pour modéliser plusieurs situations.',
    () => [
      P('Nombre de garçons parmi $6$ naissances sans jumeaux : loi binomiale de paramètres $6$ et $0{,}51$ environ.', true, 'Six épreuves indépendantes, deux issues, la même probabilité à chaque fois.'),
      P('Nombre d\'appels reçus par un centre antipoison entre $14$ h et $15$ h, à rythme constant : loi de Poisson.', true, 'On compte des événements indépendants sur une durée, sans nombre maximal d\'essais.'),
      P('Nombre de désintégrations détectées en une seconde dans un échantillon de longue demi-vie : loi de Poisson.', true, 'Les noyaux sont très nombreux et chacun a une très faible probabilité de se désintégrer.'),
      P('Nombre de patients guéris parmi $40$ patients tirés au sort et indépendants, tous traités de la même façon : loi binomiale.', true, 'Le nombre d\'essais est fixé, et chaque patient a la même probabilité de guérir.'),
      P('Nombre de mutations dans un long brin d\'ADN, chaque base ayant une très faible probabilité de muter indépendamment : loi de Poisson en bonne approximation.', true, '$n$ est très grand, $p$ très petit et $np$ modéré.'),
      P('Nombre de malades parmi les $4$ membres d\'une famille, pour une grippe très contagieuse : loi binomiale.', false, 'Les membres d\'une famille se contaminent : les épreuves ne sont pas indépendantes.'),
      P('Nombre de femmes parmi $5$ dossiers tirés sans remise dans une pile de $12$ : loi binomiale.', false, 'Sans remise dans une petite pile, la probabilité change à chaque tirage.'),
      P('Nombre d\'examens à faire jusqu\'au premier résultat positif : loi binomiale.', false, 'Le nombre d\'épreuves n\'est pas fixé à l\'avance.'),
      P('Nombre de patients présentant un effet indésirable parmi $20$, avec une probabilité de $0{,}4$ : loi de Poisson de paramètre $8$ en bonne approximation.', false, 'L\'effet n\'est pas rare : la variance binomiale est $4{,}8$, loin de $8$.'),
      P('Nombre d\'admissions par heure aux urgences sur toute une journée, nuit comprise : même loi de Poisson à chaque heure.', false, 'Le rythme change entre le jour et la nuit : le paramètre n\'est pas constant.'),
      P('Concentration de fer dans le sang d\'un patient : loi binomiale.', false, 'C\'est une grandeur continue, pas un nombre de succès.')
    ], 'Pour chaque cas : le nombre d\'essais est-il fixé ? Les essais sont-ils indépendants ? La probabilité est-elle la même ?', 'Binomiale : $n$ essais identiques et indépendants. Poisson : événements rares et indépendants, à rythme constant.');
const chaineSigma = () => {
    const [x, y] = pick([[3, 4], [5, 12], [8, 6], [6, 8], [9, 12], [12, 5], [8, 15], [4, 3], [1.5, 2], [2.4, 1.8]]), S = Math.sqrt(x * x + y * y), a = nb(x), b = nb(y);
    return travail({
      sujet: 'écart type d\'une somme', corriger: Math.random() < 0.5 && '**Quel est le bon écart type du total ?**',
      intro: `La durée d'une opération se décompose en deux phases indépendantes, d'écarts types $${a}$ min et $${b}$ min. On cherche l'écart type de la durée totale.`,
      etapes: [
        { juste: () => arr(x * x, 4), faux: () => arr(2 * x, 4), dire: (v, f) => (f ? `variance de la première phase : $2 \\times ${a} = ${nb(v[0])}$` : `variance de la première phase : $${a}^{2} = ${nb(v[0])}$`), pourquoi: 'La variance est le **carré** de l\'écart type, pas son double.' },
        { juste: () => arr(y * y, 4), dire: (v) => `variance de la seconde phase : $${b}^{2} = ${nb(v[1])}$` },
        { juste: (v) => arr(v[0] + v[1], 4), faux: (v) => arr((v[0] + v[1]) / 2, 4), dire: (v, f) => (f ? `variance du total : $(${nb(v[0])} + ${nb(v[1])}) \\div 2 = ${nb(v[2])}$` : `variance du total : $${nb(v[0])} + ${nb(v[1])} = ${nb(v[2])}$`), pourquoi: 'Pour deux variables indépendantes, les variances **s\'additionnent** : on n\'en fait pas la moyenne.' },
        { juste: (v) => arr(Math.sqrt(v[2]), 2), faux: (v) => v[2], dire: (v, f) => (f ? `écart type du total : $${nb(v[3])}$` : `écart type du total : $\\sqrt{${nb(v[2])}} ${eg(Math.sqrt(v[2]), 2)}$`), pourquoi: 'Ce nombre est une variance, en minutes au carré. Il reste à prendre la racine carrée.' }
      ],
      indice: 'Vérifie à chaque ligne s\'il s\'agit d\'une variance ou d\'un écart type.', indice2: '$V(X + Y) = V(X) + V(Y)$ pour des variables indépendantes ; $\\sigma = \\sqrt{V}$.',
      controle: `L'écart type du total, $${nb(S)}$ min, est plus petit que la somme $${nb(arr(x + y, 4))}$ min : les écarts se compensent en partie.`
    });
  };
const suivant = () => {
    let l, k, a, v; do { l = pick([1.5, 2, 2.5, 3, 4, 5, 6]); k = rnd(1, 5); a = arr(poi(l, k), 4); v = a * l / (k + 1); } while (!clair(v, 3) || arr(v, 3) !== arr(poi(l, k + 1), 3) || v < 0.02);
    return ex('D\'une probabilité de Poisson à la suivante', 'Exploiter la formule de la loi de Poisson', `$X$ suit une loi de Poisson de paramètre $${nb(l)}$. On a déjà calculé $P(X = ${k}) \\approx ${nb(a)}$.\n\n**Déduis-en $P(X = ${k + 1})$ avec une seule multiplication et une seule division.**${calc(3)}`, arr(v, 3),
      `Écris les deux formules et forme le quotient $\\dfrac{P(X = ${k + 1})}{P(X = ${k})}$.`, `$${k + 1}! = ${k + 1} \\times ${k}!$ et $\\lambda^{${k + 1}} = \\lambda \\times \\lambda^{${k}}$ : le quotient vaut $\\dfrac{\\lambda}{${k + 1}}$.`,
      `$\\dfrac{P(X = ${k + 1})}{P(X = ${k})} = \\dfrac{\\lambda}{${k + 1}} = \\dfrac{${nb(l)}}{${k + 1}}$.\n\n$P(X = ${k + 1}) \\approx ${nb(a)} \\times ${nb(l)} \\div ${k + 1} \\approx ${nb(arr(v, 3))}$.\n\nLes probabilités augmentent tant que $k + 1 < \\lambda$, puis diminuent : la loi est concentrée autour de $\\lambda$.`);
  };
const jugerApprox = () => {
    const [n, p] = pick([[200, 0.01], [500, 0.002], [1000, 0.003], [400, 0.005], [150, 0.02], [250, 0.01], [100, 0.03]]), l = arr(n * p, 4), a = Math.exp(-l), v2 = arr(n * p * (1 - p), 4), t = 1 - a - l * a;
    if (!clair(a, 3) || !clair(1 - a, 2) || !clair(t, 2)) return jugerApprox();
    return juger('Approcher une loi : juger des affirmations', 'Justifier une approximation', `Un effet indésirable touche un patient traité avec la probabilité $${nb(p)}$. On traite $${nb(n)}$ patients, indépendants les uns des autres. $X$ est le nombre de patients touchés. Calculatrice utile.`,
      () => [
        P('La loi exacte de $X$ est une loi binomiale.', true, `$${nb(n)}$ épreuves indépendantes, de même probabilité $${nb(p)}$.`),
        C((y) => `$X$ peut être approchée par une loi de Poisson de paramètre $${y}$.`, l, [p, v2 === l ? 1 : arr(l * 10, 4)], `$n$ est grand et $p$ petit : on garde la même moyenne, $np = ${nb(l)}$.`),
        C((y) => `Avec l'approximation, $P(X = 0) \\approx ${y}$.`, arr(a, 3), [arr(l * a, 3) === arr(a, 3) ? arr(1 - a, 3) : arr(l * a, 3), arr(1 - a, 3)], `$e^{-${nb(l)}} \\approx ${nb(arr(a, 3))}$.`),
        C((y) => `Avec l'approximation, la probabilité d'au moins deux patients touchés est d'environ $${y}$.`, arr(t, 2), [arr(1 - a, 2), arr(l * l / 2 * a, 2)], `$1 - e^{-${nb(l)}} - ${l === 1 ? '' : `${nb(l)}\\,`}e^{-${nb(l)}} \\approx ${nb(arr(t, 2))}$.`),
        P('L\'approximation serait meilleure si l\'effet touchait un patient sur deux.', false, 'Elle demande un événement rare. Avec $p = 0{,}5$, la variance $np(1 - p)$ serait très différente de $np$.'),
        P(`La variance exacte de $X$ est légèrement inférieure à $${nb(l)}$.`, true, `$np(1 - p) = ${nb(l)} \\times ${nb(arr(1 - p, 4))} = ${nb(v2)}$.`),
        P(`Si l'on n'observe aucun effet sur $${nb(n)}$ patients, on peut affirmer que le traitement n'en provoque jamais.`, false, `Même avec ce risque, on n'observerait rien avec une probabilité d'environ $${nb(arr(a, 2))}$.`)
      ], 'Compare $n$ et $p$ : beaucoup d\'essais, événement rare ?', 'Si $n$ est grand et $p$ petit, $\\mathcal{B}(n ; p)$ est proche de $\\mathcal{P}(np)$.');
  };
const lambdaP0 = () => {
    let p, l, v; do { p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]); l = -Math.log(p / 100); v = p / 100 * l; } while (!clair(v, 2) || !clair(l, 2));
    const a = Math.random() < 0.5;
    return ex(a ? 'Du nombre de jours sans admission à la moyenne' : 'Un seul événement, sans connaître la moyenne', 'Retrouver un paramètre', `Le nombre quotidien d'admissions pour ${pick(['traumatisme crânien', 'intoxication', 'brûlure grave'])} suit une loi de Poisson. Il n'y a aucune admission $${p}$ % des jours.\n\n**${a ? 'Quel est le nombre moyen d\'admissions par jour ?' : 'Quelle est la probabilité d\'avoir exactement une admission un jour donné ?'}**\n\n*Calculatrice utile. Arrondir au centième.*`, a ? arr(l, 2) : arr(v, 2),
      'Le pourcentage donné est la probabilité d\'une valeur particulière de $X$.', 'Résous $e^{-\\lambda} = P(X = 0)$ avec le logarithme népérien.',
      `$P(X = 0) = e^{-\\lambda} = ${nb(p / 100)}$, donc $\\lambda = -\\ln(${nb(p / 100)}) ${eg(l, 3)}$.\n\n${a ? `Le nombre moyen d'admissions par jour est d'environ $${nb(arr(l, 2))}$.` : `$P(X = 1) = \\lambda e^{-\\lambda} \\approx ${nb(arr(l, 3))} \\times ${nb(p / 100)}$, soit environ $${nb(arr(v, 2))}$.`}\n\nUne seule fréquence suffit pour connaître toute la loi, parce qu'elle n'a qu'un paramètre.`);
  };
const deuxSources = () => {
    const a = rnd(1, 6), b = rnd(1, 6), n = rnd(2, 4), f = frac(a ** n, (a + b) ** n), k = Math.random() < 0.5, g = frac(n * a * b ** (n - 1), (a + b) ** n);
    if (a === b || pgcd(a, b) > 1) return deuxSources();
    return ex(k ? 'Origine d\'un appel parmi plusieurs' : 'Origine commune de plusieurs appels', 'Conditionner par un total', `Un centre reçoit, par heure, en moyenne $${a}$ appel${a > 1 ? 's' : ''} du secteur Nord et $${b}$ du secteur Sud. Les deux nombres suivent des lois de Poisson indépendantes. Il a reçu exactement $${n}$ appels en une heure.\n\n**Quelle est la probabilité que ${k ? 'l\'un d\'eux exactement vienne' : 'tous viennent'} du secteur Nord ?**${FI}`, k ? g.t : f.t,
      'Sachant qu\'un appel a eu lieu, quelle est la probabilité qu\'il vienne du Nord ?', `Chaque appel vient du Nord avec la probabilité $\\dfrac{${a}}{${a + b}}$, indépendamment des autres : une loi binomiale apparaît.`,
      `Le total suit une loi de Poisson de paramètre $${a} + ${b} = ${a + b}$.\n\nChaque appel vient du Nord avec la probabilité $\\dfrac{${a}}{${a + b}}$. Sachant qu'il y a $${n}$ appels, le nombre d'appels du Nord suit donc une loi binomiale de paramètres $${n}$ et $\\dfrac{${a}}{${a + b}}$.\n\n${k ? `$\\dbinom{${n}}{1} \\times \\dfrac{${a}}{${a + b}} \\times ${n === 2 ? `\\dfrac{${b}}{${a + b}}` : `\\left(\\dfrac{${b}}{${a + b}}\\right)^{${n - 1}}`} = ${g.l}$.` : `$\\left(\\dfrac{${a}}{${a + b}}\\right)^{${n}} = ${f.l}$.`}\n\nLe même raisonnement sert à attribuer des événements à deux sources, par exemple des désintégrations à deux isotopes.`, { placeholder: 'a/b' });
  };
const ordreEsp = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer l\'espérance d\'une loi de Poisson', competence: 'Ordonner une démonstration', sujet: '$X$ suit une loi de Poisson de paramètre $\\lambda$. On veut démontrer que $E(X) = \\lambda$.',
    etapes: ['Par définition, $E(X) = \\displaystyle\\sum_{k \\geq 0} k\\,e^{-\\lambda}\\dfrac{\\lambda^{k}}{k!}$, et le terme $k = 0$ est nul.', 'Pour $k \\geq 1$, on simplifie $\\dfrac{k}{k!} = \\dfrac{1}{(k-1)!}$ : $E(X) = e^{-\\lambda}\\displaystyle\\sum_{k \\geq 1} \\dfrac{\\lambda^{k}}{(k-1)!}$.', 'On met un facteur $\\lambda$ devant la somme et on pose $j = k - 1$ : $E(X) = \\lambda e^{-\\lambda}\\displaystyle\\sum_{j \\geq 0} \\dfrac{\\lambda^{j}}{j!}$.', 'La somme restante vaut $e^{\\lambda}$, donc $E(X) = \\lambda e^{-\\lambda} e^{\\lambda} = \\lambda$.'],
    retenir: 'La même méthode, appliquée à $k(k-1)$, donne $V(X) = \\lambda$.', indice: 'La simplification de la factorielle vient avant le changement d\'indice.'
  }) : G._orderQuestion({
    titre: 'Démontrer la variance d\'une loi binomiale', competence: 'Ordonner une démonstration', sujet: '$X$ compte les succès dans $n$ épreuves indépendantes de probabilité $p$. On veut démontrer que $V(X) = np(1 - p)$.',
    etapes: ['On écrit $X = X_1 + \\dots + X_n$, où $X_i$ vaut $1$ si l\'épreuve $i$ est un succès et $0$ sinon.', 'Pour une seule épreuve, $E(X_i) = p$ ; comme $X_i^{2} = X_i$, on a aussi $E(X_i^{2}) = p$.', 'On en déduit la variance d\'une épreuve : $V(X_i) = p - p^{2} = p(1 - p)$.', 'Les épreuves sont indépendantes : les $n$ variances s\'additionnent, d\'où $V(X) = np(1 - p)$.'],
    retenir: 'L\'espérance s\'additionne toujours ; la variance, seulement grâce à l\'indépendance.', indice: 'On décompose d\'abord $X$ en une somme.'
  }));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-04'(tier) {
      return tire(tier, { 1: [autreDuree, ecartBin, varCombi], 2: [jugerBin, lireLoi, poissonAuMoins, espTableau], 3: [jugerPoisson, choisirLoi, chaineSigma, chaineSigma, suivant], 4: [jugerApprox, lambdaP0, deuxSources, ordreEsp] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-04"] = "a943a5";
