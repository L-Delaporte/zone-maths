// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
_figPieces(nodes) {
    const t = this._figTurns(nodes);
    return t.slice(0, -1).map((k, i) => ({ a: nodes[k].x, b: nodes[t[i + 1]].x, ya: nodes[k].y, yb: nodes[t[i + 1]].y, up: nodes[t[i + 1]].y > nodes[k].y }));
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
gen_TA3(tier) {
    const xq = this._lyX('TA3', tier, [2, 3, 2, 3][tier - 1]); if (xq) return xq;
    const T = 'TA3';
    const PI = '$+\\infty$';
    const MI = '$-\\infty$';
    if (tier === 1) {
      const f = this.randInt(1, 4);
      const toPlus = Math.random() < 0.5;
      const dir = toPlus ? '+\\infty' : '-\\infty';
      const sgn = toPlus ? 1 : -1;
      let num; let den; let ans; let sol;
      const a = this.randNonZero(-6, 6);
      const d = this.randInt(1, 5);
      const b = this.randInt(-6, 6);
      const c = this.randInt(-6, 6);
      const e = this.randInt(1, 6);
      if (f === 1) {
        num = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
        den = this.poly([[d, 'x^2'], [e, '']]);
        ans = `$${this.frac(a, d)}$`;
        sol = `En factorisant numérateur et dénominateur par $x^2$, $f(x)$ a même limite que le rapport des coefficients dominants : la limite vaut $${this.frac(a, d)}$.`;
      } else if (f === 2) {
        num = this.poly([[a, 'x'], [b, '']]);
        den = this.poly([[d, 'x^2'], [e, '']]);
        ans = '$0$';
        sol = `Le degré du numérateur est inférieur à celui du dénominateur : $f(x)$ se comporte comme $\\frac{${this.coefStr(a, 'x')}}{${this.coefStr(d, 'x^2')}}$, qui tend vers $0$.`;
      } else if (f === 3) {
        num = this.poly([[a, 'x^2'], [b, '']]);
        den = this.poly([[d, 'x'], [e, '']]);
        const s = Math.sign(a) * sgn;
        ans = s > 0 ? PI : MI;
        sol = `Pour $x$ assez grand en valeur absolue, $f(x)$ se comporte comme $\\frac{${this.coefStr(a, 'x^2')}}{${this.coefStr(d, 'x')}} = ${this.poly([[this.frac(a, d), 'x']])}$, qui tend vers $${s > 0 ? '+' : '-'}\\infty$ en $${dir}$.`;
      } else {
        const expr = this.poly([[a, 'x^3'], [b, 'x^2'], [c, '']]);
        const s = Math.sign(a) * sgn;
        return this._TA_lim(this.makeMcq(T, 1, "Limite d'une fonction polynôme à l'infini",
          'Utiliser le terme de plus haut degré',
          `Soit $f(x) = ${expr}$. Déterminer $\\lim_{x \\to ${dir}} f(x)$.`,
          s > 0 ? PI : MI,
          [s > 0 ? MI : PI, '$0$', `$${a}$`, `$${c}$`],
          'Une fonction polynôme a la même limite à l\'infini que son terme de plus haut degré.',
          `Étudie $\\lim_{x \\to ${dir}} ${this.coefStr(a, 'x^3')}$.`,
          `$\\lim\\limits_{x \\to ${dir}} f(x) = \\lim\\limits_{x \\to ${dir}} ${this.coefStr(a, 'x^3')} = ${s > 0 ? '+' : '-'}\\infty$.`
        ), `\\lim\\limits_{x \\to ${dir}} f(x)`);
      }
      return this._TA_lim(this.makeMcq(T, 1, "Limite d'une fonction rationnelle à l'infini",
        'Comparer les termes de plus haut degré',
        `Soit $f(x) = \\frac{${num}}{${den}}$. Déterminer $\\lim_{x \\to ${dir}} f(x)$.`,
        ans,
        [PI, MI, '$0$', `$${this.frac(a, d)}$`, `$${this.frac(c || b || 1, e)}$`, `$${a}$`].filter((x) => x !== ans),
        'Factorise numérateur et dénominateur par leur terme de plus haut degré.',
        'Compare les degrés du numérateur et du dénominateur.',
        sol
      ), `\\lim\\limits_{x \\to ${dir}} f(x)`);
    }
    if (tier === 2) {
      const a = this.randNonZero(-5, 5);
      const c = this.randNonZero(-5, 5);
      let b = this.randInt(-8, 8);
      if (a * c + b === 0) b += 1;
      const N = a * c + b;
      const fx = `\\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[1, 'x'], [-c, '']])}}`;
      const r2 = Math.random();
      if (r2 < 0.3) {
        let r = this.randInt(-6, 6); if (r === c) r += 1;
        const num = this.poly([[1, 'x^2'], [-(c + r), 'x'], [c * r, '']]);
        const L0 = c - r;
        return this._TA_lim(this.makeMcq(T, 2, 'Limite en un point : forme indéterminée levée par factorisation',
          'Lever une indétermination en factorisant',
          `Déterminer $\\ell = \\lim_{x \\to ${c}} \\frac{${num}}{${this.poly([[1, 'x'], [-c, '']])}}$.`,
          `$${L0}$`,
          ['$0$', '$+\\infty$', `$${c + r}$`, `$${c * r}$`, `$${2 * c - r + (2 * c - r === L0 ? 1 : 0)}$`].filter((x) => x !== `$${L0}$`),
          `Le numérateur et le dénominateur s'annulent tous les deux en $${c}$ : c'est une forme indéterminée.`,
          `$${c}$ est racine du numérateur : factorise-le par $${this.poly([[1, 'x'], [-c, '']])}$.`,
          `Pour $x \\neq ${c}$, $${num} = (${this.poly([[1, 'x'], [-c, '']])})(${this.poly([[1, 'x'], [-r, '']])})$, donc la fraction vaut $${this.poly([[1, 'x'], [-r, '']])}$. Ainsi $\\ell = ${r === 0 ? L0 : `${c} ${this.formatSign(-r)} = ${L0}`}$.`
        ), '\\ell');
      }
      if (r2 < 0.65) {
        const right = Math.random() < 0.5;
        const s = Math.sign(N) * (right ? 1 : -1);
        return this._TA_lim(this.makeMcq(T, 2, 'Limite en un point : asymptote verticale',
          'Étudier le signe du dénominateur pour une limite « $\\frac{k}{0}$ »',
          `Soit $f(x) = ${fx}$ définie pour $x \\neq ${c}$. Déterminer la limite de $f(x)$ quand $x$ tend vers $${c}$ avec $x ${right ? '>' : '<'} ${c}$.`,
          s > 0 ? PI : MI,
          [s > 0 ? MI : PI, '$0$', `$${a}$`, `$${N}$`],
          `Le numérateur tend vers $${a} \\times ${this.paren(c)}${b ? ' ' + this.formatSign(b) : ''} = ${N}$.`,
          `Quand $x \\to ${c}$ avec $x ${right ? '>' : '<'} ${c}$, le dénominateur tend vers $0$ en restant ${right ? 'positif' : 'négatif'}.`,
          `Le numérateur tend vers $${N}$ et le dénominateur vers $0^{${right ? '+' : '-'}}$ : par quotient, la limite est $${s > 0 ? '+' : '-'}\\infty$. La droite d'équation $x = ${c}$ est asymptote verticale.`
        ), `\\lim\\limits_{x \\to ${c}^{${right ? '+' : '-'}}} f(x)`);
      }
      return this._Tx(this.makeMcq(T, 2, 'Asymptotes d\'une fonction homographique',
        'Interpréter graphiquement des limites',
        `Soit $f(x) = ${fx}$ définie pour $x \\neq ${c}$. Quelles sont les asymptotes à la courbe de $f$ ?`,
        `$x = ${c}$ et $y = ${a}$`,
        [`$x = ${a}$ et $y = ${c}$`, `$x = ${-c}$ et $y = ${a}$`, `$x = ${c}$ et $y = ${b}$`, `$x = ${c}$ et $y = 0$`],
        'Une asymptote horizontale provient d\'une limite finie en $\\pm\\infty$ ; une verticale, d\'une limite infinie en un point.',
        `Calcule $\\lim_{x \\to \\pm\\infty} f(x)$ puis étudie $f$ au voisinage de $${c}$.`,
        `$\\lim_{x \\to \\pm\\infty} f(x) = ${a}$ (rapport des termes de plus haut degré) : asymptote horizontale $y = ${a}$. En $${c}$, le numérateur tend vers $${N} \\neq 0$ et le dénominateur vers $0$ : asymptote verticale $x = ${c}$.`
      ), [c, a], 'Les asymptotes ont pour équations $x = p$ (verticale) et $y = q$ (horizontale) : saisir (p ; q).');
    }
    if (tier === 3) {
      if (Math.random() < 0.55) {
        const p = this.randInt(1, 5);
        const k = this.randInt(-3, 2);
        const F = (x) => x ** 3 + p * x;
        const qmin = -F(k + 1) + 1;
        const qmax = -F(k) - 1;
        const q = this.randInt(qmin, qmax);
        const f = (x) => F(x) + q;
        const expr = this.poly([[1, 'x^3'], [p, 'x'], [q, '']]);
        const I = (m) => `$[${m} ; ${m + 1}]$`;
        return this._Tx(this.makeMcq(T, 3, 'Théorème des valeurs intermédiaires',
          'Localiser une solution grâce au corollaire du TVI',
          `Soit $f(x) = ${expr}$ sur $\\mathbb{R}$. La fonction $f$ est continue et strictement croissante, et l'équation $f(x) = 0$ admet une unique solution $\\alpha$. Dans quel intervalle se trouve $\\alpha$ ?`,
          I(k),
          [I(k - 1), I(k + 1), I(k + 2), I(k - 2)],
          'Calcule $f(m)$ pour quelques entiers $m$ et cherche deux entiers consécutifs où $f$ change de signe.',
          `$f(0) = ${f(0)}$ ${f(0) > 0 ? '> 0 : la solution est négative ; calcule $f(-1)$, $f(-2)$…' : '< 0 : la solution est positive ; calcule $f(1)$, $f(2)$…'}`,
          `$f$ est continue et strictement croissante sur $[${k} ; ${k + 1}]$, avec $f(${k}) = ${f(k)} < 0$ et $f(${k + 1}) = ${f(k + 1)} > 0$. D'après le corollaire du TVI, $\\alpha \\in [${k} ; ${k + 1}]$.`
        ), k, 'L\'intervalle cherché est de la forme $[m ; m + 1]$ avec $m$ entier : saisir l\'entier $m$.');
      }
      const a = this.randInt(1, 2);
      const q = this.randInt(-5, 5);
      const max = 2 * a ** 3 + q;
      const min = -2 * a ** 3 + q;
      const m = this.randChoice([this.randInt(min - 5, max + 5), max, min, this.randInt(min + 1, max - 1)]);
      const n = m > max || m < min ? 1 : (m === max || m === min ? 2 : 3);
      const expr = this.poly([[1, 'x^3'], [-3 * a * a, 'x'], [q, '']]);
      return this.makeMcq(T, 3, 'Nombre de solutions d\'une équation',
        'Combiner tableau de variations et corollaire du TVI',
        `Soit $f(x) = ${expr}$. On sait que $f$ est croissante sur $]-\\infty ; ${-a}]$, décroissante sur $[${-a} ; ${a}]$, croissante sur $[${a} ; +\\infty[$, avec $f(${-a}) = ${max}$ et $f(${a}) = ${min}$. Combien de solutions réelles l'équation $f(x) = ${m}$ admet-elle ?`,
        `$${n}$`,
        ['$0$', '$1$', '$2$', '$3$'].filter((x) => x !== `$${n}$`),
        'Sur chaque intervalle de monotonie, compare $' + m + '$ aux valeurs extrêmes de $f$.',
        '$\\lim\\limits_{x \\to -\\infty} f(x) = -\\infty$ et $\\lim\\limits_{x \\to +\\infty} f(x) = +\\infty$.',
        n === 3 ? `Comme $${min} < ${m} < ${max}$, le corollaire du TVI donne une solution sur chacun des trois intervalles de monotonie : $3$ solutions.`
          : n === 2 ? (m === max
            ? `$${m}$ est le maximum local $f(${-a})$. Sur $]-\\infty ; ${a}]$, $f(x) \\le ${max}$ avec égalité seulement en $x = ${-a}$ : une solution. Sur $[${a} ; +\\infty[$, $f$ est continue et strictement croissante de $${min}$ à $+\\infty$ et $${min} < ${m}$ : une solution par le corollaire du TVI. Au total, $2$ solutions.`
            : `$${m}$ est le minimum local $f(${a})$. Sur $[${-a} ; +\\infty[$, $f(x) \\ge ${min}$ avec égalité seulement en $x = ${a}$ : une solution. Sur $]-\\infty ; ${-a}]$, $f$ est continue et strictement croissante de $-\\infty$ à $${max}$ et $${m} < ${max}$ : une solution par le corollaire du TVI. Au total, $2$ solutions.`)
            : (m > max
              ? `Sur $]-\\infty ; ${a}]$, $f(x) \\le ${max} < ${m}$ : aucune solution. Sur $[${a} ; +\\infty[$, $f$ est continue et strictement croissante de $${min}$ à $+\\infty$ : le corollaire du TVI donne une unique solution. Au total, $1$ solution.`
              : `Sur $[${-a} ; +\\infty[$, $f(x) \\ge ${min} > ${m}$ : aucune solution. Sur $]-\\infty ; ${-a}]$, $f$ est continue et strictement croissante de $-\\infty$ à $${max}$ : le corollaire du TVI donne une unique solution. Au total, $1$ solution.`)
      );
    }
    const f = this.randInt(1, 3);
    if (f === 1) {
      const a = this.randNonZero(-4, 4);
      const b = this.randInt(-6, 6);
      const c = this.randInt(-3, 3);
      const k = a * c + b - c * c;
      return this.makeMcq(T, 4, 'Continuité d\'une fonction définie par morceaux',
        'Déterminer un paramètre pour assurer la continuité',
        `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[a, 'x'], [b, '']])}$ si $x < ${c}$ et $f(x) = x^2 + k$ si $x \\ge ${c}$, où $k$ est un réel. Pour quelle valeur de $k$ la fonction $f$ est-elle continue sur $\\mathbb{R}$ ?`,
        `$k = ${k}$`,
        [`$k = ${a * c + b}$`, `$k = ${a * c + b + c * c}$`, `$k = ${k + 1}$`, `$k = ${-k}$`, `$k = ${b}$`],
        `Il suffit d'étudier la continuité en $${c}$.`,
        `Écris l'égalité $\\lim_{x \\to ${c}, \\, x < ${c}} f(x) = f(${c})$.`,
        `À gauche : $${a} \\times ${this.paren(c)}${b ? ' ' + this.formatSign(b) : ''} = ${a * c + b}$. En $${c}$ : $f(${c}) = ${c * c} + k$. Continuité : $${c * c} + k = ${a * c + b}$, soit $k = ${k}$.`
      );
    }
    if (f === 2) {
      const a = this.randNonZero(-5, 5);
      const b = this.randInt(1, 5);
      const useLn = Math.random() < 0.4 && a > 0;
      const top = useLn ? `\\ln(1 + ${this.coefStr(a, 'x')})` : `e^{${this.coefStr(a, 'x')}} - 1`;
      const lim = this.frac(a, b);
      return this._TA_lim(this.makeMcq(T, 4, 'Limite et nombre dérivé',
        'Reconnaître un taux d\'accroissement',
        `${useLn ? '(Exercice utilisant la fonction $\\ln$ du chapitre TA5.) ' : ''}Déterminer $\\ell = \\lim_{x \\to 0} \\frac{${top}}{${this.coefStr(b, 'x')}}$.`,
        `$${lim}$`,
        ['$0$', '$1$', PI, `$${this.frac(b, a)}$`, `$${a}$`],
        useLn ? 'Rappel : $\\lim\\limits_{h \\to 0} \\frac{\\ln(1 + h)}{h} = 1$.' : 'Rappel : $\\lim\\limits_{h \\to 0} \\frac{e^{h} - 1}{h} = 1$ (nombre dérivé de $\\exp$ en $0$).',
        `Pose $h = ${this.coefStr(a, 'x')}$.`,
        a === b
          ? `Avec $h = ${this.coefStr(a, 'x')}$, la fraction s'écrit $\\frac{${useLn ? '\\ln(1 + h)' : 'e^{h} - 1'}}{h}$ et $h$ tend vers $0$ quand $x$ tend vers $0$ : la limite vaut $1$.`
          : `$\\frac{${top}}{${this.coefStr(b, 'x')}} = ${lim === '1' ? '' : (lim === '-1' ? '-' : lim + ' \\times ')}\\frac{${top}}{${this.coefStr(a, 'x')}}$ et la seconde fraction tend vers $1$ : la limite vaut $${lim}$.`
      ), '\\ell');
    }
    const a = this.randNonZero(-6, 6);
    const c = this.randInt(1, 5);
    const b = this.randInt(-5, 5);
    const d = this.randInt(1, 6);
    const lim = this.frac(a, c);
    const ans = lim === '1' ? '$e$' : `$e^{${lim}}$`;
    const ds = [PI, '$1$', '$0$', `$${lim}$`];
    if (this.frac(b, d) !== lim) ds.push(this.frac(b, d) === '1' ? '$e$' : this.frac(b, d) === '0' ? '$1$' : `$e^{${this.frac(b, d)}}$`);
    return this._TA_lim(this.makeMcq(T, 4, 'Limite d\'une fonction composée',
      'Composer des limites',
      `Déterminer $\\ell = \\lim_{x \\to +\\infty} e^{\\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}}$.`,
      ans, ds,
      'Calcule d\'abord la limite de l\'exposant.',
      'Utilise ensuite la continuité de la fonction exponentielle.',
      `$\\lim_{x \\to +\\infty} \\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}} = ${lim}$ ; par composition avec $\\exp$, continue, la limite vaut ${ans}.`
    ), '\\ell');
  },
_xTA3expl(tier) {
    const v = this.randInt(0, 2);
    const a = this.randNonZero(-9, 9); const b = this.randNonZero(-6, 6); const c = this.randNonZero(-5, 5);
    const k = this.randInt(1, 3);
    const sg = (x) => (x < 0 ? '-' : '+');
    const ce = (x, e) => `${Math.abs(x) === 1 ? '' : Math.abs(x)}e^{${e}}`;
    const xk = k === 1 ? 'x' : `x^${k}`;
    let f; let lim; let dom; let ans; let h2; let sol;
    if (v === 0) {
      f = `${a} ${sg(b)} \\frac{${Math.abs(b)}}{${xk}} ${sg(c)} ${ce(c, '-x')}`; lim = '+\\infty'; dom = ']0 ; +\\infty['; ans = a;
      h2 = `Quand $x \\to +\\infty$, $\\frac{${Math.abs(b)}}{${xk}} \\to 0$ et $e^{-x} \\to 0$.`;
      sol = `En $+\\infty$, $\\frac{${Math.abs(b)}}{${xk}} \\to 0$ et $e^{-x} = \\frac{1}{e^x} \\to 0$. Par somme, $\\lim\\limits_{x \\to +\\infty} f(x) = ${a}$.`;
    } else if (v === 1) {
      f = `${c < 0 ? '-' : ''}${ce(c, 'x')} ${sg(a)} ${Math.abs(a)} ${sg(-b)} \\frac{${Math.abs(b)}}{${xk}}`; lim = '-\\infty'; dom = ']-\\infty ; 0['; ans = a;
      h2 = `Quand $x \\to -\\infty$, $e^{x} \\to 0$ et $\\frac{${Math.abs(b)}}{${xk}} \\to 0$.`;
      sol = `En $-\\infty$, $e^{x} \\to 0$ et $\\frac{${Math.abs(b)}}{${xk}} \\to 0$. Par somme, $\\lim\\limits_{x \\to -\\infty} f(x) = ${a}$.`;
    } else {
      f = `\\left(${b} ${sg(c)} ${ce(c, '-x')}\\right)\\left(${a} ${sg(k)} \\frac{${k}}{x}\\right)`; lim = '+\\infty'; dom = ']0 ; +\\infty['; ans = a * b;
      h2 = 'Détermine séparément la limite de chacun des deux facteurs.';
      sol = `En $+\\infty$, $${b} ${sg(c)} ${ce(c, '-x')} \\to ${b}$ et $${a} + \\frac{${k}}{x} \\to ${a}$. Par produit, $\\lim\\limits_{x \\to +\\infty} f(x) = ${this.paren(b)} \\times ${this.paren(a)} = ${a * b}$.`;
    }
    return this.makeExact('TA3', tier, 'Limite avec l\'exponentielle et la fonction inverse',
      'Utiliser les limites de référence de l\'exponentielle et de la fonction inverse',
      `Soit $f$ la fonction définie sur $${dom}$ par $f(x) = ${f}$. Déterminer $\\lim\\limits_{x \\to ${lim}} f(x)$.`,
      String(ans),
      'Utilise les limites de référence : $\\frac{1}{x^k} \\to 0$ en $\\pm\\infty$, $e^{-x} \\to 0$ en $+\\infty$ et $e^{x} \\to 0$ en $-\\infty$, puis les opérations sur les limites.',
      h2, sol, { instruction: this._XQ });
  },
_xTA3qexp(tier) {
    let a; let b; const c = this.randInt(1, 5); const d = this.randInt(1, 6);
    do { a = this.randNonZero(-6, 6); b = this.randNonZero(-6, 6); } while (a * d === b * c);
    const plus = Math.random() < 0.5;
    const num = this.poly([[a, 'e^{x}'], [b, '']]); const den = this.poly([[c, 'e^{x}'], [d, '']]);
    const L = plus ? this.frac(a, c) : this.frac(b, d);
    return this.makeExact('TA3', tier, 'Limite d\'un quotient d\'exponentielles',
      'Lever une indétermination avec l\'exponentielle',
      `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\frac{${num}}{${den}}$. Déterminer $\\lim\\limits_{x \\to ${plus ? '+' : '-'}\\infty} f(x)$.`,
      plus ? this._Tq(a, c) : this._Tq(b, d),
      'En $+\\infty$, factorise par $e^{x}$ au numérateur et au dénominateur ; en $-\\infty$, utilise $\\lim\\limits_{x \\to -\\infty} e^{x} = 0$.',
      plus ? `Pour tout réel $x$, $f(x) = \\frac{${this.poly([[a, ''], [b, 'e^{-x}']])}}{${this.poly([[c, ''], [d, 'e^{-x}']])}}$.` : 'Quand $x \\to -\\infty$, chaque terme en $e^{x}$ tend vers $0$.',
      plus
        ? `En divisant numérateur et dénominateur par $e^{x} > 0$ : $f(x) = \\frac{${this.poly([[a, ''], [b, 'e^{-x}']])}}{${this.poly([[c, ''], [d, 'e^{-x}']])}}$. Comme $e^{-x} \\to 0$ en $+\\infty$, $\\lim\\limits_{x \\to +\\infty} f(x) = ${L}$.`
        : `Comme $e^{x} \\to 0$ en $-\\infty$, le numérateur tend vers $${b}$ et le dénominateur vers $${d}$, donc $\\lim\\limits_{x \\to -\\infty} f(x) = ${L}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA3: { 1: ['_xTA3expl'], 3: ['_xTA3qexp'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const cl = (v) => Math.round(v * 1e6) / 1e6;
const lab = (v) => String(cl(v)).replace('.', ',');
const tex = (v) => String(cl(v)).replace('.', '{,}');
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3TA3tab(tier) {
      const np = tier === 1 ? 2 : 3;
      for (;;) {
        const leftInf = Math.random() < 0.6;
        const rightInf = Math.random() < 0.6;
        const xs = [this.randInt(-5, -1)];
        for (let i = 1; i <= np; i++) xs.push(xs[i - 1] + this.randInt(2, 4));
        const up0 = Math.random() < 0.5;
        const ys = [this.randInt(-4, 4)];
        for (let i = 1; i <= np; i++) ys.push(ys[i - 1] + ((i % 2 === 1) === up0 ? 1 : -1) * this.randInt(2, 6));
        if (ys.some((y) => Math.abs(y) > 9)) continue;
        const ups = [];
        for (let i = 0; i < np; i++) ups.push(ys[i + 1] > ys[i]);
        const V = ys.map(String);
        const xl = xs.map(String);
        if (leftInf) { xl[0] = '-∞'; V[0] = ups[0] ? '-∞' : '+∞'; }
        if (rightInf) { xl[np] = '+∞'; V[np] = ups[np - 1] ? '+∞' : '-∞'; }
        const num = (s) => (s === '-∞' ? -Infinity : s === '+∞' ? Infinity : +s);
        const fin = V.filter((s) => !/∞/.test(s)).map(Number);
        const k = this.randInt(Math.min(...fin) - 2, Math.max(...fin) + 2);
        if (fin.includes(k)) continue;
        const per = [];
        for (let i = 0; i < np; i++) {
          const lo = Math.min(num(V[i]), num(V[i + 1]));
          const hi = Math.max(num(V[i]), num(V[i + 1]));
          per.push(k > lo && k < hi);
        }
        const n = per.filter(Boolean).length;
        if (n === 0 && Math.random() < 0.6) continue;
        const levels = V.map((s, i) => {
          if (i === 0) return ups[0] ? 'l' : 'h';
          if (i === np) return ups[np - 1] ? 'h' : 'l';
          return ups[i - 1] ? 'h' : 'l';
        });
        const tab = this._figVarTable(xl, V, levels);
        const bd = (s) => s.replace('-∞', '-\\infty').replace('+∞', '+\\infty');
        const D = leftInf && rightInf ? '$\\mathbb{R}$' : `$${leftInf ? ']' : '['}${bd(xl[0])} ; ${bd(xl[np])}${rightInf ? '[' : ']'}$`;
        const ivp = (i) => {
          const a = bd(xl[i]);
          const b = bd(xl[i + 1]);
          return `$${i === 0 && leftInf ? ']' : '['}${a} ; ${b}${i === np - 1 && rightInf ? '[' : ']'}$`;
        };
        const vv = (s) => `$${bd(s)}$`;
        const lines = per.map((ok, i) => {
          const lim = (j) => (/∞/.test(V[j]) ? `tend vers ${vv(V[j])}` : `vaut ${vv(V[j])}`);
          const sens = ups[i] ? 'strictement croissante' : 'strictement décroissante';
          return ok
            ? `sur ${ivp(i)}, $f$ est continue et ${sens} ; elle ${lim(i)} en ${vv(xl[i])} et ${lim(i + 1)} en ${vv(xl[i + 1])}, et $${k}$ est strictement compris entre ces valeurs : d'après le corollaire du théorème des valeurs intermédiaires, l'équation y admet une unique solution`
            : `sur ${ivp(i)}, $f$ prend ses valeurs entre ${vv(V[i])} et ${vv(V[i + 1])} (valeurs ou limites aux bornes), et $${k}$ n'est pas compris entre les deux : aucune solution`;
        });
        return this.makeExact('TA3', tier, 'Nombre de solutions lu sur un tableau de variations',
          'Appliquer le corollaire du théorème des valeurs intermédiaires sur chaque intervalle de monotonie',
          `Une fonction $f$ est continue sur ${D} ; son tableau de variations est donné ci-dessous.\n${tab}Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur ${D} ?`,
          String(n),
          'Découpe l\'ensemble de définition en intervalles sur lesquels $f$ est strictement monotone et applique le corollaire du théorème des valeurs intermédiaires sur chacun.',
          `Sur chaque flèche, regarde si $${k}$ est compris entre la valeur (ou la limite) de départ et celle d'arrivée.`,
          `${lines.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('. ')}. Au total, l'équation $f(x) = ${k}$ admet ${n === 0 ? 'aucune solution' : n === 1 ? 'une seule solution' : `$${n}$ solutions`} sur ${D}.`,
          { instruction: 'Saisir le nombre de solutions (un entier).' });
      }
    },
