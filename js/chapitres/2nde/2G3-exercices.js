// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2G3(tier) {
    const xq = this._lyX('2G3', tier, [1, 1, 2, 1][tier - 1]);
    if (xq) return xq;
    const pt = (n, x, y) => `${n}(${x} ; ${y})`;
    const red = (m, p) => `y = ${this.poly([[m, 'x'], [p, '']])}`;
    const cart = (a, b, c) => `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
    if (tier === 1) {
      let mDen = 1;
      let mNum = this.randNonZero(-4, 4);
      if (Math.random() < 0.35) {
        mDen = this.randChoice([2, 3]);
        mNum = this.randNonZero(-5, 5);
        if (this.gcd(mNum, mDen) !== 1) return this.gen_2G3(1);
      }
      const x1 = this.randNonZero(-6, 6);
      const y1 = this.randNonZero(-6, 6);
      const k = this.randNonZero(-3, 3);
      const x2 = x1 + k * mDen;
      const y2 = y1 + k * mNum;
      const mT = this.frac(mNum, mDen);
      const pN = y1 * mDen - mNum * x1;
      const pT = this.frac(pN, mDen);
      const eq = (m, pp) => `y = ${this.poly([[m, 'x'], [pp, '']])}`;
      const ans = eq(mT, pT);
      const cands = [
        eq(this.frac(mDen, mNum), pT),
        eq(mT, this.frac(-pN, mDen)),
        eq(this.frac(-mNum, mDen), pT),
        eq(mT, String(y1)),
        eq(mT, this.frac(pN + mDen, mDen)),
        eq(this.frac(-mNum, mDen), this.frac(y1 * mDen + mNum * x1, mDen))
      ];
      const slope = `\\frac{y_B - y_A}{x_B - x_A} = ${(y2 - y1)} \\div ${this.paren(x2 - x1)} = ${mT}`;
      return this._xa([this._xeq([mNum, mDen], [pN, mDen]), this._XDROITE, null, 'equationDroite'], '2G3', 1, 'Équation réduite d\'une droite',
        'Calculer le coefficient directeur puis l\'ordonnée à l\'origine',
        `Déterminer l'équation réduite de la droite $(AB)$ avec $${pt('A', x1, y1)}$ et $${pt('B', x2, y2)}$.`,
        `$${ans}$`, cands.map((c) => `$${c}$`),
        'Coefficient directeur : $m = \\frac{y_B - y_A}{x_B - x_A}$.',
        'Puis l\'ordonnée à l\'origine : $p = y_A - m x_A$.',
        `$m = ${slope}$. Puis $p = y_A - m x_A = ${y1} - ${this.paren(mT)} \\times ${this.paren(x1)} = ${pT}$. Donc $(AB) : ${ans}$.`
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.5) {
        const A = [this.randInt(-6, 6), this.randInt(-6, 6)];
        const u = [this.randNonZero(-5, 5), this.randNonZero(-5, 5)];
        if (this.gcd(u[0], u[1]) !== 1) return this.gen_2G3(3);
        const a = u[1];
        const b = -u[0];
        const c = -(a * A[0] + b * A[1]);
        const ans = cart(a, b, c);
        return this.makeMcq('2G3', 3, 'Équation cartésienne d\'une droite',
          'Utiliser un vecteur directeur $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$',
          `Déterminer une équation cartésienne de la droite passant par $${pt('A', A[0], A[1])}$ et de vecteur directeur $\\vec{u}\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}$.`,
          `$${ans}$`,
          [`$${cart(u[0], u[1], -(u[0] * A[0] + u[1] * A[1]))}$`, `$${cart(a, b, -c === c ? c + 1 : -c)}$`, `$${cart(a, -b, -(a * A[0] - b * A[1]))}$`, `$${cart(u[1], u[0], -(u[1] * A[0] + u[0] * A[1]))}$`],
          'Un vecteur directeur de $ax + by + c = 0$ est $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$.',
          `Avec $\\vec{u}\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}$ on prend $a = ${a}$ et $b = ${b}$, puis on trouve $c$ avec $A$.`,
          `$-b = ${u[0]}$ et $a = ${u[1]}$ donnent $${cart(a, b, 0).replace(' = 0', '')} + c = 0$. Comme $A$ est sur la droite : $${this.paren(a)} \\times ${this.paren(A[0])} + ${this.paren(b)} \\times ${this.paren(A[1])} + c = 0$, d'où $c = ${c}$. Une équation est $${ans}$.`.replace(/\$0 \+ c = 0\$/, '$c = 0$')
        );
      }
      const a = this.randNonZero(-6, 6);
      const b = this.randNonZero(-6, 6);
      const c = this.randInt(-9, 9);
      if (this.gcd(a, b) !== 1) return this.gen_2G3(3);
      const U = (x, y) => `\\vec{u}\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}`;
      return this.makeMcq('2G3', 3, 'Vecteur directeur d\'une droite',
        'Lire un vecteur directeur sur une équation cartésienne',
        `Lequel des vecteurs suivants est un vecteur directeur de la droite $d : ${cart(a, b, c)}$ ?`,
        `$${U(-b, a)}$`,
        [`$${U(a, b)}$`, `$${U(b, a)}$`, `$${U(a, -b)}$`, `$${U(-a, b)}$`].filter((s) => {
          const m = s.match(/(-?\d+) \\\\ (-?\d+)/);
          return (+m[1]) * a + (+m[2]) * b !== 0;
        }),
        'Pour $ax + by + c = 0$, un vecteur directeur est $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$.',
        `Ici $a = ${a}$ et $b = ${b}$.`,
        `Un vecteur directeur est $${U(-b, a)}$, de coordonnées $-b = ${-b}$ et $a = ${a}$. On vérifie : un point $M(x ; y)$ de $d$ translaté par $\\vec{u}$ reste sur $d$ car $a(-b) + b \\times a = 0$.`
      );
    }
    if (tier === 2) {
      const m = this.randNonZero(-4, 4);
      const p = this.randInt(-6, 6);
      const xs = this.pickDistinct([-4, -3, -2, -1, 1, 2, 3, 4], 4);
      const good = [xs[0], m * xs[0] + p];
      const bad = xs.slice(1).map((x, i) => [x, m * x + p + [1, -2, 3][i]]);
      const bad2 = [good[1], good[0]];
      const cands = [...bad, bad2].filter(([x, y]) => y !== m * x + p);
      return this.makeMcq('2G3', 2, 'Appartenance d\'un point à une droite',
        'Vérifier si les coordonnées d\'un point satisfont une équation',
        `Lequel des points suivants appartient à la droite $d : ${red(m, p)}$ ?`,
        `$M(${good[0]} ; ${good[1]})$`,
        cands.map(([x, y]) => `$M(${x} ; ${y})$`),
        'Un point appartient à la droite si ses coordonnées vérifient l\'équation.',
        'Remplace $x$ par l\'abscisse et compare le résultat à l\'ordonnée.',
        `Pour $x = ${good[0]}$ : $${this.coefStr(m, `\\times ${this.paren(good[0])}`).replace(/^\\times /, '').replace(/^-\\times /, '-')} ${this.formatSign(p)} = ${good[1]}$, c'est bien l'ordonnée de $M$. Pour les autres points, l'égalité n'est pas vérifiée.`.replace(/ \+ 0 = /, ' = ')
      );
    }
    const kind = this.randInt(0, 2);
    const a1 = this.randNonZero(-4, 4);
    const b1 = this.randNonZero(-4, 4);
    if (this.gcd(a1, b1) !== 1) return this.gen_2G3(4);
    const X = this.randInt(-4, 4);
    const Y = this.randInt(-4, 4);
    const c1 = -(a1 * X + b1 * Y);
    let a2;
    let b2;
    let c2;
    let ans;
    let sol;
    if (kind === 0) {
      a2 = this.randNonZero(-4, 4);
      b2 = this.randNonZero(-4, 4);
      if (a1 * b2 - a2 * b1 === 0) return this.gen_2G3(4);
      c2 = -(a2 * X + b2 * Y);
      ans = `Sécantes en $(${X} ; ${Y})$`;
      sol = `$\\det = ${this.paren(a1)} \\times ${this.paren(b2)} - ${this.paren(a2)} \\times ${this.paren(b1)} = ${a1 * b2 - a2 * b1} \\neq 0$ : les droites sont sécantes. On cherche leur point commun et on obtient le point $(${X} ; ${Y})$ (on vérifie qu'il est sur les deux droites).`;
    } else {
      const k = this.randChoice([-3, -2, 2, 3]);
      a2 = k * a1;
      b2 = k * b1;
      c2 = kind === 1 ? k * c1 : k * c1 + this.randChoice([-3, -1, 1, 2, 5]);
      ans = kind === 1 ? 'Confondues' : 'Strictement parallèles';
      sol = `Les coefficients de $x$ et $y$ de $d_2$ sont ceux de $d_1$ multipliés par $${k}$ : les vecteurs directeurs sont colinéaires (déterminant nul), les droites sont parallèles. ${kind === 1 ? `Le terme constant est aussi multiplié par $${k}$ : les équations sont équivalentes, les droites sont confondues.` : `Le terme constant n'est pas multiplié par $${k}$ : aucun point commun, les droites sont strictement parallèles.`}`;
    }
    const pool = [`Sécantes en $(${X} ; ${Y})$`, 'Confondues', 'Strictement parallèles', `Sécantes en $(${Y} ; ${X})$`, `Sécantes en $(${-X} ; ${-Y})$`, 'Perpendiculaires', `Sécantes en $(${X + 1} ; ${Y - 1})$`];
    return this.makeMcq('2G3', 4, 'Position relative de deux droites',
      'Comparer deux droites par leurs équations cartésiennes',
      `Quelle est la position relative des droites $d_1 : ${cart(a1, b1, c1)}$ et $d_2 : ${cart(a2, b2, c2)}$ ?`,
      ans, pool.filter((s) => s !== ans && !(kind === 0 && s === 'Perpendiculaires' && a1 * a2 + b1 * b2 === 0) && !(X === Y && s.includes(`(${Y} ; ${X})`)) && !(X === 0 && Y === 0 && s.includes(`(${-X} ; ${-Y})`))),
      'Calcule le déterminant $ab\' - a\'b$ des coefficients.',
      'Déterminant nul : parallèles (strictement ou confondues). Sinon sécantes.',
      sol
    );
  },
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_x2G3m() {
    const A = [this.randInt(-7, 7), this.randInt(-7, 7)];
    const B = [this.randInt(-7, 7), this.randInt(-7, 7)];
    if (A[0] === B[0]) return this._x2G3m();
    return this.makeExact('2G3', 1, 'Coefficient directeur',
      'Calculer le coefficient directeur d\'une droite passant par deux points',
      `Déterminer le coefficient directeur $m$ de la droite $(AB)$, avec $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$.`,
      this._xf(B[1] - A[1], B[0] - A[0]),
      '$m = \\dfrac{y_B - y_A}{x_B - x_A}$.',
      'Calcule séparément la différence des ordonnées et celle des abscisses.',
      `$m = \\dfrac{${B[1]} - ${this.paren(A[1])}}{${B[0]} - ${this.paren(A[0])}} = ${B[1] - A[1]} \\div ${this.paren(B[0] - A[0])} = ${this.frac(B[1] - A[1], B[0] - A[0])}$.`);
  },
