// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N4(tier = 1, mastery = 0) {
    return this._h5_run('5N4', tier, mastery);
  },
_h5_old5N4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);

    if (t === 1) {
      // Palier 1 : Socle (Base/Exposant, Calculs simples, Carrés et cubes de 0, 1 et 10, Vocabulaire carré/cube)
      const subType = this.randChoice([
        'ecriture_seule_puissance',
        'tableau_base_exposant',
        'cas_particuliers_0_1',
        'calcul_puissance_base',
        'carre_cube_vocabulaire'
      ]);

      if (subType === 'ecriture_seule_puissance') {
        // Ex 1.2 de la fiche de cours : 6x6x6x6, 9x9x9x9x9, 1.5x1.5x1.5, 2x2x2x2x2x2x2
        const cases = [
          { base: '6', count: 4, ans: '6^4', str: '6 \\times 6 \\times 6 \\times 6' },
          { base: '9', count: 5, ans: '9^5', str: '9 \\times 9 \\times 9 \\times 9 \\times 9' },
          { base: '1,5', count: 3, ans: '1,5^3', str: '1{,}5 \\times 1{,}5 \\times 1{,}5' },
          { base: '2', count: 7, ans: '2^7', str: '2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2' },
          { base: '8', count: 2, ans: '8^2', str: '8 \\times 8' },
          { base: '10', count: 4, ans: '10^4', str: '10 \\times 10 \\times 10 \\times 10' },
          { base: '3', count: 3, ans: '3^3', str: '3 \\times 3 \\times 3' },
          { base: '4', count: 3, ans: '4^3', str: '4 \\times 4 \\times 4' }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 1,
          title: "Écrire un produit sous la forme d'une seule puissance",
          statement: `Écrire le produit suivant sous la forme d'une seule puissance (saisir par exemple \`7^4\` pour $7^4$) :\n$$P = ${item.str}$$`,
          type: "exact",
          answer: item.ans,
          hint1: `Le facteur $${item.base.replace(',', '{,}')}$ est répété $${item.count}$ fois : la notation s'écrit $${item.base.replace(',', '{,}')}^{${item.count}}$.`,
          solution: `Le facteur $${item.base.replace(',', '{,}')}$ apparaît $${item.count}$ fois dans la multiplication, donc :\n$$${item.str} = ${item.ans}$$`
        };
      } else if (subType === 'tableau_base_exposant') {
        // Identifier la base ou l'exposant dans 5^3, 2^3, 10^3, 7^2, etc. (exposants 2 ou 3 uniquement)
        const items = [
          { base: 5, exp: 3 },
          { base: 2, exp: 3 },
          { base: 10, exp: 3 },
          { base: 7, exp: 2 },
          { base: 4, exp: 3 },
          { base: 3, exp: 3 },
          { base: 8, exp: 2 },
          { base: 9, exp: 2 }
        ];
        const choice = this.randChoice(items);
        const askBase = Math.random() < 0.5;
        const ans = askBase ? String(choice.base) : String(choice.exp);
        return {
          chapterId: '5N4',
          tier: 1,
          title: askBase ? "Identifier la base d'une puissance" : "Identifier l'exposant d'une puissance",
          statement: askBase
            ? `Dans l'écriture $${choice.base}^{${choice.exp}}$ :\n**Quelle est la base de cette puissance ?**`
            : `Dans l'écriture $${choice.base}^{${choice.exp}}$ :\n**Quel est l'exposant de cette puissance ?**`,
          type: "exact",
          answer: ans,
          hint1: askBase
            ? "La base est le nombre principal que l'on multiplie par lui-même (en bas)."
            : "L'exposant est le petit nombre situé en haut à droite indiquant le nombre de répétitions du facteur.",
          solution: `Dans $${choice.base}^{${choice.exp}}$, la base est **${choice.base}** et l'exposant est **${choice.exp}**.`
        };
      } else if (subType === 'cas_particuliers_0_1') {
        // Carrés et cubes à connaître : 0, 1 et 10 (les exposants 0 et 1 ne sont pas au programme de 5e)
        const items = [
          { expr: '0^2', prod: '0 \\times 0', ans: 0 },
          { expr: '0^3', prod: '0 \\times 0 \\times 0', ans: 0 },
          { expr: '1^2', prod: '1 \\times 1', ans: 1 },
          { expr: '1^3', prod: '1 \\times 1 \\times 1', ans: 1 },
          { expr: '10^2', prod: '10 \\times 10', ans: 100 },
          { expr: '10^3', prod: '10 \\times 10 \\times 10', ans: 1000 }
        ];
        const choice = this.randChoice(items);
        return {
          chapterId: '5N4',
          tier: 1,
          title: "Carrés et cubes à connaître",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$V = ${choice.expr}$$`,
          type: "exact",
          answer: String(choice.ans),
          hint1: `Écris le produit : $${choice.expr} = ${choice.prod}$.`,
          solution: `$$${choice.expr} = ${choice.prod} = ${this._h5_n(choice.ans)}$$`
        };
      } else if (subType === 'calcul_puissance_base') {
        // Ex 3.1 de la fiche : 3^2, 2^3, 4^2, 4^3, 10^2, 10^3, 1^2, 1^3
        const items = [
          { b: 3, e: 2, ans: 9, prod: '3 \\times 3' },
          { b: 2, e: 3, ans: 8, prod: '2 \\times 2 \\times 2' },
          { b: 4, e: 2, ans: 16, prod: '4 \\times 4' },
          { b: 4, e: 3, ans: 64, prod: '4 \\times 4 \\times 4' },
          { b: 10, e: 2, ans: 100, prod: '10 \\times 10' },
          { b: 10, e: 3, ans: 1000, prod: '10 \\times 10 \\times 10' },
          { b: 3, e: 3, ans: 27, prod: '3 \\times 3 \\times 3' },
          { b: 5, e: 2, ans: 25, prod: '5 \\times 5' }
        ];
        const choice = this.randChoice(items);
        return {
          chapterId: '5N4',
          tier: 1,
          title: "Calcul de base d'une puissance",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$A = ${choice.b}^{${choice.e}}$$`,
          type: "exact",
          answer: String(choice.ans),
          hint1: `Écris la multiplication répétée : $${choice.b}^{${choice.e}} = ${choice.prod}$.`,
          solution: `$$${choice.b}^{${choice.e}} = ${choice.prod} = ${this._h5_n(choice.ans)}$$`
        };
      } else {
        // Ex 3.2 de la fiche : « Le carré de 6 », « Le cube de 5 », « Le carré de 9 »
        const items = [
          { phrase: "le carré de 6", expr: "6^2", prod: "6 \\times 6", ans: 36 },
          { phrase: "le cube de 5", expr: "5^3", prod: "5 \\times 5 \\times 5", ans: 125 },
          { phrase: "le carré de 9", expr: "9^2", prod: "9 \\times 9", ans: 81 },
          { phrase: "le carré de 7", expr: "7^2", prod: "7 \\times 7", ans: 49 },
          { phrase: "le cube de 2", expr: "2^3", prod: "2 \\times 2 \\times 2", ans: 8 },
          { phrase: "le carré de 8", expr: "8^2", prod: "8 \\times 8", ans: 64 },
          { phrase: "le cube de 3", expr: "3^3", prod: "3 \\times 3 \\times 3", ans: 27 },
          { phrase: "le carré de 11", expr: "11^2", prod: "11 \\times 11", ans: 121 }
        ];
        const choice = this.randChoice(items);
        return {
          chapterId: '5N4',
          tier: 1,
          title: "Écrire sous forme de puissance puis calculer",
          statement: `Écrire sous la forme d'une puissance, puis calculer la valeur exacte :\n**Calculer ${choice.phrase} :**`,
          type: "exact",
          answer: String(choice.ans),
          hint1: `« Le carré » correspond à l'exposant 2, « le cube » correspond à l'exposant 3 : $${choice.expr} = ${choice.prod}$.`,
          solution: `1. Écriture : $${choice.expr}$.\n2. Calcul : $${choice.expr} = ${choice.prod} = ${choice.ans}$.`
        };
      }
    } else if (t === 2) {
      // Palier 2 : Guidé (Table des carrés de 0 à 12, retrouver le nombre positif dont le carré est donné, priorités opératoires)
      const subType = this.randChoice([
        'carre_1_a_12',
        'retrouver_nombre_carre',
        'priorite_carre_somme',
        'priorite_puiss2_3'
      ]);

      if (subType === 'carre_1_a_12') {
        // Compléter la table des carrés de 0 à 12
        const n = this.randInt(0, 12);
        const ans = n * n;
        return {
          chapterId: '5N4',
          tier: 2,
          title: "Table des carrés de 0 à 12 (à connaître par cœur)",
          statement: `Calculer de tête la valeur exacte du carré de $${n}$ :\n$$C = ${n}^2$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Multiplie $${n}$ par lui-même : $${n} \\times ${n}$.`,
          solution: `D'après la table des carrés de 0 à 12 :\n$$${n}^2 = ${n} \\times ${n} = ${ans}$$`
        };
      } else if (subType === 'retrouver_nombre_carre') {
        // Ex 4.2 de la fiche : Retrouver le nombre positif dont le carré est 36, 64, 81, 121, 144
        const cases = [
          { sq: 36, ans: 6 },
          { sq: 64, ans: 8 },
          { sq: 81, ans: 9 },
          { sq: 121, ans: 11 },
          { sq: 144, ans: 12 },
          { sq: 25, ans: 5 },
          { sq: 49, ans: 7 },
          { sq: 100, ans: 10 },
          { sq: 16, ans: 4 },
          { sq: 9, ans: 3 },
          { sq: 4, ans: 2 }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 2,
          title: "Retrouver le nombre positif dont le carré est donné",
          statement: `Retrouver le nombre positif $x$ dont le carré est $${item.sq}$ :\n$$x^2 = ${item.sq} \\implies x = \\dots$$`,
          type: "exact",
          answer: String(item.ans),
          hint1: `Quel nombre positif multiplié par lui-même donne $${item.sq}$ ? Regarde la table des carrés de 0 à 12.`,
          solution: `Comme $${item.ans} \\times ${item.ans} = ${item.sq}$, le nombre positif cherché est :\n$$x = ${item.ans}$$`
        };
      } else if (subType === 'priorite_carre_somme') {
        const a = this.randInt(2, 9);
        const b = this.randInt(2, 6);
        const ans = a + b * b;
        return {
          chapterId: '5N4',
          tier: 2,
          title: "Priorités opératoires avec les puissances : a + b²",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$E = ${a} + ${b}^2$$`,
          type: "exact",
          answer: String(ans),
          hint1: `La puissance est prioritaire sur l'addition : calcule d'abord $${b}^2 = ${b * b}$, puis additionne $${a}$.`,
          solution: `1. Puissance prioritaire : $${b}^2 = ${b * b}$.\n2. Somme : $E = ${a} + ${b * b} = ${ans}$.`
        };
      } else {
        const k = this.randInt(2, 5);
        const base = this.randInt(2, 5);
        const exp = this.randChoice([2, 3]);
        const pVal = Math.pow(base, exp);
        const ans = k * pVal;
        return {
          chapterId: '5N4',
          tier: 2,
          title: "Priorités : produit avec un carré ou un cube",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$P = ${k} \\times ${base}^${exp}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Attention : la puissance s'applique avant la multiplication ! Calcule d'abord $${base}^${exp} = ${pVal}$, puis multiplie par $${k}$.`,
          solution: `$$P = ${k} \\times ${base}^${exp} = ${k} \\times ${pVal} = ${ans}$$`
        };
      }
    } else if (t === 3) {
      // Palier 3 : Approfondissement (Fiche Ex 5 : Comparaisons avec <, >, =, Vrai ou Faux justifié par le calcul, calculs combinés)
      const subType = this.randChoice([
        'comparaison_puissances',
        'vrai_faux_puissances',
        'calcul_combine_puissances'
      ]);

      if (subType === 'comparaison_puissances') {
        // Comparaisons avec des exposants 2 ou 3 uniquement.
        const cases = [
          { leftExpr: '2^3', leftVal: 8, rightExpr: '3^2', rightVal: 9, comp: '<' },
          { leftExpr: '4^2', leftVal: 16, rightExpr: '2 \\times 8', rightVal: 16, comp: '=' },
          { leftExpr: '5^2', leftVal: 25, rightExpr: '2 \\times 5', rightVal: 10, comp: '>' },
          { leftExpr: '10^2', leftVal: 100, rightExpr: '100', rightVal: 100, comp: '=' },
          { leftExpr: '6^2', leftVal: 36, rightExpr: '6 \\times 2', rightVal: 12, comp: '>' },
          { leftExpr: '3^3', leftVal: 27, rightExpr: '3 \\times 3', rightVal: 9, comp: '>' },
          { leftExpr: '4^3', leftVal: 64, rightExpr: '8^2', rightVal: 64, comp: '=' },
          { leftExpr: '1^3', leftVal: 1, rightExpr: '1^2', rightVal: 1, comp: '=' }
        ];
        // Cas paramétrés : pièges « carré = double », « cube = triple », carré d'un décimal comparé à ce décimal,
        // 10² et 10³ (nombre de zéros), carré et cube d'un même nombre.
        const rn = (a, b) => this.randInt(a, b), F = x => this._h5_n(x);
        const cmp = (l, r) => (l < r ? '<' : l > r ? '>' : '=');
        const mk = (le, lv, re, rv) => (this.randInt(0, 1)
          ? { leftExpr: le, leftVal: F(lv), rightExpr: re, rightVal: F(rv), comp: cmp(lv, rv) }
          : { leftExpr: re, leftVal: F(rv), rightExpr: le, rightVal: F(lv), comp: cmp(rv, lv) });
        const gen = [
          () => cases[rn(0, cases.length - 1)],
          () => { const a = rn(2, 7), b = rn(2, 7), n = rn(2, 3), m = rn(2, 3); return mk(`${a}^${n}`, a ** n, `${b}^${m}`, b ** m); },
          () => { const a = rn(2, 12); return mk(`${a}^2`, a * a, `2 \\times ${a}`, 2 * a); },
          () => { const a = rn(2, 6); return mk(`${a}^3`, a ** 3, `3 \\times ${a}`, 3 * a); },
          () => { const k = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]); return mk(`${F(k / 10)}^2`, k * k / 100, F(k / 10), k / 10); },
          () => { const n = rn(2, 3), z = n + rn(-1, 1); return mk(`10^${n}`, 10 ** n, F(10 ** z), 10 ** z); },
          () => { const a = rn(0, 6); return mk(`${a}^2`, a * a, `${a}^3`, a ** 3); }
        ];
        const item = this.randChoice(gen)();
        const correctSymbol = item.comp === '<' ? '$<$' : (item.comp === '>' ? '$>$' : '$=$');
        const opts = ['$<$', '$>$', '$=$'];
        return {
          chapterId: '5N4',
          tier: 3,
          title: "Comparer deux puissances avec <, > ou =",
          statement: `Comparer les deux nombres suivants. Choisir le bon symbole pour compléter :\n$$${item.leftExpr} \\dots ${item.rightExpr}$$`,
          type: "mcq",
          options: opts,
          answer: correctSymbol,
          correctIndex: opts.indexOf(correctSymbol),
          hint1: `Calcule la valeur de gauche ($${item.leftExpr}$) et la valeur de droite ($${item.rightExpr}$) séparément.`,
          solution: `1. Membre de gauche : $${item.leftExpr} = ${item.leftVal}$.\n2. Membre de droite : $${item.rightExpr} = ${item.rightVal}$.\nComme $${item.leftVal} ${item.comp} ${item.rightVal}$, on a : **$${item.leftExpr} ${item.comp} ${item.rightExpr}$**.`
        };
      } else if (subType === 'vrai_faux_puissances') {
        // Ex 5.2 de la fiche : Vrai ou Faux ? Justifier par un calcul :
        // 1: 2^3 = 6 (Faux, 2^3 = 8)
        // 2: 0^2 = 0 (Vrai, 0 x 0 = 0)
        // 3: Le carré de 8 est égal au double de 8 (Faux, 8^2 = 64 != 16)
        const cases = [
          {
            aff: "« $2^3 = 6$ »",
            ans: "faux",
            just: "$2^3 = 2 \\times 2 \\times 2 = 8 \\neq 6$ (on ne multiplie pas la base par l'exposant !)."
          },
          {
            aff: "« $0^2 = 0$ »",
            ans: "vrai",
            just: "$0^2 = 0 \\times 0 = 0$."
          },
          {
            aff: "« Le carré de 8 est égal au double de 8 »",
            ans: "faux",
            just: "Le carré de 8 vaut $8^2 = 64$, alors que le double de 8 vaut $2 \\times 8 = 16$. Or $64 \\neq 16$."
          },
          {
            aff: "« $10^3 = 1\\,000$ »",
            ans: "vrai",
            just: "$10^3 = 10 \\times 10 \\times 10 = 1\\,000$."
          },
          {
            aff: "« $3^2 = 6$ »",
            ans: "faux",
            just: "$3^2 = 3 \\times 3 = 9 \\neq 6$."
          },
          {
            aff: "« Le cube de 4 vaut 64 »",
            ans: "vrai",
            just: "$4^3 = 4 \\times 4 \\times 4 = 64$."
          }
        ];
        // Affirmations paramétrées (vraies ou fausses selon les valeurs tirées) ; les fausses
        // reprennent les erreurs typiques : base × exposant, carré pris pour le double, zéros mal comptés.
        const rn = (a, b) => this.randInt(a, b), F = x => this._h5_n(x);
        const vf = (aff, ok, just) => ({ aff, ans: ok ? 'vrai' : 'faux', just });
        const gen = [
          () => cases[rn(0, cases.length - 1)],
          () => { const a = rn(2, 6), n = rn(2, 3), w = this.randInt(0, 1) ? a ** n : a * n;
            return vf(`$${a}^${n} = ${F(w)}$`, w === a ** n, `$${a}^${n} = ${Array(n).fill(a).join(' \\times ')} = ${F(a ** n)}$${w === a ** n ? '' : ` et non $${a} \\times ${n} = ${F(a * n)}$`}.`); },
          () => { const a = rn(3, 12), w = this.randInt(0, 1) ? a * a : 2 * a;
            return vf(`Le carré de ${a} est égal à ${F(w)}`, w === a * a, `Le carré de ${a} vaut $${a}^2 = ${a} \\times ${a} = ${F(a * a)}$${w === a * a ? '' : ` ; $${F(2 * a)}$ est le double de ${a}`}.`); },
          () => { const n = rn(2, 3), z = n + this.randChoice([0, 0, -1, 1]);
            return vf(`$10^${n} = ${F(10 ** z)}$`, z === n, `$10^${n}$ s'écrit avec un 1 suivi de ${n} zéros : $10^${n} = ${F(10 ** n)}$.`); },
          () => { const a = rn(0, 1), e = rn(2, 3), w = this.randChoice([0, 1, e]);
            return vf(`$${a}^${e} = ${w}$`, w === a ** e, `$${a}^${e} = ${Array(e).fill(a).join(' \\times ')} = ${a ** e}$.`); },
          () => { const a = rn(2, 5), w = this.randInt(0, 1) ? a ** 3 : 3 * a;
            return vf(`Le cube de ${a} vaut ${F(w)}`, w === a ** 3, `Le cube de ${a} vaut $${a}^3 = ${a} \\times ${a} \\times ${a} = ${F(a ** 3)}$.`); }
        ];
        const item = this.randChoice(gen)();
        const correctText = item.ans === 'vrai' ? 'Vrai' : 'Faux';
        const opts = ['Vrai', 'Faux'];
        return {
          chapterId: '5N4',
          tier: 3,
          title: "Vrai ou Faux ? (Justification par le calcul)",
          statement: `L'affirmation suivante est-elle vraie ou fausse ?\n> **« ${item.aff.replace(/^« | »$/g, '')} »**`,
          type: "mcq",
          options: opts,
          answer: correctText,
          correctIndex: opts.indexOf(correctText),
          hint1: "Effectue le calcul exact au brouillon avant de répondre.",
          solution: `L'affirmation est **${item.ans === 'vrai' ? 'VRAIE' : 'FAUSSE'}**.\n*Justification* : ${item.just}`
        };
      } else {
        // Calculs combinés de carrés et de cubes
        const cases = [
          { expr: '2^3 + 3^2', step: '8 + 9', ans: 17 },
          { expr: '5^2 - 4^2', step: '25 - 16', ans: 9 },
          { expr: '2^3 \\times 5 - 10', step: '8 \\times 5 - 10 = 40 - 10', ans: 30 },
          { expr: '3^3 - 4^2', step: '27 - 16', ans: 11 },
          { expr: '10^2 - 6^2', step: '100 - 36', ans: 64 },
          { expr: '2^3 + 5^2', step: '8 + 25', ans: 33 }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 3,
          title: "Calcul combiné avec des puissances",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$C = ${item.expr}$$`,
          type: "exact",
          answer: String(item.ans),
          hint1: "Calcule chaque puissance en priorité, puis effectue les multiplications/additions/soustractions.",
          solution: `1. Calcul des puissances : $${item.step}$.\n2. Résultat final : $$C = ${item.ans}$$`
        };
      }
    } else {
      // Palier 4 : Défi / Enchaînements complexes avec puissances et priorités opératoires
      const subType = this.randChoice([
        'priorite_parentheses_carre',
        'priorite_double_produit',
        'priorite_quotient_fraction',
        'priorite_imbriquee'
      ]);

      if (subType === 'priorite_parentheses_carre') {
        const cases = [
          {
            expr: '(15 - 3^2)^2 + 2 \\times 4^2',
            ans: 68,
            steps: [
              "Puissance intérieure : $3^2 = 9$.",
              "Parenthèses : $15 - 9 = 6$.",
              "Puissances : $6^2 = 36$ et $4^2 = 16$.",
              "Multiplication : $2 \\times 16 = 32$.",
              "Addition finale : $36 + 32 = 68$."
            ]
          },
          {
            expr: '(10 - 2^3)^3 + 5 \\times 3^2',
            ans: 53,
            steps: [
              "Puissance intérieure : $2^3 = 8$.",
              "Parenthèses : $10 - 8 = 2$.",
              "Puissances : $2^3 = 8$ et $3^2 = 9$.",
              "Multiplication : $5 \\times 9 = 45$.",
              "Addition finale : $8 + 45 = 53$."
            ]
          },
          {
            expr: '4 \\times (2 + 3)^2 - 3 \\times 2^3',
            ans: 76,
            steps: [
              "Parenthèses : $2 + 3 = 5$.",
              "Puissances : $5^2 = 25$ et $2^3 = 8$.",
              "Multiplications : $4 \\times 25 = 100$ et $3 \\times 8 = 24$.",
              "Soustraction finale : $100 - 24 = 76$."
            ]
          },
          {
            expr: '(7 - 2^2)^3 - 2 \\times 3^2',
            ans: 9,
            steps: [
              "Puissance intérieure : $2^2 = 4$.",
              "Parenthèses : $7 - 4 = 3$.",
              "Puissances : $3^3 = 27$ et $3^2 = 9$.",
              "Multiplication : $2 \\times 9 = 18$.",
              "Soustraction finale : $27 - 18 = 9$."
            ]
          }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 4,
          title: "Priorités opératoires : parenthèses et puissances",
          statement: `Calculer la valeur exacte de l'expression suivante en respectant scrupuleusement les priorités opératoires :\n$$A = ${item.expr}$$`,
          type: "exact",
          answer: String(item.ans),
          hint1: "Rappel des priorités : 1) Parenthèses (en calculant les puissances à l'intérieur), 2) Puissances extérieures, 3) Multiplications, 4) Additions/Soustractions.",
          solution: `Détail étape par étape :\n${item.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}\n**Résultat final : $A = ${item.ans}$**`
        };
      } else if (subType === 'priorite_double_produit') {
        const cases = [
          {
            expr: '7 \\times 2^3 - 3 \\times 4^2',
            ans: 8,
            steps: "1. Puissances prioritaires : $2^3 = 8$ et $4^2 = 16$.\n2. Multiplications : $7 \\times 8 = 56$ et $3 \\times 16 = 48$.\n3. Soustraction : $56 - 48 = 8$."
          },
          {
            expr: '4 \\times 3^3 - 2 \\times 5^2',
            ans: 58,
            steps: "1. Puissances prioritaires : $3^3 = 27$ et $5^2 = 25$.\n2. Multiplications : $4 \\times 27 = 108$ et $2 \\times 25 = 50$.\n3. Soustraction : $108 - 50 = 58$."
          },
          {
            expr: '2^3 \\times 3^2 - 4 \\times 2^3',
            ans: 40,
            steps: "1. Puissances prioritaires : $2^3 = 8$ et $3^2 = 9$.\n2. Multiplications : $8 \\times 9 = 72$ et $4 \\times 8 = 32$.\n3. Soustraction : $72 - 32 = 40$."
          },
          {
            expr: '7 \\times 2^3 + 3 \\times 4^2',
            ans: 104,
            steps: "1. Puissances prioritaires : $2^3 = 8$ et $4^2 = 16$.\n2. Multiplications : $7 \\times 8 = 56$ et $3 \\times 16 = 48$.\n3. Addition : $56 + 48 = 104$."
          },
          {
            expr: '10^3 - 4 \\times 5^3',
            ans: 500,
            steps: "1. Puissances prioritaires : $10^3 = 1\\,000$ et $5^3 = 125$.\n2. Multiplication : $4 \\times 125 = 500$.\n3. Soustraction : $1\\,000 - 500 = 500$."
          },
          {
            expr: '3 \\times 10^2 - 2 \\times 4^3',
            ans: 172,
            steps: "1. Puissances prioritaires : $10^2 = 100$ et $4^3 = 64$.\n2. Multiplications : $3 \\times 100 = 300$ et $2 \\times 64 = 128$.\n3. Soustraction : $300 - 128 = 172$."
          }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 4,
          title: "Priorités opératoires : produits de puissances",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$B = ${item.expr}$$`,
          type: "exact",
          answer: String(item.ans),
          hint1: "Calcule d'abord TOUTES les puissances, puis effectue les multiplications, et termine par la soustraction ou l'addition.",
          solution: `${item.steps}\n**Résultat final : $B = ${item.ans}$**`
        };
      } else if (subType === 'priorite_quotient_fraction') {
        const cases = [
          {
            expr: '\\frac{6^2 + 8^2}{5 \\times 2^2}',
            ans: 5,
            steps: "$$C = \\frac{6^2 + 8^2}{5 \\times 2^2} = \\frac{36 + 64}{5 \\times 4} = \\frac{100}{20} = 5$$"
          },
          {
            expr: '\\frac{5^2 - 3^2}{2^3}',
            ans: 2,
            steps: "$$C = \\frac{5^2 - 3^2}{2^3} = \\frac{25 - 9}{8} = \\frac{16}{8} = 2$$"
          },
          {
            expr: '\\frac{10^2 - 4^3}{3 \\times 2^2}',
            ans: 3,
            steps: "$$C = \\frac{10^2 - 4^3}{3 \\times 2^2} = \\frac{100 - 64}{3 \\times 4} = \\frac{36}{12} = 3$$"
          },
          {
            expr: '\\frac{7^2 - 1}{4^2}',
            ans: 3,
            steps: "$$C = \\frac{7^2 - 1}{4^2} = \\frac{49 - 1}{16} = \\frac{48}{16} = 3$$"
          },
          {
            expr: '\\frac{9^2 - 1}{2 \\times 5}',
            ans: 8,
            steps: "$$C = \\frac{9^2 - 1}{2 \\times 5} = \\frac{81 - 1}{10} = \\frac{80}{10} = 8$$"
          },
          {
            expr: '\\frac{4^3 - 4}{2 \\times 3}',
            ans: 10,
            steps: "$$C = \\frac{4^3 - 4}{2 \\times 3} = \\frac{64 - 4}{6} = \\frac{60}{6} = 10$$"
          }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 4,
          title: "Écriture fractionnaire et puissances",
          statement: `Calculer la valeur exacte du quotient suivant :\n$$C = ${item.expr}$$`,
          type: "exact",
          answer: String(item.ans),
          hint1: "Le trait de fraction agit comme des parenthèses : calcule en gardant la fraction entière à chaque étape.",
          solution: `${item.steps}\n**Résultat final : $C = ${item.ans}$**`
        };
      } else {
        const cases = [
          {
            expr: '100 - 2 \\times (5^2 - 3^2) + 3 \\times 2^3',
            ans: 92,
            steps: "1. Parenthèses : $(5^2 - 3^2) = (25 - 9) = 16$.\n2. Puissance isolée : $2^3 = 8$.\n3. Multiplications : $2 \\times 16 = 32$ et $3 \\times 8 = 24$.\n4. Calcul de gauche à droite : $100 - 32 + 24 = 68 + 24 = 92$."
          },
          {
            expr: '4 \\times (4^2 - 2^3) - (3^2 - 2^2)^2',
            ans: 7,
            steps: "1. Première parenthèse : $4^2 - 2^3 = 16 - 8 = 8$.\n2. Seconde parenthèse : $3^2 - 2^2 = 9 - 4 = 5$, puis au carré : $5^2 = 25$.\n3. Multiplication : $4 \\times 8 = 32$.\n4. Soustraction : $32 - 25 = 7$."
          },
          {
            expr: '(4^2 - 6) \\times (3^3 - 5^2)',
            ans: 20,
            steps: "1. Première parenthèse : $4^2 - 6 = 16 - 6 = 10$.\n2. Deuxième parenthèse : $3^3 - 5^2 = 27 - 25 = 2$.\n3. Multiplication : $10 \\times 2 = 20$."
          },
          {
            expr: '2 \\times (11^2 - 10^2) - 3 \\times 2^3',
            ans: 18,
            steps: "1. Parenthèses : $11^2 - 10^2 = 121 - 100 = 21$.\n2. Puissance isolée : $2^3 = 8$.\n3. Multiplications : $2 \\times 21 = 42$ et $3 \\times 8 = 24$.\n4. Soustraction : $42 - 24 = 18$."
          },
          {
            expr: '5 \\times (2^3 + 1) - 2 \\times (3^2 + 1)',
            ans: 25,
            steps: "1. Parenthèses : $(2^3 + 1) = (8 + 1) = 9$ et $(3^2 + 1) = (9 + 1) = 10$.\n2. Multiplications : $5 \\times 9 = 45$ et $2 \\times 10 = 20$.\n3. Soustraction : $45 - 20 = 25$."
          },
          {
            expr: '(10^2 - 6^2) \\div (2^3 - 4) + 5^2',
            ans: 41,
            steps: "1. Parenthèses : $10^2 - 6^2 = 100 - 36 = 64$ et $2^3 - 4 = 8 - 4 = 4$.\n2. Division prioritaire : $64 \\div 4 = 16$.\n3. Puissance : $5^2 = 25$.\n4. Addition : $16 + 25 = 41$."
          }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5N4',
          tier: 4,
          title: "Enchaînement complexe avec puissances et parenthèses",
          statement: `Calculer la valeur exacte de l'expression suivante :\n$$D = ${item.expr}$$`,
          type: "exact",
          answer: String(item.ans),
          hint1: "Respecte l'ordre : 1) Parenthèses, 2) Puissances, 3) Multiplications et Divisions, 4) Additions et Soustractions de gauche à droite.",
          solution: `${item.steps}\n**Résultat final : $D = ${item.ans}$**`
        };
      }
    }
  },
