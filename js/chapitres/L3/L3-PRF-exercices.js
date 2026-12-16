// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L2_pm(M) {
    return '\\begin{pmatrix} ' + M.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
  },
_L1in(x) {
    if (!Array.isArray(x)) return String(x);
    let [n, d] = x;
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_PRF_in(n, d = 1) {
    return this._L1in([n, d]);
  },
generateL3_PRF(tier) {
    const fams = {
      1: [this._L3PRF_sylOrder, this._L3PRF_jac, this._L3PRF_tcd01],
      2: [this._L3PRF_fatou, this._L3PRF_sylCount, this._L3PRF_bsNorm],
      3: [this._L3PRF_sylElem, this._L3PRF_invJac, this._L3PRF_tcdLap, this._L3PRF_opNorm],
      4: [this._L3PRF_implicit, this._L3PRF_cyclic, this._L3PRF_tcdSin]
    }[tier] || [this._L3PRF_sylOrder];
    return this.randChoice(fams).call(this);
  },
_L3PRF_order(maxN = 2000) {
    for (;;) {
      const p = this.randChoice([2, 3, 5, 7, 11]);
      const a = this.randInt(1, p === 2 ? 5 : p === 3 ? 3 : 2);
      const m = this.randInt(2, 40);
      if (m % p === 0 || p ** a * m > maxN) continue;
      return { p, a, m, n: p ** a * m };
    }
  },
_L3PRF_sylOrder() {
    const { p, a, m, n } = this._L3PRF_order();
    return this._L23_mcq('L3-PRF', 1, 'Sylow : ordre d\'un $p$-sous-groupe de Sylow',
      'Identifier l\'ordre des $p$-Sylow à partir de l\'ordre du groupe',
      `Soit $G$ un groupe d'ordre $${n}$. Quel est l'ordre d'un $${p}$-sous-groupe de Sylow de $G$ ?`,
      `$${p ** a}$`,
      [p, a > 1 ? p ** (a - 1) : p * p * p, p ** (a + 1), m, n / p].map((x) => `$${x}$`),
      'Si $|G| = p^{\\alpha} m$ avec $p \\nmid m$, un $p$-Sylow est un sous-groupe d\'ordre $p^{\\alpha}$.',
      `Décompose $${n}$ en facteurs premiers et isole la plus grande puissance de $${p}$ qui le divise.`,
      `$${n} = ${a === 1 ? p : `${p}^{${a}}`} \\times ${m}$ avec $${p} \\nmid ${m}$. Le premier théorème de Sylow assure l'existence de sous-groupes d'ordre $${p ** a}$ : ce sont les $${p}$-Sylow.`,
      String(p ** a), 'Saisir un nombre entier.');
  },
_L3PRF_map() {
    for (;;) {
      const a = this.randNonZero(-3, 3), b = this.randNonZero(-4, 4), c = this.randNonZero(-4, 4), d = this.randNonZero(-3, 3);
      const x0 = this.randNonZero(-2, 2), y0 = this.randNonZero(-2, 2);
      const J = [[2 * a * x0, b], [c, 2 * d * y0]];
      const D = J[0][0] * J[1][1] - J[0][1] * J[1][0];
      if (D === 0) continue;
      const f = `f(x, y) = \\left(${this.poly([[a, 'x^2'], [b, 'y']])} ; ${this.poly([[c, 'x'], [d, 'y^2']])}\\right)`;
      return { a, b, c, d, x0, y0, J, D, f };
    }
  },
_L3PRF_jac() {
    const { x0, y0, J, D, f } = this._L3PRF_map();
    return this._L23_mcq('L3-PRF', 1, 'Inversion locale : jacobien en un point',
      'Vérifier l\'hypothèse du théorème d\'inversion locale',
      `Soit $${f}$. Calculer le jacobien $\\det J_f(${x0}, ${y0})$ ; le théorème d'inversion locale s'applique en ce point lorsqu'il est non nul.`,
      `$\\det J_f(${x0}, ${y0}) = ${D}$`,
      [J[0][0] * J[1][1] + J[0][1] * J[1][0], -D, J[0][0] + J[1][1], J[0][0] * J[1][1], (J[0][0] / 2) * J[1][1] - J[0][1] * J[1][0]].map((x) => `$\\det J_f(${x0}, ${y0}) = ${x}$`),
      'La matrice jacobienne a pour lignes les gradients des deux composantes de $f$.',
      'Dérive chaque composante par rapport à $x$ puis à $y$, évalue au point, puis calcule le déterminant $2 \\times 2$.',
      `$J_f(${x0}, ${y0}) = ${this._L2_pm(J)}$, donc $\\det J_f(${x0}, ${y0}) = ${this.paren(J[0][0])} \\times ${this.paren(J[1][1])} - ${this.paren(J[0][1])} \\times ${this.paren(J[1][0])} = ${D} \\neq 0$ : $f$ est un $\\mathcal{C}^1$-difféomorphisme d'un voisinage de $(${x0}, ${y0})$ sur un voisinage de son image.`,
      String(D), 'Saisir un nombre entier.');
  },
_L3PRF_tcd01() {
    const c = this.randInt(1, 3), k = this.randInt(0, 3);
    const sinV = Math.random() < 0.5;
    const xk = this.pow('x', k);
    const pre = xk === '1' ? '' : xk + ' ';
    const e = sinV ? k + 2 : k + 1;
    const ansN = c ** e, ansD = e;
    const fn = sinV ? `n ${pre}\\sin\\left(\\frac{x}{n}\\right)` : `${pre}\\left(1 + \\frac{x}{n}\\right)^{n} e^{-x}`;
    const lim = sinV ? this.pow('x', k + 1) : (xk === '1' ? '1' : xk);
    const dom = sinV ? this.pow('x', k + 1) : (xk === '1' ? '1' : xk);
    return this.makeMcq('L3-PRF', 1, 'Convergence dominée sur un segment',
      'Appliquer le théorème de convergence dominée',
      `Calculer $\\displaystyle\\ell = \\lim_{n \\to +\\infty} \\int_0^{${c}} ${fn} \\, dx$.`,
      `$\\ell = ${this.frac(ansN, ansD)}$`,
      [this.frac(c ** (e - 1), e - 1 || 1), this.frac(ansN, e + 1), this.frac(2 * ansN, ansD), this.frac(c ** (e + 1), e + 1), sinV ? this.frac(c ** (k + 1), k + 1) : this.frac(c ** (k + 2), k + 2)].map((x) => `$\\ell = ${x}$`),
      `Cherche la limite simple de l'intégrande puis une fonction dominante intégrable sur $[0 ; ${c}]$.`,
      sinV ? '$|\\sin u| \\leq |u|$ pour tout réel $u$.' : '$\\left(1 + \\frac{x}{n}\\right)^n \\leq e^{x}$ pour $x \\geq 0$ (car $\\ln(1 + u) \\leq u$).',
      `Pour tout $x \\in [0 ; ${c}]$, l'intégrande tend vers $${lim}$ et est majorée en valeur absolue par $${dom}$, intégrable sur $[0 ; ${c}]$. Par convergence dominée, la limite vaut $\\int_0^{${c}} ${lim === '1' ? '1' : lim} \\, dx = ${this.frac(ansN, ansD)}$.`);
  },
_L3PRF_fatou() {
    const a = this.randInt(1, 6), b = this.randInt(1, 5), c = this.randInt(1, 4);
    const T = (x, y) => `$(I ; J) = ${this._L23_tup([x, y])}$`;
    return this._L23_mcq('L3-PRF', 2, 'Lemme de Fatou : inégalité stricte',
      'Calculer les deux membres de l\'inégalité de Fatou',
      `Sur $[0 ; ${c}]$ muni de la mesure de Lebesgue, on pose $f_n = ${this.coefStr(a, 'n')} \\, \\mathbf{1}_{]0 ; 1/n]} + ${b}$ pour $n \\geq 1$. Calculer $I = \\int_0^{${c}} \\liminf_{n} f_n$ et $J = \\liminf_{n} \\int_0^{${c}} f_n$.`,
      T(b * c, a + b * c), [T(a + b * c, b * c), T(b * c, b * c), T(0, a + b * c), T(b * c, a), T(a * c + b * c, a + b * c)],
      'Pour $x > 0$ fixé, $x \\notin\\, ]0 ; 1/n]$ dès que $n$ est assez grand.',
      'L\'intégrale de $n \\, \\mathbf{1}_{]0 ; 1/n]}$ vaut $1$ pour tout $n$.',
      `Pour tout $x \\in\\, ]0 ; ${c}]$, $f_n(x) = ${b}$ à partir d'un certain rang, donc $\\liminf f_n = ${b}$ presque partout et $I = ${b * c}$. Pour tout $n$, $\\int_0^{${c}} f_n = ${a} + ${b * c} = ${a + b * c}$, donc $J = ${a + b * c}$. On a bien $I \\leq J$ (Fatou), avec inégalité stricte : la masse $${a}$ « s'échappe » en $0$.`,
      `(${b * c};${a + b * c})`, 'Saisir (I;J), par exemple (2;5).');
  },
_L3PRF_sylCount() {
    const { p, a, m, n } = this._L3PRF_order(1500);
    const divs = [];
    for (let d = 1; d <= m; d++) if (m % d === 0 && d % p === 1 % p) divs.push(d);
    const cnt = divs.length;
    return this.makeMcq('L3-PRF', 2, 'Sylow : valeurs possibles du nombre de $p$-Sylow',
      'Appliquer les congruences de Sylow',
      `Soit $G$ un groupe d'ordre $${n}$ et $n_{${p}}$ le nombre de ses $${p}$-sous-groupes de Sylow. Combien de valeurs les théorèmes de Sylow autorisent-ils pour $n_{${p}}$ ?`,
      `$${cnt}$`, [cnt + 1, cnt + 2, Math.max(1, cnt - 1) === cnt ? cnt + 3 : cnt - 1, divs.length === 1 ? 4 : 1].map((x) => `$${x}$`),
      `Écris $${n} = ${p}^{\\alpha} m$ avec $${p} \\nmid m$ : $n_{${p}}$ divise $m$ et $n_{${p}} \\equiv 1 \\pmod{${p}}$.`,
      'Liste les diviseurs de $m$ et garde ceux qui sont congrus à $1$ modulo $p$.',
      `$${n} = ${a === 1 ? p : `${p}^{${a}}`} \\times ${m}$. Les diviseurs de $${m}$ congrus à $1$ modulo $${p}$ sont : $${divs.join(', ')}$. Il y a donc $${cnt}$ valeur${cnt > 1 ? 's' : ''} possible${cnt > 1 ? 's' : ''} pour $n_{${p}}$.${cnt === 1 ? ` Ainsi $n_{${p}} = 1$ : le $${p}$-Sylow est distingué dans $G$.` : ''}`);
  },
_L3PRF_bsNorm() {
    const N = this.randInt(3, 5);
    let c;
    do { c = Array.from({ length: N }, () => this.randInt(-6, 6)); } while (c.filter((x) => x !== 0).length < 3 || new Set(c.map(Math.abs)).size < 2);
    const inf = Math.random() < 0.5;
    const sAbs = c.reduce((s, x) => s + Math.abs(x), 0), mx = Math.max(...c.map(Math.abs)), sum = c.reduce((s, x) => s + x, 0);
    const ans = inf ? sAbs : mx;
    const vars = c.map((_, i) => `x_{${i + 1}}`);
    return this.makeMcq('L3-PRF', 2, 'Norme d\'une forme linéaire (Banach-Steinhaus)',
      'Calculer une norme subordonnée',
      `On munit $\\mathbb{R}^{${N}}$ de la norme $\\|\\cdot\\|_{${inf ? '\\infty' : 1}}$. Calculer la norme subordonnée $\\|\\varphi\\| = \\sup_{\\|x\\|_{${inf ? '\\infty' : 1}} \\leq 1} |\\varphi(x)|$ de la forme linéaire $\\varphi(x) = ${this.poly(c.map((x, i) => [x, vars[i]]))}$.`,
      `$\\|\\varphi\\| = ${ans}$`,
      [inf ? mx : sAbs, Math.abs(sum), sAbs * N, mx * N, c.reduce((s, x) => s + x * x, 0)].map((x) => `$\\|\\varphi\\| = ${x}$`),
      `Majore $|\\varphi(x)|$ par l'inégalité triangulaire en fonction de $\\|x\\|_{${inf ? '\\infty' : 1}}$.`,
      inf ? 'Pour l\'égalité, choisis $x_i$ égal au signe du coefficient de $x_i$.' : 'Pour l\'égalité, choisis un vecteur de la base canonique bien placé.',
      inf
        ? `$|\\varphi(x)| \\leq \\sum |c_i| \\, |x_i| \\leq ${sAbs} \\, \\|x\\|_\\infty$, et l'égalité a lieu pour $x_i = \\pm 1$ du signe de $c_i$. Donc $\\|\\varphi\\| = ${sAbs}$. (Le théorème de Banach-Steinhaus porte sur des familles de telles normes : bornées ponctuellement implique bornées uniformément.)`
        : `$|\\varphi(x)| \\leq \\max |c_i| \\sum |x_i| = ${mx} \\, \\|x\\|_1$, et l'égalité a lieu pour $x = e_j$ où $|c_j| = ${mx}$. Donc $\\|\\varphi\\| = ${mx}$.`);
  },
_L3PRF_sylElem() {
    for (;;) {
      const p = this.randChoice([2, 3, 5, 7, 11, 13]);
      const m = this.randInt(3, 60);
      if (m % p === 0) continue;
      const ds = [];
      for (let d = 2; d <= m; d++) if (m % d === 0 && d % p === 1 % p) ds.push(d);
      if (!ds.length) continue;
      const d = this.randChoice(ds), n = p * m, ans = d * (p - 1);
      return this.makeMcq('L3-PRF', 3, 'Sylow : dénombrement des éléments d\'ordre $p$',
        'Utiliser l\'intersection triviale de Sylow d\'ordre premier',
        `Soit $G$ un groupe d'ordre $${n}$. On suppose que $G$ possède exactement $${d}$ sous-groupes de Sylow d'ordre $${p}$. Combien $G$ possède-t-il d'éléments d'ordre $${p}$ ?`,
        `$${ans}$`, [d * p, d, p - 1, d * (p - 1) + 1, n - d * (p - 1)].map((x) => `$${x}$`),
        `Un groupe d'ordre $${p}$ premier est cyclique : tous ses éléments différents du neutre engendrent le groupe.`,
        `Deux sous-groupes distincts d'ordre $${p}$ ont une intersection réduite au neutre (ordre divisant $${p}$).`,
        `Chaque $${p}$-Sylow contient $${p - 1}$ élément${p - 1 > 1 ? 's' : ''} d'ordre $${p}$, ces ensembles sont deux à deux disjoints, et tout élément d'ordre $${p}$ engendre un sous-groupe d'ordre $${p}$, donc un $${p}$-Sylow. Il y a donc $${d} \\times ${p - 1} = ${ans}$ éléments d'ordre $${p}$.`);
    }
  },
_L3PRF_invJac() {
    const { x0, y0, J, D, f } = this._L3PRF_map();
    const inv = [[J[1][1], -J[0][1]], [-J[1][0], J[0][0]]];
    const fx = (v) => this.frac(v, D);
    const T = (M) => `$(\\alpha ; \\beta ; \\gamma ; \\delta) = ${this._L23_tup(M.flat().map(fx))}$`;
    const flip = [[J[1][1], J[0][1]], [J[1][0], J[0][0]]];
    const tr = [[J[1][1], -J[1][0]], [-J[0][1], J[0][0]]];
    return this._L23_mcq('L3-PRF', 3, 'Inversion locale : différentielle de la réciproque',
      'Calculer $d(f^{-1})_{f(a)} = (df_a)^{-1}$',
      `Soit $${f}$, et $g$ la réciproque locale de $f$ au voisinage de $A = (${x0}, ${y0})$ fournie par le théorème d'inversion locale. On note $J_g(f(A)) = \\begin{pmatrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{pmatrix}$. Donner $(\\alpha ; \\beta ; \\gamma ; \\delta)$.`,
      T(inv), [T(flip), T(tr), T(inv.map((r) => r.map((x) => -x))), `$(\\alpha ; \\beta ; \\gamma ; \\delta) = ${this._L23_tup(J.flat())}$`],
      'En dérivant $g \\circ f = \\mathrm{Id}$ au point $A$ : $J_g(f(A)) \\, J_f(A) = I_2$.',
      'Calcule $J_f(A)$, puis son inverse par la formule $\\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
      `$J_f(A) = ${this._L2_pm(J)}$, de déterminant $${D} \\neq 0$. Donc $J_g(f(A)) = J_f(A)^{-1} = ${this.frac(1, D)} ${this._L2_pm(inv)}$, soit $(\\alpha ; \\beta ; \\gamma ; \\delta) = ${this._L23_tup(inv.flat().map(fx))}$.`,
      `(${inv.flat().map((v) => this._PRF_in(v, D)).join(';')})`, 'Saisir (α;β;γ;δ), par exemple (1/2;-1;0;3/4).');
  },
_L3PRF_tcdLap() {
    const k = this.randInt(0, 3), a = this.randInt(1, 6);
    const fa = [1, 1, 2, 6, 24, 120];
    const xk = this.pow('x', k);
    const pre = xk === '1' ? '' : xk + ' ';
    const ansN = fa[k], ansD = (a + 1) ** (k + 1);
    return this.makeMcq('L3-PRF', 3, 'Convergence dominée sur $[0 ; +\\infty[$',
      'Appliquer le théorème de convergence dominée sur un intervalle non borné',
      `Calculer $\\displaystyle\\ell = \\lim_{n \\to +\\infty} \\int_0^{+\\infty} ${pre}\\left(1 + \\frac{x}{n}\\right)^{-n} e^{${this.coefStr(-a, 'x')}} \\, dx$.`,
      `$\\ell = ${this.frac(ansN, ansD)}$`,
      [this.frac(fa[k], a ** (k + 1)), this.frac(fa[k + 1] || 24, ansD), this.frac(1, a + 1), this.frac(fa[k], (a + 1) ** (k + 2)), this.frac(fa[k], a ** k)].map((x) => `$\\ell = ${x}$`),
      'Pour $x \\geq 0$, $\\left(1 + \\frac{x}{n}\\right)^{-n} \\to e^{-x}$ et $0 \\leq \\left(1 + \\frac{x}{n}\\right)^{-n} \\leq 1$.',
      `La limite est une intégrale de la forme $\\int_0^{+\\infty} x^{m} e^{-sx} \\, dx = \\frac{m!}{s^{m+1}}$.`,
      `L'intégrande converge simplement vers $${pre}e^{${this.coefStr(-(a + 1), 'x')}}$ et est dominé par $${pre}e^{${this.coefStr(-a, 'x')}}$, intégrable sur $[0 ; +\\infty[$. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} ${pre}e^{${this.coefStr(-(a + 1), 'x')}} \\, dx = ${this.frac(ansN, ansD)}$.`);
  },
_L3PRF_opNorm() {
    let M;
    do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-4, 4))); } while (M.flat().filter((x) => x === 0).length > 3);
    const rows = M.map((r) => r.reduce((s, x) => s + Math.abs(x), 0));
    const cols = [0, 1, 2].map((j) => M.reduce((s, r) => s + Math.abs(r[j]), 0));
    const inf = Math.random() < 0.5;
    const ans = inf ? Math.max(...rows) : Math.max(...cols);
    const other = inf ? Math.max(...cols) : Math.max(...rows);
    return this.makeMcq('L3-PRF', 3, 'Norme subordonnée d\'une matrice',
      'Calculer une norme d\'opérateur en dimension finie',
      `On munit $\\mathbb{R}^3$ de la norme $\\|\\cdot\\|_{${inf ? '\\infty' : 1}}$. Calculer la norme subordonnée $\\|A\\| = \\sup_{\\|x\\| \\leq 1} \\|Ax\\|$ de $A = ${this._L2_pm(M)}$.`,
      `$\\|A\\| = ${ans}$`,
      [other, Math.max(...M.flat().map(Math.abs)), rows.reduce((s, x) => s + x, 0), Math.min(...(inf ? rows : cols)), Math.abs(M.flat().reduce((s, x) => s + x, 0))].map((x) => `$\\|A\\| = ${x}$`),
      `Majore chaque ${inf ? 'coordonnée de $Ax$' : 'terme de $\\|Ax\\|_1$'} par l'inégalité triangulaire.`,
      inf ? 'L\'égalité s\'obtient avec un vecteur de coordonnées $\\pm 1$ adapté à la ligne qui réalise le maximum.' : 'L\'égalité s\'obtient avec un vecteur de la base canonique adapté à la colonne qui réalise le maximum.',
      inf
        ? `$\\|A\\|_\\infty$ est le maximum des sommes des valeurs absolues des lignes : $${rows.join(', ')}$. Donc $\\|A\\| = ${ans}$.`
        : `$\\|A\\|_1$ est le maximum des sommes des valeurs absolues des colonnes : $${cols.join(', ')}$. Donc $\\|A\\| = ${ans}$.`);
  },
