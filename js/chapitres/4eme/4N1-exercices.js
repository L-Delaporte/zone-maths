// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N1(tier = 1, mastery = 0) {
    return this._h4_run('4N1', tier, mastery);
  },
_h4_base4N1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['prod_two_neg', 'prod_neg_pos', 'quotient_rel', 'square_rel', 'missing_factor']);
      if (subType === 'prod_two_neg') {
        const a = this.randInt(2, 9);
        const b = this.randInt(2, 9);
        const ans = a * b;
        return {
          chapterId: '4N1',
          tier: 1,
          title: "Produit de deux nombres négatifs",
          statement: `Calculer le produit suivant :\n$$P = (-${a}) \\times (-${b})$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Les deux facteurs sont de même signe : le produit est positif. Multiplie ensuite les distances à zéro.",
          solution: `$$(-${a}) \\times (-${b}) = +(${a} \\times ${b}) = ${ans}$$`
        };
      } else if (subType === 'prod_neg_pos') {
        const a = this.randInt(2, 9);
        const b = this.randInt(2, 9);
        const ans = -(a * b);
        const firstNeg = Math.random() > 0.5;
        const expr = firstNeg ? `(-${a}) \\times (+${b})` : `(+${b}) \\times (-${a})`;
        return {
          chapterId: '4N1',
          tier: 1,
          title: "Produit de deux nombres de signes contraires",
          statement: `Calculer le produit suivant :\n$$P = ${expr}$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Règle des signes : le produit de deux nombres de signes différents est TOUJOURS négatif.",
          solution: `$$${expr} = -(${a} \\times ${b}) = ${ans}$$`
        };
      } else if (subType === 'quotient_rel') {
        const b = this.randInt(2, 8);
        const q = this.randInt(2, 9);
        const a = b * q;
        const bothNeg = Math.random() > 0.5;
        const num = -a;
        const den = bothNeg ? -b : b;
        const ans = bothNeg ? q : -q;
        return {
          chapterId: '4N1',
          tier: 1,
          title: "Quotient de deux nombres relatifs",
          statement: `Calculer le quotient suivant :\n$$Q = \\frac{${num}}{${den}}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Pour un quotient, le signe se détermine comme pour un produit : ${bothNeg ? 'les deux nombres sont de même signe, le quotient est positif' : 'les deux nombres sont de signes contraires, le quotient est négatif'}.`,
          solution: `$$Q = \\frac{${num}}{${den}} = ${ans}$$`
        };
      } else if (subType === 'square_rel') {
        const a = this.randInt(2, 9);
        const hasParentheses = Math.random() > 0.5;
        const ans = hasParentheses ? a * a : -(a * a);
        const expr = hasParentheses ? `(-${a})^2` : `-${a}^2`;
        return {
          chapterId: '4N1',
          tier: 1,
          title: hasParentheses ? "Carré d'un nombre négatif entre parenthèses" : "Opposé d'un carré sans parenthèses",
          statement: `Calculer la valeur exacte du nombre suivant :\n$$C = ${expr}$$`,
          type: "exact",
          answer: String(ans),
          hint1: hasParentheses ? `$(-${a})^2 = (-${a}) \\times (-${a}) = +${a * a}$.` : `Attention à la priorité : $-${a}^2 = -(${a} \\times ${a}) = -${a * a}$.`,
          solution: hasParentheses ?
            `$$(-${a})^2 = (-${a}) \\times (-${a}) = ${ans}$$` :
            `$$-${a}^2 = -(${a}^2) = -(${a * a}) = ${ans}$$`
        };
      } else {
        const a = this.randInt(2, 9);
        const xVal = this.randInt(-8, 8, [0]);
        const b = -a * xVal;
        return {
          chapterId: '4N1',
          tier: 1,
          title: "Facteur manquant avec des relatifs",
          statement: `Trouver le nombre relatif $x$ vérifiant l'égalité :\n$$(-${a}) \\times x = ${b}$$`,
          type: "exact",
          answer: String(xVal),
          hint1: `Divise le résultat par $-${a}$ : $x = \\frac{${b}}{-${a}}$.`,
          solution: `$$x = \\frac{${b}}{-${a}} = ${xVal}$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['prod_three', 'prod_four', 'prod_zero', 'sign_rule']);
      if (subType === 'prod_three') {
        const a = this.randInt(-5, -2);
        const b = this.randInt(-4, -2);
        const c = this.randChoice([this.randInt(-4, -2), this.randInt(2, 5)]);
        const ans = a * b * c;
        const negCount = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0) + (c < 0 ? 1 : 0);
        return {
          chapterId: '4N1',
          tier: 2,
          title: "Produit de trois nombres relatifs",
          statement: `Calculer le produit suivant :\n$$P = (${a}) \\times (${b}) \\times (${c})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Compte le nombre de facteurs négatifs ($${negCount}$). Comme ce nombre est ${negCount % 2 === 1 ? 'impair, le résultat est négatif' : 'pair, le résultat est positif'}.`,
          solution: `1. Signe : il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''} (${negCount % 2 === 1 ? 'impair $\\implies -$' : 'pair $\\implies +$'}).\n2. Valeur absolue : $${Math.abs(a)} \\times ${Math.abs(b)} \\times ${Math.abs(c)} = ${Math.abs(ans)}$.\n$$P = ${ans}$$`
        };
      } else if (subType === 'prod_four') {
        let a, b, c, d;
        do {
          a = this.randChoice([-2, -3, 2, 3]);
          b = this.randChoice([-2, -3, 2, 3]);
          c = this.randChoice([-2, -3, 2, 3]);
          d = this.randChoice([-2, -3, 2, 3]);
        } while (a > 0 && b > 0 && c > 0 && d > 0);
        const ans = a * b * c * d;
        const negCount = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0) + (c < 0 ? 1 : 0) + (d < 0 ? 1 : 0);
        return {
          chapterId: '4N1',
          tier: 2,
          title: "Produit de quatre nombres relatifs",
          statement: `Calculer le produit suivant :\n$$P = (${a}) \\times (${b}) \\times (${c}) \\times (${d})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''}. Un nombre ${negCount % 2 === 0 ? 'pair de facteurs négatifs donne un signe +' : 'impair donne un signe -'}.`,
          solution: `Il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''} (${negCount % 2 === 0 ? 'pair $\\implies +$' : 'impair $\\implies -$'}).\n$$P = ${ans}$$`
        };
      } else if (subType === 'prod_zero') {
        const a = this.randInt(-9, -2);
        const b = this.randInt(3, 8);
        const c = this.randInt(-7, -3);
        return {
          chapterId: '4N1',
          tier: 2,
          title: "Produit comportant un facteur nul",
          statement: `Calculer la valeur du produit :\n$$P = (${a}) \\times (${b}) \\times 0 \\times (${c})$$`,
          type: "exact",
          answer: "0",
          placeholder: "Ex: 0",
          hint1: "Tout produit comportant le facteur 0 est immédiatement égal à 0.",
          solution: `Le produit comporte le facteur 0, donc :\n$$P = 0$$`
        };
      } else {
        const nbNeg = this.randChoice([3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25]);
        const nbPos = this.randInt(4, 18);
        const isPair = nbNeg % 2 === 0;
        const ans = isPair ? "positif" : "négatif";
        const other = isPair ? "négatif" : "positif";
        const opts = this.shuffle(["positif", "négatif", "nul", "on ne peut pas savoir"]);
        return {
          chapterId: '4N1',
          tier: 2,
          title: "Signe d'un produit de nombreux facteurs",
          statement: `Un produit est composé de $${nbNeg}$ facteurs négatifs non nuls et de $${nbPos}$ facteurs positifs.\n**Quel est le signe du résultat ?**`,
          type: "mcq",
          options: opts,
          answer: ans,
          correctIndex: opts.indexOf(ans),
          hint1: `Seul le nombre de facteurs négatifs compte ($${nbNeg}$). $${nbNeg}$ est-il pair ou impair ?`,
          solution: `Il y a $${nbNeg}$ facteurs négatifs. Comme $${nbNeg}$ est un nombre **impair**, le résultat est **négatif**.`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['prod_sub_prod', 'add_prod', 'par_mult', 'prod_add_prod']);
      if (subType === 'prod_sub_prod') {
        const a = this.randInt(-8, -2);
        const b = this.randInt(3, 7);
        const c = this.randInt(-6, -2);
        const d = this.randInt(-5, -2);
        const prod1 = a * b;
        const prod2 = c * d;
        const ans = prod1 - prod2;
        return {
          chapterId: '4N1',
          tier: 3,
          title: "Priorités opératoires : différence de deux produits",
          statement: `Calculer l'expression numérique suivante :\n$$E = (${a}) \\times ${b} - (${c}) \\times (${d})$$`,
          type: "exact",
          answer: String(ans),
          hint1: "La multiplication est prioritaire sur la soustraction. Calcule d'abord les deux produits séparément.",
          solution: `1. Premier produit : $(${a}) \\times ${b} = ${prod1}$.\n2. Deuxième produit : $(${c}) \\times (${d}) = ${prod2}$.\n3. Différence finale :\n$$E = ${prod1} - (${prod2}) = ${ans}$$`
        };
      } else if (subType === 'add_prod') {
        let a, b, c;
        do {
          a = this.randInt(-15, 15, [0]);
          b = this.randInt(-6, 6, [0, 1, -1]);
          c = this.randInt(-5, 5, [0, 1, -1]);
        } while (a > 0 && b > 0 && c > 0);
        const ans = a + b * c;
        return {
          chapterId: '4N1',
          tier: 3,
          title: "Priorités opératoires : addition et produit relatif",
          statement: `Calculer l'expression numérique suivante :\n$$F = ${a} + (${b}) \\times (${c})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `La multiplication est prioritaire : calcule d'abord $(${b}) \\times (${c}) = ${b * c}$.`,
          solution: `$$F = ${a} + (${b * c}) = ${ans}$$`
        };
      } else if (subType === 'par_mult') {
        const a = this.randInt(-8, -1);
        const b = this.randInt(2, 9);
        const c = this.randInt(-5, -2);
        const parVal = a - b;
        const ans = parVal * c;
        return {
          chapterId: '4N1',
          tier: 3,
          title: "Priorités opératoires avec parenthèses",
          statement: `Calculer l'expression numérique suivante :\n$$G = (${a} - ${b}) \\times (${c})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule d'abord l'opération entre parenthèses : $${a} - ${b} = ${parVal}$.`,
          solution: `1. Parenthèse : $${a} - ${b} = ${parVal}$.\n2. Produit : $(${parVal}) \\times (${c}) = ${ans}$.`
        };
      } else {
        const a = this.randInt(-6, -2);
        const b = this.randInt(-5, -2);
        const c = this.randInt(-4, -2);
        const d = this.randInt(2, 6);
        const ans = a * b + c * d;
        return {
          chapterId: '4N1',
          tier: 3,
          title: "Somme de deux produits signés",
          statement: `Calculer l'expression numérique suivante :\n$$H = (${a}) \\times (${b}) + (${c}) \\times ${d}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule les deux produits : $(${a}) \\times (${b}) = ${a * b}$ et $(${c}) \\times ${d} = ${c * d}$.`,
          solution: `$$H = (${a * b}) + (${c * d}) = ${ans}$$`
        };
      }
    } else {
      const rel = (v) => (v < 0 ? `(${v})` : `${v}`);
      let q1, q2, p1, p2, p3, Q;
      do {
        Q = this.randInt(-9, 9, [0, 1, -1]);
        q1 = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
        q2 = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 10, 15]);
        p1 = this.randChoice([-10, -9, -8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 9, 10]);
        p2 = this.randChoice([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        p3 = (Q * q1 * q2) / (p1 * p2);
      } while (!Number.isInteger(p3) || Math.abs(p3) < 2 || Math.abs(p3) > 15 || (p1 < 0) + (p2 < 0) + (p3 < 0) === 0);
      const numVal = p1 * p2 * p3;
      const denVal = q1 * q2;
      const base = this.randChoice([-4, -3, -2, 2, 3]);
      const n = base === -4 || base === 3 ? 2 : this.randChoice([2, 3]);
      const m = this.randInt(2, 5);
      const powerVal = Math.pow(base, n) * Math.pow(-1, m);
      const op = this.randChoice(['+', '-']);
      const ans = op === '+' ? Q + powerVal : Q - powerVal;
      const numStr = `${rel(p1)} \\times ${rel(p2)} \\times ${rel(p3)}`;
      const denStr = `${rel(q1)} \\times ${rel(q2)}`;
      const powerPart = `${rel(base)}^${n} \\times (-1)^${m}`;
      const textExpr = `\\frac{${numStr}}{${denStr}} ${op} ${powerPart}`;
      return {
        chapterId: '4N1',
        tier: 4,
        title: "Défi : Chaîne complexe de relatifs avec puissances et quotient",
        statement: `Calculer la valeur exacte de l'expression suivante :\n$$A = ${textExpr}$$`,
        type: "exact",
        answer: String(ans),
        hint1: `Calcule la fraction en conservant l'égalité complète : $\\frac{${numStr}}{${denStr}} = \\frac{${numVal}}{${denVal}} = ${Q}$. Puis calcule le terme avec puissances : $${powerPart} = ${powerVal}$.`,
        solution: `$$A = ${textExpr} = \\frac{${numVal}}{${denVal}} ${op} ${rel(powerVal)} = ${Q} ${op} ${rel(powerVal)} = ${ans}$$`
      };    }
  },
