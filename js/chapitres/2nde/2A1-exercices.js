// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2A1(tier) {
    const xq = this._lyX('2A1', tier, [2, 2, 3, 1][tier - 1]);
    if (xq) return xq;
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    if (tier === 1) {
      const kind = this.randInt(0, 2);
      if (kind <= 1) {
        const a = this.randNonZero(-4, 4);
        const b = this.randInt(-6, 6);
        const c = this.randInt(-9, 9);
        const x0 = this.randNonZero(-5, 5);
        const f = this.polyX([a, b, c]);
        const v = a * x0 * x0 + b * x0 + c;
        const e1 = -a * x0 * x0 + b * x0 + c;
        const e2 = a * 2 * x0 + b * x0 + c;
        const e3 = a * x0 * x0 - b * x0 + c;
        return this.makeMcq('2A1', 1, 'Calcul d\'image',
          'Calculer l\'image d\'un nombre par une fonction polynôme',
          `Soit $f(x) = ${f}$. Quelle est l'image de $${x0}$ par $f$ ?`,
          `$f(${x0}) = ${v}$`,
          [`$f(${x0}) = ${e1}$`, `$f(${x0}) = ${e2}$`, `$f(${x0}) = ${e3}$`, `$f(${x0}) = ${v + 2}$`, `$f(${x0}) = ${-v}$`],
          'Remplace chaque $x$ par la valeur, entre parenthèses si elle est négative.',
          `Attention : $${this.paren(x0)}^2 = ${this.paren(x0)} \\times ${this.paren(x0)}$ est positif.`,
          `$f(${x0}) = ${this.poly([[a, `\\times ${this.paren(x0)}^2`], [b, `\\times ${this.paren(x0)}`], [c, '']]).replace(/^-\\times/, '-1 \\times').replace(/^\\times /, '')} = ${v}$.`
        );
      }
      const a = this.randNonZero(-4, 4);
      const b = this.randInt(-6, 6);
      const c = this.randInt(1, 3);
      const d = this.randNonZero(-6, 6);
      if (a * d === b * c) return this.gen_2A1(1);
      let x0 = this.randInt(-5, 5);
      while (c * x0 + d === 0) x0 = this.randInt(-5, 5);
      const num = a * x0 + b;
      const den = c * x0 + d;
      const f = `\\dfrac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}`;
      const ans = this.frac(num, den);
      return this.makeMcq('2A1', 1, 'Calcul d\'image',
        'Calculer l\'image d\'un nombre par une fonction rationnelle',
        `Soit $f(x) = ${f}$. Quelle est l'image de $${x0}$ par $f$ ?`,
        `$f(${x0}) = ${ans}$`,
        [`$f(${x0}) = ${this.frac(den, num === 0 ? 7 : num)}$`, `$f(${x0}) = ${this.frac(-num, den)}$`, `$f(${x0}) = ${this.frac(num + 1, den)}$`, `$f(${x0}) = ${this.frac(a * x0 - b, den)}$`],
        'Calcule séparément le numérateur et le dénominateur.',
        `Numérateur : $${num}$ ; dénominateur : $${den}$.`,
        `$f(${x0}) = \\dfrac{${num}}{${den}}${this.frac(num, den) === `${num}` ? '' : ''} = ${ans}$.`.replace(`\\dfrac{${num}}{${den}} = `, (den === 1 || this.gcd(num, den) !== 1 || den < 0) ? `${num} \\div ${this.paren(den)} = ` : `\\dfrac{${num}}{${den}} = `)
      );
    }
    if (tier === 2) {
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-6, 6);
        const b = this.randNonZero(-9, 9);
        const y = this.randInt(-12, 12);
        const ans = this.frac(y - b, a);
        return this.makeMcq('2A1', 2, 'Recherche d\'antécédent',
          'Résoudre $f(x) = y$ pour une fonction affine',
          `Soit $f(x) = ${this.poly([[a, 'x'], [b, '']])}$. Déterminer l'antécédent de $${y}$ par $f$.`,
          `$x = ${ans}$`,
          [`$x = ${this.frac(y + b, a)}$`, `$x = ${a * y + b}$`, `$x = ${this.frac(b - y, a)}$`, `$x = ${this.frac(y, a)}$`, `$x = ${this.frac(a, y - b || 1)}$`, `$x = ${y - b}$`],
          'Un antécédent de $y$ est un nombre $x$ tel que $f(x) = y$.',
          `Résous l'équation $${this.poly([[a, 'x'], [b, '']])} = ${y}$.`,
          `$${this._iffChain(`${this.poly([[a, 'x'], [b, '']])} = ${y}`, `${this.coefStr(a, 'x')} = ${y - b}`, `x = ${ans}`)}$.`
        );
      }
      const k = this.randInt(-9, 9);
      const caseKind = this.randInt(0, 3);
      let y;
      let ans;
      let sol;
      if (caseKind === 0) {
        y = k - this.randInt(1, 9);
        ans = 'Aucun antécédent';
        sol = `$x^2 = ${y - k}$ est impossible car un carré est positif : $${y}$ n'a aucun antécédent.`;
      } else if (caseKind === 1) {
        y = k;
        ans = '$0$ (un seul antécédent)';
        sol = `$x^2 = 0 \\iff x = 0$ : un seul antécédent.`;
      } else {
        const r = this.randInt(1, 9);
        y = k + r * r;
        ans = `$${-r}$ et $${r}$`;
        sol = `$x^2 = ${r * r} \\iff x = -${r}$ ou $x = ${r}$.`;
      }
      const f = this.poly([[1, 'x^2'], [k, '']]);
      const dist = ['Aucun antécédent', '$0$ (un seul antécédent)', `$${Math.abs(y - k) || 2}$ uniquement`, `$${-(Math.abs(y - k) || 2)}$ et $${Math.abs(y - k) || 2}$`, 'Une infinité d\'antécédents'].filter((s) => s !== ans);
      return this.makeMcq('2A1', 2, 'Antécédents par une fonction carré',
        'Résoudre $f(x) = y$ avec $f(x) = x^2 + k$',
        `Soit $f(x) = ${f}$. Quel(s) antécédent(s) le nombre $${y}$ admet-il par $f$ ?`,
        ans, dist,
        `Résous $${f} = ${y}$, c'est-à-dire $x^2 = ${y - k}$.`,
        'Un carré est toujours positif ou nul.',
        k === 0 ? sol : `$${f} = ${y} \\iff x^2 = ${y - k}$. ${sol}`
      );
    }
    if (tier === 3) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const a = this.randNonZero(-5, 5);
        const b = this.randNonZero(-9, 9);
        const n = this.randNonZero(-9, 9);
        const v = this.frac(-b, a);
        return this.makeMcq('2A1', 3, 'Ensemble de définition (quotient)',
          'Exclure les valeurs qui annulent un dénominateur',
          `Quel est l'ensemble de définition de la fonction $f(x) = \\dfrac{${n}}{${this.poly([[a, 'x'], [b, '']])}}$ ?`,
          `$\\mathbb{R} \\setminus \\left\\{${v}\\right\\}$`,
          [`$\\mathbb{R} \\setminus \\left\\{${this.frac(b, a)}\\right\\}$`, '$\\mathbb{R}$', `$${iv(false, v, '+\\infty', false)}$`, `$\\mathbb{R} \\setminus \\left\\{${this.frac(-a, b)}\\right\\}$`],
          'On ne peut pas diviser par 0 : on retire de $\\mathbb{R}$ les valeurs qui annulent le dénominateur.',
          `Résous $${this.poly([[a, 'x'], [b, '']])} = 0$.`,
          `$${this.poly([[a, 'x'], [b, '']])} = 0 \\iff x = ${v}$. Donc $\\mathcal{D}_f = \\mathbb{R} \\setminus \\left\\{${v}\\right\\}$.`
        );
      }
      if (kind === 1) {
        const k = this.randInt(1, 9);
        const ans = `\\mathbb{R} \\setminus \\{-${k} ; ${k}\\}`;
        return this.makeMcq('2A1', 3, 'Ensemble de définition (quotient)',
          'Exclure les valeurs qui annulent un dénominateur',
          `Quel est l'ensemble de définition de la fonction $f(x) = \\dfrac{1}{x^2 - ${k * k}}$ ?`,
          `$${ans}$`,
          [`$\\mathbb{R} \\setminus \\{${k}\\}$`, `$\\mathbb{R} \\setminus \\{${k * k}\\}$`, '$\\mathbb{R}$', `$${iv(false, -k, k, false)}$`],
          'Le dénominateur ne doit pas être nul.',
          `$x^2 - ${k * k} = 0 \\iff x^2 = ${k * k}$.`,
          `$x^2 = ${k * k} \\iff x = -${k}$ ou $x = ${k}$. Donc $\\mathcal{D}_f = ${ans}$.`
        );
      }
      let p = this.randInt(-7, 7);
      let q = this.randInt(-7, 7);
      while (q === p) q = this.randInt(-7, 7);
      if (p > q) [p, q] = [q, p];
      const ans = `\\mathbb{R} \\setminus \\{${p} ; ${q}\\}`;
      const den = `${this._2nd_lin(1, -p)}${this._2nd_lin(1, -q)}`;
      return this.makeMcq('2A1', 3, 'Ensemble de définition (quotient)',
        'Exclure les valeurs qui annulent un dénominateur',
        `Quel est l'ensemble de définition de la fonction $f(x) = \\dfrac{x}{${den}}$ ?`,
        `$${ans}$`,
        [`$\\mathbb{R} \\setminus \\{${-p} ; ${-q}\\}$`, '$\\mathbb{R}$', `$\\mathbb{R} \\setminus \\{0\\}$`, `$${iv(false, p, q, false)}$`, `$\\mathbb{R} \\setminus \\{0 ; ${p} ; ${q}\\}$`],
        'Le dénominateur est un produit : il est nul si l\'un des facteurs est nul.',
        'Équation produit nul.',
        `$${den} = 0 \\iff x = ${p}$ ou $x = ${q}$. Donc $\\mathcal{D}_f = ${ans}$.`
      );
    }
    const a = this.randNonZero(-5, 5);
    const b = this.randNonZero(-9, 9);
    const inv = Math.random() < 0.4;
    const v = this.frac(-b, a);
    const ans = a > 0 ? iv(!inv, v, '+\\infty', false) : iv(false, '-\\infty', v, !inv);
    const other = a > 0 ? iv(false, '-\\infty', v, !inv) : iv(!inv, v, '+\\infty', false);
    const lin = this.poly([[a, 'x'], [b, '']]);
    const f = inv ? `\\dfrac{1}{\\sqrt{${lin}}}` : `\\sqrt{${lin}}`;
    return this.makeMcq('2A1', 4, 'Ensemble de définition (racine carrée)',
      'Résoudre une inéquation pour déterminer un ensemble de définition',
      `Quel est l'ensemble de définition de la fonction $f(x) = ${f}$ ?`,
      `$${ans}$`,
      [`$${other}$`, `$${a > 0 ? iv(inv, v, '+\\infty', false) : iv(false, '-\\infty', v, inv)}$`, `$${a > 0 ? iv(!inv, this.frac(b, a), '+\\infty', false) : iv(false, '-\\infty', this.frac(b, a), !inv)}$`, '$\\mathbb{R}$'],
      inv ? 'La racine carrée doit être définie ET non nulle (elle est au dénominateur).' : 'On ne peut prendre la racine carrée que d\'un nombre positif ou nul.',
      `Résous $${lin} ${inv ? '>' : '\\ge'} 0$${a < 0 ? ' (attention, on divise par un négatif)' : ''}.`,
      `$${lin} ${inv ? '>' : '\\ge'} 0 \\iff x ${a > 0 ? (inv ? '>' : '\\ge') : (inv ? '<' : '\\le')} ${v}$. Donc $\\mathcal{D}_f = ${ans}$.`
    );
  },
