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
_TGSX_sqrt(n) {
    if (n === 0) return '0';
    let k = 1; let m = n;
    for (let d = 2; d * d <= m; d++) { while (m % (d * d) === 0) { m /= d * d; k *= d; } }
    if (m === 1) return String(k);
    return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
  },
_TGSX_cases(P, u, v = 't') {
    return `\\begin{cases} x = ${this.poly([[P[0], ''], [u[0], v]])} \\\\ y = ${this.poly([[P[1], ''], [u[1], v]])} \\\\ z = ${this.poly([[P[2], ''], [u[2], v]])} \\end{cases}`;
  },
_TGSX_sp(pairs) {
    let out = '';
    for (const [x, y] of pairs) {
      if (x === 0 || y === 0) continue;
      const t = `${Math.abs(x)} \\times ${this.paren(y)}`;
      out += out ? (x < 0 ? ' - ' : ' + ') + t : (x < 0 ? '-' : '') + t;
    }
    return out || '0';
  },
gen_TG2(tier) {
    const xq = this._lyX('TG2', tier, [3, 4, 3, 2][tier - 1]); if (xq) return xq;
    const V = (v) => this._TGSX_vec(v);
    const planEq = (n, d) => `${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0`;
    if (tier === 1) {
      let n;
      do { n = this._TGSX_randVec(-5, 5); } while (n.filter((x) => x !== 0).length < 2);
      const d = this.randInt(-9, 9);
      const r1 = Math.random();
      if (r1 < 0.33) {
        const i = [0, 1, 2].filter((j) => n[j] !== 0)[this.randInt(0, n.filter((x) => x !== 0).length - 1)];
        const P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        P[i] = 0;
        const rest = this._TGSX_dot(n, P) + d;
        const m = this.frac(-rest, n[i]);
        const Ps = P.map((x, j) => (j === i ? 'm' : String(x)));
        const vn = ['x', 'y', 'z'];
        return this.makeMcq('TG2', 1, 'Coordonnée manquante d\'un point d\'un plan',
          'Utiliser une équation cartésienne pour compléter les coordonnées d\'un point',
          `Le point $M(${Ps.join(' ; ')})$ appartient au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$. Déterminer $m$.`,
          `$m = ${m}$`,
          [this.frac(rest, n[i]), this.frac(-rest + 2 * d, n[i]), String(-rest), this.frac(-rest, n[i]) === String(-rest) ? String(rest) : this.frac(-rest - 1, n[i])].filter((x, j, arr) => x !== m && arr.indexOf(x) === j).map((x) => `$m = ${x}$`),
          'Un point appartient au plan si et seulement si ses coordonnées vérifient l\'équation.',
          `Remplace $x$, $y$, $z$ par les coordonnées de $M$ (avec $${vn[i]} = m$) et résous l'équation d'inconnue $m$.`,
          `En remplaçant : $${this.poly([[n[i], 'm'], [rest, '']])} = 0$, donc $m = ${m}$.`
        );
      }
      if (r1 < 0.66) {
        const cands = [[n[1], n[0], n[2]], [n[0], n[1], d], [n[0] + 1, n[1], n[2]], [-n[0], n[1], n[2]], [n[2], n[1], n[0]]]
          .filter((c) => !c.every((x) => x === 0) && !this._TGSX_colin(c, n)).map((c) => `$\\vec{n}${V(c)}$`);
        return this.makeMcq('TG2', 1, 'Vecteur normal à un plan',
          "Lire un vecteur normal sur une équation cartésienne",
          `Quel vecteur normal au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$ lit-on directement sur cette équation ?`,
          `$\\vec{n}${V(n)}$`, cands,
          "Un plan d'équation $ax + by + cz + d = 0$ admet $\\vec{n}(a ; b ; c)$ comme vecteur normal.",
          "Lis les coefficients de $x$, $y$ et $z$ (un coefficient absent vaut $0$).",
          `Les coefficients de $x$, $y$, $z$ sont $${n[0]}$, $${n[1]}$ et $${n[2]}$ : $\\vec{n}${V(n)}$ est normal à $\\mathcal{P}$.`
        );
      }
      const val = (P) => this._TGSX_dot(n, P) + d;
      let P;
      let guard = 0;
      do {
        P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        const i = n.findIndex((x) => Math.abs(x) === 1);
        if (i >= 0) { P[i] = 0; P[i] = -(this._TGSX_dot(n, P) + d) * n[i]; }
        guard++;
      } while (val(P) !== 0 && guard < 50);
      if (val(P) !== 0) {
        n[0] = 1; P[0] = 0; P[0] = -(this._TGSX_dot(n, P) + d);
      }
      const cands = [];
      for (let k = 0; k < 400 && cands.length < 4; k++) {
        const Q = P.map((x) => x + this.randInt(-3, 3));
        const opt = `$${V(Q).replace(/^/, 'M')}$`;
        if (val(Q) !== 0 && !cands.includes(opt)) cands.push(opt);
      }
      return this.makeMcq('TG2', 1, 'Point appartenant à un plan',
        "Vérifier qu'un point appartient à un plan par substitution",
        `Lequel de ces points appartient au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$ ?`,
        `$M${V(P)}$`, cands,
        "Remplace $x$, $y$, $z$ par les coordonnées du point.",
        "Le point appartient au plan si et seulement si on obtient $0$.",
        `$${this._TGSX_sp([[n[0], P[0]], [n[1], P[1]], [n[2], P[2]]])}${d ? ' ' + this.formatSign(d) : ''} = 0$ : le point $M${V(P)}$ appartient à $\\mathcal{P}$.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(1, 4);
      const u = this._TGSX_randVec(-4, 4);
      if (fam === 4) {
        const variante = this.randInt(0, 2);
        const uu = '\\|\\vec{u}\\|'; const vv = '\\|\\vec{v}\\|';
        const pl = '\\|\\vec{u} + \\vec{v}\\|'; const mo = '\\|\\vec{u} - \\vec{v}\\|';
        let a = 0; let b = 0; let c = 0; let q = 0;
        if (variante === 2) {
          c = this.randInt(2, 9);
          do { q = this.randInt(2, 9); } while (q === c);
        } else {
          do {
            a = this.randInt(2, 7); b = this.randInt(2, 7);
            c = this.randInt(Math.abs(a - b) + 1, a + b - 1);
          } while (c * c === a * a + b * b);
        }
        const num = [c * c - a * a - b * b, a * a + b * b - c * c, c * c - q * q][variante];
        const den = variante === 2 ? 4 : 2;
        const somme = variante === 2 ? c * c + q * q : a * a + b * b + c * c;
        const sansCarres = [c - a - b, a + b - c, c - q][variante];
        const res = `$\\vec{u} \\cdot \\vec{v} = ${this.frac(num, den)}$`;
        const donnees = [
          `$${uu} = ${a}$, $${vv} = ${b}$ et $${pl} = ${c}$`,
          `$${uu} = ${a}$, $${vv} = ${b}$ et $${mo} = ${c}$`,
          `$${pl} = ${c}$ et $${mo} = ${q}$`
        ][variante];
        const formule = [
          `\\vec{u} \\cdot \\vec{v} = \\frac{${pl}^2 - ${uu}^2 - ${vv}^2}{2}`,
          `\\vec{u} \\cdot \\vec{v} = \\frac{${uu}^2 + ${vv}^2 - ${mo}^2}{2}`,
          `\\vec{u} \\cdot \\vec{v} = \\frac{${pl}^2 - ${mo}^2}{4}`
        ][variante];
        const calcul = [
          `\\frac{1}{2}(${c * c} - ${a * a} - ${b * b})`,
          `\\frac{1}{2}(${a * a} + ${b * b} - ${c * c})`,
          `\\frac{1}{4}(${c * c} - ${q * q})`
        ][variante];
        return this.makeMcq('TG2', 2, 'Formules de polarisation',
          "Calculer un produit scalaire à partir de normes",
          `Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs de l'espace tels que ${donnees}. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
          res,
          [num, this.frac(-num, den), this.frac(somme, den), this.frac(sansCarres, den), this.frac(num, den === 2 ? 4 : 2)].map((x) => `$\\vec{u} \\cdot \\vec{v} = ${x}$`),
          `Choisis la formule de polarisation adaptée aux normes données : $${formule}$.`,
          "Remplace chaque norme par sa valeur en pensant à l'élever au carré.",
          `$${formule} = ${calcul} = ${this.frac(num, den)}$.`
        );
      }
      if (fam === 1) {
        const v = this._TGSX_randVec(-4, 4);
        const dot = this._TGSX_dot(u, v);
        return this.makeMcq('TG2', 2, 'Produit scalaire dans un repère orthonormé',
          "Calculer $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$",
          `Dans un repère orthonormé, calculer $\\vec{u} \\cdot \\vec{v}$ pour $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$.`,
          `$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
          [`$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${u[0] * v[0] + u[1] * v[1] - u[2] * v[2]}$`, `$\\vec{u} \\cdot \\vec{v} = ${u[0] + v[0] + u[1] + v[1] + u[2] + v[2]}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot + 2}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot - 3}$`],
          "Formule : $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$.",
          "Attention aux signes des produits.",
          `$\\vec{u} \\cdot \\vec{v} = ${this._TGSX_sp([[u[0], v[0]], [u[1], v[1]], [u[2], v[2]]]) === '0' ? '0' : `${this._TGSX_sp([[u[0], v[0]], [u[1], v[1]], [u[2], v[2]]])} = ${dot}`}$.`
        );
      }
      if (fam === 2) {
        const c = this.randChoice([-2, -1, 1, 2]);
        const uu = [u[0] || this.randNonZero(-4, 4), u[1], c];
        let x; let y;
        do { x = this.randInt(-4, 4); y = this.randInt(-4, 4); } while (uu[0] * x + uu[1] * y === 0);
        const s = uu[0] * x + uu[1] * y;
        const m = this.frac(-s, c);
        return this.makeMcq('TG2', 2, 'Vecteurs orthogonaux',
          "Traduire l'orthogonalité par un produit scalaire nul",
          `Dans un repère orthonormé, on donne $\\vec{u}${V(uu)}$ et $\\vec{v}(${x} ; ${y} ; m)$. Pour quelle valeur de $m$ les vecteurs sont-ils orthogonaux ?`,
          `$m = ${m}$`,
          [`$m = ${this.frac(s, c)}$`, `$m = ${this.frac(-s, -c + (c === 1 ? 2 : 1))}$`, `$m = ${this.frac(-s + 1, c)}$`, `$m = ${s}$`],
          "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
          "Écris le produit scalaire en fonction de $m$ et résous l'équation du premier degré.",
          `$\\vec{u} \\cdot \\vec{v} = ${this._TGSX_sp([[uu[0], x], [uu[1], y]]).replace(/^0$/, '')}${(uu[0] * x || uu[1] * y) ? (c < 0 ? ' - ' : ' + ') + this.coefStr(Math.abs(c), 'm') : this.coefStr(c, 'm')} = ${this.poly([[s, ''], [c, 'm']])}$. Il est nul pour $m = ${m}$.`
        );
      }
      const n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
      const r = this._TGSX_sqrt(n2);
      return this.makeMcq('TG2', 2, 'Norme d\'un vecteur de l\'espace',
        "Calculer $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$ en repère orthonormé",
        `Dans un repère orthonormé, calculer la norme du vecteur $\\vec{u}${V(u)}$.`,
        `$\\|\\vec{u}\\| = ${r}$`,
        [`$\\|\\vec{u}\\| = ${n2}$`, `$\\|\\vec{u}\\| = ${this._TGSX_sqrt(Math.abs(u[0] + u[1] + u[2]) || 7)}$`, `$\\|\\vec{u}\\| = ${Math.abs(u[0]) + Math.abs(u[1]) + Math.abs(u[2])}$`, `$\\|\\vec{u}\\| = ${this._TGSX_sqrt(n2 + 1)}$`],
        "$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$.",
        "Simplifie la racine si possible.",
        `$\\|\\vec{u}\\| = \\sqrt{${u.map((x) => this.paren(x) + '^2').join(' + ')}} = \\sqrt{${n2}}${r === `\\sqrt{${n2}}` ? '' : ' = ' + r}$.`
      );
    }
    if (tier === 3) {
      const r3 = Math.random();
      if (r3 < 0.2) {
        let w;
        do { w = this._TGSX_randVec(-3, 3); } while (w.filter((x) => x !== 0).length < 2);
        const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
        const I = A.map((x, i) => x + w[i]);
        const B = A.map((x, i) => x + 2 * w[i]);
        const signe = w.find((x) => x !== 0) > 0 ? 1 : -1;
        const pgcdW = Math.abs(w.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
        const nm = w.map((x) => (signe * x) / pgcdW);
        const cst = -this._TGSX_dot(nm, I);
        const eq = (dd) => `$${planEq(nm, dd)}$`;
        const cands = [eq(-this._TGSX_dot(nm, A)), eq(-this._TGSX_dot(nm, B)), eq(-cst), eq(cst + 1)];
        if (!I.every((x) => x === 0) && !this._TGSX_colin(I, nm)) cands.push(`$${planEq(I, -this._TGSX_dot(I, nm))}$`);
        const qMed = this.makeMcq('TG2', 3, 'Plan médiateur d\'un segment',
          "Déterminer une équation du plan médiateur d'un segment",
          `Dans un repère orthonormé, on donne $A${V(A)}$ et $B${V(B)}$. Déterminer une équation cartésienne du plan médiateur de $[AB]$.`,
          eq(cst), cands,
          "Le plan médiateur de $[AB]$ passe par le milieu de $[AB]$ et admet $\\overrightarrow{AB}$ comme vecteur normal.",
          "Calcule le milieu $I$, prends un vecteur normal colinéaire à $\\overrightarrow{AB}$ à coordonnées simples, puis détermine $d$ avec $I$.",
          `Le milieu de $[AB]$ est $I${V(I)}$ et $\\overrightarrow{AB}${V(w.map((x) => 2 * x))}$ est colinéaire à $\\vec{n}${V(nm)}$, normal au plan médiateur. Une équation est de la forme $${this.poly([[nm[0], 'x'], [nm[1], 'y'], [nm[2], 'z']])} + d = 0$, et $I$ appartient au plan : $${this._TGSX_dot(nm, I)} + d = 0$, donc $d = ${cst}$. D'où ${eq(cst)}.`
        );
        return cst === 0 ? qMed : this._Tx(qMed, cst, `Avec $\\vec{n}${V(nm)}$ (colinéaire à $\\overrightarrow{AB}$) comme vecteur normal, l'équation s'écrit $${this.poly([[nm[0], 'x'], [nm[1], 'y'], [nm[2], 'z']])} + d = 0$ : saisir $d$.`);
      }
      if (r3 < 0.4) {
        let u;
        do { u = this._TGSX_randVec(-2, 2); } while (u.filter((x) => x !== 0).length < 2);
        const kind = this.randChoice(['perp', 'orth', 'sec', 'nc']);
        let v;
        if (kind === 'perp' || kind === 'orth') {
          let r;
          do { r = this._TGSX_randVec(-1, 1); v = this._TGSX_cross(u, r); } while (v.every((x) => x === 0));
          const g = Math.abs(v.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
          v = v.map((x) => x / g);
        } else {
          do { v = this._TGSX_randVec(-2, 2); } while (this._TGSX_colin(u, v) || this._TGSX_dot(u, v) === 0);
        }
        const P = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
        const a = this.randChoice([-2, -1, 1, 2]);
        const b = this.randChoice([-2, -1, 1, 2]);
        const A = P.map((x, i) => x + a * u[i]);
        let B = P.map((x, i) => x + b * v[i]);
        if (kind === 'orth' || kind === 'nc') {
          const c = this._TGSX_cross(u, v);
          let delta;
          do { delta = this._TGSX_randVec(-2, 2); } while (this._TGSX_dot(c, delta) === 0);
          B = B.map((x, i) => x + delta[i]);
        }
        const D = B.map((x, i) => x - A[i]);
        let i = 0; let j = 1;
        const det = (p, q) => v[p] * u[q] - u[p] * v[q];
        if (det(i, j) === 0) { j = 2; if (det(i, j) === 0) { i = 1; } }
        const k = [0, 1, 2].find((m) => m !== i && m !== j);
        const dt = det(i, j);
        const tN = -D[i] * v[j] + v[i] * D[j];
        const sN = u[i] * D[j] - u[j] * D[i];
        const noms = ['x', 'y', 'z'];
        const dot = this._TGSX_dot(u, v);
        const L = { perp: 'Elles sont orthogonales et sécantes (donc perpendiculaires)', orth: 'Elles sont orthogonales et non coplanaires', sec: 'Elles sont sécantes et non orthogonales', nc: 'Elles sont non coplanaires et non orthogonales' };
        const debut = `Des vecteurs directeurs sont $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$, non colinéaires : les droites ne sont pas parallèles. De plus $\\vec{u} \\cdot \\vec{v} = ${dot}` + (dot === 0 ? '$ : les droites sont orthogonales. ' : ' \\neq 0$ : les droites ne sont pas orthogonales. ');
        const systeme = `En égalant les coordonnées, les équations en $${noms[i]}$ et $${noms[j]}$ donnent $t = ${this.frac(tN, dt)}$ et $s = ${this.frac(sN, dt)}$. `;
        const fin = (kind === 'perp' || kind === 'sec')
          ? `L'équation en $${noms[k]}$ est alors vérifiée : les droites sont sécantes au point de coordonnées $${V(P)}$.`
          : `L'équation en $${noms[k]}$ n'est alors pas vérifiée (d'un côté $${this.frac(A[k] * dt + tN * u[k], dt)}$, de l'autre $${this.frac(B[k] * dt + sN * v[k], dt)}$) : les droites n'ont aucun point commun. N'étant ni parallèles ni sécantes, elles sont non coplanaires.`;
        return this.makeMcq('TG2', 3, 'Position relative de deux droites',
          "Reconnaître des droites orthogonales, sécantes ou non coplanaires",
          `Dans un repère orthonormé, on considère les droites $d : ${this._TGSX_cases(A, u, 't')}$ et $d' : ${this._TGSX_cases(B, v, 's')}$, où $t$ et $s$ sont des réels. Quelle est leur position relative ?`,
          L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
          "L'orthogonalité se lit sur le produit scalaire des vecteurs directeurs, que les droites se coupent ou non.",
          "Pour chercher un point commun, égale les trois coordonnées et résous le système d'inconnues $t$ et $s$.",
          debut + systeme + fin
        );
      }
      if (this.randInt(0, 1) === 0) {
        let n;
        do { n = this._TGSX_randVec(-4, 4); } while (n.filter((x) => x !== 0).length < 2);
        let A;
        do { A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (this._TGSX_dot(n, A) === 0);
        const d = -this._TGSX_dot(n, A);
        const eq = (dd) => `$${planEq(n, dd)}$`;
        const cands = [eq(-d), eq(d + 1), `$${planEq(A, -this._TGSX_dot(A, n))}$`, `$${planEq(n, 0)}$`, eq(d - 2)]
          .filter((c) => c !== eq(d));
        return this._Tx(this.makeMcq('TG2', 3, 'Équation cartésienne d\'un plan',
          "Déterminer l'équation d'un plan connaissant un point et un vecteur normal",
          `Déterminer une équation cartésienne du plan $\\mathcal{P}$ passant par $A${V(A)}$ et de vecteur normal $\\vec{n}${V(n)}$.`,
          eq(d), cands,
          "Le plan a une équation de la forme $ax + by + cz + d = 0$ où $(a ; b ; c)$ sont les coordonnées de $\\vec{n}$.",
          "Détermine $d$ en écrivant que $A$ appartient au plan.",
          `$\\mathcal{P} : ${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} + d = 0$. Comme $A \\in \\mathcal{P}$ : $${this._TGSX_dot(n, A)} + d = 0$, donc $d = ${d}$. D'où ${eq(d)}.`
        ), d, `Avec $\\vec{n}$ comme vecteur normal, l'équation s'écrit $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} + d = 0$ : saisir $d$.`);
      }
      let n1;
      do { n1 = this._TGSX_randVec(-3, 3); } while (n1.filter((x) => x !== 0).length < 2);
      const d1 = this.randInt(-6, 6);
      const kind = this.randChoice(['perp', 'par', 'sec', 'conf']);
      let n2; let d2;
      const k = this.randChoice([-2, 2, 3]);
      if (kind === 'par' || kind === 'conf') {
        n2 = n1.map((x) => k * x);
        d2 = kind === 'conf' ? k * d1 : k * d1 + this.randChoice([-3, -1, 1, 2]);
      } else if (kind === 'perp') {
        let r;
        do { r = this._TGSX_randVec(-2, 2); n2 = this._TGSX_cross(n1, r); } while (n2.every((x) => x === 0));
        const g = Math.abs(n2.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
        n2 = n2.map((x) => x / g);
        d2 = this.randInt(-6, 6);
      } else {
        do { n2 = this._TGSX_randVec(-3, 3); } while (this._TGSX_colin(n1, n2) || this._TGSX_dot(n1, n2) === 0);
        d2 = this.randInt(-6, 6);
      }
      const L = { perp: 'Ils sont perpendiculaires', par: 'Ils sont strictement parallèles', sec: 'Ils sont sécants mais non perpendiculaires', conf: 'Ils sont confondus' };
      const dot = this._TGSX_dot(n1, n2);
      const sol = (kind === 'par' || kind === 'conf')
        ? `$\\vec{n_2} = ${k}\\vec{n_1}$ : les vecteurs normaux sont colinéaires, donc les plans sont parallèles. ` + (kind === 'conf' ? `De plus, l'équation de $\\mathcal{P}_2$ est celle de $\\mathcal{P}_1$ multipliée par $${k}$ : les plans sont confondus.` : `Mais l'équation de $\\mathcal{P}_2$ n'est pas celle de $\\mathcal{P}_1$ multipliée par $${k}$ (terme constant différent) : ils sont strictement parallèles.`)
        : `Les vecteurs normaux $\\vec{n_1}${V(n1)}$ et $\\vec{n_2}${V(n2)}$ ne sont pas colinéaires : les plans sont sécants. De plus $\\vec{n_1} \\cdot \\vec{n_2} = ${dot}$` + (dot === 0 ? ' : ils sont perpendiculaires.' : ' $\\neq 0$ : ils ne sont pas perpendiculaires.');
      return this.makeMcq('TG2', 3, 'Position relative de deux plans',
        "Comparer les vecteurs normaux de deux plans",
        `On considère les plans $\\mathcal{P}_1 : ${planEq(n1, d1)}$ et $\\mathcal{P}_2 : ${planEq(n2, d2)}$. Quelle est leur position relative ?`,
        L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
        "Lis un vecteur normal de chaque plan.",
        "Vecteurs normaux colinéaires : plans parallèles ; produit scalaire nul : plans perpendiculaires.",
        sol
      );
    }
    let n;
    do { n = this._TGSX_randVec(-2, 2); } while (n.filter((x) => x !== 0).length < 2);
    const H = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const t = this.randChoice([-2, -1, 1, 2]);
    const A = H.map((x, i) => x + t * n[i]);
    const d = -this._TGSX_dot(n, H);
    const nn = this._TGSX_dot(n, n);
    if (this.randInt(0, 1) === 0) {
      const Hs = (P) => `$H${V(P)}$`;
      return this.makeMcq('TG2', 4, 'Projeté orthogonal d\'un point sur un plan',
        "Utiliser la droite orthogonale au plan passant par le point",
        `Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${planEq(n, d)}$ et le point $A${V(A)}$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$.`,
        Hs(H),
        [Hs(H.map((x, i) => x - t * n[i])), Hs(A.map((x, i) => x + n[i] * t)), Hs(H.map((x, i) => x + n[i])), Hs(A.map((x, i) => (i === 0 ? x : x - t * n[i])))],
        "$H$ est l'intersection de $\\mathcal{P}$ et de la droite passant par $A$ de vecteur directeur $\\vec{n}$, normal au plan.",
        "Écris $H(x_A + k a ; y_A + k b ; z_A + k c)$ puis injecte dans l'équation du plan pour trouver $k$.",
        `La droite $(AH)$ a pour représentation $${this._TGSX_cases(A, n, 'k')}$. En injectant dans l'équation de $\\mathcal{P}$ : $${this._TGSX_dot(n, A) + d} + ${nn}k = 0$, donc $k = ${-t}$. D'où $H${V(H)}$.`
      );
    }
    const dist = this._TGSX_sqrt(t * t * nn);
    return this.makeMcq('TG2', 4, 'Distance d\'un point à un plan',
      "Calculer la distance $AH$ où $H$ est le projeté orthogonal de $A$",
      `Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${planEq(n, d)}$ et le point $A${V(A)}$. En déterminant le projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$, calculer la distance $AH$ de $A$ au plan.`,
      `$AH = ${dist}$`,
      [`$AH = ${t * t * nn}$`, `$AH = ${this._TGSX_sqrt(Math.abs(t) === 1 ? 2 * nn : nn)}$`, `$AH = ${this._TGSX_sqrt(t * t * nn + 1)}$`, `$AH = ${Math.abs(t * (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2])))}$`, `$AH = ${Math.abs(this._TGSX_dot(n, A) + d)}$`],
      "Le projeté $H$ s'obtient avec la droite passant par $A$ dirigée par $\\vec{n}$.",
      "Puis $AH = \\|\\overrightarrow{AH}\\|$.",
      `En paramétrant la droite $(AH)$ par $A + k\\vec{n}$ et en injectant dans l'équation du plan, on obtient $k = ${-t}$, d'où $H${V(H)}$ et $\\overrightarrow{AH}${V(n.map((x) => -t * x))}$. Ainsi $AH = \\sqrt{${t * t * nn}}${dist === `\\sqrt{${t * t * nn}}` ? '' : ' = ' + dist}$.`
    );
  },
_xTG2int(tier) {
    let n; let u;
    do { n = this._TGSX_randVec(-3, 3); u = this._TGSX_randVec(-2, 2); } while (n.filter((x) => x !== 0).length < 2 || this._TGSX_dot(n, u) === 0);
    const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const t0 = this.randNonZero(-3, 3);
    const P = A.map((x, i) => x + t0 * u[i]);
    const d = -this._TGSX_dot(n, P);
    const nu = this._TGSX_dot(n, u); const c0 = this._TGSX_dot(n, A) + d;
    return this.makeExact('TG2', tier, 'Intersection d\'une droite et d\'un plan',
      'Déterminer le point d\'intersection d\'une droite et d\'un plan',
      `Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0$ et la droite $\\Delta : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$). Déterminer les coordonnées du point d'intersection de $\\Delta$ et $\\mathcal{P}$.`,
      `(${P.join(';')})`,
      'Remplace $x$, $y$ et $z$ par leurs expressions en fonction de $t$ dans l\'équation du plan.',
      `On obtient une équation du premier degré en $t$ : $${this.poly([[nu, 't'], [c0, '']])} = 0$.`,
      `En remplaçant dans l'équation de $\\mathcal{P}$ : $${this.poly([[nu, 't'], [c0, '']])} = 0$, donc $t = ${t0}$. Le point d'intersection a pour coordonnées $${this._TGSX_vec(P)}$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x;y;z).' });
  },
_xTG2projd(tier) {
    let u;
    do { u = this._TGSX_randVec(-2, 2); } while (u.filter((x) => x !== 0).length < 2);
    let w;
    do { w = this._TGSX_cross(u, this._TGSX_randVec(-1, 1)); } while (w.every((x) => x === 0) || w.some((x) => Math.abs(x) > 4));
    const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
    const t0 = this.randNonZero(-2, 2);
    const H = A.map((x, i) => x + t0 * u[i]); const M = H.map((x, i) => x + w[i]);
    const AM = M.map((x, i) => x - A[i]);
    const V = (z) => this._TGSX_vec(z);
    return this.makeExact('TG2', tier, 'Projeté orthogonal d\'un point sur une droite',
      'Déterminer le projeté orthogonal d\'un point sur une droite de l\'espace',
      `Dans un repère orthonormé, on considère la droite $d : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$) et le point $M${V(M)}$. Déterminer les coordonnées du projeté orthogonal $H$ de $M$ sur $d$.`,
      `(${H.join(';')})`,
      '$H$ est le point de $d$ tel que $\\overrightarrow{HM}$ soit orthogonal au vecteur directeur $\\vec{u}$ : écris $H$ en fonction de $t$, puis résous $\\overrightarrow{HM} \\cdot \\vec{u} = 0$.',
      `Avec $A${V(A)}$ et $\\vec{u}${V(u)}$ : $\\overrightarrow{AM} \\cdot \\vec{u} = ${this._TGSX_dot(AM, u)}$ et $\\|\\vec{u}\\|^2 = ${this._TGSX_dot(u, u)}$.`,
      `Un point de $d$ s'écrit $H = A + t\\vec{u}$ avec $A${V(A)}$ et $\\vec{u}${V(u)}$. $\\overrightarrow{HM} \\cdot \\vec{u} = \\overrightarrow{AM} \\cdot \\vec{u} - t\\|\\vec{u}\\|^2 = ${this._TGSX_dot(AM, u)} - ${this._TGSX_dot(u, u)}t = 0$, donc $t = ${t0}$ et $H${V(H)}$. Vérification : $\\overrightarrow{HM}${V(w)}$ et $\\overrightarrow{HM} \\cdot \\vec{u} = 0$.`,
      { instruction: 'Saisir les coordonnées sous la forme (x;y;z).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TG2: { 3: ['_xTG2int'], 4: ['_xTG2projd'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TG2() {
      const n = [rnd(1, 4), rnd(-4, 4, [0]), rnd(1, 4)], p = [rnd(1, 5), rnd(1, 4), rnd(-3, 5, [0])], S = n[0] * p[0] + n[1] * p[1] + n[2] * p[2];
      if (S === 0) return this.erreur_TG2();
      const tete = (n[0] === 1 ? 'x' : `${n[0]}x`) + ` ${G.formatSignedTerm(n[1], 'y')} ${G.formatSignedTerm(n[2], 'z')}`;
      return {
        type: 'relations', sujet: 'équation d\'un plan', intro: `Un plan a pour vecteur normal $\\vec{n}(${n.join(' ; ')})$ et passe par $A(${p.join(' ; ')})$. ${nom()} cherche son équation $${tete} + d = 0$.`, fausse: 3, v: { d: -S },
        lignes: [`$${n[0]} \\times ${p[0]} ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1])} \\times ${p[1]} + ${n[2]} \\times ${par(p[2])} + d = 0$`, `$${S} + d = 0$`, `$d = ${S}$`],
        pourquoi: `Pour isoler $d$, on soustrait $${S}$ aux deux membres : $d$ est l'**opposé** de $${S}$.`,
        correction: `$d = ${-S}$, et le plan a pour équation $${tete} ${pm(-S)} = 0$.`,
        demande: 'Combien vaut $d$ ?', reponse: -S, cible: 'd',
        indice: 'Vérifie que les coordonnées de $A$ satisfont l\'équation obtenue.', indice2: 'Deux nombres dont la somme est nulle sont opposés.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const arrow = (x1, y1, x2, y2, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 11 * Math.cos(a + t))},${R(y2 - 11 * Math.sin(a + t))}`;
    return `${L(x1, y1, x2, y2, { c, w: 2.6 })}<polygon points="${R(x2)},${R(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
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
schema_TG2(tier) {
      if (tier > 3) return null;
      const a = rnd(2, 6), sub = (p, q) => CUBE[q].map((v, i) => v - CUBE[p][i]), K = Object.keys(CUBE);
      const o = pick(K), p = pick(K.filter((k) => k !== o)), q = pick(K.filter((k) => k !== o && k !== p)), u = sub(o, p), v = sub(o, q), d = u.reduce((s, x, i) => s + x * v[i], 0);
      const lu = u.reduce((s, x) => s + x * x, 0), lv = v.reduce((s, x) => s + x * x, 0);
      if ((tier === 1 && lu + lv > 3) || (tier > 1 && lu + lv < 3)) return this.schema_TG2(tier);
      const [ox, oy] = pos(CUBE[o]), [px, py] = pos(CUBE[p]), [qx, qy] = pos(CUBE[q]);
      const fig = cube(`Cube ABCDEFGH d'arête ${a}. Vecteurs ${o}${p} et ${o}${q}.`, arrow(ox, oy, px, py, BLUE) + arrow(ox, oy, qx, qy, RED));
      return exo({
        title: 'Produit scalaire dans un cube', skill: 'Calculer un produit scalaire dans l\'espace à partir d\'une figure',
        statement: `${fig}$ABCDEFGH$ est un cube d'arête $${a}$. Calculer $\\overrightarrow{${o}${p}} \\cdot \\overrightarrow{${o}${q}}$.`, answer: String(d * a * a),
        hint1: 'Décompose chaque vecteur le long des arêtes du cube, avec la relation de Chasles.', hint2: 'Deux arêtes perpendiculaires ont un produit scalaire nul ; une arête par elle-même donne le carré de sa longueur.',
        solution: `Dans le repère orthonormé porté par les arêtes issues de $A$, l'unité étant $1$ : $\\overrightarrow{${o}${p}}(${u.map((x) => x * a).join(' ; ')})$ et $\\overrightarrow{${o}${q}}(${v.map((x) => x * a).join(' ; ')})$.\n\nLe produit scalaire est $${u.map((x, i) => `${x * a < 0 ? `(${x * a})` : x * a} \\times ${v[i] * a < 0 ? `(${v[i] * a})` : v[i] * a}`).join(' + ')} = ${d * a * a}$.${d === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TG2"] = "d78987";
