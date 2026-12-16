// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_SUI(tier) {
    const more = this._PSA_more('L1SUI', tier);
    if (more) return more;
    const R = this._L1Q();
    const INF = '$\\ell = +\\infty$';
    const MINF = '$\\ell = -\\infty$';
    const E = (v) => `$\\ell = ${v}$`;
    const NOLIM = "La suite n'admet pas de limite";
    if (tier === 1) {
      const fam = this.randChoice(['rat', 'rat', 'geo']);
      if (fam === 'rat') {
        const p = this.randChoice([1, 2]);
        const q = this.randChoice([1, 2]);
        const a = this.randNonZero(-6, 6);
        const b = this.randInt(-5, 5);
        const c = this.randNonZero(-9, 9);
        const d = this.randNonZero(-5, 5);
        const e = this.randNonZero(1, 9);
        const num = p === 2 ? this.poly([[a, 'n^2'], [b, 'n'], [c, '']]) : this.poly([[a, 'n'], [c, '']]);
        const den = q === 2 ? this.poly([[d, 'n^2'], [e, '']]) : this.poly([[d, 'n'], [e, '']]);
        let ans; let why;
        if (p === q) { ans = E(this.frac(a, d)); why = `les termes de plus haut degré sont de même degré : la limite est le quotient des coefficients dominants $${this.frac(a, d)}$`; }
        else if (p < q) { ans = E(0); why = 'le degré du numérateur est strictement inférieur à celui du dénominateur : la limite est $0$'; }
        else { ans = a * d > 0 ? INF : MINF; why = `le degré du numérateur est strictement supérieur : $u_n \\sim ${this.coefStr(this.frac(a, d), 'n')}$, d'où la limite ${ans}`; }
        return this.makeMcq(
          'L1-SUI', 1, "Limite d'une suite rationnelle",
          "Lever une forme indéterminée en factorisant par le terme dominant",
          `Déterminer la limite $\\ell$ de la suite définie pour $n \\ge 1$ par $u_n = \\dfrac{${num}}{${den}}$.`,
          ans,
          [E(0), INF, MINF, E(this.frac(a, d)), E(this.frac(c, e)), E(a)],
          "Factorise le numérateur et le dénominateur par leur terme de plus haut degré.",
          "Compare les degrés : seul le quotient des termes dominants compte.",
          `On factorise par les termes dominants : $u_n = \\dfrac{${p === 2 ? this.coefStr(a, 'n^2') : this.coefStr(a, 'n')}(1 + o(1))}{${q === 2 ? this.coefStr(d, 'n^2') : this.coefStr(d, 'n')}(1 + o(1))}$. Ici ${why}.`
        );
      }
      const qq = this.randChoice([[1, 2], [2, 3], [3, 4], [-1, 2], [-2, 3], [3, 2], [5, 4], [2, 1], [-3, 2], [-2, 1], [4, 5], [-1, 3]]);
      const c = this.randNonZero(-5, 5);
      const qs = this.frac(qq[0], qq[1]);
      const qv = qq[0] / qq[1];
      let ans; let why;
      if (Math.abs(qv) < 1) { ans = E(0); why = `$|q| = ${this.frac(Math.abs(qq[0]), qq[1])} < 1$ donc $q^n \\to 0$ et $u_n \\to 0$`; }
      else if (qv > 1) { ans = c > 0 ? INF : MINF; why = `$q = ${qs} > 1$ donc $q^n \\to +\\infty$ ; comme $${c} ${c > 0 ? '>' : '<'} 0$, $u_n \\to ${c > 0 ? '+' : '-'}\\infty$`; }
      else { ans = NOLIM; why = `$q = ${qs} \\le -1$ : les termes changent de signe et $|u_n|$ ne tend pas vers $0$, donc $(u_n)$ n'a pas de limite`; }
      return this.makeMcq(
        'L1-SUI', 1, "Limite d'une suite géométrique",
        "Utiliser le comportement de $q^n$ selon la valeur de $q$",
        `Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${c === 1 ? '' : c === -1 ? '-' : c}\\left(${qs}\\right)^n$. Quelle est sa limite $\\ell$ ?`,
        ans,
        [E(0), INF, MINF, NOLIM, E(c)],
        "Distingue les cas $|q| < 1$, $q > 1$ et $q \\le -1$.",
        "Le signe du facteur constant compte lorsque $q > 1$.",
        `On a ${why}.`
      );
    }
    if (tier === 2) {
      const fam = this.randChoice(['eps1', 'eps2', 'conj']);
      if (fam === 'eps1') {
        const L = this.randInt(-5, 5);
        const b = this.randInt(1, 9);
        const k = this.randInt(1, 3);
        const N = b * 10 ** k + 1;
        const eps = this.dec(10 ** -k);
        const un = `${L === 0 ? '' : L + ' + '}\\frac{${b}}{n}`;
        return this.makeMcq(
          'L1-SUI', 2, "Définition $\\varepsilon$-$N$ de la limite",
          "Déterminer un rang explicite à partir duquel $|u_n - \\ell| < \\varepsilon$",
          `Soit $u_n = ${un}$ pour $n \\ge 1$, qui converge vers $\\ell = ${L}$. Pour $\\varepsilon = ${eps}$, quel est le plus petit entier $N$ tel que pour tout $n \\ge N$, $|u_n - \\ell| < \\varepsilon$ ?`,
          `$N = ${N}$`,
          [`$N = ${N - 1}$`, `$N = ${N + 1}$`, `$N = ${10 ** k}$`, `$N = ${b * 10 ** (k + 1)}$`],
          `$|u_n - \\ell| = \\frac{${b}}{n}$ : résous l'inégalité $\\frac{${b}}{n} < ${eps}$.`,
          "Attention à l'inégalité stricte : le cas d'égalité est exclu.",
          `$|u_n ${L >= 0 ? '- ' + L : '+ ' + (-L)}| = \\frac{${b}}{n} < ${eps} \\iff n > \\frac{${b}}{${eps}} = ${N - 1}$. Le plus petit entier convenable est donc $N = ${N}$ (pour $n = ${N - 1}$ on a égalité, ce qui ne convient pas).`
        );
      }
      if (fam === 'eps2') {
        const a = this.randInt(1, 6);
        let b = this.randInt(-6, 9);
        if (b === a) b = a + 3;
        const m = this.randChoice([10, 100, 1000, 20, 50]);
        const K = Math.abs(b - a) * m;
        return this.makeMcq(
          'L1-SUI', 2, "Rang explicite de convergence",
          "Majorer $|u_n - \\ell|$ et en déduire un rang",
          `Soit $u_n = \\dfrac{${this.poly([[a, 'n'], [b, '']])}}{n + 1}$ pour $n \\in \\mathbb{N}$. Elle converge vers $\\ell = ${a}$. Quel est le plus petit entier $N$ tel que pour tout $n \\ge N$, $|u_n - \\ell| < \\frac{1}{${m}}$ ?`,
          `$N = ${K}$`,
          [`$N = ${K + 1}$`, `$N = ${K - 1}$`, `$N = ${m}$`, `$N = ${Math.abs(b) * m}$`],
          `Écris $u_n - ${a}$ sous la forme d'une seule fraction.`,
          `$u_n - ${a} = \\frac{${b - a}}{n + 1}$.`,
          `$|u_n - ${a}| = \\frac{${Math.abs(b - a)}}{n + 1} < \\frac{1}{${m}} \\iff n + 1 > ${K} \\iff n \\ge ${K}$. Donc $N = ${K}$.`
        );
      }
      const a = this.randNonZero(-8, 8);
      const c = this.randInt(0, 9);
      const inside = this.poly([[1, 'n^2'], [a, 'n'], [c, '']]);
      return this.makeMcq(
        'L1-SUI', 2, "Forme indéterminée et quantité conjuguée",
        "Lever une indétermination $\\infty - \\infty$ par la quantité conjuguée",
        `Déterminer la limite $\\ell$ de $u_n = \\sqrt{${inside}} - n$.`,
        E(this.frac(a, 2)),
        [E(0), INF, E(a), E(this.frac(a + c, 2)), E(this.frac(c, 2)), E(this.frac(-a, 2))],
        "Multiplie et divise par la quantité conjuguée $\\sqrt{\\dots} + n$.",
        `On obtient $u_n = \\dfrac{${this.poly([[a, 'n'], [c, '']])}}{\\sqrt{${inside}} + n}$.`,
        `$u_n = \\dfrac{(${inside}) - n^2}{\\sqrt{${inside}} + n} = \\dfrac{${this.poly([[a, 'n'], [c, '']])}}{n\\left(\\sqrt{1 ${a > 0 ? '+' : '-'} \\frac{${Math.abs(a)}}{n}${c ? ' + \\frac{' + c + '}{n^2}' : ''}} + 1\\right)} \\to ${this.frac(a, 2)}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randChoice(['arith_geo', 'arith_geo', 'sqrt']);
      if (fam === 'arith_geo') {
        const aq = this.randChoice([[1, 2], [1, 3], [2, 3], [-1, 2], [3, 4], [-1, 3], [1, 4], [-2, 3]]);
        const b = this.randNonZero(-9, 9);
        const u0 = this.randInt(-5, 5);
        const a = R.Q(aq[0], aq[1]);
        const L = R.mul(R.Q(b), R.Q(aq[1], aq[1] - aq[0]));
        const as = R.s(a);
        const rec = `${this.coefStr(as, 'u_n')} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
        return this.makeMcq(
          'L1-SUI', 3, "Suite arithmético-géométrique",
          "Déterminer le point fixe et étudier la convergence",
          `Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${rec}$. Vers quelle limite $\\ell$ converge-t-elle ?`,
          E(R.s(L)),
          [E(b), E(R.s(R.mul(R.Q(b), R.Q(aq[1], aq[1] + aq[0])))), E(u0), E(R.s(R.neg(L))), E(0)],
          "Cherche le réel $\\ell$ tel que $\\ell = a\\ell + b$ (point fixe).",
          "Montre que $v_n = u_n - \\ell$ est géométrique de raison $a$ avec $|a| < 1$.",
          `Le point fixe vérifie $\\ell = ${as}\\ell ${b > 0 ? '+' : '-'} ${Math.abs(b)}$, soit $\\ell = ${R.s(L)}$. Alors $v_n = u_n - \\ell$ vérifie $v_{n+1} = ${as} v_n$ : elle est géométrique de raison $${as}$, avec $|${as}| < 1$, donc $v_n \\to 0$ et $u_n \\to ${R.s(L)}$ (quel que soit $u_0$).`
        );
      }
      const m = this.randInt(2, 7);
      const a = m * m - m;
      return this.makeMcq(
        'L1-SUI', 3, "Suite récurrente $u_{n+1} = f(u_n)$",
        "Utiliser monotonie, majoration et point fixe",
        `Soit $u_0 = 0$ et $u_{n+1} = \\sqrt{${a} + u_n}$. On admet que $(u_n)$ est croissante et majorée. Quelle est sa limite $\\ell$ ?`,
        E(m),
        [E(`\\sqrt{${a}}`), E(m - 1), E(m + 1), E(a)],
        "La limite $\\ell$ est un point fixe de $f : x \\mapsto \\sqrt{" + a + " + x}$ (continuité de $f$).",
        `Résous $\\ell^2 - \\ell - ${a} = 0$ avec $\\ell \\ge 0$.`,
        `Par le théorème de la limite monotone, $(u_n)$ converge vers $\\ell \\ge 0$ et, $f$ étant continue, $\\ell = \\sqrt{${a} + \\ell}$, soit $\\ell^2 - \\ell - ${a} = 0 \\iff (\\ell - ${m})(\\ell + ${m - 1}) = 0$. Comme $\\ell \\ge 0$, $\\ell = ${m}$.`
      );
    }
    const fam = this.randChoice(['cos', 'alt', 'alt']);
    if (fam === 'cos') {
      const p = this.randChoice([2, 3, 4, 6]);
      const sets = {
        2: ['-1, 1', '1'],
        3: ['-\\frac{1}{2}, 1', '-1, 1'],
        4: ['-1, 0, 1', '0, 1'],
        6: ['-1, -\\frac{1}{2}, \\frac{1}{2}, 1', '-\\frac{1}{2}, \\frac{1}{2}']
      };
      const ans = `$\\{${sets[p][0]}\\}$`;
      const arg = { 2: 'n\\pi', 3: '\\frac{2n\\pi}{3}', 4: '\\frac{n\\pi}{2}', 6: '\\frac{n\\pi}{3}' }[p];
      const vals = { 2: ['1', '-1'], 3: ['1', '-\\frac{1}{2}', '-\\frac{1}{2}'], 4: ['1', '0', '-1', '0'], 6: ['1', '\\frac{1}{2}', '-\\frac{1}{2}', '-1', '-\\frac{1}{2}', '\\frac{1}{2}'] }[p];
      const rs = vals.map((_, r) => r).join(', ');
      const table = vals.map((v, r) => `$u_{${p}n${r ? ` + ${r}` : ''}} = ${v}$`).join(', ');
      const dis = [`$\\{${sets[p][1]}\\}$`, '$[-1 ; 1]$', '$\\{0\\}$', "$\\emptyset$ (la suite n'a pas de limite)"];
      if (p !== 2) dis.push('$\\{1\\}$');
      return this.makeMcq(
        'L1-SUI', 4, "Valeurs d'adhérence d'une suite périodique",
        "Déterminer l'ensemble des valeurs d'adhérence à l'aide de sous-suites",
        `Quel est l'ensemble des valeurs d'adhérence de la suite $u_n = \\cos\\left(${arg}\\right)$ ?`,
        ans,
        dis,
        `La suite est périodique de période ${p} : étudie les sous-suites $(u_{${p}n + r})$ pour $r \\in \\{${rs}\\}$.`,
        "Chaque sous-suite $(u_{" + p + "n + r})$ est constante ; ses valeurs sont exactement les valeurs d'adhérence.",
        `Pour $r \\in \\{${rs}\\}$, la sous-suite $(u_{${p}n + r})$ est constante : ${table}. Les valeurs d'adhérence sont donc exactement les valeurs prises : ${ans}. La suite, bornée, n'a pas de limite mais possède des sous-suites convergentes (Bolzano-Weierstrass).`
      );
    }
    const a = this.randInt(1, 6);
    const b = this.randNonZero(-5, 5);
    const c = this.randInt(1, 4);
    const which = this.randChoice(['sup', 'inf', 'adh']);
    const num = this.poly([[a, 'n'], [b, '']]);
    const stmtBase = `Soit $u_n = (-1)^n \\dfrac{${num}}{n + ${c}}$.`;
    if (which === 'adh') {
      return this.makeMcq(
        'L1-SUI', 4, "Sous-suites paires et impaires",
        "Utiliser les sous-suites $(u_{2n})$ et $(u_{2n+1})$",
        `${stmtBase} Quel est l'ensemble de ses valeurs d'adhérence ?`,
        `$\\{-${a}, ${a}\\}$`,
        [`$\\{${a}\\}$`, '$\\{0\\}$', `$[-${a} ; ${a}]$`, `$\\{${this.frac(-b, c)}, ${this.frac(b, c)}\\}$`],
        "Étudie séparément $(u_{2n})$ et $(u_{2n+1})$.",
        `$\\frac{${num}}{n + ${c}} \\to ${a}$.`,
        `$u_{2n} \\to ${a}$ et $u_{2n+1} \\to -${a}$. Toute sous-suite convergente a une infinité d'indices pairs ou impairs, donc les valeurs d'adhérence sont exactement $-${a}$ et $${a}$ : la suite diverge.`
      );
    }
    const isSup = which === 'sup';
    return this.makeMcq(
      'L1-SUI', 4, isSup ? 'Limite supérieure d\'une suite' : 'Limite inférieure d\'une suite',
      "Calculer $\\limsup$ et $\\liminf$ à partir des sous-suites",
      `${stmtBase} Que vaut $${isSup ? '\\limsup' : '\\liminf'}\\limits_{n \\to +\\infty} u_n$ ?`,
      `$${isSup ? a : -a}$`,
      [`$${isSup ? -a : a}$`, '$0$', `$${isSup ? '+' : '-'}\\infty$`, `$${this.frac(b, c)}$`],
      isSup
        ? "La limite supérieure d'une suite bornée est sa plus grande valeur d'adhérence."
        : "La limite inférieure d'une suite bornée est sa plus petite valeur d'adhérence.",
      "Les valeurs d'adhérence sont les limites de $(u_{2n})$ et $(u_{2n+1})$.",
      `$u_{2n} \\to ${a}$ et $u_{2n+1} \\to -${a}$ : l'ensemble des valeurs d'adhérence est $\\{-${a}, ${a}\\}$, donc $${isSup ? '\\limsup' : '\\liminf'} u_n = ${isSup ? a : -a}$.`
    );
  },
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
gen_capes_09(t) {
    if (this._cp_static()) return null;
    const C = 'capes-09';
    if (t === 1 && this.randInt(0, 1)) {
      const len = this.randInt(2, 3);
      const P10 = 10 ** len;
      let bn; let block;
      do { bn = this.randInt(1, P10 - 2); block = String(bn).padStart(len, '0'); } while (new Set(block).size === 1);
      return this.makeExact(C, 1, 'Écriture décimale périodique et série géométrique',
        'Sommer une série géométrique pour obtenir une fraction',
        `Écrire $x = 0{,}\\overline{${block}}$ (bloc de chiffres répété indéfiniment) sous la forme d'une fraction irréductible.`,
        this._cp_q(bn, P10 - 1),
        `$x = \\sum_{k \\ge 1} \\frac{${bn}}{10^{${len}k}}$ : c'est une série géométrique.`,
        `Sa raison est $\\frac{1}{${P10}}$ et son premier terme $${this.frac(bn, P10)}$.`,
        `$x = ${this.frac(bn, P10)} \\times \\frac{1}{1 - \\frac{1}{${P10}}} = ${this.frac(bn, P10 - 1)}$.`,
        { instruction: 'Saisir une fraction irréductible, par exemple 7/33.' });
    }
    if (t === 1) {
      const q = this.randInt(2, 9); let p = this.randNonZero(-q + 1, q - 1);
      while (this.gcd(p, q) !== 1) p = this.randNonZero(-q + 1, q - 1);
      const c = this.randNonZero(-5, 5); const n0 = this.randInt(0, 2);
      const num = c * p ** n0 * q; const den = q ** n0 * (q - p);
      return this.makeExact(C, 1, 'Somme d\'une série géométrique',
        'Calculer la somme d\'une série géométrique convergente',
        `Calculer $\\displaystyle \\sum_{n=${n0}}^{+\\infty} ${c === 1 ? '' : c === -1 ? '-' : c}\\left(${this.frac(p, q)}\\right)^n$.`,
        this._cp_q(num, den),
        `La raison $${this.frac(p, q)}$ est de valeur absolue $< 1$ : la série converge.`,
        '$\\sum_{n \\ge n_0} x^n = \\frac{x^{n_0}}{1 - x}$.',
        `$\\sum_{n \\ge ${n0}} x^n = \\frac{${this.pow('x', n0)}}{1 - x}$ avec $x = ${this.frac(p, q)}$ : la somme vaut $${this.paren(c)} \\times \\frac{${this.frac(p ** n0, q ** n0)}}{${this.frac(q - p, q)}} = ${this.frac(num, den)}$.`);
    }
    if (t === 2 && this.randInt(0, 1)) {
      const k2 = this.randInt(1, 7);
      const p2 = this.randInt(1, 5);
      const q2 = this.randInt(1, 5);
      return this.makeExact(C, 2, 'Seuil de convergence d\'une série à termes positifs',
        'Déterminer la nature d\'une série par équivalent et comparaison aux séries de Riemann',
        `Déterminer le plus petit entier naturel $\\alpha$ pour lequel la série de terme général $u_n = \\frac{${this.pow('n', k2)} + ${p2}}{n^{\\alpha} + ${q2}}$, $n \\ge 1$, converge.`,
        String(k2 + 2),
        'Les termes sont positifs : cherche un équivalent de $u_n$ quand $n \\to +\\infty$, en traitant à part le cas $\\alpha = 0$.',
        `Pour $\\alpha > 0$, $u_n$ est équivalent à $n^{${k2} - \\alpha}$ ; compare aux séries de Riemann.`,
        `Pour $\\alpha = 0$, $u_n = \\frac{${this.pow('n', k2)} + ${p2}}{${1 + q2}} \\to +\\infty$ et la série diverge. Pour $\\alpha > 0$, $u_n > 0$ est équivalent à $\\frac{1}{n^{\\alpha - ${k2}}}$ : la série converge si et seulement si $\\alpha - ${k2} > 1$, soit $\\alpha > ${k2 + 1}$. Le plus petit entier convenable est $${k2 + 2}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 2) {
      const k = this.randInt(1, 8); const c = this.randInt(1, 15); const n0 = 1;
      let hn = 0; let hd = 1;
      for (let j = n0; j < n0 + k; j++) { hn = hn * j + hd; hd *= j; const g = this.gcd(hn, hd); hn /= g; hd /= g; }
      const hs = n0 === 1 ? `\\sum_{n=1}^{${k}} \\frac{1}{n}` : `\\sum_{n=${n0}}^{${n0 + k - 1}} \\frac{1}{n}`;
      return this.makeExact(C, 2, 'Série télescopique',
        'Calculer la somme d\'une série par télescopage',
        `Calculer $\\displaystyle \\sum_{n=${n0}}^{+\\infty} \\frac{${c}}{n(n + ${k})}$.`,
        this._cp_q(c * hn, k * hd),
        `Décompose en éléments simples : $\\frac{1}{n(n + ${k})} = ${k === 1 ? '' : this.frac(1, k)}\\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right)$.`,
        `Dans la somme partielle, seuls les $${k}$ premiers termes $\\frac{1}{n}$ (de $n = ${n0}$ à $n = ${n0 + k - 1}$) subsistent.`,
        `$\\sum_{n=${n0}}^{N} \\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right) = ${hs} - \\sum_{n=N+1}^{N+${k}} \\frac{1}{n} \\to ${this.frac(hn, hd)}$. D'où la somme $${this.frac(c, k)} \\times ${this.frac(hn, hd)} = ${this.frac(c * hn, k * hd)}$.`);
    }
    if (t === 3 && this.randInt(0, 1)) {
      let m1; let m2;
      do { m1 = this.randInt(2, 9); m2 = this.randInt(2, 9); } while (m1 === m2);
      const s1 = this.randChoice([1, -1]);
      const s2 = this.randChoice([1, -1]);
      const u = this.frac(s1, m1);
      const v = this.frac(s2, m2);
      const num = m1 * m2;
      const den = (m1 - s1) * (m2 - s2);
      return this.makeExact(C, 3, 'Produit de Cauchy de deux séries géométriques',
        'Reconnaître et sommer un produit de Cauchy de séries absolument convergentes',
        `Pour $n \\in \\mathbb{N}$, on pose $c_n = \\sum_{k=0}^{n} a^k b^{n-k}$ avec $a = ${u}$ et $b = ${v}$. Calculer $\\sum_{n=0}^{+\\infty} c_n$.`,
        this._cp_q(num, den),
        '$(c_n)$ est le produit de Cauchy des séries $\\sum a^n$ et $\\sum b^n$, qui convergent absolument car $|a| < 1$ et $|b| < 1$.',
        `On a $\\sum_{n \\ge 0} a^n = ${this.frac(m1, m1 - s1)}$.`,
        `Les deux séries géométriques convergent absolument, donc leur produit de Cauchy converge et sa somme est le produit des sommes : $\\sum_{n \\ge 0} c_n = \\frac{1}{1 - a} \\times \\frac{1}{1 - b} = ${this.frac(m1, m1 - s1)} \\times ${this.frac(m2, m2 - s2)} = ${this.frac(num, den)}$.`);
    }
    if (t === 3) {
      const p = this.randChoice([1, 2, 3]);
      const k = this.randChoice(p === 1 ? [2, 3] : p === 2 ? [2, 3, 4] : [3, 4, 6]);
      const c = this.randInt(1, 5);
      const a = this.randChoice([1, 2, 5]);
      const target = (c * 10 ** k) / a;
      let N = 0;
      while ((N + 1) ** p < target) N++;
      const np = p === 1 ? 'n' : `n^{${p}}`;
      const Np = p === 1 ? '(N+1)' : `(N+1)^{${p}}`;
      const eps = a === 1 ? `10^{-${k}}` : `${a} \\times 10^{-${k}}`;
      const term = `\\frac{${c === 1 ? '' : c}(-1)^{n+1}}{${np}}`;
      return this.makeExact(C, 3, 'Reste d\'une série alternée',
        'Majorer le reste d\'une série alternée (critère spécial)',
        `On approche $S = \\sum_{n=1}^{+\\infty} ${term}$ par $S_N = \\sum_{n=1}^{N} ${term}$. Quel est le plus petit entier $N$ pour lequel la majoration du critère spécial des séries alternées garantit $|S - S_N| \\le ${eps}$ ?`,
        String(N),
        'Le critère spécial majore le reste par la valeur absolue du premier terme négligé.',
        `Il faut $\\frac{${c}}{${Np}} \\le ${eps}$.`,
        `La suite $\\left(\\frac{${c}}{${np}}\\right)$ décroît vers $0$, donc $|S - S_N| \\le \\frac{${c}}{${Np}}$. La condition équivaut à $${Np} \\ge ${target}$, d'où $N + 1 \\ge ${N + 1}$ (car $${p === 1 ? N : `${N}^{${p}}`} < ${target} \\le ${p === 1 ? N + 1 : `${N + 1}^{${p}}`}$), soit $N = ${N}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (this.randInt(0, 1)) {
      const m4 = this.randInt(2, 9);
      const co4 = this.randInt(1, 5);
      const weighted = this.randInt(0, 1) === 1;
      const nu = weighted ? co4 * m4 * m4 : co4 * m4;
      const de = weighted ? (m4 - 1) ** 3 : (m4 - 1) ** 2;
      const top = weighted ? (co4 === 1 ? 'p' : `${co4}p`) : `${co4}`;
      return this.makeExact(C, 4, 'Somme double et famille sommable',
        'Sommer une famille positive par paquets',
        `Calculer la somme de la famille positive $\\left(\\frac{${top}}{${m4}^q}\\right)$ indexée par les couples d'entiers $(p, q)$ vérifiant $1 \\le p \\le q$.`,
        this._cp_q(nu, de),
        'La famille étant à termes positifs, on peut sommer par paquets dans l\'ordre de son choix : somme d\'abord en $p$, à $q$ fixé.',
        weighted ? 'À $q$ fixé, $\\sum_{p=1}^{q} p = \\frac{q(q+1)}{2}$.' : 'À $q$ fixé, le terme ne dépend pas de $p$ et il y a $q$ valeurs de $p$.',
        weighted
          ? `En sommant à $q$ fixé, la somme vaut $${co4 === 1 ? '' : `${co4}`}\\sum_{q \\ge 1} \\frac{q(q+1)}{2}x^q$ avec $x = ${this.frac(1, m4)}$. En dérivant deux fois la série géométrique, $\\sum_{q \\ge 1} \\frac{q(q+1)}{2}x^q = \\frac{x}{(1-x)^3}$, d'où la somme $${this.frac(nu, de)}$.`
          : `En sommant à $q$ fixé, la somme vaut $${co4 === 1 ? '' : `${co4}`}\\sum_{q \\ge 1} q\\,x^q$ avec $x = ${this.frac(1, m4)}$. Or $\\sum_{q \\ge 1} q\\,x^q = \\frac{x}{(1-x)^2}$, d'où la somme $${this.frac(nu, de)}$.`);
    }
    const m = this.randInt(2, 6); const sq = this.randInt(0, 1) === 1; const c4 = this.randInt(1, 5);
    const num = c4 * (sq ? m * (m + 1) : m); const den = sq ? (m - 1) ** 3 : (m - 1) ** 2;
    return this.makeExact(C, 4, 'Séries dérivées de la série géométrique',
      'Dériver terme à terme une série entière dans son disque de convergence',
      `Calculer $\\displaystyle \\sum_{n=1}^{+\\infty} \\frac{${c4 === 1 ? '' : c4}n${sq ? '^2' : ''}}{${m}^n}$.`,
      this._cp_q(num, den),
      '$\\sum_{n \\ge 0} x^n = \\frac{1}{1 - x}$ pour $|x| < 1$ ; dérive puis multiplie par $x$.',
      sq ? '$\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$.' : '$\\sum nx^n = \\frac{x}{(1 - x)^2}$.',
      `Dans le disque de convergence, $\\sum_{n\\ge1} nx^n = \\frac{x}{(1-x)^2}$${sq ? ' et, en dérivant de nouveau, $\\sum_{n\\ge1} n^2x^n = \\frac{x(1+x)}{(1-x)^3}$' : ''}. Avec $x = ${this.frac(1, m)}$ et le facteur $${c4}$ : $${this.frac(num, den)}$.`);
  },
