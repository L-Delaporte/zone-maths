// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
  },
_L1rank(M) {
    const A = M.map((r) => r.slice());
    let rank = 0;
    const rows = A.length; const cols = A[0].length;
    for (let c = 0; c < cols && rank < rows; c++) {
      let p = rank;
      while (p < rows && A[p][c] === 0) p++;
      if (p === rows) continue;
      [A[rank], A[p]] = [A[p], A[rank]];
      for (let r = 0; r < rows; r++) {
        if (r !== rank && A[r][c] !== 0) {
          const f = A[r][c]; const g = A[rank][c];
          A[r] = A[r].map((x, j) => x * g - A[rank][j] * f);
        }
      }
      rank++;
    }
    return rank;
  }
});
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
const DEDICATED = {};
const nz = (a, b) => U.randNonZero(a, b);
const pm3 = (M) => `\\begin{pmatrix} ${M.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
function triangulaireRang(t, id) {
    const zero = pick([-1, -1, -1, 0, 1, 2]);
    const d = [0, 1, 2].map((k) => (k === zero ? 0 : nz(-4, 4)));
    const o = [R(-3, 3), R(-3, 3), R(-3, 3)];
    const M = [[d[0], o[0], o[1]], [0, d[1], o[2]], [0, 0, d[2]]];
    const inv = zero < 0;
    const opt = (r, i) => `Rang $${r}$ : $T$ ${i ? 'est inversible' : 'n\'est pas inversible'}`;
    const sol = inv
      ? `$T$ est échelonnée et ses coefficients diagonaux $${d[0]}$, $${d[1]}$ et $${d[2]}$ sont ses trois pivots, tous non nuls : $T$ est de rang $3$, donc **inversible**.`
      : zero === 2
        ? `$T$ est échelonnée ; sa dernière ligne est nulle et les deux autres ont des pivots non nuls ($${d[0]}$ et $${d[1]}$) : $T$ est de rang $2$, donc **non inversible**.`
        : zero === 1
          ? `Les lignes $L_2 = (0, 0, ${o[2]})$ et $L_3 = (0, 0, ${d[2]})$ sont colinéaires, avec $L_3 \\neq 0$, et $L_1$ n'est pas colinéaire à $L_3$ (son premier coefficient vaut $${d[0]} \\neq 0$). Le rang de $T$ est donc celui de $(L_1, L_3)$ : $T$ est de rang $2$, donc **non inversible**.`
          : `La première colonne de $T$ est nulle : les trois lignes appartiennent à $\\text{Vect}\\big((0, 1, 0), (0, 0, 1)\\big)$, de dimension $2$, donc le rang est au plus $2$. Les lignes $L_2 = (0, ${d[1]}, ${o[2]})$ et $L_3 = (0, 0, ${d[2]})$ ne sont pas colinéaires : $T$ est de rang $2$, donc **non inversible**.`;
    return Q(id, t, 'Rang et inversibilité d\'une matrice triangulaire 3x3', 'Lire le rang d\'une matrice triangulaire sur ses pivots',
      `Déterminer le rang de la matrice $T = ${pm3(M)}$. $T$ est-elle inversible ?`,
      opt(inv ? 3 : 2, inv),
      [[3, true], [3, false], [2, true], [2, false], [1, false]].filter(([r, i]) => !(r === (inv ? 3 : 2) && i === inv)).map(([r, i]) => opt(r, i)),
      'Le rang se lit sur une forme échelonnée ; une matrice triangulaire est inversible si et seulement si ses coefficients diagonaux sont tous non nuls.',
      `Les coefficients diagonaux de $T$ sont $${d[0]}$, $${d[1]}$ et $${d[2]}$ : regarde s'ils sont tous non nuls.`,
      sol, null);
  }
function produitTransposee(t, id) {
    let n, p;
    do { n = R(2, 6); p = R(2, 6); } while (n === p);
    const gauche = Math.random() < 0.5;
    const prod = gauche ? 'A^{T}A' : 'AA^{T}', autre = gauche ? 'AA^{T}' : 'A^{T}A', d = gauche ? p : n, e = gauche ? n : p;
    return Q(id, t, 'Produit d\'une matrice et de sa transposée', 'Utiliser les formats et la transposée d\'un produit',
      `Soit $A$ une matrice à $${n}$ lignes et $${p}$ colonnes. Quelle affirmation est vraie pour toute matrice $A$ de ce format ?`,
      `$${prod}$ est carrée d'ordre $${d}$ et symétrique`,
      [`$${prod}$ est carrée d'ordre $${e}$ et symétrique`, `$${prod} = ${autre}$`, `$${prod}$ n'est pas définie : les formats ne conviennent pas`],
      `$A^{T}$ a $${p}$ lignes et $${n}$ colonnes : regarde d'abord si le produit est défini, et son format.`,
      'Calcule ensuite la transposée de ce produit avec $(MN)^{T} = N^{T}M^{T}$.',
      `$A$ est de format $${n} \\times ${p}$ et $A^{T}$ de format $${p} \\times ${n}$, donc $${prod}$ est carrée d'ordre $${d}$. De plus, $(${prod})^{T} = ${gauche ? 'A^{T}(A^{T})^{T}' : '(A^{T})^{T}A^{T}'} = ${prod}$ : cette matrice est symétrique. Le produit $${autre}$ est d'ordre $${e}$ : il ne peut pas être égal à $${prod}$.`, null);
  }
