// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDER(k) { return `Écrire $f${"'".repeat(k)}(x)$ sous forme développée et réduite.`; },
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_xdev(coeffs) {
    return this.polyX(coeffs).replace(/\s+/g, '');
  },
_ta4Iv(u, v) { return `$[${u} ; ${v}]$`; },
_ta4Path(f, df, a, b, X, Y) {
    const r = (v) => Math.round(v * 100) / 100;
    const n = Math.round((b - a) * 4);
    const st = (b - a) / n;
    const h = st / 3;
    let d = `M ${r(X(a))} ${r(Y(f(a)))}`;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * st;
      const x1 = x0 + st;
      d += ` C ${r(X(x0 + h))} ${r(Y(f(x0) + df(x0) * h))} ${r(X(x1 - h))} ${r(Y(f(x1) - df(x1) * h))} ${r(X(x1))} ${r(Y(f(x1)))}`;
    }
    return d;
  },
_ta4Fig(f, df, a, b, descr, extra) {
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i <= 240; i++) {
      const v = f(a + (i * (b - a)) / 240);
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    const pts = [];
    for (let x = a; x <= b; x++) if (Number.isInteger(f(x))) pts.push(`(${x} ; ${f(x)})`);
    const label = `${descr} sur l'intervalle [${a} ; ${b}].${pts.length ? ` Elle passe par les points ${pts.join(', ')}.` : ''}`;
    return this._figPlane({ xmin: Math.min(-1, a - 1), xmax: Math.max(1, b + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1), label },
      (X, Y) => `<path d="${this._ta4Path(f, df, a, b, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`);
  },
_ta4Pt(X, Y, x, y, name) {
    return `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="#dc2626"/>${this._figT(X(x) + 9, Y(y) - 7, name, { size: 12, weight: 700, fill: '#dc2626' })}`;
  },
_ta4Panneaux(curves) {
    const pw = 156;
    const ph = 104;
    const names = ['A', 'B', 'C', 'D'];
    let s = '';
    const descr = [];
    curves.forEach(([e, r], i) => {
      const x0 = 4 + (i % 2) * (pw + 12);
      const y0 = 4 + (i > 1 ? 1 : 0) * (ph + 12);
      const X = (t) => x0 + pw / 2 + t * (pw / 2 - 14);
      const Y = (v) => y0 + ph / 2 - (v * (ph / 2 - 10)) / 1.4;
      const g = (t) => e * (t + (r * t * t * t) / 3);
      const dg = (t) => e * (1 + r * t * t);
      s += `<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="4" fill="none" stroke="${this._FIG_GRID}"/>`;
      s += this._figL(x0 + 6, Y(0), x0 + pw - 6, Y(0), this._FIG_GRID);
      s += `<path d="${this._ta4Path(g, dg, -1, 1, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
      s += `<circle cx="${X(0)}" cy="${Y(0)}" r="3" fill="#dc2626"/>`;
      s += this._figT(x0 + 8, y0 + 16, names[i], { size: 13, weight: 700, anchor: 'start' });
      descr.push(`Courbe ${names[i]} : ${e > 0 ? 'croissante' : 'décroissante'}, ${e * r > 0 ? 'concave puis convexe' : 'convexe puis concave'}`);
    });
    return this._figWrap(2 * pw + 20, 2 * ph + 20, s, `Quatre courbes. ${descr.join('. ')}.`, 340);
  },
_xTA4gf() {
    const c = this.randInt(-2, 2);
    const W = this.randChoice([2, 3]);
    const sg = this.randChoice([-1, 1]);
    const a = sg * (W === 2 ? 1 / 2 : 1 / 6);
    const m = this.randChoice([-1, 0, 1]) * (W === 2 ? 1 : 1 / 2);
    const y0 = this.randInt(-1, 1);
    const f = (x) => a * (x - c) ** 3 + m * (x - c) + y0;
    const df = (x) => 3 * a * (x - c) ** 2 + m;
    const ask = this.randChoice(['convexe', 'concave']);
    const G = this._ta4Iv(c - W, c);
    const D = this._ta4Iv(c, c + W);
    const ans = (ask === 'convexe') === (sg > 0) ? D : G;
    const autre = ans === D ? G : D;
    const fig = this._ta4Fig(f, df, c - W, c + W, 'Courbe de la fonction f', (X, Y) => this._ta4Pt(X, Y, c, y0, 'A'));
    return this.makeMcq('TA4', 1, 'Lire la convexité sur la courbe de $f$',
      'Lire sur une représentation graphique les intervalles où une fonction est convexe ou concave',
      `La courbe ci-dessous représente une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - W, c + W)}. Le point $A$ d'abscisse $${c}$ est son point d'inflexion.\n${fig}Sur lequel de ces intervalles $f$ est-elle ${ask} ?`,
      ans,
      [autre, this._ta4Iv(c - W, c + W), this._ta4Iv(c - 1, c + 1)],
      'Sur un intervalle où $f$ est convexe, la courbe est au-dessus de ses tangentes ; là où $f$ est concave, elle est en dessous.',
      'Imagine une tangente de chaque côté de $A$ et regarde si la courbe passe au-dessus ou en dessous.',
      `À droite de $A$, la courbe est ${sg > 0 ? 'au-dessus' : 'en dessous'} de ses tangentes : $f$ est ${sg > 0 ? 'convexe' : 'concave'} sur ${D}. À gauche de $A$, c'est l'inverse : $f$ est ${sg > 0 ? 'concave' : 'convexe'} sur ${G}. Donc $f$ est ${ask} sur ${ans}.`
    );
  },
_xTA4gs1() {
    const c = this.randInt(-2, 2);
    const sg = this.randChoice([-1, 1]);
    const s = sg * this.randChoice([1 / 2, 1]);
    const f = (x) => s * (x - c);
    const df = () => s;
    const ask = this.randChoice(['convexe', 'concave']);
    const G = this._ta4Iv(c - 3, c);
    const D = this._ta4Iv(c, c + 3);
    const ans = (ask === 'convexe') === (sg > 0) ? D : G;
    const autre = ans === D ? G : D;
    const fig = this._ta4Fig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée seconde f\'\'');
    return this.makeMcq('TA4', 1, 'Lire la convexité sur la courbe de $f\'\'$',
      'Déduire la convexité du signe de $f\'\'$ lu sur un graphique',
      `La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles $f$ est-elle ${ask} ?`,
      ans,
      [autre, this._ta4Iv(c - 3, c + 3), this._ta4Iv(c - 1, c + 1)],
      '$f$ est convexe là où $f\'\' \\ge 0$ et concave là où $f\'\' \\le 0$ : c\'est le signe de $f\'\'$ qui compte, pas ses variations.',
      'Repère où la courbe de $f\'\'$ est au-dessus de l\'axe des abscisses, puis où elle est en dessous.',
      `La courbe de $f''$ est au-dessus de l'axe des abscisses sur ${sg > 0 ? D : G} et en dessous sur ${sg > 0 ? G : D}. Donc $f$ est convexe sur ${sg > 0 ? D : G} et concave sur ${sg > 0 ? G : D} : la réponse est ${ans}.`
    );
  },