_L1SUI_psa(tier) {
    return { 1: { p: 0.34, f: [this._PSA_suiEnc] }, 3: { p: 0.34, f: [this._PSA_suiRec2] } }[tier] || null;
  },
_PSA_suiEnc() {
    const a = this.randNonZero(-6, 6), c = this.randInt(1, 5), b = this.randInt(1, 5), d = this.randInt(1, 6);
    const osc = this.randChoice(['\\cos n', '\\sin n', '(-1)^n', '\\cos(n^2)']);
    const s = Math.random() < 0.5 ? '+' : '-';
    const den = `${this.coefStr(c, 'n')} + ${d}`;
    return this.makeExact('L1-SUI', 1, 'Théorème d\'encadrement', 'Utiliser le théorème des gendarmes',
      `Soit $(u_n)_{n \\geq 1}$ la suite définie par $u_n = \\dfrac{${this.coefStr(a, 'n')} ${s} ${this.coefStr(b, osc)}}{${den}}$.\n**Déterminer la limite de $(u_n)$.**`,
      this._L1in([a, c]),
      `Encadre le terme oscillant : $-${b} \\leq ${this.coefStr(b, osc)} \\leq ${b}$, puis encadre $u_n$ par deux suites ayant la même limite.`,
      `Comme $${den} > 0$, tu obtiens $\\dfrac{${this.coefStr(a, 'n')} - ${b}}{${den}} \\leq u_n \\leq \\dfrac{${this.coefStr(a, 'n')} + ${b}}{${den}}$ pour tout $n \\geq 1$.`,
      `Les deux suites qui encadrent $u_n$ tendent vers $${this.frac(a, c)}$ (quotient des termes de plus haut degré). Par le théorème d'encadrement, $\\lim u_n = ${this.frac(a, c)}$.`,
      { instruction: 'Saisir la limite, sous forme de fraction irréductible si besoin.' });
  },
