// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA1(tier) {
    const xq = this._lyX('TA1', tier, 2); if (xq) return xq;
    const T = 'TA1';
    const cf = (A, b, e, L) => {
      const head = A === 1 ? `${b}^{${e}}` : A === -1 ? `-${b}^{${e}}` : `${A} \\times ${b}^{${e}}`;
      return L === 0 ? head : `${head} ${this.formatSign(L)}`;
    };
    if (tier === 1) {
      if (Math.random() < 0.5) {
        const u0 = this.randInt(-3, 5);
        const b = this.randInt(2, 4);
        const c = this.randNonZero(-5, 5);
        const k = this.randChoice([2, 3]);
        const u = [u0];
        for (let i = 0; i < 4; i++) u.push(b * u[i] + c);
        const steps = [];
        for (let i = 1; i <= k; i++) steps.push(`$u_${i} = ${b} \\times ${this.paren(u[i - 1])} ${this.formatSign(c)} = ${u[i]}$`);
        return this.makeMcq(T, 1, "Premiers termes d'une suite définie par récurrence",
          'Calculer des termes successifs avant de conjecturer une propriété',
          `Soit la suite $(u_n)$ définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${this.poly([[b, 'u_n'], [c, '']])}$. Avant de démontrer une propriété par récurrence, on calcule les premiers termes. Que vaut $u_${k}$ ?`,
          `$u_${k} = ${u[k]}$`,
          [`$u_${k} = ${u[k - 1]}$`, `$u_${k} = ${u[k + 1]}$`, `$u_${k} = ${u[k] + c}$`, `$u_${k} = ${b ** k * u0}$`, `$u_${k} = ${u[k] - b}$`],
          'Applique la relation de récurrence en partant de $u_0$, un rang après l\'autre.',
          `Commence par $u_1 = ${b} \\times ${this.paren(u0)} ${this.formatSign(c)}$.`,
          `On calcule de proche en proche : ${steps.join(', ')}.`
        );
      }
      const p = this.randInt(2, 5);
      const q = this.randInt(-3, 3);
      const m = this.randInt(4, 9);
      const S = p * m * (m + 1) / 2 + q * m;
      const term = this.poly([[p, 'k'], [q, '']]);
      return this.makeMcq(T, 1, "Contrôle numérique d'une formule de somme",
        'Calculer une somme pour initialiser ou contrôler une formule démontrée par récurrence',
        `Pour tout entier $n \\ge 1$, on pose $S_n = \\sum_{k=1}^{n} (${term})$. Que vaut $S_{${m}}$ ?`,
        `$S_{${m}} = ${S}$`,
        [`$S_{${m}} = ${S - (p * m + q)}$`, `$S_{${m}} = ${S + p * (m + 1) + q}$`, `$S_{${m}} = ${p * m * m + q * m}$`, `$S_{${m}} = ${p * m * (m + 1) + q * m}$`],
        `Utilise $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$ et la linéarité de la somme.`,
        `$S_n = ${p} \\times \\frac{n(n+1)}{2}${q ? ` ${Math.abs(q) === 1 ? (q > 0 ? '+' : '-') : `${this.formatSign(q)} \\times`} n` : ''}$.`,
        (q ? `$S_{${m}} = ${p} \\times \\frac{${m} \\times ${m + 1}}{2} ${Math.abs(q) === 1 ? (q > 0 ? '+' : '-') : `${this.formatSign(q)} \\times`} ${m} = ${p * m * (m + 1) / 2} ${this.formatSign(q * m)} = ${S}$.`
          : `$S_{${m}} = ${p} \\times \\frac{${m} \\times ${m + 1}}{2} = ${S}$.`)
      );
    }
    if (tier === 2) {
      if (Math.random() < 0.55) {
        const b = this.randInt(2, 5);
        const L = this.randInt(-4, 4);
        const A = this.randNonZero(-3, 4);
        const c = L * (1 - b);
        const u0 = A + L;
        const rec = this.poly([[b, 'u_n'], [c, '']]);
        const ans = cf(A, b, 'n', L);
        const ds = [cf(A, b, 'n+1', L), cf(A, b + 1, 'n', L), cf(A + 1, b, 'n', L)];
        if (L !== 0) ds.push(cf(A, b, 'n', -L));
        if (c !== L) ds.push(cf(A, b, 'n', c));
        if (u0 !== A && u0 !== 0) ds.push(cf(u0, b, 'n', L));
        const hk = L === 0
          ? `u_{k+1} = ${b} \\times (${cf(A, b, 'k', 0)}) = ${cf(A, b, 'k+1', 0)}`
          : `u_{k+1} = ${b}(${cf(A, b, 'k', L)}) ${this.formatSign(c)} = ${cf(A, b, 'k+1', b * L)} ${this.formatSign(c)} = ${cf(A, b, 'k+1', L)}`;
        return this._Tx(this.makeMcq(T, 2, "Conjecturer puis démontrer une formule explicite",
          'Vérifier une formule explicite au rang initial et sa transmission (hérédité)',
          `Soit $(u_n)$ définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${rec}$. Quelle formule explicite peut-on démontrer par récurrence ?`,
          `$u_n = ${ans}$`,
          ds.map((d) => `$u_n = ${d}$`),
          'Une formule correcte doit déjà donner la bonne valeur de $u_0$ (initialisation).',
          'Pour l\'hérédité, suppose la formule vraie au rang $k$ et calcule $u_{k+1}$ avec la relation de récurrence.',
          `Initialisation : $${cf(A, b, '0', L)} = ${u0} = u_0$. Hérédité : si $u_k = ${cf(A, b, 'k', L)}$, alors $${hk}$. Par récurrence, $u_n = ${ans}$ pour tout $n$.`
        ), [A, b, L], 'La formule s\'écrit $u_n = \\alpha \\times \\beta^{n} + \\gamma$ : saisir (α ; β ; γ).');
      }
      const a = this.randInt(2, 9);
      const B = a + 1;
      const ans = this.poly([[a * B, 'k'], [B, '']]);
      return this._Tx(this.makeMcq(T, 2, "Hérédité de l'inégalité de Bernoulli",
        "Rédiger l'étape d'hérédité d'une inégalité",
        `On démontre par récurrence que, pour tout $n \\in \\mathbb{N}$, $${B}^{n} \\ge 1 + ${a}n$. Pour l'hérédité, on suppose $${B}^{k} \\ge 1 + ${a}k$ pour un entier $k$ fixé, puis on multiplie les deux membres par $${B} > 0$. Quelle minoration de $${B}^{k+1}$ obtient-on ?`,
        `$${B}^{k+1} \\ge ${ans}$`,
        [this.poly([[a, 'k'], [B, '']]), this.poly([[a * B, 'k'], [1, '']]), this.poly([[B, 'k'], [a, '']]), this.poly([[a * B, 'k'], [a, '']])].map((d) => `$${B}^{k+1} \\ge ${d}$`),
        'Multiplier une inégalité par un réel strictement positif conserve son sens.',
        `Développe $${B}(1 + ${a}k)$.`,
        `$${B}^{k+1} = ${B} \\times ${B}^{k} \\ge ${B}(1 + ${a}k) = ${ans}$. Comme $${ans} \\ge 1 + ${a}(k+1)$ (car $${a * B}k + ${B} - (1 + ${a}k + ${a}) = ${a * a}k \\ge 0$), la propriété est vraie au rang $k+1$.`
      ), [a * B, B], 'Le minorant obtenu s\'écrit $\\alpha k + \\beta$ : saisir (α ; β).');
    }
    if (tier === 3) {
      const r3 = Math.random();
      if (r3 < 0.3) {
        let b; let p; let q; let n0;
        do {
          b = this.randChoice([2, 2, 3]); p = this.randInt(2, b === 2 ? 12 : 20); q = this.randInt(0, 12);
          n0 = 60; while (n0 > 0 && b ** (n0 - 1) > p * (n0 - 1) + q) n0--;
        } while (n0 < 2 || n0 > 7);
        const v = (n) => `$${b}^{${n}} = ${b ** n}$ et $${p} \\times ${n}${q ? ' + ' + q : ''} = ${p * n + q}$`;
        return this._Tx(this.makeMcq(T, 3, 'Initialisation : rang de départ d\'une récurrence',
          'Déterminer le rang à partir duquel une propriété est vraie, puis la démontrer par récurrence',
          `On note $P(n)$ la propriété « $${b}^{n} > ${this.poly([[p, 'n'], [q, '']])}$ ». On admet l'hérédité : pour tout entier $k \\ge 1$, si $P(k)$ est vraie alors $P(k+1)$ l'est aussi. Déterminer le plus petit entier naturel $n_0$ tel que $P(n)$ soit vraie pour tout entier $n \\ge n_0$.`,
          `$n_0 = ${n0}$`,
          [`$n_0 = ${n0 - 1}$`, `$n_0 = ${n0 + 1}$`, `$n_0 = ${n0 + 2}$`, `$n_0 = ${Math.max(0, n0 - 2) === n0 - 1 ? n0 + 3 : Math.max(0, n0 - 2)}$`],
          `Compare $${b}^{n}$ et $${this.poly([[p, 'n'], [q, '']])}$ pour $n = 1, 2, 3, \\dots$ jusqu'à ce que l'inégalité devienne vraie.`,
          `Hérédité : $${b}^{k+1} = ${b} \\times ${b}^{k} > ${b}(${this.poly([[p, 'k'], [q, '']])})$, et ce nombre dépasse $${this.poly([[p, 'k'], [p + q, '']])}$ dès que $k \\ge 1$.`,
          `Pour $n = ${n0 - 1}$ : ${v(n0 - 1)}, l'inégalité est fausse. Pour $n = ${n0}$ : ${v(n0)}, elle est vraie (initialisation au rang $${n0}$). Par l'hérédité admise, $P(n)$ est vraie pour tout $n \\ge ${n0}$, et $${n0}$ est le plus petit rang possible puisque $P(${n0 - 1})$ est fausse : $n_0 = ${n0}$.`
        ), n0, 'Saisir un nombre entier.');
      }
      if (r3 < 0.65) {
        const a = this.randInt(3, 12);
        const d = a - 1;
        return this._Tx(this.makeMcq(T, 3, 'Récurrence et divisibilité',
          "Rédiger l'hérédité d'une propriété de divisibilité",
          `On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $${a}^{n} - 1$ est divisible par $${d}$. Hérédité : on suppose $${a}^{k} - 1 = ${d}m$ avec $m$ entier. Quelle écriture de $${a}^{k+1} - 1$ permet de conclure ?`,
          `$${a}^{k+1} - 1 = ${d}(${a}m + 1)$`,
          [`$${a}^{k+1} - 1 = ${d}(m + 1)$`, `$${a}^{k+1} - 1 = ${d}(${a}m + ${a})$`, `$${a}^{k+1} - 1 = ${a}(${d}m + 1)$`, `$${a}^{k+1} - 1 = ${d}(${a}m - 1)$`],
          `Écris $${a}^{k+1} - 1 = ${a} \\times ${a}^{k} - 1$ et remplace $${a}^{k}$ par $${d}m + 1$.`,
          `Remplace $${a}^{k}$ par $${d}m + 1$, développe, puis factorise par $${d}$.`,
          `$${a}^{k+1} - 1 = ${a}(${d}m + 1) - 1 = ${a * d}m + ${d} = ${d}(${a}m + 1)$ avec $${a}m + 1$ entier : $${a}^{k+1} - 1$ est divisible par $${d}$. Initialisation : $${a}^{0} - 1 = 0$ est divisible par $${d}$.`
        ), [a, 1], `L'écriture cherchée est de la forme $${a}^{k+1} - 1 = ${d}(\\alpha m + \\beta)$ : saisir (α ; β).`);
      }
      const d = this.randInt(2, 6);
      const t = this.randInt(1, 3);
      const a = 1 + d * t;
      const s = this.randInt(1, 3);
      const c = d * s - 1;
      const ct = c * t;
      return this._Tx(this.makeMcq(T, 3, 'Récurrence et divisibilité',
        "Rédiger l'hérédité d'une propriété de divisibilité",
        `On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $${a}^{n} + ${c}$ est divisible par $${d}$. Hérédité : on suppose $${a}^{k} + ${c} = ${d}m$ avec $m$ entier. Quelle écriture de $${a}^{k+1} + ${c}$ permet de conclure ?`,
        `$${a}^{k+1} + ${c} = ${d}(${a}m - ${ct})$`,
        [`$${a}^{k+1} + ${c} = ${d}(${a}m + ${ct})$`, `$${a}^{k+1} + ${c} = ${d}(${a}m - ${c})$`, `$${a}^{k+1} + ${c} = ${a}(${d}m - ${ct})$`, `$${a}^{k+1} + ${c} = ${d}(m - ${ct})$`],
        `Écris $${a}^{k+1} = ${a} \\times ${a}^{k}$ et remplace $${a}^{k}$ par $${d}m - ${c}$.`,
        `Remplace $${a}^{k}$ par $${d}m - ${c}$, développe, puis factorise par $${d}$.`,
        `Initialisation : $${a}^{0} + ${c} = ${c + 1} = ${d} \\times ${s}$. Hérédité : $${a}^{k+1} + ${c} = ${a}(${d}m - ${c}) + ${c} = ${a * d}m - ${c * (a - 1)} = ${d}(${a}m - ${ct})$, multiple de $${d}$.`
      ), [a, -ct], `L'écriture cherchée est de la forme $${a}^{k+1} + ${c} = ${d}(\\alpha m + \\beta)$ : saisir (α ; β).`);
    }
    if (Math.random() < 0.5) {
      const a0 = this.randInt(-3, 5);
      const p = this.randChoice([2, 4, 6]);
      const q = this.randInt(-4, 4);
      const h = p / 2;
      const ans = this.poly([[h, 'n^2'], [q - h, 'n'], [a0, '']]);
      const ds = [this.poly([[h, 'n^2'], [q, 'n'], [a0, '']]), this.poly([[p, 'n^2'], [q - p, 'n'], [a0, '']]),
        this.poly([[h, 'n^2'], [q + h, 'n'], [a0, '']]), this.poly([[h, 'n^2'], [q - h, 'n'], [a0 + 1, '']])];
      const inc = this.poly([[p, 'k'], [q, '']]);
      const nxt = this.poly([[h, 'k^2'], [q + h, 'k'], [a0 + q, '']]);
      return this._Tx(this.makeMcq(T, 4, 'Formule explicite d\'une suite à accroissements affines',
        'Conjecturer une formule et la démontrer par récurrence',
        `Soit $(u_n)$ définie par $u_0 = ${a0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${this.poly([[1, 'u_n'], [p, 'n'], [q, '']])}$. Quelle formule explicite, démontrable par récurrence, est vérifiée par $u_n$ ?`,
        `$u_n = ${ans}$`,
        ds.map((d) => `$u_n = ${d}$`),
        `Calcule $u_1$, $u_2$, $u_3$ : les écarts successifs $${this.poly([[p, 'n'], [q, '']])}$ sont affines, donc on cherche $u_n$ sous la forme $\\alpha n^2 + \\beta n + \\gamma$.`,
        `Hérédité : si $u_k$ vérifie la formule, calcule $u_k + ${inc}$ et compare à la formule au rang $k+1$.`,
        `Initialisation : la formule donne $${a0}$ pour $n = 0$. Hérédité : si $u_k = ${this.poly([[h, 'k^2'], [q - h, 'k'], [a0, '']])}$, alors $u_{k+1} = u_k ${inc.startsWith('-') ? '- ' + inc.slice(1) : '+ ' + inc} = ${nxt}$, qui est bien le développement de $${this.poly([[h, '(k+1)^2'], [q - h, '(k+1)'], [a0, '']])}$. Donc $u_n = ${ans}$ pour tout $n$.`
      ), this.polyPlain([h, q - h, a0], 'n'), 'Écrire $u_n$ en fonction de $n$ sous forme développée et réduite.', null, 'developpement');
    }
    const a = this.randInt(1, 5);
    const b = this.randInt(1, 4);
    const u0 = a === 1 ? '1' : `\\frac{1}{${a}}`;
    const den = (bb, aa) => this.poly([[bb, 'n'], [aa, '']]);
    const ds = [`\\frac{1}{${den(b + 1, a)}}`, `\\frac{1}{${this.poly([[b, 'n^2'], [a, '']])}}`, `\\frac{n}{${den(b, a)}}`];
    if (a !== b) ds.push(`\\frac{1}{${den(a, b)}}`);
    return this._Tx(this.makeMcq(T, 4, 'Formule explicite d\'une suite homographique',
      'Conjecturer une formule et la démontrer par récurrence',
      `Soit $(u_n)$ définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\frac{u_n}{1 + ${this.coefStr(b, 'u_n')}}$. Quelle formule, démontrable par récurrence, donne $u_n$ ?`,
      `$u_n = \\frac{1}{${den(b, a)}}$`,
      ds.map((d) => `$u_n = ${d}$`),
      'Calcule $u_1$ et $u_2$ sous forme de fractions et observe les dénominateurs.',
      `Conjecture $u_k = \\frac{1}{\\alpha k + \\beta}$ ; pour l'hérédité, simplifie $\\frac{u_k}{1 + ${this.coefStr(b, 'u_k')}}$ en multipliant numérateur et dénominateur par $\\alpha k + \\beta$.`,
      `Initialisation : $${a === 1 ? '1' : `\\frac{1}{${a}}`} = u_0$. Hérédité : $u_{k+1} = \\frac{1}{${den(b, a).replace('n', 'k')} + ${b}} = \\frac{1}{${den(b, a).replace('n', '(k+1)')}}$. Donc $u_n = \\frac{1}{${den(b, a)}}$ pour tout $n$.`
    ), [b, a], 'La formule s\'écrit $u_n = \\frac{1}{\\alpha n + \\beta}$ : saisir (α ; β).');
  },
