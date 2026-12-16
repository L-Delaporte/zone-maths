// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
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
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-09"] = "263852";
