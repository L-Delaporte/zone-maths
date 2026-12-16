// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_CRB(tier) {
    const more = this._L23_more('L2CRB', tier);
    if (more) return more;
    if (tier === 1) {
      const a = this.randNonZero(-3, 4), b = this.randInt(-3, 3), c = this.randNonZero(-3, 4);
      const p = this.randInt(1, 3), q = this.randInt(1, 3), t0 = this.randNonZero(-2, 2);
      const vx = a * p * t0 ** (p - 1), vy = c * q * t0 ** (q - 1);
      const x = this.poly([[a, this.pow('t', p)], [b, '']]), y = this.coefStr(c, this.pow('t', q));
      const ansF = (u, v) => `$\\gamma'(${t0}) = (${u}, ${v})$`;
      return this._L23_mcq('L2-CRB', 1, 'Vecteur vitesse d\'un arc paramétré',
        'Dériver composante par composante',
        `Soit l'arc $\\gamma(t) = (${x}, ${y})$. Calculer le vecteur vitesse $\\gamma'(${t0})$.`,
        ansF(vx, vy),
        [ansF(a * t0 ** p + b, c * t0 ** q), ansF(vy, vx), ansF(a * t0 ** (p - 1), c * t0 ** (q - 1)), ansF(vx + b, vy), ansF(-vx, vy)],
        '$\\gamma\'(t) = (x\'(t), y\'(t))$.',
        `$x'(t) = ${p === 1 ? a : this.coefStr(a * p, this.pow('t', p - 1))}$ et $y'(t) = ${q === 1 ? c : this.coefStr(c * q, this.pow('t', q - 1))}$.`,
        `$\\gamma'(t) = (${p === 1 ? a : this.coefStr(a * p, this.pow('t', p - 1))}, ${q === 1 ? c : this.coefStr(c * q, this.pow('t', q - 1))})$, donc ${ansF(vx, vy)}.`,
        `(${vx};${vy})`, 'Saisir les coordonnées (x;y) du vecteur vitesse.'
      );
    }
    if (tier === 2) {
      const [a, b, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]]);
      const k = this.randInt(1, 3);
      const L = 2 * k * c;
      const end = k === 1 ? '2\\pi' : `${2 * k}\\pi`;
      return this.makeMcq('L2-CRB', 2, 'Longueur d\'une hélice',
        'Calculer $L = \\int \\|\\gamma\'(t)\\| \\, dt$',
        `Calculer la longueur de l'hélice $\\gamma(t) = (${a}\\cos t, ${a}\\sin t, ${b}t)$ pour $t \\in [0 ; ${end}]$.`,
        `$L = ${L}\\pi$`,
        [`$L = ${2 * k * (a + b)}\\pi$`, `$L = ${k * c}\\pi$`, `$L = ${2 * k * c * c}\\pi$`, `$L = ${2 * k * a}\\pi$`],
        '$L = \\int_a^b \\|\\gamma\'(t)\\| \\, dt$.',
        `$\\gamma'(t) = (-${a}\\sin t, ${a}\\cos t, ${b})$.`,
        `$\\|\\gamma'(t)\\| = \\sqrt{${a * a}\\sin^2 t + ${a * a}\\cos^2 t + ${b * b}} = \\sqrt{${a * a + b * b}} = ${c}$, constante. Donc $L = ${c} \\times ${end} = ${L}\\pi$.`
      );
    }
    if (tier === 3) {
      const fam = this.randChoice(['helix', 'circle', 'parab']);
      if (fam === 'helix') {
        const a = this.randInt(1, 4), b = this.randInt(1, 4);
        const ans = this.frac(a, a * a + b * b);
        return this.makeMcq('L2-CRB', 3, 'Courbure d\'une hélice',
          'Utiliser $\\kappa = \\frac{\\|\\gamma\' \\wedge \\gamma\'\'\\|}{\\|\\gamma\'\\|^3}$',
          `Calculer la courbure de l'hélice $\\gamma(t) = (${this.coefStr(a, '\\cos t')}, ${this.coefStr(a, '\\sin t')}, ${this.coefStr(b, 't')})$.`,
          `$\\kappa = ${ans}$`,
          [this.frac(b, a * a + b * b), this.frac(1, a), this.frac(a * a, a * a + b * b), this.frac(a, b), this.frac(a + b, a * a + b * b), this.frac(a, (a * a + b * b) ** 2), this.frac(a, a * a + b * b + 1), `\\frac{1}{\\sqrt{${a * a + b * b}}}`].map((x) => `$\\kappa = ${x}$`),
          '$\\kappa = \\frac{\\|\\gamma\' \\wedge \\gamma\'\'\\|}{\\|\\gamma\'\\|^3}$.',
          `$\\|\\gamma'\\| = \\sqrt{${a * a + b * b}}$ est constante.`,
          `$\\|\\gamma' \\wedge \\gamma''\\| = ${a === 1 ? '' : a}\\sqrt{${a * a + b * b}}$ et $\\|\\gamma'\\|^3 = \\left(\\sqrt{${a * a + b * b}}\\right)^3$, donc $\\kappa = \\frac{${a === 1 ? '' : a}\\sqrt{${a * a + b * b}}}{${a * a + b * b}\\sqrt{${a * a + b * b}}} = ${ans}$.`
        );
      }
      if (fam === 'circle') {
        const R = this.randInt(2, 9), w = this.randInt(1, 4);
        const arg = w === 1 ? 't' : `${w}t`;
        return this.makeMcq('L2-CRB', 3, 'Courbure d\'un cercle',
          'Calculer la courbure d\'un cercle paramétré',
          `Calculer la courbure algébrique de l'arc $\\gamma(t) = (${R}\\cos(${arg}), ${R}\\sin(${arg}))$.`,
          `$\\kappa = ${this.frac(1, R)}$`,
          [`$\\kappa = ${R}$`, `$\\kappa = ${this.frac(-1, R)}$`, `$\\kappa = ${this.frac(w, R)}$`, `$\\kappa = ${this.frac(1, R * R)}$`, `$\\kappa = ${this.frac(w * w, R)}$`].filter((x) => x !== `$\\kappa = ${this.frac(1, R)}$`),
          'Un changement de paramètre régulier qui conserve le sens de parcours ne change pas la courbure algébrique.',
          'Pour un arc plan : $\\kappa = \\frac{x\'y\'\' - y\'x\'\'}{(x\'^2 + y\'^2)^{3/2}}$.',
          `$x'y'' - y'x'' = ${R * R * w ** 3}$ et $(x'^2 + y'^2)^{3/2} = ${R ** 3 * w ** 3}$, donc $\\kappa = ${this.frac(1, R)}$ : c'est l'inverse du rayon, avec un signe positif car le cercle est parcouru dans le sens direct.`
        );
      }
      const a = this.randNonZero(-4, 4), b = this.randInt(-4, 4);
      const x0 = this.frac(-b, 2 * a);
      const ans = String(2 * a);
      return this.makeMcq('L2-CRB', 3, 'Courbure au sommet d\'une parabole',
        'Calculer la courbure algébrique d\'un graphe $y = f(x)$',
        `Calculer la courbure algébrique de la courbe $y = ${this.polyX([a, b, 0])}$ en son sommet (abscisse $x = ${x0}$), la courbe étant parcourue dans le sens des $x$ croissants.`,
        `$\\kappa = ${ans}$`,
        [String(-2 * a), this.frac(1, 2 * a), String(a), String(4 * a), String(2 * a + 1)].map((x) => `$\\kappa = ${x}$`),
        'Pour un graphe parcouru dans le sens des $x$ croissants : $\\kappa = \\frac{f\'\'(x)}{(1 + f\'(x)^2)^{3/2}}$.',
        'Au sommet, $f\'(x) = 0$.',
        `$f''(x) = ${2 * a}$ et $f'(${x0}) = 0$, donc $\\kappa = \\frac{${2 * a}}{1^{3/2}} = ${ans}$${a < 0 ? ' : la courbure est négative car la courbe tourne vers la droite (concavité tournée vers le bas)' : ''}.`
      );
    }
    const [p0, q0, r] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]);
    const p = p0 * this.randChoice([1, -1]), q = q0 * this.randChoice([1, -1]);
    let al, be;
    do { al = this.randInt(-3, 3); be = this.randInt(-3, 3); } while (p * be - q * al === 0);
    const det = 2 * (p * be - q * al), den = r ** 3;
    const ans = this.frac(det, den);
    return this.makeMcq('L2-CRB', 4, 'Courbure d\'un arc plan',
      'Utiliser $\\kappa = \\frac{x\'y\'\' - y\'x\'\'}{(x\'^2 + y\'^2)^{3/2}}$',
      `Calculer la courbure algébrique en $t = 0$ de l'arc $\\gamma(t) = (${this.poly([[p, 't'], [al, 't^2']])}, ${this.poly([[q, 't'], [be, 't^2']])})$.`,
      `$\\kappa = ${ans}$`,
      [this.frac(-det, den), this.frac(det, r * r), this.frac(det, 2 * den), this.frac(2 * (p * be + q * al) || 1, den), this.frac(det, r), this.frac(det * 2, den)].map((x) => `$\\kappa = ${x}$`),
      'Calcule $\\gamma\'(0)$ et $\\gamma\'\'(0)$, puis applique la formule de la courbure sans valeur absolue.',
      `$\\gamma'(0) = (${p}, ${q})$, de norme $${r}$.`,
      `$\\gamma'(0) = (${p}, ${q})$, $\\gamma''(0) = (${2 * al}, ${2 * be})$ : $x'y'' - y'x'' = ${this.paren(p)} \\times ${this.paren(2 * be)} - ${this.paren(q)} \\times ${this.paren(2 * al)} = ${det}$ et $\\|\\gamma'(0)\\|^3 = ${den}$, donc $\\kappa = ${ans}$.`
    );
  },
