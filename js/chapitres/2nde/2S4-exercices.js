// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2S4_py(lines) {
    return '\n```python\n' + lines.join('\n') + '\n```\n';
  },
_2S4_n(v) {
    return `$${Number.isInteger(v) ? v : this.dec(v, 6)}$`;
  },
_2S4_c(s) {
    return '`' + s + '`';
  },
_2S4_r(a, b) {
    return 'Remplacer `' + a + '` par `' + b + '`';
  },
_2S4_w(tier, title, skill, statement, ans, wrongs, h1, h2, sol) {
    return this._xa('keep', '2S4', tier, title, skill, statement, ans, wrongs, h1, h2, sol);
  },
_2S4_st(goal, exp, question, lines) {
    return `On veut ${goal}. Le programme doit afficher ${exp}.\n${question}${this._2S4_py(lines)}`;
  },
_2S4_ste(goal, exp, defect, lines) {
    return `Ce programme doit ${goal}. Il doit afficher ${exp}, mais ${defect}.\nQuelle correction faut-il faire ?${this._2S4_py(lines)}`;
  },
_x2S4type() {
    const C = (s) => this._2S4_c(s);
    const ty = ['int', 'float', 'str', 'bool'];
    if (Math.random() < 0.35) {
      const [txt, t, why] = this.randChoice([
        ['le nombre d\'élèves d\'une classe', 'int', 'c\'est un nombre entier'],
        ['le nombre de buts marqués pendant un match', 'int', 'c\'est un nombre entier'],
        ['le nombre de pages d\'un livre', 'int', 'c\'est un nombre entier'],
        ['la taille d\'une personne en mètres', 'float', 'c\'est un nombre à virgule, comme $1{,}72$'],
        ['le prix d\'un article en euros et en centimes', 'float', 'c\'est un nombre à virgule, comme $12{,}90$'],
        ['une température mesurée au dixième de degré', 'float', 'c\'est un nombre à virgule, comme $18{,}5$'],
        ['le prénom d\'un élève', 'str', 'c\'est du texte'],
        ['le titre d\'un film', 'str', 'c\'est du texte'],
        ['le nom d\'une ville', 'str', 'c\'est du texte'],
        ['le fait qu\'un nombre soit pair ou non', 'bool', 'la réponse est vraie ou fausse'],
        ['le fait qu\'un élève soit présent ou absent', 'bool', 'il n\'y a que deux réponses possibles, vrai ou faux'],
        ['le résultat d\'un test d\'égalité entre deux nombres', 'bool', 'un test vaut `True` ou `False`']
      ]);
      return this._2S4_w(1, 'Choisir un type', 'Choisir le type adapté à une donnée',
        `Quel type de variable convient pour stocker ${txt} ?`,
        C(t), ty.filter((x) => x !== t).map(C),
        'Demande-toi quelle sorte de valeur il faut conserver : un entier, un nombre à virgule, du texte, ou une réponse vrai ou faux.',
        'Un entier s\'écrit sans point, un texte se met entre guillemets, et seuls `True` et `False` sont des booléens.',
        `Pour stocker ${txt}, on choisit le type ${C(t)} : ${why}.`
      );
    }
    const a = this.randInt(2, 30);
    const b = this.randChoice([2, 3, 4, 5]);
    const d = this.randInt(1, 9);
    const LIT = 'Regarde la façon dont la valeur est écrite : avec des guillemets ? avec un point ?';
    const OP = '`/` donne toujours un flottant ; `//`, `%` et `**` entre deux entiers donnent un entier.';
    const CMP = 'Une comparaison ne vaut qu\'une de ces deux valeurs : `True` ou `False`.';
    const [code, t, why, h2] = this.randChoice([
      [`x = ${a}`, 'int', 'la valeur est écrite sans point ni guillemets', LIT],
      [`x = -${a}`, 'int', 'la valeur est un nombre entier négatif, sans point', LIT],
      [`x = ${a}.${d}`, 'float', 'la valeur est écrite avec un point', LIT],
      [`x = "${a}"`, 'str', 'les guillemets en font une chaîne, même si elle ne contient que des chiffres', LIT],
      ['x = "Bonjour"', 'str', 'la valeur est écrite entre guillemets', LIT],
      ['x = True', 'bool', '`True` est l\'une des deux valeurs booléennes', CMP],
      ['x = False', 'bool', '`False` est l\'une des deux valeurs booléennes', CMP],
      [`x = ${a} < ${a + b}`, 'bool', 'une comparaison vaut `True` ou `False`', CMP],
      [`x = ${a} == ${a + b}`, 'bool', 'un test d\'égalité vaut `True` ou `False`', CMP],
      [`x = ${a * b} / ${b}`, 'float', '`/` donne toujours un flottant, même lorsque la division tombe juste', OP],
      [`x = ${a} // ${b}`, 'int', '`//` entre deux entiers donne un entier', OP],
      [`x = ${a} % ${b}`, 'int', '`%` entre deux entiers donne un entier', OP],
      [`x = ${b} ** 3`, 'int', '`**` entre deux entiers (exposant positif) donne un entier', OP],
      [`x = ${a}.${d} * 2`, 'float', 'un calcul avec un flottant donne un flottant', OP]
    ]);
    return this._2S4_w(1, 'Déterminer un type', 'Déterminer le type d\'une variable',
      `Quel est le type de la variable \`x\` après l'instruction suivante ?${this._2S4_py([code])}`,
      C(t), ty.filter((x) => x !== t).map(C),
      'Le type de `x` est celui de la valeur rangée à droite du signe `=`.',
      h2,
      `Après \`${code}\`, la variable \`x\` est de type ${C(t)} : ${why}.`
    );
  },
_x2S4aff() {
    const N = (v) => this._2S4_n(v);
    const C = (s) => this._2S4_c(s);
    const k = this.randInt(2, 9);
    const base = this.randInt(3, 40);
    const sq = this.randInt(3, 12);
    const [t, coef, dx] = this.randChoice([[5, '1.05', '0.05'], [10, '1.1', '0.1'], [20, '1.2', '0.2'], [25, '1.25', '0.25'], [50, '1.5', '0.5']]);
    let p = 20 * this.randInt(1, 10);
    while (p * parseFloat(coef) !== p * (100 + t) / 100) p = 20 * this.randInt(1, 10);
    const a1 = 2 * this.randInt(2, 9);
    const b1 = 2 * this.randInt(2, 9) + 1;
    const dv = this.randChoice([2, 3, 4, 5, 7]);
    const qt = this.randInt(dv + 1, dv + 6);
    const rt = this.randInt(1, dv - 1);
    const dd = dv * qt + rt;
    const prec = 'Sans parenthèses, `/` serait calculé avant `+`.';
    const S = [
      { goal: `ajouter ${k} au contenu de \`score\``, init: [`score = ${base}`], v: 'score', ans: `score = score + ${k}`, exp: base + k, wr: [`score + ${k} = score`, `score == score + ${k}`, `score + ${k}`] },
      { goal: 'doubler le contenu de `prix`', init: [`prix = ${base}`], v: 'prix', ans: 'prix = 2 * prix', exp: 2 * base, wr: ['2 * prix = prix', 'prix == 2 * prix', '2 * prix'] },
      { goal: `augmenter de $${t}\\,\\%$ le contenu de \`prix\``, init: [`prix = ${p}`], v: 'prix', ans: `prix = prix * ${coef}`, exp: p * (100 + t) / 100, expT: `$${p * (100 + t) / 100}{,}0$`, wr: [`prix = prix + ${dx}`, `prix = ${dx} * prix`, `prix == prix * ${coef}`], note: `Augmenter de $${t}\\,\\%$ revient à multiplier par $${coef.replace('.', '{,}')}$.` },
      { goal: 'ajouter 1 au compteur `n`', init: [`n = ${base}`], v: 'n', ans: 'n = n + 1', exp: base + 1, wr: ['n + 1 = n', 'n == n + 1', 'n = 1'] },
      { goal: 'ranger dans `moy` la moyenne de `a` et de `b`', init: [`a = ${a1}`, `b = ${b1}`], v: 'moy', ans: 'moy = (a + b) / 2', exp: (a1 + b1) / 2, wr: ['moy = a + b / 2', '(a + b) / 2 = moy', 'moy == (a + b) / 2'], note: prec },
      { goal: 'élever au carré le contenu de `x`', init: [`x = ${sq}`], v: 'x', ans: 'x = x ** 2', exp: sq * sq, wr: ['x = x * 2', 'x ** 2 = x', 'x == x ** 2'], note: '`**` est la puissance, `*` la multiplication.' },
      { goal: 'ranger dans `q` le quotient entier de `a` par `b`', init: [`a = ${dd}`, `b = ${dv}`], v: 'q', ans: 'q = a // b', exp: qt, wr: ['q = a / b', 'q = a % b', 'q == a // b'], note: '`//` donne le quotient entier et `%` le reste.' },
      { goal: 'ranger dans `r` le reste de la division euclidienne de `a` par `b`', init: [`a = ${dd}`, `b = ${dv}`], v: 'r', ans: 'r = a % b', exp: rt, wr: ['r = a // b', 'r = a / b', 'r == a % b'], note: '`//` donne le quotient entier et `%` le reste.' }
    ];
    const s = this.randChoice(S);
    const et = s.expT || N(s.exp);
    return this._2S4_w(1, 'Écrire une affectation', 'Écrire une instruction d\'affectation',
      this._2S4_st(s.goal, et, 'Par quelle instruction faut-il remplacer `___` ?', [...s.init, '___', `print(${s.v})`]),
      C(s.ans), s.wr.map(C),
      'Une affectation s\'écrit `variable = expression` : la variable qui reçoit la valeur est **à gauche** du signe `=`.',
      'Le signe `==` compare sans rien ranger, et un calcul écrit seul n\'est rangé nulle part.',
      `Il faut calculer la nouvelle valeur puis la ranger dans \`${s.v}\` : ${C(s.ans)}. ${s.note ? `${s.note} ` : ''}Le programme affiche alors ${et}.`
    );
  },
