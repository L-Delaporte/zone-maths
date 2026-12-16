// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_vec(v) {
    return `(${v.join(' ; ')})`;
  },
gen_capes_08(t) {
    if (this._cp_static()) return null;
    const C = 'capes-08';
    if (t === 1 && this.randInt(0, 1)) {
      const a1 = this.randNonZero(-5, 5);
      const b1 = this.randInt(-4, 4);
      const ex = `e^{${a1 === 1 ? '' : a1 === -1 ? '-' : a1}x}`;
      const fac = b1 === 0 ? 'x' : `(${this.poly([[1, 'x'], [b1, '']])})`;
      const d1 = this.poly([[a1, 'x'], [a1 * b1 + 1, '']]);
      const d2 = this.poly([[a1 * a1, 'x'], [a1 * a1 * b1 + 2 * a1, '']]);
      return this.makeExact(C, 1, 'Point d\'inflexion d\'un produit par une exponentielle',
        'Étudier la convexité à l\'aide de la dérivée seconde',
        `Soit $f(x) = ${fac}${ex}$ sur $\\mathbb{R}$. La fonction $f$ est concave sur $]-\\infty ; x_0]$ et convexe sur $[x_0 ; +\\infty[$. Que vaut $x_0$ ?`,
        this._cp_q(-(a1 * b1 + 2), a1),
        '$f$ est convexe là où $f\'\' \\ge 0$ ; dérive deux fois le produit.',
        `$f'(x) = (${d1})${ex}$.`,
        `$f'(x) = (${d1})${ex}$ et $f''(x) = (${d2})${ex}$. Comme $${ex} > 0$, $f''(x)$ a le signe de $${d2}$, qui s'annule en changeant de signe en $x_0 = ${this.frac(-(a1 * b1 + 2), a1)}$ (négatif avant, positif après) : c'est l'abscisse du point d'inflexion.`);
    }
    if (t === 1) {
      const a = this.randNonZero(-9, 9); const b = this.randInt(-6, 6); const c = this.randInt(-5, 5);
      return this.makeExact(C, 1, 'Point d\'inflexion d\'une cubique',
        'Étudier la convexité à l\'aide de la dérivée seconde',
        `Soit $f(x) = ${this.polyX([1, a, b, c])}$. La fonction $f$ est concave sur $]-\\infty ; x_0]$ et convexe sur $[x_0 ; +\\infty[$. Que vaut $x_0$ ?`,
        this._cp_q(-a, 3),
        '$f$ est convexe là où $f\'\' \\ge 0$.',
        `$f''(x) = ${this.polyX([6, 2 * a])}$.`,
        `$f'(x) = ${this.polyX([3, 2 * a, b])}$ et $f''(x) = ${this.polyX([6, 2 * a])}$, qui s'annule en changeant de signe en $x_0 = ${this.frac(-a, 3)}$ (négative avant, positive après) : c'est l'abscisse du point d'inflexion.`);
    }
    if (t === 2 && this.randInt(0, 1)) {
      const al = this.randInt(1, 4);
      const b2 = this.randInt(-6, 6);
      const c2 = this.randInt(-5, 5);
      const x0 = this.randInt(-4, 4);
      const m = 2 * al * x0 + b2;
      const p = c2 - al * x0 * x0;
      const sq = x0 === 0 ? 'x^2' : `(x ${x0 > 0 ? '-' : '+'} ${Math.abs(x0)})^2`;
      return this.makeExact(C, 2, 'Tangente minorante d\'une fonction convexe',
        'Utiliser la position d\'une courbe convexe par rapport à ses tangentes',
        `Soit $f(x) = ${this.polyX([al, b2, c2])}$. Cette fonction est convexe sur $\\mathbb{R}$, donc sa courbe est au-dessus de chacune de ses tangentes. Déterminer les réels $m$ et $p$ tels que $y = mx + p$ soit l'équation de la tangente au point d'abscisse $${x0}$.`,
        `(${m};${p})`,
        'La tangente au point d\'abscisse $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
        `Ici $f'(x) = ${this.polyX([2 * al, b2])}$.`,
        `$f'(${x0}) = ${m}$ et $f(${x0}) = ${al * x0 * x0 + b2 * x0 + c2}$, d'où la tangente $y = ${m === 0 && p === 0 ? '0' : this.polyX([m, p])}$, soit $m = ${m}$ et $p = ${p}$. On contrôle la position : $f(x) - (mx + p) = ${al === 1 ? '' : al}${sq} \\ge 0$.`,
        { instruction: 'Saisir le couple (m ; p), par exemple (3;-2).' });
    }
    if (t === 2) {
      const a = this.randNonZero(-12, 12); const c = 1; const d = this.randInt(-6, 6);
      const ct = c === 1 ? '' : c;
      const f = `${ct}x^4 ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x^3 + bx^2${d === 0 ? '' : ` ${d > 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x`}`;
      return this.makeExact(C, 2, 'Convexité d\'un polynôme de degré 4',
        'Traduire la convexité par le signe de $f\'\'$',
        `Soit $f(x) = ${f}$ avec $b$ réel. Quelle est la plus petite valeur de $b$ pour laquelle $f$ est convexe sur $\\mathbb{R}$ ?`,
        this._cp_q(3 * a * a, 8 * c),
        '$f$ est convexe sur $\\mathbb{R}$ si et seulement si $f\'\' \\ge 0$ sur $\\mathbb{R}$.',
        `$f''(x) = ${this.polyX([12 * c, 6 * a, 0])} + 2b$ : un trinôme positif a un discriminant négatif ou nul.`,
        `$f''(x) = ${12 * c}x^2 ${6 * a > 0 ? '+' : '-'} ${Math.abs(6 * a)}x + 2b \\ge 0$ pour tout $x$ si et seulement si $\\Delta = ${36 * a * a} - ${96 * c}b \\le 0$, soit $b \\ge ${this.frac(3 * a * a, 8 * c)}$. La plus petite valeur est $${this.frac(3 * a * a, 8 * c)}$.`);
    }
    if (t === 3 && this.randInt(0, 1)) {
      const n2 = this.randInt(2, 5);
      const q2 = this.randInt(1, 6);
      const S2 = n2 * q2 * q2;
      const names = ['x_1', 'x_2', 'x_3', 'x_4', 'x_5'].slice(0, n2);
      return this.makeExact(C, 3, 'Inégalité de Jensen pour la racine carrée',
        'Appliquer l\'inégalité de Jensen à une fonction concave',
        `Quel est le maximum de $${names.map((v) => `\\sqrt{${v}}`).join(' + ')}$ lorsque $${names.join(', ')}$ sont des réels strictement positifs de somme $${S2}$ ?`,
        String(n2 * q2),
        'La fonction racine carrée est concave sur $]0 ; +\\infty[$ : applique l\'inégalité de Jensen avec les coefficients égaux $\\frac{1}{n}$.',
        'Il y a égalité lorsque tous les $x_i$ sont égaux.',
        `Par concavité de la racine carrée, $\\frac{1}{${n2}}\\sum \\sqrt{x_i} \\le \\sqrt{\\frac{1}{${n2}}\\sum x_i} = \\sqrt{${q2 * q2}} = ${q2}$. La somme est donc au plus $${n2} \\times ${q2} = ${n2 * q2}$, valeur atteinte pour $x_i = ${q2 * q2}$ pour tout $i$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 3) {
      const n = this.randInt(2, 4); const S = this.randInt(2, 20);
      return this.makeExact(C, 3, 'Inégalité arithmético-géométrique',
        'Appliquer l\'inégalité de Jensen à $-\\ln$',
        `Quel est le maximum du produit $${['x_1', 'x_2', 'x_3', 'x_4'].slice(0, n).join(' ')}$ lorsque $${['x_1', 'x_2', 'x_3', 'x_4'].slice(0, n).join(', ')}$ sont des réels strictement positifs de somme $${S}$ ?`,
        this._cp_q(S ** n, n ** n),
        'Inégalité arithmético-géométrique : $\\sqrt[n]{x_1\\cdots x_n} \\le \\frac{x_1 + \\dots + x_n}{n}$.',
        'Il y a égalité lorsque tous les $x_i$ sont égaux.',
        `Par concavité de $\\ln$ (Jensen), $\\frac{1}{${n}}\\sum \\ln x_i \\le \\ln\\left(${this.frac(S, n)}\\right)$, donc le produit est au plus $\\left(${this.frac(S, n)}\\right)^{${n}} = ${this.frac(S ** n, n ** n)}$, valeur atteinte pour $x_i = ${this.frac(S, n)}$.`);
    }
    if (this.randInt(0, 1)) {
      const n4 = this.randInt(2, 3);
      const co4 = Array.from({ length: n4 }, () => this.randInt(1, 6));
      const S4 = this.randInt(1, 12);
      const vars = ['x', 'y', 'z'].slice(0, n4);
      const sum4 = co4.reduce((s, v) => s + v, 0);
      return this.makeExact(C, 4, 'Minimum d\'une somme de quotients',
        'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
        `Déterminer le minimum de $${vars.map((v, i) => `\\frac{${co4[i] * co4[i]}}{${v}}`).join(' + ')}$ lorsque $${vars.join(', ')}$ sont des réels strictement positifs vérifiant $${vars.join(' + ')} = ${S4}$.`,
        this._cp_q(sum4 * sum4, S4),
        'Applique l\'inégalité de Cauchy-Schwarz aux vecteurs de coordonnées $\\frac{a_i}{\\sqrt{x_i}}$ et $\\sqrt{x_i}$.',
        `On obtient une minoration faisant intervenir $\\left(\\sum a_i\\right)^2$ avec ici $\\sum a_i = ${sum4}$ ; le cas d'égalité donne des $x_i$ proportionnels aux $a_i$.`,
        `Avec $a = ${this._cp_vec(co4)}$ : $${sum4 * sum4} = \\left(\\sum \\frac{a_i}{\\sqrt{x_i}}\\sqrt{x_i}\\right)^2 \\le \\left(\\sum \\frac{a_i^2}{x_i}\\right)\\left(\\sum x_i\\right) = ${S4}\\sum \\frac{a_i^2}{x_i}$. Donc la somme est au moins $${this.frac(sum4 * sum4, S4)}$, avec égalité pour $x_i = ${this.frac(S4, sum4) === '1' ? '' : `${this.frac(S4, sum4)}\\,`}a_i$, ces réels étant bien strictement positifs et de somme $${S4}$.`);
    }
    const a = this.randNonZero(-3, 3); const b = this.randNonZero(-3, 3); const c = this.randInt(-3, 3); const d = this.randNonZero(-6, 6);
    const N = a * a + b * b + c * c;
    return this.makeExact(C, 4, 'Minimum sous contrainte par Cauchy-Schwarz',
      'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
      `Déterminer le minimum de $x^2 + y^2 + z^2$ lorsque $(x, y, z) \\in \\mathbb{R}^3$ vérifie $${this.poly([[a, 'x'], [b, 'y'], [c, 'z']])} = ${d}$.`,
      this._cp_q(d * d, N),
      'Cauchy-Schwarz : $(ax + by + cz)^2 \\le (a^2 + b^2 + c^2)(x^2 + y^2 + z^2)$.',
      `Ici $a^2 + b^2 + c^2 = ${N}$ ; le cas d'égalité est atteint pour $(x, y, z)$ colinéaire à $(a, b, c)$.`,
      `$${d * d} = (${this.poly([[a, 'x'], [b, 'y'], [c, 'z']])})^2 \\le ${N}(x^2 + y^2 + z^2)$, donc $x^2 + y^2 + z^2 \\ge ${this.frac(d * d, N)}$, avec égalité pour $(x, y, z) = ${this.frac(d, N)}(${a}, ${b}, ${c})$ : c'est le carré de la distance de l'origine au plan.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-08"] = "263852";
