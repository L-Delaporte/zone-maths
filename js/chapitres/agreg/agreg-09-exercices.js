// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_GPR(tier) {
    const more = this._L23_more('L3GPR', tier);
    if (more) return more;
    const C = 'L3-GPR';
    const pt = (x, y) => `\\left(${x} ; ${y}\\right)`;
    if (tier === 1) {
      const ox = this.randInt(-4, 4);
      const oy = this.randInt(-4, 4);
      let mx;
      let my;
      do { mx = this.randInt(-5, 5); my = this.randInt(-5, 5); } while (mx === ox && my === oy);
      const half = Math.random() < 0.25 && (mx - ox) % 2 === 0 && (my - oy) % 2 === 0;
      const k = half ? this.randChoice([1, -1]) / 2 : this.randChoice([-3, -2, -1, 2, 3]);
      const pt = (x, y) => `\\left(${this.frac(Math.round(x * 2), 2)} ; ${this.frac(Math.round(y * 2), 2)}\\right)`;
      const img = (kk) => pt(ox + kk * (mx - ox), oy + kk * (my - oy));
      const ktex = this.frac(Math.round(k * 2), 2);
      return this.makeMcq(C, 1, 'Image d\'un point par une homothétie',
        'Utiliser $\\overrightarrow{\\Omega M\'} = k\\,\\overrightarrow{\\Omega M}$',
        `Dans le plan rapporté à un repère, on considère l'homothétie $h$ de centre $\\Omega${pt(ox, oy)}$ et de rapport $k = ${ktex}$. Quelles sont les coordonnées de l'image $M'$ du point $M${pt(mx, my)}$ ?`,
        `$M'${img(k)}$`,
        [`$M'${pt(k * mx, k * my)}$`, `$M'${img(-k)}$`, `$M'${pt(mx + k * (mx - ox), my + k * (my - oy))}$`, `$M'${pt(ox + k * mx, oy + k * my)}$`, `$M'${img(k + 1)}$`],
        "Par définition, $\\overrightarrow{\\Omega M'} = k\\,\\overrightarrow{\\Omega M}$.",
        `Calcule $\\overrightarrow{\\Omega M} = ${pt(mx - ox, my - oy)}$.`,
        `$\\overrightarrow{\\Omega M} = ${pt(mx - ox, my - oy)}$ donc $\\overrightarrow{\\Omega M'} = ${pt(k * (mx - ox), k * (my - oy))}$ et $M'${img(k)}$.`);
    }
    if (tier === 2) {
      let w;
      do { w = [this.randInt(-2, 5), this.randInt(-2, 5), this.randInt(-2, 5)]; } while (w[0] + w[1] + w[2] === 0 || w.some((x) => x === 0));
      const P = [0, 1, 2].map(() => [this.randInt(-5, 5), this.randInt(-5, 5)]);
      const s = w[0] + w[1] + w[2];
      const sx = w[0] * P[0][0] + w[1] * P[1][0] + w[2] * P[2][0];
      const sy = w[0] * P[0][1] + w[1] * P[1][1] + w[2] * P[2][1];
      const ans = `$G${pt(this.frac(sx, s), this.frac(sy, s))}$`;
      const names = ['A', 'B', 'C'];
      return this.makeMcq(C, 2, 'Barycentre de trois points pondérés',
        'Calculer les coordonnées d\'un barycentre',
        `On considère $A${pt(...P[0])}$, $B${pt(...P[1])}$ et $C${pt(...P[2])}$. Quelles sont les coordonnées du barycentre $G$ de $(A, ${w[0]})$, $(B, ${w[1]})$, $(C, ${w[2]})$ ?`,
        ans,
        [`$G${pt(sx, sy)}$`, `$G${pt(this.frac(P[0][0] + P[1][0] + P[2][0], 3), this.frac(P[0][1] + P[1][1] + P[2][1], 3))}$`, `$G${pt(this.frac(sx, 3), this.frac(sy, 3))}$`, `$G${pt(this.frac(sy, s), this.frac(sx, s))}$`, `$G${pt(this.frac(-sx, s), this.frac(-sy, s))}$`],
        `La somme des poids vaut $${s} \\neq 0$, donc le barycentre existe.`,
        '$x_G = \\frac{\\alpha x_A + \\beta x_B + \\gamma x_C}{\\alpha + \\beta + \\gamma}$, de même pour $y_G$.',
        `$x_G = \\frac{${names.map((n, i) => `${this.paren(w[i])} \\times ${this.paren(P[i][0])}`).join(' + ')}}{${s}} = ${this.frac(sx, s)}$ et $y_G = \\frac{${names.map((n, i) => `${this.paren(w[i])} \\times ${this.paren(P[i][1])}`).join(' + ')}}{${s}} = ${this.frac(sy, s)}$.`);
    }
    if (tier === 3) {
      const k = this.randInt(1, 9);
      let x;
      let y;
      do { x = this.randInt(-4, 4); y = this.randInt(-4, 4); } while ((x === 0 && y === 0) || Math.abs(x) === Math.abs(y));
      const s = x * x + y * y;
      const ans = `$M'${pt(this.frac(k * x, s), this.frac(k * y, s))}$`;
      return this.makeMcq(C, 3, 'Image d\'un point par une inversion',
        'Utiliser $\\overrightarrow{OM\'} = \\frac{k}{OM^2}\\overrightarrow{OM}$',
        `Soit $i$ l'inversion de centre $O$ (origine) et de puissance $k = ${k}$. Quelles sont les coordonnées de l'image $M'$ de $M${pt(x, y)}$ ?`,
        ans,
        [`$M'${pt(this.frac(s * x, k), this.frac(s * y, k))}$`, `$M'${pt(k * x, k * y)}$`, `$M'${pt(this.frac(-k * x, s), this.frac(-k * y, s))}$`, `$M'${pt(this.frac(k * y, s), this.frac(k * x, s))}$`, `$M'${pt(this.frac(x, k), this.frac(y, k))}$`],
        "$M'$ est sur la demi-droite $[OM)$ et $OM \\times OM' = k$.",
        `Calcule $OM^2 = ${s}$.`,
        `$OM^2 = ${this.paren(x)}^2 + ${this.paren(y)}^2 = ${s}$, donc $\\overrightarrow{OM'} = ${this.frac(k, s)}\\,\\overrightarrow{OM}$, d'où $M'${pt(this.frac(k * x, s), this.frac(k * y, s))}$.`);
    }
    const def = '$[a, b ; c, d] = \\frac{(c - a)(d - b)}{(c - b)(d - a)}$';
    const df = (u, v) => (v === 0 ? String(u) : `${u} ${this.formatSign(-v)}`);
    let a;
    let b;
    let c;
    do { [a, b, c] = this.pickDistinct([-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8], 3); } while (2 * c === a + b);
    if (Math.random() < 0.6) {
      const num = b * (c - a) + a * (c - b);
      const den = 2 * c - a - b;
      const ans = this.frac(num, den);
      return this.makeMcq(C, 4, 'Conjugué harmonique sur une droite projective',
        'Résoudre $[a, b ; c, d] = -1$',
        `Sur une droite affine, les points $A$, $B$, $C$ ont pour abscisses $${a}$, $${b}$, $${c}$. On note ${def} le birapport de quatre abscisses. Quelle est l'abscisse $d$ du conjugué harmonique $D$ de $C$ par rapport à $A$ et $B$, c'est-à-dire tel que $[a, b ; c, d] = -1$ ?`,
        `$d = ${ans}$`,
        [`$d = ${this.frac(-num, den)}$`, `$d = ${this.frac(a + b, 2)}$`, `$d = ${a + b - c}$`, `$d = ${this.frac(b * (c - a), den)}$`, `$d = ${this.frac(b * (c - a) - a * (c - b), den)}$`],
        'Écris $(c - a)(d - b) = -(c - b)(d - a)$ et isole $d$.',
        '$d$ intervient linéairement : l\'équation est du premier degré.',
        `L'égalité $(${df(c, a)})(${df('d', b)}) = -(${df(c, b)})(${df('d', a)})$ donne $${this.coefStr(den, 'd')} = ${num}$, d'où $d = ${ans}$.`);
    }
    let d;
    do { d = this.randInt(-6, 9); } while ([a, b, c].includes(d));
    const num = (c - a) * (d - b);
    const den = (c - b) * (d - a);
    const ans = this.frac(num, den);
    return this.makeMcq(C, 4, 'Calcul d\'un birapport',
      'Calculer un birapport de quatre points alignés',
      `Sur une droite affine, quatre points ont pour abscisses $a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$. Avec la convention ${def}, calculer $[a, b ; c, d]$.`,
      `$[a, b ; c, d] = ${ans}$`,
      [this.frac(den, num), this.frac(-num, den), this.frac((c - a) * (d - a), (c - b) * (d - b)), this.frac(num + den, den), this.frac(num - den, den)].map((v) => `$[a, b ; c, d] = ${v}$`),
      'Remplace directement dans la formule.',
      'Attention aux signes des différences.',
      `$[a, b ; c, d] = \\frac{(${df(c, a)})(${df(d, b)})}{(${df(c, b)})(${df(d, a)})} = \\frac{${this.paren(c - a)} \\times ${this.paren(d - b)}}{${this.paren(c - b)} \\times ${this.paren(d - a)}} = ${ans}$.`);
  },
