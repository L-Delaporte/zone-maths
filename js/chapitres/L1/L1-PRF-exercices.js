// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L23_mcq(ch, tier, title, skill, st, ans, distr, h1, h2, sol, exact, instr) {
    const q = this.makeMcq(ch, tier, title, skill, st, ans, distr, h1, h2, sol);
    if (exact !== undefined && exact !== null) q.exactAnswer = exact;
    if (instr) q.exactInstruction = instr;
    return q;
  },
generateL1_PRF(tier) {
    if (Math.random() < 0.3) return null;
    const fams = {
      1: [this._L1PRF_contraposee, this._L1PRF_negation, this._L1PRF_hypTVI, ...Array(5).fill(this._L1PRF_contreEx), ...Array(5).fill(this._L1PRF_restesPuiss)],
      2: [this._L1PRF_recDiv, this._L1PRF_recSomme, this._L1PRF_irrat, this._L1PRF_hypRolle, ...Array(5).fill(this._L1PRF_rangInit), ...Array(4).fill(this._L1PRF_tiroirs)],
      3: [this._L1PRF_sophDiv, this._L1PRF_sophRacine, this._L1PRF_sophLimite, this._L1PRF_recSansInit, this._L1PRF_parite, this._L1PRF_parite, this._L1PRF_parite, this._L1PRF_analyseAffine, this._L1PRF_analyseAffine],
      4: [this._L1PRF_epsilon, this._L1PRF_gauss, this._L1PRF_bornes, this._L1PRF_log, this._L1PRF_epsRang, this._L1PRF_epsRang, this._L1PRF_epsRang, this._L1PRF_cauchySchwarz, this._L1PRF_cauchySchwarz]
    }[tier] || [this._L1PRF_contraposee];
    return this.randChoice(fams).call(this);
  },
_L1PRF_restesPuiss() {
    const k = this.randInt(3, 12), e = this.randChoice([2, 3]);
    const res = [];
    for (let r = 0; r < k; r++) res.push((r ** e) % k);
    const set = [...new Set(res)].sort((x, y) => x - y);
    const wr = [...new Set([k, set.length + 1, set.length - 1, set.length + 2, Math.ceil(k / 2)])].filter((x) => x !== set.length && x >= 1).slice(0, 3);
    return this._L23_mcq('L1-PRF', 1, 'Disjonction de cas : restes d\'une puissance', 'Raisonner par disjonction de cas',
      `Lorsque $n$ parcourt $\\mathbb{Z}$, on considère le reste de la division euclidienne de $n^${e}$ par $${k}$.\n**Combien de valeurs distinctes ce reste peut-il prendre ?**`,
      `$${set.length}$`, wr.map((x) => `$${x}$`),
      `Fais une disjonction de cas selon le reste $r \\in \\{0, 1, \\dots, ${k - 1}\\}$ de $n$ modulo $${k}$ : $n^${e}$ a le même reste que $r^${e}$.`,
      `Pour $r = 0$, $1$ et $2$, les restes de $r^${e}$ modulo $${k}$ sont $${res[0]}$, $${res[1]}$ et $${res[2]}$ ; continue jusqu'à $r = ${k - 1}$.`,
      `Pour $r = 0, 1, \\dots, ${k - 1}$, les restes de $r^${e}$ modulo $${k}$ sont successivement $${res.join(', ')}$. L'ensemble des restes possibles est donc $\\{${set.join(', ')}\\}$, qui compte $${set.length}$ éléments.`,
      String(set.length), 'Saisir un nombre entier.');
  },
_L1PRF_tiroirs() {
    const k = this.randInt(3, 12), m = this.randInt(2, 4), N = k * (m - 1) + 1;
    const wr = [...new Set([N - 1, k * m, k * m + 1, k + m])].filter((x) => x !== N).slice(0, 3);
    return this._L23_mcq('L1-PRF', 2, 'Principe des tiroirs', 'Appliquer le principe des tiroirs',
      `**Quel est le plus petit entier $N$ tel que, parmi $N$ entiers quelconques, on soit toujours certain d'en trouver au moins $${m}$ ayant le même reste dans la division euclidienne par $${k}$ ?**`,
      `$N = ${N}$`, wr.map((x) => `$N = ${x}$`),
      'Applique le principe des tiroirs : si l\'on range strictement plus de $p(m - 1)$ objets dans $p$ tiroirs, l\'un des tiroirs en contient au moins $m$.',
      `Les tiroirs sont les $${k}$ restes possibles. Cherche d'abord combien d'entiers tu peux choisir sans en avoir $${m}$ dans un même tiroir.`,
      `En prenant $${m - 1}$ entier${m > 2 ? 's' : ''} de chaque reste, on choisit $${k} \\times ${m - 1} = ${N - 1}$ entiers sans en avoir $${m}$ de même reste : $N = ${N - 1}$ ne suffit pas. Avec $${N}$ entiers répartis dans $${k}$ tiroirs, l'un d'eux en contient au moins $${m}$. Donc $N = ${N}$.`,
      String(N), 'Saisir un nombre entier.');
  },
_L1PRF_analyseAffine() {
    const t = this.randChoice([1, 2, 3, -2, -3]), s = this.randInt(1, 3), p = this.randNonZero(-4, 4), q = this.randInt(-5, 5);
    const A = (1 + t) * p, B = p * s + (1 + t) * q;
    const tf = `${t < 0 ? '-' : '+'} ${Math.abs(t) === 1 ? '' : Math.abs(t)}f(x)`;
    const cp = (x, y) => `$(${x} ; ${y})$`;
    const wr = [...new Set([cp(-p, q), cp(p, q + 1), cp(p, -q), cp(q, p), cp(p, q - 1)])].filter((s) => s !== cp(p, q)).slice(0, 3);
    return this._L23_mcq('L1-PRF', 3, 'Analyse-synthèse : équation fonctionnelle affine', 'Raisonner par analyse-synthèse',
      `On cherche les fonctions affines $f : x \\mapsto px + q$ telles que, pour tout réel $x$, $f(x + ${s}) ${tf} = ${this.poly([[A, 'x'], [B, '']])}$. On montre par analyse-synthèse qu'il en existe exactement une.\n**Déterminer $(p ; q)$.**`,
      cp(p, q), wr,
      'Analyse : suppose $f(x) = px + q$, remplace dans l\'équation et identifie les coefficients des deux polynômes. Synthèse : vérifie que la fonction obtenue convient.',
      `En remplaçant, le membre de gauche vaut $${this.coefStr(1 + t, 'p')}\\,x + ${this.poly([[s, 'p'], [1 + t, 'q']])}$ ; identifie-le à $${this.poly([[A, 'x'], [B, '']])}$.`,
      `Analyse : $${this.coefStr(1 + t, 'p')} = ${A}$ donne $p = ${p}$, puis $${this.poly([[s, 'p'], [1 + t, 'q']])} = ${B}$ donne $q = ${q}$. Synthèse : $f(x) = ${this.poly([[p, 'x'], [q, '']])}$ vérifie bien l'équation. Donc $(p ; q) = (${p} ; ${q})$.`,
      `(${p};${q})`, 'Saisir le couple (p;q), par exemple (2;-1).');
  },
