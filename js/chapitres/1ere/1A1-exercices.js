// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_lin(a, b, v = 'x') {
    return `(${this.poly([[a, v], [b, '']])})`;
  },
_XFAC: 'Écrire la forme factorisée.',
_XDEV: 'Écrire l\'expression développée et réduite.',
_XCANON: 'Écrire la forme canonique $a(x - \\alpha)^2 + \\beta$.',
_xcanon(a, al, be) {
    const lead = a === 1 ? '' : a === -1 ? '-' : String(a);
    const sq = al === 0 ? 'x^2' : `(x${al > 0 ? '-' : '+'}${Math.abs(al)})^2`;
    return `${lead}${sq}${be === 0 ? '' : be > 0 ? `+${be}` : be}`;
  },
_xdev(coeffs) {
    return this.polyX(coeffs).replace(/\s+/g, '');
  },
_xprod(k, facs) {
    const fs = [];
    for (const [a, b] of facs) {
      const g = (this.gcd(Math.abs(a), Math.abs(b)) || 1) * (a < 0 ? -1 : 1);
      k *= g;
      fs.push([a / g, b / g]);
    }
    const groups = [];
    for (const f of fs) {
      const gr = groups.find((x) => x.f[0] === f[0] && x.f[1] === f[1]);
      if (gr) gr.n++; else groups.push({ f, n: 1 });
    }
    groups.sort((u, v) => (u.f[1] === 0 ? 0 : 1) - (v.f[1] === 0 ? 0 : 1));
    const body = groups.map(({ f, n }) => {
      const base = f[1] === 0 && f[0] === 1 ? 'x' : `(${this.poly([[f[0], 'x'], [f[1], '']])})`;
      return n > 1 ? `${base}^${n}` : base;
    }).join('');
    const tex = `${k === 1 ? '' : k === -1 ? '-' : k}${body}`;
    return { tex, plain: tex.replace(/\s+/g, ''), k };
  },
_1re_set(items) {
    const seen = new Map();
    for (const [v, s] of items) {
      const key = Math.round(v * 1e9);
      if (!seen.has(key)) seen.set(key, [v, s]);
    }
    const arr = [...seen.values()].sort((x, y) => x[0] - y[0]);
    if (!arr.length) return '\\emptyset';
    return `\\{${arr.map((x) => x[1]).join(' ; ')}\\}`;
  },
_1re_canon(a, al, be) {
    const lead = a === 1 ? '' : a === -1 ? '-' : String(a);
    const sq = al === 0 ? 'x^2' : `(x ${this.formatSign(-al)})^2`;
    return `${lead}${sq}${be === 0 ? '' : ' ' + this.formatSign(be)}`;
  },
_1re_iv(lo, hi, loClosed, hiClosed) {
    const L = lo === null ? ']-\\infty' : (loClosed ? '[' : ']') + lo;
    const H = hi === null ? '+\\infty[' : hi + (hiClosed ? ']' : '[');
    return `${L} ; ${H}`;
  },
_x1A1fac() {
    const a = this.randChoice([1, -1, 2, -2, 3, -3]);
    const r1 = this.randInt(-7, 5);
    const r2 = r1 + this.randInt(1, 7);
    const B = -a * (r1 + r2);
    const C = a * r1 * r2;
    const D = B * B - 4 * a * C;
    const rD = Math.abs(a) * (r2 - r1);
    const q = this.makeExact('1A1', 2, 'Factoriser un trinôme',
      'Factoriser un trinôme à l\'aide de ses racines',
      `Factoriser $f(x) = ${this.polyX([a, -a * (r1 + r2), a * r1 * r2])}$ à l'aide de ses racines.\n**${this._XFAC}**`,
      this._xprod(a, [[1, -r1], [1, -r2]]).plain,
      'Calcule le discriminant pour trouver les racines du trinôme.',
      `Le coefficient $a$ est celui de $x^2$ ; les racines sont les solutions de $f(x) = 0$.`,
      `$\\Delta = ${this.paren(B)}^2 - 4 \\times ${this.paren(a)} \\times ${this.paren(C)} = ${D}${rD > 1 ? ` = ${rD}^2` : ''}$, donc $x_1 = ${r1}$ et $x_2 = ${r2}$. Ainsi $f(x) = a(x - x_1)(x - x_2) = ${this._xprod(a, [[1, -r1], [1, -r2]]).tex}$.`,
      { instruction: false });
    q.answerType = 'factorisation';
    return q;
  },
_x1A1det() {
    const r1 = this.randInt(-6, 3);
    const r2 = r1 + this.randInt(1, 6);
    let x0 = this.randInt(-4, 6);
    while (x0 === r1 || x0 === r2) x0 = this.randInt(-4, 6);
    const a = this.randNonZero(-3, 3);
    const y0 = a * (x0 - r1) * (x0 - r2);
    const q = this.makeExact('1A1', 3, 'Trinôme connaissant ses racines',
      'Déterminer une fonction polynôme du second degré s\'annulant en deux réels donnés',
      `La fonction polynôme du second degré $f$ s'annule en $${r1}$ et en $${r2}$, et $f(${x0}) = ${y0}$. Déterminer l'expression de $f(x)$.\n**${this._XDEV}**`,
      this._xdev([a, -a * (r1 + r2), a * r1 * r2]),
      `$f$ s'écrit $f(x) = a(x - x_1)(x - x_2)$ avec $x_1 = ${r1}$ et $x_2 = ${r2}$.`,
      `Utilise $f(${x0}) = ${y0}$ pour trouver $a$, puis développe.`,
      `$f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$ et $f(${x0}) = a \\times ${this.paren(x0 - r1)} \\times ${this.paren(x0 - r2)} = ${this.coefStr((x0 - r1) * (x0 - r2), 'a')} = ${y0}$, d'où $a = ${a}$. En développant : $f(x) = ${this.polyX([a, -a * (r1 + r2), a * r1 * r2])}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
      { instruction: false });
    q.answerType = 'developpement';
    return q;
  },
_x1A1evid() {
    const a = this.randChoice([1, 2, 3, -1, -2, 4]);
    const one = this.randChoice([1, -1]);
    let r = this.randNonZero(-9, 9);
    if (r === one) r = one * 3;
    const q = this.randChoice([1, 1, 2, 3]);
    const A = a * q; const B = -a * (q * one + r); const C = a * one * r;
    return this.makeExact('1A1', 4, 'Racine évidente',
      'Factoriser en repérant une racine évidente et le produit des racines',
      `On remarque que $${one}$ est une racine évidente de $f(x) = ${this.polyX([A, B, C])}$. Déterminer l'autre racine.`,
      this._xf(r, q),
      'Une racine étant connue, on obtient l\'autre grâce au produit des racines : $x_1 x_2 = \\frac{c}{a}$.',
      `Vérifie d'abord que $f(${one}) = 0$, puis utilise $x_1 x_2 = ${this.frac(C, A)}$.`,
      `$f(${one}) = ${this.poly([[A, ''], [B * one, ''], [C, '']])} = 0$. Le produit des racines vaut $\\frac{c}{a} = ${this.frac(C, A)}$, donc l'autre racine est $${this.frac(C, A)} \\div ${this.paren(one)} = ${this.frac(r, q)}$.`,
      { instruction: 'Saisir la valeur exacte (entier ou fraction).' });
  },
