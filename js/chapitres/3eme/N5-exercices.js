// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN5(tier = 1, mastery = 0) {
    return this._h3a_run('N5', tier, mastery, {
      1: ['L', 'rest1', 'star1', 'divlist1'],
      2: ['L', 'decomp2', 'smallp2', 'euclid2'],
      3: ['L', 'pgcd3', 'carre3', 'ppcm3'],
      4: ['L', 'share4', 'ndiv4', 'vf4']
    });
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
_h3a_N5_rest1(t) {
    const b = this.randInt(3, 15), q = this.randInt(4, 40), r = this.randInt(0, b - 1);
    const a = b * q + r;
    return {
      title: 'Reste d\'une division euclidienne',
      statement: `Quel est le reste de la division euclidienne de $${a}$ par $${b}$ ?`,
      answer: `${r}`,
      hint1: `Cherche le plus grand multiple de $${b}$ inférieur ou égal à $${a}$, puis calcule l'écart.`,
      hint2: "Rappel : effectuer la division euclidienne de $a$ par $b$, c'est trouver les entiers $q$ et $r$ tels que $a = b \\times q + r$ avec $0 \\leq r < b$.",
      solution: `$$${a} = ${b} \\times ${q} + ${r}$$ avec $0 \\leq ${r} < ${b}$.\n**Conclusion** : le quotient est ${q} et le reste est ${r}.`,
      _v: { k: '3N5.rest', a, b }
    };
  },
_h3a_N5_star1(t) {
    const n9 = Math.random() < 0.5;
    const a = this.randInt(1, 9), c = this.randInt(0, 9), e = this.randInt(0, 9);
    const s = a + c + e;
    const m = n9 ? 9 : 3;
    if (n9 && s % 9 === 0) return this._h3a_N5_star1(t);
    const d = (m - (s % m)) % m;
    return {
      title: n9 ? 'Critère de divisibilité par 9' : 'Critère de divisibilité par 3',
      statement: `Dans le nombre $${a}\\,${c}\\,\\star\\,${e}$, l'étoile remplace un chiffre.\n**${n9 ? 'Quel chiffre faut-il écrire à la place de l\'étoile pour que ce nombre soit divisible par 9 ?' : 'Quel est le plus petit chiffre que l\'on peut écrire à la place de l\'étoile pour que ce nombre soit divisible par 3 ?'}**`,
      answer: `${d}`,
      hint1: `Calcule la somme des chiffres connus ${a}, ${c} et ${e}, puis cherche le chiffre à ajouter pour obtenir un multiple de ${m}.`,
      hint2: `Rappel : un nombre est divisible par ${m} si et seulement si la somme de ses chiffres est divisible par ${m}.`,
      solution: `Somme des chiffres connus : $${a} + ${c} + ${e} = ${s}$.\nIl faut que $${s} + \\star$ soit un multiple de ${m}${n9 ? '' : ' ; on cherche le plus petit chiffre possible'} : $${s} + ${d} = ${s + d}$.\n**Conclusion** : on écrit le chiffre ${d} (nombre $${a}${c}${d}${e}$).`,
      _v: { k: '3N5.star', a, c, e, m }
    };
  },
_h3a_N5_divlist1(t) {
    const N = this.randChoice([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60, 64, 72, 75, 80, 84, 90, 96, 100]);
    const D = [];
    for (let d = 1; d <= N; d++) if (N % d === 0) D.push(d);
    const pairs = D.filter(d => d * d <= N).map(d => `${d} \\times ${N / d}`);
    return {
      title: 'Liste des diviseurs',
      statement: `Combien le nombre $${N}$ a-t-il de diviseurs (1 et ${N} compris) ?`,
      answer: `${D.length}`,
      hint1: `Écris $${N}$ comme produit de deux entiers de toutes les façons possibles, en testant les diviseurs dans l'ordre croissant.`,
      hint2: "Rappel : $d$ est un diviseur de $n$ si le reste de la division euclidienne de $n$ par $d$ est nul ; les diviseurs vont par paires $d$ et $\\dfrac{n}{d}$.",
      solution: `Produits : $${pairs.join(' ; ')}$.\nDiviseurs de ${N} : ${D.join(' ; ')}.\n**Conclusion** : ${N} a ${D.length} diviseurs.`,
      _v: { k: '3N5.ndiv', N }
    };
  },
