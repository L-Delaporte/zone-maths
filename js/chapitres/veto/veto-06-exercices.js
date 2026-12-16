// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_EDO(tier) {
    const more = this._L23_more('L2EDO', tier);
    if (more) return more;
    const E = (k) => this._L2_exp(k);
    if (tier === 1) {
      const a = this.randNonZero(-5, 5), y0 = this.randNonZero(-5, 5);
      const sol = (c, k) => `$y(t) = ${this.coefStr(c, E(k))}$`;
      return this.makeMcq('L2-EDO', 1, 'Équation linéaire homogène d\'ordre 1',
        'Résoudre $y\' = ay$ avec condition initiale',
        `Résoudre le problème de Cauchy $y' = ${this.coefStr(a, 'y')}$, $y(0) = ${y0}$.`,
        sol(y0, a),
        [sol(y0, -a), sol(a, y0), sol(y0 * a, a), `$y(t) = ${this.poly([[1, E(a)], [y0 - 1, '']])}$`, sol(-y0, a), sol(y0, a + 1), sol(y0 + 1, a)],
        `Les solutions de $y' = ay$ sont $t \\mapsto Ce^{at}$.`,
        'La condition initiale fixe la constante $C = y(0)$.',
        `Les solutions sont $y(t) = C${E(a)}$ ; $y(0) = C = ${y0}$, donc ${sol(y0, a)}.`
      );
    }
    if (tier === 2) {
      if (Math.random() < 0.65) return this._L2EDO_ord1Norm();
      const a = this.randNonZero(-5, 5), b = this.randNonZero(-9, 9);
      const lhs = this.poly([[1, "y'"], [a, 'y']]);
      const ans = (k, cst) => `$y(t) = ${this.poly([[1, `C${E(k)}`], [cst, '']])}$`;
      const cstr = this.frac(b, a);
      const neg = this.frac(-b, a);
      return this.makeMcq('L2-EDO', 2, 'Équation linéaire d\'ordre 1 à second membre constant',
        'Solution générale = solution homogène + solution particulière',
        `Déterminer la solution générale sur $\\mathbb{R}$ de l'équation $${lhs} = ${b}$.`,
        ans(-a, cstr),
        [ans(a, cstr), ans(-a, neg), ans(-a, this.frac(a, b)), ans(a, neg), ans(-a, b)],
        `L'équation homogène $${lhs} = 0$ a pour solutions $Ce^{${this.coefStr(-a, 't')}}$.`,
        'Cherche une solution particulière constante.',
        `Solution particulière constante $y_p = ${cstr}$ (car $${this.coefStr(a, 'y_p')} = ${b}$). Solution générale : ${ans(-a, cstr)}, $C \\in \\mathbb{R}$.`
      );
    }
    if (tier === 3) {
      const kind = this.randChoice(['dist', 'double', 'cplx']);
      let p, q, ans, sol;
      const two = (x1, x2) => `$y(t) = ${[[1, Math.min(x1, x2)], [2, Math.max(x1, x2)]].map(([i, r]) => r === 0 ? `C_${i}` : `C_${i}${E(r)}`).join(' + ')}$`;
      const dbl = (r) => r === 0 ? '$y(t) = C_1 + C_2 t$' : `$y(t) = (C_1 + C_2 t)${E(r)}$`;
      const trig = (al, be) => {
        const arg = be === 1 ? 't' : `${be}t`;
        const core = `C_1 \\cos(${arg}) + C_2 \\sin(${arg})`;
        return al === 0 ? `$y(t) = ${core}$` : `$y(t) = ${E(al)}\\left(${core}\\right)$`;
      };
      const distr = [];
      if (kind === 'dist') {
        let r1, r2;
        do { r1 = this.randInt(-4, 4); r2 = this.randInt(-4, 4); } while (r1 >= r2);
        p = -(r1 + r2); q = r1 * r2;
        ans = two(r1, r2);
        distr.push(two(-r2, -r1), dbl(r1), two(r1, -r2), two(r1 + 1, r2 + 1), two(r1 - 1, r2), two(r1, r2 + 1), dbl(r2));
        sol = `Équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$, de racines $${r1}$ et $${r2}$ : ${ans}.`;
      } else if (kind === 'double') {
        const r = this.randNonZero(-4, 4);
        p = -2 * r; q = r * r;
        ans = dbl(r);
        distr.push(dbl(-r), two(r, -r), `$y(t) = C_1${E(r)} + C_2${E(r)}$`, trig(r, 1));
        sol = `Équation caractéristique $${this.polyX([1, p, q], 'r')} = ${this._L2_fx(r, 'r')}^2 = 0$ : racine double $${r}$, donc ${ans}.`;
      } else {
        const al = this.randInt(-2, 2), be = this.randInt(1, 3);
        p = -2 * al; q = al * al + be * be;
        ans = trig(al, be);
        distr.push(trig(-al, be), trig(be, al === 0 ? 1 : Math.abs(al)), two(al - be, al + be), trig(al, be + 1));
        sol = `Équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$, de discriminant $${p * p - 4 * q} < 0$ : racines $${this.poly([[al, ''], [1, `${be === 1 ? '' : be}i`]]).replace(/^0 \+ /, '')}$ et sa conjuguée. Donc ${ans}.`;
      }
      return this.makeMcq('L2-EDO', 3, 'Équation linéaire d\'ordre 2 à coefficients constants',
        'Résoudre via l\'équation caractéristique',
        `Déterminer les solutions réelles de $${this.poly([[1, "y''"], [p, "y'"], [q, 'y']])} = 0$.`,
        ans, distr.filter((x) => x !== ans),
        `Équation caractéristique : $${this.polyX([1, p, q], 'r')} = 0$.`,
        'Selon le signe du discriminant : deux exponentielles, $(C_1 + C_2 t)e^{rt}$, ou $e^{\\alpha t}(C_1\\cos(\\beta t) + C_2\\sin(\\beta t))$.',
        sol
      );
    }
    let l1, l2, P, A;
    do {
      l1 = this.randInt(-3, 3); l2 = this.randInt(-3, 3);
      P = this._L2_unimod(2);
      A = this._L2_conj(P, [[l1, 0], [0, l2]]);
    } while (l1 >= l2 || A.flat().some((x) => Math.abs(x) > 20));
    const v1 = [P[0][0], P[1][0]], v2 = [P[0][1], P[1][1]];
    const isEig = (v, l) => A[0][0] * v[0] + A[0][1] * v[1] === l * v[0] && A[1][0] * v[0] + A[1][1] * v[1] === l * v[1];
    const form = (x1, k1, x2, k2) => `$X(t) = C_1 ${E(k1)}${this._L2_col(x1)} + C_2 ${E(k2)}${this._L2_col(x2)}$`;
    const ans = form(v1, l1, v2, l2);
    const cands = [[v2, l1, v1, l2], [[P[0][0], P[0][1]], l1, [P[1][0], P[1][1]], l2], [v1, -l1, v2, -l2], [v1, l2, v2, l1].map((x) => x)]
      .filter(([x1, k1, x2, k2]) => !(isEig(x1, k1) && isEig(x2, k2)))
      .map(([x1, k1, x2, k2]) => form(x1, k1, x2, k2));
    cands.push(`$X(t) = ${E(l1 + l2)}\\begin{pmatrix} C_1 \\\\ C_2 \\end{pmatrix}$`);
    const sc = (l, v) => (l === 0 ? '0' : `${l === 1 ? '' : l === -1 ? '-' : l}${this._L2_col(v)}`);
    return this.makeMcq('L2-EDO', 4, 'Système différentiel linéaire',
      'Résoudre $X\' = AX$ par diagonalisation',
      `Résoudre le système $X' = AX$ avec $A = ${this._L2_pm(A)}$ (on admet que $A$ admet les valeurs propres $${l1}$ et $${l2}$).`,
      ans, cands,
      'Diagonalise $A$ : si $Av = \\lambda v$, alors $t \\mapsto e^{\\lambda t}v$ est solution.',
      'La solution générale est une combinaison linéaire des solutions associées à une base de vecteurs propres.',
      `$A${this._L2_col(v1)} = ${sc(l1, v1)}$ et $A${this._L2_col(v2)} = ${sc(l2, v2)}$ : ces vecteurs forment une base propre, d'où ${ans}, $(C_1, C_2) \\in \\mathbb{R}^2$.`
    );
  },
_L2_col(v) {
    return '\\begin{pmatrix} ' + v.join(' \\\\ ') + ' \\end{pmatrix}';
  },
_L2_det2(M) {
    return M[0][0] * M[1][1] - M[0][1] * M[1][0];
  },
_L2_det3(M) {
    const [a, b, c] = M[0];
    const [d, e, f] = M[1];
    const [g, h, i] = M[2];
    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  },
_L2_mul(A, B) {
    return A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  },
_L2_unimod(max = 2) {
    let P;
    do {
      P = [[this.randInt(-max, max), this.randInt(-max, max)], [this.randInt(-max, max), this.randInt(-max, max)]];
    } while (Math.abs(this._L2_det2(P)) !== 1 || P.flat().filter((x) => x === 0).length > 1);
    return P;
  },
_L2_conj(P, D) {
    const d = this._L2_det2(P);
    const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
    return this._L2_mul(this._L2_mul(P, D), Pi);
  },
_L2_exp(k, v = 't') {
    if (k === 0) return '';
    return `e^{${this.coefStr(k, v)}}`;
  },
_L2_fx(r, X = 'X') {
    return r === 0 ? X : `(${X} ${this.formatSign(-r)})`;
  },
