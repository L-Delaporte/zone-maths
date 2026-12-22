// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N5(tier = 1, mastery = 0) {
    return this._h4_run('4N5', tier, mastery);
  },
_h4_base4N5(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['expand_coeff_x', 'expand_const', 'expand_neg_factor', 'expand_and_reduce', 'factor_common']);
      if (subType === 'expand_coeff_x') {
        const k = this.randInt(2, 6);
        const a = this.randInt(2, 5);
        const b = this.randInt(1, 7);
        const sign = this.randChoice(['+', '-']);
        const bVal = sign === '+' ? b : -b;
        const ka = k * a;
        const kb = k * bVal;
        return {
          chapterId: '4N5',
          tier: 1,
          title: "Développement par simple distributivité",
          statement: `Développer et réduire l'expression :\n$$D = ${k}(${a}x ${sign} ${b})$$\n**Écrire l'expression développée et réduite.**`,
          type: "exact",
          answerType: 'developpement',
          answer: this.formatPoly([ka, kb]).replace(/\s+/g, ''),
          hint1: `Distribue $${k}$ sur chaque terme dans la parenthèse : $${k} \\times ${a}x ${sign} ${k} \\times ${b}$.`,
          solution: `$$D = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${ka}x ${kb >= 0 ? '+ ' + kb : '- ' + Math.abs(kb)}$$`
        };
      } else if (subType === 'expand_const') {
        const k = this.randInt(2, 5);
        const a = this.randInt(2, 4);
        const b = this.randInt(2, 8);
        const sign = this.randChoice(['+', '-']);
        const constTerm = sign === '+' ? k * b : -(k * b);
        return {
          chapterId: '4N5',
          tier: 1,
          title: "Développer un produit par un nombre",
          statement: `Développer et réduire l'expression :\n$$E = ${k}(${a}x ${sign} ${b})$$\n**Écrire l'expression développée et réduite.**`,
          type: "exact",
          answerType: 'developpement',
          answer: this.formatPoly([k * a, constTerm]).replace(/\s+/g, ''),
          hint1: `Multiplie $${k}$ par chacun des deux termes de la parenthèse, en gardant le signe $${sign}$.`,
          solution: `$$E = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${this.formatPoly([k * a, constTerm])}$$`
        };
      } else if (subType === 'expand_neg_factor') {
        const k = this.randInt(2, 5);
        const a = this.randInt(2, 4);
        const b = this.randInt(1, 6);
        const sign = this.randChoice(['+', '-']);
        const bSigned = sign === '+' ? b : -b;
        const resX = -k * a;
        const resConst = -k * bSigned;
        return {
          chapterId: '4N5',
          tier: 1,
          title: "Distributivité avec un facteur négatif",
          statement: `Développer et réduire l'expression :\n$$F = -${k}(${a}x ${sign} ${b})$$\n**Écrire l'expression développée et réduite.**`,
          type: "exact",
          answerType: 'developpement',
          answer: this.formatPoly([resX, resConst]).replace(/\s+/g, ''),
          hint1: `Distribue $-${k}$ : $(-${k}) \\times ${a}x = ${resX}x$. Attention aux signes !`,
          solution: `$$F = (-${k}) \\times (${a}x) + (-${k}) \\times (${bSigned}) = ${resX}x ${resConst >= 0 ? '+ ' + resConst : '- ' + Math.abs(resConst)}$$`
        };
      } else if (subType === 'expand_and_reduce') {
        const k = this.randInt(2, 4);
        const a = this.randInt(2, 5);
        const b = this.randInt(1, 6);
        const c = this.randInt(2, 7);
        const ka = k * a;
        const totalConst = k * b + c;
        return {
          chapterId: '4N5',
          tier: 1,
          title: "Développer puis réduire avec constante",
          statement: `Développer et réduire l'expression :\n$$G = ${k}(${a}x + ${b}) + ${c}$$\n**Écrire l'expression développée et réduite.**`,
          type: "exact",
          answerType: 'developpement',
          answer: `${ka}x+${totalConst}`,
          hint1: `Développe d'abord $${k}(${a}x + ${b}) = ${ka}x + ${k * b}$, puis ajoute $${c}$.`,
          solution: `$$G = ${ka}x + ${k * b} + ${c} = ${ka}x + ${totalConst}$$`
        };
      } else {
        const k = this.randInt(2, 7);
        const b = this.randInt(2, 8);
        const kb = k * b;
        return {
          chapterId: '4N5',
          tier: 1,
          title: "Factorisation par un facteur commun simple",
          statement: `Factoriser par $${k}$ l'expression suivante :\n$$${k}x + ${kb}$$\n**Écrire la forme factorisée.**`,
          type: "exact",
          answerType: 'factorisation',
          answer: `${k}(x+${b})`,
          hint1: `Écris chaque terme comme un produit par $${k}$ : divise $${kb}$ par $${k}$.`,
          solution: `$$${k}x + ${kb} = ${k} \\times x + ${k} \\times ${b} = ${k}(x + ${b})$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['ax_plus_b', 'ax_minus_b', 'b_minus_ax', 'x_div_a', 'test_sol']);
      if (subType === 'ax_plus_b') {
        const a = this.randInt(2, 7);
        const x = this.randInt(-5, 8);
        const b = this.randInt(1, 9);
        const c = a * x + b;
        return {
          chapterId: '4N5',
          tier: 2,
          title: "Résolution d'équation $ax + b = c$",
          statement: `Résoudre l'équation :\n$$${a}x + ${b} = ${c}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Isole $${a}x$ en soustrayant $${b}$ des deux côtés, puis divise par $${a}$.`,
          solution: `$$${a}x = ${c} - ${b} = ${c - b}$$\n$$x = \\frac{${c - b}}{${a}} = ${x}$$`
        };
      } else if (subType === 'ax_minus_b') {
        const a = this.randInt(2, 6);
        const x = this.randInt(-4, 7);
        const b = this.randInt(2, 10);
        const c = a * x - b;
        return {
          chapterId: '4N5',
          tier: 2,
          title: "Résolution d'équation $ax - b = c$",
          statement: `Résoudre l'équation :\n$$${a}x - ${b} = ${c}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Ajoute $${b}$ des deux côtés : $${a}x = ${c} + ${b}$. Puis divise par $${a}$.`,
          solution: `$$${a}x = ${c} + ${b} = ${c + b}$$\n$$x = \\frac{${c + b}}{${a}} = ${x}$$`
        };
      } else if (subType === 'b_minus_ax') {
        const a = this.randInt(2, 5);
        const x = this.randInt(1, 6);
        const b = this.randInt(12, 25);
        const c = b - a * x;
        return {
          chapterId: '4N5',
          tier: 2,
          title: "Résolution d'équation $b - ax = c$",
          statement: `Résoudre l'équation :\n$$${b} - ${a}x = ${c}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Isole $-${a}x = ${c} - ${b} = ${c - b}$, puis divise par $-${a}$.`,
          solution: `$$-${a}x = ${c} - ${b} = ${c - b}$$\n$$x = \\frac{${c - b}}{-${a}} = ${x}$$`
        };
      } else if (subType === 'x_div_a') {
        const a = this.randInt(2, 5);
        const x = this.randInt(2, 9) * a;
        const b = this.randInt(1, 6);
        const c = (x / a) + b;
        return {
          chapterId: '4N5',
          tier: 2,
          title: "Équation avec quotient $\\frac{x}{a} + b = c$",
          statement: `Résoudre l'équation :\n$$\\frac{x}{${a}} + ${b} = ${c}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Commence par soustraire $${b}$ : $\\frac{x}{${a}} = ${c - b}$. Puis multiplie par $${a}$.`,
          solution: `$$\\frac{x}{${a}} = ${c} - ${b} = ${c - b}$$\n$$x = ${c - b} \\times ${a} = ${x}$$`
        };
      } else {
        const a = this.randInt(2, 5);
        const b = this.randInt(1, 8);
        const isGood = Math.random() > 0.5;
        const testVal = this.randInt(1, 5);
        const rightVal = isGood ? (a * testVal + b) : (a * testVal + b + this.randChoice([-3, -2, 2, 3]));
        const correct = isGood ? "Oui" : "Non";
        const wrong = isGood ? "Non" : "Oui";
        const opts = [correct, wrong];
        return {
          chapterId: '4N5',
          tier: 2,
          title: "Tester si un nombre est solution",
          statement: `Le nombre $x = ${testVal}$ est-il solution de l'équation :\n$$${a}x + ${b} = ${rightVal}$$ ?`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: 0,
          hint1: `Remplace $x$ par $${testVal}$ dans le membre de gauche : $${a} \\times ${testVal} + ${b} = ${a * testVal + b}$. Compare avec $${rightVal}$.`,
          solution: `Pour $x = ${testVal}$ :\n$$${a} \\times ${testVal} + ${b} = ${a * testVal + b}$$\nComme $${a * testVal + b} ${isGood ? '=' : '\\neq'} ${rightVal}$, la réponse est **${correct}**.`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['two_sides_std', 'two_sides_inv', 'par_equation', 'x_sub_par', 'distrib_one_side', 'fraction_simple', 'sum_two_paren']);
      if (subType === 'two_sides_std') {
        const a = this.randInt(4, 8);
        const c = this.randInt(1, a - 1);
        let x, b, d;
        do {
          x = this.randInt(-4, 6);
          b = this.randInt(-9, 9, [0]);
          d = (a - c) * x + b;
        } while (d === 0);
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation avec l'inconnue des deux côtés",
          statement: `Résoudre l'équation suivante :\n$$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Regroupe les termes en $x$ à gauche (en soustrayant $${c}x$) et les constantes à droite.`,
          solution: `$$${a}x - ${c}x = ${d} - (${b})$$\n$$${a - c}x = ${d - b}$$${a - c === 1 ? '' : `\n$$x = \\frac{${d - b}}{${a - c}} = ${x}$$`}`
        };
      } else if (subType === 'two_sides_inv') {
        const c = this.randInt(5, 9);
        const a = this.randInt(2, c - 1);
        let x, d, b;
        do {
          x = this.randInt(-5, 5);
          d = this.randInt(1, 8);
          b = (c - a) * x + d;
        } while (b === 0);
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation avec inconnue des deux côtés (terme en x négatif)",
          statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Regroupe les $x$ à gauche : $${a}x - ${c}x = ${a - c}x$, et les nombres à droite : $${d} ${this.formatSigned(-b)} = ${d - b}$.`,
          solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)}$$\n$$${a - c}x = ${d - b}$$${a - c === 1 ? '' : `\n$$x = \\frac{${d - b}}{${a - c}} = ${x}$$`}`
        };
      } else if (subType === 'par_equation') {
        const k = this.randInt(2, 4);
        const x = this.randInt(-4, 6);
        const a = this.randInt(1, 5);
        const rhs = k * (x + a);
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation avec parenthèses $k(x + a) = b$",
          statement: `Résoudre l'équation :\n$$${k}(x + ${a}) = ${rhs}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Méthode 1 : développe $${k}x + ${k * a} = ${rhs}$. Méthode 2 : divise d'abord par $${k}$.`,
          solution: `$$${k}x + ${k * a} = ${rhs}$$\n$$${k}x = ${rhs} - ${k * a} = ${rhs - k * a}$$\n$$x = \\frac{${rhs - k * a}}{${k}} = ${x}$$`
        };
      } else if (subType === 'x_sub_par') {
        const a = this.randInt(4, 7);
        const b = this.randInt(2, 3);
        const c = this.randInt(1, 6);
        const x = this.randInt(1, 5);
        const rhs = (a - b) * x - c;
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation avec suppression de parenthèses précédées d'un « - »",
          statement: `Résoudre l'équation :\n$$${a}x - (${b}x + ${c}) = ${rhs}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Supprime les parenthèses en changeant les signes à l'intérieur : $${a}x - ${b}x - ${c} = ${rhs}$.`,
          solution: `$$${a}x - ${b}x - ${c} = ${rhs}$$\n$$${a - b}x - ${c} = ${rhs}$$\n$$${a - b}x = ${rhs + c}$$${a - b === 1 ? '' : `\n$$x = \\frac{${rhs + c}}{${a - b}} = ${x}$$`}`
        };
      } else if (subType === 'distrib_one_side') {
        const k = this.randInt(2, 4);
        const a = this.randInt(2, 4);
        const ka = k * a;
        let c;
        do {
          c = this.randInt(1, 9);
        } while (c === ka);
        let x, b, d;
        do {
          x = this.randInt(-5, 6, [0]);
          b = this.randInt(-5, 5, [0]);
          d = (ka - c) * x + k * b;
        } while (d === 0);
        const bFormatted = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const dFormatted = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation avec parenthèse et inconnue des deux côtés",
          statement: `Résoudre l'équation :\n$$${k}(${a === 1 ? 'x' : `${a}x`} ${bFormatted}) = ${c === 1 ? 'x' : `${c}x`} ${dFormatted}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Commence par développer le membre de gauche : $${k} \\times ${a === 1 ? 'x' : `${a}x`} ${b >= 0 ? '+' : '-'} ${k} \\times ${Math.abs(b)}$. Puis regroupe les $x$ à gauche et les nombres à droite.`,
          solution: `1. Développer à gauche :\n$$${this.formatPoly([ka, k * b])} = ${c === 1 ? 'x' : `${c}x`} ${dFormatted}$$\n2. Regrouper les termes en $x$ dans un membre et les nombres dans l'autre :\n$$${ka}x - ${c === 1 ? 'x' : `${c}x`} = ${d} - (${k * b})$$\n$$${ka - c}x = ${d - k * b}$$${ka - c === 1 ? '' : `\n$$x = \\frac{${d - k * b}}{${ka - c}} = ${x}$$`}`
        };
      } else if (subType === 'fraction_simple') {
        const c = this.randInt(2, 5);
        const a = this.randInt(2, 4);
        const x = this.randInt(-5, 6, [0]);
        let d = this.randInt(-6, 6, [0]);
        let b = c * d - a * x;
        if (b === 0) {
          d += 1;
          b = c * d - a * x;
        }
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation sous forme fractionnaire $\\frac{ax + b}{c} = d$",
          statement: `Résoudre l'équation :\n$$\\frac{${this.formatPoly([a, b])}}{${c}} = ${d}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Multiplie d'abord les deux membres par $${c}$ pour éliminer le dénominateur : $${this.formatPoly([a, b])} = ${d} \\times ${c} = ${c * d}$.`,
          solution: `1. Multiplier chaque membre par $${c}$ :\n$$${this.formatPoly([a, b])} = ${d} \\times ${c} = ${c * d}$$\n2. Isoler le terme en $x$ :\n$$${a}x = ${c * d} - (${b}) = ${c * d - b}$$\n3. Diviser par $${a}$ :\n$$x = \\frac{${c * d - b}}{${a}} = ${x}$$`
        };
      } else {
        const a = this.randInt(2, 4);
        const c = this.randInt(2, 4);
        const x = this.randInt(-5, 6, [0]);
        const b = this.randInt(-4, 4, [0]);
        const d = this.randInt(-4, 4, [0]);
        const e = (a + c) * x + a * b + c * d;
        const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
        return {
          chapterId: '4N5',
          tier: 3,
          title: "Équation avec somme de deux parenthèses",
          statement: `Résoudre l'équation :\n$$${a}(x ${bStr}) + ${c}(x ${dStr}) = ${e}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Développe chaque terme séparément : $${a}(x ${bStr})$ et $${c}(x ${dStr})$, puis réduis le membre de gauche avant d'isoler $x$.`,
          solution: `1. Développer :\n$$(${this.formatPoly([a, a * b])}) + (${this.formatPoly([c, c * d])}) = ${e}$$\n2. Réduire le membre de gauche :\n$$${this.formatPoly([a + c, a * b + c * d])} = ${e}$$\n3. Isoler $x$ :\n${a * b + c * d === 0 ? '' : `$$${a + c}x = ${e} - (${a * b + c * d}) = ${e - (a * b + c * d)}$$\n`}$$x = \\frac{${e - (a * b + c * d)}}{${a + c}} = ${x}$$`
        };
      }
    } else {
      const subType = this.randChoice([
        'poly_deg2',
        'poly_deg3',
        'poly_deg4',
        'eq_double_distrib',
        'eq_cancelling_squares',
        'eq_cross_product',
        'eq_complex_bracket'
      ]);
      if (subType === 'poly_deg2') {
        const variant = this.randChoice(['product', 'product', 'square']);
        if (variant === 'square') {
          const a = this.randInt(2, 6);
          const b = this.randInt(-6, 6, [0]);
          const coeffX2 = a * a;
          const coeffX = 2 * a * b;
          const coeffConst = b * b;
          return {
            chapterId: '4N5',
            tier: 4,
            title: "Pour aller plus loin : développer le carré d'une parenthèse",
            statement: `**Pour aller plus loin** (notion étudiée en 3e).\nDévelopper et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, b])})^2$$\n\n**Écrire l'expression développée et réduite.**`,
            type: "exact",
            answerType: 'developpement',
            answer: this.formatPoly([coeffX2, coeffX, coeffConst]).replace(/\s+/g, ''),
            hint1: `Écris le carré comme le produit de deux parenthèses identiques, puis multiplie chaque terme de la première par chaque terme de la seconde.`,
            solution: `On écrit le carré comme le produit de deux parenthèses identiques :\n$$E = (${this.formatPoly([a, b])})(${this.formatPoly([a, b])})$$\nOn multiplie chaque terme de la première parenthèse par chaque terme de la seconde :\n$$E = (${a}x) \\times (${a}x) + (${a}x) \\times ${this._h4_r(b)} + ${this._h4_r(b)} \\times (${a}x) + ${this._h4_r(b)} \\times ${this._h4_r(b)}$$\n$$E = ${coeffX2}x^2 ${this.formatSignedTerm(a * b, 'x')} ${this.formatSignedTerm(a * b, 'x')} + ${coeffConst}$$\nOn réduit les termes en $x$ :\n$$E = ${coeffX2}x^2 ${this.formatSignedTerm(coeffX, 'x')} + ${coeffConst}$$`
          };
        } else {
          const a = this.randInt(2, 5);
          const b = this.randInt(-5, 5, [0]);
          const c = this.randInt(2, 5);
          const d = this.randInt(-5, 5, [0]);
          const coeffX2 = a * c;
          const coeffX = a * d + b * c;
          const constTerm = b * d;
          return {
            chapterId: '4N5',
            tier: 4,
            title: "Pour aller plus loin : développer un produit de deux parenthèses",
            statement: `**Pour aller plus loin** (notion étudiée en 3e).\nDévelopper et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
            type: "exact",
            answerType: 'developpement',
            answer: this.formatPoly([coeffX2, coeffX, constTerm]).replace(/\s+/g, ''),
            hint1: `Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu obtiens quatre produits. Réduis ensuite les deux termes en $x$.`,
            solution: `Par double distributivité :\n$$E = (${a}x) \\times (${c}x) + (${a}x) \\times (${d}) + (${b}) \\times (${c}x) + (${b}) \\times (${d})$$\n$$E = ${coeffX2}x^2 ${this.formatSignedTerm(coeffX, 'x')} ${this.formatSigned(constTerm)}$$`
          };
        }
      } else if (subType === 'poly_deg3') {
        const variant = this.randChoice(['monomial_distrib', 'binomial_trinomial']);
        if (variant === 'monomial_distrib') {
          const k = this.randInt(1, 3);
          const a = this.randInt(2, 4);
          const b = this.randInt(-4, 4, [0]);
          const c = this.randInt(2, 4);
          const d = this.randInt(-4, 4, [0]);
          const coeffX3 = k * a * c;
          const coeffX2 = k * (a * d + b * c);
          const coeffX = k * b * d;
          const kStr = k === 1 ? 'x' : `${k}x`;
          return {
            chapterId: '4N5',
            tier: 4,
            title: "Défi : Terme de degré 3 d'une expression",
            statement: `Développer et réduire l'expression algébrique :\n$$E = ${kStr}(${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
            type: "exact",
            answerType: 'developpement',
            answer: this.formatPoly([coeffX3, coeffX2, coeffX, 0]).replace(/\s+/g, ''),
            hint1: `Multiplie d'abord les deux parenthèses pour trouver le terme en $x^2$ : $(${a}x) \\times (${c}x) = ${a * c}x^2$. Multiplie ensuite par $${kStr}$ pour obtenir le terme en $x^3$.`,
            solution: `1. Double distributivité des parenthèses :\n$$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = ${a * c}x^2 ${this.formatSignedTerm(a * d + b * c, 'x')} ${this.formatSigned(b * d)}$$\n2. Multiplication par $${kStr}$ :\n$$E = ${kStr} \\times (${a * c}x^2 ${this.formatSignedTerm(a * d + b * c, 'x')} ${this.formatSigned(b * d)}) = ${this.formatPoly([coeffX3, coeffX2, coeffX, 0])}$$`
          };
        } else {
          const a = this.randInt(2, 3);
          const b = this.randInt(-3, 3, [0]);
          const c = this.randInt(1, 3);
          const d = this.randInt(-3, 3, [0]);
          const e = this.randInt(-4, 4, [0]);
          const coeffX3 = a * c;
          const coeffX2 = a * d + b * c;
          const coeffX = a * e + b * d;
          const coeffConst = b * e;
          return {
            chapterId: '4N5',
            tier: 4,
            title: "Défi : Terme de degré 3 avec trinôme",
            statement: `Développer et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, b])})(${this.formatPoly([c, d, e])})$$\n\n**Écrire l'expression développée et réduite.**`,
            type: "exact",
            answerType: 'developpement',
            answer: this.formatPoly([coeffX3, coeffX2, coeffX, coeffConst]).replace(/\s+/g, ''),
            hint1: `Par distributivité, le terme en $x^3$ s'obtient uniquement par le produit du terme en $x$ de la 1ère parenthèse avec le terme en $x^2$ de la 2nde parenthèse.`,
            solution: `Le seul produit donnant une puissance de 3 est :\n$$(${a}x) \\times (${c === 1 ? 'x^2' : `${c}x^2`}) = ${coeffX3}x^3$$\nEn développant entièrement :\n$$E = ${this.formatPoly([coeffX3, coeffX2, coeffX, coeffConst])}$$`
          };
        }
      } else if (subType === 'poly_deg4') {
        const variant = this.randChoice(['biquadratic', 'x2_times_bracket']);
        if (variant === 'biquadratic') {
          const a = this.randInt(2, 4);
          const b = this.randInt(-5, 5, [0]);
          const c = this.randInt(2, 4);
          const d = this.randInt(-5, 5, [0]);
          const coeffX4 = a * c;
          const coeffX2 = a * d + b * c;
          const constTerm = b * d;
          return {
            chapterId: '4N5',
            tier: 4,
            title: "Défi : Terme de degré 4 d'un produit",
            statement: `Développer et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, 0, b])})(${this.formatPoly([c, 0, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
            type: "exact",
            answerType: 'developpement',
            answer: this.formatPoly([coeffX4, 0, coeffX2, 0, constTerm]).replace(/\s+/g, ''),
            hint1: `Distribue chaque terme : $(ax^2) \\times (cx^2) = (a \\times c)x^4$. Rappel : $x^2 \\times x^2 = x^4$.`,
            solution: `Par double distributivité :\n$$E = (${a}x^2) \\times (${c}x^2) + (${a}x^2) \\times (${d}) + (${b}) \\times (${c}x^2) + (${b}) \\times (${d})$$\n$$E = ${coeffX4}x^4 ${this.formatSignedTerm(coeffX2, 'x^2')} ${this.formatSigned(constTerm)}$$`
          };
        } else {
          const k = this.randInt(1, 3);
          const a = this.randInt(2, 4);
          const b = this.randInt(-4, 4, [0]);
          const c = this.randInt(2, 4);
          const d = this.randInt(-4, 4, [0]);
          const coeffX4 = k * a * c;
          const coeffX3 = k * (a * d + b * c);
          const coeffX2 = k * b * d;
          const kStr = k === 1 ? 'x^2' : `${k}x^2`;
          return {
            chapterId: '4N5',
            tier: 4,
            title: "Défi : Terme de degré 4 avec facteur $x^2$",
            statement: `Développer et réduire l'expression algébrique :\n$$E = ${kStr}(${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
            type: "exact",
            answerType: 'developpement',
            answer: this.formatPoly([coeffX4, coeffX3, coeffX2, 0, 0]).replace(/\s+/g, ''),
            hint1: `Calcule d'abord le produit des parenthèses qui commence par $(ax)(cx) = (ac)x^2$, puis multiplie par $${kStr}$ devant.`,
            solution: `1. Produit des parenthèses :\n$$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = ${a * c}x^2 ${this.formatSignedTerm(a * d + b * c, 'x')} ${this.formatSigned(b * d)}$$\n2. Distribution de $${kStr}$ :\n$$E = ${kStr} \\times (${a * c}x^2) + \\dots = ${coeffX4}x^4 ${this.formatSignedTerm(coeffX3, 'x^3')} ${this.formatSignedTerm(coeffX2, 'x^2')}$$`
          };
        }
      } else if (subType === 'eq_double_distrib') {
        let a, c, b, d, xSol;
        do {
          a = this.randInt(2, 5);
          c = this.randInt(2, 5, [a]);
          xSol = this.randInt(-5, 6, [0]);
          b = this.randInt(-6, 6, [0]);
        } while (((a - c) * xSol + a * b) % c !== 0 || ((a - c) * xSol + a * b) / c === 0);
        d = ((a - c) * xSol + a * b) / c;
        const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
        return {
          chapterId: '4N5',
          tier: 4,
          title: "Équation complexe : distributivité des deux côtés",
          statement: `Résoudre l'équation :\n$$${a}(x ${bStr}) = ${c}(x ${dStr})$$`,
          type: "exact",
          answer: String(xSol),
          hint1: `Étape 1 : développe chaque membre de l'équation : $${this.formatPoly([a, a * b])} = ${this.formatPoly([c, c * d])}$.\nÉtape 2 : regroupe les termes en $x$ à gauche et les nombres à droite.`,
          solution: `1. Développer les deux membres :\n$$${this.formatPoly([a, a * b])} = ${this.formatPoly([c, c * d])}$$\n2. Regrouper les termes en $x$ dans un membre et les nombres dans l'autre :\n$$${a}x - ${c}x = ${c * d} - (${a * b})$$\n$$${a - c}x = ${c * d - a * b}$$${a - c === 1 ? '' : `\n$$x = \\frac{${c * d - a * b}}{${a - c}} = ${xSol}$$`}`
        };
      } else if (subType === 'eq_cancelling_squares') {
        let a, b, xSol;
        do {
          a = this.randInt(-5, 5, [0]);
          b = this.randInt(-5, 5, [0, -a]);
          xSol = this.randInt(-6, 6, [0]);
        } while ((a === b && Math.random() > 0.5) || (a + b) * xSol + a * b === 0);
        const sumAB = a + b;
        const prodAB = a * b;
        const c = sumAB * xSol + prodAB;
        return {
          chapterId: '4N5',
          tier: 4,
          title: "Pour aller plus loin : équation dont les termes en $x^2$ se simplifient",
          statement: `**Pour aller plus loin** (notion étudiée en 3e).\nRésoudre l'équation :\n$$(${this.formatPoly([1, a])})(${this.formatPoly([1, b])}) = x^2 ${this.formatSigned(c)}$$`,
          type: "exact",
          answer: String(xSol),
          hint1: `Développe le membre de gauche par double distributivité : $(x + a)(x + b) = x^2 + (a+b)x + ab$. Que remarques-tu pour les termes en $x^2$ des deux côtés ?`,
          solution: `1. Développer le membre de gauche :\n$$x^2 ${this.formatSignedTerm(sumAB, 'x')} ${this.formatSigned(prodAB)} = x^2 ${this.formatSigned(c)}$$\n2. Soustraire $x^2$ des deux membres (les termes au carré s'annulent) :\n$$${sumAB === 1 ? 'x' : (sumAB === -1 ? '-x' : `${sumAB}x`)} ${this.formatSigned(prodAB)} = ${c}$$\n3. Isoler $x$ :\n$$${sumAB}x = ${c} - (${prodAB}) = ${c - prodAB}$$${sumAB === 1 ? '' : `\n$$x = \\frac{${c - prodAB}}{${sumAB}} = ${xSol}$$`}`
        };
      } else if (subType === 'eq_cross_product') {
        let b, d, a, c, xSol;
        do {
          b = this.randInt(2, 5);
          d = this.randInt(2, 5, [b]);
          xSol = this.randInt(-6, 7, [0]);
          a = this.randInt(-5, 5, [0]);
        } while (((d - b) * xSol + d * a) % b !== 0 || ((d - b) * xSol + d * a) / b === 0);
        c = ((d - b) * xSol + d * a) / b;
        return {
          chapterId: '4N5',
          tier: 4,
          title: "Équation avec quotients : égalité des produits en croix",
          statement: `Résoudre l'équation :\n$$\\frac{${this.formatPoly([1, a])}}{${b}} = \\frac{${this.formatPoly([1, c])}}{${d}}$$`,
          type: "exact",
          answer: String(xSol),
          hint1: `Utilise la règle de l'égalité des produits en croix (au programme de 4ème) : $\\frac{A}{B} = \\frac{C}{D} \\iff A \\times D = B \\times C$.`,
          solution: `1. Égalité des produits en croix :\n$$${d}(${this.formatPoly([1, a])}) = ${b}(${this.formatPoly([1, c])})$$\n2. Développer les deux côtés :\n$$${this.formatPoly([d, d * a])} = ${this.formatPoly([b, b * c])}$$\n3. Regrouper les termes en $x$ et résoudre :\n$$${d}x - ${b}x = ${b * c} - (${d * a})$$\n$$${d - b}x = ${b * c - d * a}$$${d - b === 1 ? '' : `\n$$x = \\frac{${b * c - d * a}}{${d - b}} = ${xSol}$$`}`
        };
      } else {
        const a = this.randInt(3, 5);
        const c = this.randInt(1, a - 1);
        const xSol = this.randInt(-5, 6, [0]);
        const b = this.randInt(-5, 5, [0]);
        const d = this.randInt(-5, 5, [0]);
        const e = (a - c) * xSol + a * b - d;
        return {
          chapterId: '4N5',
          tier: 4,
          title: "Équation complexe : suppression de parenthèses",
          statement: `Résoudre l'équation :\n$$${a}(${this.formatPoly([1, b])}) - (${this.formatPoly([c, d])}) = ${e}$$`,
          type: "exact",
          answer: String(xSol),
          hint1: `Attention au signe « - » devant la seconde parenthèse : il change les signes de tous les termes à l'intérieur !`,
          solution: `1. Développer et supprimer les parenthèses :\n$$${this.formatPoly([a, a * b])} - ${c === 1 ? 'x' : `${c}x`} ${this.formatSigned(-d)} = ${e}$$\n2. Réduire les termes semblables :\n$$${this.formatPoly([a - c, a * b - d])} = ${e}$$\n3. Isoler $x$ :\n$$${a - c}x = ${e} - (${a * b - d}) = ${e - (a * b - d)}$$${a - c === 1 ? '' : `\n$$x = \\frac{${e - (a * b - d)}}{${a - c}} = ${xSol}$$`}`
        };
      }
    }
  },
