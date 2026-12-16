// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L1GEO_bary() {
    const R = this._L1Q();
    const fam = this.randChoice(['deux', 'deux', 'trois', 'coef']);
    const pt = (x, y) => `(${x} ; ${y})`;
    const G = (X, Y) => `$G\\left(${R.s(X)} ; ${R.s(Y)}\\right)$`;
    const point = () => [this.randInt(-6, 6), this.randInt(-6, 6)];
    let P = point();
    let Q = point();
    while (P[0] === Q[0] && P[1] === Q[1]) Q = point();
    const [xA, yA] = P;
    const [xB, yB] = Q;
    const weight = (lo, hi) => this.randNonZero(lo, hi);
    if (fam === 'trois') {
      let T = point();
      while ((T[0] === xA && T[1] === yA) || (T[0] === xB && T[1] === yB)) T = point();
      const [xC, yC] = T;
      let a; let b; let c;
      do { a = weight(-2, 5); b = weight(-2, 5); c = weight(-2, 5); } while (a + b + c <= 0);
      const S = a + b + c;
      const X = R.Q(a * xA + b * xB + c * xC, S);
      const Y = R.Q(a * yA + b * yB + c * yC, S);
      return this._L1x(this.makeMcq(
        'L1-GEO', 2, 'Barycentre de trois points pondérés',
        'Calculer les coordonnées d\'un barycentre',
        `Dans un repère, on considère $A${pt(xA, yA)}$, $B${pt(xB, yB)}$ et $C${pt(xC, yC)}$. Quelles sont les coordonnées du barycentre $G$ de $(A, ${a})$, $(B, ${b})$ et $(C, ${c})$ ?`,
        G(X, Y),
        [G(R.Q(a * xA + b * xB + c * xC), R.Q(a * yA + b * yB + c * yC)), G(R.Q(xA + xB + xC, 3), R.Q(yA + yB + yC, 3)), G(R.Q(a * xA + b * xB + c * xC, 3), R.Q(a * yA + b * yB + c * yC, 3)), G(R.Q(c * xA + b * xB + a * xC, S), R.Q(c * yA + b * yB + a * yC, S))],
        'On a $x_G = \\dfrac{a x_A + b x_B + c x_C}{a + b + c}$, de même pour $y_G$.',
        `Ici la somme des coefficients vaut $${S}$ : calcule d'abord le numérateur de $x_G$.`,
        `La somme des coefficients vaut $${S} \\neq 0$. $x_G = \\dfrac{${a} \\times ${this.paren(xA)} + ${this.paren(b)} \\times ${this.paren(xB)} + ${this.paren(c)} \\times ${this.paren(xC)}}{${S}} = ${R.s(X)}$ et $y_G = \\dfrac{${a} \\times ${this.paren(yA)} + ${this.paren(b)} \\times ${this.paren(yB)} + ${this.paren(c)} \\times ${this.paren(yC)}}{${S}} = ${R.s(Y)}$.`.replace(/\+ -/g, '- ')
      ), this._L1tup([X, Y]), 'Saisir les coordonnées (x ; y) de G, par exemple (2;-1/5).');
    }
    let a; let b;
    do { a = weight(-3, 5); b = weight(-3, 5); } while (a + b <= 0);
    const S = a + b;
    if (fam === 'coef') {
      const lam = R.Q(b, S);
      const L = (v) => `$\\lambda = ${R.s(v)}$`;
      return this._L1x(this.makeMcq(
        'L1-GEO', 2, 'Position du barycentre sur une droite',
        'Exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$',
        `Soit $G$ le barycentre de $(A, ${a})$ et $(B, ${b})$, avec $A$ et $B$ distincts. Déterminer le réel $\\lambda$ tel que $\\overrightarrow{AG} = \\lambda\\,\\overrightarrow{AB}$.`,
        L(lam),
        [L(R.Q(a, S)), L(R.Q(S, b)), L(R.Q(-b, S)), L(R.Q(b, a))],
        'Écris $a\\,\\overrightarrow{GA} + b\\,\\overrightarrow{GB} = \\vec{0}$, puis décompose $\\overrightarrow{GB} = \\overrightarrow{GA} + \\overrightarrow{AB}$.',
        `On obtient $${S}\\,\\overrightarrow{GA} + ${this.paren(b)}\\,\\overrightarrow{AB} = \\vec{0}$ : isole $\\overrightarrow{AG}$.`,
        `De $${a}\\,\\overrightarrow{GA} + ${this.paren(b)}\\,\\overrightarrow{GB} = \\vec{0}$ et de la relation de Chasles, on tire $${S}\\,\\overrightarrow{GA} + ${this.paren(b)}\\,\\overrightarrow{AB} = \\vec{0}$, donc $\\overrightarrow{AG} = ${R.s(lam)}\\,\\overrightarrow{AB}$ : $\\lambda = ${R.s(lam)}$.`
      ), this._L1in(lam), 'Saisir la valeur de λ (entier ou fraction irréductible).');
    }
    const X = R.Q(a * xA + b * xB, S);
    const Y = R.Q(a * yA + b * yB, S);
    return this._L1x(this.makeMcq(
      'L1-GEO', 2, 'Barycentre de deux points pondérés',
      'Calculer les coordonnées d\'un barycentre',
      `Dans un repère, on considère $A${pt(xA, yA)}$ et $B${pt(xB, yB)}$. Quelles sont les coordonnées du barycentre $G$ de $(A, ${a})$ et $(B, ${b})$ ?`,
      G(X, Y),
      [G(R.Q(a * xA + b * xB), R.Q(a * yA + b * yB)), G(R.Q(b * xA + a * xB, S), R.Q(b * yA + a * yB, S)), G(R.Q(xA + xB, 2), R.Q(yA + yB, 2)), G(R.Q(a * xA + b * xB, 2), R.Q(a * yA + b * yB, 2))],
      'On a $x_G = \\dfrac{a x_A + b x_B}{a + b}$, de même pour $y_G$.',
      `Ici la somme des coefficients vaut $${S}$ : calcule d'abord le numérateur de $x_G$.`,
      `La somme des coefficients vaut $${S} \\neq 0$. $x_G = \\dfrac{${a} \\times ${this.paren(xA)} + ${this.paren(b)} \\times ${this.paren(xB)}}{${S}} = ${R.s(X)}$ et $y_G = \\dfrac{${a} \\times ${this.paren(yA)} + ${this.paren(b)} \\times ${this.paren(yB)}}{${S}} = ${R.s(Y)}$.`.replace(/\+ -/g, '- ')
    ), this._L1tup([X, Y]), 'Saisir les coordonnées (x ; y) de G, par exemple (2;-1/5).');
  },