_cp_separable(t) {
    const C = 'capes-01';
    if (t < 2 || this.randInt(0, 2)) return null;
    if (t === 2 || (t === 3 && this.randInt(0, 1))) {
      if (t === 3) {
        const k = this.randInt(1, 4);
        const n = this.randInt(1, 6);
        const m = k * n * n;
        return this.makeExact(C, 3, 'Variables séparables : intervalle maximal',
          'Déterminer l\'intervalle maximal d\'une solution d\'une équation à variables séparables',
          `Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Elle est définie sur un intervalle $]-T ; T[$ avec $T > 0$. Que vaut $T$ ?`,
          String(n),
          'Comme $y(0) \\neq 0$, la solution ne s\'annule pas : divise par $y^2$ puis intègre entre $0$ et $t$.',
          `Tu dois obtenir $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$.`,
          `La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${2 * k}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k}t^2$, soit $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$. Cette quantité s'annule pour $t = \\pm ${n}$ : l'intervalle contenant $0$ est $]-${n} ; ${n}[$, et $y$ tend vers $+\\infty$ aux bornes, ce qui en assure la maximalité. Donc $T = ${n}$.`);
      }
      for (;;) {
        const k = this.randNonZero(-3, 3);
        const m = this.randNonZero(-30, 30);
        const t1 = this.randInt(1, 4);
        const D = m - k * t1 * t1;
        if (D === 0 || D * m < 0) continue;
        const coeff = 2 * k;
        const fin = `${m} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
        return this.makeExact(C, 2, 'Équation à variables séparables : valeur exacte',
          'Résoudre $y\' = f(t)g(y)$ par séparation des variables',
          `Soit $y$ la solution maximale de $y' = ${coeff}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Calculer $y(${t1})$.`,
          this._cp_q(1, D),
          'La fonction nulle est solution, donc $y$ ne s\'annule pas (unicité). Divise par $y^2$ puis intègre entre $0$ et $t$.',
          `Tu dois obtenir une expression de $\\frac{1}{y(t)}$ valant $${m}$ en $t = 0$.`,
          `La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${coeff}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $\\frac{1}{y(t)} = ${fin}$. Cette quantité garde le signe de $${m}$ sur $[0 ; ${t1}]$, donc $${t1}$ appartient bien à l'intervalle maximal, et $y(${t1}) = ${this.frac(1, D)}$.`);
      }
    }
    if (t === 3) {
      for (;;) {
        const k = this.randNonZero(-3, 5);
        const m = this.randInt(2, 30);
        const t1 = this.randInt(1, 4);
        const v = k * t1 * t1 + m;
        if (v <= 0) continue;
        const fin = `${m} ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
        return this.makeExact(C, 3, 'Variables séparables : équation avec exponentielle',
          'Séparer les variables dans $y\' = f(t)e^{-y}$',
          `Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,e^{-y}$ telle que $y(0) = \\ln ${m}$. Calculer $e^{y(${t1})}$.`,
          String(v),
          'Multiplie les deux membres par $e^{y}$ : le membre de gauche est la dérivée d\'une fonction simple.',
          `Tu dois obtenir $\\left(e^{y}\\right)' = ${2 * k}t$.`,
          `On a $y'e^{y} = ${2 * k}t$, c'est-à-dire $\\left(e^{y}\\right)' = ${2 * k}t$. En intégrant entre $0$ et $t$ : $e^{y(t)} - ${m} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $e^{y(t)} = ${fin}$, strictement positif sur $[0 ; ${t1}]$. Donc $e^{y(${t1})} = ${v}$.`);
      }
    }
    const q = this.randInt(2, 9);
    const s = this.randInt(1, 12);
    const K = (1 + q) * s;
    const r = this.randChoice([1, 2, 3, 4, 5]);
    return this.makeExact(C, 4, 'Équation logistique : temps de demi-saturation',
      'Résoudre une équation logistique et exploiter son expression',
      `Une population vérifie $y' = ${r === 1 ? '' : r}y\\left(1 - \\frac{y}{${K}}\\right)$ avec $y(0) = ${s}$. On note $t_*$ l'instant où $y(t_*) = ${this.frac(K, 2)}$. On peut écrire $t_* = ${r === 1 ? '\\ln q' : `\\frac{\\ln q}{${r}}`}$ avec $q$ entier. Que vaut $q$ ?`,
      String(q),
      'Sépare les variables en décomposant $\\frac{1}{y(K - y)}$ en éléments simples, ou utilise directement la forme $y = \\frac{K}{1 + Ae^{-rt}}$.',
      `Ici $K = ${K}$, et la constante $A$ se lit sur la condition initiale : $A = \\frac{K}{y(0)} - 1$.`,
      `Les solutions constantes étant $0$ et $${K}$, on a $0 < y < ${K}$ et l'on obtient, après séparation et décomposition en éléments simples, $y(t) = \\frac{${K}}{1 + Ae^{-${r === 1 ? '' : r}t}}$ avec $A = \\frac{K}{y(0)} - 1$, où $K = ${K}$ et $y(0) = ${s}$, soit $A = ${1 + q} - 1 = ${q}$. La condition $y(t_*) = ${this.frac(K, 2)}$ s'écrit $Ae^{-${r === 1 ? '' : r}t_*} = 1$, d'où $t_* = ${r === 1 ? `\\ln ${q}` : `\\frac{\\ln ${q}}{${r}}`}$ et $q = ${q}$.`);
  },
gen_capes_01(t) {
    if (this._cp_static()) return null;
    const C = 'capes-01';
    const separable = this._cp_separable(t);
    if (separable) return separable;
    if (t === 1) {
      if (this.randInt(0, 1)) {
        const a = this.randNonZero(-6, 6);
        const b = this.randNonZero(-12, 12);
        const eq = `y' ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}y = ${b}`;
        return this.makeExact(C, 1, 'Solution constante de $y\' + ay = b$',
          'Résoudre une équation linéaire du premier ordre à coefficients constants',
          `On considère l'équation différentielle $${eq}$ sur $\\mathbb{R}$. Elle admet une unique solution constante $y_0$. Que vaut $y_0$ ?`,
          this._cp_q(b, a),
          'Une fonction constante a une dérivée nulle.',
          `Remplace $y$ par une constante $c$ : il reste $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$.`,
          `Si $y = c$ est constante, $y' = 0$ et l'équation devient $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$, d'où $y_0 = ${this.frac(b, a)}$. Les solutions sont alors $y(t) = ${this.frac(b, a)} + K e^{${this.poly([[-a, 't']])}}$, $K \\in \\mathbb{R}$ : solution particulière + solutions de l'équation homogène.`);
      }
      let r1 = this.randInt(-6, 5);
      let r2 = this.randInt(-6, 6);
      if (r2 === r1) r2 = r1 + this.randInt(1, 3);
      const [lo, hi] = [Math.min(r1, r2), Math.max(r1, r2)];
      const p = -(r1 + r2);
      const q = r1 * r2;
      return this.makeExact(C, 1, 'Équation caractéristique d\'une EDO d\'ordre 2',
        'Associer à $y\'\' + py\' + qy = 0$ son équation caractéristique',
        `On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions sont les $y(t) = Ae^{r_1 t} + Be^{r_2 t}$, où $r_1 < r_2$ sont les racines de l'équation caractéristique. Donner $(r_1 ; r_2)$.`,
        `(${lo};${hi})`,
        'L\'équation caractéristique de $y\'\' + py\' + qy = 0$ est $r^2 + pr + q = 0$.',
        `Cherche deux nombres de somme $${-p}$ et de produit $${q}$.`,
        `L'équation caractéristique est $${this.polyX([1, p, q], 'r')} = 0$. Ses racines ont pour somme $${-p}$ et pour produit $${q}$ : ce sont $r_1 = ${lo}$ et $r_2 = ${hi}$ (discriminant $${p * p - 4 * q} > 0$). D'où $y(t) = Ae^{${this.poly([[lo, 't']])}} + Be^{${this.poly([[hi, 't']])}}$.`,
        { instruction: 'Saisir le couple (r1 ; r2) avec r1 < r2, par exemple (-3;2).' });
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const al = this.randNonZero(-4, 4);
        const be = this.randInt(1, 5);
        const p = -2 * al;
        const q = al * al + be * be;
        return this.makeExact(C, 2, 'Racines caractéristiques complexes',
          'Résoudre une équation homogène d\'ordre 2 à discriminant négatif',
          `On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions réelles s'écrivent $y(t) = e^{\\alpha t}(A\\cos(\\beta t) + B\\sin(\\beta t))$ avec $\\beta > 0$. Donner $(\\alpha ; \\beta)$.`,
          `(${al};${be})`,
          'Les racines de l\'équation caractéristique sont $\\alpha \\pm i\\beta$.',
          `Le discriminant de $r^2 ${p >= 0 ? '+' : '-'} ${Math.abs(p)}r + ${q}$ vaut $${p * p - 4 * q}$.`,
          `L'équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$ a pour discriminant $\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, d'où $r = ${al} \\pm ${be === 1 ? '' : be}i$. Ainsi $\\alpha = ${al}$ et $\\beta = ${be}$ : $y(t) = e^{${this.poly([[al, 't']])}}(A\\cos(${this.poly([[be, 't']])}) + B\\sin(${this.poly([[be, 't']])}))$.`,
          { instruction: 'Saisir le couple (alpha ; beta), par exemple (-1;3).' });
      }
      let r1 = this.randNonZero(-5, 5);
      let r2 = this.randNonZero(-5, 5);
      if (r1 === r2) r2 = -r1;
      const p = -(r1 + r2);
      const q = r1 * r2;
      const c = q * this.randNonZero(-4, 4) * this.randChoice([1, 1, 2]);
      return this.makeExact(C, 2, 'Solution particulière constante (ordre 2)',
        'Trouver une solution particulière pour un second membre constant',
        `Déterminer la solution particulière constante $y_p$ de l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = ${c}$.`,
        this._cp_q(c, q),
        'Pour une fonction constante, $y\' = y\'\' = 0$.',
        `Il reste $${this.coefStr(q, 'y_p')} = ${c}$.`,
        `Si $y_p$ est constante, l'équation se réduit à $${this.coefStr(q, 'y_p')} = ${c}$ (possible car $${q} \\neq 0$, c'est-à-dire $0$ n'est pas racine caractéristique), donc $y_p = ${this.frac(c, q)}$.`);
    }
    if (t === 3) {
      const r1 = this.randNonZero(-4, 3);
      let r2 = this.randNonZero(-4, 4);
      if (r1 === r2) r2 = r1 === 4 ? -1 : r1 + 1 || 2;
      const A = this.randInt(-4, 4);
      const B = this.randInt(-6, 6);
      const p = -(r1 + r2);
      const q = r1 * r2;
      const c1n = B - r2 * A; const den = r1 - r2;
      const c2n = r1 * A - B;
      const lhs = `y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')}`.replace(/\s+$/, '');
      return this.makeExact(C, 3, 'Problème de Cauchy d\'ordre 2',
        'Déterminer les constantes à l\'aide des conditions initiales',
        `Soit $y$ la solution de $${q === 0 && p === 0 ? "y''" : lhs} = 0$ telle que $y(0) = ${A}$ et $y'(0) = ${B}$. On écrit $y(t) = C_1 e^{${this.poly([[r1, 't']])}} + C_2 e^{${this.poly([[r2, 't']])}}$. Donner $(C_1 ; C_2)$.`,
        `(${this._cp_q(c1n, den)};${this._cp_q(c2n, den)})`,
        'Écris $y(0)$ et $y\'(0)$ en fonction de $C_1$ et $C_2$.',
        `Résous le système $C_1 + C_2 = ${A}$ et $${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$.`,
        `$y(0) = C_1 + C_2 = ${A}$ et $y'(0) = ${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$. ${r2 === 1 ? 'En retranchant la première équation à la seconde' : r2 === -1 ? 'En ajoutant la première équation à la seconde' : `En retranchant à la seconde équation la première multipliée par $${r2}$`} : $${this.poly([[den, 'C_1']])} = ${c1n}$${den === 1 ? '' : `, d'où $C_1 = ${this.frac(c1n, den)}$`}, puis $C_2 = ${A === 0 ? '-C_1' : `${A} - C_1`} = ${this.frac(c2n, den)}$.`,
        { instruction: 'Saisir le couple (C1 ; C2), par exemple (2;-1/3).' });
    }
    const w = this.randInt(1, 5);
    const c = this.randNonZero(-12, 12);
    if (this.randInt(0, 1)) {
      return this.makeExact(C, 4, 'Résonance d\'un oscillateur non amorti',
        'Chercher une solution particulière lorsque le second membre est solution de l\'équation homogène',
        `On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[w, 't']])})$. Une solution particulière s'écrit $y_p(t) = k\\,t\\sin(${this.poly([[w, 't']])})$. Que vaut $k$ ?`,
        this._cp_q(c, 2 * w),
        `$\\cos(${this.poly([[w, 't']])})$ est solution de l'équation homogène : il y a résonance, d'où le facteur $t$.`,
        `Dérive deux fois $t\\sin(${this.poly([[w, 't']])})$ : $(t\\sin(\\omega t))'' = 2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)$.`,
        `Avec $\\omega = ${w}$ : $y_p'' + ${this.poly([[w * w, 'y_p']])} = k\\left(2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)\\right) + \\omega^2 k\\,t\\sin(\\omega t) = ${2 * w}k\\cos(${this.poly([[w, 't']])})$. On identifie $${2 * w}k = ${c}$, donc $k = ${this.frac(c, 2 * w)}$. L'amplitude croît linéairement : c'est la résonance.`);
    }
    let W = this.randInt(1, 6);
    if (W === w) W = w + 1;
    return this.makeExact(C, 4, 'Oscillateur forcé hors résonance',
      'Chercher une solution particulière de la forme du second membre',
      `On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[W, 't']])})$. Une solution particulière s'écrit $y_p(t) = A\\cos(${this.poly([[W, 't']])})$. Que vaut $A$ ?`,
      this._cp_q(c, w * w - W * W),
      `La pulsation forcée $${W}$ diffère de la pulsation propre $${w}$ : pas de résonance.`,
      `$(\\cos(\\Omega t))'' = -\\Omega^2\\cos(\\Omega t)$.`,
      `$y_p'' + ${this.poly([[w * w, 'y_p']])} = (${w * w} - ${W * W})A\\cos(${this.poly([[W, 't']])}) = ${w * w - W * W}A\\cos(${this.poly([[W, 't']])})$. On identifie $${w * w - W * W}A = ${c}$, donc $A = ${this.frac(c, w * w - W * W)}$.`);
  },