_L3GPR_fams(tier) {
    return { 1: [this._L3GPR_homComp, this._L3GPR_affCentre], 2: [this._L3GPR_bary, this._L3GPR_affFix], 3: [this._L3GPR_homog, this._L3GPR_invDroite], 4: [this._L3GPR_homog2] }[tier];
  },
_L3GPR_homComp() {
    let k1, k2;
    do { k1 = this.randChoice([-3, -2, 2, 3, 4]); k2 = this.randChoice([-2, -1, 2, 3, this.frac(1, 2)]); } while (k1 * (typeof k2 === 'string' ? 0.5 : k2) === 1);
    const k2v = typeof k2 === 'string' ? 0.5 : k2;
    const r = k1 * k2v;
    const ans = Number.isInteger(r) ? String(r) : this.frac(Math.round(r * 2), 2);
    return this.makeMcq('L3-GPR', 1, 'Composée de deux homothéties',
      'Composer des homothéties de centres distincts',
      `Soit $h_1$ l'homothétie de centre $A$ et de rapport $${k1}$, et $h_2$ celle de centre $B \\neq A$ et de rapport $${k2}$. La composée $h_1 \\circ h_2$ est ici une homothétie : quel est son rapport $k$ ?`,
      `$k = ${ans}$`,
      [this.frac(2 * k1 + Math.round(2 * k2v), 2), String(k1), String(-k1), this.frac(-Math.round(2 * r), 2), this.frac(Math.round(2 * r) + 2, 2), this.frac(Math.round(2 * r) - 2, 2)].filter((x) => x !== ans).map((x) => `$k = ${x}$`),
      'La partie linéaire d\'une homothétie de rapport $k$ est $k \\, \\mathrm{Id}$.',
      'La partie linéaire d\'une composée est la composée des parties linéaires.',
      `La partie linéaire de $h_1 \\circ h_2$ est $${k1} \\times ${this.paren(k2)} \\, \\mathrm{Id} = ${ans} \\, \\mathrm{Id}$ avec $${ans} \\neq 1$ : c'est une homothétie de rapport $${ans}$.`
    );
  },
