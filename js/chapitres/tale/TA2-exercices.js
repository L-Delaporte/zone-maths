// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA2(tier) {
    const xq = this._lyX('TA2', tier, [4, 2, 3, 2][tier - 1]); if (xq) return xq;
    return this._TA_lim(this._TA2(tier), '\\lim u_n');
  },
_TA2(tier) {
    const T = 'TA2';
    const PI = '$+\\infty$';
    const MI = '$-\\infty$';
    const inf = (s) => (s > 0 ? PI : MI);
    if (tier === 1) {
      const f = this.randInt(1, 4);
      if (f === 4) {
        const FI = 'Forme indéterminée : on ne peut pas conclure';
        const kind = this.randInt(1, 4);
        const A = this.randNonZero(-6, 6);
        const B = kind === 3 ? Math.sign(A) * this.randInt(1, 9) : this.randNonZero(-9, 9);
        const C = this.randInt(1, 5);
        const x = this.randChoice(['n', 'n^2', '\\sqrt{n}']);
        const small = `\\frac{${Math.abs(B)}}{${x}}`;
        const head = `${A} ${B < 0 ? '-' : '+'} ${small}`;
        const g = this.randChoice(['n', 'n^2', 'n^3', '\\sqrt{n}']);
        const title = "Limite par opérations sur les limites";
        const skill = 'Appliquer les règles de somme, de produit et de quotient';
        const h1 = 'Cherche séparément la limite de chaque terme ou de chaque facteur, puis applique la règle d\'opération qui convient (tableaux du cours, point 1).';
        if (kind === 1) {
          const s = this.randChoice([1, -1]);
          const expr = `${this.coefStr(s * C, g)} ${this.formatSign(A)} ${B < 0 ? '-' : '+'} ${small}`;
          const sg = s > 0 ? '+' : '-';
          return this.makeMcq(T, 1, title, skill,
            `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = ${expr}$.`,
            inf(s),
            [inf(-s), `$${A}$`, '$0$', FI],
            h1,
            `$${this.coefStr(s * C, g)} \\to ${sg}\\infty$ et $${small} \\to 0$.`,
            `$\\lim \\left(${this.coefStr(s * C, g)}\\right) = ${sg}\\infty$ et $\\lim ${small} = 0$ ; le terme $${A}$ est constant. Par somme d'une limite infinie et de limites finies, $\\lim u_n = ${sg}\\infty$.`
          );
        }
        if (kind === 2) {
          const s = this.randChoice([1, -1]);
          const D = this.randInt(-9, 9);
          const second = this.poly([[s * C, g], [D, '']]);
          const sg = s > 0 ? '+' : '-';
          const res = A * s > 0 ? '+' : '-';
          return this.makeMcq(T, 1, title, skill,
            `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\left(${head}\\right)\\left(${second}\\right)$.`,
            inf(A * s),
            [inf(-A * s), `$${A}$`, '$0$', FI],
            h1,
            `Le premier facteur tend vers $${A}$ (car $${small} \\to 0$) et le second vers $${sg}\\infty$.`,
            `$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${second}\\right) = ${sg}\\infty$. Par produit d'une limite finie non nulle (ici ${A > 0 ? 'positive' : 'négative'}) et d'une limite infinie, avec la règle des signes, $\\lim u_n = ${res}\\infty$.`
          );
        }
        if (kind === 3) {
          const K = this.randNonZero(-9, 9);
          const lim = this.frac(K * Math.sign(A), Math.abs(A));
          return this.makeMcq(T, 1, title, skill,
            `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\frac{${K}}{${head}}$.`,
            `$${lim}$`,
            [`$${K}$`, '$0$', `$${this.frac(A * Math.sign(K), Math.abs(K))}$`, PI, FI],
            h1,
            `Le numérateur est constant égal à $${K}$ ; le dénominateur tend vers $${A}$ car $${small} \\to 0$.`,
            `$\\lim \\left(${head}\\right) = ${A}$ par somme, et $${A} \\neq 0$. Par quotient de limites finies, $\\lim u_n = ${Math.abs(A) === 1 || lim === `\\frac{${K}}{${A}}` ? '' : A < 0 ? `${K} \\div (${A}) = ` : `\\frac{${K}}{${A}} = `}${lim}$.`
          );
        }
        const D = this.randInt(1, 9);
        const den = this.poly([[C, g], [D, '']]);
        return this.makeMcq(T, 1, title, skill,
          `Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\frac{${head}}{${den}}$.`,
          '$0$',
          [`$${A}$`, `$${this.frac(A, C)}$`, PI, MI, FI],
          h1,
          `Le numérateur tend vers $${A}$ et le dénominateur vers $+\\infty$.`,
          `$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${den}\\right) = +\\infty$. Par quotient d'une limite finie par une limite infinie, $\\lim u_n = 0$.`
        );
      }
      if (f === 1) {
        const a = this.randNonZero(-6, 6);
        const c = this.randInt(1, 6);
        const b = this.randInt(-7, 7);
        const d = this.randInt(1, 7);
        const lim = this.frac(a, c);
        return this.makeMcq(T, 1, "Limite d'un quotient de polynômes en $n$",
          'Lever une indétermination en factorisant par le terme de plus haut degré',
          `Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}}$.`,
          `$${lim}$`,
          [`$${this.frac(b, d)}$`, '$0$', inf(a), `$${this.frac(c, a)}$`, `$${a}$`],
          'Factorise numérateur et dénominateur par $n$.',
          `Pour $n \\ge 1$ : $u_n = \\frac{${a} ${this.formatSign(b)}/n}{${c} ${this.formatSign(d)}/n}$.`.replace(/ \+ 0\/n| - 0\/n/g, ''),
          `Pour $n \\ge 1$, $u_n = \\frac{n(${this.poly([[a, ''], [`\\frac{${Math.abs(b)}}{n}`, '']]).replace('+ \\frac', b < 0 ? '- \\frac' : '+ \\frac')})}{n(${this.poly([[c, ''], [`\\frac{${d}}{n}`, '']])})}$. Les termes en $\\frac{1}{n}$ tendent vers $0$, donc $\\lim u_n = ${lim}$.`.replace(/ [+-] \\frac\{0\}\{n\}/, '')
        );
      }
      if (f === 2) {
        const Q = this.randChoice([['0{,}5', 0.5], ['0{,}2', 0.2], ['0{,}9', 0.9], ['-0{,}5', -0.5], ['\\frac{1}{3}', 1 / 3], ['\\frac{2}{3}', 2 / 3], ['-\\frac{3}{4}', -0.75], ['2', 2], ['3', 3], ['1{,}5', 1.5]]);
        const k = this.randNonZero(-5, 5);
        const L = this.randInt(-6, 6);
        const head = (k === 1 ? '' : k === -1 ? '-' : `${k} \\times `) + `\\left(${Q[0]}\\right)^{n}`;
        const expr = L === 0 ? head : `${head} ${this.formatSign(L)}`;
        const conv = Math.abs(Q[1]) < 1;
        const ans = conv ? `$${L}$` : inf(k);
        return this.makeMcq(T, 1, "Limite d'une suite géométrique",
          'Utiliser la limite de $q^n$ selon la valeur de $q$',
          `Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${expr}$.`,
          ans,
          ['$0$', PI, MI, `$${L + k}$`, `$${k}$`, "La suite n'a pas de limite"].filter((x) => x !== ans),
          'Si $-1 < q < 1$, $q^n \\to 0$ ; si $q > 1$, $q^n \\to +\\infty$.',
          `Ici $q = ${Q[0]}$.`,
          conv ? `Comme $-1 < ${Q[0]} < 1$, $\\left(${Q[0]}\\right)^{n} \\to 0$, donc $\\lim u_n = ${L}$.`
            : `Comme $${Q[0]} > 1$, $\\left(${Q[0]}\\right)^{n} \\to +\\infty$ ; le coefficient $${k}$ étant ${k > 0 ? 'positif' : 'négatif'}, $\\lim u_n = ${k > 0 ? '+' : '-'}\\infty$.`
        );
      }
      const a = this.randNonZero(-5, 5);
      const b = this.randInt(-9, 9);
      const c = this.randInt(-9, 9);
      const deg = this.randChoice([2, 3]);
      const expr = this.poly([[a, `n^${deg}`], [b, 'n'], [c, '']]);
      return this.makeMcq(T, 1, "Limite d'une suite polynomiale",
        'Utiliser le terme de plus haut degré',
        `Déterminer la limite de la suite définie par $u_n = ${expr}$.`,
        inf(a),
        [inf(-a), '$0$', `$${c}$`, `$${a}$`],
        'Une suite polynomiale en $n$ a la limite de son terme de plus haut degré.',
        `Factorise par $n^${deg}$.`,
        `$u_n = n^${deg}\\left(${this.poly([[a, ''], [b ? (b < 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n^${deg - 1}}` : 0, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^${deg}}` : 0, '']])}\\right)$ et la parenthèse tend vers $${a}$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`.replace('n^1}', 'n}')
      );
    }
    if (tier === 2) {
      const f = this.randInt(1, 3);
      if (f === 1) {
        const L = this.randInt(-5, 5);
        const a = this.randInt(1, 6);
        const b = this.randInt(1, 6);
        const lo = this.poly([[L, ''], [`-\\frac{${a}}{n}`, '']]);
        const hi = this.poly([[L, ''], [`\\frac{${b}}{n^2}`, '']]);
        return this.makeMcq(T, 2, 'Théorème des gendarmes',
          "Déterminer une limite par encadrement",
          `Soit une suite $(u_n)$ telle que, pour tout $n \\ge 1$, $${lo} \\le u_n \\le ${hi}$. Quelle est la limite de $(u_n)$ ?`,
          `$${L}$`,
          [`$${L - a}$`, `$${L + b}$`, '$0$', PI, "On ne peut pas conclure"],
          'Cherche les limites des deux suites qui encadrent $u_n$.',
          `$\\frac{${a}}{n} \\to 0$ et $\\frac{${b}}{n^2} \\to 0$.`,
          `Les deux suites encadrantes tendent vers $${L}$. D'après le théorème des gendarmes, $(u_n)$ converge et $\\lim u_n = ${L}$.`
        );
      }
      if (f === 2) {
        const a = this.randNonZero(-6, 6);
        const b = this.randInt(1, 6);
        const osc = this.randChoice(['\\cos(n)', '\\sin(n)', '(-1)^n']);
        const lim = this.frac(a, b);
        return this.makeMcq(T, 2, 'Théorème des gendarmes',
          'Encadrer un terme oscillant borné',
          `Soit $(u_n)$ définie pour tout $n \\ge 1$ par $u_n = \\frac{${this.coefStr(a, 'n')} + ${osc}}{${this.coefStr(b, 'n')}}$. Quelle est sa limite ?`,
          `$${lim}$`,
          ['$0$', `$${this.frac(a + 1, b)}$`, `$${this.frac(b, a)}$`, PI, "La suite n'a pas de limite"],
          `Encadre $${osc}$ entre $-1$ et $1$.`,
          `Pour $n \\ge 1$ : $\\frac{${this.coefStr(a, 'n')} - 1}{${this.coefStr(b, 'n')}} \\le u_n \\le \\frac{${this.coefStr(a, 'n')} + 1}{${this.coefStr(b, 'n')}}$.`,
          `Les deux suites encadrantes valent $${lim} \\mp \\frac{1}{${this.coefStr(b, 'n')}}$ et tendent vers $${lim}$. Par le théorème des gendarmes, $\\lim u_n = ${lim}$.`
        );
      }
      const a = this.randInt(1, 6);
      const b = this.randInt(-9, 9);
      const up = Math.random() < 0.5;
      const rhs = up ? this.poly([[a, this.randChoice(['n', 'n^2', '\\sqrt{n}'])], [b, '']]) : this.poly([[-a, this.randChoice(['n', 'n^2', '\\sqrt{n}'])], [b, '']]);
      return this.makeMcq(T, 2, 'Théorème de comparaison',
        'Déduire une limite infinie par comparaison',
        `Soit une suite $(u_n)$ telle que, pour tout $n \\in \\mathbb{N}$, $u_n ${up ? '\\ge' : '\\le'} ${rhs}$. Que peut-on dire de la limite de $(u_n)$ ?`,
        up ? PI : MI,
        [up ? MI : PI, '$0$', `$${b}$`, 'On ne peut pas conclure'],
        `Quelle est la limite de $${rhs}$ ?`,
        up ? 'Une suite minorée par une suite qui tend vers $+\\infty$ tend vers $+\\infty$.' : 'Une suite majorée par une suite qui tend vers $-\\infty$ tend vers $-\\infty$.',
        `$\\lim (${rhs}) = ${up ? '+' : '-'}\\infty$ ; par comparaison, $\\lim u_n = ${up ? '+' : '-'}\\infty$.`
      );
    }
    if (tier === 3) {
      const f = this.randInt(1, 3);
      if (f === 1) {
        const p = this.randInt(1, 3);
        const a = this.randNonZero(-9, 9);
        const lim = this.frac(a, 2 * p);
        return this.makeMcq(T, 3, 'Forme indéterminée et quantité conjuguée',
          'Lever une indétermination « $\\infty - \\infty$ » avec la quantité conjuguée',
          `Déterminer la limite de $u_n = \\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} - ${this.coefStr(p, 'n')}$ (définie pour $n$ assez grand).`,
          `$${lim}$`,
          ['$0$', PI, `$${this.frac(a, p)}$`, `$${a}$`, `$${this.frac(a, 4 * p)}$`],
          'Multiplie et divise par la quantité conjuguée.',
          `$u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}}$.`,
          `Avec la quantité conjuguée, $u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}} = \\frac{${a}}{\\sqrt{${this.poly([[p * p, ''], [`\\frac{${Math.abs(a)}}{n}`, '']]).replace('+ \\frac', a < 0 ? '- \\frac' : '+ \\frac')}} + ${p}}$, qui tend vers $${lim}$.`.replace('\\frac{-', '-\\frac{')
        );
      }
      if (f === 2) {
        const a = this.randInt(3, 7);
        const b = this.randInt(2, a - 1);
        const p = this.randInt(1, 5);
        const q = this.randInt(1, 5);
        const c = this.randInt(1, 9);
        const t = (k, base) => (k === 1 ? `${base}^{n}` : `${k} \\times ${base}^{n}`);
        const lim = this.frac(p, q);
        return this.makeMcq(T, 3, 'Quotient de suites géométriques',
          'Factoriser par la puissance dominante',
          `Déterminer la limite de $u_n = \\frac{${t(p, a)} + ${b}^{n}}{${t(q, a)} + ${c}}$.`,
          `$${lim}$`,
          ['$0$', PI, `$${this.frac(p + 1, q)}$`, `$${this.frac(q, p)}$`, '$1$'],
          `Factorise numérateur et dénominateur par $${a}^{n}$.`,
          `$\\left(${this.frac(b, a)}\\right)^{n} \\to 0$ et $\\frac{${c}}{${a}^{n}} \\to 0$.`,
          `$u_n = \\frac{${p} + \\left(${this.frac(b, a)}\\right)^{n}}{${q} + \\frac{${c}}{${a}^{n}}}$ et comme $0 < ${this.frac(b, a)} < 1$, $\\lim u_n = ${lim}$.`
        );
      }
      const a = this.randNonZero(-5, 5);
      const b = this.randInt(1, 9) * (a > 0 ? 1 : -1);
      const c = this.randInt(-9, 9);
      return this.makeMcq(T, 3, 'Forme indéterminée « $\\infty - \\infty$ »',
        'Lever une indétermination en factorisant par le terme dominant',
        `Déterminer la limite de $u_n = ${this.poly([[a, 'n^3'], [-b, 'n^2'], [c, 'n']])}$.`,
        inf(a),
        [inf(-a), '$0$', `$${a - b}$`, 'Forme indéterminée : la suite n\'a pas de limite'],
        'Les termes ont des limites de signes contraires : factorise par $n^3$.',
        `$u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$.`,
        `Pour $n \\geq 1$, on factorise : $u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$. La parenthèse tend vers $${a}$ et $n^3 \\to +\\infty$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`
      );
    }
    if (Math.random() < 0.6) {
      const [p, s] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]);
      const t = this.randNonZero(-3, 3);
      const L = s * t;
      const r = t * (s - p);
      let u0 = this.randInt(-5, 5);
      if (u0 === L) u0 = L + 1;
      const q = `\\frac{${p}}{${s}}`;
      return this.makeMcq(T, 4, 'Suite arithmético-géométrique',
        'Utiliser une suite auxiliaire géométrique pour obtenir une limite',
        `Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.poly([[q, 'u_n'], [r, '']])}$. On pose $v_n = u_n ${this.formatSign(-L)}$. Sachant que $(v_n)$ est géométrique, quelle est la limite de $(u_n)$ ?`,
        `$${L}$`,
        [`$${r}$`, '$0$', `$${this.frac(r * s, s + p)}$`, `$${u0}$`, PI],
        'Le point fixe $\\ell$ vérifie $\\ell = ' + this.poly([[q, '\\ell'], [r, '']]) + '$.',
        `$(v_n)$ est géométrique de raison $${q}$, avec $-1 < ${q} < 1$.`,
        `$v_{n+1} = u_{n+1} ${this.formatSign(-L)} = ${q}(u_n ${this.formatSign(-L)}) = ${q}v_n$. Comme $0 < ${q} < 1$, $v_n \\to 0$ donc $u_n = v_n ${this.formatSign(L)} \\to ${L}$.`
      );
    }
    const a = this.randInt(1, 5);
    const L = this.randInt(a + 1, a + 5);
    const b = L * L - a * L;
    const other = a - L;
    return this.makeMcq(T, 4, 'Limite d\'une suite récurrente $u_{n+1} = f(u_n)$',
      'Utiliser la continuité de $f$ pour déterminer la limite (point fixe)',
      `Soit $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{${this.poly([[a, 'u_n'], [b, '']])}}$. On admet que $(u_n)$ est croissante et majorée, donc convergente vers un réel $\\ell \\ge 0$. Que vaut $\\ell$ ?`,
      `$${L}$`,
      [`$${other}$`, `$${b}$`, `$\\sqrt{${b}}$`, `$${L + 1}$`],
      `Par continuité, $\\ell = \\sqrt{${this.poly([[a, '\\ell'], [b, '']])}}$.`,
      `Élève au carré : $\\ell^2 - ${this.coefStr(a, '\\ell')} - ${b} = 0$, puis garde la solution positive.`,
      `$\\ell^2 = ${this.poly([[a, '\\ell'], [b, '']])}$ donne $(\\ell - ${L})(\\ell ${this.formatSign(-other)}) = 0$, soit $\\ell = ${L}$ ou $\\ell = ${other}$. Comme $\\ell \\ge 0$, $\\ell = ${L}$.`
    );
  },
