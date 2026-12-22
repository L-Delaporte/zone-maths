// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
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
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, banque) => {
    const v = G.shuffle(banque.filter((x) => x[1])), f = G.shuffle(banque.filter((x) => !x[1])), k = rnd(1, 3);
    return G._multiQuestion(Object.assign({ propositions: v.slice(0, k).concat(f.slice(0, 4 - k)).map(([t, w, p]) => ({ t, v: w, p })) }, o));
  };
const fautive = (o) => exo({
    title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un raisonnement',
    statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe raisonnement contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
    answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`], placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
    solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Raisonnement corrigé.** ${o.correction}`
  });
const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';
const repere = (o) => {
    const [x0, x1] = o.x, [y0, y1] = o.y, W = Math.round((x1 - x0) * o.ux + 50), H = Math.round((y1 - y0) * o.uy + 36);
    const f2 = (v) => Math.round(v * 100) / 100, X = (x) => f2(30 + (x - x0) * o.ux), Y = (y) => f2(H - 20 - (y - y0) * o.uy), ax = Math.max(x0, Math.min(0, x1)), ay = Math.max(y0, Math.min(0, y1));
    const lbl = (v) => String(+v.toFixed(2)).replace('.', ',').replace('-', '−');
    let s = '';
    for (let x = x0; x <= x1 + 1e-9; x += o.px || 1) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/><text x="${X(x)}" y="${Y(ay) + 14}" font-size="11" text-anchor="middle" fill="${GRIS}">${lbl(x)}</text>`;
    for (let y = y0; y <= y1 + 1e-9; y += o.py || 1) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/>${Math.abs(y - ay) < 1e-9 ? '' : `<text x="${X(ax) - 5}" y="${Y(y) + 4}" font-size="11" text-anchor="end" fill="${GRIS}">${lbl(y)}</text>`}`;
    s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" stroke="${GRIS}" stroke-width="1.5"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="1.5"/>`;
    return `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${o.titre}" xmlns="http://www.w3.org/2000/svg">${s}${o.corps(X, Y)}</svg>`;
  };
const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;
const cxL = (a, b) => lin([[a, ''], [b, 'i']]);
const evalP = (P, x) => P.reduceRight((s, c) => s * x + c, 0);
const polX = (P) => lin(P.map((c, i) => [c, i === 0 ? '' : i === 1 ? 'X' : `X^${i}`]).reverse());
const quotCMP = () => {
    const c = rnd(1, 4), d = rnd(-4, 4, [0]), a = rnd(-6, 6, [0]), b = rnd(-6, 6, [0]), n = c * c + d * d, x = a * c + b * d, y = b * c - a * d;
    if (!x || !y) return quotCMP();
    return exo({
      title: 'Quotient de deux nombres complexes', skill: 'Mettre un quotient sous forme algébrique', statement: r`On écrit $\dfrac{${cxL(a, b)}}{${cxL(c, d)}} = x + iy$, avec $x$ et $y$ réels.

**Donner le couple $(x, y)$.**

*Écrire $(x ; y)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(x, n)} ; ${ft(y, n)})`, placeholder: 'Ex. : (1/2 ; -3)', hint1: 'Rends le dénominateur réel.', hint2: r`Multiplie le numérateur et le dénominateur par $${cxL(c, -d)}$, le conjugué du dénominateur.`,
      solution: r`On multiplie par le conjugué du dénominateur : $\dfrac{${cxL(a, b)}}{${cxL(c, d)}} = \dfrac{(${cxL(a, b)})(${cxL(c, -d)})}{${c}^2 + ${par(d)}^2} = \dfrac{${cxL(x, y)}}{${n}}$.

Donc $x = ${fr(x, n)}$ et $y = ${fr(y, n)}$.`
    });
  };
const formeCMP = () => {
    const R = rnd(1, 5), [t, re, im, k, kl] = pick([[1, `${R === 1 ? '' : R}`, `${R === 1 ? '' : R}\\sqrt{3}`, '1/3', r`\dfrac{\pi}{3}`], [2, `-${R === 1 ? '' : R}`, `${R === 1 ? '' : R}\\sqrt{3}`, '2/3', r`\dfrac{2\pi}{3}`], [3, `${R === 1 ? '' : R}\\sqrt{3}`, `${R === 1 ? '' : R}`, '1/6', r`\dfrac{\pi}{6}`], [4, `-${R === 1 ? '' : R}\\sqrt{3}`, `${R === 1 ? '' : R}`, '5/6', r`\dfrac{5\pi}{6}`], [5, `${R === 1 ? '' : R}`, `-${R === 1 ? '' : R}\\sqrt{3}`, '-1/3', r`-\dfrac{\pi}{3}`], [6, `-${R === 1 ? '' : R}\\sqrt{3}`, `-${R === 1 ? '' : R}`, '-5/6', r`-\dfrac{5\pi}{6}`], [7, `-${R === 1 ? '' : R}`, `-${R === 1 ? '' : R}\\sqrt{3}`, '-2/3', r`-\dfrac{2\pi}{3}`]]);
    const seul = (s) => (s === '' ? '1' : s === '-' ? '-1' : s), neg = im.startsWith('-'), I = neg ? im.slice(1) : im, z = `${seul(re)} ${neg ? '-' : '+'} ${I}i`;
    const cs = { 1: [r`\frac{1}{2}`, r`\frac{\sqrt{3}}{2}`], 2: [r`-\frac{1}{2}`, r`\frac{\sqrt{3}}{2}`], 3: [r`\frac{\sqrt{3}}{2}`, r`\frac{1}{2}`], 4: [r`-\frac{\sqrt{3}}{2}`, r`\frac{1}{2}`], 5: [r`\frac{1}{2}`, r`-\frac{\sqrt{3}}{2}`], 6: [r`-\frac{\sqrt{3}}{2}`, r`-\frac{1}{2}`], 7: [r`-\frac{1}{2}`, r`-\frac{\sqrt{3}}{2}`] }[t];
    return exo({
      title: 'Module et argument', skill: 'Passer à la forme exponentielle', statement: r`On écrit $z = ${z}$ sous la forme $z = re^{ik\pi}$, avec $r > 0$ et $-1 < k \le 1$.

**Donner le couple $(r, k)$.**

*Écrire $(r ; k)$. Par exemple, $3e^{i\pi/4}$ se note $(3 ; 1/4)$.*`,
      answer: `(${2 * R} ; ${k})`, placeholder: 'Ex. : (3 ; 1/4)', hint1: 'Calcule d\'abord le module, puis mets-le en facteur.', hint2: r`Cherche ensuite l'angle dont le cosinus est $${cs[0]}$ et le sinus $${cs[1]}$. Les **deux** signes comptent.`,
      solution: r`$|z|^2 = ${R * R} + ${3 * R * R} = ${4 * R * R}$, donc $r = ${2 * R}$.

$z = ${2 * R}\left(${cs[0]} ${cs[1].startsWith('-') ? '-' : '+'} ${cs[1].replace('-', '')}i\right)$. L'angle dont le cosinus est $${cs[0]}$ et le sinus $${cs[1]}$ est $${kl}$.

Donc $z = ${2 * R}e^{i\theta}$ avec $\theta = ${kl}$, et le couple est $(${2 * R} ; ${k})$.`
    });
  };
