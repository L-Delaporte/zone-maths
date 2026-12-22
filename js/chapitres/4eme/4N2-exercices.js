// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N2(tier = 1, mastery = 0) {
    return this._h4_run('4N2', tier, mastery);
  },
_h4_prodSol(lhs, nums, dens, opts = {}) {
    const { lead = '', sign = '' } = opts;
    const N = nums.slice(), D = dens.slice(), fac = [];
    for (let i = 0; i < N.length; i++) {
      for (let j = 0; j < D.length; j++) {
        if (N[i] > 1 && N[i] === D[j]) { fac.push(N[i]); N[i] = 1; D[j] = 1; break; }
      }
    }
    for (let i = 0; i < N.length; i++) {
      for (let j = 0; j < D.length; j++) {
        const g = this.gcd(N[i], D[j]);
        if (g > 1) { fac.push(g); N[i] /= g; D[j] /= g; }
      }
    }
    const prod = a => a.reduce((x, y) => x * y, 1);
    const R = `${sign}${this.formatFraction(prod(N), prod(D))}`;
    const head = `${lhs} = ${lead ? `${lead} = ` : ''}${sign}\\frac{${nums.join(' \\times ')}}{${dens.join(' \\times ')}}`;
    if (!fac.length) return `$$${head} = ${R}$$`;
    const n1 = N.filter(x => x > 1), d1 = D.filter(x => x > 1);
    const pre = lhs ? `${lhs} = ` : '';
    let end;
    if (n1.length <= 1 && d1.length <= 1) end = `${pre}${R}`;
    else if (!d1.length) end = `${pre}${sign}${n1.join(' \\times ')} = ${R}`;
    else end = `${pre}${sign}\\frac{${n1.length ? n1.join(' \\times ') : '1'}}{${d1.join(' \\times ')}} = ${R}`;
    const names = fac.map(g => `$${g}$`);
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}` : names[0];
    return `$$${head}$$\nOn simplifie avant de multiplier (facteur${fac.length > 1 ? 's' : ''} commun${fac.length > 1 ? 's' : ''} : ${list}) :\n$$${end}$$`;
  },
_h4_sumSol(lhs, a, b, op, p, q) {
    const L = b * q / this.gcd(b, q);
    const A = a * L / b, P = p * L / q, T = op === '+' ? A + P : A - P;
    const chain = [`${this._h4_fr(a, b)} ${op} ${this._h4_fr(p, q)}`];
    if (b !== L || q !== L) chain.push(`\\frac{${A}}{${L}} ${op} \\frac{${P}}{${L}}`);
    chain.push(this._h4_fr(T, L, false));
    if (this.gcd(Math.abs(T), L) > 1) chain.push(this._h4_fr(T, L));
    return `$$${lhs} = ${chain.join(' = ')}$$`;
  },
_h4_base4N2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['prod_two', 'prod_int_frac', 'cross_simplify', 'prod_three']);
      if (subType === 'prod_two') {
        const a = this.randInt(2, 9);
        const b = this.randInt(3, 12, [a]);
        const c = this.randInt(2, 9);
        const d = this.randInt(3, 12, [c]);
        const num = a * c;
        const den = b * d;
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: '4N2',
          tier: 1,
          title: "Produit de deux fractions",
          statement: `Calculer et simplifier si possible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 2/5",
          hint1: "Pour multiplier deux fractions, multiplie les numérateurs entre eux et les dénominateurs entre eux.",
          solution: this._h4_prodSol('P', [a, c], [b, d])
        };
      } else if (subType === 'prod_int_frac') {
        const k = this.randInt(2, 10);
        const a = this.randInt(1, 8);
        const b = this.randInt(3, 12, [a]);
        const num = k * a;
        const [sN, sD] = this.simplifyFraction(num, b);
        return {
          chapterId: '4N2',
          tier: 1,
          title: "Produit d'un entier et d'une fraction",
          statement: `Calculer et simplifier si possible :\n$$P = ${k} \\times \\frac{${a}}{${b}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 4/3",
          hint1: `Écris $${k} = \\frac{${k}}{1}$ : multiplie l'entier directement par le numérateur.`,
          solution: this._h4_prodSol('P', [k, a], [b])
        };
      } else if (subType === 'cross_simplify') {
        const a = this.randInt(2, 9);
        const b = this.randInt(3, 15);
        const c = this.randInt(4, 15, [a, b]);
        const num = a * b;
        const den = b * c;
        const [sN, sD] = this.simplifyFraction(a, c);
        return {
          chapterId: '4N2',
          tier: 1,
          title: "Multiplication de fractions avec simplification croisée",
          statement: `Calculer et simplifier si possible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${b}}{${c}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 1/2",
          hint1: `Remarque que le nombre $${b}$ apparaît à la fois au dénominateur et au numérateur : tu peux simplifier directement par $${b}$ !`,
          solution: this._h4_prodSol('P', [a, b], [b, c])
        };
      } else {
        const b = this.randInt(2, 5);
        const c = this.randInt(b + 1, 9);
        const f = this.randInt(c + 1, 15);
        const [sN, sD] = this.simplifyFraction(1, f);
        return {
          chapterId: '4N2',
          tier: 1,
          title: "Produit de trois fractions en cascade",
          statement: `Calculer et simplifier si possible :\n$$P = \\frac{1}{${b}} \\times \\frac{${b}}{${c}} \\times \\frac{${c}}{${f}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          hint1: `Simplifie les $${b}$ et les $${c}$ qui apparaissent à la fois en haut et en bas avant de calculer.`,
          solution: `En simplifiant les facteurs communs $${b}$ et $${c}$ :\n$$P = \\frac{1 \\times \\cancel{${b}} \\times \\cancel{${c}}}{\\cancel{${b}} \\times \\cancel{${c}} \\times ${f}} = \\frac{1}{${f}}$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['div_two', 'inverse_def', 'div_int_frac', 'div_frac_int']);
      if (subType === 'div_two') {
        let a, b, c, d;
        do {
          a = this.randInt(2, 9);
          b = this.randInt(2, 9, [a]);
          c = this.randInt(2, 9);
          d = this.randInt(2, 9, [c]);
        } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
        const num = a * d;
        const den = b * c;
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: '4N2',
          tier: 2,
          title: "Division de fractions (Multiplier par l'inverse)",
          statement: `Calculer et simplifier si possible :\n$$Q = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 3/4",
          hint1: `Diviser par une fraction revient à multiplier par son inverse : $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.`,
          solution: this._h4_prodSol('Q', [a, d], [b, c], { lead: `\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}` })
        };
      } else if (subType === 'inverse_def') {
        const a = this.randInt(2, 12);
        let b = this.randInt(2, 12, [a]);
        while (this.gcd(a, b) !== 1) b = this.randInt(2, 12, [a]);
        return {
          chapterId: '4N2',
          tier: 2,
          title: "Inverse d'une fraction",
          statement: `Quel est l'inverse de la fraction $\\frac{${a}}{${b}}$ ? (Donner sous la forme a/b)`,
          type: 'exact',
          answer: `${b}/${a}`,
          hint1: "L'inverse d'une fraction non nulle $\\frac{a}{b}$ est $\\frac{b}{a}$.",
          solution: `L'inverse de $\\frac{${a}}{${b}}$ est :\n$$\\frac{1}{\\frac{${a}}{${b}}} = \\frac{${b}}{${a}}$$`
        };
      } else if (subType === 'div_int_frac') {
        const k = this.randInt(2, 9);
        const a = this.randInt(1, 6);
        let b = this.randInt(2, 9, [a]);
        while (this.gcd(a, b) !== 1) b = this.randInt(2, 9, [a]);
        const num = k * b;
        const den = a;
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: '4N2',
          tier: 2,
          title: "Division d'un entier par une fraction",
          statement: `Calculer et simplifier si possible :\n$$D = ${k} \\div \\frac{${a}}{${b}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 6/5",
          hint1: `Diviser par $\\frac{${a}}{${b}}$ revient à multiplier par son inverse $\\frac{${b}}{${a}}$ : $${k} \\times \\frac{${b}}{${a}}$.`,
          solution: this._h4_prodSol('D', [k, b], [a], { lead: `${k} \\times \\frac{${b}}{${a}}` })
        };
      } else {
        const a = this.randInt(2, 9);
        let b = this.randInt(2, 9, [a]);
        while (this.gcd(a, b) !== 1) b = this.randInt(2, 9, [a]);
        const k = this.randInt(2, 6);
        const num = a;
        const den = b * k;
        const [sN, sD] = this.simplifyFraction(num, den);
        return {
          chapterId: '4N2',
          tier: 2,
          title: "Division d'une fraction par un entier",
          statement: `Calculer et simplifier si possible :\n$$D = \\frac{${a}}{${b}} \\div ${k}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 2/15",
          hint1: `Diviser par $${k}$ revient à multiplier par son inverse $\\frac{1}{${k}}$ : $\\frac{${a}}{${b}} \\times \\frac{1}{${k}}$.`,
          solution: this._h4_prodSol('D', [a, 1], [b, k], { lead: `\\frac{${a}}{${b}} \\times \\frac{1}{${k}}` })
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['add_mult', 'sub_mult', 'par_mult', 'div_add']);
      if (subType === 'add_mult') {
        const b = this.randChoice([2, 3, 5]);
        let a; do { a = this.randInt(1, 4); } while (this.gcd(a, b) !== 1);
        const d = this.randChoice([2, 4]);
        let c; do { c = this.randInt(1, 3); } while (this.gcd(c, d) !== 1);
        const f = this.randChoice([3, 5]);
        let e; do { e = this.randInt(1, 3); } while (this.gcd(e, f) !== 1);
        const prodNum = c * e;
        const prodDen = d * f;
        const numTotal = a * prodDen + prodNum * b;
        const denTotal = b * prodDen;
        const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
        const [pN, pD] = this.simplifyFraction(prodNum, prodDen);
        return {
          chapterId: '4N2',
          tier: 3,
          title: "Opérations combinées : addition et produit",
          statement: `Calculer et simplifier si possible :\n$$A = \\frac{${a}}{${b}} + \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 7/10",
          hint1: `La multiplication est prioritaire : calcule d'abord $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${prodNum}}{${prodDen}}$, puis additionne avec $\\frac{${a}}{${b}}$.`,
          solution: `1. Multiplication prioritaire :\n${this._h4_prodSol(`\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}`, [c, e], [d, f])}\n2. Addition, au même dénominateur :\n${this._h4_sumSol('A', a, b, '+', pN, pD)}`
        };
      } else if (subType === 'sub_mult') {
        const b = this.randChoice([2, 3]);
        let a; do { a = this.randInt(2, 5); } while (this.gcd(a, b) !== 1);
        const c = 1;
        const d = this.randChoice([2, 3]);
        const e = 1;
        const f = this.randChoice([4, 5]);
        const prodNum = c * e;
        const prodDen = d * f;
        const numTotal = a * prodDen - prodNum * b;
        const denTotal = b * prodDen;
        const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
        return {
          chapterId: '4N2',
          tier: 3,
          title: "Opérations combinées : soustraction et produit",
          statement: `Calculer et simplifier si possible :\n$$B = \\frac{${a}}{${b}} - \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 11/12",
          hint1: `Calcule d'abord le produit prioritaire $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$, puis soustrais.`,
          solution: `1. Produit : $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${prodNum}}{${prodDen}}$.\n2. Différence, au même dénominateur :\n${this._h4_sumSol('B', a, b, '-', prodNum, prodDen)}`
        };
      } else if (subType === 'par_mult') {
        const b = this.randChoice([4, 5, 6, 7, 9]);
        const a = this.randInt(1, 3);
        const c = this.randInt(1, 3);
        const sumNum = a + c;
        const f = this.randChoice([3, 5, 7]);
        let e; do { e = this.randInt(1, 4); } while (this.gcd(e, f) !== 1);
        const numTotal = sumNum * e;
        const denTotal = b * f;
        const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
        const [rN, rD] = this.simplifyFraction(sumNum, b);
        const sumF = this.formatFraction(sumNum, b);
        return {
          chapterId: '4N2',
          tier: 3,
          title: "Opérations combinées avec parenthèses prioritaires",
          statement: `Calculer et simplifier si possible :\n$$C = \\left(\\frac{${a}}{${b}} + \\frac{${c}}{${b}}\\right) \\times \\frac{${e}}{${f}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 4/5",
          hint1: `Les parenthèses sont prioritaires : calcule d'abord $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${b}}$, puis multiplie par $\\frac{${e}}{${f}}$.`,
          solution: `1. Parenthèse prioritaire :\n$$\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${b}}${rD !== b ? ` = ${sumF}` : ''}$$\n2. Produit :\n${this._h4_prodSol('C', [rN, e], rD === 1 ? [f] : [rD, f], { lead: `${sumF} \\times \\frac{${e}}{${f}}` })}`
        };
      } else {
        const a = this.randChoice([1, 3, 5]);
        const b = 2;
        const c = this.randChoice([3, 5]);
        const d = 4;
        const divNum = a * d;
        const divDen = b * c;
        const e = this.randChoice([1, 2]);
        const f = 3;
        const [sDivN, sDivD] = this.simplifyFraction(divNum, divDen);
        const numTotal = sDivN * f + e * sDivD;
        const denTotal = sDivD * f;
        const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
        return {
          chapterId: '4N2',
          tier: 3,
          title: "Opérations combinées : division puis addition",
          statement: `Calculer et simplifier si possible :\n$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} + \\frac{${e}}{${f}}$$`,
          type: 'exact',
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 1",
          hint1: `Effectue la division en gardant toute l'expression : $D = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} + \\frac{${e}}{${f}}$.`,
          solution: `1. La division est prioritaire : on multiplie par l'inverse du diviseur.\n${this._h4_prodSol(`\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}`, [a, d], [b, c], { lead: `\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}` })}\n2. Addition, au même dénominateur :\n${this._h4_sumSol('D', sDivN, sDivD, '+', e, f)}`
      };
    }
    } else {
      let a, b, c, d, e, f, g, h;
      const frac = () => {
        let n, den;
        do { den = this.randInt(2, 7); n = this.randInt(1, 6); } while (this.gcd(n, den) !== 1);
        return [n, den];
      };
      do {
        [a, b] = frac(); [c, d] = frac(); [e, f] = frac(); [g, h] = frac();
      } while (a * d - c * b <= 0 || b === d || f === h);
      const topN = a * d - c * b;
      const topD = b * d;
      const bottomN = e * h + g * f;
      const bottomD = f * h;
      const finalN = topN * bottomD;
      const finalD = topD * bottomN;
      const fr = (x, y) => `\\frac{${x}}{${y}}`;
      const expr = `\\frac{${fr(a, b)} - ${fr(c, d)}}{${fr(e, f)} + ${fr(g, h)}}`;
      return {
        chapterId: '4N2',
        tier: 4,
        title: "Défi : Fraction à étages complexe (Quotient composé)",
        statement: `Calculer et simplifier si possible la valeur exacte de :\n$$F = ${expr}$$`,
        type: 'exact',
        answer: this.fracAnswer(finalN, finalD),
        hint1: "Calcule séparément le numérateur et le dénominateur (même dénominateur), puis divise en multipliant par l'inverse.",
        solution: `**Étape 1 (numérateur).** $$${fr(a, b)} - ${fr(c, d)} = \\frac{${a * d} - ${c * b}}{${topD}} = ${fr(topN, topD)}$$\n**Étape 2 (dénominateur).** $$${fr(e, f)} + ${fr(g, h)} = \\frac{${e * h} + ${g * f}}{${bottomD}} = ${fr(bottomN, bottomD)}$$\n**Étape 3 (quotient).** Diviser, c'est multiplier par l'inverse :\n${this._h4_prodSol('F', [topN, bottomD], [topD, bottomN], { lead: `${fr(topN, topD)} \\times ${fr(bottomD, bottomN)}` })}`
      };    }
  },
