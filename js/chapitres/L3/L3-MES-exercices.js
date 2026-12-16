// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_MES(tier) {
    const more = this._L23_more('L3MES', tier);
    if (more) return more;
    const C = 'L3-MES';
    if (tier === 1) {
      const s1 = this.randInt(-4, 3);
      const e1 = s1 + this.randInt(1, 5);
      const s2 = this.randInt(s1, e1 + 3);
      const e2 = s2 + this.randInt(1, 4);
      const g = this.randInt(-6, 10);
      const extra = this.randChoice([`\\{${g}\\}`, `(\\mathbb{Q} \\cap [${e2} ; ${e2 + 5}])`, '\\mathbb{N}', `\\left\\{\\frac{1}{n} : n \\geq 1\\right\\}`]);
      const lo = Math.max(s1, s2);
      const hi = Math.min(e1, e2);
      const inter = Math.max(0, hi - lo);
      const ans = (e1 - s1) + (e2 - s2) - inter;
      const brk = () => (Math.random() < 0.5 ? '[' : ']');
      const brk2 = () => (Math.random() < 0.5 ? ']' : '[');
      return this.makeMcq(C, 1, 'Mesure de Lebesgue d\'une réunion d\'intervalles',
        'Utiliser la mesure des intervalles et la nullité des parties dénombrables',
        `Calculer la mesure de Lebesgue de $A = ${brk()}${s1} ; ${e1}${brk2()} \\cup ${brk()}${s2} ; ${e2}${brk2()} \\cup ${extra}$.`,
        `$\\lambda(A) = ${ans}$`,
        [(e1 - s1) + (e2 - s2), ans + 5, ans + 1, inter > 0 ? ans - 1 : e2 - s1, '+\\infty'].map((v) => `$\\lambda(A) = ${v}$`),
        'Une partie dénombrable est de mesure nulle ; les bornes d\'un intervalle ne comptent pas.',
        inter > 0
          ? `Les deux intervalles se recouvrent entre $${lo}$ et $${hi}$ : utilise $\\lambda(I \\cup J) = \\lambda(I) + \\lambda(J) - \\lambda(I \\cap J)$.`
          : 'Les deux intervalles sont disjoints (au plus un point commun) : leurs longueurs s\'ajoutent.',
        `La partie $${extra}$ est dénombrable donc négligeable. Les deux intervalles ont pour longueurs $${e1 - s1}$ et $${e2 - s2}$, et leur intersection a pour longueur $${inter}$. Donc $\\lambda(A) = ${e1 - s1} + ${e2 - s2}${inter ? ` - ${inter}` : ''} = ${ans}$.`);
    }
    if (tier === 2) {
      const al = this.randNonZero(-5, 6);
      const be = this.randNonZero(-5, 6);
      const ga = this.randNonZero(-9, 9);
      const p = this.randInt(-3, 3);
      const q = p + this.randInt(1, 4);
      const r = this.randInt(-3, 4);
      const s = r + this.randInt(1, 4);
      const ind = (I) => `\\mathbf{1}_{${I}}`;
      const f = this.poly([[al, ind(`[${p} ; ${q}]`)], [be, ind(`[${r} ; ${s}]`)], [ga, ind('\\mathbb{Q}')]]);
      const ans = al * (q - p) + be * (s - r);
      return this.makeMcq(C, 2, 'Intégrale de Lebesgue d\'une fonction étagée',
        'Intégrer une fonction simple, négliger les ensembles de mesure nulle',
        `Calculer $\\int_{\\mathbb{R}} f \\, d\\lambda$ pour $f = ${f}$.`,
        `$${ans}$`,
        [ans + ga, al + be, ans - be, al * (q - p) - be * (s - r), '+\\infty'].map((v) => `$${v}$`),
        '$\\int \\mathbf{1}_A \\, d\\lambda = \\lambda(A)$, et l\'intégrale est linéaire.',
        '$\\lambda(\\mathbb{Q}) = 0$.',
        `Par linéarité, $\\int f\\,d\\lambda = ${this.paren(al)} \\times ${q - p} + ${this.paren(be)} \\times ${s - r} + ${this.paren(ga)} \\times \\lambda(\\mathbb{Q}) = ${ans}$ car $\\mathbb{Q}$ est négligeable.`);
    }
    if (tier === 3) {
      const A = this.randInt(1, 3);
      const B = this.randInt(1, 3);
      const p = this.randInt(0, 3);
      const q = this.randInt(1, 3);
      const mon = [p === 0 ? '' : p === 1 ? 'x' : `x^${p}`, q === 1 ? 'y' : `y^${q}`].join(' ').trim();
      if (Math.random() < 0.5) {
        const ans = this.frac(A ** (p + 1) * B ** (q + 1), (p + 1) * (q + 1));
        return this.makeMcq(C, 3, 'Théorème de Fubini sur un pavé',
          'Séparer les variables sur un produit de segments',
          `Calculer $I = \\iint_{[0 ; ${A}] \\times [0 ; ${B}]} ${mon} \\, dx \\, dy$.`,
          `$I = ${ans}$`,
          [this.frac(A ** p * B ** q, (p + 1) * (q + 1)), this.frac(A ** (p + 1) * B ** (q + 1), 1), this.frac(A ** (p + 1) * B ** (q + 1), (p + 1) * (q + 1) * 2), this.frac(A ** (q + 1) * B ** (p + 1), (p + 1) * (q + 1)), this.frac(A ** (p + 2) * B ** (q + 2), (p + 2) * (q + 2)), this.frac(A ** p * B ** q, 1), this.frac(A ** (p + 1) * B ** (q + 1), p + q + 2), this.frac(A ** (p + 1) * B ** (q + 1), 2 * (p + 1) * (q + 1) + 1)].map((w) => `$I = ${w}$`),
          'La fonction est continue positive sur un pavé : Fubini-Tonelli s\'applique.',
          'L\'intégrale double d\'un produit $g(x)h(y)$ sur un pavé est le produit des intégrales.',
          `$\\iint = \\left(\\int_0^{${A}} ${p === 0 ? '' : `${mon.split(' ')[0]}\\,`}dx\\right)\\left(\\int_0^{${B}} ${q === 1 ? 'y' : `y^${q}`}\\,dy\\right) = ${this.frac(A ** (p + 1), p + 1)} \\times ${this.frac(B ** (q + 1), q + 1)} = ${ans}$.`);
      }
      const ans = this.frac(A ** (p + q + 2), (q + 1) * (p + q + 2));
      return this.makeMcq(C, 3, 'Théorème de Fubini sur un triangle',
        'Intégrer sur un domaine non rectangulaire avec Fubini',
        `Calculer $I = \\iint_{T} ${mon} \\, dx \\, dy$ où $T = \\{(x, y) : 0 \\le y \\le x \\le ${A}\\}$.`,
        `$I = ${ans}$`,
        [this.frac(A ** (p + 1) * A ** (q + 1), (p + 1) * (q + 1)), this.frac(A ** (p + q + 2), (p + 1) * (p + q + 2)), this.frac(A ** (p + q + 1), (q + 1) * (p + q + 1)), this.frac(A ** (p + q + 2), (p + q + 2)), this.frac(A ** (p + q + 2), (p + 1) * (q + 1)), this.frac(A ** (p + q + 3), (q + 1) * (p + q + 3))].map((w) => `$I = ${w}$`),
        `Pour $x$ fixé dans $[0 ; ${A}]$, $y$ varie dans $[0 ; x]$.`,
        `Calcule d'abord $\\int_0^x ${q === 1 ? 'y' : `y^${q}`}\\,dy = \\frac{x^{${q + 1}}}{${q + 1}}$.`,
        `Par Fubini, $I = \\int_0^{${A}} \\left(\\int_0^{x} ${mon}\\,dy\\right) dx = \\int_0^{${A}} \\frac{x^{${p + q + 1}}}{${q + 1}}\\,dx = ${[A === 1 ? `\\frac{1}{${(q + 1) * (p + q + 2)}}` : `\\frac{${A}^{${p + q + 2}}}{${(q + 1) * (p + q + 2)}}`, ans].filter((s, i, arr) => i === 0 || s !== arr[i - 1]).join(' = ')}$.`);
    }
    const a = this.randInt(1, 6);
    const fam = this.randInt(0, 4);
    const ea = a === 1 ? 'e^{-x}' : `e^{-${a}x}`;
    if (fam === 3) {
      const c = this.randInt(2, 9);
      const k = this.randInt(1, 4);
      const escape = Math.random() < 0.5;
      const fn = escape ? `${c}\\,\\mathbf{1}_{[n ; n + ${k}]}` : `${c}n\\,\\mathbf{1}_{]0 ; \\frac{1}{n}]}`;
      const val = escape ? c * k : c;
      return this.makeMcq(C, 4, 'Convergence dominée : hypothèse en défaut',
        'Vérifier l\'hypothèse de domination avant d\'échanger limite et intégrale',
        `Pour $n \\geq 1$, on pose $f_n = ${fn}$ sur $\\mathbb{R}$. La suite $(f_n)$ converge simplement vers $0$. Calculer $L = \\lim\\limits_{n \\to +\\infty} \\int_{\\mathbb{R}} f_n \\, d\\lambda$.`,
        `$L = ${val}$`,
        ['0', '+\\infty', escape ? String(c) : String(2 * c), escape ? String(k) : '1'].map((w) => `$L = ${w}$`),
        'Avant d\'appliquer la convergence dominée, cherche une fonction intégrable $g$ indépendante de $n$ telle que $|f_n| \\le g$ ; sinon, calcule directement $\\int f_n \\, d\\lambda$.',
        escape
          ? `Ici $\\int f_n \\, d\\lambda = ${c} \\times \\lambda([n ; n + ${k}])$ pour tout $n$ ; la « bosse » part à l'infini.`
          : `Ici $\\int f_n \\, d\\lambda = ${c}n \\times \\lambda(]0 ; \\frac{1}{n}])$ pour tout $n$ ; la « bosse » se concentre en $0$.`,
        escape
          ? `Pour tout $n$, $\\int f_n \\, d\\lambda = ${c} \\times ${k} = ${val}$, donc $L = ${val}$, alors que $\\int \\lim f_n \\, d\\lambda = 0$. Il n'y a pas de domination intégrable : $\\sup_n f_n = ${c}$ sur $[1 ; +\\infty[$, qui n'est pas intégrable. Le lemme de Fatou donne seulement $0 \\le \\liminf \\int f_n$.`
          : `Pour tout $n$, $\\int f_n \\, d\\lambda = ${c}n \\times \\frac{1}{n} = ${c}$, donc $L = ${c}$, alors que $\\int \\lim f_n \\, d\\lambda = 0$. Il n'y a pas de domination intégrable : $\\sup_n f_n(x) \\geq ${c % 2 === 0 ? `\\frac{${c / 2}}{x}` : `\\frac{${c}}{2x}`}$ sur $]0 ; 1]$, qui n'est pas intégrable au voisinage de $0$. Le lemme de Fatou donne seulement $0 \\le \\liminf \\int f_n$.`);
    }
    if (fam === 4) {
      const al = this.randInt(1, 4), be = al + this.randInt(1, 4);
      const M = this.randInt(1, 3), Lg = M + this.randInt(1, 4);
      const left = al * M, right = Math.min(al * Lg, be * M);
      const T = (x, y) => `$\\int \\liminf f_n \\, d\\lambda = ${x}$ et $\\liminf \\int f_n \\, d\\lambda = ${y}$`;
      const cand = [[right, left], [left, left], [right, right], [0, right], [left, Math.max(al * Lg, be * M)], [al * Lg, be * M]]
        .filter(([x, y]) => !(x === left && y === right));
      const seen = new Set();
      const dist = cand.filter(([x, y]) => { const key = `${x}|${y}`; if (seen.has(key)) return false; seen.add(key); return true; }).map(([x, y]) => T(x, y));
      return this.makeMcq(C, 4, 'Lemme de Fatou',
        'Comparer l\'intégrale de la limite inférieure et la limite inférieure des intégrales',
        `On pose $f_n = ${al === 1 ? '' : `${al}\\,`}\\mathbf{1}_{[0 ; ${Lg}]}$ si $n$ est pair et $f_n = ${be}\\,\\mathbf{1}_{[0 ; ${M}]}$ si $n$ est impair. Calculer $\\int_{\\mathbb{R}} \\liminf f_n \\, d\\lambda$ et $\\liminf \\int_{\\mathbb{R}} f_n \\, d\\lambda$.`,
        T(left, right),
        dist,
        'Calcule $\\liminf f_n(x)$ point par point : c\'est le minimum des deux valeurs prises une infinité de fois.',
        `Sur $[0 ; ${M}]$, $f_n(x)$ vaut alternativement $${al}$ et $${be}$ ; sur $]${M} ; ${Lg}]$, alternativement $${al}$ et $0$.`,
        `$\\liminf f_n = ${al === 1 ? '' : `${al}\\,`}\\mathbf{1}_{[0 ; ${M}]}$, donc $\\int \\liminf f_n \\, d\\lambda = ${al} \\times ${M} = ${left}$. Les intégrales valent alternativement $${al} \\times ${Lg} = ${al * Lg}$ et $${be} \\times ${M} = ${be * M}$, donc $\\liminf \\int f_n \\, d\\lambda = ${right}$. On retrouve le lemme de Fatou, $${left} \\le ${right}$, avec ici une inégalité stricte.`);
    }
    let I;
    let ans;
    let wrong;
    let sol;
    let h2;
    if (fam === 0) {
      I = `\\int_0^{+\\infty} n \\sin\\left(\\frac{x}{n}\\right) ${ea} \\, dx`;
      ans = this.frac(1, a * a); wrong = [this.frac(1, a), '0', this.frac(2, a ** 3), '+\\infty', '1'];
      h2 = `Utilise $|\\sin u| \\le |u|$ : $\\left|n \\sin\\left(\\frac{x}{n}\\right) ${ea}\\right| \\le x${ea}$, fonction intégrable sur $[0 ; +\\infty[$.`;
      sol = `Pour tout $x \\geq 0$, $n\\sin\\left(\\frac{x}{n}\\right) \\to x$ et $|n\\sin(x/n)\\, ${ea}| \\le x${ea}$, intégrable. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} x${ea}\\,dx = ${ans}$.`;
    } else if (fam === 1) {
      const k = this.randInt(1, 3);
      const xk = k === 1 ? 'x' : `x^${k}`;
      I = `\\int_0^{+\\infty} \\frac{n ${xk}}{n + x} ${ea} \\, dx`;
      ans = this.frac(this._L3fact(k), a ** (k + 1)); wrong = [this.frac(this._L3fact(k), a ** k), this.frac(1, a ** (k + 1)), '0', this.frac(k, a ** (k + 1)) === ans ? this.frac(this._L3fact(k + 1), a ** (k + 1)) : this.frac(k, a ** (k + 1)), this.frac(1, a), '+\\infty', this.frac(this._L3fact(k), a ** (k + 2))];
      h2 = `Pour $x \\geq 0$, $0 \\le \\frac{n}{n + x} \\le 1$ : l'intégrande est dominé par $${xk}${ea}$, intégrable sur $[0 ; +\\infty[$.`;
      sol = `$\\frac{n}{n + x} \\to 1$ en croissant, avec $0 \\le \\frac{n}{n + x} \\le 1$ ; domination par $${xk}${ea}$, intégrable. La limite vaut $\\int_0^{+\\infty} ${xk}${ea}\\,dx = \\frac{${k}!}{${a}^{${k + 1}}} = ${ans}$.`;
    } else {
      I = `\\int_0^{+\\infty} \\frac{${ea}}{1 + \\frac{x^2}{n}} \\, dx`;
      ans = this.frac(1, a); wrong = [this.frac(1, a * a), '0', String(a), '+\\infty', this.frac(2, a)];
      h2 = `Comme $1 + \\frac{x^2}{n} \\geq 1$, l'intégrande est dominé par $${ea}$, intégrable sur $[0 ; +\\infty[$.`;
      sol = `L'intégrande tend vers $${ea}$ et est dominé par $${ea}$, intégrable. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} ${ea}\\,dx = ${ans}$.`;
    }
    return this.makeMcq(C, 4, 'Théorème de convergence dominée',
      'Calculer une limite d\'intégrales par convergence dominée',
      `Calculer $L = \\lim\\limits_{n \\to +\\infty} ${I}$.`,
      `$L = ${ans}$`,
      wrong.map((w) => `$L = ${w}$`),
      'Cherche la limite simple de l\'intégrande, puis une domination indépendante de $n$.',
      h2,
      sol);
  },
