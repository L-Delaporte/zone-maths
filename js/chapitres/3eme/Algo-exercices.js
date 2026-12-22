// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateAlgo(tier = 1, mastery = 0) {
    return this._h3a_run('Algo', tier, mastery, {
      1: ['L', 'var1', 'move1', 'cond1'],
      2: ['L', 'poly2', 'syr2'],
      3: ['L', 'loop3', 'cnt3', 'fib3'],
      4: ['L', 'while4', 'prog4', 'cmp4']
    });
  },
_h3a_Algo_var1(t) {
    const a0 = this.randInt(2, 9), k = this.randInt(1, 9), m = this.randInt(2, 5);
    const b1 = a0 + k, a1 = b1 * m, out = this.randChoice(['a', 'b']);
    const lines = ['quand drapeau vert pressé', `mettre [a] à ${a0}`, `mettre [b] à (a + ${k})`, `mettre [a] à (b * ${m})`, `dire (${out})`];
    const v = out === 'a' ? a1 : b1;
    return {
      title: 'Scratch : suivre les valeurs des variables',
      statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      answer: `${v}`,
      hint1: 'Exécute le script ligne par ligne en notant, après chaque instruction, la valeur de a et la valeur de b dans un tableau.',
      hint2: out === 'a' ? `Après la 2e instruction, b vaut $${b1}$. La 3e instruction remplace l'ancienne valeur de a en utilisant cette valeur de b.` : `b n'est calculé qu'une seule fois, à partir de la valeur de a à cet instant : a vaut alors $${a0}$. L'instruction suivante modifie a, mais pas b.`,
      solution: `Après la 1re instruction : a = ${a0}.\nAprès la 2e : b = ${a0} + ${k} = ${b1}.\nAprès la 3e : a = ${b1} × ${m} = ${a1} (b vaut toujours ${b1}).\n**Conclusion** : le lutin dit ${v}.`,
      _v: { k: '3Algo.var1', a0, k2: k, m, out }
    };
  },
_h3a_Algo_move1(t) {
    const n = this.randInt(3, 8), L = this.randChoice([20, 25, 30, 40, 50, 60, 75]);
    const ang = this.randChoice([90, 60, 120, 45]);
    const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `    tourner de ${ang} degrés`];
    return {
      title: 'Scratch : boucle « répéter » et déplacement',
      statement: `Le lutin exécute le script suivant :\n${this.renderScratch(lines)}\n**Quelle distance totale (en pas) le lutin parcourt-il ?**`,
      answer: `${n * L}`,
      hint1: 'Compte combien de fois le bloc intérieur est exécuté, et la distance parcourue à chaque passage. Les rotations ne font pas avancer le lutin.',
      hint2: `Après 1 passage : $${L}$ pas ; après 2 passages : $${2 * L}$ pas. La boucle compte ${n} passages.`,
      solution: `La boucle est exécutée ${n} fois ; à chaque passage, le lutin avance de ${L} pas.\nDistance : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : ${n * L} pas.`,
      _v: { k: '3Algo.move', n, L }
    };
  },
_h3a_Algo_poly2(t) {
    const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12]);
    const names = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier', 10: 'un décagone régulier', 12: 'un dodécagone régulier' };
    const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, '    avancer de 50', '    tourner de ? degrés'];
    return {
      title: 'Scratch : tracer un polygone régulier',
      statement: `On veut que le lutin trace ${names[n]} à l'aide du script ci-dessous (le stylo est en position d'écriture).\n${this.renderScratch(lines)}\n**Par quel nombre de degrés faut-il remplacer le point d'interrogation ?**`,
      answer: `${360 / n}`,
      hint1: `Après avoir tracé les ${n} côtés, le lutin doit avoir fait exactement un tour complet sur lui-même.`,
      hint2: "Rappel : pour tracer un polygone régulier à $n$ côtés, le lutin tourne $n$ fois du même angle ; ces rotations font un tour complet, soit 360°.\n" + this._scratchPolyFig(n) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.",
      solution: `Le lutin tourne ${n} fois du même angle et doit faire un tour complet : $360 \\div ${n} = ${360 / n}$.\n**Conclusion** : il faut tourner de ${360 / n} degrés.`,
      _v: { k: '3Algo.poly', n }
    };
  },