_x2S4err1() {
    const N = (v) => this._2S4_n(v);
    const R = (a, b) => this._2S4_r(a, b);
    const v = this.randInt(2, 30);
    const k = this.randInt(2, 9);
    const base = this.randInt(3, 40);
    const a = this.randInt(1, 9);
    const b = this.randChoice([1, 2, 3, 4, 6, 7, 8, 9]);
    const age = this.randInt(11, 19);
    const SYN = 'il provoque une erreur';
    const S = [
      { goal: `tester si \`x\` vaut ${v}`, exp: '« Égal »', defect: SYN,
        lines: [`x = ${v}`, `if x = ${v}:`, '    print("Égal")', 'else:', '    print("Différent")'],
        ans: R(`if x = ${v}:`, `if x == ${v}:`),
        wr: [R(`if x = ${v}:`, `if x = ${v}`), R(`if x = ${v}:`, `if x === ${v}:`), R(`if x = ${v}:`, `if x != ${v}:`)],
        h2: 'Dans un test, on compare : quel opérateur compare deux valeurs ?',
        sol: `\`=\` est l'affectation : pour tester une égalité il faut \`==\`, soit \`if x == ${v}:\`, sans oublier les deux-points.` },
      { goal: `tester si \`x\` dépasse ${k}`, exp: '« Grand »', defect: SYN,
        lines: [`x = ${k + v}`, `if x > ${k}`, '    print("Grand")'],
        ans: R(`if x > ${k}`, `if x > ${k}:`),
        wr: [R(`if x > ${k}`, `if x > ${k};`), R(`if x > ${k}`, `if x > ${k} then:`), R(`if x > ${k}`, `if: x > ${k}`)],
        h2: 'Regarde la fin de la ligne qui contient le test.',
        sol: `La ligne d'un test se termine par \`:\`. Il faut écrire \`if x > ${k}:\`.` },
      { goal: `calculer le double de $${a}{,}${b}$`, exp: N((2 * (10 * a + b)) / 10), defect: 'il n\'affiche pas ce résultat',
        lines: [`x = ${a},${b}`, 'print(2 * x)'],
        ans: R(`x = ${a},${b}`, `x = ${a}.${b}`),
        wr: [R(`x = ${a},${b}`, `x = "${a},${b}"`), R(`x = ${a},${b}`, `x = ${a};${b}`), R(`x = ${a},${b}`, `x == ${a}.${b}`)],
        h2: 'Comment écrit-on un nombre à virgule en Python ?',
        sol: `En Python, un nombre décimal s'écrit avec un **point** : \`x = ${a}.${b}\`. Avec une virgule, \`x\` ne contient pas le nombre $${a}{,}${b}$, et avec des guillemets ce serait du texte.` },
      { goal: `ajouter ${k} au contenu de \`s\``, exp: N(base + k), defect: SYN,
        lines: [`s = ${base}`, `s + ${k} = s`, 'print(s)'],
        ans: R(`s + ${k} = s`, `s = s + ${k}`),
        wr: [R(`s + ${k} = s`, `s == s + ${k}`), R(`s + ${k} = s`, `s + ${k} == s`), R(`s + ${k} = s`, `s = ${k}`)],
        h2: 'Quelle variable doit recevoir la nouvelle valeur ? Elle se place à gauche de `=`.',
        sol: `La variable qui reçoit la valeur se place à gauche du signe \`=\` : il faut écrire \`s = s + ${k}\`.` },
      { goal: 'calculer l\'âge qu\'aura une personne l\'an prochain', exp: N(age + 1), defect: SYN,
        lines: [`age = "${age}"`, 'print(age + 1)'],
        ans: R(`age = "${age}"`, `age = ${age}`),
        wr: [R(`age = "${age}"`, `age = "${age + 1}"`), R('print(age + 1)', 'print(age + "1")'), R(`age = "${age}"`, `age == ${age}`)],
        h2: 'Quel est le type de `age` ? Peut-on lui ajouter un entier ?',
        sol: `\`"${age}"\` est une chaîne de caractères : on ne peut pas lui ajouter un entier. Il faut ranger le nombre lui-même : \`age = ${age}\`.` }
    ];
    const s = this.randChoice(S);
    return this._2S4_w(1, 'Corriger une erreur', 'Repérer et corriger une erreur dans un programme',
      this._2S4_ste(s.goal, s.exp, s.defect, s.lines),
      s.ans, s.wr,
      'Lis le programme ligne par ligne et demande-toi ce que Python attend à chaque ligne.',
      s.h2,
      `${s.sol} Le programme affiche alors ${s.exp}.`
    );
  },
_x2S4rng() {
    const N = (v) => this._2S4_n(v);
    const H1 = {
      'Compléter un range': '`range(a, b)` s\'arrête à `b - 1` : la borne de droite est **exclue**.',
      'Nombre de tours d\'une boucle': '`range(p)` fait exactement `p` tours, la variable allant de $0$ à $p - 1$.',
      'Choisir le pas d\'un range': '`range(a, b, p)` part de `a` et ajoute `p` à chaque tour.'
    };
    const Q = 'Par quel nombre faut-il remplacer `___` ?';
    const kind = this.randInt(0, 3);
    const mk = (title, skill, goal, exp, lines, ans, wr, h2, sol) => this.makeMcq('2S4', 2, title, skill,
      this._2S4_st(goal, N(exp), Q, lines), N(ans), wr.map(N), H1[title], h2, `${sol} Le programme affiche ${N(exp)}.`);
    if (kind === 0) {
      const n = this.randInt(5, 15);
      return mk('Compléter un range', 'Choisir les bornes d\'une boucle bornée',
        `calculer la somme des entiers de 1 à ${n}`, n * (n + 1) / 2,
        ['s = 0', 'for i in range(1, ___):', '    s = s + i', 'print(s)'], n + 1, [n, n - 1, n + 2],
        `Le dernier entier à ajouter est ${n}.`,
        `La borne de droite étant exclue, il faut \`range(1, ${n + 1})\` pour que \`i\` aille jusqu'à ${n}.`);
    }
    if (kind === 1) {
      const m = this.randInt(3, 9);
      const c = this.randChoice([2, 3]);
      return mk('Nombre de tours d\'une boucle', 'Choisir le nombre de répétitions d\'une boucle bornée',
        `multiplier ${m} fois de suite \`x\` par ${c}, en partant de 1`, c ** m,
        ['x = 1', 'for k in range(___):', `    x = ${c} * x`, 'print(x)'], m, [m + 1, m - 1, 2 * m],
        'Chaque tour de boucle effectue une seule multiplication.',
        `\`range(${m})\` fait exactement ${m} tours, donc ${m} multiplications par ${c}.`);
    }
    if (kind === 2) {
      const a = this.randInt(2, 8);
      const b = a + this.randInt(3, 7);
      let s = 0;
      for (let i = a; i <= b; i++) s += i;
      return mk('Compléter un range', 'Choisir les bornes d\'une boucle bornée',
        `calculer la somme des entiers de ${a} à ${b}`, s,
        ['s = 0', `for i in range(${a}, ___):`, '    s = s + i', 'print(s)'], b + 1, [b, b - 1, b + 2],
        `La boucle doit encore s'exécuter pour \`i\` égal à ${b}.`,
        `La borne de droite étant exclue, il faut \`range(${a}, ${b + 1})\` pour que \`i\` aille jusqu'à ${b}.`);
    }
    const sum = (M, p) => { let s = 0; for (let i = 0; i < M; i += p) s += i; return s; };
    let d; let M;
    do {
      d = this.randInt(3, 7);
      M = d * this.randInt(3, 8) + this.randInt(1, d - 1);
    } while (Array.from({ length: M }, (_, i) => i + 1).some((p) => p !== d && sum(M, p) === sum(M, d)));
    return mk('Choisir le pas d\'un range', 'Choisir le pas d\'une boucle bornée',
      `calculer la somme des multiples de ${d} strictement inférieurs à ${M}`, sum(M, d),
      ['s = 0', `for i in range(0, ${M}, ___):`, '    s = s + i', 'print(s)'], d, [d - 1, d + 1, 2 * d],
      `Quel est l'écart entre deux multiples consécutifs de ${d} ?`,
      `Pour parcourir les multiples de ${d}, \`i\` doit avancer de ${d} en ${d} : le pas vaut ${d}.`);
  },
_x2S4cnd() {
    const C = (s) => this._2S4_c(s);
    const N = (v) => this._2S4_n(v);
    const kind = this.randInt(0, 5);
    const [k0, m] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
    const d = this.randChoice([3, 4, 5, 6, 7]);
    const fl = Math.floor;
    const S = [
      { txt: 'pairs', ans: ['i % 2 == 0', (i) => i % 2 === 0], wr: [['i % 2 == 1', (i) => i % 2 === 1], ['i // 2 == 0', (i) => fl(i / 2) === 0], ['i / 2 == 0', () => false]] },
      { txt: 'impairs', ans: ['i % 2 == 1', (i) => i % 2 === 1], wr: [['i % 2 == 0', (i) => i % 2 === 0], ['i // 2 == 1', (i) => fl(i / 2) === 1], ['i == 1', (i) => i === 1]] },
      { txt: `multiples de ${d}`, ans: [`i % ${d} == 0`, (i) => i % d === 0], wr: [[`i % ${d} != 0`, (i) => i % d !== 0], [`i // ${d} == 0`, (i) => fl(i / d) === 0], [`i == ${d}`, (i) => i === d]] },
      { txt: `multiples à la fois de ${k0} et de ${m}`, ans: [`i % ${k0} == 0 and i % ${m} == 0`, (i) => i % k0 === 0 && i % m === 0], wr: [[`i % ${k0} == 0 or i % ${m} == 0`, (i) => i % k0 === 0 || i % m === 0], [`i % ${k0} == 0 and i % ${m} != 0`, (i) => i % k0 === 0 && i % m !== 0], [`i % ${k0} != 0 and i % ${m} != 0`, (i) => i % k0 !== 0 && i % m !== 0]] },
      { txt: `multiples de ${k0} ou de ${m}`, ans: [`i % ${k0} == 0 or i % ${m} == 0`, (i) => i % k0 === 0 || i % m === 0], wr: [[`i % ${k0} == 0 and i % ${m} == 0`, (i) => i % k0 === 0 && i % m === 0], [`i % ${k0} == 0 or i % ${m} != 0`, (i) => i % k0 === 0 || i % m !== 0], [`i % ${k0} != 0 or i % ${m} != 0`, (i) => i % k0 !== 0 || i % m !== 0]] },
      { txt: `qui ne sont pas multiples de ${d}`, ans: [`i % ${d} != 0`, (i) => i % d !== 0], wr: [[`i % ${d} == 0`, (i) => i % d === 0], [`i // ${d} != 0`, (i) => fl(i / d) !== 0], [`i != ${d}`, (i) => i !== d]] }
    ];
    const s = S[kind];
    const cnt = (N0, f) => { let c = 0; for (let i = 1; i <= N0; i++) if (f(i)) c++; return c; };
    let N0; let c;
    do {
      N0 = this.randInt(20, 60);
      c = cnt(N0, s.ans[1]);
    } while (s.wr.some(([, f]) => cnt(N0, f) === c));
    return this._2S4_w(2, 'Écrire une condition', 'Écrire la condition d\'une instruction if',
      this._2S4_st(`compter les entiers de 1 à ${N0} ${kind === 5 ? '' : 'qui sont '}${s.txt}`, N(c), 'Quelle condition faut-il écrire à la place de `___` ?',
        ['c = 0', `for i in range(1, ${N0 + 1}):`, '    if ___:', '        c = c + 1', 'print(c)']),
      C(s.ans[0]), s.wr.map((w) => C(w[0])),
      '`i % d` est le reste de la division de `i` par `d` : `i` est multiple de `d` lorsque ce reste est nul.',
      kind === 3 || kind === 4 ? 'Faut-il que les deux conditions soient vraies, ou qu\'au moins l\'une le soit ?' : 'Le quotient entier `//` ne renseigne pas sur la divisibilité ; c\'est le reste qu\'il faut tester.',
      `La condition à écrire est ${C(s.ans[0])}. Il y a ${c} entiers de 1 à ${N0} qui la vérifient : le programme affiche ${N(c)}.`
    );
  },