_L1PRF_cauchySchwarz() {
    const [a0, b0, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
    const a = this.randChoice([1, -1]) * a0, b = this.randChoice([1, -1]) * b0, r = this.randInt(1, 4);
    const cf = (x, y) => `$\\left(${this.frac(x, c)} ; ${this.frac(y, c)}\\right)$`;
    const wr = [cf(-r * a, -r * b), cf(r * b, r * a), cf(r * a, -r * b)];
    return this._L23_mcq('L1-PRF', 4, 'Inégalité de Cauchy-Schwarz : cas d\'égalité', 'Exploiter le cas d\'égalité de Cauchy-Schwarz',
      `Pour $(x, y)$ réels tels que $x^2 + y^2 = ${r * r}$, l'inégalité de Cauchy-Schwarz montre que $${this.poly([[a, 'x'], [b, 'y']])} \\leq ${r * c}$.\n**Déterminer l'unique couple $(x ; y)$ pour lequel l'égalité est atteinte.**`,
      cf(r * a, r * b), wr,
      'Dans l\'inégalité $|ax + by| \\leq \\sqrt{a^2 + b^2}\\,\\sqrt{x^2 + y^2}$, il y a égalité avec $ax + by \\geq 0$ si et seulement si $(x, y) = \\lambda (a, b)$ avec $\\lambda \\geq 0$.',
      `Cherche $(x, y) = \\lambda (${a}, ${b})$ avec $\\lambda > 0$ ; la contrainte donne $\\lambda^2 \\times ${c * c} = ${r * r}$.`,
      `$\\sqrt{${a * a} + ${b * b}} = ${c}$ et $\\sqrt{x^2 + y^2} = ${r}$. L'égalité impose $(x, y) = \\lambda (${a}, ${b})$ avec $\\lambda = ${this.frac(r, c)}$, soit $(x ; y) = (${this.frac(r * a, c)} ; ${this.frac(r * b, c)})$.`,
      `(${this._L1in([r * a, c])};${this._L1in([r * b, c])})`, 'Saisir le couple (x;y) en fractions irréductibles, par exemple (3/5;-4/5).');
  },
_L1PRF_contraposee() {
    const p = this.randChoice([2, 3, 5, 7, 11]), k = this.randInt(2, 3), a = this.randInt(2, 9), c = this.randInt(-5, 5);
    const [cadre, A, nonA, B, nonB] = this.randChoice([
      ['Soit $n$ un entier.', `$n^${k}$ n'est pas divisible par $${p}$`, `$n^${k}$ est divisible par $${p}$`, `$n$ n'est pas divisible par $${p}$`, `$n$ est divisible par $${p}$`],
      ['Soit $x$ un réel.', `$x^2 \\neq ${a * a}$`, `$x^2 = ${a * a}$`, `$x \\neq ${a}$`, `$x = ${a}$`],
      ['Soit $x$ un réel.', `$x > ${a}$`, `$x \\leq ${a}$`, `$x^3 > ${a ** 3}$`, `$x^3 \\leq ${a ** 3}$`],
      ['Soit $f$ une fonction définie sur $\\mathbb{R}$.', `$f$ n'est pas continue en $${c}$`, `$f$ est continue en $${c}$`, `$f$ n'est pas dérivable en $${c}$`, `$f$ est dérivable en $${c}$`]
    ]);
    return this._L23_mcq('L1-PRF', 1, 'Contraposée d\'une implication',
      'Former la contraposée d\'une implication',
      `${cadre} On considère l'implication : si ${A}, alors ${B}.\n**Quelle est sa contraposée ?**`,
      `Si ${nonB}, alors ${nonA}.`,
      [`Si ${B}, alors ${A}.`, `Si ${nonA}, alors ${nonB}.`, `${A} et ${nonB}.`],
      'La contraposée de « P implique Q » échange les deux propositions et les remplace par leurs négations.',
      'Attention à ne pas la confondre avec la réciproque, « Q implique P », qui n\'est pas équivalente à l\'implication de départ.',
      `La contraposée de « P implique Q » est « non Q implique non P » ; elle est équivalente à l'implication de départ. Ici, P est « ${A} » et Q est « ${B} », d'où : si ${nonB}, alors ${nonA}. L'énoncé « si ${B}, alors ${A} » est la réciproque, et « ${A} et ${nonB} » est la négation de l'implication.`);
  },
_L1PRF_negation() {
    const a = this.randInt(1, 9), c = this.randInt(-9, 9), f = this.randChoice(['f', 'g', 'h']);
    const I = this.randChoice([`[${a} ; +\\infty[`, `]0 ; ${a}]`, '\\mathbb{R}', `]-\\infty ; ${a}[`]);
    const [op, neg, piege] = this.randChoice([['>', '\\leq', '<'], ['\\geq', '<', '\\leq'], ['<', '\\geq', '>'], ['\\leq', '>', '\\geq']]);
    const expr = `${f}(x)`;
    const double = Math.random() < 0.5;
    const P = double ? `\\forall x \\in ${I}, \\ \\exists n \\in \\mathbb{N}, \\ ${expr} < n` : `\\forall x \\in ${I}, \\ ${expr} ${op} ${c}`;
    const ans = double ? `$\\exists x \\in ${I}, \\ \\forall n \\in \\mathbb{N}, \\ ${expr} \\geq n$` : `$\\exists x \\in ${I}, \\ ${expr} ${neg} ${c}$`;
    const distr = double
      ? [`$\\exists x \\in ${I}, \\ \\forall n \\in \\mathbb{N}, \\ ${expr} < n$`, `$\\forall x \\in ${I}, \\ \\exists n \\in \\mathbb{N}, \\ ${expr} \\geq n$`, `$\\exists x \\in ${I}, \\ \\exists n \\in \\mathbb{N}, \\ ${expr} \\geq n$`]
      : [`$\\exists x \\in ${I}, \\ ${expr} ${piege} ${c}$`, `$\\forall x \\in ${I}, \\ ${expr} ${neg} ${c}$`, `$\\exists x \\notin ${I}, \\ ${expr} ${neg} ${c}$`];
    return this._L23_mcq('L1-PRF', 1, 'Négation d\'un énoncé quantifié',
      'Écrire la négation d\'un énoncé avec quantificateurs',
      `Soit $${f}$ une fonction définie sur $\\mathbb{R}$. **Quelle est la négation de l'énoncé suivant ?**\n$$${P}$$`,
      ans, distr,
      'On échange $\\forall$ et $\\exists$ sans changer l\'ensemble auquel appartient la variable.',
      'La négation d\'une inégalité stricte est une inégalité large de sens contraire, et inversement.',
      `Nier un énoncé revient à remplacer chaque $\\forall$ par $\\exists$, chaque $\\exists$ par $\\forall$, et à nier la propriété finale. Les ensembles ne changent pas. On obtient ${ans}.`);
  },
_L1PRF_hypTVI() {
    const a = this.randInt(-6, 0), c = a + this.randInt(1, 3), b = c + this.randInt(1, 3), m = this.randInt(1, 5), p = this.randInt(1, 5);
    const J = `[${a} ; ${b}]`;
    return this._L23_mcq('L1-PRF', 1, 'Théorème des valeurs intermédiaires : hypothèse manquante',
      'Identifier l\'hypothèse d\'un théorème qui n\'est pas vérifiée',
      `Soit $f$ la fonction définie sur $${J}$ par $f(x) = -${m}$ si $x < ${c}$ et $f(x) = ${p}$ si $x \\geq ${c}$. On a $f(${a}) < 0 < f(${b})$, et pourtant $f$ ne s'annule pas sur $${J}$.\n**Quelle hypothèse du théorème des valeurs intermédiaires n'est pas vérifiée ?**`,
      `La continuité de $f$ sur $${J}$.`,
      [`Le fait que $0$ soit compris entre $f(${a})$ et $f(${b})$.`, `Le fait que $${J}$ soit un intervalle.`, `La dérivabilité de $f$ sur $${J}$.`],
      `Regarde ce qui se passe en $x = ${c}$.`,
      'Le théorème des valeurs intermédiaires demande une fonction continue sur un intervalle ; il ne demande pas la dérivabilité.',
      `$f$ saute de $-${m}$ à $${p}$ en $x = ${c}$ : elle n'est pas continue en ce point, donc pas continue sur $${J}$. Les autres conditions sont réunies ($0$ est bien compris entre les valeurs aux bornes, et $${J}$ est un intervalle). La dérivabilité ne fait pas partie des hypothèses du théorème.`);
  },
_L1PRF_recDiv() {
    const a = this.randInt(3, 20), d = a - 1;
    return this._L23_mcq('L1-PRF', 2, 'Récurrence : l\'égalité clé de l\'hérédité',
      'Trouver l\'étape manquante d\'une récurrence',
      `On démontre par récurrence que, pour tout entier $n \\geq 0$, $${a}^n - 1$ est divisible par $${d}$. Pour l'hérédité, on suppose que $${a}^n - 1$ est divisible par $${d}$.\n**Quelle égalité permet de conclure au rang $n + 1$ ?**`,
      `$${a}^{n+1} - 1 = ${a}(${a}^n - 1) + ${d}$`,
      [`$${a}^{n+1} - 1 = ${a}(${a}^n - 1) + 1$`, `$${a}^{n+1} - 1 = (${a}^n - 1) + ${d}$`, `$${a}^{n+1} - 1 = ${a}(${a}^n - 1)$`, `$${a}^{n+1} - 1 = ${a}(${a}^n - 1) - ${d}$`],
      `Fais apparaître $${a}^n - 1$ dans $${a}^{n+1} - 1$ en factorisant par $${a}$.`,
      `Développe chaque proposition : une seule redonne exactement $${a}^{n+1} - 1$.`,
      `$${a}(${a}^n - 1) + ${d} = ${a}^{n+1} - ${a} + ${d} = ${a}^{n+1} - 1$. Par hypothèse de récurrence, $${d}$ divise $${a}^n - 1$, donc il divise $${a}(${a}^n - 1)$ ; il se divise lui-même : il divise la somme, c'est-à-dire $${a}^{n+1} - 1$.`);
  },
_L1PRF_recSomme() {
    if (Math.random() < 0.5) {
      const a = this.randChoice([3, 5, 7, 9, 11, 13]);
      const Fn = `\\frac{${a} n(n+1)}{2}`;
      return this._L23_mcq('L1-PRF', 2, 'Récurrence : hérédité d\'une somme',
        'Rédiger l\'hérédité d\'une récurrence sur une somme',
        `Soit $S_n = \\sum_{k=1}^{n} ${a}k$. On démontre par récurrence que $S_n = ${Fn}$ pour tout entier $n \\geq 1$. On suppose la formule vraie au rang $n$.\n**Quel calcul de $S_{n+1}$ est correct ?**`,
        `$S_{n+1} = ${Fn} + ${a}(n+1) = \\frac{${a} (n+1)(n+2)}{2}$`,
        [`$S_{n+1} = ${Fn} + ${a}n = \\frac{${a} (n+1)(n+2)}{2}$`, `$S_{n+1} = ${Fn} + ${a}(n+1) = \\frac{${a} (n+1)(n+3)}{2}$`, `$S_{n+1} = ${Fn} + (n+1) = \\frac{${a} (n+1)(n+2)}{2}$`],
        '$S_{n+1}$ s\'obtient en ajoutant à $S_n$ le terme de rang $n + 1$.',
        `Le terme ajouté est $${a}(n+1)$ ; factorise ensuite par $${a}(n+1)$.`,
        `$S_{n+1} = S_n + ${a}(n+1) = ${Fn} + ${a}(n+1) = ${a}(n+1)\\left(\\frac{n}{2} + 1\\right) = \\frac{${a} (n+1)(n+2)}{2}$ : c'est la formule au rang $n + 1$.`);
    }
    const q = this.randInt(3, 9), d = q - 1;
    const Fn = `\\frac{${q}^{n+1} - 1}{${d}}`;
    return this._L23_mcq('L1-PRF', 2, 'Récurrence : hérédité d\'une somme géométrique',
      'Rédiger l\'hérédité d\'une récurrence sur une somme',
      `Soit $S_n = \\sum_{k=0}^{n} ${q}^k$. On démontre par récurrence que $S_n = ${Fn}$ pour tout entier $n \\geq 0$. On suppose la formule vraie au rang $n$.\n**Quel calcul de $S_{n+1}$ est correct ?**`,
      `$S_{n+1} = ${Fn} + ${q}^{n+1} = \\frac{${q}^{n+2} - 1}{${d}}$`,
      [`$S_{n+1} = ${Fn} + ${q}^{n} = \\frac{${q}^{n+2} - 1}{${d}}$`, `$S_{n+1} = ${Fn} + ${q}^{n+1} = \\frac{${q}^{n+1} - 1}{${d}}$`, `$S_{n+1} = ${Fn} + ${q}^{n+2} = \\frac{${q}^{n+2} - 1}{${d}}$`],
      '$S_{n+1}$ s\'obtient en ajoutant à $S_n$ le terme d\'indice $n + 1$.',
      `Le terme ajouté est $${q}^{n+1}$ ; réduis ensuite au même dénominateur $${d}$.`,
      `$S_{n+1} = S_n + ${q}^{n+1} = \\frac{${q}^{n+1} - 1 + ${d} \\times ${q}^{n+1}}{${d}} = \\frac{${q} \\times ${q}^{n+1} - 1}{${d}} = \\frac{${q}^{n+2} - 1}{${d}}$ : c'est la formule au rang $n + 1$.`);
  },
_L1PRF_irrat() {
    const p = this.randChoice([2, 3, 5, 7, 11, 13]);
    const debut = `On démontre par l'absurde que $\\sqrt{${p}}$ est irrationnel. On suppose $\\sqrt{${p}} = \\frac{a}{b}$, avec $a$ et $b$ entiers strictement positifs et $\\frac{a}{b}$ irréductible. On a donc $a^2 = ${p} b^2$.`;
    if (Math.random() < 0.5) {
      return this._L23_mcq('L1-PRF', 2, 'Raisonnement par l\'absurde : l\'étape manquante',
        'Justifier une étape d\'un raisonnement par l\'absurde',
        `${debut}\n**Quelle est l'étape suivante, correctement justifiée ?**`,
        `$${p}$ divise $a^2$ et, comme $${p}$ est premier, $${p}$ divise $a$.`,
        [`$a = ${p} b$, en prenant la racine carrée des deux membres.`, `$b$ divise $${p}$, car $${p}$ est premier.`, `$a = b$, car $\\frac{a}{b}$ est irréductible.`, `$${p}$ divise $b^2$, car $a^2$ est un multiple de $b^2$.`],
        `L'égalité montre que $a^2$ est un multiple de $${p}$.`,
        'Le lemme d\'Euclide : si un nombre premier divise un produit, il divise l\'un des facteurs.',
        `De $a^2 = ${p} b^2$, on déduit que $${p}$ divise $a^2 = a \\times a$. Comme $${p}$ est premier, le lemme d'Euclide donne que $${p}$ divise $a$. La racine carrée donnerait $a = \\sqrt{${p}} \\, b$, et non $a = ${p} b$.`);
    }
    return this._L23_mcq('L1-PRF', 2, 'Raisonnement par l\'absurde : la contradiction',
      'Identifier la contradiction qui conclut un raisonnement par l\'absurde',
      `${debut} On montre ensuite que $a = ${p} c$ avec $c$ entier, d'où $b^2 = ${p} c^2$, puis que $${p}$ divise $b$.\n**Quelle contradiction conclut la preuve ?**`,
      `$${p}$ divise à la fois $a$ et $b$, alors que $\\frac{a}{b}$ est irréductible.`,
      [`$${p}$ n'est pas premier.`, `$a$ et $b$ sont égaux, alors que $\\sqrt{${p}} \\neq 1$.`, `$b^2$ est négatif, alors qu'un carré est positif.`],
      'Regarde l\'hypothèse faite sur la fraction au début de la preuve.',
      'Une fraction irréductible n\'a pas de diviseur premier commun à son numérateur et à son dénominateur.',
      `L'hypothèse de départ est que $\\frac{a}{b}$ est irréductible. Or $${p}$ divise $a$ et $b$ : c'est impossible. Donc $\\sqrt{${p}}$ est irrationnel.`);
  },
_L1PRF_hypRolle() {
    const c = this.randInt(-5, 5), r = this.randInt(1, 9), a = c - r, b = c + r;
    const expr = this.poly([[1, 'x'], [-c, '']]);
    return this._L23_mcq('L1-PRF', 2, 'Théorème de Rolle : hypothèse manquante',
      'Identifier l\'hypothèse d\'un théorème qui n\'est pas vérifiée',
      `Soit $f(x) = |${expr}|$ sur $[${a} ; ${b}]$. On a $f(${a}) = f(${b}) = ${r}$, et pourtant $f'$ ne s'annule en aucun point où elle est définie.\n**Quelle hypothèse du théorème de Rolle n'est pas vérifiée ?**`,
      `La dérivabilité de $f$ sur $]${a} ; ${b}[$.`,
      [`La continuité de $f$ sur $[${a} ; ${b}]$.`, `L'égalité $f(${a}) = f(${b})$.`, `Le fait que $${a} < ${b}$.`],
      `Regarde le point où $${expr}$ s'annule.`,
      'Le théorème de Rolle demande : continuité sur le segment, dérivabilité sur l\'intervalle ouvert, égalité des valeurs aux bornes.',
      `$f$ est continue sur $[${a} ; ${b}]$ et $f(${a}) = f(${b})$. En revanche, $f$ n'est pas dérivable en $${c}$ : le nombre dérivé à gauche vaut $-1$ et à droite $1$. C'est donc la dérivabilité sur $]${a} ; ${b}[$ qui manque.`);
  },
_L1PRF_sophDiv() {
    const k = this.randInt(2, 20), x = this.randChoice(['x', 'y', 't', 'a']);
    const lignes = [
      `On pose $${x} = ${k}$.`,
      `On multiplie par $${x}$ : $${x}^2 = ${k}${x}$.`,
      `On retranche $${k * k}$ : $${x}^2 - ${k * k} = ${k}${x} - ${k * k}$.`,
      `On factorise : $(${x} - ${k})(${x} + ${k}) = ${k}(${x} - ${k})$.`,
      `On simplifie par $${x} - ${k}$ : $${x} + ${k} = ${k}$.`,
      `Comme $${x} = ${k}$, on obtient $${2 * k} = ${k}$, donc $2 = 1$.`
    ];
    return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : où est l\'erreur ?',
      'Repérer l\'étape fausse d\'une démonstration',
      `Voici une « démonstration » que $2 = 1$ :\n${lignes.map((l, i) => `**Étape ${i + 1}.** ${l}`).join('\n')}\n**Quelle étape est fausse ?**`,
      `L'étape 5, car on divise par $${x} - ${k}$, qui est nul.`,
      [`L'étape 4, car la factorisation de $${x}^2 - ${k * k}$ est fausse.`, `L'étape 3, car on ne peut pas retrancher un même nombre aux deux membres.`, `L'étape 2, car on ne peut pas multiplier les deux membres par $${x}$.`, `L'étape 6, car on ne peut pas remplacer $${x}$ par $${k}$.`],
      `Quelle est la valeur de $${x} - ${k}$ ?`,
      'On ne peut simplifier une égalité par un facteur que si ce facteur est non nul.',
      `Comme $${x} = ${k}$, on a $${x} - ${k} = 0$. L'égalité de l'étape 4 s'écrit $0 = 0$ ; la simplification de l'étape 5 revient à diviser par $0$, ce qui est interdit. Les étapes 1 à 4 sont justes.`);
  },
