// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2A2(tier) {
    const xq = this._lyX('2A2', tier, [1, 1, 1, 1][tier - 1]);
    if (xq) return xq;
    if (tier === 1) {
      const a = this.randNonZero(-9, 9);
      let b; do { b = this.randInt(-9, 9); } while (b === a || b === -a);
      const form = this.randInt(0, 2);
      const f = form === 0 ? this.poly([[a, 'x'], [b, '']]) : form === 1 ? this.poly([[b, ''], [a, 'x']]) : `${this.poly([[a, 'x']])}${b ? ' ' + this.formatSign(b) : ''}`;
      const sens = v => v > 0 ? 'Strictement croissante sur $\\mathbb{R}$' : 'Strictement décroissante sur $\\mathbb{R}$';
      const car = v => `, car son coefficient directeur est $${v}$`;
      const ans = sens(a) + car(a);
      return this._xa('keep', '2A2', 1, 'Sens de variation d\'une fonction affine',
        'Lier le signe du coefficient directeur au sens de variation',
        `On considère la fonction affine $f(x) = ${f}$. Quelle affirmation sur son sens de variation est exacte (sens et justification) ?`,
        ans,
        [sens(-a) + car(a), b === 0 ? 'Constante sur $\\mathbb{R}$' + car(0) : sens(b) + car(b), sens(-a) + car(-a)],
        'Pour $f(x) = mx + p$, le sens de variation dépend du signe de $m$.',
        `Ici, le nombre qui multiplie $x$ est $${a}$${b ? ` ; le terme constant $${b}$ n'intervient pas` : ''}. Regarde son signe.`,
        `Le coefficient directeur $m = ${a}$ est ${a > 0 ? 'positif' : 'négatif'}, donc $f$ est strictement ${a > 0 ? 'croissante' : 'décroissante'} sur $\\mathbb{R}$.`
      );
    }
    if (tier === 2) {
      const a = this.randNonZero(-4, 4);
      const al = this.randInt(-6, 6);
      const be = this.randInt(-9, 9);
      const developed = al !== 0 && Math.random() < 0.5;
      const A = a === 1 ? '' : a === -1 ? '-' : a;
      const sq = al === 0 ? 'x^2' : `${this._2nd_lin(1, -al)}^2`;
      const cano = `${A}${sq} ${be ? this.formatSign(be) : ''}`.trim();
      const dev = this.polyX([a, -2 * a * al, a * al * al + be]);
      const kind = a > 0 ? 'minimum' : 'maximum';
      const cmpTex = a > 0 ? '\\ge' : '\\le';
      const ans = `${kind === 'minimum' ? 'Minimum' : 'Maximum'} $${be}$ atteint en $x = ${al}$`;
      return this._xa([`(${al};${be})`, 'Saisir (x ; m), où x est la valeur en laquelle l\'extremum est atteint et m la valeur de cet extremum.'], '2A2', 2, 'Extremum d\'une fonction écrite avec un carré',
        'Trouver un extremum à partir d\'une écriture avec un carré',
        developed
          ? `Soit $f(x) = ${dev}$ définie sur $\\mathbb{R}$. On admet que, pour tout réel $x$, $f(x) = ${cano}$. Quel est l'extremum de $f$ ?`
          : `Soit $f(x) = ${cano}$ définie sur $\\mathbb{R}$. Quel est l'extremum de $f$ ?`,
        ans,
        [`${kind === 'minimum' ? 'Maximum' : 'Minimum'} $${be}$ atteint en $x = ${al}$`, `${kind === 'minimum' ? 'Minimum' : 'Maximum'} $${al}$ atteint en $x = ${be}$`, `${kind === 'minimum' ? 'Minimum' : 'Maximum'} $${be}$ atteint en $x = ${-al === al ? al + 1 : -al}$`, `${kind === 'minimum' ? 'Minimum' : 'Maximum'} $${developed ? a * al * al + be : be + a}$ atteint en $x = ${developed ? 0 : al + 1}$`],
        `Un carré est toujours positif ou nul : pour tout réel $x$, $${sq} \\ge 0$.`,
        'Déduis-en une comparaison de $f(x)$ à un nombre, puis cherche pour quelle valeur de $x$ le carré s\'annule.',
        `Pour tout réel $x$, $${sq} \\ge 0$${a === 1 ? '' : `, donc $${A}${sq} ${cmpTex} 0$`}, d'où $f(x) ${cmpTex} ${be}$. De plus, $f(${al}) = ${be}$. Donc $f$ admet un ${kind} égal à $${be}$, atteint en $x = ${al}$.`
      );
    }
    if (tier === 3) {
      const kind = this.randInt(0, 4);
      let fTex;
      let interval;
      let u;
      let v;
      let incr;
      let fu;
      let fv;
      if (kind === 0) {
        fTex = 'x^2';
        u = -this.randInt(2, 9);
        v = u + this.randInt(1, -u - 1 > 0 ? -u - 1 : 1);
        if (v >= 0) v = -1;
        interval = ']-\\infty ; 0]';
        incr = false;
        fu = `${this.paren(u)}^2`;
        fv = `${this.paren(v)}^2`;
      } else if (kind === 1) {
        fTex = '\\dfrac{1}{x}';
        u = this.randInt(2, 8);
        v = u + this.randInt(1, 6);
        interval = ']0 ; +\\infty[';
        incr = false;
        fu = `\\frac{1}{${u}}`;
        fv = `\\frac{1}{${v}}`;
      } else if (kind === 2) {
        fTex = '\\sqrt{x}';
        u = this.randInt(0, 30);
        v = u + this.randInt(1, 20);
        interval = '[0 ; +\\infty[';
        incr = true;
        fu = `\\sqrt{${u}}`;
        fv = `\\sqrt{${v}}`;
      } else if (kind === 3) {
        fTex = 'x^3';
        u = this.randInt(-9, 5);
        v = u + this.randInt(1, 6);
        interval = '\\mathbb{R}';
        incr = true;
        fu = `${this.paren(u)}^3`;
        fv = `${this.paren(v)}^3`;
      } else {
        u = this.randInt(1, 9);
        v = u + this.randInt(1, 9);
        fTex = 'x^2';
        interval = '[0 ; +\\infty[';
        incr = true;
        fu = `${u}^2`;
        fv = `${v}^2`;
      }
      const ans = incr ? `$${fu} < ${fv}$` : `$${fu} > ${fv}$`;
      return this.makeMcq('2A2', 3, 'Comparer des images par la monotonie',
        'Utiliser le sens de variation d\'une fonction de référence pour comparer',
        `Sans calculatrice, comparer $${fu}$ et $${fv}$. On rappelle que la fonction $x \\mapsto ${fTex}$ est strictement ${incr ? 'croissante' : 'décroissante'} sur $${interval}$.`,
        ans,
        [incr ? `$${fu} > ${fv}$` : `$${fu} < ${fv}$`, `$${fu} = ${fv}$`, 'On ne peut pas comparer sans calculatrice'],
        incr ? 'Une fonction croissante conserve l\'ordre : si $a < b$, alors $f(a) < f(b)$.' : 'Une fonction décroissante renverse l\'ordre : si $a < b$, alors $f(a) > f(b)$.',
        `Compare d'abord $${u}$ et $${v}$ : on a $${u} < ${v}$.`,
        `La fonction $x \\mapsto ${fTex}$ est strictement ${incr ? 'croissante' : 'décroissante'} sur $${interval}$ ; elle ${incr ? 'conserve' : 'renverse'} l'ordre. Comme $${u} < ${v}$, on obtient ${ans}.`
      );
    }
    const kind = this.randInt(0, 3);
    let fTex;
    let a;
    let b;
    let lo;
    let hi;
    let expl;
    if (kind === 0) {
      a = -this.randInt(1, 6);
      b = this.randInt(1, 6);
      fTex = 'x^2';
      lo = 0;
      hi = Math.max(a * a, b * b);
      expl = `La fonction carré est décroissante sur $[${a} ; 0]$ puis croissante sur $[0 ; ${b}]$ : son minimum est $0$ (atteint en 0) et son maximum est $\\max(${this.paren(a)}^2 ; ${b}^2) = ${hi}$.`;
    } else if (kind === 1) {
      a = this.randInt(1, 6);
      b = a + this.randInt(1, 6);
      fTex = 'x^2';
      lo = a * a;
      hi = b * b;
      expl = `La fonction carré est croissante sur $[0 ; +\\infty[$ : $${a}^2 \\le x^2 \\le ${b}^2$.`;
    } else if (kind === 2) {
      a = this.randInt(1, 5);
      b = a + this.randInt(1, 5);
      fTex = '\\dfrac{1}{x}';
      lo = this.frac(1, b);
      hi = this.frac(1, a);
      expl = `La fonction inverse est décroissante sur $]0 ; +\\infty[$ : elle renverse l'ordre, donc $\\frac{1}{${b}} \\le \\frac{1}{x} \\le ${a === 1 ? '1' : `\\frac{1}{${a}}`}$.`;
    } else {
      const m = this.randNonZero(-5, 5);
      const p = this.randInt(-6, 6);
      a = this.randInt(-5, 2);
      b = a + this.randInt(1, 6);
      fTex = this.poly([[m, 'x'], [p, '']]);
      const fa = m * a + p;
      const fb = m * b + p;
      lo = Math.min(fa, fb);
      hi = Math.max(fa, fb);
      expl = `$f$ est affine de coefficient $${m}$, donc ${m > 0 ? 'croissante' : 'décroissante'} : $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$.`;
    }
    const ans = `$${lo} \\le f(x) \\le ${hi}$`;
    const wrong = kind === 0
      ? [`$${a * a} \\le f(x) \\le ${b * b}$`, `$${Math.min(a * a, b * b)} \\le f(x) \\le ${hi}$`, `$0 \\le f(x) \\le ${Math.min(a * a, b * b)}$`]
      : kind === 1
        ? [`$${2 * a} \\le f(x) \\le ${2 * b}$`, `$${a} \\le f(x) \\le ${b * b}$`, `$${b * b} \\le f(x) \\le ${a * a}$`.replace(/\$(\d+) \\le f\(x\) \\le (\d+)\$/, '$$0 \\le f(x) \\le $2$')]
        : kind === 2
          ? [`$${hi} \\le f(x) \\le ${lo}$`, `$${a} \\le f(x) \\le ${b}$`, `$${this.frac(1, a + b)} \\le f(x) \\le ${hi}$`]
          : [`$${hi} \\le f(x) \\le ${lo}$`, `$${lo - 1} \\le f(x) \\le ${hi + 1}$`, `$${Math.min(a, b)} \\le f(x) \\le ${Math.max(a, b)}$`];
    return this._xa([kind === 2 ? `(${this._xf(1, b)};${this._xf(1, a)})` : `(${lo};${hi})`, 'Saisir (m ; M) tels que $m \\le f(x) \\le M$ soit le meilleur encadrement.'], '2A2', 4, 'Encadrement d\'images',
      'Déduire un encadrement de $f(x)$ des variations de $f$',
      `Soit $f(x) = ${fTex}$. ${kind <= 1 ? 'On rappelle que la fonction carré est décroissante sur $]-\\infty ; 0]$ et croissante sur $[0 ; +\\infty[$. ' : kind === 2 ? 'On rappelle que la fonction inverse est décroissante sur $]0 ; +\\infty[$. ' : ''}Sachant que $x \\in [${a} ; ${b}]$, quel est le meilleur encadrement de $f(x)$ ?`,
      ans, wrong,
      'Utilise le sens de variation de $f$ sur l\'intervalle (attention s\'il change de sens).',
      kind === 0 ? 'L\'intervalle contient 0 : la fonction carré n\'y est pas monotone.' : kind === 1 ? 'Sur cet intervalle, la fonction carré est croissante : elle conserve l\'ordre.' : kind === 2 ? 'Une fonction décroissante renverse l\'ordre.' : 'Une fonction affine est monotone : son minimum et son maximum sont atteints aux bornes de l\'intervalle.',
      `${expl} Donc ${ans}.`
    );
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
  },