const planCMP = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), [t, x, y, e] = pick([['iz', -b, a, 'une rotation d\'un quart de tour, dans le sens direct, autour de $O$'], [r`\overline{z}`, a, -b, 'une symétrie par rapport à l\'axe des réels'], ['-iz', b, -a, 'une rotation d\'un quart de tour, dans le sens indirect, autour de $O$'], [r`-\overline{z}`, -a, b, 'une symétrie par rapport à l\'axe des imaginaires purs'], [r`i\overline{z}`, b, a, 'une symétrie par rapport à l\'axe des réels, puis une rotation d\'un quart de tour'], ['(1 + i)z', a - b, a + b, r`une rotation d'angle $\frac{\pi}{4}$ et un agrandissement de rapport $\sqrt{2}$`]]);
    const fig = repere({ x: [-4, 4], y: [-4, 4], ux: 32, uy: 32, titre: `Plan complexe. Le point M a pour abscisse ${String(a).replace('-', '−')} et pour ordonnée ${String(b).replace('-', '−')}.`, corps: (X, Y) => `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(a)}" y2="${Y(b)}" stroke="${BLEU}" stroke-width="2"/>${point(X, Y, a, b)}<text x="${X(a) + 8}" y="${Y(b) - 7}" font-size="15" font-weight="700" fill="${ROUGE}">M</text>` });
    return exo({
      title: 'Transformer un point du plan complexe', skill: 'Associer une opération sur z à une transformation du plan', statement: `Le point $M$ de la figure a pour affixe $z$.\n\n${fig}\n\n**Quelles sont les coordonnées du point $M'$ d'affixe $${t}$ ?**\n\n*Écrire $(x ; y)$.*`,
      answer: `(${x} ; ${y})`, placeholder: '(x ; y)', hint1: r`Lis l'affixe de $M$, puis fais le calcul.`, hint2: t.includes('overline') ? r`$z = ${cxL(a, b)}$ et $\overline{z} = ${cxL(a, -b)}$.` : r`$z = ${cxL(a, b)}$ et $i^2 = -1$.`,
      solution: r`On lit $z = ${cxL(a, b)}$. Alors $${t} = ${cxL(x, y)}$, donc $M'$ a pour coordonnées $(${x} ; ${y})$.

Géométriquement, on passe de $M$ à $M'$ par ${e}. C'est un bon moyen de contrôler le résultat sur la figure.`
    });
  };
const invCMP = () => {
    const n = pick([7, 11, 13, 17, 19, 10, 9, 14, 15, 20, 26]); let a; do a = rnd(3, n - 2); while (pgcd(a, n) !== 1);
    let x = 1; while ((a * x) % n !== 1) x++;
    return exo({
      title: 'Inverse modulo n', skill: 'Trouver l\'inverse d\'un entier modulo n', statement: r`**Quel est l'entier $x$ compris entre $1$ et $${n - 1}$ tel que $${a}x \equiv 1 \pmod{${n}}$ ?**`,
      answer: String(x), placeholder: 'Un entier', hint1: r`Un tel $x$ existe car $${a}$ et $${n}$ sont premiers entre eux.`, hint2: r`Cherche une relation de Bézout $${a}x + ${n}y = 1$ avec l'algorithme d'Euclide, ou teste les multiples de $${a}$.`,
      solution: r`$${a}$ et $${n}$ sont premiers entre eux : l'inverse existe et il est unique modulo $${n}$.

$${a} \times ${x} = ${a * x} = ${(a * x - 1) / n} \times ${n} + 1$, donc $${a} \times ${x} \equiv 1 \pmod{${n}}$ et $x = ${x}$.`
    });
  };
const dioCMP = () => {
    const a = rnd(5, 17), b = rnd(5, 19); if (pgcd(a, b) !== 1 || a === b) return dioCMP();
    const c = rnd(2, 9); let x = 0; while ((c - a * x) % b !== 0) x++; const y = (c - a * x) / b; if (!y || !x) return dioCMP();
    return exo({
      title: 'Équation ax + by = c en entiers', skill: 'Résoudre une équation diophantienne', statement: r`On cherche les couples d'entiers relatifs $(x, y)$ tels que $${a}x + ${b}y = ${c}$.

**Donner la solution pour laquelle $0 \le x \le ${b - 1}$.**

*Écrire $(x ; y)$.*`,
      answer: `(${x} ; ${y})`, placeholder: '(x ; y)', hint1: r`Cherche d'abord $u$ et $v$ tels que $${a}u + ${b}v = 1$ avec l'algorithme d'Euclide.`, hint2: r`Multiplie par $${c}$, puis utilise la forme générale $(x_0 + ${b}k,\ y_0 - ${a}k)$ pour ramener $x$ entre $0$ et $${b - 1}$.`,
      solution: r`$${a}$ et $${b}$ sont premiers entre eux : l'équation a des solutions. Deux solutions ont des $x$ qui diffèrent d'un multiple de $${b}$ (théorème de Gauss) : une seule vérifie $0 \le x \le ${b - 1}$.

On trouve $x = ${x}$ et $y = ${y}$. **Contrôle.** $${a} \times ${x} + ${b} \times ${par(y)} = ${c}$.

Toutes les solutions sont $(${x} + ${b}k,\ ${y} - ${a}k)$, avec $k \in \mathbb{Z}$.`
    });
  };
