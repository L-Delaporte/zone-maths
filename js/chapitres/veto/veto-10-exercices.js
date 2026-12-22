// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
generateL2_PRE(tier) {
    const more = this._L23_more('L2PRE', tier);
    if (more) return more;
    const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    const rv = () => [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    if (tier === 1) {
      const quads = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [1, 12, 12, 17], [8, 9, 12, 17], [2, 5, 14, 15]];
      const qd = this.randChoice(quads);
      const u = this.shuffleArray(qd.slice(0, 3)).map((x) => x * this.randChoice([1, -1]));
      const N = qd[3];
      const abs = u.reduce((s, x) => s + Math.abs(x), 0);
      return this.makeMcq('L2-PRE', 1, 'Norme euclidienne',
        'Calculer la norme associée au produit scalaire canonique',
        `Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, calculer la norme de $u = ${this._L2_tuple(u)}$.`,
        `$\\|u\\| = ${N}$`,
        [`$\\|u\\| = ${N * N}$`, `$\\|u\\| = ${abs}$`, `$\\|u\\| = \\sqrt{${abs}}$`, `$\\|u\\| = ${N + 1}$`],
        '$\\|u\\| = \\sqrt{\\langle u, u \\rangle}$.',
        '$\\langle u, u \\rangle = x^2 + y^2 + z^2$.',
        `$\\|u\\|^2 = ${u.map((x) => this.paren(x) + '^2').join(' + ')} = ${N * N}$, donc $\\|u\\| = ${N}$.`
      );
    }
    if (tier === 2 || tier === 3) {
      let u, v, s;
      do { u = rv(); v = rv(); s = dot(u, v); } while (u.every((x) => x === 0) || s === 0 || (u[0] * v[1] - u[1] * v[0] === 0 && u[1] * v[2] - u[2] * v[1] === 0 && u[0] * v[2] - u[2] * v[0] === 0));
      const n2 = dot(u, u);
      const proj = u.map((x) => s * x);
      if (tier === 2) {
        const ans = `$p(v) = ${this._L2_fracVec(proj, n2)}$`;
        return this._L23_mcq('L2-PRE', 2, 'Projection orthogonale sur une droite',
          'Calculer $p(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$',
          `Dans $\\mathbb{R}^3$ euclidien canonique, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Calculer le projeté orthogonal de $v = ${this._L2_tuple(v)}$ sur $D$.`,
          ans,
          [`$p(v) = ${this._L2_fracVec(u.map((x) => s * x), 1)}$`, `$p(v) = ${this._L2_fracVec(v.map((x) => s * x), dot(v, v))}$`, `$p(v) = ${this._L2_fracVec(v.map((x, i) => x * n2 - proj[i]), n2)}$`, `$p(v) = ${this._L2_fracVec(proj.map((x) => -x), n2)}$`],
          'Le projeté sur $\\mathrm{Vect}(u)$ est $\\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$.',
          `$\\langle u, v \\rangle = ${s}$ et $\\|u\\|^2 = ${n2}$.`,
          `$p(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u = ${this.frac(s, n2)} \\cdot ${this._L2_tuple(u)}$, soit ${ans}.`,
          '(' + proj.map((x) => { const g = this.gcd(Math.abs(x), n2) || 1; return n2 / g === 1 ? String(x / g) : `${x / g}/${n2 / g}`; }).join(';') + ')',
          'Saisir les coordonnées (x;y;z) de p(v), en fractions irréductibles.'
        );
      }
      const w = v.map((x, i) => x * n2 - proj[i]);
      const ans = `$w_2 = ${this._L2_fracVec(w, n2)}$`;
      return this.makeMcq('L2-PRE', 3, 'Procédé de Gram-Schmidt',
        'Orthogonaliser une famille libre de deux vecteurs',
        `Dans $\\mathbb{R}^3$ euclidien canonique, on applique le procédé de Gram-Schmidt (sans normaliser) à $(u_1, u_2)$ avec $u_1 = ${this._L2_tuple(u)}$ et $u_2 = ${this._L2_tuple(v)}$ : $w_1 = u_1$. Que vaut $w_2$ ?`,
        ans,
        [`$w_2 = ${this._L2_fracVec(v.map((x, i) => x * n2 + proj[i]), n2)}$`, `$w_2 = ${this._L2_fracVec(proj, n2)}$`, `$w_2 = ${this._L2_fracVec(v.map((x, i) => x - s * u[i]), 1)}$`, `$w_2 = ${this._L2_fracVec(w.map((x) => -x), n2)}$`],
        '$w_2 = u_2 - \\frac{\\langle u_2, w_1 \\rangle}{\\|w_1\\|^2} w_1$.',
        `$\\langle u_2, u_1 \\rangle = ${s}$ et $\\|u_1\\|^2 = ${n2}$.`,
        `$w_2 = ${this._L2_tuple(v)} ${s > 0 ? '-' : '+'} ${this.frac(Math.abs(s), n2)} \\cdot ${this._L2_tuple(u)} = ${this._L2_fracVec(w, n2)}$. On vérifie $\\langle w_2, w_1 \\rangle = 0$.`
      );
    }
    const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3), d = this.randNonZero(-3, 3);
    const same = Math.random() < 0.3;
    const [cc, dd] = same ? [a, b] : [c, d];
    const P = this.poly([[a, ''], [b, 'X']]);
    const Q = this.poly([[cc, ''], [dd, 'X']]);
    const num = 6 * a * cc + 3 * (a * dd + b * cc) + 2 * b * dd;
    const lhs = same ? '\\|P\\|^2' : '\\langle P, Q \\rangle';
    return this.makeMcq('L2-PRE', 4, 'Produit scalaire intégral',
      'Calculer $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$',
      same
        ? `Sur $\\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$, calculer $\\|P\\|^2$ pour $P = ${P}$.`
        : `Sur $\\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$, calculer $\\langle P, Q \\rangle$ pour $P = ${P}$ et $Q = ${Q}$.`,
      `$${lhs} = ${this.frac(num, 6)}$`,
      [this.frac(num, 3), this.frac(6 * a * cc + 3 * (a * dd + b * cc) + 3 * b * dd, 6), this.frac(num + 6, 6), this.frac(a * cc + b * dd, 1), this.frac(a * cc + a * dd + b * cc + b * dd, 1), this.frac(2 * a * cc + (a * dd + b * cc) + b * dd, 2), this.frac(-num, 6)].map((x) => `$${lhs} = ${x}$`),
      'Développe $P(t)Q(t)$ puis intègre terme à terme sur $[0 ; 1]$.',
      'Utilise $\\int_0^1 t^k \\, dt = \\frac{1}{k + 1}$ pour $k = 0, 1, 2$.',
      `$${same ? 'P(t)^2' : 'P(t)Q(t)'} = ${this.polyX([b * dd, a * dd + b * cc, a * cc], 't')}$, donc $${lhs} = ${this.poly([[a * cc, ''], [this.frac(a * dd + b * cc, 2), ''], [this.frac(b * dd, 3), '']])} = ${this.frac(num, 6)}$.`
    );
  },
_L2_tuple(v) {
    return '(' + v.join(', ') + ')';
  },
_L2_fracVec(nums, den) {
    return '(' + nums.map((x) => this.frac(x, den)).join(', ') + ')';
  },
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
  },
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
  },
_L2PRE_fams(tier) {
    return {
      1: [this._L2PRE_orthParam, this._L2PRE_gram],
      2: [this._L2PRE_isPS, this._L2PRE_distLine],
      3: [this._L2PRE_distPlane, this._L2PRE_projPlane],
      4: [this._L2PRE_lsq, this._L2PRE_gramDet]
    }[tier];
  },
_L23_fin(n, d) {
    return this.frac(n, d).replace(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/, '$1$2/$3');
  },
_L2PRE_orthParam() {
    let u, v, m;
    do {
      u = [this.randInt(-4, 4), this.randInt(-4, 4), this.randChoice([-2, -1, 1, 2])];
      v = [this.randInt(-4, 4), this.randInt(-4, 4)];
      m = -(u[0] * v[0] + u[1] * v[1]) / u[2];
    } while (!Number.isInteger(m) || (u[0] === 0 && u[1] === 0) || (v[0] === 0 && v[1] === 0) || m === 0);
    return this.makeMcq('L2-PRE', 1, 'Orthogonalité dans $\\mathbb{R}^3$ euclidien',
      'Traduire l\'orthogonalité par un produit scalaire nul',
      `Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, pour quelle valeur de $m$ les vecteurs $u = ${this._L2_tuple(u)}$ et $v = (${v[0]}, ${v[1]}, m)$ sont-ils orthogonaux ?`,
      `$m = ${m}$`,
      [-m, m + 1, u[0] * v[0] + u[1] * v[1], this.frac(u[2], u[0] * v[0] + u[1] * v[1] || 1)].map((x) => `$m = ${x}$`),
      '$u \\perp v \\iff \\langle u, v \\rangle = 0$.',
      '$\\langle u, v \\rangle = u_1 v_1 + u_2 v_2 + u_3 v_3$ est une expression affine en $m$.',
      `$\\langle u, v \\rangle = ${this.poly([[u[0] * v[0] + u[1] * v[1], ''], [u[2], 'm']])}$, nul pour $m = ${m}$.`
    );
  },
_L2PRE_gram() {
    let a, b, c;
    do { a = this.randInt(1, 5); b = this.randInt(-3, 3); c = this.randInt(1, 5); } while (a * c - b * b <= 0 || b === 0);
    const u = [this.randInt(-3, 3), this.randInt(-3, 3)], v = [this.randInt(-3, 3), this.randInt(-3, 3)];
    if (u.every((x) => x === 0)) u[0] = 1;
    if (v.every((x) => x === 0)) v[1] = 1;
    const ip = (x, y) => a * x[0] * y[0] + b * (x[0] * y[1] + x[1] * y[0]) + c * x[1] * y[1];
    const ans = ip(u, v);
    const form = this.poly([[a, 'x_1y_1'], [b, 'x_1y_2'], [b, 'x_2y_1'], [c, 'x_2y_2']]);
    return this.makeMcq('L2-PRE', 1, 'Calcul dans un produit scalaire non canonique',
      'Calculer avec un produit scalaire défini par une matrice symétrique',
      `Sur $\\mathbb{R}^2$, on considère le produit scalaire $\\langle x, y \\rangle = ${form}$. Calculer $\\langle u, v \\rangle$ pour $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$.`,
      `$\\langle u, v \\rangle = ${ans}$`,
      [u[0] * v[0] + u[1] * v[1], a * u[0] * v[0] + c * u[1] * v[1], ans + b * (u[0] * v[1] + u[1] * v[0]), -ans].map((x) => `$\\langle u, v \\rangle = ${x}$`),
      'Remplace $(x_1, x_2)$ par les coordonnées de $u$ et $(y_1, y_2)$ par celles de $v$.',
      `La matrice de ce produit scalaire est $${this._L2_pm([[a, b], [b, c]])}$ : $\\langle u, v \\rangle = {}^{t}U S V$, où $U$ et $V$ sont les colonnes des coordonnées de $u$ et $v$.`,
      `$\\langle u, v \\rangle = ${this.paren(a)} \\times ${this.paren(u[0])} \\times ${this.paren(v[0])} + ${this.paren(b)} \\times ${this.paren(u[0])} \\times ${this.paren(v[1])} + ${this.paren(b)} \\times ${this.paren(u[1])} \\times ${this.paren(v[0])} + ${this.paren(c)} \\times ${this.paren(u[1])} \\times ${this.paren(v[1])} = ${ans}$.`
    );
  },
_L2PRE_isPS() {
    const kind = this.randChoice(['ok', 'sym', 'pos', 'deg']);
    let a, b, b2, c;
    for (;;) {
      a = this.randInt(-2, 5); c = this.randInt(-2, 5); b = this.randInt(-3, 3); b2 = b;
      if (kind === 'sym') { b2 = b + this.randChoice([-2, -1, 1, 2]); if (a > 0 && c > 0) break; continue; }
      const D = a * c - b * b;
      if (kind === 'ok' && a > 0 && D > 0 && b !== 0) break;
      if (kind === 'pos' && D < 0 && b !== 0 && (a > 0 || c > 0)) break;
      if (kind === 'deg' && D === 0 && a > 0 && b !== 0) break;
    }
    const form = this.poly([[a, 'x_1y_1'], [b, 'x_1y_2'], [b2, 'x_2y_1'], [c, 'x_2y_2']]);
    const S = {
      ok: 'C\'est un produit scalaire',
      sym: 'Ce n\'est pas un produit scalaire : $\\varphi$ n\'est pas symétrique',
      pos: 'Ce n\'est pas un produit scalaire : $\\varphi(x, x)$ prend des valeurs strictement négatives',
      deg: 'Ce n\'est pas un produit scalaire : $\\varphi$ est positive mais pas définie'
    };
    const D = a * c - b * b;
    const sol = {
      ok: `$\\varphi$ est bilinéaire et symétrique, de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$ avec $s_{11} = ${a} > 0$ et $\\det(S) = ${D} > 0$ : les deux valeurs propres sont strictement positives, $\\varphi$ est définie positive. C'est un produit scalaire.`,
      sym: `Le coefficient de $x_1y_2$ ($${b}$) diffère de celui de $x_2y_1$ ($${b2}$) : $\\varphi(e_1, e_2) \\neq \\varphi(e_2, e_1)$, donc $\\varphi$ n'est pas symétrique.`,
      pos: `$\\varphi$ est symétrique de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$, mais $\\det(S) = ${D} < 0$ : $S$ a une valeur propre strictement négative, et $\\varphi(x, x) < 0$ pour un vecteur propre associé.`,
      deg: `$\\varphi$ est symétrique de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$, avec $\\det(S) = 0$ et $\\mathrm{Tr}(S) > 0$ : $\\varphi$ est positive mais il existe $x \\neq 0$ (dans $\\ker S$) avec $\\varphi(x, x) = 0$.`
    };
    const q = this.makeMcq('L2-PRE', 2, 'Reconnaître un produit scalaire',
      'Vérifier qu\'une forme bilinéaire est un produit scalaire',
      `Sur $\\mathbb{R}^2$, on pose $\\varphi(x, y) = ${form}$. Que peut-on dire de $\\varphi$ ?`,
      S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
      'Un produit scalaire est une forme bilinéaire symétrique définie positive.',
      'Vérifie la symétrie (coefficients de $x_1y_2$ et $x_2y_1$), puis le signe des valeurs propres de la matrice $S$ (trace et déterminant).',
      sol[kind]
    );
    q.keepMcq = true;
    return q;
  },
_L2PRE_distLine() {
    let u, v, s, n2;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
    } while (n2 === 0 || s === 0 || (v[0] * n2 - s * u[0] === 0 && v[1] * n2 - s * u[1] === 0 && v[2] * n2 - s * u[2] === 0));
    const v2 = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
    const num = v2 * n2 - s * s;
    return this.makeMcq('L2-PRE', 2, 'Distance à une droite vectorielle',
      'Calculer la distance associée à une projection orthogonale',
      `Dans $\\mathbb{R}^3$ euclidien canonique, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Calculer le carré de la distance de $v = ${this._L2_tuple(v)}$ à $D$, c'est-à-dire $d(v, D)^2$.`,
      `$d(v, D)^2 = ${this.frac(num, n2)}$`,
      [this.frac(s * s, n2), this.frac(v2 * n2 + s * s, n2), String(v2), this.frac(num, n2 * n2), this.frac(v2 * n2 - s, n2)].map((x) => `$d(v, D)^2 = ${x}$`),
      '$d(v, D) = \\|v - p_D(v)\\|$ où $p_D(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$.',
      'Par Pythagore : $d(v, D)^2 = \\|v\\|^2 - \\frac{\\langle u, v \\rangle^2}{\\|u\\|^2}$.',
      `$\\|v\\|^2 = ${v2}$, $\\langle u, v \\rangle = ${s}$, $\\|u\\|^2 = ${n2}$. Donc $d(v, D)^2 = ${v2} - \\frac{${s * s}}{${n2}} = ${this.frac(num, n2)}$.`
    );
  },
_L2PRE_distPlane() {
    let n, v, s;
    do {
      n = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
      s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
    } while (n.filter((x) => x !== 0).length < 2 || s === 0);
    n = this._L2PRE_normal(n);
    s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
    const n2 = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
    const eq = this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
    return this.makeMcq('L2-PRE', 3, 'Distance à un plan vectoriel',
      'Utiliser un vecteur normal pour calculer une distance',
      `Dans $\\mathbb{R}^3$ euclidien canonique, soit le plan $P : ${eq} = 0$ et $v = ${this._L2_tuple(v)}$. Calculer $d(v, P)^2$.`,
      `$d(v, P)^2 = ${this.frac(s * s, n2)}$`,
      [this.frac(Math.abs(s), n2), this.frac(s * s, n2 * n2), String(s * s), this.frac((v[0] ** 2 + v[1] ** 2 + v[2] ** 2) * n2 - s * s, n2)].map((x) => `$d(v, P)^2 = ${x}$`),
      `$n = ${this._L2_tuple(n)}$ est normal à $P$ : la distance à $P$ est la norme du projeté de $v$ sur $\\mathrm{Vect}(n)$.`,
      '$d(v, P) = \\frac{|\\langle n, v \\rangle|}{\\|n\\|}$.',
      `$\\langle n, v \\rangle = ${s}$ et $\\|n\\|^2 = ${n2}$, donc $d(v, P)^2 = \\frac{\\langle n, v \\rangle^2}{\\|n\\|^2} = ${this.frac(s * s, n2)}$.`
    );
  },