_xTA4gd1p() {
    const c = this.randInt(-2, 2);
    const r = this.randInt(1, 2);
    const sg = this.randChoice([-1, 1]);
    const a = sg / 2;
    const f = (x) => a * ((x - c) ** 2 - r * r);
    const df = (x) => 2 * a * (x - c);
    const ask = this.randChoice(['convexe', 'concave']);
    const G = this._ta4Iv(c - 3, c);
    const D = this._ta4Iv(c, c + 3);
    const ans = (ask === 'convexe') === (sg > 0) ? D : G;
    const autre = ans === D ? G : D;
    const fig = this._ta4Fig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée f\'');
    return this.makeMcq('TA4', 2, 'Lire la convexité sur la courbe de $f\'$',
      'Déduire la convexité des variations de $f\'$ lues sur un graphique',
      `La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles $f$ est-elle ${ask} ?`,
      ans,
      [autre, this._ta4Iv(c - r, c + r), this._ta4Iv(c - 3, c + 3)],
      '$f$ est convexe là où $f\'$ est croissante et concave là où $f\'$ est décroissante.',
      'Ce sont les variations de $f\'$ qui comptent, pas son signe : repère où la courbe de $f\'$ change de sens de variation.',
      `La fonction $f'$ est ${sg > 0 ? 'décroissante' : 'croissante'} sur ${G} et ${sg > 0 ? 'croissante' : 'décroissante'} sur ${D}. Donc $f$ est ${sg > 0 ? 'concave' : 'convexe'} sur ${G} et ${sg > 0 ? 'convexe' : 'concave'} sur ${D} : la réponse est ${ans}. Le signe de $f'$, lui, donne les variations de $f$ et non sa convexité.`
    );
  },
_xTA4gs2() {
    const c = this.randInt(-2, 2);
    const r = this.randInt(1, 2);
    const a = this.randChoice([-1, 1]) / 2;
    const f = (x) => a * ((x - c) ** 2 - r * r);
    const df = (x) => 2 * a * (x - c);
    const fig = this._ta4Fig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée seconde f\'\'');
    const q = this.makeMcq('TA4', 2, 'Points d\'inflexion lus sur la courbe de $f\'\'$',
      'Repérer les points d\'inflexion comme changements de signe de $f\'\'$',
      `La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - 3, c + 3)}.\n${fig}Quelles sont les abscisses des points d'inflexion de la courbe de $f$ ?`,
      `$x = ${c - r}$ et $x = ${c + r}$`,
      [`$x = ${c}$ uniquement`, `$x = ${c - r}$, $x = ${c}$ et $x = ${c + r}$`, 'La courbe de $f$ n\'a pas de point d\'inflexion'],
      'Les points d\'inflexion de la courbe de $f$ correspondent aux changements de signe de la dérivée seconde, à lire ici sur son graphique.',
      'Cherche où la courbe de $f\'\'$ traverse l\'axe des abscisses ; le sommet de la parabole n\'a pas d\'importance.',
      `La courbe de $f''$ traverse l'axe des abscisses en $x = ${c - r}$ et en $x = ${c + r}$ : $f''$ s'y annule en changeant de signe, ce sont les abscisses des points d'inflexion. En $x = ${c}$, $f''$ atteint un extremum mais ne s'annule pas.`
    );
    return this._Tx(q, [c - r, c + r], 'Saisir les abscisses dans l\'ordre croissant sous la forme (x₁ ; x₂).');
  },