function remplacer(q, de, vers) {
    ['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
    return q;
  }
const RETOUCHES = {
'veto-08': {
      'Rang d\'une matrice selon un paramètre': (q) => remplacer(q, /Ainsi \$\\det\(M\) = [^$]*\$ : /, 'Les trois pivots sont donc non nuls si et seulement si le dernier l\'est : ')
    }
};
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
const REMPLACES = {
'veto-08': { 'Déterminant d\'une matrice triangulaire 3x3': triangulaireRang, 'Propriétés de la transposition et matrices symétriques': produitTransposee }
};
const SOURCES = {
'veto-08': { sup: ['L1-MAT'], lyc: ['TX5'] }
};
const EXCLUDED = {
'veto-08': /^Inverse matriciel via un polynôme annulateur|^Trace d'une matrice|Cayley|polynôme annulateur/i
};
const AUTORISES = {};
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
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const col = (v) => mat(v.map((x) => [x]));
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const TRIPLET = '\n\n*Écrire un triplet, par exemple (3 ; -2 ; 0).*';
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
const mul08 = (A, B) => A.map((l) => B[0].map((_, j) => total(l.map((x, k) => x * B[k][j]))));
const coefTransition08 = () => {
    const c = suite(3, () => { let a, b; do { a = rnd(0, 8); b = rnd(0, 8); } while (a + b > 9 || a + b < 2); return [a, b, 10 - a - b]; }), i = rnd(0, 2), j = rnd(0, 2);
    if (!c[j][i]) return coefTransition08();
    const M = suite(3, (l) => suite(3, (k) => (l === i && k === j ? 'a' : nb(c[k][l] / 10)))), et = pick([['sain', 'malade', 'guéri'], ['jeune', 'adulte', 'âgé'], ['en forêt', 'en prairie', 'au bord du lac']]);
    return exo({
      title: 'Coefficient manquant d\'une matrice de transition', skill: 'Utiliser la somme des colonnes',
      statement: r`Un animal est ${et[0]} (état 1), ${et[1]} (état 2) ou ${et[2]} (état 3). Le coefficient de la ligne $i$ et de la colonne $j$ de $M$ est la probabilité de passer de l'état $j$ à l'état $i$ en une étape :

$$M = ${mat(M)}$$

**Calcule $a$.**${DEC}`, answer: txt(c[j][i] / 10), placeholder: 'Un nombre décimal',
      hint1: r`Un animal dans l'état $${j + 1}$ passe forcément dans l'un des trois états.`, hint2: r`Avec cette convention, c'est la somme de chaque **colonne** qui vaut $1$.`,
      solution: r`La colonne $${j + 1}$ contient les probabilités de passer de l'état $${j + 1}$ aux états $1$, $2$ et $3$. Leur somme vaut $1$.

Donc $a = 1 - ${suite(3).filter((l) => l !== i).map((l) => nb(c[j][l] / 10)).join(' - ')} = ${nb(c[j][i] / 10)}$. Sur une ligne, la somme n'a aucune raison de valoir $1$.`
    });
  };
const secondaires08 = () => {
    const p = rnd(3, 6), rg = rnd(1, p - 1), n = Math.max(rg, rnd(2, 5)), zero = n - rg;
    return exo({
      title: 'Compter les inconnues secondaires', skill: 'Relier rang et nombre de paramètres',
      statement: r`On échelonne un système linéaire de $${n}$ équations à $${p}$ inconnues. ${zero ? `On obtient $${rg}$ pivot${rg > 1 ? 's' : ''} et $${zero}$ équation${zero > 1 ? 's' : ''} $0 = 0$` : `On obtient $${rg}$ pivots, un par équation`}. Il n'y a pas d'équation impossible.

**Combien de paramètres faut-il pour écrire toutes les solutions ?**`, answer: String(p - rg), placeholder: 'Un entier',
      hint1: r`Chaque pivot correspond à une inconnue principale. Que sont les autres inconnues ?`, hint2: r`Nombre d'inconnues secondaires : nombre d'inconnues moins le rang.`,
      solution: r`Le rang est le nombre de pivots : $${rg}$. Il y a donc $${rg}$ inconnue${rg > 1 ? 's' : ''} principale${rg > 1 ? 's' : ''} et $${p} - ${rg} = ${p - rg}$ inconnue${p - rg > 1 ? 's' : ''} secondaire${p - rg > 1 ? 's' : ''}.

On choisit librement les inconnues secondaires : ce sont les paramètres. Le système a une infinité de solutions. Le nombre d'équations de départ, $${n}$, ne suffit pas pour conclure.`
    });
  };
const pivot08 = () => {
    const a = pick([1, 2, 3, -1, -2]), b = a * rnd(-4, 5, [0]), l1 = [a, rnd(-5, 5, [0]), rnd(-6, 9)], l2 = [b, rnd(-5, 5, [0]), rnd(-6, 9)], be = -b / a, li = ([x, y, c]) => `${poly([x, 0], 'x')} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}y = ${c}`, res = l2.map((x, i) => x + be * l1[i]);
    if (!res[1]) return pivot08();
    return exo({
      title: 'Choisir l\'opération de pivot', skill: 'Éliminer une inconnue',
      statement: r`Dans le système $\begin{cases} ${li(l1)} \\ ${li(l2)} \end{cases}$, on fait $L_2 \leftarrow L_2 + \beta L_1$ pour éliminer $x$ de la seconde équation.

La seconde équation devient $cy = d$. **Donne le triplet $(\beta ; c ; d)$.**${TRIPLET}`, answer: `(${be} ; ${res[1]} ; ${res[2]})`, placeholder: '(β ; c ; d)',
      hint1: r`Le coefficient de $x$ dans $L_2 + \beta L_1$ doit être nul.`, hint2: r`$${b} ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}\beta = 0$. Applique ensuite la même opération aux autres coefficients.`,
      solution: r`On veut $${b} ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}\beta = 0$, donc $\beta = ${be}$.

• Coefficient de $y$ : $${l2[1]} ${pm(be)} \times ${par(l1[1])} = ${res[1]}$.
• Second membre : $${l2[2]} ${pm(be)} \times ${par(l1[2])} = ${res[2]}$.

La seconde équation devient $${co(res[1])}y = ${res[2]}$. Le second membre se transforme comme le reste de la ligne.`
    });
  };
const graphe08 = (tier) => {
    const p = rnd(1, 9), q = rnd(1, 9, [p]), noms = pick([['S', 'M', 'sain', 'malade'], ['F', 'P', 'en forêt', 'en prairie'], ['E', 'D', 'éveillé', 'endormi']]), a = rnd(1, 9), s1 = (a * (10 - p) + (10 - a) * q) / 100;
    const w = 380, h = 170, xa = 110, xb = 270, y = 88, boucle = (x, s) => `<path d="M ${x + s * 18} ${y - 16} C ${x + s * 62} ${y - 62}, ${x + s * 62} ${y + 62}, ${x + s * 18} ${y + 16}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    const arc = (x1, x2, dy, c) => `<path d="M ${x1} ${y + Math.sign(dy) * 16} Q ${(x1 + x2) / 2} ${y + dy} ${x2} ${y + Math.sign(dy) * 16}" fill="none" stroke="${c}" stroke-width="2.4"/>`, pointe = (x, yy, s, c) => `<polygon points="${x},${yy} ${x - s * 11},${yy - (yy < y ? 9 : -9)} ${x - s * 12},${yy + (yy < y ? 1 : -1)}" fill="${c}"/>`;
    const fig = svg(w, h, `Graphe de transition à deux états ${noms[0]} et ${noms[1]}. De ${noms[0]} vers ${noms[1]} : ${txt(p / 10)}. De ${noms[1]} vers ${noms[0]} : ${txt(q / 10)}. Les boucles, qui restent dans le même état, ne portent pas leur probabilité`,
      boucle(xa, -1) + boucle(xb, 1) + arc(xa + 14, xb - 14, -58, BLUE) + pointe(xb - 14, y - 17, 1, BLUE) + arc(xb - 14, xa + 14, 58, RED) + pointe(xa + 14, y + 17, -1, RED) + [[xa, noms[0]], [xb, noms[1]]].map(([x, n]) => `<circle cx="${x}" cy="${y}" r="22" fill="var(--bg-card, #ffffff)" stroke="${INK}" stroke-width="2"/>` + T(x, y + 6, n, { s: 18 })).join('') + T((xa + xb) / 2, y - 44, txt(p / 10), { c: BLUE, s: 16 }) + T((xa + xb) / 2, y + 56, txt(q / 10), { c: RED, s: 16 }));
    const quoi = tier === 1 ? 'coef' : 'suiv';
    return exo({
      title: 'Lire un graphe de transition', skill: 'Passer du graphe à la matrice ou à l\'évolution',
      statement: r`Un animal est ${noms[2]} (${noms[0]}) ou ${noms[3]} (${noms[1]}). Le graphe donne les probabilités de changer d'état d'un jour au suivant.${fig}${quoi === 'coef' ? r`**Quelle est la probabilité que l'animal reste dans l'état ${pick([0, 1]) ? noms[0] + ' d\'un jour au suivant' : noms[1] + ' d\'un jour au suivant'} ?**${DEC}` : r`Aujourd'hui, $${10 * a}\,\%$ des animaux sont dans l'état ${noms[0]}. **Quelle sera la proportion d'animaux dans l'état ${noms[0]} demain ?**${DEC}`}`, answer: '', placeholder: 'Un nombre décimal',
      hint1: quoi === 'coef' ? r`Les probabilités qui partent d'un même état ont pour somme $1$.` : r`Un animal dans l'état ${noms[0]} demain y était déjà, ou il vient de ${noms[1]}.`, hint2: quoi === 'coef' ? r`L'animal reste dans son état ou le quitte.` : r`Formule des probabilités totales : pondère chaque probabilité de passage par la proportion de départ.`, solution: '',
      _: { p, q, a, s1, noms }
    });
  };