_x1A1sgn() {
    const a = this.randChoice([1, -1, 2, -2, 3, -3]);
    const r1 = this.randInt(-7, 4);
    const r2 = r1 + this.randInt(1, 7);
    const sym = a > 0 ? '<' : '>';
    return this.makeExact('1A1', 3, 'Signe d\'un trinôme sous forme factorisée',
      'Étudier le signe d\'une fonction polynôme du second degré donnée sous forme factorisée',
      `Soit $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. L'ensemble des solutions de $f(x) ${sym} 0$ est un intervalle $]m ; M[$ : saisir $(m ; M)$.`.replace(/\(x [+-] 0\)/g, 'x'),
      `(${r1};${r2})`,
      'Un trinôme est du signe de $a$ à l\'extérieur de ses racines et du signe contraire entre elles.',
      `Les racines se lisent sur la forme factorisée ; ici $a = ${a}$.`,
      `Les racines sont $${r1}$ et $${r2}$ et $a = ${a} ${a > 0 ? '> 0' : '< 0'}$ : $f(x)$ est ${a > 0 ? 'négatif' : 'positif'} strictement entre les racines. Donc $S = ]${r1} ; ${r2}[$.`,
      { instruction: 'Saisir (m ; M), par exemple (-2;5).' });
  },
_x1A1cp(tier) {
    if (tier === 3) {
      const k = this.randInt(2, 9);
      const reel = 'Soit $x$ un réel.';
      const tri = 'Soit $ax^2 + bx + c$ un trinôme ($a \\neq 0$), de discriminant $\\Delta$.';
      const { ctx, P, Q, nonQ, nonP } = this.randChoice([
        { ctx: reel, P: `$x > ${k}$`, Q: `$x^2 > ${k * k}$`, nonQ: `$x^2 \\le ${k * k}$`, nonP: `$x \\le ${k}$` },
        { ctx: reel, P: `$x < -${k}$`, Q: `$x^2 > ${k * k}$`, nonQ: `$x^2 \\le ${k * k}$`, nonP: `$x \\ge -${k}$` },
        { ctx: reel, P: `$x = ${k}$`, Q: `$x^2 = ${k * k}$`, nonQ: `$x^2 \\neq ${k * k}$`, nonP: `$x \\neq ${k}$` },
        { ctx: tri, P: '$\\Delta < 0$', Q: 'le trinôme ne s\'annule jamais', nonQ: 'le trinôme s\'annule au moins une fois', nonP: '$\\Delta \\ge 0$' },
        { ctx: tri, P: '$\\Delta > 0$', Q: 'le trinôme change de signe sur $\\mathbb{R}$', nonQ: 'le trinôme ne change pas de signe sur $\\mathbb{R}$', nonP: '$\\Delta \\le 0$' },
        { ctx: tri, P: '$a$ et $c$ sont de signes contraires', Q: 'le trinôme admet deux racines réelles distinctes', nonQ: 'le trinôme n\'admet pas deux racines réelles distinctes', nonP: '$a$ et $c$ ne sont pas de signes contraires' }
      ]);
      return this._xa('keep', '1A1', 3, 'Contraposée d\'une implication',
        'Formuler la contraposée d\'une implication',
        `${ctx} Quelle est la contraposée de l'implication « si ${P}, alors ${Q} » ?`,
        `Si ${nonQ}, alors ${nonP}.`,
        [`Si ${Q}, alors ${P}.`, `Si ${nonP}, alors ${nonQ}.`, `Si ${P}, alors ${nonQ}.`, `Si ${nonQ}, alors ${P}.`],
        'La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ».',
        `Commence par écrire la négation de « ${Q} ».`,
        `La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ». Ici, la négation de « ${Q} » est « ${nonQ} » et celle de « ${P} » est « ${nonP} » : on obtient « si ${nonQ}, alors ${nonP} ». Elle est équivalente à l'implication de départ ; ce n'est pas garanti pour la réciproque « si ${Q}, alors ${P} », qui est un autre énoncé.`);
    }
    const neg = this.randInt(0, 2) > 0;
    const b = this.randNonZero(-9, 9);
    const c = neg ? -this.randInt(1, 12) : this.randInt(1, 12);
    const D = b * b - 4 * c;
    const racine = '$T$ admet au moins une racine réelle.';
    const rien = 'Cette propriété ne permet pas de conclure.';
    return this._xa('keep', '1A1', 4, 'Raisonnement par contraposée',
      'Utiliser la contraposée d\'une implication sur un trinôme',
      `On admet la propriété suivante : pour tous réels $b$ et $c$, si le trinôme $x^2 + bx + c$ n'a pas de racine réelle, alors $c > 0$.\nSoit $T(x) = ${this.polyX([1, b, c])}$. **Sans calculer $\\Delta$, que permet de conclure cette propriété sur $T$ ?**`,
      neg ? racine : rien,
      [neg ? rien : racine, '$T$ n\'admet aucune racine réelle.', '$T$ admet une racine double.', '$T$ admet deux racines réelles opposées.'],
      'Une implication et sa contraposée sont équivalentes ; la réciproque, elle, peut être fausse.',
      `Écris la contraposée de la propriété, puis regarde si $c = ${c}$ vérifie son hypothèse.`,
      neg
        ? `La contraposée de la propriété est : si $c \\le 0$, alors le trinôme $x^2 + bx + c$ a au moins une racine réelle. Ici $c = ${c} \\le 0$, donc $T$ admet au moins une racine réelle. Vérification : $\\Delta = ${D} > 0$.`
        : `La contraposée de la propriété est : si $c \\le 0$, alors le trinôme a au moins une racine réelle. Ici $c = ${c} > 0$ : elle ne s'applique pas. Conclure que $T$ n'a pas de racine reviendrait à utiliser la réciproque, qui est fausse (par exemple, $x^2 + 3x + 1$ a deux racines réelles alors que $c = 1 > 0$). La propriété ne permet donc pas de conclure : seul le calcul de $\\Delta$ tranche, ici $\\Delta = ${D}$.`);
  },
_x1A1sp() {
    const r1 = this.randInt(-9, 8);
    const r2 = r1 + this.randInt(1, 9);
    if (r1 === 0 || r2 === 0) return this._x1A1sp();
    const S = r1 + r2; const P = r1 * r2;
    return this.makeExact('1A1', 4, 'Deux nombres de somme et produit donnés',
      'Déterminer deux nombres connaissant leur somme et leur produit',
      `Déterminer les deux réels dont la somme vaut $${S}$ et le produit vaut $${P}$.`,
      `(${r1};${r2})`,
      'Ces deux nombres sont les racines du trinôme $x^2 - sx + p$.',
      `Résous $${this.polyX([1, -S, P])} = 0$.`,
      `Ce sont les racines de $${this.polyX([1, -S, P])}$ : $\\Delta = ${S * S - 4 * P}${r2 - r1 > 1 ? ` = ${r2 - r1}^2` : ''}$, d'où $x_1 = ${r1}$ et $x_2 = ${r2}$. Vérification : $${r1} + ${this.paren(r2)} = ${S}$ et $${r1} \\times ${this.paren(r2)} = ${P}$.`,
      { instruction: 'Saisir les deux nombres dans l\'ordre croissant : (x1 ; x2).' });
  },
_xfa(p, q) {
    return q === 0 ? this.coefStr(p, 'x') : this._2nd_lin(p, q);
  },
