// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2G2(tier) {
    const xq = this._lyX('2G2', tier, [1, 1, 1, 1][tier - 1]);
    if (xq) return xq;
    const vec = (n, x, y) => `\\vec{${n}}\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}`;
    const pt = (n, x, y) => `${n}(${x} ; ${y})`;
    if (tier === 1) {
      const A = [this.randNonZero(-9, 9), this.randNonZero(-9, 9)];
      const B = [this.randNonZero(-9, 9), this.randNonZero(-9, 9)];
      if (A[0] === B[0] && A[1] === B[1]) return this.gen_2G2(1);
      const ov = (x, y) => `\\overrightarrow{AB}\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}`;
      return this._xa([`(${B[0] - A[0]};${B[1] - A[1]})`, 'Saisir les coordonnées sous la forme (x ; y).'], '2G2', 1, 'Coordonnées d\'un vecteur',
        'Calculer les coordonnées de $\\overrightarrow{AB}$',
        `On donne $${pt('A', A[0], A[1])}$ et $${pt('B', B[0], B[1])}$. Quelles sont les coordonnées du vecteur $\\overrightarrow{AB}$ ?`,
        `$${ov(B[0] - A[0], B[1] - A[1])}$`,
        [`$${ov(A[0] - B[0], A[1] - B[1])}$`, `$${ov(A[0] + B[0], A[1] + B[1])}$`, `$${ov(B[1] - A[1], B[0] - A[0])}$`, `$${ov(B[0] - A[0], A[1] - B[1])}$`],
        '$\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}$ : « arrivée moins départ ».',
        'Attention aux signes avec les nombres négatifs.',
        `$x_B - x_A = ${B[0]} - ${this.paren(A[0])} = ${B[0] - A[0]}$ et $y_B - y_A = ${B[1]} - ${this.paren(A[1])} = ${B[1] - A[1]}$.`
      );
    }
    if (tier === 2) {
      const u = [this.randInt(-6, 6), this.randInt(-6, 6)];
      const v = [this.randInt(-6, 6), this.randInt(-6, 6)];
      const k = this.randNonZero(-4, 4);
      const m = this.randNonZero(-4, 4);
      const w = [k * u[0] + m * v[0], k * u[1] + m * v[1]];
      const comb = this.poly([[k, '\\vec{u}'], [m, '\\vec{v}']]);
      const W = (x, y) => `\\vec{w}\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}`;
      return this._xa([`(${w[0]};${w[1]})`, 'Saisir les coordonnées sous la forme (x ; y).'], '2G2', 2, 'Combinaison linéaire de vecteurs',
        'Calculer les coordonnées de $k\\vec{u} + m\\vec{v}$',
        `On donne $${vec('u', u[0], u[1])}$ et $${vec('v', v[0], v[1])}$. Quelles sont les coordonnées de $\\vec{w} = ${comb}$ ?`,
        `$${W(w[0], w[1])}$`,
        [`$${W(k * u[0] - m * v[0], k * u[1] - m * v[1])}$`, `$${W(u[0] + v[0], u[1] + v[1])}$`, `$${W(k * u[0] + m * v[1], k * u[1] + m * v[0])}$`, `$${W(k * u[0] + v[0], k * u[1] + v[1])}$`, `$${W(w[0] + 1, w[1] - 1)}$`],
        'On calcule coordonnée par coordonnée.',
        `Abscisse : $${k} \\times ${this.paren(u[0])} + ${this.paren(m)} \\times ${this.paren(v[0])}$.`,
        `$x_w = ${k} \\times ${this.paren(u[0])} + ${this.paren(m)} \\times ${this.paren(v[0])} = ${w[0]}$ et $y_w = ${k} \\times ${this.paren(u[1])} + ${this.paren(m)} \\times ${this.paren(v[1])} = ${w[1]}$.`
      );
    }
    if (tier === 3) {
      const a = this.randNonZero(-6, 6);
      const b = this.randNonZero(-6, 6);
      const t = this.randNonZero(-3, 3);
      if (Math.random() < 0.5) {
        const c = a * t;
        const mAns = b * t;
        return this.makeMcq('2G2', 3, 'Colinéarité et déterminant',
          'Utiliser $\\det(\\vec{u}, \\vec{v}) = xy\' - yx\' = 0$',
          `On donne $${vec('u', a, b)}$ et $\\vec{v}\\begin{pmatrix} ${c} \\\\ m \\end{pmatrix}$. Pour quelle valeur de $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires ?`,
          `$m = ${mAns}$`,
          [`$m = ${this.frac(a * c, b)}$`, `$m = ${-mAns}$`, `$m = ${this.frac(b, c)}$`, `$m = ${mAns + b}$`],
          'Deux vecteurs sont colinéaires si et seulement si leur déterminant est nul.',
          `$\\det(\\vec{u}, \\vec{v}) = ${this.paren(a)} \\times m - ${this.paren(b)} \\times ${this.paren(c)}$.`,
          `$${this._iffChain(`${this.coefStr(a, 'm')} - ${this.paren(b)} \\times ${this.paren(c)} = 0`, `${this.coefStr(a, 'm')} = ${b * c}`, `m = ${mAns}`)}$.`
        );
      }
      const c = this.randNonZero(-6, 6);
      const d = Math.random() < 0.5 ? b * c / a : this.randNonZero(-6, 6);
      if (!Number.isInteger(d)) return this.gen_2G2(3);
      const det = a * d - b * c;
      const ans = det === 0 ? 'Oui, car $\\det(\\vec{u}, \\vec{v}) = 0$' : `Non, car $\\det(\\vec{u}, \\vec{v}) = ${det} \\neq 0$`;
      return this.makeMcq('2G2', 3, 'Colinéarité et déterminant',
        'Tester la colinéarité de deux vecteurs',
        `Les vecteurs $${vec('u', a, b)}$ et $${vec('v', c, d)}$ sont-ils colinéaires ?`,
        ans,
        [det === 0 ? `Non, car $\\det(\\vec{u}, \\vec{v}) = ${2 * a * d} \\neq 0$` : 'Oui, car $\\det(\\vec{u}, \\vec{v}) = 0$', `${det === 0 ? 'Non' : 'Oui'}, car $${a * c + b * d === 0 ? 'xx\' + yy\' = 0' : `xx' + yy' = ${a * c + b * d}`}$`, `${det === 0 ? 'Non' : 'Oui'}, car leurs coordonnées sont ${det === 0 ? 'différentes' : 'non nulles'}`],
        '$\\det(\\vec{u}, \\vec{v}) = xy\' - yx\'$.',
        `Calcule $${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)}$.`,
        `$\\det(\\vec{u}, \\vec{v}) = ${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)} = ${a * d} - ${this.paren(b * c)} = ${det}$. ${det === 0 ? 'Le déterminant est nul : les vecteurs sont colinéaires.' : 'Le déterminant est non nul : les vecteurs ne sont pas colinéaires.'}`
      );
    }
    const A = [this.randInt(-6, 6), this.randInt(-6, 6)];
    const u = [this.randNonZero(-4, 4), this.randInt(-4, 4)];
    const B = [A[0] + u[0], A[1] + u[1]];
    const t = this.randChoice([-2, -1, 2, 3]);
    const aligned = Math.random() < 0.5;
    const C = [A[0] + t * u[0], A[1] + t * u[1] + (aligned ? 0 : this.randChoice([-1, 1, 2]))];
    const AB = [B[0] - A[0], B[1] - A[1]];
    const AC = [C[0] - A[0], C[1] - A[1]];
    if (!AB[0] || !AB[1] || !AC[0] || !AC[1]) return this.gen_2G2(4);
    const det = AB[0] * AC[1] - AB[1] * AC[0];
    const ans = det === 0 ? `Oui : $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$` : `Non : $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${det} \\neq 0$`;
    const detTx = v => `$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${v} \\neq 0$`;
    const sPlus = AB[0] * AC[1] + AB[1] * AC[0];
    const dPts = B[0] * C[1] - B[1] * C[0];
    const tAB = t === -1 ? '-\\overrightarrow{AB}' : `${t}\\,\\overrightarrow{AB}`;
    const dis = det === 0
      ? [`Non : ${detTx(sPlus)}`, 'Non : $\\overrightarrow{AB} \\neq \\overrightarrow{AC}$', `Non : ${detTx(dPts !== 0 && dPts !== sPlus ? dPts : -sPlus)}`]
      : ['Oui : $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$', `Oui : $\\overrightarrow{AC} = ${tAB}$`, `Non : ${detTx(sPlus !== 0 && sPlus !== det ? sPlus : -det)}`];
    return this.makeMcq('2G2', 4, 'Alignement de trois points',
      'Démontrer un alignement par la colinéarité de deux vecteurs',
      `Les points $${pt('A', A[0], A[1])}$, $${pt('B', B[0], B[1])}$ et $${pt('C', C[0], C[1])}$ sont-ils alignés ?`,
      ans,
      dis,
      'Trois points $A$, $B$, $C$ sont alignés si et seulement si $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.',
      `$\\overrightarrow{AB}\\begin{pmatrix} ${AB[0]} \\\\ ${AB[1]} \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} ${AC[0]} \\\\ ${AC[1]} \\end{pmatrix}$.`,
      `$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${this.paren(AB[0])} \\times ${this.paren(AC[1])} - ${this.paren(AB[1])} \\times ${this.paren(AC[0])} = ${det}$. ${det === 0 ? 'Les vecteurs sont colinéaires : $A$, $B$ et $C$ sont alignés.' : 'Les vecteurs ne sont pas colinéaires : les points ne sont pas alignés.'}`
    );
  },
