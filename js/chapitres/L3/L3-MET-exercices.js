// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_MET(tier) {
    const more = this._L23_more('L3MET', tier);
    if (more) return more;
    const C = 'L3-MET';
    if (tier === 1) {
      let ax;
      let ay;
      let bx;
      let by;
      do {
        ax = this.randInt(-6, 6); ay = this.randInt(-6, 6); bx = this.randInt(-6, 6); by = this.randInt(-6, 6);
      } while (ax === bx || ay === by || Math.abs(ax - bx) === Math.abs(ay - by));
      const dx = Math.abs(bx - ax);
      const dy = Math.abs(by - ay);
      const which = this.randChoice(['1', '2', '\\infty']);
      const pre = `$d_{${which}}(A, B) = `;
      const d1 = `${pre}${dx + dy}$`;
      const dinf = `${pre}${Math.max(dx, dy)}$`;
      const d2 = `${pre}${this._L3sqrt(dx * dx + dy * dy)}$`;
      const ans = which === '1' ? d1 : which === '2' ? d2 : dinf;
      return this.makeMcq(C, 1, 'Distances usuelles dans $\\mathbb{R}^2$',
        'Calculer les distances associées aux normes $N_1$, $N_2$, $N_\\infty$',
        `Dans $\\mathbb{R}^2$, on considère $A = (${ax}, ${ay})$ et $B = (${bx}, ${by})$. Calculer $d_{${which}}(A, B)$, distance associée à la norme $N_{${which}}$.`,
        ans,
        [d1, d2, dinf, `${pre}${dx * dx + dy * dy}$`, `${pre}${Math.min(dx, dy)}$`],
        '$N_1(x, y) = |x| + |y|$, $N_2(x, y) = \\sqrt{x^2 + y^2}$, $N_\\infty(x, y) = \\max(|x|, |y|)$.',
        `Calcule d'abord $B - A = (${bx - ax}, ${by - ay})$.`,
        `On a $B - A = (${bx - ax}, ${by - ay})$. Donc $d_1(A, B) = ${dx} + ${dy} = ${dx + dy}$, $d_2(A, B) = \\sqrt{${dx * dx} + ${dy * dy}} = ${this._L3sqrt(dx * dx + dy * dy)}$ et $d_\\infty(A, B) = \\max(${dx}, ${dy}) = ${Math.max(dx, dy)}$.`);
    }
    if (tier === 2) {
      let a;
      let b;
      let r;
      let kase;
      for (;;) {
        a = this.randNonZero(-7, 7); b = this.randNonZero(-7, 7);
        const ninf = Math.max(Math.abs(a), Math.abs(b));
        const n2 = Math.sqrt(a * a + b * b);
        const n1 = Math.abs(a) + Math.abs(b);
        kase = this.randInt(0, 3);
        const lo = [n1, n2, ninf, 1][kase];
        const hi = [n1 + 3, n1, n2, ninf][kase];
        const cands = [];
        for (let k = Math.ceil(lo - 1e-9); k < hi - 1e-9 || (kase === 0 && k <= hi); k++) if (k >= 1 && (kase === 0 || k < hi - 1e-9)) cands.push(k);
        if (cands.length) { r = this.randChoice(cands); break; }
      }
      const opts = ['Pour les trois normes $N_1$, $N_2$ et $N_\\infty$', 'Pour $N_2$ et $N_\\infty$ seulement', 'Pour $N_\\infty$ seulement', 'Pour aucune des trois normes'];
      const n2s = this._L3sqrt(a * a + b * b);
      return this.makeMcq(C, 2, 'Boules fermées pour les normes usuelles',
        'Comparer $N_1$, $N_2$ et $N_\\infty$ sur un exemple',
        `Dans $\\mathbb{R}^2$, pour quelle(s) norme(s) le vecteur $u = (${a}, ${b})$ appartient-il à la boule fermée $\\overline{B}(0, ${r})$ ?`,
        opts[kase],
        opts.filter((o, i) => i !== kase),
        'Calcule $N_1(u)$, $N_2(u)$ et $N_\\infty(u)$ puis compare-les au rayon.',
        'On a toujours $N_\\infty \\le N_2 \\le N_1$.',
        `$N_1(u) = ${Math.abs(a) + Math.abs(b)}$, $N_2(u) = ${n2s}$ et $N_\\infty(u) = ${Math.max(Math.abs(a), Math.abs(b))}$. Le vecteur est dans $\\overline{B}(0, ${r})$ pour une norme $N$ si et seulement si $N(u) \\le ${r}$ : ${['les trois normes conviennent', 'seules $N_2$ et $N_\\infty$ conviennent', 'seule $N_\\infty$ convient', 'aucune ne convient'][kase]}.`);
    }
    if (tier === 3) {
      const n = this.randInt(2, 12);
      const fam = this.randInt(0, 3);
      const P = [
        ['N_1', 'N_\\infty', String(n), `atteinte pour $x = (1, \\dots, 1)$`],
        ['N_2', 'N_\\infty', this._L3sqrt(n), `atteinte pour $x = (1, \\dots, 1)$`],
        ['N_1', 'N_2', this._L3sqrt(n), `par Cauchy-Schwarz, atteinte pour $x = (1, \\dots, 1)$`],
        ['N_2', 'N_1', '1', `atteinte pour $x = (1, 0, \\dots, 0)$`]
      ][fam];
      return this.makeMcq(C, 3, 'Constantes d\'équivalence des normes',
        'Déterminer la meilleure constante entre deux normes usuelles de $\\mathbb{R}^n$',
        `Dans $\\mathbb{R}^{${n}}$, quelle est la plus petite constante $c > 0$ telle que pour tout $x$, $${P[0]}(x) \\le c\\, ${P[1]}(x)$ ?`,
        `$c = ${P[2]}$`,
        [n, this._L3sqrt(n), '1', n * n, this._L3fs(1, n), 2 * n].map((v) => `$c = ${v}$`),
        'Majore chaque $|x_i|$ par $N_\\infty(x)$, ou utilise l\'inégalité de Cauchy-Schwarz.',
        'Cherche un vecteur pour lequel l\'inégalité est une égalité.',
        `On a $${P[0]}(x) \\le ${P[2] === '1' ? '' : P[2] + '\\, '}${P[1]}(x)$ pour tout $x \\in \\mathbb{R}^{${n}}$, et la constante est optimale (${P[3]}). Donc $c = ${P[2]}$.`);
    }
    const a = this.randInt(-5, 0);
    const b = a + this.randInt(1, 4);
    const c = b + this.randInt(1, 3);
    const d = c + this.randInt(1, 2);
    const e = d + this.randInt(1, 4);
    const A = `[${a} ; ${b}[ \\cup \\{${c}\\} \\cup (]${d} ; ${e}[ \\cap \\mathbb{Q})`;
    const kind = this.randInt(0, 2);
    const ans = [`[${a} ; ${b}] \\cup \\{${c}\\} \\cup [${d} ; ${e}]`, `]${a} ; ${b}[`, `\\{${a}, ${b}, ${c}\\} \\cup [${d} ; ${e}]`][kind];
    const dist = [
      [`[${a} ; ${b}[ \\cup \\{${c}\\} \\cup [${d} ; ${e}]`, `[${a} ; ${b}] \\cup [${d} ; ${e}]`, `[${a} ; ${b}] \\cup \\{${c}\\} \\cup (]${d} ; ${e}[ \\cap \\mathbb{Q})`, `[${a} ; ${e}]`],
      [`]${a} ; ${b}[ \\cup ]${d} ; ${e}[`, `]${a} ; ${b}[ \\cup \\{${c}\\}`, `[${a} ; ${b}[`, '\\emptyset'],
      [`\\{${a}, ${b}, ${c}, ${d}, ${e}\\}`, `\\{${a}, ${b}\\}`, `\\{${a}, ${b}, ${c}\\}`, `\\{${a}, ${b}\\} \\cup [${d} ; ${e}]`]
    ][kind];
    const nm = ['l\'adhérence $\\overline{A}$', 'l\'intérieur $\\mathring{A}$', 'la frontière $\\partial A = \\overline{A} \\setminus \\mathring{A}$'][kind];
    return this.makeMcq(C, 4, 'Adhérence, intérieur et frontière dans $\\mathbb{R}$',
      'Déterminer la topologie d\'une partie de $\\mathbb{R}$ (densité de $\\mathbb{Q}$, points isolés)',
      `Dans $\\mathbb{R}$ muni de la distance usuelle, on pose $A = ${A}$. Déterminer ${nm}.`,
      `$${ans}$`,
      dist.map((s) => `$${s}$`),
      '$\\mathbb{Q}$ et $\\mathbb{R} \\setminus \\mathbb{Q}$ sont denses dans $\\mathbb{R}$.',
      `Le point $${c}$ est isolé ; aucun intervalle ouvert n'est inclus dans $]${d} ; ${e}[ \\cap \\mathbb{Q}$.`,
      `Par densité de $\\mathbb{Q}$, $\\overline{]${d} ; ${e}[ \\cap \\mathbb{Q}} = [${d} ; ${e}]$ et cette partie est d'intérieur vide (densité des irrationnels). Le point $${c}$ est isolé : il est adhérent mais non intérieur. Ainsi $\\overline{A} = [${a} ; ${b}] \\cup \\{${c}\\} \\cup [${d} ; ${e}]$, $\\mathring{A} = ]${a} ; ${b}[$ et $\\partial A = \\{${a}, ${b}, ${c}\\} \\cup [${d} ; ${e}]$.`);
  },
