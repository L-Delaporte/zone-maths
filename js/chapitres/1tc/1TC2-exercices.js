// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_PC: 'Saisir le pourcentage sans le symbole % (par exemple 12,5).',
_1TC2_TAB: [
    { pop: 'salariés d\'une entreprise', u: 'salariés', one: 'un salarié', rows: ['Cadres', 'Non-cadres'], cols: ['Télétravail', 'Pas de télétravail'], r: ['cadres', 'non-cadres'], c: ['salariés en télétravail', 'salariés sans télétravail'] },
    { pop: 'clients d\'une agence de voyages', u: 'clients', one: 'un client', rows: ['Moins de 40 ans', '40 ans ou plus'], cols: ['Réservation en ligne', 'Réservation en agence'], r: ['clients de moins de 40 ans', 'clients de 40 ans ou plus'], c: ['clients ayant réservé en ligne', 'clients ayant réservé en agence'] },
    { pop: 'élèves de Première d\'un lycée', u: 'élèves', one: 'un élève', rows: ['Demi-pensionnaires', 'Externes'], cols: ['Transport scolaire', 'Autre moyen'], r: ['demi-pensionnaires', 'externes'], c: ['élèves venant en transport scolaire', 'élèves venant par un autre moyen'] },
    { pop: 'habitants d\'une commune interrogés lors d\'une enquête', u: 'habitants interrogés', one: 'un habitant', rows: ['Moins de 30 ans', '30 ans ou plus'], cols: ['Pratique un sport', 'Ne pratique pas de sport'], r: ['habitants de moins de 30 ans', 'habitants de 30 ans ou plus'], c: ['sportifs', 'non-sportifs'] },
    { pop: 'adhérents d\'une médiathèque', u: 'adhérents', one: 'un adhérent', rows: ['Moins de 18 ans', '18 ans ou plus'], cols: ['Emprunte des BD', 'N\'emprunte pas de BD'], r: ['adhérents de moins de 18 ans', 'adhérents de 18 ans ou plus'], c: ['emprunteurs de BD', 'adhérents qui n\'empruntent pas de BD'] }
  ],
_1TC2_SER: [
    { s: 'le nombre d\'abonnés (en milliers) d\'un service de vélos en libre-service', g: 'le nombre d\'abonnés', unit: 'milliers d\'abonnés', a: [1.5, 2, 2.5, 3, 3.5, 4], b: [18, 20, 24, 25, 30] },
    { s: 'la production d\'électricité photovoltaïque d\'une région (en GWh)', g: 'la production', fem: true, unit: 'GWh', a: [4, 5, 6, 7.5, 8], b: [60, 75, 80, 90] },
    { s: 'le nombre de visiteurs (en milliers) d\'un parc naturel', g: 'le nombre de visiteurs', unit: 'milliers de visiteurs', a: [1.2, 1.5, 2.5, 3], b: [40, 45, 50, 56] },
    { s: 'la consommation d\'eau (en milliers de mètres cubes) d\'une commune', g: 'la consommation d\'eau', fem: true, unit: 'milliers de mètres cubes', a: [-2.5, -3, -3.5, -4, -1.5], b: [180, 200, 210, 240] },
    { s: 'le nombre de lettres (en milliers par jour) traitées par un centre de tri', g: 'le nombre de lettres traitées', unit: 'milliers de lettres par jour', a: [-0.6, -0.8, -1.2, -1.5], b: [20, 24, 25, 30] }
  ],
_1TC2_NUA: [
    { x: 'Durée de révision (en h)', y: 'Note obtenue (sur 20)', a: 1.5, b: 5, xs: [1, 8] },
    { x: 'Température moyenne (en °C)', y: 'Glaces vendues (en centaines)', a: 2, b: 4, xs: [14, 30] },
    { x: 'Âge d\'un arbre (en années)', y: 'Hauteur (en m)', a: 0.5, b: 1, xs: [4, 20] },
    { x: 'Surface d\'un logement (en m²)', y: 'Loyer (en centaines d\'euros)', a: 0.1, b: 2, xs: [20, 90], step: 5 }
  ],
_1TC2_mk() {
    for (let k = 0; k < 500; k++) {
      const N = this.randChoice([200, 250, 400, 500, 800, 1000]);
      const n1 = N * this.randChoice([30, 40, 45, 55, 60, 70]) / 100;
      const n2 = N - n1;
      const f1 = this.randInt(2, 18) * 5; const f2 = this.randInt(2, 18) * 5;
      const a = n1 * f1 / 100; const c = n2 * f2 / 100;
      if (!Number.isInteger(n1) || !Number.isInteger(a) || !Number.isInteger(c) || f1 === f2) continue;
      return { N, n1, n2, a, b: n1 - a, c, d: n2 - c, k1: a + c, k2: N - a - c, f1, f2 };
    }
    return { N: 200, n1: 80, n2: 120, a: 20, b: 60, c: 60, d: 60, k1: 80, k2: 120, f1: 25, f2: 50 };
  },
_1TC2_ok(x, y) { const v = 1000 * x / y; return Math.abs(v - Math.round(v)) < 1e-9; },
_1TC2_tab(C, t) {
    const I = (x) => `$${this._int(x)}$`;
    return this._xtab(['', C.cols[0], C.cols[1], 'Total'], [
      [C.rows[0], I(t.a), I(t.b), I(t.n1)],
      [C.rows[1], I(t.c), I(t.d), I(t.n2)],
      ['Total', I(t.k1), I(t.k2), I(t.N)]
    ]);
  },
_1TC2_eq(a, b) {
    const ax = a === 1 ? 'x' : a === -1 ? '-x' : `${this.dec(a, 2)}x`;
    return `y = ${ax} ${b < 0 ? '-' : '+'} ${this.dec(Math.abs(b), 2)}`;
  },
_1TC2_serie(C) {
    const a0 = this.randChoice(C.a); const b0 = this.randChoice(C.b);
    const amp = Math.max(0.3, Math.abs(a0) * 0.35);
    const ys = [0, 1, 2, 3, 4].map((x) => this._r(Math.round((a0 * x + b0 + (Math.random() * 2 - 1) * amp) * 10) / 10));
    const S = ys.reduce((s, y) => s + y, 0);
    const ym = this._r(S / 5);
    const a = this._r(ys.reduce((s, y, x) => s + (x - 2) * y, 0) / 10);
    const b = this._r(ym - 2 * a);
    return { ys, S: this._r(S), ym, a, b };
  },
