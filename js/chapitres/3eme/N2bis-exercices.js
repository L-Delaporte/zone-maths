// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN2bis(tier = 1, mastery = 0) {
    return this._h3a_run('N2bis', tier, mastery, {
      1: ['L', 'fill1', 'gcd1', 'check1', 'mono2'],
      2: ['L', 'sq2', 'mental2', 'inv2'],
      3: ['L', 'whole3', 'fac3', 'diff3', 'hid3'],
      4: ['L', 'solve4', 'brevet4', 'hidden4']
    });
  },
_h3a_N2bis_fill1(t) {
    // Factorisation par un facteur imposé (parfois négatif) ; saisie de la forme factorisée.
    let k, a, b;
    do { k = this.randInt(2, 9) * (this.randInt(1, 3) === 1 ? -1 : 1); a = this.randInt(1, 9); b = this.randInt(-9, 9, [0]); } while (this.gcd(a, Math.abs(b)) !== 1);
    const E = this.formatPoly([k * a, k * b]), R = this.formatPoly([a, b]);
    return {
      title: k > 0 ? 'Factoriser par un nombre donné' : 'Factoriser par un nombre négatif',
      statement: `Factoriser l'expression $${E}$ en mettant $${k}$ en facteur.\n**Écrire la forme factorisée.**`,
      answer: `${k}(${R})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: `Écris chaque terme comme un produit $${k} \\times \\ldots$ : divise chacun des deux termes par $${k}$${k < 0 ? ', en faisant attention aux signes' : ''}.`,
      hint2: "Rappel : factoriser, c'est utiliser $ka + kb = k(a + b)$ « de droite à gauche ». Le signe de chaque terme fait partie de ce qu'on met dans la parenthèse.",
      solution: `$${this.formatCoef(k * a)}x = ${this._h3a_p(k)} \\times ${this.formatCoef(a)}x$ et $${k * b} = ${this._h3a_p(k)} \\times ${this._h3a_p(b)}$, donc $$${E} = ${k}(${R})$$\n**Vérification** : en développant $${k}(${R})$ on retrouve l'expression de départ.`,
      _v: { k: '3N2bis.fill1', k2: k, a, b }
    };
  },
_h3a_N2bis_gcd1(t) {
    let k, a, b;
    do { k = this.randInt(2, 12); a = this.randInt(2, 9); b = this.randInt(2, 11); } while (this.gcd(a, b) !== 1);
    const s = this.randChoice([1, -1]);
    const E = this.formatPoly([k * a, s * k * b]), R = this.formatPoly([a, s * b]);
    return {
      title: 'Factoriser au maximum par un nombre',
      statement: `Factoriser **au maximum** l'expression $${E}$.\n**Écrire la forme factorisée.**`,
      answer: `${k}(${R})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: 'Liste les diviseurs du coefficient de $x$ et ceux du terme constant (sans tenir compte du signe), puis mets en facteur le plus grand diviseur commun.',
      hint2: "Rappel : factoriser au maximum par un nombre, c'est mettre en facteur le plus grand diviseur commun des coefficients ; dans la parenthèse, les coefficients restants n'ont plus de diviseur commun autre que 1.",
      solution: `$${k * a} = ${k} \\times ${a}$ et $${k * b} = ${k} \\times ${b}$, avec ${a} et ${b} sans diviseur commun autre que 1.\n**Conclusion** : $$${E} = ${k}(${R})$$`,
      _v: { k: '3N2bis.gcd1', m: k * a, n: k * b, s }
    };
  },
_h3a_N2bis_check1(t) {
    let k, a, b;
    do { k = this.randInt(2, 9); a = this.randInt(1, 6); b = this.randInt(2, 9); } while (this.gcd(a, b) !== 1);
    const s = this.randChoice([1, -1]);
    const left = this.formatPoly([k * a, s * k * b]);
    const err = this.randChoice([0, 0, 0, 1, 2, 3]); // vrai une fois sur deux
    let right, ok, why;
    if (err === 0) { right = `${k}(${this.formatPoly([a, s * b])})`; ok = true; why = `En développant : $${k} \\times ${this.formatCoef(a)}x = ${this.formatCoef(k * a)}x$ et $${k} \\times ${this._h3a_p(s * b)} = ${s * k * b}$ : on retrouve bien l'expression.`; }
    else if (err === 1) { right = `${k}(${this.formatPoly([a, s * k * b])})`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, s * k * k * b])}$ et non $${left}$ : le terme constant n'a pas été divisé par $${k}$.`; }
    else if (err === 2) { right = `${k}(${this.formatPoly([a, -s * b])})`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, -s * k * b])}$ : il y a une erreur de signe.`; }
    else { right = `${k}(${this.formatPoly([a, s * b])}) + ${k}`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, s * k * b + k])}$ et non $${left}$ ; de plus, ce n'est pas un produit.`; }
    return {
      title: 'Vrai ou faux : contrôler une factorisation',
      statement: `Un élève affirme que, pour tout nombre $x$ :\n$$${left} = ${right}$$\n**Sa factorisation est-elle correcte ?** Répondre par vrai ou faux.`,
      answer: ok ? 'vrai' : 'faux',
      placeholder: 'vrai ou faux',
      hint1: 'Pour contrôler une factorisation, développe le membre de droite et compare avec le membre de gauche. Vérifie aussi que le résultat est bien un produit.',
      hint2: "Rappel : une factorisation transforme une somme en produit ; on la vérifie toujours en redéveloppant : $k(a + b) = ka + kb$.",
      solution: `${why}\n**Conclusion** : ${ok ? '**vrai**, la factorisation est correcte.' : `**faux**. La bonne factorisation est $${left} = ${k}(${this.formatPoly([a, s * b])})$.`}`,
      _v: { k: '3N2bis.check1', err }
    };
  },
_h3a_N2bis_sq2(t) {
    let m, p;
    do { m = this.randInt(1, 9); p = this.randInt(1, 12); } while (this.gcd(m, p) !== 1); // factorisation complète
    const fc = this.formatCoef(m);
    const lhs = `${m * m === 1 ? '' : m * m}x^2 - ${p * p}`;
    return {
      title: 'Factoriser une différence de deux carrés',
      statement: `Factoriser complètement l'expression $${lhs}$.\n**Écrire la forme factorisée.**`,
      answer: `(${fc}x-${p})(${fc}x+${p})`,
      answerType: 'factorisation',
      hint1: `Écris chacun des deux termes $${m * m === 1 ? '' : m * m}x^2$ et $${p * p}$ comme le carré d'une expression.`,
      hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$.",
      solution: `$${m * m === 1 ? '' : m * m}x^2 = (${fc}x)^2$ et $${p * p} = ${p}^2$, donc $$${lhs} = (${fc}x - ${p})(${fc}x + ${p})$$`,
      _v: { k: '3N2bis.sq2', m, p }
    };
  },