_XFIGANT: 'Saisir le ou les antécédents dans l\'ordre croissant, séparés par un point-virgule (par exemple -2;3), ou le mot « aucun ».',
_XFIGSOL: 'Saisir la ou les solutions dans l\'ordre croissant, séparées par un point-virgule (par exemple -2;3), ou le mot « aucune ».',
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
_figAt(nodes, m, i, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * nodes[i].y + (t3 - 2 * t2 + t) * m[i] + (3 * t2 - 2 * t3) * nodes[i + 1].y + (t3 - t2) * m[i + 1];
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
_figNiveaux(nodes) {
    const ys = nodes.map((p) => p.y);
    const out = [];
    for (let k = Math.min(...ys) - 1; k <= Math.max(...ys) + 1; k++) {
      if (nodes.some((p, i) => i > 0 && (p.y - k) * (nodes[i - 1].y - k) < 0)) continue;
      out.push({ k, sols: nodes.filter((p) => p.y === k).map((p) => p.x) });
    }
    return out;
  },
_figListe(xs) {
    const s = xs.map((x) => `$${x}$`);
    return s.length < 2 ? s.join('') : `${s.slice(0, -1).join(', ')} et ${s[s.length - 1]}`;
  },
_figAns(sols, mot) {
    return !sols.length ? mot : sols.length === 1 ? String(sols[0]) : `(${sols.join(';')})`;
  },
_figEns(sols) {
    return sols.length ? `$\\mathcal{S} = \\{${sols.join(' ; ')}\\}$` : '$\\mathcal{S} = \\varnothing$';
  },
_figOne(nodes) {
    const ys = nodes.map((p) => p.y);
    const xa = nodes[0].x;
    const xb = nodes[nodes.length - 1].x;
    const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}], passant par les points ${nodes.map((p) => `(${p.x} ; ${p.y})`).join(', ')}.`;
    return this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin: Math.min(-1, Math.min(...ys) - 1), ymax: Math.max(1, Math.max(...ys) + 1), label },
      (X, Y) => `<path d="${this._figPath(nodes, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${this._figDots(nodes, X, Y, '#2563eb')}`);
  },