_L2PRE_normal(n) {
    const nz = n.filter((x) => x !== 0);
    if (!nz.length) return n;
    const g = nz.map(Math.abs).reduce((d, x) => this.gcd(d, x)) * Math.sign(nz[0]);
    return n.map((x) => x / g + 0);
  },
_L2PRE_projPlane() {
    let n, v, s, n2;
    do {
      n = this._L2PRE_normal([this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)]);
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2]; n2 = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
    } while (n.filter((x) => x !== 0).length < 2 || s === 0);
    const p = v.map((x, i) => x * n2 - s * n[i]);
    const T = (w, d) => `$p(v) = ${this._L23_tup(w.map((x) => this.frac(x, d)))}$`;
    const eq = this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
    return this._L23_mcq('L2-PRE', 3, 'Projection orthogonale sur un plan',
      'Calculer $p_P(v) = v - \\frac{\\langle n, v \\rangle}{\\|n\\|^2} n$',
      `Dans $\\mathbb{R}^3$ euclidien canonique, calculer le projeté orthogonal $p(v)$ de $v = ${this._L2_tuple(v)}$ sur le plan $P : ${eq} = 0$.`,
      T(p, n2),
      [T(n.map((x) => s * x), n2), T(v.map((x, i) => x * n2 + s * n[i]), n2), T(v.map((x, i) => x - s * n[i]), 1), T(p.map((x) => -x), n2)],
      `$n = ${this._L2_tuple(n)}$ est normal à $P$ : $v$ se décompose en sa projection sur $P$ et sa projection sur $\\mathrm{Vect}(n)$.`,
      '$p_P(v) = v - \\frac{\\langle n, v \\rangle}{\\|n\\|^2} n$.',
      `$\\langle n, v \\rangle = ${s}$, $\\|n\\|^2 = ${n2}$, donc $p(v) = ${this._L2_tuple(v)} ${s > 0 ? '-' : '+'} ${this.frac(Math.abs(s), n2)} ${this._L2_tuple(n)} = ${this._L23_tup(p.map((x) => this.frac(x, n2)))}$ ; on vérifie que $p(v)$ satisfait l'équation de $P$.`,
      `(${p.map((x) => this._L23_fin(x, n2)).join(';')})`, 'Saisir les coordonnées de p(v) sous la forme (x;y;z), fractions acceptées (par exemple (1/3;-2;5/3)).'
    );
  },
_L2PRE_lsq() {
    let al, be;
    do { al = this.randInt(-3, 3); be = this.randInt(-2, 2); } while (al === 0 && be === 0);
    const bN = 10 * al + 9 * be, bD = 10;
    const aN = -5 * al - 6 * be, aD = 30;
    const T = (x, y) => `$(a ; b) = ${this._L23_tup([x, y])}$`;
    const f = this.poly([[al, 't^2'], [be, 't^3']]);
    const fin = (n, d) => this._L23_fin(n, d);
    return this._L23_mcq('L2-PRE', 4, 'Meilleure approximation affine en moyenne quadratique',
      'Projeter orthogonalement sur $\\mathbb{R}_1[X]$ (équations normales)',
      `Sur $\\mathcal{C}([0 ; 1])$ muni de $\\langle f, g \\rangle = \\int_0^1 f(t) g(t) \\, dt$, on cherche le projeté orthogonal $p(t) = a + bt$ de $f(t) = ${f}$ sur $\\mathbb{R}_1[X]$. Donner $(a ; b)$.`,
      T(this.frac(aN, aD), this.frac(bN, bD)),
      [T(this.frac(-aN, aD), this.frac(bN, bD)), T(this.frac(4 * al + 3 * be, 12), 0), T(this.frac(aN, aD), this.frac(al + be, 1)), T(this.frac(bN, bD), this.frac(aN, aD))],
      '$f - p$ doit être orthogonal à $1$ et à $t$ : $\\langle f - p, 1 \\rangle = 0$ et $\\langle f - p, t \\rangle = 0$.',
      '$\\int_0^1 t^k \\, dt = \\frac{1}{k + 1}$ : les équations normales forment un système $2 \\times 2$ en $(a, b)$.',
      `Les équations normales s'écrivent $a + \\frac{b}{2} = \\int_0^1 f = ${this.frac(4 * al + 3 * be, 12)}$ et $\\frac{a}{2} + \\frac{b}{3} = \\int_0^1 t f(t) \\, dt = ${this.frac(5 * al + 4 * be, 20)}$. On obtient $b = ${this.frac(bN, bD)}$ et $a = ${this.frac(aN, aD)}$.`,
      `(${fin(aN, aD)};${fin(bN, bD)})`, 'Saisir (a;b), fractions irréductibles acceptées.'
    );
  },
_L2PRE_gramDet() {
    let u, v, w;
    do {
      u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    } while (w.every((x) => x === 0));
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const G = [[dot(u, u), dot(u, v)], [dot(u, v), dot(v, v)]];
    const ans = G[0][0] * G[1][1] - G[0][1] ** 2;
    return this.makeMcq('L2-PRE', 4, 'Déterminant de Gram',
      'Relier le déterminant de Gram à l\'aire d\'un parallélogramme',
      `Dans $\\mathbb{R}^3$ euclidien canonique, soit $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Calculer le déterminant de Gram $G(u, v) = \\det \\begin{pmatrix} \\langle u, u \\rangle & \\langle u, v \\rangle \\\\ \\langle v, u \\rangle & \\langle v, v \\rangle \\end{pmatrix}$, carré de l'aire du parallélogramme construit sur $u$ et $v$.`,
      `$G(u, v) = ${ans}$`,
      [G[0][0] * G[1][1] + G[0][1] ** 2, G[0][0] * G[1][1], G[0][0] * G[1][1] - G[0][1], Math.abs(w[0]) + Math.abs(w[1]) + Math.abs(w[2])].map((x) => `$G(u, v) = ${x}$`),
      'Calcule les trois produits scalaires $\\langle u, u \\rangle$, $\\langle u, v \\rangle$ et $\\langle v, v \\rangle$.',
      '$G(u, v) = \\|u\\|^2 \\|v\\|^2 - \\langle u, v \\rangle^2$ ; c\'est aussi $\\|u \\wedge v\\|^2$, où $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$ est le produit vectoriel.',
      `$\\|u\\|^2 = ${G[0][0]}$, $\\|v\\|^2 = ${G[1][1]}$, $\\langle u, v \\rangle = ${G[0][1]}$, donc $G(u, v) = ${G[0][0]} \\times ${G[1][1]} - ${this.paren(G[0][1])}^2 = ${ans}$. Contrôle : $u \\wedge v = ${this._L2_tuple(w)}$ et $\\|u \\wedge v\\|^2 = ${ans}$.`
    );
  }
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TGSX_vec(v) {
    return `(${v.join(' ; ')})`;
  },
_TGSX_dot(u, v) {
    return u.reduce((s, x, i) => s + x * v[i], 0);
  },
_TGSX_cross(u, v) {
    return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  },
_TGSX_colin(u, v) {
    return this._TGSX_cross(u, v).every((x) => x === 0);
  },
_TGSX_randVec(min = -3, max = 3) {
    let v;
    do { v = [this.randInt(min, max), this.randInt(min, max), this.randInt(min, max)]; } while (v.every((x) => x === 0));
    return v;
  },
_TGSX_sqrt(n) {
    if (n === 0) return '0';
    let k = 1; let m = n;
    for (let d = 2; d * d <= m; d++) { while (m % (d * d) === 0) { m /= d * d; k *= d; } }
    if (m === 1) return String(k);
    return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
  },
_TGSX_cases(P, u, v = 't') {
    return `\\begin{cases} x = ${this.poly([[P[0], ''], [u[0], v]])} \\\\ y = ${this.poly([[P[1], ''], [u[1], v]])} \\\\ z = ${this.poly([[P[2], ''], [u[2], v]])} \\end{cases}`;
  },
_TGSX_sp(pairs) {
    let out = '';
    for (const [x, y] of pairs) {
      if (x === 0 || y === 0) continue;
      const t = `${Math.abs(x)} \\times ${this.paren(y)}`;
      out += out ? (x < 0 ? ' - ' : ' + ') + t : (x < 0 ? '-' : '') + t;
    }
    return out || '0';
  },
_TGSX_minus(v, x0) {
    return x0 === 0 ? v : `${v} - ${this.paren(x0)}`;
  },
