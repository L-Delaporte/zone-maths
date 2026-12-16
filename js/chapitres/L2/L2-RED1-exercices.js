// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_RED1(tier) {
    const more = this._L23_more('L2RED1', tier);
    if (more) return more;
    const vp = (l1, l2) => `$\\lambda_1 = ${Math.min(l1, l2)}$ et $\\lambda_2 = ${Math.max(l1, l2)}$`;
    const distinctPair = () => {
      let l1, l2;
      do { l1 = this.randInt(-4, 6); l2 = this.randInt(-4, 6); } while (l1 === l2);
      return [l1, l2];
    };
    if (tier === 1 || tier === 2) {
      const [l1, l2] = distinctPair();
      const tr = l1 + l2;
      const det = l1 * l2;
      const chi = this.polyX([1, -tr, det], 'X');
      const fact = `${this._L2_fx(Math.min(l1, l2))}${this._L2_fx(Math.max(l1, l2))}`;
      const distr = [vp(-l1, -l2), vp(l1 + 1, l2 - 1), 'Aucune valeur propre réelle', vp(tr, det)];
      if (tier === 1) {
        return this.makeMcq('L2-RED1', 1, 'Valeurs propres et polynôme caractéristique 2x2',
          "Déterminer les valeurs propres d'une matrice à partir de sa trace et de son déterminant",
          `Soit une matrice $A \\in \\mathcal{M}_2(\\mathbb{R})$ de trace $\\mathrm{Tr}(A) = ${tr}$ et de déterminant $\\det(A) = ${det}$. Quelles sont ses valeurs propres ?`,
          vp(l1, l2), distr,
          "En dimension 2 : $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.",
          `Résous l'équation $${chi} = 0$.`,
          `$\\chi_A(X) = ${chi} = ${fact}$. Les valeurs propres sont donc $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$ ; distinctes, elles rendent $A$ diagonalisable.`
        );
      }
      let A;
      do { A = this._L2_conj(this._L2_unimod(2), [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 30));
      return this.makeMcq('L2-RED1', 2, "Valeurs propres d'une matrice 2x2",
        'Calculer le polynôme caractéristique et ses racines',
        `Déterminer les valeurs propres de la matrice $A = ${this._L2_pm(A)}$.`,
        vp(l1, l2), [...distr, vp(A[0][0], A[1][1])],
        '$\\chi_A(X) = \\det(XI_2 - A) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.',
        `Ici $\\mathrm{Tr}(A) = ${tr}$ et $\\det(A) = ${det}$.`,
        `$\\mathrm{Tr}(A) = ${A[0][0] !== 0 && A[1][1] !== 0 ? `${A[0][0]} ${this.formatSign(A[1][1])} = ` : ''}${tr}$ et $\\det(A) = ${det}$, donc $\\chi_A(X) = ${chi} = ${fact}$. Valeurs propres : $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$.`
      );
    }
    if (tier === 3) {
      const [l1, l2] = distinctPair();
      let P, A;
      do { P = this._L2_unimod(2); A = this._L2_conj(P, [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 30));
      const isEig = (v, l) => (v[0] !== 0 || v[1] !== 0) && A[0][0] * v[0] + A[0][1] * v[1] === l * v[0] && A[1][0] * v[0] + A[1][1] * v[1] === l * v[1];
      let v = [P[0][0], P[1][0]];
      if (v[0] < 0 || (v[0] === 0 && v[1] < 0)) v = [-v[0], -v[1]];
      const w = [P[0][1], P[1][1]];
      const cands = [w, [v[1], v[0]], [v[0] + 1, v[1]], [v[0], v[1] + 1], [-v[1], v[0]], [1, 1], [1, -1]].filter((c) => !isEig(c, l1) && (c[0] !== 0 || c[1] !== 0));
      const f = (c) => `$${this._L2_tuple(c)}$`;
      return this.makeMcq('L2-RED1', 3, 'Vecteur propre associé à une valeur propre',
        'Vérifier $Av = \\lambda v$ pour identifier un vecteur propre',
        `Soit $A = ${this._L2_pm(A)}$, qui admet $\\lambda = ${l1}$ pour valeur propre. Lequel de ces vecteurs est un vecteur propre de $A$ associé à $\\lambda = ${l1}$ ?`,
        f(v), cands.map(f),
        '$v$ est vecteur propre associé à $\\lambda$ si $v \\neq 0$ et $Av = \\lambda v$.',
        `Calcule $Av$ pour chaque proposition et compare avec $${this.coefStr(l1, 'v')}$.`,
        `Pour $v = ${this._L2_tuple(v)}$ : $Av = ${this._L2_tuple([A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]])} = ${l1} \\cdot ${this._L2_tuple(v)}$. C'est donc un vecteur propre associé à $${l1}$ (il engendre $E_{${l1}}(A) = \\ker(${this.poly([[1, 'A'], [-l1, 'I_2']])})$).`
      );
    }
    const kind = this.randChoice(['dist', 'double', 'cplx']);
    let A;
    if (kind === 'dist') {
      const [l1, l2] = distinctPair();
      do { A = this._L2_conj(this._L2_unimod(2), [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 25));
    } else if (kind === 'double') {
      const l = this.randInt(-3, 4);
      do { A = this._L2_conj(this._L2_unimod(2), [[l, this.randChoice([1, -1, 2])], [0, l]]); } while (A.flat().some((x) => Math.abs(x) > 25));
    } else {
      let ok = false;
      while (!ok) {
        A = [[this.randInt(-4, 4), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-4, 4)]];
        const tr = A[0][0] + A[1][1];
        ok = tr * tr - 4 * this._L2_det2(A) < 0;
      }
    }
    const tr = A[0][0] + A[1][1];
    const det = this._L2_det2(A);
    const disc = tr * tr - 4 * det;
    const chi = this.polyX([1, -tr, det], 'X');
    const S = {
      dist: 'Oui : $\\chi_A$ admet deux racines réelles distinctes',
      double: 'Non : valeur propre double mais $A$ n\'est pas scalaire',
      cplx: 'Non dans $\\mathbb{R}$ : $\\chi_A$ n\'a pas de racine réelle',
      bad: 'Oui : toute matrice réelle $2 \\times 2$ est diagonalisable'
    };
    let sol;
    if (kind === 'dist') sol = `$\\chi_A(X) = ${chi}$, de discriminant $${disc} > 0$ : deux valeurs propres réelles distinctes, donc $A$ est diagonalisable dans $\\mathbb{R}$.`;
    else if (kind === 'double') sol = `$\\chi_A(X) = ${chi}${tr === 0 ? '' : ` = ${this._L2_fx(tr / 2)}^2`}$ : valeur propre double $${tr / 2}$. Si $A$ était diagonalisable, elle serait semblable à $${this.coefStr(tr / 2, 'I_2')}$, donc égale à $${this.coefStr(tr / 2, 'I_2')}$, ce qui n'est pas le cas.`;
    else sol = `$\\chi_A(X) = ${chi}$ a pour discriminant $${disc} < 0$ : aucune valeur propre réelle, $A$ n'est pas diagonalisable dans $\\mathbb{R}$ (elle l'est dans $\\mathbb{C}$).`;
    return this.makeMcq('L2-RED1', 4, 'Critère de diagonalisabilité',
      'Décider si une matrice $2 \\times 2$ est diagonalisable dans $\\mathbb{R}$',
      `La matrice $A = ${this._L2_pm(A)}$ est-elle diagonalisable dans $\\mathbb{R}$ ?`,
      S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
      'Commence par calculer $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.',
      'Racines réelles distinctes : diagonalisable. Racine double : diagonalisable seulement si $A$ est scalaire.',
      sol
    );
  },
_L2RED1_fams(tier) {
    return {
      1: [this._L2RED1_tri, this._L2RED1_chi],
      2: [this._L2RED1_vpOfVec, this._L2RED1_polyA],
      3: [this._L2RED1_vecComp, this._L2RED1_dimE],
      4: [this._L2RED1_trPow, this._L2RED1_pow]
    }[tier];
  },
_L2RED1_diagMat(maxL = 4, maxC = 20) {
    let l1, l2, P, A;
    do {
      l1 = this.randInt(-maxL, maxL); l2 = this.randInt(-maxL, maxL);
      P = this._L2_unimod(2);
      A = this._L2_conj(P, [[l1, 0], [0, l2]]);
    } while (l1 === l2 || A.flat().some((x) => Math.abs(x) > maxC) || (A[0][1] === 0 && A[1][0] === 0));
    return { l1, l2, P, A };
  },
_L2RED1_tri() {
    let d;
    do { d = [this.randInt(-4, 6), this.randInt(-4, 6), this.randInt(-4, 6)]; } while (new Set(d).size < 3);
    const o = [this.randNonZero(-5, 5), this.randInt(-5, 5), this.randNonZero(-5, 5)];
    const low = Math.random() < 0.5;
    const M = low ? [[d[0], 0, 0], [o[0], d[1], 0], [o[1], o[2], d[2]]] : [[d[0], o[0], o[1]], [0, d[1], o[2]], [0, 0, d[2]]];
    const s = [...d].sort((x, y) => x - y);
    const T = (v) => `$(\\lambda_1 ; \\lambda_2 ; \\lambda_3) = ${this._L23_tup(v)}$`;
    const offs = [...o].sort((x, y) => x - y);
    const cand = [offs, s.map((x) => -x).sort((x, y) => x - y), [s[0], s[1], s[2] + 1], [s[0] - 1, s[1], s[2]]].filter((v) => new Set(v).size === 3 && v[0] < v[1] && v[1] < v[2]);
    return this._L23_mcq('L2-RED1', 1, "Valeurs propres d'une matrice triangulaire",
      'Lire le spectre d\'une matrice triangulaire',
      `Déterminer les valeurs propres $\\lambda_1 < \\lambda_2 < \\lambda_3$ de la matrice $A = ${this._L2_pm(M)}$.`,
      T(s), cand.map(T),
      `$XI_3 - A$ est triangulaire ${low ? 'inférieure' : 'supérieure'}.`,
      'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
      `$\\chi_A(X) = ${d.map((r) => this._L2_fx(r)).join('')}$ : les valeurs propres sont les coefficients diagonaux, soit $${s.join(' < ')}$. Les coefficients hors diagonale n'interviennent pas.`,
      `(${s.join(';')})`, 'Saisir les valeurs propres dans l\'ordre croissant : (λ1;λ2;λ3).'
    );
  },
_L2RED1_chi() {
    let M;
    do { M = [[this.randInt(-5, 6), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-5, 6)]]; } while (M.flat().filter((x) => x === 0).length > 1 || M[0][0] + M[1][1] === 0);
    const t = M[0][0] + M[1][1], d = this._L2_det2(M);
    const T = (u, v) => `$(b ; c) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L2-RED1', 1, "Polynôme caractéristique d'une matrice 2x2",
      'Calculer $\\chi_A(X) = \\det(XI_2 - A)$',
      `Soit $A = ${this._L2_pm(M)}$. On écrit $\\chi_A(X) = \\det(XI_2 - A) = X^2 + bX + c$. Donner $(b ; c)$.`,
      T(-t, d),
      [T(t, d), T(-t, -d), T(t, -d), T(-t, M[0][0] * M[1][1] + M[0][1] * M[1][0])],
      'En dimension $2$, $\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$.',
      'Calcule la trace (somme des coefficients diagonaux) et le déterminant $ad - bc$ de $A$.',
      `$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ : $(b ; c) = ${this._L23_tup([-t, d])}$.`,
      `(${-t};${d})`, 'Saisir (b;c).'
    );
  },
_L2RED1_vpOfVec() {
    const { l1, l2, P, A } = this._L2RED1_diagMat(5, 20);
    const which = this.randChoice([0, 1]);
    const l = which ? l2 : l1, other = which ? l1 : l2;
    const k = this.randChoice([1, 1, -1, 2]);
    const v = [P[0][which] * k, P[1][which] * k];
    const Av = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
    return this.makeMcq('L2-RED1', 2, 'Valeur propre associée à un vecteur propre',
      'Identifier la valeur propre $\\lambda$ telle que $Av = \\lambda v$',
      `Soit $A = ${this._L2_pm(A)}$ et $v = ${this._L2_col(v)}$. Sachant que $v$ est un vecteur propre de $A$, déterminer la valeur propre $\\lambda$ associée.`,
      `$\\lambda = ${l}$`,
      [other, -l, Av[0] === l ? Av[1] : Av[0], A[0][0] + A[1][1]].map((x) => `$\\lambda = ${x}$`),
      'Calcule le produit $Av$ et compare-le à $v$.',
      'Si $Av = \\lambda v$, le rapport des composantes non nulles de $Av$ et de $v$ donne $\\lambda$.',
      `$Av = ${this._L2_col(Av)} = ${l} \\cdot ${this._L2_col(v)}$, donc $\\lambda = ${l}$.`
    );
  },
_L2RED1_polyA() {
    let D, p, q, m1, m2;
    do {
      D = this._L2RED1_diagMat(3, 15);
      p = this.randInt(-3, 3); q = this.randInt(-4, 4);
      m1 = D.l1 ** 2 + p * D.l1 + q; m2 = D.l2 ** 2 + p * D.l2 + q;
    } while (m1 === m2);
    const lo = Math.min(m1, m2), hi = Math.max(m1, m2);
    const B = this.poly([[1, 'A^2'], [p, 'A'], [q, 'I_2']]);
    const T = (u, v) => `$(\\mu_1 ; \\mu_2) = ${this._L23_tup([u, v])}$`;
    const alt = [[D.l1 + p + q, D.l2 + p + q], [D.l1 ** 2, D.l2 ** 2], [-hi, -lo], [D.l1 ** 2 - p * D.l1 + q, D.l2 ** 2 - p * D.l2 + q]]
      .map(([u, v]) => [Math.min(u, v), Math.max(u, v)]).filter(([u, v]) => u !== v && !(u === lo && v === hi));
    return this._L23_mcq('L2-RED1', 2, "Spectre d'un polynôme en A",
      'Utiliser $Av = \\lambda v \\Rightarrow P(A)v = P(\\lambda)v$',
      `Soit $A = ${this._L2_pm(D.A)}$ et $B = ${B}$. Déterminer les valeurs propres $\\mu_1 < \\mu_2$ de $B$.`,
      T(lo, hi), alt.map(([u, v]) => T(u, v)),
      'Commence par les valeurs propres de $A$ (trace et déterminant).',
      'Si $Av = \\lambda v$, alors $P(A)v = P(\\lambda)v$ : un vecteur propre de $A$ est vecteur propre de $P(A)$.',
      `$\\chi_A(X) = ${this.polyX([1, -(D.l1 + D.l2), D.l1 * D.l2], 'X')}$, donc $A$ a pour valeurs propres $${D.l1}$ et $${D.l2}$, et $A$ est diagonalisable. Avec $P(X) = ${this.polyX([1, p, q], 'X')}$ : $P(${D.l1}) = ${m1}$ et $P(${D.l2}) = ${m2}$, valeurs propres de $B = P(A)$. D'où $(\\mu_1 ; \\mu_2) = ${this._L23_tup([lo, hi])}$.`,
      `(${lo};${hi})`, 'Saisir les valeurs propres de B dans l\'ordre croissant : (μ1;μ2).'
    );
  },
