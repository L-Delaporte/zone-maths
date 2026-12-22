// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_CAL(tier) {
    const more = this._L23_more('L2CAL', tier);
    if (more) return more;
    const shape = () => {
      const a = this.randNonZero(-4, 4), b = this.randNonZero(-3, 3), c = this.randNonZero(-5, 5);
      if (Math.random() < 0.5) {
        return { str: this.poly([[a, 'x^2y'], [b, 'y^3'], [c, 'x']]), g: (x, y) => [2 * a * x * y + c, a * x * x + 3 * b * y * y],
          gs: `\\left(${this.poly([[2 * a, 'xy'], [c, '']])}, ${this.poly([[a, 'x^2'], [3 * b, 'y^2']])}\\right)` };
      }
      return { str: this.poly([[a, 'xy^2'], [b, 'x^3'], [c, 'y']]), g: (x, y) => [a * y * y + 3 * b * x * x, 2 * a * x * y + c],
        gs: `\\left(${this.poly([[a, 'y^2'], [3 * b, 'x^2']])}, ${this.poly([[2 * a, 'xy'], [c, '']])}\\right)` };
    };
    if (tier === 1) {
      const f = shape();
      const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
      const [gx, gy] = f.g(x0, y0);
      const A = (u, v) => `$\\nabla f(${x0}, ${y0}) = (${u}, ${v})$`;
      return this.makeMcq('L2-CAL', 1, 'Gradient d\'une fonction de deux variables',
        'Calculer les dérivées partielles',
        `Soit $f(x, y) = ${f.str}$. Calculer $\\nabla f(${x0}, ${y0})$.`,
        A(gx, gy),
        [A(gy, gx), A(-gx, gy), A(gx + 1, gy - 1), A(gx, -gy), A(gx + 2, gy)],
        '$\\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}\\right)$.',
        'Dérive par rapport à une variable en traitant l\'autre comme une constante.',
        `$\\nabla f(x, y) = ${f.gs}$, donc ${A(gx, gy)}.`
      );
    }
    const quad = () => {
      let a, b, c;
      do { a = this.randNonZero(-3, 3); b = this.randInt(-4, 4); c = this.randNonZero(-3, 3); } while (4 * a * c - b * b === 0);
      const x0 = this.randInt(-3, 3), y0 = this.randInt(-3, 3);
      const d = -(2 * a * x0 + b * y0), e = -(b * x0 + 2 * c * y0);
      return { a, b, c, d, e, x0, y0, str: this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2'], [d, 'x'], [e, 'y']]) };
    };
    if (tier === 2) {
      const Q = quad();
      const P = (x, y) => `$(${x}, ${y})$`;
      return this.makeMcq('L2-CAL', 2, 'Point critique d\'une fonction de deux variables',
        'Résoudre $\\nabla f = 0$',
        `Déterminer l'unique point critique de $f(x, y) = ${Q.str}$.`,
        P(Q.x0, Q.y0),
        [P(-Q.x0, -Q.y0), P(Q.y0, Q.x0), P(Q.x0, -Q.y0), P(-Q.x0, Q.y0), P(Q.x0 + 1, Q.y0)].filter((x) => x !== P(Q.x0, Q.y0)),
        'Un point critique annule les deux dérivées partielles.',
        `$\\frac{\\partial f}{\\partial x} = ${this.poly([[2 * Q.a, 'x'], [Q.b, 'y'], [Q.d, '']])}$ et $\\frac{\\partial f}{\\partial y} = ${this.poly([[Q.b, 'x'], [2 * Q.c, 'y'], [Q.e, '']])}$.`,
        `Le système $${this.poly([[2 * Q.a, 'x'], [Q.b, 'y'], [Q.d, '']])} = 0$, $${this.poly([[Q.b, 'x'], [2 * Q.c, 'y'], [Q.e, '']])} = 0$ a pour déterminant $${4 * Q.a * Q.c - Q.b * Q.b} \\neq 0$ et pour unique solution ${P(Q.x0, Q.y0)}.`
      );
    }
    if (tier === 3) {
      const Q = quad();
      const D = 4 * Q.a * Q.c - Q.b * Q.b;
      const kind = D > 0 ? (Q.a > 0 ? 'min' : 'max') : 'selle';
      const S = { min: 'Un minimum local', max: 'Un maximum local', selle: 'Un point selle (col)', nc: 'On ne peut pas conclure' };
      return this.makeMcq('L2-CAL', 3, 'Nature d\'un point critique',
        'Utiliser la matrice hessienne (notations de Monge)',
        `La fonction $f(x, y) = ${Q.str}$ admet un unique point critique $(${Q.x0}, ${Q.y0})$. Quelle est sa nature ?`,
        S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
        `Hessienne : $H = ${this._L2_pm([[2 * Q.a, Q.b], [Q.b, 2 * Q.c]])}$.`,
        '$rt - s^2 > 0$ : extremum (minimum si $r > 0$) ; $rt - s^2 < 0$ : point selle.',
        `$r = ${2 * Q.a}$, $s = ${Q.b}$, $t = ${2 * Q.c}$ : $rt - s^2 = ${D} ${D > 0 ? `> 0$ et $r ${Q.a > 0 ? '> 0' : '< 0'}$ : ${kind === 'min' ? 'minimum' : 'maximum'} local` : '< 0$ : point selle'}.`
      );
    }
    const f = shape();
    const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
    const [gx, gy] = f.g(x0, y0);
    const [p0, q0, r] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [1, 0, 1], [0, 1, 1]]);
    const p = p0 * this.randChoice([1, -1]), q = q0 * this.randChoice([1, -1]);
    const num = gx * p + gy * q;
    const ans = this.frac(num, r);
    const u = r === 1 ? `(${p}, ${q})` : `\\left(${this.frac(p, r)}, ${this.frac(q, r)}\\right)`;
    return this.makeMcq('L2-CAL', 4, 'Dérivée directionnelle',
      'Utiliser $D_u f(a) = \\langle \\nabla f(a), u \\rangle$',
      `Soit $f(x, y) = ${f.str}$ et le vecteur unitaire $u = ${u}$. Calculer la dérivée de $f$ en $(${x0}, ${y0})$ dans la direction $u$.`,
      `$D_u f(${x0}, ${y0}) = ${ans}$`,
      [this.frac(gx + gy, 1), this.frac(num, 1), this.frac(gx * q + gy * p, r), this.frac(num, r * r), this.frac(-num, r)].map((x) => `$D_u f(${x0}, ${y0}) = ${x}$`),
      '$f$ est de classe $\\mathcal{C}^1$ : $D_u f(a) = \\nabla f(a) \\cdot u$.',
      `$\\nabla f(${x0}, ${y0}) = (${gx}, ${gy})$.`,
      `$D_u f(${x0}, ${y0}) = ${[[gx, p], [gy, q]].filter(([g, c]) => g !== 0 && c !== 0).map(([g, c]) => `${this.paren(g)} \\times ${this.paren(this.frac(c, r))}`).join(' + ').replace(/(.+)/, '$1 = ')}${ans}$.`
    );
  },
