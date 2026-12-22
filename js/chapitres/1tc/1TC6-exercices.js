// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1TC6_CTX: [
    { s: 1, txt: (t) => `Le nombre d'abonnés d'une médiathèque augmente de $${t}\\,\\%$ par an.`, g: 'le nombre d\'abonnés', per: 'an' },
    { s: 1, txt: (t) => `Le loyer d'un local commercial augmente de $${t}\\,\\%$ chaque année.`, g: 'le loyer', per: 'an' },
    { s: -1, txt: (t) => `La consommation d'eau d'une commune diminue de $${t}\\,\\%$ par an.`, g: 'la consommation d\'eau', per: 'an' },
    { s: -1, txt: (t) => `La valeur d'une voiture diminue de $${t}\\,\\%$ chaque année.`, g: 'la valeur de la voiture', per: 'an' },
    { s: 1, txt: (t) => `Le nombre de visiteurs d'un site internet augmente de $${t}\\,\\%$ chaque mois.`, g: 'le nombre de visiteurs', per: 'mois' }
  ],
gen_1TC6(tier) {
    const g4 = this._g4X('1TC6', tier, 4);
    if (g4) return g4;
    const T = '1TC6';
    const D = (x) => { const [i, d] = this.dec(x, 6).split('{,}'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (d ? `{,}${d}` : ''); };
    const I = D;
    const pr = (x) => (x < 0 ? `(${D(x)})` : D(x));
    const pw = (x, n) => this._r(x ** n);
    const ENT = 'Saisir un nombre entier.';
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const c = this.randChoice(this._1TC6_CTX);
        const t = this.randChoice([2, 3, 4, 5, 6, 8, 12, 15, 25, 1.5, 2.5, 0.5]);
        const q = this._r(1 + c.s * t / 100);
        return this._xa([this.decText(q, 6), this._VAL], T, 1, 'Coefficient multiplicateur',
          'Associer une évolution à taux constant à une suite géométrique',
          `${c.txt(D(t))} On modélise ${c.g} par une suite géométrique $u$. Quelle est sa raison $q$ ?`,
          `$${D(q)}$`,
          [`$${D(this._r(1 - c.s * t / 100))}$`, `$${D(this._r(t / 100))}$`, `$${D(this._r(1 + c.s * t))}$`],
          'Évoluer de $t\\,\\%$ revient à multiplier par $1 + \\frac{t}{100}$ (hausse) ou par $1 - \\frac{t}{100}$ (baisse).',
          `Il s'agit d'une ${c.s > 0 ? 'hausse' : 'baisse'} de $${D(t)}\\,\\%$ : calcule $1 ${c.s > 0 ? '+' : '-'} ${D(t)} \\div 100$.`,
          `Une ${c.s > 0 ? 'hausse' : 'baisse'} de $${D(t)}\\,\\%$ correspond au coefficient multiplicateur $1 ${c.s > 0 ? '+' : '-'} ${D(t)} \\div 100 = 1 ${c.s > 0 ? '+' : '-'} ${D(this._r(t / 100))} = ${D(q)}$. Chaque ${c.per === 'an' ? 'année' : 'mois'}, ${c.g} est multiplié${/^la /.test(c.g) ? 'e' : ''} par $${D(q)}$ : la suite est géométrique de raison $q = ${D(q)}$.`
        );
      }
      if (fam === 1) {
        const [q, n] = this.randChoice([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4], [0.5, 2], [0.5, 3], [10, 3], [5, 2], [4, 3], [1.5, 2]]);
        const u0 = q === 0.5 ? this.randChoice([40, 64, 80, 120, 200, 360]) : q === 1.5 ? this.randChoice([4, 8, 12, 20, 40]) : this.randChoice([2, 3, 4, 5, 6, 7, 12, 15]);
        const ans = this._r(u0 * q ** n);
        return this._xa([this.decText(ans, 6), this._VAL], T, 1, 'Terme d\'une suite géométrique',
          'Calculer un terme d\'une suite géométrique',
          `La suite $u$ est géométrique, de premier terme $u(0) = ${u0}$ et de raison $${D(q)}$. Calculer $u(${n})$.`,
          `$${I(ans)}$`,
          [`$${I(this._r(u0 + n * q))}$`, `$${I(this._r(u0 * q * n))}$`, `$${I(this._r(u0 * q ** (n + 1)))}$`, `$${I(this._r(u0 * q ** (n - 1)))}$`],
          'Pour une suite géométrique, on passe d\'un terme au suivant en multipliant par la raison : $u(n) = u(0) \\times q^n$.',
          `Écris $u(${n}) = ${u0} \\times ${D(q)}^{${n}}$.`,
          `$u(${n}) = u(0) \\times q^{${n}} = ${u0} \\times ${D(q)}^{${n}} = ${u0} \\times ${D(pw(q, n))} = ${I(ans)}$.`
        );
      }
      if (fam === 2) {
        const c = this.randChoice(this._1TC6_CTX);
        const t = this.randChoice([2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20]);
        const q = this._r(1 + c.s * t / 100);
        return this._xa('keep', T, 1, 'Relation de récurrence géométrique',
          'Modéliser une évolution à taux constant par une suite géométrique',
          `${c.txt(t)} On note $u(n)$ ${c.g} au bout de $n$ ${c.per === 'an' ? 'ans' : 'mois'}. Quelle relation vérifie la suite $u$ pour tout entier naturel $n$ ?`,
          `$u(n+1) = ${D(q)}\\,u(n)$`,
          [`$u(n+1) = u(n) ${c.s > 0 ? '+' : '-'} ${t}$`, `$u(n+1) = u(n) ${c.s > 0 ? '+' : '-'} ${D(t / 100)}$`, `$u(n+1) = ${D(t / 100)}\\,u(n)$`],
          'Une évolution d\'un même pourcentage à chaque étape revient à multiplier par un même coefficient : la suite est géométrique.',
          `Le coefficient multiplicateur vaut $1 ${c.s > 0 ? '+' : '-'} ${t} \\div 100$.`,
          `${c.s > 0 ? 'Augmenter' : 'Diminuer'} de $${t}\\,\\%$ revient à multiplier par $1 ${c.s > 0 ? '+' : '-'} ${t} \\div 100 = 1 ${c.s > 0 ? '+' : '-'} ${D(t / 100)} = ${D(q)}$. Donc $u(n+1) = ${D(q)}\\,u(n)$ : la suite $u$ est géométrique de raison $${D(q)}$. ${c.s > 0 ? 'Ajouter' : 'Retrancher'} $${t}$ ne convient pas : la variation dépend de la valeur atteinte.`
        );
      }
      const a = this.randChoice([0.2, 0.5, 0.6, 0.75, 0.9, 0.98, 1.02, 1.1, 1.5, 2, 3, 1.05]);
      const k = this.randChoice([1, 2, 3, 5, 10, 50]);
      const suite = Math.random() < 0.5;
      const up = a > 1;
      const right = up ? 'croissante' : 'décroissante';
      return this._xa('keep', T, 1, suite ? 'Variation d\'une suite géométrique' : 'Variation de x ↦ aˣ',
        'Déterminer le sens de variation d\'une fonction exponentielle ou d\'une suite géométrique',
        suite
          ? `La suite $u$ est géométrique, de premier terme $u(0) = ${k}$ et de raison $${D(a)}$. Quel est son sens de variation ?`
          : `On considère la fonction $f$ définie sur $\\left[0 ; +\\infty\\right[$ par $f(x) = ${k === 1 ? '' : `${k} \\times `}${D(a)}^x$. Quel est son sens de variation ?`,
        `${suite ? 'La suite est' : '$f$ est'} ${right}`,
        [`${suite ? 'La suite est' : '$f$ est'} ${up ? 'décroissante' : 'croissante'}`, `${suite ? 'La suite est' : '$f$ est'} constante`, `${suite ? 'La suite' : '$f$'} n'est ni croissante ni décroissante`],
        suite ? 'Pour une suite géométrique de premier terme strictement positif, le sens de variation dépend de la position de la raison par rapport à $1$.' : 'Pour $x \\mapsto k \\times a^x$ avec $k > 0$, le sens de variation dépend de la position de la base $a$ par rapport à $1$.',
        `Compare $${D(a)}$ à $1$.`,
        `$${D(a)} ${up ? '>' : '<'} 1$ et ${suite ? `$u(0) = ${k} > 0$` : k === 1 ? '$f(0) = 1 > 0$' : `le coefficient $${k}$ est positif`} : ${up ? 'chaque multiplication par ce nombre fait augmenter les valeurs' : 'chaque multiplication par ce nombre fait diminuer les valeurs (qui restent positives)'}. ${suite ? 'La suite' : 'La fonction $f$'} est donc ${right}.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const [t, n] = this.randChoice([[10, 2], [20, 2], [-10, 2], [-20, 2], [10, 3], [50, 2], [-50, 3], [30, 2], [5, 2], [-5, 2]]);
        const q = this._r(1 + t / 100);
        const P0 = this.randChoice([1000, 2000, 2500, 4000, 5000, 8000, 12000, 20000]);
        const ans = this._r(P0 * q ** n);
        const c = this.randChoice(['Un capital', 'Une population d\'insectes', 'Le prix d\'un terrain']);
        const fem = /^Une /.test(c);
        return this._xa([this.decText(ans, 6), this._VAL], T, 2, 'Valeur après plusieurs évolutions',
          'Calculer une valeur à l\'aide d\'une suite géométrique',
          `${c} vaut $${I(P0)}$ ${/insectes/.test(c) ? 'individus' : '€'} au départ et ${t > 0 ? 'augmente' : 'diminue'} de $${Math.abs(t)}\\,\\%$ par an. Quelle sera ${fem ? 'sa taille' : 'sa valeur'} au bout de $${n}$ ans ?`,
          `$${I(ans)}$`,
          [`$${I(this._r(P0 * (1 + n * t / 100)))}$`, `$${I(this._r(P0 * q ** (n + 1)))}$`, `$${I(this._r(P0 * q))}$`],
          'Chaque année, la valeur est multipliée par le même coefficient : après plusieurs années, on multiplie par une puissance de ce coefficient.',
          `Le coefficient multiplicateur annuel est $${D(q)}$ : calcule $${I(P0)} \\times ${D(q)}^{${n}}$.`,
          `Le coefficient annuel est $${D(q)}$. Au bout de $${n}$ ans : $${I(P0)} \\times ${D(q)}^{${n}} = ${I(P0)} \\times ${D(pw(q, n))} = ${I(ans)}$. Attention : ${t > 0 ? 'augmenter' : 'diminuer'} $${n}$ fois de $${Math.abs(t)}\\,\\%$ ne revient pas à ${t > 0 ? 'augmenter' : 'diminuer'} de $${n * Math.abs(t)}\\,\\%$.`
        );
      }
      if (fam === 1) {
        const t = this.randChoice([-25, -20, -15, -12, -8, -5, 4, 5, 6, 8, 12, 15, 20, 25, 40]);
        const q = this._r(1 + t / 100);
        const k = this.randInt(1, 8);
        const A = this.randChoice([200, 400, 500, 600, 800, 1000, 1200, 2000]);
        const B = this._r(A * q);
        return this._xa([String(t), this._TX], T, 2, 'Taux à partir de deux termes',
          'Déterminer la raison et le taux d\'évolution d\'une suite géométrique',
          `La suite $u$ est géométrique, avec $u(${k}) = ${I(A)}$ et $u(${k + 1}) = ${I(B)}$. Quel taux d'évolution, en pourcentage, correspond à sa raison ?`,
          `$${this._sg(t)}$`,
          [`$${this._sg(-t)}$`, `$${this._sg(this._r(B - A))}$`, `$${this._sg(this._r(q * 100))}$`],
          'La raison est le quotient de deux termes consécutifs ; le taux d\'évolution s\'obtient en retranchant $1$ à la raison.',
          `Calcule $q = u(${k + 1}) \\div u(${k}) = ${I(B)} \\div ${I(A)}$.`,
          `$q = ${I(B)} \\div ${I(A)} = ${D(q)}$. Le taux d'évolution est $q - 1 = ${D(this._r(q - 1))}$, soit $${this._sg(t)}$ à chaque étape.`
        );
      }
      if (fam === 2) {
        const [q, n] = this.randChoice([[2, 3], [2, 4], [3, 2], [3, 3], [0.5, 2], [0.5, 3], [5, 2], [4, 2], [10, 2], [1.5, 2]]);
        const u0 = q === 1.5 ? this.randChoice([4, 8, 12, 20]) : q === 0.5 ? this.randChoice([8, 16, 24, 40, 64]) : this.randChoice([3, 4, 5, 6, 7, 9, 11]);
        const un = this._r(u0 * q ** n);
        return this._xa([this.decText(u0, 6), this._VAL], T, 2, 'Retrouver le premier terme',
          'Utiliser la forme explicite d\'une suite géométrique',
          `La suite $u$ est géométrique de raison $${D(q)}$, et $u(${n}) = ${I(un)}$. Calculer $u(0)$.`,
          `$${I(u0)}$`,
          [`$${I(this._r(un * q ** n))}$`, `$${I(this._r(un - n * q))}$`, `$${I(this._r(un / (q * n)))}$`],
          'Écris le terme donné à l\'aide du premier terme et d\'une puissance de la raison, puis isole le premier terme par une division.',
          `$u(${n}) = u(0) \\times ${D(q)}^{${n}}$, avec $${D(q)}^{${n}} = ${D(pw(q, n))}$.`,
          `$u(${n}) = u(0) \\times ${D(q)}^{${n}} = ${D(pw(q, n))} \\times u(0)$. Donc $u(0) = ${I(un)} \\div ${D(pw(q, n))} = ${I(u0)}$.`
        );
      }
      const a = this.randChoice([2, 3, 5, 10]);
      const op = this.randInt(0, 2);
      let x; let y; let res; let tex; let calc;
      if (op === 0) {
        do { x = this.randChoice([0.5, 1.5, 2.5, 0.25, 0.75, 1.25, 1.75, 0.2, 0.8, 1.2, 1.6]); y = this.randChoice([0.5, 1.5, 0.25, 0.75, 1.75, 0.8, 1.8, 2.8, 0.4]); res = this._r(x + y); } while (!Number.isInteger(res) || res < 1 || res > (a === 10 ? 4 : a === 5 ? 3 : a === 3 ? 4 : 6));
        tex = `${a}^{${D(x)}} \\times ${a}^{${D(y)}}`;
        calc = `${a}^{${D(x)} + ${D(y)}} = ${a}^{${res}}`;
      } else if (op === 1) {
        do { x = this.randChoice([3.5, 4.5, 5.25, 2.75, 3.2, 4.6, 6.5, 2.5]); y = this.randChoice([0.5, 1.5, 2.5, 0.25, 0.75, 1.2, 1.6, 2.2]); res = this._r(x - y); } while (!Number.isInteger(res) || res < 1 || res > (a === 10 ? 4 : a === 5 ? 3 : a === 3 ? 4 : 6));
        tex = `\\frac{${a}^{${D(x)}}}{${a}^{${D(y)}}}`;
        calc = `${a}^{${D(x)} - ${D(y)}} = ${a}^{${res}}`;
      } else {
        do { x = this.randChoice([0.5, 1.5, 0.25, 0.75, 2.5, 1.25, 0.2, 0.4]); y = this.randChoice([2, 4, 6, 8, 5, 10]); res = this._r(x * y); } while (!Number.isInteger(res) || res < 1 || res > (a === 10 ? 4 : a === 5 ? 3 : a === 3 ? 4 : 6));
        tex = `\\left(${a}^{${D(x)}}\\right)^{${y}}`;
        calc = `${a}^{${D(x)} \\times ${y}} = ${a}^{${res}}`;
      }
      const ans = a ** res;
      const rule = op === 0 ? 'on additionne les exposants' : op === 1 ? 'on soustrait les exposants' : 'on multiplie les exposants';
      return this._xa([String(ans), this._VAL], T, 2, 'Propriétés des puissances',
        'Utiliser les propriétés algébriques de x ↦ aˣ',
        `Calculer, sans calculatrice, la valeur exacte de $${tex}$.`,
        `$${I(ans)}$`,
        [`$${I(a * res)}$`, `$${I(a ** (res + 1))}$`, `$${I(res)}$`, `$${I(a ** Math.max(1, res - 1))}$`],
        'Les propriétés des puissances à exposant entier restent valables pour des exposants décimaux : produit, quotient et puissance d\'une puissance.',
        `Pour ${op === 0 ? 'un produit de puissances de même base' : op === 1 ? 'un quotient de puissances de même base' : 'une puissance d\'une puissance'}, ${rule}.`,
        `$${tex} = ${calc} = ${I(ans)}$ (${rule}).`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const [m, n] = this.randChoice([[1.1, 2], [1.2, 2], [1.3, 2], [1.5, 2], [0.9, 2], [0.8, 2], [0.7, 2], [1.1, 3], [1.2, 3], [0.9, 3], [1.04, 2], [1.05, 2], [0.95, 2], [1.02, 2]]);
        const G = this._r(m ** n);
        const tg = this._r((G - 1) * 100);
        const tm = this._r((m - 1) * 100);
        const what = this.randChoice(['la fréquentation d\'un musée', 'le chiffre d\'affaires d\'une entreprise', 'le nombre d\'adhérents d\'un club', 'la population d\'une ville']);
        return this._xa([String(tm), this._TX], T, 3, 'Taux d\'évolution moyen',
          'Calculer un taux d\'évolution moyen',
          `En $${n}$ ans, ${what} a ${tg > 0 ? 'augmenté' : 'diminué'} de $${this._pct(Math.abs(tg), 4)}$. Quel est le taux d'évolution annuel moyen sur cette période ?`,
          `$${this._sg(tm)}$`,
          [`$${this._sg(this.isDecimal(tg / n, 2) ? this._r(tg / n) : this._r(tm * n))}$`, `$${this._sg(this._r(tm * 2))}$`, `$${this._sg(tg)}$`],
          'Le taux moyen est le taux constant qui, appliqué chaque année, donne la même évolution globale : on cherche le coefficient $q$ tel que $q^n$ soit égal au coefficient global, c\'est-à-dire sa puissance $\\frac{1}{n}$.',
          `Le coefficient global est $${D(G)}$ : cherche le nombre positif $q$ tel que $q^{${n}} = ${D(G)}$.`,
          `Le coefficient multiplicateur global est $1 ${tg > 0 ? '+' : '-'} ${D(Math.abs(this._r(G - 1)))} = ${D(G)}$. Le coefficient moyen $q$ vérifie $q^{${n}} = ${D(G)}$, donc $q = ${D(G)}^{\\frac{1}{${n}}} = ${D(m)}$ car $${D(m)}^{${n}} = ${D(G)}$. Le taux annuel moyen est $${this._sg(tm)}$ (et non $${this._sg(tg)} \\div ${n}$ : les taux successifs ne s'additionnent pas).`
        );
      }
      if (fam === 1) {
        const [b, n] = this.randChoice([[16, 2], [81, 2], [1.21, 2], [1.44, 2], [0.25, 2], [0.81, 2], [27, 3], [64, 3], [125, 3], [1000, 3], [0.008, 3], [1.331, 3], [16, 4], [81, 4], [625, 4], [32, 5], [1.69, 2], [0.64, 2]]);
        const r = this._r(b ** (1 / n));
        const ctxt = Math.random() < 0.5;
        return this._xa([this.decText(r, 6), this._VAL], T, 3, 'Exposant 1/n',
          'Utiliser la notation a^(1/n)',
          ctxt
            ? `Déterminer le nombre réel positif $x$ tel que $x^{${n}} = ${D(b)}$.`
            : `Calculer, sans calculatrice, la valeur exacte de $${D(b)}^{\\frac{1}{${n}}}$.`,
          `$${D(r)}$`,
          [`$${this.isDecimal(b / n, 4) ? D(this._r(b / n)) : D(this._r(r + 1))}$`, `$${D(pw(b, n))}$`, `$${D(this._r(r * 2))}$`],
          'Pour $a > 0$, le nombre $a^{\\frac{1}{n}}$ est l\'unique nombre positif dont la puissance $n$-ième vaut $a$.',
          `Cherche un nombre positif simple dont la puissance $${n}$ vaut $${D(b)}$.`,
          `$${D(r)}^{${n}} = ${D(b)}$ et $${D(r)} > 0$, donc ${ctxt ? `$x = ${D(b)}^{\\frac{1}{${n}}} = ${D(r)}$` : `$${D(b)}^{\\frac{1}{${n}}} = ${D(r)}$`}. Attention : ce n'est pas $${D(b)} \\div ${n}$.`
        );
      }
      if (fam === 2) {
        const kind = this.randChoice(['x2', 'x2', 'x3', 'half']);
        let u0; let S; let N;
        const q = kind === 'x2' ? 2 : kind === 'x3' ? 3 : 0.5;
        for (;;) {
          u0 = kind === 'half' ? this.randChoice([800, 1200, 1600, 2000, 3200, 5000, 6400]) : this.randChoice([50, 80, 100, 150, 200, 250, 300, 400, 500]);
          S = kind === 'half' ? this.randChoice([10, 20, 30, 40, 50, 75, 100, 150]) : this.randChoice([1000, 2000, 3000, 5000, 8000, 10000, 20000, 50000]);
          N = 0; while (kind === 'half' ? u0 * q ** N >= S : u0 * q ** N <= S) N++;
          const near = Math.min(...[N - 1, N].map((k) => Math.abs(u0 * q ** k - S) / S));
          if (N >= 3 && N <= 10 && near > 0.05) break;
        }
        const ctx = kind === 'half'
          ? { intro: `La masse d'une substance radioactive est divisée par $2$ chaque année. Au départ, elle vaut $${I(u0)}$ mg.`, ask: `Au bout de combien d'années complètes la masse sera-t-elle inférieure à $${I(S)}$ mg ?`, u: 'mg' }
          : kind === 'x3'
            ? { intro: `Une rumeur se propage : le nombre de personnes qui la connaissent est multiplié par $3$ chaque jour. Au départ, $${I(u0)}$ personnes la connaissent.`, ask: `Au bout de combien de jours plus de $${I(S)}$ personnes la connaîtront-elles ?`, u: 'personnes' }
            : { intro: `Une population de bactéries double toutes les heures. Au départ, elle compte $${I(u0)}$ bactéries.`, ask: `Au bout de combien d'heures la population dépassera-t-elle $${I(S)}$ bactéries ?`, u: 'bactéries' };
        const seq = [];
        for (let k = Math.max(0, N - 2); k <= N; k++) seq.push(`u(${k}) = ${I(this._r(u0 * q ** k))}`);
        return this._xa([String(N), ENT], T, 3, 'Seuil d\'une croissance exponentielle',
          'Déterminer un seuil par le calcul',
          `${ctx.intro} ${ctx.ask}`,
          `$${N}$`,
          [`$${N - 1}$`, `$${N + 1}$`, `$${N + 2}$`],
          'Modélise la situation par une suite géométrique (premier terme et raison), puis calcule les termes successifs jusqu\'à franchir le seuil.',
          `On a $u(n) = ${I(u0)} \\times ${D(q)}^n$ : calcule les termes de proche en proche.`,
          `$u(n) = ${I(u0)} \\times ${D(q)}^n$, suite ${kind === 'half' ? 'décroissante' : 'croissante'}. On calcule : $${seq.join('$, $')}$. Le seuil de $${I(S)}$ ${ctx.u} est franchi pour la première fois pour $n = ${N}$.`
        );
      }
      const [a, rt] = this.randChoice([[4, 2], [9, 3], [16, 4], [0.25, 0.5], [1.21, 1.1], [1.44, 1.2], [0.81, 0.9], [0.64, 0.8], [25, 5]]);
      const x0 = Number.isInteger(a) ? this.randChoice([0.5, 1.5, 2.5]) : this.randChoice([0.5, 1.5]);
      const P0 = this.randChoice([100, 200, 300, 500, 1000, 2000]);
      const ax = this._r(rt ** (2 * x0));
      const ans = this._r(P0 * ax);
      const isInt = Number.isInteger(this._r(ans * 100));
      if (!isInt) return this.gen_1TC6(3);
      const decomp = x0 === 0.5 ? `${D(a)}^{0{,}5} = ${D(rt)}` : `${D(a)}^{${D(x0)}} = ${D(a)}^{${D(x0 - 0.5)}} \\times ${D(a)}^{0{,}5} = ${D(pw(a, x0 - 0.5))} \\times ${D(rt)} = ${D(ax)}`;
      return this._xa([this.decText(ans, 6), this._VAL], T, 3, 'Image par x ↦ k·aˣ',
        'Calculer une image par une fonction exponentielle',
        `Une grandeur est modélisée, pour $x \\geqslant 0$, par $f(x) = ${I(P0)} \\times ${D(a)}^x$. Calculer, sans calculatrice, $f(${D(x0)})$.`,
        `$${I(ans)}$`,
        [`$${I(this._r(P0 * a * x0))}$`, `$${I(this._r(P0 * pw(a, Math.round(x0 + 0.5))))}$`, `$${I(this._r(P0 * pw(a, Math.round(x0 - 0.5)) ))}$`],
        'Décompose l\'exposant en une partie entière et $0{,}5$, puis utilise $a^{x+y} = a^x \\times a^y$ ; $a^{0{,}5}$ est le nombre positif dont le carré vaut $a$.',
        `$${D(a)}^{0{,}5} = ${D(rt)}$ car $${D(rt)}^2 = ${D(a)}$.`,
        `$${decomp}$, donc $f(${D(x0)}) = ${I(P0)} \\times ${D(ax)} = ${I(ans)}$.`
      );
    }
    const fam = this.randInt(0, 3);
    if (fam === 0) {
      const [t, n] = this.randChoice([[10, 2], [10, 3], [20, 2], [20, 3], [50, 2], [5, 2], [30, 2]]);
      const P0 = this.randChoice([1000, 2000, 5000, 10000, 4000]);
      const q = 1 + t / 100;
      const lin = this._r(P0 + n * P0 * t / 100);
      const ex = this._r(P0 * q ** n);
      const ans = this._r(ex - lin);
      const what = this.randChoice([['une population', 'individus'], ['le nombre d\'abonnés d\'une plateforme', 'abonnés'], ['la production d\'une usine', 'pièces']]);
      return this._xa([this.decText(ans, 6), this._VAL], T, 4, 'Linéaire ou exponentiel',
        'Comparer une croissance linéaire et une croissance exponentielle',
        `Au départ, ${what[0]} vaut $${I(P0)}$ ${what[1]}. Modèle A : elle augmente de $${I(this._r(P0 * t / 100))}$ ${what[1]} chaque année. Modèle B : elle augmente de $${t}\\,\\%$ chaque année. Au bout de $${n}$ ans, de combien la valeur donnée par le modèle B dépasse-t-elle celle du modèle A ?`,
        `$${I(ans)}$`,
        [`$0$`, `$${I(this._r(ex - P0))}$`, `$${I(this._r(P0 * q ** (n - 1) * t / 100))}$`],
        'Le modèle A est une suite arithmétique, le modèle B une suite géométrique ; calcule les deux valeurs au même rang puis compare-les.',
        `Modèle A : $a(n) = ${I(P0)} + ${I(this._r(P0 * t / 100))}n$ ; modèle B : $b(n) = ${I(P0)} \\times ${D(q)}^n$.`,
        `Modèle A (arithmétique) : $a(${n}) = ${I(P0)} + ${n} \\times ${I(this._r(P0 * t / 100))} = ${I(lin)}$. Modèle B (géométrique) : $b(${n}) = ${I(P0)} \\times ${D(q)}^{${n}} = ${I(P0)} \\times ${D(pw(q, n))} = ${I(ex)}$. Écart : $${I(ex)} - ${I(lin)} = ${I(ans)}$. Les deux modèles coïncident la première année, puis le modèle exponentiel prend l'avantage.`
      );
    }
    if (fam === 1) {
      const [m, n] = this.randChoice([[1.1, 2], [1.2, 2], [1.5, 2], [0.9, 2], [0.8, 2], [1.1, 3], [1.2, 3], [1.3, 2]]);
      let V0; let Vn; let ans;
      do { V0 = this.randChoice([1000, 2000, 5000, 10000, 2500, 4000, 8000, 20000]); Vn = this._r(V0 * m ** n); ans = this._r(Vn * m); } while (!Number.isInteger(ans));
      const yr = this.randChoice([2022, 2023, 2024]);
      return this._xa([this.decText(ans, 6), this._VAL], T, 4, 'Taux moyen et prévision',
        'Utiliser un taux moyen pour faire une prévision',
        `Une association comptait $${I(V0)}$ donateurs en ${yr} et $${I(Vn)}$ en ${yr + n}. On suppose que le nombre de donateurs évolue chaque année selon le même taux, égal au taux annuel moyen de cette période. Combien de donateurs peut-on prévoir en ${yr + n + 1} ?`,
        `$${I(ans)}$`,
        [`$${I(Math.round(Vn + (Vn - V0) / n))}$`, `$${I(Math.round(Vn * m ** n))}$`, `$${I(Math.round(Vn * (1 + (m ** n - 1) / n)))}$`],
        'Calcule le coefficient global sur la période, puis le coefficient moyen annuel (puissance $\\frac{1}{n}$) ; applique-le une fois de plus.',
        `Le coefficient global est $${I(Vn)} \\div ${I(V0)} = ${D(this._r(m ** n))}$, sur $${n}$ ans.`,
        `Coefficient global : $${I(Vn)} \\div ${I(V0)} = ${D(this._r(m ** n))}$. Coefficient moyen : $q = ${D(this._r(m ** n))}^{\\frac{1}{${n}}} = ${D(m)}$ car $${D(m)}^{${n}} = ${D(this._r(m ** n))}$ (taux moyen $${this._sg(this._r((m - 1) * 100))}$). Prévision pour ${yr + n + 1} : $${I(Vn)} \\times ${D(m)} = ${I(ans)}$ donateurs.`
      );
    }
    if (fam === 2) {
      const T0 = this.randChoice([3, 4, 5, 6, 8, 12]);
      const k = this.randInt(2, 5);
      const m0 = this.randChoice([80, 160, 240, 320, 400, 640, 800]);
      const mk = this._r(m0 / 2 ** k);
      if (!Number.isInteger(mk * 100)) return this.gen_1TC6(4);
      return this._xa([String(k * T0), ENT], T, 4, 'Demi-vie',
        'Modéliser une décroissance exponentielle',
        `Dans le sang, la quantité d'un médicament est divisée par $2$ toutes les $${T0}$ heures. On en injecte $${m0}$ mg. On admet que la quantité, en mg, au bout de $t$ heures est $m(t) = ${m0} \\times 0{,}5^{\\frac{t}{${T0}}}$. Au bout de combien d'heures reste-t-il $${D(mk)}$ mg ?`,
        `$${k * T0}$`,
        [`$${k}$`, `$${(k + 1) * T0}$`, `$${this._r(m0 / mk) * T0 === k * T0 ? (k - 1) * T0 : this._r(m0 / mk) * T0}$`],
        'Cherche combien de fois il faut diviser par $2$ la quantité initiale pour obtenir la quantité demandée ; chaque division correspond à une même durée.',
        `$${m0} \\div ${D(mk)} = ${2 ** k}$ : écris ce nombre comme une puissance de $2$.`,
        `$\\frac{${m0}}{${D(mk)}} = ${2 ** k} = 2^{${k}}$ : la quantité a été divisée $${k}$ fois par $2$, soit $\\frac{t}{${T0}} = ${k}$. Donc $t = ${k} \\times ${T0} = ${k * T0}$ heures. Vérification : $m(${k * T0}) = ${m0} \\times 0{,}5^{${k}} = ${D(mk)}$.`
      );
    }
    const PAIRS = [[1.6, 0.9, 1.2], [1.8, 0.8, 1.2], [1.5, 0.96, 1.2], [2, 0.72, 1.2], [1.25, 1.8, 1.5], [2.5, 0.9, 1.5], [0.5, 0.98, 0.7], [0.8, 0.45, 0.6], [0.9, 0.4, 0.6], [0.75, 1.08, 0.9], [0.6, 1.35, 0.9], [0.5, 1.62, 0.9]];
    let [q1, q2, m] = this.randChoice(PAIRS);
    if (Math.random() < 0.5) [q1, q2] = [q2, q1];
    const t1 = this._r((q1 - 1) * 100); const t2 = this._r((q2 - 1) * 100); const tm = this._r((m - 1) * 100);
    const G = this._r(q1 * q2);
    const ev = (t) => (t > 0 ? `augmenté de $${t}\\,\\%$` : `baisé de $${-t}\\,\\%$`).replace('baisé', 'baissé');
    return this._xa([String(tm), this._TX], T, 4, 'Évolutions successives et taux moyen',
      'Calculer un taux d\'évolution moyen',
      `Le prix d'une matière première a ${ev(t1)} la première année, puis ${ev(t2)} la deuxième année. Quel est le taux d'évolution annuel moyen sur ces deux années ?`,
      `$${this._sg(tm)}$`,
      [`$${this._sg(this._r((t1 + t2) / 2))}$`, `$${this._sg(this._r((G - 1) * 100))}$`, `$${this._sg(-tm)}$`],
      'Multiplie les coefficients multiplicateurs pour obtenir le coefficient global, puis cherche le coefficient moyen $q$ tel que $q^2$ soit égal au coefficient global.',
      `Coefficient global : $${D(q1)} \\times ${D(q2)}$.`,
      `Coefficient global : $${D(q1)} \\times ${D(q2)} = ${D(G)}$. Le coefficient moyen vérifie $q^2 = ${D(G)}$, donc $q = ${D(G)}^{0{,}5} = ${D(m)}$ car $${D(m)}^2 = ${D(G)}$. Le taux annuel moyen est $${this._sg(tm)}$ (et non la moyenne des deux taux, $${this._sg(this._r((t1 + t2) / 2))}$).`
    );
  },
