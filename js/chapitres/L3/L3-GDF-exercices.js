// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_GDF(tier) {
    const more = this._L23_more('L3GDF', tier);
    if (more) return more;
    const C = 'L3-GDF';
    if (tier === 1) {
      const [p, q] = this.randChoice([[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [10, 1], [1, 2], [3, 2], [2, 3], [5, 2]]);
      const R = this.frac(p, q);
      const fam = this.randInt(0, 2);
      let ans;
      let wrong;
      let st;
      let sol;
      let pre;
      if (fam === 0) {
        pre = 'K';
        st = `Quelle est la courbure de Gauss $K$ d'une sphère de rayon $R = ${R}$ ?`;
        ans = this.frac(q * q, p * p); wrong = [this.frac(q, p), this.frac(2 * q, p), this.frac(p * p, q * q), '0'];
        sol = `Les deux courbures principales valent $\\frac{1}{R}$ (au signe près), donc $K = \\frac{1}{R^2} = ${ans}$.`;
      } else if (fam === 1) {
        pre = '|H|';
        st = `Quelle est la valeur absolue de la courbure moyenne $H = \\frac{k_1 + k_2}{2}$ d'une sphère de rayon $R = ${R}$ ?`;
        ans = this.frac(q, p); wrong = [this.frac(q * q, p * p), this.frac(2 * q, p), this.frac(q, 2 * p), '0'];
        sol = `Les deux courbures principales valent $\\frac{1}{R}$ en valeur absolue (même signe), donc $|H| = \\frac{1}{R} = ${ans}$.`;
      } else {
        pre = '|H|';
        st = `Quelle est la valeur absolue de la courbure moyenne $H = \\frac{k_1 + k_2}{2}$ d'un cylindre de révolution de rayon $R = ${R}$ ?`;
        ans = this.frac(q, 2 * p); wrong = [this.frac(q, p), this.frac(q * q, p * p), '0', this.frac(2 * q, p)];
        sol = `Les courbures principales sont $\\frac{1}{R}$ (le long d'un cercle) et $0$ (le long d'une génératrice), donc $|H| = \\frac{1}{2R} = ${ans}$ et $K = 0$.`;
      }
      return this.makeMcq(C, 1, 'Courbures de surfaces usuelles',
        'Relier courbures principales, courbure de Gauss et courbure moyenne',
        st,
        `$${pre} = ${ans}$`,
        [...wrong, this.frac(q * q, 2 * p * p), this.frac(4 * q, p)].map((w) => `$${pre} = ${w}$`),
        '$K = k_1 k_2$ et $H = \\frac{k_1 + k_2}{2}$.',
        'Pour une sphère de rayon $R$, toutes les sections normales sont des grands cercles.',
        sol);
    }
    if (tier === 2) {
      const a = this.randNonZero(-3, 3);
      const b = this.randNonZero(-3, 3);
      const x0 = this.randNonZero(-2, 2);
      const y0 = this.randNonZero(-2, 2);
      const fx = 2 * a * x0;
      const fy = 2 * b * y0;
      const E = 1 + fx * fx;
      const F = fx * fy;
      const G = 1 + fy * fy;
      const which = this.randInt(0, 2);
      const name = ['E', 'F', 'G'][which];
      const ans = [E, F, G][which];
      return this.makeMcq(C, 2, 'Première forme fondamentale d\'un graphe',
        'Calculer $E$, $F$, $G$ pour une surface $z = f(x, y)$',
        `On paramètre la surface $z = ${this.poly([[a, 'x^2'], [b, 'y^2']])}$ par $X(x, y) = (x, y, f(x, y))$. Que vaut le coefficient $${name}$ de la première forme fondamentale au point de paramètres $(${x0}, ${y0})$ ?`,
        `$${name} = ${ans}$`,
        [E, F, G, fx * fx, 1 + Math.abs(fx), 1 + Math.abs(fy), -ans].map((v) => `$${name} = ${v}$`),
        '$X_x = (1, 0, f_x)$ et $X_y = (0, 1, f_y)$.',
        '$E = \\|X_x\\|^2 = 1 + f_x^2$, $F = X_x \\cdot X_y = f_x f_y$, $G = 1 + f_y^2$.',
        `$f_x = ${this.coefStr(2 * a, 'x')}$ et $f_y = ${this.coefStr(2 * b, 'y')}$, soit au point $(${x0}, ${y0})$ : $f_x = ${fx}$, $f_y = ${fy}$. Donc $E = ${E}$, $F = ${F}$, $G = ${G}$.`);
    }
    if (tier === 3) {
      const a = this.randNonZero(-4, 4);
      const b = this.randNonZero(-4, 4);
      const c = this.randInt(-5, 5);
      const K = 4 * a * b - c * c;
      const type = K > 0 ? 'elliptique' : K < 0 ? 'hyperbolique' : 'parabolique';
      return this.makeMcq(C, 3, 'Courbure de Gauss d\'un graphe en un point critique',
        'Calculer $K = \\frac{f_{xx}f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}$',
        `Quelle est la courbure de Gauss à l'origine de la surface d'équation $z = ${this.poly([[a, 'x^2'], [c, 'xy'], [b, 'y^2']])}$ ?`,
        `$K = ${K}$`,
        [a * b - c * c, 4 * a * b + c * c, 2 * a + 2 * b, 4 * a * b - 2 * c, -K].map((v) => `$K = ${v}$`),
        'À l\'origine, $f_x = f_y = 0$.',
        `$f_{xx} = ${2 * a}$, $f_{xy} = ${c}$, $f_{yy} = ${2 * b}$.`,
        `En un point où $f_x = f_y = 0$, $K = f_{xx}f_{yy} - f_{xy}^2 = ${2 * a} \\times ${this.paren(2 * b)} - ${this.paren(c)}^2 = ${K}$. Le point est ${type}.`);
    }
    if (Math.random() < 0.5) {
      const g = this.randInt(0, 7);
      const ans = this._L3fs(4 * (1 - g), 1, '\\pi');
      return this.makeMcq(C, 4, 'Théorème de Gauss-Bonnet global',
        'Relier courbure totale et caractéristique d\'Euler',
        `Soit $S$ une surface compacte orientable sans bord de genre $g = ${g}$${g === 0 ? ' (difféomorphe à une sphère)' : g === 1 ? ' (difféomorphe à un tore)' : ''}. Que vaut la courbure totale $\\iint_S K \\, dA$ ?`,
        `$\\iint_S K \\, dA = ${ans}$`,
        [this._L3fs(2 * (1 - g), 1, '\\pi'), this._L3fs(4 * g, 1, '\\pi'), this._L3fs(-4 * g, 1, '\\pi'), this._L3fs(2 * (2 - g), 1, '\\pi'), this._L3fs(4 * (g - 1), 1, '\\pi'), this._L3fs(8 * (1 - g) || 2, 1, '\\pi')].map((w) => `$\\iint_S K \\, dA = ${w}$`),
        'Gauss-Bonnet : $\\iint_S K\\,dA = 2\\pi\\chi(S)$.',
        'Pour une surface orientable de genre $g$, $\\chi(S) = 2 - 2g$.',
        `$\\chi(S) = 2 - 2 \\times ${g} = ${2 - 2 * g}$, donc $\\iint_S K\\,dA = 2\\pi \\times ${this.paren(2 - 2 * g)} = ${ans}$, indépendamment de la métrique.`);
    }
    let k;
    do { k = [this.randInt(2, 10), this.randInt(2, 10), this.randInt(2, 10)]; } while (k[0] + k[1] + k[2] <= 12);
    const R = this.randInt(1, 5);
    const ex = k[0] + k[1] + k[2] - 12;
    const ans = this._L3fs(R * R * ex, 12, '\\pi');
    const ang = k.map((x) => this._L3fs(x, 12, '\\pi'));
    return this.makeMcq(C, 4, 'Aire d\'un triangle géodésique sphérique',
      'Appliquer Gauss-Bonnet local sur une sphère',
      `Sur une sphère de rayon $R = ${R}$, un triangle géodésique a pour angles $${ang[0]}$, $${ang[1]}$ et $${ang[2]}$. Quelle est son aire ?`,
      `$${ans}$`,
      [this._L3fs(ex, 12, '\\pi'), this._L3fs(R * R * (k[0] + k[1] + k[2]), 12, '\\pi'), this._L3fs(R * ex, 12, '\\pi'), this._L3fs(R * R * ex, 6, '\\pi'), this._L3fs(R * R * ex, 24, '\\pi'), this._L3fs(R * R * (ex + 12), 12, '\\pi'), this._L3fs(4 * R * R * ex, 12, '\\pi')].map((w) => `$${w}$`),
      'Gauss-Bonnet : $\\iint_T K\\,dA = \\alpha + \\beta + \\gamma - \\pi$ pour un triangle géodésique.',
      `Sur la sphère, $K = \\frac{1}{R^2} = ${this.frac(1, R * R)}$ est constante.`,
      `L'excès angulaire vaut $${ang.join(' + ')} - \\pi = ${this._L3fs(ex, 12, '\\pi')}$. Comme $K = \\frac{1}{R^2}$, l'aire vaut $R^2 \\times ${this._L3fs(ex, 12, '\\pi')} = ${ans}$.`);
  },
