// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_RED2(tier) {
    const more = this._L23_more('L2RED2', tier);
    if (more) return more;
    if (tier === 1 || tier === 2) {
      let A, t, d;
      do {
        A = [[this.randInt(-4, 5), this.randInt(-4, 4)], [this.randInt(-4, 4), this.randInt(-4, 5)]];
        t = A[0][0] + A[1][1];
        d = this._L2_det2(A);
      } while ((tier === 1 && t === 0 && d === 0) || (tier === 2 && (d === 0 || t === 0)) || A.flat().filter((x) => x === 0).length > 1);
      const chi = this.polyX([1, -t, d], 'X');
      if (tier === 1) {
        const ans = `$A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$`;
        return this.makeMcq('L2-RED2', 1, 'Théorème de Cayley-Hamilton (ordre 2)',
          'Exprimer $A^2$ comme combinaison de $A$ et $I_2$',
          `Soit $A = ${this._L2_pm(A)}$. D'après le théorème de Cayley-Hamilton, $A^2$ s'écrit :`,
          ans,
          [`$A^2 = ${this.poly([[t, 'A'], [d, 'I_2']])}$`, `$A^2 = ${this.poly([[-t, 'A'], [d, 'I_2']])}$`, `$A^2 = ${this.poly([[d, 'A'], [-t, 'I_2']])}$`, `$A^2 = ${this.poly([[-t, 'A'], [-d, 'I_2']])}$`, `$A^2 = ${this.poly([[t + 1, 'A'], [-d, 'I_2']])}$`, `$A^2 = ${this.poly([[t, 'A'], [-d - 1, 'I_2']])}$`],
          'Cayley-Hamilton : $\\chi_A(A) = 0$.',
          `Ici $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$ avec $\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$.`,
          `$\\chi_A(X) = ${chi}$, donc $\\chi_A(A) = 0$ donne ${ans}.`
        );
      }
      const ans = `$A^{-1} = ${this.poly([[this.frac(t, d), 'I_2'], [this.frac(-1, d), 'A']])}$`;
      return this.makeMcq('L2-RED2', 2, 'Inverse par Cayley-Hamilton',
        "Déduire l'inverse d'une matrice de son polynôme caractéristique",
        `Soit $A = ${this._L2_pm(A)}$. À l'aide du théorème de Cayley-Hamilton, exprimer $A^{-1}$ en fonction de $A$ et $I_2$.`,
        ans,
        [[-t, d, 1, d], [t, 1, -1, 1], [d, t, -1, t], [-1, d, t, d], [t, d, 1, d], [-t, d, -1, d]]
          .filter(([an, ad, bn, bd]) => an * d !== t * ad || bn * d !== -bd)
          .map(([an, ad, bn, bd]) => `$A^{-1} = ${this.poly([[this.frac(an, ad), 'I_2'], [this.frac(bn, bd), 'A']])}$`),
        `$\\chi_A(X) = ${chi}$ et $\\chi_A(A) = 0$.`,
        `Écris $A(${this.poly([[t, 'I_2'], [-1, 'A']])}) = ${this.coefStr(d, 'I_2')}$ puis divise par $${d}$.`,
        `$${this.poly([[1, 'A^2'], [-t, 'A'], [d, 'I_2']])} = 0$ donc $A(${this.poly([[t, 'I_2'], [-1, 'A']])}) = ${this.coefStr(d, 'I_2')}$, d'où ${ans}.`
      );
    }
    if (tier === 3) {
      const base = this.randInt(-3, 3);
      const pattern = this.randChoice(['aab', 'abc', 'aaa', 'aba']);
      let diag;
      do {
        const a = base, b = this.randInt(-3, 4), c = this.randInt(-3, 4);
        diag = pattern === 'aab' ? [a, a, b] : pattern === 'aba' ? [a, b, a] : pattern === 'aaa' ? [a, a, a] : [a, b, c];
      } while ((pattern !== 'aaa' && new Set(diag).size === 1) || (pattern === 'abc' && new Set(diag).size < 3));
      const T = [[diag[0], this.randInt(-3, 3), this.randInt(-3, 3)], [0, diag[1], this.randInt(-3, 3)], [0, 0, diag[2]]];
      const fmt = (roots) => {
        const cnt = {};
        roots.forEach((r) => { cnt[r] = (cnt[r] || 0) + 1; });
        return Object.keys(cnt).map(Number).sort((x, y) => x - y).map((r) => {
          const f = this._L2_fx(r);
          return cnt[r] === 1 ? f : `${f}^${cnt[r]}`;
        }).join('');
      };
      const ans = `$\\chi_T(X) = ${fmt(diag)}$`;
      const offd = [T[0][1], T[0][2], T[1][2]];
      const distr = [
        `$\\chi_T(X) = ${fmt(diag.map((x) => -x))}$`,
        `$\\chi_T(X) = ${fmt([diag[0], diag[0], diag[0]])}$`,
        `$\\chi_T(X) = ${fmt([diag[2], diag[2], diag[1]])}$`,
        `$\\chi_T(X) = ${fmt(offd)}$`,
        `$\\chi_T(X) = ${fmt([diag[0] + 1, diag[1], diag[2]])}$`
      ];
      return this.makeMcq('L2-RED2', 3, "Polynôme caractéristique d'une matrice triangulaire",
        'Lire les valeurs propres (avec multiplicité) sur la diagonale',
        `Soit $T = ${this._L2_pm(T)}$. Quel est son polynôme caractéristique $\\chi_T(X) = \\det(XI_3 - T)$ ?`,
        ans, distr,
        '$XI_3 - T$ est encore triangulaire.',
        'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
        `$\\chi_T(X) = ${diag.map((r) => this._L2_fx(r)).join('')}${diag.map((r) => this._L2_fx(r)).join('') === fmt(diag) ? '' : ` = ${fmt(diag)}`}$ : les coefficients hors diagonale n'interviennent pas.`
      );
    }
    let a, b, c;
    do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); c = this.randInt(-4, 4); } while (a === 0 && b === 0 && c === 0);
    const N = [[0, a, b], [0, 0, c], [0, 0, 0]];
    const N2 = this._L2_mul(N, N);
    const idx = a * c !== 0 ? 3 : 2;
    return this.makeMcq('L2-RED2', 4, 'Indice de nilpotence',
      "Calculer les puissances successives d'une matrice nilpotente",
      `Soit $N = ${this._L2_pm(N)}$. Quel est son indice de nilpotence, c'est-à-dire le plus petit entier $p \\geq 1$ tel que $N^p = 0$ ?`,
      `$p = ${idx}$`, ['$p = 1$', '$p = 2$', '$p = 3$', '$p = 4$'],
      'Calcule $N^2$ puis $N^3$.',
      'Une matrice strictement triangulaire supérieure de taille $3$ vérifie toujours $N^3 = 0$.',
      `$N \\neq 0$ et $N^2 = ${this._L2_pm(N2)}${idx === 3 ? ` \\neq 0$ (car $${this.paren(a)} \\times ${this.paren(c)} \\neq 0$), alors que $N^3 = 0$` : ' = 0$'}. L'indice de nilpotence vaut donc $${idx}$.`
    );
  },
