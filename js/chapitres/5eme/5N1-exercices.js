// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N1(tier = 1, mastery = 0) {
    return this._h5_run('5N1', tier, mastery);
  },
_h5_old5N1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['add_mult', 'mult_add', 'sub_mult', 'mult_sub', 'add_div', 'sub_div', 'nom_calcul', 'vocabulaire_operation']);
      if (subType === 'add_mult') {
        const a = this.randInt(2, 25);
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 12);
        const ans = a + b * c;
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Priorité de la multiplication : $a + b \\times c$",
          statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} + ${b} \\times ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: "La multiplication est prioritaire sur l'addition : calcule d'abord le produit.",
          solution: `$$A = ${a} + (${b} \\times ${c}) = ${a} + ${b * c} = ${ans}$$`
        };
      } else if (subType === 'mult_add') {
        const a = this.randInt(2, 12);
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 35);
        const ans = a * b + c;
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Priorité opératoire : $a \\times b + c$",
          statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} \\times ${b} + ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Effectue d'abord la multiplication, puis ajoute le terme final.",
          solution: `$$A = (${a} \\times ${b}) + ${c} = ${a * b} + ${c} = ${ans}$$`
        };
      } else if (subType === 'sub_mult') {
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 12);
        const a = b * c + this.randInt(3, 30);
        const ans = a - b * c;
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Priorité opératoire : $a - b \\times c$",
          statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} - ${b} \\times ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord le produit $${b} \\times ${c} = ${b * c}$, puis soustrais-le de $${a}$.`,
          solution: `$$A = ${a} - (${b} \\times ${c}) = ${a} - ${b * c} = ${ans}$$`
        };
      } else if (subType === 'mult_sub') {
        const a = this.randInt(3, 12);
        const b = this.randInt(3, 12);
        const c = this.randInt(2, a * b - 3);
        const ans = a * b - c;
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Priorité opératoire : $a \\times b - c$",
          statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} \\times ${b} - ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Effectue d'abord la multiplication $${a} \\times ${b}$, puis soustrais $${c}$.`,
          solution: `$$A = (${a} \\times ${b}) - ${c} = ${a * b} - ${c} = ${ans}$$`
        };
      } else if (subType === 'add_div') {
        const c = this.randInt(2, 9);
        const q = this.randInt(2, 15);
        const b = c * q;
        const a = this.randInt(2, 35);
        const ans = a + q;
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Priorité de la division : $a + b \\div c$",
          statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} + ${b} \\div ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `La division est prioritaire sur l'addition : effectue d'abord $${b} \\div ${c}$.`,
          solution: `$$A = ${a} + (${b} \\div ${c}) = ${a} + ${q} = ${ans}$$`
        };
      } else if (subType === 'sub_div') {
        const c = this.randInt(2, 9);
        const q = this.randInt(2, 15);
        const b = c * q;
        const a = q + this.randInt(3, 30);
        const ans = a - q;
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Priorité de la division : $a - b \\div c$",
          statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} - ${b} \\div ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `La division est prioritaire : calcule $${b} \\div ${c} = ${q}$, puis effectue la soustraction.`,
          solution: `$$A = ${a} - (${b} \\div ${c}) = ${a} - ${q} = ${ans}$$`
        };
      } else if (subType === 'nom_calcul') {
        const u = this.randInt(12, 96);
        const div = this.randInt(2, 9);
        const m1 = this.randInt(2, 9);
        const m2 = this.randInt(2, 9);
        const a = this.randInt(8, 75);
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 9);
        const d = this.randInt(2, 9);
        const variants = [
          { expr: `${u} - ${div * this.randInt(2, 10)} \\div ${div}`, ans: "Une différence", lastOp: "la soustraction", reason: "la division est prioritaire, la soustraction est faite en dernier" },
          { expr: `${a} + ${m1} \\times ${m2}`, ans: "Une somme", lastOp: "l'addition", reason: "la multiplication est prioritaire, l'addition est faite en dernier" },
          { expr: `(${a} - ${b}) \\times ${c}`, ans: "Un produit", lastOp: "la multiplication", reason: "la parenthèse est prioritaire, la multiplication est faite en dernier" },
          { expr: `(${c * d} + ${u}) \\div ${c}`, ans: "Un quotient", lastOp: "la division", reason: "la parenthèse est prioritaire, la division est faite en dernier" }
        ];
        const v = this.randChoice(variants);
        const opts = ["Une somme", "Une différence", "Un produit", "Un quotient"];
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Nature d'un calcul (règle du cours)",
          statement: `On considère l'expression suivante :\n$$E = ${v.expr}$$\n**Quelle est la nature de cette expression numérique ?**\n*(Règle du cours : on nomme toujours un calcul par l'opération effectuée en dernier)*`,
          type: "mcq",
          options: opts,
          answer: v.ans,
          correctIndex: opts.indexOf(v.ans),
          hint1: "Détermine quelle opération est effectuée en dernier en respectant les priorités opératoires.",
          solution: `En respectant les priorités, ${v.reason}.\nComme la dernière opération effectuée est ${v.lastOp}, l'expression est donc **${v.ans.toLowerCase()}**.`
        };
      } else {
        const vocab = [
          { op: "une addition", res: "Une somme" },
          { op: "une soustraction", res: "Une différence" },
          { op: "une multiplication", res: "Un produit" },
          { op: "une division", res: "Un quotient" }
        ];
        const v = this.randChoice(vocab);
        const opts = ["Une somme", "Une différence", "Un produit", "Un quotient"];
        const md = this.randInt(0, 3);
        if (md > 0) {
          const ops = [['La somme', '+', (a, b) => a + b], ['La différence', '-', (a, b) => a - b], ['Le produit', '\\times', (a, b) => a * b], ['Le quotient', '\\div', (a, b) => a / b]];
          let st, ans, dis, sol, title = "Vocabulaire fondamental des 4 opérations";
          if (md === 1) {
            const i = this.randInt(0, 3), b = this.randInt(2, 9), a = i === 3 ? b * this.randInt(2, 12) : (i === 1 ? b + this.randInt(2, 40) : this.randInt(2, 15));
            const val = ops[i][2](a, b);
            const all = ops.map(o => o[2](a, b));
            st = `${ops[i][0]} de $${a}$ et de $${b}$ est égal${i === 0 || i === 1 ? 'e' : ''} à :`;
            ans = String(val); dis = [...new Set(all.filter(x => x !== val && Number.isInteger(x) && x > 0).map(String))];
            for (let c = 1; dis.length < 3; c++) if (!dis.includes(String(val + c))) dis.push(String(val + c));
            dis = dis.slice(0, 3);
            sol = `${ops[i][0]} de $${a}$ et de $${b}$ est le résultat de $${a} ${ops[i][1]} ${b} = ${val}$.`;
          } else if (md === 2) {
            const i = this.randInt(0, 3), names = ['une addition', 'une soustraction', 'une multiplication', 'une division'];
            st = `${ops[i][0]} est le résultat de quelle opération ?`;
            ans = names[i].charAt(0).toUpperCase() + names[i].slice(1); dis = names.filter((x, j) => j !== i).map(x => x.charAt(0).toUpperCase() + x.slice(1));
            sol = `${ops[i][0]} est le résultat d'${names[i]}.`;
          } else {
            const a = this.randInt(12, 99), b = this.randInt(2, 9), w = this.randChoice(['div', 'fac', 'som']);
            title = "Nommer les termes d'une opération";
            if (w === 'div') {
              const p = this.randInt(0, 1);
              st = `Dans la division $${a * b} \\div ${b}$, comment s'appelle le nombre $${p ? b : a * b}$ ?`;
              ans = p ? 'Le diviseur' : 'Le dividende'; dis = [p ? 'Le dividende' : 'Le diviseur', 'Le quotient', 'Le reste'];
              sol = `Dans $${a * b} \\div ${b} = ${a}$ : $${a * b}$ est le **dividende**, $${b}$ est le **diviseur** et $${a}$ est le **quotient**.`;
            } else if (w === 'fac') {
              st = `Dans le produit $${a} \\times ${b}$, comment s'appellent les nombres $${a}$ et $${b}$ ?`;
              ans = 'Les facteurs'; dis = ['Les termes', 'Les dividendes', 'Les quotients'];
              sol = `Les nombres que l'on multiplie s'appellent les **facteurs** du produit (les termes sont les nombres que l'on additionne ou que l'on soustrait).`;
            } else {
              st = `Dans la somme $${a} + ${b}$, comment s'appellent les nombres $${a}$ et $${b}$ ?`;
              ans = 'Les termes'; dis = ['Les facteurs', 'Les dividendes', 'Les quotients'];
              sol = `Les nombres que l'on additionne s'appellent les **termes** de la somme (les facteurs sont les nombres que l'on multiplie).`;
            }
          }
          const o2 = this.shuffle([ans, ...dis]);
          return { chapterId: '5N1', tier: 1, title, statement: st, type: "mcq", options: o2, answer: ans, correctIndex: o2.indexOf(ans),
            hint1: md === 3 ? "Repère d'abord l'opération : le nom des nombres dépend de l'opération effectuée." : "Rappel : Addition -> Somme, Soustraction -> Différence, Multiplication -> Produit, Division -> Quotient.",
            solution: `${sol}\n**Conclusion** : ${ans}.` };
        }
        return {
          chapterId: '5N1',
          tier: 1,
          title: "Vocabulaire fondamental des 4 opérations",
          statement: `Comment s'appelle le résultat d'**${v.op}** ?`,
          type: "mcq",
          options: opts,
          answer: v.res,
          correctIndex: opts.indexOf(v.res),
          hint1: "Rappel : Addition -> Somme, Soustraction -> Différence, Multiplication -> Produit, Division -> Quotient.",
          solution: `Le résultat d'${v.op} s'appelle **${v.res.toLowerCase()}**.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['par_mult', 'mult_par', 'par_sub', 'par_div', 'distrib']);
      if (subType === 'par_mult') {
        const a = this.randInt(2, 15);
        const b = this.randInt(2, 15);
        const c = this.randInt(2, 9);
        const ans = (a + b) * c;
        return {
          chapterId: '5N1',
          tier: 2,
          title: "Parenthèses prioritaires : $(a + b) \\times c$",
          statement: `Calculer la valeur de l'expression suivante :\n$$B = (${a} + ${b}) \\times ${c}$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Les calculs entre parenthèses sont prioritaires sur toutes les autres opérations.",
          solution: `$$B = (${a + b}) \\times ${c} = ${ans}$$`
        };
      } else if (subType === 'mult_par') {
        const a = this.randInt(2, 9);
        const b = this.randInt(8, 25);
        const c = this.randInt(2, b - 2);
        const ans = a * (b - c);
        return {
          chapterId: '5N1',
          tier: 2,
          title: "Parenthèses prioritaires : $a \\times (b - c)$",
          statement: `Calculer la valeur de l'expression suivante :\n$$B = ${a} \\times (${b} - ${c})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord la soustraction entre parenthèses : $${b} - ${c} = ${b - c}$.`,
          solution: `$$B = ${a} \\times (${b} - ${c}) = ${a} \\times ${b - c} = ${ans}$$`
        };
      } else if (subType === 'par_sub') {
        const a = this.randInt(25, 95);
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 9);
        const ans = a - (b * c);
        return {
          chapterId: '5N1',
          tier: 2,
          title: "Priorité des parenthèses : $a - (b \\times c)$",
          statement: `Calculer la valeur de l'expression suivante :\n$$B = ${a} - (${b} \\times ${c})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Effectue le calcul entre parenthèses en premier : $${b} \\times ${c} = ${b * c}$.`,
          solution: `$$B = ${a} - ${b * c} = ${ans}$$`
        };
      } else if (subType === 'par_div') {
        const c = this.randInt(2, 9);
        const q = this.randInt(3, 15);
        const total = c * q;
        const a = this.randInt(2, total - 2);
        const b = total - a;
        return {
          chapterId: '5N1',
          tier: 2,
          title: "Parenthèses et division : $(a + b) \\div c$",
          statement: `Calculer la valeur de l'expression suivante :\n$$B = (${a} + ${b}) \\div ${c}$$`,
          type: "exact",
          answer: String(q),
          hint1: `Calcule la somme entre parenthèses en premier : $${a} + ${b} = ${total}$.`,
          solution: `$$B = (${total}) \\div ${c} = ${q}$$`
        };
      } else {
        const k = this.randInt(2, 15);
        const a = this.randInt(11, 99);
        const b = this.randInt(11, 99);
        const ans = k * (a + b);
        return {
          chapterId: '5N1',
          tier: 2,
          title: "Distributivité et calcul astucieux",
          statement: `Calculer astucieusement en factorisant par $${k}$ :\n$$B = ${k} \\times ${a} + ${k} \\times ${b}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Formule de factorisation : $k \\times a + k \\times b = k \\times (a + b) = ${k} \\times (${a} + ${b})$.`,
          solution: `$$B = ${k} \\times (${a} + ${b}) = ${k} \\times ${a + b} = ${ans}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['prod_prod', 'prod_par_par', 'chain_4', 'bracket_simple']);
      if (subType === 'prod_prod') {
        const a = this.randInt(2, 12);
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 12);
        const d = this.randInt(2, 12);
        const isPlus = Math.random() < 0.5;
        const ans = isPlus ? (a * b + c * d) : (a * b - c * d);
        return {
          chapterId: '5N1',
          tier: 3,
          title: `Somme/différence de deux produits : $a \\times b ${isPlus ? '+' : '-'} c \\times d$`,
          statement: `Calculer la valeur exacte de l'expression :\n$$C = ${a} \\times ${b} ${isPlus ? '+' : '-'} ${c} \\times ${d}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Les multiplications sont prioritaires : calcule $${a} \\times ${b} = ${a * b}$ et $${c} \\times ${d} = ${c * d}$.`,
          solution: `$$C = ${a} \\times ${b} ${isPlus ? '+' : '-'} ${c} \\times ${d} = ${a * b} ${isPlus ? '+' : '-'} ${c * d} = ${ans}$$`
        };
      } else if (subType === 'prod_par_par') {
        const a = this.randInt(12, 35);
        const b = this.randInt(2, 12);
        const c = this.randInt(2, 12);
        const d = this.randInt(2, 12);
        const ans = (a - b) * (c + d);
        return {
          chapterId: '5N1',
          tier: 3,
          title: "Produit de deux parenthèses : $(a - b) \\times (c + d)$",
          statement: `Calculer la valeur de l'expression :\n$$C = (${a} - ${b}) \\times (${c} + ${d})$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Calcule séparément l'intérieur de chaque parenthèse avant de multiplier les deux résultats.",
          solution: `$$C = (${a} - ${b}) \\times (${c} + ${d}) = ${a - b} \\times ${c + d} = ${ans}$$`
        };
      } else if (subType === 'chain_4') {
        const a = this.randInt(30, 95);
        const b = this.randInt(2, 9);
        const c = this.randInt(2, 9);
        const d = this.randInt(2, 20);
        const ans = a - b * c + d;
        return {
          chapterId: '5N1',
          tier: 3,
          title: "Enchaînement d'opérations : $a - b \\times c + d$",
          statement: `Calculer la valeur de l'expression numérique :\n$$C = ${a} - ${b} \\times ${c} + ${d}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Effectue d'abord la multiplication $${b} \\times ${c} = ${b * c}$, puis les additions/soustractions de gauche à droite.`,
          solution: `1. Multiplication prioritaire : $${b} \\times ${c} = ${b * c}$.\n2. De gauche à droite :\n$$C = ${a} - ${b * c} + ${d} = ${a - b * c} + ${d} = ${ans}$$`
        };
      } else {
        const c = this.randInt(2, 9);
        const d = this.randInt(2, 9);
        const b = c + d + this.randInt(2, 12);
        const a = this.randInt(2, 9);
        const ans = a * (b - (c + d));
        return {
          chapterId: '5N1',
          tier: 3,
          title: "Parenthèses et crochets imbriqués",
          statement: `Calculer la valeur de l'expression :\n$$C = ${a} \\times [${b} - (${c} + ${d})]$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Effectue d'abord la parenthèse intérieure $(${c} + ${d}) = ${c + d}$, puis le crochet $${b} - ${c + d}$.`,
          solution: `$$C = ${a} \\times [${b} - (${c} + ${d})] = ${a} \\times [${b} - ${c + d}] = ${a} \\times ${b - (c + d)} = ${ans}$$`
        };
      }
    } else {
      const d = this.randInt(2, 8);
      const q = this.randInt(5, 18);
      const innerMul = this.randInt(3, 9);
      const innerSub = this.randInt(2, 12);
      const inner = innerMul * this.randInt(2, 6) - innerSub;
      const bracketStart = inner + d * this.randInt(2, 10);
      const left = (bracketStart - inner) / d;
      const m = this.randInt(2, 8);
      const p = this.randInt(3, 10);
      const r = this.randInt(2, p - 1);
      const right = p - r;
      const add = this.randInt(8, 60);
      const bracketValue = bracketStart - inner;
      const rightProduct = m * right;
      const subtotal = left + rightProduct;
      const ans = left + m * right + add;
      const cfg = {
        expr: `[${bracketStart} - (${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub})] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}`,
        step1: `${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub} = ${inner}`,
        step2: `${bracketStart} - ${inner} = ${bracketStart - inner}`,
        step3: `${bracketStart - inner} \\div ${d} = ${left}`,
        step4: `${p} - ${r} = ${right}`,
        step5: `${left} + ${m} \\times ${right} + ${add} = ${ans}`,
        ans
      };
      return {
        chapterId: '5N1',
        tier: 4,
        title: "Défi : Expression complexe avec crochets et parenthèses imbriquées",
        statement: `Calculer la valeur exacte de l'expression :\n$$E = ${cfg.expr}$$`,
        type: "exact",
        answer: String(cfg.ans),
        hint1: "Règle des priorités imbriquées : on commence par les parenthèses les plus intérieures, puis les crochets, puis les multiplications/divisions, et enfin les additions/soustractions.",
        solution: `1. Calcule la parenthèse intérieure : $${cfg.step1}$.\n2. Effectue la soustraction dans le crochet : $${cfg.step2}$.\n3. Effectue la division : $${cfg.step3}$.\n4. Calcule la seconde parenthèse : $${cfg.step4}$.\n5. Termine les opérations en conservant toute l'expression à chaque étape :\n$$E = [${bracketStart} - (${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub})] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = [${bracketStart} - ${inner}] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${bracketValue} \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${left} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${left} + ${m} \\times ${right} + ${add}$$\n$$E = ${left} + ${rightProduct} + ${add}$$\n$$E = ${subtotal} + ${add} = ${cfg.ans}$$`
      };
    }
  },