_g4r2(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; },
_g4SeqFig(pts, dy) {
    const N = pts.length - 1;
    const ymax = Math.max(...pts.map((q) => q[1]));
    const rows = Math.max(4, Math.ceil(ymax / dy) + 1);
    const label = `Points (n ; u(n)) représentant les premiers termes d'une suite u. Axe des abscisses (n) gradué de 1 en 1 ; axe des ordonnées (u(n)) gradué de ${dy} en ${dy} à partir de 0. Points : ${this._g4Pts(pts)}.`;
    return this._g4Plot({ x0: 0, x1: N + 1, dx: 1, y0: 0, y1: rows * dy, dy, ly: rows > 9 ? 2 : 1, nx: 'n', ny: 'u(n)', label },
      (X, Y) => pts.map(([x, y]) => this._g4Dot(X, Y, x, y)).join(''));
  },
_g4LinData(upOnly) {
    const dy = this.randChoice([1, 2, 5, 10]);
    const rk = this.randChoice(upOnly ? [1, 2, 3] : [-3, -2, -1, 1, 2, 3]);
    const u0k = rk > 0 ? this.randInt(1, 16 - 5 * rk) : this.randInt(-5 * rk, 16);
    const pts = [0, 1, 2, 3, 4, 5].map((n) => [n, (u0k + n * rk) * dy]);
    return { dy, r: rk * dy, u0: u0k * dy, pts };
  },
