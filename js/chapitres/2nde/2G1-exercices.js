// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_sqrtParts(n) {
    let a = 1;
    let b = n;
    for (let k = 2; k * k <= b; k++) {
      while (b % (k * k) === 0) { b /= k * k; a *= k; }
    }
    return [a, b];
  },
_2nd_sqrtTex(n) {
    const [a, b] = this._2nd_sqrtParts(n);
    if (b === 1) return String(a);
    return (a === 1 ? '' : a) + `\\sqrt{${b}}`;
  },
gen_2G1(tier) {
    const xq = this._lyX('2G1', tier, [1, 1, 1, 2][tier - 1]);
    if (xq) return xq;
    const pt = (n, x, y) => `${n}(${x} ; ${y})`;
    if (tier === 1) {
      const x1 = this.randNonZero(-9, 9);
      const y1 = this.randNonZero(-9, 9);
      const x2 = this.randNonZero(-9, 9);
      const y2 = this.randNonZero(-9, 9);
      if (x1 === x2 && y1 === y2) return this.gen_2G1(1);
      const mx = this.dec((x1 + x2) / 2);
      const my = this.dec((y1 + y2) / 2);
      return this.makeMcq('2G1', 1, 'Coordonnées du milieu',
        'Appliquer la formule du milieu d\'un segment',
        `Dans un repère, on donne $${pt('A', x1, y1)}$ et $${pt('B', x2, y2)}$. Quelles sont les coordonnées du milieu $I$ de $[AB]$ ?`,
        `$I(${mx} ; ${my})$`,
        [`$I(${this.dec((x2 - x1) / 2)} ; ${this.dec((y2 - y1) / 2)})$`, `$I(${x1 + x2} ; ${y1 + y2})$`, `$I(${my} ; ${mx})$`, `$I(${this.dec((x1 + y1) / 2)} ; ${this.dec((x2 + y2) / 2)})$`],
        'Le milieu a pour coordonnées les moyennes des coordonnées des extrémités.',
        '$x_I = \\frac{x_A + x_B}{2}$ et $y_I = \\frac{y_A + y_B}{2}$.',
        `$x_I = \\frac{${x1} + ${this.paren(x2)}}{2} = ${mx}$ et $y_I = \\frac{${y1} + ${this.paren(y2)}}{2} = ${my}$.`
          .replace(/\\frac\{([^}]*)\}\{2\}/g, '($1) \\div 2')
      );
    }
    if (tier === 2) {
      const x1 = this.randInt(-8, 8);
      const y1 = this.randInt(-8, 8);
      const dx = this.randNonZero(-7, 7);
      const dy = this.randInt(-7, 7);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      const d2 = dx * dx + dy * dy;
      const t = this._2nd_sqrtTex(d2);
      const ansTex = t === `\\sqrt{${d2}}` ? `\\sqrt{${d2}}` : (Number.isInteger(Math.sqrt(d2)) ? t : `\\sqrt{${d2}} = ${t}`);
      const s2 = Math.abs(dx) + Math.abs(dy);
      return this.makeMcq('2G1', 2, 'Distance entre deux points',
        'Calculer une distance dans un repère orthonormé',
        `Dans un repère orthonormé, on donne $${pt('A', x1, y1)}$ et $${pt('B', x2, y2)}$. Calculer la distance $AB$ (forme simplifiée).`,
        `$AB = ${ansTex}$`,
        [`$AB = ${this._2nd_sqrtTex(Math.abs(dx * dx - dy * dy) || 3)}$`, `$AB = ${s2}$`, `$AB = ${d2}$`, `$AB = ${this._2nd_sqrtTex((x1 + x2) ** 2 + (y1 + y2) ** 2 || 5)}$`].map((s) => (s === `$AB = ${ansTex}$` ? `$AB = ${d2 + 1}$` : s)),
        'Applique $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, puis simplifie la racine en cherchant un facteur carré.',
        `$x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$.`,
        `$AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = ${ansTex}$.`
      );
    }
    if (tier === 3) {
      const type = this.randInt(0, 3);
      const A = [this.randInt(-5, 5), this.randInt(-5, 5)];
      let B;
      let C;
      const p = this.randNonZero(-4, 4);
      const q = this.randNonZero(-4, 4);
      if (type === 0) {
        let k = this.randChoice([2, 3, -2, -3]);
        B = [A[0] + p, A[1] + q];
        C = [A[0] - k * q, A[1] + k * p];
      } else if (type === 1) {
        B = [A[0] + p, A[1] + q];
        C = [A[0] - q, A[1] + p];
      } else if (type === 2) {
        B = [A[0] + p, A[1] + q];
        C = [A[0] - p, A[1] + q];
        if (q === 0 || p === 0 || Math.abs(p) === Math.abs(q)) return this.gen_2G1(3);
      } else {
        B = [A[0] + p, A[1] + q];
        C = [A[0] + this.randNonZero(-5, 5), A[1] + this.randNonZero(-5, 5)];
      }
      const P = { A, B, C };
      const d2 = (U, W) => (P[U][0] - P[W][0]) ** 2 + (P[U][1] - P[W][1]) ** 2;
      const AB = d2('A', 'B');
      const AC = d2('A', 'C');
      const BC = d2('B', 'C');
      if (!AB || !AC || !BC) return this.gen_2G1(3);
      if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) === 0) return this.gen_2G1(3);
      const right = AB + AC === BC ? 'A' : AB + BC === AC ? 'B' : AC + BC === AB ? 'C' : null;
      const iso = AB === AC ? 'A' : AB === BC ? 'B' : AC === BC ? 'C' : null;
      if (AB === AC && AC === BC) return this.gen_2G1(3);
      let ans;
      if (right && iso) ans = `Rectangle et isocèle en ${right}`;
      else if (right) ans = `Rectangle en ${right} (non isocèle)`;
      else if (iso) ans = `Isocèle en ${iso} (non rectangle)`;
      else ans = 'Ni rectangle ni isocèle';
      if (type === 3 && ans !== 'Ni rectangle ni isocèle' && Math.random() < 0.5) return this.gen_2G1(3);
      const v = right || iso || 'A';
      const others = ['A', 'B', 'C'].filter((x) => x !== v);
      const pool = [`Rectangle et isocèle en ${v}`, `Rectangle en ${v} (non isocèle)`, `Isocèle en ${v} (non rectangle)`, 'Ni rectangle ni isocèle', `Rectangle en ${others[0]} (non isocèle)`, 'Équilatéral'];
      return this.makeMcq('2G1', 3, 'Nature d\'un triangle',
        'Utiliser les distances et la réciproque du théorème de Pythagore',
        `Dans un repère orthonormé, on donne $${pt('A', A[0], A[1])}$, $${pt('B', B[0], B[1])}$ et $${pt('C', C[0], C[1])}$. Quelle est la nature du triangle $ABC$ ?`,
        ans, pool.filter((s) => s !== ans),
        'Calcule $AB^2$, $AC^2$ et $BC^2$.',
        'Compare les longueurs (isocèle) et teste l\'égalité de Pythagore (rectangle).',
        `$AB^2 = ${AB}$, $AC^2 = ${AC}$ et $BC^2 = ${BC}$. ${right ? `On a $${right === 'A' ? 'AB^2 + AC^2 = BC^2' : right === 'B' ? 'AB^2 + BC^2 = AC^2' : 'AC^2 + BC^2 = AB^2'}$ : le triangle est rectangle en ${right} (réciproque de Pythagore).` : 'Aucune égalité de Pythagore n\'est vérifiée : le triangle n\'est pas rectangle.'} ${iso ? `Deux côtés issus de ${iso} ont la même longueur : il est isocèle en ${iso}.` : 'Les trois longueurs sont différentes : il n\'est pas isocèle.'}`
      );
    }
    const A = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
    const B = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
    const C = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
    if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) === 0) return this.gen_2G1(4);
    if (Math.random() < 0.6) {
      const D = [A[0] - B[0] + C[0], A[1] - B[1] + C[1]];
      return this.makeMcq('2G1', 4, 'Quatrième sommet d\'un parallélogramme',
        'Utiliser le milieu commun des diagonales',
        `On donne $${pt('A', A[0], A[1])}$, $${pt('B', B[0], B[1])}$ et $${pt('C', C[0], C[1])}$. Quelles sont les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme ?`,
        `$D(${D[0]} ; ${D[1]})$`,
        [`$D(${A[0] + B[0] - C[0]} ; ${A[1] + B[1] - C[1]})$`, `$D(${B[0] + C[0] - A[0]} ; ${B[1] + C[1] - A[1]})$`, `$D(${C[0] - A[0] + B[0]} ; ${C[1] - A[1] - B[1]})$`, `$D(${-D[0]} ; ${-D[1]})$`],
        '$ABCD$ est un parallélogramme si et seulement si $[AC]$ et $[BD]$ ont le même milieu.',
        'Calcule le milieu $I$ de $[AC]$, puis $D$ est le symétrique de $B$ par rapport à $I$.',
        `Le milieu de $[AC]$ est $I(${this.dec((A[0] + C[0]) / 2)} ; ${this.dec((A[1] + C[1]) / 2)})$. C'est aussi le milieu de $[BD]$, donc $x_D = 2x_I - x_B = ${D[0]}$ et $y_D = 2y_I - y_B = ${D[1]}$. Ainsi $D(${D[0]} ; ${D[1]})$.`
      );
    }
    const S = [2 * B[0] - A[0], 2 * B[1] - A[1]];
    return this.makeMcq('2G1', 4, 'Symétrique d\'un point',
      'Utiliser la formule du milieu « à l\'envers »',
      `On donne $${pt('A', A[0], A[1])}$ et $${pt('B', B[0], B[1])}$. Quelles sont les coordonnées du point $A'$, symétrique de $A$ par rapport à $B$ ?`,
      `$A'(${S[0]} ; ${S[1]})$`,
      [`$A'(${this.dec((A[0] + B[0]) / 2)} ; ${this.dec((A[1] + B[1]) / 2)})$`, `$A'(${2 * A[0] - B[0]} ; ${2 * A[1] - B[1]})$`, `$A'(${B[0] - A[0]} ; ${B[1] - A[1]})$`, `$A'(${-A[0]} ; ${-A[1]})$`],
      '$B$ est le milieu de $[AA\']$.',
      '$x_B = \\frac{x_A + x_{A\'}}{2}$ donc $x_{A\'} = 2x_B - x_A$.',
      `$x_{A'} = 2 \\times ${this.paren(B[0])} - ${this.paren(A[0])} = ${S[0]}$ et $y_{A'} = 2 \\times ${this.paren(B[1])} - ${this.paren(A[1])} = ${S[1]}$.`
    );
  },
