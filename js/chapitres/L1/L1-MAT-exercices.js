// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_MAT(tier) {
    if (tier === 1) {
      const variant = this.randChoice(['inv_2x2_det_varie', 'inv_2x2_det_varie', 'inv_3x3_diag', 'inv_3x3_triang', 'det_2x2', 'param_lambda', 'triang_3x3']);
      if (variant === 'inv_2x2_det_varie') {
        let a; let b; let c; let d; let det;
        do {
          a = this.randNonZero(-4, 5); b = this.randNonZero(-4, 5); c = this.randNonZero(-4, 5); d = this.randNonZero(-4, 5);
          det = a * d - b * c;
        } while (det === 0 || Math.abs(det) > 8 || (a === 0 && d === 0));
        const M = (p, q, r, t) => `\\begin{pmatrix} ${p} & ${q} \\\\ ${r} & ${t} \\end{pmatrix}`;
        const pre = (k) => (k === 1 ? '' : k === -1 ? '-' : this.frac(1, k) + ' ');
        const correctStr = `$A^{-1} = ${pre(det)}${M(d, -b, -c, a)}$`;
        const distractors = [
          `$A^{-1} = ${M(d, -b, -c, a)}$`,
          `$A^{-1} = ${pre(det)}${M(a, -b, -c, d)}$`,
          `$A^{-1} = ${pre(det)}${M(d, b, c, a)}$`,
          `$A^{-1} = ${pre(-det)}${M(d, -b, -c, a)}$`,
          `$A^{-1} = ${pre(det)}${M(-d, b, c, -a)}$`
        ];
        return this._L1x(this.makeMcq(
          'L1-MAT', 1, "Calcul de l'inverse d'une matrice 2x2",
          "Calculer l'inverse par la formule explicite $A^{-1} = \\frac{1}{\\det(A)} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$",
          `Calculer l'inverse de la matrice $A = ${M(a, b, c, d)}$.`,
          correctStr,
          distractors,
          "Formule générale 2x2 : $A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.",
          `Calcule d'abord le déterminant : $\\det(A) = ${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)} = ${det}$.`,
          `On a $\\det(A) = ${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)} = ${det} \\neq 0$. Par la formule d'inversion des matrices $2 \\times 2$, $A^{-1} = ${pre(det)}${M(d, -b, -c, a)}$.`
        ), this._L1tup([[d, det], [-b, det], [-c, det], [a, det]]), 'Saisir les coefficients (a ; b ; c ; d) de $A^{-1} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, par exemple (1/2;-1;0;3/4).');
      } else if (variant === 'inv_3x3_diag') {
        const d1 = this.randChoice([2, 3, 4, -2]);
        const d2 = this.randChoice([2, 3, 5, -1]);
        const d3 = this.randChoice([3, 4, 2, -3]);
        const s1 = d1 < 0 ? `-\\frac{1}{${Math.abs(d1)}}` : `\\frac{1}{${d1}}`;
        const s2 = d2 === -1 ? `-1` : (d2 < 0 ? `-\\frac{1}{${Math.abs(d2)}}` : `\\frac{1}{${d2}}`);
        const s3 = d3 < 0 ? `-\\frac{1}{${Math.abs(d3)}}` : `\\frac{1}{${d3}}`;
        const correctStr = `$D^{-1} = \\begin{pmatrix} ${s1} & 0 & 0 \\\\ 0 & ${s2} & 0 \\\\ 0 & 0 & ${s3} \\end{pmatrix}$`;
        const distractors = [
          `$D^{-1} = \\begin{pmatrix} ${-d1} & 0 & 0 \\\\ 0 & ${-d2} & 0 \\\\ 0 & 0 & ${-d3} \\end{pmatrix}$`,
          `$D^{-1} = ${this.frac(1, d1 * d2 * d3)} \\begin{pmatrix} ${d1} & 0 & 0 \\\\ 0 & ${d2} & 0 \\\\ 0 & 0 & ${d3} \\end{pmatrix}$`,
          `$D^{-1} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$`,
          `$D^{-1} = \\begin{pmatrix} 0 & 0 & ${s1} \\\\ 0 & ${s2} & 0 \\\\ ${s3} & 0 & 0 \\end{pmatrix}$`
        ];
        return this._L1x(this.makeMcq(
          'L1-MAT', 1, "Inverse d'une matrice diagonale 3x3",
          "Inverser une matrice diagonale en prenant l'inverse de chaque pivot diagonal",
          `Déterminer l'inverse de la matrice diagonale $D = \\begin{pmatrix} ${d1} & 0 & 0 \\\\ 0 & ${d2} & 0 \\\\ 0 & 0 & ${d3} \\end{pmatrix}$.`,
          correctStr,
          distractors,
          "Pour une matrice diagonale inversible, l'inverse est la matrice diagonale des inverses des coefficients.",
          "Chaque terme diagonal $d_i$ donne $1/d_i$ dans la matrice inverse.",
          `Une matrice diagonale est inversible ssi aucun élément diagonal n'est nul. Son inverse est obtenue en remplaçant chaque coefficient diagonal $d_{ii}$ par $\\frac{1}{d_{ii}}$. D'où $D^{-1} = \\begin{pmatrix} ${s1} & 0 & 0 \\\\ 0 & ${s2} & 0 \\\\ 0 & 0 & ${s3} \\end{pmatrix}$.`
        ), this._L1tup([[1, d1], [1, d2], [1, d3]]), 'Saisir les coefficients diagonaux (a ; b ; c) de $D^{-1}$, de haut en bas, par exemple (1/2;-1;1/3).');
      } else if (variant === 'inv_3x3_triang') {
        const a = this.randChoice([1, 2, 3]);
        const b = this.randChoice([1, 2, -1]);
        const prod = a * b;
        const correctStr = `$T^{-1} = \\begin{pmatrix} 1 & ${-a} & ${prod} \\\\ 0 & 1 & ${-b} \\\\ 0 & 0 & 1 \\end{pmatrix}$`;
        const distractors = [
          `$T^{-1} = \\begin{pmatrix} 1 & ${-a} & 0 \\\\ 0 & 1 & ${-b} \\\\ 0 & 0 & 1 \\end{pmatrix}$`,
          `$T^{-1} = \\begin{pmatrix} 1 & ${a} & ${-prod} \\\\ 0 & 1 & ${b} \\\\ 0 & 0 & 1 \\end{pmatrix}$`,
          `$T^{-1} = \\begin{pmatrix} 1 & ${-b} & ${prod} \\\\ 0 & 1 & ${-a} \\\\ 0 & 0 & 1 \\end{pmatrix}$`,
          `$T^{-1} = \\begin{pmatrix} -1 & ${-a} & ${prod} \\\\ 0 & -1 & ${-b} \\\\ 0 & 0 & -1 \\end{pmatrix}$`
        ];
        return this._L1x(this.makeMcq(
          'L1-MAT', 1, "Inverse d'une matrice triangulaire unipotente 3x3",
          "Calculer l'inverse par élimination de Gauss-Jordan $(T \\mid I_3)$",
          `Calculer l'inverse de la matrice triangulaire $T = \\begin{pmatrix} 1 & ${a} & 0 \\\\ 0 & 1 & ${b} \\\\ 0 & 0 & 1 \\end{pmatrix}$.`,
          correctStr,
          distractors,
          "Applique les opérations élémentaires sur les lignes : $L_2 \\leftarrow L_2 - b L_3$ puis $L_1 \\leftarrow L_1 - a L_2$.",
          "Attention au terme en position (1,3) qui résulte de l'élimination : $-a(-b) = ab$.",
          `Par l'algorithme de Gauss-Jordan sur $(T \\mid I_3)$ : $L_2 \\leftarrow ${this.poly([[1, 'L_2'], [-b, 'L_3']])}$ donne en position $(2,3)$ de l'inverse $${-b}$. Puis $L_1 \\leftarrow ${this.poly([[1, 'L_1'], [-a, 'L_2']])}$ produit le coefficient $(${-a}) \\times ${this.paren(-b)} = ${prod}$ en position $(1, 3)$. D'où $T^{-1} = \\begin{pmatrix} 1 & ${-a} & ${prod} \\\\ 0 & 1 & ${-b} \\\\ 0 & 0 & 1 \\end{pmatrix}$.`
        ), this._L1tup([-a, prod, -b]), 'Saisir les coefficients (a ; b ; c) de $T^{-1}$ situés au-dessus de la diagonale, aux positions (1, 2), (1, 3) et (2, 3), par exemple (-2;4;-1).');
      } else if (variant === 'det_2x2') {
        const wantInvertible = this.randChoice([true, false]);
        let a, b, c, d, det;
        if (wantInvertible) {
          a = this.randInt(1, 5);
          b = this.randInt(1, 4);
          c = this.randInt(1, 4);
          d = this.randInt(1, 6);
          while (a * d - b * c === 0) {
            d = this.randInt(1, 6);
          }
          det = a * d - b * c;
        } else {
          const k = this.randChoice([2, 3, -1, -2]);
          const base1 = this.randInt(1, 4);
          const base2 = this.randInt(1, 4);
          if (this.randChoice([true, false])) {
            a = base1; b = base2; c = k * base1; d = k * base2;
          } else {
            a = base1; c = base2; b = k * base1; d = k * base2;
          }
          det = 0;
        }
        const isInv = (det !== 0);
        const correctStr = `$\\det(A) = ${det}$, ${isInv ? 'inversible' : 'non inversible'}`;
        const distractors = [];
        if (isInv) {
          distractors.push(`$\\det(A) = ${det}$, non inversible`);
          const detPlus = a * d + b * c;
          distractors.push(`$\\det(A) = ${detPlus}$, inversible`);
          distractors.push(`$\\det(A) = ${-det}$, inversible`);
          distractors.push(`$\\det(A) = 0$, non inversible`);
          distractors.push(`$\\det(A) = ${a * d}$, inversible`);
        } else {
          distractors.push(`$\\det(A) = 0$, inversible`);
          const detPlus = Math.abs(a * d) + Math.abs(b * c);
          distractors.push(`$\\det(A) = ${detPlus}$, inversible`);
          const prodDiag = Math.abs(a * d) || 4;
          distractors.push(`$\\det(A) = ${prodDiag}$, inversible`);
          distractors.push(`$\\det(A) = ${prodDiag}$, non inversible`);
          distractors.push(`$\\det(A) = ${prodDiag + 2}$, inversible`);
        }
        const justification = isInv
          ? `$\\det(A) = (${a})(${d}) - (${b})(${c}) = ${a * d} ${b * c >= 0 ? '- ' + b * c : '+ ' + (-b * c)} = ${det}$. Comme $\\det(A) \\neq 0$, la matrice est inversible.`
          : `$\\det(A) = (${a})(${d}) - (${b})(${c}) = ${a * d} ${b * c >= 0 ? '- ' + b * c : '+ ' + (-b * c)} = 0$. Comme son déterminant est nul (les lignes ou colonnes sont liées), la matrice n'est pas inversible.`;
        return this._L1x(this.makeMcq(
          'L1-MAT', 1, "Déterminant 2x2 et condition d'inversibilité",
          "Calculer le déterminant d'une matrice 2x2 et tester son inversibilité",
          `Calculer le déterminant de la matrice $A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$. $A$ est-elle inversible ?`,
          correctStr,
          distractors,
          "Formule du déterminant 2x2 : $\\det = ad - bc$.",
          "Une matrice carrée est inversible si et seulement si son déterminant est non nul.",
          justification
        ), String(det), 'Saisir la valeur de det(A).');
      } else if (variant === 'param_lambda') {
        const dVal = this.randChoice([2, 3, 4]);
        const l0 = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
        const bVal = l0 * dVal;
        return this.makeMcq(
          'L1-MAT', 1, "Paramètre d'inversibilité d'une matrice 2x2",
          "Trouver les valeurs d'un paramètre annulant le déterminant",
          `Pour quelle valeur du réel $\\lambda$ la matrice $A = \\begin{pmatrix} \\lambda & ${bVal} \\\\ 1 & ${dVal} \\end{pmatrix}$ n'est-elle PAS inversible ?`,
          `$\\lambda = ${l0}$`,
          [
            `$\\lambda = ${-l0}$`,
            "$\\lambda = 0$",
            `$\\lambda = ${l0 + 2}$`,
            `$\\lambda = ${l0 - 1}$`
          ],
          "Une matrice est non inversible si et seulement si son déterminant est nul : $\\det(A) = 0$.",
          `$\\det(A) = \\lambda \\times (${dVal}) - (${bVal}) \\times 1 = ${this.poly([[dVal, '\\lambda'], [-bVal, '']])} = 0$.`,
          `On calcule le déterminant : $\\det(A) = ${dVal}\\lambda - ${this.paren(bVal)}${bVal < 0 ? ` = ${this.poly([[dVal, '\\lambda'], [-bVal, '']])}` : ''}$. La matrice est non inversible ssi $\\det(A) = 0 \\iff ${dVal}\\lambda = ${bVal} \\iff \\lambda = ${l0}$.`
        );
      } else {
        const isNullPivot = this.randChoice([true, false]);
        const d1 = this.randInt(1, 4);
        const d2 = isNullPivot ? 0 : this.randInt(1, 3);
        const d3 = this.randInt(1, 4);
        const det3 = d1 * d2 * d3;
        const isInv3 = det3 !== 0;
        const b12 = this.randInt(-3, 3);
        const b13 = this.randInt(-3, 3);
        const b23 = this.randInt(-3, 3);
        const correctStr = `$\\det(T) = ${det3}$, ${isInv3 ? 'inversible' : 'non inversible'}`;
        const distractors = [
          `$\\det(T) = ${det3}$, ${isInv3 ? 'non inversible' : 'inversible'}`,
          `$\\det(T) = ${det3 === 0 ? 12 : 0}$, ${det3 === 0 ? 'inversible' : 'non inversible'}`,
          `$\\det(T) = ${d1 + d2 + d3 + 2}$, ${d1 + d2 + d3 + 2 !== 0 ? 'inversible' : 'non inversible'}`,
          `$\\det(T) = ${d1 * d3 + (d2 || 1)}$, inversible`,
          `$\\det(T) = ${(d1 || 1) * (d2 || 2)}$, ${isInv3 ? 'inversible' : 'non inversible'}`
        ];
        return this._L1x(this.makeMcq(
          'L1-MAT', 1, "Déterminant d'une matrice triangulaire 3x3",
          "Calculer le déterminant d'une matrice triangulaire comme produit des pivots",
          `Calculer le déterminant de la matrice triangulaire supérieure $T = \\begin{pmatrix} ${d1} & ${b12} & ${b13} \\\\ 0 & ${d2} & ${b23} \\\\ 0 & 0 & ${d3} \\end{pmatrix}$. $T$ est-elle inversible ?`,
          correctStr,
          distractors,
          "Le déterminant d'une matrice triangulaire est le produit de ses éléments diagonaux.",
          "$\\det(T) = d_1 \\times d_2 \\times d_3$.",
          `Pour une matrice triangulaire, le déterminant est le produit des termes diagonaux : $\\det(T) = (${d1}) \\times (${d2}) \\times (${d3}) = ${det3}$. Comme le déterminant est ${isInv3 ? 'non nul, la matrice est inversible' : 'nul, la matrice n\'est pas inversible'}.`
        ), String(det3), 'Saisir la valeur de det(T).');
      }
    } else if (tier === 2) {
      if (Math.random() < 0.25) return this._L1MAT_system(2);
      const p2Variant = this.randChoice(['prod_2x2_sens', 'prod_3x3', 'prod_non_carre_calcul', 'prod_non_carre_taille', 'prod_mat_vect']);
      if (p2Variant === 'prod_2x2_sens') {
        const a1 = this.randChoice([1, 2]);
        const b1 = this.randChoice([2, 3]);
        const c1 = this.randChoice([0, 1]);
        const d1 = this.randChoice([1, 2]);
        const a2 = this.randChoice([2, 1]);
        const b2 = this.randChoice([0, 1]);
        const c2 = this.randChoice([1, 3]);
        const d2 = this.randChoice([2, 1]);
        const ab11 = a1 * a2 + b1 * c2;
        const ab12 = a1 * b2 + b1 * d2;
        const ab21 = c1 * a2 + d1 * c2;
        const ab22 = c1 * b2 + d1 * d2;
        const ba11 = a2 * a1 + b2 * c1;
        const ba12 = a2 * b1 + b2 * d1;
        const ba21 = c2 * a1 + d2 * c1;
        const ba22 = c2 * b1 + d2 * d1;
        const askBA = this.randChoice([true, false]);
        const targetName = askBA ? "BA" : "AB";
        const otherName = askBA ? "AB" : "BA";
        const ansR11 = askBA ? ba11 : ab11;
        const ansR12 = askBA ? ba12 : ab12;
        const ansR21 = askBA ? ba21 : ab21;
        const ansR22 = askBA ? ba22 : ab22;
        const wrongR11 = askBA ? ab11 : ba11;
        const wrongR12 = askBA ? ab12 : ba12;
        const wrongR21 = askBA ? ab21 : ba21;
        const wrongR22 = askBA ? ab22 : ba22;
        return this._L1x(this.makeMcq(
          'L1-MAT', 2, `Multiplication matricielle non commutative ($${targetName}$)`,
          "Calculer un produit matriciel dans un ordre précis et constater la non-commutativité",
          `Soient $A = \\begin{pmatrix} ${a1} & ${b1} \\\\ ${c1} & ${d1} \\end{pmatrix}$ et $B = \\begin{pmatrix} ${a2} & ${b2} \\\\ ${c2} & ${d2} \\end{pmatrix}$. Calculer le produit $${targetName}$ (attention à l'ordre des facteurs !) :`,
          `$${targetName} = \\begin{pmatrix} ${ansR11} & ${ansR12} \\\\ ${ansR21} & ${ansR22} \\end{pmatrix}$`,
          [
            `$${targetName} = \\begin{pmatrix} ${wrongR11} & ${wrongR12} \\\\ ${wrongR21} & ${wrongR22} \\end{pmatrix}$`,
            `$${targetName} = \\begin{pmatrix} ${a1*a2} & ${b1*b2} \\\\ ${c1*c2} & ${d1*d2} \\end{pmatrix}$`,
            `$${targetName} = \\begin{pmatrix} ${ansR12} & ${ansR11} \\\\ ${ansR22} & ${ansR21} \\end{pmatrix}$`
          ],
          `Attention à l'ordre des facteurs : pour $${targetName}$, la matrice ${askBA ? 'B' : 'A'} est à gauche et ${askBA ? 'A' : 'B'} est à droite.`,
          "Règle ligne par colonne : chaque coefficient est le produit scalaire d'une ligne de la matrice de gauche par une colonne de la matrice de droite.",
          `En calculant ligne par colonne pour $${targetName}$ : on trouve $\\begin{pmatrix} ${ansR11} & ${ansR12} \\\\ ${ansR21} & ${ansR22} \\end{pmatrix}$. Note bien que $${otherName} = \\begin{pmatrix} ${wrongR11} & ${wrongR12} \\\\ ${wrongR21} & ${wrongR22} \\end{pmatrix} \\neq ${targetName}$, illustrant la non-commutativité du produit matriciel.`
        ), this._L1tup([ansR11, ansR12, ansR21, ansR22]), `Saisir les coefficients (a ; b ; c ; d) de $${targetName} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, par exemple (3;-1;0;7).`);
      } else if (p2Variant === 'prod_3x3' || p2Variant === 'prod_non_carre_calcul') {
        const sq = p2Variant === 'prod_3x3';
        const n = sq ? 3 : 2; const m = 3; const pc = sq ? 3 : 2;
        const rnd = () => this.randNonZero(-2, 3);
        const A = Array.from({ length: n }, () => Array.from({ length: m }, rnd));
        const B = Array.from({ length: m }, () => Array.from({ length: pc }, rnd));
        const mul = (X, Y) => X.map((r) => Y[0].map((_, j) => r.reduce((acc, x, k) => acc + x * Y[k][j], 0)));
        const tex = (X) => `\\begin{pmatrix} ${X.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
        const C = mul(A, B);
        const T = (X) => X[0].map((_, j) => X.map((r) => r[j]));
        const wrong1 = A.map((r, i) => r.slice(0, pc).map((x, j) => x * B[Math.min(i, m - 1)][j]));
        const wrong2 = sq ? mul(B, A) : T(C);
        const wrong3 = C.map((r) => r.map((x, j) => (j === 0 ? x + 1 : x)));
        const wrong4 = C.map((r, i) => r.map((x) => (i === n - 1 ? -x : x)));
        const term = (i, j) => A[i].map((x, k) => `${this.paren(x)} \\times ${this.paren(B[k][j])}`).join(' + ');
        return this._L1x(this.makeMcq(
          'L1-MAT', 2, sq ? "Produit de matrices carrées 3x3" : "Produit de matrices rectangulaires non carrées",
          sq ? "Calculer le produit de deux matrices carrées d'ordre 3" : "Calculer le produit d'une matrice 2x3 par une matrice 3x2",
          `Calculer le produit matriciel $AB$ où $A = ${tex(A)}${sq ? '' : ' \\in \\mathcal{M}_{2,3}(\\mathbb{R})'}$ et $B = ${tex(B)}${sq ? '' : ' \\in \\mathcal{M}_{3,2}(\\mathbb{R})'}$.`,
          `$AB = ${tex(C)}$`,
          [`$AB = ${tex(wrong2)}$`, `$AB = ${tex(wrong1)}$`, `$AB = ${tex(wrong3)}$`, `$AB = ${tex(wrong4)}$`],
          sq ? "Applique la règle ligne par colonne : $c_{ij} = \\sum_{k=1}^3 a_{ik} b_{kj}$." : "Une matrice de taille $(2 \\times 3)$ multipliée par une matrice de taille $(3 \\times 2)$ donne une matrice $(2 \\times 2)$.",
          `Ligne 1 de $A$ par colonne 2 de $B$ : $${term(0, 1)} = ${C[0][1]}$.`,
          `Chaque coefficient est un produit ligne par colonne, par exemple $c_{11} = ${term(0, 0)} = ${C[0][0]}$ et $c_{${n}${pc}} = ${term(n - 1, pc - 1)} = ${C[n - 1][pc - 1]}$. D'où $AB = ${tex(C)}$.`
        ), sq ? this._L1tup(C[1]) : this._L1tup([...C[0], ...C[1]]), sq ? 'Saisir les trois coefficients (a ; b ; c) de la deuxième ligne de $AB$, par exemple (3;-1;0).' : 'Saisir les coefficients (a ; b ; c ; d) de $AB = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, par exemple (3;-1;0;7).');
      } else if (p2Variant === 'prod_non_carre_taille') {
        return this.makeMcq(
          'L1-MAT', 2, "Compatibilité et format des produits matriciels",
          "Déterminer si un produit matriciel est défini et sa taille résultante",
          "Soient deux matrices $A \\in \\mathcal{M}_{3,4}(\\mathbb{R})$ et $B \\in \\mathcal{M}_{4,2}(\\mathbb{R})$. Quel produit est bien défini et quelle est sa taille ?",
          "$AB$ est défini et appartient à $\\mathcal{M}_{3,2}(\\mathbb{R})$ ; $BA$ n'est pas défini",
          [
            "Les deux produits $AB$ et $BA$ sont bien définis et sont carrés",
            "$BA$ est défini et appartient à $\\mathcal{M}_{4,4}(\\mathbb{R})$ ; $AB$ n'est pas défini",
            "$AB$ est défini et appartient à $\\mathcal{M}_{4,3}(\\mathbb{R})$"
          ],
          "Pour que le produit $MN$ soit défini, le nombre de colonnes de $M$ doit être égal au nombre de lignes de $N$.",
          "Si $M \\in \\mathcal{M}_{n,p}$ et $N \\in \\mathcal{M}_{p,q}$, alors $MN \\in \\mathcal{M}_{n,q}$.",
          "Pour $AB$, $A$ a 4 colonnes et $B$ a 4 lignes : le produit est bien défini et sa taille est $(3 \\times 2)$. Pour $BA$, $B$ a 2 colonnes et $A$ a 3 lignes : $2 \\neq 3$, donc $BA$ n'est pas défini."
        );
      } else {
        const a = this.randNonZero(-3, 4);
        const b = this.randNonZero(-3, 4);
        const c = this.randNonZero(-3, 4);
        const d = this.randNonZero(-3, 4);
        const e = this.randNonZero(-3, 4);
        const f = this.randNonZero(-3, 4);
        const x = this.randNonZero(-3, 3);
        const y = this.randNonZero(-3, 3);
        const r1 = a * x + b * y;
        const r2 = c * x + d * y;
        const r3 = e * x + f * y;
        return this._L1x(this.makeMcq(
          'L1-MAT', 2, "Produit matrice-vecteur (format rectangulaire)",
          "Multiplier une matrice $3 \\times 2$ par un vecteur colonne $2 \\times 1$",
          `Calculer le vecteur $AX$ où $A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\\\ ${e} & ${f} \\end{pmatrix}$ et $X = \\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}$ :`,
          `$AX = \\begin{pmatrix} ${r1} \\\\ ${r2} \\\\ ${r3} \\end{pmatrix}$`,
          [
            `$AX = \\begin{pmatrix} ${r1 + 2} \\\\ ${r2} \\\\ ${r3 - 1} \\end{pmatrix}$`,
            `$AX = \\begin{pmatrix} ${r2} \\\\ ${r1} \\\\ ${r3} \\end{pmatrix}$`,
            `$AX = \\begin{pmatrix} ${a * y + b * x} \\\\ ${c * y + d * x} \\\\ ${e * y + f * x} \\end{pmatrix}$`,
            `$AX = \\begin{pmatrix} ${-r1} \\\\ ${r2} \\\\ ${r3} \\end{pmatrix}$`,
            `$AX = \\begin{pmatrix} ${r1} \\\\ ${r2} \\\\ ${r3 + 1} \\end{pmatrix}$`,
            `$AX = \\begin{pmatrix} ${a*x} & ${b*y} \\\\ ${c*x} & ${d*y} \\end{pmatrix}$`
          ],
          "Chaque ligne de $A$ est multipliée par le vecteur colonne $X$.",
          `$(3 \\times 2) \\times (2 \\times 1) = (3 \\times 1)$.`,
          `On effectue le produit ligne par colonne : ligne 1 : $${this.paren(a)} \\times ${this.paren(x)} + ${this.paren(b)} \\times ${this.paren(y)} = ${r1}$, ligne 2 : $${this.paren(c)} \\times ${this.paren(x)} + ${this.paren(d)} \\times ${this.paren(y)} = ${r2}$, ligne 3 : $${this.paren(e)} \\times ${this.paren(x)} + ${this.paren(f)} \\times ${this.paren(y)} = ${r3}$. D'où $AX = \\begin{pmatrix} ${r1} \\\\ ${r2} \\\\ ${r3} \\end{pmatrix}$.`
        ), this._L1tup([r1, r2, r3]), 'Saisir les coordonnées (a ; b ; c) du vecteur colonne $AX$, de haut en bas, par exemple (3;-1;0).');
      }
    } else if (tier === 3) {
      const p3Variant = this.randChoice(['systeme_3x3_echelonne', 'systeme_3x3_echelonne', 'puissance_nilpotente', 'puissance_diagonale', 'transposition_symetrie', 'trace_commutateur', 'rang_echelonnee']);
      if (p3Variant === 'rang_echelonnee') return this._L1MAT_rank();
      if (p3Variant === 'systeme_3x3_echelonne') return this._L1MAT_system(3);
      if (p3Variant === 'legacy_echelonne') {
        const z = this.randChoice([2, 3, -1]);
        const y = this.randChoice([1, 2, -2]);
        const x = this.randChoice([1, 3, 2]);
        const eq3 = 2 * z;
        const eq2 = y + 2 * z;
        const eq1 = x + 2 * y - z;
        return this.makeMcq(
          'L1-MAT', 3, "Résolution d'un système échelonné (Substitution remontante)",
          "Résoudre un système linéaire triangulaire par remontée des pivots",
          `Résoudre le système linéaire échelonné suivant dans $\\mathbb{R}^3$ :\n$$\\begin{cases} x + 2y - z = ${eq1} \\\\ y + 2z = ${eq2} \\\\ 2z = ${eq3} \\end{cases}$$`,
          `$(x, y, z) = (${x}, ${y}, ${z})$`,
          [
            `$(x, y, z) = (${y}, ${x}, ${z})$`,
            `$(x, y, z) = (${x + 1}, ${y}, ${z - 1})$`,
            `$(x, y, z) = (${x}, ${-y}, ${z})$`
          ],
          "Résous d'abord la dernière équation pour trouver $z$, puis remonte vers $y$ puis $x$.",
          `$2z = ${eq3} \\implies z = ${z}$. Puis $y + 2(${z}) = ${eq2} \\implies y = ${y}$.`,
          `1. Dernière ligne : $2z = ${eq3} \\implies z = ${z}$.\n2. Deuxième ligne : $y + 2(${z}) = ${eq2} \\implies y = ${eq2} ${2 * z >= 0 ? '- ' + 2 * z : '+ ' + (-2 * z)} = ${y}$.\n3. Première ligne : $x + 2 \\times ${this.paren(y)} - ${this.paren(z)} = ${eq1} \\implies x = ${this.poly([[eq1, ''], [-2 * y, ''], [z, '']])} = ${x}$. Conclusion : $(x, y, z) = (${x}, ${y}, ${z})$.`
        );
      } else if (p3Variant === 'puissance_nilpotente') {
        const a = this.randChoice([2, 3, 4, 5, -1, -2, -3]);
        const n = this.randChoice([10, 12, 15, 20, 25, 50, 100]);
        const up = this.randInt(0, 1) === 1;
        const M = (x, y, z, w) => `\\begin{pmatrix} ${x} & ${y} \\\\ ${z} & ${w} \\end{pmatrix}`;
        const P = (v) => (up ? M(1, v, 0, 1) : M(1, 0, v, 1));
        return this._L1x(this.makeMcq(
          'L1-MAT', 3, "Puissance n-ième d'une matrice triangulaire unipotente",
          "Calculer $A^n$ par décomposition $A = I_2 + N$ avec matrice nilpotente",
          `Soit $A = ${P(a)}$. Calculer $A^{${n}}$.`,
          `$A^{${n}} = ${P(n * a)}$`,
          [`$A^{${n}} = ${M(n, up ? n * a : 0, up ? 0 : n * a, n)}$`, `$A^{${n}} = ${P(a)}$`, `$A^{${n}} = ${P((n - 1) * a)}$`, `$A^{${n}} = ${P(n + a)}$`],
          `Décompose $A = I_2 + N$ où $N = ${P(a).replace(/\\begin\{pmatrix\} 1/, '\\begin{pmatrix} 0').replace(/1 \\end/, '0 \\end')}$, et calcule $N^2$.`,
          "Comme $I_2$ et $N$ commutent et $N^2 = 0$, la formule du binôme se réduit à $A^n = I_2 + nN$.",
          `On écrit $A = I_2 + N$ avec $N^2 = 0$. Comme $I_2 N = N I_2$, la formule du binôme donne $A^n = I_2 + nN$ pour tout $n \\ge 1$ (les termes en $N^k$, $k \\ge 2$, sont nuls). Pour $n = ${n}$ : $A^{${n}} = I_2 + ${n}N = ${P(n * a)}$.`
        ), this._L1tup(up ? [1, n * a, 0, 1] : [1, 0, n * a, 1]), `Saisir les coefficients (a ; b ; c ; d) de $A^{${n}} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, par exemple (1;-30;0;1).`);
      } else if (p3Variant === 'puissance_diagonale') {
        const a = this.randChoice([2, 3]);
        const b = this.randChoice([4, 5]);
        return this.makeMcq(
          'L1-MAT', 3, "Puissance n-ième d'une matrice diagonale",
          "Élever une matrice diagonale à la puissance n",
          `Pour la matrice diagonale $D = \\begin{pmatrix} ${a} & 0 \\\\ 0 & ${b} \\end{pmatrix}$, quelle est l'expression de $D^n$ pour tout $n \\in \\mathbb{N}^*$ ?`,
          `$D^n = \\begin{pmatrix} ${a}^n & 0 \\\\ 0 & ${b}^n \\end{pmatrix}$`,
          [
            `$D^n = \\begin{pmatrix} ${a}n & 0 \\\\ 0 & ${b}n \\end{pmatrix}$`,
            `$D^n = (${a*b})^n \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$`,
            `$D^n = \\begin{pmatrix} ${a}^n & n \\\\ 0 & ${b}^n \\end{pmatrix}$`
          ],
          "Le produit de matrices diagonales s'effectue terme à terme sur la diagonale.",
          "Par récurrence immédiate, chaque terme diagonal est élevé à la puissance $n$.",
          `Pour toute matrice diagonale, le produit matriciel conserve la structure diagonale : $D^n = \\begin{pmatrix} ${a}^n & 0 \\\\ 0 & ${b}^n \\end{pmatrix}$.`
        );
      } else if (p3Variant === 'transposition_symetrie') {
        return this.makeMcq(
          'L1-MAT', 3, "Propriétés de la transposition et matrices symétriques",
          "Reconnaître qu'une matrice de la forme ${}^t A A$ est toujours symétrique",
          "Pour toute matrice rectangulaire $A \\in \\mathcal{M}_{n,p}(\\mathbb{R})$, quelle affirmation est TOUJOURS vraie ?",
          "La matrice ${}^t A A$ est carrée d'ordre $p$ et symétrique",
          [
            "La matrice $A \\, {}^t A$ est égale à ${}^t A A$",
            "La matrice ${}^t A A$ est antisymétrique",
            "La transposée vérifie ${}^t(AB) = {}^t A \\, {}^t B$"
          ],
          "Calcule la transposée de ${}^t A A$ en appliquant ${}^t(MN) = {}^t N \\, {}^t M$.",
          "${}^t({}^t A A) = {}^t A \\, {}^t({}^t A) = {}^t A A$.",
          "On a ${}^t A \\in \\mathcal{M}_{p,n}$ et $A \\in \\mathcal{M}_{n,p}$, donc le produit ${}^t A A$ est carré de taille $p \\times p$. De plus, ${}^t({}^t A A) = {}^t A \\, {}^t({}^t A) = {}^t A A$. La matrice est donc symétrique."
        );
      } else if (p3Variant === 'trace_commutateur') {
        const a = this.randInt(2, 6);
        const d = this.randInt(-4, 4);
        const tr = a + d;
        return this.makeMcq(
          'L1-MAT', 3, "Trace d'une matrice et invariance par produit commuté",
          "Utiliser la linéarité et la cyclicité de la trace",
          `Soit $A = \\begin{pmatrix} ${a} & 5 \\\\ 3 & ${d} \\end{pmatrix}$. Que vaut $\\mathrm{tr}(A)$, et que peut-on affirmer sur $\\mathrm{tr}(AB - BA)$ pour toute matrice $B \\in \\mathcal{M}_2(\\mathbb{R})$ ?`,
          `$\\mathrm{tr}(A) = ${tr}$ et $\\mathrm{tr}(AB - BA) = 0$`,
          [
            `$\\mathrm{tr}(A) = ${tr}$ et $\\mathrm{tr}(AB - BA) = 2$`,
            `$\\mathrm{tr}(A) = ${a * d - 15}$ et $\\mathrm{tr}(AB - BA) = 0$`,
            `$\\mathrm{tr}(A) = ${tr + 1}$ et $\\mathrm{tr}(AB - BA) \\neq 0$`
          ],
          "La trace est la somme des coefficients diagonaux.",
          "Rappelle-toi de la propriété fondamentale : $\\mathrm{tr}(AB) = \\mathrm{tr}(BA)$.",
          `$\\mathrm{tr}(A) = ${a} + (${d}) = ${tr}$. Par linéarité et commutativité sous la trace : $\\mathrm{tr}(AB - BA) = \\mathrm{tr}(AB) - \\mathrm{tr}(BA) = 0$.`
        );
      } else {
        const rangCases = [
          {
            mat: "\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & 3 & 4 & 1 \\\\ 0 & 0 & 0 & 5 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}",
            rg: 3,
            distractors: ["$\\text{rg}(M) = 4$", "$\\text{rg}(M) = 2$", "$\\text{rg}(M) = 1$"],
            pivotsText: "Compte les pivots non nuls : 2 sur la ligne 1, 3 sur la ligne 2, 5 sur la ligne 3.",
            justif: "La matrice possède 3 pivots non nuls (sur les trois premières lignes). La quatrième ligne est entièrement nulle. Le rang de la matrice est donc égal à 3."
          },
          {
            mat: "\\begin{pmatrix} 1 & -2 & 0 & 4 \\\\ 0 & 0 & 2 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}",
            rg: 2,
            distractors: ["$\\text{rg}(M) = 3$", "$\\text{rg}(M) = 1$", "$\\text{rg}(M) = 4$"],
            pivotsText: "Compte les pivots non nuls : 1 sur la ligne 1, 2 sur la ligne 2.",
            justif: "La matrice possède 2 pivots non nuls (colonnes 1 et 3). La troisième ligne est entièrement nulle. Le rang de la matrice est donc égal à 2."
          },
          {
            mat: "\\begin{pmatrix} 1 & 3 & 0 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}",
            rg: 3,
            distractors: ["$\\text{rg}(M) = 4$", "$\\text{rg}(M) = 2$", "$\\text{rg}(M) = 1$"],
            pivotsText: "Compte les pivots non nuls : 1 sur la ligne 1, 1 sur la ligne 2, 2 sur la ligne 3.",
            justif: "La matrice a 3 pivots non nuls sur ses 3 premières lignes, et une ligne nulle. Le rang de la matrice est donc égal à 3."
          }
        ];
        const rc = this.randChoice(rangCases);
        return this.makeMcq(
          'L1-MAT', 3, "Rang d'une matrice échelonnée en lignes",
          "Déterminer le rang à partir du nombre de pivots non nuls",
          `Quel est le rang dans $\\mathbb{R}$ de la matrice échelonnée $M = ${rc.mat}$ ?`,
          `$\\text{rg}(M) = ${rc.rg}$`,
          rc.distractors,
          "Le rang d'une matrice échelonnée en lignes est égal au nombre de ses lignes non nulles (ou nombre de pivots).",
          rc.pivotsText,
          rc.justif
        );
      }
    } else {
      const p4Variant = this.randChoice(['bilan_inverse_3x3_gauss', 'bilan_rang_parametre', 'bilan_polynome_annulateur', 'bilan_systeme_parametre', 'bilan_puissance_binome']);
      if (p4Variant === 'bilan_rang_parametre') return this._L1MAT_rankParam();
      if (p4Variant === 'bilan_polynome_annulateur') return this._L1MAT_annul();
      if (p4Variant === 'bilan_puissance_binome') return this._L1MAT_binome();
      if (p4Variant === 'bilan_systeme_parametre') return this._L1MAT_cramer();
      if (p4Variant === 'bilan_inverse_3x3_gauss') {
        const a = this.randNonZero(-3, 3);
        const b = this.randInt(-3, 3);
        const c = this.randNonZero(-3, 3);
        const upper = this.randInt(0, 1) === 1;
        const tex = (X) => `\\begin{pmatrix} ${X.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
        const T = (X) => X[0].map((_, j) => X.map((r) => r[j]));
        const U = [[1, a, b], [0, 1, c], [0, 0, 1]];
        const Ui = [[1, -a, a * c - b], [0, 1, -c], [0, 0, 1]];
        const A = upper ? U : T(U);
        const Ai = upper ? Ui : T(Ui);
        const wrongCorner = [[1, -a, -a * c - b], [0, 1, -c], [0, 0, 1]];
        const naive = [[1, -a, -b], [0, 1, -c], [0, 0, 1]];
        const op = (dst, k, src) => `L_${dst} \\leftarrow ${this.poly([[1, 'L_' + dst], [-k, 'L_' + src]])}`;
        const steps = upper
          ? [`${op(2, c, 3)}$ : ligne 2 de droite $(0, 1, ${-c})$`, ...(b !== 0 ? [`${op(1, b, 3)}$ : ligne 1 de droite $(1, 0, ${-b})$`] : []), `${op(1, a, 2)}$ : ligne 1 de droite $(1, ${-a}, ${a * c - b})$`]
          : [`${op(2, a, 1)}$ : ligne 2 de droite $(${-a}, 1, 0)$`, ...(b !== 0 ? [`${op(3, b, 1)}$ : ligne 3 de droite $(${-b}, 0, 1)$`] : []), `${op(3, c, 2)}$ : ligne 3 de droite $(${a * c - b}, ${-c}, 1)$`];
        return this._L1x(this.makeMcq(
          'L1-MAT', 4, "Inversion complète d'une matrice 3x3 (Gauss-Jordan)",
          "Appliquer l'algorithme complet de Gauss-Jordan $(A \\mid I_3) \\to (I_3 \\mid A^{-1})$",
          `Quelle est la matrice inverse de $A = ${tex(A)}$ obtenue par élimination de Gauss-Jordan ?`,
          `$A^{-1} = ${tex(Ai)}$`,
          [`$A^{-1} = ${tex(T(Ai))}$`, `$A^{-1} = ${tex(A)}$`, `$A^{-1} = ${tex(upper ? wrongCorner : T(wrongCorner))}$`, `$A^{-1} = ${tex(upper ? naive : T(naive))}$`],
          `La matrice est triangulaire ${upper ? 'supérieure' : 'inférieure'} à diagonale de 1 : élimine ${upper ? 'vers le haut, en partant de la dernière ligne' : 'vers le bas, en partant de la première ligne'}.`,
          'Attention au coefficient « coin » qui combine deux opérations successives.',
          `On forme $(A \\mid I_3)$ puis : ${steps.map((t, k) => `${k + 1}. $${t}`).join(' ; ')}. D'où $A^{-1} = ${tex(Ai)}$ (on vérifie $AA^{-1} = I_3$).`
        ), upper ? this._L1tup([Ai[0][1], Ai[0][2], Ai[1][2]]) : this._L1tup([Ai[1][0], Ai[2][0], Ai[2][1]]), `Saisir les coefficients (a ; b ; c) de $A^{-1}$ situés ${upper ? 'au-dessus' : 'au-dessous'} de la diagonale, aux positions ${upper ? '(1, 2), (1, 3) et (2, 3)' : '(2, 1), (3, 1) et (3, 2)'}, par exemple (-2;4;-1).`);
      } else if (p4Variant === 'bilan_inverse_2x2_det') {
        const invCases = [
          {
            a: 2, b: 1, c: 4, d: 5,
            det: 6,
            invMat: "\\begin{pmatrix} 5 & -1 \\\\ -4 & 2 \\end{pmatrix}",
            wrongDet1: 14,
            wrongDet2: -6,
            wrongMat: "\\begin{pmatrix} 2 & -1 \\\\ -4 & 5 \\end{pmatrix}"
          },
          {
            a: 3, b: 2, c: 1, d: 4,
            det: 10,
            invMat: "\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}",
            wrongDet1: 14,
            wrongDet2: -10,
            wrongMat: "\\begin{pmatrix} 3 & -2 \\\\ -1 & 4 \\end{pmatrix}"
          },
          {
            a: 4, b: 1, c: 2, d: 3,
            det: 10,
            invMat: "\\begin{pmatrix} 3 & -1 \\\\ -2 & 4 \\end{pmatrix}",
            wrongDet1: 14,
            wrongDet2: -10,
            wrongMat: "\\begin{pmatrix} 4 & -1 \\\\ -2 & 3 \\end{pmatrix}"
          },
          {
            a: 5, b: 2, c: 2, d: 2,
            det: 6,
            invMat: "\\begin{pmatrix} 2 & -2 \\\\ -2 & 5 \\end{pmatrix}",
            wrongDet1: 14,
            wrongDet2: -6,
            wrongMat: "\\begin{pmatrix} 5 & -2 \\\\ -2 & 2 \\end{pmatrix}"
          },
          {
            a: 3, b: 1, c: 1, d: 3,
            det: 8,
            invMat: "\\begin{pmatrix} 3 & -1 \\\\ -1 & 3 \\end{pmatrix}",
            wrongDet1: 10,
            wrongDet2: -8,
            wrongMat: "\\begin{pmatrix} 1 & -3 \\\\ -3 & 1 \\end{pmatrix}"
          },
          {
            a: 4, b: 3, c: 1, d: 2,
            det: 5,
            invMat: "\\begin{pmatrix} 2 & -3 \\\\ -1 & 4 \\end{pmatrix}",
            wrongDet1: 11,
            wrongDet2: -5,
            wrongMat: "\\begin{pmatrix} 4 & -3 \\\\ -1 & 2 \\end{pmatrix}"
          },
          {
            a: 2, b: 3, c: 1, d: 4,
            det: 5,
            invMat: "\\begin{pmatrix} 4 & -3 \\\\ -1 & 2 \\end{pmatrix}",
            wrongDet1: 11,
            wrongDet2: -5,
            wrongMat: "\\begin{pmatrix} 2 & -3 \\\\ -1 & 4 \\end{pmatrix}"
          }
        ];
        const c = this.randChoice(invCases);
        const correctAns = `$\\det(A) = ${c.det}$ et $A^{-1} = \\frac{1}{${c.det}} ${c.invMat}$`;
        const distractors = [
          `$\\det(A) = ${c.det}$ et $A^{-1} = ${c.invMat}$`,
          `$\\det(A) = ${c.wrongDet2}$ et $A^{-1} = -\\frac{1}{${Math.abs(c.wrongDet2)}} ${c.wrongMat}$`,
          `$\\det(A) = ${c.wrongDet1}$ et $A^{-1} = \\frac{1}{${c.wrongDet1}} ${c.invMat}$`
        ];
        return this.makeMcq(
          'L1-MAT', 4, "Inversion 2x2 avec déterminant non unitaire",
          "Calculer l'inverse d'une matrice 2x2 avec déterminant différent de 1",
          `Calculer le déterminant et l'inverse de la matrice $A = \\begin{pmatrix} ${c.a} & ${c.b} \\\\ ${c.c} & ${c.d} \\end{pmatrix}$ : que vaut $\\det(A)$ et $A^{-1}$ ?`,
          correctAns,
          distractors,
          `Applique la formule du déterminant : $\\det(A) = ad - bc = ${c.a}(${c.d}) - ${c.b}(${c.c}) = ${c.det}$.`,
          `Pour $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, $A^{-1} = \\frac{1}{\\det(A)} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.`,
          `On calcule $\\det(A) = ${c.a} \\times ${c.d} - ${c.b} \\times ${c.c} = ${c.a * c.d} - ${c.b * c.c} = ${c.det} \\neq 0$. La formule d'inversion des matrices $2 \\times 2$ fait intervenir $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} = ${c.invMat}$. L'inverse est donc $A^{-1} = \\frac{1}{${c.det}} ${c.invMat}$.`
        );
      } else if (p4Variant === 'bilan_polynome_annulateur') {
        const polyCases = [
          {
            relation: "A^2 - 4A + 3I_n = 0",
            invExpr: "\\frac{1}{3}(4I_n - A)",
            distractors: [
              "$A$ est inversible et $A^{-1} = 4I_n - A$",
              "$A$ n'est pas nécessairement inversible",
              "$A$ est inversible et $A^{-1} = \\frac{1}{3}(A - 4I_n)$"
            ],
            hint1: "Isole la matrice identité : $A^2 - 4A = -3I_n \\iff A(4I_n - A) = 3I_n$.",
            hint2: "Divise par 3 pour obtenir $A B = I_n$, alors $A^{-1} = B$.",
            sol: "On factorise par $A$ : $A^2 - 4A = -3I_n \\iff A(A - 4I_n) = -3I_n \\iff A \\left[\\frac{1}{3}(4I_n - A)\\right] = I_n$. Par définition de l'inverse, $A$ est inversible et son inverse est $A^{-1} = \\frac{1}{3}(4I_n - A)$."
          },
          {
            relation: "A^2 - 5A + 2I_n = 0",
            invExpr: "\\frac{1}{2}(5I_n - A)",
            distractors: [
              "$A$ est inversible et $A^{-1} = 5I_n - A$",
              "$A$ n'est pas nécessairement inversible",
              "$A$ est inversible et $A^{-1} = \\frac{1}{2}(A - 5I_n)$"
            ],
            hint1: "Isole la matrice identité : $A^2 - 5A = -2I_n \\iff A(5I_n - A) = 2I_n$.",
            hint2: "Divise par 2 pour obtenir $A B = I_n$, alors $A^{-1} = B$.",
            sol: "On factorise : $A(5I_n - A) = 2I_n \\iff A \\left[\\frac{1}{2}(5I_n - A)\\right] = I_n$. Donc $A$ est inversible et $A^{-1} = \\frac{1}{2}(5I_n - A)$."
          },
          {
            relation: "A^3 - 2A^2 + A - 4I_n = 0",
            invExpr: "\\frac{1}{4}(A^2 - 2A + I_n)",
            distractors: [
              "$A$ est inversible et $A^{-1} = \\frac{1}{4}(A^2 + 2A - I_n)$",
              "$A$ est inversible et $A^{-1} = A^2 - 2A + I_n$",
              "$A$ n'est pas nécessairement inversible"
            ],
            hint1: "Isole $4I_n$ puis factorise $A$ dans les termes de degrés $\\ge 1$ : $A(A^2 - 2A + I_n) = 4I_n$.",
            hint2: "Divise par 4 : $A \\left[\\frac{1}{4}(A^2 - 2A + I_n)\\right] = I_n$.",
            sol: "On factorise $A$ dans les termes de degrés $\\ge 1$ : $A(A^2 - 2A + I_n) = 4I_n \\iff A \\left[\\frac{1}{4}(A^2 - 2A + I_n)\\right] = I_n$. Ainsi $A$ est inversible et $A^{-1} = \\frac{1}{4}(A^2 - 2A + I_n)$."
          },
          {
            relation: "A^2 + 3A - 2I_n = 0",
            invExpr: "\\frac{1}{2}(A + 3I_n)",
            distractors: [
              "$A$ est inversible et $A^{-1} = A + 3I_n$",
              "$A$ n'est pas nécessairement inversible",
              "$A$ est inversible et $A^{-1} = -\\frac{1}{2}(A + 3I_n)$"
            ],
            hint1: "Isole $2I_n$ : $A^2 + 3A = 2I_n \\iff A(A + 3I_n) = 2I_n$.",
            hint2: "Divise par 2 pour identifier $A^{-1}$.",
            sol: "On a $A^2 + 3A = 2I_n \\iff A(A + 3I_n) = 2I_n \\iff A \\left[\\frac{1}{2}(A + 3I_n)\\right] = I_n$. Donc $A$ est inversible et $A^{-1} = \\frac{1}{2}(A + 3I_n)$."
          },
          {
            relation: "A^3 - 3A + 5I_n = 0",
            invExpr: "\\frac{1}{5}(3I_n - A^2)",
            distractors: [
              "$A$ est inversible et $A^{-1} = \\frac{1}{5}(A^2 - 3I_n)$",
              "$A$ est inversible et $A^{-1} = 3I_n - A^2$",
              "$A$ n'est pas nécessairement inversible"
            ],
            hint1: "Isole $5I_n$ : $5I_n = 3A - A^3 = A(3I_n - A^2)$.",
            hint2: "Divise par 5 : $A \\left[\\frac{1}{5}(3I_n - A^2)\\right] = I_n$.",
            sol: "On réécrit $5I_n = 3A - A^3 = A(3I_n - A^2) \\iff A \\left[\\frac{1}{5}(3I_n - A^2)\\right] = I_n$. Donc $A$ est inversible et $A^{-1} = \\frac{1}{5}(3I_n - A^2)$."
          }
        ];
        const pc = this.randChoice(polyCases);
        return this.makeMcq(
          'L1-MAT', 4, "Inverse matriciel via un polynôme annulateur",
          "Déduire l'inversibilité et l'expression de l'inverse à partir d'une relation polynomiale",
          `Soit $A \\in \\mathcal{M}_n(\\mathbb{R})$ vérifiant la relation matricielle $${pc.relation}$. Prouver que $A$ est inversible et donner son inverse :`,
          `$A$ est inversible et $A^{-1} = ${pc.invExpr}$`,
          pc.distractors,
          pc.hint1,
          pc.hint2,
          pc.sol
        );
      } else if (p4Variant === 'bilan_systeme_parametre') {
        const m0 = this.randChoice([2, 3, 4, 5]);
        const m0sq = m0 * m0;
        return this.makeMcq(
          'L1-MAT', 4, "Système linéaire avec paramètre (Système de Cramer)",
          "Déterminer les conditions sur un paramètre pour l'existence et l'unicité de la solution",
          `Pour quelles valeurs du paramètre réel $m$ le système linéaire $\\begin{cases} mx + ${m0}y = 1 \\\\ ${m0}x + my = 3 \\end{cases}$ admet-il une unique solution dans $\\mathbb{R}^2$ ?`,
          `$m \\in \\mathbb{R} \\setminus \\{-${m0}, ${m0}\\}$`,
          [
            `$m = ${m0}$ uniquement`,
            `$m \\in \\mathbb{R} \\setminus \\{0\\}$`,
            `$m = -${m0}$ uniquement`
          ],
          "Un système carré admet une unique solution ssi le déterminant de sa matrice est non nul (système de Cramer).",
          `$\\det(A_m) = m^2 - (${m0})^2 = m^2 - ${m0sq}$.`,
          `Le déterminant de la matrice associée est $\\det(A_m) = m \\times m - ${m0} \\times ${m0} = m^2 - ${m0sq}$. Le système est de Cramer (solution unique) si et seulement si $\\det(A_m) \\neq 0 \\iff m^2 \\neq ${m0sq} \\iff m \\neq \\pm ${m0}$. D'où $m \\in \\mathbb{R} \\setminus \\{-${m0}, ${m0}\\}$.`
        );
      } else {
        const binomeCases = [
          {
            mat: "\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}",
            ans: "$A^n = \\begin{pmatrix} 2^n & n 2^{n-1} \\\\ 0 & 2^n \\end{pmatrix}$",
            distractors: [
              "$A^n = \\begin{pmatrix} 2^n & 1 \\\\ 0 & 2^n \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 2^n & n \\\\ 0 & 2^n \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 2^n & 2^{n-1} \\\\ 0 & 2^n \\end{pmatrix}$"
            ],
            hint1: "Décompose $A = 2I_2 + N$ avec $N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Remarque que $N^2 = 0$.",
            hint2: "Applique le binôme de Newton : $(2I_2 + N)^n = \\sum_{k=0}^n \\binom{n}{k} (2I_2)^{n-k} N^k = 2^n I_2 + n 2^{n-1} N$.",
            sol: "Comme $2I_2$ et $N$ commutent et $N^2 = 0$, la formule du binôme donne directement $A^n = (2I_2 + N)^n = \\binom{n}{0} 2^n I_2 + \\binom{n}{1} 2^{n-1} N = 2^n I_2 + n 2^{n-1} N = \\begin{pmatrix} 2^n & n 2^{n-1} \\\\ 0 & 2^n \\end{pmatrix}$."
          },
          {
            mat: "\\begin{pmatrix} 3 & 1 \\\\ 0 & 3 \\end{pmatrix}",
            ans: "$A^n = \\begin{pmatrix} 3^n & n 3^{n-1} \\\\ 0 & 3^n \\end{pmatrix}$",
            distractors: [
              "$A^n = \\begin{pmatrix} 3^n & 1 \\\\ 0 & 3^n \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 3^n & n \\\\ 0 & 3^n \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 3^n & 3^{n-1} \\\\ 0 & 3^n \\end{pmatrix}$"
            ],
            hint1: "Décompose $A = 3I_2 + N$ avec $N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Remarque que $N^2 = 0$.",
            hint2: "Applique le binôme de Newton : $(3I_2 + N)^n = 3^n I_2 + n 3^{n-1} N$.",
            sol: "On pose $A = 3I_2 + N$ avec $N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. $N^2 = 0$ et $3I_2 N = N (3I_2)$. Par le binôme de Newton : $A^n = (3I_2 + N)^n = 3^n I_2 + n 3^{n-1} N = \\begin{pmatrix} 3^n & n 3^{n-1} \\\\ 0 & 3^n \\end{pmatrix}$."
          },
          {
            mat: "\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}",
            ans: "$A^n = \\begin{pmatrix} 1 & 2n \\\\ 0 & 1 \\end{pmatrix}$",
            distractors: [
              "$A^n = \\begin{pmatrix} 1 & 2^n \\\\ 0 & 1 \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} n & 2n \\\\ 0 & n \\end{pmatrix}$"
            ],
            hint1: "Décompose $A = I_2 + N$ avec $N = \\begin{pmatrix} 0 & 2 \\\\ 0 & 0 \\end{pmatrix}$. Remarque que $N^2 = 0$.",
            hint2: "Applique le binôme de Newton : $(I_2 + N)^n = I_2 + n N$.",
            sol: "On décompose $A = I_2 + N$ avec $N = \\begin{pmatrix} 0 & 2 \\\\ 0 & 0 \\end{pmatrix}$. Comme $N^2 = 0$, $A^n = I_2 + n N = \\begin{pmatrix} 1 & 2n \\\\ 0 & 1 \\end{pmatrix}$."
          },
          {
            mat: "\\begin{pmatrix} 2 & 0 \\\\ 1 & 2 \\end{pmatrix}",
            ans: "$A^n = \\begin{pmatrix} 2^n & 0 \\\\ n 2^{n-1} & 2^n \\end{pmatrix}$",
            distractors: [
              "$A^n = \\begin{pmatrix} 2^n & 0 \\\\ 1 & 2^n \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 2^n & 0 \\\\ n & 2^n \\end{pmatrix}$",
              "$A^n = \\begin{pmatrix} 2^n & 0 \\\\ 2^{n-1} & 2^n \\end{pmatrix}$"
            ],
            hint1: "Décompose $A = 2I_2 + N$ avec $N = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$. Remarque que $N^2 = 0$.",
            hint2: "Applique le binôme de Newton : $(2I_2 + N)^n = 2^n I_2 + n 2^{n-1} N$.",
            sol: "On a $A = 2I_2 + N$ avec $N = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$. $N^2 = 0$. Par la formule du binôme : $A^n = 2^n I_2 + n 2^{n-1} N = \\begin{pmatrix} 2^n & 0 \\\\ n 2^{n-1} & 2^n \\end{pmatrix}$."
          }
        ];
        const bc = this.randChoice(binomeCases);
        return this.makeMcq(
          'L1-MAT', 4, "Puissance n-ième par le binôme de Newton",
          "Calculer $A^n$ par décomposition $A = \\lambda I + N$ avec matrice nilpotente",
          `Soit $A = ${bc.mat}$. Quelle est l'expression de $A^n$ pour tout $n \\ge 1$ ?`,
          bc.ans,
          bc.distractors,
          bc.hint1,
          bc.hint2,
          bc.sol
        );
      }
    }
  },