_L2CRB_fams(tier) {
    return {
      1: [this._L2CRB_stat, this._L2CRB_slope, this._L2CRB_sym],
      2: [this._L2CRB_pq, this._L2CRB_cycloid, this._L2CRB_asym],
      3: [this._L2CRB_unitT, this._L2CRB_radius, this._L2CRB_polarLen],
      4: [this._L2CRB_ellipse, this._L2CRB_torsion]
    }[tier];
  },
_L2CRB_sym() {
    const m = this.randInt(1, 3), n = this.randInt(1, 3);
    const kind = this.randChoice(['cs', 'ss', 'sc', 'cc']);
    const fct = (f, k) => (k === 1 ? `\\${f} t` : `\\${f}(${k}t)`);
    const x = fct(kind[0] === 'c' ? 'cos' : 'sin', m), y = fct(kind[1] === 'c' ? 'cos' : 'sin', n);
    const OPT = { Ox: 'La symétrie d\'axe $(Ox)$', Oy: 'La symétrie d\'axe $(Oy)$', O: 'La symétrie de centre $O$', id: 'Aucune : $M(-t) = M(t)$ pour tout $t$' };
    const key = { cs: 'Ox', sc: 'Oy', ss: 'O', cc: 'id' }[kind];
    const sx = kind[0] === 'c' ? 'x(t)' : '-x(t)', sy = kind[1] === 'c' ? 'y(t)' : '-y(t)';
    return this.makeMcq('L2-CRB', 1, 'Symétrie d\'un arc paramétré',
      'Réduire le plan d\'étude en comparant $M(-t)$ à $M(t)$',
      `Soit l'arc $M(t) = (${x}, ${y})$, $t \\in \\mathbb{R}$. Quelle transformation du plan envoie $M(t)$ sur $M(-t)$ pour tout $t$ ?`,
      OPT[key],
      Object.keys(OPT).filter((k) => k !== key).map((k) => OPT[k]),
      'Compare $x(-t)$ à $x(t)$ et $y(-t)$ à $y(t)$ : le cosinus est pair, le sinus est impair.',
      `Ici $x(-t) = ${sx}$ : fais de même pour $y$.`,
      `$x(-t) = ${sx}$ et $y(-t) = ${sy}$, donc $M(-t) = (${sx}, ${sy})$. ${key === 'id' ? 'Le point est le même : la moitié $[0 ; +\\infty[$ du paramétrage suffit à décrire la courbe.' : `La transformation est donc ${OPT[key].replace('La ', 'la ')} : on étudie l'arc pour $t \\geq 0$, puis on complète par cette symétrie.`}`
    );
  },
