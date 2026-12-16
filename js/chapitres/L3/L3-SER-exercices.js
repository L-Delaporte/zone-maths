// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_SER(tier) {
    const more = this._L23_more('L3SER', tier);
    if (more) return more;
    const C = 'L3-SER';
    if (tier === 1) {
      const a = this.randInt(2, 9);
      const p = this.randInt(0, 3);
      const np = p === 0 ? '' : p === 1 ? 'n' : `n^${p}`;
      const fam = this.randInt(0, 2);
      let coef;
      let R;
      if (fam === 0) { coef = p === 0 ? `\\frac{1}{${a}^n}` : `\\frac{${np}}{${a}^n}`; R = String(a); }
      else if (fam === 1) { coef = np ? `${np}\\,${a}^n` : `${a}^n`; R = this.frac(1, a); }
      else { coef = p === 0 ? `\\frac{${a}^n}{n!}` : `\\frac{${np}}{n!}`; R = '+\\infty'; }
      return this.makeMcq(C, 1, 'Rayon de convergence par la règle de d\'Alembert',
        'Calculer un rayon de convergence',
        `Quel est le rayon de convergence $R$ de la série entière $\\sum_{n \\geq 1} ${coef}\\, z^n$ ?`,
        `$R = ${R}$`,
        [`$R = ${a}$`, `$R = ${this.frac(1, a)}$`, '$R = 1$', '$R = +\\infty$', '$R = 0$', `$R = ${a * a}$`],
        'Règle de d\'Alembert : si $\\left|\\frac{a_{n+1}}{a_n}\\right| \\to \\ell$, alors $R = \\frac{1}{\\ell}$.',
        'Les facteurs polynomiaux en $n$ ne modifient pas le rayon.',
        `${fam === 2 ? 'Le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tend vers $0$ (la factorielle l\'emporte)' : `Le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tend vers $${fam === 0 ? this.frac(1, a) : a}$`}, donc $R = ${R}$.`);
    }
    if (tier === 2) {
      const m = this.randInt(2, 5);
      const k = this.randInt(2, 3);
      const A = m ** k;
      if (A > 130) return this.generateL3_SER(2);
      const inv = Math.random() < 0.5;
      const coef = inv ? `\\frac{z^{${k}n}}{${A}^n}` : `${A}^n z^{${k}n}`;
      const R = inv ? String(m) : this.frac(1, m);
      return this.makeMcq(C, 2, 'Rayon de convergence d\'une série lacunaire',
        'Se ramener à une série géométrique en $z^k$',
        `Quel est le rayon de convergence de la série entière $\\sum_{n \\geq 0} ${coef}$ ?`,
        `$R = ${R}$`,
        [`$R = ${A}$`, `$R = ${this.frac(1, A)}$`, `$R = ${inv ? this.frac(1, m) : m}$`, '$R = 1$', `$R = ${this.frac(1, k)}$`],
        `Pose $w = z^{${k}}$ : la série devient géométrique en $w$.`,
        `Elle converge si et seulement si $|${inv ? `\\frac{z^{${k}}}{${A}}` : `${A}z^{${k}}`}| < 1$.`,
        `La série converge si et seulement si $${inv ? `|z|^{${k}} < ${A}` : `|z|^{${k}} < ${this.frac(1, A)}`}$, c'est-à-dire $|z| < ${R}$ (car $${A} = ${m}^{${k}}$). Donc $R = ${R}$.`);
    }
    if (tier === 3) {
      const a = this.randInt(2, 9);
      const fam = this.randInt(0, 3);
      let S;
      let ans;
      let wrong;
      let sol;
      if (fam === 0) {
        S = `\\sum_{n \\geq 0} \\frac{n + 1}{${a}^n}`; ans = this.frac(a * a, (a - 1) ** 2);
        wrong = [this.frac(a, (a - 1) ** 2), this.frac(a, a - 1), this.frac(1, (a - 1) ** 2), this.frac(a * a, a - 1), this.frac(a + 1, a - 1), this.frac(1, a - 1), this.frac(a * a, (a + 1) ** 2)];
        sol = `On dérive $\\sum x^n = \\frac{1}{1 - x}$ : $\\sum_{n \\geq 0} (n + 1)x^n = \\frac{1}{(1 - x)^2}$ pour $|x| < 1$. En $x = ${this.frac(1, a)}$ : $\\frac{1}{(1 - ${this.frac(1, a)})^2} = ${ans}$.`;
      } else if (fam === 1) {
        S = `\\sum_{n \\geq 1} \\frac{n}{${a}^n}`; ans = this.frac(a, (a - 1) ** 2);
        wrong = [this.frac(a * a, (a - 1) ** 2), this.frac(1, a - 1), this.frac(a, a - 1), this.frac(1, (a - 1) ** 2), this.frac(a + 1, (a - 1) ** 2), this.frac(a, (a + 1) ** 2), this.frac(2 * a, (a - 1) ** 2)];
        sol = `On a $\\sum_{n \\geq 1} nx^n = \\frac{x}{(1 - x)^2}$ pour $|x| < 1$. En $x = ${this.frac(1, a)}$ : $${ans}$.`;
      } else if (fam === 2) {
        S = `\\sum_{n \\geq 1} \\frac{1}{n\\, ${a}^n}`; ans = `\\ln\\left(${this.frac(a, a - 1)}\\right)`;
        wrong = [`\\ln(${a})`, `\\ln\\left(${this.frac(a - 1, a)}\\right)`, this.frac(1, a - 1), `e^{${this.frac(1, a)}}`];
        sol = `On a $\\sum_{n \\geq 1} \\frac{x^n}{n} = -\\ln(1 - x)$ pour $|x| < 1$. En $x = ${this.frac(1, a)}$ : $-\\ln\\left(${this.frac(a - 1, a)}\\right) = ${ans}$.`;
      } else {
        const c = this.randInt(2, 6);
        const alt = Math.random() < 0.5;
        S = alt ? `\\sum_{n \\geq 0} \\frac{(-${c})^n}{n!}` : `\\sum_{n \\geq 0} \\frac{${c}^n}{n!}`;
        ans = `e^{${alt ? '-' : ''}${c}}`;
        wrong = [`e^{${alt ? '' : '-'}${c}}`, `${c}e`, `e^{${c * c}}`, `\\frac{1}{1 ${alt ? '+' : '-'} ${c}}`];
        sol = `C'est la série exponentielle $\\sum \\frac{x^n}{n!} = e^x$ (rayon infini) évaluée en $x = ${alt ? '-' : ''}${c}$ : la somme vaut $${ans}$.`;
      }
      return this.makeMcq(C, 3, 'Calcul de la somme d\'une série par les séries entières',
        'Dériver ou intégrer terme à terme une série entière usuelle',
        `Calculer la somme $S = ${S}$.`,
        `$S = ${ans}$`,
        wrong.map((w) => `$S = ${w}$`),
        'Reconnais une série entière usuelle évaluée en un point de son disque de convergence.',
        'On peut dériver ou intégrer terme à terme à l\'intérieur du disque de convergence.',
        sol);
    }
    let a;
    let b;
    do { a = this.randNonZero(-3, 3); b = this.randNonZero(-3, 3); } while (a === b);
    const k = this.randInt(2, 4);
    let ck = 0;
    for (let j = 0; j <= k; j++) ck += a ** j * b ** (k - j);
    const fx = `\\frac{1}{(${this.poly([[1, ''], [-a, 'x']])})(${this.poly([[1, ''], [-b, 'x']])})}`;
    if (Math.random() < 0.7) {
      return this.makeMcq(C, 4, 'Coefficient d\'un développement en série entière',
        'Effectuer le produit de Cauchy de deux séries géométriques',
        `Soit $f(x) = ${fx}$. Quel est le coefficient de $x^{${k}}$ dans le développement en série entière de $f$ en $0$ ?`,
        `$${ck}$`,
        [a ** k + b ** k, (a * b) ** k, (a + b) ** k, ck + a * b, -ck, ck + 1, ck - 1, a ** k * b ** k + 1].map((v) => `$${v}$`),
        '$\\frac{1}{1 - ax} = \\sum_{n \\geq 0} a^n x^n$ pour $|x| < \\frac{1}{|a|}$.',
        `Le coefficient de $x^{${k}}$ du produit vaut $\\sum_{j=0}^{${k}} ${this.paren(a)}^j ${this.paren(b)}^{${k}-j}$.`,
        `Par produit de Cauchy, le coefficient de $x^{${k}}$ est $\\sum_{j=0}^{${k}} ${this.paren(a)}^j \\times ${this.paren(b)}^{${k} - j} = ${ck}$.`);
    }
    const R = this.frac(1, Math.max(Math.abs(a), Math.abs(b)));
    return this.makeMcq(C, 4, 'Rayon de convergence d\'une fraction rationnelle',
      'Relier rayon de convergence et pôles',
      `Quel est le rayon de convergence du développement en série entière en $0$ de $f(x) = ${fx}$ ?`,
      `$R = ${R}$`,
      [`$R = ${this.frac(1, Math.min(Math.abs(a), Math.abs(b)))}$`, `$R = ${Math.max(Math.abs(a), Math.abs(b))}$`, '$R = 1$', `$R = ${this.frac(1, Math.abs(a * b))}$`, `$R = ${this.frac(1, Math.abs(a) + Math.abs(b))}$`],
      'Le rayon est le minimum des rayons des deux séries géométriques.',
      `Les pôles de $f$ sont $${this.frac(1, a)}$ et $${this.frac(1, b)}$.`,
      `$\\frac{1}{1 - ax}$ a pour rayon $\\frac{1}{|a|}$. Le DSE de $f$ (produit, ou décomposition en éléments simples) a pour rayon $\\min\\left(\\frac{1}{|${a}|}, \\frac{1}{|${b}|}\\right) = ${R}$, distance de $0$ au pôle le plus proche.`);
  },
