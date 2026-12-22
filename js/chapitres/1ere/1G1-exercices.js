// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_x1G1tour(tier) {
    const k = this.randChoice([3, 4, 6, 8, 12]); let n;
    do { n = this.randInt(1, k - 1); } while (this.gcd(n, k) !== 1 && Math.random() < 0.6);
    const ans = this._xpi(this._Tq(2 * n, k));
    const g = this.gcd(2 * n, k); const nu = (2 * n) / g; const de = k / g;
    const tex = de === 1 ? (nu === 1 ? '\\pi' : `${nu}\\pi`) : `\\frac{${nu === 1 ? '' : nu}\\pi}{${de}}`;
    const names = { 3: 'tiers', 4: 'quarts', 6: 'sixièmes', 8: 'huitièmes', 12: 'douzièmes' };
    const one = { 3: 'tiers', 4: 'quart', 6: 'sixième', 8: 'huitième', 12: 'douzième' };
    return this.makeExact('1G1', tier, 'Fraction de tour et radian',
      'Associer un réel à un point du cercle trigonométrique',
      `Sur le cercle trigonométrique, on part du point $I(1 ; 0)$ et on parcourt, dans le sens direct, ${n === 1 ? `un ${one[k]}` : `${n} ${names[k]}`} de tour. Quel réel de $[0 ; 2\\pi[$ est associé au point d'arrivée ?`,
      ans,
      'Un tour complet du cercle trigonométrique (de rayon 1) a pour longueur $2\\pi$.',
      `Un ${one[k]} de tour correspond à un arc de longueur $\\frac{2\\pi}{${k}}${k === 3 ? '' : ` = ${this._TGSX_angle(2, k)}`}$.`,
      `Un tour complet mesure $2\\pi$, donc ${n === 1 ? `un ${one[k]} de tour mesure $\\frac{2\\pi}{${k}}${k === 3 ? '' : ` = ${tex}`}` : `${n} ${names[k]} de tour mesurent $${n} \\times \\frac{2\\pi}{${k}} = ${tex}`}$, réel de $[0 ; 2\\pi[$.`,
      { instruction: 'Saisir le réel en radians (touche π ou « pi »), par exemple 3π/4.' });
  },
_x1G1tri(tier) {
    const [t, tex] = this.randChoice([[6, '\\frac{\\pi}{6}'], [4, '\\frac{\\pi}{4}'], [3, '\\frac{\\pi}{3}']]);
    const side = this.randChoice(['AC', 'AB']);
    const k = this.randInt(1, 6); const BC = 2 * k;
    const useSin = side === 'AC';
    const half = (t === 6 && useSin) || (t === 3 && !useSin);
    const root = t === 4 ? 2 : 3;
    const ans = half ? String(k) : this._xsq(k, root);
    const val = half ? '\\frac{1}{2}' : `\\frac{\\sqrt{${root}}}{2}`;
    return this.makeExact('1G1', tier, 'Cosinus et sinus dans un triangle rectangle',
      'Faire le lien entre cosinus, sinus d\'un réel et triangle rectangle',
      `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${BC}$ et $\\widehat{ABC} = ${tex}$ radian. Calculer la valeur exacte de $${side}$.`,
      ans,
      `Dans le triangle rectangle, $${useSin ? 'AC = BC \\times \\sin\\widehat{ABC}' : 'AB = BC \\times \\cos\\widehat{ABC}'}$ (côté ${useSin ? 'opposé' : 'adjacent'} à l'angle $\\widehat{ABC}$).`,
      `$${useSin ? `\\sin\\left(${tex}\\right)` : `\\cos\\left(${tex}\\right)`} = ${val}$.`,
      `$${side} = BC \\times ${useSin ? `\\sin\\left(${tex}\\right)` : `\\cos\\left(${tex}\\right)`} = ${BC} \\times ${val} = ${half ? k : `${k === 1 ? '' : k}\\sqrt{${root}}`}$.`,
      { instruction: 'Saisir la valeur exacte, par exemple 3√2 (touche √ ou « sqrt »).' });
  },