_L3sqrt(n) {
    let a = 1;
    let b = n;
    for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) {
      if (n % (k * k) === 0) { a = k; b = n / (k * k); break; }
    }
    if (b === 1) return String(a);
    return (a === 1 ? '' : a) + `\\sqrt{${b}}`;
  },
_L3MET_fams(tier) {
    return { 1: [this._L3MET_norms, this._L3MET_affL1], 2: [this._L3MET_diam, this._L3MET_distBall], 3: [this._L3MET_opnorm, this._L3MET_padic], 4: [this._L3MET_infsup, this._L3MET_distDroite, this._L3MET_distDroite] }[tier];
  },
_L3MET_distDroite() {
    let a, b, c, x0, y0, num;
    do {
      a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); c = this.randInt(-6, 6);
      x0 = this.randInt(-3, 3); y0 = this.randInt(-3, 3);
      num = Math.abs(a * x0 + b * y0 - c);
    } while (num === 0 || Math.abs(a) === Math.abs(b));
    const inf = Math.random() < 0.5;
    const den = inf ? Math.abs(a) + Math.abs(b) : Math.max(Math.abs(a), Math.abs(b));
    const other = inf ? Math.max(Math.abs(a), Math.abs(b)) : Math.abs(a) + Math.abs(b);
    const ans = this.frac(num, den);
    const N = inf ? '\\|\\cdot\\|_\\infty' : '\\|\\cdot\\|_1';
    const D = this.poly([[a, 'x'], [b, 'y']]);
    const wrong = [this.frac(num, other), String(num), this.frac(num, Math.abs(a)), this.frac(num, Math.abs(b)), this.frac(num, a * a + b * b)];
    let px, py;
    if (inf) {
      const s = Math.sign(a * x0 + b * y0 - c);
      px = this.frac(x0 * den - s * Math.sign(a) * num, den); py = this.frac(y0 * den - s * Math.sign(b) * num, den);
    } else if (Math.abs(a) > Math.abs(b)) {
      px = this.frac(c - b * y0, a); py = String(y0);
    } else {
      px = String(x0); py = this.frac(c - a * x0, b);
    }
    return this._L23_mcq('L3-MET', 4, 'Distance d\'un point à une droite pour une norme non euclidienne',
      'Calculer une distance à une partie fermée dans $(\\mathbb{R}^2, \\|\\cdot\\|_1)$ ou $(\\mathbb{R}^2, \\|\\cdot\\|_\\infty)$',
      `Dans $\\mathbb{R}^2$ muni de la norme $${N}$, on considère la droite $D : ${D} = ${c}$ et le point $P = (${x0} ; ${y0})$. Calculer $d(P, D) = \\inf_{M \\in D} \\|M - P\\|${inf ? '_\\infty' : '_1'}$.`,
      `$d(P, D) = ${ans}$`,
      [...new Set(wrong)].filter((x) => x !== ans).map((x) => `$d(P, D) = ${x}$`),
      `Pour $M = P + (u ; v)$, la condition $M \\in D$ s'écrit $${this.poly([[a, 'u'], [b, 'v']])} = ${c - a * x0 - b * y0}$ : minimise $${inf ? '\\max(|u|, |v|)' : '|u| + |v|'}$ sous cette contrainte.`,
      `On a $|${this.poly([[a, 'u'], [b, 'v']])}| \\leq ${inf ? `(|${a}| + |${b}|)\\max(|u|, |v|)` : `\\max(|${a}|, |${b}|)(|u| + |v|)`}$ : cela donne un minorant de la distance ; cherche un point qui l'atteint.`,
      `Pour tout $M = P + (u ; v) \\in D$ : $${num} = |${this.poly([[a, 'u'], [b, 'v']])}| \\leq ${den} \\, \\|(u ; v)\\|${inf ? '_\\infty' : '_1'}$, donc $\\|M - P\\| \\geq ${ans}$. Le point $M = \\left(${px} ; ${py}\\right)$ appartient à $D$ et réalise l'égalité. Donc $d(P, D) = \\frac{|${a} \\times ${x0 < 0 ? `(${x0})` : x0} + ${b < 0 ? `(${b})` : b} \\times ${y0 < 0 ? `(${y0})` : y0} - ${c < 0 ? `(${c})` : c}|}{${den}} = ${ans}$ (la norme duale de $${N}$ est $${inf ? '\\|\\cdot\\|_1' : '\\|\\cdot\\|_\\infty'}$).`,
      this._L23_fin(num, den), 'Saisir un entier ou une fraction irréductible.'
    );
  },
