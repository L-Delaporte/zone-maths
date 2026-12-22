// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T5_px(cs, v = 'x') {
    const n = cs.length - 1; const out = [];
    cs.forEach((c, i) => {
      const d = n - i;
      if (!c) return;
      const a = Math.abs(c);
      const mon = d === 0 ? '' : d === 1 ? v : `${v}^${d}`;
      const body = a === 1 && d > 0 ? mon : `${this.dec(a, 4)}${mon}`;
      out.push(out.length ? `${c < 0 ? '-' : '+'} ${body}` : `${c < 0 ? '-' : ''}${body}`);
    });
    return out.length ? out.join(' ') : '0';
  },
_1T6_NUA: [
    { x: 'Température extérieure moyenne (en °C)', y: 'Consommation de chauffage (en kWh par jour)', a: [-2.5, -2, -3], b: [55, 60, 65], xs: [-2, 0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 12], d: 1, n: 2, gx: 'la température', gy: 'la consommation', ux: '°C', uy: 'kWh' },
    { x: 'Distance domicile-lycée (en km)', y: 'Durée du trajet (en min)', a: [2, 2.5, 3], b: [4, 5, 6], xs: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15], d: 0, n: 3, gx: 'la distance', gy: 'la durée', ux: 'km', uy: 'min' },
    { x: 'Surface d\'un logement (en m²)', y: 'Loyer mensuel (en euros)', a: [11, 12, 14], b: [120, 150, 180], xs: [20, 25, 30, 35, 40, 45, 50, 60, 70, 80], d: 0, n: 30, gx: 'la surface', gy: 'le loyer', ux: 'm²', uy: 'euros' },
    { x: 'Ensoleillement quotidien (en h)', y: 'Production d\'un panneau solaire (en kWh)', a: [0.3, 0.4, 0.5], b: [0.2, 0.5], xs: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], d: 1, n: 0.3, gx: 'l\'ensoleillement', gy: 'la production', ux: 'h', uy: 'kWh' },
    { x: 'Masse d\'un colis (en kg)', y: 'Tarif d\'envoi (en euros)', a: [1.2, 1.5, 2], b: [5, 6, 7], xs: [1, 2, 3, 4, 5, 6, 8, 10], d: 1, n: 0.8, gx: 'la masse', gy: 'le tarif', ux: 'kg', uy: 'euros' }
  ],
_1T6_SER: [
    { s: 'le nombre d\'abonnés (en milliers) d\'un service d\'autopartage', g: 'le nombre d\'abonnés', u: 'milliers d\'abonnés', a: [1.5, 2, 2.5, 3], b: [12, 15, 20], d: 1, up: true },
    { s: 'le chiffre d\'affaires annuel (en milliers d\'euros) d\'une boulangerie', g: 'le chiffre d\'affaires', u: 'milliers d\'euros', a: [6, 8, 10, 12], b: [250, 280, 300], d: 0, up: true },
    { s: 'la consommation d\'énergie (en MWh) d\'un gymnase en cours de rénovation', g: 'la consommation', u: 'MWh', a: [-4, -5, -6], b: [120, 140, 150], d: 0, up: false },
    { s: 'le nombre de bornes de recharge (en centaines) d\'une agglomération', g: 'le nombre de bornes', u: 'centaines de bornes', a: [0.8, 1.2, 1.5], b: [2, 3, 4], d: 1, up: true },
    { s: 'la quantité de déchets non triés (en kg par habitant) d\'une commune', g: 'la quantité de déchets non triés', u: 'kg par habitant', a: [-6, -7.5, -8], b: [260, 280, 300], d: 1, up: false }
  ],
_1T6_ys(xs, a, b, d, noise) {
    const f = 10 ** d;
    return xs.map((x) => Math.round((a * x + b + (Math.random() * 2 - 1) * noise) * f) / f);
  },
_1T6_tab(hx, hy, xs, ys) {
    const D = (v) => `$${this.dec(v, 4)}$`;
    return this._xtab([hx, ...xs.map(D)], [[hy, ...ys.map(D)]]);
  },
_1T6_mean(v) { return this._r(v.reduce((s, x) => s + x, 0) / v.length); },
_1T6_cloud(C, n) {
    for (let k = 0; k < 300; k++) {
      const xs = this.pickDistinct(C.xs, n).sort((u, v) => u - v);
      const ys = this._1T6_ys(xs, this.randChoice(C.a), this.randChoice(C.b), C.d, C.n);
      const xm = this._1T6_mean(xs); const ym = this._1T6_mean(ys);
      if (Math.abs(xm * 100 - Math.round(xm * 100)) < 1e-6 && Math.abs(ym * 100 - Math.round(ym * 100)) < 1e-6 && ys.every((y) => y > 0)) return { xs, ys, xm, ym };
    }
    return null;
  },
