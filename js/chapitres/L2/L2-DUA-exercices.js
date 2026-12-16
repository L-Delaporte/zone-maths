// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_DUA(tier) {
    const more = this._L23_more('L2DUA', tier);
    if (more) return more;
    if (tier === 1) {
      let c;
      do { c = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (c.filter((x) => x !== 0).length < 2);
      const u = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
      const val = c[0] * u[0] + c[1] * u[1] + c[2] * u[2];
      const phi = this.poly([[c[0], 'e_1^*'], [c[1], 'e_2^*'], [c[2], 'e_3^*']]);
      return this.makeMcq('L2-DUA', 1, "Évaluation d'une forme linéaire",
        'Utiliser les formes coordonnées de la base duale',
        `Dans $\\mathbb{R}^3$ muni de la base canonique $(e_1, e_2, e_3)$ et de sa base duale $(e_1^*, e_2^*, e_3^*)$, on pose $\\varphi = ${phi}$. Calculer $\\varphi(u)$ pour $u = ${this._L2_tuple(u)}$.`,
        `$\\varphi(u) = ${val}$`,
        [`$\\varphi(u) = ${-val}$`, `$\\varphi(u) = ${c[0] + c[1] + c[2] + u[0] + u[1] + u[2]}$`, `$\\varphi(u) = ${c[0] * u[2] + c[1] * u[1] + c[2] * u[0]}$`, `$\\varphi(u) = ${val + 1}$`],
        '$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
        '$\\varphi(x, y, z) = ' + this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]) + '$.',
        `$\\varphi(u) = ${c.map((x, i) => [x, i]).filter(([x]) => x !== 0).map(([x, i], j) => `${j === 0 ? x : this.formatSign(x)} \\times ${this.paren(u[i])}`).join(' ')} = ${val}$.`
      );
    }
    if (tier === 2) {
      const P = this._L2_unimod(3);
      const d = this._L2_det2(P);
      const e1 = [P[0][0], P[1][0]];
      const e2 = [P[0][1], P[1][1]];
      const which = this.randChoice([1, 2]);
      const row1 = [P[1][1] * d, -P[0][1] * d];
      const row2 = [-P[1][0] * d, P[0][0] * d];
      const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
      const target = which === 1 ? row1 : row2;
      const other = which === 1 ? row2 : row1;
      const ans = `$e_${which}^*(x, y) = ${f(target)}$`;
      const bad = [other, which === 1 ? e1 : e2, [-target[0], -target[1]], [target[1], target[0]], [P[0][0], P[0][1]]];
      const isDual = (r) => (r[0] * e1[0] + r[1] * e1[1]) === (which === 1 ? 1 : 0) && (r[0] * e2[0] + r[1] * e2[1]) === (which === 2 ? 1 : 0);
      return this._L23_mcq('L2-DUA', 2, 'Calcul d\'une base duale',
        'Déterminer les formes coordonnées dans une base de $\\mathbb{R}^2$',
        `Dans $\\mathbb{R}^2$, on considère la base $\\mathcal{B} = (e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. Déterminer la forme linéaire $e_${which}^*$ de la base duale.`,
        ans, bad.filter((r) => !isDual(r) && (r[0] !== 0 || r[1] !== 0)).map((r) => `$e_${which}^*(x, y) = ${f(r)}$`),
        '$e_i^*(e_j) = \\delta_{ij}$ (1 si $i = j$, 0 sinon).',
        'Les formes duales sont les lignes de $P^{-1}$, où $P$ a pour colonnes $e_1$ et $e_2$.',
        `$P = ${this._L2_pm(P)}$, $\\det(P) = ${d}$, $P^{-1} = ${this._L2_pm([row1, row2])}$. La ligne ${which} donne ${ans} ; on vérifie $e_${which}^*(e_1) = ${which === 1 ? 1 : 0}$ et $e_${which}^*(e_2) = ${which === 2 ? 1 : 0}$.`,
        `(${target[0]};${target[1]})`, 'Saisir le couple (a;b) des coefficients de la forme cherchée, écrite ax + by.'
      );
    }
    if (tier === 3) {
      let n, p, q, r;
      do { n = this.randInt(4, 9); p = this.randInt(1, n - 1); q = this.randInt(1, n - 1); r = this.randInt(1, Math.min(p, q)); } while (p + q - r > n || r === Math.min(p, q));
      const fam = this.randChoice(['sum', 'inter']);
      const val = fam === 'sum' ? n - (p + q - r) : n - r;
      const target = fam === 'sum' ? 'F^{\\circ} \\cap G^{\\circ}' : 'F^{\\circ} + G^{\\circ}';
      return this.makeMcq('L2-DUA', 3, "Dimension d'orthogonaux dans le dual",
        'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$ et les relations avec somme et intersection',
        `Soit $E$ un espace vectoriel de dimension $${n}$, $F$ et $G$ deux sous-espaces avec $\\dim F = ${p}$, $\\dim G = ${q}$ et $\\dim(F \\cap G) = ${r}$. Que vaut $\\dim(${target})$ ? (On note $H^{\\circ}$ l'orthogonal de $H$ dans $E^*$.)`,
        `$${val}$`,
        [`$${p + q - r}$`, `$${Math.max(n - p - q, 0) === val ? n - p : Math.max(n - p - q, 0)}$`, `$${fam === 'sum' ? n - r : n - (p + q - r)}$`, `$${2 * n - p - q}$`, `$${r}$`],
        '$\\dim H^{\\circ} = \\dim E - \\dim H$.',
        fam === 'sum' ? '$F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ et Grassmann donne $\\dim(F + G)$.' : '$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$.',
        fam === 'sum'
          ? `$\\dim(F + G) = ${p} + ${q} - ${r} = ${p + q - r}$, et $F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ donc sa dimension vaut $${n} - ${p + q - r} = ${val}$.`
          : `$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$, de dimension $${n} - ${r} = ${val}$.`
      );
    }
    let u, v, nrm;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      nrm = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    } while (nrm.every((x) => x === 0) || nrm.filter((x) => x !== 0).length < 2);
    const g = nrm.reduce((s, x) => this.gcd(s, x), 0);
    nrm = nrm.map((x) => x / g);
    const fnz = nrm.find((x) => x !== 0);
    if (fnz < 0) nrm = nrm.map((x) => -x);
    const F = (c) => `$\\varphi(x, y, z) = ${this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']])}$`;
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const bad = [[nrm[0], -nrm[1], nrm[2]], [nrm[2], nrm[1], nrm[0]], u, v, [nrm[1], nrm[0], nrm[2]], [-nrm[0], nrm[1], nrm[2]]]
      .filter((c) => c.some((x) => x !== 0) && !(dot(c, u) === 0 && dot(c, v) === 0));
    return this.makeMcq('L2-DUA', 4, "Hyperplan comme noyau d'une forme linéaire",
      'Déterminer une forme linéaire de noyau donné',
      `Dans $\\mathbb{R}^3$, soit $H = \\mathrm{Vect}(u, v)$ avec $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Laquelle de ces formes linéaires vérifie $\\ker \\varphi = H$ ?`,
      F(nrm), bad.map(F),
      'Une forme non nulle $\\varphi(x, y, z) = ax + by + cz$ a pour noyau $H$ si et seulement si $\\varphi(u) = \\varphi(v) = 0$.',
      'Le vecteur $(a, b, c)$ est orthogonal à $u$ et à $v$ : pense au produit vectoriel $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$.',
      `$u \\wedge v = ${this._L2_tuple(nrm.map((x) => x * g * (fnz < 0 ? -1 : 1)))}$, proportionnel à $${this._L2_tuple(nrm)}$. La forme ${F(nrm)} vérifie $\\varphi(u) = 0$ et $\\varphi(v) = 0$ ; comme $\\dim \\ker \\varphi = 2 = \\dim H$, on a $\\ker \\varphi = H$.`
    );
  },