gen_TG1(tier) {
    const xq = this._lyX('TG1', tier, [4, 3, 2, 2][tier - 1]); if (xq) return xq;
    const V = (v) => this._TGSX_vec(v);
    if (tier === 1) {
      const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
      let u;
      do { u = this._TGSX_randVec(-4, 4); } while (u.filter((x) => x !== 0).length < 2);
      const onLine = (P) => this._TGSX_colin([P[0] - A[0], P[1] - A[1], P[2] - A[2]], u);
      const fam = this.randInt(1, 4);
      if (fam === 1) {
        const ans = `$${this._TGSX_cases(A, u)}$`;
        const cands = [];
        if (!(this._TGSX_colin(A, u) && onLine(u))) cands.push(`$${this._TGSX_cases(u, A)}$`);
        const i = u.findIndex((x) => x !== 0);
        const u2 = [...u]; u2[i] = -u2[i];
        if (!this._TGSX_colin(u2, u)) cands.push(`$${this._TGSX_cases(A, u2)}$`);
        const P3 = [A[1], A[0], A[2]];
        if (!onLine(P3)) cands.push(`$${this._TGSX_cases(P3, u)}$`);
        const P4 = [-A[0], -A[1], -A[2]];
        if (!onLine(P4)) cands.push(`$${this._TGSX_cases(P4, u)}$`);
        const u5 = [u[1], u[0], u[2]];
        if (!this._TGSX_colin(u5, u)) cands.push(`$${this._TGSX_cases(A, u5)}$`);
        cands.push(`$${this.poly([[u[0], 'x'], [u[1], 'y'], [u[2], 'z']])} = 0$`);
        return this.makeMcq('TG1', 1, 'Représentation paramétrique d\'une droite de l\'espace',
          "Écrire une représentation paramétrique à partir d'un point et d'un vecteur directeur",
          `Dans un repère de l'espace, on considère la droite $D$ passant par $A${V(A)}$ et de vecteur directeur $\\vec{u}${V(u)}$. Laquelle de ces écritures est une représentation paramétrique de $D$ (avec $t \\in \\mathbb{R}$) ?`,
          ans, cands,
          "$M(x ; y ; z) \\in D$ si et seulement s'il existe un réel $t$ tel que $\\overrightarrow{AM} = t\\vec{u}$.",
          "Les termes constants sont les coordonnées de $A$, les coefficients de $t$ celles de $\\vec{u}$.",
          `$\\overrightarrow{AM} = t\\vec{u}$ donne $x - x_A = t x_u$, etc. D'où ${ans} avec $t \\in \\mathbb{R}$.`
        );
      }
      if (fam === 2) {
        const t0 = this.randChoice([-3, -2, -1, 2, 3]);
        const P = A.map((x, i) => x + t0 * u[i]);
        const cands = [
          V(A.map((x, i) => x - t0 * u[i])),
          V(u.map((x, i) => x + t0 * A[i])),
          V(A.map((x, i) => x + (t0 + 1) * u[i])),
          V(A.map((x, i) => t0 * x + u[i]))
        ].map((s) => `$M${s}$`);
        return this.makeMcq('TG1', 1, 'Point d\'une droite de paramètre donné',
          "Calculer les coordonnées d'un point à partir d'une représentation paramétrique",
          `La droite $D$ admet pour représentation paramétrique $${this._TGSX_cases(A, u)}$, $t \\in \\mathbb{R}$. Quelles sont les coordonnées du point $M$ de $D$ de paramètre $t = ${t0}$ ?`,
          `$M${V(P)}$`, cands,
          "Remplace $t$ par sa valeur dans chacune des trois équations.",
          `Calcule par exemple $y = ${this.poly([[A[1], ''], [u[1], 't']])}$ pour $t = ${t0}$.`,
          `Avec $t = ${t0}$ : ` + ['x', 'y', 'z'].map((c, i) => (u[i] === 0 ? `$${c} = ${P[i]}$` : `$${c} = ${(A[i] === 0 ? '' : A[i] + ' + ') + this.paren(u[i]) + ' \\times ' + this.paren(t0)} = ${P[i]}$`)).join(', ') + `. Donc $M${V(P)}$.`
        );
      }
      if (fam === 4) {
        const Mp = A.map((x, i) => x + u[i]);
        const c = ['x', 'y', 'z'];
        const j = u.findIndex((x) => x !== 0);
        const Ms = (P) => `$M'${V(P)}$`;
        const cands = [A.map((x, i) => x - u[i]), u.map((x, i) => x - A[i]), [A[0] + u[0], A[1] + u[1], A[2] - u[2]], [A[1] + u[0], A[0] + u[1], A[2] + u[2]], A.map((x, i) => x + 2 * u[i])]
          .filter((P) => P.some((x, i) => x !== Mp[i])).map(Ms);
        return this.makeMcq('TG1', 1, 'Image d\'un point par une translation de l\'espace',
          "Calculer les coordonnées de l'image d'un point par une translation",
          `Dans un repère de l'espace, on donne le point $M${V(A)}$ et le vecteur $\\vec{u}${V(u)}$. Quelles sont les coordonnées de l'image $M'$ de $M$ par la translation de vecteur $\\vec{u}$ ?`,
          Ms(Mp), cands,
          "$M'$ est défini par l'égalité $\\overrightarrow{MM'} = \\vec{u}$.",
          `Par exemple, $${c[j]}_{M'} = ${A[j]} + ${this.paren(u[j])}$ ; fais de même pour les autres coordonnées.`,
          `$\\overrightarrow{MM'} = \\vec{u}$ donne ${[0, 1, 2].map((i) => `$${c[i]}_{M'} = ${A[i]}${u[i] === 0 ? '' : ` + ${this.paren(u[i])} = ${Mp[i]}`}$`).join(', ')}. Donc $M'${V(Mp)}$.`
        );
      }
      const B = [this.randInt(-5, 5), this.randInt(-5, 5), this.randInt(-5, 5)];
      if (B.every((x, i) => x === A[i])) B[0] += 1;
      const AB = B.map((x, i) => x - A[i]);
      return this.makeMcq('TG1', 1, 'Coordonnées d\'un vecteur de l\'espace',
        "Calculer $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$",
        `Dans un repère de l'espace, on donne $A${V(A)}$ et $B${V(B)}$. Quelles sont les coordonnées du vecteur $\\overrightarrow{AB}$ ?`,
        `$\\overrightarrow{AB}${V(AB)}$`,
        [`$\\overrightarrow{AB}${V(AB.map((x) => -x))}$`, `$\\overrightarrow{AB}${V(A.map((x, i) => x + B[i]))}$`, `$\\overrightarrow{AB}${V([AB[0], AB[1], -AB[2]])}$`, `$\\overrightarrow{AB}${V([AB[1], AB[0], AB[2]])}$`],
        "On soustrait les coordonnées de l'origine $A$ à celles de l'extrémité $B$.",
        "$\\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$.",
        `$\\overrightarrow{AB}(${[0, 1, 2].map((i) => this._TGSX_minus(String(B[i]), A[i])).join(' ; ')})$, soit $\\overrightarrow{AB}${V(AB)}$.`
      );
    }
    if (tier === 2) {
      const r2 = Math.random();
      if (r2 < 0.34) {
        const [kn, kd] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 2], [-1, 2], [2, 1], [-1, 1], [3, 4]]);
        const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        let AB;
        do { AB = [this.randInt(-2, 2) * kd, this.randInt(-2, 2) * kd, this.randInt(-2, 2) * kd]; } while (AB.filter((x) => x !== 0).length < 2);
        const B = A.map((x, i) => x + AB[i]);
        const M = A.map((x, i) => x + kn * AB[i] / kd);
        const kt = kd === 1 ? (kn === 1 ? '' : kn === -1 ? '-' : String(kn)) : this.frac(kn, kd);
        const Ms = (P) => `$M${V(P)}$`;
        return this.makeMcq('TG1', 2, 'Point défini par une égalité vectorielle',
          'Traduire une égalité vectorielle en coordonnées',
          `Dans un repère de l'espace, on donne $A${V(A)}$ et $B${V(B)}$. Déterminer les coordonnées du point $M$ tel que $\\overrightarrow{AM} = ${kt}\\overrightarrow{AB}$.`,
          Ms(M),
          [B.map((x, i) => x + kn * AB[i] / kd), A.map((x, i) => kn * AB[i] / kd + 0 * x), A.map((x, i) => x - kn * AB[i] / kd), B.map((x, i) => x - kn * AB[i] / kd)]
            .filter((P) => P.some((x, i) => x !== M[i])).map(Ms),
          'Calcule d\'abord les coordonnées de $\\overrightarrow{AB}$.',
          `$\\overrightarrow{AM} = ${kt}\\overrightarrow{AB}$ s'écrit $x_M - x_A = ${kt === '-' ? '-' : kt + ' \\times '}(x_B - x_A)$, et de même pour $y$ et $z$.`,
          `$\\overrightarrow{AB}${V(AB)}$, donc $\\overrightarrow{AM}${V(AB.map((x) => kn * x / kd))}$ et $M = A + \\overrightarrow{AM}$ : $M${V(M)}$.`
        );
      }
      if (r2 < 0.67) {
        let u;
        do { u = this._TGSX_randVec(-4, 4); } while (u.some((x) => x === 0));
        const k = this.randChoice([-3, -2, 2, 3]);
        const pos = this.randInt(0, 2);
        const v = u.map((x) => k * x);
        const m = v[pos];
        const vs = v.map((x, i) => (i === pos ? 'm' : String(x)));
        return this.makeMcq('TG1', 2, 'Vecteurs colinéaires de l\'espace',
          "Déterminer un paramètre pour que deux vecteurs soient colinéaires",
          `On donne $\\vec{u}${V(u)}$ et $\\vec{v}(${vs.join(' ; ')})$. Pour quelle valeur du réel $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires ?`,
          `$m = ${m}$`,
          [`$m = ${u[pos]}$`, `$m = ${-m}$`, `$m = ${m + k}$`, `$m = ${k}$`],
          "Deux vecteurs sont colinéaires s'il existe un réel $k$ tel que $\\vec{v} = k\\vec{u}$.",
          "Détermine $k$ grâce aux coordonnées connues, puis déduis $m$.",
          `Les coordonnées connues donnent $k = ${k}$ (par exemple $${v[(pos + 1) % 3]} = ${k} \\times ${this.paren(u[(pos + 1) % 3])}$). Il faut donc $m = ${k} \\times ${this.paren(u[pos])} = ${m}$.`
        );
      }
      const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      let AB;
      do { AB = this._TGSX_randVec(-3, 3); } while (AB.filter((x) => x !== 0).length < 2);
      const B = A.map((x, i) => x + AB[i]);
      const aligned = this.randInt(0, 1) === 1;
      const k = this.randChoice([-2, -1, 2, 3]);
      let AC = AB.map((x) => k * x);
      if (!aligned) {
        const i = this.randInt(0, 2);
        AC = [...AC]; AC[i] += this.randChoice([-1, 1]);
        if (this._TGSX_colin(AC, AB)) AC[(i + 1) % 3] += 1;
      }
      const C = A.map((x, i) => x + AC[i]);
      const no = 'Non, les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires';
      const yes = (kk) => `Oui, car $\\overrightarrow{AC} = ${this.coefStr(kk, '\\overrightarrow{AB}')}$`;
      const ans = aligned ? yes(k) : no;
      const others = [-2, -1, 2, 3, -3].filter((x) => !aligned || x !== k).map(yes);
      if (aligned) others.unshift(no);
      return this.makeMcq('TG1', 2, 'Alignement de trois points de l\'espace',
        "Tester la colinéarité de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$",
        `On donne $A${V(A)}$, $B${V(B)}$ et $C${V(C)}$. Les points $A$, $B$ et $C$ sont-ils alignés ?`,
        ans, others.slice(0, 4),
        "Calcule les coordonnées de $\\overrightarrow{AB}$ et de $\\overrightarrow{AC}$.",
        "Cherche un réel $k$ tel que $\\overrightarrow{AC} = k\\overrightarrow{AB}$ pour les trois coordonnées à la fois.",
        `$\\overrightarrow{AB}${V(AB)}$ et $\\overrightarrow{AC}${V(AC)}$. ` + (aligned
          ? `On constate que $\\overrightarrow{AC} = ${this.coefStr(k, '\\overrightarrow{AB}')}$ : les vecteurs sont colinéaires et les points $A$, $B$, $C$ sont alignés.`
          : 'Aucun réel $k$ ne vérifie $\\overrightarrow{AC} = k\\overrightarrow{AB}$ pour les trois coordonnées : les points ne sont pas alignés.')
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.45) {
        const i = this.randInt(0, 2);
        const names = ['(yOz)', '(xOz)', '(xOy)']; const vn = ['x', 'y', 'z'];
        let u;
        do { u = this._TGSX_randVec(-3, 3); } while (u[i] === 0 || u.filter((x) => x !== 0).length < 2);
        const t0 = this.randNonZero(-3, 3);
        const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        A[i] = -t0 * u[i];
        const P = A.map((x, j) => x + t0 * u[j]);
        const Is = (Q) => `$I${V(Q)}$`;
        const ds = [A.map((x, j) => x - t0 * u[j]), A.map((x, j) => (j === i ? 0 : x)), A.map((x, j) => x + (t0 + 1) * u[j]), u.map((x, j) => x + t0 * A[j])]
          .filter((Q) => Q.some((x, j) => x !== P[j]));
        return this.makeMcq('TG1', 3, 'Intersection d\'une droite et d\'un plan de coordonnées',
          'Utiliser une représentation paramétrique pour trouver un point d\'intersection',
          `La droite $D$ admet pour représentation paramétrique $${this._TGSX_cases(A, u)}$, $t \\in \\mathbb{R}$. Déterminer les coordonnées du point d'intersection $I$ de $D$ avec le plan ${names[i]} d'équation $${vn[i]} = 0$.`,
          Is(P), ds.map(Is),
          `Un point de $D$ appartient au plan ${names[i]} lorsque sa coordonnée $${vn[i]}$ est nulle.`,
          `Résous $${this.poly([[A[i], ''], [u[i], 't']])} = 0$ pour trouver le paramètre $t$.`,
          `$${this.poly([[A[i], ''], [u[i], 't']])} = 0 \\iff t = ${t0}$. En remplaçant $t$ par $${t0}$ dans la représentation paramétrique, on obtient $I${V(P)}$.`
        );
      }
      let u; let v;
      do { u = this._TGSX_randVec(-2, 3); v = this._TGSX_randVec(-2, 3); } while (this._TGSX_colin(u, v));
      const al = this.randChoice([-3, -2, -1, 1, 2, 3]);
      let be;
      do { be = this.randChoice([-3, -2, -1, 1, 2, 3]); } while (be === al);
      const w = u.map((x, i) => al * x + be * v[i]);
      const comb = (a, b) => `$\\vec{w} = ${this.poly([[a, '\\vec{u}'], [b, '\\vec{v}']])}$`;
      return this._Tx(this.makeMcq('TG1', 3, 'Décomposition d\'un vecteur : coplanarité',
        "Exprimer un vecteur comme combinaison linéaire de deux autres",
        `On donne $\\vec{u}${V(u)}$, $\\vec{v}${V(v)}$ et $\\vec{w}${V(w)}$. Les vecteurs $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires. Trouver les réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$ (ce qui prouve que $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont coplanaires).`,
        comb(al, be),
        [comb(be, al), comb(-al, be), comb(al, -be), comb(al + 1, be), comb(al, be - 1)],
        "Écris le système de trois équations à deux inconnues $a$ et $b$.",
        "Résous avec deux équations, puis vérifie la troisième.",
        `On cherche $a$, $b$ tels que ${[0, 1, 2].filter((i) => u[i] || v[i]).map((i) => `$${w[i]} = ${this.poly([[u[i], 'a'], [v[i], 'b']])}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}${[0, 1, 2].some((i) => !u[i] && !v[i]) ? ' (la coordonnée nulle pour les trois vecteurs n\'impose aucune condition)' : ''}. On trouve $a = ${al}$ et $b = ${be}$, qui vérifient ${[0, 1, 2].filter((i) => u[i] || v[i]).length === 3 ? 'les trois équations' : 'ces équations'} : ${comb(al, be)}. Les trois vecteurs sont donc coplanaires.`
      ), [al, be], 'Saisir le couple (a ; b).');
    }
    if (Math.random() < 0.4) {
      let u; let v; let i; let det;
      do {
        u = this._TGSX_randVec(-3, 3); v = this._TGSX_randVec(-3, 3); i = this.randInt(0, 2);
        const [j, k] = [0, 1, 2].filter((x) => x !== i);
        det = u[j] * v[k] - u[k] * v[j];
      } while (this._TGSX_colin(u, v) || det === 0);
      const al = this.randNonZero(-3, 3); const be = this.randNonZero(-3, 3);
      const w = u.map((x, j) => al * x + be * v[j]);
      const ws = w.map((x, j) => (j === i ? 'm' : String(x)));
      const [j, k] = [0, 1, 2].filter((x) => x !== i);
      const c = ['x', 'y', 'z'];
      return this.makeMcq('TG1', 4, 'Coplanarité de trois vecteurs : paramètre',
        'Déterminer un paramètre pour que trois vecteurs soient coplanaires',
        `On donne $\\vec{u}${V(u)}$, $\\vec{v}${V(v)}$ et $\\vec{w}(${ws.join(' ; ')})$, où $m$ est un réel. Les vecteurs $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires. Pour quelle valeur de $m$ les vecteurs $\\vec{u}$, $\\vec{v}$ et $\\vec{w}$ sont-ils coplanaires ?`,
        `$m = ${w[i]}$`,
        [al * u[i] - be * v[i], be * u[i] + al * v[i], -w[i], w[i] + 1].filter((x, n, arr) => x !== w[i] && arr.indexOf(x) === n).map((x) => `$m = ${x}$`),
        'Les trois vecteurs sont coplanaires si et seulement s\'il existe des réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$.',
        `Détermine $a$ et $b$ avec les coordonnées $${c[j]}$ et $${c[k]}$, puis calcule $m$.`,
        `Le système $${w[j]} = ${this.poly([[u[j], 'a'], [v[j], 'b']])}$, $${w[k]} = ${this.poly([[u[k], 'a'], [v[k], 'b']])}$ a pour unique solution $a = ${al}$, $b = ${be}$. La coordonnée $${c[i]}$ impose alors $m = ${al} \\times ${this.paren(u[i])} + ${this.paren(be)} \\times ${this.paren(v[i])} = ${w[i]}$.`
      );
    }
    let u;
    do { u = this._TGSX_randVec(-2, 3); } while (u.filter((x) => x !== 0).length < 2);
    const kind = this.randChoice(['sec', 'sec', 'par', 'gau']);
    const P = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    let v; let A; let B;
    const t0 = this.randChoice([-2, -1, 1, 2]);
    const s0 = this.randChoice([-2, -1, 1, 2]);
    if (kind === 'par') {
      const kp = this.randChoice([-1, 2, -2]);
      v = u.map((x) => kp * x);
      A = P;
      let w;
      do { w = this._TGSX_randVec(-2, 2); } while (this._TGSX_colin(w, u));
      B = A.map((x, i) => x + w[i]);
    } else {
      do { v = this._TGSX_randVec(-2, 3); } while (this._TGSX_colin(u, v) || v.filter((x) => x !== 0).length < 2);
      A = P.map((x, i) => x - t0 * u[i]);
      if (kind === 'sec') {
        B = P.map((x, i) => x - s0 * v[i]);
      } else {
        let w;
        do { w = this._TGSX_randVec(-2, 2); } while (this._TGSX_dot(this._TGSX_cross(u, v), w) === 0);
        B = P.map((x, i) => x - s0 * v[i] + w[i]);
      }
    }
    const SEC = (Q) => `Elles sont sécantes en $I${V(Q)}$`;
    const PAR = 'Elles sont strictement parallèles';
    const GAU = 'Elles sont non coplanaires';
    const CONF = 'Elles sont confondues';
    const ans = kind === 'sec' ? SEC(P) : kind === 'par' ? PAR : GAU;
    const wrongP = P.map((x, i) => x + (i === 0 ? 1 : 0));
    const dists = [SEC(kind === 'sec' ? wrongP : A), PAR, GAU, CONF].filter((d) => d !== ans);
    let sol;
    if (kind === 'par') {
      sol = `Les vecteurs directeurs $${this._TGSX_vec(u)}$ et $${this._TGSX_vec(v)}$ sont colinéaires : les droites sont parallèles. Le point $B${V(B)}$ de $D_2$ n'appartient pas à $D_1$ (le système $\\overrightarrow{AB} = t\\vec{u}$ n'a pas de solution), donc elles sont strictement parallèles.`;
    } else {
      const cc = ['x', 'y', 'z'];
      const dd = B.map((x, n) => x - A[n]);
      const prs = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => {
        const det = v[i] * u[j] - u[i] * v[j];
        if (det === 0) return null;
        const tn = v[i] * dd[j] - dd[i] * v[j]; const sn = u[i] * dd[j] - u[j] * dd[i];
        return { i, j, det, tn, sn, ent: tn % det === 0 && sn % det === 0 };
      }).filter(Boolean);
      const pr = prs.find((p) => p.ent) || prs[0];
      const k = 3 - pr.i - pr.j;
      const eqT = (n) => `${this.poly([[u[n], 't'], [-v[n], 's']])} = ${dd[n]}`;
      const z1 = this.frac(A[k] * pr.det + pr.tn * u[k], pr.det); const z2 = this.frac(B[k] * pr.det + pr.sn * v[k], pr.det);
      const debut = `Les vecteurs directeurs $${this._TGSX_vec(u)}$ et $${this._TGSX_vec(v)}$ ne sont pas colinéaires, donc les droites ne sont pas parallèles. On égale les coordonnées : les équations en $${cc[pr.i]}$ et en $${cc[pr.j]}$ donnent le système $${eqT(pr.i)}$ et $${eqT(pr.j)}$, dont l'unique solution est $t = ${this.frac(pr.tn, pr.det)}$ et $s = ${this.frac(pr.sn, pr.det)}$.`;
      if (kind === 'sec') sol = `${debut} Pour ces valeurs, la coordonnée $${cc[k]}$ vaut $${z1}$ sur $D_1$ et $${z2}$ sur $D_2$ : l'équation en $${cc[k]}$ est vérifiée. Les droites sont donc sécantes, au point de paramètre $t = ${t0}$ sur $D_1$, c'est-à-dire en $I${V(P)}$.`;
      else sol = `${debut} Pour ces valeurs, la coordonnée $${cc[k]}$ vaut $${z1}$ sur $D_1$ et $${z2}$ sur $D_2$ : l'équation en $${cc[k]}$ n'est pas vérifiée, donc les droites n'ont aucun point commun. Elles ne sont ni parallèles ni sécantes : elles sont non coplanaires.`;
    }
    const q = this.makeMcq('TG1', 4, 'Position relative de deux droites de l\'espace',
      "Étudier parallélisme et intersection de deux droites données par des représentations paramétriques",
      `On considère les droites $D_1 : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$) et $D_2 : ${this._TGSX_cases(B, v, 's')}$ ($s \\in \\mathbb{R}$). Quelle est leur position relative ?`,
      ans, dists,
      "Compare d'abord les vecteurs directeurs : sont-ils colinéaires ?",
      "S'ils ne le sont pas, résous le système $x_1(t) = x_2(s)$, $y_1(t) = y_2(s)$, $z_1(t) = z_2(s)$.",
      sol
    );
    const ins = 'Si les droites sont sécantes, saisir les coordonnées de leur point d\'intersection sous la forme (x;y;z) ; sinon, saisir « parallèles » ou « non coplanaires ».';
    if (kind === 'sec') return this._Tx(q, P, ins);
    if (kind === 'par') return this._Tx(q, 'parallèles', ins, ['strictement parallèles', 'parallèles et non confondues', 'parallèles et distinctes', 'parallèles distinctes']);
    return this._Tx(q, 'non coplanaires', ins, ['ni parallèles ni sécantes']);
  },