_L23_fin(n, d) {
    return this.frac(n, d).replace(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/, '$1$2/$3');
  },
_L2EDO_fams(tier) {
    return {
      1: [this._L2EDO_cauchy1, this._L2EDO_polyPart, this._L2EDO_sepConst],
      2: [this._L2EDO_expPart, this._L2EDO_cauchy2, this._L2EDO_sepCauchy],
      3: [this._L2EDO_expNil, this._L2EDO_detExp, this._L2EDO_sepInterv],
      4: [this._L2EDO_sysCI, this._L2EDO_reson, this._L2EDO_sepLogist]
    }[tier];
  },
_L2EDO_sepConst() {
    let r1, r2;
    do { r1 = this.randInt(-5, 5); r2 = this.randInt(-5, 5); } while (r1 >= r2);
    const a = this.randChoice(['t', 'e^{t}', '(1 + t^2)', '\\cos t', 't^2']);
    const fact = [r1, r2].sort((u, v) => Math.abs(u) - Math.abs(v)).map((r) => this._L2_fx(r, 'y')).join('');
    const both = (u, v) => `$y = ${u}$ et $y = ${v}$`;
    const ans = both(r1, r2);
    return this.makeMcq('L2-EDO', 1, 'Solutions constantes d\'une équation à variables séparables',
      'Déterminer les solutions constantes de $y\' = a(t) g(y)$',
      `Quelles sont les solutions constantes sur $\\mathbb{R}$ de l'équation $y' = ${a}\\,${fact}$ ?`,
      ans,
      [r1 === -r2 ? null : both(-r2, -r1), `$y = ${r1}$ uniquement`, `$y = ${r2}$ uniquement`, r1 === 0 || r2 === 0 ? null : '$y = 0$ uniquement', 'Aucune solution constante'],
      'Une fonction constante $y = c$ a une dérivée nulle : le second membre doit être nul pour tout $t$.',
      'Le facteur qui dépend de $t$ n\'est pas la fonction nulle : c\'est le facteur en $y$ qui doit s\'annuler en $c$.',
      `Si $y = c$ est constante, alors $y' = 0$ : il faut que le second membre soit nul pour tout $t$. Comme $t \\mapsto ${a.replace(/^\((.*)\)$/, '$1')}$ n'est pas la fonction nulle, cela équivaut à $${fact.replace(/y/g, 'c')} = 0$. Les solutions constantes sont donc ${ans}.`
    );
  },
_L2EDO_sepCauchy() {
    if (this.randChoice([true, false])) {
      const n = this.randInt(1, 3), k = this.randNonZero(-4, 4), m = this.randNonZero(-5, 5);
      const mon = n === 1 ? 't' : `t^${n}`;
      const coef = n === 1 ? String(k) : this.coefStr(n * k, n === 2 ? 't' : 't^2');
      const lead = n === 1 ? this.coefStr(k, 'y^2') : `${coef}\\,y^2`;
      const denom = (c, v = m) => this.poly([[v, ''], [c, mon]]);
      const inv = (s) => `$y(t) = \\frac{1}{${s}}$`;
      const ans = inv(denom(-k));
      return this.makeMcq('L2-EDO', 2, 'Problème de Cauchy à variables séparables',
        'Séparer les variables dans $y\' = a(t) y^2$',
        `Déterminer la solution maximale du problème $y' = ${lead}$, $y(0) = ${this.frac(1, m)}$.`,
        ans,
        [inv(denom(k)), inv(denom(-k, -m)), n === 1 ? inv(denom(-2 * k)) : inv(denom(-n * k)), `$y(t) = ${this.poly([[this.frac(1, m), ''], [-k, mon]])}$`, `$y(t) = ${this.frac(1, m) === '1' ? '' : this.frac(1, m) === '-1' ? '-' : `${this.frac(1, m)}\\,`}e^{${this.coefStr(k, mon)}}$`],
        '$y(0) \\neq 0$ et la fonction nulle est solution : par unicité, $y$ ne s\'annule pas et on peut diviser par $y^2$.',
        `Une primitive de $\\frac{y'}{y^2}$ est $-\\frac{1}{y}$, donc $-\\frac{1}{y(t)} = ${this.poly([[k, mon], ['C', '']])}$ ; la condition initiale fixe $C$.`,
        `En divisant par $y^2$ : $\\frac{y'}{y^2} = ${n === 1 ? k : coef}$, donc $-\\frac{1}{y(t)} = ${this.poly([[k, mon], ['C', '']])}$. La condition $y(0) = ${this.frac(1, m)}$ donne $C = ${-m}$, d'où $\\frac{1}{y(t)} = ${denom(-k)}$, c'est-à-dire ${ans}, sur le plus grand intervalle contenant $0$ où ce dénominateur ne s'annule pas.`
      );
    }
    const k = this.randNonZero(-6, 6), m = this.randInt(1, 9);
    const lnM = m === 1 ? 0 : `\\ln ${m}`;
    const lnOf = (c, v = m) => `$y(t) = \\ln(${this.poly([[c, 't'], [v, '']])})$`;
    const ans = lnOf(k);
    return this.makeMcq('L2-EDO', 2, 'Problème de Cauchy à variables séparables',
      'Séparer les variables dans $y\' = k e^{-y}$',
      `Déterminer la solution maximale du problème $y' = ${this.coefStr(k, 'e^{-y}')}$, $y(0) = ${lnM}$.`,
      ans,
      [lnOf(-k), lnOf(2 * k), lnOf(k, m + 1), `$y(t) = ${this.poly([[k, 't'], [lnM, '']])}$`],
      'Multiplie les deux membres par $e^{y}$ : $y\'e^{y}$ est la dérivée de $e^{y}$.',
      `On a $(e^{y})' = ${k}$, donc $e^{y(t)} = ${this.poly([[k, 't'], ['C', '']])}$ ; la condition initiale fixe $C$.`,
      `En multipliant par $e^{y}$ : $(e^{y})' = ${k}$, donc $e^{y(t)} = ${this.poly([[k, 't'], ['C', '']])}$. Comme $e^{y(0)} = ${m}$, on a $C = ${m}$, d'où ${ans}, sur l'intervalle où $${this.poly([[k, 't'], [m, '']])} > 0$.`
    );
  },
_L2EDO_sepInterv() {
    const iv = (u, v) => `$]${u} ; ${v}[$`;
    const R = '$\\mathbb{R}$';
    const h1 = 'Sépare les variables pour obtenir l\'expression de $\\frac{1}{y(t)}$, en utilisant que $y$ ne s\'annule pas.';
    const h2 = 'On obtient $\\frac{1}{y(t)} = \\frac{1}{y(0)} - A(t)$, où $A$ est la primitive nulle en $0$ du coefficient $a(t)$ : cherche où cette expression s\'annule de part et d\'autre de $0$.';
    const title = 'Intervalle maximal d\'une solution';
    const skill = 'Déterminer l\'intervalle de résolution d\'une équation non linéaire';
    if (this.randChoice([true, false])) {
      const k = this.randNonZero(-3, 3), y0 = this.randNonZero(-6, 6), p = k * y0;
      const t = this.frac(1, p), mt = this.frac(-1, p);
      const ans = p > 0 ? iv('-\\infty', t) : iv(t, '+\\infty');
      const lim = p > 0 ? iv(t, '+\\infty') : iv('-\\infty', t);
      const sym = p > 0 ? iv(mt, t) : iv(t, mt);
      const other = p > 0 ? iv('-\\infty', p) : iv(p, '+\\infty');
      return this.makeMcq('L2-EDO', 3, title, skill,
        `Quel est l'intervalle de définition de la solution maximale du problème $y' = ${this.coefStr(k, 'y^2')}$, $y(0) = ${y0}$ ?`,
        ans, [lim, R, sym, other], h1, h2,
        `La fonction nulle est solution et $y(0) \\neq 0$, donc $y$ ne s'annule pas. En séparant, $-\\frac{1}{y(t)} = ${this.poly([[k, 't'], ['C', '']])}$ avec $C = ${this.frac(-1, y0)}$, d'où $y(t) = ${y0 < 0 ? '-' : ''}\\frac{${Math.abs(y0)}}{${this.poly([[1, ''], [-p, 't']])}}$. Le dénominateur s'annule en $t = ${t}$, où $y$ n'est pas prolongeable. L'intervalle maximal est celui qui contient $0$ : ${ans}.`
      );
    }
    const k = this.randChoice([-3, -2, -1, 1, 2, 3]), s = this.randInt(1, 5), blow = this.randChoice([true, false]);
    const m = blow ? k * s * s : -k * s * s;
    const ms = `-${s}`;
    const denom = this.poly([[m, ''], [-k, 't^2']]);
    const inner = iv(ms, s);
    const ans = blow ? inner : R;
    const distr = blow
      ? [R, iv(-s * s, s * s), iv('-\\infty', s), iv(ms, '+\\infty'), iv(0, s)]
      : [inner, iv(-s * s, s * s), iv('-\\infty', s), iv(0, '+\\infty')];
    const fin = blow
      ? `Cette expression s'annule en $t = \\pm ${s}$, où $y$ n'est pas prolongeable : l'intervalle maximal contenant $0$ est ${ans}.`
      : `Cette expression vaut $${k === -1 ? `t^2 + ${s * s}` : this.coefStr(-k, `(t^2 + ${s * s})`)}$ et ne s'annule jamais : la solution est définie sur ${ans}.`;
    return this.makeMcq('L2-EDO', 3, title, skill,
      `Quel est l'intervalle de définition de la solution maximale du problème $y' = ${this.coefStr(2 * k, 't')}\\,y^2$, $y(0) = ${this.frac(1, m)}$ ?`,
      ans, distr, h1, h2,
      `La fonction nulle est solution et $y(0) \\neq 0$, donc $y$ ne s'annule pas. En séparant, $-\\frac{1}{y(t)} = ${this.poly([[k, 't^2'], ['C', '']])}$ avec $C = ${-m}$, d'où $\\frac{1}{y(t)} = ${denom}$. ${fin}`
    );
  },