_figTwo(f, g, nameG) {
    const ys = [...f, ...g].map((p) => p.y);
    const xa = f[0].x;
    const xb = f[f.length - 1].x;
    let best = 1;
    let gap = -1;
    f.forEach((p, i) => {
      const e = Math.abs(p.y - g[i].y);
      if (p.x !== 0 && i > 0 && i < f.length - 1 && e > gap) { gap = e; best = i; }
    });
    const pts = (c) => c.map((p) => `(${p.x} ; ${p.y})`).join(', ');
    const label = `Courbes sur l'intervalle [${xa} ; ${xb}]. La courbe de f passe par les points ${pts(f)}. L'autre courbe passe par les points ${pts(g)}.`;
    return this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin: Math.min(-1, Math.min(...ys) - 1), ymax: Math.max(1, Math.max(...ys) + 1), label },
      (X, Y) => {
        const up = f[best].y >= g[best].y;
        const lab = (c, above, s, fill) => this._figT(X(c[best].x), Y(c[best].y) + (above ? -7 : 16), s, { size: 13, weight: 700, fill });
        return `<path d="${this._figPath(g, X, Y)}" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>${this._figDots(g, X, Y, '#dc2626')}`
          + `<path d="${this._figPath(f, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${this._figDots(f, X, Y, '#2563eb')}`
          + lab(f, up, 'C<tspan dy="3" font-size="10">f</tspan>', '#2563eb') + lab(g, !up, nameG, '#dc2626');
      });
  },