const viteCMP = () => {
    const a = pick([1, 1, 2]), b = rnd(-6, 6, [0]), c = rnd(-7, 7, [0]), d = rnd(-9, 9, [0]), s1 = [-b, a], s2 = [c, a], s3 = [-d, a], [q, n, D, sol, h] = pick([
      [r`\alpha^2 + \beta^2 + \gamma^2`, b * b - 2 * a * c, a * a, r`$\alpha^2 + \beta^2 + \gamma^2 = (\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha)$`, r`Développe $(\alpha + \beta + \gamma)^2$.`],
      [r`\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}`, -c, d, r`$\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma} = \dfrac{\beta\gamma + \alpha\gamma + \alpha\beta}{\alpha\beta\gamma}$`, r`Réduis les trois fractions au même dénominateur.`]
    ]);
    return exo({
      title: 'Somme et produit des racines', skill: 'Utiliser les relations entre coefficients et racines', statement: r`On note $\alpha$, $\beta$ et $\gamma$ les trois racines complexes, comptées avec leur multiplicité, de $P = ${polX([d, c, b, a])}$.

**Sans chercher les racines, calculer $${q}$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(n, D), placeholder: 'Ex. : -5/3', hint1: r`Écris $P = ${a === 1 ? '' : a}(X - \alpha)(X - \beta)(X - \gamma)$ et développe : tu obtiens $\alpha + \beta + \gamma$, $\alpha\beta + \beta\gamma + \gamma\alpha$ et $\alpha\beta\gamma$.`, hint2: h,
      solution: r`En comparant les coefficients : $\alpha + \beta + \gamma = ${fr(...s1)}$, $\ \alpha\beta + \beta\gamma + \gamma\alpha = ${fr(...s2)}$, $\ \alpha\beta\gamma = ${fr(...s3)}$.

${sol}, ce qui donne $${fr(n, D)}$.${n < 0 && q.includes('^2') ? ' Une somme de carrés strictement négative montre que les trois racines ne sont pas toutes réelles.' : ''}`
    });
  };
const desCMP = () => {
    const p = rnd(-4, 5), q = rnd(-4, 5, [p]), A = rnd(-5, 5, [0]), B = rnd(-5, 5, [0]), a = A + B, b = -A * q - B * p, f = (t) => (t === 0 ? 'X' : `(${lin([[1, 'X'], [-t, '']])})`), g = (t) => lin([[1, 'X'], [-t, '']]);
    if (!a && !b) return desCMP();
    return exo({
      title: 'Éléments simples avec deux pôles simples', skill: 'Décomposer une fraction en éléments simples', statement: r`On écrit $\dfrac{${lin([[a, 'X'], [b, '']])}}{${p === 0 || q !== 0 ? f(p) + f(q) : f(q) + f(p)}} = \dfrac{a}{${g(p)}} + \dfrac{b}{${g(q)}}$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${A} ; ${B})`, placeholder: '(a ; b)', hint1: r`Pour obtenir $a$, multiplie l'égalité par $${g(p)}$, puis remplace $X$ par une valeur bien choisie.`, hint2: r`$a$ s'obtient avec $X = ${p}$, et $b$ avec $X = ${q}$ : on remplace dans ce qui reste de la fraction.`,
      solution: r`On multiplie par $${g(p)}$ et on remplace $X$ par $${p}$ : $a = \dfrac{${a * p + b}}{${p - q}} = ${A}$.

On multiplie par $${g(q)}$ et on remplace $X$ par $${q}$ : $b = \dfrac{${a * q + b}}{${q - p}} = ${B}$.

**Contrôle.** Le coefficient de $X$ au numérateur est $a + b = ${a}$.`
    });
  };
const racnCMP = () => {
    const n = pick([3, 4, 5, 6]), m = pick([1, 2, 3]), [t, kl, k] = pick([[r`-${m ** n}`, r`\pi`, [1, 1]], [r`${m ** n === 1 ? '' : m ** n}i`, r`\dfrac{\pi}{2}`, [1, 2]], [r`-${m ** n === 1 ? '' : m ** n}i`, r`-\dfrac{\pi}{2}`, [-1, 2]]]), S = [];
    for (let j = 0; j < 2 * n; j++) { const x = red(k[0] + 2 * j * k[1], n * k[1]), v = x[0] / x[1]; if (v > 0 && v < 2) S.push(x); }
    if (m ** n > 300) return racnCMP();
    const z = S[0], grand = rnd(0, 1), w = grand ? S[S.length - 1] : z;
    if (S.length !== n) return racnCMP();
    return exo({
      title: 'Solution d\'une équation zⁿ = a', skill: 'Trouver les racines n-ièmes d\'un nombre complexe', statement: r`On résout $z^{${n}} = ${t}$ dans $\mathbb{C}$. On écrit les solutions sous la forme $re^{ik\pi}$, avec $r > 0$ et $0 < k < 2$.

**Donner le couple $(r, k)$ de la solution dont l'argument est le plus ${grand ? 'grand' : 'petit'}.**

*Écrire $(r ; k)$, par exemple $(3 ; 7/4)$ pour $3e^{7i\pi/4}$.*`,
      answer: `(${m} ; ${ft(...w)})`, placeholder: 'Ex. : (3 ; 7/4)', hint1: r`Écris le second membre sous forme exponentielle.`, hint2: r`$r^{${n}} = ${m ** n}$ et $${n}k\pi = ${kl} + 2j\pi$, avec $j$ entier : on trouve $${n}$ solutions.`,
      solution: r`$${t} = ${m ** n === 1 ? '' : m ** n}e^{i\theta}$ avec $\theta = ${kl}$. On cherche $z = re^{ik\pi}$ : $r^{${n}} = ${m ** n}$, donc $r = ${m}$, et $k = \dfrac{1}{${n}}\left(${fr(...k)} + 2j\right)$ avec $j \in \mathbb{Z}$.

Les valeurs de $k$ dans $]0 ; 2[$ sont ${S.map((x) => `$${fr(...x)}$`).join(', ')}. La plus ${grand ? 'grande' : 'petite'} est $${fr(...w)}$ : le couple est $(${m} ; ${ft(...w)})$.`
    });
  };
const linearCMP = () => {
    const [f, e, w, d] = pick([
      [r`\cos^3 x`, r`a\cos(3x) + b\cos x`, ['1/4', '3/4'], r`$\cos^3 x = \dfrac{(e^{ix} + e^{-ix})^3}{8} = \dfrac{e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}}{8} = \dfrac{2\cos(3x) + 6\cos x}{8}$`],
      [r`\sin^3 x`, r`a\sin(3x) + b\sin x`, ['-1/4', '3/4'], r`$\sin^3 x = \dfrac{(e^{ix} - e^{-ix})^3}{(2i)^3} = \dfrac{e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}}{-8i} = \dfrac{2i\sin(3x) - 6i\sin x}{-8i}$`],
      [r`\cos^4 x`, r`a\cos(4x) + b\cos(2x) + \dfrac{3}{8}`, ['1/8', '1/2'], r`$\cos^4 x = \dfrac{(e^{ix} + e^{-ix})^4}{16} = \dfrac{2\cos(4x) + 8\cos(2x) + 6}{16}$`],
      [r`\sin^4 x`, r`a\cos(4x) + b\cos(2x) + \dfrac{3}{8}`, ['1/8', '-1/2'], r`$\sin^4 x = \dfrac{(e^{ix} - e^{-ix})^4}{(2i)^4} = \dfrac{2\cos(4x) - 8\cos(2x) + 6}{16}$`],
      [r`\cos^5 x`, r`a\cos(5x) + b\cos(3x) + \dfrac{5}{8}\cos x`, ['1/16', '5/16'], r`$\cos^5 x = \dfrac{(e^{ix} + e^{-ix})^5}{32} = \dfrac{2\cos(5x) + 10\cos(3x) + 20\cos x}{32}$`],
      [r`\sin^5 x`, r`a\sin(5x) + b\sin(3x) + \dfrac{5}{8}\sin x`, ['1/16', '-5/16'], r`$\sin^5 x = \dfrac{(e^{ix} - e^{-ix})^5}{(2i)^5} = \dfrac{2i\sin(5x) - 10i\sin(3x) + 20i\sin x}{32i}$`],
      [r`\cos^2 x \sin x`, r`a\sin(3x) + b\sin x`, ['1/4', '1/4'], r`$\cos^2 x \sin x = \dfrac{(e^{2ix} + 2 + e^{-2ix})(e^{ix} - e^{-ix})}{8i} = \dfrac{e^{3ix} + e^{ix} - e^{-ix} - e^{-3ix}}{8i} = \dfrac{2i\sin(3x) + 2i\sin x}{8i}$`],
      [r`\sin^2 x \cos x`, r`a\cos(3x) + b\cos x`, ['-1/4', '1/4'], r`$\sin^2 x \cos x = \dfrac{(e^{2ix} - 2 + e^{-2ix})(e^{ix} + e^{-ix})}{-8} = \dfrac{e^{3ix} - e^{ix} - e^{-ix} + e^{-3ix}}{-8} = \dfrac{2\cos(3x) - 2\cos x}{-8}$`]
    ]), m = pick([1, 1, 2, 4, 8, 16, 32]), M = m === 1 ? '' : m, W = w.map((s) => { const [p, q] = s.split('/').map(Number); return ft(m * p, q); }), cte = (s) => s.replace(/\\dfrac\{(\d)\}\{8\}/, (z, p) => fr(m * p, 8).replace(/\\frac/, '\\dfrac')).replace(/\+ 1\\/, '+ \\');
    return exo({
      title: 'Linéariser une puissance', skill: 'Linéariser avec les formules d\'Euler', statement: r`Pour tout réel $x$, $${M}${f} = ${cte(e)}$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$, avec des entiers ou des fractions.*`,
      answer: `(${W[0]} ; ${W[1]})`, placeholder: 'Ex. : (1/2 ; -3/4)', hint1: r`Remplace $\cos x$ et $\sin x$ par les formules d'Euler, puis développe avec le binôme.`, hint2: r`$\cos x = \dfrac{e^{ix} + e^{-ix}}{2}$ et $\sin x = \dfrac{e^{ix} - e^{-ix}}{2i}$. Regroupe ensuite $e^{inx}$ et $e^{-inx}$.`,
      solution: r`${d}.

On obtient $(a ; b) = (${w[0]} ; ${w[1]})$ pour $${f}$${m === 1 ? '' : r`, puis $(${W[0]} ; ${W[1]})$ après multiplication par $${m}$`}.

**Contrôle.** On peut tester l'égalité pour $x = 0$ ou $x = \dfrac{\pi}{2}$.`
    });
  };