_L3GPR_affCentre() {
    const k = this.randChoice([-3, -2, -1, 2, 3, 4, 5]);
    let p, q;
    do { p = this.randInt(-6, 6); q = this.randInt(-6, 6); } while (p === 0 && q === 0);
    const d = 1 - k;
    const T = (u, v) => `$\\Omega\\left(${u} ; ${v}\\right)$`;
    const fx = this.poly([[k, 'x'], [p, '']]);
    const fy = this.poly([[k, 'y'], [q, '']]);
    const cx = this.frac(p, d), cy = this.frac(q, d);
    return this._L23_mcq('L3-GPR', 1, 'Centre d\'une homothétie donnée en coordonnées',
      'Trouver le point fixe d\'une application affine de partie linéaire $k\\,\\mathrm{Id}$',
      `Dans le plan rapporté à un repère, l'application affine $f$ est définie par $f(x ; y) = \\left(${fx} ; ${fy}\\right)$. Sa partie linéaire est $${k}\\,\\mathrm{Id}$ avec $${k} \\neq 1$ : $f$ est donc une homothétie. Quelles sont les coordonnées de son centre $\\Omega$ ?`,
      T(cx, cy),
      [T(this.frac(-p, d), this.frac(-q, d)), T(this.frac(p, k), this.frac(q, k)), T(cy, cx), T(p, q), T(this.frac(-p, k), this.frac(-q, k))].filter((x) => x !== T(cx, cy)),
      'Le centre d\'une homothétie est son unique point fixe : résous $f(x ; y) = (x ; y)$.',
      `La première équation s'écrit $x = ${fx}$.`,
      `$x = ${fx} \\iff ${this.coefStr(d, 'x')} = ${p}$, donc $x = ${cx}$. De même $${this.coefStr(d, 'y')} = ${q}$, donc $y = ${cy}$. Le centre est $\\Omega\\left(${cx} ; ${cy}\\right)$.`,
      `(${this._L23_fin(p, d)};${this._L23_fin(q, d)})`, 'Saisir (x;y), fractions acceptées.'
    );
  },