_L1PRF_sophRacine() {
    const a = this.randInt(2, 15);
    return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : racine d\'un carré',
      'Repérer l\'étape fausse d\'un calcul',
      `Un étudiant écrit :\n$$-${a} = \\sqrt{(-${a})^2} = \\sqrt{${a}^2} = ${a}$$\n**Où se trouve l'erreur ?**`,
      `À la première égalité : pour tout réel $x$, $\\sqrt{x^2} = |x|$, donc $\\sqrt{(-${a})^2} = ${a}$.`,
      [`À la deuxième égalité : $(-${a})^2$ et $${a}^2$ sont différents.`, `À la troisième égalité : $\\sqrt{${a}^2} = -${a}$.`, 'Nulle part : ces égalités sont toutes justes.'],
      `Quel est le signe de $\\sqrt{(-${a})^2}$ ?`,
      'Une racine carrée est toujours positive ou nulle.',
      `Par définition, $\\sqrt{(-${a})^2}$ est le nombre positif dont le carré vaut $${a * a}$ : c'est $${a}$, et non $-${a}$. En général, $\\sqrt{x^2} = |x|$. Les deux autres égalités sont justes.`);
  },
_L1PRF_sophLimite() {
    const q = this.randInt(2, 9), c = this.randInt(1, 9);
    return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : passage à la limite',
      'Vérifier les hypothèses d\'un passage à la limite',
      `Soit $(u_n)$ la suite définie par $u_0 = ${c}$ et $u_{n+1} = ${q} u_n$. Un étudiant écrit : « Soit $\\ell$ la limite de $(u_n)$. En passant à la limite, $\\ell = ${q} \\ell$, donc $\\ell = 0$. »\n**Que penser de ce raisonnement ?**`,
      `Il suppose à tort que $(u_n)$ converge : en fait, $u_n = ${c} \\times ${q}^n$ tend vers $+\\infty$.`,
      ['Il est correct : $(u_n)$ converge vers $0$.', `L'équation $\\ell = ${q} \\ell$ a pour solution $\\ell = ${c}$.`, `Il est correct, car $u_0 \\neq 0$.`],
      'Passer à la limite dans la relation de récurrence suppose que la limite existe.',
      `Calcule quelques termes : que fait $${q}^n$ quand $n$ devient grand ?`,
      `$(u_n)$ est géométrique de raison $${q} > 1$ et de premier terme $${c} > 0$ : $u_n = ${c} \\times ${q}^n$ tend vers $+\\infty$. L'égalité $\\ell = ${q} \\ell$ n'est valable que si la suite converge, ce qui n'a pas été montré. Elle montre seulement que $0$ est la seule limite finie possible.`);
  },