_x2S4acc() {
    const C = (s) => this._2S4_c(s);
    const N = (v) => this._2S4_n(v);
    const kind = this.randInt(0, 2);
    if (kind === 1) {
      const n = this.randInt(3, 6);
      let p = 1;
      for (let i = 2; i <= n; i++) p *= i;
      return this.makeMcq('2S4', 2, 'Initialiser un produit', 'Initialiser une variable avant une boucle',
        this._2S4_st(`calculer le produit des entiers de 1 à ${n}`, N(p), 'Par quel nombre faut-il remplacer `___` ?',
          ['p = ___', `for i in range(1, ${n + 1}):`, '    p = p * i', 'print(p)']),
        N(1), [N(0), N(n), N(2)],
        'La variable `p` est multipliée à chaque tour : quelle valeur de départ ne modifie pas le produit ?',
        'Si `p` valait $0$ au départ, que vaudrait-il à la fin ?',
        `Il faut partir de $1$, qui ne change pas un produit : $1 \\times ${Array.from({ length: n }, (_, i) => i + 1).join(' \\times ')} = ${p}$. Avec $0$, le produit resterait nul. Le programme affiche ${N(p)}.`
      );
    }
    const n = kind === 0 ? this.randInt(5, 12) : this.randInt(3, 7);
    const ans = kind === 0 ? 's = s + i' : 's = s + i ** 2';
    const wr = kind === 0 ? ['s = i', 's + i', 's = s * i'] : ['s = s + 2 * i', 's = i ** 2', 's + i ** 2'];
    let s = 0;
    for (let i = 1; i <= n; i++) s += kind === 0 ? i : i * i;
    return this._2S4_w(2, 'Écrire l\'accumulateur', 'Écrire l\'instruction d\'une boucle d\'accumulation',
      this._2S4_st(`calculer la somme ${kind === 0 ? `des entiers de 1 à ${n}` : `des carrés des entiers de 1 à ${n}`}`, N(s), 'Quelle instruction faut-il écrire à la place de `___` ?',
        ['s = 0', `for i in range(1, ${n + 1}):`, '    ___', 'print(s)']),
      C(ans), wr.map(C),
      'À chaque tour, on ajoute un nouveau terme à ce qui a déjà été accumulé dans `s`.',
      kind === 0 ? 'La valeur actuelle de `s` doit être conservée : elle apparaît à droite du signe `=`.' : 'Le terme à ajouter est le carré de `i` : en Python, la puissance s\'écrit `**`.',
      `L'accumulateur doit garder l'ancienne valeur de \`s\` et lui ajouter le nouveau terme : ${C(ans)}. On obtient $s = ${Array.from({ length: n }, (_, i) => (kind === 0 ? i + 1 : (i + 1) * (i + 1))).join(' + ')} = ${s}$ : le programme affiche ${N(s)}.`
    );
  },
_x2S4err2() {
    const N = (v) => this._2S4_n(v);
    const R = (a, b) => this._2S4_r(a, b);
    const kind = this.randInt(0, 3);
    const H1 = 'Fais tourner mentalement le programme sur les deux premiers tours de boucle.';
    const n = kind === 3 ? this.randInt(4, 6) : this.randInt(6, 12);
    const sum = n * (n + 1) / 2;
    const DEF = 'il affiche un autre résultat';
    let s;
    if (kind === 0) {
      s = { goal: `calculer la somme des entiers de 1 à ${n}`, exp: sum, defect: DEF,
        lines: ['s = 0', `for i in range(1, ${n}):`, '    s = s + i', 'print(s)'],
        ans: R(`for i in range(1, ${n}):`, `for i in range(1, ${n + 1}):`),
        wr: [R(`for i in range(1, ${n}):`, `for i in range(0, ${n}):`), R(`for i in range(1, ${n}):`, `for i in range(2, ${n + 1}):`), R(`for i in range(1, ${n}):`, `for i in range(1, ${n - 1}):`)],
        h2: 'Quelle est la dernière valeur prise par `i` ?',
        sol: `\`range(1, ${n})\` s'arrête à ${n - 1} : la borne de droite est exclue. Il faut \`range(1, ${n + 1})\`.` };
    } else if (kind === 1) {
      s = { goal: `calculer la somme des entiers de 1 à ${n}`, exp: sum, defect: DEF,
        lines: [`for i in range(1, ${n + 1}):`, '    s = 0', '    s = s + i', 'print(s)'],
        ans: 'Placer `s = 0` avant la boucle',
        wr: ['Placer `s = 0` après la boucle', R('s = 0', 's = 1'), R('s = s + i', 's = s * i')],
        h2: 'Que devient la valeur de `s` au début de chaque tour ?',
        sol: `\`s = 0\` est exécutée à chaque tour : \`s\` est remise à zéro et, à la fin, ne contient que ${n}. L'initialisation doit se faire une seule fois, **avant** la boucle.` };
    } else if (kind === 2) {
      s = { goal: `calculer la somme des entiers de 1 à ${n} et afficher seulement le résultat final`, exp: sum, defect: 'il affiche une valeur à chaque tour',
        lines: ['s = 0', `for i in range(1, ${n + 1}):`, '    s = s + i', '    print(s)'],
        ans: 'Décaler `print(s)` d\'un niveau vers la gauche',
        wr: ['Décaler `s = s + i` d\'un niveau vers la gauche', 'Placer `print(s)` avant la boucle', R('s = s + i', 's = s * i')],
        h2: 'Une instruction indentée sous `for` est répétée à chaque tour.',
        sol: '`print(s)` est indentée : elle fait partie de la boucle et s\'exécute à chaque tour. En la décalant d\'un niveau vers la gauche, elle n\'est exécutée qu\'une fois, après la boucle.' };
    } else {
      let p = 1;
      for (let i = 2; i <= n; i++) p *= i;
      s = { goal: `calculer le produit des entiers de 1 à ${n}`, exp: p, defect: 'il affiche $0$',
        lines: ['p = 0', `for i in range(1, ${n + 1}):`, '    p = p * i', 'print(p)'],
        ans: R('p = 0', 'p = 1'),
        wr: [R('p = p * i', 'p = p + i'), R('p = 0', 'p = -1'), R(`for i in range(1, ${n + 1}):`, `for i in range(0, ${n + 1}):`)],
        h2: 'Que vaut `p` après le premier tour ?',
        sol: 'En partant de $0$, le produit reste nul à chaque tour. Il faut initialiser à $1$, qui ne modifie pas un produit.' };
    }
    return this._2S4_w(2, 'Corriger une boucle', 'Corriger une erreur dans une boucle bornée',
      this._2S4_ste(s.goal, N(s.exp), s.defect, s.lines),
      s.ans, s.wr, H1, s.h2, `${s.sol} Le programme affiche alors ${N(s.exp)}.`
    );
  },
_x2S4sl() {
    const C = (s) => this._2S4_c(s);
    const N = (v) => this._2S4_n(v);
    const kind = this.randInt(0, 2);
    const strict = Math.random() < 0.5;
    const m = this.randInt(4, 10);
    const TH = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
    let v; let v0; let S; let upd; let ctx; let unit; let reach;
    if (kind === 0) {
      v = 'c'; v0 = 10 * this.randInt(2, 30);
      const r = this.randChoice([5, 10, 15, 20, 25, 50]);
      S = v0 + r * m; upd = `c = c + ${r}`; unit = 'années';
      ctx = `Un capital de $${v0}$ euros augmente de $${r}$ euros par an`;
      reach = strict ? `dépasse strictement $${TH(S)}$ euros` : `atteigne ou dépasse $${TH(S)}$ euros`;
    } else if (kind === 1) {
      v = 'p'; v0 = this.randChoice([3, 5, 10, 25, 50, 100]);
      S = v0 * 2 ** m; upd = 'p = 2 * p'; unit = 'heures';
      ctx = `Une population de $${v0}$ individus double chaque heure`;
      reach = strict ? `dépasse strictement $${TH(S)}$ individus` : `atteigne ou dépasse $${TH(S)}$ individus`;
    } else {
      v = 't'; S = this.randInt(1, 30);
      const r = this.randInt(2, 9);
      v0 = S + r * m; upd = `t = t - ${r}`; unit = 'minutes';
      ctx = `La température d'un liquide vaut $${v0}$ °C et baisse de $${r}$ °C par minute`;
      reach = strict ? `passe strictement sous $${S}$ °C` : `atteigne $${S}$ °C ou moins`;
    }
    const inc = kind !== 2;
    const ans = inc ? `${v} ${strict ? '<=' : '<'} ${S}` : `${v} ${strict ? '>=' : '>'} ${S}`;
    const other = inc ? `${v} ${strict ? '<' : '<='} ${S}` : `${v} ${strict ? '>' : '>='} ${S}`;
    const wr = inc ? [other, `${v} > ${S}`, `${v} >= ${S}`] : [other, `${v} < ${S}`, `${v} <= ${S}`];
    const exp = strict ? m + 1 : m;
    return this._2S4_w(3, 'Écrire la condition d\'un while', 'Écrire la condition d\'une boucle non bornée',
      `${ctx}. Le programme doit donner le nombre ${unit === 'minutes' ? 'de minutes' : `d'${unit}`} nécessaires pour que cette grandeur ${reach}. Il doit afficher ${N(exp)}.\nQuelle condition faut-il écrire à la place de \`___\` ?${this._2S4_py([`${v} = ${v0}`, 'n = 0', 'while ___:', `    ${upd}`, '    n = n + 1', 'print(n)'])}`,
      C(ans), wr.map(C),
      'La condition écrite après `while` est celle pour **continuer**, pas celle pour s\'arrêter.',
      `Que doit faire la boucle lorsque \`${v}\` vaut exactement $${TH(S)}$ : continuer ou s'arrêter ?`,
      `Après ${m} tours, \`${v}\` vaut exactement $${TH(S)}$. ${strict ? `La grandeur n'a pas encore franchi le seuil : la boucle doit continuer, donc la condition contient l'égalité.` : `La grandeur a atteint le seuil : la boucle doit s'arrêter, donc la condition est stricte.`} On écrit ${C(ans)} et le programme affiche ${N(exp)}.`
    );
  },
_x2S4upd() {
    const C = (s) => this._2S4_c(s);
    const N = (v) => this._2S4_n(v);
    const kind = this.randInt(0, 2);
    if (kind === 1) {
      const x = this.randInt(100, 99999);
      const exp = String(x).length;
      return this._2S4_w(3, 'Compléter une boucle while', 'Écrire l\'instruction qui fait progresser une boucle',
        this._2S4_st(`compter le nombre de chiffres de l'entier ${x}`, N(exp), 'Quelle instruction faut-il écrire à la place de `___` ?',
          [`x = ${x}`, 'c = 0', 'while x > 0:', '    ___', '    c = c + 1', 'print(c)']),
        C('x = x // 10'), ['x = x - 10', 'x = x // 2', 'x = x / 10'].map(C),
        'À chaque tour, il faut supprimer un chiffre de `x`.',
        'Le quotient entier par $10$ retire le chiffre des unités ; la division décimale `/`, elle, n\'en retire aucun.',
        `\`x // 10\` supprime le chiffre des unités : au bout de ${exp} tours, \`x\` vaut $0$ et la boucle s'arrête. Le programme affiche ${N(exp)}.`
      );
    }
    const sim = (f, s0, stop) => { let u = s0; let n = 0; while (!stop(u, n) && n < 5000) { n++; u = f(u, n); } return n; };
    if (kind === 0) {
      const q = this.randChoice([2, 3]);
      let p0; let S; let exp;
      const bad = [(u) => u + q, (u, h) => q * (h - 1), (u) => u ** q];
      do {
        p0 = this.randInt(2, 9);
        S = this.randInt(50, 900);
        exp = sim((u) => q * u, p0, (u) => u >= S);
      } while (bad.some((f) => sim(f, p0, (u) => u >= S) === exp));
      return this._2S4_w(3, 'Compléter une boucle while', 'Écrire l\'instruction qui fait progresser une boucle',
        this._2S4_st(`déterminer au bout de combien d'heures une population de ${p0} individus, multipliée par ${q} chaque heure, atteint au moins ${S} individus`, N(exp), 'Quelle instruction faut-il écrire à la place de `___` ?',
          [`p = ${p0}`, 'h = 0', `while p < ${S}:`, '    ___', '    h = h + 1', 'print(h)']),
        C(`p = ${q} * p`), [`p = p + ${q}`, `p = ${q} * h`, `p = p ** ${q}`].map(C),
        'Chaque tour de boucle correspond à une heure : comment la population évolue-t-elle en une heure ?',
        `La nouvelle population se calcule à partir de l'ancienne, avec une multiplication par ${q}.`,
        `En une heure, la population est multipliée par ${q} : \`p = ${q} * p\`. La condition devient fausse au bout de ${exp} tours : le programme affiche ${N(exp)}.`
      );
    }
    let S; let exp;
    const bad = [(u, k) => k, (u) => u + 1, (u, k) => u + 2 * k];
    do {
      S = this.randInt(20, 300);
      exp = sim((u, k) => u + k, 0, (u) => u >= S);
    } while (bad.some((f) => sim(f, 0, (u) => u >= S) === exp));
    return this._2S4_w(3, 'Compléter une boucle while', 'Écrire l\'instruction qui fait progresser une boucle',
      this._2S4_st(`trouver le plus petit entier $k$ tel que $1 + 2 + \\dots + k$ atteigne au moins ${S}`, N(exp), 'Quelle instruction faut-il écrire à la place de `___` ?',
        ['s = 0', 'k = 0', `while s < ${S}:`, '    k = k + 1', '    ___', 'print(k)']),
      C('s = s + k'), ['s = k', 's = s + 1', 's = s + 2 * k'].map(C),
      'La variable `s` doit contenir à chaque tour la somme $1 + 2 + \\dots + k$.',
      'Il faut ajouter à `s` le nouvel entier `k`, sans perdre ce qui a déjà été accumulé.',
      `À chaque tour, on ajoute \`k\` à la somme déjà calculée : \`s = s + k\`. La somme atteint ${S} pour \`k = ${exp}\` : le programme affiche ${N(exp)}.`
    );
  },