_x2G2B() {
    const A = [this.randInt(-8, 8), this.randInt(-8, 8)];
    const u = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
    const B = [A[0] + u[0], A[1] + u[1]];
    return this.makeExact('2G2', 1, 'Extrémité d\'un vecteur',
      'Utiliser les coordonnées de $\\overrightarrow{AB}$',
      `On donne $A(${A[0]} ; ${A[1]})$ et $\\overrightarrow{AB}\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}$. Déterminer les coordonnées du point $B$.`,
      `(${B[0]};${B[1]})`,
      '$\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}$.',
      'Donc $x_B = x_A + x_{\\overrightarrow{AB}}$ (de même pour les ordonnées).',
      `$x_B = ${A[0]} + ${this.paren(u[0])} = ${B[0]}$ et $y_B = ${A[1]} + ${this.paren(u[1])} = ${B[1]}$, donc $B(${B[0]} ; ${B[1]})$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
  },
_x2G2det() {
    const u = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
    const v = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
    const det = u[0] * v[1] - u[1] * v[0];
    return this.makeExact('2G2', 2, 'Calcul d\'un déterminant',
      'Calculer le déterminant de deux vecteurs',
      `On donne $\\vec{u}\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} ${v[0]} \\\\ ${v[1]} \\end{pmatrix}$ dans une base orthonormée. Calculer $\\det(\\vec{u}, \\vec{v})$.`,
      String(det),
      '$\\det(\\vec{u}, \\vec{v}) = xy\' - yx\'$ pour $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$.',
      'Attention à l\'ordre des produits et aux signes.',
      `$\\det(\\vec{u}, \\vec{v}) = ${this.paren(u[0])} \\times ${this.paren(v[1])} - ${this.paren(u[1])} \\times ${this.paren(v[0])} = ${u[0] * v[1]} - ${this.paren(u[1] * v[0])} = ${det}$.${det === 0 ? ' Les vecteurs sont colinéaires.' : ''}`);
  },
_x2G2norm() {
    const [p, q, h] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 9, 15], [4, 3, 5], [15, 8, 17]]);
    const u = [p * this.randChoice([1, -1]), q * this.randChoice([1, -1])];
    return this.makeExact('2G2', 2, 'Norme d\'un vecteur',
      'Calculer la norme d\'un vecteur en base orthonormée',
      `Dans une base orthonormée, on donne $\\vec{u}\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}$. Calculer $\\|\\vec{u}\\|$.`,
      String(h),
      '$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$.',
      'Un carré est toujours positif.',
      `$\\|\\vec{u}\\| = \\sqrt{${this.paren(u[0])}^2 + ${this.paren(u[1])}^2} = \\sqrt{${p * p} + ${q * q}} = \\sqrt{${h * h}} = ${h}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2G2k() {
    const u = [this.randNonZero(-6, 6), this.randNonZero(-6, 6)];
    const kn = this.randNonZero(-6, 6);
    const kd = this.randChoice([1, 1, 2, 3]);
    if (this.gcd(Math.abs(kn), kd) !== 1) return this._x2G2k();
    if (!Number.isInteger((u[0] * kn) / kd) || !Number.isInteger((u[1] * kn) / kd)) return this._x2G2k();
    const w = [(u[0] * kn) / kd, (u[1] * kn) / kd];
    return this.makeExact('2G2', 3, 'Coefficient de colinéarité',
      'Exprimer un vecteur comme multiple d\'un vecteur colinéaire',
      `On donne $\\vec{u}\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}$ et $\\vec{w}\\begin{pmatrix} ${w[0]} \\\\ ${w[1]} \\end{pmatrix}$. On admet que $\\vec{w}$ et $\\vec{u}$ sont colinéaires. Déterminer le réel $k$ tel que $\\vec{w} = k\\vec{u}$.`,
      this._xf(kn, kd),
      '$\\vec{w} = k\\vec{u}$ signifie que chaque coordonnée de $\\vec{w}$ est $k$ fois celle de $\\vec{u}$.',
      `Résous $${w[0]} = k \\times ${this.paren(u[0])}$.`,
      `$k = ${w[0]} \\div ${this.paren(u[0])} = ${this.frac(kn, kd)}$ ; on vérifie avec les ordonnées : $${this.frac(kn, kd)} \\times ${this.paren(u[1])} = ${w[1]}$.`);
  },