_L3GPR_affFix() {
    let a, b, c, d, e, g, D;
    do {
      a = this.randInt(-2, 3); b = this.randInt(-2, 2); c = this.randInt(-2, 2); d = this.randInt(-2, 3);
      e = this.randInt(-5, 5); g = this.randInt(-5, 5);
      D = (a - 1) * (d - 1) - b * c;
    } while (D === 0 || (b === 0 && c === 0) || (e === 0 && g === 0));
    const X = -e * (d - 1) + b * g;
    const Y = -(a - 1) * g + c * e;
    const T = (u, v) => `$\\left(${u} ; ${v}\\right)$`;
    const xs = this.frac(X, D), ys = this.frac(Y, D);
    const f1 = this.poly([[a, 'x'], [b, 'y'], [e, '']]);
    const f2 = this.poly([[c, 'x'], [d, 'y'], [g, '']]);
    return this._L23_mcq('L3-GPR', 2, 'Point fixe d\'une application affine',
      'Résoudre $(A - I_2)X = -B$',
      `Dans le plan rapporté à un repère, l'application affine $f$ est définie par $f(x ; y) = \\left(${f1} ; ${f2}\\right)$. On admet que $1$ n'est pas valeur propre de sa partie linéaire. Quelles sont les coordonnées de l'unique point fixe de $f$ ?`,
      T(xs, ys),
      [T(ys, xs), T(this.frac(-X, D), this.frac(-Y, D)), T(e, g), T(this.frac(X, D), this.frac(-Y, D)), T(this.frac(-e, 1), this.frac(-g, 1))].filter((x) => x !== T(xs, ys)),
      'Un point fixe vérifie $f(x ; y) = (x ; y)$, ce qui donne un système linéaire de matrice $A - I_2$, où $A$ est la matrice de la partie linéaire de $f$.',
      `Ici $\\det(A - I_2) = ${D} \\neq 0$, donc le système admet une unique solution.`,
      `Le système s'écrit $\\begin{cases} ${this.poly([[a - 1, 'x'], [b, 'y']])} = ${-e} \\\\ ${this.poly([[c, 'x'], [d - 1, 'y']])} = ${-g} \\end{cases}$, de déterminant $${D}$. Les formules de Cramer donnent $x = ${xs}$ et $y = ${ys}$.`,
      `(${this._L23_fin(X, D)};${this._L23_fin(Y, D)})`, 'Saisir (x;y), fractions acceptées.'
    );
  },