const grapheTransition08 = (tier) => {
    const e = graphe08(tier), { p, q, a, s1, noms } = e._; delete e._;
    if (tier === 1) {
      const A = e.statement.includes(`reste dans l'état ${noms[0]} `), v = (10 - (A ? p : q)) / 10;
      return Object.assign(e, { answer: txt(v), solution: r`Depuis l'état ${A ? noms[0] : noms[1]}, l'animal passe dans l'autre état avec la probabilité $${nb((A ? p : q) / 10)}$. Sinon, il reste : la probabilité est $1 - ${nb((A ? p : q) / 10)} = ${nb(v)}$.

C'est un coefficient diagonal de la matrice de transition.` });
    }
    return Object.assign(e, { answer: txt(s1), solution: r`• Reste dans l'état ${noms[0]} : $1 - ${nb(p / 10)} = ${nb((10 - p) / 10)}$, pour une proportion $${nb(a / 10)}$ des animaux.
• Passe de ${noms[1]} à ${noms[0]} : $${nb(q / 10)}$, pour une proportion $${nb((10 - a) / 10)}$.

D'après la formule des probabilités totales, la proportion demain est $${nb(a / 10)} \times ${nb((10 - p) / 10)} + ${nb((10 - a) / 10)} \times ${nb(q / 10)} = ${nb(s1)}$.` });
  };