_L3MES_poly() {
    let r1, r2, m, M, ans;
    do {
      r1 = this.randInt(-6, 4); r2 = r1 + this.randInt(2, 7); m = this.randInt(-6, 3); M = m + this.randInt(3, 8);
      ans = Math.min(r2, M) - Math.max(r1, m);
    } while (ans <= 0 || ans === r2 - r1 || ans === M - m || r1 * r2 === 0);
    const P = this.poly([[1, 'x^2'], [-(r1 + r2), 'x'], [r1 * r2, '']]);
    return this.makeExact('L3-MES', 1, 'Mesure d\'un ensemble défini par une inégalité',
      'Calculer la mesure de Lebesgue d\'une intersection d\'intervalles',
      `Calculer la mesure de Lebesgue de $A = \\{x \\in [${m} ; ${M}] : ${P} \\leq 0\\}$.`,
      String(ans),
      'Un trinôme de coefficient dominant positif est négatif ou nul exactement entre ses racines.',
      `Factorise $${P}$ : cherche deux entiers de somme $${r1 + r2}$ et de produit $${r1 * r2}$.`,
      `$${P} = (x ${r1 < 0 ? '+' : '-'} ${Math.abs(r1)})(x ${r2 < 0 ? '+' : '-'} ${Math.abs(r2)})$ est négatif ou nul sur $[${r1} ; ${r2}]$. Donc $A = [${m} ; ${M}] \\cap [${r1} ; ${r2}] = [${Math.max(r1, m)} ; ${Math.min(r2, M)}]$ et $\\lambda(A) = ${Math.max(r1, m) === 0 ? ans : `${Math.min(r2, M)} - ${this.paren(Math.max(r1, m))} = ${ans}`}$.`
    );
  },