_PSA_suiRec2() {
    const roots = [-3, -2, -1, 1, 2, 3, 4];
    let r1, r2;
    do { r1 = this.randChoice(roots); r2 = this.randChoice(roots); } while (r1 >= r2);
    const la = this.randNonZero(-3, 3), mu = this.randNonZero(-3, 3);
    const S = r1 + r2, P = r1 * r2, u0 = la + mu, u1 = la * r1 + mu * r2;
    return this.makeExact('L1-SUI', 3, 'Suite récurrente linéaire d\'ordre 2', 'Expliciter une suite récurrente linéaire d\'ordre 2',
      `Soit $(u_n)$ la suite définie par $u_0 = ${u0}$, $u_1 = ${u1}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+2} = ${this.poly([[S, 'u_{n+1}'], [-P, 'u_n']])}$. On note $r_1 < r_2$ les racines de son équation caractéristique ; il existe deux réels $\\lambda$ et $\\mu$ tels que $u_n = \\lambda r_1^n + \\mu r_2^n$ pour tout $n$.\n**Déterminer $(\\lambda ; \\mu)$.**`,
      `(${la};${mu})`,
      'Écris l\'équation caractéristique $r^2 = ar + b$ associée à $u_{n+2} = a u_{n+1} + b u_n$, trouve ses racines, puis utilise $u_0$ et $u_1$.',
      `L'équation caractéristique $${this.poly([[1, 'r^2'], [-S, 'r'], [P, '']])} = 0$ a pour racines $r_1 = ${r1}$ et $r_2 = ${r2}$. Écris alors les conditions données par $u_0$ et $u_1$.`,
      `Avec $r_1 = ${r1}$ et $r_2 = ${r2}$ : $\\lambda + \\mu = ${u0}$ et $${this.poly([[r1, '\\lambda'], [r2, '\\mu']])} = ${u1}$. La résolution donne $\\lambda = ${la}$ et $\\mu = ${mu}$, d'où $u_n = ${la < 0 ? '-' : ''}${Math.abs(la) === 1 ? '' : `${Math.abs(la)} \\times `}${this.paren(r1)}^n ${mu < 0 ? '-' : '+'} ${Math.abs(mu) === 1 ? '' : `${Math.abs(mu)} \\times `}${this.paren(r2)}^n$.`,
      { instruction: 'Saisir le couple (λ;μ), par exemple (2;-1).' });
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
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TA_lim(q, lhs) {
    const w = (o) => (/^\$[^$]*\$$/.test(o) ? `$${lhs} = ${o.slice(1, -1).replace(/\\frac/g, '\\dfrac')}$` : o);
    const opts = q.options.map(w);
    q.options = opts;
    q.choices = opts;
    q.answer = w(q.answer);
    q.correctIndex = opts.indexOf(q.answer);
    return q;
  },
gen_TA2(tier) {
    const xq = this._lyX('TA2', tier, [4, 2, 3, 2][tier - 1]); if (xq) return xq;
    return this._TA_lim(this._TA2(tier), '\\lim u_n');
  },
_TA2(tier) {
    const T = 'TA2';
    const PI = '$+\\infty$';
    const MI = '$-\\infty$';
    const inf = (s) => (s > 0 ? PI : MI);
    if (tier === 1) {
      const f = this.randInt(1, 4);
      if (f === 4) {
        const FI = 'Forme indéterminée : on ne peut pas conclure';
        const kind = this.randInt(1, 4);
        const A = this.randNonZero(-6, 6);
        const B = kind === 3 ? Math.sign(A) * this.randInt(1, 9) : this.randNonZero(-9, 9);
        const C = this.randInt(1, 5);
        const x = this.randChoice(['n', 'n^2', '\\sqrt{n}']);
        const small = `\\frac{${Math.abs(B)}}{${x}}`;
        const head = `${A} ${B < 0 ? '-' : '+'} ${small}`;
        const g = this.randChoice(['n', 'n^2', 'n^3', '\\sqrt{n}']);
        const title = "Limite par opérations sur les limites";
        const skill = 'Appliquer les règles de somme, de produit et de quotient';
        const h1 = 'Cherche séparément la limite de chaque terme ou de chaque facteur, puis applique la règle d\'opération qui convient (tableaux du cours, point 1).';
        if (kind === 1) {
          const s = this.randChoice([1, -1]);
          const expr = `${this.coefStr(s * C, g)} ${this.formatSign(A)} ${B < 0 ? '-' : '+'} ${small}`;
          const sg = s > 0 ? '+' : '-';
          return this.makeMcq(T, 1, title, skill,
            `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = ${expr}$.`,
            inf(s),
            [inf(-s), `$${A}$`, '$0$', FI],
            h1,
            `$${this.coefStr(s * C, g)} \\to ${sg}\\infty$ et $${small} \\to 0$.`,
            `$\\lim \\left(${this.coefStr(s * C, g)}\\right) = ${sg}\\infty$ et $\\lim ${small} = 0$ ; le terme $${A}$ est constant. Par somme d'une limite infinie et de limites finies, $\\lim u_n = ${sg}\\infty$.`
          );
        }
        if (kind === 2) {
          const s = this.randChoice([1, -1]);
          const D = this.randInt(-9, 9);
          const second = this.poly([[s * C, g], [D, '']]);
          const sg = s > 0 ? '+' : '-';
          const res = A * s > 0 ? '+' : '-';
          return this.makeMcq(T, 1, title, skill,
            `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\left(${head}\\right)\\left(${second}\\right)$.`,
            inf(A * s),
            [inf(-A * s), `$${A}$`, '$0$', FI],
            h1,
            `Le premier facteur tend vers $${A}$ (car $${small} \\to 0$) et le second vers $${sg}\\infty$.`,
            `$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${second}\\right) = ${sg}\\infty$. Par produit d'une limite finie non nulle (ici ${A > 0 ? 'positive' : 'négative'}) et d'une limite infinie, avec la règle des signes, $\\lim u_n = ${res}\\infty$.`
          );
        }
        if (kind === 3) {
          const K = this.randNonZero(-9, 9);
          const lim = this.frac(K * Math.sign(A), Math.abs(A));
          return this.makeMcq(T, 1, title, skill,
            `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\frac{${K}}{${head}}$.`,
            `$${lim}$`,
            [`$${K}$`, '$0$', `$${this.frac(A * Math.sign(K), Math.abs(K))}$`, PI, FI],
            h1,
            `Le numérateur est constant égal à $${K}$ ; le dénominateur tend vers $${A}$ car $${small} \\to 0$.`,
            `$\\lim \\left(${head}\\right) = ${A}$ par somme, et $${A} \\neq 0$. Par quotient de limites finies, $\\lim u_n = ${Math.abs(A) === 1 || lim === `\\frac{${K}}{${A}}` ? '' : A < 0 ? `${K} \\div (${A}) = ` : `\\frac{${K}}{${A}} = `}${lim}$.`
          );
        }
        const D = this.randInt(1, 9);
        const den = this.poly([[C, g], [D, '']]);
        return this.makeMcq(T, 1, title, skill,
          `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\frac{${head}}{${den}}$.`,
          '$0$',
          [`$${A}$`, `$${this.frac(A, C)}$`, PI, MI, FI],
          h1,
          `Le numérateur tend vers $${A}$ et le dénominateur vers $+\\infty$.`,
          `$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${den}\\right) = +\\infty$. Par quotient d'une limite finie par une limite infinie, $\\lim u_n = 0$.`
        );
      }
      if (f === 1) {
        const a = this.randNonZero(-6, 6);
        const c = this.randInt(1, 6);
        const b = this.randInt(-7, 7);
        const d = this.randInt(1, 7);
        const lim = this.frac(a, c);
        return this.makeMcq(T, 1, "Limite d'un quotient de polynômes en $n$",
          'Lever une indétermination en factorisant par le terme de plus haut degré',
          `Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}}$.`,
          `$${lim}$`,
          [`$${this.frac(b, d)}$`, '$0$', inf(a), `$${this.frac(c, a)}$`, `$${a}$`],
          'Factorise numérateur et dénominateur par $n$.',
          `Pour $n \\ge 1$ : $u_n = \\frac{${a} ${this.formatSign(b)}/n}{${c} ${this.formatSign(d)}/n}$.`.replace(/ \+ 0\/n| - 0\/n/g, ''),
          `Pour $n \\ge 1$, $u_n = \\frac{n(${this.poly([[a, ''], [`\\frac{${Math.abs(b)}}{n}`, '']]).replace('+ \\frac', b < 0 ? '- \\frac' : '+ \\frac')})}{n(${this.poly([[c, ''], [`\\frac{${d}}{n}`, '']])})}$. Les termes en $\\frac{1}{n}$ tendent vers $0$, donc $\\lim u_n = ${lim}$.`.replace(/ [+-] \\frac\{0\}\{n\}/, '')
        );
      }
      if (f === 2) {
        const Q = this.randChoice([['0{,}5', 0.5], ['0{,}2', 0.2], ['0{,}9', 0.9], ['-0{,}5', -0.5], ['\\frac{1}{3}', 1 / 3], ['\\frac{2}{3}', 2 / 3], ['-\\frac{3}{4}', -0.75], ['2', 2], ['3', 3], ['1{,}5', 1.5]]);
        const k = this.randNonZero(-5, 5);
        const L = this.randInt(-6, 6);
        const head = (k === 1 ? '' : k === -1 ? '-' : `${k} \\times `) + `\\left(${Q[0]}\\right)^{n}`;
        const expr = L === 0 ? head : `${head} ${this.formatSign(L)}`;
        const conv = Math.abs(Q[1]) < 1;
        const ans = conv ? `$${L}$` : inf(k);
        return this.makeMcq(T, 1, "Limite d'une suite géométrique",
          'Utiliser la limite de $q^n$ selon la valeur de $q$',
          `Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${expr}$.`,
          ans,
          ['$0$', PI, MI, `$${L + k}$`, `$${k}$`, "La suite n'a pas de limite"].filter((x) => x !== ans),
          'Si $-1 < q < 1$, $q^n \\to 0$ ; si $q > 1$, $q^n \\to +\\infty$.',
          `Ici $q = ${Q[0]}$.`,
          conv ? `Comme $-1 < ${Q[0]} < 1$, $\\left(${Q[0]}\\right)^{n} \\to 0$, donc $\\lim u_n = ${L}$.`
            : `Comme $${Q[0]} > 1$, $\\left(${Q[0]}\\right)^{n} \\to +\\infty$ ; le coefficient $${k}$ étant ${k > 0 ? 'positif' : 'négatif'}, $\\lim u_n = ${k > 0 ? '+' : '-'}\\infty$.`
        );
      }
      const a = this.randNonZero(-5, 5);
      const b = this.randInt(-9, 9);
      const c = this.randInt(-9, 9);
      const deg = this.randChoice([2, 3]);
      const expr = this.poly([[a, `n^${deg}`], [b, 'n'], [c, '']]);
      return this.makeMcq(T, 1, "Limite d'une suite polynomiale",
        'Utiliser le terme de plus haut degré',
        `Déterminer la limite de la suite définie par $u_n = ${expr}$.`,
        inf(a),
        [inf(-a), '$0$', `$${c}$`, `$${a}$`],
        'Une suite polynomiale en $n$ a la limite de son terme de plus haut degré.',
        `Factorise par $n^${deg}$.`,
        `$u_n = n^${deg}\\left(${this.poly([[a, ''], [b ? (b < 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n^${deg - 1}}` : 0, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^${deg}}` : 0, '']])}\\right)$ et la parenthèse tend vers $${a}$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`.replace('n^1}', 'n}')
      );
    }
    if (tier === 2) {
      const f = this.randInt(1, 3);
      if (f === 1) {
        const L = this.randInt(-5, 5);
        const a = this.randInt(1, 6);
        const b = this.randInt(1, 6);
        const lo = this.poly([[L, ''], [`-\\frac{${a}}{n}`, '']]);
        const hi = this.poly([[L, ''], [`\\frac{${b}}{n^2}`, '']]);
        return this.makeMcq(T, 2, 'Théorème des gendarmes',
          "Déterminer une limite par encadrement",
          `Soit une suite $(u_n)$ telle que, pour tout $n \\ge 1$, $${lo} \\le u_n \\le ${hi}$. Quelle est la limite de $(u_n)$ ?`,
          `$${L}$`,
          [`$${L - a}$`, `$${L + b}$`, '$0$', PI, "On ne peut pas conclure"],
          'Cherche les limites des deux suites qui encadrent $u_n$.',
          `$\\frac{${a}}{n} \\to 0$ et $\\frac{${b}}{n^2} \\to 0$.`,
          `Les deux suites encadrantes tendent vers $${L}$. D'après le théorème des gendarmes, $(u_n)$ converge et $\\lim u_n = ${L}$.`
        );
      }
      if (f === 2) {
        const a = this.randNonZero(-6, 6);
        const b = this.randInt(1, 6);
        const osc = this.randChoice(['\\cos(n)', '\\sin(n)', '(-1)^n']);
        const lim = this.frac(a, b);
        return this.makeMcq(T, 2, 'Théorème des gendarmes',
          'Encadrer un terme oscillant borné',
          `Soit $(u_n)$ définie pour tout $n \\ge 1$ par $u_n = \\frac{${this.coefStr(a, 'n')} + ${osc}}{${this.coefStr(b, 'n')}}$. Quelle est sa limite ?`,
          `$${lim}$`,
          ['$0$', `$${this.frac(a + 1, b)}$`, `$${this.frac(b, a)}$`, PI, "La suite n'a pas de limite"],
          `Encadre $${osc}$ entre $-1$ et $1$.`,
          `Pour $n \\ge 1$ : $\\frac{${this.coefStr(a, 'n')} - 1}{${this.coefStr(b, 'n')}} \\le u_n \\le \\frac{${this.coefStr(a, 'n')} + 1}{${this.coefStr(b, 'n')}}$.`,
          `Les deux suites encadrantes valent $${lim} \\mp \\frac{1}{${this.coefStr(b, 'n')}}$ et tendent vers $${lim}$. Par le théorème des gendarmes, $\\lim u_n = ${lim}$.`
        );
      }
      const a = this.randInt(1, 6);
      const b = this.randInt(-9, 9);
      const up = Math.random() < 0.5;
      const rhs = up ? this.poly([[a, this.randChoice(['n', 'n^2', '\\sqrt{n}'])], [b, '']]) : this.poly([[-a, this.randChoice(['n', 'n^2', '\\sqrt{n}'])], [b, '']]);
      return this.makeMcq(T, 2, 'Théorème de comparaison',
        'Déduire une limite infinie par comparaison',
        `Soit une suite $(u_n)$ telle que, pour tout $n \\in \\mathbb{N}$, $u_n ${up ? '\\ge' : '\\le'} ${rhs}$. Que peut-on dire de la limite de $(u_n)$ ?`,
        up ? PI : MI,
        [up ? MI : PI, '$0$', `$${b}$`, 'On ne peut pas conclure'],
        `Quelle est la limite de $${rhs}$ ?`,
        up ? 'Une suite minorée par une suite qui tend vers $+\\infty$ tend vers $+\\infty$.' : 'Une suite majorée par une suite qui tend vers $-\\infty$ tend vers $-\\infty$.',
        `$\\lim (${rhs}) = ${up ? '+' : '-'}\\infty$ ; par comparaison, $\\lim u_n = ${up ? '+' : '-'}\\infty$.`
      );
    }
    if (tier === 3) {
      const f = this.randInt(1, 3);
      if (f === 1) {
        const p = this.randInt(1, 3);
        const a = this.randNonZero(-9, 9);
        const lim = this.frac(a, 2 * p);
        return this.makeMcq(T, 3, 'Forme indéterminée et quantité conjuguée',
          'Lever une indétermination « $\\infty - \\infty$ » avec la quantité conjuguée',
          `Déterminer la limite de $u_n = \\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} - ${this.coefStr(p, 'n')}$ (définie pour $n$ assez grand).`,
          `$${lim}$`,
          ['$0$', PI, `$${this.frac(a, p)}$`, `$${a}$`, `$${this.frac(a, 4 * p)}$`],
          'Multiplie et divise par la quantité conjuguée.',
          `$u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}}$.`,
          `Avec la quantité conjuguée, $u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}} = \\frac{${a}}{\\sqrt{${this.poly([[p * p, ''], [`\\frac{${Math.abs(a)}}{n}`, '']]).replace('+ \\frac', a < 0 ? '- \\frac' : '+ \\frac')}} + ${p}}$, qui tend vers $${lim}$.`.replace('\\frac{-', '-\\frac{')
        );
      }
      if (f === 2) {
        const a = this.randInt(3, 7);
        const b = this.randInt(2, a - 1);
        const p = this.randInt(1, 5);
        const q = this.randInt(1, 5);
        const c = this.randInt(1, 9);
        const t = (k, base) => (k === 1 ? `${base}^{n}` : `${k} \\times ${base}^{n}`);
        const lim = this.frac(p, q);
        return this.makeMcq(T, 3, 'Quotient de suites géométriques',
          'Factoriser par la puissance dominante',
          `Déterminer la limite de $u_n = \\frac{${t(p, a)} + ${b}^{n}}{${t(q, a)} + ${c}}$.`,
          `$${lim}$`,
          ['$0$', PI, `$${this.frac(p + 1, q)}$`, `$${this.frac(q, p)}$`, '$1$'],
          `Factorise numérateur et dénominateur par $${a}^{n}$.`,
          `$\\left(${this.frac(b, a)}\\right)^{n} \\to 0$ et $\\frac{${c}}{${a}^{n}} \\to 0$.`,
          `$u_n = \\frac{${p} + \\left(${this.frac(b, a)}\\right)^{n}}{${q} + \\frac{${c}}{${a}^{n}}}$ et comme $0 < ${this.frac(b, a)} < 1$, $\\lim u_n = ${lim}$.`
        );
      }
      const a = this.randNonZero(-5, 5);
      const b = this.randInt(1, 9) * (a > 0 ? 1 : -1);
      const c = this.randInt(-9, 9);
      return this.makeMcq(T, 3, 'Forme indéterminée « $\\infty - \\infty$ »',
        'Lever une indétermination en factorisant par le terme dominant',
        `Déterminer la limite de $u_n = ${this.poly([[a, 'n^3'], [-b, 'n^2'], [c, 'n']])}$.`,
        inf(a),
        [inf(-a), '$0$', `$${a - b}$`, 'Forme indéterminée : la suite n\'a pas de limite'],
        'Les termes ont des limites de signes contraires : factorise par $n^3$.',
        `$u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$.`,
        `La parenthèse tend vers $${a}$ et $n^3 \\to +\\infty$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`
      );
    }
    if (Math.random() < 0.6) {
      const [p, s] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]);
      const t = this.randNonZero(-3, 3);
      const L = s * t;
      const r = t * (s - p);
      let u0 = this.randInt(-5, 5);
      if (u0 === L) u0 = L + 1;
      const q = `\\frac{${p}}{${s}}`;
      return this.makeMcq(T, 4, 'Suite arithmético-géométrique',
        'Utiliser une suite auxiliaire géométrique pour obtenir une limite',
        `Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.poly([[q, 'u_n'], [r, '']])}$. On pose $v_n = u_n ${this.formatSign(-L)}$. Sachant que $(v_n)$ est géométrique, quelle est la limite de $(u_n)$ ?`,
        `$${L}$`,
        [`$${r}$`, '$0$', `$${this.frac(r * s, s + p)}$`, `$${u0}$`, PI],
        'Le point fixe $\\ell$ vérifie $\\ell = ' + this.poly([[q, '\\ell'], [r, '']]) + '$.',
        `$(v_n)$ est géométrique de raison $${q}$, avec $-1 < ${q} < 1$.`,
        `$v_{n+1} = u_{n+1} ${this.formatSign(-L)} = ${q}(u_n ${this.formatSign(-L)}) = ${q}v_n$. Comme $0 < ${q} < 1$, $v_n \\to 0$ donc $u_n = v_n ${this.formatSign(L)} \\to ${L}$.`
      );
    }
    const a = this.randInt(1, 5);
    const L = this.randInt(a + 1, a + 5);
    const b = L * L - a * L;
    const other = a - L;
    return this.makeMcq(T, 4, 'Limite d\'une suite récurrente $u_{n+1} = f(u_n)$',
      'Utiliser la continuité de $f$ pour déterminer la limite (point fixe)',
      `Soit $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{${this.poly([[a, 'u_n'], [b, '']])}}$. On admet que $(u_n)$ est croissante et majorée, donc convergente vers un réel $\\ell \\ge 0$. Que vaut $\\ell$ ?`,
      `$${L}$`,
      [`$${other}$`, `$${b}$`, `$\\sqrt{${b}}$`, `$${L + 1}$`],
      `Par continuité, $\\ell = \\sqrt{${this.poly([[a, '\\ell'], [b, '']])}}$.`,
      `Élève au carré : $\\ell^2 - ${this.coefStr(a, '\\ell')} - ${b} = 0$, puis garde la solution positive.`,
      `$\\ell^2 = ${this.poly([[a, '\\ell'], [b, '']])}$ donne $(\\ell - ${L})(\\ell ${this.formatSign(-other)}) = 0$, soit $\\ell = ${L}$ ou $\\ell = ${other}$. Comme $\\ell \\ge 0$, $\\ell = ${L}$.`
    );
  },
