// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_cx(a, b) {
    if (b === 0) return String(a);
    const bs = Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`;
    if (a === 0) return (b < 0 ? '-' : '') + bs;
    return `${a} ${b < 0 ? '-' : '+'} ${bs}`;
  },
_cp_cxq(re, im, den) {
    const imPart = (v) => { const f = this.frac(Math.abs(v), den); return f === '1' ? 'i' : `${f}i`; };
    if (im === 0) return this.frac(re, den);
    if (re === 0) return (im < 0 ? '-' : '') + imPart(im);
    return `${this.frac(re, den)} ${im < 0 ? '-' : '+'} ${imPart(im)}`;
  },
gen_capes_12(t) {
    if (this._cp_static()) return null;
    const C = 'capes-12';
    const cx = (a, b) => this._cp_cx(a, b);
    if (t === 1) {
      if (this.randInt(0, 1)) {
        const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
        const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
        const re = a * c - b * d; const im = a * d + b * c;
        return this.makeExact(C, 1, 'Produit de deux nombres complexes',
          'Calculer sous forme algébrique',
          `On pose $z = ${cx(a, b)}$ et $w = ${cx(c, d)}$. Écrire $zw$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
          `(${re};${im})`,
          'Développer le produit en utilisant $i^2 = -1$.',
          `$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$.`,
          `$zw = (${cx(a, b)})(${cx(c, d)}) = ${this.poly([[a * c, ''], [a * d, 'i'], [b * c, 'i'], [-b * d, '']])} = ${cx(re, im)}$, car $i^2 = -1$.`,
          { instruction: 'Saisir le couple (x ; y), par exemple (3;-2).' });
      }
      const [p, q, r] = this.randChoice([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]]);
      const sw = this.randInt(0, 1);
      const a = (sw ? p : q) * this.randChoice([1, -1]); const b = (sw ? q : p) * this.randChoice([1, -1]);
      return this.makeExact(C, 1, 'Module d\'un nombre complexe',
        'Calculer un module',
        `Calculer le module du nombre complexe $z = ${cx(a, b)}$.`,
        String(r),
        'Le module de $x + iy$ vaut $\\sqrt{x^2 + y^2}$.',
        `Calcule $${a * a} + ${b * b}$.`,
        `$|z| = \\sqrt{(${a})^2 + (${b})^2} = \\sqrt{${a * a + b * b}} = ${r}$.`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const a = this.randInt(-6, 6); const b = this.randNonZero(-6, 6);
        const c = this.randNonZero(-4, 4); const d = this.randNonZero(-4, 4);
        const den = c * c + d * d; const re = a * c + b * d; const im = b * c - a * d;
        return this.makeExact(C, 2, 'Quotient de deux nombres complexes',
          'Utiliser le conjugué du dénominateur',
          `Écrire $\\frac{${cx(a, b)}}{${cx(c, d)}}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
          `(${this._cp_q(re, den)};${this._cp_q(im, den)})`,
          'Multiplier le numérateur et le dénominateur par le conjugué du dénominateur.',
          `$(${cx(c, d)})(${cx(c, -d)}) = ${den}$.`,
          `$\\frac{${cx(a, b)}}{${cx(c, d)}} = \\frac{(${cx(a, b)})(${cx(c, -d)})}{${den}} = ${this._cp_cxq(re, im, den)}$, donc $(x ; y) = \\left(${this.frac(re, den)} ; ${this.frac(im, den)}\\right)$.`,
          { instruction: 'Saisir le couple (x ; y), par exemple (1/5;-2/5).' });
      }
      const k = this.randChoice([2, 3, -2, -3, 4]);
      const x = this.randInt(-5, 5); const y = this.randNonZero(-5, 5);
      const R1 = (1 + k) * x; const I1 = (1 - k) * y;
      return this.makeExact(C, 2, 'Équation avec conjugué',
        'Identifier parties réelle et imaginaire',
        `Déterminer le nombre complexe $z = x + iy$ ($x$, $y$ réels) tel que $z ${k > 0 ? '+' : '-'} ${Math.abs(k)}\\bar{z} = ${cx(R1, I1)}$. Donner $(x ; y)$.`,
        `(${x};${y})`,
        'Écrire $z = x + iy$ et $\\bar{z} = x - iy$, puis identifier les parties réelles et imaginaires.',
        `Le membre de gauche vaut $${this.poly([[1 + k, 'x'], [1 - k, 'iy']])}$.`,
        `$z ${k > 0 ? '+' : '-'} ${Math.abs(k)}\\bar{z} = ${this.poly([[1 + k, 'x'], [1 - k, 'iy']])}$. Par unicité de la forme algébrique, $${this.poly([[1 + k, 'x']])} = ${R1}$ et $${this.poly([[1 - k, 'y']])} = ${I1}$, donc $z = ${cx(x, y)}$.`,
        { instruction: 'Saisir le couple (x ; y), par exemple (2;-1).' });
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        const al = this.randInt(-5, 5); const be = this.randInt(1, 6);
        const p = -2 * al; const q = al * al + be * be;
        return this.makeExact(C, 3, 'Équation du second degré à discriminant négatif',
          'Résoudre dans $\\mathbb{C}$ une équation à coefficients réels',
          `L'équation $${this.polyX([1, p, q], 'z')} = 0$ admet deux solutions complexes conjuguées $\\alpha + i\\beta$ et $\\alpha - i\\beta$, avec $\\beta \\gt 0$. Donner $(\\alpha ; \\beta)$.`,
          `(${al};${be})`,
          'Calculer le discriminant ; s\'il est négatif, les solutions sont $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.',
          `$\\Delta = ${p * p} - ${4 * q} = ${p * p - 4 * q}$.`,
          `$\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, donc les solutions sont $\\frac{${-p} \\pm ${2 * be}i}{2} = ${cx(al, be)}$ et $${cx(al, -be)}$.`,
          { instruction: 'Saisir le couple (alpha ; beta), par exemple (1;2).' });
      }
      const s = this.randChoice([1, -1]); const n = this.randInt(2, 12);
      let re = 1; let im = 0;
      for (let k = 0; k < n; k++) { const r2 = re - s * im; const i2 = im + s * re; re = r2; im = i2; }
      const base = s === 1 ? '1 + i' : '1 - i';
      return this.makeExact(C, 3, 'Puissance d\'un nombre complexe',
        'Utiliser la forme exponentielle et la formule de Moivre',
        `Écrire $(${base})^{${n}}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
        `(${re};${im})`,
        `Écrire $${base}$ sous forme exponentielle.`,
        `$${base} = \\sqrt{2}\\,e^{${s === 1 ? '' : '-'}\\frac{i\\pi}{4}}$.`,
        `$(${base})^{${n}} = (\\sqrt{2})^{${n}}e^{${s === 1 ? '' : '-'}\\frac{${n}i\\pi}{4}} = ${cx(re, im)}$, car $(\\sqrt{2})^{${n}} = 2^{${this.frac(n, 2)}}$ et $\\frac{${n}\\pi}{4}$ est un multiple de $\\frac{\\pi}{4}$ dont on connaît le cosinus et le sinus.`,
        { instruction: 'Saisir le couple (x ; y), par exemple (-4;0).' });
    }
    if (this.randInt(0, 1)) {
      const w = [this.randInt(-4, 4), this.randInt(-4, 4)];
      const z = [this.randInt(-5, 5), this.randInt(-5, 5)];
      if (z[0] === w[0] && z[1] === w[1]) z[0] += 2;
      const ang = this.randChoice(['\\frac{\\pi}{2}', '-\\frac{\\pi}{2}', '\\pi']);
      const rot = ang === '\\pi' ? [-1, 0] : ang === '\\frac{\\pi}{2}' ? [0, 1] : [0, -1];
      const dx = z[0] - w[0]; const dy = z[1] - w[1];
      const ix = w[0] + rot[0] * dx - rot[1] * dy; const iy = w[1] + rot[0] * dy + rot[1] * dx;
      return this.makeExact(C, 4, 'Image par une rotation',
        'Utiliser l\'écriture complexe $z\' = \\omega + e^{i\\theta}(z - \\omega)$',
        `Dans le plan complexe, on note $r$ la rotation de centre $\\Omega$ d'affixe $\\omega = ${cx(w[0], w[1])}$ et d'angle $${ang}$. Le point $M$ a pour affixe $${cx(z[0], z[1])}$. L'image $M'$ de $M$ par $r$ a pour affixe $x + iy$ : donner $(x ; y)$.`,
        `(${ix};${iy})`,
        'L\'écriture complexe de la rotation de centre $\\Omega(\\omega)$ et d\'angle $\\theta$ est $z\' = \\omega + e^{i\\theta}(z - \\omega)$.',
        `$e^{i${ang}} = ${cx(rot[0], rot[1])}$ et $z - \\omega = ${cx(dx, dy)}$.`,
        `$z' = ${cx(w[0], w[1])} + (${cx(rot[0], rot[1])})(${cx(dx, dy)}) = ${cx(w[0], w[1])} + (${cx(rot[0] * dx - rot[1] * dy, rot[0] * dy + rot[1] * dx)}) = ${cx(ix, iy)}$.`,
        { instruction: 'Saisir le couple (x ; y), par exemple (3;-1).' });
    }
    const a = [this.randInt(-3, 3), this.randInt(-3, 3)];
    let b = [this.randInt(-3, 4), this.randInt(-3, 4)];
    if (b[0] === a[0] && b[1] === a[1]) b = [a[0] + 2, a[1] + 1];
    let c = [this.randInt(-4, 4), this.randInt(-4, 4)];
    while ((c[0] === a[0] && c[1] === a[1]) || (c[0] === b[0] && c[1] === b[1])) c = [this.randInt(-4, 4), this.randInt(-4, 4)];
    const u = [b[0] - a[0], b[1] - a[1]]; const v = [c[0] - a[0], c[1] - a[1]];
    const den = u[0] ** 2 + u[1] ** 2;
    const re = v[0] * u[0] + v[1] * u[1]; const im = v[1] * u[0] - v[0] * u[1];
    return this.makeExact(C, 4, 'Quotient et configuration',
      'Calculer $\\frac{c - a}{b - a}$ pour étudier un triangle',
      `Les points $A$, $B$, $C$ ont pour affixes $a = ${cx(a[0], a[1])}$, $b = ${cx(b[0], b[1])}$ et $c = ${cx(c[0], c[1])}$. Écrire $\\frac{c - a}{b - a}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
      `(${this._cp_q(re, den)};${this._cp_q(im, den)})`,
      'Calculer $c - a$ et $b - a$, puis multiplier par le conjugué du dénominateur.',
      `$c - a = ${cx(v[0], v[1])}$ et $b - a = ${cx(u[0], u[1])}$.`,
      `${u[1] === 0 ? `$b - a = ${u[0]}$ est réel, donc $\\frac{c - a}{b - a} = ${this.frac(1, u[0])} \\times (${cx(v[0], v[1])}) = ${this._cp_cxq(re, im, den)}$.` : `$\\frac{c - a}{b - a} = \\frac{${cx(v[0], v[1])}}{${cx(u[0], u[1])}} = \\frac{(${cx(v[0], v[1])})(${cx(u[0], -u[1])})}{${den}} = ${this._cp_cxq(re, im, den)}$.`} ${im === 0 ? 'Le quotient est réel : $A$, $B$, $C$ sont alignés.' : re === 0 ? 'Le quotient est imaginaire pur : le triangle est rectangle en $A$.' : 'Son module donne $\\frac{AC}{AB}$ et son argument l\'angle $(\\overrightarrow{AB}, \\overrightarrow{AC})$.'}`,
      { instruction: 'Saisir le couple (x ; y), par exemple (1/2;-3/2).' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-12"] = "263852";