_x2A1pt() {
    const x0 = this.randNonZero(-4, 4);
    const c = this.randInt(-8, 8);
    const a = this.randNonZero(-4, 4);
    const y0 = a * x0 * x0 + c;
    return this.makeExact('2A1', 2, 'Point d\'une courbe et paramètre',
      'Exploiter l\'équation $y = f(x)$ d\'une courbe',
      `Soit $f(x) = ax^2 ${this.formatSign(c)}$, où $a$ est un réel. Déterminer $a$ pour que le point $A(${x0} ; ${y0})$ appartienne à la courbe représentative de $f$.`.replace(' + 0$', '$'),
      String(a),
      '$A$ appartient à la courbe si et seulement si $y_A = f(x_A)$.',
      `Écris l'égalité $f(${x0}) = ${y0}$ et résous-la.`,
      `$f(${x0}) = a \\times ${this.paren(x0)}^2 ${this.formatSign(c)} = ${this.coefStr(x0 * x0, 'a')} ${this.formatSign(c)}$. L'équation $${this.coefStr(x0 * x0, 'a')} ${this.formatSign(c)} = ${y0}$ donne $${this.coefStr(x0 * x0, 'a')} = ${y0 - c}$, soit $a = ${a}$.`.replace(/ \+ 0/g, ''),
      { instruction: 'Saisir la valeur de $a$.' });
  },