_h3a_Algo_syr2(t) {
    let n0 = this.randInt(3, 40);
    const k = this.randInt(3, 4);
    const seq = [n0];
    for (let i = 0; i < k; i++) { const n = seq[seq.length - 1]; seq.push(n % 2 === 0 ? n / 2 : 3 * n + 1); }
    const lines = ['quand drapeau vert pressé', `mettre [n] à ${n0}`, `répéter ${k} fois`, '    si ((n modulo 2) = 0) alors', '        mettre [n] à (n / 2)', '    sinon', '        mettre [n] à ((3 * n) + 1)', 'dire (n)'];
    return {
      title: 'Scratch : boucle et instruction conditionnelle',
      statement: `On exécute le script suivant (« n modulo 2 » donne le reste de la division euclidienne de n par 2 : il vaut 0 quand n est pair) :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      answer: `${seq[k]}`,
      hint1: `La boucle tourne ${k} fois. À chaque passage, teste d'abord si la valeur actuelle de n est paire, puis applique la bonne instruction. Note les valeurs successives.`,
      hint2: "Rappel : dans « si … sinon … », une seule des deux branches est exécutée ; la condition est testée avec la valeur actuelle de la variable.",
      solution: `Valeurs successives de n : ${seq.join(' → ')}.\n**Conclusion** : le lutin dit ${seq[k]}.`,
      _v: { k: '3Algo.syr', n0, k2: k }
    };
  },
_h3a_Algo_loop3(t) {
    const n0 = this.randInt(1, 4), d = this.randInt(2, 5), k = this.randInt(4, 7);
    let s = 0, n = n0;
    const tr = [];
    for (let i = 0; i < k; i++) { s += n; n += d; tr.push(`s = ${s}, n = ${n}`); }
    const lines = ['quand drapeau vert pressé', 'mettre [s] à 0', `mettre [n] à ${n0}`, `répéter ${k} fois`, '    ajouter n à [s]', `    ajouter ${d} à [n]`, 'dire (s)'];
    return {
      title: 'Scratch : boucle avec deux variables',
      statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      answer: `${s}`,
      hint1: `Construis un tableau avec une ligne par passage dans la boucle (${k} passages) et note les valeurs de s et de n après chaque passage. Attention à l'ordre des deux instructions.`,
      hint2: `Après le 1er passage : s = $${n0}$ et n = $${n0 + d}$. Au 2e passage, on ajoute d'abord n à s, puis $${d}$ à n.`,
      solution: `Après chaque passage : ${tr.join(' ; ')}.\n**Conclusion** : le lutin dit ${s}.`,
      _v: { k: '3Algo.loop', n0, d, k2: k }
    };
  },
_h3a_Algo_while4(t) {
    const N = this.randInt(20, 120);
    let s = 0, n = 0;
    while (s < N) { n++; s += n; }
    const M = N - 1;
    const lines = ['quand drapeau vert pressé', 'mettre [s] à 0', 'mettre [n] à 0', `répéter jusqu'à ce que (s > ${M})`, '    ajouter 1 à [n]', '    ajouter n à [s]', 'dire (n)'];
    return {
      title: 'Défi : boucle « répéter jusqu\'à ce que »',
      statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      answer: `${n}`,
      hint1: `Note dans un tableau les valeurs de n et de s après chaque passage, et arrête-toi dès que s est strictement supérieur à ${M}.`,
      hint2: "Rappel : la condition d'une boucle « répéter jusqu'à ce que » est testée avant chaque passage ; dès qu'elle est vraie, on sort de la boucle et on exécute la suite du script.",
      solution: `s prend successivement les valeurs 1, 3, 6, 10… (somme $1 + 2 + \\ldots + n$).\nPour n = ${n - 1}, s = ${s - n} : la condition « s > ${M} » est fausse, la boucle continue. Pour n = ${n}, s = ${s} : la condition « s > ${M} » est vraie, la boucle s'arrête.\n**Conclusion** : le lutin dit ${n}.`,
      _v: { k: '3Algo.while', N }
    };
  },
