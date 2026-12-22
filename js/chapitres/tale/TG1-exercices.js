// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TGSX_vec(v) {
    return `(${v.join(' ; ')})`;
  },
_TGSX_dot(u, v) {
    return u.reduce((s, x, i) => s + x * v[i], 0);
  },
_TGSX_cross(u, v) {
    return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  },
_TGSX_colin(u, v) {
    return this._TGSX_cross(u, v).every((x) => x === 0);
  },
_TGSX_randVec(min = -3, max = 3) {
    let v;
    do { v = [this.randInt(min, max), this.randInt(min, max), this.randInt(min, max)]; } while (v.every((x) => x === 0));
    return v;
  },
_TGSX_cases(P, u, v = 't') {
    return `\\begin{cases} x = ${this.poly([[P[0], ''], [u[0], v]])} \\\\ y = ${this.poly([[P[1], ''], [u[1], v]])} \\\\ z = ${this.poly([[P[2], ''], [u[2], v]])} \\end{cases}`;
  },
_TGSX_minus(v, x0) {
    return x0 === 0 ? v : `${v} - ${this.paren(x0)}`;
  },
gen_TG1(tier) {
    const xq = this._lyX('TG1', tier, [4, 3, 2, 2][tier - 1]); if (xq) return xq;
    const V = (v) => this._TGSX_vec(v);
    if (tier === 1) {
      const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
      let u;
      do { u = this._TGSX_randVec(-4, 4); } while (u.filter((x) => x !== 0).length < 2);
      const onLine = (P) => this._TGSX_colin([P[0] - A[0], P[1] - A[1], P[2] - A[2]], u);
      const fam = this.randInt(1, 4);
      if (fam === 1) {
        const ans = `$${this._TGSX_cases(A, u)}$`;
        const cands = [];
        if (!(this._TGSX_colin(A, u) && onLine(u))) cands.push(`$${this._TGSX_cases(u, A)}$`);
        const i = u.findIndex((x) => x !== 0);
        const u2 = [...u]; u2[i] = -u2[i];
        if (!this._TGSX_colin(u2, u)) cands.push(`$${this._TGSX_cases(A, u2)}$`);
        const P3 = [A[1], A[0], A[2]];
        if (!onLine(P3)) cands.push(`$${this._TGSX_cases(P3, u)}$`);
        const P4 = [-A[0], -A[1], -A[2]];
        if (!onLine(P4)) cands.push(`$${this._TGSX_cases(P4, u)}$`);
        const u5 = [u[1], u[0], u[2]];
        if (!this._TGSX_colin(u5, u)) cands.push(`$${this._TGSX_cases(A, u5)}$`);
        cands.push(`$${this.poly([[u[0], 'x'], [u[1], 'y'], [u[2], 'z']])} = 0$`);
        return this.makeMcq('TG1', 1, 'Représentation paramétrique d\'une droite de l\'espace',
          "Écrire une représentation paramétrique à partir d'un point et d'un vecteur directeur",
          `Dans un repère de l'espace, on considère la droite $D$ passant par $A${V(A)}$ et de vecteur directeur $\\vec{u}${V(u)}$. Laquelle de ces écritures est une représentation paramétrique de $D$ (avec $t \\in \\mathbb{R}$) ?`,
          ans, cands,
          "$M(x ; y ; z) \\in D$ si et seulement s'il existe un réel $t$ tel que $\\overrightarrow{AM} = t\\vec{u}$.",
          "Les termes constants sont les coordonnées de $A$, les coefficients de $t$ celles de $\\vec{u}$.",
          `$\\overrightarrow{AM} = t\\vec{u}$ donne $x - x_A = t x_u$, etc. D'où ${ans} avec $t \\in \\mathbb{R}$.`
        );
      }
      if (fam === 2) {
        const t0 = this.randChoice([-3, -2, -1, 2, 3]);
        const P = A.map((x, i) => x + t0 * u[i]);
        const cands = [
          V(A.map((x, i) => x - t0 * u[i])),
          V(u.map((x, i) => x + t0 * A[i])),
          V(A.map((x, i) => x + (t0 + 1) * u[i])),
          V(A.map((x, i) => t0 * x + u[i]))
        ].map((s) => `$M${s}$`);
        return this.makeMcq('TG1', 1, 'Point d\'une droite de paramètre donné',
          "Calculer les coordonnées d'un point à partir d'une représentation paramétrique",
          `La droite $D$ admet pour représentation paramétrique $${this._TGSX_cases(A, u)}$, $t \\in \\mathbb{R}$. Quelles sont les coordonnées du point $M$ de $D$ de paramètre $t = ${t0}$ ?`,
          `$M${V(P)}$`, cands,
          "Remplace $t$ par sa valeur dans chacune des trois équations.",
          `Calcule par exemple $y = ${this.poly([[A[1], ''], [u[1], 't']])}$ pour $t = ${t0}$.`,
          `Avec $t = ${t0}$ : ` + ['x', 'y', 'z'].map((c, i) => (u[i] === 0 ? `$${c} = ${P[i]}$` : `$${c} = ${(A[i] === 0 ? '' : A[i] + ' + ') + this.paren(u[i]) + ' \\times ' + this.paren(t0)} = ${P[i]}$`)).join(', ') + `. Donc $M${V(P)}$.`
        );
      }
      if (fam === 4) {
        const Mp = A.map((x, i) => x + u[i]);
        const c = ['x', 'y', 'z'];
        const j = u.findIndex((x) => x !== 0);
        const Ms = (P) => `$M'${V(P)}$`;
        const cands = [A.map((x, i) => x - u[i]), u.map((x, i) => x - A[i]), [A[0] + u[0], A[1] + u[1], A[2] - u[2]], [A[1] + u[0], A[0] + u[1], A[2] + u[2]], A.map((x, i) => x + 2 * u[i])]
          .filter((P) => P.some((x, i) => x !== Mp[i])).map(Ms);
        return this.makeMcq('TG1', 1, 'Image d\'un point par une translation de l\'espace',
          "Calculer les coordonnées de l'image d'un point par une translation",
          `Dans un repère de l'espace, on donne le point $M${V(A)}$ et le vecteur $\\vec{u}${V(u)}$. Quelles sont les coordonnées de l'image $M'$ de $M$ par la translation de vecteur $\\vec{u}$ ?`,
          Ms(Mp), cands,
          "$M'$ est défini par l'égalité $\\overrightarrow{MM'} = \\vec{u}$.",
          `Par exemple, $${c[j]}_{M'} = ${A[j]} + ${this.paren(u[j])}$ ; fais de même pour les autres coordonnées.`,
          `$\\overrightarrow{MM'} = \\vec{u}$ donne ${[0, 1, 2].map((i) => `$${c[i]}_{M'} = ${A[i]}${u[i] === 0 ? '' : ` + ${this.paren(u[i])} = ${Mp[i]}`}$`).join(', ')}. Donc $M'${V(Mp)}$.`
        );
      }
      const B = [this.randInt(-5, 5), this.randInt(-5, 5), this.randInt(-5, 5)];
      if (B.every((x, i) => x === A[i])) B[0] += 1;
      const AB = B.map((x, i) => x - A[i]);
      return this.makeMcq('TG1', 1, 'Coordonnées d\'un vecteur de l\'espace',
        "Calculer $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$",
        `Dans un repère de l'espace, on donne $A${V(A)}$ et $B${V(B)}$. Quelles sont les coordonnées du vecteur $\\overrightarrow{AB}$ ?`,
        `$\\overrightarrow{AB}${V(AB)}$`,
        [`$\\overrightarrow{AB}${V(AB.map((x) => -x))}$`, `$\\overrightarrow{AB}${V(A.map((x, i) => x + B[i]))}$`, `$\\overrightarrow{AB}${V([AB[0], AB[1], -AB[2]])}$`, `$\\overrightarrow{AB}${V([AB[1], AB[0], AB[2]])}$`],
        "On soustrait les coordonnées de l'origine $A$ à celles de l'extrémité $B$.",
        "$\\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$.",
        `$\\overrightarrow{AB}(${[0, 1, 2].map((i) => this._TGSX_minus(String(B[i]), A[i])).join(' ; ')})$, soit $\\overrightarrow{AB}${V(AB)}$.`
      );
    }
    if (tier === 2) {
      const r2 = Math.random();
      if (r2 < 0.34) {
        const [kn, kd] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 2], [-1, 2], [2, 1], [-1, 1], [3, 4]]);
        const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        let AB;
        do { AB = [this.randInt(-2, 2) * kd, this.randInt(-2, 2) * kd, this.randInt(-2, 2) * kd]; } while (AB.filter((x) => x !== 0).length < 2);
        const B = A.map((x, i) => x + AB[i]);
        const M = A.map((x, i) => x + kn * AB[i] / kd);
        const kt = kd === 1 ? (kn === 1 ? '' : kn === -1 ? '-' : String(kn)) : this.frac(kn, kd);
        const Ms = (P) => `$M${V(P)}$`;
        return this.makeMcq('TG1', 2, 'Point défini par une égalité vectorielle',
          'Traduire une égalité vectorielle en coordonnées',
          `Dans un repère de l'espace, on donne $A${V(A)}$ et $B${V(B)}$. Déterminer les coordonnées du point $M$ tel que $\\overrightarrow{AM} = ${kt}\\overrightarrow{AB}$.`,
          Ms(M),
          [B.map((x, i) => x + kn * AB[i] / kd), A.map((x, i) => kn * AB[i] / kd + 0 * x), A.map((x, i) => x - kn * AB[i] / kd), B.map((x, i) => x - kn * AB[i] / kd)]
            .filter((P) => P.some((x, i) => x !== M[i])).map(Ms),
          'Calcule d\'abord les coordonnées de $\\overrightarrow{AB}$.',
          `$\\overrightarrow{AM} = ${kt}\\overrightarrow{AB}$ s'écrit $x_M - x_A = ${kt === '-' ? '-' : kt + ' \\times '}(x_B - x_A)$, et de même pour $y$ et $z$.`,
          `$\\overrightarrow{AB}${V(AB)}$, donc $\\overrightarrow{AM}${V(AB.map((x) => kn * x / kd))}$ et $M = A + \\overrightarrow{AM}$ : $M${V(M)}$.`
        );
      }
      if (r2 < 0.67) {
        let u;
        do { u = this._TGSX_randVec(-4, 4); } while (u.some((x) => x === 0));
        const k = this.randChoice([-3, -2, 2, 3]);
        const pos = this.randInt(0, 2);
        const v = u.map((x) => k * x);
        const m = v[pos];
        const vs = v.map((x, i) => (i === pos ? 'm' : String(x)));
        return this.makeMcq('TG1', 2, 'Vecteurs colinéaires de l\'espace',
          "Déterminer un paramètre pour que deux vecteurs soient colinéaires",
          `On donne $\\vec{u}${V(u)}$ et $\\vec{v}(${vs.join(' ; ')})$. Pour quelle valeur du réel $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires ?`,
          `$m = ${m}$`,
          [`$m = ${u[pos]}$`, `$m = ${-m}$`, `$m = ${m + k}$`, `$m = ${k}$`],
          "Deux vecteurs sont colinéaires s'il existe un réel $k$ tel que $\\vec{v} = k\\vec{u}$.",
          "Détermine $k$ grâce aux coordonnées connues, puis déduis $m$.",
          `Les coordonnées connues donnent $k = ${k}$ (par exemple $${v[(pos + 1) % 3]} = ${k} \\times ${this.paren(u[(pos + 1) % 3])}$). Il faut donc $m = ${k} \\times ${this.paren(u[pos])} = ${m}$.`
        );
      }
      const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      let AB;
      do { AB = this._TGSX_randVec(-3, 3); } while (AB.filter((x) => x !== 0).length < 2);
      const B = A.map((x, i) => x + AB[i]);
      const aligned = this.randInt(0, 1) === 1;
      const k = this.randChoice([-2, -1, 2, 3]);
      let AC = AB.map((x) => k * x);
      if (!aligned) {
        const i = this.randInt(0, 2);
        AC = [...AC]; AC[i] += this.randChoice([-1, 1]);
        if (this._TGSX_colin(AC, AB)) AC[(i + 1) % 3] += 1;
      }
      const C = A.map((x, i) => x + AC[i]);
      const no = 'Non, les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires';
      const yes = (kk) => `Oui, car $\\overrightarrow{AC} = ${this.coefStr(kk, '\\overrightarrow{AB}')}$`;
      const ans = aligned ? yes(k) : no;
      const others = [-2, -1, 2, 3, -3].filter((x) => !aligned || x !== k).map(yes);
      if (aligned) others.unshift(no);
      return this.makeMcq('TG1', 2, 'Alignement de trois points de l\'espace',
        "Tester la colinéarité de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$",
        `On donne $A${V(A)}$, $B${V(B)}$ et $C${V(C)}$. Les points $A$, $B$ et $C$ sont-ils alignés ?`,
        ans, others.slice(0, 4),
        "Calcule les coordonnées de $\\overrightarrow{AB}$ et de $\\overrightarrow{AC}$.",
        "Cherche un réel $k$ tel que $\\overrightarrow{AC} = k\\overrightarrow{AB}$ pour les trois coordonnées à la fois.",
        `$\\overrightarrow{AB}${V(AB)}$ et $\\overrightarrow{AC}${V(AC)}$. ` + (aligned
          ? `On constate que $\\overrightarrow{AC} = ${this.coefStr(k, '\\overrightarrow{AB}')}$ : les vecteurs sont colinéaires et les points $A$, $B$, $C$ sont alignés.`
          : 'Aucun réel $k$ ne vérifie $\\overrightarrow{AC} = k\\overrightarrow{AB}$ pour les trois coordonnées : les points ne sont pas alignés.')
      );
    }
    if (tier === 3) {
      if (Math.random() < 0.45) {
        const i = this.randInt(0, 2);
        const names = ['(yOz)', '(xOz)', '(xOy)']; const vn = ['x', 'y', 'z'];
        let u;
        do { u = this._TGSX_randVec(-3, 3); } while (u[i] === 0 || u.filter((x) => x !== 0).length < 2);
        const t0 = this.randNonZero(-3, 3);
        const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        A[i] = -t0 * u[i];
        const P = A.map((x, j) => x + t0 * u[j]);
        const Is = (Q) => `$I${V(Q)}$`;
        const ds = [A.map((x, j) => x - t0 * u[j]), A.map((x, j) => (j === i ? 0 : x)), A.map((x, j) => x + (t0 + 1) * u[j]), u.map((x, j) => x + t0 * A[j])]
          .filter((Q) => Q.some((x, j) => x !== P[j]));
        return this.makeMcq('TG1', 3, 'Intersection d\'une droite et d\'un plan de coordonnées',
          'Utiliser une représentation paramétrique pour trouver un point d\'intersection',
          `La droite $D$ admet pour représentation paramétrique $${this._TGSX_cases(A, u)}$, $t \\in \\mathbb{R}$. Déterminer les coordonnées du point d'intersection $I$ de $D$ avec le plan ${names[i]} d'équation $${vn[i]} = 0$.`,
          Is(P), ds.map(Is),
          `Un point de $D$ appartient au plan ${names[i]} lorsque sa coordonnée $${vn[i]}$ est nulle.`,
          `Résous $${this.poly([[A[i], ''], [u[i], 't']])} = 0$ pour trouver le paramètre $t$.`,
          `$${this.poly([[A[i], ''], [u[i], 't']])} = 0 \\iff t = ${t0}$. En remplaçant $t$ par $${t0}$ dans la représentation paramétrique, on obtient $I${V(P)}$.`
        );
      }
      let u; let v;
      do { u = this._TGSX_randVec(-2, 3); v = this._TGSX_randVec(-2, 3); } while (this._TGSX_colin(u, v));
      const al = this.randChoice([-3, -2, -1, 1, 2, 3]);
      let be;
      do { be = this.randChoice([-3, -2, -1, 1, 2, 3]); } while (be === al);
      const w = u.map((x, i) => al * x + be * v[i]);
      const comb = (a, b) => `$\\vec{w} = ${this.poly([[a, '\\vec{u}'], [b, '\\vec{v}']])}$`;
      return this._Tx(this.makeMcq('TG1', 3, 'Décomposition d\'un vecteur : coplanarité',
        "Exprimer un vecteur comme combinaison linéaire de deux autres",
        `On donne $\\vec{u}${V(u)}$, $\\vec{v}${V(v)}$ et $\\vec{w}${V(w)}$. Les vecteurs $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires. Trouver les réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$ (ce qui prouve que $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont coplanaires).`,
        comb(al, be),
        [comb(be, al), comb(-al, be), comb(al, -be), comb(al + 1, be), comb(al, be - 1)],
        "Écris le système de trois équations à deux inconnues $a$ et $b$.",
        "Résous avec deux équations, puis vérifie la troisième.",
        `On cherche $a$, $b$ tels que ${[0, 1, 2].filter((i) => u[i] || v[i]).map((i) => `$${w[i]} = ${this.poly([[u[i], 'a'], [v[i], 'b']])}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}${[0, 1, 2].some((i) => !u[i] && !v[i]) ? ' (la coordonnée nulle pour les trois vecteurs n\'impose aucune condition)' : ''}. On trouve $a = ${al}$ et $b = ${be}$, qui vérifient ${[0, 1, 2].filter((i) => u[i] || v[i]).length === 3 ? 'les trois équations' : 'ces équations'} : ${comb(al, be)}. Les trois vecteurs sont donc coplanaires.`
      ), [al, be], 'Saisir le couple (a ; b).');
    }
    if (Math.random() < 0.4) {
      let u; let v; let i; let det;
      do {
        u = this._TGSX_randVec(-3, 3); v = this._TGSX_randVec(-3, 3); i = this.randInt(0, 2);
        const [j, k] = [0, 1, 2].filter((x) => x !== i);
        det = u[j] * v[k] - u[k] * v[j];
      } while (this._TGSX_colin(u, v) || det === 0);
      const al = this.randNonZero(-3, 3); const be = this.randNonZero(-3, 3);
      const w = u.map((x, j) => al * x + be * v[j]);
      const ws = w.map((x, j) => (j === i ? 'm' : String(x)));
      const [j, k] = [0, 1, 2].filter((x) => x !== i);
      const c = ['x', 'y', 'z'];
      return this.makeMcq('TG1', 4, 'Coplanarité de trois vecteurs : paramètre',
        'Déterminer un paramètre pour que trois vecteurs soient coplanaires',
        `On donne $\\vec{u}${V(u)}$, $\\vec{v}${V(v)}$ et $\\vec{w}(${ws.join(' ; ')})$, où $m$ est un réel. Les vecteurs $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires. Pour quelle valeur de $m$ les vecteurs $\\vec{u}$, $\\vec{v}$ et $\\vec{w}$ sont-ils coplanaires ?`,
        `$m = ${w[i]}$`,
        [al * u[i] - be * v[i], be * u[i] + al * v[i], -w[i], w[i] + 1].filter((x, n, arr) => x !== w[i] && arr.indexOf(x) === n).map((x) => `$m = ${x}$`),
        'Les trois vecteurs sont coplanaires si et seulement s\'il existe des réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$.',
        `Détermine $a$ et $b$ avec les coordonnées $${c[j]}$ et $${c[k]}$, puis calcule $m$.`,
        `Le système $${w[j]} = ${this.poly([[u[j], 'a'], [v[j], 'b']])}$, $${w[k]} = ${this.poly([[u[k], 'a'], [v[k], 'b']])}$ a pour unique solution $a = ${al}$, $b = ${be}$. La coordonnée $${c[i]}$ impose alors $m = ${al} \\times ${this.paren(u[i])} + ${this.paren(be)} \\times ${this.paren(v[i])} = ${w[i]}$.`
      );
    }
    let u;
    do { u = this._TGSX_randVec(-2, 3); } while (u.filter((x) => x !== 0).length < 2);
    const kind = this.randChoice(['sec', 'sec', 'par', 'gau']);
    const P = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    let v; let A; let B;
    const t0 = this.randChoice([-2, -1, 1, 2]);
    const s0 = this.randChoice([-2, -1, 1, 2]);
    if (kind === 'par') {
      const kp = this.randChoice([-1, 2, -2]);
      v = u.map((x) => kp * x);
      A = P;
      let w;
      do { w = this._TGSX_randVec(-2, 2); } while (this._TGSX_colin(w, u));
      B = A.map((x, i) => x + w[i]);
    } else {
      do { v = this._TGSX_randVec(-2, 3); } while (this._TGSX_colin(u, v) || v.filter((x) => x !== 0).length < 2);
      A = P.map((x, i) => x - t0 * u[i]);
      if (kind === 'sec') {
        B = P.map((x, i) => x - s0 * v[i]);
      } else {
        let w;
        do { w = this._TGSX_randVec(-2, 2); } while (this._TGSX_dot(this._TGSX_cross(u, v), w) === 0);
        B = P.map((x, i) => x - s0 * v[i] + w[i]);
      }
    }
    const SEC = (Q) => `Elles sont sécantes en $I${V(Q)}$`;
    const PAR = 'Elles sont strictement parallèles';
    const GAU = 'Elles sont non coplanaires';
    const CONF = 'Elles sont confondues';
    const ans = kind === 'sec' ? SEC(P) : kind === 'par' ? PAR : GAU;
    const wrongP = P.map((x, i) => x + (i === 0 ? 1 : 0));
    const dists = [SEC(kind === 'sec' ? wrongP : A), PAR, GAU, CONF].filter((d) => d !== ans);
    let sol;
    if (kind === 'par') {
      sol = `Les vecteurs directeurs $${this._TGSX_vec(u)}$ et $${this._TGSX_vec(v)}$ sont colinéaires : les droites sont parallèles. Le point $B${V(B)}$ de $D_2$ n'appartient pas à $D_1$ (le système $\\overrightarrow{AB} = t\\vec{u}$ n'a pas de solution), donc elles sont strictement parallèles.`;
    } else {
      const cc = ['x', 'y', 'z'];
      const dd = B.map((x, n) => x - A[n]);
      const prs = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => {
        const det = v[i] * u[j] - u[i] * v[j];
        if (det === 0) return null;
        const tn = v[i] * dd[j] - dd[i] * v[j]; const sn = u[i] * dd[j] - u[j] * dd[i];
        return { i, j, det, tn, sn, ent: tn % det === 0 && sn % det === 0 };
      }).filter(Boolean);
      const pr = prs.find((p) => p.ent) || prs[0];
      const k = 3 - pr.i - pr.j;
      const eqT = (n) => `${this.poly([[u[n], 't'], [-v[n], 's']])} = ${dd[n]}`;
      const z1 = this.frac(A[k] * pr.det + pr.tn * u[k], pr.det); const z2 = this.frac(B[k] * pr.det + pr.sn * v[k], pr.det);
      const debut = `Les vecteurs directeurs $${this._TGSX_vec(u)}$ et $${this._TGSX_vec(v)}$ ne sont pas colinéaires, donc les droites ne sont pas parallèles. On égale les coordonnées : les équations en $${cc[pr.i]}$ et en $${cc[pr.j]}$ donnent le système $${eqT(pr.i)}$ et $${eqT(pr.j)}$, dont l'unique solution est $t = ${this.frac(pr.tn, pr.det)}$ et $s = ${this.frac(pr.sn, pr.det)}$.`;
      if (kind === 'sec') sol = `${debut} Pour ces valeurs, la coordonnée $${cc[k]}$ vaut $${z1}$ sur $D_1$ et $${z2}$ sur $D_2$ : l'équation en $${cc[k]}$ est vérifiée. Les droites sont donc sécantes, au point de paramètre $t = ${t0}$ sur $D_1$, c'est-à-dire en $I${V(P)}$.`;
      else sol = `${debut} Pour ces valeurs, la coordonnée $${cc[k]}$ vaut $${z1}$ sur $D_1$ et $${z2}$ sur $D_2$ : l'équation en $${cc[k]}$ n'est pas vérifiée, donc les droites n'ont aucun point commun. Elles ne sont ni parallèles ni sécantes : elles sont non coplanaires.`;
    }
    const q = this.makeMcq('TG1', 4, 'Position relative de deux droites de l\'espace',
      "Étudier parallélisme et intersection de deux droites données par des représentations paramétriques",
      `On considère les droites $D_1 : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$) et $D_2 : ${this._TGSX_cases(B, v, 's')}$ ($s \\in \\mathbb{R}$). Quelle est leur position relative ?`,
      ans, dists,
      "Compare d'abord les vecteurs directeurs : sont-ils colinéaires ?",
      "S'ils ne le sont pas, résous le système $x_1(t) = x_2(s)$, $y_1(t) = y_2(s)$, $z_1(t) = z_2(s)$.",
      sol
    );
    const ins = 'Si les droites sont sécantes, saisir les coordonnées de leur point d\'intersection sous la forme (x;y;z) ; sinon, saisir « parallèles » ou « non coplanaires ».';
    if (kind === 'sec') return this._Tx(q, P, ins);
    if (kind === 'par') return this._Tx(q, 'parallèles', ins, ['strictement parallèles', 'parallèles et non confondues', 'parallèles et distinctes', 'parallèles distinctes']);
    return this._Tx(q, 'non coplanaires', ins, ['ni parallèles ni sécantes']);
  },
