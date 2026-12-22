// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTS4moy(tier) {
    const n = this.randChoice([10, 20, 30, 40, 50, 100]); const p = this.randChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]);
    const N = this.randChoice([1000, 5000, 10000]);
    const E = Math.round(n * p * 100) / 100;
    const code = ['from random import random', '', 'def echantillon(n, p):', '    s = 0', '    for i in range(n):', '        if random() < p:', '            s = s + 1', '    return s', '', 'def moyenne(N, n, p):', '    t = 0', '    for k in range(N):', '        t = t + echantillon(n, p)', '    return t / N', '', `print(moyenne(${N}, ${n}, ${p}))`];
    return this.makeExact('TS4', tier, 'Simulation d\'une loi binomiale : moyenne',
      'Interpréter un programme qui simule des échantillons',
      `On exécute le programme suivant, où \`random()\` renvoie un nombre aléatoire de $[0 ; 1[$.${this._TS4_py(code)}Autour de quelle valeur le nombre affiché fluctue-t-il ?`,
      this._xd(E),
      '`echantillon(n, p)` compte les succès obtenus en répétant $n$ fois une épreuve de Bernoulli de paramètre $p$ : identifie la loi de ce nombre.',
      `\`echantillon(${n}, ${p})\` simule une variable de loi $\\mathcal{B}(${n} ; ${this.dec(p)})$ ; \`moyenne\` calcule la moyenne de ${N} valeurs simulées.`,
      `\`echantillon(${n}, ${p})\` renvoie une valeur de $X$ de loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$, d'espérance $${n} \\times ${this.dec(p)} = ${this.dec(E)}$. La fonction \`moyenne\` renvoie la moyenne de ${N} valeurs simulées : d'après la loi des grands nombres, elle fluctue autour de $E(X) = ${this.dec(E)}$.`,
      { instruction: 'Saisir la valeur exacte (entier ou nombre décimal).' });
  },
_xTS4galton(tier) {
    const n = this.randInt(3, 6); const k = this.randInt(0, n);
    const C = this._TGSX_binom(n, k); const D = 2 ** n;
    const code = ['from random import random', '', 'def galton(n):', '    position = 0', '    for i in range(n):', '        if random() < 0.5:', '            position = position + 1', '    return position'];
    return this.makeExact('TS4', tier, 'Planche de Galton',
      'Simuler une planche de Galton et reconnaître une loi binomiale',
      `La fonction suivante simule la chute d'une bille dans une planche de Galton à $n$ rangées de clous, où \`random()\` renvoie un nombre aléatoire de $[0 ; 1[$.${this._TS4_py(code)}Quelle est la probabilité que l'appel \`galton(${n})\` renvoie ${k} ?`,
      this._xf(C, D),
      'À chaque rangée, la bille va à droite (la position augmente de 1) avec la probabilité $0{,}5$, indépendamment des autres rangées : identifie la loi de la valeur renvoyée.',
      `La valeur renvoyée suit la loi binomiale $\\mathcal{B}(${n} ; 0{,}5)$ ; calcule $P(X = ${k}) = \\binom{${n}}{${k}} \\times 0{,}5^{${n}}$.`,
      `La valeur renvoyée compte les succès (« aller à droite ») sur $${n}$ épreuves de Bernoulli indépendantes de paramètre $0{,}5$ : elle suit la loi $\\mathcal{B}(${n} ; 0{,}5)$. Donc $P(X = ${k}) = \\binom{${n}}{${k}} \\times 0{,}5^{${n}} = \\frac{${C}}{${D}}${this.gcd(C, D) > 1 ? ` = ${this.frac(C, D)}` : ''}$.`,
      { instruction: this._XQ });
  },