_h3a_Algo_prog4(t) {
    const a = this.randInt(2, 9), x0 = this.randInt(-10, 15, [0]);
    const R = 2 * a * x0 + a * a;
    const lines = ['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', 'mettre [x] à réponse', `mettre [y] à (x + ${a})`, 'mettre [y] à (y * y)', 'dire (y - (x * x))'];
    return {
      title: 'Défi : programme Scratch et équation',
      statement: `On considère le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre faut-il choisir au départ pour que le lutin dise $${R}$ ?**`,
      answer: `${x0}`,
      hint1: 'Note $x$ le nombre choisi : écris l\'expression calculée par le script en fonction de $x$, développe-la, puis résous l\'équation obtenue.',
      hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, à développer par double distributivité ; pour résoudre $mx + p = q$, on soustrait $p$ puis on divise par $m$.",
      solution: `Le script calcule $(x + ${a})(x + ${a}) - x^2 = x^2 + ${a}x + ${a}x + ${a * a} - x^2 = ${2 * a}x + ${a * a}$.\n$$${2 * a}x + ${a * a} = ${R} \\iff ${2 * a}x = ${R - a * a} \\iff x = ${x0}$$\n**Conclusion** : il faut choisir $${x0}$.`,
      _v: { k: '3Algo.prog4', a, R }
    };
  },
_h3a_Algo_cond1(t) {
    const k = this.randInt(-5, 10), a = this.randInt(2, 6), b = this.randInt(2, 15);
    const cmp = this.randChoice(['>', '<']);
    const x = Math.random() < 0.25 ? k : this.randInt(-10, 15);
    const ok = cmp === '>' ? x > k : x < k;
    const v = ok ? x * a : x - b;
    const lines = ['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', `si (réponse ${cmp} ${k}) alors`, `    dire (réponse * ${a})`, 'sinon', `    dire (réponse - ${b})`];
    return {
      title: 'Scratch : tester la condition avec le nombre choisi',
      statement: `On exécute le script suivant et on répond $${x}$ à la question posée :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il ?**`,
      answer: `${v}`,
      hint1: 'Compare d\'abord le nombre choisi au nombre écrit dans la condition : si la condition est vraie, seul le premier bloc « dire » est exécuté ; sinon, seul le second.',
      hint2: cmp === '>' ? 'Rappel : « > » signifie « strictement supérieur » : un nombre égal à celui de la condition ne la vérifie pas. Attention aux nombres négatifs : le plus grand est celui qui est le plus proche de zéro.' : 'Rappel : « < » signifie « strictement inférieur » : un nombre égal à celui de la condition ne la vérifie pas. Attention aux nombres négatifs : le plus petit est celui qui est le plus éloigné de zéro.',
      solution: `On répond $${x}$. La condition « réponse ${cmp} ${k} » est ${ok ? 'vraie' : 'fausse'}${x === k ? ` (les deux nombres sont égaux)` : ''}, donc le lutin exécute ${ok ? 'le bloc placé sous « si … alors »' : 'le bloc placé sous « sinon »'} :\n$$${ok ? `${this._h3a_p(x)} \\times ${a}` : `${this._h3a_p(x)} - ${b}`} = ${v}$$\n**Conclusion** : le lutin dit ${v}.`,
      _v: { k: '3Algo.cond1', x, k2: k, a, b, cmp }
    };
  },
