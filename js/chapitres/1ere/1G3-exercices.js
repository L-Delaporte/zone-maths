// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_1re_rad(n) {
    let k = 1;
    let m = n;
    for (let d = 2; d * d <= m; d++) {
      while (m % (d * d) === 0) { m /= d * d; k *= d; }
    }
    return [k, m];
  },
_1re_sqrt(n) {
    if (n === 0) return '0';
    const [k, m] = this._1re_rad(n);
    if (m === 1) return String(k);
    return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
  },
_x1G3proj() {
    const [a, b] = this.randChoice([[1, 0], [0, 1], [1, 1], [1, -1], [1, 2], [2, 1], [3, 4], [1, 3], [2, -1]]);
    const xA = this.randInt(-6, 6); const yA = this.randInt(-6, 6);
    let c;
    do { c = this.randInt(-10, 10); } while (a * xA + b * yA + c === 0);
    const n2 = a * a + b * b;
    const t = a * xA + b * yA + c;
    const H = [[xA * n2 - t * a, n2], [yA * n2 - t * b, n2]];
    const eq = `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
    const hx = this.poly([[xA, ''], [a, 't']]) || '0';
    const hy = this.poly([[yA, ''], [b, 't']]) || '0';
    return this.makeExact('1G3', 4, 'Projeté orthogonal d\'un point sur une droite',
      'Déterminer les coordonnées du projeté orthogonal d\'un point sur une droite',
      `Dans un repère orthonormé, on donne $A(${xA} ; ${yA})$ et la droite $D : ${eq}$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $D$.`,
      `(${this._xf(H[0][0], H[0][1])};${this._xf(H[1][0], H[1][1])})`,
      `$\\vec{n}(${a} ; ${b})$ est normal à $D$, donc c'est un vecteur directeur de la droite $(AH)$, perpendiculaire à $D$ : il existe un réel $t$ tel que $\\overrightarrow{AH} = t\\,\\vec{n}$.`,
      `On en déduit $H(${hx} ; ${hy})$. Remplace $x$ et $y$ par ces expressions dans l'équation de $D$.`,
      `$\\vec{n}$ est un vecteur directeur de la droite $(AH)$ : il existe un réel $t$ tel que $\\overrightarrow{AH} = t\\,\\vec{n}$, soit $H(${hx} ; ${hy})$. Comme $H \\in D$, en remplaçant $x$ par $${hx}$ et $y$ par $${hy}$ dans l'équation de $D$, on obtient $${this.coefStr(n2, 't')} = ${-t}$${n2 === 1 ? '' : `, soit $t = ${this.frac(-t, n2)}$`}. Donc $H\\left(${this.frac(H[0][0], H[0][1])} ; ${this.frac(H[1][0], H[1][1])}\\right)$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y), par exemple (3/5;-1).' });
  },
_xTri3() {
    let a; let b; let c;
    do { a = this.randInt(2, 12); b = this.randInt(2, 12); c = this.randInt(2, 12); }
    while (a >= b + c || b >= a + c || c >= a + b || (a === b && b === c));
    return [a, b, c];
  },
_x1G3cos() {
    const [a, b, c] = this._xTri3();
    const num = b * b + c * c - a * a;
    const den = 2 * b * c;
    return this.makeExact('1G3', 1, 'Cosinus d\'un angle à partir des trois côtés',
      'Calculer $\\cos\\widehat{A}$ avec la formule d\'Al-Kashi',
      `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Calculer la valeur exacte de $\\cos\\widehat{BAC}$.`,
      this._xf(num, den),
      'Formule d\'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$. Isole $\\cos\\widehat{A}$.',
      `$${a * a} = ${c * c} + ${b * b} - 2 \\times ${c} \\times ${b} \\times \\cos\\widehat{A}$, donc $${den}\\cos\\widehat{A} = ${c * c} + ${b * b} - ${a * a}$.`,
      `D'après la formule d'Al-Kashi, $\\cos\\widehat{A} = \\dfrac{AB^2 + AC^2 - BC^2}{2 \\times AB \\times AC} = \\dfrac{${c * c} + ${b * b} - ${a * a}}{2 \\times ${c} \\times ${b}} = ${(() => { const raw = num === 0 ? '0' : `${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{${den}}`; const red = this.frac(num, den).replace('\\frac', '\\dfrac'); return raw === red ? raw : `${raw} = ${red}`; })()}$.${num === 0 ? ' Le triangle est rectangle en $A$.' : num < 0 ? ' Le cosinus est négatif : l\'angle est obtus.' : ''}`,
      { instruction: this._XQ });
  },
gen_1G3(tier) {
    const xq = this._lyX('1G3', tier, [2, 2, 3, 2][tier - 1]);
    if (xq) return xq;
    if (tier === 1) {
      if (this.randInt(0, 1) === 0) {
        const b = this.randInt(2, 10); const c = this.randInt(2, 10);
        const obtuse = this.randInt(0, 1) === 1;
        const a2 = b * b + c * c + (obtuse ? 1 : -1) * b * c;
        return this._xa([String(a2), 'Saisir la valeur exacte de $BC^2$.'], '1G3', 1, 'Formule d\'Al-Kashi : calcul d\'une longueur',
          "Appliquer $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$",
          `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${obtuse ? 120 : 60}^\\circ$. Calculer $BC^2$.`,
          `$BC^2 = ${a2}$`,
          [`$BC^2 = ${b * b + c * c + (obtuse ? -1 : 1) * b * c}$`, `$BC^2 = ${b * b + c * c}$`, `$BC^2 = ${(b + c) * (b + c)}$`, `$BC^2 = ${a2 + b * c}$`],
          "Formule d'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$.",
          `$\\cos(${obtuse ? 120 : 60}^\\circ) = ${obtuse ? '-' : ''}\\frac{1}{2}$.`,
          `$BC^2 = ${c * c} + ${b * b} - 2 \\times ${c} \\times ${b} \\times ${obtuse ? '\\left(-\\frac{1}{2}\\right)' : '\\frac{1}{2}'} = ${a2}$, donc $BC = \\sqrt{${a2}}${this._1re_sqrt(a2) === `\\sqrt{${a2}}` ? '' : ' = ' + this._1re_sqrt(a2)}$.`
        );
      }
      const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
      const c = this.randInt(-9, 9);
      const candidats = [[-b, a], [b, a], [a, -b], [b, -a]];
      if (Math.abs(a) === Math.abs(b)) candidats.push([a + 1, b], [a, b + 1]);
      const distracteurs = candidats.filter(([u, v]) => a * v - b * u !== 0).map(([u, v]) => `$\\vec{n}(${u} ; ${v})$`);
      return this.makeMcq('1G3', 1, 'Vecteur normal à une droite',
        "Lire un vecteur normal $\\vec{n}(a ; b)$ sur l'équation $ax + by + c = 0$",
        `Parmi les vecteurs suivants, lequel est un vecteur normal à la droite d'équation $${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0$ ?`,
        `$\\vec{n}(${a} ; ${b})$`,
        distracteurs,
        "Une droite d'équation $ax + by + c = 0$ admet $\\vec{n}(a ; b)$ comme vecteur normal.",
        "Ne confonds pas avec le vecteur directeur $\\vec{u}(-b ; a)$.",
        `Un vecteur normal est $\\vec{n}(${a} ; ${b})$ (coefficients de $x$ et de $y$). Les vecteurs $(${-b} ; ${a})$ et $(${b} ; ${-a})$ sont directeurs.`
      );
    }
    if (tier === 2) {
      const sub2 = this.randInt(0, 3);
      if (sub2 === 1) {
        const tri = this.randChoice([[7, 3, 8, 60], [7, 5, 8, 60], [13, 7, 15, 60], [13, 8, 15, 60], [7, 3, 5, 120], [19, 5, 16, 120], [14, 6, 10, 120], [13, 7, 8, 120]]);
        const k = this.randInt(1, 3);
        const [a, b, c, ang] = tri.map((t, i) => (i < 3 ? t * k : t));
        return this._xa([String(ang), 'Saisir la mesure en degrés (nombre seul).'], '1G3', 2, 'Mesure d\'un angle avec Al-Kashi',
          "Calculer $\\cos\\widehat{A}$ puis reconnaître l'angle",
          `Dans un triangle $ABC$, $BC = ${a}$, $AC = ${b}$ et $AB = ${c}$. Quelle est la mesure de l'angle $\\widehat{BAC}$ ?`,
          `$${ang}^\\circ$`,
          ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$150^\\circ$'].filter((s) => s !== `$${ang}^\\circ$`),
          "$\\cos\\widehat{A} = \\frac{AB^2 + AC^2 - BC^2}{2 \\times AB \\times AC}$.",
          `$AB^2 + AC^2 - BC^2 = ${c * c + b * b - a * a}$.`,
          `$\\cos\\widehat{BAC} = \\frac{${c * c} + ${b * b} - ${a * a}}{2 \\times ${c} \\times ${b}} = ${this.frac(c * c + b * b - a * a, 2 * b * c)}$, donc $\\widehat{BAC} = ${ang}^\\circ$.`
        );
      }
      if (sub2 === 0) {
        let a; let b; let c;
        do { a = this.randInt(3, 12); b = this.randInt(3, 12); c = this.randInt(3, 12); } while (a >= b + c || b >= a + c || c >= a + b);
        const num = b * b + c * c - a * a;
        const cs = this.frac(num, 2 * b * c);
        return this.makeMcq('1G3', 2, 'Formule d\'Al-Kashi : cosinus d\'un angle',
          "Isoler $\\cos\\widehat{A}$ dans la formule d'Al-Kashi",
          `Dans un triangle $ABC$, $BC = ${a}$, $AC = ${b}$ et $AB = ${c}$. Calculer $\\cos\\widehat{BAC}$.`,
          `$\\cos\\widehat{BAC} = ${cs}$`,
          [`$\\cos\\widehat{BAC} = ${this.frac(-num, 2 * b * c)}$`, `$\\cos\\widehat{BAC} = ${this.frac(a * a + b * b - c * c, 2 * a * b)}$`, `$\\cos\\widehat{BAC} = ${this.frac(num, b * c)}$`, `$\\cos\\widehat{BAC} = ${this.frac(b * b + c * c + a * a, 2 * b * c)}$`],
          "$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$.",
          "Isole $\\cos\\widehat{A} = \\frac{AB^2 + AC^2 - BC^2}{2 \\times AB \\times AC}$.",
          `$\\cos\\widehat{BAC} = \\frac{${c}^2 + ${b}^2 - ${a}^2}{2 \\times ${c} \\times ${b}} = ${cs}$.`
        );
      }
      const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
      const xA = this.randInt(-5, 5); const yA = this.randInt(-5, 5);
      const c = -(a * xA + b * yA);
      const eq = (cc) => `$${this.poly([[a, 'x'], [b, 'y'], [cc, '']])} = 0$`;
      return this._xa([`(${a};${b};${c})`, 'Avec le vecteur normal $\\vec{n}$ donné, l\'équation s\'écrit $ax + by + c = 0$ : saisir (a ; b ; c).'], '1G3', 2, 'Équation d\'une droite de vecteur normal donné',
        "Utiliser $\\overrightarrow{AM} \\cdot \\vec{n} = 0$",
        `Déterminer une équation cartésienne de la droite passant par $A(${xA} ; ${yA})$ et de vecteur normal $\\vec{n}(${a} ; ${b})$.`,
        eq(c),
        [eq(-c), `$${this.poly([[-b, 'x'], [a, 'y'], [b * xA - a * yA, '']])} = 0$`, eq(c + 1), `$${this.poly([[a, 'x'], [b, 'y']])} = ${-c === 0 ? 1 : -c + 1}$`].filter(Boolean),
        "$M(x ; y)$ appartient à la droite si et seulement si $\\overrightarrow{AM} \\cdot \\vec{n} = 0$.",
        `$\\overrightarrow{AM}(x ${this.formatSign(-xA)} ; y ${this.formatSign(-yA)})$.`.replace(/x \+ 0|x - 0/, 'x').replace(/y \+ 0|y - 0/, 'y'),
        `$\\overrightarrow{AM} \\cdot \\vec{n} = ${this.poly([[a, xA === 0 ? 'x' : `(x ${this.formatSign(-xA)})`], [b, yA === 0 ? 'y' : `(y ${this.formatSign(-yA)})`]])} = 0 \\iff ${eq(c).slice(1, -1)}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      const h = this.randInt(-6, 6); const k = this.randInt(-6, 6); const r = this.randInt(1, 8);
      const sq = (v, t) => (t === 0 ? `${v}^2` : `(${v} ${this.formatSign(-t)})^2`);
      if (fam === 0) {
        const e = (hh, kk, rr) => `$${sq('x', hh)} + ${sq('y', kk)} = ${rr}$`;
        return this._xa([`(${h};${k};${r * r})`, 'L\'équation s\'écrit $(x - a)^2 + (y - b)^2 = R$ : saisir (a ; b ; R).'], '1G3', 3, 'Équation d\'un cercle',
          "Écrire $(x - x_\\Omega)^2 + (y - y_\\Omega)^2 = r^2$",
          `Quelle est une équation du cercle de centre $\\Omega(${h} ; ${k})$ et de rayon $${r}$ ?`,
          e(h, k, r * r),
          [e(-h, -k, r * r), e(h, k, r), e(k, h, r * r), e(h, k, 2 * r)],
          "$M(x ; y)$ est sur le cercle si et seulement si $\\Omega M^2 = r^2$.",
          `Le rayon vaut $${r}$ : le membre de droite est $r^2$, et non $r$.`,
          `$\\Omega M^2 = r^2 \\iff ${e(h, k, r * r).slice(1, -1)}$.`
        );
      }
      if (fam === 1) {
        const D = -2 * h; const E = -2 * k; const F = h * h + k * k - r * r;
        return this._xa([`(${h};${k};${r})`, 'Saisir (a ; b ; r), où $\\Omega(a ; b)$ est le centre et $r$ le rayon.'], '1G3', 3, 'Centre et rayon d\'un cercle',
          "Retrouver la forme $(x - a)^2 + (y - b)^2 = r^2$ en complétant les carrés",
          `L'ensemble des points $M(x ; y)$ tels que $${this.poly([[1, 'x^2'], [1, 'y^2'], [D, 'x'], [E, 'y'], [F, '']])} = 0$ est un cercle. Quels sont son centre et son rayon ?`,
          `$\\Omega(${h} ; ${k})$ et $r = ${r}$`,
          [`$\\Omega(${-h} ; ${-k})$ et $r = ${r}$`, `$\\Omega(${h} ; ${k})$ et $r = ${r * r}$`, `$\\Omega(${D} ; ${E})$ et $r = ${r}$`, `$\\Omega(${-h} ; ${-k})$ et $r = ${this._1re_sqrt(Math.abs(F)) }$`],
          "Complète les carrés : $x^2 - 2ax = (x - a)^2 - a^2$.",
          h !== 0 ? `$${this.poly([[1, 'x^2'], [D, 'x']])} = ${sq('x', h)} - ${h * h}$.` : k !== 0 ? `$${this.poly([[1, 'y^2'], [E, 'y']])} = ${sq('y', k)} - ${k * k}$.` : 'Ici il n\'y a pas de terme du premier degré.',
          `On obtient $${sq('x', h)} + ${sq('y', k)} = ${r * r}$ : centre $\\Omega(${h} ; ${k})$, rayon $\\sqrt{${r * r}} = ${r}$.`
        );
      }
      let A; let B;
      do {
        A = [this.randInt(-6, 6), this.randInt(-6, 6)];
        B = [this.randInt(-6, 6), this.randInt(-6, 6)];
      } while ((A[0] + B[0]) % 2 !== 0 || (A[1] + B[1]) % 2 !== 0 || (A[0] === B[0] && A[1] === B[1]));
      const cx = (A[0] + B[0]) / 2; const cy = (A[1] + B[1]) / 2;
      const r2 = ((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2) / 4;
      const e = (hh, kk, rr) => `$${sq('x', hh)} + ${sq('y', kk)} = ${rr}$`;
      return this._xa([`(${cx};${cy};${r2})`, 'L\'équation s\'écrit $(x - a)^2 + (y - b)^2 = R$ : saisir (a ; b ; R).'], '1G3', 3, 'Cercle de diamètre $[AB]$',
        "Utiliser $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ ou le milieu de $[AB]$",
        `Soit $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$. Quelle est une équation du cercle de diamètre $[AB]$ ?`,
        e(cx, cy, r2),
        [e(cx, cy, 4 * r2), e(-cx, -cy, r2), e(cx, cy, Math.round(Math.sqrt(r2)) ** 2 === r2 ? Math.sqrt(r2) : 2 * r2), e(B[0] - A[0], B[1] - A[1], r2)],
        "Le centre est le milieu de $[AB]$ et le rayon vaut $\\frac{AB}{2}$.",
        `Le milieu de $[AB]$ est $I(${cx} ; ${cy})$.`,
        `$I(${cx} ; ${cy})$ et $AB^2 = ${4 * r2}$, donc $r^2 = \\frac{AB^2}{4} = ${r2}$. Équation : ${e(cx, cy, r2)}.`
      );
    }
    if (this.randInt(0, 1) === 0) {
      const tri = this.randChoice([[7, 3, 8, 60], [7, 5, 8, 60], [13, 7, 15, 60], [13, 8, 15, 60], [7, 3, 5, 120], [19, 5, 16, 120], [14, 6, 10, 120], [13, 7, 8, 120]]);
      const k = this.randInt(1, 3);
      const [a, b, c, ang] = tri.map((t, i) => (i < 3 ? t * k : t));
      const atB = this.randInt(0, 1) === 0;
      const V = atB ? 'B' : 'C';
      const adj = atB ? c : b;
      const opp = atB ? b : c;
      const adjN = atB ? 'AB' : 'AC'; const oppN = atB ? 'AC' : 'AB';
      const ang2 = atB ? '\\widehat{ABC}' : '\\widehat{ACB}';
      const num = adj * adj + a * a - opp * opp; const den = 2 * adj * a;
      const g = (x, y) => (y === 0 ? Math.abs(x) : g(y, x % y));
      const d = g(Math.abs(num), den);
      const ansIn = den / d === 1 ? String(num / d) : `${num / d}/${den / d}`;
      const cosA = ang === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}';
      return this.makeExact('1G3', 4, 'Défi : Al-Kashi en deux temps',
        "Enchaîner deux applications de la formule d'Al-Kashi",
        `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${ang}^\\circ$.\n1. Calculer $BC$.\n2. En déduire la valeur exacte de $\\cos${ang2}$.`,
        ansIn,
        `Calcule d'abord $BC$ avec la formule d'Al-Kashi appliquée à l'angle $\\widehat{A}$. Applique ensuite la formule une seconde fois, à l'angle de sommet $${V}$, et isole son cosinus.`,
        `Ici, $BC^2 = ${b}^2 + ${c}^2 - 2 \\times ${b} \\times ${c} \\times \\cos(${ang}^\\circ)$ avec $\\cos(${ang}^\\circ) = ${cosA}$. Puis $${oppN}^2 = ${adjN}^2 + BC^2 - 2 \\times ${adjN} \\times BC \\times \\cos${ang2}$.`,
        `1. $BC^2 = ${b * b} + ${c * c} - 2 \\times ${b} \\times ${c} \\times ${ang === 60 ? cosA : `\\left(${cosA}\\right)`} = ${a * a}$, donc $BC = ${a}$.\n2. $\\cos${ang2} = \\frac{${adjN}^2 + BC^2 - ${oppN}^2}{2 \\times ${adjN} \\times BC} = \\frac{${adj * adj} + ${a * a} - ${opp * opp}}{2 \\times ${adj} \\times ${a}} = ${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}${d === 1 ? '' : ` = ${this.frac(num, den)}`}$.`,
        { instruction: 'Saisir la valeur exacte de ce cosinus, par exemple -1/7.' });
    }
    {
      let AB; let AC; let BC;
      do { AB = this.randInt(2, 10); AC = this.randInt(2, 10); BC = 2 * this.randInt(1, 8); } while (AB >= AC + BC || AC >= AB + BC || BC >= AB + AC);
      const ai2 = (AB * AB + AC * AC) / 2 - BC * BC / 4;
      const ai2s = this.isDecimal(ai2) ? this.dec(ai2) : this.frac(2 * (AB * AB + AC * AC) - BC * BC, 4);
      return this.makeMcq('1G3', 4, 'Théorème de la médiane',
        "Utiliser $AB^2 + AC^2 = 2AI^2 + \\frac{BC^2}{2}$",
        `**Pour aller plus loin** (non exigible).\n\nDans un triangle $ABC$, $AB = ${AB}$, $AC = ${AC}$ et $BC = ${BC}$. On note $I$ le milieu de $[BC]$. On rappelle le théorème de la médiane : $AB^2 + AC^2 = 2AI^2 + \\frac{BC^2}{2}$. Calculer $AI^2$.`,
        `$AI^2 = ${ai2s}$`,
        [`$AI^2 = ${this.dec((AB * AB + AC * AC) / 2 + BC * BC / 4)}$`, `$AI^2 = ${this.dec(AB * AB + AC * AC - BC * BC / 2)}$`, `$AI^2 = ${this.dec((AB * AB + AC * AC - BC * BC) / 2)}$`, `$AI^2 = ${this.dec(ai2 + 1)}$`],
        "Isole $AI^2$ dans la formule rappelée : $2AI^2 = AB^2 + AC^2 - \\frac{BC^2}{2}$.",
        `$\\frac{BC^2}{2} = ${BC * BC / 2}$.`,
        `$2AI^2 = AB^2 + AC^2 - \\frac{BC^2}{2} = ${AB * AB} + ${AC * AC} - ${BC * BC / 2} = ${AB * AB + AC * AC - BC * BC / 2}$, donc $AI^2 = ${ai2s}$.`
      );
    }
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1G3': { 1: ['_x1G3cos'], 4: ['_x1G3proj'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1G3() {
      const b = rnd(2, 8), c = rnd(2, 8, [b]), R = b * b + c * c - b * c;
      return {
        type: 'relations', sujet: 'formule d\'Al-Kashi', intro: `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = 60^\\circ$. ${nom()} calcule $BC^2$.`, fausse: 3, v: { BC: Math.sqrt(R), AB: c, AC: b, BAC: 60 },
        lignes: ['$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos(\\widehat{BAC})$', `$BC^2 = ${c * c} + ${b * b} - ${2 * b * c} \\times 0{,}5$`, `$BC^2 = ${b * b + c * c - 2 * b * c} \\times 0{,}5$`, `$BC^2 = ${dec((b * b + c * c - 2 * b * c) / 2)}$`],
        pourquoi: `La multiplication est prioritaire : $0{,}5$ ne multiplie que $${2 * b * c}$.`,
        correction: `$BC^2 = ${b * b + c * c} - ${b * c} = ${R}$.`,
        demande: 'Combien vaut $BC^2$ ?', reponse: R, cible: 'BC^2',
        indice: 'Dans quel ordre fait-on les opérations ?', indice2: 'Calcule d\'abord tout le produit $2 \\times AB \\times AC \\times \\cos$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1G3(tier) {
      if (tier > 3) return null;
      const obtus = tier > 1 && Math.random() < 0.6, t = obtus ? 120 : 60, b = rnd(2, 9), c = rnd(3, 9, [b]), S = b * b + c * c + (obtus ? b * c : -b * c);
      const m = 120 / Math.max(b, c), dx = c * m, ax = obtus ? 90 : 45, ay = 150, cx = ax + b * m * Math.cos(t * Math.PI / 180), cy = ay - b * m * Math.sin(t * Math.PI / 180);
      const nb = Math.hypot(cy - ay, cx - ax);
      const fig = svg(280, 196, `Triangle ABC. AB = ${c}, AC = ${b}, angle A : ${t} degrés.`, `<polygon points="${R(ax)},${ay} ${R(ax + dx)},${ay} ${R(cx)},${R(cy)}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>`
        + `<path d="M ${R(ax + 22)} ${ay} A 22 22 0 0 0 ${R(ax + 22 * (cx - ax) / nb)} ${R(ay + 22 * (cy - ay) / nb)}" fill="none" stroke="${RED}" stroke-width="2"/>`
        + T(ax - 12, ay + 10, 'A') + T(ax + dx + 12, ay + 10, 'B') + T(cx, cy - 9, 'C') + T(ax + dx / 2, ay + 19, String(c)) + T((ax + cx) / 2 - 13, (ay + cy) / 2 + (obtus ? 12 : -2), String(b)) + (obtus || dx < 75 ? T(ax + dx / 2, ay + 38, `angle A : ${t}°`, { s: 13, c: RED }) : T(ax + 40, ay - 12, `${t}°`, { s: 13, c: RED })));
      return exo({
        title: 'Al-Kashi sur une figure', skill: 'Appliquer la formule d\'Al-Kashi à partir d\'une figure',
        statement: `${fig}Calculer $BC^2$.`, answer: String(S),
        hint1: 'Quels côtés encadrent l\'angle donné ?', hint2: `$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos(\\widehat{A})$, avec $\\cos(${t}^\\circ) = ${obtus ? '-0{,}5' : '0{,}5'}$.`,
        solution: `$BC^2 = ${c}^2 + ${b}^2 - 2 \\times ${c} \\times ${b} \\times ${obtus ? '(-0{,}5)' : '0{,}5'} = ${b * b + c * c} ${obtus ? '+' : '-'} ${b * c} = ${S}$.${obtus ? ' L\'angle est obtus : $BC$ est plus long que dans un triangle rectangle.' : ''}`
      });
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_1G3(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'On veut démontrer la formule d\'Al-Kashi dans un triangle $ABC$ : $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos(\\widehat{A})$. Les étapes sont mélangées.',
        etapes: ['On décompose le vecteur $\\overrightarrow{BC}$ avec la relation de Chasles : $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.', 'On prend le carré scalaire de cette différence : $BC^2 = \\left(\\overrightarrow{AC} - \\overrightarrow{AB}\\right)^2$.', 'On développe ce carré : $BC^2 = AC^2 - 2\\,\\overrightarrow{AC} \\cdot \\overrightarrow{AB} + AB^2$.', 'On remplace enfin le produit scalaire obtenu par $AB \\times AC \\times \\cos(\\widehat{A})$, ce qui donne la formule.'],
        retenir: 'Al-Kashi est le développement d\'un carré scalaire. Si l\'angle $\\widehat{A}$ est droit, on retrouve le théorème de Pythagore.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1G3"] = "d1ac43";
