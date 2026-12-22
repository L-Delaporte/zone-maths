// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N3(tier = 1, mastery = 0) {
    return this._h4_run('4N3', tier, mastery);
  },
_h4_base4N3(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['power_of_10', 'power_small_int', 'power_neg_base', 'power_one_zero', 'count_zeros']);
      if (subType === 'power_of_10') {
        const exp = this.randInt(2, 5);
        const isPos = Math.random() > 0.4;
        const actualExp = isPos ? exp : -exp;
        const ans = Math.pow(10, actualExp);
        const ansStr = isPos ? String(ans) : ans.toFixed(exp);
        return {
          chapterId: '4N3',
          tier: 1,
          title: "Écriture décimale d'une puissance de 10",
          statement: `Écrire sous forme décimale le nombre suivant :\n$$N = 10^{${actualExp}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: isPos ? "Ex : 1000" : "Ex : 0,01",
          hint1: actualExp > 0 ? `Un 1 suivi de ${actualExp} zéros.` : `Le chiffre 1 placé au rang ${Math.abs(actualExp)} après la virgule.`,
          solution: `$$10^{${actualExp}} = ${ansStr}$$`
        };
      } else if (subType === 'power_small_int') {
        const pairs = [
          { a: 2, n: this.randInt(2, 6) },
          { a: 3, n: this.randInt(2, 4) },
          { a: 4, n: this.randInt(2, 3) },
          { a: 5, n: this.randInt(2, 3) },
          { a: 6, n: 2 },
          { a: 7, n: 2 },
          { a: 8, n: 2 },
          { a: 9, n: 2 },
          { a: 10, n: this.randInt(2, 4) },
          { a: 11, n: 2 },
          { a: 12, n: 2 },
          { a: 15, n: 2 }
        ];
        const c = this.randChoice(pairs);
        const ans = Math.pow(c.a, c.n);
        return {
          chapterId: '4N3',
          tier: 1,
          title: "Puissance d'un nombre entier",
          statement: `Calculer la valeur du nombre suivant :\n$$A = ${c.a}^{${c.n}}$$`,
          type: 'exact',
          answer: String(ans),
          hint1: `$${c.a}^{${c.n}}$ est le produit de ${c.n} facteurs tous égaux à ${c.a}.`,
          solution: `$$${c.a}^{${c.n}} = ${Array(c.n).fill(c.a).join(' \\times ')} = ${ans}$$`
        };
      } else if (subType === 'power_neg_base') {
        const base = this.randChoice([-2, -3, -4, -5, -6, -7, -10]);
        const n = (Math.abs(base) === 2) ? this.randInt(2, 5) : ((Math.abs(base) === 3) ? this.randInt(2, 4) : 2);
        const ans = Math.pow(base, n);
        const isOdd = n % 2 !== 0;
        return {
          chapterId: '4N3',
          tier: 1,
          title: "Puissance d'un nombre négatif",
          statement: `Calculer la valeur de :\n$$B = (${base})^{${n}}$$`,
          type: 'exact',
          answer: String(ans),
          hint1: `L'exposant est ${n} (${isOdd ? 'impair' : 'pair'}), donc le résultat est ${isOdd ? 'négatif' : 'positif'}.`,
          solution: `$$(${base})^{${n}} = ${Array(n).fill(`(${base})`).join(' \\times ')} = ${ans}$$`
        };
      } else if (subType === 'power_one_zero') {
        const a = this.randInt(3, 19);
        const isZero = Math.random() > 0.5;
        const exp = isZero ? 0 : 1;
        const ans = isZero ? 1 : a;
        return {
          chapterId: '4N3',
          tier: 1,
          title: "Exposant 0 ou 1",
          statement: `Calculer la valeur de :\n$$C = ${a}^{${exp}}$$`,
          type: 'exact',
          answer: String(ans),
          hint1: isZero ? "Règle : pour tout nombre non nul $a$, on a $a^0 = 1$." : "Règle : pour tout nombre $a$, on a $a^1 = a$.",
          solution: isZero ? `**Méthode.** Par convention, $a^0 = 1$ pour tout nombre $a$ non nul.\n\n$$${a}^{0} = 1$$` : `**Méthode.** Par convention, $a^1 = a$ pour tout nombre $a$ (un seul facteur égal à $a$).\n\n$$${a}^{1} = ${a}$$`
        };
      } else {
        const exp = this.randInt(3, 8);
        return {
          chapterId: '4N3',
          tier: 1,
          title: "Nombre de zéros d'une puissance de 10",
          statement: `Combien de zéros comporte l'écriture décimale du nombre $10^{${exp}}$ ?`,
          type: 'exact',
          answer: String(exp),
          hint1: "Pour $n > 0$, $10^n$ s'écrit avec un 1 suivi de $n$ zéros.",
          solution: `$$10^{${exp}} = 1\\underbrace{00\\dots0}_{${exp}\\text{ zéros}}$$ Il y a donc **${exp}** zéros.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['prod_10', 'quot_10', 'pow_pow_10', 'prod_quot_mixed', 'same_exp_prod']);
      if (subType === 'prod_10') {
        const a = this.randInt(-5, 6);
        const b = this.randInt(-5, 6, [0]);
        const ansExp = a + b;
        return {
          chapterId: '4N3',
          tier: 2,
          title: "Produit de puissances de 10",
          statement: `Écrire sous la forme d'une seule puissance de 10 : $10^n$.\n**Donner la valeur de l'exposant $n$** pour :\n$$10^{${a}} \\times 10^{${b}}$$`,
          type: 'exact',
          answer: String(ansExp),
          hint1: "Formule : $10^a \\times 10^b = 10^{a + b}$.",
          solution: `$$10^{${a}} \\times 10^{${b}} = 10^{${a} + (${b})} = 10^{${ansExp}} \\implies n = ${ansExp}$$`
        };
      } else if (subType === 'quot_10') {
        const a = this.randInt(-5, 6);
        const b = this.randInt(-5, 6, [0]);
        const ansExp = a - b;
        return {
          chapterId: '4N3',
          tier: 2,
          title: "Quotient de puissances de 10",
          statement: `Écrire sous la forme d'une seule puissance de 10 : $10^n$.\n**Donner la valeur de l'exposant $n$** pour :\n$$\\frac{10^{${a}}}{10^{${b}}}$$`,
          type: 'exact',
          answer: String(ansExp),
          hint1: "Formule : $\\frac{10^a}{10^b} = 10^{a - b}$.",
          solution: `$$\\frac{10^{${a}}}{10^{${b}}} = 10^{${a} - (${b})} = 10^{${ansExp}} \\implies n = ${ansExp}$$`
        };
      } else if (subType === 'pow_pow_10') {
        const a = this.randInt(2, 5);
        const b = this.randInt(2, 4);
        const sign = Math.random() > 0.5 ? 1 : -1;
        const actualA = a * sign;
        const ansExp = actualA * b;
        return {
          chapterId: '4N3',
          tier: 2,
          title: "Puissance d'une puissance de 10",
          statement: `Écrire sous la forme $10^n$.\n**Donner la valeur de l'exposant $n$** pour :\n$$(10^{${actualA}})^{${b}}$$`,
          type: 'exact',
          answer: String(ansExp),
          hint1: "Formule : $(10^a)^b = 10^{a \\times b}$.",
          solution: `$$(10^{${actualA}})^{${b}} = 10^{${actualA} \\times ${b}} = 10^{${ansExp}} \\implies n = ${ansExp}$$`
        };
      } else if (subType === 'prod_quot_mixed') {
        const a = this.randInt(2, 6);
        const b = this.randInt(2, 5);
        const c = this.randInt(1, 4);
        const ansExp = (a + b) - c;
        return {
          chapterId: '4N3',
          tier: 2,
          title: "Calcul combiné de puissances de 10",
          statement: `Écrire sous la forme $10^n$ et donner la valeur de l'exposant $n$ pour :\n$$\\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}}$$`,
          type: 'exact',
          answer: String(ansExp),
          hint1: `Conserve la fraction dans les étapes : $\\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}} = \\frac{10^{${a + b}}}{10^{${c}}} = 10^{${a + b} - ${c}}$.`,
          solution: `$$\\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}} = \\frac{10^{${a + b}}}{10^{${c}}} = 10^{${a + b} - ${c}} = 10^{${ansExp}} \\implies n = ${ansExp}$$`
        };
      } else {
        const n = this.randInt(2, 5);
        const [b1, b2] = Math.random() < 0.5 ? [2, 5] : [5, 2];
        const dev = (b) => `(${Array(n).fill(b).join(' \\times ')})`;
        return {
          chapterId: '4N3',
          tier: 2,
          title: "Regrouper des facteurs 2 et 5",
          statement: `Écrire sous la forme d'une puissance de 10 : $10^k$.\n**Quelle est la valeur de l'exposant $k$** pour le produit :\n$$${b1}^{${n}} \\times ${b2}^{${n}}$$`,
          type: 'exact',
          answer: String(n),
          hint1: "Écris chaque puissance sous forme développée, puis forme des paires $2 \\times 5$ : chaque paire vaut 10.",
          solution: `$$${b1}^{${n}} \\times ${b2}^{${n}} = ${dev(b1)} \\times ${dev(b2)}$$\nOn forme ${n} paires $2 \\times 5$, chacune égale à 10 :\n$$${Array(n).fill('(2 \\times 5)').join(' \\times ')} = ${Array(n).fill('10').join(' \\times ')} = 10^{${n}} \\implies k = ${n}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['large_sci', 'small_sci', 'dec_from_sci']);
      if (subType === 'large_sci') {
        const a = this.randInt(2, 9);
        const exp = this.randChoice([3, 4, 5, 6]);
        const val = this.formatThousands(a * Math.pow(10, exp));
        return {
          chapterId: '4N3',
          tier: 3,
          title: "Notation scientifique d'un grand nombre",
          statement: `Donner l'écriture scientifique du nombre $N = ${val}$.\nQuelle est la valeur de l'exposant $k$ dans l'écriture $${a} \\times 10^k$ ?`,
          type: 'exact',
          answer: String(exp),
          hint1: "La notation scientifique s'écrit $a \\times 10^k$ avec $1 \\le a < 10$. Compte de combien de rangs on décale la virgule.",
          solution: `$$${val} = ${a} \\times 10^{${exp}} \\implies k = ${exp}$$`
        };
      } else if (subType === 'small_sci') {
        const a = this.randInt(2, 9);
        const exp = this.randChoice([-2, -3, -4, -5]);
        const val = (a * Math.pow(10, exp)).toFixed(Math.abs(exp));
        return {
          chapterId: '4N3',
          tier: 3,
          title: "Notation scientifique d'un petit nombre décimal",
          statement: `Donner l'écriture scientifique du nombre $M = ${val}$.\nQuelle est la valeur de l'exposant $k$ dans l'écriture $${a} \\times 10^k$ ?`,
          type: 'exact',
          answer: String(exp),
          hint1: "Déplace la virgule vers la droite jusqu'au premier chiffre non nul. L'exposant sera négatif.",
          solution: `$$${val} = ${a} \\times 10^{${exp}} \\implies k = ${exp}$$`
        };
      } else {
        const a = this.randInt(2, 8);
        const exp = this.randInt(2, 4);
        const ans = a * Math.pow(10, exp);
        return {
          chapterId: '4N3',
          tier: 3,
          title: "Écriture décimale à partir de la notation scientifique",
          statement: `Écrire sous forme décimale entière le nombre :\n$$S = ${a} \\times 10^{${exp}}$$`,
          type: 'exact',
          answer: String(ans),
          hint1: `Multiplie $${a}$ par $10^{${exp}} = ${Math.pow(10, exp)}$.`,
          solution: `$$${a} \\times 10^{${exp}} = ${a} \\times ${Math.pow(10, exp)} = ${ans}$$`
        };
      }
    } else {
      let a, b, c, m;
      do {
        a = this.randInt(2, 9);
        b = this.randChoice([2, 3, 4, 5, 6, 8, 12, 15, 25]);
        c = this.randChoice([2, 3, 4, 5, 6, 8, 12]);
        m = a * b / c;
      } while (Math.round(m * 100) / 100 !== m || m === 1);
      const p = this.randInt(2, 8);
      const q = this.randInt(-6, 4, [0, 1]);
      const r = this.randChoice([-2, -1, 2, 3]);
      const sExp = this.randChoice([2, 3]);
      const e10 = p + q - r * sExp;
      let k = 0;
      let M = m;
      while (M >= 10) { M = this.roundNum(M / 10); k++; }
      while (M < 1) { M = this.roundNum(M * 10); k--; }
      const finalExp = e10 + k;
      const pw = (x) => `10^{${x}}`;
      const fd = (x) => this.formatDecimal(x);
      const expr = `\\frac{${a} \\times ${pw(p)} \\times ${b} \\times ${pw(q)}}{${c} \\times (${pw(r)})^{${sExp}}}`;
      const norm = k === 0 ? '' : ` = ${fd(M)} \\times ${pw(k)} \\times ${pw(e10)} = ${fd(M)} \\times ${pw(finalExp)}`;
      return {
        chapterId: '4N3',
        tier: 4,
        title: "Défi : Grand quotient de puissances (Notation scientifique)",
        statement: `On donne l'expression suivante :\n$$C = ${expr}$$\n\nL'écriture scientifique de $C$ est de la forme $a \\times 10^k$ avec $1 \\le a < 10$.\n**Donner la valeur de l'exposant entier $k$.**`,
        type: 'exact',
        answer: String(finalExp),
        hint1: "Regroupe les nombres d'un côté et les puissances de 10 de l'autre, puis écris le résultat en notation scientifique.",
        hint2: `Nombres : $\\frac{${a} \\times ${b}}{${c}} = ${fd(m)}$. Puissances : $\\frac{${pw(p)} \\times ${pw(q)}}{${pw(r * sExp)}} = ${pw(e10)}$.`,
        solution: `$$C = \\frac{${a} \\times ${b}}{${c}} \\times \\frac{${pw(p)} \\times ${pw(q)}}{${pw(r * sExp)}} = ${fd(m)} \\times ${pw(e10)}${norm}$$\nL'exposant est donc : $$k = ${finalExp}$$`
      };    }
  },
