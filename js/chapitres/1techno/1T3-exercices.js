// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_pct(x, d = 2) { return `${this.dec(x, d)}\\,\\%`; },
_1T3_sub(a, b, c, k) {
    const parts = [];
    const push = (v, body) => { if (v) parts.push({ neg: v < 0, txt: body(Math.abs(v)) }); };
    push(a, (v) => (v === 1 ? `${k}^2` : `${v} \\times ${k}^2`));
    push(b, (v) => (v === 1 ? `${k}` : `${v} \\times ${k}`));
    push(c, (v) => `${v}`);
    return parts.map((p, i) => (i === 0 ? (p.neg ? '-' : '') + p.txt : `${p.neg ? '-' : '+'} ${p.txt}`)).join(' ');
  },
_1T3_terms(L) { return L.map((x) => `$${this.dec(x, 4)}$`).join(', '); },
gen_1T3(tier) {
    const T = '1T3';
    const N = (x) => this.dec(x, 4);
    const I = (x) => this._int(x);
    const P = (x) => this._pct(x);
    const VAL = this._VAL;
    const RNG = 'Saisir le rang (un entier naturel).';
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const u0 = this.randInt(-10, 20);
        const r = this.randNonZero(-6, 9);
        const k = this.randInt(4, 15);
        const res = u0 + k * r;
        return this._xa([String(res), VAL], T, 1, 'Terme d\'une suite arithmétique',
          'Calculer un terme d\'une suite arithmétique',
          `$(u_n)$ est la suite arithmétique de premier terme $u_0 = ${u0}$ et de raison $${r}$. Calculer $u_{${k}}$.`,
          `$${res}$`,
          [`$${u0 + (k - 1) * r}$`, `$${u0 + (k + 1) * r}$`, `$${u0 * k + r === res ? res + 2 : u0 * k + r}$`],
          'Pour une suite arithmétique de raison $r$ : $u_n = u_0 + n \\times r$.',
          `Ici $u_{${k}} = ${u0} + ${k} \\times ${r < 0 ? `(${r})` : r}$.`,
          `$u_{${k}} = u_0 + ${k} \\times r = ${u0} + ${k} \\times ${r < 0 ? `(${r})` : r} = ${u0} ${k * r < 0 ? '-' : '+'} ${Math.abs(k * r)} = ${res}$.`
        );
      }
      if (fam === 1) {
        const half = Math.random() < 0.3;
        const q = half ? 0.5 : this.randChoice([2, 3]);
        const k = half ? this.randInt(2, 5) : q === 2 ? this.randInt(3, 7) : this.randInt(2, 5);
        const u0 = half ? this.randChoice([64, 96, 160, 320, 480]) : this.randChoice([1, 2, 3, 5, 10]);
        const res = u0 * q ** k;
        return this._xa([this.decText(res), VAL], T, 1, 'Terme d\'une suite géométrique',
          'Calculer un terme d\'une suite géométrique',
          `$(u_n)$ est la suite géométrique de premier terme $u_0 = ${u0}$ et de raison $${N(q)}$. Calculer $u_{${k}}$.`,
          `$${N(res)}$`,
          [`$${N(u0 * q ** (k - 1))}$`, `$${N(u0 + k * q)}$`, `$${N(u0 * q * k)}$`],
          'Pour une suite géométrique de raison $q$ : $u_n = u_0 \\times q^n$.',
          `Ici $u_{${k}} = ${u0} \\times ${N(q)}^{${k}}$.`,
          `$u_{${k}} = u_0 \\times q^{${k}} = ${u0} \\times ${N(q)}^{${k}} = ${u0} \\times ${N(q ** k)} = ${N(res)}$.`
        );
      }
      if (Math.random() < 0.5) {
        const a = this.randChoice([2, 3, -1, -2]);
        const b = this.randNonZero(-5, 5);
        const u0 = this.randInt(-3, 4);
        const u1 = a * u0 + b; const u2 = a * u1 + b; const u3 = a * u2 + b;
        const k = this.randChoice([2, 3]);
        const res = k === 2 ? u2 : u3;
        const bt = `${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
        return this._xa([String(res), VAL], T, 1, 'Suite définie par récurrence',
          'Calculer les termes d\'une suite définie par récurrence',
          `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${a === -1 ? '-' : a}u_n ${bt}$. Calculer $u_{${k}}$.`,
          `$${res}$`,
          [`$${k === 2 ? u1 : u2}$`, `$${k === 2 ? u3 : u3 + a}$`, `$${a * k + b === res ? res + 1 : a * k + b}$`],
          'Une relation de récurrence donne chaque terme à partir du précédent : on calcule les termes un par un, à partir du premier.',
          `Commence par $u_1 = ${a} \\times (${u0}) ${bt}$.`,
          `$u_1 = ${a} \\times (${u0}) ${bt} = ${u1}$ ; $u_2 = ${a} \\times (${u1}) ${bt} = ${u2}$${k === 3 ? ` ; $u_3 = ${a} \\times (${u2}) ${bt} = ${u3}$` : ''}. Donc $u_{${k}} = ${res}$.`
        );
      }
      const a = this.randNonZero(-3, 3); const b = this.randInt(-6, 6); const c = this.randNonZero(-9, 9);
      const k = this.randInt(2, 8);
      const res = a * k * k + b * k + c;
      const ex = this.poly([[a, 'n^2'], [b, 'n'], [c, '']]);
      return this._xa([String(res), VAL], T, 1, 'Suite définie explicitement',
        'Calculer un terme d\'une suite définie explicitement',
        `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${ex}$. Calculer $u_{${k}}$.`,
        `$${res}$`,
        [`$${a * 2 * k + b * k + c}$`, `$${a * (k - 1) ** 2 + b * (k - 1) + c}$`, `$${res + 2 * a * k + a + b}$`],
        'Lorsque $u_n$ est donné en fonction de $n$, on obtient un terme en remplaçant $n$ par son rang, comme pour l\'image d\'un nombre par une fonction.',
        `Remplace $n$ par $${k}$ dans l'expression : calcule d'abord le carré, puis les produits.`,
        `$u_{${k}} = ${this._1T3_sub(a, b, c, k)} = ${res}$.`
      );
    }
    if (tier === 2) {
      if (fam === 0) {
        const kind = this.randChoice(['ar', 'geo', 'ni', 'ni2']);
        let L; let ans;
        const QF = (x, y) => (y === 0 ? 'Infinity' : this.isDecimal(x / y, 2) ? N(x / y) : this.frac(x, y));
        const r = this.randNonZero(-7, 9);
        const q = this.randChoice([2, 3, 0.5]);
        if (kind === 'ar') { const a = this.randInt(-5, 20); L = [0, 1, 2, 3].map((i) => a + i * r); ans = `arithmétique de raison $${r}$`; }
        else if (kind === 'geo') { const a = q === 0.5 ? this.randChoice([16, 48, 80, 112]) : this.randChoice([1, 2, 3, 5]); L = [0, 1, 2, 3].map((i) => a * q ** i); ans = `géométrique de raison $${N(q)}$`; }
        else if (kind === 'ni') { const a = this.randInt(1, 5); L = [0, 1, 2, 3].map((i) => (a + i) ** 2); ans = 'ni arithmétique ni géométrique'; }
        else { const a = this.randInt(1, 9); const d = this.randInt(1, 4); L = [a, a + d, a + 3 * d, a + 6 * d]; ans = 'ni arithmétique ni géométrique'; }
        const wr = [
          `arithmétique de raison $${L[1] - L[0]}$`,
          `géométrique de raison $${QF(L[1], L[0])}$`,
          'ni arithmétique ni géométrique',
          `arithmétique de raison $${L[0]}$`,
          `géométrique de raison $${N(L[0])}$`,
        `arithmétique de raison $${(L[1] - L[0]) + 1}$`
        ].filter((x, i, arr) => x !== ans && arr.indexOf(x) === i && !/Infinity|NaN/.test(x));
        const diffs = L.slice(1).map((x, i) => x - L[i]);
        const quots = L.slice(1).map((x, i) => (L[i] !== 0 ? QF(x, L[i]) : '?'));
        const expl = kind === 'ar' ? `Les différences entre termes consécutifs valent toutes $${r}$ : on passe d'un terme au suivant en ajoutant $${r}$. Les premiers termes sont ceux d'une suite arithmétique de raison $${r}$.`
          : kind === 'geo' ? `Les quotients de termes consécutifs valent tous $${N(q)}$ : on passe d'un terme au suivant en multipliant par $${N(q)}$. Les premiers termes sont ceux d'une suite géométrique de raison $${N(q)}$.`
            : `Les différences successives valent ${diffs.map((x) => `$${x}$`).join(', ')} : elles ne sont pas constantes, donc la suite n'est pas arithmétique. Les quotients successifs valent ${quots.map((x) => `$${x}$`).join(', ')} : ils ne sont pas constants non plus, donc elle n'est pas géométrique.`;
        return this._xa('keep', T, 2, 'Reconnaître une suite',
          'Reconnaître une suite arithmétique ou géométrique',
          `Les quatre premiers termes d'une suite $(u_n)$ sont ${this._1T3_terms(L)}. D'après ces termes, quelle est la nature de la suite ?`,
          ans,
          wr.slice(0, 3),
          'Une suite est arithmétique lorsque la différence entre deux termes consécutifs est constante, géométrique lorsque leur quotient est constant.',
          'Calcule $u_1 - u_0$, $u_2 - u_1$ et $u_3 - u_2$, puis, si besoin, les quotients $\\frac{u_1}{u_0}$, $\\frac{u_2}{u_1}$ et $\\frac{u_3}{u_2}$.',
          expl
        );
      }
      if (fam === 1) {
        if (Math.random() < 0.5) {
          const r = this.randNonZero(-8, 9);
          const p = this.randInt(1, 6); const m = p + this.randInt(2, 6);
          const up = this.randInt(-20, 40);
          const um = up + (m - p) * r;
          return this._xa([String(r), VAL], T, 2, 'Raison d\'une suite arithmétique',
            'Déterminer la raison d\'une suite arithmétique',
            `$(u_n)$ est une suite arithmétique telle que $u_{${p}} = ${up}$ et $u_{${m}} = ${um}$. Quelle est sa raison ?`,
            `$${r}$`,
            [`$${um - up}$`, `$${-r}$`, `$${r + 1}$`],
            'Entre deux rangs, une suite arithmétique augmente d\'autant de fois la raison qu\'il y a de pas : $u_m - u_p = (m - p) \\times r$.',
            `Il y a $${m} - ${p} = ${m - p}$ pas entre les deux termes donnés.`,
            `$u_{${m}} - u_{${p}} = (${m} - ${p}) \\times r$, donc $${um} - (${up}) = ${m - p}r$, soit $${um - up} = ${m - p}r$ et $r = ${r}$.`
          );
        }
        const q = this.randChoice([2, 3, 4, 5]);
        const u0 = this.randChoice([1, 2, 3, 4, 5, 6]);
        const u2 = u0 * q * q;
        return this._xa([String(q), VAL], T, 2, 'Raison d\'une suite géométrique',
          'Déterminer la raison d\'une suite géométrique',
          `$(u_n)$ est une suite géométrique de raison $q > 0$ telle que $u_0 = ${u0}$ et $u_2 = ${u2}$. Quelle est sa raison ?`,
          `$${q}$`,
          [`$${q * q}$`, `$${2 * q}$`, `$${q + 1}$`],
          'Pour une suite géométrique : $u_2 = u_0 \\times q^2$.',
          `On obtient $q^2 = ${u2} \\div ${u0}$.`,
          `$u_2 = u_0 \\times q^2$, donc $q^2 = ${u2} \\div ${u0} = ${q * q}$. Comme $q > 0$, $q = ${q}$.`
        );
      }
      const v = this.randInt(0, 2);
      const opts = ['strictement croissante', 'strictement décroissante', 'constante', 'ni croissante ni décroissante'];
      if (v === 0) {
        const a = this.randInt(-20, 30); const r = this.randNonZero(-9, 9);
        const ans = r > 0 ? opts[0] : opts[1];
        return this._xa('keep', T, 2, 'Variations d\'une suite arithmétique',
          'Déterminer le sens de variation d\'une suite arithmétique',
          `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${a} ${r < 0 ? '-' : '+'} ${Math.abs(r) === 1 ? '' : Math.abs(r)}n$. Quel est son sens de variation ?`,
          ans,
          opts.filter((x) => x !== ans),
          'Une suite arithmétique est croissante si sa raison est positive et décroissante si sa raison est négative.',
          'Écris $u_n$ sous la forme $u_0 + nr$ et repère la raison $r$.',
          `$(u_n)$ est arithmétique de raison $${r}$ ($u_{n+1} - u_n = ${r}$ pour tout $n$). La raison est ${r > 0 ? 'strictement positive' : 'strictement négative'}, donc la suite est ${ans}.`
        );
      }
      const q = this.randChoice([0.2, 0.5, 0.8, 0.9, 1.05, 1.2, 1.5, 2, 3]);
      const u0 = this.randChoice([2, 5, 10, 20, 100]);
      const ans = q > 1 ? opts[0] : opts[1];
      const st = v === 1
        ? `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${N(q)}u_n$.`
        : `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${u0} \\times ${N(q)}^n$.`;
      return this._xa('keep', T, 2, 'Variations d\'une suite géométrique',
        'Déterminer le sens de variation d\'une suite géométrique',
        `${st} Quel est son sens de variation ?`,
        ans,
        opts.filter((x) => x !== ans),
        'Une suite géométrique de premier terme strictement positif est croissante si sa raison est supérieure à $1$ et décroissante si sa raison est comprise entre $0$ et $1$.',
        'Repère le premier terme et la raison, puis compare la raison à $1$.',
        `$(u_n)$ est géométrique de premier terme $u_0 = ${u0} > 0$ et de raison $${N(q)}$. Comme $${N(q)} ${q > 1 ? '> 1' : '< 1'}$, chaque terme est ${q > 1 ? 'plus grand' : 'plus petit'} que le précédent : la suite est ${ans}.`
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        const up = Math.random() < 0.5;
        if (up) {
          const u0 = this.randChoice([150, 200, 250, 300, 400]);
          const r = this.randChoice([12, 15, 18, 20, 25, 30, 35, 40]);
          const S = u0 + r * this.randInt(6, 20) + this.randInt(1, r - 1);
          const n = Math.floor((S - u0) / r) + 1;
          return this._xa([String(n), RNG], T, 3, 'Seuil d\'une suite arithmétique',
            'Déterminer un seuil pour une suite arithmétique',
            `Une salle de concert compte $${u0}$ abonnés en 2025, et le nombre d'abonnés augmente de $${r}$ chaque année. On note $u_n$ le nombre d'abonnés en $2025 + n$. À partir de quel rang $n$ le nombre d'abonnés dépasse-t-il $${S}$ ?`,
            `$${n}$`,
            [`$${n - 1}$`, `$${n + 1}$`, `$${2025 + n}$`],
            'La suite est arithmétique : on écrit $u_n$ en fonction de $n$, puis on résout l\'inéquation $u_n > S$ dans les entiers naturels.',
            `$u_n = ${u0} + ${r}n$ ; résous $${u0} + ${r}n > ${S}$.`,
            `$u_n = ${u0} + ${r}n$. $${u0} + ${r}n > ${S}$ équivaut à $${r}n > ${S - u0}$, soit $n > \\frac{${S - u0}}{${r}} \\approx ${N(Math.floor((S - u0) / r * 100) / 100)}$. Le plus petit entier qui convient est $n = ${n}$ : $u_{${n - 1}} = ${u0 + (n - 1) * r}$ et $u_{${n}} = ${u0 + n * r}$. Le seuil est dépassé en $${2025 + n}$.`
          );
        }
        const u0 = this.randChoice([800, 1000, 1200, 1500]);
        const r = this.randChoice([35, 45, 55, 60, 70, 80]);
        const S = u0 - r * this.randInt(5, 12) - this.randInt(1, r - 1);
        const n = Math.floor((u0 - S) / r) + 1;
        return this._xa([String(n), RNG], T, 3, 'Seuil d\'une suite arithmétique décroissante',
          'Déterminer un seuil pour une suite arithmétique',
          `Une réserve d'eau contient $${I(u0)}$ m³ au début de l'été et perd $${r}$ m³ chaque semaine. On note $u_n$ le volume, en m³, au bout de $n$ semaines. Au bout de combien de semaines le volume devient-il strictement inférieur à $${I(S)}$ m³ ?`,
          `$${n}$`,
          [`$${n - 1}$`, `$${n + 1}$`, `$${u0 - n * r}$`],
          'La suite est arithmétique de raison négative : on écrit $u_n$ en fonction de $n$ et l\'on résout l\'inéquation dans les entiers naturels.',
          `$u_n = ${I(u0)} - ${r}n$ ; résous $${I(u0)} - ${r}n < ${I(S)}$.`,
          `$${I(u0)} - ${r}n < ${I(S)}$ équivaut à $${r}n > ${u0 - S}$, soit $n > \\frac{${u0 - S}}{${r}} \\approx ${N(Math.floor((u0 - S) / r * 100) / 100)}$. Donc $n = ${n}$ : $u_{${n - 1}} = ${I(u0 - (n - 1) * r)}$ et $u_{${n}} = ${I(u0 - n * r)}$.`
        );
      }
      if (fam === 1) {
        const [t, n, V0] = this.randChoice([[10, 2, 5000], [10, 3, 2000], [20, 2, 1500], [20, 3, 2500], [5, 2, 4000], [-10, 2, 3000], [-20, 2, 2500], [-20, 3, 5000], [50, 2, 400], [-50, 3, 1600], [30, 2, 1000], [-30, 2, 2000], [10, 3, 5000]]);
        const q = 1 + t / 100;
        const res = this._r(V0 * q ** n);
        const [what, unit] = this.randChoice([['La production annuelle d\'une usine de panneaux solaires', 'panneaux'], ['Le nombre d\'abonnés d\'une plateforme de covoiturage', 'abonnés'], ['La quantité de déchets collectés par une commune', 'tonnes']]);
        return this._xa([this.decText(res), VAL], T, 3, 'Évolution à taux constant',
          'Modéliser une évolution à taux constant par une suite géométrique',
          `${what} est de $${I(V0)}$ ${unit} l'année $0$ et ${t > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t))}$ par an. On note $u_n$ cette quantité l'année $n$. Calculer $u_{${n}}$.`,
          `$${I(res)}$`,
          [`$${I(this._r(V0 * (1 + n * t / 100)))}$`, `$${I(this._r(V0 * q ** (n - 1)))}$`, `$${I(this._r(V0 * q ** (n + 1)))}$`],
          `${t > 0 ? 'Augmenter' : 'Diminuer'} de $t\\,\\%$ chaque année revient à multiplier par le même coefficient : la suite est géométrique.`,
          `La raison vaut $q = ${N(q)}$ et $u_0 = ${I(V0)}$.`,
          `$(u_n)$ est géométrique de raison $q = 1 ${t > 0 ? '+' : '-'} ${N(Math.abs(t) / 100)} = ${N(q)}$, donc $u_{${n}} = ${I(V0)} \\times ${N(q)}^{${n}} = ${I(V0)} \\times ${N(this._r(q ** n))} = ${I(res)}$ ${unit}. On ne trouve pas $${I(this._r(V0 * (1 + n * t / 100)))}$ : les pourcentages ne s'additionnent pas.`
        );
      }
      if (Math.random() < 0.5) {
        const a = this.randNonZero(-7, 7); const b = this.randInt(-9, 15);
        const ans = `arithmétique de raison $${a}$`;
        const ex = `${a === 1 ? '' : a === -1 ? '-' : a}n${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}`;
        return this._xa('keep', T, 3, 'Démontrer qu\'une suite est arithmétique',
          'Démontrer la nature d\'une suite',
          `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${ex}$. Que peut-on affirmer ?`,
          ans,
          [`arithmétique de raison $${b === a ? a + 1 : b}$`, `géométrique de raison $${a === 1 || a === 0 ? 2 : a}$`, 'ni arithmétique ni géométrique'],
          'Pour démontrer qu\'une suite est arithmétique, on calcule $u_{n+1} - u_n$ et l\'on vérifie que cette différence ne dépend pas de $n$.',
          `Écris $u_{n+1} = ${a === 1 ? '' : a === -1 ? '-' : a}(n + 1)${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}$ puis calcule la différence avec $u_n$.`,
          `Pour tout entier naturel $n$ : $u_{n+1} - u_n = ${a === 1 ? '' : a === -1 ? '-' : a}(n + 1)${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''} - (${ex}) = ${a}$. La différence est constante : $(u_n)$ est arithmétique de raison $${a}$ et de premier terme $u_0 = ${b}$.`
        );
      }
      const q = this.randChoice([2, 3, 4, 5, 0.5, 1.5]);
      const b = this.randChoice([2, 3, 5, 7, 10]);
      const ans = `géométrique de raison $${N(q)}$`;
      return this._xa('keep', T, 3, 'Démontrer qu\'une suite est géométrique',
        'Démontrer la nature d\'une suite',
        `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${b} \\times ${N(q)}^n$. Que peut-on affirmer ?`,
        ans,
        [`géométrique de raison $${b}$`, `arithmétique de raison $${N(q)}$`, 'ni arithmétique ni géométrique'],
        'Pour démontrer qu\'une suite à termes strictement positifs est géométrique, on calcule $\\frac{u_{n+1}}{u_n}$ et l\'on vérifie que ce quotient ne dépend pas de $n$.',
        `Écris $u_{n+1} = ${b} \\times ${N(q)}^{n+1}$, puis calcule le quotient par $u_n$.`,
        `Pour tout entier naturel $n$, $u_n > 0$ et $\\frac{u_{n+1}}{u_n} = \\frac{${b} \\times ${N(q)}^{n+1}}{${b} \\times ${N(q)}^n} = ${N(q)}$. Le quotient est constant : $(u_n)$ est géométrique de raison $${N(q)}$ et de premier terme $u_0 = ${b}$.`
      );
    }
    if (fam === 0) {
      const [t, k] = this.randChoice([[10, 2], [20, 2], [5, 2], [15, 2], [25, 3], [20, 3], [50, 4], [10, 3], [30, 4], [-10, 0.5], [-20, 0.5], [-15, 0.5], [-30, 0.25], [-25, 0.5]]);
      const q = 1 + t / 100;
      const u0 = this.randChoice([100, 200, 500, 1000]);
      let n = 0; let u = u0;
      while (t > 0 ? u < k * u0 : u > k * u0) { u = this._r(u * q); n++; }
      const [what, unit] = t > 0 ? ['Le nombre d\'utilisateurs d\'un service de vélos partagés', 'utilisateurs'] : ['La masse d\'un médicament présente dans le sang', 'mg'];
      const goal = t > 0 ? (k === 2 ? 'aura-t-il doublé' : k === 3 ? 'aura-t-il triplé' : `aura-t-il été multiplié par $${k}$`) : (k === 0.5 ? 'aura-t-elle été divisée par deux' : 'aura-t-elle été divisée par quatre');
      return this._xa([String(n), RNG], T, 4, 'Seuil d\'une suite géométrique',
        'Déterminer un seuil pour une suite géométrique',
        `${what} vaut $${I(u0)}$ ${unit} au départ et ${t > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t))}$ ${t > 0 ? 'chaque mois' : 'chaque heure'}. Au bout de combien ${t > 0 ? 'de mois' : 'd\'heures'} ce${t > 0 ? '' : 'tte'} ${t > 0 ? 'nombre' : 'masse'} ${goal} pour la première fois ?`,
        `$${n}$`,
        [`$${n - 1}$`, `$${n + 1}$`, `$${Math.round(Math.abs((k - 1) * 100 / t))}$`],
        'La suite est géométrique ; on calcule ses termes successifs, à la calculatrice ou avec une boucle, jusqu\'à atteindre le seuil.',
        `$u_n = ${I(u0)} \\times ${N(q)}^n$ : compare les termes successifs à $${I(k * u0)}$.`,
        `$u_n = ${I(u0)} \\times ${N(q)}^n$. On trouve $u_{${n - 1}} \\approx ${I(Math.round(u0 * q ** (n - 1) * 100) / 100)}$ et $u_{${n}} \\approx ${I(Math.round(u0 * q ** n * 100) / 100)}$ : le seuil $${I(k * u0)}$ est franchi pour la première fois pour $n = ${n}$.`
      );
    }
    if (fam === 1) {
      const a = this.randChoice([300, 400, 500, 600]);
      const r = this.randChoice([20, 25, 30, 40, 50]);
      const b = this.randChoice([100, 150, 200, 250]);
      const t = this.randChoice([10, 15, 20, 25]);
      const q = 1 + t / 100;
      let n = 0;
      while (b * q ** n <= a + r * n) n++;
      if (n < 3 || n > 14) return this.gen_1T3(4);
      return this._xa([String(n), RNG], T, 4, 'Croissance linéaire et exponentielle',
        'Comparer une croissance linéaire et une croissance exponentielle',
        `Deux villes comptent leurs habitants (en centaines). On note $u_n = ${a} + ${r}n$ et $v_n = ${b} \\times ${N(q)}^n$ les populations au bout de $n$ années. À partir de quelle année $n$ la population $v_n$ dépasse-t-elle $u_n$ ?`,
        `$${n}$`,
        [`$${n - 1}$`, `$${n + 1}$`, `$${Math.ceil((a - b) / r)}$`],
        'Une suite arithmétique croît en ajoutant toujours la même quantité, une suite géométrique de raison supérieure à $1$ finit toujours par la dépasser : on compare les termes rang par rang.',
        `Calcule $u_n$ et $v_n$ pour des valeurs successives de $n$, par exemple dans un tableau à partir de $n = ${Math.max(0, n - 3)}$.`,
        `$u_{${n - 1}} = ${a + r * (n - 1)}$ et $v_{${n - 1}} \\approx ${I(Math.round(b * q ** (n - 1) * 100) / 100)}$, donc $v_{${n - 1}} \\leqslant u_{${n - 1}}$ ; $u_{${n}} = ${a + r * n}$ et $v_{${n}} \\approx ${I(Math.round(b * q ** n * 100) / 100)}$, donc $v_{${n}} > u_{${n}}$. La population $v_n$ dépasse $u_n$ à partir de $n = ${n}$.`
      );
    }
    if (Math.random() < 0.55) {
      const u1 = this.randChoice([20, 30, 40, 50, 60]);
      const r = this.randChoice([5, 10, 15, 20]);
      const n = this.randChoice([6, 8, 10, 12]);
      const un = u1 + (n - 1) * r;
      const S = n * (u1 + un) / 2;
      return this._xa([String(S), VAL], T, 4, 'Somme de termes d\'une suite arithmétique',
        'Calculer une somme de termes consécutifs',
        `**Pour aller plus loin** (non exigible).\n\nPour économiser, Léa dépose $${u1}$ € le premier mois sur un compte, puis chaque mois $${r}$ € de plus que le mois précédent. On note $u_1$, $u_2$, … les dépôts mensuels. Quel montant total, en euros, aura-t-elle déposé au bout de $${n}$ mois ?`,
        `$${I(S)}$`,
        [`$${I(un)}$`, `$${I(n * u1)}$`, `$${I(S - un)}$`],
        'Les dépôts forment une suite arithmétique : écris-les mois par mois, puis additionne-les (un tableur ou une boucle Python avec un accumulateur fait ce calcul).',
        `Le premier dépôt est $${u1}$, le dernier est $u_{${n}} = ${u1} + ${n - 1} \\times ${r}$. Astuce : le premier et le dernier dépôts, le deuxième et l'avant-dernier, etc., ont toujours la même somme.`,
        `Les dépôts sont ${Array.from({ length: n }, (_, i) => `$${I(u1 + i * r)}$`).join(', ')}. En les regroupant deux par deux (premier et dernier, deuxième et avant-dernier…), on obtient $${n / 2}$ paires valant chacune $${u1} + ${un} = ${u1 + un}$. Total : $${n / 2} \\times ${u1 + un} = ${I(S)}$ €.`
      );
    }
    const u0 = this.randChoice([1, 2, 3, 5]);
    const q = this.randChoice([2, 3]);
    const n = q === 2 ? this.randInt(5, 9) : this.randInt(4, 6);
    const S = u0 * (q ** n - 1) / (q - 1);
    return this._xa([String(S), VAL], T, 4, 'Somme de termes d\'une suite géométrique',
      'Calculer une somme de termes consécutifs',
      `**Pour aller plus loin** (non exigible).\n\nDans un jeu, on gagne $${u0}$ point${u0 > 1 ? 's' : ''} au premier niveau, puis à chaque niveau ${q === 2 ? 'le double' : 'le triple'} des points du niveau précédent. On note $u_0 = ${u0}$, $u_1$, … les points gagnés à chaque niveau. Quel est le total des points après les $${n}$ premiers niveaux, c'est-à-dire $u_0 + u_1 + \\dots + u_{${n - 1}}$ ?`,
      `$${I(S)}$`,
      [`$${I(u0 * q ** (n - 1))}$`, `$${I(u0 * q ** n)}$`, `$${I(S - u0 * q ** (n - 1))}$`],
      'Les points forment une suite géométrique : écris tous les termes, puis additionne-les (un tableur ou une boucle Python avec un accumulateur fait ce calcul).',
      `Les termes sont $${u0}$, $${u0 * q}$, $${u0 * q * q}$, … jusqu'à $u_{${n - 1}}$.`,
      `Les termes sont ${Array.from({ length: n }, (_, i) => `$${I(u0 * q ** i)}$`).join(', ')}. Leur somme vaut $${Array.from({ length: n }, (_, i) => I(u0 * q ** i)).join(' + ')} = ${I(S)}$.`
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T3() {
      const u0 = rnd(2, 9), q = rnd(2, 4), n = rnd(3, 5);
      return {
        type: 'relations', sujet: 'terme d\'une suite géométrique', intro: `$(u_n)$ est géométrique, de premier terme $u_0 = ${u0}$ et de raison $${q}$. ${nom()} calcule $u_{${n}}$.`, fausse: 2, v: { u_1: u0 * q, [`u_{${n}}`]: u0 * q ** n },
        lignes: [`$u_1 = ${u0} \\times ${q} = ${u0 * q}$`, `$u_{${n}} = ${u0} \\times ${q} \\times ${n}$`, `$u_{${n}} = ${u0 * q * n}$`],
        pourquoi: `On multiplie $${n}$ fois de suite par $${q}$ : cela fait $${q}^{${n}}$, et non $${q} \\times ${n}$.`,
        correction: `$u_{${n}} = ${u0} \\times ${q}^{${n}} = ${u0} \\times ${q ** n} = ${u0 * q ** n}$.`,
        demande: `Combien vaut $u_{${n}}$ ?`, reponse: u0 * q ** n, cible: `u_{${n}}`,
        indice: 'Calcule les termes un par un.', indice2: '$u_n = u_0 \\times q^n$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T3"] = "24f018";