_xTA1init(tier) {
    let p; do { p = this.randNonZero(-4, 4); } while (p === -1);
    const v = this.randInt(-5, 9);
    const c = v - 1 - p;
    const fn = this.poly([[1, 'n^2'], [p, 'n'], [1, 'c']]);
    return this.makeExact('TA1', tier, 'Initialisation d\'une formule conjecturée',
      'Vérifier l\'initialisation d\'un raisonnement par récurrence',
      `On considère la suite $(u_n)$ définie par $u_1 = ${v}$ et, pour tout entier $n \\ge 1$, $u_{n+1} = ${this.poly([[1, 'u_n'], [2, 'n'], [1 + p, '']])}$. On veut démontrer par récurrence que, pour tout entier $n \\ge 1$, $u_n = ${fn}$, où $c$ est un réel. L'hérédité est vraie quelle que soit la valeur de $c$. Pour quelle valeur de $c$ l'initialisation est-elle vraie ?`,
      String(c),
      'L\'initialisation consiste à vérifier la formule au premier rang de la récurrence, ici $n = 1$.',
      `Pour $n = 1$, la formule donne $1^2 + ${this.paren(p)} \\times 1 + c = ${1 + p} + c$ : compare avec $u_1$.`,
      `Pour $n = 1$ : $1^2 + ${this.paren(p)} \\times 1 + c = ${1 + p} + c$ doit être égal à $u_1 = ${v}$, donc $c = ${v} - ${this.paren(1 + p)} = ${c}$. (Hérédité : si $u_n = ${fn}$, alors $u_{n+1} = ${fn} + ${this.poly([[2, 'n'], [1 + p, '']])} = ${this.poly([[1, '(n+1)^2'], [p, '(n+1)'], [1, 'c']])}$.)`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTA1somh(tier) {
    const A = this.randInt(1, 4); const B = this.randNonZero(-3, 5);
    const term = (v) => this.poly([[2 * A, v], [B - A, '']]);
    const S = this.poly([[A, 'n^2'], [B, 'n']]);
    return this.makeExact('TA1', tier, 'Hérédité d\'une formule de somme',
      'Rédiger l\'hérédité d\'une récurrence portant sur une somme',
      `Pour tout entier $n \\ge 1$, on pose $S_n = \\sum_{k=1}^{n} (${term('k')})$. On démontre par récurrence que $S_n = ${S}$. Dans l'hérédité, on suppose cette égalité vraie au rang $n$ ; on a alors $S_{n+1} = S_n + ${this.poly([[2 * A, '(n+1)'], [B - A, '']])}$. Écrire $S_{n+1}$ sous la forme $${this.coefStr(A, 'n^2')} + Cn + D$ et donner $C$ et $D$.`,
      `(${2 * A + B};${A + B})`,
      'Remplace $S_n$ par l\'expression supposée vraie au rang $n$, puis développe et regroupe les termes de même degré.',
      'Commence par développer le terme ajouté, celui d\'indice $k = n + 1$.',
      `$S_{n+1} = ${S} + ${this.poly([[2 * A, 'n'], [A + B, '']])} = ${this.poly([[A, 'n^2'], [2 * A + B, 'n'], [A + B, '']])}$, donc $C = ${2 * A + B}$ et $D = ${A + B}$. C'est bien $${this.poly([[A, '(n+1)^2'], [B, '(n+1)']])}$ développé : la formule est vraie au rang $n + 1$.`,
      { instruction: 'Saisir la réponse sous la forme (C;D), par exemple (5;-2).' });
  },
_xTA1maj(tier) {
    const [p, d] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]);
    const b = this.randInt(1, 9);
    const Ln = b * d; const Ld = d - p;
    const u0 = Math.floor(Ln / Ld) - this.randInt(0, 5);
    const a = this.frac(p, d); const L = this.frac(Ln, Ld);
    return this.makeExact('TA1', tier, 'Majoration par récurrence : choix du majorant',
      'Choisir un majorant pour lequel une récurrence aboutit',
      `Soit $(u_n)$ la suite définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${a}u_n + ${b}$. On veut démontrer par récurrence que $u_n \\le M$ pour tout $n$. L'hérédité fonctionne lorsque $${a}M + ${b} \\le M$. Quel est le plus petit réel $M$ pour lequel la récurrence aboutit (initialisation comprise) ?`,
      this._Tq(Ln, Ld),
      'Résous l\'inéquation d\'inconnue $M$ donnée par l\'hérédité, puis vérifie que l\'initialisation est vraie.',
      `L'inéquation s'écrit $${b} \\le ${this.frac(d - p, d)}M$.`,
      `$${a}M + ${b} \\le M \\iff ${b} \\le ${this.frac(d - p, d)}M \\iff M \\ge ${L}$. Comme $u_0 = ${u0} \\le ${L}$, l'initialisation est vraie pour $M = ${L}$ : le plus petit réel qui convient est $${L}$.`,
      { instruction: this._XQ });
  },
