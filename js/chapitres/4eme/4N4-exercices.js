// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
getPythagoreanTriple(allowDecimals = true) {
    const primitiveTriples = [
      [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]
    ];
    const scales = allowDecimals
      ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
      : [1, 2, 3, 4, 5, 6, 8, 10];
    const pool = [];
    for (const base of primitiveTriples) {
      for (const k of scales) {
        const c = base[2] * k;
        if (c > 60) continue;
        if (!Number.isInteger(k) && c > 30) continue;
        pool.push([base, k]);
      }
    }
    const [base, k] = this.randChoice(pool);
    const a = +(base[0] * k).toFixed(2);
    const b = +(base[1] * k).toFixed(2);
    const c = +(base[2] * k).toFixed(2);
    return { a, b, c };
  },
generate4N4(tier = 1, mastery = 0) {
    return this._h4_run('4N4', tier, mastery);
  },
_h4_base4N4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['square_int', 'square_tens', 'square_neg', 'square_decimal', 'square_root_prop']);
      if (subType === 'square_int') {
        const a = this.randInt(3, 15);
        return {
          chapterId: '4N4',
          tier: 1,
          title: "Carré d'un nombre entier",
          statement: `Calculer le carré du nombre $${a}$ :\n$$C = ${a}^2$$`,
          type: "exact",
          answer: String(a * a),
          hint1: `Le carré d'un nombre est le produit de ce nombre par lui-même : $${a} \\times ${a}$.`,
          solution: `$$${a}^2 = ${a} \\times ${a} = ${a * a}$$`
        };
      } else if (subType === 'square_tens') {
        const k = this.randChoice([20, 30, 40, 50, 60, 70, 80, 90]);
        return {
          chapterId: '4N4',
          tier: 1,
          title: "Carré d'une dizaine entière",
          statement: `Calculer le carré du nombre $${k}$ :\n$$D = ${k}^2$$`,
          type: "exact",
          answer: String(k * k),
          hint1: `Calcule $(${k / 10})^2$ puis ajoute deux zéros ($10^2 = 100$).`,
          solution: `$$${k}^2 = (${k / 10} \\times 10)^2 = ${k / 10}^2 \\times 100 = ${(k / 10) ** 2} \\times 100 = ${k * k}$$`
        };
      } else if (subType === 'square_neg') {
        const a = this.randInt(3, 12);
        return {
          chapterId: '4N4',
          tier: 1,
          title: "Carré d'un nombre négatif",
          statement: `Calculer le nombre suivant (attention aux parenthèses) :\n$$N = (-${a})^2$$`,
          type: "exact",
          answer: String(a * a),
          hint1: "Le carré d'un nombre est toujours positif : $(-a)^2 = (-a) \\times (-a) = +a^2$.",
          solution: `$$(-${a})^2 = (-${a}) \\times (-${a}) = +${a * a}$$`
        };
      } else if (subType === 'square_decimal') {
        const cases = [
          { val: 0.2, ans: 0.04 },
          { val: 0.3, ans: 0.09 },
          { val: 0.4, ans: 0.16 },
          { val: 0.5, ans: 0.25 },
          { val: 0.6, ans: 0.36 },
          { val: 0.7, ans: 0.49 },
          { val: 0.8, ans: 0.64 },
          { val: 0.9, ans: 0.81 },
          { val: 1.1, ans: 1.21 },
          { val: 1.2, ans: 1.44 }
        ];
        const c = this.randChoice(cases);
        return {
          chapterId: '4N4',
          tier: 1,
          title: "Carré d'un nombre décimal",
          statement: `Calculer la valeur exacte de :\n$$M = (${c.val})^2$$`,
          type: "exact",
          answer: String(c.ans),
          hint1: `Multiplie $${c.val} \\times ${c.val}$. Compte le nombre de décimales (2 chiffres après la virgule).`,
          solution: `$$(${c.val})^2 = ${c.val} \\times ${c.val} = ${c.ans}$$`
        };
      } else {
        const a = this.randInt(7, 35);
        return {
          chapterId: '4N4',
          tier: 1,
          title: "Propriété du carré d'une racine carrée",
          statement: `Calculer la valeur exacte du nombre suivant :\n$$P = (\\sqrt{${a}})^2$$`,
          type: "exact",
          answer: String(a),
          hint1: "Pour tout nombre positif $a$, la racine carrée $\\sqrt{a}$ au carré redonne $a$ : $(\\sqrt{a})^2 = a$.",
          solution: `$$(\\sqrt{${a}})^2 = ${a}$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['exact_sqrt', 'sqrt_tens', 'sqrt_pythagorean', 'sqrt_framing']);
      if (subType === 'exact_sqrt') {
        const roots = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
        const r = this.randChoice(roots);
        const sq = r * r;
        return {
          chapterId: '4N4',
          tier: 2,
          title: "Racine carrée exacte",
          statement: `Calculer la racine carrée exacte suivante :\n$$R = \\sqrt{${sq}}$$`,
          type: "exact",
          answer: String(r),
          hint1: `Trouve le nombre positif dont le carré vaut ${sq} : $?^2 = ${sq}$.`,
          solution: `Comme $${r}^2 = ${sq}$, on a :\n$$\\sqrt{${sq}} = ${r}$$`
        };
      } else if (subType === 'sqrt_tens') {
        const cases = [
          { sq: 100, ans: 10 },
          { sq: 400, ans: 20 },
          { sq: 900, ans: 30 },
          { sq: 1600, ans: 40 },
          { sq: 2500, ans: 50 },
          { sq: 3600, ans: 60 },
          { sq: 4900, ans: 70 },
          { sq: 6400, ans: 80 },
          { sq: 8100, ans: 90 }
        ];
        const c = this.randChoice(cases);
        return {
          chapterId: '4N4',
          tier: 2,
          title: "Racine carrée d'une centaine entière",
          statement: `Calculer la racine carrée exacte :\n$$K = \\sqrt{${c.sq}}$$`,
          type: "exact",
          answer: String(c.ans),
          hint1: `Pense au nombre terminé par un zéro dont le carré est ${c.sq}.`,
          solution: `Comme $${c.ans}^2 = ${c.sq}$, on a :\n$$\\sqrt{${c.sq}} = ${c.ans}$$`
        };
      } else if (subType === 'sqrt_pythagorean') {
        const trip = this.getPythagoreanTriple(false);
        return {
          chapterId: '4N4',
          tier: 2,
          title: "Racine carrée d'une somme de carrés",
          statement: `Calculer la valeur exacte de l'expression :\n$$H = \\sqrt{${trip.a}^2 + ${trip.b}^2}$$`,
          type: "exact",
          answer: String(trip.c),
          hint1: `Calcule d'abord chaque carré sous la racine : $${trip.a}^2 = ${trip.a * trip.a}$ et $${trip.b}^2 = ${trip.b * trip.b}$, puis additionne.`,
          solution: `$$H = \\sqrt{${trip.a * trip.a} + ${trip.b * trip.b}} = \\sqrt{${trip.c * trip.c}} = ${trip.c}$$`
        };
      } else {
        let val = this.randInt(5, 120);
        while (Number.isInteger(Math.sqrt(val))) {
          val = this.randInt(5, 120);
        }
        const low = Math.floor(Math.sqrt(val));
        const high = low + 1;
        const correct = `Entre ${low} et ${high}`;
        const wrong1 = `Entre ${low - 1} et ${low}`;
        const wrong2 = `Entre ${high} et ${high + 1}`;
        const wrong3 = `Entre ${low + 2} et ${high + 2}`;
        const opts = this.shuffle([correct, wrong1, wrong2, wrong3]);
        return {
          chapterId: '4N4',
          tier: 2,
          title: "Encadrement d'une racine carrée",
          statement: `Entre quels entiers consécutifs se situe le nombre $\\sqrt{${val}}$ ?`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: `Trouve les carrés parfaits encadrant ${val} : $${low}^2 = ${low * low} < ${val} < ${high * high} = ${high}^2$.`,
          solution: `Comme $${low}^2 = ${low * low} < ${val} < ${high * high} = ${high}^2$, on en déduit que $${low} < \\sqrt{${val}} < ${high}$.`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['sum_diff', 'diff_under_root']);
      if (subType === 'sum_diff') {
        const a = this.randInt(2, 12);
        const b = this.randInt(3, 15);
        const c = this.randInt(1, a + b - 1);
        const ans = a + b - c;
        return {
          chapterId: '4N4',
          tier: 3,
          title: "Somme et différence de racines carrées",
          statement: `Calculer la valeur exacte de l'expression :\n$$S = \\sqrt{${a * a}} + \\sqrt{${b * b}} - \\sqrt{${c * c}}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Calcule séparément chaque racine carrée : $\\sqrt{${a * a}} = ${a}$, $\\sqrt{${b * b}} = ${b}$, $\\sqrt{${c * c}} = ${c}$.`,
          solution: `$$S = \\sqrt{${a * a}} + \\sqrt{${b * b}} - \\sqrt{${c * c}} = ${a} + ${b} - ${c} = ${a + b} - ${c} = ${ans}$$`
        };
      } else {
        const trip = this.getPythagoreanTriple(false);
        return {
          chapterId: '4N4',
          tier: 3,
          title: "Racine carrée d'une différence de carrés",
          statement: `Calculer la valeur exacte de l'expression :\n$$D = \\sqrt{${trip.c}^2 - ${trip.a}^2}$$`,
          type: "exact",
          answer: String(trip.b),
          hint1: `Calcule $${trip.c}^2 = ${trip.c * trip.c}$ et $${trip.a}^2 = ${trip.a * trip.a}$, puis la différence sous la racine.`,
          solution: `$$D = \\sqrt{${trip.c * trip.c} - ${trip.a * trip.a}} = \\sqrt{${trip.b * trip.b}} = ${trip.b}$$`
        };
      }
    } else {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25], [7, 24, 25], [10, 24, 26]];
      const [l1, l2, A] = this.randChoice(triples);
      const swap = Math.random() < 0.5;
      const R = swap ? l1 : l2;
      const B = swap ? l2 : l1;
      const s1 = this.randInt(2, 15);
      const s2 = this.randInt(2, 15, [s1]);
      const k1 = this.randInt(1, 3);
      const k2 = this.randInt(2, 4);
      const op1 = this.randChoice(['+', '-']);
      const op2 = this.randChoice(['+', '-']);
      const t1 = k1 * s1;
      const t2 = k2 * s2;
      const ans = R + (op1 === '+' ? t1 : -t1) + (op2 === '+' ? t2 : -t2);
      const kStr = (k) => (k === 1 ? '' : `${k}`);
      const expr = `\\sqrt{${A}^2 - ${B}^2} ${op1} ${kStr(k1)}\\sqrt{${s1 * s1}} ${op2} ${kStr(k2)}\\sqrt{${s2 * s2}}`;
      const t1Str = k1 === 1 ? `${s1}` : `${k1} \\times ${s1}`;
      return {
        chapterId: '4N4',
        tier: 4,
        title: "Défi : Opérations combinées sous le radical et priorités",
        statement: `Calculer la valeur exacte du nombre :\n$$E = ${expr}$$`,
        type: "exact",
        answer: String(ans),
        hint1: "Calcule d'abord l'opération à l'intérieur du premier radical avant d'en extraire la racine carrée.",
        solution: `1. Calcul sous le premier radical :\n$$\\sqrt{${A}^2 - ${B}^2} = \\sqrt{${A * A} - ${B * B}} = \\sqrt{${R * R}} = ${R}$$\n2. Autres termes : $\\sqrt{${s1 * s1}} = ${s1}$ et $\\sqrt{${s2 * s2}} = ${s2}$.\n$$E = ${R} ${op1} ${t1Str} ${op2} ${k2} \\times ${s2} = ${R} ${op1} ${t1} ${op2} ${t2} = ${ans}$$`
      };    }
  },