_L3GDF_fams(tier) {
    return { 1: [this._L3GDF_planeI, this._L3GDF_dim], 2: [this._L3GDF_area, this._L3GDF_tangent], 3: [this._L3GDF_second, this._L3GDF_lagrange], 4: [this._L3GDF_green, this._L3GDF_dform] }[tier];
  },
_L3GDF_dim() {
    const n = this.randInt(3, 7), m = this.randInt(2, 5), p = this.randInt(2, 6), q = this.randInt(1, 4), r = this.randInt(1, 6);
    const Rn = `\\mathbb{R}^{${n}}`;
    const items = [
      { set: `\\{x \\in ${Rn} : x_1^2 + \\dots + x_{${n}}^2 = ${r * r}\\}`, d: n - 1, N: n, extra: [n - 2],
        h: 'Écris $M = f^{-1}(\\{c\\})$ avec $f(x) = \\|x\\|^2$, puis calcule $df_x$.',
        sol: `Avec $f(x) = \\|x\\|^2$, on a $df_x(h) = 2\\langle x, h \\rangle$, forme linéaire non nulle sur $M$ car $x \\neq 0$. Donc $${r * r}$ est une valeur régulière de $f$, et $M$ est de dimension $${n} - 1 = ${n - 1}$.` },
      { set: `\\{x \\in ${Rn} : x_1^2 + x_2^2 = ${r * r}\\}`, d: n - 1, N: n, extra: [2, n - 2],
        h: 'Une seule équation réelle : vérifie que son gradient ne s\'annule pas sur $M$.',
        sol: `Avec $f(x) = x_1^2 + x_2^2$, on a $\\nabla f(x) = (2x_1, 2x_2, 0, \\dots, 0)$, non nul sur $M$ car $x_1^2 + x_2^2 = ${r * r} \\neq 0$. Donc $M$ est de dimension $${n} - 1 = ${n - 1}$ (c'est un cylindre).` },
      { set: `\\{x \\in ${Rn} : x_1^2 + \\dots + x_{${n}}^2 = 1 \\text{ et } x_1 + \\dots + x_{${n}} = 0\\}`, d: n - 2, N: n, extra: [n - 1],
        h: 'Deux équations réelles : vérifie que les deux gradients sont linéairement indépendants en tout point de $M$.',
        sol: `Les gradients en $x \\in M$ sont $2x$ et $(1, \\dots, 1)$. La seconde équation dit que $x$ est orthogonal à $(1, \\dots, 1)$ : ces deux vecteurs non nuls et orthogonaux forment une famille libre. L'application de $${Rn}$ dans $\\mathbb{R}^2$ est donc une submersion aux points de $M$, qui est de dimension $${n} - 2 = ${n - 2}$.` },
      { set: `SL_{${m}}(\\mathbb{R}) = \\{A \\in \\mathcal{M}_{${m}}(\\mathbb{R}) : \\det A = 1\\}`, d: m * m - 1, N: m * m, extra: [m, m * (m - 1) / 2],
        h: 'Calcule la dérivée de $t \\mapsto \\det((1 + t)A)$ en $t = 0$.',
        sol: `$\\det((1 + t)A) = (1 + t)^{${m}}$ pour $A \\in SL_{${m}}(\\mathbb{R})$, donc $d(\\det)_A(A) = ${m} \\neq 0$. Ainsi $1$ est une valeur régulière de $\\det$ sur un espace de dimension $${m * m}$, et $M$ est de dimension $${m * m} - 1 = ${m * m - 1}$.` },
      { set: `O_{${m}}(\\mathbb{R}) = \\{A \\in \\mathcal{M}_{${m}}(\\mathbb{R}) : {}^t\\!A\\,A = I_{${m}}\\}`, d: m * (m - 1) / 2, N: m * m, extra: [m * (m + 1) / 2, m * m - 1],
        h: 'Prends $f(A) = {}^t\\!A\\,A - I$ à valeurs dans les matrices symétriques, et résous $df_A(H) = S$ en cherchant $H = \\frac{1}{2}AS$.',
        sol: `$f : A \\mapsto {}^t\\!A\\,A - I$ va de $\\mathcal{M}_{${m}}(\\mathbb{R})$ dans l'espace $\\mathcal{S}_{${m}}(\\mathbb{R})$, de dimension $${m * (m + 1) / 2}$. On a $df_A(H) = {}^t\\!A\\,H + {}^t\\!H\\,A$, et pour $S$ symétrique, $H = \\frac{1}{2}AS$ donne $df_A(H) = S$ lorsque $A$ est orthogonale. Donc $f$ est une submersion aux points de $M$, et $\\dim M = ${m * m} - ${m * (m + 1) / 2} = ${m * (m - 1) / 2}$.` },
      { set: `\\{(x, f(x)) : x \\in \\mathbb{R}^{${p}}\\}`, intro: `$f : \\mathbb{R}^{${p}} \\to \\mathbb{R}^{${q}}$ de classe $C^\\infty$`, d: p, N: p + q, extra: [q],
        h: 'Un graphe est l\'ensemble des zéros de $(x, y) \\mapsto y - f(x)$ : détermine l\'espace d\'arrivée de cette application.',
        sol: `$(x, y) \\mapsto y - f(x)$ est une submersion de $\\mathbb{R}^{${p + q}}$ dans $\\mathbb{R}^{${q}}$, car sa différentielle par rapport à $y$ est l'identité. Le graphe est donc de dimension $${p + q} - ${q} = ${p}$.` }
    ];
    const it = this.randChoice(items);
    const debut = it.intro ? `Soit ${it.intro}. Quelle est la dimension de la sous-variété` : 'Quelle est la dimension de la sous-variété';
    return this._L23_mcq('L3-GDF', 1, 'Dimension d\'une sous-variété',
      'Calculer une dimension à l\'aide d\'une submersion',
      `${debut} $M = ${it.set}$ ?`,
      `$${it.d}$`,
      [...it.extra, it.d + 1, it.d + 2, it.d - 1, it.N].filter((x) => x >= 1 && x !== it.d).map((x) => `$${x}$`),
      'Si $M = f^{-1}(\\{c\\})$ où $f : \\mathbb{R}^N \\to \\mathbb{R}^k$ est une submersion aux points de $M$, alors $\\dim M = N - k$.',
      it.h,
      it.sol,
      String(it.d), 'Saisir un nombre entier.'
    );
  },