_x2S4boucle() {
    const FOR_OK = 'Une boucle bornée `for`, car on connaît à l\'avance le nombre de répétitions';
    const WHILE_OK = 'Une boucle non bornée `while`, car on ne connaît pas à l\'avance le nombre de répétitions';
    const FOR_KO = 'Une boucle bornée `for`, car on ne connaît pas à l\'avance le nombre de répétitions';
    const WHILE_KO = 'Une boucle non bornée `while`, car on connaît à l\'avance le nombre de répétitions';
    const [txt, isFor] = this.randChoice([
      ['afficher la table de multiplication de $7$, de $7 \\times 1$ à $7 \\times 10$', true],
      ['calculer la somme des $50$ premiers entiers', true],
      ['simuler $100$ lancers d\'un dé', true],
      ['calculer l\'évolution d\'un capital sur $12$ mois', true],
      ['afficher les carrés des entiers de $1$ à $20$', true],
      ['compter les multiples de $7$ parmi les entiers de $1$ à $1\\,000$', true],
      ['déterminer au bout de combien d\'années un capital dépasse $2\\,000$ euros', false],
      ['lancer un dé jusqu\'à obtenir un $6$', false],
      ['trouver le plus petit entier $n$ tel que $2^n$ dépasse $1\\,000$', false],
      ['diviser un entier par $2$ jusqu\'à obtenir $0$', false],
      ['retirer de l\'eau d\'une cuve, par seaux de $15$ L, jusqu\'à ce qu\'elle soit vide', false],
      ['redemander un mot de passe tant qu\'il est faux', false]
    ]);
    return this._2S4_w(3, 'Choisir sa boucle', 'Choisir entre une boucle bornée et une boucle non bornée',
      `On veut écrire un programme pour ${txt}. Quelle boucle est la plus adaptée ?`,
      isFor ? FOR_OK : WHILE_OK, isFor ? [WHILE_OK, FOR_KO, WHILE_KO] : [FOR_OK, FOR_KO, WHILE_KO],
      'Demande-toi si le nombre de tours est connu avant de lancer le programme.',
      'Une répétition jusqu\'à ce qu\'une condition soit réalisée n\'a pas un nombre de tours fixé d\'avance.',
      isFor
        ? 'Le nombre de répétitions est connu dès le départ : on choisit une boucle bornée `for`.'
        : 'On répète tant qu\'une condition est vraie, sans savoir à l\'avance combien de fois : on choisit une boucle non bornée `while`.'
    );
  },
_x2S4err3() {
    const N = (v) => this._2S4_n(v);
    const R = (a, b) => this._2S4_r(a, b);
    const kind = this.randInt(0, 2);
    const c0 = 10 * this.randInt(2, 30);
    const r = this.randChoice([5, 10, 20, 25]);
    const m = this.randInt(4, 10);
    const S = c0 + r * m;
    const W0 = `while c > ${S}:`;
    const W1 = `while c < ${S}:`;
    const H1 = 'Fais tourner mentalement le programme : la boucle démarre-t-elle ? s\'arrête-t-elle ?';
    let s;
    if (kind === 0) {
      s = { goal: `compter les années nécessaires pour qu'un capital de ${c0} euros, augmentant de ${r} euros par an, dépasse strictement ${S} euros`, exp: m + 1, defect: 'il affiche $0$',
        lines: [`c = ${c0}`, 'n = 0', W0, `    c = c + ${r}`, '    n = n + 1', 'print(n)'],
        ans: R(W0, `while c <= ${S}:`),
        wr: [R(W0, `while c >= ${S}:`), R(W0, W1), R(W0, `while c == ${S}:`)],
        h2: 'La condition du `while` est celle pour continuer. Que se passe-t-il au premier test ?',
        sol: `Au départ \`c > ${S}\` est faux : la boucle ne démarre pas. Il faut continuer tant que le seuil n'est pas strictement dépassé, donc \`while c <= ${S}:\` (avec \`c < ${S}\`, on s'arrêterait dès que \`c\` vaut ${S}, sans l'avoir dépassé).` };
    } else if (kind === 1) {
      s = { goal: `compter les années nécessaires pour qu'un capital de ${c0} euros, augmentant de ${r} euros par an, atteigne ${S} euros`, exp: m, defect: 'il ne s\'arrête jamais',
        lines: [`c = ${c0}`, 'n = 0', W1, '    n = n + 1', 'print(n)'],
        ans: `Ajouter \`c = c + ${r}\` dans la boucle`,
        wr: ['Ajouter `n = n - 1` dans la boucle', R(W1, W0), `Ajouter \`c = ${r}\` dans la boucle`],
        h2: 'Quelle variable intervient dans la condition ? Est-elle modifiée dans la boucle ?',
        sol: `\`c\` n'est jamais modifiée dans la boucle : la condition reste vraie et la boucle est infinie. Il faut ajouter dans la boucle \`c = c + ${r}\`, qui fait progresser \`c\`.` };
    } else {
      s = { goal: `compter les années nécessaires pour qu'un capital de ${c0} euros, augmentant de ${r} euros par an, atteigne ${S} euros`, exp: m, defect: 'il affiche un résultat trop grand',
        lines: [`c = ${c0}`, 'n = 1', W1, `    c = c + ${r}`, '    n = n + 1', 'print(n)'],
        ans: R('n = 1', 'n = 0'),
        wr: [R('n = 1', 'n = 2'), R(W1, `while c <= ${S}:`), R('n = n + 1', 'n = n + 2')],
        h2: 'Que vaut `n` si la boucle ne fait aucun tour ?',
        sol: 'Le compteur `n` doit partir de $0$ : il compte les années écoulées, et au départ aucune ne l\'est.' };
    }
    return this._2S4_w(3, 'Corriger une boucle while', 'Corriger une erreur dans une boucle non bornée',
      this._2S4_ste(s.goal, N(s.exp), s.defect, s.lines),
      s.ans, s.wr, H1, s.h2, `${s.sol} Le programme affiche alors ${N(s.exp)}.`
    );
  },
_x2S4ret() {
    const C = (s) => this._2S4_c(s);
    const N = (v) => this._2S4_n(v);
    const P = (l) => this._2S4_py(l);
    const kind = this.randInt(0, 4);
    const H1 = 'Une fonction renvoie un résultat avec le mot-clé `return`.';
    const H2 = '`print` affiche seulement : la valeur n\'est pas renvoyée. Et en Python, une multiplication s\'écrit toujours avec `*`.';
    if (kind === 3) {
      const p = this.randInt(3, 9);
      const q = this.randInt(2, 7);
      const exp = p * q;
      return this._2S4_w(4, 'Écrire une fonction', 'Écrire une fonction à plusieurs paramètres',
        `Compléter la fonction pour qu'elle renvoie l'aire d'un rectangle de longueur \`L\` et de largeur \`l\`. Le programme doit afficher ${N(exp)}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P(['def aire_rectangle(L, l):', '    ___', '', `print(aire_rectangle(${p}, ${q}))`])}`,
        C('return L * l'), ['return L + l', 'print(L * l)', 'return L'].map(C), H1, H2,
        `L'aire d'un rectangle est le produit de ses dimensions : \`return L * l\`. L'appel \`aire_rectangle(${p}, ${q})\` renvoie ${N(exp)}.`
      );
    }
    if (kind === 4) {
      const a = this.randInt(2, 20);
      const b = 2 * this.randInt(1, 9) + (a % 2 === 0 ? 1 : 0);
      const exp = (a + b) / 2;
      return this._2S4_w(4, 'Écrire une fonction', 'Écrire une fonction à plusieurs paramètres',
        `Compléter la fonction pour qu'elle renvoie la moyenne des nombres \`a\` et \`b\`. Le programme doit afficher ${N(exp)}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P(['def moyenne(a, b):', '    ___', '', `print(moyenne(${a}, ${b}))`])}`,
        C('return (a + b) / 2'), ['return a + b / 2', 'print((a + b) / 2)', 'return (a + b) * 2'].map(C), H1,
        'Pense aux priorités : sans parenthèses, la division serait effectuée en premier.',
        `La moyenne est $\\dfrac{a + b}{2}$ : les parenthèses sont nécessaires, d'où \`return (a + b) / 2\`. L'appel \`moyenne(${a}, ${b})\` renvoie ${N(exp)}.`
      );
    }
    const a = this.randInt(2, 5);
    const b0 = this.randNonZero(-9, 9);
    const sg = b0 > 0 ? '+' : '-';
    const ab = Math.abs(b0);
    const v = this.randNonZero(-4, 6);
    const u = this.randInt(1, 6);
    const w = this.randInt(1, 6);
    const S = [
      [`${a} * x ** 2 ${sg} ${ab}`, `${a}x ** 2 ${sg} ${ab}`, `${a}x^2 ${sg} ${ab}`, (x) => a * x * x + b0],
      [`${a} * x ${sg} ${ab}`, `${a}x ${sg} ${ab}`, `${a}x ${sg} ${ab}`, (x) => a * x + b0],
      [`(x + ${u}) * (x - ${w})`, `(x + ${u})(x - ${w})`, `(x + ${u})(x - ${w})`, (x) => (x + u) * (x - w)]
    ][kind];
    const [e, badE, tex, f] = S;
    return this._2S4_w(4, 'Écrire une fonction', 'Écrire une fonction qui renvoie une valeur',
      `Compléter la fonction pour qu'elle renvoie l'image de \`x\` par $f : x \\mapsto ${tex}$. Le programme doit afficher ${N(f(v))}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P(['def f(x):', '    ___', '', `print(f(${v}))`])}`,
      C(`return ${e}`), [`print(${e})`, `return ${badE}`, `f = ${e}`].map(C), H1, H2,
      `Il faut renvoyer l'expression avec \`return\`, en écrivant les multiplications avec \`*\` : ${C(`return ${e}`)}. L'appel \`f(${v})\` renvoie ${N(f(v))}.`
    );
  },