_x1G1assoc(tier) {
    const [c0, s0] = this.randChoice([[60, 80], [80, 60], [28, 96], [96, 28]]);
    const c = c0 * this.randChoice([-1, 1]) / 100; const s = s0 * this.randChoice([-1, 1]) / 100;
    const forms = [
      ['\\cos(-x)', c, '\\cos(-x) = \\cos x'], ['\\sin(-x)', -s, '\\sin(-x) = -\\sin x'],
      ['\\cos(\\pi - x)', -c, '\\cos(\\pi - x) = -\\cos x'], ['\\sin(\\pi - x)', s, '\\sin(\\pi - x) = \\sin x'],
      ['\\cos(\\pi + x)', -c, '\\cos(\\pi + x) = -\\cos x'], ['\\sin(\\pi + x)', -s, '\\sin(\\pi + x) = -\\sin x'],
      ['\\cos\\left(\\frac{\\pi}{2} - x\\right)', s, '\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x'], ['\\sin\\left(\\frac{\\pi}{2} - x\\right)', c, '\\sin\\left(\\frac{\\pi}{2} - x\\right) = \\cos x'],
      ['\\cos\\left(\\frac{\\pi}{2} + x\\right)', -s, '\\cos\\left(\\frac{\\pi}{2} + x\\right) = -\\sin x'], ['\\sin\\left(\\frac{\\pi}{2} + x\\right)', c, '\\sin\\left(\\frac{\\pi}{2} + x\\right) = \\cos x']
    ];
    const [e, v, rule] = this.randChoice(forms);
    return this.makeExact('1G1', tier, 'Angles associés à partir de $\\cos x$ et $\\sin x$',
      'Utiliser les formules des angles associés',
      `Le réel $x$ vérifie $\\cos x = ${this.dec(c)}$ et $\\sin x = ${this.dec(s)}$. Calculer $${e}$.`,
      this._xd(v),
      'Place sur le cercle trigonométrique le point associé à $x$ et celui associé à l\'angle demandé : ils sont symétriques par rapport à un axe ou à l\'origine.',
      `On a $${rule}$.`,
      `$${rule}$, donc $${e} = ${this.dec(v)}$.`,
      { instruction: this._XDEC });
  },
_x1G1arch(tier) {
    const n = this.randChoice([3, 4, 6]); const R = this.randInt(1, 6);
    const ang = { 3: '\\frac{\\pi}{3}', 4: '\\frac{\\pi}{4}', 6: '\\frac{\\pi}{6}' }[n];
    const sinv = { 3: '\\frac{\\sqrt{3}}{2}', 4: '\\frac{\\sqrt{2}}{2}', 6: '\\frac{1}{2}' }[n];
    const ans = n === 3 ? this._xsq(3 * R, 3) : n === 4 ? this._xsq(4 * R, 2) : String(6 * R);
    const sideT = n === 3 ? `${R === 1 ? '' : R}\\sqrt{3}` : n === 4 ? `${R === 1 ? '' : R}\\sqrt{2}` : String(R);
    const perT = n === 3 ? `${3 * R}\\sqrt{3}` : n === 4 ? `${4 * R}\\sqrt{2}` : String(6 * R);
    const nom = { 3: 'le triangle équilatéral', 4: 'le carré', 6: 'l\'hexagone régulier' }[n];
    return this.makeExact('1G1', tier, 'Méthode d\'Archimède : polygone régulier inscrit',
      'Utiliser les valeurs remarquables du sinus dans une configuration',
      `Méthode d'Archimède : on inscrit ${nom} (${n} côtés) dans un cercle de centre $O$ et de rayon $${R}$. Chaque côté $[AB]$ est vu depuis $O$ sous un angle $\\widehat{AOB} = ${this._TGSX_angle(2, n)}$, et le milieu $H$ de $[AB]$ vérifie $\\widehat{AOH} = ${ang}$ et $AH = ${R === 1 ? '' : `${R} `}\\sin\\left(${ang}\\right)$. Calculer la valeur exacte du périmètre du polygone.`,
      ans,
      `Le triangle $AOH$ est rectangle en $H$ : $AB = 2AH = 2 \\times ${R} \\times \\sin\\left(${ang}\\right)$.`,
      `$\\sin\\left(${ang}\\right) = ${sinv}$, donc $AB = ${sideT}$.`,
      `$AB = 2 \\times ${R} \\times ${sinv} = ${sideT}$, donc le périmètre vaut $${n} \\times ${sideT === '1' ? '1' : sideT} = ${perT}$. Ce périmètre est inférieur à la longueur $${2 * R}\\pi$ du cercle : c'est le principe de la minoration de $\\pi$ par Archimède.`,
      { instruction: 'Saisir la valeur exacte, par exemple 6√3 (touche √ ou « sqrt »).' });
  },
_xpi(k) {
    const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
    if (!m) return null;
    if (m[2] === '0') return '0';
    return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
  },
_xsq(k, m) {
    if (m === 1 || k === 0) return String(k);
    return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
  },