_L1MAT_system(tier) {
    const sol = [this.randNonZero(-4, 4), this.randNonZero(-4, 4), this.randInt(-4, 4)];
    const V = ['x', 'y', 'z'];
    const eq = (r) => `${this.poly(r.slice(0, 3).map((c, k) => [c, V[k]]))} = ${r[3]}`;
    const row = (co) => [...co, co.reduce((s, c, k) => s + c * sol[k], 0)];
    const sys = (rows) => `\\begin{cases} ${rows.map(eq).join(' \\\\ ')} \\end{cases}`;
    const ans = (v) => `$(x ; y ; z) = (${v.join(' ; ')})$`;
    const dist = [ans([sol[1], sol[0], sol[2]]), ans([sol[0], sol[1], -sol[2]]), ans([sol[0], -sol[1], sol[2]]), ans([sol[2], sol[1], sol[0]]), ans([sol[0] + 1, sol[1], sol[2]])];
    const inst = 'Saisir la solution (x ; y ; z), par exemple (2;-1;0).';
    if (tier === 2) {
      const a = this.randInt(-3, 3); const b = this.randNonZero(-3, 3);
      const p2 = this.randChoice([1, 2, 3, -1]); const d = this.randNonZero(-3, 3);
      const p3 = this.randChoice([2, 3, -2, 4, -1]);
      const rows = [row([1, a, b]), row([0, p2, d]), row([0, 0, p3])];
      const [x, y, z] = sol;
      const eqv = (s, v) => (s.replace(/\s/g, '') === String(v) ? s : `${s} = ${v}`);
      return this._L1x(this.makeMcq(
        'L1-MAT', 2, "Résolution d'un système échelonné (remontée)",
        'Résoudre un système linéaire triangulaire par remontée des pivots',
        `Résoudre dans $\\mathbb{R}^3$ le système échelonné : $${sys(rows)}$`,
        ans(sol), dist,
        'Le système est déjà échelonné : commence par la dernière équation, qui ne contient que $z$.',
        'Reporte la valeur de $z$ dans la deuxième équation pour obtenir $y$, puis $y$ et $z$ dans la première pour obtenir $x$.',
        `1. $${this.coefStr(p3, 'z')} = ${rows[2][3]}$ donne $z = ${z}$.\n2. ${p2 === 1 ? `$y = ${eqv(this.poly([[rows[1][3], ''], [-d * z, '']]), y)}$.` : `$${this.coefStr(p2, 'y')} = ${eqv(this.poly([[rows[1][3], ''], [-d * z, '']]), p2 * y)}$ donne $y = ${y}$.`}\n3. $x = ${eqv(this.poly([[rows[0][3], ''], [-a * y, ''], [-b * z, '']]), x)}$.\nLa solution est $(x ; y ; z) = (${sol.join(' ; ')})$ (on vérifie dans chaque équation).`
      ), this._L1tup(sol), inst);
    }
    let A; let det;
    do {
      A = [[1, this.randInt(-3, 3), this.randInt(-3, 3)], [this.randNonZero(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)], [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]];
      det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
    } while (det === 0 || A[2].every((c) => c === 0));
    const rows = A.map(row);
    const sub = (r, k, s) => r.map((c, j) => c - k * s[j]);
    let r2 = sub(rows[1], rows[1][0], rows[0]);
    let r3 = sub(rows[2], rows[2][0], rows[0]);
    const lin = (dst, k, src) => (k === 0 ? '' : `$L_${dst} \\leftarrow ${this.poly([[1, 'L_' + dst], [-k, 'L_' + src]])}$`);
    const ops1 = [lin(2, rows[1][0], 1), lin(3, rows[2][0], 1)].filter(Boolean).join(' et ');
    let swap = '';
    if (r2[1] === 0) { [r2, r3] = [r3, r2]; swap = ' puis on échange $L_2$ et $L_3$ (pivot nul)'; }
    const p = r2[1]; const qq = r3[1];
    const g0 = this.gcd(Math.abs(p), Math.abs(qq)) * (p < 0 ? -1 : 1) || 1;
    const p0 = p / g0; const q0 = qq / g0;
    const r3b = qq === 0 ? r3 : r3.map((c, j) => p0 * c - q0 * r2[j]);
    const op2 = qq === 0 ? 'la troisième équation ne contient déjà plus $y$' : `$L_3 \\leftarrow ${this.poly([[p0, 'L_3'], [-q0, 'L_2']])}$`;
    return this._L1x(this.makeMcq(
      'L1-MAT', 3, 'Résolution d\'un système par le pivot de Gauss',
      'Résoudre un système linéaire par la méthode du pivot de Gauss',
      `Résoudre dans $\\mathbb{R}^3$, par la méthode du pivot de Gauss, le système : $${sys(rows)}$`,
      ans(sol), dist,
      'Utilise la première équation (coefficient $1$ devant $x$) pour éliminer $x$ des deux autres.',
      'Élimine ensuite $y$ de la troisième équation à l\'aide de la deuxième, puis remonte le système triangulaire obtenu.',
      `${ops1 || 'Les équations 2 et 3 ne contiennent pas $x$'}${swap} donnent $${sys([r2, r3])}$. Puis ${op2} : $${eq(r3b)}$. Le système est échelonné ; en remontant, $z = ${sol[2]}$, $y = ${sol[1]}$ et $x = ${sol[0]}$. La solution est $(x ; y ; z) = (${sol.join(' ; ')})$.`
    ), this._L1tup(sol), inst);
  },