_L3GDF_tangent() {
    const norm = (v) => {
      const g = v.filter((t) => t !== 0).map(Math.abs).reduce((s, t) => this.gcd(s, t));
      const lead = v.slice(0, 3).find((t) => t !== 0);
      const s = lead < 0 ? -1 : 1;
      return v.map((t) => (s * t) / g);
    };
    const eq = (v) => {
      const w = norm(v);
      return `$${this.poly([[w[0], 'x'], [w[1], 'y'], [w[2], 'z']])} = ${w[3]}$`;
    };
    const brut = (v) => `$${this.poly([[v[0], 'x'], [v[1], 'y'], [v[2], 'z']])} = ${v[3]}$`;
    let surf, pt, G, plan, distr, h2, calc;
    if (Math.random() < 0.7) {
      let a, b, c, d;
      do {
        [a, b, c] = [this.randNonZero(-4, 4), this.randNonZero(-4, 4), this.randNonZero(-4, 4)];
        pt = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
        d = a * pt[0] * pt[0] + b * pt[1] * pt[1] + c * pt[2] * pt[2];
      } while (d === 0 || pt.filter((t) => t !== 0).length < 2);
      surf = `${this.poly([[a, 'x^2'], [b, 'y^2'], [c, 'z^2']])} = ${d}`;
      G = [a * pt[0], b * pt[1], c * pt[2]];
      plan = [...G, d];
      distr = [[...G, 2 * d], [...G, 0], [...G, -d], [pt[0], pt[1], pt[2], d], [2 * G[0], 2 * G[1], 2 * G[2], d], [G[1], G[0], G[2], d]];
      h2 = `Ici $\\nabla g(${pt[0]} ; ${pt[1]} ; ${pt[2]}) = ${this._L23_tup(G.map((t) => 2 * t))}$ : écris que le vecteur $(x ; y ; z) - p$ lui est orthogonal.`;
      calc = `Avec $g(x, y, z) = ${this.poly([[a, 'x^2'], [b, 'y^2'], [c, 'z^2']])}$, on a $\\nabla g = (${this.coefStr(2 * a, 'x')} ; ${this.coefStr(2 * b, 'y')} ; ${this.coefStr(2 * c, 'z')})$, non nul sur la surface (car $${d} \\neq 0$ impose $(x, y, z) \\neq 0$). L'équation $\\nabla g(p) \\cdot (X - p) = 0$, divisée par $2$, s'écrit ${brut(plan)}, car $p$ est sur la surface.`;
    } else {
      pt = [this.randNonZero(-3, 3), this.randNonZero(-3, 3), this.randNonZero(-3, 3)];
      const k = pt[0] * pt[1] * pt[2];
      surf = `xyz = ${k}`;
      G = [pt[1] * pt[2], pt[0] * pt[2], pt[0] * pt[1]];
      plan = [...G, 3 * k];
      distr = [[...G, k], [...G, 0], [...G, -3 * k], [pt[0], pt[1], pt[2], 3 * k], [G[2], G[1], G[0], 3 * k]];
      h2 = `Ici $\\nabla g(${pt[0]} ; ${pt[1]} ; ${pt[2]}) = ${this._L23_tup(G)}$ : le second membre de l'équation s'obtient en remplaçant $(x, y, z)$ par les coordonnées du point.`;
      calc = `Avec $g(x, y, z) = xyz$, on a $\\nabla g = (yz ; xz ; xy)$, non nul sur la surface (les trois coordonnées y sont non nulles). L'équation $\\nabla g(p) \\cdot (X - p) = 0$ s'écrit ${brut(plan)}, car chacun des trois produits vaut $${k}$ au point $p$.`;
    }
    const juste = eq(plan);
    const options = distr.map(eq).filter((x) => x !== juste);
    if (new Set(options).size < 3) return this._L3GDF_tangent();
    const final = brut(plan) === juste ? '' : ` Après simplification : ${juste}.`;
    return this.makeMcq('L3-GDF', 2, 'Plan tangent à une surface de niveau',
      'Déterminer l\'espace tangent à l\'aide du gradient',
      `Déterminer une équation du plan tangent à la surface d'équation $${surf}$ au point $p = (${pt[0]} ; ${pt[1]} ; ${pt[2]})$.`,
      juste,
      options,
      'Pour une surface $\\{g = c\\}$ de gradient non nul en $p$, le plan tangent en $p$ est orthogonal à $\\nabla g(p)$ et passe par $p$.',
      h2,
      `${calc}${final}`
    );
  },