_L2CAL_fams(tier) {
    return {
      1: [this._L2CAL_jac, this._L2CAL_dxy],
      2: [this._L2CAL_chain, this._L2CAL_jacdet],
      3: [this._L2CAL_hess, this._L2CAL_tangent, this._L2CAL_levelSlope],
      4: [this._L2CAL_minVal, this._L2CAL_lagrange]
    }[tier];
  },
_L2CAL_jac() {
    const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3), d = this.randInt(-4, 4);
    const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
    const J = [[2 * a * x0 * y0, a * x0 * x0], [b, 2 * c * y0]];
    const F1 = this.poly([[a, 'x^2y'], [d, '']]), F2 = this.poly([[b, 'x'], [c, 'y^2']]);
    const T = (v) => `$(a ; b ; c ; d) = ${this._L23_tup(v)}$`;
    return this._L23_mcq('L2-CAL', 1, 'Matrice jacobienne',
      'Écrire la matrice jacobienne d\'une fonction de $\\mathbb{R}^2$ dans $\\mathbb{R}^2$',
      `Soit $F(x, y) = (${F1}, ${F2})$. On note $J_F(${x0}, ${y0}) = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ sa matrice jacobienne en $(${x0}, ${y0})$. Donner $(a ; b ; c ; d)$.`,
      T(J.flat()),
      [T([J[0][0], J[1][0], J[0][1], J[1][1]]), T([J[0][1], J[0][0], J[1][1], J[1][0]]), T([a * x0 * x0 * y0 + d, 0, b * x0, c * y0 * y0]), T(J.flat().map((x) => -x))].filter((x) => x !== T(J.flat())),
      'La ligne $i$ de la jacobienne contient les dérivées partielles de la $i$-ème composante.',
      '$J_F = \\begin{pmatrix} \\partial_x F_1 & \\partial_y F_1 \\\\ \\partial_x F_2 & \\partial_y F_2 \\end{pmatrix}$.',
      `$\\partial_x F_1 = ${this.coefStr(2 * a, 'xy')}$, $\\partial_y F_1 = ${this.coefStr(a, 'x^2')}$, $\\partial_x F_2 = ${b}$, $\\partial_y F_2 = ${this.coefStr(2 * c, 'y')}$. En $(${x0}, ${y0})$ : $J_F = ${this._L2_pm(J)}$.`,
      `(${J.flat().join(';')})`, 'Saisir (a;b;c;d).'
    );
  },