const resteCMP = () => {
    const [p, q] = pick([[1, -1], [1, 2], [2, -1], [0, 1], [0, 2], [1, -2], [2, 3], [0, -1]]), n = p === 0 || Math.abs(p * q) < 2 ? rnd(8, 60) : rnd(5, q === 3 ? 6 : 9), P = q ** n, Q = p ** n, u = (P - Q) / (q - p), v = Q - u * p;
    const S = [p + q, p * q], D = lin([[1, 'X^2'], [-S[0], 'X'], [S[1], '']]);
    if (Math.abs(P) > 5000) return resteCMP();
    return exo({
      title: 'Reste de la division de Xⁿ', skill: 'Trouver un reste sans faire la division', statement: r`Le reste de la division euclidienne de $X^{${n}}$ par $${D}$ s'écrit $aX + b$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${u} ; ${v})`, placeholder: '(a ; b)', hint1: r`Écris la division : $X^{${n}} = (${D})Q(X) + aX + b$. On ne calcule pas $Q$.`, hint2: r`Remplace $X$ par les deux racines du diviseur, $${p}$ et $${q}$.`,
      solution: r`$${D}$ a pour racines $${p}$ et $${q}$. On remplace $X$ par ces racines dans $X^{${n}} = (${D})Q(X) + aX + b$ :

• $X = ${p}$ : $${Q} = ${lin([[p, 'a'], [1, 'b']])}$ ;
• $X = ${q}$ : $${P} = ${lin([[q, 'a'], [1, 'b']])}$.

En soustrayant, $${q - p === 1 ? '' : q - p === -1 ? '-' : q - p}a = ${P - Q}$, donc $a = ${u}$, puis $b = ${v}$.`
    });
  };
