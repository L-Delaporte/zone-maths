// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_1S3_py(lines) {
    return '\n```python\n' + lines.join('\n') + '\n```\n';
  },
_1S3_n(v) {
    return `$${Number.isInteger(v) ? v : this.dec(v, 6)}$`;
  },
_1S3_list(L) {
    return `« [${L.join(', ')}] »`;
  },
_1S3_pyf(v) {
    return Number.isInteger(v) ? v + '.0' : String(v);
  },
_1S3_safe(vals, S) {
    return vals.every((v) => Math.abs(v - S) > 1e-6 * Math.max(1, Math.abs(S)));
  },
_1S3_txt(lines) {
    return '\n```text\n' + lines.join('\n') + '\n```\n';
  },
_1S3_c(s) {
    return `\`${s}\``;
  },
_1S3_fill(tier, title, skill, statement, good, bad, h1, h2, sol) {
    return this._xa('keep', '1S3', tier, title, skill, statement, this._1S3_c(good), bad.map((b) => this._1S3_c(b)), h1, h2, sol);
  },
_1S3_fillT1() {
    const P = (l) => this._1S3_py(l);
    const forms = [
      ['k ** 2', (k) => k * k],
      ['2 * k + 1', (k) => 2 * k + 1],
      ['3 * k - 2', (k) => 3 * k - 2],
      ['k * (k + 1)', (k) => k * (k + 1)],
      ['10 - k', (k) => 10 - k]
    ];
    const [ft, ff] = this.randChoice(forms);
    if (Math.random() < 0.5) {
      const a = this.randInt(0, 4);
      const b = a + this.randInt(3, 5);
      const R = (x, y) => (x === 0 ? `range(${y})` : `range(${x}, ${y})`);
      const L = [];
      for (let k = a; k < b; k++) L.push(ff(k));
      return this._1S3_fill(1, 'Compléter une liste en compréhension',
        'Choisir les bornes d\'une liste en compréhension',
        `On veut que le programme suivant affiche la liste \`[${L.join(', ')}]\`.${P([`L = [${ft} for k in _____]`, 'print(L)'])}Par quoi faut-il remplacer \`_____\` ?`,
        R(a, b),
        [R(a, b + 1), R(a + 1, b), R(a, b - 1), R(a + 1, b + 1)],
        'La borne de droite de `range` est exclue.',
        `La liste doit contenir ${L.length} éléments, et le premier, $${L[0]}$, est obtenu pour \`k = ${a}\`.`,
        `Il faut que \`k\` prenne les valeurs de ${a} à ${b - 1}, soit ${L.length} valeurs : on écrit \`${R(a, b)}\`.`
      );
    }
    const s = this.randInt(1, 2);
    const n = s + this.randInt(2, 4);
    const L = [];
    for (let k = s; k <= n; k++) L.push(ff(k));
    return this._1S3_fill(1, 'Compléter une construction de liste',
      'Construire une liste par ajouts successifs',
      `On veut que le programme suivant affiche la liste \`[${L.join(', ')}]\`.${P(['L = []', `for k in range(${s}, ${n + 1}):`, '    _____', 'print(L)'])}Par quelle instruction faut-il remplacer \`_____\` ?`,
      `L.append(${ft})`,
      [`L = ${ft}`, 'L.append(k)', `L[k] = ${ft}`, `append(L, ${ft})`],
      'À chaque tour de boucle, la liste doit s\'allonger d\'un élément.',
      `Au premier tour, \`k\` vaut ${s} et l'élément ajouté doit être ${ff(s)}.`,
      `La méthode \`append\` ajoute un élément à la fin de la liste : \`L.append(${ft})\` ajoute successivement ${L.join(', ')}. (L'instruction \`L[k] = …\` provoquerait une erreur, car la liste est vide au départ.)`
    );
  },
_1S3_fillT2() {
    const P = (l) => this._1S3_py(l);
    const v = this.randInt(0, 2);
    if (v === 2) {
      const geo = Math.random() < 0.5;
      const u0 = this.randInt(1, 6);
      const r = geo ? this.randChoice([2, 3]) : this.randInt(1, 5);
      const n = this.randInt(3, 6);
      const us = [u0];
      for (let k = 1; k < n; k++) us.push(geo ? us[k - 1] * r : us[k - 1] + r);
      const sum = us.reduce((x, y) => x + y, 0);
      return this._1S3_fill(2, 'Compléter un accumulateur',
        'Calculer une somme de termes avec un accumulateur',
        `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${geo ? `$u_{n+1} = ${r}u_n$` : `$u_{n+1} = u_n + ${r}$`}. On veut que le programme suivant affiche la somme $u_0 + u_1 + \\dots + u_{${n - 1}}$.${P(['s = 0', `u = ${u0}`, `for k in range(${n}):`, '    _____', `    u = ${geo ? `${r} * u` : `u + ${r}`}`, 'print(s)'])}Par quelle instruction faut-il remplacer \`_____\` ?`,
        's = s + u',
        ['s = u', 's = s + k', 'u = s + u', 's + u = s'],
        'Un accumulateur ajoute à chaque tour le terme courant au total déjà obtenu.',
        `Après le premier tour, \`s\` doit valoir $u_0 = ${u0}$.`,
        `À chaque tour, on ajoute le terme courant : \`s = s + u\`. On obtient $${us.join(' + ')} = ${sum}$.`
      );
    }
    const a = this.randChoice([2, 3]);
    const b = this.randNonZero(-5, 5);
    const u0 = this.randInt(-3, 6);
    const n = this.randInt(3, 6);
    if (a * u0 + b === u0) return this._1S3_fillT2();
    const sg = `${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
    const us = [u0];
    for (let k = 0; k <= n; k++) us.push(a * us[k] + b);
    const rhs = `${a} * u ${sg}`;
    const tex = `$u_{n+1} = ${a}u_n ${sg}$`;
    if (v === 1) {
      return this._1S3_fill(2, 'Compléter le nombre de tours',
        'Calculer un terme d\'une suite récurrente avec une boucle',
        `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${tex}. On veut que le programme suivant affiche $u_{${n}}$.${P([`u = ${u0}`, 'for k in range(_____):', `    u = ${rhs}`, 'print(u)'])}Par quoi faut-il remplacer \`_____\` ?`,
        String(n),
        [String(n - 1), String(n + 1), `1, ${n}`],
        'Chaque tour de boucle fait passer d\'un terme au suivant.',
        `Compte le nombre de tours nécessaires pour aller de $u_0$ à $u_{${n}}$.`,
        `Il faut ${n} tours pour passer de $u_0$ à $u_{${n}}$ : on écrit \`range(${n})\`, et le programme affiche $u_{${n}} = ${us[n]}$.`
      );
    }
    const bad = [`u = ${a} * (u ${sg})`, `u == ${rhs}`, `${rhs} = u`];
    if (a * n + b !== us[n]) bad.push(`u = ${a} * k ${sg}`);
    return this._1S3_fill(2, 'Traduire un algorithme en Python',
      'Traduire en Python un algorithme écrit en langage naturel',
      `Voici un algorithme écrit en langage naturel.${this._1S3_txt([`u ← ${u0}`, `Pour k allant de 1 à ${n}`, `    u ← ${a} × u ${sg}`, 'Fin Pour', 'Afficher u'])}On le traduit en Python. Par quelle instruction faut-il remplacer \`_____\` ?${P([`u = ${u0}`, `for k in range(1, ${n + 1}):`, '    _____', 'print(u)'])}`,
      `u = ${rhs}`,
      bad,
      'Le symbole ← note une affectation : la variable de gauche reçoit la valeur calculée à droite.',
      `Au premier tour, \`u\` doit passer de $${u0}$ à $${us[1]}$.`,
      `L'affectation « u ← ${a} × u ${sg} » s'écrit en Python \`u = ${rhs}\` (le signe \`==\` est un test d'égalité, pas une affectation). Le programme affiche ${this._1S3_n(us[n])}.`
    );
  },
