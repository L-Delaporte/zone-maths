// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX5adj(tier) {
    const s = this.randInt(4, 5); let M; let E;
    do {
      M = Array.from({ length: s }, () => Array(s).fill(0));
      for (let i = 0; i < s; i++) for (let j = i + 1; j < s; j++) if (Math.random() < 0.5) { M[i][j] = 1; M[j][i] = 1; }
      E = M.reduce((t, r) => t + r.reduce((u, x) => u + x, 0), 0) / 2;
    } while (E < 3);
    const L = ['A', 'B', 'C', 'D', 'E'].slice(0, s);
    const ask = this.randInt(0, 1); const v = this.randInt(0, s - 1);
    const deg = M[v].reduce((t, x) => t + x, 0);
    const degs = M.map((r) => r.reduce((t, x) => t + x, 0));
    return this.makeExact('TX5', tier, 'Graphe et matrice d\'adjacence',
      'Lire une matrice d\'adjacence',
      `Un graphe non orienté, de sommets ${L.map((x) => `$${x}$`).join(', ')} (dans cet ordre), a pour matrice d'adjacence $M = ${this._TGSX_mat(M)}$. ${ask === 0 ? 'Combien ce graphe a-t-il d\'arêtes ?' : `Quel est le degré du sommet $${L[v]}$ ?`}`,
      String(ask === 0 ? E : deg),
      'Le coefficient de la ligne $i$ et de la colonne $j$ vaut $1$ si les sommets $i$ et $j$ sont adjacents, $0$ sinon.',
      ask === 0 ? 'Chaque arête apparaît deux fois dans la matrice (elle est symétrique) : additionne tous les coefficients et divise par $2$.' : `Le degré de $${L[v]}$ est le nombre de $1$ sur sa ligne.`,
      ask === 0 ? `La somme des coefficients vaut $${degs.filter((x) => x > 0).join(' + ')} = ${2 * E}$ ; chaque arête est comptée deux fois, donc le graphe a $${E}$ arêtes.` : `La ligne de $${L[v]}$ est $(${M[v].join(' ; ')})$ : elle contient $${deg}$ coefficients égaux à $1$, donc $${L[v]}$ est de degré $${deg}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX5rec(tier) {
    let A;
    do { A = [[this.randInt(-2, 3), this.randInt(-2, 3)], [this.randInt(-2, 3), this.randInt(-2, 3)]]; } while (A.flat().filter((x) => x !== 0).length < 3);
    const C = [this.randInt(-3, 3), this.randInt(-3, 3)]; const U0 = [this.randInt(-3, 3), this.randInt(-3, 3)];
    const step = (U) => [A[0][0] * U[0] + A[0][1] * U[1] + C[0], A[1][0] * U[0] + A[1][1] * U[1] + C[1]];
    const U1 = step(U0); const U2 = step(U1);
    const col = (U) => `\\begin{pmatrix} ${U[0]} \\\\ ${U[1]} \\end{pmatrix}`;
    const P = (x) => this.paren(x);
    const line = (U, i) => [A[i][0] ? `${P(A[i][0])} \\times ${P(U[0])}` : '', A[i][1] ? `${P(A[i][1])} \\times ${P(U[1])}` : '', C[i] ? P(C[i]) : ''].filter(Boolean).join(' + ') || '0';
    return this.makeExact('TX5', tier, 'Suite de matrices $U_{n+1} = AU_n + C$',
      'Calculer les termes d\'une suite de matrices colonnes',
      `On considère $A = ${this._TGSX_mat(A)}$, $C = ${col(C)}$ et la suite de matrices colonnes définie par $U_0 = ${col(U0)}$ et $U_{n+1} = AU_n + C$. Calculer $U_2$.`,
      `(${U2[0]};${U2[1]})`,
      'Calcule d\'abord $U_1 = AU_0 + C$ (produit ligne par colonne), puis $U_2 = AU_1 + C$.',
      `$U_1 = ${col(U1)}$.`,
      `$U_1 = AU_0 + C = \\begin{pmatrix} ${line(U0, 0)} \\\\ ${line(U0, 1)} \\end{pmatrix} = ${col(U1)}$, puis $U_2 = AU_1 + C = \\begin{pmatrix} ${line(U1, 0)} \\\\ ${line(U1, 1)} \\end{pmatrix} = ${col(U2)}$.`,
      { instruction: 'Saisir les coefficients de $U_2$ de haut en bas, sous la forme (x;y).' });
  },
_xTX5p2(tier) {
    const a = this.randInt(1, 9); const b = this.randInt(1, 9);
    const T = [[10 - a, a], [b, 10 - b]];
    const i = this.randInt(0, 1); const j = this.randInt(0, 1);
    const S = ['A', 'B'];
    const v = T[i][0] * T[0][j] + T[i][1] * T[1][j];
    const d = (x) => this.dec(x / 10);
    return this.makeExact('TX5', tier, 'Probabilité après deux transitions',
      'Calculer un coefficient de $P^2$ pour une chaîne de Markov',
      `Une chaîne de Markov à deux états $A$ et $B$ (dans cet ordre) a pour matrice de transition $P = \\begin{pmatrix} ${d(T[0][0])} & ${d(T[0][1])} \\\\ ${d(T[1][0])} & ${d(T[1][1])} \\end{pmatrix}$. Le système est dans l'état $${S[i]}$. Quelle est la probabilité qu'il soit dans l'état $${S[j]}$ après exactement deux transitions ?`,
      this._xd(v / 100),
      'La probabilité de passer de l\'état $i$ à l\'état $j$ en deux transitions est le coefficient $(i, j)$ de $P^2$ : additionne les probabilités des chemins de longueur 2.',
      `Les chemins possibles sont $${S[i]} \\to A \\to ${S[j]}$ et $${S[i]} \\to B \\to ${S[j]}$.`,
      `On additionne les deux chemins $${S[i]} \\to A \\to ${S[j]}$ et $${S[i]} \\to B \\to ${S[j]}$ (coefficient $(${i + 1}, ${j + 1})$ de $P^2$) : $${d(T[i][0])} \\times ${d(T[0][j])} + ${d(T[i][1])} \\times ${d(T[1][j])} = ${this.dec(T[i][0] * T[0][j] / 100)} + ${this.dec(T[i][1] * T[1][j] / 100)} = ${this.dec(v / 100)}$.`,
      { instruction: this._XDEC });
  },