_h5_cfg5N1() {
    const PRIO = "**Priorités opératoires** : on effectue d'abord les calculs entre parenthèses (les plus intérieures d'abord), puis les multiplications et divisions de gauche à droite, enfin les additions et soustractions de gauche à droite.";
    return {
      old: [4, 3, 2, 1],
      h2: [
        [/Nature d'un calcul/, "On nomme une expression d'après la **dernière opération effectuée** : somme (+), différence (−), produit (×), quotient (÷)."],
        [/Nommer les termes/, "Les nombres d'une somme ou d'une différence sont des **termes**, ceux d'un produit des **facteurs** ; dans une division, on divise le **dividende** par le **diviseur** pour obtenir le **quotient**."],
        [/Vocabulaire/, "Le résultat d'une addition est une somme, d'une soustraction une différence, d'une multiplication un produit, d'une division un quotient."],
        [/Distributivité/, "**Distributivité** : $k \\times a + k \\times b = k \\times (a + b)$ ; on regroupe pour obtenir un calcul plus simple."],
        [/crochets|Crochets/, "Avec des parenthèses et des crochets, on commence par les parenthèses **les plus intérieures**, puis les crochets ; ensuite × et ÷, enfin + et −."]
      ],
      h2def: [PRIO, PRIO, PRIO, PRIO],
      h1: [
        [/deux produits/, "Calcule chacun des deux produits séparément, puis effectue l'opération qui les relie."],
        [/Enchaînement d'opérations/, "Effectue d'abord la multiplication, puis les additions et soustractions de gauche à droite."],
        [/crochets/, "Commence par la parenthèse la plus intérieure, puis termine le calcul du crochet avant de multiplier."],
        [/Parenthèses et division/, "Calcule d'abord la somme entre parenthèses, puis divise le résultat."],
        [/Priorité des parenthèses/, "Commence par le produit écrit entre parenthèses, puis effectue la soustraction."],
        [/Produit de deux parenthèses/, "Calcule séparément le contenu de chaque parenthèse, puis multiplie les deux résultats."],
        [/a \\times \(b - c\)|\(a \+ b\) \\times c/, "Calcule d'abord l'intérieur de la parenthèse, puis multiplie le résultat."],
        [/a - b \\times c|a \\times b - c|a \\times b \+ c|a \+ b \\times c/, "Repère l'opération prioritaire (la multiplication), calcule-la, puis termine par l'addition ou la soustraction."],
        [/division/, "Repère la division : elle est prioritaire sur l'addition et la soustraction. Effectue-la en premier."]
      ],
      f: {
        1: ['decimaux', 'erreur', 'div_dec'],
        2: ['traduire_qcm', 'trait_fraction', 'erreur2', 'div_dec'],
        3: ['probleme', 'trait_fraction', 'traduire_calc', 'missing', 'div_dec'],
        4: ['probleme4', 'parenth_place', 'missing4', 'traduire_calc', 'div_dec']
      }
    };
  },
_h5_gen5N1(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const PRIO = "**Priorités opératoires** : d'abord les calculs entre parenthèses, ensuite les multiplications et divisions de gauche à droite, enfin les additions et soustractions de gauche à droite.";
    if (fam === 'decimaux') {
      const a = R(2, 30), b = R(11, 49) / 10, c = R(2, 9), op = this.randChoice(['+', '-']);
      const p = +(b * c).toFixed(2);
      const A = op === '+' ? a : Math.ceil(p) + R(1, 20), res = op === '+' ? +(A + p).toFixed(2) : +(A - p).toFixed(2);
      return this._h5_q({
        title: 'Priorités avec des nombres décimaux',
        statement: `Calculer :\n$$A = ${N(A)} ${op} ${N(b)} \\times ${c}$$`,
        answer: this._h5_a(res),
        hint1: `Repère l'opération prioritaire : ce n'est pas l'${op === '+' ? 'addition' : 'soustraction'}.`,
        hint2: PRIO,
        solution: `**Étape 1** : la multiplication est prioritaire : $${N(b)} \\times ${c} = ${N(p)}$.\n**Étape 2** : $A = ${N(A)} ${op} ${N(p)} = ${N(res)}$.\n**Conclusion** : $A = ${N(res)}$.`,
        _v: { k: '5N1.lin', a: A, op, b, c }
      });
    }
    if (fam === 'div_dec') {
      const H1 = "Multiplie le dividende et le diviseur par un même nombre (10 ou 100) pour que le diviseur devienne entier : le quotient ne change pas.";
      const H2 = (b, m, d) => `Ici, le diviseur $${N(b)}$ a ${m === 10 ? 'un chiffre' : 'deux chiffres'} après la virgule : on multiplie les deux nombres par $${m}$, et le diviseur devient $${d}$.`;
      const STEP = (b, m) => `**Étape 1** : le diviseur $${N(b)}$ a ${m === 10 ? 'un chiffre' : 'deux chiffres'} après la virgule : on multiplie le dividende et le diviseur par $${m}$, ce qui ne change pas le quotient.`;
      if (t === 2 && Math.random() < 0.5) {
        const d = this.randChoice([4, 5, 6, 8, 12, 15, 25, 35, 45, 75]), q = R(2, 13), D = q * d;
        const m = 100, a = D / m, b = d / m;
        const opt = (x, y) => `$${N(x)} \\div ${N(y)}$`;
        const correct = opt(D, d);
        return this._h5_mcq({
          title: 'Rendre le diviseur entier',
          statement: `On veut calculer $${N(a)} \\div ${N(b)}$ en se ramenant à un diviseur entier.\n**Quelle division a le même quotient ?**`,
          hint1: H1,
          hint2: H2(b, m, d),
          solution: `${STEP(b, m)}\n**Étape 2** : $${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Conclusion** : la bonne réponse est $${N(D)} \\div ${N(d)}$ (les deux nombres ont été multipliés par $${m}$).`,
          _v: { k: '5N1.divdecq', D, d }
        }, correct, [opt(D, b), opt(a, d), opt(D, d * 10)]);
      }
      if (t === 4) {
        const d = this.randChoice([2, 4, 5, 8, 12, 15, 16, 25]);
        let n; do { n = R(11, 99); } while (n % 10 === 0);
        const m = 10, a = n * d / 100, b = d / m, D = n * d / 10, res = n / 10;
        return this._h5_q({
          title: 'Diviser par un décimal : quotient décimal',
          statement: `Calculer l'écriture décimale exacte de :\n$$Q = ${N(a)} \\div ${N(b)}$$`,
          answer: this._h5_a(res),
          hint1: H1,
          hint2: H2(b, m, d),
          solution: `${STEP(b, m)}\n**Étape 2** : $Q = ${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : on pose la division par l'entier $${N(d)}$ : $${N(D)} \\div ${N(d)} = ${N(res)}$.\n**Conclusion** : $Q = ${N(res)}$.`,
          _v: { k: '5N1.divdec', a, b }
        });
      }
      if (t === 3) {
        const [d, m] = this.randChoice([[2, 10], [25, 100], [3, 10], [4, 10], [5, 10], [6, 10], [75, 100], [8, 10], [12, 10], [15, 10]]);
        const q = R(4, 24), D = q * d, a = D / m, b = d / m;
        const [st, unit] = this.randChoice([
          [`Un rouleau de ruban mesure $${N(a)}$ m. On le coupe, sans chute, en morceaux de $${N(b)}$ m.\n**Combien de morceaux obtient-on ?**`, 'morceaux'],
          [`Un fût contient $${N(a)}$ L de jus de pomme. On le répartit entièrement dans des bouteilles de $${N(b)}$ L.\n**Combien de bouteilles remplit-on ?**`, 'bouteilles'],
          [`Un boulanger dispose de $${N(a)}$ kg de farine. Chaque fournée en utilise $${N(b)}$ kg, et toute la farine est utilisée.\n**Combien de fournées peut-il préparer ?**`, 'fournées'],
          [`Une planche de $${N(a)}$ m est découpée, sans perte, en lattes de $${N(b)}$ m.\n**Combien de lattes obtient-on ?**`, 'lattes']
        ]);
        return this._h5_q({
          title: 'Problème : diviser par un décimal',
          statement: st,
          answer: String(q),
          hint1: H1,
          hint2: H2(b, m, d),
          solution: `${STEP(b, m)}\n**Étape 2** : $${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : $${N(D)} \\div ${N(d)} = ${q}$.\n**Conclusion** : on obtient $${q}$ ${unit}.`,
          _v: { k: '5N1.divdec', a, b }
        });
      }
      const m = t === 1 ? 10 : 100;
      const d = t === 1 ? this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]) : this.randChoice([4, 5, 6, 8, 12, 15, 25, 35, 45, 75]);
      const q = t === 1 ? R(2, 12) : R(2, 13), D = q * d, a = D / m, b = d / m;
      return this._h5_q({
        title: 'Diviser par un nombre décimal',
        statement: `Calculer :\n$$Q = ${N(a)} \\div ${N(b)}$$`,
        answer: String(q),
        hint1: H1,
        hint2: H2(b, m, d),
        solution: `${STEP(b, m)}\n**Étape 2** : $Q = ${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : $${N(D)} \\div ${N(d)} = ${q}$.\n**Conclusion** : $Q = ${q}$.`,
        _v: { k: '5N1.divdec', a, b }
      });
    }
    if (fam === 'erreur') {
      const a = R(3, 15), b = R(2, 9), c = R(2, 9), wrong = (a + b) * c, res = a + b * c;
      return this._h5_q({
        title: "Repérer l'erreur de priorité",
        statement: `Pour calculer $${a} + ${b} \\times ${c}$, Léo écrit : $${a} + ${b} = ${a + b}$ puis $${a + b} \\times ${c} = ${wrong}$.\n**Léo a fait une erreur. Quelle est la valeur correcte de l'expression ?**`,
        answer: String(res),
        hint1: "Léo a effectué les opérations de gauche à droite sans respecter les priorités. Quelle opération aurait-il dû faire en premier ?",
        hint2: "Sans parenthèses, la **multiplication est prioritaire** sur l'addition.",
        solution: `**Étape 1** : la multiplication est prioritaire : $${b} \\times ${c} = ${b * c}$.\n**Étape 2** : $${a} + ${b * c} = ${res}$.\n**Conclusion** : la valeur correcte est $${res}$ (et non $${wrong}$ : Léo a calculé $(${a} + ${b}) \\times ${c}$).`,
        _v: { k: '5N1.lin', a, op: '+', b, c }
      });
    }
    if (fam === 'erreur2') {
      const a = R(30, 80), b = R(5, 15), c = R(2, 9), res = a - (b + c), wrong = a - b + c;
      return this._h5_q({
        title: 'Erreur de parenthèses',
        statement: `Pour calculer $${a} - (${b} + ${c})$, Inès « enlève » les parenthèses et écrit $${a} - ${b} + ${c} = ${wrong}$.\n**Quelle est la valeur correcte de l'expression ?**`,
        answer: String(res),
        hint1: 'Commence par le calcul entre parenthèses, puis effectue la soustraction.',
        hint2: "Les calculs **entre parenthèses** sont effectués en premier. Soustraire une somme, c'est soustraire chacun de ses termes.",
        solution: `**Étape 1** : parenthèses : $${b} + ${c} = ${b + c}$.\n**Étape 2** : $${a} - ${b + c} = ${res}$.\n**Conclusion** : la valeur correcte est $${res}$. Inès a calculé $(${a} - ${b}) + ${c}$, ce qui n'est pas la même expression.`,
        _v: { k: '5N1.subpar', a, b, c }
      });
    }
    const phrases = [
      { id: 'prod_somme', ph: (a, b, c) => `le produit de ${a} par la somme de ${b} et ${c}`, tex: (a, b, c) => `${a} \\times (${b} + ${c})`, v: (a, b, c) => a * (b + c), bad: (a, b, c) => [`${a} \\times ${b} + ${c}`, `${a} + ${b} \\times ${c}`, `(${a} + ${b}) \\times ${c}`] },
      { id: 'somme_prod', ph: (a, b, c) => `la somme de ${a} et du produit de ${b} par ${c}`, tex: (a, b, c) => `${a} + ${b} \\times ${c}`, v: (a, b, c) => a + b * c, bad: (a, b, c) => [`(${a} + ${b}) \\times ${c}`, `${a} \\times ${b} + ${c}`, `${a} + ${b} + ${c}`] },
      { id: 'diff_quot', ph: (a, b, c) => `la différence entre ${a} et le quotient de ${b} par ${c}`, tex: (a, b, c) => `${a} - ${b} \\div ${c}`, v: (a, b, c) => a - b / c, bad: (a, b, c) => [`(${a} - ${b}) \\div ${c}`, `${b} \\div ${c} - ${a}`, `${a} - ${b} \\times ${c}`] },
      { id: 'quot_somme', ph: (a, b, c) => `le quotient de la somme de ${a} et ${b} par ${c}`, tex: (a, b, c) => `(${a} + ${b}) \\div ${c}`, v: (a, b, c) => (a + b) / c, bad: (a, b, c) => [`${a} + ${b} \\div ${c}`, `${c} \\div (${a} + ${b})`, `${a} \\div ${c} + ${b}`] },
      { id: 'triple_diff', ph: (a, b) => `le triple de la différence entre ${a} et ${b}`, tex: (a, b) => `3 \\times (${a} - ${b})`, v: (a, b) => 3 * (a - b), bad: (a, b) => [`3 \\times ${a} - ${b}`, `${a} - 3 \\times ${b}`, `3 + (${a} - ${b})`] }
    ];
    const pickPhrase = () => {
      const f = this.randChoice(phrases);
      let a, b, c;
      if (f.id === 'diff_quot') { c = R(2, 9); b = c * R(2, 9); a = b / c + R(3, 40); }
      else if (f.id === 'quot_somme') { c = R(2, 9); const s = c * R(3, 12); a = R(1, s - 1); b = s - a; }
      else if (f.id === 'triple_diff') { b = R(2, 20); a = b + R(2, 20); c = 0; }
      else { a = R(2, 12); b = R(2, 12); c = R(2, 12); }
      return { f, a, b, c };
    };
    if (fam === 'traduire_qcm') {
      const { f, a, b, c } = pickPhrase();
      const good = `$${f.tex(a, b, c)}$`;
      return this._h5_mcq({
        title: 'Traduire une phrase par une expression',
        statement: `Quelle expression traduit la phrase : « **${f.ph(a, b, c)}** » ?`,
        hint1: "Repère d'abord la **dernière opération** citée par la phrase (« le produit de… », « la somme de… ») : c'est elle qui donne la nature de l'expression.",
        hint2: "Quand un terme ou un facteur est lui-même un calcul (« la somme de… », « la différence entre… »), il faut souvent l'écrire **entre parenthèses** pour qu'il soit calculé en premier.",
        solution: `La phrase décrit ${f.ph(a, b, c)}.\n**Étape 1** : on écrit l'opération principale.\n**Étape 2** : on place des parenthèses si nécessaire pour que le calcul intérieur soit fait en premier.\n**Conclusion** : l'expression est $${f.tex(a, b, c)}$, qui vaut $${N(f.v(a, b, c))}$.`,
        _v: { k: '5N1.trad', id: f.id, a, b, c, mode: 'tex' }
      }, good, f.bad(a, b, c).map(s => `$${s}$`));
    }
    if (fam === 'traduire_calc') {
      const { f, a, b, c } = pickPhrase();
      const v = f.v(a, b, c);
      return this._h5_q({
        title: 'Traduire puis calculer',
        statement: `Écrire en une seule expression, puis calculer : « **${f.ph(a, b, c)}** ».`,
        answer: this._h5_a(v),
        hint1: "Écris d'abord l'expression en utilisant des parenthèses si une somme ou une différence doit être calculée en premier.",
        hint2: PRIO,
        solution: `**Étape 1** : traduction : $${f.tex(a, b, c)}$.\n**Étape 2** : calcul en respectant les priorités : $${f.tex(a, b, c)} = ${N(v)}$.\n**Conclusion** : le résultat est $${N(v)}$.`,
        _v: { k: '5N1.trad', id: f.id, a, b, c, mode: 'val' }
      });
    }
    if (fam === 'trait_fraction') {
      if (t <= 2) {
        const c = R(2, 9), q = R(3, 15), a = R(2, c * q - 2), b = c * q - a;
        return this._h5_q({
          title: 'Le trait de fraction regroupe',
          statement: `Calculer :\n$$B = \\frac{${a} + ${b}}{${c}}$$`,
          answer: String(q),
          hint1: 'Calcule le numérateur en entier avant de diviser.',
          hint2: 'Le **trait de fraction** joue le rôle de parenthèses : $\\frac{a + b}{c} = (a + b) \\div c$.',
          solution: `**Étape 1** : numérateur : $${a} + ${b} = ${a + b}$.\n**Étape 2** : $B = \\frac{${a + b}}{${c}} = ${a + b} \\div ${c} = ${q}$.\n**Conclusion** : $B = ${q}$.`,
          _v: { k: '5N1.frac', a, b, c, d: 0, e: 0, f2: 1 }
        });
      }
      let a, b, c, d, e, num, den;
      do { a = R(3, 12); b = R(3, 12); d = R(2, 9); e = R(1, 9); den = d + e; c = R(1, 30); num = a * b - c; } while (num <= 0 || num % den !== 0);
      return this._h5_q({
        title: 'Quotient avec trait de fraction',
        statement: `Calculer :\n$$C = \\frac{${a} \\times ${b} - ${c}}{${d} + ${e}}$$`,
        answer: String(num / den),
        hint1: 'Calcule séparément le numérateur puis le dénominateur, et divise à la fin.',
        hint2: 'Le **trait de fraction** joue le rôle de parenthèses : numérateur et dénominateur se calculent d\'abord, en respectant les priorités.',
        solution: `**Étape 1** : numérateur : $${a} \\times ${b} - ${c} = ${a * b} - ${c} = ${num}$.\n**Étape 2** : dénominateur : $${d} + ${e} = ${den}$.\n**Étape 3** : $C = \\frac{${num}}{${den}} = ${num / den}$.\n**Conclusion** : $C = ${num / den}$.`,
        _v: { k: '5N1.frac', a, b, c, d, e, f2: 2 }
      });
    }
    if (fam === 'probleme') {
      const v = R(0, 2);
      if (v === 0) {
        const n1 = R(2, 5), pA = R(7, 12), n2 = R(2, 6), pE = R(4, 7), tot = n1 * pA + n2 * pE, B = Math.ceil((tot + 1) / 10) * 10 + this.randChoice([0, 10, 20]);
        return this._h5_q({
          title: 'Problème : une seule expression',
          statement: `Au cinéma, une famille achète $${n1}$ places adultes à $${pA}$ € et $${n2}$ places enfants à $${pE}$ €. Elle paie avec $${B}$ €.\nÉcrire **une seule expression** donnant la somme rendue, puis la calculer. **Quelle somme est rendue (en €) ?**`,
          answer: String(B - tot),
          hint1: 'Calcule le prix total des places, puis retire-le de la somme donnée : utilise des parenthèses pour regrouper le prix total.',
          hint2: PRIO,
          solution: `**Étape 1** : expression : $${B} - (${n1} \\times ${pA} + ${n2} \\times ${pE})$.\n**Étape 2** : parenthèses : $${n1 * pA} + ${n2 * pE} = ${tot}$.\n**Étape 3** : $${B} - ${tot} = ${B - tot}$.\n**Conclusion** : on lui rend $${B - tot}$ €.`,
          _v: { k: '5N1.pb', v, n1, pA, n2, pE, B }
        });
      }
      if (v === 1) {
        const k = R(3, 9), r = R(4, 12), tl = R(3, 9);
        return this._h5_q({
          title: 'Problème : une seule expression',
          statement: `Un fleuriste prépare $${k}$ bouquets identiques composés chacun de $${r}$ roses et de $${tl}$ tulipes.\nÉcrire **une seule expression** du nombre total de fleurs, puis la calculer. **Combien de fleurs utilise-t-il ?**`,
          answer: String(k * (r + tl)),
          hint1: 'Combien de fleurs y a-t-il dans un bouquet ? Combien de bouquets ?',
          hint2: 'Une somme qui doit être multipliée s\'écrit **entre parenthèses** : $k \\times (a + b)$.',
          solution: `**Étape 1** : expression : $${k} \\times (${r} + ${tl})$.\n**Étape 2** : $${r} + ${tl} = ${r + tl}$ fleurs par bouquet.\n**Étape 3** : $${k} \\times ${r + tl} = ${k * (r + tl)}$.\n**Conclusion** : il utilise $${k * (r + tl)}$ fleurs.`,
          _v: { k: '5N1.pb', v, n1: k, pA: r, n2: tl }
        });
      }
      const n = R(3, 6), s = n * R(8, 25), a = R(10, s - 5), b = s - a;
      return this._h5_q({
        title: 'Problème : une seule expression',
        statement: `Pour un cadeau commun, ${n} amis ont réuni $${a}$ € d'économies, et leurs parents ont ajouté $${b}$ €. La somme est partagée en $${n}$ parts égales pour acheter ${n} cadeaux.\nÉcrire **une seule expression**, puis la calculer. **Quel est le montant d'une part (en €) ?**`,
        answer: String(s / n),
        hint1: 'Il faut d\'abord connaître la somme totale avant de la partager : pense aux parenthèses.',
        hint2: PRIO,
        solution: `**Étape 1** : expression : $(${a} + ${b}) \\div ${n}$.\n**Étape 2** : $${a} + ${b} = ${s}$.\n**Étape 3** : $${s} \\div ${n} = ${s / n}$.\n**Conclusion** : une part vaut $${s / n}$ €.`,
        _v: { k: '5N1.pb', v, n1: a, pA: b, n2: n }
      });
    }
    if (fam === 'probleme4') {
      let n, e, T, C, tot;
      do { n = R(20, 30); e = R(4, 9); T = R(15, 40) * 10; C = R(5, 20) * 10; tot = T + n * e - C; } while (C >= T - 20 || tot <= 0 || tot % n !== 0);
      return this._h5_q({
        title: 'Problème à plusieurs étapes',
        statement: `Pour une sortie, une classe de $${n}$ élèves doit payer le car ($${T}$ €) et une entrée au musée à $${e}$ € par élève. Le foyer du collège verse $${C}$ € et le reste est partagé équitablement entre les élèves.\nÉcrire **une seule expression** donnant la somme payée par chaque élève, puis la calculer (en €).`,
        answer: String(tot / n),
        hint1: 'Calcule le coût total, retire l\'aide du foyer, puis partage entre les élèves. Tout le numérateur doit être calculé avant la division.',
        hint2: PRIO,
        solution: `**Étape 1** : expression : $(${T} + ${n} \\times ${e} - ${C}) \\div ${n}$.\n**Étape 2** : dans la parenthèse, la multiplication d'abord : $${n} \\times ${e} = ${n * e}$, puis $${T} + ${n * e} - ${C} = ${tot}$.\n**Étape 3** : $${tot} \\div ${n} = ${tot / n}$.\n**Conclusion** : chaque élève paie $${tot / n}$ €.`,
        _v: { k: '5N1.pb4', n, e, T, C }
      });
    }
    if (fam === 'missing' || fam === 'missing4') {
      if (fam === 'missing') {
        const a = R(2, 9), b = R(2, 12), x = R(2, 15), res = a * (x + b);
        return this._h5_q({
          title: 'Retrouver un nombre manquant',
          statement: `Quel nombre faut-il écrire à la place de $\\square$ pour que l'égalité soit vraie ?\n$$${a} \\times (\\square + ${b}) = ${res}$$`,
          answer: String(x),
          hint1: `Que doit valoir la parenthèse pour que $${a} \\times (\\dots) = ${res}$ ?`,
          hint2: 'On « remonte » les calculs : la dernière opération effectuée est la première que l\'on défait (opération inverse : ÷ pour ×, − pour +).',
          solution: `**Étape 1** : la parenthèse vaut $${res} \\div ${a} = ${x + b}$.\n**Étape 2** : $\\square + ${b} = ${x + b}$, donc $\\square = ${x + b} - ${b} = ${x}$.\n**Vérification** : $${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${res}$.`,
          _v: { k: '5N1.miss', a, b, res, form: 1 }
        });
      }
      const a = R(5, 30), b = R(2, 9), c = R(2, 9), x = c + R(1, 9), res = a + b * (x - c);
      return this._h5_q({
        title: 'Retrouver un nombre manquant (défi)',
        statement: `Quel nombre faut-il écrire à la place de $\\square$ pour que l'égalité soit vraie ?\n$$${a} + ${b} \\times (\\square - ${c}) = ${res}$$`,
        answer: String(x),
        hint1: `Commence par la dernière opération effectuée : l'addition de $${a}$. Que vaut alors $${b} \\times (\\square - ${c})$ ?`,
        hint2: 'On défait les opérations dans l\'ordre inverse des priorités, en utilisant les opérations réciproques.',
        solution: `**Étape 1** : $${b} \\times (\\square - ${c}) = ${res} - ${a} = ${res - a}$.\n**Étape 2** : $\\square - ${c} = ${res - a} \\div ${b} = ${x - c}$.\n**Étape 3** : $\\square = ${x - c} + ${c} = ${x}$.\n**Vérification** : $${a} + ${b} \\times (${x} - ${c}) = ${a} + ${b} \\times ${x - c} = ${res}$.`,
        _v: { k: '5N1.miss', a, b, c, res, form: 2 }
      });
    }
    let a, b, c, d, vals;
    const forms = [
      (a, b, c, d) => [`${a} + ${b} \\times ${c} - ${d}`, a + b * c - d],
      (a, b, c, d) => [`(${a} + ${b}) \\times ${c} - ${d}`, (a + b) * c - d],
      (a, b, c, d) => [`${a} + ${b} \\times (${c} - ${d})`, a + b * (c - d)],
      (a, b, c, d) => [`(${a} + ${b}) \\times (${c} - ${d})`, (a + b) * (c - d)]
    ];
    do { a = R(2, 9); b = R(2, 9); c = R(4, 9); d = R(1, c - 1); vals = forms.map(f => f(a, b, c, d)[1]); } while (new Set(vals).size < 4);
    const k = R(1, 3), [texK, target] = forms[k](a, b, c, d);
    return this._h5_mcq({
      title: 'Placer des parenthèses',
      statement: `On veut que le calcul $${a} + ${b} \\times ${c} - ${d}$ donne **${target}**.\n**Quelle écriture avec parenthèses convient ?**`,
      hint1: 'Calcule la valeur de chaque proposition en respectant les priorités.',
      hint2: PRIO,
      solution: `On calcule chaque écriture :\n${forms.map(f => { const [s, v] = f(a, b, c, d); return `- $${s} = ${v}$`; }).join('\n')}\n**Conclusion** : seule $${texK}$ donne $${target}$.`,
      _v: { k: '5N1.par', a, b, c, d, target }
    }, `$${texK}$`, forms.filter((f, i) => i !== k).map(f => `$${f(a, b, c, d)[0]}$`));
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
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N1() {
      const a = rnd(3, 12), b = rnd(2, 9), c = rnd(3, 9);
      if (Math.random() < 0.5) {
        const d = rnd(2, 9);
        return {
          type: 'calcul', sujet: 'priorités opératoires', intro: calculDe(), fausse: 2,
          lignes: [`$${a} + ${b} \\times ${c} - ${d}$`, `$= ${a + b} \\times ${c} - ${d}$`, `$= ${(a + b) * c} - ${d}$`, `$= ${(a + b) * c - d}$`],
          pourquoi: 'La multiplication est prioritaire : on ne peut pas commencer par l\'addition.',
          correction: `$${a} + ${b} \\times ${c} - ${d} = ${a} + ${b * c} - ${d} = ${a + b * c - d}$.`,
          demande: NOMBRE, reponse: a + b * c - d,
          indice: 'Quelle opération doit-on faire en premier ?', indice2: 'Souligne la multiplication avant tout autre calcul.'
        };
      }
      const s = a + b + c + rnd(2, 12);
      return {
        type: 'calcul', sujet: 'calculer de gauche à droite', intro: calculDe(), fausse: 3,
        lignes: [`$${s} - ${b} + 2 \\times ${c}$`, `$= ${s} - ${b} + ${2 * c}$`, `$= ${s} - ${b + 2 * c}$`, `$= ${s - b - 2 * c}$`],
        pourquoi: `Entre additions et soustractions, on calcule de gauche à droite : ici on enlève $${b}$, puis on **ajoute** $${2 * c}$.`,
        correction: `$${s} - ${b} + ${2 * c} = ${s - b} + ${2 * c} = ${s - b + 2 * c}$.`,
        demande: NOMBRE, reponse: s - b + 2 * c,
        indice: 'Que fait-on vraiment du dernier nombre : l\'ajouter ou l\'enlever ?', indice2: 'Sans parenthèses, additions et soustractions se font dans l\'ordre de lecture.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_5N1(tier) {
      if (tier > 3) return null;
      const k = tier === 1 ? rnd(3, 9) : rnd(12, 38), a = pick([[98, 2], [97, 3], [95, 5], [99, 1]]);
      return comparer({
        sujet: `On calcule $${k} \\times ${a[0]} + ${k} \\times ${a[1]}$.`,
        lea: `Elle fait les deux multiplications, puis l'addition : $${k * a[0]} + ${k * a[1]} = ${k * 100}$.`,
        tom: `Il écrit $${k} \\times (${a[0]} + ${a[1]}) = ${k} \\times \\square = ${k * 100}$.`,
        answer: '100', indice1: `Le facteur $${k}$ apparaît dans les deux produits.`, indice2: `Calcule la somme entre parenthèses : $${a[0]} + ${a[1]}$.`,
        solution: `$${a[0]} + ${a[1]} = 100$, donc le calcul est égal à $${k} \\times 100 = ${k * 100}$.`,
        choix: 'Quand un même facteur apparaît dans les deux produits, regarde d\'abord la somme des autres facteurs : si elle est simple, factoriser évite deux multiplications.'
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5N1(tier) {
      const b = rnd(tier === 1 ? 3 : 6, tier === 1 ? 9 : 15, [10]), q = rnd(6, tier === 1 ? 15 : 40), r = rnd(1, b - 1), a = b * q + r;
      if (tier === 1) {
        return pick([() => exo({
          title: 'Reste d\'une division euclidienne', skill: 'Effectuer une division euclidienne',
          statement: `On effectue la division euclidienne de $${a}$ par $${b}$. Quel est le **reste** ?`, answer: String(r),
          hint1: `Cherche le plus grand multiple de $${b}$ qui ne dépasse pas $${a}$.`, hint2: `Le reste est toujours plus petit que $${b}$.`,
          solution: `$${b} \\times ${q} = ${b * q}$ et $${b} \\times ${q + 1} = ${b * (q + 1)}$, qui dépasse $${a}$.\n\n$${a} = ${b} \\times ${q} + ${r}$ avec $${r} < ${b}$ : le reste est $${r}$.`
        }), () => {
          const d = pick([3, 9]), l = [];
          while (l.length < 4) { const n = rnd(101, 999), ok = n % d === 0; if (!l.includes(n) && ok === (l.length === 0)) l.push(n); }
          const list = G.shuffle ? G.shuffle(l.slice()) : l.slice().sort(() => Math.random() - 0.5);
          return exo({
            title: 'Critère de divisibilité par 3 ou par 9', skill: 'Utiliser un critère de divisibilité',
            statement: `Parmi les nombres suivants, un seul est divisible par $${d}$. Lequel ?\n\n$$${list.join(' \\qquad ')}$$`, answer: String(l[0]),
            hint1: 'Regarde la somme des chiffres de chaque nombre.', hint2: `Un nombre est divisible par $${d}$ si la somme de ses chiffres est divisible par $${d}$.`,
            solution: `On calcule la somme des chiffres de chaque nombre : ${list.map((n) => `$${n}$ donne $${somme(n)}$`).join(' ; ')}.\n\nSeule la somme $${somme(l[0])}$ est divisible par $${d}$ : c'est donc $${l[0]}$.`
          });
        }])();
      }
      if (tier === 2) {
        return pick([() => {
          const c = pick(['élèves|minibus|places|minibus', 'œufs|boîtes|œufs|boîte', 'photos|pages|photos|page', 'livres|cartons|livres|carton']).split('|');
          return exo({
            title: 'Division euclidienne en situation', skill: 'Résoudre un problème avec une division euclidienne',
            statement: `On veut répartir $${a}$ ${c[0]} dans des ${c[1]} de $${b}$ ${c[2]}. Combien faut-il de ${c[1]} pour tout répartir ?`, answer: String(q + 1),
            hint1: `Effectue la division euclidienne de $${a}$ par $${b}$.`, hint2: 'Que faire du reste ?',
            solution: `$${a} = ${b} \\times ${q} + ${r}$ : on remplit $${q}$ ${c[1]}, et il reste $${r}$ ${c[0]}.\n\nIl faut ${/boîte|page/.test(c[3]) ? 'une' : 'un'} ${c[3]} de plus pour le reste, donc $${q} + 1 = ${q + 1}$ ${c[1]}.`
          });
        }, () => {
          const d = pick([3, 9]), x = rnd(1, 9), z = rnd(0, 9), s = x + z, m = (d - (s % d)) % d;
          return exo({
            title: 'Chiffre manquant et divisibilité', skill: 'Utiliser un critère de divisibilité',
            statement: `Le chiffre des dizaines d'un nombre de trois chiffres est effacé : $${x}\\,\\square\\,${z}$. Quel est le **plus petit** chiffre possible pour que ce nombre soit divisible par $${d}$ ?`, answer: String(m),
            hint1: `Quelle doit être la somme des chiffres d'un nombre divisible par $${d}$ ?`, hint2: `Les deux chiffres connus ont pour somme $${s}$.`,
            solution: `La somme des chiffres connus est $${x} + ${z} = ${s}$. Il faut obtenir un multiple de $${d}$ : le plus petit possible est $${s + m}$, avec le chiffre $${m}$.\n\nLe nombre est $${x}${m}${z}$, et $${x}${m}${z} = ${d} \\times ${(100 * x + 10 * m + z) / d}$.`
          });
        }])();
      }
      if (tier === 3) {
        return pick([() => exo({
          title: 'Retrouver le dividende', skill: 'Utiliser l\'égalité de la division euclidienne',
          statement: `Dans la division euclidienne d'un nombre par $${b}$, le quotient est $${q}$ et le reste est $${r}$. Quel est ce nombre ?`, answer: String(a),
          hint1: 'Écris l\'égalité $a = b \\times q + r$ de la division euclidienne.', hint2: `Calcule d'abord $${b} \\times ${q}$.`,
          solution: `$a = b \\times q + r = ${b} \\times ${q} + ${r} = ${b * q} + ${r} = ${a}$. On vérifie que $${r} < ${b}$.`
        }), () => {
          const n = pick([18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60]), D = [];
          for (let i = 1; i <= n; i++) if (n % i === 0) D.push(i);
          const paires = D.filter((i) => i * i <= n).map((i) => `$${i} \\times ${n / i}$`);
          return exo({
            title: 'Compter les diviseurs', skill: 'Trouver tous les diviseurs d\'un nombre',
            statement: `Combien le nombre $${n}$ a-t-il de diviseurs, en comptant $1$ et lui-même ?`, answer: String(D.length),
            hint1: `Écris $${n}$ comme un produit de deux entiers, de toutes les façons possibles.`, hint2: 'Commence par $1$, puis $2$, puis $3$… et arrête-toi quand les facteurs se croisent.',
            solution: `$${n}$ s'écrit : ${paires.join(' ; ')}.\n\nSes diviseurs sont : $${D.join('$ ; $')}$. Il y en a $${D.length}$.`
          });
        }])();
      }
      const u = pick([[4, 6, 12], [6, 8, 24], [6, 9, 18], [8, 12, 24], [10, 15, 30], [9, 12, 36], [4, 10, 20]]), k = rnd(2, 5), p = rnd(1, Math.min(u[0], u[1]) - 1), N = u[2] * k + p;
      return pick([() => exo({
        title: 'Défi : même reste dans deux divisions', skill: 'Raisonner sur les multiples',
        statement: `Un nombre compris entre $${u[2] * k}$ et $${u[2] * (k + 1)}$ a pour reste $${p}$ quand on le divise par $${u[0]}$, et aussi quand on le divise par $${u[1]}$. Quel est ce nombre ?`, answer: String(N),
        hint1: `Si on enlève $${p}$ à ce nombre, que devient-il par rapport à $${u[0]}$ et à $${u[1]}$ ?`, hint2: `Cherche les multiples communs à $${u[0]}$ et $${u[1]}$.`,
        solution: `En enlevant $${p}$, on obtient un multiple commun de $${u[0]}$ et de $${u[1]}$. Le plus petit multiple commun non nul est $${u[2]}$, et les autres sont ses multiples.\n\nLe seul qui convient est $${u[2]} \\times ${k} = ${u[2] * k}$, donc le nombre est $${u[2] * k} + ${p} = ${N}$.`
      }), () => {
        const lo = rnd(20, 60), hi = lo + rnd(40, 90), first = Math.ceil(lo / b), last = Math.floor(hi / b);
        return exo({
          title: 'Défi : compter des multiples', skill: 'Raisonner sur les multiples',
          statement: `Combien y a-t-il de multiples de $${b}$ entre $${lo}$ et $${hi}$ (bornes comprises) ?`, answer: String(last - first + 1),
          hint1: `Cherche le premier et le dernier multiple de $${b}$ dans cet intervalle.`, hint2: `Écris-les sous la forme $${b} \\times \\dots$`,
          solution: `Le premier est $${b} \\times ${first} = ${b * first}$ et le dernier est $${b} \\times ${last} = ${b * last}$.\n\nLe second facteur prend toutes les valeurs de $${first}$ à $${last}$ : $${last} - ${first} + 1 = ${last - first + 1}$ multiples.`
        });
      }])();
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N1"] = "4b2ba2";