const inverseProduit08 = () => {
    const E = () => suite(2, () => suite(2, () => rnd(-3, 4, [0]))), ok = (M) => M[0][0] * M[1][1] !== M[0][1] * M[1][0]; let A, B, R, i, j, W;
    do { A = E(); B = E(); R = mul08(B, A); W = mul08(A, B); i = rnd(0, 1); j = rnd(0, 1); } while (!ok(A) || !ok(B) || R[i][j] === W[i][j]);
    return exo({
      title: 'Inverse d\'un produit', skill: 'Utiliser (AB)⁻¹ = B⁻¹A⁻¹',
      statement: r`Deux matrices $A$ et $B$ sont inversibles, avec $A^{-1} = ${mat(A)}$ et $B^{-1} = ${mat(B)}$.

**Quel est le coefficient de $(AB)^{-1}$ situé sur la ligne $${i + 1}$ et la colonne $${j + 1}$ ?**`, answer: String(R[i][j]), placeholder: 'Un entier',
      hint1: r`Il est inutile de calculer $A$, $B$ ou $AB$.`, hint2: r`$(AB)^{-1} = B^{-1}A^{-1}$ : l'ordre est inversé.`,
      solution: r`$(AB)^{-1} = B^{-1}A^{-1}$. On multiplie la ligne $${i + 1}$ de $B^{-1}$ par la colonne $${j + 1}$ de $A^{-1}$ :

$${par(B[i][0])} \times ${par(A[0][j])} + ${par(B[i][1])} \times ${par(A[1][j])} = ${R[i][j]}$.

Avec $A^{-1}B^{-1}$, on trouverait $${W[i][j]}$ : c'est l'inverse de $BA$, pas celui de $AB$.`
    });
  };
