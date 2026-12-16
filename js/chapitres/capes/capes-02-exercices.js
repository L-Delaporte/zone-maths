// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_mat2(l1, l2) {
    for (let k = 0; k < 200; k++) {
      const a = this.randInt(-5, 6);
      const d = l1 + l2 - a;
      const bc = a * d - l1 * l2;
      const divs = [];
      for (let b = -6; b <= 6; b++) if (b !== 0 && bc % b === 0 && Math.abs(bc / b) <= 9) divs.push(b);
      if (!divs.length) continue;
      const b = this.randChoice(divs);
      const c = bc / b;
      if (c === 0 && Math.random() < 0.7) continue;
      return [a, b, c, d];
    }
    return [l1, 1, 0, l2];
  },
_cp_pm(M) {
    return `\\begin{pmatrix} ${M[0]} & ${M[1]} \\\\ ${M[2]} & ${M[3]} \\end{pmatrix}`;
  },
gen_capes_02(t) {
    if (this._cp_static()) return null;
    const C = 'capes-02';
    let l1 = this.randInt(-5, 5);
    let l2 = this.randInt(-5, 6);
    if (l1 === l2) l2 = l1 + this.randInt(1, 3);
    if (l1 > l2) [l1, l2] = [l2, l1];
    const M = this._cp_mat2(l1, l2);
    const [a, b, c, d] = M;
    const tr = a + d; const det = a * d - b * c;
    if (t === 1) {
      const v1 = this.randInt(0, 2);
      if (v1 === 1) {
        return this.makeExact(C, 1, 'Polynôme caractéristique d\'une matrice 2×2',
          'Exprimer le polynôme caractéristique à l\'aide de la trace et du déterminant',
          `Soit $A = ${this._cp_pm(M)}$. On écrit $\\chi_A(X) = X^2 + pX + q$. Donner $(p ; q)$.`,
          `(${-tr};${det})`,
          '$\\chi_A(X) = \\det(XI_2 - A) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
          `Ici $\\operatorname{tr}(A) = ${tr}$ ; il reste à calculer $\\det(A)$.`,
          `$\\operatorname{tr}(A) = ${d === 0 ? '' : `${a} ${d < 0 ? '-' : '+'} ${Math.abs(d)} = `}${tr}$ et $\\det(A) = ${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)} = ${det}$, donc $\\chi_A(X) = ${this.polyX([1, -tr, det], 'X')}$, c'est-à-dire $p = ${-tr}$ et $q = ${det}$.`,
          { instruction: 'Saisir le couple (p ; q), par exemple (-1;-6).' });
      }
      if (v1 === 2) {
        const l3 = this.randInt(-4, 5);
        const sp = [l1, l2, l3].sort((x, y) => x - y);
        const s = l1 + l2 + l3;
        const pr = l1 * l2 * l3;
        return this.makeExact(C, 1, 'Trace et déterminant d\'une matrice diagonalisable',
          'Relier la trace et le déterminant aux valeurs propres',
          `Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ une matrice diagonalisable dont les valeurs propres, comptées avec leur multiplicité, sont $${sp[0]}$, $${sp[1]}$ et $${sp[2]}$. Donner $(\\operatorname{tr}(A) ; \\det(A))$.`,
          `(${s};${pr})`,
          '$A$ est semblable à la matrice diagonale de ses valeurs propres ; la trace et le déterminant sont invariants par similitude.',
          `La trace est la somme des valeurs propres : ici $\\operatorname{tr}(A) = ${s}$.`,
          `$A = PDP^{-1}$ avec $D = \\operatorname{diag}(${sp.join(', ')})$, donc $\\operatorname{tr}(A) = \\operatorname{tr}(D) = ${s}$ et $\\det(A) = \\det(D) = ${this.paren(sp[0])} \\times ${this.paren(sp[1])} \\times ${this.paren(sp[2])} = ${pr}$.`,
          { instruction: 'Saisir le couple (trace ; déterminant), par exemple (2;-6).' });
      }
      return this.makeExact(C, 1, 'Valeurs propres d\'une matrice 2×2',
        'Calculer le polynôme caractéristique et les valeurs propres',
        `Déterminer les valeurs propres $\\lambda_1 < \\lambda_2$ de $A = ${this._cp_pm(M)}$.`,
        `(${l1};${l2})`,
        '$\\chi_A(X) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
        `Ici $\\operatorname{tr}(A) = ${tr}$ et $\\det(A) = ${det}$.`,
        `$\\chi_A(X) = ${this.polyX([1, -tr, det], 'X')}$, de racines $${l1}$ et $${l2}$ (somme $${tr}$, produit $${det}$). Deux valeurs propres distinctes en dimension $2$ : $A$ est diagonalisable.`,
        { instruction: 'Saisir le couple (lambda1 ; lambda2) dans l\'ordre croissant, par exemple (-2;3).' });
    }
    if (t === 2) {
      const v2 = this.randInt(0, 2);
      if (v2 === 1) {
        const lam = this.randChoice([l1, l2]);
        const y0 = lam - a;
        return this.makeExact(C, 2, 'Valeur propre associée à un vecteur',
          'Reconnaître un vecteur propre et sa valeur propre',
          `Soit $A = ${this._cp_pm(M)}$ et $X = \\begin{pmatrix} ${b} \\\\ ${y0} \\end{pmatrix}$. Vérifier que $X$ est un vecteur propre de $A$ et donner la valeur propre associée.`,
          String(lam),
          'Calcule $AX$ et compare le résultat à $X$.',
          `La première composante de $AX$ est $${this.paren(a)} \\times ${this.paren(b)} + ${this.paren(b)} \\times ${this.paren(y0)}$.`,
          `$AX = \\begin{pmatrix} ${b * lam} \\\\ ${y0 * lam} \\end{pmatrix} = ${this.paren(lam)} \\times \\begin{pmatrix} ${b} \\\\ ${y0} \\end{pmatrix}$ : le vecteur $X$, non nul, est donc un vecteur propre de $A$ associé à la valeur propre $${lam}$.`);
      }
      if (v2 === 2) {
        const al = this.randNonZero(-3, 3);
        const be = this.randInt(-4, 4);
        const pv = (x) => x * x + al * x + be;
        const m1 = pv(l1);
        const m2 = pv(l2);
        const mn = Math.min(m1, m2);
        const mx = Math.max(m1, m2);
        const rest = this.poly([[al, 'A'], [be, 'I_2']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ');
        return this.makeExact(C, 2, 'Spectre d\'un polynôme de matrice',
          'Utiliser que $P(\\lambda)$ est valeur propre de $P(A)$',
          `Soit $A = ${this._cp_pm(M)}$, dont les valeurs propres sont $${l1}$ et $${l2}$. On pose $B = A^2 ${rest}$. Donner les valeurs propres $\\mu_1 \\le \\mu_2$ de $B$.`,
          `(${mn};${mx})`,
          'Si $AX = \\lambda X$, alors $P(A)X = P(\\lambda)X$ pour tout polynôme $P$.',
          `Pour $\\lambda = ${l1}$, on trouve $\\mu = ${m1}$.`,
          `$A$ a deux valeurs propres distinctes, elle est donc diagonalisable : dans une base de vecteurs propres, $B = P(A)$ est diagonale, de coefficients $P(\\lambda)$, avec $P(X) = ${this.polyX([1, al, be], 'X')}$. Ainsi $P(${l1}) = ${m1}$ et $P(${l2}) = ${m2}$, d'où $(\\mu_1 ; \\mu_2) = (${mn} ; ${mx})$.`,
          { instruction: 'Saisir le couple (mu1 ; mu2) dans l\'ordre croissant, par exemple (-1;5).' });
      }
      return this.makeExact(C, 2, 'Vecteur propre d\'une matrice 2×2',
        'Déterminer un sous-espace propre',
        `La matrice $A = ${this._cp_pm(M)}$ admet la valeur propre $${l1}$. Déterminer le réel $y$ tel que $\\begin{pmatrix} 1 \\\\ y \\end{pmatrix}$ soit un vecteur propre associé.`,
        this._cp_q(l1 - a, b),
        'Résous $(A - \\lambda I_2)X = 0$.',
        `La première ligne donne $${this.poly([[a, ''], [b, 'y']])} = ${l1}$.`,
        `$AX = \\lambda X$ avec $\\lambda = ${l1}$ et $X = \\begin{pmatrix} 1 \\\\ y \\end{pmatrix}$ : la première ligne donne $${this.poly([[a, ''], [b, 'y']])} = ${l1}$, d'où $y = ${this.frac(l1 - a, b)}$ ; ${c === 0 && d === l1 ? `la seconde ligne de $A - \\lambda I_2$ est nulle : elle n'impose aucune condition sur $y$ (le système est de rang $1$).` : `la seconde, $${this.poly([[c, ''], [d, 'y']])} = ${this.poly([[l1, 'y']])}$, est alors automatiquement vérifiée (le système est de rang $1$).`}`);
    }
    if (t === 3) {
      const n = this.randInt(3, 5);
      if (this.randInt(0, 1)) {
        const v = l1 ** n + l2 ** n;
        return this.makeExact(C, 3, 'Trace d\'une puissance de matrice',
          'Utiliser la diagonalisation pour calculer $A^n$',
          `Soit $A = ${this._cp_pm(M)}$. Calculer $\\operatorname{tr}(A^{${n}})$.`,
          String(v),
          '$A$ est semblable à une matrice diagonale, et la trace est un invariant de similitude.',
          `Commence par les valeurs propres de $A$ (trace $${tr}$, déterminant $${det}$).`,
          `Les valeurs propres de $A$ sont $${l1}$ et $${l2}$ ; $A = PDP^{-1}$ donne $A^{${n}} = PD^{${n}}P^{-1}$, donc $\\operatorname{tr}(A^{${n}}) = ${this.paren(l1)}^{${n}} + ${this.paren(l2)}^{${n}} = ${v}$.`);
      }
      const al = tr * tr - det; const be = -tr * det;
      return this.makeExact(C, 3, 'Polynôme annulateur et puissances',
        'Utiliser le théorème de Cayley-Hamilton',
        `Soit $A = ${this._cp_pm(M)}$. D'après le théorème de Cayley-Hamilton, on peut écrire $A^3 = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
        `(${al};${be})`,
        '$\\chi_A(A) = A^2 - \\operatorname{tr}(A)A + \\det(A)I_2 = 0$.',
        `Ici $A^2 = ${this.poly([[tr, 'A'], [-det, 'I_2']])}$ ; multiplie par $A$ puis remplace de nouveau $A^2$.`,
        `$A^2 = ${this.poly([[tr, 'A'], [-det, 'I_2']])}$, donc $A^3 = A \\cdot A^2 = ${this.poly([[tr, 'A^2'], [-det, 'A']])}$ ; en remplaçant $A^2$, on obtient $A^3 = ${this.poly([[al, 'A'], [be, 'I_2']])}$. D'où $\\alpha = ${al}$ et $\\beta = ${be}$.`,
        { instruction: 'Saisir le couple (alpha ; beta), par exemple (7;-6).' });
    }
    const v4 = this.randInt(0, 2);
    if (v4 === 1) {
      const lam1 = this.randInt(-3, 4);
      let mu1 = this.randInt(-3, 4);
      if (mu1 === lam1) mu1 = lam1 + 2;
      const x1 = this.randNonZero(-3, 3);
      const y1 = this.randNonZero(-3, 3);
      const delta = mu1 - lam1;
      return this.makeExact(C, 4, 'Paramètre et diagonalisabilité',
        'Déterminer un paramètre à l\'aide du critère de diagonalisabilité',
        `Soit $t \\in \\mathbb{R}$ et $A = \\begin{pmatrix} ${lam1} & ${x1} & ${y1} \\\\ 0 & ${mu1} & t \\\\ 0 & 0 & ${lam1} \\end{pmatrix}$. Déterminer l'unique valeur de $t$ pour laquelle $A$ est diagonalisable.`,
        this._cp_q(y1 * delta, x1),
        `$A$ est triangulaire : $${lam1}$ est valeur propre double et $${mu1}$ valeur propre simple. $A$ est donc diagonalisable si et seulement si $\\dim E_{${lam1}}(A) = 2$.`,
        `Écris $A - \\lambda I_3$ pour $\\lambda = ${lam1}$ et cherche $t$ pour que ses deux premières lignes soient proportionnelles.`,
        `Pour $\\lambda = ${lam1}$ : $A - \\lambda I_3 = \\begin{pmatrix} 0 & ${x1} & ${y1} \\\\ 0 & ${delta} & t \\\\ 0 & 0 & 0 \\end{pmatrix}$. Comme $\\dim E_{\\lambda}(A) = 3 - \\operatorname{rg}(A - \\lambda I_3)$, $A$ est diagonalisable si et seulement si ce rang vaut $1$, c'est-à-dire si les lignes $(${x1} ; ${y1})$ et $(${delta} ; t)$ sont proportionnelles : $${x1 === 1 ? '' : x1 === -1 ? '-' : x1}t = ${this.paren(y1)} \\times ${this.paren(delta)}$. D'où $t = ${this.frac(y1 * delta, x1)}$.`);
    }
    if (v4 === 2) {
      const lam2 = this.randInt(-3, 4);
      const mu2 = this.randChoice([lam2, this.randInt(-3, 4), this.randInt(-3, 4)]);
      const s2 = this.randChoice([0, this.randNonZero(-3, 3), this.randNonZero(-3, 3)]);
      const sep = mu2 !== lam2;
      const deg = (s2 !== 0 ? 2 : 1) + (sep ? 1 : 0);
      const fx = (v) => (v === 0 ? 'X' : v > 0 ? `(X - ${v})` : `(X + ${-v})`);
      const piB = s2 !== 0 ? `${fx(lam2)}^2` : fx(lam2);
      const piA = piB + (sep ? ` ${fx(mu2)}` : '');
      const Bt = `\\begin{pmatrix} ${lam2} & ${s2} \\\\ 0 & ${lam2} \\end{pmatrix}`;
      return this.makeExact(C, 4, 'Degré du polynôme minimal',
        'Déterminer un polynôme minimal à l\'aide d\'une décomposition par blocs',
        `Soit $A = \\begin{pmatrix} ${lam2} & ${s2} & 0 \\\\ 0 & ${lam2} & 0 \\\\ 0 & 0 & ${mu2} \\end{pmatrix}$. Quel est le degré du polynôme minimal $\\pi_A$ de $A$ ?`,
        String(deg),
        'Les racines de $\\pi_A$ sont exactement les valeurs propres de $A$ ; $A$ étant diagonale par blocs, $\\pi_A$ est le ppcm des polynômes minimaux de ses blocs.',
        `Étudie le bloc $B = ${Bt}$ : compare $B - \\lambda I_2$ à la matrice nulle pour $\\lambda = ${lam2}$.`,
        `Le bloc $B = ${Bt}$ a pour polynôme minimal $${piB}$ ${s2 !== 0 ? `: $B - \\lambda I_2$ (avec $\\lambda = ${lam2}$) est non nulle et de carré nul` : `: $B$ est une matrice scalaire`}. Le bloc $(${mu2})$ a pour polynôme minimal $${fx(mu2)}$. Le polynôme $\\pi_A$ est le ppcm de ces deux polynômes : $\\pi_A = ${piA}$, de degré $${deg}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const lam = this.randInt(-3, 4);
    let mu = this.randInt(-3, 4);
    if (mu === lam) mu = lam + 2;
    const x = this.randChoice([0, 0, this.randNonZero(-3, 3)]);
    const y = this.randInt(-3, 3);
    const z = this.randInt(-3, 3);
    const rank = 1 + (x !== 0 ? 1 : 0);
    const dim = 3 - rank;
    const ml = lam === 0 ? 'A' : `A ${lam > 0 ? '-' : '+'} ${Math.abs(lam) === 1 ? '' : Math.abs(lam)}I_3`;
    const Mt = `\\begin{pmatrix} ${lam} & ${x} & ${y} \\\\ 0 & ${lam} & ${z} \\\\ 0 & 0 & ${mu} \\end{pmatrix}`;
    return this.makeExact(C, 4, 'Dimension d\'un sous-espace propre',
      'Utiliser le théorème du rang pour étudier la diagonalisabilité',
      `Soit $A = ${Mt}$. Quelle est la dimension du sous-espace propre $E_{${lam}}(A) = \\operatorname{Ker}(${ml})$ ?`,
      String(dim),
      'Théorème du rang : $\\dim \\operatorname{Ker}(A - \\lambda I_3) = 3 - \\operatorname{rg}(A - \\lambda I_3)$.',
      `$${lam}$ est valeur propre double ; calcule le rang de $${ml}$.`,
      `$${ml} = \\begin{pmatrix} 0 & ${x} & ${y} \\\\ 0 & 0 & ${z} \\\\ 0 & 0 & ${mu - lam} \\end{pmatrix}$ est de rang $${rank}$ (la troisième colonne est non nulle${x !== 0 ? ' et la deuxième, de première composante non nulle, ne lui est pas proportionnelle' : ' et les deux premières colonnes sont nulles'}). Donc $\\dim E_{${lam}}(A) = 3 - ${rank} = ${dim}$. ${dim === 2 ? `Comme la multiplicité de $${lam}$ vaut $2$, $A$ est diagonalisable.` : `La multiplicité de $${lam}$ vaut $2 > 1$ : $A$ n'est pas diagonalisable.`}`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-02"] = "263852";