_L2DUA_fams(tier) {
    return {
      1: [this._L2DUA_dimOrth, this._L2DUA_kerParam],
      2: [this._L2DUA_prescribed, this._L2DUA_transp],
      3: [this._L2DUA_orthLine, this._L2DUA_planEq],
      4: [this._L2DUA_antedual, this._L2DUA_dimEq]
    }[tier];
  },
_L2DUA_transp() {
    const R = () => this.randInt(-3, 3);
    let M;
    do { M = [[R(), R()], [R(), R()]]; } while (M.some((r) => r[0] === 0 && r[1] === 0) || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
    const al = this.randNonZero(-3, 3), be = this.randNonZero(-3, 3);
    const a = al * M[0][0] + be * M[1][0], b = al * M[0][1] + be * M[1][1];
    const r0 = this.poly([[M[0][0], 'x'], [M[0][1], 'y']]), r1 = this.poly([[M[1][0], 'x'], [M[1][1], 'y']]);
    const cA = al === 1 ? '' : al === -1 ? '-' : String(al);
    const cB = `${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be)}`;
    return this.makeExact('L2-DUA', 2, 'Transposée : composée d\'une forme linéaire', 'Calculer une transposée',
      `Soit $u$ l'endomorphisme de $\\mathbb{R}^2$ défini par $u(x, y) = (${r0}, \\ ${r1})$ et $\\varphi$ la forme linéaire $\\varphi(x, y) = ${this.poly([[al, 'x'], [be, 'y']])}$. On écrit ${'$'}{}^{t}u(\\varphi)(x, y) = ax + by$.\n**Déterminer $(a ; b)$.**`,
      `(${a};${b})`,
      'Par définition de la transposée, ${}^{t}u(\\varphi) = \\varphi \\circ u$ : remplace $(x, y)$ par $u(x, y)$ dans l\'expression de $\\varphi$.',
      `${'$'}{}^{t}u(\\varphi)(x, y) = \\varphi(u(x, y)) = ${cA}(${r0}) ${cB}(${r1})$ ; il reste à développer.`,
      `${'$'}{}^{t}u(\\varphi)(x, y) = ${cA}(${r0}) ${cB}(${r1}) = ${this.poly([[a, 'x'], [b, 'y']])}$, donc $(a ; b) = (${a} ; ${b})$. Matriciellement, le vecteur des coefficients est ${'$'}{}^{t}\\!M$ appliquée à $(${al} ; ${be})$.`,
      { instruction: 'Saisir le couple (a;b), par exemple (2;-3).' });
  },
_L2DUA_planEq() {
    let a, b;
    do { a = this.randInt(-3, 3); b = this.randInt(-3, 3); } while (a === 0 && b === 0);
    let p1, q1, p2, q2;
    do { p1 = this.randInt(-2, 2); q1 = this.randInt(-2, 2); p2 = this.randInt(-2, 2); q2 = this.randInt(-2, 2); } while (p1 * q2 - p2 * q1 === 0);
    const u = [p1, q1, -a * p1 - b * q1], v = [p2, q2, -a * p2 - b * q2];
    const P = this.poly.bind(this);
    return this.makeExact('L2-DUA', 3, 'Équation cartésienne d\'un plan vectoriel', 'Décrire un hyperplan comme noyau d\'une forme linéaire',
      `Dans $\\mathbb{R}^3$, soit $\\Pi = \\operatorname{Vect}(u, v)$ avec $u = ${this._L23_tup(u)}$ et $v = ${this._L23_tup(v)}$. Il existe un unique couple $(a ; b)$ tel que $\\Pi = \\ker \\varphi$, où $\\varphi(x, y, z) = ax + by + z$.\n**Déterminer $(a ; b)$.**`,
      `(${a};${b})`,
      'La forme linéaire $\\varphi$ doit s\'annuler sur les deux vecteurs générateurs $u$ et $v$ du plan.',
      `$\\varphi(u) = 0$ et $\\varphi(v) = 0$ donnent le système $\\begin{cases} ${P([[u[0], 'a'], [u[1], 'b']])} = ${-u[2]} \\\\ ${P([[v[0], 'a'], [v[1], 'b']])} = ${-v[2]} \\end{cases}$.`,
      `Le système (de déterminant $${p1 * q2 - p2 * q1} \\neq 0$) donne $a = ${a}$ et $b = ${b}$. Alors $\\ker \\varphi$ est un plan contenant $u$ et $v$, non colinéaires : c'est $\\Pi$.`,
      { instruction: 'Saisir le couple (a;b), par exemple (2;-1).' });
  },
_L2DUA_dimEq() {
    const rank = (rows) => {
      const M = rows.map((r) => r.slice());
      let rk = 0;
      for (let c = 0; c < 4 && rk < M.length; c++) {
        const p = M.findIndex((r, i) => i >= rk && Math.abs(r[c]) > 1e-9);
        if (p < 0) continue;
        [M[rk], M[p]] = [M[p], M[rk]];
        for (let i = 0; i < M.length; i++) if (i !== rk) { const f = M[i][c] / M[rk][c]; for (let j = 0; j < 4; j++) M[i][j] -= f * M[rk][j]; }
        rk++;
      }
      return rk;
    };
    const r = this.randChoice([1, 2, 2, 3, 3]);
    let rows;
    for (;;) {
      const base = [];
      while (base.length < r) {
        const row = [0, 0, 0, 0].map(() => this.randInt(-2, 2));
        if (row.filter((x) => x !== 0).length >= 2 && rank([...base, row]) === base.length + 1) base.push(row);
      }
      rows = base.slice();
      while (rows.length < 3) {
        const lam = base.map(() => this.randChoice([-2, -1, 0, 1, 1, 2]));
        const row = [0, 1, 2, 3].map((j) => base.reduce((s, b, i) => s + lam[i] * b[j], 0));
        if (row.some((x) => x !== 0) && row.every((x) => Math.abs(x) <= 6)) rows.push(row);
      }
      if (rank(rows) === r) break;
    }
    for (let i = rows.length - 1; i > 0; i--) { const j = this.randInt(0, i); [rows[i], rows[j]] = [rows[j], rows[i]]; }
    const V = ['x', 'y', 'z', 't'];
    const eq = (row) => `${this.poly(row.map((c, j) => [c, V[j]]))} = 0`;
    return this.makeExact('L2-DUA', 4, 'Dimension d\'un sous-espace défini par des équations', 'Relier dimension et rang d\'une famille de formes linéaires',
      `Dans $\\mathbb{R}^4$, on considère le sous-espace $F$ défini par le système $\\begin{cases} ${rows.map(eq).join(' \\\\ ')} \\end{cases}$\n**Quelle est la dimension de $F$ ?**`,
      String(4 - r),
      '$F$ est l\'intersection des noyaux de trois formes linéaires sur $\\mathbb{R}^4$ : sa dimension vaut $4 - r$, où $r$ est le rang de ces formes.',
      `La matrice des coefficients est $${this._L2_pm(rows)}$ : détermine son rang par la méthode du pivot.`,
      `La matrice des coefficients est de rang $${r}$${r < 3 ? ` (${r === 1 ? 'les trois lignes sont proportionnelles' : 'une ligne est combinaison linéaire des deux autres'})` : ''}. Donc $\\dim F = 4 - ${r} = ${4 - r}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_L2DUA_dimOrth() {
    const u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    if (u.every((x) => x === 0)) u[0] = 1;
    const prop = Math.random() < 0.35;
    let v;
    if (prop) { const k = this.randChoice([-2, -1, 2, 3]); v = u.map((x) => k * x); } else {
      do { v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (v.every((x, i) => x * u.find((y) => y !== 0) === u[i] * v[u.findIndex((y) => y !== 0)]));
    }
    const r = prop ? 1 : 2;
    const ans = 4 - r;
    return this.makeMcq('L2-DUA', 1, "Dimension de l'orthogonal d'un sous-espace",
      'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$',
      `Dans $E = \\mathbb{R}^4$, soit $F = \\mathrm{Vect}(u, v)$ avec $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Quelle est la dimension de l'orthogonal $F^{\\circ} = \\{\\varphi \\in E^* : \\varphi_{|F} = 0\\}$ ?`,
      `$\\dim F^{\\circ} = ${ans}$`,
      [1, 2, 3, 4].filter((x) => x !== ans).map((x) => `$\\dim F^{\\circ} = ${x}$`),
      '$\\dim F^{\\circ} = \\dim E - \\dim F$.',
      'Commence par déterminer $\\dim F$ : les vecteurs $u$ et $v$ sont-ils colinéaires ?',
      `${prop ? '$v$ est colinéaire à $u$' : '$u$ et $v$ ne sont pas colinéaires'}, donc $\\dim F = ${r}$ et $\\dim F^{\\circ} = 4 - ${r} = ${ans}$.`
    );
  },
_L2DUA_kerParam() {
    let c, p, r, m;
    do {
      c = [this.randInt(-4, 4), this.randNonZero(-3, 3), this.randInt(-4, 4)];
      p = this.randInt(-3, 3); r = this.randInt(-3, 3);
      m = -(c[0] * p + c[2] * r) / c[1];
    } while (!Number.isInteger(m) || (c[0] === 0 && c[2] === 0) || (p === 0 && r === 0));
    const phi = this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]);
    return this.makeMcq('L2-DUA', 1, "Vecteur du noyau d'une forme linéaire",
      'Écrire $\\ker \\varphi$ comme un hyperplan d\'équation $\\varphi = 0$',
      `Soit $\\varphi \\in (\\mathbb{R}^3)^*$ définie par $\\varphi(x, y, z) = ${phi}$. Pour quelle valeur de $m$ le vecteur $u = (${p}, m, ${r})$ appartient-il à $\\ker \\varphi$ ?`,
      `$m = ${m}$`,
      [-m, m + 1, this.frac(c[0] * p + c[2] * r, 1), c[1]].map((x) => `$m = ${x}$`),
      '$u \\in \\ker \\varphi \\iff \\varphi(u) = 0$.',
      `Remplace $x = ${p}$ et $z = ${r}$ dans $\\varphi(x, y, z) = 0$, puis isole $y = m$.`,
      `$\\varphi(u) = ${c[0] * p + c[2] * r} ${c[1] > 0 ? '+' : '-'} ${Math.abs(c[1]) === 1 ? '' : Math.abs(c[1])}m = 0$, donc $m = ${m}$.`
    );
  },