_h4_fams4N3(t) {
    const Q = o => this._h4_Q('4N3', t, o);
    const fd = v => this.formatDecimal(v);
    const sg = n => (n < 0 ? `(${n})` : `${n}`);
    const H2_PROD_PAL = 'Pour tout nombre $a$ et tous entiers positifs $n$ et $m$ : $a^n \\times a^m = a^{n+m}$ (on ajoute les exposants, la base reste la même).';
    const H2_PP = 'Puissance d\'une puissance : $(a^n)^m = a^{n \\times m}$ (on multiplie les exposants).';
    const H2_R10 = 'Avec les puissances de 10 : $10^n \\times 10^m = 10^{n+m}$ et $(10^n)^m = 10^{n \\times m}$.';
    const H2_SCI = 'L\'écriture scientifique d\'un nombre est $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif. Avec les puissances de 10 : $10^n \\times 10^m = 10^{n+m}$.';
    const SAISIE_SCI = '\n*(Saisir par exemple `4,2*10^5`.)*';
    const T = {
      1: [
        () => {
          const m = this.randChoice([3.2, 4.5, 7.1, 1.25, 6.8, 2.5, 9.3, 1.7, 5.04, 8.6]);
          const k = this.randInt(3, 8);
          const ecr = (c, e) => `$${fd(this.roundNum(c))} \\times 10^{${e}}$`;
          return this._h4_mcq('4N3', t, {
            title: 'Reconnaître une écriture scientifique',
            statement: 'Les quatre écritures proposées désignent le même nombre.\n**Laquelle est son écriture scientifique ?**',
            hint1: 'Dans chaque écriture, regarde le nombre placé devant la puissance de 10.',
            hint2: 'Une écriture scientifique est de la forme $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif : le nombre $a$ a un seul chiffre avant la virgule, et ce chiffre n\'est pas 0.',
            solution: `Dans une écriture scientifique, le nombre placé devant la puissance de 10 est compris entre 1 (inclus) et 10 (exclu).\nParmi les quatre écritures, seul $${fd(m)}$ vérifie $1 \\le ${fd(m)} < 10$.\n**Conclusion :** l'écriture scientifique est ${ecr(m, k)}.`,
            _v: { k: '4N3.estSci' }
          }, ecr(m, k), [ecr(m * 10, k - 1), ecr(m / 10, k + 1), ecr(m * 100, k - 2)]);
        },
        () => {
          const a = this.randChoice([3.7, 4.2, 1.5, 6.4, 8.1, 2.9, 5.6, 7.3, 9.5, 1.08, 2.35]);
          const k = this.randInt(3, 7);
          const N = Math.round(a * Math.pow(10, k));
          return Q({
            title: 'Trouver le nombre placé devant la puissance de 10',
            statement: `On veut écrire le nombre $${this.formatThousands(N)}$ en écriture scientifique. L'exposant est $${k}$.\n**Quel nombre $a$, compris entre 1 et 10, vérifie $${this.formatThousands(N)} = a \\times 10^{${k}}$ ?**`,
            answer: String(a),
            hint1: `Multiplier par $10^{${k}}$ décale la virgule de $${k}$ rangs vers la droite : fais le trajet inverse en partant du nombre donné.`,
            hint2: `Le nombre $a$ a un seul chiffre avant la virgule : ici, ce chiffre est $${Math.floor(a)}$.`,
            solution: `En décalant la virgule de $${k}$ rangs vers la gauche, on obtient $${fd(a)}$, et $1 \\le ${fd(a)} < 10$.\n$$${this.formatThousands(N)} = ${fd(a)} \\times 10^{${k}}$$\n**Conclusion :** $a = ${fd(a)}$.`,
            _v: { k: '4N3.mantisse', x: N }
          });
        }
      ],
      2: [
        () => {
          const a = this.randChoice([2, 3, 5, 7, 'a', 'x']);
          const n = this.randInt(2, 4), m = this.randInt(2, 4);
          const third = Math.random() < 0.4 ? this.randInt(2, 3) : 0;
          const k = n + m + third;
          const expr = `${a}^{${n}} \\times ${a}^{${m}}${third ? ` \\times ${a}^{${third}}` : ''}`;
          const dev = e => `(${Array(e).fill(a).join(' \\times ')})`;
          return Q({
            title: 'Produit de puissances d\'un même nombre',
            statement: `Écrire sous la forme d'une seule puissance de $${a}$ :\n$$${expr}$$\n**Quel est l'exposant obtenu ?**`,
            answer: String(k),
            hint1: `Écris chaque puissance comme un produit de facteurs égaux à $${a}$ et compte le nombre total de facteurs.`,
            hint2: `$${a}^{${n}}$ contient $${n}$ facteurs égaux à $${a}$, et $${a}^{${m}}$ en contient $${m}$.${third ? ` Pense aussi à ceux de $${a}^{${third}}$.` : ''}`,
            solution: `**Méthode.** On écrit chaque puissance sous forme développée, puis on compte les facteurs.\n$$${expr} = ${dev(n)} \\times ${dev(m)}${third ? ` \\times ${dev(third)}` : ''}$$\nIl y a $${n} + ${m}${third ? ` + ${third}` : ''} = ${k}$ facteurs égaux à $${a}$, donc ce produit vaut $${a}^{${k}}$.\n**Conclusion :** l'exposant est $${k}$.`,
            _v: { k: '4N3.prodA', e: [n, m, third] }
          });
        },
        () => {
          const P = this.randChoice([
            { p: 'giga', s: 'G', e: 9, txt: 'Une clé USB a une capacité de', u: 'Go', base: 'octets' },
            { p: 'méga', s: 'M', e: 6, txt: 'Une éolienne a une puissance de', u: 'MW', base: 'watts' },
            { p: 'kilo', s: 'k', e: 3, txt: 'Un sentier de randonnée mesure', u: 'km', base: 'mètres' },
            { p: 'milli', s: 'm', e: -3, txt: 'Un comprimé contient', u: 'mg', base: 'grammes' },
            { p: 'micro', s: 'µ', e: -6, txt: 'Une cellule mesure environ', u: 'µm', base: 'mètres' },
            { p: 'nano', s: 'n', e: -9, txt: 'Une molécule mesure environ', u: 'nm', base: 'mètres' }
          ]);
          const v = this.randInt(2, 9);
          const conv = Math.random() < 0.5;
          const repere = P.p === 'kilo' ? 'Le préfixe milli correspond à $10^{-3}$' : 'Le préfixe kilo correspond à $10^3$';
          return Q({
            title: conv ? 'Préfixes : convertir avec une puissance de 10' : 'Préfixes : retrouver la puissance de 10',
            statement: conv
              ? `${P.txt} $${v}$ ${P.u}.\nCette valeur s'écrit $${v} \\times 10^n$ ${P.base}.\n**Quelle est la valeur de l'entier $n$ ?**`
              : `Le préfixe **${P.p}** (symbole ${P.s}) correspond à la puissance $10^n$.\n**Quelle est la valeur de l'entier $n$ ?**`,
            answer: String(P.e),
            hint1: 'Les préfixes vont de trois en trois dans cet ordre : nano, micro, milli, puis (après l\'unité) kilo, méga, giga.',
            hint2: `${repere} : à partir de lui, on ajoute 3 à l'exposant à chaque préfixe vers giga et on retire 3 à chaque préfixe vers nano.`,
            solution: `Du plus petit au plus grand : nano ($10^{-9}$), micro ($10^{-6}$), milli ($10^{-3}$), kilo ($10^3$), méga ($10^6$), giga ($10^9$).\nLe préfixe ${P.p} (symbole ${P.s}) correspond donc à $10^{${P.e}}$.${conv ? `\nAinsi $${v}$ ${P.u} $= ${v} \\times 10^{${P.e}}$ ${P.base}.` : ''}\n**Conclusion :** $n = ${P.e}$.`,
            _v: { k: '4N3.prefixe', p: P.p }
          });
        }
      ],
      3: [
        () => {
          let n, m;
          do { n = this.randInt(-4, 5, [0]); m = this.randInt(1, 5); } while (n + m === 0);
          const p = this.randInt(2, 3);
          const q = Math.random() < 0.5 ? this.randInt(2, 5) : 0;
          const s = n + m, k = s * p + q;
          const expr = `\\left(10^{${n}} \\times 10^{${m}}\\right)^{${p}}${q ? ` \\times 10^{${q}}` : ''}`;
          return Q({
            title: 'Calcul combiné avec des puissances de 10',
            statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$${expr}$$\n**Quel est l'exposant obtenu ?**`,
            answer: String(k),
            hint1: `Commence par simplifier le produit entre parenthèses, puis élève le résultat ${p === 2 ? 'au carré' : 'au cube'}.`,
            hint2: H2_R10,
            solution: `**Étape 1 (parenthèse).** $10^{${n}} \\times 10^{${m}} = 10^{${n} + ${m}} = 10^{${s}}$.\n**Étape 2 (puissance).** $\\left(10^{${s}}\\right)^{${p}} = 10^{${sg(s)} \\times ${p}} = 10^{${s * p}}$.${q ? `\n**Étape 3 (produit).** $10^{${s * p}} \\times 10^{${q}} = 10^{${s * p} + ${q}} = 10^{${k}}$.` : ''}\n**Conclusion :** l'exposant est $${k}$.`,
            _v: { k: '4N3.combi', n, m, p, q }
          });
        },
        () => {
          const m = this.randChoice([4.2, 3.7, 5.16, 8.4, 1.25, 6.03, 9.1, 2.75, 1.4, 7.08]);
          const big = Math.random() < 0.5;
          const e = big ? this.randInt(3, 8) : -this.randInt(2, 4);
          const x = big ? Math.round(m * Math.pow(10, e)) : +(m * Math.pow(10, e)).toFixed(-e + 2);
          const aff = big ? this.formatThousands(x) : fd(x);
          return Q({
            title: big ? 'Écrire un grand nombre en écriture scientifique' : 'Écrire un petit nombre en écriture scientifique',
            statement: `Donner l'écriture scientifique du nombre :\n$$N = ${aff}$$${SAISIE_SCI}`,
            answer: `${m}*10^${e}`,
            placeholder: 'Ex : 4,2*10^5',
            hint1: big
              ? 'Place la virgule juste après le premier chiffre, puis compte de combien de rangs elle s\'est déplacée vers la gauche : c\'est l\'exposant.'
              : 'Place la virgule juste après le premier chiffre non nul, puis compte de combien de rangs elle s\'est déplacée vers la droite : l\'exposant est l\'opposé de ce nombre.',
            hint2: `Le nombre placé devant la puissance de 10 commence par le chiffre $${Math.floor(m)}$ et il est compris entre 1 et 10 : écris-le, puis trouve l'exposant.`,
            solution: `**Étape 1.** On place la virgule après le premier chiffre${big ? '' : ' non nul'} : on obtient $${fd(m)}$, et $1 \\le ${fd(m)} < 10$.\n**Étape 2.** La virgule s'est déplacée de $${Math.abs(e)}$ rangs vers la ${big ? 'gauche : l\'exposant est' : 'droite : l\'exposant est'} $${e}$.\n**Conclusion :**\n$$N = ${fd(m)} \\times 10^{${e}}$$`,
            _v: { k: '4N3.sciComplet', x }
          });
        },
        () => {
          const [c, s] = this.randChoice([[34, 1], [125, 2], [78, 1], [0.6, -1], [0.045, -2], [1200, 3], [46, 1], [0.32, -1], [250, 2]]);
          const m = this.roundNum(c / Math.pow(10, s));
          let e; do { e = this.randInt(-6, 8, [0]); } while (e + s === 0);
          const k = e + s;
          return Q({
            title: 'Transformer en écriture scientifique',
            statement: `On donne $A = ${fd(c)} \\times 10^{${e}}$. Cette écriture n'est pas une écriture scientifique.\n**Donner l'écriture scientifique de $A$.**${SAISIE_SCI}`,
            answer: `${m}*10^${k}`,
            placeholder: 'Ex : 4,2*10^5',
            hint1: `Écris d'abord $${fd(c)}$ comme le produit d'un nombre compris entre 1 et 10 par une puissance de 10.`,
            hint2: `$${fd(c)} = ${fd(m)} \\times 10^{${s}}$ : il reste à regrouper les puissances de 10.`,
            solution: `**Étape 1.** Le nombre $${fd(c)}$ n'est pas compris entre 1 et 10 : on l'écrit $${fd(c)} = ${fd(m)} \\times 10^{${s}}$.\n**Étape 2.** $A = ${fd(m)} \\times 10^{${s}} \\times 10^{${e}} = ${fd(m)} \\times 10^{${s} + ${sg(e)}} = ${fd(m)} \\times 10^{${k}}$.\n**Conclusion :**\n$$A = ${fd(m)} \\times 10^{${k}}$$`,
            _v: { k: '4N3.sciNorm', c, e }
          });
        },
        () => {
          const digits = this.randChoice([347, 52, 1205, 89, 6, 4031, 75]);
          const dec = this.randInt(1, 3);
          const d = digits / Math.pow(10, dec);
          const k = this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
          const v = +(d * Math.pow(10, k)).toFixed(Math.max(0, dec - k));
          if (dec - k > 5 || v > 1e7) return null;
          return Q({
            title: 'Multiplier un décimal par une puissance de 10',
            statement: `Donner l'écriture décimale du nombre :\n$$N = ${fd(d)} \\times 10^{${k}}$$`,
            answer: String(v),
            hint1: k > 0 ? `Multiplier par $10^{${k}}$, c'est multiplier par 10 à ${k} reprise${k > 1 ? 's' : ''} : la virgule se déplace vers la droite.` : `Multiplier par $10^{${k}}$, c'est diviser par 10 à ${-k} reprise${k < -1 ? 's' : ''} : la virgule se déplace vers la gauche.`,
            hint2: 'Pour $n$ entier positif : $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = \\frac{1}{10^n} = 0{,}0\\dots01$ (le chiffre 1 au $n$-ième rang après la virgule).',
            solution: `**Méthode.** ${k > 0 ? `On décale la virgule de $${k}$ rang${k > 1 ? 's' : ''} vers la droite (en complétant par des zéros si nécessaire).` : `On décale la virgule de $${-k}$ rang${k < -1 ? 's' : ''} vers la gauche (en complétant par des zéros si nécessaire).`}\n$$N = ${fd(d)} \\times 10^{${k}} = ${fd(v)}$$`,
            _v: { k: '4N3.decal', d, e: k }
          });
        }
      ],
      4: [
        () => {
          const a = this.randChoice([1.2, 2, 2.5, 3, 4, 5, 6, 7.5, 8]);
          const b = this.randChoice([2, 3, 4, 1.5, 5, 6]);
          const n = this.randInt(-9, 9, [0]), m = this.randInt(-9, 9, [0]);
          const p = this.roundNum(a * b);
          const big = p >= 10;
          const mant = big ? this.roundNum(p / 10) : p;
          const k = n + m + (big ? 1 : 0);
          const complet = k !== 0 && mant !== 1 && Math.random() < 0.5;
          return Q({
            title: 'Défi : produit en écriture scientifique',
            statement: complet
              ? `On donne $A = ${fd(a)} \\times 10^{${n}}$ et $B = ${fd(b)} \\times 10^{${m}}$.\n**Donner l'écriture scientifique du produit $A \\times B$.**${SAISIE_SCI}`
              : `On donne $A = ${fd(a)} \\times 10^{${n}}$ et $B = ${fd(b)} \\times 10^{${m}}$.\nL'écriture scientifique du produit $A \\times B$ est de la forme $c \\times 10^k$.\n**Quelle est la valeur de l'exposant $k$ ?**`,
            answer: complet ? `${mant}*10^${k}` : String(k),
            ...(complet ? { placeholder: 'Ex : 4,2*10^5' } : {}),
            hint1: 'Regroupe les nombres décimaux d\'un côté et les puissances de 10 de l\'autre ; vérifie ensuite que le nombre devant la puissance de 10 est bien compris entre 1 et 10.',
            hint2: `${H2_SCI} Si le produit des nombres décimaux est supérieur ou égal à 10, on l'écrit lui-même sous la forme $c \\times 10^1$.`,
            solution: `**Étape 1 (regroupement).** $A \\times B = (${fd(a)} \\times ${fd(b)}) \\times (10^{${n}} \\times 10^{${m}}) = ${fd(p)} \\times 10^{${n + m}}$.\n${big ? `**Étape 2 (normalisation).** Le nombre $${fd(p)}$ ${p === 10 ? 'est égal à 10, alors qu\'il doit être strictement inférieur à 10' : 'n\'est pas compris entre 1 et 10'} : on l'écrit $${fd(p)} = ${fd(mant)} \\times 10^1$, donc $A \\times B = ${fd(mant)} \\times 10^{${n + m} + 1} = ${fd(mant)} \\times 10^{${k}}$.` : `**Étape 2.** $1 \\le ${fd(p)} < 10$ : l'écriture est déjà scientifique.`}\n**Conclusion :** ${complet ? `$A \\times B = ${fd(mant)} \\times 10^{${k}}$.` : `$k = ${k}$.`}`,
            _v: complet ? { k: '4N3.sciProd', a, b, n, m } : { k: '4N3.sci', a, b, n, m }
          });
        },
        () => {
          const ctx = this.randChoice([
            { txt: 'La lumière parcourt environ $3 \\times 10^5$ km par seconde. Elle met environ $5 \\times 10^2$ secondes pour aller du Soleil à la Terre.', q: 'la distance Terre-Soleil (en km)', a: 3, n: 5, b: 5, m: 2 },
            { txt: 'Une goutte d\'eau contient environ $1{,}5 \\times 10^{21}$ molécules d\'eau. Un verre contient environ $4 \\times 10^3$ gouttes.', q: 'le nombre de molécules d\'eau dans le verre', a: 1.5, n: 21, b: 4, m: 3 },
            { txt: 'Une bactérie mesure environ $2 \\times 10^{-3}$ mm. On en aligne $6 \\times 10^4$ bout à bout.', q: 'la longueur obtenue (en mm)', a: 2, n: -3, b: 6, m: 4 },
            { txt: 'Un grain de sable a une masse d\'environ $3 \\times 10^{-5}$ kg. Un camion transporte environ $8 \\times 10^8$ grains.', q: 'la masse transportée (en kg)', a: 3, n: -5, b: 8, m: 8 },
            { txt: 'Un globule rouge a un diamètre d\'environ $7 \\times 10^{-3}$ mm. On en aligne $5 \\times 10^6$.', q: 'la longueur obtenue (en mm)', a: 7, n: -3, b: 5, m: 6 }
          ]);
          const p = this.roundNum(ctx.a * ctx.b), big = p >= 10, mant = big ? this.roundNum(p / 10) : p, k = ctx.n + ctx.m + (big ? 1 : 0);
          const complet = Math.random() < 0.5;
          return Q({
            title: 'Défi : puissances de 10 en contexte',
            statement: complet
              ? `${ctx.txt}\n**Donner ${ctx.q} en écriture scientifique.**${SAISIE_SCI}`
              : `${ctx.txt}\nOn écrit ${ctx.q} en écriture scientifique $c \\times 10^k$.\n**Quelle est la valeur de $k$ ?**`,
            answer: complet ? `${mant}*10^${k}` : String(k),
            ...(complet ? { placeholder: 'Ex : 4,2*10^5' } : {}),
            hint1: 'Traduis la situation par un produit de deux nombres écrits avec des puissances de 10, puis regroupe les puissances de 10.',
            hint2: H2_SCI,
            solution: `**Étape 1 (modélisation).** On calcule $${fd(ctx.a)} \\times 10^{${ctx.n}} \\times ${fd(ctx.b)} \\times 10^{${ctx.m}}$.\n**Étape 2 (regroupement).** $= ${fd(p)} \\times 10^{${ctx.n + ctx.m}}$.\n${big ? `**Étape 3 (écriture scientifique).** Le nombre $${fd(p)}$ ${p === 10 ? 'est égal à 10, alors qu\'il doit être strictement inférieur à 10' : 'n\'est pas compris entre 1 et 10'} : on l'écrit $${fd(p)} = ${fd(mant)} \\times 10^1$, donc le résultat est $${fd(mant)} \\times 10^{${k}}$.` : `**Étape 3.** $1 \\le ${fd(p)} < 10$ : c'est l'écriture scientifique.`}\n**Conclusion :** ${complet ? `$${fd(mant)} \\times 10^{${k}}$.` : `$k = ${k}$.`}`,
            _v: complet ? { k: '4N3.sciProd', a: ctx.a, b: ctx.b, n: ctx.n, m: ctx.m } : { k: '4N3.sci', a: ctx.a, b: ctx.b, n: ctx.n, m: ctx.m }
          });
        },
        () => {
          const kind = this.randChoice(['prod', 'val']);
          if (kind === 'val') {
            const [b, n] = this.randChoice([[2, 5], [2, 6], [2, 7], [3, 4], [3, 5], [5, 3], [2, 10], [10, -3], [10, -2], [10, 6]]);
            const val = b === 10 ? (n < 0 ? fd(Math.pow(10, n)) : this.formatThousands(Math.pow(10, n))) : String(Math.pow(b, n));
            return Q({
              title: 'Défi : retrouver un exposant',
              statement: `Trouver l'entier $n$ tel que :\n$$${b}^n = ${val}$$`,
              answer: String(n),
              hint1: b === 10 ? 'Compte les zéros (ou le rang du chiffre 1 après la virgule).' : `Multiplie $${b}$ par lui-même plusieurs fois et compte les facteurs jusqu'à obtenir le nombre voulu.`,
              hint2: `$${b}^n$ est le produit de $n$ facteurs égaux à $${b}$${b === 10 ? ' ; et $10^{-n} = \\frac{1}{10^n}$' : ''}.`,
              solution: b === 10 ? `${n < 0 ? `$${val}$ a son chiffre 1 au rang $${-n}$ après la virgule` : `$${val}$ s'écrit avec un 1 suivi de $${n}$ zéros`}, donc $${val} = 10^{${n}}$.\n**Conclusion :** $n = ${n}$.` : `$${Array(n).fill(b).join(' \\times ')} = ${val}$ : il y a $${n}$ facteurs.\n**Conclusion :** $n = ${n}$.`,
              _v: { k: '4N3.expo', b, val: b === 10 ? Math.pow(10, n) : Math.pow(b, n) }
            });
          }
          const a = this.randChoice([2, 3, 5, 7]);
          const p = this.randInt(2, 8), x = this.randInt(2, 9), s = p + x;
          return Q({
            title: 'Défi : exposant inconnu dans un produit',
            statement: `Trouver l'entier $n$ tel que :\n$$${a}^n \\times ${a}^{${p}} = ${a}^{${s}}$$`,
            answer: String(x),
            hint1: `Une puissance de $${a}$ est un produit de facteurs égaux à $${a}$ : compte les facteurs de chaque côté de l'égalité.`,
            hint2: `À gauche, il y a $n + ${p}$ facteurs égaux à $${a}$ ; à droite, il y en a $${s}$.`,
            solution: `**Étape 1.** Le membre de gauche contient $n$ facteurs égaux à $${a}$, puis $${p}$ autres : $n + ${p}$ facteurs en tout.\n**Étape 2.** Le membre de droite en contient $${s}$, donc $n + ${p} = ${s}$.\n**Conclusion :** $n = ${s} - ${p} = ${x}$.`,
            _v: { k: '4N3.eqProd', p, s }
          });
        },
        () => {
          const note = '**Pour aller plus loin** (formule générale, non exigible au collège).\n';
          const kind = this.randChoice(['pp', 'combi', 'eqPP']);
          if (kind === 'pp') {
            const a = this.randChoice([2, 3, 5, 'a', 'y']);
            const n = this.randInt(2, 6), m = this.randInt(2, 5);
            return Q({
              title: 'Pour aller plus loin : puissance d\'une puissance',
              statement: `${note}Écrire sous la forme d'une seule puissance de $${a}$ :\n$$\\left(${a}^{${n}}\\right)^{${m}}$$\n**Quel est l'exposant obtenu ?**`,
              answer: String(n * m),
              hint1: `$\\left(${a}^{${n}}\\right)^{${m}}$ est un produit de $${m}$ facteurs tous égaux à $${a}^{${n}}$.`,
              hint2: H2_PP,
              solution: `**Étape 1.** $\\left(${a}^{${n}}\\right)^{${m}} = ${Array(m).fill(`${a}^{${n}}`).join(' \\times ')}$.\n**Étape 2.** On ajoute les $${m}$ exposants égaux à $${n}$, c'est-à-dire qu'on multiplie : $${n} \\times ${m} = ${n * m}$.\n**Conclusion :** $\\left(${a}^{${n}}\\right)^{${m}} = ${a}^{${n * m}}$, l'exposant est $${n * m}$.`,
              _v: { k: '4N3.pp', n, m }
            });
          }
          if (kind === 'combi') {
            const a = this.randChoice([2, 3, 'a', 'x']);
            const n = this.randInt(2, 6), m = this.randInt(2, 6), p = this.randInt(2, 4);
            const q = Math.random() < 0.5 ? this.randInt(2, 5) : 0;
            const k = (n + m) * p + q;
            const expr = `\\left(${a}^{${n}} \\times ${a}^{${m}}\\right)^{${p}}${q ? ` \\times ${a}^{${q}}` : ''}`;
            return Q({
              title: 'Pour aller plus loin : calcul combiné avec les formules générales',
              statement: `${note}Écrire sous la forme d'une seule puissance de $${a}$ :\n$$${expr}$$\n**Quel est l'exposant obtenu ?**`,
              answer: String(k),
              hint1: 'Commence par simplifier le produit entre parenthèses, puis applique la règle de la puissance d\'une puissance.',
              hint2: `${H2_PROD_PAL} ${H2_PP}`,
              solution: `**Étape 1 (parenthèse).** $${a}^{${n}} \\times ${a}^{${m}} = ${a}^{${n + m}}$.\n**Étape 2 (puissance d'une puissance).** $\\left(${a}^{${n + m}}\\right)^{${p}} = ${a}^{${(n + m) * p}}$.${q ? `\n**Étape 3 (produit).** $${a}^{${(n + m) * p}} \\times ${a}^{${q}} = ${a}^{${k}}$.` : ''}\n**Conclusion :** l'exposant est $${k}$.`,
              _v: { k: '4N3.combi', n, m, p, q }
            });
          }
          const a = this.randChoice([2, 3, 5, 7]);
          const m = this.randInt(2, 5), x = this.randInt(2, 6), s = m * x;
          return Q({
            title: 'Pour aller plus loin : exposant inconnu dans une puissance de puissance',
            statement: `${note}Trouver l'entier $n$ tel que :\n$$\\left(${a}^n\\right)^{${m}} = ${a}^{${s}}$$`,
            answer: String(x),
            hint1: 'Applique la règle de la puissance d\'une puissance au membre de gauche, puis compare les exposants.',
            hint2: H2_PP,
            solution: `**Étape 1.** $\\left(${a}^n\\right)^{${m}} = ${a}^{${m}n}$.\n**Étape 2.** On veut $${m}n = ${s}$.\n**Conclusion :** $n = ${s} \\div ${m} = ${x}$.`,
            _v: { k: '4N3.eqPP', m, s }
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
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N3() {
      const a = rnd(2, 5), b = rnd(3, 6), c = rnd(2, a + b - 1);
      return {
        type: 'relations', sujet: 'produit de puissances', intro: `${nom()} écrit $A = ${fr(`10^{${a}} \\times 10^{${b}}`, `10^{${c}}`)}$ sous la forme d'une puissance de $10$.`, fausse: 2, v: { A: 10 ** (a + b - c) },
        lignes: [`$A = ${fr(`10^{${a}} \\times 10^{${b}}`, `10^{${c}}`)}$`, `$A = ${fr(`10^{${a * b}}`, `10^{${c}}`)}$`, `$A = 10^{${a * b - c}}$`],
        pourquoi: `$10^{${a}} \\times 10^{${b}}$ est un produit de $${a} + ${b}$ facteurs égaux à $10$ : les exposants s'**ajoutent**.`,
        correction: `$A = ${fr(`10^{${a + b}}`, `10^{${c}}`)} = 10^{${a + b - c}}$.`,
        demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: a + b - c, cible: `${a}+${b}-${c}`,
        indice: 'Écris les puissances comme des produits de facteurs $10$.', indice2: 'Compte les facteurs $10$ du numérateur.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N3"] = "004ebf";