_x2S4bl() {
    const C = (s) => this._2S4_c(s);
    const P = (l) => this._2S4_py(l);
    const kind = this.randInt(0, 3);
    let name; let desc; let ans; let wr; let calls; let exp; let h2;
    if (kind === 0) {
      const a = 2 * this.randInt(1, 30);
      const b = 2 * this.randInt(1, 30) + 1;
      name = 'est_pair(n)'; desc = 'renvoie `True` si `n` est pair et `False` sinon';
      ans = 'return n % 2 == 0'; wr = ['return n % 2', 'return n // 2 == 0', 'return n % 2 = 0'];
      calls = [`est_pair(${a})`, `est_pair(${b})`]; exp = 'True False';
      h2 = 'Le reste de la division par $2$ doit être comparé à $0$ avec l\'opérateur de test.';
    } else if (kind === 1) {
      const d = this.randInt(3, 9);
      const n1 = d * this.randInt(2, 12);
      const n2 = d * this.randInt(2, 12) + this.randInt(1, d - 1);
      name = 'est_multiple(n, d)'; desc = 'renvoie `True` si `n` est un multiple de `d` et `False` sinon';
      ans = 'return n % d == 0'; wr = ['return d % n == 0', 'return n // d == 0', 'return n % d != 0'];
      calls = [`est_multiple(${n1}, ${d})`, `est_multiple(${n2}, ${d})`]; exp = 'True False';
      h2 = '`n` est un multiple de `d` lorsque le reste de la division de `n` par `d` est nul.';
    } else if (kind === 2) {
      const a = this.randInt(-5, 5);
      const b = a + this.randInt(3, 9);
      const mid = this.randInt(a + 1, b - 1);
      name = 'dans_intervalle(x, a, b)'; desc = `renvoie \`True\` si \`x\` appartient à l'intervalle $[a ; b]$ et \`False\` sinon`;
      ans = 'return a <= x and x <= b'; wr = ['return a <= x or x <= b', 'return a < x and x < b', 'return a <= x and x >= b'];
      calls = [`dans_intervalle(${a}, ${a}, ${b})`, `dans_intervalle(${mid}, ${a}, ${b})`, `dans_intervalle(${b + 1}, ${a}, ${b})`]; exp = 'True True False';
      h2 = 'Les bornes sont incluses dans $[a ; b]$, et les deux inégalités doivent être vraies en même temps.';
    } else {
      const [nom, para, K, txt] = this.randChoice([['est_majeur', 'age', 18, 'l\'âge `age` est d\'au moins 18 ans'], ['a_la_moyenne', 'note', 10, 'la note `note` est d\'au moins 10'], ['est_senior', 'age', 65, 'l\'âge `age` est d\'au moins 65 ans']]);
      const d = this.randInt(1, 5);
      name = `${nom}(${para})`; desc = `renvoie \`True\` si ${txt} et \`False\` sinon`;
      ans = `return ${para} >= ${K}`; wr = [`return ${para} > ${K}`, `return ${para} == ${K}`, `return ${para} <= ${K}`];
      calls = [`${nom}(${K})`, `${nom}(${K - d})`, `${nom}(${K + d})`]; exp = 'True False True';
      h2 = `« Au moins ${K} » inclut la valeur ${K} elle-même.`;
    }
    const expT = `« ${exp} »`;
    return this._2S4_w(4, 'Écrire un test dans une fonction', 'Écrire une fonction qui renvoie un booléen',
      `La fonction \`${name}\` ${desc}. Le programme doit afficher ${expT}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P([`def ${name}:`, '    ___', '', `print(${calls.join(', ')})`])}`,
      C(ans), wr.map(C),
      'Une comparaison vaut `True` ou `False` : il suffit de renvoyer son résultat avec `return`.',
      h2,
      `La fonction renvoie directement le résultat du test : ${C(ans)}. Les appels donnent ${expT}.`
    );
  },
_x2S4tar() {
    const C = (s) => this._2S4_c(s);
    const K1 = this.randChoice([10, 12, 14, 16]);
    const K2 = this.randChoice([18, 21, 25, 26]);
    const p1 = this.randInt(3, 6);
    const p2 = p1 + this.randInt(1, 3);
    const p3 = p2 + this.randInt(1, 4);
    const elif = Math.random() < 0.5;
    const ans = elif ? `age <= ${K2}` : `age < ${K1}`;
    const wr = elif ? [`age < ${K2}`, `age >= ${K2}`, `age == ${K2}`] : [`age <= ${K1}`, `age > ${K1}`, `age >= ${K1}`];
    const calls = elif ? [K1, K2, K2 + 1] : [K1 - 1, K1, K2 + 1];
    const out = elif ? [p2, p2, p3] : [p1, p2, p3];
    const expT = `« ${out.join(' ')} »`;
    return this._2S4_w(4, 'Compléter un test en cascade', 'Écrire la condition d\'une instruction if … elif … else',
      `Un cinéma fait payer $${p1}$ euros avant ${K1} ans, $${p2}$ euros de ${K1} à ${K2} ans inclus et $${p3}$ euros au-delà. Le programme doit afficher ${expT}.\nQuelle condition faut-il écrire à la place de \`___\` ?${this._2S4_py(['def tarif(age):', `    if ${elif ? `age < ${K1}` : '___'}:`, `        return ${p1}`, `    elif ${elif ? '___' : `age <= ${K2}`}:`, `        return ${p2}`, '    else:', `        return ${p3}`, '', `print(${calls.map((c) => `tarif(${c})`).join(', ')})`])}`,
      C(ans), wr.map(C),
      'Les conditions sont testées dans l\'ordre, et une borne incluse demande `<=` ou `>=`.',
      elif ? `Pour \`age = ${K2}\`, on doit encore obtenir le tarif de $${p2}$ euros.` : `Pour \`age = ${K1}\`, on ne doit plus obtenir le tarif de $${p1}$ euros.`,
      `${elif ? `La borne ${K2} est incluse : on écrit` : `La borne ${K1} est exclue du premier tarif : on écrit`} ${C(ans)}. Les trois appels donnent ${expT}.`
    );
  },
_x2S4err4() {
    const N = (v) => this._2S4_n(v);
    const R = (a, b) => this._2S4_r(a, b);
    const kind = this.randInt(0, 2);
    const H1 = 'Suis ce que renvoie la fonction lors de l\'appel, puis ce qu\'en fait le programme.';
    let s;
    if (kind === 0) {
      const v = this.randInt(3, 9);
      s = { goal: `calculer le carré de ${v} augmenté de 1`, exp: v * v + 1, defect: 'il provoque une erreur',
        lines: ['def carre(x):', '    print(x ** 2)', '', `y = carre(${v}) + 1`, 'print(y)'],
        ans: R('print(x ** 2)', 'return x ** 2'),
        wr: [R('print(x ** 2)', 'return x * 2'), R('print(x ** 2)', 'print(x ** 2 + 1)'), R(`y = carre(${v}) + 1`, `y = carre(${v})`)],
        h2: 'Une fonction qui se contente d\'afficher ne renvoie aucune valeur utilisable dans un calcul.',
        sol: `\`print\` affiche la valeur mais ne la renvoie pas : \`carre(${v})\` ne vaut rien et on ne peut pas lui ajouter 1. Il faut \`return x ** 2\`.` };
    } else if (kind === 1) {
      const n = this.randInt(4, 9);
      s = { goal: `calculer la somme des entiers de 1 à ${n}`, exp: n * (n + 1) / 2, defect: 'il affiche $1$',
        lines: ['def somme(n):', '    s = 0', '    for k in range(1, n + 1):', '        s = s + k', '        return s', '', `print(somme(${n}))`],
        ans: 'Décaler `return s` d\'un niveau vers la gauche',
        wr: ['Décaler `s = s + k` d\'un niveau vers la gauche', R('return s', 'print(s)'), R('for k in range(1, n + 1):', 'for k in range(1, n):')],
        h2: 'À quel moment `return` est-il exécuté ? Que devient la boucle à cet instant ?',
        sol: '`return` termine immédiatement la fonction : indenté dans la boucle, il l\'interrompt dès le premier tour. Il doit être placé après la boucle, au niveau de `for`.' };
    } else {
      const a = this.randInt(2, 9);
      const b = this.randInt(1, 9);
      const v = this.randInt(2, 9);
      s = { goal: `calculer l'image de ${v} par la fonction $x \\mapsto ${a}x + ${b}$`, exp: a * v + b, defect: 'il provoque une erreur',
        lines: ['def f(x):', `    return ${a} * n + ${b}`, '', `print(f(${v}))`],
        ans: R(`return ${a} * n + ${b}`, `return ${a} * x + ${b}`),
        wr: [R('def f(x):', 'def f():'), R(`return ${a} * n + ${b}`, `return ${a} * x`), R(`print(f(${v}))`, 'print(f(n))')],
        h2: 'Quel est le nom du paramètre de la fonction ? Quel nom est utilisé dans le calcul ?',
        sol: `Le paramètre s'appelle \`x\`, mais le calcul utilise \`n\`, qui n'existe pas. Il faut écrire \`return ${a} * x + ${b}\`.` };
    }
    return this._2S4_w(4, 'Corriger une fonction', 'Corriger une erreur dans une fonction',
      this._2S4_ste(s.goal, N(s.exp), s.defect, s.lines),
      s.ans, s.wr, H1, s.h2, `${s.sol} Le programme affiche alors ${N(s.exp)}.`
    );
  },