_x2G3pente() {
    const a = this.randNonZero(-6, 6);
    const b = this.randNonZero(-6, 6);
    const c = this.randInt(-9, 9);
    const eq = `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
    const q = this.makeExact('2G3', 3, 'Équation cartésienne vers équation réduite',
      'Passer d\'une équation cartésienne à l\'équation réduite',
      `La droite $d$ a pour équation cartésienne $${eq}$. Déterminer son équation réduite.\n**${this._XDROITE}**`,
      this._xeq([-a, b], [-c, b]),
      'Isole $y$ dans l\'équation.',
      `On obtient $${this.coefStr(b, 'y')} = ${this.poly([[-a, 'x'], [-c, '']])}$, puis on divise par $${b}$.`,
      `$${this._iffChain(eq, `${this.coefStr(b, 'y')} = ${this.poly([[-a, 'x'], [-c, '']])}`, `y = ${this.poly([[this.frac(-a, b), 'x'], [this.frac(-c, b), '']])}`)}$. Donc $m = ${this.frac(-a, b)}$ et $p = ${this.frac(-c, b)}$.`,
      { instruction: false });
    q.answerType = 'equationDroite';
    return q;
  },
_x2G3red() {
    const A = [this.randNonZero(-6, 6), this.randInt(-6, 6)];
    const m = this.randNonZero(-5, 5);
    const p = A[1] - m * A[0];
    const q = this.makeExact('2G3', 3, 'Droite par un point et sa pente',
      'Déterminer l\'équation réduite connaissant un point et la pente',
      `Déterminer l'équation réduite de la droite de pente $${m}$ passant par $A(${A[0]} ; ${A[1]})$.\n**${this._XDROITE}**`,
      this._xeq(m, p),
      'La pente donne directement $m$.',
      '$A$ est sur la droite : $y_A = m x_A + p$.',
      `$m = ${m}$ et $${A[1]} = ${m} \\times ${this.paren(A[0])} + p$, d'où $p = ${A[1]} - ${this.paren(m * A[0])} = ${p}$. Donc $y = ${this.poly([[m, 'x'], [p, '']])}$.`,
      { instruction: false });
    q.answerType = 'equationDroite';
    return q;
  },