const programmeCouple08 = () => {
    const a = rnd(1, 3), b = rnd(1, 3), x0 = rnd(1, 4), y0 = rnd(0, 3), n = rnd(2, 3), simult = Math.random() < 0.5, op = pick(['+', '-']), S = [[x0, y0]];
    for (let k = 0; k < n; k++) { const [x, y] = S[k], X = a * x + b * y, z = simult ? x : X; S.push([X, op === '+' ? z + y : z - y]); }
    const m = (c, v) => (c === 1 ? v : `${c} * ${v}`), quoi = pick(['x', 'y']);
    return exo({
      title: 'Programme : deux suites couplées', skill: 'Distinguer affectations successives et simultanées',
      statement: `On suit deux effectifs x et y.${code(['def suivre(n):', `    x = ${x0}`, `    y = ${y0}`, '    for i in range(n):'].concat(simult ? [`        x, y = ${m(a, 'x')} + ${m(b, 'y')}, x ${op} y`] : [`        x = ${m(a, 'x')} + ${m(b, 'y')}`, `        y = x ${op} y`], [`    return ${quoi}`]))}**Que renvoie \`suivre(${n})\` ?**`, answer: String(S[n][quoi === 'x' ? 0 : 1]), placeholder: 'Un entier',
      hint1: 'Fais un tableau avec x et y, et une ligne par tour de boucle.', hint2: simult ? 'Les deux membres de droite sont calculés avant l\'affectation : y utilise l\'ancienne valeur de x.' : 'La seconde ligne utilise la nouvelle valeur de x, qui vient d\'être calculée.',
      solution: r`${S.map(([x, y], k) => (k ? r`• Tour ${k} : $x = ${x}$ et $y = ${y}$` : r`• Départ : $x = ${x}$ et $y = ${y}$`)).join(' ;\n')}.

Le programme renvoie ${quoi}, soit $${S[n][quoi === 'x' ? 0 : 1]}$.

${simult ? r`Ici, l'affectation est simultanée : le programme calcule bien $U_{n+1} = MU_n$ avec $M = ${mat([[a, b], [1, op === '+' ? 1 : -1]])}$.` : r`Attention : $y$ est calculé avec le **nouveau** $x$. Ce n'est donc pas la relation $U_{n+1} = MU_n$ avec $M = ${mat([[a, b], [1, op === '+' ? 1 : -1]])}$. Pour cela, il faudrait une affectation simultanée.`}`
    });
  };
const commuter08 = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), c = rnd(-3, 3, [0]), d = rnd(-3, 3, [0]), u = rnd(-3, 3, [0, 1]), v = rnd(-4, 4, [0]), B = [[u * a + v, u * b], [u * c, u * d + v]];
    if (!B[0][0]) return commuter08();
    return exo({
      title: 'Paramètres pour que deux matrices commutent', skill: 'Traduire AB = BA par un système',
      statement: r`Soit $A = ${mat([[a, b], [c, d]])}$ et $B = ${mat([[B[0][0], 'p'], [B[1][0], 'q']])}$. **Trouve le couple $(p ; q)$ pour lequel $AB = BA$.**${COUPLE}`, answer: `(${B[0][1]} ; ${B[1][1]})`, placeholder: '(p ; q)',
      hint1: r`Calcule d'abord le coefficient en haut à gauche de $AB$ et de $BA$ : il donne $p$.`, hint2: r`En haut à gauche : $${a} \times ${par(B[0][0])} ${pm(b)} \times ${par(B[1][0])}$ pour $AB$, et $${B[0][0]} \times ${par(a)} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}p$ pour $BA$.`,
      solution: r`**En haut à gauche.** $AB$ donne $${a * B[0][0] + b * B[1][0]}$ et $BA$ donne $${a * B[0][0]} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}p$. Donc $${co(c)}p = ${b * B[1][0]}$ et $p = ${B[0][1]}$.

**En bas à gauche.** $AB$ donne $${c} \times ${par(B[0][0])} ${pm(d)} \times ${par(B[1][0])} = ${c * B[0][0] + d * B[1][0]}$ et $BA$ donne $${B[1][0]} \times ${par(a)} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}q = ${B[1][0] * a} ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}q$. Donc $q = ${B[1][1]}$.

**Contrôle.** $B = ${co(u)}A ${v < 0 ? '-' : '+'} ${co(Math.abs(v))}I_2$ : une telle matrice commute toujours avec $A$, et les deux autres coefficients sont égaux aussi.`
    });
  };
const relationPuissance08 = (tier) => {
    const p = rnd(-3, 4, [0]), q = rnd(-4, 4, [0]), a3 = [p * p + q, p * q], a4 = [p * a3[0] + a3[1], q * a3[0]], n = tier === 4 ? 4 : 3, R = n === 4 ? a4 : a3, t = (x, y) => `${x ? co(x) + 'A' : ''} ${x ? (y < 0 ? '-' : '+') : y < 0 ? '-' : ''} ${co(Math.abs(y))}I_n`.trim();
    if (!a3[0] || !R[0]) return relationPuissance08(tier);
    return exo({
      title: 'Puissances à partir d\'une relation', skill: 'Réduire une puissance grâce à une relation',
      statement: r`Une matrice carrée $A$ vérifie $A^2 = ${t(p, q)}$. Alors $A^${n} = \alpha A + \beta I_n$. **Donne le couple $(\alpha ; \beta)$.**${COUPLE}`, answer: `(${R[0]} ; ${R[1]})`, placeholder: '(α ; β)',
      hint1: r`Écris $A^3 = A \times A^2$ et développe.`, hint2: r`Dès qu'un $A^2$ apparaît, remplace-le par $${t(p, q)}$.`,
      solution: r`$A^3 = A \times A^2 = ${co(p)}A^2 ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}A = ${co(p)}(${t(p, q)}) ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}A = ${t(...a3)}$.${n === 4 ? r`

$A^4 = A \times A^3 = ${co(a3[0])}A^2 ${a3[1] < 0 ? '-' : '+'} ${co(Math.abs(a3[1]))}A = ${t(...a4)}$.` : ''}

Donc $(\alpha ; \beta) = (${R[0]} ; ${R[1]})$. Toutes les puissances de $A$ s'écrivent ainsi : on peut les étudier avec deux suites de nombres.`
    });
  };