_xTA4gd1c() {
    const s = this.randInt(-2, 2);
    const sg = this.randChoice([-1, 1]);
    const v = this.randInt(-1, 1);
    const f = (x) => sg * ((x - s) ** 3 - 3 * (x - s)) + v;
    const df = (x) => sg * (3 * (x - s) ** 2 - 3);
    const fig = this._ta4Fig(f, df, s - 2, s + 2, 'Courbe de la fonction dérivée f\'');
    const q = this.makeMcq('TA4', 3, 'Points d\'inflexion lus sur la courbe de $f\'$',
      'Relier les extremums de $f\'$ aux points d\'inflexion de la courbe de $f$',
      `La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(s - 2, s + 2)}.\n${fig}Quelles sont les abscisses des points d'inflexion de la courbe de $f$ ?`,
      `$x = ${s - 1}$ et $x = ${s + 1}$`,
      [`$x = ${s}$ uniquement`, `$x = ${s - 2}$ et $x = ${s + 2}$`, `$x = ${s - 1}$, $x = ${s}$ et $x = ${s + 1}$`],
      'En un point d\'inflexion, $f$ change de convexité, donc $f\'$ change de sens de variation.',
      'Repère où la courbe de $f\'$ passe de croissante à décroissante, ou l\'inverse. Les points où $f\'$ s\'annule donnent les extremums de $f$, pas ses points d\'inflexion.',
      `La fonction $f'$ change de sens de variation en $x = ${s - 1}$ et en $x = ${s + 1}$, où elle admet ses extremums locaux : $f$ y change de convexité, donc les points d'abscisses $${s - 1}$ et $${s + 1}$ sont les points d'inflexion. Les abscisses où $f'$ s'annule sont celles des extremums de $f$.`
    );
    return this._Tx(q, [s - 1, s + 1], 'Saisir les abscisses dans l\'ordre croissant sous la forme (x₁ ; x₂).');
  },
_xTA4gs3(tier) {
    const r = this.randInt(-2, 2);
    const s = r + this.randChoice([-3, 3]);
    const k = this.randChoice([-1, 1]) / 4;
    const a = Math.min(r, s) - 1;
    const b = Math.max(r, s) + 1;
    const f = (x) => k * (x - r) ** 2 * (x - s);
    const df = (x) => k * (2 * (x - r) * (x - s) + (x - r) ** 2);
    const fig = this._ta4Fig(f, df, a, b, 'Courbe de la fonction dérivée seconde f\'\'');
    const lo = Math.min(r, s);
    const hi = Math.max(r, s);
    return this.makeMcq('TA4', tier, 'Annulation de $f\'\'$ sans changement de signe',
      'Distinguer une annulation de $f\'\'$ d\'un changement de signe sur un graphique',
      `La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(a, b)}.\n${fig}Quelle affirmation sur les points d'inflexion de la courbe de $f$ est exacte ?`,
      `Un seul, d'abscisse $x = ${s}$`,
      [`Un seul, d'abscisse $x = ${r}$`, `Deux, d'abscisses $x = ${lo}$ et $x = ${hi}$`, 'Aucun'],
      'Un point d\'inflexion suppose que $f\'\'$ s\'annule **en changeant de signe**.',
      'Regarde, en chaque point d\'annulation, si la courbe de $f\'\'$ traverse l\'axe des abscisses ou si elle le touche seulement.',
      `La courbe de $f''$ touche l'axe des abscisses en $x = ${r}$ sans le traverser : $f''$ ne change pas de signe, ce n'est pas un point d'inflexion. Elle traverse l'axe en $x = ${s}$ : $f''$ change de signe, c'est l'unique point d'inflexion.`
    );
  },