_L2RED2_fams(tier) {
    return {
      1: [this._L2RED2_annul, this._L2RED2_nil2],
      2: [this._L2RED2_cube, this._L2RED2_inv],
      3: [this._L2RED2_minDeg, this._L2RED2_trig],
      4: [this._L2RED2_powN, this._L2RED2_mult]
    }[tier];
  },
_L2RED2_mat2() {
    let A, t, d;
    do {
      A = [[this.randInt(-4, 5), this.randInt(-4, 4)], [this.randInt(-4, 4), this.randInt(-4, 5)]];
      t = A[0][0] + A[1][1]; d = this._L2_det2(A);
    } while (d === 0 || t === 0 || A.flat().filter((x) => x === 0).length > 1);
    return { A, t, d };
  },
_L2RED2_annul() {
    const { A, t, d } = this._L2RED2_mat2();
    const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-RED2', 1, 'Polynôme annulateur de degré 2',
      'Appliquer le théorème de Cayley-Hamilton',
      `Soit $A = ${this._L2_pm(A)}$. Déterminer les réels $\\alpha$ et $\\beta$ tels que $A^2 + \\alpha A + \\beta I_2 = 0$ (donnés par le théorème de Cayley-Hamilton).`,
      T(-t, d), [T(t, d), T(-t, -d), T(t, -d), T(d, -t)],
      'D\'après le théorème de Cayley-Hamilton, $A$ annule son polynôme caractéristique $\\chi_A$.',
      `$\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$ ; calcule la trace et le déterminant de $A$.`,
      `$\\mathrm{Tr}(A) = ${t}$, $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ et $${this.poly([[1, 'A^2'], [-t, 'A'], [d, 'I_2']])} = 0$ : $(\\alpha ; \\beta) = ${this._L23_tup([-t, d])}$.`,
      `(${-t};${d})`, 'Saisir (α;β).'
    );
  },
