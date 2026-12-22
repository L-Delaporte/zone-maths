// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2N4_chain(...p) {
    return p.filter((s, i) => i === 0 || s !== p[i - 1]).join(' \\iff ');
  },
gen_2N4(tier) {
    const xq = this._lyX('2N4', tier, [1, 2, 1, 1][tier - 1]);
    if (xq) return xq;
    const L = (a, b) => this._2nd_lin(a, b);
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    if (tier === 1) {
      const kind = this.randInt(0, 3);
      let a = this.randInt(1, 5);
      let b = this.randNonZero(-9, 9);
      let c = this.randInt(1, 4);
      let d = this.randNonZero(-9, 9);
      if (kind === 0) { a = 1; c = this.randInt(1, 3); }
      let expr;
      if (kind === 3) {
        expr = `${this.coefStr(a, 'x')}${L(c, d)}`;
        b = 0;
      } else {
        expr = `${L(a, b)}${L(c, d)}`;
      }
      const r1 = -b / a;
      const r2 = -d / c;
      const roots = [[-b, a], [-d, c]].sort((u, v) => u[0] / u[1] - v[0] / v[1]);
      const same = Math.abs(r1 - r2) < 1e-12;
      const S = same ? `S = \\{${this.frac(roots[0][0], roots[0][1])}\\}` : `S = \\{${this.frac(roots[0][0], roots[0][1])} ; ${this.frac(roots[1][0], roots[1][1])}\\}`;
      const wrong = [
        same ? `S = \\{${this.frac(roots[0][0], roots[0][1])} ; ${this.frac(-roots[0][0], roots[0][1])}\\}` : `S = \\{${this.frac(-roots[0][0], roots[0][1])} ; ${this.frac(-roots[1][0], roots[1][1])}\\}`,
        b === 0 ? `S = \\{${d}\\}` : `S = \\{${b} ; ${d}\\}`,
        `S = \\{${this.frac(-a, b === 0 ? 1 : b)} ; ${this.frac(-c, d)}\\}`,
        same ? '\\emptyset' : `S = \\{${this.frac(roots[0][0], roots[0][1])}\\}`,
        `S = \\{${this.frac(-b, 1)} ; ${this.frac(-d, 1)}\\}`
      ];
      return this._xa(same ? null : [`(${this._xf(roots[0][0], roots[0][1])};${this._xf(roots[1][0], roots[1][1])})`, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'], '2N4', 1, 'Équation produit nul',
        'Appliquer : un produit est nul si et seulement si l\'un de ses facteurs est nul',
        `Résoudre dans $\\mathbb{R}$ l'équation : $${expr} = 0$.`,
        `$${S}$`, wrong.map((s) => `$${s}$`),
        'Un produit de facteurs est nul si et seulement si au moins un des facteurs est nul.',
        'Résous séparément chaque équation du premier degré.',
        `$${expr} = 0 \\iff ${kind === 3 ? this.coefStr(a, 'x') : this.poly([[a, 'x'], [b, '']])} = 0$ ou $${this.poly([[c, 'x'], [d, '']])} = 0$, soit $x = ${this.frac(-b, a)}$ ou $x = ${this.frac(-d, c)}$.${same ? ' Les deux facteurs ont la même racine : il n\'y a qu\'une seule solution.' : ''} Donc $${S}$.`
      );
    }
    if (tier === 2) {
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-6, 6);
        const b = this.randNonZero(-9, 9);
        const pos = Math.random() < 0.5;
        const large = Math.random() < 0.5;
        const r = this.frac(-b, a);
        const sym = pos ? (large ? '\\ge' : '>') : (large ? '\\le' : '<');
        const goRight = (a > 0) === pos;
        const ans = goRight ? iv(large, r, '+\\infty', false) : iv(false, '-\\infty', r, large);
        const opp = goRight ? iv(false, '-\\infty', r, large) : iv(large, r, '+\\infty', false);
        const flip = goRight ? iv(!large, r, '+\\infty', false) : iv(false, '-\\infty', r, !large);
        const r2 = this.frac(b, a);
        return this.makeMcq('2N4', 2, 'Inéquation du premier degré',
          'Résoudre $ax + b > 0$ en tenant compte du signe de $a$',
          `Résoudre dans $\\mathbb{R}$ l'inéquation $${this.poly([[a, 'x'], [b, '']])} ${sym} 0$.`,
          `$S = ${ans}$`,
          [`$S = ${opp}$`, `$S = ${flip}$`, `$S = ${goRight ? iv(large, r2, '+\\infty', false) : iv(false, '-\\infty', r2, large)}$`, `$S = ${goRight ? iv(false, '-\\infty', r2, large) : iv(large, r2, '+\\infty', false)}$`],
          'Isole $x$ ; si tu divises par un nombre négatif, l\'inégalité change de sens.',
          a === 1 ? `${b > 0 ? `Retranche $${b}$` : `Ajoute $${-b}$`} aux deux membres ; le coefficient de $x$ valant $1$, il n'y a pas de division à faire.` : `On obtient $${this.coefStr(a, 'x')} ${sym} ${-b}$ puis on divise par $${a}$${a < 0 ? ' (négatif : on change le sens)' : ''}.`,
          `$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} ${sym} 0`, `${this.coefStr(a, 'x')} ${sym} ${-b}`, `x ${goRight ? (large ? '\\ge' : '>') : (large ? '\\le' : '<')} ${r}`)}$. Donc $S = ${ans}$.`
        );
      }
      const a = this.randNonZero(-6, 6);
      let c = this.randNonZero(-6, 6);
      while (c === a) c = this.randNonZero(-6, 6);
      const b = this.randInt(-9, 9);
      const d = this.randInt(-9, 9);
      const k = a - c;
      const m = d - b;
      const r = this.frac(m, k);
      const strict = Math.random() < 0.5;
      const sym = strict ? '<' : '\\le';
      const goLeft = k > 0;
      const ans = goLeft ? iv(false, '-\\infty', r, !strict) : iv(!strict, r, '+\\infty', false);
      return this.makeMcq('2N4', 2, 'Inéquation du premier degré',
        'Regrouper les termes en $x$ puis isoler $x$',
        `Résoudre dans $\\mathbb{R}$ l'inéquation $${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}$.`,
        `$S = ${ans}$`,
        [`$S = ${goLeft ? iv(!strict, r, '+\\infty', false) : iv(false, '-\\infty', r, !strict)}$`, `$S = ${goLeft ? iv(false, '-\\infty', r, strict) : iv(strict, r, '+\\infty', false)}$`, `$S = ${goLeft ? iv(false, '-\\infty', this.frac(-m, k), !strict) : iv(!strict, this.frac(-m, k), '+\\infty', false)}$`, `$S = ${goLeft ? iv(false, '-\\infty', this.frac(m, a + c === 0 ? 1 : a + c), !strict) : iv(!strict, this.frac(m, a + c === 0 ? 1 : a + c), '+\\infty', false)}$`],
        'Regroupe les $x$ dans un membre et les constantes dans l\'autre.',
        k === 1 ? 'Après regroupement, le coefficient de $x$ vaut $1$ : il n\'y a pas de division à faire.' : `On obtient $${this.coefStr(k, 'x')} ${sym} ${m}$.${k < 0 ? ' On divise par un nombre négatif : le sens change.' : ''}`,
        `$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(k, 'x')} ${sym} ${m}`, `x ${goLeft ? sym : (strict ? '>' : '\\ge')} ${r}`)}$. Donc $S = ${ans}$.`
      );
    }
    if (tier === 3) {
      const a = this.randNonZero(-4, 4);
      const c = this.randNonZero(-4, 4);
      let r1 = this.randInt(-6, 6);
      let r2 = this.randInt(-6, 6);
      while (r2 === r1) r2 = this.randInt(-6, 6);
      const b = -a * r1;
      const d = -c * r2;
      const lo = Math.min(r1, r2);
      const hi = Math.max(r1, r2);
      const lead = a * c;
      const wantNeg = Math.random() < 0.5;
      const large = Math.random() < 0.5;
      const sym = wantNeg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
      const inside = (lead > 0) === wantNeg;
      const inS = iv(large, lo, hi, large);
      const outS = `${iv(false, '-\\infty', lo, large)} \\cup ${iv(large, hi, '+\\infty', false)}`;
      const ans = inside ? inS : outS;
      const expr = `${L(a, b)}${L(c, d)}`;
      return this.makeMcq('2N4', 3, 'Tableau de signes d\'un produit',
        'Résoudre une inéquation produit à l\'aide d\'un tableau de signes',
        `Résoudre dans $\\mathbb{R}$ l'inéquation $${expr} ${sym} 0$.`,
        `$S = ${ans}$`,
        [`$S = ${inside ? outS : inS}$`, `$S = ${inside ? iv(!large, lo, hi, !large) : `${iv(false, '-\\infty', lo, !large)} \\cup ${iv(!large, hi, '+\\infty', false)}`}$`, `$S = ${iv(large, -hi, -lo, large)}$`, `$S = ${iv(false, '-\\infty', lo, large)}$`],
        'Étudie le signe de chaque facteur, puis applique la règle des signes dans un tableau.',
        `Les facteurs s'annulent en $x = ${r1}$ et $x = ${r2}$.`,
        `$${this.poly([[a, 'x'], [b, '']])}$ s'annule en $${r1}$ et est ${a > 0 ? 'positif' : 'négatif'} à sa droite ; $${this.poly([[c, 'x'], [d, '']])}$ s'annule en $${r2}$ et est ${c > 0 ? 'positif' : 'négatif'} à sa droite. Le produit est donc ${lead > 0 ? 'positif' : 'négatif'} à l'extérieur de $[${lo} ; ${hi}]$ et ${lead > 0 ? 'négatif' : 'positif'} entre $${lo}$ et $${hi}$. Ainsi $S = ${ans}$.`
      );
    }
    const a = this.randNonZero(-3, 3);
    const c = this.randNonZero(-3, 3);
    let r1 = this.randInt(-6, 6);
    let r2 = this.randInt(-6, 6);
    while (r2 === r1) r2 = this.randInt(-6, 6);
    const b = -a * r1;
    const d = -c * r2;
    const lo = Math.min(r1, r2);
    const hi = Math.max(r1, r2);
    const lead = a * c;
    const wantNeg = Math.random() < 0.5;
    const large = Math.random() < 0.5;
    const sym = wantNeg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
    const inside = (lead > 0) === wantNeg;
    const cl = (x) => large && x === r1;
    const inS = iv(cl(lo), lo, hi, cl(hi));
    const outS = `${iv(false, '-\\infty', lo, cl(lo))} \\cup ${iv(cl(hi), hi, '+\\infty', false)}`;
    const ans = inside ? inS : outS;
    const expr = `\\dfrac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}`;
    return this.makeMcq('2N4', 4, 'Inéquation quotient avec valeur interdite',
      'Résoudre une inéquation quotient (tableau de signes, valeur interdite)',
      `Résoudre dans $\\mathbb{R}$ l'inéquation $${expr} ${sym} 0$.`,
      `$S = ${ans}$`,
      [`$S = ${inside ? outS : inS}$`, `$S = ${inside ? iv(large, lo, hi, large) : `${iv(false, '-\\infty', lo, large)} \\cup ${iv(large, hi, '+\\infty', false)}`}$`, `$S = ${inside ? iv(!cl(lo) && lo !== r2, lo, hi, !cl(hi) && hi !== r2) : `${iv(false, '-\\infty', lo, !cl(lo) && lo !== r2)} \\cup ${iv(!cl(hi) && hi !== r2, hi, '+\\infty', false)}`}$`, `$S = ${iv(false, '-\\infty', r1, large)}$`],
      'Un quotient a le même signe qu\'un produit, mais le dénominateur ne doit pas s\'annuler.',
      `La valeur interdite est $x = ${r2}$ : le crochet y est toujours ouvert.`,
      `Le numérateur s'annule en $${r1}$ et le dénominateur en $${r2}$ (valeur interdite). Le quotient est ${lead > 0 ? 'positif' : 'négatif'} à l'extérieur de ces deux valeurs et ${lead > 0 ? 'négatif' : 'positif'} entre elles. ${large ? `On inclut $${r1}$ (le quotient y est nul) mais jamais $${r2}$.` : 'Inégalité stricte : aucune borne n\'est incluse.'} Donc $S = ${ans}$.`
    );
  },
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_x2N4lin() {
    const a = this.randNonZero(-7, 7);
    let c = this.randNonZero(-7, 7);
    while (c === a) c = this.randNonZero(-7, 7);
    const b = this.randInt(-12, 12);
    const d = this.randInt(-12, 12);
    if (b === d) return this._x2N4lin();
    return this.makeExact('2N4', 1, 'Équation du premier degré',
      'Résoudre $ax + b = cx + d$',
      `Résoudre dans $\\mathbb{R}$ l'équation $${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}$.`,
      this._xf(d - b, a - c),
      'Regroupe les termes en $x$ dans un membre et les constantes dans l\'autre.',
      a - c === 1 ? 'Après regroupement, le coefficient de $x$ vaut $1$ : il n\'y a pas de division à faire.' : `Tu dois obtenir une équation de la forme $${this.coefStr(a - c, 'x')} = ${d - b}$.`,
      `$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(a - c, 'x')} = ${d - b}`, `x = ${this.frac(d - b, a - c)}`)}$.`);
  },
_x2N4quo(tier) {
    const a = this.randNonZero(-5, 5);
    const b = this.randInt(-9, 9);
    const c = this.randInt(1, 4);
    const d = this.randNonZero(-9, 9);
    const k = this.randNonZero(-4, 4);
    if (a === k * c || a * d === b * c) return this._x2N4quo(tier);
    const xn = k * d - b;
    const xd = a - k * c;
    if (c * xn + d * xd === 0) return this._x2N4quo(tier);
    const num = this.poly([[a, 'x'], [b, '']]);
    const den = this.poly([[c, 'x'], [d, '']]);
    return this.makeExact('2N4', tier, 'Équation quotient',
      'Résoudre $\\frac{A(x)}{B(x)} = k$ en tenant compte de la valeur interdite',
      `Résoudre l'équation $\\dfrac{${num}}{${den}} = ${k}$.`,
      this._xf(xn, xd),
      `Valeur interdite : $${den} \\neq 0$, soit $x \\neq ${this.frac(-d, c)}$.`,
      `Pour $x \\neq ${this.frac(-d, c)}$, l'équation équivaut à $${num} = ${k}(${den})$.`,
      `Pour $x \\neq ${this.frac(-d, c)}$ : $${this._2N4_chain(`${num} = ${this.poly([[k * c, 'x'], [k * d, '']])}`, `${this.coefStr(xd, 'x')} = ${xn}`, `x = ${this.frac(xn, xd)}`)}$. Cette valeur n'est pas la valeur interdite : c'est l'unique solution.`);
  },
