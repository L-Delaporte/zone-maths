// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_CMP(tier) {
    const r = Math.random();
    if (tier === 1) {
      if (r < 0.3) return this._L1CMP_sqrt();
      if (r < 0.6) return this._L1CMP_pow();
    } else if (tier === 2) {
      if (r < 0.35) return this._L1CMP_div();
      if (r < 0.55) return this._L1CMP_deg3();
    } else if (tier === 3) {
      if (r < 0.3) return this._L1CMP_pgcd();
      if (r < 0.6) return this._L1CMP_eq2();
    } else if (r < 0.25) {
      return this._L1CMP_reste();
    } else if (r < 0.5) {
      return this._L1CMP_realpoly();
    }
    return this._L1CMP_legacy(tier);
  },
_L1cx(a, b) {
    if (b === 0) return String(a);
    const ib = b === 1 ? 'i' : b === -1 ? '-i' : `${b}i`;
    if (a === 0) return ib;
    return `${a} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`}`;
  },
_L1CMP_sqrt() {
    let p; let q;
    do { p = this.randInt(1, 6); q = this.randNonZero(-6, 6); } while (p === Math.abs(q));
    const A = p * p - q * q; const B = 2 * p * q;
    const z = this._L1cx(A, B);
    const pm = (a, b) => `$\\pm(${this._L1cx(a, b)})$`;
    return this._L1x(this.makeMcq(
      'L1-CMP', 1, "Racines carrées d'un nombre complexe",
      'Déterminer les racines carrées d\'un complexe sous forme algébrique',
      `Déterminer les racines carrées dans $\\mathbb{C}$ de $Z = ${z}$, c'est-à-dire les complexes $w = a + ib$ tels que $w^2 = Z$.`,
      pm(p, q),
      [pm(Math.abs(q), q > 0 ? p : -p), pm(p, -q), pm(q, p), pm(A, B / 2), pm(p + 1, q)],
      'Écris $w = a + ib$ : $w^2 = Z$ donne $a^2 - b^2 = \\text{Re}(Z)$ et $2ab = \\text{Im}(Z)$.',
      'Ajoute l\'égalité des modules : $a^2 + b^2 = |Z|$.',
      `$|Z| = \\sqrt{${A * A} + ${B * B}} = ${p * p + q * q}$. On résout $a^2 - b^2 = ${A}$, $a^2 + b^2 = ${p * p + q * q}$ : $a^2 = ${p * p}$ et $b^2 = ${q * q}$. Comme $2ab = ${B} ${B > 0 ? '> 0' : '< 0'}$, $a$ et $b$ sont de ${B > 0 ? 'même signe' : 'signes contraires'} : les racines carrées de $Z$ sont $\\pm(${this._L1cx(p, q)})$.`
    ), `(${p};${q})`, "Saisir (a ; b) pour la racine carrée a + ib de partie réelle positive, par exemple (2;-3).");
  },
_L1CMP_pow() {
    const mul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
    const pw = (u, n) => { let r = [1, 0]; for (let k = 0; k < n; k++) r = mul(r, u); return r; };
    const unit = this.randInt(0, 2) > 0;
    let z; let n; let sol;
    if (unit) {
      z = [this.randChoice([1, -1]), this.randChoice([1, -1])];
      n = this.randInt(4, 12);
      const k = z[0] === 1 ? (z[1] === 1 ? 1 : -1) : (z[1] === 1 ? 3 : -3);
      const ex = (m) => { const g = this.gcd(Math.abs(m), 4) || 4; const nu = Math.abs(m) / g; const de = 4 / g; const sg = m < 0 ? '-' : ''; if (m === 0) return 'e^{0}'; if (de === 1) return `e^{${sg}${nu === 1 ? '' : nu}i\\pi}`; return `e^{${sg}i\\frac{${nu === 1 ? '' : nu}\\pi}{${de}}}`; };
      let m = ((k * n) % 8 + 8) % 8; if (m > 4) m -= 8;
      const w = pw(z, n);
      const mod = n % 2 === 0 ? `${2 ** (n / 2)}` : `${2 ** ((n - 1) / 2) === 1 ? '' : 2 ** ((n - 1) / 2)}\\sqrt{2}`;
      sol = `$${this._L1cx(z[0], z[1])} = \\sqrt{2}\\,${ex(k)}$, donc $(${this._L1cx(z[0], z[1])})^{${n}} = (\\sqrt{2})^{${n}}\\,${ex(k * n)} = ${mod}\\,${ex(m)} = ${this._L1cx(w[0], w[1])}$`;
    } else {
      z = [this.randNonZero(-3, 3), this.randNonZero(-3, 3)];
      n = this.randChoice([2, 3]);
      const z2 = mul(z, z);
      sol = n === 2
        ? `$(${this._L1cx(z[0], z[1])})^2 = ${z[0] * z[0]} ${2 * z[0] * z[1] < 0 ? '-' : '+'} ${Math.abs(2 * z[0] * z[1])}i ${z[1] * z[1] ? '-' : '+'} ${z[1] * z[1]} = ${this._L1cx(z2[0], z2[1])}$ (car $i^2 = -1$)`
        : `$(${this._L1cx(z[0], z[1])})^2 = ${this._L1cx(z2[0], z2[1])}$, puis $(${this._L1cx(z[0], z[1])})^3 = (${this._L1cx(z2[0], z2[1])})(${this._L1cx(z[0], z[1])}) = ${this._L1cx(...pw(z, 3))}$`;
    }
    const w = pw(z, n);
    const C = (a, b) => `$(${this._L1cx(z[0], z[1])})^{${n}} = ${this._L1cx(a, b)}$`;
    const wc = pw([z[0], -z[1]], n);
    return this._L1x(this.makeMcq(
      'L1-CMP', 1, "Forme algébrique d'une puissance",
      'Passer de la forme exponentielle à la forme algébrique',
      `Donner la forme algébrique de $(${this._L1cx(z[0], z[1])})^{${n}}$.`,
      C(w[0], w[1]),
      [C(wc[0], wc[1]), C(w[1], w[0]), C(-w[0], -w[1]), C(w[0], -w[1]), C(-w[1], -w[0]), C(2 * w[0], 2 * w[1])],
      unit ? 'Écris le nombre sous forme exponentielle $re^{i\\theta}$ puis utilise $(re^{i\\theta})^n = r^n e^{in\\theta}$.' : 'Développe à l\'aide des identités remarquables (ou du binôme de Newton) en utilisant $i^2 = -1$.',
      unit ? 'Le module vaut $\\sqrt{2}$ et l\'argument est un multiple impair de $\\frac{\\pi}{4}$.' : 'Pour une puissance $3$, calcule d\'abord le carré puis multiplie par le nombre.',
      `${sol}.`
    ), `(${w[0]};${w[1]})`, 'Saisir (a ; b) pour la forme algébrique a + ib, par exemple (-4;0).');
  },
_L1CMP_div() {
    const mulP = (P, Q) => { const r = new Array(P.length + Q.length - 1).fill(0); P.forEach((a, i) => Q.forEach((b, j) => { r[i + j] += a * b; })); return r; };
    const addP = (P, Q) => { const n = Math.max(P.length, Q.length); const r = []; for (let k = 0; k < n; k++) r.push((P[P.length - n + k] || 0) + (Q[Q.length - n + k] || 0)); return r; };
    const B = [1, this.randInt(-3, 3), this.randNonZero(-4, 4)];
    const Q = this.randInt(0, 1) ? [1, this.randInt(-3, 3)] : [this.randChoice([1, 2]), this.randInt(-3, 3), this.randInt(-3, 3)];
    let Rm; do { Rm = [this.randInt(-5, 5), this.randInt(-5, 5)]; } while (Rm[0] === 0 && Rm[1] === 0);
    const A = addP(mulP(B, Q), Rm);
    const P = (c) => this.polyX(c, 'X');
    const askR = this.randInt(0, 2) > 0;
    const target = askR ? Rm : Q;
    const lbl = askR ? 'R' : 'Q';
    const opt = (c) => `$${lbl}(X) = ${P(c)}$`;
    const wrongR = addP(Rm, [0, B[2]]);
    const dist = askR
      ? [opt([-Rm[0], -Rm[1]]), opt([Rm[1], Rm[0]]), opt(wrongR), opt([Rm[0], Rm[1] + 1])]
      : [opt(Q.map((c, k) => (k === Q.length - 1 ? c + 1 : c))), opt(Q.map((c, k) => (k ? -c : c))), opt([...Q.slice(0, -1), Q[Q.length - 1] - B[1]]), opt(Q.map((c, k) => (k === Q.length - 1 ? c - 1 : c))), opt([...Q.slice(0, -1), Q[Q.length - 1] + B[1]]), opt(Q.map((c, k) => (k === 0 ? c : c + 2)))];
    const inst = `Écrire $${lbl}(X)$ sous forme développée et réduite.`;
    return this._L1x(this.makeMcq(
      'L1-CMP', 2, 'Division euclidienne de polynômes',
      'Effectuer la division euclidienne de polynômes',
      `Effectuer la division euclidienne de $A(X) = ${P(A)}$ par $B(X) = ${P(B)}$ : on écrit $A = BQ + R$ avec $\\deg R < 2$. Déterminer ${askR ? 'le reste $R$' : 'le quotient $Q$'}.`,
      opt(target), dist,
      'Divise le terme de plus haut degré de $A$ par celui de $B$ pour obtenir le premier terme du quotient, puis soustrais.',
      `Le quotient est de degré $${A.length - 3}$ ; on s'arrête lorsque le reste est de degré strictement inférieur à $2$.`,
      `La division donne $Q(X) = ${P(Q)}$ et $R(X) = ${P(Rm)}$. Vérification : $B(X)Q(X) = ${P(mulP(B, Q))}$, et en ajoutant $R(X)$ on retrouve $A(X) = ${P(A)}$.`
    ), this.polyPlain(target, 'X'), inst, 'developpement');
  },
_L1CMP_deg3() {
    let r1; let r2; let r3;
    do { r1 = this.randChoice([1, -1, 2, -2]); r2 = this.randNonZero(-5, 5); r3 = this.randNonZero(-5, 5); } while (new Set([r1, r2, r3]).size < 3);
    const c2 = -(r1 + r2 + r3); const c1 = r1 * r2 + r1 * r3 + r2 * r3; const c0 = -r1 * r2 * r3;
    const P = this.polyX([1, c2, c1, c0], 'X');
    const F = (a, b, c) => `$${[a, b, c].sort((u, v) => u - v).map((x) => this._L1fac(x)).join('')}$`;
    const quo = this.polyX([1, c2 + r1, c1 + r1 * (c2 + r1)], 'X');
    const sorted = [r1, r2, r3].sort((u, v) => u - v);
    return this._L1x(this.makeMcq(
      'L1-CMP', 2, "Factorisation d'un polynôme de degré 3 scindé",
      'Factoriser un polynôme de degré 3 à racines entières',
      `Factoriser complètement dans $\\mathbb{R}[X]$ le polynôme $P(X) = ${P}$, sachant que $${r1}$ est une racine évidente.`,
      F(r1, r2, r3),
      [F(-r1, -r2, -r3), F(r1, -r2, -r3), F(r1, r2, -r3), F(-r1, r2, r3), F(r1, r1, r2 === -r1 ? r3 : r2)],
      `Effectue la division euclidienne de $P(X)$ par $${this._L1fac(r1)}$ (ou identifie les coefficients).`,
      'Factorise ensuite le quotient du second degré à l\'aide de son discriminant ou de la somme et du produit des racines.',
      `$P(${r1}) = 0$ et la division de $P$ par $${this._L1fac(r1)}$ donne $P(X) = ${this._L1fac(r1)}(${quo})$. Le quotient a pour racines $${r2}$ et $${r3}$ (somme $${r2 + r3}$, produit $${r2 * r3}$), d'où $P(X) = ${F(r1, r2, r3).slice(1, -1)}$.`
    ), sorted.map((x) => this._L1fac(x).replace(/ /g, '')).join(''), 'Écrire la factorisation complète de $P(X)$ en produit de facteurs du premier degré.', 'factorisation');
  },
