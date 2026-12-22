// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T2_py(lines) { return '\n```python\n' + lines.join('\n') + '\n```\n'; },
_1T2_c(s) { return '`' + s + '`'; },
_1T2_r(a, b) { return 'Remplacer `' + a + '` par `' + b + '`'; },
_1T2_l(L) { return '[' + L.join(', ') + ']'; },
gen_1T2(tier) {
    const T = '1T2';
    const py = (l) => this._1T2_py(l);
    const C = (s) => this._1T2_c(s);
    const R = (a, b) => this._1T2_r(a, b);
    const LS = (L) => this._1T2_l(L);
    const N = (x) => this.dec(x, 4);
    const VAL = 'Saisir la valeur (virgule décimale si besoin).';
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const n = this.randInt(5, 7);
        const L = this.pickDistinct([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], n);
        const v = this.randInt(0, 2);
        if (v === 2) {
          return this._xa([String(n), VAL], T, 1, 'Longueur d\'une liste',
            'Déterminer la longueur d\'une liste',
            `On considère le programme Python suivant. Quelle valeur affiche-t-il ?${py([`L = ${LS(L)}`, 'print(len(L))'])}`,
            `$${n}$`,
            [`$${n - 1}$`, `$${n + 1}$`, `$${L[n - 1]}$`],
            '`len(L)` renvoie le nombre d\'éléments de la liste `L`.',
            'Compte les éléments séparés par des virgules entre les crochets.',
            `La liste contient $${n}$ éléments, donc \`len(L)\` vaut $${n}$. Ses indices vont de $0$ à $${n - 1}$.`
          );
        }
        const k = v === 0 ? this.randInt(1, n - 2) : -1;
        const idx = v === 0 ? k : n - 1;
        const wr = v === 0 ? [L[k - 1], L[k + 1], k] : [L[0], L[n - 2], n];
        return this._xa([String(L[idx]), VAL], T, 1, v === 0 ? 'Élément d\'une liste' : 'Dernier élément d\'une liste',
          'Accéder à un élément d\'une liste par son indice',
          `On considère le programme Python suivant. Quelle valeur affiche-t-il ?${py([`L = ${LS(L)}`, `print(L[${k}])`])}`,
          `$${L[idx]}$`,
          wr.map((x) => `$${x}$`),
          v === 0 ? 'En Python, les éléments d\'une liste sont numérotés à partir de l\'indice $0$ : `L[0]` est le premier élément.' : 'Un indice négatif compte à partir de la fin : `L[-1]` est le dernier élément de la liste.',
          v === 0 ? `\`L[0]\` vaut $${L[0]}$, \`L[1]\` vaut $${L[1]}$ : continue jusqu'à l'indice demandé.` : 'Repère l\'élément placé juste avant le crochet fermant.',
          v === 0 ? `Les indices commencent à $0$ : \`L[${k}]\` est le ${k + 1}${k === 0 ? 'er' : 'e'} élément de la liste, c'est-à-dire $${L[k]}$.` : `\`L[-1]\` désigne le dernier élément de la liste : $${L[n - 1]}$.`
        );
      }
      if (fam === 1) {
        const a0 = this.randInt(2, 9);
        const b0 = this.randInt(2, 9);
        const v = this.randInt(0, 2);
        let lines; let a; let b; let ask; let steps;
        if (v === 0) {
          a = a0 + b0; b = a - b0; a = a - b;
          lines = [`a = ${a0}`, `b = ${b0}`, 'a = a + b', 'b = a - b', 'a = a - b'];
          ask = this.randChoice(['a', 'b']);
          steps = `Après \`a = a + b\`, $a = ${a0 + b0}$ ; après \`b = a - b\`, $b = ${a0 + b0} - ${b0} = ${a0}$ ; après \`a = a - b\`, $a = ${a0 + b0} - ${a0} = ${b0}$.`;
        } else if (v === 1) {
          a = 2 * a0; b = a + b0; a = b * 3;
          lines = [`a = ${a0}`, `b = ${b0}`, 'a = 2 * a', 'b = a + b', 'a = b * 3'];
          ask = this.randChoice(['a', 'b']);
          steps = `Après \`a = 2 * a\`, $a = ${2 * a0}$ ; après \`b = a + b\`, $b = ${2 * a0} + ${b0} = ${2 * a0 + b0}$ ; après \`a = b * 3\`, $a = ${3 * (2 * a0 + b0)}$.`;
        } else {
          b = a0 * a0 - b0; a = b - a0;
          lines = [`a = ${a0}`, `b = ${b0}`, 'b = a ** 2 - b', 'a = b - a'];
          ask = this.randChoice(['a', 'b']);
          steps = `Après \`b = a ** 2 - b\`, $b = ${a0}^2 - ${b0} = ${a0 * a0 - b0}$ ; après \`a = b - a\`, $a = ${a0 * a0 - b0} - ${a0} = ${a0 * a0 - b0 - a0}$.`;
        }
        const r = ask === 'a' ? a : b;
        const other = ask === 'a' ? b : a;
        return this._xa([String(r), VAL], T, 1, 'Affectations successives',
          'Suivre des affectations successives',
          `On exécute le programme Python suivant. Quelle est la valeur de la variable \`${ask}\` à la fin ?${py(lines)}`,
          `$${r}$`,
          [`$${other === r ? r + 2 : other}$`, `$${ask === 'a' ? a0 : b0}$`, `$${r + a0}$`],
          'Les instructions s\'exécutent dans l\'ordre ; une affectation calcule d\'abord le membre de droite avec les valeurs actuelles, puis remplace l\'ancienne valeur de la variable.',
          `Au départ $a = ${a0}$ et $b = ${b0}$ : exécute la troisième ligne avec ces valeurs, puis continue ligne par ligne.`,
          `${steps} À la fin, \`${ask}\` vaut $${r}$.`
        );
      }
      const v = this.randInt(0, 2);
      const n = this.randInt(4, 9);
      if (v === 0) {
        const s0 = this.randInt(1, 20);
        const k = this.randInt(2, 9);
        const r = s0 + n * k;
        return this._xa([String(r), VAL], T, 1, 'Boucle bornée',
          'Exécuter une boucle bornée',
          `Quelle valeur affiche le programme Python suivant ?${py([`s = ${s0}`, `for i in range(${n}):`, `    s = s + ${k}`, 'print(s)'])}`,
          `$${r}$`,
          [`$${s0 + (n - 1) * k}$`, `$${s0 + (n + 1) * k}$`, `$${n * k}$`],
          '`range(n)` fait prendre à `i` les valeurs $0$, $1$, …, $n - 1$ : la boucle est donc répétée $n$ fois.',
          `La boucle est répétée $${n}$ fois et ajoute $${k}$ à chaque passage.`,
          `La boucle ajoute $${n}$ fois $${k}$ à la valeur de départ : $${s0} + ${n} \\times ${k} = ${r}$.`
        );
      }
      if (v === 1) {
        const r = n * (n + 1) / 2;
        return this._xa([String(r), VAL], T, 1, 'Somme des premiers entiers',
          'Exécuter une boucle bornée avec un accumulateur',
          `Quelle valeur affiche le programme Python suivant ?${py(['s = 0', `for i in range(1, ${n + 1}):`, '    s = s + i', 'print(s)'])}`,
          `$${r}$`,
          [`$${r - n}$`, `$${r + n + 1}$`, `$${n + 1}$`],
          '`range(1, m)` fait prendre à `i` les valeurs entières de $1$ à $m - 1$ (la borne de droite est exclue).',
          `\`i\` prend les valeurs $1$, $2$, …, $${n}$ : la variable \`s\` accumule ces valeurs.`,
          `\`s\` reçoit successivement la somme $1 + 2 + \\dots + ${n} = ${r}$.`
        );
      }
      const r = 2 ** n;
      return this._xa([String(r), VAL], T, 1, 'Doublements successifs',
        'Exécuter une boucle bornée avec un produit',
        `Quelle valeur affiche le programme Python suivant ?${py(['p = 1', `for i in range(${n}):`, '    p = 2 * p', 'print(p)'])}`,
        `$${r}$`,
        [`$${2 * n}$`, `$${r / 2}$`, `$${2 * r}$`],
        'La boucle multiplie la variable par le même nombre à chaque passage : on obtient une puissance.',
        `La boucle est répétée $${n}$ fois : \`p\` vaut $1$, puis $2$, puis $4$, et ainsi de suite.`,
        `\`p\` est multiplié $${n}$ fois par $2$ : $p = 2^{${n}} = ${r}$.`
      );
    }
    if (tier === 2) {
      if (fam === 0) {
        const v = this.randInt(0, 2);
        if (v === 2) {
          let L; let s;
          do { L = Array.from({ length: 4 }, () => this.randInt(6, 19)); s = L.reduce((x, y) => x + y, 0); } while (s % 4 === 0 && Math.random() < 0.5);
          const m = s / 4;
          return this._xa([this.decText(m), VAL], T, 2, 'Moyenne des éléments d\'une liste',
            'Calculer une moyenne avec un accumulateur',
            `Quelle valeur contient la variable \`m\` à la fin du programme Python suivant ?${py([`notes = ${LS(L)}`, 's = 0', 'for x in notes:', '    s = s + x', 'm = s / len(notes)'])}`,
            `$${N(m)}$`,
            [`$${s}$`, `$${N(s / 3)}$`, `$${N(m + 1)}$`],
            'La boucle `for x in notes` parcourt les éléments de la liste : `s` accumule leur somme, puis on divise par le nombre d\'éléments.',
            'Additionne les quatre notes pour obtenir `s`, puis divise par `len(notes)`.',
            `$s = ${L.join(' + ')} = ${s}$, et \`len(notes)\` vaut $4$, donc $m = \\frac{${s}}{4} = ${N(m)}$.`
          );
        }
        const prod = v === 1;
        const L = prod ? Array.from({ length: 4 }, () => this.randInt(2, 5)) : Array.from({ length: this.randInt(5, 6) }, () => this.randInt(3, 25));
        const r = prod ? L.reduce((x, y) => x * y, 1) : L.reduce((x, y) => x + y, 0);
        return this._xa([String(r), VAL], T, 2, prod ? 'Accumulateur produit' : 'Accumulateur somme',
          prod ? 'Calculer un produit avec un accumulateur' : 'Calculer une somme avec un accumulateur',
          `Quelle valeur affiche le programme Python suivant ?${py([`L = ${LS(L)}`, prod ? 'p = 1' : 's = 0', 'for x in L:', prod ? '    p = p * x' : '    s = s + x', prod ? 'print(p)' : 'print(s)'])}`,
          `$${r}$`,
          prod ? [`$${L.reduce((x, y) => x + y, 0)}$`, `$${r / L[0]}$`, `$${r * L[0]}$`] : [`$${r - L[L.length - 1]}$`, `$${L.length}$`, `$${r + L[0]}$`],
          prod ? 'Un accumulateur produit est initialisé à $1$ et multiplié par chaque élément parcouru.' : 'Un accumulateur somme est initialisé à $0$ et augmenté de chaque élément parcouru.',
          prod ? 'La variable `p` est multipliée successivement par chacun des éléments de la liste.' : 'La variable `s` reçoit successivement chacun des éléments de la liste.',
          prod ? `$p = ${L.join(' \\times ')} = ${r}$.` : `$s = ${L.join(' + ')} = ${r}$.`
        );
      }
      if (fam === 1) {
        const L = Array.from({ length: this.randInt(7, 9) }, () => this.randInt(3, 30));
        const v = this.randInt(0, 2);
        const [cond, txt, f] = v === 0 ? (() => { const s = this.randInt(10, 20); return [`x >= ${s}`, `supérieurs ou égaux à $${s}$`, (x) => x >= s]; })()
          : v === 1 ? ['x % 2 == 0', 'pairs', (x) => x % 2 === 0]
            : (() => { const s = this.randInt(10, 20); return [`x < ${s}`, `strictement inférieurs à $${s}$`, (x) => x < s]; })();
        const c = L.filter(f).length;
        if (c === 0 || c === L.length) return this.gen_1T2(2);
        const near = v === 0 ? L.filter((x) => x === +cond.split(' ')[2]).length : 0;
        return this._xa([String(c), VAL], T, 2, 'Compteur dans une boucle',
          'Compter les éléments qui vérifient une condition',
          `Quelle valeur affiche le programme Python suivant ?${py([`L = ${LS(L)}`, 'c = 0', 'for x in L:', `    if ${cond}:`, '        c = c + 1', 'print(c)'])}`,
          `$${c}$`,
          [`$${L.length - c}$`, `$${L.length}$`, `$${near ? c - near : c + 1}$`],
          'Un compteur est initialisé à $0$ et augmenté de $1$ chaque fois que la condition est vraie.',
          `Parcours la liste et repère les éléments ${txt}${v === 1 ? ' (`x % 2 == 0` teste si le reste de la division par $2$ est nul)' : ''}.`,
          c === 1 ? `Un seul élément vérifie la condition : $${L.filter(f)[0]}$. Le programme affiche donc $1$.` : `Les éléments ${txt} sont ${L.filter(f).map((x) => `$${x}$`).join(', ')} : il y en a $${c}$, donc le programme affiche $${c}$.`
        );
      }
      const n = this.randInt(5, 8);
      const v = this.randInt(0, 1);
      const a = this.randInt(2, 6); const b = this.randInt(1, 9);
      const L = v === 0 ? Array.from({ length: n }, (_, i) => a * i + b) : Array.from({ length: n }, (_, i) => i * i + b);
      const k = this.randInt(2, n - 1);
      const code = v === 0 ? ['L = []', `for i in range(${n}):`, `    L.append(${a} * i + ${b})`, `print(L[${k}])`] : [`L = [i ** 2 + ${b} for i in range(${n})]`, `print(L[${k}])`];
      const ex = v === 0 ? `${a} \\times ${k} + ${b}` : `${k}^2 + ${b}`;
      return this._xa([String(L[k]), VAL], T, 2, v === 0 ? 'Liste construite par ajouts' : 'Liste en compréhension',
        v === 0 ? 'Construire une liste avec append' : 'Construire une liste en compréhension',
        `Quelle valeur affiche le programme Python suivant ?${py(code)}`,
        `$${L[k]}$`,
        [`$${L[k - 1]}$`, `$${k < n - 1 ? L[k + 1] : L[k] + a}$`, `$${L[n - 1] === L[k] ? L[k] + 3 : L[n - 1]}$`],
        v === 0 ? '`L.append(valeur)` ajoute une valeur à la fin de la liste ; l\'élément d\'indice $i$ est celui ajouté au passage où la variable de boucle vaut $i$.' : 'La liste `[expression for i in range(n)]` contient les valeurs de l\'expression pour $i$ allant de $0$ à $n - 1$, dans cet ordre.',
        `L'élément d'indice $${k}$ est obtenu pour $i = ${k}$.`,
        `La liste est ${LS(L).replace(/[[\]]/g, '').split(', ').map((x) => `$${x}$`).join(', ')}. L'élément d'indice $${k}$ vaut $${ex} = ${L[k]}$.`
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        const geo = Math.random() < 0.45;
        if (geo) {
          const q = this.randChoice([2, 3]);
          const u0 = this.randInt(2, 9);
          const S = this.randChoice([100, 200, 500, 1000, 2000]);
          let u = u0; let n = 0;
          while (u < S) { u *= q; n++; }
          return this._xa([String(n), VAL], T, 3, 'Seuil d\'une suite géométrique',
            'Exécuter une boucle non bornée',
            `Une colonie de bactéries compte $${u0}$ milliers d'individus et ${q === 2 ? 'double' : 'triple'} chaque heure. Quelle valeur affiche le programme Python suivant ?${py([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = ${q} * u`, '    n = n + 1', 'print(n)'])}`,
            `$${n}$`,
            [`$${n - 1}$`, `$${n + 1}$`, `$${u}$`],
            'La boucle `while` se répète tant que sa condition est vraie : ici, chaque passage multiplie `u` par le même nombre et augmente le compteur `n` de $1$.',
            `Écris les valeurs successives de \`u\` : $${u0}$, $${u0 * q}$, $${u0 * q * q}$, … et arrête-toi dès que \`u\` atteint ou dépasse $${S}$.`,
            `Les valeurs successives de \`u\` sont ${Array.from({ length: n + 1 }, (_, i) => `$${this._int(u0 * q ** i)}$`).join(', ')}. La condition \`u < ${S}\` devient fausse après $${n}$ passages : le programme affiche $${n}$ (au bout de $${n}$ heures, la colonie dépasse $${this._int(S)}$ milliers).`
          );
        }
        const u0 = this.randChoice([50, 80, 100, 120, 150]);
        const r = this.randChoice([7, 8, 12, 15, 18, 25]);
        const S = u0 + r * this.randInt(5, 12) + this.randInt(1, r - 1);
        const n = Math.ceil((S - u0) / r);
        return this._xa([String(n), VAL], T, 3, 'Seuil d\'une suite arithmétique',
          'Exécuter une boucle non bornée',
          `Un parc d'activités compte $${u0}$ adhérents et en gagne $${r}$ chaque mois. Quelle valeur affiche le programme Python suivant ?${py([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = u + ${r}`, '    n = n + 1', 'print(n)'])}`,
          `$${n}$`,
          [`$${n - 1}$`, `$${n + 1}$`, `$${u0 + n * r}$`],
          'La boucle `while` se répète tant que la condition est vraie ; `n` compte le nombre de passages.',
          `Après $n$ passages, \`u\` vaut $${u0} + ${r}n$ : cherche le premier entier $n$ pour lequel cette valeur atteint $${S}$.`,
          `Après $${n - 1}$ passages, $u = ${u0 + (n - 1) * r} < ${S}$ ; après $${n}$ passages, $u = ${u0 + n * r} \\geqslant ${S}$. La boucle s'arrête : le programme affiche $${n}$.`
        );
      }
      if (fam === 1) {
        const v = this.randInt(0, 2);
        if (v === 0) {
          const a = this.randNonZero(-3, 3); const b = this.randNonZero(-6, 6); const c = this.randNonZero(-9, 9); const x = this.randNonZero(-4, 4);
          const r = a * x * x + b * x + c;
          const px = x < 0 ? `(${x})` : `${x}`;
          const pyE = `${a === 1 ? '' : a === -1 ? '-' : a + ' * '}x ** 2${b ? (b > 0 ? ' + ' : ' - ') + Math.abs(b) + ' * x' : ''}${c ? (c > 0 ? ' + ' : ' - ') + Math.abs(c) : ''}`;
          return this._xa([String(r), VAL], T, 3, 'Appeler une fonction',
            'Calculer la valeur renvoyée par une fonction',
            `On définit la fonction Python suivante. Quelle valeur renvoie l'appel \`f(${x})\` ?${py(['def f(x):', `    return ${pyE}`])}`,
            `$${r}$`,
            [`$${a * (2 * x) + b * x + c}$`, `$${-a * x * x + b * x + c}$`, `$${r + 2 * c || r + 5}$`],
            '`return` renvoie la valeur de l\'expression calculée avec la valeur du paramètre donnée lors de l\'appel ; `**` désigne la puissance.',
            `Remplace \`x\` par $${x}$ dans l'expression : la puissance se calcule avant la multiplication.`,
            `$f(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${px}^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)} \\times ${px} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${a * x * x} ${b * x < 0 ? '-' : '+'} ${Math.abs(b * x)} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${r}$.`
          );
        }
        if (v === 1) {
          const s = this.randChoice([10, 20, 50]);
          const p1 = this.randChoice([2, 3, 4, 5]);
          const p2 = p1 - this.randChoice([1, 1, 2].filter((d) => d < p1));
          const m = s + this.randInt(3, 30);
          const r = s * p1 + (m - s) * p2;
          return this._xa([String(r), VAL], T, 3, 'Fonction avec un test',
            'Exécuter une fonction contenant une instruction conditionnelle',
            `Une imprimerie facture $${p1}$ € l'affiche jusqu'à $${s}$ affiches, puis $${p2}$ € chaque affiche au-delà. La fonction \`prix\` renvoie le montant en euros pour \`n\` affiches. Quelle valeur renvoie \`prix(${m})\` ?${py(['def prix(n):', `    if n <= ${s}:`, `        return ${p1} * n`, '    else:', `        return ${s * p1} + ${p2} * (n - ${s})`])}`,
            `$${r}$`,
            [`$${m * p1}$`, `$${m * p2}$`, `$${s * p1 + m * p2}$`],
            'On teste d\'abord la condition avec la valeur du paramètre : seule l\'instruction `return` de la branche choisie est exécutée.',
            `Avec \`n\` égal à $${m}$, la condition \`n <= ${s}\` est fausse : on utilise la branche \`else\`.`,
            `$${m} > ${s}$, donc on exécute \`return ${s * p1} + ${p2} * (n - ${s})\` : $${s * p1} + ${p2} \\times ${m - s} = ${r}$ €.`
          );
        }
        const k = this.randInt(3, 6);
        const r = k * (k + 1) * (2 * k + 1) / 6;
        return this._xa([String(r), VAL], T, 3, 'Fonction et boucle',
          'Exécuter une fonction contenant une boucle',
          `On définit la fonction Python suivante. Quelle valeur renvoie l'appel \`g(${k})\` ?${py(['def g(n):', '    s = 0', '    for i in range(1, n + 1):', '        s = s + i ** 2', '    return s'])}`,
          `$${r}$`,
          [`$${r - k * k}$`, `$${k * (k + 1) / 2}$`, `$${r + (k + 1) ** 2}$`],
          'Dans la fonction, la boucle accumule les carrés des entiers de $1$ jusqu\'à la valeur du paramètre (la borne de droite de `range` est exclue).',
          `Pour \`g(${k})\`, \`i\` prend les valeurs $1$, $2$, …, $${k}$ : additionne leurs carrés.`,
          `$g(${k}) = ${Array.from({ length: k }, (_, i) => `${i + 1}^2`).join(' + ')} = ${Array.from({ length: k }, (_, i) => (i + 1) ** 2).join(' + ')} = ${r}$.`
        );
      }
      const v = this.randInt(0, 2);
      const L = Array.from({ length: 5 }, () => this.randInt(2, 20));
      const sum = L.reduce((x, y) => x + y, 0);
      if (v === 0) {
        return this._xa('keep', T, 3, 'Compléter un accumulateur',
          'Compléter un programme utilisant un accumulateur',
          `On veut afficher la somme des éléments de la liste \`L\`, c'est-à-dire $${sum}$. Par quelle instruction faut-il remplacer \`___\` ?${py([`L = ${LS(L)}`, 's = 0', 'for x in L:', '    ___', 'print(s)'])}`,
          C('s = s + x'),
          [C('s = x'), C('s = s + 1'), C('x = s + x')],
          'Un accumulateur somme ajoute, à chaque passage, l\'élément parcouru à la valeur déjà accumulée.',
          'La variable qui reçoit le résultat doit être `s`, à gauche du signe `=`.',
          `À chaque passage, on ajoute l'élément \`x\` à la somme déjà calculée : \`s = s + x\`. Avec \`s = x\`, on garderait seulement le dernier élément ; avec \`s = s + 1\`, on compterait les éléments.`
        );
      }
      if (v === 1) {
        const s = this.randInt(8, 15);
        const iS = this.randInt(0, 4);
        L[iS] = s;
        if (!L.some((x) => x > s)) L[(iS + 1 + this.randInt(0, 3)) % 5] = s + this.randInt(1, 5);
        const c = L.filter((x) => x > s).length;
        return this._xa('keep', T, 3, 'Compléter un compteur',
          'Compléter un programme utilisant un compteur',
          `On veut compter les éléments de \`L\` strictement supérieurs à $${s}$ (le programme doit afficher $${c}$). Par quelle instruction faut-il remplacer \`___\` ?${py([`L = ${LS(L)}`, 'c = 0', 'for x in L:', '    ___', '        c = c + 1', 'print(c)'])}`,
          C(`if x > ${s}:`),
          [C(`if x >= ${s}:`), C(`if c > ${s}:`), C(`while x > ${s}:`)],
          'Le compteur ne doit augmenter que pour les éléments qui vérifient la condition : on utilise une instruction conditionnelle sur l\'élément parcouru.',
          '« Strictement supérieur » s\'écrit avec `>` ; la condition porte sur l\'élément `x`, pas sur le compteur.',
          `Il faut tester l'élément parcouru : \`if x > ${s}:\`. Avec \`>=\`, un élément égal à $${s}$ serait compté à tort ; \`while\` créerait une boucle infinie.`
        );
      }
      const n = this.randInt(4, 7);
      return this._xa('keep', T, 3, 'Compléter une construction de liste',
        'Compléter un programme qui construit une liste',
        `On veut construire la liste des carrés des entiers de $0$ à $${n - 1}$. Par quelle instruction faut-il remplacer \`___\` ?${py(['L = []', `for i in range(${n}):`, '    ___', 'print(L)'])}`,
        C('L.append(i ** 2)'),
        [C('L.append(i * 2)'), C('L = i ** 2'), C('L.append(L[i] ** 2)')],
        'Pour ajouter une valeur à la fin d\'une liste, on utilise la méthode `append`.',
        'Le carré de `i` s\'écrit `i ** 2` en Python.',
        `\`L.append(i ** 2)\` ajoute le carré de \`i\` à chaque passage : on obtient ${Array.from({ length: n }, (_, i) => `$${i * i}$`).join(', ')}. \`i * 2\` donnerait le double, et \`L = i ** 2\` remplacerait la liste par un nombre.`
      );
    }
    if (fam === 0) {
      const n = this.randChoice([10, 20, 25]);
      const p = this.randChoice([0.3, 0.4, 0.5, 0.6]);
      let L; let c;
      do { L = Array.from({ length: n }, () => (Math.random() < p ? 1 : 0)); c = L.reduce((x, y) => x + y, 0); } while (c === 0 || c === n || 2 * c === n);
      const f = c / n;
      return this._xa([this.decText(f), VAL], T, 4, 'Fréquence d\'un succès simulé',
        'Calculer une fréquence à partir d\'une liste de résultats',
        `La liste \`R\` contient les résultats de $${n}$ répétitions d'une épreuve de Bernoulli simulée ($1$ pour un succès, $0$ pour un échec). Quelle valeur affiche le programme Python suivant ?${py([`R = ${LS(L)}`, 'c = 0', 'for x in R:', '    if x == 1:', '        c = c + 1', 'print(c / len(R))'])}`,
        `$${N(f)}$`,
        [`$${c}$`, `$${N((n - c) / n)}$`, `$${N(c / (n - c))}$`],
        'La fréquence de succès est le nombre de succès divisé par le nombre total de répétitions.',
        'Compte les $1$ de la liste, puis divise par sa longueur `len(R)`.',
        `La liste contient $${c}$ fois la valeur $1$ et $${n}$ éléments : le programme affiche $\\frac{${c}}{${n}} = ${N(f)}$.`
      );
    }
    if (fam === 1) {
      const u0 = this.randChoice([100, 200, 300, 500]);
      const r = this.randChoice([20, 30, 50, 60, 100]);
      const v0 = this.randChoice([1, 2, 3, 5, 10]);
      const q = this.randChoice([2, 3]);
      let u = u0; let v = v0; let n = 0;
      while (v < u) { u += r; v *= q; n++; }
      if (n < 3) return this.gen_1T2(4);
      return this._xa([String(n), VAL], T, 4, 'Comparer deux croissances',
        'Comparer une croissance linéaire et une croissance exponentielle',
        `Deux applications comptent leurs utilisateurs (en milliers). La première en a $${u0}$ et en gagne $${r}$ chaque mois ; la seconde en a $${v0}$ et ce nombre est multiplié par $${q}$ chaque mois. Quelle valeur affiche le programme Python suivant ?${py([`u = ${u0}`, `v = ${v0}`, 'n = 0', 'while v < u:', `    u = u + ${r}`, `    v = ${q} * v`, '    n = n + 1', 'print(n)'])}`,
        `$${n}$`,
        [`$${n - 1}$`, `$${n + 1}$`, `$${v}$`],
        'On fait évoluer les deux variables à chaque passage et l\'on s\'arrête dès que la condition de la boucle devient fausse.',
        'Construis un tableau avec trois colonnes `n`, `u` et `v`, en mettant à jour les deux variables à chaque passage.',
        `${Array.from({ length: n + 1 }, (_, i) => `$n = ${i}$ : $u = ${u0 + i * r}$, $v = ${v0 * q ** i}$`).join(' ; ')}. C'est au passage numéro $${n}$ que $v \\geqslant u$ pour la première fois : le programme affiche $${n}$.`
      );
    }
    const v = this.randInt(0, 2);
    if (v === 0) {
      const n = this.randInt(5, 12);
      const r = n * (n + 1) / 2;
      return this._xa('keep', T, 4, 'Corriger une boucle bornée',
        'Corriger un programme',
        `Ce programme doit afficher la somme des entiers de $1$ à $${n}$, c'est-à-dire $${r}$, mais il affiche $${r - n}$. Quelle correction faut-il faire ?${py(['s = 0', `for i in range(1, ${n}):`, '    s = s + i', 'print(s)'])}`,
        R(`range(1, ${n})`, `range(1, ${n + 1})`),
        [R(`range(1, ${n})`, `range(0, ${n})`), R('s = 0', 's = 1'), R('s = s + i', 's = s + 1')],
        'Dans `range(a, b)`, la borne de droite `b` est exclue.',
        `L'écart entre le résultat attendu et le résultat affiché vaut $${n}$ : quelle valeur de \`i\` manque-t-il ?`,
        `\`range(1, ${n})\` s'arrête à $${n - 1}$ : il manque le terme $${n}$. Il faut écrire \`range(1, ${n + 1})\`. Commencer à $0$ ne change rien, et \`s = 1\` donnerait $${r - n + 1}$.`
      );
    }
    if (v === 1) {
      const L = Array.from({ length: 4 }, () => this.randInt(3, 15));
      const s = L.reduce((x, y) => x + y, 0);
      return this._xa('keep', T, 4, 'Corriger une initialisation',
        'Corriger un programme',
        `Ce programme doit afficher la somme des éléments de \`L\`, c'est-à-dire $${s}$, mais il affiche $${L[3]}$. Quelle correction faut-il faire ?${py([`L = ${LS(L)}`, 'for x in L:', '    s = 0', '    s = s + x', 'print(s)'])}`,
        'Placer `s = 0` avant la boucle',
        [R('s = s + x', 's = x'), R('s = 0', 's = 1'), 'Placer `print(s)` dans la boucle'],
        'Une initialisation doit être faite une seule fois, avant la boucle.',
        'Que devient la valeur de `s` au début de chaque passage ?',
        `\`s = 0\` étant dans la boucle, la somme est remise à zéro à chaque passage : il ne reste que le dernier élément, $${L[3]}$. Il faut initialiser \`s\` avant la boucle.`
      );
    }
    const u0 = this.randChoice([20, 40, 60]);
    const r = this.randChoice([5, 6, 8]);
    const S = u0 + r * this.randInt(4, 8);
    const n = (S - u0) / r;
    return this._xa('keep', T, 4, 'Corriger une condition d\'arrêt',
      'Corriger un programme',
      `Une suite est définie par $u(0) = ${u0}$ et $u(n + 1) = u(n) + ${r}$. Ce programme doit afficher le premier rang $n$ tel que $u(n) > ${S}$, c'est-à-dire $${n + 1}$, mais il affiche $${n}$. Quelle correction faut-il faire ?${py([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = u + ${r}`, '    n = n + 1', 'print(n)'])}`,
      R(`while u < ${S}:`, `while u <= ${S}:`),
      [R(`while u < ${S}:`, `while u > ${S}:`), R(`u = ${u0}`, `u = ${u0 + r}`), R(`u = u + ${r}`, `u = u + ${r + 1}`)],
      'La boucle doit continuer tant que le seuil n\'est pas strictement dépassé : la condition du `while` est la négation de la condition d\'arrêt.',
      `Calcule $u(${n})$ : la boucle s'arrête-t-elle trop tôt ?`,
      `$u(${n}) = ${u0} + ${n} \\times ${r} = ${S}$, qui n'est pas strictement supérieur à $${S}$. Avec \`u < ${S}\`, la boucle s'arrête dès que $u = ${S}$. La négation de « $u > ${S}$ » est « $u \\leqslant ${S}$ » : il faut écrire \`while u <= ${S}:\`.`
    );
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
const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T2() {
      const L = [rnd(2, 9), rnd(2, 9), rnd(2, 9)], d = rnd(0, 5), s = L[0] + L[1] + L[2] + d;
      return {
        type: 'relations', sujet: 'accumulateur', intro: `Voici un programme.${python([`s = ${d}`, `for x in [${L.join(', ')}]:`, '    s = s + x', 'print(s)'])}${nom()} suit la valeur de s.`, fausse: 2,
        lignes: [{ t: `Après le premier tour, s vaut $${d} + ${L[0]} = ${d + L[0]}$.`, c: `${d}+${L[0]} = ${d + L[0]}` }, { t: `Après le deuxième tour, s vaut $${d} + ${L[1]} = ${d + L[1]}$.`, c: `${d + L[1]} = ${d + L[0] + L[1]}` }, { t: `Après le troisième tour, s vaut $${d} + ${L[2]} = ${d + L[2]}$.`, c: `${d + L[2]} = ${s}` }],
        pourquoi: `s garde sa valeur d'un tour à l'autre : au deuxième tour, on ajoute $${L[1]}$ à $${d + L[0]}$, et non à $${d}$.`,
        correction: `Deuxième tour : $${d + L[0]} + ${L[1]} = ${d + L[0] + L[1]}$. Troisième tour : $${d + L[0] + L[1]} + ${L[2]} = ${s}$.`,
        demande: 'Quel nombre le programme affiche-t-il ?', reponse: s, cible: `${d}+${L.join('+')}`,
        indice: 'Fais un tableau avec une ligne par tour et une colonne pour s.', indice2: 'La ligne « s = » placée avant la boucle n\'est exécutée qu\'une fois.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const code = (lignes) => `\n\n\`\`\`python\n${lignes.join('\n')}\n\`\`\`\n\n`;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1T2(tier) {
      const POP = '`L.pop(i)` supprime l\'élément d\'indice `i` de la liste `L`', INS = '`L.insert(i, x)` insère la valeur `x` à l\'indice `i` et décale les éléments suivants', liste = (t) => `[${t.join(', ')}]`;
      const nombres = (n) => melange(suite(28, (i) => i + 2)).slice(0, n);
      const modifier = () => {
        const L0 = nombres(tier === 1 ? 5 : 6), L1 = [...L0], lignes = [`L = ${liste(L0)}`], etapes = [];
        const pop = () => { const i = rnd(0, L1.length - 3), v = L1[i]; L1.splice(i, 1); lignes.push(`L.pop(${i})`); etapes.push(`\`L.pop(${i})\` supprime $${v}$, l'élément d'indice $${i}$ : \`L\` devient \`${liste(L1)}\`.`); return i; };
        const inserer = () => { const i = rnd(0, L1.length - 2), v = rnd(31, 60); L1.splice(i, 0, v); lignes.push(`L.insert(${i}, ${v})`); etapes.push(`\`L.insert(${i}, ${v})\` place $${v}$ à l'indice $${i}$ : \`L\` devient \`${liste(L1)}\`.`); return i; };
        const deux = tier === 2, quoi = deux ? 'deux' : pick(['pop', 'insert']);
        const i = quoi === 'pop' ? pop() : quoi === 'insert' ? inserer() : (pop(), inserer()), j = rnd(i, L1.length - 1, quoi === 'pop' ? [] : [i]);
        return exo({
          title: 'Supprimer ou insérer un élément dans une liste', skill: 'Modifier une liste en Python',
          statement: `En Python, ${quoi === 'pop' ? POP : quoi === 'insert' ? INS : `${POP} ; ${INS}`}.${code([...lignes, `print(L[${j}])`])}Quel nombre ce programme affiche-t-il ?`, answer: String(L1[j]),
          hint1: 'Écris la liste après chaque instruction. Les indices commencent à $0$.', hint2: 'Une suppression ou une insertion change l\'indice des éléments placés après.',
          solution: `${etapes.join('\n\n')}\n\nL'élément d'indice $${j}$ est alors $${L1[j]}$ : c'est le nombre affiché.`
        });
      };
      const filtrer = () => {
        const n = rnd(8, 10), s = rnd(8, 14); let L0; do { L0 = suite(n, () => rnd(2, 20)); } while (new Set(L0).size < 6 || L0.filter((x) => x >= s).length < 3 || L0.filter((x) => x >= s).length > n - 2);
        const M = L0.filter((x) => x >= s), i = rnd(0, 1), v = rnd(2, 20), j = rnd(i + 1, M.length), M2 = [...M]; M2.splice(i, 0, v);
        return exo({
          title: 'Supprimer ou insérer un élément dans une liste', skill: 'Modifier une liste en Python',
          statement: `En Python, ${INS}.${code([`L = ${liste(L0)}`, `L = [x for x in L if x >= ${s}]`, `L.insert(${i}, ${v})`, `print(L[${j}])`])}Quel nombre ce programme affiche-t-il ?`, answer: String(M2[j]),
          hint1: `La deuxième ligne ne garde que les éléments supérieurs ou égaux à $${s}$ : les autres sont supprimés.`, hint2: 'Écris la liste après chaque ligne, puis compte les indices à partir de $0$.',
          solution: `La deuxième ligne donne \`${liste(M)}\`.\n\nL'insertion de $${v}$ à l'indice $${i}$ donne \`${liste(M2)}\`.\n\nL'élément d'indice $${j}$ est $${M2[j]}$ : c'est le nombre affiché.`
        });
      };
      const TAB = [['les élèves d\'un club selon leur classe (une ligne par classe : Seconde, puis Première)', 'leur activité (une colonne par activité : judo, danse, tennis)', ['de Seconde', 'de Première'], ['qui font du judo', 'qui font de la danse', 'qui font du tennis'], 'd\'élèves'], ['les ventes d\'un magasin selon le jour (une ligne par jour : samedi, puis dimanche)', 'le rayon (une colonne par rayon : livres, disques, jeux)', ['du samedi', 'du dimanche'], ['du rayon livres', 'du rayon disques', 'du rayon jeux'], 'de ventes']];
      const tableau = () => {
        const [a, b, l, c, n] = pick(TAB), M = suite(2, () => suite(3, () => rnd(4, 30))), parLigne = Math.random() < 0.5, i = rnd(0, 1), j = rnd(0, 2), t = parLigne ? M[i] : M.map((r) => r[j]);
        return exo({
          title: 'Compter dans un tableau croisé en Python', skill: 'Lire un tableau croisé représenté par une liste de listes',
          statement: `Le tableau croisé \`T\` répartit ${a} et ${b}. L'écriture \`T[i][j]\` désigne la case de la ligne d'indice \`i\` et de la colonne d'indice \`j\`.${code([`T = [${M.map(liste).join(', ')}]`, 's = 0', ...(parLigne ? ['for j in range(3):', `    s = s + T[${i}][j]`] : ['for i in range(2):', `    s = s + T[i][${j}]`]), 'print(s)'])}Quel nombre ce programme affiche-t-il ?`, answer: String(total(t)),
          hint1: 'Quel indice change dans la boucle : celui de la ligne ou celui de la colonne ?', hint2: 'Écris le tableau sur ton brouillon, une ligne sous l\'autre, et repère les cases parcourues.',
          solution: `L'indice de ${parLigne ? `ligne reste égal à $${i}$` : `colonne reste égal à $${j}$`} : le programme additionne les cases de cette ${parLigne ? 'ligne' : 'colonne'}.\n\n$${t.join(' + ')} = ${total(t)}$ : c'est le nombre total ${n} ${parLigne ? l[i] : c[j]}.`
        });
      };
      const deuxListes = () => {
        const n = rnd(8, 10), [A, B, va, vb, qui] = pick([['classe', 'langue', ['2nde', '1re'], ['anglais', 'espagnol'], 'élèves'], ['age', 'moyen', ['jeune', 'adulte'], ['bus', 'vélo'], 'personnes'], ['taille', 'couleur', ['petit', 'grand'], ['noir', 'blanc'], 'sacs']]);
        let a, b, u, v, c, d;
        do { a = suite(n, () => pick(va)); b = suite(n, () => pick(vb)); u = pick(va); v = pick(vb); c = a.filter((x, i) => x === u && b[i] === v).length; d = a.filter((x) => x === u).length; } while (c < 1 || c === d || d < 4 || d === n || (tier === 4 && ![4, 5, 8].includes(d)));
        const txtL = (t) => `[${t.map((x) => `"${x}"`).join(', ')}]`, rangs = a.map((x, i) => (x === u && b[i] === v ? i : -1)).filter((i) => i >= 0), rangsD = a.map((x, i) => (x === u ? i : -1)).filter((i) => i >= 0);
        const intro = `Les listes \`${A}\` et \`${B}\` décrivent $${n}$ ${qui} : les éléments de même indice concernent ${qui === 'sacs' ? 'le même sac' : qui === 'élèves' ? 'le même élève' : 'la même personne'}.`, tete = [`${A} = ${txtL(a)}`, `${B} = ${txtL(b)}`];
        if (tier === 4) return exo({
          title: 'Compter dans un tableau croisé en Python', skill: 'Calculer une fréquence conditionnelle en Python', statement: `${intro}${code([...tete, 'c = 0', 'd = 0', `for i in range(${n}):`, `    if ${A}[i] == "${u}":`, '        d = d + 1', `        if ${B}[i] == "${v}":`, '            c = c + 1', 'print(c / d)'])}Quel nombre ce programme affiche-t-il ?\n\n*Donner un nombre décimal.*`, answer: txt(c / d),
          hint1: 'Le programme a deux compteurs. Quelle condition fait augmenter chacun d\'eux ?', hint2: `Le compteur \`c\` n'augmente que si les deux conditions sont vraies, car le second test est à l'intérieur du premier.`,
          solution: `Le compteur \`d\` compte les « ${u} » : indices ${ligne(rangsD)}, donc $d = ${d}$.\n\nParmi eux, le compteur \`c\` compte les « ${v} » : ${rangs.length > 1 ? 'indices' : 'indice'} ${ligne(rangs)}, donc $c = ${c}$.\n\nLe programme affiche $\\dfrac{${c}}{${d}} = ${nb(c / d)}$ : c'est la fréquence conditionnelle de « ${v} » parmi les « ${u} ».`
        });
        return exo({
          title: 'Compter dans un tableau croisé en Python', skill: 'Compter les individus qui vérifient deux critères', statement: `${intro}${code([...tete, 'c = 0', `for i in range(${n}):`, `    if ${A}[i] == "${u}" and ${B}[i] == "${v}":`, '        c = c + 1', 'print(c)'])}Quel nombre ce programme affiche-t-il ?`, answer: String(c),
          hint1: 'Le mot `and` signifie que les deux conditions doivent être vraies pour le même indice.', hint2: `Repère d'abord les indices où la première liste contient « ${u} », puis regarde la seconde liste.`,
          solution: `Le compteur augmente quand les deux conditions sont vraies pour le même indice.\n\nC'est le cas pour ${rangs.length > 1 ? 'les indices' : 'l\'indice'} ${ligne(rangs)} : le programme affiche $${c}$. C'est la case « ${u} » et « ${v} » du tableau croisé.`
        });
      };
      return tire(tier, { 1: [modifier], 2: [modifier, tableau], 3: [filtrer, deuxListes], 4: [deuxListes] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T2"] = "02a3f9";