_XQ: 'Saisir la valeur exacte (entier ou fraction irréductible).',
_x2G1per(tier) {
    const [a, b, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]]);
    const sx = this.randChoice([-1, 1]); const sy = this.randChoice([-1, 1]);
    const A = [this.randInt(-5, 5), this.randInt(-5, 5)];
    const B = [A[0] + sx * a, A[1]]; const C = [A[0], A[1] + sy * b];
    const pt = (n, P) => `${n}(${P[0]} ; ${P[1]})`;
    return this.makeExact('2G1', tier, 'Périmètre d\'un triangle dans un repère',
      'Calculer des distances dans un repère orthonormé',
      `Dans un repère orthonormé, on donne les points $${pt('A', A)}$, $${pt('B', B)}$ et $${pt('C', C)}$. Calculer le périmètre du triangle $ABC$.`,
      String(a + b + c),
      'Calcule chacune des trois longueurs avec la formule $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, puis additionne-les.',
      `$AB = \\sqrt{${this.paren(B[0] - A[0])}^2 + 0^2} = ${a}$ et $AC = ${b}$ ; il reste à calculer $BC$.`,
      `$AB = \\sqrt{${this.paren(B[0] - A[0])}^2 + 0^2} = ${a}$, $AC = \\sqrt{0^2 + ${this.paren(C[1] - A[1])}^2} = ${b}$ et $BC = \\sqrt{${this.paren(C[0] - B[0])}^2 + ${this.paren(C[1] - B[1])}^2} = \\sqrt{${a * a + b * b}} = ${c}$. Le périmètre vaut $${a} + ${b} + ${c} = ${a + b + c}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2G1aire(tier) {
    const a = this.randInt(1, 3) * this.randChoice([-1, 1]); const b = this.randInt(1, 3) * this.randChoice([-1, 1]);
    const k = this.randInt(1, 3); const s = this.randChoice([-1, 1]);
    const A = [this.randInt(-4, 4), this.randInt(-4, 4)];
    const B = [A[0] + a, A[1] + b]; const C = [A[0] - s * k * b, A[1] + s * k * a];
    const m = a * a + b * b;
    const pt = (n, P) => `${n}(${P[0]} ; ${P[1]})`;
    const D2 = (P, Q) => `${this.paren(Q[0] - P[0])}^2 + ${this.paren(Q[1] - P[1])}^2`;
    return this.makeExact('2G1', tier, 'Aire d\'un triangle rectangle dans un repère',
      'Calculer des distances et utiliser la réciproque du théorème de Pythagore',
      `Dans un repère orthonormé, on donne les points $${pt('A', A)}$, $${pt('B', B)}$ et $${pt('C', C)}$. Justifier que le triangle $ABC$ est rectangle, puis calculer son aire.`,
      this._xf(k * m, 2),
      'Calcule $AB^2$, $AC^2$ et $BC^2$, puis utilise la réciproque du théorème de Pythagore ; l\'aire d\'un triangle rectangle est le demi-produit des côtés de l\'angle droit.',
      `$AB^2 = ${m}$ et $AC^2 = ${k * k * m}$ ; calcule $BC^2$ et compare avec $AB^2 + AC^2$.`,
      `$AB^2 = ${D2(A, B)} = ${m}$, $AC^2 = ${D2(A, C)} = ${k * k * m}$ et $BC^2 = ${D2(B, C)} = ${(1 + k * k) * m}$. Comme $AB^2 + AC^2 = BC^2$, le triangle $ABC$ est rectangle en $A$ (réciproque du théorème de Pythagore). Son aire vaut $\\frac{AB \\times AC}{2} = \\frac{\\sqrt{${m}} \\times \\sqrt{${k * k * m}}}{2} = \\frac{${k * m}}{2}${k * m % 2 === 0 ? ` = ${k * m / 2}` : ''}$.`,
      { instruction: this._XQ });
  },
_xsq(k, m) {
    if (m === 1 || k === 0) return String(k);
    return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
  },
_x2G1pyt() {
    const [p, q, h] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]);
    const sw = Math.random() < 0.5;
    const dx = (sw ? p : q) * this.randChoice([1, -1]);
    const dy = (sw ? q : p) * this.randChoice([1, -1]);
    const A = [this.randInt(-9, 9), this.randInt(-9, 9)];
    const B = [A[0] + dx, A[1] + dy];
    return this.makeExact('2G1', 2, 'Distance entière entre deux points',
      'Calculer une distance dans un repère orthonormé',
      `Dans un repère orthonormé, on donne $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$. Calculer la distance $AB$.`,
      String(h),
      'Applique $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ : ici, la somme des carrés est un carré parfait.',
      'Calcule d\'abord les différences des abscisses et des ordonnées.',
      `$x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$, donc $AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${h * h}} = ${h}$.`,
      { instruction: 'Saisir la distance (nombre entier).' });
  },
_x2G1cc() {
    const R = [this.randInt(-5, 5), this.randInt(-5, 5)];
    const p = this.randNonZero(-4, 4);
    const q = this.randNonZero(-4, 4);
    const k = this.randChoice([1, 2, -2, 3]);
    const S = [R[0] + p, R[1] + q];
    const T = [R[0] - k * q, R[1] + k * p];
    const [right, n1, n2] = this.shuffleArray(['A', 'B', 'C']);
    const [U, V] = [n1, n2].sort();
    const P = { [right]: R, [n1]: S, [n2]: T };
    const d2 = (a, b) => (P[a][0] - P[b][0]) ** 2 + (P[a][1] - P[b][1]) ** 2;
    const I = [(P[U][0] + P[V][0]) / 2, (P[U][1] + P[V][1]) / 2];
    const seg = (a, b) => [a, b].sort().join('');
    return this.makeExact('2G1', 3, 'Centre du cercle circonscrit (triangle rectangle)',
      'Démontrer qu\'un triangle est rectangle et utiliser le milieu de l\'hypoténuse',
      `On donne $A(${P.A[0]} ; ${P.A[1]})$, $B(${P.B[0]} ; ${P.B[1]})$ et $C(${P.C[0]} ; ${P.C[1]})$ dans un repère orthonormé. Démontrer, au brouillon, que le triangle $ABC$ est rectangle, puis déterminer les coordonnées du centre $K$ de son cercle circonscrit.`,
      `(${this._xd(I[0])};${this._xd(I[1])})`,
      'Calcule $AB^2$, $AC^2$ et $BC^2$ : la réciproque du théorème de Pythagore indique quel côté est l\'hypoténuse.',
      `$AB^2 = ${d2('A', 'B')}$. Le cercle circonscrit à un triangle rectangle a pour diamètre son hypoténuse.`,
      `$AB^2 = ${d2('A', 'B')}$, $AC^2 = ${d2('A', 'C')}$ et $BC^2 = ${d2('B', 'C')}$. On a $${seg(right, U)}^2 + ${seg(right, V)}^2 = ${d2(right, U)} + ${d2(right, V)} = ${d2(U, V)} = ${U}${V}^2$ : d'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $${right}$. Le centre $K$ de son cercle circonscrit est le milieu de l'hypoténuse $[${U}${V}]$ : $x_K = \\dfrac{${P[U][0]} + ${this.paren(P[V][0])}}{2} = ${this.dec(I[0])}$ et $y_K = \\dfrac{${P[U][1]} + ${this.paren(P[V][1])}}{2} = ${this.dec(I[1])}$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y), par exemple (1,5;-2).' });
  },