generateL1_GEO(tier) {
    const more = this._PSA_more('L1GEO', tier);
    if (more) return more;
    const R = this._L1Q();
    const pt = (x, y) => `(${x} ; ${y})`;
    const triples = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]];
    if (tier === 1) {
      const fam = this.randChoice(['dist', 'dist', 'normal']);
      const [a0, b0, n] = this.randChoice(triples);
      const a = a0 * this.randChoice([1, -1]);
      const b = b0 * this.randChoice([1, -1]);
      const c = this.randInt(-9, 9);
      const line = `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
      if (fam === 'dist') {
        const x0 = this.randInt(-5, 5);
        const y0 = this.randInt(-5, 5);
        const v = a * x0 + b * y0 + c;
        if (v === 0) return this.generateL1_GEO(1);
        const D = (t) => `$d = ${t}$`;
        return this.makeMcq(
          'L1-GEO', 1, "Distance d'un point à une droite",
          'Appliquer la formule $d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$',
          `Dans un repère orthonormé, calculer la distance du point $M${pt(x0, y0)}$ à la droite $\\mathcal{D} : ${line}$.`,
          D(this.frac(Math.abs(v), n)),
          [D(Math.abs(v)), D(this.frac(Math.abs(v), n * n)), D(this.frac(Math.abs(v - c) || 1, n)), D(this.frac(Math.abs(v) + n, n))],
          'La distance de $M(x_0 ; y_0)$ à la droite $ax + by + c = 0$ vaut $\\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
          `Ici $a = ${a}$ et $b = ${b}$ : calcule d'abord $\\sqrt{a^2 + b^2}$, puis $|ax_0 + by_0 + c|$.`,
          `$\\sqrt{a^2 + b^2} = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${a * a + b * b}} = ${n}$ et $|${a} \\times ${this.paren(x0)} + ${this.paren(b)} \\times ${this.paren(y0)} + ${this.paren(c)}| = ${Math.abs(v)}$, donc $d = ${this.frac(Math.abs(v), n)}$.`
        );
      }
      const x0 = this.randInt(-5, 5);
      const y0 = this.randInt(-5, 5);
      const cc = -(a * x0 + b * y0);
      if (cc === 0) return this.generateL1_GEO(1);
      const E = (t) => `$${t} = 0$`;
      return this._L1x(this.makeMcq(
        'L1-GEO', 1, "Équation d'une droite de vecteur normal donné",
        'Utiliser $\\vec{n}(a ; b)$ normal à $ax + by + c = 0$',
        `Dans un repère orthonormé, quelle est une équation de la droite passant par $A${pt(x0, y0)}$ et de vecteur normal $\\vec{n}${pt(a, b)}$ ?`,
        E(this.poly([[a, 'x'], [b, 'y'], [cc, '']])),
        [E(this.poly([[b, 'x'], [-a, 'y'], [-(b * x0 - a * y0), '']])), E(this.poly([[a, 'x'], [b, 'y'], [-cc, '']])), E(this.poly([[x0, 'x'], [y0, 'y'], [-(a * x0 + b * y0), '']])), E(this.poly([[a, 'x'], [-b, 'y'], [-(a * x0 - b * y0), '']]))],
        'Une droite de vecteur normal $\\vec{n}(a ; b)$ a une équation de la forme $ax + by + c = 0$.',
        `Détermine $c$ en écrivant que les coordonnées de $A$ vérifient l'équation.`,
        `L'équation est de la forme $${this.poly([[a, 'x'], [b, 'y']])} + c = 0$ ; $A$ appartient à la droite donc $${a} \\times ${this.paren(x0)} + ${this.paren(b)} \\times ${this.paren(y0)} + c = 0$, soit $c = ${cc}$.`
      ), String(cc), `Une équation s'écrit $${this.poly([[a, 'x'], [b, 'y']])} + c = 0$ : saisir la valeur de c.`);
    }
    if (tier === 2) {
      const fam = this.randChoice(['circle', 'circle', 'parabole', 'bary']);
      if (fam === 'bary') return this._L1GEO_bary();
      if (fam === 'circle') {
        const h = this.randInt(-5, 5);
        const k = this.randInt(-5, 5);
        const r = this.randInt(1, 6);
        const eq = `${this.poly([[1, 'x^2'], [1, 'y^2'], [-2 * h, 'x'], [-2 * k, 'y'], [h * h + k * k - r * r, '']])} = 0`;
        const A = (x, y, rr) => `Centre $\\Omega${pt(x, y)}$, rayon $${rr}$`;
        const sqx = h === 0 ? 'x^2' : `(${this.poly([[1, 'x'], [-h, '']])})^2 - ${h * h}`;
        const sqy = k === 0 ? 'y^2' : `(${this.poly([[1, 'y'], [-k, '']])})^2 - ${k * k}`;
        return this._L1x(this.makeMcq(
          'L1-GEO', 2, "Cercle donné par une équation cartésienne",
          'Compléter les carrés pour obtenir centre et rayon',
          `Dans un repère orthonormé, l'ensemble d'équation $${eq}$ est un cercle. Quels sont son centre et son rayon ?`,
          A(h, k, r),
          [A(-h, -k, r), A(h, k, r * r), A(-2 * h, -2 * k, r), A(k, h, r), A(h, k, r + 1)],
          'Regroupe les termes en $x$ et en $y$ et complète les carrés.',
          h !== 0 ? `Écris $${this.poly([[1, 'x^2'], [-2 * h, 'x']])} = (${this.poly([[1, 'x'], [-h, '']])})^2 - ${h * h}$, puis fais de même en $y$.` : k !== 0 ? `Écris $${this.poly([[1, 'y^2'], [-2 * k, 'y']])} = (${this.poly([[1, 'y'], [-k, '']])})^2 - ${k * k}$ ; il n'y a pas de terme en $x$ seul.` : "L'équation est déjà de la forme $x^2 + y^2 = r^2$.",
          `${[h !== 0 ? `$${this.poly([[1, 'x^2'], [-2 * h, 'x']])} = ${sqx}$` : '', k !== 0 ? `$${this.poly([[1, 'y^2'], [-2 * k, 'y']])} = ${sqy}$` : ''].filter(Boolean).join(' et ') || 'Aucun carré à compléter'}, donc l'équation équivaut à $${h === 0 ? 'x^2' : `(${this.poly([[1, 'x'], [-h, '']])})^2`} + ${k === 0 ? 'y^2' : `(${this.poly([[1, 'y'], [-k, '']])})^2`} = ${h * h + k * k === r * r ? '' : `${h * h + k * k} ${h * h + k * k - r * r < 0 ? '+' : '-'} ${Math.abs(h * h + k * k - r * r)} = `}${r * r}$. C'est le cercle de centre $\\Omega${pt(h, k)}$ et de rayon $\\sqrt{${r * r}} = ${r}$.`
        ), `(${h};${k};${r})`, 'Saisir (a ; b ; r) où Ω(a ; b) est le centre et r le rayon, par exemple (2;-1;3).');
      }
      const p = this.randInt(1, 8);
      const twoP = 2 * p;
      const axis = this.randChoice(['x', 'y']);
      const sg = this.randChoice([1, -1]);
      const eq = axis === 'x' ? `y^2 = ${sg * twoP}x` : `x^2 = ${sg * twoP}y`;
      const f = R.Q(sg * p, 2);
      const Fo = (v) => (axis === 'x' ? `$F\\left(${v} ; 0\\right)$` : `$F\\left(0 ; ${v}\\right)$`);
      return this._L1x(this.makeMcq(
        'L1-GEO', 2, "Foyer d'une parabole",
        'Identifier le paramètre $p$ dans $y^2 = 2px$',
        `Quel est le foyer de la parabole d'équation $${eq}$ ?`,
        Fo(R.s(f)),
        [Fo(this.frac(sg * p, 1)), Fo(this.frac(sg * twoP, 1)), Fo(this.frac(-sg * p, 2)), Fo(this.frac(sg * p, 4))],
        `Mets l'équation sous la forme $${axis === 'x' ? 'y^2 = 2px' : 'x^2 = 2py'}$.`,
        `Identifie $2p$ ; le foyer est à la distance $\\frac{|p|}{2}$ du sommet, sur l'axe de la parabole.`,
        `$2p = ${sg * twoP}$ donc $p = ${sg * p}$ et le foyer est ${Fo(R.s(f))}, la directrice ayant pour équation $${axis} = ${this.frac(-sg * p, 2)}$.`
      ), axis === 'x' ? this._L1tup([f, 0]) : this._L1tup([0, f]), 'Saisir les coordonnées (x ; y) du foyer, par exemple (0;-3/2).');
    }
    const ell = [[5, 4, 3], [5, 3, 4], [10, 8, 6], [10, 6, 8], [13, 12, 5], [13, 5, 12], [17, 15, 8], [17, 8, 15], [25, 24, 7], [25, 7, 24]];
    const hyp = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];
    if (tier === 3) {
      const fam = this.randChoice(['ellipse', 'hyperbole', 'proj', 'directrice']);
      if (fam === 'directrice') {
        const isEll = this.randInt(0, 1) === 1;
        const [A, B, c] = this.randChoice(isEll ? ell : hyp);
        const eq = `\\frac{x^2}{${A * A}} ${isEll ? '+' : '-'} \\frac{y^2}{${B * B}} = 1`;
        const X = (v) => `$x = ${v}$`;
        return this._L1x(this.makeMcq(
          'L1-GEO', 3, `Directrice d'une ${isEll ? 'ellipse' : 'hyperbole'}`,
          'Déterminer foyer, excentricité et directrice associée ($x = \\frac{a}{e} = \\frac{a^2}{c}$)',
          `On considère l'${isEll ? 'ellipse' : 'hyperbole'} d'équation $${eq}$. Déterminer l'équation de la directrice associée au foyer d'abscisse positive.`,
          X(this.frac(A * A, c)),
          [X(this.frac(c * c, A)), X(this.frac(A, c)), X(this.frac(B * B, c)), X(c), X(this.frac(c, A))],
          `Calcule $c$ avec $c^2 = a^2 ${isEll ? '-' : '+'} b^2$, puis l'excentricité $e = \\frac{c}{a}$.`,
          'La directrice associée au foyer $F(c ; 0)$ est la droite $x = \\frac{a}{e} = \\frac{a^2}{c}$.',
          `Ici $a = ${A}$ et $b = ${B}$, donc $c = \\sqrt{${A * A} ${isEll ? '-' : '+'} ${B * B}} = ${c}$ et $e = \\frac{c}{a} = ${this.frac(c, A)}$. Au foyer $F(${c} ; 0)$ est associée la directrice $x = \\frac{a^2}{c} = ${this.frac(A * A, c)}$ : tout point $M$ de la courbe vérifie $MF = e \\times d(M, \\mathcal{D})$.`
        ), this._L1in([A * A, c]), 'La directrice a pour équation x = d : saisir d (fraction irréductible), par exemple 25/3.');
      }
      if (fam === 'ellipse') {
        const [A, B, c] = this.randChoice(ell);
        const askE = this.randInt(0, 1) === 1;
        const eq = `\\frac{x^2}{${A * A}} + \\frac{y^2}{${B * B}} = 1`;
        if (askE) {
          const E = (v) => `$e = ${v}$`;
          return this.makeMcq(
            'L1-GEO', 3, "Excentricité d'une ellipse",
            'Utiliser $c^2 = a^2 - b^2$ et $e = \\frac{c}{a}$',
            `Quelle est l'excentricité de l'ellipse d'équation $${eq}$ ?`,
            E(this.frac(c, A)),
            [E(this.frac(B, A)), E(this.frac(c, B)), E(this.frac(A, c)), E(this.frac(A * A - B * B, A * A))],
            `Lis $a^2 = ${A * A}$ et $b^2 = ${B * B}$ : le demi-grand axe est $a = ${A}$.`,
            '$c = \\sqrt{a^2 - b^2}$ et $e = \\frac{c}{a}$.',
            `$a = ${A}$, $b = ${B}$, $c = \\sqrt{${A * A} - ${B * B}} = \\sqrt{${c * c}} = ${c}$, donc $e = \\frac{c}{a} = ${this.frac(c, A)}$ (on a bien $0 < e < 1$).`
          );
        }
        const F = (v) => `$F(${v} ; 0)$ et $F'(-${v} ; 0)$`;
        return this._L1x(this.makeMcq(
          'L1-GEO', 3, "Foyers d'une ellipse",
          'Utiliser $c^2 = a^2 - b^2$',
          `Quels sont les foyers de l'ellipse d'équation $${eq}$ ?`,
          F(c),
          [F(A), F(B), F(Math.round(Math.sqrt(A * A + B * B)) === Math.sqrt(A * A + B * B) ? Math.sqrt(A * A + B * B) : A + B), `$F(0 ; ${c})$ et $F'(0 ; -${c})$`],
          `Ici $a^2 = ${A * A} > b^2 = ${B * B}$ : le grand axe est l'axe des abscisses.`,
          '$c = \\sqrt{a^2 - b^2}$ et les foyers sont $(\\pm c ; 0)$.',
          `$a = ${A}$, $b = ${B}$ et $c^2 = ${A * A} - ${B * B} = ${c * c}$, donc $c = ${c}$ et les foyers sont $F(${c} ; 0)$ et $F'(-${c} ; 0)$.`
        ), `(${c};0)`, "Saisir les coordonnées (x ; y) du foyer d'abscisse positive, par exemple (4;0).");
      }
      if (fam === 'hyperbole') {
        const [A, B, c] = this.randChoice(hyp);
        const eq = `\\frac{x^2}{${A * A}} - \\frac{y^2}{${B * B}} = 1`;
        const askAs = this.randInt(0, 1) === 1;
        if (askAs) {
          const As = (p) => `$y = ${p}x$ et $y = -${p}x$`;
          return this._L1x(this.makeMcq(
            'L1-GEO', 3, "Asymptotes d'une hyperbole",
            'Lire les asymptotes $y = \\pm \\frac{b}{a}x$',
            `Quelles sont les asymptotes de l'hyperbole d'équation $${eq}$ ?`,
            As(this.frac(B, A)),
            [As(this.frac(A, B)), As(this.frac(B * B, A * A)), As(this.frac(c, A)), '$x = ' + A + '$ et $x = -' + A + '$'],
            'Les asymptotes de $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ ont pour équation $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0$.',
            `Ici $a = ${A}$ et $b = ${B}$ ; factorise $\\frac{x^2}{a^2} - \\frac{y^2}{b^2}$.`,
            `$\\frac{x^2}{${A * A}} - \\frac{y^2}{${B * B}} = 0 \\iff \\left(\\frac{x}{${A}} - \\frac{y}{${B}}\\right)\\left(\\frac{x}{${A}} + \\frac{y}{${B}}\\right) = 0 \\iff y = \\pm ${this.frac(B, A)}x$.`
          ), this._L1in([B, A]), 'Les asymptotes sont les droites y = mx et y = -mx avec m > 0 : saisir m.');
        }
        const E = (v) => `$e = ${v}$`;
        return this.makeMcq(
          'L1-GEO', 3, "Excentricité d'une hyperbole",
          'Utiliser $c^2 = a^2 + b^2$ et $e = \\frac{c}{a}$',
          `Quelle est l'excentricité de l'hyperbole d'équation $${eq}$ ?`,
          E(this.frac(c, A)),
          [E(this.frac(B, A)), E(this.frac(A, c)), E(this.frac(c, B)), E(this.frac(A * A + B * B, A * A))],
          'Pour une hyperbole, $c^2 = a^2 + b^2$.',
          '$e = \\frac{c}{a} > 1$.',
          `$a = ${A}$, $b = ${B}$ et $c = \\sqrt{${A * A} + ${B * B}} = ${c}$, donc $e = \\frac{c}{a} = ${this.frac(c, A)}$.`
        );
      }
      const [a0, b0, n] = this.randChoice(triples.slice(0, 8));
      const a = a0 * this.randChoice([1, -1]);
      const b = b0 * this.randChoice([1, -1]);
      const c = this.randInt(-9, 9);
      const x0 = this.randInt(-5, 5);
      const y0 = this.randInt(-5, 5);
      const v = a * x0 + b * y0 + c;
      if (v === 0) return this.generateL1_GEO(3);
      const t = R.Q(-v, n * n);
      const hx = R.add(R.Q(x0), R.mul(t, R.Q(a)));
      const hy = R.add(R.Q(y0), R.mul(t, R.Q(b)));
      const H = (X, Y) => `$H\\left(${R.s(X)} ; ${R.s(Y)}\\right)$`;
      const t2 = R.Q(v, n * n);
      return this._L1x(this.makeMcq(
        'L1-GEO', 3, 'Projeté orthogonal sur une droite',
        'Paramétrer la perpendiculaire et l\'intersecter avec la droite',
        `Dans un repère orthonormé, déterminer le projeté orthogonal $H$ du point $M${pt(x0, y0)}$ sur la droite $\\mathcal{D} : ${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0$.`,
        H(hx, hy),
        [H(R.add(R.Q(x0), R.mul(t2, R.Q(a))), R.add(R.Q(y0), R.mul(t2, R.Q(b)))), H(R.add(R.Q(x0), R.mul(t, R.Q(b))), R.add(R.Q(y0), R.mul(t, R.Q(a)))), H(hy, hx), H(R.add(R.Q(x0), R.mul(R.Q(-v, n), R.Q(a))), R.add(R.Q(y0), R.mul(R.Q(-v, n), R.Q(b))))],
        `Le vecteur $\\vec{n}${pt(a, b)}$ est normal à $\\mathcal{D}$ : cherche $H$ sous la forme $H = M + t\\,\\vec{n}$.`,
        `Remplace les coordonnées de $M + t\\,\\vec{n}$ dans l'équation de $\\mathcal{D}$ : tu obtiens une équation du premier degré en $t$.`,
        `$H = M + t\\,\\vec{n} = (${this.poly([[x0, ''], [a, 't']])} ; ${this.poly([[y0, ''], [b, 't']])})$ appartient à $\\mathcal{D}$ si $${v} + ${a * a + b * b}t = 0$, soit $t = ${R.s(t)}$. Donc $H\\left(${R.s(hx)} ; ${R.s(hy)}\\right)$.`.replace('+ -', '- ')
      ), this._L1tup([hx, hy]), 'Saisir les coordonnées (x ; y) de H, par exemple (2;-1/5).');
    }
    if (Math.random() < 0.45) return this._L1GEO_polar();
    const isEll = this.randInt(0, 2) > 0;
    const [A, B, c] = this.randChoice(isEll ? ell.slice(0, 6) : hyp.slice(0, 6));
    const h = this.randInt(-4, 4);
    const k = this.randInt(-4, 4);
    const al = B * B;
    const be = isEll ? A * A : -A * A;
    const cst = al * h * h + be * k * k - A * A * B * B;
    const eq = `${this.poly([[al, 'x^2'], [be, 'y^2'], [-2 * al * h, 'x'], [-2 * be * k, 'y'], [cst, '']])} = 0`;
    const nat = isEll ? 'Ellipse' : 'Hyperbole';
    const other = isEll ? 'Hyperbole' : 'Ellipse';
    const S = (n, x, y, e) => `${n} de centre $\\Omega(${x} ; ${y})$ et d'excentricité $${e}$`;
    const e = this.frac(c, A);
    const sqx = h === 0 ? 'x^2' : `(${this.poly([[1, 'x'], [-h, '']])})^2`;
    const sqy = k === 0 ? 'y^2' : `(${this.poly([[1, 'y'], [-k, '']])})^2`;
    return this.makeMcq(
      'L1-GEO', 4, "Réduction d'une conique",
      'Compléter les carrés pour identifier nature, centre et excentricité',
      `Dans un repère orthonormé, on considère la courbe d'équation $${eq}$. Quelle est sa nature ?`,
      S(nat, h, k, e),
      [S(nat, -h, -k, e), S(other, h, k, e), S(nat, h, k, this.frac(B, A)), S(nat, k, h, e), S(nat, h, k, this.frac(c, B)), S(other, -h, -k, e)],
      'Factorise les termes en $x$ et en $y$ puis complète les carrés.',
      `Tu dois obtenir une équation réduite $\\frac{(x - x_0)^2}{a^2} ${isEll ? '+' : '-'} \\frac{(y - y_0)^2}{b^2} = 1$ ; le signe entre les deux carrés donne la nature.`,
      `$${al}${sqx} ${isEll ? '+' : '-'} ${A * A}${sqy} = ${A * A * B * B}$, soit $\\frac{${sqx}}{${A * A}} ${isEll ? '+' : '-'} \\frac{${sqy}}{${B * B}} = 1$ : ${isEll ? 'ellipse' : 'hyperbole'} de centre $\\Omega(${h} ; ${k})$ avec $a = ${A}$, $b = ${B}$, $c = \\sqrt{${A * A} ${isEll ? '-' : '+'} ${B * B}} = ${c}$ et $e = \\frac{c}{a} = ${e}$.`
    );
  },