_x2A1int() {
    const a = this.randNonZero(-5, 5);
    let c = this.randNonZero(-5, 5);
    while (c === a) c = this.randNonZero(-5, 5);
    const X = this.randInt(-5, 5);
    const Y = this.randInt(-8, 8);
    const b = Y - a * X;
    const d = Y - c * X;
    return this.makeExact('2A1', 3, 'Intersection de deux courbes',
      'Résoudre algébriquement $f(x) = g(x)$',
      `Soit $f(x) = ${this.poly([[a, 'x'], [b, '']])}$ et $g(x) = ${this.poly([[c, 'x'], [d, '']])}$. Déterminer les coordonnées du point d'intersection des courbes de $f$ et $g$.`,
      `(${X};${Y})`,
      'L\'abscisse du point d\'intersection est la solution de $f(x) = g(x)$.',
      `Résous $${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}$, puis calcule l'ordonnée.`,
      `$${this._iffChain('f(x) = g(x)', `${this.coefStr(a - c, 'x')} = ${d - b}`, `x = ${X}`)}$. Puis $f(${X}) = ${Y}$ (et $g(${X}) = ${Y}$). Le point d'intersection est $(${X} ; ${Y})$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
  },
_x2A1vi() {
    const a = this.randNonZero(-6, 6);
    const b = this.randNonZero(-12, 12);
    const p = this.randNonZero(-9, 9);
    const q = this.randInt(-9, 9);
    const lin = this.poly([[a, 'x'], [b, '']]);
    return this.makeExact('2A1', 3, 'Valeur interdite',
      'Déterminer l\'ensemble de définition d\'une fonction rationnelle',
      `Soit $f(x) = \\dfrac{${this.poly([[p, 'x'], [q, '']]) || '0'}}{${lin}}$. Quel est le seul réel qui n'a pas d'image par $f$ ?`,
      this._xf(-b, a),
      'Le seul réel sans image est celui pour lequel le dénominateur vaut 0.',
      `Résous l'équation $${lin} = 0$.`,
      `$${lin} = 0 \\iff x = ${this.frac(-b, a)}$. Ce réel n'a pas d'image : $\\mathcal{D}_f = \\mathbb{R} \\setminus \\left\\{${this.frac(-b, a)}\\right\\}$.`);
  },