_L2CRB_stat() {
    const a = this.randNonZero(-3, 3), c = this.randInt(-3, 3);
    const x = this.poly([[1, 't^2'], [-2 * a, 't'], [c, '']]);
    const y = this.poly([[1, 't^3'], [-3 * a * a, 't']]);
    return this._L23_mcq('L2-CRB', 1, 'Point stationnaire d\'un arc paramétré',
      'Résoudre $\\gamma\'(t) = 0$',
      `Soit $\\gamma(t) = (${x}, ${y})$. Déterminer l'unique valeur $t_0$ du paramètre pour laquelle $\\gamma'(t_0) = (0, 0)$.`,
      `$t_0 = ${a}$`,
      [-a, 2 * a, a * a, 0].filter((v) => v !== a).map((v) => `$t_0 = ${v}$`),
      'Un point stationnaire annule simultanément $x\'(t)$ et $y\'(t)$.',
      `$x'(t) = ${this.poly([[2, 't'], [-2 * a, '']])}$ ne s'annule qu'une fois : vérifie que $y'$ s'annule aussi en ce point.`,
      `$x'(t) = 0$ pour $t = ${a}$ et $y'(t) = ${this.poly([[3, 't^2'], [-3 * a * a, '']])}$ s'annule en $t = \\pm ${Math.abs(a)}$. La seule valeur commune est $t_0 = ${a}$.`,
      String(a), 'Saisir la valeur de t0.'
    );
  },