_L3MET_norms() {
    let v;
    do { v = [this.randInt(-6, 6), this.randInt(-6, 6), this.randInt(-6, 6)]; } while (v.filter((x) => x !== 0).length < 2);
    const n1 = v.reduce((s, x) => s + Math.abs(x), 0), ni = Math.max(...v.map(Math.abs));
    const T = (a, b) => `$(\\|x\\|_1 ; \\|x\\|_\\infty) = ${this._L23_tup([a, b])}$`;
    return this._L23_mcq('L3-MET', 1, 'Normes usuelles d\'un vecteur',
      'Calculer les normes $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$',
      `Dans $\\mathbb{R}^3$, soit $x = ${this._L2_tuple(v)}$. Donner $(\\|x\\|_1 ; \\|x\\|_\\infty)$.`,
      T(n1, ni), [T(ni, n1), T(v.reduce((s, y) => s + y, 0), ni), T(n1, Math.max(...v)), T(n1 * n1, ni)].filter((x) => x !== T(n1, ni)),
      '$\\|x\\|_1 = \\sum_i |x_i|$ et $\\|x\\|_\\infty = \\max_i |x_i|$.',
      'Attention aux valeurs absolues des composantes négatives.',
      `$\\|x\\|_1 = ${v.filter((x) => x !== 0).map((x) => Math.abs(x)).join(' + ')} = ${n1}$ et $\\|x\\|_\\infty = ${ni}$. On vérifie $\\|x\\|_\\infty \\leq \\|x\\|_1 \\leq 3\\|x\\|_\\infty$.`,
      `(${n1};${ni})`, 'Saisir (‖x‖₁;‖x‖∞).'
    );
  },