_L1PRF_recSansInit() {
    const a = this.randInt(4, 13), d = a - 1;
    return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : récurrence sans initialisation',
      'Vérifier les deux étapes d\'une récurrence',
      `Soit $P(n)$ la propriété : « $${a}^n + 1$ est divisible par $${d}$ ». Un étudiant montre que $P(n)$ implique $P(n+1)$, en écrivant $${a}^{n+1} + 1 = ${a}(${a}^n + 1) - ${d}$, puis conclut que $P(n)$ est vraie pour tout $n \\in \\mathbb{N}$.\n**Que penser de sa conclusion ?**`,
      `Elle est fausse : l'hérédité est juste, mais $P(0)$ est fausse, car $2$ n'est pas divisible par $${d}$.`,
      ['Elle est vraie : l\'hérédité suffit à conclure.', 'Elle est fausse, car l\'égalité utilisée dans l\'hérédité est inexacte.', `Elle est vraie, car $P(1)$ est vérifiée.`],
      'Une récurrence comporte deux étapes : teste la première.',
      `Calcule $${a}^0 + 1$ et compare à $${d}$.`,
      `L'égalité est juste : $${a}(${a}^n + 1) - ${d} = ${a}^{n+1} + ${a} - ${d} = ${a}^{n+1} + 1$. L'hérédité est donc correcte. Mais $P(0)$ affirme que $${d}$ divise $2$, ce qui est faux. En fait, $${a}^n + 1$ a pour reste $2$ dans la division par $${d}$ : $P(n)$ n'est vraie pour aucun $n$.`);
  },