_1S3_fillT3() {
    const P = (l) => this._1S3_py(l);
    const v = this.randInt(0, 2);
    if (v === 2) {
      const grow = Math.random() < 0.5;
      const u0 = this.randChoice([100, 200, 500, 1000]);
      const t = this.randChoice([2, 3, 4, 5, 8, 10, 20, 25]);
      const A = Math.round(u0 * (grow ? this.randChoice([1.5, 2, 3]) : this.randChoice([0.5, 0.2, 0.1, 0.25])));
      const go = (u) => (grow ? u < A : u > A);
      const f = (u) => (grow ? u + t * u / 100 : u - t * u / 100);
      const run = (step) => { let u = u0; let n = 0; while (go(u) && n < 300000) { u = step(u); n++; } return n; };
      const n = run(f);
      const vals = [u0];
      for (let k = 0; k < n; k++) vals.push(f(vals[k]));
      const cands = grow
        ? [[`u = u + ${t} / 100`, (u) => u + t / 100], [`u = ${100 + t} * u`, (u) => (100 + t) * u], [`u = u + ${t}`, (u) => u + t]]
        : [[`u = u - ${t} / 100`, (u) => u - t / 100], [`u = ${t} * u / 100`, (u) => t * u / 100], [`u = u - ${t}`, (u) => u - t]];
      const bad = cands.filter((c) => run(c[1]) !== n).map((c) => c[0]);
      if (bad.length < 3 || n < 2 || !this._1S3_safe(vals, A)) return this._1S3_fillT3();
      const good = `u = u ${grow ? '+' : '-'} ${t} * u / 100`;
      const rel = (x) => `${Math.abs(x - Math.round(x * 100) / 100) < 1e-9 ? '' : 'environ '}$${this.dec(x, 2)}$`;
      return this._1S3_fill(3, 'Compléter une évolution en pourcentage',
        'Programmer un algorithme de seuil à partir d\'une situation',
        `Une quantité vaut ${u0} au départ et ${grow ? 'augmente' : 'diminue'} de $${t}\\,\\%$ à chaque étape. On veut que le programme suivant affiche le nombre d'étapes nécessaires pour qu'elle devienne ${grow ? 'supérieure ou égale' : 'inférieure ou égale'} à ${A}.${P([`u = ${u0}`, 'n = 0', `while u ${grow ? '<' : '>'} ${A}:`, '    _____', '    n = n + 1', 'print(n)'])}Par quelle instruction faut-il remplacer \`_____\` ?`,
        good,
        bad,
        `${grow ? 'Augmenter' : 'Diminuer'} une quantité de $${t}\\,\\%$, c'est lui ${grow ? 'ajouter' : 'retirer'} $${t}\\,\\%$ de sa valeur.`,
        `Après la première étape, \`u\` doit valoir ${this.dec(vals[1], 2)}.`,
        `On écrit \`${good}\`. Après ${n - 1} étape${n - 1 > 1 ? 's' : ''}, \`u\` vaut ${rel(vals[n - 1])}, et après ${n} étapes, ${rel(vals[n])} : le programme affiche ${this._1S3_n(n)}.`
      );
    }
    const grow = Math.random() < 0.5;
    const k = this.randInt(3, 6);
    let q; let u0; let A; let stepPy; let stepTxt; let stepTex; let f; let wrongs;
    if (grow) {
      q = this.randChoice([2, 3]);
      u0 = this.randInt(1, 9);
      A = u0 * q ** k;
      stepPy = `u = ${q} * u`;
      stepTxt = `u ← ${q} × u`;
      stepTex = `$u_{n+1} = ${q}u_n$`;
      f = (u) => q * u;
      wrongs = [[`u = ${q + 1} * u`, (u) => (q + 1) * u], [`u = u + ${q}`, (u) => u + q], [`${q} * u = u`, null]];
    } else {
      q = 2;
      A = this.randInt(1, 9);
      u0 = A * 2 ** k;
      stepPy = 'u = u / 2';
      stepTxt = 'u ← u / 2';
      stepTex = '$u_{n+1} = \\frac{u_n}{2}$';
      f = (u) => u / 2;
      wrongs = [['u = u / 3', (u) => u / 3], ['u = u - 2', (u) => u - 2], ['u / 2 = u', null]];
    }
    if (v === 0) {
      const strict = Math.random() < 0.5;
      const conds = [`u < ${A}`, `u <= ${A}`, `u > ${A}`, `u >= ${A}`];
      const good = grow ? conds[strict ? 1 : 0] : conds[strict ? 3 : 2];
      const nf = strict ? k + 1 : k;
      const vals = [u0];
      for (let i = 0; i < nf; i++) vals.push(f(vals[i]));
      const cmpTex = grow ? (strict ? '>' : '\\ge') : (strict ? '<' : '\\le');
      return this._1S3_fill(3, 'Compléter la condition d\'un seuil',
        'Écrire la condition de continuation d\'une boucle while',
        `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${stepTex}. On veut que le programme suivant affiche le plus petit entier $n$ tel que $u_n ${cmpTex} ${A}$.${P([`u = ${u0}`, 'n = 0', 'while _____:', `    ${stepPy}`, '    n = n + 1', 'print(n)'])}Par quelle condition faut-il remplacer \`_____\` ?`,
        good,
        conds.filter((c) => c !== good),
        'La condition du `while` est la condition pour **continuer** : c\'est le contraire de la condition d\'arrêt.',
        `Le terme $u_{${k}}$ vaut exactement ${A} : la boucle doit-elle s'arrêter pour cette valeur ?`,
        `La boucle doit continuer tant que l'on n'a pas $u_n ${cmpTex} ${A}$, donc tant que \`${good}\`. Les termes sont $${vals.map((x) => this.dec(x)).join(' ; ')}$ : le programme affiche ${this._1S3_n(nf)}.`
      );
    }
    const line = Math.random() < 0.5;
    const code = [`u = ${u0}`, 'n = 0', `while u ${grow ? '<' : '>'} ${A}:`, line ? '    _____' : `    ${stepPy}`, line ? '    n = n + 1' : '    _____', 'print(n)'];
    const texte = this._1S3_txt([`u ← ${u0}`, 'n ← 0', `Tant que u ${grow ? '<' : '>'} ${A}`, `    ${stepTxt}`, '    n ← n + 1', 'Fin Tant que', 'Afficher n']);
    const run = (step) => { let u = u0; let n = 0; while ((grow ? u < A : u > A) && n < 300000) { u = step(u); n++; } return n; };
    const badStep = wrongs.filter((w) => !w[1] || run(w[1]) !== k).map((w) => w[0]);
    if (line && badStep.length < 3) return this._1S3_fillT3();
    return this._1S3_fill(3, 'Traduire un algorithme de seuil',
      'Traduire en Python un algorithme écrit en langage naturel',
      `Voici un algorithme écrit en langage naturel.${texte}On le traduit en Python. Par quelle instruction faut-il remplacer \`_____\` ?${P(code)}`,
      line ? stepPy : 'n = n + 1',
      line ? badStep : ['n = u + 1', `n = n + ${q}`, 'n == n + 1', 'n + 1 = n'],
      'Le symbole ← note une affectation : la variable de gauche reçoit la valeur calculée à droite.',
      line ? `Au premier tour, \`u\` doit passer de ${u0} à ${this.dec(f(u0))}.` : 'La variable `n` compte le nombre de passages dans la boucle.',
      `L'affectation « ${line ? stepTxt : 'n ← n + 1'} » s'écrit en Python \`${line ? stepPy : 'n = n + 1'}\`. Le programme affiche ${this._1S3_n(k)}.`
    );
  },