_L3MET_diam() {
    const a = this.randInt(1, 7), b = this.randInt(1, 7), nrm = this.randChoice(['1', '\\infty']);
    const ans = nrm === '1' ? a + b : Math.max(a, b);
    return this.makeMcq('L3-MET', 2, 'Diamètre d\'une partie pour une norme',
      'Calculer $\\mathrm{diam}(A) = \\sup_{x, y \\in A} \\|x - y\\|$',
      `Dans $\\mathbb{R}^2$ muni de la norme $\\|\\cdot\\|_{${nrm}}$, calculer le diamètre du rectangle $A = [0 ; ${a}] \\times [0 ; ${b}]$.`,
      `$\\mathrm{diam}(A) = ${ans}$`,
      [nrm === '1' ? Math.max(a, b) : a + b, a * b, Math.min(a, b), a * a + b * b].filter((x) => x !== ans).map((x) => `$\\mathrm{diam}(A) = ${x}$`),
      'Pour $x, y \\in A$, $|x_1 - y_1| \\leq ' + a + '$ et $|x_2 - y_2| \\leq ' + b + '$.',
      'Le diamètre est atteint entre deux sommets opposés du rectangle.',
      `Pour $x, y \\in A$ : $\\|x - y\\|_{${nrm}} \\leq ${nrm === '1' ? `${a} + ${b}` : `\\max(${a}, ${b})`} = ${ans}$, avec égalité pour $x = (0, 0)$ et $y = (${a}, ${b})$. Donc $\\mathrm{diam}(A) = ${ans}$.`
    );
  },
