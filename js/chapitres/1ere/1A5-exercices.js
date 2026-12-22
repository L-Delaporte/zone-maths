// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_x1A5rang(tier) {
    const a = this.randInt(2, 7) * this.randChoice([-1, 1]); const b = this.randInt(-20, 20); const n = this.randInt(5, 40);
    const v = a * n + b;
    const un = this.polyX([a, b], 'n');
    return this.makeExact('1A5', tier, 'Rang d\'un terme d\'une suite explicite',
      'Exploiter la définition explicite d\'une suite',
      `La suite $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = ${un}$. Pour quel entier $n$ a-t-on $u_n = ${v}$ ?`,
      String(n),
      'Résous l\'équation $u_n = ' + v + '$ d\'inconnue $n$, puis vérifie que la solution est un entier naturel.',
      `$${un} = ${v}$ équivaut à $${a}n = ${v - b}$.`,
      `$${un} = ${v} \\iff ${a}n = ${b === 0 ? v : `${v} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${v - b}`} \\iff n = \\frac{${a < 0 ? b - v : v - b}}{${Math.abs(a)}} = ${n}$. C'est bien un entier naturel : $u_{${n}} = ${v}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1A5som(tier) {
    const a = this.randNonZero(-2, 2); const b = this.randInt(-5, 5); const c = this.randInt(-6, 6);
    const p = this.randInt(3, 4);
    const u = (n) => a * n * n + b * n + c;
    const vals = Array.from({ length: p + 1 }, (_, n) => u(n));
    const S = vals.reduce((s, x) => s + x, 0);
    const un = this.polyX([a, b, c], 'n') || '0';
    return this.makeExact('1A5', tier, 'Somme des premiers termes d\'une suite',
      'Calculer des termes d\'une suite définie explicitement',
      `La suite $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = ${un}$. Calculer $u_0 + u_1 + \\dots + u_{${p}}$.`,
      String(S),
      'Calcule chaque terme en remplaçant $n$ par $0$, $1$, $2$… puis additionne-les.',
      `$u_0 = ${vals[0]}$ et $u_1 = ${vals[1]}$.`,
      `${vals.map((x, n) => `$u_{${n}} = ${x}$`).join(', ')}. Donc $u_0 + \\dots + u_{${p}} = ${vals.filter((x) => x !== 0).map((x, i) => (i === 0 ? String(x) : this.paren(x))).join(' + ') || '0'} = ${S}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1A5prec(tier) {
    const a = this.randChoice([2, 3, -2, 4, -3]); const b = this.randNonZero(-6, 6); const u0 = this.randInt(-5, 5);
    const u1 = a * u0 + b; const u2 = a * u1 + b;
    const rec = this.poly([[a, 'u_n'], [b, '']]);
    return this.makeExact('1A5', tier, 'Retrouver un terme précédent',
      'Exploiter une relation de récurrence',
      `La suite $(u_n)$ vérifie $u_{n+1} = ${rec}$ pour tout entier naturel $n$, et $u_2 = ${u2}$. Calculer $u_0$.`,
      String(u0),
      'Utilise la relation avec $n = 1$ pour obtenir une équation d\'inconnue $u_1$, puis avec $n = 0$ pour trouver $u_0$.',
      `$u_2 = ${this.poly([[a, 'u_1'], [b, '']])}$, donc $u_1 = ${a < 0 ? `\\frac{${b} - ${this.paren(u2)}}{${-a}}` : `\\frac{${u2} ${b > 0 ? '-' : '+'} ${Math.abs(b)}}{${a}}`} = ${u1}$.`,
      `Avec $n = 1$ : $${u2} = ${this.poly([[a, 'u_1'], [b, '']])}$, donc $u_1 = \\frac{${a < 0 ? b - u2 : u2 - b}}{${Math.abs(a)}} = ${u1}$. Avec $n = 0$ : $${u1} = ${this.poly([[a, 'u_0'], [b, '']])}$, donc $u_0 = \\frac{${a < 0 ? b - u1 : u1 - b}}{${Math.abs(a)}} = ${u0}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1A5min(tier) {
    const b = this.randInt(5, 16); const c = this.randInt(-10, 30);
    const n0 = Math.floor(b / 2);
    const m = n0 * n0 - b * n0 + c;
    const un = this.polyX([1, -b, c], 'n');
    const two = b % 2 === 1;
    return this.makeExact('1A5', tier, 'Plus petit terme d\'une suite',
      'Étudier le sens de variation d\'une suite à l\'aide de $u_{n+1} - u_n$',
      `La suite $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = ${un}$. Déterminer la plus petite valeur prise par les termes de la suite.`,
      String(m),
      'Étudie le signe de $u_{n+1} - u_n$ pour savoir quand la suite décroît, puis quand elle croît.',
      `$u_{n+1} - u_n = (n + 1)^2 - ${b}(n + 1) - n^2 + ${b}n = 2n + 1 - ${b} = 2n - ${b - 1}$.`,
      `$u_{n+1} - u_n = 2n - ${b - 1}$. ${two ? `Cette différence est strictement négative pour $n < ${n0}$, nulle pour $n = ${n0}$ et strictement positive pour $n > ${n0}$ : la suite décroît jusqu'au rang $${n0}$, puis $u_{${n0 + 1}} = u_{${n0}}$, puis elle croît.` : `Cette différence est strictement négative pour $n \\le ${n0 - 1}$ et strictement positive pour $n \\ge ${n0}$ : la suite décroît jusqu'au rang $${n0}$, puis elle croît.`} Le plus petit terme est $u_{${n0}} = ${n0}^2 - ${b} \\times ${n0}${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`} = ${m}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1A5var() {
    const k = this.randInt(4, 15);
    const c = this.randInt(-5, 5);
    const n0 = Math.ceil((k - 1) / 2);
    return this.makeExact('1A5', 3, 'Rang à partir duquel une suite croît',
      'Étudier le sens de variation d\'une suite par le signe de $u_{n+1} - u_n$',
      `Soit $u_n = ${this.polyX([1, -k, c], 'n')}$ pour tout $n \\in \\mathbb{N}$. À partir de quel rang $n_0$ a-t-on $u_{n+1} \\ge u_n$ pour tout $n \\ge n_0$ ? Donner le plus petit $n_0$.`,
      String(n0),
      'Calcule $u_{n+1} - u_n$ en fonction de $n$.',
      '$(n + 1)^2 - n^2 = 2n + 1$.',
      `$u_{n+1} - u_n = 2n + 1 - ${k} = ${this.polyX([2, 1 - k], 'n')}$, positif ou nul si et seulement si $n \\ge ${this.frac(k - 1, 2)}$. Le plus petit entier qui convient est $n_0 = ${n0}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1A5lim(tier = 2) {
    const k = this.randInt(-9, 9);
    const c = this.randInt(1, 9);
    const p = this.randInt(1, 3);
    const sg = this.randChoice([1, -1]);
    const den = p === 1 ? 'n + 1' : `n^${p} + 1`;
    const fr = `\\dfrac{${c}}{${den}}`;
    const uTex = k === 0 ? `${sg > 0 ? '' : '-'}${fr}` : `${k} ${sg > 0 ? '+' : '-'} ${fr}`;
    if (tier !== 4) {
      return this.makeExact('1A5', tier, 'Conjecturer une limite',
        'Conjecturer la limite éventuelle d\'une suite',
        `Soit $u_n = ${uTex}$ pour tout $n \\in \\mathbb{N}$. En calculant des termes de rang élevé, conjecturer la limite de $(u_n)$.`,
        String(k),
        'Repère la partie de $u_n$ qui dépend de $n$ et cherche ce qu\'elle devient quand $n$ devient très grand.',
        `Ici, que devient $${fr}$ quand $n$ devient très grand ? Calcule par exemple $u_{100}$ et $u_{1000}$.`,
        `Quand $n$ devient grand, le dénominateur devient très grand, donc $${fr}$ se rapproche de $0$ : par exemple $u_{1000} \\approx ${this.dec(k + sg * c / (1000 ** p + 1), 6)}$. On conjecture que $(u_n)$ tend vers $${k}$.`,
        { instruction: 'Saisir la valeur de la limite.' });
    }
    const m = this.randChoice([2, 3]);
    const N = c * 10 ** m;
    let n0 = 0;
    while (n0 ** p < N) n0++;
    const T = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    const pw = (v) => (p === 1 ? `${v}` : `${v}^${p}`);
    const enc = p === 1 ? '' : ` Or $${pw(n0 - 1)} = ${T((n0 - 1) ** p)} < ${T(N)}$ et $${pw(n0)} = ${T(n0 ** p)} \\ge ${T(N)}$.`;
    return this.makeExact('1A5', 4, 'Défi : limite conjecturée et seuil',
      'Conjecturer une limite puis déterminer un rang à partir duquel les termes en sont proches',
      `Soit $u_n = ${uTex}$ pour tout $n \\in \\mathbb{N}$.\n1. Conjecturer la limite $\\ell$ de la suite $(u_n)$.\n2. Déterminer le plus petit entier $n_0$ tel que, pour tout $n \\ge n_0$, $|u_n - \\ell| < 10^{-${m}}$.`,
      `(${k};${n0})`,
      'Conjecture d\'abord la limite en regardant ce que devient la fraction quand $n$ devient très grand. Écris ensuite l\'écart $|u_n - \\ell|$ et résous l\'inégalité « écart $< 10^{-' + m + '}$ » dans les entiers.',
      `Ici, $|u_n - \\ell| = ${fr}$ : l'inégalité à résoudre est $${fr} < 10^{-${m}}$, c'est-à-dire $${den} > ${T(N)}$.`,
      `1. Quand $n$ devient grand, $${fr}$ se rapproche de $0$ : on conjecture $\\ell = ${k}$.\n2. Pour tout $n$, $|u_n - ${this.paren(k)}| = ${fr}$, et $${fr} < 10^{-${m}} \\iff ${den} > ${c} \\times 10^{${m}} = ${T(N)} \\iff ${pw('n')} \\ge ${T(N)}$ ($n$ entier).${enc} Comme la fraction diminue quand $n$ augmente, l'inégalité reste vraie pour tout $n \\ge ${T(n0)}$ : $n_0 = ${T(n0)}$.`,
      { instruction: 'Saisir (ℓ ; n0), par exemple (2;150).' });
  },
gen_1A5(tier) {
    const xq = this._lyX('1A5', tier, [3, 2, 3, 2][tier - 1]);
    if (xq) return xq;
    const pr = (c, f) => (c === 1 ? String(f) : c === -1 ? `-${f}` : `${c} \\times ${f}`);
    const tr = (c, f) => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? f : `${Math.abs(c)} \\times ${f}`}`);
    if (tier === 1) {
      const fam = this.randInt(0, 2);
      const k = this.randInt(2, 6);
      if (fam === 0) {
        const a = this.randNonZero(-3, 3);
        const b = this.randInt(-6, 6);
        const c = this.randInt(-9, 9);
        const v = a * k * k + b * k + c;
        return this.makeMcq('1A5', 1, 'Calcul d\'un terme d\'une suite explicite',
          "Remplacer $n$ par sa valeur dans $u_n = f(n)$",
          `Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${this.polyX([a, b, c], 'n')}$. Calculer $u_{${k}}$.`,
          `$u_{${k}} = ${v}$`,
          [`$u_{${k}} = ${a * (k - 1) ** 2 + b * (k - 1) + c}$`, `$u_{${k}} = ${a * (k + 1) ** 2 + b * (k + 1) + c}$`, `$u_{${k}} = ${2 * a * k + b * k + c}$`, `$u_{${k}} = ${v + 1}$`],
          "Remplace $n$ par l'indice demandé.",
          `Calcule $${pr(a, `${k}^2`)}${tr(b, k)}${this._1re_sg(c)}$ en respectant les priorités.`,
          `$u_{${k}} = ${pr(a, k * k)}${tr(b, k)}${this._1re_sg(c)} = ${v}$.`
        );
      }
      if (fam === 1) {
        const a = this.randNonZero(-4, 5);
        const b = this.randInt(-6, 6);
        const c = this.randInt(1, 4);
        const vs = this.frac(a * k + b, k + c);
        return this.makeMcq('1A5', 1, 'Calcul d\'un terme d\'une suite explicite',
          "Remplacer $n$ par sa valeur dans $u_n = f(n)$",
          `Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\frac{${this.polyX([a, b], 'n')}}{n + ${c}}$. Calculer $u_{${k}}$.`,
          `$u_{${k}} = ${vs}$`,
          [`$u_{${k}} = ${this.frac(a * (k + 1) + b, k + 1 + c)}$`, `$u_{${k}} = ${this.frac(a * k + b, k)}$`, `$u_{${k}} = ${this.frac(a * k - b, k + c)}$`, `$u_{${k}} = ${this.frac(a * (k - 1) + b, k - 1 + c)}$`],
          "Remplace $n$ par l'indice demandé et simplifie la fraction.",
          `$u_{${k}} = \\frac{${pr(a, k)}${this._1re_sg(b)}}{${k} + ${c}}$.`,
          (() => {
            const num = a * k + b, den = k + c;
            const raw = num === 0 ? '0' : `${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}`;
            return `$u_{${k}} = \\frac{${pr(a, k)}${this._1re_sg(b)}}{${k} + ${c}} = ${raw}${raw === vs ? '' : ` = ${vs}`}$.`;
          })()
        );
      }
      const c = this.randNonZero(-3, 5);
      const q = this.randChoice([2, 3]);
      const b = this.randInt(-5, 5);
      const v = c * q ** k + b;
      return this.makeMcq('1A5', 1, 'Calcul d\'un terme d\'une suite explicite',
        "Remplacer $n$ par sa valeur dans $u_n = f(n)$",
        `Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${c === 1 ? '' : c === -1 ? '-' : c + ' \\times '}${q}^n${this._1re_sg(b)}$. Calculer $u_{${k}}$.`,
        `$u_{${k}} = ${v}$`,
        [`$u_{${k}} = ${c * q * k + b}$`, `$u_{${k}} = ${(c * q) ** k + b}$`, `$u_{${k}} = ${c * q ** (k - 1) + b}$`, `$u_{${k}} = ${c * q ** (k + 1) + b}$`],
        "Remplace $n$ par l'indice demandé ; la puissance est prioritaire sur la multiplication.",
        c === 1 && b === 0 ? `$${q}^${k}$ est le produit de $${k}$ facteurs égaux à $${q}$.` : `$${q}^${k} = ${q ** k}$.`,
        `$u_{${k}} = ${[`${pr(c, `${q}^${k}`)}${this._1re_sg(b)}`, `${pr(c, q ** k)}${this._1re_sg(b)}`, String(v)].filter((s, i, arr) => i === 0 || s !== arr[i - 1]).join(' = ')}$.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 1);
      if (fam === 0) {
        const a = this.randChoice([2, 3, -1, -2, 2]);
        const b = this.randNonZero(-5, 5);
        const u0 = this.randInt(-4, 5);
        const N = this.randInt(2, 3);
        const t = [u0];
        for (let i = 0; i < N; i++) t.push(a * t[i] + b);
        const rec = this.poly([[a, 'u_n'], [b, '']]);
        return this.makeMcq('1A5', 2, 'Suite définie par récurrence',
          "Calculer les termes de proche en proche",
          `Soit la suite définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${rec}$. Calculer $u_${N}$.`,
          `$u_${N} = ${t[N]}$`,
          [`$u_${N} = ${t[N - 1]}$`, `$u_${N} = ${a * N * u0 + b}$`, `$u_${N} = ${a * t[N - 1] - b}$`, `$u_${N} = ${t[N] + a}$`, `$u_${N} = ${a ** N * u0 + b}$`],
          "Calcule d'abord $u_1$, puis utilise-le pour obtenir le terme suivant.",
          `Commence par $u_1 = ${a === -1 ? (u0 === 0 ? '0' : `-${this.paren(u0)}`) : `${a} \\times ${this.paren(u0)}`} ${this.formatSign(b)}$.`,
          t.slice(1).map((v, i) => `$u_${i + 1} = ${a === -1 ? (t[i] === 0 ? '0' : `-${this.paren(t[i])}`) : `${a} \\times ${this.paren(t[i])}`} ${this.formatSign(b)} = ${v}$`).join(', ') + '.'
        );
      }
      const u0 = this.randInt(-3, 5);
      const c = this.randInt(-3, 3);
      const N = this.randInt(3, 4);
      const t = [u0];
      for (let i = 0; i < N; i++) t.push(t[i] + 2 * i + c);
      const rec = this.poly([[1, 'u_n'], [2, 'n'], [c, '']]);
      return this.makeMcq('1A5', 2, 'Suite récurrente dépendant de $n$',
        "Calculer les termes de proche en proche",
        `Soit la suite définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${rec}$. Calculer $u_${N}$.`,
        `$u_${N} = ${t[N]}$`,
        [`$u_${N} = ${t[N - 1]}$`, `$u_${N} = ${t[N] + 2}$`, `$u_${N} = ${u0 + N * c}$`, `$u_${N} = ${t[N] - 2 * N}$`],
        "Attention : à chaque étape, $n$ prend la valeur de l'indice du terme précédent.",
        `$u_1 = u_0 + 2 \\times 0 ${this.formatSign(c)} = ${t[1]}$.`.replace(' + 0 =', ' ='),
        t.slice(1).map((v, i) => `$u_${i + 1} = ${t[i]} + 2 \\times ${i} ${this.formatSign(c)} = ${v}$`.replace(' + 0 =', ' =')).join(', ') + '.'
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const a = this.randNonZero(-3, 3);
        const b = this.randInt(-6, 6);
        const c = this.randInt(-5, 5);
        const ans = this.polyX([2 * a, a + b], 'n');
        return this._xa([this.polyPlain([2 * a, a + b], 'n'), 'Écrire $u_{n+1} - u_n$ sous forme développée et réduite.', null, 'developpement'], '1A5', 3, 'Différence de deux termes consécutifs',
          "Calculer $u_{n+1} - u_n$",
          `Soit $u_n = ${this.polyX([a, b, c], 'n')}$ pour tout $n \\in \\mathbb{N}$. Exprimer $u_{n+1} - u_n$ en fonction de $n$.`,
          `$u_{n+1} - u_n = ${ans}$`,
          [`$u_{n+1} - u_n = ${this.polyX([2 * a, b], 'n')}$`, `$u_{n+1} - u_n = ${this.polyX([a, a + b], 'n')}$`, `$u_{n+1} - u_n = ${this.polyX([2 * a, a + b + c], 'n')}$`, `$u_{n+1} - u_n = ${this.polyX([2 * a, b - a], 'n')}$`],
          "Écris $u_{n+1}$ en remplaçant $n$ par $n + 1$, puis développe.",
          "$(n + 1)^2 = n^2 + 2n + 1$.",
          `$u_{n+1} = ${a === 1 ? '' : a === -1 ? '-' : a}(n + 1)^2${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(n + 1)`}${c === 0 ? '' : ` ${this.formatSign(c)}`}$ ; après développement et soustraction, $u_{n+1} - u_n = ${a === 1 ? '' : a === -1 ? '-' : a}(2n + 1)${b === 0 ? '' : ` ${this.formatSign(b)}`} = ${ans}$.`
        );
      }
      if (fam === 1) {
        const sgn = this.randChoice([1, -1]);
        const k = this.randInt(1, 5);
        const c = this.randInt(1, 6);
        const add = sgn > 0 ? `${this.coefStr(k, 'n^2')} + ${c}` : `\\frac{${c}}{n + ${k}}`;
        const rec = sgn > 0 ? `u_n + ${add}` : `u_n - ${add}`;
        const ans = sgn > 0 ? 'Strictement croissante' : 'Strictement décroissante';
        const u0 = this.randInt(-5, 5);
        return this._Tx(this.makeMcq('1A5', 3, 'Sens de variation d\'une suite récurrente',
          "Étudier le signe de $u_{n+1} - u_n$",
          `Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${rec}$ pour tout $n \\in \\mathbb{N}$. Quel est le sens de variation de $(u_n)$ ?`,
          ans,
          [sgn > 0 ? 'Strictement décroissante' : 'Strictement croissante', 'Constante', 'Ni croissante ni décroissante', 'Cela dépend de la valeur de $u_0$'],
          "Calcule $u_{n+1} - u_n$ et étudie son signe.",
          `$u_{n+1} - u_n = ${sgn > 0 ? add : '-' + add}$.`,
          `Pour tout $n \\in \\mathbb{N}$, $u_{n+1} - u_n = ${sgn > 0 ? add : '-' + add}$, qui est strictement ${sgn > 0 ? 'positif' : 'négatif'}. La suite est donc ${ans.toLowerCase()}, quelle que soit la valeur de $u_0$.`
        ), ans.toLowerCase(), 'Saisir le sens de variation en toutes lettres, par exemple « strictement décroissante ».', [sgn > 0 ? 'croissante' : 'décroissante']);
      }
      const c = this.randInt(1, 9);
      const q = this.randChoice([2, 3, 5, 0.5, 0.8, 0.9, 1.5, 0.25]);
      const ans = q > 1 ? 'Strictement croissante' : 'Strictement décroissante';
      return this._Tx(this.makeMcq('1A5', 3, 'Sens de variation par le quotient',
        "Comparer $\\frac{u_{n+1}}{u_n}$ à 1 pour une suite à termes strictement positifs",
        `Soit $u_n = ${c} \\times ${this.dec(q)}^n$ pour tout $n \\in \\mathbb{N}$. Quel est le sens de variation de $(u_n)$ ?`,
        ans,
        [q > 1 ? 'Strictement décroissante' : 'Strictement croissante', 'Constante', 'Ni croissante ni décroissante'],
        "Les termes sont strictement positifs : compare $\\frac{u_{n+1}}{u_n}$ à 1.",
        `$\\frac{u_{n+1}}{u_n} = ${this.dec(q)}$.`,
        `Pour tout $n$, $u_n > 0$ et $\\frac{u_{n+1}}{u_n} = ${this.dec(q)} ${q > 1 ? '>' : '<'} 1$, donc $u_{n+1} ${q > 1 ? '>' : '<'} u_n$ : la suite est ${ans.toLowerCase()}.`
      ), ans.toLowerCase(), 'Saisir le sens de variation en toutes lettres, par exemple « strictement décroissante ».', [q > 1 ? 'croissante' : 'décroissante']);
    }
    const fam = this.randInt(0, 1);
    if (fam === 0) {
      const u0 = this.randInt(1, 9);
      const q = this.randChoice([2, 3]);
      const S = this.randInt(50, 5000);
      let n = 0;
      while (u0 * q ** n <= S) n++;
      return this.makeMcq('1A5', 4, 'Recherche d\'un seuil',
        "Déterminer le plus petit rang $n$ tel que $u_n > S$",
        `Soit $u_n = ${u0} \\times ${q}^n$ pour tout $n \\in \\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n > ${S}$ ?`,
        `$n = ${n}$`,
        [`$n = ${n - 1}$`, `$n = ${n + 1}$`, `$n = ${n + 2}$`, `$n = ${Math.max(0, n - 2)}$`],
        "Calcule les termes successifs (ou utilise un algorithme de seuil).",
        `$u_{${n - 1}} = ${u0 * q ** (n - 1)}$.`,
        `$u_{${n - 1}} = ${u0 * q ** (n - 1)} \\le ${S}$ et $u_{${n}} = ${u0 * q ** n} > ${S}$. La suite étant croissante, le plus petit rang est $n = ${n}$.`
      );
    }
    if (fam === 1) {
      const u0 = this.randInt(100, 300);
      const r = this.randInt(3, 9);
      const S = this.randInt(0, u0 - 10);
      let n = 0;
      while (u0 - r * n >= S) n++;
      return this.makeMcq('1A5', 4, 'Recherche d\'un seuil',
        "Déterminer le plus petit rang $n$ tel que $u_n < S$",
        `Soit $u_n = ${u0} - ${r}n$ pour tout $n \\in \\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n < ${S}$ ?`,
        `$n = ${n}$`,
        [`$n = ${n - 1}$`, `$n = ${n + 1}$`, `$n = ${n + 2}$`, `$n = ${Math.floor((u0 - S) / r) - 1 === n ? n - 2 : Math.floor((u0 - S) / r) - 1}$`],
        "Résous l'inéquation $u_n < S$ dans $\\mathbb{N}$.",
        `$${u0} - ${r}n < ${S} \\iff n > ${this.frac(u0 - S, r)}$.`,
        `$${u0} - ${r}n < ${S} \\iff ${r}n > ${u0 - S} \\iff n > ${this.frac(u0 - S, r)}$. Le plus petit entier qui convient est $n = ${n}$ (vérification : $u_{${n}} = ${u0 - r * n}$ et $u_{${n - 1}} = ${u0 - r * (n - 1)}$).`
      );
    }
    return null;
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A5': { 1: ['_x1A5rang', '_x1A5som'], 2: ['_x1A5lim', '_x1A5prec'], 3: ['_x1A5var'], 4: ['_x1A5lim', '_x1A5min'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const pt = (x, y) => `(${x} ; ${y})`;
const par = (v) => (v < 0 ? `(${v})` : String(v));
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1A5walk(N) {
      for (;;) {
        const ks = [this.randInt(-3, 6)];
        for (let i = 1; i < N; i++) ks.push(ks[i - 1] + this.randChoice([-3, -2, -1, 1, 2, 3]));
        if (ks.every((k) => k >= -4 && k <= 9)) return ks;
      }
    },
_g1A5lec() {
      const step = this.randChoice([1, 1, 2, 5]);
      const ks = this._g1A5walk(7);
      const vals = ks.map((k) => k * step);
      const fig = this._g1Nuage(vals, step);
      const once = vals.map((v, n) => n).filter((n) => vals.filter((v) => v === vals[n]).length === 1 && n > 0);
      if (once.length && Math.random() < 0.4) {
        const n = this.randChoice(once);
        return this.makeExact('1A5', 1, 'Lire un terme sur un nuage de points',
          'Lire graphiquement les termes d\'une suite',
          `On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ par un nuage de points (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Parmi les termes représentés, pour quel rang $n$ a-t-on $u_n = ${vals[n]}$ ?`,
          String(n),
          'Le point de rang $n$ a pour coordonnées $(n ; u_n)$ : son abscisse est le rang, son ordonnée la valeur du terme.',
          `Cherche le point d'ordonnée $${vals[n]}$, puis lis son abscisse.`,
          `Le seul point du nuage d'ordonnée $${vals[n]}$ est le point $${pt(n, vals[n])}$. Donc $u_{${n}} = ${vals[n]}$ : l'entier cherché est $n = ${n}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const n = this.randInt(1, 6);
      return this.makeExact('1A5', 1, 'Lire un terme sur un nuage de points',
        'Lire graphiquement les termes d\'une suite',
        `On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ par un nuage de points (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Lire la valeur de $u_{${n}}$.`,
        String(vals[n]),
        'Le point de rang $n$ a pour coordonnées $(n ; u_n)$ : son abscisse est le rang, son ordonnée la valeur du terme.',
        `Repère le point d'abscisse $${n}$ (attention, le premier point est celui de rang $0$), puis lis son ordonnée.`,
        `Le point d'abscisse $${n}$ est $${pt(n, vals[n])}$, donc $u_{${n}} = ${vals[n]}$.`,
        { instruction: 'Saisir un nombre entier.' });
    },
_g1A5sens() {
      const kind = this.randChoice(['inc', 'dec', 'V', 'A']);
      const N = 7;
      const step = this.randChoice([1, 2, 5]);
      let ks;
      let r = this.randInt(2, 4);
      for (;;) {
        const d = () => this.randChoice([1, 1, 2, 3]);
        ks = [this.randInt(-3, 6)];
        for (let i = 1; i < N; i++) {
          const upNow = kind === 'inc' || (kind === 'V' && i > r) || (kind === 'A' && i <= r);
          ks.push(ks[i - 1] + (upNow ? d() : -d()));
        }
        if (ks.every((k) => k >= -4 && k <= 10) && Math.max(...ks) - Math.min(...ks) <= 12) break;
      }
      const vals = ks.map((k) => k * step);
      const fig = this._g1Nuage(vals, step);
      const S = {
        inc: 'La suite $(u_n)$ semble croissante.',
        dec: 'La suite $(u_n)$ semble décroissante.',
        V: `La suite $(u_n)$ semble décroissante jusqu'au rang $${r}$, puis croissante.`,
        A: `La suite $(u_n)$ semble croissante jusqu'au rang $${r}$, puis décroissante.`
      };
      const good = S[kind];
      const sol = {
        inc: `Chaque point est plus haut que le précédent : $u_0 < u_1 < \\dots < u_{${N - 1}}$. La suite semble donc croissante.`,
        dec: `Chaque point est plus bas que le précédent : $u_0 > u_1 > \\dots > u_{${N - 1}}$. La suite semble donc décroissante.`,
        V: `Les points descendent de $u_0 = ${vals[0]}$ jusqu'à $u_{${r}} = ${vals[r]}$, puis remontent : $u_{${r}} < u_{${r + 1}} < \\dots$. La suite semble donc décroissante jusqu'au rang $${r}$, puis croissante.`,
        A: `Les points montent de $u_0 = ${vals[0]}$ jusqu'à $u_{${r}} = ${vals[r]}$, puis redescendent : $u_{${r}} > u_{${r + 1}} > \\dots$. La suite semble donc croissante jusqu'au rang $${r}$, puis décroissante.`
      }[kind];
      return this._xa('keep', '1A5', 3, 'Sens de variation lu sur un nuage de points',
        'Conjecturer le sens de variation d\'une suite à partir de sa représentation graphique',
        `On a représenté ci-dessous les termes $u_0$ à $u_{${N - 1}}$ d'une suite $(u_n)$ (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Au vu de ces termes, quelle affirmation est exacte ?`,
        good, Object.keys(S).filter((key) => key !== kind).map((key) => S[key]),
        'Une suite est croissante si chaque terme est supérieur ou égal au précédent : $u_{n+1} \\ge u_n$.',
        'Compare la hauteur de chaque point à celle du point précédent, en parcourant le nuage de gauche à droite.',
        sol);
    }
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A5', 1, '_g1A5lec');
reg('1A5', 3, '_g1A5sens');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A5() {
      const a = rnd(2, 6), b = rnd(1, 9);
      return {
        type: 'relations', sujet: 'terme suivant d\'une suite', intro: `Soit $u_n = ${a}n^2 + ${b}$ pour tout entier naturel $n$. ${nom()} étudie le sens de variation de la suite.`, fausse: 2,
        v: { xs: [0, 1, 2, 3, 7], lettre: 'n', dyn: (n) => ({ u_n: a * n * n + b, 'u_{n+1}': a * (n + 1) ** 2 + b }) },
        lignes: [`$u_n = ${a}n^2 + ${b}$`, `$u_{n+1} = ${a}n^2 + ${b} + 1$`, `$u_{n+1} - u_n = 1$`],
        pourquoi: '$u_{n+1}$ est le terme de rang $n + 1$ : on remplace $n$ par $n + 1$ **dans la formule**. Ce n\'est pas $u_n + 1$.',
        correction: `$u_{n+1} = ${a}(n + 1)^2 + ${b}$ et $u_{n+1} - u_n = ${2 * a}n + ${a}$, qui est positif : la suite est croissante.`,
        demande: 'Combien vaut $u_1 - u_0$ ?', reponse: a, cible: String(a),
        indice: 'Calcule $u_0$ et $u_1$, puis compare avec la dernière ligne.', indice2: 'Le « $+1$ » est-il dans l\'indice ou à côté ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1A5(tier) {
      const pts = (liste) => liste.map(([x, y]) => dot(x, y, 4)).join('');
      const traits = (liste) => liste.map(([a, b, c, d]) => L(a, b, c, d, { w: 2.6 })).join('') + liste.map(([a, b, c, d]) => dot(a, b, 2.2, RED) + dot(c, d, 2.2, RED)).join('');
      const E = 15;
      const lineaires = () => {
        const b = rnd(3, 6);
        return [
          { u: 'allumettes', q: [0, 3, 1], quoi: 'des carrés accolés en ligne', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [x + 26 * i, y, x + 26 * i, y - 26]).concat(suite(n, (i) => [x + 26 * i, y, x + 26 * i + 26, y]), suite(n, (i) => [x + 26 * i, y - 26, x + 26 * i + 26, y - 26]))) },
          { u: 'allumettes', q: [0, 2, 1], quoi: 'des triangles accolés en ligne', w: (n) => 15 * (n + 1), dessin: (n, x, y) => { const S = suite(n + 2, (i) => [x + 15 * i, i % 2 ? y - 26 : y]); return traits(suite(n + 1, (i) => [...S[i], ...S[i + 1]]).concat(suite(n, (i) => [...S[i], ...S[i + 2]]))); } },
          { u: 'allumettes', q: [0, 5, 1], quoi: 'des hexagones accolés en ligne', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n, (i) => { const g = x + 26 * i, d = g + 26, m = g + 13; return [[g, y - 7.5, g, y - 22.5], [g, y - 7.5, m, y], [m, y, d, y - 7.5], [g, y - 22.5, m, y - 30], [m, y - 30, d, y - 22.5]]; }).flat().concat([[x + 26 * n, y - 7.5, x + 26 * n, y - 22.5]])) },
          { u: 'points', q: [0, b, 1], quoi: `une étoile à ${b} branches autour d'un point central`, w: (n) => 2 * 13 * n, dessin: (n, x, y) => pts([[x + 13 * n, y - 13 * n]].concat(suite(b, (k) => suite(n, (i) => { const t = 2 * Math.PI * k / b; return [x + 13 * n + 13 * (i + 1) * Math.sin(t), y - 13 * n - 13 * (i + 1) * Math.cos(t)]; })).flat())) },
          { u: 'points', q: [0, 4, 0], quoi: 'le contour d\'un carré', w: (n) => E * n, dessin: (n, x, y) => pts(suite(n + 1, (i) => suite(n + 1, (j) => [i, j])).flat().filter(([i, j]) => i % n === 0 || j % n === 0).map(([i, j]) => [x + E * i, y - E * j])) }
        ];
      };
      const quadratiques = [
        { u: 'points', q: [0.5, 0.5, 0], quoi: 'un triangle, avec une rangée de plus à chaque étape', w: (n) => E * (n - 1), dessin: (n, x, y) => pts(suite(n, (i) => suite(i + 1, (j) => [x + E * j, y - E * (n - 1 - i)])).flat()), pas: 'On ajoute une rangée, qui compte un point de plus que la précédente : l\'étape $n + 1$ a une rangée de $n + 1$ points de plus.', d: [1, 1] },
        { u: 'points', q: [1, 1, 0], quoi: 'un rectangle qui compte une colonne de plus que de lignes', w: (n) => E * n, dessin: (n, x, y) => pts(suite(n, (i) => suite(n + 1, (j) => [x + E * j, y - E * i])).flat()), lignes: 'L\'étape $n$ est un rectangle de $n$ lignes et $n + 1$ colonnes', produit: 'n(n + 1)', pas: 'Pour passer à l\'étape $n + 1$, on ajoute une colonne de $n$ points, puis une ligne de $n + 2$ points.', d: [2, 2] },
        { u: 'points', q: [1, 2, 0], quoi: 'un rectangle qui compte deux colonnes de plus que de lignes', w: (n) => E * (n + 1), dessin: (n, x, y) => pts(suite(n, (i) => suite(n + 2, (j) => [x + E * j, y - E * i])).flat()), lignes: 'L\'étape $n$ est un rectangle de $n$ lignes et $n + 2$ colonnes', produit: 'n(n + 2)', pas: 'Pour passer à l\'étape $n + 1$, on ajoute une colonne de $n$ points, puis une ligne de $n + 3$ points.', d: [2, 3] }
      ];
      const de = (m) => (m.u === 'points' ? 'de points' : 'd\'allumettes'), combien = (m, n) => `${U(m, n)} ${U(m, n) > 1 ? m.u : 'point'}`;
      const U = (m, n) => m.q[0] * n * n + m.q[1] * n + m.q[2];
      const expr = (c) => G.formatPoly(c).replace(/x/g, 'n');
      const pose = (m) => {
        const base = 92; let x = 24, body = '';
        [1, 2, 3].forEach((n) => { const w = Math.max(m.w(n), 48); body += m.dessin(n, x + (w - m.w(n)) / 2, base) + T(x + w / 2, base + 26, `Étape ${n}`, { s: 12.5 }); x += w + 34; });
        return `On construit un motif avec des ${m.u}. Voici les trois premières étapes ; la construction se poursuit de la même façon.${svg(x - 10, 128, `Motif formé ${de(m)} : ${m.quoi}. Étape 1 : ${combien(m, 1)} ; étape 2 : ${combien(m, 2)} ; étape 3 : ${combien(m, 3)}.`, body)}On note $u_n$ le nombre ${de(m)} de l'étape $n$, pour tout entier $n \\geqslant 1$.`;
      };
      const debut = (m) => `On compte $u_1 = ${U(m, 1)}$, $u_2 = ${U(m, 2)}$ et $u_3 = ${U(m, 3)}$.`;
      const terme = () => {
        const lin = Math.random() < 0.6, m = pick(lin ? lineaires() : quadratiques), k = lin ? rnd(5, 9) : rnd(4, 6);
        return exo({
          title: 'Suite issue d\'un motif : calculer un terme', skill: 'Modéliser un motif géométrique par une suite', statement: `${pose(m)}\n\nCalculer $u_{${k}}$.`, answer: String(U(m, k)),
          hint1: `Combien ${de(m)} ajoute-t-on pour passer d'une étape à la suivante ?`, hint2: `Continue les ajouts, étape après étape, jusqu'à l'étape $${k}$.`,
          solution: `${debut(m)}\n\n${lin ? `À chaque étape, on ajoute $${m.q[1]}$ ${m.u}. De l'étape $3$ à l'étape $${k}$, on fait $${k - 3}$ ajouts : $${U(m, 3)} + ${k - 3} \\times ${m.q[1]} = ${U(m, k)}$.`
            : `${m.pas}\n\n${suite(k - 3, (i) => `$${U(m, i + 3)} + ${U(m, i + 4) - U(m, i + 3)} = ${U(m, i + 4)}$ à l'étape $${i + 4}$`).join(', puis ')}.`}\n\nDonc $u_{${k}} = ${U(m, k)}$.`
        });
      };
      const raison = () => {
        const m = pick(lineaires());
        return exo({
          title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', statement: `${pose(m)}\n\nLa suite $(u_n)$ vérifie une relation de récurrence de la forme $u_{n+1} = u_n + r$. Quelle est la valeur de $r$ ?`, answer: String(m.q[1]),
          hint1: 'Compare l\'étape $1$ et l\'étape $2$ : que faut-il ajouter ?', hint2: 'Vérifie que l\'ajout est le même entre l\'étape $2$ et l\'étape $3$.',
          solution: `${debut(m)}\n\n$${U(m, 2)} - ${U(m, 1)} = ${m.q[1]}$ et $${U(m, 3)} - ${U(m, 2)} = ${m.q[1]}$ : on ajoute toujours $${m.q[1]}$ ${m.u}.\n\nLa relation est $u_{n+1} = u_n + ${m.q[1]}$, donc $r = ${m.q[1]}$.`
        });
      };
      const ajout = () => {
        const m = pick(quadratiques), k = rnd(4, 12), a = U(m, k + 1) - U(m, k);
        return exo({
          title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', statement: `${pose(m)}\n\nCombien de points faut-il ajouter pour passer de l'étape $${k}$ à l'étape $${k + 1}$ ?`, answer: String(a),
          hint1: 'Le nombre de points ajoutés change à chaque étape. Regarde où se placent les nouveaux points.', hint2: 'Compte les ajouts entre les étapes dessinées, puis exprime-les en fonction du numéro de l\'étape.',
          solution: `${m.pas} On ajoute donc $${expr(m.d)}$ points.\n\nPour $n = ${k}$, on ajoute $${m.d[0] === 1 ? `${k} + ${m.d[1]}` : `2 \\times ${k} + ${m.d[1]}`} = ${a}$ points.`
        });
      };
      const recurrence = () => {
        const m = pick(quadratiques);
        return exo({
          title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nPour tout entier $n \\geqslant 1$, on a $u_{n+1} = u_n + f(n)$. Exprimer $f(n)$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr(m.d),
          hint1: 'Le nombre de points ajoutés change à chaque étape. Regarde où se placent les nouveaux points.', hint2: 'Exprime en fonction de $n$ le nombre de points ajoutés pour passer de l\'étape $n$ à l\'étape $n + 1$, puis contrôle avec $n = 1$.',
          solution: `${m.pas}\n\nOn ajoute donc $${expr(m.d)}$ points : $u_{n+1} = u_n + ${expr(m.d)}$.\n\nContrôle avec la figure. ${debut(m)} De l'étape $1$ à l'étape $2$, on ajoute $${U(m, 2)} - ${U(m, 1)} = ${m.d[0] + m.d[1]}$ points, ce qui correspond à $n = 1$.`
        });
      };
      const explicite = () => {
        const quad = tier === 4, m = quad ? pick(quadratiques.slice(1)) : pick(lineaires()), r = m.q[1], reste = m.q[2];
        return exo({
          title: 'Suite issue d\'un motif : formule explicite', skill: 'Trouver une formule explicite à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nExprimer $u_n$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr(m.q),
          hint1: quad ? 'Compte les lignes et les colonnes de points à l\'étape $n$.' : `Combien ${de(m)} ajoute-t-on à chaque étape ? Ce nombre est le coefficient de $n$.`, hint2: 'Contrôle la formule avec les trois étapes dessinées.',
          solution: quad ? `${m.lignes} : $u_n = ${m.produit} = ${expr(m.q)}$.\n\nContrôle : pour $n = 3$, on obtient $3 \\times ${3 + m.q[1]} = ${U(m, 3)}$, ce qui correspond à l'étape $3$.`
            : `${debut(m)} À chaque étape, on ajoute $${r}$ ${m.u}.\n\nDe l'étape $1$ à l'étape $n$, on fait $n - 1$ ajouts : $u_n = ${U(m, 1)} + ${r}(n - 1) = ${expr(m.q)}$.\n\nContrôle : pour $n = 3$, on obtient $${r} \\times 3${reste ? ` + ${reste}` : ''} = ${U(m, 3)}$.`
        });
      };
      const plusGrande = () => {
        const m = pick(lineaires()), n = rnd(12, 40), r = m.q[1], c = m.q[2], N = U(m, n) + rnd(1, r - 1);
        return exo({
          title: 'Suite issue d\'un motif : plus grande étape', skill: 'Utiliser une formule explicite pour chercher un rang', statement: `${pose(m)}\n\nOn dispose de $${N}$ ${m.u}. Quel est le numéro de la plus grande étape que l'on peut construire ?`, answer: String(n),
          hint1: 'Exprime d\'abord $u_n$ en fonction de $n$.', hint2: `Cherche le plus grand entier $n$ tel que $u_n \\leqslant ${N}$.`,
          solution: `${debut(m)} À chaque étape, on ajoute $${r}$ ${m.u}, donc $u_n = ${expr(m.q)}$.\n\nOn résout $${expr(m.q)} \\leqslant ${N}$, soit ${c ? `$${r}n \\leqslant ${N - c}$, c'est-à-dire ` : ''}$n \\leqslant \\dfrac{${N - c}}{${r}}$, et $\\dfrac{${N - c}}{${r}} \\approx ${nb(Math.round((N - c) / r * 10) / 10)}$.\n\nLe plus grand entier qui convient est $${n}$ : l'étape $${n}$ demande $${U(m, n)}$ ${m.u}, et l'étape $${n + 1}$ en demanderait $${U(m, n + 1)}$.`
        });
      };
      const PAIRES = [
        ['Dans une réunion, chaque personne serre une fois la main de chacune des autres.', 'poignées de main', 'personnes', 'personne', 'serre la main de'],
        ['Dans un tournoi, chaque équipe rencontre une fois chacune des autres.', 'matchs', 'équipes', 'équipe', 'rencontre'],
        ['Dans un tournoi d\'échecs, chaque joueur affronte une fois chacun des autres.', 'parties', 'joueurs', 'joueur', 'affronte']
      ];
      const paires = () => {
        const [cadre, quoi, qui, un, fait] = pick(PAIRES), k = rnd(5, 15), masculin = un === 'joueur', p = k * (k - 1) / 2;
        const pas = `Quand ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} s'ajoute à $n$ ${qui}, ${masculin ? 'il' : 'elle'} ${fait} chacun${masculin ? '' : 'e'} des $n$ autres : $p_{n+1} = p_n + n$, avec $p_1 = 0$.`;
        if (tier === 2) return exo({
          title: 'Suite issue d\'un dénombrement', skill: 'Établir une relation de récurrence par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}.\n\nCombien de ${quoi} y a-t-il de plus avec $${k + 1}$ ${qui} qu'avec $${k}$ ${qui} ?`, answer: String(k),
          hint1: `Imagine ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} qui arrive dans le groupe.`, hint2: `Compte seulement les ${quoi} qui concernent ${masculin ? 'ce nouveau' : 'cette nouvelle'} ${un}.`,
          solution: `${pas}\n\nIci, $n = ${k}$ : il y a $${k}$ ${quoi} de plus.`
        });
        if (tier === 4) return exo({
          title: 'Suite issue d\'un dénombrement', skill: 'Utiliser une formule explicite obtenue par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}. On compte en tout $${p}$ ${quoi}.\n\nCombien y a-t-il d${/^[ée]/.test(qui) ? '\'' : 'e '}${qui} ?`, answer: String(k),
          hint1: `Avec combien d'autres ${qui} chaque ${un} est-${masculin ? 'il' : 'elle'} en relation ? Chaque paire est comptée une seule fois.`, hint2: 'Exprime $p_n$ en fonction de $n$, puis résous une équation du second degré, ou procède par essais.',
          solution: `Chaque ${un} est en relation avec $n - 1$ autres, et chaque paire est comptée deux fois : $p_n = \\dfrac{n(n - 1)}{2}$.\n\nOn cherche $n$ tel que $n(n - 1) = 2 \\times ${p} = ${2 * p}$. Or $${k} \\times ${k - 1} = ${2 * p}$, et $n^2 - n - ${2 * p} = 0$ a une seule solution positive.\n\nIl y a donc $${k}$ ${qui}.`
        });
        return exo({
          title: 'Suite issue d\'un dénombrement', skill: 'Calculer un terme d\'une suite définie par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}.\n\nCalculer $p_{${k}}$.`, answer: String(p),
          hint1: `Commence par de petits nombres : $2$ ${qui}, puis $3$ ${qui}…`, hint2: `Quand ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} s'ajoute à $n$ ${qui}, il y a $n$ ${quoi} de plus.`,
          solution: `${pas}\n\nOn additionne les ajouts : $${suite(k - 1, (i) => i + 1).join(' + ')} = ${p}$.\n\nOn retrouve la formule explicite $p_n = \\dfrac{n(n - 1)}{2}$ : pour $n = ${k}$, $\\dfrac{${k} \\times ${k - 1}}{2} = ${p}$.`
        });
      };
      return tire(tier, { 1: [terme], 2: [raison, ajout, paires], 3: [recurrence, explicite, explicite, paires], 4: [explicite, plusGrande, plusGrande, paires] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A5"] = "52ebe8";