_xroots(rs) {
    const v = rs.map(([n, d]) => [n / d, this._xf(n, d)]).sort((u, w) => u[0] - w[0]).filter((r, i, t) => i === 0 || Math.abs(r[0] - t[i - 1][0]) > 1e-12);
    return v.length === 1 ? v[0][1] : `(${v.map((r) => r[1]).join(';')})`;
  },
_x1A1rac() {
    const kind = this.randChoice([0, 0, 1, 1, 2]);
    const a = this.randChoice([1, 1, 2, 3, 5, -1, -2, -3]);
    const ka = a === 1 ? '' : a === -1 ? '-' : String(a);
    let facs;
    if (kind === 0) {
      const r1 = this.randInt(-9, 9);
      let r2 = this.randInt(-9, 9);
      while (r2 === r1) r2 = this.randInt(-9, 9);
      facs = [[1, -r1], [1, -r2]];
    } else if (kind === 1) {
      const p = this.randInt(2, 5);
      let q = this.randNonZero(-9, 9);
      while (this.gcd(p, Math.abs(q)) !== 1) q = this.randNonZero(-9, 9);
      facs = [[p, q], [1, -this.randInt(-6, 6)]];
    } else {
      facs = [[1, -this.randNonZero(-9, 9)]];
    }
    facs.sort((u, v) => (u[1] === 0 ? 0 : 1) - (v[1] === 0 ? 0 : 1));
    const expr = kind === 2 ? `${ka}${this._2nd_lin(1, facs[0][1])}^2` : `${ka}${facs.map(([p, q]) => this._xfa(p, q)).join('')}`;
    const roots = facs.map(([p, q]) => [-q, p]);
    const eqs = facs.map(([p, q]) => `${this.poly([[p, 'x'], [q, '']])} = 0`);
    const sols = facs.map(([p, q]) => `x = ${this.frac(-q, p)}`);
    return this.makeExact('1A1', 1, 'Racines lues sur la forme factorisée',
      'Lire les racines d\'un trinôme donné sous forme factorisée',
      `Soit $f$ la fonction polynôme du second degré définie sur $\\mathbb{R}$ par $f(x) = ${expr}$. Déterminer les racines de $f$.`,
      this._xroots(roots),
      'Les racines sont les solutions de $f(x) = 0$. Un produit est nul si et seulement si l\'un de ses facteurs est nul : inutile de développer ni de calculer $\\Delta$.',
      kind === 2 ? `$f(x) = 0 \\iff ${this.poly([[1, 'x'], [facs[0][1], '']])} = 0$, car un carré est nul si et seulement si le nombre élevé au carré est nul.` : `$f(x) = 0 \\iff ${eqs[0]}$ ou $${eqs[1]}$.`,
      kind === 2
        ? `$f(x) = 0 \\iff ${eqs[0]} \\iff ${sols[0]}$ : $f$ a une seule racine, $${this.frac(-facs[0][1], 1)}$ (racine double).`
        : `${a === 1 ? '' : a === -1 ? 'Le facteur $-1$ n\'est pas nul, donc ' : `Le coefficient $${a}$ n'est pas nul, donc `}$f(x) = 0 \\iff ${eqs[0]}$ ou $${eqs[1]}$, soit $${sols[0]}$ ou $${sols[1]}$. Les racines de $f$ sont $${this.frac(-facs[0][1], facs[0][0])}$ et $${this.frac(-facs[1][1], facs[1][0])}$.`,
      { instruction: 'Saisir les racines dans l\'ordre croissant, sous la forme (x1 ; x2), par exemple (-3;1/2). S\'il n\'y en a qu\'une, la saisir seule.' });
  },
_x1A1inc() {
    const kind = this.randInt(0, 2);
    const a = this.randChoice([1, 1, 2, 3, 4, -1, -2, -3]);
    const ka = a === 1 ? '' : a === -1 ? '-' : String(a);
    let eq; let ans; let h1; let h2; let sol;
    if (kind === 0) {
      const b = this.randNonZero(-9, 9);
      eq = `${this.polyX([a, b, 0])} = 0`;
      ans = this._xroots([[0, 1], [-b, a]]);
      h1 = 'Inutile de calculer $\\Delta$ : factorise le membre de gauche par $x$.';
      h2 = `$${this.polyX([a, b, 0])} = x${this._2nd_lin(a, b)}$.`;
      sol = `$${this.polyX([a, b, 0])} = 0 \\iff x${this._2nd_lin(a, b)} = 0 \\iff x = 0$ ou $${this.poly([[a, 'x'], [b, '']])} = 0$, soit $x = 0$ ou $x = ${this.frac(-b, a)}$.`;
    } else if (kind === 1) {
      const neg = Math.random() < 0.3;
      let k = 0; let c;
      if (neg) c = a * this.randInt(1, 20);
      else { k = this.randInt(1, 9); c = -a * k * k; }
      eq = `${this.polyX([a, 0, c])} = 0`;
      ans = neg ? 'aucune' : this._xroots([[-k, 1], [k, 1]]);
      h1 = 'Inutile de calculer $\\Delta$ : isole $x^2$.';
      h2 = `$${this.polyX([a, 0, c])} = 0 \\iff ${this.coefStr(a, 'x^2')} = ${-c}$.`;
      sol = `$${this._iffChain(`${this.polyX([a, 0, c])} = 0`, `${this.coefStr(a, 'x^2')} = ${-c}`, `x^2 = ${-c / a}`)}$. ${neg ? `Un carré est toujours positif ou nul : l'équation n'a aucune solution réelle.` : `Les solutions sont $x = -\\sqrt{${k * k}} = ${-k}$ et $x = \\sqrt{${k * k}} = ${k}$.`}`;
    } else {
      const al = this.randNonZero(-6, 6);
      const t = this.randInt(0, 4);
      const k = this.randInt(1, 6);
      const K = t === 0 ? 0 : t === 1 ? -a * this.randInt(1, 9) : a * k * k;
      const lin = this.poly([[1, 'x'], [-al, '']]);
      eq = `${ka}(${lin})^2 = ${K}`;
      ans = K === 0 ? String(al) : K / a < 0 ? 'aucune' : this._xroots([[al - k, 1], [al + k, 1]]);
      h1 = 'Inutile de développer : isole le carré $(' + lin + ')^2$.';
      h2 = a === 1 ? `Le carré $(${lin})^2$ vaut $${K}$.` : K === 0 ? `Comme $${a} \\neq 0$, $${eq} \\iff (${lin})^2 = 0$.` : `$(${lin})^2 = ${K} \\div ${this.paren(a)}$.`;
      sol = `$${this._iffChain(eq, `(${lin})^2 = ${K / a}`)}$. ${K === 0 ? `Un carré est nul si et seulement si le nombre est nul : $${lin} = 0$, soit $x = ${al}$ (solution unique).` : K / a < 0 ? 'Un carré est toujours positif ou nul : l\'équation n\'a aucune solution réelle.' : `Donc $${lin} = ${-k}$ ou $${lin} = ${k}$, soit $x = ${al - k}$ ou $x = ${al + k}$.`}`;
    }
    return this.makeExact('1A1', 2, 'Équation du second degré incomplète',
      'Résoudre une équation du second degré sans calculer le discriminant',
      `Résoudre dans $\\mathbb{R}$ l'équation $${eq}$.`,
      ans, h1, h2, sol,
      { instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2), par exemple (-3;1/2). Une seule solution : la saisir seule ; aucune : saisir « aucune ».' });
  },
_figParab(a, al, be, marks = [], line = null) {
    const f = (x) => a * (x - al) * (x - al) + be;
    const xmin = Math.min(-1, al - 4);
    const xmax = Math.max(1, al + 4);
    const ys = [0, be, ...marks.map((p) => p[1])];
    let ymin = Math.min(-1, ...ys.map((y) => y - 1));
    let ymax = Math.max(1, ...ys.map((y) => y + 1));
    if (a > 0) ymax = Math.max(ymax, be + Math.min(6, 4 * a));
    else ymin = Math.min(ymin, be - Math.min(6, -4 * a));
    const r = (v) => Math.round(v * 100) / 100;
    const label = `Parabole passant par les points (${al} ; ${be}), (${al - 1} ; ${f(al - 1)}) et (${al + 1} ; ${f(al + 1)})`
      + `${marks.length ? `. Points marqués : ${marks.map(([x, y, n]) => `${n ? n + ' ' : ''}(${x} ; ${y})`).join(', ')}` : ''}`
      + `${line ? `. Droite en pointillés passant par les points (0 ; ${line[1]}) et (1 ; ${line[0] + line[1]})` : ''}.`;
    return this._figPlane({ xmin, xmax, ymin, ymax, label }, (X, Y) => {
      const lim = a > 0 ? ymax : ymin;
      const h = Math.sqrt((lim - be) / a);
      const x1 = Math.max(xmin, al - h);
      const x2 = Math.min(xmax, al + h);
      const cx = (x1 + x2) / 2;
      const cy = f(x1) + 2 * a * (x1 - al) * (cx - x1);
      let s = `<path d="M ${r(X(x1))} ${r(Y(f(x1)))} Q ${r(X(cx))} ${r(Y(cy))} ${r(X(x2))} ${r(Y(f(x2)))}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
      if (line) {
        const [m, p] = line;
        let u1 = xmin;
        let u2 = xmax;
        if (m !== 0) {
          const ua = (ymin - p) / m;
          const ub = (ymax - p) / m;
          u1 = Math.max(xmin, Math.min(ua, ub));
          u2 = Math.min(xmax, Math.max(ua, ub));
        }
        s += `<line x1="${r(X(u1))}" y1="${r(Y(m * u1 + p))}" x2="${r(X(u2))}" y2="${r(Y(m * u2 + p))}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>`;
      }
      marks.forEach(([x, y, n]) => {
        s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.4" fill="${this._FIG_INK}"/>`;
        if (n) s += this._figT(X(x) + (x >= al ? 9 : -9), Y(y) + (a > 0 ? 16 : -8), n, { size: 13, weight: 700, anchor: x >= al ? 'start' : 'end' });
      });
      return s;
    });
  },
