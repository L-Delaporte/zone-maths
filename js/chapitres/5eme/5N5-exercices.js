// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N5(tier = 1, mastery = 0) {
    return this._h5_run('5N5', tier, mastery);
  },
_h5_old5N5(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['add_terms', 'sub_terms', 'single_x', 'three_terms', 'mult_terms']);
      if (subType === 'add_terms') {
        const a = this.randInt(2, 8);
        const b = this.randInt(2, 8);
        const sum = a + b;
        return {
          chapterId: '5N5',
          tier: 1,
          title: "Réduction d'une somme de termes en x",
          statement: `Réduire l'expression littérale suivante :\n$$A = ${a}x + ${b}x$$`,
          type: "exact",
          answerType: 'developpement',
          answer: `${sum}x`,
          hint1: `Factorise par $x$ : $(${a} + ${b})x$.`,
          solution: `$$A = (${a} + ${b})x = ${sum}x$$`
        };
      } else if (subType === 'sub_terms') {
        const b = this.randInt(2, 5);
        const a = b + this.randInt(1, 6);
        const diff = a - b;
        const ans = diff === 1 ? 'x' : `${diff}x`;
        return {
          chapterId: '5N5',
          tier: 1,
          title: "Réduction d'une différence de termes en x",
          statement: `Réduire l'expression littérale suivante :\n$$B = ${a}x - ${b}x$$`,
          type: "exact",
          answerType: 'developpement',
          answer: ans,
          hint1: `Soustrais les coefficients : $(${a} - ${b})x$.`,
          solution: `$$B = (${a} - ${b})x = ${ans}$$`
        };
      } else if (subType === 'single_x') {
        const a = this.randInt(2, 7);
        const isAdd = Math.random() > 0.5;
        if (isAdd) {
          return {
            chapterId: '5N5',
            tier: 1,
            title: "Réduction avec le terme x seul",
            statement: `Réduire l'expression littérale suivante :\n$$C = x + ${a}x$$`,
            type: "exact",
          answerType: 'developpement',
            answer: `${1 + a}x`,
            hint1: `Rappelle-toi que $x = 1 \\times x$. Donc $x + ${a}x = (1 + ${a})x$.`,
            solution: `$$C = x + ${a}x = (1 + ${a})x = ${1 + a}x$$`
          };
        } else {
          return {
            chapterId: '5N5',
            tier: 1,
            title: "Réduction avec le terme x seul",
            statement: `Réduire l'expression littérale suivante :\n$$C = ${a}x - x$$`,
            type: "exact",
          answerType: 'developpement',
            answer: a === 2 ? 'x' : `${a - 1}x`,
            hint1: `Rappelle-toi que $x = 1 \\times x$. Donc $${a}x - x = (${a} - 1)x$.`,
            solution: `$$C = ${a}x - x = (${a} - 1)x = ${a === 2 ? '' : a - 1}x$$`
          };
        }
      } else if (subType === 'three_terms') {
        const a = this.randInt(2, 5);
        const b = this.randInt(2, 4);
        const c = this.randInt(1, 4);
        const sum = a + b + c;
        return {
          chapterId: '5N5',
          tier: 1,
          title: "Réduction de trois termes en x",
          statement: `Réduire l'expression littérale suivante :\n$$D = ${a}x + ${b}x + ${c}x$$`,
          type: "exact",
          answerType: 'developpement',
          answer: `${sum}x`,
          hint1: `Additionne les trois coefficients ensemble : $(${a} + ${b} + ${c})x$.`,
          solution: `$$D = (${a} + ${b} + ${c})x = ${sum}x$$`
        };
      } else {
        const a = this.randInt(2, 6);
        const b = this.randInt(2, 7);
        const prod = a * b;
        return {
          chapterId: '5N5',
          tier: 1,
          title: "Multiplication d'un entier par un monôme",
          statement: `Simplifier l'expression littérale suivante :\n$$E = ${a} \\times (${b}x)$$`,
          type: "exact",
          answerType: 'developpement',
          answer: `${prod}x`,
          hint1: `Multiplie les deux nombres ensemble : $(${a} \\times ${b}) \\times x$.`,
          solution: `$$E = (${a} \\times ${b})x = ${prod}x$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['ax_plus_b', 'ax_minus_b', 'b_minus_ax', 'factor_par', 'square_plus']);
      if (subType === 'ax_plus_b') {
        const a = this.randInt(2, 6);
        const b = this.randInt(1, 9);
        const x = this.randInt(2, 6);
        const ans = a * x + b;
        return {
          chapterId: '5N5',
          tier: 2,
          title: "Valeur d'une expression littérale (ax + b)",
          statement: `Calculer la valeur numérique de $B = ${a}x + ${b}$ pour $x = ${x}$ :`,
          type: "exact",
          answer: String(ans),
          hint1: `Remplace $x$ par ${x} : calcule $${a} \\times ${x} + ${b}$.`,
          solution: `$$B = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${ans}$$`
        };
      } else if (subType === 'ax_minus_b') {
        const a = this.randInt(3, 7);
        const x = this.randInt(3, 6);
        const b = this.randInt(1, a * x - 1);
        const ans = a * x - b;
        return {
          chapterId: '5N5',
          tier: 2,
          title: "Valeur d'une expression littérale (ax - b)",
          statement: `Calculer la valeur numérique de $C = ${a}x - ${b}$ pour $x = ${x}$ :`,
          type: "exact",
          answer: String(ans),
          hint1: `Remplace $x$ par ${x} : effectue d'abord la multiplication $${a} \\times ${x}$, puis soustrais ${b}.`,
          solution: `$$C = ${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${ans}$$`
        };
      } else if (subType === 'b_minus_ax') {
        const a = this.randInt(2, 5);
        const x = this.randInt(2, 5);
        const b = a * x + this.randInt(2, 10);
        const ans = b - a * x;
        return {
          chapterId: '5N5',
          tier: 2,
          title: "Valeur d'une expression littérale (b - ax)",
          statement: `Calculer la valeur numérique de $D = ${b} - ${a}x$ pour $x = ${x}$ :`,
          type: "exact",
          answer: String(ans),
          hint1: `Attention aux priorités : calcule d'abord le produit $${a} \\times ${x}$, puis soustrais-le à $${b}$.`,
          solution: `$$D = ${b} - (${a} \\times ${x}) = ${b} - ${a * x} = ${ans}$$`
        };
      } else if (subType === 'factor_par') {
        const a = this.randInt(2, 5);
        const b = this.randInt(1, 6);
        const x = this.randInt(2, 6);
        const ans = a * (x + b);
        return {
          chapterId: '5N5',
          tier: 2,
          title: "Valeur d'une expression avec parenthèses",
          statement: `Calculer la valeur numérique de $E = ${a}(x + ${b})$ pour $x = ${x}$ :`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord l'opération entre parenthèses : $(${x} + ${b})$, puis multiplie par $${a}$.`,
          solution: `$$E = ${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${ans}$$`
        };
      } else {
        const a = this.randInt(1, 9);
        const x = this.randInt(2, 6);
        const ans = x * x + a;
        return {
          chapterId: '5N5',
          tier: 2,
          title: "Valeur d'une expression avec carré",
          statement: `Calculer la valeur numérique de $F = x^2 + ${a}$ pour $x = ${x}$ :`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord le carré $${x}^2 = ${x} \\times ${x}$, puis ajoute $${a}$.`,
          solution: `$$F = ${x}^2 + ${a} = ${x * x} + ${a} = ${ans}$$`
        };
      }
    } else if (t === 3) {
      const isSolution = Math.random() < 0.5;
      const subType = this.randChoice(['add', 'sub', 'parentheses', 'both_sides']);
      if (subType === 'add') {
        const a = this.randInt(2, 6);
        const x = this.randInt(2, 7);
        const b = this.randInt(1, 9);
        const leftVal = a * x + b;
        const c = isSolution ? leftVal : leftVal + this.randChoice([-4, -3, -2, 2, 3, 4]);
        let correctOption = '';
        let options = [];
        let solution = '';
        if (isSolution) {
          correctOption = `Oui, car $${a} \\times ${x} + ${b} = ${c}$`;
          options = [
            correctOption,
            `Non, car le membre de gauche vaut $${c + 2}$`,
            `Non, car $${a}${x} + ${b} = ${10 * a + x + b} \\neq ${c}$`,
            `On ne peut pas savoir sans chercher toutes les solutions`
          ];
          solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme les deux membres sont égaux ($${leftVal} = ${c}$), le nombre **${x} est bien solution** de l'égalité.`;
        } else {
          correctOption = `Non, car pour $x = ${x}$, $${a} \\times ${x} + ${b} = ${leftVal} \\neq ${c}$`;
          options = [
            correctOption,
            `Oui, car $${a} \\times ${x} + ${b} = ${c}$`,
            `Non, car $${a}${x} + ${b} = ${10 * a + x + b} \\neq ${c}$`,
            `On ne peut pas savoir sans chercher toutes les solutions`
          ];
          solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme $${leftVal} \\neq ${c}$, l'égalité n'est pas vérifiée : le nombre **${x} n'est pas solution** de l'égalité.`;
        }
        return {
          chapterId: '5N5',
          tier: 3,
          title: "Tester si un nombre est solution (5ème)",
          statement: `On considère l'égalité : $${a}x + ${b} = ${c}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
          type: "mcq",
          options,
          answer: correctOption,
          correctIndex: 0,
          hint1: `Remplace $x$ par ${x} dans le membre de gauche ($${a} \\times ${x} + ${b}$) et compare le résultat avec ${c}.`,
          solution
        };
      } else if (subType === 'sub') {
        const a = this.randInt(3, 7);
        const x = this.randInt(3, 8);
        const b = this.randInt(1, 8);
        const leftVal = a * x - b;
        const c = isSolution ? leftVal : leftVal + this.randChoice(leftVal > 4 ? [-4, -2, 2, 4] : [2, 4]);
        let correctOption = '';
        let options = [];
        let solution = '';
        if (isSolution) {
          correctOption = `Oui, car $${a} \\times ${x} - ${b} = ${c}$`;
          options = [
            correctOption,
            `Non, car $${a} \\times ${x} - ${b} = ${c + 3}$`,
            `Non, car le membre de gauche vaut $${a * x + b}$`,
            `On ne peut pas savoir sans chercher toutes les solutions`
          ];
          solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme les deux membres sont égaux ($${leftVal} = ${c}$), le nombre **${x} est bien solution** de l'égalité.`;
        } else {
          correctOption = `Non, car pour $x = ${x}$, $${a} \\times ${x} - ${b} = ${leftVal} \\neq ${c}$`;
          options = [
            correctOption,
            `Oui, car $${a} \\times ${x} - ${b} = ${c}$`,
            `Non, car $${a}${x} - ${b} = ${10 * a + x - b} \\neq ${c}$`,
            `On ne peut pas savoir sans chercher toutes les solutions`
          ];
          solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme $${leftVal} \\neq ${c}$, l'égalité n'est pas vérifiée : le nombre **${x} n'est pas solution** de l'égalité.`;
        }
        return {
          chapterId: '5N5',
          tier: 3,
          title: "Tester si un nombre est solution (5ème)",
          statement: `On considère l'égalité : $${a}x - ${b} = ${c}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
          type: "mcq",
          options,
          answer: correctOption,
          correctIndex: 0,
          hint1: `Remplace $x$ par ${x} dans le membre de gauche : calcule $${a} \\times ${x} - ${b}$ et compare avec ${c}.`,
          solution
        };
      } else if (subType === 'parentheses') {
        const a = this.randInt(2, 5);
        const x = this.randInt(2, 6);
        const b = this.randInt(1, 5);
        const leftVal = a * (x + b);
        const c = isSolution ? leftVal : leftVal + this.randChoice([-3, -2, 2, 3]);
        let correctOption = '';
        let options = [];
        let solution = '';
        if (isSolution) {
          correctOption = `Oui, car $${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${c}$`;
          options = [
            correctOption,
            `Non, car $${a} \\times ${x} + ${b} = ${a * x + b} \\neq ${c}$`,
            `Non, car $${a} + ${x} + ${b} = ${a + x + b} \\neq ${c}$`,
            `On ne peut pas savoir sans développer`
          ];
          solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a}(${x} + ${b}) = ${a} \\times ${x + b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme les deux membres sont égaux ($${leftVal} = ${c}$), le nombre **${x} est bien solution**.`;
        } else {
          correctOption = `Non, car pour $x = ${x}$, $${a} \\times (${x} + ${b}) = ${leftVal} \\neq ${c}$`;
          options = [
            correctOption,
            `Oui, car $${a} \\times (${x} + ${b}) = ${c}$`,
            a * x + b === c ? `Oui, car $${a} \\times ${x} + ${b} = ${c}$` : `Non, car $${a} \\times ${x} + ${b} = ${a * x + b} \\neq ${c}$`,
            `On ne peut pas savoir sans développer`
          ];
          solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a}(${x} + ${b}) = ${a} \\times ${x + b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme $${leftVal} \\neq ${c}$, l'égalité n'est pas vérifiée : le nombre **${x} n'est pas solution**.`;
        }
        return {
          chapterId: '5N5',
          tier: 3,
          title: "Tester une égalité avec parenthèses (5ème)",
          statement: `On considère l'égalité : $${a}(x + ${b}) = ${c}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
          type: "mcq",
          options,
          answer: correctOption,
          correctIndex: 0,
          hint1: `Remplace $x$ par ${x} dans le membre de gauche : calcule $${a} \\times (${x} + ${b})$ et compare le résultat avec ${c}.`,
          solution
        };
      } else {
        const a = this.randInt(3, 6);
        const cCoeff = this.randInt(1, a - 1);
        const x = this.randInt(2, 6);
        const b = this.randInt(1, 8);
        const leftVal = a * x + b;
        const d = isSolution ? (leftVal - cCoeff * x) : Math.max(1, leftVal - cCoeff * x + this.randChoice([-3, -2, 2, 3]));
        const rightVal = cCoeff * x + d;
        let correctOption = '';
        let options = [];
        let solution = '';
        if (isSolution) {
          correctOption = `Oui, car les deux membres valent $${leftVal}$`;
          options = [
            correctOption,
            `Non, car le membre de gauche vaut $${a + x + b}$`,
            `Non, car il y a des $x$ des deux côtés`,
            `On ne peut pas savoir sans chercher toutes les solutions`
          ];
          solution = `• Membre de gauche pour $x = ${x}$ :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Membre de droite pour $x = ${x}$ :\n$$${cCoeff} \\times ${x} + ${d} = ${cCoeff * x} + ${d} = ${rightVal}$$\n• Comme $${leftVal} = ${rightVal}$, l'égalité est vérifiée : **${x} est solution**.`;
        } else {
          correctOption = `Non, car le membre de gauche vaut $${leftVal}$ et celui de droite vaut $${rightVal}$`;
          options = [
            correctOption,
            `Oui, car en remplaçant $x$ par $${x}$ on trouve le même résultat`,
            `Non, car il y a des $x$ des deux côtés`,
            `On ne peut pas savoir sans chercher toutes les solutions`
          ];
          solution = `• Membre de gauche pour $x = ${x}$ :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Membre de droite pour $x = ${x}$ :\n$$${cCoeff} \\times ${x} + ${d} = ${cCoeff * x} + ${d} = ${rightVal}$$\n• Comme $${leftVal} \\neq ${rightVal}$, l'égalité n'est pas vérifiée : **${x} n'est pas solution**.`;
        }
        return {
          chapterId: '5N5',
          tier: 3,
          title: "Tester une égalité (5ème)",
          statement: `On considère l'égalité : $${a}x + ${b} = ${cCoeff}x + ${d}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
          type: "mcq",
          options,
          answer: correctOption,
          correctIndex: 0,
          hint1: `Calcule séparément le membre de gauche ($${a} \\times ${x} + ${b}$) et le membre de droite ($${cCoeff} \\times ${x} + ${d}$) pour $x = ${x}$.`,
          solution
        };
      }
    } else {
      const subType = this.randChoice(['ax_eq_b', 'ax_plus_b_eq_c', 'x_div_a_eq_b']);
      if (subType === 'ax_eq_b') {
        const a = this.randInt(3, 8);
        const x = this.randInt(2, 9);
        const b = a * x;
        return {
          chapterId: '5N5',
          tier: 4,
          title: "Défi : trouver x dans ax = b",
          statement: `Trouver la valeur de $x$ :\n$$${a}x = ${b}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Quel nombre, multiplié par $${a}$, donne $${b}$ ? Utilise l'opération inverse de la multiplication.`,
          solution: `$$x = ${b} \\div ${a} = ${x}$$`
        };
      } else if (subType === 'ax_plus_b_eq_c') {
        const a = this.randInt(2, 6);
        const x = this.randInt(2, 8);
        const b = this.randInt(1, 9);
        const c = a * x + b;
        return {
          chapterId: '5N5',
          tier: 4,
          title: "Pour aller plus loin : Résoudre ax + b = c",
          statement: `**Pour aller plus loin** (notion étudiée en 4e). Trouver la valeur de $x$ :\n$$${a}x + ${b} = ${c}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Isole le terme en $x$ en soustrayant $${b}$ de chaque côté, puis divise par $${a}$.`,
          solution: `$$${a}x = ${c} - ${b} = ${c - b} \\implies x = \\frac{${c - b}}{${a}} = ${x}$$`
        };
      } else {
        const a = this.randInt(2, 6);
        const b = this.randInt(3, 9);
        const x = a * b;
        return {
          chapterId: '5N5',
          tier: 4,
          title: "Défi : trouver x dans x / a = b",
          statement: `Trouver la valeur de $x$ :\n$$\\frac{x}{${a}} = ${b}$$`,
          type: "exact",
          answer: String(x),
          hint1: `Quel nombre, divisé par $${a}$, donne $${b}$ ? Utilise l'opération inverse de la division.`,
          solution: `$$x = ${b} \\times ${a} = ${x}$$`
        };
      }
    }
  },