_1T6_eq(a, b) { return `y = ${this._1T5_px([a, b])}`; },
gen_1T6(tier) {
    const g4 = this._g4X('1T6', tier, 3);
    if (g4) return g4;
    const T = '1T6';
    const D = (x) => this.dec(x, 4);
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const C = this.randChoice(this._1T6_NUA);
        const n = this.randChoice([4, 5]);
        const cl = this._1T6_cloud(C, n);
        if (!cl) return this.gen_1T6(1);
        const { xs, ys, xm, ym } = cl;
        const med = (v) => (n === 5 ? v[2] : this._r((v[1] + v[2]) / 2));
        const ysort = ys.slice().sort((u, v) => u - v);
        return this._xa([`(${this.decText(xm)};${this.decText(ym)})`, 'Saisir les coordonnées sous la forme (x ; y), par exemple (4;12,5).'], T, 1, 'Point moyen d\'un nuage',
          'Calculer les coordonnées du point moyen',
          `Le tableau suivant donne, pour $${n}$ relevés, les valeurs de deux variables.${this._1T6_tab(C.x, C.y, xs, ys)}Déterminer les coordonnées du point moyen $G$ du nuage de points.`,
          `$G(${D(xm)} ; ${D(ym)})$`,
          [`$G(${D(ym)} ; ${D(xm)})$`, `$G(${D(med(xs))} ; ${D(med(ysort))})$`, `$G(${D(xm)} ; ${D(this._r(ym * n))})$`, `$G(${D(this._r(xm + 1))} ; ${D(ym)})$`],
          'Le point moyen $G(\\bar{x} ; \\bar{y})$ a pour coordonnées la moyenne des $x_i$ et la moyenne des $y_i$.',
          `$\\bar{x} = \\frac{${xs.map(D).join(' + ')}}{${n}}$.`,
          `$\\bar{x} = \\frac{${xs.map(D).join(' + ')}}{${n}} = ${D(xm)}$ et $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{${n}} = ${D(ym)}$. Donc $G(${D(xm)} ; ${D(ym)})$.`
        );
      }
      const C = this.randChoice(this._1T6_NUA);
      const a = this.randChoice(C.a); const b = this.randChoice(C.b);
      if (fam === 1) {
        const lo = Math.min(...C.xs); const hi = Math.max(...C.xs);
        let x0;
        do { x0 = this.randChoice(C.xs) + this.randChoice([-1, 1]) * (C.xs[1] - C.xs[0] > 2 ? 2 : 0.5); } while (x0 <= lo || x0 >= hi);
        const y0 = this._r(a * x0 + b);
        return this._xa([this.decText(y0), this._VAL], T, 1, 'Estimation par interpolation',
          'Utiliser un ajustement affine pour estimer une valeur',
          `Pour des relevés où $x$ désigne ${C.gx} (en ${C.ux}) et $y$ ${C.gy} (en ${C.uy}), avec $x$ compris entre $${D(lo)}$ et $${D(hi)}$, un tableur fournit la droite d'ajustement d'équation $${this._1T6_eq(a, b)}$. Estimer ${C.gy} pour $x = ${D(x0)}$.`,
          `$${D(y0)}$`,
          [`$${D(this._r(a * x0))}$`, `$${D(this._r((x0 - b) / a))}$`, `$${D(this._r(b * x0 + a))}$`, `$${D(this._r(a + b))}$`],
          'Pour estimer $y$ à partir d\'une valeur de $x$, on remplace $x$ par cette valeur dans l\'équation de la droite d\'ajustement.',
          `Calcule $${D(a)} \\times ${this.paren(D(x0))} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))}$.`,
          `$y = ${D(a)} \\times ${this.paren(D(x0))} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(y0)}$. Comme $${D(x0)}$ est compris entre $${D(lo)}$ et $${D(hi)}$, il s'agit d'une interpolation : l'estimation est raisonnable, environ $${D(y0)}$ ${C.uy}.`
        );
      }
      const k = this.randChoice([1, 2, 5, 10]);
      const v = this._r(k * a);
      return this._xa([this.decText(v), 'Saisir le nombre, précédé du signe « - » pour une baisse (virgule décimale si besoin).'], T, 1, 'Interpréter le coefficient directeur',
        'Interpréter le coefficient directeur d\'un ajustement affine',
        `Pour des relevés où $x$ désigne ${C.gx} (en ${C.ux}) et $y$ ${C.gy} (en ${C.uy}), on a obtenu la droite d'ajustement d'équation $${this._1T6_eq(a, b)}$. D'après ce modèle, de combien varie ${C.gy} lorsque ${C.gx} augmente de $${k}$ ${C.ux} ?`,
        `$${D(v)}$`,
        [`$${D(this._r(-v))}$`, `$${D(this._r(a * k + b))}$`, `$${D(b)}$`, `$${D(this._r(k * b))}$`].filter((o) => o !== `$${D(v)}$`),
        'Le long d\'une droite $y = ax + b$, quand $x$ augmente de $1$, $y$ varie de $a$ (le coefficient directeur) ; l\'ordonnée à l\'origine $b$ n\'intervient pas.',
        `Quand $x$ augmente de $1$, $y$ varie de $${D(a)}$.`,
        `Quand $x$ augmente de $${k}$, $y$ varie de $${k} \\times ${this.paren(D(a))} = ${D(v)}$ : ${C.gy} ${v > 0 ? 'augmente' : 'diminue'} d'environ $${D(Math.abs(v))}$ ${C.uy}.`.replace(/\$1 \\times \(?([^$]*?)\)? = /, '$')
      );
    }
    const C = this.randChoice(this._1T6_SER);
    const Y0 = this.randChoice([2016, 2017, 2018, 2019]);
    const a = this.randChoice(C.a); const b = this.randChoice(C.b);
    const E = this._1T6_eq(a, b);
    const est = (x) => this._r(a * x + b);
    if (tier === 2) {
      if (fam === 0) {
        const yr = Y0 + this.randInt(8, 12);
        const x = yr - Y0 + 1;
        return this._xa([this.decText(est(x)), this._VAL], T, 2, 'Extrapolation',
          'Utiliser un ajustement affine pour une prévision',
          `On étudie ${C.s} à partir de l'année ${Y0}. On note $x$ le rang de l'année ($x = 1$ pour ${Y0}, $x = 2$ pour ${Y0 + 1}, etc.) et $y$ ${C.g}. Un tableur donne la droite d'ajustement d'équation $${E}$. Estimer ${C.g} en ${yr}.`,
          `$${D(est(x))}$`,
          [`$${D(est(x - 1))}$`, `$${D(est(x + 1))}$`, `$${D(this._r(a * (yr - Y0) * 10 + b))}$`, `$${D(this._r(a * x))}$`],
          'On détermine d\'abord le rang de l\'année demandée, puis on le remplace dans l\'équation de la droite.',
          `L'année ${yr} a pour rang $x = ${yr} - ${Y0} + 1$.`,
          `L'année ${yr} a pour rang $x = ${yr} - ${Y0} + 1 = ${x}$. $y = ${D(a)} \\times ${x} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(est(x))}$, soit environ $${D(est(x))}$ ${C.u}. Il s'agit d'une extrapolation : elle suppose que la tendance se maintient jusqu'en ${yr}.`
        );
      }
      if (fam === 1) {
        const x = this.randInt(2, 6);
        const f = 10 ** C.d;
        let obs;
        do { obs = Math.round((est(x) + (Math.random() * 2 - 1) * Math.abs(a) * 1.5) * f) / f; } while (obs === est(x));
        const e = this._r(obs - est(x));
        return this._xa([this.decText(e), 'Saisir l\'écart (valeur observée moins valeur estimée), précédé du signe « - » s\'il est négatif.'], T, 2, 'Valeur observée et valeur estimée',
          'Comparer une valeur observée à une valeur estimée',
          `On étudie ${C.s}. On note $x$ le rang de l'année ($x = 1$ pour ${Y0}) et $y$ ${C.g}. La droite d'ajustement a pour équation $${E}$. En ${Y0 + x - 1}, la valeur observée était $${D(obs)}$. Calculer l'écart entre la valeur observée et la valeur estimée par l'ajustement (observée moins estimée).`,
          `$${D(e)}$`,
          [`$${D(this._r(-e))}$`, `$${D(est(x))}$`, `$${D(this._r(obs - est(x + 1)))}$`, `$${D(this._r(obs - b))}$`].filter((o) => o !== `$${D(e)}$`),
          'On calcule la valeur estimée en remplaçant $x$ par le rang de l\'année, puis on la soustrait à la valeur observée.',
          `L'année ${Y0 + x - 1} a pour rang $x = ${x}$.`,
          `Rang de ${Y0 + x - 1} : $x = ${x}$. Valeur estimée : $${D(a)} \\times ${x} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(est(x))}$. Écart : $${D(obs)} - ${this.paren(D(est(x)))} = ${D(e)}$ : la valeur observée est ${e > 0 ? 'au-dessus' : 'en dessous'} de l'estimation.`
        );
      }
      const xm = this.randChoice([3, 3.5, 4, 4.5, 5]);
      const ym = est(xm);
      return this._xa([this.decText(b), this._VAL], T, 2, 'Droite passant par le point moyen',
        'Déterminer une droite d\'ajustement passant par le point moyen',
        `Pour une série où $x$ est le rang de l'année et $y$ ${C.g}, le point moyen est $G(${D(xm)} ; ${D(ym)})$. On ajuste le nuage par la droite de coefficient directeur $${D(a)}$ passant par $G$. Déterminer son ordonnée à l'origine $b$.`,
        `$${D(b)}$`,
        [`$${D(this._r(ym + a * xm))}$`, `$${D(this._r(ym - a))}$`, `$${D(Math.round(ym / xm * 100) / 100)}$`, `$${D(this._r(xm - a * ym))}$`],
        'La droite $y = ax + b$ passe par $G(\\bar{x} ; \\bar{y})$ : on a donc $\\bar{y} = a\\bar{x} + b$, d\'où $b = \\bar{y} - a\\bar{x}$.',
        `Écris $${D(ym)} = ${D(a)} \\times ${D(xm)} + b$.`,
        `$${D(ym)} = ${D(a)} \\times ${D(xm)} + b$, donc $b = ${D(ym)} - ${this.paren(D(this._r(a * xm)))} = ${D(b)}$. La droite a pour équation $${E}$.`
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        let xs; let ys; let xm; let ym; let m; let p; let i;
        for (let k = 0; k < 400; k++) {
          xs = [1, 2, 3, 4, 5]; ys = this._1T6_ys(xs, a, b, 0, Math.max(1, Math.abs(a)));
          xm = 3; ym = this._1T6_mean(ys); i = this.randChoice([0, 4]);
          m = this._r((ys[i] - ym) / (xs[i] - xm)); p = this._r(ym - m * xm);
          if (Math.abs(m * 10 - Math.round(m * 10)) < 1e-6 && Math.abs(ym * 10 - Math.round(ym * 10)) < 1e-6 && m !== 0) break;
          m = null;
        }
        if (m === null) return this.gen_1T6(3);
        const eq = `$y = ${this._1T5_px([m, p])}$`;
        const tab = this._1T6_tab('Rang $x$', '$y$', xs, ys);
        return this._xa([`y=${this._1T5_px([m, p]).replace(/\{,\}/g, ',').replace(/\s+/g, '')}`, this._XDROITE, null, 'equationDroite'], T, 3, 'Ajustement par une droite passant par G',
          'Déterminer une droite d\'ajustement passant par le point moyen',
          `Le tableau donne ${C.s} sur cinq années, de ${Y0} (rang $1$) à ${Y0 + 4} (rang $5$).${tab}On ajuste le nuage par la droite passant par le point moyen $G$ et par le point $M_${i + 1}(${xs[i]} ; ${D(ys[i])})$. Déterminer l'équation réduite de cette droite.`,
          eq,
          [`$y = ${this._1T5_px([m, ys[i]])}$`, `$y = ${this._1T5_px([this._r(-m), p])}$`, `$y = ${this._1T5_px([m, this._r(p + m)])}$`, `$y = ${this._1T5_px([this._r(ys[i] / xs[i]), 0])}$`],
          'On calcule le point moyen $G(\\bar{x} ; \\bar{y})$, puis le coefficient directeur $m = \\frac{y_M - y_G}{x_M - x_G}$, et enfin $p$ en écrivant que $G$ est sur la droite.',
          `$\\bar{x} = 3$ ; calcule $\\bar{y}$ (moyenne des cinq valeurs de $y$).`,
          `$\\bar{x} = 3$ et $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{5} = ${D(ym)}$. Coefficient directeur : $m = \\frac{${D(ys[i])} - ${D(ym)}}{${xs[i]} - 3} = ${D(m)}$. Puis $p = \\bar{y} - m\\bar{x} = ${D(ym)} - ${this.paren(D(m))} \\times 3 = ${D(p)}$. D'où ${eq}.`
        );
      }
      if (fam === 1) {
        const x1 = this.randInt(9, 14);
        const S = C.up ? Math.floor(a * x1 + b - this.randInt(0, Math.floor(Math.abs(a)) - 0.5 > 0 ? 1 : 0) * 0) : Math.ceil(a * x1 + b);
        let xr = 1;
        while (C.up ? !(est(xr) > S) : !(est(xr) < S)) xr++;
        const yr = Y0 + xr - 1;
        const bound = this._r((S - b) / a);
        return this._xa([String(yr), 'Saisir l\'année.'], T, 3, 'Année de franchissement d\'un seuil',
          'Exploiter un ajustement affine pour atteindre un seuil',
          `On étudie ${C.s}. On note $x$ le rang de l'année ($x = 1$ pour ${Y0}, $x = 2$ pour ${Y0 + 1}, etc.) et $y$ ${C.g}. Un tableur donne la droite d'ajustement d'équation $${E}$. Selon ce modèle, quelle est la première année où ${C.g} ${C.up ? 'dépasse' : 'passe sous'} $${D(S)}$ ${C.u} ?`,
          `${yr}`,
          [`${yr - 1}`, `${yr + 1}`, `${xr}`, `${Y0 + xr}`].filter((o) => o !== String(yr)),
          'On résout l\'inéquation correspondante en $x$, on retient le plus petit rang entier qui convient, puis on le convertit en année.',
          `Résous $${this._1T5_px([a, b])} ${C.up ? '>' : '<'} ${D(S)}$.`,
          `$${this._1T5_px([a, b])} ${C.up ? '>' : '<'} ${D(S)} \\iff ${D(a)}x ${C.up ? '>' : '<'} ${D(this._r(S - b))} \\iff x ${C.up ? '>' : '>'} ${D(bound)}$${C.up ? '' : ' (on divise par un nombre négatif : le sens de l\'inégalité change)'}. Le plus petit rang entier est $x = ${xr}$, ce qui correspond à l'année $${Y0} + ${xr} - 1 = ${yr}$.`
            .replace(/\$(\d{4}) \+ (\d+) - 1 = (\d{4})\$/, '$1 + $2 - 1 = $3').replace(/l'année (\d{4}) \+ (\d+) - 1 = (\d{4})/, 'l\'année $3 ($1 + $2 - 1)')
        );
      }
      const xs = [1, 2, 3, 4, 5];
      const f = 10 ** C.d;
      let ys; let ym;
      do { ys = this._1T6_ys(xs, a, b, C.d, Math.max(1, Math.abs(a))); ym = this._1T6_mean(ys); } while (Math.abs(ym * 100 - Math.round(ym * 100)) > 1e-6);
      const k = this.randInt(0, 4);
      const other = this._r(ys.reduce((s, y) => s + y, 0) - ys[k]);
      const tab = this._xtab(['Rang $x$', ...xs.map((x) => `$${x}$`)], [['$y$', ...ys.map((y, j) => (j === k ? '$m$' : `$${D(y)}$`))]]);
      void f;
      return this._xa([this.decText(ys[k]), this._VAL], T, 3, 'Donnée manquante et point moyen',
        'Utiliser le point moyen d\'un nuage',
        `Le tableau donne ${C.s} sur cinq années (rang $1$ pour ${Y0}) ; une valeur $m$ a été perdue.${tab}On sait que le point moyen du nuage est $G(3 ; ${D(ym)})$. Déterminer $m$.`,
        `$${D(ys[k])}$`,
        [`$${D(this._r(ym * 4 - other))}$`, `$${D(ym)}$`, `$${D(this._r(5 * ym))}$`, `$${D(this._r(other / 4))}$`],
        'L\'ordonnée du point moyen est la moyenne des $y_i$ : la somme des cinq valeurs vaut donc $5\\bar{y}$.',
        `La somme des cinq valeurs est $5 \\times ${D(ym)}$.`,
        `Somme des cinq valeurs : $5 \\times ${D(ym)} = ${D(this._r(5 * ym))}$. Somme des quatre valeurs connues : $${D(other)}$. Donc $m = ${D(this._r(5 * ym))} - ${D(other)} = ${D(ys[k])}$.`
      );
    }
    if (fam === 0) {
      const xs = [1, 2, 3, 4, 5];
      let ys; let ym;
      do { ys = this._1T6_ys(xs, a, b, C.d, Math.max(1, Math.abs(a))); ym = this._1T6_mean(ys); } while (Math.abs(ym * 100 - Math.round(ym * 100)) > 1e-6);
      const bb = this._r(ym - 3 * a);
      const yr = Y0 + this.randInt(7, 10); const x = yr - Y0 + 1;
      const pr = this._r(a * x + bb);
      return this._xa([this.decText(pr), this._VAL], T, 4, 'De la série à la prévision',
        'Construire un ajustement affine et faire une prévision',
        `Le tableau donne ${C.s} de ${Y0} (rang $1$) à ${Y0 + 4} (rang $5$).${this._1T6_tab('Rang $x$', '$y$', xs, ys)}On ajuste le nuage par la droite de coefficient directeur $${D(a)}$ (fourni par un tableur) passant par le point moyen $G$. Selon ce modèle, quelle valeur peut-on prévoir pour ${yr} ?`,
        `$${D(pr)}$`,
        [`$${D(this._r(a * x + b))}$`, `$${D(this._r(a * (x - 1) + bb))}$`, `$${D(this._r(a * x + ym))}$`, `$${D(this._r(ym))}$`],
        'Trois étapes : calcul de $G(\\bar{x} ; \\bar{y})$, puis $b = \\bar{y} - a\\bar{x}$, puis remplacement de $x$ par le rang de l\'année visée.',
        `$\\bar{x} = 3$ et $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{5}$.`,
        `$\\bar{x} = 3$, $\\bar{y} = ${D(ym)}$. Ordonnée à l'origine : $b = ${D(ym)} - ${this.paren(D(a))} \\times 3 = ${D(bb)}$, d'où la droite $y = ${this._1T5_px([a, bb])}$. L'année ${yr} a pour rang $${x}$ : $y = ${D(a)} \\times ${x}${bb ? ` ${bb < 0 ? '-' : '+'} ${D(Math.abs(bb))}` : ''} = ${D(pr)}$. Prévision : environ $${D(pr)}$ ${C.u}, sous réserve que la tendance se maintienne.`
      );
    }
    if (fam === 1) {
      const P = this.randChoice([
        { s: 'les ventes annuelles de vélos électriques et de vélos classiques (en milliers) d\'une enseigne', A: 'vélos électriques vendus', B: 'vélos classiques vendus', a1: [3, 4, 5], b1: [10, 15, 20], a2: [-2, -1.5, -1], b2: [60, 70, 80], u: 'milliers' },
        { s: 'le nombre d\'abonnements à la fibre et à l\'ADSL (en milliers) d\'un opérateur régional', A: 'abonnements à la fibre', B: 'abonnements à l\'ADSL', a1: [12, 15, 18], b1: [20, 30, 40], a2: [-10, -8, -6], b2: [200, 220, 250], u: 'milliers' },
        { s: 'les entrées annuelles (en milliers) d\'un cinéma en ligne et d\'un cinéma de centre-ville', A: 'entrées du cinéma en ligne', B: 'entrées du cinéma de centre-ville', a1: [6, 8, 9], b1: [5, 10, 12], a2: [-3, -2.5, -2], b2: [80, 90, 95], u: 'milliers' }
      ]);
      const a1 = this.randChoice(P.a1); const b1 = this.randChoice(P.b1); const a2 = this.randChoice(P.a2); const b2 = this.randChoice(P.b2);
      const xc = this._r((b2 - b1) / (a1 - a2));
      const xr = Math.floor(xc) + 1;
      const yr = Y0 + xr - 1;
      return this._xa([String(yr), 'Saisir l\'année.'], T, 4, 'Comparer deux ajustements',
        'Comparer deux tendances modélisées par des ajustements affines',
        `On étudie ${P.s}. Avec $x$ le rang de l'année ($x = 1$ pour ${Y0}), les ajustements obtenus sont $y = ${this._1T5_px([a1, b1])}$ pour les ${P.A} et $y = ${this._1T5_px([a2, b2])}$ pour les ${P.B}. Selon ces modèles, quelle est la première année où le nombre d'${P.A} dépasse celui d'${P.B} ?`,
        `${yr}`,
        [`${yr - 1}`, `${yr + 1}`, `${xr}`, `${Y0 + Math.floor(xc)}` === `${yr}` ? `${yr + 2}` : `${Y0 + Math.floor(xc) - 1}`].filter((o) => o !== String(yr)),
        'On résout l\'inéquation « premier ajustement > second ajustement », on retient le plus petit rang entier solution, puis on le convertit en année.',
        `Résous $${this._1T5_px([a1, b1])} > ${this._1T5_px([a2, b2])}$.`,
        `$${this._1T5_px([a1, b1])} > ${this._1T5_px([a2, b2])} \\iff ${D(this._r(a1 - a2))}x > ${D(this._r(b2 - b1))} \\iff x > ${this.frac(Math.round((b2 - b1) * 10), Math.round((a1 - a2) * 10))}$, et $${this.frac(Math.round((b2 - b1) * 10), Math.round((a1 - a2) * 10))} \\approx ${D(Math.round(xc * 100) / 100)}$. Le plus petit rang entier est $x = ${xr}$, soit l'année ${yr} (${Y0} + ${xr} - 1). Ce résultat repose sur une extrapolation : il est d'autant moins fiable que l'année est lointaine.`
      );
    }
    let xs; let ys; let ym; let m; let p;
    for (let k = 0; k < 400; k++) {
      xs = [1, 2, 3, 4, 5]; ys = this._1T6_ys(xs, a, b, 0, Math.max(1, Math.abs(a)));
      ym = this._1T6_mean(ys); m = this._r((ym - ys[0]) / 2); p = this._r(ym - 3 * m);
      if (Math.abs(m * 10 - Math.round(m * 10)) < 1e-6 && Math.abs(ym * 10 - Math.round(ym * 10)) < 1e-6 && m !== 0) break;
      m = null;
    }
    if (m === null) return this.gen_1T6(4);
    const yr = Y0 + this.randInt(7, 10); const x = yr - Y0 + 1;
    const pr = this._r(m * x + p);
    return this._xa([this.decText(pr), this._VAL], T, 4, 'Ajustement au jugé et prévision',
      'Construire une droite d\'ajustement et l\'utiliser',
      `Le tableau donne ${C.s} de ${Y0} (rang $1$) à ${Y0 + 4} (rang $5$).${this._1T6_tab('Rang $x$', '$y$', xs, ys)}On trace la droite passant par le premier point $M_1(1 ; ${D(ys[0])})$ et par le point moyen $G$ du nuage. Selon ce modèle, quelle valeur peut-on prévoir pour ${yr} ?`,
      `$${D(pr)}$`,
      [`$${D(this._r(m * (x - 1) + p))}$`, `$${D(this._r(m * x + ys[0]))}$`, `$${D(this._r(a * x + b))}$`, `$${D(this._r(m * x))}$`],
      'Calcule $G$, puis le coefficient directeur de $(M_1G)$, puis l\'ordonnée à l\'origine ; remplace enfin $x$ par le rang de l\'année visée.',
      `$G(3 ; \\bar{y})$ avec $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{5}$.`,
      `$\\bar{y} = ${D(ym)}$, donc $G(3 ; ${D(ym)})$. Coefficient directeur : $m = \\frac{${D(ym)} - ${D(ys[0])}}{3 - 1} = ${D(m)}$ ; ordonnée à l'origine : $p = ${D(ym)} - ${this.paren(D(m))} \\times 3 = ${D(p)}$. La droite a pour équation $y = ${this._1T5_px([m, p])}$. Rang de ${yr} : $${x}$, donc $y = ${D(m)} \\times ${x}${p ? ` ${p < 0 ? '-' : '+'} ${D(Math.abs(p))}` : ''} = ${D(pr)}$.`
    );
  },