_h4_fams4N2(t) {
    const Q = o => this._h4_Q('4N2', t, o);
    const F = (n, d) => this._h4_fr(n, d);
    const Fr = (n, d) => this._h4_fr(n, d, false);
    const A = (n, d) => this.fracAnswer(n, d);
    const H2_PROD = 'Pour multiplier deux fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$. Le signe se trouve avec la règle des signes, et on simplifie avant de multiplier si possible.';
    const H2_DIV = 'Diviser par une fraction non nulle, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
    const H2_SUM = 'Pour additionner ou soustraire deux fractions, on les écrit d\'abord avec un même dénominateur, puis on additionne (ou soustrait) les numérateurs.';
    const pf = () => {
      const b = this.randInt(2, 9); let a; do { a = this.randInt(1, 11); } while (a === b);
      return [a, b];
    };
    const pfi = () => {
      const b = this.randInt(2, 9); let a; do { a = this.randInt(1, 11); } while (this.gcd(a, b) !== 1);
      return [a, b];
    };
    const lcm = (x, y) => x * y / this.gcd(x, y);
    const Qm = (o, good, bad) => this._h4_mcq('4N2', t, o, good, bad);
    const conv = (n, d, L) => (d === L ? null : `${Fr(n, d)} = \\frac{${n * L / d}}{${L}}`);
    const comparer = (n1, d1, n2, d2) => {
      const X = Fr(n1, d1), Y = Fr(n2, d2), L = lcm(d1, d2);
      const N1 = n1 * L / d1, N2 = n2 * L / d2;
      const op = N1 < N2 ? '<' : N1 > N2 ? '>' : '=';
      const rel = o => `$${X} ${o} ${Y}$`;
      const ch = [conv(n1, d1, L), conv(n2, d2, L)].filter(Boolean);
      let hint1, hint2, solution;
      if ((n1 < 0) !== (n2 < 0)) {
        hint1 = 'Regarde d\'abord le signe de chacun des deux nombres.';
        hint2 = 'Un nombre négatif est toujours plus petit qu\'un nombre positif.';
        solution = `**Méthode.** $${n1 < 0 ? X : Y}$ est négatif et $${n1 < 0 ? Y : X}$ est positif. Or un nombre négatif est toujours plus petit qu'un nombre positif.\n**Conclusion :** $${X} ${op} ${Y}$.`;
      } else if (d1 === d2) {
        hint1 = 'Les deux fractions ont le même dénominateur, qui est positif : compare leurs numérateurs.';
        hint2 = `Il reste à comparer $${n1}$ et $${n2}$${n1 < 0 ? ' : aide-toi de la droite graduée' : ''}.`;
        solution = `**Méthode.** Les deux fractions ont le même dénominateur positif : elles sont rangées comme leurs numérateurs.\n$$${n1} ${op} ${n2}$$\n**Conclusion :** $${X} ${op} ${Y}$.`;
      } else {
        hint1 = 'Écris les deux fractions avec un même dénominateur positif, puis compare leurs numérateurs.';
        hint2 = `Le dénominateur $${L}$ convient. ${ch.length > 1 ? `Par exemple, $${ch[0]}$. Écris aussi l'autre fraction avec ce dénominateur.` : `Multiplie le numérateur et le dénominateur de $${d1 === L ? Y : X}$ par $${L / (d1 === L ? d2 : d1)}$.`} Il reste à comparer les numérateurs.`;
        solution = `**Étape 1 (même dénominateur).** Le dénominateur positif $${L}$ convient :\n$$${ch.join(' \\quad \\text{et} \\quad ')}$$\n**Étape 2 (comparaison).** On compare les numérateurs :\n$$${N1} ${op} ${N2}$$\n**Conclusion :** $${X} ${op} ${Y}$.`;
      }
      return Qm({
        title: 'Comparer deux fractions',
        statement: `Comparer les nombres $${X}$ et $${Y}$. Quelle relation est vraie ?`,
        hint1, hint2, solution,
        _v: { k: '4N2.comparer', n1, d1, n2, d2 }
      }, rel(op), ['<', '>', '='].filter(o => o !== op).map(rel));
    };
    const T = {
      1: [
        () => {
          const [a, b] = pf(), [c, d] = pf();
          const s1 = this.randChoice([1, -1]), s2 = s1 > 0 ? -1 : this.randChoice([1, -1]);
          const n1 = s1 * a, n2 = s2 * c;
          const N = n1 * n2, D = b * d;
          return Q({
            title: 'Produit de fractions de signes quelconques',
            statement: `Calculer et simplifier si possible :\n$$P = ${Fr(n1, b)} \\times ${n2 < 0 ? `\\left(${Fr(n2, d)}\\right)` : Fr(n2, d)}$$`,
            answer: A(N, D),
            hint1: 'Commence par le signe du produit (règle des signes), puis multiplie les numérateurs entre eux et les dénominateurs entre eux.',
            hint2: H2_PROD,
            solution: `**Étape 1 (signe).** ${(n1 < 0) === (n2 < 0) ? 'Deux facteurs de même signe : le produit est positif.' : 'Deux facteurs de signes contraires : le produit est négatif.'}\n**Étape 2 (produit).** ${this._h4_prodSol('P', [a, c], [b, d], { sign: (n1 < 0) !== (n2 < 0) ? '-' : '' })}`,
            _v: { k: '4N2.prodRel', n1, d1: b, n2, d2: d }
          });
        },
        () => {
          const d = this.randInt(2, 9), k = this.randInt(2, 12);
          let n; do { n = this.randInt(1, d - 1); } while (this.gcd(n, d) !== 1);
          const Qt = d * k, v = n * k;
          const ctx = this.randChoice([['élèves d\'une classe de', 'élèves', 'sont externes'], ['pages d\'un livre de', 'pages', 'ont déjà été lues'], ['km d\'une randonnée de', 'km', 'ont déjà été parcourus']]);
          return Q({
            title: 'Fraction d\'une quantité',
            statement: `Les $${F(n, d)}$ des ${ctx[0]} $${Qt}$ ${ctx[1]} ${ctx[2]}.\n**Combien cela représente-t-il ${ctx[1] === 'élèves' ? 'd\'élèves' : `de ${ctx[1]}`} ?**`,
            answer: String(v),
            hint1: '« Prendre les $\\frac{a}{b}$ de » une quantité revient à multiplier cette quantité par $\\frac{a}{b}$.',
            hint2: `$\\frac{a}{b} \\times Q = \\frac{a \\times Q}{b} = a \\times (Q \\div b)$ : on peut d'abord diviser par $b$, puis multiplier par $a$.`,
            solution: `**Méthode.** Prendre une fraction d'une quantité, c'est multiplier.\n$$${F(n, d)} \\times ${Qt} = ${n} \\times (${Qt} \\div ${d}) = ${n} \\times ${k} = ${v}$$\n**Conclusion :** cela représente ${v} ${ctx[1]}.`,
            _v: { k: '4N2.fracDe', n, d, Qt }
          });
        },
        () => {
          const [p1, p2] = this.randChoice([[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [2, 2]]);
          const p = Math.max(p1, p2);
          const tire = pi => (pi === p ? this.randInt(2, 49) : this.randInt(2, 9));
          let i1, i2, N, D;
          do {
            i1 = tire(p1); i2 = tire(p2);
            N = i1 * 10 ** (p - p1); D = i2 * 10 ** (p - p2);
          } while ((p1 > 0 && i1 % 10 === 0) || (p2 > 0 && i2 % 10 === 0) || N === D);
          const s = this.randChoice([1, -1]), k = 10 ** p;
          const x = this.formatDecimal(s * i1 / 10 ** p1), y = this.formatDecimal(i2 / 10 ** p2);
          const pool = [p1 > p2 ? [i1, i2] : [N * 10, D], p1 < p2 ? [i1, i2] : [N, D * 10], [D, N]];
          const bad = pool.map(([u, w]) => `$${Fr(s * u, w)}$`);
          return Qm({
            title: 'Écrire un quotient de décimaux comme quotient d\'entiers',
            statement: `Écrire le quotient $\\dfrac{${x}}{${y}}$ sous la forme d'un quotient de deux entiers relatifs.`,
            hint1: 'Multiplie le numérateur et le dénominateur par une même puissance de $10$, choisie pour que les deux deviennent entiers.',
            hint2: `Il y a au plus ${p === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule : multiplie le numérateur et le dénominateur par $${k}$.`,
            solution: `**Méthode.** Un quotient ne change pas quand on multiplie son numérateur et son dénominateur par un même nombre non nul. On choisit ici $${k}$, pour que les deux deviennent entiers.\n$$\\frac{${x}}{${y}} = \\frac{${x} \\times ${k}}{${y} \\times ${k}} = ${Fr(s * N, D)}$$\n**Conclusion :** ce quotient s'écrit comme un quotient de deux entiers relatifs : c'est un nombre rationnel.`,
            _v: { k: '4N2.quotEntiers', i1: s * i1, p1, i2, p2 }
          }, `$${Fr(s * N, D)}$`, bad);
        },
        () => {
          const s = this.randInt(1, 3) === 1 ? -1 : 1;
          if (this.randChoice([true, false])) {
            const d = this.randInt(3, 13);
            let a, c; do { a = this.randInt(1, 2 * d); c = this.randInt(1, 2 * d); } while (a === c);
            return comparer(s * a, d, s * c, d);
          }
          const b = this.randInt(2, 8), k = this.randInt(2, 5);
          let a; do { a = this.randInt(1, 2 * b - 1); } while (this.gcd(a, b) !== 1);
          const c = this.randInt(1, 6) === 1 ? a * k : Math.max(1, a * k + this.randChoice([-3, -2, -1, 1, 2, 3]));
          return this.randChoice([true, false]) ? comparer(s * a, b, s * c, b * k) : comparer(s * c, b * k, s * a, b);
        }
      ],
      2: [
        () => {
          const [a, b] = pf(); let c, d; do { [c, d] = pf(); } while (c < 2);
          const s1 = this.randChoice([1, -1]), s2 = this.randChoice([1, -1]);
          const n1 = s1 * a, n2 = s2 * c;
          const N = n1 * d, D = b * n2;
          return Q({
            title: 'Quotient de fractions relatives',
            statement: `Calculer et simplifier si possible :\n$$Q = ${Fr(n1, b)} \\div ${s2 < 0 ? `\\left(${Fr(n2, d)}\\right)` : Fr(n2, d)}$$`,
            answer: A(N, D),
            hint1: 'Remplace la division par une multiplication par l\'inverse du diviseur ; le signe de l\'inverse est le même que celui du nombre.',
            hint2: H2_DIV,
            solution: `**Étape 1 (inverse).** L'inverse de $${Fr(n2, d)}$ est $${Fr(d * s2, c)}$.\n**Étape 2 (produit).** ${this._h4_prodSol('Q', [a, d], [b, c], { sign: (n1 < 0) !== (n2 < 0) ? '-' : '', lead: `${Fr(n1, b)} \\times ${s2 < 0 ? `\\left(${Fr(d * s2, c)}\\right)` : Fr(d, c)}` })}`,
            _v: { k: '4N2.divRel', n1, d1: b, n2, d2: d }
          });
        },
        () => {
          const kind = this.randChoice(['ent', 'dec', 'fr']);
          let latex, n, d, expl;
          if (kind === 'ent') { const x = this.randInt(2, 12) * this.randChoice([1, -1]); latex = `${x}`; n = 1; d = x; expl = `$${x} = ${Fr(x, 1)}$, donc son inverse est $${F(1, x)}$`; }
          else if (kind === 'dec') { const [x, nn, dd] = this.randChoice([[0.5, 1, 2], [0.25, 1, 4], [0.2, 1, 5], [0.75, 3, 4], [1.5, 3, 2], [2.5, 5, 2], [0.4, 2, 5]]); const s = this.randChoice([1, -1]); latex = this.formatDecimal(s * x); n = dd; d = s * nn; expl = `$${latex} = ${Fr(s * nn, dd)}$, donc son inverse est $${F(dd, s * nn)}$`; }
          else { const [a, b] = pfi(); const s = this.randChoice([1, -1]); latex = Fr(s * a, b); n = s * b; d = a; expl = `L'inverse de $${latex}$ est $${F(n, d)}$`; }
          return Q({
            title: 'Inverse d\'un nombre relatif',
            statement: `Donner l'inverse du nombre $${latex}$, sous forme d'un entier ou d'une fraction.`,
            answer: A(n, d),
            hint1: 'Écris d\'abord le nombre sous forme de fraction, puis échange numérateur et dénominateur (le signe ne change pas).',
            hint2: 'L\'inverse d\'un nombre $x$ non nul est le nombre $\\frac{1}{x}$ ; c\'est le nombre qui, multiplié par $x$, donne $1$. L\'inverse de $\\frac{a}{b}$ est $\\frac{b}{a}$.',
            solution: `**Méthode.** ${expl}.\n**Vérification :** $${latex} \\times ${F(n, d).startsWith('-') ? `\\left(${F(n, d)}\\right)` : F(n, d)} = 1$.`,
            _v: { k: '4N2.inverse', n, d }
          });
        },
        () => {
          const dec = this.randChoice([true, false]);
          const [q, m] = dec ? this.randChoice([[2, 5], [4, 25], [5, 2], [8, 125], [20, 5], [25, 4]]) : [this.randChoice([3, 6, 7, 9, 11, 12, 13, 15]), 0];
          const pMax = q === 8 ? 7 : Math.min(30, 3 * q);
          let p; do { p = this.randInt(1, pMax); } while (this.gcd(p, q) !== 1);
          const k = dec ? this.randChoice([1, 3, 3, 7]) : this.randChoice([1, 2, 5]);
          const n = p * k, d = q * k;
          const asDec = n < 100 && d < 100 && (n % 10 !== 0 || d % 10 !== 0) && this.randInt(1, 3) === 1;
          const x = asDec ? `\\dfrac{${this.formatDecimal(n / 10)}}{${this.formatDecimal(d / 10)}}` : `\\dfrac{${n}}{${d}}`;
          const steps = [];
          if (asDec) steps.push(`On multiplie le numérateur et le dénominateur par $10$ pour obtenir un quotient d'entiers :\n$$${x} = \\frac{${n}}{${d}}$$`);
          if (k > 1) steps.push(`On simplifie par $${k}$ :\n$$\\frac{${n}}{${d}} = \\frac{${p} \\times ${k}}{${q} \\times ${k}} = \\frac{${p}}{${q}}$$`);
          let concl;
          if (dec) {
            const Pm = p * m, Dm = q * m, val = this.formatDecimal(Pm / Dm), Dt = Dm === 1000 ? '1\\,000' : `${Dm}`;
            steps.push(`On écrit cette fraction avec le dénominateur $${Dt}$ :\n$$\\frac{${p}}{${q}} = \\frac{${p} \\times ${m}}{${q} \\times ${m}} = \\frac{${Pm}}{${Dt}} = ${val}$$`);
            concl = `oui, ce quotient est le nombre décimal $${val}$.`;
          } else {
            const rests = [], seen = new Set();
            let r = p % q;
            while (!seen.has(r)) { seen.add(r); rests.push(r); r = r * 10 % q; }
            let rd = p % q, digits = '';
            for (let i = 0; i < 6; i++) { rd *= 10; digits += Math.floor(rd / q); rd %= q; }
            steps.push(`On pose la division de $${p}$ par $${q}$. Les restes successifs sont ${rests.map(u => `$${u}$`).join(' ; ')}, puis de nouveau $${r}$. Un reste non nul revient : les mêmes calculs recommencent sans fin, donc la division ne s'arrête jamais.\n$$${p} \\div ${q} = ${Math.floor(p / q)}{,}${digits}\\ldots$$`);
            concl = 'non, ce quotient n\'est pas un nombre décimal : c\'est un nombre rationnel non décimal.';
          }
          const good = dec ? 'Oui' : 'Non';
          return Qm({
            title: 'Quotient décimal ou non',
            statement: `Le nombre $${x}$ est-il un nombre décimal ?`,
            hint1: 'Écris le nombre comme un quotient d\'entiers, simplifie-le si possible, puis essaie de l\'écrire avec un dénominateur $10$, $100$ ou $1\\,000$. Si tu n\'y arrives pas, pose la division.',
            hint2: `${asDec ? `En multipliant en haut et en bas par $10$, on obtient $\\frac{${n}}{${d}}$. ` : ''}${k > 1 ? `Cette fraction se simplifie par $${k}$. ` : 'Cette fraction ne se simplifie pas. '}Regarde ensuite si son dénominateur peut devenir $10$, $100$ ou $1\\,000$ ; sinon, pose la division et observe les restes.`,
            solution: `${steps.length === 1 ? `**Méthode.** ${steps[0]}` : steps.map((u, i) => `**Étape ${i + 1}.** ${u}`).join('\n')}\n**Conclusion :** ${concl}`,
            _v: { k: '4N2.decimal', n, d }
          }, good, [dec ? 'Non' : 'Oui']);
        },
        () => {
          if (this.randInt(1, 6) === 1) {
            const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 2], [5, 4], [7, 3]]);
            let k1, k2; do { k1 = this.randInt(2, 5); k2 = this.randInt(2, 5); } while (k1 === k2);
            const s = this.randChoice([1, -1]);
            return comparer(s * p * k1, q * k1, s * p * k2, q * k2);
          }
          let b, d; do { b = this.randInt(2, 12); d = this.randInt(2, 12); } while (b % d === 0 || d % b === 0 || lcm(b, d) > 60);
          let a, c; do { a = this.randInt(1, 2 * b - 1); c = this.randInt(1, 2 * d - 1); } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
          const r = this.randInt(1, 10);
          const s1 = r <= 5 ? 1 : r <= 8 ? -1 : this.randChoice([1, -1]);
          const s2 = r <= 5 ? 1 : r <= 8 ? -1 : -s1;
          return comparer(s1 * a, b, s2 * c, d);
        }
      ],
      3: [
        () => {
          const [n1, d1] = this.randChoice([[3, 4], [2, 3], [3, 5], [4, 5], [5, 6], [2, 5], [5, 8]]);
          const [n2, d2] = this.randChoice([[1, 3], [2, 5], [1, 4], [3, 7], [3, 4], [1, 2]]);
          const f1 = F(n1, d1), f2 = F(n2, d2);
          const enonce = this.randChoice([
            `Les $${f1}$ des élèves d'un collège sont demi-pensionnaires. Parmi eux, les $${f2}$ font du latin.\n**Quelle fraction des élèves du collège sont demi-pensionnaires et font du latin ?**`,
            `Les $${f1}$ des habitants d'un village ont voté. Parmi les votants, les $${f2}$ ont choisi le projet A.\n**Quelle fraction des habitants du village ont voté pour le projet A ?**`,
            `Dans un jardin, on cultive les $${f1}$ de la surface. On plante des tomates sur les $${f2}$ de cette surface cultivée.\n**Quelle fraction de la surface du jardin est plantée de tomates ?**`
          ]);
          return Q({
            title: 'Problème : fraction d\'une fraction',
            statement: `${enonce}\nSimplifier le résultat si possible.`,
            answer: A(n1 * n2, d1 * d2),
            hint1: '« Les $\\frac{a}{b}$ des $\\frac{c}{d}$ » : le mot « de » (ou « des ») se traduit par une multiplication.',
            hint2: H2_PROD,
            solution: `**Étape 1 (traduction).** On cherche les $${F(n2, d2)}$ des $${F(n1, d1)}$, soit $F = ${F(n2, d2)} \\times ${F(n1, d1)}$.\n**Étape 2 (calcul).** ${this._h4_prodSol('F', [n2, n1], [d2, d1])}\n**Conclusion :** cela représente $${F(n1 * n2, d1 * d2)}$ du total.`,
            _v: { k: '4N2.fracFrac', n1, d1, n2, d2 }
          });
        },
        () => {
          const [a, b] = pfi(), [c, d] = pfi();
          let e, f; do { [e, f] = pf(); } while (e < 2);
          const s = this.randChoice([1, -1]);
          const Nn = a * d - c * b, Dd = b * d;
          if (Nn === 0) return null;
          const N = Nn * f, D = Dd * (s * e);
          const g0 = this.gcd(Math.abs(Nn), Dd), n0 = Math.abs(Nn) / g0, d0 = Dd / g0;
          const inv = s < 0 ? `\\left(${Fr(-f, e)}\\right)` : Fr(f, e);
          return Q({
            title: 'Enchaînement : différence puis division',
            statement: `Calculer et simplifier si possible :\n$$E = \\left(${F(a, b)} - ${F(c, d)}\\right) \\div ${s < 0 ? `\\left(${Fr(-e, f)}\\right)` : Fr(e, f)}$$`,
            answer: A(N, D),
            hint1: 'Calcule d\'abord la parenthèse (même dénominateur), puis multiplie par l\'inverse du diviseur.',
            hint2: `${H2_SUM} ${H2_DIV}`,
            solution: `**Étape 1 (parenthèse).** On note $A$ la valeur de la parenthèse :\n${this._h4_sumSol('A', a, b, '-', c, d)}\n**Étape 2 (division).** Diviser par une fraction, c'est multiplier par son inverse.\n${this._h4_prodSol('E', [n0, f], d0 === 1 ? [e] : [d0, e], { sign: (Nn < 0) !== (s < 0) ? '-' : '', lead: `${F(Nn, Dd)} \\times ${inv}` })}\n**Conclusion :** $E = ${F(N, D)}$.`,
            _v: { k: '4N2.chaineDiv', a, b, c, d, e: s * e, f }
          });
        },
        () => {
          const L0 = this.randChoice([12, 18, 20, 24, 30, 36]);
          const divs = []; for (let b = 2; b <= 12; b++) if (L0 % b === 0) divs.push(b);
          let fs, tries = 0;
          do {
            fs = this.shuffle(divs.slice()).slice(0, 3).map(b => {
              let a; do { a = this.randInt(1, 2 * b - 1); } while (this.gcd(a, b) !== 1);
              return [(this.randInt(1, 4) === 1 ? -1 : 1) * a, b];
            });
          } while (new Set(fs.map(([n, d]) => n * L0 / d)).size < 3 && ++tries < 30);
          if (tries >= 30) return null;
          const L = fs.reduce((x, [, d]) => lcm(x, d), 1);
          const sorted = fs.slice().sort((x, y) => x[0] * y[1] - y[0] * x[1]);
          let shown; do { shown = this.shuffle(fs.slice()); } while (shown[0] === sorted[0] && shown[1] === sorted[1]);
          const chaine = ix => `$${ix.map(i => Fr(sorted[i][0], sorted[i][1])).join(' < ')}$`;
          const ch = shown.map(([n, d]) => conv(n, d, L)).filter(Boolean);
          const bad = [[2, 1, 0], ...this.shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1]]).slice(0, 2)].map(chaine);
          return Qm({
            title: 'Ranger des fractions',
            statement: `Ranger dans l'ordre croissant les nombres : ${shown.map(([n, d]) => `$${Fr(n, d)}$`).join(' ; ')}.`,
            hint1: 'Écris les trois nombres avec un même dénominateur positif, puis range-les selon leurs numérateurs.',
            hint2: `Le dénominateur $${L}$ convient. Par exemple, $${ch[0]}$. Écris de même les autres nombres.`,
            solution: `**Étape 1 (même dénominateur).** Le dénominateur positif $${L}$ convient :\n$$${ch.join(' \\quad ; \\quad ')}$$\n**Étape 2 (rangement).** On range les numérateurs :\n$$${sorted.map(([n, d]) => n * L / d).join(' < ')}$$\n**Conclusion :** ${chaine([0, 1, 2])}.`,
            _v: { k: '4N2.ranger', f: fs }
          }, chaine([0, 1, 2]), bad);
        },
        () => {
          const b = this.randInt(2, 12);
          let a; do { a = this.randInt(b + 1, 12 * b); } while (a % b === 0);
          const neg = this.randInt(1, 5) <= 2;
          const q = Math.floor(a / b), r = a % b, x = Fr(neg ? -a : a, b), pos = Fr(a, b);
          const base = `$$${a} = ${b} \\times ${q} + ${r}$$\ndonc $${pos} = ${q} + ${Fr(r, b)}$, avec $0 < ${Fr(r, b)} < 1$. Ainsi :\n$$${q} < ${pos} < ${q + 1}$$`;
          return Q({
            title: 'Encadrer une fraction entre deux entiers consécutifs',
            statement: `Trouver l'entier relatif $n$ tel que :\n$$n < ${x} < n + 1$$`,
            answer: String(neg ? -(q + 1) : q),
            hint1: 'Effectue la division euclidienne du numérateur par le dénominateur : le quotient situe la fraction entre deux entiers consécutifs.',
            hint2: neg ? `Encadre d'abord $${pos}$ entre deux entiers consécutifs ; ensuite, prends les opposés : l'ordre s'inverse.` : `Cherche les deux multiples consécutifs de $${b}$ qui entourent $${a}$.`,
            solution: neg
              ? `**Étape 1 (division euclidienne).** ${base}\n**Étape 2 (opposés).** Prendre les opposés inverse l'ordre :\n$$${-(q + 1)} < ${x} < ${-q}$$\n**Conclusion :** $n = ${-(q + 1)}$.`
              : `**Étape 1 (division euclidienne).** ${base}\n**Conclusion :** $n = ${q}$.`,
            _v: { k: '4N2.encadrer', n: neg ? -a : a, d: b }
          });
        }
      ],
      4: [
        () => {
          const [a, b] = this.randChoice([[1, 4], [1, 3], [2, 5], [1, 5], [3, 8], [1, 6]]);
          const [c, d] = this.randChoice([[1, 3], [1, 2], [2, 3], [1, 4], [3, 5]]);
          const unit = (b * d) / this.gcd(b * d, (b - a) * (d - c));
          const S = unit * this.randInt(2, 6) * (unit < 40 ? 10 : 1);
          const R = S * (b - a) * (d - c) / (b * d);
          if (!Number.isInteger(R)) return null;
          return Q({
            title: 'Défi : retrouver la somme de départ',
            statement: `Inès dépense les $${F(a, b)}$ de son argent de poche pour un livre, puis les $${F(c, d)}$ **de ce qui lui reste** pour une place de cinéma. Il lui reste alors $${R}$ €.\n**Quelle somme (en €) avait-elle au départ ?**`,
            answer: String(S),
            hint1: 'Exprime ce qui reste après chaque achat comme une fraction de la somme de départ, puis remonte au total.',
            hint2: `Après avoir dépensé les $\\frac{a}{b}$ d'une somme, il en reste $1 - \\frac{a}{b}$. Prendre « les $\\frac{c}{d}$ du reste » revient à multiplier ce reste par $\\frac{c}{d}$. Si $\\frac{p}{q}$ de la somme valent $R$, la somme vaut $R \\div \\frac{p}{q}$.`,
            solution: `**Étape 1.** Après le livre, il reste $1 - ${F(a, b)} = ${F(b - a, b)}$ de la somme.\n**Étape 2.** Après le cinéma, il reste $1 - ${F(c, d)} = ${F(d - c, d)}$ de ce reste, soit $${F(d - c, d)} \\times ${F(b - a, b)} = ${F((b - a) * (d - c), b * d)}$ de la somme de départ.\n**Étape 3.** Ces $${F((b - a) * (d - c), b * d)}$ valent $${R}$ €, donc la somme de départ vaut $${R} \\div ${F((b - a) * (d - c), b * d)} = ${S}$.\n**Conclusion :** Inès avait $${S}$ € au départ.`,
            _v: { k: '4N2.reste', a, b, c, d, R }
          });
        },
        () => {
          const [a, b] = pfi(), [c, d] = pf();
          const s = this.randChoice([1, -1]);
          const N = s * c * b, D = d * a;
          return Q({
            title: 'Défi : facteur manquant fractionnaire',
            statement: `Trouver le nombre $x$ tel que :\n$$${F(a, b)} \\times x = ${Fr(s * c, d)}$$\nDonner $x$ sous forme de fraction, simplifiée si possible.`,
            answer: A(N, D),
            hint1: 'Le facteur manquant s\'obtient en divisant le produit par le facteur connu.',
            hint2: `Si $\\frac{a}{b} \\times x = k$, alors $x = k \\div \\frac{a}{b} = k \\times \\frac{b}{a}$. ${H2_DIV}`,
            solution: `**Étape 1.** $x = ${Fr(s * c, d)} \\div ${F(a, b)}$.\n**Étape 2.** Diviser par une fraction, c'est multiplier par son inverse.\n${this._h4_prodSol('x', [c, b], a === 1 ? [d] : [d, a], { sign: s < 0 ? '-' : '', lead: `${Fr(s * c, d)} \\times ${F(b, a)}` })}\n**Vérification :** $${F(a, b)} \\times ${F(N, D).startsWith('-') ? `\\left(${F(N, D)}\\right)` : F(N, D)} = ${F(s * c, d)}$.`,
            _v: { k: '4N2.facteur', a, b, c: s * c, d }
          });
        },
        () => {
          const [a, b] = pfi(), [c, d] = pfi(), [e, f] = pfi(), [g, h] = pfi();
          const sN = e * h + g * f, sD = f * h;
          const pN = c * sN, pD = d * sD;
          const N = a * pD - pN * b, D = b * pD;
          if (N === 0 || D > 5000) return null;
          const gS = this.gcd(sN, sD), sn = sN / gS, sd = sD / gS, gP = this.gcd(c * sn, d * sd), pn = c * sn / gP, pd = d * sd / gP;
          return Q({
            title: 'Défi : quatre opérations sur les fractions',
            statement: `Calculer et simplifier si possible :\n$$K = ${F(a, b)} - ${F(c, d)} \\times \\left(${F(e, f)} + ${F(g, h)}\\right)$$`,
            answer: A(N, D),
            hint1: 'Ordre des calculs : la parenthèse, puis le produit, puis la soustraction. Simplifie à chaque étape pour garder des nombres raisonnables.',
            hint2: `${H2_SUM} ${H2_PROD}`,
            solution: `**Étape 1 (parenthèse).** ${this._h4_sumSol('S', e, f, '+', g, h)}\n**Étape 2 (produit).** ${this._h4_prodSol('P', [c, sn], sd === 1 ? [d] : [d, sd], { lead: `${F(c, d)} \\times ${F(sn, sd)}` })}\n**Étape 3 (différence).** ${this._h4_sumSol('K', a, b, '-', pn, pd)}\n**Conclusion :** $K = ${F(N, D)}$.`,
            _v: { k: '4N2.quatreOps', a, b, c, d, e, f, g, h }
          });
        },
        () => {
          const denoms = [2, 3, 4, 5, 6, 8];
          let n1, d1, n2, d2, L0;
          do {
            d1 = this.randChoice(denoms); d2 = this.randChoice(denoms);
            n1 = this.randInt(1, d1 - 1); n2 = this.randInt(1, d2 - 1);
            L0 = lcm(d1, d2);
          } while (d1 === d2 || this.gcd(n1, d1) !== 1 || this.gcd(n2, d2) !== 1 || L0 > 30);
          if (n1 * d2 > n2 * d1) [n1, d1, n2, d2] = [n2, d2, n1, d1];
          const s = this.randChoice([1, 1, -1]);
          const lo = s > 0 ? [n1, d1] : [-n2, d2], hi = s > 0 ? [n2, d2] : [-n1, d1];
          const L = L0 * this.randChoice([2, 3]);
          const A = lo[0] * L / lo[1], C = hi[0] * L / hi[1], M = this.randInt(A + 1, C - 1);
          const pool = [A, C, C + this.randInt(1, 4), A - this.randInt(1, 4)].filter(v => v !== 0 && (v > 0) === (s > 0));
          const fo = v => `$${Fr(v, L)}$`;
          const X = Fr(lo[0], lo[1]), Y = Fr(hi[0], hi[1]), cl = conv(lo[0], lo[1], L), ch = conv(hi[0], hi[1], L);
          return Qm({
            title: 'Trouver une fraction entre deux nombres',
            statement: `Parmi ces fractions, laquelle est comprise **strictement** entre $${X}$ et $${Y}$ ?`,
            hint1: 'Écris les deux nombres avec le dénominateur des propositions, puis compare les numérateurs.',
            hint2: `Par exemple, $${cl}$. Écris de même l'autre nombre avec ce dénominateur.`,
            solution: `**Étape 1 (même dénominateur).** On écrit les deux nombres avec le dénominateur $${L}$ des propositions :\n$$${cl} \\quad \\text{et} \\quad ${ch}$$\n**Étape 2 (comparaison).** Une fraction de dénominateur $${L}$ convient si son numérateur est compris strictement entre $${A}$ et $${C}$.\n**Conclusion :** $${A} < ${M} < ${C}$, donc seule $${Fr(M, L)}$ convient.`,
            _v: { k: '4N2.intercaler', lo, hi }
          }, fo(M), this.shuffle(pool).slice(0, 3).map(fo));
        },
        () => {
          let a, b, m10;
          do {
            b = this.randChoice([3, 6, 7, 9, 11, 12, 13]);
            a = this.randInt(2, 30);
            m10 = Math.floor(10 * a / b);
          } while (this.gcd(a, b) !== 1 || m10 % 10 === 0);
          const m = this.formatDecimal(m10 / 10), m2 = this.formatDecimal((m10 + 1) / 10);
          let rd = a % b, digits = '';
          for (let i = 0; i < 3; i++) { rd *= 10; digits += Math.floor(rd / b); rd %= b; }
          return Q({
            title: 'Encadrer une fraction au dixième',
            statement: `Trouver le nombre décimal $m$, ayant un seul chiffre après la virgule, tel que :\n$$m < \\frac{${a}}{${b}} < m + 0{,}1$$`,
            answer: this.formatDecimal(m10 / 10, { text: true }),
            hint1: 'Effectue la division du numérateur par le dénominateur et arrête-toi au chiffre des dixièmes.',
            hint2: `Vérifie ta valeur : $m \\times ${b}$ doit être inférieur à $${a}$, et $(m + 0{,}1) \\times ${b}$ supérieur à $${a}$.`,
            solution: `**Étape 1 (division).** $$${a} \\div ${b} = ${Math.floor(a / b)}{,}${digits}\\ldots$$\n**Étape 2 (vérification).** $${m} \\times ${b} = ${this.formatDecimal(m10 * b / 10)} < ${a}$ et $${m2} \\times ${b} = ${this.formatDecimal((m10 + 1) * b / 10)} > ${a}$.\n**Conclusion :** $${m} < \\frac{${a}}{${b}} < ${m2}$, donc $m = ${m}$.`,
            _v: { k: '4N2.dixieme', n: a, d: b }
          });
        }
      ]
    };
    return T[t].concat(this._h4_fams4N2b(t));
  },