_h4_fams4N4(t) {
    const Q = o => this._h4_Q('4N4', t, o);
    const fd = v => this.formatDecimal(v);
    const DEF = 'Définition : pour un nombre $a \\ge 0$, $\\sqrt{a}$ est le nombre **positif** dont le carré est égal à $a$ : $(\\sqrt{a})^2 = a$.';
    const SQ = 'Les carrés parfaits sont les carrés des nombres entiers : il faut connaître par cœur ceux des entiers de zéro à douze.';
    const nonCarre = (min, max) => { let N; do { N = this.randInt(min, max); } while (Number.isInteger(Math.sqrt(N))); return N; };
    const ecran = x => (Math.floor(x * 1000) / 1000).toFixed(3).replace('.', '{,}');
    const T = {
      1: [
        () => {
          const r = this.randInt(2, 12), N = r * r;
          const pieges = this.shuffle([N - 1, N + 1, N + 2, N + r, 2 * r, 10 * r].filter((x, i, a) => x > 1 && x !== N && !Number.isInteger(Math.sqrt(x)) && a.indexOf(x) === i)).slice(0, 3);
          const encadre = x => { const a = Math.floor(Math.sqrt(x)); return `$${a * a} < ${x} < ${(a + 1) * (a + 1)}$`; };
          return this._h4_mcq('4N4', t, {
            title: 'Reconnaître un carré parfait',
            statement: `Parmi ces nombres, lequel est un carré parfait (c'est-à-dire le carré d'un nombre entier) ?`,
            hint1: `Pour chaque nombre, cherche un entier qui, multiplié par lui-même, le donne : compare-le aux carrés que tu connais.`,
            hint2: `${SQ} Un seul des nombres proposés est l'un de ces carrés.`,
            solution: `$${r} \\times ${r} = ${N}$, donc $${N} = ${r}^2$ : **$${N}$ est un carré parfait** et $\\sqrt{${N}} = ${r}$.\nLes autres nombres sont strictement compris entre les carrés de deux entiers consécutifs : ${pieges.map(encadre).join(' ; ')}. Aucun n'est donc le carré d'un entier.`,
            _v: { k: '4N4.estCarre', N }
          }, String(N), pieges.map(String));
        },
        () => {
          const r = this.randInt(1, 12), N = r * r;
          return Q({
            title: 'Définition de la racine carrée',
            statement: `Quel est le nombre positif dont le carré est égal à $${N}$ ?\n(On le note $\\sqrt{${N}}$.)`,
            answer: String(r),
            hint1: `Cherche dans la liste des carrés parfaits quel entier, multiplié par lui-même, donne $${N}$.`,
            hint2: `${DEF} ${SQ}`,
            solution: `On cherche le nombre positif $x$ tel que $x^2 = ${N}$.\nComme $${r} \\times ${r} = ${N}$ et que $${r}$ est positif, on a $$\\sqrt{${N}} = ${r}$$`,
            _v: { k: '4N4.racine', N }
          });
        },
        () => {
          const N = nonCarre(5, 150), r = Math.floor(Math.sqrt(N));
          return Q({
            title: 'Trouver le carré parfait juste en dessous',
            statement: `Quel est le plus grand carré parfait inférieur à $${N}$ ?`,
            answer: String(r * r),
            hint1: `Récite les carrés parfaits dans l'ordre et arrête-toi juste avant de dépasser $${N}$.`,
            hint2: `Tu cherches l'entier $n$ tel que $n^2 < ${N} < (n + 1)^2$ : la réponse est alors $n^2$. ${SQ}`,
            solution: `$${r}^2 = ${r * r}$ et $${r + 1}^2 = ${(r + 1) * (r + 1)}$.\nComme $${r * r} < ${N} < ${(r + 1) * (r + 1)}$, il n'y a aucun carré parfait entre $${r * r}$ et $${N}$.\n**Conclusion :** le plus grand carré parfait inférieur à $${N}$ est $${r * r}$.`,
            _v: { k: '4N4.carrePrec', N }
          });
        }
      ],
      2: [
        () => {
          let N; do { N = this.randInt(5, 150); } while (Number.isInteger(Math.sqrt(N)));
          const n = Math.floor(Math.sqrt(N));
          return Q({
            title: 'Encadrer une racine carrée entre deux entiers',
            statement: `Le nombre $\\sqrt{${N}}$ est compris entre deux entiers consécutifs $n$ et $n + 1$ :\n$$n < \\sqrt{${N}} < n + 1$$\n**Quelle est la valeur de $n$ ?**`,
            answer: String(n),
            hint1: `Cherche les deux carrés parfaits consécutifs qui encadrent $${N}$.`,
            hint2: `Si $a^2 < N < b^2$ avec $a$ et $b$ positifs, alors $a < \\sqrt{N} < b$ (la racine carrée conserve l'ordre). ${SQ}`,
            solution: `**Étape 1.** $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$, donc $${n * n} < ${N} < ${(n + 1) * (n + 1)}$.\n**Étape 2.** On en déduit $${n} < \\sqrt{${N}} < ${n + 1}$.\n**Conclusion :** $n = ${n}$.`,
            _v: { k: '4N4.encadrer', N }
          });
        },
        () => {
          const N = nonCarre(5, 150);
          const approx = this.roundNum(Math.sqrt(N), 1);
          const cm = s => `$${s}$ cm`;
          return this._h4_mcq('4N4', t, {
            title: 'Valeur exacte du côté d\'un carré',
            statement: `Un carré a une aire de $${N}$ cm².\n**Quelle est la valeur exacte de la longueur de son côté ?**`,
            hint1: 'Le côté d\'un carré est le nombre positif dont le carré est égal à l\'aire.',
            hint2: 'L\'aire n\'est pas ici un carré parfait : la valeur exacte s\'écrit avec le symbole racine carrée. Un nombre arrondi n\'est qu\'une valeur approchée.',
            solution: `Le côté $c$ est positif et $c^2 = ${N}$, donc $c = \\sqrt{${N}}$ cm.\nComme $${N}$ n'est pas un carré parfait, $${fd(approx)}$ cm n'est qu'une valeur approchée : $${fd(approx)}^2 = ${fd(this.roundNum(approx * approx, 2))}$, qui n'est pas égal à $${N}$.\n**Conclusion :** la valeur exacte du côté est $\\sqrt{${N}}$ cm.`,
            _v: { k: '4N4.coteExact', N }
          }, cm(`\\sqrt{${N}}`), [cm(fd(this.roundNum(N / 2))), cm(fd(this.roundNum(N / 4))), cm(fd(approx))]);
        },
        () => {
          const N = nonCarre(5, 150), r = Math.floor(Math.sqrt(N));
          const n = this.randChoice([r, r + 1]);
          const plusGrand = N > n * n;
          const opt = s => `$\\sqrt{${N}} ${s} ${n}$`;
          return this._h4_mcq('4N4', t, {
            title: 'Comparer une racine carrée et un entier',
            statement: `Comparer les nombres $\\sqrt{${N}}$ et $${n}$.`,
            hint1: 'Deux nombres positifs sont rangés dans le même ordre que leurs carrés : compare les carrés de ces deux nombres.',
            hint2: `Par définition, $(\\sqrt{${N}})^2 = ${N}$ : il reste à calculer le carré de $${n}$ et à comparer.`,
            solution: `On compare les carrés de ces deux nombres positifs : $(\\sqrt{${N}})^2 = ${N}$ et $${n}^2 = ${n * n}$.\nOr $${N} ${plusGrand ? '>' : '<'} ${n * n}$, et deux nombres positifs sont rangés dans le même ordre que leurs carrés.\n**Conclusion :** $\\sqrt{${N}} ${plusGrand ? '>' : '<'} ${n}$.`,
            _v: { k: '4N4.comparer', N, n }
          }, opt(plusGrand ? '>' : '<'), [opt(plusGrand ? '<' : '>'), opt('=')]);
        }
      ],
      3: [
        () => {
          const c = this.randInt(3, 15), A = c * c;
          const what = this.randChoice(['côté', 'périmètre']);
          const v = what === 'côté' ? c : 4 * c;
          return Q({
            title: 'Problème : du carré à son côté',
            statement: `Un jardin carré a une aire de $${A}$ m².\n**${what === 'côté' ? 'Quelle est la longueur de son côté' : 'Quel est son périmètre'} (en m) ?**`,
            answer: String(v),
            hint1: `Si le côté mesure $c$, l'aire vaut $c \\times c$ : cherche le nombre positif dont le carré est $${A}$.${what === 'périmètre' ? ' Calcule ensuite le périmètre.' : ''}`,
            hint2: `Aire d'un carré de côté $c$ : $c^2$, donc $c = \\sqrt{\\text{aire}}$. Périmètre d'un carré : $4 \\times c$.`,
            solution: `**Étape 1 (côté).** $c^2 = ${A}$ et $c > 0$, donc $c = \\sqrt{${A}} = ${c}$ m.${what === 'périmètre' ? `\n**Étape 2 (périmètre).** $4 \\times ${c} = ${4 * c}$ m.` : ''}\n**Conclusion :** ${what === 'côté' ? `le côté mesure ${c} m` : `le périmètre est ${4 * c} m`}.`,
            _v: { k: '4N4.carre', A, what }
          });
        },
        () => {
          const a = this.randInt(2, 60), b = a + this.randInt(30, 120);
          let cnt = 0; const list = [];
          for (let k = 0; k * k <= b; k++) if (k * k >= a) { cnt++; list.push(k * k); }
          return Q({
            title: 'Compter les carrés parfaits d\'un intervalle',
            statement: `Combien y a-t-il de carrés parfaits compris entre $${a}$ et $${b}$ (bornes incluses) ?`,
            answer: String(cnt),
            hint1: `Encadre $\\sqrt{${a}}$ et $\\sqrt{${b}}$ : les carrés cherchés sont les carrés des entiers situés entre ces deux racines.`,
            hint2: 'Pour des nombres positifs, $a \\le n^2 \\le b$ équivaut à $\\sqrt{a} \\le n \\le \\sqrt{b}$ : on compte les entiers $n$ dans cet intervalle.',
            solution: `Les carrés parfaits compris entre $${a}$ et $${b}$ sont : $${list.join(' ; ')}$.\n**Conclusion :** il y en a $${cnt}$.`,
            _v: { k: '4N4.compte', a, b }
          });
        },
        () => {
          const N = nonCarre(5, 150), n = Math.floor(Math.sqrt(N));
          return Q({
            title: 'Problème : encadrer le côté d\'un carré',
            statement: `Une dalle carrée a une aire de $${N}$ dm². La longueur $c$ de son côté, en dm, vérifie :\n$$n < c < n + 1 \\quad \\text{avec } n \\text{ entier}$$\n**Quelle est la valeur de $n$ ?**`,
            answer: String(n),
            hint1: `Le côté est le nombre positif tel que $c^2 = ${N}$ : cherche entre quels carrés parfaits consécutifs se trouve $${N}$.`,
            hint2: `On a $c = \\sqrt{${N}}$. Si $a^2 < ${N} < b^2$ avec $a$ et $b$ entiers positifs, alors $a < \\sqrt{${N}} < b$.`,
            solution: `**Étape 1.** $c^2 = ${N}$ et $c > 0$, donc $c = \\sqrt{${N}}$ dm.\n**Étape 2.** $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$, donc $${n * n} < ${N} < ${(n + 1) * (n + 1)}$.\n**Étape 3.** On en déduit $${n} < \\sqrt{${N}} < ${n + 1}$.\n**Conclusion :** $n = ${n}$.`,
            _v: { k: '4N4.encadrer', N }
          });
        },
        () => {
          let N, v;
          do { N = nonCarre(2, 200); v = Math.round(Math.sqrt(N) * 10) / 10; } while (Number.isInteger(v));
          const s = Math.sqrt(N), c = Math.floor(s * 100) % 10;
          return Q({
            title: 'Valeur approchée d\'une racine carrée à la calculatrice',
            statement: `À l'aide de la calculatrice, donner la valeur approchée de $\\sqrt{${N}}$ **arrondie au dixième**.`,
            answer: String(v),
            hint1: 'Affiche la racine carrée à la calculatrice, puis regarde le chiffre des centièmes pour savoir comment arrondir.',
            hint2: 'Si le chiffre des centièmes est 5 ou plus, on ajoute 1 au chiffre des dixièmes ; sinon, on le garde. On ne garde qu\'un seul chiffre après la virgule.',
            solution: `La calculatrice affiche $\\sqrt{${N}} \\approx ${ecran(s)}\\ldots$\nLe chiffre des centièmes est $${c}$ : ${c >= 5 ? `il est supérieur ou égal à 5, donc on ajoute 1 au chiffre des dixièmes` : `il est inférieur à 5, donc on garde le chiffre des dixièmes`}.\n**Conclusion :** $\\sqrt{${N}} \\approx ${fd(v)}$ (arrondi au dixième).`,
            _v: { k: '4N4.arrondi', N }
          });
        }
      ],
      4: [
        () => {
          let N, a;
          do { N = this.randInt(3, 99); a = Math.floor(Math.sqrt(N) * 10) / 10; } while (Number.isInteger(Math.sqrt(N)) || Number.isInteger(a));
          const lo = this.roundNum(a * a, 4), hi = this.roundNum((a + 0.1) * (a + 0.1), 4);
          return Q({
            title: 'Défi : encadrer une racine carrée au dixième',
            statement: `On cherche le nombre décimal $a$, avec **un seul chiffre après la virgule**, tel que :\n$$a < \\sqrt{${N}} < a + 0{,}1$$\n**Donner $a$** (la calculatrice est autorisée pour calculer des carrés, mais pas la touche racine).`,
            answer: String(a),
            hint1: `Commence par encadrer $\\sqrt{${N}}$ entre deux entiers, puis teste les carrés des nombres à un chiffre après la virgule compris entre ces deux entiers.`,
            hint2: `Pour des nombres positifs, $a < b$ équivaut à $a^2 < b^2$. Il suffit donc de trouver $a$ tel que $a^2 < ${N} < (a + 0{,}1)^2$.`,
            solution: `**Étape 1.** $${Math.floor(a)}^2 = ${Math.floor(a) ** 2}$ et $${Math.floor(a) + 1}^2 = ${(Math.floor(a) + 1) ** 2}$, donc $\\sqrt{${N}}$ est entre $${Math.floor(a)}$ et $${Math.floor(a) + 1}$.\n**Étape 2.** On teste les dixièmes : $${fd(a)}^2 = ${fd(lo)}$ et $${fd(this.roundNum(a + 0.1))}^2 = ${fd(hi)}$.\n**Étape 3.** Comme $${fd(lo)} < ${N} < ${fd(hi)}$, on a $${fd(a)} < \\sqrt{${N}} < ${fd(this.roundNum(a + 0.1))}$.\n**Conclusion :** $a = ${fd(a)}$.`,
            _v: { k: '4N4.dixieme', N }
          });
        },
        () => {
          const [p, q, r] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]);
          return Q({
            title: 'Défi : carré dont l\'aire est une somme d\'aires',
            statement: `Deux carrés ont pour aires $${p * p}$ cm² et $${q * q}$ cm². On construit un troisième carré dont l'aire est égale à la **somme** des aires des deux premiers.\n**Quelle est la longueur (en cm) du côté de ce troisième carré ?**`,
            answer: String(r),
            hint1: 'Calcule d\'abord l\'aire du troisième carré, puis cherche le nombre positif dont le carré est égal à cette aire.',
            hint2: `${DEF} Attention : $\\sqrt{a + b}$ n'est pas égal à $\\sqrt{a} + \\sqrt{b}$ en général.`,
            solution: `**Étape 1 (aire).** $${p * p} + ${q * q} = ${r * r}$ cm².\n**Étape 2 (côté).** $c = \\sqrt{${r * r}} = ${r}$ cm, car $${r}^2 = ${r * r}$.\n**Remarque :** les côtés des deux premiers carrés sont $${p}$ cm et $${q}$ cm, et $${p} + ${q} \\neq ${r}$ : on n'additionne pas les racines carrées.\n**Conclusion :** le côté mesure $${r}$ cm.`,
            _v: { k: '4N4.sommeAires', a: p * p, b: q * q }
          });
        },
        () => {
          let N, v;
          do { N = nonCarre(5, 200); v = Math.round(4 * Math.sqrt(N) * 10) / 10; } while (Number.isInteger(v));
          return Q({
            title: 'Défi : valeur exacte puis valeur approchée d\'un périmètre',
            statement: `Un carré a une aire de $${N}$ cm².\n**Donner son périmètre, arrondi au dixième de cm.**`,
            answer: String(v),
            hint1: 'Écris d\'abord la valeur exacte du côté, puis celle du périmètre. N\'arrondis qu\'à la toute fin du calcul.',
            hint2: `Le côté mesure exactement $\\sqrt{${N}}$ cm, et le périmètre d'un carré est égal à $4$ fois son côté.`,
            solution: `**Étape 1 (valeur exacte du côté).** $c^2 = ${N}$ et $c > 0$, donc $c = \\sqrt{${N}}$ cm.\n**Étape 2 (valeur exacte du périmètre).** $P = 4 \\times \\sqrt{${N}}$ cm.\n**Étape 3 (valeur approchée).** La calculatrice affiche $4 \\times \\sqrt{${N}} \\approx ${ecran(4 * Math.sqrt(N))}\\ldots$\n**Conclusion :** $P \\approx ${fd(v)}$ cm (arrondi au dixième). On arrondit à la fin, pas le côté avant de le multiplier.`,
            _v: { k: '4N4.perimArrondi', N }
          });
        },
        () => {
          const noteEq = '**Pour aller plus loin** (équation étudiée en 3e, non exigible en 4e).\n';
          const noteProp = '**Pour aller plus loin** (propriété non exigible au collège).\n';
          const kind = this.randChoice(['eqSimple', 'eqCarre', 'prod', 'quot']);
          if (kind === 'eqSimple') {
            const r = this.randInt(3, 25), sq = r * r;
            return Q({
              title: 'Pour aller plus loin : solution positive de $x^2 = a$',
              statement: `${noteEq}On considère l'équation $x^2 = ${sq}$.\n**Quelle est la solution positive de cette équation ?**`,
              answer: String(r),
              hint1: 'Une solution positive de cette équation est un nombre positif dont le carré est égal au second membre : pense à la définition de la racine carrée.',
              hint2: 'Si $a > 0$, l\'équation $x^2 = a$ a deux solutions opposées : $\\sqrt{a}$ et $-\\sqrt{a}$.',
              solution: `Le nombre positif dont le carré est $${sq}$ est $\\sqrt{${sq}} = ${r}$, car $${r}^2 = ${sq}$.\nL'équation a aussi une solution négative : $-${r}$.\n**Conclusion :** la solution positive est $x = ${r}$.`,
              _v: { k: '4N4.eqSimple', sq }
            });
          }
          if (kind === 'eqCarre') {
            const r = this.randInt(2, 12), a = this.randInt(2, 5), c = this.randInt(-20, 20, [0]);
            const d = a * r * r + c;
            const cs = c < 0 ? `- ${-c}` : `+ ${c}`;
            return Q({
              title: 'Pour aller plus loin : équation du type $ax^2 + c = d$',
              statement: `${noteEq}Résoudre l'équation $${a}x^2 ${cs} = ${d}$ et donner sa solution **positive**.`,
              answer: String(r),
              hint1: `Isole $x^2$ : enlève d'abord le terme constant des deux membres, puis divise par $${a}$.`,
              hint2: 'Si $x^2 = k$ avec $k > 0$, l\'équation a deux solutions : $\\sqrt{k}$ et $-\\sqrt{k}$.',
              solution: `**Étape 1.** $${a}x^2 = ${d} ${c < 0 ? `+ ${-c}` : `- ${c}`} = ${a * r * r}$.\n**Étape 2.** $x^2 = ${a * r * r} \\div ${a} = ${r * r}$.\n**Étape 3.** Les solutions sont $\\sqrt{${r * r}} = ${r}$ et $-${r}$.\n**Conclusion :** la solution positive est $x = ${r}$.`,
              _v: { k: '4N4.eqCarre', a, c, d }
            });
          }
          if (kind === 'prod') {
            const [a, b] = this.randChoice([[2, 8], [3, 12], [2, 18], [5, 20], [2, 32], [2, 50], [3, 27], [6, 24], [7, 28], [8, 18], [5, 45], [8, 32]]);
            const prod = a * b, root = Math.round(Math.sqrt(prod));
            return Q({
              title: 'Pour aller plus loin : produit de racines carrées',
              statement: `${noteProp}Calculer la valeur exacte du produit suivant :\n$$P = \\sqrt{${a}} \\times \\sqrt{${b}}$$`,
              answer: String(root),
              hint1: 'Regroupe les deux nombres sous un même radical, puis reconnais un carré parfait.',
              hint2: 'Pour $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$.',
              solution: `**Méthode.** Pour $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$.\n$$P = \\sqrt{${a} \\times ${b}} = \\sqrt{${prod}} = ${root}$$`,
              _v: { k: '4N4.prodRac', a, b }
            });
          }
          const [a, b] = this.randChoice([[50, 2], [72, 2], [75, 3], [48, 3], [98, 2], [200, 2], [108, 3], [147, 3], [180, 5], [242, 2], [288, 2]]);
          const quot = a / b, root = Math.round(Math.sqrt(quot));
          return Q({
            title: 'Pour aller plus loin : quotient de racines carrées',
            statement: `${noteProp}Calculer la valeur exacte du quotient :\n$$Q = \\frac{\\sqrt{${a}}}{\\sqrt{${b}}}$$`,
            answer: String(root),
            hint1: 'Regroupe le quotient sous un seul radical, simplifie la fraction, puis reconnais un carré parfait.',
            hint2: 'Pour $a \\ge 0$ et $b > 0$ : $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$.',
            solution: `**Méthode.** Pour $a \\ge 0$ et $b > 0$ : $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$.\n$$Q = \\sqrt{\\frac{${a}}{${b}}} = \\sqrt{${quot}} = ${root}$$`,
            _v: { k: '4N4.quotRac', a, b }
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
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N4() {
      const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'racine carrée d\'une somme', intro: calculDe(), fausse: 2,
          lignes: [`$\\sqrt{${a * a} + ${b * b}}$`, `$= \\sqrt{${a * a}} + \\sqrt{${b * b}}$`, `$= ${a} + ${b}$`, `$= ${a + b}$`],
          pourquoi: 'La racine carrée d\'une somme n\'est pas la somme des racines carrées : il faut d\'abord calculer sous la racine.',
          correction: `$\\sqrt{${c * c}} = ${c}$.`,
          demande: NOMBRE, reponse: c,
          indice: 'Le trait de la racine joue le rôle de parenthèses.', indice2: 'Élève le résultat final au carré : retrouves-tu ce qui est sous la racine ?'
        };
      }
      return {
        type: 'calcul', sujet: 'somme de racines carrées', intro: calculDe(), fausse: 2,
        lignes: [`$\\sqrt{${a * a}} + \\sqrt{${b * b}}$`, `$= \\sqrt{${a * a + b * b}}$`, `$= ${c}$`],
        pourquoi: 'On ne regroupe pas deux racines carrées qui s\'ajoutent : on calcule chacune.',
        correction: `$${a} + ${b} = ${a + b}$.`,
        demande: NOMBRE, reponse: a + b,
        indice: 'Calcule chaque racine carrée séparément.', indice2: 'Quel nombre positif a pour carré le nombre sous la racine ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N4"] = "004ebf";