_L1PRF_epsilon() {
    const a = this.randNonZero(-9, 9), b = this.randInt(2, 9), plus = Math.random() < 0.5;
    const ecart = a < 0 ? `u_n + ${-a}` : `u_n - ${a}`;
    const P = (x) => `$N = \\left\\lceil ${x} \\right\\rceil$`;
    return this._L23_mcq('L1-PRF', 4, 'Définition de la limite : choix du rang',
      'Construire un rang explicite dans une preuve en ε',
      `On veut prouver, avec la définition, que $u_n = ${a} ${plus ? '+' : '-'} \\frac{${b}}{n}$ tend vers $${a}$. Soit $\\varepsilon > 0$.\n**Quel rang $N$ garantit $|${ecart}| \\leq \\varepsilon$ pour tout $n \\geq N$ ?**`,
      P(`\\frac{${b}}{\\varepsilon}`),
      [P(`\\frac{\\varepsilon}{${b}}`), P(`${b} \\varepsilon`), P('\\frac{1}{\\varepsilon}'), P(`${b} - \\varepsilon`)],
      `Commence par calculer $|${ecart}|$ en fonction de $n$.`,
      `Résous $\\frac{${b}}{n} \\leq \\varepsilon$ en isolant $n$.`,
      `$|${ecart}| = \\frac{${b}}{n}$, et $\\frac{${b}}{n} \\leq \\varepsilon$ équivaut à $n \\geq \\frac{${b}}{\\varepsilon}$. Le rang $N = \\left\\lceil \\frac{${b}}{\\varepsilon} \\right\\rceil$ convient donc, quel que soit $\\varepsilon > 0$.`);
  },