_L2CRB_slope() {
    const a = this.randNonZero(-3, 3), b = this.randInt(-3, 3), c = this.randNonZero(-3, 3), d = this.randInt(-3, 3);
    let t0;
    do { t0 = this.randInt(-2, 2); } while (2 * a * t0 + b === 0);
    const x = this.poly([[a, 't^2'], [b, 't']]), y = this.poly([[c, 't^3'], [d, 't']]);
    const xp = 2 * a * t0 + b, yp = 3 * c * t0 * t0 + d;
    const ans = this.frac(yp, xp);
    return this.makeMcq('L2-CRB', 1, 'Pente de la tangente à un arc',
      'Calculer la pente $\\frac{y\'(t)}{x\'(t)}$ en un point régulier',
      `Soit l'arc $\\gamma(t) = (${x}, ${y})$. Calculer la pente de la tangente au point de paramètre $t = ${t0}$.`,
      `$m = ${ans}$`,
      [this.frac(xp, yp || 1), this.frac(-yp, xp), String(yp), this.frac(c * t0 ** 3 + d * t0, a * t0 * t0 + b * t0 || 1)].filter((v) => v !== ans).map((v) => `$m = ${v}$`),
      'En un point régulier, $\\gamma\'(t)$ dirige la tangente.',
      'Si $x\'(t) \\neq 0$, la pente vaut $\\frac{y\'(t)}{x\'(t)}$.',
      `$\\gamma'(${t0}) = (${xp}, ${yp})$, donc la pente vaut $\\frac{y'(${t0})}{x'(${t0})} = ${ans}$.`
    );
  },