_x2G3ord() {
    const a = this.randNonZero(-6, 6);
    const b = this.randNonZero(-6, 6);
    const c = this.randInt(-9, 9);
    const x0 = this.randInt(-6, 6);
    const eq = `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
    return this.makeExact('2G3', 2, 'Point d\'une droite d\'abscisse donnée',
      'Calculer les coordonnées d\'un point d\'une droite',
      `Le point $M$ d'abscisse $${x0}$ appartient à la droite $d : ${eq}$. Calculer son ordonnée.`,
      this._xf(-a * x0 - c, b),
      'Les coordonnées de $M$ vérifient l\'équation de la droite.',
      `Remplace $x$ par $${x0}$ et résous l'équation d'inconnue $y$.`,
      `$${this.paren(a)} \\times ${this.paren(x0)} ${this.poly([[b, 'y'], [c, '']]).replace(/^(?!-)/, '+ ').replace(/^-/, '- ')} = 0 \\iff ${this.coefStr(b, 'y')} = ${-a * x0 - c}${b === 1 ? '' : ` \\iff y = ${this.frac(-a * x0 - c, b)}`}$.`);
  },
_x2G3ax() {
    const m = this.randNonZero(-6, 6);
    const p = this.randNonZero(-9, 9);
    return this.makeExact('2G3', 2, 'Intersection avec l\'axe des abscisses',
      'Calculer les coordonnées d\'un point d\'intersection',
      `La droite $d : y = ${this.poly([[m, 'x'], [p, '']])}$ coupe l'axe des abscisses en un point $E$. Calculer l'abscisse de $E$.`,
      this._xf(-p, m),
      'Un point de l\'axe des abscisses a une ordonnée nulle.',
      `Résous $${this.poly([[m, 'x'], [p, '']])} = 0$.`,
      `$${this.poly([[m, 'x'], [p, '']])} = 0 \\iff x = ${this.frac(-p, m)}$, donc $E\\left(${this.frac(-p, m)} ; 0\\right)$.`);
  },