_L1GEO_polar() {
    const R = this._L1Q();
    const nat = (e) => (e[0] < e[1] ? 'une ellipse' : e[0] === e[1] ? 'une parabole' : 'une hyperbole');
    if (this.randInt(0, 1) === 0) {
      const D = this.randChoice([2, 3, 4, 5]);
      let E = this.randNonZero(-8, 8);
      if (Math.abs(E) === D && Math.random() < 0.5) E = E > 0 ? E + 1 : E - 1;
      const N = this.randInt(1, 9) * (this.randInt(0, 1) ? 1 : D);
      const e = R.Q(Math.abs(E), D); const p = R.Q(N, D);
      const opt = (ee, pp) => `$e = ${R.s(ee)}$ et $p = ${R.s(pp)}$`;
      const den = `${D} ${E < 0 ? '-' : '+'} ${this.coefStr(Math.abs(E), '\\cos\\theta')}`;
      return this._L1x(this.makeMcq(
        'L1-GEO', 4, "Équation polaire d'une conique",
        'Écrire l\'équation polaire d\'une conique et en lire l\'excentricité',
        `Dans un repère orthonormé d'origine $O$, une conique de foyer $O$ a pour équation polaire $r = \\dfrac{${N}}{${den}}$. Déterminer son excentricité $e$ et son paramètre $p$ (forme $r = \\frac{p}{1 + e\\cos(\\theta - \\theta_0)}$).`,
        opt(e, p),
        [opt(R.Q(D, Math.abs(E)), p), opt(e, R.Q(N)), opt(R.Q(Math.abs(E)), R.Q(N)), opt(p, e)],
        'Divise le numérateur et le dénominateur par le terme constant du dénominateur.',
        `On obtient $r = \\dfrac{p}{1 ${E < 0 ? '-' : '+'} e\\cos\\theta}$ ; un signe $-$ correspond à $\\theta_0 = \\pi$ (et $e > 0$).`,
        `En divisant par $${D}$ : $r = \\dfrac{${R.s(p)}}{1 ${E < 0 ? '-' : '+'} ${this.coefStr(R.s(e), '\\cos\\theta')}}$ ${E < 0 ? '$= \\dfrac{p}{1 + e\\cos(\\theta - \\pi)}$ ' : ''}donc $e = ${R.s(e)}$ et $p = ${R.s(p)}$. Comme $e ${e[0] < e[1] ? '< 1' : e[0] === e[1] ? '= 1' : '> 1'}$, la conique est ${nat(e)}.`
      ), this._L1tup([e, p]), 'Saisir (e ; p), par exemple (1/2;3).');
    }
    const e = this.randChoice([R.Q(1, 2), R.Q(1, 3), R.Q(2, 3), R.Q(1), R.Q(2), R.Q(3, 2), R.Q(3), R.Q(3, 4)]);
    const d = this.randInt(1, 9);
    const p = R.mul(e, R.Q(d));
    const eq = (pp, ee, sg) => `$r = \\dfrac{${R.s(pp)}}{1 ${sg} ${this.coefStr(R.s(ee), '\\cos\\theta')}}$`;
    return this._L1x(this.makeMcq(
      'L1-GEO', 4, "Équation polaire d'une conique",
      'Écrire l\'équation polaire d\'une conique connaissant son excentricité',
      `Dans un repère orthonormé d'origine $O$, on considère la conique de foyer $O$, de directrice $\\mathcal{D} : x = ${d}$ et d'excentricité $e = ${R.s(e)}$. Déterminer son équation polaire.`,
      eq(p, e, '+'),
      [eq(p, e, '-'), eq(R.Q(d), e, '+'), eq(R.mul(R.Q(d), R.Q(e[1], e[0])), e, '+'), eq(e, R.Q(d), '+')],
      'Pour $M(r\\cos\\theta ; r\\sin\\theta)$, écris $OM = e \\times d(M, \\mathcal{D})$.',
      `Ici $d(M, \\mathcal{D}) = ${d} - r\\cos\\theta$ (on se place du côté de $\\mathcal{D}$ où se trouve le foyer) ; isole $r$.`,
      `$r = e(${d} - r\\cos\\theta) \\iff r(1 + e\\cos\\theta) = ${d === 1 ? '' : d}e$, d'où $r = \\dfrac{p}{1 + e\\cos\\theta}$ avec $p = ${d === 1 ? 'e' : `${d}e`} = ${R.s(p)}$. Comme $e ${e[0] < e[1] ? '< 1' : e[0] === e[1] ? '= 1' : '> 1'}$, c'est ${nat(e)}.`
    ), this._L1in(p), 'L\'équation s\'écrit r = p / (1 + e cos θ) : saisir le paramètre p (fraction irréductible), par exemple 3/2.');
  },