_L2CRB_pq() {
    const p = this.randChoice([2, 2, 3]), q = this.randInt(p + 1, 5);
    if (q % p === 0) return this._L2CRB_pq();
    const al = this.randNonZero(-3, 3), be = this.randNonZero(-3, 3), ka = this.randInt(-2, 2);
    const x = this.coefStr(al, `t^${p}`), y = this.poly([[be, `t^${q}`], [ka, `t^${p}`]]);
    const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
    const nat = p % 2 === 0 ? (q % 2 === 1 ? 'rebroussement de première espèce' : 'rebroussement de seconde espèce') : (q % 2 === 1 ? 'point d\'inflexion' : 'point d\'allure ordinaire');
    return this._L23_mcq('L2-CRB', 2, 'Point stationnaire : entiers caractéristiques',
      'Déterminer la nature d\'un point stationnaire par développement de Taylor',
      `Soit $\\gamma(t) = (${x}, ${y})$, stationnaire en $t = 0$. On note $p$ le plus petit entier tel que $\\gamma^{(p)}(0) \\neq 0$ et $q > p$ le plus petit entier tel que $\\gamma^{(q)}(0)$ ne soit pas colinéaire à $\\gamma^{(p)}(0)$. Donner $(p ; q)$.`,
      T(p, q), [T(q, p), T(1, q), T(p, p + 1 === q ? q + 1 : p + 1), T(p - 1, q)].filter((v) => v !== T(p, q)),
      'Écris le développement de Taylor de $\\gamma$ en $0$ : $\\gamma(t) = \\sum_k \\frac{t^k}{k!}\\gamma^{(k)}(0)$.',
      'Les vecteurs $\\gamma^{(k)}(0)$ se lisent sur les coefficients de $t^k$ dans chaque composante.',
      `Le premier vecteur non nul est le coefficient de $t^{${p}}$ : $(${al}, ${ka})$ à un facteur près, donc $p = ${p}$. Le coefficient de $t^{${q}}$ est proportionnel à $(0, ${be})$, non colinéaire au précédent : $q = ${q}$. Avec $p$ ${p % 2 ? 'impair' : 'pair'} et $q$ ${q % 2 ? 'impair' : 'pair'}, c'est un ${nat}.`,
      `(${p};${q})`, 'Saisir (p;q).'
    );
  },
_L2CRB_asym() {
    let a, m, b, c;
    do { a = this.randNonZero(-3, 3); m = this.randNonZero(-3, 3); b = this.randInt(-4, 4); c = this.randNonZero(-5, 5); } while (c === m * a);
    const ft = (k) => `${k < 0 ? ' - ' : ' + '}\\frac{${Math.abs(k)}}{t}`;
    const lead = (k) => `${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{t}`;
    const x = `t${ft(a)}`;
    const y = `${this.poly([[m, 't'], [b, '']])}${ft(c)}`;
    const k = c - m * a;
    const diff = b === 0 ? lead(k) : `${b}${ft(k)}`;
    const mx = `${m > 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}x(t)`;
    const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-CRB', 2, 'Asymptote oblique d\'un arc paramétré',
      'Étudier une branche infinie avec $\\frac{y}{x}$ puis $y - \\alpha x$',
      `Soit l'arc $\\gamma(t) = \\left(${x},\\ ${y}\\right)$, $t > 0$. Quand $t \\to +\\infty$, la courbe admet une asymptote d'équation $y = \\alpha x + \\beta$. Donner $(\\alpha ; \\beta)$.`,
      T(m, b),
      [T(b, m), T(m, -b), T(m, c), T(1, b), T(m, b + 1)].filter((v) => v !== T(m, b)),
      'Calcule la limite de $\\frac{y(t)}{x(t)}$ : elle donne le coefficient directeur $\\alpha$.',
      'Une fois $\\alpha$ trouvé, calcule la limite de $y(t) - \\alpha\\, x(t)$.',
      `Quand $t \\to +\\infty$, $x(t) \\sim t$ et $y(t) \\sim ${this.coefStr(m, 't')}$, donc $\\frac{y(t)}{x(t)} \\to ${m}$ : $\\alpha = ${m}$. Puis $y(t) ${mx} = ${diff} \\to ${b}$ : $\\beta = ${b}$. L'asymptote est $y = ${this.poly([[m, 'x'], [b, '']])}$.`,
      `(${m};${b})`, 'Saisir (α;β).'
    );
  },