_x2G2al() {
    const A = [this.randInt(-6, 6), this.randInt(-6, 6)];
    const B = [this.randInt(-6, 6), this.randInt(-6, 6)];
    if (B[0] === A[0] || B[1] === A[1]) return this._x2G2al();
    let xC = this.randInt(-8, 8);
    while (xC === A[0]) xC = this.randInt(-8, 8);
    const num = A[1] * (B[0] - A[0]) + (B[1] - A[1]) * (xC - A[0]);
    const den = B[0] - A[0];
    return this.makeExact('2G2', 4, 'Point aligné avec deux autres',
      'Utiliser le déterminant pour établir un alignement',
      `On donne $A(${A[0]} ; ${A[1]})$, $B(${B[0]} ; ${B[1]})$ et $C(${xC} ; y)$. Déterminer $y$ pour que les points $A$, $B$ et $C$ soient alignés.`,
      this._xf(num, den),
      '$A$, $B$, $C$ alignés $\\iff \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$.',
      `$\\overrightarrow{AB}\\begin{pmatrix} ${B[0] - A[0]} \\\\ ${B[1] - A[1]} \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} ${xC - A[0]} \\\\ y ${this.formatSign(-A[1])} \\end{pmatrix}$.`.replace(' + 0 ', ' '),
      `$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${B[0] - A[0] === 1 ? '' : B[0] - A[0] === -1 ? '-' : this.paren(B[0] - A[0])}(y ${this.formatSign(-A[1])}) - ${this.paren(B[1] - A[1])} \\times ${this.paren(xC - A[0])} = 0 \\iff y = ${this.frac(num, den)}$.`.replace(/\(y \+ 0\)/, 'y'));
  },
_v2(a, b) { return `\\overrightarrow{${a}${b}}`; },
_figVecGrid(cols, rows, draw, label) {
    const u = 22;
    const m = 16;
    const X = (x) => m + x * u;
    const Y = (y) => m + (rows - y) * u;
    let s = '';
    for (let x = 0; x <= cols; x++) s += this._figL(X(x), Y(0), X(x), Y(rows), this._FIG_GRID);
    for (let y = 0; y <= rows; y++) s += this._figL(X(0), Y(y), X(cols), Y(y), this._FIG_GRID);
    return this._figWrap(cols * u + 2 * m, rows * u + 2 * m, s + draw(X, Y), label, 360);
  },
_figVecArrow(X, Y, P, Q, name, pts, lab) {
    const [x1, y1, x2, y2] = [X(P[0]), Y(P[1]), X(Q[0]), Y(Q[1])];
    const a = Math.atan2(y2 - y1, x2 - x1);
    const c = Math.cos(a) * 12;
    const s = Math.sin(a) * 12;
    const r = (v) => Math.round(v * 10) / 10;
    let g = `<g data-name="${name}">${this._figL(x1, y1, x2, y2, this._FIG_INK, 1.8)}${this._figTip(x2, y2, r((a * 180) / Math.PI))}`;
    if (pts) {
      g += this._figT(r(x1 - c), r(y1 - s + 4), pts[0], { size: 13, weight: 'bold' });
      g += this._figT(r(x2 + c), r(y2 + s + 4), pts[1], { size: 13, weight: 'bold' });
    }
    if (lab) {
      const mx = (x1 + x2) / 2 - s;
      const my = (y1 + y2) / 2 + c + 4;
      g += this._figT(r(mx), r(my), lab, { size: 13, weight: 'bold' });
      g += this._figT(r(mx), r(my - 10), '→', { size: 10 });
    }
    return `${g}</g>`;
  },