_parabPick(aList = [1, -1, 2, -2]) {
    const a = this.randChoice(aList);
    const al = this.randInt(-3, 3);
    const be = a > 0 ? this.randInt(-4, 2) : this.randInt(-2, 4);
    return { a, al, be };
  },
_parabRoots(withRoots = true) {
    if (!withRoots) {
      const a = this.randChoice([1, -1, 2, -2]);
      return { a, al: this.randInt(-3, 3), be: a > 0 ? this.randInt(1, 3) : -this.randInt(1, 3), roots: [] };
    }
    const [a, d] = this.randChoice([[1, 1], [-1, 1], [1, 2], [-1, 2], [2, 1], [-2, 1]]);
    const al = this.randInt(-2, 2);
    return { a, al, be: -a * d * d, roots: [al - d, al + d] };
  },
_x1A1gsom() {
    const { a, al, be } = this._parabPick();
    const ext = a > 0 ? 'minimum' : 'maximum';
    return this.makeExact('1A1', 1, 'Lire le sommet d\'une parabole',
      'Lire graphiquement le sommet d\'une parabole',
      `On a tracé ci-dessous la parabole représentant une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Lire graphiquement les coordonnées du sommet $S$ de la parabole.`,
      `(${al};${be})`,
      'Le sommet est le point où la parabole change de sens : c\'est le point le plus bas si elle est tournée vers le haut, le plus haut sinon.',
      `La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} : cherche son point le plus ${a > 0 ? 'bas' : 'haut'}, puis lis son abscisse et son ordonnée.`,
      `La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} ; son point le plus ${a > 0 ? 'bas' : 'haut'} est $S(${al} ; ${be})$. La fonction $f$ admet donc un ${ext} égal à $${be}$, atteint en $x = ${al}$.`,
      { instruction: 'Saisir les coordonnées du sommet sous la forme (x ; y).' });
  },
_x1A1grac() {
    const none = Math.random() < 0.2;
    const { a, al, be, roots } = this._parabRoots(!none);
    return this.makeExact('1A1', 1, 'Lire les racines sur une parabole',
      'Lire graphiquement les racines d\'un trinôme',
      `On a tracé ci-dessous la parabole représentant une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Lire graphiquement les racines de $f$.`,
      none ? 'aucune' : `(${roots[0]};${roots[1]})`,
      'Les racines de $f$ sont les solutions de $f(x) = 0$ : ce sont les abscisses des points où la parabole coupe l\'axe des abscisses.',
      'Repère les points d\'intersection de la parabole avec l\'axe des abscisses, s\'il y en a.',
      none
        ? `La parabole ne coupe pas l'axe des abscisses : elle est entièrement ${a > 0 ? 'au-dessus' : 'en dessous'} de cet axe. Le trinôme n'a donc aucune racine réelle (son discriminant est négatif).`
        : `La parabole coupe l'axe des abscisses en deux points, d'abscisses $${roots[0]}$ et $${roots[1]}$ : les racines de $f$ sont $${roots[0]}$ et $${roots[1]}$. On remarque qu'elles sont symétriques par rapport à l'abscisse du sommet, $${al}$.`,
      { instruction: 'Saisir les racines dans l\'ordre croissant, sous la forme (x1 ; x2). S\'il n\'y en a aucune, saisir « aucune ».' });
  },