_TGSX_mat(M) {
    return `\\begin{pmatrix} ${M.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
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
_TX5_trois(tier) {
    const M = (A) => this._TGSX_mat(A);
    const d = (x) => this.dec(x / 10);
    const ctx = (P) => `Une chaîne de Markov à trois états $A$, $B$ et $C$ a pour matrice de transition $P = ${M(P.map((l) => l.map(d)))}$ (états rangés dans l'ordre $A$, $B$, $C$).`;
    if (tier === 3) {
      const ligne = () => { const a = this.randInt(1, 8); const b = this.randInt(0, 9 - a); const c = 10 - a - b; return this.randChoice([[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]]); };
      const P = [ligne(), ligne(), ligne()];
      let p0;
      do { const x = this.randInt(0, 10); const y = this.randInt(0, 10 - x); p0 = [x, y, 10 - x - y]; } while (Math.max(...p0) === 10);
      const pi1 = [0, 1, 2].map((j) => p0.reduce((s, x, i) => s + x * P[i][j], 0));
      const D = (u) => this.dec(u / 100);
      const R3 = (v) => `$\\pi_1 = (${D(v[0])} ; ${D(v[1])} ; ${D(v[2])})$`;
      const col = [0, 1, 2].map((i) => P[i].reduce((s, x, j) => s + x * p0[j], 0));
      const iM = pi1.indexOf(Math.max(...pi1));
      const decale = (k) => pi1.map((u, i) => (i === iM ? u - 10 : i === k ? u + 10 : u));
      const autres = [0, 1, 2].filter((i) => i !== iM);
      const terme = (j) => [0, 1, 2].map((i) => `${d(p0[i])} \\times ${d(P[i][j])}`).join(' + ');
      return this.makeMcq('TX5', 3, 'Évolution d\'une chaîne de Markov à trois états',
        "Calculer $\\pi_1 = \\pi_0 P$",
        `${ctx(P)} La distribution initiale est $\\pi_0 = (${d(p0[0])} ; ${d(p0[1])} ; ${d(p0[2])})$. Déterminer la distribution $\\pi_1$ après une étape.`,
        R3(pi1),
        [R3(col), R3([pi1[1], pi1[0], pi1[2]]), R3([pi1[2], pi1[1], pi1[0]]), R3(decale(autres[0])), R3(decale(autres[1]))].filter((s) => s !== R3(pi1)),
        'On multiplie la matrice ligne $\\pi_0$ par chaque colonne de $P$ : $\\pi_1 = \\pi_0 P$.',
        `La première composante s'écrit $\\pi_1(A) = ${terme(0)}$ ; procède de même pour $B$ et $C$.`,
        `$\\pi_1 = \\pi_0 P$ : $\\pi_1(A) = ${terme(0)} = ${D(pi1[0])}$, $\\pi_1(B) = ${terme(1)} = ${D(pi1[1])}$ et $\\pi_1(C) = ${terme(2)} = ${D(pi1[2])}$.`
      );
    }
    let a1; let a2; let a3; let b1; let b2; let b3; let c2; let c3; let xb; let yb; let zb; let g; let S;
    do {
      a1 = this.randInt(1, 8); a3 = this.randInt(0, 9 - a1); a2 = 10 - a1 - a3;
      b1 = this.randInt(1, 8); b3 = this.randInt(1, 9 - b1); b2 = 10 - b1 - b3;
      c2 = this.randInt(1, 9); c3 = 10 - c2;
      xb = b1 * c2; yb = (10 - a1) * c2; zb = a3 * b1 + b3 * (10 - a1);
      g = this.gcd(this.gcd(xb, yb), zb);
      S = (xb + yb + zb) / g;
    } while (S > 30 || xb === yb || xb === zb || yb === zb);
    const P = [[a1, a2, a3], [b1, b2, b3], [0, c2, c3]];
    const pS = xb + yb + zb;
    const [px, py, pz] = [xb, yb, zb].map((v) => this.frac(v, pS));
    const R3 = (u, v, w) => `$\\pi = \\left(${u} ; ${v} ; ${w}\\right)$`;
    const K = this.frac(yb, xb); const Z = this.frac(zb, xb); const T = this.frac(pS, xb);
    const cx = (f) => (f === '1' ? 'x' : `${f}x`);
    const axTerm = a3 ? `${d(a3)}x + ` : '';
    return this.makeMcq('TX5', 4, 'Distribution invariante d\'une chaîne de Markov à trois états',
      'Résoudre $\\pi P = \\pi$ avec $x + y + z = 1$',
      `${ctx(P)} Déterminer la distribution invariante $\\pi = (x ; y ; z)$, c'est-à-dire la loi vérifiant $\\pi P = \\pi$ et $x + y + z = 1$.`,
      R3(px, py, pz),
      [R3(pz, py, px), R3(py, px, pz), R3(px, pz, py), R3('\\frac{1}{3}', '\\frac{1}{3}', '\\frac{1}{3}')],
      'Écris l\'égalité $\\pi P = \\pi$ coordonnée par coordonnée, puis utilise $x + y + z = 1$.',
      `La première coordonnée donne $${d(a1)}x + ${d(b1)}y = x$ : exprime $y$ en fonction de $x$.`,
      `$\\pi P = \\pi$ donne, sur la première coordonnée, $${d(a1)}x + ${d(b1)}y = x$, soit $${d(b1)}y = ${d(10 - a1)}x$, donc $y = ${cx(K)}$. Sur la troisième coordonnée, $${axTerm}${d(b3)}y + ${d(c3)}z = z$, soit $${d(c2)}z = ${axTerm}${d(b3)}y$, donc, en remplaçant $y$, $z = ${cx(Z)}$ (la deuxième coordonnée, conséquence des deux autres, n'apporte rien de plus). Avec $x + y + z = 1$ : $${cx(T)} = 1$, d'où $x = ${px}$, $y = ${py}$ et $z = ${pz}$. Donc ${R3(px, py, pz)}.`
    );
  },
gen_TX5(tier) {
    const xq = this._lyX('TX5', tier, [2, 3, 2, 2][tier - 1]); if (xq) return xq;
    const M = (A) => this._TGSX_mat(A);
    const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
    const rnd = () => [[this.randInt(-3, 4), this.randInt(-3, 4)], [this.randInt(-3, 4), this.randInt(-3, 4)]];
    const MI = 'Saisir les coefficients ligne par ligne : (a ; b ; c ; d) pour la matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$.';
    if (tier === 1) {
      if (Math.random() < 0.4) {
        const A = rnd(); const B = rnd();
        const al = this.randChoice([-3, -2, 2, 3]); const be = this.randChoice([-2, -1, 1, 2, 3]);
        const R = A.map((r, i) => r.map((x, j) => al * x + be * B[i][j]));
        const ex = this.poly([[al, 'A'], [be, 'B']]);
        const pR = M(R);
        const cands = [A.map((r, i) => r.map((x, j) => al * x - be * B[i][j])), A.map((r, i) => r.map((x, j) => al * x + B[i][j])), A.map((r, i) => r.map((x, j) => x + be * B[i][j])), R.map((r, i) => r.map((x, j) => (i === 0 && j === 0 ? x + 1 : x)))]
          .map(M).filter((x, i, arr) => x !== pR && arr.indexOf(x) === i).map((x) => `$${ex} = ${x}$`);
        return this._Tx(this.makeMcq('TX5', 1, 'Combinaison linéaire de matrices',
          'Additionner des matrices et les multiplier par un réel',
          `On donne $A = ${M(A)}$ et $B = ${M(B)}$. Calculer $${ex}$.`,
          `$${ex} = ${pR}$`, cands,
          'On calcule coefficient par coefficient.',
          `Le coefficient en position $(1, 1)$ vaut $${this._TGSX_sp([[al, A[0][0]], [be, B[0][0]]])}$.`,
          `Chaque coefficient de $${ex}$ s'obtient à partir des coefficients de même position : $${ex} = ${pR}$.`
        ), [R[0][0], R[0][1], R[1][0], R[1][1]], MI);
      }
      const A = rnd(); const B = rnd();
      const AB = mul(A, B); const BA = mul(B, A);
      const had = A.map((r, i) => r.map((x, j) => x * B[i][j]));
      const tw = [[AB[0][0], AB[1][0]], [AB[0][1], AB[1][1]]];
      const pAB = M(AB);
      const cands = [M(BA), M(had), M(tw), M([[AB[0][0] + 1, AB[0][1]], [AB[1][0], AB[1][1]]])].filter((x) => x !== pAB).map((x) => `$AB = ${x}$`);
      return this._Tx(this.makeMcq('TX5', 1, 'Produit de deux matrices carrées d\'ordre 2',
        "Multiplier ligne par colonne",
        `On donne $A = ${M(A)}$ et $B = ${M(B)}$. Calculer $AB$.`,
        `$AB = ${pAB}$`, cands,
        "Le coefficient $(AB)_{i,j}$ est le produit de la ligne $i$ de $A$ par la colonne $j$ de $B$.",
        "Attention : en général $AB \\neq BA$.",
        `$(AB)_{1,1} = ${this._TGSX_sp([[A[0][0], B[0][0]], [A[0][1], B[1][0]]]) === '0' ? '0 \\text{ (chacun des deux produits contient un facteur nul)}' : `${this._TGSX_sp([[A[0][0], B[0][0]], [A[0][1], B[1][0]]])} = ${AB[0][0]}`}$, et de même pour les autres coefficients : $AB = ${pAB}$.`
      ), [AB[0][0], AB[0][1], AB[1][0], AB[1][1]], MI);
    }
    if (tier === 2) {
      const r2 = Math.random();
      if (r2 < 0.3) {
        let G;
        do { G = [0, 1, 2].map(() => [0, 1, 2].map(() => (Math.random() < 0.5 ? 1 : 0))); } while (G.flat().reduce((s, x) => s + x, 0) < 4);
        const G2 = G.map((r) => [0, 1, 2].map((j) => r.reduce((s, x, k) => s + x * G[k][j], 0)));
        let i; let j;
        do { i = this.randInt(0, 2); j = this.randInt(0, 2); } while (G2[i][j] === 0 && Math.random() < 0.8);
        const n = G2[i][j];
        const M3 = (X) => `\\begin{pmatrix} ${X.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
        const via = [0, 1, 2].filter((k) => G[i][k] && G[k][j]).map((k) => `$${i + 1} \\to ${k + 1} \\to ${j + 1}$`);
        return this.makeMcq('TX5', 2, 'Chemins de longueur 2 dans un graphe',
          'Interpréter les coefficients de $M^2$ pour une matrice d\'adjacence',
          `Un graphe orienté de sommets $1$, $2$, $3$ a pour matrice d'adjacence $M = ${M3(G)}$ (le coefficient $(i, j)$ vaut $1$ s'il existe une arête de $i$ vers $j$). Combien existe-t-il de chemins de longueur $2$ allant du sommet $${i + 1}$ au sommet $${j + 1}$ ?`,
          `$${n}$`,
          [n + 1, G[i][j], n + 2, n === 0 ? 3 : n - 1].filter((x, k, arr) => x !== n && arr.indexOf(x) === k).map((x) => `$${x}$`),
          'Le nombre de chemins de longueur $2$ de $i$ vers $j$ est le coefficient $(i, j)$ de $M^2$.',
          `Calcule le produit de la ligne $${i + 1}$ de $M$ par la colonne $${j + 1}$ de $M$.`,
          `Le coefficient $(${i + 1}, ${j + 1})$ de $M^2$ vaut $${G[i].map((x, k) => `${x} \\times ${G[k][j]}`).join(' + ')} = ${n}$. ${n ? `Les chemins sont : ${via.join(', ')}.` : 'Aucun sommet intermédiaire ne convient.'}`
        );
      }
      if (r2 < 0.65) {
        let A; let det;
        do { A = rnd(); det = A[0][0] * A[1][1] - A[0][1] * A[1][0]; } while (det === 0 || Math.abs(det) > 6);
        const adj = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]];
        const pre = (dd) => (dd === 1 ? '' : dd === -1 ? '-' : (dd < 0 ? '-' : '') + `\\frac{1}{${Math.abs(dd)}}`);
        const ans = `$A^{-1} = ${pre(det)}${M(adj)}$`;
        const cands = [`$A^{-1} = ${pre(-det)}${M(adj)}$`, `$A^{-1} = ${pre(det)}${M([[A[1][1], A[0][1]], [A[1][0], A[0][0]]])}$`, `$A^{-1} = ${pre(det)}${M([[A[0][0], -A[0][1]], [-A[1][0], A[1][1]]])}$`, `$A^{-1} = ${pre(det === 1 ? 2 : 1)}${M(adj)}$`].filter((x) => x !== ans);
        return this._Tx(this.makeMcq('TX5', 2, 'Inverse d\'une matrice carrée d\'ordre 2',
          "Utiliser $\\det(A) = ad - bc$ et $A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$",
          `On donne $A = ${M(A)}$. Justifier que $A$ est inversible et déterminer $A^{-1}$.`,
          ans, cands,
          "$A$ est inversible si et seulement si $\\det(A) = ad - bc \\neq 0$.",
          "On échange les coefficients diagonaux et on change le signe des deux autres.",
          `$\\det(A) = ${this._TGSX_sp([[A[0][0], A[1][1]], [-A[0][1], A[1][0]]])} = ${det} \\neq 0$, donc $A$ est inversible et ${ans.slice(1, -1).replace(/^/, '$')}$.`
        ), adj.flat().map((x) => this._Tq(x, det)), MI.replace('Saisir les coefficients', 'Saisir les coefficients de $A^{-1}$ (entiers ou fractions)'));
      }
      let b; let c; let d; let m;
      do { b = this.randNonZero(-5, 5); c = this.randNonZero(-5, 5); d = this.randChoice([-3, -2, -1, 1, 2, 3]); } while ((b * c) % d !== 0);
      m = (b * c) / d;
      return this.makeMcq('TX5', 2, 'Matrice non inversible',
        "Résoudre $\\det(A) = 0$",
        `Pour quelle valeur du réel $m$ la matrice $A = ${M([['m', b], [c, d]])}$ n'est-elle pas inversible ?`,
        `$m = ${m}$`,
        [`$m = ${-m}$`, `$m = ${b + c - d}$`, `$m = ${b * c * d}$`, `$m = ${m + 1}$`],
        "$A$ n'est pas inversible si et seulement si $\\det(A) = 0$.",
        `$\\det(A) = ${this.poly([[d, 'm'], [-b * c, '']])}$.`,
        `$\\det(A) = ${this.coefStr(d, 'm')} - ${this.paren(b)} \\times ${this.paren(c)} = ${this.poly([[d, 'm'], [-b * c, '']])}$, qui s'annule pour $m = ${m}$.`
      );
    }
    if (tier >= 3 && Math.random() < 0.4) return this._TX5_trois(tier);
    let a; let b;
    do { a = this.randInt(1, 9); b = this.randInt(1, 9); } while (a === b);
    const P = [[this.dec((10 - a) / 10), this.dec(a / 10)], [this.dec(b / 10), this.dec((10 - b) / 10)]];
    const ctx = `Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $P = ${M(P)}$ (l'état $A$ correspond à la première ligne).`;
    if (tier === 3) {
      const x = this.randInt(0, 10);
      const p1 = (x * (10 - a) + (10 - x) * b);
      const D = (c) => this.dec(c / 100);
      const R = (u) => `$\\pi_1 = (${D(u)} ; ${D(100 - u)})$`;
      const alt = x * (10 - a) + (10 - x) * (10 - b);
      return this.makeMcq('TX5', 3, 'Évolution d\'une chaîne de Markov',
        "Calculer $\\pi_1 = \\pi_0 P$",
        `${ctx} La loi initiale est $\\pi_0 = (${this.dec(x / 10)} ; ${this.dec(1 - x / 10)})$. Déterminer la loi $\\pi_1$ après une étape.`,
        R(p1),
        [R(x * (10 - a) + (10 - x) * a), R(100 - p1), R(alt <= 100 ? alt : (alt % 100)), R(Math.min(100, p1 + 10))].filter((s) => s !== R(p1)),
        "La loi après une étape est le produit du vecteur ligne $\\pi_0$ par la matrice $P$.",
        "La première composante est $\\pi_0(A) \\times p_{AA} + \\pi_0(B) \\times p_{BA}$.",
        `$\\pi_1 = \\pi_0 P$ : $\\pi_1(A) = ${this.dec(x / 10)} \\times ${P[0][0]} + ${this.dec(1 - x / 10)} \\times ${P[1][0]} = ${D(p1)}$ et $\\pi_1(B) = 1 - ${D(p1)} = ${D(100 - p1)}$.`
      );
    }
    const pa = this.frac(b, a + b); const pb = this.frac(a, a + b);
    const R = (u, v) => `$\\pi = \\left(${u} ; ${v}\\right)$`;
    return this.makeMcq('TX5', 4, 'Distribution invariante d\'une chaîne de Markov',
      "Résoudre $\\pi P = \\pi$ avec $\\pi_1 + \\pi_2 = 1$",
      `${ctx} Déterminer la distribution invariante $\\pi = (x ; y)$, c'est-à-dire la loi vérifiant $\\pi P = \\pi$ et $x + y = 1$.`,
      R(pa, pb),
      [R(pb, pa), R('\\frac{1}{2}', '\\frac{1}{2}'), R(this.frac(10 - a, 20 - a - b), this.frac(10 - b, 20 - a - b)), R(this.frac(a, 10), this.frac(10 - a, 10)), R(this.frac(b, 10), this.frac(10 - b, 10)), R(this.frac(b + 1, a + b + 1), this.frac(a, a + b + 1))].filter((s) => s !== R(pa, pb)),
      "L'équation $\\pi P = \\pi$ donne $x = " + `${P[0][0]}x + ${P[1][0]}y$.`,
      "Utilise ensuite $y = 1 - x$.",
      `$\\pi P = \\pi$ donne $${P[0][1]}x = ${P[1][0]}y$. Avec $x + y = 1$ : $${P[0][1]}x = ${P[1][0]}(1 - x)$, d'où $x = \\frac{${P[1][0]}}{${P[0][1]} + ${P[1][0]}} = ${pa}$ et $y = ${pb}$. Donc ${R(pa, pb)}.`
    );
  },
