// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_PROG(tier) {
    const more = this._L23_more('L3PROG', tier);
    if (more) return more;
    const C = 'L3-PROG';
    const pt = (x, y) => `(${x} ; ${y})`;
    if (tier === 1) {
      const c = this.randInt(4, 10);
      const a1 = this.randInt(1, 3);
      const a2 = this.randInt(1, 3);
      const d = this.randInt(6, 18);
      const adm = (x, y) => x >= 0 && y >= 0 && x + y <= c && a1 * x + a2 * y <= d;
      const good = [];
      const bad = [];
      for (let x = -1; x <= 10; x++) for (let y = -1; y <= 10; y++) (adm(x, y) ? good : bad).push([x, y]);
      const g = this.randChoice(good.filter(([x, y]) => x + y >= 2) .length ? good.filter(([x, y]) => x + y >= 2) : good);
      const near = bad.filter(([x, y]) => x + y <= c + 2 && a1 * x + a2 * y <= d + 4);
      const bs = this.pickDistinct(near.length >= 3 ? near : bad, 3);
      return this.makeMcq(C, 1, 'Point admissible d\'un programme linéaire',
        'Vérifier les contraintes d\'un problème d\'optimisation linéaire',
        `On considère les contraintes $x + y \\le ${c}$, $${this.poly([[a1, 'x'], [a2, 'y']])} \\le ${d}$, $x \\geq 0$, $y \\geq 0$. Lequel des points suivants est admissible ?`,
        `$${pt(...g)}$`,
        bs.map((p) => `$${pt(...p)}$`),
        'Un point est admissible s\'il vérifie toutes les contraintes, y compris la positivité.',
        'Teste chaque contrainte une par une.',
        `Pour $${pt(...g)}$ : $${g[0] + g[1]} \\le ${c}$ et $${a1 * g[0] + a2 * g[1]} \\le ${d}$, avec des coordonnées positives : il est admissible. Chacun des autres points viole au moins une contrainte.`);
    }
    if (tier === 2) {
      const a = this.randInt(2, 8);
      const b = this.randInt(2, 8);
      const c = this.randInt(Math.max(a, b) + 1, a + b - 1);
      const p = this.randInt(1, 9);
      const q = this.randInt(1, 9);
      const V = [[0, 0], [a, 0], [a, c - a], [c - b, b], [0, b]];
      const vals = V.map(([x, y]) => p * x + q * y);
      const opt = Math.max(...vals);
      return this.makeMcq(C, 2, 'Résolution géométrique d\'un programme linéaire',
        'Évaluer la fonction objectif aux sommets du polyèdre admissible',
        `Résoudre le programme : maximiser $z = ${this.poly([[p, 'x'], [q, 'y']])}$ sous les contraintes $x \\le ${a}$, $y \\le ${b}$, $x + y \\le ${c}$, $x \\geq 0$, $y \\geq 0$. Quelle est la valeur optimale $z^*$ ?`,
        `$z^* = ${opt}$`,
        [...new Set([...vals, p * a + q * b, opt + 1])].filter((v) => v !== opt).map((v) => `$z^* = ${v}$`),
        'L\'optimum d\'un programme linéaire borné est atteint en un sommet.',
        `Les sommets sont $${V.map((v) => pt(...v)).join('$, $')}$.`,
        `Valeurs de $z$ aux sommets : ${V.map((v, i) => `$z${pt(...v)} = ${vals[i]}$`).join(', ')}. Le maximum est $z^* = ${opt}$.`);
    }
    if (tier === 3) {
      let A;
      do { A = [[this.randInt(1, 5), this.randInt(1, 5)], [this.randInt(1, 5), this.randInt(1, 5)]]; } while (A[0][1] === A[1][0]);
      const b = [this.randInt(4, 20), this.randInt(4, 20)];
      let c;
      do { c = [this.randInt(1, 9), this.randInt(1, 9)]; } while (c[0] === b[0] && c[1] === b[1]);
      const u = (x, y) => this.poly([[x, 'y_1'], [y, 'y_2']]);
      const dual = (obj, M, rel, rhs, kw) => `$\\${kw}\\ ${u(obj[0], obj[1])}$ sous $${u(M[0][0], M[0][1])} \\${rel} ${rhs[0]}$, $${u(M[1][0], M[1][1])} \\${rel} ${rhs[1]}$, $y_1, y_2 \\geq 0$`;
      const AT = [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
      return this.makeMcq(C, 3, 'Écriture du problème dual',
        'Construire le dual d\'un programme linéaire sous forme canonique',
        `Quel est le problème dual du programme : maximiser $${this.poly([[c[0], 'x_1'], [c[1], 'x_2']])}$ sous $${this.poly([[A[0][0], 'x_1'], [A[0][1], 'x_2']])} \\le ${b[0]}$, $${this.poly([[A[1][0], 'x_1'], [A[1][1], 'x_2']])} \\le ${b[1]}$, $x_1, x_2 \\geq 0$ ?`,
        dual(b, AT, 'geq', c, 'min'),
        [dual(b, A, 'geq', c, 'min'), dual(b, AT, 'leq', c, 'min'), dual(b, AT, 'geq', c, 'max'), dual(c, AT, 'geq', b, 'min')],
        'Le dual de $\\max\\ {}^tc\\,x$ sous $Ax \\le b$, $x \\geq 0$ est $\\min\\ {}^tb\\,y$ sous $\\,{}^tA\\,y \\geq c$, $y \\geq 0$.',
        'Chaque contrainte du primal donne une variable duale ; chaque variable primale donne une contrainte duale.',
        `Avec $A = ${this._L3pm(A)}$, $b = (${b[0]}, ${b[1]})$ et $c = (${c[0]}, ${c[1]})$, le dual est : minimiser $${u(b[0], b[1])}$ sous $\\,{}^tA\\,y \\geq c$, soit $${u(AT[0][0], AT[0][1])} \\geq ${c[0]}$ et $${u(AT[1][0], AT[1][1])} \\geq ${c[1]}$, avec $y \\geq 0$.`);
    }
    let A;
    do { A = [[this.randInt(1, 4), this.randInt(1, 4)], [this.randInt(1, 4), this.randInt(1, 4)]]; } while (A[0][0] * A[1][1] - A[0][1] * A[1][0] === 0);
    const xs = [this.randInt(1, 5), this.randInt(1, 5)];
    const us = [this.randInt(1, 4), this.randInt(1, 4)];
    const b = [A[0][0] * xs[0] + A[0][1] * xs[1], A[1][0] * xs[0] + A[1][1] * xs[1]];
    const c = [A[0][0] * us[0] + A[1][0] * us[1], A[0][1] * us[0] + A[1][1] * us[1]];
    const z = c[0] * xs[0] + c[1] * xs[1];
    const primal = `maximiser $${this.poly([[c[0], 'x_1'], [c[1], 'x_2']])}$ sous $${this.poly([[A[0][0], 'x_1'], [A[0][1], 'x_2']])} \\le ${b[0]}$, $${this.poly([[A[1][0], 'x_1'], [A[1][1], 'x_2']])} \\le ${b[1]}$, $x_1, x_2 \\geq 0$`;
    if (Math.random() < 0.5) {
      return this.makeMcq(C, 4, 'Dualité forte : valeur optimale',
        'Résoudre un programme linéaire et utiliser la dualité forte',
        `On considère le programme : ${primal}. Les deux contraintes sont saturées à l'optimum. Quelle est la valeur optimale commune du primal et de son dual ?`,
        `$${z}$`,
        [b[0] + b[1], c[0] * b[0] + c[1] * b[1] === z ? z + c[0] : c[0] * b[0] + c[1] * b[1], z + us[0], z - us[1], c[0] + c[1], z + 1, z - 1].map((v) => `$${v}$`),
        'Résous le système formé par les deux contraintes saturées.',
        'Par dualité forte, la valeur optimale du dual est égale à celle du primal.',
        `Les contraintes saturées donnent $x^* = (${xs[0]}, ${xs[1]})$, admissible, de valeur $${c[0]} \\times ${xs[0]} + ${c[1]} \\times ${xs[1]} = ${z}$. Le système dual $\\,{}^tA\\,y = c$ donne $y^* = (${us[0]}, ${us[1]}) \\geq 0$, admissible, de valeur $${b[0]} \\times ${us[0]} + ${b[1]} \\times ${us[1]} = ${z}$. Les deux valeurs coïncident : par dualité faible, les deux points sont optimaux et $z^* = ${z}$.`);
    }
    const i = this.randInt(0, 1);
    return this.makeMcq(C, 4, 'Écarts complémentaires : variable duale optimale',
      'Utiliser les conditions des écarts complémentaires',
      `On considère le programme : ${primal}. Sa solution optimale est $x^* = (${xs[0]}, ${xs[1]})$. À l'aide des écarts complémentaires, déterminer la valeur de la variable duale optimale $y_{${i + 1}}^*$ associée à la contrainte ${i + 1}.`,
      `$y_{${i + 1}}^* = ${us[i]}$`,
      [us[1 - i], us[i] + 1, Math.max(0, us[i] - 1) === us[i] ? us[i] + 2 : Math.max(0, us[i] - 1), xs[i], 0].map((v) => `$y_{${i + 1}}^* = ${v}$`),
      'Comme $x_1^* > 0$ et $x_2^* > 0$, les deux contraintes duales sont saturées.',
      'Résous le système $\\,{}^tA\\,y = c$.',
      `Puisque $x_1^*, x_2^* > 0$, les écarts complémentaires imposent $${this.poly([[A[0][0], 'y_1'], [A[1][0], 'y_2']])} = ${c[0]}$ et $${this.poly([[A[0][1], 'y_1'], [A[1][1], 'y_2']])} = ${c[1]}$, d'où $y^* = (${us[0]}, ${us[1]})$ ; on vérifie $y^* \\geq 0$ et $\\,{}^tb\\,y^* = ${z} = {}^tc\\,x^*$.`);
  },