_xTG1app(tier) {
    let u;
    do { u = this._TGSX_randVec(-3, 3); } while (u.filter((x) => x !== 0).length < 2);
    const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
    const t0 = this.randNonZero(-3, 3);
    const M = A.map((x, i) => x + t0 * u[i]);
    const i = this.randInt(0, 2);
    const j = [0, 1, 2].find((m) => m !== i && u[m] !== 0);
    const nm = ['x', 'y', 'z'];
    const Ms = M.map((x, m) => (m === i ? 'm' : String(x)));
    return this.makeExact('TG1', tier, 'Appartenance d\'un point à une droite : coordonnée manquante',
      'Utiliser une représentation paramétrique pour compléter les coordonnées d\'un point',
      `On considère la droite $d : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$). Le point $M(${Ms.join(' ; ')})$ appartient à $d$. Déterminer $m$.`,
      String(M[i]),
      'Cherche le paramètre $t$ associé à $M$ grâce à une coordonnée connue, puis déduis-en la coordonnée manquante.',
      `L'équation en $${nm[j]}$ s'écrit $${this.poly([[A[j], ''], [u[j], 't']])} = ${M[j]}$.`,
      `L'équation en $${nm[j]}$ donne $${this.poly([[A[j], ''], [u[j], 't']])} = ${M[j]}$, soit $t = ${t0}$ (on vérifie que la troisième coordonnée est cohérente). ${u[i] === 0 ? `La coordonnée en $${nm[i]}$ des points de $d$ est constante : $m = ${M[i]}$.` : `Alors $m = ${A[i]} + ${this.paren(u[i])} \\times ${this.paren(t0)} = ${M[i]}$.`}`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTG1plan(tier) {
    let u; let v;
    do { u = this._TGSX_randVec(-2, 2); v = this._TGSX_randVec(-2, 2); } while (u[0] * v[1] - u[1] * v[0] === 0);
    const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const s = this.randNonZero(-2, 2); const t = this.randNonZero(-2, 2);
    const M = A.map((x, i) => x + s * u[i] + t * v[i]);
    const V = (w) => this._TGSX_vec(w);
    const eq = (i) => `${this.poly([[u[i], 's'], [v[i], 't']])} = ${M[i] - A[i]}`;
    return this.makeExact('TG1', tier, 'Point d\'un plan défini par un point et deux vecteurs : coordonnée manquante',
      'Caractériser l\'appartenance d\'un point à un plan par une décomposition vectorielle',
      `Le plan $\\mathcal{P}$ passe par $A${V(A)}$ et a pour vecteurs directeurs $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$. Le point $M(${M[0]} ; ${M[1]} ; m)$ appartient à $\\mathcal{P}$. Déterminer $m$.`,
      String(M[2]),
      '$M \\in \\mathcal{P}$ équivaut à l\'existence de réels $s$ et $t$ tels que $\\overrightarrow{AM} = s\\vec{u} + t\\vec{v}$.',
      `Les coordonnées en $x$ et en $y$ donnent le système $${eq(0)}$ et $${eq(1)}$.`,
      `Les coordonnées en $x$ et en $y$ donnent $${eq(0)}$ et $${eq(1)}$, d'où $s = ${s}$ et $t = ${t}$. Alors $m = ${A[2]} + ${this.paren(s)} \\times ${this.paren(u[2])} + ${this.paren(t)} \\times ${this.paren(v[2])} = ${M[2]}$.`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TG1: { 3: ['_xTG1app'], 4: ['_xTG1plan'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TG1() {
      const [a, b, c] = [rnd(1, 4), rnd(1, 4), rnd(1, 4)], k = rnd(2, 4), z = k * c + pick([-2, -1, 1, 2]);
      return {
        type: 'relations', sujet: 'points alignés dans l\'espace', intro: `On a $\\overrightarrow{AB}(${a} ; ${b} ; ${c})$ et $\\overrightarrow{AC}(${k * a} ; ${k * b} ; ${z})$. ${nom()} étudie l'alignement de $A$, $B$ et $C$.`, fausse: 3,
        lignes: [`$${k * a} = ${k} \\times ${a}$`, `$${k * b} = ${k} \\times ${b}$`, { t: `Donc $\\overrightarrow{AC} = ${k}\\overrightarrow{AB}$.`, c: `${z} = ${k}*${c}` }, { t: 'Les points $A$, $B$ et $C$ sont alignés.', c: `${z} = ${k}*${c}` }],
        pourquoi: `Il faut vérifier les **trois** coordonnées : $${k} \\times ${c} = ${k * c}$, et non $${z}$.`,
        correction: `Les vecteurs ne sont pas colinéaires : $A$, $B$ et $C$ ne sont pas alignés.`,
        demande: 'Quelle devrait être la troisième coordonnée de $\\overrightarrow{AC}$ pour que les points soient alignés, sans changer les deux autres ?', reponse: k * c, cible: `${k}*${c}`,
        indice: 'Combien de coordonnées un vecteur de l\'espace a-t-il ?', indice2: 'Deux vecteurs sont colinéaires si un **même** nombre fait passer de toutes les coordonnées de l\'un à celles de l\'autre.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const CUBE = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
const cube = (label, plus = '') => {
    const e = (p, q, d) => { const [a, b] = pos(CUBE[p]), [c, f] = pos(CUBE[q]); return L(a, b, c, f, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
    const dec = { A: [-12, 14], B: [6, 17], C: [14, 6], D: [-10, -6], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
    return svg(260, 232, label, [['A', 'B'], ['B', 'C'], ['A', 'E'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']].map(([p, q]) => e(p, q)).join('')
      + [['A', 'D'], ['D', 'C'], ['D', 'H']].map(([p, q]) => e(p, q, true)).join('') + plus
      + Object.keys(CUBE).map((k) => { const [x, y] = pos(CUBE[k]); return T(x + dec[k][0], y + dec[k][1], k); }).join(''));
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_TG1(tier) {
      if (tier > 2) return null;
      const edges = ['AB', 'BC', 'CD', 'AD', 'AE', 'BF', 'CG', 'DH', 'EF', 'FG', 'GH', 'EH'], e = pick(edges);
      const I = CUBE[e[0]].map((v, i) => (v + CUBE[e[1]][i]) / 2), [ix, iy] = pos(I);
      const from = pick('ABCDEFGH'.split('').filter((k) => tier === 1 || !e.includes(k))), P = tier === 1 ? [0, 0, 0] : CUBE[from], V = I.map((v, i) => v - P[i]);
      const s = (x) => (Number.isInteger(x) ? String(x) : `${x < 0 ? '-' : ''}1/2`), tx = (x) => (Number.isInteger(x) ? String(x) : `${x < 0 ? '-' : ''}\\frac{1}{2}`);
      const fig = cube(`Cube ABCDEFGH. I est le milieu de [${e}].`, `<circle cx="${R(ix)}" cy="${R(iy)}" r="4.5" fill="${RED}"/>` + T(ix + 11, iy - 7, 'I', { c: RED }));
      return exo({
        title: tier === 1 ? 'Coordonnées d\'un milieu dans un cube' : 'Coordonnées d\'un vecteur dans un cube', skill: 'Se repérer dans un cube',
        statement: `${fig}$ABCDEFGH$ est un cube et $I$ est le milieu de $[${e}]$. Dans le repère $(A ; \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$, quelles sont les coordonnées ${tier === 1 ? 'du point $I$' : `du vecteur $\\overrightarrow{${from}I}$`} ?\n\n*Écrire (x;y;z), par exemple (1;0;1/2).*`, answer: `(${V.map(s).join(';')})`, placeholder: '(x;y;z)',
        hint1: 'Pour aller de $A$ à $I$, quels chemins parallèles aux trois arêtes issues de $A$ faut-il suivre ?', hint2: tier === 1 ? `Écris d'abord les coordonnées de $${e[0]}$ et de $${e[1]}$.` : `Écris les coordonnées de $I$ et de $${from}$, puis soustrais.`,
        solution: `$${e[0]}(${CUBE[e[0]].join(' ; ')})$ et $${e[1]}(${CUBE[e[1]].join(' ; ')})$, donc $I\\left(${I.map(tx).join(' ; ')}\\right)$.${tier === 1 ? '' : `\n\n$${from}(${P.join(' ; ')})$, donc $\\overrightarrow{${from}I}\\left(${V.map(tx).join(' ; ')}\\right)$.`}`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TG1"] = "d78987";