gen_TG2(tier) {
    const xq = this._lyX('TG2', tier, [3, 4, 3, 2][tier - 1]); if (xq) return xq;
    const V = (v) => this._TGSX_vec(v);
    const planEq = (n, d) => `${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0`;
    if (tier === 1) {
      let n;
      do { n = this._TGSX_randVec(-5, 5); } while (n.filter((x) => x !== 0).length < 2);
      const d = this.randInt(-9, 9);
      const r1 = Math.random();
      if (r1 < 0.33) {
        const i = [0, 1, 2].filter((j) => n[j] !== 0)[this.randInt(0, n.filter((x) => x !== 0).length - 1)];
        const P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        P[i] = 0;
        const rest = this._TGSX_dot(n, P) + d;
        const m = this.frac(-rest, n[i]);
        const Ps = P.map((x, j) => (j === i ? 'm' : String(x)));
        const vn = ['x', 'y', 'z'];
        return this.makeMcq('TG2', 1, 'Coordonnée manquante d\'un point d\'un plan',
          'Utiliser une équation cartésienne pour compléter les coordonnées d\'un point',
          `Le point $M(${Ps.join(' ; ')})$ appartient au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$. Déterminer $m$.`,
          `$m = ${m}$`,
          [this.frac(rest, n[i]), this.frac(-rest + 2 * d, n[i]), String(-rest), this.frac(-rest, n[i]) === String(-rest) ? String(rest) : this.frac(-rest - 1, n[i])].filter((x, j, arr) => x !== m && arr.indexOf(x) === j).map((x) => `$m = ${x}$`),
          'Un point appartient au plan si et seulement si ses coordonnées vérifient l\'équation.',
          `Remplace $x$, $y$, $z$ par les coordonnées de $M$ (avec $${vn[i]} = m$) et résous l'équation d'inconnue $m$.`,
          `En remplaçant : $${this.poly([[n[i], 'm'], [rest, '']])} = 0$, donc $m = ${m}$.`
        );
      }
      if (r1 < 0.66) {
        const cands = [[n[1], n[0], n[2]], [n[0], n[1], d], [n[0] + 1, n[1], n[2]], [-n[0], n[1], n[2]], [n[2], n[1], n[0]]]
          .filter((c) => !c.every((x) => x === 0) && !this._TGSX_colin(c, n)).map((c) => `$\\vec{n}${V(c)}$`);
        return this.makeMcq('TG2', 1, 'Vecteur normal à un plan',
          "Lire un vecteur normal sur une équation cartésienne",
          `Quel vecteur normal au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$ lit-on directement sur cette équation ?`,
          `$\\vec{n}${V(n)}$`, cands,
          "Un plan d'équation $ax + by + cz + d = 0$ admet $\\vec{n}(a ; b ; c)$ comme vecteur normal.",
          "Lis les coefficients de $x$, $y$ et $z$ (un coefficient absent vaut $0$).",
          `Les coefficients de $x$, $y$, $z$ sont $${n[0]}$, $${n[1]}$ et $${n[2]}$ : $\\vec{n}${V(n)}$ est normal à $\\mathcal{P}$.`
        );
      }
      const val = (P) => this._TGSX_dot(n, P) + d;
      let P;
      let guard = 0;
      do {
        P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        const i = n.findIndex((x) => Math.abs(x) === 1);
        if (i >= 0) { P[i] = 0; P[i] = -(this._TGSX_dot(n, P) + d) * n[i]; }
        guard++;
      } while (val(P) !== 0 && guard < 50);
      if (val(P) !== 0) {
        n[0] = 1; P[0] = 0; P[0] = -(this._TGSX_dot(n, P) + d);
      }
      const cands = [];
      for (let k = 0; k < 400 && cands.length < 4; k++) {
        const Q = P.map((x) => x + this.randInt(-3, 3));
        const opt = `$${V(Q).replace(/^/, 'M')}$`;
        if (val(Q) !== 0 && !cands.includes(opt)) cands.push(opt);
      }
      return this.makeMcq('TG2', 1, 'Point appartenant à un plan',
        "Vérifier qu'un point appartient à un plan par substitution",
        `Lequel de ces points appartient au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$ ?`,
        `$M${V(P)}$`, cands,
        "Remplace $x$, $y$, $z$ par les coordonnées du point.",
        "Le point appartient au plan si et seulement si on obtient $0$.",
        `$${this._TGSX_sp([[n[0], P[0]], [n[1], P[1]], [n[2], P[2]]])}${d ? ' ' + this.formatSign(d) : ''} = 0$ : le point $M${V(P)}$ appartient à $\\mathcal{P}$.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(1, 4);
      const u = this._TGSX_randVec(-4, 4);
      if (fam === 4) {
        const variante = this.randInt(0, 2);
        const uu = '\\|\\vec{u}\\|'; const vv = '\\|\\vec{v}\\|';
        const pl = '\\|\\vec{u} + \\vec{v}\\|'; const mo = '\\|\\vec{u} - \\vec{v}\\|';
        let a = 0; let b = 0; let c = 0; let q = 0;
        if (variante === 2) {
          c = this.randInt(2, 9);
          do { q = this.randInt(2, 9); } while (q === c);
        } else {
          do {
            a = this.randInt(2, 7); b = this.randInt(2, 7);
            c = this.randInt(Math.abs(a - b) + 1, a + b - 1);
          } while (c * c === a * a + b * b);
        }
        const num = [c * c - a * a - b * b, a * a + b * b - c * c, c * c - q * q][variante];
        const den = variante === 2 ? 4 : 2;
        const somme = variante === 2 ? c * c + q * q : a * a + b * b + c * c;
        const sansCarres = [c - a - b, a + b - c, c - q][variante];
        const res = `$\\vec{u} \\cdot \\vec{v} = ${this.frac(num, den)}$`;
        const donnees = [
          `$${uu} = ${a}$, $${vv} = ${b}$ et $${pl} = ${c}$`,
          `$${uu} = ${a}$, $${vv} = ${b}$ et $${mo} = ${c}$`,
          `$${pl} = ${c}$ et $${mo} = ${q}$`
        ][variante];
        const formule = [
          `\\vec{u} \\cdot \\vec{v} = \\frac{${pl}^2 - ${uu}^2 - ${vv}^2}{2}`,
          `\\vec{u} \\cdot \\vec{v} = \\frac{${uu}^2 + ${vv}^2 - ${mo}^2}{2}`,
          `\\vec{u} \\cdot \\vec{v} = \\frac{${pl}^2 - ${mo}^2}{4}`
        ][variante];
        const calcul = [
          `\\frac{1}{2}(${c * c} - ${a * a} - ${b * b})`,
          `\\frac{1}{2}(${a * a} + ${b * b} - ${c * c})`,
          `\\frac{1}{4}(${c * c} - ${q * q})`
        ][variante];
        return this.makeMcq('TG2', 2, 'Formules de polarisation',
          "Calculer un produit scalaire à partir de normes",
          `Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs de l'espace tels que ${donnees}. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
          res,
          [num, this.frac(-num, den), this.frac(somme, den), this.frac(sansCarres, den), this.frac(num, den === 2 ? 4 : 2)].map((x) => `$\\vec{u} \\cdot \\vec{v} = ${x}$`),
          `Choisis la formule de polarisation adaptée aux normes données : $${formule}$.`,
          "Remplace chaque norme par sa valeur en pensant à l'élever au carré.",
          `$${formule} = ${calcul} = ${this.frac(num, den)}$.`
        );
      }
      if (fam === 1) {
        const v = this._TGSX_randVec(-4, 4);
        const dot = this._TGSX_dot(u, v);
        return this.makeMcq('TG2', 2, 'Produit scalaire dans un repère orthonormé',
          "Calculer $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$",
          `Dans un repère orthonormé, calculer $\\vec{u} \\cdot \\vec{v}$ pour $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
          [`$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${u[0] * v[0] + u[1] * v[1] - u[2] * v[2]}$`, `$\\vec{u} \\cdot \\vec{v} = ${u[0] + v[0] + u[1] + v[1] + u[2] + v[2]}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot + 2}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot - 3}$`],
          "Formule : $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$.",
          "Attention aux signes des produits.",
          `$\\vec{u} \\cdot \\vec{v} = ${this._TGSX_sp([[u[0], v[0]], [u[1], v[1]], [u[2], v[2]]]) === '0' ? '0' : `${this._TGSX_sp([[u[0], v[0]], [u[1], v[1]], [u[2], v[2]]])} = ${dot}`}$.`
        );
      }
      if (fam === 2) {
        const c = this.randChoice([-2, -1, 1, 2]);
        const uu = [u[0] || this.randNonZero(-4, 4), u[1], c];
        let x; let y;
        do { x = this.randInt(-4, 4); y = this.randInt(-4, 4); } while (uu[0] * x + uu[1] * y === 0);
        const s = uu[0] * x + uu[1] * y;
        const m = this.frac(-s, c);
        return this.makeMcq('TG2', 2, 'Vecteurs orthogonaux',
          "Traduire l'orthogonalité par un produit scalaire nul",
          `Dans un repère orthonormé, on donne $\\vec{u}${V(uu)}$ et $\\vec{v}(${x} ; ${y} ; m)$. Pour quelle valeur de $m$ les vecteurs sont-ils orthogonaux ?`,
          `$m = ${m}$`,
          [`$m = ${this.frac(s, c)}$`, `$m = ${this.frac(-s, -c + (c === 1 ? 2 : 1))}$`, `$m = ${this.frac(-s + 1, c)}$`, `$m = ${s}$`],
          "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
          "Écris le produit scalaire en fonction de $m$ et résous l'équation du premier degré.",
          `$\\vec{u} \\cdot \\vec{v} = ${this._TGSX_sp([[uu[0], x], [uu[1], y]]).replace(/^0$/, '')}${(uu[0] * x || uu[1] * y) ? (c < 0 ? ' - ' : ' + ') + this.coefStr(Math.abs(c), 'm') : this.coefStr(c, 'm')} = ${this.poly([[s, ''], [c, 'm']])}$. Il est nul pour $m = ${m}$.`
        );
      }
      const n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
      const r = this._TGSX_sqrt(n2);
      return this.makeMcq('TG2', 2, 'Norme d\'un vecteur de l\'espace',
        "Calculer $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$ en repère orthonormé",
        `Dans un repère orthonormé, calculer la norme du vecteur $\\vec{u}${V(u)}$.`,
        `$\\|\\vec{u}\\| = ${r}$`,
        [`$\\|\\vec{u}\\| = ${n2}$`, `$\\|\\vec{u}\\| = ${this._TGSX_sqrt(Math.abs(u[0] + u[1] + u[2]) || 7)}$`, `$\\|\\vec{u}\\| = ${Math.abs(u[0]) + Math.abs(u[1]) + Math.abs(u[2])}$`, `$\\|\\vec{u}\\| = ${this._TGSX_sqrt(n2 + 1)}$`],
        "$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$.",
        "Simplifie la racine si possible.",
        `$\\|\\vec{u}\\| = \\sqrt{${u.map((x) => this.paren(x) + '^2').join(' + ')}} = \\sqrt{${n2}}${r === `\\sqrt{${n2}}` ? '' : ' = ' + r}$.`
      );
    }
    if (tier === 3) {
      const r3 = Math.random();
      if (r3 < 0.2) {
        let w;
        do { w = this._TGSX_randVec(-3, 3); } while (w.filter((x) => x !== 0).length < 2);
        const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        const I = A.map((x, i) => x + w[i]);
        const B = A.map((x, i) => x + 2 * w[i]);
        const signe = w.find((x) => x !== 0) > 0 ? 1 : -1;
        const pgcdW = Math.abs(w.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
        const nm = w.map((x) => (signe * x) / pgcdW);
        const cst = -this._TGSX_dot(nm, I);
        const eq = (dd) => `$${planEq(nm, dd)}$`;
        const cands = [eq(-this._TGSX_dot(nm, A)), eq(-this._TGSX_dot(nm, B)), eq(-cst), eq(cst + 1)];
        if (!I.every((x) => x === 0) && !this._TGSX_colin(I, nm)) cands.push(`$${planEq(I, -this._TGSX_dot(I, nm))}$`);
        const qMed = this.makeMcq('TG2', 3, 'Plan médiateur d\'un segment',
          "Déterminer une équation du plan médiateur d'un segment",
          `Dans un repère orthonormé, on donne $A${V(A)}$ et $B${V(B)}$. Déterminer une équation cartésienne du plan médiateur de $[AB]$.`,
          eq(cst), cands,
          "Le plan médiateur de $[AB]$ passe par le milieu de $[AB]$ et admet $\\overrightarrow{AB}$ comme vecteur normal.",
          "Calcule le milieu $I$, prends un vecteur normal colinéaire à $\\overrightarrow{AB}$ à coordonnées simples, puis détermine $d$ avec $I$.",
          `Le milieu de $[AB]$ est $I${V(I)}$ et $\\overrightarrow{AB}${V(w.map((x) => 2 * x))}$ est colinéaire à $\\vec{n}${V(nm)}$, normal au plan médiateur. Une équation est de la forme $${this.poly([[nm[0], 'x'], [nm[1], 'y'], [nm[2], 'z']])} + d = 0$, et $I$ appartient au plan : $${this._TGSX_dot(nm, I)} + d = 0$, donc $d = ${cst}$. D'où ${eq(cst)}.`
        );
        return cst === 0 ? qMed : this._Tx(qMed, cst, `Avec $\\vec{n}${V(nm)}$ (colinéaire à $\\overrightarrow{AB}$) comme vecteur normal, l'équation s'écrit $${this.poly([[nm[0], 'x'], [nm[1], 'y'], [nm[2], 'z']])} + d = 0$ : saisir $d$.`);
      }
      if (r3 < 0.4) {
        let u;
        do { u = this._TGSX_randVec(-2, 2); } while (u.filter((x) => x !== 0).length < 2);
        const kind = this.randChoice(['perp', 'orth', 'sec', 'nc']);
        let v;
        if (kind === 'perp' || kind === 'orth') {
          let r;
          do { r = this._TGSX_randVec(-1, 1); v = this._TGSX_cross(u, r); } while (v.every((x) => x === 0));
          const g = Math.abs(v.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
          v = v.map((x) => x / g);
        } else {
          do { v = this._TGSX_randVec(-2, 2); } while (this._TGSX_colin(u, v) || this._TGSX_dot(u, v) === 0);
        }
        const P = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
        const a = this.randChoice([-2, -1, 1, 2]);
        const b = this.randChoice([-2, -1, 1, 2]);
        const A = P.map((x, i) => x + a * u[i]);
        let B = P.map((x, i) => x + b * v[i]);
        if (kind === 'orth' || kind === 'nc') {
          const c = this._TGSX_cross(u, v);
          let delta;
          do { delta = this._TGSX_randVec(-2, 2); } while (this._TGSX_dot(c, delta) === 0);
          B = B.map((x, i) => x + delta[i]);
        }
        const D = B.map((x, i) => x - A[i]);
        let i = 0; let j = 1;
        const det = (p, q) => v[p] * u[q] - u[p] * v[q];
        if (det(i, j) === 0) { j = 2; if (det(i, j) === 0) { i = 1; } }
        const k = [0, 1, 2].find((m) => m !== i && m !== j);
        const dt = det(i, j);
        const tN = -D[i] * v[j] + v[i] * D[j];
        const sN = u[i] * D[j] - u[j] * D[i];
        const noms = ['x', 'y', 'z'];
        const dot = this._TGSX_dot(u, v);
        const L = { perp: 'Elles sont orthogonales et sécantes (donc perpendiculaires)', orth: 'Elles sont orthogonales et non coplanaires', sec: 'Elles sont sécantes et non orthogonales', nc: 'Elles sont non coplanaires et non orthogonales' };
        const debut = `Des vecteurs directeurs sont $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$, non colinéaires : les droites ne sont pas parallèles. De plus $\\vec{u} \\cdot \\vec{v} = ${dot}` + (dot === 0 ? '$ : les droites sont orthogonales. ' : ' \\neq 0$ : les droites ne sont pas orthogonales. ');
        const systeme = `En égalant les coordonnées, les équations en $${noms[i]}$ et $${noms[j]}$ donnent $t = ${this.frac(tN, dt)}$ et $s = ${this.frac(sN, dt)}$. `;
        const fin = (kind === 'perp' || kind === 'sec')
          ? `L'équation en $${noms[k]}$ est alors vérifiée : les droites sont sécantes au point de coordonnées $${V(P)}$.`
          : `L'équation en $${noms[k]}$ n'est alors pas vérifiée (d'un côté $${this.frac(A[k] * dt + tN * u[k], dt)}$, de l'autre $${this.frac(B[k] * dt + sN * v[k], dt)}$) : les droites n'ont aucun point commun. N'étant ni parallèles ni sécantes, elles sont non coplanaires.`;
        return this.makeMcq('TG2', 3, 'Position relative de deux droites',
          "Reconnaître des droites orthogonales, sécantes ou non coplanaires",
          `Dans un repère orthonormé, on considère les droites $d : ${this._TGSX_cases(A, u, 't')}$ et $d' : ${this._TGSX_cases(B, v, 's')}$, où $t$ et $s$ sont des réels. Quelle est leur position relative ?`,
          L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
          "L'orthogonalité se lit sur le produit scalaire des vecteurs directeurs, que les droites se coupent ou non.",
          "Pour chercher un point commun, égale les trois coordonnées et résous le système d'inconnues $t$ et $s$.",
          debut + systeme + fin
        );
      }
      if (this.randInt(0, 1) === 0) {
        let n;
        do { n = this._TGSX_randVec(-4, 4); } while (n.filter((x) => x !== 0).length < 2);
        let A;
        do { A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (this._TGSX_dot(n, A) === 0);
        const d = -this._TGSX_dot(n, A);
        const eq = (dd) => `$${planEq(n, dd)}$`;
        const cands = [eq(-d), eq(d + 1), `$${planEq(A, -this._TGSX_dot(A, n))}$`, `$${planEq(n, 0)}$`, eq(d - 2)]
          .filter((c) => c !== eq(d));
        return this._Tx(this.makeMcq('TG2', 3, 'Équation cartésienne d\'un plan',
          "Déterminer l'équation d'un plan connaissant un point et un vecteur normal",
          `Déterminer une équation cartésienne du plan $\\mathcal{P}$ passant par $A${V(A)}$ et de vecteur normal $\\vec{n}${V(n)}$.`,
          eq(d), cands,
          "Le plan a une équation de la forme $ax + by + cz + d = 0$ où $(a ; b ; c)$ sont les coordonnées de $\\vec{n}$.",
          "Détermine $d$ en écrivant que $A$ appartient au plan.",
          `$\\mathcal{P} : ${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} + d = 0$. Comme $A \\in \\mathcal{P}$ : $${this._TGSX_dot(n, A)} + d = 0$, donc $d = ${d}$. D'où ${eq(d)}.`
        ), d, `Avec $\\vec{n}$ comme vecteur normal, l'équation s'écrit $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} + d = 0$ : saisir $d$.`);
      }
      let n1;
      do { n1 = this._TGSX_randVec(-3, 3); } while (n1.filter((x) => x !== 0).length < 2);
      const d1 = this.randInt(-6, 6);
      const kind = this.randChoice(['perp', 'par', 'sec', 'conf']);
      let n2; let d2;
      const k = this.randChoice([-2, 2, 3]);
      if (kind === 'par' || kind === 'conf') {
        n2 = n1.map((x) => k * x);
        d2 = kind === 'conf' ? k * d1 : k * d1 + this.randChoice([-3, -1, 1, 2]);
      } else if (kind === 'perp') {
        let r;
        do { r = this._TGSX_randVec(-2, 2); n2 = this._TGSX_cross(n1, r); } while (n2.every((x) => x === 0));
        const g = Math.abs(n2.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
        n2 = n2.map((x) => x / g);
        d2 = this.randInt(-6, 6);
      } else {
        do { n2 = this._TGSX_randVec(-3, 3); } while (this._TGSX_colin(n1, n2) || this._TGSX_dot(n1, n2) === 0);
        d2 = this.randInt(-6, 6);
      }
      const L = { perp: 'Ils sont perpendiculaires', par: 'Ils sont strictement parallèles', sec: 'Ils sont sécants mais non perpendiculaires', conf: 'Ils sont confondus' };
      const dot = this._TGSX_dot(n1, n2);
      const sol = (kind === 'par' || kind === 'conf')
        ? `$\\vec{n_2} = ${k}\\vec{n_1}$ : les vecteurs normaux sont colinéaires, donc les plans sont parallèles. ` + (kind === 'conf' ? `De plus, l'équation de $\\mathcal{P}_2$ est celle de $\\mathcal{P}_1$ multipliée par $${k}$ : les plans sont confondus.` : `Mais l'équation de $\\mathcal{P}_2$ n'est pas celle de $\\mathcal{P}_1$ multipliée par $${k}$ (terme constant différent) : ils sont strictement parallèles.`)
        : `Les vecteurs normaux $\\vec{n_1}${V(n1)}$ et $\\vec{n_2}${V(n2)}$ ne sont pas colinéaires : les plans sont sécants. De plus $\\vec{n_1} \\cdot \\vec{n_2} = ${dot}$` + (dot === 0 ? ' : ils sont perpendiculaires.' : ' $\\neq 0$ : ils ne sont pas perpendiculaires.');
      return this.makeMcq('TG2', 3, 'Position relative de deux plans',
        "Comparer les vecteurs normaux de deux plans",
        `On considère les plans $\\mathcal{P}_1 : ${planEq(n1, d1)}$ et $\\mathcal{P}_2 : ${planEq(n2, d2)}$. Quelle est leur position relative ?`,
        L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
        "Lis un vecteur normal de chaque plan.",
        "Vecteurs normaux colinéaires : plans parallèles ; produit scalaire nul : plans perpendiculaires.",
        sol
      );
    }
    let n;
    do { n = this._TGSX_randVec(-2, 2); } while (n.filter((x) => x !== 0).length < 2);
    const H = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const t = this.randChoice([-2, -1, 1, 2]);
    const A = H.map((x, i) => x + t * n[i]);
    const d = -this._TGSX_dot(n, H);
    const nn = this._TGSX_dot(n, n);
    if (this.randInt(0, 1) === 0) {
      const Hs = (P) => `$H${V(P)}$`;
      return this.makeMcq('TG2', 4, 'Projeté orthogonal d\'un point sur un plan',
        "Utiliser la droite orthogonale au plan passant par le point",
        `Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${planEq(n, d)}$ et le point $A${V(A)}$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$.`,
        Hs(H),
        [Hs(H.map((x, i) => x - t * n[i])), Hs(A.map((x, i) => x + n[i] * t)), Hs(H.map((x, i) => x + n[i])), Hs(A.map((x, i) => (i === 0 ? x : x - t * n[i])))],
        "$H$ est l'intersection de $\\mathcal{P}$ et de la droite passant par $A$ de vecteur directeur $\\vec{n}$, normal au plan.",
        "Écris $H(x_A + k a ; y_A + k b ; z_A + k c)$ puis injecte dans l'équation du plan pour trouver $k$.",
        `La droite $(AH)$ a pour représentation $${this._TGSX_cases(A, n, 'k')}$. En injectant dans l'équation de $\\mathcal{P}$ : $${this._TGSX_dot(n, A) + d} + ${nn}k = 0$, donc $k = ${-t}$. D'où $H${V(H)}$.`
      );
    }
    const dist = this._TGSX_sqrt(t * t * nn);
    return this.makeMcq('TG2', 4, 'Distance d\'un point à un plan',
      "Calculer la distance $AH$ où $H$ est le projeté orthogonal de $A$",
      `Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${planEq(n, d)}$ et le point $A${V(A)}$. En déterminant le projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$, calculer la distance $AH$ de $A$ au plan.`,
      `$AH = ${dist}$`,
      [`$AH = ${t * t * nn}$`, `$AH = ${this._TGSX_sqrt(Math.abs(t) === 1 ? 2 * nn : nn)}$`, `$AH = ${this._TGSX_sqrt(t * t * nn + 1)}$`, `$AH = ${Math.abs(t * (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2])))}$`, `$AH = ${Math.abs(this._TGSX_dot(n, A) + d)}$`],
      "Le projeté $H$ s'obtient avec la droite passant par $A$ dirigée par $\\vec{n}$.",
      "Puis $AH = \\|\\overrightarrow{AH}\\|$.",
      `En paramétrant la droite $(AH)$ par $A + k\\vec{n}$ et en injectant dans l'équation du plan, on obtient $k = ${-t}$, d'où $H${V(H)}$ et $\\overrightarrow{AH}${V(n.map((x) => -t * x))}$. Ainsi $AH = \\sqrt{${t * t * nn}}${dist === `\\sqrt{${t * t * nn}}` ? '' : ' = ' + dist}$.`
    );
  },
_xTG1app(tier) {
    let u;
    do { u = this._TGSX_randVec(-3, 3); } while (u.filter((x) => x !== 0).length < 2);
    const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
    const t0 = this.randNonZero(-3, 3);
    const M = A.map((x, i) => x + t0 * u[i]);
    const i = this.randInt(0, 2);
    const j = [0, 1, 2].find((m) => m !== i && u[m] !== 0);
    const nm = ['x', 'y', 'z'];
    const Ms = M.map((x, m) => (m === i ? 'm' : String(x)));
    return this.makeExact('TG1', tier, 'Appartenance d\'un point à une droite : coordonnée manquante',
      'Utiliser une représentation paramétrique pour compléter les coordonnées d\'un point',
      `On considère la droite $d : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$). Le point $M(${Ms.join(' ; ')})$ appartient à $d$. Déterminer $m$.`,
      String(M[i]),
      'Cherche le paramètre $t$ associé à $M$ grâce à une coordonnée connue, puis déduis-en la coordonnée manquante.',
      `L'équation en $${nm[j]}$ s'écrit $${this.poly([[A[j], ''], [u[j], 't']])} = ${M[j]}$.`,
      `L'équation en $${nm[j]}$ donne $${this.poly([[A[j], ''], [u[j], 't']])} = ${M[j]}$, soit $t = ${t0}$ (on vérifie que la troisième coordonnée est cohérente). ${u[i] === 0 ? `La coordonnée en $${nm[i]}$ des points de $d$ est constante : $m = ${M[i]}$.` : `Alors $m = ${A[i]} + ${this.paren(u[i])} \\times ${this.paren(t0)} = ${M[i]}$.`}`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTG1plan(tier) {
    let u; let v;
    do { u = this._TGSX_randVec(-2, 2); v = this._TGSX_randVec(-2, 2); } while (u[0] * v[1] - u[1] * v[0] === 0);
    const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const s = this.randNonZero(-2, 2); const t = this.randNonZero(-2, 2);
    const M = A.map((x, i) => x + s * u[i] + t * v[i]);
    const V = (w) => this._TGSX_vec(w);
    const eq = (i) => `${this.poly([[u[i], 's'], [v[i], 't']])} = ${M[i] - A[i]}`;
    return this.makeExact('TG1', tier, 'Point d\'un plan défini par un point et deux vecteurs : coordonnée manquante',
      'Caractériser l\'appartenance d\'un point à un plan par une décomposition vectorielle',
      `Le plan $\\mathcal{P}$ passe par $A${V(A)}$ et a pour vecteurs directeurs $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$. Le point $M(${M[0]} ; ${M[1]} ; m)$ appartient à $\\mathcal{P}$. Déterminer $m$.`,
      String(M[2]),
      '$M \\in \\mathcal{P}$ équivaut à l\'existence de réels $s$ et $t$ tels que $\\overrightarrow{AM} = s\\vec{u} + t\\vec{v}$.',
      `Les coordonnées en $x$ et en $y$ donnent le système $${eq(0)}$ et $${eq(1)}$.`,
      `Les coordonnées en $x$ et en $y$ donnent $${eq(0)}$ et $${eq(1)}$, d'où $s = ${s}$ et $t = ${t}$. Alors $m = ${A[2]} + ${this.paren(s)} \\times ${this.paren(u[2])} + ${this.paren(t)} \\times ${this.paren(v[2])} = ${M[2]}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTG2int(tier) {
    let n; let u;
    do { n = this._TGSX_randVec(-3, 3); u = this._TGSX_randVec(-2, 2); } while (n.filter((x) => x !== 0).length < 2 || this._TGSX_dot(n, u) === 0);
    const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const t0 = this.randNonZero(-3, 3);
    const P = A.map((x, i) => x + t0 * u[i]);
    const d = -this._TGSX_dot(n, P);
    const nu = this._TGSX_dot(n, u); const c0 = this._TGSX_dot(n, A) + d;
    return this.makeExact('TG2', tier, 'Intersection d\'une droite et d\'un plan',
      'Déterminer le point d\'intersection d\'une droite et d\'un plan',
      `Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0$ et la droite $\\Delta : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$). Déterminer les coordonnées du point d'intersection de $\\Delta$ et $\\mathcal{P}$.`,
      `(${P.join(';')})`,
      'Remplace $x$, $y$ et $z$ par leurs expressions en fonction de $t$ dans l\'équation du plan.',
      `On obtient une équation du premier degré en $t$ : $${this.poly([[nu, 't'], [c0, '']])} = 0$.`,
      `En remplaçant dans l'équation de $\\mathcal{P}$ : $${this.poly([[nu, 't'], [c0, '']])} = 0$, donc $t = ${t0}$. Le point d'intersection a pour coordonnées $${this._TGSX_vec(P)}$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x;y;z).' });
  },
_xTG2projd(tier) {
    let u;
    do { u = this._TGSX_randVec(-2, 2); } while (u.filter((x) => x !== 0).length < 2);
    let w;
    do { w = this._TGSX_cross(u, this._TGSX_randVec(-1, 1)); } while (w.every((x) => x === 0) || w.some((x) => Math.abs(x) > 4));
    const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const t0 = this.randNonZero(-2, 2);
    const H = A.map((x, i) => x + t0 * u[i]); const M = H.map((x, i) => x + w[i]);
    const AM = M.map((x, i) => x - A[i]);
    const V = (z) => this._TGSX_vec(z);
    return this.makeExact('TG2', tier, 'Projeté orthogonal d\'un point sur une droite',
      'Déterminer le projeté orthogonal d\'un point sur une droite de l\'espace',
      `Dans un repère orthonormé, on considère la droite $d : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$) et le point $M${V(M)}$. Déterminer les coordonnées du projeté orthogonal $H$ de $M$ sur $d$.`,
      `(${H.join(';')})`,
      '$H$ est le point de $d$ tel que $\\overrightarrow{HM}$ soit orthogonal au vecteur directeur $\\vec{u}$ : écris $H$ en fonction de $t$, puis résous $\\overrightarrow{HM} \\cdot \\vec{u} = 0$.',
      `Avec $A${V(A)}$ et $\\vec{u}${V(u)}$ : $\\overrightarrow{AM} \\cdot \\vec{u} = ${this._TGSX_dot(AM, u)}$ et $\\|\\vec{u}\\|^2 = ${this._TGSX_dot(u, u)}$.`,
      `Un point de $d$ s'écrit $H = A + t\\vec{u}$ avec $A${V(A)}$ et $\\vec{u}${V(u)}$. $\\overrightarrow{HM} \\cdot \\vec{u} = \\overrightarrow{AM} \\cdot \\vec{u} - t\\|\\vec{u}\\|^2 = ${this._TGSX_dot(AM, u)} - ${this._TGSX_dot(u, u)}t = 0$, donc $t = ${t0}$ et $H${V(H)}$. Vérification : $\\overrightarrow{HM}${V(w)}$ et $\\overrightarrow{HM} \\cdot \\vec{u} = 0$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x;y;z).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TG1: { 3: ['_xTG1app'], 4: ['_xTG1plan'] },
TG2: { 3: ['_xTG2int'], 4: ['_xTG2projd'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {
'veto-10'(t, id) {
      const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
      const tup = (v) => `(${v.join(', ')})`;
      const cf = (k, s) => (k === 1 ? s : k === -1 ? `-${s}` : `${k}${s}`);
      const combo = (k, l) => `${cf(k, 'a')} ${l < 0 ? '-' : '+'} ${cf(Math.abs(l), 'b')}`;
      const nz = () => pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      if (t === 2) {
        const x = [nz(), nz(), nz()];
        const l = pick([2, 3, 4, 5]);
        const lx = x.map((c) => l * c);
        if (R(0, 1) === 0) {
          const flip = lx.map((c, i) => (i === 1 ? -c : c));
          const orth = [x[1], -x[0], 0];
          return Q(id, t, 'Cas d\'égalité de l\'inégalité triangulaire', 'Connaître le cas d\'égalité de l\'inégalité triangulaire',
            `Dans $\\mathbb{R}^{3}$ muni du produit scalaire usuel, on pose $x = ${tup(x)}$. Pour lequel de ces vecteurs $y$ a-t-on $\\|x + y\\| = \\|x\\| + \\|y\\|$ ?`,
            `$y = ${tup(lx)}$`,
            [`$y = ${tup(lx.map((c) => -c))}$`, `$y = ${tup(orth)}$`, `$y = ${tup(flip)}$`],
            'Pour $x \\neq 0$, l\'égalité a lieu si et seulement si $y = \\lambda x$ avec $\\lambda \\geq 0$.',
            'Écarte les vecteurs non colinéaires à $x$, puis regarde le signe du coefficient de colinéarité.',
            `$${tup(lx)} = ${l}x$ avec $${l} > 0$, donc $\\|x + y\\| = ${l + 1}\\|x\\| = \\|x\\| + \\|y\\|$. Pour $y = ${-l}x$, on a $\\|x + y\\| = ${l === 2 ? '' : l - 1}\\|x\\|$, alors que $\\|x\\| + \\|y\\| = ${l + 1}\\|x\\|$ : colinéaires de sens contraires, il n'y a pas égalité. Les deux autres vecteurs ne sont pas colinéaires à $x$.`, null);
        }
        const ans = lx[2];
        const dist = [...new Set([-ans, x[2], ans + l, ans - l, ans + 1, ans - 1].filter((v) => v !== ans))].slice(0, 3);
        return Q(id, t, 'Égalité dans l\'inégalité triangulaire', 'Utiliser le cas d\'égalité de l\'inégalité triangulaire',
          `Dans $\\mathbb{R}^{3}$ muni du produit scalaire usuel, on pose $x = ${tup(x)}$ et $y = (${lx[0]}, ${lx[1]}, m)$. Pour quelle valeur du réel $m$ a-t-on $\\|x + y\\| = \\|x\\| + \\|y\\|$ ?`,
          `$m = ${ans}$`, dist.map((v) => `$m = ${v}$`),
          'L\'égalité impose $y = \\lambda x$ avec $\\lambda \\geq 0$.',
          `La première coordonnée donne $\\lambda = \\dfrac{${lx[0]}}{${x[0]}}$.`,
          `L'égalité a lieu si et seulement si $y = \\lambda x$ avec $\\lambda \\geq 0$ (car $x \\neq 0$). Les deux premières coordonnées donnent $\\lambda = ${l} > 0$, donc $m = ${l} \\times ${x[2] < 0 ? `(${x[2]})` : x[2]} = ${ans}$.`, String(ans));
      }
      if (t !== 3) return null;
      const orthoDe = (vs, n, m) => {
        const res = [];
        const rec = (p) => {
          if (p.length === n) { if (p.some((c) => c) && vs.every((u) => dot(p, u) === 0)) res.push(p); return; }
          for (let c = -m; c <= m; c++) rec(p.concat(c));
        };
        rec([]);
        return res;
      };
      const coords = (n, m) => Array.from({ length: n }, () => R(-m, m));
      const independants = (u, v) => u.some((_, i) => u.some((_, j) => u[i] * v[j] !== u[j] * v[i]));
      const lin = (k, l, a, b) => a.map((c, i) => k * c + l * b[i]);
      const variante = R(0, 2);
      const orthogonale = variante === 0 || (variante === 2 && R(0, 1) === 0);
      const n = orthogonale ? 4 : pick([3, 4]);
      let a, b, w;
      for (;;) {
        a = coords(n, 2);
        if (a.filter((c) => c).length < 2) continue;
        if (orthogonale) {
          const cand = orthoDe([a], n, 2).filter((v) => v.filter((c) => c).length >= 2);
          if (!cand.length) continue;
          b = pick(cand);
        } else {
          b = coords(n, 2);
          if (b.filter((c) => c).length < 2 || !independants(a, b) || dot(a, b) === 0) continue;
        }
        const perp = orthoDe([a, b], n, 3);
        if (!perp.length) continue;
        w = pick(perp);
        break;
      }
      const k = pick([-2, -1, 1, 2]), l = pick([-2, -1, 1, 2]);
      const p = lin(k, l, a, b);
      const v = p.map((c, i) => c + w[i]);
      const aa = dot(a, a), bb = dot(b, b), ab = dot(a, b), va = dot(v, a), vb = dot(v, b);
      const cadre = `Dans $\\mathbb{R}^{${n}}$ muni du produit scalaire usuel, on pose $a = ${tup(a)}$, $b = ${tup(b)}$, $v = ${tup(v)}$ et $F = \\mathrm{Vect}(a, b)$.`;
      const verif = `On vérifie que $v - p_F(v) = ${tup(w)}$ est orthogonal à $a$ et à $b$.`;
      const methodeOrtho = `Comme $\\langle a, b \\rangle = 0$, on a $p_F(v) = \\dfrac{\\langle v, a \\rangle}{\\|a\\|^{2}}a + \\dfrac{\\langle v, b \\rangle}{\\|b\\|^{2}}b$.`;
      const calculOrtho = `$\\langle v, a \\rangle = ${va}$, $\\|a\\|^{2} = ${aa}$, $\\langle v, b \\rangle = ${vb}$ et $\\|b\\|^{2} = ${bb}$, donc $p_F(v) = ${combo(k, l)} = ${tup(p)}$.`;
      const systeme = `$\\begin{cases} ${cf(aa, '\\alpha')} ${ab < 0 ? '-' : '+'} ${cf(Math.abs(ab), '\\beta')} = ${va} \\\\ ${cf(ab, '\\alpha')} + ${cf(bb, '\\beta')} = ${vb} \\end{cases}$`;
      const calculSyst = `En écrivant $p_F(v) = \\alpha a + \\beta b$, les conditions $\\langle v - p_F(v), a \\rangle = 0$ et $\\langle v - p_F(v), b \\rangle = 0$ donnent ${systeme}, de solution $\\alpha = ${k}$, $\\beta = ${l}$. Donc $p_F(v) = ${combo(k, l)} = ${tup(p)}$.`;
      if (variante === 2) {
        const N = dot(w, w);
        const rad = (m) => {
          let c = 1, s = m;
          for (let f = 2; f * f <= s; f++) while (s % (f * f) === 0) { s /= f * f; c *= f; }
          if (s === 1) return { tex: String(c), inp: String(c) };
          return { tex: `${c === 1 ? '' : c}\\sqrt{${s}}`, inp: `${c === 1 ? '' : c}sqrt(${s})` };
        };
        const ans = rad(N);
        const vals = [[Math.sqrt(dot(v, v)), rad(dot(v, v)).tex], [Math.sqrt(dot(p, p)), rad(dot(p, p)).tex], [N, String(N)], [Math.sqrt(N + 1), rad(N + 1).tex], [Math.sqrt(N + 2), rad(N + 2).tex], [Math.sqrt(N) + 1, `${rad(N).tex} + 1`]];
        const vus = [Math.sqrt(N).toFixed(6)];
        const dist = [];
        vals.forEach(([x, tex]) => { const c = x.toFixed(6); if (!vus.includes(c)) { vus.push(c); dist.push(`$${tex}$`); } });
        return Q(id, t, 'Distance à un sous-espace de dimension 2', 'Calculer la distance d\'un vecteur à un sous-espace',
          `${cadre} Calculer la distance de $v$ à $F$ (valeur exacte).`,
          `$${ans.tex}$`, dist.slice(0, 3),
          'La distance de $v$ à $F$ est la norme de $v - p_F(v)$, où $p_F(v)$ est le projeté orthogonal de $v$ sur $F$.',
          orthogonale ? methodeOrtho : `Écris $p_F(v) = \\alpha a + \\beta b$ : on trouve le système ${systeme}.`,
          `${orthogonale ? calculOrtho : calculSyst} Alors $v - p_F(v) = ${tup(w)}$ et $d(v, F) = \\sqrt{${N}} = ${ans.tex}$.`, ans.inp, 'Écrire la valeur exacte, par exemple 2sqrt(3).');
      }
      const coordStr = n === 4 ? '(x;y;z;t)' : '(x;y;z)';
      const instr = `Saisir les coordonnées de p(v) sous la forme ${coordStr}.`;
      const num = (u) => u.map((c) => c.toFixed(6)).join('|');
      const cands = [[w, tup(w)], [lin(k, -l, a, b), tup(lin(k, -l, a, b))], [p.map((c) => -c), tup(p.map((c) => -c))]];
      if (orthogonale) cands.unshift([lin(va, vb, a, b), tup(lin(va, vb, a, b))]);
      else {
        const d = aa * bb;
        const nums = a.map((c, i) => va * c * bb + vb * b[i] * aa);
        const ft = (x) => (x < 0 ? `-${fracTex(-x, d)}` : fracTex(x, d));
        cands.unshift([nums.map((x) => x / d), `(${nums.map(ft).join(', ')})`]);
      }
      cands.push([p.map((c, i) => (i === 0 ? c + 1 : c)), tup(p.map((c, i) => (i === 0 ? c + 1 : c)))]);
      const vus = [num(p)];
      const dist = [];
      cands.forEach(([u, tex]) => { if (!vus.includes(num(u))) { vus.push(num(u)); dist.push(`$p_F(v) = ${tex}$`); } });
      const entree = `(${p.join(';')})`;
      if (orthogonale) {
        return Q(id, t, 'Projection sur un sous-espace de dimension 2', 'Projeter orthogonalement sur un sous-espace muni d\'une base orthogonale',
          `${cadre} On remarque que $\\langle a, b \\rangle = 0$. Calculer le projeté orthogonal $p_F(v)$ de $v$ sur $F$.`,
          `$p_F(v) = ${tup(p)}$`, dist.slice(0, 3),
          methodeOrtho,
          `$\\langle v, a \\rangle = ${va}$ et $\\|a\\|^{2} = ${aa}$ ; fais le même calcul avec $b$.`,
          `${calculOrtho} ${verif}`, entree, instr);
      }
      return Q(id, t, 'Projection sur un plan de base non orthogonale', 'Projeter orthogonalement à l\'aide d\'un système',
        `${cadre} On note que $\\langle a, b \\rangle = ${ab} \\neq 0$. Calculer le projeté orthogonal $p_F(v)$ de $v$ sur $F$.`,
        `$p_F(v) = ${tup(p)}$`, dist.slice(0, 3),
        'Écris $p_F(v) = \\alpha a + \\beta b$ et impose que $v - p_F(v)$ soit orthogonal à $a$ et à $b$.',
        `Ces deux conditions donnent le système ${systeme}.`,
        `${calculSyst} ${verif}`, entree, instr);
    }
};
const nz = (a, b) => U.randNonZero(a, b);
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function remplacer(q, de, vers) {
    ['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
    return q;
  }
function rappelAvantConsigne(q, phrase) {
    const m = q.statement.match(/\n\n\*[^*]*\*$/);
    q.statement = m ? `${q.statement.slice(0, m.index)}\n${phrase}${m[0]}` : `${q.statement}\n${phrase}`;
    return q;
  }
const RETOUCHES = {
'veto-10': {
      'Minimum d\'une somme de quotients': (q) => remplacer(q, '= 1\\sum', '= \\sum'),
      'Distance d\'un point à une droite': (q) => {
        return rappelAvantConsigne(q, 'On rappelle que, dans un repère orthonormé du plan, la distance du point $M(x_0 ; y_0)$ à la droite d\'équation $ax + by + c = 0$ est $\\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.');
      },
      'Distance d\'un point à un plan': (q) => {
        return rappelAvantConsigne(q, 'On rappelle que, dans un repère orthonormé de l\'espace, la distance du point $M(x_0 ; y_0 ; z_0)$ au plan d\'équation $ax + by + cz + d = 0$ est $\\dfrac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.');
      }
    }
};
function sansChi(q) {
    const DET = '\\det(A - \\lambda I_2)';
    const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
    const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
      if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
      if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
      const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
      return `$${r}$`;
    });
    const texte = (s) => (typeof s !== 'string' ? s : math(s)
      .replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
      .replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
      .replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
      .replace(/polynôme caractéristique/g, `polynôme $${DET}$`));
    ['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
    remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
    remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
    ['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {};
const SOURCES = {
'veto-10': { sup: ['L1-GEO', 'L2-PRE', 'capes-11', 'capes-08'], lyc: ['TG1', 'TG2'] }
};
const EXCLUDED = {
'veto-10': /Gram-Schmidt|orthonormalis/i
};
const AUTORISES = {
'veto-10': [
      'Alignement de trois points de l\'espace',
      'Cercle de diamètre donné', 'Cercle donné par une équation cartésienne', 'Condition de colinéarité',
      'Décomposition d\'un vecteur : coplanarité', 'Distance à une droite vectorielle', 'Distance à un plan vectoriel',
      'Distance d\'un point à une droite', 'Distance d\'un point à un plan', 'Équation cartésienne d\'un plan',
      'Équation d\'une droite de vecteur normal donné', 'Formule d\'Al-Kashi', 'Formules de polarisation',
      'Intersection d\'une droite et d\'un plan', 'Intersection d\'une droite et d\'un plan de coordonnées',
      'Minimum d\'une somme de quotients', 'Minimum sous contrainte par Cauchy-Schwarz', 'Norme d\'un vecteur de l\'espace',
      'Norme euclidienne', 'Orthogonalité dans $\\mathbb{R}^3$ euclidien', 'Plan médiateur d\'un segment',
      'Point défini par une égalité vectorielle', 'Position relative de deux droites',
      'Position relative de deux plans', 'Produit scalaire dans un repère orthonormé', 'Produit scalaire en repère orthonormé',
      'Produit scalaire et normes', 'Projection orthogonale sur une droite', 'Projection orthogonale sur un plan',
      'Projeté orthogonal sur une droite', 'Vecteurs colinéaires de l\'espace', 'Vecteurs orthogonaux'
    ]
};
const TITRES = {
    'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
    'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
    'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
    'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
    'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
    'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
    'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
    'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
    'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
    'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
  };
function harmoniser(q) {
    q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
      .replace(/\b([23])x([23])\b/g, '$1×$2')
      .replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
    remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
    remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
    remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
    remplacer(q, ', d\'où la nilpotence', '');
    remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
    remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
    remplacer(q, ' (point d\'inflexion)', '');
    if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
    if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
    return q;
  }
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {
'veto-10': [2, 3]
};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
    VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
    _vetoGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const src = SOURCES[chapterId] || {};
      const AG = window.MathsAdvancedGenerators;
      const SD = window.MathsGenerators.SANTE_DEDICATED || {};
      const pool = [];
      if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
        const poids = DED_WEIGHT[chapterId] || 2;
        for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
      }
      if (AG) {
        (src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
        if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
      }
      (src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
      if (!pool.length) return null;
      const exclu = EXCLUDED[chapterId];
      let kind, q = null;
      for (let essai = 0; essai < 40; essai++) {
        const [k, fn] = pick(pool);
        kind = k;
        try {
          q = fn();
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) return null;
        const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
        if (remplace) {
          q = remplace(t, chapterId);
          kind = 'ded';
          break;
        }
        if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
          q = null;
          continue;
        }
        if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
        q = null;
      }
      if (!q) return null;
      const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
      if (retouche) q = retouche(q);
      harmoniser(q);
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._vetoGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
    for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
    if (q.options) q.options = q.options.map(borne1);
    return q;
  };
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const TRIPLET = '\n\n*Écrire un triplet, par exemple (3 ; -2 ; 0).*';
const juger = (o) => {
    const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
    });
  };
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const fleche = (x1, y1, x2, y2, c = BLUE) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 10 * Math.cos(a + t))},${R2(y2 - 10 * Math.sin(a + t))}`;
    return L(x1, y1, x2, y2, { c, w: 2.6 }) + `<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
    const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
    let b = '';
    for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
    for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
    b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
    return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
  };
const ps10 = (u, v) => total(u.map((x, i) => x * v[i]));
const v10 = (u) => `(${u.join(', ')})`;
const produits10 = (u, v) => u.map((x, i) => (x && v[i] ? r`${par(x)} \times ${par(v[i])}` : null)).filter(Boolean).join(' + ') || '0';
const TRIPLES10 = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [2, 10, 11, 15]];
const melange10 = (l) => G.shuffle(l).map((x) => x * pick([1, -1]));
const unitaire10 = () => {
    const t = pick(TRIPLES10), u = melange10(t.slice(0, 3)), n = t[3], i = rnd(0, 2);
    return exo({
      title: 'Rendre un vecteur unitaire', skill: 'Diviser un vecteur par sa norme',
      statement: r`Soit $u = ${v10(u)}$. On pose $e = \dfrac{1}{\|u\|}u$. **Quelle est la ${['première', 'deuxième', 'troisième'][i]} coordonnée de $e$ ?**${IRR}`, answer: qa(u[i], n), placeholder: 'Fraction irréductible',
      hint1: r`Calcule d'abord la norme de $u$.`, hint2: r`$\|u\| = \sqrt{${u.map((x) => par(x) + '^2').join(' + ')}}$, puis divise la coordonnée par ce nombre.`,
      solution: r`$\|u\| = \sqrt{${u.map((x) => x * x).join(' + ')}} = \sqrt{${n * n}} = ${n}$.

La coordonnée demandée est $${fr(u[i], n)}$. Le vecteur $e$ a la même direction et le même sens que $u$, et sa norme vaut $1$.`
    });
  };