_L2CRB_cycloid() {
    const R = this.randInt(1, 5), k = this.randInt(1, 3);
    const L = 8 * k * R;
    const end = k === 1 ? '2\\pi' : `${2 * k}\\pi`;
    return this.makeMcq('L2-CRB', 2, 'Longueur d\'arches de cycloïde',
      'Calculer une longueur d\'arc avec $1 - \\cos t = 2\\sin^2\\frac{t}{2}$',
      `Calculer la longueur de la cycloïde $\\gamma(t) = (${this.coefStr(R, '(t - \\sin t)')}, ${this.coefStr(R, '(1 - \\cos t)')})$ pour $t \\in [0 ; ${end}]$.`,
      `$L = ${L}$`,
      [4 * k * R, 2 * k * R, 8 * R, 16 * k * R].filter((v) => v !== L).map((v) => `$L = ${v}$`),
      '$L = \\int \\|\\gamma\'(t)\\| \\, dt$ et $\\|\\gamma\'(t)\\|^2 = 2R^2(1 - \\cos t)$.',
      '$\\sqrt{2(1 - \\cos t)} = 2\\left|\\sin\\frac{t}{2}\\right|$, et $\\int_0^{2\\pi} \\sin\\frac{t}{2} \\, dt = 4$.',
      `$\\|\\gamma'(t)\\| = ${2 * R}\\left|\\sin\\frac{t}{2}\\right|$ ; chaque arche (intervalle de longueur $2\\pi$) a pour longueur $${2 * R} \\times 4 = ${8 * R}$. Avec $${k}$ arche${k > 1 ? 's' : ''} : $L = ${L}$.`
    );
  },
_L2CRB_unitT() {
    const [p0, q0, r] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10]]);
    const p = p0 * this.randChoice([1, -1]), q = q0 * this.randChoice([1, -1]);
    const al = this.randInt(-3, 3), be = this.randInt(-3, 3);
    const T = (u, v) => `$T(0) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-CRB', 3, 'Vecteur tangent unitaire (repère de Frenet)',
      'Normaliser le vecteur vitesse',
      `Soit l'arc $\\gamma(t) = (${this.poly([[p, 't'], [al, 't^2']])}, ${this.poly([[q, 't'], [be, 't^2']])})$. Déterminer le vecteur tangent unitaire $T(0) = \\frac{\\gamma'(0)}{\\|\\gamma'(0)\\|}$.`,
      T(this.frac(p, r), this.frac(q, r)),
      [T(this.frac(q, r), this.frac(p, r)), T(p, q), T(this.frac(p, r * r), this.frac(q, r * r)), T(this.frac(-q, r), this.frac(p, r))],
      'Calcule $\\gamma\'(0)$ en dérivant chaque composante.',
      'Divise ce vecteur par sa norme euclidienne.',
      `$\\gamma'(0) = (${p}, ${q})$ et $\\|\\gamma'(0)\\| = \\sqrt{${p * p} + ${q * q}} = ${r}$, donc $T(0) = ${this._L23_tup([this.frac(p, r), this.frac(q, r)])}$. Le vecteur normal $N(0)$ s'obtient par rotation de $+\\frac{\\pi}{2}$.`,
      `(${this._L23_fin(p, r)};${this._L23_fin(q, r)})`, 'Saisir (a;b), fractions acceptées (par exemple (3/5;-4/5)).'
    );
  },
_L2CRB_radius() {
    const [sn, sd, hn] = this.randChoice([[3, 4, 5], [4, 3, 5], [0, 1, 1]]);
    const a = this.randNonZero(-2, 2);
    const sgn = this.randChoice([1, -1]);
    const x0 = this.frac(sgn * sn, 2 * a * sd);
    const num = hn ** 3, den = sd ** 3 * 2 * Math.abs(a);
    const ans = this.frac(num, den);
    return this.makeMcq('L2-CRB', 3, 'Rayon de courbure d\'une parabole',
      'Utiliser $R = \\frac{(1 + f\'(x)^2)^{3/2}}{|f\'\'(x)|}$',
      `Calculer le rayon de courbure de la courbe $y = ${this.coefStr(a, 'x^2')}$ au point d'abscisse $x = ${x0}$.`,
      `$R = ${ans}$`,
      [this.frac(den, num), this.frac(hn * hn, sd * sd * 2 * Math.abs(a)), this.frac(num, sd ** 3), this.frac(num, den * 2)].filter((v) => v !== ans).map((v) => `$R = ${v}$`),
      'Le rayon de courbure est $R = \\frac{1}{|\\kappa|}$, avec $\\kappa = \\frac{f\'\'(x)}{(1 + f\'(x)^2)^{3/2}}$ pour un graphe.',
      `Calcule $f'(${x0})$ puis $1 + f'(${x0})^2$, qui est ici un carré parfait de rationnel.`,
      `$f'(x) = ${this.coefStr(2 * a, 'x')}$ vaut $${this.frac(sgn * sn, sd)}$, donc $1 + f'^2 = ${this.frac(hn * hn, sd * sd)}$ et $(1 + f'^2)^{3/2} = ${this.frac(num, sd ** 3)}$ ; $|f''| = ${2 * Math.abs(a)}$, d'où $R = ${ans}$.`
    );
  },