_L3SER_fams(tier) {
    return { 1: [this._L3SER_hadamard, this._L3SER_geoSum], 2: [this._L3SER_sumR, this._L3SER_nxn], 3: [this._L3SER_cauchyCoef, this._L3SER_edo], 4: [this._L3SER_binom] }[tier];
  },
_L3SER_hadamard() {
    let p, q;
    do { p = this.randInt(1, 6); q = this.randInt(1, 6); } while (p === q || this.gcd(p, q) !== 1);
    const k = this.randInt(0, 3);
    const R = this.frac(q, p);
    const base = q === 1 ? `${k === 0 ? '' : '\\times '}${p}^n` : `\\left(${this.frac(p, q)}\\right)^n`;
    return this.makeMcq('L3-SER', 1, 'Rayon de convergence (Cauchy-Hadamard)',
      'Calculer $R = 1/\\limsup |a_n|^{1/n}$',
      `Déterminer le rayon de convergence de la série entière $\\sum_{n \\geq 1} ${k === 0 ? '' : this.pow('n', k) + ' '}${base} z^n$.`,
      `$R = ${R}$`,
      [this.frac(p, q), '1', this.frac(q, p * (k + 1)), String(q)].filter((x) => x !== R).map((x) => `$R = ${x}$`),
      `Applique la formule de Cauchy-Hadamard : $R = \\frac{1}{\\limsup |a_n|^{1/n}}$, avec ici $a_n = ${k === 0 ? '' : this.pow('n', k) + ' '}${base}$.`,
      k === 0
        ? `Ici $|a_n|^{1/n} = ${this.frac(p, q)}$ pour tout $n \\geq 1$ : il reste à en prendre l'inverse.`
        : `Ici $|a_n|^{1/n} = ${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} \\times ${this.frac(p, q)}$ ; utilise $${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} = e^{${k === 1 ? '' : k}\\ln(n)/n} \\to 1$.`,
      k === 0
        ? `$|a_n|^{1/n} = ${this.frac(p, q)}$, donc $R = ${R}$.`
        : `$|a_n|^{1/n} = ${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} \\times ${this.frac(p, q)} \\to ${this.frac(p, q)}$ car $${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} \\to 1$ : le facteur polynomial ne modifie pas le rayon. Donc $R = ${R}$.`
    );
  },