_h3a_N2bis_mental2(t) {
    const s = this.randChoice([20, 40, 60, 80, 100, 120, 200]);
    const d = this.randInt(1, 9);
    const a = s / 2 + d, b = s / 2 - d;
    return {
      title: 'Calcul astucieux par factorisation',
      statement: `Sans calculatrice, en factorisant, calculer :\n$$${a}^2 - ${b}^2$$`,
      answer: `${a * a - b * b}`,
      hint1: `Ne calcule pas les deux carrés : factorise d'abord $${a}^2 - ${b}^2$ en un produit de deux facteurs simples.`,
      hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$.",
      solution: `$$${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b}) = ${a - b} \\times ${a + b} = ${this.formatThousands(a * a - b * b)}$$\n**Conclusion** : le résultat est $${this.formatThousands(a * a - b * b)}$.`,
      _v: { k: '3N2bis.mental', a, b }
    };
  },
_h3a_N2bis_mono2(t) {
    let k, a, b;
    do { k = this.randInt(2, 9); a = this.randInt(1, 7); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
    const s = this.randChoice([1, -1]);
    const e = `${this.formatCoef(k * a)}x^2 ${s > 0 ? '+' : '-'} ${k * b}x`;
    const R = this.formatPoly([a, s * b]);
    return {
      title: 'Factoriser au maximum par $kx$',
      statement: `Factoriser **au maximum** l'expression $${e}$.\n**Écrire la forme factorisée.**`,
      answer: `${k}x(${R})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: 'Le facteur commun contient la lettre $x$ (présente dans les deux termes) et le plus grand diviseur commun des deux coefficients.',
      hint2: "Rappel : $x^2 = x \\times x$ ; pour factoriser au maximum, on met en facteur le plus grand diviseur commun des coefficients et la plus grande puissance de $x$ commune.",
      solution: `$${this.formatCoef(k * a)}x^2 = ${k}x \\times ${this.formatCoef(a)}x$ et $${k * b}x = ${k}x \\times ${b}$, donc $$${e} = ${k}x(${R})$$`,
      _v: { k: '3N2bis.mono2', m: k * a, n: k * b, s }
    };
  },
_h3a_N2bis_inv2(t) {
    // Différence de carrés « inversée » : p² − m²x² (le terme en x² est soustrait).
    let m, p;
    do { m = this.randInt(1, 9); p = this.randInt(2, 12); } while (this.gcd(m, p) !== 1); // factorisation complète
    const fc = this.formatCoef(m);
    const lhs = `${p * p} - ${m * m === 1 ? '' : m * m}x^2`;
    return {
      title: 'Différence de carrés : le carré en $x$ est soustrait',
      statement: `Factoriser complètement l'expression :\n$$K = ${lhs}$$\n**Écrire la forme factorisée.**`,
      answer: `(${p}-${fc}x)(${p}+${fc}x)`,
      answerType: 'factorisation',
      hint1: `Ici c'est le terme en $x^2$ qui est soustrait : écris $${p * p}$ et $${m * m === 1 ? '' : m * m}x^2$ comme des carrés, en gardant leur ordre.`,
      hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$ ; ici $a$ est le nombre et $b$ le terme en $x$. Attention : $b^2 - a^2$ n'est pas égal à $a^2 - b^2$.",
      solution: `$${p * p} = ${p}^2$ et $${m * m === 1 ? '' : m * m}x^2 = (${fc}x)^2$, donc $$K = ${p}^2 - (${fc}x)^2 = (${p} - ${fc}x)(${p} + ${fc}x)$$\nAttention : $(${fc}x - ${p})(${fc}x + ${p}) = ${m * m === 1 ? '' : m * m}x^2 - ${p * p}$ est l'opposé de $K$.`,
      _v: { k: '3N2bis.inv2', m, p }
    };
  },
_h3a_N2bis_fac3(t) {
    let a, b, c, d, e, f, s, m, p;
    do {
      a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 6); d = this.randInt(-9, 9, [0]); e = this.randInt(1, 6); f = this.randInt(-9, 9, [0]);
      s = this.randChoice([1, -1]);
      m = c + s * e; p = d + s * f;
    } while (this.gcd(a, Math.abs(b)) !== 1 || m <= 0 || p === 0 || this.gcd(m, Math.abs(p)) !== 1 || (c === e && d === f));
    const F = `(${this.formatPoly([a, b])})`, G = `(${this.formatPoly([c, d])})`, H = `(${this.formatPoly([e, f])})`;
    // Le facteur commun n'est pas toujours écrit en premier : on varie sa position dans chaque terme.
    const pos = this.randInt(0, 3);
    const T1 = pos & 1 ? `${G}${F}` : `${F}${G}`, T2 = pos & 2 ? `${H}${F}` : `${F}${H}`;
    return {
      title: s > 0 ? 'Facteur commun parenthèse (somme)' : 'Facteur commun parenthèse (différence)',
      statement: `Factoriser complètement l'expression :\n$$E = ${T1} ${s > 0 ? '+' : '-'} ${T2}$$\n**Écrire la forme factorisée.**`,
      answer: `${F}(${this.formatPoly([m, p])})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: (pos ? `Le facteur commun $${F}$ n'est pas toujours écrit en premier : repère-le dans chaque terme. ` : '') + (s > 0 ? `Mets $${F}$ en facteur, puis réduis ce qui reste entre crochets.` : `Mets $${F}$ en facteur ; attention, le signe « − » change tous les signes de la seconde parenthèse dans le crochet.`),
      hint2: "Rappel : $k \\times A + k \\times B = k(A + B)$ et $k \\times A - k \\times B = k(A - B)$, même quand $k$ est une parenthèse, et quel que soit l'ordre des facteurs ($A \\times k = k \\times A$).",
      solution: `**Étape 1** : $$E = ${F}\\left[${G} ${s > 0 ? '+' : '-'} ${H}\\right]$$\n**Étape 2** : $$E = ${F}(${this.formatPoly([c, d])} ${s * e > 0 ? '+' : '-'} ${this.formatPoly([e, s * f]).replace(/^-/, '')})$$ donc $$E = ${F}(${this.formatPoly([m, p])})$$`,
      _v: { k: '3N2bis.fac3', a, b, c, d, e: s * e, f: s * f }
    };
  },
