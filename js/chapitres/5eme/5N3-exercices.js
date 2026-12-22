// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N3(tier = 1, mastery = 0) {
    return this._h5_run('5N3', tier, mastery);
  },
_h5_fr(n, d) {
    return `\\frac{${n}}{${d}}`;
  },
_h5_old5N3(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['missing_num', 'missing_den', 'simplify', 'decimal_val', 'factor', 'compare_same_den', 'compare_to_one']);
      if (subType === 'missing_num') {
        let num, den;
        do { num = this.randInt(2, 6); den = this.randInt(3, 8); } while (num % den === 0);
        const k = this.randInt(2, 5);
        const bigNum = num * k;
        const bigDen = den * k;
        return {
          chapterId: '5N3',
          tier: 1,
          title: "Fractions égales : trouver le numérateur manquant",
          statement: `Compléter l'égalité de fractions pour trouver le nombre manquant $x$ :\n$$\\frac{${num}}{${den}} = \\frac{x}{${bigDen}}$$`,
          type: "exact",
          answer: String(bigNum),
          hint1: `Remarque que le dénominateur est multiplié par $${k}$ ($${den} \\times ${k} = ${bigDen}$). Multiplie aussi le numérateur par $${k}$.`,
          solution: `$$\\frac{${num} \\times ${k}}{${den} \\times ${k}} = \\frac{${bigNum}}{${bigDen}} \\implies x = ${bigNum}$$`
        };
      } else if (subType === 'missing_den') {
        let num, den;
        do { num = this.randInt(2, 6); den = this.randInt(3, 8); } while (num % den === 0);
        const k = this.randInt(2, 5);
        const bigNum = num * k;
        const bigDen = den * k;
        return {
          chapterId: '5N3',
          tier: 1,
          title: "Fractions égales : trouver le dénominateur manquant",
          statement: `Compléter l'égalité de fractions pour trouver le nombre manquant $x$ :\n$$\\frac{${num}}{${den}} = \\frac{${bigNum}}{x}$$`,
          type: "exact",
          answer: String(bigDen),
          hint1: `Remarque que le numérateur a été multiplié par $${k}$ ($${num} \\times ${k} = ${bigNum}$). Multiplie aussi le dénominateur par $${k}$.`,
          solution: `$$\\frac{${num} \\times ${k}}{${den} \\times ${k}} = \\frac{${bigNum}}{${bigDen}} \\implies x = ${bigDen}$$`
        };
      } else if (subType === 'simplify') {
        const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7]];
        const [a, b] = this.randChoice(pairs);
        const k = this.randChoice([2, 3, 4, 5]);
        const bigNum = a * k;
        const bigDen = b * k;
        return {
          chapterId: '5N3',
          tier: 1,
          title: "Simplification de fraction",
          statement: `**Pour aller plus loin** : simplifier au maximum la fraction suivante pour la rendre irréductible (on ne peut plus la simplifier ensuite) :\n$$F = \\frac{${bigNum}}{${bigDen}}$$`,
          type: "exact",
          answer: `${a}/${b}`,
          hint1: `Trouve un diviseur commun au numérateur et au dénominateur (ici $${k}$). Divise en haut et en bas par $${k}$.`,
          solution: `$$F = \\frac{${bigNum} \\div ${k}}{${bigDen} \\div ${k}} = \\frac{${a}}{${b}}$$`
        };
      } else if (subType === 'decimal_val') {
        const decimals = [
          { num: 1, den: 2, ans: "0,5" },
          { num: 3, den: 2, ans: "1,5" },
          { num: 7, den: 2, ans: "3,5" },
          { num: 1, den: 4, ans: "0,25" },
          { num: 3, den: 4, ans: "0,75" },
          { num: 1, den: 5, ans: "0,2" },
          { num: 2, den: 5, ans: "0,4" },
          { num: 3, den: 5, ans: "0,6" },
          { num: 6, den: 5, ans: "1,2" },
          { num: 7, den: 10, ans: "0,7" },
          { num: 13, den: 10, ans: "1,3" }
        ];
        const item = this.randChoice(decimals);
        return {
          chapterId: '5N3',
          tier: 1,
          title: "Écriture décimale d'une fraction",
          statement: `Donner l'écriture décimale exacte du quotient :\n$$Q = \\frac{${item.num}}{${item.den}}$$`,
          type: "exact",
          answer: item.ans,
          hint1: `Effectue la division décimale de $${item.num}$ par $${item.den}$ ($${item.num} \\div ${item.den}$).`,
          solution: `$$Q = \\frac{${item.num}}{${item.den}} = ${item.num} \\div ${item.den} = ${item.ans.replace(',', '{,}')}$$`
        };
      } else if (subType === 'factor') {
        let num, den;
        do { num = this.randInt(2, 5); den = this.randInt(3, 7); } while (num % den === 0);
        const k = this.randInt(2, 6);
        const bigNum = num * k;
        const bigDen = den * k;
        return {
          chapterId: '5N3',
          tier: 1,
          title: "Coefficient multiplicateur entre fractions égales",
          statement: `Par quel nombre $k$ a-t-on multiplié le numérateur et le dénominateur de $\\frac{${num}}{${den}}$ pour obtenir $\\frac{${bigNum}}{${bigDen}}$ ?`,
          type: "exact",
          answer: String(k),
          hint1: `Calcule $${bigNum} \\div ${num}$ ou $${bigDen} \\div ${den}$.`,
          solution: `$$${num} \\times ${k} = ${bigNum} \\quad \\text{et} \\quad ${den} \\times ${k} = ${bigDen} \\implies k = ${k}$$`
        };
      } else if (subType === 'compare_same_den') {
        const d = this.randInt(4, 12);
        let a;
        do { a = this.randInt(1, d + 3); } while (a === d);
        let b;
        do { b = this.randInt(1, d + 3); } while (a === b || b === d);
        const askMax = Math.random() < 0.5;
        const targetNum = askMax ? Math.max(a, b) : Math.min(a, b);
        const label = askMax ? "la plus grande" : "la plus petite";
        const correctFrac = `$\\frac{${targetNum}}{${d}}$`;
        const opts = [`$\\frac{${a}}{${d}}$`, `$\\frac{${b}}{${d}}$`];
        return {
          chapterId: '5N3',
          tier: 1,
          title: `Comparaison de fractions de même dénominateur (${label})`,
          statement: `Entre les deux fractions $\\frac{${a}}{${d}}$ et $\\frac{${b}}{${d}}$ :\n**Quelle est ${label} fraction ?**`,
          type: "mcq",
          options: opts,
          answer: correctFrac,
          correctIndex: opts.indexOf(correctFrac),
          hint1: "Lorsque deux fractions ont le même dénominateur positif, la plus grande est celle qui a le plus grand numérateur.",
          solution: `Comme $${d} > 0$ et $${Math.min(a, b)} < ${Math.max(a, b)}$, on a $\\frac{${Math.min(a, b)}}{${d}} < \\frac{${Math.max(a, b)}}{${d}}$.\n${label.charAt(0).toUpperCase() + label.slice(1)} fraction est donc **$\\frac{${targetNum}}{${d}}$**.`
        };
      } else {
        const d = this.randInt(3, 11);
        const typeChoice = this.randChoice(['inf', 'sup', 'eq']);
        let n, correctOpt;
        if (typeChoice === 'inf') {
          n = this.randInt(1, d - 1);
          correctOpt = `Strictement inférieure à 1 (${n}/${d} < 1)`;
        } else if (typeChoice === 'sup') {
          n = d + this.randInt(1, 5);
          correctOpt = `Strictement supérieure à 1 (${n}/${d} > 1)`;
        } else {
          n = d;
          correctOpt = `Égale à 1 (${n}/${d} = 1)`;
        }
        const opts = [
          `Strictement inférieure à 1 (${n}/${d} < 1)`,
          `Égale à 1 (${n}/${d} = 1)`,
          `Strictement supérieure à 1 (${n}/${d} > 1)`
        ];
        return {
          chapterId: '5N3',
          tier: 1,
          title: "Comparer une fraction à 1",
          statement: `La fraction $\\frac{${n}}{${d}}$ est-elle inférieure à 1, égale à 1 ou supérieure à 1 ?`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: "Si le numérateur est plus petit que le dénominateur, la fraction est < 1. S'ils sont égaux, elle est = 1. Si le numérateur est plus grand, elle est > 1.",
          solution: `On compare les deux termes de la fraction : $${n} ${n < d ? '<' : (n > d ? '>' : '=')} ${d}$, donc $\\frac{${n}}{${d}} ${n < d ? '<' : (n > d ? '>' : '=')} 1$.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['add_same', 'sub_same', 'missing_term', 'add_three', 'int_add_frac']);
      if (subType === 'add_same') {
        const d = this.randInt(5, 12);
        const a = this.randInt(1, Math.min(6, d - 1));
        const b = this.randInt(1, Math.min(6, d - 1));
        const sum = a + b;
        const [sN, sD] = this.simplifyFraction(sum, d);
        return {
          chapterId: '5N3',
          tier: 2,
          title: "Addition de fractions de même dénominateur",
          statement: `Calculer sous forme de fraction :\n$$S = \\frac{${a}}{${d}} + \\frac{${b}}{${d}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 3/5",
          hint1: `Les dénominateurs sont identiques ($${d}$). Additionne simplement les numérateurs $${a} + ${b}$.`,
          solution: `$$S = \\frac{${a} + ${b}}{${d}} = \\frac{${sum}}{${d}} = ${this.formatFraction(sum, d)}$$`
        };
      } else if (subType === 'sub_same') {
        const d = this.randInt(5, 12);
        const b = this.randInt(1, Math.min(5, d - 1));
        let a;
        do { a = b + this.randInt(1, 6); } while (a === d);
        const diff = a - b;
        const [sN, sD] = this.simplifyFraction(diff, d);
        return {
          chapterId: '5N3',
          tier: 2,
          title: "Soustraction de fractions de même dénominateur",
          statement: `Calculer sous forme de fraction :\n$$D = \\frac{${a}}{${d}} - \\frac{${b}}{${d}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 2/7",
          hint1: `Les dénominateurs sont identiques ($${d}$). Soustrais les numérateurs $${a} - ${b}$.`,
          solution: `$$D = \\frac{${a} - ${b}}{${d}} = \\frac{${diff}}{${d}} = ${this.formatFraction(diff, d)}$$`
        };
      } else if (subType === 'missing_term') {
        const d = this.randInt(5, 12);
        const a = this.randInt(1, Math.min(6, d - 1));
        let missing;
        do { missing = this.randInt(1, 6); } while (a + missing === d);
        const total = a + missing;
        return {
          chapterId: '5N3',
          tier: 2,
          title: "Addition à trou de fractions",
          statement: `Trouver la valeur du numérateur manquant $x$ pour vérifier l'égalité :\n$$\\frac{${a}}{${d}} + \\frac{x}{${d}} = \\frac{${total}}{${d}}$$`,
          type: "exact",
          answer: String(missing),
          hint1: `Les dénominateurs sont tous égaux à $${d}$. Il suffit de résoudre $${a} + x = ${total}$.`,
          solution: `$$${a} + x = ${total} \\implies x = ${total} - ${a} = ${missing}$$`
        };
      } else if (subType === 'add_three') {
        const d = this.randChoice([7, 9, 11, 13]);
        const a = this.randInt(1, 4);
        const b = this.randInt(1, 4);
        const c = this.randInt(1, 4);
        const sum = a + b + c;
        const [sN, sD] = this.simplifyFraction(sum, d);
        return {
          chapterId: '5N3',
          tier: 2,
          title: "Somme de trois fractions de même dénominateur",
          statement: `Calculer sous forme de fraction :\n$$T = \\frac{${a}}{${d}} + \\frac{${b}}{${d}} + \\frac{${c}}{${d}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 5/7",
          hint1: `Additionne les trois numérateurs : $${a} + ${b} + ${c}$.`,
          solution: `$$T = \\frac{${a} + ${b} + ${c}}{${d}} = \\frac{${sum}}{${d}} = ${this.formatFraction(sum, d)}$$`
        };
      } else {
        const d = this.randInt(3, 12);
        let a = this.randInt(1, d - 1);
        while (this.gcd(a, d) !== 1) a = this.randInt(1, d - 1);
        const numTotal = d + a;
        return {
          chapterId: '5N3',
          tier: 2,
          title: "Somme d'un entier et d'une fraction",
          statement: `Écrire sous la forme d'une seule fraction :\n$$A = 1 + \\frac{${a}}{${d}}$$`,
          type: "exact",
          answer: `${numTotal}/${d}`,
          hint1: `Écris $1$ sous la forme d'une fraction de dénominateur $${d}$ : $1 = \\frac{${d}}{${d}}$.`,
          solution: `$$A = \\frac{${d}}{${d}} + \\frac{${a}}{${d}} = \\frac{${d} + ${a}}{${d}} = \\frac{${numTotal}}{${d}}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['add_mult', 'sub_mult', 'sub_from_mult', 'int_sub_frac']);
      if (subType === 'add_mult') {
        const d = this.randChoice([3, 4, 5, 6, 7]);
        const k = this.randChoice([2, 3, 4]);
        const bigD = d * k;
        const a = this.randInt(1, Math.min(4, d - 1));
        const b = this.randInt(1, 5);
        const numTotal = a * k + b;
        const [sN, sD] = this.simplifyFraction(numTotal, bigD);
        return {
          chapterId: '5N3',
          tier: 3,
          title: "Addition de fractions (dénominateurs multiples)",
          statement: `Calculer sous forme de fraction :\n$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${bigD}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 7/12",
          hint1: `Le dénominateur commun est $${bigD}$ ($${d} \\times ${k} = ${bigD}$). Multiplie le haut et le bas de la 1ère fraction par $${k}$.`,
          solution: `$$A = \\frac{${a} \\times ${k}}{${d} \\times ${k}} + \\frac{${b}}{${bigD}} = \\frac{${a * k}}{${bigD}} + \\frac{${b}}{${bigD}} = \\frac{${numTotal}}{${bigD}} = ${this.formatFraction(numTotal, bigD)}$$`
        };
      } else if (subType === 'sub_mult') {
        const d = this.randChoice([3, 4, 5, 6]);
        const k = this.randChoice([2, 3]);
        const bigD = d * k;
        let a;
        do { a = this.randInt(2, 4); } while (a === d);
        let b;
        do { b = this.randInt(1, a * k - 1); } while (b === bigD);
        const numTotal = a * k - b;
        const [sN, sD] = this.simplifyFraction(numTotal, bigD);
        return {
          chapterId: '5N3',
          tier: 3,
          title: "Soustraction de fractions (dénominateurs multiples)",
          statement: `Calculer sous forme de fraction :\n$$D = \\frac{${a}}{${d}} - \\frac{${b}}{${bigD}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 5/12",
          hint1: `Mets au même dénominateur commun ($${bigD}$) en multipliant la première fraction par $${k}$.`,
          solution: `$$D = \\frac{${a} \\times ${k}}{${bigD}} - \\frac{${b}}{${bigD}} = \\frac{${a * k} - ${b}}{${bigD}} = \\frac{${numTotal}}{${bigD}} = ${this.formatFraction(numTotal, bigD)}$$`
        };
      } else if (subType === 'sub_from_mult') {
        const d = this.randChoice([3, 4, 5, 6]);
        const k = this.randChoice([2, 3]);
        const bigD = d * k;
        const a = this.randInt(1, Math.min(3, d - 1));
        let b;
        do { b = a * k + this.randInt(1, 4); } while (b === bigD);
        const numTotal = b - a * k;
        const [sN, sD] = this.simplifyFraction(numTotal, bigD);
        return {
          chapterId: '5N3',
          tier: 3,
          title: "Différence de fractions avec dénominateur multiple",
          statement: `Calculer sous forme de fraction :\n$$B = \\frac{${b}}{${bigD}} - \\frac{${a}}{${d}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          placeholder: "Ex: 1/6",
          hint1: `Multiplie le numérateur et le dénominateur de la deuxième fraction par $${k}$ pour avoir $${bigD}$ au dénominateur.`,
          solution: `$$B = \\frac{${b}}{${bigD}} - \\frac{${a} \\times ${k}}{${d} \\times ${k}} = \\frac{${b} - ${a * k}}{${bigD}} = \\frac{${numTotal}}{${bigD}} = ${this.formatFraction(numTotal, bigD)}$$`
        };
      } else {
        const d = this.randChoice([3, 4, 5, 6]);
        const n = this.randInt(1, 3);
        let a;
        do { a = this.randInt(1, d * n - 1); } while (a === d);
        const numTotal = n * d - a;
        const [sN, sD] = this.simplifyFraction(numTotal, d);
        return {
          chapterId: '5N3',
          tier: 3,
          title: "Soustraction d'un entier et d'une fraction",
          statement: `Calculer sous forme de fraction :\n$$C = ${n} - \\frac{${a}}{${d}}$$`,
          type: "exact",
          answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
          hint1: `Écris $${n}$ sous forme de fraction de dénominateur $${d}$ : $${n} = \\frac{${n} \\times ${d}}{${d}} = \\frac{${n * d}}{${d}}$.`,
          solution: `$$C = \\frac{${n * d}}{${d}} - \\frac{${a}}{${d}} = \\frac{${n * d} - ${a}}{${d}} = \\frac{${numTotal}}{${d}} = ${this.formatFraction(numTotal, d)}$$`
        };
      }
    } else {
      const lcm = (x, y) => (x * y) / this.gcd(x, y);
      const fr = (n, d) => `\\frac{${n}}{${d}}`;
      const combine = (n1, d1, op, n2, d2) => {
        const L = lcm(d1, d2);
        const m1 = L / d1;
        const m2 = L / d2;
        const num = op === '+' ? n1 * m1 + n2 * m2 : n1 * m1 - n2 * m2;
        const a1 = m1 === 1 ? fr(n1, d1) : fr(`${n1} \\times ${m1}`, `${d1} \\times ${m1}`);
        const a2 = m2 === 1 ? fr(n2, d2) : fr(`${n2} \\times ${m2}`, `${d2} \\times ${m2}`);
        const [sn, sd] = this.simplifyFraction(num, L);
        let tex = `${fr(n1, d1)} ${op} ${fr(n2, d2)} = ${a1} ${op} ${a2} = ${fr(`${n1 * m1} ${op} ${n2 * m2}`, L)} = ${fr(num, L)}`;
        if (sd !== L) tex += ` = ${this.formatFraction(num, L)}`;
        return { tex, n: sn, d: sd };
      };
      const pickFrac = (d) => {
        let n = this.randInt(1, 2 * d - 1);
        while (this.gcd(n, d) !== 1 || n === d) n = this.randInt(1, 2 * d - 1);
        return n;
      };
      let form, d1, d2, d3, n1, n2, n3, par, fin;
      do {
        const D = this.randChoice([2, 3, 4, 5, 6]);
        const k = this.randChoice([2, 3, 4]);
        const dens = this.shuffle([D, D * k, this.randChoice([D, D * k, D * k * 2])]);
        [d1, d2, d3] = dens;
        n1 = pickFrac(d1); n2 = pickFrac(d2); n3 = pickFrac(d3);
        form = this.randChoice(['a-(b+c)', '(a+b)-c', '(a-b)+c', 'a+(b-c)']);
        if (form === 'a-(b+c)') { par = combine(n2, d2, '+', n3, d3); fin = combine(n1, d1, '-', par.n, par.d); }
        else if (form === '(a+b)-c') { par = combine(n1, d1, '+', n2, d2); fin = combine(par.n, par.d, '-', n3, d3); }
        else if (form === '(a-b)+c') { par = combine(n1, d1, '-', n2, d2); fin = combine(par.n, par.d, '+', n3, d3); }
        else { par = combine(n2, d2, '-', n3, d3); fin = combine(n1, d1, '+', par.n, par.d); }
      } while (par.n <= 0 || fin.n <= 0 || fin.d === 1 || fin.d > 60);
      const F1 = fr(n1, d1), F2 = fr(n2, d2), F3 = fr(n3, d3);
      const expr = {
        'a-(b+c)': `${F1} - \\left(${F2} + ${F3}\\right)`,
        '(a+b)-c': `\\left(${F1} + ${F2}\\right) - ${F3}`,
        '(a-b)+c': `\\left(${F1} - ${F2}\\right) + ${F3}`,
        'a+(b-c)': `${F1} + \\left(${F2} - ${F3}\\right)`
      }[form];
      return {
        chapterId: '5N3',
        tier: 4,
        title: "Défi : Enchaînement de 3 fractions avec parenthèses",
        statement: `Calculer et donner le résultat sous forme de fraction :\n$$E = ${expr}$$`,
        type: "exact",
        answer: `${fin.n}/${fin.d}`,
        hint1: "Calcule d'abord l'opération entre parenthèses (même dénominateur), puis termine le calcul avec un dénominateur commun.",
        solution: `1. Calcul de la parenthèse :\n$$${par.tex}$$\n2. Calcul final avec un dénominateur commun :\n$$${fin.tex}$$\n$$E = ${fr(fin.n, fin.d)}$$`
      };
    }
  },