_x2A1mod() {
    const P = 2 * this.randInt(6, 30);
    const h = P / 2;
    const x0 = this.randInt(1, h - 1);
    const ask = this.randInt(0, 1);
    return this.makeExact('2A1', 4, 'Modéliser par une fonction',
      'Modéliser une situation par une fonction et son ensemble de définition',
      `Un rectangle a un périmètre de $${P}$ cm. On note $x$ la longueur d'un de ses côtés (en cm) et $A(x)$ son aire. On admet que $A(x) = x(${h} - x)$. ${ask === 0 ? `Calculer $A(${x0})$.` : 'L\'ensemble de définition de $A$ est un intervalle $]0 ; b[$. Donner $b$.'}`,
      ask === 0 ? String(x0 * (h - x0)) : String(h),
      ask === 0 ? 'Remplace $x$ par la valeur donnée.' : 'Les deux côtés du rectangle doivent avoir une longueur strictement positive.',
      ask === 0 ? `L'autre côté mesure $${h} - ${x0}$ cm.` : `Le demi-périmètre vaut $${h}$ cm : l'autre côté mesure $${h} - x$.`,
      ask === 0 ? `$A(${x0}) = ${x0} \\times (${h} - ${x0}) = ${x0} \\times ${h - x0} = ${x0 * (h - x0)}$ cm².` : `On doit avoir $x > 0$ et $${h} - x > 0$, soit $0 < x < ${h}$. Donc $\\mathcal{D}_A = ]0 ; ${h}[$ et $b = ${h}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2A1gimg() {
    const [xa, xb] = this._figDom();
    const c = this._figCurve(xa, xb, this.randInt(1, 2));
    const p = this.randChoice(c);
    const form = this.randInt(0, 1);
    return this.makeExact('2A1', 1, 'Lire une image sur une courbe',
      'Lire graphiquement l\'image d\'un nombre',
      `La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}${form ? `Lire graphiquement la valeur de $f(${p.x})$.` : `Par lecture graphique, déterminer l'image de $${p.x}$ par $f$.`}`,
      String(p.y),
      'L\'image d\'un nombre se lit sur l\'axe des ordonnées : on part de l\'abscisse donnée, on rejoint la courbe, puis on lit l\'ordonnée du point obtenu.',
      `Place-toi en $x = ${p.x}$ sur l'axe des abscisses et rejoins verticalement la courbe.`,
      `Le point de la courbe d'abscisse $${p.x}$ a pour ordonnée $${p.y}$ : $f(${p.x}) = ${p.y}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2A1gant(tier) {
    let c;
    let lv;
    let xa;
    let xb;
    for (;;) {
      [xa, xb] = this._figDom();
      c = this._figCurve(xa, xb, this.randInt(1, tier === 1 ? 2 : 3));
      const nv = this._figNiveaux(c);
      const pool = tier === 1 ? nv.filter((l) => l.sols.length === 1) : Math.random() < 0.15 ? nv.filter((l) => !l.sols.length) : nv.filter((l) => l.sols.length);
      if (pool.length) { lv = this.randChoice(pool); break; }
    }
    const { k, sols } = lv;
    return this.makeExact('2A1', tier, tier === 1 ? 'Lire un antécédent sur une courbe' : 'Lire des antécédents sur une courbe',
      'Lire graphiquement les antécédents d\'un nombre',
      `La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}Par lecture graphique, déterminer ${tier === 1 ? `l'unique antécédent de $${k}$` : `tous les antécédents de $${k}$`} par $f$.`,
      this._figAns(sols, 'aucun'),
      'Les antécédents d\'un nombre sont les abscisses des points de la courbe ayant ce nombre pour ordonnée.',
      `Imagine la droite horizontale d'équation $y = ${k}$ : où rencontre-t-elle la courbe ?`,
      !sols.length ? `La droite d'équation $y = ${k}$ ne rencontre pas la courbe : $${k}$ n'a aucun antécédent par $f$.`
        : sols.length === 1 ? `La droite d'équation $y = ${k}$ rencontre la courbe en un seul point, d'abscisse $${sols[0]}$ : $${k}$ a un unique antécédent par $f$, le nombre $${sols[0]}$.`
          : `La droite d'équation $y = ${k}$ rencontre la courbe en ${sols.length} points, d'abscisses ${this._figListe(sols)} : les antécédents de $${k}$ par $f$ sont ${this._figListe(sols)}.`,
      { instruction: tier === 1 ? 'Saisir un nombre entier.' : this._XFIGANT });
  },