_h3a_N2bis_diff3(t) {
    const a = this.randInt(-9, 9, [0]), b = this.randInt(1, 9, [Math.abs(a)]);
    const p = a - b, q = a + b;
    const A = this.formatPoly([1, a]);
    return {
      title: 'Différence de carrés avec une parenthèse',
      statement: `Factoriser complètement l'expression :\n$$F = (${A})^2 - ${b * b}$$\n**Écrire la forme factorisée (réduire chaque facteur).**`,
      answer: `(${this.formatPoly([1, p])})(${this.formatPoly([1, q])})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: `Écris $${b * b}$ comme un carré : $F$ est alors de la forme $A^2 - B^2$ avec $A = ${A}$.`,
      hint2: "Rappel : $A^2 - B^2 = (A - B)(A + B)$, où $A$ peut être une expression entière entre parenthèses.",
      solution: `$${b * b} = ${b}^2$ donc $$F = \\left[(${A}) - ${b}\\right]\\left[(${A}) + ${b}\\right] = (${this.formatPoly([1, p])})(${this.formatPoly([1, q])})$$`,
      _v: { k: '3N2bis.diff3', a, b }
    };
  },
_h3a_N2bis_hid3(t) {
    let a, b, c, d, s;
    do {
      a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(2, 6); d = this.randInt(-9, 9, [0, 1, -1]);
      s = this.randChoice([1, -1]);
    } while (this.gcd(a, Math.abs(b)) !== 1 || this.gcd(c, Math.abs(d + s)) !== 1);
    const F = `(${this.formatPoly([a, b])})`, G = `(${this.formatPoly([c, d])})`;
    const p = d + s;
    // Trois dispositions : F·G ± F, G·F ± F, et (pour une somme) F + F·G.
    const lay = s > 0 ? this.randInt(0, 2) : this.randInt(0, 1);
    const expr = lay === 2 ? `${F} + ${F}${G}` : `${lay === 1 ? G + F : F + G} ${s > 0 ? '+' : '-'} ${F}`;
    const step = lay === 2 ? `${F} \\times 1 + ${F}${G} = ${F}\\left[1 + ${this.formatPoly([c, d])}\\right]` : `${lay === 1 ? G + F : F + G} ${s > 0 ? '+' : '-'} ${F} \\times 1 = ${F}\\left[${this.formatPoly([c, d])} ${s > 0 ? '+' : '-'} 1\\right]`;
    return {
      title: 'Facteur commun : le « 1 » caché',
      statement: `Factoriser complètement l'expression :\n$$G = ${expr}$$\n**Écrire la forme factorisée.**`,
      answer: `${F}(${this.formatPoly([c, p])})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: `Le terme réduit à $${F}$ peut s'écrire $${F} \\times 1$ : mets $${F}$ en facteur.`,
      hint2: "Rappel : $k \\times A + k = k \\times A + k \\times 1 = k(A + 1)$. Ne fais pas « disparaître » le terme qui ne contient que le facteur commun.",
      solution: `$$G = ${step} = ${F}(${this.formatPoly([c, p])})$$`,
      _v: { k: '3N2bis.hid', a, b, c, d, s }
    };
  },
_h3a_N2bis_whole3(t) {
    // Factorisation complète sans forme imposée : saisie de l'expression factorisée entière.
    // E = T1 ± T2 où chaque terme contient le facteur commun F = (ax + b), écrit en premier ou en second.
    const kind = this.randChoice(['sum', 'diff', 'one', 'sq']);
    let a, b, c, d, e, f, s, sqFirst, U, W, m, p;
    do {
      a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]);
      c = this.randInt(1, 6); d = this.randInt(-9, 9, [0]); e = this.randInt(1, 6); f = this.randInt(-9, 9, [0]);
      s = kind === 'sum' ? 1 : kind === 'diff' ? -1 : this.randChoice([1, -1]);
      sqFirst = this.randChoice([true, false]);
      // Reste dans le crochet : U + s × W
      if (kind === 'sum' || kind === 'diff') { U = [c, d]; W = [e, f]; }
      else if (kind === 'one') { U = [c, d]; W = [0, 1]; }
      else { U = sqFirst ? [a, b] : [c, d]; W = sqFirst ? [c, d] : [a, b]; }
      m = U[0] + s * W[0]; p = U[1] + s * W[1];
    } while (this.gcd(a, Math.abs(b)) !== 1 || m <= 0 || p === 0 || this.gcd(m, Math.abs(p)) !== 1 || (U[0] === W[0] && U[1] === W[1]) || (c === a && d === b));
    const fp = x => this.formatPoly(x);
    const F = `(${fp([a, b])})`, G = `(${fp([c, d])})`, H = `(${fp([e, f])})`;
    const op = s > 0 ? '+' : '-';
    const side = (X) => (this.randChoice([true, false]) ? `${F}${X}` : `${X}${F}`);
    let expr;
    if (kind === 'sum' || kind === 'diff') expr = `${side(G)} ${op} ${side(H)}`;
    else if (kind === 'one') expr = `${side(G)} ${op} ${F}`;
    else expr = sqFirst ? `${F}^2 ${op} ${side(G)}` : `${side(G)} ${op} ${F}^2`;
    const R = [m, p];
    const left = kind === 'sq' ? (sqFirst ? `${F}` : `${G}`) : `${G}`;
    const right = kind === 'one' ? '1' : kind === 'sq' ? (sqFirst ? `${G}` : `${F}`) : `${H}`;
    return {
      title: 'Factoriser complètement (forme non donnée)',
      statement: `Factoriser complètement l'expression :\n$$E = ${expr}$$\n**Écrire la forme factorisée de $E$.**`,
      answer: `${F}(${fp(R)})`.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: `Repère la parenthèse présente dans les deux termes (elle n'est pas forcément écrite en premier), mets-la en facteur, puis réduis ce qui reste dans le crochet.`,
      hint2: kind === 'one' ? "Rappel : $k \\times A - k = k \\times A - k \\times 1 = k(A - 1)$ : le terme qui ne contient que le facteur commun laisse un « 1 » dans le crochet."
        : kind === 'sq' ? "Rappel : $k^2 = k \\times k$, donc $k^2 + k \\times A = k(k + A)$ : il reste une copie du facteur commun dans le crochet."
        : "Rappel : $k \\times A + k \\times B = k(A + B)$ et $k \\times A - k \\times B = k(A - B)$ ; le « − » devant la seconde parenthèse change tous ses signes.",
      solution: `**Étape 1** : $${F}$ est le facteur commun${kind === 'sq' ? ` (car $${F}^2 = ${F}${F}$)` : kind === 'one' ? ` (car $${F} = ${F} \\times 1$)` : ''}, donc $$E = ${F}\\left[${left} ${op} ${right}\\right]$$\n**Étape 2** : on réduit le crochet : $$E = ${F}(${fp(R)})$$\n**Conclusion** : $E = ${F}(${fp(R)})$. La parenthèse $(${fp(R)})$ ne peut plus être factorisée par un nombre : la factorisation est complète.`,
      _v: { k: '3N2bis.whole3', kind, a, b, c, d, e, f, s, sqFirst }
    };
  },