_h5_cfg5N4() {
    const DEF = "**Définition** : $a^2 = a \\times a$ se lit « $a$ au carré » et $a^3 = a \\times a \\times a$ se lit « $a$ au cube » ; $a$ est la base, le petit nombre écrit en haut à droite est l'exposant.";
    const PRI = "**Priorités** : on calcule d'abord les parenthèses, puis les **carrés et les cubes**, puis les multiplications et divisions, enfin les additions et soustractions.";
    return {
      old: [3, 3, 2, 2],
      ban: /seule puissance/,
      force1: /Retrouver le nombre positif|Vrai ou Faux/,
      h1: [
        [/Écrire sous forme de puissance puis calculer/, "« Le carré » correspond à l'exposant 2 et « le cube » à l'exposant 3 : écris la multiplication répétée."],
        [/Carrés et cubes à connaître/, "Écris le produit de facteurs égaux, puis calcule-le."],
        [/Calcul de base/, "Écris la multiplication répétée correspondant à la puissance, puis calcule-la de proche en proche."],
        [/exposant/, "L'exposant est le petit nombre écrit en haut à droite."],
        [/base/, "La base est le nombre qui est multiplié par lui-même."],
        [/Table des carrés/, "Multiplie le nombre par lui-même (table de multiplication)."],
        [/Retrouver le nombre positif/, "Parcours mentalement la table des carrés : quel nombre, multiplié par lui-même, donne le nombre de l'énoncé ?"],
        [/produit avec un carré ou un cube/, "Calcule d'abord la puissance, puis effectue la multiplication."],
        [/a \+ b²/, "Calcule d'abord le carré, puis effectue l'addition."],
        [/Calcul combiné/, "Calcule chaque puissance séparément, puis effectue l'opération qui les relie."],
        [/Comparer deux puissances/, "Calcule séparément chacun des deux membres, puis compare les résultats."],
        [/Vrai ou Faux/, "Effectue le calcul au brouillon en écrivant la multiplication répétée, puis compare avec l'affirmation."],
        [/produits de puissances/, "Calcule d'abord toutes les puissances, puis les multiplications, et termine par l'addition ou la soustraction."],
        [/parenthèses et puissances/, "Commence par les parenthèses, élève ensuite au carré, puis calcule les autres puissances avant les multiplications."],
        [/Enchaînement complexe/, "Calcule le contenu de chaque parenthèse (puissances d'abord), puis termine en respectant les priorités."],
        [/Écriture fractionnaire/, "Calcule séparément le numérateur et le dénominateur, puis divise."]
      ],
      h2: [
        [/Retrouver le nombre positif|Table des carrés/, "**Carré d'un nombre** : $a^2 = a \\times a$. Les carrés des entiers jusqu'à douze sont à connaître par cœur (on les retrouve grâce aux tables de multiplication)."],
        [/Carrés et cubes à connaître/, "Dans le produit écrit à l'indice 1 : si un facteur vaut $0$, le produit vaut $0$ ; multiplier par $1$ ne change pas un nombre ; multiplier par $10$ ajoute un zéro à droite d'un entier."],
        [/Priorités|Calcul combiné|Enchaînement|fractionnaire/, PRI]
      ],
      h2def: [DEF, DEF, DEF, PRI],
      f: {
        1: ['carre_cube_calc', 'ecrire_carre_cube'],
        2: ['ecrire_carre_cube', 'decimal_carre', 'aire_carre', 'cube_volume'],
        3: ['carre_ou_cube', 'valeur_litterale', 'somme_carres', 'encadrer_carre', 'decimal_carre'],
        4: ['cubes', 'encadrer_carre', 'parentheses_puissance', 'decimal_cube', 'deux_ecritures', 'papl']
      }
    };
  },