_L3PROG_slack() {
    let a1, b1, a2, b2, c1, c2, x, y, s1, s2;
    do {
      a1 = this.randInt(1, 4); b1 = this.randInt(1, 4); a2 = this.randInt(1, 4); b2 = this.randInt(1, 4);
      c1 = this.randInt(8, 24); c2 = this.randInt(8, 24); x = this.randInt(0, 4); y = this.randInt(0, 4);
      s1 = c1 - a1 * x - b1 * y; s2 = c2 - a2 * x - b2 * y;
    } while (s1 < 0 || s2 < 0 || s1 === s2 || (x === 0 && y === 0));
    const l1 = this.poly([[a1, 'x'], [b1, 'y']]), l2 = this.poly([[a2, 'x'], [b2, 'y']]);
    return this.makeExact('L3-PROG', 1, 'Variables d\'écart en un point',
      'Mettre un programme linéaire sous forme standard',
      `Les contraintes $${l1} \\leq ${c1}$, $${l2} \\leq ${c2}$, $x, y \\geq 0$ sont mises sous forme standard avec des variables d'écart $s_1, s_2 \\geq 0$ : $${l1} + s_1 = ${c1}$ et $${l2} + s_2 = ${c2}$. Donner $(s_1 ; s_2)$ au point $(x ; y) = (${x} ; ${y})$.`,
      `(${s1};${s2})`,
      'Une variable d\'écart mesure ce qui manque pour saturer la contrainte : $s_i = c_i - (a_i x + b_i y)$.',
      `Pour la première contrainte : $s_1 = ${c1} - (${a1} \\times ${x} + ${b1} \\times ${y})$ ; fais de même pour $s_2$.`,
      `$s_1 = ${c1} - ${a1 * x + b1 * y} = ${s1}$ et $s_2 = ${c2} - ${a2 * x + b2 * y} = ${s2}$. Les deux écarts sont positifs ou nuls, donc le point est admissible${s1 === 0 || s2 === 0 ? ' (un écart nul signale une contrainte saturée)' : ''}. Réponse : $(${s1} ; ${s2})$.`,
      { instruction: 'Saisir le couple sous la forme (s1;s2), par exemple (3;0).' }
    );
  },