_xTA2cmp(tier) {
    const a = this.randInt(2, 9); const b = this.randInt(-9, 9); const A = this.randChoice([100, 150, 200, 250, 300, 500, 1000]);
    const N = Math.max(0, Math.ceil((A - b) / a));
    const m = this.poly([[a, 'n'], [b, '']]);
    return this.makeExact('TA2', tier, 'Théorème de comparaison : rang d\'un seuil',
      'Utiliser une minoration pour dépasser un seuil et conclure par comparaison',
      `Une suite $(u_n)$ vérifie, pour tout entier naturel $n$, $u_n \\ge ${m}$. Quel est le plus petit entier $N$ tel que $${m} \\ge ${A}$ pour tout entier $n \\ge N$ (ce qui garantit $u_n \\ge ${A}$) ?`,
      String(N),
      'Résous l\'inéquation $an + b \\ge A$ d\'inconnue $n$, puis prends le plus petit entier qui convient.',
      `Elle équivaut à $${a}n \\ge ${A - b}$.`,
      `$${m} \\ge ${A} \\iff ${a}n \\ge ${A - b} \\iff n \\ge ${this.frac(A - b, a)}$, et $n \\mapsto ${m}$ est croissante : le plus petit entier qui convient est $N = ${N}$. Par comparaison, comme $\\lim (${m}) = +\\infty$, on a aussi $\\lim u_n = +\\infty$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA2geo(tier) {
    const [p, r] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [-2, 3], [1, 5], [2, 5]]);
    const a = this.randInt(2, 9);
    const q = this.frac(p, r); const qP = p < 0 ? `\\left(${q}\\right)` : q;
    return this.makeExact('TA2', tier, 'Limite d\'une somme géométrique',
      'Calculer la limite de la somme des termes d\'une suite géométrique',
      `Pour tout entier naturel $n$, on pose $S_n = \\sum_{k=0}^{n} ${a}\\left(${q}\\right)^k$. Déterminer $\\lim\\limits_{n \\to +\\infty} S_n$.`,
      this._Tq(a * r, r - p),
      '$S_n$ est la somme des $n + 1$ premiers termes d\'une suite géométrique : $S_n = a\\,\\frac{1 - q^{n+1}}{1 - q}$. Utilise ensuite la limite de $q^{n+1}$.',
      `Ici $-1 < ${q} < 1$, donc $\\left(${q}\\right)^{n+1}$ tend vers $0$.`,
      `$S_n = ${a} \\times \\frac{1 - ${qP}^{n+1}}{1 - ${qP}}$. Comme $-1 < ${q} < 1$, $${qP}^{n+1} \\to 0$, donc $\\lim S_n = \\frac{${a}}{1 - ${qP}} = \\frac{${a}}{${this.frac(r - p, r)}} = ${this.frac(a * r, r - p)}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA2: { 2: ['_xTA2cmp'], 4: ['_xTA2geo'] }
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
function natureSerieReference(t, id) {
    const d = pick([0, 1, 1, 2, 2, 3]);
    const a = R(d === 0 ? 1 : 0, 3);
    const b = a + d, c = R(1, 6);
    const pw = (e) => (e === 1 ? 'n' : `n^{${e}}`);
    const numer = a === 0 ? '1' : pw(a);
    const eq = d === 0 ? '1' : `\\frac{1}{${pw(d)}}`;
    const conv = `Converge : $u_n \\sim ${eq}$, à comparer à $\\sum \\frac{1}{n^{2}}$`;
    const div = `Diverge : $u_n \\sim ${eq}$, à comparer à $\\sum \\frac{1}{n}$`;
    const gross = 'Diverge grossièrement : $u_n$ ne tend pas vers $0$';
    const fake = 'Converge car $u_n \\to 0$';
    const answer = d === 0 ? gross : d === 1 ? div : conv;
    const distractors = d === 0 ? [conv, fake, 'Diverge car $u_n \\to 0$ et la série harmonique diverge']
      : d === 1 ? [conv, gross, fake] : [div, gross, fake];
    const equiv = `$u_n \\sim ${a === 0 ? eq : `\\frac{${numer}}{${pw(b)}} = ${eq}`}$, terme positif.`;
    const sol = d === 0 ? '$u_n \\to 1 \\neq 0$ : la série diverge grossièrement.'
      : d === 1 ? `${equiv} La série harmonique $\\sum \\frac{1}{n}$ diverge, donc $\\sum u_n$ diverge (comparaison par équivalents).`
        : d === 2 ? `${equiv} La série $\\sum \\frac{1}{n^{2}}$ converge, donc $\\sum u_n$ converge (comparaison par équivalents).`
          : `${equiv} Pour $n \\geq 1$, $\\frac{1}{n^{3}} \\leq \\frac{1}{n^{2}}$ et $\\sum \\frac{1}{n^{2}}$ converge : $\\sum \\frac{1}{n^{3}}$ converge par comparaison, donc $\\sum u_n$ converge (comparaison par équivalents).`;
    return Q(id, t, 'Nature d\'une série à termes positifs', 'Comparer à une série de référence par équivalent',
      `Quelle est la nature de la série $\\sum_{n \\geq 1} u_n$ avec $u_n = \\frac{${numer}}{${pw(b)} + ${c}}$ ?`,
      answer, distractors,
      'Cherche un équivalent simple de $u_n$ quand $n \\to +\\infty$.',
      'Deux séries à termes positifs de termes généraux équivalents ont même nature : compare aux séries de référence $\\sum \\frac{1}{n^{2}}$ (convergente) et $\\sum \\frac{1}{n}$ (divergente).',
      sol, null);
  }
function remplacer(q, de, vers) {
    ['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
    return q;
  }
const RETOUCHES = {
'veto-03': {
      'Série $\\sum n^2 x^n$': (q) => {
        q.skill = 'Utiliser les séries géométriques dérivées du cours';
        q.hint1 = 'Pour $|x| < 1$, le cours donne $\\sum_{n \\ge 1} n x^{n-1} = \\frac{1}{(1 - x)^2}$ et $\\sum_{n \\ge 2} n(n - 1) x^{n-2} = \\frac{2}{(1 - x)^3}$.';
        q.hint2 = 'Écris $n^2 = n(n - 1) + n$ : $\\sum_{n \\ge 1} n^2x^n = x^2\\sum_{n \\ge 2} n(n - 1)x^{n-2} + x\\sum_{n \\ge 1} nx^{n-1}$, puis remplace $x$ par sa valeur.';
        q.solution = 'D\'après le cours, avec $n^2 = n(n - 1) + n$ : $\\sum_{n \\ge 1} n^2x^n = \\frac{2x^2}{(1 - x)^3} + \\frac{x}{(1 - x)^2} = \\frac{x(1 + x)}{(1 - x)^3}$ pour $|x| < 1$. ' + q.solution;
        return q;
      },
      'Série dérivée d\'une série géométrique': (q) => {
        q.skill = 'Utiliser la série géométrique dérivée $\\sum n x^{n-1}$ du cours';
        q.hint1 = 'Pour $|x| < 1$, le cours donne la somme de la série géométrique dérivée $\\sum_{n \\geq 1} n x^{n-1}$ : fais-la apparaître.';
        return q;
      },
      'Séries dérivées de la série géométrique': (q) => {
        q.skill = 'Utiliser les séries géométriques dérivées du cours';
        q.hint1 = 'Pour $|x| < 1$, le cours donne $\\sum_{n \\ge 1} n x^{n-1} = \\frac{1}{(1 - x)^2}$ et $\\sum_{n \\ge 2} n(n - 1) x^{n-2} = \\frac{2}{(1 - x)^3}$ : fais apparaître ces sommes, puis multiplie par une puissance de $x$.';
        remplacer(q, '$\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$.', 'Écris $n^2 = n(n - 1) + n$ : $\\sum_{n \\ge 1} n^2x^n = x^2\\sum_{n \\ge 2} n(n - 1)x^{n-2} + x\\sum_{n \\ge 1} nx^{n-1}$.');
        remplacer(q, 'Dans le disque de convergence, ', 'Pour $|x| < 1$, d\'après le cours, ');
        return remplacer(q, ' et, en dérivant de nouveau, $\\sum_{n\\ge1} n^2x^n = \\frac{x(1+x)}{(1-x)^3}$', ' et, avec $n^2 = n(n - 1) + n$, $\\sum_{n\\ge1} n^2x^n = \\frac{2x^2}{(1-x)^3} + \\frac{x}{(1-x)^2} = \\frac{x(1+x)}{(1-x)^3}$');
      }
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
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Valeurs propres et polynôme caractéristique 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité', 'Trace d\'une puissance par diagonalisation'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {
'veto-03': { 'Nature d\'une série à termes positifs': natureSerieReference }
};
const SOURCES = {
'veto-03': { sup: ['L1-SUI', 'L2-SER', 'capes-09'], lyc: ['TA2'] }
};
const EXCLUDED = {};
const AUTORISES = {
'veto-03': [
      'Définition $\\varepsilon$-$N$ de la limite', 'Écriture décimale périodique et série géométrique',
      'Forme indéterminée « $\\infty - \\infty$ »', 'Forme indéterminée et quantité conjuguée', 'Limite d\'une suite géométrique',
      'Limite d\'une suite rationnelle', 'Quotient de suites géométriques', 'Rang explicite de convergence', 'Série $\\sum n^2 x^n$',
      'Série dérivée d\'une série géométrique', 'Séries dérivées de la série géométrique', 'Série télescopique', 'Série télescopique d\'ordre 2',
      'Série télescopique simple', 'Somme d\'une série géométrique', 'Sous-suites paires et impaires', 'Suite arithmético-géométrique',
      'Suite récurrente $u_{n+1} = f(u_n)$', 'Théorème de comparaison', 'Théorème des gendarmes'
    ]
};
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
(window.MathsChapitres = window.MathsChapitres || {})["veto-03"] = "d0de9a";