_L2RED1_vecComp() {
    let D, which, v;
    do {
      D = this._L2RED1_diagMat(4, 20);
      which = this.randChoice([0, 1]);
      v = [D.P[0][which], D.P[1][which]];
    } while (v[0] === 0 || v[1] === 0);
    const l = which ? D.l2 : D.l1;
    const k = v[0] < 0 ? -1 : 1;
    v = v.map((x) => x * k);
    const y = v[1];
    const A = D.A;
    const wrong = A[0][1] !== 0 ? this.frac(l * v[0] - A[0][0] * v[0], -A[0][1]) : null;
    return this._L23_mcq('L2-RED1', 3, "Composante d'un vecteur propre",
      'Résoudre $(A - \\lambda I_2)v = 0$',
      `Soit $A = ${this._L2_pm(A)}$, qui admet $\\lambda = ${l}$ pour valeur propre. Déterminer le réel $y$ tel que $v = ${this._L2_col([v[0], 'y'])}$ soit un vecteur propre de $A$ associé à $\\lambda = ${l}$.`,
      `$y = ${y}$`,
      [-y, wrong, y + 1, this.frac(v[0] * (A[0][0] - l), A[0][1] || 1)].filter((x) => x !== null).map((x) => `$y = ${x}$`),
      `Écris le système $${this._L23_sh('A', l, 'I_2')} v = 0$.`,
      'Utilise une ligne du système dont le coefficient de $y$ est non nul : elle relie la composante connue et $y$.',
      `$${this._L23_sh('A', l, 'I_2').slice(1, -1)} = ${this._L2_pm([[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]])}$ est de rang $1$ ; l'équation $(${A[0][0] - l}) \\times ${this.paren(v[0])} + (${A[0][1]}) y = 0$ ${A[0][1] === 0 ? 'est vide, on utilise la seconde ligne ; elle' : ''} donne $y = ${y}$. Vérification : $A${this._L2_col(v)} = ${this._L2_col([A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]])} = ${l} \\cdot ${this._L2_col(v)}$.`,
      String(y), 'Saisir la valeur de y.'
    );
  },