_xTA2cmp(tier) {
    const a = this.randInt(2, 9); const b = this.randInt(-9, 9); const A = this.randChoice([100, 150, 200, 250, 300, 500, 1000]);
    const N = Math.max(0, Math.ceil((A - b) / a));
    const m = this.poly([[a, 'n'], [b, '']]);
    return this.makeExact('TA2', tier, 'Théorème de comparaison : rang d\'un seuil',
      'Utiliser une minoration pour dépasser un seuil et conclure par comparaison',
      `Une suite $(u_n)$ vérifie, pour tout entier naturel $n$, $u_n \\ge ${m}$. Quel est le plus petit entier $N$ tel que $${m} \\ge ${A}$ pour tout entier $n \\ge N$ (ce qui garantit $u_n \\ge ${A}$) ?`,
      String(N),
      'Résous l\'inéquation $an + b \\ge A$ d\'inconnue $n$, puis prends le plus petit entier qui convient.',
      `Elle équivaut à $${a}n \\ge ${A - b}$.`,
      `$${m} \\ge ${A} \\iff ${a}n \\ge ${A - b} \\iff n \\ge ${this.frac(A - b, a)}$, et $n \\mapsto ${m}$ est croissante : le plus petit entier qui convient est $N = ${N}$. Par comparaison, comme $\\lim (${m}) = +\\infty$, on a aussi $\\lim u_n = +\\infty$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA2geo(tier) {
    const [p, r] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [-2, 3], [1, 5], [2, 5]]);
    const a = this.randInt(2, 9);
    const q = this.frac(p, r); const qP = p < 0 ? `\\left(${q}\\right)` : q;
    return this.makeExact('TA2', tier, 'Limite d\'une somme géométrique',
      'Calculer la limite de la somme des termes d\'une suite géométrique',
      `Pour tout entier naturel $n$, on pose $S_n = \\sum_{k=0}^{n} ${a}\\left(${q}\\right)^k$. Déterminer $\\lim\\limits_{n \\to +\\infty} S_n$.`,
      this._Tq(a * r, r - p),
      '$S_n$ est la somme des $n + 1$ premiers termes d\'une suite géométrique : $S_n = a\\,\\frac{1 - q^{n+1}}{1 - q}$. Utilise ensuite la limite de $q^{n+1}$.',
      `Ici $-1 < ${q} < 1$, donc $\\left(${q}\\right)^{n+1}$ tend vers $0$.`,
      `$S_n = ${a} \\times \\frac{1 - ${qP}^{n+1}}{1 - ${qP}}$. Comme $-1 < ${q} < 1$, $${qP}^{n+1} \\to 0$, donc $\\lim S_n = \\frac{${a}}{1 - ${qP}} = \\frac{${a}}{${this.frac(r - p, r)}} = ${this.frac(a * r, r - p)}$.`,
      { instruction: this._XQ });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA2: { 2: ['_xTA2cmp'], 4: ['_xTA2geo'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA2() {
      const c = rnd(2, 5), a = rnd(1, 9, [c]), b = rnd(1, 9), d = rnd(1, 9);
      return {
        type: 'relations', sujet: 'forme indéterminée', intro: `${nom()} cherche la limite $\\ell$ de la suite $u_n = ${fr(`${a === 1 ? '' : a}n^2 + ${b}`, `${c}n^2 + ${d}n`)}$.`, fausse: 3, v: { '\\ell': a / c },
        lignes: [{ t: `Le numérateur tend vers $+\\infty$.`, c: `${a} > 0` }, { t: 'Le dénominateur tend vers $+\\infty$.', c: `${c} > 0` }, { t: 'Le quotient de deux infinis vaut $1$, donc $\\ell = 1$.', c: '\\ell = 1' }],
        pourquoi: '« $\\frac{\\infty}{\\infty}$ » est une forme **indéterminée** : on ne peut rien en conclure directement.',
        correction: `On factorise par $n^2$ : $u_n = ${fr(`${a} + \\frac{${b}}{n^2}`, `${c} + \\frac{${d}}{n}`)}$, donc $\\ell = ${ff(a, c)}$.`,
        demande: `Combien vaut $\\ell$ ?${FRACTION}`, reponse: qa(a, c), cible: '\\ell',
        indice: 'Calcule $u_{100}$ à la calculatrice.', indice2: 'Mets le terme de plus haut degré en facteur en haut et en bas.'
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
methode_TA2(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'On veut démontrer qu\'une suite $(u_n)$ croissante et non majorée tend vers $+\\infty$. Les étapes sont mélangées.',
        etapes: ['Soit $A$ un réel quelconque.', 'La suite n\'est pas majorée, donc $A$ n\'est pas un majorant : il existe un rang $N$ tel que $u_N > A$.', 'La suite est croissante, donc pour tout $n \\geqslant N$, on a $u_n \\geqslant u_N$.', 'On enchaîne les deux inégalités : pour tout $n \\geqslant N$, $u_n > A$.', 'Tout intervalle $]A ; +\\infty[$ contient donc tous les termes à partir d\'un certain rang : la suite tend vers $+\\infty$.'],
        indice: 'Pour démontrer une limite infinie, on commence par fixer un réel $A$ quelconque.',
        retenir: '« Non majorée » donne un seul terme au-dessus de $A$ ; c\'est la croissance qui y maintient tous les suivants.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA2"] = "d78987";
