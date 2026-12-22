// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN1(tier = 1, mastery = 0) {
    return this._h3a_run('N1', tier, mastery, {
      1: ['L', 'rel1', 'nature1', 'simp'],
      2: ['L', 'rel2', 'add2', 'dec2', 'simp'],
      3: ['L', 'prio3', 'prob3', 'vf3', 'prod3'],
      4: ['L', 'tank4', 'inv4', 'nest4', 'mid4']
    });
  },
_h3a_coprime(min, max, d) {
    let n, i = 0;
    do { n = this.randInt(min, max); } while (this.gcd(n, d) !== 1 && ++i < 300);
    return n;
  },
_h3a_factTex(n) {
    const f = this._h3a_factors(n);
    const c = {};
    for (const p of f) c[p] = (c[p] || 0) + 1;
    return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => (c[p] > 1 ? `${p}^{${c[p]}}` : `${p}`)).join(' \\times ');
  },
_h3a_lcm(a, b) {
    return Math.abs(a * b) / this.gcd(a, b);
  },
_h3a_N1_rel1(t) {
    if (Math.random() < 0.55) {
      const n = this.randInt(3, 4);
      const terms = [];
      for (let i = 0; i < n; i++) terms.push({ s: i === 0 ? 1 : this.randChoice([1, -1]), v: this.randInt(-15, 15, [0]) });
      if (!terms.some(x => x.v < 0)) terms[1].v = -terms[1].v;
      const disp = terms.map((x, i) => (i === 0 ? this.formatDecimal(x.v) : `${x.s > 0 ? '+' : '-'} ${this._h3a_p(x.v)}`)).join(' ');
      const vals = terms.map(x => x.s * x.v);
      const res = vals.reduce((a, b) => a + b, 0);
      const alg = vals.map((v, i) => (i === 0 ? `${v}` : `${v >= 0 ? '+' : '-'} ${Math.abs(v)}`)).join(' ');
      const pos = vals.filter(v => v > 0).reduce((a, b) => a + b, 0), neg = vals.filter(v => v < 0).reduce((a, b) => a + b, 0);
      return {
        title: 'Somme algébrique de nombres relatifs',
        statement: `Calculer :\n$$A = ${disp}$$`,
        answer: `${res}`,
        hint1: "Commence par transformer chaque soustraction en addition de l'opposé, puis regroupe les nombres positifs d'un côté et les nombres négatifs de l'autre.",
        hint2: "Rappel : soustraire un nombre, c'est ajouter son opposé : $a - (-b) = a + b$ et $a - (+b) = a - b$. Pour ajouter deux nombres de signes contraires, on soustrait leurs distances à zéro et on garde le signe de celui qui en est le plus éloigné.",
        solution: `**Étape 1 — Supprimer les parenthèses** (soustraire = ajouter l'opposé) :\n$$A = ${alg}$$\n**Étape 2 — Regrouper** : positifs : $${pos}$ ; négatifs : $${neg}$.\n**Étape 3 — Conclure** : $$A = ${pos} - ${Math.abs(neg)} = ${res}$$`,
        _v: { k: '3N1.rel1', form: 'sum', vals }
      };
    }
    const n = this.randInt(3, 4);
    const f = [];
    for (let i = 0; i < n; i++) f.push(this.randInt(2, n === 4 ? 5 : 9) * this.randChoice([1, -1]));
    const res = f.reduce((a, b) => a * b, 1);
    const nNeg = f.filter(x => x < 0).length;
    const abs = f.map(Math.abs);
    return {
      title: 'Produit de nombres relatifs (règle des signes)',
      statement: `Calculer :\n$$P = ${f.map((x, i) => (i === 0 ? `${x}` : this._h3a_p(x))).join(' \\times ')}$$`,
      answer: `${res}`,
      hint1: `Détermine d'abord le signe du produit en comptant les facteurs négatifs, puis multiplie les distances à zéro.`,
      hint2: "Rappel (règle des signes) : un produit de facteurs non nuls est positif s'il comporte un nombre pair de facteurs négatifs, négatif s'il en comporte un nombre impair.",
      solution: `**Étape 1 — Signe** : il y a ${nNeg} facteur${nNeg > 1 ? 's' : ''} négatif${nNeg > 1 ? 's' : ''}, nombre ${nNeg % 2 === 0 ? 'pair : le produit est positif' : 'impair : le produit est négatif'}.\n**Étape 2 — Distances à zéro** : $${abs.join(' \\times ')} = ${Math.abs(res)}$.\n**Conclusion** : $P = ${res}$.`,
      _v: { k: '3N1.rel1', form: 'prod', vals: f }
    };
  },
_h3a_N1_nature1(t) {
    const C = ['un entier naturel', 'un entier relatif négatif', 'un nombre décimal non entier', 'un nombre rationnel non décimal', 'un nombre non rationnel'];
    const kind = this.randInt(0, 4);
    let tex, v, why;
    if (kind === 0) {
      if (Math.random() < 0.5) { const r = this.randInt(2, 12); v = { form: 'sqrt', n: r * r, s: 1 }; tex = `\\sqrt{${r * r}}`; why = `$\\sqrt{${r * r}} = ${r}$ car $${r}^2 = ${r * r}$ : c'est un entier positif.`; }
      else { const q = this.randInt(2, 9), k = this.randInt(2, 12); v = { form: 'frac', n: q * k, d: q }; tex = `\\dfrac{${q * k}}{${q}}`; why = `$${q * k} \\div ${q} = ${k}$ : c'est un entier positif.`; }
    } else if (kind === 1) {
      if (Math.random() < 0.5) { const r = this.randInt(2, 12); v = { form: 'sqrt', n: r * r, s: -1 }; tex = `-\\sqrt{${r * r}}`; why = `$-\\sqrt{${r * r}} = -${r}$ : c'est un entier négatif.`; }
      else { const q = this.randInt(2, 9), k = this.randInt(2, 12); v = { form: 'frac', n: -q * k, d: q }; tex = `-\\dfrac{${q * k}}{${q}}`; why = `$-\\dfrac{${q * k}}{${q}} = -${k}$ : c'est un entier négatif.`; }
    } else if (kind === 2) {
      const d = this.randChoice([4, 5, 8, 20, 25, 40]);
      let n = this.randInt(1, 3 * d); while (n % d === 0 || this.gcd(n, d) !== 1) n = this.randInt(1, 3 * d);
      const sg = this.randChoice([1, -1]);
      v = { form: 'frac', n: sg * n, d }; tex = `${sg < 0 ? '-' : ''}\\dfrac{${n}}{${d}}`;
      why = `$${tex} = ${this.formatDecimal(sg * n / d)}$ : son écriture décimale s'arrête, mais ce n'est pas un entier.`;
    } else if (kind === 3) {
      const d = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
      let n = this.randInt(1, 3 * d); while (n % d === 0 || this.gcd(n, d) !== 1) n = this.randInt(1, 3 * d);
      v = { form: 'frac', n, d }; tex = `\\dfrac{${n}}{${d}}`;
      why = `La fraction $${tex}$ est irréductible et son dénominateur ${d} contient un facteur premier autre que 2 et 5 : son écriture décimale ne s'arrête pas. C'est un quotient d'entiers : un nombre rationnel non décimal.`;
    } else {
      if (Math.random() < 0.25) { v = { form: 'pi' }; tex = '\\pi'; why = "$\\pi$ ne peut pas s'écrire comme quotient de deux entiers : ce n'est pas un nombre rationnel."; }
      else { const n = this.randChoice([2, 3, 5, 6, 7, 8, 10, 11, 12, 15, 20]); v = { form: 'sqrt', n, s: 1 }; tex = `\\sqrt{${n}}`; why = `${n} n'est pas le carré d'un entier, donc $\\sqrt{${n}}$ n'est pas un entier ; on admet qu'il ne peut pas s'écrire comme quotient de deux entiers : il n'est pas rationnel.`; }
    }
    const q = {
      title: "Nature d'un nombre",
      statement: `Quelle est la nature la plus précise du nombre $${tex}$ ?`,
      hint1: "Commence par simplifier l'écriture du nombre (calcule la racine carrée si c'est possible, effectue la division) avant de choisir.",
      hint2: "Rappel : entiers naturels $\\subset$ entiers relatifs $\\subset$ décimaux $\\subset$ rationnels. Un décimal a une écriture décimale qui s'arrête ; un rationnel est un quotient de deux entiers ; $\\sqrt{2}$ et $\\pi$ ne sont pas rationnels.",
      solution: `${why}\n**Conclusion** : $${tex}$ est ${C[kind]}.`,
      _v: Object.assign({ k: '3N1.nature' }, v)
    };
    return this._h3a_mcq(q, C[kind], this.shuffle(C.filter((c, i) => i !== kind)), 5);
  },