_L2CAL_dxy() {
    const a = this.randNonZero(-4, 4), b = this.randNonZero(-3, 3), c = this.randInt(-5, 5);
    const p = this.randInt(1, 3), q = this.randInt(1, 2);
    const x0 = this.randNonZero(-2, 2), y0 = this.randNonZero(-2, 2);
    const mono = (e1, e2) => `${e1 ? (e1 === 1 ? 'x' : `x^${e1}`) : ''}${e2 ? (e2 === 1 ? 'y' : `y^${e2}`) : ''}`;
    const f = this.poly([[a, mono(p, q)], [b, 'x^2'], [c, 'y']]);
    const ans = a * p * q * x0 ** (p - 1) * y0 ** (q - 1);
    return this.makeMcq('L2-CAL', 1, 'Dérivée partielle croisée',
      'Calculer une dérivée partielle d\'ordre 2',
      `Soit $f(x, y) = ${f}$. Calculer $\\frac{\\partial^2 f}{\\partial x \\partial y}(${x0}, ${y0})$.`,
      `$\\frac{\\partial^2 f}{\\partial x \\partial y}(${x0}, ${y0}) = ${ans}$`,
      [a * p * x0 ** (p - 1) * y0 ** q, a * q * x0 ** p * y0 ** (q - 1), ans + 2 * b, -ans].map((x) => `$\\frac{\\partial^2 f}{\\partial x \\partial y}(${x0}, ${y0}) = ${x}$`),
      'Dérive d\'abord par rapport à $y$, puis le résultat par rapport à $x$ (Schwarz : l\'ordre est indifférent).',
      'Les termes qui ne dépendent que d\'une seule variable disparaissent dans la dérivée croisée.',
      `$\\frac{\\partial f}{\\partial y} = ${this.poly([[a * q, mono(p, q - 1)], [c, '']])}$, puis $\\frac{\\partial^2 f}{\\partial x \\partial y} = ${this.poly([[a * p * q, mono(p - 1, q - 1)]])}$, qui vaut $${ans}$ en $(${x0}, ${y0})$.`
    );
  },
_L2CAL_chain() {
    const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3);
    const f = this.poly([[a, 'x^2'], [b, 'xy']]);
    const al = this.randNonZero(-3, 3), be = this.randInt(-3, 3), ga = this.randNonZero(-2, 2), de = this.randInt(-3, 3);
    const t0 = this.randInt(-2, 2);
    const X = al * t0 + be, Y = ga * t0 * t0 + de, Xp = al, Yp = 2 * ga * t0;
    const fx = 2 * a * X + b * Y, fy = b * X;
    const ans = fx * Xp + fy * Yp;
    return this.makeMcq('L2-CAL', 2, 'Dérivée d\'une fonction composée',
      'Appliquer la règle de la chaîne $g\'(t) = \\partial_x f \\, x\'(t) + \\partial_y f \\, y\'(t)$',
      `Soit $f(x, y) = ${f}$ et $g(t) = f(x(t), y(t))$ avec $x(t) = ${this.poly([[al, 't'], [be, '']])}$ et $y(t) = ${this.poly([[ga, 't^2'], [de, '']])}$. Calculer $g'(${t0})$.`,
      `$g'(${t0}) = ${ans}$`,
      [fx + fy, fx * Xp, fy * Yp + fx, -ans, fx * Yp + fy * Xp].map((x) => `$g'(${t0}) = ${x}$`),
      'Règle de la chaîne : $g\'(t) = \\frac{\\partial f}{\\partial x}(x(t), y(t)) \\, x\'(t) + \\frac{\\partial f}{\\partial y}(x(t), y(t)) \\, y\'(t)$.',
      `Calcule d'abord le point $(x(${t0}), y(${t0}))$ et les dérivées $x'(${t0})$, $y'(${t0})$.`,
      `$(x(${t0}), y(${t0})) = (${X}, ${Y})$, $x'(${t0}) = ${Xp}$, $y'(${t0}) = ${Yp}$. $\\partial_x f = ${this.poly([[2 * a, 'x'], [b, 'y']])}$ vaut $${fx}$ et $\\partial_y f = ${this.coefStr(b, 'x')}$ vaut $${fy}$. Donc $g'(${t0}) = ${[[fx, Xp], [fy, Yp]].filter(([u, w]) => u !== 0 && w !== 0).map(([u, w]) => `${this.paren(u)} \\times ${this.paren(w)}`).join(' + ').replace(/(.+)/, '$1 = ')}${ans}$.`
    );
  },