const gravite10 = () => {
    const G0 = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], A = suite(3, () => rnd(-5, 7)), B = suite(3, () => rnd(-5, 7)), C = G0.map((g, i) => 3 * g - A[i] - B[i]);
    if (C.some((x) => Math.abs(x) > 12) || !A.concat(B, C).every((x) => x)) return gravite10();
    return exo({
      title: 'Centre de gravité d\'un triangle', skill: 'Traduire une égalité de vecteurs en coordonnées',
      statement: r`Dans l'espace, on donne $A${v10(A)}$, $B${v10(B)}$ et $C${v10(C)}$. Le point $G$ vérifie $\vec{GA} + \vec{GB} + \vec{GC} = \vec 0$.

**Donne les coordonnées de $G$.**${TRIPLET}`, answer: `(${G0.join(' ; ')})`, placeholder: '(x ; y ; z)',
      hint1: r`Écris l'égalité pour la première coordonnée seulement.`, hint2: r`$(x_A - x_G) + (x_B - x_G) + (x_C - x_G) = 0$ donne $x_G$ : c'est la moyenne des trois abscisses.`,
      solution: r`Pour chaque coordonnée, l'égalité donne la moyenne des trois points.

• $x_G = \dfrac{${A[0]} ${pm(B[0])} ${pm(C[0])}}{3} = ${G0[0]}$
• $y_G = \dfrac{${A[1]} ${pm(B[1])} ${pm(C[1])}}{3} = ${G0[1]}$
• $z_G = \dfrac{${A[2]} ${pm(B[2])} ${pm(C[2])}}{3} = ${G0[2]}$

Donc $G${v10(G0)}$ : c'est le centre de gravité du triangle.`
    });
  };