_L3SER_sumR() {
    let a, b;
    do { a = this.randInt(2, 7); b = this.randInt(2, 7); } while (a === b);
    const R = this.frac(1, Math.max(a, b));
    return this.makeMcq('L3-SER', 2, 'Rayon de convergence d\'une somme de séries entières',
      'Utiliser $R(\\sum (a_n + b_n) z^n) = \\min(R_a, R_b)$ quand $R_a \\neq R_b$',
      `Déterminer le rayon de convergence de $\\sum_{n \\geq 0} (${a}^n + ${b}^n) z^n$.`,
      `$R = ${R}$`,
      [this.frac(1, Math.min(a, b)), this.frac(1, a + b), this.frac(1, a * b), String(Math.max(a, b))].filter((x) => x !== R).map((x) => `$R = ${x}$`),
      `$\\sum ${a}^n z^n$ et $\\sum ${b}^n z^n$ ont pour rayons $${this.frac(1, a)}$ et $${this.frac(1, b)}$.`,
      'Si les deux rayons diffèrent, le rayon de la somme est le plus petit des deux.',
      `Les rayons $${this.frac(1, a)}$ et $${this.frac(1, b)}$ sont distincts, donc $R = \\min = ${R}$ (on le retrouve par d'Alembert : $\\frac{|a_{n+1}|}{|a_n|} \\to ${Math.max(a, b)}$).`
    );
  },
