// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xf(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_figSlopes(nodes) {
    const n = nodes.length;
    const sl = [];
    const m = [];
    for (let i = 0; i < n - 1; i++) sl[i] = (nodes[i + 1].y - nodes[i].y) / (nodes[i + 1].x - nodes[i].x);
    m[0] = sl[0];
    m[n - 1] = sl[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = sl[i - 1] * sl[i] <= 0 ? 0 : (2 * sl[i - 1] * sl[i]) / (sl[i - 1] + sl[i]);
    return m;
  },
_figPath(nodes, X, Y) {
    const r = (v) => Math.round(v * 100) / 100;
    const m = this._figSlopes(nodes);
    let d = `M ${r(X(nodes[0].x))} ${r(Y(nodes[0].y))}`;
    for (let i = 0; i < nodes.length - 1; i++) {
      const h = (nodes[i + 1].x - nodes[i].x) / 3;
      d += ` C ${r(X(nodes[i].x + h))} ${r(Y(nodes[i].y + m[i] * h))} ${r(X(nodes[i + 1].x - h))} ${r(Y(nodes[i + 1].y - m[i + 1] * h))} ${r(X(nodes[i + 1].x))} ${r(Y(nodes[i + 1].y))}`;
    }
    return d;
  },
_figDots(nodes, X, Y, color) {
    const a = nodes[0];
    const b = nodes[nodes.length - 1];
    return `<circle cx="${X(a.x)}" cy="${Y(a.y)}" r="3.2" fill="${color}"/><circle cx="${X(b.x)}" cy="${Y(b.y)}" r="3.2" fill="${color}"/>`;
  },
_figDom() {
    for (;;) {
      const a = -this.randInt(3, 6);
      const b = this.randInt(3, 6);
      if (b - a >= 7 && b - a <= 10) return [a, b];
    }
  },
_figCurve(xa, xb, tours) {
    const n = xb - xa;
    const turns = Math.min(tours, Math.floor((n - 4) / 2) + 1);
    for (;;) {
      const marks = [];
      for (let g = 0; g < 60 && marks.length < turns; g++) {
        const c = this.randInt(2, n - 2);
        if (marks.every((k) => Math.abs(k - c) >= 2)) marks.push(c);
      }
      if (marks.length < turns) continue;
      let up = Math.random() < 0.5;
      const ys = [this.randInt(-4, 4)];
      let ok = true;
      for (let i = 1; i <= n && ok; i++) {
        if (marks.includes(i - 1)) up = !up;
        const y = ys[i - 1] + (up ? 1 : -1) * this.randChoice([1, 1, 2]);
        if (Math.abs(y) > 5) ok = false;
        else ys.push(y);
      }
      if (ok) return ys.map((y, i) => ({ x: xa + i, y }));
    }
  },
_figTurns(nodes) {
    const t = [0];
    for (let i = 1; i < nodes.length - 1; i++) if ((nodes[i].y - nodes[i - 1].y) * (nodes[i + 1].y - nodes[i].y) < 0) t.push(i);
    t.push(nodes.length - 1);
    return t;
  },
_figOne(nodes) {
    const ys = nodes.map((p) => p.y);
    const xa = nodes[0].x;
    const xb = nodes[nodes.length - 1].x;
    const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}], passant par les points ${nodes.map((p) => `(${p.x} ; ${p.y})`).join(', ')}.`;
    return this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin: Math.min(-1, Math.min(...ys) - 1), ymax: Math.max(1, Math.max(...ys) + 1), label },
      (X, Y) => `<path d="${this._figPath(nodes, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${this._figDots(nodes, X, Y, '#2563eb')}`);
  }
});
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
_1T5_ev(cs, x) { return this._r(cs.reduce((s, c) => s * x + c, 0)); },
_1T5_der(cs) { const n = cs.length - 1; return cs.slice(0, -1).map((c, i) => this._r(c * (n - i))); },
_1T5_fac(k, r1, r2) {
    const f = (r) => (r === 0 ? 'x' : `(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})`);
    const rs = r2 === 0 ? [r2, r1] : [r1, r2];
    return `${k === 1 ? '' : k === -1 ? '-' : k}${rs.map(f).join('')}`;
  },
_1T5_tanRaw(m, a, fa) {
    if (a === 0 || m === 0) return null;
    const fac = `(x ${a > 0 ? '-' : '+'} ${Math.abs(a)})`;
    const coef = m === 1 ? fac : m === -1 ? `-${fac}` : `${m}${fac}`;
    return fa === 0 ? coef : `${coef} ${fa < 0 ? '-' : '+'} ${Math.abs(fa)}`;
  },