_figPieces(nodes) {
    const t = this._figTurns(nodes);
    return t.slice(0, -1).map((k, i) => ({ a: nodes[k].x, b: nodes[t[i + 1]].x, ya: nodes[k].y, yb: nodes[t[i + 1]].y, up: nodes[t[i + 1]].y > nodes[k].y }));
  },
_figDescr(pieces) {
    const s = pieces.map((p) => `${p.up ? 'croissante' : 'décroissante'} sur $[${p.a} ; ${p.b}]$`);
    return s.length < 2 ? s.join('') : `${s.slice(0, -1).join(', ')} puis ${s[s.length - 1]}`;
  },
_figVarTable(xLabels, vals, levels) {
    const n = xLabels.length;
    const W = 370;
    const H = 118;
    const left = 62;
    const cw = (W - left - 22) / (n - 1);
    const r = (v) => Math.round(v * 100) / 100;
    const X = (i) => r(left + i * cw);
    const Yl = { h: 50, l: 104 };
    const cell = (v, x, y) => (v === '?' ? this._figT(x, y, '?', { size: 15, weight: 700, fill: '#dc2626' }) : this._figT(x, y, this._figNum(v)));
    const off = (l) => Yl[l] + (l === 'h' ? 5 : -9);
    let s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="${this._FIG_INK}"/>` + this._figL(1, 30, W - 1, 30) + this._figL(38, 1, 38, H - 1);
    s += this._figT(20, 21, 'x', { weight: 700 }) + this._figT(20, 79, 'f(x)', { size: 11, weight: 700 });
    xLabels.forEach((v, i) => { s += cell(v, X(i), 21); });
    vals.forEach((v, i) => { s += cell(v, X(i), Yl[levels[i]] + 4); });
    const arrows = [];
    for (let i = 0; i < n - 1; i++) {
      const x1 = r(X(i) + 13);
      const x2 = r(X(i + 1) - 13);
      const y1 = off(levels[i]);
      const y2 = off(levels[i + 1]);
      s += this._figL(x1, y1, x2, y2) + this._figTip(x2, y2, r((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI));
      arrows.push(y2 < y1 ? 'montante' : 'descendante');
    }
    return this._figWrap(W, H, s, `Tableau de variations de f. Ligne des x : ${xLabels.join(', ')}. Ligne de f(x) : ${vals.join(', ')}. Flèches : ${arrows.join(', ')}.`, 370);
  },
_x2A2tab(tier) {
    const xs = [this.randInt(-6, -3)];
    for (let i = 0; i < 3; i++) xs.push(xs[i] + this.randInt(1, 4));
    const up = Math.random() < 0.5;
    const v = [this.randInt(-6, 6)];
    for (let i = 1; i < 4; i++) v.push(v[i - 1] + (((i % 2 === 1) === up) ? 1 : -1) * this.randInt(1, 7));
    const desc = [0, 1, 2].map((i) => `${((i % 2 === 0) === up) ? 'croissante' : 'décroissante'} sur $[${xs[i]} ; ${xs[i + 1]}]$`).join(', ');
    const vals = xs.map((x, i) => `$f(${x}) = ${v[i]}$`).join(', ');
    const sub = tier >= 2;
    const [lo, hi] = sub ? this.randChoice([[0, 2], [1, 3], [1, 2]]) : [0, 3];
    const askMax = Math.random() < 0.5;
    const seg = v.slice(lo, hi + 1);
    const res = askMax ? Math.max(...seg) : Math.min(...seg);
    return this.makeExact('2A2', tier, sub ? 'Extremum sur une partie de l\'intervalle' : 'Extremum à partir des variations',
      'Exploiter un tableau de variations pour trouver un extremum',
      `Une fonction $f$ est définie sur $[${xs[0]} ; ${xs[3]}]$. Elle est ${desc}, avec ${vals}. Quel est le ${askMax ? 'maximum' : 'minimum'} de $f$ sur $[${xs[lo]} ; ${xs[hi]}]$ ?`,
      String(res),
      'Dresse le tableau de variations : les extremums sont atteints aux bornes ou aux changements de sens.',
      `Compare les valeurs de $f$ aux points $${xs.slice(lo, hi + 1).join('$, $')}$.`,
      `Sur $[${xs[lo]} ; ${xs[hi]}]$, les valeurs candidates sont ${xs.slice(lo, hi + 1).map((x, i) => `$f(${x}) = ${v[lo + i]}$`).join(', ')}. Le ${askMax ? 'maximum' : 'minimum'} est $${res}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2A2aff() {
    const m = this.randNonZero(-5, 5);
    const p = this.randInt(-9, 9);
    const a = this.randInt(-6, 2);
    const b = a + this.randInt(1, 6);
    const askMax = Math.random() < 0.5;
    const fa = m * a + p;
    const fb = m * b + p;
    const res = askMax ? Math.max(fa, fb) : Math.min(fa, fb);
    const at = res === fa ? a : b;
    return this.makeExact('2A2', 1, 'Extremum d\'une fonction affine',
      'Relier sens de variation et extremum d\'une fonction affine',
      `Soit $f(x) = ${this.poly([[m, 'x'], [p, '']])}$ définie sur $[${a} ; ${b}]$. Quel est le ${askMax ? 'maximum' : 'minimum'} de $f$ sur cet intervalle ?`,
      String(res),
      'Une fonction affine est monotone : son extremum est atteint à une borne.',
      `Le coefficient directeur est $${m}$ : $f$ est ${m > 0 ? 'croissante' : 'décroissante'}.`,
      `$f$ est ${m > 0 ? 'croissante' : 'décroissante'} ($m = ${m}$). $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$ : le ${askMax ? 'maximum' : 'minimum'} est $${res}$, atteint en $x = ${at}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2A2opt(tier) {
    if (tier <= 3) {
      const P = 4 * this.randInt(3, 25);
      const c = P / 4;
      const ask = this.randInt(0, 1);
      return this.makeExact('2A2', tier, 'Problème d\'optimisation',
        'Déterminer un maximum à l\'aide d\'un carré',
        `Un rectangle a un périmètre de $${P}$ m. On note $x$ la longueur d'un côté ; son aire est $A(x) = x(${P / 2} - x) = -(x - ${c})^2 + ${c * c}$ pour $x \\in ]0 ; ${P / 2}[$. ${ask === 0 ? 'Quelle est l\'aire maximale (en m²) ?' : 'Pour quelle valeur de $x$ l\'aire est-elle maximale ?'}`,
        String(ask === 0 ? c * c : c),
        `Un carré est toujours positif ou nul : $(x - ${c})^2 \\ge 0$.`,
        `Déduis-en le signe de $-(x - ${c})^2$, majore $A(x)$, puis cherche pour quelle valeur de $x$ le carré s'annule.`,
        `$-(x - ${c})^2 \\le 0$, donc $A(x) \\le ${c * c}$, avec égalité pour $x = ${c}$. L'aire maximale est $${c * c}$ m², atteinte pour $x = ${c}$ (le rectangle est un carré).`,
        { instruction: ask === 0 ? 'Saisir un nombre entier.' : 'Saisir la valeur de $x$.' });
    }
    const L = 4 * this.randInt(5, 30);
    const y = L / 4;
    const xL = L / 2;
    const ask = this.randInt(0, 1);
    return this.makeExact('2A2', 4, 'Problème d\'optimisation (enclos)',
      'Optimiser en majorant à l\'aide d\'un carré',
      `On dispose de $${L}$ m de grillage pour clôturer un enclos rectangulaire le long d'un mur (le côté le long du mur n'est pas grillagé). On note $y$ la longueur des deux côtés perpendiculaires au mur : le troisième côté mesure $${L} - 2y$ et l'aire vaut $A(y) = y(${L} - 2y)$. On admet que, pour tout réel $y$, $A(y) = ${2 * y * y} - 2(y - ${y})^2$. ${ask === 0 ? 'Quelle est l\'aire maximale de l\'enclos (en m²) ?' : 'Pour quelle valeur de $y$ l\'aire est-elle maximale ?'}`,
      ask === 0 ? this._xd(y * xL) : this._xd(y),
      `Un carré est toujours positif ou nul : pars de $(y - ${y})^2 \\ge 0$.`,
      'Déduis-en un majorant de $A(y)$, puis cherche pour quelle valeur de $y$ il est atteint.',
      `Pour tout réel $y$, $(y - ${y})^2 \\ge 0$, donc $-2(y - ${y})^2 \\le 0$ et $A(y) \\le ${2 * y * y}$. De plus, $A(${y}) = ${2 * y * y}$. L'aire est donc maximale pour $y = ${y}$ ; le côté parallèle au mur mesure $${L} - 2 \\times ${y} = ${xL}$ m et l'aire maximale vaut $${y} \\times ${xL} = ${y * xL}$ m².`,
      { instruction: 'Saisir la valeur (entier ou décimal).' });
  },