const bezCMP = () => {
    const a = rnd(-3, 3), s = rnd(-4, 4), k = rnd(-5, 5, [0]), Q = [k - a * s, s - a, 1];
    const u = [-1, k], v = [-s, k], A = lin([[1, 'X'], [-a, '']]);
    if (k === 1 && s === 0) return bezCMP();
    return exo({
      title: 'Relation de Bézout entre deux polynômes', skill: 'Écrire une relation de Bézout', statement: r`Les polynômes $A = ${A}$ et $B = ${polX(Q)}$ sont premiers entre eux. Il existe un seul triplet de réels $(u, v, w)$ tel que $(uX + v)A + wB = 1$.

**Donner le couple $(u, v)$.**

*Écrire $(u ; v)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(...u)} ; ${ft(...v)})`, placeholder: 'Ex. : (-1/3 ; 2/3)', hint1: r`Fais la division euclidienne de $B$ par $A$.`, hint2: r`Le reste est la constante $B(${a}) = ${evalP(Q, a)}$. Divise l'égalité par cette constante.`,
      solution: r`La division euclidienne donne $B = A \times (${lin([[1, 'X'], [s, '']])}) ${pm(k)}$.

Donc $B - (${lin([[1, 'X'], [s, '']])})A = ${k}$. On divise par $${k}$ : $w = ${fr(1, k)}$ et $uX + v = ${k === -1 ? '' : k === 1 ? '-' : `${fr(-1, k)}`}${k === -1 ? lin([[1, 'X'], [s, '']]) : `(${lin([[1, 'X'], [s, '']])})`}$.

Ainsi $u = ${fr(...u)}$ et $v = ${fr(...v)}$.`
    });
  };
const CMP_BANQUE = [
    [r`Si $P \in \mathbb{R}[X]$ a pour racine $2 + i$, alors $2 - i$ est aussi une racine de $P$.`, true, r`Les coefficients sont réels : $P(\overline{z}) = \overline{P(z)}$.`],
    [r`Tout polynôme de $\mathbb{R}[X]$ de degré impair a une racine réelle.`, true, r`Ses limites en $-\infty$ et $+\infty$ sont infinies et de signes contraires : le théorème des valeurs intermédiaires s'applique.`],
    [r`Un polynôme non nul de degré $n$ a au plus $n$ racines distinctes.`, true, r`Chaque racine $a$ donne un facteur $X - a$, et le produit de ces facteurs divise $P$.`],
    [r`Si $P$ n'est pas le polynôme nul, $a$ est racine multiple de $P$ si et seulement si $P(a) = P'(a) = 0$.`, true, r`C'est le lien entre multiplicité et dérivées.`],
    [r`Pour tout $z \in \mathbb{C}$, $|z|^2 = z\overline{z}$.`, true, r`Si $z = a + ib$, alors $z\overline{z} = a^2 + b^2$.`],
    [r`$X^4 + 1$ n'est pas irréductible dans $\mathbb{R}[X]$.`, true, r`$X^4 + 1 = (X^2 + \sqrt{2}X + 1)(X^2 - \sqrt{2}X + 1)$.`],
    [r`Un polynôme de $\mathbb{R}[X]$ sans racine réelle est irréductible dans $\mathbb{R}[X]$.`, false, r`$(X^2 + 1)^2$ n'a pas de racine réelle, mais il est le produit de deux facteurs de degré $2$.`],
    [r`Pour tout $z \in \mathbb{C}$, $|z|^2 = z^2$.`, false, r`Pour $z = i$ : $|i|^2 = 1$ et $i^2 = -1$.`],
    [r`Si $P \in \mathbb{C}[X]$ a pour racine $i$, alors $-i$ est aussi une racine de $P$.`, false, r`$P = X - i$ n'a que la racine $i$. La propriété demande des coefficients réels.`],
    [r`Si $P'(a) = 0$, alors $a$ est une racine multiple de $P$.`, false, r`Il faut aussi $P(a) = 0$. Pour $P = X^2 + 1$ et $a = 0$ : $P'(0) = 0$, mais $P(0) = 1$.`],
    [r`Pour tous $z, z' \in \mathbb{C}$, $|z + z'| = |z| + |z'|$.`, false, r`Pour $z = 1$ et $z' = -1$, on obtient $0$ et $2$.`],
    [r`$\deg(P + Q) = \max(\deg P, \deg Q)$ pour tous polynômes $P$ et $Q$.`, false, r`Pour $P = X$ et $Q = 1 - X$, la somme est la constante $1$.`],
    [r`Si $a$ divise $bc$, alors $a$ divise $b$ ou $a$ divise $c$, pour tous entiers $a$, $b$, $c$ non nuls.`, false, r`$6$ divise $4 \times 9$, mais ne divise ni $4$ ni $9$. Il faut par exemple que $a$ soit premier.`]
  ];