_x1A1gcan() {
    const { a, al, be } = this._parabPick([1, -1, 2, -2, 3, -3]);
    const k = this.randChoice([-2, -1, 1, 2].filter((d) => Math.abs(a * d * d) <= 6));
    const xA = al + k;
    const yA = a * k * k + be;
    const q = this.makeExact('1A1', 2, 'Forme canonique lue sur une parabole',
      'Retrouver la forme canonique à partir de la courbe',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle a pour sommet $S$ et passe par le point $A$.\n${this._figParab(a, al, be, [[al, be, 'S'], [xA, yA, 'A']])}Déterminer la forme canonique de $f(x)$.\n**${this._XCANON}**`,
      this._xcanon(a, al, be),
      'La forme canonique s\'écrit $f(x) = a(x - \\alpha)^2 + \\beta$, où $S(\\alpha ; \\beta)$ est le sommet de la parabole.',
      `Le sommet donne $\\alpha$ et $\\beta$. Pour trouver $a$, écris que $A(${xA} ; ${yA})$ est sur la courbe : $f(${xA}) = ${yA}$.`,
      `On lit $S(${al} ; ${be})$, donc $f(x) = a${al === 0 ? 'x^2' : `(x ${this.formatSign(-al)})^2`} ${this.formatSign(be)}$. Le point $A(${xA} ; ${yA})$ est sur la parabole : $a \\times ${this.paren(k)}^2 ${this.formatSign(be)} = ${yA}$, soit $${this.coefStr(k * k, 'a')} = ${yA - be}$ et $a = ${a}$. Donc $f(x) = ${this._1re_canon(a, al, be)}$.`.replace(/ \+ 0\$/g, '$').replace(/ \+ 0 /g, ' '),
      { instruction: false });
    q.answerType = 'canonique';
    return q;
  },
_x1A1gfac() {
    const { a, al, be, roots } = this._parabRoots(true);
    const [r1, r2] = roots;
    const y0 = a * r1 * r2;
    const useY = Math.abs(y0) <= 5 && r1 !== 0 && r2 !== 0;
    const P = useY ? [0, y0, 'B'] : [al, be, 'S'];
    const q = this.makeExact('1A1', 2, 'Forme factorisée lue sur une parabole',
      'Retrouver la forme factorisée à partir de la courbe',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle coupe l'axe des abscisses en deux points et passe par le point $${P[2]}$.\n${this._figParab(a, al, be, [[r1, 0, ''], [r2, 0, ''], P])}Déterminer la forme factorisée de $f(x)$.\n**${this._XFAC}**`,
      this._xprod(a, [[1, -r1], [1, -r2]]).plain,
      'Si $f$ a deux racines $x_1$ et $x_2$, alors $f(x) = a(x - x_1)(x - x_2)$.',
      `Lis les racines sur l'axe des abscisses, puis utilise le point $${P[2]}(${P[0]} ; ${P[1]})$ pour trouver $a$.`,
      `Les racines sont $${r1}$ et $${r2}$, donc $f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. Le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la parabole : $a \\times ${this.paren(P[0] - r1)} \\times ${this.paren(P[0] - r2)} = ${P[1]}$, soit $${this.coefStr((P[0] - r1) * (P[0] - r2), 'a')} = ${P[1]}$ et $a = ${a}$. Donc $f(x) = ${this._xprod(a, [[1, -r1], [1, -r2]]).tex}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
      { instruction: false });
    q.answerType = 'factorisation';
    return q;
  },
_x1A1geq() {
    const { a, al, be } = this._parabPick([1, -1, 2, -2]);
    const good = this._1re_canon(a, al, be);
    const pool = [this._1re_canon(-a, al, be), this._1re_canon(a, -al, be), this._1re_canon(a, al, -be), this._1re_canon(a, -al, -be), this._1re_canon(2 * a, al, be), this._1re_canon(-a, -al, be)]
      .filter((e, i, t) => e !== good && t.indexOf(e) === i);
    return this._xa('keep', '1A1', 3, 'Associer une parabole à son équation',
      'Relier les coefficients de la forme canonique à l\'allure de la parabole',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Quelle est l'expression de $f(x)$ ?`,
      `$f(x) = ${good}$`,
      pool.slice(0, 3).map((e) => `$f(x) = ${e}$`),
      'Dans $f(x) = a(x - \\alpha)^2 + \\beta$ : le signe de $a$ donne le sens de la parabole et $S(\\alpha ; \\beta)$ est son sommet.',
      `Lis le sommet, puis regarde si la parabole est tournée vers le haut ($a > 0$) ou vers le bas ($a < 0$). Pour départager, calcule l'image de $${al + 1}$.`,
      `Le sommet est $S(${al} ; ${be})$ et la parabole est tournée vers ${a > 0 ? 'le haut, donc $a > 0$' : 'le bas, donc $a < 0$'}. De plus, en $x = ${al + 1}$, la courbe passe par $(${al + 1} ; ${a + be})$ : $a \\times 1^2 ${this.formatSign(be)} = ${a + be}$ donne $a = ${a}$. Donc $f(x) = ${good}$.`.replace(/ \+ 0 =/, ' ='));
  },