_1S3_fillT4() {
    const P = (l) => this._1S3_py(l);
    const v = this.randInt(0, 2);
    if (v === 2) {
      const p = this.randChoice([0.5, 0.25, 0.125]);
      const cube = Math.random() < 0.35;
      let A = cube ? this.randInt(3, 60) : this.randInt(2, 90);
      while (cube ? Number.isInteger(Math.round(Math.cbrt(A) * 1e9) / 1e9) : Number.isInteger(Math.sqrt(A))) A++;
      const expr = cube ? 'x * x * x' : 'x * x';
      const f = (x) => (cube ? x * x * x : x * x);
      const run = (go) => { let x = 0; while (go(x)) x += p; return x; };
      const xf = run((x) => f(x) < A);
      const cands = cube
        ? [[`x * x * x > ${A}`, (x) => x * x * x > A], [`x * x < ${A}`, (x) => x * x < A], [`x < ${A}`, (x) => x < A], [`x * x * x == ${A}`, (x) => x * x * x === A]]
        : [[`x * x > ${A}`, (x) => x * x > A], [`x < ${A}`, (x) => x < A], [`x * x == ${A}`, (x) => x * x === A]];
      const bad = cands.filter((c) => run(c[1]) !== xf).map((c) => c[0]);
      if (bad.length < 3) return this._1S3_fillT4();
      const root = cube ? `\\sqrt[3]{${A}}` : `\\sqrt{${A}}`;
      return this._1S3_fill(4, 'Compléter un balayage',
        'Approcher une racine par balayage',
        `On veut que le programme suivant affiche un encadrement de $${root}$ entre deux multiples consécutifs de $${this.dec(p, 3)}$.${P(['x = 0', 'while _____:', `    x = x + ${p}`, `print(x - ${p}, x)`])}Par quelle condition faut-il remplacer \`_____\` ?`,
        `${expr} < ${A}`,
        bad,
        '`x` doit augmenter tant que l\'on n\'a pas atteint la valeur cherchée.',
        `On s'arrête au premier multiple de $${this.dec(p, 3)}$ dont le ${cube ? 'cube' : 'carré'} atteint ${A}.`,
        `La boucle continue tant que $x^${cube ? 3 : 2} < ${A}$, donc la condition est \`${expr} < ${A}\`. Elle s'arrête pour $x = ${this.dec(xf, 4)}$ : $${this.dec(xf - p, 4)} < ${root} \\le ${this.dec(xf, 4)}$.`
      );
    }
    const freq = ['', 'def frequence(N):', '    c = 0', '    for i in range(N):', '        c = c + experience()', '    return c / N', '', 'print(frequence(100000))'];
    if (v === 0) {
      const M = this.randChoice([4, 5, 6, 8, 10]);
      const c = this.randChoice(Array.from({ length: M - 2 }, (_, i) => i + 2).filter((x) => 2 * x !== M));
      const p = this.frac(c, M);
      const bad = [`a < ${c}`, `a > ${c}`, `a == ${c}`];
      if (2 * c !== M + 1) bad.push(`a >= ${c}`);
      return this._1S3_fill(4, 'Compléter une simulation',
        'Simuler un événement de probabilité donnée',
        `On lance un dé équilibré à ${M} faces, numérotées de 1 à ${M}. On veut que la fonction \`experience\` renvoie 1 avec la probabilité $${p}$.${P(['from random import randint', '', 'def experience():', `    a = randint(1, ${M})`, '    if _____:', '        return 1', '    return 0', ...freq])}Par quelle condition faut-il remplacer \`_____\` ?`,
        `a <= ${c}`,
        bad,
        `La probabilité s'obtient en comptant les faces favorables parmi les ${M} faces équiprobables.`,
        `Il faut exactement ${c} faces favorables.`,
        `La condition \`a <= ${c}\` est vraie pour ${c === 2 ? 'les 2 faces 1 et 2' : `les ${c} faces de 1 à ${c}`}, soit la probabilité $\\frac{${c}}{${M}}${this.gcd(c, M) > 1 ? ` = ${p}` : ''}$.`
      );
    }
    const F = this.randChoice([4, 6, 8, 10]);
    const s = this.randInt(4, 2 * F - 2);
    const evs = [
      [`la somme des deux résultats vaut ${s}`, `a + b == ${s}`, [`a + b = ${s}`, `a + b >= ${s}`, `a * b == ${s}`],
        'En Python, `==` teste une égalité, alors que `=` est une affectation.', 'La condition doit porter sur la somme `a + b`.'],
      ['les deux résultats sont égaux', 'a == b', ['a = b', 'a + b == 2', 'a != b'],
        'En Python, `==` teste une égalité, alors que `=` est une affectation.', 'Compare directement les variables `a` et `b`.'],
      ['le premier résultat est pair', 'a % 2 == 0', ['a / 2 == 0', 'a % 2 == 1', 'a // 2 == 0'],
        'Un entier est pair lorsque le reste de sa division par 2 est nul.', '`a % 2` donne le reste de la division de `a` par 2.'],
      [`la somme des deux résultats est au moins égale à ${s}`, `a + b >= ${s}`, [`a + b > ${s}`, `a + b <= ${s}`, `a * b >= ${s}`],
        'La condition porte sur la somme `a + b`, et « au moins égale » signifie que la valeur limite est comprise.', `La condition doit être vraie lorsque la somme vaut exactement ${s}.`]
    ];
    const [phrase, good, bad, h1, h2] = this.randChoice(evs);
    return this._1S3_fill(4, 'Compléter un test sur deux dés',
      'Traduire un événement par une condition Python',
      `On lance deux dés équilibrés à ${F} faces. On veut que la fonction \`experience\` renvoie 1 lorsque ${phrase}, et 0 sinon.${P(['from random import randint', '', 'def experience():', `    a = randint(1, ${F})`, `    b = randint(1, ${F})`, '    if _____:', '        return 1', '    return 0', ...freq])}Par quelle condition faut-il remplacer \`_____\` ?`,
      good,
      bad,
      h1,
      h2,
      `L'événement « ${phrase} » se traduit par la condition \`${good}\`.`
    );
  },