_L1GEO_psa(tier) {
    return { 1: { p: 0.34, f: [this._PSA_geoOrth] }, 4: { p: 0.34, f: [this._PSA_geoConique] } }[tier] || null;
  },
_PSA_geoOrth() {
    const a = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]), c = this.randNonZero(-5, 5), t = this.randNonZero(-3, 3), d = this.randNonZero(-5, 5);
    const b = -a * t, m = c * t - d, k = a * d + b * c;
    return this.makeExact('L1-GEO', 1, 'Orthogonalité de deux vecteurs', 'Traduire l\'orthogonalité par le produit scalaire',
      `Dans un repère orthonormé, on considère $\\vec{u}\\,(${a} ; ${b})$ et $\\vec{v}\\,(m ${this.formatSign(d)} ; ${c})$, où $m$ est un réel.\n**Pour quelle valeur de $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils orthogonaux ?**`,
      String(m),
      'Dans un repère orthonormé, $\\vec{u}\\,(x ; y)$ et $\\vec{v}\\,(x\' ; y\')$ sont orthogonaux si et seulement si $xx\' + yy\' = 0$.',
      `$\\vec{u} \\cdot \\vec{v} = ${a}(m ${this.formatSign(d)}) ${this.formatSign(b * c)}$, qui doit être nul.`,
      `$\\vec{u} \\cdot \\vec{v} = ${this.coefStr(a, 'm')}${k === 0 ? '' : ` ${this.formatSign(k)}`} = 0$ donne $m = ${m}$.`,
      { instruction: 'Saisir la valeur de m (nombre entier).' });
  },