_g4GeoData(N) {
    const k = this.randInt(1, 5);
    const q = Math.random() < 0.6 ? 2 : 0.5;
    const pts = [];
    for (let n = 0; n <= N; n++) pts.push([n, q === 2 ? k * 2 ** n : k * 2 ** (N - n)]);
    return { dy: k, q, u0: pts[0][1], pts };
  },
_g4SeqIntro(kind) { return `Les points ci-dessous représentent les premiers termes d'une suite ${kind}$u$ : le point d'abscisse $n$ a pour ordonnée $u(n)$.`; },
_g4Nature(ch, tier) {
    const D = (v) => this.dec(v, 4);
    const lin = Math.random() < 0.5;
    const S = lin ? this._g4LinData(true) : this._g4GeoData(4);
    const { pts, dy } = S;
    const add = (v) => `Linéaire : on ${v >= 0 ? 'ajoute' : 'retire'} $${D(Math.abs(v))}$ d'un terme au suivant.`;
    const mul = (v) => `Exponentielle : on multiplie par $${D(v)}$ d'un terme au suivant.`;
    const d1 = pts[1][1] - pts[0][1];
    let ans; let wr;
    if (lin) {
      const ratio = pts[0][1] && this._g4r2(pts[1][1] / pts[0][1]) ? this._r(pts[1][1] / pts[0][1]) : 2;
      ans = add(S.r);
      wr = [mul(ratio === 1 ? 2 : ratio), mul(S.r), add(2 * S.r), add(pts[0][1]), mul(2)];
    } else {
      ans = mul(S.q);
      wr = [add(d1), mul(S.q === 2 ? 3 : 2), add(pts[0][1]), mul(S.q === 2 ? 0.5 : 4), add(-d1)];
    }
    const u = pts.map((q) => q[1]);
    return this._xa('keep', ch, tier, 'Nature d\'une croissance lue sur un graphique',
      'Distinguer graphiquement une croissance linéaire d\'une croissance exponentielle',
      `${this._g4SeqIntro('')}\n${this._g4SeqFig(pts, dy)}Quelle est la nature de l'évolution représentée ?`,
      ans,
      this._g4d(ans, wr),
      'Une évolution est linéaire si l\'on ajoute toujours la même quantité d\'un terme au suivant (points alignés), exponentielle si l\'on multiplie toujours par le même nombre.',
      'Lis les premiers termes $u(0)$, $u(1)$, $u(2)$, puis compare les différences $u(n+1) - u(n)$ et les quotients $\\frac{u(n+1)}{u(n)}$.',
      lin
        ? `On lit $u(0) = ${u[0]}$, $u(1) = ${u[1]}$, $u(2) = ${u[2]}$, $u(3) = ${u[3]}$… Les différences valent toujours $${S.r}$ : les points sont alignés, l'évolution est linéaire (suite arithmétique de raison $${S.r}$).`
        : `On lit $u(0) = ${u[0]}$, $u(1) = ${u[1]}$, $u(2) = ${u[2]}$, $u(3) = ${u[3]}$… Les différences ne sont pas constantes ($${u[1] - u[0]}$, puis $${u[2] - u[1]}$), mais les quotients valent toujours $${D(S.q)}$ : l'évolution est exponentielle (suite géométrique de raison $${D(S.q)}$).`
    );
  },