_1T5_terms(cs) {
    const n = cs.length - 1; const parts = [];
    cs.forEach((c, i) => {
      const d = n - i;
      if (!c || d === 0) return;
      const mono = Array(d + 1).fill(0); mono[0] = c;
      const dm = Array(d).fill(0); dm[0] = c * d;
      parts.push(`$(${this._1T5_px(mono)})' = ${this._1T5_px(dm)}$`);
    });
    return parts.join(', ');
  },
_1T5_MOB: [
    { s: 'Un scooter démarre à un feu tricolore', a: [1, 1.5, 2], b: [0], tmax: 8 },
    { s: 'Un train accélère en sortie de gare', a: [0.25, 0.5], b: [4, 5, 6], tmax: 20 },
    { s: 'Un cycliste aborde une descente', a: [0.1, 0.2, 0.3], b: [5, 6, 8], tmax: 30 },
    { s: 'Une bille est lâchée sans vitesse initiale depuis un pont', a: [4.9], b: [0], tmax: 3 },
    { s: 'Une voiture s\'insère sur une voie rapide', a: [0.5, 1, 1.5], b: [10, 12, 15], tmax: 10 }
  ],
gen_1T5(tier) {
    const g4 = this._g4X('1T5', tier, 3);
    if (g4) return g4;
    const T = '1T5';
    const px = (cs) => this._1T5_px(cs);
    const D = (x) => this.dec(x, 4);
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const deg = this.randChoice([2, 3, 3]);
        let cs; let ds;
        do {
          cs = deg === 3 ? [this.randNonZero(-5, 5), this.randInt(-6, 6), this.randInt(-9, 9), this.randInt(-9, 9)]
            : [this.randNonZero(-6, 6), this.randInt(-9, 9), this.randInt(-9, 9)];
          ds = this._1T5_der(cs);
        } while (ds.filter((c) => c !== 0).length < 2 || cs[cs.length - 1] === 0);
        const k = cs[cs.length - 1];
        const keepK = `$f'(x) = ${px(ds)} ${k < 0 ? '-' : '+'} ${Math.abs(k)}$`;
        return this._xa([this._xdev(ds), "Écrire $f'(x)$ sous forme développée et réduite.", null, 'developpement'], T, 1, 'Dérivée d\'une fonction polynôme',
          'Calculer la dérivée d\'une fonction polynôme de degré au plus 3',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. Déterminer $f'(x)$.`,
          `$f'(x) = ${px(ds)}$`,
          [keepK, `$f'(x) = ${px(cs.slice(0, -1))}$`, `$f'(x) = ${px([...ds, 0])}$`, `$f'(x) = ${px(ds.map((c, i) => (i === 0 ? -c : c)))}$`],
          'On dérive terme à terme : $(x^3)\' = 3x^2$, $(x^2)\' = 2x$, $(x)\' = 1$, une constante a une dérivée nulle, et un coefficient multiplicatif se conserve.',
          `Commence par le terme de plus haut degré : ${this._1T5_terms([cs[0], ...Array(deg).fill(0)])}.`,
          `${this._1T5_terms(cs)} et la constante $${k}$ a une dérivée nulle. Donc $f'(x) = ${px(ds)}$.`
        );
      }
      if (fam === 1) {
        const cubic = Math.random() < 0.35;
        const cs = cubic ? [this.randNonZero(-2, 2), this.randInt(-3, 3), this.randInt(-6, 6), this.randInt(-5, 5)]
          : [this.randNonZero(-4, 4), this.randInt(-8, 8), this.randInt(-9, 9)];
        const ds = this._1T5_der(cs);
        const a = this.randNonZero(-3, 4);
        const v = this._1T5_ev(ds, a);
        return this._xa([String(v), this._VAL], T, 1, 'Nombre dérivé en un point',
          'Calculer un nombre dérivé à l\'aide de la fonction dérivée',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. Calculer $f'(${a})$.`,
          `$f'(${a}) = ${v}$`,
          [`$f'(${a}) = ${this._1T5_ev(cs, a)}$`, `$f'(${a}) = ${this._1T5_ev(ds, -a)}$`, `$f'(${a}) = ${this._1T5_ev(ds, 1)}$`, `$f'(${a}) = ${this._r(v - ds[ds.length - 1])}$`],
          'On détermine d\'abord l\'expression de $f\'(x)$ en dérivant terme à terme, puis on remplace $x$ par la valeur demandée.',
          `On trouve $f'(x) = ${px(ds)}$ ; remplace $x$ par $${a}$.`,
          `$f'(x) = ${px(ds)}$, donc $f'(${a}) = ${px(ds).replace(/x/g, `\\times ${this.paren(a)}`).replace(/(^|\s|-)\\times /g, '$1').replace(/\\times \((-?\d+)\)\^/g, '\\times ($1)^')} = ${v}$.`
            .replace(/(\d)\\times/g, '$1 \\times')
        );
      }
      const xA = this.randInt(-3, 3); const yA = this.randInt(-4, 6);
      const dx = this.randInt(1, 4); let dy;
      do { dy = this.randInt(-8, 8); } while (dy === 0);
      const xB = xA + dx; const yB = yA + dy;
      const ans = this.frac(dy, dx);
      const sub = (u, w) => (w === 0 ? `${u}` : `${u} - ${this.paren(w)}`);
      return this._xa([window.MathsLyceeGenerators._xf(dy, dx), this._VAL + ' Une fraction irréductible est acceptée.'], T, 1, 'Nombre dérivé et tangente',
        'Interpréter le nombre dérivé comme coefficient directeur de la tangente',
        `La courbe d'une fonction $f$ admet au point $A(${xA} ; ${yA})$ une tangente $T$ qui passe aussi par le point $B(${xB} ; ${yB})$. Déterminer $f'(${xA})$.`,
        `$f'(${xA}) = ${ans}$`,
        [`$f'(${xA}) = ${this.frac(dx, dy)}$`, `$f'(${xA}) = ${this.frac(-dy, dx)}$`, `$f'(${xA}) = ${yA}$`, `$f'(${xA}) = ${dy}$`],
        'Le nombre dérivé $f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ : $m = \\frac{y_B - y_A}{x_B - x_A}$.',
        `Ici $y_B - y_A = ${sub(yB, yA)}$ et $x_B - x_A = ${sub(xB, xA)}$.`,
        `$f'(${xA})$ est le coefficient directeur de $T$ : $f'(${xA}) = \\frac{${sub(yB, yA)}}{${sub(xB, xA)}} = ${ans}$.`
      );
    }
    if (tier === 2) {
      if (fam === 0) {
        let cs; let a; let m; let fa; let p;
        do {
          cs = [this.randNonZero(-3, 3), this.randInt(-6, 6), this.randInt(-6, 6)];
          a = this.randInt(-3, 3);
          m = this._1T5_ev(this._1T5_der(cs), a); fa = this._1T5_ev(cs, a); p = fa - m * a;
        } while (m === 0);
        const eq = (u, w) => `$y = ${this.poly([[u, 'x'], [w, '']])}$`;
        const raw = this._1T5_tanRaw(m, a, fa);
        return this._xa([this._xeq(m, p), this._XDROITE, null, 'equationDroite'], T, 2, 'Équation réduite d\'une tangente',
          'Déterminer l\'équation réduite d\'une tangente',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${a}$.`,
          eq(m, p),
          [eq(m, fa), eq(fa, m), eq(-m, p), eq(m, fa + m * a), eq(m + 1, p)],
          'La tangente au point d\'abscisse $a$ a pour équation $y = f\'(a)(x - a) + f(a)$ : il faut calculer $f(a)$ et $f\'(a)$.',
          `$f'(x) = ${px(this._1T5_der(cs))}$ ; calcule $f(${a})$ et $f'(${a})$.`,
          `$f(${a}) = ${fa}$ et $f'(x) = ${px(this._1T5_der(cs))}$, donc $f'(${a}) = ${m}$. ${raw ? `$y = ${raw}$, soit ` : 'D\'où '}${eq(m, p)}.`
        );
      }
      if (fam === 1) {
        const C = this.randChoice(this._1T5_MOB);
        const a = this.randChoice(C.a); const b = this.randChoice(C.b);
        const t0 = this.randInt(2, C.tmax);
        const v = this._r(2 * a * t0 + b);
        const d0 = this._r(a * t0 * t0 + b * t0);
        return this._xa([this.decText(v), this._VAL], T, 2, 'Vitesse instantanée',
          'Interpréter un nombre dérivé comme une vitesse',
          `${C.s}. La distance parcourue (en mètres) au bout de $t$ secondes est $d(t) = ${this._1T5_px([a, b, 0], 't')}$. On admet que la vitesse instantanée (en m/s) à l'instant $t$ est $d'(t)$. Calculer la vitesse à l'instant $t = ${t0}$.`,
          `$${D(v)}$ m/s`,
          [`$${D(this._r(d0 / t0))}$ m/s`, `$${D(d0)}$ m/s`, `$${D(this._r(a * t0 + b))}$ m/s`, `$${D(this._r(2 * a * t0))}$ m/s`].filter((s) => s !== `$${D(v)}$ m/s`),
          'La vitesse instantanée est la dérivée de la distance parcourue : on calcule $d\'(t)$ puis on remplace $t$ par l\'instant demandé.',
          `$d'(t) = ${this._1T5_px([2 * a, b], 't')}$.`,
          `$d'(t) = ${this._1T5_px([this._r(2 * a), b], 't')}$, donc $d'(${t0}) = ${D(this._r(2 * a))} \\times ${t0}${b ? ` + ${D(b)}` : ''} = ${D(v)}$. La vitesse vaut $${D(v)}$ m/s (à ne pas confondre avec la vitesse moyenne $\\frac{d(${t0})}{${t0}}$ depuis le départ).`
        );
      }
      const a = this.randNonZero(-3, 3); const s = this.randNonZero(-4, 4); const c = this.randInt(-6, 6);
      const cs = [a, -2 * a * s, c];
      const up = Math.random() < 0.5;
      const inc = `$[${s} ; +\\infty[$`; const dec = `$]-\\infty ; ${s}]$`;
      const good = (a > 0) === up ? inc : dec;
      const bad = good === inc ? dec : inc;
      return this.makeMcq(T, 2, 'Sens de variation et signe de la dérivée',
        'Déduire le sens de variation du signe de la dérivée',
        `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. Sur quel intervalle $f$ est-elle ${up ? 'croissante' : 'décroissante'} ?`,
        good,
        [bad, `$[${-s} ; +\\infty[$`, `$]-\\infty ; ${-s}]$`, `$[${c} ; +\\infty[$`].filter((o) => o !== good),
        'On étudie le signe de $f\'(x)$ : $f$ est croissante là où $f\'(x) \\geqslant 0$ et décroissante là où $f\'(x) \\leqslant 0$.',
        `$f'(x) = ${px([2 * a, -2 * a * s])}$ s'annule en $x = ${s}$.`,
        `$f'(x) = ${px([2 * a, -2 * a * s])} = ${2 * a}(x ${s > 0 ? '-' : '+'} ${Math.abs(s)})$ est ${a > 0 ? 'négative' : 'positive'} avant $${s}$ et ${a > 0 ? 'positive' : 'négative'} après. Donc $f$ est ${a > 0 ? 'décroissante' : 'croissante'} sur $]-\\infty ; ${s}]$ et ${a > 0 ? 'croissante' : 'décroissante'} sur $[${s} ; +\\infty[$ : la réponse est ${good}.`
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        const a = this.randNonZero(-3, 3); const s = this.randInt(-4, 5); const c = this.randInt(-8, 8);
        const cs = [a, -2 * a * s, c];
        if (cs[1] === 0) return this.gen_1T5(3);
        const m = this._1T5_ev(cs, s);
        const kind = a > 0 ? 'minimum' : 'maximum';
        return this._xa([String(m), this._VAL], T, 3, 'Extremum d\'une fonction du second degré',
          'Déterminer un extremum à l\'aide de la dérivée',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. Étudier le signe de $f'(x)$ et en déduire la valeur de l'extremum de $f$.`,
          `$${m}$`,
          [`$${s}$`, `$${this._1T5_ev(cs, -s)}$`, `$${c}$`, `$${this._1T5_ev(cs, s + 1)}$`],
          'L\'extremum est atteint là où $f\'$ s\'annule en changeant de signe ; sa valeur est l\'image de ce nombre par $f$ (et non le nombre lui-même).',
          `$f'(x) = ${px([2 * a, -2 * a * s])}$ ; cherche où elle s'annule.`,
          `$f'(x) = ${px([2 * a, -2 * a * s])}$ s'annule en $x = ${s}$ ; elle est ${a > 0 ? 'négative' : 'positive'} avant et ${a > 0 ? 'positive' : 'négative'} après. Donc $f$ est ${a > 0 ? 'décroissante puis croissante' : 'croissante puis décroissante'} : elle admet un ${kind} en $x = ${s}$, égal à $f(${s}) = ${m}$.`
        );
      }
      if (fam === 1) {
        let k; let r1; let r2;
        do {
          k = this.randChoice([1, -1, 2, -2]); r1 = this.randInt(-3, 2); r2 = r1 + this.randInt(1, 4);
        } while ((k * (r1 + r2)) % 2 !== 0);
        const cs = [k, -3 * k * (r1 + r2) / 2, 3 * k * r1 * r2, this.randInt(-6, 6)];
        const wantMax = Math.random() < 0.5;
        const xm = (k > 0) === wantMax ? r1 : r2; const xo = xm === r1 ? r2 : r1;
        const val = this._1T5_ev(cs, xm);
        const dsx = this._1T5_der(cs);
        return this._xa([String(val), this._VAL], T, 3, 'Extremum local d\'un polynôme de degré 3',
          'Étudier les variations d\'un polynôme de degré 3',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. On admet que $f'(x) = ${this._1T5_fac(3 * k, r1, r2)}$. Quelle est la valeur du ${wantMax ? 'maximum' : 'minimum'} local de $f$ ?`,
          `$${val}$`,
          [`$${this._1T5_ev(cs, xo)}$`, `$${xm}$`, `$${cs[3]}$`, `$${this._1T5_ev(cs, -xm)}$`],
          'On dresse le tableau de signes de $f\'(x)$ (signe d\'un produit de facteurs) : un maximum local correspond au passage de $+$ à $-$, un minimum local au passage de $-$ à $+$.',
          `$f'(x)$ s'annule en $${r1}$ et en $${r2}$ ; elle est du signe de $${3 * k}$ à l'extérieur de ces deux nombres.`,
          `En développant, $f'(x) = ${px(dsx)}$, ce qui confirme l'expression donnée. $f'(x)$ est du signe de $${3 * k}$ à l'extérieur de $[${r1} ; ${r2}]$ et du signe contraire entre $${r1}$ et $${r2}$. Donc $f$ est ${k > 0 ? 'croissante, puis décroissante sur' : 'décroissante, puis croissante sur'} $[${r1} ; ${r2}]$, puis ${k > 0 ? 'croissante' : 'décroissante'}. Le ${wantMax ? 'maximum' : 'minimum'} local est atteint en $x = ${xm}$ : $f(${xm}) = ${val}$.`
        );
      }
      let cs; let a; let m; let fa;
      do {
        cs = [this.randNonZero(-2, 2), this.randInt(-3, 3), this.randInt(-5, 5), this.randInt(-5, 5)];
        a = this.randNonZero(-2, 2);
        m = this._1T5_ev(this._1T5_der(cs), a); fa = this._1T5_ev(cs, a);
      } while (m === 0);
      const p = fa - m * a;
      const eq = (u, w) => `$y = ${this.poly([[u, 'x'], [w, '']])}$`;
      const raw = this._1T5_tanRaw(m, a, fa);
      return this._xa([this._xeq(m, p), this._XDROITE, null, 'equationDroite'], T, 3, 'Tangente à une courbe de degré 3',
        'Déterminer l\'équation réduite d\'une tangente',
        `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${a}$.`,
        eq(m, p),
        [eq(m, fa), eq(fa, m), eq(-m, p), eq(m, fa + m * a)],
        'On applique $y = f\'(a)(x - a) + f(a)$ après avoir calculé $f(a)$ et le nombre dérivé $f\'(a)$.',
        `$f'(x) = ${px(this._1T5_der(cs))}$.`,
        `$f(${a}) = ${fa}$ ; $f'(x) = ${px(this._1T5_der(cs))}$, donc $f'(${a}) = ${m}$. $y = ${raw}$, soit ${eq(m, p)}.`
      );
    }
    if (fam === 0) {
      let k; let r1; let r2; let cs; let best;
      do {
        k = this.randChoice([-1, -2]); r1 = this.randInt(-4, -1); r2 = this.randInt(3, 8);
        cs = [k, -3 * k * (r1 + r2) / 2, 3 * k * r1 * r2, -this.randChoice([20, 30, 40, 50, 60, 80, 100])];
        best = this._1T5_ev(cs, r2);
      } while (!Number.isInteger(cs[1]) || best <= 0 || best > 400);
      const L = r2 + this.randInt(2, 4);
      return this._xa([String(best), this._VAL], T, 4, 'Bénéfice maximal',
        'Optimiser une grandeur à l\'aide de la dérivée',
        `Une entreprise fabrique et vend $x$ centaines d'objets par mois, avec $0 \\leqslant x \\leqslant ${L}$. Son bénéfice mensuel, en milliers d'euros, est $B(x) = ${px(cs)}$. On admet que $B'(x) = ${this._1T5_fac(3 * k, r1, r2)}$. Quel est le bénéfice maximal, en milliers d'euros ?`,
        `$${best}$`,
        [`$${r2}$`, `$${this._1T5_ev(cs, L)}$`, `$${this._1T5_ev(cs, r2 - 1)}$`, `$${-cs[3]}$`],
        'On étudie le signe de $B\'(x)$ sur l\'intervalle d\'étude ; le maximum est atteint là où $B\'$ passe du signe $+$ au signe $-$.',
        `Sur $[0 ; ${L}]$, le facteur $x ${r1 < 0 ? '+' : '-'} ${Math.abs(r1)}$ est positif : $B'(x)$ a le signe de $${3 * k}(x - ${r2})$.`,
        `Sur $[0 ; ${L}]$, $x ${r1 < 0 ? '+' : '-'} ${Math.abs(r1)} > 0$, donc $B'(x)$ a le signe de $${3 * k}(x - ${r2})$ : positif sur $[0 ; ${r2}[$, négatif sur $]${r2} ; ${L}]$. $B$ est croissante puis décroissante : le bénéfice est maximal pour $x = ${r2}$, soit $${r2 * 100}$ objets, et vaut $B(${r2}) = ${best}$ milliers d'euros.`
      );
    }
    if (fam === 1) {
      const kk = this.randInt(2, 6); const L = 6 * kk; const xs = kk; const V = 16 * kk ** 3;
      const askX = Math.random() < 0.5;
      const V3 = (x) => x * (L - 2 * x) ** 2;
      return this._xa([String(askX ? xs : V), this._VAL], T, 4, askX ? 'Boîte de volume maximal : dimension' : 'Boîte de volume maximal : volume',
        'Optimiser un volume à l\'aide de la dérivée',
        `Dans une plaque carrée de carton de $${L}$ cm de côté, on découpe aux quatre coins des carrés de côté $x$ cm, avec $0 < x < ${L / 2}$, puis on relève les bords pour former une boîte sans couvercle. Son volume est $V(x) = x(${L} - 2x)^2 = ${px([4, -4 * L, L * L, 0])}$ (en cm³). On admet que $V'(x) = (${L} - 2x)(${L} - 6x)$. ${askX ? 'Pour quelle valeur de $x$ (en cm) le volume est-il maximal ?' : 'Quel est le volume maximal de la boîte, en cm³ ?'}`,
        `$${askX ? xs : V}$`,
        askX ? [`$${L / 2}$`, `$${2 * kk}$`, `$${V}$`, `$${kk + 1}$`] : [`$${V3(xs + 1)}$`, `$${V3(2 * kk)}$`, `$${xs}$`, `$${L * L * L / 4}$`],
        askX ? 'On étudie le signe de $V\'(x)$ sur l\'intervalle d\'étude : la valeur cherchée est celle où $V\'$ passe du signe $+$ au signe $-$.' : 'On dresse le tableau de variations de $V$ grâce au signe de $V\'(x)$, puis on calcule l\'image par $V$ de la valeur où le maximum est atteint.',
        askX ? `Sur $]0 ; ${L / 2}[$, le facteur $${L} - 2x$ est strictement positif : le signe de $V'(x)$ est donc celui de $${L} - 6x$. Cherche où ce facteur change de signe.`
          : `Sur $]0 ; ${L / 2}[$, le facteur $${L} - 2x$ est strictement positif ; $${L} - 6x$ s'annule en $x = ${xs}$.`,
        `Sur $]0 ; ${L / 2}[$, $${L} - 2x > 0$, donc $V'(x)$ a le signe de $${L} - 6x$ : positif pour $x < ${xs}$, négatif pour $x > ${xs}$. $V$ est croissante puis décroissante : le volume est maximal pour $x = ${xs}$ cm et vaut $V(${xs}) = ${xs} \\times ${L - 2 * xs}^2 = ${V}$ cm³.`
      );
    }
    let cs; let xs; let m; let q;
    do {
      cs = [this.randNonZero(-3, 3), this.randInt(-6, 6), this.randInt(-6, 6)];
      xs = this.randNonZero(-3, 3);
      m = 2 * cs[0] * xs + cs[1]; q = this.randInt(-5, 5);
    } while (m === 0);
    const fx = this._1T5_ev(cs, xs); const p = fx - m * xs;
    if (p === q) return this.gen_1T5(4);
    const eq = (u, w) => `$y = ${this.poly([[u, 'x'], [w, '']])}$`;
    return this._xa([this._xeq(m, p), this._XDROITE, null, 'equationDroite'], T, 4, 'Tangente parallèle à une droite',
      'Utiliser le coefficient directeur d\'une tangente',
      `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${px(cs)}$ et $D$ la droite d'équation $y = ${this.poly([[m, 'x'], [q, '']])}$. La courbe de $f$ admet une tangente parallèle à $D$. Déterminer l'équation réduite de cette tangente.`,
      eq(m, p),
      [eq(m, q), eq(m, fx), eq(xs, fx), eq(m, -p), eq(-m, p), eq(m, p + 1), eq(m + 1, p)],
      'Deux droites sont parallèles lorsqu\'elles ont le même coefficient directeur : on cherche $a$ tel que $f\'(a)$ soit égal au coefficient directeur de $D$.',
      `$f'(x) = ${px(this._1T5_der(cs))}$ ; résous $f'(a) = ${m}$.`,
      `$f'(x) = ${px(this._1T5_der(cs))}$. $f'(a) = ${m} \\iff ${this._1T5_px([2 * cs[0], cs[1]], 'a')} = ${m} \\iff ${this._1T5_px([2 * cs[0], 0], 'a')} = ${m - cs[1]} \\iff a = ${xs}$. Puis $f(${xs}) = ${fx}$, d'où $y = ${this._1T5_tanRaw(m, xs, fx)}$, soit ${eq(m, p)}.`
    );
  },