_L3PROG_gap() {
    let A, b, cc, x, y;
    for (;;) {
      A = [[this.randInt(1, 4), this.randInt(1, 4)], [this.randInt(1, 4), this.randInt(1, 4)]];
      b = [this.randInt(8, 20), this.randInt(8, 20)]; cc = [this.randInt(1, 5), this.randInt(1, 5)];
      x = [this.randInt(0, 4), this.randInt(0, 4)]; y = [this.randInt(0, 3), this.randInt(0, 3)];
      const okP = A.every((r, i) => r[0] * x[0] + r[1] * x[1] <= b[i]);
      const okD = [0, 1].every((j) => A[0][j] * y[0] + A[1][j] * y[1] >= cc[j]);
      if (okP && okD && (x[0] || x[1]) && (y[0] || y[1])) break;
    }
    const zx = cc[0] * x[0] + cc[1] * x[1], wy = b[0] * y[0] + b[1] * y[1];
    const L = (r) => this.poly([[r[0], 'x_1'], [r[1], 'x_2']]);
    return this.makeExact('L3-PROG', 3, 'Écart de dualité',
      'Encadrer la valeur optimale par dualité faible',
      `On considère le programme (P) : maximiser $${L(cc)}$ sous $${L(A[0])} \\leq ${b[0]}$, $${L(A[1])} \\leq ${b[1]}$, $x_1, x_2 \\geq 0$, de valeur optimale $z^*$. Le point $x = (${x[0]}, ${x[1]})$ est admissible pour (P) et $y = (${y[0]}, ${y[1]})$ est admissible pour le dual (minimiser $${this.poly([[b[0], 'y_1'], [b[1], 'y_2']])}$ sous $${this.poly([[A[0][0], 'y_1'], [A[1][0], 'y_2']])} \\geq ${cc[0]}$, $${this.poly([[A[0][1], 'y_1'], [A[1][1], 'y_2']])} \\geq ${cc[1]}$, $y \\geq 0$). On note $z(x)$ la valeur de l'objectif au point $x$. Quel majorant de $z^* - z(x)$ ce couple fournit-il ?`,
      String(wy - zx),
      'Dualité faible : pour $x$ admissible pour (P) et $y$ admissible pour le dual, $c^\\top x \\leq z^* \\leq b^\\top y$.',
      `Calcule la valeur du primal en $x$ : $${cc[0]} \\times ${x[0]} + ${cc[1]} \\times ${x[1]} = ${zx}$, puis la valeur du dual en $y$.`,
      `$c^\\top x = ${zx}$ et $b^\\top y = ${b[0]} \\times ${y[0]} + ${b[1]} \\times ${y[1]} = ${wy}$. Par dualité faible, $${zx} \\leq z^* \\leq ${wy}$, donc $z^* - ${zx} \\leq ${wy} - ${zx} = ${wy - zx}$.${wy === zx ? ' L\'écart est nul : $x$ et $y$ sont optimaux.' : ''}`
    );
  },