const jugerCMP = () => juger({ titre: 'Complexes et polynômes : juger des affirmations', competence: 'Connaître les propriétés des complexes et des polynômes', sujet: r`Pour chaque affirmation, on demande si elle est vraie.`, indice: r`Teste avec des exemples simples : $z = i$, $P = X - i$, $P = (X^2 + 1)^2$.`, indice2: r`Vérifie toujours où sont les coefficients : dans $\mathbb{R}$ ou dans $\mathbb{C}$ ?` }, CMP_BANQUE);
const erreurCMP = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : complexes et polynômes', competence: 'Repérer un raisonnement incorrect' }, pick([
    () => {
      const a = rnd(1, 9), A = a === 1 ? '' : a;
      return {
        intro: r`On cherche un argument de $z = -${a} - ${A}i$.`, lignes: [r`$|z| = \sqrt{${a * a} + ${a * a}} = ${A}\sqrt{2}$.`, r`Si $\theta$ est un argument de $z$, alors $\tan\theta = \dfrac{-${a}}{-${a}} = 1$.`, r`Comme $\arctan(1) = \dfrac{\pi}{4}$, un argument de $z$ est $\dfrac{\pi}{4}$.`], fausse: 3,
        indice: r`Place $z$ dans le plan complexe.`, indice2: r`Deux angles qui diffèrent de $\pi$ ont la même tangente.`, pourquoi: r`$z$ est dans le quart de plan où les deux coordonnées sont négatives, alors que $e^{i\pi/4}$ a des coordonnées positives. La tangente ne distingue pas $\theta$ et $\theta + \pi$.`, correction: r`$\cos\theta = \sin\theta = -\dfrac{\sqrt{2}}{2}$, donc un argument est $-\dfrac{3\pi}{4}$.`
      };
    },
    () => {
      const a = rnd(2, 6);
      return {
        intro: r`On veut résoudre $z^3 = ${a ** 3}$ dans $\mathbb{C}$.`, lignes: [r`$z^3 = ${a ** 3}$ équivaut à $z^3 - ${a}^3 = 0$.`, r`On factorise : $(z - ${a})(z^2 + ${a}z + ${a * a}) = 0$.`, r`Le discriminant de $z^2 + ${a}z + ${a * a}$ est $${a * a} - ${4 * a * a} = -${3 * a * a} < 0$ : ce trinôme n'a pas de racine.`, r`La seule solution est $z = ${a}$.`], fausse: 3,
        indice: r`Dans quel ensemble résout-on l'équation ?`, indice2: r`Combien de racines cubiques un nombre complexe non nul a-t-il ?`, pourquoi: r`Un discriminant négatif exclut les racines **réelles**. Dans $\mathbb{C}$, le trinôme a deux racines conjuguées.`, correction: r`Les trois solutions sont $${a}$, $${a}e^{2i\pi/3}$ et $${a}e^{-2i\pi/3}$.`
      };
    },
    () => {
      const p = rnd(1, 5), q = rnd(1, 5);
      return {
        intro: r`Soit $P \in \mathbb{C}[X]$ de degré $3$ tel que $P(${p}) = 0$ et $P(${q === 1 ? '' : q}i) = 0$. On cherche toutes ses racines.`, lignes: [r`$P$ est de degré $3$ : il a trois racines dans $\mathbb{C}$, comptées avec leur multiplicité.`, r`$${q === 1 ? '' : q}i$ est racine de $P$, donc son conjugué $-${q === 1 ? '' : q}i$ aussi.`, r`Les racines de $P$ sont donc $${p}$, $${q === 1 ? '' : q}i$ et $-${q === 1 ? '' : q}i$.`], fausse: 2,
        indice: r`Quelle hypothèse faut-il sur les coefficients de $P$ ?`, indice2: r`Teste avec $P = (X - ${p})^2(X - ${q === 1 ? '' : q}i)$.`, pourquoi: r`La propriété des racines conjuguées demande des coefficients **réels**. Ici, $P$ est dans $\mathbb{C}[X]$.`, correction: r`On ne peut pas trouver la troisième racine : $(X - ${p})^2(X - ${q === 1 ? '' : q}i)$ vérifie toutes les hypothèses et n'a pas $-${q === 1 ? '' : q}i$ pour racine.`
      };
    },
    () => {
      const [a, b, c] = pick([[4, 6, 10], [6, 10, 4], [6, 4, 8], [4, 10, 6]]), g = pgcd(a, c), k = c / g;
      return {
        intro: r`On veut résoudre $${a}x \equiv ${a * b % c} \pmod{${c}}$ dans $\mathbb{Z}$, en remarquant que $${a} \times ${b % c} \equiv ${a * b % c} \pmod{${c}}$.`, lignes: [r`L'équation équivaut à $${a}x \equiv ${a} \times ${b % c} \pmod{${c}}$.`, r`On simplifie par $${a}$ : $x \equiv ${b % c} \pmod{${c}}$.`, r`Les solutions sont donc les entiers $${b % c} + ${c}k$, avec $k \in \mathbb{Z}$.`], fausse: 2,
        indice: r`A-t-on toujours le droit de simplifier une congruence ?`, indice2: r`Calcule $\text{pgcd}(${a}, ${c})$.`, pourquoi: r`On ne peut simplifier par $${a}$ que s'il est premier avec $${c}$. Ici, $\text{pgcd}(${a}, ${c}) = ${g}$.`, correction: r`$${c}$ divise $${a}(x - ${b % c})$ équivaut à : $${k}$ divise $${a / g === 1 ? '' : a / g}(x - ${b % c})$, donc à $x \equiv ${b % c % k} \pmod{${k}}$. Il y a plus de solutions : par exemple, $${b % c + k}$ convient.`
      };
    }
  ])()));