_L3MET_opnorm() {
    const M = [[this.randInt(-5, 5), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-5, 5)]];
    if (M.flat().filter((x) => x !== 0).length < 3) return this._L3MET_opnorm();
    const nrm = this.randChoice(['1', '\\infty']);
    const rows = M.map((r) => Math.abs(r[0]) + Math.abs(r[1]));
    const cols = [0, 1].map((j) => Math.abs(M[0][j]) + Math.abs(M[1][j]));
    const ans = nrm === '1' ? Math.max(...cols) : Math.max(...rows);
    return this.makeMcq('L3-MET', 3, 'Norme subordonnée d\'une matrice',
      'Calculer une norme d\'opérateur sur $\\mathbb{R}^2$',
      `Calculer la norme subordonnée $\\|A\\|_{${nrm}} = \\sup_{x \\neq 0} \\frac{\\|Ax\\|_{${nrm}}}{\\|x\\|_{${nrm}}}$ de $A = ${this._L3pm(M)}$.`,
      `$\\|A\\|_{${nrm}} = ${ans}$`,
      [nrm === '1' ? Math.max(...rows) : Math.max(...cols), M.flat().reduce((s, x) => s + Math.abs(x), 0), Math.max(...M.flat().map(Math.abs))].filter((x) => x !== ans).map((x) => `$\\|A\\|_{${nrm}} = ${x}$`),
      nrm === '1' ? 'La norme subordonnée à $\\|\\cdot\\|_1$ est le maximum des sommes des valeurs absolues sur les colonnes.' : 'La norme subordonnée à $\\|\\cdot\\|_\\infty$ est le maximum des sommes des valeurs absolues sur les lignes.',
      'La borne est atteinte : pour $\\|\\cdot\\|_1$ en un vecteur de base, pour $\\|\\cdot\\|_\\infty$ en un vecteur de coordonnées $\\pm 1$.',
      nrm === '1' ? `Sommes par colonne : $${cols.join('$ et $')}$, d'où $\\|A\\|_1 = ${ans}$.` : `Sommes par ligne : $${rows.join('$ et $')}$, d'où $\\|A\\|_\\infty = ${ans}$.`
    );
  },