_x2A2cext(tier) {
    for (;;) {
      const [xa, xb] = this._figDom();
      const c = this._figCurve(xa, xb, this.randInt(1, 3));
      const askMax = Math.random() < 0.5;
      const ys = c.map((p) => p.y);
      const M = askMax ? Math.max(...ys) : Math.min(...ys);
      const at = c.filter((p) => p.y === M);
      if (at.length !== 1) continue;
      const a = at[0].x;
      const mot = askMax ? 'maximum' : 'minimum';
      const pt = askMax ? 'le plus haut' : 'le plus bas';
      const both = tier >= 2;
      return this.makeExact('2A2', tier, 'Lire un extremum sur une courbe',
        'Lire graphiquement un extremum et la valeur en laquelle il est atteint',
        `La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}${both ? `Déterminer graphiquement le ${mot} de $f$ sur cet intervalle et la valeur de $x$ en laquelle il est atteint.` : `Lire graphiquement le ${mot} de $f$ sur cet intervalle.`}`,
        both ? `(${a};${M})` : String(M),
        `Le ${mot} de $f$ est l'ordonnée du point ${pt} de la courbe.`,
        both ? `Repère le point ${pt} de la courbe : son ordonnée donne le ${mot}, son abscisse la valeur de $x$ cherchée.` : `Repère le point ${pt} de la courbe, puis lis son ordonnée sur l'axe vertical.`,
        `Le point ${pt} de la courbe a pour coordonnées $(${a} ; ${M})$ : le ${mot} de $f$ sur $[${xa} ; ${xb}]$ est $${M}$, atteint en $x = ${a}$.`,
        { instruction: both ? `Saisir (x ; m), où x est la valeur en laquelle le ${mot} est atteint et m la valeur de ce ${mot}.` : 'Saisir un nombre entier.' });
    }
  },
