/**
 * js/lyceeFigures1ere.js — familles de lecture graphique (1re spécialité : 1A2, 1A3, 1A5, 1A6, 1G1).
 * Chaque famille est une méthode de window.MathsLyceeGenerators (préfixe _g1) inscrite dans le
 * mélangeur _LYX par reg(chapitre, palier, nom) : gen_<chapitre> la tire avec les familles existantes.
 * Chargé après js/lyceeGenerators.js (level-bundles d'index.html). Vérifications indépendantes :
 * scripts/tests/lycee_verify_figures1ere.js (chargé automatiquement par test_lycee_licence_generators.js).
 *
 * Conventions des figures : courbes polynomiales exactes (une courbe de Bézier cubique par portion visible,
 * exacte pour un polynôme de degré au plus 3), points à lire sur des nœuds du quadrillage, tangentes passant
 * par deux nœuds. Le libellé (aria-label) décrit exactement ce qui est tracé : il sert aux lecteurs d'écran
 * et au recalcul indépendant des tests.
 */
(function () {
  'use strict';
  const L = window.MathsLyceeGenerators;
  if (!L) return;
  const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };

  const COL = 'var(--primary, #2563eb)';
  const COL2 = 'var(--fig-rouge, #dc2626)';
  const R = (v) => Math.round(v * 100) / 100;
  const pt = (x, y) => `(${x} ; ${y})`;
  /** Coefficient directeur entre (x1 ; y1) et (x2 ; y2), écrit avec un dénominateur positif */
  const slopeTex = (x1, y1, x2, y2) => (x2 > x1 ? `\\frac{${y2 - y1}}{${x2 - x1}}` : `\\frac{${y1 - y2}}{${x1 - x2}}`);
  /** Dénominateur entre parenthèses s'il est négatif */
  const par = (v) => (v < 0 ? `(${v})` : String(v));
  /** Différence a - b écrite sans « - 0 » */
  const dif = (a, b) => (b === 0 ? String(a) : `${a} - ${par(b)}`);
  /** y = m(x - a) + y0 en LaTeX, sans « x - 0 » ni « + 0 » (m, y0 entiers ou demi-entiers) */
  const tanTex = (m, a, y0) => {
    const fac = a === 0 ? 'x' : `(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})`;
    const v = Number.isInteger(m) ? String(m) : `${m < 0 ? '-' : ''}\\frac{${Math.abs(Math.round(m * 2))}}{2}`;
    const lead = m === 1 ? fac : m === -1 ? `-${fac}` : `${v}${fac}`;
    return `${lead}${y0 === 0 ? '' : ` ${y0 < 0 ? '-' : '+'} ${Math.abs(y0)}`}`;
  };

  /** Portions de [xa ; xb] où ymin <= f(x) <= ymax (bornes affinées par dichotomie) */
  const segs = (f, xa, xb, ymin, ymax) => {
    const inside = (x) => { const y = f(x); return y >= ymin - 1e-9 && y <= ymax + 1e-9; };
    const edge = (u, v) => { // u et v de part et d'autre de la frontière
      const iu = inside(u);
      for (let k = 0; k < 40; k++) { const m = (u + v) / 2; if (inside(m) === iu) u = m; else v = m; }
      return iu ? u : v;
    };
    const n = 600;
    const out = [];
    let start = inside(xa) ? xa : null;
    let prev = xa;
    for (let i = 1; i <= n; i++) {
      const x = xa + ((xb - xa) * i) / n;
      const ins = inside(x);
      if (start === null && ins) start = edge(prev, x);
      else if (start !== null && !ins) { out.push([start, edge(prev, x)]); start = null; }
      prev = x;
    }
    if (start !== null) out.push([start, xb]);
    return out.filter(([u, v]) => v - u > 1e-6);
  };

  /** Arc de polynôme de degré <= 3 entre u et v : courbe de Bézier cubique exacte */
  const bez = (f, df, u, v, X, Y) => {
    const h = (v - u) / 3;
    return `M ${R(X(u))} ${R(Y(f(u)))} C ${R(X(u + h))} ${R(Y(f(u) + df(u) * h))} ${R(X(v - h))} ${R(Y(f(v) - df(v) * h))} ${R(X(v))} ${R(Y(f(v)))}`;
  };

  /** Fraction n/d en LaTeX, réduite */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
  /** Nombre (entier ou demi-entier) en LaTeX */
  const htex = (v) => (Number.isInteger(v) ? String(v) : ftex(Math.round(v * 2), 2));
  /** Nombre (entier ou demi-entier) en saisie brute ou [num, den] pour polyPlain */
  const hraw = (v) => (Number.isInteger(v) ? v : [Math.round(v * 2), 2]);
  /** Équation réduite y = mx + p en LaTeX (m, p entiers ou demi-entiers) */
  const lineTex = (m, p) => {
    let s = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : `${htex(m)}x`;
    if (p !== 0 || m === 0) s += s ? ` ${p < 0 ? '-' : '+'} ${htex(Math.abs(p))}` : htex(p);
    return `y = ${s}`;
  };
  /** Réel kπ/d en LaTeX (k entier relatif), réduit */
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

  Object.assign(L, {
    // =======================================================================
    // Outils de figure du lot 1re
    // =======================================================================

    /** Courbe d'un polynôme de degré <= 3 sur [xa ; xb] dans le repère quadrillé win ; extra(X, Y) ajoute des tracés */
    _g1Curve(f, df, xa, xb, win, label, extra) {
      return this._figPlane(Object.assign({}, win, { label }), (X, Y) => {
        const d = segs(f, xa, xb, win.ymin, win.ymax).map(([u, v]) => bez(f, df, u, v, X, Y)).join(' ');
        return `<path d="${d}" fill="none" stroke="${COL}" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`;
      });
    },

    /** Droite y = y0 + m(x - x0) en pointillés, coupée au cadre */
    _g1Line(m, x0, y0, win, X, Y) {
      let u1 = win.xmin;
      let u2 = win.xmax;
      if (m !== 0) {
        const ua = x0 + (win.ymin - y0) / m;
        const ub = x0 + (win.ymax - y0) / m;
        u1 = Math.max(win.xmin, Math.min(ua, ub));
        u2 = Math.min(win.xmax, Math.max(ua, ub));
      }
      const y = (x) => y0 + m * (x - x0);
      return `<line x1="${R(X(u1))}" y1="${R(Y(y(u1)))}" x2="${R(X(u2))}" y2="${R(Y(y(u2)))}" stroke="${COL2}" stroke-width="2" stroke-dasharray="6 4"/>`;
    },

    /** Point marqué et son nom, placé du côté opposé à la tangente de pente m */
    _g1Dot(x, y, name, m, X, Y) {
      const right = m < 0;
      return `<circle cx="${R(X(x))}" cy="${R(Y(y))}" r="3.4" fill="${this._FIG_INK}"/>`
        + this._figT(R(X(x) + (right ? 8 : -8)), R(Y(y) - 8), name, { size: 13, weight: 700, anchor: right ? 'start' : 'end' });
    },

    /** Nuage de points (n ; u_n) pour n = 0, 1, …, valeurs multiples de step ; axe des ordonnées gradué de step en step */
    _g1Nuage(vals, step, name = 'u') {
      const N = vals.length;
      const ks = vals.map((v) => Math.round(v / step));
      const minK = Math.min(0, ...ks);
      const lo = minK < 0 ? minK - 1 : 0;
      const hi = Math.max(0, ...ks) + 1;
      const lines = hi - lo;
      // au moins 15 px par graduation : chaque graduation porte sa valeur
      const uy = Math.max(15, Math.min(24, Math.floor(250 / lines)));
      const ux = Math.max(26, Math.min(36, Math.floor(270 / (N + 1))));
      const ml = 38;
      const mt = 22;
      const X = (n) => ml + n * ux;
      const Y = (k) => mt + (hi - k) * uy;
      const W = X(N) + 22;
      const H = Y(lo) + 24;
      const every = uy >= 15 ? 1 : 2;
      let s = '';
      for (let n = 0; n <= N; n++) s += this._figL(X(n), Y(lo), X(n), Y(hi), this._FIG_GRID);
      for (let k = lo; k <= hi; k++) s += this._figL(X(0), Y(k), X(N), Y(k), this._FIG_GRID);
      s += this._figL(X(0), Y(0), X(N) + 12, Y(0), this._FIG_INK, 1.5) + this._figTip(X(N) + 14, Y(0), 0);
      s += this._figL(X(0), Y(lo), X(0), Y(hi) - 10, this._FIG_INK, 1.5) + this._figTip(X(0), Y(hi) - 12, -90);
      // rang écrit sous l'axe, ou au-dessus si le point de ce rang est juste en dessous de l'axe
      for (let n = 0; n < N; n++) s += this._figT(X(n) + (n === 0 ? 7 : 0), ks[n] === -1 ? Y(0) - 5 : Y(0) + 13, String(n), { size: 10 });
      for (let k = lo; k <= hi; k++) if (k !== 0 && k % every === 0) s += this._figT(X(0) - 5, Y(k) + 3.5, this._figNum(k * step), { size: 10, anchor: 'end' });
      s += this._figT(X(0) - 5, Y(0) + 3.5, '0', { size: 10, anchor: 'end' });
      s += this._figT(X(N) + 12, Y(0) - 7, 'n', { size: 12, weight: 700, anchor: 'end' });
      s += this._figT(X(0) + 8, Y(hi) - 4, `${name}<tspan dy="3" font-size="9">n</tspan>`, { size: 12, weight: 700, anchor: 'start' });
      ks.forEach((k, n) => { s += `<circle cx="${X(n)}" cy="${Y(k)}" r="3.8" fill="${COL}"/>`; });
      const label = `Nuage de points des premiers termes de la suite (${name}_n) : ${vals.map((v, n) => pt(n, v)).join(', ')}. Axe des ordonnées gradué de ${step} en ${step}.`;
      return this._figWrap(W, H, s, label, 340);
    },

    /** Cercle trigonométrique partagé en grad arcs égaux à partir de I ; marks : [graduation, nom] ; proj : projections du premier point */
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

    // =======================================================================
    // 1A2 : nombre dérivé et tangente lus sur une courbe
    // f(x) = y0 + m(x - a) + c(x - a)² + d(x - a)³, à valeurs entières aux abscisses entières
    // =======================================================================

    _g1A2pick(ms) {
      for (;;) {
        const m = this.randChoice(ms);
        const c = this.randChoice([-1.5, -1, -0.5, 0, 0.5, 1, 1.5]);
        const d = this.randChoice([-0.5, 0, 0, 0.5]);
        if (c === 0 && d === 0) continue;
        // La tangente recoupe la courbe en t = -c/d : trop près de A (|t| = 1), la courbe la longe et elle passe pour une sécante
        if (d !== 0 && c !== 0 && Math.abs(c / d) < 2) continue;
        const p = (t) => m * t + c * t * t + d * t * t * t;
        let ok = true;
        for (let t = -6; t <= 6; t++) if (Math.abs(p(t) - Math.round(p(t))) > 1e-9) ok = false;
        if (!ok) continue;
        const a = this.randInt(-2, 2);
        const y0 = this.randInt(-2, 2);
        if (a === 0 && y0 === 0) continue; // le nom du point masquerait la graduation 0
        const f = (x) => y0 + p(x - a);
        const df = (x) => m + 2 * c * (x - a) + 3 * d * (x - a) * (x - a);
        return { m, c, d, a, y0, f, df };
      }
    },

    /** Nœuds de la courbe visibles dans le cadre (au moins 4 pour reconstituer un polynôme de degré 3) */
    _g1A2nodes(f, win) {
      const out = [];
      for (let x = win.xmin; x <= win.xmax; x++) { const y = Math.round(f(x)); if (y >= win.ymin && y <= win.ymax) out.push([x, y]); }
      return out;
    },

    /** Second nœud de la tangente : un pas de 1 (pente entière) ou de 2 (pente demi-entière) */
    _g1A2node2(a, y0, m, win, f) {
      const h = Number.isInteger(m) ? 1 : 2;
      for (const s of [h, -h]) {
        const y = y0 + m * s;
        if (Math.abs(f(a + s) - y) < 1e-9) continue; // nœud qui serait aussi un point de la courbe
        if (a + s >= win.xmin && a + s <= win.xmax && y >= win.ymin && y <= win.ymax) return [a + s, y];
      }
      return null;
    },

    _g1A2fig(ms) {
      for (;;) {
        const C = this._g1A2pick(ms);
        const { a, y0, m, f, df } = C;
        const win = { xmin: Math.min(-1, a - 3), xmax: Math.max(1, a + 3), ymin: Math.min(-1, y0 - 4), ymax: Math.max(1, y0 + 4) };
        const nodes = this._g1A2nodes(f, win);
        const B = this._g1A2node2(a, y0, m, win, f);
        if (nodes.length < 4 || !B) continue;
        const label = `Courbe de la fonction f passant par les points ${nodes.map(([x, y]) => pt(x, y)).join(', ')}. Point A ${pt(a, y0)}. `
          + `Tangente en A, en pointillés, passant par les points ${pt(a, y0)} et ${pt(B[0], B[1])}.`;
        const fig = this._g1Curve(f, df, win.xmin, win.xmax, win, label,
          (X, Y) => this._g1Line(m, a, y0, win, X, Y) + this._g1Dot(a, y0, 'A', m, X, Y));
        return Object.assign(C, { win, B, fig });
      }
    },

    _g1A2lec() {
      const { a, y0, m, B, fig } = this._g1A2fig([-2, -1, 0, 1, 2]);
      return this.makeExact('1A2', 1, 'Nombre dérivé lu sur une tangente tracée',
        'Lire graphiquement une image et un nombre dérivé',
        `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$ et, en pointillés, la tangente à $\\mathcal{C}_f$ au point $A$ d'abscisse $${a}$.\n${fig}Lire graphiquement $f(${a})$ et $f'(${a})$.`,
        `(${y0};${m})`,
        `$f(${a})$ est l'ordonnée du point $A$ ; $f'(${a})$ est le coefficient directeur de la tangente en $A$.`,
        `Pour le coefficient directeur, repère sur la tangente deux points du quadrillage et calcule $\\frac{\\Delta y}{\\Delta x}$.`,
        `Le point $A$ a pour coordonnées $${pt(a, y0)}$, donc $f(${a}) = ${y0}$. La tangente passe par $${pt(a, y0)}$ et $${pt(B[0], B[1])}$ : son coefficient directeur est $${slopeTex(a, y0, B[0], B[1])} = ${m}$. Donc $f'(${a}) = ${m}$${m === 0 ? ' (tangente horizontale)' : ''}.`,
        { instruction: `Saisir les deux nombres sous la forme (f(${a}) ; f'(${a})), par exemple (3;-1).` });
    },

    _g1A2eqt() {
      const { a, y0, m, B, fig } = this._g1A2fig([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
      const p = y0 - m * a;
      const q = this.makeExact('1A2', 2, 'Équation d\'une tangente lue sur un graphique',
        'Déterminer graphiquement l\'équation réduite d\'une tangente',
        `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$ et, en pointillés, sa tangente $T$ au point $A$ d'abscisse $${a}$.\n${fig}Déterminer l'équation réduite de la tangente $T$.\n**${this._XDROITE}**`,
        this._xeq(hraw(m), hraw(p)),
        `La tangente au point d'abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$ ; ici $a = ${a}$ : lis $f(${a})$ et $f'(${a})$ sur le graphique.`,
        `Le coefficient directeur de $T$ se lit avec deux points du quadrillage situés sur $T$ : $\\frac{\\Delta y}{\\Delta x}$.`,
        `On lit $f(${a}) = ${y0}$. La tangente passe par $${pt(a, y0)}$ et $${pt(B[0], B[1])}$, donc $f'(${a}) = ${slopeTex(a, y0, B[0], B[1]) === htex(m) ? '' : `${slopeTex(a, y0, B[0], B[1])} = `}${htex(m)}$. `
          + `Ainsi $T : y = ${tanTex(m, a, y0)}$, soit $${lineTex(m, p)}$.`,
        { instruction: false });
      q.answerType = 'equationDroite';
      return q;
    },

    _g1A2ass() {
      for (;;) {
        const C = this._g1A2pick([-2, -1, 0, 1, 2]);
        const { a, y0, m, f, df } = C;
        const k = this.randChoice(C.d === 0 ? [-3, -2, 2, 3] : [-2, 2]);
        const xB = a + k;
        const yB = f(xB);
        const mB = df(xB);
        if (!Number.isInteger(mB) || Math.abs(mB) > 3 || mB === m || Math.abs(yB) > 5) continue;
        const x1 = Math.min(a, xB);
        const x2 = Math.max(a, xB);
        const win = { xmin: Math.min(-1, x1 - 2), xmax: Math.max(1, x2 + 2), ymin: Math.min(-1, y0 - 2, yB - 2), ymax: Math.max(1, y0 + 2, yB + 2) };
        if (win.xmax - win.xmin > 10 || win.ymax - win.ymin > 10) continue;
        const nodes = this._g1A2nodes(f, win);
        const nA = this._g1A2node2(a, y0, m, win, f);
        const nB = this._g1A2node2(xB, yB, mB, win, f);
        if (nodes.length < 4 || !nA || !nB) continue;
        const label = `Courbe de la fonction f passant par les points ${nodes.map(([x, y]) => pt(x, y)).join(', ')}. `
          + `Point A ${pt(a, y0)}. Tangente en A, en pointillés, passant par les points ${pt(a, y0)} et ${pt(nA[0], nA[1])}. `
          + `Point B ${pt(xB, yB)}. Tangente en B, en pointillés, passant par les points ${pt(xB, yB)} et ${pt(nB[0], nB[1])}.`;
        const fig = this._g1Curve(f, df, win.xmin, win.xmax, win, label, (X, Y) => this._g1Line(m, a, y0, win, X, Y) + this._g1Line(mB, xB, yB, win, X, Y)
          + this._g1Dot(a, y0, 'A', m, X, Y) + this._g1Dot(xB, yB, 'B', mB, X, Y));
        const S = (u, v) => `$f'(${a}) = ${u}$ et $f'(${xB}) = ${v}$`;
        const good = S(m, mB);
        // « f(a) = … » n'est un distracteur que s'il est faux (les ordonnées diffèrent des nombres dérivés)
        const pool = [S(mB, m), S(-m, -mB), S(y0, yB), y0 === m && yB === mB ? null : `$f(${a}) = ${m}$ et $f(${xB}) = ${mB}$`, S(m + 1, mB - 1)]
          .filter((o, i, t) => o && o !== good && t.indexOf(o) === i);
        return this._xa('keep', '1A2', 3, 'Associer deux tangentes à leurs nombres dérivés',
          'Relier nombre dérivé et coefficient directeur de la tangente',
          `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$, ainsi que ses tangentes (en pointillés) aux points $A$ et $B$.\n${fig}Quelle affirmation est exacte ?`,
          good, pool.slice(0, 3),
          'Le nombre dérivé $f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ ; ce n\'est pas l\'ordonnée du point.',
          'Sur chaque tangente, choisis deux points du quadrillage et calcule $\\frac{\\Delta y}{\\Delta x}$ ; attention au signe : une tangente qui descend a un coefficient directeur négatif.',
          `$A$ a pour abscisse $${a}$ et la tangente en $A$ passe par $${pt(a, y0)}$ et $${pt(nA[0], nA[1])}$ : $f'(${a}) = ${slopeTex(a, y0, nA[0], nA[1])} = ${m}$. `
            + `$B$ a pour abscisse $${xB}$ et la tangente en $B$ passe par $${pt(xB, yB)}$ et $${pt(nB[0], nB[1])}$ : $f'(${xB}) = ${slopeTex(xB, yB, nB[0], nB[1])} = ${mB}$. L'affirmation exacte est donc : ${good}.`);
      }
    },

    // =======================================================================
    // 1A3 : dérivée et variations lues sur une courbe
    // Cubique à tangentes horizontales aux nœuds (p ; yP) et (q ; yQ) :
    // f(x) = yP + (yQ - yP)(3s² - 2s³) avec s = (x - p)/(q - p), étudiée sur [p - 1 ; q + 1]
    // =======================================================================

    _g1A3pick() {
      for (;;) {
        const D = this.randChoice([2, 2, 3, 4]);
        const H = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
        const p = this.randInt(-3, 3 - D);
        const q = p + D;
        const yP = this.randInt(-3, 3);
        const yQ = yP + H;
        if (Math.abs(yQ) > 5) continue;
        const xa = p - 1;
        const xb = q + 1;
        const f = (x) => { const s = (x - p) / D; return yP + H * (3 * s * s - 2 * s * s * s); };
        const df = (x) => { const s = (x - p) / D; return (H * 6 * s * (1 - s)) / D; };
        let lo = Infinity;
        let hi = -Infinity;
        for (let i = 0; i <= 200; i++) { const y = f(xa + ((xb - xa) * i) / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); }
        const win = { xmin: Math.min(-1, xa - 1), xmax: Math.max(1, xb + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1) };
        if (win.ymax - win.ymin > 12 || win.xmax - win.xmin > 11) continue;
        const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}] (fonction polynôme de degré 3), à tangentes horizontales aux points ${pt(p, yP)} et ${pt(q, yQ)}.`;
        const fig = this._g1Curve(f, df, xa, xb, win, label,
          (X, Y) => `<circle cx="${R(X(xa))}" cy="${R(Y(f(xa)))}" r="3.2" fill="${COL}"/><circle cx="${R(X(xb))}" cy="${R(Y(f(xb)))}" r="3.2" fill="${COL}"/>`);
        return { D, H, p, q, yP, yQ, xa, xb, f, df, fig, up: H > 0 };
      }
    },

    /** « f est k1 sur [b0 ; b1], k2 sur [b1 ; b2] puis k3 sur [b2 ; b3] » */
    _g1A3desc(kinds, bounds, ends = ['[', ']']) {
      const iv = (i) => `$${i === 0 ? ends[0] : '['}${bounds[i] === -Infinity ? '-\\infty' : bounds[i]} ; ${bounds[i + 1] === Infinity ? '+\\infty' : bounds[i + 1]}${i === kinds.length - 1 ? ends[1] : ']'}$`;
      const parts = kinds.map((k, i) => `${k ? 'croissante' : 'décroissante'} sur ${iv(i)}`);
      return `$f$ est ${parts.length < 2 ? parts[0] : `${parts.slice(0, -1).join(', ')} puis ${parts[parts.length - 1]}`}`;
    },

    _g1A3var() {
      const { p, q, xa, xb, yP, yQ, fig, up } = this._g1A3pick();
      const k = [!up, up, !up];
      const good = this._g1A3desc(k, [xa, p, q, xb]);
      const pool = [this._g1A3desc(k.map((v) => !v), [xa, p, q, xb]), this._g1A3desc([k[0], k[1]], [xa, q, xb]), this._g1A3desc([k[1], k[2]], [xa, p, xb])];
      return this._xa('keep', '1A3', 1, 'Variations lues sur la courbe d\'une fonction',
        'Lire graphiquement les variations d\'une fonction',
        `On a tracé ci-dessous la courbe d'une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${fig}Quelle affirmation décrit les variations de $f$ ?`,
        good, pool,
        'Une fonction est croissante sur un intervalle lorsque sa courbe « monte » de la gauche vers la droite sur cet intervalle.',
        'Repère les abscisses des points où la courbe change de sens : ce sont elles qui délimitent les intervalles (pas les ordonnées).',
        `La courbe ${up ? 'descend' : 'monte'} jusqu'au point $${pt(p, yP)}$, ${up ? 'monte' : 'descend'} jusqu'au point $${pt(q, yQ)}$, puis ${up ? 'descend' : 'monte'} jusqu'à l'abscisse $${xb}$. Donc ${good}.`);
    },

    _g1A3zer() {
      const { p, q, xa, xb, yP, yQ, fig } = this._g1A3pick();
      return this.makeExact('1A3', 2, 'Lire les solutions de $f\'(x) = 0$ sur une courbe',
        'Relier les tangentes horizontales et l\'annulation de la dérivée',
        `On a tracé ci-dessous la courbe d'une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${fig}Résoudre graphiquement l'équation $f'(x) = 0$ sur $]${xa} ; ${xb}[$.`,
        `(${p};${q})`,
        '$f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ : $f\'(a) = 0$ signifie que cette tangente est horizontale.',
        'Cherche les points où la courbe change de sens : la tangente y est horizontale.',
        `La courbe admet une tangente horizontale en ses deux points où elle change de sens, $${pt(p, yP)}$ et $${pt(q, yQ)}$, et nulle part ailleurs. Les solutions de $f'(x) = 0$ sont donc $${p}$ et $${q}$.`,
        { instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2).' });
    },

    _g1A3sgn() {
      const { p, q, xa, xb, yP, yQ, fig, up } = this._g1A3pick();
      const [op, wantPos, strict] = this.randChoice([['>', true, true], ['<', false, true], ['\\ge', true, false], ['\\le', false, false]]);
      const middle = up === wantPos; // l'ensemble est [p ; q] (ou ]p ; q[) ; sinon [xa ; p] ∪ [q ; xb]
      let raw;
      let tex;
      if (middle) {
        raw = strict ? `]${p};${q}[` : `[${p};${q}]`;
        tex = strict ? `]${p} ; ${q}[` : `[${p} ; ${q}]`;
      } else {
        raw = strict ? `[${xa};${p}[∪]${q};${xb}]` : `[${xa};${p}]∪[${q};${xb}]`;
        tex = strict ? `[${xa} ; ${p}[ \\cup ]${q} ; ${xb}]` : `[${xa} ; ${p}] \\cup [${q} ; ${xb}]`;
      }
      const q2 = this.makeExact('1A3', 3, 'Signe de la dérivée lu sur la courbe de $f$',
        'Déduire le signe de la dérivée des variations lues sur la courbe',
        `On a tracé ci-dessous la courbe d'une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${fig}Résoudre graphiquement l'inéquation $f'(x) ${op} 0$ sur $[${xa} ; ${xb}]$.\n**${this._X2A3IV}**`,
        raw,
        `$f'(x) ${wantPos ? '> 0' : '< 0'}$ là où $f$ est strictement ${wantPos ? 'croissante' : 'décroissante'}, et $f'(x) = 0$ là où la tangente est horizontale.`,
        'Lis les abscisses des points où la courbe change de sens, puis le sens de variation de $f$ entre ces abscisses.',
        `$f$ est ${up ? 'décroissante' : 'croissante'} sur $[${xa} ; ${p}]$, ${up ? 'croissante' : 'décroissante'} sur $[${p} ; ${q}]$ et ${up ? 'décroissante' : 'croissante'} sur $[${q} ; ${xb}]$ ; la tangente est horizontale aux points $${pt(p, yP)}$ et $${pt(q, yQ)}$, donc $f'(${p}) = f'(${q}) = 0$. `
          + `$f'(x)$ est ${wantPos ? 'positive' : 'négative'} là où $f$ est ${wantPos ? 'croissante' : 'décroissante'}${strict ? `, en excluant les abscisses $${p}$ et $${q}$ où elle s'annule` : `, en incluant les abscisses $${p}$ et $${q}$ où elle s'annule`}. Donc $S = ${tex}$.`,
        { instruction: false });
      q2.answerType = 'intervalle';
      return q2;
    },

    _g1A3der() {
      // f'(x) = a(x - r1)(x - r2) : parabole à racines entières, sommet entier
      const [a, h] = this.randChoice([[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2]]);
      const s = this.randInt(-2, 2);
      const r1 = s - h;
      const r2 = s + h;
      const be = -a * h * h;
      const g = (x) => a * (x - s) * (x - s) + be;
      const dg = (x) => 2 * a * (x - s);
      const win = { xmin: Math.min(-1, s - 4), xmax: Math.max(1, s + 4), ymin: Math.min(-1, be - 1), ymax: Math.max(1, be + 1) };
      if (a > 0) win.ymax = Math.max(win.ymax, be + Math.min(6, 4 * a));
      else win.ymin = Math.min(win.ymin, be - Math.min(6, -4 * a));
      const fig = this._g1Curve(g, dg, win.xmin, win.xmax, win,
        `Courbe de la fonction dérivée f' (parabole) passant par les points ${pt(s, be)}, ${pt(r1, 0)} et ${pt(r2, 0)}.`,
        (X, Y) => {
          // étiquette sur la branche la plus éloignée de l'axe des ordonnées
          const sg = s >= 0 ? 1 : -1;
          const xl = s + sg * Math.sqrt((0.6 * ((a > 0 ? win.ymax : win.ymin) - be)) / a);
          return this._figT(R(X(xl) + 7 * sg), R(Y(g(xl)) + 4), 'C<tspan dy="3" font-size="10">f′</tspan>', { size: 13, weight: 700, fill: COL, anchor: sg > 0 ? 'start' : 'end' });
        });
      const k = a > 0 ? [true, false, true] : [false, true, false];
      const B = [-Infinity, r1, r2, Infinity];
      const E = [']', '['];
      const good = this._g1A3desc(k, B, E);
      const pool = [this._g1A3desc(k.map((v) => !v), B, E), this._g1A3desc([a < 0, a > 0], [-Infinity, s, Infinity], E), this._g1A3desc([a > 0, a < 0], [-Infinity, s, Infinity], E)];
      return this._xa('keep', '1A3', 4, 'Variations de $f$ lues sur la courbe de $f\'$',
        'Déduire les variations d\'une fonction de la courbe de sa dérivée',
        `Une fonction $f$ est dérivable sur $\\mathbb{R}$. On a tracé ci-dessous la courbe représentative de sa fonction dérivée $f'$ (et non celle de $f$).\n${fig}Quelle affirmation décrit les variations de $f$ ?`,
        good, pool,
        'Les variations de $f$ se déduisent du signe de $f\'$ : on regarde si la courbe de $f\'$ est au-dessus ou en dessous de l\'axe des abscisses, pas si elle monte ou descend.',
        'Lis les abscisses des points où la courbe de $f\'$ coupe l\'axe des abscisses, puis le signe de $f\'(x)$ de part et d\'autre.',
        `La courbe de $f'$ coupe l'axe des abscisses en $${r1}$ et $${r2}$. Elle est ${a > 0 ? 'au-dessus' : 'en dessous'} de l'axe sur $]-\\infty ; ${r1}[$ et sur $]${r2} ; +\\infty[$, et ${a > 0 ? 'en dessous' : 'au-dessus'} sur $]${r1} ; ${r2}[$. `
          + `Donc $f'(x) ${a > 0 ? '>' : '<'} 0$ à l'extérieur des racines et $f'(x) ${a > 0 ? '<' : '>'} 0$ entre elles : ${good}. Attention : le sommet de la courbe de $f'$, d'abscisse $${s}$, ne correspond à aucun changement de sens de $f$.`);
    },

    // =======================================================================
    // 1A5 : généralités sur les suites lues sur un nuage de points
    // =======================================================================

    /** Valeurs (en nombre de graduations) d'une marche aléatoire de N termes entre -4 et 9 */
    _g1A5walk(N) {
      for (;;) {
        const ks = [this.randInt(-3, 6)];
        for (let i = 1; i < N; i++) ks.push(ks[i - 1] + this.randChoice([-3, -2, -1, 1, 2, 3]));
        if (ks.every((k) => k >= -4 && k <= 9)) return ks;
      }
    },

    _g1A5lec() {
      const step = this.randChoice([1, 1, 2, 5]);
      const ks = this._g1A5walk(7);
      const vals = ks.map((k) => k * step);
      const fig = this._g1Nuage(vals, step);
      const once = vals.map((v, n) => n).filter((n) => vals.filter((v) => v === vals[n]).length === 1 && n > 0);
      if (once.length && Math.random() < 0.4) {
        const n = this.randChoice(once);
        return this.makeExact('1A5', 1, 'Lire un terme sur un nuage de points',
          'Lire graphiquement les termes d\'une suite',
          `On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ par un nuage de points (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Parmi les termes représentés, pour quel rang $n$ a-t-on $u_n = ${vals[n]}$ ?`,
          String(n),
          'Le point de rang $n$ a pour coordonnées $(n ; u_n)$ : son abscisse est le rang, son ordonnée la valeur du terme.',
          `Cherche le point d'ordonnée $${vals[n]}$, puis lis son abscisse.`,
          `Le seul point du nuage d'ordonnée $${vals[n]}$ est le point $${pt(n, vals[n])}$. Donc $u_{${n}} = ${vals[n]}$ : l'entier cherché est $n = ${n}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const n = this.randInt(1, 6);
      return this.makeExact('1A5', 1, 'Lire un terme sur un nuage de points',
        'Lire graphiquement les termes d\'une suite',
        `On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ par un nuage de points (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Lire la valeur de $u_{${n}}$.`,
        String(vals[n]),
        'Le point de rang $n$ a pour coordonnées $(n ; u_n)$ : son abscisse est le rang, son ordonnée la valeur du terme.',
        `Repère le point d'abscisse $${n}$ (attention, le premier point est celui de rang $0$), puis lis son ordonnée.`,
        `Le point d'abscisse $${n}$ est $${pt(n, vals[n])}$, donc $u_{${n}} = ${vals[n]}$.`,
        { instruction: 'Saisir un nombre entier.' });
    },

    _g1A5sens() {
      const kind = this.randChoice(['inc', 'dec', 'V', 'A']);
      const N = 7;
      const step = this.randChoice([1, 2, 5]);
      let ks;
      let r = this.randInt(2, 4);
      for (;;) {
        const d = () => this.randChoice([1, 1, 2, 3]);
        ks = [this.randInt(-3, 6)];
        for (let i = 1; i < N; i++) {
          const upNow = kind === 'inc' || (kind === 'V' && i > r) || (kind === 'A' && i <= r);
          ks.push(ks[i - 1] + (upNow ? d() : -d()));
        }
        if (ks.every((k) => k >= -4 && k <= 10) && Math.max(...ks) - Math.min(...ks) <= 12) break;
      }
      const vals = ks.map((k) => k * step);
      const fig = this._g1Nuage(vals, step);
      const S = {
        inc: 'La suite $(u_n)$ semble croissante.',
        dec: 'La suite $(u_n)$ semble décroissante.',
        V: `La suite $(u_n)$ semble décroissante jusqu'au rang $${r}$, puis croissante.`,
        A: `La suite $(u_n)$ semble croissante jusqu'au rang $${r}$, puis décroissante.`
      };
      const good = S[kind];
      const sol = {
        inc: `Chaque point est plus haut que le précédent : $u_0 < u_1 < \\dots < u_{${N - 1}}$. La suite semble donc croissante.`,
        dec: `Chaque point est plus bas que le précédent : $u_0 > u_1 > \\dots > u_{${N - 1}}$. La suite semble donc décroissante.`,
        V: `Les points descendent de $u_0 = ${vals[0]}$ jusqu'à $u_{${r}} = ${vals[r]}$, puis remontent : $u_{${r}} < u_{${r + 1}} < \\dots$. La suite semble donc décroissante jusqu'au rang $${r}$, puis croissante.`,
        A: `Les points montent de $u_0 = ${vals[0]}$ jusqu'à $u_{${r}} = ${vals[r]}$, puis redescendent : $u_{${r}} > u_{${r + 1}} > \\dots$. La suite semble donc croissante jusqu'au rang $${r}$, puis décroissante.`
      }[kind];
      return this._xa('keep', '1A5', 3, 'Sens de variation lu sur un nuage de points',
        'Conjecturer le sens de variation d\'une suite à partir de sa représentation graphique',
        `On a représenté ci-dessous les termes $u_0$ à $u_{${N - 1}}$ d'une suite $(u_n)$ (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Au vu de ces termes, quelle affirmation est exacte ?`,
        good, Object.keys(S).filter((key) => key !== kind).map((key) => S[key]),
        'Une suite est croissante si chaque terme est supérieur ou égal au précédent : $u_{n+1} \\ge u_n$.',
        'Compare la hauteur de chaque point à celle du point précédent, en parcourant le nuage de gauche à droite.',
        sol);
    },

    // =======================================================================
    // 1A6 : suites arithmétiques et géométriques lues sur un nuage de points
    // =======================================================================

    /** Suite arithmétique : u0 et r multiples de step, 7 termes, au plus 18 graduations */
    _g1A6ari() {
      for (;;) {
        const step = this.randChoice([1, 1, 2, 5]);
        const j = this.randChoice([-2, -1, 1, 2]);
        const i = this.randInt(-4, 8);
        const ks = [0, 1, 2, 3, 4, 5, 6].map((n) => i + j * n);
        if (Math.min(...ks) < -6 || Math.max(...ks) > 12 || Math.max(0, ...ks) - Math.min(0, ...ks) > 16) continue;
        return { step, u0: i * step, r: j * step, vals: ks.map((k) => k * step) };
      }
    },

    /** Suite géométrique de raison 2, 1/2, -2 ou -1/2, termes multiples de step */
    _g1A6geo() {
      const kind = this.randChoice(['2', '1/2', '-2', '-1/2']);
      const s = this.randChoice([1, 1, 2]);
      if (kind === '2') { const u0 = s * this.randChoice([1, 1, 1, -1]); return { step: s, u0, q: [2, 1], vals: [0, 1, 2, 3, 4].map((n) => u0 * 2 ** n) }; }
      if (kind === '1/2') { const u0 = 16 * s; return { step: s, u0, q: [1, 2], vals: [0, 1, 2, 3, 4].map((n) => u0 / 2 ** n) }; }
      if (kind === '-2') return { step: s, u0: s, q: [-2, 1], vals: [0, 1, 2, 3].map((n) => s * (-2) ** n) };
      return { step: s, u0: 8 * s, q: [-1, 2], vals: [0, 1, 2, 3].map((n) => 8 * s / (-2) ** n) };
    },

    _g1A6lec() {
      const { step, u0, r, vals } = this._g1A6ari();
      return this.makeExact('1A6', 1, 'Suite arithmétique lue sur un nuage de points',
        'Lire le premier terme et la raison d\'une suite arithmétique',
        `La suite $(u_n)$ est arithmétique. On a représenté ci-dessous ses premiers termes (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Lire son premier terme $u_0$ et sa raison $r$.`,
        `(${u0};${r})`,
        'Pour une suite arithmétique, on passe d\'un terme au suivant en ajoutant toujours la même raison : $r = u_{n+1} - u_n$.',
        'Lis $u_0$ (point d\'abscisse $0$) et $u_1$ (point d\'abscisse $1$), puis calcule leur différence.',
        `Le point d'abscisse $0$ a pour ordonnée $${u0}$, donc $u_0 = ${u0}$. On lit $u_1 = ${vals[1]}$, donc $r = u_1 - u_0 = ${dif(vals[1], u0)}${u0 === 0 ? '' : ` = ${r}`}$ : les points sont alignés et on ${r > 0 ? 'monte' : 'descend'} de $${Math.abs(r)}$ à chaque rang.`,
        { instruction: 'Saisir les deux nombres sous la forme (u0 ; r), par exemple (5;-2).' });
    },

    _g1A6nat() {
      const kind = this.randChoice(['a', 'a', 'g', 'g', 'n']);
      const A = (r) => `La suite est arithmétique de raison $${r}$.`;
      const G = (n, d) => `La suite est géométrique de raison $${ftex(n, d)}$.`;
      const NI = 'La suite n\'est ni arithmétique ni géométrique.';
      let vals; let step; let good; let pool; let sol;
      if (kind === 'a') {
        const S = this._g1A6ari();
        ({ vals, step } = S);
        good = A(S.r);
        pool = [A(-S.r), G(S.r, 1), S.u0 !== 0 && S.u0 !== S.r && S.u0 !== -S.r ? A(S.u0) : null, NI].filter(Boolean);
        sol = `Les points sont alignés : on passe d'un terme au suivant en ajoutant toujours $${S.r}$ ($u_1 - u_0 = ${dif(vals[1], vals[0])}${vals[0] === 0 ? '' : ` = ${S.r}`}$, $u_2 - u_1 = ${dif(vals[2], vals[1])}${vals[1] === 0 ? '' : ` = ${S.r}`}$, …). La suite est donc arithmétique de raison $${S.r}$.`;
      } else if (kind === 'g') {
        const S = this._g1A6geo();
        ({ vals, step } = S);
        const [n, d] = S.q;
        good = G(n, d);
        pool = [A(vals[1] - vals[0]), G(d, n), A(ftex(n, d)), NI].filter((o) => o !== good);
        sol = `Chaque terme s'obtient en multipliant le précédent par $${ftex(n, d)}$ : $\\frac{u_1}{u_0} = \\frac{${vals[1]}}{${par(vals[0])}} = ${ftex(n, d)}$, $\\frac{u_2}{u_1} = \\frac{${vals[2]}}{${par(vals[1])}} = ${ftex(n, d)}$, … Les écarts entre termes consécutifs ne sont pas constants : la suite est géométrique de raison $${ftex(n, d)}$, pas arithmétique.`;
      } else {
        step = this.randChoice([1, 2]);
        const c = this.randInt(-2, 2);
        const t = this.randInt(0, 2);
        vals = [0, 1, 2, 3, 4].map((n) => step * ((n - t) * (n - t) + c));
        good = NI;
        const d1 = vals[1] - vals[0];
        const d2 = vals[2] - vals[1];
        pool = [A(d1), A(d2), vals[0] !== 0 && vals[1] !== 0 ? G(vals[1], vals[0]) : A(vals[3] - vals[2])];
        sol = `On a $u_1 - u_0 = ${d1}$ et $u_2 - u_1 = ${d2}$ : les écarts ne sont pas constants, la suite n'est pas arithmétique (les points ne sont pas alignés). `
          + `${vals.includes(0) ? 'Un des termes est nul alors que les suivants ne le sont pas tous' : `$\\frac{u_1}{u_0} = ${ftex(vals[1], vals[0])}$ et $\\frac{u_2}{u_1} = ${ftex(vals[2], vals[1])}$ ne sont pas égaux`} : elle n'est pas géométrique non plus.`;
      }
      return this._xa('keep', '1A6', 2, 'Nature d\'une suite lue sur un nuage de points',
        'Reconnaître graphiquement une suite arithmétique ou géométrique',
        `On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Quelle affirmation est exacte ?`,
        good, pool.filter((o, i, t) => o !== good && t.indexOf(o) === i),
        'Suite arithmétique : on ajoute toujours le même nombre (points alignés). Suite géométrique : on multiplie toujours par le même nombre.',
        'Calcule les différences $u_1 - u_0$, $u_2 - u_1$, … puis, si elles ne sont pas constantes, les quotients $\\frac{u_1}{u_0}$, $\\frac{u_2}{u_1}$, …',
        sol);
    },

    _g1A6ter() {
      if (Math.random() < 0.5) {
        const { step, u0, r, vals } = this._g1A6ari();
        const N = this.randInt(10, 30);
        return this.makeExact('1A6', 3, 'Terme de rang élevé à partir d\'un nuage de points',
          'Utiliser l\'expression du terme général d\'une suite lue sur un graphique',
          `La suite $(u_n)$ est arithmétique. On a représenté ci-dessous ses premiers termes (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Calculer $u_{${N}}$.`,
          String(u0 + N * r),
          'Pour une suite arithmétique de premier terme $u_0$ et de raison $r$ : $u_n = u_0 + nr$.',
          'Lis $u_0$ et $u_1$ sur le graphique pour obtenir la raison.',
          `On lit $u_0 = ${u0}$ et $u_1 = ${vals[1]}$, donc $r = ${r}$. Alors $u_{${N}} = u_0 + ${N}r = ${u0} ${r < 0 ? '-' : '+'} ${N} \\times ${Math.abs(r)} = ${u0 + N * r}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const { step, u0, q: [n, d], vals } = this._g1A6geo();
      const N = this.randInt(5, 8);
      const num = u0 * n ** N;
      const den = d ** N;
      const g = gcd(num, den);
      const ans = den / g === 1 ? String(num / g) : `${num / g}/${den / g}`;
      return this.makeExact('1A6', 3, 'Terme de rang élevé à partir d\'un nuage de points',
        'Utiliser l\'expression du terme général d\'une suite lue sur un graphique',
        `La suite $(u_n)$ est géométrique. On a représenté ci-dessous ses premiers termes (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Calculer $u_{${N}}$.`,
        ans,
        'Pour une suite géométrique de premier terme $u_0$ et de raison $q$ : $u_n = u_0 \\times q^n$.',
        'Lis $u_0$ et $u_1$ sur le graphique ; la raison est le quotient $\\frac{u_1}{u_0}$.',
        `On lit $u_0 = ${u0}$ et $u_1 = ${vals[1]}$, donc $q = \\frac{${vals[1]}}{${par(vals[0])}} = ${ftex(n, d)}$. Alors $u_{${N}} = ${u0} \\times ${n > 0 && d === 1 ? n : `\\left(${ftex(n, d)}\\right)`}^{${N}} = ${ftex(num, den)}$.`,
        { instruction: 'Saisir la valeur exacte (nombre entier ou fraction irréductible, par exemple 3/8).' });
    },

    // =======================================================================
    // 1G1 : cercle trigonométrique gradué (8 ou 12 arcs égaux)
    // Le point de graduation k est associé au réel 2kπ/grad.
    // =======================================================================

    /** Graduation k (hors axes) d'un cercle partagé en grad arcs */
    _g1G1k(grad) {
      for (;;) { const k = this.randInt(1, grad - 1); if (k % (grad / 4) !== 0) return k; }
    },

    _g1G1lec() {
      const grad = this.randChoice([8, 12]);
      const k = this._g1G1k(grad);
      const pos = Math.random() < 0.5; // [0 ; 2π[ ou ]-π ; π]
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
      // angle de référence dans [0 ; π/2] et réel associé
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
      const num = 2 * k + 2 * m * grad; // x = 2kπ/grad + 2mπ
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

  /** Nuage de points (raccourci) */
  function fig(self, vals, step) { return self._g1Nuage(vals, step); }

  reg('1A2', 1, '_g1A2lec');
  reg('1A2', 2, '_g1A2eqt');
  reg('1A2', 3, '_g1A2ass');
  reg('1A3', 1, '_g1A3var');
  reg('1A3', 2, '_g1A3zer');
  reg('1A3', 3, '_g1A3sgn');
  reg('1A3', 4, '_g1A3der');
  reg('1A5', 1, '_g1A5lec');
  reg('1A5', 3, '_g1A5sens');
  reg('1A6', 1, '_g1A6lec');
  reg('1A6', 2, '_g1A6nat');
  reg('1A6', 3, '_g1A6ter');
  reg('1G1', 1, '_g1G1lec');
  reg('1G1', 2, '_g1G1cs');
  reg('1G1', 3, '_g1G1pt');
})();