_L2RED2_nil2() {
    let a, b, c;
    do { a = this.randNonZero(-5, 5); b = this.randInt(-5, 5); c = this.randNonZero(-5, 5); } while (Math.abs(a * c) < 2);
    const N = [[0, a, b], [0, 0, c], [0, 0, 0]];
    const N2 = this._L2_mul(N, N);
    return this.makeMcq('L2-RED2', 1, "Carré d'une matrice strictement triangulaire",
      'Calculer les puissances d\'une matrice nilpotente',
      `Soit $N = ${this._L2_pm(N)}$. Calculer le coefficient $(N^2)_{13}$ (ligne $1$, colonne $3$) de $N^2$.`,
      `$(N^2)_{13} = ${N2[0][2]}$`,
      [b * b, a * b, b * c, a + c, -a * c].map((x) => `$(N^2)_{13} = ${x}$`),
      'Le coefficient $(1, 3)$ de $N^2$ est $\\sum_{k} N_{1,k} N_{k,3}$.',
      'Seul le terme $k = 2$ peut être non nul, car $N_{11} = 0$ et $N_{33} = 0$.',
      `$(N^2)_{13} = \\sum_{k} N_{1,k} N_{k,3}$ ; seul le terme $k = 2$ est non nul : $(N^2)_{13} = N_{1,2} N_{2,3} = ${this.paren(a)} \\times ${this.paren(c)} = ${a * c}$. C'est le seul coefficient non nul de $N^2$, et $N^3 = 0$.`
    );
  },
_L2RED2_cube() {
    const { A, t, d } = this._L2RED2_mat2();
    const al = t * t - d, be = -t * d;
    const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-RED2', 2, 'Puissance par Cayley-Hamilton',
      'Exprimer $A^3$ comme combinaison de $A$ et $I_2$',
      `Soit $A = ${this._L2_pm(A)}$. À l'aide du théorème de Cayley-Hamilton, déterminer les réels $\\alpha, \\beta$ tels que $A^3 = \\alpha A + \\beta I_2$.`,
      T(al, be), [T(t * t + d, -t * d), T(t * t - d, t * d), T(t, -d), T(t ** 3, -(d ** 2))].filter((x) => x !== T(al, be)),
      'Cayley-Hamilton donne $A^2 = \\mathrm{Tr}(A) A - \\det(A) I_2$.',
      'Multiplie cette relation par $A$, puis remplace de nouveau $A^2$.',
      `$\\mathrm{Tr}(A) = ${t}$, $\\det(A) = ${d}$ : $A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$. En multipliant par $A$ : $A^3 = ${this.poly([[t, 'A^2'], [-d, 'A']])}$, puis en remplaçant $A^2$ : $A^3 = ${this.poly([[al, 'A'], [be, 'I_2']])}$.`,
      `(${al};${be})`, 'Saisir (α;β).'
    );
  },
_L2RED2_inv() {
    const { A, t, d } = this._L2RED2_mat2();
    const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-RED2', 2, "Inverse par Cayley-Hamilton (coefficients)",
      'Déduire $A^{-1}$ de $\\chi_A(A) = 0$',
      `Soit $A = ${this._L2_pm(A)}$, inversible. Déterminer $\\alpha, \\beta$ tels que $A^{-1} = \\alpha A + \\beta I_2$.`,
      T(this.frac(-1, d), this.frac(t, d)),
      [T(this.frac(1, d), this.frac(-t, d)), T(this.frac(-1, d), this.frac(-t, d)), T(this.frac(t, d), this.frac(-1, d)), T(-1, t)],
      'Cayley-Hamilton : $A^2 - \\mathrm{Tr}(A) A + \\det(A) I_2 = 0$.',
      'Factorise par $A$ : $A\\,(\\mathrm{Tr}(A) I_2 - A) = \\det(A) I_2$, puis divise par $\\det(A)$.',
      `$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, d'où $A(${this.poly([[t, 'I_2'], [-1, 'A']])}) = ${this.coefStr(d, 'I_2')}$ et $A^{-1} = ${this.poly([[this.frac(-1, d), 'A'], [this.frac(t, d), 'I_2']])}$.`,
      `(${this.frac(-1, d).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')};${this.frac(t, d).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')})`,
      'Saisir (α;β), fractions irréductibles acceptées (par exemple (-1/3;2/3)).'
    );
  },
