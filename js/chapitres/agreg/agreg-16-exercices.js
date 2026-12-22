// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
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
_L2_mul(A, B) {
    return A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-16': ['L2-EDO']
};
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-16"] = "f181bc";