_L3PRF_implicit() {
    for (;;) {
      const a = this.randNonZero(-3, 3), b = this.randInt(-3, 3), c = this.randNonZero(-2, 2), d = this.randInt(-4, 4), e = this.randInt(-4, 4);
      const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
      const K = -(a * x0 * x0 + b * x0 * y0 + c * y0 ** 3 + d * x0 + e * y0);
      const Fx = 2 * a * x0 + b * y0 + d, Fy = b * x0 + 3 * c * y0 * y0 + e;
      if (Fy === 0 || Fx === 0 || Math.abs(K) > 30) continue;
      const F = this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^3'], [d, 'x'], [e, 'y'], [K, '']]);
      const ans = this.frac(-Fx, Fy);
      return this._L23_mcq('L3-PRF', 4, 'Fonctions implicites : dérivée de la fonction implicite',
        'Appliquer le théorème des fonctions implicites (conséquence de l\'inversion locale)',
        `Soit $F(x, y) = ${F}$. On a $F(${x0}, ${y0}) = 0$. Le théorème des fonctions implicites fournit $\\varphi$ de classe $\\mathcal{C}^1$ au voisinage de $${x0}$ avec $\\varphi(${x0}) = ${y0}$ et $F(x, \\varphi(x)) = 0$. Calculer $\\varphi'(${x0})$.`,
        `$\\varphi'(${x0}) = ${ans}$`,
        [this.frac(Fx, Fy), this.frac(-Fy, Fx), this.frac(Fy, Fx), String(-Fx)].map((x) => `$\\varphi'(${x0}) = ${x}$`),
        'Dérive la relation $F(x, \\varphi(x)) = 0$ par rapport à $x$.',
        'On obtient $\\partial_x F + \\varphi\'(x) \\, \\partial_y F = 0$ ; l\'hypothèse du théorème est $\\partial_y F \\neq 0$ au point.',
        `$\\partial_x F = ${this.poly([[2 * a, 'x'], [b, 'y'], [d, '']])}$ et $\\partial_y F = ${this.poly([[b, 'x'], [3 * c, 'y^2'], [e, '']])}$. Au point $(${x0}, ${y0})$ : $\\partial_x F = ${Fx}$ et $\\partial_y F = ${Fy} \\neq 0$. Donc $\\varphi'(${x0}) = -\\frac{\\partial_x F}{\\partial_y F} = ${ans}$.`,
        this._PRF_in(-Fx, Fy));
    }
  },