_h3a_Algo_cnt3(t) {
    const K = this.randInt(10, 30), d = this.randInt(2, 7);
    const mode = this.randChoice(['count', 'sum']);
    const m = Math.floor(K / d);
    const mult = []; for (let i = 1; i <= m; i++) mult.push(i * d);
    const v = mode === 'count' ? m : mult.reduce((s, x) => s + x, 0);
    const lines = ['quand drapeau vert pressé', 'mettre [c] à 0', 'mettre [n] à 0', `répéter ${K} fois`, '    ajouter 1 à [n]', `    si ((n modulo ${d}) = 0) alors`, mode === 'count' ? '        ajouter 1 à [c]' : '        ajouter n à [c]', 'dire (c)'];
    return {
      title: 'Scratch : un test « si » à l\'intérieur d\'une boucle',
      statement: `On exécute le script suivant (« n modulo ${d} » donne le reste de la division euclidienne de n par ${d}) :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      answer: `${v}`,
      hint1: 'À chaque passage, n augmente de 1 avant le test : n prend donc les valeurs 1, 2, 3… jusqu\'au nombre de répétitions. Repère les valeurs de n pour lesquelles la condition est vraie.',
      hint2: mode === 'count' ? 'Rappel : le reste de la division de n par un entier vaut 0 exactement quand n est un multiple de cet entier. Ici, c compte combien de fois la condition est vraie.' : 'Rappel : le reste de la division de n par un entier vaut 0 exactement quand n est un multiple de cet entier. Ici, c additionne les valeurs de n pour lesquelles la condition est vraie.',
      solution: `n prend les valeurs 1, 2, …, ${K}. La condition est vraie quand n est un multiple de ${d} : ${mult.join(', ')}.\n${mode === 'count' ? `Il y en a ${m}, donc c est augmenté ${m} fois de 1.` : `c reçoit la somme de ces multiples : $${mult.join(' + ')} = ${v}$.`}\n**Conclusion** : le lutin dit ${v}.`,
      _v: { k: '3Algo.cnt3', K, d, mode }
    };
  },
_h3a_Algo_fib3(t) {
    const a0 = this.randInt(1, 6), b0 = this.randInt(1, 6), k = this.randInt(3, 5);
    const op = this.randChoice(['+', '-']);
    let a = a0, b = b0;
    const tr = [];
    for (let i = 0; i < k; i++) { const c = op === '+' ? a + b : a - b; a = b; b = c; tr.push(`après le passage ${i + 1} : a = ${a}, b = ${b}`); }
    const lines = ['quand drapeau vert pressé', `mettre [a] à ${a0}`, `mettre [b] à ${b0}`, `répéter ${k} fois`, `    mettre [c] à (a ${op} b)`, '    mettre [a] à b', '    mettre [b] à c', 'dire (b)'];
    return {
      title: 'Scratch : trois variables dans une boucle',
      statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      answer: `${b}`,
      hint1: 'Fais un tableau avec une colonne par variable (a, b et c) et une ligne par passage dans la boucle ; à chaque passage, exécute les trois instructions dans l\'ordre, avec les valeurs du moment.',
      hint2: 'Rappel : « mettre [a] à b » copie la valeur actuelle de b dans a, et l\'ancienne valeur de a est perdue. C\'est pourquoi le résultat du calcul est d\'abord rangé dans c, avant de modifier a et b.',
      solution: `Au départ : a = ${a0}, b = ${b0}.\nÀ chaque passage : c = a ${op === '+' ? '+' : '−'} b, puis a prend l'ancienne valeur de b, puis b prend la valeur de c.\n${tr.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ;\n')}.\n**Conclusion** : le lutin dit ${b}.`,
      _v: { k: '3Algo.fib3', a0, b0, k2: k, op }
    };
  },
_h3a_Algo_cmp4(t) {
    let A0, d, B0, n0;
    do {
      A0 = this.randInt(10, 40); d = this.randInt(4, 15); B0 = this.randInt(1, 3);
      n0 = 0; while (B0 * Math.pow(2, n0) <= A0 + n0 * d) n0++;
    } while (n0 < 3 || n0 > 8);
    const s1 = ['quand drapeau vert pressé', 'demander [Combien de répétitions ?] et attendre', `mettre [s] à ${A0}`, 'répéter (réponse) fois', `    ajouter ${d} à [s]`, 'dire (s)'];
    const s2 = ['quand drapeau vert pressé', 'demander [Combien de répétitions ?] et attendre', `mettre [s] à ${B0}`, 'répéter (réponse) fois', '    mettre [s] à (s * 2)', 'dire (s)'];
    const row = n => `Pour $n = ${n}$ : script 1 : $${A0} + ${n} \\times ${d} = ${A0 + n * d}$, script 2 : $${B0} \\times 2^{${n}} = ${B0 * Math.pow(2, n)}$`;
    return {
      title: 'Défi : comparer deux scripts Scratch',
      statement: `Voici deux scripts. Dans chacun, on répond à la question par le même nombre entier positif $n$.\n**Script 1**\n${this.renderScratch(s1)}\n**Script 2**\n${this.renderScratch(s2)}\n**Quel est le plus petit nombre $n$ à saisir pour que le script 2 dise un nombre strictement plus grand que le script 1 ?**`,
      answer: `${n0}`,
      hint1: 'Exprime le nombre dit par chaque script en fonction du nombre saisi : le premier ajoute toujours la même quantité à chaque passage, le second double la valeur à chaque passage. Compare ensuite les deux résultats pour des valeurs successives du nombre saisi.',
      hint2: 'Rappel : une quantité qui double à chaque étape finit toujours par dépasser une quantité qui augmente du même nombre à chaque étape, même si elle part de plus bas.',
      solution: `Le script 1 dit $${A0} + ${d}n$ et le script 2 dit $${B0} \\times 2^n$.\n${row(n0 - 1)} : le script 2 n'a pas encore dépassé le script 1 ;\n${row(n0)} : le script 2 dit un nombre plus grand.\nEnsuite, le script 2 augmente plus vite (il double), il reste donc devant.\n**Conclusion** : le plus petit nombre à saisir est ${n0}.`,
      _v: { k: '3Algo.cmp4', A0, d, B0 }
    };
  },