_L3GPR_invDroite() {
    const k = this.randInt(1, 12);
    const h = this.randNonZero(-6, 6);
    const surX = Math.random() < 0.5;
    const eq = surX ? `x = ${h}` : `y = ${h}`;
    const C = (v) => (surX ? `\\left(${v} ; 0\\right)` : `\\left(0 ; ${v}\\right)`);
    const Cswap = (v) => (surX ? `\\left(0 ; ${v}\\right)` : `\\left(${v} ; 0\\right)`);
    const cv = this.frac(k, 2 * h);
    const T = (s) => `$I${s}$`;
    const ans = T(C(cv));
    const ex = surX ? `(${this._L23_fin(k, 2 * h)};0)` : `(0;${this._L23_fin(k, 2 * h)})`;
    return this._L23_mcq('L3-GPR', 3, 'Image d\'une droite par une inversion',
      'Utiliser le cercle de diamètre $[OH\']$',
      `Dans le plan rapporté à un repère orthonormé d'origine $O$, soit $i$ l'inversion de centre $O$ et de puissance $k = ${k}$, et $D$ la droite d'équation $${eq}$. L'image de $D$ par $i$ est un cercle privé de $O$. Quelles sont les coordonnées de son centre $I$ ?`,
      ans,
      [T(C(this.frac(k, h))), T(C(this.frac(-k, 2 * h))), T(Cswap(cv)), T(C(this.frac(2 * h, k))), T(C(this.frac(k, 4 * h)))].filter((x) => x !== ans),
      'Soit $H$ le projeté orthogonal de $O$ sur $D$ et $H\'$ son image : l\'image de $D$ est le cercle de diamètre $[OH\']$, privé de $O$.',
      `Ici $H${C(h)}$ et $OH = ${Math.abs(h)}$.`,
      `$H${C(h)}$ et $OH' = \\frac{k}{OH} = ${this.frac(k, Math.abs(h))}$ avec $H'$ sur $[OH)$, donc $H'${C(this.frac(k, h))}$. Le centre est le milieu de $[OH']$ : $I${C(cv)}$.`,
      ex, 'Saisir (x;y), fractions acceptées.'
    );
  },
_L3GPR_bary() {
    const A = [this.randInt(-3, 3), this.randInt(-3, 3)];
    const B = [A[0] + this.randInt(2, 5), A[1] + this.randInt(-2, 2)];
    const Cc = [A[0] + this.randInt(-2, 2), A[1] + this.randInt(2, 5)];
    const det = (B[0] - A[0]) * (Cc[1] - A[1]) - (B[1] - A[1]) * (Cc[0] - A[0]);
    if (det === 0) return this._L3GPR_bary();
    let w;
    do { w = [this.randInt(1, 4), this.randInt(1, 4), this.randInt(0, 3)]; } while (false);
    const s = w[0] + w[1] + w[2];
    const P = [0, 1].map((i) => this.frac(w[0] * A[i] + w[1] * B[i] + w[2] * Cc[i], s));
    const T = (v) => `$(\\alpha ; \\beta ; \\gamma) = ${this._L23_tup(v)}$`;
    const g = w.map((x) => this.frac(x, s));
    return this._L23_mcq('L3-GPR', 2, 'Coordonnées barycentriques d\'un point',
      'Résoudre $P = \\alpha A + \\beta B + \\gamma C$ avec $\\alpha + \\beta + \\gamma = 1$',
      `Dans le plan, soit $A(${A.join(' ; ')})$, $B(${B.join(' ; ')})$, $C(${Cc.join(' ; ')})$ et $P\\left(${P.join(' ; ')}\\right)$. Déterminer les coordonnées barycentriques normalisées $(\\alpha ; \\beta ; \\gamma)$ de $P$ dans le repère $(A, B, C)$.`,
      T(g), [T([g[1], g[0], g[2]]), T([g[2], g[1], g[0]]), T(w), T([g[0], g[2], g[1]])].filter((x) => x !== T(g)),
      '$P = \\alpha A + \\beta B + \\gamma C$ avec $\\alpha + \\beta + \\gamma = 1$, soit $\\overrightarrow{AP} = \\beta \\overrightarrow{AB} + \\gamma \\overrightarrow{AC}$.',
      'Résous le système $2 \\times 2$ en $(\\beta, \\gamma)$, puis $\\alpha = 1 - \\beta - \\gamma$.',
      `$\\overrightarrow{AB} = (${B[0] - A[0]} ; ${B[1] - A[1]})$, $\\overrightarrow{AC} = (${Cc[0] - A[0]} ; ${Cc[1] - A[1]})$ ; la résolution donne $\\beta = ${g[1]}$, $\\gamma = ${g[2]}$ et $\\alpha = ${g[0]}$.`,
      `(${w.map((x) => this._L23_fin(x, s)).join(';')})`, 'Saisir (α;β;γ), fractions acceptées.'
    );
  },