_x2A2csens(tier) {
    for (;;) {
      const [xa, xb] = this._figDom();
      const c = this._figCurve(xa, xb, this.randInt(2, 3));
      const t = this._figTurns(c);
      const pieces = this._figPieces(c);
      const up = Math.random() < 0.5;
      const good = pieces.filter((p) => p.up === up);
      const bad = pieces.filter((p) => p.up !== up);
      if (!good.length || !bad.length) continue;
      const g = this.randChoice(good);
      const iv = (a, b) => `$[${a} ; ${b}]$`;
      const wrong = bad.map((p) => iv(p.a, p.b));
      wrong.push(iv(xa, xb));
      t.slice(1, -1).forEach((k) => { const x = c[k].x; wrong.push(iv(x - 1, x + 1), iv(x - 2, x + 1), iv(x - 1, x + 2)); });
      const sens = up ? 'croissante' : 'décroissante';
      return this._xa('keep', '2A2', tier, 'Lire le sens de variation sur une courbe',
        'Lire graphiquement le sens de variation d\'une fonction',
        `La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}Sur lequel de ces intervalles $f$ est-elle ${sens} ?`,
        iv(g.a, g.b), wrong,
        `Une fonction est ${sens} sur un intervalle lorsque sa courbe ${up ? 'monte' : 'descend'}, de gauche à droite, sur tout cet intervalle.`,
        'Repère les abscisses où la courbe change de sens : un intervalle qui en contient une à l\'intérieur ne convient pas.',
        `Par lecture graphique, $f$ est ${this._figDescr(pieces)}. Elle est donc ${sens} sur ${iv(g.a, g.b)}. Sur les autres intervalles proposés, elle a le sens contraire ou elle change de sens.`
      );
    }
  },