_x2G3int() {
    const m1 = this.randNonZero(-5, 5);
    let m2 = this.randNonZero(-5, 5);
    while (m2 === m1) m2 = this.randNonZero(-5, 5);
    const X = this.randInt(-5, 5);
    const Y = this.randInt(-9, 9);
    const p1 = Y - m1 * X;
    const p2 = Y - m2 * X;
    return this.makeExact('2G3', 4, 'Point d\'intersection de deux droites',
      'Calculer les coordonnées du point d\'intersection de deux droites sécantes',
      `Les droites $d_1 : y = ${this.poly([[m1, 'x'], [p1, '']])}$ et $d_2 : y = ${this.poly([[m2, 'x'], [p2, '']])}$ sont sécantes (pentes différentes). Déterminer les coordonnées de leur point d'intersection.`,
      `(${X};${Y})`,
      'Le point d\'intersection vérifie les deux équations à la fois.',
      `Résous $${this.poly([[m1, 'x'], [p1, '']])} = ${this.poly([[m2, 'x'], [p2, '']])}$.`,
      `$${this._iffChain(`${this.poly([[m1, 'x'], [p1, '']])} = ${this.poly([[m2, 'x'], [p2, '']])}`, `${this.coefStr(m1 - m2, 'x')} = ${p2 - p1}`, `x = ${X}`)}$, puis $y = ${m1} \\times ${this.paren(X)} ${this.formatSign(p1)} = ${Y}$. Le point d'intersection est $(${X} ; ${Y})$.`.replace(' + 0 = ', ' = '),
      { instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
  },
_x2G3par() {
    const a = this.randChoice([2, 3, -2, 1, -1]);
    const b = this.randNonZero(-5, 5);
    const s = this.randNonZero(-6, 6);
    const c = this.randInt(-6, 6);
    const e = this.randInt(-6, 6);
    const slope = this.poly([[a, 'k'], [b, '']]);
    return this.makeExact('2G3', 4, 'Droites parallèles et paramètre',
      'Déterminer si deux droites sont parallèles',
      `Pour un réel $k$, on considère $d_1 : y = (${slope})x ${this.formatSign(c)}$ et $d_2 : y = ${this.poly([[s, 'x'], [e, '']])}$. Pour quelle valeur de $k$ les droites $d_1$ et $d_2$ sont-elles parallèles ?`.replace(' + 0$', '$'),
      this._xf(s - b, a),
      'Deux droites non verticales sont parallèles si et seulement si elles ont la même pente.',
      `Résous $${slope} = ${s}$.`,
      `$${this._iffChain('d_1 \\parallel d_2', `${slope} = ${s}`, `${this.coefStr(a, 'k')} = ${s - b}`, `k = ${this.frac(s - b, a)}`)}$.`);
  },
_x2G3eqc(tier) {
    const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6); const c = this.randInt(-9, 9);
    const eq = this.poly([[a, 'x'], [b, 'y'], [c, '']]);
    return this.makeExact('2G3', tier, 'Coefficient directeur et équation cartésienne',
      'Déterminer le coefficient directeur d\'une droite à partir d\'une équation cartésienne',
      `Une droite $d$ a pour équation cartésienne $${eq} = 0$. Déterminer son coefficient directeur $m$.`,
      this._xf(-a, b),
      'Isole $y$ pour obtenir l\'équation réduite $y = mx + p$ : le coefficient directeur est le nombre devant $x$.',
      `Commence par écrire $${this.coefStr(b, 'y')} = ${this.poly([[-a, 'x'], [-c, '']])}$, puis divise par $${b}$.`,
      `$${eq} = 0 \\iff ${this.coefStr(b, 'y')} = ${this.poly([[-a, 'x'], [-c, '']])}$. ${b === 1 ? 'Le coefficient de $x$ dans cette équation réduite est le coefficient directeur' : `En divisant par $${b}$, le coefficient de $x$ devient $${-a} \\div ${this.paren(b)}$ ; c'est le coefficient directeur`} : $m = ${this.frac(-a, b)}$.`,
      { instruction: 'Saisir la valeur exacte (entier ou fraction irréductible).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2G3': { 1: ['_x2G3m', '_x2G3eqc'], 2: ['_x2G3ord', '_x2G3ax'], 3: ['_x2G3pente', '_x2G3red'], 4: ['_x2G3int', '_x2G3par'] }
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
const RED = 'var(--danger, #dc2626)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G2COORD: 'Saisir les coordonnées sous la forme (x ; y).',
_g2Plane(win, label, draw) {
      return this._figPlane(Object.assign({ label }, win), draw);
    },
_g2Clip(P, Q, w) {
      const dx = Q[0] - P[0];
      const dy = Q[1] - P[1];
      let t0 = -1e9;
      let t1 = 1e9;
      const lim = (d, a, lo, hi) => {
        if (d === 0) return;
        const u = (lo - a) / d;
        const v = (hi - a) / d;
        t0 = Math.max(t0, Math.min(u, v));
        t1 = Math.min(t1, Math.max(u, v));
      };
      lim(dx, P[0], w.xmin, w.xmax);
      lim(dy, P[1], w.ymin, w.ymax);
      return [[P[0] + t0 * dx, P[1] + t0 * dy], [P[0] + t1 * dx, P[1] + t1 * dy]];
    },
_g2Lines(lines) {
      const w = { xmin: -5, xmax: 5, ymin: -5, ymax: 5 };
      const r = (v) => Math.round(v * 100) / 100;
      const style = (l) => (lines.length > 1 ? (l.dash ? ' en pointillés' : ' en trait plein') : '');
      const label = `Repère orthonormé gradué de 1 en 1. ${lines.map((l) => `Droite ${l.name}${style(l)} passant par les points (${l.P[0]} ; ${l.P[1]}) et (${l.Q[0]} ; ${l.Q[1]})`).join('. ')}.`;
      return this._g2Plane(w, label, (X, Y) => {
        let s = '';
        lines.forEach((l, i) => {
          const [a, b] = this._g2Clip(l.P, l.Q, w);
          const col = i ? RED : BLUE;
          s += `<line x1="${r(X(a[0]))}" y1="${r(Y(a[1]))}" x2="${r(X(b[0]))}" y2="${r(Y(b[1]))}" stroke="${col}" stroke-width="2.2"${l.dash ? ' stroke-dasharray="7 4"' : ''}/>`;
          [l.P, l.Q].forEach((p) => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.2" fill="${col}"/>`; });
          const A = [X(a[0]), Y(a[1])];
          const B = [X(b[0]), Y(b[1])];
          const hi = A[1] < B[1] || (A[1] === B[1] && A[0] > B[0]) ? A : B;
          const e = i ? (hi === A ? B : A) : hi;
          const o = e === A ? B : A;
          const len = Math.hypot(o[0] - e[0], o[1] - e[1]);
          const ux = (o[0] - e[0]) / len;
          const uy = (o[1] - e[1]) / len;
          let nx = -uy;
          let ny = ux;
          if (nx < 0 || (nx === 0 && ny > 0)) { nx = -nx; ny = -ny; }
          const m = l.name.match(/^([a-z])(\d?)$/);
          const txt = m[2] ? `${m[1]}<tspan dy="3" font-size="10">${m[2]}</tspan>` : m[1];
          s += this._figT(r(e[0] + 22 * ux + 12 * nx), r(e[1] + 22 * uy + 12 * ny + 4), txt, { size: 14, weight: 700, fill: col, anchor: 'middle' });
        });
        return s;
      });
    },
_g2Line(opts = {}) {
      const slopes = opts.slopes || [[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2]];
      for (;;) {
        const [a, b] = this.randChoice(slopes);
        const p = this.randInt(-4, 4);
        const ks = [1, 2, -1, -2].filter((k) => Math.abs(b * k) <= 4 && Math.abs(p + a * k) <= 4 && Math.abs(b * k) >= 2);
        if (!ks.length) continue;
        const k = this.randChoice(ks);
        return { a, b, p, P: [0, p], Q: [b * k, p + a * k] };
      }
    },
_g2M(a, b) { return this.frac(a, b); },
_g2Red(a, b, p) {
      if (a === 0) return `y = ${p}`;
      return `y = ${this.poly([[this.frac(a, b), 'x'], [p, '']])}`;
    },
_g2Img(a, b, p, x0) {
      if (a === 0) return `${p}`;
      const m = this.frac(a, b);
      const prod = m === '1' ? `${x0}` : m === '-1' && x0 !== 0 ? `-${this.paren(x0)}` : `${m} \\times ${this.paren(x0)}`;
      return p === 0 ? prod : `${prod} ${this.formatSign(p)}`;
    },
_g2G3lec(tier) {
      const D = this._g2Line();
      const askM = Math.random() < 0.6;
      const [P1, P2] = D.P[0] < D.Q[0] ? [D.P, D.Q] : [D.Q, D.P];
      const dx = P2[0] - P1[0];
      const dy = P2[1] - P1[1];
      const m = this._g2M(D.a, D.b);
      const fig = this._g2Lines([{ name: 'd', P: D.P, Q: D.Q }]);
      if (askM) {
        return this.makeExact('2G3', tier, 'Lire le coefficient directeur d\'une droite tracée',
          'Lire graphiquement un coefficient directeur',
          `La droite $d$ ci-dessous représente une fonction affine $f$ ; elle passe par les deux points marqués.\n${fig}Lire graphiquement le coefficient directeur $m$ de la droite $d$.`,
          this._xf(D.a, D.b),
          'Le coefficient directeur est le quotient $m = \\dfrac{\\text{déplacement vertical}}{\\text{déplacement horizontal}}$ entre deux points de la droite.',
          `Pars du point le plus à gauche : compte de combien d'unités on se déplace vers la droite pour atteindre l'autre point, puis de combien on ${dy > 0 ? 'monte' : 'descend'}.`,
          `Du point $(${P1[0]} ; ${P1[1]})$ au point $(${P2[0]} ; ${P2[1]})$, on avance de $${dx}$ unités et on ${dy > 0 ? 'monte' : 'descend'} de $${Math.abs(dy)}$ unité${Math.abs(dy) > 1 ? 's' : ''}. Donc $m = \\dfrac{${dy}}{${dx}} = ${m}$.${D.a < 0 ? ' La droite descend : son coefficient directeur est négatif.' : ''}`,
          { instruction: 'Saisir un nombre entier ou une fraction irréductible, par exemple -2/3.' });
      }
      return this.makeExact('2G3', tier, 'Lire l\'ordonnée à l\'origine d\'une droite tracée',
        'Lire graphiquement une ordonnée à l\'origine',
        `La droite $d$ ci-dessous représente une fonction affine $f$ ; elle passe par les deux points marqués.\n${fig}Lire graphiquement l'ordonnée à l'origine $p$ de la droite $d$.`,
        String(D.p),
        'L\'ordonnée à l\'origine est l\'ordonnée du point de la droite situé sur l\'axe des ordonnées (le point d\'abscisse $0$).',
        'Repère le point où la droite coupe l\'axe des ordonnées et lis son ordonnée.',
        `La droite coupe l'axe des ordonnées au point $(0 ; ${D.p})$. Donc $p = f(0) = ${D.p}$.`,
        { instruction: 'Saisir un nombre entier.' });
    },
_g2G3eq(tier) {
      const horiz = Math.random() < 0.15;
      let D;
      if (horiz) {
        const p = this.randNonZero(-4, 4);
        const x1 = this.randInt(-4, -1);
        D = { a: 0, b: 1, p, P: [x1, p], Q: [x1 + this.randInt(3, 5), p] };
      } else D = this._g2Line();
      const [P1, P2] = D.P[0] < D.Q[0] ? [D.P, D.Q] : [D.Q, D.P];
      const dx = P2[0] - P1[0];
      const dy = P2[1] - P1[1];
      const eq = this._g2Red(D.a, D.b, D.p);
      const q = this.makeExact('2G3', tier, 'Équation réduite d\'une droite tracée',
        'Lire le coefficient directeur et l\'ordonnée à l\'origine pour écrire l\'équation réduite',
        `On a tracé ci-dessous une droite $d$, qui passe par les deux points marqués.\n${this._g2Lines([{ name: 'd', P: D.P, Q: D.Q }])}Déterminer graphiquement l'équation réduite de la droite $d$.\n**${this._XDROITE}**`,
        this._xeq(D.a === 0 ? 0 : [D.a, D.b], D.p),
        'L\'équation réduite s\'écrit $y = mx + p$ : $p$ est l\'ordonnée du point d\'intersection avec l\'axe des ordonnées, $m$ le coefficient directeur.',
        horiz ? 'La droite est parallèle à l\'axe des abscisses : tous ses points ont la même ordonnée.' : 'Lis $p$ sur l\'axe des ordonnées, puis $m = \\dfrac{\\text{déplacement vertical}}{\\text{déplacement horizontal}}$ entre les deux points marqués.',
        horiz
          ? `La droite est parallèle à l'axe des abscisses : son coefficient directeur est nul et tous ses points ont pour ordonnée $${D.p}$. Son équation réduite est $${eq}$.`
          : `La droite coupe l'axe des ordonnées en $(0 ; ${D.p})$, donc $p = ${D.p}$. Du point $(${P1[0]} ; ${P1[1]})$ au point $(${P2[0]} ; ${P2[1]})$, on avance de $${dx}$ et on ${dy > 0 ? 'monte' : 'descend'} de $${Math.abs(dy)}$, donc $m = \\dfrac{${dy}}{${dx}} = ${this._g2M(D.a, D.b)}$. L'équation réduite de $d$ est $${eq}$.`,
        { instruction: false });
      q.answerType = 'equationDroite';
      return q;
    },
_g2G3asso(tier) {
      const kind = this.randChoice(['obl', 'obl', 'obl', 'vert', 'hor']);
      const E = (s) => `$d : ${s}$`;
      let D;
      let good;
      let pool;
      let sol;
      if (kind === 'vert') {
        const k = this.randChoice([-4, -3, -2, 2, 3, 4]);
        const y1 = this.randInt(-4, 0);
        D = { P: [k, y1], Q: [k, y1 + this.randInt(2, 4)] };
        good = E(`x = ${k}`);
        pool = [E(`y = ${k}`), E(`x = ${-k}`), E(`y = ${k}x`), E(`y = ${this.poly([[1, 'x'], [k, '']])}`)];
        sol = `La droite est parallèle à l'axe des ordonnées : tous ses points ont pour abscisse $${k}$. Elle n'a pas d'équation réduite de la forme $y = mx + p$ ; son équation est $x = ${k}$.`;
      } else if (kind === 'hor') {
        const k = this.randChoice([-4, -3, -2, 2, 3, 4]);
        const x1 = this.randInt(-4, 0);
        D = { P: [x1, k], Q: [x1 + this.randInt(2, 4), k] };
        good = E(`y = ${k}`);
        pool = [E(`x = ${k}`), E(`y = ${-k}`), E(`y = ${k}x`), E(`y = ${this.poly([[k, 'x'], [k, '']])}`)];
        sol = `La droite est parallèle à l'axe des abscisses : tous ses points ont pour ordonnée $${k}$. Son coefficient directeur est nul et son équation réduite est $y = ${k}$.`;
      } else {
        const L0 = this._g2Line();
        D = L0;
        const { a, b, p } = L0;
        const red = (aa, bb, pp) => E(this._g2Red(aa, bb, pp));
        good = red(a, b, p);
        pool = [red(-a, b, p), red(a, b, -p), red(b, a, p), p !== 0 && b === 1 ? red(p, 1, a) : red(a, b, p + (p > 0 ? -2 : 2)), red(-a, b, -p), red(2 * a, b, p), red(a, b, p + (p >= 0 ? 1 : -1))]
          .filter((o, i, t) => o !== good && t.indexOf(o) === i && !/frac\{[^}]*\}\{1\}/.test(o));
        sol = `La droite coupe l'axe des ordonnées en $(0 ; ${p})$, donc $p = ${p}$. Entre les deux points marqués, on avance de $${Math.abs(L0.Q[0])}$ et on ${(L0.Q[1] - p) * Math.sign(L0.Q[0]) > 0 ? 'monte' : 'descend'} de $${Math.abs(L0.Q[1] - p)}$ : le coefficient directeur est $m = ${this._g2M(a, b)}$. Donc ${good}.`;
      }
      return this._xa('keep', '2G3', tier, 'Associer une droite tracée à son équation',
        'Reconnaître l\'équation d\'une droite, y compris parallèle à un axe',
        `On a tracé ci-dessous une droite $d$, qui passe par les deux points marqués.\n${this._g2Lines([{ name: 'd', P: D.P, Q: D.Q }])}Quelle est une équation de la droite $d$ ?`,
        good, pool,
        'Une droite parallèle à l\'axe des ordonnées a une équation de la forme $x = k$ ; toute autre droite a une équation réduite $y = mx + p$.',
        'Regarde d\'abord si la droite est verticale ou horizontale ; sinon, lis l\'ordonnée à l\'origine $p$ et le coefficient directeur $m$ (avec son signe).',
        sol);
    },
_g2G3inter(tier) {
      for (;;) {
        const X = this.randInt(-3, 3);
        const Y = this.randInt(-3, 3);
        const sl = [[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [0, 1]];
        const s1 = this.randChoice(sl.slice(0, 8));
        const s2 = this.randChoice(sl);
        if (s1[0] * s2[1] === s2[0] * s1[1]) continue;
        if (Math.abs(Math.atan(s1[0] / s1[1]) - Math.atan(s2[0] / s2[1])) < (25 * Math.PI) / 180) continue;
        const mk = ([a, b]) => {
          if ((a * X) % b) return null;
          const p = Y - (a * X) / b;
          if (Math.abs(p) > 6) return null;
          const nodes = [];
          for (const j of [-3, -2, -1, 1, 2, 3]) {
            const x = X + j * b;
            const y = Y + j * a;
            if (Math.abs(x) <= 4 && Math.abs(y) <= 4) nodes.push([x, y]);
          }
          if (nodes.length < 2) return null;
          const P = this.randChoice(nodes);
          const Q = this.randChoice(nodes.filter((n) => n !== P));
          return { a, b, p, P, Q };
        };
        const d1 = mk(s1);
        const d2 = mk(s2);
        if (!d1 || !d2) continue;
        const e1 = this._g2Red(d1.a, d1.b, d1.p);
        const e2 = this._g2Red(d2.a, d2.b, d2.p);
        const chk = (d) => (d.a === 0 ? `tous les points de $d_2$ ont pour ordonnée $${d.p}$` : `$${this._g2Img(d.a, d.b, d.p, X)} = ${Y}$`);
        return this.makeExact('2G3', tier, 'Intersection de deux droites tracées',
          'Lire les coordonnées d\'un point d\'intersection puis les vérifier par le calcul',
          `On a tracé ci-dessous les droites $d_1 : ${e1}$ (trait plein) et $d_2 : ${e2}$ (pointillés).\n${this._g2Lines([{ name: 'd1', P: d1.P, Q: d1.Q }, { name: 'd2', P: d2.P, Q: d2.Q, dash: true }])}Lire graphiquement les coordonnées du point d'intersection $K$ des droites $d_1$ et $d_2$, puis vérifier le résultat par le calcul.`,
          `(${X};${Y})`,
          'Le point d\'intersection est le point commun aux deux droites : ses coordonnées vérifient les deux équations.',
          'Lis le point où les deux droites se croisent (c\'est un nœud du quadrillage), puis remplace $x$ par son abscisse dans chaque équation.',
          `Les droites se croisent au point $K(${X} ; ${Y})$. Vérification : pour $x = ${X}$, dans $d_1$ : ${chk(d1)} ; dans $d_2$ : ${chk(d2)}. Le point $K(${X} ; ${Y})$ appartient bien aux deux droites.`,
          { instruction: this._G2COORD });
      }
    }
});
reg('2G3', 1, '_g2G3lec');
reg('2G3', 2, '_g2G3eq');
reg('2G3', 3, '_g2G3asso');
reg('2G3', 4, '_g2G3inter');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2G3() {
      const p = rnd(2, 5), q = p * rnd(2, 4), m = q / p, x = rnd(1, 4), y = rnd(-5, 9);
      const b = y - m * x;
      return {
        type: 'relations', sujet: 'pente d\'une droite', intro: `Une droite passe par $A(${x} ; ${y})$ et a pour vecteur directeur $\\vec{u}(${p} ; ${q})$. ${nom()} cherche son équation réduite $y = mx + p$.`, fausse: 2, v: { m },
        lignes: [{ t: `$\\vec{u}(${p} ; ${q})$ : quand $x$ augmente de $${p}$, $y$ augmente de $${q}$.`, c: `${p}*m = ${q}` }, `$m = ${fr(p, q)} = ${ff(p, q)}$`, { t: `L'équation est $y = ${ff(p, q)}x + p$, avec $${y} = ${ff(p, q)} \\times ${x} + p$.`, c: `m = ${p}/${q}` }],
        pourquoi: 'Le coefficient directeur est l\'augmentation de $y$ quand $x$ augmente de $1$ : l\'**ordonnée** du vecteur divisée par son abscisse.',
        correction: `$m = ${fr(q, p)} = ${m}$, et l'équation réduite est $y = ${poly(m, b)}$.`,
        demande: 'Combien vaut $m$ ?', reponse: m, cible: 'm',
        indice: 'Trace le vecteur à partir de $A$ : la droite est-elle très pentue ou peu pentue ?', indice2: 'Si $\\vec{u}(a ; b)$ dirige la droite, avec $a \\neq 0$, alors $m = \\frac{b}{a}$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2G3"] = "bd01ca";