_g4r2(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; },
_g4Plot({ x0, x1, dx, y0, y1, dy, lx = 1, ly = 1, nx, ny, label }, draw) {
    const L = this._g4L();
    const r = (v) => Math.round(v * 100) / 100;
    const cols = Math.round((x1 - x0) / dx);
    const rows = Math.round((y1 - y0) / dy);
    const ux = Math.min(32, Math.floor(260 / cols));
    const uy = Math.min(26, Math.floor(210 / rows));
    const ml = 40; const mt = 28; const mb = 34; const mr = 22;
    const X = (x) => r(ml + ((x - x0) / dx) * ux);
    const Y = (y) => r(mt + ((y1 - y) / dy) * uy);
    const num = (v) => L._figNum(this._r(v)).replace('.', ',');
    let s = '';
    for (let i = 0; i <= cols; i++) s += L._figL(X(x0 + i * dx), Y(y0), X(x0 + i * dx), Y(y1), L._FIG_GRID);
    for (let j = 0; j <= rows; j++) s += L._figL(X(x0), Y(y0 + j * dy), X(x1), Y(y0 + j * dy), L._FIG_GRID);
    s += L._figL(X(x0), Y(y0), X(x1) + 12, Y(y0), L._FIG_INK, 1.5) + L._figTip(X(x1) + 14, Y(y0), 0);
    s += L._figL(X(x0), Y(y0), X(x0), Y(y1) - 12, L._FIG_INK, 1.5) + L._figTip(X(x0), Y(y1) - 14, -90);
    for (let i = 0; i <= cols; i += lx) s += L._figT(X(x0 + i * dx), Y(y0) + 13, num(x0 + i * dx), { size: 10 });
    for (let j = ly; j <= rows; j += ly) s += L._figT(X(x0) - 5, Y(y0 + j * dy) + 3.5, num(y0 + j * dy), { size: 10, anchor: 'end' });
    if (y0 !== 0 || x0 !== 0) s += L._figT(X(x0) - 5, Y(y0) + 3.5, num(y0), { size: 10, anchor: 'end' });
    s += L._figT(X(x1) + 14, Y(y0) + 27, nx, { size: 10, anchor: 'end', weight: 700 });
    s += L._figT(X(x0) + 6, Y(y1) - 16, ny, { size: 10, anchor: 'start', weight: 700 });
    s += draw(X, Y);
    return L._figWrap(ml + cols * ux + mr, mt + rows * uy + mb, s, label, 340);
  },