_xf(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_TGSX_binom(n, k) {
    let r = 1;
    for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return Math.round(r);
  },
_TS4_py(lines) {
    return '\n```python\n' + lines.join('\n') + '\n```\n';
  },
_TS4_n(v) {
    return `$${Number.isInteger(v) ? v : this.dec(v, 6)}$`;
  },
_TS4_pyr(v, isF) {
    if (!isF) return String(v);
    return Number.isInteger(v) ? v + '.0' : String(v);
  },
_TS4_safe(vals, S) {
    return vals.every((v) => Math.abs(v - S) > 1e-7 * Math.max(1, Math.abs(S)));
  },
gen_TS4(tier) {
    const T = 'TS4';
    const xq = this._lyX(T, tier, [4, 3, 3, 1][tier - 1]); if (xq) return xq;
    const P = (l) => this._TS4_py(l);
    const N = (v) => this._TS4_n(v);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const forms = [
          ['a + b', (a, b) => a + b],
          ['a + 2 * b', (a, b) => a + 2 * b],
          ['b - a', (a, b) => b - a],
          ['2 * a + b', (a, b) => 2 * a + b],
          ['3 * b - 2 * a', (a, b) => 3 * b - 2 * a]
        ];
        const [ft, ff] = this.randChoice(forms);
        const A = this.randInt(0, 4);
        const B = this.randInt(1, 5);
        const n = this.randInt(3, 6);
        const st = [[A, B]];
        for (let k = 0; k < n + 1; k++) { const [a, b] = st[k]; st.push([b, ff(a, b)]); }
        const which = this.randChoice(['a', 'b']);
        const w = which === 'a' ? 0 : 1;
        const val = st[n][w];
        let a = A; let b = B;
        for (let k = 0; k < n; k++) { a = b; b = ff(a, b); }
        const seq = which === 'a' ? a : b;
        return this.makeMcq(T, 1, 'Affectation simultanée',
          'Exécuter une affectation simultanée dans une boucle',
          `Qu'affiche le programme Python suivant ?${P([`a, b = ${A}, ${B}`, `for k in range(${n}):`, `    a, b = b, ${ft}`, `print(${which})`])}`,
          N(val),
          [N(st[n][1 - w]), N(st[n - 1][w]), N(st[n + 1][w]), N(seq)],
          'Dans `a, b = b, …`, le membre de droite est entièrement évalué **avant** les affectations.',
          `Note le couple (\`a\` ; \`b\`) après chacun des ${n} tours.`,
          `Couples (\`a\` ; \`b\`) successifs : ${st.slice(0, n + 1).map(([x, y]) => `(${x} ; ${y})`).join(' → ')}. Le programme affiche ${N(val)}.`
        );
      }
      if (fam === 1) {
        const n0 = this.randInt(10, 30);
        const d = this.randChoice([2, 3, 4, 5]);
        const r = this.randInt(0, d - 1);
        const sq = Math.random() < 0.5;
        const L = [];
        for (let k = 1; k < n0; k++) if (k % d === r) L.push(sq ? k * k : 2 * k);
        if (L.length < 3) return this.gen_TS4(1);
        const ask = this.randInt(0, 2);
        const expr = ['len(L)', 'sum(L)', 'max(L) - min(L)'][ask];
        const val = [L.length, L.reduce((x, y) => x + y, 0), Math.max(...L) - Math.min(...L)][ask];
        const L2 = [];
        for (let k = 1; k <= n0; k++) if (k % d === r) L2.push(sq ? k * k : 2 * k);
        const v2 = [L2.length, L2.reduce((x, y) => x + y, 0), Math.max(...L2) - Math.min(...L2)][ask];
        return this.makeMcq(T, 1, 'Liste en compréhension filtrée',
          'Construire une liste en compréhension avec condition',
          `Qu'affiche le programme Python suivant ?${P([`L = [${sq ? 'k * k' : '2 * k'} for k in range(1, ${n0}) if k % ${d} == ${r}]`, `print(${expr})`])}`,
          N(val),
          [N(v2 === val ? val + (sq ? 1 : 2) : v2), N(val - (ask === 0 ? 1 : L[L.length - 1])), N(ask === 1 ? L.length : val + L[0])],
          `On garde les entiers $k$ de 1 à ${n0 - 1} dont le reste dans la division par ${d} vaut ${r}.`,
          '`sum`, `max`, `min` et `len` s\'appliquent directement à une liste.',
          `\`L = [${L.join(', ')}]\`, donc \`${expr}\` vaut ${N(val)}.`
        );
      }
      if (fam === 2) {
        const len = this.randChoice([4, 5, 8]);
        let L; let s;
        do { L = Array.from({ length: len }, () => this.randInt(0, 20)); s = L.reduce((x, y) => x + y, 0); } while (s % len === 0);
        return this.makeMcq(T, 1, 'Fonction moyenne',
          'Écrire une fonction parcourant une liste',
          `Qu'affiche le programme Python suivant ?${P(['def moyenne(L):', '    s = 0', '    for x in L:', '        s = s + x', '    return s / len(L)', '', `print(moyenne([${L.join(', ')}]))`])}`,
          N(s / len),
          [N(Math.floor(s / len)), N(s), N(s / (len - 1)), N(s / (len + 1))],
          '`len(L)` est le nombre d\'éléments de la liste.',
          'La division `/` donne un résultat décimal.',
          `La somme des éléments vaut $${s}$ et la liste en contient $${len}$ : \`moyenne\` renvoie $\\frac{${s}}{${len}} = ${this.dec(s / len, 6)}$.`.replace(`\\frac{${s}}{${len}}`, this.gcd(s, len) > 1 ? `${s} \\div ${len}` : `\\frac{${s}}{${len}}`)
        );
      }
      const L = this.pickDistinct(Array.from({ length: 30 }, (_, i) => i + 1), this.randInt(5, 8));
      const absent = Math.random() < 0.25;
      let v;
      if (absent) { v = this.randInt(1, 30); while (L.includes(v)) v = this.randInt(1, 30); } else v = this.randChoice(L);
      const i = L.indexOf(v);
      return this.makeMcq(T, 1, 'Recherche dans une liste',
        'Comprendre une recherche séquentielle',
        `Qu'affiche le programme Python suivant ?${P(['def position(L, v):', '    for i in range(len(L)):', '        if L[i] == v:', '            return i', '    return -1', '', `print(position([${L.join(', ')}], ${v}))`])}`,
        N(i),
        absent ? [N(L.length), N(0), N(L.length - 1)] : [N(i + 1), N(-1), N(v)],
        'La fonction renvoie le premier indice où `v` apparaît ; les indices commencent à 0.',
        '`return -1` n\'est exécuté que si la boucle se termine sans trouver `v`.',
        absent ? `${v} n'apparaît pas dans la liste : la boucle se termine et la fonction renvoie $-1$.` : `${v} est l'élément n° ${i + 1} de la liste, d'indice ${i} : la fonction renvoie ${N(i)}.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const a = this.randChoice([0.5, 0.8, 0.9, -0.5, 0.25, 0.75]);
        const l = this.randInt(1, 10);
        const b = Math.round(l * (1 - a) * 100) / 100;
        const u0 = l + this.randNonZero(-20, 20);
        const eps = this.randChoice([0.1, 0.01, 0.001]);
        let u = u0; let n = 0; const errs = [Math.abs(u - l)];
        while (Math.abs(u - l) > eps) { u = a * u + b; n++; errs.push(Math.abs(u - l)); }
        if (!this._TS4_safe(errs, eps) || n < 2) return this.gen_TS4(2);
        const k = Math.round(-Math.log10(eps));
        return this.makeMcq(T, 2, 'Approcher une limite',
          'Déterminer un rang à partir duquel une suite approche sa limite',
          `La suite définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.dec(a)}u_n + ${this.dec(b)}$ converge vers $${l}$. Qu'affiche le programme suivant ?${P([`u = ${u0}`, 'n = 0', `while abs(u - ${l}) > ${eps}:`, `    u = ${a} * u + ${b}`, '    n = n + 1', 'print(n)'])}`,
          N(n),
          [N(n - 1), N(n + 1), N(n + k)],
          `On a $u_n - ${l} = (u_0 - ${l}) \\times (${this.dec(a)})^n$.`,
          `Cherche le premier $n$ tel que $|u_n - ${l}| \\le 10^{-${k}}$.`,
          `$|u_n - ${l}| = ${Math.abs(u0 - l)} \\times ${this.dec(Math.abs(a))}^n$. Pour $n = ${n - 1}$, on obtient environ $${this.dec(errs[n - 1], 6)}$, encore strictement supérieur à $${this.dec(eps)}$ ; pour $n = ${n}$, environ $${this.dec(errs[n], 6)}$. Le programme affiche ${N(n)}.`
        );
      }
      if (fam === 1) {
        const kinds = [
          ['1 / n', (k) => 1 / k, [1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 4], 'la somme $1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$ (série harmonique, qui tend vers $+\\infty$)'],
          ['1 / n ** 2', (k) => 1 / (k * k), [1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6], 'la somme $1 + \\frac{1}{4} + \\dots + \\frac{1}{n^2}$ (qui converge vers $\\frac{\\pi^2}{6} \\approx 1{,}645$)'],
          ['1 / 2 ** n', (k) => 1 / 2 ** k, [0.6, 0.7, 0.8, 0.9, 0.95, 0.99, 0.999], 'la somme $\\frac{1}{2} + \\frac{1}{4} + \\dots + \\frac{1}{2^n} = 1 - \\frac{1}{2^n}$']
        ];
        const [ft, ff, Ss, desc] = this.randChoice(kinds);
        const S = this.randChoice(Ss);
        let s = 0; let n = 0; const ss = [];
        while (s < S) { n++; s += ff(n); ss.push(s); }
        if (!this._TS4_safe(ss, S) || n < 2) return this.gen_TS4(2);
        return this.makeMcq(T, 2, 'Seuil pour une somme',
          'Programmer une recherche de seuil pour une somme',
          `Qu'affiche le programme Python suivant ?${P(['s = 0', 'n = 0', `while s < ${S}:`, '    n = n + 1', `    s = s + ${ft}`, 'print(n)'])}`,
          N(n),
          [N(n - 1), N(n + 1), N(2 * n)],
          `Après le tour où \`n\` vaut $n$, \`s\` contient ${desc}.`,
          `Cherche le premier $n$ pour lequel \`s\` atteint ${String(S).replace('.', ',')}.`,
          `Pour $n = ${n - 1}$, la somme vaut environ $${this.dec(ss[n - 2], 4)}$, inférieure à $${this.dec(S)}$ ; pour $n = ${n}$, elle vaut environ $${this.dec(ss[n - 1], 4)}$. Le programme affiche ${N(n)}.`
        );
      }
      const q = this.randChoice([2, 3, 5]);
      const u0 = this.randInt(1, 5);
      const A = this.randChoice([100, 200, 500, 1000, 2000, 5000, 10000, 100000]);
      let n = 0; let u = u0; let s = u0; const ss = [s];
      while (s < A) { n++; u = q * u; s = s + u; ss.push(s); }
      if (n < 2) return this.gen_TS4(2);
      return this.makeMcq(T, 2, 'Fonction de seuil',
        'Écrire une fonction de seuil pour une somme',
        `Qu'affiche le programme Python suivant ?${P(['def rang(A):', '    n = 0', `    u = ${u0}`, '    s = u', '    while s < A:', '        n = n + 1', `        u = ${q} * u`, '        s = s + u', '    return n', '', `print(rang(${A}))`])}`,
        N(n),
        [N(n - 1), N(n + 1), N(s)],
        `\`s\` contient $u_0 + u_1 + \\dots + u_n$ avec $u_k = ${u0} \\times ${q}^k$.`,
        `La fonction renvoie le premier $n$ tel que cette somme atteigne ${A}.`,
        `Sommes successives : ${ss.join(' ; ')}. La première supérieure ou égale à ${A} est obtenue pour $n = ${n}$ : le programme affiche ${N(n)}.`
      );
    }
    if (tier === 3) {
      const kinds = [
        ['x ** 2', (x) => x * x, 'x^2'],
        ['x ** 3', (x) => x * x * x, 'x^3'],
        ['x ** 3 + x', (x) => x * x * x + x, 'x^3 + x']
      ];
      const [ft, ff, fm] = this.randChoice(kinds);
      let c; let a0;
      for (;;) {
        c = this.randInt(2, 40);
        a0 = 0; while (ff(a0 + 1) <= c) a0++;
        if (ff(a0) !== c && ff(a0 + 1) !== c) break;
      }
      const f = (x) => ff(x) - c;
      const fam = this.randInt(0, 2);
      const head = ['def f(x):', `    return ${ft} - ${c}`, ''];
      const body = ['    m = (a + b) / 2', '    if f(a) * f(m) <= 0:', '        b = m', '    else:', '        a = m'];
      const rootTex = ft === 'x ** 2' ? `\\sqrt{${c}}` : ft === 'x ** 3' ? `\\sqrt[3]{${c}}` : '\\alpha';
      const where = `La fonction $f : x \\mapsto ${fm} - ${c}$ est continue et strictement croissante sur $[0 ; +\\infty[$ ; elle s'annule en un unique réel $${rootTex}$${ft === 'x ** 3 + x' ? ' (on note $\\alpha$ ce réel)' : ''}.`;
      const run = (a, b, steps) => {
        let aF = false; let bF = false; const tr = [];
        for (let k = 0; k < steps; k++) {
          const m = (a + b) / 2;
          if (f(a) * f(m) <= 0) { b = m; bF = true; } else { a = m; aF = true; }
          tr.push([a, b, aF, bF]);
        }
        return { a, b, aF, bF, tr };
      };
      const pr = (v, isF) => this._TS4_pyr(v, isF);
      if (fam === 0) {
        const Nst = this.randInt(2, 4);
        const r = run(a0, a0 + 1, Nst);
        const show = (o) => `« ${pr(o.a, o.aF)} ${pr(o.b, o.bF)} »`;
        const prev = run(a0, a0 + 1, Nst - 1);
        const next = run(a0, a0 + 1, Nst + 1);
        let wa = a0; let wb = a0 + 1; let waF = false; let wbF = false;
        for (let k = 0; k < Nst; k++) { const m = (wa + wb) / 2; if (f(wa) * f(m) <= 0) { wa = m; waF = true; } else { wb = m; wbF = true; } }
        return this._Tx(this.makeMcq(T, 3, 'Dichotomie : encadrement',
          'Exécuter un algorithme de dichotomie',
          `${where} Qu'affiche le programme suivant ?${P([...head, `a = ${a0}`, `b = ${a0 + 1}`, `for k in range(${Nst}):`, ...body, 'print(a, b)'])}`,
          show(r),
          [show(prev), show(next), `« ${pr(wa, waF)} ${pr(wb, wbF)} »`, `« ${pr(r.a, true)} ${pr(r.b + (r.b - r.a), true)} »`],
          'À chaque étape, on garde la moitié de l\'intervalle sur laquelle $f$ change de signe : `f(a) * f(m) <= 0` signifie que la solution est dans $[a ; m]$.',
          `Calcule $f$ au milieu de l'intervalle à chacune des ${Nst} étapes.`,
          `$f(${a0}) = ${f(a0)} < 0$ et $f(${a0 + 1}) = ${f(a0 + 1)} > 0$. Intervalles successifs : ${r.tr.map(([x, y]) => `$[${this.dec(x, 6)} ; ${this.dec(y, 6)}]$`).join(', ')}. Le programme affiche ${show(r)} (un nombre resté entier s'affiche sans « .0 »), d'où $${this.dec(r.a, 6)} \\le ${rootTex} \\le ${this.dec(r.b, 6)}$.`
        ), [this.dec(r.a, 6).replace('{,}', ','), this.dec(r.b, 6).replace('{,}', ',')], 'Saisir les deux nombres affichés sous la forme (a ; b), avec la virgule décimale.');
      }
      const w = this.randChoice([1, 2]);
      const lo = w === 2 && a0 > 0 && Math.random() < 0.5 ? a0 - 1 : a0;
      const hi = lo + w;
      const e = this.randChoice([0.2, 0.1, 0.05, 0.01, 0.001]);
      let n = 0; let width = w;
      while (width > e) { width /= 2; n++; }
      if (fam === 1) {
        return this.makeMcq(T, 3, 'Dichotomie : nombre d\'étapes',
          'Déterminer le nombre d\'étapes d\'une dichotomie',
          `${where} Qu'affiche le programme suivant ?${P([...head, `a = ${lo}`, `b = ${hi}`, 'n = 0', `while b - a > ${e}:`, ...body, '    n = n + 1', 'print(n)'])}`,
          N(n),
          [N(n - 1), N(n + 1), N(Math.round(w / e))],
          'À chaque tour, la longueur de l\'intervalle $[a ; b]$ est divisée par 2.',
          `Après $n$ tours, $b - a = \\frac{${w}}{2^n}$ : cherche le premier $n$ tel que $\\frac{${w}}{2^n} \\le ${this.dec(e)}$.`,
          `Après $n$ tours, $b - a = \\frac{${w}}{2^n}$. Or $\\frac{${w}}{2^{${n - 1}}} = ${this.dec(w / 2 ** (n - 1), 6)} > ${this.dec(e)}$ et $\\frac{${w}}{2^{${n}}} = ${this.dec(w / 2 ** n, 6)} \\le ${this.dec(e)}$. Le programme affiche ${N(n)}.`
        );
      }
      const Nst = this.randInt(3, 6);
      const amp = w / 2 ** Nst;
      return this.makeMcq(T, 3, 'Dichotomie : précision',
        'Relier le nombre d\'étapes et la précision d\'une dichotomie',
        `${where} Qu'affiche le programme suivant ?${P([...head, `a = ${lo}`, `b = ${hi}`, `for k in range(${Nst}):`, ...body, 'print(b - a)'])}`,
        N(amp),
        [N(w / 2 ** (Nst - 1)), N(w / 2 ** (Nst + 1)), N(w / (2 * Nst))],
        'À chaque étape, la longueur de l\'intervalle est divisée par 2, quel que soit le cas du test.',
        `La longueur initiale est ${w}.`,
        `Après ${Nst} étapes, $b - a = \\frac{${w}}{2^{${Nst}}} = ${this.dec(amp, 6)}$ : le programme affiche ${N(amp)}.`
      );
    }
    const configs = [
      ['x ** 2', 1, 1, [1, 3], 'x^2'], ['x ** 2', 2, 4, [8, 3], 'x^2'], ['x ** 2', 3, 9, [9, 1], 'x^2'],
      ['x ** 3', 1, 1, [1, 4], 'x^3'], ['x ** 3', 2, 8, [4, 1], 'x^3'],
      ['x', 1, 1, [1, 2], 'x'], ['x', 3, 3, [9, 2], 'x'],
      ['1 - x ** 2', 1, 1, [2, 3], '1 - x^2'], ['x * (2 - x)', 2, 1, [4, 3], 'x(2 - x)'],
      ['sqrt(x)', 1, 1, [2, 3], '\\sqrt{x}'], ['sqrt(x)', 4, 2, [16, 3], '\\sqrt{x}'],
      ['4 * x * (1 - x)', 1, 1, [2, 3], '4x(1 - x)'], ['disque', 1, 1, null, '']
    ];
    const [ft, A, M, I, fm] = this.randChoice(configs);
    const disk = ft === 'disque';
    const scaled = Math.random() < 0.5;
    const K = A * M;
    const nSim = this.randChoice([1000, 10000, 100000]);
    const code = [disk ? 'from random import random' : (ft.includes('sqrt') ? 'from random import random\nfrom math import sqrt' : 'from random import random'), '', 'def monte_carlo(n):', '    c = 0', '    for i in range(n):', `        x = ${A === 1 ? '' : A + ' * '}random()`, `        y = ${M === 1 ? '' : M + ' * '}random()`, `        if ${disk ? 'x ** 2 + y ** 2 <= 1' : `y <= ${ft}`}:`, '            c = c + 1', `    return ${scaled && K !== 1 ? K + ' * ' : (scaled && disk ? '4 * ' : '')}c / n`, '', `print(monte_carlo(${nSim}))`];
    let ans; let ds; let expl;
    if (disk) {
      if (scaled) {
        ans = '$\\pi$';
        ds = ['$\\frac{\\pi}{4}$', '$2\\pi$', '$\\frac{\\pi}{2}$', '$\\frac{3}{4}$'];
        expl = 'La proportion de points tombant dans le quart de disque est proche de son aire $\\frac{\\pi}{4}$ ; le programme renvoie $4 \\times \\frac{c}{n}$, proche de $\\pi$.';
      } else {
        ans = '$\\frac{\\pi}{4}$';
        ds = ['$\\pi$', '$1 - \\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\frac{1}{2}$'];
        expl = 'Le point $(x ; y)$ est choisi uniformément dans le carré $[0 ; 1]^2$ d\'aire 1 ; la condition $x^2 + y^2 \\le 1$ décrit un quart de disque de rayon 1, d\'aire $\\frac{\\pi}{4}$. La proportion $\\frac{c}{n}$ est donc proche de $\\frac{\\pi}{4}$.';
      }
    } else {
      const val = scaled ? I : [I[0], I[1] * K];
      ans = `$${this.frac(val[0], val[1])}$`;
      const other = scaled ? [I[0], I[1] * K] : I;
      ds = [`$${this.frac(other[0], other[1])}$`, `$${this.frac(val[1] - val[0], val[1])}$`, `$${this.frac(val[0] * 2, val[1])}$`, `$${this.frac(val[0] * 3, val[1] * 4)}$`];
      if (scaled) ds[1] = `$${this.frac(K * I[1] - I[0], I[1])}$`;
      const area = `\\int_0^{${A}} ${fm.includes(' ') ? `(${fm})` : fm} \\, \\mathrm{d}x = ${this.frac(I[0], I[1])}`;
      expl = `Le point $(x ; y)$ est choisi uniformément dans le rectangle $[0 ; ${A}] \\times [0 ; ${M}]$ d'aire ${K}, et la condition $y \\le ${fm}$ décrit le domaine sous la courbe, d'aire $${area}$. La proportion $\\frac{c}{n}$ est donc proche de $\\frac{${this.frac(I[0], I[1])}}{${K}}${K === 1 ? '' : ` = ${this.frac(I[0], I[1] * K)}`}$${scaled && K !== 1 ? `, et le programme renvoie ${K} fois cette proportion, proche de $${this.frac(I[0], I[1])}$` : ''}.`;
      if (K === 1) expl = expl.replace(`$\\frac{${this.frac(I[0], I[1])}}{1}$`, `$${this.frac(I[0], I[1])}$`);
    }
    ds = ds.filter((o) => /^\$-?\d+\$$/.test(ans) || !/^\$-?\d+\$$/.test(o));
    return this.makeMcq(T, 4, 'Méthode de Monte-Carlo',
      'Interpréter une méthode de Monte-Carlo',
      `On exécute le programme suivant, où \`random()\` renvoie un nombre aléatoire de $[0 ; 1[$.${P(code)}Autour de quelle valeur le nombre affiché fluctue-t-il ?`,
      ans,
      ds,
      'Chaque point $(x ; y)$ est tiré au hasard uniformément dans un rectangle : la probabilité que la condition soit vraie est le quotient de deux aires.',
      'Identifie le domaine décrit par la condition du `if`, puis calcule son aire.',
      `${expl} D'après la loi des grands nombres, la valeur affichée fluctue autour de ${ans}, avec des écarts d'autant plus faibles que n est grand.`
    );
  },