gen_1TC2(tier) {
    const g4 = this._g4X('1TC2', tier, [4, 4, 3, 3][tier - 1]);
    if (g4) return g4;
    const T = '1TC2';
    const I = (x) => this._int(x);
    const D = (x, k = 4) => this.dec(x, k);
    const P = (x) => this._pct(x, 2);
    const pc = (x, y) => this._r(100 * x / y);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0 || fam === 1) {
        const C = this.randChoice(this._1TC2_TAB);
        const t = this._1TC2_mk();
        const tab = this._1TC2_tab(C, t);
        if (fam === 0) {
          const i = this.randInt(0, 1); const j = this.randInt(0, 1);
          const nij = [[t.a, t.b], [t.c, t.d]][i][j]; const ni = [t.n1, t.n2][i]; const kj = [t.k1, t.k2][j];
          const r = pc(nij, ni);
          return this._xa([this.decText(r), this._PC], T, 1, 'Fréquence conditionnelle',
            'Calculer une fréquence conditionnelle dans un tableau croisé',
            `Le tableau croisé ci-dessous répartit les ${C.pop}.${tab}Quelle est la fréquence des ${C.c[j]} parmi les ${C.r[i]} ?`,
            `$${P(r)}$`,
            [`$${P(pc(nij, t.N))}$`, `$${P(pc(nij, kj))}$`, `$${P(pc(ni, t.N))}$`],
            '« Parmi les … » désigne la population de référence : on divise l\'effectif de la case par l\'effectif total de cette population (et non par l\'effectif total du tableau).',
            `La population de référence est celle des ${C.r[i]} : son effectif est $${I(ni)}$.`,
            `Parmi les $${I(ni)}$ ${C.r[i]}, $${I(nij)}$ sont des ${C.c[j]} : $f = \\frac{${nij}}{${ni}} = ${D(r / 100)}$, soit $${P(r)}$.`
          );
        }
        const j = this.randInt(0, 1);
        const kj = [t.k1, t.k2][j]; const n1j = [t.a, t.b][j];
        const r = pc(kj, t.N);
        return this._xa([this.decText(r), this._PC], T, 1, 'Fréquence marginale',
          'Calculer une fréquence marginale',
          `Le tableau croisé ci-dessous répartit les ${C.pop}.${tab}Quelle est la fréquence des ${C.c[j]} dans l'ensemble des ${C.u} ?`,
          `$${P(r)}$`,
          [`$${P(pc(n1j, t.N))}$`, `$${P(pc(n1j, kj))}$`, `$${P(100 - r)}$`],
          'Une fréquence marginale se lit dans la ligne ou la colonne « Total » : effectif marginal divisé par l\'effectif total.',
          `L'effectif marginal des ${C.c[j]} est $${I(kj)}$ ; l'effectif total est $${I(t.N)}$.`,
          `$f = \\frac{${kj}}{${t.N}} = ${D(r / 100)}$, soit $${P(r)}$ des ${C.u}.`
        );
      }
      if (fam === 2) {
        const C = this.randChoice(this._1TC2_NUA);
        const n = this.randChoice([4, 5]);
        const st = C.step || 1;
        const xs = [];
        while (xs.length < n) { const x = C.xs[0] + st * this.randInt(0, (C.xs[1] - C.xs[0]) / st); if (!xs.includes(x)) xs.push(x); }
        xs.sort((p, q) => p - q);
        const ys = xs.map((x) => Math.max(1, Math.round(C.a * x + C.b + this.randInt(-2, 2))));
        const sx = xs.reduce((s, x) => s + x, 0); const sy = ys.reduce((s, y) => s + y, 0);
        const gx = this._r(sx / n); const gy = this._r(sy / n);
        const med = [...ys].sort((p, q) => p - q);
        const my = n % 2 ? med[(n - 1) / 2] : this._r((med[n / 2 - 1] + med[n / 2]) / 2);
        const tab = this._xtab([C.x, ...xs.map((x) => `$${x}$`)], [[C.y, ...ys.map((y) => `$${y}$`)]]);
        return this._xa([`(${this.decText(gx)};${this.decText(gy)})`, 'Saisir les coordonnées sous la forme (x ; y), par exemple (12;7,5).'], T, 1, 'Point moyen d\'un nuage',
          'Calculer les coordonnées du point moyen',
          `On considère la série statistique à deux variables suivante.${tab}Déterminer les coordonnées du point moyen $G$ du nuage de points associé.`,
          `$G(${D(gx)} ; ${D(gy)})$`,
          [`$G(${sx} ; ${sy})$`, `$G(${D(gy)} ; ${D(gx)})$`, `$G(${D(gx)} ; ${D(my)})$`],
          'Le point moyen a pour abscisse la moyenne des $x_i$ et pour ordonnée la moyenne des $y_i$.',
          `La somme des $x_i$ vaut $${sx}$ et celle des $y_i$ vaut $${sy}$ ; il y a $${n}$ points.`,
          `$\\bar{x} = \\frac{${sx}}{${n}} = ${D(gx)}$ et $\\bar{y} = \\frac{${sy}}{${n}} = ${D(gy)}$, donc $G(${D(gx)} ; ${D(gy)})$.`
        );
      }
      const C = this.randChoice(this._1TC2_SER);
      const Y0 = this.randChoice([2014, 2015, 2016, 2017]);
      const Y1 = Y0 + this.randInt(6, 8);
      const inside = Math.random() < 0.5;
      const Z = inside ? this.randInt(Y0 + 1, Y1 - 1) : Y1 + this.randInt(2, 8);
      const good = inside ? `Une interpolation, car ${Z} est compris entre ${Y0} et ${Y1}.` : `Une extrapolation, car ${Z} est en dehors de la période allant de ${Y0} à ${Y1}.`;
      return this._xa('keep', T, 1, 'Interpolation ou extrapolation ?',
        'Distinguer interpolation et extrapolation',
        `On dispose de relevés annuels portant sur ${C.s}, de ${Y0} à ${Y1}. On utilise une droite d'ajustement de ce nuage pour estimer ${C.g} en ${Z}. Quelle est la bonne description de cette estimation ?`,
        good,
        [inside ? `Une extrapolation, car ${Z} est compris entre ${Y0} et ${Y1}.` : `Une interpolation, car ${Z} est en dehors de la période allant de ${Y0} à ${Y1}.`,
          inside ? `Une extrapolation, car ${Z} est en dehors de la période allant de ${Y0} à ${Y1}.` : `Une interpolation, car ${Z} est compris entre ${Y0} et ${Y1}.`,
          'Ni l\'une ni l\'autre : une droite d\'ajustement ne permet aucune estimation.'],
        'On parle d\'interpolation lorsque la valeur visée est à l\'intérieur de la plage des données, d\'extrapolation lorsqu\'elle est à l\'extérieur.',
        `Compare l'année ${Z} à la période des relevés.`,
        `Les relevés vont de ${Y0} à ${Y1}. ${good} ${inside ? 'L\'estimation est raisonnablement fiable si le nuage est bien allongé.' : 'Elle suppose que la tendance se maintient : à interpréter avec prudence.'}`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const C = this.randChoice(this._1TC2_TAB);
        let t; let i; let j; let k = 0;
        do { t = this._1TC2_mk(); i = this.randInt(0, 1); j = this.randInt(0, 1); k++; } while (k < 300 && !this._1TC2_ok([[t.a, t.b], [t.c, t.d]][i][j], [t.k1, t.k2][j]));
        const nij = [[t.a, t.b], [t.c, t.d]][i][j]; const ni = [t.n1, t.n2][i]; const kj = [t.k1, t.k2][j];
        const r = pc(nij, kj);
        return this._xa([this.decText(r), this._PC], T, 2, 'Fréquence parmi une colonne',
          'Choisir la bonne population de référence',
          `Le tableau croisé ci-dessous répartit les ${C.pop}.${this._1TC2_tab(C, t)}Quelle est la fréquence des ${C.r[i]} parmi les ${C.c[j]} ?`,
          `$${P(r)}$`,
          [`$${P(pc(nij, ni))}$`, `$${P(pc(nij, t.N))}$`, `$${P(pc(kj, t.N))}$`],
          'Repère d\'abord la population de référence (celle qui suit « parmi les ») : c\'est l\'effectif total de sa colonne qui va au dénominateur.',
          `La population de référence est celle des ${C.c[j]}, d'effectif $${I(kj)}$.`,
          `Parmi les $${I(kj)}$ ${C.c[j]}, $${I(nij)}$ sont des ${C.r[i]} : $f = \\frac{${nij}}{${kj}} = ${D(r / 100)}$, soit $${P(r)}$ (et non $${P(pc(nij, ni))}$, fréquence parmi les ${C.r[i]}).`
        );
      }
      const C = this.randChoice(this._1TC2_SER);
      const Y0 = this.randChoice([2015, 2016, 2017, 2018]);
      if (fam === 1) {
        const a = this.randChoice(C.a); const b = this.randChoice(C.b) + this.randChoice([0, 0.5, 1.5, 2.5]);
        const x0 = this.randInt(1, 6);
        const y = this._r(a * x0 + b);
        return this._xa([this.decText(y), this._VAL], T, 2, 'Estimation par interpolation',
          'Utiliser une droite d\'ajustement pour interpoler',
          `On étudie ${C.s} de ${Y0} à ${Y0 + 7}. On note $x$ le rang de l'année ($x = 0$ en ${Y0}) et $y$ cette grandeur. Un tableur fournit une droite d'ajustement d'équation $${this._1TC2_eq(a, b)}$. Estimer, à l'aide de cet ajustement, ${C.g} en ${Y0 + x0}.`,
          `$${D(y)}$`,
          [`$${D(this._r(a * x0))}$`, `$${D(this._r(a * (x0 + 1) + b))}$`, `$${D(this._r(b - a * x0))}$`],
          'On remplace $x$ par le rang de l\'année visée (et non par l\'année elle-même) dans l\'équation de la droite.',
          `L'année ${Y0 + x0} correspond au rang $x = ${x0}$.`,
          `${Y0 + x0} correspond à $x = ${x0}$ : $y = ${D(a)} \\times ${x0} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(y)}$. Le modèle estime ${C.g} à environ $${D(y)}$ ${C.unit} en ${Y0 + x0} (interpolation : ${Y0 + x0} est dans la période étudiée).`
        );
      }
      if (fam === 2) {
        const S = this._1TC2_serie(C);
        const k = this.randInt(0, 4);
        const tab = this._xtab(['Année', ...[0, 1, 2, 3, 4].map((x) => String(Y0 + x))], [['Rang $x$', ...[0, 1, 2, 3, 4].map((x) => `$${x}$`)], ['$y$', ...S.ys.map((y, x) => (x === k ? '$m$' : `$${D(y)}$`))]]);
        const other = this._r(S.S - S.ys[k]);
        return this._xa([this.decText(S.ys[k]), this._VAL], T, 2, 'Valeur manquante et point moyen',
          'Utiliser les coordonnées du point moyen',
          `Le tableau donne ${C.s}, une valeur $m$ ayant été effacée.${tab}On sait que le point moyen du nuage est $G(2 ; ${D(S.ym)})$. Déterminer $m$.`,
          `$${D(S.ys[k])}$`,
          [`$${D(this._r(other / 4))}$`, `$${D(this._r(S.ym))}$`, `$${D(this._r(S.S))}$`],
          'L\'ordonnée du point moyen est la moyenne des $y_i$ : la somme des $y_i$ est donc égale au nombre de points multiplié par $\\bar{y}$.',
          `La somme des cinq valeurs vaut $5 \\times ${D(S.ym)}$ ; celle des quatre valeurs connues vaut $${D(other)}$.`,
          `$5 \\times ${D(S.ym)} = ${D(S.S)}$, donc $m = ${D(S.S)} - ${D(other)} = ${D(S.ys[k])}$.`
        );
      }
      const a = this.randChoice(C.a); const b = this.randChoice(C.b);
      const up = a > 0;
      const good = `Selon ce modèle, ${C.g} ${up ? 'augmente' : 'diminue'} d'environ $${D(Math.abs(a))}$ ${C.unit} par an.`;
      return this._xa('keep', T, 2, 'Interpréter un ajustement affine',
        'Interpréter le coefficient directeur d\'un ajustement affine',
        `On étudie ${C.s} depuis ${Y0}. On note $x$ le rang de l'année ($x = 0$ en ${Y0}) et $y$ cette grandeur. Un ajustement affine donne $${this._1TC2_eq(a, b)}$. Quelle interprétation du nombre $${D(a)}$ est correcte ?`,
        good,
        [`Selon ce modèle, ${C.g} ${up ? 'augmente' : 'diminue'} d'environ $${P(Math.abs(a))}$ par an.`,
          `Selon ce modèle, ${C.g} vaut environ $${D(a)}$ ${C.unit} en ${Y0}.`,
          `Selon ce modèle, ${C.g} est ${C.fem ? 'multipliée' : 'multiplié'} par $${D(Math.abs(a))}$ chaque année.`],
        'Dans $y = ax + b$, le coefficient directeur $a$ est la variation de $y$ lorsque $x$ augmente de $1$ ; $b$ est la valeur de $y$ pour $x = 0$.',
        `Ici, $x$ augmente de $1$ quand on passe d'une année à la suivante.`,
        `Quand $x$ augmente de $1$ (une année), $y$ varie de $${D(a)}$ : ${good.charAt(0).toLowerCase() + good.slice(1)} La valeur en ${Y0} est $${D(b)}$ (ordonnée à l'origine) ; il s'agit d'une variation absolue, pas d'un pourcentage.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const C = this.randChoice(this._1TC2_SER);
        const Y0 = this.randChoice([2018, 2019, 2020]);
        const S = this._1TC2_serie(C);
        if (S.a === 0) return this.gen_1TC2(3);
        const tab = this._xtab(['Année', ...[0, 1, 2, 3, 4].map((x) => String(Y0 + x))], [['Rang $x$', ...[0, 1, 2, 3, 4].map((x) => `$${x}$`)], ['$y$', ...S.ys.map((y) => `$${D(y)}$`)]]);
        return this._xa([this.decText(S.b), this._VAL], T, 3, 'Droite passant par le point moyen',
          'Déterminer un ajustement affine passant par le point moyen',
          `Le tableau donne ${C.s}.${tab}Un tableur fournit une droite d'ajustement de coefficient directeur $${D(S.a)}$, et l'on admet qu'elle passe par le point moyen $G$ du nuage. Déterminer son ordonnée à l'origine $b$.`,
          `$${D(S.b)}$`,
          [`$${D(S.ym)}$`, `$${D(this._r(S.ym + 2 * S.a))}$`, `$${D(this._r(S.ym - S.a))}$`],
          'On calcule d\'abord les coordonnées de $G$, puis on écrit que $G$ appartient à la droite : $\\bar{y} = a\\bar{x} + b$.',
          `$\\bar{x} = 2$ et la somme des $y_i$ vaut $${D(S.S)}$.`,
          `$\\bar{x} = \\frac{0 + 1 + 2 + 3 + 4}{5} = 2$ et $\\bar{y} = \\frac{${D(S.S)}}{5} = ${D(S.ym)}$. Comme $G$ est sur la droite : $${D(S.ym)} = ${D(S.a)} \\times 2 + b$, donc $b = ${D(S.ym)} ${S.a < 0 ? '+' : '-'} ${D(Math.abs(2 * S.a))} = ${D(S.b)}$. Ajustement : $${this._1TC2_eq(S.a, S.b)}$.`
        );
      }
      if (fam === 1) {
        const C = this.randChoice(this._1TC2_SER);
        const Y0 = this.randChoice([2015, 2016, 2017, 2018]);
        const a = this.randChoice(C.a); const b = this.randChoice(C.b);
        let S; let q; let n; let k = 0;
        do {
          const target = a * this.randInt(9, 16) + b;
          S = Math.round(target / 5) * 5 + (a > 0 ? this.randInt(1, 4) : -this.randInt(1, 4));
          q = (S - b) / a;
          n = Math.floor(q + 1e-9) + 1;
          k++;
        } while (k < 200 && (Math.abs(q - Math.round(q)) < 1e-9 || n < 9 || S <= 0));
        const up = a > 0;
        const Yn = Y0 + n;
        const sgn = (v) => (v < 0 ? `- ${D(-v)}` : `+ ${D(v)}`);
        let fn = Math.round(10 * (S - b)); let fd = Math.round(10 * a);
        if (fd < 0) { fn = -fn; fd = -fd; }
        const g = this.gcd(Math.abs(fn), fd); fn /= g; fd /= g;
        const qx = Math.abs(q * 100 - Math.round(q * 100)) < 1e-9;
        const fq = `${fn < 0 ? '-' : ''}\\frac{${Math.abs(fn)}}{${fd}}`;
        return this._xa([String(Yn), 'Saisir l\'année (par exemple 2031).'], T, 3, 'Seuil par extrapolation',
          'Résoudre une inéquation issue d\'un ajustement affine',
          `On étudie ${C.s} depuis ${Y0}. On note $x$ le rang de l'année ($x = 0$ en ${Y0}) et $y$ cette grandeur. Les données de ${Y0} à ${Y0 + 7} sont ajustées par la droite d'équation $${this._1TC2_eq(a, b)}$. En supposant que cette tendance se poursuive, à partir de quelle année ${C.g} ${up ? `dépassera-t-${C.fem ? 'elle' : 'il'}` : `deviendra-t-${C.fem ? 'elle inférieure' : 'il inférieur'} à`} $${S}$ ${C.unit} ?`,
          `$${Yn}$`,
          [`$${Yn - 1}$`, `$${Yn + 1}$`, `$${Y0 + Math.round(q) === Yn ? Yn + 2 : Y0 + Math.round(q)}$`],
          `On résout l'inéquation $ax + b ${up ? '>' : '<'} S$ (attention au sens de l'inégalité si l'on divise par un nombre négatif), puis on prend le plus petit rang entier qui convient.`,
          `L'inéquation s'écrit $${D(a)}x ${sgn(b)} ${up ? '>' : '<'} ${S}$.`,
          `$${D(a)}x ${sgn(b)} ${up ? '>' : '<'} ${S} \\iff ${D(a)}x ${up ? '>' : '<'} ${D(this._r(S - b))} \\iff x > ${fq}$${up ? '' : ' (on divise par un nombre négatif : le sens change)'}, avec $${fq} ${qx ? '=' : '\\approx'} ${D(q, 2)}$. Le plus petit rang entier est $${n}$, c'est-à-dire l'année ${Yn}. C'est une extrapolation : elle n'a de sens que si la tendance se maintient.`
        );
      }
      const C = this.randChoice(this._1TC2_TAB);
      let t; let k = 0;
      do { t = this._1TC2_mk(); k++; } while (k < 400 && !this._1TC2_ok(t.a, t.k1));
      const r = pc(t.a, t.k1);
      const p1 = pc(t.n1, t.N);
      return this._xa([this.decText(r), this._PC], T, 3, 'Retourner une fréquence conditionnelle',
        'Construire un tableau croisé à partir de fréquences',
        `Une étude porte sur $${I(t.N)}$ ${C.pop}. Les ${C.r[0]} représentent $${P(p1)}$ de l'effectif. Parmi les ${C.r[0]}, $${P(t.f1)}$ sont des ${C.c[0]} ; parmi les ${C.r[1]}, $${P(t.f2)}$ sont des ${C.c[0]}. Quelle est la fréquence des ${C.r[0]} parmi les ${C.c[0]} ?`,
        `$${P(r)}$`,
        [`$${P(t.f1)}$`, `$${P(pc(t.a, t.N))}$`, `$${P(this._r(p1 * t.f1 / 100 + 1))}$`],
        'Reconstitue les effectifs du tableau croisé (lignes, puis colonne visée), puis divise par l\'effectif de la nouvelle population de référence.',
        `Il y a $${I(t.n1)}$ ${C.r[0]}, dont $${I(t.a)}$ ${C.c[0]} ; il reste à compter les ${C.c[0]} parmi les $${I(t.n2)}$ ${C.r[1]}.`,
        `${C.r[0].charAt(0).toUpperCase() + C.r[0].slice(1)} : $${D(p1 / 100)} \\times ${I(t.N)} = ${I(t.n1)}$, dont $${D(t.f1 / 100)} \\times ${I(t.n1)} = ${I(t.a)}$ ${C.c[0]}. ${C.r[1].charAt(0).toUpperCase() + C.r[1].slice(1)} : $${I(t.n2)}$, dont $${D(t.f2 / 100)} \\times ${I(t.n2)} = ${I(t.c)}$ ${C.c[0]}. Les ${C.c[0]} sont donc $${I(t.a)} + ${I(t.c)} = ${I(t.k1)}$, et la fréquence cherchée vaut $\\frac{${t.a}}{${t.k1}} = ${D(r / 100)}$, soit $${P(r)}$.`
      );
    }
    const fam = this.randInt(0, 2);
    if (fam === 0) {
      const C = this.randChoice(this._1TC2_SER);
      const Y0 = this.randChoice([2012, 2013, 2014, 2015]);
      const a = this.randChoice(C.a); const b0 = this.randChoice(C.b);
      const xo = this.randInt(9, 12);
      const tg = a * xo + b0;
      const step = Math.abs(tg) >= 50 ? 5 : 1;
      const yo = Math.max(step, Math.round(tg / step) * step);
      const e = this.randChoice([-10, -8, -5, -4, -2, 2, 4, 5, 8, 10]);
      const yh = this._r(yo * (1 + e / 100));
      const b = this._r(yh - a * xo);
      if (b <= 0) return this.gen_1TC2(4);
      return this._xa([this.decText(e), this._TX], T, 4, 'Prévision et valeur observée',
        'Confronter une extrapolation à la réalité',
        `On a ajusté ${C.s} de ${Y0} à ${Y0 + 7} par la droite d'équation $${this._1TC2_eq(a, b)}$, où $x$ est le rang de l'année ($x = 0$ en ${Y0}). En ${Y0 + xo}, la valeur observée est $${D(yo)}$ ${C.unit}. Calculer l'écart relatif entre la prévision du modèle pour ${Y0 + xo} et la valeur observée, c'est-à-dire $\\frac{y_{\\text{modèle}} - y_{\\text{observé}}}{y_{\\text{observé}}}$, en pourcentage.`,
        `$${this._sg(e)}$`,
        [`$${this._sg(-e)}$`, `$${this._sg(this._r(100 * (yh - yo) / yh) || 1, 2)}$`, `$${this._sg(this._r(yh - yo) || 1)}$`],
        'Calcule d\'abord la prévision (le rang de l\'année, pas l\'année, dans l\'équation), puis le taux $\\frac{\\text{prévision} - \\text{observation}}{\\text{observation}}$.',
        `L'année ${Y0 + xo} correspond au rang $x = ${xo}$.`,
        `Prévision : $y = ${D(a)} \\times ${xo} + ${D(b)} = ${D(yh)}$. Écart relatif : $\\frac{${D(yh)} - ${D(yo)}}{${D(yo)}} = ${D(e / 100)}$, soit $${this._sg(e)}$ : le modèle ${e > 0 ? 'surestime' : 'sous-estime'} la valeur observée de $${P(Math.abs(e))}$.`
      );
    }
    if (fam === 1) {
      const C = this.randChoice(this._1TC2_TAB);
      let N; let n1; let k1; let p; let a; let c; let n2; let k = 0;
      do {
        N = this.randChoice([400, 500, 800, 1000]);
        n1 = N * this.randChoice([30, 40, 45, 55, 60]) / 100;
        k1 = N * this.randChoice([20, 25, 30, 35, 40, 50, 60]) / 100;
        p = this.randInt(2, 18) * 5;
        a = k1 * p / 100; c = k1 - a; n2 = N - n1;
        k++;
      } while (k < 500 && (!Number.isInteger(a) || a > n1 || c > n2 || c < 1 || !this._1TC2_ok(c, n2) || 100 * c === (100 - p) * n2 || c * n1 === a * n2));
      const r = pc(c, n2);
      return this._xa([this.decText(r), this._PC], T, 4, 'Reconstituer un tableau croisé',
        'Compléter un tableau croisé et calculer une fréquence conditionnelle',
        `Une étude porte sur $${I(N)}$ ${C.pop} : $${I(n1)}$ sont des ${C.r[0]} et $${I(k1)}$ sont des ${C.c[0]}. Parmi les ${C.c[0]}, $${P(p)}$ sont des ${C.r[0]}. Quelle est la fréquence des ${C.c[0]} parmi les ${C.r[1]} ?`,
        `$${P(r)}$`,
        [`$${P(pc(c, N))}$`, `$${P(100 - p)}$`, `$${P(pc(a, n1))}$`],
        'Construis le tableau croisé : place les totaux connus, calcule l\'effectif de la case donnée par la fréquence, puis complète par différences.',
        `Les ${C.c[0]} qui sont des ${C.r[0]} sont $${D(p / 100)} \\times ${I(k1)} = ${I(a)}$.`,
        `Case ${C.r[0]} et ${C.c[0]} : $${D(p / 100)} \\times ${I(k1)} = ${I(a)}$. Case ${C.r[1]} et ${C.c[0]} : $${I(k1)} - ${I(a)} = ${I(c)}$. Effectif des ${C.r[1]} : $${I(N)} - ${I(n1)} = ${I(n2)}$. Fréquence cherchée : $\\frac{${c}}{${n2}} = ${D(r / 100)}$, soit $${P(r)}$.`
      );
    }
    const C = this.randChoice(this._1TC2_SER);
    const Y0 = this.randChoice([2018, 2019, 2020]);
    const S = this._1TC2_serie(C);
    const k = this.randInt(0, 4);
    const other = this._r(S.S - S.ys[k]);
    const tab = this._xtab(['Année', ...[0, 1, 2, 3, 4].map((x) => String(Y0 + x))], [['Rang $x$', ...[0, 1, 2, 3, 4].map((x) => `$${x}$`)], ['$y$', ...S.ys.map((y, x) => (x === k ? '$m$' : `$${D(y)}$`))]]);
    return this._xa([this.decText(S.ys[k]), this._VAL], T, 4, 'Ajustement et donnée manquante',
      'Exploiter le point moyen d\'un ajustement affine',
      `Le tableau donne ${C.s}, une valeur $m$ ayant été effacée.${tab}La droite d'ajustement fournie par un tableur a pour équation $${this._1TC2_eq(S.a, S.b)}$ et passe par le point moyen $G$ du nuage. Déterminer $m$.`,
      `$${D(S.ys[k])}$`,
      [`$${D(this._r(S.a * k + S.b))}$`, `$${D(S.ym)}$`, `$${D(this._r(other / 4))}$`],
      'L\'abscisse de $G$ se calcule avec les rangs ; son ordonnée s\'obtient avec l\'équation de la droite, puis on utilise que $\\bar{y}$ est la moyenne des $y_i$.',
      `$\\bar{x} = 2$, donc $\\bar{y} = ${D(S.a)} \\times 2 ${S.b < 0 ? '-' : '+'} ${D(Math.abs(S.b))}$.`,
      `$\\bar{x} = 2$ et $G$ est sur la droite : $\\bar{y} = ${D(S.a)} \\times 2 ${S.b < 0 ? '-' : '+'} ${D(Math.abs(S.b))} = ${D(S.ym)}$. La somme des cinq valeurs vaut $5 \\times ${D(S.ym)} = ${D(S.S)}$ ; celle des valeurs connues vaut $${D(other)}$, donc $m = ${D(S.S)} - ${D(other)} = ${D(S.ys[k])}$. (Prendre l'ordonnée du point de la droite au rang $${k}$ serait une erreur : les points du nuage ne sont pas sur la droite.)`
    );
  },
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
_g4p(v) { return v < 0 ? `(${this.dec(v, 4)})` : this.dec(v, 4); },
_g4r2(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; },
_g4Cross(X, Y, x, y, c = '#2563eb') {
    const L = this._g4L();
    return L._figL(X(x) - 4, Y(y) - 4, X(x) + 4, Y(y) + 4, c, 2) + L._figL(X(x) - 4, Y(y) + 4, X(x) + 4, Y(y) - 4, c, 2);
  },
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
'1TC2': { 1: ['_g4NuaG'], 2: ['_g4AjEst'], 3: ['_g4AjEq'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const ff = (n, d) => G.formatFraction(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC2() {
      const a = rnd(2, 9), x = rnd(4, 15), b = rnd(3, 40), y = a * x + b;
      return {
        type: 'relations', sujet: 'utiliser un ajustement affine', intro: `Un nuage de points est ajusté par la droite d'équation $y = ${a}x + ${b}$. ${nom()} cherche pour quelle valeur de $x$ on peut prévoir $y = ${y}$.`, fausse: 2, v: { x },
        lignes: [`$${a}x + ${b} = ${y}$`, `$${a}x = ${y} + ${b}$`, `$x = ${ff(y + b, a)}$`],
        pourquoi: `Pour isoler $${a}x$, on **soustrait** $${b}$ aux deux membres.`,
        correction: `$${a}x = ${y} - ${b} = ${a * x}$, donc $x = ${x}$.`,
        demande: 'Quelle est la valeur de $x$ ?', reponse: x, cible: 'x',
        indice: 'Remplace $x$ par le résultat final dans l\'équation de la droite.', indice2: 'L\'opération inverse de l\'addition est la soustraction.'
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
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const poly = (...c) => G.formatPoly(c);
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill, f) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.4"/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
const axeEffectifs = (max, pas, largeur) => {
    const u = 22, bas = 20 + max / pas * u, Y = (v) => bas - v / pas * u;
    let body = '';
    for (let v = 0; v <= max; v += pas) body += L(40, Y(v), largeur, Y(v), { c: v ? SOFT : INK, w: v ? 0.7 : 1.8 }) + T(34, Y(v) + 4.5, String(v), { a: 'end', s: 12.5, w: 500 });
    return { Y, bas, body: body + L(40, 12, 40, bas, { w: 1.8 }) };
  };
const repere = (xmin, xmax, ymin, ymax, u) => {
    const X = (x) => 26 + (x - xmin) * u, Y = (y) => 14 + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
    body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
    for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 14, String(x), { s: 11, w: 500 });
    for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 5, Y(y) + 4, String(y), { a: 'end', s: 11, w: 500 });
    return { X, Y, body: body + T(X(0) - 6, Y(0) + 14, '0', { s: 11, w: 500 }), w: 44 + (xmax - xmin) * u, h: 32 + (ymax - ymin) * u };
  };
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
complement_1TC2(tier) {
      const C = [
        { pop: 'des élèves d\'un lycée selon leur niveau et leur régime', g: ['Seconde', 'Première', 'Terminale'], gd: ['d\'élèves de Seconde', 'd\'élèves de Première', 'd\'élèves de Terminale'], gq: ['les élèves de Seconde', 'les élèves de Première', 'les élèves de Terminale'], s: ['Externes', 'Demi-pensionnaires'], sd: ['d\'externes', 'de demi-pensionnaires'], sq: ['les externes', 'les demi-pensionnaires'] },
        { pop: 'des voyages étudiés dans une enquête, selon le moyen de transport et le motif', g: ['Train', 'Avion', 'Voiture'], gd: ['de voyages en train', 'de voyages en avion', 'de voyages en voiture'], gq: ['les voyages en train', 'les voyages en avion', 'les voyages en voiture'], s: ['Loisirs', 'Travail'], sd: ['de voyages de loisirs', 'de voyages de travail'], sq: ['les voyages de loisirs', 'les voyages de travail'] },
        { pop: 'des adhérents d\'une association selon leur activité et leur âge', g: ['Théâtre', 'Danse', 'Musique'], gd: ['d\'adhérents au théâtre', 'd\'adhérents à la danse', 'd\'adhérents à la musique'], gq: ['les adhérents au théâtre', 'les adhérents à la danse', 'les adhérents à la musique'], s: ['Mineurs', 'Majeurs'], sd: ['de mineurs', 'de majeurs'], sq: ['les mineurs', 'les majeurs'] }
      ];
      const croise = () => {
        const c = pick(C), pas = pick([2, 5, 10]), E = c.g.map(() => { const n = pick([5, 10, 10]), k = n === 5 ? rnd(1, 4) : rnd(2, 8); return [k * pas, (n - k) * pas]; });
        const A = axeEffectifs(Math.max(...E.flat()) + pas, pas, 332), y = A.bas + 44, body = A.body + c.g.map((g, i) => rect(56 + 94 * i, A.Y(E[i][0]), 34, A.bas - A.Y(E[i][0]), BLUE, 0.5) + rect(90 + 94 * i, A.Y(E[i][1]), 34, A.bas - A.Y(E[i][1]), RED, 0.15) + T(90 + 94 * i, A.bas + 16, g, { s: 12.5 })).join('')
          + rect(50, y - 11, 14, 14, BLUE, 0.5) + T(70, y, c.s[0], { a: 'start', s: 12.5, w: 500 }) + rect(170, y - 11, 14, 14, RED, 0.15) + T(190, y, c.s[1], { a: 'start', s: 12.5, w: 500 });
        return { c, E, intro: `Le diagramme ci-dessous donne la répartition ${c.pop}.${svg(340, y + 12, `Diagramme en barres croisant deux caractères. Axe des effectifs gradué de ${pas} en ${pas}. ${c.g.map((g, i) => `${g} : ${c.s[0]} ${E[i][0]}, ${c.s[1]} ${E[i][1]}`).join(' ; ')}.`, body)}` };
      };
      const lecture = () => {
        const { c, E, intro } = croise(), parGroupe = Math.random() < 0.5, i = rnd(0, 2), j = rnd(0, 1), termes = parGroupe ? E[i] : E.map((e) => e[j]);
        return exo({
          title: 'Diagramme croisant deux caractères : lire un effectif', skill: 'Lire un diagramme croisant deux caractères', statement: `${intro}Combien y a-t-il ${parGroupe ? c.gd[i] : c.sd[j]} en tout ?`, answer: String(total(termes)),
          hint1: 'La légende indique à quelle modalité correspond chacune des deux barres d\'un groupe.', hint2: parGroupe ? `Additionne les deux barres du groupe « ${c.g[i]} ».` : `Additionne les trois barres « ${c.s[j]} », une par groupe.`,
          solution: `On lit ${parGroupe ? `les deux barres du groupe « ${c.g[i]} »` : `les trois barres « ${c.s[j]} »`} et l'on additionne : $${termes.join(' + ')} = ${total(termes)}$.`
        });
      };
      const conditionnelle = () => {
        const { c, E, intro } = croise(), i = rnd(0, 2), j = rnd(0, 1), n = total(E[i]), pc = 100 * E[i][j] / n;
        return exo({
          title: 'Diagramme croisant deux caractères : fréquence conditionnelle', skill: 'Calculer une fréquence conditionnelle à partir d\'un diagramme', statement: `${intro}Parmi ${c.gq[i]}, quel est le pourcentage ${c.sd[j]} ?`, answer: String(pc), acceptedAnswers: [`${pc} %`],
          hint1: `« Parmi ${c.gq[i]} » désigne la population de référence : seules les deux barres de ce groupe comptent.`, hint2: 'Divise l\'effectif concerné par l\'effectif du groupe, puis écris le résultat en pourcentage.',
          solution: `La population de référence a pour effectif $${E[i][0]} + ${E[i][1]} = ${n}$.\n\nDans ce groupe, la barre « ${c.s[j]} » donne $${E[i][j]}$.\n\n$${fr(E[i][j], n)} = ${nb(pc / 100)}$, soit $${pc}\\,\\%$.`
        });
      };
      const inverse = () => {
        const { c, E, intro } = croise(), i = rnd(0, 2), j = rnd(0, 1), t = E.map((e) => e[j]), n = total(t);
        return exo({
          title: 'Diagramme croisant deux caractères : fréquence conditionnelle', skill: 'Calculer une fréquence conditionnelle à partir d\'un diagramme', statement: `${intro}Parmi ${c.sq[j]}, quelle est la fréquence ${c.gd[i]} ?${IRR}`, answer: qa(E[i][j], n),
          hint1: `La population de référence est formée par ${c.sq[j]}, pris dans les trois groupes.`, hint2: `Le dénominateur est la somme des trois barres « ${c.s[j]} ».`,
          solution: `Les trois barres « ${c.s[j]} » donnent l'effectif de la population de référence : $${t.join(' + ')} = ${n}$.\n\nCelle du groupe « ${c.g[i]} » vaut $${E[i][j]}$. La fréquence est $${fr(E[i][j], n)}${G.gcd(E[i][j], n) > 1 ? ` = ${ff(E[i][j], n)}` : ''}$.`
        });
      };
      const nuage = (a) => {
        const xs = [1, 2, 3, 4, 5, 6, 7]; let b, ys, e;
        do { b = a > 0 ? rnd(1, 3) : rnd(9, 11); ys = xs.map((x) => Math.round(a * x + b + pick([-0.8, 0, 0.8]))); e = ys.map((y, i) => y - a * xs[i] - b); } while (ys.some((y) => y < 0 || y > 12) || Math.abs(total(e)) > 1 || Math.abs(total(e.map((t, i) => t * (i - 3)))) > 3 || Math.min(...e) >= 0 || Math.max(...e) <= 0);
        const P = repere(0, 8, 0, 12, 22);
        return { xs, ys, b, P, points: xs.map((x, i) => dot(P.X(x), P.Y(ys[i]), 4, RED)).join(''), dits: xs.map((x, i) => `(${x} ; ${ys[i]})`).join(', ') };
      };
      const auJuge = () => {
        const a = pick([1, 0.5, -0.5, -1]), S = (n, m, p) => total(n.xs.map((x, i) => (n.ys[i] - m * x - p) ** 2));
        let n, autres;
        do { n = nuage(a); const y4 = a * 4 + n.b; autres = [[a, n.b + (a > 0 ? 5 : -5)], [-a, y4 + 4 * a], [2 * a, a > 0 ? n.b + 1 : n.b]]; } while (autres.some(([m, p]) => S(n, m, p) < 4 * S(n, a, n.b) + 4));
        return qcm({
          title: 'Ajustement affine au jugé : choisir une droite', skill: 'Choisir au jugé une droite d\'ajustement', statement: `Voici un nuage de points :${svg(n.P.w, n.P.h, `Nuage de points dans un repère gradué de 1 en 1 : ${n.dits}.`, n.P.body + n.points)}Laquelle de ces droites passe au plus près des points du nuage ?`,
          options: [[a, n.b], ...autres].map(([m, p]) => `$y = ${poly(m, p)}$`), hint1: 'Le nuage monte-t-il ou descend-il ? Le signe du coefficient directeur doit correspondre.', hint2: 'Pour chaque équation, calcule $y$ pour $x = 1$ et pour $x = 7$, puis compare avec les points du nuage.',
          solution: `Le nuage ${a > 0 ? 'monte' : 'descend'} : le coefficient directeur doit être ${a > 0 ? 'positif' : 'négatif'}.\n\nLa droite d'équation $y = ${poly(a, n.b)}$ donne $${nb(a + n.b)}$ pour $x = 1$ et $${nb(7 * a + n.b)}$ pour $x = 7$ ; les points du nuage ont pour ordonnées $${n.ys[0]}$ et $${n.ys[6]}$. Elle passe entre les points, au plus près.\n\nLes autres droites s'en éloignent nettement à une extrémité au moins.`
        });
      };
      const prevision = () => {
        const a = pick([1, 0.5, -0.5]), n = nuage(a), xa = pick([0, 2]), xb = pick([4, 6]), f = (x) => a * x + n.b, x = pick(a > 0 ? [9, 10, 11, 12, 13, 14] : [9, 10, 11, 12]);
        return exo({
          title: 'Ajustement affine au jugé : prévoir une valeur', skill: 'Utiliser une droite tracée au jugé pour faire une prévision',
          statement: `On a tracé au jugé une droite d'ajustement d'un nuage de points. Elle passe par $A(${xa} ; ${f(xa)})$ et $B(${xb} ; ${f(xb)})$ :${svg(n.P.w, n.P.h, `Nuage de points dans un repère gradué de 1 en 1 : ${n.dits}. Droite d'ajustement passant par A(${xa} ; ${f(xa)}) et B(${xb} ; ${f(xb)}).`, n.P.body + n.points + L(n.P.X(0), n.P.Y(f(0)), n.P.X(8), n.P.Y(f(8)), { c: BLUE, w: 2.4 }) + dot(n.P.X(xa), n.P.Y(f(xa)), 3.4) + dot(n.P.X(xb), n.P.Y(f(xb)), 3.4) + T(n.P.X(xa) + 9, n.P.Y(f(xa)) - 9, 'A') + T(n.P.X(xb) + 9, n.P.Y(f(xb)) - 9, 'B'))}À l'aide de cette droite, estimer $y$ pour $x = ${x}$.`, answer: txt(f(x)),
          hint1: 'La valeur demandée est hors de la figure : il faut l\'équation de la droite $(AB)$.', hint2: 'Calcule le coefficient directeur avec les coordonnées de $A$ et de $B$, puis l\'ordonnée à l\'origine.',
          solution: `Coefficient directeur : $\\dfrac{${f(xb)} - ${f(xa)}}{${xb} - ${xa}} = ${nb(a)}$.\n\n${xa ? `La droite passe par $A$ : $${f(xa)} = ${nb(a)} \\times ${xa} + b$, donc $b = ${n.b}$.` : `Le point $A$ est sur l'axe des ordonnées : l'ordonnée à l'origine est $${n.b}$.`} L'équation est $y = ${poly(a, n.b)}$.\n\nPour $x = ${x}$ : $${nb(a)} \\times ${x} + ${n.b} = ${nb(f(x))}$. C'est une extrapolation, à interpréter avec prudence.`
        });
      };
      return tire(tier, { 1: [lecture, auJuge], 2: [conditionnelle, prevision, mayerPoints], 3: [inverse, mayerEquation], 4: [mayerEstimation] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC2"] = "311812";