_h3a_origAlgo(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      if (Math.random() < 0.5) {
        const x = this.randInt(2, 8);
        const m = this.randInt(2, 5);
        const a = this.randInt(3, 9);
        const res = x * m + a;
        const scratchHtml = this.renderScratch([
          "quand drapeau vert pressé",
          "demander [Choisir un nombre] et attendre",
          "mettre [x] à réponse",
          `mettre [x] à (x * ${m})`,
          `mettre [x] à (x + ${a})`,
          "dire (x)"
        ]);
        return {
          chapterId: 'Algo',
          tier: 1,
          title: "Programme de calcul Scratch",
          statement: `On considère le script Scratch suivant :\n${scratchHtml}\n**Si le nombre choisi au départ est $${x}$, quel résultat affiche le lutin ?**`,
          type: 'exact',
          answer: String(res),
          hint1: `Applique les instructions dans l'ordre : d'abord multiplier $${x}$ par $${m}$, puis ajouter $${a}$.`,
          h2: `Après le premier bloc de calcul, $x$ vaut $${x} \\times ${m} = ${x * m}$. Applique maintenant le bloc suivant à ce résultat.`,
          solution: `$$(${x} \\times ${m}) + ${a} = ${x * m} + ${a} = ${res}$$`
        };
      }
      const n = this.randInt(3, 6);
      const step = this.randInt(10, 30);
      const total = n * step;
      const scratchHtml = this.renderScratch([
        "quand drapeau vert pressé",
        "mettre [X] à 0",
        `répéter ${n} fois`,
        `    ajouter ${step} à [X]`
      ]);
      return {
        chapterId: 'Algo',
        tier: 1,
        title: "Boucle de répétition (Scratch)",
        statement: `On considère le script suivant :\n${scratchHtml}\n**Quelle sera la valeur finale de la variable $X$ à la fin du script ?**`,
        type: 'exact',
        answer: String(total),
        hint1: `La variable $X$ part de 0 et on lui ajoute $${step}$ un nombre de $${n}$ fois : $X = ${n} \\times ${step}$.`,
        h2: `Après le 1er passage, $X = ${step}$ ; après le 2e, $X = ${2 * step}$. Le bloc est exécuté ${n} fois au total.`,
        solution: `$$X = ${n} \\times ${step} = ${total}$$`
      };
    } else if (t === 2) {
      if (Math.random() < 0.5) {
        const x = this.randChoice([-5, -4, -3, -2, 3, 4, 5]);
        const a = this.randInt(2, 6);
        const b = this.randInt(2, 5);
        const res = (x - a) * b;
        const scratchHtml = this.renderScratch([
          "quand drapeau vert pressé",
          "demander [Choisir un nombre] et attendre",
          "mettre [x] à réponse",
          `mettre [x] à (x - ${a})`,
          `mettre [x] à (x * ${b})`,
          "dire (x)"
        ]);
        return {
          chapterId: 'Algo',
          tier: 2,
          title: "Programme de calcul Scratch avec des nombres relatifs",
          statement: `On considère le script Scratch suivant :\n${scratchHtml}\n**Si le nombre choisi est $${x}$, quel résultat affiche le lutin ?**`,
          type: 'exact',
          answer: String(res),
          hint1: `Calcule d'abord l'opération $(x - ${a})$ avec $x = ${x}$, puis multiplie le résultat par $${b}$.`,
          h2: `Après le premier bloc de calcul, $x$ vaut $${x} - ${a} = ${x - a}$. Applique maintenant le bloc suivant, en faisant attention à la règle des signes.`,
          solution: `$$(${x} - ${a}) \\times ${b} = (${x - a}) \\times ${b} = ${res}$$`
        };
      }
      const vInitial = this.randInt(5, 25);
      const threshold = 15;
      const isGreater = vInitial > threshold;
      const finalVal = isGreater ? vInitial * 2 : vInitial + 10;
      return {
        chapterId: 'Algo',
        tier: 2,
        title: "Scratch : instruction « si … alors … sinon »",
        statement: `On exécute le script suivant :\n${this.renderScratch(['quand drapeau vert pressé', `mettre [A] à ${vInitial}`, `si (A > ${threshold}) alors`, '    mettre [A] à (A * 2)', 'sinon', '    mettre [A] à (A + 10)', 'dire (A)'])}\n**Quel nombre le lutin dit-il à la fin ?**`,
        type: 'exact',
        answer: String(finalVal),
        hint1: `Teste la condition : est-ce que $${vInitial} > ${threshold}$ ? Si oui, calcule $${vInitial} \\times 2$, sinon calcule $${vInitial} + 10$.`,
        h2: `$${vInitial} ${isGreater ? '>' : '\\le'} ${threshold}$ : la condition est ${isGreater ? 'vraie' : 'fausse'}, seule la branche « ${isGreater ? 'alors' : 'sinon'} » est exécutée.`,
        solution: `Comme $${vInitial} ${isGreater ? '>' : '\\le'} ${threshold}$, c'est la branche **${isGreater ? 'ALORS' : 'SINON'}** qui s'exécute :\n$$A = ${isGreater ? `${vInitial} \\times 2 = ${finalVal}` : `${vInitial} + 10 = ${finalVal}`}$$`
      };
    } else if (t === 3) {
      if (Math.random() < 0.5) {
        const start = this.randInt(2, 9);
        const m = this.randInt(2, 4);
        const a = this.randInt(3, 10);
        const finalVal = start * m + a;
        const scratchHtml = this.renderScratch([
          "quand drapeau vert pressé",
          "demander [Choisir un nombre] et attendre",
          "mettre [x] à réponse",
          `mettre [x] à (x * ${m})`,
          `mettre [x] à (x + ${a})`,
          "dire (x)"
        ]);
        return {
          chapterId: 'Algo',
          tier: 3,
          title: "Scratch : retrouver le nombre de départ",
          statement: `On considère le script Scratch suivant :\n${scratchHtml}\nÀ la fin du programme, **le lutin annonce $${finalVal}$**.\n**Quel nombre de départ avait été choisi ?**`,
          type: 'exact',
          answer: String(start),
          hint1: `Remonte le programme de calcul à l'envers : effectue les opérations inverses dans l'ordre chronologique inverse.`,
          h2: `Le dernier bloc de calcul ajoute $${a}$ : juste avant lui, $x$ valait $${finalVal} - ${a} = ${finalVal - a}$. Remonte maintenant le bloc précédent.`,
          solution: `On remonte les étapes à l'envers ou on résout l'équation :\n$$${m}x + ${a} = ${finalVal} \\iff ${m}x = ${finalVal} - ${a} = ${finalVal - a} \\iff x = \\frac{${finalVal - a}}{${m}} = ${start}$$\nLe nombre de départ choisi était donc **$${start}$**.`
        };
      }
      const mult = this.randChoice([2, 3]);
      const iters = this.randChoice([3, 4]);
      let val = 1;
      for (let i = 0; i < iters; i++) {
        val = val * mult;
      }
      return {
        chapterId: 'Algo',
        tier: 3,
        title: "Boucle et calcul de puissances (Scratch)",
        statement: `On exécute le script suivant :\n${this.renderScratch(['quand drapeau vert pressé', 'mettre [x] à 1', `répéter ${iters} fois`, `    mettre [x] à (x * ${mult})`, 'dire (x)'])}\n**Quel nombre le lutin dit-il à la fin ?**`,
        type: 'exact',
        answer: String(val),
        hint1: `La boucle s'exécute $${iters}$ fois. À chaque passage, la variable $x$ est multipliée par $${mult}$. C'est le calcul de $${mult}^{${iters}}$.`,
        h2: `Après le 1er passage, $x = 1 \\times ${mult} = ${mult}$ ; après le 2e, $x = ${mult} \\times ${mult} = ${mult * mult}$. La boucle compte ${iters} passages.`,
        solution: `La variable $x$ est initialisée à 1, puis multipliée $${iters}$ fois par $${mult}$ :\n$$x = 1 \\times \\underbrace{${mult} \\times \\dots \\times ${mult}}_{${iters}\\text{ fois}} = ${mult}^{${iters}} = ${val}$$`
      };
    } else {
      if (Math.random() < 0.5) {
        let xSol, a1, a2, b1, b2;
        do {
          xSol = this.randInt(2, 9);
          a1 = this.randInt(3, 8);
          a2 = this.randInt(2, a1 - 1);
          b1 = this.randInt(1, 9);
          b2 = (a1 - a2) * xSol - b1;
        } while (b2 < 1);
        return {
          chapterId: 'Algo',
          tier: 4,
          title: "Défi : deux scripts Scratch qui donnent le même résultat",
          statement: `Voici deux scripts. Dans chacun, on répond à la question par le même nombre $x$.\n**Script A**\n${this.renderScratch(['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', 'mettre [x] à réponse', `dire ((x * ${a1}) - ${b1})`])}\n**Script B**\n${this.renderScratch(['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', 'mettre [x] à réponse', `dire ((x * ${a2}) + ${b2})`])}\n**Quel nombre $x$ faut-il choisir pour que les deux lutins disent le même nombre ?**`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Écris, en fonction de $x$, le nombre dit par chaque script, puis cherche $x$ pour que les deux expressions soient égales.`,
          h2: `Le script A dit $${a1}x - ${b1}$ et le script B dit $${a2}x + ${b2}$ : résous l'équation $${a1}x - ${b1} = ${a2}x + ${b2}$.`,
          solution: `On résout l'équation de comparaison :\n$$${a1}x - ${b1} = ${a2}x + ${b2} \\iff ${a1 - a2}x = ${b2 + b1}${a1 - a2 === 1 ? '' : ` \\iff x = \\frac{${b2 + b1}}{${a1 - a2}} = ${xSol}`}$$\nPour $x = ${xSol}$, les deux programmes affichent tous les deux le résultat $${a1 * xSol - b1}$.`
        };
      }
      const startA = this.randInt(2, 5);
      const multA = 2;
      const target = this.randChoice([50, 100, 120]);
      let aCur = startA;
      let bCur = 0;
      while (!(aCur > target)) {
        aCur *= multA;
        bCur += 1;
      }
      return {
        chapterId: 'Algo',
        tier: 4,
        title: "Défi : boucle « répéter jusqu'à ce que » à deux variables",
        statement: `On exécute le script suivant :\n${this.renderScratch(['quand drapeau vert pressé', `mettre [A] à ${startA}`, 'mettre [B] à 0', `répéter jusqu'à ce que (A > ${target})`, '    mettre [A] à (A * 2)', '    ajouter 1 à [B]', 'dire (B)'])}\n**Quel nombre le lutin dit-il à la fin ?**`,
        type: 'exact',
        answer: String(bCur),
        hint1: `Fais un tableau des valeurs de $A$ et $B$ après chaque tour de boucle, jusqu'à ce que $A > ${target}$.`,
        h2: `Après le 1er tour, $A = ${startA * 2}$ et $B = 1$. Continue : à chaque tour, $A$ est multiplié par 2 et $B$ augmente de 1.`,
        solution: `Tableau d'exécution pas à pas :\n- Début : $A = ${startA}$, $B = 0$\n${(() => {
          let str = "";
          let aTmp = startA;
          let bTmp = 0;
          while (!(aTmp > target)) {
            aTmp *= 2;
            bTmp += 1;
            str += `- Tour ${bTmp} : $A = ${aTmp}$, $B = ${bTmp}$ (condition $A > ${target}$ : ${aTmp > target ? 'vraie' : 'fausse'})\n`;
          }
          return str;
        })()}\nLa boucle s'arrête dès que la condition $A > ${target}$ est vraie. Le lutin dit donc :\n$$B = ${bCur}$$`
      };
    }
  },
