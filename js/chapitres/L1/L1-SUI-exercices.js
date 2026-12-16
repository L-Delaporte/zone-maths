// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L1-SUI"] = "b74c2e";