_TGSX_angle(k, m) {
    const g = this.gcd(k, m); k /= g; m /= g;
    if (m < 0) { k = -k; m = -m; }
    k = ((k % (2 * m)) + 2 * m) % (2 * m);
    if (k > m) k -= 2 * m;
    const g2 = this.gcd(k, m); k /= g2; m /= g2;
    if (k === 0) return '0';
    if (m === 1) return k === 1 ? '\\pi' : '-\\pi';
    const ak = Math.abs(k);
    return (k < 0 ? '-' : '') + `\\frac{${ak === 1 ? '' : ak}\\pi}{${m}}`;
  },
_1re_pi(p, d) {
    if (p === 0) return '0';
    if (d < 0) { p = -p; d = -d; }
    const g = this.gcd(p, d);
    p /= g;
    d /= g;
    const sgn = p < 0 ? '-' : '';
    const a = Math.abs(p);
    const top = (a === 1 ? '' : a) + '\\pi';
    return d === 1 ? sgn + top : `${sgn}\\frac{${top}}{${d}}`;
  },
_x1G1arc(tier) {
    const R = this.randInt(2, 12);
    const d = this.randChoice([2, 3, 4, 6, 12]);
    let p = this.randInt(1, 2 * d - 1);
    while (this.gcd(p, d) !== 1) p = this.randInt(1, 2 * d - 1);
    const th = this._1re_pi(p, d);
    if (tier <= 2) {
      return this.makeExact('1G1', tier, 'Longueur d\'un arc',
        'Utiliser le radian : longueur d\'arc $L = R\\theta$',
        `Sur un cercle de rayon $${R}$ cm, un arc intercepte un angle au centre de $${th}$ rad. Sa longueur s'écrit $k\\pi$ cm : saisir $k$.`,
        this._xf(R * p, d),
        'Un angle de 1 radian intercepte un arc de longueur égale au rayon.',
        'La longueur de l\'arc est proportionnelle à l\'angle : $L = R \\times \\theta$.',
        `$L = ${R} \\times ${th} = ${this._1re_pi(R * p, d)}$ cm, donc $k = ${this.frac(R * p, d)}$.`,
        { instruction: 'Saisir $k$ (entier ou fraction), par exemple 5/3.' });
    }
    return this.makeExact('1G1', tier, 'Angle interceptant un arc',
      'Utiliser le radian : $\\theta = \\frac{L}{R}$',
      `Sur un cercle de rayon $${R}$ cm, un arc a pour longueur $${this._1re_pi(R * p, d)}$ cm. L'angle au centre qui l'intercepte mesure $k\\pi$ rad : saisir $k$.`,
      this._xf(p, d),
      '$L = R \\times \\theta$ avec $\\theta$ en radians.',
      `Divise la longueur par le rayon $${R}$.`,
      `$\\theta = \\dfrac{L}{R} = ${this._1re_pi(R * p, d)} \\div ${R} = ${th}$ rad, donc $k = ${this.frac(p, d)}$.`,
      { instruction: 'Saisir $k$ (entier ou fraction), par exemple 3/4.' });
  },
_x1G1sum() {
    const cosA = [[0, 1, 1], [1, 3, 0.5], [1, 2, 0], [2, 3, -0.5], [1, 1, -1], [4, 3, -0.5], [-1, 3, 0.5], [-2, 3, -0.5]];
    const sinA = [[1, 6, 0.5], [1, 2, 1], [5, 6, 0.5], [7, 6, -0.5], [-1, 6, -0.5], [-1, 2, -1], [3, 2, -1], [11, 6, -0.5]];
    const [p1, d1, c1] = this.randChoice(cosA);
    const [p2, d2, s2] = this.randChoice(sinA);
    let p3; let d3; let c3;
    do { [p3, d3, c3] = this.randChoice(cosA); } while ((p3 === p1 && d3 === d1) || c3 === 0);
    const k = this.randChoice([2, 3, 4]);
    const tot = c1 + k * s2 - c3;
    const A1 = this._1re_pi(p1, d1); const A2 = this._1re_pi(p2, d2); const A3 = this._1re_pi(p3, d3);
    const ex = (v) => this._1G1_exact(v);
    return this.makeExact('1G1', 4, 'Calcul avec des valeurs remarquables',
      'Lire sur le cercle trigonométrique les cosinus et sinus de valeurs remarquables',
      `Calculer la valeur exacte de $A = \\cos\\left(${A1}\\right) + ${k}\\sin\\left(${A2}\\right) - \\cos\\left(${A3}\\right)$.`,
      this._xf(Math.round(tot * 2), 2),
      'Place chacun des trois points sur le cercle trigonométrique.',
      'Le cosinus est l\'abscisse du point associé, le sinus son ordonnée ; ramène-toi si besoin à $]-\\pi ; \\pi]$.',
      `$\\cos\\left(${A1}\\right) = ${ex(c1)}$, $\\sin\\left(${A2}\\right) = ${ex(s2)}$ et $\\cos\\left(${A3}\\right) = ${ex(c3)}$. Donc $A = ${ex(c1)} + ${k} \\times ${this.paren(ex(s2))} - ${this.paren(ex(c3))} = ${this.frac(Math.round(tot * 2), 2)}$.`,
      { instruction: 'Saisir la valeur exacte (entier ou fraction), par exemple -3/2.' });
  },