_L1PRF_gauss() {
    const [p, q] = this.pickDistinct([2, 3, 5, 7], 2);
    const s = this.randChoice([1, 2, 3, 4, 5, 7].filter((x) => x % q !== 0)), t = this.randChoice([1, 2, 3, 4, 5, 7].filter((x) => x % p !== 0));
    const a = p * q, b = p * s, c = q * t;
    const pool = this.shuffleArray([
      ['$a$ est un nombre pair.', 'pair', 0], ['$a$ est un nombre impair.', 'impair', 1],
      ['$a$ est un carré parfait.', 'carré parfait', 2], ['$a$ est supérieur à $b$.', 'supérieur à $b$', 0]
    ]).slice(0, 3);
    const cex = ['$a = 6$, $b = 4$, $c = 9$', '$a = 15$, $b = 10$, $c = 6$', '$a = 4$, $b = c = 2$'];
    const refute = [0, 1, 2].map((k) => pool.filter((x) => x[2] === k).map((x) => `« ${x[1]} »`))
      .map((l, k) => (l.length ? `${cex[k]} contredit ${l.join(' et ')}` : '')).filter(Boolean);
    const refTxt = refute.join(' ; ');
    return this._L23_mcq('L1-PRF', 4, 'Hypothèse nécessaire : lemme d\'Euclide',
      'Reconnaître l\'hypothèse rendant un énoncé vrai à partir d\'un contre-exemple',
      `Un étudiant affirme, pour des entiers strictement positifs : « si $a$ divise $bc$, alors $a$ divise $b$ ou $a$ divise $c$ ». Avec $a = ${a}$, $b = ${b}$ et $c = ${c}$, on a $bc = ${b * c}$, multiple de $${a}$, alors que $a$ ne divise ni $b$ ni $c$.\n**Quelle hypothèse sur $a$ rend l'affirmation vraie pour tous $b$ et $c$ ?**`,
      '$a$ est un nombre premier.',
      pool.map((x) => x[0]),
      `Regarde les facteurs premiers de $${a}$, et comment ils se répartissent entre $b$ et $c$.`,
      'Le lemme d\'Euclide s\'énonce pour un diviseur premier.',
      `Ici, $${a} = ${p} \\times ${q}$ : le facteur $${p}$ se trouve dans $b$ et le facteur $${q}$ dans $c$. C'est impossible si $a$ est premier : c'est le lemme d'Euclide. Les autres conditions ne suffisent pas : ${refTxt}.`);
  },
_L1PRF_bornes() {
    const a = this.randInt(-5, 5), b = a + this.randInt(1, 8);
    const [f, I, pourquoi] = this.randChoice([
      ['x', `]${a} ; ${b}[`, `$f(x)$ se rapproche de $${b}$ sans jamais l'atteindre.`],
      [`\\frac{1}{${this.poly([[1, 'x'], [-a, '']])}}`, `]${a} ; ${b}]`, `$f(x)$ tend vers $+\\infty$ quand $x$ tend vers $${a}$.`],
      ['x', `[${a} ; +\\infty[`, '$f(x)$ tend vers $+\\infty$ quand $x$ tend vers $+\\infty$.']
    ]);
    return this._L23_mcq('L1-PRF', 4, 'Théorème des bornes atteintes : hypothèse manquante',
      'Identifier l\'hypothèse d\'un théorème qui n\'est pas vérifiée',
      `La fonction $f : x \\mapsto ${f}$ est continue sur $I = ${I}$, mais n'admet pas de maximum sur $I$.\n**Quelle hypothèse du théorème des bornes atteintes n'est pas vérifiée ?**`,
      '$I$ doit être un segment, c\'est-à-dire un intervalle fermé et borné.',
      ['$f$ doit être continue sur $I$.', '$f$ doit être dérivable sur $I$.', '$f$ doit être monotone sur $I$.'],
      'Compare la forme de $I$ avec celle demandée par le théorème.',
      'Le théorème dit : une fonction continue sur un segment est bornée et atteint ses bornes.',
      `$f$ est bien continue sur $I$, mais $I$ n'est pas un segment : ${pourquoi} La dérivabilité et la monotonie ne font pas partie des hypothèses du théorème.`);
  },
_L1PRF_spd(n) {
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return d;
    return n;
  },