_xTX5traj(tier) {
    const a = this.randInt(1, 9); const b = this.randInt(1, 9);
    const T = [[10 - a, a], [b, 10 - b]];
    const S = ['A', 'B'];
    const path = [this.randInt(0, 1)];
    for (let i = 0; i < 3; i++) path.push(this.randInt(0, 1));
    const ps = [0, 1, 2].map((i) => T[path[i]][path[i + 1]]);
    const v = ps[0] * ps[1] * ps[2];
    const d = (x) => this.dec(x / 10);
    return this.makeExact('TX5', tier, 'Probabilité d\'une trajectoire donnée',
      'Calculer la probabilité d\'une trajectoire d\'une chaîne de Markov',
      `Une chaîne de Markov sur les états $A$ et $B$ (dans cet ordre) a pour matrice de transition $P = \\begin{pmatrix} ${d(T[0][0])} & ${d(T[0][1])} \\\\ ${d(T[1][0])} & ${d(T[1][1])} \\end{pmatrix}$. Partant de $${S[path[0]]}$, quelle est la probabilité de la trajectoire $${path.map((x) => S[x]).join(' \\to ')}$ ?`,
      this._xd(v / 1000),
      'La probabilité d\'une trajectoire, sachant l\'état de départ, est le produit des probabilités des transitions successives (ligne de l\'état de départ, colonne de l\'état d\'arrivée).',
      `La première transition $${S[path[0]]} \\to ${S[path[1]]}$ a pour probabilité $${d(ps[0])}$.`,
      `On multiplie les probabilités des trois transitions : $${ps.map(d).join(' \\times ')} = ${this.dec(v / 1000)}$.`,
      { instruction: this._XDEC });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX5: { 1: ['_xTX5adj'], 3: ['_xTX5rec'], 4: ['_xTX5p2', '_xTX5traj'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TX5() {
      const [a, b, c, d, e, f, g, h] = Array.from({ length: 8 }, () => rnd(1, 5));
      if (a * f + b * h === b * f) return this.erreur_TX5();
      const mat = (p, q, r, s) => `\\begin{pmatrix} ${p} & ${q} \\\\ ${r} & ${s} \\end{pmatrix}`;
      return {
        type: 'relations', sujet: 'produit de deux matrices', intro: `Soit $A = ${mat(a, b, c, d)}$ et $B = ${mat(e, f, g, h)}$. ${nom()} calcule la première ligne de $AB$.`, fausse: 2,
        lignes: [{ t: `Ligne $1$, colonne $1$ : $${a} \\times ${e} + ${b} \\times ${g} = ${a * e + b * g}$.`, c: `${a}*${e}+${b}*${g} = ${a * e + b * g}` }, { t: `Ligne $1$, colonne $2$ : on multiplie les deux coefficients placés au même endroit, $${b} \\times ${f} = ${b * f}$.`, c: `${b * f} = ${a * f + b * h}` }],
        pourquoi: 'Chaque coefficient de $AB$ s\'obtient avec une **ligne** entière de $A$ et une **colonne** entière de $B$.',
        correction: `Ligne $1$, colonne $2$ : $${a} \\times ${f} + ${b} \\times ${h} = ${a * f + b * h}$.`,
        demande: 'Quel est le coefficient de $AB$ situé ligne $1$, colonne $2$ ?', reponse: a * f + b * h, cible: `${a}*${f}+${b}*${h}`,
        indice: 'Compare les méthodes employées aux deux lignes.', indice2: 'Pose la première ligne de $A$ à côté de la seconde colonne de $B$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_TX5(tier) {
      const mat = (A) => `\\begin{pmatrix} ${A.map((l) => l.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`, NOMS = 'ABCDEFGH';
      const produit = (A, B) => A.map((l) => B[0].map((_, j) => total(l.map((v, k) => v * B[k][j]))));
      const dessiner = (n, aretes) => {
        const c = [130, 112], r = 82, S = suite(n, (k) => { const t = 2 * Math.PI * k / n + (n % 2 ? 0 : Math.PI / n); return [c[0] + r * Math.sin(t), c[1] - r * Math.cos(t), Math.sin(t), Math.cos(t)]; });
        return svg(260, 224, `Graphe non orienté. Sommets : ${NOMS.slice(0, n).split('').join(', ')}. Arêtes : ${aretes.map(([i, j]) => NOMS[i] + NOMS[j]).join(', ')}.`,
          aretes.map(([i, j]) => L(S[i][0], S[i][1], S[j][0], S[j][1], { c: BLUE, w: 2.4 })).join('') + S.map(([x, y, u, v], k) => dot(x, y, 5) + T(x + 17 * u, y - 17 * v + 5, NOMS[k])).join(''));
      };
      const composantes = (n, E) => { const c = suite(n); let bouge = true; while (bouge) { bouge = false; E.forEach(([i, j]) => { if (c[i] !== c[j]) { const m = Math.min(c[i], c[j]); c[i] = c[j] = m; bouge = true; } }); } return suite(Math.max(...c) + 1).map((k) => suite(n).filter((i) => c[i] === k)).filter((x) => x.length); };
      const graphe = (n, m) => { const T0 = suite(n, (i) => suite(n - i - 1, (j) => [i, i + j + 1])).flat(); let E; do { E = melange(T0).slice(0, m).sort((a, b) => a[0] - b[0] || a[1] - b[1]); } while (composantes(n, E).length > 1); return E; };
      const adj = (n, E) => suite(n, (i) => suite(n, (j) => (E.some(([a, b]) => (a === i && b === j) || (a === j && b === i)) ? 1 : 0)));
      const voisins = (A, i) => suite(A.length).filter((j) => A[i][j]).map((j) => `$${NOMS[j]}$`);
      const enum1 = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0]);
      const degre = () => {
        const n = rnd(4, 6), E = graphe(n, rnd(n, n + 2)), A = adj(n, E), ordre = Math.random() < 0.3, i = rnd(0, n - 1), V = voisins(A, i);
        return exo({
          title: 'Ordre d\'un graphe, degré d\'un sommet', skill: 'Lire l\'ordre d\'un graphe et le degré d\'un sommet',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}${ordre ? 'Quel est l\'ordre de ce graphe ?' : `Quel est le degré du sommet $${NOMS[i]}$ ?`}`, answer: String(ordre ? n : V.length),
          hint1: ordre ? 'L\'ordre d\'un graphe ne dépend pas du nombre d\'arêtes.' : 'Le degré se compte en arêtes.', hint2: ordre ? 'L\'ordre est le nombre de sommets.' : `Compte les arêtes dont $${NOMS[i]}$ est une extrémité.`,
          solution: ordre ? `L'ordre est le nombre de sommets. Le graphe a pour sommets ${enum1(suite(n, (k) => `$${NOMS[k]}$`))} : son ordre est $${n}$.` : `Le sommet $${NOMS[i]}$ est relié ${V.length > 1 ? 'aux sommets' : 'au sommet'} ${enum1(V)} : son degré est $${V.length}$.`
        });
      };
      const aretes = () => {
        const n = rnd(4, 7), E = graphe(n, rnd(n, Math.min(n + 4, n * (n - 1) / 2))), d = adj(n, E).map(total), s = total(d);
        return exo({
          title: 'Degrés et nombre d\'arêtes', skill: 'Relier la somme des degrés et le nombre d\'arêtes',
          statement: `Un graphe non orienté d'ordre $${n}$ a des sommets de degrés ${ligne(d)}.\n\nCombien ce graphe a-t-il d'arêtes ?`, answer: String(s / 2),
          hint1: 'Additionne les degrés de tous les sommets.', hint2: 'Une arête a deux extrémités : combien de fois est-elle comptée dans cette somme ?',
          solution: `La somme des degrés est $${d.join(' + ')} = ${s}$.\n\nChaque arête a deux extrémités : elle est comptée deux fois. Le graphe a donc $${s} \\div 2 = ${s / 2}$ arêtes.`
        });
      };
      const ligneAdj = () => {
        const n = 4, E = graphe(n, rnd(3, 5)), A = adj(n, E), i = rnd(0, 3), V = voisins(A, i);
        return exo({
          title: 'Matrice d\'adjacence d\'un graphe', skill: 'Écrire une ligne de la matrice d\'adjacence',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}On note $M$ sa matrice d'adjacence, les sommets étant rangés dans l'ordre alphabétique. Donner la ligne de $M$ qui correspond au sommet $${NOMS[i]}$.\n\n*Écrire les quatre coefficients entre parenthèses, par exemple (1 ; 1 ; 0 ; 0).*`, answer: `(${A[i].join(' ; ')})`,
          hint1: 'Chaque coefficient est le nombre d\'arêtes entre le sommet de la ligne et celui de la colonne.', hint2: 'Les colonnes correspondent, dans l\'ordre, aux sommets $A$, $B$, $C$ et $D$. Un sommet qui n\'est pas relié à lui-même donne un $0$.',
          solution: `Le sommet $${NOMS[i]}$ est relié ${V.length > 1 ? 'aux sommets' : 'au sommet'} ${enum1(V)}, et à aucun autre.\n\nOn écrit $1$ dans ${V.length > 1 ? 'ces colonnes' : 'cette colonne'} et $0$ ailleurs. La ligne est $(${A[i].join(' ; ')})$.`
        });
      };
      const complet = () => {
        const n = rnd(4, 6), max = n * (n - 1) / 2, E = graphe(n, rnd(n, max - 1)), m = E.length;
        return exo({
          title: 'Rendre un graphe complet', skill: 'Utiliser la définition d\'un graphe complet',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}Combien d'arêtes faut-il ajouter pour que ce graphe soit complet ?`, answer: String(max - m),
          hint1: 'Dans un graphe complet, les sommets sont adjacents deux à deux.', hint2: 'Compte les paires de sommets, puis les arêtes déjà tracées.',
          solution: `Le graphe a $${n}$ sommets. S'il est complet, chaque sommet est relié aux $${n - 1}$ autres, et il y a $\\dfrac{${n} \\times ${n - 1}}{2} = ${max}$ arêtes.\n\nOn en compte déjà $${m}$ : il en manque $${max} - ${m} = ${max - m}$.`
        });
      };
      const connexe = () => {
        const n = rnd(6, 7); let E, C;
        do { E = melange(suite(n, (i) => suite(n - i - 1, (j) => [i, i + j + 1])).flat()).slice(0, rnd(3, 6)).sort((a, b) => a[0] - b[0] || a[1] - b[1]); C = composantes(n, E); } while (C.length < 2 || C.length > 4);
        return exo({
          title: 'Rendre un graphe connexe', skill: 'Utiliser la définition d\'un graphe connexe',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}Quel est le nombre minimal d'arêtes à ajouter pour que ce graphe soit connexe ?`, answer: String(C.length - 1),
          hint1: 'Dans un graphe connexe, deux sommets quelconques sont reliés par une chaîne.', hint2: 'Regroupe les sommets que l\'on peut relier par une chaîne. Une arête ajoutée permet de réunir deux groupes.',
          solution: `On regroupe les sommets reliés par une chaîne : ${C.map((g) => `$\\{${g.map((i) => NOMS[i]).join(' ; ')}\\}$`).join(', ')}. Il y a $${C.length}$ groupes, sans arête de l'un à l'autre : le graphe n'est pas connexe.\n\nUne arête ajoutée réunit au plus deux groupes. Il faut donc $${C.length} - 1 = ${C.length - 1}$ ${C.length > 2 ? 'arêtes' : 'arête'} au minimum, et c'est suffisant.`
        });
      };
      const chaines = () => {
        const l = tier === 4 ? 3 : 2; let n, E, A, A2, An, i, j;
        do { n = l === 3 ? 4 : 5; E = graphe(n, l === 3 ? rnd(4, 5) : rnd(6, 8)); A = adj(n, E); A2 = produit(A, A); An = l === 3 ? produit(A2, A) : A2; [i, j] = melange(suite(n)).slice(0, 2).sort(); } while (An[i][j] < 1);
        const chemins = l === 2 ? suite(n).filter((k) => A[i][k] && A[k][j]).map((k) => [i, k, j]) : suite(n, (k) => suite(n, (m) => [i, k, m, j])).flat().filter((c) => A[c[0]][c[1]] && A[c[1]][c[2]] && A[c[2]][c[3]]);
        const X = NOMS[i], Y = NOMS[j], r = An[i][j];
        return exo({
          title: 'Compter des chaînes dans un graphe', skill: 'Compter des chaînes avec la matrice d\'adjacence',
          statement: `Voici un graphe non orienté :${dessiner(n, E)}Combien y a-t-il de chaînes de longueur $${l}$ entre les sommets $${X}$ et $${Y}$ ? Une chaîne peut passer plusieurs fois par le même sommet.`, answer: String(r),
          hint1: `La longueur d'une chaîne est son nombre d'arêtes : une chaîne de longueur $${l}$ passe par ${l === 2 ? 'un seul sommet intermédiaire' : 'deux sommets intermédiaires'}.`, hint2: `On peut aussi lire ce nombre dans la puissance $${l}$ de la matrice d'adjacence.`,
          solution: `Avec les sommets dans l'ordre alphabétique, la matrice d'adjacence est $M = ${mat(A)}$.\n\n${l === 3 ? `On calcule $M^2 = ${mat(A2)}$, puis $M^3 = ${mat(An)}$.` : `On calcule $M^2 = ${mat(A2)}$.`}\n\nLe coefficient de $M^${l}$ situé sur la ligne de $${X}$ et dans la colonne de $${Y}$ est $${r}$ : il y a $${r}$ ${r > 1 ? 'chaînes' : 'chaîne'} de longueur $${l}$.\n\n${r > 1 ? 'Ce sont' : 'C\'est'} ${enum1(chemins.map((c) => `$${c.map((k) => NOMS[k]).join('$–$')}$`))}.`
        });
      };
      const REP = 'Le plan est muni d\'un repère orthonormé d\'origine $O$. ', ANG = [[1, 2], [1, 3], [1, 4], [1, 6]];
      const image = () => {
        const A = suite(2, () => suite(2, () => rnd(-4, 5))), x = rnd(-5, 5, [0]), y = rnd(-5, 5, [0]), r = A.map((l) => l[0] * x + l[1] * y);
        return exo({
          title: 'Image d\'un point par une matrice', skill: 'Calculer l\'image d\'un point par une transformation du plan',
          statement: `${REP}Une transformation du plan est représentée par la matrice $A = ${mat(A)}$.\n\nQuelles sont les coordonnées de l'image du point $M(${x} ; ${y})$ ?${COUPLE}`, answer: `(${r.join(' ; ')})`,
          hint1: 'Multiplie la matrice $A$ par la matrice colonne formée des coordonnées de $M$.', hint2: 'Chaque coordonnée de l\'image est le produit d\'une ligne de $A$ par cette colonne.',
          solution: `Le calcul est $${mat(A)}${mat([[x], [y]])}$.\n\nAbscisse : $${ent(A[0][0])} \\times ${ent(x)} + ${ent(A[0][1])} \\times ${ent(y)} = ${r[0]}$. Ordonnée : $${ent(A[1][0])} \\times ${ent(x)} + ${ent(A[1][1])} \\times ${ent(y)} = ${r[1]}$.\n\nL'image de $M$ a pour coordonnées $(${r.join(' ; ')})$.`
        });
      };
      const reconnaitre = () => {
        const k = pick([-4, -3, -2, 2, 3, 4, 5]), CS = { 2: ['0', '1'], 3: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 4: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}'], 6: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'] }, d = pick([2, 3, 4, 6]), s = pick([1, -1]), [c, si] = CS[d];
        const neg = (v) => (v === '0' ? '0' : `-${v}`), rot = (t, q) => `la rotation de centre $O$ et d'angle $${t < 0 ? '-' : ''}\\frac{\\pi}{${q}}$`, hom = (r) => `l'homothétie de centre $O$ et de rapport $${r}$`, SX = 'la symétrie par rapport à l\'axe des abscisses', SY = 'la symétrie par rapport à l\'axe des ordonnées';
        const [M, juste, faux, sol] = pick([
          [[[c, s > 0 ? neg(si) : si], [s > 0 ? si : neg(si), c]], rot(s, d), [rot(-s, d), d === 4 ? rot(s, 3) : rot(s, { 2: 4, 3: 6, 6: 3 }[d]), SX], `On reconnaît la forme $${mat([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}$, avec $\\cos\\theta = ${c}$ et $\\sin\\theta = ${s > 0 ? si : neg(si)}$ : $\\theta = ${s < 0 ? '-' : ''}\\frac{\\pi}{${d}}$ convient.`],
          [[[k, 0], [0, k]], hom(k), [hom(-k), rot(1, 2), SX], `Le point $(x ; y)$ a pour image $(${k}x ; ${k}y)$ : chaque coordonnée est multipliée par $${k}$.`],
          [[[1, 0], [0, -1]], SX, [SY, hom(-1), rot(1, 2)], 'Le point $(x ; y)$ a pour image $(x ; -y)$ : l\'abscisse est conservée, l\'ordonnée change de signe.'],
          [[[-1, 0], [0, 1]], SY, [SX, hom(-1), rot(1, 2)], 'Le point $(x ; y)$ a pour image $(-x ; y)$ : l\'ordonnée est conservée, l\'abscisse change de signe.']
        ].flatMap((x, i) => (i === 0 ? [x, x, x] : i === 1 ? [x, x] : [x])));
        const maj = (t) => t[0].toUpperCase() + t.slice(1);
        return qcm({
          title: 'Reconnaître une transformation du plan', skill: 'Associer une matrice à une transformation du plan', statement: `${REP}Quelle transformation du plan est représentée par la matrice $A = ${mat(M)}$ ?`, options: [juste, ...faux].map(maj),
          hint1: 'Calcule l\'image d\'un point quelconque $(x ; y)$, ou celles des points $(1 ; 0)$ et $(0 ; 1)$.', hint2: 'Compare la première colonne de la matrice avec $(\\cos\\theta ; \\sin\\theta)$, au cas où il s\'agirait d\'une rotation.', solution: `${sol}\n\nLa transformation est ${juste}.`
        });
      };
      const rotation = () => {
        const [, d] = pick(ANG.slice(1)), k = rnd(1, 6) * 2, s = pick([1, -1]), axe = pick(['x', 'y']);
        const V = { 3: [[1, 1], [1, 3]], 4: [[1, 2], [1, 2]], 6: [[1, 3], [1, 1]] }[d], [cc, ss] = V, m = k / 2;
        const t = (sig, [, r]) => (r === 1 ? String(sig * m) : `${sig * m === 1 ? '' : sig * m === -1 ? '-' : sig * m}√${r}`), lt = (x) => x.replace(/√(\d)/, '\\sqrt{$1}');
        const [x, y] = axe === 'x' ? [t(1, cc), t(s, ss)] : [t(-s, ss), t(1, cc)], P = axe === 'x' ? [k, 0] : [0, k], tc = (sig, [, r]) => `${sig < 0 ? '-' : ''}${r === 1 ? '\\frac{1}{2}' : `\\frac{\\sqrt{${r}}}{2}`}`;
        return exo({
          title: 'Image d\'un point par une rotation', skill: 'Utiliser la matrice d\'une rotation de centre $O$',
          statement: `${REP}On considère la rotation de centre $O$ et d'angle $${s < 0 ? '-' : ''}\\dfrac{\\pi}{${d}}$.\n\nQuelles sont les coordonnées exactes de l'image du point $M(${P.join(' ; ')})$ ?\n\n*Écrire un couple, par exemple (2 ; -5√7).*`, answer: `(${x} ; ${y})`,
          hint1: 'Écris la matrice de la rotation avec les valeurs exactes du cosinus et du sinus de l\'angle.', hint2: `Multiplie cette matrice par la colonne des coordonnées de $M$ : comme l'une d'elles est nulle, une seule colonne de la matrice intervient.`,
          solution: `La matrice de la rotation est $A = ${mat([[tc(1, cc), tc(-s, ss)], [tc(s, ss), tc(1, cc)]])}$.\n\nLe point $M$ a une ${axe === 'x' ? 'ordonnée' : 'abscisse'} nulle : on multiplie par $${k}$ la ${axe === 'x' ? 'première' : 'seconde'} colonne de $A$.\n\nL'image de $M$ a pour coordonnées $(${lt(x)} ; ${lt(y)})$.`
        });
      };
      const composer = () => {
        const k = pick([-3, -2, 2, 3]), F = melange([
          ['la rotation de centre $O$ et d\'angle $\\dfrac{\\pi}{2}$', [[0, -1], [1, 0]]], ['la rotation de centre $O$ et d\'angle $-\\dfrac{\\pi}{2}$', [[0, 1], [-1, 0]]],
          ['la symétrie par rapport à l\'axe des abscisses', [[1, 0], [0, -1]]], [`l'homothétie de centre $O$ et de rapport $${k}$`, [[k, 0], [0, k]]]
        ]).slice(0, 2), [[n1, A], [n2, B]] = F, C = produit(B, A), x = rnd(-6, 6, [0]), y = rnd(-6, 6, [0, x, -x]), z = (v) => (Object.is(v, -0) ? 0 : v), C0 = C.map((l) => l.map(z)), r = C0.map((l) => z(l[0] * x + l[1] * y)), p = A.map((l) => z(l[0] * x + l[1] * y));
        return exo({
          title: 'Appliquer deux transformations successives', skill: 'Composer deux transformations du plan à l\'aide de matrices',
          statement: `${REP}On applique au point $M(${x} ; ${y})$ ${n1}, puis on applique au point obtenu ${n2}.\n\nQuelles sont les coordonnées du point final ?${COUPLE}`, answer: `(${r.join(' ; ')})`,
          hint1: 'Écris la matrice de chacune des deux transformations.', hint2: 'Appliquer la transformation de matrice $A$, puis celle de matrice $B$, revient à appliquer celle de matrice $BA$. On peut aussi calculer les deux images l\'une après l\'autre.',
          solution: `La première transformation a pour matrice $A = ${mat(A)}$ et la seconde $B = ${mat(B)}$.\n\nOn applique $A$, puis $B$ : la matrice à utiliser est $BA = ${mat(C0)}$.\n\nLe point final a pour coordonnées $(${r.join(' ; ')})$.\n\nContrôle : l'image de $M$ par la première transformation est $(${p.join(' ; ')})$, qui a bien pour image $(${r.join(' ; ')})$ par la seconde.`
        });
      };
      return tire(tier, { 1: [degre, aretes], 2: [ligneAdj, complet, connexe, image], 3: [chaines, reconnaitre, rotation], 4: [chaines, composer] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX5"] = "b826ea";