_x2A1gres(tier) {
    let c;
    let lv;
    let xa;
    let xb;
    for (;;) {
      [xa, xb] = this._figDom();
      c = this._figCurve(xa, xb, this.randInt(2, 3));
      const nv = this._figNiveaux(c);
      const pool = Math.random() < 0.12 ? nv.filter((l) => !l.sols.length) : nv.filter((l) => l.sols.length >= 2);
      if (pool.length) { lv = this.randChoice(pool); break; }
    }
    const { k, sols } = lv;
    const count = this.randInt(0, 2) === 2;
    const inter = sols.length ? `La droite d'équation $y = ${k}$ rencontre la courbe en ${sols.length === 1 ? 'un seul point, d\'abscisse' : `${sols.length} points, d'abscisses`} ${this._figListe(sols)}` : `La droite d'équation $y = ${k}$ ne rencontre pas la courbe`;
    return this.makeExact('2A1', tier, 'Résoudre graphiquement une équation $f(x) = k$',
      'Résoudre graphiquement une équation $f(x) = k$',
      `La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}${count ? `Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur $[${xa} ; ${xb}]$ ?` : `Résoudre graphiquement l'équation $f(x) = ${k}$ sur $[${xa} ; ${xb}]$.`}`,
      count ? String(sols.length) : this._figAns(sols, 'aucune'),
      `Les solutions de $f(x) = ${k}$ sont les abscisses des points de la courbe d'ordonnée $${k}$.`,
      `Imagine la droite horizontale d'équation $y = ${k}$ : où rencontre-t-elle la courbe ?`,
      count ? `${inter} : l'équation ${sols.length ? `admet $${sols.length}$ solution${sols.length > 1 ? 's' : ''}` : 'n\'admet aucune solution'}.` : `${inter} : ${this._figEns(sols)}.`,
      { instruction: count ? 'Saisir un nombre entier.' : this._XFIGSOL });
  },