const etatStable08 = () => {
    const k = pick([[2, 1, 2], [5, 2, 3], [4, 1, 5], [5, 4, 1], [10, 4, 6], [10, 5, 5], [8, 2, 10], [4, 2, 4], [10, 2, 8], [5, 1, 4]]), S = total(k), pr = k.map((x) => 1 / x), i = rnd(0, 2), M = [[1 - pr[0], 0, pr[2]], [pr[0], 1 - pr[1], 0], [0, pr[1], 1 - pr[2]]], c = pick([['susceptible', 'infecté', 'immunisé'], ['œuf', 'larve', 'adulte']]);
    const F = (n) => (n === 1 ? '1' : fr(1, n)), D = (n) => (n === 1 ? '0' : fr(n - 1, n)), MM = [[D(k[0]), 0, F(k[2])], [F(k[0]), D(k[1]), 0], [0, F(k[1]), D(k[2])]], lettre = ['x', 'y', 'z'][i];
    if (c[0] === 'œuf') c.fin = 'Un adulte disparu est remplacé par un œuf.'; else c.fin = 'L\'immunité finit par disparaître.';
    return exo({
      title: 'État stable d\'un cycle à trois états', skill: 'Résoudre MU = U avec une somme égale à 1',
      statement: r`Un animal passe par trois états, dans cet ordre : $1$ (${c[0]}), $2$ (${c[1]}), $3$ (${c[2]}), puis retour à l'état $1$. ${c.fin} La matrice de transition, en colonnes, est

$$M = ${mat(MM)}$$

L'état stable est $U = ${col(['x', 'y', 'z'])}$, avec $MU = U$ et $x + y + z = 1$. **Calcule $${lettre}$.**${IRR}`, answer: qa(k[i], S), placeholder: 'Fraction irréductible',
      hint1: r`Écris les équations de $MU = U$ : chacune dit que les entrées dans un état compensent les sorties.`, hint2: r`On trouve $${fr(1, k[0])}x = ${fr(1, k[1])}y = ${fr(1, k[2])}z$. Exprime tout avec une seule inconnue.`.replace(/= 1y/, '= y').replace(/= 1z/, '= z'),
      solution: r`$MU = U$ équivaut à l'égalité des passages : $${fr(1, k[0])}x = ${fr(1, k[1])}y = ${fr(1, k[2])}z$. On note $t$ cette valeur commune : $x = ${co(k[0])}t$, $y = ${co(k[1])}t$, $z = ${co(k[2])}t$.

La somme vaut $1$ : $${S}t = 1$, donc $t = ${fr(1, S)}$ et $${lettre} = ${fr(k[i], S)}$.

**Interprétation.** À l'équilibre, la proportion dans un état est proportionnelle au temps moyen passé dans cet état : $${k[0]}$, $${k[1]}$ et $${k[2]}$ étapes.`.replace(/= 1y/, '= y').replace(/= 1z/, '= z')
    });
  };
const retrouver08 = () => {
    let al, be, a, b; do { al = rnd(1, 9); be = rnd(1, 9, [al]); a = rnd(1, 9); b = al * a + be * (10 - a); } while (b % 5 || b > 95);
    const quoi = pick(['be', 'al']);
    return exo({
      title: 'Retrouver une probabilité de transition', skill: 'Exploiter une relation de transition à l\'envers',
      statement: r`D'une semaine à la suivante, un animal sain reste sain avec la probabilité $${quoi === 'be' ? nb(al / 10) : 'p'}$, et un animal malade guérit avec la probabilité $${quoi === 'be' ? 'p' : nb(be / 10)}$.

Une semaine donnée, $${10 * a}\,\%$ des animaux sont sains. La semaine suivante, ils sont $${b}\,\%$. **Calcule $p$.**${DEC}`, answer: txt((quoi === 'be' ? be : al) / 10), placeholder: 'Un nombre décimal',
      hint1: r`Écris la proportion d'animaux sains la semaine suivante avec la formule des probabilités totales.`, hint2: quoi === 'be' ? r`$${nb(a / 10)} \times ${nb(al / 10)} + ${nb((10 - a) / 10)}\,p = ${nb(b / 100)}$.` : r`$${nb(a / 10)}\,p + ${nb((10 - a) / 10)} \times ${nb(be / 10)} = ${nb(b / 100)}$.`,
      solution: quoi === 'be' ? r`Les animaux sains viennent des sains restés sains et des malades guéris :

$${nb(a / 10)} \times ${nb(al / 10)} + ${nb((10 - a) / 10)}\,p = ${nb(b / 100)}$, donc $${nb((10 - a) / 10)}\,p = ${nb(b / 100)} - ${nb(a * al / 100)} = ${nb((10 - a) * be / 100)}$.

On obtient $p = ${nb(be / 10)}$, qui est bien compris entre $0$ et $1$.` : r`Les animaux sains viennent des sains restés sains et des malades guéris :

$${nb(a / 10)}\,p + ${nb((10 - a) / 10)} \times ${nb(be / 10)} = ${nb(b / 100)}$, donc $${nb(a / 10)}\,p = ${nb(b / 100)} - ${nb((10 - a) * be / 100)} = ${nb(a * al / 100)}$.

On obtient $p = ${nb(al / 10)}$, qui est bien compris entre $0$ et $1$.`
    });
  };