gen_2S4(tier) {
    const xq2S4 = this._lyX('2S4', tier, [4, 3, 4, 5][tier - 1]);
    if (xq2S4) return xq2S4;
    const T = '2S4';
    const P = (l) => this._2S4_py(l);
    const N = (v) => this._2S4_n(v);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const pool = [
          ['a = a + b', (s) => { s.a = s.a + s.b; }],
          ['b = a - b', (s) => { s.b = s.a - s.b; }],
          ['a = 2 * a', (s) => { s.a = 2 * s.a; }],
          ['b = b + 3', (s) => { s.b = s.b + 3; }],
          ['a = a * b', (s) => { s.a = s.a * s.b; }],
          ['b = a + 1', (s) => { s.b = s.a + 1; }],
          ['a = b - a', (s) => { s.a = s.b - s.a; }],
          ['b = 3 * b - a', (s) => { s.b = 3 * s.b - s.a; }]
        ];
        const a0 = this.randInt(1, 9);
        const b0 = this.randInt(1, 9);
        const ops = this.pickDistinct(pool, 3);
        const v = this.randChoice(['a', 'b']);
        const s = { a: a0, b: b0 };
        const trace = [];
        ops.forEach(([txt, f]) => { f(s); trace.push(`après \`${txt}\` : \`a = ${s.a}\`, \`b = ${s.b}\``); });
        const naive = { a: a0, b: b0 };
        ops.forEach(([, f]) => { const c = { a: a0, b: b0 }; f(c); if (c.a !== a0) naive.a = c.a; if (c.b !== b0) naive.b = c.b; });
        const other = v === 'a' ? 'b' : 'a';
        const prev = { a: a0, b: b0 };
        ops.slice(0, 2).forEach(([, f]) => f(prev));
        return this.makeMcq(T, 1, 'Suite d\'affectations',
          'Exécuter pas à pas une suite d\'affectations',
          `Qu'affiche le programme Python suivant ?${P([`a = ${a0}`, `b = ${b0}`, ...ops.map((o) => o[0]), `print(${v})`])}`,
          N(s[v]),
          [N(naive[v]), N(s[other]), N(prev[v]), N(s[v] + 1)],
          'Les instructions s\'exécutent de haut en bas : chaque affectation utilise les valeurs **actuelles** des variables.',
          'Tiens à jour un tableau des valeurs de `a` et `b` après chaque ligne.',
          `Au départ \`a = ${a0}\` et \`b = ${b0}\`. ${trace.join(' ; ').replace(/^a/, 'A')}. Le programme affiche donc ${N(s[v])}.`
        );
      }
      if (fam === 1) {
        const x = this.randInt(1, 20);
        let y = this.randInt(1, 20);
        while (y === x) y = this.randInt(1, 20);
        const kind = this.randInt(0, 2);
        const code = kind === 0 ? ['a = b', 'b = a'] : kind === 1 ? ['c = a', 'a = b', 'b = c'] : ['a, b = b, a'];
        const res = kind === 0 ? [y, y] : [y, x];
        const fmt = (p, q) => `« ${p} ${q} »`;
        const ans = fmt(res[0], res[1]);
        return this._xa([`(${res[0]};${res[1]})`, 'Saisir les deux nombres affichés, dans l\'ordre, sous la forme (a ; b).'], T, 1, 'Échanger deux variables',
          'Comprendre l\'échange du contenu de deux variables',
          `Qu'affiche le programme Python suivant ?${P([`a = ${x}`, `b = ${y}`, ...code, 'print(a, b)'])}`,
          ans,
          [fmt(y, x), fmt(x, y), fmt(y, y), fmt(x, x)],
          '`print(a, b)` affiche les deux valeurs séparées par une espace.',
          kind === 0 ? 'Après `a = b`, l\'ancienne valeur de `a` est perdue.' : 'Suis le contenu de chaque variable ligne par ligne.',
          kind === 0
            ? `\`a = b\` donne \`a = ${y}\` : l'ancienne valeur ${x} est écrasée. Puis \`b = a\` donne \`b = ${y}\`. Affichage : ${ans}. Pour échanger, il faut une variable auxiliaire ou l'affectation simultanée \`a, b = b, a\`.`
            : kind === 1
              ? `\`c = a\` sauvegarde ${x}, \`a = b\` donne \`a = ${y}\`, puis \`b = c\` donne \`b = ${x}\` : les valeurs sont échangées. Affichage : ${ans}.`
              : `L'affectation simultanée évalue d'abord le membre de droite \`(${y}, ${x})\`, puis l'affecte à \`(a, b)\` : les valeurs sont échangées. Affichage : ${ans}.`
        );
      }
      if (fam === 2) {
        const x = this.randInt(2, 30);
        const k = this.randInt(5, 25);
        const conds = [
          [`x % 2 == 0`, (z) => z % 2 === 0, `${x} est-il pair`],
          [`x % 3 == 0`, (z) => z % 3 === 0, `${x} est-il multiple de 3`],
          [`x > ${k}`, (z) => z > k, `${x} > ${k}`],
          [`x >= ${k}`, (z) => z >= k, `${x} \\ge ${k}`]
        ];
        const bodies = [
          [['y = x // 2', (z) => Math.floor(z / 2)], ['y = 3 * x + 1', (z) => 3 * z + 1]],
          [[`y = x - ${k}`, (z) => z - k], [`y = ${k} - x`, (z) => k - z]],
          [['y = 2 * x', (z) => 2 * z], ['y = x + 10', (z) => z + 10]]
        ];
        const [ct, cf] = this.randChoice(conds);
        const [[t1, f1], [t2, f2]] = this.randChoice(bodies);
        const ok = cf(x);
        const y = ok ? f1(x) : f2(x);
        return this.makeMcq(T, 1, 'Instruction conditionnelle',
          'Exécuter une instruction conditionnelle if … else',
          `Qu'affiche le programme Python suivant ?${P([`x = ${x}`, `if ${ct}:`, `    ${t1}`, 'else:', `    ${t2}`, 'print(y)'])}`,
          N(y),
          [N(ok ? f2(x) : f1(x)), N(y + 1), N(x)],
          `Commence par tester la condition \`${ct}\` avec \`x = ${x}\`.`,
          'Seul le bloc correspondant au résultat du test est exécuté.',
          `Avec \`x = ${x}\`, la condition \`${ct}\` est ${ok ? 'vraie' : 'fausse'} : on exécute \`${ok ? t1 : t2}\`, d'où \`y = ${y}\`. Le programme affiche ${N(y)}.`
        );
      }
      const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
      const a = this.randInt(b + 1, 99);
      if (a % b === 0 || Math.random() < 0.5) {
        const q = Math.floor(a / b);
        const r = a % b;
        const ans = `« ${q} ${r} »`;
        return this._xa([`(${q};${r})`, 'Saisir les deux nombres affichés, dans l\'ordre, sous la forme (a ; b).'], T, 1, 'Quotient et reste en Python',
          'Utiliser les opérateurs // et %',
          `Qu'affiche l'instruction Python suivante ?${P([`print(${a} // ${b}, ${a} % ${b})`])}`,
          ans,
          [`« ${r} ${q} »`, `« ${q + 1} ${r} »`, `« ${this.decText(a / b, 6).replace(',', '.')} ${r} »`, `« ${q} ${b - r} »`],
          '`//` donne le quotient entier et `%` le reste de la division euclidienne.',
          `Écris ${a} sous la forme ${b} × q + r avec 0 ≤ r < ${b}.`,
          `${r ? `$${a} = ${b} \\times ${q} + ${r}$ avec $0 \\le ${r} < ${b}$` : `$${a} = ${b} \\times ${q}$`} : le quotient est ${q} et le reste ${r}. Affichage : ${ans}.`
        );
      }
      const bb = this.randChoice([2, 4, 5, 8]);
      let aa = this.randInt(3, 60);
      while (aa % bb === 0) aa = this.randInt(3, 60);
      return this.makeMcq(T, 1, 'Division décimale en Python',
        'Distinguer / et //',
        `Qu'affiche l'instruction Python suivante ?${P([`print(${aa} / ${bb})`])}`,
        N(aa / bb),
        [N(Math.floor(aa / bb)), N(aa % bb), N(Math.floor(aa / bb) + (aa % bb) / 10), N(bb / 10 + Math.floor(aa / bb))],
        'En Python, `/` est la division décimale (le résultat est un flottant).',
        '`//` serait la division entière : ce n\'est pas l\'opérateur utilisé ici.',
        `\`${aa} / ${bb}\` est la division décimale : $${aa} \\div ${bb} = ${this.dec(aa / bb, 6)}$. Python affiche ${this.decText(aa / bb, 6).replace(',', '.')}, c'est-à-dire ${N(aa / bb)}.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const forms = [
          ['i', (i) => i, '$i$'],
          ['i * i', (i) => i * i, '$i^2$'],
          ['2 * i + 1', (i) => 2 * i + 1, '$2i + 1$']
        ];
        const [ft, ff, fm] = this.randChoice(forms);
        const kind = this.randInt(0, 2);
        let a; let b; let st = 1; let rng;
        if (kind === 0) { a = 0; b = this.randInt(4, 9); rng = `range(${b})`; } else if (kind === 1) { a = this.randInt(1, 5); b = a + this.randInt(3, 6); rng = `range(${a}, ${b})`; } else { a = this.randInt(0, 3); st = this.randChoice([2, 3]); b = a + st * this.randInt(3, 5) + this.randInt(0, 1); rng = `range(${a}, ${b}, ${st})`; }
        const vals = [];
        for (let i = a; i < b; i += st) vals.push(i);
        const s = vals.reduce((acc, i) => acc + ff(i), 0);
        const withEnd = vals[vals.length - 1] + st === b ? s + ff(b) : s + ff(vals[vals.length - 1] + st);
        return this.makeMcq(T, 2, 'Somme avec une boucle for',
          'Exécuter une boucle bornée et un accumulateur',
          `Qu'affiche le programme Python suivant ?${P(['s = 0', `for i in ${rng}:`, `    s = s + ${ft}`, 'print(s)'])}`,
          N(s),
          [N(withEnd), N(s - ff(vals[0]) + (vals[0] === 0 ? ff(b) : 0)), N(s - ff(vals[vals.length - 1])), N(vals.length)],
          `\`${rng}\` parcourt les entiers ${vals.length > 1 ? `${vals[0]}, ${vals[1]}, …` : vals[0]} **sans atteindre** ${b}.`,
          `La variable \`i\` prend les valeurs ${vals.join(', ')}.`,
          `\`i\` prend successivement les valeurs ${vals.join(', ')} (la borne ${b} est exclue). On ajoute à chaque tour ${fm} : $s = ${vals.map(ff).join(' + ')} = ${s}$. Le programme affiche ${N(s)}.`
        );
      }
      if (fam === 1) {
        const forms = [
          ['x = 2 * x - 3', (x) => 2 * x - 3],
          ['x = 3 * x + 1', (x) => 3 * x + 1],
          ['x = x * x - 2', (x) => x * x - 2],
          ['x = 10 - 2 * x', (x) => 10 - 2 * x],
          ['x = x + 2 * k', null]
        ];
        const idx = this.randInt(0, forms.length - 1);
        const [ft] = forms[idx];
        const n = idx === 2 ? this.randInt(2, 3) : this.randInt(3, 6);
        const x0 = idx === 2 ? this.randInt(-2, 3) : this.randInt(-5, 9);
        const xs = [x0];
        for (let k = 0; k < n + 1; k++) {
          const x = xs[xs.length - 1];
          xs.push(idx === 4 ? x + 2 * k : forms[idx][1](x));
        }
        const ans = xs[n];
        return this.makeMcq(T, 2, 'Itérer une affectation',
          'Exécuter une boucle bornée qui met à jour une variable',
          `Qu'affiche le programme Python suivant ?${P([`x = ${x0}`, `for k in range(${n}):`, `    ${ft}`, 'print(x)'])}`,
          N(ans),
          [N(xs[n - 1]), N(xs[n + 1]), N(ans + 2)],
          `La boucle s'exécute exactement ${n} fois (pour \`k\` = 0, 1, …, ${n - 1}).`,
          'Note la valeur de `x` après chaque tour.',
          `Valeurs successives de \`x\` : ${xs.slice(0, n + 1).join(' → ')}. Après ${n} tours, le programme affiche ${N(ans)}.`
        );
      }
      const N0 = this.randInt(20, 80);
      const k = this.randChoice([3, 4, 5, 6, 7]);
      let m = this.randChoice([2, 3, 4, 5]);
      while (m === k) m = this.randChoice([2, 3, 4, 5]);
      const kind = this.randInt(0, 2);
      const cond = kind === 0 ? `i % ${k} == 0` : kind === 1 ? `i % ${k} == 0 or i % ${m} == 0` : `i % ${k} == 0 and i % ${m} != 0`;
      const test = (i) => (kind === 0 ? i % k === 0 : kind === 1 ? (i % k === 0 || i % m === 0) : (i % k === 0 && i % m !== 0));
      let c = 0; let cIncl = 0;
      for (let i = 1; i < N0; i++) if (test(i)) c++;
      cIncl = c + (test(N0) ? 1 : 0);
      let cAnd = 0;
      for (let i = 1; i < N0; i++) if (kind === 1 ? (i % k === 0 && i % m === 0) : kind === 2 ? i % k === 0 : (i % k !== 0)) cAnd++;
      return this.makeMcq(T, 2, 'Compter avec une boucle',
        'Combiner boucle bornée et instruction conditionnelle',
        `Qu'affiche le programme Python suivant ?${P(['c = 0', `for i in range(1, ${N0}):`, `    if ${cond}:`, '        c = c + 1', 'print(c)'])}`,
        N(c),
        [N(cIncl === c ? c + 1 : cIncl), N(cAnd), N(c - 1)],
        `\`range(1, ${N0})\` parcourt les entiers de 1 à ${N0 - 1}.`,
        `\`c\` compte les entiers \`i\` pour lesquels \`${cond}\` est vrai.`,
        `On compte les entiers de 1 à ${N0 - 1} vérifiant \`${cond}\`${kind === 0 ? ` (les multiples de ${k})` : kind === 1 ? ` (multiples de ${k} ou de ${m})` : ` (multiples de ${k} qui ne sont pas multiples de ${m})`} : il y en a ${c}. Le programme affiche ${N(c)}.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const geo = Math.random() < 0.5;
        const u0 = this.randInt(1, 9);
        const q = geo ? this.randChoice([2, 3]) : this.randInt(3, 12);
        const S = geo ? this.randInt(30, 900) : this.randInt(40, 150);
        let u = u0; let n = 0; const tr = [`(${n} ; ${u})`];
        while (u < S) { u = geo ? q * u : u + q; n++; tr.push(`(${n} ; ${u})`); }
        const askU = Math.random() < 0.4;
        const prevU = geo ? u / q : u - q;
        return this.makeMcq(T, 3, 'Boucle non bornée (seuil)',
          'Exécuter une boucle while',
          `Qu'affiche le programme Python suivant ?${P([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = ${geo ? `${q} * u` : `u + ${q}`}`, '    n = n + 1', `print(${askU ? 'u' : 'n'})`])}`,
          N(askU ? u : n),
          askU ? [N(prevU), N(S), N(geo ? q * u : u + q)] : [N(n - 1), N(n + 1), N(u)],
          `La boucle continue **tant que** \`u < ${S}\` ; elle s'arrête dès que \`u\` atteint ou dépasse ${S}.`,
          'Dresse la liste des couples (`n` ; `u`) tour après tour.',
          `Couples (\`n\` ; \`u\`) successifs : ${tr.join(', ')}. Pour \`u = ${u}\`, la condition \`u < ${S}\` est fausse : la boucle s'arrête avec \`n = ${n}\` et \`u = ${u}\`. Le programme affiche ${N(askU ? u : n)}.`
        );
      }
      if (fam === 1) {
        const x = this.randInt(100, 99999);
        const digits = String(x).split('').map(Number);
        const sumDig = digits.reduce((a, b) => a + b, 0);
        if (Math.random() < 0.5) {
          return this.makeMcq(T, 3, 'Somme des chiffres',
            'Utiliser // et % dans une boucle while',
            `Qu'affiche le programme Python suivant ?${P([`x = ${x}`, 's = 0', 'while x > 0:', '    s = s + x % 10', '    x = x // 10', 'print(s)'])}`,
            N(sumDig),
            [N(digits.length), N(sumDig - digits[0]), N(x % 10), N(sumDig + 1)],
            '`x % 10` est le chiffre des unités de `x` et `x // 10` supprime ce chiffre.',
            'À chaque tour, on ajoute à `s` le dernier chiffre de `x`.',
            `La boucle ajoute successivement les chiffres ${digits.slice().reverse().join(', ')} puis \`x\` devient 0 : \`s = ${digits.slice().reverse().join(' + ')} = ${sumDig}\`. Le programme affiche ${N(sumDig)}.`
          );
        }
        const b = this.randChoice([2, 3, 10]);
        let y = x; let c = 0; const tr = [y];
        while (y >= b) { y = Math.floor(y / b); c++; tr.push(y); }
        return this.makeMcq(T, 3, 'Divisions successives',
          'Compter les tours d\'une boucle while',
          `Qu'affiche le programme Python suivant ?${P([`x = ${x}`, 'c = 0', `while x >= ${b}:`, `    x = x // ${b}`, '    c = c + 1', 'print(c)'])}`,
          N(c),
          [N(c + 1), N(c - 1), N(y)],
          `À chaque tour, \`x\` est remplacé par le quotient entier de \`x\` par ${b}.`,
          `La boucle s'arrête dès que \`x < ${b}\`.`,
          `Valeurs successives de \`x\` : ${tr.join(' → ')}. Il y a eu ${c} tours de boucle : le programme affiche ${N(c)}.`
        );
      }
      if (fam === 2) {
        const S = this.randInt(20, 300);
        const sq = Math.random() < 0.5;
        let s = 0; let k = 0;
        while (s < S) { k++; s += sq ? 2 * k - 1 : k; }
        const askS = Math.random() < 0.4;
        return this.makeMcq(T, 3, 'Accumuler jusqu\'à un seuil',
          'Exécuter une boucle while avec accumulateur',
          `Qu'affiche le programme Python suivant ?${P(['s = 0', 'k = 0', `while s < ${S}:`, '    k = k + 1', `    s = s + ${sq ? '2 * k - 1' : 'k'}`, `print(${askS ? 's' : 'k'})`])}`,
          N(askS ? s : k),
          askS ? [N(s - (sq ? 2 * k - 1 : k)), N(S), N(s + (sq ? 2 * k + 1 : k + 1))] : [N(k - 1), N(k + 1), N(s)],
          sq ? 'Remarque : $1 + 3 + 5 + \\dots + (2k - 1) = k^2$.' : 'Remarque : $1 + 2 + \\dots + k = \\frac{k(k + 1)}{2}$.',
          `Cherche le premier \`k\` pour lequel \`s\` atteint ou dépasse ${S}.`,
          `Après le tour où \`k\` vaut $k$, on a \`s\` $= ${sq ? 'k^2' : '\\frac{k(k + 1)}{2}'}$. ${k > 1 ? `Pour \`k = ${k - 1}\`, \`s = ${sq ? (k - 1) ** 2 : (k - 1) * k / 2}\` < ${S} ; ` : ''}pour \`k = ${k}\`, \`s = ${s}\` ≥ ${S} : la boucle s'arrête. Le programme affiche ${N(askS ? s : k)}.`
        );
      }
      const x0 = this.randInt(3, 40);
      let x = x0; let n = 0; const tr = [x];
      while (x !== 1) { x = x % 2 === 0 ? x / 2 : 3 * x + 1; n++; tr.push(x); }
      const mx = Math.max(...tr);
      return this.makeMcq(T, 3, 'Suite de Syracuse',
        'Combiner boucle while et instruction conditionnelle',
        `Qu'affiche le programme Python suivant ?${P([`x = ${x0}`, 'n = 0', 'while x != 1:', '    if x % 2 == 0:', '        x = x // 2', '    else:', '        x = 3 * x + 1', '    n = n + 1', 'print(n)'])}`,
        N(n),
        [N(n + 1), N(n - 1), N(mx)],
        'Si `x` est pair on le divise par 2, sinon on le remplace par 3x + 1.',
        '`n` compte le nombre de tours effectués avant d\'atteindre 1.',
        `Valeurs successives de \`x\` : ${tr.join(' → ')}. Il faut ${n} tours pour atteindre 1 : le programme affiche ${N(n)}.`
      );
    }
    const fam = this.randInt(0, 4);
    if (fam === 0) {
      const a = this.randNonZero(-3, 3);
      const b = this.randInt(-6, 6);
      const c = this.randInt(-9, 9);
      const v = this.randNonZero(-3, 3);
      let k;
      do { k = this.randNonZero(-3, 3); } while (v + k === 0);
      const w = v + k;
      const f = (x) => a * x * x + b * x + c;
      const terms = [`${a === 1 ? '' : a === -1 ? '-' : a + ' * '}x ** 2`];
      if (b) terms.push(`${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + ' * '}x`);
      if (c) terms.push(`${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
      return this.makeMcq(T, 4, 'Enchaîner deux fonctions',
        'Calculer la valeur renvoyée par des fonctions Python qui s\'enchaînent',
        `Qu'affiche le programme Python suivant ?${P(['def g(x):', `    return x ${k > 0 ? '+' : '-'} ${Math.abs(k)}`, '', 'def f(x):', `    return ${terms.join(' ')}`, '', `print(f(g(${v})))`])}`,
        N(f(w)),
        [N(f(v)), N(f(v) + k), N(-a * w * w + b * w + c), N(a * w * w - b * w + c), N(f(w) + 1)],
        'Python évalue d\'abord l\'appel le plus intérieur. `x ** 2` signifie $x^2$ en Python.',
        `Calcule \`g(${v})\`, puis remplace \`x\` par ce résultat dans l'expression renvoyée par \`f\`.`,
        `\`g(${v})\` renvoie $${w}$. Puis \`f(${w})\` renvoie $${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${this.paren(w)}^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\times `}${this.paren(w)}` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${f(w)}$ (la puissance est calculée avant la multiplication). Le programme affiche ${N(f(w))}.`
      );
    }
    if (fam === 1) {
      const K = this.randInt(-2, 4);
      const a = this.randNonZero(-3, 4);
      const b = this.randInt(-5, 5);
      const c = this.randInt(0, 9);
      const f = (x) => (x < K ? a * x + b : x * x - c);
      const u = this.randInt(K - 5, K - 1);
      const w = this.randInt(K, K + 4);
      const lin = `${a === 1 ? '' : a === -1 ? '-' : a + ' * '}x${b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : ''}`;
      const ans = f(u) + f(w);
      const swapped = (a * w + b) + (u * u - c);
      return this.makeMcq(T, 4, 'Fonction avec test',
        'Exécuter une fonction contenant une instruction conditionnelle',
        `Qu'affiche le programme Python suivant ?${P(['def f(x):', `    if x < ${K}:`, `        return ${lin}`, '    else:', `        return x * x${c ? ` - ${c}` : ''}`, '', `print(f(${u}) + f(${w}))`])}`,
        N(ans),
        [N(swapped), N(2 * f(u)), N(2 * f(w)), N(ans + 1)],
        `Pour chaque appel, teste d'abord si l'argument est strictement inférieur à ${K}.`,
        'Calcule séparément les deux valeurs renvoyées, puis additionne-les.',
        `${u} < ${K}, donc \`f(${u})\` renvoie ${N(f(u))} (première branche) ; ${w} ≥ ${K}, donc \`f(${w})\` renvoie $${this.paren(w)}^2${c ? ` - ${c}` : ''} = ${f(w)}$ (seconde branche). Le programme affiche la somme de ces deux valeurs : ${N(ans)}.`
      );
    }
    if (fam === 2) {
      const forms = [
        ['k', (k) => k, '$1 + 2 + \\dots + n$'],
        ['k * k', (k) => k * k, '$1^2 + 2^2 + \\dots + n^2$'],
        ['2 * k - 1', (k) => 2 * k - 1, 'la somme des $n$ premiers entiers impairs'],
        ['k ** 3', (k) => k ** 3, '$1^3 + 2^3 + \\dots + n^3$']
      ];
      const [ft, ff, fm] = this.randChoice(forms);
      const n = this.randInt(3, 9);
      let s = 0; for (let k = 1; k <= n; k++) s += ff(k);
      return this.makeMcq(T, 4, 'Fonction et boucle bornée',
        'Calculer la valeur renvoyée par une fonction contenant une boucle',
        `Qu'affiche le programme Python suivant ?${P(['def somme(n):', '    s = 0', '    for k in range(1, n + 1):', `        s = s + ${ft}`, '    return s', '', `print(somme(${n}))`])}`,
        N(s),
        [N(s - ff(n)), N(s + ff(n + 1)), N(ff(n))],
        `\`range(1, n + 1)\` parcourt les entiers de 1 à $n$ inclus.`,
        `La fonction calcule ${fm}.`,
        `\`somme(${n})\` calcule $${Array.from({ length: n }, (_, i) => ff(i + 1)).join(' + ')} = ${s}$. Le programme affiche ${N(s)}.`
      );
    }
    if (fam === 3) {
      const sets = [[16, 14, 12, 10], [15, 13, 11, 9], [17, 14, 12, 10]];
      const th = this.randChoice(sets);
      const labels = ['Excellent', 'Très bien', 'Bien', 'Assez bien', 'Insuffisant'];
      const note = this.randInt(5, 20);
      const idx = note >= th[0] ? 0 : note >= th[1] ? 1 : note >= th[2] ? 2 : note >= th[3] ? 3 : 4;
      const op = Math.random() < 0.5 ? '>=' : '>';
      const idx2 = op === '>=' ? idx : (note > th[0] ? 0 : note > th[1] ? 1 : note > th[2] ? 2 : note > th[3] ? 3 : 4);
      const ans = `« ${labels[idx2]} »`;
      return this._Tx(this.makeMcq(T, 4, 'Fonction et tests en cascade',
        'Exécuter une instruction if … elif … else',
        `Qu'affiche le programme Python suivant ?${P(['def appreciation(note):', `    if note ${op} ${th[0]}:`, `        return "${labels[0]}"`, `    elif note ${op} ${th[1]}:`, `        return "${labels[1]}"`, `    elif note ${op} ${th[2]}:`, `        return "${labels[2]}"`, `    elif note ${op} ${th[3]}:`, `        return "${labels[3]}"`, '    else:', `        return "${labels[4]}"`, '', `print(appreciation(${note}))`])}`,
        ans,
        labels.filter((l, i) => i !== idx2).map((l) => `« ${l} »`),
        'Les conditions sont testées dans l\'ordre ; dès qu\'une est vraie, `return` termine la fonction.',
        `Attention à l'opérateur \`${op}\` : ${op === '>=' ? 'l\'égalité est acceptée' : 'l\'inégalité est stricte'}.`,
        `Avec \`note = ${note}\`, ${idx2 === 0 ? `le premier test \`note ${op} ${th[0]}\` est vrai` : `les tests ${th.slice(0, idx2).map((t) => `\`note ${op} ${t}\``).join(', ')} sont faux${idx2 < 4 ? ` et \`note ${op} ${th[idx2]}\` est vrai` : ''}`} : la fonction renvoie ${ans}.`
      ), labels[idx2], 'Saisir le texte affiché, sans les guillemets.');
    }
    const isMin = Math.random() < 0.5;
    const sg = isMin ? 1 : -1;
    const debut = this.randInt(-3, 1);
    const fin = debut + this.randInt(4, 6);
    const sommet = this.randInt(debut + 1, fin - 1);
    const hauteur = this.randInt(-6, 6);
    const fx = (x) => sg * (x - sommet) * (x - sommet) + hauteur;
    const coefB = -2 * sg * sommet;
    const coefC = sg * sommet * sommet + hauteur;
    const expr = `${sg < 0 ? '-' : ''}x * x${coefB ? ` ${coefB < 0 ? '-' : '+'} ${Math.abs(coefB)} * x` : ''}${coefC ? ` ${coefC < 0 ? '-' : '+'} ${Math.abs(coefC)}` : ''}`;
    const xs = Array.from({ length: fin - debut + 1 }, (_, i) => debut + i);
    const ys = xs.map(fx);
    const r = fx(sommet);
    const other = isMin ? Math.max(...ys) : Math.min(...ys);
    const parAbs = Math.random() < 0.4;
    const code = ['def f(x):', `    return ${expr}`, '', 'def mystere(a, b):', '    m = f(a)', ...(parAbs ? ['    xm = a'] : []), '    for x in range(a + 1, b + 1):', `        if f(x) ${isMin ? '<' : '>'} m:`, '            m = f(x)', ...(parAbs ? ['            xm = x'] : []), `    return ${parAbs ? 'xm' : 'm'}`, '', `print(mystere(${debut}, ${fin}))`];
    const suiteM = (() => { let m = ys[0]; const t = [m]; ys.forEach((y) => { if (isMin ? y < m : y > m) { m = y; t.push(m); } }); return t.join(' → '); })();
    const valeurs = xs.map((x, i) => `$f(${x}) = ${ys[i]}$`).join(' ; ');
    return this.makeMcq(T, 4, 'Recherche d\'un extremum par balayage',
      'Comprendre une fonction qui cherche un extremum par balayage',
      `Qu'affiche le programme Python suivant ?${P(code)}`,
      N(parAbs ? sommet : r),
      parAbs ? [N(r), N(debut), N(fin), N(sommet + 1), N(sommet - 1)] : [N(other), N(ys[0]), N(ys[ys.length - 1]), N(sommet), N(r + 1)],
      '`m` contient la meilleure valeur rencontrée jusqu\'ici : commence par calculer `f(x)` pour chaque entier `x` de `a` à `b`.',
      `Au départ, \`m\` vaut $f(${debut}) = ${ys[0]}$ ; il est remplacé chaque fois qu'on rencontre une valeur ${isMin ? 'plus petite' : 'plus grande'}.${parAbs ? ' `xm` garde en mémoire l\'abscisse correspondante.' : ''}`,
      `Les valeurs sont : ${valeurs}. Valeurs successives de \`m\` : ${suiteM}. ${parAbs ? `La fonction renvoie l'abscisse pour laquelle le ${isMin ? 'minimum' : 'maximum'} est atteint : ${N(sommet)}.` : `La fonction renvoie le ${isMin ? 'minimum' : 'maximum'} des valeurs de $f$ aux entiers de $${debut}$ à $${fin}$ : ${N(r)}.`}`
    );
  },