_g4GeoNext(ch, tier) {
    const D = (v) => this.dec(v, 4);
    const N = this.randChoice([3, 4]);
    const { pts, dy, q } = this._g4GeoData(N);
    const u = pts.map((w) => w[1]);
    const v = this._r(u[N] * q);
    const ans = `$${D(v)}$`;
    return this._xa([this.decText(v), this._VAL], ch, tier, 'Prolonger une croissance exponentielle',
      'Lire les termes d\'une suite géométrique sur un graphique et prévoir le terme suivant',
      `${this._g4SeqIntro('géométrique ')}\n${this._g4SeqFig(pts, dy)}Calculer $u(${N + 1})$.`,
      ans,
      this._g4d(ans, [u[N] + (u[N] - u[N - 1]), this._r(u[N] * q * q), u[N], this._r(u[N] / q), this._r(u[N] + q)].map((w) => `$${D(w)}$`)),
      'Dans une suite géométrique, on passe d\'un terme au suivant en multipliant toujours par la raison $q = \\frac{u(n+1)}{u(n)}$.',
      `Lis $u(0)$ et $u(1)$ (graduations de $${dy}$ en $${dy}$), puis calcule le quotient $\\frac{u(1)}{u(0)}$.`,
      `On lit $u(0) = ${u[0]}$ et $u(1) = ${u[1]}$, donc $q = \\frac{${u[1]}}{${u[0]}} = ${D(q)}$ (on vérifie : $u(2) = ${u[2]}$…). Le dernier point représenté est $u(${N}) = ${u[N]}$, donc $u(${N + 1}) = ${u[N]} \\times ${D(q)} = ${D(v)}$.`
    );
  }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1TC6': { 1: ['_g4Nature'], 2: ['_g4GeoNext'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC6() {
      const t = pick([10, 20, 30, 40, 50]), k = r4((1 + t / 100) ** 2), T = r4((k - 1) * 100);
      return {
        type: 'relations', sujet: 'taux d\'évolution moyen', intro: `Une population augmente de $${dec(T)}\\,\\%$ en deux ans. ${nom()} cherche le taux annuel moyen $t$, en pourcentage.`, fausse: 2, v: { t },
        lignes: [{ t: `Le coefficient global est $1 + ${fr(dec(T), 100)} = ${dec(k)}$.`, c: `1+${T}/100 = ${k}` }, { t: `Il y a deux ans, donc $t = ${dec(T)} \\div 2$.`, c: `t = ${T}/2` }, `$t = ${dec(T / 2)}$`],
        pourquoi: 'Les hausses se **multiplient** d\'une année sur l\'autre : on ne partage pas le pourcentage en deux.',
        correction: `Le coefficient annuel est $\\sqrt{${dec(k)}} = ${dec(1 + t / 100)}$, donc $t = ${t}$.`,
        demande: 'Combien vaut $t$ ?', reponse: t, cible: 't',
        indice: 'Applique deux fois de suite le taux trouvé à $100$ habitants.', indice2: 'Quel nombre, multiplié par lui-même, donne le coefficient global ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC6"] = "311812";