_h3a_N5_decomp2(t) {
    let e2, e3, e5, e7, N;
    do { e2 = this.randInt(0, 5); e3 = this.randInt(0, 3); e5 = this.randInt(0, 2); e7 = this.randInt(0, 1); N = 2 ** e2 * 3 ** e3 * 5 ** e5 * 7 ** e7; }
    while (N < 40 || N > 3000 || e2 + e3 + e5 + e7 < 3);
    const p = this.randChoice([2, 3, 5].filter(x => (x === 2 ? e2 : x === 3 ? e3 : e5) > 0));
    const ex = p === 2 ? e2 : p === 3 ? e3 : e5;
    const steps = []; let m = N;
    for (const q of [2, 3, 5, 7]) while (m % q === 0) { steps.push(`${m} = ${q} \\times ${m / q}`); m /= q; }
    return {
      title: 'Exposant dans une décomposition en facteurs premiers',
      statement: `On décompose $${this.formatThousands(N)}$ en produit de facteurs premiers.\n**Quel est l'exposant du facteur premier ${p} dans cette décomposition ?**`,
      answer: `${ex}`,
      hint1: `Divise $${N}$ par ${p} autant de fois que possible (tant que le quotient reste un entier) en comptant le nombre de divisions.`,
      hint2: "Rappel : on décompose un entier en le divisant successivement par les nombres premiers 2, 3, 5, 7… ; la décomposition est unique.",
      solution: `Divisions successives : $${steps.join(' ;\\ ')}$.\nDonc $${this.formatThousands(N)} = ${this._h3a_factTex(N)}$.\n**Conclusion** : l'exposant de ${p} est ${ex}.`,
      _v: { k: '3N5.exp', N, p }
    };
  },
_h3a_N5_smallp2(t) {
    const P = [7, 11, 13, 17, 19, 23];
    const kind = this.randInt(0, 2);
    let N;
    if (kind === 0) N = this.randChoice([53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137]);
    else if (kind === 1) { const p = this.randChoice(P); N = p * this.randChoice(P.filter(x => x >= p)); }
    else N = this.randChoice([3, 5]) * this.randChoice([13, 17, 19, 23, 29, 31]);
    const f = this._h3a_factors(N);
    const sp = f[0];
    return {
      title: 'Plus petit diviseur premier',
      statement: `Quel est le plus petit diviseur premier de $${N}$ ?\n*(Si $${N}$ est un nombre premier, répondre $${N}$.)*`,
      answer: `${sp}`,
      hint1: `Teste la divisibilité de $${N}$ par les nombres premiers dans l'ordre croissant ; il suffit d'aller jusqu'à ceux dont le carré ne dépasse pas $${N}$.`,
      hint2: "Rappel : un nombre premier a exactement deux diviseurs, 1 et lui-même. Si un entier $n$ n'a aucun diviseur premier $p$ tel que $p^2 \\leq n$, alors il est premier.",
      solution: sp === N
        ? `$${N}$ n'est divisible par aucun nombre premier dont le carré est inférieur ou égal à $${N}$ : il est premier.\n**Conclusion** : son plus petit diviseur premier est ${N} lui-même.`
        : `$${N}$ n'est divisible par aucun nombre premier plus petit que ${sp}, et $${N} = ${sp} \\times ${N / sp}$.\n**Conclusion** : son plus petit diviseur premier est ${sp}.`,
      _v: { k: '3N5.smallp', N }
    };
  },
_h3a_N5_euclid2(t) {
    const ctx = this.randChoice([['œufs', 'boîtes', 6], ['œufs', 'boîtes', 12], ['élèves', 'tables', 4], ['bouteilles', 'packs', 6], ['crayons', 'pochettes', 8], ['livres', 'cartons', 15]]);
    const b = ctx[2], q = this.randInt(8, 60), r = this.randInt(1, b - 1);
    const a = b * q + r;
    const ask = this.randChoice(['q', 'r']);
    return {
      title: 'Problème de division euclidienne',
      statement: `On répartit ${a} ${ctx[0]} dans des ${ctx[1]} pouvant contenir chacune ${b} ${ctx[0]}.\n**${ask === 'q' ? `Combien de ${ctx[1]} complètes obtient-on ?` : `Combien ${/^[aeiouyœé]/.test(ctx[0]) ? 'd\'' : 'de '}${ctx[0]} restent hors des ${ctx[1]} complètes ?`}**`,
      answer: `${ask === 'q' ? q : r}`,
      hint1: `Effectue la division euclidienne de ${a} par ${b} : ${ask === 'q' ? 'le quotient' : 'le reste'} répond à la question.`,
      hint2: "Rappel : $a = b \\times q + r$ avec $0 \\leq r < b$ ; $q$ est le quotient et $r$ le reste.",
      solution: `$$${a} = ${b} \\times ${q} + ${r}$$\n**Conclusion** : ${ask === 'q' ? `on obtient ${q} ${ctx[1]} complètes` : `il reste ${r} ${ctx[0]}`}.`,
      _v: { k: '3N5.euclid', a, b, ask }
    };
  },