_h3a_N2bis_solve4(t) {
    let a, b, c, d;
    do { a = this.randInt(2, 6); c = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); d = this.randInt(-9, 9, [0]); } while (a === c || (b - d) === 0 || (b + d) === 0 || b * c === a * d);
    // b·c = a·d donnerait deux racines confondues (une seule solution) : exclu.
    // (ax+b)^2 - (cx+d)^2 = [(a-c)x + (b-d)][(a+c)x + (b+d)]
    const s1 = [-(b - d), a - c], s2 = [-(b + d), a + c];
    const v1 = s1[0] / s1[1], v2 = s2[0] / s2[1];
    const big = v1 >= v2 ? s1 : s2, small = v1 >= v2 ? s2 : s1;
    return {
      title: 'Défi : factoriser pour résoudre',
      statement: `On considère $E = (${this.formatPoly([a, b])})^2 - (${this.formatPoly([c, d])})^2$.\nEn factorisant $E$, résoudre l'équation $E = 0$. **Donner la plus grande des deux solutions** (sous forme irréductible).`,
      answer: this.fracAnswer(big[0], big[1]),
      placeholder: 'Ex : -3/4',
      hint1: `$E$ est de la forme $A^2 - B^2$ avec $A = ${this.formatPoly([a, b])}$ et $B = ${this.formatPoly([c, d])}$ : factorise, réduis chaque crochet, puis applique la propriété du produit nul.`,
      hint2: `Avec $A^2 - B^2 = (A - B)(A + B)$ : $E = \\left[(${this.formatPoly([a, b])}) - (${this.formatPoly([c, d])})\\right]\\left[(${this.formatPoly([a, b])}) + (${this.formatPoly([c, d])})\\right]$. Réduis chaque crochet (attention au signe $-$ devant la deuxième parenthèse), puis écris que l'un des deux facteurs est nul.`,
      solution: `**Étape 1 — Factorisation** : $$E = \\left[(${this.formatPoly([a, b])}) - (${this.formatPoly([c, d])})\\right]\\left[(${this.formatPoly([a, b])}) + (${this.formatPoly([c, d])})\\right] = (${this.formatPoly([a - c, b - d])})(${this.formatPoly([a + c, b + d])})$$\n**Étape 2 — Produit nul** : $${this.formatPoly([a - c, b - d])} = 0$ ou $${this.formatPoly([a + c, b + d])} = 0$, soit $x = ${this._h3a_fr(s1[0], s1[1])}$ ou $x = ${this._h3a_fr(s2[0], s2[1])}$.\n**Conclusion** : la plus grande solution est $${this._h3a_fr(big[0], big[1])}$ (l'autre est $${this._h3a_fr(small[0], small[1])}$).`,
      _v: { k: '3N2bis.solve4', a, b, c, d }
    };
  },
_h3a_N2bis_brevet4(t) {
    // Enchaînement : développer, factoriser, résoudre E = 0. On demande les deux solutions.
    let a, b, c, d, s, sqFirst, m, p;
    do {
      a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]);
      s = this.randChoice([1, -1]); sqFirst = this.randChoice([true, false]);
      // E = F² + s·F·G (sqFirst) ou E = F·G + s·F², F = ax + b, G = cx + d
      m = sqFirst ? a + s * c : c + s * a; p = sqFirst ? b + s * d : d + s * b;
    } while (this.gcd(a, Math.abs(b)) !== 1 || m === 0 || m * b === a * p || (a === c && b === d) || this.gcd(Math.abs(m), Math.abs(p)) !== 1);
    const fp = x => this.formatPoly(x);
    const F = `(${fp([a, b])})`, G = `(${fp([c, d])})`;
    const op = s > 0 ? '+' : '-';
    const GF = this.randChoice([true, false]) ? `${F}${G}` : `${G}${F}`;
    const expr = sqFirst ? `${F}^2 ${op} ${GF}` : `${GF} ${op} ${F}^2`;
    // Forme développée (pour la solution)
    const k = sqFirst ? 1 : s, l = sqFirst ? s : 1; // E = k·F² + l·F·G
    const dev = [k * a * a + l * a * c, k * 2 * a * b + l * (a * d + b * c), k * b * b + l * b * d];
    const r1 = [-b, a], r2 = [-p, m];
    const lo = r1[0] / r1[1] <= r2[0] / r2[1] ? r1 : r2, hi = lo === r1 ? r2 : r1;
    const ans = `(${this.fracAnswer(lo[0], lo[1])};${this.fracAnswer(hi[0], hi[1])})`;
    return {
      title: 'Défi : développer, factoriser, résoudre',
      statement: `On considère $E = ${expr}$.\n**Résoudre l'équation $E = 0$. Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
      answer: ans,
      placeholder: 'Ex : (-3/4;2)',
      hint1: `Pour résoudre $E = 0$, la forme factorisée est la plus utile : mets $${F}$ en facteur, réduis le crochet, puis applique la propriété du produit nul.`,
      hint2: "Rappel : $k^2 = k \\times k$, donc $k^2 + k \\times A = k(k + A)$ ; un produit est nul si et seulement si l'un au moins de ses facteurs est nul.",
      solution: `**1. Développement** : $E = ${fp(dev)}$.\n**2. Factorisation** : $${F}$ est un facteur commun (car $${F}^2 = ${F}${F}$) : $$E = ${F}\\left[${sqFirst ? `${fp([a, b])} ${op} (${fp([c, d])})` : `${fp([c, d])} ${op} (${fp([a, b])})`}\\right] = ${F}(${fp([m, p])})$$\n**3. Produit nul** : $${fp([a, b])} = 0$ ou $${fp([m, p])} = 0$, soit $x = ${this._h3a_fr(r1[0], r1[1])}$ ou $x = ${this._h3a_fr(r2[0], r2[1])}$.\n**Conclusion** : les solutions sont $${this._h3a_fr(lo[0], lo[1])}$ et $${this._h3a_fr(hi[0], hi[1])}$.`,
      _v: { k: '3N2bis.brevet4', a, b, c, d, s, sqFirst }
    };
  },
_h3a_N2bis_hidden4(t) {
    let a, c, d, s;
    do { a = this.randInt(1, 9); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]); s = this.randChoice([1, -1]); } // facteur (x + s a)
    while (d === s * a);
    const m = 1 + c, p = -s * a + d;
    // Le second facteur peut encore contenir un nombre en facteur (ex. 5x − 5 = 5(x − 1)) : il faut aller jusqu'au bout.
    const g = this.gcd(m, Math.abs(p));
    const X = `(${this.formatPoly([1, s * a])})`, R = this.formatPoly([m, p]), Rg = this.formatPoly([m / g, p / g]);
    const fin = g > 1 ? `${g}${X}(${Rg})` : `${X}(${R})`;
    return {
      title: 'Défi : facteur commun caché dans $a^2 - b^2$',
      statement: `On considère $H = x^2 - ${a * a} + ${X}(${this.formatPoly([c, d])})$.\nFactoriser **complètement** $H$. **Écrire la forme factorisée.**`,
      answer: fin.replace(/\s+/g, ''),
      answerType: 'factorisation',
      hint1: `Commence par factoriser $x^2 - ${a * a}$ : un facteur commun avec le second terme apparaît. À la fin, vérifie qu'aucun facteur ne peut encore être factorisé.`,
      hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$, puis $k \\times A + k \\times B = k(A + B)$.",
      solution: `**Étape 1** : $x^2 - ${a * a} = (x - ${a})(x + ${a})$.\n**Étape 2** : $$H = ${X}(${this.formatPoly([1, -s * a])}) + ${X}(${this.formatPoly([c, d])}) = ${X}\\left[${this.formatPoly([1, -s * a])} + ${this.formatPoly([c, d])}\\right]$$\n**Étape 3** : $H = ${X}(${R})$` + (g > 1 ? `, et $${R} = ${g}(${Rg})$.\n**Conclusion** : $$H = ${fin}$$` : `.\n**Conclusion** : la parenthèse $(${R})$ ne peut plus être factorisée, donc $$H = ${fin}$$`),
      _v: { k: '3N2bis.hidden4', a, s, c, d }
    };
  },