_x2G1eq() {
    const A = [this.randInt(-6, 6), this.randInt(-6, 6)];
    const B = [this.randInt(-6, 6), this.randInt(-6, 6)];
    if (A[0] === B[0]) return this._x2G1eq();
    const num = B[0] ** 2 + B[1] ** 2 - A[0] ** 2 - A[1] ** 2;
    const den = 2 * (B[0] - A[0]);
    return this.makeExact('2G1', 4, 'Point équidistant sur un axe',
      'Traduire une égalité de distances par une équation',
      `Dans un repère orthonormé, on donne $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$. Déterminer l'abscisse $x$ du point $M(x ; 0)$ de l'axe des abscisses tel que $MA = MB$.`,
      this._xf(num, den),
      '$MA = MB \\iff MA^2 = MB^2$ (distances positives).',
      'Écris $MA^2 = MB^2$ avec la formule de la distance, puis développe : les termes en $x^2$ se simplifient.',
      `$MA^2 = MB^2 \\iff x^2 ${this.formatSign(-2 * A[0])}x + ${A[0] ** 2 + A[1] ** 2} = x^2 ${this.formatSign(-2 * B[0])}x + ${B[0] ** 2 + B[1] ** 2} \\iff ${this.coefStr(2 * (B[0] - A[0]), 'x')} = ${num} \\iff x = ${this.frac(num, den)}$.`.replace(/\+ -/g, '- ').replace(/ \+ 0x/g, '').replace(/ - 0x/g, '').replace(/ \+ 0 =/g, ' =').replace(/ \+ 0\$/g, '$'));
  },