_h4_fams4N1(t) {
    const Q = o => this._h4_Q('4N1', t, o);
    const r = v => this._h4_r(v);
    const fd = v => this.formatDecimal(v);
    const H2_SIGNES = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif. On calcule ensuite le produit (ou le quotient) des distances à zéro.";
    const H2_PRIO = "**Priorités opératoires** : on effectue d'abord les calculs entre parenthèses (ou crochets), ensuite les puissances, puis les multiplications et divisions de gauche à droite, et enfin les additions et soustractions de gauche à droite.";
    const T = {
      1: [
        () => {
          const a = this.randChoice([0.5, 0.2, 0.25, 1.5, 2.5, 0.1]) * this.randChoice([1, -1]);
          const mult = { 0.5: [2, 4, 6, 8, 10, 12], 0.2: [5, 10, 15, 20], 0.25: [4, 8, 12, 16], 1.5: [2, 4, 6, 8], 2.5: [2, 4, 6], 0.1: [3, 7, 20, 30] }[Math.abs(a)];
          const b = this.randChoice(mult) * (a > 0 ? -1 : this.randChoice([1, -1]));
          const p = this.roundNum(a * b);
          const same = (a < 0) === (b < 0);
          return Q({
            title: 'Produit de deux décimaux relatifs',
            statement: `Calculer le produit suivant :\n$$P = ${r(a)} \\times ${r(b)}$$`,
            answer: String(p),
            hint1: 'Détermine d\'abord le signe du résultat, puis multiplie les distances à zéro.',
            hint2: H2_SIGNES,
            solution: `**Étape 1 (signe).** Les deux facteurs sont ${same ? 'de même signe' : 'de signes contraires'}, donc le produit est ${same ? 'positif' : 'négatif'}.\n**Étape 2 (distance à zéro).** $${fd(Math.abs(a))} \\times ${fd(Math.abs(b))} = ${fd(Math.abs(p))}$.\n**Conclusion :** $$P = ${r(a)} \\times ${r(b)} = ${fd(p)}$$`,
            _v: { k: '4N1.prodDec', a, b }
          });
        },
        () => {
          const sd = this.randChoice([1, -1]);
          const sq = sd > 0 ? -1 : this.randChoice([1, -1]);
          const d = this.randInt(2, 12) * sd;
          const qv = this.randInt(2, 12) * sq;
          const n = d * qv;
          const same = (n < 0) === (d < 0);
          return Q({
            title: 'Quotient de deux relatifs (énoncé en mots)',
            statement: `Calculer le quotient de $${fd(n)}$ par $${fd(d)}$.`,
            answer: String(qv),
            hint1: `« Le quotient de $a$ par $b$ » s'écrit $\\frac{a}{b}$ : le premier nombre cité est au numérateur.`,
            hint2: H2_SIGNES,
            solution: `**Étape 1 (écriture).** Le quotient de $${fd(n)}$ par $${fd(d)}$ est $\\frac{${fd(n)}}{${fd(d)}}$.\n**Étape 2 (signe).** Les deux nombres sont ${same ? 'de même signe : le quotient est positif' : 'de signes contraires : le quotient est négatif'}.\n**Étape 3 (distance à zéro).** $${Math.abs(n)} \\div ${Math.abs(d)} = ${Math.abs(qv)}$.\n**Conclusion :** $$\\frac{${fd(n)}}{${fd(d)}} = ${qv}$$`,
            _v: { k: '4N1.quotMots', n, d }
          });
        }
      ],
      2: [
        () => {
          let a, b, c;
          do {
            a = this.randInt(2, 9) * this.randChoice([1, -1]);
            b = this.randInt(2, 9) * this.randChoice([1, -1]);
            c = this.randChoice([2, 3, 4, 5, 6]) * this.randChoice([1, -1]);
          } while ((a * b) % c !== 0 || Math.abs(a * b / c) < 2 || (a > 0 && b > 0 && c > 0));
          const v = a * b / c;
          const nNeg = (a < 0) + (b < 0) + (c < 0);
          return Q({
            title: 'Quotient d\'un produit de relatifs',
            statement: `Calculer :\n$$Q = \\frac{${r(a)} \\times ${r(b)}}{${fd(c)}}$$`,
            answer: String(v),
            hint1: 'Calcule d\'abord le produit au numérateur, puis divise par le dénominateur (ou compte directement les signes « $-$ »).',
            hint2: `${H2_SIGNES} Dans un produit ou un quotient de plusieurs nombres, le résultat est négatif si le nombre de signes « $-$ » est impair.`,
            solution: `**Étape 1 (numérateur).** $${r(a)} \\times ${r(b)} = ${a * b}$.\n**Étape 2 (division).** $\\frac{${a * b}}{${fd(c)}} = ${v}$ (il y a ${nNeg} signe${nNeg > 1 ? 's' : ''} « $-$ », nombre ${nNeg % 2 ? 'impair : résultat négatif' : 'pair : résultat positif'}).\n**Conclusion :** $$Q = ${v}$$`,
            _v: { k: '4N1.quotProd', a, b, c }
          });
        },
        () => {
          const cube = Math.random() < 0.6;
          const a = cube ? this.randInt(2, 5) : 1;
          const n = cube ? 3 : this.randInt(5, 20);
          const v = Math.pow(-a, n);
          const expr = cube ? `(-${a})^3` : `(-1)^{${n}}`;
          return Q({
            title: cube ? 'Cube d\'un nombre négatif' : 'Puissance de $-1$',
            statement: `Calculer :\n$$C = ${expr}$$`,
            answer: String(v),
            hint1: `Écris la puissance comme un produit de ${n} facteurs égaux, puis compte les facteurs négatifs.`,
            hint2: 'Un produit de facteurs négatifs est **positif** si le nombre de facteurs est **pair**, **négatif** s\'il est **impair**.',
            solution: cube
              ? `**Étape 1.** $(-${a})^3 = (-${a}) \\times (-${a}) \\times (-${a})$ : trois facteurs négatifs, nombre impair, donc le résultat est négatif.\n**Étape 2.** $${a} \\times ${a} \\times ${a} = ${a * a * a}$.\n**Conclusion :** $$C = ${v}$$`
              : `$(-1)^{${n}}$ est le produit de $${n}$ facteurs égaux à $-1$. Comme $${n}$ est ${n % 2 ? 'impair' : 'pair'}, le résultat est ${n % 2 ? 'négatif' : 'positif'}.\n**Conclusion :** $$C = ${v}$$`,
            _v: { k: '4N1.puis', a, n }
          });
        }
      ],
      3: [
        () => {
          let a, b, c, d;
          do {
            a = this.randInt(-12, 12, [0]);
            b = this.randInt(2, 9) * this.randChoice([1, -1]);
            c = this.randInt(2, 9) * this.randChoice([1, -1]);
            d = this.randInt(2, 6) * this.randChoice([1, -1]);
          } while ((b * c) % d !== 0 || (a > 0 && b > 0 && c > 0 && d > 0));
          const p = b * c, qd = p / d, v = a - qd;
          return Q({
            title: 'Enchaînement : soustraction, produit et quotient',
            statement: `Calculer en respectant les priorités opératoires :\n$$E = ${fd(a)} - ${r(b)} \\times ${r(c)} \\div ${r(d)}$$`,
            answer: String(v),
            hint1: 'La soustraction attend : effectue d\'abord la multiplication puis la division, de gauche à droite.',
            hint2: H2_PRIO,
            solution: `**Étape 1 (produit).** $${r(b)} \\times ${r(c)} = ${p}$.\n**Étape 2 (quotient).** $${r(p)} \\div ${r(d)} = ${qd}$.\n**Étape 3 (soustraction).** $${fd(a)} - ${r(qd)} = ${v}$.\n**Conclusion :** $$E = ${v}$$`,
            _v: { k: '4N1.chaine', a, b, c, d }
          });
        },
        () => {
          const T0 = this.randInt(-4, 9);
          const b = this.randInt(2, 4);
          const n = this.randInt(3, 8);
          const v = T0 + n * -b;
          const city = this.randChoice(['Briançon', 'Chamonix', 'Strasbourg', 'Besançon', 'Clermont-Ferrand']);
          return Q({
            title: 'Problème : baisse de température',
            statement: `À ${city}, à 18 h, la température est de $${fd(T0)}$ °C. Elle baisse ensuite de $${b}$ °C par heure pendant $${n}$ heures.\n**Quelle est la température (en °C) au bout de ces ${n} heures ?**`,
            answer: String(v),
            hint1: `Une baisse de ${b} °C par heure correspond à une variation de $-${b}$ à chaque heure : calcule la variation totale, puis ajoute-la à la température de départ.`,
            hint2: `Variation totale = (nombre d'heures) $\\times$ (variation par heure). ${H2_SIGNES}`,
            solution: `**Étape 1 (variation totale).** $${n} \\times (-${b}) = ${-n * b}$ : la température baisse de $${n * b}$ °C.\n**Étape 2 (température finale).** $${fd(T0)} + (${-n * b}) = ${v}$.\n**Conclusion :** au bout de ${n} heures, il fait $${v}$ °C.`,
            _v: { k: '4N1.temp', T0, b, n }
          });
        },
        () => {
          let a, b, c, d;
          do {
            a = this.randInt(-15, 15, [0]); b = this.randInt(-15, 15, [0]);
            c = this.randInt(-9, 9, [0]); d = this.randInt(-9, 9, [0]);
          } while (Math.abs(c - d) < 2 || (a - b) === 0 || (a - b) % (c - d) !== 0 || Math.abs((a - b) / (c - d)) < 2 || (a > 0 && b > 0 && c > 0 && d > 0));
          const nu = a - b, de = c - d, v = nu / de;
          return Q({
            title: 'Quotient de deux différences',
            statement: `Calculer :\n$$F = \\frac{${fd(a)} - ${r(b)}}{${fd(c)} - ${r(d)}}$$`,
            answer: String(v),
            hint1: 'Le trait de fraction joue le rôle de parenthèses : calcule séparément le numérateur et le dénominateur.',
            hint2: `Soustraire un nombre, c'est ajouter son opposé : $a - (-b) = a + b$. ${H2_SIGNES}`,
            solution: `**Étape 1 (numérateur).** $${fd(a)} - ${r(b)} = ${nu}$.\n**Étape 2 (dénominateur).** $${fd(c)} - ${r(d)} = ${de}$.\n**Étape 3 (quotient).** $\\frac{${nu}}{${de}} = ${v}$.\n**Conclusion :** $$F = ${v}$$`,
            _v: { k: '4N1.quotDiff', a, b, c, d }
          });
        }
      ],
      4: [
        () => {
          let a, b, c, d, e, inner, v;
          do {
            a = this.randInt(-20, 20, [0]); b = this.randInt(2, 6) * this.randChoice([1, -1]);
            c = this.randInt(-8, 8, [0]); d = this.randInt(-8, 8, [0]);
            e = this.randInt(2, 7) * this.randChoice([1, -1]);
            inner = a - b * (c - d); v = inner / e;
          } while (c === d || !Number.isInteger(v) || v === 0 || (a > 0 && b > 0 && c > 0 && d > 0 && e > 0));
          return Q({
            title: 'Défi : expression avec crochets',
            statement: `Calculer en détaillant les étapes :\n$$G = \\left[${fd(a)} - ${r(b)} \\times (${fd(c)} - ${r(d)})\\right] \\div ${r(e)}$$`,
            answer: String(v),
            hint1: 'Travaille de l\'intérieur vers l\'extérieur : parenthèses, puis produit, puis le crochet, et enfin la division.',
            hint2: H2_PRIO,
            solution: `**Étape 1 (parenthèses).** $${fd(c)} - ${r(d)} = ${c - d}$.\n**Étape 2 (produit).** $${r(b)} \\times ${r(c - d)} = ${b * (c - d)}$.\n**Étape 3 (crochet).** $${fd(a)} - ${r(b * (c - d))} = ${inner}$.\n**Étape 4 (division).** $${r(inner)} \\div ${r(e)} = ${v}$.\n**Conclusion :** $$G = ${v}$$`,
            _v: { k: '4N1.crochets', a, b, c, d, e }
          });
        },
        () => {
          let vals, s;
          do {
            vals = Array.from({ length: 5 }, () => this.randInt(-12, 6));
            s = vals.reduce((x, y) => x + y, 0);
          } while (s % 5 !== 0 || s >= 0);
          const m = s / 5;
          const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
          return Q({
            title: 'Problème : moyenne de températures relatives',
            statement: `Températures relevées à 7 h une semaine d'hiver (en °C) :\n\n${jours.map((j, i) => `${j} : $${fd(vals[i])}$`).join(' ; ')}.\n\n**Calculer la température moyenne (en °C) sur ces cinq jours.**`,
            answer: String(m),
            hint1: 'Additionne les cinq températures (regroupe les positives d\'un côté, les négatives de l\'autre), puis divise la somme par le nombre de jours.',
            hint2: `Moyenne = (somme des valeurs) $\\div$ (nombre de valeurs). Le quotient d'un nombre négatif par un nombre positif est négatif.`,
            solution: `**Étape 1 (somme).** $${vals.map((v, i) => (i ? (v < 0 ? `- ${-v}` : `+ ${v}`) : fd(v))).join(' ')} = ${s}$.\n**Étape 2 (division).** $${s} \\div 5 = ${m}$.\n**Conclusion :** la température moyenne est $${m}$ °C.`,
            _v: { k: '4N1.moyTemp', vals }
          });
        },
        () => {
          const a = this.randInt(2, 4), b = this.randInt(2, 7), c = this.randInt(-9, 9, [0]);
          const x = this.randInt(-5, -2);
          const v = a * x * x - b * x + c;
          const cs = c < 0 ? `- ${-c}` : `+ ${c}`;
          return Q({
            title: 'Défi : valeur d\'une expression pour un nombre négatif',
            statement: `Calculer la valeur de l'expression $A = ${a}x^2 - ${b}x ${cs}$ pour $x = ${x}$.`,
            answer: String(v),
            hint1: `Remplace chaque $x$ par $(${x})$ **avec des parenthèses**, puis respecte les priorités : le carré d'abord.`,
            hint2: `Le carré d'un nombre négatif est positif : $(${x})^2 = (${x}) \\times (${x})$. De même, $-${b} \\times (${x})$ est le produit de deux nombres négatifs. Les puissances passent avant les multiplications.`,
            solution: `**Étape 1 (substitution).** $A = ${a} \\times (${x})^2 - ${b} \\times (${x}) ${cs}$.\n**Étape 2 (carré).** $(${x})^2 = ${x * x}$, donc $${a} \\times ${x * x} = ${a * x * x}$.\n**Étape 3 (produit).** $-${b} \\times (${x}) = ${-b * x}$.\n**Étape 4 (somme).** $${a * x * x} + ${-b * x} ${cs} = ${v}$.\n**Conclusion :** pour $x = ${x}$, $A = ${v}$.`,
            _v: { k: '4N1.subst', a, b, c, x }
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
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N1() {
      const a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5);
      const v1 = Math.random() < 0.5;
      return {
        type: 'calcul', sujet: 'signe d\'un produit', intro: calculDe(), fausse: v1 ? 2 : 3,
        lignes: v1 ? [`$(-${a}) \\times (-${b}) \\times (-${c})$`, `$= -${a * b} \\times (-${c})$`, `$= ${a * b * c}$`]
          : [`$(-${a}) \\times (-${b}) \\times (-${c})$`, `$= ${a * b} \\times (-${c})$`, `$= ${a * b * c}$`],
        pourquoi: v1 ? 'Le produit de deux nombres négatifs est **positif**.' : 'Le produit d\'un nombre positif par un nombre négatif est **négatif**.',
        correction: `$${a * b} \\times (-${c}) = -${a * b * c}$. Trois facteurs négatifs : le produit est négatif.`,
        demande: NOMBRE, reponse: -a * b * c,
        indice: 'Compte les facteurs négatifs.', indice2: 'Traite le signe d\'abord, puis les distances à zéro, étape par étape.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N1"] = "004ebf";