_L2EDO_sepLogist() {
    let a, b, y0;
    do { a = this.randInt(1, 6); b = this.randInt(1, 4); y0 = this.randInt(1, 8); } while (a === b * y0);
    const K = this.frac(a, b), B = this.frac(a - b * y0, b * y0);
    const g = this.poly([[a, ''], [-b, 'y']]);
    const g0Val = this.frac(y0, a - b * y0);
    const g0 = g0Val === '1' ? '' : g0Val === '-1' ? '-' : `${g0Val}\\,`;
    const ex = this.coefStr(-a, 't');
    const T = (u, v) => `$(K ; B) = ${this._L23_tup([u, v])}$`;
    const ans = T(K, B);
    const dec = a === 1 ? `\\frac{1}{y} + \\frac{${b}}{${g}}` : `\\frac{1}{${a}}\\left(\\frac{1}{y} + \\frac{${b}}{${g}}\\right)`;
    return this._L23_mcq('L2-EDO', 4, 'Équation logistique',
      'Résoudre une équation logistique par séparation des variables',
      `La solution maximale du problème $y' = y(${g})$, $y(0) = ${y0}$ s'écrit, sur son intervalle de définition, $y(t) = \\frac{K}{1 + Be^{${ex}}}$ avec $K$ et $B$ réels. Donner $(K ; B)$.`,
      ans,
      [T(K, this.frac(a - b * y0, -b * y0)), T(K, this.frac(b * y0, a - b * y0)), T(this.frac(b, a), B), T(a, B), T(K, y0)],
      `Sépare les variables et décompose $\\frac{1}{y(${g})}$ en éléments simples ; la constante $K$ est la solution constante non nulle.`,
      `$K = ${K}$ et la condition initiale s'écrit $\\frac{K}{1 + B} = ${y0}$.`,
      `Les solutions constantes sont $0$ et $${K}$, et $y$ ne les atteint pas car $y(0) = ${y0}$. On a $\\frac{1}{y(${g})} = ${dec}$, d'où en intégrant $\\ln\\left|\\frac{y}{${g}}\\right| = ${this.coefStr(a, 't')} + c$, soit $\\frac{y}{${g}} = ${g0}e^{${this.coefStr(a, 't')}}$ (valeur en $t = 0$). En isolant $y$, on trouve $K = ${K}$ et $B = ${B}$ ; on vérifie $\\frac{K}{1 + B} = ${y0}$.`,
      `(${this._L23_fin(a, b)};${this._L23_fin(a - b * y0, b * y0)})`, 'Saisir (K;B), fractions acceptées.'
    );
  },
_L2EDO_ord1Norm() {
    let al, be, ga, y0;
    do {
      al = this.randChoice([2, 3, 4, 5, -2, -3]); be = this.randNonZero(-7, 7); ga = this.randNonZero(-9, 9); y0 = this.randInt(-4, 4);
    } while (be % al === 0 || y0 * be === ga);
    const lhs = this.poly([[al, "y'"], [be, 'y']]);
    const k = this.frac(-be, al), D = this.frac(ga, be), C = this.frac(y0 * be - ga, be);
    const minusD = /^-/.test(D) ? `+ ${D.slice(1)}` : `- ${D}`;
    return this.makeExact('L2-EDO', 2, 'Équation linéaire d\'ordre 1 à second membre constant',
      'Normaliser l\'équation, puis solution homogène + solution particulière constante',
      `On considère le problème de Cauchy $${lhs} = ${ga}$, $y(0) = ${y0}$. Sa solution s'écrit $y(t) = Ce^{kt} + D$ avec $k$, $C$ et $D$ réels. Déterminer $(k ; C ; D)$.`,
      `(${this._L23_fin(-be, al)};${this._L23_fin(y0 * be - ga, be)};${this._L23_fin(ga, be)})`,
      'Divise par le coefficient de $y\'$ pour obtenir une équation $y\' = ky + b$ : la solution homogène est $Ce^{kt}$ ; cherche ensuite une solution particulière constante, puis utilise la condition initiale.',
      `En divisant par $${this.paren(al)}$, l'équation homogène s'écrit $y' = ${k}\\,y$ ; la condition initiale s'écrit $C + D = ${y0}$.`,
      `L'équation homogène $${lhs} = 0$ équivaut à $y' = ${k}\\,y$ : ses solutions sont $t \\mapsto Ce^{${k}t}$, donc $k = ${k}$. ${be === 1 ? `La solution particulière constante est $D = ${D}$` : `La solution particulière constante $D$ vérifie $${this.coefStr(be, 'D')} = ${ga}$, d'où $D = ${D}$`}. Enfin $y(0) = C + D = ${y0}$ donne $C = ${y0} ${minusD} = ${C}$. Donc $(k ; C ; D) = \\left(${k} ; ${C} ; ${D}\\right)$.`,
      { instruction: 'Saisir (k;C;D), fractions acceptées, par exemple (-3/2;1/3;2).' });
  },
_L2EDO_cauchy1() {
    const a = this.randNonZero(-4, 4), b = this.randNonZero(-8, 8), y0 = this.randInt(-5, 5);
    const D = this.frac(b, a), C = this.frac(y0 * a - b, a);
    const T = (u, v) => `$(C ; D) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-EDO', 1, 'Problème de Cauchy d\'ordre 1 à second membre constant',
      'Résoudre $y\' + ay = b$ avec condition initiale',
      `La solution du problème $y' ${this.formatSign(a)}y = ${b}$, $y(0) = ${y0}$ s'écrit $y(t) = Ce^{${this.coefStr(-a, 't')}} + D$. Donner $(C ; D)$.`.replace(/ ([+-]) 1y/, ' $1 y'),
      T(C, D), [T(this.frac(y0 * a + b, a), D), T(y0, D), T(C, this.frac(-b, a)), T(this.frac(y0 * a - b, a), b)].filter((x) => x !== T(C, D)),
      'Cherche d\'abord une solution particulière constante.',
      'La condition $y(0)$ fixe ensuite la constante devant l\'exponentielle.',
      `La constante $D$ vérifie $${this.coefStr(a, 'D')} = ${b}$, donc $D = ${D}$. Puis $y(0) = C + D = ${y0}$ donne $C = ${C}$.`,
      `(${this._L23_fin(y0 * a - b, a)};${this._L23_fin(b, a)})`, 'Saisir (C;D), fractions acceptées.'
    );
  },
_L2EDO_polyPart() {
    let a, p, q;
    do { a = this.randNonZero(-3, 3); p = this.randInt(-4, 4); q = this.randInt(-4, 4); } while (p === 0);
    const al = a * p, be = p + a * q;
    const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-EDO', 1, 'Solution particulière polynomiale',
      'Chercher une solution particulière de la forme du second membre',
      `L'équation $y' ${this.formatSign(a)}y = ${this.poly([[al, 't'], [be, '']])}$ admet une solution particulière affine $y_p(t) = pt + q$. Donner $(p ; q)$.`.replace(/ ([+-]) 1y/, ' $1 y'),
      T(p, q), [T(q, p), T(p, this.frac(be, a)), T(this.frac(al, a), be), T(-p, -q)].filter((x) => x !== T(p, q)),
      'Remplace $y_p$ dans l\'équation et identifie les coefficients de $t$ et les constantes.',
      `$y_p' = p$, donc $p ${this.formatSign(a)}(pt + q) = ${this.poly([[al, 't'], [be, '']])}$.`.replace(/ ([+-]) 1\(/, ' $1 ('),
      `Identification : $${this.coefStr(a, 'p')} = ${al}$ donne $p = ${p}$, puis $p ${this.formatSign(a)}q = ${be}$ donne $q = ${q}$.`.replace(/ ([+-]) 1q/, ' $1 q'),
      `(${p};${q})`, 'Saisir (p;q).'
    );
  },
_L2EDO_expPart() {
    let p, q, k, c, d;
    do { p = this.randInt(-4, 4); q = this.randInt(-4, 6); k = this.randNonZero(-3, 3); c = this.randNonZero(-6, 6); d = k * k + p * k + q; } while (d === 0);
    const lhs = this.poly([[1, "y''"], [p, "y'"], [q, 'y']]);
    const ans = this.frac(c, d);
    return this.makeMcq('L2-EDO', 2, 'Second membre exponentiel (ordre 2)',
      'Chercher $y_p = Ae^{kt}$ quand $k$ n\'est pas racine caractéristique',
      `L'équation $${lhs} = ${this.coefStr(c, `e^{${this.coefStr(k, 't')}}`)}$ admet une solution particulière $y_p(t) = Ae^{${this.coefStr(k, 't')}}$. Calculer $A$.`,
      `$A = ${ans}$`,
      [this.frac(c, k * k), this.frac(c, d + 2 * p * k || 1), this.frac(-c, d), this.frac(c, k * k - p * k + q || 1), String(c)].map((x) => `$A = ${x}$`),
      'Remplace $y_p$ : $y_p\' = kAe^{kt}$ et $y_p\'\' = k^2Ae^{kt}$.',
      'On obtient $A(k^2 + pk + q) = c$, où $k^2 + pk + q$ est le polynôme caractéristique évalué en $k$.',
      `Avec $\\chi(r) = ${this.polyX([1, p, q], 'r')}$, on obtient $A \\, \\chi(${k}) = ${c}$ et $\\chi(${k}) = ${d}$, donc $A = ${ans}$.`
    );
  },