_xTA1quo(tier) {
    const k = this.randChoice([2, 3]); const c = this.randInt(1, 6);
    const coefs = k === 2 ? [this.frac(c, 2), this.frac(c, 2)] : [this.frac(c, 6), this.frac(c, 2), this.frac(c, 3)];
    const ans = k === 2 ? `(${this._Tq(c, 2)};${this._Tq(c, 2)})` : `(${this._Tq(c, 6)};${this._Tq(c, 2)};${this._Tq(c, 3)})`;
    const form = k === 2 ? 'an^2 + bn' : 'an^3 + bn^2 + cn';
    const pol = k === 2 ? this.poly([[coefs[0], 'n^2'], [coefs[1], 'n']]) : this.poly([[coefs[0], 'n^3'], [coefs[1], 'n^2'], [coefs[2], 'n']]);
    const prodF = k === 2 ? '\\frac{n(n+1)}{2}' : '\\frac{n(n+1)(n+2)}{6}';
    return this.makeExact('TA1', tier, 'Formule explicite d\'une suite définie par un quotient',
      'Conjecturer puis démontrer par récurrence une formule explicite',
      `Soit $(u_n)$ la suite définie par $u_1 = ${c}$ et, pour tout entier $n \\ge 1$, $u_{n+1} = \\frac{n + ${k}}{n}\\,u_n$. On peut démontrer par récurrence que $u_n = ${form}$ pour tout $n \\ge 1$. Déterminer ${k === 2 ? '$a$ et $b$' : '$a$, $b$ et $c$'}.`,
      ans,
      'Calcule les premiers termes en les laissant sous forme de produits pour deviner la formule, puis vérifie qu\'elle passe du rang $n$ au rang $n + 1$.',
      `$u_2 = ${1 + k} \\times ${c} = ${(1 + k) * c}$.`,
      `Les quotients se simplifient en chaîne : $u_n = ${c} \\times ${k === 2 ? '\\frac{3 \\times 4 \\times \\cdots \\times (n+1)}{1 \\times 2 \\times \\cdots \\times (n-1)}' : '\\frac{4 \\times 5 \\times \\cdots \\times (n+2)}{1 \\times 2 \\times \\cdots \\times (n-1)}'} = ${c} \\times ${prodF}$. Hérédité : $\\frac{n + ${k}}{n} \\times ${c} \\times ${prodF} = ${c} \\times ${k === 2 ? '\\frac{(n+1)(n+2)}{2}' : '\\frac{(n+1)(n+2)(n+3)}{6}'}$, et l'initialisation $u_1 = ${c}$ est vraie. En développant, $u_n = ${pol}$.`,
      { instruction: k === 2 ? 'Saisir la réponse sous la forme (a;b), par exemple (3/2;3/2).' : 'Saisir la réponse sous la forme (a;b;c), par exemple (1/6;1/2;1/3).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA1: { 1: ['_xTA1init'], 2: ['_xTA1somh'], 3: ['_xTA1maj'], 4: ['_xTA1quo'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA1() {
      const a = rnd(2, 5), k = rnd(1, 6), c = rnd(2, 6), b = k * (a - 1);
      return {
        type: 'relations', sujet: 'hérédité d\'une récurrence', intro: `$u_0 = ${c - k}$ et $u_{n+1} = ${a}u_n + ${b}$. ${nom()} veut montrer par récurrence que $u_n = ${c} \\times ${a}^n - ${k}$ et suppose cette égalité vraie au rang $n$.`, fausse: 2,
        v: { xs: [0, 1, 2, 3, 5], lettre: 'n', dyn: (n) => ({ u_n: c * a ** n - k, 'u_{n+1}': c * a ** (n + 1) - k }) },
        lignes: [`$u_{n+1} = ${a}\\left(${c} \\times ${a}^n - ${k}\\right) + ${b}$`, `$u_{n+1} = ${c} \\times ${a}^{n+1} - ${k} + ${b}$`, `$u_{n+1} = ${c} \\times ${a}^{n+1} ${b - k === 0 ? '' : pm(b - k)}$`],
        pourquoi: `$${a}$ multiplie toute la parenthèse : aussi $-${k}$.`,
        correction: `$u_{n+1} = ${c} \\times ${a}^{n+1} - ${a * k} + ${b} = ${c} \\times ${a}^{n+1} - ${k}$ : la propriété est vraie au rang $n + 1$.`,
        demande: `On écrit $u_{n+1} = ${c} \\times ${a}^{n+1} + d$. Combien vaut $d$ ?`, reponse: -k, cible: String(-k),
        indice: 'Écris d\'abord ce que l\'on veut obtenir au rang $n + 1$, puis compare.', indice2: 'Développe en distribuant à chaque terme.'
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
methode_TA1(tier) {
      if (tier < 2 || tier > 3) return null;
      const u = rnd(1, 3), q = pick([2, 3]), c = rnd(1, 5);
      return ordre({
        sujet: `La suite $(u_n)$ vérifie $u_0 = ${u}$ et $u_{n+1} = ${q}u_n + ${c}$. On veut démontrer par récurrence que $u_n \\geqslant ${u}$ pour tout entier naturel $n$. Les étapes sont mélangées.`,
        etapes: [`**Initialisation.** $u_0 = ${u}$, donc la propriété est vraie au rang $0$.`, `**Hérédité.** On suppose que $u_k \\geqslant ${u}$ pour un entier naturel $k$ fixé.`, `On multiplie cette inégalité par $${q}$, qui est positif : $${q}u_k \\geqslant ${q * u}$.`, `On ajoute ensuite $${c}$ aux deux membres : $u_{k+1} \\geqslant ${q * u + c}$, et $${q * u + c} \\geqslant ${u}$. La propriété est vraie au rang $k + 1$.`, '**Conclusion.** La propriété est vraie au rang $0$ et héréditaire : elle est vraie pour tout entier naturel $n$.'],
        indice: 'Une récurrence se rédige en trois temps : initialisation, hérédité, conclusion.',
        retenir: 'Dans l\'hérédité, on part de l\'hypothèse au rang $k$ et on construit $u_{k+1}$ pas à pas, avec les mêmes opérations que dans la définition de la suite.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA1"] = "d78987";