_x2A2ctab(tier) {
    const kind = this.randChoice(tier < 4 ? [0, 0, 1, 2] : [3, 3, 4, 5]);
    const ord = ['premier', 'deuxième', 'troisième'];
    const titre = 'Passer de la courbe au tableau de variations';
    const skill = 'Déduire le tableau de variations d\'une fonction de sa courbe';
    const hx = 'La ligne des $x$ d\'un tableau de variations contient les bornes de l\'intervalle et les abscisses où la fonction change de sens.';
    const hy = 'La ligne de $f(x)$ d\'un tableau de variations donne les valeurs de $f$ aux bornes et aux changements de sens.';
    for (;;) {
      const [xa, xb] = this._figDom();
      const c = this._figCurve(xa, xb, this.randInt(1, 3));
      const t = this._figTurns(c);
      const pieces = this._figPieces(c);
      const xs = t.map((k) => c[k].x);
      const ys = t.map((k) => c[k].y);
      const levels = t.map((k, i) => ((i % 2 === 0) === pieces[0].up ? 'l' : 'h'));
      const intro = `La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}`;
      const tab = (xl, vl) => `On a commencé à dresser son tableau de variations :\n${this._figVarTable(xl, vl, levels)}`;
      const inner = this.randInt(1, xs.length - 2);
      if (kind === 0) {
        const i = this.randInt(0, xs.length - 1);
        const vl = ys.slice();
        vl[i] = '?';
        return this.makeExact('2A2', tier, titre, skill,
          `${intro}${tab(xs, vl)}Quelle valeur faut-il écrire à la place du point d'interrogation ?`,
          String(ys[i]), hy,
          `Repère sur la courbe le point d'abscisse $${xs[i]}$.`,
          `Le point de la courbe d'abscisse $${xs[i]}$ a pour ordonnée $${ys[i]}$, donc $f(${xs[i]}) = ${ys[i]}$ : il faut écrire $${ys[i]}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      if (kind === 1) {
        const xl = xs.slice();
        xl[inner] = '?';
        return this.makeExact('2A2', tier, titre, skill,
          `${intro}${tab(xl, ys)}Quelle abscisse faut-il écrire à la place du point d'interrogation ?`,
          String(xs[inner]), hx,
          `Repère le ${ord[inner - 1]} changement de sens de la courbe, en partant de la gauche.`,
          `Le ${ord[inner - 1]} changement de sens de la courbe a lieu au point de coordonnées $(${xs[inner]} ; ${ys[inner]})$ : il faut écrire $${xs[inner]}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      if (kind === 2) {
        const mk = (ps) => `$f$ est ${this._figDescr(ps)}`;
        const shift = (j, d) => mk(pieces.map((p, m) => ({ ...p, a: m === j ? p.a + d : p.a, b: m === j - 1 ? p.b + d : p.b })));
        const wrong = [mk(pieces.map((p) => ({ ...p, up: !p.up }))), shift(1, 1), shift(1, -1)];
        if (pieces.length > 2) wrong.push(shift(pieces.length - 1, 1), shift(pieces.length - 1, -1));
        return this._xa('keep', '2A2', tier, titre, skill,
          `${intro}Quelle phrase décrit les variations de $f$, c'est-à-dire ce qu'indiquerait son tableau de variations ?`,
          mk(pieces), wrong,
          'Découpe l\'intervalle d\'étude aux abscisses où la courbe change de sens.',
          `La courbe ${pieces[0].up ? 'monte' : 'descend'} à partir de $x = ${xa}$ : cherche où elle change de sens.`,
          `En suivant la courbe de gauche à droite, on lit que $f$ est ${this._figDescr(pieces)}.`
        );
      }
      if (kind === 3) {
        const xl = xs.slice();
        const vl = ys.slice();
        xl[inner] = '?';
        vl[inner] = '?';
        return this.makeExact('2A2', tier, titre, skill,
          `${intro}${tab(xl, vl)}Quels nombres faut-il écrire à la place des deux points d'interrogation ?`,
          `(${xs[inner]};${ys[inner]})`, hx,
          `Repère le ${ord[inner - 1]} changement de sens de la courbe, en partant de la gauche.`,
          `Le ${ord[inner - 1]} changement de sens de la courbe a lieu au point de coordonnées $(${xs[inner]} ; ${ys[inner]})$ : on écrit $${xs[inner]}$ dans la ligne des $x$ et $${ys[inner]}$ dans la ligne de $f(x)$.`,
          { instruction: 'Saisir (x ; y), où x est le nombre de la ligne des x et y celui de la ligne de f(x).' });
      }
      if (kind === 4) {
        const turn = t[inner];
        const lo = this.randInt(0, turn - 1);
        const hi = this.randInt(turn + 1, c.length - 1);
        if (hi - lo < 3 || (lo === 0 && hi === c.length - 1)) continue;
        const askMax = Math.random() < 0.5;
        const mot = askMax ? 'maximum' : 'minimum';
        const idx = [lo, ...t.slice(1, -1).filter((k) => k > lo && k < hi), hi];
        const vv = idx.map((k) => c[k].y);
        const M = askMax ? Math.max(...vv) : Math.min(...vv);
        const u = c[lo].x;
        const v = c[hi].x;
        return this.makeExact('2A2', tier, titre, skill,
          `${intro}En dressant le tableau de variations de $f$, déterminer son ${mot} sur $[${u} ; ${v}]$.`,
          String(M),
          'Sur un intervalle, un extremum est atteint à une borne ou à un changement de sens.',
          `Note les changements de sens situés entre $${u}$ et $${v}$, puis compare les valeurs de $f$ en ces points et aux bornes.`,
          `$f$ est ${this._figDescr(pieces)}. Sur $[${u} ; ${v}]$, les valeurs à comparer sont ${idx.map((k) => `$f(${c[k].x}) = ${c[k].y}$`).join(', ')}. Le ${mot} de $f$ sur cet intervalle est donc $${M}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const ymin = Math.min(...ys);
      const ymax = Math.max(...ys);
      const ks = [];
      for (let k = ymin + 1; k < ymax; k++) if (!ys.includes(k)) ks.push(k);
      if (!ks.length) continue;
      const k = this.randChoice(ks);
      const hits = pieces.map((p) => (p.ya - k) * (p.yb - k) < 0);
      const cnt = hits.filter(Boolean).length;
      return this.makeExact('2A2', tier, titre, skill,
        `${intro}En dressant le tableau de variations de $f$, déterminer le nombre de solutions de l'équation $f(x) = ${k}$ sur $[${xa} ; ${xb}]$.`,
        String(cnt),
        'Sur un intervalle où $f$ est strictement monotone, la droite horizontale d\'équation $y = k$ coupe la courbe au plus une fois.',
        `Regarde, portion par portion du tableau, si $${k}$ est compris entre les valeurs de $f$ aux deux extrémités de la portion.`,
        `${pieces.map((p, i) => `Sur $[${p.a} ; ${p.b}]$, $f$ ${p.up ? 'croît' : 'décroît'} de $${p.ya}$ à $${p.yb}$ : la valeur $${k}$ ${hits[i] ? 'est atteinte une fois' : 'n\'est pas atteinte'}.`).join(' ')} L'équation admet donc ${cnt === 1 ? 'une seule solution' : `$${cnt}$ solutions`} sur $[${xa} ; ${xb}]$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2A2': { 1: ['_x2A2tab', '_x2A2aff', '_x2A2cext'], 2: ['_x2A2tab', '_x2A2cext', '_x2A2csens'], 3: ['_x2A2opt', '_x2A2csens', '_x2A2ctab'], 4: ['_x2A2opt', '_x2A2ctab'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2A2() {
      const a = rnd(-5, 0), b = a + rnd(6, 10), x1 = a + rnd(1, 2), x2 = b - rnd(1, 2);
      const cr = Math.random() < 0.5;
      return {
        type: 'relations', sujet: 'comparer deux images', intro: `Une fonction $f$ est strictement ${cr ? 'croissante' : 'décroissante'} sur $[${a} ; ${b}]$. ${nom()} compare $f(${x1})$ et $f(${x2})$.`, fausse: 3, v: { f: cr ? (x) => x : (x) => -x },
        lignes: [{ t: `$${x1}$ et $${x2}$ appartiennent à $[${a} ; ${b}]$.`, c: `${a} \\leqslant ${x1} < ${x2} \\leqslant ${b}` }, `$${x1} < ${x2}$`, { t: `$f$ est ${cr ? 'croissante' : 'décroissante'}, donc $f(${x1}) ${cr ? '>' : '<'} f(${x2})$.`, c: `f(${x1}) ${cr ? '>' : '<'} f(${x2})` }],
        pourquoi: cr ? 'Une fonction croissante range les images dans le **même** ordre que les nombres.' : 'Une fonction décroissante range les images dans l\'ordre **inverse** des nombres.',
        correction: `$f(${x1}) ${cr ? '<' : '>'} f(${x2})$.`,
        indice: 'Dessine une courbe qui convient et place les deux points.', indice2: `Quand on avance vers la droite, une courbe ${cr ? 'croissante monte' : 'décroissante descend'}.`
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2A2"] = "bd01ca";