_L1MAT_rankParam() {
    let a; let b; let c; let d; let e; let piv;
    do {
      a = this.randInt(-3, 3); b = this.randInt(-3, 3); c = this.randNonZero(-3, 3); d = this.randInt(-4, 4); e = this.randInt(-3, 3);
      piv = d - a * c;
    } while (piv === 0 || (b === 0 && e === 0));
    let la; let mu; let m0;
    for (let k = 0; k < 50; k++) {
      la = this.randNonZero(-2, 2); mu = this.randNonZero(-2, 2);
      m0 = la * b + mu * e;
      if (m0 !== 0) break;
    }
    if (m0 === 0) return this._L1MAT_rankParam();
    const r3 = [la + mu * c, la * a + mu * d];
    const M = `\\begin{pmatrix} 1 & ${a} & ${b} \\\\ ${c} & ${d} & ${e} \\\\ ${r3[0]} & ${r3[1]} & m \\end{pmatrix}`;
    const V = (v) => `$m = ${v}$`;
    return this._L1x(this.makeMcq(
      'L1-MAT', 4, 'Rang d\'une matrice selon un paramètre',
      'Échelonner une matrice et déterminer son rang',
      `Soit $m \\in \\mathbb{R}$ et $M = ${M}$. Pour quelle valeur de $m$ la matrice $M$ n'est-elle pas inversible (son rang vaut alors $2$) ?`,
      V(m0),
      [V(-m0), V(m0 + 1), V(m0 - 1), V(la * b - mu * e), V(r3[0] + r3[1])],
      'Échelonne $M$ : élimine la première colonne sous le pivot $1$, puis la deuxième colonne de la troisième ligne.',
      `Après $L_2 \\leftarrow ${this.poly([[1, 'L_2'], [-c, 'L_1']])}$, le pivot de la deuxième ligne vaut $${piv}$ ; le rang est $3$ si et seulement si le dernier pivot est non nul.`,
      `On constate que $${this.poly([[la, 'L_1'], [mu, 'L_2']])}$ a les mêmes deux premiers coefficients que $L_3$ : l'opération $L_3 \\leftarrow ${this.poly([[1, 'L_3'], [-la, 'L_1'], [-mu, 'L_2']])}$ donne la ligne $(0 ; 0 ; ${this.poly([[1, 'm'], [-m0, '']])})$, et la deuxième ligne a pour pivot $${piv} \\neq 0$. Ainsi $\\det(M) = ${this.paren(piv)}(${this.poly([[1, 'm'], [-m0, '']])})$ : $M$ est inversible (rang $3$) si $m \\neq ${m0}$, et de rang $2$ pour $m = ${m0}$.`
    ), String(m0), 'Saisir la valeur de m.');
  },
