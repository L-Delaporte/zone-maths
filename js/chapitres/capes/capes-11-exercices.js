// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_11(t) {
    if (this._cp_static()) return null;
    const C = 'capes-11';
    if (t === 1) {
      const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
      const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
      if (this.randInt(0, 1)) {
        return this.makeExact(C, 1, 'Produit scalaire en repère orthonormé',
          'Calculer un produit scalaire à l\'aide des coordonnées',
          `Dans un repère orthonormé du plan, on considère les vecteurs $\\vec{u}(${a} ; ${b})$ et $\\vec{v}(${c} ; ${d})$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
          String(a * c + b * d),
          'En repère orthonormé, le produit scalaire de $\\vec{u}(x ; y)$ et $\\vec{v}(x\' ; y\')$ vaut $xx\' + yy\'$.',
          `Multiplie les abscisses entre elles, puis les ordonnées entre elles.`,
          `$\\vec{u} \\cdot \\vec{v} = ${this.paren(a)} \\times ${this.paren(c)} + ${this.paren(b)} \\times ${this.paren(d)} = ${this.poly([[a * c, ''], [b * d, '']])} = ${a * c + b * d}$.${a * c + b * d === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`);
      }
      return this.makeExact(C, 1, 'Condition de colinéarité',
        'Utiliser le déterminant de deux vecteurs',
        `Dans un repère du plan, on considère les vecteurs $\\vec{u}(${a} ; m)$ et $\\vec{v}(${c} ; ${d})$. Pour quelle valeur du réel $m$ ces vecteurs sont-ils colinéaires ?`,
        this._cp_q(a * d, c),
        'Deux vecteurs $\\vec{u}(x ; y)$ et $\\vec{v}(x\' ; y\')$ sont colinéaires si et seulement si $xy\' - yx\' = 0$.',
        `Écris $\\det(\\vec{u}, \\vec{v})$ en fonction de $m$.`,
        `$\\det(\\vec{u}, \\vec{v}) = ${this.paren(a)} \\times ${this.paren(d)} - m \\times ${this.paren(c)} = ${this.poly([[a * d, ''], [-c, 'm']])}$. Il est nul si et seulement si $m = ${this.frac(a * d, c)}$.`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const b = this.randInt(2, 9); const c = this.randInt(2, 9);
        const ang = this.randChoice([60, 90, 120]);
        const k = ang === 60 ? -1 : ang === 120 ? 1 : 0;
        const r = b * b + c * c + k * b * c;
        const cosTex = ang === 60 ? '\\frac{1}{2}' : ang === 120 ? '-\\frac{1}{2}' : '0';
        return this.makeExact(C, 2, 'Formule d\'Al-Kashi',
          'Calculer une longueur à l\'aide de la formule d\'Al-Kashi',
          `Dans un triangle $ABC$, on a $AB = ${b}$, $AC = ${c}$ et $\\widehat{BAC} = ${ang}°$. Calculer $BC^2$.`,
          String(r),
          'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{BAC}$.',
          `$\\cos(${ang}°) = ${cosTex}$.`,
          `$BC^2 = ${b * b} + ${c * c} - 2 \\times ${b} \\times ${c} \\times ${cosTex.startsWith('-') ? `\\left(${cosTex}\\right)` : cosTex} = ${r}$${ang === 90 ? ' : on retrouve le théorème de Pythagore' : ''}.`);
      }
      const nu = this.randInt(2, 9); const nv = this.randInt(2, 9); const ns = this.randInt(Math.abs(nu - nv) + 1, nu + nv - 1);
      const ps = ns * ns - nu * nu - nv * nv;
      return this.makeExact(C, 2, 'Produit scalaire et normes',
        'Utiliser une identité de polarisation',
        `On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\|\\vec{u} + \\vec{v}\\| = ${ns}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
        this._cp_q(ps, 2),
        'Développer $\\|\\vec{u} + \\vec{v}\\|^2 = (\\vec{u} + \\vec{v}) \\cdot (\\vec{u} + \\vec{v})$.',
        `$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.`,
        `$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right) = \\frac{1}{2}(${ns * ns} - ${nu * nu} - ${nv * nv}) = ${this.frac(ps, 2)}$.`);
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        const x1 = this.randInt(-6, 6); const y1 = this.randInt(-6, 6);
        let x2 = this.randInt(-6, 6); const y2 = this.randInt(-6, 6);
        if (x1 === x2 && y1 === y2) x2 = x1 + 3;
        const p = -(x1 + x2); const q = -(y1 + y2); const r = x1 * x2 + y1 * y2;
        return this.makeExact(C, 3, 'Cercle de diamètre donné',
          'Caractériser un cercle par la relation $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$',
          `Dans un repère orthonormé, on considère $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. Le cercle de diamètre $[AB]$ a une équation de la forme $x^2 + y^2 + px + qy + r = 0$. Donner $(p ; q ; r)$.`,
          `(${p};${q};${r})`,
          'Un point $M$ appartient au cercle de diamètre $[AB]$ si et seulement si $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.',
          `Avec $M(x ; y)$, on a $\\overrightarrow{MA}(${this.poly([[x1, ''], [-1, 'x']])} ; ${this.poly([[y1, ''], [-1, 'y']])})$.`,
          `$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = ${[[x1, 'x'], [x2, 'x'], [y1, 'y'], [y2, 'y']].map(([v, w]) => `(${this.poly([[1, w], [-v, '']])})`).reduce((acc, f, i) => acc + (i === 2 ? ' + ' : '') + f, '')}$. En développant : $${this.poly([[1, 'x^2'], [1, 'y^2'], [p, 'x'], [q, 'y'], [r, '']])} = 0$, d'où $(p ; q ; r) = (${p} ; ${q} ; ${r})$.`,
          { instruction: 'Saisir le triplet (p ; q ; r), par exemple (-2;4;-3).' });
      }
      const a = this.randNonZero(-5, 5); const b = this.randNonZero(-5, 5); const c = this.randInt(-9, 9);
      const x0 = this.randInt(-5, 5); const y0 = this.randInt(-5, 5);
      let num = a * x0 + b * y0 + c;
      if (num === 0) num = 1;
      const cc = num - a * x0 - b * y0;
      const den = a * a + b * b;
      return this.makeExact(C, 3, 'Distance d\'un point à une droite',
        'Calculer une distance à l\'aide d\'un vecteur normal',
        `Dans un repère orthonormé, on considère la droite $d$ d'équation $${this.poly([[a, 'x'], [b, 'y'], [cc, '']])} = 0$ et le point $M(${x0} ; ${y0})$. On note $\\delta$ la distance de $M$ à $d$. Calculer $\\delta^2$.`,
        this._cp_q(num * num, den),
        'Le vecteur $\\vec{n}(a ; b)$ est normal à la droite d\'équation $ax + by + c = 0$ ; la distance cherchée est $\\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
        `Calcule d'abord $${this.poly([[a, 'x_0'], [b, 'y_0'], [cc, '']])}$ pour $x_0 = ${x0}$ et $y_0 = ${y0}$.`,
        `$ax_0 + by_0 + c = ${num}$ et $a^2 + b^2 = ${den}$, donc $\\delta = \\frac{${Math.abs(num)}}{\\sqrt{${den}}}$ et $\\delta^2 = ${this.frac(num * num, den)}$.`);
    }
    const n = [this.randNonZero(-3, 3), this.randNonZero(-3, 3), this.randNonZero(-3, 3)];
    if (this.randInt(0, 1)) {
      const P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
      const d = this.randInt(-9, 9);
      let num = n[0] * P[0] + n[1] * P[1] + n[2] * P[2] + d;
      const dd = num === 0 ? d + 2 : d; num = num === 0 ? 2 : num;
      const den = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
      return this.makeExact(C, 4, 'Distance d\'un point à un plan',
        'Utiliser le projeté orthogonal sur un plan',
        `Dans un repère orthonormé de l'espace, on considère le plan $\\mathcal{P}$ d'équation $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [dd, '']])} = 0$ et le point $M(${P[0]} ; ${P[1]} ; ${P[2]})$. On note $\\delta$ la distance de $M$ à $\\mathcal{P}$. Calculer $\\delta^2$.`,
        this._cp_q(num * num, den),
        'Si $H$ est le projeté orthogonal de $M$ sur le plan, $\\overrightarrow{MH}$ est colinéaire à un vecteur normal $\\vec{n}$ et $\\delta = MH$.',
        `$\\delta = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\|\\vec{n}\\|}$ avec $\\vec{n}(${n[0]} ; ${n[1]} ; ${n[2]})$.`,
        `$ax_0 + by_0 + cz_0 + d = ${num}$ et $\\|\\vec{n}\\|^2 = ${den}$, donc $\\delta^2 = ${this.frac(num * num, den)}$.`);
    }
    const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
    let u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    let nu = n[0] * u[0] + n[1] * u[1] + n[2] * u[2];
    if (nu === 0) { u = [n[0], n[1], n[2] + (n[2] > 0 ? 1 : -1)]; nu = n[0] * u[0] + n[1] * u[1] + n[2] * u[2]; }
    if (nu === 0) { u = n.slice(); nu = n[0] ** 2 + n[1] ** 2 + n[2] ** 2; }
    const d = this.randInt(-9, 9);
    const nA = n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + d;
    const coords = [0, 1, 2].map((i) => this._cp_q(A[i] * nu - nA * u[i], nu));
    const par = (i, v) => this.poly([[A[i], ''], [u[i], 't']]) || '0';
    return this.makeExact(C, 4, 'Intersection d\'une droite et d\'un plan',
      'Utiliser une représentation paramétrique et une équation cartésienne',
      `Dans un repère de l'espace, la droite $\\Delta$ a pour représentation paramétrique $x = ${par(0)}$, $y = ${par(1)}$, $z = ${par(2)}$ ($t \\in \\mathbb{R}$) et le plan $\\mathcal{P}$ a pour équation $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0$. Déterminer les coordonnées du point d'intersection $I$ de $\\Delta$ et $\\mathcal{P}$.`,
      `(${coords.join(';')})`,
      'Remplacer $x$, $y$ et $z$ par leurs expressions en fonction de $t$ dans l\'équation du plan.',
      `On obtient une équation du premier degré en $t$, de coefficient $${nu}$.`,
      `En substituant : $${this.poly([[nu, 't'], [nA, '']])} = 0$, donc $t = ${this.frac(-nA, nu)}$. En reportant dans la représentation paramétrique : $I\\left(${coords.map((s) => { const m = s.match(/^(-?\d+)\/(\d+)$/); return m ? this.frac(+m[1], +m[2]) : s; }).join(' ; ')}\\right)$.`,
      { instruction: 'Saisir le triplet de coordonnées (x ; y ; z), par exemple (1;-2;1/3).' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-11"] = "263852";