_L3PROG_fams(tier) {
    return { 1: [this._L3PROG_objVert, this._L3PROG_slack], 2: [this._L3PROG_vertex, this._L3PROG_pivot1], 3: [this._L3PROG_weak, this._L3PROG_gap], 4: [this._L3PROG_pivot2] }[tier];
  },
_L3PROG_simplexData(m) {
    for (let k = 0; k < 500; k++) {
      const c = [this.randInt(1, 7), this.randInt(1, 7)];
      if (c[0] === c[1]) continue;
      const e = c[0] > c[1] ? 0 : 1, o = 1 - e;
      const rows = [];
      for (let i = 0; i < m; i++) {
        const a = [this.randInt(0, 4), this.randInt(0, 4)];
        if (a[0] + a[1] === 0) { i--; continue; }
        rows.push({ a, b: this.randInt(4, 20) });
      }
      const pos = rows.map((r, i) => i).filter((i) => rows[i].a[e] > 0);
      if (pos.length < 2) continue;
      const ratios = pos.map((i) => rows[i].b / rows[i].a[e]);
      const rmin = Math.min(...ratios);
      if (ratios.filter((r) => Math.abs(r - rmin) < 1e-9).length !== 1) continue;
      if (new Set(ratios.map((r) => r.toFixed(6))).size !== ratios.length) continue;
      const iStar = pos[ratios.indexOf(rmin)];
      const iMax = pos[ratios.indexOf(Math.max(...ratios))];
      const piv = rows[iStar].a[e];
      const cbN = c[o] * piv - c[e] * rows[iStar].a[o];
      if (cbN === 0) continue;
      return { c, e, o, rows, iStar, iMax, piv, cbN, m };
    }
    return null;
  },
_L3PROG_simplexStatement(D) {
    const cons = D.rows.map((r) => `$${this.poly([[r.a[0], 'x_1'], [r.a[1], 'x_2']])} \\le ${r.b}$`).join(', ');
    return `On résout par le simplexe : $\\max\\, Z = ${this.poly([[D.c[0], 'x_1'], [D.c[1], 'x_2']])}$ sous ${cons}, $x_1, x_2 \\ge 0$, en partant de la base des variables d'écart $(${D.rows.map((r, i) => `s_${i + 1}`).join(', ')})$ et avec la règle de Dantzig.`;
  },