_L3GPR_homog() {
    let l1, l2, P;
    do {
      l1 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-4, 4)];
      l2 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-4, 4)];
      P = [l1[1] * l2[2] - l1[2] * l2[1], l1[2] * l2[0] - l1[0] * l2[2], l1[0] * l2[1] - l1[1] * l2[0]];
    } while (P[2] === 0 || (l1[0] === 0 && l1[1] === 0) || (l2[0] === 0 && l2[1] === 0));
    const T = (u, v) => `$(x ; y) = ${this._L23_tup([u, v])}$`;
    const xs = this.frac(P[0], P[2]), ys = this.frac(P[1], P[2]);
    const eq = (l) => `${this.poly([[l[0], 'x'], [l[1], 'y'], [l[2], 'z']])} = 0`;
    return this._L23_mcq('L3-GPR', 3, 'Intersection de deux droites en coordonnées homogènes',
      'Calculer un point d\'intersection par produit vectoriel',
      `Dans le plan projectif réel, on considère les droites $D_1 : ${eq(l1)}$ et $D_2 : ${eq(l2)}$ (coordonnées homogènes $[x : y : z]$). Leur point d'intersection est à distance finie : donner ses coordonnées affines $(x ; y)$ dans la carte $z = 1$.`,
      T(xs, ys), [T(ys, xs), T(this.frac(-P[0], P[2]), this.frac(-P[1], P[2])), T(P[0], P[1]), T(xs, this.frac(-P[1], P[2]))].filter((x) => x !== T(xs, ys)),
      'Le point d\'intersection de deux droites $[a : b : c]$ et $[a\' : b\' : c\']$ est donné par leur produit vectoriel.',
      'Une fois $[X : Y : Z]$ obtenu avec $Z \\neq 0$, divise par $Z$.',
      `$${this._L2_tuple(l1)} \\wedge ${this._L2_tuple(l2)} = ${this._L2_tuple(P)}$, donc l'intersection est $[${P.join(' : ')}]$, soit $(x ; y) = ${this._L23_tup([xs, ys])}$.`,
      `(${this._L23_fin(P[0], P[2])};${this._L23_fin(P[1], P[2])})`, 'Saisir (x;y), fractions acceptées.'
    );
  },
_L3GPR_homog2() {
    let a, b, c, d, t;
    do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); c = this.randNonZero(-3, 3); d = this.randInt(-4, 4); t = this.randInt(-3, 3); } while (a * d - b * c === 0 || c * t + d === 0 || a === 0);
    const h = this._cp_q(a * t + b, c * t + d), inf = this._cp_q(a, c), pole = this._cp_q(-d, c);
    const num = this.poly([[a, 'z'], [b, '']]), den = this.poly([[c, 'z'], [d, '']]);
    return this.makeExact('L3-GPR', 4, 'Homographie de la droite projective',
      'Calculer avec une homographie de $\\mathbb{P}^1(\\mathbb{R}) = \\mathbb{R} \\cup \\{\\infty\\}$',
      `Sur la droite projective réelle $\\mathbb{P}^1(\\mathbb{R}) = \\mathbb{R} \\cup \\{\\infty\\}$, on considère l'homographie $h(z) = \\frac{${num}}{${den}}$. Donner le triplet $(h(${t}) ; h(\\infty) ; z_0)$, où $z_0$ est l'unique point tel que $h(z_0) = \\infty$.`,
      `(${h};${inf};${pole})`,
      'En coordonnées homogènes, $h$ est donnée par la matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ ; avec $c \\neq 0$, $h(\\infty) = \\frac{a}{c}$ (limite en l\'infini) et $h\\left(-\\frac{d}{c}\\right) = \\infty$ (annulation du dénominateur).',
      `Ici $a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$ ; pour $h(${t})$, le dénominateur vaut $${c * t + d}$.`,
      `$h(${t}) = ${this.frac(a * t + b, c * t + d)}$, $h(\\infty) = \\frac{a}{c} = ${this.frac(a, c)}$ et $z_0 = -\\frac{d}{c} = ${this.frac(-d, c)}$ (racine du dénominateur ; $ad - bc = ${a * d - b * c} \\neq 0$, donc le numérateur ne s'y annule pas). Réponse : $(${this.frac(a * t + b, c * t + d)} ; ${this.frac(a, c)} ; ${this.frac(-d, c)})$.`,
      { instruction: 'Saisir le triplet sous la forme (a;b;c), avec des fractions irréductibles, par exemple (1/2;-3;2).' }
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-09': ['L3-GPR']
};
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-09"] = "f181bc";