_x2G1seg() {
    const kind = this.randInt(0, 2);
    if (kind === 2) {
      const x = this.randNonZero(-9, 9);
      const y = this.randNonZero(-9, 9);
      const axeAbs = Math.random() < 0.5;
      const res = Math.abs(axeAbs ? y : x);
      return this.makeExact('2G1', 1, 'Distance d\'un point à un axe',
        'Interpréter les coordonnées d\'un point dans un repère orthonormé',
        `Dans un repère orthonormé, on donne le point $A(${x} ; ${y})$. Quelle est la distance du point $A$ à l'axe des ${axeAbs ? 'abscisses' : 'ordonnées'} ?`,
        String(res),
        'La distance d\'un point à un axe se mesure perpendiculairement à cet axe.',
        `Regarde ${axeAbs ? 'l\'ordonnée' : 'l\'abscisse'} de $A$. Une distance est toujours positive.`,
        `La distance de $A$ à l'axe des ${axeAbs ? 'abscisses' : 'ordonnées'} est la valeur absolue de ${axeAbs ? 'son ordonnée' : 'son abscisse'} : $|${axeAbs ? y : x}| = ${res}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const horiz = kind === 0;
    const u1 = this.randInt(-9, 9);
    const u2 = u1 + this.randNonZero(-9, 9);
    const fixe = this.randInt(-9, 9);
    const A = horiz ? `A(${u1} ; ${fixe})` : `A(${fixe} ; ${u1})`;
    const B = horiz ? `B(${u2} ; ${fixe})` : `B(${fixe} ; ${u2})`;
    const res = Math.abs(u2 - u1);
    return this.makeExact('2G1', 1, 'Longueur d\'un segment parallèle à un axe',
      'Calculer une longueur à partir des coordonnées, sans formule',
      `Dans un repère orthonormé, on donne $${A}$ et $${B}$. Calculer la longueur $AB$.`,
      String(res),
      `Les deux points ont la même ${horiz ? 'ordonnée' : 'abscisse'} : le segment est parallèle à l'axe des ${horiz ? 'abscisses' : 'ordonnées'}.`,
      `Calcule la différence de leurs ${horiz ? 'abscisses' : 'ordonnées'} ; une longueur est toujours positive.`,
      `$AB = |${u2} - ${this.paren(u1)}| = ${res}$.`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2G1': { 1: ['_x2G1seg'], 2: ['_x2G1pyt', '_x2G1per'], 3: ['_x2G1cc', '_x2G1aire'], 4: ['_x2G1eq'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    const list = (t[tier] = t[tier] || []);
    if (!list.includes(name)) list.push(name);
  };
const BLUE = 'var(--primary, #2563eb)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G2COORD: 'Saisir les coordonnées sous la forme (x ; y).',
_g2Plane(win, label, draw) {
      return this._figPlane(Object.assign({ label }, win), draw);
    },
_g2Win(pts) {
      const xs = pts.map((p) => p.x);
      const ys = pts.map((p) => p.y);
      return { xmin: Math.min(-1, ...xs) - 1, xmax: Math.max(1, ...xs) + 1, ymin: Math.min(-1, ...ys) - 1, ymax: Math.max(1, ...ys) + 1 };
    },
_g2Pts(pts, shape) {
      const win = this._g2Win(pts);
      const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
      const seg = shape === 'polygon'
        ? pts.map((p, i) => `[${p.n}${pts[(i + 1) % pts.length].n}]`).join(', ')
        : shape === 'segment' ? `[${pts[0].n}${pts[1].n}]` : '';
      const label = `Repère orthonormé gradué de 1 en 1. Points marqués : ${pts.map((p) => `${p.n} (${p.x} ; ${p.y})`).join(', ')}${seg ? `. ${shape === 'polygon' ? 'Côtés tracés' : 'Segment tracé'} : ${seg}` : ''}.`;
      return this._g2Plane(win, label, (X, Y) => {
        let s = '';
        if (shape) s += `<polygon points="${pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2" stroke-linejoin="round"/>`;
        pts.forEach((p) => {
          const right = (!shape && p.x === 0) || ((shape || p.y !== 0) && (p.x > cx || (p.x === cx && p.y >= cy)));
          const up = (!shape && p.y === 0) || ((shape || p.x !== 0) && (p.y > cy || (p.y === cy && p.x >= cx)));
          s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.4" fill="${this._FIG_INK}"/>`;
          s += this._figT(X(p.x) + (right ? 7 : -7), Y(p.y) + (up ? -7 : 16), p.n, { size: 13, weight: 700, anchor: right ? 'start' : 'end' });
        });
        return s;
      });
    },
_g2PickPts(names, R = 5, gap = 2) {
      for (;;) {
        const pts = [];
        for (let g = 0; g < 80 && pts.length < names.length; g++) {
          const p = { n: names[pts.length], x: this.randInt(-R, R), y: this.randInt(-R, R) };
          if (pts.every((q) => Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y)) >= gap)) pts.push(p);
        }
        if (pts.length === names.length) return pts;
      }
    },