_figVecLabelsClear(list) {
    const X = (x) => 16 + x * 22;
    const Y = (y) => 16 + (9 - y) * 22;
    const all = [];
    list.forEach(([P, Q, pts, lab]) => {
      const [x1, y1, x2, y2] = [X(P[0]), Y(P[1]), X(Q[0]), Y(Q[1])];
      const an = Math.atan2(y2 - y1, x2 - x1);
      const c = Math.cos(an) * 12;
      const s = Math.sin(an) * 12;
      if (pts) all.push([x1 - c, y1 - s], [x2 + c, y2 + s]);
      if (lab) all.push([(x1 + x2) / 2 - s, (y1 + y2) / 2 + c - 3]);
    });
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        if (Math.abs(all[i][0] - all[j][0]) < 15 && Math.abs(all[i][1] - all[j][1]) < 18) return false;
      }
    }
    return true;
  },
_figVecOrigin(col, row, d) {
    const place = (c, v) => c * 5 + this.randInt(0, 4 - Math.abs(v)) + (v < 0 ? -v : 0);
    return [place(col, d[0]), place(row, d[1])];
  },
_vecDepl(d) {
    const one = (n, plus, minus) => (n ? `${Math.abs(n)} carreau${Math.abs(n) > 1 ? 'x' : ''} vers ${n > 0 ? plus : minus}` : '');
    return [one(d[0], 'la droite', 'la gauche'), one(d[1], 'le haut', 'le bas')].filter(Boolean).join(' et ');
  },
_x2G2rep() {
    const u = [this.randInt(-3, 3), this.randInt(-3, 3)];
    if (!u[0] && !u[1]) return this._x2G2rep();
    const same = (a, b) => a[0] === b[0] && a[1] === b[1];
    const pool = [[u[1], u[0]], [-u[1], u[0]], [u[1], -u[0]], [2 * u[0], 2 * u[1]], [u[0], -u[1]], [-u[0], u[1]], [u[0] + 1, u[1]], [u[0], u[1] + 1], [u[0] - 1, u[1]]]
      .filter((d) => (d[0] || d[1]) && Math.max(Math.abs(d[0]), Math.abs(d[1])) <= 4 && !same(d, u) && !same(d, [-u[0], -u[1]]));
    const others = [];
    this.shuffleArray(pool).forEach((d) => { if (others.length < 2 && !others.some((o) => same(o, d))) others.push(d); });
    if (others.length < 2) return this._x2G2rep();
    const arrows = this.shuffleArray([u, [-u[0], -u[1]], ...others]);
    const slots = this.shuffleArray([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]);
    const letters = this.shuffleArray('ABCDEFGHJKLMNPRS'.split('')).slice(0, 8);
    const names = arrows.map((_, i) => [letters[2 * i], letters[2 * i + 1]]);
    const good = arrows.indexOf(u);
    const place = (d, s) => { const P = this._figVecOrigin(s[0], s[1], d); return [P, [P[0] + d[0], P[1] + d[1]]]; };
    let U0, U1, placed, clear = false;
    for (let k = 0; k < 80 && !clear; k++) {
      [U0, U1] = place(u, slots[4]);
      placed = arrows.map((d, i) => place(d, slots[i]));
      clear = this._figVecLabelsClear([[U0, U1, null, 'u'], ...placed.map(([P, Q], i) => [P, Q, names[i], null])]);
    }
    if (!clear) return this._x2G2rep();
    const fig = this._figVecGrid(14, 9, (X, Y) => this._figVecArrow(X, Y, U0, U1, 'u', null, 'u')
      + placed.map(([P, Q], i) => this._figVecArrow(X, Y, P, Q, names[i].join(''), names[i])).join(''),
    'Quadrillage portant le vecteur u et quatre flèches nommées');
    const opt = (n) => `$${this._v2(n[0], n[1])}$`;
    return this._xa('keep', '2G2', 1, 'Représentant d\'un vecteur',
      'Reconnaître un représentant d\'un vecteur sur un quadrillage',
      `${fig}Sur ce quadrillage, lequel de ces vecteurs est un représentant de $\\vec{u}$ ?`,
      opt(names[good]), names.filter((_, i) => i !== good).map(opt),
      'Un représentant de $\\vec{u}$ a la même direction, le même sens et la même norme que $\\vec{u}$ : compare les déplacements en carreaux.',
      `La flèche de $\\vec{u}$ se déplace de ${this._vecDepl(u)}.`,
      `La flèche de $\\vec{u}$ se déplace de ${this._vecDepl(u)}. Seul ${opt(names[good])} effectue exactement ce déplacement : même direction, même sens et même norme, c'est un représentant de $\\vec{u}$.`
    );
  },