_g4slope(xa, ya, xb, yb) {
    if (xb < xa) [xa, ya, xb, yb] = [xb, yb, xa, ya];
    const s = `\\frac{${ya < 0 ? `${yb} - (${ya})` : `${yb} - ${ya}`}}{${xa < 0 ? `${xb} - (${xa})` : `${xb} - ${xa}`}}`;
    return xb - xa === 1 ? s : `${s} = \\frac{${yb - ya}}{${xb - xa}}`;
  },
_g4TanData(noFlat) {
    const L = this._g4L();
    for (;;) {
      const a = this.randChoice([1, -1, 2, -2]);
      const al = this.randInt(-2, 2);
      const be = a > 0 ? this.randInt(-3, 1) : this.randInt(-1, 3);
      const d = this.randChoice(noFlat ? [-2, -1, 1, 2] : [-2, -1, -1, 0, 1, 1, 2]);
      const x0 = al + d; const f0 = a * d * d + be; const m = 2 * a * d;
      if (Math.abs(m) > 4 || Math.abs(f0) > 6 || (m === 0 && f0 === 0)) continue;
      const e = this.randChoice([-1, 1]);
      const xB = x0 + e; const yB = f0 + m * e;
      if (Math.abs(yB) > 7) continue;
      const p = f0 - m * x0;
      return { a, al, be, x0, f0, m, p, e, xB, yB, fig: L._figParab(a, al, be, [[x0, f0, 'A'], [xB, yB, 'B']], [m, p]) };
    }
  },