_g2G1lec(tier) {
      const pts = this._g2PickPts(['A', 'B', 'C']);
      if (Math.random() < 0.35) {
        const p = this.randChoice(pts);
        if (Math.random() < 0.5) p.x = 0; else p.y = 0;
        if (pts.some((q) => q !== p && Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y)) < 2) || (p.x === 0 && p.y === 0)) return this._g2G1lec(tier);
      }
      const P = this.randChoice(pts);
      const axe = P.x === 0 ? ' Il est sur l\'axe des ordonnées : son abscisse est nulle.' : P.y === 0 ? ' Il est sur l\'axe des abscisses : son ordonnée est nulle.' : '';
      return this.makeExact('2G1', tier, 'Lire les coordonnées d\'un point dans un repère',
        'Lire graphiquement les coordonnées d\'un point',
        `Dans le repère orthonormé ci-dessous, on a placé les points $A$, $B$ et $C$.\n${this._g2Pts(pts)}Lire les coordonnées du point $${P.n}$.`,
        `(${P.x};${P.y})`,
        'Un point a deux coordonnées : d\'abord l\'abscisse (lue sur l\'axe horizontal), puis l\'ordonnée (lue sur l\'axe vertical).',
        `Depuis le point $${P.n}$, suis la verticale jusqu'à l'axe des abscisses, puis l'horizontale jusqu'à l'axe des ordonnées.`,
        `Le point $${P.n}$ est sur la verticale passant par la graduation $${P.x}$ de l'axe des abscisses et sur l'horizontale passant par la graduation $${P.y}$ de l'axe des ordonnées.${axe} Donc $${P.n}(${P.x} ; ${P.y})$.`,
        { instruction: this._G2COORD });
    },
_g2G1mil(tier) {
      let pts;
      do { pts = this._g2PickPts(['A', 'B'], 5, 3); } while (pts[0].x === pts[1].x && pts[0].y === pts[1].y);
      const [A, B] = pts;
      const mx = (A.x + B.x) / 2;
      const my = (A.y + B.y) / 2;
      const d = (v) => this.dec(v);
      const half = !Number.isInteger(mx) || !Number.isInteger(my);
      return this.makeExact('2G1', tier, 'Milieu d\'un segment lu sur une figure',
        'Lire des coordonnées puis calculer celles d\'un milieu',
        `On a tracé le segment $[AB]$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'segment')}Lire les coordonnées des points $A$ et $B$, puis calculer les coordonnées du milieu $I$ du segment $[AB]$.`,
        `(${this.decText(mx)};${this.decText(my)})`,
        'Les coordonnées du milieu sont les moyennes des coordonnées des extrémités : $x_I = \\frac{x_A + x_B}{2}$ et $y_I = \\frac{y_A + y_B}{2}$.',
        `Commence par lire $A$ et $B$ sur la figure, puis applique la formule du milieu.${half ? ' Le résultat peut être un nombre décimal.' : ''}`,
        `On lit $A(${A.x} ; ${A.y})$ et $B(${B.x} ; ${B.y})$. Alors $x_I = \\dfrac{${A.x} + ${this.paren(B.x)}}{2} = ${d(mx)}$ et $y_I = \\dfrac{${A.y} + ${this.paren(B.y)}}{2} = ${d(my)}$. Donc $I(${d(mx)} ; ${d(my)})$.`,
        { instruction: 'Saisir les coordonnées sous la forme (x ; y), avec une virgule pour un nombre décimal, par exemple (1,5 ; -2).' });
    },
_g2G1dist(tier) {
      let pts;
      do { pts = this._g2PickPts(['A', 'B'], 5, 2); } while (pts[0].x === pts[1].x || pts[0].y === pts[1].y);
      const [A, B] = pts;
      const dx = B.x - A.x;
      const dy = B.y - A.y;
      const d2 = dx * dx + dy * dy;
      const [k, m] = this._2nd_sqrtParts(d2);
      const tex = this._2nd_sqrtTex(d2);
      const simp = m === 1 ? ` = ${k}` : k > 1 ? ` = ${tex}` : '';
      return this.makeExact('2G1', tier, 'Distance lue dans un repère orthonormé',
        'Calculer une distance à partir de coordonnées lues sur une figure',
        `On a tracé le segment $[AB]$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'segment')}Lire les coordonnées des points $A$ et $B$, puis calculer la valeur exacte de la longueur $AB$, sous forme simplifiée.`,
        this._xsq(k, m),
        'Dans un repère orthonormé, $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.',
        'Lis $A$ et $B$, calcule les écarts d\'abscisses et d\'ordonnées (en carreaux), puis simplifie la racine carrée si possible.',
        `On lit $A(${A.x} ; ${A.y})$ et $B(${B.x} ; ${B.y})$, donc $x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$. Ainsi $AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${d2}}${simp}$.`,
        { instruction: m === 1 ? 'Saisir la valeur exacte (nombre entier).' : 'Saisir la valeur exacte, par exemple 2√5 (touche √ ou « sqrt »).' });
    },