_x2S4expr() {
    const a = this.randInt(2, 15); const b = this.randInt(2, 9); const c = this.randInt(2, 9);
    const n = this.randInt(3, 8); const A = this.randInt(20, 99);
    const q = Math.floor(A / b); const r = A % b;
    const eu = (x, d) => `$${x} = ${d} \\times ${Math.floor(x / d)}${x % d ? ` + ${x % d}` : ''}$`;
    const M = this.randChoice([
      [`${a} + ${b} * ${c}`, a + b * c, `La multiplication est prioritaire : on calcule d'abord \`${b} * ${c}\`.`, `\`${b} * ${c}\` vaut ${b * c}, puis \`${a} + ${b * c}\` vaut ${a + b * c}.`],
      [`(${a} + ${b}) * ${c}`, (a + b) * c, 'Les parenthèses sont calculées en premier.', `\`${a} + ${b}\` vaut ${a + b}, puis \`${a + b} * ${c}\` vaut ${(a + b) * c}.`],
      [`${a} ** 2 - ${b}`, a * a - b, `\`**\` désigne la puissance et passe avant la soustraction : on calcule d'abord \`${a} ** 2\`.`, `\`${a} ** 2\` vaut ${a * a}, puis \`${a * a} - ${b}\` vaut ${a * a - b}.`],
      [`2 ** ${n} + ${b}`, 2 ** n + b, `\`**\` désigne la puissance et passe avant l'addition : on calcule d'abord \`2 ** ${n}\`.`, `\`2 ** ${n}\` vaut ${2 ** n}, puis \`${2 ** n} + ${b}\` vaut ${2 ** n + b}.`],
      [`${A} // ${b} + ${A} % ${b}`, q + r, `\`//\` donne le quotient de la division euclidienne et \`%\` son reste ; ils passent avant l'addition. Ici ${eu(A, b)}.`, `\`${A} // ${b}\` vaut ${q} et \`${A} % ${b}\` vaut ${r}, donc l'expression vaut ${q} + ${r} = ${q + r}.`],
      [`${A} % ${b} * ${c}`, r * c, `\`%\` et \`*\` ont la même priorité : on calcule de gauche à droite, d'abord \`${A} % ${b}\`, reste de la division de ${A} par ${b}.`, `${eu(A, b)}, donc \`${A} % ${b}\` vaut ${r}, puis \`${r} * ${c}\` vaut ${r * c}.`],
      [`${c} * ${A} // ${b}`, Math.floor((c * A) / b), `\`*\` et \`//\` ont la même priorité : on calcule de gauche à droite, d'abord \`${c} * ${A}\`.`, `\`${c} * ${A}\` vaut ${c * A}, puis ${eu(c * A, b)}, donc \`${c * A} // ${b}\` vaut ${Math.floor((c * A) / b)}.`]
    ]);
    return this.makeExact('2S4', 1, 'Évaluer une expression Python',
      'Connaître les opérateurs de Python et leurs priorités',
      `Qu'affiche le programme Python suivant ?${this._2S4_py([`print(${M[0]})`])}`,
      String(M[1]),
      'En Python, `**` (puissance) passe avant `*`, `/`, `//` (quotient entier) et `%` (reste), qui passent avant `+` et `-` ; à priorité égale, on calcule de gauche à droite.',
      M[2],
      `${M[3]} Le programme affiche ${M[1]}.`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S4': { 1: ['_x2S4type', '_x2S4aff', '_x2S4err1', '_x2S4expr'], 2: ['_x2S4rng', '_x2S4cnd', '_x2S4acc', '_x2S4err2'], 3: ['_x2S4sl', '_x2S4upd', '_x2S4boucle', '_x2S4err3'], 4: ['_x2S4ret', '_x2S4bl', '_x2S4tar', '_x2S4err4'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2S4() {
      const d = rnd(0, 9), n = rnd(4, 6), t = n * (n - 1) / 2;
      return {
        type: 'relations', sujet: 'valeurs d\'un range', intro: `Voici un programme.${python([`s = ${d}`, `for i in range(${n}):`, '    s = s + i', 'print(s)'])}${nom()} cherche ce qu'il affiche.`, fausse: 2,
        lignes: [{ t: `Au départ, s vaut $${d}$.`, c: `${d} = ${d}` }, { t: `i prend les valeurs entières de $1$ à $${n}$.`, c: `${n} = ${n - 1}` }, { t: `s vaut à la fin $${d} + ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${d + t + n}$.`, c: `${d + t + n} = ${d + t}` }],
        pourquoi: `range(${n}) donne $${n}$ valeurs en partant de $0$ : de $0$ à $${n - 1}$.`,
        correction: `s vaut à la fin $${d} + ${Array.from({ length: n }, (_, i) => i).join(' + ')} = ${d + t}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: d + t, cible: `${d}+${n}*(${n}-1)/2`,
        indice: 'Écris la liste des valeurs de i, une par tour.', indice2: 'Quelle est la première valeur donnée par range ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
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
methode_2S4(tier) {
      if (tier < 2 || tier > 3) return null;
      const s = pick([100, 200, 500, 1000]), u = rnd(2, 9), k = pick([2, 3]);
      return ordre({
        code: true, sujet: `On veut afficher le premier entier $n$ pour lequel $${u} \\times ${k}^n$ dépasse $${s}$. Les lignes du programme Python sont mélangées ; dans la boucle, on met à jour $u$ avant $n$.`,
        etapes: [`u, n = ${u}, 0`, `while u <= ${s}:`, `    u = ${k} * u`, '    n = n + 1', 'print(n)'],
        indice: 'Les variables doivent avoir une valeur avant le premier test de la boucle.',
        retenir: 'Dans une boucle `while`, on initialise, on teste, on met à jour ; l\'affichage du résultat n\'est pas décalé, car il se fait après la boucle.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S4"] = "73cef3";