_L3GDF_lagrange() {
    const v = this.randChoice(['cercle', 'cercle', 'droite', 'somme']);
    const h1 = 'Justifie d\'abord que l\'extremum existe (compacité ou coercivité). En un extremum sur $\\{g = c\\}$ où $\\nabla g \\neq 0$, on a $\\nabla f = \\lambda \\nabla g$.';
    const nb = (x) => `$${x}$`;
    if (v === 'cercle') {
      const [p, q, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
      const a = this.randChoice([1, -1]) * p, b = this.randChoice([1, -1]) * q, r = this.randInt(1, 5);
      const max = Math.random() < 0.5;
      const s = max ? 1 : -1, ans = s * r * c;
      return this._L23_mcq('L3-GDF', 3, 'Extrema liés',
        'Appliquer le théorème des extrema liés',
        `Déterminer le ${max ? 'maximum' : 'minimum'} de $f(x, y) = ${this.poly([[a, 'x'], [b, 'y']])}$ sur le cercle d'équation $x^2 + y^2 = ${r * r}$.`,
        nb(ans),
        [-ans, s * r * (p + q), s * c, s * r * r * c, 0].filter((x) => x !== ans).map(nb),
        h1,
        `La condition s'écrit $(${a} ; ${b}) = 2\\lambda (x ; y)$ : le point cherché est colinéaire à $(${a} ; ${b})$ et de norme $${r}$.`,
        `Le cercle est compact et $f$ est continue : les extrema sont atteints. Sur le cercle, $\\nabla g = 2(x ; y) \\neq 0$. La condition de Lagrange donne $(x ; y) = \\pm ${this.frac(r, c)}(${a} ; ${b})$, car $\\|(${a} ; ${b})\\| = ${c}$. En ces deux points, $f = \\pm ${this.frac(r, c)} \\times ${c * c} = \\pm ${r * c}$. Le ${max ? 'maximum' : 'minimum'} vaut donc $${ans}$.`,
        String(ans), 'Saisir un nombre entier.'
      );
    }
    if (v === 'droite') {
      const a = this.randNonZero(-4, 4), b = this.randNonZero(-4, 4), d = this.randNonZero(-8, 8), S = a * a + b * b;
      const D = d * d, g = this.gcd(D, S), exact = S / g === 1 ? String(D / g) : `${D / g}/${S / g}`;
      const ans = this.frac(D, S);
      return this._L23_mcq('L3-GDF', 3, 'Extrema liés',
        'Appliquer le théorème des extrema liés',
        `Déterminer le minimum de $f(x, y) = x^2 + y^2$ sur la droite d'équation $${this.poly([[a, 'x'], [b, 'y']])} = ${d}$.`,
        nb(ans),
        [this.frac(D, 2 * S), this.frac(2 * D, S), this.frac(D, (Math.abs(a) + Math.abs(b)) ** 2), this.frac(Math.abs(d), S), this.frac(D, S + 2), this.frac(S, D)].filter((x) => x !== ans && (/frac/.test(x) || !/frac/.test(ans))).map(nb),
        h1,
        `La condition s'écrit $2(x ; y) = \\lambda(${a} ; ${b})$ : pose $(x ; y) = \\mu(${a} ; ${b})$ et reporte dans l'équation de la droite.`,
        `La droite est fermée, non vide, et $f$ tend vers $+\\infty$ à l'infini : le minimum est atteint. Le gradient de la contrainte vaut $(${a} ; ${b}) \\neq 0$. La condition de Lagrange donne $(x ; y) = \\mu(${a} ; ${b})$, et la contrainte impose $${S}\\mu = ${d}$. Donc le minimum vaut $\\mu^2 \\times ${S} = ${g === 1 ? ans : `\\frac{${D}}{${S}} = ${ans}`}$ (c'est le carré de la distance de l'origine à la droite).`,
        exact, 'Saisir un entier ou une fraction a/b.'
      );
    }
    const k = this.randInt(1, 6), ans = k * k * k;
    return this._L23_mcq('L3-GDF', 3, 'Extrema liés',
      'Appliquer le théorème des extrema liés',
      `Déterminer le maximum de $f(x, y, z) = xyz$ sur l'ensemble $\\{(x, y, z) \\in \\mathbb{R}^3 : x, y, z \\ge 0 \\text{ et } x + y + z = ${3 * k}\\}$.`,
      nb(ans),
      [3 * ans, 27 * ans, k * k, 3 * k, 9 * k * k, ans + 1].filter((x) => x !== ans).map(nb),
      h1,
      'Sur le bord de l\'ensemble, le produit est nul : traite le cas $x, y, z > 0$, où la condition de Lagrange s\'écrit $yz = xz = xy$.',
      `L'ensemble est fermé et borné, donc compact, et $f$ est continue : le maximum est atteint. Si l'une des variables est nulle, $f = 0 < ${ans} = f(${k}, ${k}, ${k})$ : le maximum est donc atteint en un point où $x, y, z > 0$. La condition de Lagrange donne $yz = xz = xy$, d'où $x = y = z$ (en simplifiant par les variables, non nulles), soit $x = y = z = ${k}$. Le maximum vaut $${k}^3 = ${ans}$.`,
      String(ans), 'Saisir un nombre entier.'
    );
  },
_L3GDF_green() {
    const a = this.randNonZero(-5, 5);
    let b;
    do { b = this.randNonZero(-5, 5); } while (b === a);
    const p = this.randInt(-4, 4), q = this.randInt(-4, 4);
    const P = this.poly([[a, 'y'], [p, 'x']]), Q = this.poly([[b, 'x'], [q, 'y']]);
    const direct = Math.random() < 0.5;
    const s = direct ? 1 : -1, w = b - a;
    const sens = direct ? 'direct (trigonométrique)' : 'indirect (horaire)';
    const om = `$\\omega = (${P})\\,dx + (${Q})\\,dy$`;
    const h1 = 'Formule de Green-Riemann, pour le bord parcouru dans le sens direct : $\\oint_{\\partial D} P\\,dx + Q\\,dy = \\iint_D (\\partial_x Q - \\partial_y P)\\,dx\\,dy$.';
    const h2 = `Ici $\\partial_x Q - \\partial_y P = ${w}$ est constant : il reste à faire intervenir l'aire du domaine et le sens de parcours.`;
    const fin = direct ? 'Le sens est direct, la formule s\'applique telle quelle.' : 'Le sens est indirect, ce qui change le signe.';
    if (Math.random() < 0.5) {
      let m, n;
      do { m = this.randInt(1, 6); n = this.randInt(1, 6); } while (m * n === 1);
      const ans = s * w * m * n;
      return this._L23_mcq('L3-GDF', 4, 'Formule de Green-Riemann',
        'Calculer une circulation par la formule de Green-Riemann',
        `Soient ${om} et $\\gamma$ le bord du rectangle $[0 ; ${m}] \\times [0 ; ${n}]$, parcouru dans le sens ${sens}. Calculer $\\oint_\\gamma \\omega$.`,
        `$${ans}$`,
        [-ans, s * (a + b) * m * n, s * w * (m + n), 2 * ans, s * w, ans + m * n].filter((x) => x !== ans).map((x) => `$${x}$`),
        h1, h2,
        `$\\partial_x Q - \\partial_y P = ${b} - ${this.paren(a)} = ${w}$ et le rectangle a pour aire $${m * n}$. ${fin} Donc $\\oint_\\gamma \\omega = ${s === 1 ? '' : '-'}${this.paren(w)} \\times ${m * n} = ${ans}$.`,
        String(ans), 'Saisir un nombre entier.'
      );
    }
    const R = this.randInt(1, 5), R2 = R * R, c = s * w * R2;
    const pi = (x) => (x === 0 ? '0' : x === 1 ? '\\pi' : x === -1 ? '-\\pi' : `${x}\\pi`);
    return this.makeMcq('L3-GDF', 4, 'Formule de Green-Riemann',
      'Calculer une circulation par la formule de Green-Riemann',
      `Soient ${om} et $\\gamma$ le cercle de centre $O$ et de rayon $${R}$, parcouru dans le sens ${sens}. Calculer $\\oint_\\gamma \\omega$.`,
      `$${pi(c)}$`,
      [-c, s * (a + b) * R2, s * w * R, 2 * c, s * w * 2 * R].filter((x) => x !== c && x !== 0).map((x) => `$${pi(x)}$`),
      h1, h2,
      `$\\partial_x Q - \\partial_y P = ${b} - ${this.paren(a)} = ${w}$ et le disque a pour aire $${pi(R2)}$. ${fin} Donc $\\oint_\\gamma \\omega = ${s === 1 ? '' : '-'}${this.paren(w)} \\times ${pi(R2)} = ${pi(c)}$.`
    );
  },
_L3GDF_dform() {
    const a = this.randNonZero(-5, 5), b = this.randNonZero(-5, 5);
    const p = this.randInt(0, 3), q = this.randInt(1, 3), r = this.randInt(1, 3), s = this.randInt(0, 3);
    const x0 = this.randNonZero(-2, 2), y0 = this.randNonZero(-2, 2);
    const pow = (v, e) => (e === 0 ? '' : e === 1 ? v : `${v}^${e}`);
    const mono = (c, e1, e2) => this.poly([[c, pow('x', e1) + pow('y', e2)]]);
    const dxQ = b * r * x0 ** (r - 1) * y0 ** s, dyP = a * q * x0 ** p * y0 ** (q - 1);
    const ans = dxQ - dyP;
    const faux = s > 0 || p > 0 ? b * s * (s > 0 ? x0 ** r * y0 ** (s - 1) : 0) - a * p * (p > 0 ? x0 ** (p - 1) * y0 ** q : 0) : ans + 2;
    const dist = [dxQ + dyP, -ans, dxQ, -dyP, faux].filter((x) => x !== ans);
    if (new Set(dist).size < 3) return this._L3GDF_dform();
    if ([b * r, a * q].some((c) => Math.abs(c) === Math.abs(ans))) return this._L3GDF_dform();
    return this._L23_mcq('L3-GDF', 4, 'Différentielle extérieure d\'une 1-forme',
      'Calculer $d\\omega = (\\partial_x Q - \\partial_y P)\\,dx \\wedge dy$',
      `Sur $\\mathbb{R}^2$, soit la $1$-forme $\\omega = (${mono(a, p, q)})\\,dx + (${mono(b, r, s)})\\,dy$. On écrit $d\\omega = h(x, y)\\,dx \\wedge dy$. Que vaut $h(${x0}, ${y0})$ ?`,
      `$${ans}$`,
      dist.map((x) => `$${x}$`),
      'Pour $\\omega = P\\,dx + Q\\,dy$, on a $d\\omega = (\\partial_x Q - \\partial_y P)\\,dx \\wedge dy$, car $dx \\wedge dx = dy \\wedge dy = 0$ et $dy \\wedge dx = -dx \\wedge dy$.',
      `Ici $\\partial_x Q = ${mono(b * r, r - 1, s)}$ et $\\partial_y P = ${mono(a * q, p, q - 1)}$ : il reste à évaluer au point demandé.`,
      `$\\partial_x Q = ${mono(b * r, r - 1, s)}$ et $\\partial_y P = ${mono(a * q, p, q - 1)}$. Au point $(${x0} ; ${y0})$, ces dérivées valent $${dxQ}$ et $${dyP}$, donc $h(${x0}, ${y0}) = ${dxQ} - ${this.paren(dyP)} = ${ans}$.`,
      String(ans), 'Saisir un nombre entier.'
    );
  },
_L3GDF_planeI() {
    const u = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)], v = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)];
    if (u.every((x) => x === 0) || v.every((x) => x === 0)) return this._L3GDF_planeI();
    const d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const E = d(u, u), F = d(u, v), G = d(v, v);
    if (E * G - F * F === 0) return this._L3GDF_planeI();
    const comp = [0, 1, 2].map((i) => this.poly([[u[i], 'u'], [v[i], 'v']]));
    const T = (a) => `$(E ; F ; G) = ${this._L23_tup(a)}$`;
    return this._L23_mcq('L3-GDF', 1, 'Première forme fondamentale d\'un plan paramétré',
      'Calculer $E = \\|X_u\\|^2$, $F = \\langle X_u, X_v \\rangle$, $G = \\|X_v\\|^2$',
      `Soit la nappe $X(u, v) = (${comp.join(', ')})$. Calculer les coefficients $(E ; F ; G)$ de sa première forme fondamentale.`,
      T([E, F, G]), [T([G, F, E]), T([E, 2 * F, G]), T([E, -F, G]), T([E + 1, F, G])].filter((x) => x !== T([E, F, G])),
      '$X_u$ et $X_v$ sont les dérivées partielles de $X$ ; ici elles sont constantes.',
      '$I = E \\, du^2 + 2F \\, du \\, dv + G \\, dv^2$.',
      `$X_u = ${this._L2_tuple(u)}$, $X_v = ${this._L2_tuple(v)}$ : $E = ${E}$, $F = ${F}$, $G = ${G}$.`,
      `(${E};${F};${G})`, 'Saisir (E;F;G).'
    );
  },