_L3PRF_cyclic() {
    const P = [3, 5, 7, 11, 13, 17, 19, 23];
    for (;;) {
      const [p, q] = this.pickDistinct(P, 2).sort((x, y) => x - y);
      if ((q - 1) % p === 0 || p * q > 300) continue;
      const which = this.randInt(0, 2);
      const ord = [p * q, p, q][which];
      const ans = [(p - 1) * (q - 1), p - 1, q - 1][which];
      return this.makeMcq('L3-PRF', 4, 'Sylow : groupe d\'ordre $pq$',
        'Montrer qu\'un groupe d\'ordre $pq$ est cyclique lorsque $p \\nmid q - 1$',
        `Soit $G$ un groupe d'ordre $${p * q} = ${p} \\times ${q}$. Combien $G$ possède-t-il d'éléments d'ordre $${ord}$ ?`,
        `$${ans}$`,
        [(p - 1) * (q - 1), p - 1, q - 1, p * q - 1, p + q - 2, q * (p - 1)].filter((x) => x !== ans).map((x) => `$${x}$`),
        `Calcule $n_{${p}}$ et $n_{${q}}$ par les congruences de Sylow.`,
        'Si les deux Sylow sont distingués, d\'intersection triviale, $G$ est isomorphe à leur produit direct.',
        `$n_{${q}}$ divise $${p}$ et vaut $1$ modulo $${q}$ : $n_{${q}} = 1$. $n_{${p}}$ divise $${q}$ et vaut $1$ modulo $${p}$ ; comme $${p} \\nmid ${q - 1}$, $n_{${p}} = 1$. Les deux Sylow sont distingués, donc $G \\simeq \\mathbb{Z}/${p}\\mathbb{Z} \\times \\mathbb{Z}/${q}\\mathbb{Z} \\simeq \\mathbb{Z}/${p * q}\\mathbb{Z}$ (lemme chinois). Le nombre d'éléments d'ordre $${ord}$ est $\\varphi(${ord}) = ${ans}$.`);
    }
  },