_L2CRB_polarLen() {
    const R = this.randInt(1, 9);
    const fam = this.randChoice(['card', 'cercle', 'sin3']);
    const pi = (n, d) => { const s = this.frac(n, d); return s === '1' ? '\\pi' : `${s}\\pi`; };
    const L = (s) => `$L = ${s}$`;
    const h1 = 'Pour une courbe polaire, $L = \\int \\sqrt{r(\\theta)^2 + r\'(\\theta)^2}\\, d\\theta$.';
    const skill = 'Utiliser $L = \\int \\sqrt{r^2 + r\'^2}\\, d\\theta$';
    const title = 'Longueur d\'une courbe polaire';
    const instr = 'Saisir la valeur exacte, éventuellement avec π (par exemple 6π ou 9π/2).';
    const R2 = R === 1 ? '' : String(R * R);
    if (fam === 'card') {
      const ans = String(8 * R);
      return this._L23_mcq('L2-CRB', 3, title, skill,
        `Calculer la longueur de la courbe polaire $r(\\theta) = ${this.coefStr(R, '(1 + \\cos\\theta)')}$, $\\theta \\in [0 ; 2\\pi]$.`,
        L(ans),
        [4 * R, 2 * R, 16 * R, 8 * R + 1].map((v) => L(String(v))),
        h1,
        `Ici $r^2 + r'^2 = ${R === 4 ? '2 \\times 4^2' : 2 * R * R}(1 + \\cos\\theta)$, puis utilise $1 + \\cos\\theta = 2\\cos^2\\frac{\\theta}{2}$.`,
        `$r^2 + r'^2 = ${2 * R * R}(1 + \\cos\\theta) = ${4 * R * R}\\cos^2\\frac{\\theta}{2}$, donc $\\|M'(\\theta)\\| = ${2 * R}\\left|\\cos\\frac{\\theta}{2}\\right|$. Comme $\\int_0^{2\\pi} \\left|\\cos\\frac{\\theta}{2}\\right| d\\theta = 4$, on obtient $L = ${ans}$.`,
        ans, 'Saisir la valeur exacte.'
      );
    }
    if (fam === 'cercle') {
      const ans = pi(2 * R, 1);
      return this._L23_mcq('L2-CRB', 3, title, skill,
        `Calculer la longueur de la courbe polaire $r(\\theta) = ${this.coefStr(2 * R, '\\cos\\theta')}$, $\\theta \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$.`,
        L(ans),
        [L(pi(R, 1)), L(pi(4 * R, 1)), L(String(2 * R)), L(pi(2 * R + 1, 1))],
        h1,
        'Simplifie $r^2 + r\'^2$ avec $\\cos^2\\theta + \\sin^2\\theta = 1$ : la vitesse est constante.',
        `$r^2 + r'^2 = ${4 * R * R}$, donc $\\|M'(\\theta)\\| = ${2 * R}$ sur un intervalle de longueur $\\pi$ : $L = ${ans}$. C'est un cercle de rayon $${R}$, parcouru une fois.`,
        `${2 * R}π`, instr
      );
    }
    const ans = pi(3 * R, 2);
    return this._L23_mcq('L2-CRB', 3, title, skill,
      `Calculer la longueur de la courbe polaire $r(\\theta) = ${this.coefStr(R, '\\sin^3\\frac{\\theta}{3}')}$, $\\theta \\in [0 ; 3\\pi]$.`,
      L(ans),
      [L(pi(3 * R, 4)), L(pi(3 * R, 1)), L(pi(R, 2)), L(this.frac(3 * R, 2))],
      h1,
      `Ici $r^2 + r'^2 = ${R2}\\sin^4\\frac{\\theta}{3}$ après factorisation.`,
      `$r'(\\theta) = ${this.coefStr(R, '\\sin^2\\frac{\\theta}{3}\\cos\\frac{\\theta}{3}')}$, donc $r^2 + r'^2 = ${R2}\\sin^4\\frac{\\theta}{3}$ et $\\|M'(\\theta)\\| = ${this.coefStr(R, '\\sin^2\\frac{\\theta}{3}')}$. Avec $\\int_0^{3\\pi} \\sin^2\\frac{\\theta}{3}\\, d\\theta = \\frac{3\\pi}{2}$, on obtient $L = ${ans}$.`,
      R % 2 === 0 ? `${3 * R / 2}π` : `${3 * R}π/2`, instr
    );
  },