_L2CAL_jacdet() {
    const kind = this.randChoice(['sq', 'prod', 'mix']);
    const u0 = this.randNonZero(-3, 3), v0 = this.randNonZero(-3, 3);
    let phi, J;
    if (kind === 'sq') { phi = '(u^2 - v^2, 2uv)'; J = [[2 * u0, -2 * v0], [2 * v0, 2 * u0]]; }
    else if (kind === 'prod') { phi = '(u + v, uv)'; J = [[1, 1], [v0, u0]]; }
    else { const k = this.randNonZero(-3, 3); phi = `(${this.poly([[1, 'u'], [k, 'v^2']])}, ${this.poly([[1, 'u^2'], [1, 'v']])})`; J = [[1, 2 * k * v0], [2 * u0, 1]]; }
    const ans = J[0][0] * J[1][1] - J[0][1] * J[1][0];
    return this.makeMcq('L2-CAL', 2, 'Jacobien d\'un changement de variables',
      'Calculer un déterminant jacobien',
      `Soit $\\varphi(u, v) = ${phi}$. Calculer le jacobien $\\det J_\\varphi(${u0}, ${v0})$.`,
      `$\\det J_\\varphi(${u0}, ${v0}) = ${ans}$`,
      [J[0][0] * J[1][1] + J[0][1] * J[1][0], -ans, J[0][0] + J[1][1], ans + 1].map((x) => `$\\det J_\\varphi(${u0}, ${v0}) = ${x}$`),
      'La matrice jacobienne a pour lignes les gradients des deux composantes de $\\varphi$.',
      'Calcule les quatre dérivées partielles en $(u, v)$, puis évalue au point avant de calculer le déterminant.',
      `$J_\\varphi(${u0}, ${v0}) = ${this._L2_pm(J)}$, donc $\\det J_\\varphi(${u0}, ${v0}) = ${this.paren(J[0][0])} \\times ${this.paren(J[1][1])} - ${this.paren(J[0][1])} \\times ${this.paren(J[1][0])} = ${ans}$.`
    );
  },
_L2CAL_hess() {
    const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3);
    const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
    const f = this.poly([[a, 'x^3'], [b, 'x^2y'], [c, 'y^3']]);
    const r = 6 * a * x0 + 2 * b * y0, s = 2 * b * x0, t = 6 * c * y0;
    const T = (v) => `$(r ; s ; t) = ${this._L23_tup(v)}$`;
    return this._L23_mcq('L2-CAL', 3, 'Hessienne en un point',
      'Calculer les dérivées secondes (notations de Monge)',
      `Soit $f(x, y) = ${f}$. Calculer, au point $(${x0}, ${y0})$, $r = \\frac{\\partial^2 f}{\\partial x^2}$, $s = \\frac{\\partial^2 f}{\\partial x \\partial y}$ et $t = \\frac{\\partial^2 f}{\\partial y^2}$. Donner $(r ; s ; t)$.`,
      T([r, s, t]),
      [T([t, s, r]), T([3 * a * x0 * x0 + 2 * b * x0 * y0, b * x0 * x0, 3 * c * y0 * y0]), T([r, 2 * s, t]), T([-r, -s, -t])].filter((x) => x !== T([r, s, t])),
      'Calcule d\'abord le gradient, puis dérive chacune de ses composantes.',
      'La hessienne $\\begin{pmatrix} r & s \\\\ s & t \\end{pmatrix}$ est symétrique (théorème de Schwarz).',
      `$\\partial_x f = ${this.poly([[3 * a, 'x^2'], [2 * b, 'xy']])}$, $\\partial_y f = ${this.poly([[b, 'x^2'], [3 * c, 'y^2']])}$. Donc $r = ${this.poly([[6 * a, 'x'], [2 * b, 'y']])}$, $s = ${this.coefStr(2 * b, 'x')}$, $t = ${this.coefStr(6 * c, 'y')}$ ; en $(${x0}, ${y0})$ : $(r ; s ; t) = ${this._L23_tup([r, s, t])}$.`,
      `(${r};${s};${t})`, 'Saisir (r;s;t).'
    );
  },