const VRAI08 = [
    [r`Si $AB = I_n$, avec $A$ et $B$ carrées de taille $n$, alors $B = A^{-1}$.`, r`Pour des matrices carrées, une seule des deux égalités suffit.`],
    [r`Un système homogène de $2$ équations à $3$ inconnues a une infinité de solutions.`, r`Il a au moins la solution nulle, et au moins une inconnue secondaire : le rang est au plus $2$.`],
    [r`Si $A$ est inversible et $AB = AC$, alors $B = C$.`, r`On multiplie à gauche par $A^{-1}$.`],
    [r`Pour toutes matrices carrées $A$ et $B$ de même taille, $(AB)^{T} = B^{T}A^{T}$.`, r`La transposition inverse l'ordre du produit.`],
    [r`Une matrice triangulaire est inversible si et seulement si aucun de ses coefficients diagonaux n'est nul.`, r`Le système associé est échelonné : il faut un pivot par ligne.`],
    [r`Si $A^2 - 3A + 2I_n = 0$, alors $A$ est inversible.`, r`$A(3I_n - A) = 2I_n$, donc $A^{-1} = \dfrac{1}{2}(3I_n - A)$.`]
  ];
const FAUX08 = [
    [r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, r`Pour $A = ${mat([[0, 1], [0, 0]])}$, $A^2 = 0$, mais $A \neq 0$.`],
    [r`Pour toutes matrices carrées $A$ et $B$ de même taille, $(A + B)^2 = A^2 + 2AB + B^2$.`, r`$(A + B)^2 = A^2 + AB + BA + B^2$ : il faut $AB = BA$.`],
    [r`Si $AB = AC$ avec $A \neq 0$, alors $B = C$.`, r`Il faut $A$ inversible, pas seulement non nulle.`],
    [r`La somme de deux matrices inversibles est inversible.`, r`$I_n + (-I_n) = 0$, qui n'est pas inversible.`],
    [r`Un système de $3$ équations à $3$ inconnues a toujours une unique solution.`, r`Il faut un rang égal à $3$. Avec deux équations contradictoires, il n'y a aucune solution.`],
    [r`Si $A$ et $B$ sont inversibles, $(AB)^{-1} = A^{-1}B^{-1}$.`, r`L'ordre s'inverse : $(AB)^{-1} = B^{-1}A^{-1}$.`]
  ];
const juger08 = () => juger({
    titre: 'Matrices et systèmes : juger des affirmations', competence: 'Distinguer calcul matriciel et calcul numérique', sujet: r`$A$, $B$ et $C$ sont des matrices carrées de même taille $n \ge 2$.`,
    vrais: VRAI08, faux: FAUX08, indice: 'Une règle vraie pour les nombres peut être fausse pour les matrices : l\'ordre compte, et on ne divise pas.', indice2: r`Teste avec $${mat([[0, 1], [0, 0]])}$ et avec $I_n$ et $-I_n$.`
  });