_1G1_exact(v) {
    const table = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT2 / 2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1']];
    for (const [x, s] of table) {
      if (Math.abs(Math.abs(v) - x) < 1e-9) return (v < 0 && x !== 0 ? '-' : '') + s;
    }
    return null;
  },
_1G1_triples: [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]],
gen_1G1(tier) {
    const xq = this._lyX('1G1', tier, [1, 2, 2, 0][tier - 1]);
    if (xq) return xq;
    const ALL = ['0', '\\frac{1}{2}', '-\\frac{1}{2}', '\\frac{\\sqrt{2}}{2}', '-\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{3}}{2}', '-\\frac{\\sqrt{3}}{2}', '1', '-1'];
    if (tier === 1) {
      const d = this.randChoice([1, 2, 3, 4, 6]);
      let p;
      do { p = this.randInt(-2 * d, 2 * d); } while (this.gcd(p, d) !== 1 && p !== 0 || (d === 1 && Math.abs(p) > 2));
      if (p === 0 && d !== 1) p = 1;
      const fn = this.randChoice(['cos', 'sin']);
      const ang = p * Math.PI / d;
      const v = fn === 'cos' ? Math.cos(ang) : Math.sin(ang);
      const ex = this._1G1_exact(v);
      const other = this._1G1_exact(fn === 'cos' ? Math.sin(ang) : Math.cos(ang));
      const opp = this._1G1_exact(-v);
      const A = this._1re_pi(p, d);
      const wrong = [other, opp, ...this.shuffleArray(ALL)].filter((w) => w !== ex).slice(0, 5);
      return this.makeMcq('1G1', 1, 'Valeurs remarquables du cercle trigonométrique',
        "Lire le cosinus et le sinus d'un angle remarquable sur le cercle trigonométrique",
        `Quelle est la valeur exacte de $\\${fn}\\left(${A}\\right)$ ?`,
        `$\\${fn}\\left(${A}\\right) = ${ex}$`,
        wrong.map((w) => `$\\${fn}\\left(${A}\\right) = ${w}$`),
        "Place le point associé sur le cercle trigonométrique (en te ramenant si besoin à $]-\\pi ; \\pi]$).",
        `Le ${fn === 'cos' ? 'cosinus est l\'abscisse' : 'sinus est l\'ordonnée'} du point du cercle associé au réel $${A}$.`,
        `Le point du cercle trigonométrique associé à $${A}$ a pour coordonnées $\\left(${this._1G1_exact(Math.cos(ang))} ; ${this._1G1_exact(Math.sin(ang))}\\right)$. Donc $\\${fn}\\left(${A}\\right) = ${ex}$.`
      );
    }
    if (tier === 2) {
      if (this.randInt(0, 2) === 0) {
        const toRad = this.randInt(0, 1) === 1;
        let deg;
        do { deg = this.randInt(-24, 24) * 15; } while (deg === 0);
        const r = this._1re_pi(deg, 180);
        if (toRad) {
          return this._xa([this._xf(deg, 180), 'Le résultat s\'écrit $k\\pi$ rad : saisir la mesure, par exemple 3π/4 (touche π ou « pi »), ou seulement $k$ (entier ou fraction).', [this._xpi(this._xf(deg, 180))]], '1G1', 2, 'Conversion degrés-radians',
            "Utiliser la proportionnalité $180^\\circ \\leftrightarrow \\pi$ rad",
            `Convertir $${deg}^\\circ$ en radians.`,
            `$${r}$ rad`,
            [`$${this._1re_pi(deg, 360)}$ rad`, `$${this._1re_pi(deg, 90)}$ rad`, `$${this._1re_pi(180, deg)}$ rad`, `$${this._1re_pi(-deg, 180)}$ rad`],
            "$180^\\circ$ correspondent à $\\pi$ radians.",
            `Calcule $${deg} \\times \\frac{\\pi}{180}$.`,
            `$${deg}^\\circ = ${deg} \\times \\frac{\\pi}{180} = ${r}$ rad.`
          );
        }
        return this._xa([String(deg), 'Saisir la mesure en degrés (nombre seul).'], '1G1', 2, 'Conversion radians-degrés',
          "Utiliser la proportionnalité $\\pi$ rad $\\leftrightarrow 180^\\circ$",
          `Convertir $${r}$ rad en degrés.`,
          `$${deg}^\\circ$`,
          [`$${deg / 2}^\\circ$`, `$${2 * deg}^\\circ$`, `$${-deg}^\\circ$`, `$${deg + 180}^\\circ$`].map((s) => s.replace('.5', '{,}5')),
          "$\\pi$ radians correspondent à $180^\\circ$.",
          "Remplace $\\pi$ par $180^\\circ$.",
          `$${r}$ rad $= ${deg}^\\circ$ (on remplace $\\pi$ par $180^\\circ$).`
        );
      }
      const [p, q, r] = this.randChoice(this._1G1_triples);
      const [s1, s2] = this.randInt(0, 1) ? [p, q] : [q, p];
      const given = this.randChoice(['sin', 'cos']);
      const quad = this.randChoice([0, 1, 2, 3]);
      const intervals = ['\\left[0 ; \\frac{\\pi}{2}\\right]', '\\left[\\frac{\\pi}{2} ; \\pi\\right]', '\\left[-\\pi ; -\\frac{\\pi}{2}\\right]', '\\left[-\\frac{\\pi}{2} ; 0\\right]'];
      const cosSign = quad === 0 || quad === 3 ? 1 : -1;
      const sinSign = quad <= 1 ? 1 : -1;
      const gv = (given === 'sin' ? sinSign : cosSign) * s1;
      const ask = given === 'sin' ? 'cos' : 'sin';
      const av = (ask === 'cos' ? cosSign : sinSign) * s2;
      const sq = r * r - s1 * s1;
      return this.makeMcq('1G1', 2, 'Relation $\\cos^2 x + \\sin^2 x = 1$',
        "Calculer un cosinus (ou un sinus) connaissant l'autre et le quadrant",
        `Sachant que $x \\in ${intervals[quad]}$ et que $\\${given}(x) = ${this.frac(gv, r)}$, calculer $\\${ask}(x)$.`,
        `$\\${ask}(x) = ${this.frac(av, r)}$`,
        [`$\\${ask}(x) = ${this.frac(-av, r)}$`, `$\\${ask}(x) = ${this.frac(sq, r * r)}$`, `$\\${ask}(x) = ${this.frac(r - Math.abs(gv), r)}$`, `$\\${ask}(x) = ${this.frac(gv, r)}$`],
        "$\\cos^2(x) + \\sin^2(x) = 1$.",
        `Le signe de $\\${ask}(x)$ se lit sur le cercle trigonométrique selon l'intervalle donné.`,
        `$\\${ask}^2(x) = 1 - \\left(${this.frac(gv, r)}\\right)^2 = ${this.frac(sq, r * r)}$, donc $\\${ask}(x) = \\pm ${this.frac(s2, r)}$. Sur $${intervals[quad]}$, $\\${ask}(x)$ est ${(ask === 'cos' ? cosSign : sinSign) > 0 ? 'positif' : 'négatif'}, donc $\\${ask}(x) = ${this.frac(av, r)}$.`
      );
    }
    if (tier === 3) {
      if (this.randInt(0, 1) === 0) {
        const d = this.randChoice([2, 3, 4, 6]);
        let p;
        do { p = this.randInt(-12 * d, 12 * d); } while (this.gcd(p, d) !== 1 || Math.abs(p) <= d);
        let m = ((p % (2 * d)) + 2 * d) % (2 * d);
        if (m > d) m -= 2 * d;
        return this._xa([this._xf(m, d), 'Le réel cherché s\'écrit $k\\pi$ : le saisir, par exemple -π/3 (touche π ou « pi »), ou saisir seulement $k$ (entier ou fraction).', [this._xpi(this._xf(m, d))]], '1G1', 3, 'Réel associé dans $]-\\pi ; \\pi]$',
          "Utiliser l'enroulement de la droite sur le cercle : $x$ et $x + 2k\\pi$ ont le même point image",
          `Quel est le réel de $]-\\pi ; \\pi]$ associé au même point du cercle trigonométrique que le réel $${this._1re_pi(p, d)}$ ?`,
          `$${this._1re_pi(m, d)}$`,
          [`$${this._1re_pi(-m, d)}$`, `$${this._1re_pi(m + (m > 0 ? -d : d), d)}$`, `$${this._1re_pi(m + 2 * d, d)}$`, `$${this._1re_pi(m - 2 * d, d)}$`, `$${this._1re_pi(d - m, d)}$`],
          "Deux réels qui diffèrent d'un multiple de $2\\pi$ ont le même point image sur le cercle trigonométrique.",
          `Écris $2\\pi = \\frac{${2 * d}\\pi}{${d}}$, puis retranche ou ajoute ce multiple autant de fois que nécessaire.`,
          `$${this._1re_pi(p, d)} = ${this._1re_pi(m, d)} ${(p - m) / (2 * d) > 0 ? '+' : '-'} ${Math.abs((p - m) / (2 * d)) === 1 ? '' : Math.abs((p - m) / (2 * d)) + ' \\times '}2\\pi$ et $${this._1re_pi(m, d)} \\in ]-\\pi ; \\pi]$ : les deux réels ont le même point image, et $${this._1re_pi(m, d)}$ est le réel cherché.`
        );
      }
      const [p, q, r] = this.randChoice(this._1G1_triples);
      const cs = this.randChoice([1, -1]) * p;
      const sn = this.randChoice([1, -1]) * q;
      const exprs = [
        ['\\cos(\\pi - x)', -cs], ['\\cos(\\pi + x)', -cs], ['\\sin(\\pi - x)', sn], ['\\sin(\\pi + x)', -sn],
        ['\\cos(-x)', cs], ['\\sin(-x)', -sn], ['\\cos\\left(\\frac{\\pi}{2} - x\\right)', sn], ['\\sin\\left(\\frac{\\pi}{2} - x\\right)', cs],
        ['\\cos\\left(\\frac{\\pi}{2} + x\\right)', -sn], ['\\sin\\left(\\frac{\\pi}{2} + x\\right)', cs]
      ];
      const [e1, v1] = this.randChoice(exprs);
      let e2; let v2;
      do { [e2, v2] = this.randChoice(exprs); } while (e2 === e1);
      const tot = v1 + v2;
      return this.makeMcq('1G1', 3, 'Angles associés',
        "Utiliser les formules des angles associés",
        `On sait que $\\cos(x) = ${this.frac(cs, r)}$ et $\\sin(x) = ${this.frac(sn, r)}$. Calculer $A = ${e1} + ${e2}$.`,
        `$A = ${this.frac(tot, r)}$`,
        [`$A = ${this.frac(-tot, r)}$`, `$A = ${this.frac(v1 - v2, r)}$`, `$A = ${this.frac(-v1 + v2, r)}$`, `$A = ${this.frac(Math.abs(v1) + Math.abs(v2), r)}$`, `$A = ${this.frac(2 * v1, r)}$`, `$A = ${this.frac(2 * v2, r)}$`, `$A = ${this.frac(-2 * v1, r)}$`, `$A = ${this.frac(p + q, r)}$`, `$A = ${this.frac(-p - q, r)}$`],
        "Visualise les symétries sur le cercle trigonométrique.",
        "$\\cos(\\pi - x) = -\\cos(x)$, $\\sin(\\pi - x) = \\sin(x)$, $\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin(x)$…",
        `$${e1} = ${this.frac(v1, r)}$ et $${e2} = ${this.frac(v2, r)}$, donc $A = ${this.frac(tot, r)}$.`
      );
    }
    return null;
  },