_h4_fams4N2b(t) {
    const Q = o => this._h4_Q('4N2', t, o);
    const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
    const fac = n => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } return o; };
    const tex = f => f.map(([p, e]) => (e === 1 ? String(p) : `${p}^${e}`)).join(' \\times ');
    const omega = f => f.reduce((s, [, e]) => s + e, 0);
    const spf = n => { for (let p = 2; ; p++) if (n % p === 0) return p; };
    const chain = n => {
      const left = [], parts = []; let r = n;
      for (let p = 2; r > 1;) {
        if (r % p === 0) { left.push(p); r /= p; if (r > 1) parts.push(`${left.join(' \\times ')} \\times ${r}`); } else p++;
      }
      return `$$${n} = ${parts.join(' = ')}$$`;
    };
    const decompOk = n => { const f = fac(n); return f.length >= 2 && omega(f) >= 3 && f[f.length - 1][0] <= 19; };
    const decompQ = N => {
      const f = fac(N), ex = [];
      f.forEach(([p, e]) => { for (let i = 0; i < e; i++) ex.push(p); });
      const mm = ex[0] * ex[1];
      const merged = `$${mm} \\times ${tex(fac(N / mm))}$`;
      const f2 = f.map(x => x.slice()); f2[this.randInt(0, f2.length - 1)][1]++;
      const f3 = f.map(x => x.slice()); f3[f3.length - 1][0] = PR[PR.indexOf(f3[f3.length - 1][0]) + 1];
      return this._h4_mcq('4N2', t, {
        title: 'Décomposition en produit de facteurs premiers',
        statement: `Quelle est la **décomposition en produit de facteurs premiers** de $${N}$ ?`,
        hint1: 'Divise par le plus petit nombre premier possible, puis recommence avec le quotient obtenu.',
        hint2: 'Pour chaque proposition, vérifie deux choses : tous les facteurs sont-ils premiers ? le produit redonne-t-il bien le nombre de départ ?',
        solution: `On divise successivement par le plus petit nombre premier possible :\n${chain(N)}\n**Conclusion :** $${N} = ${tex(f)}$.\nDans ${merged}, le facteur $${mm}$ n'est pas premier.`,
        _v: { k: '4N2.decomp', N }
      }, `$${tex(f)}$`, [merged, `$${tex(f2)}$`, `$${tex(f3)}$`]);
    };
    const paire = () => {
      let a, b;
      do { a = this.randInt(2, 9); b = this.randInt(3, 13); } while (a >= b || this.gcd(a, b) !== 1);
      return [a, b];
    };
    const simpSol = (N, D, c, a, b) => `On décompose :\n$$${N} = ${tex(fac(N))} \\qquad ${D} = ${tex(fac(D))}$$\nLes facteurs premiers communs, chacun avec son plus petit exposant, donnent $${tex(fac(c))} = ${c}$.\n$$\\frac{${N}}{${D}} = \\frac{${c} \\times ${a}}{${c} \\times ${b}} = \\frac{${a}}{${b}}$$\n**Conclusion :** la fraction simplifiée est $\\frac{${a}}{${b}}$.`;
    const H_LOT = 'Le nombre de lots doit diviser chacune des quantités : décompose-les en produits de facteurs premiers.';
    const H_LOT2 = 'Le plus grand diviseur commun est le produit des facteurs premiers présents dans toutes les décompositions, chacun avec son plus petit exposant.';
    const lotBase = n => `$${n} = ${tex(fac(n))}$`;
    const T = {
      1: [
        () => {
          const p = this.randChoice(PR.filter(x => x >= 11));
          const cs = this.shuffle([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
          return this._h4_mcq('4N2', t, {
            title: 'Reconnaître un nombre premier',
            statement: `Parmi les nombres ${this.shuffle([p, ...cs]).map(x => `$${x}$`).join(', ')}, **lequel est un nombre premier ?**`,
            hint1: 'Un nombre premier a exactement deux diviseurs. Pour chaque proposition, cherche un diviseur autre que $1$ et lui-même.',
            hint2: 'Teste la divisibilité par les petits nombres premiers, dans l\'ordre. Pour le critère de divisibilité par $3$, regarde la somme des chiffres.',
            solution: `${cs.map(c => `$${c} = ${spf(c)} \\times ${c / spf(c)}$`).join(' ; ')} : ces trois nombres ne sont pas premiers.\n$${p}$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$ ; comme il est inférieur à $100$, il est premier.\n**Conclusion :** le nombre premier est $${p}$.`,
            _v: { k: '4N2.premier', opts: [p, ...cs] }
          }, `$${p}$`, cs.map(c => `$${c}$`));
        },
        () => decompQ(this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 66, 68, 70, 72, 75, 76, 78, 80, 84, 88, 90, 92, 96, 98, 99, 100].filter(decompOk)))
      ],
      2: [
        () => {
          let N;
          do { N = this.randInt(100, 500); } while (!decompOk(N));
          return decompQ(N);
        },
        () => {
          const p = this.randChoice([7, 11, 13]);
          const q = this.randChoice(PR.filter(x => x > p && x <= 37));
          const N = p * q;
          const avant = PR.filter(x => x < p);
          return Q({
            title: 'Plus petit facteur premier',
            statement: `Quel est le **plus petit nombre premier** qui divise $${N}$ ?`,
            answer: String(p),
            hint1: 'Teste les nombres premiers dans l\'ordre croissant, en utilisant d\'abord les critères de divisibilité que tu connais.',
            hint2: 'Quand un essai échoue, passe au nombre premier suivant et pose la division. Tu t\'arrêtes dès que le reste est nul.',
            solution: `$${N}$ n'est divisible par aucun des nombres ${avant.map(x => `$${x}$`).join(', ')}.\nEn revanche, $${N} = ${p} \\times ${q}$.\n**Conclusion :** le plus petit nombre premier qui divise $${N}$ est $${p}$.`,
            _v: { k: '4N2.ppfacteur', N }
          });
        },
        () => {
          const c = this.randChoice([6, 10, 12, 14, 15, 18, 20, 21, 28, 30, 36, 42]);
          const [a, b] = paire();
          const N = c * a, D = c * b;
          return Q({
            title: 'Simplifier avec des décompositions données',
            statement: `On donne $${N} = ${tex(fac(N))}$ et $${D} = ${tex(fac(D))}$.\n**Simplifier le plus possible la fraction** $\\dfrac{${N}}{${D}}$.`,
            answer: this.fracAnswer(a, b),
            acceptUnreduced: false,
            hint1: 'Écris la fraction en remplaçant le numérateur et le dénominateur par leurs décompositions.',
            hint2: 'Divise le numérateur et le dénominateur par chaque facteur premier commun, en tenant compte des exposants.',
            solution: simpSol(N, D, c, a, b),
            _v: { k: '4N2.simplDecomp', N, D }
          });
        }
      ],
      3: [
        () => {
          const c = this.randChoice([12, 18, 24, 30, 36, 42, 45, 60, 66, 70, 84]);
          const [a, b] = paire();
          const N = c * a, D = c * b;
          return Q({
            title: 'Simplifier une fraction par décomposition',
            statement: `En décomposant le numérateur et le dénominateur en produits de facteurs premiers, **simplifier le plus possible** la fraction $\\dfrac{${N}}{${D}}$.`,
            answer: this.fracAnswer(a, b),
            acceptUnreduced: false,
            hint1: 'Décompose le numérateur et le dénominateur en divisant par le plus petit nombre premier possible.',
            hint2: 'Une fois les deux décompositions écrites, repère les facteurs communs, avec leur plus petit exposant, et divise par ces facteurs.',
            solution: simpSol(N, D, c, a, b),
            _v: { k: '4N2.simplDecomp', N, D }
          });
        },
        () => {
          const [X, Y, C] = this.randChoice([['pommes', 'poires', 'paniers'], ['livres', 'magazines', 'cartons'], ['crayons', 'gommes', 'trousses'], ['billes', 'cartes', 'sachets'], ['feutres', 'règles', 'pochettes']]);
          let u, v;
          do { u = this.randInt(2, 9); v = this.randInt(2, 9); } while (u === v || this.gcd(u, v) !== 1);
          const g = this.randChoice([12, 14, 15, 18, 20, 21, 24, 28, 30, 36]);
          const a = g * u, b = g * v;
          return Q({
            title: 'Partage en lots identiques',
            statement: `On répartit $${a}$ ${X} et $${b}$ ${Y} dans des ${C} identiques, sans qu'il reste de ${X} ni de ${Y}.\n**Quel est le plus grand nombre de ${C} que l'on peut préparer ?**`,
            answer: String(g),
            hint1: H_LOT,
            hint2: H_LOT2,
            solution: `Le nombre de ${C} doit diviser à la fois $${a}$ et $${b}$.\n${lotBase(a)} et ${lotBase(b)}.\nLe produit des facteurs premiers communs, chacun avec son plus petit exposant, vaut $${tex(fac(g))} = ${g}$.\n**Conclusion :** on peut préparer au maximum $${g}$ ${C}, avec $${u}$ ${X} et $${v}$ ${Y} dans chaque lot.`,
            _v: { k: '4N2.partage', a, b }
          });
        },
        () => {
          const base = this.shuffle([2, 3, 5, 7]).slice(0, 3).sort((a, b) => a - b);
          const ex = base.map(p => this.randInt(1, p <= 3 ? 3 : 2));
          const f = base.map((p, i) => [p, ex[i]]);
          const absents = this.shuffle([2, 3, 5, 7, 11, 13].filter(p => !base.includes(p)));
          const goodF = [];
          base.forEach((p, i) => { const e = this.randInt(0, ex[i]); if (e) goodF.push([p, e]); });
          if (goodF.length < 2) return null;
          const good = goodF.reduce((m, [p, e]) => m * p ** e, 1);
          const N = f.reduce((m, [p, e]) => m * p ** e, 1);
          const b1 = base[0] ** (ex[0] + 1) * base[1], b2 = absents[0] * base[1], b3 = absents[1] * base[2];
          if (good === N || new Set([good, b1, b2, b3]).size < 4) return null;
          return this._h4_mcq('4N2', t, {
            title: 'Trouver un diviseur grâce à la décomposition',
            statement: `On donne $N = ${tex(f)}$.\n**Parmi les nombres suivants, lequel est un diviseur de $N$ ?**`,
            hint1: 'Décompose chaque proposition en produit de facteurs premiers, puis compare avec la décomposition de $N$.',
            hint2: 'Un diviseur de $N$ ne contient que des facteurs premiers de $N$, avec des exposants au plus égaux à ceux de $N$.',
            solution: `$${good} = ${tex(goodF)}$ : ses facteurs premiers figurent dans $N$, avec des exposants au plus égaux à ceux de $N$.\n$${b1} = ${tex(fac(b1))}$ : l'exposant de $${base[0]}$ est trop grand.\n$${b2} = ${tex(fac(b2))}$ : $${absents[0]}$ n'est pas un facteur premier de $N$.\n$${b3} = ${tex(fac(b3))}$ : $${absents[1]}$ n'est pas un facteur premier de $N$.\n**Conclusion :** le diviseur de $N$ est $${good}$.`,
            _v: { k: '4N2.diviseur', N, opts: [good, b1, b2, b3] }
          }, `$${good}$`, [b1, b2, b3].map(x => `$${x}$`));
        }
      ],
      4: [
        () => {
          let N, f, k, tries = 0;
          do {
            N = this.randInt(24, 600); f = fac(N);
            k = f.filter(([, e]) => e % 2 === 1).reduce((m, [p]) => m * p, 1);
          } while (++tries < 200 && !(k > 1 && k < N && f[f.length - 1][0] <= 13 && k <= 70));
          if (!(k > 1 && k < N)) return null;
          const R = Math.round(Math.sqrt(N * k));
          const impairs = f.filter(([, e]) => e % 2 === 1).map(([p]) => `$${p}$`);
          return Q({
            title: 'Défi : compléter pour obtenir un carré',
            statement: `**Quel est le plus petit entier $k$, supérieur ou égal à $1$, tel que $${N} \\times k$ soit le carré d'un nombre entier ?**`,
            answer: String(k),
            hint1: 'Dans la décomposition d\'un carré, tous les exposants sont pairs. Commence par décomposer le nombre donné.',
            hint2: 'Repère les facteurs premiers dont l\'exposant est impair : ce sont eux, et eux seuls, qu\'il faut compléter.',
            solution: `On décompose :\n${chain(N)}\nSoit $${N} = ${tex(f)}$. Dans le produit, chaque exposant doit devenir pair : il faut multiplier une fois de plus par ${impairs.length > 1 ? impairs.slice(0, -1).join(', ') + ' et ' + impairs[impairs.length - 1] : impairs[0]}.\nDonc $k = ${k}$ et $${N} \\times ${k} = ${N * k} = ${R}^2$.\n**Conclusion :** $k = ${k}$.`,
            _v: { k: '4N2.carre', N }
          });
        },
        () => {
          const [X, Y, Z, C] = this.randChoice([['stylos', 'cahiers', 'règles', 'kits'], ['oranges', 'pommes', 'bananes', 'paniers'], ['billes', 'cartes', 'images', 'sachets'], ['biscuits', 'bonbons', 'chocolats', 'ballotins']]);
          let u, v, w;
          do { u = this.randInt(2, 9); v = this.randInt(2, 9); w = this.randInt(2, 9); } while (u === v || v === w || u === w || this.gcd(this.gcd(u, v), w) !== 1);
          const g = this.randChoice([6, 8, 10, 12, 14, 15, 18, 20, 24]);
          const a = g * u, b = g * v, c = g * w;
          return Q({
            title: 'Défi : partage de trois quantités',
            statement: `On répartit $${a}$ ${X}, $${b}$ ${Y} et $${c}$ ${Z} dans le plus grand nombre possible de ${C} identiques, sans rien laisser de côté.\n**Combien d'articles, au total, contient alors chacun de ces ${C} ?**`,
            answer: String(u + v + w),
            hint1: H_LOT,
            hint2: `${H_LOT2} Il reste à diviser chaque quantité par ce nombre, puis à additionner.`,
            solution: `${lotBase(a)}, ${lotBase(b)} et ${lotBase(c)}.\nLe plus grand diviseur commun aux trois nombres est $${tex(fac(g))} = ${g}$ : on prépare $${g}$ ${C}.\nChacun contient $${a} \\div ${g} = ${u}$ ${X}, $${b} \\div ${g} = ${v}$ ${Y} et $${c} \\div ${g} = ${w}$ ${Z}, soit $${u} + ${v} + ${w} = ${u + v + w}$ articles.\n**Conclusion :** chacun contient $${u + v + w}$ articles.`,
            _v: { k: '4N2.partage3', a, b, c }
          });
        }
      ]
    };
    return T[t];
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N2() {
      const [a, b] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 7]]), [c, d] = pick([[2, 5], [3, 7], [5, 8], [4, 9], [7, 3], [5, 2]]);
      return {
        type: 'calcul', sujet: 'diviser par une fraction', intro: calculDe(), fausse: 2,
        lignes: [`$${fr(a, b)} \\div ${fr(c, d)}$`, `$= ${fr(b, a)} \\times ${fr(c, d)}$`, `$= ${fr(b * c, a * d)}$`],
        pourquoi: 'On multiplie par l\'inverse de la **seconde** fraction, celle par laquelle on divise. La première ne change pas.',
        correction: `$${fr(a, b)} \\times ${fr(d, c)} = ${fr(a * d, b * c)}$${G.gcd(a * d, b * c) > 1 ? ` $= ${G.formatFraction(a * d, b * c)}$` : ''}.`,
        demande: FRACTION, reponse: qa(a * d, b * c),
        indice: 'Quelle fraction doit-on remplacer par son inverse ?', indice2: 'Diviser par un nombre, c\'est multiplier par son inverse.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N2"] = "004ebf";