_g4TanNb(ch, tier) {
    const { x0, f0, m, e, xB, yB, fig } = this._g4TanData(false);
    const P = (v) => this._g4p(v);
    const A = (v) => `$f'(${x0}) = ${v}$`;
    return this._xa([String(m), this._VAL], ch, tier, 'Nombre dérivé lu sur une tangente',
      'Lire un nombre dérivé comme coefficient directeur d\'une tangente',
      `On a tracé la courbe d'une fonction $f$ et sa tangente $T$ (en pointillés) au point $A$ d'abscisse $${x0}$. La tangente $T$ passe aussi par le point $B$.\n${fig}Déterminer graphiquement $f'(${x0})$.`,
      A(m),
      this._g4d(A(m), [A(f0), A(-m), A(yB), A(m + 1), A(m - 1)]),
      'Le nombre dérivé $f\'(a)$ est le coefficient directeur de la tangente à la courbe au point d\'abscisse $a$.',
      'Lis les coordonnées des points $A$ et $B$ de la tangente, puis calcule $\\frac{y_B - y_A}{x_B - x_A}$.',
      `On lit $A(${x0} ; ${f0})$ et $B(${xB} ; ${yB})$. Le coefficient directeur de $T$ est $${this._g4slope(x0, f0, xB, yB)} = ${m}$, donc $f'(${x0}) = ${m}$.${m === 0 ? ' La tangente est horizontale : $A$ est le sommet de la courbe.' : ''}`
    );
  },