_L3SER_cauchyCoef() {
    let a, b;
    do { a = this.randNonZero(-3, 3); b = this.randNonZero(-3, 3); } while (a === b);
    const n = this.randInt(2, 4);
    let c = 0; for (let k = 0; k <= n; k++) c += a ** k * b ** (n - k);
    const den = this.poly([[1, ''], [-a, 'x']]), den2 = this.poly([[1, ''], [-b, 'x']]);
    return this.makeMcq('L3-SER', 3, 'Coefficient d\'un produit de séries entières',
      'Effectuer un produit de Cauchy de séries entières',
      `On écrit $\\frac{1}{(${den})(${den2})} = \\sum_{n \\geq 0} c_n x^n$ au voisinage de $0$. Calculer $c_{${n}}$.`,
      `$c_{${n}} = ${c}$`,
      [a ** n + b ** n, a ** n * b ** n, (a + b) ** n, c + a * b].filter((x) => x !== c).map((x) => `$c_{${n}} = ${x}$`),
      `$\\frac{1}{${den}} = \\sum a^k x^k$ avec $a = ${a}$, et de même pour l'autre facteur.`,
      'Produit de Cauchy : $c_n = \\sum_{k=0}^{n} a^k b^{n-k}$.',
      `$c_{${n}} = \\sum_{k=0}^{${n}} ${this.paren(a)}^{k} \\times ${this.paren(b)}^{${n} - k} = ${c}$.`
    );
  },
_L3SER_geoSum() {
    const a = this.randInt(2, 9), b = this.randNonZero(-a + 1, a - 1);
    const ans = this._cp_q(a, a - b);
    return this.makeExact('L3-SER', 1, 'Somme d\'une série entière géométrique',
      'Reconnaître une série géométrique et en déduire rayon et somme',
      `On pose $f(x) = \\sum_{n \\geq 0} \\frac{x^n}{${a}^n}$. Déterminer le rayon de convergence $R$ de cette série entière, puis calculer $f(${b})$.`,
      `(${a};${ans})`,
      `C'est une série géométrique de raison $\\frac{x}{${a}}$ : elle converge si et seulement si $\\left|\\frac{x}{${a}}\\right| < 1$.`,
      `Pour $|x| < R$, utilise $\\sum_{n \\geq 0} u^n = \\frac{1}{1 - u}$ avec $u = \\frac{x}{${a}}$.`,
      `La série converge si et seulement si $|x| < ${a}$ : $R = ${a}$. Comme $|${b}| < ${a}$, $f(${b}) = \\frac{1}{1 ${b < 0 ? '+' : '-'} ${this.frac(Math.abs(b), a)}} = ${this.frac(a, a - b)}$.`,
      { instruction: 'Saisir le couple sous la forme (R;f), par exemple (3;3/2).' }
    );
  },