_x2G2lec() {
    const A = [this.randInt(-5, 5), this.randInt(-4, 4)];
    const B = [this.randInt(-5, 5), this.randInt(-4, 4)];
    const d = [B[0] - A[0], B[1] - A[1]];
    if (Math.abs(d[0]) + Math.abs(d[1]) < 2) return this._x2G2lec();
    const fig = this._figPlane({ xmin: -6, xmax: 6, ymin: -5, ymax: 5, label: 'Repère portant le vecteur AB' }, (X, Y) => this._figVecArrow(X, Y, A, B, 'AB', ['A', 'B']));
    return this.makeExact('2G2', 1, 'Lire les coordonnées d\'un vecteur',
      'Lire sur une figure les coordonnées d\'un vecteur',
      `${fig}Lire sur cette figure les coordonnées du vecteur $\\overrightarrow{AB}$.`,
      `(${d[0]};${d[1]})`,
      'Compte les carreaux de l\'origine $A$ à l\'extrémité $B$ : le déplacement horizontal donne l\'abscisse, le déplacement vertical l\'ordonnée.',
      `Horizontalement, le déplacement vaut $${d[0]}$. Cherche de même le déplacement vertical.`,
      `De $A$ à $B$, on se déplace de ${this._vecDepl(d)}, donc $\\overrightarrow{AB}\\begin{pmatrix} ${d[0]} \\\\ ${d[1]} \\end{pmatrix}$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
  },
_x2G2chas(tier) {
    const [X, Y, Z, T] = this.shuffleArray(this.randChoice(['ABCD', 'EFGH', 'MNPQ', 'RSTU', 'IJKL']).split(''));
    const v = (a, b) => this._v2(a, b);
    const ZERO = '\\vec{0}';
    const f = this.randChoice(tier === 1 ? [0, 1, 2] : [3, 4, 5, 6, 7]);
    let expr; let ans; let h2; let sol;
    if (f === 0) {
      expr = `${v(X, Y)} + ${v(Y, Z)}`; ans = v(X, Z);
      h2 = `Le point $${Y}$ est l'extrémité du premier vecteur et l'origine du second.`;
      sol = `$${expr} = ${ans}$ d'après la relation de Chasles.`;
    } else if (f === 1) {
      expr = `${v(Y, Z)} + ${v(X, Y)}`; ans = v(X, Z);
      h2 = `L'ordre d'une somme ne compte pas : commence par $${v(X, Y)}$.`;
      sol = `$${expr} = ${v(X, Y)} + ${v(Y, Z)} = ${ans}$ d'après la relation de Chasles.`;
    } else if (f === 2) {
      expr = `${v(X, Y)} + ${v(Y, X)}`; ans = ZERO;
      h2 = `$${v(Y, X)}$ est le vecteur opposé de $${v(X, Y)}$.`;
      sol = `D'après la relation de Chasles, $${expr} = ${v(X, X)} = ${ZERO}$ : c'est le vecteur nul.`;
    } else if (f === 3) {
      expr = `${v(X, Y)} - ${v(Z, Y)}`; ans = v(X, Z);
      h2 = `Écris $-${v(Z, Y)} = ${v(Y, Z)}$.`;
      sol = `$${expr} = ${v(X, Y)} + ${v(Y, Z)} = ${ans}$ d'après la relation de Chasles.`;
    } else if (f === 4) {
      expr = `${v(X, Y)} + ${v(Y, Z)} + ${v(Z, X)}`; ans = ZERO;
      h2 = `Simplifie d'abord $${v(X, Y)} + ${v(Y, Z)}$.`;
      sol = `$${expr} = ${v(X, Z)} + ${v(Z, X)} = ${v(X, X)} = ${ZERO}$ : c'est le vecteur nul.`;
    } else if (f === 5) {
      expr = `${v(X, Y)} + ${v(Y, Z)} + ${v(Z, T)}`; ans = v(X, T);
      h2 = `Simplifie d'abord $${v(X, Y)} + ${v(Y, Z)}$.`;
      sol = `$${expr} = ${v(X, Z)} + ${v(Z, T)} = ${ans}$ d'après la relation de Chasles.`;
    } else if (f === 6) {
      expr = `${v(X, Z)} - ${v(X, Y)}`; ans = v(Y, Z);
      h2 = `Écris $-${v(X, Y)} = ${v(Y, X)}$.`;
      sol = `$${expr} = ${v(Y, X)} + ${v(X, Z)} = ${ans}$ d'après la relation de Chasles.`;
    } else {
      expr = `${v(Z, X)} + ${v(X, Y)} - ${v(Z, T)}`; ans = v(T, Y);
      h2 = `Simplifie d'abord $${v(Z, X)} + ${v(X, Y)}$, puis écris $-${v(Z, T)} = ${v(T, Z)}$.`;
      sol = `$${expr} = ${v(Z, Y)} + ${v(T, Z)} = ${v(T, Z)} + ${v(Z, Y)} = ${ans}$ d'après la relation de Chasles.`;
    }
    const pairs = [[X, Y], [Y, X], [Y, Z], [Z, Y], [X, Z], [Z, X], [X, T], [T, X], [T, Y], [Y, T], [Z, T]];
    const letters = [X, Y, Z, T].filter((l) => expr.includes(l));
    const wrong = pairs.filter((p) => letters.includes(p[0]) && letters.includes(p[1])).map((p) => v(p[0], p[1])).filter((w) => w !== ans);
    if (ans !== ZERO) wrong.push(ZERO);
    if (f === 2) wrong.push(`2${v(X, Y)}`, `2${v(Y, X)}`);
    return this._xa('keep', '2G2', tier, 'Relation de Chasles',
      'Simplifier une somme de vecteurs avec la relation de Chasles',
      `Simplifier à l'aide de la relation de Chasles : $${expr}$.`,
      `$${ans}$`, this.shuffleArray(wrong).slice(0, 5).map((w) => `$${w}$`),
      'Relation de Chasles : $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$. L\'extrémité d\'un vecteur doit être l\'origine du suivant.',
      h2, sol
    );
  },