_x2A1gfg(tier) {
    for (let essai = 0; essai < 3000; essai++) {
      const [xa, xb] = this._figDom();
      const n = xb - xa;
      const line = tier < 4 || Math.random() < 0.3;
      let g;
      let gExpr = '';
      if (line) {
        const m = this.randChoice([-1, 1]);
        const p = this.randInt(-2, 2);
        g = Array.from({ length: n + 1 }, (_, i) => ({ x: xa + i, y: m * (xa + i) + p }));
        gExpr = this.poly([[m, 'x'], [p, '']]);
      } else {
        g = this._figCurve(xa, xb, this.randInt(1, 2));
      }
      const nb = tier < 4 ? this.randChoice([1, 2, 2, 3]) : this.randChoice([0, 1, 2, 2, 3, 3]);
      const zeros = [];
      for (let t = 0; t < 80 && zeros.length < nb; t++) {
        const c = this.randInt(1, n - 1);
        if (zeros.every((z) => Math.abs(z - c) >= 2)) zeros.push(c);
      }
      if (zeros.length < nb) continue;
      zeros.sort((a, b) => a - b);
      let sgn = Math.random() < 0.5 ? 1 : -1;
      const d = [];
      for (let i = 0; i <= n; i++) {
        if (zeros.includes(i)) {
          d.push(0);
          if (Math.random() < 0.85) sgn = -sgn;
        } else {
          const near = zeros.some((z) => Math.abs(z - i) === 1);
          d.push(sgn * this.randChoice(near ? [1, 2] : [1, 2, 3]));
        }
      }
      const f = g.map((p, i) => ({ x: p.x, y: p.y + d[i] }));
      if (![...f, ...g].every((p) => Math.abs(p.y) <= 6)) continue;
      if (f.some((p, i) => i > 0 && (p.y === f[i - 1].y || Math.abs(p.y - f[i - 1].y) > 3))) continue;
      const mf = this._figSlopes(f);
      const mg = this._figSlopes(g);
      let ok = true;
      for (let i = 0; i < n && ok; i++) {
        const s = Math.sign(d[i]) || Math.sign(d[i + 1]);
        const seuil = d[i] && d[i + 1] ? 0.25 : 0.02;
        for (let t = 1; t < 10 && ok; t++) {
          if ((this._figAt(f, mf, i, t / 10) - this._figAt(g, mg, i, t / 10)) * s <= seuil) ok = false;
        }
      }
      if (!ok) continue;
      const sols = zeros.map((z) => f[z].x);
      const count = tier === 4 && this.randInt(0, 3) === 0;
      const obj = line ? 'la droite $d$' : '$\\mathcal{C}_g$';
      const inter = sols.length ? `$\\mathcal{C}_f$ et ${obj} se rencontrent en ${sols.length === 1 ? 'un seul point, d\'abscisse' : `${sols.length} points, d'abscisses`} ${this._figListe(sols)}` : `$\\mathcal{C}_f$ et ${obj} ne se rencontrent pas`;
      const eq = line ? `f(x) = ${gExpr}` : 'f(x) = g(x)';
      return this.makeExact('2A1', tier, 'Résoudre graphiquement $f(x) = g(x)$',
        'Résoudre graphiquement une équation $f(x) = g(x)$',
        `${line ? `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ définie sur $[${xa} ; ${xb}]$ et la droite $d$ d'équation $y = ${gExpr}$.` : `Les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$ ci-dessous représentent deux fonctions $f$ et $g$ définies sur $[${xa} ; ${xb}]$.`}\n${this._figTwo(f, g, line ? 'd' : 'C<tspan dy="3" font-size="10">g</tspan>')}${count ? `Combien de solutions l'équation $${eq}$ admet-elle sur $[${xa} ; ${xb}]$ ?` : `Résoudre graphiquement l'équation $${eq}$ sur $[${xa} ; ${xb}]$.`}`,
        count ? String(sols.length) : this._figAns(sols, 'aucune'),
        `Les solutions de $${eq}$ sont les abscisses des points d'intersection de $\\mathcal{C}_f$ et de ${obj}.`,
        'Repère les points où les deux tracés se rencontrent, puis lis leur abscisse sur l\'axe horizontal.',
        count ? `${inter} : l'équation ${sols.length ? `admet $${sols.length}$ solution${sols.length > 1 ? 's' : ''}` : 'n\'admet aucune solution'}.` : `${inter} : ${this._figEns(sols)}.`,
        { instruction: count ? 'Saisir un nombre entier.' : this._XFIGSOL });
    }
    return this._x2A1gres(tier);
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2A1': { 1: ['_x2A1gimg', '_x2A1gant'], 2: ['_x2A1pt', '_x2A1gant'], 3: ['_x2A1int', '_x2A1vi', '_x2A1gres', '_x2A1gfg'], 4: ['_x2A1mod', '_x2A1gfg'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2A1() {
      const r = rnd(2, 9), b = rnd(1, 9), c = r * r + b;
      return {
        type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 3, v: { xs: essais(r, -r) },
        lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 = ${r * r}$`, `$x = \\sqrt{${r * r}}$`, `$x = ${r}$`],
        pourquoi: `Deux nombres ont pour carré $${r * r}$ : $${r}$ et son opposé $-${r}$.`,
        correction: `$x = ${r}$ ou $x = -${r}$ : $${c}$ a deux antécédents.`,
        demande: `Quel antécédent de $${c}$ manque-t-il ?`, reponse: -r, cible: String(-r),
        indice: 'Calcule $f$ pour des nombres négatifs aussi.', indice2: 'Combien de fois une droite horizontale coupe-t-elle la parabole ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2A1"] = "bd01ca";