_L2DUA_prescribed() {
    const P = this._L2_unimod(3);
    const e1 = [P[0][0], P[1][0]], e2 = [P[0][1], P[1][1]];
    let al, be;
    do { al = this.randInt(-5, 5); be = this.randInt(-5, 5); } while (al === 0 && be === 0);
    const d = this._L2_det2(P);
    const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
    const p = al * Pi[0][0] + be * Pi[1][0], q = al * Pi[0][1] + be * Pi[1][1];
    const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-DUA', 2, 'Forme linéaire prescrite sur une base',
      'Déterminer une forme linéaire par ses valeurs sur une base',
      `Dans $\\mathbb{R}^2$, soit la base $(e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. On cherche la forme linéaire $\\varphi(x, y) = px + qy$ telle que $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$. Donner $(p ; q)$.`,
      T(p, q), [T(q, p), T(al, be), T(-p, -q), T(p, -q)].filter((x) => x !== T(p, q)),
      'Écris les deux conditions $\\varphi(e_1)$ et $\\varphi(e_2)$ : c\'est un système linéaire d\'inconnues $p$ et $q$.',
      `Le système est $${this._L23_lin([e1[0], e1[1]], ['p', 'q'])} = ${al}$, $${this._L23_lin([e2[0], e2[1]], ['p', 'q'])} = ${be}$.`,
      `On résout : $p = ${p}$, $q = ${q}$, donc $\\varphi = ${this.poly([[p, '\\varepsilon_1^*'], [q, '\\varepsilon_2^*']])}$, où $(\\varepsilon_1^*, \\varepsilon_2^*)$ est la base duale de la base canonique $(\\varepsilon_1, \\varepsilon_2)$ de $\\mathbb{R}^2$, soit $\\varphi(x, y) = ${this.poly([[p, 'x'], [q, 'y']])}$. Vérification : $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$.`,
      `(${p};${q})`, 'Saisir (p;q).'
    );
  },
