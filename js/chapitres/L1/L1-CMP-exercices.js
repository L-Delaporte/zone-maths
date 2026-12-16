// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
      `$|Z| = \\sqrt{${A * A} + ${B * B}} = ${p * p + q * q}$. On résout $a^2 - b^2 = ${A}$, $a^2 + b^2 = ${p * p + q * q}$ : $a^2 = ${p * p}$ et $b^2 = ${q * q}$. Comme $2ab = ${B}$ ${B > 0 ? '> 0' : '< 0'}, $a$ et $b$ sont de ${B > 0 ? 'même signe' : 'signes contraires'} : les racines carrées de $Z$ sont $\\pm(${this._L1cx(p, q)})$.`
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
          'L1-CMP', 3, "Polynôme de degré 4 à racines doubles multiples",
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
          `Calculer $\\text{pgcd}(P, P')$ pour $P(X) = ${c.poly}$. Qu'en déduit-on rigoureusement sur les racines multiples de $P$ ?`,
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
(window.MathsChapitres = window.MathsChapitres || {})["L1-CMP"] = "b74c2e";