_L2EDO_cauchy2() {
    let r1, r2, C1, C2;
    do { r1 = this.randInt(-3, 3); r2 = this.randInt(-3, 3); C1 = this.randInt(-4, 4); C2 = this.randInt(-4, 4); } while (r1 >= r2 || (C1 === 0 && C2 === 0));
    const y0 = C1 + C2, y1 = r1 * C1 + r2 * C2;
    const lhs = this.poly([[1, "y''"], [-(r1 + r2), "y'"], [r1 * r2, 'y']]);
    const T = (u, v) => `$(C_1 ; C_2) = ${this._L23_tup([u, v])}$`;
    const sol = `y(t) = C_1${this._L2_exp(r1)} + C_2${this._L2_exp(r2)}`;
    return this._L23_mcq('L2-EDO', 2, 'Problème de Cauchy d\'ordre 2',
      'Déterminer les constantes à partir des conditions initiales',
      `La solution de $${lhs} = 0$ telle que $y(0) = ${y0}$ et $y'(0) = ${y1}$ s'écrit $${sol}$. Donner $(C_1 ; C_2)$.`,
      T(C1, C2), [T(C2, C1), T(-C1, -C2), T(y0, y1), T(C1 + 1, C2 - 1)].filter((x) => x !== T(C1, C2)),
      `Les racines caractéristiques sont $${r1}$ et $${r2}$.`,
      `Écris $y(0) = C_1 + C_2$ et $y'(0) = ${this.poly([[r1, 'C_1'], [r2, 'C_2']])}$, puis résous le système.`,
      r1 === 0
        ? `Le système s'écrit $C_1 + C_2 = ${y0}$, $${this.coefStr(r2, 'C_2')} = ${y1}$. ${r2 === 1 ? 'La seconde équation donne directement $C_2$' : `La seconde équation donne $C_2 = ${C2}$`}, puis la première donne $C_1 = ${C2 === 0 ? `${y0}` : `${y0} - ${this.paren(C2)} = ${C1}`}$.`
        : `Le système $C_1 + C_2 = ${y0}$, $${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${y1}$ donne (en retranchant $${this.paren(r1)}$ fois la première équation à la seconde) $${this.coefStr(r2 - r1, 'C_2')} = ${y1 - r1 * y0}$${r2 - r1 === 1 ? '' : `, soit $C_2 = ${C2}$`}, puis $C_1 = ${C1}$.`
    );
  },
_L2EDO_expNil() {
    let a, b, c;
    do { a = this.randNonZero(-4, 4); b = this.randInt(-4, 4); c = this.randNonZero(-4, 4); } while (false);
    const N = [[0, a, b], [0, 0, c], [0, 0, 0]];
    const ans = this.frac(2 * b + a * c, 2);
    return this.makeMcq('L2-EDO', 3, 'Exponentielle d\'une matrice nilpotente',
      'Calculer $e^N = I + N + \\frac{N^2}{2}$ quand $N^3 = 0$',
      `Soit $N = ${this._L2_pm(N)}$. Calculer le coefficient $(e^N)_{13}$ (ligne $1$, colonne $3$) de l'exponentielle de $N$.`,
      `$(e^N)_{13} = ${ans}$`,
      [String(b), this.frac(b + a * c, 1), this.frac(2 * b - a * c, 2), this.frac(6 * b + a * c, 6)].map((x) => `$(e^N)_{13} = ${x}$`),
      '$N$ est strictement triangulaire, donc nilpotente : la série $\\sum \\frac{N^k}{k!}$ est une somme finie.',
      '$N^3 = 0$, donc $e^N = I_3 + N + \\frac{1}{2}N^2$ ; calcule $N^2$.',
      `$N^2$ n'a qu'un coefficient non nul, $(N^2)_{13} = ${this.paren(a)} \\times ${this.paren(c)} = ${a * c}$. Donc $(e^N)_{13} = ${b} + \\frac{${a * c}}{2} = ${ans}$.`.replace(`\\frac{${a * c}}{2}`, this.frac(a * c, 2)).replace('+ -', '- ')
    );
  },
_L2EDO_detExp() {
    let M;
    do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-4, 4))); } while (M[0][0] + M[1][1] + M[2][2] === 0);
    const tr = M[0][0] + M[1][1] + M[2][2];
    const t = this.randInt(1, 3);
    return this.makeMcq('L2-EDO', 3, 'Déterminant d\'une exponentielle de matrice',
      'Utiliser $\\det(e^{tA}) = e^{t \\, \\mathrm{Tr}(A)}$',
      `Soit $A = ${this._L2_pm(M)}$. On a $\\det\\left(e^{${t === 1 ? '' : t}A}\\right) = e^{k}$ pour un entier $k$. Donner $k$.`,
      `$k = ${t * tr}$`,
      [t * this._L2_det3(M), tr, t * tr + 1, -t * tr].filter((x) => x !== t * tr).map((x) => `$k = ${x}$`),
      'Trigonalise $A$ dans $\\mathbb{C}$ : $e^{tA}$ est semblable à une matrice triangulaire de diagonale $e^{t\\lambda_i}$.',
      'Le déterminant de $e^{tA}$ est donc $\\prod_i e^{t\\lambda_i} = e^{t \\sum_i \\lambda_i}$.',
      `$\\det\\left(e^{${t === 1 ? '' : t}A}\\right) = e^{${t === 1 ? '' : `${t} `}\\mathrm{Tr}(A)}$ et $\\mathrm{Tr}(A) = ${tr}$, donc $k = ${t * tr}$.`
    );
  },