_g4Cross(X, Y, x, y, c = '#2563eb') {
    const L = this._g4L();
    return L._figL(X(x) - 4, Y(y) - 4, X(x) + 4, Y(y) + 4, c, 2) + L._figL(X(x) - 4, Y(y) + 4, X(x) + 4, Y(y) - 4, c, 2);
  },
_g4Dot(X, Y, x, y, c = '#2563eb', rad = 3.6) { return `<circle cx="${X(x)}" cy="${Y(y)}" r="${rad}" fill="${c}"/>`; },
_g4Pts(pts) { return pts.map(([x, y]) => `(${x} ; ${y})`).join(', '); },
_G4_NUA: [
    { gx: 'la durée de révision (en heures)', gy: 'la note obtenue (sur 20)', nx: 'Durée (h)', ny: 'Note', x: [0, 8, 1], y: [0, 20, 2], s: 1 },
    { gx: 'la température (en °C)', gy: 'le nombre de glaces vendues (en centaines)', nx: 'Température (°C)', ny: 'Glaces (centaines)', x: [14, 30, 2], y: [0, 40, 5], s: 1 },
    { gx: 'le rang de l\'année', gy: 'le nombre d\'abonnés (en milliers)', nx: 'Rang de l\'année', ny: 'Abonnés (milliers)', x: [0, 8, 1], y: [0, 60, 5], s: 1, ly: 2 },
    { gx: 'la surface du logement (en m²)', gy: 'le loyer (en centaines d\'euros)', nx: 'Surface (m²)', ny: 'Loyer (centaines d\'euros)', x: [20, 100, 10], y: [0, 12, 1], s: 1 },
    { gx: 'l\'âge de la voiture (en années)', gy: 'le prix de revente de la voiture (en milliers d\'euros)', nx: 'Âge (années)', ny: 'Prix (milliers d\'euros)', x: [0, 10, 1], y: [0, 20, 2], s: -1 },
    { gx: 'la température extérieure (en °C)', gy: 'la consommation de chauffage (en kWh par jour)', nx: 'Température (°C)', ny: 'Consommation (kWh)', x: [0, 16, 2], y: [0, 60, 5], s: -1, ly: 2 }
  ],