_L2CAL_tangent() {
    const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randInt(-4, 4);
    const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
    const f = this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']]);
    const z0 = a * x0 * x0 + b * x0 * y0 + c * y0 * y0;
    const fx = 2 * a * x0 + b * y0, fy = b * x0 + 2 * c * y0;
    const g = z0 - fx * x0 - fy * y0;
    const T = (v) => `$(\\alpha ; \\beta ; \\gamma) = ${this._L23_tup(v)}$`;
    return this._L23_mcq('L2-CAL', 3, 'Plan tangent à une surface',
      'Écrire l\'équation du plan tangent $z = f(a) + \\nabla f(a) \\cdot (X - a)$',
      `Soit la surface $\\Sigma : z = ${f}$. Son plan tangent au point d'abscisses $(${x0}, ${y0})$ a pour équation $z = \\alpha x + \\beta y + \\gamma$. Donner $(\\alpha ; \\beta ; \\gamma)$.`,
      T([fx, fy, g]),
      [T([fx, fy, z0]), T([fy, fx, g]), T([fx, fy, -g]), T([2 * a, 2 * c, g])].filter((x) => x !== T([fx, fy, g])),
      'Plan tangent au graphe de $f$ en $(x_0, y_0)$ : $z = f(x_0, y_0) + \\partial_x f(x_0, y_0)(x - x_0) + \\partial_y f(x_0, y_0)(y - y_0)$.',
      `Calcule $f(${x0}, ${y0})$ et les deux dérivées partielles en ce point, puis développe.`,
      `$f(${x0}, ${y0}) = ${z0}$, $\\partial_x f = ${this.poly([[2 * a, 'x'], [b, 'y']])}$ vaut $${fx}$, $\\partial_y f = ${this.poly([[b, 'x'], [2 * c, 'y']])}$ vaut $${fy}$. Le plan tangent est $z = ${this.poly([[fx, 'x'], [fy, 'y'], [g, '']])}$.`,
      `(${fx};${fy};${g})`, 'Saisir (α;β;γ).'
    );
  },
_L2CAL_levelSlope() {
    let a, b, c, x0, y0, fx, fy;
    do {
      a = this.randNonZero(-3, 3); b = this.randInt(-3, 3); c = this.randNonZero(-3, 3);
      x0 = this.randNonZero(-3, 3); y0 = this.randNonZero(-3, 3);
      fx = 2 * a * x0 + b * y0; fy = b * x0 + 2 * c * y0;
    } while (fx === 0 || fy === 0);
    const f = this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']]);
    const ans = this.frac(-fx, fy);
    const M = (s) => `$m = ${s}$`;
    const shift = (v, k) => `(${v} ${k < 0 ? '+' : '-'} ${Math.abs(k)})`;
    return this.makeMcq('L2-CAL', 3, 'Tangente à une ligne de niveau',
      'Utiliser l\'orthogonalité du gradient et de la ligne de niveau',
      `Soit $f(x, y) = ${f}$. Déterminer la pente $m$ de la tangente au point $(${x0}, ${y0})$ à la ligne de niveau de $f$ passant par ce point.`,
      M(ans),
      [this.frac(fx, fy), this.frac(fy, fx), this.frac(-fy, fx), String(-fx), String(fy)].map(M),
      'En un point où $\\nabla f \\neq 0$, la tangente à la ligne de niveau est orthogonale au gradient.',
      `Ici $\\nabla f(${x0}, ${y0}) = (${fx}, ${fy})$ : écris l'équation de la droite passant par le point et orthogonale à ce vecteur.`,
      `$\\partial_x f = ${this.poly([[2 * a, 'x'], [b, 'y']])}$ vaut $${fx}$ et $\\partial_y f = ${this.poly([[b, 'x'], [2 * c, 'y']])}$ vaut $${fy}$. La tangente a pour équation $${fx === 1 ? '' : fx === -1 ? '-' : fx}${shift('x', x0)} ${fy < 0 ? '-' : '+'} ${Math.abs(fy) === 1 ? '' : Math.abs(fy)}${shift('y', y0)} = 0$, donc sa pente est $m = -\\frac{\\partial_x f}{\\partial_y f} = ${ans}$.`
    );
  },