gen_1S3(tier) {
    const T = '1S3';
    const P = (l) => this._1S3_py(l);
    const N = (v) => this._1S3_n(v);
    const LS = (L) => this._1S3_list(L);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 3) return this._1S3_fillT1();
      if (fam === 0) {
        const L = Array.from({ length: this.randInt(4, 6) }, () => this.randInt(0, 20));
        const code = [`L = [${L.join(', ')}]`];
        const M = L.slice();
        const ops = [];
        if (Math.random() < 0.7) { const v = this.randInt(1, 30); code.push(`L.append(${v})`); M.push(v); ops.push(`\`L.append(${v})\` ajoute ${v} à la fin`); }
        if (Math.random() < 0.6) { const i = this.randInt(0, M.length - 1); const w = this.randInt(0, 40); code.push(`L[${i}] = ${w}`); M[i] = w; ops.push(`\`L[${i}] = ${w}\` remplace l'élément d'indice ${i}`); }
        const ask = this.randInt(0, 3);
        let expr; let val; let ds;
        if (ask === 0) { const k = this.randInt(1, M.length - 2); expr = `L[${k}]`; val = M[k]; ds = [M[k - 1], M[k + 1], k]; } else if (ask === 1) { expr = 'L[-1]'; val = M[M.length - 1]; ds = [M[0], M[M.length - 2], M.length]; } else if (ask === 2) { expr = 'len(L)'; val = M.length; ds = [M.length - 1, M.length + 1, M[M.length - 1]]; } else { expr = 'L[len(L) - 2]'; val = M[M.length - 2]; ds = [M[M.length - 1], M[M.length - 3], M.length - 2]; }
        return this.makeMcq(T, 1, 'Indices et longueur d\'une liste',
          'Manipuler les indices, append et len',
          `Qu'affiche le programme Python suivant ?${P([...code, `print(${expr})`])}`,
          N(val),
          ds.map(N),
          'Les indices d\'une liste commencent à 0 ; `L[-1]` est le dernier élément.',
          '`len(L)` est le nombre d\'éléments de la liste.',
          `${ops.length ? ops.join(', puis ') + '. ' : ''}La liste vaut alors \`[${M.join(', ')}]\`. \`${expr}\` vaut ${N(val)}.`
        );
      }
      if (fam === 1) {
        const forms = [
          ['k ** 2', (k) => k * k],
          ['2 * k + 1', (k) => 2 * k + 1],
          ['3 * k - 2', (k) => 3 * k - 2],
          ['k * (k + 1)', (k) => k * (k + 1)],
          ['10 - k', (k) => 10 - k]
        ];
        const [ft, ff] = this.randChoice(forms);
        const a = this.randInt(0, 4);
        const b = a + this.randInt(3, 6);
        const rng = a === 0 ? `range(${b})` : `range(${a}, ${b})`;
        const L = [];
        for (let k = a; k < b; k++) L.push(ff(k));
        const ask = this.randInt(0, 2);
        let expr; let ans; let ds;
        if (ask === 0) {
          const i = this.randInt(1, L.length - 1);
          expr = `L[${i}]`; ans = N(L[i]);
          ds = [N(ff(i)), N(L[i - 1]), N(ff(a + i + 1))];
          if (a === 0) ds[0] = N(ff(i + 2));
        } else if (ask === 1) {
          expr = 'len(L)'; ans = N(L.length); ds = [N(b - a + 1), N(b), N(L[L.length - 1])];
        } else {
          expr = 'L'; ans = LS(L);
          ds = [LS([...L, ff(b)]), LS(L.slice(1).concat([ff(b)])), LS(L.map((_, i) => ff(i + (a === 0 ? 1 : 0))))];
        }
        return this.makeMcq(T, 1, 'Liste en compréhension',
          'Construire une liste en compréhension',
          `Qu'affiche le programme Python suivant ?${P([`L = [${ft} for k in ${rng}]`, `print(${expr})`])}`,
          ans,
          ds,
          `\`${rng}\` parcourt les entiers de ${a} à ${b - 1}.`,
          `L'élément d'indice $i$ est obtenu pour \`k = ${a} + i\`.`,
          `Pour \`k\` allant de ${a} à ${b - 1}, on calcule \`${ft}\` : \`L = [${L.join(', ')}]\` (${L.length} éléments). Donc \`${expr}\` vaut ${ans}.`
        );
      }
      const n0 = this.randInt(15, 60);
      const d = this.randChoice([3, 4, 5, 6, 7]);
      const L = [];
      for (let k = 1; k < n0; k++) if (k % d === 0) L.push(k);
      if (L.length < 2) return this.gen_1S3(1);
      const ask = this.randInt(0, 2);
      const sum = L.reduce((x, y) => x + y, 0);
      const expr = ['len(L)', 'sum(L)', 'L[-1]'][ask];
      const val = [L.length, sum, L[L.length - 1]][ask];
      const withEnd = n0 % d === 0 ? [L.length + 1, sum + n0, n0][ask] : [L.length - 1, sum - L[L.length - 1], L[L.length - 2]][ask];
      return this.makeMcq(T, 1, 'Liste filtrée',
        'Construire une liste en compréhension avec une condition',
        `Qu'affiche le programme Python suivant ?${P([`L = [k for k in range(1, ${n0}) if k % ${d} == 0]`, `print(${expr})`])}`,
        N(val),
        [N(withEnd), N(Math.floor(n0 / d) + 1), N(val + d), N(L[0])],
        `La liste contient les entiers $k$ de 1 à ${n0 - 1} qui sont multiples de ${d}.`,
        '`sum(L)` est la somme des éléments, `L[-1]` le dernier élément.',
        `\`L = [${L.join(', ')}]\`. Donc \`${expr}\` vaut ${N(val)}.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 4);
      if (fam === 4) return this._1S3_fillT2();
      if (fam === 0) {
        const a = this.randChoice([2, 3, -1, -2]);
        const b = this.randInt(-5, 5);
        const u0 = this.randInt(-3, 6);
        const n = this.randInt(3, 6);
        const dep = Math.random() < 0.3;
        const step = (u, k) => (dep ? u + 2 * k + 1 : a * u + b);
        const us = [u0];
        for (let k = 0; k <= n; k++) us.push(step(us[k], k));
        const rhs = dep ? 'u + 2 * k + 1' : `${a === -1 ? '-u' : `${a} * u`}${b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : ''}`;
        return this.makeMcq(T, 2, 'Calculer un terme d\'une suite',
          'Calculer un terme d\'une suite récurrente avec une boucle',
          `On considère le programme Python suivant.${P([`u = ${u0}`, `for k in range(${n}):`, `    u = ${rhs}`, 'print(u)'])}Quelle valeur affiche-t-il ?`,
          N(us[n]),
          [N(us[n - 1]), N(us[n + 1]), N(us[n] + 1)],
          `La boucle est exécutée ${n} fois : à la fin, \`u\` contient le terme $u_{${n}}$.`,
          'Calcule les termes successifs à partir de $u_0$.',
          `On obtient successivement $u_0 = ${u0}$${us.slice(1, n + 1).map((v, i) => `, $u_{${i + 1}} = ${v}$`).join('')}. Le programme affiche ${N(us[n])}.`
        );
      }
      if (fam === 1) {
        const geo = Math.random() < 0.5;
        const u0 = this.randInt(1, 6);
        const r = geo ? this.randChoice([2, 3]) : this.randInt(-3, 5) || 2;
        const n = this.randInt(4, 7);
        const us = [u0];
        for (let k = 1; k <= n + 1; k++) us.push(geo ? us[k - 1] * r : us[k - 1] + r);
        if (us.slice(0, n).includes(0)) return this.gen_1S3(2);
        const s = us.slice(0, n).reduce((x, y) => x + y, 0);
        return this.makeMcq(T, 2, 'Somme de termes d\'une suite',
          'Calculer une somme de termes avec un accumulateur',
          `Qu'affiche le programme Python suivant ?${P(['s = 0', `u = ${u0}`, `for k in range(${n}):`, '    s = s + u', `    u = ${geo ? `${r} * u` : `u ${r < 0 ? '-' : '+'} ${Math.abs(r)}`}`, 'print(s)'])}`,
          N(s),
          [N(s + us[n]), N(s - u0), N(us[n]), N(us[n - 1])],
          `La boucle ajoute ${n} termes à \`s\`, en commençant par $u_0 = ${u0}$.`,
          'L\'ajout à `s` a lieu **avant** le calcul du terme suivant.',
          `\`s\` reçoit $u_0 + u_1 + \\dots + u_{${n - 1}}$ = $${us.slice(0, n).map((v) => this.paren(v)).join(' + ')} = ${s}$. Le programme affiche ${N(s)}.`
        );
      }
      if (fam === 2) {
        const a = this.randChoice([2, 3, -2]);
        const b = this.randInt(-4, 4);
        const u0 = this.randInt(-2, 5);
        const n = 3;
        const us = [u0];
        for (let k = 0; k < n + 1; k++) us.push(a * us[k] + b);
        const rhs = `${a} * L[k]${b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : ''}`;
        const wrong = [u0];
        for (let k = 0; k < n; k++) wrong.push(a * (wrong[k] + b));
        return this._xa([`(${us.slice(0, 4).join(';')})`, 'Saisir les quatre éléments de la liste affichée sous la forme (a ; b ; c ; d).'], T, 2, 'Liste des premiers termes',
          'Stocker les termes d\'une suite dans une liste',
          `Qu'affiche le programme Python suivant ?${P([`L = [${u0}]`, `for k in range(${n}):`, `    L.append(${rhs})`, 'print(L)'])}`,
          LS(us.slice(0, n + 1)),
          [LS(us.slice(1, n + 1)), LS(us.slice(0, n + 2)), LS(wrong), LS(us.slice(0, n))],
          '`L[k]` est le terme d\'indice $k$ ; `append` ajoute le terme suivant à la fin de la liste.',
          `La liste finale contient ${n + 1} termes : $u_0$ à $u_{${n}}$.`,
          `$u_0 = ${u0}$ puis $u_{k+1} = ${a}u_k ${this.formatSign(b).replace('+ 0', '')}$${b ? '' : ''} : ${us.slice(1, n + 1).map((v, i) => `$u_{${i + 1}} = ${v}$`).join(', ')}. Le programme affiche ${LS(us.slice(0, n + 1))}.`
        );
      }
      const a = this.randNonZero(-3, 3);
      const b = this.randInt(-5, 5);
      const c = this.randInt(-6, 6);
      const m = this.randInt(1, 8);
      const u = (n) => a * n * n + b * n + c;
      const terms = [`${a === 1 ? '' : a === -1 ? '-' : a + ' * '}n ** 2`];
      if (b) terms.push(`${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + ' * '}n`);
      if (c) terms.push(`${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
      const d = u(m + 1) - u(m);
      return this.makeMcq(T, 2, 'Suite définie explicitement',
        'Calculer avec une suite définie par une fonction Python',
        `Qu'affiche le programme Python suivant ?${P(['def u(n):', `    return ${terms.join(' ')}`, '', `print(u(${m + 1}) - u(${m}))`])}`,
        N(d),
        [N(u(m + 1)), N(u(m)), N(-d), N(a + b)],
        `\`u(n)\` renvoie $u_n = ${this.polyX([a, b, c], 'n')}$.`,
        `Calcule $u_{${m + 1}}$ et $u_{${m}}$ séparément.`,
        `$u_{${m + 1}} = ${u(m + 1)}$ et $u_{${m}} = ${u(m)}$, donc le programme affiche ${u(m) === 0 ? N(d) : `$${u(m + 1)} - ${this.paren(u(m))} = ${d}$`}.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 4);
      if (fam === 4) return this._1S3_fillT3();
      if (fam === 0) {
        const grow = Math.random() < 0.55;
        const u0 = this.randChoice([100, 200, 500, 1000, 1500, 2000, 5000]);
        const q = grow ? this.randChoice([1.02, 1.03, 1.05, 1.1, 1.2, 1.25, 1.5]) : this.randChoice([0.5, 0.75, 0.8, 0.9, 0.95]);
        const mult = grow ? this.randChoice([1.5, 2, 3, 5]) : this.randChoice([0.5, 0.2, 0.1, 0.25]);
        const S = Math.round(u0 * mult);
        let u = u0; let n = 0; const vals = [u];
        while (grow ? u < S : u > S) { u = u * q; n++; vals.push(u); }
        if (!this._1S3_safe(vals, S) || n < 2) return this.gen_1S3(3);
        const qT = String(q);
        const lin = Math.ceil(Math.abs(S - u0) / (u0 * Math.abs(q - 1)) - 1e-9);
        return this.makeMcq(T, 3, 'Algorithme de seuil',
          'Déterminer un seuil avec une boucle while',
          `Une quantité vaut ${u0} à l'instant 0 et est multipliée par $${this.dec(q)}$ à chaque étape. Qu'affiche le programme suivant ?${P([`u = ${u0}`, 'n = 0', `while u ${grow ? '<' : '>'} ${S}:`, `    u = u * ${qT}`, '    n = n + 1', 'print(n)'])}`,
          N(n),
          [N(n - 1), N(n + 1), N(lin === n ? n + 2 : lin)],
          `On a $u_n = ${u0} \\times ${this.dec(q)}^n$ ; la boucle s'arrête au premier $n$ tel que $u_n ${grow ? '\\ge' : '\\le'} ${S}$.`,
          'Calcule quelques termes à la calculatrice autour du seuil.',
          `$u_{${n - 1}} \\approx ${this.dec(vals[n - 1], 2)}$, ${grow ? 'strictement inférieur' : 'strictement supérieur'} à ${S}, et $u_{${n}} \\approx ${this.dec(vals[n], 2)}$, ${grow ? 'supérieur ou égal' : 'inférieur ou égal'} à ${S} : la boucle s'arrête pour $n = ${n}$. Le programme affiche ${N(n)}.`
        );
      }
      if (fam === 1) {
        const a = this.randChoice([0.5, 0.8, 0.9, 0.6, 0.75]);
        const l = this.randInt(2, 20);
        const b = Math.round(l * (1 - a) * 100) / 100;
        const down = Math.random() < 0.5;
        const u0 = down ? l + this.randInt(5, 40) : l - this.randInt(5, 40);
        const eps = this.randChoice([1, 0.5, 0.1, 0.01]);
        const S = down ? l + eps : l - eps;
        let u = u0; let n = 0; const vals = [u];
        while (down ? u > S : u < S) { u = a * u + b; n++; vals.push(u); }
        if (!this._1S3_safe(vals, S) || n < 2 || n > 200) return this.gen_1S3(3);
        const ST = String(Math.round(S * 100) / 100);
        return this.makeMcq(T, 3, 'Seuil pour une suite arithmético-géométrique',
          'Interpréter et exécuter un algorithme de seuil',
          `On considère la suite définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.dec(a)}u_n + ${this.dec(b)}$, qui converge vers $${l}$. Qu'affiche le programme suivant ?${P([`u = ${u0}`, 'n = 0', `while u ${down ? '>' : '<'} ${ST}:`, `    u = ${a} * u + ${b}`, '    n = n + 1', 'print(n)'])}`,
          N(n),
          [N(n - 1), N(n + 1), N(n + 2)],
          `On a $u_n - ${l} = (u_0 - ${l}) \\times ${this.dec(a)}^n$.`,
          `La boucle s'arrête au premier $n$ tel que $u_n ${down ? '\\le' : '\\ge'} ${this.dec(S)}$.`,
          `$u_n = ${l} ${down ? '+' : '-'} ${Math.abs(u0 - l)} \\times ${this.dec(a)}^n$. On cherche le premier $n$ tel que $${Math.abs(u0 - l)} \\times ${this.dec(a)}^n \\le ${this.dec(eps)}$ : $u_{${n - 1}} \\approx ${this.dec(vals[n - 1], 4)}$ et $u_{${n}} \\approx ${this.dec(vals[n], 4)}$. Le programme affiche ${N(n)}.`
        );
      }
      if (fam === 2) {
        const forms = [
          ['n ** 2', (k) => k * k, '$1^2 + 2^2 + \\dots + n^2$'],
          ['2 ** n', (k) => 2 ** k, '$2^1 + 2^2 + \\dots + 2^n$'],
          ['3 * n', (k) => 3 * k, '$3 \\times (1 + 2 + \\dots + n)$'],
          ['n ** 3', (k) => k ** 3, '$1^3 + 2^3 + \\dots + n^3$']
        ];
        const [ft, ff, fm] = this.randChoice(forms);
        const S = this.randInt(50, 2000);
        let s = 0; let n = 0; const ss = [];
        while (s < S) { n++; s += ff(n); ss.push(s); }
        if (n < 3) return this.gen_1S3(3);
        return this.makeMcq(T, 3, 'Seuil pour une somme',
          'Programmer une recherche de seuil pour une somme',
          `Qu'affiche le programme Python suivant ?${P(['s = 0', 'n = 0', `while s < ${S}:`, '    n = n + 1', `    s = s + ${ft}`, 'print(n)'])}`,
          N(n),
          [N(n - 1), N(n + 1), N(s)],
          `Après le tour où \`n\` prend la valeur $n$, \`s\` vaut ${fm}.`,
          `Cherche le premier $n$ pour lequel cette somme atteint ${S}.`,
          `Pour $n = ${n - 1}$, la somme vaut $${ss[n - 2]}$, inférieure à $${S}$ ; pour $n = ${n}$, elle vaut $${s}$, supérieure ou égale à $${S}$. Le programme affiche ${N(n)}.`
        );
      }
      const q = this.randChoice([2, 3]);
      const c = this.randInt(0, 3);
      const u0 = this.randInt(c + 2, c + 6);
      const A = this.randChoice([100, 500, 1000, 5000, 10000, 50000, 100000]);
      let u = u0; let n = 0; const vals = [u];
      while (u <= A) { u = q * u - c; n++; vals.push(u); }
      return this.makeMcq(T, 3, 'Fonction seuil',
        'Écrire et utiliser une fonction de seuil',
        `Qu'affiche le programme Python suivant ?${P(['def seuil(A):', `    u = ${u0}`, '    n = 0', '    while u <= A:', `        u = ${q} * u${c ? ` - ${c}` : ''}`, '        n = n + 1', '    return n', '', `print(seuil(${A}))`])}`,
        N(n),
        [N(n - 1), N(n + 1), N(u)],
        `La fonction renvoie le premier rang $n$ tel que $u_n > ${A}$.`,
        'Calcule les termes successifs jusqu\'à dépasser le seuil.',
        `Termes successifs : ${vals.join(' ; ')}. Le premier terme strictement supérieur à ${A} est $u_{${n}} = ${u}$ : le programme affiche ${N(n)}.`
      );
    }
    const fam = this.randInt(0, 3);
    if (fam === 3) return this._1S3_fillT4();
    if (fam === 0) {
      const F = this.randChoice([4, 6, 8, 10]);
      const two = Math.random() < 0.6;
      let cond; let test;
      if (!two) {
        const k = this.randInt(2, F);
        const opts = [
          [`a >= ${k}`, (a) => a >= k],
          ['a % 2 == 0', (a) => a % 2 === 0],
          [`a == 1 or a == ${F}`, (a) => a === 1 || a === F],
          [`a * a > ${k * 2}`, (a) => a * a > 2 * k],
          [`a % 3 == 0`, (a) => a % 3 === 0]
        ];
        [cond, test] = this.randChoice(opts);
      } else {
        const s = this.randInt(3, 2 * F - 1);
        const m = this.randInt(2, F * F - 1);
        const opts = [
          [`a + b == ${s}`, (a, b) => a + b === s],
          [`a + b >= ${s}`, (a, b) => a + b >= s],
          ['a == b', (a, b) => a === b],
          [`a * b > ${m}`, (a, b) => a * b > m],
          ['a > b', (a, b) => a > b]
        ];
        [cond, test] = this.randChoice(opts);
      }
      let fav = 0; let tot = 0;
      for (let a = 1; a <= F; a++) for (let b = 1; b <= (two ? F : 1); b++) { tot++; if (test(a, b)) fav++; }
      if (fav === 0 || fav === tot) return this.gen_1S3(4);
      const Nsim = this.randChoice([1000, 10000, 100000]);
      const code = ['from random import randint', '', 'def experience():', `    a = randint(1, ${F})`];
      if (two) code.push(`    b = randint(1, ${F})`);
      code.push(`    if ${cond}:`, '        return 1', '    return 0', '', 'def frequence(N):', '    c = 0', '    for i in range(N):', '        c = c + experience()', '    return c / N', '', `print(frequence(${Nsim}))`);
      const p = this.frac(fav, tot);
      return this.makeMcq(T, 4, 'Simulation et fréquence',
        'Interpréter un programme de simulation',
        `On ${two ? `lance deux dés équilibrés à ${F} faces` : `lance un dé équilibré à ${F} faces`} et on simule l'expérience avec le programme suivant.${P(code)}Autour de quelle valeur la valeur affichée fluctue-t-elle d'une exécution à l'autre ?`,
        `$${p}$`,
        [`$${this.frac(tot - fav, tot)}$`, `$${this.frac(fav + 1, tot)}$`, `$${this.frac(1, F)}$`, `$${this.frac(fav, two ? 2 * F : F + 1)}$`, `$${this.frac(fav - 1, tot)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
        '`frequence(N)` renvoie la fréquence de l\'événement « la condition est vraie » sur N répétitions.',
        `Pour N grand, la fréquence est proche de la probabilité de l'événement : compte les issues favorables parmi les ${tot} issues équiprobables.`,
        `Il y a ${tot} issues équiprobables${two ? ' (couples $(a ; b)$)' : ''}, dont ${fav} ${fav > 1 ? 'vérifient' : 'vérifie'} \`${cond}\`. La probabilité vaut $\\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${p}` : ''}$. D'après la loi des grands nombres, la fréquence affichée fluctue autour de $${p}$.`
      );
    }
    if (fam === 1) {
      const g1 = this.randInt(5, 20);
      const k = this.randInt(3, 5);
      const g2 = this.randInt(1, 4);
      const c = this.randInt(1, 6);
      const E = this.frac(g1 + (6 - k) * g2 - (k - 1) * c, 6);
      const Ev = (g1 + (6 - k) * g2 - (k - 1) * c) / 6;
      const Nsim = this.randChoice([1000, 10000, 100000]);
      return this.makeMcq(T, 4, 'Simulation d\'un gain',
        'Relier moyenne simulée et espérance',
        `Un jeu consiste à lancer un dé équilibré à 6 faces. On simule ${Nsim} parties avec le programme suivant.${P(['from random import randint', '', 'def gain():', '    d = randint(1, 6)', '    if d == 6:', `        return ${g1}`, `    elif d >= ${k}:`, `        return ${g2}`, '    else:', `        return -${c}`, '', 'def moyenne(N):', '    s = 0', '    for i in range(N):', '        s = s + gain()', '    return s / N', '', `print(moyenne(${Nsim}))`])}Autour de quelle valeur la valeur affichée fluctue-t-elle ?`,
        `$${E}$`,
        [`$${this.frac(g1 + g2 - c, 3)}$`, `$${this.frac(g1 + (5 - k) * g2 - k * c, 6)}$`, `$${this.frac(g1 + (6 - k) * g2 + (k - 1) * c, 6)}$`, `$${this.frac(g1 + (6 - k) * g2, 6)}$`].filter((o) => Number.isInteger(Ev) || !/^\$-?\d+\$$/.test(o)),
        'La moyenne des gains sur un grand nombre de parties est proche de l\'espérance du gain.',
        `Gain ${g1} pour la face 6, ${g2} pour ${k === 5 ? 'la face 5' : `les faces ${k} à 5`}, $-${c}$ pour les faces 1 à ${k - 1}.`,
        `$E(G) = \\frac{${g1} + ${6 - k} \\times ${g2} - ${k - 1} \\times ${c}}{6} = ${E}$ (chaque face a la probabilité $\\frac{1}{6}$). Pour ${Nsim} parties, la moyenne affichée est proche de $${E}$ (loi des grands nombres).`
      );
    }
    const p = this.randChoice([0.5, 0.25, 0.125]);
    const cube = Math.random() < 0.35;
    let A = cube ? this.randInt(3, 60) : this.randInt(2, 90);
    while (cube ? Number.isInteger(Math.round(Math.cbrt(A) * 1e9) / 1e9) : Number.isInteger(Math.sqrt(A))) A++;
    const f = (x) => (cube ? x * x * x : x * x);
    let x = 0;
    while (f(x) < A) x = x + p;
    const both = Number.isInteger(x) || Math.random() < 0.5;
    const pf = (v) => this._1S3_pyf(v);
    const expr = cube ? 'x * x * x' : 'x * x';
    return this.makeMcq(T, 4, 'Méthode par balayage',
      'Approcher une racine par balayage',
      `Qu'affiche le programme Python suivant ?${P(['x = 0', `while ${expr} < ${A}:`, `    x = x + ${p}`, both ? `print(x - ${p}, x)` : 'print(x)'])}`,
      both ? `« ${pf(x - p)} ${pf(x)} »` : N(x),
      both ? [`« ${pf(x)} ${pf(x + p)} »`, `« ${pf(x - 2 * p)} ${pf(x - p)} »`, `« 0 ${pf(x)} »`] : [N(x - p), N(x + p), N(Math.round(x / p) * p === x ? x - 2 * p : x + 2 * p)],
      `\`x\` augmente de $${this.dec(p, 3)}$ tant que $x^${cube ? 3 : 2} < ${A}$.`,
      `Le programme s'arrête au premier multiple de $${this.dec(p, 3)}$ dont le ${cube ? 'cube' : 'carré'} atteint ${A} : il encadre $${cube ? `\\sqrt[3]{${A}}` : `\\sqrt{${A}}`}$.`,
      `$${this.dec(x - p, 4)}^${cube ? 3 : 2} = ${this.dec(f(x - p), 6)} < ${A}$ et $${this.dec(x, 4)}^${cube ? 3 : 2} = ${this.dec(f(x), 6)} \\ge ${A}$ : la boucle s'arrête avec \`x = ${pf(x)}\`. On en déduit $${this.dec(x - p, 4)} < ${cube ? `\\sqrt[3]{${A}}` : `\\sqrt{${A}}`} \\le ${this.dec(x, 4)}$. Affichage : ${both ? `« ${pf(x - p)} ${pf(x)} »` : N(x)}.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1S3() {
      const L = Array.from({ length: 5 }, () => 0); let z = rnd(2, 5);
      L.forEach((_, i) => { L[i] = z; z += rnd(2, 5); });
      const k = rnd(1, 3);
      return {
        type: 'relations', sujet: 'indices d\'une liste', intro: `Voici un programme.${python([`L = [${L.join(', ')}]`, `L.append(L[${k}] + 1)`, 'print(L[-1])'])}${nom()} cherche ce qu'il affiche.`, fausse: 2,
        lignes: [{ t: `La liste contient d'abord $5$ éléments.`, c: '5 = 5' }, { t: `L[${k}] est le ${k === 1 ? '1er' : `${k}e`} élément : il vaut $${L[k - 1]}$.`, c: `${L[k - 1]} = ${L[k]}` }, { t: `On ajoute $${L[k - 1]} + 1 = ${L[k - 1] + 1}$ à la fin de la liste, et L[-1] vaut $${L[k - 1] + 1}$.`, c: `${L[k - 1] + 1} = ${L[k] + 1}` }],
        pourquoi: `Les indices commencent à $0$ : L[0] est le premier élément, et L[${k}] est le ${k + 1}e.`,
        correction: `L[${k}] vaut $${L[k]}$, et le programme affiche $${L[k]} + 1 = ${L[k] + 1}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: L[k] + 1, cible: `${L[k]}+1`,
        indice: 'Écris l\'indice de chaque élément sous la liste.', indice2: 'En Python, le premier indice n\'est pas $1$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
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
methode_1S3(tier) {
      if (tier < 2 || tier > 3) return null;
      const u = rnd(2, 9), q = rnd(2, 4), c = rnd(1, 9), n = rnd(5, 12);
      return ordre({
        code: true, sujet: `La suite $(u_n)$ vérifie $u_0 = ${u}$ et $u_{n+1} = ${q}u_n + ${c}$. On veut afficher la liste des termes de $u_0$ à $u_{${n}}$. Les lignes du programme Python sont mélangées.`,
        etapes: [`u = ${u}`, 'termes = [u]', `for i in range(${n}):`, `    u = ${q} * u + ${c}`, '    termes.append(u)', 'print(termes)'],
        indice: 'La liste contient déjà le premier terme avant la boucle.',
        retenir: `La boucle calcule un nouveau terme avant de l'ajouter. Elle fait ${n} tours : la liste contient alors ${n + 1} termes, avec celui de rang $0$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1S3"] = "d1ac43";