_xTA4gtab(tier) {
    const c = this.randInt(-2, 2);
    const vc = this.randInt(-2, 2);
    const e = this.randChoice([-1, 1]);
    const signe = this.randChoice([-1, 1]);
    const fl = e > 0 ? '↗' : '↘';
    const va = e > 0 ? vc - 3 : vc + 3;
    const vb = e > 0 ? vc + 3 : vc - 3;
    const tab = `| $x$ | $${c - 2}$ |  | $${c}$ |  | $${c + 2}$ |\n|---|---|---|---|---|---|\n| signe de $f''(x)$ |  | $${signe < 0 ? '-' : '+'}$ | $0$ | $${signe < 0 ? '+' : '-'}$ |  |\n| variations de $f$ | $${va}$ | ${fl} | $${vc}$ | ${fl} | $${vb}$ |\n\n`;
    const rBon = (signe < 0 ? 1 : -1) * e;
    const toutes = this.shuffleArray([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
    const idx = toutes.findIndex(([x, y]) => x === e && y === rBon);
    const names = ['A', 'B', 'C', 'D'];
    const ans = `Courbe ${names[idx]}`;
    const gauche = signe < 0 ? 'concave' : 'convexe';
    const droite = signe < 0 ? 'convexe' : 'concave';
    return this.makeMcq('TA4', tier, 'Esquisser l\'allure d\'une courbe à partir d\'un tableau',
      'Esquisser l\'allure d\'une courbe à partir des tableaux de variations et de signe',
      `Une fonction $f$, deux fois dérivable sur $[${c - 2} ; ${c + 2}]$, vérifie le tableau suivant.\n\n${tab}${this._ta4Panneaux(toutes)}Parmi les quatre courbes ci-dessus (le point rouge est le point d'abscisse $${c}$), laquelle a la même allure que celle de $f$ ?`,
      ans,
      names.filter((n, i) => i !== idx).map((n) => `Courbe ${n}`),
      'La ligne des variations indique si la courbe monte ou descend ; le signe de $f\'\'$ indique si elle est convexe ou concave.',
      `$f$ est ${e > 0 ? 'croissante' : 'décroissante'} sur tout l'intervalle : élimine d'abord les courbes qui ne conviennent pas.`,
      `$f$ est ${e > 0 ? 'croissante' : 'décroissante'} ; $f''$ est ${signe < 0 ? 'négative' : 'positive'} à gauche de $${c}$ et ${signe < 0 ? 'positive' : 'négative'} à droite, donc $f$ est ${gauche} puis ${droite}, et le point d'abscisse $${c}$ est un point d'inflexion. Seule la courbe ${names[idx]} présente cette allure.`
    );
  },
gen_TA4(tier) {
    const xq = this._lyX('TA4', tier, [3, 2, 3, 4][tier - 1]);
    if (xq) return xq;
    const T = 'TA4';
    if (tier === 1) {
      const r1 = Math.random();
      if (r1 < 0.3) {
        const a = this.randNonZero(-3, 3); const b = this.randInt(-5, 5); const c = this.randInt(-6, 6); const d = this.randInt(-5, 5);
        const x0 = this.randInt(-3, 3);
        const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
        const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
        const v = 6 * a * x0 + 2 * b;
        const v1 = 3 * a * x0 * x0 + 2 * b * x0 + c;
        return this.makeMcq(T, 1, 'Dérivée seconde en un point et convexité',
          'Calculer $f\'\'(a)$ et interpréter son signe',
          `Soit $f(x) = ${f}$. Calculer $f''(${x0})$ ; son signe indique si $f$ est convexe ou concave au voisinage de $${x0}$.`,
          `$f''(${x0}) = ${v}$`,
          [v1, 3 * a * x0 + 2 * b, 6 * a * x0 + b, -v, v + 2 * b].filter((x) => x !== v).map((x) => `$f''(${x0}) = ${x}$`),
          'Dérive deux fois, puis remplace $x$ par la valeur demandée.',
          `$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$.`,
          `$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $f''(x) = ${f2}$, donc $f''(${x0}) = ${6 * a} \\times ${this.paren(x0)}${b ? ' ' + this.formatSign(2 * b) : ''} = ${v}$. ` +
            (v > 0 ? `Comme $f''(${x0}) > 0$ et que $f''$ est continue, $f$ est convexe au voisinage de $${x0}$.` : v < 0 ? `Comme $f''(${x0}) < 0$ et que $f''$ est continue, $f$ est concave au voisinage de $${x0}$.` : `$f''(${x0}) = 0$ : on ne peut pas conclure sans étudier le signe de $f''$ autour de $${x0}$.`)
        );
      }
      if (r1 < 0.65) {
        const a = this.randNonZero(-4, 4); const b = this.randInt(-6, 6); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
        const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
        const f1 = this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']]);
        const ans = this.poly([[6 * a, 'x'], [2 * b, '']]);
        return this._Tx(this.makeMcq(T, 1, 'Calcul d\'une dérivée seconde',
          'Dériver deux fois une fonction polynôme',
          `Soit $f(x) = ${f}$. Déterminer $f''(x)$.`,
          `$f''(x) = ${ans}$`,
          [`$f''(x) = ${f1}$`, `$f''(x) = ${this.poly([[3 * a, 'x'], [2 * b, '']])}$`, `$f''(x) = ${this.poly([[6 * a, 'x'], [b, '']])}$`, `$f''(x) = ${this.poly([[6 * a, 'x^2'], [2 * b, 'x']])}$`],
          'Dérive une première fois, puis dérive $f\'$.',
          `$f'(x) = ${f1}$.`,
          `$f'(x) = ${f1}$, puis $f''(x) = ${ans}$.`
        ), this._xdev([6 * a, 2 * b]), this._XDER(2), null, 'developpement');
      }
      const a = this.randNonZero(-3, 3); const b = this.randInt(-5, 5); const c = this.randNonZero(-6, 6);
      const f = this.poly([[a, 'x^4'], [b, 'x^3'], [c, 'x^2']]);
      const ans = this.poly([[12 * a, 'x^2'], [6 * b, 'x'], [2 * c, '']]);
      return this._Tx(this.makeMcq(T, 1, 'Calcul d\'une dérivée seconde',
        'Dériver deux fois une fonction polynôme',
        `Soit $f(x) = ${f}$. Déterminer $f''(x)$.`,
        `$f''(x) = ${ans}$`,
        [`$f''(x) = ${this.poly([[4 * a, 'x^3'], [3 * b, 'x^2'], [2 * c, 'x']])}$`, `$f''(x) = ${this.poly([[12 * a, 'x^2'], [6 * b, 'x'], [c, '']])}$`, `$f''(x) = ${this.poly([[4 * a, 'x^2'], [3 * b, 'x'], [2 * c, '']])}$`, `$f''(x) = ${this.poly([[12 * a, 'x^3'], [6 * b, 'x^2'], [2 * c, 'x']])}$`],
        'Dérive une première fois, puis dérive $f\'$.',
        `$f'(x) = ${this.poly([[4 * a, 'x^3'], [3 * b, 'x^2'], [2 * c, 'x']])}$.`,
        `$f'(x) = ${this.poly([[4 * a, 'x^3'], [3 * b, 'x^2'], [2 * c, 'x']])}$, puis $f''(x) = ${ans}$.`
      ), this._xdev([12 * a, 6 * b, 2 * c]), this._XDER(2), null, 'developpement');
    }
    if (tier === 2) {
      const a = this.randNonZero(-3, 3); const b = this.randNonZero(-6, 6); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
      const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
      const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
      const x0 = this.frac(-b, 3 * a);
      if (Math.random() < 0.5) {
        return this.makeMcq(T, 2, 'Point d\'inflexion d\'une cubique',
          'Chercher où la dérivée seconde s\'annule en changeant de signe',
          `Soit $f(x) = ${f}$. Quelle est l'abscisse du point d'inflexion de sa courbe ?`,
          `$x = ${x0}$`,
          [`$x = ${this.frac(b, 3 * a)}$`, `$x = ${this.frac(-b, a)}$`, `$x = ${this.frac(-b, 6 * a)}$`, `$x = ${this.frac(-2 * b, 3 * a)}$`, `$x = ${this.frac(-c, 2 * b)}$`],
          'Un point d\'inflexion correspond à un changement de signe de $f\'\'$.',
          `$f''(x) = ${f2}$.`,
          `$f''(x) = ${f2}$ s'annule en changeant de signe pour $x = ${x0}$ : c'est l'abscisse du point d'inflexion.`
        );
      }
      const convR = `$[${x0} ; +\\infty[$`; const convL = `$]-\\infty ; ${x0}]$`;
      const ans = a > 0 ? convR : convL;
      const wrong = this.frac(b, 3 * a);
      return this.makeMcq(T, 2, 'Intervalle de convexité',
        'Étudier le signe de la dérivée seconde',
        `Soit $f(x) = ${f}$. Sur quel intervalle $f$ est-elle convexe ?`,
        ans,
        [a > 0 ? convL : convR, `$[${wrong} ; +\\infty[$`, `$]-\\infty ; ${wrong}]$`, '$\\mathbb{R}$'],
        '$f$ est convexe là où $f\'\' \\ge 0$.',
        `$f''(x) = ${f2}$.`,
        `$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f$ est convexe sur ${ans.replace(/\$/g, '$')}.`
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.6) {
        const b = this.randNonZero(-3, 3); const a = this.randInt(-6, 6);
        const f = `(${this.poly([[b, 'x'], [a, '']])})e^{x}`;
        const f2 = `(${this.poly([[b, 'x'], [a + 2 * b, '']])})e^{x}`;
        const x0 = this.frac(-(a + 2 * b), b);
        if (Math.random() < 0.5) {
          return this.makeMcq(T, 3, 'Point d\'inflexion avec l\'exponentielle',
            'Calculer $f\'\'$ pour un produit et étudier son signe',
            `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Quelle est l'abscisse du point d'inflexion de sa courbe ?`,
            `$x = ${x0}$`,
            [`$x = ${this.frac(-a, b)}$`, `$x = ${this.frac(-(a + b), b)}$`, `$x = ${this.frac(a + 2 * b, b)}$`, `$x = ${this.frac(-(a + 3 * b), b)}$`],
            'Dérive deux fois le produit $u \\times e^{x}$.',
            `$f'(x) = (${this.poly([[b, 'x'], [a + b, '']])})e^{x}$.`,
            `$f''(x) = ${f2}$. Comme $e^{x} > 0$, $f''$ s'annule en changeant de signe en $x = ${x0}$.`
          );
        }
        const ans = b > 0 ? `$[${x0} ; +\\infty[$` : `$]-\\infty ; ${x0}]$`;
        return this.makeMcq(T, 3, 'Convexité avec l\'exponentielle',
          'Étudier le signe de $f\'\'$ pour un produit',
          `Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Sur quel intervalle $f$ est-elle convexe ?`,
          ans,
          [b > 0 ? `$]-\\infty ; ${x0}]$` : `$[${x0} ; +\\infty[$`, `$[${this.frac(-a, b)} ; +\\infty[$`, `$]-\\infty ; ${this.frac(-a, b)}]$`, '$\\mathbb{R}$'],
          '$f$ est convexe là où $f\'\' \\ge 0$.',
          `$f''(x) = ${f2}$ et $e^{x} > 0$.`,
          `$f''(x) = ${f2}$ est du signe de $${this.poly([[b, 'x'], [a + 2 * b, '']])}$, positif pour $x ${b > 0 ? '\\ge' : '\\le'} ${x0}$ : $f$ est convexe sur ${ans}.`
        );
      }
      const a = this.randInt(1, 5);
      return this.makeMcq(T, 3, 'Point d\'inflexion avec l\'exponentielle',
        'Résoudre $f\'\'(x) = 0$ avec le logarithme',
        `(Exercice utilisant la fonction $\\ln$ du chapitre TA5 : pour $k > 0$, $e^{x} = k \\iff x = \\ln(k)$.) Soit $f(x) = e^{x} - ${this.coefStr(a, 'x^2')}$ sur $\\mathbb{R}$. Quelle est l'abscisse du point d'inflexion de sa courbe ?`,
        `$x = \\ln(${2 * a})$`,
        [`$x = \\ln(${a + 2 * a})$`, `$x = ${2 * a}$`, `$x = e^{${2 * a}}$`, `$x = \\frac{\\ln(${2 * a})}{2}$`],
        '$f\'\'(x) = e^{x} - ' + 2 * a + '$.',
        `Résous $e^{x} = ${2 * a}$.`,
        `$f''(x) = e^{x} - ${2 * a}$ s'annule en changeant de signe (fonction strictement croissante) pour $x = \\ln(${2 * a})$.`
      );
    }
    const f = this.randInt(1, 4);
    if (f === 4) {
      const a = this.randChoice([-2, -1, 1, 2]); const x0 = this.randInt(-3, 3); const m = this.randInt(-5, 5); const y0 = this.randInt(-5, 5);
      const fx = this.poly([[a, 'x^3'], [-3 * a * x0, 'x^2'], [3 * a * x0 * x0 + m, 'x'], [-a * x0 ** 3 - m * x0 + y0, '']]);
      const p = y0 - m * x0;
      const Y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']]) || '0'}$`;
      const ans = Y(m, p);
      const f0 = -a * x0 ** 3 - m * x0 + y0; const d0 = 3 * a * x0 * x0 + m;
      const tw = m === 0 ? String(y0) : `${m === 1 ? '' : m === -1 ? '-' : m}${x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`}${y0 ? ' ' + this.formatSign(y0) : ''}`;
      return this._Tx(this.makeMcq(T, 4, 'Tangente au point d\'inflexion d\'une cubique',
        'Déterminer un point d\'inflexion et la tangente qui y traverse la courbe',
        `Soit $f(x) = ${fx}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ en son point d'inflexion.`,
        ans,
        [Y(m, y0), Y(m, y0 + m * x0), Y(d0, f0), Y(-m, y0 + m * x0), Y(m, p + 1), Y(m, p - 1), Y(m + 1, p), Y(-m, p - 1)].filter((x, i, arr) => x !== ans && arr.indexOf(x) === i),
        'Le point d\'inflexion est l\'endroit où $f\'\'$ s\'annule en changeant de signe.',
        `$f''(x) = ${this.poly([[6 * a, 'x'], [-6 * a * x0, '']])}$ ; calcule ensuite $f$ et $f'$ en ce point et utilise $y = f'(a)(x - a) + f(a)$.`,
        `$f'(x) = ${this.poly([[3 * a, 'x^2'], [-6 * a * x0, 'x'], [d0, '']])}$ et $f''(x) = ${this.poly([[6 * a, 'x'], [-6 * a * x0, '']])}$, qui s'annule en changeant de signe en $x = ${x0}$ : c'est l'abscisse du point d'inflexion. $f(${x0}) = ${y0}$ et $f'(${x0}) = ${m}$, donc la tangente a pour équation $y = ${tw}$, soit ${ans}. Au point d'inflexion, la courbe traverse cette tangente.`
      ), this._xeq(m, p), this._XDROITE, null, 'equationDroite');
    }
    if (f === 1) {
      const a = this.randInt(-2, 3);
      const E = a === 1 ? 'e' : `e^{${a}}`;
      const tan = (s) => (a === 0 ? this.poly([[1, 'x'], [s, '']]) : s === 0 ? `${E}\\,x` : `${E}(${this.poly([[1, 'x'], [s, '']])})`);
      const faussePente = a === 0 ? '1' : `${a === 1 ? '' : a === -1 ? '-' : a}(${this.poly([[1, 'x'], [-a, '']])}) + ${E}`;
      const ans = `$e^{x} \\ge ${tan(1 - a)}$`;
      return this.makeMcq(T, 4, 'Convexité et position par rapport à une tangente',
        'Utiliser la convexité pour établir une inégalité',
        `La fonction exponentielle est convexe sur $\\mathbb{R}$. Quelle inégalité, valable pour tout réel $x$, obtient-on avec sa tangente au point d'abscisse $${a}$ ?`,
        ans,
        [`$e^{x} \\le ${tan(1 - a)}$`, `$e^{x} \\ge ${tan(2 - a)}$`, `$e^{x} \\ge ${faussePente}$`, `$e^{x} \\le ${tan(-a)}$`],
        'La courbe d\'une fonction convexe est au-dessus de toutes ses tangentes.',
        a === 0 ? 'Tangente en $0$ : $y = \\exp\'(0) \\times x + \\exp(0) = x + 1$.' : `Tangente en $${a}$ : $y = ${E}(${this.poly([[1, 'x'], [-a, '']])}) + ${E}$, car $\\exp'(${a}) = \\exp(${a}) = ${E}$.`,
        `La tangente en $${a}$ a pour équation $y = ${tan(1 - a)}$. Par convexité, $e^{x} \\ge ${tan(1 - a)}$ pour tout réel $x$.`
      );
    }
    if (f === 2) {
      const a = this.randInt(2, 6);
      const tg = `\\frac{x}{${a}} + \\ln(${a}) - 1`;
      return this.makeMcq(T, 4, 'Concavité du logarithme et tangente',
        'Utiliser la concavité pour établir une inégalité',
        `(Exercice utilisant la fonction $\\ln$ du chapitre TA5, de dérivée $x \\mapsto \\frac{1}{x}$.) La fonction $\\ln$ est concave sur $]0 ; +\\infty[$. Quelle inégalité, valable pour tout $x > 0$, obtient-on avec sa tangente au point d'abscisse $${a}$ ?`,
        `$\\ln(x) \\le ${tg}$`,
        [`$\\ln(x) \\ge ${tg}$`, `$\\ln(x) \\le \\frac{x}{${a}} - \\ln(${a}) - 1$`, `$\\ln(x) \\le ${a}x + \\ln(${a}) - ${a * a}$`, `$\\ln(x) \\ge \\frac{x}{${a}} - 1$`],
        'La courbe d\'une fonction concave est en dessous de ses tangentes.',
        `$\\ln'(${a}) = \\frac{1}{${a}}$ : la tangente est $y = \\frac{1}{${a}}(x - ${a}) + \\ln(${a})$.`,
        `Tangente en $${a}$ : $y = \\frac{1}{${a}}(x - ${a}) + \\ln(${a}) = ${tg}$. Par concavité, $\\ln(x) \\le ${tg}$ pour tout $x > 0$.`
      );
    }
    const k = this.randInt(1, 4);
    const c = this.randInt(-9, 9);
    return this._Tx(this.makeMcq(T, 4, 'Points d\'inflexion d\'une fonction de degré 4',
      'Étudier le signe d\'une dérivée seconde du second degré',
      `Soit $f(x) = ${this.poly([[1, 'x^4'], [-6 * k * k, 'x^2'], [c, '']])}$. Quelles sont les abscisses des points d'inflexion de sa courbe ?`,
      `$x = ${-k}$ et $x = ${k}$`,
      [`$x = ${-k * k}$ et $x = ${k * k}$`, '$x = 0$ uniquement', `$x = ${-k}$, $x = 0$ et $x = ${k}$`, `$x = ${-2 * k}$ et $x = ${2 * k}$`].filter((x) => x !== `$x = ${-k}$ et $x = ${k}$`),
      'Calcule $f\'\'$ et étudie son signe.',
      `$f''(x) = ${this.poly([[12, 'x^2'], [-12 * k * k, '']])} = 12(x - ${k})(x + ${k})$.`,
      `$f''(x) = 12(x^2 - ${k * k})$ s'annule en changeant de signe en $x = ${-k}$ et $x = ${k}$ : la courbe a deux points d'inflexion.`
    ), [-k, k], 'Saisir les abscisses dans l\'ordre croissant sous la forme (x₁ ; x₂).');
  },
