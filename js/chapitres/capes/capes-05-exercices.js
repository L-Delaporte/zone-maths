// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_vec(v) {
    return `(${v.join(' ; ')})`;
  },
_cp_vecQ(num, den) {
    return `(${num.map((x) => this._cp_q(x, den)).join(';')})`;
  },
_cp_vecTex(num, den) {
    return `\\left(${num.map((x) => this.frac(x, den)).join(' ; ')}\\right)`;
  },
gen_capes_05(t) {
    if (this._cp_static()) return null;
    const C = 'capes-05';
    const rv = (z) => { let v; do { v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (z ? false : v.every((x) => x === 0)); return v; };
    const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    if (t === 1 && this.randInt(0, 1)) {
      const nx = this.randInt(1, 5);
      const ny = this.randInt(1, 5);
      const ps = this.randInt(-nx * ny, nx * ny);
      const al = this.randNonZero(-3, 3);
      const be = this.randNonZero(-3, 3);
      const cr = 2 * al * be * ps;
      const val = al * al * nx * nx + cr + be * be * ny * ny;
      return this.makeExact(C, 1, 'Développement d\'une norme au carré',
        'Développer un carré scalaire par bilinéarité et symétrie',
        `Dans un espace préhilbertien réel, on a $\\|x\\| = ${nx}$, $\\|y\\| = ${ny}$ et $\\langle x, y\\rangle = ${ps}$. Calculer $\\|${this.poly([[al, 'x'], [be, 'y']])}\\|^2$.`,
        String(val),
        'Développe $\\langle \\alpha x + \\beta y, \\alpha x + \\beta y\\rangle$ à l\'aide de la bilinéarité et de la symétrie du produit scalaire.',
        `Le terme croisé vaut $2 \\times ${this.paren(al)} \\times ${this.paren(be)} \\times \\langle x, y\\rangle = ${cr}$.`,
        `Par bilinéarité et symétrie, $\\|\\alpha x + \\beta y\\|^2 = \\alpha^2\\|x\\|^2 + 2\\alpha\\beta\\langle x, y\\rangle + \\beta^2\\|y\\|^2$. Ici : $${this.paren(al)}^2 \\times ${nx * nx} + ${this.paren(cr)} + ${this.paren(be)}^2 \\times ${ny * ny} = ${val}$.`);
    }
    if (t === 3 && this.randInt(0, 1)) {
      const e1 = rv();
      let e2;
      do { e2 = rv(); } while (dot(e1, e2) !== 0);
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      let w;
      do { w = rv(); } while (dot(w, n) === 0 || (dot(w, e1) === 0 && dot(w, e2) === 0));
      const E1 = dot(e1, e1); const E2 = dot(e2, e2); const W = dot(w, w);
      const w1 = dot(w, e1); const w2 = dot(w, e2);
      const dn = W * E1 * E2 - w1 * w1 * E2 - w2 * w2 * E1;
      const dd = E1 * E2;
      return this.makeExact(C, 3, 'Distance à un plan de base orthogonale',
        'Calculer une distance par projection sur une base orthogonale',
        `Dans $\\mathbb{R}^3$ euclidien canonique, soit $P = \\mathrm{Vect}(e_1, e_2)$ avec $e_1 = ${this._cp_vec(e1)}$ et $e_2 = ${this._cp_vec(e2)}$, vecteurs orthogonaux. Calculer $d(w, P)^2$ pour $w = ${this._cp_vec(w)}$.`,
        this._cp_q(dn, dd),
        'La famille $(e_1, e_2)$ étant orthogonale, $\\|p_P(w)\\|^2 = \\frac{\\langle w, e_1\\rangle^2}{\\|e_1\\|^2} + \\frac{\\langle w, e_2\\rangle^2}{\\|e_2\\|^2}$, et le théorème de Pythagore donne $d(w, P)^2 = \\|w\\|^2 - \\|p_P(w)\\|^2$.',
        `Commence par $\\langle w, e_1\\rangle = ${w1}$ et $\\|e_1\\|^2 = ${E1}$.`,
        `$\\langle w, e_1\\rangle = ${w1}$, $\\|e_1\\|^2 = ${E1}$, $\\langle w, e_2\\rangle = ${w2}$, $\\|e_2\\|^2 = ${E2}$ et $\\|w\\|^2 = ${W}$. Donc $\\|p_P(w)\\|^2 = ${[[w1, E1], [w2, E2]].filter((u) => u[0] !== 0).map((u) => this.frac(u[0] * u[0], u[1])).join(' + ')}$ et, par Pythagore, $d(w, P)^2 = ${W} - \\|p_P(w)\\|^2 = ${this.frac(dn, dd)}$.`);
    }
    if (t === 1 || t === 3) {
      const u = rv(); let v = rv();
      while (dot(u, v) === 0 || u.every((x, i) => x * v[0] === v[i] * u[0]) && u.join() === v.join()) v = rv();
      const uv = dot(u, v); const vv = dot(v, v);
      if (t === 1) {
        return this.makeExact(C, 1, 'Projection orthogonale sur une droite',
          'Calculer un projeté orthogonal sur une droite vectorielle',
          `Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, déterminer le projeté orthogonal $p(u)$ de $u = ${this._cp_vec(u)}$ sur la droite $\\mathbb{R}v$, où $v = ${this._cp_vec(v)}$.`,
          this._cp_vecQ(v.map((x) => x * uv), vv),
          '$p(u) = \\frac{\\langle u, v\\rangle}{\\|v\\|^2}v$.',
          `$\\langle u, v\\rangle = ${uv}$ et $\\|v\\|^2 = ${vv}$.`,
          `$p(u) = \\frac{\\langle u, v\\rangle}{\\|v\\|^2}v = ${this.frac(uv, vv)}\\,${this._cp_vec(v)} = ${this._cp_vecTex(v.map((x) => x * uv), vv)}$. On vérifie que $u - p(u)$ est orthogonal à $v$.`,
          { instruction: 'Saisir le triplet de coordonnées, par exemple (1;-2/3;0).' });
      }
      return this.makeExact(C, 3, 'Distance à un hyperplan',
        'Calculer une distance à l\'aide d\'un vecteur normal',
        `Dans $\\mathbb{R}^3$ euclidien canonique, soit $H = \\{x \\in \\mathbb{R}^3 \\mid \\langle x, v \\rangle = 0\\}$ avec $v = ${this._cp_vec(v)}$. Calculer $d(u, H)^2$ pour $u = ${this._cp_vec(u)}$.`,
        this._cp_q(uv * uv, vv),
        '$d(u, H)$ est la norme de la projection de $u$ sur $H^\\perp = \\mathbb{R}v$.',
        `$d(u, H) = \\frac{|\\langle u, v\\rangle|}{\\|v\\|}$ avec $\\langle u, v\\rangle = ${uv}$.`,
        `$H^\\perp = \\mathbb{R}v$, donc $d(u, H) = \\|p_{\\mathbb{R}v}(u)\\| = \\frac{|\\langle u, v\\rangle|}{\\|v\\|}$ et $d(u, H)^2 = \\frac{${this.paren(uv)}^2}{${vv}} = ${this.frac(uv * uv, vv)}$.`);
    }
    if (t === 2 && this.randInt(0, 1)) {
      let a; let b; let c;
      do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); c = this.randNonZero(-3, 3); } while (a + 2 * b === 0);
      const A6 = 2 * a * c + 3 * b * c;
      const f = this.poly([[a, 't'], [b, '']]);
      const gc = this.poly([[c, 't']]);
      const u2 = a + 2 * b;
      const coM = this.frac(Math.abs(u2), 2);
      const mTerm = coM === '1' ? 'm' : `${coM}\\,m`;
      const lin = A6 === 0 ? `${u2 < 0 ? '-' : ''}${mTerm}` : `${this.frac(A6, 6)} ${u2 < 0 ? '-' : '+'} ${mTerm}`;
      return this.makeExact(C, 2, 'Orthogonalité de deux fonctions affines',
        'Traduire l\'orthogonalité par une équation',
        `Dans $\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$, on pose $f(t) = ${f}$ et $g(t) = ${gc} + m$. Déterminer le réel $m$ pour lequel $f$ et $g$ sont orthogonales.`,
        this._cp_q(-A6, 3 * (a + 2 * b)),
        'Développe $f(t)g(t)$ puis intègre terme à terme : $\\langle f, g\\rangle$ est une expression affine en $m$.',
        `On trouve $\\langle f, g\\rangle = ${lin}$.`,
        `En développant le produit $(${f})(${gc} + m)$ puis en utilisant $\\int_0^1 t^2\\,dt = \\frac{1}{3}$, $\\int_0^1 t\\,dt = \\frac{1}{2}$ et $\\int_0^1 dt = 1$, on obtient $\\langle f, g\\rangle = ${lin}$. Cette quantité est nulle si et seulement si $m = ${this.frac(-A6, 3 * u2)}$.`);
    }
    if (t === 2) {
      const v1 = rv(); let v2 = rv();
      while (v1[0] * v2[1] === v1[1] * v2[0] && v1[1] * v2[2] === v1[2] * v2[1] && v1[0] * v2[2] === v1[2] * v2[0]) v2 = rv();
      while (dot(v2, v1) === 0) v2 = v2.map((x, i) => x + v1[i]);
      const a = dot(v2, v1); const n = dot(v1, v1);
      const w = v2.map((x, i) => x * n - a * v1[i]);
      return this.makeExact(C, 2, 'Procédé de Gram-Schmidt',
        'Orthogonaliser une famille libre',
        `Dans $\\mathbb{R}^3$ euclidien canonique, on orthogonalise la famille $(v_1, v_2)$ avec $v_1 = ${this._cp_vec(v1)}$ et $v_2 = ${this._cp_vec(v2)}$ : $w_2 = v_2 - \\frac{\\langle v_2, v_1\\rangle}{\\|v_1\\|^2}v_1$. Déterminer $w_2$.`,
        this._cp_vecQ(w, n),
        '$w_2$ est $v_2$ moins son projeté orthogonal sur $\\mathbb{R}v_1$.',
        `$\\langle v_2, v_1\\rangle = ${a}$ et $\\|v_1\\|^2 = ${n}$.`,
        `$w_2 = ${this._cp_vec(v2)} ${a > 0 ? '-' : '+'} ${this.frac(Math.abs(a), n)}\\,${this._cp_vec(v1)} = ${this._cp_vecTex(w, n)}$. Contrôle : $\\langle w_2, v_1\\rangle = 0$.`,
        { instruction: 'Saisir le triplet de coordonnées, par exemple (1;-2/3;0).' });
    }
    if (this.randInt(0, 1)) {
      const k2 = this.randInt(2, 8);
      const c2 = this.randNonZero(-3, 3);
      const cf = c2 === 1 ? '' : c2 === -1 ? '-' : c2;
      const ad2 = (k2 + 1) * (k2 + 2);
      const an2 = 6 * k2 * c2;
      const bn2 = (2 - 2 * k2) * c2;
      const mn = c2 * c2 * ((k2 + 1) * (k2 + 1) * (k2 + 2) * (k2 + 2) - 6 * k2 * (2 * k2 + 1) * (k2 + 1) - (2 - 2 * k2) * (2 * k2 + 1) * (k2 + 2));
      const md = (2 * k2 + 1) * (k2 + 1) * (k2 + 1) * (k2 + 2) * (k2 + 2);
      return this.makeExact(C, 4, 'Minimum d\'une intégrale par projection orthogonale',
        'Exprimer un minimum comme le carré d\'une distance à un sous-espace',
        `Dans $\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$, déterminer $\\displaystyle \\min_{(a, b) \\in \\mathbb{R}^2} \\int_0^1 \\left(${cf}t^{${k2}} - at - b\\right)^2 dt$.`,
        this._cp_q(mn, md),
        'Ce minimum est $\\|f - p\\|^2$, où $p$ est la projection orthogonale de $f$ sur le sous-espace des fonctions affines : écris les équations normales $\\langle f - p, 1\\rangle = \\langle f - p, t\\rangle = 0$.',
        `Comme $f - p$ est orthogonal à $p$, on a $\\|f - p\\|^2 = \\|f\\|^2 - \\langle f, p\\rangle$, avec $\\|f\\|^2 = ${this.frac(c2 * c2, 2 * k2 + 1)}$.`,
        `Ici $f(t) = ${cf}t^{${k2}}$. Les équations normales $\\frac{a}{2} + b = ${this.frac(c2, k2 + 1)}$ et $\\frac{a}{3} + \\frac{b}{2} = ${this.frac(c2, k2 + 2)}$ donnent $a = ${this.frac(an2, ad2)}$ et $b = ${this.frac(bn2, ad2)}$. Comme $f - p$ est orthogonal à $p$ : $\\|f - p\\|^2 = \\|f\\|^2 - a\\langle f, t\\rangle - b\\langle f, 1\\rangle$, avec $\\|f\\|^2 = ${this.frac(c2 * c2, 2 * k2 + 1)}$, $\\langle f, t\\rangle = ${this.frac(c2, k2 + 2)}$ et $\\langle f, 1\\rangle = ${this.frac(c2, k2 + 1)}$. On obtient $${this.frac(mn, md)}$.`);
    }
    const k = this.randInt(2, 10); const c = this.randNonZero(-9, 9);
    const an = 6 * k * c; const ad = (k + 1) * (k + 2);
    const bn = (2 - 2 * k) * c; const bd = (k + 1) * (k + 2);
    return this.makeExact(C, 4, 'Meilleure approximation affine en moyenne quadratique',
      'Caractériser une projection orthogonale par les équations normales',
      `Dans $\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$, on cherche la projection orthogonale de $f(t) = ${c === 1 ? '' : c === -1 ? '-' : c}t^{${k}}$ sur le sous-espace des fonctions affines : $p(t) = at + b$. Donner $(a ; b)$.`,
      `(${this._cp_q(an, ad)};${this._cp_q(bn, bd)})`,
      '$f - p$ doit être orthogonal à $1$ et à $t$.',
      `Équations normales : $\\int_0^1 (f - p) = 0$ et $\\int_0^1 t(f - p) = 0$, avec $\\int_0^1 t^{${k}}\\,dt = ${this.frac(1, k + 1)}$.`,
      `Les conditions $\\langle f - p, 1\\rangle = 0$ et $\\langle f - p, t\\rangle = 0$ donnent $\\frac{a}{2} + b = ${this.frac(c, k + 1)}$ et $\\frac{a}{3} + \\frac{b}{2} = ${this.frac(c, k + 2)}$. On obtient $a = ${this.frac(an, ad)}$ et $b = ${this.frac(bn, bd)}$.`,
      { instruction: 'Saisir le couple (a ; b), par exemple (1;-1/6).' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-05"] = "263852";