_h5_cfg5N5() {
    const RED = "**Réduire** une somme de termes en $x$ : on additionne (ou soustrait) les coefficients, $ax + bx = (a + b)x$. Rappel : $x = 1 \\times x$.";
    const SUB = "**Substituer** : on remplace la lettre par sa valeur (en rétablissant le signe × sous-entendu, $3x = 3 \\times x$), puis on calcule en respectant les priorités.";
    const TEST = "**Tester une égalité** : on calcule séparément les deux membres pour la valeur donnée ; l'égalité est vraie seulement si on obtient le même nombre.";
    const EQ = "**Trouver une inconnue** : on utilise l'opération inverse. Si $x + b = c$, alors $x = c - b$ ; si $a \\times x = c$, alors $x = c \\div a$ ; puis on vérifie en remplaçant.";
    const EQ2 = "**Pour aller plus loin** : on peut ajouter (ou soustraire) un même nombre aux deux membres d'une égalité, et les multiplier (ou diviser) par un même nombre non nul.";
    return {
      old: [2, 3, 2, 1],
      h1: [
        [/x seul/, "Le terme $x$ seul a pour coefficient 1 : additionne les coefficients."],
        [/trois termes/, "Additionne les trois coefficients, puis écris le résultat devant $x$."],
        [/Multiplication d'un entier/, "Multiplie les deux nombres entre eux et garde la lettre $x$."],
        [/somme de termes/, "Additionne les deux coefficients et garde la lettre $x$."],
        [/différence de termes/, "Soustrais les deux coefficients et garde la lettre $x$."],
        [/\(b - ax\)/, "Remplace $x$ par sa valeur ; calcule d'abord le produit, puis la soustraction."],
        [/avec carré/, "Remplace $x$ par sa valeur ; le carré se calcule avant l'addition."],
        [/avec parenthèses/, "Remplace $x$ par sa valeur ; commence par la parenthèse, puis multiplie."],
        [/\(ax \+ b\)/, "Remplace $x$ par sa valeur : calcule le produit, puis ajoute le nombre."],
        [/\(ax - b\)/, "Remplace $x$ par sa valeur : calcule le produit, puis soustrais le nombre."],
        [/égalité avec parenthèses/, "Remplace $x$ par le nombre proposé dans le membre de gauche, calcule-le (parenthèse d'abord) et compare au membre de droite."],
        [/si un nombre est solution/, "Remplace $x$ par le nombre proposé dans le membre de gauche, calcule-le et compare avec le membre de droite."],
        [/Tester une égalité/, "Calcule séparément le membre de gauche et le membre de droite pour la valeur proposée, puis compare-les."],
        [/ax = b/, "Quel nombre multiplié par le coefficient donne le second membre ? Utilise l'opération inverse : la division."],
        [/x \/ a = b/, "Quel nombre divisé par le diviseur donne le second membre ? Utilise l'opération inverse : la multiplication."],
        [/ax \+ b = c/, "Commence par isoler le terme en $x$ (enlève le nombre ajouté), puis divise par le coefficient."]
      ],
      h2: [
        [/Réduction/, RED],
        [/Valeur d'une expression/, SUB],
        [/Tester/, TEST],
        [/ax \+ b = c/, EQ2],
        [/Résoudre/, EQ]
      ],
      h2def: [RED, SUB, TEST, EQ],
      f: {
        1: ['subst1', 'convention', 'trou_simple', 'formule_carre', 'somme_ou_produit'],
        2: ['formule_contexte', 'tester_liste', 'subst_deux', 'factoriser_simple', 'somme_ou_produit'],
        3: ['resoudre_ax', 'resoudre_ax', 'subst_carre', 'tester_liste', 'factoriser_aire', 'factoriser_complet', 'contre_exemple', 'conjecture'],
        4: ['eq_contexte', 'demontrer_multiple', 'demontrer_programme', 'formule_inverse', 'contre_exemple', 'plus_loin']
      }
    };
  },
_h5_gen5N5(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const SUB = "**Substituer** : on remplace la lettre par sa valeur (en rétablissant le signe × sous-entendu, $3x = 3 \\times x$), puis on calcule en respectant les priorités.";
    const EQ = "**Trouver une inconnue** : on utilise l'opération inverse. Si $x + b = c$, alors $x = c - b$ ; si $a \\times x = c$, alors $x = c \\div a$ ; puis on vérifie en remplaçant.";
    const EQ2 = "**Pour aller plus loin** : on peut ajouter (ou soustraire) un même nombre aux deux membres d'une égalité, et les multiplier (ou diviser) par un même nombre non nul.";
    const APL = '**Pour aller plus loin** (notion étudiée en 4e).';
    const FAC = "**Factoriser** : on utilise $ka + kb = k(a + b)$ et $ka - kb = k(a - b)$ de droite à gauche, en repérant un facteur commun à tous les termes.";
    if (fam === 'plus_loin') fam = this.randChoice(['pense_nombre', 'ax_b_cx_d', 'plus_loin_axb']);
    if (fam === 'somme_ou_produit') {
      const a = R(2, 9), b = R(2, 9), c = R(2, 9);
      const S = 'Une somme', D = 'Une différence', P = 'Un produit';
      const simple = [
        [`${a}x + ${b}`, S, `on multiplie $x$ par $${a}$, puis on ajoute $${b}$`, 'une addition', `termes $${a}x$ et $${b}$`],
        [`${b} + ${a}x`, S, `on multiplie $x$ par $${a}$, puis on ajoute $${b}$`, 'une addition', `termes $${b}$ et $${a}x$`],
        [`${a}x - ${b}`, D, `on multiplie $x$ par $${a}$, puis on soustrait $${b}$`, 'une soustraction', `termes $${a}x$ et $${b}$`],
        [`${a}(x + ${b})`, P, `on ajoute $${b}$ à $x$, puis on multiplie par $${a}$`, 'une multiplication', `facteurs $${a}$ et $x + ${b}$`],
        [`${a}(x - ${b})`, P, `on soustrait $${b}$ à $x$, puis on multiplie par $${a}$`, 'une multiplication', `facteurs $${a}$ et $x - ${b}$`],
        [`${a}x^2`, P, `on élève $x$ au carré, puis on multiplie par $${a}$`, 'une multiplication', `facteurs $${a}$ et $x^2$`]
      ];
      const plus = [
        [`x(x + ${b})`, P, `on ajoute $${b}$ à $x$, puis on multiplie le résultat par $x$`, 'une multiplication', `facteurs $x$ et $x + ${b}$`],
        [`x^2 + ${b}`, S, `on élève $x$ au carré, puis on ajoute $${b}$`, 'une addition', `termes $x^2$ et $${b}$`],
        [`${a}(x + ${b}) + ${c}`, S, `on ajoute $${b}$ à $x$, on multiplie par $${a}$, puis on ajoute $${c}$`, 'une addition', `termes $${a}(x + ${b})$ et $${c}$`],
        [`${a}(x + ${b}) - ${c}`, D, `on ajoute $${b}$ à $x$, on multiplie par $${a}$, puis on soustrait $${c}$`, 'une soustraction', `termes $${a}(x + ${b})$ et $${c}$`],
        [`(x + ${a})(x + ${b})`, P, 'on calcule chaque parenthèse, puis on multiplie les deux résultats', 'une multiplication', `facteurs $x + ${a}$ et $x + ${b}$`],
        [`${c} + ${a}(x - ${b})`, S, `on soustrait $${b}$ à $x$, on multiplie par $${a}$, puis on ajoute le résultat à $${c}$`, 'une addition', `termes $${c}$ et $${a}(x - ${b})$`],
        [`${c} - ${a}x`, D, `on multiplie $x$ par $${a}$, puis on soustrait le résultat de $${c}$`, 'une soustraction', `termes $${c}$ et $${a}x$`],
        [`${a}xy`, P, `on multiplie $${a}$ par $x$, puis le résultat par $y$`, 'une multiplication', `facteurs $${a}$, $x$ et $y$`]
      ];
      const [e, nat, ordre, op, noms] = this.randChoice(t === 1 ? simple : [...simple, ...plus, ...plus]);
      return this._h5_mcq({
        title: 'Somme, différence ou produit ?',
        statement: `Quelle est la nature de l'expression $A = ${e}$ ?`,
        hint1: "Choisis une valeur pour la lettre et suis les calculs dans l'ordre des priorités : quelle opération fais-tu en dernier ?",
        hint2: "**Nature d'une expression** : on la nomme d'après la **dernière opération** effectuée (addition, soustraction ou multiplication), en respectant les priorités.",
        solution: `**Étape 1** : on suit le calcul : ${ordre}.\n**Étape 2** : la dernière opération effectuée est ${op}.\n**Conclusion** : $A$ est ${nat.toLowerCase()}, de ${noms}.`,
        _v: { k: '5N5.nature', e }
      }, nat, [S, D, P, 'Un quotient'].filter(o => o !== nat));
    }
    if (fam === 'factoriser_simple') {
      const k = R(2, 9), b = this.randChoice([1, 1, R(2, 9), R(2, 9), R(2, 9)]), s = this.randChoice(['+', '-']);
      const E = `${k}x ${s} ${k * b}`, F = `${k}(x ${s} ${b})`;
      return this._h5_q({
        title: 'Factoriser une expression',
        statement: `Factoriser complètement l'expression :\n$$${E}$$\n**Écrire la forme factorisée.**`,
        answer: `${k}(x${s}${b})`,
        answerType: 'factorisation',
        hint1: "Cherche le plus grand nombre qui divise à la fois le coefficient de $x$ et l'autre nombre : c'est le facteur commun.",
        hint2: `${FAC} Écris $${k}x$ comme un produit, puis fais de même pour l'autre terme avec le même facteur.${b === 1 ? ' Un terme égal au facteur commun se multiplie par $1$.' : ''}`,
        solution: `**Étape 1** : $${k}x = ${k} \\times x$ et $${k * b} = ${k} \\times ${b}$.\n**Étape 2** : $${E} = ${k} \\times x ${s} ${k} \\times ${b} = ${F}$.\n**Vérification** : en développant $${F}$, on retrouve $${E}$.`,
        _v: { k: '5N5.fact', a: k, b: s === '+' ? k * b : -k * b }
      });
    }
    if (fam === 'factoriser_aire') {
      let k, a, b;
      do { k = R(2, 9); a = R(1, 4); b = R(2, 12); } while (this.gcd(a, b) !== 1);
      const lx = a === 1 ? 'x' : `${a}x`, moins = R(0, 2) === 0, s = moins ? '-' : '+';
      const E = `${k * a}x ${s} ${k * b}`, F = `${k}(${lx} ${s} ${b})`;
      const st = 'stroke="var(--text-main, #334155)" stroke-width="2"';
      const tx = (x, y, lab) => this._h5_tx(x, y, lab, { size: 14 });
      const fig = moins
        ? this._h5_svg(300, 150, `<rect x="40" y="24" width="240" height="90" fill="rgba(59,130,246,0.10)" ${st}/><rect x="190" y="24" width="90" height="90" fill="rgba(220,38,38,0.12)" ${st} stroke-dasharray="6 4"/>${tx(22, 74, String(k))}${tx(160, 16, lx)}${tx(235, 136, String(b))}${this._h5_tx(235, 74, 'retiré', { size: 12 })}`)
        : this._h5_svg(300, 150, `<rect x="40" y="24" width="150" height="90" fill="rgba(59,130,246,0.10)" ${st}/><rect x="190" y="24" width="90" height="90" fill="rgba(234,179,8,0.15)" ${st}/>${tx(22, 74, String(k))}${tx(115, 136, lx)}${tx(235, 136, String(b))}`);
      return this._h5_q({
        title: moins ? 'Factoriser avec une aire (rectangle découpé)' : 'Factoriser avec une aire (rectangles accolés)',
        statement: moins
          ? `On retire d'un rectangle de largeur $${k}$ cm et de longueur $${lx}$ cm une bande de même largeur et de longueur $${b}$ cm (on suppose que $${lx}$ est plus grand que $${b}$).\n${fig}\nL'aire restante, en cm², est $A = ${E}$.\n**Écrire $A$ sous forme factorisée (factorisation complète).**`
          : `Deux rectangles de même largeur $${k}$ cm sont accolés. Leurs longueurs sont $${lx}$ cm et $${b}$ cm, où $x$ désigne un nombre positif.\n${fig}\nL'aire totale, en cm², est $A = ${E}$.\n**Écrire $A$ sous forme factorisée (factorisation complète).**`,
        answer: `${k}(${lx}${s}${b})`,
        answerType: 'factorisation',
        hint1: moins ? 'La partie restante est un rectangle : exprime sa largeur et sa longueur.' : 'Les deux rectangles accolés forment un grand rectangle : exprime sa largeur et sa longueur.',
        hint2: moins
          ? `**Aire et factorisation** : si on retire d'un rectangle de largeur $k$ et de longueur $a$ une bande de largeur $k$ et de longueur $b$, il reste $ka - kb = k(a - b)$. Ici, la largeur commune est $${k}$.`
          : `**Aire et factorisation** : deux rectangles de même largeur $k$, de longueurs $a$ et $b$, ont pour aire totale $ka + kb = k(a + b)$. Ici, la largeur commune est $${k}$.`,
        solution: `**Étape 1** : ${moins ? `il reste un rectangle de largeur $${k}$ et de longueur $${lx} - ${b}$` : `les rectangles accolés forment un grand rectangle de largeur $${k}$ et de longueur $${lx} + ${b}$`}.\n**Étape 2** : son aire est donc $${F}$, d'où $A = ${E} = ${F}$.\n**Vérification** : en développant $${F}$, on retrouve $${E}$.`,
        _v: { k: '5N5.fact', a: k * a, b: (moins ? -1 : 1) * k * b }
      });
    }
    if (fam === 'factoriser_complet') {
      let k, a, b;
      do { k = R(2, 9); a = R(2, 7); b = R(1, 9); } while (this.gcd(a, b) !== 1);
      const s = this.randChoice(['+', '+', '-']);
      const E = `${k * a}x ${s} ${k * b}`, F = `${k}(${a}x ${s} ${b})`;
      const dv = [];
      for (let d = 1; d <= k; d++) if (k % d === 0) dv.push(d);
      const divs = `${dv.slice(0, -1).map(d => `$${d}$`).join(', ')} et $${k}$`;
      return this._h5_q({
        title: 'Factoriser complètement',
        statement: `Factoriser complètement l'expression :\n$$${E}$$\n**Écrire la forme factorisée.**`,
        answer: `${k}(${a}x${s}${b})`,
        answerType: 'factorisation',
        hint1: "Cherche le **plus grand** nombre qui divise à la fois le coefficient de $x$ et l'autre nombre.",
        hint2: `${FAC} Ici, les diviseurs communs à $${k * a}$ et $${k * b}$ sont ${divs}. Dans la parenthèse, les nombres restants ne doivent plus avoir de diviseur commun autre que $1$.`,
        solution: `**Étape 1** : $${k * a}x = ${k} \\times ${a}x$ et $${k * b} = ${k} \\times ${b}$, et les nombres $${a}$ et $${b}$ n'ont plus de diviseur commun autre que $1$.\n**Étape 2** : $${E} = ${k} \\times ${a}x ${s} ${k} \\times ${b} = ${F}$.\n**Vérification** : en développant $${F}$, on retrouve $${E}$.`,
        _v: { k: '5N5.fact', a: k * a, b: (s === '+' ? 1 : -1) * k * b }
      });
    }
    if (fam === 'contre_exemple') {
      const pr = this.randChoice(['Léa', 'Noé', 'Zoé', 'Tom', 'Inès', 'Malo']);
      const NON = 'On ne peut pas le prouver sans essayer tous les nombres';
      const H2 = "**Contre-exemple** : pour prouver qu'une affirmation générale est fausse, il suffit d'un seul cas où elle n'est pas vérifiée.";
      if (R(0, 2) > 0) {
        const a = R(1, 6);
        let b = R(1, 6), c = R(0, 7);
        while (b === a) b = R(1, 6);
        while (c === a || c === b) c = R(0, 7);
        const s = a + b, p = a * b;
        const opt = z => `$x = ${z}$`;
        return this._h5_mcq({
          title: 'Réfuter avec un contre-exemple',
          statement: `${pr} affirme : « Pour n'importe quel nombre $x$, on a $x^2 + ${p} = ${s}x$. » Cette égalité est vraie pour $x = ${a}$.\n**Quelle réponse prouve que cette affirmation est fausse ?**`,
          hint1: 'Un contre-exemple est une valeur de $x$ pour laquelle les deux membres ne sont pas égaux : teste chaque proposition.',
          hint2: `${H2} Calcule $x^2 + ${p}$ et $${s}x$ pour chaque valeur proposée.`,
          solution: `On calcule les deux membres pour chaque valeur :\n${[a, b, c].map(z => `- pour $x = ${z}$ : $${z}^2 + ${p} = ${z * z + p}$ et $${s} \\times ${z} = ${s * z}$ : ${z * z + p === s * z ? 'les deux membres sont égaux' : 'les deux membres sont différents'}.`).join('\n')}\n**Conclusion** : $x = ${c}$ est un contre-exemple, donc l'affirmation est fausse. Il ne suffit pas qu'elle soit vraie pour quelques valeurs.`,
          _v: { k: '5N5.contre', p, s, vals: [a, b, c] }
        }, opt(c), [opt(a), opt(b), NON]);
      }
      const py = this.shuffle([[3, 4], [6, 8], [5, 12], [9, 12]]);
      const bon = this.randChoice([[1, 2], [2, 3], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6], [1, 4]]);
      const som = ([u, v]) => u * u + v * v;
      const opt = ([u, v]) => `$${u * u} + ${v * v} = ${u * u + v * v}$`;
      const r = Math.floor(Math.sqrt(som(bon)));
      return this._h5_mcq({
        title: 'Réfuter avec un contre-exemple',
        statement: `Un **carré parfait** est le carré d'un nombre entier. ${pr} affirme : « La somme de deux carrés parfaits est toujours un carré parfait. » En effet, ${opt(py[0])} et $${som(py[0])} = ${Math.round(Math.sqrt(som(py[0])))}^2$.\n**Quel calcul prouve que cette affirmation est fausse ?**`,
        hint1: 'Calcule chaque somme proposée et regarde si elle est le carré d\'un nombre entier.',
        hint2: H2,
        solution: `- ${opt(py[1])} et $${som(py[1])} = ${Math.round(Math.sqrt(som(py[1])))}^2$ : c'est un carré parfait.\n- ${opt(py[2])} et $${som(py[2])} = ${Math.round(Math.sqrt(som(py[2])))}^2$ : c'est un carré parfait.\n- ${opt(bon)} : $${r}^2 = ${r * r}$ et $${r + 1}^2 = ${(r + 1) * (r + 1)}$, donc $${som(bon)}$ n'est pas un carré parfait.\n**Conclusion** : ${opt(bon)} est un contre-exemple, donc l'affirmation est fausse.`,
        _v: { k: '5N5.carres', pairs: [bon, py[1], py[2]] }
      }, opt(bon), [opt(py[1]), opt(py[2]), NON]);
    }
    if (fam === 'conjecture') {
      const mode = this.randChoice(['prog', 'prog', 'cons', 'dist']);
      const tab = (h, rows) => `| ${h.join(' | ')} |\n|${h.map(() => ':---:').join('|')}|\n${rows.map(l => `| ${l.join(' | ')} |`).join('\n')}`;
      const H2 = "**Conjecture** : c'est une affirmation qui semble vraie d'après des exemples, mais qui n'est pas encore démontrée. Elle doit convenir pour **tous** les exemples du tableau.";
      const m = R(2, 6);
      let a = R(2, 9);
      while (a === m) a = R(2, 9);
      const xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 4).sort((u, v) => u - v);
      const fin = (o, cand) => this._h5_mcq(Object.assign(o, { hint2: H2, _v: Object.assign(o._v, { cand }) }), cand[0][2], cand.slice(1).map(c => c[2]));
      if (mode === 'prog') {
        const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', `dire (((réponse + ${a}) * ${m}) - ${m * a})`]);
        return fin({
          title: 'Conjecture avec un programme Scratch',
          statement: `On exécute plusieurs fois ce programme :\n${html}\n\n${tab(['Nombre choisi', ...xs], [['Résultat affiché', ...xs.map(x => m * x)]])}\n\n**Quelle conjecture peut-on émettre ?**`,
          hint1: 'Compare chaque résultat affiché au nombre choisi, puis teste chaque proposition sur toutes les colonnes du tableau.',
          solution: `Chaque résultat vaut $${m}$ fois le nombre choisi : ${xs.map(x => `$${m} \\times ${x} = ${m * x}$`).join(' ; ')}.\n**Conclusion** : on peut conjecturer que le résultat est toujours égal à $${m}$ fois le nombre choisi.\n**Pour le démontrer** : si $x$ est le nombre choisi, le programme affiche $(x + ${a}) \\times ${m} - ${m * a} = ${m}x + ${m * a} - ${m * a} = ${m}x$.`,
          _v: { k: '5N5.conj', mode, m, a, xs }
        }, [[m, 0, `Le résultat est toujours égal à $${m}$ fois le nombre choisi`], [a, 0, `Le résultat est toujours égal à $${a}$ fois le nombre choisi`], [1, m, `Le résultat est toujours égal au nombre choisi augmenté de $${m}$`], [1, 0, 'Le résultat est toujours égal au nombre choisi']]);
      }
      if (mode === 'cons') {
        const ns = [R(2, 9), R(10, 19), R(20, 29), R(30, 39)];
        return fin({
          title: 'Conjecture avec un tableur',
          statement: `Dans un tableur, on écrit sur chaque ligne trois nombres entiers consécutifs, et on calcule leur somme en colonne D :\n\n${tab([' ', 'A', 'B', 'C', 'D'], [[1, 'Nombre 1', 'Nombre 2', 'Nombre 3', 'Somme'], ...ns.map((n, i) => [i + 2, n, n + 1, n + 2, 3 * n + 3])])}\n\n**Quelle conjecture peut-on émettre ?**`,
          hint1: 'Compare la somme de chaque ligne aux trois nombres de la ligne, puis teste chaque proposition sur toutes les lignes.',
          solution: `Sur chaque ligne, la somme vaut le triple du deuxième nombre : ${ns.map(n => `$3 \\times ${n + 1} = ${3 * n + 3}$`).join(' ; ')}.\n**Conclusion** : on peut conjecturer que la somme est toujours égale au triple du deuxième nombre.\n**Pour le démontrer** : si $n$ est le premier nombre, $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$, et $n + 1$ est le deuxième nombre.`,
          _v: { k: '5N5.conj', mode, xs: ns }
        }, [[3, 3, 'La somme est toujours égale au triple du deuxième nombre'], [3, 0, 'La somme est toujours égale au triple du premier nombre'], [2, 2, 'La somme est toujours égale au double du deuxième nombre'], [3, 6, 'La somme est toujours égale au triple du troisième nombre']]);
      }
      return fin({
        title: 'Conjecture avec un tableur',
        statement: `Dans un tableur, la colonne A contient des nombres. On saisit en B2 la formule \`=${m}*(A2+${a})\` et en C2 la formule \`=${m}*A2+${m * a}\`, puis on étire ces formules vers le bas :\n\n${tab([' ', 'A', 'B', 'C'], [[1, 'Nombre', 'Calcul 1', 'Calcul 2'], ...xs.map((x, i) => [i + 2, x, m * (x + a), m * x + m * a])])}\n\n**Quelle conjecture peut-on émettre ?**`,
        hint1: 'Compare les colonnes B et C sur chaque ligne, puis teste chaque proposition sur toutes les lignes.',
        solution: `Sur chaque ligne, les colonnes B et C contiennent le même nombre.\n**Conclusion** : on peut conjecturer que les deux formules donnent toujours le même résultat.\n**Pour le démontrer** : par distributivité, pour tout nombre $x$, $${m}(x + ${a}) = ${m}x + ${m * a}$.`,
        _v: { k: '5N5.conj', mode, m, a, xs }
      }, [[0, 0, 'Les colonnes B et C contiennent toujours les mêmes nombres'], [0, m, `La colonne C vaut toujours $${m}$ de plus que la colonne B`], [0, a, `La colonne C vaut toujours $${a}$ de plus que la colonne B`], [0, m + a, `La colonne C vaut toujours $${m + a}$ de plus que la colonne B`]]);
    }
    if (fam === 'demontrer_multiple') {
      const [n, p] = this.randChoice([['n', 'p'], ['a', 'b'], ['m', 'p']]);
      const mode = this.randChoice(['pair', 'mult', 'mult', 'impair', 'cons', 'pi']);
      const k = R(3, 10), u = R(1, 5), v = R(1, 5);
      let claim, setup, good, dis, sol, h2;
      if (mode === 'pair') {
        claim = 'la somme de deux nombres pairs est toujours un nombre pair';
        setup = `On note $2${n}$ et $2${p}$ ces deux nombres, où $${n}$ et $${p}$ sont des nombres entiers.`;
        good = `$2${n} + 2${p} = 2(${n} + ${p})$ : c'est le double d'un entier, donc c'est un nombre pair`;
        dis = ['$2 + 4 = 6$ et $6$ est pair, donc c\'est toujours vrai', `$2${n} + 2${p} = 4${n}${p}$ : c'est un multiple de $4$, donc c'est un nombre pair`, `$2${n} + 2${p} = 2${n}${p}$ : c'est le double d'un entier, donc c'est un nombre pair`];
        sol = `$2${n} + 2${p} = 2(${n} + ${p})$. Comme $${n} + ${p}$ est un entier, la somme est le double d'un entier : c'est un nombre pair.`;
        h2 = 'Un nombre pair est le double d\'un entier : cherche à écrire la somme sous la forme $2 \\times$ (un entier).';
      } else if (mode === 'mult') {
        claim = `la somme de deux multiples de $${k}$ est toujours un multiple de $${k}$`;
        setup = `On note $${k}${n}$ et $${k}${p}$ ces deux nombres, où $${n}$ et $${p}$ sont des nombres entiers.`;
        good = `$${k}${n} + ${k}${p} = ${k}(${n} + ${p})$ : c'est $${k}$ multiplié par un entier, donc c'est un multiple de $${k}$`;
        dis = [`$${k} \\times ${u} + ${k} \\times ${v} = ${k} \\times ${u + v}$ est un multiple de $${k}$, donc c'est toujours vrai`, `$${k}${n} + ${k}${p} = ${k}${n}${p}$ : c'est $${k}$ multiplié par un entier, donc c'est un multiple de $${k}$`, `$${k}${n} + ${k}${p} = ${2 * k}${n}${p}$ : c'est $${k}$ multiplié par un entier, donc c'est un multiple de $${k}$`];
        sol = `$${k}${n} + ${k}${p} = ${k}(${n} + ${p})$. Comme $${n} + ${p}$ est un entier, la somme est $${k}$ multiplié par un entier : c'est un multiple de $${k}$.`;
        h2 = `Un multiple de $${k}$ s'écrit $${k} \\times$ (un entier) : cherche un facteur commun aux deux termes.`;
      } else if (mode === 'impair') {
        claim = 'la somme de deux nombres impairs est toujours un nombre pair';
        setup = `On note $2${n} + 1$ et $2${p} + 1$ ces deux nombres, où $${n}$ et $${p}$ sont des nombres entiers.`;
        good = `$(2${n} + 1) + (2${p} + 1) = 2${n} + 2${p} + 2 = 2(${n} + ${p} + 1)$ : c'est le double d'un entier, donc c'est un nombre pair`;
        dis = ['$3 + 5 = 8$ et $8$ est pair, donc c\'est toujours vrai', `$(2${n} + 1) + (2${p} + 1) = 2(${n} + ${p}) + 1$ : c'est le double d'un entier, donc c'est un nombre pair`, `$(2${n} + 1) + (2${p} + 1) = 4${n}${p} + 2$ : c'est le double d'un entier, donc c'est un nombre pair`];
        sol = `$(2${n} + 1) + (2${p} + 1) = 2${n} + 2${p} + 2 = 2(${n} + ${p} + 1)$. Comme $${n} + ${p} + 1$ est un entier, la somme est le double d'un entier : c'est un nombre pair.`;
        h2 = 'Réduis la somme, puis cherche à l\'écrire sous la forme $2 \\times$ (un entier).';
      } else if (mode === 'cons') {
        claim = 'la somme de trois nombres entiers consécutifs est toujours un multiple de $3$';
        setup = `On note $${n}$, $${n} + 1$ et $${n} + 2$ ces trois nombres, où $${n}$ est un nombre entier.`;
        good = `$${n} + (${n} + 1) + (${n} + 2) = 3${n} + 3 = 3(${n} + 1)$ : c'est le triple d'un entier, donc c'est un multiple de $3$`;
        dis = ['$4 + 5 + 6 = 15$ et $15$ est un multiple de $3$, donc c\'est toujours vrai', `$${n} + (${n} + 1) + (${n} + 2) = 3${n}$ : c'est le triple d'un entier, donc c'est un multiple de $3$`, `$${n} + (${n} + 1) + (${n} + 2) = 3${n} + 2$ : c'est le triple d'un entier, donc c'est un multiple de $3$`];
        sol = `$${n} + (${n} + 1) + (${n} + 2) = 3${n} + 3 = 3(${n} + 1)$. Comme $${n} + 1$ est un entier, la somme est le triple d'un entier : c'est un multiple de $3$.`;
        h2 = 'Réduis la somme, puis cherche un facteur commun aux deux termes obtenus.';
      } else {
        claim = "la somme d'un nombre pair et d'un nombre impair est toujours un nombre impair";
        setup = `On note $2${n}$ le nombre pair et $2${p} + 1$ le nombre impair, où $${n}$ et $${p}$ sont des nombres entiers.`;
        good = `$2${n} + (2${p} + 1) = 2(${n} + ${p}) + 1$ : c'est le double d'un entier augmenté de $1$, donc c'est un nombre impair`;
        dis = ['$4 + 7 = 11$ et $11$ est impair, donc c\'est toujours vrai', `$2${n} + (2${p} + 1) = 2(${n} + ${p})$ : c'est le double d'un entier, donc c'est un nombre impair`, `$2${n} + (2${p} + 1) = 4${n}${p} + 1$ : c'est le double d'un entier augmenté de $1$, donc c'est un nombre impair`];
        sol = `$2${n} + (2${p} + 1) = 2(${n} + ${p}) + 1$. Comme $${n} + ${p}$ est un entier, la somme est le double d'un entier augmenté de $1$ : c'est un nombre impair.`;
        h2 = 'Un nombre impair est le double d\'un entier augmenté de $1$ : cherche à écrire la somme sous cette forme.';
      }
      return this._h5_mcq({
        title: 'Démontrer une propriété',
        statement: `On veut démontrer que ${claim}. ${setup}\n**Quel raisonnement est correct ?**`,
        hint1: 'Un exemple isolé ne suffit pas : écris la somme avec les lettres, réduis-la si besoin, puis fais apparaître un facteur commun.',
        hint2: h2,
        solution: `${sol}\nCe calcul littéral est valable pour tous les entiers, contrairement à un exemple isolé.`
      }, good, dis);
    }
    if (fam === 'demontrer_programme') {
      const m = R(2, 9), a = R(2, 9), cst = R(0, 2) === 0;
      if (cst) return this._h5_q({
        title: 'Démontrer avec un programme de calcul',
        statement: `On considère le programme de calcul : choisir un nombre, lui ajouter $${a}$, multiplier le résultat par $${m}$, puis soustraire $${m}$ fois le nombre choisi.\nOn note $x$ le nombre choisi. On veut démontrer que le résultat ne dépend pas du nombre choisi. **Quel est ce résultat ?**`,
        answer: String(m * a),
        hint1: 'Traduis le programme étape par étape avec $x$, puis développe et réduis.',
        hint2: `Le programme donne $${m}(x + ${a}) - ${m}x$. Développe d'abord le produit.`,
        solution: `**Étape 1** : on traduit le programme : $${m}(x + ${a}) - ${m}x$.\n**Étape 2** : on développe : $${m}x + ${m * a} - ${m}x$.\n**Étape 3** : on réduit : les termes en $x$ se compensent, il reste $${m * a}$.\n**Conclusion** : quel que soit le nombre choisi, le résultat est $${m * a}$.`,
        _v: { k: '5N5.prog', m, a, c: 0, dx: m }
      });
      return this._h5_q({
        title: 'Démontrer avec un programme de calcul',
        statement: `On considère le programme de calcul : choisir un nombre, lui ajouter $${a}$, multiplier le résultat par $${m}$, puis soustraire $${m * a}$.\nOn note $x$ le nombre choisi. Pour démontrer ce qu'on obtient à la fin, **écrire le résultat en fonction de $x$, sous forme réduite.**`,
        answer: `${m}x`,
        answerType: 'developpement',
        hint1: 'Traduis le programme étape par étape avec $x$, puis développe et réduis.',
        hint2: `Le programme donne $${m}(x + ${a}) - ${m * a}$. Développe d'abord le produit.`,
        solution: `**Étape 1** : on traduit le programme : $${m}(x + ${a}) - ${m * a}$.\n**Étape 2** : on développe : $${m}x + ${m * a} - ${m * a}$.\n**Étape 3** : on réduit : $${m}x$.\n**Conclusion** : quel que soit le nombre choisi, on obtient $${m}$ fois ce nombre : c'est démontré pour tous les nombres, et non sur un seul exemple.`,
        _v: { k: '5N5.prog', m, a, c: m * a, dx: 0 }
      });
    }
    if (fam === 'eq_contexte') {
      const v = this.randChoice(['ax', 'ax', 'xb', 'xdiv', 'cote']);
      const fin = (eq, o) => this._h5_q(Object.assign({
        title: 'Modéliser par une égalité',
        hint1: "Traduis l'énoncé par une égalité contenant $x$, puis utilise l'opération inverse.",
        hint2: `L'énoncé se traduit par $${eq}$. ${EQ}`
      }, o));
      if (v === 'ax') {
        const a = R(2, 9), xT = R(6, 45), x = xT / 10, c = a * xT / 10;
        const [txt, q, nom] = this.randChoice([
          [`Un cahier coûte $x$ €. Lina en achète $${a}$ et paie $${N(c)}$ € en tout.`, "Quel est le prix d'un cahier (en €) ?", 'un cahier coûte', ' €'],
          [`$${a}$ baguettes identiques coûtent $${N(c)}$ € en tout. On note $x$ le prix d'une baguette, en €.`, "Quel est le prix d'une baguette (en €) ?", 'une baguette coûte', ' €'],
          [`Mises bout à bout, $${a}$ bandes identiques de $x$ m mesurent $${N(c)}$ m.`, "Quelle est la longueur d'une bande (en m) ?", 'une bande mesure', ' m']
        ].map(l => [l[0], l[1], `${l[2]} $${N(x)}$${l[3]}`]));
        return fin(`${a}x = ${N(c)}`, {
          statement: `${txt}\n**${q}**`,
          answer: this._h5_a(x),
          solution: `**Étape 1** : l'énoncé se traduit par $${a}x = ${N(c)}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${N(c)} \\div ${a} = ${N(x)}$.\n**Vérification** : $${a} \\times ${N(x)} = ${N(c)}$.\n**Conclusion** : ${nom}.`,
          _v: { k: '5N5.lin', a, b: 0, c }
        });
      }
      if (v === 'xb') {
        const bT = R(11, 89), xT = R(5, 60), b = bT / 10, x = xT / 10, c = (bT + xT) / 10;
        return fin(`x + ${N(b)} = ${N(c)}`, {
          statement: `Un colis vide pèse $x$ kg. Une fois rempli avec $${N(b)}$ kg de livres, il pèse $${N(c)}$ kg.\n**Quelle est la masse du colis vide (en kg) ?**`,
          answer: this._h5_a(x),
          solution: `**Étape 1** : l'énoncé se traduit par $x + ${N(b)} = ${N(c)}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${N(c)} - ${N(b)} = ${N(x)}$.\n**Vérification** : $${N(x)} + ${N(b)} = ${N(c)}$.\n**Conclusion** : le colis vide pèse $${N(x)}$ kg.`,
          _v: { k: '5N5.lin', a: 1, b, c }
        });
      }
      if (v === 'xdiv') {
        const a = R(2, 9), cT = R(3, 40), c = cT / 2, x = a * c;
        return fin(`\\frac{x}{${a}} = ${N(c)}`, {
          statement: `On partage une somme de $x$ € en $${a}$ parts égales. Chaque part vaut $${N(c)}$ €.\n**Quelle est la somme partagée (en €) ?**`,
          answer: this._h5_a(x),
          solution: `**Étape 1** : l'énoncé se traduit par $\\frac{x}{${a}} = ${N(c)}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${N(c)} \\times ${a} = ${N(x)}$.\n**Vérification** : $${N(x)} \\div ${a} = ${N(c)}$.\n**Conclusion** : la somme partagée est de $${N(x)}$ €.`,
          _v: { k: '5N5.xdiv', a, c }
        });
      }
      const P = R(10, 70), x = P / 4;
      return fin(`4x = ${P}`, {
        statement: `Le périmètre d'un carré de côté $x$ cm est égal à $${P}$ cm.\n**Quelle est la longueur du côté (en cm) ?**`,
        answer: this._h5_a(x),
        solution: `**Étape 1** : le périmètre d'un carré vaut $4x$, donc $4x = ${P}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${P} \\div 4 = ${N(x)}$.\n**Vérification** : $4 \\times ${N(x)} = ${P}$.\n**Conclusion** : le côté mesure $${N(x)}$ cm.`,
        _v: { k: '5N5.lin', a: 4, b: 0, c: P }
      });
    }
    if (fam === 'subst1') {
      const a = R(2, 9), x = R(2, 12), v = R(0, 1);
      const e = v ? `${a}x` : `x + ${a}`, val = v ? a * x : x + a;
      return this._h5_q({
        title: 'Calculer une expression pour une valeur',
        statement: `Calculer $A = ${e}$ pour $x = ${x}$.`,
        answer: String(val),
        hint1: v ? `Rétablis le signe × caché entre $${a}$ et $x$, puis remplace $x$ par sa valeur.` : 'Remplace la lettre $x$ par sa valeur, puis effectue l\'addition.',
        hint2: SUB,
        solution: `**Étape 1** : on remplace $x$ par $${x}$ : $A = ${v ? `${a} \\times ${x}` : `${x} + ${a}`}$.\n**Étape 2** : $A = ${val}$.\n**Conclusion** : pour $x = ${x}$, $A = ${val}$.`,
        _v: { k: '5N5.s1', a, x, v }
      });
    }
    if (fam === 'convention') {
      const a = R(2, 9), L = this.randChoice(['x', 'y', 'a', 'n', 't', 'z']);
      const L2 = this.randChoice(['b', 'c', 'k', 'm', 'p', 'u'].filter(l => l !== L));
      const mode = this.randChoice(['nb', 'nb', 'deux', 'carre', 'inv', 'inv2']);
      let st, ans, dis, sol;
      if (mode === 'nb') {
        st = `Que signifie l'écriture $${a}${L}$ ?`; ans = `$${a} \\times ${L}$`;
        dis = [`$${a} + ${L}$`, `$${L}^{${a}}$`, `$${a}0 + ${L}$`];
        sol = `Le signe × est sous-entendu entre un nombre et une lettre : $${a}${L} = ${a} \\times ${L}$.`;
      } else if (mode === 'deux') {
        st = `Que signifie l'écriture $${L2}${L}$ ?`; ans = `$${L2} \\times ${L}$`;
        dis = [`$${L2} + ${L}$`, `$${L2}^{${L}}$`, `$${L2} - ${L}$`];
        sol = `Le signe × est sous-entendu entre deux lettres : $${L2}${L} = ${L2} \\times ${L}$.`;
      } else if (mode === 'carre') {
        st = `Que signifie l'écriture $${L}^2$ ?`; ans = `$${L} \\times ${L}$`;
        dis = [`$2 \\times ${L}$`, `$${L} + ${L}$`, `$${L} + 2$`];
        sol = `$${L}^2$ se lit « ${L} au carré » : c'est le produit $${L} \\times ${L}$ (et non $2 \\times ${L}$, qui vaut $${L} + ${L}$).`;
      } else if (mode === 'inv') {
        st = `Comment écrire plus simplement $${L} \\times ${a}$ ?`; ans = `$${a}${L}$`;
        dis = [`$${L}${a}$`, `$${L}^{${a}}$`, `$${a} + ${L}$`];
        sol = `On écrit le nombre devant la lettre et on supprime le signe × : $${L} \\times ${a} = ${a} \\times ${L} = ${a}${L}$.`;
      } else {
        st = `Comment écrire plus simplement $${a} \\times ${L} \\times ${L}$ ?`; ans = `$${a}${L}^2$`;
        dis = [`$${2 * a}${L}$`, `$(${a}${L})^2$`, `$${a}${L}${L}^2$`];
        sol = `$${L} \\times ${L} = ${L}^2$, donc $${a} \\times ${L} \\times ${L} = ${a}${L}^2$ (le carré ne porte que sur $${L}$).`;
      }
      return this._h5_mcq({
        title: "Signification d'une écriture littérale",
        statement: st,
        hint1: 'Entre un nombre et une lettre, ou entre deux lettres, quel signe opératoire a-t-on le droit de ne pas écrire ?',
        hint2: "**Convention d'écriture** : on peut supprimer le signe × entre un nombre et une lettre, ou entre deux lettres : $3 \\times a = 3a$, $a \\times b = ab$ ; et $a \\times a = a^2$.",
        solution: `${sol}\n**Conclusion** : la bonne réponse est ${ans}.`,
        _v: { k: '5N5.conv', a, ans }
      }, ans, dis);
    }
    if (fam === 'trou_simple') {
      const a = R(3, 30), x = R(2, 40), v = R(0, 2);
      const eq = v === 0 ? `x + ${a} = ${x + a}` : v === 1 ? `x - ${a} = ${x}` : `${a} + x = ${x + a}`;
      const ans = v === 1 ? x + a : x;
      return this._h5_q({
        title: 'Trouver le nombre manquant',
        statement: `Quelle valeur de $x$ rend l'égalité vraie ?\n$$${eq}$$`,
        answer: String(ans),
        hint1: v === 1 ? `Quel nombre faut-il diminuer de $${a}$ pour obtenir le second membre ?` : `Quel nombre faut-il ajouter à $${a}$ pour obtenir le second membre ?`,
        hint2: "L'addition et la soustraction sont des **opérations réciproques** : si $x + a = b$, alors $x = b - a$ ; si $x - a = b$, alors $x = b + a$.",
        solution: `**Étape 1** : ${v === 1 ? `$x = ${x} + ${a}$` : `$x = ${x + a} - ${a}$`}.\n**Étape 2** : $x = ${ans}$.\n**Vérification** : en remplaçant, ${v === 0 ? `$${ans} + ${a} = ${x + a}$` : v === 1 ? `$${ans} - ${a} = ${x}$` : `$${a} + ${ans} = ${x + a}$`}.`,
        _v: { k: '5N5.trou', a, b: v === 1 ? x : x + a, v }
      });
    }
    if (fam === 'formule_carre') {
      const c = R(3, 25), v = R(0, 1);
      return this._h5_q({
        title: 'Utiliser une formule',
        statement: v ? `Le périmètre d'un carré de côté $c$ est donné par la formule $P = 4c$.\n**Calculer $P$ (en cm) pour $c = ${c}$ cm.**` : `Le périmètre d'un triangle équilatéral de côté $c$ est donné par $P = 3c$.\n**Calculer $P$ (en cm) pour $c = ${c}$ cm.**`,
        answer: String((v ? 4 : 3) * c),
        hint1: 'Remplace la lettre $c$ par la longueur donnée, sans oublier le signe × sous-entendu.',
        hint2: "**Formule** : une formule est une égalité entre grandeurs ; on l'utilise en substituant à chaque lettre sa valeur.",
        solution: `**Étape 1** : $P = ${v ? 4 : 3} \\times ${c}$.\n**Étape 2** : $P = ${(v ? 4 : 3) * c}$.\n**Conclusion** : le périmètre vaut $${(v ? 4 : 3) * c}$ cm.`,
        _v: { k: '5N5.form', m: v ? 4 : 3, c }
      });
    }
    if (fam === 'formule_contexte') {
      const p = R(3, 9), f = R(5, 20), n = R(3, 15), v = R(0, 1);
      if (v) return this._h5_q({
        title: 'Formule en situation',
        statement: `Un club facture l'inscription $${f}$ € puis $${p}$ € par séance. Le prix payé pour $n$ séances est $P = ${p}n + ${f}$.\n**Quel est le prix (en €) pour $${n}$ séances ?**`,
        answer: String(p * n + f),
        hint1: 'Remplace $n$ par le nombre de séances, puis calcule en respectant les priorités.',
        hint2: SUB,
        solution: `**Étape 1** : $P = ${p} \\times ${n} + ${f}$.\n**Étape 2** : $P = ${p * n} + ${f} = ${p * n + f}$.\n**Conclusion** : le prix est de $${p * n + f}$ €.`,
        _v: { k: '5N5.ctx', p, f, n }
      });
      const L = R(5, 20), l = R(2, L - 1);
      return this._h5_q({
        title: 'Formule du périmètre du rectangle',
        statement: `Le périmètre d'un rectangle de longueur $L$ et de largeur $\\ell$ est $P = 2 \\times (L + \\ell)$.\n**Calculer $P$ (en m) pour $L = ${L}$ m et $\\ell = ${l}$ m.**`,
        answer: String(2 * (L + l)),
        hint1: 'Remplace chaque lettre par sa valeur et commence par la parenthèse.',
        hint2: SUB,
        solution: `**Étape 1** : $P = 2 \\times (${L} + ${l})$.\n**Étape 2** : $P = 2 \\times ${L + l} = ${2 * (L + l)}$.\n**Conclusion** : $P = ${2 * (L + l)}$ m.`,
        _v: { k: '5N5.ctx', p: 2, f: 2 * l, n: L }
      });
    }
    if (fam === 'tester_liste') {
      const a = R(2, 6), x = R(1, 9), b = R(1, 15), c = a * x + b;
      const cand = this.shuffle([...new Set([x, x + 1, x - 1 > 0 ? x - 1 : x + 2, x + 3])]);
      const z = cand.find(v => v !== x);
      return this._h5_q({
        title: 'Trouver la solution parmi plusieurs nombres',
        statement: `Parmi les nombres $${cand.join(' \\; ; \\; ')}$, **lequel est solution de l'égalité** $${a}x + ${b} = ${c}$ ?`,
        answer: String(x),
        hint1: 'Teste chaque nombre : remplace $x$ par ce nombre dans le membre de gauche et compare avec le membre de droite.',
        hint2: `**Solution d'une égalité** : un nombre est solution si, en remplaçant $x$ par ce nombre, l'égalité est vraie. Par exemple, pour $x = ${z}$ : $${a} \\times ${z} + ${b} = ${a * z + b}$, et non $${c}$ : ce nombre ne convient pas.`,
        solution: `On teste chaque nombre :\n${cand.map(z => `- pour $x = ${z}$ : $${a} \\times ${z} + ${b} = ${a * z + b}$ ${a * z + b === c ? '✔' : `$\\neq ${c}$`}`).join('\n')}\n**Conclusion** : la solution est $${x}$.`,
        _v: { k: '5N5.liste', a, b, c }
      });
    }
    if (fam === 'subst_deux') {
      const a = R(2, 9), b = R(1, 9), p = R(2, 5), q = R(2, 4);
      const val = p * a - q * b + a * b;
      return this._h5_q({
        title: 'Expression à deux lettres',
        statement: `Calculer $E = ${p}a - ${q}b + ab$ pour $a = ${a}$ et $b = ${b}$.`,
        answer: String(val),
        hint1: 'Rétablis tous les signes × sous-entendus ($ab = a \\times b$), puis remplace chaque lettre par sa valeur.',
        hint2: SUB,
        solution: `**Étape 1** : $E = ${p} \\times ${a} - ${q} \\times ${b} + ${a} \\times ${b}$.\n**Étape 2** : $E = ${p * a} - ${q * b} + ${a * b}$.\n**Étape 3** : $E = ${val}$.\n**Conclusion** : $E = ${val}$.`,
        _v: { k: '5N5.ab', a, b, p, q }
      });
    }
    if (fam === 'subst_carre') {
      const x = R(2, 6), a = R(2, 4), b = R(1, 9), c = R(1, 20);
      const val = a * x * x + b * x - c;
      return this._h5_q({
        title: 'Expression avec un carré',
        statement: `Calculer $F = ${a}x^2 + ${b}x - ${c}$ pour $x = ${x}$.`,
        answer: String(val),
        hint1: 'Remplace $x$ par sa valeur, calcule d\'abord le carré, puis les produits, enfin l\'addition et la soustraction.',
        hint2: "**Attention** : $a x^2 = a \\times x \\times x$ (seul $x$ est élevé au carré). Priorités : puissances, puis ×, puis + et −.",
        solution: `**Étape 1** : $F = ${a} \\times ${x}^2 + ${b} \\times ${x} - ${c}$.\n**Étape 2** : $${x}^2 = ${x * x}$, donc $F = ${a} \\times ${x * x} + ${b * x} - ${c}$.\n**Étape 3** : $F = ${a * x * x} + ${b * x} - ${c} = ${val}$.\n**Conclusion** : $F = ${val}$.`,
        _v: { k: '5N5.sq', x, a, b, c }
      });
    }
    if (fam === 'resoudre_ax') {
      const v = this.randChoice(['ent', 'ent', 'dec', 'xb', 'zero', 'div']);
      const fin = o => this._h5_q(Object.assign({ hint2: EQ }, o));
      if (v === 'ent' || v === 'dec') {
        let a, c, x;
        if (v === 'ent') { a = R(2, 12); x = R(2, 15); c = a * x; }
        else if (R(0, 1)) { a = this.randChoice([2, 4, 5, 10]); do { c = R(3, 60); } while (c % a === 0); x = c / a; }
        else { a = R(3, 9); let xT; do { xT = R(11, 99); } while (xT % 10 === 0); x = xT / 10; c = a * xT / 10; }
        return fin({
          title: "Trouver l'inconnue dans un produit",
          statement: `Trouver la valeur de $x$ :\n$$${a}x = ${N(c)}$$`,
          answer: this._h5_a(x),
          hint1: `Quel nombre, multiplié par $${a}$, donne $${N(c)}$ ? Utilise l'opération inverse de la multiplication.`,
          hint2: `${EQ} Ici, il reste à calculer $${N(c)} \\div ${a}$.`,
          solution: `**Étape 1** : on utilise l'opération inverse : $x = ${N(c)} \\div ${a}$.\n**Étape 2** : $x = ${N(x)}$.\n**Vérification** : $${a} \\times ${N(x)} = ${N(c)}$.`,
          _v: { k: '5N5.lin', a, b: 0, c }
        });
      }
      if (v === 'xb') {
        const bT = R(11, 89), xT = R(5, 60), b = bT / 10, x = xT / 10, c = (bT + xT) / 10;
        return fin({
          title: "Trouver l'inconnue dans une somme",
          statement: `Trouver la valeur de $x$ :\n$$x + ${N(b)} = ${N(c)}$$`,
          answer: this._h5_a(x),
          hint1: `Quel nombre faut-il ajouter à $${N(b)}$ pour obtenir $${N(c)}$ ? Utilise l'opération inverse de l'addition.`,
          hint2: `${EQ} Ici, il reste à calculer $${N(c)} - ${N(b)}$.`,
          solution: `**Étape 1** : on utilise l'opération inverse : $x = ${N(c)} - ${N(b)}$.\n**Étape 2** : $x = ${N(x)}$.\n**Vérification** : $${N(x)} + ${N(b)} = ${N(c)}$.`,
          _v: { k: '5N5.lin', a: 1, b, c }
        });
      }
      if (v === 'zero') {
        const a = R(2, 9), prod = R(0, 1) === 1;
        return fin({
          title: 'Égalité dont le second membre est nul',
          statement: prod ? `Trouver la valeur de $x$ :\n$$${a}x = 0$$` : `Trouver la valeur de $x$ :\n$$\\frac{x}{${a}} = 0$$`,
          answer: '0',
          hint1: prod ? `Quel nombre, multiplié par $${a}$, donne un résultat nul ?` : `Quel nombre, divisé par $${a}$, donne un résultat nul ?`,
          hint2: `${EQ} Ici, il reste à calculer ${prod ? `$0 \\div ${a}$` : `$0 \\times ${a}$`}.`,
          solution: prod
            ? `**Étape 1** : on utilise l'opération inverse : $x = 0 \\div ${a}$.\n**Étape 2** : $x = 0$.\n**Vérification** : $${a} \\times 0 = 0$.`
            : `**Étape 1** : on utilise l'opération inverse : $x = 0 \\times ${a}$.\n**Étape 2** : $x = 0$.\n**Vérification** : $0 \\div ${a} = 0$.`,
          _v: prod ? { k: '5N5.lin', a, b: 0, c: 0 } : { k: '5N5.xdiv', a, c: 0 }
        });
      }
      const a = R(2, 9), cT = R(3, 30), c = cT / 2, x = a * c;
      return fin({
        title: "Trouver l'inconnue dans un quotient",
        statement: `Trouver la valeur de $x$ :\n$$\\frac{x}{${a}} = ${N(c)}$$`,
        answer: this._h5_a(x),
        hint1: `Quel nombre, divisé par $${a}$, donne $${N(c)}$ ? Utilise l'opération inverse de la division.`,
        hint2: `${EQ} Ici, il reste à calculer $${N(c)} \\times ${a}$.`,
        solution: `**Étape 1** : on utilise l'opération inverse : $x = ${N(c)} \\times ${a}$.\n**Étape 2** : $x = ${N(x)}$.\n**Vérification** : $${N(x)} \\div ${a} = ${N(c)}$.`,
        _v: { k: '5N5.xdiv', a, c }
      });
    }
    if (fam === 'plus_loin_axb') {
      const a = R(2, 12), x = R(2, 15), bb = R(1, 20);
      return this._h5_q({
        title: 'Pour aller plus loin : égalité du type ax + b = c',
        statement: `${APL} Trouver la valeur de $x$ :\n$$${a}x + ${bb} = ${a * x + bb}$$`,
        answer: String(x),
        hint1: 'Enlève d\'abord le nombre ajouté dans les deux membres, puis divise par le coefficient de $x$.',
        hint2: EQ2,
        solution: `**Étape 1** : on soustrait $${bb}$ aux deux membres : $${a}x = ${a * x + bb} - ${bb} = ${a * x}$.\n**Étape 2** : on divise par $${a}$ : $x = ${x}$.\n**Vérification** : $${a} \\times ${x} + ${bb} = ${a * x + bb}$.`,
        _v: { k: '5N5.lin', a, b: bb, c: a * x + bb }
      });
    }
    if (fam === 'pense_nombre') {
      const a = R(2, 9), b = R(2, 20), x = R(2, 15), c = a * x + b;
      return this._h5_q({
        title: 'Pour aller plus loin : le nombre pensé',
        statement: `${APL} Je pense à un nombre. Je le multiplie par $${a}$, puis j'ajoute $${b}$ au résultat. J'obtiens $${c}$.\n**Quel est le nombre de départ ?**`,
        answer: String(x),
        hint1: `Appelle $x$ le nombre pensé et traduis l'énoncé par une égalité ; ou bien « remonte » les opérations à l'envers.`,
        hint2: EQ2,
        solution: `**Étape 1** : égalité : $${a}x + ${b} = ${c}$.\n**Étape 2** : $${a}x = ${c} - ${b} = ${c - b}$.\n**Étape 3** : $x = ${c - b} \\div ${a} = ${x}$.\n**Vérification** : $${a} \\times ${x} + ${b} = ${c}$.\n**Conclusion** : le nombre pensé est $${x}$.`,
        _v: { k: '5N5.lin', a, b, c }
      });
    }
    if (fam === 'ax_b_cx_d') {
      const c = R(1, 5), a = c + R(1, 4), x = R(1, 9), b = R(1, 12), d = (a - c) * x + b;
      const cx = c === 1 ? 'x' : `${c}x`;
      return this._h5_q({
        title: 'Pour aller plus loin : inconnue dans les deux membres',
        statement: `${APL} Trouver la valeur de $x$ :\n$$${a}x + ${b} = ${cx} + ${d}$$`,
        answer: String(x),
        hint1: `Regroupe les termes en $x$ dans un même membre en soustrayant $${cx}$ des deux côtés.`,
        hint2: EQ2,
        solution: `**Étape 1** : on soustrait $${cx}$ aux deux membres : $${a - c === 1 ? '' : a - c}x + ${b} = ${d}$.\n**Étape 2** : on soustrait $${b}$ aux deux membres : $${a - c === 1 ? '' : a - c}x = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 3** : on divise les deux membres par $${a - c}$ : $x = ${x}$.`}\n**Vérification** : $${a} \\times ${x} + ${b} = ${a * x + b}$ et $${c === 1 ? '' : `${c} \\times `}${x} + ${d} = ${c * x + d}$.`,
        _v: { k: '5N5.two', a, b, c, d }
      });
    }
    const l = R(2, 12), L = l + R(1, 15), P = 2 * (L + l);
    return this._h5_q({
      title: 'Défi : utiliser une formule « à l\'envers »',
      statement: `Le périmètre d'un rectangle est donné par $P = 2 \\times (L + \\ell)$ : la somme $L + \\ell$, appelée demi-périmètre, est donc la moitié du périmètre.\nUn rectangle a un périmètre de $${P}$ cm et une largeur $\\ell = ${l}$ cm. **Calculer d'abord le demi-périmètre $L + \\ell$, puis en déduire la longueur $L$ (en cm).**`,
      answer: String(L),
      hint1: 'Une étape à la fois : le demi-périmètre est la moitié du périmètre ; ensuite, on connaît la somme $L + \\ell$ et l\'un de ses deux termes.',
      hint2: `Le demi-périmètre vaut $L + ${l} = ${P} \\div 2$. Cherche ensuite le nombre qui, ajouté à $${l}$, donne ce demi-périmètre.`,
      solution: `**Étape 1** : $${P} = 2 \\times (L + ${l})$.\n**Étape 2** : on utilise l'opération inverse de la multiplication par $2$ : $L + ${l} = ${P} \\div 2 = ${P / 2}$.\n**Étape 3** : on utilise l'opération inverse de l'addition : $L = ${P / 2} - ${l} = ${L}$.\n**Conclusion** : $L = ${L}$ cm.`,
      _v: { k: '5N5.inv', P, l }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N5() {
      const a = rnd(2, 6), b = rnd(2, 9), c = rnd(2, 7);
      const juste = `${a + c}x+${a * b}`;
      const commun = {
        type: 'calcul', intro: calculDe(), demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' }
      };
      if (Math.random() < 0.5) {
        return Object.assign(commun, {
          sujet: 'distributivité', fausse: 2,
          lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${b} + ${c}x$`, `$= ${a + c}x + ${b}$`],
          pourquoi: `$${a}$ multiplie **toute** la parenthèse : $x$ et aussi $${b}$.`,
          correction: `$${a}x + ${a * b} + ${c}x = ${a + c}x + ${a * b}$.`,
          indice: 'Teste les lignes avec $x = 1$ : donnent-elles le même nombre ?', indice2: '$k(a + b) = k \\times a + k \\times b$.'
        });
      }
      return Object.assign(commun, {
        sujet: 'réduire une expression', fausse: 4,
        lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${a * b} + ${c}x$`, `$= ${a + c}x + ${a * b}$`, `$= ${a + c + a * b}x$`],
        pourquoi: `$${a + c}x$ et $${a * b}$ ne sont pas de même nature : on ne peut pas les regrouper.`,
        correction: `Le calcul s'arrête à $${a + c}x + ${a * b}$.`,
        indice: 'Teste les lignes avec $x = 0$, puis avec $x = 1$.', indice2: 'On ne regroupe que des termes qui contiennent la même lettre, ou des nombres seuls.'
      });
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, c = INK, size = 14) => `<text x="${R(x)}" y="${R(y)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5N5(tier) {
      const a = rnd(2, 6), b = rnd(1, 7), n = rnd(8, 30);
      const motif = (k) => { const cells = []; for (let i = 0; i < k; i++) for (let j = 0; j < a; j++) cells.push([b + i, j]); return cells; };
      const dessin = (() => {
        let body = '', x0 = 10; const s = 13;
        for (let k = 1; k <= 3; k++) {
          for (let i = 0; i < b; i++) body += `<rect x="${x0 + i * s}" y="${20 + (a - 1) * s}" width="${s}" height="${s}" fill="${RED}" fill-opacity="0.35" stroke="${INK}" stroke-width="1"/>`;
          motif(k).forEach(([i, j]) => { body += `<rect x="${x0 + i * s}" y="${20 + (a - 1 - j) * s}" width="${s}" height="${s}" fill="${BLUE}" fill-opacity="0.35" stroke="${INK}" stroke-width="1"/>`; });
          body += T(x0 + (b + k) * s / 2, 20 + a * s + 18, `étape ${k}`, INK, 12); x0 += (b + k) * s + 34;
        }
        return svg(x0, 50 + a * s, `Motif évolutif. Étape 1 : ${a + b} carrés ; étape 2 : ${2 * a + b} carrés ; étape 3 : ${3 * a + b} carrés.`, body);
      })();
      const suite = `Chaque étape ajoute une colonne de $${a}$ carrés bleus ; les carrés rouges ne changent pas.`;
      if (tier === 1) {
        const e = pick([4, 5, 6, 7]);
        return exo({
          title: 'Motif évolutif : une étape plus loin', skill: 'Prolonger un motif',
          statement: `${dessin}Le motif continue de la même façon. Combien de carrés y aura-t-il à l'étape $${e}$ ?`, answer: String(a * e + b),
          hint1: 'Combien de carrés ajoute-t-on d\'une étape à la suivante ?', hint2: suite,
          solution: `${suite}\n\nÀ l'étape $3$, il y a $${3 * a + b}$ carrés. On ajoute encore $${e - 3}$ fois $${a}$ carrés : $${3 * a + b} + ${e - 3} \\times ${a} = ${a * e + b}$.`
        });
      }
      if (tier === 2) {
        const f = pick([['le successeur du double de $n$', '2n + 1', `$2n$ est le double de $n$. Le successeur d'un entier est l'entier qui le suit : on ajoute $1$.`], ['le prédécesseur du triple de $n$', '3n - 1', `$3n$ est le triple de $n$. Le prédécesseur d'un entier est l'entier qui le précède : on retire $1$.`], ['la somme de $n$ et de son successeur', '2n + 1', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1$.`], ['le double du successeur de $n$', '2n + 2', `Le successeur de $n$ est $n + 1$ : son double est $2(n + 1) = 2n + 2$.`], ['la somme de $n$ et de son prédécesseur', '2n - 1', `Le prédécesseur de $n$ est $n - 1$ : la somme est $n + n - 1$.`], ['le triple du successeur de $n$', '3n + 3', `Le successeur de $n$ est $n + 1$ : son triple est $3(n + 1) = 3n + 3$.`], ['le successeur du quadruple de $n$', '4n + 1', `$4n$ est le quadruple de $n$. Pour obtenir le successeur, on ajoute $1$.`], ['la somme de $n$, de son successeur et de $5$', '2n + 6', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 5$.`], ['le double du prédécesseur de $n$', '2n - 2', `Le prédécesseur de $n$ est $n - 1$ : son double est $2(n - 1) = 2n - 2$.`], ['le prédécesseur du double de $n$', '2n - 1', `$2n$ est le double de $n$. Pour obtenir le prédécesseur, on retire $1$.`], ['le triple du prédécesseur de $n$', '3n - 3', `Le prédécesseur de $n$ est $n - 1$ : son triple est $3(n - 1) = 3n - 3$.`], ['le successeur du triple de $n$', '3n + 1', `$3n$ est le triple de $n$. Pour obtenir le successeur, on ajoute $1$.`]]);
        return exo({
          title: 'Successeur, prédécesseur, double', skill: 'Produire une expression littérale', answerType: 'developpement', placeholder: 'Par exemple 5n + 4',
          statement: `$n$ désigne un entier supérieur ou égal à $1$. Écrire, en fonction de $n$ et sous forme développée et réduite : ${f[0]}.`, answer: f[1],
          hint1: 'Le successeur d\'un entier est celui qui vient juste après ; le prédécesseur, celui qui vient juste avant.', hint2: 'Essaie d\'abord avec un nombre, par exemple $n = 10$, puis remplace $10$ par $n$.',
          solution: `${f[2]}\n\nL'expression est $${f[1]}$. Avec $n = 10$, on obtient $${f[1].replace(/(\d)n/, '$1 \\times 10')} = ${+f[1].split('n')[0] * 10 + +f[1].split('n')[1].replace(/ /g, '')}$.`
        });
      }
      if (tier === 3) {
        return exo({
          title: 'Motif évolutif : écrire une formule', skill: 'Produire une expression littérale', answerType: 'developpement', placeholder: 'Par exemple 5n + 4',
          statement: `${dessin}Le motif continue de la même façon. Écrire le nombre de carrés de l'étape $n$ en fonction de $n$.`, answer: `${a}n + ${b}`,
          hint1: 'Quels carrés ne changent pas ? Combien en ajoute-t-on à chaque étape ?', hint2: `À l'étape $n$, il y a $n$ colonnes bleues de $${a}$ carrés.`,
          solution: `${suite}\n\nÀ l'étape $n$, il y a $n$ colonnes de $${a}$ carrés bleus et $${b}$ ${b > 1 ? 'carrés rouges' : 'carré rouge'} : $${a}n + ${b}$ carrés.\n\nVérification à l'étape $3$ : $${a} \\times 3 + ${b} = ${3 * a + b}$.`
        });
      }
      return exo({
        title: 'Défi : retrouver l\'étape d\'un motif', skill: 'Utiliser une formule « à l\'envers »',
        statement: `${dessin}Le motif continue de la même façon. À quelle étape y a-t-il exactement $${a * n + b}$ carrés ?`, answer: String(n),
        hint1: 'Mets à part les carrés qui ne changent pas.', hint2: `Combien de colonnes de $${a}$ carrés peut-on former avec les carrés bleus ?`,
        solution: `On retire les carrés rouges : $${a * n + b} - ${b} = ${a * n}$ carrés bleus, rangés en colonnes de $${a}$.\n\n$${a * n} \\div ${a} = ${n}$ : c'est l'étape $${n}$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N5"] = "4b2ba2";