_g2G1quad(tier) {
      const O = {
        carre: 'Un carré',
        rect: 'Un rectangle qui n\'est pas un carré',
        los: 'Un losange qui n\'est pas un carré',
        par: 'Un parallélogramme qui n\'est ni un rectangle ni un losange',
        non: 'Un quadrilatère qui n\'est pas un parallélogramme'
      };
      const type = this.randChoice(['carre', 'rect', 'los', 'par', 'non']);
      const nz = () => this.randNonZero(-3, 3);
      let u;
      let v;
      for (;;) {
        const p = nz();
        const q = this.randInt(-3, 3);
        if (type === 'carre') { u = [p, q]; v = [-q, p]; }
        else if (type === 'rect') { const k = this.randChoice([2, -2]); u = [p, q]; v = Math.random() < 0.4 ? [0, this.randNonZero(-4, 4)] : [-q * k, p * k]; if (v[0] === 0) u = [p, 0]; }
        else if (type === 'los') { if (!q || Math.abs(p) === Math.abs(q)) continue; u = [p, q]; v = Math.random() < 0.5 ? [q, p] : [p, -q]; }
        else { u = [p, q]; v = [this.randInt(-3, 3), nz()]; }
        const det = u[0] * v[1] - u[1] * v[0];
        const dot = u[0] * v[0] + u[1] * v[1];
        const nu = u[0] * u[0] + u[1] * u[1];
        const nv = v[0] * v[0] + v[1] * v[1];
        if (!det || nu < 2 || nv < 2) continue;
        if ((type === 'par' || type === 'non') && (dot === 0 || nu === nv)) continue;
        if (type === 'rect' && nu === nv) continue;
        const raw = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
        if (type === 'non') {
          const sh = this.randChoice([[1, 0], [-1, 0], [0, 1], [0, -1]]);
          raw[2] = [raw[2][0] + sh[0], raw[2][1] + sh[1]];
          const cr = raw.map((P, i) => {
            const Q = raw[(i + 1) % 4];
            const R = raw[(i + 2) % 4];
            return (Q[0] - P[0]) * (R[1] - Q[1]) - (Q[1] - P[1]) * (R[0] - Q[0]);
          });
          if (!(cr.every((c) => c > 0) || cr.every((c) => c < 0))) continue;
        }
        const xs = raw.map((P) => P[0]);
        const ys = raw.map((P) => P[1]);
        const w = Math.max(...xs) - Math.min(...xs);
        const h = Math.max(...ys) - Math.min(...ys);
        if (w > 9 || h > 9) continue;
        const ox = this.randInt(-5 - Math.min(...xs), 5 - Math.max(...xs));
        const oy = this.randInt(-5 - Math.min(...ys), 5 - Math.max(...ys));
        const pts = raw.map((P, i) => ({ n: 'ABCD'[i], x: P[0] + ox, y: P[1] + oy }));
        const [A, B, C, D] = pts;
        const d2 = (P, Q) => (P.x - Q.x) ** 2 + (P.y - Q.y) ** 2;
        const mid = (P, Q) => `(${this.dec((P.x + Q.x) / 2)} ; ${this.dec((P.y + Q.y) / 2)})`;
        const lec = `On lit $A(${A.x} ; ${A.y})$, $B(${B.x} ; ${B.y})$, $C(${C.x} ; ${C.y})$ et $D(${D.x} ; ${D.y})$.`;
        const mids = `Le milieu de $[AC]$ est $${mid(A, C)}$ et celui de $[BD]$ est $${mid(B, D)}$`;
        let sol;
        if (type === 'non') sol = `${lec} ${mids} : les diagonales n'ont pas le même milieu, donc $ABCD$ n'est pas un parallélogramme.`;
        else {
          const AC = d2(A, C);
          const BD = d2(B, D);
          const AB = d2(A, B);
          const BC = d2(B, C);
          sol = `${lec} ${mids} : les diagonales ont le même milieu, donc $ABCD$ est un parallélogramme. `
            + `De plus $AC^2 = ${AC}$ et $BD^2 = ${BD}$ : ${AC === BD ? 'les diagonales ont la même longueur, c\'est un rectangle' : 'les diagonales n\'ont pas la même longueur, ce n\'est pas un rectangle'}. `
            + `Enfin $AB^2 = ${AB}$ et $BC^2 = ${BC}$ : ${AB === BC ? 'deux côtés consécutifs ont la même longueur, c\'est un losange' : 'deux côtés consécutifs ont des longueurs différentes, ce n\'est pas un losange'}. `
            + `Donc $ABCD$ est ${O[type].charAt(0).toLowerCase() + O[type].slice(1)}.`;
        }
        return this._xa('keep', '2G1', tier, 'Nature d\'un quadrilatère lue dans un repère',
          'Démontrer la nature d\'un quadrilatère à l\'aide de coordonnées lues',
          `On a tracé le quadrilatère $ABCD$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'polygon')}Après avoir lu les coordonnées des sommets, déterminer la nature exacte du quadrilatère $ABCD$.`,
          O[type], Object.keys(O).filter((t) => t !== type).map((t) => O[t]),
          'Un quadrilatère est un parallélogramme si et seulement si ses diagonales ont le même milieu.',
          'Pour un parallélogramme : diagonales de même longueur ⇔ rectangle ; deux côtés consécutifs de même longueur ⇔ losange ; les deux à la fois ⇔ carré.',
          sol);
      }
    }
});
reg('2G1', 1, '_g2G1lec');
reg('2G1', 2, '_g2G1mil');
reg('2G1', 3, '_g2G1dist');
reg('2G1', 4, '_g2G1quad');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2G1() {
      const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 5, 13]]);
      const x1 = -rnd(1, 5), y1 = rnd(-4, 5), x2 = x1 + a, y2 = y1 + b;
      if (x2 === 0) return this.erreur_2G1();
      const v = { AB: c };
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'distance entre deux points', intro: `Dans un repère orthonormé, $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} calcule $AB$.`, fausse: 3, v,
          lignes: [`$AB = \\sqrt{(${x2} - ${par(x1)})^2 + (${y2} - ${par(y1)})^2}$`, `$AB = \\sqrt{${a}^2 + ${b}^2}$`, `$AB = ${a} + ${b}$`, `$AB = ${a + b}$`],
          pourquoi: 'La racine carrée d\'une somme n\'est pas la somme des racines carrées.',
          correction: `$AB = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}$.`,
          demande: 'Combien vaut $AB$ ?', reponse: c, cible: 'AB',
          indice: 'Calcule ce qui est sous la racine avant tout.', indice2: 'Dans un triangle rectangle, l\'hypoténuse est-elle égale à la somme des deux autres côtés ?'
        };
      }
      return {
        type: 'relations', sujet: 'soustraire une coordonnée négative', intro: `Dans un repère orthonormé, $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} calcule $AB$.`, fausse: 2, v,
        lignes: [`$AB^2 = (${x2} - ${par(x1)})^2 + (${y2} - ${par(y1)})^2$`, `$AB^2 = ${par(x2 + x1)}^2 + ${b}^2$`, `$AB^2 = ${(x2 + x1) ** 2 + b * b}$`],
        pourquoi: `$${x2} - ${par(x1)} = ${x2} + ${-x1} = ${a}$ : soustraire un nombre négatif, c'est ajouter son opposé.`,
        correction: `$AB^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $AB = ${c}$.`,
        demande: 'Combien vaut $AB$ ?', reponse: c, cible: 'AB',
        indice: 'Refais chaque soustraction en plaçant les abscisses sur une droite graduée.', indice2: 'Attention aux signes : $a - (-b) = a + b$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_2G1(tier) {
      const figThales = svg(280, 200, 'Triangle ABC ; M est sur le segment [AB], N est sur le segment [AC], les droites (MN) et (BC) sont parallèles. Figure non à l\'échelle.',
        L(110, 22, 30, 176) + L(110, 22, 250, 176) + L(30, 176, 250, 176, { c: BLUE, w: 2.4 }) + L(62, 114.4, 194, 114.4, { c: BLUE, w: 2.4 })
        + T(110, 16, 'A') + T(18, 186, 'B') + T(264, 186, 'C') + T(48, 114, 'M') + T(208, 114, 'N'));
      const figRectangle = svg(260, 180, 'Triangle ABC rectangle en A. Figure non à l\'échelle.',
        L(40, 150, 220, 150) + L(40, 150, 40, 30) + L(40, 30, 220, 150, { c: BLUE, w: 2.4 }) + L(54, 150, 54, 136, { c: RED }) + L(40, 136, 54, 136, { c: RED }) + T(28, 162, 'A') + T(234, 160, 'B') + T(30, 24, 'C'));
      const NOM = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' };
      const cotes = (s) => (s === 'B' ? ['AB', 'AC'] : ['AC', 'AB']);
      const quotient = (s, f) => { const [adj, opp] = cotes(s); return { cos: [adj, 'BC'], sin: [opp, 'BC'], tan: [opp, adj] }[f]; };
      const rad = (t) => t * Math.PI / 180;
      const net = (x, d) => Math.abs(x * 10 ** d % 1 - 0.5) > 0.04;
      const thales = () => {
        const [p, q] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 4]]), c = rnd(2, 5), AM = p * c, AB = q * c, donneMB = tier === 2;
        const [petit, grand] = pick([['AN', 'AC'], ['MN', 'BC']]), s = rnd(2, 7, [c]), u = p * s, v = q * s, versGrand = Math.random() < 0.5, x = versGrand ? v : u;
        return exo({
          title: 'Calculer une longueur avec le théorème de Thalès', skill: 'Réinvestir le théorème de Thalès',
          statement: `${figThales}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}$ cm, $${donneMB ? 'MB' : 'AB'} = ${donneMB ? AB - AM : AB}$ cm et $${versGrand ? petit : grand} = ${versGrand ? u : v}$ cm.\n\nCalculer $${versGrand ? grand : petit}$, en cm.`, answer: String(x),
          hint1: donneMB ? 'Attention : la longueur $MB$ ne figure pas dans les rapports de Thalès. Calcule d\'abord $AB$.' : 'Écris les trois rapports égaux du théorème de Thalès.', hint2: 'Dans chaque rapport, le numérateur est un côté du triangle $AMN$ et le dénominateur est le côté correspondant du triangle $ABC$.',
          solution: `${donneMB ? `$M$ est sur le segment $[AB]$ : $AB = AM + MB = ${AM} + ${AB - AM} = ${AB}$ cm.\n\n` : ''}Les droites $(MN)$ et $(BC)$ sont parallèles : d'après le théorème de Thalès, $\\dfrac{AM}{AB} = \\dfrac{${petit}}{${grand}}$, soit $${fr(AM, AB)} = ${versGrand ? fr(u, grand) : fr(petit, v)}$.\n\nDonc $${versGrand ? grand : petit} = ${versGrand ? fr(`${u} \\times ${AB}`, AM) : fr(`${v} \\times ${AM}`, AB)} = ${x}$ cm.`
        });
      };
      const rapport = () => {
        const [s1, s2, h] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), k = h > 5 ? 1 : rnd(1, 4), l = { AB: s1 * k, AC: s2 * k, BC: h * k };
        const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [adj, opp] = cotes(s), [n, d] = quotient(s, f);
        return exo({
          title: 'Cosinus, sinus ou tangente d\'un angle aigu', skill: 'Écrire un rapport trigonométrique dans un triangle rectangle',
          statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $AB = ${l.AB}$ cm, $AC = ${l.AC}$ cm et $BC = ${l.BC}$ cm.\n\nCalculer $\\${f} \\widehat{${s}}$.${IRR}`, answer: qa(l[n], l[d]),
          hint1: `Repère l'hypoténuse, puis le côté opposé et le côté adjacent à l'angle $\\widehat{${s}}$.`, hint2: { cos: 'Le cosinus est le quotient du côté adjacent par l\'hypoténuse.', sin: 'Le sinus est le quotient du côté opposé par l\'hypoténuse.', tan: 'La tangente est le quotient du côté opposé par le côté adjacent.' }[f],
          solution: `L'hypoténuse est $[BC]$. Pour l'angle $\\widehat{${s}}$, le côté adjacent est $[${adj}]$ et le côté opposé est $[${opp}]$.\n\n$\\${f} \\widehat{${s}} = ${fr(n, d)} = ${fr(l[n], l[d])}${G.gcd(l[n], l[d]) > 1 ? ` = ${ff(l[n], l[d])}` : ''}$.`
        });
      };
      const cote = () => {
        const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [n, d] = quotient(s, f), diviser = tier > 2, [connu, cherche] = diviser ? [n, d] : [d, n];
        let t, c, x;
        do { t = rnd(20, 70, [30, 45, 60]); c = rnd(4, 15); x = diviser ? c / Math[f](rad(t)) : c * Math[f](rad(t)); } while (!net(x, 1) || Number.isInteger(+x.toFixed(1)));
        return exo({
          title: 'Calculer une longueur par la trigonométrie', skill: 'Réinvestir la trigonométrie du triangle rectangle',
          statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $${connu} = ${c}$ cm et $\\widehat{${s}} = ${t}^\\circ$.\n\nCalculer $${cherche}$, en cm. Arrondir au dixième.`, answer: txt(+x.toFixed(1)),
          hint1: `Par rapport à l'angle $\\widehat{${s}}$, quel est le rôle du côté connu et celui du côté cherché : adjacent, opposé ou hypoténuse ?`, hint2: `Le rapport qui relie ces deux côtés est ${NOM[f]}. Vérifie que la calculatrice est en degrés.`,
          solution: `Dans le triangle $ABC$ rectangle en $A$ : $\\${f} \\widehat{${s}} = ${fr(n, d)}$.\n\nDonc $${cherche} = ${diviser ? `\\dfrac{${connu}}{\\${f} \\widehat{${s}}} = \\dfrac{${c}}{\\${f} ${t}^\\circ}` : `${connu} \\times \\${f} \\widehat{${s}} = ${c} \\times \\${f} ${t}^\\circ`} \\approx ${nb(+x.toFixed(1))}$ cm.`
        });
      };
      const angle = () => {
        const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [n, d] = quotient(s, f);
        let a, b, x;
        do { a = rnd(3, 12); b = f === 'tan' ? rnd(3, 12, [a]) : a + rnd(1, 9); x = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[f](a / b) * 180 / Math.PI; } while (!net(x, 0) || Math.abs(x - Math.round(x)) < 1e-6);
        return exo({
          title: 'Calculer un angle par la trigonométrie', skill: 'Réinvestir la trigonométrie du triangle rectangle',
          statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $${n} = ${a}$ cm et $${d} = ${b}$ cm.\n\nCalculer la mesure de l'angle $\\widehat{${s}}$, en degrés. Arrondir au degré.`, answer: String(Math.round(x)),
          hint1: `Par rapport à l'angle $\\widehat{${s}}$, quels sont les deux côtés connus : adjacent, opposé, hypoténuse ?`, hint2: `Écris ${NOM[f]} de l'angle, puis utilise la touche inverse de la calculatrice, réglée en degrés.`,
          solution: `$\\${f} \\widehat{${s}} = ${fr(n, d)} = ${fr(a, b)}$.\n\nÀ la calculatrice, on obtient $\\widehat{${s}} \\approx ${Math.round(x)}^\\circ$.`
        });
      };
      const volume = () => {
        const r = rnd(2, 6), h = rnd(3, 12), H = 3 * rnd(1, 5), s = 3 * rnd(1, 4);
        const [de, donnees, k, formule, indice] = pick([
          ['du cylindre', `Un cylindre a pour rayon $${r}$ cm et pour hauteur $${h}$ cm.`, r * r * h, `\\pi r^2 h = \\pi \\times ${r}^2 \\times ${h}`, 'Le volume d\'un cylindre est le produit de l\'aire de sa base par sa hauteur.'],
          ['du cône', `Un cône de révolution a pour rayon $${r}$ cm et pour hauteur $${H}$ cm.`, r * r * H / 3, `\\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${H}`, 'Un cône occupe le tiers du cylindre de même base et de même hauteur.'],
          ['de la boule', `Une boule a pour rayon $${s}$ cm.`, 4 * s ** 3 / 3, `\\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3} \\times \\pi \\times ${s}^3`, 'Le volume d\'une boule dépend du cube de son rayon.']
        ]);
        return exo({
          title: 'Volume d\'un solide usuel', skill: 'Calculer le volume d\'un cylindre, d\'un cône ou d\'une boule', statement: `${donnees} Donner la valeur exacte de son volume, en cm³, en fonction de $\\pi$.\n\n*Par exemple : 5π.*`, answer: `${k}π`,
          hint1: indice, hint2: `Écris la formule du volume ${de}, remplace les lettres par les longueurs et garde $\\pi$ dans le résultat.`,
          solution: `Le volume ${de}, en cm³, est $\\mathcal{V} = ${formule} = ${k}\\pi$.`
        });
      };
      const agrandir = () => {
        const [k, z] = pick([[2, 1], [3, 1], [5, 1], [10, 1], [1.5, 8], [0.5, 8], [0.1, 1000]]), aire = Math.random() < 0.5, x = z === 1 ? rnd(4, 30) : z === 8 ? 8 * rnd(2, 15) : 1000 * rnd(2, 9), e = aire ? 2 : 3, y = x * k ** e, u = aire ? 'cm²' : 'cm³';
        return exo({
          title: 'Effet d\'un agrandissement ou d\'une réduction', skill: 'Connaître l\'effet d\'un agrandissement sur les aires et les volumes',
          statement: `Un solide a ${aire ? 'une aire totale' : 'un volume'} de $${nb(x)}$ ${u}. On en fabrique ${k > 1 ? 'un agrandissement' : 'une réduction'} de rapport $${nb(k)}$.\n\nCalculer ${aire ? 'l\'aire totale' : 'le volume'} du nouveau solide, en ${u}.`, answer: txt(y),
          hint1: `Le rapport $${nb(k)}$ multiplie les longueurs. ${aire ? 'Une aire s\'obtient en multipliant deux longueurs.' : 'Un volume s\'obtient en multipliant trois longueurs.'}`, hint2: `Dans un agrandissement ou une réduction de rapport $k$, ${aire ? 'les aires sont multipliées par $k^2$' : 'les volumes sont multipliés par $k^3$'}.`,
          solution: `Dans un agrandissement ou une réduction de rapport $k$, ${aire ? 'les aires sont multipliées par $k^2$' : 'les volumes sont multipliés par $k^3$'}.\n\nIci, $${nb(k)}^${e} = ${nb(k ** e)}$, puis $${nb(x)} \\times ${nb(k ** e)} = ${nb(y)}$. On trouve $${nb(y)}$ ${u}.`
        });
      };
      const retrouver = () => {
        const k = pick([2, 3, 4, 5]), S = rnd(3, 20) * 5, V = rnd(2, 12) * 5, versAire = Math.random() < 0.5;
        const [x1, u1, x2, u2, e1, e2] = versAire ? [V, 'cm³', S, 'cm²', 3, 2] : [S, 'cm²', V, 'cm³', 2, 3];
        return exo({
          title: 'Effet d\'un agrandissement ou d\'une réduction', skill: 'Relier l\'effet d\'un agrandissement sur les aires et sur les volumes',
          statement: `Un solide a ${versAire ? 'un volume' : 'une aire totale'} de $${x1}$ ${u1}. Un agrandissement de ce solide a ${versAire ? 'un volume' : 'une aire totale'} de $${nb(x1 * k ** e1)}$ ${u1}.\n\n${versAire ? 'L\'aire totale' : 'Le volume'} du solide de départ est $${x2}$ ${u2}. Calculer ${versAire ? 'l\'aire totale' : 'le volume'} de l'agrandissement, en ${u2}.`, answer: String(x2 * k ** e2),
          hint1: `Par quel nombre ${versAire ? 'le volume a-t-il été multiplié' : 'l\'aire a-t-elle été multipliée'} ? Déduis-en d'abord le rapport $k$ de l'agrandissement.`, hint2: 'Les longueurs sont multipliées par $k$, les aires par $k^2$ et les volumes par $k^3$.',
          solution: `${versAire ? 'Le volume a été multiplié' : 'L\'aire a été multipliée'} par $${nb(x1 * k ** e1)} \\div ${x1} = ${k ** e1}$. Or $${k}^${e1} = ${k ** e1}$ : le rapport de l'agrandissement est donc $${k}$.\n\n${versAire ? 'L\'aire est multipliée' : 'Le volume est multiplié'} par $${k}^${e2} = ${k ** e2}$, et $${x2} \\times ${k ** e2} = ${nb(x2 * k ** e2)}$. On trouve $${nb(x2 * k ** e2)}$ ${u2}.`
        });
      };
      return tire(tier, { 1: [thales, rapport], 2: [thales, cote, volume], 3: [cote, angle, agrandir], 4: [retrouver] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2G1"] = "73cef3";