_L2DUA_orthLine() {
    let u, a, b, c;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randChoice([-1, 1])];
      a = this.randInt(-4, 4); b = this.randInt(-4, 4);
      c = -(a * u[0] + b * u[1]) / u[2];
    } while ((a === 0 && b === 0) || (u[0] === 0 && u[1] === 0) || c === 0);
    const phi = this.poly([[a, 'e_1^*'], [b, 'e_2^*'], [1, 'c \\, e_3^*']]);
    return this.makeMcq('L2-DUA', 3, "Forme linéaire de l'orthogonal d'une droite",
      'Représenter un sous-espace par des équations duales',
      `Dans $\\mathbb{R}^3$, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Pour quelle valeur de $c$ la forme $\\varphi = ${phi}$ appartient-elle à l'orthogonal $D^{\\circ}$ ?`,
      `$c = ${c}$`,
      [-c, a * u[0] + b * u[1], c + 1, a + b].map((x) => `$c = ${x}$`),
      '$\\varphi \\in D^{\\circ} \\iff \\varphi(u) = 0$.',
      '$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
      `$\\varphi(u) = ${[[a, u[0]], [b, u[1]]].filter(([x, y]) => x !== 0 && y !== 0).map(([x, y]) => `${this.paren(x)} \\times ${this.paren(y)} + `).join('')}c \\times ${this.paren(u[2])} = ${this.poly([[a * u[0] + b * u[1], ''], [u[2], 'c']])}$, nul pour $c = ${c}$. ($D^{\\circ}$ est un plan de $(\\mathbb{R}^3)^*$ : $\\dim D^{\\circ} = 3 - 1 = 2$.)`
    );
  },