_x2N4ent() {
    const a = this.randNonZero(-6, 6);
    let c = this.randNonZero(-6, 6);
    while (c === a) c = this.randNonZero(-6, 6);
    const b = this.randInt(-15, 15);
    const d = this.randInt(-15, 15);
    const strict = Math.random() < 0.5;
    const sym = strict ? '>' : '\\ge';
    const ok = (x) => (strict ? a * x + b > c * x + d : a * x + b >= c * x + d);
    const k = a - c;
    const m = d - b;
    const wantMin = k > 0;
    let best = null;
    for (let x = -60; x <= 60; x++) if (ok(x)) { if (wantMin && best === null) best = x; if (!wantMin) best = x; }
    return this.makeExact('2N4', 2, 'Entier solution d\'une inéquation',
      'Résoudre une inéquation du premier degré et l\'exploiter',
      `Déterminer le ${wantMin ? 'plus petit' : 'plus grand'} nombre entier solution de l'inéquation $${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}$.`,
      String(best),
      'Résous d\'abord l\'inéquation : regroupe les $x$ dans un membre.',
      k === 1 ? 'Après regroupement, le coefficient de $x$ vaut $1$ : il n\'y a pas de division à faire.' : `On obtient $${this.coefStr(k, 'x')} ${sym} ${m}$ ; attention si tu divises par un nombre négatif.`,
      `$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(k, 'x')} ${sym} ${m}`, `x ${k > 0 ? sym : (strict ? '<' : '\\le')} ${this.frac(m, k)}`)}$${k < 0 ? ' (division par un négatif : le sens change)' : ''}. Le ${wantMin ? 'plus petit' : 'plus grand'} entier qui convient est $${best}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N4cnt() {
    let r1 = this.randInt(-7, 7);
    let r2 = this.randInt(-7, 7);
    while (Math.abs(r2 - r1) < 2) r2 = this.randInt(-7, 7);
    if (r1 > r2) [r1, r2] = [r2, r1];
    const a = this.randChoice([1, -1, 2, -2]);
    const c = this.randChoice([1, -1, 3]);
    const f = (x) => (a * x - a * r1) * (c * x - c * r2);
    const neg = a * c > 0;
    const large = Math.random() < 0.5;
    const sym = neg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
    const ok = (x) => (neg ? (large ? f(x) <= 0 : f(x) < 0) : (large ? f(x) >= 0 : f(x) > 0));
    let cnt = 0;
    for (let x = r1 - 2; x <= r2 + 2; x++) if (ok(x)) cnt++;
    const e = r1 === 0 ? `${this.poly([[a, 'x']])}${this._2nd_lin(c, -c * r2)}`
      : r2 === 0 ? `${this.poly([[c, 'x']])}${this._2nd_lin(a, -a * r1)}`
        : `${this._2nd_lin(a, -a * r1)}${this._2nd_lin(c, -c * r2)}`;
    return this.makeExact('2N4', 3, 'Entiers solutions d\'une inéquation produit',
      'Résoudre une inéquation produit à l\'aide d\'un tableau de signes',
      `Combien de nombres entiers sont solutions de l'inéquation $${e} ${sym} 0$ ?`,
      String(cnt),
      'Dresse le tableau de signes du produit.',
      `Les facteurs s'annulent en $${r1}$ et $${r2}$.`,
      `$${this.poly([[a, 'x'], [-a * r1, '']])}$ s'annule en $${r1}$ et est ${a > 0 ? 'positif' : 'négatif'} à sa droite ; $${this.poly([[c, 'x'], [-c * r2, '']])}$ s'annule en $${r2}$ et est ${c > 0 ? 'positif' : 'négatif'} à sa droite. Le produit est donc ${neg ? 'positif' : 'négatif'} à l'extérieur de $[${r1} ; ${r2}]$ et ${neg ? 'négatif' : 'positif'} entre $${r1}$ et $${r2}$. L'ensemble des solutions est $${this._2nd_iv(large, r1, r2, large)}$, qui contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N4mod() {
    const ctx = this.randChoice([['une salle de sport', 'séances'], ['un cinéma', 'places'], ['une piscine', 'entrées'], ['une médiathèque', 'locations']]);
    const q = this.randInt(7, 15);
    const p = q - this.randInt(2, 5);
    const F = this.randInt(15, 90);
    const n0 = Math.floor(F / (q - p)) + 1;
    return this.makeExact('2N4', 4, 'Modéliser par une inéquation',
      'Modéliser un problème par une inéquation du premier degré',
      `Pour ${ctx[0]}, deux tarifs sont proposés. Tarif A : abonnement de $${F}$ € puis $${p}$ € par ${ctx[1].slice(0, -1)}. Tarif B : $${q}$ € par ${ctx[1].slice(0, -1)}, sans abonnement. À partir de combien de ${ctx[1]} le tarif A est-il strictement plus avantageux ?`,
      String(n0),
      `Pour $n$ ${ctx[1]}, le tarif A coûte $${F} + ${p}n$ et le tarif B coûte $${q}n$.`,
      `Résous l'inéquation $${F} + ${p}n < ${q}n$ avec $n$ entier.`,
      `$${F} + ${p}n < ${q}n \\iff ${F} < ${q - p}n \\iff n > ${this.frac(F, q - p)}$${Number.isInteger(F / (q - p)) ? '' : ` $\\approx ${this.dec(F / (q - p), 2)}$`}. Le plus petit entier qui convient est $${n0}$ : à partir de $${n0}$ ${ctx[1]}, le tarif A est plus avantageux.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N4sq() {
    const r = this.randInt(1, 15);
    return this.makeExact('2N4', 1, 'Équation $x^2 = a$',
      'Résoudre une équation du type $x^2 = a$',
      `Résoudre dans $\\mathbb{R}$ l'équation $x^2 = ${r * r}$.`,
      `(${-r};${r})`,
      'Si $a > 0$, l\'équation $x^2 = a$ a deux solutions opposées.',
      `Cherche les nombres dont le carré vaut $${r * r}$.`,
      `$x^2 = ${r * r} \\iff x = -\\sqrt{${r * r}}$ ou $x = \\sqrt{${r * r}}$, soit $x = -${r}$ ou $x = ${r}$.`,
      { instruction: 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).' });
  },
_x2N4inv() {
    const a = this.randNonZero(-12, 12);
    const b = this.randNonZero(-9, 9);
    return this.makeExact('2N4', 1, 'Équation $\\frac{a}{x} = b$',
      'Résoudre une équation du type $\\frac{a}{x} = b$',
      `Résoudre dans $\\mathbb{R}^*$ l'équation $\\dfrac{${a}}{x} = ${b}$.`,
      this._xf(a, b),
      'Pour $x \\neq 0$, multiplie les deux membres par $x$.',
      `On obtient $${this.coefStr(b, 'x')} = ${a}$.`,
      `Pour $x \\neq 0$ : $\\dfrac{${a}}{x} = ${b} \\iff ${a} = ${this.coefStr(b, 'x')} \\iff x = ${this.frac(a, b)}$.`);
  },
_x2N4iso() {
    if (Math.random() < 0.5) {
      const a = this.randNonZero(-6, 6);
      const b = this.randNonZero(-6, 6);
      const c = this.randInt(-12, 12);
      const q = this.makeExact('2N4', 2, 'Isoler une variable',
        'Exprimer une variable en fonction d\'une autre dans $ax + by = c$',
        `On considère la relation $${this.poly([[a, 'x'], [b, 'y']])} = ${c}$. Exprimer $y$ en fonction de $x$.\n**Écrire $y$ en fonction de $x$ sous la forme $y = mx + p$.**`,
        this._xeq([-a, b], [c, b]),
        'Fais passer le terme en $x$ dans l\'autre membre.',
        b === 1 ? 'Le coefficient de $y$ vaut $1$ : il n\'y a pas de division à faire.' : `Divise ensuite les deux membres par $${b}$.`,
        `$${this._2N4_chain(`${this.poly([[a, 'x'], [b, 'y']])} = ${c}`, `${this.coefStr(b, 'y')} = ${this.poly([[-a, 'x'], [c, '']])}`, `y = ${this.poly([[this.frac(-a, b), 'x'], [this.frac(c, b), '']])}`)}$.`,
        { instruction: false });
      q.answerType = 'equationDroite';
      return q;
    }
    const f = this.randChoice([
      ['U = R \\times I', 'R', 'U', 'I', 'V', 'A', 'Ω'], ['d = v \\times t', 'v', 'd', 't', 'km', 'h', 'km/h'], ['P = U \\times I', 'I', 'P', 'U', 'W', 'V', 'A']]);
    const y = this.randChoice([2, 4, 5, 8, 10, 0.5, 2.5]);
    const res = this.randInt(2, 60);
    const x = res * y;
    return this.makeExact('2N4', 2, 'Isoler une variable dans une formule',
      'Exprimer une variable en fonction des autres et faire une application numérique',
      `On a la relation $${f[0]}$. Exprimer $${f[1]}$ en fonction de $${f[2]}$ et $${f[3]}$, puis calculer $${f[1]}$ (en ${f[6]}) pour $${f[2]} = ${this.dec(x)}$ ${f[4]} et $${f[3]} = ${this.dec(y)}$ ${f[5]}.`,
      String(res),
      `Divise les deux membres par $${f[3]}$ (non nul).`,
      `$${f[1]} = \\dfrac{${f[2]}}{${f[3]}}$.`,
      `$${f[1]} = \\dfrac{${f[2]}}{${f[3]}} = \\dfrac{${this.dec(x)}}{${this.dec(y)}} = ${res}$ ${f[6]}.`,
      { instruction: 'Saisir un nombre.' });
  },
_x2N4qcnt(tier) {
    let r1; let r2;
    do { r1 = this.randInt(-7, 7); r2 = this.randInt(-7, 7); } while (Math.abs(r2 - r1) < 2);
    const a = this.randChoice([1, -1, 2, -2]);
    const c = this.randChoice([1, -1, 3]);
    const neg = a * c > 0;
    const large = Math.random() < 0.5;
    const sym = neg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
    const N = this.poly([[a, 'x'], [-a * r1, '']]); const D = this.poly([[c, 'x'], [-c * r2, '']]);
    const q = (x) => (a * x - a * r1) / (c * x - c * r2);
    const ok = (x) => x !== r2 && (neg ? (large ? q(x) <= 0 : q(x) < 0) : (large ? q(x) >= 0 : q(x) > 0));
    let cnt = 0;
    for (let x = Math.min(r1, r2) - 2; x <= Math.max(r1, r2) + 2; x++) if (ok(x)) cnt++;
    const lo = Math.min(r1, r2); const hi = Math.max(r1, r2);
    const iv = `${lo === r1 && large ? '[' : ']'}${lo} ; ${hi}${hi === r1 && large ? ']' : '['}`;
    return this.makeExact('2N4', tier, 'Entiers solutions d\'une inéquation quotient',
      'Résoudre une inéquation quotient à l\'aide d\'un tableau de signes, en tenant compte de la valeur interdite',
      `Combien de nombres entiers sont solutions de l'inéquation $\\dfrac{${N}}{${D}} ${sym} 0$ ?`,
      String(cnt),
      'Cherche la valeur interdite, puis dresse le tableau de signes du quotient : il a le même signe que le produit du numérateur par le dénominateur.',
      `Le numérateur s'annule en $${r1}$ ; le dénominateur s'annule en $${r2}$, qui est une valeur interdite.`,
      `Le numérateur $${N}$ s'annule en $${r1}$ et est ${a > 0 ? 'positif' : 'négatif'} à sa droite ; le dénominateur $${D}$ s'annule en $${r2}$ et est ${c > 0 ? 'positif' : 'négatif'} à sa droite. Le quotient est donc ${neg ? 'positif' : 'négatif'} à l'extérieur des valeurs $${lo}$ et $${hi}$, et ${neg ? 'négatif' : 'positif'} entre elles. ${large ? `Il s'annule en $${r1}$, qui est solution, mais $${r2}$ est exclu car c'est une valeur interdite.` : `Les valeurs $${r1}$ et $${r2}$ sont exclues (le quotient y est nul ou n'existe pas).`} L'ensemble des solutions est $${iv}$, qui contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N4': { 1: ['_x2N4lin', '_x2N4sq', '_x2N4inv'], 2: ['_x2N4quo', '_x2N4ent', '_x2N4iso'], 3: ['_x2N4cnt', '_x2N4quo'], 4: ['_x2N4mod', '_x2N4qcnt'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N4() {
      const k = rnd(2, 6), x0 = rnd(-6, 6, [0]), b = rnd(1, 9), d = b - k * x0;
      if (Math.random() < 0.6 && d !== 0) {
        return {
          type: 'equivalence', sujet: 'diviser une inéquation', intro: `${nom()} résout l'inéquation $-${k}x + ${b} \\leqslant ${d}$.`, fausse: 3, v: { xs: essais(x0) },
          lignes: [`$-${k}x + ${b} \\leqslant ${d}$`, `$-${k}x \\leqslant ${d - b}$`, `$x \\leqslant ${x0}$`],
          pourquoi: `On a divisé par $-${k}$, un nombre **négatif** : l'ordre s'inverse.`,
          correction: `$x \\geqslant ${x0}$ : l'ensemble des solutions est $[${x0} ; +\\infty[$.`,
          indice: 'Choisis un nombre qui vérifie la dernière ligne et teste-le dans la première.', indice2: 'Dans quel cas change-t-on le sens d\'une inégalité ?'
        };
      }
      const m = rnd(2, 9), c = rnd(1, 9);
      return {
        type: 'equivalence', sujet: 'perdre une solution', intro: `${nom()} résout l'équation $x^2 + ${c} = ${m}x + ${c}$.`, fausse: 3, v: { xs: essais(0, m) },
        lignes: [`$x^2 + ${c} = ${m}x + ${c}$`, `$x^2 = ${m}x$`, `$x = ${m}$`],
        pourquoi: 'On a divisé par $x$, qui peut être **nul** : la solution $0$ a disparu.',
        correction: `$x^2 - ${m}x = 0$ équivaut à $x(x - ${m}) = 0$ : les solutions sont $0$ et $${m}$.`,
        demande: 'Combien de solutions l\'équation a-t-elle ?', reponse: 2, cible: '2',
        indice: 'Teste $x = 0$ dans chaque ligne.', indice2: 'Pour résoudre $x^2 = kx$, rassemble tout dans un membre et factorise.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_2N4(tier) {
      if (tier > 3) return null;
      const x = rnd(1, 6), y = rnd(1, 6, [x]), a = rnd(2, 5), b = rnd(2, 5), c = rnd(2, 5, [a]);
      const s = a * x + b * y, t = c * x - b * y;
      return comparer({
        sujet: `On cherche le couple $(x ; y)$ tel que $${a}x + ${b}y = ${s}$ et $${c}x - ${b}y = ${t}$.`,
        lea: `Elle isole $y$ dans la première équation, le remplace dans la seconde, puis résout. Elle trouve $x = ${x}$ et $y = ${y}$.`,
        tom: `Il ajoute les deux équations membre à membre : $${a + c}x = \\square$. Il trouve $x = ${x}$, puis $y = ${y}$.`,
        answer: String(s + t), indice1: `Que deviennent $${b}y$ et $-${b}y$ quand on ajoute les deux équations ?`, indice2: `Ajoute les seconds membres : $${s} ${sg(t)}$.`,
        solution: `Les termes en $y$ s'annulent : $(${a}x + ${b}y) + (${c}x - ${b}y) = ${a + c}x$. Le second membre est $${s} ${sg(t)} = ${s + t}$. En divisant par $${a + c}$, on trouve bien $${x}$ pour la première inconnue.`,
        choix: 'Les coefficients de $y$ sont opposés : la combinaison est immédiate et sans fraction. La substitution est préférable quand une inconnue a pour coefficient $1$ ou $-1$.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N4"] = "73cef3";