_h5_gen5N4(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const DEF = "**Définition** : $a^2 = a \\times a$ (« $a$ au carré ») et $a^3 = a \\times a \\times a$ (« $a$ au cube »).";
    const rep = (a, n) => Array(n).fill(a).join(' \\times ');
    const virgule2 = k => `Calcule $${k} \\times ${k}$ sans la virgule, puis place la virgule : le résultat a deux chiffres après la virgule.`;
    const virgule3 = k => `Calcule $${k} \\times ${k} \\times ${k}$ sans la virgule, puis place la virgule : le résultat a trois chiffres après la virgule.`;
    if (fam === 'papl') fam = this.randChoice(['doublement', 'triplement', 'seuil_puissance']); // exposant général : approfondissement, palier 4 seulement
    if (fam === 'carre_cube_calc') {
      const cube = R(0, 2) === 0, a = cube ? this.randChoice([0, 1, 2, 3, 4, 5, 10]) : R(0, 12), n = cube ? 3 : 2, v = a ** n;
      return this._h5_q({
        title: cube ? 'Calculer un cube' : 'Calculer un carré',
        statement: `Calculer :\n$$${a}^{${n}}$$`,
        answer: String(v),
        hint1: `Écris $${a}^{${n}}$ comme un produit de $${n}$ facteurs égaux à $${a}$.`,
        hint2: DEF + " Attention : on ne multiplie pas le nombre par l'exposant.",
        solution: `**Étape 1** : $${a}^{${n}} = ${rep(a, n)}$.\n${cube ? `**Étape 2** : de proche en proche : $${a} \\times ${a} = ${a * a}$, puis $${a * a} \\times ${a} = ${N(v)}$.\n` : ''}**Conclusion** : $${a}^{${n}} = ${N(v)}$.`,
        _v: { k: '5N4.pow', a, n }
      });
    }
    if (fam === 'ecrire_carre_cube') {
      const cube = R(0, 2) === 0, b = cube ? this.randChoice([2, 3, 4, 5, 10]) : R(2, 12), n = cube ? 3 : 2, v = b ** n;
      return this._h5_q({
        title: cube ? 'Écrire un nombre comme un cube' : 'Écrire un nombre comme un carré',
        statement: `Compléter avec le nombre positif $x$ :\n$$${N(v)} = x^{${n}}$$`,
        answer: String(b),
        hint1: `Cherche le nombre positif $x$ tel que $${cube ? 'x \\times x \\times x' : 'x \\times x'} = ${N(v)}$.`,
        hint2: cube ? `Essaie des valeurs de $x$ : calcule $x^3$ et compare le résultat à $${N(v)}$.` : `Récite la table des carrés jusqu'à trouver $${N(v)}$.`,
        solution: `**Étape 1** : $${rep(b, n)} = ${N(v)}$.\n**Conclusion** : $${N(v)} = ${b}^{${n}}$, donc $x = ${b}$.`,
        _v: cube ? { k: '5N4.cbrt', V: v } : { k: '5N4.side', A: v }
      });
    }
    if (fam === 'decimal_carre') {
      const k = this.randChoice([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]), a = k / 10, v = k * k / 100;
      return this._h5_q({
        title: "Carré d'un nombre décimal",
        statement: `Calculer :\n$$${N(a)}^2$$`,
        answer: this._h5_a(v),
        hint1: `Écris le produit $${N(a)} \\times ${N(a)}$.`,
        hint2: virgule2(k),
        solution: `**Étape 1** : $${N(a)}^2 = ${N(a)} \\times ${N(a)}$.\n**Étape 2** : $${k} \\times ${k} = ${k * k}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a deux.\n**Conclusion** : $${N(a)}^2 = ${N(v)}$.`,
        _v: { k: '5N4.decp', K: k, n: 2 }
      });
    }
    if (fam === 'decimal_cube') {
      const k = this.randChoice([1, 2, 3, 4, 5, 6, 11, 12, 15]), a = k / 10, v = k * k * k / 1000;
      return this._h5_q({
        title: "Cube d'un nombre décimal",
        statement: `Calculer :\n$$${N(a)}^3$$`,
        answer: this._h5_a(v),
        hint1: `Écris le produit $${N(a)} \\times ${N(a)} \\times ${N(a)}$.`,
        hint2: virgule3(k),
        solution: `**Étape 1** : $${N(a)}^3 = ${rep(N(a), 3)}$.\n**Étape 2** : $${rep(k, 3)} = ${N(k * k * k)}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a trois.\n**Conclusion** : $${N(a)}^3 = ${N(v)}$.`,
        _v: { k: '5N4.decp', K: k, n: 3 }
      });
    }
    if (fam === 'carre_ou_cube') {
      const T = { carre: [4, 9, 16, 25, 36, 49, 81, 100, 121, 144], cube: [8, 27, 125, 216, 1000], deux: [64], aucun: [12, 18, 20, 30, 32, 45, 50, 60, 72, 80, 90, 150] };
      const n = this.randChoice(T[this.randChoice(['carre', 'carre', 'cube', 'cube', 'aucun', 'aucun', 'deux'])]);
      let s = 0; while ((s + 1) ** 2 <= n) s++;
      let c = 0; while ((c + 1) ** 3 <= n) c++;
      const isC = s * s === n, isK = c ** 3 === n;
      const lc = isC ? `$${N(n)} = ${s}^2$ : c'est un carré.` : `$${s}^2 = ${N(s * s)}$ et $${s + 1}^2 = ${N((s + 1) ** 2)}$ : $${N(n)}$ est strictement compris entre deux carrés consécutifs, ce n'est pas le carré d'un entier.`;
      const lk = isK ? `$${N(n)} = ${c}^3$ : c'est un cube.` : `$${c}^3 = ${N(c ** 3)}$ et $${c + 1}^3 = ${N((c + 1) ** 3)}$ : $${N(n)}$ est strictement compris entre deux cubes consécutifs, ce n'est pas le cube d'un entier.`;
      const O = ['Un carré seulement', 'Un cube seulement', 'À la fois un carré et un cube', 'Ni un carré, ni un cube'];
      const good = isC && isK ? O[2] : isC ? O[0] : isK ? O[1] : O[3];
      return this._h5_mcq({
        title: 'Un carré, un cube, ou les deux ?',
        statement: `Le nombre $${N(n)}$ est-il le carré d'un nombre entier, le cube d'un nombre entier, les deux, ou aucun des deux ?`,
        hint1: 'Récite la liste des carrés de 0 à 12, puis calcule les cubes de 2, 3, 4, 5, 6 et 10.',
        hint2: `Essaie d'écrire $${N(n)}$ comme un produit de deux facteurs égaux, puis comme un produit de trois facteurs égaux.`,
        solution: `**Étape 1** : ${lc}\n**Étape 2** : ${lk}\n**Conclusion** : ${good.charAt(0).toLowerCase() + good.slice(1)}.`,
        _v: { k: '5N4.ccq', n }
      }, good, O.filter(o => o !== good), 4);
    }
    if (fam === 'valeur_litterale') {
      const n = R(0, 2) === 0 ? 3 : 2, a = R(2, 5), x = n === 3 ? R(2, 4) : R(2, 6), p = x ** n, s = R(0, 1) ? 1 : -1;
      let c; do { c = R(1, 9); } while (a * p + s * c <= 0);
      const v = a * p + s * c, op = s > 0 ? '+' : '-';
      return this._h5_q({
        title: "Valeur d'une expression avec un carré ou un cube",
        statement: `Calculer la valeur de l'expression suivante pour $x = ${x}$ :\n$$A = ${a}x^{${n}} ${op} ${c}$$`,
        answer: String(v),
        hint1: `Remplace $x$ par $${x}$ : la puissance se calcule avant la multiplication.`,
        hint2: `$${x}^{${n}} = ${p}$ : il reste à multiplier par $${a}$, puis à ${s > 0 ? 'ajouter' : 'soustraire'} $${c}$.`,
        solution: `**Étape 1** : on remplace $x$ par $${x}$ : $A = ${a} \\times ${x}^{${n}} ${op} ${c}$.\n**Étape 2** : la puissance d'abord : $${x}^{${n}} = ${p}$.\n**Étape 3** : $A = ${a} \\times ${p} ${op} ${c} = ${a * p} ${op} ${c} = ${N(v)}$.\n**Conclusion** : $A = ${N(v)}$.`,
        _v: { k: '5N4.litt', a, x, n, c, s }
      });
    }
    if (fam === 'parentheses_puissance') {
      const a = R(2, 5), b = R(2, 5), par = R(0, 1) === 1;
      let c; do { c = R(1, 9); } while ((par ? (a * b) ** 2 : a * b * b) - c <= 0);
      const v = (par ? (a * b) ** 2 : a * b * b) - c;
      return this._h5_q({
        title: 'Priorités : carré et parenthèses',
        statement: `Calculer :\n$$E = ${par ? `(${a} \\times ${b})^2` : `${a} \\times ${b}^2`} - ${c}$$`,
        answer: String(v),
        hint1: par ? 'Les parenthèses d\'abord : calcule le produit, puis élève le résultat au carré.' : `Le carré d'abord : il ne porte que sur $${b}$, pas sur le produit.`,
        hint2: par ? `$${a} \\times ${b} = ${a * b}$ : il reste à élever ce nombre au carré, puis à soustraire $${c}$.` : `$${b}^2 = ${b * b}$ : il reste à multiplier par $${a}$, puis à soustraire $${c}$.`,
        solution: par
          ? `**Étape 1** : parenthèses : $${a} \\times ${b} = ${a * b}$.\n**Étape 2** : carré : $${a * b}^2 = ${N((a * b) ** 2)}$.\n**Étape 3** : $E = ${N((a * b) ** 2)} - ${c} = ${N(v)}$.\n**Conclusion** : $E = ${N(v)}$.`
          : `**Étape 1** : carré : $${b}^2 = ${b * b}$.\n**Étape 2** : produit : $${a} \\times ${b * b} = ${a * b * b}$.\n**Étape 3** : $E = ${a * b * b} - ${c} = ${N(v)}$.\n**Conclusion** : $E = ${N(v)}$.`,
        _v: { k: '5N4.par', a, b, c, p: par }
      });
    }
    if (fam === 'deux_ecritures') {
      const [v, s, c] = this.randChoice([[64, 8, 4], [729, 27, 9], [4096, 64, 16]]), askY = R(0, 1) === 1, V = N(v), L = askY ? 'y' : 'x';
      return this._h5_q({
        title: 'Un nombre à la fois carré et cube',
        statement: askY ? `Compléter avec le nombre positif $y$ :\n$$${V} = ${s}^2 = y^3$$` : `Compléter avec le nombre positif $x$ :\n$$${V} = x^2 = ${c}^3$$`,
        answer: String(askY ? c : s),
        hint1: `Cherche le nombre positif $${L}$ tel que $${askY ? 'y \\times y \\times y' : 'x \\times x'} = ${V}$.`,
        hint2: `Essaie des valeurs de $${L}$ : calcule $${L}^${askY ? 3 : 2}$, puis augmente ou diminue $${L}$ selon le résultat.`,
        solution: `**Étape 1** : $${s} \\times ${s} = ${V}$, donc $${V} = ${s}^2$.\n**Étape 2** : $${c} \\times ${c} \\times ${c} = ${V}$, donc $${V} = ${c}^3$.\n**Conclusion** : $${L} = ${askY ? c : s}$.`,
        _v: askY ? { k: '5N4.cbrt', V: v } : { k: '5N4.side', A: v }
      });
    }
    if (fam === 'aire_carre') {
      if (Math.random() < 0.35) {
        const k = this.randChoice([3, 5, 6, 8, 11, 12, 15, 25]), l = k / 10, A = k * k / 100;
        return this._h5_q({
          title: "Aire d'un carré de côté décimal",
          statement: `Un carreau de faïence carré a un côté de $${N(l)}$ dm.\n**Quelle est son aire (en dm²) ?**`,
          answer: this._h5_a(A),
          hint1: "L'aire d'un carré s'obtient en multipliant le côté par lui-même.",
          hint2: virgule2(k),
          solution: `**Étape 1** : $\\mathcal{A} = ${N(l)}^2 = ${N(l)} \\times ${N(l)}$.\n**Étape 2** : $${k} \\times ${k} = ${k * k}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a deux.\n**Conclusion** : $\\mathcal{A} = ${N(A)}$ dm².`,
          _v: { k: '5N4.decp', K: k, n: 2 }
        });
      }
      const c = R(2, 12);
      if (Math.random() < 0.5) return this._h5_q({
        title: "Aire d'un carré",
        statement: `Un carreau de faïence carré a un côté de $${c}$ cm.\n**Quelle est son aire (en cm²) ?**`,
        answer: String(c * c),
        hint1: "L'aire d'un carré s'obtient en multipliant le côté par lui-même.",
        hint2: "**Aire du carré** : $\\mathcal{A} = c \\times c = c^2$.",
        solution: `**Étape 1** : $\\mathcal{A} = ${c}^2 = ${c} \\times ${c}$.\n**Conclusion** : $\\mathcal{A} = ${c * c}$ cm².`,
        _v: { k: '5N4.sq', c }
      });
      return this._h5_q({
        title: "Côté d'un carré d'aire donnée",
        statement: `Un jardin carré a une aire de $${c * c}$ m².\n**Quelle est la longueur de son côté (en m) ?**`,
        answer: String(c),
        hint1: "Cherche le nombre positif qui, multiplié par lui-même, donne l'aire.",
        hint2: "**Aire du carré** : $\\mathcal{A} = c^2$. Les carrés des entiers jusqu'à douze sont à connaître par cœur.",
        solution: `**Étape 1** : on cherche $c$ tel que $c^2 = ${c * c}$.\n**Étape 2** : $${c} \\times ${c} = ${c * c}$.\n**Conclusion** : le côté mesure $${c}$ m.`,
        _v: { k: '5N4.side', A: c * c }
      });
    }
    if (fam === 'cube_volume') {
      if (Math.random() < 0.3) {
        const k = this.randChoice([2, 3, 5, 11, 12, 15]), l = k / 10, V = k * k * k / 1000;
        return this._h5_q({
          title: "Volume d'un cube d'arête décimale",
          statement: `Une boîte a la forme d'un cube d'arête $${N(l)}$ m.\n**Quel est son volume (en m³) ?**`,
          answer: this._h5_a(V),
          hint1: "Le volume d'un cube est le produit de trois facteurs égaux à l'arête.",
          hint2: virgule3(k),
          solution: `**Étape 1** : $V = ${N(l)}^3 = ${rep(N(l), 3)}$.\n**Étape 2** : $${rep(k, 3)} = ${N(k * k * k)}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a trois.\n**Conclusion** : $V = ${N(V)}$ m³.`,
          _v: { k: '5N4.decp', K: k, n: 3 }
        });
      }
      const a = R(2, 6);
      return this._h5_q({
        title: "Volume d'un cube",
        statement: `Un dé géant a la forme d'un cube d'arête $${a}$ dm.\n**Quel est son volume (en dm³) ?**`,
        answer: String(a * a * a),
        hint1: "Le volume d'un cube est le produit de trois facteurs égaux à l'arête.",
        hint2: "**Volume du cube** : $V = a \\times a \\times a = a^3$ (« $a$ au cube »).",
        solution: `**Étape 1** : $V = ${a}^3 = ${a} \\times ${a} \\times ${a}$.\n**Étape 2** : $${a} \\times ${a} = ${a * a}$, puis $${a * a} \\times ${a} = ${a * a * a}$.\n**Conclusion** : $V = ${a * a * a}$ dm³.`,
        _v: { k: '5N4.cube', a }
      });
    }
    if (fam === 'doublement') {
      const n0 = this.randChoice([3, 5, 10, 25, 50]), n = R(3, 6), v = n0 * Math.pow(2, n);
      return this._h5_q({
        title: 'Pour aller plus loin : doublement',
        statement: `Dans une culture, le nombre de bactéries **double toutes les heures**. Au départ, il y en a $${n0}$.\n**Combien y en a-t-il au bout de $${n}$ heures ?**`,
        answer: String(v),
        hint1: `Chaque heure, on multiplie par 2. Au bout de $${n}$ heures, on a multiplié $${n}$ fois par 2.`,
        hint2: "Multiplier $n$ fois de suite par 2 revient à multiplier par $2^n$.",
        solution: `**Étape 1** : nombre de bactéries $= ${n0} \\times 2^{${n}}$.\n**Étape 2** : $2^{${n}} = ${Math.pow(2, n)}$.\n**Étape 3** : $${n0} \\times ${Math.pow(2, n)} = ${N(v)}$.\n**Conclusion** : il y a $${N(v)}$ bactéries.`,
        _v: { k: '5N4.dbl', n0, n, b: 2 }
      });
    }
    if (fam === 'triplement') {
      const n = R(2, 5), v = Math.pow(3, n);
          return this._h5_q({
        title: 'Pour aller plus loin : chaîne de messages',
        statement: `Lundi, Léo envoie un message à 3 amis. Mardi, chacun de ces amis l'envoie à 3 nouvelles personnes, et ainsi de suite chaque jour.\n**Combien de personnes reçoivent le message le ${['', '', 'mardi', 'mercredi', 'jeudi', 'vendredi'][n]} ?** (le ${['', '', 'mardi', 'mercredi', 'jeudi', 'vendredi'][n]} seulement)`,
        answer: String(v),
        hint1: 'Compte jour après jour : le nombre de personnes qui reçoivent le message est multiplié par 3 chaque jour.',
        hint2: "Multiplier plusieurs fois de suite par 3 s'écrit avec une puissance de 3 : $3 \\times 3 \\times \\dots \\times 3 = 3^n$.",
        solution: `**Étape 1** : lundi : $3$ personnes ; chaque jour suivant, on multiplie par 3.\n**Étape 2** : le jour demandé est le $${n}$e jour, donc $3^{${n}} = ${rep(3, n)} = ${v}$.\n**Conclusion** : $${v}$ personnes reçoivent le message ce jour-là.`,
        _v: { k: '5N4.dbl', n0: 1, n, b: 3 }
      });
    }
    if (fam === 'somme_carres') {
      let a, b, c; do { a = R(2, 12); b = R(2, 12); c = R(2, 9); } while (a * a + b * b - c * c <= 0);
      const v = a * a + b * b - c * c;
      return this._h5_q({
        title: 'Calcul avec des carrés',
        statement: `Calculer :\n$$E = ${a}^2 + ${b}^2 - ${c}^2$$`,
        answer: String(v),
        hint1: 'Calcule chacun des trois carrés séparément avant d\'additionner et de soustraire.',
        hint2: "**Priorités** : les carrés se calculent avant les additions et soustractions ; attention, $a^2 + b^2$ n'est pas égal à $(a + b)^2$.",
        solution: `**Étape 1** : $${a}^2 = ${a * a}$, $${b}^2 = ${b * b}$, $${c}^2 = ${c * c}$.\n**Étape 2** : $E = ${a * a} + ${b * b} - ${c * c} = ${v}$.\n**Conclusion** : $E = ${v}$.`,
        _v: { k: '5N4.ssq', a, b, c }
      });
    }
    if (fam === 'encadrer_carre') {
      const n = t === 3 ? R(3, 8) : R(8, 11), X = R(n * n + 1, (n + 1) * (n + 1) - 1);
      return this._h5_q({
        title: 'Encadrer par deux carrés consécutifs',
        statement: `Trouver l'entier $n$ tel que :\n$$n^2 < ${X} < (n + 1)^2$$`,
        answer: String(n),
        hint1: `Récite la liste des carrés et cherche les deux carrés consécutifs entre lesquels se trouve $${X}$.`,
        hint2: "**Carrés consécutifs** : si $n^2 < X < (n + 1)^2$, alors $X$ est compris entre deux carrés consécutifs. Les carrés des entiers jusqu'à douze sont à connaître par cœur.",
        solution: `**Étape 1** : $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$.\n**Étape 2** : $${n * n} < ${X} < ${(n + 1) * (n + 1)}$.\n**Conclusion** : $n = ${n}$.`,
        _v: { k: '5N4.enc', X }
      });
    }
    if (fam === 'seuil_puissance') {
      const S = this.randChoice([100, 500, 1000, 2000, 5000]); let n = 0; while (Math.pow(2, n) <= S) n++;
      return this._h5_q({
        title: 'Pour aller plus loin : dépasser un seuil',
        statement: `Une feuille de papier est pliée en deux, puis encore en deux, et ainsi de suite : à chaque pliage, l'épaisseur double.\n**Combien de pliages faut-il au minimum pour que l'épaisseur soit plus de $${N(S)}$ fois celle de la feuille ?**`,
        answer: String(n),
        hint1: "Après chaque pliage, l'épaisseur est multipliée par 2 : calcule les puissances de 2 successives jusqu'à dépasser le seuil.",
        hint2: "Après $n$ pliages, l'épaisseur est multipliée par $2^n$ ; on cherche le plus petit $n$ tel que $2^n$ dépasse le seuil.",
        solution: `**Étape 1** : $2^{${n - 1}} = ${N(Math.pow(2, n - 1))}$, ce qui ne dépasse pas $${N(S)}$.\n**Étape 2** : $2^{${n}} = ${N(Math.pow(2, n))}$, qui dépasse $${N(S)}$.\n**Conclusion** : il faut au minimum $${n}$ pliages.`,
        _v: { k: '5N4.seuil', S }
      });
    }
    // cubes : grand cube construit avec de petits cubes
    const b = this.randChoice([1, 2, 5]), k = R(2, 6), a = b * k;
    return this._h5_q({
      title: 'Défi : construire un grand cube',
      statement: `On veut construire un grand cube plein d'arête $${a}$ cm en empilant de petits cubes d'arête $${b}$ cm.\n**Combien de petits cubes faut-il ?**`,
      answer: String(k * k * k),
      hint1: `Cherche d'abord combien de petits cubes on aligne sur une arête du grand cube.`,
      hint2: "Le grand cube compte autant de « couches » que de petits cubes sur une arête, et chaque couche est un carré : nombre total $= n \\times n \\times n = n^3$.",
      solution: `**Étape 1** : sur une arête : $${a} \\div ${b} = ${k}$ petits cubes.\n**Étape 2** : nombre total : $${k}^3 = ${k} \\times ${k} \\times ${k} = ${k * k * k}$.\n**Conclusion** : il faut $${k * k * k}$ petits cubes.`,
      _v: { k: '5N4.cubes', a, b }
    });
  }
});