_L3MES_fams(tier) {
    return { 1: [this._L3MES_union, this._L3MES_poly], 2: [this._L3MES_holder, this._L3MES_markov], 3: [this._L3MES_lp] }[tier];
  },
_L3MES_markov() {
    const c = this.randInt(3, 9), a = this.randInt(1, 5);
    const t = this.randInt(2, c - 1);
    const I = this.frac(2 * c, a);
    const ans = this.frac(2 * c, a * t);
    const T = (x) => `$${x}$`;
    const aStr = a === 1 ? '' : String(a);
    return this.makeMcq('L3-MES', 2, 'Inégalité de Markov',
      'Majorer la mesure d\'un ensemble de niveau par l\'inégalité de Markov',
      `Soit $f(x) = ${c}\\,e^{-${aStr}|x|}$ sur $\\mathbb{R}$. L'inégalité de Markov majore $\\lambda(\\{f \\geq ${t}\\})$ par $M = \\frac{1}{${t}} \\int_{\\mathbb{R}} f \\, d\\lambda$. Que vaut ce majorant $M$ ?`,
      T(`M = ${ans}`),
      [this.frac(c, a * t), I, this.frac(2 * c, a * t * t), this.frac(2 * c * t, a)].filter((x) => x !== ans).map((x) => T(`M = ${x}`)),
      'Pour $f$ mesurable positive et $t > 0$ : $\\lambda(\\{f \\geq t\\}) \\le \\frac{1}{t} \\int f \\, d\\lambda$.',
      `Calcule d'abord $\\int_{\\mathbb{R}} ${c}\\,e^{-${aStr}|x|} \\, dx = 2 \\int_0^{+\\infty} ${c}\\,e^{-${aStr}x} \\, dx$.`,
      `$\\int_{\\mathbb{R}} f \\, d\\lambda = 2 \\times ${this.frac(c, a)} = ${I}$, donc $\\lambda(\\{f \\geq ${t}\\}) \\le \\frac{1}{${t}} \\times ${I} = ${ans}$. (La valeur exacte est $${this.frac(2, a) === '1' ? '' : this.frac(2, a)}\\ln\\left(${this.frac(c, t)}\\right)$, plus petite : Markov ne donne qu'une majoration.)`
    );
  },