_L2RED1_dimE() {
    let l, m;
    do { l = this.randInt(-3, 4); m = this.randInt(-3, 4); } while (l === m);
    const a = Math.random() < 0.5 ? 0 : this.randNonZero(-3, 3);
    const b = this.randInt(-3, 3), c = this.randInt(-3, 3);
    const T = [[l, a, b], [0, l, c], [0, 0, m]];
    const dim = a === 0 ? 2 : 1;
    return this.makeMcq('L2-RED1', 3, "Dimension d'un sous-espace propre",
      'Calculer $\\dim E_\\lambda = 3 - \\mathrm{rg}(A - \\lambda I_3)$',
      `Soit $A = ${this._L2_pm(T)}$. Quelle est la dimension du sous-espace propre $E_{${l}}(A) = \\ker${this._L23_sh('A', l, 'I_3')}$ ?`,
      `$\\dim E_{${l}}(A) = ${dim}$`,
      [0, 1, 2, 3].filter((x) => x !== dim).map((x) => `$\\dim E_{${l}}(A) = ${x}$`),
      'Théorème du rang : $\\dim \\ker(A - \\lambda I_3) = 3 - \\mathrm{rg}(A - \\lambda I_3)$.',
      `Écris la matrice $${this._L23_sh('A', l, 'I_3').slice(1, -1)}$ et compte ses lignes indépendantes.`,
      `$${this._L23_sh('A', l, 'I_3').slice(1, -1)} = ${this._L2_pm([[0, a, b], [0, 0, c], [0, 0, m - l]])}$. ${a === 0 ? `Ses trois lignes sont proportionnelles à $(0, 0, 1)$ : rang $1$` : `La première et la dernière ligne sont indépendantes (le coefficient $${a}$ est non nul), et la deuxième est combinaison de la troisième : rang $2$`}, donc $\\dim E_{${l}}(A) = 3 - ${3 - dim} = ${dim}$${dim === 2 ? ' ; ici $A$ est diagonalisable.' : ', strictement inférieure à la multiplicité $2$ de la valeur propre : $A$ n\'est pas diagonalisable.'}`
    );
  },