_scratchPolyFig(n = 5) {
    n = Math.max(3, Math.min(20, Math.round(+n) || 5));
    const NAMES = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 7: 'un heptagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier', 10: 'un décagone régulier', 12: 'un dodécagone régulier' };
    const ext = 2 * Math.PI / n, u = (a) => [Math.cos(a), Math.sin(a)];
    const pts = [[0, 0]];
    for (let k = 0; k < n - 1; k++) { const [x, y] = pts[k], [c, d] = u(Math.PI + k * ext); pts.push([x + c, y + d]); }
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const minx = Math.min(...xs), miny = Math.min(...ys), bw = Math.max(...xs) - minx, bh = Math.max(...ys) - miny;
    const k = Math.min(190 / bw, 160 / bh), e = Math.min(40, 0.45 * k), r = Math.min(26, 0.28 * k), a = Math.min(6, 0.16 * k);
    const left = e + 74, top = e + 8, right = e + 62, bottom = e + (n > 6 ? 26 : 8);
    const W = bw * k + left + right, H = bh * k + top + bottom;
    const P = pts.map(([x, y]) => [(x - minx) * k + left, (y - miny) * k + top]);
    const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
    const pt = ([x, y]) => `${f(x)},${f(y)}`;
    const add = ([x, y], t, m) => { const [c, d] = u(t); return [x + c * m, y + d * m]; };
    const tri = (tip, t) => { const base = add(tip, t, -a * 1.6); return [tip, add(base, t + Math.PI / 2, a), add(base, t - Math.PI / 2, a)].map(pt).join(' '); };
    let svg = `<polygon points="${P.map(pt).join(' ')}" fill="rgba(59,130,246,0.06)" stroke="var(--text-main, #334155)" stroke-width="2.2" stroke-linejoin="round"/>`;
    for (let i = 0; i < n; i++) {
      const h = Math.PI + i * ext, A = P[i], B = P[(i + 1) % n];
      if (n <= 8 || i === 0) svg += `<polygon points="${tri(add([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h, a), h)}" fill="var(--primary, #2563eb)"/>`;
      const E = add(B, h, e), S = add(B, h, r), T = add(B, h + ext, r);
      svg += `<line x1="${f(B[0])}" y1="${f(B[1])}" x2="${f(E[0])}" y2="${f(E[1])}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>`;
      svg += `<path d="M${pt(S)} A${f(r)} ${f(r)} 0 0 1 ${pt(T)}" fill="none" stroke="#ef4444" stroke-width="${n > 10 ? 2 : 3}"/>`;
      svg += `<polygon points="${tri(add(T, h + ext + Math.PI / 2, a * 0.8), h + ext + Math.PI / 2)}" fill="#ef4444"/>`;
    }
    const lbl = add(P[1], Math.PI, e + 4);
    svg += `<circle cx="${f(P[0][0])}" cy="${f(P[0][1])}" r="4.5" fill="#16a34a"/>`;
    svg += `<text x="${f(P[0][0] + (n > 6 ? 4 : 9))}" y="${f(P[0][1] + (n > 6 ? 22 : -9))}" text-anchor="start" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#16a34a">départ</text>`;
    svg += `<text x="${f(lbl[0])}" y="${f(lbl[1] + 5)}" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ef4444">rotation</text>`;
    const name = NAMES[n] || `un polygone régulier à ${n} côtés`;
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;"><svg class="geo-svg-figure" viewBox="0 0 ${f(W)} ${f(H)}" width="${Math.round(W)}" height="${Math.round(H)}" style="max-width:${Math.round(W)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le lutin trace ${name} : à chaque sommet, il tourne du même angle.">${svg}</svg></div>`;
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
erreur_Algo() {
      const [n, nomPoly] = pick([[3, 'triangle équilatéral'], [5, 'pentagone régulier'], [6, 'hexagone régulier'], [8, 'octogone régulier'], [10, 'décagone régulier']]);
      const i = 180 - 360 / n;
      return {
        type: 'relations', sujet: 'tracer un polygone', intro: `${nom()} écrit un script Scratch pour tracer un ${nomPoly} : répéter $${n}$ fois « avancer de $50$ » et « tourner de … degrés ».`, fausse: 2,
        lignes: [{ t: `Les angles de ce polygone mesurent $${i}^\\circ$.`, c: `180-360/${n} = ${i}` }, { t: `À chaque sommet, le lutin doit donc tourner de $${i}^\\circ$.`, c: `${i} = 360/${n}` }],
        pourquoi: 'Le lutin tourne de l\'angle **extérieur** : celui dont il dévie par rapport à sa ligne droite.',
        correction: `Il tourne de $180 - ${i} = ${360 / n}^\\circ$. On vérifie : après un tour complet, $${n} \\times ${360 / n} = 360^\\circ$.`,
        demande: 'De combien de degrés le lutin doit-il tourner à chaque sommet ?', reponse: 360 / n, cible: `360/${n}`,
        indice: 'Mets-toi à la place du lutin et marche le long du polygone.', indice2: 'Au bout d\'un tour complet, le lutin a tourné de $360^\\circ$ en tout.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Algo"] = "16bca6";