_xTA4cub(tier) {
    const k = this.randChoice([-2, -1, 1, 2, 3]); const x0 = this.randNonZero(-3, 3);
    const b = this.randInt(-6, 6); const c = this.randInt(-9, 9);
    const a = -3 * k * x0;
    return this.makeExact('TA4', tier, 'Cubique de point d\'inflexion donné',
      'Utiliser la dérivée seconde pour placer un point d\'inflexion',
      `Soit $a$ un réel et $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[k, 'x^3'], [1, 'ax^2'], [b, 'x'], [c, '']])}$. Déterminer $a$ pour que la courbe de $f$ admette un point d'inflexion d'abscisse $${x0}$.`,
      String(a),
      'Pour une fonction polynôme de degré 3, le point d\'inflexion est atteint là où $f\'\'$ s\'annule (en changeant de signe).',
      `$f''(x) = ${this.poly([[6 * k, 'x'], [2, 'a']])}$.`,
      `$f'(x) = ${this.poly([[3 * k, 'x^2'], [2, 'ax'], [b, '']])}$ et $f''(x) = ${this.poly([[6 * k, 'x'], [2, 'a']])}$, fonction affine qui s'annule en changeant de signe. $f''(${x0}) = 0 \\iff ${6 * k * x0} + 2a = 0 \\iff a = ${a}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA4conv4(tier) {
    const a = this.randNonZero(-4, 4); const c = this.randInt(-5, 5);
    return this.makeExact('TA4', tier, 'Condition de convexité d\'un polynôme de degré 4',
      'Étudier le signe de la dérivée seconde avec un discriminant',
      `Soit $b$ un réel et $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[1, 'x^4'], [a, 'x^3'], [1, 'bx^2'], [c, 'x']])}$. Quelle est la plus petite valeur de $b$ pour laquelle $f$ est convexe sur $\\mathbb{R}$ ?`,
      this._Tq(3 * a * a, 8),
      '$f$ est convexe sur $\\mathbb{R}$ si et seulement si $f\'\'(x) \\ge 0$ pour tout réel $x$ : étudie le signe du trinôme $f\'\'$.',
      `$f''(x) = ${this.poly([[12, 'x^2'], [6 * a, 'x'], [2, 'b']])}$ ; un trinôme de coefficient dominant positif est positif sur $\\mathbb{R}$ si et seulement si son discriminant est négatif ou nul.`,
      `$f''(x) = ${this.poly([[12, 'x^2'], [6 * a, 'x'], [2, 'b']])}$ a pour discriminant $\\Delta = ${36 * a * a} - 96b$. $f$ est convexe sur $\\mathbb{R}$ si et seulement si $\\Delta \\le 0$, soit $b \\ge ${this.frac(36 * a * a, 96)}$. Pour $b = ${this.frac(3 * a * a, 8)}$, $f''(x) = 12\\left(x ${a < 0 ? '-' : '+'} ${this.frac(Math.abs(a), 4)}\\right)^2 \\ge 0$ : la plus petite valeur est $${this.frac(3 * a * a, 8)}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA4: { 1: ['_xTA4gf', '_xTA4gs1'], 2: ['_xTA4gd1p', '_xTA4gs2', '_xTA4cub'], 3: ['_xTA4gd1c', '_xTA4gtab'], 4: ['_xTA4gs3', '_xTA4gtab', '_xTA4conv4'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA4() {
      const a = rnd(1, 6), b = rnd(1, 9);
      return {
        type: 'relations', sujet: 'point d\'inflexion', intro: `Soit $f(x) = x^3 - ${3 * a}x^2 + ${b}$. ${nom()} cherche l'abscisse $x_0$ du point d'inflexion de sa courbe.`, fausse: 3, v: { xs: XS, "f''": (x) => 6 * x - 6 * a, "f'": (x) => 3 * x * x - 6 * a * x, x_0: a },
        lignes: [`$f'(x) = 3x^2 - ${6 * a}x$`, `$f''(x) = 6x - ${6 * a}$`, { t: `$f'(x)$ s'annule en changeant de signe en $${2 * a}$, donc $x_0 = ${2 * a}$.`, c: `x_0 = ${2 * a}` }],
        pourquoi: 'Un point d\'inflexion se lit sur le signe de $f\'\'$, et non de $f\'$ : là où $f\'$ change de signe, il y a un extremum.',
        correction: `$f''(x)$ s'annule en changeant de signe en $${a}$, donc $x_0 = ${a}$.`,
        demande: 'Combien vaut $x_0$ ?', reponse: a, cible: 'x_0',
        indice: 'Quelle dérivée renseigne sur la convexité ?', indice2: 'La courbe traverse sa tangente là où la convexité change.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA4"] = "d78987";