_L3PROG_pivot1() {
    const D = this._L3PROG_simplexData(this.randChoice([2, 3]));
    if (!D) return this._L3PROG_vertex();
    const xe = `x_${D.e + 1}`;
    const r = D.rows[D.iStar];
    const Z = this.frac(D.c[D.e] * r.b, D.piv);
    const rMax = D.rows[D.iMax];
    const T = (i, z) => `$s_${i + 1}$ sort et $Z = ${z}$`;
    const other = D.rows.map((_, i) => i).filter((i) => i !== D.iStar && i !== D.iMax);
    const dist = [
      T(D.iMax, this.frac(D.c[D.e] * rMax.b, rMax.a[D.e])),
      T(D.iStar, this.frac(r.b, D.piv)),
      T(D.iMax, Z),
      T(D.iStar, this.frac(D.c[D.e] * D.piv, r.b))
    ];
    if (other.length) dist.push(T(other[0], Z));
    if (r.a[D.o] > 0) dist.push(T(D.iStar, this.frac(D.c[D.o] * r.b, r.a[D.o])));
    const ratioTxt = D.rows.map((row, i) => (row.a[D.e] > 0 ? `ligne ${i + 1} : $\\frac{${row.b}}{${row.a[D.e]}}${this.frac(row.b, row.a[D.e]) !== `\\frac{${row.b}}{${row.a[D.e]}}` ? ` = ${this.frac(row.b, row.a[D.e])}` : ''}$` : `ligne ${i + 1} : coefficient nul, pas de contrainte`)).join(' ; ');
    return this.makeMcq('L3-PROG', 2, 'Simplexe : premier pivot',
      'Choisir la variable entrante et la variable sortante (test du ratio)',
      `${this._L3PROG_simplexStatement(D)} Au premier pivot, quelle variable sort de la base et quelle est la nouvelle valeur de $Z$ ?`,
      T(D.iStar, Z),
      dist,
      'Règle de Dantzig : la variable entrante a le plus grand coût réduit positif ; la variable sortante réalise le plus petit rapport $\\frac{b_i}{a_{ie}}$ parmi les $a_{ie} > 0$.',
      `Ici $${xe}$ entre (coût réduit $${D.c[D.e]}$) ; compare les rapports $\\frac{b_i}{a_{i${D.e + 1}}}$ des lignes où le coefficient de $${xe}$ est strictement positif.`,
      `$${xe}$ entre car $${D.c[D.e]} > ${D.c[D.o]}$. Test du ratio : ${ratioTxt}. Le minimum est atteint en ligne ${D.iStar + 1} : $s_${D.iStar + 1}$ sort et $${xe}$ prend la valeur $${this.frac(r.b, D.piv)}$, l'autre variable restant nulle. Donc $Z = ${D.c[D.e]} \\times ${this.paren(this.frac(r.b, D.piv))} = ${Z}$.`
    );
  },