_L2CAL_minVal() {
    const a = this.randInt(1, 3), b = this.randInt(-3, 3), k = this.randChoice([1, 1, -1]);
    const f = this.poly([[1, 'x^3'], [-3 * a * a, 'x'], [k, 'y^2'], [-2 * b * k, 'y']]);
    const isMin = k === 1;
    const xs = isMin ? a : -a;
    const val = xs ** 3 - 3 * a * a * xs + k * (b * b - 2 * b * b);
    const lab = isMin ? 'minimum' : 'maximum';
    return this.makeMcq('L2-CAL', 4, 'Valeur d\'un extremum local',
      'Déterminer les points critiques puis leur nature par la hessienne',
      `La fonction $f(x, y) = ${f}$ admet deux points critiques, dont un seul est un extremum local (un ${lab}). Calculer la valeur de ce ${lab} local.`,
      `$\\text{${lab}} = ${val}$`,
      [-(xs ** 3) + 3 * a * a * xs + k * (b * b - 2 * b * b), val - k * b * b, -val, xs ** 3 - 3 * a * a * xs].filter((x) => x !== val).map((x) => `$\\text{${lab}} = ${x}$`),
      'Résous $\\nabla f = 0$ : les deux équations sont découplées.',
      'Au point critique, calcule $r t - s^2$ : extremum si $rt - s^2 > 0$, point selle si $rt - s^2 < 0$.',
      `$\\partial_x f = 3x^2 - ${3 * a * a} = 0$ donne $x = \\pm ${a}$, et $\\partial_y f = ${this.poly([[2 * k, 'y'], [-2 * b * k, '']])} = 0$ donne $y = ${b}$. Hessienne : $r = 6x$, $s = 0$, $t = ${2 * k}$. En $(${xs}, ${b})$ : $rt - s^2 = ${6 * xs * 2 * k} > 0$ et $r ${isMin ? '> 0' : '< 0'}$ : ${lab} local ; l'autre point est un point selle. Valeur : $f(${xs}, ${b}) = ${val}$.`
    );
  },
_L2CAL_lagrange() {
    let a, b, c;
    do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); c = this.randNonZero(-6, 6); } while (this.gcd(this.gcd(a, b), c) !== 1);
    const n2 = a * a + b * b;
    const ans = this.frac(c * c, n2);
    return this.makeMcq('L2-CAL', 4, 'Extremum sous contrainte (multiplicateur de Lagrange)',
      'Utiliser la condition $\\nabla f = \\lambda \\nabla g$',
      `Déterminer le minimum de $f(x, y) = x^2 + y^2$ sous la contrainte $${this.poly([[a, 'x'], [b, 'y']])} = ${c}$.`,
      `$\\min = ${ans}$`,
      [this.frac(Math.abs(c), n2), this.frac(c * c, a * a + b * b + 2 * a * b || 1), this.frac(c * c, Math.abs(a) + Math.abs(b)), this.frac(c * c, 2 * n2)].map((x) => `$\\min = ${x}$`),
      'Lagrange : en un extremum lié, $\\nabla f = \\lambda \\nabla g$ avec $g(x, y)$ le membre de gauche de la contrainte.',
      `Ici $(2x, 2y) = \\lambda (${a}, ${b})$ : le point est colinéaire au vecteur normal de la droite.`,
      `$(x, y) = \\frac{\\lambda}{2}(${a}, ${b})$ ; la contrainte donne $\\frac{\\lambda}{2} \\times ${n2} = ${c}$, donc $(x, y) = \\left(${this.frac(a * c, n2)}, ${this.frac(b * c, n2)}\\right)$ et $x^2 + y^2 = ${ans}$. Le minimum existe car $x^2 + y^2 \\to +\\infty$ quand on s'éloigne sur la droite ; il est atteint en l'unique point vérifiant la condition, et c'est le carré de la distance de l'origine à la droite.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-15': ['L2-CAL']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-15"] = "f181bc";