_L3MET_infsup() {
    const c = this.randInt(1, 4), d = this.randInt(1, 6);
    const T = (u, v) => `$(\\inf A ; \\sup A) = ${this._L23_tup([u, v])}$`;
    const s = this.frac(2 * c + d, 2), i = -(c + d);
    return this._L23_mcq('L3-MET', 4, 'Bornes et points adhérents d\'une partie de $\\mathbb{R}$',
      'Déterminer bornes et adhérence d\'un ensemble défini par une suite',
      `Soit $A = \\left\\{(-1)^n\\left(${c} + \\frac{${d}}{n}\\right) : n \\geq 1\\right\\}$. Donner $(\\inf A ; \\sup A)$.`,
      T(i, s), [T(-c, c), T(i, c + d), T(this.frac(-(2 * c + d), 2), s), T(-c, s)].filter((x) => x !== T(i, s)),
      'Sépare les indices pairs (termes positifs) et impairs (termes négatifs).',
      `$n \\mapsto ${c} + \\frac{${d}}{n}$ est décroissante : les extrémums sont atteints pour les plus petits indices de chaque parité.`,
      `Pour $n$ pair, le plus grand terme est obtenu pour $n = 2$ : $${c} + \\frac{${d}}{2} = ${s}$. Pour $n$ impair, le plus petit est obtenu pour $n = 1$ : $-${c + d}$. Donc $(\\inf A ; \\sup A) = ${this._L23_tup([i, s])}$ (bornes atteintes) ; $\\overline{A} = A \\cup \\{-${c}, ${c}\\}$.`,
      `(${i};${this._L23_fin(2 * c + d, 2)})`, 'Saisir (inf A;sup A), fractions acceptées.'
    );
  },
_L3MET_affL1() {
    let a, b;
    do { a = this.randNonZero(-6, 6); b = this.randNonZero(-6, 6); } while (a + b === 0);
    const change = b * (a + b) < 0;
    const N = change ? b * b + (a + b) ** 2 : Math.abs(a + 2 * b), D = change ? 2 * Math.abs(a) : 2;
    const f = this.poly([[a, 't'], [b, '']]);
    return this.makeExact('L3-MET', 1, 'Norme $\\|\\cdot\\|_1$ d\'une fonction affine',
      'Calculer une norme intégrale sur $\\mathcal{C}([0 ; 1])$',
      `Sur $E = \\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de la norme $\\|f\\|_1 = \\int_0^1 |f(t)| \\, dt$, calculer $\\|f\\|_1$ pour $f(t) = ${f}$.`,
      this._cp_q(N, D),
      `Étudie le signe de $f$ sur $[0 ; 1]$ : $f(0) = ${b}$ et $f(1) = ${a + b}$.`,
      change
        ? `$f$ s'annule en $t_0 = ${this.frac(-b, a)}$ : découpe l'intégrale en $t_0$, ou additionne les aires des deux triangles.`
        : '$f$ garde un signe constant sur $[0 ; 1]$, donc $\\|f\\|_1 = \\left|\\int_0^1 f(t) \\, dt\\right|$.',
      change
        ? `$f$ change de signe en $t_0 = ${this.frac(-b, a)}$. Les deux triangles ont pour aires $\\frac{1}{2} \\times ${this.frac(-b, a)} \\times ${Math.abs(b)} = ${this.frac(b * b, 2 * Math.abs(a))}$ et $\\frac{1}{2} \\times ${this.frac(a + b, a)} \\times ${Math.abs(a + b)} = ${this.frac((a + b) ** 2, 2 * Math.abs(a))}$, d'où $\\|f\\|_1 = ${this.frac(N, D)}$.`
        : `$f$ garde le signe de $${b}$ sur $[0 ; 1]$, donc $\\|f\\|_1 = \\left|\\int_0^1 (${f}) \\, dt\\right| = \\left|${this.frac(a, 2)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\right| = ${this.frac(N, D)}$.`
    );
  },