_h5_cfg5N3() {
    const EG = "**Égalité de fractions** : on ne change pas la valeur d'une fraction en multipliant (ou en divisant) son numérateur et son dénominateur par un même nombre non nul.";
    const SD = "**Même dénominateur** : $\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d}$ et $\\frac{a}{d} - \\frac{b}{d} = \\frac{a - b}{d}$ ; on simplifie ensuite si possible.";
    const DM = "**Dénominateurs différents** : on écrit d'abord les fractions avec un **même dénominateur** (un multiple commun), puis on ajoute ou on soustrait les numérateurs.";
    return {
      old: [4, 3, 2, 1],
      force1: /Comparaison/,
      h1: [
        [/numérateur manquant/, "Cherche par quel nombre on a multiplié le dénominateur, puis fais de même avec le numérateur."],
        [/dénominateur manquant/, "Cherche par quel nombre on a multiplié le numérateur, puis fais de même avec le dénominateur."],
        [/Écriture décimale/, "Une fraction est un quotient : effectue la division du numérateur par le dénominateur."],
        [/Coefficient multiplicateur/, "Divise le nouveau numérateur par l'ancien (ou le nouveau dénominateur par l'ancien)."],
        [/Comparer une fraction/, "Compare le numérateur et le dénominateur de la fraction."],
        [/même dénominateur \(la plus petite\)/, "Les dénominateurs sont égaux : compare les numérateurs."],
        [/même dénominateur \(la plus grande\)/, "Les dénominateurs sont égaux : il suffit de comparer les numérateurs."],
        [/Simplification/, "Cherche un diviseur commun au numérateur et au dénominateur (2, 3, 5…), et recommence tant que c'est possible."],
        [/Soustraction de fractions de même/, "Les dénominateurs sont identiques : soustrais les numérateurs et garde le dénominateur."],
        [/Addition à trou/, "Les dénominateurs sont tous égaux : raisonne uniquement sur les numérateurs."],
        [/Somme d'un entier/, "Écris l'entier sous la forme d'une fraction ayant le même dénominateur que l'autre fraction."],
        [/trois fractions/, "Les trois dénominateurs sont égaux : additionne les trois numérateurs."],
        [/Addition de fractions de même/, "Les dénominateurs sont identiques : additionne les numérateurs et garde le dénominateur."],
        [/Soustraction d'un entier/, "Écris l'entier sous forme de fraction ayant le même dénominateur, puis soustrais."],
        [/Soustraction de fractions \(dénominateurs/, "L'un des dénominateurs est un multiple de l'autre : transforme la fraction qui a le plus petit dénominateur."],
        [/Différence de fractions/, "Transforme la fraction qui a le plus petit dénominateur pour obtenir le même dénominateur que l'autre."],
        [/Addition de fractions \(dénominateurs/, "Repère le plus grand dénominateur : est-il un multiple de l'autre ? Transforme alors la première fraction."],
        [/Enchaînement/, "Commence par la parenthèse en mettant au même dénominateur, simplifie, puis termine le calcul."]
      ],
      h2: [
        [/manquant|Coefficient|Simplification/, EG],
        [/Écriture décimale/, "**Quotient** : $\\frac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$ ; c'est le résultat de $a \\div b$."],
        [/Comparer une fraction/, "**Comparaison à 1** : si le numérateur est plus petit que le dénominateur, la fraction est inférieure à 1 ; s'il est plus grand, elle est supérieure à 1."],
        [/Comparaison/, "**Comparaison** : deux fractions de même dénominateur (positif) sont rangées dans le même ordre que leurs numérateurs."],
        [/dénominateurs multiples|dénominateur multiple|Enchaînement/, DM]
      ],
      h2def: [SD, SD, DM, DM],
      f: {
        1: ['frac_droite', 'partie_entiere', 'ecritures_multiples'],
        2: ['encadrer', 'compare_mult', 'frac_droite', 'partie_entiere', 'ecritures_multiples'],
        3: ['ranger3', 'probleme_parts', 'compare_mult', 'denom_quelconque', 'denom_quelconque', 'compare_quelconque'],
        4: ['probleme_parts2', 'trou_frac', 'somme3', 'denom_quelconque', 'compare_quelconque', 'probleme_quelconque']
      }
    };
  },
_h5_gen5N3(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), F = (n, d) => this._h5_fr(n, d), FA = (n, d) => this.fracAnswer(n, d);
    const FT = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? String(a) : F(a, b); };
    const EG = "**Égalité de fractions** : on ne change pas la valeur d'une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.";
    const DM = "**Dénominateurs différents** : on écrit d'abord les fractions avec un **même dénominateur** (un multiple commun), puis on ajoute ou on soustrait les numérateurs.";
    if (fam === 'frac_droite') {
      const d = this.randChoice([3, 4, 5, 6, 8]), units = t === 1 ? 2 : 3, n = d * units;
      let k; do { k = R(1, n - 1); } while (k % d === 0);
      const lab = []; for (let u = 0; u <= units; u++) lab.push(u * d);
      return this._h5_q({
        title: 'Repérer une fraction sur une droite graduée',
        statement: `Sur la droite graduée ci-dessous, chaque unité est partagée en parts égales.\n**Quelle fraction est l'abscisse du point $A$ ?** (réponse sous la forme $a/b$)\n${this._h5_axis(0, 1 / d, n, lab, [{ name: 'A', i: k }])}`,
        answer: `${k}/${d}`,
        hint1: "Compte en combien de parts égales l'unité (de 0 à 1) est partagée, puis compte le nombre de parts de 0 jusqu'au point A.",
        hint2: "Si l'unité est partagée en $d$ parts égales, chaque part vaut $\\frac{1}{d}$ ; un point situé à $k$ parts de l'origine a pour abscisse $\\frac{k}{d}$.",
        solution: `**Étape 1** : l'unité est partagée en $${d}$ parts égales : chaque graduation vaut $${F(1, d)}$.\n**Étape 2** : le point $A$ est à $${k}$ graduation${k > 1 ? 's' : ''} de $0$.\n**Conclusion** : l'abscisse de $A$ est $${F(k, d)}$${this.gcd(k, d) > 1 ? ` $= ${FT(k, d)}$` : ''}.`,
        _v: { k: '5N3.droite', d, i: k }
      });
    }
    if (fam === 'encadrer') {
      const d = R(3, 9); let n; do { n = R(d + 1, 9 * d); } while (n % d === 0);
      const e = Math.floor(n / d);
      return this._h5_q({
        title: 'Encadrer une fraction entre deux entiers',
        statement: `Trouver l'entier $n$ tel que :\n$$n < ${F(n, d)} < n + 1$$`,
        answer: String(e),
        hint1: `Cherche dans la table de $${d}$ les deux multiples qui encadrent $${n}$.`,
        hint2: "Pour encadrer $\\frac{a}{b}$ entre deux entiers consécutifs, on cherche combien de fois $b$ « tient » dans $a$ : c'est le quotient de la division euclidienne de $a$ par $b$.",
        solution: `**Étape 1** : $${d} \\times ${e} = ${d * e}$ et $${d} \\times ${e + 1} = ${d * (e + 1)}$, donc $${d * e} < ${n} < ${d * (e + 1)}$.\n**Étape 2** : en divisant par $${d}$ : $${e} < ${F(n, d)} < ${e + 1}$.\n**Conclusion** : $n = ${e}$.`,
        _v: { k: '5N3.enc', n, d }
      });
    }
    if (fam === 'compare_mult') {
      const b = R(2, 7), k = R(2, 4), D = b * k; let a, c; do { a = R(1, 2 * b); c = R(1, 2 * D); } while (this.gcd(a, b) > 1 || this.gcd(c, D) > 1 || (c === a * k && (t > 2 || Math.random() < 0.7)));
      const s = a * k < c ? '<' : a * k > c ? '>' : '=';
      const first = `${F(a, b)} \\; ${s} \\; ${F(c, D)}`;
      if (t === 2) {
        return this._h5_mcq({
          title: 'Comparer deux fractions (dénominateurs multiples)',
          statement: `Choisir le symbole qui convient :\n$$${F(a, b)} \\; \\dots \\; ${F(c, D)}$$`,
          hint1: `Écris $${F(a, b)}$ avec le dénominateur $${D}$, puis compare les numérateurs.`,
          hint2: "**Comparer deux fractions** : on les écrit avec le même dénominateur ; elles sont alors rangées dans le même ordre que leurs numérateurs.",
          solution: `**Étape 1** : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, D)}$.\n**Étape 2** : on compare $${a * k}$ et $${c}$.\n**Conclusion** : $${first}$.`,
          _v: { k: '5N3.cmp', a, b, c, D }
        }, `$${s}$`, ['$<$', '$>$', '$=$'], 3);
      }
      const big = a * k >= c ? [a, b] : [c, D];
      return this._h5_q({
        title: 'La plus grande de deux fractions',
        statement: `Quelle est la plus grande des deux fractions $${F(a, b)}$ et $${F(c, D)}$ ?\n(réponse sous la forme $a/b$)`,
        answer: `${big[0]}/${big[1]}`,
        hint1: `Écris les deux fractions avec le dénominateur $${D}$.`,
        hint2: "**Comparer deux fractions** : on les écrit avec le même dénominateur ; elles sont alors rangées dans le même ordre que leurs numérateurs.",
        solution: `**Étape 1** : $${F(a, b)} = ${F(a * k, D)}$.\n**Étape 2** : on compare $${F(a * k, D)}$ et $${F(c, D)}$ : $${first.replace(F(a, b), F(a * k, D))}$.\n**Conclusion** : la plus grande est $${F(big[0], big[1])}$.`,
        _v: { k: '5N3.max2', a, b, c, D }
      });
    }
    if (fam === 'ranger3') {
      const b = R(2, 5); let D = 4 * b; const fr = []; const seen = new Set();
      while (fr.length < 3) { const m = this.randChoice([1, 2, 4]), dd = b * m, nn = R(1, 2 * dd); const v = nn * (D / dd); if (!seen.has(v) && this.gcd(nn, dd) === 1) { seen.add(v); fr.push([nn, dd]); } }
      D = Math.max(...fr.map(f => f[1]));
      const val = f => f[0] * (D / f[1]), mx = fr.reduce((p, f) => (val(f) > val(p) ? f : p));
      return this._h5_q({
        title: 'La plus grande de trois fractions',
        statement: `Quelle est la plus grande des fractions $${fr.map(f => F(f[0], f[1])).join(' \\; ; \\; ')}$ ?\n(réponse sous la forme $a/b$)`,
        answer: `${mx[0]}/${mx[1]}`,
        hint1: 'Choisis un dénominateur commun : le plus grand des dénominateurs convient-il pour les trois fractions ?',
        hint2: "**Comparer des fractions** : on les écrit avec un même dénominateur, puis on compare les numérateurs.",
        solution: `**Étape 1** : dénominateur commun $${D}$ : ${fr.map(f => (f[1] === D ? `$${F(f[0], f[1])}$` : `$${F(f[0], f[1])} = ${F(val(f), D)}$`)).join(', ')}.\n**Étape 2** : le plus grand numérateur est $${val(mx)}$.\n**Conclusion** : la plus grande fraction est $${F(mx[0], mx[1])}$.`,
        _v: { k: '5N3.max3', fr }
      });
    }
    if (fam === 'probleme_parts') {
      const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3]), D = b * k;
      let a, c; do { a = R(1, b - 1); c = R(1, D - 1); } while (a * k + c >= D || this.gcd(c, D) > 1);
      const rest = D - a * k - c, ctx = this.randChoice([['une pizza', 'Léa mange', 'Tom mange'], ['un réservoir', 'le lundi on utilise', 'le mardi on utilise'], ['un terrain', 'les légumes occupent', 'les fleurs occupent']]);
      return this._h5_q({
        title: 'Problème : fraction restante',
        statement: `Pour ${ctx[0]}, ${ctx[1]} les $${F(a, b)}$ et ${ctx[2]} les $${F(c, D)}$.\n**Quelle fraction ${ctx[0].startsWith('un terrain') ? 'du terrain reste libre' : 'reste-t-il'} ?** (fraction, sous la forme $a/b$)`,
        answer: FA(rest, D),
        hint1: "Additionne d'abord les deux fractions utilisées (même dénominateur), puis retire le résultat du tout, qui vaut 1.",
        hint2: `Le tout correspond à $1 = \\frac{d}{d}$. ${DM}`,
        solution: `**Étape 1** : $${F(a, b)} + ${F(c, D)} = ${F(a * k, D)} + ${F(c, D)} = ${F(a * k + c, D)}$.\n**Étape 2** : $1 - ${F(a * k + c, D)} = ${F(D, D)} - ${F(a * k + c, D)} = ${F(rest, D)}$${this.gcd(rest, D) > 1 ? ` $= ${FT(rest, D)}$` : ''}.\n**Conclusion** : il reste $${FT(rest, D)}$.`,
        _v: { k: '5N3.reste', a, b, c, D }
      });
    }
    if (fam === 'probleme_parts2') {
      const b = this.randChoice([3, 4, 5]), k = 2, D = b * k, tot = D * R(3, 12) * (this.randChoice([1, 2]));
      let a, c; do { a = R(1, b - 1); c = R(1, D - 1); } while (a * k + c >= D);
      const rest = tot - tot * a / b - tot * c / D;
      return this._h5_q({
        title: 'Problème : fractions d\'une quantité',
        statement: `Une association dispose d'un budget de $${tot}$ €. Elle consacre les $${F(a, b)}$ du budget aux sorties et les $${F(c, D)}$ du budget au matériel.\n**Combien d'euros reste-t-il ?**`,
        answer: String(rest),
        hint1: `Tu peux calculer chaque dépense (fraction de $${tot}$), ou bien d'abord la fraction totale dépensée.`,
        hint2: "**Prendre une fraction d'une quantité** : les $\\frac{a}{b}$ de $Q$ valent $Q \\div b \\times a$.",
        solution: `**Étape 1** : sorties : $${tot} \\div ${b} \\times ${a} = ${tot * a / b}$ €.\n**Étape 2** : matériel : $${tot} \\div ${D} \\times ${c} = ${tot * c / D}$ €.\n**Étape 3** : reste : $${tot} - ${tot * a / b} - ${tot * c / D} = ${rest}$ €.\n**Conclusion** : il reste $${rest}$ €.`,
        _v: { k: '5N3.budget', tot, a, b, c, D }
      });
    }
    if (fam === 'trou_frac') {
      const b = R(2, 6), k = R(2, 4), D = b * k, a = R(1, b - 1);
      let x; do { x = R(1, 2 * D); } while (a * k + x === D);
      const s = a * k + x;
      return this._h5_q({
        title: 'Numérateur manquant dans une somme',
        statement: `Trouver le nombre $x$ tel que :\n$$${F(a, b)} + ${F('x', D)} = ${F(s, D)}$$`,
        answer: String(x),
        hint1: `Écris d'abord $${F(a, b)}$ avec le dénominateur $${D}$.`,
        hint2: DM,
        solution: `**Étape 1** : $${F(a, b)} = ${F(a * k, D)}$.\n**Étape 2** : $${F(a * k, D)} + ${F('x', D)} = ${F(s, D)}$ donne $${a * k} + x = ${s}$.\n**Étape 3** : $x = ${s} - ${a * k} = ${x}$.\n**Conclusion** : $x = ${x}$.`,
        _v: { k: '5N3.trou', a, b, D, s }
      });
    }
    if (fam === 'partie_entiere') {
      const d = R(2, 9), e = R(1, 8); let r; do { r = R(1, d - 1); } while (this.gcd(r, d) > 1);
      const n = d * e + r, w = R(0, t === 1 ? 1 : 2);
      const dec = `**Étape 1** : $${n} = ${d} \\times ${e} + ${r}$.\n**Étape 2** : $${F(n, d)} = ${F(d * e, d)} + ${F(r, d)} = ${e} + ${F(r, d)}$.`;
      if (w === 0) return this._h5_q({
        title: "Partie entière d'une fraction",
        statement: `Compléter avec l'entier $x$ manquant :\n$$${F(n, d)} = x + ${F(r, d)}$$`,
        answer: String(e),
        hint1: `Effectue la division euclidienne de $${n}$ par $${d}$ : le quotient est la partie entière de la fraction.`,
        hint2: `Cherche dans la table de $${d}$ le multiple situé juste en dessous de $${n}$ : le reste doit valoir $${r}$.`,
        solution: `${dec}\n**Conclusion** : $x = ${e}$.`,
        _v: { k: '5N3.pe', n, d, e, r, w: 'e' }
      });
      if (w === 1) return this._h5_q({
        title: "Partie entière et partie fractionnaire",
        statement: `Compléter avec l'entier $x$ manquant :\n$$${F(n, d)} = ${e} + ${F('x', d)}$$`,
        answer: String(r),
        hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
        hint2: `Calcule $${d} \\times ${e}$, puis cherche ce qu'il manque pour atteindre $${n}$.`,
        solution: `${dec}\n**Conclusion** : $x = ${r}$.`,
        _v: { k: '5N3.pe', n, d, e, r, w: 'r' }
      });
      return this._h5_q({
        title: "Écrire un entier et une fraction en une seule fraction",
        statement: `Compléter avec l'entier $x$ manquant :\n$$${e} + ${F(r, d)} = ${F('x', d)}$$`,
        answer: String(n),
        hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
        hint2: `$${e} = ${F(d * e, d)}$ : il reste à ajouter $${r}$ au numérateur.`,
        solution: `**Étape 1** : $${e} = ${F(d * e, d)}$.\n**Étape 2** : $${F(d * e, d)} + ${F(r, d)} = ${F(`${d * e} + ${r}`, d)} = ${F(n, d)}$.\n**Conclusion** : $x = ${n}$.`,
        _v: { k: '5N3.pe', n, d, e, r, w: 'n' }
      });
    }
    if (fam === 'ecritures_multiples') {
      const T = [[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 10, 10], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 10, 30], [7, 10, 70], [9, 10, 90], [1, 100, 1], [3, 2, 150], [6, 5, 120], [5, 4, 125], [7, 5, 140], [7, 4, 175]];
      const w = R(0, t === 1 ? 1 : 4);
      const ok = [x => x[1] !== 100, () => true, x => x[1] !== 100, x => [2, 4, 5].includes(x[1]), x => x[2] > 100][w];
      const [n, d, p] = this.randChoice(T.filter(ok));
      const P = `${p}\\,\\%`, dx = this._h5_n(p / 100), k = 100 / d;
      if (w === 0) return this._h5_q({
        title: 'Fraction et pourcentage',
        statement: `Compléter avec le nombre $x$ manquant :\n$$${F(n, d)} = x\\,\\%$$`,
        answer: String(p),
        hint1: 'Un pourcentage est une fraction de dénominateur 100 : écris la fraction avec ce dénominateur.',
        hint2: n === 1 ? `Cherche par quel nombre multiplier $${d}$ pour obtenir $100$ : on multiplie le numérateur par ce même nombre.` : `Multiplie le numérateur et le dénominateur par $${k}$.`,
        solution: `**Étape 1** : $${F(n, d)} = ${F(`${n} \\times ${k}`, `${d} \\times ${k}`)} = ${F(p, 100)}$.\n**Étape 2** : $${F(p, 100)} = ${P}$.\n**Conclusion** : $x = ${p}$.`,
        _v: { k: '5N3.ecr', w: 'pct', n, d }
      });
      if (w === 1) return this._h5_q({
        title: 'Pourcentage et écriture décimale',
        statement: `Donner l'écriture décimale du nombre suivant :\n$$${P}$$`,
        answer: this._h5_a(p / 100),
        hint1: 'Un pourcentage est une fraction de dénominateur 100.',
        hint2: `$${P} = ${F(p, 100)}$ : il reste à diviser $${p}$ par $100$.`,
        solution: `**Étape 1** : $${P} = ${F(p, 100)}$.\n**Étape 2** : $${F(p, 100)} = ${p} \\div 100 = ${dx}$.\n**Conclusion** : $${P} = ${dx}$.`,
        _v: { k: '5N3.ecr', w: 'dec', p }
      });
      if (w === 2) return this._h5_q({
        title: 'Pourcentage et fraction',
        statement: `Écrire le nombre suivant sous la forme d'une fraction (réponse sous la forme $a/b$) :\n$$${P}$$`,
        answer: `${n}/${d}`,
        hint1: 'Écris le pourcentage sous la forme d\'une fraction de dénominateur 100.',
        hint2: `$${P} = ${F(p, 100)}$ : cherche un diviseur commun à $${p}$ et à $100$.`,
        solution: `**Étape 1** : $${P} = ${F(p, 100)}$.\n**Étape 2** : on divise le numérateur et le dénominateur par $${k}$ : $${F(p, 100)} = ${F(`${p} \\div ${k}`, `100 \\div ${k}`)} = ${F(n, d)}$.\n**Conclusion** : $${P} = ${F(n, d)}$.`,
        _v: { k: '5N3.ecr', w: 'fr', a: p, b: 100 }
      });
      if (w === 3) {
        const [u, v] = p % 10 === 0 ? [p / 10, 10] : [p, 100], g = v / d;
        return this._h5_q({
          title: 'Écriture décimale et fraction',
          statement: `Écrire le nombre suivant sous la forme d'une fraction (réponse sous la forme $a/b$) :\n$$${dx}$$`,
          answer: `${n}/${d}`,
          hint1: 'Écris le nombre décimal sous la forme d\'une fraction de dénominateur 10 ou 100.',
          hint2: `$${dx} = ${F(u, v)}$ : cherche un diviseur commun à $${u}$ et à $${v}$.`,
          solution: `**Étape 1** : $${dx} = ${F(u, v)}$.\n**Étape 2** : on divise le numérateur et le dénominateur par $${g}$ : $${F(u, v)} = ${F(`${u} \\div ${g}`, `${v} \\div ${g}`)} = ${F(n, d)}$.\n**Conclusion** : $${dx} = ${F(n, d)}$.`,
          _v: { k: '5N3.ecr', w: 'fr', a: p, b: 100 }
        });
      }
      return this._h5_q({
        title: 'Écriture décimale et partie entière',
        statement: `Compléter avec l'entier $x$ manquant :\n$$${dx} = 1 + ${F('x', d)}$$`,
        answer: String(n - d),
        hint1: "Écris le nombre décimal sous la forme d'une seule fraction ayant le dénominateur de l'énoncé.",
        hint2: `$${dx} = ${F(n, d)}$ ; écris ensuite $1$ sous la forme $${F(d, d)}$.`,
        solution: `**Étape 1** : $${dx} = ${F(n, d)}$.\n**Étape 2** : $${F(n, d)} = ${F(d, d)} + ${F(n - d, d)} = 1 + ${F(n - d, d)}$.\n**Conclusion** : $x = ${n - d}$.`,
        _v: { k: '5N3.ecr', w: 'x', p, d }
      });
    }
    if (fam === 'denom_quelconque') {
      let [b, c] = this.randChoice(t === 3 ? [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6], [4, 7]] : [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 12], [8, 10], [4, 10], [6, 10], [6, 15], [10, 15]]);
      if (R(0, 1)) [b, c] = [c, b];
      const D = b * c / this.gcd(b, c), ka = D / b, kc = D / c, s = R(0, 1) ? 1 : -1;
      let a, e, num;
      do { a = R(1, 2 * b); e = R(1, 2 * c); num = a * ka + s * e * kc; } while (this.gcd(a, b) > 1 || this.gcd(e, c) > 1 || num <= 0);
      const op = s > 0 ? '+' : '-', big = Math.max(b, c), small = Math.min(b, c);
      return this._h5_q({
        title: `${s > 0 ? 'Addition' : 'Soustraction'} de fractions (dénominateurs quelconques)`,
        statement: `Calculer et donner le résultat sous forme de fraction (ou d'entier) :\n$$E = ${F(a, b)} ${op} ${F(e, c)}$$`,
        answer: FA(num, D),
        hint1: `Aucun dénominateur n'est multiple de l'autre : récite les multiples de $${big}$ jusqu'à trouver un multiple de $${small}$.`,
        hint2: `$${D}$ est un multiple commun de $${b}$ et $${c}$. Multiplie le numérateur et le dénominateur de $${F(a, b)}$ par $${ka}$, et ceux de $${F(e, c)}$ par $${kc}$.`,
        solution: `**Étape 1** : on cherche un multiple commun des dénominateurs : $${D} = ${b} \\times ${ka} = ${c} \\times ${kc}$.\n**Étape 2** : $${F(a, b)} = ${F(`${a} \\times ${ka}`, `${b} \\times ${ka}`)} = ${F(a * ka, D)}$ et $${F(e, c)} = ${F(`${e} \\times ${kc}`, `${c} \\times ${kc}`)} = ${F(e * kc, D)}$.\n**Étape 3** : $E = ${F(a * ka, D)} ${op} ${F(e * kc, D)} = ${F(num, D)}$${this.gcd(num, D) > 1 ? ` $= ${FT(num, D)}$` : ''}.\n**Conclusion** : $E = ${FT(num, D)}$.`,
        _v: { k: '5N3.dq', a, b, e, c, s }
      });
    }
    if (fam === 'compare_quelconque') {
      if (t === 3 && Math.random() < 0.25) {
        const b = this.randChoice([3, 5, 7, 9, 11, 13]); let a; do { a = R(1, b - 1); } while (this.gcd(a, b) > 1);
        const s = 2 * a < b ? '<' : '>';
        return this._h5_mcq({
          title: 'Comparer une fraction à un demi',
          statement: `Choisir le symbole qui convient :\n$$${F(a, b)} \\; \\dots \\; ${F(1, 2)}$$`,
          hint1: 'Compare le double du numérateur au dénominateur.',
          hint2: `Écris les deux fractions avec le dénominateur $${2 * b}$, puis compare les numérateurs.`,
          solution: `**Étape 1** : $${F(a, b)} = ${F(2 * a, 2 * b)}$ et $${F(1, 2)} = ${F(b, 2 * b)}$.\n**Étape 2** : on compare $${2 * a}$ et $${b}$ : $${2 * a} ${s} ${b}$.\n**Conclusion** : $${F(a, b)} \\; ${s} \\; ${F(1, 2)}$.`,
          _v: { k: '5N3.cmp', a, b, c: 1, D: 2 }
        }, `$${s}$`, ['$<$', '$>$', '$=$'], 3);
      }
      let [b, c] = this.randChoice(t === 3 ? [[3, 4], [4, 5], [2, 3], [3, 5], [2, 5], [5, 6], [3, 7]] : [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 12], [8, 10]]);
      if (R(0, 1)) [b, c] = [c, b];
      const L = b * c / this.gcd(b, c), ka = L / b, kc = L / c;
      let a, e; do { a = R(1, 2 * b); e = R(1, 2 * c); } while (this.gcd(a, b) > 1 || this.gcd(e, c) > 1);
      const s = a * ka < e * kc ? '<' : '>', big = Math.max(b, c), small = Math.min(b, c);
      return this._h5_mcq({
        title: 'Comparer deux fractions (dénominateurs quelconques)',
        statement: `Choisir le symbole qui convient :\n$$${F(a, b)} \\; \\dots \\; ${F(e, c)}$$`,
        hint1: `Aucun dénominateur n'est multiple de l'autre : récite les multiples de $${big}$ jusqu'à trouver un multiple de $${small}$.`,
        hint2: `$${L}$ est un multiple commun de $${b}$ et $${c}$ : écris les deux fractions avec ce dénominateur, puis compare les numérateurs.`,
        solution: `**Étape 1** : $${L}$ est un multiple commun des dénominateurs : $${F(a, b)} = ${F(a * ka, L)}$ et $${F(e, c)} = ${F(e * kc, L)}$.\n**Étape 2** : on compare $${a * ka}$ et $${e * kc}$ : $${a * ka} ${s} ${e * kc}$.\n**Conclusion** : $${F(a, b)} \\; ${s} \\; ${F(e, c)}$.`,
        _v: { k: '5N3.cmp', a, b, c: e, D: c }
      }, `$${s}$`, ['$<$', '$>$', '$=$'], 3);
    }
    if (fam === 'probleme_quelconque') {
      let [b, d] = this.randChoice([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [4, 6], [6, 8], [6, 9], [4, 10], [6, 10]]);
      if (R(0, 1)) [b, d] = [d, b];
      const L = b * d / this.gcd(b, d), ka = L / b, kc = L / d;
      let a, c; do { a = R(1, b - 1); c = R(1, d - 1); } while (this.gcd(a, b) > 1 || this.gcd(c, d) > 1 || a * ka + c * kc >= L);
      const som = a * ka + c * kc, rest = L - som;
      const ctx = this.randChoice([
        [`Dans un jardin, les tomates occupent les $${F(a, b)}$ de la surface et les salades les $${F(c, d)}$ de la surface.`, 'Quelle fraction de la surface reste libre ?'],
        [`Nora parcourt les $${F(a, b)}$ de son trajet à vélo et les $${F(c, d)}$ de son trajet en bus. Elle termine à pied.`, 'Quelle fraction du trajet fait-elle à pied ?'],
        [`Dans un club, les $${F(a, b)}$ des adhérents pratiquent le judo, les $${F(c, d)}$ le karaté et les autres la boxe.`, 'Quelle fraction des adhérents pratique la boxe ?']
      ]);
      return this._h5_q({
        title: 'Problème : fraction restante (dénominateurs quelconques)',
        statement: `${ctx[0]}\n**${ctx[1]}** (fraction, sous la forme $a/b$)`,
        answer: FA(rest, L),
        hint1: 'Additionne les deux fractions en cherchant un multiple commun des dénominateurs, puis retire le résultat du tout, qui vaut 1.',
        hint2: `$${L}$ est un multiple commun de $${b}$ et $${d}$ ; le tout s'écrit alors $${F(L, L)}$.`,
        solution: `**Étape 1** : $${F(a, b)} + ${F(c, d)} = ${F(a * ka, L)} + ${F(c * kc, L)} = ${F(som, L)}$.\n**Étape 2** : $1 - ${F(som, L)} = ${F(L, L)} - ${F(som, L)} = ${F(rest, L)}$${this.gcd(rest, L) > 1 ? ` $= ${FT(rest, L)}$` : ''}.\n**Conclusion** : la fraction cherchée est $${FT(rest, L)}$.`,
        _v: { k: '5N3.reste', a, b, c, D: d }
      });
    }
    const b = R(2, 4), k = this.randChoice([2, 3]), D = b * k * this.randChoice([1, 2]);
    const d2 = b * k; let a, c, e;
    do { a = R(1, 2 * b); } while (a % b === 0);
    do { c = R(1, 2 * d2); } while (c % d2 === 0);
    do { e = R(1, D - 1); } while (a * (D / b) + c * (D / d2) - e <= 0);
    const num = a * (D / b) + c * (D / d2) - e;
    return this._h5_q({
      title: 'Somme et différence de trois fractions',
      statement: `Calculer et donner le résultat sous forme de fraction (ou d'entier) :\n$$E = ${F(a, b)} + ${F(c, d2)} - ${F(e, D)}$$`,
      answer: FA(num, D),
      hint1: 'Cherche un dénominateur commun aux trois fractions : le plus grand dénominateur est-il un multiple des deux autres ?',
      hint2: DM + ' On peut ensuite **simplifier** la fraction obtenue, si l\'on veut.',
      solution: `**Étape 1** : dénominateur commun $${D}$ : $${F(a, b)} = ${F(a * D / b, D)}$${d2 !== D ? ` et $${F(c, d2)} = ${F(c * D / d2, D)}$` : ''}.\n**Étape 2** : $E = ${F(`${a * D / b} + ${c * D / d2} - ${e}`, D)} = ${F(num, D)}$.\n**Étape 3** : simplification : $E = ${FT(num, D)}$.\n**Conclusion** : $E = ${FT(num, D)}$.`,
      _v: { k: '5N3.s3', a, b, c, d2, e, D }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N3() {
      const d = pick([3, 4, 5, 7]), k = rnd(2, 4), a = rnd(1, d - 1), c = rnd(1, k * d - 1);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'réduire au même dénominateur', intro: calculDe(), fausse: 2,
          lignes: [`$${fr(a, d)} + ${fr(c, k * d)}$`, `$= ${fr(a, k * d)} + ${fr(c, k * d)}$`, `$= ${fr(a + c, k * d)}$`],
          pourquoi: `Quand on multiplie le dénominateur par $${k}$, il faut aussi multiplier le numérateur par $${k}$.`,
          correction: `$${fr(a * k, k * d)} + ${fr(c, k * d)} = ${fr(a * k + c, k * d)}$${G.gcd(a * k + c, k * d) > 1 ? ` $= ${G.formatFraction(a * k + c, k * d)}$` : ''}.`,
          demande: FRACTION, reponse: qa(a * k + c, k * d),
          indice: 'Vérifie que chaque fraction transformée est égale à celle de départ.', indice2: 'Une fraction ne change pas quand on multiplie ses deux termes par le même nombre.'
        };
      }
      return {
        type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: 3,
        lignes: [`$${fr(a, d)} + ${fr(c, k * d)}$`, `$= ${fr(a * k, k * d)} + ${fr(c, k * d)}$`, `$= ${fr(a * k + c, 2 * k * d)}$`],
        pourquoi: 'Les deux fractions ont le même dénominateur : on additionne les numérateurs et on **garde** le dénominateur.',
        correction: `$${fr(a * k + c, k * d)}$${G.gcd(a * k + c, k * d) > 1 ? ` $= ${G.formatFraction(a * k + c, k * d)}$` : ''}.`,
        demande: FRACTION, reponse: qa(a * k + c, k * d),
        indice: 'Le résultat est-il plus grand que chacune des deux fractions ?', indice2: 'Le dénominateur donne la taille des parts : elle ne change pas quand on en ajoute.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_schemaBande(x, y, w, h, n, k, color) {
      let s = '';
      for (let i = 0; i < n; i++) s += rect(x + w * i / n, y, w / n, h, i < k ? color : 'none', { f: 0.45 });
      return s;
    },
schema_5N3(tier) {
      if (tier === 1 || tier > 3) return null;
      const d = pick([2, 3, 4, 5]), k = pick([2, 3, 4].filter((m) => m * d <= 12)), n = k * d, a = rnd(1, d - 1), c = rnd(1, n - 1, [a * k]);
      const plus = tier === 2 || a * k < c, s = plus ? a * k + c : a * k - c;
      const fig = svg(340, 130, `Deux bandes de même longueur. Bande 1 : ${a} parts coloriées sur ${d}. Bande 2 : ${c} parts coloriées sur ${n}.`,
        this._schemaBande(20, 16, 300, 34, d, a, BLUE) + this._schemaBande(20, 74, 300, 34, n, c, RED) + T(170, 66, 'même unité', { s: 12, w: 500, c: SOFT }));
      return exo({
        title: plus ? 'Additionner deux bandes coloriées' : 'Comparer deux bandes coloriées', skill: 'Additionner ou soustraire des fractions à l\'aide d\'un schéma',
        statement: `${fig}Les deux bandes ont la même longueur : elle représente $1$. ${plus ? 'Quelle fraction obtient-on en ajoutant les deux parties coloriées ?' : 'De quelle fraction la partie coloriée de la première bande dépasse-t-elle celle de la seconde ?'}\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*`, answer: qa(s, n),
        hint1: 'Écris la fraction coloriée de chaque bande.', hint2: `Une part de la première bande est aussi longue que combien de parts de la seconde ?`,
        solution: `Première bande : $${fr(a, d)}$. Seconde bande : $${fr(c, n)}$.\n\nUne part de la première vaut $${k}$ parts de la seconde : $${fr(a, d)} = ${fr(a * k, n)}$.\n\n$${fr(a * k, n)} ${plus ? '+' : '-'} ${fr(c, n)} = ${fr(s, n)}$${G.gcd(s, n) > 1 ? ` $= ${ff(s, n)}$` : ''}.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N3"] = "4b2ba2";