_L1PRF_contreEx() {
    let a, p, n0;
    const P = (n) => n * n + a * n + p;
    const notPrime = (v) => v < 2 || this._L1PRF_spd(v) !== v;
    do {
      a = this.randChoice([-1, 0, 1, 2, 3]);
      p = this.randChoice([3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]);
      n0 = 0;
      while (!notPrime(P(n0))) n0++;
    } while (n0 < 2 || n0 > 40);
    const v = P(n0), d = this._L1PRF_spd(v);
    const expr = this.poly([[1, 'n^2'], [a, 'n'], [p, '']]);
    const debut = Array.from({ length: n0 }, (_, n) => n).filter((n) => P(n) !== n0).slice(0, 3).map((n) => `$P(${n}) = ${P(n)}$`).join(', ');
    const vals = Array.from({ length: n0 }, (_, n) => `$${P(n)}$`);
    const rangs = n0 === 2 ? '$n = 0$ et $n = 1$' : n0 === 3 ? '$n = 0$, $1$ et $2$' : `$n = 0, 1, \\ldots, ${n0 - 1}$`;
    const wrong = [n0 - 1, n0 + 1, p, p - 1, n0 + 2].filter((x) => x !== n0 && x >= 0);
    return this._L23_mcq('L1-PRF', 1, 'Contre-exemple : plus petit entier qui réfute un énoncé',
      'Réfuter un énoncé universel par un contre-exemple',
      `On considère l'affirmation : « pour tout entier $n \\geq 0$, le nombre $P(n) = ${expr}$ est premier ».\n**Quel est le plus petit entier $n \\geq 0$ qui fournit un contre-exemple ?**`,
      `$n = ${n0}$`,
      [...new Set(wrong)].map((x) => `$n = ${x}$`),
      'Une affirmation « pour tout » se réfute avec un seul contre-exemple : teste $n = 0$, puis $n = 1$, $n = 2$… dans l\'ordre.',
      `Calcule par exemple ${debut} : continue jusqu'à obtenir un nombre qui n'est pas premier.`,
      `Pour ${rangs}, on obtient ${n0 > 12 ? `${vals.slice(0, 6).join(', ')}, …, ${vals[n0 - 1]}` : vals.join(', ')}, tous premiers. Pour $n = ${n0}$ : $P(${n0}) = ${v} = ${d} \\times ${v / d}$ n'est pas premier. Le plus petit contre-exemple est donc $n = ${n0}$ : l'affirmation est fausse, même si elle est vraie pour les premières valeurs.`,
      String(n0), 'Saisir un entier.'
    );
  },
_L1PRF_rangInit() {
    const K = this.randChoice([
      { t: 'pow', b: 2, k: 2 }, { t: 'pow', b: 2, k: 3 }, { t: 'pow', b: 2, k: 4 },
      { t: 'pow', b: 3, k: 3 }, { t: 'pow', b: 3, k: 4 }, { t: 'pow', b: 3, k: 5 },
      { t: 'fact', a: 2 }, { t: 'fact', a: 3 }, { t: 'fact', a: 4 }, { t: 'fact', a: 5 },
      { t: 'lin', c: 3 }, { t: 'lin', c: 5 }, { t: 'lin', c: 7 }, { t: 'lin', c: 9 }
    ]);
    const B = BigInt;
    const fact = (n) => { let r = B(1); for (let i = 2; i <= n; i++) r *= B(i); return r; };
    const holds = (n) => (K.t === 'pow' ? B(K.b) ** B(n) > B(n) ** B(K.k)
      : K.t === 'fact' ? fact(n) > B(K.a) ** B(n) : B(2) ** B(n) > B(K.c * n));
    const val = (n) => (K.t === 'pow' ? [String(B(K.b) ** B(n)), String(B(n) ** B(K.k))]
      : K.t === 'fact' ? [String(fact(n)), String(B(K.a) ** B(n))] : [String(B(2) ** B(n)), String(K.c * n)]);
    let last = 0;
    for (let n = 1; n <= 60; n++) if (!holds(n)) last = n;
    const n0 = last + 1;
    const ineq = K.t === 'pow' ? `${K.b}^n > n^${K.k}` : K.t === 'fact' ? `n! > ${K.a}^n` : `2^n > ${K.c}n`;
    const sp = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    const cmp = holds(last) ? '>' : (val(last)[0] === val(last)[1] ? '=' : '<');
    const L = val(last).map(sp), R = val(n0).map(sp);
    const her = K.t === 'pow'
      ? `$${K.b}^{n+1} = ${K.b} \\times ${K.b}^n > ${K.b} n^${K.k} \\geq (n+1)^${K.k}$, car $\\left(1 + \\frac{1}{n}\\right)^${K.k} \\leq ${K.b}$ pour $n \\geq ${n0}$`
      : K.t === 'fact'
        ? `$(n+1)! = (n+1) \\times n! > (n+1) \\times ${K.a}^n \\geq ${K.a}^{n+1}$, car $n + 1 \\geq ${K.a}$`
        : `$2^{n+1} = 2 \\times 2^n > ${2 * K.c}n \\geq ${K.c}(n+1)$, car $n \\geq 1$`;
    const first = (() => { let n = 1; while (!holds(n)) n++; return n; })();
    const wrong = [n0 - 1, n0 + 1, n0 + 2, first].filter((x) => x !== n0 && x >= 1);
    return this._L23_mcq('L1-PRF', 2, 'Récurrence : choix du rang d\'initialisation',
      'Déterminer le rang à partir duquel une récurrence peut démarrer',
      `On veut démontrer par récurrence l'inégalité $${ineq}$ pour tout entier $n \\geq n_0$.\n**Quel est le plus petit entier $n_0 \\geq 1$ tel que l'inégalité soit vraie pour tout $n \\geq n_0$ ?**`,
      `$n_0 = ${n0}$`,
      [...new Set(wrong)].map((x) => `$n_0 = ${x}$`),
      'Calcule les deux membres pour les petites valeurs de $n$ et repère le dernier rang où l\'inégalité est fausse.',
      `Pour $n = ${last >= 3 ? last - 2 : 1}$ : $${val(last >= 3 ? last - 2 : 1).map(sp)[0]}$ contre $${val(last >= 3 ? last - 2 : 1).map(sp)[1]}$. Continue ainsi rang par rang jusqu'à trouver à partir de quand l'inégalité reste vraie, puis vérifie que l'hérédité fonctionne à partir de ce rang.`,
      `Pour $n = ${last}$, on compare $${L[0]}$ et $${L[1]}$ : l'inégalité est fausse ($${L[0]} ${cmp} ${L[1]}$). Pour $n = ${n0}$ : $${R[0]} > ${R[1]}$ (initialisation). Hérédité pour $n \\geq ${n0}$ : ${her}. Donc l'inégalité est vraie pour tout $n \\geq ${n0}$, et $n_0 = ${n0}$ est le plus petit rang possible.`,
      String(n0), 'Saisir un entier.'
    );
  },