_L1MAT_annul() {
    const R = this._L1Q();
    const deg3 = this.randInt(0, 1) === 1;
    const p = this.randInt(-4, 4); const r = this.randInt(-3, 3); const q = this.randNonZero(-6, 6);
    const coefs = deg3 ? [R.Q(-1, q), R.Q(-p, q), R.Q(-r, q)] : [R.Q(-1, q), R.Q(-p, q)];
    const mons = deg3 ? ['A^2', 'A', 'I_n'] : ['A', 'I_n'];
    const expr = (cs) => this.poly(cs.map((c, k) => [R.s(c), mons[k]]));
    const rel = deg3 ? `${this.poly([[1, 'A^3'], [p, 'A^2'], [r, 'A'], [q, 'I_n']])} = 0` : `${this.poly([[1, 'A^2'], [p, 'A'], [q, 'I_n']])} = 0`;
    const fact = deg3 ? this.poly([[1, 'A^2'], [p, 'A'], [r, 'I_n']]) : this.poly([[1, 'A'], [p, 'I_n']]);
    const opt = (cs) => `$A$ est inversible et $A^{-1} = ${expr(cs)}$`;
    const neg = (cs) => cs.map(R.neg);
    return this._L1x(this.makeMcq(
      'L1-MAT', 4, 'Inverse matriciel via un polynôme annulateur',
      'Déduire l\'inversibilité et l\'expression de l\'inverse à partir d\'une relation polynomiale',
      `Soit $A \\in \\mathcal{M}_n(\\mathbb{R})$ telle que $${rel}$. Montrer que $A$ est inversible et exprimer $A^{-1}$ à l'aide des puissances de $A$.`,
      opt(coefs),
      [opt(neg(coefs)), opt(coefs.map((c) => R.mul(c, R.Q(-q)))), opt(deg3 ? [coefs[0], R.neg(coefs[1]), coefs[2]] : [coefs[0], R.neg(coefs[1])]), '$A$ n\'est pas nécessairement inversible'],
      `Fais passer le terme en $I_n$ de l'autre côté, puis factorise $A$ dans les termes restants.`,
      `Tu obtiens $A \\times B = \\lambda I_n$ avec $\\lambda \\neq 0$ ; alors $A^{-1} = \\frac{1}{\\lambda}B$.`,
      `On écrit $A(${fact}) = ${-q === 1 ? '' : -q === -1 ? '-' : -q}I_n$, d'où $A \\times \\left(${q === -1 ? '' : q === 1 ? '-' : `${this.frac(-1, q)}`}(${fact})\\right) = I_n$. Ce facteur est un polynôme en $A$, donc il commute avec $A$ : le produit vaut aussi $I_n$ dans l'autre sens. Ainsi $A$ est inversible et $A^{-1} = ${expr(coefs)}$.`
    ), this._L1tup(coefs), deg3 ? 'Écrire $A^{-1} = \\alpha A^2 + \\beta A + \\gamma I_n$ et saisir (α ; β ; γ), par exemple (1/2;0;-3/2).' : 'Écrire $A^{-1} = \\alpha A + \\beta I_n$ et saisir (α ; β), par exemple (1/2;-3/2).');
  },