_L3GDF_area() {
    const [a0, b0, r] = this.randChoice([[2, 2, 3], [4, 8, 9], [8, 4, 9], [2, 4, 0], [4, 2, 0]]).map((x) => x);
    if (r === 0) return this._L3GDF_area();
    const a = a0 * this.randChoice([1, -1]), b = b0 * this.randChoice([1, -1]);
    const m = this.randInt(1, 4), n = this.randInt(1, 4);
    const ans = m * n * r;
    return this.makeMcq('L3-GDF', 2, 'Aire d\'un morceau de surface',
      'Calculer $\\iint \\sqrt{EG - F^2} \\, du \\, dv$',
      `Calculer l'aire de la portion du plan $z = ${this.poly([[a, 'x'], [b, 'y']])}$ située au-dessus du rectangle $[0 ; ${m}] \\times [0 ; ${n}]$.`,
      `$\\mathcal{A} = ${ans}$`,
      [m * n, m * n * r * r, m * n * (Math.abs(a) + Math.abs(b) + 1), m * n * (r + 1)].filter((x) => x !== ans).map((x) => `$\\mathcal{A} = ${x}$`),
      'Pour un graphe $z = f(x, y)$ : $EG - F^2 = 1 + f_x^2 + f_y^2$.',
      `Ici $1 + f_x^2 + f_y^2 = 1 + ${a * a} + ${b * b}$ est constant.`,
      `$\\sqrt{1 + ${a * a} + ${b * b}} = ${r}$, donc $\\mathcal{A} = ${r} \\times ${m} \\times ${n} = ${ans}$.`
    );
  },