_h3a_N1_simp(t) {
    let p, q, k;
    do {
      p = this.randInt(2, t === 1 ? 9 : 19); q = this.randInt(2, t === 1 ? 11 : 23);
    } while (p === q || this.gcd(p, q) !== 1);
    k = t === 1 ? this.randInt(2, 9) : this.randChoice([12, 14, 15, 18, 21, 24, 28, 30, 36]);
    const a = p * k, b = q * k;
    if (t === 1) {
      return {
        title: 'Rendre une fraction irréductible',
        statement: `Écrire la fraction $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
        answer: this.fracAnswer(a, b),
        placeholder: 'Ex : 3/4',
        hint1: `Cherche un nombre qui divise à la fois ${a} et ${b} (pense aux tables de multiplication et aux critères de divisibilité).`,
        hint2: "Rappel : on ne change pas une fraction en divisant son numérateur et son dénominateur par un même nombre non nul. Elle est irréductible quand ils n'ont plus que 1 comme diviseur commun.",
        solution: `**Étape 1** : $${a} = ${k} \\times ${p}$ et $${b} = ${k} \\times ${q}$.\n**Étape 2** : $$\\dfrac{${a}}{${b}} = \\dfrac{${k} \\times ${p}}{${k} \\times ${q}} = ${this._h3a_fr(a, b)}$$\n**Conclusion** : ${p} et ${q} n'ont pas d'autre diviseur commun que 1 : la fraction $${this._h3a_fr(a, b)}$ est irréductible.`,
        _v: { k: '3N1.simp', a, b }
      };
    }
    return {
      title: 'Fraction irréductible grâce aux facteurs premiers',
      statement: `En décomposant le numérateur et le dénominateur en produits de facteurs premiers, écrire $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
      answer: this.fracAnswer(a, b),
      placeholder: 'Ex : 3/4',
      hint1: `Divise ${a} puis ${b} successivement par les nombres premiers 2, 3, 5, 7… jusqu'à obtenir 1.`,
      hint2: "Rappel : après décomposition en facteurs premiers, on simplifie la fraction en supprimant tous les facteurs premiers communs au numérateur et au dénominateur.",
      solution: `**Étape 1 — Décompositions** : $${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\n**Étape 2 — Facteurs communs** : leur produit est $${this._h3a_factTex(k)} = ${k}$.\n**Étape 3 — Simplification** : $$\\dfrac{${a}}{${b}} = \\dfrac{${k} \\times ${p}}{${k} \\times ${q}} = ${this._h3a_fr(a, b)}$$\n**Conclusion** : la fraction irréductible est $${this._h3a_fr(a, b)}$.`,
      _v: { k: '3N1.simp', a, b }
    };
  },
_h3a_N1_rel2(t) {
    const form = this.randInt(0, 2);
    const r = () => this.randInt(-9, 9, [0, 1, -1]);
    let a = r(), b = r(), c = r(), d = r(), tex, steps, res;
    if (form === 0) {
      if (c === d) d = c + 3;
      const in1 = c - d, pr = b * in1; res = a - pr;
      tex = `${a} - ${this._h3a_p(b)} \\times (${c} - ${this._h3a_p(d)})`;
      steps = `$${c} - ${this._h3a_p(d)} = ${in1}$, puis $${this._h3a_p(b)} \\times ${this._h3a_p(in1)} = ${pr}$, enfin $${a} - ${this._h3a_p(pr)} = ${res}$`;
    } else if (form === 1) {
      const s = a + b, pr = s * c; res = pr - d;
      tex = `(${a} + ${this._h3a_p(b)}) \\times ${this._h3a_p(c)} - ${this._h3a_p(d)}`;
      steps = `$${a} + ${this._h3a_p(b)} = ${s}$, puis $${this._h3a_p(s)} \\times ${this._h3a_p(c)} = ${pr}$, enfin $${pr} - ${this._h3a_p(d)} = ${res}$`;
    } else {
      const k = r(); c = d * k;
      const p1 = a * b; res = p1 - k;
      tex = `${a} \\times ${this._h3a_p(b)} - ${this._h3a_p(c)} \\div ${this._h3a_p(d)}`;
      steps = `$${a} \\times ${this._h3a_p(b)} = ${p1}$ et $${c} \\div ${this._h3a_p(d)} = ${k}$, enfin $${p1} - ${this._h3a_p(k)} = ${res}$`;
    }
    return {
      title: 'Priorités opératoires avec des relatifs',
      statement: `Calculer en détaillant les étapes :\n$$B = ${tex}$$`,
      answer: `${res}`,
      hint1: form === 1 ? 'Commence par la parenthèse, puis la multiplication, et termine par la soustraction.' : (form === 0 ? "Commence par la parenthèse, puis effectue la multiplication avant la soustraction." : 'La multiplication et la division sont prioritaires sur la soustraction : calcule-les séparément.'),
      hint2: "Rappel des priorités : parenthèses, puis multiplications et divisions, puis additions et soustractions. Règle des signes : le produit (ou le quotient) de deux nombres de même signe est positif, de signes contraires est négatif.",
      solution: `**Étapes** : ${steps}.\n**Conclusion** : $B = ${res}$.`,
      _v: { k: '3N1.rel2', form, a, b, c, d }
    };
  },
_h3a_N1_add2(t) {
    const pairs = [[4, 6], [6, 9], [10, 15], [3, 5], [4, 10], [6, 8], [9, 12], [5, 7], [8, 12], [6, 15]];
    const [b, d] = this.shuffle(this.randChoice(pairs));
    const a = this._h3a_coprime(1, 2 * b, b), c = this._h3a_coprime(1, 2 * d, d);
    const s1 = this.randChoice([1, -1]), s2 = this.randChoice([1, -1]);
    const m = this._h3a_lcm(b, d);
    const A = s1 * a * (m / b), Cc = s2 * c * (m / d), num = A + Cc;
    const tex = `${s1 < 0 ? '-' : ''}\\dfrac{${a}}{${b}} ${s2 > 0 ? '+' : '-'} \\dfrac{${c}}{${d}}`;
    const fA = `${A < 0 ? '-' : ''}\\dfrac{${Math.abs(A)}}{${m}}`, fC = `\\dfrac{${Math.abs(Cc)}}{${m}}`;
    return {
      title: 'Somme de fractions de dénominateurs différents',
      statement: `Calculer et donner le résultat sous forme irréductible :\n$$C = ${tex}$$`,
      answer: this.fracAnswer(num, m),
      placeholder: 'Ex : -5/12',
      hint1: `Cherche le plus petit multiple commun à ${b} et ${d} : ce sera le dénominateur commun.`,
      hint2: "Rappel : pour additionner deux fractions, on les écrit avec un même dénominateur (multiplier numérateur et dénominateur par un même nombre), puis on additionne les numérateurs en tenant compte des signes.",
      solution: `**Étape 1 — Dénominateur commun** : le plus petit multiple commun à ${b} et ${d} est ${m}.\n**Étape 2 — Mise au même dénominateur** : $$C = ${fA} ${Cc > 0 ? '+' : '-'} ${fC}$$\n**Étape 3 — Calcul** : $$C = \\dfrac{${A} ${Cc > 0 ? '+' : '-'} ${Math.abs(Cc)}}{${m}} = ${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{${m}}${this.gcd(num, m) !== 1 || num % m === 0 ? ` = ${this._h3a_fr(num, m)}` : ''}$$\n**Conclusion** : $C = ${this._h3a_fr(num, m)}$.`,
      _v: { k: '3N1.add', a: s1 * a, b, c: s2 * c, d }
    };
  },
_h3a_N1_dec2(t) {
    const d = this.randChoice([8, 16, 20, 25, 40, 50, 125, 32, 80]);
    let n = this.randInt(1, 3 * d); while (n % d === 0) n = this.randInt(1, 3 * d);
    const k = this.randChoice([1, 3, 3, 7]);
    const a = n * k, b = d * k;
    const [p, q] = this.simplifyFraction(a, b);
    const f = this._h3a_factors(q);
    const n2 = f.filter(x => x === 2).length, n5 = f.filter(x => x === 5).length, e = Math.max(n2, n5);
    const mult = Math.pow(10, e) / q;
    const val = this.roundNum(a / b);
    return {
      title: "Écriture décimale d'une fraction",
      statement: `Le nombre $\\dfrac{${a}}{${b}}$ est un nombre décimal. Donner son écriture décimale exacte.`,
      answer: this.formatDecimal(val, { text: true }),
      placeholder: 'Ex : 0,375',
      hint1: `Rends d'abord la fraction irréductible, puis cherche par quel nombre multiplier son dénominateur pour obtenir une puissance de 10.`,
      hint2: "Rappel : une fraction irréductible est un nombre décimal si et seulement si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5. On peut alors l'écrire avec un dénominateur 10, 100, 1 000…",
      solution: `**Étape 1** : $\\dfrac{${a}}{${b}}${k > 1 || p !== a ? ` = \\dfrac{${p}}{${q}}` : ''}$ (irréductible) et $${q}${this._h3a_factors(q).length > 1 ? ` = ${this._h3a_factTex(q)}` : ''}$ : seuls les facteurs 2 et 5 apparaissent, c'est bien un décimal.\n**Étape 2** : $$\\dfrac{${p}}{${q}} = \\dfrac{${p} \\times ${mult}}{${q} \\times ${mult}} = \\dfrac{${p * mult}}{${this.formatThousands(q * mult)}} = ${this.formatDecimal(val)}$$\n**Conclusion** : $\\dfrac{${a}}{${b}} = ${this.formatDecimal(val)}$.`,
      _v: { k: '3N1.dec', a, b }
    };
  },
_h3a_N1_prio3(t) {
    let a, b, c, d, e, f, num1, den;
    do {
      b = this.randChoice([2, 3, 4, 5, 6]); d = this.randChoice([3, 4, 6, 8, 9, 10]);
      a = this.randInt(1, 9); c = this.randInt(1, 9);
      e = this.randInt(1, 9) * this.randChoice([1, -1]); f = this.randChoice([2, 3, 4, 5, 7]);
      den = this._h3a_lcm(b, d); num1 = a * den / b - c * den / d;
    } while (b === d || num1 === 0 || this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1 || this.gcd(Math.abs(e), f) !== 1);
    const [pN, pD] = this.simplifyFraction(num1, den);
    const diffTex = this._h3a_fr(num1, den);
    const rN = pN * f, rD = pD * e;
    const eTex = `${e < 0 ? '-' : ''}\\dfrac{${Math.abs(e)}}{${f}}`;
    const invAbs = Math.abs(e) === 1 ? `${f}` : `\\dfrac{${f}}{${Math.abs(e)}}`;
    const invTex = e < 0 ? `\\left(-${invAbs}\\right)` : invAbs;
    const reduit = this._h3a_fr(rN, rD);
    const brut = Math.abs(rD) === 1 ? reduit : `${rN * rD < 0 ? '-' : ''}\\dfrac{${Math.abs(rN)}}{${Math.abs(rD)}}`;
    return {
      title: 'Quotient de fractions avec priorités',
      statement: `Calculer et donner le résultat sous forme irréductible :\n$$D = \\left(\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}\\right) \\div \\left(${eTex}\\right)$$`,
      answer: this.fracAnswer(rN, rD),
      placeholder: 'Ex : -7/6',
      hint1: `Calcule d'abord la différence entre parenthèses en mettant $\\dfrac{${a}}{${b}}$ et $\\dfrac{${c}}{${d}}$ au même dénominateur. Ensuite seulement, occupe-toi de la division.`,
      hint2: "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{p}{q} \\div \\dfrac{r}{s} = \\dfrac{p}{q} \\times \\dfrac{s}{r}$. Le signe suit la règle des signes.",
      solution: `**Étape 1 — Parenthèse** : $$\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}} = \\dfrac{${a * den / b}}{${den}} - \\dfrac{${c * den / d}}{${den}} = ${num1 < 0 ? '-' : ''}\\dfrac{${Math.abs(num1)}}{${den}}${this.gcd(Math.abs(num1), den) > 1 ? ` = ${diffTex}` : ''}$$\n**Étape 2 — Division = multiplication par l'inverse** : $$D = ${diffTex} \\times ${invTex} = ${brut}${brut === reduit ? '' : ` = ${reduit}`}$$\n**Conclusion** : $D = ${reduit}$.`,
      _v: { k: '3N1.prio3', a, b, c, d, e, f }
    };
  },
_h3a_N1_prob3(t) {
    const ctx = this.randChoice([
      { w: 'un jardin', A: 'au potager', B: 'aux fleurs', C: 'à la pelouse', u: 'de la surface du jardin' },
      { w: 'son budget mensuel', A: 'au logement', B: 'à l\'alimentation', C: 'aux loisirs et à l\'épargne', u: 'du budget' },
      { w: 'un héritage', A: 'à l\'aîné', B: 'au cadet', C: 'à une association', u: 'de l\'héritage' }
    ]);
    let n1, d1, n2, d2;
    do { d1 = this.randChoice([3, 4, 5, 6, 8]); n1 = this.randInt(1, d1 - 1); d2 = this.randChoice([3, 4, 5, 7]); n2 = this.randInt(1, d2 - 1); }
    while (this.gcd(n1, d1) !== 1 || this.gcd(n2, d2) !== 1);
    const ask = this.randChoice(['B', 'C']);
    const rN = d1 - n1, rD = d1;
    const bN = rN * n2, bD = rD * d2;
    const cN = rN * (d2 - n2), cD = rD * d2;
    const ansN = ask === 'B' ? bN : cN, ansD = ask === 'B' ? bD : cD;
    return {
      title: 'Problème : fraction d\'une fraction',
      statement: `On partage ${ctx.w}. On attribue $\\dfrac{${n1}}{${d1}}$ ${ctx.u} ${ctx.A}, puis $\\dfrac{${n2}}{${d2}}$ **du reste** ${ctx.B}. Le reste va ${ctx.C}.\n**Quelle fraction ${ctx.u} est attribuée ${ask === 'B' ? ctx.B : ctx.C} ?** (fraction irréductible)`,
      answer: this.fracAnswer(ansN, ansD),
      placeholder: 'Ex : 3/10',
      hint1: `Calcule d'abord la fraction restante après la première attribution (le tout vaut 1), puis prends ${ask === 'B' ? `les $\\dfrac{${n2}}{${d2}}$` : 'la part non attribuée'} de ce reste.`,
      hint2: "Rappel : prendre une fraction d'une quantité, c'est multiplier : « $\\dfrac{a}{b}$ de $\\dfrac{c}{d}$ » $= \\dfrac{a}{b} \\times \\dfrac{c}{d}$.",
      solution: `**Étape 1 — Reste après la première part** : $1 - \\dfrac{${n1}}{${d1}} = \\dfrac{${rN}}{${rD}}$.\n` +
        (ask === 'B'
          ? `**Étape 2 — Part demandée** : $\\dfrac{${n2}}{${d2}} \\times \\dfrac{${rN}}{${rD}} = \\dfrac{${bN}}{${bD}}${this.gcd(bN, bD) > 1 ? ` = ${this._h3a_fr(bN, bD)}` : ''}$.`
          : `**Étape 2 — Fraction du reste non attribuée** : $1 - \\dfrac{${n2}}{${d2}} = \\dfrac{${d2 - n2}}{${d2}}$.\n**Étape 3 — Part demandée** : $\\dfrac{${d2 - n2}}{${d2}} \\times \\dfrac{${rN}}{${rD}} = \\dfrac{${cN}}{${cD}}${this.gcd(cN, cD) > 1 ? ` = ${this._h3a_fr(cN, cD)}` : ''}$.`) +
        `\n**Conclusion** : la part attribuée ${ask === 'B' ? ctx.B : ctx.C} représente $${this._h3a_fr(ansN, ansD)}$ ${ctx.u}.`,
      _v: { k: '3N1.prob3', n1, d1, n2, d2, ask }
    };
  },
_h3a_N1_vf3(t) {
    const claim = this.randChoice(['entier', 'décimal']);
    let a, b, c, d;
    if (claim === 'entier' && this.randChoice([true, false])) {
      b = this.randChoice([3, 4, 5, 6, 8]); d = b;
      a = this._h3a_coprime(1, 11, b);
      c = b * Math.ceil((a + 1) / b) - a;
    } else {
      b = this.randChoice([2, 3, 4, 5, 6, 8]); d = this.randChoice([3, 4, 6, 10, 12, 15]);
      a = this._h3a_coprime(1, 11, b); c = this._h3a_coprime(1, 11, d);
    }
    const m = this._h3a_lcm(b, d), num = a * m / b + c * m / d;
    const [p, q] = this.simplifyFraction(num, m);
    const f = this._h3a_factors(q);
    const isInt = q === 1, isDec = f.every(x => x === 2 || x === 5);
    const truth = claim === 'entier' ? isInt : isDec;
    return {
      title: 'Vrai ou faux argumenté : nature d\'une somme',
      statement: `On considère $A = \\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}$.\n**Affirmation : « $A$ est un nombre ${claim} ».** Répondre par vrai ou faux (en justifiant sur une feuille).`,
      answer: truth ? 'vrai' : 'faux',
      placeholder: 'vrai ou faux',
      hint1: `Calcule $A$ sous forme de fraction irréductible, puis examine son dénominateur.`,
      hint2: claim === 'entier' ? "Rappel : une fraction irréductible représente un entier seulement si son dénominateur vaut 1." : "Rappel : une fraction irréductible est un nombre décimal si et seulement si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5.",
      solution: `**Calcul** : $$A = \\dfrac{${a * m / b}}{${m}} + \\dfrac{${c * m / d}}{${m}} = \\dfrac{${num}}{${m}}${this.gcd(num, m) > 1 ? ` = ${this._h3a_fr(num, m)}` : ''}$$\n` +
        (q === 1 ? `$A$ est égal à l'entier ${p}.` : `La fraction irréductible a pour dénominateur $${q}${f.length > 1 ? ` = ${this._h3a_factTex(q)}` : ''}$ : ${isDec ? `seuls 2 et 5 apparaissent, donc $A$ est décimal ($A = ${this.formatDecimal(p / q)}$) mais pas entier.` : `un facteur premier autre que 2 et 5 apparaît, donc $A$ n'est pas décimal (ni entier).`}`) +
        `\n**Conclusion** : l'affirmation est **${truth ? 'vraie' : 'fausse'}**.`,
      _v: { k: '3N1.vf3', a, b, c, d, claim }
    };
  },
_h3a_N1_prod3(t) {
    const fr = [];
    for (let i = 0; i < 3; i++) {
      let n, d; do { n = this.randInt(1, 12); d = this.randInt(2, 12); } while (this.gcd(n, d) !== 1);
      fr.push([n * this.randChoice([1, -1]), d]);
    }
    if (!fr.some(x => x[0] < 0)) fr[0][0] = -fr[0][0];
    const N = fr.reduce((a, x) => a * x[0], 1), D = fr.reduce((a, x) => a * x[1], 1);
    const nNeg = fr.filter(x => x[0] < 0).length;
    const tex = fr.map(([n, d]) => (n < 0 ? `\\left(-\\dfrac{${-n}}{${d}}\\right)` : `\\dfrac{${n}}{${d}}`)).join(' \\times ');
    return {
      title: 'Produit de fractions relatives',
      statement: `Calculer et donner le résultat sous forme irréductible :\n$$E = ${tex}$$`,
      answer: this.fracAnswer(N, D),
      placeholder: 'Ex : -2/9',
      hint1: "Détermine d'abord le signe du résultat, puis décompose numérateurs et dénominateurs pour simplifier avant de multiplier.",
      hint2: "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$. Un produit est négatif s'il contient un nombre impair de facteurs négatifs.",
      solution: `**Étape 1 — Signe** : ${nNeg} facteur${nNeg > 1 ? 's' : ''} négatif${nNeg > 1 ? 's' : ''}, donc le produit est ${nNeg % 2 ? 'négatif' : 'positif'}.\n**Étape 2 — Produit des nombres sans leur signe** : $$\\dfrac{${fr.map(x => Math.abs(x[0])).join(' \\times ')}}{${fr.map(x => x[1]).join(' \\times ')}} = \\dfrac{${Math.abs(N)}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(Math.abs(N), D)}` : ''}$$\n**Conclusion** : $E = ${this._h3a_fr(N, D)}$.`,
      _v: { k: '3N1.prod3', fr }
    };
  },
_h3a_N1_tank4(t) {
    let p, q, r, s, u, v, C, vol;
    do {
      q = this.randChoice([3, 4, 5, 6, 8]); p = this.randInt(2, q - 1);
      s = this.randChoice([3, 4, 5]); r = this.randInt(1, s - 1);
      v = this.randChoice([4, 5, 6, 10, 12]); u = this.randInt(1, v - 1);
      const L = this._h3a_lcm(this._h3a_lcm(q * s, v), 1);
      C = L * this.randInt(1, Math.max(1, Math.floor(600 / L)));
      vol = C * p / q * (s - r) / s + C * u / v;
    } while (this.gcd(p, q) !== 1 || this.gcd(r, s) !== 1 || this.gcd(u, v) !== 1 || vol > C || C < 40 || !Number.isInteger(vol));
    const v1 = C * p / q, v2 = v1 * r / s, v3 = C * u / v;
    return {
      title: 'Problème type brevet : niveau d\'une cuve',
      statement: `Une cuve de récupération d'eau a une capacité de $${C}$ L. Elle est remplie aux $\\dfrac{${p}}{${q}}$. On utilise les $\\dfrac{${r}}{${s}}$ **de son contenu** pour arroser, puis une averse ajoute une quantité d'eau égale à $\\dfrac{${u}}{${v}}$ **de la capacité**.\n**Combien de litres d'eau contient la cuve après l'averse ?**`,
      answer: `${vol}`,
      hint1: `Procède dans l'ordre chronologique : contenu de départ, quantité utilisée (une fraction du contenu, pas de la capacité), puis quantité ajoutée.`,
      hint2: "Rappel : calculer « $\\dfrac{a}{b}$ de $Q$ », c'est calculer $\\dfrac{a}{b} \\times Q = (Q \\div b) \\times a$.",
      solution: `**Étape 1 — Contenu de départ** : $\\dfrac{${p}}{${q}} \\times ${C} = ${v1}$ L.\n**Étape 2 — Eau utilisée** : $\\dfrac{${r}}{${s}} \\times ${this.formatDecimal(v1)} = ${this.formatDecimal(v2)}$ L, il reste $${this.formatDecimal(v1)} - ${this.formatDecimal(v2)} = ${this.formatDecimal(v1 - v2)}$ L.\n**Étape 3 — Averse** : $\\dfrac{${u}}{${v}} \\times ${C} = ${this.formatDecimal(v3)}$ L.\n**Conclusion** : la cuve contient $${this.formatDecimal(v1 - v2)} + ${this.formatDecimal(v3)} = ${vol}$ L.`,
      _v: { k: '3N1.tank4', p, q, r, s, u, v, C }
    };
  },
_h3a_N1_inv4(t) {
    const form = this.randChoice(['mul', 'add']);
    let a, b, c, d;
    do { a = this.randInt(1, 9) * this.randChoice([1, -1]); b = this.randInt(2, 9); c = this.randInt(1, 12) * this.randChoice([1, -1]); d = this.randInt(2, 12); }
    while (this.gcd(Math.abs(a), b) !== 1 || this.gcd(Math.abs(c), d) !== 1 || a * d === b * c);
    const ft = (n, dd) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${dd}}`;
    let N, D, sol;
    if (form === 'mul') {
      N = c * b; D = d * a;
      sol = `**Étape 1** : $x = ${ft(c, d)} \\div \\left(${ft(a, b)}\\right)$ (on divise les deux membres par le facteur connu).\n**Étape 2** : $$x = ${ft(c, d)} \\times \\left(${a < 0 ? '-' : ''}${Math.abs(a) === 1 ? b : `\\dfrac{${b}}{${Math.abs(a)}}`}\\right) = ${Math.abs(D) === 1 ? this._h3a_fr(N, D) : `${N * D < 0 ? '-' : ''}\\dfrac{${Math.abs(N)}}{${Math.abs(D)}}${this.gcd(Math.abs(N), Math.abs(D)) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}`}$$`;
    } else {
      const m = this._h3a_lcm(b, d);
      N = c * m / d - a * m / b; D = m;
      sol = `**Étape 1** : $x = ${ft(c, d)} - \\left(${ft(a, b)}\\right)$ (on soustrait le terme connu aux deux membres).\n**Étape 2** : $$x = \\dfrac{${c * m / d}}{${m}} - \\left(\\dfrac{${a * m / b}}{${m}}\\right) = \\dfrac{${N}}{${m}}${this.gcd(N, m) > 1 || N === 0 ? ` = ${this._h3a_fr(N, m)}` : ''}$$`;
    }
    const ans = this.fracAnswer(N, D);
    return {
      title: form === 'mul' ? 'Trouver le facteur manquant' : 'Trouver le terme manquant',
      statement: `Déterminer le nombre $x$ (sous forme irréductible) tel que :\n$$${form === 'mul' ? `${ft(a, b)} \\times x = ${ft(c, d)}` : `${ft(a, b)} + x = ${ft(c, d)}`}$$`,
      answer: ans,
      placeholder: 'Ex : -9/14',
      hint1: form === 'mul' ? `Pour isoler $x$, divise les deux membres par $${ft(a, b)}$.` : `Pour isoler $x$, soustrais $${ft(a, b)}$ aux deux membres.`,
      hint2: form === 'mul' ? "Rappel : diviser par une fraction non nulle revient à multiplier par son inverse ; l'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$ (de même signe)." : "Rappel : pour soustraire deux fractions, on les met au même dénominateur ; soustraire un nombre négatif revient à ajouter son opposé.",
      solution: `${sol}\n**Vérification** : on remplace $x$ par $${this._h3a_fr(N, D)}$ dans l'égalité de départ.\n**Conclusion** : $x = ${this._h3a_fr(N, D)}$.`,
      _v: { k: '3N1.inv4', form, a, b, c, d }
    };
  },