_h3a_N5_pgcd3(t) {
    let g, p, q;
    do { g = this.randChoice([6, 12, 14, 15, 18, 21, 24, 28, 30, 36, 45]); p = this.randInt(2, 13); q = this.randInt(2, 13); } while (p === q || this.gcd(p, q) !== 1);
    const a = g * p, b = g * q;
    return {
      title: 'Plus grand diviseur commun par décomposition',
      statement: `Décomposer $${a}$ et $${b}$ en produits de facteurs premiers, puis en déduire leur plus grand diviseur commun.`,
      answer: `${g}`,
      hint1: `Écris les deux décompositions l'une sous l'autre et repère les facteurs premiers présents dans les deux, avec le plus petit exposant.`,
      hint2: "Rappel : le plus grand diviseur commun de deux entiers est le produit des facteurs premiers communs à leurs deux décompositions, chacun avec le plus petit des deux exposants.",
      solution: `$${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\nFacteurs communs : $${this._h3a_factTex(g)} = ${g}$.\n**Conclusion** : le plus grand diviseur commun de ${a} et ${b} est ${g}.`,
      _v: { k: '3N5.pgcd', a, b }
    };
  },
_h3a_N5_carre3(t) {
    let N, k;
    do {
      const base = this.randChoice([2, 3, 6, 10, 4, 5, 12]);
      k = this.randChoice([2, 3, 5, 6, 7, 10, 14, 15]);
      N = base * base * k;
    } while (N > 2000);
    const f = this._h3a_factors(N), c = {};
    for (const p of f) c[p] = (c[p] || 0) + 1;
    const odd = Object.keys(c).filter(p => c[p] % 2 === 1).map(Number);
    const kk = odd.reduce((x, y) => x * y, 1);
    return {
      title: 'Compléter pour obtenir un carré parfait',
      statement: `Quel est le plus petit entier $k \\geq 1$ tel que $${N} \\times k$ soit le carré d'un entier ?`,
      answer: `${kk}`,
      hint1: `Décompose $${N}$ en facteurs premiers et regarde quels exposants sont impairs.`,
      hint2: "Rappel : un entier est un carré parfait si et seulement si, dans sa décomposition en facteurs premiers, tous les exposants sont pairs.",
      solution: `$${N} = ${this._h3a_factTex(N)}$. Les facteurs premiers d'exposant impair sont : ${odd.join(', ')}.\nIl faut multiplier par chacun d'eux une fois : $k = ${odd.length > 1 ? `${odd.join(' \\times ')} = ` : ''}${kk}$.\nAlors $${N} \\times ${kk} = ${N * kk} = ${Math.round(Math.sqrt(N * kk))}^2$.\n**Conclusion** : $k = ${kk}$.`,
      _v: { k: '3N5.carre', N }
    };
  },
_h3a_N5_ppcm3(t) {
    let a, b;
    do { a = this.randChoice([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]); b = this.randChoice([8, 9, 10, 12, 15, 18, 20, 25, 30]); } while (a === b || a % b === 0 || b % a === 0);
    const L = this._h3a_lcm(a, b);
    const ctx = this.randChoice([['Deux bus', 'partent ensemble d\'un même arrêt', 'part', 'minutes'], ['Deux phares', 's\'allument en même temps', 's\'allume', 'secondes'], ['Deux coureurs tournent sur une piste ; ils', 'passent ensemble sur la ligne de départ', 'repasse sur cette ligne', 'minutes']]);
    return {
      title: 'Problème de multiples communs',
      statement: `${ctx[0]} ${ctx[1]} à l'instant 0. Ensuite, le premier ${ctx[2]} toutes les ${a} ${ctx[3]} et le second toutes les ${b} ${ctx[3]}.\n**Au bout de combien de ${ctx[3]} cela se reproduira-t-il de nouveau simultanément pour la première fois ?**`,
      answer: `${L}`,
      hint1: `Écris la liste des premiers multiples de ${a} et celle des premiers multiples de ${b}, et cherche le plus petit nombre commun (non nul).`,
      hint2: "Rappel : on cherche le plus petit multiple commun non nul ; avec les décompositions en facteurs premiers, on prend chaque facteur premier avec le plus grand exposant.",
      solution: `$${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\nLe plus petit multiple commun non nul est $${this._h3a_factTex(L)} = ${L}$.\n**Conclusion** : cela se reproduit au bout de ${L} ${ctx[3]}.`,
      _v: { k: '3N5.ppcm', a, b }
    };
  },