_L3SER_nxn() {
    let p, q;
    do { q = this.randInt(2, 7); p = this.randNonZero(-(q - 1), q - 1); } while (this.gcd(Math.abs(p), q) !== 1);
    const x = this.frac(p, q);
    return this.makeExact('L3-SER', 2, 'Somme de $\\sum n x^n$ par dérivation',
      'Dériver une série entière terme à terme',
      `Calculer $\\sum_{n \\geq 1} n\\left(${x}\\right)^n$ en dérivant la série entière $\\sum_{n \\geq 0} x^n$.`,
      this._cp_q(p * q, (q - p) ** 2),
      'Sur $]-1 ; 1[$, $\\sum_{n \\geq 0} x^n = \\frac{1}{1 - x}$, et une série entière se dérive terme à terme sur son intervalle ouvert de convergence.',
      'En dérivant puis en multipliant par $x$, tu obtiens $\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ pour $|x| < 1$.',
      `$\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ pour $|x| < 1$. Avec $x = ${x}$ : $\\frac{${x}}{\\left(${this.frac(q - p, q)}\\right)^2} = ${x} \\times ${this.frac(q * q, (q - p) ** 2)} = ${this.frac(p * q, (q - p) ** 2)}$.`
    );
  },
_L3SER_edo() {
    const a = this.randChoice([-3, -2, 2, 3]), b = this.randNonZero(-3, 3), k = this.randInt(3, 5);
    const fk = this._L3fact(k), num = b * a ** k;
    return this.makeExact('L3-SER', 3, 'Équation différentielle résolue par série entière',
      'Identifier les coefficients d\'une solution développable en série entière',
      `On cherche la solution de $y' = ${a}y$, $y(0) = ${b}$, sous la forme $y(x) = \\sum_{n \\geq 0} c_n x^n$ (rayon de convergence non nul). Calculer $c_{${k}}$.`,
      this._cp_q(num, fk),
      `Reporte la série dans l'équation et identifie les coefficients de $x^n$ : tu obtiens $(n + 1)c_{n+1} = ${a}c_n$ pour tout $n \\geq 0$.`,
      `Avec $c_0 = ${b}$ : $c_1 = ${a * b}$, puis $c_2 = \\frac{${a} \\times ${this.paren(a * b)}}{2} = ${this.frac(a * a * b, 2)}$ ; continue jusqu'au rang $${k}$.`,
      `Par récurrence, $c_n = \\frac{${b === 1 ? '' : b + ' \\times '}(${a})^n}{n!}$ (on retrouve $y = ${b === 1 ? '' : b === -1 ? '-' : b}e^{${a}x}$). Donc $c_{${k}} = \\frac{${b} \\times ${this.paren(a ** k)}}{${fk}} = ${this.frac(num, fk)}$.`
    );
  },
_L3SER_binom() {
    const k = this.randChoice([2, 3]), a = this.randInt(1, 6);
    const lim = k === 2 ? 4 * a : 27 * a;
    const R = k === 2 ? this._cp_q(1, 4 * a) : this._cp_q(4, 27 * a);
    const Rt = k === 2 ? this.frac(1, 4 * a) : this.frac(4, 27 * a);
    const an = a === 1 ? '' : `${a}^n `;
    const ratio = k === 2 ? '\\frac{(2n + 2)(2n + 1)}{(n + 1)^2}' : '\\frac{(3n + 3)(3n + 2)(3n + 1)}{(n + 1)(2n + 2)(2n + 1)}';
    return this.makeExact('L3-SER', 4, 'Rayon de convergence d\'une série à coefficients binomiaux',
      'Appliquer la règle de d\'Alembert à des coefficients factoriels',
      `Déterminer le rayon de convergence de la série entière $\\sum_{n \\geq 0} \\binom{${k}n}{n} ${an}z^n$.`,
      R,
      `Règle de d'Alembert : cherche la limite de $\\frac{|u_{n+1}|}{|u_n|}$ où $u_n = \\binom{${k}n}{n}${a === 1 ? '' : a + '^n'}$ ; le rayon est l'inverse de cette limite.`,
      `$\\frac{\\binom{${k}n + ${k}}{n + 1}}{\\binom{${k}n}{n}} = ${ratio}$ ; cherche sa limite quand $n \\to +\\infty$.`,
      `$\\frac{|u_{n+1}|}{|u_n|} = ${a === 1 ? '' : a + ' \\times '}${ratio} \\to ${a === 1 ? '' : a + ' \\times '}${k === 2 ? '4' : '\\frac{27}{4}'} = ${this.frac(lim, k === 2 ? 1 : 4)}$, donc $R = ${Rt}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-SER"] = "ea8663";