const ordre08 = () => pick([
    () => preuve({
      titre: 'l\'inverse d\'un produit', sujet: r`$A$ et $B$ sont deux matrices inversibles de taille $n$. On veut démontrer que $AB$ est inversible, d'inverse $B^{-1}A^{-1}$.`,
      etapes: [
        r`$A$ et $B$ sont inversibles, donc la matrice $C = B^{-1}A^{-1}$ existe. On calcule $(AB)C$.`,
        r`Par associativité, $(AB)C = A(BB^{-1})A^{-1}$.`,
        r`Les deux facteurs du milieu se simplifient : il reste $A\,I_n\,A^{-1} = AA^{-1}$.`,
        r`Ce dernier produit est égal à $I_n$, donc $(AB)C = I_n$.`,
        r`Pour des matrices carrées, cette égalité suffit : $AB$ est inversible, et son inverse est $C$.`
      ],
      retenir: r`Pour prouver qu'une matrice est l'inverse d'une autre, on calcule leur produit.`
    }),
    () => preuve({
      titre: 'une matrice de carré nul', sujet: r`$A$ est une matrice carrée non nulle telle que $A^2 = 0$. On veut démontrer que $A$ n'est pas inversible.`,
      etapes: [
        r`On raisonne par l'absurde : on suppose que $A^{-1}$ existe.`,
        r`On multiplie l'égalité $A^2 = 0$ à gauche par cette matrice $A^{-1}$ : $A^{-1}A^2 = 0$.`,
        r`Or $A^{-1}A^2 = (A^{-1}A)A = A$. On obtient donc $A = 0$.`,
        r`Cela contredit l'hypothèse : $A$ est non nulle. Donc $A$ n'est pas inversible.`
      ],
      retenir: r`Pour des nombres, $a^2 = 0$ entraîne $a = 0$. Pour des matrices, c'est faux, et cette preuve montre ce qui bloque.`
    }),
    () => preuve({
      titre: 'une formule pour Aⁿ', sujet: r`Une matrice $A$ vérifie $A^2 = 3A$. On veut démontrer par récurrence que $A^n = 3^{n-1}A$ pour tout $n \ge 1$.`,
      etapes: [
        r`**Initialisation.** Pour $n = 1$, $3^0A = A$ : la formule est vraie.`,
        r`**Hérédité.** On fixe $n \ge 1$ tel que $A^n = 3^{n-1}A$. On écrit $A^{n+1} = A^n \times A$.`,
        r`On utilise l'hypothèse de récurrence : $A^{n+1} = 3^{n-1}A \times A = 3^{n-1}A^2$.`,
        r`On remplace alors $A^2$ par $3A$ : $A^{n+1} = 3^{n-1} \times 3A = 3^nA$.`,
        r`C'est la formule au rang $n + 1$. Par récurrence, elle est vraie pour tout $n \ge 1$.`
      ],
      retenir: r`Dans l'hérédité, on fait apparaître $A^n$, on applique l'hypothèse, puis on utilise la relation donnée sur $A^2$.`
    })
  ])();
const erreurInverse08 = () => {
    let a, b, c, d, D; do { a = rnd(-3, 5); b = rnd(-4, 4, [0]); c = rnd(-4, 4, [0]); d = rnd(-3, 5); D = a * d - b * c; } while (!D || Math.abs(D) > 6 || !(a * d + b * c) || a === d || !a || !d);
    const x = rnd(-3, 4), y = rnd(-3, 4, [0]), Y = [a * x + b * y, c * x + d * y], faux = pick([1, 2, 3]), D1 = faux === 1 ? a * d + b * c : D, C = faux === 2 ? pick([[[a, -b], [-c, d]], [[d, b], [c, a]]]) : [[d, -b], [-c, a]], X = [C[0][0] * Y[0] + C[0][1] * Y[1], C[1][0] * Y[0] + C[1][1] * Y[1]];
    const Xf = faux === 3 ? [C[0][0] * Y[0] + C[1][0] * Y[1], C[0][1] * Y[0] + C[1][1] * Y[1]] : X;
    if (faux === 3 && (Xf[0] === X[0] && Xf[1] === X[1])) return erreurInverse08();
    if (faux === 2 && X[0] === D * x && X[1] === D * y) return erreurInverse08();
    return G._errorQuestion({
      sujet: 'résoudre AX = Y avec un inverse', competence: 'Contrôler un calcul d\'inverse',
      intro: r`Un étudiant résout $AX = Y$ avec $A = ${mat([[a, b], [c, d]])}$ et $Y = ${col(Y)}$.`,
      lignes: [r`$\det A = ${D1} \neq 0$, donc $A$ est inversible.`, r`$A^{-1} = ${fr(1, D1)}${mat(C)}$`, r`$X = A^{-1}Y = ${col([fr(Xf[0], D1), fr(Xf[1], D1)])}$`],
      fausse: faux, pourquoi: { 1: r`$\det A = ${a} \times ${par(d)} - ${par(b)} \times ${par(c)} = ${D}$ : on soustrait le second produit.`, 2: r`Il faut échanger les coefficients diagonaux **et** changer le signe des deux autres : la matrice est $${mat([[d, -b], [-c, a]])}$.`, 3: r`Chaque coordonnée de $X$ s'obtient avec une **ligne** de $A^{-1}$, pas avec une colonne.` }[faux],
      correction: r`$\det A = ${D}$, $A^{-1} = ${fr(1, D)}${mat([[d, -b], [-c, a]])}$, donc $X = ${col([x, y])}$. On vérifie que $AX = Y$.`,
      indice: r`Contrôle le déterminant, puis vérifie que $A \times A^{-1} = I_2$.`, indice2: r`Pour $A = ${mat([['a', 'b'], ['c', 'd']])}$ : $A^{-1} = \dfrac{1}{ad - bc}${mat([['d', '-b'], ['-c', 'a']])}$.`
    }, 'veto-08', 3);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-08'(tier) {
      return tire(tier, { 1: [coefTransition08, secondaires08, pivot08, grapheTransition08], 2: [grapheTransition08, inverseProduit08, programmeCouple08, commuter08, juger08], 3: [relationPuissance08, retrouver08, commuter08, juger08, ordre08, erreurInverse08], 4: [etatStable08, relationPuissance08, ordre08, retrouver08] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-08"] = "7f5dd9";