_L2RED1_trPow() {
    const D = this._L2RED1_diagMat(3, 15);
    const n = this.randInt(3, 5);
    const ans = D.l1 ** n + D.l2 ** n;
    const t = D.l1 + D.l2;
    return this.makeMcq('L2-RED1', 4, "Trace d'une puissance par diagonalisation",
      'Utiliser $A = PDP^{-1} \\Rightarrow A^n = PD^nP^{-1}$',
      `Soit $A = ${this._L2_pm(D.A)}$. Calculer $\\mathrm{Tr}(A^{${n}})$.`,
      `$\\mathrm{Tr}(A^{${n}}) = ${ans}$`,
      [t ** n, n * t, (D.l1 * D.l2) ** n, (D.A[0][0] ** n + D.A[1][1] ** n), -ans].map((x) => `$\\mathrm{Tr}(A^{${n}}) = ${x}$`),
      'Commence par diagonaliser $A$ : calcule ses valeurs propres.',
      'Si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$, et la trace est invariante par similitude.',
      `$\\chi_A(X) = ${this.polyX([1, -t, D.l1 * D.l2], 'X')}$ a pour racines $${D.l1}$ et $${D.l2}$ (distinctes), donc $A = PDP^{-1}$ avec $D = \\mathrm{diag}(${D.l1}, ${D.l2})$. Alors $\\mathrm{Tr}(A^{${n}}) = \\mathrm{Tr}(D^{${n}}) = ${this.paren(D.l1)}^{${n}} + ${this.paren(D.l2)}^{${n}} = ${ans}$.`
    );
  },