const orthoR410 = () => {
    const u = suite(4, () => rnd(-4, 5, [0])), k = rnd(-6, 7), i = rnd(0, 3), v = suite(4, () => rnd(-4, 5, [0])), s = ps10(u, v) - u[i] * v[i];
    if (s % u[i] || Math.abs(s / u[i]) > 9) return orthoR410();
    const a = -s / u[i];
    return exo({
      title: 'Orthogonalité dans ℝ⁴', skill: 'Utiliser le produit scalaire de ℝⁿ',
      statement: r`Pour quelle valeur de $a$ les vecteurs $u = ${v10(u)}$ et $v = ${v10(v.map((x, j) => (j === i ? 'a' : x)))}$ de $\mathbb{R}^4$ sont-ils orthogonaux ?`, answer: String(a), placeholder: 'Un entier',
      hint1: r`Deux vecteurs sont orthogonaux quand leur produit scalaire est nul.`, hint2: r`$\langle u, v\rangle = u_1v_1 + u_2v_2 + u_3v_3 + u_4v_4$ : c'est la même formule que dans le plan, avec quatre termes.`,
      solution: r`$\langle u, v\rangle = ${s} ${u[i] < 0 ? '-' : '+'} ${co(Math.abs(u[i]))}a$, où $${s}$ est la somme des trois autres produits.

$\langle u, v\rangle = 0$ donne $${co(u[i])}a = ${-s}$, donc $a = ${a}$.`.replace(/= 0 ([+-]) /, (m, x) => (x === '-' ? '= -' : '= '))
    });
  };