_L3MET_distBall() {
    const inf = Math.random() < 0.5;
    let a1, a2, x1, x2, r, d1, d2, nr;
    do {
      a1 = this.randInt(-4, 4); a2 = this.randInt(-4, 4); x1 = this.randInt(-6, 6); x2 = this.randInt(-6, 6); r = this.randInt(1, 4);
      d1 = x1 - a1; d2 = x2 - a2; nr = inf ? Math.max(Math.abs(d1), Math.abs(d2)) : Math.abs(d1) + Math.abs(d2);
    } while (nr <= r || d1 === 0 || d2 === 0 || Math.abs(d1) === Math.abs(d2));
    const nm = inf ? '\\infty' : '1';
    const calc = inf ? `\\max(${Math.abs(d1)}, ${Math.abs(d2)})` : `${Math.abs(d1)} + ${Math.abs(d2)}`;
    return this.makeExact('L3-MET', 2, 'Distance d\'un point à une boule fermée',
      'Calculer la distance à une boule dans un espace vectoriel normé',
      `Dans $\\mathbb{R}^2$ muni de la norme $\\|\\cdot\\|_{${nm}}$, on note $B$ la boule fermée de centre $A(${a1} ; ${a2})$ et de rayon $${r}$. Calculer la distance $d(M, B)$ du point $M(${x1} ; ${x2})$ à $B$.`,
      String(nr - r),
      'Dans un espace vectoriel normé, pour la boule fermée $B(A, r)$ : $d(M, B) = \\max(0, \\|M - A\\| - r)$ ; le minimum est atteint sur le segment $[A, M]$.',
      `Calcule d'abord $\\|M - A\\|_{${nm}}$ avec $M - A = (${d1} ; ${d2})$.`,
      `$\\|M - A\\|_{${nm}} = ${calc} = ${nr} > ${r}$, donc $M \\notin B$ et $d(M, B) = ${nr} - ${r} = ${nr - r}$ : si $P \\in B$, $\\|M - P\\| \\geq \\|M - A\\| - \\|A - P\\| \\geq ${nr - r}$, avec égalité pour $P = A + ${this.frac(r, nr)}(M - A)$.`
    );
  },
_L3MET_padic() {
    let p, v, u, x, y;
    do {
      p = this.randChoice([2, 3, 5]); v = this.randInt(1, p === 2 ? 5 : p === 3 ? 4 : 3);
      u = this.randNonZero(-9, 9); y = this.randInt(-60, 60); x = y + u * p ** v;
    } while (u % p === 0 || Math.abs(x) > 400 || x === 0 || y === 0);
    const diff = x - y;
    return this.makeExact('L3-MET', 3, 'Distance $p$-adique entre deux entiers',
      'Calculer une distance ultramétrique',
      `On munit $\\mathbb{Z}$ de la distance $${p}$-adique $d_{${p}}(x, y) = ${p}^{-v_{${p}}(x - y)}$ si $x \\neq y$ (et $d_{${p}}(x, x) = 0$), où $v_{${p}}(m)$ est l'exposant de $${p}$ dans la décomposition de $m$. Calculer $d_{${p}}(${x}, ${y})$.`,
      this._cp_q(1, p ** v),
      `Pour cette distance, $x$ et $y$ sont d'autant plus proches que $x - y$ est divisible par une grande puissance de $${p}$.`,
      `Calcule $${x} - ${this.paren(y)} = ${diff}$, puis cherche la plus grande puissance de $${p}$ qui divise ce nombre.`,
      `$${x} - ${this.paren(y)} = ${diff} = ${p}^{${v}} \\times ${this.paren(u)}$ avec $${p} \\nmid ${Math.abs(u)}$, donc $v_{${p}}(${diff}) = ${v}$ et $d_{${p}}(${x}, ${y}) = ${p}^{-${v}} = ${this.frac(1, p ** v)}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-MET"] = "ea8663";