_L1CMP_pgcd() {
    const rs = this.shuffleArray([-4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 4);
    const [a, b, c, d] = rs;
    const prod3 = (x, y, z) => this.polyX([1, -(x + y + z), x * y + x * z + y * z, -x * y * z], 'X');
    const G = (x, y) => `$\\text{pgcd}(P, Q) = ${this.polyX([1, -(x + y), x * y], 'X')}$`;
    return this._L1x(this.makeMcq(
      'L1-CMP', 3, 'PGCD de deux polynômes',
      'Effectuer la division euclidienne de polynômes et calculer un pgcd',
      `Soient $P(X) = ${prod3(a, b, c)}$ et $Q(X) = ${prod3(a, b, d)}$. Sachant que $${a}$ et $${b}$ sont racines communes, déterminer le pgcd unitaire de $P$ et $Q$.`,
      G(a, b),
      [G(-a, -b), G(a, c), `$\\text{pgcd}(P, Q) = ${this._L1fac(a)}$`, `$\\text{pgcd}(P, Q) = 1$`, G(c, d)],
      'Le pgcd unitaire de deux polynômes scindés est le produit des facteurs $(X - r)$ communs (avec la plus petite multiplicité).',
      `Factorise $P$ et $Q$ : chacun a une troisième racine, différente pour les deux polynômes (utilise la somme des racines).`,
      `Somme des racines : $P$ a pour racines $${a}$, $${b}$ et $${c}$ ; $Q$ a pour racines $${a}$, $${b}$ et $${d}$. Donc $P = ${this._L1fac(a)}${this._L1fac(b)}${this._L1fac(c)}$, $Q = ${this._L1fac(a)}${this._L1fac(b)}${this._L1fac(d)}$ et $\\text{pgcd}(P, Q) = ${this._L1fac(a)}${this._L1fac(b)} = ${this.polyX([1, -(a + b), a * b], 'X')}$ (on peut aussi l'obtenir par l'algorithme d'Euclide).`
    ), this.polyPlain([1, -(a + b), a * b], 'X'), 'Écrire le pgcd unitaire sous forme développée et réduite.', 'developpement');
  },
_L1CMP_eq2() {
    let z1; let z2;
    do { z1 = [this.randInt(-3, 3), this.randInt(-3, 3)]; z2 = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while ((z1[0] === z2[0] && z1[1] === z2[1]) || (z1[1] === 0 && z2[1] === 0) || z1[1] === -z2[1]);
    if (z2[0] > z1[0] || (z2[0] === z1[0] && z2[1] > z1[1])) [z1, z2] = [z2, z1];
    const S = [z1[0] + z2[0], z1[1] + z2[1]];
    const Pr = [z1[0] * z2[0] - z1[1] * z2[1], z1[0] * z2[1] + z1[1] * z2[0]];
    const D = [(z1[0] - z2[0]) ** 2 - (z1[1] - z2[1]) ** 2, 2 * (z1[0] - z2[0]) * (z1[1] - z2[1])];
    const delta = [z1[0] - z2[0], z1[1] - z2[1]];
    const term = (c, v) => { if (c[0] === 0 && c[1] === 0) return ''; const s = this._L1cx(c[0], c[1]); const simple = c[0] === 0 || c[1] === 0; if (simple) { const neg = s.startsWith('-'); const body = neg ? s.slice(1) : s; return ` ${neg ? '-' : '+'} ${body === '1' && v ? '' : body}${v}`; } return ` + (${s})${v}`; };
    const zt = S[0] !== 0 && S[1] !== 0 ? ` - (${this._L1cx(S[0], S[1])})z` : term([-S[0], -S[1]], 'z');
    const eq = `z^2${zt}${term(Pr, '')} = 0`;
    const sol = (u, v) => `$z_1 = ${this._L1cx(u[0], u[1])}$ et $z_2 = ${this._L1cx(v[0], v[1])}$`;
    return this._L1x(this.makeMcq(
      'L1-CMP', 3, 'Équation du second degré dans C',
      'Résoudre une équation du second degré à coefficients complexes',
      `Résoudre dans $\\mathbb{C}$ l'équation $${eq}$.`,
      sol(z1, z2),
      [sol([-z1[0], -z1[1]], [-z2[0], -z2[1]]), sol([z1[0], -z1[1]], [z2[0], -z2[1]]), sol([z1[1], z1[0]], [z2[1], z2[0]]), sol([S[0], S[1]], [0, 0])],
      'Calcule le discriminant $\\Delta = b^2 - 4ac$ (c\'est un nombre complexe).',
      'Cherche une racine carrée $\\delta$ de $\\Delta$ (avec $a^2 - b^2$, $2ab$ et le module), puis $z = \\frac{-b \\pm \\delta}{2}$.',
      `$\\Delta = ${this._L1cx(D[0], D[1])}$, dont une racine carrée est $\\delta = ${this._L1cx(delta[0], delta[1])}$ (on vérifie $\\delta^2 = \\Delta$). Les solutions sont $\\frac{${this._L1cx(S[0], S[1])} \\pm \\delta}{2}$, soit ${sol(z1, z2)} (somme $${this._L1cx(S[0], S[1])}$, produit $${this._L1cx(Pr[0], Pr[1])}$).`
    ), `(${z1[0]};${z1[1]};${z2[0]};${z2[1]})`, 'Saisir (a ; b ; c ; d) où $z_1 = a + ib$ et $z_2 = c + id$, $z_1$ étant la solution de plus grande partie réelle (puis de plus grande partie imaginaire), par exemple (2;1;-1;3).');
  },
_L1CMP_reste() {
    const a = this.randChoice([1, 1, 2, -1, -2]);
    const n = this.randInt(3, 8);
    const al = n * a ** (n - 1); const be = (1 - n) * a ** n;
    const Rs = (x, y) => `$R(X) = ${this.poly([[x, 'X'], [y, '']])}$`;
    return this._L1x(this.makeMcq(
      'L1-CMP', 4, 'Reste d\'une division euclidienne par un carré',
      'Calculer le reste par dérivation ou formule de Taylor',
      `Déterminer le reste $R$ de la division euclidienne de $A(X) = X^{${n}}$ par $B(X) = ${this._L1fac(a)}^2$ dans $\\mathbb{R}[X]$.`,
      Rs(al, be),
      [Rs(al, -be), Rs(n, 1 - n), Rs(a ** n, 0), Rs(al, be + a ** n), Rs((n - 1) * a ** (n - 1), be)],
      'Comme $\\deg B = 2$, le reste s\'écrit $R(X) = \\alpha X + \\beta$ : écris $X^n = B(X)Q(X) + \\alpha X + \\beta$.',
      `Évalue cette égalité en $X = ${a}$, puis dérive-la et évalue encore en $X = ${a}$ (racine double de $B$).`,
      `En $X = ${a}$ : $${this.paren(a)}^{${n}} = ${a ** n} = ${this.coefStr(a, '\\alpha')} + \\beta$. En dérivant : $${n}X^{${n - 1}} = (BQ)'(X) + \\alpha$ et $(BQ)'(${a}) = 0$ car $${a}$ est racine double de $B$, d'où $\\alpha = ${n} \\times ${this.paren(a)}^{${n - 1}} = ${al}$ et $\\beta = ${a ** n} - ${this.paren(a * al)} = ${be}$. Ainsi ${Rs(al, be)}.`
    ), this.polyPlain([al, be], 'X'), 'Écrire $R(X)$ sous forme développée et réduite.', 'developpement');
  },
_L1CMP_realpoly() {
    const p = this.randInt(-3, 3); const q = this.randInt(1, 3); const r = this.randInt(-4, 4);
    const s2 = -2 * p; const s0 = p * p + q * q;
    const co = [s2 - r, s0 - r * s2, -r * s0];
    const z = this._L1cx(p, q);
    const Pt = (c) => `$${this.polyX([1, ...c], 'X')}$`;
    const s0b = p * p - q * q;
    return this._L1x(this.makeMcq(
      'L1-CMP', 4, 'Polynôme réel de racine complexe donnée',
      'Factoriser un polynôme en produit d\'irréductibles dans R[X] et C[X]',
      `Déterminer le polynôme unitaire $P \\in \\mathbb{R}[X]$ de degré $3$ admettant $${z}$ et $${r}$ pour racines.`,
      Pt(co),
      [Pt([s2 - r, s0b - r * s2, -r * s0b]), Pt([-s2 - r, s0 + r * s2, -r * s0]), Pt([s2 + r, s0 + r * s2, r * s0]), Pt([co[0], co[1], -co[2]])],
      `Un polynôme à coefficients réels qui admet $${z}$ pour racine admet aussi son conjugué $${this._L1cx(p, -q)}$.`,
      `Calcule d'abord $(X - (${z}))(X - (${this._L1cx(p, -q)})) = X^2 - 2\\text{Re}(z)X + |z|^2$, puis multiplie par $${this._L1fac(r)}$.`,
      `$P$ étant réel, $\\overline{${z}} = ${this._L1cx(p, -q)}$ est aussi racine, et $P$ est unitaire de degré $3$ : $P(X) = (${this.polyX([1, s2, s0], 'X')})${this._L1fac(r)} = ${this.polyX([1, ...co], 'X')}$. Dans $\\mathbb{R}[X]$, le facteur $${this.polyX([1, s2, s0], 'X')}$ est irréductible (discriminant $${-4 * q * q} < 0$).`
    ), this.polyPlain([1, ...co], 'X'), 'Écrire $P(X)$ sous forme développée et réduite.', 'developpement');
  },
_L1CMP_legacy(tier) {
    if (tier === 1) {
      const variant = this.randChoice(['u5', 'u4_alg', 'u3_alg', 'u6_exp', 'sum_without_1', 'prod_all', 'sum_all']);
      if (variant === 'u5') {
        return this.makeMcq(
          'L1-CMP', 1, "Racines 5-ièmes de l'unité (groupe $\\mathbb{U}_5$)",
          "Déterminer les racines n-ièmes de l'unité dans $\\mathbb{C}$",
          "Quelles sont les 5 racines 5-ièmes de l'unité dans $\\mathbb{C}$ (éléments du sous-groupe $\\mathbb{U}_5$) ?",
          "$\\left\\{ e^{i \\frac{2k\\pi}{5}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4\\} \\right\\}$",
          [
            "$\\left\\{ e^{i \\frac{k\\pi}{5}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4\\} \\right\\}$",
            "$\\left\\{ e^{i \\frac{2k\\pi}{5}} \\;\\middle|\\; k \\in \\{1, 2, 3, 4, 5\\} \\right\\} \\cup \\{0\\}$",
            "$\\{1, -1, i, -i, 0\\}$"
          ],
          "Les racines $n$-ièmes de l'unité sont les solutions de l'équation $z^n = 1$.",
          "Elles s'écrivent sous forme exponentielle $\\omega_k = e^{i \\frac{2k\\pi}{n}}$ pour $k \\in \\{0, 1, \\dots, n-1\\}$.",
          "L'équation $z^5 = 1$ admet dans $\\mathbb{C}$ exactement 5 solutions distinctes données par $\\omega_k = e^{i \\frac{2k\\pi}{5}}$ pour $k \\in \\{0, 1, 2, 3, 4\\}$. Elles forment les sommets d'un pentagone régulier inscrit dans le cercle trigonométrique."
        );
      } else if (variant === 'u4_alg') {
        return this.makeMcq(
          'L1-CMP', 1, "Racines 4-ièmes de l'unité sous forme algébrique",
          "Calculer les éléments du groupe $\\mathbb{U}_4$",
          "Quel est l'ensemble $\\mathbb{U}_4$ des racines 4-ièmes de l'unité sous forme algébrique ?",
          "$\\{1, i, -1, -i\\}$",
          [
            "$\\{1, -1\\}$",
            "$\\{1, i, -1\\}$",
            "$\\{1, i, -1, -i, 0\\}$"
          ],
          "Résous l'équation $z^4 = 1$ en factorisant $z^4 - 1 = (z^2 - 1)(z^2 + 1)$.",
          "$z^2 = 1 \\implies z = \\pm 1$ et $z^2 = -1 \\implies z = \\pm i$.",
          "On a $z^4 - 1 = (z^2 - 1)(z^2 + 1) = (z - 1)(z + 1)(z - i)(z + i)$. Les 4 racines sont donc $1, i, -1, -i$."
        );
      } else if (variant === 'u3_alg') {
        return this.makeMcq(
          'L1-CMP', 1, "Racines cubiques de l'unité et nombre j",
          "Calculer les racines 3-ièmes de l'unité",
          "Quelles sont les trois racines cubiques de l'unité (groupe $\\mathbb{U}_3$) sous forme algébrique, avec $j = e^{i \\frac{2\\pi}{3}}$ ?",
          "$\\left\\{1, -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}, -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}\\right\\}$",
          [
            "$\\left\\{1, \\frac{1}{2} + i\\frac{\\sqrt{3}}{2}, \\frac{1}{2} - i\\frac{\\sqrt{3}}{2}\\right\\}$",
            "$\\{1, -1, i\\}$",
            "$\\left\\{-1, -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}, -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}\\right\\}$"
          ],
          "Factorise $z^3 - 1 = (z - 1)(z^2 + z + 1)$.",
          "Résous l'équation du second degré $z^2 + z + 1 = 0$ de discriminant $\\Delta = -3$.",
          "Les racines de $z^3 = 1$ sont $1$, $j = e^{i \\frac{2\\pi}{3}} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ et $j^2 = \\bar{j} = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}$."
        );
      } else if (variant === 'u6_exp') {
        return this.makeMcq(
          'L1-CMP', 1, "Racines 6-ièmes de l'unité",
          "Déterminer les éléments du groupe $\\mathbb{U}_6$",
          "Quelles sont les 6 racines 6-ièmes de l'unité dans $\\mathbb{C}$ sous forme exponentielle ?",
          "$\\left\\{ e^{i \\frac{k\\pi}{3}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4, 5\\} \\right\\}$",
          [
            "$\\left\\{ e^{i \\frac{2k\\pi}{3}} \\;\\middle|\\; k \\in \\{0, 1, 2\\} \\right\\}$",
            "$\\left\\{ e^{i \\frac{k\\pi}{6}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4, 5\\} \\right\\}$",
            "$\\{1, -1, i, -i, j, j^2\\}$"
          ],
          "Applique la formule générale $\\omega_k = e^{i \\frac{2k\\pi}{n}}$ pour $n = 6$.",
          "Remarque que $\\frac{2k\\pi}{6} = \\frac{k\\pi}{3}$.",
          "Pour $n = 6$, les racines sont $\\omega_k = e^{i \\frac{2k\\pi}{6}} = e^{i \\frac{k\\pi}{3}}$ pour $k \\in \\{0, 1, 2, 3, 4, 5\\}$."
        );
      } else if (variant === 'sum_without_1') {
        const n = this.randInt(3, 8);
        return this.makeMcq(
          'L1-CMP', 1, "Somme des racines n-ièmes privées de 1",
          "Calculer une somme géométrique sur $\\mathbb{U}_n$",
          `Pour $n = ${n}$, que vaut la somme des racines $${n}$-ièmes de l'unité différentes de 1 : $S' = \\sum_{k=1}^{${n-1}} e^{i \\frac{2k\\pi}{${n}}}$ ?`,
          "$-1$",
          ["$0$", "$1$", `$${n-1}$`],
          "La somme de toutes les racines $n$-ièmes (y compris pour $k=0$) est nulle.",
          "Ici, la somme commence à $k=1$, donc le terme pour $k=0$ ($e^0 = 1$) est retiré.",
          `On a $\\sum_{k=0}^{${n-1}} e^{i \\frac{2k\\pi}{${n}}} = 0 \\iff 1 + \\sum_{k=1}^{${n-1}} e^{i \\frac{2k\\pi}{${n}}} = 0 \\iff S' = -1$.`
        );
      } else if (variant === 'prod_all') {
        const n = this.randChoice([3, 4, 5, 6, 7]);
        const prod = (n % 2 === 0) ? -1 : 1;
        return this.makeMcq(
          'L1-CMP', 1, "Produit des racines n-ièmes de l'unité",
          "Propriétés multiplicatives de $\\mathbb{U}_n$",
          `Pour $n = ${n}$, que vaut le produit des $${n}$ racines $${n}$-ièmes de l'unité : $P = \\prod_{k=0}^{${n-1}} e^{i \\frac{2k\\pi}{${n}}}$ ?`,
          `$${prod}$`,
          [`$${-prod}$`, "$0$", `$${n}$`],
          "Additionne les exposants dans le produit d'exponentielles.",
          "$\\sum_{k=0}^{n-1} k = \\frac{n(n-1)}{2}$.",
          `Le produit vaut $P = e^{i \\frac{2\\pi}{${n}} \\sum_{k=0}^{${n-1}} k} = e^{i \\frac{2\\pi}{${n}} \\frac{${n}(${n-1})}{2}} = e^{i (${n-1})\\pi} = (-1)^{${n-1}} = ${prod}$.`
        );
      } else {
        const n = this.randInt(3, 8);
        return this.makeMcq(
          'L1-CMP', 1, "Somme totale des racines n-ièmes de l'unité",
          "Calculer la somme des éléments du groupe $\\mathbb{U}_n$",
          `Pour $n = ${n}$, que vaut la somme totale des $${n}$ racines $${n}$-ièmes de l'unité : $S = \\sum_{k=0}^{${n-1}} e^{i \\frac{2k\\pi}{${n}}}$ ?`,
          "$0$",
          ["$1$", `$${n}$`, "$-1$"],
          "C'est la somme des termes d'une suite géométrique de raison $\\omega = e^{i 2\\pi / n} \\neq 1$.",
          "$\\sum_{k=0}^{n-1} \\omega^k = \\frac{1 - \\omega^n}{1 - \\omega}$.",
          `En posant $\\omega = e^{i \\frac{2\\pi}{${n}}}$, on a $\\omega \\neq 1$ et $\\omega^{${n}} = 1$. D'où $S = \\frac{1 - \\omega^{${n}}}{1 - \\omega} = \\frac{1 - 1}{1 - \\omega} = 0$.`
        );
      }
    } else if (tier === 2) {
      const style = this.randChoice(['quad_double_root', 'deg3_double_root', 'charac_double_root', 'deg3_simple_roots', 'quad_complex']);
      if (style === 'quad_double_root') {
        const a = this.randChoice([-4, -3, -2, 2, 3, 4, 5]);
        const b = -2 * a;
        const c = a * a;
        const signB = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const factor = (a > 0) ? `(X - ${a})^2` : `(X + ${Math.abs(a)})^2`;
        const wrongFactor = (a > 0) ? `(X - ${a})(X + ${a})` : `(X + ${Math.abs(a)})(X - ${Math.abs(a)})`;
        return this.makeMcq(
          'L1-CMP', 2, "Polynôme du second degré à racine double",
          "Identifier une racine double et factoriser un carré parfait",
          `Quelle est la factorisation complète dans $\\mathbb{R}[X]$ du polynôme $P(X) = X^2 ${signB}X + ${c}$, et quelle est la multiplicité de sa racine ?`,
          `$${factor}$ ; $${a}$ est une racine double (multiplicité 2)`,
          [
            `$${wrongFactor}$ ; deux racines simples distinctes`,
            `$${factor}$ ; $${a}$ est une racine simple`,
            "Irréductible dans $\\mathbb{R}[X]$"
          ],
          "Calcule le discriminant $\\Delta = b^2 - 4ac$ du trinôme.",
          "Si $\\Delta = 0$, le polynôme admet une unique racine réelle de multiplicité 2.",
          `Le discriminant est $\\Delta = (${b})^2 - 4(1)(${c}) = ${b*b} - ${4*c} = 0$. Il y a donc une unique racine réelle $x_0 = -\\frac{b}{2a} = ${a}$, qui est de multiplicité 2 (racine double). Le polynôme se factorise en $${factor}$.`
        );
      } else if (style === 'deg3_double_root') {
        return this._L1CMP_deg3double(2);
      } else if (style === 'charac_double_root') {
        return this.makeMcq(
          'L1-CMP', 2, "Caractérisation différentielle d'une racine double",
          "Reconnaître les conditions sur les dérivées pour une racine double",
          "Soit $P \\in \\mathbb{K}[X]$ et $a \\in \\mathbb{K}$. Quelle condition nécessaire et suffisante caractérise le fait que $a$ soit une racine de multiplicité exactement 2 (racine double) de $P$ ?",
          "$P(a) = 0$, $P'(a) = 0$ et $P''(a) \\neq 0$",
          [
            "$P(a) = 0$ et $P'(a) = 0$ seulement",
            "$P(a) = 0$ et $P''(a) = 0$",
            "$P'(a) = 0$ et $P''(a) \\neq 0$"
          ],
          "Pense au développement de Taylor du polynôme $P$ en $a$ : $P(X) = \\sum_{k=0}^n \\frac{P^{(k)}(a)}{k!} (X - a)^k$.",
          "Pour que $(X - a)^2$ divise $P$ sans que $(X - a)^3$ ne le divise, les deux premiers termes doivent s'annuler mais pas le troisième.",
          "D'après la formule de Taylor pour les polynômes, $(X - a)^2$ factorise $P$ avec multiplicité exacte 2 si et seulement si $P(a) = 0$, $P'(a) = 0$ et $P''(a) \\neq 0$."
        );
      } else if (style === 'deg3_simple_roots') {
        const r1 = this.randChoice([1, 2]);
        const r2 = r1 + 1;
        const r3 = -(r1 + r2);
        const p = -(r1 * r2 + r1 * r3 + r2 * r3);
        const q = r1 * r2 * r3;
        const polyStr = `X^3 - ${p}X ${q >= 0 ? '- ' + q : '+ ' + Math.abs(q)}`;
        return this.makeMcq(
          'L1-CMP', 2, "Factorisation d'un polynôme de degré 3 scindé",
          "Factoriser un polynôme de degré 3 à racines entières",
          `Factoriser complètement dans $\\mathbb{R}[X]$ le polynôme $P(X) = ${polyStr}$, sachant que $${r1}$ est une racine évidente.`,
          `$(X - ${r1})(X - ${r2})(X + ${Math.abs(r3)})$`,
          [
            `$(X - ${r1})^2 (X - ${r2})$`,
            `$(X - ${r1})(X^2 + ${p})$`,
            `$(X + ${r1})(X + ${r2})(X - ${Math.abs(r3)})$`
          ],
          `Effectue la division euclidienne de $P(X)$ par $X - ${r1}$.`,
          "Puis factorise le quotient du second degré obtenu à l'aide de son discriminant.",
          `La division euclidienne de $P(X)$ par $X - ${r1}$ donne $P(X) = (X - ${r1})(${this.poly([[1, 'X^2'], [r1, 'X'], [-r2 * Math.abs(r3), '']])})$. Les racines du quotient sont $${r2}$ et $${r3}$, d'où $P(X) = (X - ${r1})(X - ${r2})(X + ${Math.abs(r3)})$.`
        );
      } else {
        const a = this.randChoice([1, 4, 9, 16, 25]);
        const sqrtA = Math.sqrt(a);
        return this.makeMcq(
          'L1-CMP', 2, "Factorisation dans $\\mathbb{C}[X]$ vs $\\mathbb{R}[X]$",
          "Factoriser un polynôme quadratique sans racine réelle",
          `Quelle est la décomposition en facteurs irréductibles de $P(X) = X^2 + ${a}$ dans $\\mathbb{C}[X]$ ?`,
          `$(X - ${sqrtA === 1 ? '' : sqrtA}i)(X + ${sqrtA === 1 ? '' : sqrtA}i)$`,
          [
            `$(X - ${sqrtA})(X + ${sqrtA})$`,
            `$(X + ${sqrtA === 1 ? '' : sqrtA}i)^2$`,
            "Irréductible dans $\\mathbb{C}[X]$"
          ],
          "Dans $\\mathbb{C}$, tout polynôme est scindé (théorème de d'Alembert-Gauss).",
          `$X^2 + ${a} = X^2 - (${sqrtA === 1 ? '' : sqrtA}i)^2$.`,
          `Dans $\\mathbb{R}[X]$, $X^2 + ${a}$ est irréductible car $\\Delta = -4(${a}) < 0$. Dans $\\mathbb{C}[X]$, il se scinde en $X^2 - (${sqrtA === 1 ? '' : sqrtA}i)^2 = (X - ${sqrtA === 1 ? '' : sqrtA}i)(X + ${sqrtA === 1 ? '' : sqrtA}i)$.`
        );
      }
    } else if (tier === 3) {
      const p3Variant = this.randChoice(['td_deg3_double', 'td_deg4_bicarre', 'td_deg4_double_double', 'td_deg4_sophie_germain', 'td_deg6', 'td_des_pole_double']);
      if (p3Variant === 'td_deg3_double') {
        return this._L1CMP_deg3double(3);
      } else if (p3Variant === 'td_deg4_bicarre') {
        const deg4BicarreCases = [
          {
            poly: "X^4 - 16",
            root: 2,
            sqRoot: 4,
            distractors: [
              "Dans $\\mathbb{R}[X]$ : $(X - 2)^2 (X + 2)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 2)^4$",
              "Dans $\\mathbb{R}[X]$ : $(X^2 - 4)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 2)(X + 2)(X^2 + 4)$",
              "Dans $\\mathbb{R}[X]$ : $(X - 4)(X + 4)(X^2 + 4)$ ; Dans $\\mathbb{C}[X]$ : $(X - 4)(X + 4)(X - 4i)(X + 4i)$"
            ]
          },
          {
            poly: "X^4 - 1",
            root: 1,
            sqRoot: 1,
            distractors: [
              "Dans $\\mathbb{R}[X]$ : $(X - 1)^2 (X + 1)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 1)^4$",
              "Dans $\\mathbb{R}[X]$ : $(X^2 - 1)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 1)(X + 1)(X^2 + 1)$",
              "Dans $\\mathbb{R}[X]$ : $(X - 1)(X + 1)(X^2 - 1)$ ; Dans $\\mathbb{C}[X]$ : $(X - 1)^2 (X + 1)^2$"
            ]
          },
          {
            poly: "X^4 - 81",
            root: 3,
            sqRoot: 9,
            distractors: [
              "Dans $\\mathbb{R}[X]$ : $(X - 3)^2 (X + 3)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 3)^4$",
              "Dans $\\mathbb{R}[X]$ : $(X^2 - 9)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 3)(X + 3)(X^2 + 9)$",
              "Dans $\\mathbb{R}[X]$ : $(X - 9)(X + 9)(X^2 + 9)$ ; Dans $\\mathbb{C}[X]$ : $(X - 9)(X + 9)(X - 9i)(X + 9i)$"
            ]
          },
          {
            poly: "X^4 - 256",
            root: 4,
            sqRoot: 16,
            distractors: [
              "Dans $\\mathbb{R}[X]$ : $(X - 4)^2 (X + 4)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 4)^4$",
              "Dans $\\mathbb{R}[X]$ : $(X^2 - 16)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 4)(X + 4)(X^2 + 16)$",
              "Dans $\\mathbb{R}[X]$ : $(X - 16)(X + 16)(X^2 + 16)$ ; Dans $\\mathbb{C}[X]$ : $(X - 16)(X + 16)(X - 16i)(X + 16i)$"
            ]
          },
          {
            poly: "X^4 - 625",
            root: 5,
            sqRoot: 25,
            distractors: [
              "Dans $\\mathbb{R}[X]$ : $(X - 5)^2 (X + 5)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 5)^4$",
              "Dans $\\mathbb{R}[X]$ : $(X^2 - 25)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 5)(X + 5)(X^2 + 25)$",
              "Dans $\\mathbb{R}[X]$ : $(X - 25)(X + 25)(X^2 + 25)$ ; Dans $\\mathbb{C}[X]$ : $(X - 25)(X + 25)(X - 25i)(X + 25i)$"
            ]
          }
        ];
        const c = this.randChoice(deg4BicarreCases);
        const realSol = `(X - ${c.root})(X + ${c.root})(X^2 + ${c.sqRoot})`;
        const cplxSol = `(X - ${c.root})(X + ${c.root})(X - ${c.root === 1 ? '' : c.root}i)(X + ${c.root === 1 ? '' : c.root}i)`;
        return this.makeMcq(
          'L1-CMP', 3, "Factorisation de degré 4 dans $\\mathbb{R}[X]$ et $\\mathbb{C}[X]$",
          "Comparer la factorisation en irréductibles dans $\\mathbb{R}[X]$ et $\\mathbb{C}[X]$",
          `Quelle est la décomposition en facteurs irréductibles de $P(X) = ${c.poly}$ dans $\\mathbb{R}[X]$ et dans $\\mathbb{C}[X]$ ?`,
          `Dans $\\mathbb{R}[X]$ : $${realSol}$ ; Dans $\\mathbb{C}[X]$ : $${cplxSol}$`,
          c.distractors,
          `Remarque que $${c.poly} = (X^2)^2 - ${c.sqRoot}^2$, puis applique la différence de deux carrés : $(X^2 - ${c.sqRoot})(X^2 + ${c.sqRoot})$.`,
          `Dans $\\mathbb{R}[X]$, factorise $X^2 - ${c.sqRoot} = (X - ${c.root})(X + ${c.root})$ et conserve $X^2 + ${c.sqRoot}$ qui est irréductible ($\\Delta < 0$). Dans $\\mathbb{C}[X]$, factorise $X^2 + ${c.sqRoot} = (X - ${c.root === 1 ? '' : c.root}i)(X + ${c.root === 1 ? '' : c.root}i)$.`,
          `$${c.poly} = (X^2 - ${c.sqRoot})(X^2 + ${c.sqRoot}) = ${realSol}$. Le facteur $X^2 + ${c.sqRoot}$ n'a aucune racine réelle ($\\Delta = -4(${c.sqRoot}) < 0$), donc il est irréductible dans $\\mathbb{R}[X]$. Dans $\\mathbb{C}[X]$, il se factorise en $(X - ${c.root === 1 ? '' : c.root}i)(X + ${c.root === 1 ? '' : c.root}i)$.`
        );
      } else if (p3Variant === 'td_deg4_double_double') {
        const deg4DoubleDoubleCases = [
          {
            poly: "X^4 - 2X^2 + 1",
            root: 1,
            factor: "(X - 1)^2 (X + 1)^2",
            distractors: [
              "$(X^2 - 1)^2$ (deux racines simples)",
              "$(X - 1)^4$ (une unique racine d'ordre 4)",
              "$(X - 1)(X + 1)(X^2 + 1)$ (racines simples)"
            ]
          },
          {
            poly: "X^4 - 8X^2 + 16",
            root: 2,
            factor: "(X - 2)^2 (X + 2)^2",
            distractors: [
              "$(X^2 - 4)^2$ (deux racines simples)",
              "$(X - 2)^4$ (une unique racine d'ordre 4)",
              "$(X - 2)(X + 2)(X^2 + 4)$ (racines simples)"
            ]
          },
          {
            poly: "X^4 - 18X^2 + 81",
            root: 3,
            factor: "(X - 3)^2 (X + 3)^2",
            distractors: [
              "$(X^2 - 9)^2$ (deux racines simples)",
              "$(X - 3)^4$ (une unique racine d'ordre 4)",
              "$(X - 3)(X + 3)(X^2 + 9)$ (racines simples)"
            ]
          },
          {
            poly: "X^4 - 32X^2 + 256",
            root: 4,
            factor: "(X - 4)^2 (X + 4)^2",
            distractors: [
              "$(X^2 - 16)^2$ (deux racines simples)",
              "$(X - 4)^4$ (une unique racine d'ordre 4)",
              "$(X - 4)(X + 4)(X^2 + 16)$ (racines simples)"
            ]
          },
          {
            poly: "X^4 - 50X^2 + 625",
            root: 5,
            factor: "(X - 5)^2 (X + 5)^2",
            distractors: [
              "$(X^2 - 25)^2$ (deux racines simples)",
              "$(X - 5)^4$ (une unique racine d'ordre 4)",
              "$(X - 5)(X + 5)(X^2 + 25)$ (racines simples)"
            ]
          }
        ];
        const c = this.randChoice(deg4DoubleDoubleCases);
        return this.makeMcq(
          'L1-CMP', 3, "Polynôme de degré 4 à deux racines doubles",
          "Identifier des racines doubles dans un polynôme de degré 4",
          `Factoriser complètement le polynôme $P(X) = ${c.poly}$ dans $\\mathbb{R}[X]$ et préciser la multiplicité de ses racines :`,
          `$${c.factor}$ (deux racines doubles : $${c.root}$ et $-${c.root}$)`,
          c.distractors,
          "Reconnais une identité remarquable de la forme $(X^2 - a^2)^2$.",
          "Factorise ensuite la différence de carrés à l'intérieur de la puissance.",
          `On reconnaît $${c.poly} = (X^2 - ${c.root * c.root})^2 = [(X - ${c.root})(X + ${c.root})]^2 = ${c.factor}$. Les racines $${c.root}$ et $-${c.root}$ sont donc toutes les deux des racines de multiplicité 2 (racines doubles).`
        );
      } else if (p3Variant === 'td_deg4_sophie_germain') {
        const sophieGermainCases = [
          {
            poly: "X^4 + X^2 + 1",
            completion: "X^4 + X^2 + 1 = (X^4 + 2X^2 + 1) - X^2 = (X^2 + 1)^2 - X^2",
            ans: "$(X^2 - X + 1)(X^2 + X + 1)$",
            distractors: [
              "$(X^2 + 1)^2$",
              "$(X^2 + X - 1)(X^2 - X - 1)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + X^2 + 1 = (X^4 + 2X^2 + 1) - X^2 = (X^2 + 1)^2 - X^2$.",
            hint2: "Applique ensuite l'identité remarquable $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 1$ et $B = X$, puis vérifie que les discriminants $\\Delta$ des deux trinômes sont strictement négatifs.",
            sol: "On écrit $X^4 + X^2 + 1 = (X^2 + 1)^2 - X^2 = (X^2 + 1 - X)(X^2 + 1 + X) = (X^2 - X + 1)(X^2 + X + 1)$. Pour les deux trinômes, le discriminant est $\\Delta = 1 - 4 = -3 < 0$, ce qui garantit leur irréductibilité dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 4",
            completion: "X^4 + 4 = (X^4 + 4X^2 + 4) - 4X^2 = (X^2 + 2)^2 - (2X)^2",
            ans: "$(X^2 - 2X + 2)(X^2 + 2X + 2)$",
            distractors: [
              "$(X^2 + 2)^2$",
              "$(X^2 - 2)(X^2 + 2)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 4 = (X^4 + 4X^2 + 4) - 4X^2 = (X^2 + 2)^2 - (2X)^2$.",
            hint2: "Applique l'identité remarquable $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 2$ et $B = 2X$, puis vérifie que les discriminants $\\Delta$ sont strictement négatifs.",
            sol: "On applique l'identité de Sophie Germain : $X^4 + 4 = (X^2 + 2)^2 - (2X)^2 = (X^2 - 2X + 2)(X^2 + 2X + 2)$. Pour chaque trinôme, $\\Delta = 4 - 8 = -4 < 0$, donc ils sont tous deux irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 64",
            completion: "X^4 + 64 = (X^4 + 16X^2 + 64) - 16X^2 = (X^2 + 8)^2 - (4X)^2",
            ans: "$(X^2 - 4X + 8)(X^2 + 4X + 8)$",
            distractors: [
              "$(X^2 + 8)^2$",
              "$(X^2 - 8)(X^2 + 8)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 64 = (X^4 + 16X^2 + 64) - 16X^2 = (X^2 + 8)^2 - (4X)^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 8$ et $B = 4X$, puis vérifie que les discriminants $\\Delta$ sont strictement négatifs.",
            sol: "On écrit $X^4 + 64 = (X^2 + 8)^2 - (4X)^2 = (X^2 - 4X + 8)(X^2 + 4X + 8)$. Les deux facteurs du second degré ont pour discriminant $\\Delta = 16 - 32 = -16 < 0$, donc ils sont irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 4X^2 + 16",
            completion: "X^4 + 4X^2 + 16 = (X^4 + 8X^2 + 16) - 4X^2 = (X^2 + 4)^2 - (2X)^2",
            ans: "$(X^2 - 2X + 4)(X^2 + 2X + 4)$",
            distractors: [
              "$(X^2 + 4)^2$",
              "$(X^2 + 2X - 4)(X^2 - 2X - 4)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 4X^2 + 16 = (X^4 + 8X^2 + 16) - 4X^2 = (X^2 + 4)^2 - (2X)^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 4$ et $B = 2X$, puis étudie le signe des discriminants.",
            sol: "On complète le carré : $X^4 + 4X^2 + 16 = (X^2 + 4)^2 - 4X^2 = (X^2 - 2X + 4)(X^2 + 2X + 4)$. Le discriminant de chacun des deux trinômes est $\\Delta = 4 - 16 = -12 < 0$, donc ils sont irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 2X^2 + 9",
            completion: "X^4 + 2X^2 + 9 = (X^4 + 6X^2 + 9) - 4X^2 = (X^2 + 3)^2 - (2X)^2",
            ans: "$(X^2 - 2X + 3)(X^2 + 2X + 3)$",
            distractors: [
              "$(X^2 + 3)^2$",
              "$(X^2 + 2X - 3)(X^2 - 2X - 3)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 2X^2 + 9 = (X^4 + 6X^2 + 9) - 4X^2 = (X^2 + 3)^2 - (2X)^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 3$ et $B = 2X$.",
            sol: "On a $X^4 + 2X^2 + 9 = (X^2 + 3)^2 - (2X)^2 = (X^2 - 2X + 3)(X^2 + 2X + 3)$. Les deux facteurs ont $\\Delta = 4 - 12 = -8 < 0$, ce qui assure leur irréductibilité dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 5X^2 + 9",
            completion: "X^4 + 5X^2 + 9 = (X^4 + 6X^2 + 9) - X^2 = (X^2 + 3)^2 - X^2",
            ans: "$(X^2 - X + 3)(X^2 + X + 3)$",
            distractors: [
              "$(X^2 + 3)^2$",
              "$(X^2 + X - 3)(X^2 - X - 3)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 5X^2 + 9 = (X^4 + 6X^2 + 9) - X^2 = (X^2 + 3)^2 - X^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 3$ et $B = X$.",
            sol: "On a $X^4 + 5X^2 + 9 = (X^2 + 3)^2 - X^2 = (X^2 - X + 3)(X^2 + X + 3)$. Pour les deux trinômes, $\\Delta = 1 - 12 = -11 < 0$, donc ils sont irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 - X^2 + 16",
            completion: "X^4 - X^2 + 16 = (X^4 + 8X^2 + 16) - 9X^2 = (X^2 + 4)^2 - (3X)^2",
            ans: "$(X^2 - 3X + 4)(X^2 + 3X + 4)$",
            distractors: [
              "$(X^2 + 4)^2$",
              "$(X^2 + 3X - 4)(X^2 - 3X - 4)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 - X^2 + 16 = (X^4 + 8X^2 + 16) - 9X^2 = (X^2 + 4)^2 - (3X)^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 4$ et $B = 3X$.",
            sol: "On a $X^4 - X^2 + 16 = (X^2 + 4)^2 - (3X)^2 = (X^2 - 3X + 4)(X^2 + 3X + 4)$. Pour les deux trinômes, $\\Delta = 9 - 16 = -7 < 0$, ils sont donc irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 7X^2 + 16",
            completion: "X^4 + 7X^2 + 16 = (X^4 + 8X^2 + 16) - X^2 = (X^2 + 4)^2 - X^2",
            ans: "$(X^2 - X + 4)(X^2 + X + 4)$",
            distractors: [
              "$(X^2 + 4)^2$",
              "$(X^2 + X - 4)(X^2 - X - 4)$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 7X^2 + 16 = (X^4 + 8X^2 + 16) - X^2 = (X^2 + 4)^2 - X^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 4$ et $B = X$.",
            sol: "On a $X^4 + 7X^2 + 16 = (X^2 + 4)^2 - X^2 = (X^2 - X + 4)(X^2 + X + 4)$. Pour les deux trinômes, $\\Delta = 1 - 16 = -15 < 0$, ils sont donc irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^4 + 1",
            completion: "X^4 + 1 = (X^4 + 2X^2 + 1) - 2X^2 = (X^2 + 1)^2 - (\\sqrt{2}X)^2",
            ans: "$(X^2 - \\sqrt{2}X + 1)(X^2 + \\sqrt{2}X + 1)$",
            distractors: [
              "$(X^2 + 1)^2$",
              "$(X^2 - 1)^2$",
              "Irréductible dans $\\mathbb{R}[X]$"
            ],
            hint1: "Complète le carré en écrivant : $X^4 + 1 = (X^4 + 2X^2 + 1) - 2X^2 = (X^2 + 1)^2 - (\\sqrt{2}X)^2$.",
            hint2: "Applique $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 1$ et $B = \\sqrt{2}X$, puis vérifie que les discriminants sont strictement négatifs.",
            sol: "On a $X^4 + 1 = (X^2 + 1)^2 - 2X^2 = (X^2 - \\sqrt{2}X + 1)(X^2 + \\sqrt{2}X + 1)$. Pour ces deux trinômes, $\\Delta = (-\\sqrt{2})^2 - 4(1)(1) = 2 - 4 = -2 < 0$, ils sont donc irréductibles dans $\\mathbb{R}[X]$."
          }
        ];
        const c = this.randChoice(sophieGermainCases);
        return this.makeMcq(
          'L1-CMP', 3, "Factorisation dans R[X] d'un polynôme de degré 4 sans racine réelle",
          "Factoriser par la méthode de complétion du carré",
          `Quelle est la factorisation en produit de polynômes irréductibles dans $\\mathbb{R}[X]$ du polynôme $Q(X) = ${c.poly}$ ?`,
          c.ans,
          c.distractors,
          c.hint1,
          c.hint2,
          c.sol
        );
      } else if (p3Variant === 'td_deg6') {
        const deg6Cases = [
          {
            poly: "X^6 - 9X^3 + 8",
            yTrinome: "Y^2 - 9Y + 8 = (Y - 1)(Y - 8)",
            ans: "$(X - 1)(X^2 + X + 1)(X - 2)(X^2 + 2X + 4)$",
            distractors: [
              "$(X^3 - 1)(X^3 - 8)$",
              "$(X - 1)^3 (X - 2)^3$",
              "$(X - 1)(X + 1)(X - 2)(X + 2)(X^2 + 1)$"
            ],
            hint1: "Effectue le changement de variable $Y = X^3$ pour factoriser le trinôme $Y^2 - 9Y + 8 = (Y - 1)(Y - 8)$.",
            hint2: "Réinjecte $Y = X^3$, puis factorise $X^3 - 1$ et $X^3 - 8$ à l'aide de l'identité $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$.",
            sol: "En posant $Y = X^3$, le polynôme devient $Y^2 - 9Y + 8 = (Y - 1)(Y - 8) = (X^3 - 1)(X^3 - 8)$. Or $X^3 - 1 = (X - 1)(X^2 + X + 1)$ et $X^3 - 8 = (X - 2)(X^2 + 2X + 4)$. Comme $\\Delta_1 = 1 - 4 = -3 < 0$ et $\\Delta_2 = 4 - 16 = -12 < 0$, les deux facteurs de degré 2 sont irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^6 - 28X^3 + 27",
            yTrinome: "Y^2 - 28Y + 27 = (Y - 1)(Y - 27)",
            ans: "$(X - 1)(X^2 + X + 1)(X - 3)(X^2 + 3X + 9)$",
            distractors: [
              "$(X^3 - 1)(X^3 - 27)$",
              "$(X - 1)^3 (X - 3)^3$",
              "$(X - 1)(X + 1)(X - 3)(X + 3)(X^2 + 1)$"
            ],
            hint1: "Effectue le changement de variable $Y = X^3$ pour factoriser le trinôme $Y^2 - 28Y + 27 = (Y - 1)(Y - 27)$.",
            hint2: "Factorise $X^3 - 1$ et $X^3 - 27 = X^3 - 3^3$ avec $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$.",
            sol: "En posant $Y = X^3$, on a $Y^2 - 28Y + 27 = (Y - 1)(Y - 27) = (X^3 - 1)(X^3 - 27)$. Avec l'identité cubique : $X^3 - 1 = (X - 1)(X^2 + X + 1)$ et $X^3 - 27 = (X - 3)(X^2 + 3X + 9)$. Les discriminants sont $\\Delta_1 = 1 - 4 = -3 < 0$ et $\\Delta_2 = 9 - 36 = -27 < 0$, donc ces deux facteurs quadratiques sont irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^6 - 35X^3 + 216",
            yTrinome: "Y^2 - 35Y + 216 = (Y - 8)(Y - 27)",
            ans: "$(X - 2)(X^2 + 2X + 4)(X - 3)(X^2 + 3X + 9)$",
            distractors: [
              "$(X^3 - 8)(X^3 - 27)$",
              "$(X - 2)^3 (X - 3)^3$",
              "$(X - 2)(X + 2)(X - 3)(X + 3)(X^2 + 4)$"
            ],
            hint1: "Effectue le changement de variable $Y = X^3$ : les racines de $Y^2 - 35Y + 216$ sont $8$ et $27$.",
            hint2: "Factorise $X^3 - 8 = X^3 - 2^3$ et $X^3 - 27 = X^3 - 3^3$ avec $A^3 - B^3$.",
            sol: "En posant $Y = X^3$, le trinôme est $(Y - 8)(Y - 27) = (X^3 - 8)(X^3 - 27)$. Or $X^3 - 8 = (X - 2)(X^2 + 2X + 4)$ et $X^3 - 27 = (X - 3)(X^2 + 3X + 9)$. Les deux trinômes ont des discriminants négatifs ($-12$ et $-27$), ils sont donc irréductibles dans $\\mathbb{R}[X]$."
          },
          {
            poly: "X^6 - 65X^3 + 64",
            yTrinome: "Y^2 - 65Y + 64 = (Y - 1)(Y - 64)",
            ans: "$(X - 1)(X^2 + X + 1)(X - 4)(X^2 + 4X + 16)$",
            distractors: [
              "$(X^3 - 1)(X^3 - 64)$",
              "$(X - 1)^3 (X - 4)^3$",
              "$(X - 1)(X + 1)(X - 4)(X + 4)(X^2 + 1)$"
            ],
            hint1: "Pose $Y = X^3$ pour obtenir $Y^2 - 65Y + 64 = (Y - 1)(Y - 64)$.",
            hint2: "Factorise ensuite $X^3 - 1$ et $X^3 - 64 = X^3 - 4^3$.",
            sol: "En posant $Y = X^3$, le polynôme devient $(Y - 1)(Y - 64) = (X^3 - 1)(X^3 - 64) = (X - 1)(X^2 + X + 1)(X - 4)(X^2 + 4X + 16)$. Les deux facteurs de degré 2 sont irréductibles dans $\\mathbb{R}[X]$ car leurs discriminants respectifs sont $-3 < 0$ et $-48 < 0$."
          },
          {
            poly: "X^6 - 7X^3 - 8",
            yTrinome: "Y^2 - 7Y - 8 = (Y + 1)(Y - 8)",
            ans: "$(X + 1)(X^2 - X + 1)(X - 2)(X^2 + 2X + 4)$",
            distractors: [
              "$(X^3 + 1)(X^3 - 8)$",
              "$(X + 1)^3 (X - 2)^3$",
              "$(X - 1)(X^2 + X + 1)(X + 2)(X^2 - 2X + 4)$"
            ],
            hint1: "Pose $Y = X^3$ : les racines de $Y^2 - 7Y - 8$ sont $-1$ et $8$.",
            hint2: "Factorise $X^3 + 1 = (X + 1)(X^2 - X + 1)$ et $X^3 - 8 = (X - 2)(X^2 + 2X + 4)$.",
            sol: "En posant $Y = X^3$, on a $Y^2 - 7Y - 8 = (Y + 1)(Y - 8) = (X^3 + 1)(X^3 - 8)$. Avec la somme et différence de cubes : $X^3 + 1 = (X + 1)(X^2 - X + 1)$ et $X^3 - 8 = (X - 2)(X^2 + 2X + 4)$. Les deux trinômes sont irréductibles dans $\\mathbb{R}[X]$ (discriminants $-3$ et $-12$)."
          }
        ];
        const c = this.randChoice(deg6Cases);
        return this.makeMcq(
          'L1-CMP', 3, "Factorisation d'un polynôme de degré 6 dans $\\mathbb{R}[X]$",
          "Factoriser un polynôme réductible de degré 6 par changement de variable",
          `Quelle est la factorisation en produit de polynômes irréductibles dans $\\mathbb{R}[X]$ du polynôme $P(X) = ${c.poly}$ ?`,
          c.ans,
          c.distractors,
          c.hint1,
          c.hint2,
          c.sol
        );
      } else {
        const desPoleDoubleCases = [
          {
            fraction: "\\frac{1}{(X - 1)(X + 1)^2}",
            ans: "$\\frac{a}{X - 1} + \\frac{b}{(X + 1)^2} + \\frac{c}{X + 1}$",
            distractors: [
              "$\\frac{a}{X - 1} + \\frac{b}{(X + 1)^2}$",
              "$\\frac{a}{X - 1} + \\frac{bX + c}{(X + 1)^2}$",
              "$\\frac{a}{X - 1} + \\frac{b}{X + 1}$"
            ],
            poleSimple: "1",
            poleDouble: "-1"
          },
          {
            fraction: "\\frac{1}{(X - 2)(X + 3)^2}",
            ans: "$\\frac{a}{X - 2} + \\frac{b}{(X + 3)^2} + \\frac{c}{X + 3}$",
            distractors: [
              "$\\frac{a}{X - 2} + \\frac{b}{(X + 3)^2}$",
              "$\\frac{a}{X - 2} + \\frac{bX + c}{(X + 3)^2}$",
              "$\\frac{a}{X - 2} + \\frac{b}{X + 3}$"
            ],
            poleSimple: "2",
            poleDouble: "-3"
          },
          {
            fraction: "\\frac{X}{(X + 2)(X - 1)^2}",
            ans: "$\\frac{a}{X + 2} + \\frac{b}{(X - 1)^2} + \\frac{c}{X - 1}$",
            distractors: [
              "$\\frac{a}{X + 2} + \\frac{b}{(X - 1)^2}$",
              "$\\frac{a}{X + 2} + \\frac{bX + c}{(X - 1)^2}$",
              "$\\frac{a}{X + 2} + \\frac{b}{X - 1}$"
            ],
            poleSimple: "-2",
            poleDouble: "1"
          },
          {
            fraction: "\\frac{1}{(X + 4)(X - 3)^2}",
            ans: "$\\frac{a}{X + 4} + \\frac{b}{(X - 3)^2} + \\frac{c}{X - 3}$",
            distractors: [
              "$\\frac{a}{X + 4} + \\frac{b}{(X - 3)^2}$",
              "$\\frac{a}{X + 4} + \\frac{bX + c}{(X - 3)^2}$",
              "$\\frac{a}{X + 4} + \\frac{b}{X - 3}$"
            ],
            poleSimple: "-4",
            poleDouble: "3"
          },
          {
            fraction: "\\frac{2X + 1}{X^2(X - 1)}",
            ans: "$\\frac{a}{X^2} + \\frac{b}{X} + \\frac{c}{X - 1}$",
            distractors: [
              "$\\frac{a}{X^2} + \\frac{b}{X - 1}$",
              "$\\frac{aX + b}{X^2} + \\frac{c}{X - 1}$",
              "$\\frac{a}{X} + \\frac{b}{X - 1}$"
            ],
            poleSimple: "1",
            poleDouble: "0"
          }
        ];
        const c = this.randChoice(desPoleDoubleCases);
        return this.makeMcq(
          'L1-CMP', 3, "Décomposition en éléments simples avec pôle double",
          "Identifier la forme de la DES pour un dénominateur à racine multiple",
          `Quelle est la forme générale théorique de la décomposition en éléments simples dans $\\mathbb{R}(X)$ de $F(X) = ${c.fraction}$ ?`,
          c.ans,
          c.distractors,
          `Le pôle $${c.poleDouble}$ est de multiplicité 2 (pôle double).`,
          "Chaque pôle multiple de multiplicité $m$ génère une somme de fractions $\\sum_{k=1}^m \\frac{\\alpha_k}{(X - a)^k}$.",
          `Le dénominateur admet le pôle simple $${c.poleSimple}$ et le pôle double $${c.poleDouble}$. D'après le théorème fondamental de décomposition en éléments simples, le pôle double contribue par deux termes successifs. D'où la forme $${c.ans.replace(/\\$/g, '')}$.`
        );
      }
    } else {
      const p4Variant = this.randChoice(['td_deg6_racine_double_i', 'td_division_carre', 'td_pgcd_racines_multiples', 'td_des_partie_entiere', 'taylor_multiplicite']);
      if (p4Variant === 'td_deg6_racine_double_i') {
        const deg6ComplexDoubleCases = [
          {
            poly: "X^6 + X^5 + 3X^4 + 2X^3 + 3X^2 + X + 1",
            factor: "(X^2 + 1)^2 (X^2 + X + 1)",
            quotient: "X^2 + X + 1",
            delta: "1 - 4 = -3 < 0",
            distractors: [
              "$(X^2 + 1)(X^4 + X^3 + 2X^2 + X + 1)$",
              "$(X^2 + 1)^3$",
              "$(X^2 + 1)^2 (X - 1)(X + 1)$"
            ]
          },
          {
            poly: "X^6 - X^5 + 3X^4 - 2X^3 + 3X^2 - X + 1",
            factor: "(X^2 + 1)^2 (X^2 - X + 1)",
            quotient: "X^2 - X + 1",
            delta: "1 - 4 = -3 < 0",
            distractors: [
              "$(X^2 + 1)(X^4 - X^3 + 2X^2 - X + 1)$",
              "$(X^2 + 1)^3$",
              "$(X^2 + 1)^2 (X - 1)^2$"
            ]
          },
          {
            poly: "X^6 + 2X^5 + 4X^4 + 4X^3 + 5X^2 + 2X + 2",
            factor: "(X^2 + 1)^2 (X^2 + 2X + 2)",
            quotient: "X^2 + 2X + 2",
            delta: "4 - 8 = -4 < 0",
            distractors: [
              "$(X^2 + 1)(X^4 + 2X^3 + 3X^2 + 2X + 2)$",
              "$(X^2 + 1)^2 (X + 1)^2$",
              "$(X^2 + 1)^3$"
            ]
          }
        ];
        const c = this.randChoice(deg6ComplexDoubleCases);
        return this.makeMcq(
          'L1-CMP', 4, "Polynôme de degré 6 admettant $i$ comme racine double",
          "Factoriser un polynôme réel connaissant une racine double complexe",
          `Soit le polynôme $P(X) = ${c.poly} \\in \\mathbb{R}[X]$. Sachant que $i$ est racine double de $P$, quelle est sa factorisation en irréductibles dans $\\mathbb{R}[X]$ ?`,
          `$${c.factor}$`,
          c.distractors,
          "Comme $P$ est à coefficients réels, si $i$ est racine double, alors son conjugué $-i$ est également racine double.",
          "Le produit $(X - i)^2 (X + i)^2 = [(X - i)(X + i)]^2 = (X^2 + 1)^2 = X^4 + 2X^2 + 1$ divise donc $P(X)$ dans $\\mathbb{R}[X]$. Effectue la division euclidienne.",
          `Comme $P \\in \\mathbb{R}[X]$, la conjugaison assure que $-i$ est également racine double de $P$. Ainsi, le polynôme $[(X - i)(X + i)]^2 = (X^2 + 1)^2 = X^4 + 2X^2 + 1$ divise $P(X)$. La division euclidienne de $P(X)$ par $X^4 + 2X^2 + 1$ donne pour quotient $${c.quotient}$. Ce trinôme ayant $\\Delta = ${c.delta}$, il est irréductible dans $\\mathbb{R}[X]$. D'où $P(X) = ${c.factor}$.`
        );
      } else if (p4Variant === 'td_division_carre') {
        const n = this.randChoice([3, 4, 5, 6, 'n']);
        let correctAns = "";
        let distractors = [];
        let solDetail = "";
        let nStr = "";
        if (n === 'n') {
          nStr = 'n';
          correctAns = "$nX - (n - 1)$";
          distractors = [
            "$nX + (n - 1)$",
            "$nX + 1$",
            "$n(X - 1)^2$"
          ];
          solDetail = "Comme $\\deg((X - 1)^2) = 2$, le reste est de la forme $R(X) = aX + b$. On a $X^n = Q(X)(X - 1)^2 + aX + b$. En évaluant en $X = 1$ : $1 = a + b$. En dérivant : $n X^{n-1} = Q'(X)(X - 1)^2 + 2Q(X)(X - 1) + a$, d'où en $X = 1$ : $a = n$. On en déduit $b = 1 - n = -(n - 1)$, soit $R(X) = nX - (n - 1)$.";
        } else {
          const numN = Number(n);
          nStr = `${numN}`;
          const c = numN - 1;
          correctAns = `$${numN}X - ${c}$`;
          distractors = [
            `$${numN}X + ${c}$`,
            `$${numN}X + 1$`,
            `$${c}X - ${numN}$`
          ];
          solDetail = `Comme $\\deg((X - 1)^2) = 2$, le reste est de la forme $R(X) = aX + b$. On a $X^{${numN}} = Q(X)(X - 1)^2 + aX + b$. En évaluant en $X = 1$ : $1 = a + b$. En dérivant : $${numN} X^{${numN - 1}} = Q'(X)(X - 1)^2 + 2Q(X)(X - 1) + a$, d'où en $X = 1$ : $a = ${numN}$. On en déduit $b = 1 - ${numN} = -${c}$, soit $R(X) = ${numN}X - ${c}$.`;
        }
        return this.makeMcq(
          'L1-CMP', 4, "Reste de division euclidienne par un carré $(X - 1)^2$",
          "Calculer le reste par dérivation ou formule de Taylor",
          `Quel est le reste de la division euclidienne de $A(X) = X^{${nStr}}$ par $B(X) = (X - 1)^2$ dans $\\mathbb{R}[X]$ ?`,
          correctAns,
          distractors,
          "Le diviseur $B(X) = (X - 1)^2$ étant de degré 2, le reste $R(X)$ est de degré inférieur ou égal à 1, donc de la forme $R(X) = aX + b$.",
          `Écris l'égalité euclidienne $X^{${nStr}} = Q(X)(X - 1)^2 + aX + b$. Évalue cette égalité puis sa dérivée en $X = 1$ pour déterminer $a$ et $b$.`,
          solDetail
        );
      } else if (p4Variant === 'td_pgcd_racines_multiples') {
        const pgcdCases = [
          {
            poly: "X^3 - 3X + 2",
            pgcd: "X - 1",
            root: "1",
            deriv: "3X^2 - 3 = 3(X - 1)(X + 1)",
            distractors: [
              "$\\text{pgcd}(P, P') = 1$ ; $P$ ne possède aucune racine multiple",
              "$\\text{pgcd}(P, P') = X + 1$ ; $-1$ est racine double de $P$",
              "$\\text{pgcd}(P, P') = (X - 1)^2$ ; $1$ est racine triple de $P$"
            ]
          },
          {
            poly: "X^3 - 3X - 2",
            pgcd: "X + 1",
            root: "-1",
            deriv: "3X^2 - 3 = 3(X - 1)(X + 1)",
            distractors: [
              "$\\text{pgcd}(P, P') = 1$ ; $P$ ne possède aucune racine multiple",
              "$\\text{pgcd}(P, P') = X - 1$ ; $1$ est racine double de $P$",
              "$\\text{pgcd}(P, P') = (X + 1)^2$ ; $-1$ est racine triple de $P$"
            ]
          },
          {
            poly: "X^3 - 12X + 16",
            pgcd: "X - 2",
            root: "2",
            deriv: "3X^2 - 12 = 3(X - 2)(X + 2)",
            distractors: [
              "$\\text{pgcd}(P, P') = 1$ ; $P$ ne possède aucune racine multiple",
              "$\\text{pgcd}(P, P') = X + 2$ ; $-2$ est racine double de $P$",
              "$\\text{pgcd}(P, P') = (X - 2)^2$ ; $2$ est racine triple de $P$"
            ]
          },
          {
            poly: "X^3 - 12X - 16",
            pgcd: "X + 2",
            root: "-2",
            deriv: "3X^2 - 12 = 3(X - 2)(X + 2)",
            distractors: [
              "$\\text{pgcd}(P, P') = 1$ ; $P$ ne possède aucune racine multiple",
              "$\\text{pgcd}(P, P') = X - 2$ ; $2$ est racine double de $P$",
              "$\\text{pgcd}(P, P') = (X + 2)^2$ ; $-2$ est racine triple de $P$"
            ]
          },
          {
            poly: "X^3 - 7X^2 + 15X - 9",
            pgcd: "X - 3",
            root: "3",
            deriv: "3X^2 - 14X + 15 = (X - 3)(3X - 5)",
            distractors: [
              "$\\text{pgcd}(P, P') = 1$ ; $P$ ne possède aucune racine multiple",
              "$\\text{pgcd}(P, P') = 3X - 5$ ; $5/3$ est racine double de $P$",
              "$\\text{pgcd}(P, P') = (X - 3)^2$ ; $3$ est racine triple de $P$"
            ]
          }
        ];
        const c = this.randChoice(pgcdCases);
        return this._L1x(this.makeMcq(
          'L1-CMP', 4, "Détection des racines multiples par le PGCD(P, P')",
          "Relier les racines multiples au PGCD du polynôme et de sa dérivée",
          `Calculer $\\text{pgcd}(P, P')$ pour $P(X) = ${c.poly}$. Quelle est la racine multiple de $P$ ?`,
          `$\\text{pgcd}(P, P') = ${c.pgcd}$ ; $${c.root}$ est racine double de $P$`,
          c.distractors,
          `Dérive $P$ : $P'(X) = ${c.deriv}$.`,
          "Applique le théorème : les racines de $\\text{pgcd}(P, P')$ sont les racines multiples de $P$, avec multiplicité diminuée de 1.",
          `On a $P'(X) = ${c.deriv}$. En évaluant les racines candidates dans $P$, le seul facteur unitaire commun annulant $P$ et $P'$ est $\\text{pgcd}(P, P') = ${c.pgcd}$. La racine $${c.root}$ est donc de multiplicité $1 + 1 = 2$ (racine double) pour $P$.`
        ), c.root, 'Saisir la racine multiple de P.');
      } else if (p4Variant === 'td_des_partie_entiere') {
        const desEntiereCases = [
          {
            frac: "\\frac{X^3 + 2}{(X - 1)^2 (X + 2)}",
            e: "1",
            alpha: "1",
            evalStep: "\\lim_{X \\to 1} (X - 1)^2 G(X) = \\left[\\frac{X^3 + 2}{X + 2}\\right]_{X=1} = \\frac{1 + 2}{1 + 2} = 1",
            distractors: [
              "$E(X) = 0$ et $\\alpha = 1$",
              "$E(X) = 1$ et $\\alpha = 3$",
              "$E(X) = X$ et $\\alpha = 2$"
            ]
          },
          {
            frac: "\\frac{2X^3 + 4}{(X - 1)^2 (X + 1)}",
            e: "2",
            alpha: "3",
            evalStep: "\\lim_{X \\to 1} (X - 1)^2 G(X) = \\left[\\frac{2X^3 + 4}{X + 1}\\right]_{X=1} = \\frac{2 + 4}{1 + 1} = 3",
            distractors: [
              "$E(X) = 2$ et $\\alpha = 1$",
              "$E(X) = 0$ et $\\alpha = 3$",
              "$E(X) = 2X$ et $\\alpha = 3$"
            ]
          },
          {
            frac: "\\frac{X^3 + 5}{(X - 2)^2 (X + 1)}",
            e: "1",
            alpha: "\\frac{13}{3}",
            evalStep: "\\lim_{X \\to 2} (X - 2)^2 G(X) = \\left[\\frac{X^3 + 5}{X + 1}\\right]_{X=2} = \\frac{8 + 5}{2 + 1} = \\frac{13}{3}",
            distractors: [
              "$E(X) = 1$ et $\\alpha = 13$",
              "$E(X) = 0$ et $\\alpha = \\frac{13}{3}$",
              "$E(X) = 1$ et $\\alpha = 1$"
            ]
          }
        ];
        const c = this.randChoice(desEntiereCases);
        return this.makeMcq(
          'L1-CMP', 4, "DES avec partie entière et pôle double",
          "Déterminer la partie entière et le coefficient dominant d'un pôle double",
          `Pour la fraction rationnelle $G(X) = ${c.frac}$, quelle est sa partie entière $E(X)$ et le coefficient $\\alpha$ du terme dominant au pôle double ?`,
          `$E(X) = ${c.e}$ et $\\alpha = ${c.alpha}$`,
          c.distractors,
          `Le numérateur et le dénominateur sont tous deux de degré 3 : la partie entière est le quotient des coefficients dominants $E(X) = ${c.e}$.`,
          "Pour isoler $\\alpha$, multiplie $G(X)$ par le facteur au carré du pôle puis évalue l'expression en la racine correspondante.",
          `Comme le degré du numérateur égale celui du dénominateur (degré 3), la partie entière est la constante $E(X) = ${c.e}$. Pour $\\alpha$, on calcule $${c.evalStep}$. D'où $E(X) = ${c.e}$ et $\\alpha = ${c.alpha}$.`
        );
      } else {
        const n = this.randChoice([3, 4, 5]);
        return this._L1x(this.makeMcq(
          'L1-CMP', 4, "Ordre de multiplicité via les dérivées successives",
          "Appliquer la caractérisation de Taylor pour les racines multiples",
          `Pour le polynôme $P(X) = X^{${n}} - ${n}X + ${n - 1}$, quel est l'ordre de multiplicité exact de la racine $x_0 = 1$ ?`,
          "Racine de multiplicité 2 (racine double)",
          [
            "Racine simple (multiplicité 1)",
            `Racine de multiplicité ${n}`,
            "1 n'est pas racine de ce polynôme"
          ],
          "Calcule $P(1)$, $P'(1)$ et $P''(1)$.",
          "La multiplicité est $m$ si $P(1) = \\dots = P^{(m-1)}(1) = 0$ et $P^{(m)}(1) \\neq 0$.",
          `$P(1) = 1 - ${n} + ${n-1} = 0$. $P'(X) = ${n}X^{${n-1}} - ${n} \\implies P'(1) = ${n} - ${n} = 0$. $P''(X) = ${n}(${n-1})X^{${n-2}} \\implies P''(1) = ${n*(n-1)} \\neq 0$. Par la caractérisation de Taylor, $1$ est une racine de multiplicité exactement 2 (racine double).`
        ), '2', 'Saisir l\'ordre de multiplicité (nombre entier).');
      }
    }
  },
_L1CMP_deg3double(tier) {
    const a = this.randNonZero(-4, 4);
    let b = this.randNonZero(-5, 5);
    if (b === a) b = a > 0 ? -a : a - 1;
    if (b === 0) b = 1;
    const F = (r) => this._L1fac(r);
    const P = this.poly([[1, 'X^3'], [-(2 * a + b), 'X^2'], [a * a + 2 * a * b, 'X'], [-a * a * b, '']]);
    const Pp = this.poly([[3, 'X^2'], [-2 * (2 * a + b), 'X'], [a * a + 2 * a * b, '']]);
    const sq = this.poly([[1, 'X^2'], [-2 * a, 'X'], [a * a, '']]);
    const ans = `${F(a)}^2 ${F(b)}`;
    const tail = tier === 2 ? ` avec $${a}$ racine double et $${b}$ racine simple` : '';
    const opts = tier === 2
      ? [
        `$${F(a)} ${F(b)}^2$ avec $${b}$ racine double et $${a}$ racine simple`,
        `$${F(-a)}^2 ${F(-b)}$ avec $${-a}$ racine double et $${-b}$ racine simple`,
        `$${F(a)} ${F(-a)} ${F(b)}$ avec trois racines simples`,
        `$${F(a)}^3$ avec $${a}$ racine triple`
      ]
      : [`$${F(a)} ${F(b)}^2$`, `$${F(-a)}^2 ${F(-b)}$`, `$${F(a)}^3$`, `$${F(a)} ${F(-a)} ${F(b)}$`];
    return this._L1x(this.makeMcq(
      'L1-CMP', tier, tier === 2 ? 'Polynôme de degré 3 avec racine double' : 'Factorisation de degré 3 à racine double',
      'Détecter une racine double ($P(a) = P\'(a) = 0$) et factoriser',
      `Déterminer ${tier === 2 ? 'les racines et ' : ''}la factorisation complète dans $\\mathbb{R}[X]$ du polynôme $P(X) = ${P}$.`,
      `$${ans}$${tail}`,
      opts,
      `Cherche une racine parmi les diviseurs du terme constant et calcule $P'(X) = ${Pp}$.`,
      `Si $P(a) = P'(a) = 0$, alors $(X - a)^2$ divise $P$ : effectue la division euclidienne.`,
      `On vérifie $P(${a}) = 0$ et $P'(${a}) = 0$ : $${a}$ est racine au moins double. La division de $P$ par $${F(a)}^2 = ${sq}$ donne le quotient $${this.poly([[1, 'X'], [-b, '']])}$ ; comme $${b} \\neq ${a}$, $${a}$ est racine double exactement et $P(X) = ${ans}$.`
    ), `${F(a).replace(/ /g, '')}^2${F(b).replace(/ /g, '')}`, 'Écrire la factorisation complète de $P(X)$ (un facteur répété s\'écrit avec un exposant).', 'factorisation');
  },
_cp_cx(a, b) {
    if (b === 0) return String(a);
    const bs = Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`;
    if (a === 0) return (b < 0 ? '-' : '') + bs;
    return `${a} ${b < 0 ? '-' : '+'} ${bs}`;
  },
_cp_cxq(re, im, den) {
    const imPart = (v) => { const f = this.frac(Math.abs(v), den); return f === '1' ? 'i' : `${f}i`; };
    if (im === 0) return this.frac(re, den);
    if (re === 0) return (im < 0 ? '-' : '') + imPart(im);
    return `${this.frac(re, den)} ${im < 0 ? '-' : '+'} ${imPart(im)}`;
  },
gen_capes_12(t) {
    if (this._cp_static()) return null;
    const C = 'capes-12';
    const cx = (a, b) => this._cp_cx(a, b);
    if (t === 1) {
      if (this.randInt(0, 1)) {
        const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
        const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
        const re = a * c - b * d; const im = a * d + b * c;
        return this.makeExact(C, 1, 'Produit de deux nombres complexes',
          'Calculer sous forme algébrique',
          `On pose $z = ${cx(a, b)}$ et $w = ${cx(c, d)}$. Écrire $zw$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
          `(${re};${im})`,
          'Développer le produit en utilisant $i^2 = -1$.',
          `$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$.`,
          `$zw = (${cx(a, b)})(${cx(c, d)}) = ${this.poly([[a * c, ''], [a * d, 'i'], [b * c, 'i'], [-b * d, '']])} = ${cx(re, im)}$, car $i^2 = -1$.`,
          { instruction: 'Saisir le couple (x ; y), par exemple (3;-2).' });
      }
      const [p, q, r] = this.randChoice([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]]);
      const sw = this.randInt(0, 1);
      const a = (sw ? p : q) * this.randChoice([1, -1]); const b = (sw ? q : p) * this.randChoice([1, -1]);
      return this.makeExact(C, 1, 'Module d\'un nombre complexe',
        'Calculer un module',
        `Calculer le module du nombre complexe $z = ${cx(a, b)}$.`,
        String(r),
        'Le module de $x + iy$ vaut $\\sqrt{x^2 + y^2}$.',
        `Calcule $${a * a} + ${b * b}$.`,
        `$|z| = \\sqrt{(${a})^2 + (${b})^2} = \\sqrt{${a * a + b * b}} = ${r}$.`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const a = this.randInt(-6, 6); const b = this.randNonZero(-6, 6);
        const c = this.randNonZero(-4, 4); const d = this.randNonZero(-4, 4);
        const den = c * c + d * d; const re = a * c + b * d; const im = b * c - a * d;
        return this.makeExact(C, 2, 'Quotient de deux nombres complexes',
          'Utiliser le conjugué du dénominateur',
          `Écrire $\\frac{${cx(a, b)}}{${cx(c, d)}}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
          `(${this._cp_q(re, den)};${this._cp_q(im, den)})`,
          'Multiplier le numérateur et le dénominateur par le conjugué du dénominateur.',
          `$(${cx(c, d)})(${cx(c, -d)}) = ${den}$.`,
          `$\\frac{${cx(a, b)}}{${cx(c, d)}} = \\frac{(${cx(a, b)})(${cx(c, -d)})}{${den}} = ${this._cp_cxq(re, im, den)}$, donc $(x ; y) = \\left(${this.frac(re, den)} ; ${this.frac(im, den)}\\right)$.`,
          { instruction: 'Saisir le couple (x ; y), par exemple (1/5;-2/5).' });
      }
      const k = this.randChoice([2, 3, -2, -3, 4]);
      const x = this.randInt(-5, 5); const y = this.randNonZero(-5, 5);
      const R1 = (1 + k) * x; const I1 = (1 - k) * y;
      return this.makeExact(C, 2, 'Équation avec conjugué',
        'Identifier parties réelle et imaginaire',
        `Déterminer le nombre complexe $z = x + iy$ ($x$, $y$ réels) tel que $z ${k > 0 ? '+' : '-'} ${Math.abs(k)}\\bar{z} = ${cx(R1, I1)}$. Donner $(x ; y)$.`,
        `(${x};${y})`,
        'Écrire $z = x + iy$ et $\\bar{z} = x - iy$, puis identifier les parties réelles et imaginaires.',
        `Le membre de gauche vaut $${this.poly([[1 + k, 'x'], [1 - k, 'iy']])}$.`,
        `$z ${k > 0 ? '+' : '-'} ${Math.abs(k)}\\bar{z} = ${this.poly([[1 + k, 'x'], [1 - k, 'iy']])}$. Par unicité de la forme algébrique, $${this.poly([[1 + k, 'x']])} = ${R1}$ et $${this.poly([[1 - k, 'y']])} = ${I1}$, donc $z = ${cx(x, y)}$.`,
        { instruction: 'Saisir le couple (x ; y), par exemple (2;-1).' });
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        const al = this.randInt(-5, 5); const be = this.randInt(1, 6);
        const p = -2 * al; const q = al * al + be * be;
        return this.makeExact(C, 3, 'Équation du second degré à discriminant négatif',
          'Résoudre dans $\\mathbb{C}$ une équation à coefficients réels',
          `L'équation $${this.polyX([1, p, q], 'z')} = 0$ admet deux solutions complexes conjuguées $\\alpha + i\\beta$ et $\\alpha - i\\beta$, avec $\\beta \\gt 0$. Donner $(\\alpha ; \\beta)$.`,
          `(${al};${be})`,
          'Calculer le discriminant ; s\'il est négatif, les solutions sont $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.',
          `$\\Delta = ${p * p} - ${4 * q} = ${p * p - 4 * q}$.`,
          `$\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, donc les solutions sont $\\frac{${-p} \\pm ${2 * be}i}{2} = ${cx(al, be)}$ et $${cx(al, -be)}$.`,
          { instruction: 'Saisir le couple (alpha ; beta), par exemple (1;2).' });
      }
      const s = this.randChoice([1, -1]); const n = this.randInt(2, 12);
      let re = 1; let im = 0;
      for (let k = 0; k < n; k++) { const r2 = re - s * im; const i2 = im + s * re; re = r2; im = i2; }
      const base = s === 1 ? '1 + i' : '1 - i';
      return this.makeExact(C, 3, 'Puissance d\'un nombre complexe',
        'Utiliser la forme exponentielle et la formule de Moivre',
        `Écrire $(${base})^{${n}}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
        `(${re};${im})`,
        `Écrire $${base}$ sous forme exponentielle.`,
        `$${base} = \\sqrt{2}\\,e^{${s === 1 ? '' : '-'}\\frac{i\\pi}{4}}$.`,
        `$(${base})^{${n}} = (\\sqrt{2})^{${n}}e^{${s === 1 ? '' : '-'}\\frac{${n}i\\pi}{4}} = ${cx(re, im)}$, car $(\\sqrt{2})^{${n}} = 2^{${this.frac(n, 2)}}$ et $\\frac{${n}\\pi}{4}$ est un multiple de $\\frac{\\pi}{4}$ dont on connaît le cosinus et le sinus.`,
        { instruction: 'Saisir le couple (x ; y), par exemple (-4;0).' });
    }
    if (this.randInt(0, 1)) {
      const w = [this.randInt(-4, 4), this.randInt(-4, 4)];
      const z = [this.randInt(-5, 5), this.randInt(-5, 5)];
      if (z[0] === w[0] && z[1] === w[1]) z[0] += 2;
      const ang = this.randChoice(['\\frac{\\pi}{2}', '-\\frac{\\pi}{2}', '\\pi']);
      const rot = ang === '\\pi' ? [-1, 0] : ang === '\\frac{\\pi}{2}' ? [0, 1] : [0, -1];
      const dx = z[0] - w[0]; const dy = z[1] - w[1];
      const ix = w[0] + rot[0] * dx - rot[1] * dy; const iy = w[1] + rot[0] * dy + rot[1] * dx;
      return this.makeExact(C, 4, 'Image par une rotation',
        'Utiliser l\'écriture complexe $z\' = \\omega + e^{i\\theta}(z - \\omega)$',
        `Dans le plan complexe, on note $r$ la rotation de centre $\\Omega$ d'affixe $\\omega = ${cx(w[0], w[1])}$ et d'angle $${ang}$. Le point $M$ a pour affixe $${cx(z[0], z[1])}$. L'image $M'$ de $M$ par $r$ a pour affixe $x + iy$ : donner $(x ; y)$.`,
        `(${ix};${iy})`,
        'L\'écriture complexe de la rotation de centre $\\Omega(\\omega)$ et d\'angle $\\theta$ est $z\' = \\omega + e^{i\\theta}(z - \\omega)$.',
        `$e^{i${ang}} = ${cx(rot[0], rot[1])}$ et $z - \\omega = ${cx(dx, dy)}$.`,
        `$z' = ${cx(w[0], w[1])} + (${cx(rot[0], rot[1])})(${cx(dx, dy)}) = ${cx(w[0], w[1])} + (${cx(rot[0] * dx - rot[1] * dy, rot[0] * dy + rot[1] * dx)}) = ${cx(ix, iy)}$.`,
        { instruction: 'Saisir le couple (x ; y), par exemple (3;-1).' });
    }
    const a = [this.randInt(-3, 3), this.randInt(-3, 3)];
    let b = [this.randInt(-3, 4), this.randInt(-3, 4)];
    if (b[0] === a[0] && b[1] === a[1]) b = [a[0] + 2, a[1] + 1];
    let c = [this.randInt(-4, 4), this.randInt(-4, 4)];
    while ((c[0] === a[0] && c[1] === a[1]) || (c[0] === b[0] && c[1] === b[1])) c = [this.randInt(-4, 4), this.randInt(-4, 4)];
    const u = [b[0] - a[0], b[1] - a[1]]; const v = [c[0] - a[0], c[1] - a[1]];
    const den = u[0] ** 2 + u[1] ** 2;
    const re = v[0] * u[0] + v[1] * u[1]; const im = v[1] * u[0] - v[0] * u[1];
    return this.makeExact(C, 4, 'Quotient et configuration',
      'Calculer $\\frac{c - a}{b - a}$ pour étudier un triangle',
      `Les points $A$, $B$, $C$ ont pour affixes $a = ${cx(a[0], a[1])}$, $b = ${cx(b[0], b[1])}$ et $c = ${cx(c[0], c[1])}$. Écrire $\\frac{c - a}{b - a}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
      `(${this._cp_q(re, den)};${this._cp_q(im, den)})`,
      'Calculer $c - a$ et $b - a$, puis multiplier par le conjugué du dénominateur.',
      `$c - a = ${cx(v[0], v[1])}$ et $b - a = ${cx(u[0], u[1])}$.`,
      `${u[1] === 0 ? `$b - a = ${u[0]}$ est réel, donc $\\frac{c - a}{b - a} = ${this.frac(1, u[0])} \\times (${cx(v[0], v[1])}) = ${this._cp_cxq(re, im, den)}$.` : `$\\frac{c - a}{b - a} = \\frac{${cx(v[0], v[1])}}{${cx(u[0], u[1])}} = \\frac{(${cx(v[0], v[1])})(${cx(u[0], -u[1])})}{${den}} = ${this._cp_cxq(re, im, den)}$.`} ${im === 0 ? 'Le quotient est réel : $A$, $B$, $C$ sont alignés.' : re === 0 ? 'Le quotient est imaginaire pur : le triangle est rectangle en $A$.' : 'Son module donne $\\frac{AC}{AB}$ et son argument l\'angle $(\\overrightarrow{AB}, \\overrightarrow{AC})$.'}`,
      { instruction: 'Saisir le couple (x ; y), par exemple (1/2;-3/2).' });
  }
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX2arg(k, m) {
    let kk = ((k % (2 * m)) + 2 * m) % (2 * m);
    if (kk > m) kk -= 2 * m;
    return this._xpi(this._Tq(kk, m));
  },
_xTX2argz(tier) {
    const a = this.randInt(1, 5); const A = a === 1 ? '' : String(a);
    const r2 = '\\frac{\\sqrt{2}}{2}'; const r3 = '\\frac{\\sqrt{3}}{2}'; const h = '\\frac{1}{2}';
    const cases = [
      [String(a), 0, 1, String(a), '1', '0'], [`-${a}`, 1, 1, String(a), '-1', '0'],
      [`${A}i`, 1, 2, String(a), '0', '1'], [`-${A}i`, -1, 2, String(a), '0', '-1'],
      [this._TGSX_cplx(a, a), 1, 4, `${A}\\sqrt{2}`, r2, r2], [this._TGSX_cplx(a, -a), -1, 4, `${A}\\sqrt{2}`, r2, `-${r2}`],
      [this._TGSX_cplx(-a, a), 3, 4, `${A}\\sqrt{2}`, `-${r2}`, r2], [this._TGSX_cplx(-a, -a), -3, 4, `${A}\\sqrt{2}`, `-${r2}`, `-${r2}`],
      [`${A}\\sqrt{3} + ${A}i`, 1, 6, String(2 * a), r3, h], [`${a} + ${A}\\sqrt{3}i`, 1, 3, String(2 * a), h, r3],
      [`-${A}\\sqrt{3} + ${A}i`, 5, 6, String(2 * a), `-${r3}`, h], [`${a} - ${A}\\sqrt{3}i`, -1, 3, String(2 * a), h, `-${r3}`]
    ];
    const [z, k, m, mod, co, si] = this.randChoice(cases);
    const th = this._TGSX_angle(k, m);
    return this.makeExact('TX2', tier, 'Argument d\'un nombre complexe',
      'Déterminer un argument d\'un nombre complexe',
      `Déterminer l'argument $\\theta \\in ]-\\pi ; \\pi]$ du nombre complexe $z = ${z}$.`,
      this._xTX2arg(k, m),
      'Calcule $|z|$, puis cherche $\\theta$ tel que $\\cos\\theta = \\frac{\\mathrm{Re}(z)}{|z|}$ et $\\sin\\theta = \\frac{\\mathrm{Im}(z)}{|z|}$.',
      `$|z| = ${mod}$ ; le signe de la partie réelle et celui de la partie imaginaire indiquent le quadrant.`,
      `$|z| = ${mod}$, donc $\\cos\\theta = ${co}$ et $\\sin\\theta = ${si}$. L'unique réel de $]-\\pi ; \\pi]$ qui convient est $\\theta = ${th}$.`,
      { instruction: 'Saisir θ en radians (touche π ou « pi »), par exemple -3π/4.' });
  },
_xTX2conj(tier) {
    const r = this.randInt(2, 6); const m = this.randChoice([2, 3, 4, 6]);
    let k;
    do { k = this.randInt(-m + 1, m - 1); } while (k === 0 || this.gcd(Math.abs(k), m) !== 1);
    const op = this.randInt(0, 2);
    const [K, M] = op === 0 ? [-k, m] : op === 1 ? [k + m, m] : [2 * k + m, 2 * m];
    const expo = (kk, mm) => { const t = this._TGSX_angle(kk, mm); return t === '0' ? `${r}` : `${r}e^{${t.startsWith('-') ? `-i${t.slice(1)}` : `i${t}`}}`; };
    const w = ['\\overline{z}', '-z', 'iz'][op];
    let kk = ((K % (2 * M)) + 2 * M) % (2 * M); if (kk > M) kk -= 2 * M;
    const q = this._Tq(kk, M);
    const th = this._TGSX_angle(k, m);
    const why = [
      `$\\overline{re^{i\\theta}} = re^{-i\\theta}$, donc $\\overline{z} = ${r}e^{-i\\left(${th}\\right)}$`,
      `$-1 = e^{i\\pi}$, donc $-z = e^{i\\pi} \\times ${expo(k, m)} = ${r}e^{i\\left(${th} + \\pi\\right)}$`,
      `$i = e^{i\\frac{\\pi}{2}}$, donc $iz = e^{i\\frac{\\pi}{2}} \\times ${expo(k, m)} = ${r}e^{i\\left(${th} + \\frac{\\pi}{2}\\right)}$`
    ][op];
    const qq = this.makeExact('TX2', tier, 'Conjugué, opposé et produit par $i$ en forme exponentielle',
      'Calculer dans la forme exponentielle',
      `Soit $z = ${expo(k, m)}$. Écrire $${w}$ sous forme exponentielle.`,
      `(${r};${q})`,
      ['Utilise $\\overline{re^{i\\theta}} = re^{-i\\theta}$.', 'Écris $-1$ sous forme exponentielle : $-1 = e^{i\\pi}$.', 'Écris $i$ sous forme exponentielle : $i = e^{i\\frac{\\pi}{2}}$.'][op] + ' Le module ne change pas.',
      `${why}.`,
      `${why}, puis on ramène l'argument dans $]-\\pi ; \\pi]$ : $${w} = ${expo(K, M)}$.`,
      { instruction: 'On écrit le résultat $re^{i\\theta}$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.' });
    qq.acceptedAnswers = [`(${r};${this._xpi(q)})`];
    return qq;
  },
_xTX2angle(tier) {
    const W = [[0, 1, 1, 2], [0, -1, -1, 2], [1, 1, 1, 4], [1, -1, -1, 4], [-1, 1, 3, 4], [-1, -1, -3, 4], [0, 2, 1, 2], [0, -2, -1, 2], [2, 2, 1, 4], [-2, 2, 3, 4]];
    const [wr, wi, k, m] = this.randChoice(W);
    const A = [this.randInt(-4, 4), this.randInt(-4, 4)];
    let d;
    do { d = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (d[0] === 0 && d[1] === 0);
    const e = [wr * d[0] - wi * d[1], wr * d[1] + wi * d[0]];
    const B = [A[0] + d[0], A[1] + d[1]]; const C = [A[0] + e[0], A[1] + e[1]];
    const Z = (P) => this._TGSX_cplx(P[0], P[1]) || '0';
    const w = this._TGSX_cplx(wr, wi);
    const th = this._TGSX_angle(k, m);
    return this.makeExact('TX2', tier, 'Angle orienté et nombres complexes',
      'Utiliser l\'argument de $\\frac{c - a}{b - a}$',
      `Dans le plan complexe, les points $A$, $B$ et $C$ ont pour affixes $a = ${Z(A)}$, $b = ${Z(B)}$ et $c = ${Z(C)}$. Déterminer une mesure, dans $]-\\pi ; \\pi]$, de l'angle orienté $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right)$.`,
      this._xTX2arg(k, m),
      'Une mesure de $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right)$ est un argument de $\\frac{c - a}{b - a}$.',
      `$c - a = ${Z(e)}$ et $b - a = ${Z(d)}$ : calcule le quotient (vérifie-le en multipliant).`,
      `$c - a = ${Z(e)}$ et $b - a = ${Z(d)}$. On vérifie que $(${w})(${Z(d)}) = ${Z(e)}$, donc $\\frac{c - a}{b - a} = ${w}$, dont un argument est $${th}$. Ainsi $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = ${th}$ (modulo $2\\pi$).`,
      { instruction: 'Saisir la mesure en radians (touche π ou « pi »), par exemple -π/2.' });
  },
_xpi(k) {
    const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
    if (!m) return null;
    if (m[2] === '0') return '0';
    return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
  },
_xsq(k, m) {
    if (m === 1 || k === 0) return String(k);
    return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
  },
_TGSX_sqrt(n) {
    if (n === 0) return '0';
    let k = 1; let m = n;
    for (let d = 2; d * d <= m; d++) { while (m % (d * d) === 0) { m /= d * d; k *= d; } }
    if (m === 1) return String(k);
    return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
  },
_TGSX_cplx(a, b) {
    return this.poly([[a, ''], [b, 'i']]);
  },
_TGSX_angle(k, m) {
    const g = this.gcd(k, m); k /= g; m /= g;
    if (m < 0) { k = -k; m = -m; }
    k = ((k % (2 * m)) + 2 * m) % (2 * m);
    if (k > m) k -= 2 * m;
    const g2 = this.gcd(k, m); k /= g2; m /= g2;
    if (k === 0) return '0';
    if (m === 1) return k === 1 ? '\\pi' : '-\\pi';
    const ak = Math.abs(k);
    return (k < 0 ? '-' : '') + `\\frac{${ak === 1 ? '' : ak}\\pi}{${m}}`;
  },
_TGSX_noInt(arr) {
    return arr.filter((x) => !/^\$-?\d+\$$/.test(x));
  },
gen_TX1(tier) {
    const xq = this._lyX('TX1', tier, [4, 3, 2, 2][tier - 1]); if (xq) return xq;
    const C = (a, b) => this._TGSX_cplx(a, b);
    const CI = 'Écrire le résultat sous la forme $a + ib$ ($a$ et $b$ réels) et saisir le couple (a ; b).';
    if (tier === 1) {
      const a = this.randNonZero(-9, 9); const b = this.randNonZero(-9, 9);
      const fam = this.randInt(1, 3);
      if (fam === 1) {
        const R = (x, y) => `$\\text{Re}(z) = ${x}$ et $\\text{Im}(z) = ${y}$`;
        return this._Tx(this.makeMcq('TX1', 1, 'Parties réelle et imaginaire',
          "Identifier $\\text{Re}(z)$ et $\\text{Im}(z)$ dans l'écriture $a + ib$",
          `Quelles sont la partie réelle et la partie imaginaire du nombre complexe $z = ${C(a, b)}$ ?`,
          R(a, b), [R(a, this.coefStr(b, 'i')), R(b, a), R(a, -b), R(-a, b)],
          "La partie imaginaire est un nombre réel : le coefficient de $i$, sans le $i$.",
          "Le signe fait partie de la partie imaginaire.",
          `$z = ${C(a, b)}$ s'écrit $a + ib$ avec $a = ${a}$ et $b = ${b}$ : $\\text{Re}(z) = ${a}$ et $\\text{Im}(z) = ${b}$.`
        ), [a, b], 'Saisir le couple (Re(z) ; Im(z)).');
      }
      const c = this.randNonZero(-9, 9); const d = this.randNonZero(-9, 9);
      if (fam === 2) {
        const op = this.randChoice(['+', '-']);
        const s = op === '+' ? 1 : -1;
        const r = C(a + s * c, b + s * d);
        return this._Tx(this.makeMcq('TX1', 1, op === '+' ? 'Somme de nombres complexes' : 'Différence de nombres complexes',
          "Additionner parties réelles et parties imaginaires séparément",
          `On pose $z_1 = ${C(a, b)}$ et $z_2 = ${C(c, d)}$. Écrire $z_1 ${op} z_2$ sous forme algébrique.`,
          `$${r}$`,
          this._TGSX_noInt([`$${C(a - s * c, b - s * d)}$`, `$${C(a + s * c, b - s * d)}$`, `$${C(a + s * d, b + s * c)}$`, `$${C(a * c, b * d)}$`, `$${C(-(a + s * c), b + s * d)}$`, `$${C(a + s * c, -(b + s * d))}$`]),
          op === '+' ? '$(a + ib) + (c + id) = (a + c) + i(b + d)$.' : '$(a + ib) - (c + id) = (a - c) + i(b - d)$.',
          "Regroupe les parties réelles d'un côté, les parties imaginaires de l'autre.",
          `$z_1 ${op} z_2 = (${a} ${op} ${this.paren(c)}) + (${b} ${op} ${this.paren(d)})i = ${r}$.`
        ), [a + s * c, b + s * d], CI);
      }
      return this._Tx(this.makeMcq('TX1', 1, 'Conjugué d\'un nombre complexe',
        "Écrire $\\bar{z} = a - ib$",
        `Quel est le conjugué $\\bar{z}$ du nombre complexe $z = ${C(a, b)}$ ?`,
        `$\\bar{z} = ${C(a, -b)}$`,
        [`$\\bar{z} = ${C(-a, b)}$`, `$\\bar{z} = ${C(-a, -b)}$`, `$\\bar{z} = ${C(b, a)}$`],
        "Le conjugué de $a + ib$ est $a - ib$.",
        "Seul le signe de la partie imaginaire change.",
        `$\\bar{z} = \\overline{${C(a, b)}} = ${C(a, -b)}$.`
      ), [a, -b], CI);
    }
    if (tier === 2) {
      const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
      const fam = this.randInt(1, 3);
      if (fam === 1) {
        const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
        const re = a * c - b * d; const im = a * d + b * c;
        return this._Tx(this.makeMcq('TX1', 2, 'Produit de deux nombres complexes',
          "Développer en utilisant $i^2 = -1$",
          `Écrire sous forme algébrique le produit $(${C(a, b)})(${C(c, d)})$.`,
          `$${C(re, im)}$`,
          (im === 0 ? (x) => x : (x) => this._TGSX_noInt(x))([`$${C(a * c + b * d, im)}$`, `$${C(a * c, b * d)}$`, `$${C(re, a * d - b * c)}$`, `$${C(-re, im)}$`, `$${C(re, -im)}$`, `$${C(im, re)}$`]),
          "Développe comme d'habitude puis remplace $i^2$ par $-1$.",
          `Le terme $(${this.coefStr(b, 'i')}) \\times (${this.coefStr(d, 'i')}) = ${this.coefStr(b * d, 'i^2')} = ${-b * d}$.`,
          `$(${C(a, b)})(${C(c, d)}) = ${this.poly([[a * c, ''], [a * d, 'i'], [b * c, 'i'], [b * d, 'i^2']])} = ${C(re, im)}$.`
        ), [re, im], CI);
      }
      if (fam === 2) {
        const m = a * a + b * b;
        return this.makeMcq('TX1', 2, 'Produit d\'un complexe par son conjugué',
          "Calculer $z\\bar{z} = a^2 + b^2$",
          `Pour $z = ${C(a, b)}$, calculer $z\\bar{z}$.`,
          `$z\\bar{z} = ${m}$`,
          [`$z\\bar{z} = ${a * a - b * b}$`, `$z\\bar{z} = ${C(a * a, b * b)}$`, `$z\\bar{z} = ${2 * a}$`, `$z\\bar{z} = ${m + 2 * a * b}$`],
          "$(a + ib)(a - ib) = a^2 - (ib)^2 = a^2 + b^2$.",
          "Le résultat est toujours un réel positif.",
          `$z\\bar{z} = (${C(a, b)})(${C(a, -b)}) = ${this.paren(a)}^2 + ${this.paren(b)}^2 = ${m}$.`
        );
      }
      const re = a * a - b * b; const im = 2 * a * b;
      return this._Tx(this.makeMcq('TX1', 2, 'Carré d\'un nombre complexe',
        "Développer $(a + ib)^2 = a^2 - b^2 + 2abi$",
        `Écrire $z^2$ sous forme algébrique pour $z = ${C(a, b)}$.`,
        `$z^2 = ${C(re, im)}$`,
        [`$z^2 = ${C(a * a + b * b, im)}$`, `$z^2 = ${C(a * a, b * b)}$`, `$z^2 = ${C(re, a * b)}$`, `$z^2 = ${C(re, -im)}$`],
        "Identité remarquable avec $i^2 = -1$.",
        `$(${this.coefStr(b, 'i')})^2 = ${-b * b}$.`,
        `$z^2 = ${this.paren(a)}^2 + 2 \\times ${this.paren(a)} \\times (${this.coefStr(b, 'i')}) + (${this.coefStr(b, 'i')})^2 = ${a * a} ${this.formatSign(im)}i - ${b * b} = ${C(re, im)}$.`
      ), [re, im], CI);
    }
    if (tier === 3) {
      if (this.randInt(0, 1) === 0) {
        const c = this.randNonZero(-4, 4); const d = this.randNonZero(-4, 4);
        const p = this.randInt(-5, 5); const q = this.randNonZero(-5, 5);
        const a = p * c - q * d; const b = p * d + q * c;
        const m = c * c + d * d;
        return this._Tx(this.makeMcq('TX1', 3, 'Quotient de deux nombres complexes',
          "Multiplier numérateur et dénominateur par le conjugué du dénominateur",
          `Écrire sous forme algébrique $\\frac{${C(a, b)}}{${C(c, d)}}$.`,
          `$${C(p, q)}$`,
          this._TGSX_noInt([`$${C(p, -q)}$`, `$${C(q, p)}$`, `$${C(-p, q)}$`, `$${C(p + 1, q)}$`, `$${C(p, q + 1)}$`, `$${C(-p, -q)}$`, `$${C(p + 1, -q)}$`, `$${C(p - 1, q)}$`, `$${C(2 * p + 1, 2 * q)}$`].filter((x) => x !== `$${C(p, q)}$`)),
          `Multiplie en haut et en bas par $\\overline{${C(c, d)}} = ${C(c, -d)}$.`,
          `Au dénominateur : $(${C(c, d)})(${C(c, -d)}) = ${m}$.`,
          `$\\frac{${C(a, b)}}{${C(c, d)}} = \\frac{(${C(a, b)})(${C(c, -d)})}{${m}} = \\frac{${C(p * m, q * m)}}{${m}} = ${C(p, q)}$.`
        ), [p, q], CI);
      }
      const a = this.randNonZero(-5, 5); const b = this.randNonZero(-5, 5);
      const m = a * a + b * b;
      const F = (x, y) => `$${this.poly([[this.frac(x, m), ''], [this.frac(y, m), 'i']])}$`;
      const Fm = (x, y, mm) => `$${this.poly([[this.frac(x, mm), ''], [this.frac(y, mm), 'i']])}$`;
      return this._Tx(this.makeMcq('TX1', 3, 'Inverse d\'un nombre complexe',
        "Écrire $\\frac{1}{z}$ sous forme algébrique",
        `Écrire sous forme algébrique l'inverse de $z = ${C(a, b)}$.`,
        F(a, -b), [F(a, b), F(-a, b), `$${C(a, -b)}$`, Fm(a, -b, Math.abs(a * a - b * b) || m + 1)],
        "Multiplie numérateur et dénominateur par le conjugué $\\bar{z}$.",
        `$z\\bar{z} = ${this.paren(a)}^2 + ${this.paren(b)}^2 = ${m}$.`,
        `$\\frac{1}{z} = \\frac{\\bar{z}}{z\\bar{z}} = \\frac{${C(a, -b)}}{${m}} = ${F(a, -b).slice(1, -1)}$.`
      ), [this._Tq(a, m), this._Tq(-b, m)], CI);
    }
    if (Math.random() < 0.45) {
      const k = this.randChoice([-3, -2, 2, 3, 4]);
      const x = this.randInt(-5, 5); const y = this.randNonZero(-5, 5);
      const A = (1 + k) * x; const B = (1 - k) * y;
      const ans = `$z = ${C(x, y)}$`;
      return this._Tx(this.makeMcq('TX1', 4, 'Équation avec le conjugué',
        'Résoudre une équation en posant $z = x + iy$',
        `Résoudre dans $\\mathbb{C}$ l'équation $z ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\bar{z} = ${C(A, B)}$.`,
        ans,
        [`$z = ${C(x, -y)}$`, `$z = ${C(this.frac(A, 1 - k) === String(x) ? x + 1 : this.frac(A, 1 - k), this.frac(B, 1 + k) === String(y) ? y + 1 : this.frac(B, 1 + k))}$`, `$z = ${C(-x, y)}$`, `$z = ${C(x + 1, y)}$`].filter((o, i, arr) => o !== ans && arr.indexOf(o) === i),
        'Pose $z = x + iy$ avec $x$, $y$ réels ; alors $\\bar{z} = x - iy$.',
        'Identifie les parties réelles et les parties imaginaires des deux membres.',
        `Avec $z = x + iy$ : $z ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\bar{z} = ${this.coefStr(1 + k, 'x')} + i(${this.coefStr(1 - k, 'y')})$ : partie réelle $${this.coefStr(1 + k, 'x')}$, partie imaginaire $${this.coefStr(1 - k, 'y')}$. Par identification, $${this.coefStr(1 + k, 'x')} = ${A}$ et $${this.coefStr(1 - k, 'y')} = ${B}$, d'où $x = ${x}$ et $y = ${y}$ : ${ans}.`
      ), [x, y], CI);
    }
    const p = this.randInt(-5, 5); const q = this.randInt(1, 5);
    const k = this.randChoice([1, 1, 1, 2, 3]);
    const A = k; const B = -2 * p * k; const Cc = k * (p * p + q * q);
    const delta = B * B - 4 * A * Cc;
    const S = (x, y) => `$S = \\{${C(x, -y)} ; ${C(x, y)}\\}$`;
    const eq = this.poly([[A, 'z^2'], [B, 'z'], [Cc, '']]);
    return this._Tx(this.makeMcq('TX1', 4, 'Équation du second degré dans $\\mathbb{C}$',
      "Résoudre $az^2 + bz + c = 0$ quand $\\Delta < 0$",
      `Résoudre dans $\\mathbb{C}$ l'équation $${eq} = 0$.`,
      S(p, q),
      [S(-p, q), S(p, 2 * q), `$S = \\{${p - q} ; ${p + q}\\}$`, '$S = \\emptyset$', S(p, q + 1)],
      "Calcule $\\Delta = b^2 - 4ac$ ; s'il est négatif, les solutions sont $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.",
      `Ici $\\Delta = ${delta}$, donc $\\sqrt{-\\Delta} = ${Math.sqrt(-delta)}$.`,
      `$\\Delta = ${this.paren(B)}^2 - 4 \\times ${A} \\times ${Cc} = ${delta} < 0$. Les solutions sont conjuguées : $z = \\frac{${-B} \\pm ${Math.sqrt(-delta)}i}{${2 * A}}$, soit $z_1 = ${C(p, -q)}$ et $z_2 = ${C(p, q)}$.`
    ), [p, q], 'Les solutions s\'écrivent $p - iq$ et $p + iq$ avec $q > 0$ : saisir (p ; q).');
  },
gen_TX2(tier) {
    const xq = this._lyX('TX2', tier, [2, 2, 3, 2][tier - 1]); if (xq) return xq;
    const C = (a, b) => this._TGSX_cplx(a, b);
    const ang = (k, m) => this._TGSX_angle(k, m);
    const EI = 'On écrit le résultat $re^{i\\theta}$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.';
    const EIacc = (r, th) => [`(${r};${this._xpi(th)})`];
    const argPi = (k, m) => { let kk = ((k % (2 * m)) + 2 * m) % (2 * m); if (kk > m) kk -= 2 * m; return this._Tq(kk, m); };
    const expo = (r, k, m) => {
      const t = ang(k, m);
      const rs = r === '1' || r === 1 ? '' : String(r);
      if (t === '0') return rs || '1';
      const arg = t.startsWith('-') ? `-i${t.slice(1)}` : `i${t}`;
      return `${rs}e^{${arg}}`;
    };
    const exact = (lam, s, n, q) => {
      if (n === 0 || s === 0) return 0;
      const a = lam * s * n;
      if (q === 1) return this.frac(a, 2);
      if (a % 2 === 0) { const b = a / 2; return (b === 1 ? '' : b === -1 ? '-' : String(b)) + `\\sqrt{${q}}`; }
      return (a < 0 ? '-' : '') + `\\frac{${Math.abs(a) === 1 ? '' : Math.abs(a)}\\sqrt{${q}}}{2}`;
    };
    const trig = (k, m) => {
      const t = (k / m) * Math.PI;
      const enc = (v) => {
        const c = [[0, 1], [1, 1], [1, 2], [1, 3], [2, 1]].find(([n, q]) => Math.abs(Math.abs(v) - n * Math.sqrt(q) / 2) < 1e-9);
        return [Math.sign(Math.round(v * 1e9)), c[0], c[1]];
      };
      return [enc(Math.cos(t)), enc(Math.sin(t))];
    };
    const remarkable = () => {
      const m = this.randChoice([2, 3, 4, 6]);
      let k;
      do { k = this.randInt(-m + 1, m - 1); } while (k === 0 || this.gcd(k, m) !== 1);
      return [k, m];
    };
    if (tier === 1) {
      if (this.randInt(0, 1) === 0) {
        const T = this.randChoice([[3, 4], [5, 12], [6, 8], [8, 15], [1, 1], [1, 2], [2, 3], [1, 3], [2, 2], [3, 3], [2, 4], [1, 7], [4, 4], [2, 5]]);
        const a = T[0] * this.randChoice([-1, 1]); const b = T[1] * this.randChoice([-1, 1]);
        const [x, y] = this.randInt(0, 1) ? [a, b] : [b, a];
        const m2 = x * x + y * y;
        const r = this._TGSX_sqrt(m2);
        let kq = 1; let mq = m2;
        for (let dd = 2; dd * dd <= mq; dd++) while (mq % (dd * dd) === 0) { mq /= dd * dd; kq *= dd; }
        const qMod = this.makeMcq('TX2', 1, 'Module d\'un nombre complexe',
          "Calculer $|a + ib| = \\sqrt{a^2 + b^2}$",
          `Calculer le module du nombre complexe $z = ${C(x, y)}$.`,
          `$|z| = ${r}$`,
          [`$|z| = ${m2}$`, `$|z| = ${Math.abs(x) + Math.abs(y)}$`, `$|z| = ${this._TGSX_sqrt(Math.abs(x * x - y * y) || 3)}$`, `$|z| = ${this._TGSX_sqrt(m2 + 1)}$`, `$|z| = ${this._TGSX_sqrt(m2 + 2)}$`],
          "$|a + ib| = \\sqrt{a^2 + b^2}$.",
          "Simplifie la racine carrée si possible.",
          `$|z| = \\sqrt{${this.paren(x)}^2 + ${this.paren(y)}^2} = \\sqrt{${m2}}${r === `\\sqrt{${m2}}` ? '' : ' = ' + r}$.`
        );
        return mq === 1 ? qMod : this._Tx(qMod, [kq, mq], 'On écrit $|z| = k\\sqrt{m}$ avec $k$, $m$ entiers et $m$ le plus petit possible : saisir $k\\sqrt{m}$, par exemple 3√2 (touche √ ou « sqrt »), ou le couple (k ; m).', [this._xsq(kq, mq)]);
      }
      const r = this.randInt(1, 6);
      const [k, m] = remarkable();
      const [c, s] = trig(k, m);
      const Z = (cc, ss) => `$z = ${this.poly([[exact(r, ...cc), ''], [exact(r, ...ss), 'i']])}$`;
      const neg = (v) => [-v[0], v[1], v[2]];
      const ans = Z(c, s);
      const cands = [Z(s, c), Z(neg(c), s), Z(c, neg(s)), Z(neg(c), neg(s)), Z([1, 2, 1], s), Z(c, [1, 2, 1])].filter((x) => x !== ans);
      const t = ang(k, m);
      return this.makeMcq('TX2', 1, 'De la forme exponentielle à la forme algébrique',
        "Utiliser $re^{i\\theta} = r\\cos\\theta + ir\\sin\\theta$",
        `Écrire sous forme algébrique $z = ${expo(r, k, m)}$.`,
        ans, cands,
        "$re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$.",
        `Utilise les valeurs remarquables de $\\cos\\left(${t}\\right)$ et $\\sin\\left(${t}\\right)$.`,
        `$z = ${r === 1 ? '' : r}\\left(\\cos\\left(${t}\\right) + i\\sin\\left(${t}\\right)\\right) = ${ans.slice(5, -1)}$.`
      );
    }
    if (tier === 2) {
      const [k, m] = remarkable();
      const [c, s] = trig(k, m);
      const lam = this.randInt(1, 4);
      const R = m === 4 ? lam * Math.SQRT2 : (m === 2 ? lam : 2 * lam);
      const rr = m === 4 ? (lam === 1 ? '\\sqrt{2}' : `${lam}\\sqrt{2}`) : String(m === 2 ? lam : 2 * lam);
      const val = (v) => exact(m === 4 ? lam * 2 : (m === 2 ? lam : 2 * lam), v[0], v[1], v[2]);
      const coord = (v) => (m === 4 ? (v[0] * lam) : val(v));
      const z = this.poly([[coord(c), ''], [coord(s), 'i']]);
      void R;
      if (this.randInt(0, 2) === 0) {
        const cosSin = (th) => `\\cos\\left(${th}\\right) + i\\sin\\left(${th}\\right)`;
        const sinCos = (th) => `\\sin\\left(${th}\\right) + i\\cos\\left(${th}\\right)`;
        const wrap = (r, inner) => (r === '1' ? `$z = ${inner}$` : `$z = ${r}\\left(${inner}\\right)$`);
        const T = (r, kk) => wrap(r, cosSin(ang(kk, m)));
        const ansT = T(rr, k);
        const sameAngle = (kk) => ((kk - k) % (2 * m) + 2 * m) % (2 * m) === 0;
        const candsT = [-k, k + m, m - k].filter((kk) => !sameAngle(kk)).map((kk) => T(rr, kk));
        candsT.push(T(m === 4 ? String(2 * lam) : (m === 2 ? String(lam + 1) : String(lam)), k));
        if (c.join() !== s.join()) candsT.push(wrap(rr, sinCos(ang(k, m))));
        const qT = this.makeMcq('TX2', 2, 'Forme trigonométrique d\'un nombre complexe',
          "Déterminer le module et un argument, puis écrire $z = r(\\cos\\theta + i\\sin\\theta)$",
          `Écrire sous forme trigonométrique le nombre complexe $z = ${z}$.`,
          ansT, candsT,
          "Calcule $|z|$, puis factorise $z$ par $|z|$ : $z = |z|\\left(\\frac{a}{|z|} + i\\frac{b}{|z|}\\right)$.",
          "Reconnais $\\cos\\theta$ et $\\sin\\theta$ parmi les valeurs remarquables, en tenant compte de leurs signes.",
          `$|z| = ${rr}$, puis $\\cos\\theta = ${exact(1, ...c) === 0 ? '0' : exact(1, ...c)}$ et $\\sin\\theta = ${exact(1, ...s) === 0 ? '0' : exact(1, ...s)}$, donc $\\theta = ${ang(k, m)}$ (modulo $2\\pi$). Ainsi ${ansT}.`
        );
        const EIT = 'On écrit le résultat $r(\\cos\\theta + i\\sin\\theta)$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.';
        return m === 4 ? qT : this._Tx(qT, [m === 2 ? lam : 2 * lam, argPi(k, m)], EIT, EIacc(m === 2 ? lam : 2 * lam, argPi(k, m)));
      }
      const A = (r, kk, mm) => `$z = ${expo(r, kk, mm)}$`;
      const ans = A(rr, k, m);
      const cands = [A(rr, -k, m), A(rr, m - k, m), A(rr, k + m, m), A(m === 4 ? 2 * lam : lam * 4, k, m), A(rr, 2 * k + (k % 2 === 0 ? 1 : 0), 2 * m)].filter((x) => x !== ans);
      const q2 = this.makeMcq('TX2', 2, 'Forme exponentielle d\'un nombre complexe',
        "Déterminer le module et un argument",
        `Écrire sous forme exponentielle le nombre complexe $z = ${z}$.`,
        ans, cands,
        "Calcule $|z|$, puis cherche $\\theta$ tel que $\\cos\\theta = \\frac{a}{|z|}$ et $\\sin\\theta = \\frac{b}{|z|}$.",
        "Repère le quadrant grâce aux signes de la partie réelle et de la partie imaginaire.",
        `$|z| = ${rr}$, puis $\\cos\\theta = ${exact(1, ...c) === 0 ? '0' : exact(1, ...c)}$ et $\\sin\\theta = ${exact(1, ...s) === 0 ? '0' : exact(1, ...s)}$, donc $\\theta = ${ang(k, m)}$ (modulo $2\\pi$). Ainsi ${ans}.`
      );
      return m === 4 ? q2 : this._Tx(q2, [m === 2 ? lam : 2 * lam, argPi(k, m)], EI, EIacc(m === 2 ? lam : 2 * lam, argPi(k, m)));
    }
    if (tier === 3) {
      const ms = [2, 3, 4, 6];
      if (this.randInt(0, 1) === 0) {
        const m = this.randChoice(ms); let k;
        do { k = this.randInt(-m + 1, m); } while (k === 0);
        const r = this.randChoice([1, 1, 2, 3]);
        let n;
        do { n = this.randInt(2, r === 3 ? 4 : 6); } while ((n * k) % (2 * m) === 0);
        const base = expo(r, k, m);
        const A = (R, kk, mm) => `$z^{${n}} = ${expo(R, kk, mm)}$`;
        const ans = A(r ** n, n * k, m);
        const cands = [A(r * n, n * k, m), A(r ** n, k, m), A(r ** n, n * k + m, m), A(r ** n, k + n, m), A(r ** n, -n * k, m), A(r ** n + 1, n * k, m)].filter((x) => x !== ans && !/= \d+\$$/.test(x));
        return this._Tx(this.makeMcq('TX2', 3, 'Puissance d\'un nombre complexe (formule de Moivre)',
          "Appliquer $(re^{i\\theta})^n = r^n e^{in\\theta}$",
          `On pose $z = ${base}$. Écrire $z^{${n}}$ sous forme exponentielle, avec un argument dans $]-\\pi ; \\pi]$.`,
          ans, cands,
          "$(re^{i\\theta})^n = r^n e^{in\\theta}$.",
          "Ramène l'argument dans $]-\\pi ; \\pi]$ en retirant un multiple de $2\\pi$.",
          `$z^{${n}} = ${r === 1 ? '' : r + '^{' + n + '}'}e^{i \\times ${n} \\times ${ang(k, m) === '\\pi' ? '\\pi' : '\\left(' + ang(k, m) + '\\right)'}}$, et $${n} \\times ${ang(k, m) === '\\pi' ? '\\pi' : '\\left(' + ang(k, m) + '\\right)'} \\equiv ${ang(n * k, m)} \\pmod{2\\pi}$. Donc ${ans}.`.replace(/\$z\^\{(\d+)\} = /, '$z^{$1} = ')
        ), [r ** n, argPi(n * k, m)], EI, EIacc(r ** n, argPi(n * k, m)));
      }
      const m1 = this.randChoice(ms); const m2 = this.randChoice(ms);
      const k1 = this.randNonZero(-m1 + 1, m1 - 1) || 1; const k2 = this.randNonZero(-m2 + 1, m2 - 1) || 1;
      const r1 = this.randInt(1, 5); const r2 = this.randInt(1, 5);
      const div = this.randInt(0, 1) === 1;
      const L = this.lcm(m1, m2);
      const kk1 = k1 * (L / m1); const kk2 = k2 * (L / m2);
      const kr = div ? kk1 - kk2 : kk1 + kk2;
      const modS = div ? this.frac(r1, r2) : String(r1 * r2);
      const A = (R, kk) => `$${div ? '\\frac{z_1}{z_2}' : 'z_1 z_2'} = ${expo(R, kk, L)}$`;
      const ans = A(modS, kr);
      const cands = [A(modS, div ? kk1 + kk2 : kk1 - kk2), A(div ? String(r1 * r2) : String(r1 + r2), kr), A(modS, div ? kk2 - kk1 : kk1 * kk2), A(div ? this.frac(r2, r1) : String(r1 * r2 + 1), kr), A(modS, kr + L), A(div ? this.frac(r1 + 1, r2) : String(2 * r1 * r2), kr), A(div ? this.frac(3 * r1, r2) : String(r1 * r2 + 2), kr), A(div ? this.frac(r1 + 2, r2) : String(3 * r1 * r2), kr)].filter((x) => x !== ans);
      return this._Tx(this.makeMcq('TX2', 3, div ? 'Quotient en forme exponentielle' : 'Produit en forme exponentielle',
        "Multiplier les modules, additionner les arguments",
        `On pose $z_1 = ${expo(r1, k1, m1)}$ et $z_2 = ${expo(r2, k2, m2)}$. Écrire $${div ? '\\frac{z_1}{z_2}' : 'z_1 z_2'}$ sous forme exponentielle (argument dans $]-\\pi ; \\pi]$).`,
        ans, cands,
        div ? "$\\frac{re^{i\\alpha}}{r'e^{i\\beta}} = \\frac{r}{r'}e^{i(\\alpha - \\beta)}$." : "$re^{i\\alpha} \\times r'e^{i\\beta} = rr'e^{i(\\alpha + \\beta)}$.",
        "Mets les arguments au même dénominateur.",
        `Module : $${div ? `\\frac{|z_1|}{|z_2|} = ${modS}` : `${r1} \\times ${r2} = ${modS}`}$. Argument : $${ang(k1, m1)} ${div ? '-' : '+'} ${/^-/.test(ang(k2, m2)) ? '\\left(' + ang(k2, m2) + '\\right)' : ang(k2, m2)} \\equiv ${ang(kr, L)} \\pmod{2\\pi}$. Donc ${ans}.`
      ), [div ? this._Tq(r1, r2) : r1 * r2, argPi(kr, L)], EI, EIacc(div ? this._Tq(r1, r2) : r1 * r2, argPi(kr, L)));
    }
    if (Math.random() < 0.45) {
      const A0 = [this.randInt(-4, 4), this.randInt(-4, 4)];
      let w0;
      do { w0 = [this.randInt(-4, 4), this.randInt(-4, 4)]; } while (w0[0] === 0 && w0[1] === 0);
      const B0 = [A0[0] + w0[0], A0[1] + w0[1]];
      const s = this.randChoice([1, -1]);
      const AC0 = [-s * w0[1], s * w0[0]];
      const C0 = [A0[0] + AC0[0], A0[1] + AC0[1]];
      const Z = (P) => `$z_C = ${C(P[0], P[1])}$`;
      const ans = Z(C0);
      return this._Tx(this.makeMcq('TX2', 4, 'Construction d\'un triangle rectangle isocèle',
        'Traduire une rotation d\'angle $\\pm\\frac{\\pi}{2}$ par une multiplication par $\\pm i$',
        `Dans le plan complexe, on donne les points $A$ et $B$ d'affixes $z_A = ${C(A0[0], A0[1])}$ et $z_B = ${C(B0[0], B0[1])}$. Déterminer l'affixe $z_C$ du point $C$ tel que $AC = AB$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${s > 0 ? '' : '-'}\\frac{\\pi}{2}$ (le triangle $ABC$ est alors rectangle isocèle en $A$).`,
        ans,
        [[A0[0] - AC0[0], A0[1] - AC0[1]], [B0[0] + AC0[0], B0[1] + AC0[1]], [A0[0] + AC0[1], A0[1] + AC0[0]], [AC0[0], AC0[1]]]
          .filter((P) => P[0] !== C0[0] || P[1] !== C0[1]).map(Z).filter((o, i, arr) => arr.indexOf(o) === i),
        `Les conditions signifient que $\\frac{z_C - z_A}{z_B - z_A} = e^{${s > 0 ? '' : '-'}i\\frac{\\pi}{2}} = ${s > 0 ? 'i' : '-i'}$.`,
        `Calcule $z_B - z_A$, multiplie par $${s > 0 ? 'i' : '-i'}$, puis ajoute $z_A$.`,
        `$z_B - z_A = ${C(w0[0], w0[1])}$ et $z_C - z_A = ${s > 0 ? 'i' : '-i'}(${C(w0[0], w0[1])}) = ${C(AC0[0], AC0[1])}$, donc ${ans}.`
      ), C0, 'Écrire le résultat sous la forme $a + ib$ ($a$ et $b$ réels) et saisir le couple (a ; b).');
    }
    const zA = [this.randInt(-4, 4), this.randInt(-4, 4)];
    let w;
    do { w = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (w[0] === 0 && w[1] === 0);
    const kind = this.randChoice(['rectiso', 'rect', 'align', 'iso']);
    let q;
    let AC;
    if (kind === 'rectiso') { q = [0, this.randChoice([-1, 1])]; }
    else if (kind === 'rect') { q = [0, this.randChoice([-3, -2, 2, 3])]; }
    else if (kind === 'align') { q = [this.randChoice([-2, -1, 2, 3]), 0]; }
    if (kind === 'iso') {
      const [a, b] = this.randChoice([[3, 4], [4, 3], [3, -4], [4, -3]]);
      w = [5 * w[0], 5 * w[1]];
      const ww = [w[0] / 5, w[1] / 5];
      AC = [ww[0] * a - ww[1] * b, ww[0] * b + ww[1] * a];
      q = [a, b];
    } else {
      AC = [w[0] * q[0] - w[1] * q[1], w[0] * q[1] + w[1] * q[0]];
    }
    const zB = [zA[0] + w[0], zA[1] + w[1]];
    const zC = [zA[0] + AC[0], zA[1] + AC[1]];
    const qs = kind === 'iso' ? this.poly([[`\\frac{${q[0]}}{5}`, ''], [q[1] < 0 ? `-\\frac{${-q[1]}}{5}` : `\\frac{${q[1]}}{5}`, 'i']]) : C(q[0], q[1]);
    const L = {
      rectiso: 'Le triangle $ABC$ est rectangle isocèle en $A$',
      rect: 'Le triangle $ABC$ est rectangle en $A$, mais pas isocèle',
      align: 'Les points $A$, $B$ et $C$ sont alignés',
      iso: 'Le triangle $ABC$ est isocèle en $A$, mais pas rectangle'
    };
    const just = {
      rectiso: `$|q| = 1$ donc $AC = AB$, et $q$ est imaginaire pur donc $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\pm\\frac{\\pi}{2}$`,
      rect: `$q$ est imaginaire pur donc $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\pm\\frac{\\pi}{2}$, mais $|q| = ${Math.abs(q[1])} \\neq 1$ donc $AC \\neq AB$`,
      align: `$q$ est réel donc $\\overrightarrow{AC}$ et $\\overrightarrow{AB}$ sont colinéaires`,
      iso: `$|q| = \\sqrt{\\frac{9}{25} + \\frac{16}{25}} = 1$ donc $AC = AB$, mais $q$ n'est pas imaginaire pur`
    };
    return this.makeMcq('TX2', 4, 'Nature d\'un triangle avec les nombres complexes',
      "Interpréter module et argument de $\\frac{z_C - z_A}{z_B - z_A}$",
      `Dans le plan complexe, on considère les points $A$, $B$, $C$ d'affixes $z_A = ${C(zA[0], zA[1])}$, $z_B = ${C(zB[0], zB[1])}$ et $z_C = ${C(zC[0], zC[1])}$. En calculant $q = \\frac{z_C - z_A}{z_B - z_A}$, déterminer la nature de la figure $ABC$.`,
      L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
      "$\\left|\\frac{z_C - z_A}{z_B - z_A}\\right| = \\frac{AC}{AB}$ et $\\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) = (\\overrightarrow{AB}, \\overrightarrow{AC})$.",
      `$z_B - z_A = ${C(w[0], w[1])}$ et $z_C - z_A = ${C(AC[0], AC[1])}$.`,
      `$q = \\frac{${C(AC[0], AC[1]).replace(/^(-?\d+)$/, '($1)')}}{${C(w[0], w[1]).replace(/^(-?\d+)$/, '($1)')}} = ${qs}$ : ${just[kind]}. ${L[kind]}.`
    );
  },
_xTX1cond(tier) {
    const a = this.randNonZero(-5, 5); const c = this.randNonZero(-5, 5); const d = this.randNonZero(-5, 5);
    const reel = Math.random() < 0.5;
    const z2 = this._TGSX_cplx(c, d);
    const re = this.poly([[a * c, ''], [-d, 'm']]); const im = this.poly([[a * d, ''], [c, 'm']]);
    return this.makeExact('TX1', tier, 'Condition pour qu\'un complexe soit réel ou imaginaire pur',
      'Utiliser la forme algébrique pour traduire une condition sur un nombre complexe',
      `Soit $m$ un réel et $z = (${a} + mi)(${z2})$. Pour quelle valeur de $m$ le nombre $z$ est-il ${reel ? 'réel' : 'imaginaire pur'} ?`,
      reel ? this._Tq(-a * d, c) : this._Tq(a * c, d),
      `Développe $z$ (avec $i^2 = -1$) pour l'écrire sous la forme $x + iy$ : $z$ est ${reel ? 'réel si et seulement si sa partie imaginaire est nulle' : 'imaginaire pur si et seulement si sa partie réelle est nulle'}.`,
      `$\\mathrm{Re}(z) = ${re}$ et $\\mathrm{Im}(z) = ${im}$.`,
      `En développant avec $i^2 = -1$ : $z = ${this.poly([[a * c, ''], [a * d, 'i'], [c, 'mi'], [d, 'mi^2']])} = (${re}) + (${im})i$. ${reel ? `$z$ est réel si et seulement si $${im} = 0$, soit $m = ${this.frac(-a * d, c)}$.` : `$z$ est imaginaire pur si et seulement si $${re} = 0$, soit $m = ${this.frac(a * c, d)}$.`}`,
      { instruction: this._XQ });
  },
_xTX1poly(tier) {
    const p = this.randInt(-4, 4); const q = this.randInt(1, 5);
    const z0 = this._TGSX_cplx(p, q); const z0b = this._TGSX_cplx(p, -q);
    return this.makeExact('TX1', tier, 'Polynôme à coefficients réels de racine complexe donnée',
      'Utiliser les racines conjuguées d\'un trinôme à coefficients réels',
      `On cherche des réels $b$ et $c$ tels que $z_0 = ${z0}$ soit solution de l'équation $z^2 + bz + c = 0$. Déterminer $b$ et $c$.`,
      `(${-2 * p};${p * p + q * q})`,
      'Une équation à coefficients réels qui admet $z_0$ pour solution admet aussi $\\overline{z_0}$ : le trinôme est $(z - z_0)(z - \\overline{z_0})$.',
      `$\\overline{z_0} = ${z0b}$ ; la somme des deux solutions est $z_0 + \\overline{z_0} = ${2 * p}$.`,
      `Les solutions sont $z_0$ et $\\overline{z_0} = ${z0b}$, donc $z^2 + bz + c = (z - z_0)(z - \\overline{z_0}) = z^2 - (z_0 + \\overline{z_0})z + z_0\\overline{z_0}$. Or $z_0 + \\overline{z_0} = ${2 * p}$ et $z_0\\overline{z_0} = ${this.paren(p)}^2 + ${q}^2 = ${p * p + q * q}$, donc $b = ${-2 * p}$ et $c = ${p * p + q * q}$.`,
      { instruction: 'Saisir la réponse sous la forme (b;c), par exemple (-4;13).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX2: { 1: ['_xTX2argz'], 2: ['_xTX2conj'], 4: ['_xTX2angle'] },
TX1: { 3: ['_xTX1cond'], 4: ['_xTX1poly'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {
'veto-02'(t, id) {
      const TRIP = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]];
      const sq = (x) => (x < 0 ? `(${x})^{2}` : `${x}^{2}`);
      const trig = (a, b) => U.poly([[a, '\\cos x'], [b, '\\sin x']]);
      const piTex = (n, d) => {
        if (n === 0) return '0';
        const g = gcd(Math.abs(n), d), p = Math.abs(n) / g, q = d / g, s = n < 0 ? '-' : '';
        const num = p === 1 ? '\\pi' : `${p}\\pi`;
        return q === 1 ? s + num : `${s}\\dfrac{${num}}{${q}}`;
      };
      const fam = {
        amplitude() {
          const [x, y, r] = pick(TRIP), a = x * pick([1, -1]), b = y * pick([1, -1]);
          return Q(id, t, 'Transformer $a\\cos x + b\\sin x$', 'Mettre $a\\cos x + b\\sin x$ sous la forme $r\\cos(x - \\varphi)$',
            `Déterminer le réel $r > 0$ tel que, pour un réel $\\varphi$ bien choisi, $${trig(a, b)} = r\\cos(x - \\varphi)$ pour tout réel $x$.`,
            `$${r}$`, [`$${x * x + y * y}$`, `$${x + y}$`, `$${Math.abs(x - y)}$`],
            'Développe $r\\cos(x - \\varphi)$ et identifie les coefficients de $\\cos x$ et de $\\sin x$.',
            `On obtient $r\\cos\\varphi = ${a}$ et $r\\sin\\varphi = ${b}$ : élève au carré et additionne.`,
            `$r\\cos\\varphi = ${a}$ et $r\\sin\\varphi = ${b}$, donc $r^{2} = ${sq(a)} + ${sq(b)} = ${x * x + y * y}$ et, comme $r > 0$, $r = ${r}$.`, String(r));
        },
        phase() {
          const [m1, m2, base, d, c0, s0] = pick([
            ['\\sqrt{3}', '1', 'r2', 6, '\\dfrac{\\sqrt{3}}{2}', '\\dfrac{1}{2}'],
            ['1', '\\sqrt{3}', 'r2', 3, '\\dfrac{1}{2}', '\\dfrac{\\sqrt{3}}{2}'],
            ['1', '1', 'rs', 4, '\\dfrac{\\sqrt{2}}{2}', '\\dfrac{\\sqrt{2}}{2}']
          ]);
          const sx = pick([1, -1]), sy = pick([1, -1]), k = pick([1, 2, 3]);
          const mag = (m) => (k === 1 ? m : m === '1' ? String(k) : `${k}${m}`);
          const coef = (m, s) => (s < 0 ? '-' : '') + mag(m);
          const a2 = (m) => (m === '1' ? k * k : 3 * k * k);
          const rTex = base === 'r2' ? String(2 * k) : (k === 1 ? '\\sqrt{2}' : `${k}\\sqrt{2}`);
          const n = sy * (sx > 0 ? 1 : d - 1);
          const norm = (u) => (u > d ? u - 2 * d : u <= -d ? u + 2 * d : u);
          const ans = piTex(n, d);
          const sgn = (s, x) => (s < 0 ? '-' : '') + x;
          return Q(id, t, 'Angle dans $r\\cos(x - \\varphi)$', 'Mettre $a\\cos x + b\\sin x$ sous la forme $r\\cos(x - \\varphi)$',
            `On écrit $${U.poly([[coef(m1, sx), '\\cos x'], [coef(m2, sy), '\\sin x']])} = r\\cos(x - \\varphi)$ avec $r > 0$ et $\\varphi \\in \\,]-\\pi ; \\pi]$. Quelle est la valeur de $\\varphi$ ?`,
            `$${ans}$`, [`$${piTex(-n, d)}$`, `$${piTex(norm(d - n), d)}$`, `$${piTex(norm(n - d), d)}$`],
            'On a $r = \\sqrt{a^{2} + b^{2}}$, $\\cos\\varphi = \\dfrac{a}{r}$ et $\\sin\\varphi = \\dfrac{b}{r}$.',
            `Ici $r = ${rTex}$ ; les signes de $\\cos\\varphi$ et de $\\sin\\varphi$ indiquent le quart de cercle.`,
            `$r = \\sqrt{${a2(m1)} + ${a2(m2)}} = ${rTex}$, $\\cos\\varphi = ${sgn(sx, c0)}$ et $\\sin\\varphi = ${sgn(sy, s0)}$, donc $\\varphi = ${ans}$.`, null);
        },
        compte() {
          const [x, y, r] = pick(TRIP), a = x * pick([1, -1]), b = y * pick([1, -1]);
          const c = pick([r, -r, R(1, r - 1), -R(1, r - 1), r + R(1, 3), -(r + R(1, 3))]);
          const nb = Math.abs(c) > r ? 0 : Math.abs(c) === r ? 1 : 2;
          const sf = (p, q) => (p < 0 ? '-' : '') + fracTex(Math.abs(p), q);
          const concl = nb === 0 ? `$\\left|${sf(c, r)}\\right| > 1$ : il n'y a aucune solution.`
            : nb === 1 ? `Le cosinus ne prend la valeur $${sf(c, r)}$ qu'une fois par période : $x - \\varphi$ prend une seule valeur modulo $2\\pi$, d'où une seule solution.`
              : `$\\left|${sf(c, r)}\\right| < 1$ : le cosinus prend cette valeur deux fois par période, d'où deux solutions.`;
          return Q(id, t, 'Nombre de solutions de $a\\cos x + b\\sin x = c$', 'Résoudre une équation $a\\cos x + b\\sin x = c$',
            `Combien l'équation $${trig(a, b)} = ${c}$ a-t-elle de solutions dans $[0 ; 2\\pi[$ ?`,
            `$${nb}$`, [0, 1, 2, 4].filter((v) => v !== nb).map((v) => `$${v}$`),
            'Écris le membre de gauche sous la forme $r\\cos(x - \\varphi)$ avec $r = \\sqrt{a^{2} + b^{2}}$.',
            `On a $r = ${r}$ : compare la valeur absolue du second membre à $r$.`,
            `$r = \\sqrt{${sq(a)} + ${sq(b)}} = ${r}$, donc l'équation équivaut à $\\cos(x - \\varphi) = ${sf(c, r)}$. Quand $x$ décrit $[0 ; 2\\pi[$, $x - \\varphi$ décrit un intervalle de longueur $2\\pi$. ${concl}`, String(nb));
        },
        arc() {
          const isCos = Math.random() < 0.5;
          const list = isCos
            ? [['1', 0, 1], ['\\dfrac{\\sqrt{3}}{2}', 1, 6], ['\\dfrac{\\sqrt{2}}{2}', 1, 4], ['\\dfrac{1}{2}', 1, 3], ['0', 1, 2], ['-\\dfrac{1}{2}', 2, 3], ['-\\dfrac{\\sqrt{2}}{2}', 3, 4], ['-\\dfrac{\\sqrt{3}}{2}', 5, 6], ['-1', 1, 1]]
            : [['-1', -1, 2], ['-\\dfrac{\\sqrt{3}}{2}', -1, 3], ['-\\dfrac{\\sqrt{2}}{2}', -1, 4], ['-\\dfrac{1}{2}', -1, 6], ['0', 0, 1], ['\\dfrac{1}{2}', 1, 6], ['\\dfrac{\\sqrt{2}}{2}', 1, 4], ['\\dfrac{\\sqrt{3}}{2}', 1, 3], ['1', 1, 2]];
          const [y, n, d] = pick(list);
          const f = isCos ? '\\arccos' : '\\arcsin', fn = isCos ? '\\cos' : '\\sin';
          const itv = isCos ? '[0 ; \\pi]' : '\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]';
          const ans = piTex(n, d);
          const others = U.shuffleArray(list.filter((e) => e[1] / e[2] !== n / d)).map((e) => `$${piTex(e[1], e[2])}$`);
          const dist = (n !== 0 ? [`$${piTex(-n, d)}$`] : []).concat(others.filter((o) => o !== `$${piTex(-n, d)}$`)).slice(0, 3);
          return Q(id, t, `Valeur de $${f}$`, `Utiliser la notation $${f}$`,
            `Quelle est la valeur de $${f}\\left(${y}\\right)$ ?`,
            `$${ans}$`, dist,
            `$${f}\\,y$ est l'unique réel de $${itv}$ dont le ${isCos ? 'cosinus' : 'sinus'} vaut $y$.`,
            `Cherche parmi les angles remarquables de $${itv}$ celui qui convient.`,
            `$${fn}\\left(${ans}\\right) = ${y}$ et $${ans} \\in ${itv}$, donc $${f}\\left(${y}\\right) = ${ans}$.`, null);
        },
        ecriture() {
          const [p, q] = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [2, 7], [5, 7]]);
          const neg = Math.random() < 0.5, isCos = Math.random() < 0.5;
          const yTex = `${neg ? '-' : ''}\\dfrac{${p}}{${q}}`;
          const A = `${isCos ? '\\arccos' : '\\arcsin'}\\left(${yTex}\\right)`;
          const set = (...e) => `$\\left\\{${e.join(' ; ')}\\right\\}$`;
          let good, dist, h2, sol;
          if (isCos) {
            good = set(A, `2\\pi - ${A}`);
            dist = [set(A, `\\pi - ${A}`), set(A, `-${A}`), set(A)];
            h2 = 'La seconde famille est $-\\arccos y$ à $2\\pi$ près : ajoute la bonne période pour revenir dans $[0 ; 2\\pi[$.';
            sol = `$a = ${A} \\in [0 ; \\pi]$ convient, et $-a + 2k\\pi$ n'appartient à $[0 ; 2\\pi[$ que pour $k = 1$. Solutions : $a$ et $2\\pi - a$.`;
          } else if (!neg) {
            good = set(A, `\\pi - ${A}`);
            dist = [set(A, `-${A}`), set(A, `2\\pi - ${A}`), set(A)];
            h2 = 'Les deux familles sont $\\arcsin y$ et $\\pi - \\arcsin y$ à $2\\pi$ près : regarde lesquelles tombent dans $[0 ; 2\\pi[$.';
            sol = `$a = ${A} \\in \\left]0 ; \\dfrac{\\pi}{2}\\right[$ : les solutions dans $[0 ; 2\\pi[$ sont $a$ et $\\pi - a$.`;
          } else {
            good = set(`\\pi - ${A}`, `2\\pi + ${A}`);
            dist = [set(A, `\\pi - ${A}`), set(`-${A}`, `\\pi + ${A}`), set(`2\\pi + ${A}`)];
            h2 = 'Ici $\\arcsin y$ est négatif : ajoute la bonne période pour revenir dans $[0 ; 2\\pi[$.';
            sol = `$a = ${A} \\in \\left]-\\dfrac{\\pi}{2} ; 0\\right[$ n'appartient pas à $[0 ; 2\\pi[$ ; les solutions sont $\\pi - a$ et $2\\pi + a$.`;
          }
          return Q(id, t, 'Écrire des solutions avec arccos ou arcsin', 'Résoudre une équation trigonométrique à l\'aide de arccos ou arcsin',
            `Quel est l'ensemble des solutions de $${isCos ? '\\cos' : '\\sin'} x = ${yTex}$ dans $[0 ; 2\\pi[$ ?`,
            good, dist,
            isCos ? '$\\cos x = y$ équivaut à $x \\equiv \\arccos y \\ [2\\pi]$ ou $x \\equiv -\\arccos y \\ [2\\pi]$.'
              : '$\\sin x = y$ équivaut à $x \\equiv \\arcsin y \\ [2\\pi]$ ou $x \\equiv \\pi - \\arcsin y \\ [2\\pi]$.',
            h2, sol, null);
        },
        multiplicite() {
          const s = R(1, 5), m = R(1, 3), n = R(1, 3);
          let r; do { r = R(-5, 5); } while (r === 0);
          const trin = s === 1 ? 'X^{2} + 1' : `X^{2} + ${s * s}`;
          const lin = U.poly([[1, 'X'], [-r, '']]);
          const pw = (b, e) => (e === 1 ? `(${b})` : `(${b})^{${e}}`);
          const P = `${pw(trin, m)}${pw(lin, n)}`;
          const is = s === 1 ? 'i' : `${s}i`;
          const fact = `(X - ${is})${m > 1 ? `^{${m}}` : ''}(X + ${is})${m > 1 ? `^{${m}}` : ''}${pw(lin, n)}`;
          const k = R(0, 3);
          const ask = [`Quel est l'ordre de multiplicité de la racine $${is}$ de $P$ ?`, `Quel est l'ordre de multiplicité de la racine $${r}$ de $P$ ?`,
            'Quel est le plus petit entier $d$ tel que $P \\in \\mathbb{C}_{d}[X]$ ?', 'Combien $P$ a-t-il de racines complexes distinctes ?'][k];
          const val = [m, n, 2 * m + n, 3][k];
          const fin = [`La racine $${is}$ est d'ordre $${m}$.`, `La racine $${r}$ est d'ordre $${n}$.`,
            `$\\deg P = 2 \\times ${m} + ${n} = ${2 * m + n}$, donc le plus petit entier est $${2 * m + n}$.`, `Les racines distinctes sont $${is}$, $-${is}$ et $${r}$ : il y en a $3$.`][k];
          return Q(id, t, 'Racines et multiplicité dans $\\mathbb{C}[X]$', 'Déterminer les racines et leur multiplicité',
            `Soit $P = ${P}$. ${ask}`,
            `$${val}$`, [`$${val + 1}$`, `$${val + 2}$`, `$${val + 3}$`, `$${val > 1 ? val - 1 : val + 4}$`],
            `Factorise $${trin}$ dans $\\mathbb{C}[X]$.`,
            `On a $${trin} = (X - ${is})(X + ${is})$ : réécris $P$ comme produit de facteurs du premier degré.`,
            `$P = ${fact}$. ${fin}`, String(val));
        },
        factorisation() {
          let a; do { a = R(-4, 4); } while (a === 0);
          const p = R(-2, 2), q = R(1, 3), sum = p * p + q * q;
          const P = U.polyX([1, -2 * p - a, sum + 2 * p * a, -a * sum], 'X');
          const trin = U.polyX([1, -2 * p, sum], 'X');
          const rac = (u, v) => `(${U.poly([[1, 'X'], [-u, ''], [-v, 'i']])})`;
          const lin = (u) => `(${U.poly([[1, 'X'], [-u, '']])})`;
          const opt = (u, v, w) => `$${lin(u)}${rac(v, w)}${rac(v, -w)}$`;
          const donne = t <= 2;
          return Q(id, t, 'Factorisation dans $\\mathbb{C}[X]$', 'Factoriser un polynôme dans $\\mathbb{C}[X]$',
            `Quelle est la factorisation complète de $P = ${P}$ dans $\\mathbb{C}[X]$${donne ? `, sachant que $${a}$ est racine de $P$` : ''} ?`,
            opt(a, p, q), [opt(-a, p, q), opt(a, p, q + 1), opt(a, p + 1, q)],
            donne ? `Écris $P = ${lin(a)}Q$ avec $Q$ de degré 2 et détermine $Q$ par identification des coefficients.`
              : 'Cherche une racine évidente parmi les diviseurs entiers du terme constant, puis écris $P = (X - a)Q$ et identifie $Q$.',
            'Résous $Q = 0$ dans $\\mathbb{C}$ à l\'aide du discriminant : les racines sont conjuguées.',
            `$P = ${lin(a)}(${trin})$. Le trinôme a pour discriminant $\\Delta = ${-4 * q * q} < 0$, donc ses racines sont $${U.poly([[p, ''], [q, 'i']])}$ et $${U.poly([[p, ''], [-q, 'i']])}$. D'où $P = ${lin(a)}${rac(p, q)}${rac(p, -q)}$.`, null);
        },
        racineMultiple() {
          let a, b; do { a = R(-3, 3); b = R(-4, 4); } while (a === b || a === 0 || b === 0);
          const c1 = a * a + 2 * a * b, P = U.polyX([1, -(2 * a + b), c1, -a * a * b], 'X'), dP = U.polyX([3, -2 * (2 * a + b), c1], 'X');
          const lin = (u) => `(X ${u < 0 ? '+' : '-'} ${Math.abs(u)})`;
          return Q(id, t, 'Racine multiple d\'un polynôme', 'Reconnaître une racine multiple avec $P(\\alpha) = P\'(\\alpha) = 0$',
            `Soit $P = ${P}$. Ce polynôme a une racine multiple, entière. Laquelle ?`,
            `$${a}$`, [b, -a, -b, a + 1, a - 1].filter((x) => x !== a).map((x) => `$${x}$`),
            '$\\alpha$ est racine multiple de $P$ si et seulement si $P(\\alpha) = 0$ et $P\'(\\alpha) = 0$.',
            `$P' = ${dP}$ : cherche une racine entière de $P'$, puis vérifie qu'elle annule aussi $P$.`,
            `$P' = ${dP}$ s'annule en $${a}$, et $P(${a}) = 0$ : $${a}$ est racine multiple. En identifiant les coefficients, on trouve $P = ${lin(a)}^{2}${lin(b)}$ : l'autre racine, $${b}$, est simple.`, String(a));
        },
        conjugue() {
          const p = pick([0, 0, 1, -1, 2, -2]), q = R(1, 3), s = p * p + q * q;
          let r; do { r = R(-5, 5); } while (r === 0);
          const K = -r * s * s;
          const z = U.poly([[p, ''], [q, 'i']]);
          const zb = U.poly([[p, ''], [-q, 'i']]);
          const trin = U.polyX([1, -2 * p, s], 'X');
          return Q(id, t, 'Racine double et racines conjuguées', 'Exploiter les racines conjuguées d\'un polynôme réel',
            `Soit $P$ un polynôme unitaire (coefficient dominant égal à 1) à coefficients réels, de degré 5, dont $${z}$ est racine double, et tel que $P(0) = ${K}$. Quelle est la racine réelle de $P$ ?`,
            `$${r}$`, [`$${-r}$`, `$${K}$`, `$${r + 1}$`, `$${r - 1}$`, `$${2 * r}$`],
            `$P$ est à coefficients réels : que dire de $${zb}$ et de sa multiplicité ?`,
            'Deux racines doubles comptent pour 4 racines : il reste une racine $r$, à déterminer avec la valeur de $P(0)$.',
            `$P$ est réel, donc $${zb}$ est aussi racine double. $P$ étant unitaire de degré 5, $P = (${trin})^{2}(X - r)$, car $(X - z)(X - \\overline{z}) = ${trin}$. Alors $P(0) = ${s}^{2} \\times (-r) = ${K}$, donc $r = ${r}$.`, String(r));
        }
      };
      const parPalier = {
        1: ['amplitude', 'arc', 'multiplicite'],
        2: ['amplitude', 'arc', 'ecriture', 'factorisation', 'multiplicite', 'racineMultiple'],
        3: ['phase', 'compte', 'ecriture', 'factorisation', 'conjugue', 'racineMultiple'],
        4: ['phase', 'compte', 'factorisation', 'conjugue']
      };
      return fam[pick(parPalier[t])]();
    }
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function remplacer(q, de, vers) {
    ['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
    return q;
  }
const RETOUCHES = {};
function sansChi(q) {
    const DET = '\\det(A - \\lambda I_2)';
    const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
    const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
      if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
      if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
      const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
      return `$${r}$`;
    });
    const texte = (s) => (typeof s !== 'string' ? s : math(s)
      .replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
      .replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
      .replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
      .replace(/polynôme caractéristique/g, `polynôme $${DET}$`));
    ['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
    remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
    remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
    ['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {};
const SOURCES = {
'veto-02': { sup: ['L1-CMP', 'capes-12'], lyc: ['TX1', 'TX2'] }
};
const EXCLUDED = {
'veto-02': /division euclidienne|\bdivision\b[^.]*polyn|\bpgcd\b|irréductible|factoris[\s\S]*\\mathbb\{R\}\[X\]|\\mathbb\{R\}\[X\][\s\S]*factoris|P''\(|P\^\{\(|Taylor/i
};
const AUTORISES = {
'veto-02': [
      'Carré d\'un nombre complexe', 'Équation avec conjugué', 'Équation du second degré à discriminant négatif',
      'Forme algébrique d\'une puissance', 'Forme exponentielle d\'un nombre complexe', 'Forme trigonométrique d\'un nombre complexe',
      'Inverse d\'un nombre complexe', 'Produit de deux nombres complexes', 'Produit d\'un complexe par son conjugué',
      'Produit en forme exponentielle', 'Puissance d\'un nombre complexe', 'Puissance d\'un nombre complexe (formule de Moivre)',
      'Quotient de deux nombres complexes', 'Quotient en forme exponentielle', 'Racines carrées d\'un nombre complexe'
    ]
};
const TITRES = {
    'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
    'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
    'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
    'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
    'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
    'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
    'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
    'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
    'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
    'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
  };
function harmoniser(q) {
    q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
      .replace(/\b([23])x([23])\b/g, '$1×$2')
      .replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
    remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
    remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
    remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
    remplacer(q, ', d\'où la nilpotence', '');
    remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
    remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
    remplacer(q, ' (point d\'inflexion)', '');
    if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
    if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
    return q;
  }
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
    VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
    _vetoGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const src = SOURCES[chapterId] || {};
      const AG = window.MathsAdvancedGenerators;
      const SD = window.MathsGenerators.SANTE_DEDICATED || {};
      const pool = [];
      if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
        const poids = DED_WEIGHT[chapterId] || 2;
        for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
      }
      if (AG) {
        (src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
        if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
      }
      (src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
      if (!pool.length) return null;
      const exclu = EXCLUDED[chapterId];
      let kind, q = null;
      for (let essai = 0; essai < 40; essai++) {
        const [k, fn] = pick(pool);
        kind = k;
        try {
          q = fn();
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) return null;
        const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
        if (remplace) {
          q = remplace(t, chapterId);
          kind = 'ded';
          break;
        }
        if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
          q = null;
          continue;
        }
        if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
        q = null;
      }
      if (!q) return null;
      const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
      if (retouche) q = retouche(q);
      harmoniser(q);
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._vetoGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
    for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
    if (q.options) q.options = q.options.map(borne1);
    return q;
  };
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
    const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
    });
  };
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
    const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
    let b = '';
    for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
    for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
    b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
    return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
  };
const TRIPLETS02 = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25]];
const cpx02 = (a, b) => (b === 0 ? `${a}` : `${a === 0 ? '' : a} ${a === 0 ? (b < 0 ? '-' : '') : b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}i`.trim().replace(/^- /, '-').replace(/ i$/, ' i'));
const cosDouble02 = () => {
    const q = rnd(3, 9); let p = rnd(1, q - 1); while (G.gcd(p, q) > 1) p = rnd(1, q - 1);
    const s = pick([1, -1]) * p, f = pick(['cos', 'sin']), n = f === 'cos' ? 2 * p * p - q * q : q * q - 2 * p * p;
    return exo({
      title: 'Cosinus de l\'angle double', skill: 'Utiliser une formule de duplication',
      statement: r`Un réel $a$ vérifie $${'\\' + f} a = ${fr(s, q)}$. **Calcule $\cos(2a)$.**${IRR}`, answer: qa(n, q * q), placeholder: 'Fraction irréductible',
      hint1: r`Il n'est pas nécessaire de trouver $a$. Quelle formule donne $\cos(2a)$ avec seulement $${'\\' + f} a$ ?`, hint2: f === 'cos' ? r`$\cos(2a) = 2\cos^2 a - 1$.` : r`$\cos(2a) = 1 - 2\sin^2 a$.`,
      solution: f === 'cos' ? r`$\cos(2a) = 2\cos^2 a - 1 = 2 \times ${fr(p * p, q * q)} - 1 = \dfrac{${2 * p * p} - ${q * q}}{${q * q}} = ${fr(n, q * q)}$.

Le signe de $\cos a$ n'intervient pas, car on prend son carré.` : r`$\cos(2a) = 1 - 2\sin^2 a = 1 - 2 \times ${fr(p * p, q * q)} = \dfrac{${q * q} - ${2 * p * p}}{${q * q}} = ${fr(n, q * q)}$.

Le signe de $\sin a$ n'intervient pas, car on prend son carré.`
    });
  };
const moduleQuotient02 = () => {
    const t = pick(TRIPLETS02), k = pick([1, 1, 2]), u = pick(TRIPLETS02.filter((x) => x[2] !== t[2])), e = () => pick([1, -1]);
    const a = [k * t[0] * e(), k * t[1] * e()], b = [u[0] * e(), u[1] * e()], prod = Math.random() < 0.35, m = k * t[2];
    return exo({
      title: 'Module d\'un produit ou d\'un quotient', skill: 'Utiliser les propriétés du module',
      statement: prod ? r`Calcule le module de $z = (${cpx02(...a)})(${cpx02(...b)})$.` : r`Calcule le module de $z = \dfrac{${cpx02(...a)}}{${cpx02(...b)}}$.${IRR}`,
      answer: prod ? String(m * u[2]) : qa(m, u[2]), placeholder: prod ? 'Un entier' : 'Fraction irréductible',
      hint1: r`Ne calcule pas $z$ sous forme algébrique : c'est inutile.`, hint2: prod ? r`$|z_1z_2| = |z_1|\,|z_2|$.` : r`$\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$.`,
      solution: r`$|${cpx02(...a)}| = \sqrt{${a[0] ** 2} + ${a[1] ** 2}} = \sqrt{${m * m}} = ${m}$ et $|${cpx02(...b)}| = \sqrt{${b[0] ** 2} + ${b[1] ** 2}} = ${u[2]}$.

${prod ? r`Le module d'un produit est le produit des modules : $|z| = ${m} \times ${u[2]} = ${m * u[2]}$.` : r`Le module d'un quotient est le quotient des modules : $|z| = ${fr(m, u[2])}$.`}`
    });
  };
const degre02 = () => {
    const n = rnd(3, 6), a = rnd(2, 5), m = rnd(1, n - 1), b = rnd(1, 5), c = rnd(1, 6), chute = Math.random() < 0.65, k = chute ? -a : pick([a + 1, -a - 2]), e = rnd(-6, 6, [0, -c]);
    const P = `${a}X^${n} ${pm(b)}X^${m} ${pm(c)}`.replace('X^1 ', 'X '), Q = `${k}X^${n} ${pm(e)}`, d = chute ? m : n;
    return exo({
      title: 'Degré d\'une somme et d\'un produit', skill: 'Calculer avec les degrés',
      statement: r`Soit $P = ${P}$ et $Q = ${Q}$.

**Donne le couple (degré de $P + Q$ ; degré de $PQ$).**${COUPLE}`, answer: `(${d} ; ${2 * n})`, placeholder: '(degré de P + Q ; degré de PQ)',
      hint1: r`Pour la somme, regarde ce que devient le terme en $X^{${n}}$.`, hint2: r`$\deg(PQ) = \deg P + \deg Q$, mais on sait seulement que $\deg(P + Q) \le \max(\deg P, \deg Q)$.`,
      solution: r`**Somme.** Le terme en $X^{${n}}$ a pour coefficient $${a} ${pm(k)} = ${a + k}$. ${chute ? r`Il disparaît. Le terme suivant, en ${m === 1 ? '$X$' : `$X^{${m}}$`}, reste : le degré est $${m}$.` : r`Il n'est pas nul : le degré est $${n}$.`}

**Produit.** Le terme de plus haut degré est $${a} \times ${par(k)}\,X^{${2 * n}}$, donc le degré est $${n} + ${n} = ${2 * n}$.`
    });
  };
const viete02 = () => {
    const a = pick([1, 2, 3, 4, 5]); let b, c; do { b = rnd(-9, 9, [0]); c = rnd(1, 12); } while (b * b - 4 * a * c >= 0);
    return exo({
      title: 'Somme et produit des solutions', skill: 'Utiliser les coefficients d\'une équation du second degré',
      statement: r`Les deux solutions complexes de $${poly([a, b, c], 'z')} = 0$ sont $z_1$ et $z_2$.

**Donne le couple $(z_1 + z_2 ; z_1z_2)$ sans résoudre l'équation.**

*Écrire un couple d'entiers ou de fractions irréductibles, par exemple (1/2 ; 3).*`, answer: `(${qa(-b, a)} ; ${qa(c, a)})`, placeholder: '(somme ; produit)',
      hint1: r`Écris l'équation sous la forme $az^2 + bz + c = 0$ et repère $a$, $b$ et $c$ avec leurs signes.`, hint2: r`La somme des solutions vaut $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$.`,
      solution: r`Ici, $a = ${a}$, $b = ${b}$ et $c = ${c}$.

$z_1 + z_2 = -\dfrac{b}{a} = ${fr(-b, a)}$ et $z_1z_2 = \dfrac{c}{a} = ${fr(c, a)}$.

**Contrôle.** $\Delta = ${b * b} - ${4 * a * c} = ${b * b - 4 * a * c} < 0$ : les solutions sont conjuguées, donc leur somme est réelle et leur produit $|z_1|^2$ est positif.`
    });
  };
const sinQuadrant02 = () => {
    const [p, s, h] = pick(TRIPLETS02), sg = pick([1, -1]), z = pick([[r`]0 ; \pi[`, 1], [r`]-\pi ; 0[`, -1]]), quoi = pick(['sin', 'tan', 'sin2']);
    const [n, d] = quoi === 'sin' ? [z[1] * s, h] : quoi === 'tan' ? [z[1] * s * sg, p] : [2 * z[1] * s * sg * p, h * h], nom = { sin: r`\sin a`, tan: r`\tan a`, sin2: r`\sin(2a)` }[quoi];
    return exo({
      title: 'Du cosinus au sinus, avec le bon signe', skill: 'Utiliser cos² a + sin² a = 1 et un intervalle',
      statement: r`Un réel $a$ de $${z[0]}$ vérifie $\cos a = ${fr(sg * p, h)}$. **Calcule $${nom}$.**${IRR}`, answer: qa(n, d), placeholder: 'Fraction irréductible',
      hint1: r`Commence par $\sin^2 a = 1 - \cos^2 a$.`, hint2: r`Sur $${z[0]}$, le sinus est strictement ${z[1] > 0 ? 'positif' : 'négatif'}.${quoi === 'sin' ? '' : quoi === 'tan' ? r` Ensuite, $\tan a = \dfrac{\sin a}{\cos a}$.` : r` Ensuite, $\sin(2a) = 2\sin a\cos a$.`}`,
      solution: r`$\sin^2 a = 1 - \cos^2 a = 1 - ${fr(p * p, h * h)} = ${fr(s * s, h * h)}$, donc $\sin a = \pm ${fr(s, h)}$.

Comme $a \in ${z[0]}$, on a $\sin a ${z[1] > 0 ? '>' : '<'} 0$, donc $\sin a = ${fr(z[1] * s, h)}$.${quoi === 'sin' ? '' : quoi === 'tan' ? r`

$\tan a = \dfrac{\sin a}{\cos a} = ${fr(n, d)}$.` : r`

$\sin(2a) = 2\sin a\cos a = 2 \times \left(${fr(z[1] * s, h)}\right) \times \left(${fr(sg * p, h)}\right) = ${fr(n, d)}$.`}`
    });
  };
const unPlusTan02 = () => {
    let p, q; do { p = rnd(1, 7); q = rnd(1, 5); } while (G.gcd(p, q) > 1); const s = pick([1, -1]) * p, c2 = [q * q, p * p + q * q], quoi = pick(['cos2', 'cosd']), n = quoi === 'cos2' ? c2[0] : q * q - p * p;
    return exo({
      title: 'Passer de la tangente au cosinus', skill: 'Utiliser 1 + tan² a = 1/cos² a',
      statement: r`Un réel $a$ vérifie $\tan a = ${fr(s, q)}$. **Calcule $${quoi === 'cos2' ? r`\cos^2 a` : r`\cos(2a)`}$.**${IRR}`, answer: qa(n, c2[1]), placeholder: 'Fraction irréductible',
      hint1: r`Une formule relie $\tan^2 a$ et $\cos^2 a$.`, hint2: r`$1 + \tan^2 a = \dfrac{1}{\cos^2 a}$.${quoi === 'cos2' ? '' : r` Ensuite, $\cos(2a) = 2\cos^2 a - 1$.`}`,
      solution: r`La formule $1 + \tan^2 a = \dfrac{1}{\cos^2 a}$ évite de chercher $a$ : $\dfrac{1}{\cos^2 a} = 1 + \tan^2 a = 1 + ${fr(p * p, q * q)} = ${fr(c2[1], q * q)}$, donc $\cos^2 a = ${fr(q * q, c2[1])}$.${quoi === 'cos2' ? '' : r`

$\cos(2a) = 2\cos^2 a - 1 = ${fr(2 * q * q, c2[1])} - 1 = ${fr(n, c2[1])}$.`}`
    });
  };
const produitReel02 = () => {
    const reel = Math.random() < 0.5, x = rnd(-6, 6, [0]); let a, b, c;
    do { b = rnd(-5, 5, [0]); c = rnd(-5, 5, [0]); a = reel ? -x * c / b : x * b / c; } while (!Number.isInteger(a) || Math.abs(a) > 12);
    return exo({
      title: 'Rendre un produit réel ou imaginaire pur', skill: 'Séparer partie réelle et partie imaginaire',
      statement: r`Trouve le réel $x$ pour lequel $z = (${cpx02(0, a) === '0' ? 'x' : `x ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}i`})(${cpx02(b, c)})$ est ${reel ? 'un nombre réel' : 'un imaginaire pur'}.`, answer: String(x), placeholder: 'Un entier',
      hint1: r`Développe le produit et regroupe les termes sans $i$ et les termes avec $i$.`, hint2: reel ? r`$z$ est réel si et seulement si $\text{Im}(z) = 0$.` : r`$z$ est imaginaire pur si et seulement si $\text{Re}(z) = 0$.`,
      solution: r`On développe avec $i^2 = -1$ : $\text{Re}(z) = ${co(b)}x ${pm(-a * c)}$ et $\text{Im}(z) = ${co(c)}x ${pm(a * b)}$.

${reel ? r`$z$ est réel quand $${co(c)}x ${pm(a * b)} = 0$, donc $x = ${x}$.

**Contrôle.** Pour $x = ${x}$, $z = ${x * b - a * c}$.` : r`$z$ est imaginaire pur quand $${co(b)}x ${pm(-a * c)} = 0$, donc $x = ${x}$.

**Contrôle.** Pour $x = ${x}$, $z = ${cpx02(0, x * c + a * b)}$.`}`
    });
  };
const quotient02 = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-5, 5, [0]), c = rnd(-7, 7, [0]), P = [1, b - a, c - a * b, -a * c];
    return exo({
      title: 'Quotient d\'un polynôme par X − α', skill: 'Factoriser en identifiant les coefficients', answerType: 'developpement',
      statement: r`Le réel $${a}$ est racine de $P = ${poly(P, 'X')}$. Donc $P = (X ${pm(-a)})\,Q$, avec $Q$ un polynôme de degré $2$.

**Donne $Q$ sous forme développée.**

*Écrire par exemple 2X^2-3X+1.*`, answer: poly([1, b, c], 'X').replace(/ /g, ''), placeholder: 'X^2 + …',
      hint1: r`Pose $Q = X^2 + bX + c$. Le coefficient de $X^2$ est $1$, comme celui de $X^3$ dans $P$.`, hint2: r`Développe $(X ${pm(-a)})(X^2 + bX + c)$. Le coefficient de $X^2$ donne $b$, le coefficient constant donne $c$.`,
      solution: r`On pose $Q = X^2 + bX + c$. En développant, $(X ${pm(-a)})Q = X^3 + (b ${pm(-a)})X^2 + (c ${pm(-a)}b)X ${a > 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}c$.

• Terme constant : $${co(-a)}c = ${P[3]}$, donc $c = ${c}$.
• Terme en $X^2$ : $b ${pm(-a)} = ${P[1]}$, donc $b = ${b}$.
• Contrôle avec le terme en $X$ : $${c} ${pm(-a * b)} = ${P[2]}$, c'est bien le coefficient de $P$.

Donc $Q = ${poly([1, b, c], 'X')}$.`.replace(/\(c ([+-]) 1b\)/, '(c $1 b)')
    });
  };
const figureComplexe02 = () => {
    const pts = []; const pris = (p) => pts.some((q) => q[0] === p[0] && q[1] === p[1]);
    while (pts.length < 2) { const p = [rnd(-4, 4, [0]), rnd(-3, 3, [0])]; if (!pris(p) && (!pts.length || (Math.abs(p[0] - pts[0][0]) + Math.abs(p[1] - pts[0][1]) >= 4 && p[0] !== pts[0][0] && p[1] !== pts[0][1]))) pts.push(p); }
    const [A, B] = pts, quoi = pick(['module', 'conj', 'prod']), g = repere(-5, 5, -4, 4, 34), lab = (n, p) => `point ${n} d'abscisse ${p[0]} et d'ordonnée ${p[1]}`;
    const fig = svg(g.w, g.h, `Plan complexe quadrillé avec le ${lab('A', A)}, et le ${lab('B', B)}`, g.b + [['A', A], ['B', B]].map(([n, p]) => dot(g.X(p[0]), g.Y(p[1]), n === 'A' ? BLUE : RED, 5) + T(g.X(p[0]) + 12, g.Y(p[1]) - 9, n, { c: n === 'A' ? BLUE : RED, s: 16 })).join(''));
    const d = [B[0] - A[0], B[1] - A[1]], n = quoi === 'module' ? d[0] ** 2 + d[1] ** 2 : quoi === 'conj' ? 2 * A[0] : A[0] * B[0] - A[1] * B[1];
    const nom = { module: '|z_B - z_A|^2', conj: r`z_A + \overline{z_A}`, prod: r`\text{Re}(z_Az_B)` }[quoi];
    return exo({
      title: 'Lire des affixes dans le plan complexe', skill: 'Passer du dessin au calcul',
      statement: r`Dans le plan complexe, on a placé les points $A$ et $B$, d'affixes $z_A$ et $z_B$.${fig}**Calcule $${nom}$.**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Lis les coordonnées de ${quoi === 'conj' ? '$A$' : '$A$ et de $B$'} : l'affixe d'un point de coordonnées $(a ; b)$ est $a + ib$.`,
      hint2: { module: r`$|z_B - z_A|$ est la distance $AB$.`, conj: r`$z_A$ et son conjugué ont la même partie réelle et des parties imaginaires opposées.`, prod: r`$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$.` }[quoi],
      solution: r`On lit les coordonnées sur les axes gradués : $z_A = ${cpx02(...A)}$${quoi === 'conj' ? '' : r` et $z_B = ${cpx02(...B)}$`}.

${{ module: r`$z_B - z_A = ${cpx02(...d)}$, donc $|z_B - z_A|^2 = ${par(d[0])}^2 + ${par(d[1])}^2 = ${n}$. C'est le carré de la distance $AB$.`, conj: r`$z_A + \overline{z_A} = (${cpx02(...A)}) + (${cpx02(A[0], -A[1])}) = ${n}$. C'est le double de la partie réelle.`, prod: r`$\text{Re}(z_Az_B) = ${par(A[0])} \times ${par(B[0])} - ${par(A[1])} \times ${par(B[1])} = ${n}$.` }[quoi]}`
    });
  };
const programmeTrinomes02 = () => {
    const L = []; while (L.length < 4) { const b = rnd(-6, 6); if (!L.includes(b)) L.push(b); } const c = pick([1, 4, 9, 2, 3]), val = L.map((b) => { const d = b * b - 4 * c; return d > 0 ? 2 : d === 0 ? 1 : 0; }), S = total(val);
    return exo({
      title: 'Programme : compter les racines réelles', skill: 'Suivre un programme avec des conditions',
      statement: `La fonction racines étudie le trinôme $az^2 + bz + c$.${code(['def racines(a, b, c):', '    d = b * b - 4 * a * c', '    if d > 0:', '        return 2', '    if d == 0:', '        return 1', '    return 0', '', 'def total(L, c):', '    s = 0', '    for b in L:', '        s = s + racines(1, b, c)', '    return s'])}**Que renvoie \`total([${L.join(', ')}], ${c})\` ?**`, answer: String(S), placeholder: 'Un entier',
      hint1: 'La boucle prend une à une les valeurs de la liste et les met dans b. Fais un tableau avec b, d et la valeur renvoyée par racines.', hint2: r`Ici, $a = 1$ et $c = ${c}$, donc $d = b^2 - ${4 * c}$.`,
      solution: r`Pour chaque $b$ de la liste, $d = b^2 - ${4 * c}$ :

${L.map((b, i) => r`• $b = ${b}$ : $d = ${b * b - 4 * c}$, la fonction renvoie $${val[i]}$`).join(' ;\n')}.

Le programme renvoie la somme de ces quatre nombres : $${S}$. C'est le nombre total de racines réelles de ces quatre trinômes.`
    });
  };
const VRAI02 = [
    [r`Si un polynôme de degré au plus $n$ a au moins $n + 1$ racines distinctes, c'est le polynôme nul.`, r`Un polynôme non nul de degré $d \le n$ a au plus $d$ racines distinctes.`],
    [r`Pour tous complexes $z$ et $z'$, $|zz'| = |z|\,|z'|$.`, r`Le module est multiplicatif.`],
    [r`Si $P$ est à coefficients réels et si $P(2 + i) = 0$, alors $P(2 - i) = 0$.`, r`Pour un polynôme à coefficients réels, le conjugué d'une racine est une racine.`],
    [r`Un complexe $z$ est réel si et seulement si $\overline{z} = z$.`, r`$\overline z = z$ équivaut à $\text{Im}(z) = 0$.`],
    [r`Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine complexe.`, r`C'est le théorème de d'Alembert-Gauss.`],
    [r`Pour tout réel $x$, $\sin(\pi - x) = \sin x$.`, r`Les points repérés par $x$ et $\pi - x$ sont symétriques par rapport à l'axe vertical : ils ont la même ordonnée.`]
  ];
const FAUX02 = [
    [r`Pour tous complexes $z$ et $z'$, $|z + z'| = |z| + |z'|$.`, r`Avec $z = 1$ et $z' = -1$ : $0$ d'un côté, $2$ de l'autre. Seule l'inégalité $|z + z'| \le |z| + |z'|$ est vraie.`],
    [r`Pour tous polynômes $P$ et $Q$, $\deg(P + Q) = \max(\deg P, \deg Q)$.`, r`$X^2 + (1 - X^2) = 1$ : deux polynômes de degré $2$ ont ici une somme de degré $0$.`],
    [r`Si $P'(\alpha) = 0$, alors $\alpha$ est une racine multiple de $P$.`, r`Il faut aussi $P(\alpha) = 0$. Pour $P = X^2 + 1$, $P'(0) = 0$, mais $P(0) = 1$.`],
    [r`Pour tout réel $x$, $\arccos(\cos x) = x$.`, r`$\arccos$ prend ses valeurs dans $[0 ; \pi]$ : $\arccos(\cos(-\pi/3)) = \pi/3$.`],
    [r`Pour tout complexe $z$, $z^2 = |z|^2$.`, r`Avec $z = i$ : $z^2 = -1$ et $|z|^2 = 1$. La formule juste est $z\,\overline z = |z|^2$.`],
    [r`Si $a + ib \neq 0$, alors $\arctan\dfrac{b}{a}$ est toujours un argument de $a + ib$.`, r`C'est vrai seulement si $a > 0$. Pour $-1 - i$, on trouverait $\pi/4$, alors que $-3\pi/4$ est un argument.`]
  ];
const juger02 = () => juger({
    titre: 'Complexes et polynômes : juger des affirmations', competence: 'Connaître les hypothèses des propriétés', sujet: r`Pour chaque affirmation, demande-toi si elle est vraie **dans tous les cas**.`,
    vrais: VRAI02, faux: FAUX02, indice: 'Teste chaque égalité sur un exemple très simple.', indice2: r`Essaie $z = i$, $z' = -1$ et le polynôme $X^2 + 1$.`
  });
const racineCarree02 = () => {
    const x = rnd(1, 6), y = rnd(-5, 5, [0]), a = x * x - y * y, b = 2 * x * y, m = x * x + y * y;
    return exo({
      title: 'Racine carrée d\'un complexe', skill: 'Résoudre z² = a par identification',
      statement: r`L'équation $z^2 = ${cpx02(a, b)}$ a deux solutions opposées. Soit $x + iy$ celle dont la partie réelle est strictement positive.

**Donne le couple $(x ; y)$.**${COUPLE}`, answer: `(${x} ; ${y})`, placeholder: '(x ; y)',
      hint1: r`Développe $(x + iy)^2$ et égale les parties réelles, puis les parties imaginaires.`, hint2: r`L'égalité des modules donne une troisième équation : $x^2 + y^2 = |${cpx02(a, b)}| = ${m}$.`,
      solution: r`$(x + iy)^2 = x^2 - y^2 + 2ixy$. On obtient $x^2 - y^2 = ${a}$ et $2xy = ${b}$.

Les modules donnent $x^2 + y^2 = \sqrt{${a * a} + ${b * b}} = ${m}$.

On additionne : $2x^2 = ${a + m}$, donc $x^2 = ${x * x}$ et $x = ${x}$ car $x > 0$. Puis $y = \dfrac{${b}}{2 \times ${x}} = ${y}$.

**Contrôle.** $${x}^2 - ${par(y)}^2 = ${a}$.`
    });
  };
const racineDouble02 = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-5, 5, [a, -a / 2]), m = -2 * a - b, p = a * a + 2 * a * b, q = -a * a * b;
    return exo({
      title: 'Paramètres pour une racine double', skill: 'Traduire une racine multiple par deux équations',
      statement: r`Le réel $${a}$ est une racine multiple de $P = X^3 ${m ? `${m < 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}X^2 ` : ''}+ pX + q$.

**Donne le couple $(p ; q)$.**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(p ; q)',
      hint1: r`Une racine multiple annule aussi le polynôme dérivé.`, hint2: r`Écris d'abord $P'(${a}) = 0$ pour trouver $p$, puis $P(${a}) = 0$ pour trouver $q$.`,
      solution: r`$P' = 3X^2 ${m ? `${m < 0 ? '-' : '+'} ${2 * Math.abs(m)}X ` : ''}+ p$. La condition $P'(${a}) = 0$ s'écrit $${3 * a * a} ${m ? pm(2 * m * a) + ' ' : ''}+ p = 0$, donc $p = ${p}$.

La condition $P(${a}) = 0$ s'écrit $${a ** 3} ${m ? pm(m * a * a) + ' ' : ''}${pm(p * a)} + q = 0$, donc $q = ${q}$.

**Contrôle.** $P = (X ${pm(-a)})^2${b === 0 ? r`\,X` : `(X ${pm(-b)})`}$ : son coefficient constant est bien $${q}$.`
    });
  };
const ANGLES02 = [[1, 6, 'S3', 1], [1, 4, 1, 1], [1, 3, 1, 'S3'], [2, 3, -1, 'S3'], [3, 4, -1, 1], [5, 6, '-S3', 1]];
const ang02 = (p, q) => { const [n, d] = G.simplifyFraction(p, q); const a = Math.abs(n); return n === 0 ? '0' : `${n < 0 ? '-' : ''}${d === 1 ? `${a === 1 ? '' : a}\\pi` : `\\dfrac{${a === 1 ? '' : a}\\pi}{${d}}`}`; };
const partie02 = (x, k) => (typeof x === 'number' ? String(x * k) : (x[0] === '-' ? '-' : '') + (k === 1 ? '' : k) + r`\sqrt{3}`);
const alg02 = ([, , a, b], k, conj) => { const y = partie02(b, k); return `${partie02(a, k)} ${conj ? '-' : '+'} ${y === '1' ? 'i' : y.includes('sqrt') ? 'i' + y.replace(/^(\d)(.*)/, '$2').replace(/^/, '') : y + 'i'}`; };
const COS02 = { 1: [r`\dfrac{\sqrt{3}}{2}`, r`\dfrac{1}{2}`], 4: [r`\dfrac{\sqrt{2}}{2}`, r`\dfrac{\sqrt{2}}{2}`] };
const erreurArgument02 = () => {
    const A = pick(ANGLES02.slice(3)), k = A[2] === -1 && A[3] === 1 ? 1 : pick([1, 1]), [p, q] = A, conj = Math.random() < 0.5, s = conj ? -1 : 1, faux = pick([2, 3, 4]);
    const mod = q === 4 ? r`\sqrt{2}` : '2', cosV = q === 4 ? COS02[4][0] : q === 6 ? COS02[1][0] : COS02[1][1], sinV = q === 4 ? COS02[4][1] : q === 6 ? COS02[1][1] : COS02[1][0];
    const t = faux === 2 ? [(q === 3 ? 5 : q === 6 ? 4 : 1), (q === 3 || q === 6) ? 6 : 4] : faux === 3 ? [p - q, q] : [p, q];
    const l2 = faux === 2 ? (q === 4 ? [cosV, sinV, false] : [sinV, cosV, true]) : [cosV, sinV, true];
    const n = pick([2, 3]), m2 = q === 4 ? (n === 2 ? '2' : r`2\sqrt{2}`) : String(2 ** n), mf = q === 4 ? (n === 2 ? '4' : r`3\sqrt{2}`) : String(2 * n === 4 ? 8 : 6);
    return G._errorQuestion({
      sujet: 'argument et puissance d\'un complexe', competence: 'Contrôler une mise sous forme exponentielle',
      intro: r`Voici le travail d'un étudiant sur $z = ${alg02(A, k, conj)}$. On note $\theta$ un argument de $z$.`,
      lignes: [r`Le module est $|z| = ${mod}$.`, r`$\cos\theta = ${l2[2] ? '-' : ''}${l2[0]}$ et $\sin\theta = ${s < 0 ? '-' : ''}${l2[1]}$`, r`$\theta = ${ang02(s * t[0], t[1])}$ convient.`, r`$z^{${n}} = ${faux === 4 ? mf : m2}\,e^{i\theta'}$, avec $\theta' = ${ang02(s * n * t[0], t[1])}$`],
      fausse: faux,
      pourquoi: { 2: r`Il fallait diviser les parties réelle et imaginaire de $z$ par le module : $\cos\theta = -${cosV}$ et $\sin\theta = ${s < 0 ? '-' : ''}${sinV}$.`, 3: r`La partie réelle est négative : $\theta = ${ang02(s * (p - q), q)}$ a la bonne tangente, mais un cosinus positif. Il faut ajouter $\pi$.`.replace(s < 0 ? 'ajouter' : '¤', s < 0 ? 'retrancher' : '¤'), 4: r`Le module de $z^{${n}}$ est $|z|^{${n}} = ${m2}$.` }[faux],
      correction: r`$|z| = ${mod}$, $\theta = ${ang02(s * p, q)}$, donc $z^{${n}} = ${m2}\,e^{i\theta'}$ avec $\theta' = ${n}\theta = ${ang02(s * n * p, q)}$.`,
      indice: r`Contrôle le signe de $\cos\theta$ et de $\sin\theta$ à chaque ligne.`, indice2: r`$\cos\theta = \dfrac{\text{Re}(z)}{|z|}$, $\sin\theta = \dfrac{\text{Im}(z)}{|z|}$ et $z^n = |z|^n e^{in\theta}$.`
    }, 'veto-02', 3);
  };
const solutionsTrigo02 = () => {
    const f = pick(['cos', 'sin']), k = rnd(2, 6), c = pick([[1, 2], [-1, 2], [1, 3], [-2, 3], [1, 1], [-1, 1]]), dem = Math.random() < 0.4, extr = Math.abs(c[0]) === c[1];
    const v = c[0] / c[1], b1 = f === 'cos' ? Math.acos(v) : Math.asin(v), base = [...new Set((f === 'cos' ? [b1, -b1] : [b1, Math.PI - b1]).map((x) => (((x / (2 * Math.PI)) % 1) + 1) % 1).map((x) => +(x % 1).toFixed(9)))], fin = dem ? k / 2 : k;
    const N = base.reduce((s, x) => { let n = 0; for (let j = 0; j <= k; j++) if (x + j < fin - 1e-9) n++; return s + n; }, 0);
    return exo({
      title: 'Nombre de solutions sur un intervalle', skill: 'Résoudre une équation trigonométrique en changeant d\'angle',
      statement: r`Combien l'équation $${'\\' + f}(${k}x) = ${fr(...c)}$ a-t-elle de solutions dans $[0 ; ${dem ? '' : '2'}\pi[$ ?`, answer: String(N), placeholder: 'Un entier',
      hint1: r`Pose $u = ${k}x$. Dans quel intervalle varie $u$ ?`, hint2: r`Quand $x$ parcourt $[0 ; ${dem ? '' : '2'}\pi[$, $u$ parcourt $[0 ; ${dem ? co(k) : 2 * k}\pi[$. Compte les solutions tour par tour, sur le cercle.`,
      solution: r`On pose $u = ${k}x$ : $x \in [0 ; ${dem ? '' : '2'}\pi[$ équivaut à $u \in [0 ; ${dem ? k : 2 * k}\pi[$.

Sur un tour complet, l'équation $${'\\' + f} u = ${fr(...c)}$ a ${extr ? 'une seule solution' : 'deux solutions'}, car ${extr ? 'c\'est une valeur extrême' : r`$-1 < ${fr(...c)} < 1$`}.

${dem ? r`L'intervalle $[0 ; ${k}\pi[$ contient ${k % 2 ? `$${(k - 1) / 2}$ tour${k > 3 ? 's' : ''} complet${k > 3 ? 's' : ''} et un demi-tour, $[${k - 1}\\pi ; ${k}\\pi[$` : `$${k / 2}$ tour${k > 2 ? 's' : ''} complet${k > 2 ? 's' : ''}`}. ${k % 2 ? r`Sur ce demi-tour, le point du cercle est dans la moitié supérieure ($\sin u \ge 0$), et on y trouve $${N - (k - 1) / 2 * base.length}$ solution${N - (k - 1) / 2 * base.length > 1 ? 's' : ''}.` : ''}` : r`L'intervalle $[0 ; ${2 * k}\pi[$ contient $${k}$ tours complets.`} L'équation a donc $${N}$ solutions.`.replace('donc $1$ solutions', 'donc $1$ solution')
    });
  };
const ordre02 = () => pick([
    () => preuve({
      titre: 'le conjugué d\'une racine', sujet: r`Soit $P = a_nX^n + \dots + a_1X + a_0$ un polynôme à coefficients **réels**, et $z$ une racine complexe de $P$. On veut démontrer que $\overline z$ est aussi une racine de $P$.`,
      etapes: [
        r`Comme $z$ est racine de $P$, on a $a_nz^n + \dots + a_1z + a_0 = 0$.`,
        r`On prend le conjugué des deux membres de cette égalité : $\overline{a_nz^n + \dots + a_1z + a_0} = 0$.`,
        r`Le conjugué d'une somme est la somme des conjugués, et de même pour un produit : $\overline{a_n}\,\overline z^{\,n} + \dots + \overline{a_1}\,\overline z + \overline{a_0} = 0$.`,
        r`Les coefficients sont réels, donc $\overline{a_k} = a_k$ : il reste $a_n\overline z^{\,n} + \dots + a_1\overline z + a_0 = 0$.`,
        r`Le membre de gauche est maintenant $P(\overline z)$ : donc $\overline z$ est racine de $P$.`
      ],
      retenir: r`L'hypothèse « coefficients réels » sert à une étape précise. Sans elle, le résultat est faux : $X - i$ a pour seule racine $i$.`
    }),
    () => preuve({
      titre: 'le module d\'un produit', sujet: r`On veut démontrer que, pour tous complexes $z$ et $z'$, $|zz'| = |z|\,|z'|$.`,
      etapes: [
        r`On calcule le carré du module avec la formule $|w|^2 = w\,\overline w$, pour $w = zz'$ : $|zz'|^2 = zz' \times \overline{zz'}$.`,
        r`On remplace le conjugué du produit par le produit des conjugués : $|zz'|^2 = zz' \times \overline z\;\overline{z'}$.`,
        r`On regroupe les facteurs autrement : $|zz'|^2 = (z\,\overline z)(z'\,\overline{z'}) = |z|^2\,|z'|^2$.`,
        r`Les nombres $|zz'|$ et $|z|\,|z'|$ sont positifs et ont le même carré : ils sont égaux.`
      ],
      retenir: r`Pour démontrer une égalité de modules, on travaille avec les carrés, grâce à $|z|^2 = z\,\overline z$.`
    }),
    () => preuve({
      titre: 'réduire a cos x + b sin x', sujet: r`Soit $(a, b) \neq (0, 0)$. On veut écrire $a\cos x + b\sin x$ sous la forme $r\cos(x - \varphi)$.`,
      etapes: [
        r`On pose $r = \sqrt{a^2 + b^2}$. Ce nombre est strictement positif, car $(a, b) \neq (0, 0)$.`,
        r`On met ce nombre $r$ en facteur : $a\cos x + b\sin x = r\left(\dfrac{a}{r}\cos x + \dfrac{b}{r}\sin x\right)$.`,
        r`La somme des carrés des deux coefficients dans la parenthèse vaut $1$ : il existe un réel $\varphi$ tel que $\dfrac{a}{r} = \cos\varphi$ et $\dfrac{b}{r} = \sin\varphi$.`,
        r`Avec cet angle $\varphi$, la parenthèse devient $\cos\varphi\cos x + \sin\varphi\sin x$.`,
        r`On reconnaît la formule d'addition : cette somme vaut $\cos(x - \varphi)$, ce qui donne le résultat.`
      ],
      retenir: r`On factorise par $\sqrt{a^2 + b^2}$ pour faire apparaître un cosinus et un sinus du même angle.`
    })
  ])();
const polynomeRacines02 = () => {
    const a = rnd(-3, 3), b = rnd(1, 4), c = rnd(-4, 4, [0]), s = 2 * a, m = a * a + b * b, P = [1, -s - c, m + s * c, -m * c];
    return exo({
      title: 'Retrouver un polynôme à partir de ses racines', skill: 'Utiliser les racines conjuguées', answerType: 'developpement',
      statement: r`$P$ est un polynôme de degré $3$ à coefficients réels, de coefficient dominant $1$. Il a pour racines $${c}$ et $${cpx02(a, b)}$.

**Donne $P$ sous forme développée.**

*Écrire par exemple X^3-2X^2+X-5.*`, answer: poly(P, 'X').replace(/ /g, ''), placeholder: 'X^3 + …',
      hint1: r`Les coefficients de $P$ sont réels : quelle est la troisième racine ?`, hint2: r`$(X - z)(X - \overline z) = X^2 - 2\,\text{Re}(z)\,X + |z|^2$.`,
      solution: r`Comme $P$ est à coefficients réels, $${cpx02(a, -b)}$ est aussi racine. On a ainsi les trois racines, donc $P = (X ${pm(-c)})(X - z)(X - \overline z)$ avec $z = ${cpx02(a, b)}$.

$(X - z)(X - \overline z) = X^2 - 2\,\text{Re}(z)\,X + |z|^2 = ${poly([1, -s, m], 'X')}$.

$P = (X ${pm(-c)})(${poly([1, -s, m], 'X')}) = ${poly(P, 'X')}$.

**Contrôle.** $P(${c}) = ${P.map((x, i) => (i ? pm(x * c ** (3 - i)) : String(x * c ** 3))).filter((x) => !/^\+ 0$/.test(x)).join(' ')} = 0$.`
    });
  };
const puissance02 = () => {
    const A = pick(ANGLES02), conj = Math.random() < 0.4, k = pick([1, 1, 2]), [p, q] = A, s = conj ? -1 : 1;
    const but = pick([['un nombre réel', r`$n\theta$ est un multiple de $\pi$`, (n) => (n * p) % q === 0], ['un réel strictement positif', r`$n\theta$ est un multiple de $2\pi$`, (n) => (n * p) % (2 * q) === 0]].concat(q === 3 ? [] : [['un imaginaire pur', r`$n\theta$ est égal à $\dfrac{\pi}{2}$ plus un multiple de $\pi$`, (n) => (2 * n * p) % (2 * q) === q % (2 * q) && (2 * n * p) % q === 0 && (n * p) % q !== 0]]));
    let n = 1; while (!but[2](n)) n++;
    return exo({
      title: 'Plus petite puissance réelle ou imaginaire', skill: 'Raisonner sur l\'argument d\'une puissance',
      statement: r`Soit $z = ${alg02(A, k === 2 && q === 4 ? 2 : 1, conj)}$. **Quel est le plus petit entier $n \ge 1$ tel que $z^n$ soit ${but[0]} ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Écris $z$ sous forme exponentielle : seul l'argument compte ici.`, hint2: r`$z^n = |z|^n e^{in\theta}$ : la condition signifie que ${but[1]}.`,
      solution: r`$z = |z|\,e^{i\theta}$ avec $\theta = ${ang02(s * p, q)}$. Donc $z^n$ a pour argument $n\theta$.

$z^n$ est ${but[0]} si et seulement si ${but[1]}.

${n > 1 ? r`Pour $n = 1${n > 2 ? r`, \dots, ${n - 1}` : ''}$, ce n'est pas le cas. ` : ''}Pour $n = ${n}$, $n\theta = ${ang02(s * n * p, q)}$ convient. La réponse est $${n}$.`
    });
  };
const telescopePoly02 = () => {
    const u = rnd(1, 4), v = rnd(-5, 5, [0]), a = 2 * u, b = u + v;
    return exo({
      title: 'Polynôme vérifiant P(X + 1) − P(X) donné', skill: 'Identifier les coefficients', answerType: 'developpement',
      statement: r`Trouve le polynôme $P$ de degré $2$ tel que $P(X + 1) - P(X) = ${poly([a, b], 'X')}$ et $P(0) = 0$.

*Écrire $P$ sous forme développée, par exemple 3X^2-2X.*`, answer: poly([u, v, 0], 'X').replace(/ /g, ''), placeholder: 'aX^2 + bX',
      hint1: r`Pose $P = uX^2 + vX$ : le coefficient constant est nul, car $P(0) = 0$.`, hint2: r`$P(X + 1) - P(X) = 2uX + u + v$. Identifie les coefficients.`,
      solution: r`On pose $P = uX^2 + vX$ (car $P(0) = 0$).

$P(X + 1) - P(X) = u\left((X + 1)^2 - X^2\right) + v = 2uX + u + v$.

Deux polynômes égaux ont les mêmes coefficients : $2u = ${a}$ et $u + v = ${b}$, donc $u = ${u}$ et $v = ${v}$. Ainsi $P = ${poly([u, v, 0], 'X')}$.

**À quoi ça sert.** Par télescopage, $\displaystyle\sum_{k=0}^{n-1} (${poly([a, b], 'k')}) = P(n) - P(0) = ${poly([u, v, 0], 'n')}$.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-02'(tier) {
      return tire(tier, { 1: [cosDouble02, moduleQuotient02, degre02, viete02], 2: [sinQuadrant02, unPlusTan02, produitReel02, quotient02, figureComplexe02, programmeTrinomes02, juger02], 3: [racineCarree02, racineDouble02, erreurArgument02, solutionsTrigo02, juger02, ordre02], 4: [polynomeRacines02, puissance02, telescopePoly02, ordre02, racineDouble02] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-02"] = "7f5dd9";