_x2G2para() {
    const L = this.randChoice(['ABCD', 'EFGH', 'MNPQ', 'RSTU']).split('');
    const C = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const vc = (i, j) => [C[j][0] - C[i][0], C[j][1] - C[i][1]];
    const eq = (a, b) => a[0] === b[0] && a[1] === b[1];
    const v = (i, j) => this._v2(L[i], L[j]);
    const nom = L.join('');
    const allPairs = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) allPairs.push([i, j]);
    if (Math.random() < 0.5) {
      const [i, j] = this.randChoice([[0, 1], [1, 0], [0, 3], [3, 0], [1, 2], [2, 3]]);
      const tgt = vc(i, j);
      const ans = allPairs.find(([a, b]) => (a !== i || b !== j) && eq(vc(a, b), tgt));
      const wrong = allPairs.filter(([a, b]) => !eq(vc(a, b), tgt)).map(([a, b]) => `$${v(a, b)}$`);
      return this._xa('keep', '2G2', 2, 'Vecteurs et parallélogramme',
        'Reconnaître des vecteurs égaux dans un parallélogramme',
        `$${nom}$ est un parallélogramme. Lequel de ces vecteurs est un représentant de $${v(i, j)}$ (un vecteur égal à $${v(i, j)}$) ?`,
        `$${v(ans[0], ans[1])}$`, this.shuffleArray(wrong).slice(0, 5),
        `Dans le parallélogramme $${nom}$, deux côtés opposés définissent des vecteurs égaux lorsqu'ils sont parcourus dans le même sens.`,
        `Repère le côté opposé à $[${L[i]}${L[j]}]$, puis choisis le bon sens de parcours.`,
        `$${nom}$ est un parallélogramme, donc $${v(0, 1)} = ${v(3, 2)}$ et $${v(0, 3)} = ${v(1, 2)}$. Ainsi $${v(i, j)} = ${v(ans[0], ans[1])}$.`
      );
    }
    const o = this.randInt(0, 3);
    const a = (o + 1) % 4;
    const b = (o + 3) % 4;
    const d = (o + 2) % 4;
    const tgt = vc(o, d);
    const wrong = allPairs.filter(([p, q]) => !eq(vc(p, q), tgt)).map(([p, q]) => `$${v(p, q)}$`);
    return this._xa('keep', '2G2', 2, 'Vecteurs et parallélogramme',
      'Utiliser la règle du parallélogramme',
      `$${nom}$ est un parallélogramme. Quel vecteur est égal à $${v(o, a)} + ${v(o, b)}$ ?`,
      `$${v(o, d)}$`, this.shuffleArray(wrong).slice(0, 5),
      'Règle du parallélogramme : la somme de deux vecteurs de même origine est portée par la diagonale issue de cette origine.',
      `Les deux vecteurs ont pour origine $${L[o]}$ : repère la diagonale du parallélogramme issue de $${L[o]}$.`,
      `$${nom}$ est un parallélogramme, donc d'après la règle du parallélogramme $${v(o, a)} + ${v(o, b)} = ${v(o, d)}$ (la diagonale issue de $${L[o]}$).`
    );
  },
_x2G2sfig() {
    const u = [this.randInt(-2, 2), this.randInt(-2, 2)];
    const v = [this.randInt(-2, 2), this.randInt(-2, 2)];
    if (u[0] * v[1] - u[1] * v[0] === 0) return this._x2G2sfig();
    const s = [u[0] + v[0], u[1] + v[1]];
    const same = (a, b) => a[0] === b[0] && a[1] === b[1];
    const pool = [[-s[0], -s[1]], [u[0] - v[0], u[1] - v[1]], [v[0] - u[0], v[1] - u[1]], [s[0] + 1, s[1]], [s[0], s[1] - 1], [s[0] - 1, s[1]]]
      .filter((d) => (d[0] || d[1]) && Math.max(Math.abs(d[0]), Math.abs(d[1])) <= 4 && !same(d, s));
    const others = [];
    this.shuffleArray(pool).forEach((d) => { if (others.length < 3 && !others.some((o) => same(o, d))) others.push(d); });
    const arrows = this.shuffleArray([s, ...others]);
    const slots = this.shuffleArray([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]);
    const letters = this.shuffleArray('ABCDEFGHJKLMNPRS'.split('')).slice(0, 8);
    const names = arrows.map((_, i) => [letters[2 * i], letters[2 * i + 1]]);
    const good = arrows.indexOf(s);
    const place = (d, c) => { const P = this._figVecOrigin(c[0], c[1], d); return [P, [P[0] + d[0], P[1] + d[1]]]; };
    let U0, U1, V0, V1, placed, clear = false;
    for (let k = 0; k < 80 && !clear; k++) {
      [U0, U1] = place(u, slots[4]);
      [V0, V1] = place(v, slots[5]);
      placed = arrows.map((d, i) => place(d, slots[i]));
      clear = this._figVecLabelsClear([[U0, U1, null, 'u'], [V0, V1, null, 'v'], ...placed.map(([P, Q], i) => [P, Q, names[i], null])]);
    }
    if (!clear) return this._x2G2sfig();
    const fig = this._figVecGrid(14, 9, (X, Y) => this._figVecArrow(X, Y, U0, U1, 'u', null, 'u')
      + this._figVecArrow(X, Y, V0, V1, 'v', null, 'v')
      + placed.map(([P, Q], i) => this._figVecArrow(X, Y, P, Q, names[i].join(''), names[i])).join(''),
    'Quadrillage portant les vecteurs u et v et quatre flèches nommées');
    const opt = (n) => `$${this._v2(n[0], n[1])}$`;
    return this._xa('keep', '2G2', 2, 'Somme de deux vecteurs sur un quadrillage',
      'Lire sur une figure un représentant de la somme de deux vecteurs',
      `${fig}Sur ce quadrillage, lequel de ces vecteurs est un représentant de $\\vec{u} + \\vec{v}$ ?`,
      opt(names[good]), names.filter((_, i) => i !== good).map(opt),
      'Mets les flèches bout à bout : $\\vec{u} + \\vec{v}$ correspond au déplacement de $\\vec{u}$ suivi de celui de $\\vec{v}$.',
      `La flèche de $\\vec{u}$ se déplace de ${this._vecDepl(u)}.`,
      `$\\vec{u}$ se déplace de ${this._vecDepl(u)} et $\\vec{v}$ de ${this._vecDepl(v)}. En enchaînant les deux déplacements, on se déplace au total de ${this._vecDepl(s)}. Seul ${opt(names[good])} effectue exactement ce déplacement : c'est un représentant de $\\vec{u} + \\vec{v}$.`
    );
  },