const figureScalaire10 = (tier) => {
    let u, v; do { u = [rnd(-4, 4), rnd(-3, 4)]; v = [rnd(-4, 4), rnd(-3, 4)]; } while (u[0] * v[1] === u[1] * v[0] || !(u[0] || u[1]) || !(v[0] || v[1]) || Math.hypot(...u) < 1.5 || Math.hypot(...v) < 1.5);
    const proj = tier === 2, g = repere(-4, 4, -3, 4, 34); if (proj) { u = [rnd(2, 4) * pick([1, -1]), 0]; if (!v[0] || !v[1]) return figureScalaire10(tier); }
    const F = (p, c, n) => fleche(g.X(0), g.Y(0), g.X(p[0]), g.Y(p[1]), c) + T(Math.min(g.X(p[0]) + (p[0] < 0 ? -14 : 14), g.w - 9), Math.max(g.Y(p[1]) + (p[1] < 0 ? 18 : -8), 15), n, { c, s: 16 });
    if (proj) {
      const w = [u[0] - v[0], u[1] - v[1]], d = ps10(w, w);
      return exo({
        title: 'Produit scalaire lu sur une figure', skill: 'Passer du dessin au calcul',
        statement: r`Le quadrillage a pour côté $1$. **Calcule $\|\vec u - \vec v\|^2$.**${svg(g.w, g.h, `Deux flèches partant de l'origine : u de coordonnées (${u[0]} ; ${u[1]}) et v de coordonnées (${v[0]} ; ${v[1]})`, g.b + F(u, BLUE, 'u') + F(v, RED, 'v'))}`, answer: String(d), placeholder: 'Un entier',
        hint1: r`Lis les coordonnées des deux vecteurs.`, hint2: r`$\|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u \cdot \vec v + \|\vec v\|^2$, ou calcule directement les coordonnées de $\vec u - \vec v$.`,
        solution: r`On lit $\vec u${v10(u)}$ et $\vec v${v10(v)}$, donc $\vec u - \vec v$ a pour coordonnées $${v10(w)}$ et $\|\vec u - \vec v\|^2 = ${w[0] ** 2} + ${w[1] ** 2} = ${d}$.

**Contrôle.** $\|\vec u\|^2 - 2\,\vec u \cdot \vec v + \|\vec v\|^2 = ${ps10(u, u)} - 2 \times ${par(ps10(u, v))} + ${ps10(v, v)} = ${d}$. C'est le carré de la distance entre les deux extrémités.`
      });
    }
    const s = ps10(u, v);
    return exo({
      title: 'Produit scalaire lu sur une figure', skill: 'Passer du dessin au calcul',
      statement: r`Le quadrillage a pour côté $1$. **Calcule $\vec u \cdot \vec v$.**${svg(g.w, g.h, `Deux flèches partant de l'origine : u de coordonnées (${u[0]} ; ${u[1]}) et v de coordonnées (${v[0]} ; ${v[1]})`, g.b + F(u, BLUE, 'u') + F(v, RED, 'v'))}`, answer: String(s), placeholder: 'Un entier',
      hint1: r`Lis les coordonnées des deux vecteurs.`, hint2: r`$\vec u \cdot \vec v = xx' + yy'$. Prévois le signe : positif si l'angle est aigu, négatif s'il est obtus.`,
      solution: r`On lit $\vec u${v10(u)}$ et $\vec v${v10(v)}$. Donc $\vec u \cdot \vec v = ${produits10(u, v)} = ${s}$.

**Contrôle.** ${s > 0 ? 'Le résultat est positif : l\'angle dessiné est bien aigu.' : s < 0 ? 'Le résultat est négatif : l\'angle dessiné est bien obtus.' : 'Le résultat est nul : les deux flèches sont bien perpendiculaires.'}`
    });
  };
const paramDroite10 = () => {
    const A = suite(3, () => rnd(-4, 5, [0])), u = suite(3, () => rnd(-3, 4, [0])), t = rnd(-4, 5, [0, 1]), M = A.map((x, i) => x + t * u[i]), i = rnd(0, 2), j = (i + rnd(1, 2)) % 3, n = ['x', 'y', 'z'];
    return exo({
      title: 'Point d\'une droite paramétrée', skill: 'Utiliser une représentation paramétrique',
      statement: r`Une droite de l'espace a pour représentation paramétrique $\begin{cases} ${A.map((x, k) => `${n[k]} = ${x} ${u[k] < 0 ? '-' : '+'} ${co(Math.abs(u[k]))}t`).join(r` \\ `)} \end{cases}$, avec $t \in \mathbb{R}$.

Un point $M$ de cette droite vérifie $${n[i]} = ${M[i]}$. **Quelle est la valeur de $${n[j]}$ pour ce point ?**`, answer: String(M[j]), placeholder: 'Un entier',
      hint1: r`Un point de la droite correspond à une seule valeur de $t$. Commence par la trouver.`, hint2: r`Résous $${A[i]} ${u[i] < 0 ? '-' : '+'} ${co(Math.abs(u[i]))}t = ${M[i]}$.`,
      solution: r`$${A[i]} ${u[i] < 0 ? '-' : '+'} ${co(Math.abs(u[i]))}t = ${M[i]}$ donne $t = ${t}$.

Alors $${n[j]} = ${A[j]} ${pm(u[j])} \times ${par(t)} = ${M[j]}$. Le point est $M${v10(M)}$.`
    });
  };
const coordBON10 = () => {
    const B = pick([[[1, 2, 2], [2, 1, -2], [2, -2, 1], 3], [[2, 3, 6], [3, -6, 2], [6, 2, -3], 7], [[2, -1, 2], [2, 2, -1], [-1, 2, 2], 3], [[1, -2, 2], [2, 2, 1], [-2, 1, 2], 3]]), n = B[3], x = suite(3, () => rnd(-4, 6)), i = rnd(0, 2), s = ps10(x, B[i]);
    if (!x.some((c) => c) || x.filter((c) => c).length < 2) return coordBON10();
    return exo({
      title: 'Coordonnées dans une base orthonormée', skill: 'Remplacer un système par un produit scalaire',
      statement: r`On admet que $e_1 = ${fr(1, n)}${v10(B[0])}$, $e_2 = ${fr(1, n)}${v10(B[1])}$ et $e_3 = ${fr(1, n)}${v10(B[2])}$ forment une base orthonormée de $\mathbb{R}^3$.

**Quelle est la ${['première', 'deuxième', 'troisième'][i]} coordonnée de $x = ${v10(x)}$ dans cette base ?**${IRR}`, answer: qa(s, n), placeholder: 'Fraction irréductible',
      hint1: r`Il n'y a pas de système à résoudre : la base est orthonormée.`, hint2: r`La coordonnée sur $e_{${i + 1}}$ est $\langle x, e_{${i + 1}}\rangle$. N'oublie pas le facteur $${fr(1, n)}$.`,
      solution: r`Dans une base orthonormée, $x = \langle x, e_1\rangle e_1 + \langle x, e_2\rangle e_2 + \langle x, e_3\rangle e_3$.

$\langle x, e_{${i + 1}}\rangle = ${fr(1, n)}\left(${produits10(x, B[i])}\right) = ${fr(s, n)}$.`
    });
  };
const normalPlan10 = () => {
    let u, v, w; do { u = suite(3, () => rnd(-3, 3)); v = suite(3, () => rnd(-3, 3)); w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; } while (!w[2] || w[0] % w[2] || w[1] % w[2] || (!w[0] && !w[1]) || Math.max(...w.map((x) => Math.abs(x / w[2]))) > 7 || Math.abs(w[2]) < 1);
    const a = w[0] / w[2] + 0, b = w[1] / w[2] + 0, eq = (p) => `${comb10([[p[0], 'a'], [p[1], 'b']])} = ${-p[2] + 0}`;
    return exo({
      title: 'Vecteur normal à un plan engendré par deux vecteurs', skill: 'Traduire deux orthogonalités par un système',
      statement: r`Soit $F = \text{Vect}(u, v)$, avec $u = ${v10(u)}$ et $v = ${v10(v)}$. Le vecteur $n = (a, b, 1)$ est orthogonal à $F$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`Il suffit que $n$ soit orthogonal à $u$ et à $v$.`, hint2: r`$\langle n, u\rangle = 0$ donne $${eq(u)}$, et $\langle n, v\rangle = 0$ donne $${eq(v)}$.`,
      solution: r`$n$ est orthogonal à tout vecteur de $F$ dès qu'il est orthogonal à $u$ et à $v$, par linéarité.

On obtient $\begin{cases} ${eq(u)} \\ ${eq(v)} \end{cases}$, dont la solution est $a = ${a}$ et $b = ${b}$.

Le plan $F$ a donc pour équation $${comb10([[a, 'x'], [b, 'y'], [1, 'z']])} = 0$.`
    });
  };
const comb10 = (l) => l.filter(([a]) => a).map(([a, n], i) => (i ? `${a < 0 ? '-' : '+'} ${co(Math.abs(a))}${n}` : `${co(a)}${n}`)).join(' ') || '0';
const dimOrtho10 = (tier) => {
    const n = rnd(3, 6);
    if (tier === 2) {
      const d = rnd(1, n - 1);
      return exo({
        title: 'Dimension de l\'orthogonal', skill: 'Utiliser dim F + dim F⊥ = n',
        statement: r`$F$ est un sous-espace vectoriel de $\mathbb{R}^{${n}}$ qui a une base de $${d}$ vecteur${d > 1 ? 's' : ''}. **Quelle est la dimension de $F^\perp$ ?**`, answer: String(n - d), placeholder: 'Un entier',
        hint1: r`Tout vecteur de $\mathbb{R}^{${n}}$ s'écrit de façon unique comme somme d'un vecteur de $F$ et d'un vecteur de $F^\perp$.`, hint2: r`En réunissant une base de $F$ et une base de $F^\perp$, on obtient une base de $\mathbb{R}^{${n}}$.`,
        solution: r`$\dim F + \dim F^\perp = ${n}$ et $\dim F = ${d}$, donc $\dim F^\perp = ${n - d}$.

**Exemple.** Dans $\mathbb{R}^3$, l'orthogonal d'un plan est une droite, et l'orthogonal d'une droite est un plan.`
      });
    }
    const N = rnd(4, 5), a = suite(N, () => rnd(-2, 3, [0])), b = suite(N, () => rnd(-2, 3)), k = rnd(-2, 3, [0, 1]), lie = Math.random() < 0.5, c = lie ? a.map((x, i) => x * k) : b, L = [a, c], rg = a.some((x, i) => suite(N).some((j) => x * c[j] !== a[j] * c[i])) ? 2 : 1;
    if (!c.some((x) => x)) return dimOrtho10(tier);
    return exo({
      title: 'Dimension de l\'orthogonal', skill: 'Utiliser dim F + dim F⊥ = n',
      statement: r`Dans $\mathbb{R}^{${N}}$, on pose $F = \text{Vect}(u, v)$ avec $u = ${v10(a)}$ et $v = ${v10(c)}$. **Quelle est la dimension de $F^\perp$ ?**`, answer: String(N - rg), placeholder: 'Un entier',
      hint1: r`Cherche d'abord la dimension de $F$. Attention : deux vecteurs ne font pas toujours une base.`, hint2: r`$u$ et $v$ sont-ils colinéaires ? Ensuite, $\dim F + \dim F^\perp = ${N}$.`,
      solution: r`${rg === 1 ? r`$v = ${co(k)}u$ : les deux vecteurs sont colinéaires et non nuls, donc $\dim F = 1$.` : r`$u$ et $v$ ne sont pas colinéaires, donc $\dim F = 2$.`}

$\dim F^\perp = ${N} - ${rg} = ${N - rg}$. En effet, $F^\perp$ est l'ensemble des solutions d'un système homogène de rang $${rg}$ à $${N}$ inconnues.`
    });
  };
const symetrique10 = () => {
    const [a, b, n] = pick([[1, 1, 2], [2, 1, 5], [1, 2, 5], [3, 1, 10], [1, 3, 10], [1, -1, 2], [1, -2, 5], [2, -1, 5]]), l = rnd(-3, 5), m = l + n * pick([1, -1]), u = [a, b], w = [-b, a], x = rnd(-3, 3, [0]), y = rnd(-3, 3, [0]);
    if (!m || !l) return symetrique10();
    const z = [x * a - y * b, x * b + y * a], R = [x * l * a - y * m * b, x * l * b + y * m * a];
    return exo({
      title: 'Second vecteur propre d\'une matrice symétrique', skill: 'Utiliser l\'orthogonalité des vecteurs propres',
      statement: r`$S$ est une matrice symétrique réelle d'ordre $2$, de valeurs propres $${l}$ et $${m}$. Le vecteur $u = ${v10(u)}$ est un vecteur propre associé à $${l}$.

**Calcule $Sw$ pour $w = ${v10(z)}$.**${COUPLE}`, answer: `(${R[0]} ; ${R[1]})`, placeholder: '(… ; …)',
      hint1: r`Quels sont les vecteurs propres associés à $${m}$ ? Pense à l'orthogonalité.`, hint2: r`Le vecteur $v = ${v10(w)}$ est orthogonal à $u$ : il est propre pour $${m}$. Décompose $w$ sur $u$ et $v$.`,
      solution: r`$S$ est symétrique et ses deux valeurs propres sont distinctes : les vecteurs propres associés à $${m}$ sont orthogonaux à $u$. On peut prendre $v = ${v10(w)}$.

On décompose : $w = ${comb10([[x, 'u'], [y, 'v']])}$. Donc $Sw = ${comb10([[x * l, 'u'], [y * m, 'v']])} = ${v10(R)}$.

Sans la symétrie de $S$, on ne pourrait pas connaître $v$ : c'est l'hypothèse essentielle.`
    });
  };