_L2EDO_sysCI() {
    let l1, l2, P, A;
    do {
      l1 = this.randInt(-3, 3); l2 = this.randInt(-3, 3);
      P = this._L2_unimod(2);
      A = this._L2_conj(P, [[l1, 0], [0, l2]]);
    } while (l1 >= l2 || A.flat().some((x) => Math.abs(x) > 20));
    const v1 = [P[0][0], P[1][0]], v2 = [P[0][1], P[1][1]];
    let c1, c2;
    do { c1 = this.randInt(-3, 3); c2 = this.randInt(-3, 3); } while (c1 === 0 && c2 === 0);
    const X0 = [c1 * v1[0] + c2 * v2[0], c1 * v1[1] + c2 * v2[1]];
    const T = (u, v) => `$(c_1 ; c_2) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-EDO', 4, 'Système différentiel avec condition initiale',
      'Résoudre $X\' = AX$, $X(0) = X_0$ dans une base propre',
      `Soit $A = ${this._L2_pm(A)}$, de vecteurs propres $v_1 = ${this._L2_col(v1)}$ (valeur propre $${l1}$) et $v_2 = ${this._L2_col(v2)}$ (valeur propre $${l2}$). La solution de $X' = AX$ avec $X(0) = ${this._L2_col(X0)}$ s'écrit $X(t) = c_1 ${this._L2_exp(l1)} v_1 + c_2 ${this._L2_exp(l2)} v_2$. Donner $(c_1 ; c_2)$.`,
      T(c1, c2), [T(c2, c1), T(-c1, -c2), T(X0[0], X0[1]), T(c1, -c2)].filter((x) => x !== T(c1, c2)),
      'En $t = 0$ : $X(0) = c_1 v_1 + c_2 v_2$.',
      'Décompose $X(0)$ dans la base $(v_1, v_2)$ en résolvant un système $2 \\times 2$.',
      `$c_1 ${this._L2_col(v1)} + c_2 ${this._L2_col(v2)} = ${this._L2_col(X0)}$ donne $c_1 = ${c1}$ et $c_2 = ${c2}$.`,
      `(${c1};${c2})`, 'Saisir (c1;c2).'
    );
  },
_L2EDO_reson() {
    let r1, r2;
    do { r1 = this.randInt(-3, 3); r2 = this.randInt(-3, 3); } while (r1 === r2);
    const c = this.randNonZero(-4, 4);
    const lhs = this.poly([[1, "y''"], [-(r1 + r2), "y'"], [r1 * r2, 'y']]);
    const ans = this.frac(c, r1 - r2);
    const ek = r1 === 0 ? '' : `e^{${this.coefStr(r1, 't')}}`;
    return this.makeMcq('L2-EDO', 4, 'Second membre résonant (racine simple)',
      'Chercher $y_p = Ate^{rt}$ quand $r$ est racine simple',
      `L'équation $${lhs} = ${r1 === 0 ? c : this.coefStr(c, ek)}$ admet une solution particulière $y_p(t) = At${ek}$. Calculer $A$.`,
      `$A = ${ans}$`,
      [this.frac(c, r2 - r1), this.frac(c, r1 * r1 - (r1 + r2) * r1 + r1 * r2 || 1), String(c), this.frac(c, 2 * r1 - r2 + 1 === 0 ? 3 : 2 * r1 - r2 + 1)].map((x) => `$A = ${x}$`),
      `$${r1}$ est racine simple de l'équation caractéristique : $Ae^{${this.coefStr(r1, 't')}}$ ne peut pas convenir.`.replace('e^{0}', '').replace('$Ae^{}$', '$A$'),
      `Avec $y_p = At${ek}$, le calcul donne $A \\, \\chi'(${r1}) = ${c}$ où $\\chi(r) = ${this.polyX([1, -(r1 + r2), r1 * r2], 'r')}$.`,
      `$\\chi'(r) = ${this.poly([[2, 'r'], [-(r1 + r2), '']])}$ et $\\chi'(${r1}) = ${r1 - r2}$, donc $A = ${ans}$.`
    );
  }
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA6(tier) {
    const xq = this._lyX('TA6', tier, [2, 2, 2, 3][tier - 1]); if (xq) return xq;
    const T = 'TA6';
    const ex = (k, v = 'x') => `e^{${this.coefStr(k, v)}}`;
    if (tier === 1) {
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6); const c = this.randInt(-7, 7);
        const f = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
        const F = this.poly([[this.frac(a, 3), 'x^3'], [this.frac(b, 2), 'x^2'], [c, 'x']]);
        return this._Tx(this.makeMcq(T, 1, 'Primitive d\'une fonction polynôme',
          'Utiliser les primitives de $x^n$',
          `Soit $f(x) = ${f}$. Déterminer la primitive $F$ de $f$ sur $\\mathbb{R}$ qui vérifie $F(0) = 0$.`,
          `$F(x) = ${F}$`,
          [`$F(x) = ${this.poly([[2 * a, 'x'], [b, '']])}$`, `$F(x) = ${this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x']])}$`, `$F(x) = ${this.poly([[this.frac(a, 2), 'x^3'], [b, 'x^2'], [c, 'x']])}$`, `$F(x) = ${this.poly([[this.frac(a, 3), 'x^3'], [b, 'x^2'], [c, 'x']])}$`],
          'Une primitive de $x^n$ est $\\frac{x^{n+1}}{n+1}$.',
          'Vérifie en dérivant : on doit retrouver $f$.',
          `On prend une primitive de chaque terme ($x^n$ a pour primitive $\\frac{x^{n+1}}{n+1}$), sans constante puisque $F(0) = 0$ : $F(x) = ${F}$, et on vérifie que $F'(x) = ${f} = f(x)$.`
        ), this.polyPlain([[a, 3], [b, 2], c, 0]), 'Écrire $F(x)$ sous forme développée et réduite.', null, 'developpement');
      }
      const a = this.randNonZero(-6, 6);
      const k = this.randChoice([-4, -3, -2, -1, 2, 3, 4]);
      const k2 = k === -1 ? -2 : k + 1;
      const F = this.poly([[this.frac(a, k), ex(k)]]);
      return this._Tx(this.makeMcq(T, 1, 'Primitive de $e^{kx}$',
        'Utiliser une primitive de $e^{kx}$',
        `Soit $f(x) = ${this.poly([[a, ex(k)]])}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
        `$F(x) = ${F}$`,
        [`$F(x) = ${this.poly([[a * k, ex(k)]])}$`, `$F(x) = ${this.poly([[a, ex(k)]])}$`, `$F(x) = ${this.poly([[this.frac(a, k2), ex(k2)]])}$`, `$F(x) = ${this.poly([[this.frac(a, k), ex(k)], [this.frac(a, k), 'x']])}$`],
        'Une primitive de $e^{kx}$ est $\\frac{1}{k}e^{kx}$ pour $k \\neq 0$.',
        'Vérifie en dérivant.',
        `Comme $(${ex(k)})' = ${this.coefStr(k, ex(k))}$, on a $F'(x) = ${this.frac(a, k)} \\times ${this.paren(k)} \\times ${ex(k)} = ${this.poly([[a, ex(k)]])} = f(x)$.`
      ), this._Tq(a, k), `Une primitive s'écrit $F(x) = \\lambda ${ex(k)}$ : saisir $\\lambda$.`);
    }
    if (tier === 2) {
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-5, 5); const b = this.randNonZero(-9, 9);
        const y0 = this.frac(-b, a);
        return this._Tx(this.makeMcq(T, 2, 'Solution constante de $y\' = ay + b$',
          'Chercher une solution particulière constante',
          `Quelle est la solution constante de l'équation différentielle $y' = ${this.poly([[a, 'y'], [b, '']])}$ ?`,
          `$y = ${y0}$`,
          [`$y = ${this.frac(b, a)}$`, `$y = ${this.frac(-a, b)}$`, `$y = ${b}$`, `$y = ${-b}$`, `$y = ${a}$`],
          'Une fonction constante a une dérivée nulle.',
          `Résous $0 = ${this.poly([[a, 'y'], [b, '']])}$.`,
          `Si $y$ est constante, $y' = 0$ donc $${this.poly([[a, 'y'], [b, '']])} = 0$, soit $y = ${y0}$.`
        ), this._Tq(-b, a), 'Saisir la valeur de la constante (entier ou fraction irréductible).');
      }
      const a = this.randNonZero(-4, 4); const y0 = this.randNonZero(-5, 6);
      const ans = this.poly([[y0, ex(a)]]);
      const ds = [this.poly([[y0, ex(-a)]]), this.poly([[y0 * a, ex(a)]]), this.poly([[1, ex(a)], [y0 - 1, '']]), this.poly([[a, ex(y0)]]), this.poly([[y0, ex(a === -1 ? -2 : a + 1)]]), this.poly([[y0 + 1, ex(a)]]), this.poly([[y0, ex(a)], [a, '']])];
      return this._Tx(this.makeMcq(T, 2, 'Équation $y\' = ay$ avec condition initiale',
        'Résoudre $y\' = ay$ et utiliser une condition initiale',
        `Déterminer la solution $y$ de l'équation différentielle $y' = ${this.coefStr(a, 'y')}$ vérifiant $y(0) = ${y0}$.`,
        `$y(x) = ${ans}$`,
        ds.map((d) => `$y(x) = ${d}$`),
        'Les solutions de $y\' = ay$ sont les fonctions $x \\mapsto Ce^{ax}$.',
        'Détermine $C$ avec $y(0)$.',
        `$y(x) = C${ex(a)}$ et $y(0) = C = ${y0}$, donc $y(x) = ${ans}$.`
      ), [y0, a], 'La solution s\'écrit $y(x) = Ce^{kx}$ : saisir (C ; k).');
    }
    if (tier === 3) {
      if (Math.random() < 0.35) {
        const k = this.randInt(1, 5); const b = this.randNonZero(-12, 12); const c = this.randInt(-6, 6);
        const L = this.frac(b, k);
        if (L === String(c)) return this.gen_TA6(3);
        const eqn = `y' = ${this.poly([[-k, 'y'], [b, '']])}`;
        return this.makeMcq(T, 3, 'Limite en $+\\infty$ d\'une solution de $y\' = ay + b$',
          'Résoudre $y\' = ay + b$ et étudier le comportement de la solution en $+\\infty$',
          `Soit $y$ la solution de l'équation différentielle $${eqn}$ vérifiant $y(0) = ${c}$. Déterminer $\\lim_{x \\to +\\infty} y(x)$.`,
          `$${L}$`,
          (b % k === 0 ? [`$${c}$`, '$0$', '$+\\infty$', `$${this.frac(-b, k)}$`, `$${b}$`]
            : [`$${this.frac(-b, k)}$`, `$${this.frac(b, k + 1)}$`, `$${this.frac(b, 2 * k)}$`, `$${this.frac(c * k - b, k)}$`, '$+\\infty$'].filter((x) => !/^\$-?\d+\$$/.test(x)))
            .filter((x, i, arr) => x !== `$${L}$` && arr.indexOf(x) === i),
          `Les solutions s'écrivent $y(x) = Ce^{${-k === -1 ? '-' : -k}x} + d$ où $d$ est la solution constante.`,
          `Comme $${-k} < 0$, $e^{${-k === -1 ? '-' : -k}x}$ tend vers $0$ en $+\\infty$.`,
          `La solution constante vérifie $0 = ${this.poly([[-k, 'd'], [b, '']])}$, soit $d = ${L}$. Donc $y(x) = Ce^{${-k === -1 ? '-' : -k}x} ${b / k < 0 ? '-' : '+'} ${this.frac(Math.abs(b), k)}$ avec $C = ${c} ${b / k < 0 ? '+' : '-'} ${this.frac(Math.abs(b), k)}$ (condition initiale). Comme $e^{${-k === -1 ? '-' : -k}x} \\to 0$, $\\lim_{x \\to +\\infty} y(x) = ${L}$, quelle que soit la condition initiale.`
        );
      }
      const a = this.randNonZero(-4, 4); const m = this.randNonZero(-5, 5); const b = -a * m;
      let c = this.randInt(-5, 6); if (c === m) c = m + 1;
      const K = c - m;
      const ans = this.poly([[K, ex(a)], [m, '']]);
      const form = Math.random() < 0.5;
      const eq = form ? `y' = ${this.poly([[a, 'y'], [b, '']])}` : `${this.poly([[1, "y'"], [-a, 'y']])} = ${b}`;
      const ds = [this.poly([[c, ex(a)], [m, '']]), this.poly([[K, ex(a)], [-m, '']]), this.poly([[c + m, ex(a)], [-m, '']]), this.poly([[K, ex(-a)], [m, '']])];
      return this._Tx(this.makeMcq(T, 3, 'Équation $y\' = ay + b$ avec condition initiale',
        'Résoudre une équation différentielle linéaire du premier ordre',
        `Déterminer la solution de l'équation différentielle $${eq}$ vérifiant $y(0) = ${c}$.`,
        `$y(x) = ${ans}$`,
        ds.map((d) => `$y(x) = ${d}$`),
        'Les solutions sont de la forme $y(x) = Ce^{ax} - \\frac{b}{a}$.',
        `La solution constante est $y = ${m}$.`,
        `${form ? '' : `L'équation s'écrit $y' = ${this.poly([[a, 'y'], [b, '']])}$. `}Les solutions sont $y(x) = ${this.poly([['C', ex(a)], [m, '']])}$. Avec $y(0) = C ${this.formatSign(m)} = ${c}$, on trouve $C = ${K}$, d'où $y(x) = ${ans}$.`
      ), [K, a, m], 'La solution s\'écrit $y(x) = Ce^{kx} + d$ : saisir (C ; k ; d).');
    }
    const f = this.randInt(1, 3);
    if (f === 1) {
      const k = this.randNonZero(-4, 4); const al = this.randNonZero(-4, 4); const be = this.randInt(-4, 4);
      const m = -k * al; const p = al - k * be;
      const ans = this.poly([[al, 'x'], [be, '']]);
      return this._Tx(this.makeMcq(T, 4, 'Solution particulière affine',
        'Chercher une solution particulière d\'une forme donnée',
        `On considère l'équation différentielle $y' = ${this.poly([[k, 'y'], [m, 'x'], [p, '']])}$. Quelle fonction affine $x \\mapsto \\alpha x + \\beta$ en est solution ?`,
        `$y = ${ans}$`,
        [`$y = ${this.poly([[-al, 'x'], [be, '']])}$`, `$y = ${this.poly([[al, 'x'], [-be, '']])}$`, `$y = ${this.poly([[m, 'x'], [p, '']])}$`, `$y = ${this.poly([[al, 'x'], [be + 1, '']])}$`, `$y = ${this.poly([[al + 1, 'x'], [be, '']])}$`, `$y = ${this.poly([[al, 'x'], [be - 2, '']])}$`],
        'Remplace $y$ par $\\alpha x + \\beta$ et $y\'$ par $\\alpha$.',
        'Identifie les coefficients de $x$ et les termes constants.',
        `En remplaçant, $\\alpha = ${this.poly([[k, '\\alpha x'], [k, '\\beta'], [m, 'x'], [p, '']])}$ pour tout $x$, d'où $${this.poly([[k, '\\alpha'], [m, '']])} = 0$ et $\\alpha = ${this.poly([[k, '\\beta'], [p, '']])}$. On obtient $\\alpha = ${al}$ et $\\beta = ${be}$ : $y = ${ans}$.`
      ), [al, be], 'Saisir le couple (α ; β).');
    }
    if (f === 2) {
      const k = this.randNonZero(-3, 3); const b = this.randInt(-4, 4);
      let c = this.randInt(1, 9); while (b * b >= 4 * c) c++;
      const den = this.poly([[1, 'x^2'], [b, 'x'], [c, '']]);
      const num = this.poly([[2 * k, 'x'], [k * b, '']]);
      const ans = this.coefStr(k, `\\ln(${den})`);
      return this._Tx(this.makeMcq(T, 4, 'Primitive de la forme $\\frac{u\'}{u}$',
        'Reconnaître une forme $\\frac{u\'}{u}$',
        `Soit $f(x) = \\frac{${num}}{${den}}$ sur $\\mathbb{R}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
        `$F(x) = ${ans}$`,
        [`$F(x) = ${this.coefStr(2 * k, `\\ln(${den})`)}$`, `$F(x) = \\frac{${k}}{${den}}$`.replace('\\frac{1}{', '\\frac{1}{'), `$F(x) = ${this.coefStr(-k, `\\ln(${den})`)}$`, `$F(x) = \\ln(${num.replace(/^-/, '')})$`].map((s) => s.replace(/\\frac\{-(\d+)\}/, '-\\frac{$1}')),
        `Le numérateur est-il proportionnel à la dérivée de $${den}$ ?`,
        `$(${den})' = ${this.poly([[2, 'x'], [b, '']])}$ et $${den} > 0$ sur $\\mathbb{R}$.`,
        `$f = ${k === 1 ? '' : k === -1 ? '-' : k + ' \\times '}\\frac{u'}{u}$ avec $u(x) = ${den} > 0$, donc $F(x) = ${ans}$ est une primitive de $f$.`
      ), k, `Une primitive s'écrit $F(x) = \\lambda\\ln(${den})$ : saisir $\\lambda$.`);
    }
    const k = this.randNonZero(-6, 6); const a = this.randNonZero(-3, 3);
    const E = ex(a, 'x^2');
    const ans = this.poly([[this.frac(k, 2 * a), E]]);
    return this._Tx(this.makeMcq(T, 4, 'Primitive de la forme $u\'e^{u}$',
      'Reconnaître une forme $u\'e^{u}$',
      `Soit $f(x) = ${this.poly([[k, 'x' + E]])}$ sur $\\mathbb{R}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
      `$F(x) = ${ans}$`,
      [this.poly([[k, E]]), this.poly([[2 * a * k, E]]), this.poly([[this.frac(k, 2), 'x^2' + E]]), this.poly([[this.frac(k, a), E]])].map((d) => `$F(x) = ${d}$`),
      'Une primitive de $u\'e^{u}$ est $e^{u}$.',
      `Ici $u(x) = ${this.coefStr(a, 'x^2')}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
      `$f(x) = ${this.frac(k, 2 * a) === '1' ? '' : this.frac(k, 2 * a) === '-1' ? '-' : this.frac(k, 2 * a) + ' \\times '}(${this.coefStr(2 * a, 'x')})${E}$, donc $F(x) = ${ans}$ (on vérifie $F' = f$).`
    ), this._Tq(k, 2 * a), `Une primitive s'écrit $F(x) = \\lambda ${E}$ : saisir $\\lambda$.`);
  },