_L1MAT_binome() {
    const la = this.randChoice([2, 3, -1, -2, 1]);
    const b = this.randChoice([1, 2, 3, -1, -2]);
    const k = this.randChoice([3, 4, 5]);
    const up = this.randInt(0, 1) === 1;
    const M = (x, y) => (up ? `\\begin{pmatrix} ${x} & ${y} \\\\ 0 & ${x} \\end{pmatrix}` : `\\begin{pmatrix} ${x} & 0 \\\\ ${y} & ${x} \\end{pmatrix}`);
    const lk = la ** k; const off = k * la ** (k - 1) * b;
    const N = up ? '\\begin{pmatrix} 0 & ' + b + ' \\\\ 0 & 0 \\end{pmatrix}' : '\\begin{pmatrix} 0 & 0 \\\\ ' + b + ' & 0 \\end{pmatrix}';
    const T = up ? [lk, off, 0, lk] : [lk, 0, off, lk];
    return this._L1x(this.makeMcq(
      'L1-MAT', 4, 'Puissance d\'une matrice par le binôme de Newton',
      'Calculer $A^n$ par décomposition $A = \\lambda I + N$ avec matrice nilpotente',
      `Soit $A = ${M(la, b)}$. Calculer $A^{${k}}$.`,
      `$A^{${k}} = ${M(lk, off)}$`,
      [`$A^{${k}} = ${M(lk, b * lk)}$`, `$A^{${k}} = ${M(lk, k * b)}$`, `$A^{${k}} = ${M(lk, b * la ** (k - 1))}$`, `$A^{${k}} = ${M(k * la, k * b)}$`, `$A^{${k}} = ${M(lk, k * lk * b)}$`],
      `Écris $A = ${la === 1 ? '' : la === -1 ? '-' : la}I_2 + N$ avec $N = ${N}$ et calcule $N^2$.`,
      `$I_2$ et $N$ commutent et $N^2 = 0$ : la formule du binôme se réduit à deux termes, $A^n = \\lambda^n I_2 + n\\lambda^{n-1}N$.`,
      `$A = ${la === 1 ? '' : la === -1 ? '-' : la}I_2 + N$ avec $N^2 = 0$ et $NI_2 = I_2N$, donc $A^{${k}} = ${this.paren(la)}^{${k}} I_2 + ${k} \\times ${this.paren(la)}^{${k - 1}} N = ${this.poly([[lk, 'I_2'], [k * la ** (k - 1), 'N']])} = ${M(lk, off)}$.`
    ), this._L1tup(T), `Saisir les coefficients (a ; b ; c ; d) de $A^{${k}} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, par exemple (8;12;0;8).`);
  },