_g4TanEq(ch, tier) {
    const { x0, f0, m, p, e, xB, yB, fig } = this._g4TanData(true);
    const P = (v) => this._g4p(v);
    const eq = (u, w) => `$y = ${this.poly([[u, 'x'], [w, '']])}$`;
    return this._xa([this._xeq(m, p), this._XDROITE, null, 'equationDroite'], ch, tier, 'Équation d\'une tangente lue sur une figure',
      'Déterminer l\'équation réduite d\'une tangente à partir d\'une lecture graphique',
      `On a tracé la courbe d'une fonction $f$ et sa tangente $T$ (en pointillés) au point $A$ d'abscisse $${x0}$. La tangente $T$ passe aussi par le point $B$.\n${fig}Déterminer l'équation réduite de la tangente $T$.`,
      eq(m, p),
      this._g4d(eq(m, p), [eq(m, f0), eq(-m, p), eq(m, p + m), eq(f0, m), eq(m, -p)]),
      'L\'équation réduite de $T$ s\'écrit $y = mx + p$ : $m = f\'(' + x0 + ')$ est son coefficient directeur, et $p$ se trouve en écrivant que $A$ est sur $T$.',
      'Lis les coordonnées des points $A$ et $B$ pour calculer le coefficient directeur $m$.',
      `On lit $A(${x0} ; ${f0})$ et $B(${xB} ; ${yB})$, donc $m = ${this._g4slope(x0, f0, xB, yB)} = ${m}$ ; c'est aussi $f'(${x0})$. Comme $A$ est sur $T$ : $${f0} = ${m} \\times ${P(x0)} + p$, d'où $p = ${x0 === 0 ? `${f0}` : `${f0} - ${P(m * x0)} = ${p}`}$. Donc $T$ : ${eq(m, p)}.`
    );
  },