_g4Cloud(C, n) {
    const [x0, x1, dx] = C.x; const [y0, y1, dy] = C.y;
    const cols = Math.round((x1 - x0) / dx); const rows = Math.round((y1 - y0) / dy);
    for (let t = 0; t < 500; t++) {
      const i1 = this.randInt(1, 2); const i2 = cols - this.randInt(1, 2);
      let j1 = this.randInt(1, Math.floor(rows / 3)); let j2 = rows - this.randInt(1, Math.floor(rows / 3));
      if (C.s < 0) [j1, j2] = [j2, j1];
      const xa = x0 + i1 * dx; const ya = y0 + j1 * dy; const xb = x0 + i2 * dx; const yb = y0 + j2 * dy;
      const m = this._r((yb - ya) / (xb - xa)); const p = this._r(ya - m * xa);
      if (!this._g4r2(m) || !this._g4r2(p)) continue;
      const free = []; for (let i = 1; i <= cols - 1; i++) if (i !== i1 && i !== i2) free.push(i);
      const is = this.pickDistinct(free, Math.min(n, free.length)).sort((u, v) => u - v);
      let off = 0;
      const pts = is.map((i) => {
        const x = x0 + i * dx;
        const e = this.randChoice([-1, 0, 0, 1]);
        if (e) off++;
        const j = Math.max(1, Math.min(rows, Math.round((m * x + p - y0) / dy) + e));
        return [x, y0 + j * dy];
      });
      if (off < 2) continue;
      return { pts, P: [xa, ya], Q: [xb, yb], m, p, cols, rows };
    }
    return null;
  },