_h3a_N5_share4(t) {
    let g, p, q;
    do { g = this.randChoice([12, 15, 18, 21, 24, 28, 30, 35, 36, 42, 45]); p = this.randInt(2, 9); q = this.randInt(2, 11); } while (p === q || this.gcd(p, q) !== 1);
    const A = g * p, B = g * q;
    const ctx = this.randChoice([['dragées', 'chocolats', 'sachets', 'tous'], ['billes rouges', 'billes bleues', 'lots', 'toutes'], ['roses', 'tulipes', 'bouquets', 'toutes']]);
    const ask = this.randChoice(['A', 'B']);
    return {
      title: 'Défi type brevet : partage équitable',
      statement: `Un commerçant dispose de ${A} ${ctx[0]} et de ${B} ${ctx[1]}. Il veut réaliser le plus grand nombre possible de ${ctx[2]} identiques (même composition), en utilisant toutes ses ${ctx[0]} et ${ctx[3]} ses ${ctx[1]}.\n**Combien de ${ask === 'A' ? ctx[0] : ctx[1]} y aura-t-il dans chaque ${ctx[2].slice(0, -1)} ?**`,
      answer: `${ask === 'A' ? p : q}`,
      hint1: `Le nombre de ${ctx[2]} doit diviser à la fois ${A} et ${B} ; commence par trouver le plus grand nombre possible de ${ctx[2]}, puis répartis.`,
      hint2: "Rappel : le plus grand nombre de groupes identiques utilisant tout est le plus grand diviseur commun des deux quantités.",
      solution: `**Étape 1** : $${A} = ${this._h3a_factTex(A)}$ et $${B} = ${this._h3a_factTex(B)}$ ; leur plus grand diviseur commun est ${g} : on réalise ${g} ${ctx[2]}.\n**Étape 2** : $${ask === 'A' ? A : B} \\div ${g} = ${ask === 'A' ? p : q}$.\n**Conclusion** : chaque ${ctx[2].slice(0, -1)} contient ${ask === 'A' ? p : q} ${ask === 'A' ? ctx[0] : ctx[1]}.`,
      _v: { k: '3N5.share', A, B, ask }
    };
  },
_h3a_N5_ndiv4(t) {
    let e2, e3, e5, N;
    do { e2 = this.randInt(1, 4); e3 = this.randInt(0, 3); e5 = this.randInt(0, 2); N = 2 ** e2 * 3 ** e3 * 5 ** e5; } while (N < 60 || N > 2000 || e3 + e5 === 0);
    const n = (e2 + 1) * (e3 + 1) * (e5 + 1);
    const fac = [[2, e2], [3, e3], [5, e5]].filter(x => x[1] > 0);
    return {
      title: 'Défi : compter les diviseurs grâce à la décomposition',
      statement: `Combien le nombre $${this.formatThousands(N)}$ a-t-il de diviseurs (1 et lui-même compris) ?`,
      answer: `${n}`,
      hint1: `Décompose $${N}$ en facteurs premiers. Un diviseur s'obtient en choisissant, pour chaque facteur premier, un exposant entre 0 et l'exposant de la décomposition.`,
      hint2: "Rappel : les diviseurs de $p^a \\times q^b$ ($p$, $q$ premiers distincts) sont les nombres $p^i \\times q^j$ avec $0 \\leq i \\leq a$ et $0 \\leq j \\leq b$.",
      solution: `$${this.formatThousands(N)} = ${this._h3a_factTex(N)}$.\nChoix possibles des exposants : ${fac.map(([p, e]) => `${e + 1} pour ${p}`).join(', ')}.\nNombre de diviseurs : $${fac.map(([p, e]) => e + 1).join(' \\times ')} = ${n}$.\n**Conclusion** : $${this.formatThousands(N)}$ a ${n} diviseurs.`,
      _v: { k: '3N5.ndiv', N }
    };
  },
_h3a_N5_vf4(t) {
    const L = [
      ['La somme de trois nombres entiers consécutifs est toujours divisible par 3.', true, "Si $n$ est le plus petit, la somme vaut $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$ : c'est un multiple de 3."],
      ['Le produit de deux nombres entiers consécutifs est toujours pair.', true, "Parmi deux entiers consécutifs, l'un est pair ; le produit contient donc le facteur 2."],
      ['La somme de deux nombres premiers est toujours paire.', false, "Contre-exemple : $2 + 3 = 5$ est impair (2 est un nombre premier pair)."],
      ['Tout nombre divisible par 4 et par 6 est divisible par 24.', false, "Contre-exemple : 12 est divisible par 4 et par 6, mais pas par 24."],
      ['Le carré d\'un nombre impair est toujours impair.', true, "Un impair s'écrit $2k + 1$ ; $(2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair."],
      ['Tous les nombres premiers sont impairs.', false, "Contre-exemple : 2 est premier et pair."],
      ['Si le produit de deux entiers est divisible par 9, alors l\'un des deux est divisible par 9.', false, "Contre-exemple : $3 \\times 6 = 18$ est divisible par 9, mais ni 3 ni 6 ne le sont."],
      ['La somme de deux nombres impairs est toujours paire.', true, "$(2k + 1) + (2m + 1) = 2(k + m + 1)$ est un multiple de 2."],
      ['Si un nombre est divisible par 6, alors il est divisible par 3.', true, "Si $n = 6k$, alors $n = 3 \\times (2k)$ : c'est un multiple de 3."],
      ['Pour tout entier $n$, le nombre $n^2 + n + 41$ est premier.', false, "Contre-exemple : pour $n = 41$, $41^2 + 41 + 41 = 41 \\times 43$ n'est pas premier."]
    ];
    const i = this.randInt(0, L.length - 1);
    const [aff, truth, why] = L[i];
    return {
      title: 'Défi : vrai ou faux en arithmétique',
      statement: `**Affirmation** : « ${aff} »\nCette affirmation est-elle vraie ou fausse ? (Répondre par vrai ou faux et justifier sur une feuille : preuve générale si c'est vrai, contre-exemple si c'est faux.)`,
      answer: truth ? 'vrai' : 'faux',
      placeholder: 'vrai ou faux',
      hint1: "Teste d'abord l'affirmation sur plusieurs exemples, y compris des cas particuliers (petits nombres, le nombre 2…). Si elle semble toujours vraie, cherche une écriture littérale qui la prouve.",
      hint2: "Rappel : un seul contre-exemple suffit pour prouver qu'une affirmation est fausse ; pour prouver qu'elle est vraie, il faut un raisonnement valable pour tous les entiers (par exemple un pair s'écrit $2k$, un impair $2k + 1$).",
      solution: `${why}\n**Conclusion** : l'affirmation est **${truth ? 'vraie' : 'fausse'}**.`,
      _v: { k: '3N5.vf', i }
    };
  },