_L2RED1_pow() {
    let D;
    do { D = this._L2RED1_diagMat(2, 8); } while (Math.abs(D.l1) + Math.abs(D.l2) < 2);
    const k = 3;
    const A3 = this._L2_mul(this._L2_mul(D.A, D.A), D.A);
    const f = A3.flat();
    const T = (v) => `$(a ; b ; c ; d) = ${this._L23_tup(v)}$`;
    const A = D.A.flat();
    return this._L23_mcq('L2-RED1', 4, 'Puissance d\'une matrice diagonalisable',
      'Calculer $A^k = PD^kP^{-1}$',
      `Soit $A = ${this._L2_pm(D.A)}$. On note $A^{${k}} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$. Donner $(a ; b ; c ; d)$.`,
      T(f),
      [T(A.map((x) => x ** 3)), T([f[0], f[2], f[1], f[3]]), T(A.map((x) => 3 * x)), T(f.map((x) => -x))],
      'Diagonalise $A$ : $A = PDP^{-1}$ avec $D$ diagonale, puis $A^{3} = PD^{3}P^{-1}$ (ou calcule directement $A^2$ puis $A^3$).',
      'Attention : on ne calcule pas une puissance de matrice coefficient par coefficient.',
      `Valeurs propres : $${D.l1}$ et $${D.l2}$, $P = ${this._L2_pm(D.P)}$, $D^{3} = \\mathrm{diag}(${D.l1 ** 3}, ${D.l2 ** 3})$. Alors $A^{3} = PD^{3}P^{-1} = ${this._L2_pm(A3)}$ (on vérifie avec $A^2 = ${this._L2_pm(this._L2_mul(D.A, D.A))}$ puis $A^3 = A^2 A$).`,
      `(${f.join(';')})`, 'Saisir les coefficients de A³ sous la forme (a;b;c;d).'
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L2-RED1"] = "a38f78";