_g4CloudFig(C, cl, withLine) {
    const [x0, x1, dx] = C.x; const [y0, y1, dy] = C.y;
    const r = (v) => Math.round(v * 100) / 100;
    const label = `Nuage de points. Axe des abscisses (${C.nx}) gradué de ${dx} en ${dx} à partir de ${x0} ; axe des ordonnées (${C.ny}) gradué de ${dy} en ${dy} à partir de ${y0}. Points du nuage : ${this._g4Pts(cl.pts)}`
      + (withLine ? `. Droite d'ajustement en pointillés passant par les points P (${cl.P[0]} ; ${cl.P[1]}) et Q (${cl.Q[0]} ; ${cl.Q[1]})` : '') + '.';
    return this._g4Plot({ x0, x1, dx, y0, y1, dy, ly: C.ly || 1, nx: C.nx, ny: C.ny, label }, (X, Y) => {
      let s = '';
      if (withLine) {
        const { m, p } = cl;
        const ua = (y0 - p) / m; const ub = (y1 - p) / m;
        const u1 = Math.max(x0, Math.min(ua, ub)); const u2 = Math.min(x1, Math.max(ua, ub));
        s += `<line x1="${r(X(u1))}" y1="${r(Y(m * u1 + p))}" x2="${r(X(u2))}" y2="${r(Y(m * u2 + p))}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>`;
      }
      s += cl.pts.map(([x, y]) => this._g4Cross(X, Y, x, y)).join('');
      if (withLine) {
        const L = this._g4L();
        [[cl.P, 'P'], [cl.Q, 'Q']].forEach(([[x, y], nm]) => {
          s += this._g4Dot(X, Y, x, y, L._FIG_INK, 3.4) + L._figT(X(x) + 7, Y(y) - 7, nm, { size: 13, weight: 700, anchor: 'start' });
        });
      }
      return s;
    });
  },
_g4Intro(C) { return `Le nuage de points ci-dessous représente une série statistique à deux variables : en abscisse ${C.gx}, en ordonnée ${C.gy}.`; },
_g4NuaG(ch, tier) {
    const C = this.randChoice(this._G4_NUA);
    const n = this.randChoice([4, 5]);
    const cl = this._g4Cloud(C, n);
    if (!cl) return null;
    const xs = cl.pts.map((q) => q[0]); const ys = cl.pts.map((q) => q[1]);
    const sx = xs.reduce((s, v) => s + v, 0); const sy = ys.reduce((s, v) => s + v, 0);
    const xm = this._r(sx / n); const ym = this._r(sy / n);
    const D = (v) => this.dec(v, 4);
    const G = (u, w) => `$G(${D(u)} ; ${D(w)})$`;
    const med = (v) => { const w = v.slice().sort((p, q) => p - q); return n === 5 ? w[2] : this._r((w[1] + w[2]) / 2); };
    const ans = G(xm, ym);
    return this._xa([`(${this.decText(xm)};${this.decText(ym)})`, 'Saisir les coordonnées sous la forme (x ; y), par exemple (4;12,5).'], ch, tier, 'Point moyen lu sur un nuage',
      'Lire les coordonnées des points d\'un nuage et calculer le point moyen',
      `${this._g4Intro(C)}\n${this._g4CloudFig(C, cl, false)}Lire les coordonnées des $${n}$ points du nuage, puis calculer les coordonnées du point moyen $G$.`,
      ans,
      this._g4d(ans, [G(ym, xm), G(med(xs), med(ys)), G(this._r(xm + C.x[2]), ym), G(xm, this._r(ym + C.y[2])), G(this._r(sx / (n - 1)), this._r(sy / (n - 1)))]),
      'Le point moyen $G(\\bar{x} ; \\bar{y})$ a pour abscisse la moyenne des abscisses des points du nuage et pour ordonnée la moyenne de leurs ordonnées.',
      `Lis les points un par un, en t'aidant des graduations (de $${C.x[2]}$ en $${C.x[2]}$ sur l'axe des abscisses, de $${C.y[2]}$ en $${C.y[2]}$ sur l'axe des ordonnées).`,
      `On lit les points ${cl.pts.map(([x, y]) => `$(${x} ; ${y})$`).join(', ')}. Donc $\\bar{x} = \\frac{${xs.join(' + ')}}{${n}} = \\frac{${sx}}{${n}} = ${D(xm)}$ et $\\bar{y} = \\frac{${ys.join(' + ')}}{${n}} = \\frac{${sy}}{${n}} = ${D(ym)}$. Le point moyen est ${ans}.`
    );
  },
_g4AjEst(ch, tier) {
    const C = this.randChoice(this._G4_NUA);
    const cl = this._g4Cloud(C, this.randInt(6, 7));
    if (!cl) return null;
    const [x0, , dx] = C.x; const [y0, , dy] = C.y;
    const { m, p, P, Q } = cl;
    const cand = [];
    for (let i = 0; i <= cl.cols; i++) {
      const x = x0 + i * dx; const y = this._r(m * x + p); const j = (y - y0) / dy;
      if (x !== P[0] && x !== Q[0] && Math.abs(j - Math.round(j)) < 1e-9 && j >= 0 && j <= cl.rows) cand.push([x, y]);
    }
    if (!cand.length) return this._g4AjEst(ch, tier);
    const [xs, ys] = this.randChoice(cand);
    const askY = Math.random() < 0.6;
    const D = (v) => this.dec(v, 4);
    const v = askY ? ys : xs;
    const step = askY ? dy : dx;
    const near = cl.pts.reduce((b, q) => (Math.abs((askY ? q[0] - xs : q[1] - ys)) < Math.abs((askY ? b[0] - xs : b[1] - ys)) ? q : b), cl.pts[0]);
    const ans = `$${D(v)}$`;
    const what = askY ? `la valeur de $y$ associée à $x = ${xs}$` : `la valeur de $x$ pour laquelle on peut prévoir $y = ${ys}$`;
    return this._xa([this.decText(v), this._VAL], ch, tier, 'Estimation lue sur une droite d\'ajustement',
      'Utiliser une droite d\'ajustement pour estimer une valeur par lecture graphique',
      `${this._g4Intro(C)} On a tracé une droite d'ajustement $D$ (en pointillés), qui passe par les points $P$ et $Q$.\n${this._g4CloudFig(C, cl, true)}À l'aide de la droite $D$, estimer graphiquement ${what}.`,
      ans,
      this._g4d(ans, [askY ? near[1] : near[0], this._r(v + step), this._r(v - step), askY ? xs : ys, this._r(v + 2 * step)].map((w) => `$${D(w)}$`)),
      'On utilise la droite d\'ajustement et non les points du nuage : on lit sur la droite le point d\'abscisse (ou d\'ordonnée) donnée.',
      askY ? `Place-toi en $x = ${xs}$ sur l'axe des abscisses, monte jusqu'à la droite $D$, puis lis l'ordonnée.` : `Place-toi en $y = ${ys}$ sur l'axe des ordonnées, va horizontalement jusqu'à la droite $D$, puis lis l'abscisse.`,
      `La droite $D$ passe par le point de coordonnées $(${xs} ; ${ys})$, qui est un nœud du quadrillage. ${askY ? `Pour $x = ${xs}$, on estime donc $y = ${ys}$.` : `Pour $y = ${ys}$, on estime donc $x = ${xs}$.`} On peut le vérifier avec l'équation de $D$ : $y = ${this._1T5_px([m, p])}$ donne $${D(m)} \\times ${D(xs)}${p ? ` ${p < 0 ? '-' : '+'} ${D(Math.abs(p))}` : ''} = ${D(ys)}$.`
    );
  },