_xTA6pv(tier) {
    const a = this.randNonZero(-3, 3); const b = this.randInt(-4, 4); const c = this.randInt(-5, 5);
    const x1 = this.randChoice([-2, -1, 1, 2]); const y1 = this.randInt(-9, 9);
    const G = a * x1 ** 3 + b * x1 ** 2 + c * x1;
    const K = y1 - G;
    const Gx = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x']]);
    return this.makeExact('TA6', tier, 'Primitive prenant une valeur donnée',
      'Déterminer la primitive qui vérifie une condition',
      `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $F$ la primitive de $f$ sur $\\mathbb{R}$ telle que $F(${x1}) = ${y1}$. Calculer $F(0)$.`,
      String(K),
      'Détermine une primitive de $f$, ajoute une constante $K$, puis fixe $K$ grâce à la condition donnée.',
      `Les primitives de $f$ sont les fonctions $x \\mapsto ${Gx} + K$.`,
      `$F(x) = ${Gx} + K$. $F(${x1}) = ${G} + K = ${y1}$, donc $K = ${K}$. Ainsi $F(0) = K = ${K}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA6edv(tier) {
    const k = this.randChoice([-3, -2, -1, 1, 2, 3]); const C = this.randNonZero(-5, 5); const m = this.randNonZero(-6, 6);
    const ex = `e^{${this.coefStr(k, 'x')}}`;
    const f = `${this.coefStr(C, ex)} ${m < 0 ? '-' : '+'} ${Math.abs(m)}`;
    return this.makeExact('TA6', tier, 'Équation différentielle vérifiée par une fonction',
      'Reconnaître l\'équation $y\' = ay + b$ dont une fonction est solution',
      `La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$ est solution d'une équation différentielle de la forme $y' = ay + b$, où $a$ et $b$ sont des réels. Déterminer $a$ et $b$.`,
      `(${k};${-k * m})`,
      'Calcule $f\'(x)$, puis exprime-la en fonction de $f(x)$.',
      `$f'(x) = ${this.coefStr(C * k, ex)}$.`,
      `$f'(x) = ${this.coefStr(C * k, ex)} = ${this.paren(k)}\\left(${f}\\right) - ${this.paren(k)} \\times ${this.paren(m)} = ${this.coefStr(k, 'f(x)')} ${-k * m < 0 ? '-' : '+'} ${Math.abs(k * m)}$. Donc $a = ${k}$ et $b = ${-k * m}$ (identification unique, car $e^{${this.coefStr(k, 'x')}}$ n'est pas constante).`,
      { instruction: 'Saisir la réponse sous la forme (a;b), par exemple (2;-6).' });
  },