_L3GDF_second() {
    const a = this.randNonZero(-3, 3), b = this.randInt(-4, 4), c = this.randNonZero(-3, 3);
    const T = (v) => `$(L ; M ; N) = ${this._L23_tup(v)}$`;
    return this._L23_mcq('L3-GDF', 3, 'Deuxième forme fondamentale en un point critique',
      'Calculer $L, M, N$ pour un graphe en un point où le plan tangent est horizontal',
      `Soit la surface $z = ${this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']])}$, paramétrée par $X(x, y) = (x, y, z(x, y))$, et $n$ la normale unitaire orientée vers les $z$ croissants. Donner les coefficients $(L ; M ; N)$ de la deuxième forme fondamentale à l'origine.`,
      T([2 * a, b, 2 * c]), [T([a, b, c]), T([2 * a, 2 * b, 2 * c]), T([2 * c, b, 2 * a]), T([-2 * a, -b, -2 * c])].filter((x) => x !== T([2 * a, b, 2 * c])),
      'À l\'origine, $\\nabla z = 0$ : $n = (0, 0, 1)$ et $E = G = 1$, $F = 0$.',
      '$L = \\langle X_{xx}, n \\rangle = z_{xx}$, $M = z_{xy}$, $N = z_{yy}$.',
      `$z_{xx} = ${2 * a}$, $z_{xy} = ${b}$, $z_{yy} = ${2 * c}$, donc $(L ; M ; N) = ${this._L23_tup([2 * a, b, 2 * c])}$ ; la courbure de Gauss en $0$ vaut $LN - M^2 = ${4 * a * c - b * b}$.`,
      `(${2 * a};${b};${2 * c})`, 'Saisir (L;M;N).'
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-GDF"] = "ea8663";
