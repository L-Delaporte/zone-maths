/**
 * js/lyceeFigures2nde.js — familles de lecture graphique (Seconde 2G1, 2G3, 2S2 et arbres pondérés de 1S1).
 * Chaque famille est une méthode de window.MathsLyceeGenerators (préfixe _g2) inscrite dans le
 * mélangeur _LYX par reg(chapitre, palier, nom) : gen_<chapitre> la tire avec les familles existantes.
 * Chargé après js/lyceeGenerators.js (level-bundles d'index.html). Vérifications indépendantes :
 * scripts/tests/lycee_verify_figures2nde.js (chargé automatiquement par test_lycee_licence_generators.js).
 *
 * Conventions des libellés de figure (aria-label, relus par le vérificateur) :
 *  - points : « Points marqués : A (2 ; -3), B (0 ; 4). »
 *  - droites : « Droite d1 en trait plein passant par les points (0 ; 2) et (3 ; 4). » (même abscisse : droite verticale)
 *  - arbres : « Branches issues de la racine : A (0,3), non A (?). Branches issues de A : B (0,4), non B (0,6). … »
 *    (probabilités en décimaux à virgule ou en fractions a/b ; « ? » marque la branche à compléter).
 */
(function () {
  'use strict';
  const L = window.MathsLyceeGenerators;
  if (!L) return;
  // Idempotent : le fichier figure dans deux bundles (2nde et 1re), un double chargement ne double pas les poids
  const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    const list = (t[tier] = t[tier] || []);
    if (!list.includes(name)) list.push(name);
  };

  const BLUE = 'var(--primary, #2563eb)';
  const RED = 'var(--fig-rouge, #dc2626)';

  Object.assign(L, {
    _G2COORD: 'Saisir les coordonnées sous la forme (x ; y).',
    _G2FRAC: 'Saisir une fraction irréductible, par exemple 7/12.',

    // =====================================================================
    // Outils de figure
    // =====================================================================

    /** Repère gradué de 1 en 1 (fenêtre fixée), draw(X, Y) ajoute les tracés */
    _g2Plane(win, label, draw) {
      return this._figPlane(Object.assign({ label }, win), draw);
    },

    /** Fenêtre contenant les points et l'origine, avec une unité de marge */
    _g2Win(pts) {
      const xs = pts.map((p) => p.x);
      const ys = pts.map((p) => p.y);
      return { xmin: Math.min(-1, ...xs) - 1, xmax: Math.max(1, ...xs) + 1, ymin: Math.min(-1, ...ys) - 1, ymax: Math.max(1, ...ys) + 1 };
    },

    /** Points nommés (et éventuellement le polygone ou le segment qu'ils forment) dans un repère orthonormé */
    _g2Pts(pts, shape) {
      const win = this._g2Win(pts);
      const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
      const seg = shape === 'polygon'
        ? pts.map((p, i) => `[${p.n}${pts[(i + 1) % pts.length].n}]`).join(', ')
        : shape === 'segment' ? `[${pts[0].n}${pts[1].n}]` : '';
      const label = `Repère orthonormé gradué de 1 en 1. Points marqués : ${pts.map((p) => `${p.n} (${p.x} ; ${p.y})`).join(', ')}${seg ? `. ${shape === 'polygon' ? 'Côtés tracés' : 'Segment tracé'} : ${seg}` : ''}.`;
      return this._g2Plane(win, label, (X, Y) => {
        let s = '';
        if (shape) s += `<polygon points="${pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2" stroke-linejoin="round"/>`;
        pts.forEach((p) => {
          // Nom écarté des graduations : à droite d'un point de l'axe des ordonnées, au-dessus d'un point de l'axe des abscisses
          const right = (!shape && p.x === 0) || ((shape || p.y !== 0) && (p.x > cx || (p.x === cx && p.y >= cy)));
          const up = (!shape && p.y === 0) || ((shape || p.x !== 0) && (p.y > cy || (p.y === cy && p.x >= cx)));
          s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.4" fill="${this._FIG_INK}"/>`;
          s += this._figT(X(p.x) + (right ? 7 : -7), Y(p.y) + (up ? -7 : 16), p.n, { size: 13, weight: 700, anchor: right ? 'start' : 'end' });
        });
        return s;
      });
    },

    /** n points nommés, coordonnées entières dans [-R ; R], deux à deux écartés d'au moins 2 carreaux */
    _g2PickPts(names, R = 5, gap = 2) {
      for (;;) {
        const pts = [];
        for (let g = 0; g < 80 && pts.length < names.length; g++) {
          const p = { n: names[pts.length], x: this.randInt(-R, R), y: this.randInt(-R, R) };
          if (pts.every((q) => Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y)) >= gap)) pts.push(p);
        }
        if (pts.length === names.length) return pts;
      }
    },

    /** Portion de la droite (P, Q) visible dans la fenêtre */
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

    /**
     * Droites tracées dans la fenêtre [-5 ; 5]² ; lines : [{ name, P, Q, dash }] (P et Q nœuds de la droite, marqués
     * d'un point) ; le nom s'écrit « d » ou « d1 » (indice affiché).
     */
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
          // Nom près de l'extrémité haute (ou droite) de la portion visible, décalé perpendiculairement vers la droite
          const A = [X(a[0]), Y(a[1])];
          const B = [X(b[0]), Y(b[1])];
          // seconde droite : nom près de l'extrémité basse, pour ne pas chevaucher celui de la première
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

    /** Coefficient directeur a/b réduit (b > 0), ordonnée à l'origine p et deux nœuds visibles de la droite */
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

    /** Coefficient directeur en LaTeX */
    _g2M(a, b) { return this.frac(a, b); },

    /** Équation réduite en LaTeX (m = a/b) */
    _g2Red(a, b, p) {
      if (a === 0) return `y = ${p}`;
      return `y = ${this.poly([[this.frac(a, b), 'x'], [p, '']])}`;
    },

    /** Calcul de m x0 + p en LaTeX (« 2 \times (-1) + 3 ») */
    _g2Img(a, b, p, x0) {
      if (a === 0) return `${p}`;
      const m = this.frac(a, b);
      const prod = m === '1' ? `${x0}` : m === '-1' && x0 !== 0 ? `-${this.paren(x0)}` : `${m} \\times ${this.paren(x0)}`;
      return p === 0 ? prod : `${prod} ${this.formatSign(p)}`;
    },

    // ---------- arbres pondérés ----------

    /** Probabilité affichée : r = [n, d] ; texte de l'arbre (« 0,35 » ou « 1/4 ») et LaTeX */
    _g2Pr(r, frac) {
      const [n, d] = r;
      if (frac) {
        const g = this.gcd(n, d) || 1;
        return { txt: `${n / g}/${d / g}`, tex: this.frac(n, d) };
      }
      return { txt: this.decText(n / d), tex: this.dec(n / d) };
    },

    /** Nom d'événement en LaTeX selon la notation du chapitre (\bar en 2nde, \overline en 1re) */
    _g2Ev(e, ch) {
      if (!e.bar) return e.e;
      return ch === '1S1' ? `\\overline{${e.e}}` : `\\bar{${e.e}}`;
    },

    /** Nom d'un événement dans l'arbre SVG (barre dessinée) */
    _g2EvSvg(e, x, y, col) {
      let s = this._figT(x, y + 5, e.e, { size: 15, weight: 700, fill: col });
      if (e.bar) s += this._figL(x - 5.5, y - 9, x + 5.5, y - 9, col, 1.4);
      return s;
    },

    /** Probabilité sur une branche, centrée en (x, y) : décimal, fraction a/b superposée ou « ? » */
    _g2PrSvg(txt, x, y) {
      if (txt === '?') return this._figT(x, y + 5, '?', { size: 15, weight: 700, fill: RED });
      const m = txt.match(/^(\d+)\/(\d+)$/);
      if (!m) return this._figT(x, y + 4.5, txt, { size: 13 });
      const w = Math.max(m[1].length, m[2].length) * 7 + 4;
      return this._figT(x, y - 3, m[1], { size: 12 }) + this._figL(x - w / 2, y + 1, x + w / 2, y + 1, this._FIG_INK, 1) + this._figT(x, y + 13, m[2], { size: 12 });
    },

    /**
     * Arbre pondéré à deux niveaux ; lv1 : [{ e, bar, p }] (p : texte « 0,3 », « 1/4 » ou « ? ») ;
     * lv2[i] : branches issues du i-ième nœud du premier niveau. Largeur 340 (pas de réduction sur téléphone).
     */
    _g2Tree(lv1, lv2) {
      const W = 340;
      const fr = lv2.some((b) => b.some((e) => /\//.test(e.p))) || lv1.some((e) => /\//.test(e.p));
      const gap = fr ? 40 : 34;
      const sep = fr ? 18 : 6; // écart supplémentaire entre deux groupes de feuilles (probabilités sans chevauchement)
      const nLeaves = lv2.reduce((s, b) => s + b.length, 0);
      const H = nLeaves * gap + (lv2.length - 1) * sep + 12;
      const r = (v) => Math.round(v * 10) / 10;
      const x0 = 14;
      const x1 = 160;
      const x2 = 312;
      let k = 0;
      const nodes = lv2.map((b, g) => {
        const ys = b.map(() => 6 + gap / 2 + gap * k++ + g * sep);
        return { y: (ys[0] + ys[ys.length - 1]) / 2, ys };
      });
      const y0 = (nodes[0].y + nodes[nodes.length - 1].y) / 2;
      const ink = this._FIG_INK;
      let s = `<circle cx="${x0}" cy="${r(y0)}" r="3" fill="${ink}"/>`;
      // Probabilité placée d'un côté du segment (au-dessus pour une branche montante ou horizontale, en dessous sinon)
      const weight = (xa, ya, xb, yb, txt) => {
        const len = Math.hypot(xb - xa, yb - ya);
        let nx = (yb - ya) / len;
        let ny = -(xb - xa) / len;
        if (yb > ya) { nx = -nx; ny = -ny; }
        const off = /\//.test(txt) ? 17 : 11;
        const mx = (xa + xb) / 2;
        const my = (ya + yb) / 2;
        return this._g2PrSvg(txt, r(mx + nx * off), r(my + ny * off));
      };
      lv1.forEach((e, i) => {
        const n = nodes[i];
        s += this._figL(x0 + 3, r(y0), x1 - 13, r(n.y), ink, 1.4);
        s += weight(x0 + 3, y0, x1 - 13, n.y, e.p);
        s += this._g2EvSvg(e, x1, r(n.y), ink);
        lv2[i].forEach((f, j) => {
          const y = n.ys[j];
          s += this._figL(x1 + 12, r(n.y), x2 - 13, r(y), ink, 1.4);
          s += weight(x1 + 12, n.y, x2 - 13, y, f.p);
          s += this._g2EvSvg(f, x2, r(y), ink);
        });
      });
      const nm = (e) => (e.bar ? `non ${e.e}` : e.e);
      const label = `Arbre pondéré. Branches issues de la racine : ${lv1.map((e) => `${nm(e)} (${e.p})`).join(', ')}. ${lv1.map((e, i) => `Branches issues de ${nm(e)} : ${lv2[i].map((f) => `${nm(f)} (${f.p})`).join(', ')}`).join('. ')}.`;
      return this._figWrap(W, H, s, label, 340);
    },

    /** Probabilités en centièmes de deux branches complémentaires (multiples de step, strictement entre 0 et 100) */
    _g2Pair(step = 5) {
      const a = this.randInt(1, 100 / step - 1) * step;
      return [a, 100 - a];
    },

    /**
     * Arbre 2 × 2 (ou 3 × 2 si three) en centièmes : { lv1: [{ e, bar, c }], lv2: [[{ e, bar, c }]] }
     * (c : probabilité en centièmes).
     */
    _g2TreeData(three, names = ['A', 'B']) {
      let first;
      if (three) {
        let c;
        do { c = [this.randInt(2, 6) * 10, this.randInt(1, 5) * 10]; c.push(100 - c[0] - c[1]); } while (c[2] < 10);
        first = c.map((v, i) => ({ e: ['A', 'B', 'C'][i], bar: false, c: v }));
      } else {
        const [a, na] = this._g2Pair(this.randChoice([5, 10]));
        first = [{ e: names[0], bar: false, c: a }, { e: names[0], bar: true, c: na }];
      }
      const S = three ? 'E' : names[1];
      const second = first.map(() => { const [b, nb] = this._g2Pair(this.randChoice([5, 10])); return [{ e: S, bar: false, c: b }, { e: S, bar: true, c: nb }]; });
      return { lv1: first, lv2: second, S };
    },

    /** Arbre SVG à partir des données en centièmes ; hide : liste de [niveau, i, j] des branches remplacées par « ? » */
    _g2TreeFig(T, hide = []) {
      const h = (lv, i, j) => hide.some((t) => t[0] === lv && t[1] === i && (lv === 1 || t[2] === j));
      const txt = (c) => this.decText(c / 100);
      return this._g2Tree(T.lv1.map((e, i) => ({ e: e.e, bar: e.bar, p: h(1, i) ? '?' : txt(e.c) })),
        T.lv2.map((b, i) => b.map((f, j) => ({ e: f.e, bar: f.bar, p: h(2, i, j) ? '?' : txt(f.c) }))));
    },

    // =====================================================================
    // 2G1 : repérage
    // =====================================================================

    _g2G1lec(tier) {
      const pts = this._g2PickPts(['A', 'B', 'C']);
      // Un point sur un axe une fois sur trois (piège classique)
      if (Math.random() < 0.35) {
        const p = this.randChoice(pts);
        if (Math.random() < 0.5) p.x = 0; else p.y = 0;
        if (pts.some((q) => q !== p && Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y)) < 2) || (p.x === 0 && p.y === 0)) return this._g2G1lec(tier);
      }
      const P = this.randChoice(pts);
      const axe = P.x === 0 ? ' Il est sur l\'axe des ordonnées : son abscisse est nulle.' : P.y === 0 ? ' Il est sur l\'axe des abscisses : son ordonnée est nulle.' : '';
      return this.makeExact('2G1', tier, 'Lire les coordonnées d\'un point dans un repère',
        'Lire graphiquement les coordonnées d\'un point',
        `Dans le repère orthonormé ci-dessous, on a placé les points $A$, $B$ et $C$.\n${this._g2Pts(pts)}Lire les coordonnées du point $${P.n}$.`,
        `(${P.x};${P.y})`,
        'Un point a deux coordonnées : d\'abord l\'abscisse (lue sur l\'axe horizontal), puis l\'ordonnée (lue sur l\'axe vertical).',
        `Depuis le point $${P.n}$, suis la verticale jusqu'à l'axe des abscisses, puis l'horizontale jusqu'à l'axe des ordonnées.`,
        `Le point $${P.n}$ est sur la verticale passant par la graduation $${P.x}$ de l'axe des abscisses et sur l'horizontale passant par la graduation $${P.y}$ de l'axe des ordonnées.${axe} Donc $${P.n}(${P.x} ; ${P.y})$.`,
        { instruction: this._G2COORD });
    },

    _g2G1mil(tier) {
      let pts;
      do { pts = this._g2PickPts(['A', 'B'], 5, 3); } while (pts[0].x === pts[1].x && pts[0].y === pts[1].y);
      const [A, B] = pts;
      const mx = (A.x + B.x) / 2;
      const my = (A.y + B.y) / 2;
      const d = (v) => this.dec(v);
      const half = !Number.isInteger(mx) || !Number.isInteger(my);
      return this.makeExact('2G1', tier, 'Milieu d\'un segment lu sur une figure',
        'Lire des coordonnées puis calculer celles d\'un milieu',
        `On a tracé le segment $[AB]$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'segment')}Lire les coordonnées des points $A$ et $B$, puis calculer les coordonnées du milieu $I$ du segment $[AB]$.`,
        `(${this.decText(mx)};${this.decText(my)})`,
        'Les coordonnées du milieu sont les moyennes des coordonnées des extrémités : $x_I = \\frac{x_A + x_B}{2}$ et $y_I = \\frac{y_A + y_B}{2}$.',
        `Commence par lire $A$ et $B$ sur la figure, puis applique la formule du milieu.${half ? ' Le résultat peut être un nombre décimal.' : ''}`,
        `On lit $A(${A.x} ; ${A.y})$ et $B(${B.x} ; ${B.y})$. Alors $x_I = \\dfrac{${A.x} + ${this.paren(B.x)}}{2} = ${d(mx)}$ et $y_I = \\dfrac{${A.y} + ${this.paren(B.y)}}{2} = ${d(my)}$. Donc $I(${d(mx)} ; ${d(my)})$.`,
        { instruction: 'Saisir les coordonnées sous la forme (x ; y), avec une virgule pour un nombre décimal, par exemple (1,5 ; -2).' });
    },

    _g2G1dist(tier) {
      let pts;
      do { pts = this._g2PickPts(['A', 'B'], 5, 2); } while (pts[0].x === pts[1].x || pts[0].y === pts[1].y || pts[0].x * pts[1].x + pts[0].y * pts[1].y === 0); // sinon, additionner les coordonnées donnerait la même longueur
      const [A, B] = pts;
      const dx = B.x - A.x;
      const dy = B.y - A.y;
      const d2 = dx * dx + dy * dy;
      const [k, m] = this._2nd_sqrtParts(d2);
      const tex = this._2nd_sqrtTex(d2);
      const simp = m === 1 ? ` = ${k}` : k > 1 ? ` = ${tex}` : '';
      return this.makeExact('2G1', tier, 'Distance lue dans un repère orthonormé',
        'Calculer une distance à partir de coordonnées lues sur une figure',
        `On a tracé le segment $[AB]$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'segment')}Lire les coordonnées des points $A$ et $B$, puis calculer la valeur exacte de la longueur $AB$, sous forme simplifiée.`,
        this._xsq(k, m),
        'Dans un repère orthonormé, $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.',
        'Lis $A$ et $B$, calcule les écarts d\'abscisses et d\'ordonnées (en carreaux), puis simplifie la racine carrée si possible.',
        `On lit $A(${A.x} ; ${A.y})$ et $B(${B.x} ; ${B.y})$, donc $x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$. Ainsi $AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${d2}}${simp}$.`,
        { instruction: m === 1 ? 'Saisir la valeur exacte (nombre entier).' : 'Saisir la valeur exacte, par exemple 2√5 (touche √ ou « sqrt »).' });
    },

    _g2G1quad(tier) {
      const O = {
        carre: 'Un carré',
        rect: 'Un rectangle qui n\'est pas un carré',
        los: 'Un losange qui n\'est pas un carré',
        par: 'Un parallélogramme qui n\'est ni un rectangle ni un losange',
        non: 'Un quadrilatère qui n\'est pas un parallélogramme'
      };
      const type = this.randChoice(['carre', 'rect', 'los', 'par', 'non']);
      const nz = () => this.randNonZero(-3, 3);
      let u;
      let v;
      for (;;) {
        const p = nz();
        const q = this.randInt(-3, 3);
        if (type === 'carre') { u = [p, q]; v = [-q, p]; }
        else if (type === 'rect') { const k = this.randChoice([2, -2]); u = [p, q]; v = Math.random() < 0.4 ? [0, this.randNonZero(-4, 4)] : [-q * k, p * k]; if (v[0] === 0) u = [p, 0]; }
        else if (type === 'los') { if (!q || Math.abs(p) === Math.abs(q)) continue; u = [p, q]; v = Math.random() < 0.5 ? [q, p] : [p, -q]; }
        else { u = [p, q]; v = [this.randInt(-3, 3), nz()]; }
        const det = u[0] * v[1] - u[1] * v[0];
        const dot = u[0] * v[0] + u[1] * v[1];
        const nu = u[0] * u[0] + u[1] * u[1];
        const nv = v[0] * v[0] + v[1] * v[1];
        if (!det || nu < 2 || nv < 2) continue;
        if ((type === 'par' || type === 'non') && (dot === 0 || nu === nv)) continue;
        if (type === 'rect' && nu === nv) continue;
        const raw = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
        if (type === 'non') {
          const sh = this.randChoice([[1, 0], [-1, 0], [0, 1], [0, -1]]);
          raw[2] = [raw[2][0] + sh[0], raw[2][1] + sh[1]];
          // quadrilatère convexe non croisé
          const cr = raw.map((P, i) => {
            const Q = raw[(i + 1) % 4];
            const R = raw[(i + 2) % 4];
            return (Q[0] - P[0]) * (R[1] - Q[1]) - (Q[1] - P[1]) * (R[0] - Q[0]);
          });
          if (!(cr.every((c) => c > 0) || cr.every((c) => c < 0))) continue;
        }
        const xs = raw.map((P) => P[0]);
        const ys = raw.map((P) => P[1]);
        const w = Math.max(...xs) - Math.min(...xs);
        const h = Math.max(...ys) - Math.min(...ys);
        if (w > 9 || h > 9) continue;
        const ox = this.randInt(-5 - Math.min(...xs), 5 - Math.max(...xs));
        const oy = this.randInt(-5 - Math.min(...ys), 5 - Math.max(...ys));
        const pts = raw.map((P, i) => ({ n: 'ABCD'[i], x: P[0] + ox, y: P[1] + oy }));
        const [A, B, C, D] = pts;
        const d2 = (P, Q) => (P.x - Q.x) ** 2 + (P.y - Q.y) ** 2;
        const mid = (P, Q) => `(${this.dec((P.x + Q.x) / 2)} ; ${this.dec((P.y + Q.y) / 2)})`;
        const lec = `On lit $A(${A.x} ; ${A.y})$, $B(${B.x} ; ${B.y})$, $C(${C.x} ; ${C.y})$ et $D(${D.x} ; ${D.y})$.`;
        const mids = `Le milieu de $[AC]$ est $${mid(A, C)}$ et celui de $[BD]$ est $${mid(B, D)}$`;
        let sol;
        if (type === 'non') sol = `${lec} ${mids} : les diagonales n'ont pas le même milieu, donc $ABCD$ n'est pas un parallélogramme.`;
        else {
          const AC = d2(A, C);
          const BD = d2(B, D);
          const AB = d2(A, B);
          const BC = d2(B, C);
          sol = `${lec} ${mids} : les diagonales ont le même milieu, donc $ABCD$ est un parallélogramme. `
            + `De plus $AC^2 = ${AC}$ et $BD^2 = ${BD}$ : ${AC === BD ? 'les diagonales ont la même longueur, c\'est un rectangle' : 'les diagonales n\'ont pas la même longueur, ce n\'est pas un rectangle'}. `
            + `Enfin $AB^2 = ${AB}$ et $BC^2 = ${BC}$ : ${AB === BC ? 'deux côtés consécutifs ont la même longueur, c\'est un losange' : 'deux côtés consécutifs ont des longueurs différentes, ce n\'est pas un losange'}. `
            + `Donc $ABCD$ est ${O[type].charAt(0).toLowerCase() + O[type].slice(1)}.`;
        }
        return this._xa('keep', '2G1', tier, 'Nature d\'un quadrilatère lue dans un repère',
          'Démontrer la nature d\'un quadrilatère à l\'aide de coordonnées lues',
          `On a tracé le quadrilatère $ABCD$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'polygon')}Après avoir lu les coordonnées des sommets, déterminer la nature exacte du quadrilatère $ABCD$.`,
          O[type], Object.keys(O).filter((t) => t !== type).map((t) => O[t]),
          'Un quadrilatère est un parallélogramme si et seulement si ses diagonales ont le même milieu.',
          'Pour un parallélogramme : diagonales de même longueur ⇔ rectangle ; deux côtés consécutifs de même longueur ⇔ losange ; les deux à la fois ⇔ carré.',
          sol);
      }
    },

    // =====================================================================
    // 2G3 : droites
    // =====================================================================

    _g2G3lec(tier) {
      const D = this._g2Line();
      const askM = Math.random() < 0.6;
      if (Math.abs(D.a) === Math.abs(D.b) || (!askM && D.p === 0)) return this._g2G3lec(tier);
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
      if (Math.abs(D.a) === Math.abs(D.b)) return this._g2G3eq(tier);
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
        // angle d'au moins 25° entre les droites : le point de croisement se lit nettement
        if (Math.abs(Math.atan(s1[0] / s1[1]) - Math.atan(s2[0] / s2[1])) < (25 * Math.PI) / 180) continue;
        const mk = ([a, b]) => {
          if ((a * X) % b) return null;
          const p = Y - (a * X) / b;
          if (Math.abs(p) > 6) return null;
          // Deux nœuds visibles de la droite, distincts du point d'intersection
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
    },

    // =====================================================================
    // 2S2 : arbres pondérés (Seconde, notation \bar{A})
    // =====================================================================

    _g2S2br(tier) {
      const three = Math.random() < 0.3;
      const T = this._g2TreeData(three);
      const lvl = Math.random() < 0.4 ? 1 : 2;
      const i = this.randInt(0, T.lv1.length - 1);
      const j = this.randInt(0, 1);
      const sibs = lvl === 1 ? T.lv1.filter((_, k) => k !== i) : [T.lv2[i][1 - j]];
      const v = lvl === 1 ? T.lv1[i].c : T.lv2[i][j].c;
      const D = (c) => this.dec(c / 100);
      // La valeur cherchée n'est écrite sur aucune autre branche : la recopier ne peut pas donner la bonne réponse
      if (T.lv1.some((e, k) => (lvl !== 1 || k !== i) && e.c === v) || T.lv2.some((l, k) => l.some((e, m) => (lvl !== 2 || k !== i || m !== j) && e.c === v))) return this._g2S2br(tier);
      const from = lvl === 1 ? 'du point de départ' : `du nœud $${this._g2Ev(T.lv1[i], '2S2')}$`;
      return this.makeExact('2S2', tier, 'Branche manquante d\'un arbre pondéré',
        'Utiliser la règle des nœuds d\'un arbre pondéré',
        `Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, [[lvl, i, j]])}Quelle probabilité doit-on inscrire sur la branche marquée d'un point d'interrogation ?`,
        this._xd(v / 100),
        'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
        `Repère les autres branches issues ${from} et calcule ce qu'il manque pour atteindre $1$.`,
        `Les branches issues ${from} portent des probabilités de somme $1$, donc la probabilité cherchée vaut $1 - ${sibs.map((s) => D(s.c)).join(' - ')} = ${D(v)}$.`,
        { instruction: this._XDEC });
    },

    _g2S2ch(tier) {
      const T = this._g2TreeData(false);
      const i = this.randInt(0, 1);
      const j = this.randInt(0, 1);
      const hide = Math.random() < 0.5 ? [[2, i, j]] : Math.random() < 0.5 ? [[1, i]] : [];
      const a = T.lv1[i];
      const b = T.lv2[i][j];
      const D = (c) => this.dec(c / 100);
      const ev = `${this._g2Ev(a, '2S2')} \\cap ${this._g2Ev(b, '2S2')}`;
      if (a.c === 50 || b.c === 50 || T.lv2[1 - i][j].c === b.c) return this._g2S2ch(tier);
      const res = a.c * b.c; // dix-millièmes
      const miss = hide.length ? (hide[0][0] === 1 ? a : b) : null;
      const pre = miss ? `La branche marquée « ? » se complète d'abord : $1 - ${D(100 - miss.c)} = ${D(miss.c)}$. ` : '';
      return this.makeExact('2S2', tier, 'Probabilité d\'un chemin lue sur un arbre',
        'Multiplier les probabilités le long d\'un chemin',
        `Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${ev})$.`,
        this._xd(res / 10000),
        'La probabilité d\'une issue est le produit des probabilités portées par les branches du chemin qui y mène.',
        `Suis le chemin qui passe par $${this._g2Ev(a, '2S2')}$ puis par $${this._g2Ev(b, '2S2')}$${miss ? ', après avoir complété la branche manquante (somme égale à $1$ en chaque nœud)' : ''}.`,
        `${pre}Le chemin menant à $${ev}$ porte les probabilités $${D(a.c)}$ et $${D(b.c)}$, donc $P(${ev}) = ${D(a.c)} \\times ${D(b.c)} = ${this.dec(res / 10000)}$.`,
        { instruction: this._XDEC });
    },

    _g2S2tot(tier) {
      const three = Math.random() < 0.35;
      const T = this._g2TreeData(three);
      const bar = Math.random() < 0.35;
      const j = bar ? 1 : 0;
      const S = { e: T.S, bar };
      const Stex = this._g2Ev(S, '2S2');
      const k = this.randInt(0, T.lv1.length - 1);
      const hide = Math.random() < 0.4 ? [[2, k, j]] : [];
      const D = (c) => this.dec(c / 100);
      const terms = T.lv1.map((e, i) => [e, T.lv2[i][j]]);
      const tot = terms.reduce((s, [e, f]) => s + e.c * f.c, 0);
      const pre = hide.length ? `On complète d'abord la branche marquée « ? », issue de $${this._g2Ev(T.lv1[k], '2S2')}$ : $1 - ${D(T.lv2[k][1 - j].c)} = ${D(T.lv2[k][j].c)}$. ` : '';
      return this.makeExact('2S2', tier, 'Probabilité d\'un événement lue sur un arbre',
        'Additionner les probabilités des chemins qui réalisent un événement',
        `Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}**Pour aller plus loin.** Calculer $P(${Stex})$.`,
        this._xd(tot / 10000),
        `L'événement $${Stex}$ est réalisé par plusieurs chemins : sa probabilité est la somme des probabilités de ces chemins.`,
        `Il y a ${T.lv1.length === 3 ? 'trois' : 'deux'} chemins qui mènent à $${Stex}$ ; calcule la probabilité de chacun (produit le long des branches), puis additionne.`,
        `${pre}Les chemins menant à $${Stex}$ donnent $P(${Stex}) = ${terms.map(([e, f]) => `${D(e.c)} \\times ${D(f.c)}`).join(' + ')} = ${terms.map(([e, f]) => this.dec(e.c * f.c / 10000)).join(' + ')} = ${this.dec(tot / 10000)}$.`,
        { instruction: this._XDEC });
    },

    // =====================================================================
    // 1S1 : probabilités conditionnelles sur un arbre (notation \overline{A}, P_A(B))
    // =====================================================================

    _g2S1lec(tier) {
      const T = this._g2TreeData(false);
      const kind = this.randChoice(['root', 'cond', 'cond', 'cond']);
      const i = this.randInt(0, 1);
      const j = this.randInt(0, 1);
      const hidden = Math.random() < 0.6;
      const a = T.lv1[i];
      const b = T.lv2[i][j];
      const t = kind === 'root' ? a : b;
      if ([...T.lv1, ...T.lv2.flat()].filter((e) => e.c === t.c).length > 1) return this._g2S1lec(tier); // la valeur cherchée n'est pas sur une autre branche
      const lab = kind === 'root' ? `P(${this._g2Ev(a, '1S1')})` : `P_{${this._g2Ev(a, '1S1')}}(${this._g2Ev(b, '1S1')})`;
      const D = (c) => this.dec(c / 100);
      const hide = hidden ? [kind === 'root' ? [1, i] : [2, i, j]] : [];
      const where = kind === 'root' ? 'au premier niveau' : `sur la branche qui va de $${this._g2Ev(a, '1S1')}$ à $${this._g2Ev(b, '1S1')}$`;
      return this.makeExact('1S1', tier, 'Lire une probabilité sur un arbre pondéré',
        'Lire et compléter un arbre pondéré',
        `On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Déterminer $${lab}$.`,
        this._xd(t.c / 100),
        'Au premier niveau, on lit $P(A)$ et $P(\\overline{A})$ ; au second niveau, les branches issues de $A$ portent les probabilités conditionnelles $P_A(B)$ et $P_A(\\overline{B})$.',
        hidden ? 'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.' : `Cherche la probabilité inscrite ${where}.`,
        hidden
          ? `La probabilité $${lab}$ est portée par la branche marquée « ? », située ${where}. Les branches issues du même nœud ont une somme égale à $1$, donc $${lab} = 1 - ${D(100 - t.c)} = ${D(t.c)}$.`
          : `La probabilité $${lab}$ est inscrite ${where} : $${lab} = ${D(t.c)}$.`,
        { instruction: this._XDEC });
    },

    _g2S1tot(tier) {
      const frac = Math.random() < 0.4;
      if (frac) {
        const pool = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];
        const pa = this.randChoice(pool);
        const pb = this.randChoice(pool);
        const pc = this.randChoice(pool);
        if (pa[1] === 2 || pb === pc) return this._g2S1tot(tier); // la moyenne des branches tomberait juste
        const c = (r) => [r[1] - r[0], r[1]];
        const P = (r) => this._g2Pr(r, true);
        const lv1 = [{ e: 'A', bar: false, p: P(pa).txt }, { e: 'A', bar: true, p: P(c(pa)).txt }];
        const lv2 = [[{ e: 'B', bar: false, p: P(pb).txt }, { e: 'B', bar: true, p: P(c(pb)).txt }], [{ e: 'B', bar: false, p: P(pc).txt }, { e: 'B', bar: true, p: P(c(pc)).txt }]];
        const na = c(pa);
        const n = pa[0] * pb[0] * na[1] * pc[1] + na[0] * pc[0] * pa[1] * pb[1];
        const d = pa[1] * pb[1] * na[1] * pc[1];
        const t1 = this.frac(pa[0] * pb[0], pa[1] * pb[1]);
        const t2 = this.frac(na[0] * pc[0], na[1] * pc[1]);
        return this.makeExact('1S1', tier, 'Probabilités totales lues sur un arbre',
          'Appliquer la formule des probabilités totales sur un arbre pondéré',
          `On considère l'arbre pondéré ci-dessous.\n${this._g2Tree(lv1, lv2)}Calculer $P(B)$.`,
          this._xf(n, d),
          '$A$ et $\\overline{A}$ forment une partition de l\'univers : $P(B) = P(A \\cap B) + P(\\overline{A} \\cap B)$.',
          'Chaque probabilité d\'intersection est le produit des probabilités le long du chemin : $P(A \\cap B) = P(A) \\times P_A(B)$.',
          `D'après la formule des probabilités totales, $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B) = ${P(pa).tex} \\times ${P(pb).tex} + ${P(na).tex} \\times ${P(pc).tex} = ${t1} + ${t2} = ${this.frac(n, d)}$.`,
          { instruction: this._G2FRAC });
      }
      const three = Math.random() < 0.4;
      const T = this._g2TreeData(three);
      const S = T.S;
      const hide = Math.random() < 0.5 ? [[2, this.randInt(0, T.lv1.length - 1), 0]] : [];
      const D = (c) => this.dec(c / 100);
      const tot = T.lv1.reduce((s, e, i) => s + e.c * T.lv2[i][0].c, 0);
      if (tot === 5000 || tot * T.lv1.length === 100 * T.lv2.reduce((s, l) => s + l[0].c, 0)) return this._g2S1tot(tier); // la moyenne des branches tomberait juste
      const ev = (e) => this._g2Ev(e, '1S1');
      const pre = hide.length ? (() => { const k = hide[0][1]; return `On complète d'abord l'arbre : $P_{${ev(T.lv1[k])}}(${S}) = 1 - ${D(T.lv2[k][1].c)} = ${D(T.lv2[k][0].c)}$. `; })() : '';
      const part = three ? '$A$, $B$ et $C$ forment une partition de l\'univers' : '$A$ et $\\overline{A}$ forment une partition de l\'univers';
      return this.makeExact('1S1', tier, 'Probabilités totales lues sur un arbre',
        'Appliquer la formule des probabilités totales sur un arbre pondéré',
        `On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${S})$.`,
        this._xd(tot / 10000),
        `${part} : $P(${S})$ est la somme des probabilités des chemins qui mènent à $${S}$.`,
        `Calcule ${T.lv1.map((e) => `$P(${ev(e)} \\cap ${S})$`).join(three ? ', ' : ' et ').replace(/, (?=[^,]*$)/, ' et ')} (produits le long des chemins), puis additionne.`,
        `${pre}D'après la formule des probabilités totales, $P(${S}) = ${T.lv1.map((e) => `P(${ev(e)}) \\times P_{${ev(e)}}(${S})`).join(' + ')} = ${T.lv1.map((e, i) => `${D(e.c)} \\times ${D(T.lv2[i][0].c)}`).join(' + ')} = ${this.dec(tot / 10000)}$.`,
        { instruction: this._XDEC });
    },

    _g2S1bay(tier) {
      const T = this._g2TreeData(false);
      const [ia, jb] = this.randChoice([[0, 0], [0, 0], [1, 0], [0, 1]]);
      const ev = (e) => this._g2Ev(e, '1S1');
      const A = T.lv1[ia];
      const Bt = ev(T.lv2[0][jb]);
      const At = ev(A);
      const num = A.c * T.lv2[ia][jb].c;
      const den = T.lv1.reduce((s, e, i) => s + e.c * T.lv2[i][jb].c, 0);
      const D = (c) => this.dec(c / 100);
      const X = (v) => this.dec(v / 10000);
      const hide = Math.random() < 0.4 ? [[1, 1]] : [];
      const pre = hide.length ? `On complète d'abord l'arbre : $P(\\overline{A}) = 1 - ${D(T.lv1[0].c)} = ${D(T.lv1[1].c)}$. ` : '';
      if (A.c === 50 || T.lv2[0][jb].c === T.lv2[1][jb].c || 2 * num === den) return this._g2S1bay(tier); // une méthode fausse tomberait juste
      const lab = `P_{${Bt}}(${At})`;
      return this.makeExact('1S1', tier, 'Inverser un conditionnement sur un arbre',
        'Calculer $P_B(A)$ à partir d\'un arbre pondéré (formule de Bayes)',
        `On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $${lab}$.`,
        this._xf(num, den),
        `L'arbre donne des probabilités sachant $A$ ou $\\overline{A}$ ; pour conditionner par $${Bt}$, on utilise $${lab} = \\dfrac{P(${At} \\cap ${Bt})}{P(${Bt})}$.`,
        `Calcule $P(${At} \\cap ${Bt})$ (un chemin), puis $P(${Bt})$ par la formule des probabilités totales (deux chemins).`,
        `${pre}$P(${At} \\cap ${Bt}) = ${D(A.c)} \\times ${D(T.lv2[ia][jb].c)} = ${X(num)}$ et $P(${Bt}) = ${T.lv1.map((e, i) => `${D(e.c)} \\times ${D(T.lv2[i][jb].c)}`).join(' + ')} = ${X(den)}$. Donc $${lab} = \\dfrac{${X(num)}}{${X(den)}} = ${this.frac(num, den)}$.`,
        { instruction: this._G2FRAC });
    }
  });

  reg('2G1', 1, '_g2G1lec');
  reg('2G1', 2, '_g2G1mil');
  reg('2G1', 3, '_g2G1dist');
  reg('2G1', 4, '_g2G1quad');
  reg('2G3', 1, '_g2G3lec');
  reg('2G3', 2, '_g2G3eq');
  reg('2G3', 3, '_g2G3asso');
  reg('2G3', 4, '_g2G3inter');
  reg('2S2', 2, '_g2S2br');
  reg('2S2', 3, '_g2S2ch');
  reg('2S2', 4, '_g2S2tot');
  reg('1S1', 1, '_g2S1lec');
  reg('1S1', 2, '_g2S1tot');
  reg('1S1', 4, '_g2S1bay');
})();