_g4AjEq(ch, tier) {
    const C = this.randChoice(this._G4_NUA);
    const cl = this._g4Cloud(C, this.randInt(6, 7));
    if (!cl) return null;
    const { m, p, P, Q } = cl;
    const D = (v) => this.dec(v, 4);
    const px = (u, w) => this._1T5_px([u, w]);
    const eq = (u, w) => `$y = ${px(u, w)}$`;
    const alt = [];
    const inv = this._r((Q[0] - P[0]) / (Q[1] - P[1]));
    if (this._g4r2(inv)) alt.push(eq(inv, this._r(P[1] - inv * P[0])));
    return this._xa([`y=${px(m, p).replace(/\{,\}/g, ',').replace(/\s+/g, '')}`, this._XDROITE, null, 'equationDroite'], ch, tier, 'Équation d\'une droite d\'ajustement tracée',
      'Déterminer l\'équation réduite d\'une droite d\'ajustement à partir de deux de ses points',
      `${this._g4Intro(C)} On a tracé une droite d'ajustement $D$ (en pointillés), qui passe par les points $P$ et $Q$.\n${this._g4CloudFig(C, cl, true)}Lire les coordonnées de $P$ et de $Q$, puis déterminer l'équation réduite de la droite $D$.`,
      eq(m, p),
      this._g4d(eq(m, p), [...alt, eq(m, P[1]), eq(-m, p), eq(m, this._r(p + C.y[2])), eq(this._r(m * 2), p)]),
      'Le coefficient directeur d\'une droite passant par $P$ et $Q$ est $m = \\frac{y_Q - y_P}{x_Q - x_P}$ ; on trouve ensuite $p$ en écrivant que $P$ est sur la droite.',
      'Lis les coordonnées de $P$ et de $Q$ en t\'aidant des graduations des deux axes.',
      `On lit $P(${P[0]} ; ${P[1]})$ et $Q(${Q[0]} ; ${Q[1]})$. Donc $m = \\frac{${Q[1]} - ${P[1]}}{${Q[0]} - ${P[0]}} = \\frac{${Q[1] - P[1]}}{${Q[0] - P[0]}} = ${D(m)}$. Comme $P$ est sur $D$ : $${P[1]} = ${D(m)} \\times ${P[0]} + p$, d'où $p = ${P[1]} - ${this._g4p(this._r(m * P[0]))} = ${D(p)}$. Donc $D$ : ${eq(m, p)}.`
    );
  }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1T6': { 1: ['_g4NuaG'], 2: ['_g4AjEst'], 3: ['_g4AjEq'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T6() {
      const a = rnd(2, 6), X = rnd(3, 9), b = rnd(2, 30), Y = a * X + b;
      return {
        type: 'relations', sujet: 'droite passant par le point moyen', intro: `Une droite d'ajustement de coefficient directeur $${a}$ passe par le point moyen $G(${X} ; ${Y})$ d'un nuage. ${nom()} cherche son équation $y = ${a}x + b$.`, fausse: 2, v: { b },
        lignes: [{ t: `$G$ est sur la droite : $${Y} = ${a} \\times ${X} + b$.`, c: `${Y} = ${a}*${X}+b` }, `$b = ${Y} + ${a * X}$`, `$b = ${Y + a * X}$`],
        pourquoi: `$${a * X}$ est ajouté à $b$ : pour isoler $b$, on le **soustrait** aux deux membres.`,
        correction: `$b = ${Y} - ${a * X} = ${b}$ : la droite a pour équation $y = ${a}x + ${b}$.`,
        demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
        indice: 'Remplace $b$ par le résultat final dans la première ligne.', indice2: 'L\'ordonnée à l\'origine est la valeur de $y$ quand $x = 0$ : est-elle plus grande ou plus petite que celle de $G$ ?'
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
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const poly = (...c) => G.formatPoly(c);
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const MAYER = [
    { x: 'le rang de l\'année', y: 'le nombre d\'adhérents d\'un club, en dizaines', a: [1.5, 2, 3], b: [12, 30] },
    { x: 'le rang du jour', y: 'le nombre de glaces vendues, en dizaines', a: [2, 2.5, 3, 4], b: [5, 20] },
    { x: 'le rang du mois', y: 'la production d\'un atelier, en tonnes', a: [1.5, 2, 2.5, 4], b: [15, 40] },
    { x: 'le prix de vente d\'un article, en euros', y: 'la demande, en centaines d\'articles', a: [-1.5, -2, -3], b: [40, 60] },
    { x: 'le rang du trimestre', y: 'le stock d\'un magasin, en centaines de pièces', a: [-1.5, -2, -2.5], b: [35, 60] }
  ];
const mayer = () => {
    const c = pick(MAYER), m = pick([3, 4]), a = pick(c.a), b = rnd(...c.b), xs = suite(2 * m, (i) => i + 1);
    const ecarts = () => pick(m === 3 ? [[1, -1, 0], [-1, 1, 0], [0, 1, -1], [1, 0, -1], [-1, 2, -1], [1, -2, 1]] : [[1, -1, 0, 0], [-1, 1, 1, -1], [1, 0, -2, 1], [0, 1, -1, 0], [1, -1, -1, 1], [-1, 2, 0, -1]]);
    const e = [...ecarts(), ...ecarts()], ys = xs.map((x, i) => a * x + b + e[i]);
    const moitie = (t, k) => t.slice(k * m, k * m + m), P = [0, 1].map((k) => [total(moitie(xs, k)) / m, total(moitie(ys, k)) / m]), mots = { 3: 'trois', 4: 'quatre' }[m];
    const table = `\n\n| $x$ | ${xs.map((x) => `$${x}$`).join(' | ')} |\n|:---:|${':---:|'.repeat(2 * m)}\n| $y$ | ${ys.map((y) => `$${nb(y)}$`).join(' | ')} |\n\n`;
    const calc = (k) => `$\\dfrac{${somme(moitie(xs, k))}}{${m}} = ${nb(P[k][0])}$ et $\\dfrac{${somme(moitie(ys, k))}}{${m}} = ${nb(P[k][1])}$, donc $G_${k + 1}(${nb(P[k][0])} ; ${nb(P[k][1])})$`;
    return {
      m, a, b, P, mots, calc,
      intro: `On relève $x$, ${c.x}, et $y$, ${c.y} :${table}On partage le nuage en deux moitiés : les ${mots} premiers points, de point moyen $G_1$, et les ${mots} derniers, de point moyen $G_2$. La droite $(G_1G_2)$ est la **droite de Mayer**.`,
      equation: `Premier demi-nuage : ${calc(0)}.\n\nSecond demi-nuage : ${calc(1)}.\n\nCoefficient directeur : $a = \\dfrac{${nb(P[1][1])} - ${ent(P[0][1])}}{${nb(P[1][0])} - ${ent(P[0][0])}} = ${nb(a)}$.\n\nLa droite passe par $G_1$ : $${nb(P[0][1])} = ${nb(a)} \\times ${ent(P[0][0])} + b$, donc $b = ${nb(b)}$.\n\nLa droite de Mayer a pour équation $y = ${poly(a, b)}$.`
    };
  };
const mayerPoints = () => {
    const d = mayer(), k = rnd(0, 1), quels = k ? 'derniers' : 'premiers';
    return exo({
      title: 'Droite de Mayer : point moyen d\'un demi-nuage', skill: 'Calculer les points moyens des deux moitiés d\'un nuage',
      statement: `${d.intro}\n\nQuelles sont les coordonnées de $G_${k + 1}$ ?${COUPLE}`, answer: `(${txt(d.P[k][0])} ; ${txt(d.P[k][1])})`,
      hint1: `Le point $G_${k + 1}$ se calcule avec les ${d.mots} ${quels} points seulement.`, hint2: 'L\'abscisse du point moyen est la moyenne des $x$, son ordonnée est la moyenne des $y$.',
      solution: `On garde les ${d.mots} ${quels} points : ${d.calc(k)}.`
    });
  };
const mayerEquation = () => {
    const d = mayer();
    return exo({
      title: 'Équation de la droite de Mayer', skill: 'Déterminer la droite passant par les points moyens de deux demi-nuages', answerType: 'equationDroite',
      statement: `${d.intro}\n\nDéterminer l'équation réduite de cette droite.\n\n*Écrire l'équation sous la forme y = ax + b.*`, answer: `y=${poly(d.a, d.b).replace('.', ',')}`,
      hint1: 'Calcule d\'abord les coordonnées de $G_1$ et de $G_2$, une moitié du tableau à la fois.', hint2: 'Le coefficient directeur est la différence des ordonnées de $G_2$ et $G_1$, divisée par la différence de leurs abscisses.',
      solution: d.equation
    });
  };
const mayerEstimation = () => {
    const d = mayer(), x = 2 * d.m + rnd(1, 4), y = d.a * x + d.b;
    return exo({
      title: 'Estimer une valeur avec la droite de Mayer', skill: 'Utiliser la droite de Mayer pour faire une prévision',
      statement: `${d.intro}\n\nÀ l'aide de cette droite, estimer $y$ pour $x = ${x}$.`, answer: txt(y),
      hint1: 'Il faut d\'abord l\'équation de la droite $(G_1G_2)$ : calcule les deux points moyens.', hint2: `Remplace ensuite $x$ par $${x}$ dans l'équation.`,
      solution: `${d.equation}\n\nPour $x = ${x}$ : $${nb(d.a)} \\times ${x} ${sg(d.b)} = ${nb(y)}$. On estime donc $y$ à $${nb(y)}$. C'est une extrapolation : les données s'arrêtent à $x = ${2 * d.m}$.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1T6(tier) {
      const ecart = () => {
        const a = pick([1.5, 2, 2.5, 3, -1.5, -2]), b = rnd(20, 40), x = rnd(2, 9), e = rnd(-4, 4, [0]), y = a * x + b + e;
        return exo({
          title: 'Écart entre un point et une droite d\'ajustement', skill: 'Calculer un écart à une droite d\'ajustement',
          statement: `Un nuage de points est ajusté par la droite d'équation $y = ${poly(a, b)}$. Le point $M(${x} ; ${nb(y)})$ appartient au nuage.\n\nCalculer l'écart au point $M$ : ordonnée du point moins valeur donnée par la droite.`, answer: txt(e),
          hint1: `Quelle valeur la droite donne-t-elle pour $x = ${x}$ ?`, hint2: 'L\'écart peut être négatif : il l\'est quand le point est au-dessous de la droite.',
          solution: `Pour $x = ${x}$, la droite donne $${nb(a)} \\times ${x} + ${b} = ${nb(a * x + b)}$.\n\nL'écart est $${nb(y)} - ${ent(a * x + b)} = ${e}$. Le point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite.`
        });
      };
      const carres = () => {
        const xs = [1, 2, 3, 4], nuage = (a, b) => xs.map((x) => a * x + b + pick([-2, -1, -1, 0, 0, 1, 1, 2]));
        const S = (ys, a, b) => { const v = xs.map((x) => a * x + b), e = ys.map((y, i) => y - v[i]); return { v, e, s: total(e.map((t) => t * t)) }; };
        const detail = (ys, r, nom) => `La droite ${nom ? `$${nom}$ ` : ''}donne ${ligne(r.v)}. Les écarts sont ${ys.map((y, i) => `$${y} - ${ent(r.v[i])} = ${r.e[i]}$`).join(', ')}.\n\nLa somme des carrés des écarts est $${r.e.map((t) => `${ent(t)}^2`).join(' + ')} = ${r.s}$`;
        const montre = (ys) => xs.map((x, i) => `$(${x} ; ${ys[i]})$`).join(', ').replace(/, ([^,]*)$/, ' et $1');
        return { nuage, S, detail, montre };
      };
      const sommeCarres = () => {
        const { nuage, S, detail, montre } = carres(), a = pick([1, 2, 3, -1, -2]), b = rnd(8, 15); let ys, r;
        do { ys = nuage(a, b); r = S(ys, a, b); } while (r.s < 2);
        return exo({
          title: 'Somme des carrés des écarts', skill: 'Appliquer le principe des moindres carrés',
          statement: `Un nuage est formé des points ${montre(ys)}. On l'ajuste par la droite d'équation $y = ${poly(a, b)}$.\n\nCalculer la somme des carrés des écarts entre les ordonnées des points et les valeurs données par la droite.`, answer: String(r.s),
          hint1: 'Pour chaque point, calcule l\'ordonnée observée moins la valeur donnée par la droite.', hint2: 'Élève chaque écart au carré avant d\'additionner : un carré n\'est jamais négatif.', solution: `${detail(ys, r)}.`
        });
      };
      const comparer = () => {
        const { nuage, S, detail, montre } = carres(); let a, b, a2, b2, ys, r1, r2;
        do { a = pick([1, 2, 3, -1, -2]); b = rnd(8, 14); ys = nuage(a, b); a2 = a + pick([-1, 1]); b2 = b + rnd(-3, 3); r1 = S(ys, a, b); r2 = S(ys, a2, b2); } while (r1.s === r2.s || r1.s < 1 || r2.s < 1 || r2.s > 40 || !a2);
        if (Math.random() < 0.5) [a, b, r1, a2, b2, r2] = [a2, b2, r2, a, b, r1];
        const un = r1.s < r2.s, m = un ? 'd_1' : 'd_2', p = un ? 'd_2' : 'd_1';
        return qcm({
          title: 'Comparer deux droites par les moindres carrés', skill: 'Appliquer le principe des moindres carrés',
          statement: `Un nuage est formé des points ${montre(ys)}. On hésite entre deux droites d'ajustement : $d_1$ d'équation $y = ${poly(a, b)}$ et $d_2$ d'équation $y = ${poly(a2, b2)}$. On note $S_1$ et $S_2$ les sommes des carrés des écarts correspondantes.\n\nLaquelle des deux droites ajuste le mieux le nuage, d'après le principe des moindres carrés ?`,
          options: [`$${m}$, car $S_1 = ${r1.s}$ et $S_2 = ${r2.s}$`, `$${p}$, car $S_1 = ${r1.s}$ et $S_2 = ${r2.s}$`, `$${p}$, car $S_1 = ${r2.s}$ et $S_2 = ${r1.s}$`, `$${m}$, car $S_1 = ${r1.s + 2}$ et $S_2 = ${r2.s + 3}$`],
          hint1: 'Pour chaque droite, calcule les quatre écarts, puis la somme de leurs carrés.', hint2: 'La meilleure droite est celle pour laquelle cette somme est la plus petite.',
          solution: `${detail(ys, r1, 'd_1')} : $S_1 = ${r1.s}$.\n\n${detail(ys, r2, 'd_2')} : $S_2 = ${r2.s}$.\n\nComme $${Math.min(r1.s, r2.s)} < ${Math.max(r1.s, r2.s)}$, la droite $${m}$ ajuste mieux le nuage que la droite $${p}$.`
        });
      };
      return tire(tier, { 1: [ecart], 2: [mayerPoints, sommeCarres], 3: [mayerEquation, sommeCarres], 4: [mayerEstimation, comparer] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T6"] = "24f018";