_g4DerSig(ch, tier) {
    const L = this._g4L();
    const [xa, xb] = L._figDom();
    const nodes = L._figCurve(xa, xb, 1);
    const k = L._figTurns(nodes)[1];
    const xc = nodes[k].x; const yc = nodes[k].y;
    const firstUp = nodes[1].y > nodes[0].y;
    const wantNeg = Math.random() < 0.5;
    const op = wantNeg ? '\\leqslant' : '\\geqslant';
    const left = `$[${xa} ; ${xc}]$`; const right = `$[${xc} ; ${xb}]$`;
    const good = wantNeg === !firstUp ? left : right;
    const piece = good === left ? nodes.slice(0, k + 1) : nodes.slice(k);
    const ys = piece.map((n) => n.y);
    const wr = this._g4d(good, [good === left ? right : left, `$[${Math.min(...ys)} ; ${Math.max(...ys)}]$`, `$[${xa} ; ${xb}]$`, good === left ? `$[${xa} ; ${xc}[$` : `$]${xc} ; ${xb}]$`]);
    return this._xa('keep', ch, tier, 'Signe de la dérivée lu sur une courbe',
      'Relier le signe de la dérivée au sens de variation lu sur une courbe',
      `La courbe ci-dessous représente une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${L._figOne(nodes)}Quel est l'ensemble des réels $x$ de $[${xa} ; ${xb}]$ tels que $f'(x) ${op} 0$ ?`,
      good, wr,
      'Le signe de la dérivée donne le sens de variation : $f\'(x) \\geqslant 0$ là où $f$ est croissante, $f\'(x) \\leqslant 0$ là où $f$ est décroissante.',
      'Repère l\'abscisse du point où la courbe change de sens de variation.',
      `La courbe est ${firstUp ? 'croissante' : 'décroissante'} sur $[${xa} ; ${xc}]$, puis ${firstUp ? 'décroissante' : 'croissante'} sur $[${xc} ; ${xb}]$ ; au point $(${xc} ; ${yc})$, elle change de sens, la tangente y est horizontale et $f'(${xc}) = 0$. On a $f'(x) ${op} 0$ là où $f$ est ${wantNeg ? 'décroissante' : 'croissante'}, c'est-à-dire sur ${good}.`
    );
  }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1T5': { 1: ['_g4TanNb'], 2: ['_g4TanEq'], 3: ['_g4DerSig'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T5() {
      const a = rnd(1, 4), b = rnd(2, 9), c = rnd(1, 9);
      return {
        type: 'relations', sujet: 'dériver un polynôme', intro: `Soit $f(x) = ${poly(a, 0, b, c)}$. ${nom()} calcule $f'(x)$.`, fausse: 3, v: { xs: XS, "f'": (x) => 3 * a * x * x + b },
        lignes: [{ t: `La dérivée de $${a === 1 ? '' : a}x^3$ est $${3 * a}x^2$.`, c: `3*${a} = ${3 * a}` }, { t: `La dérivée de $${b}x$ est $${b}$.`, c: `${b} = ${b}` }, { t: `La dérivée de $${c}$ est $${c}$.`, c: `${c} = 0` }, `$f'(x) = ${3 * a}x^2 + ${b} + ${c}$`],
        pourquoi: 'Une fonction constante ne varie pas : sa dérivée est **nulle**.',
        correction: `$f'(x) = ${3 * a}x^2 + ${b}$.`,
        demande: 'Quelle est l\'expression juste de $f\'(x)$ ?', reponse: poly(3 * a, 0, b), cible: "f'(x)", plus: { answerType: 'developpement', placeholder: 'Par exemple 6x^2 + 5' },
        indice: 'Quelle est la pente de la courbe d\'une fonction constante ?', indice2: 'Vérifie les dérivées terme à terme.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T5"] = "24f018";