_L2CRB_ellipse() {
    let a, b;
    do { a = this.randInt(1, 6); b = this.randInt(1, 6); } while (a === b);
    const at = this.randChoice(['A', 'B']);
    const ans = at === 'A' ? this.frac(a, b * b) : this.frac(b, a * a);
    return this.makeMcq('L2-CRB', 4, 'Courbure d\'une ellipse en un sommet',
      'Calculer $\\kappa = \\frac{x\'y\'\' - y\'x\'\'}{(x\'^2 + y\'^2)^{3/2}}$',
      `Calculer la courbure algébrique de l'ellipse $\\gamma(t) = (${this.coefStr(a, '\\cos t')}, ${this.coefStr(b, '\\sin t')})$ au sommet ${at === 'A' ? `$(${a}, 0)$` : `$(0, ${b})$`}.`,
      `$\\kappa = ${ans}$`,
      [at === 'A' ? this.frac(b, a * a) : this.frac(a, b * b), this.frac(1, a), this.frac(1, b), this.frac(a * b, a * a + b * b)].filter((v) => v !== ans).map((v) => `$\\kappa = ${v}$`),
      `Le sommet ${at === 'A' ? `$(${a}, 0)$` : `$(0, ${b})$`} correspond à $t = ${at === 'A' ? '0' : '\\frac{\\pi}{2}'}$.`,
      '$x\'y\'\' - y\'x\'\' = ab$ pour tout $t$.',
      `$x'y'' - y'x'' = ${a * b}$ et en ce point $\\|\\gamma'\\| = ${at === 'A' ? b : a}$, donc $\\kappa = \\frac{${a * b}}{${at === 'A' ? b : a}^3} = ${ans}$.`
    );
  },
_L2CRB_torsion() {
    const a = this.randInt(1, 4), b = this.randNonZero(-4, 4);
    const ans = this.frac(b, a * a + b * b);
    return this.makeMcq('L2-CRB', 4, 'Torsion d\'une hélice',
      'Calculer $\\tau = \\frac{\\det(\\gamma\', \\gamma\'\', \\gamma\'\'\')}{\\|\\gamma\' \\wedge \\gamma\'\'\\|^2}$',
      `Calculer la torsion de l'hélice $\\gamma(t) = (${this.coefStr(a, '\\cos t')}, ${this.coefStr(a, '\\sin t')}, ${this.coefStr(b, 't')})$.`,
      `$\\tau = ${ans}$`,
      [this.frac(a, a * a + b * b), this.frac(b, a * a), this.frac(1, b), this.frac(-b, a * a + b * b)].filter((v) => v !== ans).map((v) => `$\\tau = ${v}$`),
      'Calcule $\\gamma\'$, $\\gamma\'\'$ et $\\gamma\'\'\'$.',
      `$\\|\\gamma' \\wedge \\gamma''\\|^2 = ${a * a}(${a * a} + ${b * b})$.`,
      `$\\det(\\gamma', \\gamma'', \\gamma''') = ${a * a * b}$ et $\\|\\gamma' \\wedge \\gamma''\\|^2 = ${a * a * (a * a + b * b)}$, donc $\\tau = ${ans}$ (constante, comme la courbure $${this.frac(a, a * a + b * b)}$).`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-CRB"] = "a38f78";