_xTA6der0(tier) {
    const a = this.randNonZero(-4, 4); const b = this.randNonZero(-9, 9);
    const eq = `y' = ${this.poly([[a, 'y'], [b, '']])}`;
    if (Math.random() < 0.5) {
      const y0 = this.randInt(-6, 6);
      return this.makeExact('TA6', tier, 'Nombre dérivé d\'une solution sans résoudre l\'équation',
        'Exploiter directement une équation différentielle',
        `Soit $f$ la solution sur $\\mathbb{R}$ de l'équation différentielle $${eq}$ telle que $f(0) = ${y0}$. Sans résoudre l'équation, calculer $f'(0)$.`,
        String(a * y0 + b),
        '$f$ est solution : pour tout réel $x$, $f\'(x) = af(x) + b$. Applique cette égalité en $x = 0$.',
        `$f'(0) = ${this.paren(a)} \\times f(0) ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
        `Comme $f$ est solution, $f'(0) = ${this.paren(a)} \\times ${this.paren(y0)} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${a * y0 + b}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const s = this.randInt(-9, 9);
    return this.makeExact('TA6', tier, 'Nombre dérivé d\'une solution sans résoudre l\'équation',
      'Exploiter directement une équation différentielle',
      `Soit $f$ une solution sur $\\mathbb{R}$ de l'équation différentielle $${eq}$. La tangente à sa courbe au point d'abscisse $0$ a pour coefficient directeur $${s}$. Sans résoudre l'équation, calculer $f(0)$.`,
      this._Tq(s - b, a),
      'Le coefficient directeur de la tangente en $0$ est $f\'(0)$, et $f\'(0) = af(0) + b$ car $f$ est solution.',
      `On a $${s} = ${this.poly([[a, 'f(0)'], [b, '']])}$.`,
      `$f'(0) = ${s}$ et $f'(0) = ${this.poly([[a, 'f(0)'], [b, '']])}$, donc $${this.coefStr(a, 'f(0)')} = ${s - b}$ et $f(0) = ${this.frac(s - b, a)}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA6: { 1: ['_xTA6pv'], 2: ['_xTA6edv'], 3: ['_xTA6der0'] }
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
const DEDICATED = {
'veto-06'(t, id) {
      const fam = pick(t <= 2 ? ['logi', 'logi', 'gomp', 'euler', 'euler'] : ['logi', 'stab', 'stab', 'gomp', 'euler']);
      if (fam === 'gomp') {
        const r = pick([0.1, 0.2, 0.4, 0.5, 0.8]), K = pick([100, 200, 500, 1000, 5000]);
        const quot = `\\dfrac{${K}}{N}`;
        if (t <= 2) {
          return Q(id, t, 'Modèle de Gompertz : équilibre', 'Déterminer l\'équilibre d\'un modèle de Gompertz',
            `Un effectif $N > 0$ suit le modèle de Gompertz $N' = ${D(r)}\\,N\\ln\\left(${quot}\\right)$. Quel est son point d'équilibre sur $]0 ; +\\infty[$ ?`,
            `$${K}$`, [`$\\dfrac{${K}}{e}$`, `$${K / 2}$`, `$${D(r)}$`],
            'Un point d\'équilibre annule le second membre.',
            `Puisque $N > 0$, il faut résoudre $\\ln\\left(${quot}\\right) = 0$.`,
            `$\\ln\\left(${quot}\\right) = 0 \\iff ${quot} = 1 \\iff N = ${K}$ : l'équilibre est $${K}$.`, String(K));
        }
        if (t === 3) {
          return Q(id, t, 'Modèle de Gompertz : vitesse maximale', 'Étudier la vitesse de croissance dans un modèle de Gompertz',
            `Un effectif suit $N' = \\varphi(N)$ avec $\\varphi(N) = ${D(r)}\\,N\\ln\\left(${quot}\\right)$ sur $]0 ; +\\infty[$. On admet que $\\varphi'(N) = ${D(r)}\\left(\\ln\\left(${quot}\\right) - 1\\right)$.\nPour quelle valeur de $N$ la vitesse de croissance est-elle maximale ?`,
            `$\\dfrac{${K}}{e}$`, [`$${K / 2}$`, `$${K}$`, `$\\dfrac{${K}}{e^{2}}$`],
            'Chercher où $\\varphi\'$ s\'annule, puis étudier son signe.',
            `Résoudre $\\ln\\left(${quot}\\right) = 1$.`,
            `$\\varphi'(N) > 0 \\iff \\ln\\left(${quot}\\right) > 1 \\iff N < \\dfrac{${K}}{e}$ : $\\varphi$ croît puis décroît, donc elle est maximale pour $N = \\dfrac{${K}}{e}$.`, null);
        }
        const m = R(1, 6), j = R(1, 3), s = pick([1, -1]);
        const sfrac = (p, q) => (p < 0 ? '-' : '') + fracTex(Math.abs(p), q);
        const z0 = s * m, den = 2 ** j;
        return Q(id, t, 'Modèle de Gompertz : étude guidée', 'Résoudre un modèle de Gompertz à l\'aide d\'une fonction auxiliaire',
          `Un effectif vérifie $N' = (\\ln 2)\\,N\\ln\\left(${quot}\\right)$, avec $N(0) = ${K}\\,e^{${z0}}$. On pose $z = \\ln\\left(\\dfrac{N}{${K}}\\right)$.\nÉtablir que $z' = -(\\ln 2)z$, puis calculer $z(${j})$.`,
          `$${sfrac(z0, den)}$`, [`$${z0}$`, `$${sfrac(-z0, den)}$`, `$${sfrac(z0, 2 * den)}$`, `$${z0 * den}$`],
          'Dériver $z$ : on a $z\' = \\dfrac{N\'}{N}$ ; exprimer ensuite le second membre à l\'aide de $z$.',
          `Les solutions de $z' = -(\\ln 2)z$ sont $z(t) = z(0)e^{-t\\ln 2}$, avec $z(0) = ${z0}$.`,
          `$z' = \\dfrac{N'}{N} = (\\ln 2)\\ln\\left(${quot}\\right) = -(\\ln 2)z$, donc $z(t) = z(0) \\times 2^{-t}$ avec $z(0) = ${z0}$. D'où $z(${j}) = \\dfrac{${z0}}{${den}} = ${sfrac(z0, den)}$. Comme $z(t) \\to 0$, $N(t) \\to ${K}$.`,
          fracInput(z0, den));
      }
      if (fam === 'euler') {
        if (t >= 3 && Math.random() < 0.4) {
          const r = R(1, 3), K = pick([10, 20, 50, 100]);
          return Q(id, t, 'Programmer la méthode d\'Euler', 'Programmer la méthode d\'Euler',
            `On souhaite programmer la méthode d'Euler $y_{n+1} = y_n + h\\,F(y_n)$ pour l'équation $y' = ${r === 1 ? '' : r}y\\left(1 - \\dfrac{y}{${K}}\\right)$.\n\`\`\`python\ndef F(y):\n    return ${r === 1 ? '' : r + ' * '}y * (1 - y / ${K})\n\ndef euler(y0, h, n):\n    y = y0\n    for k in range(n):\n        # ligne à compléter\n    return y\n\`\`\`\nQuelle ligne faut-il écrire dans la boucle ?`,
            '`y = y + h * F(y)`', ['`y = h * F(y)`', '`y = y + F(y)`', '`y = y + h * y`'],
            'Traduire la relation de récurrence : la nouvelle valeur dépend de l\'ancienne, du pas et de $F$.',
            'À droite du signe `=`, `y` désigne la valeur $y_n$.',
            'Dans la boucle, `y` vaut $y_n$ avant l\'affectation et $y_{n+1}$ après. La relation s\'écrit donc `y = y + h * F(y)`.', null);
        }
        const twoSteps = t === 2 || t === 4;
        const h = pick(t <= 2 ? [0.1, 0.2, 0.5] : [0.1, 0.2, 0.25, 0.5]);
        let F, Fx, Ftex, y0;
        if (t <= 2) {
          const a = pick([-2, -1, 1, 2, 3].filter((v) => rd(1 + v * h, 8) !== 0)), b = R(-3, 3);
          do { y0 = R(0, 4); } while (a * y0 + b === 0);
          Fx = (y) => a * y + b;
          F = (y) => rd(Fx(y), 8);
          const ay = a === 1 ? 'y' : a === -1 ? '-y' : `${a}y`;
          Ftex = b === 0 ? ay : `${ay} ${b < 0 ? '- ' + -b : '+ ' + b}`;
        } else {
          const r = pick([0.5, 1, 2]), K = pick([10, 20, 50, 100]);
          y0 = K / pick([2, 4, 5, 10]);
          Fx = (y) => r * y * (1 - y / K);
          F = (y) => rd(Fx(y), 8);
          Ftex = `${r === 1 ? '' : D(r) + '\\,'}y\\left(1 - \\dfrac{y}{${K}}\\right)`;
        }
        const f0 = F(y0), y1 = rd(y0 + h * f0, 8), f1 = F(y1), y2 = rd(y1 + h * f1, 8);
        const f0x = Fx(y0), y1x = y0 + h * f0x, f1x = Fx(y1x), y2x = y1x + h * f1x;
        const eg = (x, d) => (Math.abs(x - rd(x, d)) < 1e-10 ? '=' : '\\approx');
        const rounded = t >= 3 && twoSteps;
        const shown = (x) => D(rounded ? rd(x, 2) : x, rounded ? 2 : 6);
        const facteur = (x, d) => (x < 0 ? `(${D(x, d)})` : D(x, d));
        const ans = twoSteps ? y2 : y1;
        const stmt = `On approche la solution de $y' = F(y)$, avec $F(y) = ${Ftex}$ et $y(0) = ${D(y0)}$, par la méthode d'Euler de pas $h = ${D(h)}$, rappelée ici : $y_{n+1} = y_n + h\\,F(y_n)$, $y_0 = ${D(y0)}$.\nCalculer $y_{${twoSteps ? 2 : 1}}$${rounded ? ' (arrondir au centième)' : ''}.`;
        const dis = twoSteps
          ? [`$${shown(y1)}$`, `$${shown(y0 + 2 * h * f0)}$`, `$${shown(y1 + f1)}$`, `$${shown(y0 + f0 + f1)}$`]
          : [`$${shown(y0 + f0)}$`, `$${shown(h * f0)}$`, `$${shown(y0 - h * f0)}$`];
        const sol = twoSteps
          ? `$F(${D(y0)}) ${eg(f0x, 6)} ${D(f0, 6)}$, donc $y_1 = ${D(y0)} + ${D(h)} \\times ${facteur(f0, 6)} ${eg(y1x, 6)} ${D(y1, 6)}$. Puis $F(${D(y1, 6)}) ${eg(f1x, 8)} ${D(f1, 8)}$, donc $y_2 ${eg(f1x, 8)} ${D(y1, 6)} + ${D(h)} \\times ${facteur(f1, 8)} ${eg(y2x, 8)} ${D(y2, 8)}$${rounded ? `, soit environ $${shown(y2)}$` : ''}.`
          : `$F(${D(y0)}) ${eg(f0x, 6)} ${D(f0, 6)}$, donc $y_1 = ${D(y0)} + ${D(h)} \\times ${facteur(f0, 6)} ${eg(y1x, 6)} ${D(y1, 6)}$.`;
        return Q(id, t, 'Méthode d\'Euler', 'Appliquer la méthode d\'Euler',
          stmt, `$${shown(ans)}$`, dis,
          'Appliquer $y_{n+1} = y_n + h\\,F(y_n)$ en partant de $y_0$.',
          twoSteps ? `Le premier pas donne $y_1 = ${D(y1, 6)}$ ; recommencer à partir de cette valeur.` : `Calculer d'abord $F(${D(y0)}) = ${D(f0, 6)}$.`,
          sol, inp(rounded ? rd(ans, 2) : ans, 6), rounded ? undefined : 'Saisir la valeur décimale exacte (virgule décimale), par exemple 3,14.');
      }
      if (fam === 'logi') {
        const r = pick([0.2, 0.5, 0.8, 1.2, 2]), K = pick([100, 200, 500, 1000, 5000]);
        const askK = Math.random() < 0.5;
        if (askK) {
          return Q(id, t, 'Modèle logistique : équilibres', 'Déterminer les points d\'équilibre d\'une équation autonome',
            `Une population de bactéries (en milliers) vérifie $y' = ${D(r)}\\,y\\left(1 - \\dfrac{y}{${K}}\\right)$. Quel est le point d'équilibre non nul de cette équation ?`,
            `$${K}$`, [`$${D(r)}$`, `$${K / 2}$`, `$${D(rd(K * r))}$`],
            'Un point d\'équilibre est une valeur $y^*$ telle que $f(y^*) = 0$, la fonction constante $y^*$ étant alors solution.',
            'Le produit est nul si et seulement si l\'un des facteurs est nul.',
            `$${D(r)}\\,y\\left(1 - \\dfrac{y}{${K}}\\right) = 0 \\iff y = 0$ ou $y = ${K}$ : l'équilibre non nul est la capacité d'accueil $K = ${K}$.`, String(K));
        }
        const y0 = pick([K / 10, K / 5, K / 4]);
        const v = rd(r * y0 * (1 - y0 / K));
        return Q(id, t, 'Modèle logistique : vitesse de croissance', 'Exploiter une équation différentielle autonome',
          `Une population (en milliers d'individus) vérifie $y' = ${D(r)}\\,y\\left(1 - \\dfrac{y}{${K}}\\right)$. Quelle est sa vitesse de croissance $y'$ lorsque $y = ${D(y0)}$ ?`,
          `$${D(v)}$`, [`$${D(rd(r * y0))}$`, `$${D(rd(r * (1 - y0 / K)))}$`, `$${D(rd(r * y0 * y0 / K))}$`],
          'Remplacer $y$ par sa valeur dans le second membre.',
          `Calculer d'abord $1 - \\dfrac{${D(y0)}}{${K}} = ${D(rd(1 - y0 / K))}$.`,
          `$y' = ${D(r)} \\times ${D(y0)} \\times ${D(rd(1 - y0 / K))} = ${D(v)}$ milliers d'individus par unité de temps.`, inp(v));
      }
      const a = R(-4, 2), b = a + R(1, 5), c = pick([1, 2, -1, -2, 3]);
      const askStable = c > 0 ? a : b;
      const other = askStable === a ? b : a;
      const fac = (r) => (r === 0 ? 'y' : `(y ${r < 0 ? '+ ' + -r : '- ' + r})`);
      const [fa1, fa2] = b === 0 ? [fac(b), fac(a)] : [fac(a), fac(b)];
      const poly = `${c === 1 ? '' : c === -1 ? '-' : c}${fa1}${fa2}`;
      const outs = c > 0 ? 'positive' : 'négative', ins = c > 0 ? 'négative' : 'positive';
      return Q(id, t, 'Stabilité d\'un équilibre', 'Étudier la stabilité des points d\'équilibre d\'une équation autonome',
        `On considère l'équation autonome $y' = f(y)$ avec $f(y) = ${poly}$. Ses points d'équilibre sont $${a}$ et $${b}$. On admet qu'une solution croît là où $f > 0$ et décroît là où $f < 0$. Lequel de ces équilibres est stable (les solutions partant près de lui s'en rapprochent) ?`,
        `$${askStable}$`, [`$${other}$`, 'Les deux', 'Aucun'],
        'Étudier le signe de $f$ de part et d\'autre de chaque équilibre : les solutions se rapprochent d\'un équilibre si elles croissent juste en dessous et décroissent juste au-dessus.',
        `$f$ est un polynôme du second degré de coefficient dominant $${c}$ : il a le signe de ce coefficient à l'extérieur de ses racines.`,
        `$f$ est ${outs} à l'extérieur de $[${a} ; ${b}]$ et ${ins} sur $]${a} ; ${b}[$. Juste en dessous de $${askStable}$, $f > 0$ et les solutions croissent ; juste au-dessus, $f < 0$ et elles décroissent : elles se rapprochent de $${askStable}$, qui est stable. Autour de $${other}$, elles s'en éloignent : $${other}$ est instable.`, null);
    }
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function fracInput(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; }
const RETOUCHES = {};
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
const REMPLACES = {};
const SOURCES = {
'veto-06': { sup: ['L2-EDO', 'capes-01'], lyc: ['TA6'] }
};
const EXCLUDED = {
'veto-06': /solution maximale|intervalle maximal|unicité(?![a-zà-ÿ])/i
};
const AUTORISES = {
'veto-06': [
      'Équation $y\' = ay$ avec condition initiale', 'Équation $y\' = ay + b$ avec condition initiale',
      'Équation caractéristique d\'une EDO d\'ordre 2', 'Équation linéaire d\'ordre 1 à second membre constant',
      'Équation linéaire d\'ordre 2 à coefficients constants', 'Équation linéaire homogène d\'ordre 1',
      'Équation logistique : temps de demi-saturation', 'Limite en $+\\infty$ d\'une solution de $y\' = ay + b$', 'Oscillateur forcé hors résonance',
      'Problème de Cauchy d\'ordre 1 à second membre constant', 'Problème de Cauchy d\'ordre 2', 'Racines caractéristiques complexes',
      'Résonance d\'un oscillateur non amorti', 'Second membre exponentiel (ordre 2)', 'Second membre résonant (racine simple)',
      'Solution constante de $y\' + ay = b$', 'Solution constante de $y\' = ay + b$', 'Solution particulière constante (ordre 2)',
      'Solution particulière polynomiale', 'Solutions constantes d\'une équation à variables séparables'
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
(window.MathsChapitres = window.MathsChapitres || {})["veto-06"] = "d0de9a";