const ordreCMP = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : racines conjuguées', sujet: r`Soit $P = a_nX^n + \dots + a_1X + a_0$ un polynôme à coefficients **réels**. On veut démontrer que si $z$ est racine de $P$, alors $\overline{z}$ aussi.`,
      etapes: [r`Comme $z$ est racine de $P$, on a $a_nz^n + \dots + a_1z + a_0 = 0$.`, r`On prend le conjugué des deux membres : $\overline{a_nz^n + \dots + a_1z + a_0} = 0$.`, r`Le conjugué d'une somme est la somme des conjugués, et de même pour un produit. On obtient $\overline{a_n}\,\overline{z}^{\,n} + \dots + \overline{a_1}\,\overline{z} + \overline{a_0} = 0$.`, r`Dans cette égalité, on peut remplacer chaque $\overline{a_k}$ par $a_k$, car les coefficients sont réels.`, r`L'égalité devient $P(\overline{z}) = 0$ : $\overline{z}$ est racine de $P$.`],
      retenir: r`Les coefficients réels servent à une seule étape, mais elle est indispensable : $X - i$ a pour racine $i$, et pas $-i$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : racine et facteur X - a', sujet: r`Soit $P$ un polynôme et $a$ un nombre complexe tel que $P(a) = 0$. On veut démontrer que $X - a$ divise $P$.`,
      etapes: [r`On écrit la division euclidienne de $P$ par $X - a$ : $P = (X - a)Q + R$, avec $\deg R < 1$.`, r`La condition sur le degré montre que ce reste $R$ est une constante $c$.`, r`On remplace $X$ par $a$ dans $P = (X - a)Q + c$ : on obtient $P(a) = 0 \times Q(a) + c$.`, r`Ainsi $c = P(a)$. Or $P(a) = 0$ par hypothèse, donc $c = 0$.`, r`Le reste est nul : $P = (X - a)Q$.`],
      retenir: r`La division euclidienne donne même plus : le reste de la division de $P$ par $X - a$ est toujours $P(a)$.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : somme des racines de l\'unité', sujet: r`Soit $n \ge 2$ et $\omega = e^{2i\pi/n}$. On veut démontrer que la somme $S = 1 + \omega + \omega^2 + \dots + \omega^{n-1}$ est nulle.`,
      etapes: [r`Comme $n \ge 2$, l'angle $\dfrac{2\pi}{n}$ n'est pas un multiple de $2\pi$ : $\omega \neq 1$.`, r`On peut donc appliquer la formule de la somme géométrique : $S = \dfrac{1 - \omega^n}{1 - \omega}$.`, r`On calcule la puissance qui apparaît au numérateur : $\omega^n = e^{2i\pi} = 1$.`, r`Le numérateur est donc nul, d'où $S = 0$.`],
      retenir: r`Il faut vérifier $\omega \neq 1$ **avant** d'utiliser la formule.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : théorème de Gauss', sujet: r`Soient $a$, $b$ et $c$ des entiers non nuls. On suppose que $a$ divise $bc$ et que $a$ et $b$ sont premiers entre eux. On veut démontrer que $a$ divise $c$.`,
      etapes: [r`D'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $au + bv = 1$.`, r`On multiplie cette égalité par $c$ : $acu + bcv = c$.`, r`Dans cette somme, $a$ divise le premier terme $acu$. Il divise aussi le second, car $a$ divise $bc$.`, r`$a$ divise donc la somme de ces deux termes, c'est-à-dire $c$.`],
      retenir: r`Multiplier la relation de Bézout par $c$ est le geste à retenir. La même preuve marche pour les polynômes.`
    })
  ])();
const lagCMP = () => {
    const c = rnd(-3, 3, [0]), b = rnd(-5, 5), a = rnd(-6, 6), X3 = pick([[0, 1, 2], [-1, 0, 1], [0, 1, -1], [-1, 0, 2], [0, 1, 3], [-1, 1, 2]]).sort((u, v) => u - v), P = [a, b, c], Y = X3.map((x) => evalP(P, x)), L = X3.map((x, i) => { const o = X3.filter((z) => z !== x); return r`${o.map((z) => (z === 0 ? 'x' : `(${lin([[1, 'x'], [-z, '']])})`)).sort((u, v) => u.length - v.length).join('')}`; });
    return exo({
      title: 'Polynôme passant par trois points', skill: 'Construire un polynôme d\'interpolation', answerType: 'developpement', statement: r`**Quel est le polynôme $P$, de degré inférieur ou égal à $2$, tel que ${X3.map((x, i) => `$P(${x}) = ${Y[i]}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')} ?**

*Écrire $P(x)$ sous forme développée, avec la lettre $x$.*`,
      answer: lin([[c, 'x^2'], [b, 'x'], [a, '']]), placeholder: 'Ex. : 2x^2 - x + 3', hint1: r`Deux méthodes : écrire $P(x) = \alpha + \beta x + \gamma x^2$ et résoudre un système, ou utiliser les polynômes de Lagrange.`, hint2: X3.includes(0) ? r`$P(0) = ${evalP(P, 0)}$ donne tout de suite $\alpha$.` : r`Calcule $P(1) - P(-1)$ : il ne reste que $2\beta$.`,
      solution: r`On pose $P(x) = \alpha + \beta x + \gamma x^2$. Les trois conditions s'écrivent : ${X3.map((x, i) => `$${lin([[1, r`\alpha`], [x, r`\beta`], [x * x, r`\gamma`]])} = ${Y[i]}$`).join(' ; ')}.

La résolution donne $\alpha = ${a}$, $\beta = ${b}$ et $\gamma = ${c}$, donc $P(x) = ${lin([[c, 'x^2'], [b, 'x'], [a, '']])}$.

**Unicité.** La différence de deux solutions serait de degré au plus $2$ et aurait trois racines : elle est nulle.

**Avec Lagrange.** Le polynôme associé à la valeur $${X3[0]}$ est proportionnel à $${L[0]}$, qui s'annule aux deux autres points.`
    });
  };