_h3a_N1_nest4(t) {
    const p = this.randInt(1, 3), q = this.randInt(1, 4), r = this.randInt(2, 7);
    const iN = q * r + 1;
    const N = p * iN + r, D = iN;
    return {
      title: 'Défi : fraction à étages',
      statement: `Calculer et donner le résultat sous forme irréductible :\n$$F = ${p} + \\dfrac{1}{${q} + \\dfrac{1}{${r}}}$$`,
      answer: this.fracAnswer(N, D),
      placeholder: 'Ex : 17/7',
      hint1: `Commence par l'étage le plus bas : calcule $${q} + \\dfrac{1}{${r}}$ sous forme d'une seule fraction.`,
      hint2: "Rappel : $\\dfrac{1}{\\frac{a}{b}} = \\dfrac{b}{a}$ (l'inverse d'une fraction s'obtient en échangeant numérateur et dénominateur).",
      solution: `**Étape 1** : $${q} + \\dfrac{1}{${r}} = \\dfrac{${q * r}}{${r}} + \\dfrac{1}{${r}} = \\dfrac{${iN}}{${r}}$.\n**Étape 2** : $\\dfrac{1}{\\frac{${iN}}{${r}}} = \\dfrac{${r}}{${iN}}$.\n**Étape 3** : $$F = ${p} + \\dfrac{${r}}{${iN}} = \\dfrac{${p * iN}}{${iN}} + \\dfrac{${r}}{${iN}} = ${this._h3a_fr(N, D)}$$\n**Conclusion** : $F = ${this._h3a_fr(N, D)}$.`,
      _v: { k: '3N1.nest4', p, q, r }
    };
  },