_L2DUA_antedual() {
    let M, d;
    do { M = [[this.randInt(-3, 3), this.randInt(-3, 3)], [this.randInt(-3, 3), this.randInt(-3, 3)]]; d = this._L2_det2(M); } while (Math.abs(d) !== 1 || M.flat().filter((x) => x === 0).length > 1);
    const which = this.randChoice([1, 2]);
    const Mi = [[M[1][1] * d, -M[0][1] * d], [-M[1][0] * d, M[0][0] * d]];
    const e = [Mi[0][which - 1], Mi[1][which - 1]];
    const other = [Mi[0][2 - which], Mi[1][2 - which]];
    const T = (v) => `$e_${which} = ${this._L23_tup(v)}$`;
    const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
    return this._L23_mcq('L2-DUA', 4, 'Base antéduale',
      'Déterminer la base dont une base de formes donnée est la duale',
      `Dans $\\mathbb{R}^2$, on considère les formes $\\varphi_1(x, y) = ${f(M[0])}$ et $\\varphi_2(x, y) = ${f(M[1])}$, qui forment une base de $(\\mathbb{R}^2)^*$. Déterminer le vecteur $e_${which}$ de la base antéduale $(e_1, e_2)$, c'est-à-dire tel que $\\varphi_i(e_j) = \\delta_{ij}$.`,
      T(e), [T(other), T([M[which - 1][0], M[which - 1][1]]), T(e.map((x) => -x)), T([e[1], e[0]])].filter((x) => x !== T(e)),
      `$e_${which}$ vérifie $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
      'Les vecteurs de la base antéduale sont les colonnes de l\'inverse de la matrice dont les lignes sont les coefficients des formes.',
      `$M = ${this._L2_pm(M)}$, $\\det(M) = ${d}$, $M^{-1} = ${this._L2_pm(Mi)}$. La colonne ${which} donne $e_${which} = ${this._L2_tuple(e)}$ ; vérification : $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
      `(${e.join(';')})`, `Saisir les coordonnées de e${which} : (x;y).`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-DUA"] = "a38f78";