_L3PROG_pivot2() {
    const want = Math.random() < 0.5;
    let D = null;
    for (let k = 0; k < 60; k++) { D = this._L3PROG_simplexData(3); if (D && (D.cbN > 0) === want) break; }
    if (!D) return this._L3PROG_weak();
    const term = (num, den, v) => { if (num === 0) return ''; const f = this.frac(Math.abs(num), den); return ` ${num < 0 ? '-' : '+'} ${f === '1' ? '' : f}${v}`; };
    const xe = `x_${D.e + 1}`, xo = `x_${D.o + 1}`;
    const r = D.rows[D.iStar];
    const cb = this.frac(D.cbN, D.piv);
    const Z = this.frac(D.c[D.e] * r.b, D.piv);
    const concl = (v, pos) => (pos ? `$\\bar{c}_{${xo}} = ${v}$ : la base n'est pas optimale, $${xo}$ entre au pivot suivant` : `$\\bar{c}_{${xo}} = ${v}$ : la solution courante est optimale, avec $Z^{\\ast} = ${Z}$`);
    const good = concl(cb, D.cbN * D.piv > 0);
    const wrongRow = D.rows[D.iMax];
    const cbWrong = this.frac(D.c[D.o] * wrongRow.a[D.e] - D.c[D.e] * wrongRow.a[D.o], wrongRow.a[D.e]);
    const cbPlus = this.frac(D.c[D.o] * D.piv + D.c[D.e] * r.a[D.o], D.piv);
    const dist = [
      concl(cb, D.cbN * D.piv <= 0),
      concl(String(D.c[D.o]), true),
      concl(cbPlus, true),
      concl(cbWrong, (D.c[D.o] * wrongRow.a[D.e] - D.c[D.e] * wrongRow.a[D.o]) > 0),
      concl(this.frac(-D.cbN, D.piv), D.cbN * D.piv < 0)
    ];
    return this.makeMcq('L3-PROG', 4, 'Simplexe : coût réduit après un pivot',
      'Mettre à jour les coûts réduits et appliquer le critère d\'optimalité',
      `${this._L3PROG_simplexStatement(D)} On effectue le premier pivot. Que vaut ensuite le coût réduit $\\bar{c}_{${xo}}$ de $${xo}$, et que conclure ?`,
      good,
      dist,
      `Fais le premier pivot ($${xe}$ entre, test du ratio), exprime $${xe}$ à l'aide de la ligne pivot, puis substitue dans $Z$ : le coefficient de $${xo}$ obtenu est son nouveau coût réduit.`,
      `Le test du ratio fait sortir $s_${D.iStar + 1}$ ; la ligne pivot donne $${xe} = ${this.frac(r.b, D.piv)}${r.a[D.o] ? ` - ${this.frac(r.a[D.o], D.piv) === '1' ? '' : this.frac(r.a[D.o], D.piv)}${xo}` : ''} - ${this.frac(1, D.piv) === '1' ? '' : this.frac(1, D.piv)}s_${D.iStar + 1}$.`,
      `$${xe}$ entre ($${D.c[D.e]} > ${D.c[D.o]}$) et $s_${D.iStar + 1}$ sort (plus petit rapport, $${this.frac(r.b, D.piv)}$). La ligne pivot donne $${xe} = ${this.frac(r.b, D.piv)}${r.a[D.o] ? ` - ${this.frac(r.a[D.o], D.piv) === '1' ? '' : this.frac(r.a[D.o], D.piv)}${xo}` : ''} - ${this.frac(1, D.piv) === '1' ? '' : this.frac(1, D.piv)}s_${D.iStar + 1}$, d'où $Z = ${Z}${term(D.cbN, D.piv, xo)}${term(-D.c[D.e], D.piv, `s_${D.iStar + 1}`)}$. Le coût réduit de $${xo}$ est $${D.c[D.o]} - ${D.c[D.e]} \\times ${this.paren(this.frac(r.a[D.o], D.piv))} = ${cb}$. ${D.cbN > 0 ? `Il est strictement positif : $${xo}$ entre au pivot suivant.` : `Tous les coûts réduits sont négatifs : la solution courante est optimale et $Z^{\\ast} = ${Z}$.`}`
    );
  },
_L3PROG_sys() {
    let a1, b1, a2, b2, x, y;
    do { a1 = this.randInt(1, 4); b1 = this.randInt(1, 4); a2 = this.randInt(1, 4); b2 = this.randInt(1, 4); x = this.randInt(1, 6); y = this.randInt(1, 6); } while (a1 * b2 - a2 * b1 === 0);
    return { a1, b1, a2, b2, x, y, c1: a1 * x + b1 * y, c2: a2 * x + b2 * y };
  },
_L3PROG_objVert() {
    const S = this._L3PROG_sys();
    const p = this.randInt(1, 6), q = this.randInt(1, 6);
    const z = p * S.x + q * S.y;
    return this._L23_mcq('L3-PROG', 1, 'Valeur de l\'objectif en un sommet',
      'Calculer un sommet du polyèdre admissible et y évaluer l\'objectif',
      `On maximise $z = ${this.poly([[p, 'x'], [q, 'y']])}$ sous les contraintes $${this.poly([[S.a1, 'x'], [S.b1, 'y']])} \\leq ${S.c1}$, $${this.poly([[S.a2, 'x'], [S.b2, 'y']])} \\leq ${S.c2}$, $x, y \\geq 0$. Calculer la valeur de $z$ au sommet où les deux premières contraintes sont saturées.`,
      `$z = ${z}$`,
      [p * S.y + q * S.x, S.c1 + S.c2, z + p, p * S.x].filter((v) => v !== z).map((v) => `$z = ${v}$`),
      'Un sommet où deux contraintes sont saturées est la solution du système formé par ces deux égalités.',
      'Résous le système $2 \\times 2$ puis évalue $z$.',
      `Le système $${this.poly([[S.a1, 'x'], [S.b1, 'y']])} = ${S.c1}$, $${this.poly([[S.a2, 'x'], [S.b2, 'y']])} = ${S.c2}$ donne $(x, y) = (${S.x}, ${S.y})$, d'où $z = ${p} \\times ${S.x} + ${q} \\times ${S.y} = ${z}$.`,
      String(z), 'Saisir la valeur de z, par exemple 17.'
    );
  },