_h3a_origN5(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['is_prime', 'not_prime', 'divisibility_rule']);
      if (vtype === 'is_prime') {
        const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
        const p = this.randChoice(primes);
        const comps = [15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 69, 75, 77, 81, 85, 87, 91, 93, 95];
        const shuffledComps = this.shuffle(comps).slice(0, 2);
        const correct = `$${p}$`;
        const allOpts = this.shuffle([correct, `$${shuffledComps[0]}$`, `$${shuffledComps[1]}$`, `$1$`]);
        const spf = n => [3, 5, 7].find(d => n % d === 0);
        return {
          chapterId: 'N5',
          tier: 1,
          title: "Reconnaissance d'un nombre premier",
          statement: `Parmi les nombres ${allOpts.join(' ; ')}, lequel est un **nombre premier** ?`,
          type: 'mcq',
          options: allOpts,
          answer: correct,
          correctIndex: allOpts.indexOf(correct),
          hint1: "Un nombre premier n'a exactement que deux diviseurs distincts : 1 et lui-même (attention, 1 n'est pas premier).",
          solution: `Le nombre **$${p}$** n'admet que deux diviseurs (1 et lui-même), c'est un nombre premier.\nLes autres ne le sont pas : $1$ n'a qu'un seul diviseur, ${shuffledComps.map(c => `$${c} = ${spf(c)} \\times ${c / spf(c)}$`).join(' et ')}.`
        };
      } else if (vtype === 'not_prime') {
        const comps = [
          { n: 27, div: "3 et 9" },
          { n: 33, div: "3 et 11" },
          { n: 35, div: "5 et 7" },
          { n: 39, div: "3 et 13" },
          { n: 49, div: "7" },
          { n: 51, div: "3 et 17" },
          { n: 57, div: "3 et 19" },
          { n: 65, div: "5 et 13" },
          { n: 77, div: "7 et 11" },
          { n: 85, div: "5 et 17" },
          { n: 91, div: "7 et 13" },
          { n: 93, div: "3 et 31" }
        ];
        const c = this.randChoice(comps);
        const primes = this.shuffle([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]).slice(0, 3);
        const correct = `$${c.n}$`;
        const allOpts = this.shuffle([correct, ...primes.map(p => `$${p}$`)]);
        return {
          chapterId: 'N5',
          tier: 1,
          title: "Reconnaissance d'un nombre composé",
          statement: `Parmi les nombres ${allOpts.join(' ; ')}, lequel **n'est pas** un nombre premier (nombre composé) ?`,
          type: 'mcq',
          options: allOpts,
          answer: correct,
          correctIndex: allOpts.indexOf(correct),
          hint1: "Cherche le nombre qui a d'autres diviseurs que 1 et lui-même.",
          solution: `Le nombre **$${c.n}$** n'est pas premier car il est divisible par ${c.div}.`
        };
      } else {
        const digits = n => String(n).split('').map(Number);
        const why = (n, d) => {
          const s = digits(n), u = n % 10, sum = s.reduce((a, b) => a + b, 0);
          if (d === 2) return `son chiffre des unités (${u}) est pair`;
          if (d === 5) return `son chiffre des unités est ${u}`;
          if (d === 10) return 'son chiffre des unités est 0';
          if (d === 4) return `le nombre formé par ses deux derniers chiffres (${n % 100}) est un multiple de 4`;
          return `la somme de ses chiffres (${s.join('+')} = ${sum}) est un multiple de ${d}`;
        };
        let n, d, wrong;
        do {
          d = this.randChoice([2, 3, 4, 5, 9, 10]); n = d * this.randInt(Math.ceil(100 / d), Math.floor(9999 / d));
          wrong = [2, 3, 4, 5, 9, 10].filter(x => n % x !== 0);
        } while (wrong.length < 3);
        const r = { n, div: String(d), why: why(n, d) };
        const wrongDivs = this.shuffle(wrong).slice(0, 3).map(String);
        const opts = this.shuffle([r.div, ...wrongDivs]);
        return {
          chapterId: 'N5',
          tier: 1,
          title: "Critères de divisibilité",
          statement: `Par quel nombre parmi les suivants l'entier $${r.n}$ est-il divisible ?`,
          type: 'mcq',
          options: opts,
          answer: r.div,
          correctIndex: opts.indexOf(r.div),
          hint1: `Vérifie les critères usuels (chiffre des unités, somme des chiffres).`,
          solution: `$${r.n}$ est divisible par ${r.div} car ${r.why}.`
        };
      }
    } else if (t === 2) {
      const list = [
        { n: 24, decomp: "2^3 \\times 3", wrong: ["2^2 \\times 6", "2 \\times 12", "3 \\times 8"] },
        { n: 28, decomp: "2^2 \\times 7", wrong: ["4 \\times 7", "2 \\times 14", "2^3 \\times 7"] },
        { n: 30, decomp: "2 \\times 3 \\times 5", wrong: ["6 \\times 5", "3 \\times 10", "2 \\times 15"] },
        { n: 36, decomp: "2^2 \\times 3^2", wrong: ["4 \\times 9", "2^3 \\times 3", "6^2"] },
        { n: 40, decomp: "2^3 \\times 5", wrong: ["2^2 \\times 10", "4 \\times 10", "5 \\times 8"] },
        { n: 42, decomp: "2 \\times 3 \\times 7", wrong: ["6 \\times 7", "2 \\times 21", "3 \\times 14"] },
        { n: 45, decomp: "3^2 \\times 5", wrong: ["9 \\times 5", "3 \\times 15", "3^3 \\times 5"] },
        { n: 48, decomp: "2^4 \\times 3", wrong: ["2^3 \\times 6", "16 \\times 3", "2^2 \\times 12"] },
        { n: 50, decomp: "2 \\times 5^2", wrong: ["2 \\times 25", "10 \\times 5", "4 \\times 25"] },
        { n: 54, decomp: "2 \\times 3^3", wrong: ["6 \\times 9", "2 \\times 27", "2^2 \\times 3^2"] },
        { n: 56, decomp: "2^3 \\times 7", wrong: ["4 \\times 14", "2^2 \\times 14", "8 \\times 7"] },
        { n: 60, decomp: "2^2 \\times 3 \\times 5", wrong: ["4 \\times 15", "6 \\times 10", "2 \\times 30"] },
        { n: 72, decomp: "2^3 \\times 3^2", wrong: ["8 \\times 9", "2^4 \\times 3", "6 \\times 12"] },
        { n: 75, decomp: "3 \\times 5^2", wrong: ["3 \\times 25", "15 \\times 5", "9 \\times 5"] },
        { n: 80, decomp: "2^4 \\times 5", wrong: ["16 \\times 5", "2^3 \\times 10", "4 \\times 20"] },
        { n: 84, decomp: "2^2 \\times 3 \\times 7", wrong: ["4 \\times 21", "2 \\times 42", "6 \\times 14"] },
        { n: 90, decomp: "2 \\times 3^2 \\times 5", wrong: ["9 \\times 10", "2 \\times 45", "3 \\times 30"] },
        { n: 96, decomp: "2^5 \\times 3", wrong: ["32 \\times 3", "2^4 \\times 6", "4 \\times 24"] },
        { n: 100, decomp: "2^2 \\times 5^2", wrong: ["4 \\times 25", "10^2", "2 \\times 50"] },
        { n: 108, decomp: "2^2 \\times 3^3", wrong: ["4 \\times 27", "2 \\times 54", "6 \\times 18"] },
        { n: 120, decomp: "2^3 \\times 3 \\times 5", wrong: ["8 \\times 15", "4 \\times 30", "2^2 \\times 30"] },
        { n: 140, decomp: "2^2 \\times 5 \\times 7", wrong: ["4 \\times 35", "10 \\times 14", "2 \\times 70"] },
        { n: 144, decomp: "2^4 \\times 3^2", wrong: ["16 \\times 9", "12^2", "2^3 \\times 3^3"] },
        { n: 150, decomp: "2 \\times 3 \\times 5^2", wrong: ["6 \\times 25", "10 \\times 15", "2 \\times 75"] },
        { n: 180, decomp: "2^2 \\times 3^2 \\times 5", wrong: ["4 \\times 45", "9 \\times 20", "6 \\times 30"] },
        { n: 200, decomp: "2^3 \\times 5^2", wrong: ["8 \\times 25", "4 \\times 50", "2 \\times 100"] }
      ];
      const build = () => {
        const P = [2, 3, 5, 7, 11];
        let e, n;
        do { e = [this.randInt(0, 4), this.randInt(0, 3), this.randInt(0, 2), this.randInt(0, 1), this.randInt(0, 1)]; n = P.reduce((a, p, i) => a * p ** e[i], 1); }
        while (n < 20 || n > 400 || e.filter(x => x > 0).length < 2 || e.reduce((a, b) => a + b, 0) < 3);
        const tex = ex => P.map((p, i) => (ex[i] ? (ex[i] > 1 ? `${p}^${ex[i]}` : `${p}`) : null)).filter(Boolean).join(' \\times ');
        const used = P.map((p, i) => i).filter(i => e[i] > 0);
        const i0 = used.find(i => e[i] >= 2) ?? used[0], i1 = used.find(i => i !== i0);
        const merged = [...e]; merged[i0]--; merged[i1]--;
        const w1 = `${P[i0] * P[i1]}${merged.some(x => x > 0) ? ' \\times ' + tex(merged) : ''}`;
        const bump = [...e]; const j = this.randChoice(used); bump[j] += e[j] > 1 && this.randInt(0, 1) ? -1 : 1;
        const w2 = tex(bump);
        const a = P[used[0]] ** e[used[0]], b = n / a;
        const w3 = `${a * P[used[1]]} \\times ${b / P[used[1]]}`;
        const wrong = [...new Set([w1, w2, w3])].filter(w => w !== tex(e) && !/\\times 1$/.test(w));
        return wrong.length === 3 ? { n, decomp: tex(e), wrong } : build();
      };
      const item = this.randInt(0, 1) ? this.randChoice(list) : build();
      const correct = `$${item.decomp}$`;
      const opts = this.shuffle([correct, ...item.wrong.map(w => `$${w}$`)]);
      return {
        chapterId: 'N5',
        tier: 2,
        title: "Décomposition en facteurs premiers",
        statement: `Quelle est la décomposition en produit de facteurs premiers de $${item.n}$ ?`,
        type: 'mcq',
        options: opts,
        answer: correct,
        correctIndex: opts.indexOf(correct),
        hint1: "Divise successivement par 2, puis par 3, 5... Tous les facteurs doivent être des nombres premiers.",
        solution: `On divise successivement par les plus petits nombres premiers possibles : ${(() => { const s = []; let m = item.n; for (const p of [2, 3, 5, 7, 11]) while (m % p === 0) { s.push(`$${m} \\div ${p} = ${m / p}$`); m /= p; } return s.join(' ; '); })()}.\n$$${item.n} = ${item.decomp}$$\nLes autres propositions contiennent un facteur qui n'est pas premier, ou ne sont pas égales à $${item.n}$.`
      };
    } else if (t === 3) {
      const coprimePairs = [
        [2, 3], [3, 4], [2, 5], [3, 5], [4, 5],
        [3, 7], [4, 7], [5, 7], [3, 8], [5, 8],
        [4, 9], [5, 9], [7, 9], [5, 11], [7, 11]
      ];
      const [sN, sD] = this.randChoice(coprimePairs);
      const pgcd = this.randChoice([12, 14, 15, 18, 20, 24, 28, 30, 36, 42, 45, 50, 60]);
      const num = sN * pgcd;
      const den = sD * pgcd;
      return {
        chapterId: 'N5',
        tier: 3,
        title: "Fraction irréductible via décomposition",
        statement: `Rendre irréductible la fraction suivante en décomposant en facteurs premiers :\n$$F = \\frac{${num}}{${den}}$$`,
        type: 'exact',
        answer: `${sN}/${sD}`,
        placeholder: "Ex: 2/3",
        hint1: `Décompose ${num} et ${den} en facteurs premiers puis simplifie les facteurs communs (ou divise par leur plus grand diviseur commun, ${pgcd}).`,
        solution: `Le plus grand diviseur commun de $${num}$ et $${den}$ est $${pgcd}$.\n$$F = \\frac{${num} \\div ${pgcd}}{${den} \\div ${pgcd}} = \\frac{${sN}}{${sD}}$$`
      };
    } else {
      const vtype = this.randChoice(['pavage', 'fleuriste']);
      if (vtype === 'pavage') {
        const mults = [12, 14, 15, 18, 20, 24, 25, 30, 36];
        const g = this.randChoice(mults);
        const [a, b] = this.randChoice([[3, 4], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [5, 6], [5, 8], [7, 8], [3, 8], [4, 9], [5, 9], [7, 9], [8, 9], [6, 7], [3, 10], [7, 10], [3, 11], [4, 11], [5, 11]]);
        const L = a * g;
        const l = b * g;
        const tilesCount = a * b;
        return {
          chapterId: 'N5',
          tier: 4,
          title: "Défi Seconde : Pavage d'un rectangle par des dalles maximales",
          statement: `Une pièce rectangulaire de dimensions $L = ${Math.max(L, l)}\\text{ cm}$ et $l = ${Math.min(L, l)}\\text{ cm}$ doit être pavée entièrement avec des dalles carrées identiques les plus grandes possibles, sans découpe.\nLe côté maximal d'une dalle est le plus grand diviseur commun de $${Math.max(L, l)}$ et $${Math.min(L, l)}$, soit $${g}\\text{ cm}$.\n**Question : Combien de dalles faudra-t-il au total pour couvrir toute la pièce ?**`,
          type: 'exact',
          answer: String(tilesCount),
          hint1: `En longueur, on place $\\frac{${Math.max(L, l)}}{${g}} = ${Math.max(a, b)}$ dalles. En largeur, on place $\\frac{${Math.min(L, l)}}{${g}} = ${Math.min(a, b)}$ dalles. Multiplie les deux.`,
          solution: `1. Côté d'une dalle : $${g}\\text{ cm}$, le plus grand diviseur commun des deux dimensions.\n2. Nombre de dalles : $\\frac{${Math.max(L, l)}}{${g}} \\times \\frac{${Math.min(L, l)}}{${g}} = ${Math.max(a, b)} \\times ${Math.min(a, b)} = ${tilesCount}\\text{ dalles}$.`
        };
      } else {
        const g = this.randChoice([12, 14, 15, 18, 20, 24, 28, 30]);
        const [p1, p2] = this.randChoice([[3, 4], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [5, 6], [5, 8], [7, 8], [3, 8], [4, 9], [5, 9], [7, 9], [8, 9]]);
        const [a, b] = this.randChoice([true, false]) ? [p1, p2] : [p2, p1];
        const nRoses = a * g;
        const nTulipes = b * g;
        return {
          chapterId: 'N5',
          tier: 4,
          title: "Défi : composition de bouquets identiques",
          statement: `Un fleuriste dispose de $${nRoses}$ roses et $${nTulipes}$ tulipes. Il souhaite composer le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs.\n**Quel est le nombre maximal de bouquets qu'il peut réaliser ?**`,
          type: 'exact',
          answer: String(g),
          hint1: `Le nombre de bouquets doit diviser à la fois $${nRoses}$ et $${nTulipes}$ : cherche leur plus grand diviseur commun.`,
          solution: `Le nombre de bouquets doit diviser $${nRoses}$ et $${nTulipes}$. Or $${nRoses} = ${g} \\times ${a}$ et $${nTulipes} = ${g} \\times ${b}$, et $${a}$ et $${b}$ n'ont pas d'autre diviseur commun que $1$ : le plus grand diviseur commun est $${g}$.\nChaque bouquet contiendra alors $${a}$ roses et $${b}$ tulipes.`
        };
      }
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N5() {
      const [m, p, q] = pick([[21, 3, 7], [51, 3, 17], [57, 3, 19], [39, 3, 13], [91, 7, 13], [49, 7, 7], [33, 3, 11], [87, 3, 29]]);
      const k = pick([2, 4, 8]), e = Math.log2(k), N = k * m;
      return {
        type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${N}$ en produit de facteurs premiers.`, fausse: 2,
        lignes: [`$${N} = ${k} \\times ${m}$`, { t: `$${m}$ est un nombre premier, car il n'est pas dans les tables de $2$ et de $5$.`, c: `premier(${m}) = 1` }, { t: `La décomposition est $${N} = 2${e > 1 ? `^${e}` : ''} \\times ${m}$.`, c: `premier(${m}) = 1` }],
        pourquoi: `$${m} = ${p} \\times ${q}$ : il faut essayer **tous** les nombres premiers dont le carré ne dépasse pas $${m}$.`,
        correction: `$${N} = 2${e > 1 ? `^${e}` : ''} \\times ${p === q ? `${p}^2` : `${p} \\times ${q}`}$.`,
        demande: `Quel est le plus grand facteur premier de $${N}$ ?`, reponse: q, cible: `grandPremier(${N})`,
        indice: 'Essaie les divisions par $3$, par $7$, par $11$…', indice2: 'Critère : un nombre est divisible par $3$ si la somme de ses chiffres l\'est.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_N5(tier) {
      if (tier < 2 || tier > 3) return null;
      return tier === 2 ? ordre({
        sujet: 'On veut démontrer que la somme de trois entiers consécutifs est toujours un multiple de $3$. Les étapes sont mélangées.',
        etapes: ['On note $n$ le plus petit des trois entiers.', 'Les deux entiers suivants sont alors $n + 1$ et $n + 2$.', 'La somme des trois entiers est $n + (n + 1) + (n + 2) = 3n + 3$.', 'On factorise ce résultat par $3$ : on obtient $3(n + 1)$.', '$n + 1$ est un entier, donc la somme est bien un multiple de $3$.'],
        retenir: 'Pour démontrer qu\'un nombre est un multiple de $3$, on l\'écrit sous la forme $3 \\times$ (un entier).'
      }) : ordre({
        sujet: 'On veut démontrer que la somme de deux nombres impairs est toujours paire. Les étapes sont mélangées.',
        etapes: ['On choisit deux nombres impairs quelconques.', 'Comme ils sont impairs, ils s\'écrivent $2n + 1$ et $2p + 1$, où $n$ et $p$ sont des entiers.', 'Leur somme est $(2n + 1) + (2p + 1) = 2n + 2p + 2$.', 'On factorise cette somme par $2$ : on obtient $2(n + p + 1)$.', '$n + p + 1$ est un entier, donc la somme est un multiple de $2$ : elle est paire.'],
        retenir: 'Des exemples ne suffisent pas : le calcul littéral traite tous les nombres impairs à la fois. On prend deux lettres, car les deux nombres peuvent être différents.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N5"] = "16bca6";