_PSA_geoConique() {
    const A = this.randInt(1, 3);
    let C;
    do { C = this.randChoice([-3, -2, -1, 1, 2, 3]); } while (C === A);
    const h = this.randNonZero(-4, 4), k = this.randNonZero(-4, 4);
    const Rv = C > 0 ? this.randInt(1, 12) : this.randNonZero(-9, 9);
    const F = A * h * h + C * k * k - Rv;
    const cA = A === 1 ? '' : String(A);
    const cC = `${C < 0 ? '-' : '+'} ${Math.abs(C) === 1 ? '' : Math.abs(C)}`;
    return this.makeExact('L1-GEO', 4, 'Centre d\'une conique', 'Réduire l\'équation d\'une conique',
      `Dans un repère orthonormé, on considère la conique $\\mathcal{C}$ d'équation $${this.poly([[A, 'x^2'], [C, 'y^2'], [-2 * A * h, 'x'], [-2 * C * k, 'y'], [F, '']])} = 0$.\n**Déterminer les coordonnées $(h ; k)$ de son centre.**`,
      `(${h};${k})`,
      'Regroupe les termes en $x$ et en $y$, puis complète les carrés séparément pour écrire l\'équation sous la forme $A(x - h)^2 + C(y - k)^2 = R$.',
      `Regroupe : $${cA}(x^2 ${this.formatSign(-2 * h)}x) ${cC}(y^2 ${this.formatSign(-2 * k)}y)${F === 0 ? '' : ` ${this.formatSign(F)}`} = 0$.`,
      `En complétant les carrés : $${cA}(x ${this.formatSign(-h)})^2 ${cC}(y ${this.formatSign(-k)})^2 = ${Rv}$. C'est une ${C > 0 ? 'ellipse' : 'hyperbole'} de centre $(${h} ; ${k})$.`,
      { instruction: 'Saisir les coordonnées (h;k), par exemple (2;-1).' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L1-GEO"] = "b74c2e";