_L1PRF_parite() {
    const m = this.randChoice([2, 3]), a = this.randNonZero(-4, 4), k = this.randInt(1, 3);
    const f = (x) => (x + a) ** m;
    const askG = Math.random() < 0.5;
    const g = (f(k) + f(-k)) / 2, h = (f(k) - f(-k)) / 2;
    const ans = askG ? g : h;
    const base = `(x ${a < 0 ? '-' : '+'} ${Math.abs(a)})^${m}`;
    const wrong = [f(k), f(-k), askG ? h : g, -ans, f(k) + f(-k)].filter((x) => x !== ans);
    const nom = askG ? 'g' : 'h';
    return this._L23_mcq('L1-PRF', 3, 'Analyse-synthèse : partie paire et partie impaire',
      'Mener un raisonnement par analyse-synthèse',
      `On admet (par analyse-synthèse) que toute fonction $f : \\mathbb{R} \\to \\mathbb{R}$ s'écrit de façon unique $f = g + h$, avec $g$ paire et $h$ impaire. Pour $f(x) = ${base}$, calculer $${nom}(${k})$.`,
      `$${nom}(${k}) = ${ans}$`,
      [...new Set(wrong)].map((x) => `$${nom}(${k}) = ${x}$`),
      'Analyse : si $f = g + h$, exprime $f(-x)$ à l\'aide de $g(x)$ et $h(x)$, puis résous le système obtenu.',
      `On trouve $g(x) = \\frac{f(x) + f(-x)}{2}$ et $h(x) = \\frac{f(x) - f(-x)}{2}$ ; ici $f(${k}) = ${f(k)}$ et $f(-${k}) = ${f(-k)}$.`,
      `Analyse : $f(x) = g(x) + h(x)$ et $f(-x) = g(x) - h(x)$, donc $g(x) = \\frac{f(x) + f(-x)}{2}$ et $h(x) = \\frac{f(x) - f(-x)}{2}$ (unicité). Synthèse : ces fonctions sont bien paire et impaire, de somme $f$. Avec $f(${k}) = ${f(k)}$ et $f(-${k}) = ${f(-k)}$ : $${nom}(${k}) = \\frac{${f(k)} ${askG ? '+' : '-'} ${f(-k) < 0 ? `(${f(-k)})` : f(-k)}}{2} = ${ans}$.`,
      String(ans), 'Saisir un entier.'
    );
  },
_L1PRF_epsRang() {
    const a = this.randInt(-5, 5);
    let c;
    do { c = this.randInt(-9, 9); } while (c === a || Math.abs(c - a) > 9);
    const m = Math.abs(c - a);
    const p = this.randChoice([1, 1, 2, 3]);
    let q;
    do { q = this.randChoice([10, 20, 50, 100, 7, 9, 25]); } while (this.gcd(p, q) !== 1 || m * q <= 2 * p);
    const ceil = Math.floor((m * q + p - 1) / p);
    const N = Math.max(0, ceil - 1);
    const eps = this.frac(p, q);
    const un = `\\frac{${this.poly([[a, 'n'], [c, '']])}}{n + 1}`;
    const wrong = [N - 1, N + 1, ceil + 1, m * q].filter((x) => x !== N && x >= 0);
    const ecart = a === 0 ? 'u_n' : a < 0 ? `u_n + ${-a}` : `u_n - ${a}`;
    const reduc = a === 0 ? '' : `\\frac{${this.poly([[a, 'n'], [c, '']])} ${a < 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}(n + 1)}{n + 1} = `;
    return this._L23_mcq('L1-PRF', 4, 'Définition de la limite : rang pour un epsilon donné',
      'Calculer un rang explicite dans une preuve en ε',
      `Soit $u_n = ${un}$ pour $n \\in \\mathbb{N}$, qui tend vers $${a}$. Pour $\\varepsilon = ${eps}$, déterminer le plus petit entier $N \\geq 0$ tel que $|${ecart}| \\leq \\varepsilon$ pour tout $n \\geq N$.`,
      `$N = ${N}$`,
      [...new Set(wrong)].map((x) => `$N = ${x}$`),
      `Calcule $${ecart}$ en réduisant au même dénominateur : tu dois obtenir une expression simple en $n$.`,
      `$|${ecart}| = \\frac{${m}}{n + 1}$ : résous $\\frac{${m}}{n + 1} \\leq ${eps}$.`,
      `$${ecart} = ${reduc}\\frac{${c - a}}{n + 1}$, donc $|${ecart}| = \\frac{${m}}{n + 1}$, qui décroît avec $n$. Ainsi $\\frac{${m}}{n + 1} \\leq ${eps} \\iff n + 1 \\geq ${this.frac(m * q, p)} \\iff n \\geq ${N}$${(m * q) % p === 0 ? '' : ` (car $${this.frac(m * q, p)} - 1 ${((m * q - p) * 100) % p === 0 ? `= ${String((m * q - p) / p).replace('.', '{,}')}` : `\\approx ${String((m * q / p - 1).toFixed(2)).replace('.', '{,}')}`}$)`}. Le plus petit rang est $N = ${N}$.`,
      String(N), 'Saisir un entier.'
    );
  },
_L1PRF_log() {
    const [a, b] = this.pickDistinct([2, 3, 5, 7, 11], 2);
    return this._L23_mcq('L1-PRF', 4, 'Raisonnement par l\'absurde : irrationalité d\'un quotient de logarithmes',
      'Traduire une hypothèse dans un raisonnement par l\'absurde',
      `On démontre par l'absurde que $\\frac{\\ln ${a}}{\\ln ${b}}$ est irrationnel. On suppose $\\frac{\\ln ${a}}{\\ln ${b}} = \\frac{p}{q}$, avec $p$ et $q$ entiers strictement positifs.\n**Quelle égalité en déduit-on ?**`,
      `$${a}^q = ${b}^p$`,
      [`$${a}^p = ${b}^q$`, `$${a} q = ${b} p$`, `$${a}^q \\times ${b}^p = 1$`, `$q^{${a}} = p^{${b}}$`],
      'Fais un produit en croix, puis utilise la propriété $n \\ln x = \\ln(x^n)$.',
      'La fonction exponentielle permet ensuite de faire disparaître les logarithmes.',
      `Le produit en croix donne $q \\ln ${a} = p \\ln ${b}$, soit $\\ln(${a}^q) = \\ln(${b}^p)$, donc $${a}^q = ${b}^p$. Comme $${a}$ et $${b}$ sont deux nombres premiers distincts, cette égalité contredit l'unicité de la décomposition en facteurs premiers.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L1-PRF"] = "b74c2e";