_L2RED2_minDeg() {
    let l, m;
    do { l = this.randInt(-3, 4); m = this.randInt(-3, 4); } while (l === m);
    const a = Math.random() < 0.5 ? 0 : this.randNonZero(-3, 3);
    const b = this.randInt(-3, 3), c = this.randInt(-3, 3);
    const T = [[l, a, b], [0, l, c], [0, 0, m]];
    const deg = a === 0 ? 2 : 3;
    return this.makeMcq('L2-RED2', 3, 'Degré du polynôme minimal',
      'Déterminer le polynôme minimal d\'une matrice triangulaire',
      `Soit $T = ${this._L2_pm(T)}$. Quel est le degré du polynôme minimal $\\pi_T$ ?`,
      `$\\deg \\pi_T = ${deg}$`,
      [1, 2, 3, 4].filter((x) => x !== deg).map((x) => `$\\deg \\pi_T = ${x}$`),
      `$\\pi_T$ divise $\\chi_T(X) = ${this._L2_fx(l)}^2${this._L2_fx(m)}$ et a les mêmes racines.`,
      `Teste si $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')} = 0$.`,
      `$\\pi_T$ est $${this._L2_fx(l)}${this._L2_fx(m)}$ ou $${this._L2_fx(l)}^2${this._L2_fx(m)}$. ${a === 0 ? `Ici $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')} = 0$ (le bloc associé à $${l}$ est scalaire), donc $\\pi_T = ${this._L2_fx(l)}${this._L2_fx(m)}$, de degré $2$ : $T$ est diagonalisable.` : `Le produit $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')}$ a pour coefficient $(1, 2)$ la valeur $${a} \\times ${this.paren(l - m)} \\neq 0$, donc $\\pi_T = \\chi_T$, de degré $3$ : $T$ n'est pas diagonalisable.`}`
    );
  },
_L2RED2_trig() {
    let l, P, A;
    do {
      l = this.randInt(-3, 3);
      P = this._L2_unimod(2);
      A = this._L2_conj(P, [[l, 1], [0, l]]);
    } while (A.flat().some((x) => Math.abs(x) > 15) || P[0][0] === 0);
    const v = [P[0][0], P[1][0]];
    const ok = v[1] % v[0] === 0;
    if (!ok) return this._L2RED2_trig();
    const y = v[1] / v[0];
    const T = (u, w) => `$(\\lambda ; y) = ${this._L23_tup([u, w])}$`;
    return this._L23_mcq('L2-RED2', 3, 'Trigonalisation : valeur propre double',
      'Trigonaliser une matrice $2 \\times 2$ à polynôme caractéristique scindé',
      `Soit $A = ${this._L2_pm(A)}$. Son polynôme caractéristique admet une racine double $\\lambda$, et $E_\\lambda(A)$ est la droite engendrée par $${this._L2_col([1, 'y'])}$. Donner $(\\lambda ; y)$.`,
      T(l, y), [T(-l, y), T(l, -y), T(2 * l, y), T(l, y + 1)].filter((x) => x !== T(l, y)),
      'La racine double vaut la moitié de la trace.',
      'Résous $(A - \\lambda I_2) v = 0$ avec $v = (1, y)$.',
      `$\\mathrm{Tr}(A) = ${2 * l}$, $\\det(A) = ${l * l}$, donc $\\chi_A(X) = ${this._L2_fx(l)}^2$ et $\\lambda = ${l}$. $${this._L23_sh('A', l, 'I_2').slice(1, -1)} = ${this._L2_pm([[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]])}$ est de rang $1$ et annule $(1, ${y})$. $A$ n'étant pas scalaire, elle n'est pas diagonalisable, mais elle est semblable à $\\begin{pmatrix} ${l} & 1 \\\\ 0 & ${l} \\end{pmatrix}$ dans une base commençant par ce vecteur propre.`,
      `(${l};${y})`, 'Saisir (λ;y).'
    );
  },