_L1MAT_cramer() {
    const s = this.randInt(1, 6);
    const divs = [];
    for (let d = 1; d <= s * s; d++) if ((s * s) % d === 0) divs.push(d);
    const a = this.randChoice(divs); const b = (s * s) / a;
    const u = this.randInt(-5, 5); const v = this.randNonZero(-5, 5);
    const set = (x, y) => `$m \\in \\mathbb{R} \\setminus \\{${x} ; ${y}\\}$`;
    return this._L1x(this.makeMcq(
      'L1-MAT', 4, 'Système linéaire avec paramètre (système de Cramer)',
      'Déterminer les conditions sur un paramètre pour l\'existence et l\'unicité de la solution',
      `Pour quelles valeurs du paramètre réel $m$ le système $\\begin{cases} mx + ${a === 1 ? '' : a}y = ${u} \\\\ ${b === 1 ? '' : b}x + my = ${v} \\end{cases}$ admet-il une unique solution dans $\\mathbb{R}^2$ ?`,
      set(-s, s),
      [`$m = ${s}$ uniquement`, set(-a, b), `$m \\in \\mathbb{R} \\setminus \\{0\\}$`, set(-s * s, s * s), `$m \\in \\mathbb{R} \\setminus \\{${s}\\}$`],
      'Un système carré admet une unique solution si et seulement si le déterminant de sa matrice est non nul (système de Cramer).',
      'Écris la matrice du système et calcule son déterminant en fonction de $m$.',
      `La matrice du système est $\\begin{pmatrix} m & ${a} \\\\ ${b} & m \\end{pmatrix}$, de déterminant $m^2 - ${a} \\times ${b} = m^2 - ${s * s}$. Le système est de Cramer si et seulement si $m^2 \\neq ${s * s}$, c'est-à-dire $m \\neq -${s}$ et $m \\neq ${s}$ : d'où l'unique solution pour ${set(-s, s)}.`
    ), `(${-s};${s})`, 'Saisir les deux valeurs de m exclues, dans l\'ordre croissant (m1 ; m2), par exemple (-3;3).');
  },