_h3a_origN2bis(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);

    if (t === 1) {
      // Palier 1 : Socle (Facteur commun évident : k, x, kx, et piège du 1)
      const subType = this.randChoice(['facteur_k', 'facteur_x', 'facteur_kx', 'piege_un']);

      if (subType === 'facteur_k') {
        const k = this.randInt(2, 12);
        const a = this.randInt(2, 9);
        let b = this.randInt(1, 15);
        while (this.gcd(a, b) > 1) { b = this.randInt(1, 15); }
        const sign = this.randChoice(['+', '-']);
        const term1 = k * a;
        const term2 = k * b;
        const correctStr = `$${k}(${a}x ${sign} ${b})$`;
        const oppSign = sign === '+' ? '-' : '+';
        return {
          chapterId: 'N2bis',
          tier: 1,
          title: "Facteur commun numérique évident",
          statement: `Factoriser complètement l'expression :\n$$A = ${term1}x ${sign} ${term2}$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$${k}(${a}x ${oppSign} ${b})$`,
            `$${k}x(${a} ${sign} ${b})$`,
            `$${k}(${term1}x ${sign} ${term2})$`
          ],
          correctIndex: 0,
          explanations: [
            `Exact ! $${k}$ est le plus grand diviseur commun : $${term1}x = ${k} \\times ${a}x$ et $${term2} = ${k} \\times ${b}$.`,
            `Attention au signe dans la parenthèse : l'expression de départ a un signe « ${sign} ».`,
            `Le second terme ($${term2}$) ne contient pas de $x$, on ne peut pas factoriser par $x$.`,
            `Attention, il faut diviser chaque terme par le facteur commun $${k}$.`
          ],
          hint1: `Trouve le plus grand nombre qui divise à la fois le coefficient de $${term1}x$ et le nombre $${term2}$.`,
          hint2: `$${term1} = ${k} \\times ${a}$ et $${term2} = ${k} \\times ${b}$. Mets $${k}$ en facteur.`,
          solution: `$$A = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${k}(${a}x ${sign} ${b})$$`
        };
      } else if (subType === 'facteur_x') {
        const a = this.randInt(2, 12);
        let b = this.randInt(1, 18);
        while (this.gcd(a, b) > 1) { b = this.randInt(1, 18); }
        const sign = this.randChoice(['+', '-']);
        const oppSign = sign === '+' ? '-' : '+';
        const correctStr = `$x(${a}x ${sign} ${b})$`;
        return {
          chapterId: 'N2bis',
          tier: 1,
          title: "Facteur commun la lettre x",
          statement: `Factoriser complètement l'expression :\n$$B = ${a}x^2 ${sign} ${b}x$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$x(${a}x ${oppSign} ${b})$`,
            `$x^2(${a} ${sign} ${b})$`,
            `$${a}x(x ${sign} ${b})$`
          ],
          correctIndex: 0,
          explanations: [
            `Parfait ! La lettre $x$ est commune aux deux termes : $${a}x^2 = x \\times ${a}x$ et $${b}x = x \\times ${b}$.`,
            `Attention au signe, il doit être respecté.`,
            `Le second terme n'a pas de $x^2$, on ne peut factoriser que par $x$.`,
            `$${a}$ ne divise pas forcément $${b}$.`
          ],
          hint1: "Chaque terme contient au moins la lettre $x$. Mets $x$ devant une parenthèse.",
          hint2: `$${a}x^2 = x \\times ${a}x$ et $${b}x = x \\times ${b}$.`,
          solution: `$$B = x \\times ${a}x ${sign} x \\times ${b} = x(${a}x ${sign} ${b})$$`
        };
      } else if (subType === 'facteur_kx') {
        const k = this.randInt(2, 9);
        const a = this.randInt(2, 7);
        let b = this.randInt(1, 12);
        while (this.gcd(a, b) > 1) { b = this.randInt(1, 12); }
        const sign = this.randChoice(['+', '-']);
        const term1 = k * a;
        const term2 = k * b;
        const correctStr = `$${k}x(${a}x ${sign} ${b})$`;
        return {
          chapterId: 'N2bis',
          tier: 1,
          title: "Facteur commun monôme kx",
          statement: `Factoriser complètement l'expression :\n$$C = ${term1}x^2 ${sign} ${term2}x$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$${k}(${a}x^2 ${sign} ${b}x)$`,
            `$x(${term1}x ${sign} ${term2})$`,
            `$${k}x^2(${a} ${sign} ${b})$`
          ],
          correctIndex: 0,
          explanations: [
            `Brillant ! $${k}x$ est le facteur commun maximal : $${term1}x^2 = ${k}x \\times ${a}x$ et $${term2}x = ${k}x \\times ${b}$.`,
            `On peut encore factoriser par $x$ ! La factorisation n'est pas maximale.`,
            `On peut encore factoriser par $${k}$ ! Il faut extraire le plus grand facteur commun.`,
            `Le second terme n'est pas en $x^2$, on ne peut pas sortir $x^2$.`
          ],
          hint1: `Cherche à la fois le plus grand diviseur commun des coefficients de $${term1}x^2$ et de $${term2}x$, et la lettre $x$ commune aux deux termes.`,
          hint2: `Le facteur commun maximal est $${k}x$.`,
          solution: `$$C = ${k}x \\times ${a}x ${sign} ${k}x \\times ${b} = ${k}x(${a}x ${sign} ${b})$$`
        };
      } else {
        const a = this.randInt(2, 15);
        const sign = this.randChoice(['+', '-']);
        const oppSign = sign === '+' ? '-' : '+';
        const correctStr = `$${a}(x ${sign} 1)$`;
        return {
          chapterId: 'N2bis',
          tier: 1,
          title: "Piège fondamental : ne pas oublier le 1",
          statement: `Factoriser complètement l'expression :\n$$D = ${a}x ${sign} ${a}$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$${a}x$`,
            `$${a}(x ${sign} ${a})$`,
            `$${a}(x ${oppSign} 1)$`
          ],
          correctIndex: 0,
          explanations: [
            `Excellent ! $${a} = ${a} \\times 1$. Lorsqu'on factorise par $${a}$, il reste le terme $+1$ ou $-1$.`,
            `Erreur classique : si on remplace $${a}$ par rien, on perd un terme ! En redéveloppant $${a}x$, on ne retrouve pas l'expression initiale.`,
            `En développant, on obtiendrait $${a}x ${sign} ${a * a}$ : il faut diviser chaque terme par $${a}$, et $${a} \\div ${a} = 1$.`,
            `Attention au signe intérieur.`
          ],
          hint1: `Rappelle-toi que $${a} = ${a} \\times 1$. Ne fais pas disparaître le deuxième terme !`,
          solution: `$$D = ${a} \\times x ${sign} ${a} \\times 1 = ${a}(x ${sign} 1)$$`
        };
      }
    } else if (t === 2) {
      // Palier 2 : Guidé (Différence de deux carrés a² - b² = (a-b)(a+b))
      const subType = this.randChoice(['carre_x', 'carre_ax', 'carre_inv']);

      if (subType === 'carre_x') {
        const b = this.randInt(2, 16);
        const b2 = b * b;
        const correctStr = `$(x - ${b})(x + ${b})$`;
        return {
          chapterId: 'N2bis',
          tier: 2,
          title: "Identité remarquable : différence de deux carrés $x^2 - b^2$",
          statement: `Factoriser complètement l'expression :\n$$E = x^2 - ${b2}$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(x - ${b})^2$`,
            `$(x + ${b})^2$`,
            `$(x - ${b2})(x + ${b2})$`
          ],
          correctIndex: 0,
          explanations: [
            `Parfait ! $x^2 - ${b2} = x^2 - ${b}^2 = (x - ${b})(x + ${b})$.`,
            `Attention, $(x-${b})^2 = x^2 - ${2*b}x + ${b2}$, il y aurait un double produit !`,
            `Attention, $(x+${b})^2 = x^2 + ${2*b}x + ${b2}$.`,
            `Il faut prendre la racine carrée de $${b2}$, qui est $${b}$.`
          ],
          hint1: `Reconnais la formule $a^2 - b^2 = (a - b)(a + b)$ avec $a = x$. Que vaut $b$ sachant que $b^2 = ${b2}$ ?`,
          solution: `$$E = x^2 - ${b}^2 = (x - ${b})(x + ${b})$$`
        };
      } else if (subType === 'carre_ax') {
        const a = this.randInt(2, 9);
        let b = this.randInt(2, 15);
        while (this.gcd(a, b) > 1) { b = this.randInt(2, 15); }
        const a2 = a * a;
        const b2 = b * b;
        const correctStr = `$(${a}x - ${b})(${a}x + ${b})$`;
        return {
          chapterId: 'N2bis',
          tier: 2,
          title: "Différence de deux carrés avec coefficient $(ax)^2 - b^2$",
          statement: `Factoriser complètement l'expression :\n$$F = ${a2}x^2 - ${b2}$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${a}x - ${b})^2$`,
            `$(${a2}x - ${b})(${a2}x + ${b})$`,
            `$(${a}x - ${b2})(${a}x + ${b2})$`
          ],
          correctIndex: 0,
          explanations: [
            `Exact ! $${a2}x^2 = (${a}x)^2$ et $${b2} = ${b}^2$. D'où $a^2 - b^2 = (${a}x - ${b})(${a}x + ${b})$.`,
            `Attention, ce n'est pas un carré parfait (pas de double produit ici).`,
            `Attention : la racine carrée de $${a2}x^2$ est $${a}x$, et non $${a2}x$.`,
            `N'oublie pas de prendre la racine carrée de $${b2}$ qui vaut $${b}$.`
          ],
          hint1: `Écris chaque terme sous la forme d'un carré : $${a2}x^2 = (${a}x)^2$ et $${b2} = ${b}^2$.`,
          solution: `$$F = (${a}x)^2 - ${b}^2 = (${a}x - ${b})(${a}x + ${b})$$`
        };
      } else {
        const a = this.randInt(2, 9);
        let b = this.randInt(2, 15);
        while (this.gcd(a, b) > 1) { b = this.randInt(2, 15); }
        const a2 = a * a;
        const b2 = b * b;
        const correctStr = `$(${b} - ${a}x)(${b} + ${a}x)$`;
        return {
          chapterId: 'N2bis',
          tier: 2,
          title: "Différence de carrés inversée $b^2 - (ax)^2$",
          statement: `Factoriser complètement l'expression :\n$$G = ${b2} - ${a2}x^2$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${a}x - ${b})(${a}x + ${b})$`,
            `$(${b} - ${a}x)^2$`,
            `$(${b2} - ${a}x)(${b2} + ${a}x)$`
          ],
          correctIndex: 0,
          explanations: [
            `Bravo ! Le premier terme est $${b2} = ${b}^2$ et le second est $(${a}x)^2$. On respecte l'ordre : $(${b} - ${a}x)(${b} + ${a}x)$.`,
            `Attention à l'ordre des termes : $b^2 - a^2 = (b-a)(b+a)$, ce n'est pas $(a-b)(a+b)$.`,
            `Attention au double produit qui n'existe pas ici.`,
            `La racine de $${b2}$ est $${b}$.`
          ],
          hint1: `Applique $u^2 - v^2 = (u - v)(u + v)$ avec $u = ${b}$ et $v = ${a}x$.`,
          solution: `$$G = ${b}^2 - (${a}x)^2 = (${b} - ${a}x)(${b} + ${a}x)$$`
        };
      }
    } else if (t === 3) {
      // Palier 3 : Facteur commun parenthèse (ax+b)
      let a, b;
      do { a = this.randInt(1, 6); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
      const signB = this.randChoice(['+', '-']);
      const bVal = signB === '+' ? b : -b;
      const commonStr = `${a === 1 ? '' : a}x ${signB} ${b}`;
      // Factorisation complète : la parenthèse restante doit être primitive (pgcd des coefficients = 1), sans constante nulle.
      const bad = (m, p) => p === 0 || this.gcd(Math.abs(m), Math.abs(p)) !== 1;

      const op = this.randChoice(['plus', 'moins', 'carre']);

      if (op === 'plus') {
        const c = this.randInt(1, 6);
        const d = this.randInt(1, 9);
        const signD = this.randChoice(['+', '-']);
        const dVal = signD === '+' ? d : -d;

        const e = this.randInt(1, 6);
        const f = this.randInt(1, 9);
        const signF = this.randChoice(['+', '-']);
        const fVal = signF === '+' ? f : -f;

        const sumCoeffX = c + e;
        const sumConst = dVal + fVal;
        if (bad(sumCoeffX, sumConst) || (c === e && dVal === fVal)) return this._h3a_origN2bis(tier, mastery);
        const reducedP2 = `${this.formatPoly([sumCoeffX, sumConst])}`;
        const correctStr = `$(${commonStr})(${reducedP2})$`;

        return {
          chapterId: 'N2bis',
          tier: 3,
          title: "Facteur commun parenthèse avec addition",
          statement: `Factoriser complètement l'expression :\n$$H = (${commonStr})(${c === 1 ? '' : c}x ${signD} ${d}) + (${commonStr})(${e === 1 ? '' : e}x ${signF} ${f})$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${commonStr})^2(${reducedP2})$`,
            `$(${commonStr})(${this.formatPoly([c + e, dVal - fVal])})$`,
            `$(${commonStr})(${this.formatPoly([Math.abs(c - e) || c + e + 1, sumConst])})$`
          ],
          correctIndex: 0,
          explanations: [
            `Brillant ! $(${commonStr})$ est le facteur commun. On rassemble dans les crochets : $[ (${c}x ${signD} ${d}) + (${e}x ${signF} ${f}) ] = (${reducedP2})$.`,
            `Attention, le facteur commun $(${commonStr})$ n'est pas au carré lorsqu'on le met en facteur.`,
            `Attention au calcul des constantes dans les crochets : $${dVal} + (${fVal}) = ${sumConst}$.`,
            `Attention au calcul des termes en $x$ : $${c}x + ${e}x = ${sumCoeffX}x$.`
          ],
          hint1: `Souligne le bloc commun $(${commonStr})$ présent dans les deux termes, puis ouvre un grand crochet.`,
          hint2: `Rassemble : $(${commonStr}) [ (${c === 1 ? '' : c}x ${signD} ${d}) + (${e === 1 ? '' : e}x ${signF} ${f}) ]$, puis réduis l'intérieur.`,
          solution: `$$H = (${commonStr}) [ (${c === 1 ? '' : c}x ${signD} ${d}) + (${e === 1 ? '' : e}x ${signF} ${f}) ]$$\n$$H = (${commonStr}) (${c === 1 ? '' : c}x + ${this.formatPoly([e, dVal])} ${this.formatSigned(fVal)}) = (${commonStr})(${reducedP2})$$`
        };
      } else if (op === 'moins') {
        const c = this.randInt(3, 7);
        const d = this.randInt(1, 9);
        const signD = this.randChoice(['+', '-']);
        const dVal = signD === '+' ? d : -d;

        const e = this.randInt(1, c - 1);
        const f = this.randInt(1, 9);
        const signF = this.randChoice(['+', '-']);
        const fVal = signF === '+' ? f : -f;

        const diffCoeffX = c - e;
        const diffConst = dVal - fVal;
        if (bad(diffCoeffX, diffConst) || dVal + fVal === diffConst) return this._h3a_origN2bis(tier, mastery);
        const reducedP2 = `${this.formatPoly([diffCoeffX, diffConst])}`;
        const correctStr = `$(${commonStr})(${reducedP2})$`;
        // Piège classique : oublier de changer le signe de fVal
        const wrongConst = dVal + fVal;
        const wrongP2 = `${this.formatPoly([diffCoeffX, wrongConst])}`;

        return {
          chapterId: 'N2bis',
          tier: 3,
          title: "Facteur commun parenthèse avec soustraction",
          statement: `Factoriser complètement l'expression :\n$$I = (${commonStr})(${c}x ${signD} ${d}) - (${commonStr})(${e === 1 ? '' : e}x ${signF} ${f})$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${commonStr})(${wrongP2})$`,
            `$(${commonStr})^2(${reducedP2})$`,
            `$(${commonStr})(${this.formatPoly([c + e, diffConst])})$`
          ],
          correctIndex: 0,
          explanations: [
            `Parfait ! Le signe moins devant la seconde parenthèse inverse tous ses signes à l'intérieur des crochets : $- (${e === 1 ? '' : e}x ${signF} ${f}) = -${e === 1 ? '' : e}x ${signF === '+' ? '-' : '+'} ${f}$.`,
            `Piège classique du signe moins : $- (${e === 1 ? '' : e}x ${signF} ${f})$ change aussi le signe de la constante !`,
            `On ne met pas le facteur commun au carré.`,
            `Attention : on soustrait $${e}x$ de $${c}x$, on ne les additionne pas.`
          ],
          hint1: `Mets $(${commonStr})$ en facteur : $(${commonStr}) [ (${c}x ${signD} ${d}) - (${e === 1 ? '' : e}x ${signF} ${f}) ]$.`,
          hint2: `Attention au signe « - » devant la parenthèse intérieure : il change TOUS les signes intérieurs.`,
          solution: `$$I = (${commonStr}) [ (${c}x ${signD} ${d}) - (${e === 1 ? '' : e}x ${signF} ${f}) ]$$\n$$I = (${commonStr}) (${c}x ${signD} ${d} - ${e === 1 ? '' : e}x ${signF === '+' ? '-' : '+'} ${f}) = (${commonStr})(${reducedP2})$$`
        };
      } else {
        const c = this.randInt(1, 6);
        const d = this.randInt(1, 9);
        const signD = this.randChoice(['+', '-']);
        const dVal = signD === '+' ? d : -d;

        const sumCoeffX = a + c;
        const sumConst = bVal + dVal;
        if (bad(sumCoeffX, sumConst) || (c === a && dVal === bVal) || bVal - dVal === sumConst) return this._h3a_origN2bis(tier, mastery);
        const reducedP2 = `${this.formatPoly([sumCoeffX, sumConst])}`;
        const correctStr = `$(${commonStr})(${reducedP2})$`;

        return {
          chapterId: 'N2bis',
          tier: 3,
          title: "Facteur commun issu d'un carré $(ax+b)^2$",
          statement: `Factoriser complètement l'expression :\n$$J = (${commonStr})^2 + (${commonStr})(${c === 1 ? '' : c}x ${signD} ${d})$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${commonStr})(${c === 1 ? '' : c}x ${signD} ${d})$`,
            `$(${commonStr})^2(1 + ${c === 1 ? '' : c}x ${signD} ${d})$`,
            `$(${commonStr})(${this.formatPoly([a + c, bVal - dVal])})$`
          ],
          correctIndex: 0,
          explanations: [
            `Bravo ! $(${commonStr})^2 = (${commonStr})(${commonStr})$. En factorisant par $(${commonStr})$, il reste $(${commonStr}) + (${c === 1 ? '' : c}x ${signD} ${d}) = (${reducedP2})$.`,
            `Attention, il reste aussi une parenthèse $(${commonStr})$ issue du carré !`,
            `On ne met pas le facteur au carré en factorisant.`,
            `Attention à l'addition des constantes : $${bVal} + (${dVal}) = ${sumConst}$.`
          ],
          hint1: `Écris d'abord $(${commonStr})^2$ sous la forme $(${commonStr})(${commonStr})$.`,
          solution: `$$J = (${commonStr}) [ (${commonStr}) + (${c === 1 ? '' : c}x ${signD} ${d}) ] = (${commonStr})(${reducedP2})$$`
        };
      }
    } else {
      // Palier 4 : DÉFI SECONDE (Différence de deux carrés complexe : (ax+b)² - c² ou (ax+b)² - (cx+d)²)
      const subType = this.randChoice(['carre_moins_const', 'carre_moins_carre']);

      if (subType === 'carre_moins_const') {
        const a = this.randInt(2, 7);
        const b = this.randInt(1, 9);
        const signB = this.randChoice(['+', '-']);
        const bVal = signB === '+' ? b : -b;
        const c = this.randInt(2, 12);
        const c2 = c * c;

        const part1Const = bVal - c;
        const part2Const = bVal + c;
        // Factorisation complète : aucun des deux facteurs ne doit contenir de facteur numérique commun.
        if (this.gcd(a, Math.abs(part1Const)) !== 1 || this.gcd(a, Math.abs(part2Const)) !== 1) return this._h3a_origN2bis(tier, mastery);
        const part1Str = `${this.formatPoly([a, part1Const])}`;
        const part2Str = `${this.formatPoly([a, part2Const])}`;
        const correctStr = `$(${part1Str})(${part2Str})$`;

        return {
          chapterId: 'N2bis',
          tier: 4,
          title: "Défi Seconde : Différence de carrés $(ax+b)^2 - c^2$",
          statement: `Factoriser complètement l'expression :\n$$K = (${a}x ${signB} ${b})^2 - ${c2}$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${this.formatPoly([a, bVal - c2])})(${this.formatPoly([a, bVal + c2])})$`,
            `$(${this.formatPoly([a, bVal - c])})^2$`,
            `$${this.formatPoly([a * a, 2 * a * bVal, bVal * bVal - c2])}$`
          ],
          correctIndex: 0,
          explanations: [
            `Brillant ! Forme $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = ${c}$ (car $${c2} = ${c}^2$).`,
            `Attention, $${c2} = ${c}^2$, c'est $${c}$ qu'il faut retrancher et ajouter, pas $${c2}$.`,
            `Ce n'est pas un carré d'une différence.`,
            `C'est la forme développée, pas la forme factorisée !`
          ],
          hint1: `Reconnais la forme $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = ${c}$.`,
          hint2: `Écris : $[ (${a}x ${signB} ${b}) - ${c} ][ (${a}x ${signB} ${b}) + ${c} ]$, puis calcule les constantes.`,
          solution: `$$K = (${a}x ${signB} ${b})^2 - ${c}^2 = [ (${a}x ${signB} ${b}) - ${c} ][ (${a}x ${signB} ${b}) + ${c} ] = (${part1Str})(${part2Str})$$`
        };
      } else {
        const a = this.randInt(3, 8);
        const b = this.randInt(1, 9);
        const signB = this.randChoice(['+', '-']);
        const bVal = signB === '+' ? b : -b;

        const c = this.randInt(1, a - 1);
        const d = this.randInt(1, 9);
        const signD = this.randChoice(['+', '-']);
        const dVal = signD === '+' ? d : -d;

        // u = ax + b, v = cx + d
        // u - v = (a-c)x + (b - d)
        // u + v = (a+c)x + (b + d)
        const part1X = a - c;
        const part1Const = bVal - dVal;
        const part2X = a + c;
        const part2Const = bVal + dVal;
        if (part1Const === 0 || part2Const === 0 || this.gcd(part1X, Math.abs(part1Const)) !== 1 || this.gcd(part2X, Math.abs(part2Const)) !== 1) return this._h3a_origN2bis(tier, mastery);

        const part1Str = `${this.formatPoly([part1X, part1Const])}`;
        const part2Str = `${this.formatPoly([part2X, part2Const])}`;
        const correctStr = `$(${part1Str})(${part2Str})$`;

        // Distracteur classique : erreur de signe dans u - v
        const wrongPart1Const = bVal + dVal;
        const wrongPart1Str = `${this.formatPoly([part1X, wrongPart1Const])}`;

        return {
          chapterId: 'N2bis',
          tier: 4,
          title: "Défi Seconde : Différence de deux carrés $(ax+b)^2 - (cx+d)^2$",
          statement: `Factoriser complètement l'expression :\n$$L = (${a}x ${signB} ${b})^2 - (${c === 1 ? '' : c}x ${signD} ${d})^2$$`,
          type: 'mcq',
          options: [
            correctStr,
            `$(${wrongPart1Str})(${part2Str})$`,
            `$(${part1Str})^2$`,
            `$${this.formatPoly([a * a - c * c, 0, bVal * bVal - dVal * dVal])}$`
          ],
          correctIndex: 0,
          explanations: [
            `Exceptionnel ! $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = (${c === 1 ? '' : c}x ${signD} ${d})$. Attention à bien inverser les signes dans $u - v$ !`,
            `Piège du signe moins dans $u - v$ : $- (${c === 1 ? '' : c}x ${signD} ${d}) = -${c === 1 ? '' : c}x ${signD === '+' ? '-' : '+'} ${d}$.`,
            `Ce n'est pas un carré parfait.`,
            `Attention, $(u-v)(u+v)$ ne se résume pas à soustraire les termes au carré sans double produit.`
          ],
          hint1: "Applique $u^2 - v^2 = (u - v)(u + v)$ avec $u = ($ premier terme $)$ et $v = ($ second terme $)$.",
          hint2: "Fais très attention aux parenthèses dans les crochets : $[ u - v ][ u + v ]$.",
          solution: `1. Formule : $u^2 - v^2 = (u - v)(u + v)$.\n2. Mise en crochets :\n$$L = [ (${a}x ${signB} ${b}) - (${c === 1 ? '' : c}x ${signD} ${d}) ][ (${a}x ${signB} ${b}) + (${c === 1 ? '' : c}x ${signD} ${d}) ]$$\n3. Suppression des parenthèses intérieures :\n$$L = (${a}x ${signB} ${b} - ${c === 1 ? '' : c}x ${signD === '+' ? '-' : '+'} ${d})(${a}x ${signB} ${b} + ${c === 1 ? '' : c}x ${signD} ${d})$$\n4. Réduction finale :\n$$L = (${part1Str})(${part2Str})$$`
        };
      }
    }
  }
});