_x1A1gdel() {
    const kind = this.randChoice([0, 0, 1, 2]);
    let a; let al; let be;
    if (kind === 0) ({ a, al, be } = this._parabRoots(true));
    else if (kind === 2) ({ a, al, be } = this._parabRoots(false));
    else { a = this.randChoice([1, -1, 2, -2]); al = this.randInt(-3, 3); be = 0; }
    const opts = ['$\\Delta > 0$ : $f$ a deux racines distinctes', '$\\Delta = 0$ : $f$ a une racine double', '$\\Delta < 0$ : $f$ n\'a aucune racine réelle'];
    const n = ['deux points', 'un seul point (le sommet)', 'aucun point'][kind];
    return this._xa('keep', '1A1', 3, 'Signe du discriminant lu sur une parabole',
      'Relier le nombre de racines, le signe de $\\Delta$ et la position de la parabole',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f(x) = ax^2 + bx + c$, de discriminant $\\Delta$.\n${this._figParab(a, al, be)}Que peut-on dire de $\\Delta$ ?`,
      opts[kind], opts.filter((_, i) => i !== kind),
      'Le nombre de racines de $f$ est le nombre de points d\'intersection de la parabole avec l\'axe des abscisses.',
      'Deux racines : $\\Delta > 0$ ; une racine double : $\\Delta = 0$ ; aucune racine : $\\Delta < 0$.',
      `La parabole rencontre l'axe des abscisses en ${n}, donc ${opts[kind].replace(' :', ', et')}.`);
  },
_x1A1gine() {
    const { a, al, be, roots } = this._parabRoots(true);
    const [r1, r2] = roots;
    const [op, closed, wantPos] = this.randChoice([['>', false, true], ['<', false, false], ['\\ge', true, true], ['\\le', true, false]]);
    const outside = (a > 0) === wantPos;
    const ext = `$S = ${this._1re_iv(null, r1, false, closed)} \\cup ${this._1re_iv(r2, null, closed, false)}$`;
    const inn = `$S = ${this._1re_iv(r1, r2, closed, closed)}$`;
    const ans = outside ? ext : inn;
    const where = wantPos ? 'au-dessus de' : 'en dessous de';
    return this.makeMcq('1A1', 4, 'Inéquation résolue sur une parabole',
      'Résoudre graphiquement une inéquation du second degré',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Résoudre graphiquement l'inéquation $f(x) ${op} 0$.`,
      ans,
      [outside ? inn : ext, `$S = ${this._1re_iv(null, r1, false, !closed)} \\cup ${this._1re_iv(r2, null, !closed, false)}$`, `$S = ${this._1re_iv(r1, r2, !closed, !closed)}$`, `$S = ${this._1re_iv(al, null, closed, false)}$`].filter((o) => o !== ans),
      `Résoudre $f(x) ${op} 0$ revient à chercher les abscisses des points de la parabole situés ${where} l'axe des abscisses${closed ? ' ou sur cet axe' : ''}.`,
      `Lis les racines $${r1}$ et $${r2}$, puis regarde où la courbe est ${where} l'axe.`,
      `La parabole coupe l'axe des abscisses en $${r1}$ et $${r2}$. Elle est ${where} l'axe ${outside ? 'à l\'extérieur des racines' : 'entre les racines'}${closed ? ', et sur l\'axe aux racines, qui sont donc incluses' : ', les racines étant exclues (inégalité stricte)'}. Donc ${ans}.`);
  },
_x1A1gdro() {
    for (;;) {
      const { a, al, be } = this._parabPick([1, -1]);
      const u = this.randInt(al - 3, al + 1);
      const v = u + this.randInt(1, 3);
      const f = (x) => a * (x - al) * (x - al) + be;
      const m = (f(v) - f(u)) / (v - u);
      const p = f(u) - m * u;
      if (!Number.isInteger(m) || Math.abs(m) > 3 || Math.abs(p) > 6 || Math.abs(f(u)) > 6 || Math.abs(f(v)) > 6) continue;
      const q = this.makeExact('1A1', 4, 'Intersections d\'une parabole et d\'une droite',
        'Résoudre graphiquement $f(x) = g(x)$ avec une parabole et une droite',
        `On a tracé la parabole représentant une fonction polynôme du second degré $f$ (trait plein) et la droite représentant une fonction affine $g$ (pointillés).\n${this._figParab(a, al, be, [[u, f(u), ''], [v, f(v), '']], [m, p])}Résoudre graphiquement l'équation $f(x) = g(x)$.`,
        `(${u};${v})`,
        'Les solutions de $f(x) = g(x)$ sont les abscisses des points d\'intersection des deux courbes.',
        'Repère les points où la parabole et la droite se croisent, puis lis leurs abscisses.',
        `La parabole et la droite se coupent en $(${u} ; ${f(u)})$ et $(${v} ; ${f(v)})$. Les solutions de $f(x) = g(x)$ sont donc $${u}$ et $${v}$.`,
        { instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2).' });
      return q;
    }
  },
_1A1D(a, b, c, suffix = '') {
    const d = b * b - 4 * a * c;
    const m = -4 * a * c;
    if (b === 0) return `Comme $b = 0$, $\\Delta = -4ac = -4 \\times ${this.paren(a)} \\times ${this.paren(c)} = ${d}${suffix}$`;
    if (m === 0) return `Comme $c = 0$, $\\Delta = b^2 = ${this.paren(b)}^2 = ${d}${suffix}$`;
    return `$\\Delta = ${this.paren(b)}^2 - 4 \\times ${this.paren(a)} \\times ${this.paren(c)} = ${b * b} ${this.formatSign(m)} = ${d}${suffix}$`;
  },
gen_1A1(tier) {
    const xq = this._lyX('1A1', tier, [2, 1, 3, 3][tier - 1]);
    if (xq) return xq;
    const P = (a, b, c) => this.polyX([a, b, c]);
    if (tier === 1) {
      if (this.randInt(0, 1) === 0) {
        const a = this.randChoice([1, -1, 2, -2, 3, -3, 4, 5]);
        const b = this.randInt(-9, 9);
        const c = this.randNonZero(-9, 9);
        const d = b * b - 4 * a * c;
        return this.makeMcq('1A1', 1, 'Calcul du discriminant',
          "Calculer $\\Delta = b^2 - 4ac$",
          `Calculer le discriminant $\\Delta$ du trinôme $P(x) = ${P(a, b, c)}$.`,
          `$\\Delta = ${d}$`,
          [`$\\Delta = ${b * b + 4 * a * c}$`, `$\\Delta = ${-b * b - 4 * a * c}$`, `$\\Delta = ${b * b - 2 * a * c}$`, `$\\Delta = ${b - 4 * a * c}$`, `$\\Delta = ${4 * a * c - b * b}$`],
          "Identifie $a$, $b$ et $c$, puis applique $\\Delta = b^2 - 4ac$.",
          `Ici $a = ${a}$, $b = ${b}$ et $c = ${c}$. Attention aux signes !`,
          `${this._1A1D(a, b, c)}.`
        );
      }
      const cas = this.randInt(0, 2);
      let a; let b; let c;
      if (cas === 0) {
        do { a = this.randChoice([1, -1, 2, -2, 3]); b = this.randInt(-8, 8); c = this.randNonZero(-8, 8); } while (b * b - 4 * a * c <= 0);
      } else if (cas === 1) {
        a = this.randChoice([1, -1, 2, -2, 3, 4]);
        const r = this.randNonZero(-5, 5);
        b = -2 * a * r;
        c = a * r * r;
      } else {
        do { a = this.randChoice([1, -1, 2, -2, 3]); b = this.randInt(-6, 6); c = this.randNonZero(-9, 9); } while (b * b - 4 * a * c >= 0);
      }
      const d = b * b - 4 * a * c;
      const labels = ['Deux solutions réelles distinctes', 'Une seule solution réelle (racine double)', 'Aucune solution réelle', 'Une infinité de solutions réelles'];
      const ans = d > 0 ? labels[0] : d === 0 ? labels[1] : labels[2];
      return this._xa([String(d > 0 ? 2 : d === 0 ? 1 : 0), 'Saisir le nombre de solutions réelles (0, 1 ou 2).'], '1A1', 1, 'Nombre de solutions d\'une équation du second degré',
        "Utiliser le signe du discriminant",
        `Combien de solutions réelles l'équation $${P(a, b, c)} = 0$ admet-elle ?`,
        ans, labels.filter((l) => l !== ans),
        "Calcule le discriminant $\\Delta = b^2 - 4ac$ et étudie son signe.",
        `Ici $a = ${a}$, $b = ${b}$ et $c = ${c}$.`,
        `${this._1A1D(a, b, c)}. ${d > 0 ? 'Comme $\\Delta > 0$, l\'équation admet deux solutions réelles distinctes.' : d === 0 ? 'Comme $\\Delta = 0$, l\'équation admet une unique solution (racine double).' : 'Comme $\\Delta < 0$, l\'équation n\'admet aucune solution réelle.'}`
      );
    }
    if (tier === 2) {
      const cas = this.randChoice([0, 0, 0, 1, 2]);
      let A; let B; let C; let sol; let wrong; let expl;
      let exA = null;
      if (cas === 0) {
        const q = this.randChoice([1, 1, 2, 3]);
        const k = q === 1 ? this.randChoice([1, -1, 2, -2]) : this.randChoice([1, -1]);
        const r1 = this.randInt(-6, 6);
        let p;
        do { p = this.randInt(-9, 9); } while (p === r1 * q || (q > 1 && p % q === 0));
        A = k * q; B = -k * (p + q * r1); C = k * p * r1;
        const r2s = this.frac(p, q);
        exA = r1 < p / q ? `(${r1};${this._xf(p, q)})` : `(${this._xf(p, q)};${r1})`;
        sol = this.randChoice([0]) === 0 ? `$S = ${this._1re_set([[r1, String(r1)], [p / q, r2s]])}$` : '';
        wrong = [
          `$S = ${this._1re_set([[-r1, String(-r1)], [-p / q, this.frac(-p, q)]])}$`,
          `$S = ${this._1re_set([[r1, String(r1)]])}$`,
          `$S = ${this._1re_set([[p, String(p)], [r1, String(r1)]])}$`,
          '$S = \\emptyset$'
        ];
        const D = B * B - 4 * A * C;
        expl = `${this._1A1D(A, B, C, ' > 0')}, donc deux solutions : $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ avec $\\sqrt{\\Delta} = ${Math.round(Math.sqrt(D))}$, ce qui donne $x_1 = ${String(r1)}$ et $x_2 = ${r2s}$. Donc ${sol}.`;
      } else if (cas === 1) {
        const k = this.randChoice([1, -1, 2, -2, 3]);
        const r = this.randNonZero(-6, 6);
        A = k; B = -2 * k * r; C = k * r * r;
        sol = `$S = \\{${r}\\}$`;
        wrong = [`$S = \\{${-r}\\}$`, `$S = \\{${Math.min(r, -r)} ; ${Math.max(r, -r)}\\}$`, '$S = \\emptyset$', `$S = \\{${r} ; ${2 * r}\\}$`];
        expl = `${this._1A1D(A, B, C)} : l'équation admet une unique solution $x_0 = -\\frac{b}{2a} = ${r}$. Donc ${sol}.`;
      } else {
        const k = this.randChoice([1, -1, 2, -2]);
        const h = this.randInt(-4, 4);
        const m = k * this.randInt(1, 6);
        A = k; B = -2 * k * h; C = k * h * h + m;
        sol = '$S = \\emptyset$';
        wrong = [`$S = \\{${h}\\}$`, `$S = \\{${Math.min(h - 1, h + 1)} ; ${h + 1}\\}$`, `$S = \\{${-h - 2} ; ${-h + 2}\\}$`, '$S = \\mathbb{R}$'];
        const D = B * B - 4 * A * C;
        expl = `${this._1A1D(A, B, C, ' < 0')} : l'équation n'a aucune solution réelle, ${sol}.`;
      }
      return this._xa(exA ? [exA, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'] : null, '1A1', 2, 'Résolution d\'une équation du second degré',
        "Calculer $\\Delta$ puis les racines $\\frac{-b \\pm \\sqrt{\\Delta}}{2a}$",
        `Résoudre dans $\\mathbb{R}$ l'équation : $${P(A, B, C)} = 0$.`,
        sol, wrong,
        "Calcule d'abord le discriminant $\\Delta = b^2 - 4ac$.",
        "Si $\\Delta > 0$ : $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ ; si $\\Delta = 0$ : $x_0 = -\\frac{b}{2a}$ ; si $\\Delta < 0$ : pas de solution réelle.",
        expl
      );
    }
    if (tier === 3) {
      const a = this.randChoice([1, -1, 2, -2, 3, -3]);
      const al = this.randInt(-5, 5);
      let be = this.randInt(-9, 9);
      if (al === 0 && be === 0) be = 3;
      const b = -2 * a * al;
      const c = a * al * al + be;
      const fx = P(a, b, c);
      const fam = this.randChoice([0, 0, 1, 2, 2]);
      const inner = this.polyX([1, -2 * al, 0]);
      const sol = al === 0 ? `Il n'y a pas de terme en $x$ : $f(x) = ${this._1re_canon(a, al, be)}$ est déjà sous forme canonique, avec $\\alpha = 0$ et $\\beta = ${be}$.` : `${a === 1 ? 'On complète le carré' : `On met $${a}$ en facteur dans les termes en $x$ et on complète le carré`} : $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}\\left(${inner}\\right) ${this.formatSign(c)}$ et $${inner} = (x ${this.formatSign(-al)})^2 - ${al * al}$, donc $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${this.formatSign(-al)})^2 ${this.formatSign(-a * al * al)} ${this.formatSign(c)}${c === 0 ? '' : ` = ${this._1re_canon(a, al, be)}`}$ : $\\alpha = ${al}$ et $\\beta = ${be}$.`.replace(/\(x [+-] 0\)\^2 - 0/, 'x^2').replace(/\(x [+-] 0\)/g, 'x').replace(/ \+ 0(?![\d{,])/g, '').replace(/ - 0(?![\d{,])/g, '');
      if (fam === 0) {
        return this._xa([this._xcanon(a, al, be), this._XCANON, null, 'canonique'], '1A1', 3, 'Forme canonique d\'un trinôme',
          "Écrire un trinôme sous la forme $a(x - \\alpha)^2 + \\beta$",
          `Quelle est la forme canonique de $f(x) = ${fx}$ ?`,
          `$f(x) = ${this._1re_canon(a, al, be)}$`,
          [`$f(x) = ${this._1re_canon(a, -al, be)}$`, `$f(x) = ${this._1re_canon(a, al, -be)}$`, `$f(x) = ${this._1re_canon(a, -al, c)}$`, `$f(x) = ${this._1re_canon(a, al, be + a)}$`, `$f(x) = ${this._1re_canon(-a, al, be)}$`],
          "Mets $a$ en facteur dans les termes en $x$, puis complète le carré : $x^2 + kx = \\left(x + \\frac{k}{2}\\right)^2 - \\frac{k^2}{4}$.",
          `Ici $a = ${a}$ et $b = ${b}$.`,
          `${sol} Donc $f(x) = ${this._1re_canon(a, al, be)}$.`
        );
      }
      if (fam === 1) {
        return this.makeMcq('1A1', 3, 'Sommet d\'une parabole (pour aller plus loin)',
          "Déterminer le sommet $S(\\alpha ; \\beta)$ de la parabole",
          `*Pour aller plus loin.* Quelles sont les coordonnées du sommet $S$ de la parabole d'équation $y = ${fx}$ ?`,
          `$S(${al} ; ${be})$`,
          [`$S(${-al} ; ${be})$`, `$S(${al} ; ${c})$`, `$S(${be} ; ${al})$`, `$S(${-al} ; ${-be})$`, `$S(${al} ; ${-be})$`],
          "Écris $f(x)$ sous forme canonique : mets $a$ en facteur dans les termes en $x$, puis complète le carré pour obtenir $a(x - \\alpha)^2 + \\beta$. Le sommet de la parabole est alors $S(\\alpha ; \\beta)$.",
          al === 0
            ? "Ici, il n'y a pas de terme en $x$ : $f(x)$ s'écrit déjà sous la forme $a(x - \\alpha)^2 + \\beta$. Repère $\\alpha$ et $\\beta$."
            : `Ici, $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}\\left(${inner}\\right)${c === 0 ? '' : ' ' + this.formatSign(c)}$ : écris $${inner}$ sous la forme $(x - \\alpha)^2 - \\alpha^2$.`,
          `${sol} Le sommet est $S(${al} ; ${be})$.`
        );
      }
      const typ = a > 0 ? 'minimum' : 'maximum';
      const other = a > 0 ? 'maximum' : 'minimum';
      return this.makeMcq('1A1', 3, 'Extremum d\'une fonction polynôme du second degré',
        "Relier signe de $a$ et extremum",
        `Soit $f(x) = ${fx}$ définie sur $\\mathbb{R}$. Quelle affirmation est exacte ?`,
        `$f$ admet un ${typ} égal à $${be}$, atteint en $x = ${al}$`,
        [`$f$ admet un ${other} égal à $${be}$, atteint en $x = ${al}$`, `$f$ admet un ${typ} égal à $${al}$, atteint en $x = ${be}$`, `$f$ admet un ${typ} égal à $${c}$, atteint en $x = 0$`, `$f$ admet un ${typ} égal à $${be}$, atteint en $x = ${-al}$`],
        "Écris la forme canonique $a(x - \\alpha)^2 + \\beta$ : l'extremum vaut $\\beta$, atteint en $\\alpha$.",
        `Le coefficient $a = ${a}$ est ${a > 0 ? 'positif : $f$ est décroissante puis croissante' : 'négatif : $f$ est croissante puis décroissante'}.`,
        `${sol} Comme $a ${a > 0 ? '> 0' : '< 0'}$, $f$ admet un ${typ} égal à $${be}$, atteint en $x = ${al}$.`
      );
    }
    const fam = this.randInt(0, 2);
    if (fam === 0) {
      const a = this.randChoice([1, -1, 2, -2, 3]);
      const r1 = this.randInt(-6, 4);
      const r2 = r1 + this.randInt(1, 6);
      const ops = [['>', false, true], ['<', false, false], ['\\ge', true, true], ['\\le', true, false]];
      const [op, closed, wantPos] = this.randChoice(ops);
      const outside = (a > 0) === wantPos;
      const ext = `$S = ${this._1re_iv(null, r1, false, closed)} \\cup ${this._1re_iv(r2, null, closed, false)}$`;
      const inn = `$S = ${this._1re_iv(r1, r2, closed, closed)}$`;
      const extO = `$S = ${this._1re_iv(null, r1, false, !closed)} \\cup ${this._1re_iv(r2, null, !closed, false)}$`;
      const innO = `$S = ${this._1re_iv(r1, r2, !closed, !closed)}$`;
      const ans = outside ? ext : inn;
      const B = -a * (r1 + r2);
      const C = a * r1 * r2;
      return this.makeMcq('1A1', 4, 'Inéquation du second degré',
        "Résoudre une inéquation à l'aide du signe d'un trinôme",
        `Résoudre dans $\\mathbb{R}$ l'inéquation : $${P(a, B, C)} ${op} 0$.`,
        ans, [outside ? inn : ext, outside ? innO : extO, outside ? extO : innO, `$S = ${this._1re_iv(-r2, -r1, closed, closed)}$`],
        "Cherche les racines du trinôme, puis applique la règle : signe de $a$ à l'extérieur des racines.",
        `Les racines sont $${r1}$ et $${r2}$ ; ici $a = ${a}$.`,
        `$\\Delta = ${B * B - 4 * a * C} > 0$ et les racines sont $x_1 = ${r1}$, $x_2 = ${r2}$. Le trinôme est du signe de $a = ${a}$ à l'extérieur des racines et du signe contraire entre elles. On cherche où il est ${wantPos ? 'positif' : 'négatif'} (${closed ? 'au sens large, racines incluses' : 'strictement, racines exclues'}) : ${ans}.`
      );
    }
    if (fam === 1) {
      const a = this.randInt(1, 4);
      const t = this.randInt(1, 4);
      const c = a * t * t;
      const m = 2 * a * t;
      return this._xa([`(${-m};${m})`, 'Saisir les deux valeurs de $m$ dans l\'ordre croissant : (m1 ; m2).'], '1A1', 4, 'Trinôme à paramètre',
        "Traduire « une unique solution » par $\\Delta = 0$",
        `Pour quelles valeurs du réel $m$ l'équation $${this.coefStr(a, 'x^2')} + mx + ${c} = 0$ admet-elle une unique solution ?`,
        `$m = ${-m}$ ou $m = ${m}$`,
        [`$m = ${m}$ uniquement`, `$m = ${-2 * t}$ ou $m = ${2 * t}$`, `$m = ${-4 * a * c}$ ou $m = ${4 * a * c}$`, `$m = ${-t}$ ou $m = ${t}$`],
        "L'équation admet une unique solution si et seulement si $\\Delta = 0$.",
        `$\\Delta = m^2 - 4 \\times ${a} \\times ${c} = m^2 - ${4 * a * c}$.`,
        `$\\Delta = m^2 - ${4 * a * c} = 0 \\iff m^2 = ${m * m} \\iff m = ${-m}$ ou $m = ${m}$.`
      );
    }
    const r1 = this.randNonZero(-6, 6);
    let r2;
    do { r2 = this.randNonZero(-7, 7); } while (r2 === r1);
    const B = -(r1 + r2);
    const C = r1 * r2;
    return this.makeMcq('1A1', 4, 'Somme et produit des racines',
      "Utiliser le produit des racines $x_1 x_2 = \\frac{c}{a}$",
      `On sait que $${r1}$ est une racine du trinôme $P(x) = ${P(1, B, C)}$. Quelle est l'autre racine ?`,
      `$x_2 = ${r2}$`,
      [`$x_2 = ${-r2}$`, `$x_2 = ${-r1}$`, `$x_2 = ${C}$`, `$x_2 = ${r2 + 1}$`],
      "Pour un trinôme $x^2 + bx + c$ (coefficient dominant $1$) ayant deux racines, leur produit vaut $c$ et leur somme $-b$.",
      `Ici le produit des racines vaut $${C}$ et l'une d'elles est $${r1}$.`,
      `$x_1 x_2 = \\frac{c}{a} = ${C}$, donc $x_2 = ${C} \\div ${this.paren(r1)} = ${r2}$. Vérification : $x_1 + x_2 = ${r1 + r2} = -\\frac{b}{a}$.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A1': { 1: ['_x1A1rac', '_x1A1gsom', '_x1A1grac'], 2: ['_x1A1fac', '_x1A1inc', '_x1A1gcan', '_x1A1gfac'], 3: ['_x1A1det', '_x1A1sgn', '_x1A1cp', '_x1A1geq', '_x1A1gdel'], 4: ['_x1A1evid', '_x1A1sp', '_x1A1cp', '_x1A1gine', '_x1A1gdro'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A1() {
      const a = rnd(1, 4), b = rnd(-7, 7, [0]), c = rnd(1, 6);
      if (b * b === 4 * a * c) return this.erreur_1A1();
      return {
        type: 'relations', sujet: 'calculer un discriminant', intro: `${nom()} calcule le discriminant de $${poly(a, b, -c)}$.`, fausse: 2, v: { '\\Delta': b * b + 4 * a * c },
        lignes: [`$\\Delta = ${par(b)}^2 - 4 \\times ${a} \\times (-${c})$`, `$\\Delta = ${b * b} - ${4 * a * c}$`, `$\\Delta = ${b * b - 4 * a * c}$`],
        pourquoi: `$-4 \\times ${a} \\times (-${c}) = +${4 * a * c}$ : le produit de deux nombres négatifs est positif.`,
        correction: `$\\Delta = ${b * b} + ${4 * a * c} = ${b * b + 4 * a * c}$.`,
        demande: 'Combien vaut $\\Delta$ ?', reponse: b * b + 4 * a * c, cible: '\\Delta',
        indice: 'Compte les facteurs négatifs du second terme.', indice2: 'Quand $a$ et $c$ sont de signes contraires, quel est le signe de $\\Delta$ ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_1A1(tier) {
      if (tier > 3) return null;
      const u = tier === 1 ? 1 : pick([1, -1, 2]), v = rnd(2, 9, [u]) * (tier === 3 ? pick([1, -1]) : 1), S = u + v, P = u * v;
      if (S === 0) return this.methode_1A1(tier);
      const co = Math.abs(S) === 1 ? '' : Math.abs(S);
      return comparer({
        sujet: `On cherche les racines de $f(x) = x^2 ${S > 0 ? '-' : '+'} ${co}x ${sg(P)}$.`,
        lea: `Elle calcule le discriminant, $\\Delta = ${S * S - 4 * P}$, puis les deux racines avec les formules.`,
        tom: `Il remarque que $f(${u}) = 0$. Le produit des racines est égal à $${P}$, donc l'autre racine est $\\square$.`,
        answer: String(v), indice1: 'Quand un trinôme $ax^2 + bx + c$ a deux racines, leur produit est égal à $\\frac{c}{a}$.', indice2: `Quel nombre, multiplié par $${u}$, donne $${P}$ ?`,
        solution: `$${p(u)} \\times ${p(v)} = ${P}$, donc l'autre racine est $${v}$. On contrôle avec la somme des racines : $${u} ${sg(v)} = ${S}$, l'opposé du coefficient de $x$.`,
        choix: 'On teste d\'abord $1$, $-1$ et $2$ : si l\'un d\'eux est racine, le produit donne l\'autre sans discriminant. Sinon, le discriminant marche toujours, et il dit aussi s\'il n\'y a pas de racine.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A1"] = "52ebe8";