_L3MES_union() {
    let p, q;
    do { q = this.randInt(2, 5); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
    const ans = this.frac(q, q - p);
    return this.makeMcq('L3-MES', 1, 'Mesure d\'une réunion dénombrable disjointe',
      'Utiliser la $\\sigma$-additivité de la mesure de Lebesgue',
      `Calculer la mesure de Lebesgue de $A = \\bigcup_{n \\geq 0} \\left[n ; n + \\left(${this.frac(p, q)}\\right)^n\\right[$.`,
      `$\\lambda(A) = ${ans}$`,
      [this.frac(p, q - p), '1', this.frac(q, p), this.frac(q * q, (q - p) * (q + p))].filter((x) => x !== ans).map((x) => `$\\lambda(A) = ${x}$`),
      `Les intervalles $\\left[n ; n + \\left(${this.frac(p, q)}\\right)^n\\right[$ sont deux à deux disjoints car $\\left(${this.frac(p, q)}\\right)^n \\leq 1$.`,
      `$\\sigma$-additivité : $\\lambda(A) = \\sum_{n \\geq 0} \\left(${this.frac(p, q)}\\right)^n$, série géométrique de raison $${this.frac(p, q)}$.`,
      `$\\lambda(A) = \\sum_{n \\geq 0} \\left(${this.frac(p, q)}\\right)^n = \\frac{1}{1 - ${this.frac(p, q)}} = ${ans}$.`
    );
  },
_L3MES_holder() {
    let a, b;
    do { a = this.randInt(3, 9); b = this.randInt(1, a - 1); } while (this.gcd(a, b) !== 1 || a / b <= 1);
    const p = this.frac(a, b), qv = this.frac(a, a - b);
    return this.makeMcq('L3-MES', 2, 'Exposant conjugué (inégalité de Hölder)',
      'Déterminer $q$ tel que $\\frac{1}{p} + \\frac{1}{q} = 1$',
      `On applique l'inégalité de Hölder $\\|fg\\|_1 \\leq \\|f\\|_p \\|g\\|_q$ avec $p = ${p}$. Quelle est la valeur de l'exposant conjugué $q$ ?`,
      `$q = ${qv}$`,
      [this.frac(b, a), this.frac(a - b, a), this.frac(a, a + b), this.frac(2 * a, a - b)].filter((x) => x !== qv).map((x) => `$q = ${x}$`),
      '$p$ et $q$ sont conjugués lorsque $\\frac{1}{p} + \\frac{1}{q} = 1$.',
      '$\\frac{1}{q} = 1 - \\frac{1}{p}$, d\'où $q = \\frac{p}{p - 1}$.',
      `$\\frac{1}{q} = 1 - ${this.frac(b, a)} = ${this.frac(a - b, a)}$, donc $q = ${qv}$.`
    );
  },
_L3MES_lp() {
    const a = this.randInt(1, 4), p = this.randInt(2, 4), c = this.randInt(1, 3);
    const ans = this.frac(c ** p, a * p + 1);
    return this.makeMcq('L3-MES', 3, 'Norme $L^p$ d\'une fonction puissance',
      'Calculer $\\|f\\|_p^p = \\int |f|^p \\, d\\lambda$',
      `Sur $[0 ; 1]$ muni de la mesure de Lebesgue, soit $f(x) = ${this.coefStr(c, this.pow('x', a))}$. Calculer $\\|f\\|_{${p}}^{${p}} = \\int_0^1 |f(x)|^{${p}} \\, dx$.`,
      `$\\|f\\|_{${p}}^{${p}} = ${ans}$`,
      [this.frac(c, a + 1), this.frac(c ** p, a + p), this.frac(c ** p, a * p), this.frac(c * p, a * p + 1)].filter((x) => x !== ans).map((x) => `$\\|f\\|_{${p}}^{${p}} = ${x}$`),
      `$|f(x)|^{${p}} = ${this.coefStr(c ** p, this.pow('x', a * p))}$.`,
      '$\\int_0^1 x^m \\, dx = \\frac{1}{m + 1}$.',
      `$\\int_0^1 ${this.coefStr(c ** p, this.pow('x', a * p))} \\, dx = ${ans}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-MES"] = "ea8663";