const doubleCMP = () => {
    const a = rnd(1, 5), s = pick([1, -1]), p = 3 * a * a, m = 2 * a ** 3;
    return exo({
      title: 'Paramètre et racine double', skill: 'Trouver un paramètre qui crée une racine double', statement: r`Pour quelles valeurs du réel $m$ le polynôme $P = X^3 - ${p}X + m$ a-t-il une racine double ?

**Donner la valeur ${s > 0 ? 'positive' : 'négative'} de $m$.**`,
      answer: String(s * m), placeholder: 'Un entier', hint1: r`Une racine double $\alpha$ vérifie $P(\alpha) = 0$ et $P'(\alpha) = 0$. L'une de ces équations ne contient pas $m$.`, hint2: r`$P' = 3X^2 - ${p}$ : trouve d'abord $\alpha$, puis calcule $m = ${p}\alpha - \alpha^3$.`,
      solution: r`$\alpha$ est racine double si $P(\alpha) = P'(\alpha) = 0$. $P'(\alpha) = 3\alpha^2 - ${p} = 0$ donne $\alpha = ${a}$ ou $\alpha = -${a}$.

$P(\alpha) = 0$ donne $m = ${p}\alpha - \alpha^3$ :
• pour $\alpha = ${a}$ : $m = ${p * a} - ${a ** 3} = ${m}$ ;
• pour $\alpha = -${a}$ : $m = -${m}$.

La valeur demandée est $${s * m}$. **Contrôle.** $P''(\alpha) = 6\alpha \neq 0$ : la racine est bien double, et pas triple. On a $P = (X ${s > 0 ? '-' : '+'} ${a})^2(X ${s > 0 ? '+' : '-'} ${2 * a})$.`
    });
  };
const prodCMP = () => {
    const n = rnd(3, 9), a = pick([2, 3, -1, -2, 2, 3]), un = rnd(0, 1), t = a ** n - 1, v = un ? t / (a - 1) : t;
    if (Math.abs(v) > 20000 || !v) return prodCMP();
    return exo({
      title: 'Produit sur les racines de l\'unité', skill: 'Reconnaître la factorisation de Xⁿ - 1', statement: r`On pose $\omega = e^{2i\pi/${n}}$.

**Calculer $\displaystyle\prod_{k=${un}}^{${n - 1}} \left(${a} - \omega^k\right)$.**

*Donner un entier.*`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Quelles sont les racines du polynôme $X^{${n}} - 1$ ?`, hint2: r`$X^{${n}} - 1 = \displaystyle\prod_{k=0}^{${n - 1}} (X - \omega^k)$. On remplace $X$ par $${a}$.${un ? ' Attention : ici, le facteur $k = 0$ manque.' : ''}`,
      solution: r`Les nombres $\omega^k$, pour $k$ de $0$ à $${n - 1}$, sont les $${n}$ racines de $X^{${n}} - 1$, qui est unitaire. Donc $X^{${n}} - 1 = \displaystyle\prod_{k=0}^{${n - 1}} (X - \omega^k)$.

Pour $X = ${a}$ : $\displaystyle\prod_{k=0}^{${n - 1}} (${a} - \omega^k) = ${par(a)}^{${n}} - 1 = ${t}$.${un ? r`

Le facteur $k = 0$ vaut $${a} - 1 = ${a - 1}$. En divisant, on trouve $\dfrac{${t}}{${a - 1}} = ${v}$.` : ''}`
    });
  };
const chinCMP = () => {
    const [p, q, s] = pick([[3, 5, 7], [4, 5, 7], [3, 4, 5], [5, 6, 7], [3, 7, 8], [2, 5, 9]]), a = rnd(0, p - 1), b = rnd(1, q - 1), c = rnd(1, s - 1); let x = 0; while (x % p !== a || x % q !== b || x % s !== c) x++;
    if (x < 10) return chinCMP();
    let y = 0; while (y % p !== a || y % q !== b) y++;
    return exo({
      title: 'Système de congruences', skill: 'Utiliser le lemme chinois', statement: r`Un entier $x$ vérifie $x \equiv ${a} \pmod{${p}}$, $\ x \equiv ${b} \pmod{${q}}$ et $\ x \equiv ${c} \pmod{${s}}$.

**Quelle est la plus petite valeur positive de $x$ ?**`,
      answer: String(x), placeholder: 'Un entier', hint1: r`Résous d'abord les deux premières congruences : on obtient une seule congruence modulo $${p * q}$.`, hint2: r`Les deux premières donnent $x \equiv ${y} \pmod{${p * q}}$. Écris $x = ${y ? `${y} + ` : ''}${p * q}k$ et cherche $k$ avec la troisième.`,
      solution: r`$${p}$, $${q}$ et $${s}$ sont premiers entre eux deux à deux : d'après le lemme chinois, il y a une seule solution modulo $${p} \times ${q} \times ${s} = ${p * q * s}$.

• Les deux premières congruences donnent $x \equiv ${y} \pmod{${p * q}}$.
• On teste $${y}$, $${y + p * q}$, $${y + 2 * p * q}$, … jusqu'à obtenir le reste $${c}$ dans la division par $${s}$ : $x = ${x}$.

**Contrôle.** $${x} = ${Math.floor(x / p)} \times ${p}${a ? ` + ${a}` : ''} = ${Math.floor(x / q)} \times ${q} + ${b} = ${Math.floor(x / s)} \times ${s} + ${c}$.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-CMP'(tier) {
      return tire(tier, {
        1: [quotCMP, formeCMP, planCMP, invCMP],
        2: [viteCMP, desCMP, racnCMP, dioCMP, planCMP, jugerCMP],
        3: [linearCMP, resteCMP, bezCMP, jugerCMP, erreurCMP, ordreCMP],
        4: [lagCMP, doubleCMP, prodCMP, chinCMP, ordreCMP, linearCMP]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-CMP"] = "61e747";