_x2G2klec() {
    const w = [this.randInt(-2, 2), this.randInt(-2, 2)];
    if (!w[0] && !w[1]) return this._x2G2klec();
    const s = this.randChoice([1, 2]);
    const t = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
    if (t === s) return this._x2G2klec();
    const u = [s * w[0], s * w[1]];
    const v = [t * w[0], t * w[1]];
    if (Math.max(...u.map(Math.abs), ...v.map(Math.abs)) > 4) return this._x2G2klec();
    const P = this._figVecOrigin(0, 0, u);
    const Q = this._figVecOrigin(1, 0, v);
    const fig = this._figVecGrid(9, 4, (X, Y) => this._figVecArrow(X, Y, P, [P[0] + u[0], P[1] + u[1]], 'u', null, 'u')
      + this._figVecArrow(X, Y, Q, [Q[0] + v[0], Q[1] + v[1]], 'v', null, 'v'), 'Quadrillage portant deux vecteurs u et v colinéaires');
    return this.makeExact('2G2', 2, 'Produit d\'un vecteur par un réel',
      'Lire sur une figure le coefficient de colinéarité',
      `${fig}Sur ce quadrillage, les vecteurs $\\vec{u}$ et $\\vec{v}$ sont colinéaires. Déterminer le réel $k$ tel que $\\vec{v} = k\\vec{u}$.`,
      this._xf(t, s),
      'Le signe de $k$ dépend du sens : $k > 0$ si $\\vec{u}$ et $\\vec{v}$ ont le même sens, $k < 0$ sinon. La valeur de $|k|$ se lit en comparant les longueurs des flèches.',
      `La flèche de $\\vec{u}$ se déplace de ${this._vecDepl(u)}.`,
      `$\\vec{u}$ se déplace de ${this._vecDepl(u)} et $\\vec{v}$ de ${this._vecDepl(v)}. Les deux flèches sont de ${t > 0 ? 'même sens, donc $k > 0$' : 'sens contraires, donc $k < 0$'} et le rapport des longueurs vaut $${this.frac(Math.abs(t), s)}$. Donc $k = ${this.frac(t, s)}$.`,
      { instruction: 'Saisir un entier ou une fraction, par exemple -3/2.' });
  },