_Tq(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return '0';
    const g = this.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1G1': { 1: ['_x1G1tour', '_x1G1tri'], 2: ['_x1G1arc'], 3: ['_x1G1assoc'], 4: ['_x1G1arc', '_x1G1sum', '_x1G1arch'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const COL = 'var(--primary, #2563eb)';
const COL2 = 'var(--danger, #dc2626)';
const R = (v) => Math.round(v * 100) / 100;
const par = (v) => (v < 0 ? `(${v})` : String(v));
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const piTex = (k, d) => {
    if (k === 0) return '0';
    const g = gcd(k, d); k /= g; d /= g;
    const num = `${Math.abs(k) === 1 ? '' : Math.abs(k)}\\pi`;
    return `${k < 0 ? '-' : ''}${d === 1 ? num : `\\frac{${num}}{${d}}`}`;
  };
const piRaw = (k, d) => {
    if (k === 0) return '0';
    const g = gcd(k, d); k /= g; d /= g;
    return `${k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}π${d === 1 ? '' : '/' + d}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1Cercle(grad, marks, proj = false) {
      const c = 125;
      const r = 92;
      const P = (k, rr = r) => [R(c + rr * Math.cos((2 * Math.PI * k) / grad)), R(c - rr * Math.sin((2 * Math.PI * k) / grad))];
      let s = '';
      s += this._figL(12, c, 238, c, this._FIG_INK, 1.3) + this._figTip(240, c, 0);
      s += this._figL(c, 238, c, 12, this._FIG_INK, 1.3) + this._figTip(c, 10, -90);
      s += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${this._FIG_INK}" stroke-width="1.6"/>`;
      for (let k = 0; k < grad; k++) {
        const [x1, y1] = P(k, r - 6);
        const [x2, y2] = P(k, r + 6);
        s += this._figL(x1, y1, x2, y2, this._FIG_INK, 1.4);
      }
      s += this._figT(c + r + 9, c + 15, 'I', { size: 12, weight: 700, anchor: 'start' });
      s += this._figT(c - 7, c - r - 7, 'J', { size: 12, weight: 700, anchor: 'end' });
      s += this._figT(c - 6, c + 15, 'O', { size: 12, weight: 700, anchor: 'end' });
      s += this._figT(c + r - 3, c + 15, '1', { size: 10, anchor: 'end' });
      s += this._figT(c - 5, c - r + 13, '1', { size: 10, anchor: 'end' });
      if (proj && marks.length) {
        const [x, y] = P(marks[0][0]);
        s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${c}" stroke="${COL2}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
        s += `<line x1="${x}" y1="${y}" x2="${c}" y2="${y}" stroke="${COL2}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
      }
      marks.forEach(([k, name]) => {
        const [x, y] = P(k);
        const [lx, ly] = P(k, r + 17);
        s += `<circle cx="${x}" cy="${y}" r="4" fill="${COL}"/>`;
        s += this._figT(lx, R(ly + 4.5), name, { size: 13, weight: 700, fill: COL });
      });
      const label = `Cercle trigonométrique de centre O, partagé en ${grad} arcs de même longueur à partir du point I(1 ; 0). `
        + `Points placés, graduations comptées dans le sens direct à partir de I : ${marks.map(([k, n]) => `${n} en ${k}`).join(', ')}.`;
      return this._figWrap(250, 250, s, label, 300);
    },
_g1G1k(grad) {
      for (;;) { const k = this.randInt(1, grad - 1); if (k % (grad / 4) !== 0) return k; }
    },
_g1G1lec() {
      const grad = this.randChoice([8, 12]);
      const k = this._g1G1k(grad);
      const pos = Math.random() < 0.5;
      const num = pos || 2 * k <= grad ? 2 * k : 2 * k - 2 * grad;
      const fig = this._g1Cercle(grad, [[k, 'M']]);
      const I = pos ? '[0 ; 2\\pi[' : ']-\\pi ; \\pi]';
      const arc = piTex(2, grad);
      return this.makeExact('1G1', 1, 'Lire le réel associé à un point du cercle',
        'Associer un réel à un point du cercle trigonométrique',
        `Le cercle trigonométrique ci-dessous est partagé en $${grad}$ arcs de même longueur à partir du point $I$.\n${fig}Quel réel de l'intervalle $${I}$ est associé au point $M$ ?`,
        piRaw(num, grad),
        `Le cercle trigonométrique a pour longueur $2\\pi$ : chacun des $${grad}$ arcs mesure $\\frac{2\\pi}{${grad}} = ${arc}$.`,
        `Compte les arcs de $I$ à $M$ ${pos ? 'dans le sens direct (inverse des aiguilles d\'une montre)' : 'par le plus court chemin : sens direct si $M$ est au-dessus de l\'axe des abscisses, sens indirect (réel négatif) sinon'}.`,
        `Chaque arc mesure $${arc}$. ${num > 0 ? `En partant de $I$ dans le sens direct, on atteint $M$ après $${num / 2}$ arcs` : `En partant de $I$ dans le sens indirect, on atteint $M$ après $${-num / 2}$ arcs`}, donc $M$ est associé au réel $${piTex(num, grad)}$, qui appartient bien à $${I}$.`,
        { instruction: 'Saisir le réel en radians (touche π ou « pi »), par exemple 3π/4.' });
    },
_g1G1cs() {
      const grad = this.randChoice([8, 12]);
      const k = this._g1G1k(grad);
      const useCos = Math.random() < 0.5;
      const th = (2 * Math.PI * k) / grad;
      const v = useCos ? Math.cos(th) : Math.sin(th);
      const table = [[0.5, '1/2', '\\frac{1}{2}'], [Math.SQRT2 / 2, '√2/2', '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '√3/2', '\\frac{\\sqrt{3}}{2}']];
      const [, raw, tex] = table.find(([w]) => Math.abs(Math.abs(v) - w) < 1e-9);
      const neg = v < 0;
      const fig = this._g1Cercle(grad, [[k, 'M']], true);
      const num = 2 * k <= grad ? 2 * k : 2 * k - 2 * grad;
      const fn = useCos ? '\\cos' : '\\sin';
      return this.makeExact('1G1', 2, 'Cosinus ou sinus lu sur le cercle trigonométrique',
        'Lire le cosinus et le sinus d\'un réel sur le cercle trigonométrique',
        `Le cercle trigonométrique ci-dessous est partagé en $${grad}$ arcs de même longueur à partir du point $I$. Le réel $x$ est associé au point $M$.\n${fig}Donner la valeur exacte de $${fn} x$.`,
        `${neg ? '-' : ''}${raw}`,
        `$${fn} x$ est ${useCos ? 'l\'abscisse' : 'l\'ordonnée'} du point $M$ associé à $x$ sur le cercle trigonométrique.`,
        `Commence par trouver un réel associé à $M$ (chaque arc mesure $${piTex(2, grad)}$), puis utilise les valeurs remarquables et le signe ${useCos ? 'de l\'abscisse' : 'de l\'ordonnée'} de $M$.`,
        `Chaque arc mesure $${piTex(2, grad)}$ et $M$ est associé au réel $x = ${piTex(num, grad)}$. On a donc $${fn} x = ${fn}\\left(${piTex(num, grad)}\\right) = ${neg ? '-' : ''}${tex}$ : ${useCos ? 'l\'abscisse' : 'l\'ordonnée'} de $M$ est ${neg ? 'négative' : 'positive'}, comme on le voit sur la figure.`,
        { instruction: 'Saisir la valeur exacte, par exemple -√2/2 (touche √ ou « sqrt »).' });
    },
_g1G1pt() {
      const grad = this.randChoice([8, 12]);
      const k = this._g1G1k(grad);
      const ks = [k, grad - k, (grad / 2 - k + grad) % grad, (grad / 2 + k) % grad];
      const names = this.shuffleArray(['A', 'B', 'C', 'D']);
      const marks = ks.map((kk, i) => [kk, names[i]]).sort((u, w) => u[0] - w[0]);
      const fig = this._g1Cercle(grad, marks);
      const m = this.randChoice([-2, -1, 1, 2]);
      const num = 2 * k + 2 * m * grad;
      const good = `Le point $${names[0]}$`;
      return this._xa('keep', '1G1', 3, 'Retrouver le point associé à un réel',
        'Associer un réel quelconque à un point du cercle trigonométrique',
        `Le cercle trigonométrique ci-dessous est partagé en $${grad}$ arcs de même longueur à partir du point $I$.\n${fig}Quel point est associé au réel $x = ${piTex(num, grad)}$ ?`,
        good, names.slice(1).map((n) => `Le point $${n}$`),
        'Deux réels qui diffèrent d\'un multiple de $2\\pi$ (un nombre entier de tours) sont associés au même point du cercle.',
        `Ajoute ou retranche $2\\pi$ autant de fois que nécessaire pour obtenir un réel de $[0 ; 2\\pi[$, puis compte les arcs (chacun mesure $${piTex(2, grad)}$).`,
        `$${piTex(num, grad)} = ${piTex(2 * k, grad)} ${m > 0 ? '+' : '-'} ${Math.abs(m) === 1 ? '' : `${Math.abs(m)} \\times `}2\\pi$, donc $x$ est associé au même point que $${piTex(2 * k, grad)}$. Chaque arc mesure $${piTex(2, grad)}$ : en partant de $I$ dans le sens direct, on compte $${k}$ arcs et on arrive au point $${names[0]}$.`);
    }
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1G1', 1, '_g1G1lec');
reg('1G1', 2, '_g1G1cs');
reg('1G1', 3, '_g1G1pt');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1G1() {
      const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
      return {
        type: 'relations', sujet: 'signe d\'un sinus', intro: `Un réel $x$ de $[-\\pi ; 0]$ vérifie $\\cos(x) = ${fr(a, c)}$. ${nom()} calcule $\\sin(x)$.`, fausse: 3, v: { x: -Math.acos(a / c), radians: true },
        lignes: ['$\\cos^2(x) + \\sin^2(x) = 1$', `$\\sin^2(x) = 1 - ${fr(a * a, c * c)} = ${fr(b * b, c * c)}$`, `$\\sin(x) = \\sqrt{${fr(b * b, c * c)}} = ${fr(b, c)}$`],
        pourquoi: 'Sur $[-\\pi ; 0]$, le point du cercle est dans la moitié **inférieure** : son sinus est négatif.',
        correction: `$\\sin(x) = -${fr(b, c)}$.`,
        demande: `Combien vaut $\\sin(x)$ ?${FRACTION}`, reponse: `-${b}/${c}`, cible: `-${b}/${c}`,
        indice: 'Place l\'intervalle donné sur le cercle trigonométrique.', indice2: 'Deux nombres ont le même carré : lequel convient ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1G1"] = "52ebe8";