_L3PROG_vertex() {
    const S = this._L3PROG_sys();
    const T = (u, v) => `$(x ; y) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L3-PROG', 2, 'Sommet du domaine admissible',
      'Déterminer un sommet comme intersection de deux contraintes saturées',
      `Le domaine admissible $\\{x, y \\geq 0, \\ ${this.poly([[S.a1, 'x'], [S.b1, 'y']])} \\leq ${S.c1}, \\ ${this.poly([[S.a2, 'x'], [S.b2, 'y']])} \\leq ${S.c2}\\}$ a un sommet où les deux dernières contraintes sont saturées. Donner ses coordonnées $(x ; y)$.`,
      T(S.x, S.y), [T(S.y, S.x), T(this.frac(S.c1, S.a1), 0), T(0, this.frac(S.c2, S.b2)), T(S.x + 1, S.y - 1)].filter((x) => x !== T(S.x, S.y)),
      'Saturer une contrainte, c\'est la remplacer par une égalité.',
      'Résous le système linéaire $2 \\times 2$ obtenu (combinaison ou Cramer).',
      `$\\det = ${S.a1 * S.b2 - S.a2 * S.b1} \\neq 0$ ; la résolution donne $(x ; y) = ${this._L23_tup([S.x, S.y])}$, qui vérifie bien $x, y \\geq 0$.`,
      `(${S.x};${S.y})`, 'Saisir (x;y).'
    );
  },
_L3PROG_weak() {
    const S = this._L3PROG_sys();
    const y1 = this.randInt(1, 4), y2 = this.randInt(1, 4);
    const p = S.a1 * y1 + S.a2 * y2 - this.randInt(0, 2), q = S.b1 * y1 + S.b2 * y2 - this.randInt(0, 2);
    const w = S.c1 * y1 + S.c2 * y2;
    return this.makeMcq('L3-PROG', 3, 'Dualité faible : majorant de l\'optimum',
      'Évaluer l\'objectif dual en un point dual admissible',
      `Primal : maximiser $${this.poly([[p, 'x_1'], [q, 'x_2']])}$ sous $${this.poly([[S.a1, 'x_1'], [S.b1, 'x_2']])} \\leq ${S.c1}$, $${this.poly([[S.a2, 'x_1'], [S.b2, 'x_2']])} \\leq ${S.c2}$, $x \\geq 0$. Le point $(y_1, y_2) = (${y1}, ${y2})$ est admissible pour le dual. Quel majorant de l'optimum primal fournit-il ?`,
      `$${w}$`,
      [p * y1 + q * y2, S.c1 + S.c2, w + S.c1, S.c1 * y2 + S.c2 * y1].filter((v) => v !== w).map((v) => `$${v}$`),
      'Dual : minimiser $\\,{}^tb\\,y$ sous $\\,{}^tA\\,y \\geq c$, $y \\geq 0$.',
      'Dualité faible : pour $x$ primal admissible et $y$ dual admissible, $\\,{}^tc\\,x \\leq {}^tb\\,y$.',
      `Vérification de l'admissibilité : $${S.a1} \\times ${y1} + ${S.a2} \\times ${y2} = ${S.a1 * y1 + S.a2 * y2} \\geq ${p}$ et $${S.b1} \\times ${y1} + ${S.b2} \\times ${y2} = ${S.b1 * y1 + S.b2 * y2} \\geq ${q}$. Le majorant est $\\,{}^tb\\,y = ${S.c1} \\times ${y1} + ${S.c2} \\times ${y2} = ${w}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-PROG"] = "ea8663";