_L1MAT_rank() {
    const r = this.randChoice([1, 2, 2, 3, 3]);
    let M; let tries = 0;
    do {
      const base = [[1, this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]];
      if (r >= 2) base.push([0, this.randNonZero(-2, 2), this.randInt(-3, 3), this.randInt(-3, 3)]);
      if (r === 3) base.push([0, 0, this.randNonZero(-2, 2), this.randInt(-3, 3)]);
      const rows = base.slice();
      while (rows.length < 3) {
        const co = base.map(() => this.randNonZero(-2, 2));
        rows.push([0, 1, 2, 3].map((j) => base.reduce((s, b, k) => s + co[k] * b[j], 0)));
      }
      const al = this.randNonZero(-2, 2); const be = this.randInt(-2, 2); const ga = this.randInt(-1, 1);
      rows[1] = rows[1].map((x, j) => x + al * rows[0][j]);
      rows[2] = rows[2].map((x, j) => x + be * rows[0][j] + ga * rows[1][j]);
      M = this.shuffleArray(rows);
      tries++;
    } while ((M.some((row) => row.every((x) => x === 0)) || M.some((row) => row.some((x) => Math.abs(x) > 12)) || this._L1rank(M) !== r) && tries < 60);
    const rk = this._L1rank(M);
    const tex = `\\begin{pmatrix} ${M.map((row) => row.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
    const R = (v) => `$\\text{rg}(M) = ${v}$`;
    const A = M.map((row) => row.slice());
    const steps = [];
    let piv = 0;
    for (let c = 0; c < 4 && piv < 3; c++) {
      let p = piv; while (p < 3 && A[p][c] === 0) p++;
      if (p === 3) continue;
      if (p !== piv) { [A[piv], A[p]] = [A[p], A[piv]]; steps.push(`$L_${piv + 1} \\leftrightarrow L_${p + 1}$`); }
      for (let i = piv + 1; i < 3; i++) {
        if (A[i][c] === 0) continue;
        const f = A[i][c]; const g = A[piv][c];
        A[i] = A[i].map((x, j) => g * x - f * A[piv][j]);
        steps.push(`$L_${i + 1} \\leftarrow ${this.poly([[g, `L_${i + 1}`], [-f, `L_${piv + 1}`]])}$`);
      }
      piv++;
    }
    const texA = `\\begin{pmatrix} ${A.map((row) => row.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
    return this._L1x(this.makeMcq(
      'L1-MAT', 3, 'Rang d\'une matrice par échelonnement',
      'Échelonner une matrice et déterminer son rang',
      `Déterminer le rang de la matrice $M = ${tex} \\in \\mathcal{M}_{3,4}(\\mathbb{R})$.`,
      R(rk), [1, 2, 3, 4].filter((v) => v !== rk).map(R),
      'Échelonne $M$ par opérations élémentaires sur les lignes (elles ne changent pas le rang).',
      'Le rang est le nombre de lignes non nulles (de pivots) de la matrice échelonnée obtenue.',
      `Opérations : ${steps.join(', ')}. On obtient la matrice échelonnée $${texA}$, qui a ${rk} ligne${rk > 1 ? 's' : ''} non nulle${rk > 1 ? 's' : ''} : $\\text{rg}(M) = ${rk}$.`
    ), String(rk), 'Saisir le rang (nombre entier).');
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
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
const d2MAT = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
const pMAT = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const aleaMAT = (n, m, a, b) => Array.from({ length: n }, () => Array.from({ length: m }, () => rnd(a, b)));
const sysMAT = (L) => r`\begin{cases} ${L.map(([g, d]) => `${g} = ${d}`).join(r` \\ `)} \end{cases}`;
const detopMAT = () => {
    const n = pick([2, 3]), a = rnd(-5, 5, [0, 1, -1]), b = rnd(-4, 4, [0, 1, -1]), k = pick([2, 3, -1, -2]), K = k === -1 ? '-' : k, kn = k ** n;
    const [e, p, q, s] = pick([
      [`${K}A`, kn * a, 1, r`Chacune des $${n}$ lignes est multipliée par $${k}$ : $\det(${K}A) = ${par(k)}^${n}\det(A) = ${kn} \times ${par(a)}$`], [r`${K}AB`, kn * a * b, 1, r`$\det(${K}AB) = ${par(k)}^${n}\det(A)\det(B) = ${kn} \times ${par(a)} \times ${par(b)}$`],
      [r`A^2B^{-1}`, a * a, b, r`$\det(A^2B^{-1}) = \dfrac{\det(A)^2}{\det(B)} = \dfrac{${a * a}}{${b}}$`], [r`${K}A^{-1}`, kn, a, r`$\det(${K}A^{-1}) = ${par(k)}^${n}\det(A^{-1}) = \dfrac{${kn}}{${a}}$`], [r`A^\top B`, a * b, 1, r`$\det(A^\top B) = \det(A^\top)\det(B) = \det(A)\det(B) = ${par(a)} \times ${par(b)}$`], [r`B^{-1}AB`, a, 1, r`$\det(B^{-1}AB) = \dfrac{1}{\det(B)} \times \det(A) \times \det(B) = \det(A)$`]
    ]);
    return exo({
      title: 'Déterminant et opérations', skill: 'Utiliser les propriétés du déterminant', statement: r`$A$ et $B$ sont deux matrices carrées de taille $${n}$, avec $\det(A) = ${a}$ et $\det(B) = ${b}$.

**Calculer $\det(${e})$.**

*Donner un entier ou une fraction irréductible.*`,
      answer: ft(p, q), placeholder: 'Ex. : -9/4', hint1: r`Le déterminant d'un produit est le produit des déterminants.`, hint2: e.startsWith(String(K)) ? r`Pour une matrice de taille $${n}$, $\det(\lambda M) = \lambda^${n}\det(M)$, et non $\lambda\det(M)$.` : r`$\det(M^{-1}) = \dfrac{1}{\det(M)}$ et $\det(M^\top) = \det(M)$.`,
      solution: r`On applique les propriétés du déterminant : ${s}.

Le résultat est $${fr(p, q)}$.`
    });
  };
const coefMAT = () => {
    const A = aleaMAT(3, 3, -4, 5), B = aleaMAT(3, 3, -4, 5), i = rnd(0, 2), j = rnd(0, 2); if (A[i].includes(0) || B.some((l) => !l[j])) return coefMAT();
    const T = A[i].map((x, k) => [x, B[k][j]]), v = T.reduce((s, [x, y]) => s + x * y, 0);
    return exo({
      title: 'Un seul coefficient d\'un produit', skill: 'Calculer un coefficient d\'un produit de matrices', statement: r`$A = ${mat(A)}$ et $B = ${mat(B)}$. On pose $C = AB$.

**Calculer le coefficient $c_{${i + 1}${j + 1}}$ (ligne $${i + 1}$, colonne $${j + 1}$), sans calculer les autres.**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Il ne faut qu'une ligne de $A$ et une colonne de $B$.`, hint2: r`$c_{${i + 1}${j + 1}} = \displaystyle\sum_{k=1}^{3} a_{${i + 1}k}b_{k${j + 1}}$.`,
      solution: r`On utilise la ligne $${i + 1}$ de $A$ et la colonne $${j + 1}$ de $B$.

$c_{${i + 1}${j + 1}} = ${T.map(([x, y], k) => r`${k ? par(x) : x} \times ${par(y)}`).join(' + ')} = ${v}$.`
    });
  };
const symMAT = () => {
    const M = aleaMAT(3, 3, -6, 7), [i, j] = pick([[0, 1], [0, 2], [1, 2], [1, 0], [2, 0], [2, 1]]), a = M[i][j], b = M[j][i];
    if (a === b || a === -b) return symMAT();
    return exo({
      title: 'Partie symétrique et partie antisymétrique', skill: 'Décomposer une matrice carrée', statement: r`On écrit $M = ${mat(M)} = S + N$, avec $S$ symétrique et $N$ antisymétrique.

**Donner le couple $(s_{${i + 1}${j + 1}}, n_{${i + 1}${j + 1}})$ des coefficients de la ligne $${i + 1}$ et de la colonne $${j + 1}$.**

*Écrire $(s ; n)$, avec des entiers ou des fractions.*`,
      answer: `(${ft(a + b, 2)} ; ${ft(a - b, 2)})`, placeholder: 'Ex. : (5/2 ; -1/2)', hint1: r`Transpose l'égalité $M = S + N$ : que devient-elle ?`, hint2: r`$S = \dfrac{1}{2}(M + M^\top)$ et $N = \dfrac{1}{2}(M - M^\top)$.`,
      solution: r`$M^\top = S - N$. En ajoutant et en soustrayant : $S = \dfrac{1}{2}(M + M^\top)$ et $N = \dfrac{1}{2}(M - M^\top)$.

$m_{${i + 1}${j + 1}} = ${a}$ et $m_{${j + 1}${i + 1}} = ${b}$, donc $s_{${i + 1}${j + 1}} = \dfrac{${lin([[a, ''], [b, '']])}}{2} = ${fr(a + b, 2)}$ et $n_{${i + 1}${j + 1}} = \dfrac{${a} - ${par(b)}}{2} = ${fr(a - b, 2)}$.

**Contrôle.** La somme est $${fr(a + b, 2)} ${a - b < 0 ? '-' : '+'} ${fr(Math.abs(a - b), 2)} = ${a}$.`
    });
  };
const figMAT = () => {
    const u = [rnd(-3, 4), rnd(-3, 4)], v = [rnd(-3, 4), rnd(-3, 4)], d = u[0] * v[1] - u[1] * v[0], w = [u[0] + v[0], u[1] + v[1]];
    if (Math.abs(d) < 2 || Math.max(...w.map(Math.abs)) > 5) return figMAT();
    const lo = (k) => Math.min(-1, u[k], v[k], w[k]), hi = (k) => Math.max(2, u[k], v[k], w[k]), sg = (n) => String(n).replace('-', '−');
    const fig = repere({
      x: [lo(0), hi(0)], y: [lo(1), hi(1)], ux: 34, uy: 34, titre: `Parallélogramme construit sur deux vecteurs issus de l'origine : u, image du premier vecteur de base, a pour coordonnées (${sg(u[0])} ; ${sg(u[1])}) et v, image du second, a pour coordonnées (${sg(v[0])} ; ${sg(v[1])}).`,
      corps: (X, Y) => `<polygon points="${[[0, 0], u, w, v].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${BLEU}" fill-opacity="0.12" stroke="${GRIS}" stroke-width="1" stroke-dasharray="4 3"/>${[[u, BLEU, 'u'], [v, ROUGE, 'v']].map(([p, c, n]) => `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(p[0])}" y2="${Y(p[1])}" stroke="${c}" stroke-width="2.4"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.6" fill="${c}"/><text x="${X(p[0]) + 8}" y="${Y(p[1]) - 6}" font-size="15" font-weight="700" fill="${c}">${n}</text>`).join('')}`
    });
    return exo({
      title: 'Lire un déterminant sur un parallélogramme', skill: 'Relier déterminant, aire et orientation', statement: `$A$ est une matrice $2 \\times 2$. Elle transforme $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ en $u$ et $\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$ en $v$.\n\n${fig}\n\n**Combien vaut $\\det(A)$ ?**\n\n*Donner un entier, avec son signe.*`,
      answer: String(d), placeholder: 'Un entier', hint1: r`Les images des deux vecteurs de base sont les colonnes de $A$, dans cet ordre.`, hint2: r`La première colonne est $u = (${u.join(', ')})$ et la seconde $v = (${v.join(', ')})$. Applique ensuite $ad - bc$.`,
      solution: r`On lit les colonnes de $A$ : $A = ${mat([[u[0], v[0]], [u[1], v[1]]])}$.

$\det(A) = ${u[0]} \times ${par(v[1])} - ${par(v[0])} \times ${par(u[1])} = ${d}$.

L'aire du parallélogramme est $${Math.abs(d)}$. Le déterminant est ${d > 0 ? 'positif : on tourne de $u$ vers $v$ dans le sens direct' : 'négatif : on tourne de $u$ vers $v$ dans le sens indirect'}.`
    });
  };
const infMAT = () => {
    const p = rnd(-4, 5), q = rnd(-3, 3, [0]), s = rnd(-4, 5), t = rnd(-3, 3, [0]), k = rnd(-3, 3, [0]), m = rnd(2, 4), n = rnd(-3, 4, [0, m * k]);
    const c1 = -q - k * t, c2 = -m * q - n * t; if (!c1 || !c2) return infMAT();
    const E = (a, b, c) => [lin([[a, 'x'], [b, 'y'], [c, 'z']]), a * p + b * s];
    return exo({
      title: 'Système à une inconnue libre', skill: 'Paramétrer une infinité de solutions', statement: r`On résout le système $${sysMAT([E(1, k, c1), E(m, n, c2)])}$ en gardant $z$ comme paramètre. On obtient $x = a + bz$ et $y = c + dz$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${p} ; ${q})`, placeholder: '(a ; b)', hint1: r`Élimine $x$ dans la seconde équation avec une opération sur les lignes.`, hint2: r`$L_2 \leftarrow L_2 - ${m}L_1$ donne $y$ en fonction de $z$. Remonte ensuite dans $L_1$.`,
      solution: r`$L_2 \leftarrow L_2 - ${m}L_1$ donne $${lin([[n - m * k, 'y'], [c2 - m * c1, 'z']])} = ${(n - m * k) * s}$, donc $y = ${lin([[s, ''], [t, 'z']])}$.

On remplace dans $L_1$ : $x = ${lin([[p + k * s, ''], [-k, 'y'], [-c1, 'z']])} = ${lin([[p, ''], [q, 'z']])}$.

Les solutions sont les triplets $(${lin([[p, ''], [q, 'z']])},\ ${lin([[s, ''], [t, 'z']])},\ z)$ avec $z \in \mathbb{R}$. Le couple est $(${p} ; ${q})$.`
    });
  };
const eqMAT = () => {
    let A; do A = aleaMAT(2, 2, -3, 5); while (Math.abs(d2MAT(A)) !== 1 || A.flat().includes(0));
    const X = aleaMAT(2, 2, -4, 5), g = rnd(0, 1), B = g ? pMAT(A, X) : pMAT(X, A), d = d2MAT(A), I = [[A[1][1] * d, -A[0][1] * d], [-A[1][0] * d, A[0][0] * d]], R = g ? [X[0][0], X[1][0]] : [X[0][0], X[0][1]];
    return exo({
      title: 'Équation matricielle', skill: 'Résoudre une équation avec une inverse, du bon côté', statement: r`$A = ${mat(A)}$ et $B = ${mat(B)}$. On cherche la matrice $X$ telle que $${g ? 'AX' : 'XA'} = B$.

**Donner ${g ? 'la première colonne de $X$, de haut en bas' : 'la première ligne de $X$, de gauche à droite'}.**

*Écrire un couple $(x ; y)$.*`,
      answer: `(${R.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`$A$ est inversible : calcule $A^{-1}$.`, hint2: r`On multiplie les deux membres par $A^{-1}$, du **même côté** que $A$ : $X = ${g ? 'A^{-1}B' : 'BA^{-1}'}$.`,
      solution: r`$\det(A) = ${d}$, donc $A$ est inversible et $A^{-1} = ${mat(I)}$.

On multiplie ${g ? 'à gauche' : 'à droite'} par $A^{-1}$ : $X = ${g ? 'A^{-1}B' : 'BA^{-1}'} = ${mat(X)}$.

**Contrôle.** On vérifie que $${g ? 'AX' : 'XA'} = B$. L'ordre compte : en général, $A^{-1}B \neq BA^{-1}$.`
    });
  };
const compMAT = () => {
    const l1 = [rnd(1, 2), rnd(-3, 3, [0]), rnd(-3, 3, [0])], l2 = [rnd(1, 3), rnd(-3, 3, [0]), rnd(-3, 3, [0])], a = rnd(-2, 3, [0]), b = rnd(1, 3), l3 = l1.map((x, i) => a * x + b * l2[i]), c = rnd(-4, 5), d = rnd(-4, 5), m = a * c + b * d;
    if (l3.includes(0) || l3.some((x) => Math.abs(x) > 12) || (l1[0] * l2[1] === l1[1] * l2[0])) return compMAT();
    const E = (l, s) => [lin([[l[0], 'x'], [l[1], 'y'], [l[2], 'z']]), s];
    return exo({
      title: 'Condition pour qu\'un système ait des solutions', skill: 'Trouver une condition de compatibilité', statement: r`**Pour quelle valeur du réel $m$ le système $${sysMAT([E(l1, c), E(l2, d), E(l3, 'm')])}$ a-t-il au moins une solution ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`Fais apparaître une ligne de zéros à gauche avec le pivot, ou cherche une relation entre les trois premiers membres.`, hint2: r`$L_3 = ${lin([[a, 'L_1'], [b, 'L_2']])}$ pour les premiers membres.`,
      solution: r`Les premiers membres vérifient $L_3 = ${lin([[a, 'L_1'], [b, 'L_2']])}$. L'opération $L_3 \leftarrow L_3 ${pm(-a)}L_1 ${pm(-b)}L_2$ donne donc $0 = m - ${par(m)}$.`.replace(/([-+]) 1L/g, '$1 L') + r`

Si $m \neq ${m}$, le système est incompatible. Si $m = ${m}$, il reste deux équations indépendantes pour trois inconnues : il y a une infinité de solutions.`
    });
  };
const discMAT = () => {
    const a = rnd(1, 6), b = rnd(1, 6), s2 = a * b, s = Math.sqrt(s2), e = pick([1, -1]), t = rnd(1, 4);
    if (!Number.isInteger(s) || s2 === 1 && rnd(0, 2)) return discMAT();
    const c = a * t, d = e * s * t;
    return exo({
      title: 'Discuter un système selon un paramètre', skill: 'Discuter le nombre de solutions d\'un système', statement: r`$m$ est un réel. On étudie le système $${sysMAT([[lin([[1, 'mx'], [a, 'y']]), c], [lin([[b, 'x'], [1, 'my']]), d]])}$

On note $m_1$ la valeur de $m$ pour laquelle il n'y a **aucune** solution, et $m_2$ celle pour laquelle il y en a une **infinité**.

**Donner le couple $(m_1, m_2)$.**

*Écrire $(m_1 ; m_2)$.*`,
      answer: `(${-e * s} ; ${e * s})`, placeholder: 'Ex. : (3 ; -3)', hint1: r`Cherche d'abord pour quelles valeurs de $m$ le déterminant du système est nul.`, hint2: r`Le déterminant est $m^2 - ${s2}$. Remplace ensuite $m$ par chaque valeur et compare les deux équations.`,
      solution: r`Le déterminant est $m^2 - ${s2}$. S'il n'est pas nul, il y a une seule solution. Il est nul pour $m = ${s}$ et $m = -${s}$.

• Pour $m = ${e * s}$ : ${`les équations sont $${lin([[e * s, 'x'], [a, 'y']])} = ${c}$ et $${lin([[b, 'x'], [e * s, 'y']])} = ${d}$. La première, multipliée par $${fr(b * e, s)}$, donne la seconde : il y a une infinité de solutions.`}
• Pour $m = ${-e * s}$ : ${`les équations sont $${lin([[-e * s, 'x'], [a, 'y']])} = ${c}$ et $${lin([[b, 'x'], [-e * s, 'y']])} = ${d}$. La première, multipliée par $${fr(-b * e, s)}$, donne $${lin([[b, 'x'], [-e * s, 'y']])} = ${-d}$ : c'est incompatible avec la seconde.`}`
    });
  };
const puisMAT = () => {
    let A; do A = aleaMAT(2, 2, -2, 3); while (A.flat().filter((x) => x === 0).length > 1 || !(A[0][0] + A[1][1]) || !d2MAT(A) || !(A[0][1] || A[1][0]));
    const t = A[0][0] + A[1][1], d = d2MAT(A), n = rnd(3, 5); let a = 1, b = 0; const E = []; for (let k = 1; k < n; k++) { [a, b] = [t * a + b, -d * a]; E.push(r`$A^${k + 1} = ${lin([[a, 'A'], [b, 'I_2']])}$`); }
    if (Math.abs(a) > 300 || !a || !b) return puisMAT();
    return exo({
      title: 'Puissance par une relation du second degré', skill: 'Calculer une puissance avec un polynôme annulateur', statement: r`$A = ${mat(A)}$ vérifie $A^2 = ${lin([[t, 'A'], [-d, 'I_2']])}$. On peut donc écrire $A^${n} = aA + bI_2$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
      answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Multiplie la relation par $A$, puis remplace $A^2$ par $${lin([[t, 'A'], [-d, 'I_2']])}$. Recommence.`, hint2: r`Si $A^k = aA + bI_2$, alors $A^{k+1} = aA^2 + bA = (${lin([[t, 'a'], [1, 'b']])})A ${d > 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}a\,I_2$.`,
      solution: r`On multiplie par $A$ à chaque étape et on remplace $A^2$ :

${E.map((x) => `• ${x}`).join('\n')}

Le couple est $(${a} ; ${b})$. On évite ainsi $${n - 1}$ produits de matrices.`
    });
  };
const nilMAT = () => {
    const a = rnd(-4, 4, [0]), b = rnd(-5, 5), c = rnd(-4, 4, [0]), e = pick([1, -1]), N = [[0, a, b], [0, 0, c], [0, 0, 0]], v = a * c + e * b;
    return exo({
      title: 'Inverse avec une matrice nilpotente', skill: 'Inverser I - N quand N est nilpotente', statement: r`$N = ${mat(N)}$ vérifie $N^3 = 0$. On pose $M = I_3 ${e > 0 ? '-' : '+'} N$.

**Quel est le coefficient de $M^{-1}$ situé sur la première ligne et la troisième colonne ?**`,
      answer: String(v), placeholder: 'Un entier', hint1: r`Pense à la factorisation $1 - x^3 = (1 - x)(1 + x + x^2)$.`, hint2: e > 0 ? r`$(I_3 - N)(I_3 + N + N^2) = I_3 - N^3 = I_3$.` : r`$(I_3 + N)(I_3 - N + N^2) = I_3 + N^3 = I_3$.`,
      solution: r`$${e > 0 ? '(I_3 - N)(I_3 + N + N^2) = I_3 - N^3' : '(I_3 + N)(I_3 - N + N^2) = I_3 + N^3'} = I_3$, donc $M^{-1} = I_3 ${e > 0 ? '+' : '-'} N + N^2$.

Le seul coefficient non nul de $N^2$ est en ligne $1$, colonne $3$ : $${a} \times ${par(c)} = ${a * c}$. Celui de $N$ à cette place est $${b}$.

Le coefficient cherché est $${e > 0 ? par(b) : `-${par(b)}`} + ${par(a * c)} = ${v}$.`.replace(/\$\((-?\d+)\) \+/, '$$$1 +')
    });
  };
const diagMAT = () => {
    const a = rnd(-4, 4, [0]), n = pick([3, 3, 4]), M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 'm' : a))), S = [a, -(n - 1) * a].sort((x, y) => x - y);
    return exo({
      title: 'Valeurs qui rendent une matrice non inversible', skill: 'Déterminer quand une matrice à paramètre est inversible', statement: r`Pour deux valeurs du réel $m$, la matrice $M = ${mat(M)}$ n'est **pas** inversible.

**Donner ces deux valeurs, dans l'ordre croissant.**

*Écrire $(m_1 ; m_2)$ avec $m_1 < m_2$.*`,
      answer: `(${S.join(' ; ')})`, placeholder: 'Ex. : (-6 ; 3)', hint1: r`Ajoute toutes les lignes à la première : que remarques-tu ?`, hint2: r`La somme des lignes a tous ses coefficients égaux à $m ${pm((n - 1) * a)}$. Une autre valeur rend toutes les lignes égales.`,
      solution: r`**Méthode.** $L_1 \leftarrow L_1 + \dots + L_${n}$ donne une première ligne dont tous les coefficients valent $m ${pm((n - 1) * a)}$.

• Si $m = ${-(n - 1) * a}$, cette ligne est nulle : $M$ n'est pas inversible.
• Sinon, on la divise par $m ${pm((n - 1) * a)}$ : elle devient $(1, \dots, 1)$. On retranche $${par(a)}$ fois cette ligne aux autres : il reste une matrice triangulaire, avec $m ${pm(-a)}$ sur le reste de la diagonale. Elle n'est pas inversible si et seulement si $m = ${a}$.

Les deux valeurs sont $${S[0]}$ et $${S[1]}$.`
    });
  };