_xTS4mc(tier) {
    const N = this.randChoice([100, 200, 400, 500, 1000]);
    const k = Math.round(N * 0.785) + this.randInt(-6, 6);
    return this.makeExact('TS4', tier, 'Méthode de Monte-Carlo : estimation de $\\pi$',
      'Interpréter une fréquence simulée comme une estimation',
      `Un programme tire $${N}$ points au hasard dans le carré $[0 ; 1] \\times [0 ; 1]$ ; $${k}$ d'entre eux vérifient $x^2 + y^2 \\le 1$. Quelle estimation de $\\pi$ cette fréquence fournit-elle ?`,
      this._xd(4 * k / N),
      'Le quart de disque de centre l\'origine et de rayon $1$ a pour aire $\\frac{\\pi}{4}$ ; la fréquence des points tombés dedans estime cette aire.',
      `La fréquence observée vaut $\\frac{${k}}{${N}} = ${this.dec(k / N)}$.`,
      `La fréquence $\\frac{${k}}{${N}} = ${this.dec(k / N)}$ estime $\\frac{\\pi}{4}$ ; on estime donc $\\pi$ par $4 \\times ${this.dec(k / N)} = ${this.dec(4 * k / N)}$.`,
      { instruction: this._XDEC });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TS4: { 4: ['_xTS4moy', '_xTS4galton', '_xTS4mc'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS4() {
      const n = rnd(3, 6), a = rnd(0, 5);
      return {
        type: 'relations', sujet: 'précision d\'une dichotomie', intro: `Une équation a une solution dans $[${a} ; ${a + 1}]$. ${nom()} cherche l'amplitude $h$ de l'intervalle obtenu après $${n}$ étapes de dichotomie.`, fausse: 3, v: { h: 1 / 2 ** n },
        lignes: [{ t: 'L\'intervalle de départ a pour amplitude $1$.', c: `${a + 1}-${a} = 1` }, { t: 'Après une étape, l\'amplitude est $\\dfrac{1}{2}$.', c: '1/2 = 0.5' }, { t: `Après $${n}$ étapes, $h = ${fr(1, `2 \\times ${n}`)} = ${fr(1, 2 * n)}$.`, c: `h = 1/${2 * n}` }],
        pourquoi: `Chaque étape divise l'amplitude par $2$ : on divise $${n}$ fois de suite, donc par $2^{${n}}$.`,
        correction: `$h = ${fr(1, `2^{${n}}`)} = ${fr(1, 2 ** n)}$.`,
        demande: `Combien vaut $h$ ?${FRACTION}`, reponse: `1/${2 ** n}`, cible: 'h',
        indice: 'Calcule l\'amplitude après deux étapes, puis trois.', indice2: 'Les amplitudes forment une suite géométrique.'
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
methode_TS4(tier) {
      if (tier < 2 || tier > 3) return null;
      const m = rnd(2, 15, [4, 9]), a = Math.floor(Math.sqrt(m)), e = pick(['0.1', '0.01', '0.001']);
      return ordre({
        code: true, sujet: `La fonction $f$ définie par $f(x) = x^2 - ${m}$ est croissante sur $[${a} ; ${a + 1}]$ et s'y annule une fois. On cherche un encadrement de cette solution par dichotomie, d'amplitude au plus $${e.replace('.', '{,}')}$. Les lignes du programme Python sont mélangées.`,
        etapes: [`a, b = ${a}, ${a + 1}`, `while b - a > ${e}:`, '    m = (a + b) / 2', `    if m * m - ${m} < 0: a = m`, '    else: b = m', 'print(a, b)'],
        indice: 'Le milieu doit être calculé avant d\'être comparé.',
        retenir: 'À chaque tour, on garde la moitié de l\'intervalle où la fonction change de signe : l\'amplitude est divisée par $2$.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS4"] = "b826ea";