_h3a_N1_mid4(t) {
    let a, b, c, d;
    do { b = this.randInt(2, 9); d = this.randInt(2, 9); a = this.randInt(-9, 9, [0]); c = this.randInt(1, 12); }
    while (b === d || this.gcd(Math.abs(a), b) !== 1 || this.gcd(c, d) !== 1);
    const m = this._h3a_lcm(b, d);
    const S = a * m / b + c * m / d;
    const ft = (n, dd) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${dd}}`;
    return {
      title: 'Défi : milieu de deux nombres',
      statement: `Sur une droite graduée, on place les points $A$ et $B$ d'abscisses respectives $${ft(a, b)}$ et $${ft(c, d)}$.\n**Quelle est l'abscisse du milieu $M$ du segment $[AB]$ ?** (fraction irréductible)`,
      answer: this.fracAnswer(S, 2 * m),
      placeholder: 'Ex : 5/12',
      hint1: "L'abscisse du milieu est la moyenne des abscisses des deux extrémités.",
      hint2: "Rappel : la moyenne de deux nombres $u$ et $v$ est $\\dfrac{u + v}{2}$ ; diviser par 2 revient à multiplier par $\\dfrac{1}{2}$.",
      solution: `**Étape 1 — Somme** : $$${ft(a, b)} + ${ft(c, d)} = \\dfrac{${a * m / b}}{${m}} + \\dfrac{${c * m / d}}{${m}} = ${ft(S, m)}$$\n**Étape 2 — Moitié** : $$${ft(S, m)} \\times \\dfrac{1}{2} = ${ft(S, 2 * m)}${this.gcd(S, 2 * m) > 1 || S === 0 ? ` = ${this._h3a_fr(S, 2 * m)}` : ''}$$\n**Conclusion** : $M$ a pour abscisse $${this._h3a_fr(S, 2 * m)}$.`,
      _v: { k: '3N1.mid4', a, b, c, d }
    };
  },
_h3a_origN1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['add_same', 'sub_same', 'prod_frac', 'int_mult_frac']);
      if (subType === 'add_same') {
        const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20]);
        const a = this._h3a_coprime(1, 15, d);
        const b = this._h3a_coprime(1, 15, d);
        const sum = a + b;
        const [sN, sD] = this.simplifyFraction(sum, d);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 1,
          title: "Addition de fractions (même dénominateur)",
          statement: `Calculer sous forme irréductible :\n$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${d}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 4/3",
          hint1: `Le dénominateur commun est déjà ${d}. Additionne les numérateurs $${a} + ${b}$.`,
          solution: `$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${d}} = \\frac{${a} + ${b}}{${d}} = \\frac{${sum}}{${d}}` + (sum !== sN || d !== sD ? ` = ${this.formatFraction(sum, d)}$$` : `$$`)
        };
      } else if (subType === 'sub_same') {
        const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20]);
        const a = this._h3a_coprime(5, 25, d);
        const b = this._h3a_coprime(1, a - 1, d);
        const diff = a - b;
        const [sN, sD] = this.simplifyFraction(diff, d);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 1,
          title: "Soustraction de fractions (même dénominateur)",
          statement: `Calculer sous forme irréductible :\n$$S = \\frac{${a}}{${d}} - \\frac{${b}}{${d}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 2/5",
          hint1: `Le dénominateur commun est ${d}. Soustrais les numérateurs $${a} - ${b}$.`,
          solution: `$$S = \\frac{${a}}{${d}} - \\frac{${b}}{${d}} = \\frac{${a} - ${b}}{${d}} = \\frac{${diff}}{${d}}` + (diff !== sN || d !== sD ? ` = ${this.formatFraction(diff, d)}$$` : `$$`)
        };
      } else if (subType === 'prod_frac') {
        const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        const a = this._h3a_coprime(1, 9, b);
        const d = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        const c = this._h3a_coprime(1, 9, d);
        const [sN, sD] = this.simplifyFraction(a * c, b * d);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 1,
          title: "Multiplication de fractions simples",
          statement: `Calculer sous forme irréductible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 3/8",
          hint1: "Multiplie les numérateurs entre eux et les dénominateurs entre eux.",
          solution: `$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}} = \\frac{${a} \\times ${c}}{${b} \\times ${d}} = \\frac{${a * c}}{${b * d}}` + (a * c !== sN || b * d !== sD ? ` = ${this.formatFraction(a * c, b * d)}$$` : `$$`)
        };
      } else {
        const k = this.randInt(2, 12);
        const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 13]);
        const a = this._h3a_coprime(1, 9, b);
        const [sN, sD] = this.simplifyFraction(k * a, b);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 1,
          title: "Produit d'un entier par une fraction",
          statement: `Calculer sous forme d'une fraction irréductible :\n$$E = ${k} \\times \\frac{${a}}{${b}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 5/2",
          hint1: `Écris l'entier sous forme d'une fraction : $${k} = \\frac{${k}}{1}$. Multiplie ensuite les numérateurs.`,
          solution: `$$E = ${k} \\times \\frac{${a}}{${b}} = \\frac{${k} \\times ${a}}{${b}} = \\frac{${k * a}}{${b}}` + (k * a !== sN || b !== sD ? ` = ${this.formatFraction(k * a, b)}$$` : `$$`)
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['div_frac', 'add_mult_den', 'sub_mult_den', 'div_by_int']);
      if (subType === 'div_frac') {
        const b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11]);
        const a = this._h3a_coprime(2, 9, b);
        const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11]);
        const c = this._h3a_coprime(2, 9, d);
        const [sN, sD] = this.simplifyFraction(a * d, b * c);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 2,
          title: "Division de fractions (Multiplication par l'inverse)",
          statement: `Calculer sous forme irréductible :\n$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 6/5",
          hint1: `Diviser par une fraction revient à multiplier par son inverse : $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.`,
          solution: `$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${a * d}}{${b * c}}` + (a * d !== sN || b * c !== sD ? ` = ${this.formatFraction(a * d, b * c)}$$` : `$$`)
        };
      } else if (subType === 'add_mult_den') {
        const k = this.randChoice([2, 3, 4, 5, 6]);
        const d1 = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
        const d2 = d1 * k;
        const n1 = this._h3a_coprime(1, 9, d1);
        const n2 = this._h3a_coprime(1, 14, d2);
        const sum = (n1 * k) + n2;
        const [sN, sD] = this.simplifyFraction(sum, d2);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 2,
          title: "Addition avec dénominateurs multiples",
          statement: `Calculer sous forme irréductible :\n$$B = \\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 7/6",
          hint1: `Le dénominateur commun est ${d2} (car $${d2} = ${d1} \\times ${k}$).`,
          solution: `$$B = \\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1} \\times ${k}}{${d1} \\times ${k}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * k}}{${d2}} + \\frac{${n2}}{${d2}} = \\frac{${sum}}{${d2}}` + (sum !== sN || d2 !== sD ? ` = ${this.formatFraction(sum, d2)}$$` : `$$`)
        };
      } else if (subType === 'sub_mult_den') {
        const k = this.randChoice([2, 3, 4, 5, 6]);
        const d1 = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
        const d2 = d1 * k;
        const n1 = this._h3a_coprime(3, 12, d1);
        const n2 = this._h3a_coprime(1, n1 * k - 1, d2);
        const diff = (n1 * k) - n2;
        const [sN, sD] = this.simplifyFraction(diff, d2);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 2,
          title: "Soustraction avec dénominateurs multiples",
          statement: `Calculer sous forme irréductible :\n$$M = \\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 5/6",
          hint1: `Mets au même dénominateur ${d2} en multipliant la première fraction par ${k}.`,
          solution: `$$M = \\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = \\frac{${n1 * k}}{${d2}} - \\frac{${n2}}{${d2}} = \\frac{${diff}}{${d2}}` + (diff !== sN || d2 !== sD ? ` = ${this.formatFraction(diff, d2)}$$` : `$$`)
        };
      } else {
        const b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        const a = this._h3a_coprime(2, 9, b);
        const c = this.randInt(2, 8);
        const [sN, sD] = this.simplifyFraction(a, b * c);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: 'N1',
          tier: 2,
          title: "Division d'une fraction par un entier",
          statement: `Calculer sous forme irréductible :\n$$Q = \\frac{${a}}{${b}} \\div ${c}$$`,
          type: 'exact',
          answer: ansStr,
          placeholder: "Ex: 1/6",
          hint1: `Diviser par $${c}$ revient à multiplier par $\\frac{1}{${c}}$.`,
          solution: `$$Q = \\frac{${a}}{${b}} \\div ${c} = \\frac{${a}}{${b}} \\times \\frac{1}{${c}} = \\frac{${a}}{${b * c}}` + (a !== sN || b * c !== sD ? ` = ${this.formatFraction(a, b * c)}$$` : `$$`)
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['mult_prioritaire_sub', 'mult_prioritaire_add', 'parentheses_mult']);
      if (subType === 'mult_prioritaire_sub') {
        let a, b, c, d, e, num, den;
        do {
          a = this.randInt(2, 9);
          b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10]);
          c = this.randInt(1, 6);
          d = this.randInt(2, 7);
          e = this.randChoice([3, 4, 5, 6, 7, 8, 9]);
          num = a * e - c * d;
          den = b * e;
        } while (num <= 0 || this.gcd(a, b) !== 1 || this.gcd(c, b) !== 1 || this.gcd(d, e) !== 1 || this.gcd(c, e) !== 1 || this.gcd(d, b) !== 1);
        const [sN, sD] = this.simplifyFraction(num, den);
        const formatOpt = (n, d) => {
          const [sn, sd] = this.simplifyFraction(n, d);
          if (sd === 1) return `$${sn}$`;
          return `$\\frac{${sn}}{${sd}}$`;
        };
        const correctAns = formatOpt(sN, sD);
        const [badSubN, badSubD] = this.simplifyFraction((a - c) * d, b * e);
        const d1 = formatOpt(badSubN, badSubD);
        const d2 = formatOpt(a - c * d, b * e);
        const d3 = formatOpt(sD, sN);
        const options = [correctAns];
        const explanations = [
          "Parfait ! Tu as bien respecté la priorité de la multiplication avant la soustraction."
        ];
        const addOpt = (cand, exp) => {
          if (cand && !options.includes(cand)) {
            options.push(cand);
            explanations.push(exp);
          }
        };
        addOpt(d1, "Attention : la multiplication est prioritaire sur la soustraction. Tu ne peux pas soustraire en premier !");
        addOpt(d2, "Attention à la mise au même dénominateur pour la soustraction.");
        addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
        const backups = [
          [formatOpt(sN + 1, sD), "Attention à une erreur de calcul dans les numérateurs."],
          [formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
          [formatOpt(sN + 2, sD), "Attention aux calculs intermédiaires."]
        ];
        for (const [cand, exp] of backups) {
          if (options.length < 4) addOpt(cand, exp);
        }
        return {
          chapterId: 'N1',
          tier: 3,
          title: "Expression type Brevet avec priorités",
          statement: `Calculer l'expression suivante et donner le résultat sous forme d'une fraction irréductible :\n$$C = \\frac{${a}}{${b}} - \\frac{${c}}{${b}} \\times \\frac{${d}}{${e}}$$`,
          type: 'mcq',
          options,
          correctIndex: 0,
          explanations,
          hint1: `La multiplication $\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}}$ est prioritaire sur la soustraction.`,
          hint2: `1. Produit prioritaire : $\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}} = \\frac{${c * d}}{${b * e}}$.\n2. Mets ensuite $\\frac{${a}}{${b}}$ au même dénominateur (${b * e}) en multipliant par ${e}.`,
          solution: `1. **Multiplication prioritaire** :\n$$\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}} = \\frac{${c * d}}{${b * e}}$$\n2. **Mise au même dénominateur et soustraction** :\n$$C = \\frac{${a} \\times ${e}}{${b} \\times ${e}} - \\frac{${c * d}}{${b * e}} = \\frac{${a * e} - ${c * d}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
        };
      } else if (subType === 'mult_prioritaire_add') {
        let a, b, c, d, e, f, num, den;
        do {
          a = this.randInt(1, 7);
          b = this.randChoice([2, 3, 4, 5, 6, 7]);
          c = this.randInt(1, 5);
          d = this.randChoice([2, 3, 4, 5, 6, 7]);
          e = this.randInt(1, 5);
          f = this.randChoice([2, 3, 4, 5, 6]);
          num = a * (d * f) + (c * e) * b;
          den = b * d * f;
        } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1 || this.gcd(e, f) !== 1 || this.gcd(c, f) !== 1 || this.gcd(e, d) !== 1 || b === (d * f));
        const [sN, sD] = this.simplifyFraction(num, den);
        const formatOpt = (n, d) => {
          const [sn, sd] = this.simplifyFraction(n, d);
          if (sd === 1) return `$${sn}$`;
          return `$\\frac{${sn}}{${sd}}$`;
        };
        const correctAns = formatOpt(sN, sD);
        const [badAddN, badAddD] = this.simplifyFraction((a * d + c * b) * e, b * d * f);
        const d1 = formatOpt(badAddN, badAddD);
        const d2 = formatOpt(a + c * e, b + d * f);
        const d3 = formatOpt(sD, sN);
        const options = [correctAns];
        const explanations = [
          "Bravo ! La multiplication a bien été effectuée en premier."
        ];
        const addOpt = (cand, exp) => {
          if (cand && !options.includes(cand)) {
            options.push(cand);
            explanations.push(exp);
          }
        };
        addOpt(d1, "Attention : la multiplication est prioritaire sur l'addition. Tu ne peux pas additionner en premier !");
        addOpt(d2, "Attention : on ne peut pas additionner les dénominateurs entre eux.");
        addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
        const backups = [
          [formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul."],
          [formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
          [formatOpt(sN + 2, sD), "Attention aux calculs intermédiaires."]
        ];
        for (const [cand, exp] of backups) {
          if (options.length < 4) addOpt(cand, exp);
        }
        return {
          chapterId: 'N1',
          tier: 3,
          title: "Priorité de la multiplication sur l'addition",
          statement: `Calculer sous forme irréductible :\n$$H = \\frac{${a}}{${b}} + \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
          type: 'mcq',
          options,
          correctIndex: 0,
          explanations,
          hint1: `Multiplie d'abord $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$.`,
          hint2: `1. Produit : $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$.\n2. Somme : mets $\\frac{${a}}{${b}}$ et $\\frac{${c * e}}{${d * f}}$ au même dénominateur (${den}).`,
          solution: `1. **Multiplication prioritaire** :\n$$\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$$\n2. **Addition avec dénominateur commun** :\n$$H = \\frac{${a} \\times ${d * f}}{${b} \\times ${d * f}} + \\frac{${c * e} \\times ${b}}{${d * f} \\times ${b}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
        };
      } else {
        let a, b, c, sumNum, sumDen, e, f, num, den;
        do {
          a = this.randInt(1, 6);
          b = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
          c = this.randInt(1, 6);
          sumNum = a + c;
          sumDen = b;
          e = this.randInt(2, 7);
          f = this.randChoice([3, 4, 5, 6, 7, 8, 9]);
          num = sumNum * e;
          den = sumDen * f;
        } while (this.gcd(a, b) !== 1 || this.gcd(c, b) !== 1 || this.gcd(e, f) !== 1 || this.gcd(sumNum, sumDen) === sumNum || sumNum % sumDen === 0);
        const [pN, pD] = this.simplifyFraction(sumNum, sumDen);
        const sumTex = pN !== sumNum ? ` = \\frac{${pN}}{${pD}}` : '';
        const [sN, sD] = this.simplifyFraction(num, den);
        const formatOpt = (n, d) => {
          const [sn, sd] = this.simplifyFraction(n, d);
          if (sd === 1) return `$${sn}$`;
          return `$\\frac{${sn}}{${sd}}$`;
        };
        const correctAns = formatOpt(sN, sD);
        const [badPriorN, badPriorD] = this.simplifyFraction(a * f + c * e, b * f);
        const d1 = formatOpt(badPriorN, badPriorD);
        const [badDenN, badDenD] = this.simplifyFraction(sumNum * e, 2 * b * f);
        const d2 = formatOpt(badDenN, badDenD);
        const d3 = formatOpt(sD, sN);
        const options = [correctAns];
        const explanations = [
          "Bravo ! Les parenthèses sont prioritaires sur la multiplication."
        ];
        const addOpt = (cand, exp) => {
          if (cand && !options.includes(cand)) {
            options.push(cand);
            explanations.push(exp);
          }
        };
        addOpt(d1, "Attention : les calculs entre parenthèses sont toujours prioritaires sur la multiplication !");
        addOpt(d2, "Attention : quand on additionne des fractions de même dénominateur, on ne touche pas au dénominateur !");
        addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
        const backups = [
          [formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul."],
          [formatOpt(sN, sD + 1), "Attention au dénominateur."],
          [formatOpt(sN + 2, sD), "Attention aux calculs."]
        ];
        for (const [cand, exp] of backups) {
          if (options.length < 4) addOpt(cand, exp);
        }
        return {
          chapterId: 'N1',
          tier: 3,
          title: "Calcul avec parenthèses prioritaires",
          statement: `Calculer et donner sous forme irréductible :\n$$K = \\left(\\frac{${a}}{${b}} + \\frac{${c}}{${b}}\\right) \\times \\frac{${e}}{${f}}$$`,
          type: 'mcq',
          options,
          correctIndex: 0,
          explanations,
          hint1: `Calcule d'abord entre parenthèses, en simplifiant si possible : $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}${sumTex}$.`,
          hint2: `1. Parenthèses prioritaires : $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}$.\n2. Multiplication : $\\frac{${sumNum}}{${sumDen}} \\times \\frac{${e}}{${f}} = \\frac{${num}}{${den}}$.`,
          solution: `1. **Calcul prioritaire entre parenthèses** :\n$$\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}${sumTex}$$\n2. **Multiplication et simplification** :\n$$K = \\frac{${pN}}{${pD}} \\times \\frac{${e}}{${f}} = \\frac{${pN * e}}{${pD * f}}${this.gcd(pN * e, pD * f) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
        };
      }
    } else {
      let a, b, c, d, numN, numD;
      do {
        b = this.randChoice([2, 3, 4, 5, 6, 7]);
        d = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
        a = this.randInt(1, b + 3);
        c = this.randInt(1, d + 3);
        numN = a * d - c * b;
        numD = b * d;
      } while (
        b === d ||
        this.gcd(a, b) !== 1 ||
        this.gcd(c, d) !== 1 ||
        a === b ||
        c === d ||
        numN <= 0
      );
      let e, f, g, h, denN, denD;
      do {
        f = this.randChoice([2, 3, 4, 5, 6, 7]);
        h = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
        e = this.randInt(1, f + 3);
        g = this.randInt(1, h + 3);
        denN = e * h + g * f;
        denD = f * h;
      } while (
        f === h ||
        this.gcd(e, f) !== 1 ||
        this.gcd(g, h) !== 1 ||
        e === f ||
        g === h ||
        denN <= 0
      );
      const [sNumN, sNumD] = this.simplifyFraction(numN, numD);
      const [sDenN, sDenD] = this.simplifyFraction(denN, denD);
      const [sN, sD] = this.simplifyFraction(sNumN * sDenD, sNumD * sDenN);
      const formatOpt = (n, d) => {
        const [sn, sd] = this.simplifyFraction(n, d);
        if (sd === 1) return `$${sn}$`;
        return `$\\frac{${sn}}{${sd}}$`;
      };
      const correctAns = formatOpt(sN, sD);
      const d1 = formatOpt(sNumN * sDenN, sNumD * sDenD);
      const d2 = formatOpt(sD, sN);
      const d3 = formatOpt(numN, denN);
      const options = [correctAns];
      const explanations = [
        "Excellent ! Tu as calculé séparément le numérateur et le dénominateur avant de multiplier par l'inverse."
      ];
      const addOpt = (cand, exp) => {
        if (cand && !options.includes(cand)) {
          options.push(cand);
          explanations.push(exp);
        }
      };
      addOpt(d1, "Attention : diviser par une fraction revient à multiplier par son inverse. Ne multiplie pas directement sans inverser !");
      addOpt(d2, "Attention : tu as inversé le résultat final (confusion entre numérateur et dénominateur).");
      addOpt(d3, "Attention : n'oublie pas de mettre au même dénominateur le numérateur et le dénominateur.");
      const backups = [
        [formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul dans les numérateurs."],
        [formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
        [formatOpt(sNumN + sDenN, sNumD + sDenD), "Attention, on ne peut pas additionner le haut et le bas en ligne."],
        [formatOpt(sN + 2, sD), "Attention aux étapes de calcul."]
      ];
      for (const [cand, exp] of backups) {
        if (options.length < 4) {
          addOpt(cand, exp);
        }
      }
      const numStr = (numN !== sNumN || numD !== sNumD) ? ` = \\frac{${sNumN}}{${sNumD}}` : '';
      const denStr = (denN !== sDenN || denD !== sDenD) ? ` = \\frac{${sDenN}}{${sDenD}}` : '';
      return {
        chapterId: 'N1',
        tier: 4,
        title: "Défi Seconde : Fraction à étages complexe",
        statement: `Calculer et donner le résultat sous forme d'une fraction irréductible :\n$$G = \\frac{\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}}{\\dfrac{${e}}{${f}} + \\dfrac{${g}}{${h}}}$$`,
        type: 'mcq',
        options,
        correctIndex: 0,
        explanations,
        hint1: "Calcule séparément l'expression du haut (numérateur) et l'expression du bas (dénominateur) en les mettant chacune au même dénominateur.",
        hint2: `1. Haut : $\\frac{${a}}{${b}} - \\frac{${c}}{${d}} = \\frac{${a}\\times${d} - ${c}\\times${b}}{${numD}} = \\frac{${numN}}{${numD}}${numStr}$.\n2. Bas : $\\frac{${e}}{${f}} + \\frac{${g}}{${h}} = \\frac{${e}\\times${h} + ${g}\\times${f}}{${denD}} = \\frac{${denN}}{${denD}}${denStr}$.\n3. On multiplie ensuite le haut par l'inverse du bas.`,
        solution: `1. **Calcul du numérateur (en haut)** :\n$$\\frac{${a}}{${b}} - \\frac{${c}}{${d}} = \\frac{${a} \\times ${d}}{${b} \\times ${d}} - \\frac{${c} \\times ${b}}{${d} \\times ${b}} = \\frac{${numN}}{${numD}}${numStr}$$\n2. **Calcul du dénominateur (en bas)** :\n$$\\frac{${e}}{${f}} + \\frac{${g}}{${h}} = \\frac{${e} \\times ${h}}{${f} \\times ${h}} + \\frac{${g} \\times ${f}}{${h} \\times ${f}} = \\frac{${denN}}{${denD}}${denStr}$$\n3. **Division par multiplication par l'inverse** :\n$$G = \\frac{${sNumN}}{${sNumD}} \\div \\frac{${sDenN}}{${sDenD}} = \\frac{${sNumN}}{${sNumD}} \\times \\frac{${sDenD}}{${sDenN}} = \\frac{${sNumN * sDenD}}{${sNumD * sDenN}} = ${this.formatFraction(sN, sD)}$$`
      };
    }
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N1() {
      const [a, b] = pick([[1, 2], [2, 3], [3, 4], [1, 4], [2, 5]]), d = pick([3, 5, 7].filter((k) => k !== b)), c = rnd(1, 5, [d]);
      const [n, m] = [a * b * d + a * c, b * b * d];
      return {
        type: 'calcul', sujet: 'fractions et priorités', intro: calculDe(), fausse: 2,
        lignes: [`$${fr(a, b)} + ${fr(a, b)} \\times ${fr(c, d)}$`, `$= ${fr(2 * a, b)} \\times ${fr(c, d)}$`, `$= ${fr(2 * a * c, b * d)}$`],
        pourquoi: 'La multiplication est prioritaire, avec des fractions comme avec des entiers.',
        correction: `$${fr(a, b)} + ${fr(a * c, b * d)} = ${fr(a * d, b * d)} + ${fr(a * c, b * d)} = ${fr(a * d + a * c, b * d)}$${G.gcd(a * d + a * c, b * d) > 1 ? ` $= ${G.formatFraction(n, m)}$` : ''}.`.replace(/(\$= )(\d+\$)/, '$1$2'),
        demande: 'Quel est le résultat juste ?\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*', reponse: qa(a * d + a * c, b * d),
        indice: 'Quelle opération doit être faite en premier ?', indice2: 'Calcule le produit, puis réduis au même dénominateur.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N1"] = "16bca6";