const MAT_BANQUE = [
    [r`$(AB)^\top = B^\top A^\top$`, true, r`La transposée d'un produit inverse l'ordre des facteurs.`], [r`$\text{tr}(AB) = \text{tr}(BA)$`, true, r`Les deux traces sont égales à $\displaystyle\sum_{i, j} a_{ij}b_{ji}$.`], [r`$\det(AB) = \det(BA)$`, true, r`Les deux valent $\det(A)\det(B)$.`], [r`Si $A$ est inversible et $AB = AC$, alors $B = C$.`, true, r`On multiplie à gauche par $A^{-1}$.`],
    [r`$AA^\top$ est symétrique.`, true, r`$(AA^\top)^\top = (A^\top)^\top A^\top = AA^\top$.`], [r`Si $AB = I_2$, alors $BA = I_2$.`, true, r`Pour des matrices carrées, un inverse d'un côté est un inverse des deux côtés.`], [r`Si $A^2 = 0$, alors $I_2 - A$ est inversible.`, true, r`$(I_2 - A)(I_2 + A) = I_2 - A^2 = I_2$.`],
    [r`$(A + B)^2 = A^2 + 2AB + B^2$`, false, r`On trouve $A^2 + AB + BA + B^2$. L'égalité n'est vraie que si $AB = BA$.`], [r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, false, r`Pour $A = B = ${mat([[0, 1], [0, 0]])}$, $AB = 0$.`], [r`$\det(A + B) = \det(A) + \det(B)$`, false, r`Pour $A = B = I_2$ : $\det(2I_2) = 4$, mais $1 + 1 = 2$.`], [r`$\text{tr}(AB) = \text{tr}(A)\text{tr}(B)$`, false, r`Pour $A = B = I_2$ : $2$ et $4$.`],
    [r`$(AB)^{-1} = A^{-1}B^{-1}$ si $A$ et $B$ sont inversibles.`, false, r`$(AB)^{-1} = B^{-1}A^{-1}$ : l'ordre s'inverse.`], [r`Si $A$ et $B$ sont symétriques, alors $AB$ est symétrique.`, false, r`$(AB)^\top = BA$, qui n'est pas toujours égal à $AB$.`], [r`Si $A$ et $B$ sont inversibles, alors $A + B$ est inversible.`, false, r`Pour $B = -A$, la somme est nulle.`]
  ];
const jugerMAT = () => juger({ titre: 'Calcul matriciel : juger des affirmations', competence: 'Connaître les règles du calcul matriciel', sujet: r`$A$, $B$ et $C$ sont des matrices $2 \times 2$ quelconques. Une proposition est juste si elle est vraie pour **toutes** ces matrices.`, indice: r`Teste avec $I_2$ et avec $${mat([[0, 1], [0, 0]])}$.`, indice2: r`Méfie-toi de toute règle qui utilise $AB = BA$ sans le dire.` }, MAT_BANQUE);
const erreurMAT = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : matrices et systèmes', competence: 'Repérer un calcul matriciel incorrect' }, pick([
    () => {
      const a = rnd(2, 9);
      return {
        intro: r`On cherche toutes les matrices $A$ de taille $2$ telles que $A^2 = ${a * a}I_2$.`, lignes: [r`$A^2 - ${a * a}I_2 = 0$.`, r`Comme $A$ et $I_2$ commutent, $(A - ${a}I_2)(A + ${a}I_2) = 0$.`, r`Donc $A - ${a}I_2 = 0$ ou $A + ${a}I_2 = 0$.`, r`Les seules solutions sont $${a}I_2$ et $-${a}I_2$.`], fausse: 3,
        indice: r`Essaie avec $A = ${mat([[a, 0], [0, -a]])}$.`, indice2: r`Un produit de matrices peut être nul sans qu'aucun facteur le soit.`, pourquoi: r`Pour $A = ${mat([[a, 0], [0, -a]])}$, le produit est nul, mais aucun des deux facteurs ne l'est.`, correction: r`On peut seulement conclure que les deux facteurs ne sont pas tous les deux inversibles. Il y a d'autres solutions, comme $${mat([[a, 0], [0, -a]])}$.`
      };
    },
    () => {
      const k = rnd(2, 5), n = pick([2, 3]), d = rnd(2, 6);
      return {
        intro: r`$A$ est une matrice de taille $${n}$, avec $\det(A) = ${d}$. On veut calculer $\det(${k}A^{-1})$.`, lignes: [r`$AA^{-1} = I_${n}$, donc $\det(A)\det(A^{-1}) = 1$.`, r`Donc $\det(A^{-1}) = \dfrac{1}{${d}}$.`, r`On en déduit $\det(${k}A^{-1}) = ${k}\det(A^{-1}) = ${fr(k, d)}$.`], fausse: 3,
        indice: r`Calcule $\det(${k}I_${n})$.`, indice2: r`Combien de lignes sont multipliées par $${k}$ ?`, pourquoi: r`Les $${n}$ lignes sont toutes multipliées par $${k}$ : on sort un facteur $${k}$ par ligne.`, correction: r`$\det(${k}A^{-1}) = ${k}^${n} \times \dfrac{1}{${d}} = ${fr(k ** n, d)}$.`
      };
    },
    () => {
      const a = rnd(2, 6), b = rnd(1, 6);
      return {
        intro: r`On résout le système $${sysMAT([['x + y', a], ['x - y', b]])}$`, lignes: [r`On fait en même temps $L_1 \leftarrow L_1 + L_2$ et $L_2 \leftarrow L_2 + L_1$. Le nouveau système est équivalent au premier.`, r`On obtient deux fois l'équation $2x = ${a + b}$.`, r`Donc $x = ${fr(a + b, 2)}$, et $y$ est quelconque.`], fausse: 1,
        indice: r`Le système de départ a-t-il une infinité de solutions ? Calcule son déterminant.`, indice2: r`Après la première opération, la ligne $L_1$ a changé : laquelle utilise-t-on dans la seconde ?`, pourquoi: r`Les opérations se font **l'une après l'autre**. Ici, on a remplacé les deux équations par leur somme : une information est perdue, et le système n'est plus équivalent.`, correction: r`$L_1 \leftarrow L_1 + L_2$ donne $x = ${fr(a + b, 2)}$. On garde $L_2$ telle quelle : $y = x - ${b} = ${fr(a - b, 2)}$.`
      };
    },
    () => {
      const a = rnd(2, 5);
      return {
        intro: r`$A = ${mat([[1, a], [0, 1]])}$ et $B = ${mat([[1, 0], [a, 1]])}$. On veut calculer $(AB)^{-1}$.`, lignes: [r`$A^{-1} = ${mat([[1, -a], [0, 1]])}$ et $B^{-1} = ${mat([[1, 0], [-a, 1]])}$.`, r`$(AB)^{-1} = A^{-1}B^{-1}$.`, r`Donc $(AB)^{-1} = ${mat([[1 + a * a, -a], [-a, 1]])}$.`], fausse: 2,
        indice: r`Calcule $AB$, puis multiplie par le résultat annoncé.`, indice2: r`$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I_2$.`, pourquoi: r`L'inverse d'un produit est le produit des inverses dans l'ordre **inverse**.`, correction: r`$(AB)^{-1} = B^{-1}A^{-1} = ${mat([[1, -a], [-a, 1 + a * a]])}$.`
      };
    }
  ])()));
const ordreMAT = () => pick([
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : unicité de l\'inverse', sujet: r`Soit $A$ une matrice carrée de taille $n$. On suppose que $B$ et $C$ vérifient $AB = BA = I_n$ et $AC = CA = I_n$. On veut démontrer que $B = C$.`,
      etapes: [r`On part de $B = BI_n$.`, r`On y remplace $I_n$ par $AC$ : $B = B(AC)$.`, r`Le produit est associatif, donc $B(AC) = (BA)C$.`, r`Dans cette dernière expression, $BA = I_n$. On obtient $B = I_nC = C$.`],
      retenir: r`On insère $AC$, puis on déplace les parenthèses. On ne change jamais l'ordre des facteurs.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : structure des solutions', sujet: r`Le système $AX = B$ a une solution $X_0$. On veut démontrer que ses solutions sont exactement les $X_0 + Y$, où $Y$ est solution de $AY = 0$.`,
      etapes: [r`Soit $X$ une solution. On pose $Y = X - X_0$.`, r`On calcule $AY = AX - AX_0 = B - B = 0$.`, r`Donc $Y$ est solution du système homogène, et $X = X_0 + Y$ a bien la forme annoncée.`, r`Réciproquement, soit $Y$ une solution quelconque de $AY = 0$, et $X = X_0 + Y$.`, r`Pour cette colonne $X$, $AX = AX_0 + AY = B$ : $X$ est solution. Les deux ensembles sont donc égaux.`],
      retenir: r`C'est une double inclusion : toute solution a cette forme, et tout ce qui a cette forme est solution.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : trace de AB et de BA', sujet: r`Soient $A = (a_{ij})$ et $B = (b_{ij})$ deux matrices carrées de taille $n$. On veut démontrer que $\text{tr}(AB) = \text{tr}(BA)$.`,
      etapes: [r`Le coefficient $(i, i)$ de $AB$ est $\displaystyle\sum_{k=1}^{n} a_{ik}b_{ki}$.`, r`En ajoutant ces coefficients diagonaux, $\text{tr}(AB) = \displaystyle\sum_{i=1}^{n}\sum_{k=1}^{n} a_{ik}b_{ki}$.`, r`On échange les deux sommes, qui sont finies : $\text{tr}(AB) = \displaystyle\sum_{k=1}^{n}\sum_{i=1}^{n} b_{ki}a_{ik}$.`, r`Dans ce résultat, la somme intérieure est le coefficient $(k, k)$ de $BA$.`, r`La somme de ces coefficients pour $k$ de $1$ à $n$ est la trace de $BA$ : $\text{tr}(AB) = \text{tr}(BA)$.`],
      retenir: r`On écrit les coefficients avec des indices, puis on échange deux sommes finies.`
    }),
    () => G._orderQuestion({
      titre: 'Ordonner une preuve : I - N est inversible', sujet: r`Soit $N$ une matrice carrée de taille $n$ telle que $N^p = 0$, avec $p \ge 1$. On veut démontrer que $I_n - N$ est inversible.`,
      etapes: [r`On pose $S = I_n + N + N^2 + \dots + N^{p-1}$.`, r`On multiplie cette somme par $N$ : $NS = N + N^2 + \dots + N^p$.`, r`On soustrait : $(I_n - N)S = S - NS = I_n - N^p$.`, r`Or $N^p = 0$, donc $(I_n - N)S = I_n$.`, r`Ce produit égal à $I_n$ montre que $I_n - N$ est inversible, d'inverse $S$.`],
      retenir: r`C'est la preuve de la somme géométrique, avec des matrices.`
    })
  ])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-MAT'(tier) {
      return tire(tier, {
        1: [detopMAT, coefMAT, symMAT, figMAT],
        2: [infMAT, eqMAT, figMAT, detopMAT, jugerMAT],
        3: [compMAT, discMAT, puisMAT, jugerMAT, erreurMAT, ordreMAT],
        4: [nilMAT, diagMAT, discMAT, puisMAT, ordreMAT]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-MAT"] = "61e747";