_x2G2mil() {
    if (Math.random() < 0.5) {
      const [A, B] = this.shuffleArray(['A', 'B', 'E', 'F', 'P', 'Q']).slice(0, 2);
      const I = this.randChoice(['I', 'J', 'K', 'M']);
      const v = (a, b) => this._v2(a, b);
      const AI = v(A, I); const IB = v(I, B); const AB = v(A, B); const BI = v(B, I); const IA = v(I, A);
      const ZERO = '\\vec{0}';
      const vrai = this.randChoice([`${AI} = ${IB}`, `${AB} = 2${AI}`, `${AI} = \\frac{1}{2}${AB}`, `${IA} + ${IB} = ${ZERO}`]);
      const faux = [`${AI} = ${BI}`, `${IA} = ${IB}`, `${AB} = 2${BI}`, `${AB} = \\frac{1}{2}${AI}`, `${AI} + ${IB} = ${ZERO}`, `${AI} = 2${AB}`];
      return this._xa('keep', '2G2', 3, 'Caractérisation vectorielle du milieu',
        'Traduire le milieu d\'un segment par une égalité vectorielle',
        `$${I}$ est le milieu du segment $[${A}${B}]$. Quelle égalité vectorielle est vraie ?`,
        `$${vrai}$`, this.shuffleArray(faux).map((f) => `$${f}$`),
        'Le milieu d\'un segment le partage en deux vecteurs de même direction, de même sens et de même norme, mis bout à bout. Regarde bien l\'origine et l\'extrémité de chaque flèche.',
        `Teste chaque égalité en regardant le sens de chaque flèche et si sa longueur vaut $${A}${B}$ ou $\\frac{${A}${B}}{2}$.`,
        `$${I}$ est le milieu de $[${A}${B}]$ : $${AI} = ${IB}$, donc $${AB} = ${AI} + ${IB} = 2${AI}$, et $${IA} + ${IB} = ${ZERO}$ car $${IA}$ et $${IB}$ sont opposés. L'égalité vraie est $${vrai}$.`
      );
    }
    const A = [this.randInt(-7, 7), this.randInt(-7, 7)];
    const d = [this.randNonZero(-5, 5), this.randNonZero(-5, 5)];
    const I = [A[0] + d[0], A[1] + d[1]];
    const B = [I[0] + d[0], I[1] + d[1]];
    return this.makeExact('2G2', 3, 'Symétrique par égalité de vecteurs',
      'Utiliser la caractérisation vectorielle du milieu',
      `On donne $A(${A[0]} ; ${A[1]})$ et $I(${I[0]} ; ${I[1]})$. Déterminer les coordonnées du point $B$ tel que $I$ soit le milieu de $[AB]$.`,
      `(${B[0]};${B[1]})`,
      '$I$ est le milieu de $[AB]$ si et seulement si $\\overrightarrow{AI} = \\overrightarrow{IB}$.',
      `$\\overrightarrow{AI}\\begin{pmatrix} ${d[0]} \\\\ ${d[1]} \\end{pmatrix}$ : $\\overrightarrow{IB}$ a les mêmes coordonnées.`,
      `$\\overrightarrow{AI}\\begin{pmatrix} ${d[0]} \\\\ ${d[1]} \\end{pmatrix}$. Comme $\\overrightarrow{IB} = \\overrightarrow{AI}$ : $x_B = x_I + ${this.paren(d[0])} = ${B[0]}$ et $y_B = y_I + ${this.paren(d[1])} = ${B[1]}$, soit $B(${B[0]} ; ${B[1]})$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
  },
_x2G2paraD() {
    const A = [this.randInt(-6, 6), this.randInt(-6, 6)];
    const B = [A[0] + this.randNonZero(-5, 5), A[1] + this.randNonZero(-5, 5)];
    const C = [B[0] + this.randNonZero(-5, 5), B[1] + this.randNonZero(-5, 5)];
    const AB = [B[0] - A[0], B[1] - A[1]];
    if (AB[0] * (C[1] - A[1]) - AB[1] * (C[0] - A[0]) === 0) return this._x2G2paraD();
    const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
    return this.makeExact('2G2', 3, 'Quatrième sommet par égalité de vecteurs',
      'Caractériser un parallélogramme par une égalité vectorielle',
      `On donne les points non alignés $A(${A[0]} ; ${A[1]})$, $B(${B[0]} ; ${B[1]})$ et $C(${C[0]} ; ${C[1]})$. Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme.`,
      `(${D[0]};${D[1]})`,
      '$ABCD$ est un parallélogramme si et seulement si $\\overrightarrow{AB} = \\overrightarrow{DC}$ (attention à l\'ordre des lettres).',
      `$\\overrightarrow{AB}\\begin{pmatrix} ${AB[0]} \\\\ ${AB[1]} \\end{pmatrix}$ et $\\overrightarrow{DC}\\begin{pmatrix} ${C[0]} - x_D \\\\ ${C[1]} - y_D \\end{pmatrix}$.`,
      `$\\overrightarrow{AB} = \\overrightarrow{DC}$ donne $${C[0]} - x_D = ${AB[0]}$ et $${C[1]} - y_D = ${AB[1]}$, soit $x_D = ${D[0]}$ et $y_D = ${D[1]}$. Donc $D(${D[0]} ; ${D[1]})$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
  },
_x2G2decomp() {
    const L = this.randChoice(['ABCD', 'MNPQ', 'RSTU', 'KLMN']).split('');
    const nom = L.join('');
    const [A, B, C, D] = L;
    const v = (a, b) => this._v2(a, b);
    const [p, r] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]);
    const k = this.frac(p, r);
    const sideBC = Math.random() < 0.5;
    const fromA = Math.random() < 0.5;
    const X = sideBC ? B : D;
    const Y = C;
    const E = sideBC ? [r, p] : [p, r];
    const O = fromA ? [0, 0] : sideBC ? [0, r] : [r, 0];
    const OL = fromA ? A : sideBC ? D : B;
    const alpha = [E[0] - O[0], r];
    const beta = [E[1] - O[1], r];
    const AB = v(A, B);
    const AD = v(A, D);
    const term = (fr, vec, first) => {
      const n = fr[0] / this.gcd(Math.abs(fr[0]), fr[1]);
      const d = fr[1] / this.gcd(Math.abs(fr[0]), fr[1]);
      const c = d === 1 ? (Math.abs(n) === 1 ? '' : String(Math.abs(n))) : this.frac(Math.abs(n), d);
      const s = n < 0 ? (first ? '-' : ' - ') : first ? '' : ' + ';
      return `${s}${c}${vec}`;
    };
    const res = `${term(alpha, AB, true)}${term(beta, AD, false)}`;
    const first = sideBC ? v(A, B) : v(A, D);
    const second = sideBC ? `${k}${v(B, C)}` : `${k}${v(D, C)}`;
    const para = sideBC ? `${v(B, C)} = ${AD}` : `${v(D, C)} = ${AB}`;
    const sum = sideBC ? `${AB} + ${k}${AD}` : `${AD} + ${k}${AB}`;
    const via = fromA ? '' : `${v(OL, A)} + `;
    const opp = fromA ? '' : sideBC ? `-${AD} + ` : `-${AB} + `;
    return this.makeExact('2G2', 4, 'Décomposer un vecteur dans un parallélogramme',
      'Exprimer un vecteur à l\'aide de la relation de Chasles',
      `$${nom}$ est un parallélogramme et $E$ est le point du segment $[${X}${Y}]$ tel que $${v(X, 'E')} = ${k}${v(X, Y)}$. Déterminer les réels $\\alpha$ et $\\beta$ tels que $${v(OL, 'E')} = \\alpha${AB} + \\beta${AD}$.`,
      `(${this._xf(alpha[0], alpha[1])};${this._xf(beta[0], beta[1])})`,
      `Décompose $${v(OL, 'E')}$ avec la relation de Chasles en passant par les sommets, puis utilise $${para}$.`,
      `$${v(OL, 'E')} = ${via}${first} + ${v(X, 'E')}$.`,
      `D'après la relation de Chasles, $${v(OL, 'E')} = ${via}${first} + ${v(X, 'E')} = ${opp}${first} + ${second}$. Or $${para}$, donc $${v(OL, 'E')} = ${opp}${sum}$${fromA && sideBC ? '' : `, soit $${v(OL, 'E')} = ${res}$`}.`,
      { instruction: 'Saisir le couple sous la forme (α ; β), par exemple (1;1/2).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2G2': { 1: ['_x2G2B', '_x2G2rep', '_x2G2lec', '_x2G2chas'], 2: ['_x2G2det', '_x2G2norm', '_x2G2chas', '_x2G2para', '_x2G2klec', '_x2G2sfig'], 3: ['_x2G2k', '_x2G2mil', '_x2G2paraD'], 4: ['_x2G2al', '_x2G2decomp'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2G2() {
      const a = rnd(2, 6), b = rnd(1, 5), c = rnd(2, 6), d = rnd(1, 5);
      if (a * d === b * c) return this.erreur_2G2();
      return {
        type: 'relations', sujet: 'déterminant de deux vecteurs', intro: `On donne $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur déterminant $D$.`, fausse: 2, v: { D: a * d + b * c },
        lignes: [`$D = ${a} \\times ${d} - (-${b}) \\times ${c}$`, `$D = ${a * d} - ${b * c}$`, `$D = ${a * d - b * c}$`],
        pourquoi: `$-(-${b}) \\times ${c} = +${b * c}$ : les deux signes $-$ se compensent.`,
        correction: `$D = ${a * d} + ${b * c} = ${a * d + b * c}$. Il n'est pas nul : les vecteurs ne sont pas colinéaires.`,
        demande: 'Combien vaut $D$ ?', reponse: a * d + b * c, cible: 'D',
        indice: 'Calcule séparément $(-' + b + ') \\times ' + c + '$, puis soustrais.', indice2: 'Garde les parenthèses autour du nombre négatif jusqu\'au bout.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2G2"] = "73cef3";