_h4_fams4N5(t) {
    const Q = o => this._h4_Q('4N5', t, o);
    const P = (a, b) => this.formatPoly([a, b]);
    const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
    const tx = (c, v = 'x') => (c === 1 ? v : c === -1 ? `-${v}` : `${c}${v}`);
    const stx = (c, v = 'x') => (c < 0 ? `- ${tx(-c, v)}` : `+ ${tx(c, v)}`);
    const H2_RED = 'Réduire une expression, c\'est regrouper les termes de même nature : les termes en $x$ entre eux (on additionne leurs coefficients) et les nombres entre eux. Par exemple $ax + bx = (a + b)x$.';
    const H2_EQ = 'On ne change pas les solutions d\'une équation en ajoutant (ou soustrayant) un même nombre aux deux membres, ni en multipliant (ou divisant) les deux membres par un même nombre non nul.';
    const H2_MEQ = 'Pour mettre un problème en équation : 1) choisir l\'inconnue (ce que l\'on cherche), 2) traduire l\'énoncé par une égalité, 3) résoudre, 4) vérifier et conclure par une phrase.'.replace(/\d\) /g, '');
    const PV = n => (n < 0 ? `(${n})` : `${n}`);
    const PROD_OK = '$E$ est un produit, car la dernière opération à effectuer est une multiplication.';
    const SOMME_OK = '$E$ est une somme, car la dernière opération à effectuer est une addition.';
    const NI_SP = '$E$ n\'est ni une somme ni un produit.';
    const ID_OK = 'C\'est une identité : en développant et en réduisant le membre de gauche, on obtient le membre de droite.';
    const ID_NC = 'On ne peut pas conclure sans essayer toutes les valeurs de $x$.';
    const ID_OUI = 'Oui : en développant et en réduisant le membre de gauche, on obtient exactement le membre de droite.';
    const FOIS_DEPART = m => (m === 1 ? 'le nombre de départ' : m === 2 ? 'le double du nombre de départ' : 'le triple du nombre de départ');
    const T = {
      1: [
        () => {
          let a, b, c, d; do { a = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); b = this.randInt(-12, 12, [0]); d = this.randInt(-12, 12, [0]); } while (a + c === 0 || b + d === 0 || Math.abs(a + c) === 1);
          const expr = `${tx(a)} ${sgn(b)} ${stx(c)} ${sgn(d)}`;
          return Q({
            title: 'Réduire une expression littérale',
            statement: `Réduire l'expression :\n$$R = ${expr}$$\n**Écrire l'expression réduite.**`,
            answerType: 'developpement',
            answer: P(a + c, b + d).replace(/\s+/g, ''),
            hint1: 'Repère d\'une part les termes en $x$, d\'autre part les nombres sans $x$, chacun avec le signe qui le précède, puis additionne-les séparément.',
            hint2: H2_RED,
            solution: `**Étape 1 (termes en $x$).** $${tx(a)} ${stx(c)} = (${a} ${sgn(c)})x = ${tx(a + c)}$.\n**Étape 2 (nombres).** $${b} ${sgn(d)} = ${b + d}$.\n**Conclusion :** $R = ${P(a + c, b + d)}$.`,
            _v: { k: '4N5.reduire', a, b, c, d }
          });
        },
        () => {
          const a = this.randInt(2, 9) * this.randChoice([1, -1]), b = this.randInt(-15, 15, [0]), x = this.randInt(-6, 6, [0, 1]);
          return Q({
            title: 'Calculer la valeur d\'une expression littérale',
            statement: `Calculer la valeur de l'expression $A = ${P(a, b)}$ pour $x = ${x}$.`,
            answer: String(a * x + b),
            hint1: `Remplace $x$ par $${x < 0 ? `(${x})` : x}$ : n'oublie pas que $${tx(a)}$ signifie $${a} \\times x$.`,
            hint2: 'Calculer la valeur d\'une expression pour une valeur de $x$ : on remplace $x$ par ce nombre (entre parenthèses s\'il est négatif) et on respecte les priorités opératoires (multiplication avant addition).',
            solution: `**Étape 1 (substitution).** $A = ${a} \\times ${x < 0 ? `(${x})` : x} ${sgn(b)}$.\n**Étape 2 (produit).** $${a} \\times ${x < 0 ? `(${x})` : x} = ${a * x}$.\n**Étape 3 (somme).** $${a * x} ${sgn(b)} = ${a * x + b}$.\n**Conclusion :** pour $x = ${x}$, $A = ${a * x + b}$.`,
            _v: { k: '4N5.subst', a, b, x }
          });
        },
        () => {
          const k = this.randInt(2, 9), a = this.randInt(1, 9), b = this.randInt(2, 9, [k]), c = this.randInt(1, 9, [a]), m = this.randInt(2, 9, [k, b]), n = this.randInt(1, 9);
          const produits = [`${k}(x + ${a})`, `(x + ${a}) \\times ${k}`, `${b}(${k}x - ${c})`, `(x + ${a})(x - ${c})`];
          const sommes = [`${k}x + ${a}`, `${a} + ${k}x`, `${k}(x + ${a}) + ${c}`, `x + ${b}(x + ${c})`];
          const differences = [`${k}x - ${a}`, `${b}(x + ${c}) - ${a}`];
          const cible = this.randChoice(['produit', 'somme']);
          const ok = cible === 'produit' ? this.randChoice(produits) : this.randChoice(sommes);
          const faux = this.shuffle(cible === 'produit' ? [...sommes, ...differences] : produits).slice(0, 3);
          return this._h4_mcq('4N5', t, {
            title: cible === 'produit' ? 'Reconnaître un produit' : 'Reconnaître une somme',
            statement: cible === 'produit'
              ? `Dans $${m}(${n} + x)$, la dernière opération à effectuer est une multiplication : c'est un **produit**.\nParmi les expressions suivantes, laquelle est aussi un **produit** ?`
              : `Dans $${m}x + ${n}$, la dernière opération à effectuer est une addition : c'est une **somme**.\nParmi les expressions suivantes, laquelle est aussi une **somme** ?`,
            hint1: 'Pour chaque expression, cherche la dernière opération à effectuer en respectant les priorités : les parenthèses d\'abord, puis les multiplications, puis les additions et soustractions.',
            hint2: cible === 'produit'
              ? 'Une expression est un produit lorsque la dernière opération à effectuer est une multiplication. Une expression qui contient une multiplication n\'est pas forcément un produit.'
              : 'Une expression est une somme lorsque la dernière opération à effectuer est une addition. Une expression qui contient une addition entre parenthèses n\'est pas forcément une somme.',
            solution: `La dernière opération à effectuer dans $${ok}$ est ${cible === 'produit' ? 'une multiplication : c\'est un **produit**' : 'une addition : c\'est une **somme**'}.\nDans les trois autres expressions, la dernière opération est ${cible === 'produit' ? 'une addition ou une soustraction' : 'une multiplication'}.`,
            _v: { k: '4N5.struct', cible }
          }, `$${ok}$`, faux.map(e => `$${e}$`));
        }
      ],
      2: [
        () => {
          const m = this.randInt(2, 9), b = this.randInt(1, 20), x = this.randInt(-8, 15, [0]);
          const op = this.randChoice(['add', 'sub']);
          const res = op === 'add' ? m * x + b : m * x - b;
          return Q({
            title: 'Mettre en équation : « je pense à un nombre »',
            statement: `Je pense à un nombre. Je le multiplie par $${m}$, puis ${op === 'add' ? `j'ajoute $${b}$` : `je soustrais $${b}$`} au résultat. J'obtiens $${res}$.\n**Quel est ce nombre ?**`,
            answer: String(x),
            hint1: `Appelle $x$ le nombre cherché et traduis chaque étape de la phrase : tu obtiens une équation du type $${m}x ${op === 'add' ? '+' : '-'} \\dots = \\dots$.`,
            hint2: `${H2_MEQ} ${H2_EQ}`,
            solution: `**Étape 1 (inconnue).** Soit $x$ le nombre pensé.\n**Étape 2 (équation).** $${m}x ${op === 'add' ? `+ ${b}` : `- ${b}`} = ${res}$.\n**Étape 3 (résolution).** $${m}x = ${res} ${op === 'add' ? `- ${b}` : `+ ${b}`} = ${m * x}$, donc $x = \\frac{${m * x}}{${m}} = ${x}$.\n**Vérification :** $${m} \\times ${x < 0 ? `(${x})` : x} ${op === 'add' ? `+ ${b}` : `- ${b}`} = ${res}$.\n**Conclusion :** le nombre pensé est $${x}$.`,
            _v: { k: '4N5.pense', m, b: op === 'add' ? b : -b, res }
          });
        },
        () => {
          let a, b, c, d; do { a = this.randInt(-6, 6, [0]); b = this.randInt(-9, 9, [0]); c = this.randInt(-6, 6, [0]); d = this.randInt(-9, 9, [0]); } while (a + c === 0 || b + d === 0 || Math.abs(a + c) === 1 || Math.abs(b + d) === 1);
          const expr = `${tx(a, 'x^2')} ${stx(b)} ${stx(c, 'x^2')} ${stx(d)}`;
          return Q({
            title: 'Réduire une expression avec des termes en $x^2$',
            statement: `Réduire l'expression :\n$$B = ${expr}$$\n**Écrire l'expression réduite.**`,
            answerType: 'developpement',
            answer: this.formatPoly([a + c, b + d, 0]).replace(/\s+/g, ''),
            hint1: 'Les termes en $x^2$ et les termes en $x$ ne sont pas de même nature : on ne peut pas les regrouper ensemble. Souligne d\'une couleur les uns, d\'une autre couleur les autres.',
            hint2: `${H2_RED} Attention : $x^2$ et $x$ sont différents, $ax^2 + bx$ ne se réduit pas.`,
            solution: `**Étape 1 (termes en $x^2$).** $${tx(a, 'x^2')} ${stx(c, 'x^2')} = ${tx(a + c, 'x^2')}$.\n**Étape 2 (termes en $x$).** $${tx(b)} ${stx(d)} = ${tx(b + d)}$.\n**Conclusion :** $B = ${tx(a + c, 'x^2')} ${stx(b + d)}$.`,
            _v: { k: '4N5.reduire2', a, b, c, d }
          });
        },
        () => {
          const k = this.randInt(2, 9), a = this.randInt(1, 9), b = this.randInt(2, 9, [k]), c = this.randInt(1, 9);
          const estProduit = this.randChoice([true, false]);
          const E = estProduit
            ? this.randChoice([`${k}(x + ${a})`, `(${k}x + ${a}) \\times ${b}`, `${b}(${k}x + ${c})`])
            : this.randChoice([`${k}x + ${a}`, `${k}(x + ${a}) + ${c}`, `${k}x + ${b}(x + ${c})`]);
          return this._h4_mcq('4N5', t, {
            title: 'Somme ou produit : choisir la bonne justification',
            statement: `On considère l'expression $E = ${E}$.\n**Quelle affirmation est vraie ?**`,
            hint1: 'Imagine que tu calcules $E$ pour une valeur de $x$, en respectant les priorités : quelle opération effectues-tu en dernier ?',
            hint2: 'Ce qui compte n\'est pas la présence d\'un signe dans l\'expression, mais la **dernière** opération à effectuer : les parenthèses, puis les multiplications, puis les additions.',
            solution: `On respecte les priorités : ${estProduit ? 'on calcule d\'abord ce qui est entre parenthèses, puis on multiplie' : 'on effectue d\'abord les parenthèses et les multiplications, puis on ajoute'}.\nLa dernière opération est ${estProduit ? 'une multiplication : $E$ est un **produit**' : 'une addition : $E$ est une **somme**'}.`,
            _v: { k: '4N5.structJust', E }
          }, estProduit ? PROD_OK : SOMME_OK, estProduit
            ? [SOMME_OK, '$E$ est une somme, car elle contient une addition.', NI_SP]
            : [PROD_OK, '$E$ est un produit, car elle contient une multiplication.', NI_SP]);
        },
        () => {
          let a, b, c, d, s; do { a = this.randInt(2, 8); c = this.randInt(1, 8, [a]); s = this.randInt(-5, 7, [0]); b = this.randInt(-9, 9, [0]); d = (a - c) * s + b; } while (d === 0);
          const faux = this.shuffle([s + 1, s - 1, s + 2, s - 2, -s].filter((v, i, l) => v !== s && l.indexOf(v) === i)).slice(0, 3);
          const w = faux[0];
          return this._h4_mcq('4N5', t, {
            title: 'Tester une égalité pour plusieurs valeurs',
            statement: `On considère l'égalité :\n$$${P(a, b)} = ${P(c, d)}$$\n**Pour quelle valeur de $x$ cette égalité est-elle vraie ?**`,
            hint1: 'Remplace $x$ par chaque nombre proposé dans **chaque membre séparément**, calcule les deux résultats et compare-les.',
            hint2: `Par exemple, pour $x = ${w}$ : à gauche $${a} \\times ${PV(w)} ${sgn(b)} = ${a * w + b}$ et à droite $${c === 1 ? '' : `${c} \\times `}${PV(w)} ${sgn(d)} = ${c * w + d}$. Les résultats sont différents : cette valeur ne convient pas.`,
            solution: `**Test de $x = ${s}$.** À gauche : $${a} \\times ${PV(s)} ${sgn(b)} = ${a * s + b}$. À droite : $${c === 1 ? '' : `${c} \\times `}${PV(s)} ${sgn(d)} = ${c * s + d}$.\nLes deux membres sont égaux : l'égalité est vraie pour $x = ${s}$.\nPour les autres valeurs proposées, les deux membres sont différents.`,
            _v: { k: '4N5.testEg', a, b, c, d }
          }, `$${s}$`, faux.map(v => `$${v}$`));
        }
      ],
      3: [
        () => {
          const l = this.randInt(3, 25), e = this.randInt(2, 15), L = l + e, Pm = 2 * (l + L);
          return Q({
            title: 'Problème : périmètre d\'un rectangle',
            statement: `Un rectangle a une longueur qui dépasse sa largeur de $${e}$ cm. Son périmètre est égal à $${Pm}$ cm.\n**Quelle est sa largeur (en cm) ?**`,
            answer: String(l),
            hint1: `Note $x$ la largeur : exprime la longueur en fonction de $x$, puis écris le périmètre en fonction de $x$.`,
            hint2: `Périmètre d'un rectangle : $2 \\times (\\text{longueur} + \\text{largeur})$. ${H2_EQ}`,
            solution: `**Étape 1 (inconnue).** Soit $x$ la largeur en cm ; la longueur est $x + ${e}$.\n**Étape 2 (équation).** $2(x + x + ${e}) = ${Pm}$, soit $4x + ${2 * e} = ${Pm}$.\n**Étape 3 (résolution).** $4x = ${Pm} - ${2 * e} = ${4 * l}$, donc $x = \\frac{${4 * l}}{4} = ${l}$.\n**Vérification :** longueur $${L}$ cm et $2 \\times (${l} + ${L}) = ${Pm}$.\n**Conclusion :** la largeur mesure $${l}$ cm.`,
            _v: { k: '4N5.perim', e, Pm }
          });
        },
        () => {
          const [p1, p2, de1, de2, que1, eMin, eMax] = this.randChoice([['Léa', 'la mère de Léa', 'de Léa', 'de la mère de Léa', 'que Léa', 22, 40], ['Tom', 'le grand-père de Tom', 'de Tom', 'du grand-père de Tom', 'que Tom', 45, 65], ['Inès', 'l\'oncle d\'Inès', 'd\'Inès', 'de l\'oncle d\'Inès', 'qu\'Inès', 18, 40], ['Noé', 'la tante de Noé', 'de Noé', 'de la tante de Noé', 'que Noé', 18, 40]]);
          const y = this.randInt(5, 14), e = this.randInt(eMin, eMax), S = 2 * y + e;
          return Q({
            title: 'Problème : âges',
            statement: `${p2.charAt(0).toUpperCase() + p2.slice(1)} a $${e}$ ans de plus ${que1}. La somme de leurs deux âges est égale à $${S}$ ans.\n**Quel est l'âge ${de1} ?**`,
            answer: String(y),
            hint1: `Note $x$ l'âge ${de1} : exprime l'âge ${de2} en fonction de $x$, puis traduis la somme des âges par une équation.`,
            hint2: H2_MEQ,
            solution: `**Étape 1 (inconnue).** Soit $x$ l'âge ${de1} ; ${p2} a $x + ${e}$ ans.\n**Étape 2 (équation).** $x + x + ${e} = ${S}$, soit $2x + ${e} = ${S}$.\n**Étape 3 (résolution).** $2x = ${S} - ${e} = ${2 * y}$, donc $x = ${y}$.\n**Vérification :** $${y} + ${y + e} = ${S}$.\n**Conclusion :** ${p1} a $${y}$ ans.`,
            _v: { k: '4N5.ages', e, S }
          });
        },
        () => {
          if (this.randChoice([true, false])) {
            const f = this.randInt(2, 7), a = this.randInt(1, 8), b = this.randInt(1, 6), q = f + b, r = f * a;
            return this._h4_mcq('4N5', t, {
              title: 'Identité ou non ?',
              statement: `On considère l'égalité :\n$$${f}(x + ${a}) + ${tx(b)} = ${P(q, r)}$$\n**Quelle affirmation est vraie ?**`,
              hint1: 'Développe le membre de gauche, réduis-le, puis compare le résultat avec le membre de droite.',
              hint2: `Commence par $${f}(x + ${a}) = ${f}x + ${r}$. Une identité est une égalité vraie pour toutes les valeurs de la lettre : on la prouve par le calcul.`,
              solution: `**Étape 1 (développement).** $${f}(x + ${a}) + ${tx(b)} = ${f}x + ${r} + ${tx(b)}$.\n**Étape 2 (réduction).** $${f}x + ${tx(b)} + ${r} = ${P(q, r)}$.\n**Conclusion :** on obtient le membre de droite, quelle que soit la valeur de $x$ : c'est une **identité**.`,
              _v: { k: '4N5.identite', cas: 'id', f, a, b, q, r }
            }, ID_OK, ['Ce n\'est pas une identité : elle est fausse pour $x = 0$.', ID_NC, 'C\'est une égalité vraie seulement pour $x = 1$.']);
          }
          const a = this.randInt(2, 8), c = this.randInt(1, a - 1), s = this.randInt(1, 5), b = this.randInt(1, 9), d = (a - c) * s + b, u = s + this.randInt(1, 3);
          return this._h4_mcq('4N5', t, {
            title: 'Identité ou non ?',
            statement: `L'égalité\n$$${P(a, b)} = ${P(c, d)}$$\nest vraie pour $x = ${s}$.\n**Quelle affirmation est vraie ?**`,
            hint1: 'Une égalité vraie pour une valeur n\'est pas forcément vraie pour les autres : essaie une autre valeur de $x$ en calculant chaque membre séparément.',
            hint2: `Essaie par exemple $x = ${u}$. Une identité est vraie pour **toutes** les valeurs de $x$ : un seul contre-exemple suffit à prouver qu'une égalité n'en est pas une.`,
            solution: `**Test de $x = ${u}$.** À gauche : $${a} \\times ${u} + ${b} = ${a * u + b}$. À droite : $${c === 1 ? '' : `${c} \\times `}${u} + ${d} = ${c * u + d}$.\nLes deux membres sont différents : $x = ${u}$ est un **contre-exemple**.\n**Conclusion :** l'égalité est vraie pour $x = ${s}$, mais ce n'est **pas** une identité.`,
            _v: { k: '4N5.identite', cas: 'non', a, b, c, d, s, u }
          }, `Ce n'est pas une identité : pour $x = ${u}$, le membre de gauche vaut $${a * u + b}$ et le membre de droite vaut $${c * u + d}$.`, [`C'est une identité, car elle est vraie pour $x = ${s}$.`, 'C\'est une identité : elle est vraie pour toutes les valeurs de $x$.', `Ce n'est pas une identité : pour $x = ${s}$, les deux membres sont différents.`]);
        },
        () => {
          const f = this.randInt(3, 7), m = this.randInt(1, Math.min(3, f - 2)), a = this.randInt(1, 9), s = this.randChoice([1, -1]);
          return Q({
            title: 'Écrire le résultat d\'un programme de calcul',
            statement: `Voici un programme de calcul :\n- choisir un nombre $x$ ;\n- ${s > 0 ? `lui ajouter $${a}$` : `lui soustraire $${a}$`} ;\n- multiplier le résultat par $${f}$ ;\n- soustraire ${FOIS_DEPART(m)}.\n**Exprimer le résultat en fonction de $x$, sous forme développée et réduite.**`,
            answerType: 'developpement',
            answer: P(f - m, s * f * a).replace(/\s+/g, ''),
            hint1: 'Traduis chaque étape par une expression en $x$. La multiplication porte sur tout le résultat précédent : il faut des parenthèses.',
            hint2: `Après les trois premières étapes, tu obtiens $${f}(${P(1, s * a)})$ : développe cette expression, puis réduis avec le dernier terme.`,
            solution: `**Étape 1 (traduction).** Le résultat s'écrit $${f}(${P(1, s * a)}) - ${tx(m)}$.\n**Étape 2 (développement).** $${f}x ${sgn(s * f * a)} - ${tx(m)}$.\n**Étape 3 (réduction).** $${f}x - ${tx(m)} = ${tx(f - m)}$, donc le résultat est $${P(f - m, s * f * a)}$.`,
            _v: { k: '4N5.progRed', f, m, a, s }
          });
        }
      ],
      4: [
        () => {
          let F, pA, pB, x; do { pA = this.randInt(2, 8); pB = pA + this.randInt(2, 6); x = this.randInt(4, 30); F = (pB - pA) * x; } while (F > 200);
          const what = this.randChoice([['séances de piscine', 'séance', 'un abonnement annuel', 'abonnement annuel', 'de '], ['entrées au cinéma', 'entrée', 'une carte de fidélité', 'carte de fidélité', 'd\''], ['locations de vélo', 'location', 'une adhésion', 'adhésion', 'de ']]);
          return Q({
            title: 'Défi : comparer deux tarifs',
            statement: `Pour des ${what[0]}, deux tarifs sont proposés :\n- **Tarif A** : ${what[2]} de $${F}$ €, puis $${pA}$ € par ${what[1]} ;\n- **Tarif B** : $${pB}$ € par ${what[1]}, sans ${what[3]}.\n**Pour combien ${what[4]}${what[0]} les deux tarifs coûtent-ils le même prix ?**`,
            answer: String(x),
            hint1: `Note $x$ le nombre ${what[4]}${what[0]} et écris le prix payé avec chaque tarif en fonction de $x$. Il reste à résoudre l'égalité des deux prix.`,
            hint2: `${H2_EQ} Pour une équation avec l'inconnue dans les deux membres, on regroupe les termes en $x$ dans un membre et les nombres dans l'autre.`,
            solution: `**Étape 1 (modélisation).** Tarif A : $${F} + ${pA}x$ ; tarif B : $${pB}x$.\n**Étape 2 (équation).** $${F} + ${pA}x = ${pB}x$.\n**Étape 3 (résolution).** $${F} = ${pB}x - ${pA}x = ${pB - pA}x$, donc $x = \\frac{${F}}{${pB - pA}} = ${x}$.\n**Vérification :** $${F} + ${pA} \\times ${x} = ${F + pA * x}$ et $${pB} \\times ${x} = ${pB * x}$.\n**Conclusion :** les deux tarifs coûtent le même prix pour $${x}$ ${what[0]}.`,
            _v: { k: '4N5.tarifs', F, pA, pB }
          });
        },
        () => {
          const n = this.randInt(-10, 60), k = this.randChoice([3, 4, 5]);
          const S = k * n + k * (k - 1) / 2;
          return Q({
            title: 'Défi : entiers consécutifs',
            statement: `La somme de ${k === 3 ? 'trois' : k === 4 ? 'quatre' : 'cinq'} nombres entiers consécutifs est égale à $${S}$.\n**Quel est le plus petit de ces nombres ?**`,
            answer: String(n),
            hint1: 'Note $n$ le plus petit des nombres : comment s\'écrivent les suivants en fonction de $n$ ? Additionne-les et réduis.',
            hint2: `Deux entiers consécutifs diffèrent de 1 : si le premier est $n$, les suivants sont $n + 1$, $n + 2$… ${H2_EQ}`,
            solution: `**Étape 1 (inconnue).** Soit $n$ le plus petit nombre ; les nombres sont $${Array.from({ length: k }, (_, i) => (i ? `n + ${i}` : 'n')).join(' ; ')}$.\n**Étape 2 (équation).** Leur somme réduite vaut $${k}n + ${k * (k - 1) / 2}$, donc $${k}n + ${k * (k - 1) / 2} = ${S}$.\n**Étape 3 (résolution).** $${k}n = ${S} - ${k * (k - 1) / 2} = ${k * n}$, donc $n = ${n}$.\n**Conclusion :** les nombres sont $${Array.from({ length: k }, (_, i) => n + i).join(' ; ')}$ ; le plus petit est $${n}$.`,
            _v: { k: '4N5.consec', k2: k, S }
          });
        },
        () => {
          const q = this.randInt(2, 6), m = this.randInt(1, 3), f = q + m, a = this.randInt(2, 9), n = f * a;
          return Q({
            title: 'Défi : programmes de calcul équivalents',
            statement: `Voici deux programmes de calcul :\n- **Programme A** : choisir un nombre $x$, lui ajouter $${a}$, multiplier le résultat par $${f}$, puis soustraire ${FOIS_DEPART(m)} ;\n- **Programme B** : choisir un nombre $x$, le multiplier par $${q}$, puis ajouter un nombre $n$.\n**Quelle valeur de $n$ rend les deux programmes équivalents ?**`,
            answer: String(n),
            hint1: 'Traduis le programme A par une expression en $x$, développe-la et réduis-la, puis compare-la au programme B.',
            hint2: `Le programme A donne $${f}(x + ${a}) - ${tx(m)}$. Deux programmes sont équivalents s'ils donnent le même résultat pour toute valeur de $x$.`,
            solution: `**Étape 1 (programme A).** $${f}(x + ${a}) - ${tx(m)} = ${f}x + ${n} - ${tx(m)} = ${P(q, n)}$.\n**Étape 2 (comparaison).** Le programme B donne $${q}x + n$. Les deux programmes donnent le même résultat pour toute valeur de $x$ lorsque $n = ${n}$.\n**Conclusion :** $n = ${n}$.`,
            _v: { k: '4N5.progEq', f, m, a, q }
          });
        },
        () => {
          let f, a, b, c, L0; do { f = this.randInt(3, 7); b = this.randInt(1, f - 2); a = this.randInt(1, 6); c = this.randInt(1, 8); L0 = f * a - c; } while (L0 === 0);
          const juste = this.randChoice([true, false]), q = f - b, faux = f * a + c, r = juste ? L0 : faux;
          const non = (g, d) => `Non : pour $x = 0$, le membre de gauche vaut $${g}$ et le membre de droite vaut $${d}$.`;
          return this._h4_mcq('4N5', t, {
            title: 'Défi : identité ou erreur de signe ?',
            statement: `L'égalité suivante est-elle une identité ?\n$$${f}(x + ${a}) - (${P(b, c)}) = ${P(q, r)}$$`,
            hint1: 'Développe le premier produit, supprime la parenthèse précédée du signe $-$, réduis le membre de gauche, puis compare-le au membre de droite.',
            hint2: `Commence par $${f}(x + ${a}) = ${f}x + ${f * a}$. Attention au signe $-$ devant la seconde parenthèse : il change le signe de tous ses termes.`,
            solution: `**Étape 1 (membre de gauche).** $${f}(x + ${a}) - (${P(b, c)}) = ${f}x + ${f * a} - ${tx(b)} - ${c} = ${P(q, L0)}$.\n**Étape 2 (comparaison).** ${juste ? 'On obtient exactement le membre de droite, quelle que soit la valeur de $x$.\n**Conclusion :** c\'est une **identité**.' : `Le membre de droite est $${P(q, r)}$. Pour $x = 0$, le membre de gauche vaut $${L0}$ et le membre de droite vaut $${r}$.\n**Conclusion :** ce n'est **pas** une identité.`}`,
            _v: { k: '4N5.identiteMoins', f, a, b, c, q, r }
          }, juste ? ID_OUI : non(L0, r), juste
            ? [non(faux, L0), 'Non : elle n\'est vraie que pour $x = 0$.', ID_NC]
            : [ID_OUI, 'Oui : elle est vraie pour $x = 0$.', non(r, L0)]);
        }
      ]
    };
    return T[t];
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N5() {
      if (Math.random() < 0.5) {
        const a = rnd(2, 6), b = rnd(2, 9), c = rnd(a + 1, 12);
        return {
          type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 2,
          lignes: [`$${c}x - ${a}(x - ${b})$`, `$= ${c}x - ${a}x - ${a * b}$`, `$= ${G.formatPoly(c - a, -a * b)}$`],
          pourquoi: `$-${a}$ multiplie aussi $-${b}$, et le produit de deux nombres négatifs est positif : $-${a} \\times (-${b}) = +${a * b}$.`,
          correction: `$${c}x - ${a}x + ${a * b} = ${G.formatPoly(c - a, a * b)}$.`,
          demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: G.formatPoly(c - a, a * b), plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' },
          indice: 'Teste les lignes avec $x = 0$.', indice2: 'Entoure le signe avec le nombre placé devant la parenthèse, puis distribue.'
        };
      }
      const x = rnd(2, 9), c = rnd(2, 4), k = rnd(2, 5), a = c + k, b = rnd(1, 9), d = k * x + b;
      return {
        type: 'relations', sujet: 'résoudre une équation', intro: `${nom()} résout l'équation $${a}x + ${b} = ${c}x + ${d}$.`, fausse: 2, v: { x },
        lignes: [`$${a}x + ${b} = ${c}x + ${d}$`, `$${a + c}x + ${b} = ${d}$`, `$${a + c}x = ${d - b}$`, `$x = ${G.formatFraction(d - b, a + c)}$`],
        pourquoi: `Pour faire disparaître $${c}x$ à droite, on **soustrait** $${c}x$ aux deux membres : à gauche, il reste $${k}x$.`,
        correction: `$${G.formatPoly(k, b)} = ${d}$, puis $${G.formatPoly(k, 0)} = ${d - b}$ et $x = ${x}$.`,
        demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
        indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: 'Remplace $x$ par la solution trouvée dans l\'équation de départ.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_4N5(tier) {
      if (tier > 3) return null;
      const k = rnd(2, 9), a = rnd(2, 9), x = rnd(2, 9), S = k * (x + a);
      const body = rect(50, 34, 130, 90, BLUE) + rect(180, 34, 90, 90, RED) + T(115, 26, 'x') + T(225, 26, String(a)) + T(36, 84, String(k));
      if (tier === 3) {
        return exo({
          title: 'Trouver x à partir d\'une aire', skill: 'Mettre en équation à l\'aide d\'une figure',
          statement: `${svg(300, 150, `Rectangle de largeur ${k} partagé en deux rectangles de longueurs x et ${a}. Aire totale ${S}.`, body + T(160, 144, `aire totale : ${S}`, { s: 13 }))}L'aire totale de ce rectangle est $${S}$. Combien vaut $x$ ?`, answer: String(x),
          hint1: 'Écris l\'aire totale en fonction de $x$.', hint2: `La longueur totale est $x + ${a}$, la largeur est $${k}$.`,
          solution: `$${k}(x + ${a}) = ${S}$, donc $x + ${a} = ${S} \\div ${k} = ${S / k}$ et $x = ${S / k} - ${a} = ${x}$.\n\nOn peut aussi développer : $${k}x + ${k * a} = ${S}$.`
        });
      }
      return exo({
        title: 'Développer avec un rectangle partagé', skill: 'Développer un produit à l\'aide d\'une aire', answerType: 'developpement', placeholder: 'Par exemple 3x + 12',
        statement: `${svg(300, 140, `Rectangle de largeur ${k} partagé en deux rectangles de longueurs x et ${a}.`, body)}Ce rectangle a pour aire $${k}(x + ${a})$. Écrire cette aire sous forme développée.`, answer: `${k}x + ${k * a}`,
        hint1: 'Calcule l\'aire de chacun des deux petits rectangles.', hint2: `Le premier a pour côtés $${k}$ et $x$. Et le second ?`,
        solution: `Aire du premier rectangle : $${k} \\times x = ${k}x$. Aire du second : $${k} \\times ${a} = ${k * a}$.\n\nDonc $${k}(x + ${a}) = ${k}x + ${k * a}$ : $${k}$ multiplie les **deux** termes.`
      });
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_4N5(tier) {
      if (tier > 3) return null;
      const divise = tier === 1 || Math.random() < 0.5, k = rnd(2, 9), a = rnd(2, 9), x = rnd(2, 9) * (tier === 3 ? pick([1, -1]) : 1), S = x + a;
      if (divise) {
        if (S === 0) return this.methode_4N5(tier);
        return comparer({
          sujet: `On résout l'équation $${k}(x + ${a}) = ${k * S}$.`,
          lea: `Elle développe : $${k}x + ${k * a} = ${k * S}$, puis $${k}x = ${k * x}$, et enfin $x = ${x}$.`,
          tom: `Il divise d'abord les deux membres par $${k}$ : $x + ${a} = \\square$, puis il trouve $x = ${x}$.`,
          answer: String(S), indice1: 'Diviser les deux membres d\'une équation par un même nombre non nul ne change pas ses solutions.', indice2: `Calcule $${k * S} \\div ${k}$.`,
          solution: `$${k * S} \\div ${k} = ${S}$, donc $x + ${a} = ${S}$. On retire $${a}$ aux deux membres : la solution est $${x}$.`,
          choix: `Le second membre $${k * S}$ est un multiple de $${k}$ : diviser d'abord est plus court. Si la division ne tombait pas juste, développer éviterait des fractions.`
        });
      }
      const m = rnd(2, 6), n = m + rnd(1, 5), b = rnd(1, 9), c = (n - m) * x + b;
      if (c === 0) return this.methode_4N5(tier);
      return comparer({
        sujet: `On résout l'équation $${n}x + ${b} = ${m}x ${sg(c)}$.`,
        lea: `Elle retire $${m}x$ aux deux membres : $${n - m === 1 ? '' : n - m}x + ${b} = ${c}$, puis elle trouve $x = ${x}$.`,
        tom: `Il retire $${n}x$ aux deux membres : $${b} = \\square x ${sg(c)}$, puis il trouve lui aussi $x = ${x}$.`,
        answer: String(m - n), indice1: `Que reste-t-il de $${m}x$ quand on retire $${n}x$ ?`, indice2: `Calcule $${m} - ${n}$.`,
        solution: `$${m}x - ${n}x = ${m - n === -1 ? '-' : m - n}x$ : le nombre caché est $${m - n}$.`,
        choix: 'Les deux marchent. Léa retire le plus petit des deux termes en $x$ : elle garde un coefficient positif, ce qui évite des erreurs de signe.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N5"] = "004ebf";