const trajectoire10 = (tier) => {
    const u = pick([[1, 2, 2], [2, 1, -2], [1, 1, 0], [1, 0, 2], [2, -1, 1], [1, -1, 1], [0, 1, 1], [1, 1, 2]]), k = rnd(1, 6), A = suite(3, () => rnd(-4, 5)), perp = pick([[2, -1, 0], [0, 2, -1], [1, 0, -1], [2, -2, 1], [1, 1, -2], [1, -1, 0], [0, 1, -1], [2, 0, -1], [1, -1, -1], [1, 2, 0]].filter((p) => ps10(p, u) === 0)), s = pick([1, -1, 2, -2]), P = A.map((x, i) => x + k * u[i] + s * perp[i]);
    if (!perp) return trajectoire10(tier);
    const AP = P.map((x, i) => x - A[i]), d2 = ps10(perp, perp) * s * s, L = ['x', 'y', 'z'], q4 = tier === 4;
    const eq = A.map((x, i) => (u[i] ? `${x ? `${x} ${u[i] < 0 ? '-' : '+'} ` : u[i] < 0 ? '-' : ''}${co(Math.abs(u[i]))}t` : String(x))).join(' ; ');
    return exo({
      title: 'Point le plus proche sur une trajectoire', skill: 'Projeter sur une droite pour minimiser une distance',
      statement: r`Un oiseau équipé d'une balise vole en ligne droite. À l'instant $t \ge 0$ (en minutes), sa position est $M_t(${eq})$, dans un repère orthonormé. Une antenne est au point $P(${P.join(' ; ')})$.

${q4 ? r`**Calcule le carré de la plus petite distance entre l'oiseau et l'antenne.**` : r`**À quel instant $t$ l'oiseau est-il le plus près de l'antenne ?**`}`, answer: String(q4 ? d2 : k), placeholder: 'Un entier',
      hint1: r`Au point le plus proche, le vecteur $\overrightarrow{M_tP}$ est orthogonal à la trajectoire.`, hint2: r`Vecteur directeur : $u = ${v10(u)}$. On part de $A = M_0$ : $\langle\overrightarrow{AP} - tu, u\rangle = 0$, donc $t = \dfrac{\langle\overrightarrow{AP}, u\rangle}{\|u\|^2}$.`,
      solution: r`La trajectoire passe par $A${v10(A)}$ et a pour vecteur directeur $u = ${v10(u)}$. On a $\overrightarrow{AP} = ${v10(AP)}$.

La distance est minimale quand $\overrightarrow{M_tP} = \overrightarrow{AP} - tu$ est orthogonal à $u$ :

$t = \dfrac{\langle\overrightarrow{AP}, u\rangle}{\|u\|^2} = \dfrac{${ps10(AP, u)}}{${ps10(u, u)}} = ${k}$.${q4 ? r`

À cet instant, $\overrightarrow{M_tP} = ${v10(perp.map((x) => x * s + 0))}$, et le carré de la distance est $${perp.map((x) => (x * s) ** 2).join(' + ').replace(/ \+ 0\b/g, '').replace(/^0 \+ /, '')} = ${d2}$.` : r`

Cette valeur est positive : elle convient. On aurait aussi pu minimiser le trinôme $\|\overrightarrow{M_tP}\|^2$.`}`
    });
  };
const maxLineaire10 = () => {
    const t = pick(TRIPLES10), c = melange10(t.slice(0, 3)), R = rnd(1, 5), v = t[3] * R, mn = Math.random() < 0.4;
    return exo({
      title: 'Maximum d\'une expression linéaire sur une sphère', skill: 'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
      statement: r`Les réels $x$, $y$ et $z$ vérifient $x^2 + y^2 + z^2 = ${R * R}$. **Quelle est la valeur ${mn ? 'minimale' : 'maximale'} de $${comb10([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']])}$ ?**`, answer: String(mn ? -v : v), placeholder: 'Un entier',
      hint1: r`L'expression est un produit scalaire. Avec quel vecteur fixe ?`, hint2: r`$|\langle a, X\rangle| \le \|a\|\,\|X\|$, avec $a = ${v10(c)}$ et $\|X\| = ${R}$. La borne est-elle atteinte ?`,
      solution: r`On pose $a = ${v10(c)}$ et $X = (x, y, z)$. L'expression vaut $\langle a, X\rangle$, avec $\|a\| = \sqrt{${t[3] ** 2}} = ${t[3]}$ et $\|X\| = ${R}$.

D'après l'inégalité de Cauchy-Schwarz, $|\langle a, X\rangle| \le ${t[3]} \times ${R} = ${v}$.

**La borne est atteinte** pour $X = ${fr(mn ? -R : R, t[3])}a$, qui est bien de norme $${R}$ : on obtient $${mn ? -v : v}$. C'est la valeur ${mn ? 'minimale' : 'maximale'}.`
    });
  };
const meilleur10 = () => {
    const n = 3, x = suite(n, () => rnd(1, 4)), num0 = suite(n, () => rnd(1, 12)), s = ps10(x, num0), q = ps10(x, x), ctx = pick([['la dose reçue', 'l\'effet mesuré'], ['la surface de peau', 'la quantité de crème absorbée'], ['le temps', 'la distance parcourue']]);
    if (new Set(x).size < 2 || new Set(x.map((a, i) => a + ' ' + num0[i])).size < 3 || num0.some((y, i) => y / x[i] > 6 || y / x[i] < 1) || q > 26) return meilleur10();
    return exo({
      title: 'Meilleur modèle proportionnel', skill: 'Voir un ajustement comme une projection',
      statement: r`On cherche un modèle $y = ax$ qui relie ${ctx[0]} $x$ à ${ctx[1]} $y$. On a trois mesures $(x_i ; y_i)$ : ${x.map((a, i) => `$(${a} ; ${num0[i]})$`).join(', ')}.

**Quelle valeur de $a$ rend minimale la somme $\sum_{i=1}^{3}(y_i - ax_i)^2$ ?**${IRR}`, answer: qa(s, q), placeholder: 'Fraction irréductible',
      hint1: r`Pose $x = ${v10(x)}$ et $y = ${v10(num0)}$ dans $\mathbb{R}^3$. La somme est $\|y - ax\|^2$.`, hint2: r`$ax$ est le vecteur de la droite $\text{Vect}(x)$ le plus proche de $y$ : c'est le projeté orthogonal de $y$, donc $a = \dfrac{\langle x, y\rangle}{\|x\|^2}$.`,
      solution: r`La somme vaut $\|y - ax\|^2$ : c'est le carré de la distance de $y$ à un vecteur de la droite $\text{Vect}(x)$. Elle est minimale quand $ax$ est le projeté orthogonal de $y$ sur cette droite.

$a = \dfrac{\langle x, y\rangle}{\|x\|^2} = \dfrac{${x.map((a, i) => r`${a} \times ${num0[i]}`).join(' + ')}}{${x.map((a) => `${a}^2`).join(' + ')}}${`${fr(s, q)}` === r`\dfrac{${s}}{${q}}` ? '' : r` = \dfrac{${s}}{${q}}`} = ${fr(s, q)}$.

Ce n'est pas la moyenne des trois quotients $\dfrac{y_i}{x_i}$ : les grandes valeurs de $x$ comptent davantage.`
    });
  };
const VRAI10 = [
    [r`Deux vecteurs propres d'une matrice symétrique réelle, associés à des valeurs propres différentes, sont orthogonaux.`, r`$\lambda\langle X, Y\rangle = \langle AX, Y\rangle = \langle X, AY\rangle = \mu\langle X, Y\rangle$, avec $\lambda \neq \mu$.`],
    [r`Trois vecteurs non nuls de $\mathbb{R}^3$, deux à deux orthogonaux, forment une base de $\mathbb{R}^3$.`, r`Une famille de vecteurs non nuls deux à deux orthogonaux est libre, et elle a ici $3$ vecteurs.`],
    [r`Si $P$ est une matrice orthogonale, alors $P^{-1} = P^{T}$.`, r`C'est la traduction de $P^{T}P = I_n$.`],
    [r`Si $\langle x, y\rangle = 0$, alors $\|x + y\|^2 = \|x\|^2 + \|y\|^2$.`, r`C'est le théorème de Pythagore : le terme $2\langle x, y\rangle$ est nul.`],
    [r`Dans l'espace, l'ensemble des points tels que $x + 2y = 3$ est un plan.`, r`Il n'y a pas de condition sur $z$ : c'est un plan de vecteur normal $(1, 2, 0)$.`],
    [r`Si $p$ est la projection orthogonale sur $F$ et si $x \in F$, alors $p(x) = x$.`, r`Le vecteur de $F$ le plus proche de $x$ est $x$ lui-même.`]
  ];
const FAUX10 = [
    [r`Dans le plan, le vecteur $(2, 3)$ dirige la droite d'équation $2x + 3y - 1 = 0$.`, r`Il lui est **normal**. Un vecteur directeur est $(-3, 2)$.`],
    [r`Si $\|x + y\| = \|x\| + \|y\|$, alors $x$ et $y$ sont orthogonaux.`, r`C'est le contraire : ils sont colinéaires et de même sens.`],
    [r`Une matrice dont les colonnes sont deux à deux orthogonales est une matrice orthogonale.`, r`Il faut aussi que les colonnes soient de norme $1$ : $2I_2$ n'est pas orthogonale.`],
    [r`Dans l'espace, deux droites qui ne se coupent pas sont parallèles.`, r`Elles peuvent être non coplanaires.`],
    [r`Si $\langle x, y\rangle = \langle x, z\rangle$ avec $x \neq 0$, alors $y = z$.`, r`On sait seulement que $y - z$ est orthogonal à $x$.`],
    [r`Toute matrice carrée réelle qui est diagonalisable est symétrique.`, r`$${mat([[1, 1], [0, 2]])}$ a deux valeurs propres distinctes, mais n'est pas symétrique.`]
  ];
const juger10 = () => juger({
    titre: 'Produit scalaire et géométrie : juger des affirmations', competence: 'Vérifier les hypothèses d\'un énoncé de géométrie', sujet: r`On travaille dans $\mathbb{R}^n$ avec son produit scalaire usuel.`,
    vrais: VRAI10, faux: FAUX10, indice: 'Fais un dessin dans le plan ou dans l\'espace pour chaque affirmation.', indice2: r`Distingue bien normal et directeur, orthogonal et orthonormé.`
  });
const ordre10 = () => pick([
    () => preuve({
      titre: 'vecteurs propres d\'une matrice symétrique', sujet: r`$A$ est symétrique réelle. $X$ et $Y$ sont des vecteurs propres associés à deux valeurs propres $\lambda \neq \mu$. On veut démontrer que $\langle X, Y\rangle = 0$.`,
      etapes: [
        r`On calcule $\langle AX, Y\rangle$ de deux façons. D'abord, $AX = \lambda X$, donc $\langle AX, Y\rangle = \lambda\langle X, Y\rangle$.`,
        r`Ensuite, avec les matrices : $\langle AX, Y\rangle = (AX)^{T}Y = X^{T}A^{T}Y$.`,
        r`Comme $A^{T} = A$, ce second calcul devient $X^{T}(AY) = \langle X, AY\rangle = \mu\langle X, Y\rangle$.`,
        r`On compare les deux résultats : $(\lambda - \mu)\langle X, Y\rangle = 0$.`,
        r`Or $\lambda - \mu \neq 0$, donc $\langle X, Y\rangle = 0$.`
      ],
      retenir: r`La symétrie de $A$ permet de faire passer $A$ d'un côté à l'autre du produit scalaire.`
    }),
    () => preuve({
      titre: 'le projeté est le point le plus proche', sujet: r`$F$ est un sous-espace de $\mathbb{R}^n$, $x \in \mathbb{R}^n$ et $p(x)$ est son projeté orthogonal sur $F$. On veut démontrer que $\|x - y\| \ge \|x - p(x)\|$ pour tout $y \in F$.`,
      etapes: [
        r`Soit $y \in F$. On écrit $x - y = (x - p(x)) + (p(x) - y)$.`,
        r`Dans cette somme, $p(x) - y$ appartient à $F$, car $p(x)$ et $y$ sont dans $F$.`,
        r`Et $x - p(x)$ est dans $F^\perp$ : les deux termes de la somme sont donc orthogonaux.`,
        r`Le théorème de Pythagore donne alors $\|x - y\|^2 = \|x - p(x)\|^2 + \|p(x) - y\|^2$.`,
        r`Le dernier carré est positif, donc $\|x - y\|^2 \ge \|x - p(x)\|^2$. On conclut en prenant les racines carrées.`
      ],
      retenir: r`On fait apparaître le projeté dans la différence, puis on applique Pythagore.`
    }),
    () => preuve({
      titre: 'l\'inégalité triangulaire', sujet: r`$x$ et $y$ sont deux vecteurs de $\mathbb{R}^n$. On admet l'inégalité de Cauchy-Schwarz et on veut démontrer que $\|x + y\| \le \|x\| + \|y\|$.`,
      etapes: [
        r`On développe le carré de la norme : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y\rangle + \|y\|^2$.`,
        r`On majore le terme du milieu avec l'inégalité de Cauchy-Schwarz : $\langle x, y\rangle \le \|x\|\,\|y\|$.`,
        r`On obtient $\|x + y\|^2 \le \|x\|^2 + 2\|x\|\,\|y\| + \|y\|^2$.`,
        r`On reconnaît une identité remarquable dans ce majorant : c'est $(\|x\| + \|y\|)^2$.`,
        r`Les deux nombres $\|x + y\|$ et $\|x\| + \|y\|$ sont positifs : on peut prendre les racines carrées, et l'inégalité est démontrée.`
      ],
      retenir: r`Avec des normes, on travaille d'abord sur les carrés, puis on vérifie les signes avant de prendre les racines.`
    })
  ])();
const erreurProjection10 = () => {
    const u = pick([[1, 1, 1], [1, 2, 2], [2, 1, -2], [1, -1, 1], [1, 0, 1], [1, 2, 0], [2, -1, 1], [1, 1, 0]]), n2 = ps10(u, u), k = rnd(-2, 3, [0]), z = pick([[1, -1, 0], [2, -1, 0], [0, 1, -1], [1, 0, -1], [2, 0, -1], [0, 1, 1], [1, 1, 0], [1, 2, 0], [0, 2, -1], [1, 1, 1], [0, 0, 1], [1, 1, -1], [1, 0, 1], [1, -2, 0]].filter((w) => ps10(w, u) === 0)), s = pick([1, -1, 2, 3]), x = u.map((a, i) => k * a + s * z[i]), P = k * n2, faux = pick([1, 2, 3, 4]);
    if (x.filter((a) => a).length < 2) return erreurProjection10();
    const L1 = faux === 1 ? P + pick([-1, 1]) * pick([1, 2, 3]) : P, N = faux === 2 ? u.map(Math.abs).reduce((a, b) => a + b) : n2; if (faux === 2 && N === n2) return erreurProjection10();
    const c = fr(L1, N), pr = faux === 3 ? u.map((a) => a + k) : null, coord = (d) => u.map((a) => (Number.isInteger(L1 * a / d) ? String(L1 * a / d + 0) : fr(L1 * a, d))), px = u.map((a) => L1 * a / N), p3 = faux === 3 ? pr : px; if (faux === 3 && pr.every((a, i) => a === px[i])) return erreurProjection10();
    if (px.some((a) => Math.abs(a * N * 1 - Math.round(a * N)) > 1e-9)) return erreurProjection10();
    const zz = x.map((a, i) => [a * N - (faux === 3 ? pr[i] * N : L1 * u[i]), N]), res = zz.map(([a, b], i) => (faux === 4 ? [a + 2 * (faux === 3 ? 0 : L1 * u[i]), b] : [a, b])), f = ([a, b]) => (Number.isInteger(a / b) ? String(a / b + 0) : fr(a, b));
    return G._errorQuestion({
      sujet: 'projeter sur une droite', competence: 'Contrôler une projection orthogonale',
      intro: r`Un étudiant projette $x = ${v10(x)}$ sur la droite $D = \text{Vect}(u)$, avec $u = ${v10(u)}$, puis sur $D^\perp$.`,
      lignes: [r`$\langle x, u\rangle = ${L1}$`, r`$\|u\|^2 = ${N}$`, r`Le projeté de $x$ sur $D$ est $p(x) = ${faux === 3 ? v10(pr) : `(${coord(N).join(', ')})`}$.`, r`Le projeté de $x$ sur $D^\perp$ est $x ${faux === 4 ? '+' : '-'} p(x) = (${res.map(f).join(', ')})$.`],
      fausse: faux, pourquoi: { 1: r`$\langle x, u\rangle = ${produits10(x, u)} = ${P}$.`, 2: r`$\|u\|^2 = ${u.filter((a) => a).map((a) => `${par(a)}^2`).join(' + ')} = ${n2}$ : on additionne les **carrés** des coordonnées.`, 3: r`On multiplie $u$ par le quotient $\dfrac{\langle x, u\rangle}{\|u\|^2} = ${k}$. On n'ajoute pas ce nombre aux coordonnées.`, 4: r`$x = p(x) + z$ avec $z \in D^\perp$, donc $z = x - p(x)$, et non $x + p(x)$.` }[faux],
      correction: r`$p(x) = \dfrac{${P}}{${n2}}u = ${v10(u.map((a) => k * a + 0))}$ et $x - p(x) = ${v10(z.map((a) => s * a + 0))}$. **Contrôle.** Ce dernier vecteur est bien orthogonal à $u$.`,
      indice: r`Contrôle final : $x - p(x)$ doit être orthogonal à $u$. Si ce n'est pas le cas, remonte les calculs.`, indice2: r`$p(x) = \dfrac{\langle x, u\rangle}{\|u\|^2}u$.`
    }, 'veto-10', 3);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-10'(tier) {
      return tire(tier, { 1: [unitaire10, gravite10, orthoR410, figureScalaire10], 2: [figureScalaire10, paramDroite10, coordBON10, normalPlan10, dimOrtho10, juger10], 3: [symetrique10, dimOrtho10, trajectoire10, juger10, ordre10, erreurProjection10], 4: [maxLineaire10, meilleur10, trajectoire10, ordre10] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-10"] = "7f5dd9";