_g3TA3enc(tier) {
      for (;;) {
        const [xa, xb] = this._figDom();
        const nodes = this._figCurve(xa, xb, tier === 3 ? this.randInt(1, 2) : this.randInt(2, 3));
        const pieces = this._figPieces(nodes);
        const ys = nodes.map((p) => p.y);
        const cross = (k) => {
          const out = [];
          for (let i = 0; i < nodes.length - 1; i++) if ((nodes[i].y - k) * (nodes[i + 1].y - k) < 0) out.push(nodes[i].x);
          return out;
        };
        let k; let P = null; let sols; let target;
        if (tier === 3) {
          const cand = pieces.filter((p) => Math.abs(p.yb - p.ya) >= 2);
          if (!cand.length) continue;
          P = this.randChoice(cand);
          k = Math.min(P.ya, P.yb) + this.randInt(0, Math.abs(P.yb - P.ya) - 1) + 0.5;
          sols = cross(k);
          const inP = sols.filter((x) => x >= P.a && x < P.b);
          if (inP.length !== 1) continue;
          target = inP[0];
        } else {
          k = this.randInt(Math.min(...ys), Math.max(...ys) - 1) + 0.5;
          sols = cross(k);
          if (sols.length < 2) continue;
          target = sols[sols.length - 1];
        }
        if (k === -0.5) continue;
        const ymin = Math.min(-1, Math.min(...ys) - 1);
        const ymax = Math.max(1, Math.max(...ys) + 1);
        const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}], passant par les points ${nodes.map((p) => `(${p.x} ; ${p.y})`).join(', ')}. Droite en pointillés d'équation y = ${lab(k)}.`;
        const fig = this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin, ymax, label },
          (X, Y) => `<path d="${this._figPath(nodes, X, Y)}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>${this._figDots(nodes, X, Y, this._G3_C1)}`
            + this._g3Dash(X(xa - 1), Y(k), X(xb + 1), Y(k)));
        const ft = (x) => nodes.find((p) => p.x === x).y;
        const ans = `(${target};${target + 1})`;
        const enc = `$${target} < \\alpha < ${target + 1}$`;
        const lect = `on lit $f(${target}) = ${ft(target)}$ et $f(${target + 1}) = ${ft(target + 1)}$, et $${tex(k)}$ est strictement compris entre ces deux valeurs`;
        if (tier === 3) {
          const sens = P.yb > P.ya ? 'strictement croissante' : 'strictement décroissante';
          return this.makeExact('TA3', 3, 'Encadrer une solution par deux entiers consécutifs',
            'Justifier l\'existence et l\'unicité d\'une solution puis l\'encadrer par lecture graphique',
            `La courbe ci-dessous représente une fonction $f$ continue sur $[${xa} ; ${xb}]$.\n${fig}L'équation $f(x) = ${tex(k)}$ admet une unique solution $\\alpha$ sur $[${P.a} ; ${P.b}]$. Donner un encadrement de $\\alpha$ par deux entiers consécutifs.`,
            ans,
            `Sur $[${P.a} ; ${P.b}]$, $f$ est continue et strictement monotone : c'est le cadre du corollaire du théorème des valeurs intermédiaires.`,
            `Repère le point où la droite d'équation $y = ${tex(k)}$ coupe la courbe sur $[${P.a} ; ${P.b}]$, puis les deux entiers consécutifs qui l'entourent sur l'axe des abscisses.`,
            `Sur $[${P.a} ; ${P.b}]$, $f$ est continue et ${sens}, de $f(${P.a}) = ${P.ya}$ à $f(${P.b}) = ${P.yb}$ ; comme $${tex(k)}$ est compris entre ces deux valeurs, l'équation $f(x) = ${tex(k)}$ y admet une unique solution $\\alpha$. De plus ${lect} : donc ${enc}.`,
            { instruction: 'Saisir l\'encadrement sous la forme (n ; n + 1), par exemple (2;3).' });
        }
        return this.makeExact('TA3', 4, 'Encadrer la plus grande solution d\'une équation',
          'Localiser les solutions d\'une équation f(x) = k sur les intervalles de monotonie',
          `La courbe ci-dessous représente une fonction $f$ continue sur $[${xa} ; ${xb}]$.\n${fig}L'équation $f(x) = ${tex(k)}$ admet $${sols.length}$ solutions sur $[${xa} ; ${xb}]$ ; on note $\\alpha$ la plus grande. Donner un encadrement de $\\alpha$ par deux entiers consécutifs.`,
          ans,
          'Chaque intersection de la courbe avec la droite horizontale correspond à une solution ; sur un intervalle où $f$ est strictement monotone, il y en a au plus une.',
          `Repère l'intersection la plus à droite de la courbe et de la droite d'équation $y = ${tex(k)}$.`,
          `La droite d'équation $y = ${tex(k)}$ coupe la courbe en $${sols.length}$ points ; le plus à droite a une abscisse $\\alpha$ comprise entre $${target}$ et $${target + 1}$ : ${lect}, et $f$ est strictement monotone sur $[${target} ; ${target + 1}]$. Donc ${enc}.`,
          { instruction: 'Saisir l\'encadrement sous la forme (n ; n + 1), par exemple (2;3).' });
      }
    }
});
reg('TA3', 1, '_g3TA3tab');
reg('TA3', 2, '_g3TA3tab');
reg('TA3', 3, '_g3TA3enc');
reg('TA3', 4, '_g3TA3enc');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA3() {
      const p = rnd(1, 5), a = rnd(1, 3), b = a + 1, q = rnd(1, 9);
      const f = (x) => x ** 3 + p * x + q;
      const T = p === 1 ? 'x' : `${p}x`;
      return {
        type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 + ${T} + ${q}$, continue et strictement croissante sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[${a} ; ${b}]$.`, fausse: 3, v: { f },
        lignes: [`$f(${a}) = ${f(a)}$`, `$f(${b}) = ${f(b)}$`, { t: `$0$ est compris entre $f(${a})$ et $f(${b})$.`, c: `f(${a}) \\leqslant 0 \\leqslant f(${b})` }, { t: `L'équation $f(x) = 0$ a donc une unique solution dans $[${a} ; ${b}]$.`, c: `f(${a}) \\leqslant 0` }],
        pourquoi: `$f(${a})$ et $f(${b})$ sont tous les deux **positifs** : $0$ n'est pas entre eux.`,
        correction: `$f$ est croissante et $f(${a}) = ${f(a)} > 0$ : l'équation n'a aucune solution dans $[${a} ; ${b}]$.`,
        demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[${a} ; ${b}]$ ?`, reponse: 0, cible: '0',
        indice: 'Vérifie chaque hypothèse du théorème.', indice2: 'Place $f(' + a + ')$, $f(' + b + ')$ et $0$ sur une droite graduée.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA3"] = "d78987";