_L2RED2_powN() {
    const l = this.randChoice([-2, -1, 1, 2]);
    let a, b, c;
    do { a = this.randNonZero(-3, 3); b = this.randInt(-3, 3); c = this.randNonZero(-3, 3); } while (false);
    const n = this.randInt(4, 7);
    const A = [[l, a, b], [0, l, c], [0, 0, l]];
    const C2 = n * (n - 1) / 2;
    const ans = n * l ** (n - 1) * b + C2 * l ** (n - 2) * a * c;
    return this.makeMcq('L2-RED2', 4, "Puissance n-ième d'une matrice λI + N",
      'Utiliser la formule du binôme avec $N$ nilpotente commutant avec $\\lambda I_3$',
      `Soit $A = ${this._L2_pm(A)}$. Calculer le coefficient $(A^{${n}})_{13}$ (ligne $1$, colonne $3$).`,
      `$(A^{${n}})_{13} = ${ans}$`,
      [n * l ** (n - 1) * b, C2 * l ** (n - 2) * a * c, b ** n, n * l ** (n - 1) * b + n * l ** (n - 2) * a * c, -ans].map((x) => `$(A^{${n}})_{13} = ${x}$`),
      `Écris $A = ${this.coefStr(l, 'I_3')} + N$ avec $N$ strictement triangulaire, donc $N^3 = 0$.`,
      `$${this.coefStr(l, 'I_3')}$ et $N$ commutent : $A^{${n}} = \\sum_{k=0}^{2} \\binom{${n}}{k} ${this.paren(l)}^{${n} - k} N^k$.`,
      `$N^2$ n'a qu'un coefficient non nul : $(N^2)_{13} = ${this.paren(a)} \\times ${this.paren(c)} = ${a * c}$. Donc $(A^{${n}})_{13} = \\binom{${n}}{1} ${this.paren(l)}^{${n - 1}} \\times ${this.paren(b)} + \\binom{${n}}{2} ${this.paren(l)}^{${n - 2}} \\times ${this.paren(a * c)} = ${n * l ** (n - 1) * b} ${this.formatSign(C2 * l ** (n - 2) * a * c)} = ${ans}$.`
    );
  },
_L2RED2_mult() {
    let a, b;
    do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); } while (a === b);
    const p = this.randChoice([1, 2]), q = 3 - p;
    const t = p * a + q * b;
    const T = (u, v) => `$(\\dim E_{${a}} ; \\dim E_{${b}}) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-RED2', 4, 'Polynôme annulateur scindé à racines simples',
      'Utiliser le polynôme minimal pour diagonaliser et lire les multiplicités',
      `Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ telle que $${this._L23_sh('A', a, 'I_3')}${this._L23_sh('A', b, 'I_3')} = 0$, avec $A \\neq ${this.poly([[a, 'I_3']])}$, $A \\neq ${this.poly([[b, 'I_3']])}$ et $\\mathrm{Tr}(A) = ${t}$. Déterminer $(\\dim E_{${a}}(A) ; \\dim E_{${b}}(A))$.`,
      T(p, q), [T(q, p), T(1, 1), T(3, 0), T(0, 3)].filter((x) => x !== T(p, q)),
      `Le polynôme $${this._L2_fx(a)}${this._L2_fx(b)}$ est scindé à racines simples et annule $A$ : que peut-on en déduire pour $A$ ?`,
      `$A$ est diagonalisable avec des valeurs propres dans $\\{${Math.min(a, b)}, ${Math.max(a, b)}\\}$ ; la trace est la somme des valeurs propres comptées avec multiplicité.`,
      `Le polynôme annulateur est scindé à racines simples, donc $A$ est diagonalisable, semblable à une matrice diagonale de coefficients $${a}$ ($p$ fois) et $${b}$ ($q$ fois), $p + q = 3$. Comme $A$ n'est pas scalaire, $p, q \\geq 1$. La trace donne $${this.poly([[a, 'p'], [b, 'q']])} = ${t}$ avec $p + q = 3$, d'où $(p ; q) = ${this._L23_tup([p, q])}$.`,
      `(${p};${q})`, 'Saisir les deux dimensions : (p;q).'
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-RED2"] = "a38f78";