_L3PRF_tcdSin() {
    const k = this.randInt(0, 2), a = this.randInt(1, 5);
    const fa = [1, 1, 2, 6, 24, 120];
    const xk = this.pow('x', k);
    const pre = xk === '1' ? '' : xk + ' ';
    const ansN = fa[k + 1], ansD = a ** (k + 2);
    return this.makeMcq('L3-PRF', 4, 'Convergence dominée : limite d\'intégrales à paramètre entier',
      'Trouver la limite simple et une domination intégrable',
      `Calculer $\\displaystyle\\ell = \\lim_{n \\to +\\infty} \\int_0^{+\\infty} n ${pre}\\sin\\left(\\frac{x}{n}\\right) e^{${this.coefStr(-a, 'x')}} \\, dx$.`,
      `$\\ell = ${this.frac(ansN, ansD)}$`,
      [this.frac(fa[k], a ** (k + 1)), this.frac(ansN, a ** (k + 1)), this.frac(fa[k + 2], a ** (k + 3)), this.frac(fa[k], a ** (k + 2)), this.frac(ansN + 1, ansD)].map((x) => `$\\ell = ${x}$`),
      'Utilise $|\\sin u| \\leq |u|$ pour obtenir à la fois la limite simple et la domination.',
      'On rappelle $\\int_0^{+\\infty} x^m e^{-ax} \\, dx = \\frac{m!}{a^{m+1}}$ pour $a > 0$.',
      `Pour $x \\geq 0$, $n \\sin\\left(\\frac{x}{n}\\right) \\to x$ et $\\left|n ${pre}\\sin\\left(\\frac{x}{n}\\right) e^{${this.coefStr(-a, 'x')}}\\right| \\leq ${this.pow('x', k + 1)} e^{${this.coefStr(-a, 'x')}}$, intégrable sur $[0 ; +\\infty[$. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} ${this.pow('x', k + 1)} e^{${this.coefStr(-a, 'x')}} \\, dx = ${this.frac(ansN, ansD)}$.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-PRF"] = "ea8663";
