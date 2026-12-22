// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_factorTex(n) {
    const parts = [];
    let m = n;
    for (let p = 2; p * p <= m; p++) {
      let e = 0;
      while (m % p === 0) { m /= p; e++; }
      if (e) parts.push(e === 1 ? `${p}` : `${p}^${e}`);
    }
    if (m > 1) parts.push(`${m}`);
    return parts.join(' \\times ');
  },
gen_2N1(tier) {
    const xq = this._lyX('2N1', tier, [1, 2, 0, 0][tier - 1]);
    if (xq) return xq;
    const t4 = tier === 4 ? Math.random() : 1;
    if (t4 < 0.62) return this[this.randChoice(['_x2N1rac', '_x2N1tiers', '_x2N1somme', '_x2N1imp'])]();
    if (t4 < 0.69) return this._x2N1lots();
    const NN = '$\\mathbb{N}$';
    const ZZ = '$\\mathbb{Z}$';
    const DD = '$\\mathbb{D}$';
    const QQ = '$\\mathbb{Q}$';
    const RQ = '$\\mathbb{R} \\setminus \\mathbb{Q}$';
    if (tier === 1) {
      const fam = Math.random();
      if (fam < 0.25) return this._x2N1app();
      if (fam < 0.5) return this._x2N1ops();
      const kind = this.randInt(0, 6);
      let expr;
      let simp;
      let ans;
      let exp;
      if (kind === 0) {
        const q = this.randInt(2, 9);
        const r = this.randInt(2, 12);
        expr = `${q * r} \\div ${q}`;
        simp = `${r}`;
        ans = NN;
        exp = `$${q * r} \\div ${q} = ${r}$ est un entier naturel.`;
      } else if (kind === 1) {
        const q = this.randInt(2, 9);
        const r = this.randInt(2, 12);
        expr = `-${q * r} \\div ${q}`;
        simp = `-${r}`;
        ans = ZZ;
        exp = `$-${q * r} \\div ${q} = -${r}$ est un entier relatif négatif, donc pas un entier naturel.`;
      } else if (kind === 2) {
        const d = this.randChoice([4, 8, 20, 25, 40, 16, 50]);
        let n = this.randInt(1, 3 * d);
        while (this.gcd(n, d) !== 1 || n % d === 0) n = this.randInt(1, 3 * d);
        const sign = this.randChoice([1, -1]);
        expr = (sign < 0 ? '-' : '') + `\\frac{${n}}{${d}}`;
        simp = this.dec(sign * n / d);
        ans = DD;
        exp = `$${expr} = ${simp}$ s'écrit avec un nombre fini de chiffres après la virgule : c'est un décimal non entier.`;
      } else if (kind === 3) {
        const d = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
        let n = this.randInt(1, 3 * d);
        while (this.gcd(n, d) !== 1 || n % d === 0) n = this.randInt(1, 3 * d);
        expr = `\\frac{${n}}{${d}}`;
        simp = `\\frac{${n}}{${d}}`;
        ans = QQ;
        let rest = n % d;
        let digs = '';
        for (let i = 0; i < 6; i += 1) {
          rest *= 10;
          digs += String(Math.floor(rest / d));
          rest %= d;
        }
        exp = `La division de $${n}$ par $${d}$ ne s'arrête jamais (les mêmes restes reviennent) : $\\frac{${n}}{${d}} = ${Math.floor(n / d)}{,}${digs}\\dots$ a une écriture décimale illimitée et périodique. C'est un rationnel non décimal.`;
      } else if (kind === 4) {
        const r = this.randInt(2, 15);
        expr = `\\sqrt{${r * r}}`;
        simp = `${r}`;
        ans = NN;
        exp = `$\\sqrt{${r * r}} = ${r}$ car $${r}^2 = ${r * r}$ : c'est un entier naturel.`;
      } else if (kind === 5) {
        const r = this.randInt(2, 12);
        expr = `-\\sqrt{${r * r}}`;
        simp = `-${r}`;
        ans = ZZ;
        exp = `$-\\sqrt{${r * r}} = -${r}$ est un entier relatif négatif.`;
      } else {
        let n = this.randInt(2, 60);
        while (Number.isInteger(Math.sqrt(n))) n = this.randInt(2, 60);
        expr = `\\sqrt{${n}}`;
        simp = `\\sqrt{${n}}`;
        ans = RQ;
        exp = `$${n}$ n'est pas un carré parfait, donc $\\sqrt{${n}}$ est irrationnel.`;
      }
      return this.makeMcq('2N1', 1, 'Plus petit ensemble de nombres',
        'Identifier le plus petit ensemble auquel appartient un réel',
        `Quel est le plus petit ensemble de nombres auquel appartient $A = ${expr}$ ?`,
        ans, [NN, ZZ, DD, QQ, RQ].filter((s) => s !== ans),
        "Simplifie d'abord le nombre sous sa forme la plus simple.",
        'Rappelle-toi la chaîne des inclusions : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.',
        `On a $A = ${simp}$. ${exp} Le plus petit ensemble est donc ${ans}.`
      );
    }
    if (tier === 2) {
      const b = this.randChoice([2, 3, 5, 6, 7, 10, 11, 13]);
      if (Math.random() < 0.55) {
        const a = this.randInt(2, 9);
        const N = a * a * b;
        return this._xa([`(${a};${b})`, 'Écrire le résultat sous la forme $a\\sqrt{b}$ et le saisir, par exemple 3√2 (touche √ ou « sqrt »), ou saisir le couple (a ; b), par exemple (3;2).', [this._xsq(a, b)]], '2N1', 2, 'Simplification de radicaux',
          'Extraire les carrés parfaits d\'une racine carrée',
          `Écrire sous la forme $a\\sqrt{b}$ (avec $a$ et $b$ entiers, $b$ le plus petit possible) : $\\sqrt{${N}}$.`,
          `$${a}\\sqrt{${b}}$`,
          [`$${2 * a}\\sqrt{${b}}$`, `$${b}\\sqrt{${a}}$`, `$${a * a}\\sqrt{${b}}$`, `$${a + 1}\\sqrt{${b}}$`, `$${b}\\sqrt{${a * a}}$`],
          `Cherche le plus grand carré parfait qui divise ${N}.`,
          `Remarque que $${N} = ${a * a} \\times ${b} = ${a}^2 \\times ${b}$.`,
          `$\\sqrt{${N}} = \\sqrt{${a}^2 \\times ${b}} = \\sqrt{${a}^2} \\times \\sqrt{${b}} = ${a}\\sqrt{${b}}$.`
        );
      }
      const p = this.randInt(1, 5);
      let q = this.randInt(2, 6);
      while (q === p) q = this.randInt(2, 6);
      const sg = this.randChoice([1, -1]);
      const r = p + sg * q;
      const res = r === 0 ? '0' : (r === 1 ? `\\sqrt{${b}}` : r === -1 ? `-\\sqrt{${b}}` : `${r}\\sqrt{${b}}`);
      const t1 = p === 1 ? `\\sqrt{${b}}` : `\\sqrt{${p * p * b}}`;
      const t2 = `\\sqrt{${q * q * b}}`;
      const s1 = p === 1 ? `\\sqrt{${b}}` : `${p}\\sqrt{${b}}`;
      const wrong = (k) => (k === 1 ? `$\\sqrt{${b}}$` : k === -1 ? `$-\\sqrt{${b}}$` : k === 0 ? null : `$${k}\\sqrt{${b}}$`);
      return this._xa([String(r), `Le résultat s'écrit $a\\sqrt{${b}}$ : saisir l'entier relatif $a$, ou directement $a\\sqrt{${b}}$ (touche √ ou « sqrt »).`, [this._xsq(r, b)]], '2N1', 2, 'Somme de radicaux',
        'Simplifier puis réduire une somme de racines carrées',
        `Écrire sous la forme $a\\sqrt{${b}}$ : $B = ${t1} ${sg > 0 ? '+' : '-'} ${t2}$.`,
        `$${res}$`,
        [`$\\sqrt{${p * p * b + sg * q * q * b > 0 ? p * p * b + sg * q * q * b : q * q * b - p * p * b}}$`, wrong(p * q), wrong(r + 1), wrong(r - 1), wrong(-r)],
        'Simplifie chaque racine séparément avant d\'additionner.',
        `$${t2} = \\sqrt{${q * q} \\times ${b}} = ${q}\\sqrt{${b}}$.`,
        `$${t2} = \\sqrt{${q * q} \\times ${b}} = ${q}\\sqrt{${b}}$, donc $B = ${s1} ${sg > 0 ? '+' : '-'} ${q}\\sqrt{${b}} = (${p} ${sg > 0 ? '+' : '-'} ${q})\\sqrt{${b}} = ${res}$. Attention : $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$ en général.`
      );
    }
    if (tier === 3 || (tier === 4 && t4 < 0.73)) {
      const decDens = [8, 16, 20, 25, 32, 40, 50, 80, 125];
      const nonDecDens = [6, 12, 14, 15, 21, 24, 30, 35, 18, 22, 28, 45];
      const irr = (d) => {
        let n = this.randInt(1, 2 * d);
        while (this.gcd(n, d) !== 1) n = this.randInt(1, 2 * d);
        return n;
      };
      const findNot = Math.random() < 0.4;
      const goodPool = findNot ? nonDecDens : decDens;
      const badPool = findNot ? decDens : nonDecDens;
      const dg = this.randChoice(goodPool);
      const ng = irr(dg);
      const bads = this.pickDistinct(badPool, 3).map((d) => [irr(d), d]);
      const fr = (n, d) => `$\\frac{${n}}{${d}}$`;
      const descr = (d) => `$${d} = ${this._2nd_factorTex(d)}$`;
      const badTxt = bads.slice(0, 3).map(([, d]) => descr(d)).join(', ');
      const sol = findNot
        ? `Toutes les fractions proposées sont irréductibles. Le dénominateur ${descr(dg)} contient un facteur premier autre que 2 et 5, donc $\\frac{${ng}}{${dg}}$ n'est pas décimal. Les autres dénominateurs (${badTxt}) ne contiennent que des facteurs 2 et 5.`
        : `Toutes les fractions proposées sont irréductibles. Le dénominateur ${descr(dg)} ne contient que les facteurs premiers 2 et 5, donc $\\frac{${ng}}{${dg}} = ${this.dec(ng / dg, 6)}$ est décimal. Les autres dénominateurs (${badTxt}) contiennent un facteur premier différent de 2 et de 5.`;
      return this.makeMcq('2N1', tier, 'Caractérisation des nombres décimaux',
        'Reconnaître un décimal par les facteurs premiers du dénominateur',
        findNot
          ? '**Pour aller plus loin** (section 6 du cours) : laquelle des fractions irréductibles suivantes n\'est PAS un nombre décimal ?'
          : '**Pour aller plus loin** (section 6 du cours) : laquelle des fractions irréductibles suivantes est un nombre décimal ?',
        fr(ng, dg), bads.map(([n, d]) => fr(n, d)),
        'Une fraction irréductible est décimale si et seulement si son dénominateur n\'a pas d\'autres facteurs premiers que 2 et 5.',
        'Décompose chaque dénominateur en produit de facteurs premiers.',
        sol
      );
    }
    if (t4 < 0.78) {
      const primes = [2, 3, 5, 7, 11];
      let n = 1;
      const exps = {};
      const k = this.randInt(3, 5);
      for (let i = 0; i < k; i++) {
        const p = this.randChoice(primes.slice(0, 4));
        n *= p;
        exps[p] = (exps[p] || 0) + 1;
      }
      if (n < 30) { n *= 3; exps[3] = (exps[3] || 0) + 1; }
      const correct = `$${this._2nd_factorTex(n)}$`;
      const ps = Object.keys(exps).map(Number).sort((a, b) => a - b);
      const alt = (f) => '$' + ps.map((p) => { const e = f(p); return e === 1 ? `${p}` : `${p}^${e}`; }).join(' \\times ') + '$';
      const d1 = alt((p) => exps[p] + (p === ps[0] ? 1 : 0));
      const d2 = alt((p) => (exps[p] > 1 && p === ps[ps.length - 1] ? exps[p] - 1 : exps[p] + (p === ps[ps.length - 1] ? 1 : 0)));
      const d3 = ps.length > 1 ? alt((p) => exps[ps[ps.length - 1 - ps.indexOf(p)]]) : `$${ps[0] * ps[0]}^${exps[ps[0]]}$`;
      const d4 = alt((p) => (p === ps[0] && exps[p] > 1 ? exps[p] - 1 : exps[p] + 2 * (p === ps[0] ? 1 : 0)));
      return this._xa([`(${exps[2] || 0};${exps[3] || 0};${exps[5] || 0};${exps[7] || 0})`, 'Écrire la décomposition sous la forme $2^a \\times 3^b \\times 5^c \\times 7^d$ (exposants éventuellement nuls) et saisir (a ; b ; c ; d).'], '2N1', 4, 'Décomposition en facteurs premiers',
        'Décomposer un entier en produit de facteurs premiers',
        `*Pour aller plus loin (rappel du collège).* Quelle est la décomposition en produit de facteurs premiers de $${n}$ ?`,
        correct, [d1, d2, d3, d4],
        'Divise successivement par 2, puis 3, puis 5, puis 7… tant que c\'est possible.',
        'Vérifie en recalculant le produit obtenu.',
        `Par divisions successives : $${n} = ${this._2nd_factorTex(n)}$.`
      );
    }
    const common = this.randChoice([6, 10, 12, 14, 15, 18, 21, 30]);
    let a = this.randInt(2, 13);
    let b = this.randInt(2, 13);
    while (this.gcd(a, b) !== 1 || a === b) { a = this.randInt(2, 13); b = this.randInt(2, 13); }
    const A = a * common;
    const B = b * common;
    const p0 = [2, 3, 5, 7].find((p) => common % p === 0);
    return this.makeMcq('2N1', 4, 'Fraction irréductible',
      'Simplifier une fraction en divisant par des diviseurs communs',
      `Écrire la fraction suivante sous forme irréductible : $\\frac{${A}}{${B}} = \\ldots$`,
      `$\\frac{${a}}{${b}}$`,
      [`$${this.frac(b, a)}$`, `$${this.frac(2 * a, b)}$`, `$${this.frac(a + 1, b)}$`, `$${this.frac(a, b + 1)}$`, `$${this.frac(a, 2 * b)}$`, `$${this.frac(A, b)}$`, `$${this.frac(a + b, b)}$`, `$${this.frac(a, a + b)}$`, `$${this.frac(a * b, a + b)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
      'Cherche un diviseur commun au numérateur et au dénominateur (critères de divisibilité par $2$, $3$, $5$…), divise les deux par ce nombre, et recommence jusqu\'à ce qu\'ils n\'aient plus de diviseur commun autre que $1$.',
      `$${A}$ et $${B}$ sont tous les deux divisibles par $${p0}$ : $\\frac{${A}}{${B}} = \\frac{${A / p0}}{${B / p0}} = \\ldots$ : continue avec un autre diviseur commun.`,
      `Le plus grand diviseur commun est $${common}$ : $${A} = ${common} \\times ${a}$ et $${B} = ${common} \\times ${b}$, donc $\\frac{${A}}{${B}} = \\frac{${a}}{${b}}$, irréductible car ${a} et ${b} n'ont pas de diviseur commun autre que 1.`
    );
  },
_xsq(k, m) {
    if (m === 1 || k === 0) return String(k);
    return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
  },
_x2N1nb(lv) {
    if (lv === 0 || lv === 1) {
      const k = this.randInt(2, 15);
      const s = lv === 1 ? '-' : '';
      if (Math.random() < 0.5) return { tex: `${s}${k}`, lv, val: `${s}${k}` };
      return { tex: `${s}\\sqrt{${k * k}}`, lv, val: `${s}${k}` };
    }
    if (lv === 2 || lv === 3) {
      const d = lv === 2 ? this.randChoice([4, 5, 8, 20, 25]) : this.randChoice([3, 6, 7, 9, 11]);
      let n = this.randInt(1, 2 * d);
      while (this.gcd(n, d) !== 1) n = this.randInt(1, 2 * d);
      const s = Math.random() < 0.4 ? '-' : '';
      if (lv === 2) return { tex: `${s}\\frac{${n}}{${d}}`, lv, val: `${s}${this.dec(n / d)}` };
      return { tex: `${s}\\frac{${n}}{${d}}`, lv, val: null };
    }
    if (Math.random() < 0.2) return { tex: '\\pi', lv: 4, val: null };
    let m = this.randInt(2, 50);
    while (Number.isInteger(Math.sqrt(m))) m = this.randInt(2, 50);
    return { tex: `\\sqrt{${m}}`, lv: 4, val: null };
  },
_x2N1app() {
    const S = ['\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{D}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{R} \\setminus \\mathbb{Q}'];
    const nom = ['un entier naturel', 'un entier relatif négatif', 'un décimal non entier', 'un rationnel non décimal', 'un irrationnel'];
    const l1 = this.randInt(0, 4);
    let l2 = this.randInt(0, 4);
    while (l2 === l1) l2 = this.randInt(0, 4);
    const xs = [this._x2N1nb(l1), this._x2N1nb(l2)];
    const inS = (x, s) => (s === 5 ? x.lv === 4 : x.lv <= s);
    const st = [];
    xs.forEach((x, i) => {
      [0, 1, 2, 3, 5].forEach((s) => {
        const v = inS(x, s);
        st.push({ txt: `$${x.tex} \\in ${S[s]}$`, ok: v, key: `${i}-${s}`, kind: 'app' });
        st.push({ txt: `$${x.tex} \\notin ${S[s]}$`, ok: !v, key: `${i}-${s}`, kind: 'napp' });
      });
    });
    for (let a = 0; a <= 5; a += 1) {
      for (let b = 0; b <= 5; b += 1) {
        if (a === b) continue;
        let v;
        if (a === 5) v = b === 4;
        else if (b === 5) v = false;
        else v = a <= b;
        st.push({ txt: `$${S[a]} \\subset ${S[b]}$`, ok: v, key: `i${a}-${b}`, kind: 'inc' });
      }
    }
    const kinds = ['app', 'napp', 'inc'].filter((k) => st.some((e) => e.ok && e.kind === k));
    const kd = this.randChoice(kinds);
    const good = this.randChoice(st.filter((e) => e.ok && e.kind === kd));
    const faux = st.filter((e) => !e.ok && e.key !== good.key);
    const pool = [
      ...this.shuffleArray(faux.filter((e) => e.kind !== 'inc')).slice(0, 2),
      ...this.shuffleArray(faux.filter((e) => e.kind === 'inc')),
      ...this.shuffleArray(faux.filter((e) => e.kind !== 'inc')).slice(2)
    ];
    const bad = [];
    pool.forEach((e) => {
      if (bad.length < 3 && !bad.some((f) => f.key === e.key || f.txt === e.txt)) bad.push(e);
    });
    const desc = xs.map((x) => {
      const eg = x.val !== null && x.val !== x.tex ? ` = ${x.val}` : '';
      const sm = x.lv === 4 ? `il appartient à $${S[5]}$ et à $${S[4]}$, mais pas à $${S[3]}$` : `son plus petit ensemble est $${S[x.lv]}$`;
      return `$${x.tex}${eg}$ est ${nom[x.lv]} : ${sm}.`;
    }).join(' ');
    return this.makeMcq('2N1', 1, 'Appartenance et inclusion',
      'Utiliser les symboles $\\in$, $\\notin$ et $\\subset$ avec les ensembles de nombres',
      `On s'intéresse aux nombres $${xs[0].tex}$ et $${xs[1].tex}$ et aux ensembles de nombres. Parmi les affirmations suivantes, laquelle est vraie ?`,
      good.txt, bad.map((e) => e.txt),
      'Pour chaque nombre, cherche le plus petit ensemble auquel il appartient ; pour une inclusion, demande-toi si tout élément du premier ensemble est dans le second.',
      'Un nombre appartient à son plus petit ensemble et à tous ceux qui le contiennent : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ ; $\\mathbb{R} \\setminus \\mathbb{Q}$ ne contient que les irrationnels.',
      `${desc} Avec la chaîne $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, et sachant que $\\mathbb{R} \\setminus \\mathbb{Q}$ contient exactement les irrationnels, la seule affirmation vraie est ${good.txt}.`
    );
  },
_x2N1ops() {
    const S = ['\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{D}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{R} \\setminus \\mathbb{Q}', '\\varnothing'];
    const cas = [];
    for (let a = 0; a <= 4; a += 1) {
      for (let b = a + 1; b <= 4; b += 1) {
        cas.push([a, b, '\\cap', a, `$${S[a]} \\subset ${S[b]}$ : les éléments communs sont ceux de $${S[a]}$`]);
        cas.push([a, b, '\\cup', b, `$${S[a]} \\subset ${S[b]}$ : la réunion est le plus grand des deux ensembles, $${S[b]}$`]);
      }
    }
    for (let a = 0; a <= 3; a += 1) {
      cas.push([a, 5, '\\cap', 6, a === 3
        ? `$${S[5]}$ ne contient aucun rationnel : aucun élément commun avec $\\mathbb{Q}$`
        : `$${S[a]} \\subset \\mathbb{Q}$ et $${S[5]}$ ne contient aucun rationnel : aucun élément commun`]);
    }
    cas.push([3, 5, '\\cup', 4, 'tout réel est soit rationnel, soit irrationnel']);
    cas.push([4, 5, '\\cap', 5, `$${S[5]} \\subset \\mathbb{R}$ : les éléments communs sont les irrationnels`]);
    const [a, b, op, r, why] = this.randChoice(cas);
    const [p, q] = Math.random() < 0.5 ? [a, b] : [b, a];
    const T = (i) => (i === 5 ? `(${S[5]})` : S[i]);
    const expr = `${T(p)} ${op} ${T(q)}`;
    const dis = this.shuffleArray([0, 1, 2, 3, 4, 5, 6].filter((i) => i !== r));
    const other = r === a ? b : (r === b ? a : null);
    const pick = other !== null ? [other, ...dis.filter((i) => i !== other)] : dis;
    const opNom = op === '\\cap' ? 'intersection' : 'réunion';
    return this.makeMcq('2N1', 1, 'Intersection et réunion d\'ensembles de nombres',
      'Déterminer l\'intersection ou la réunion de deux ensembles de nombres',
      `À quel ensemble est égal $${expr}$ ?`,
      `$${S[r]}$`, pick.slice(0, 3).map((i) => `$${S[i]}$`),
      `L'intersection $A \\cap B$ contient les éléments communs à $A$ et à $B$ ; la réunion $A \\cup B$ contient les éléments de $A$ ou de $B$.`,
      `Ici il s'agit d'une ${opNom} : situe les deux ensembles l'un par rapport à l'autre avec la chaîne $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$${b === 5 ? `, sachant que $${S[5]}$ contient exactement les irrationnels` : ''}.`,
      `${why.charAt(0).toUpperCase()}${why.slice(1)}. Donc $${expr} = ${S[r]}$.`
    );
  },
_x2N1mult() {
    const a = this.randInt(3, 19);
    let b = this.randInt(40, 500);
    while (b % a === 0) b = this.randInt(40, 500);
    const q = Math.floor(b / a);
    const r = b - a * q;
    return this.makeExact('2N1', 1, 'Plus grand multiple inférieur à un entier',
      'Utiliser la division euclidienne pour trouver un multiple',
      `Quel est le plus grand multiple de $${a}$ inférieur ou égal à $${b}$ ?`,
      String(a * q),
      'Un multiple de $a$ s\'écrit $k \\times a$ avec $k$ entier.',
      `Effectue la division euclidienne de $${b}$ par $${a}$ et garde le quotient entier.`,
      `Division euclidienne : $${b} = ${a} \\times ${q} + ${r}$ avec $0 \\le ${r} < ${a}$. Le multiple suivant, $${a} \\times ${q + 1} = ${a * (q + 1)}$, dépasse $${b}$. Le plus grand multiple de $${a}$ inférieur ou égal à $${b}$ est donc $${a} \\times ${q} = ${a * q}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N1enc() {
    const d = this.randChoice([3, 6, 7, 9, 11, 12, 13]);
    let n = this.randInt(d + 1, 9 * d);
    while (this.gcd(n, d) !== 1) n = this.randInt(d + 1, 9 * d);
    const k = this.randChoice([1, 2]);
    const A = Math.floor((n * 10 ** k) / d);
    const a = A / 10 ** k;
    const b = (A + 1) / 10 ** k;
    const fr = `\\frac{${n}}{${d}}`;
    const amp = k === 1 ? '0{,}1' : '0{,}01';
    return this.makeExact('2N1', 1, 'Encadrement décimal d\'un rationnel',
      'Encadrer un réel par deux décimaux d\'amplitude donnée',
      `On encadre $${fr}$ par deux décimaux d'amplitude $${amp}$ : $a \\le ${fr} < a + ${amp}$, où $a$ s'écrit avec ${k === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule. Donner $a$.`,
      this._xd(a),
      'Calcule l\'écriture décimale du quotient (division posée).',
      `Garde ${k === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule, sans arrondir : c'est une troncature.`,
      `$${fr} = ${this.dec(n / d, 6)}\\ldots$ (écriture décimale illimitée). Donc $${this.dec(a)} \\le ${fr} < ${this.dec(b)}$ et $a = ${this.dec(a)}$.`,
      { instruction: 'Saisir un nombre décimal, par exemple 2,35.' });
  },
_x2N1pow() {
    const base = this.randChoice([2, 3, 5, 10]);
    const kind = this.randInt(0, 1);
    const P = (e) => (e === 1 ? String(base) : `${base}^{${e}}`);
    let st; let n; let h2; let sol;
    if (kind === 0) {
      const a = this.randNonZero(-6, 9);
      const b = this.randNonZero(-6, 9);
      const c = this.randNonZero(-6, 9);
      n = a + b - c;
      st = `\\dfrac{${base}^{${a}} \\times ${base}^{${b}}}{${base}^{${c}}}`;
      h2 = `Calcule l'exposant $${a} + ${this.paren(b)} - ${this.paren(c)}$.`;
      sol = `$A = \\dfrac{${P(a + b)}}{${P(c)}} = ${base}^{${a + b} - ${this.paren(c)}} = ${base}^{${n}}$, donc $n = ${n}$.`;
    } else {
      const a = this.randNonZero(-4, 5);
      const b = this.randInt(2, 4);
      const c = this.randNonZero(-6, 6);
      n = a * b + c;
      st = `\\left(${base}^{${a}}\\right)^{${b}} \\times ${base}^{${c}}`;
      h2 = `Calcule l'exposant $${a} \\times ${b} + ${this.paren(c)}$.`;
      sol = `$A = ${P(a * b)} \\times ${P(c)} = ${base}^{${a * b} + ${this.paren(c)}} = ${base}^{${n}}$, donc $n = ${n}$.`;
    }
    return this.makeExact('2N1', 2, 'Calcul sur les puissances',
      'Appliquer les règles de calcul sur les puissances entières relatives',
      `Écrire $A = ${st}$ sous la forme $${base}^n$, avec $n$ entier relatif. Donner $n$.`,
      String(n),
      kind === 0 ? '$a^m \\times a^p = a^{m + p}$ et $\\dfrac{a^m}{a^p} = a^{m - p}$.' : '$(a^m)^p = a^{m \\times p}$ et $a^m \\times a^p = a^{m + p}$.',
      h2, sol, { instruction: 'Saisir l\'entier relatif $n$.' });
  },
_x2N1dec() {
    const i = this.randInt(0, 4);
    const j = this.randInt(0, 3);
    const d = 2 ** i * 5 ** j;
    if ([1, 2, 4, 5, 10, 100, 1000].includes(d)) return this._x2N1dec();
    let n = this.randInt(1, 4 * d);
    while (this.gcd(n, d) !== 1 || n % d === 0) n = this.randInt(1, 4 * d);
    const k = Math.max(i, j);
    const mult = 10 ** k / d;
    return this.makeExact('2N1', 3, 'Écriture décimale d\'un nombre décimal',
      'Passer d\'une écriture fractionnaire à l\'écriture décimale',
      `Donner l'écriture décimale du nombre $\\dfrac{${n}}{${d}}$.`,
      this._xd(n / d, 6),
      'Cherche une fraction égale dont le dénominateur est une puissance de 10.',
      `Multiplie le numérateur et le dénominateur par $${mult}$ pour obtenir le dénominateur $${10 ** k}$.`,
      `$\\dfrac{${n}}{${d}} = \\dfrac{${n} \\times ${mult}}{${d} \\times ${mult}} = \\dfrac{${n * mult}}{${10 ** k}} = ${this.dec(n / d, 6)}$ : c'est un nombre décimal.`,
      { instruction: 'Saisir l\'écriture décimale, par exemple 0,375.' });
  },
_x2N1par() {
    const k = this.randInt(3, 40);
    const n = 2 * k + 1;
    const m = 2 * k * k + 2 * k;
    return this.makeExact('2N1', 3, 'Carré d\'un nombre impair',
      'Démontrer que le carré d\'un nombre impair est impair',
      `Un entier impair s'écrit $n = 2k + 1$ avec $k$ entier ; alors $n^2 = 2m + 1$ avec $m = 2k^2 + 2k$ entier, ce qui prouve que $n^2$ est impair. Pour $n = ${n}$, que vaut $m$ ?`,
      String(m),
      `Commence par trouver $k$ tel que $${n} = 2k + 1$.`,
      '$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$.',
      `$${n} = 2 \\times ${k} + 1$, donc $k = ${k}$ et $m = 2 \\times ${k}^2 + 2 \\times ${k} = ${m}$. Vérification : $${n}^2 = ${n * n} = 2 \\times ${m} + 1$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N1rac() {
    const SK = 'Comprendre le raisonnement par l\'absurde';
    const T2 = 'Irrationalité de $\\sqrt{2}$';
    const kind = this.randInt(0, 4);
    if (kind === 0) {
      return this._xa('keep', '2N1', 4, T2, SK,
        'On veut démontrer par l\'absurde que $\\sqrt{2}$ n\'est pas un nombre rationnel. Quelle hypothèse prend-on comme point de départ ?',
        '$\\sqrt{2} = \\frac{p}{q}$, avec $p$ et $q$ entiers, $q > 0$ et la fraction $\\frac{p}{q}$ irréductible.',
        [
          '$\\sqrt{2} = \\frac{p}{q}$, avec $p$ et $q$ entiers tous deux pairs.',
          '$\\sqrt{2}$ n\'est pas le quotient de deux entiers.',
          '$\\sqrt{2} = 1{,}414$ exactement.',
          '$\\sqrt{2}$ est un nombre réel positif.'
        ],
        'Raisonner par l\'absurde, c\'est supposer le contraire de ce que l\'on veut démontrer.',
        'Le contraire de « irrationnel » est « rationnel » : comment écrit-on un nombre rationnel ?',
        'On suppose le contraire de ce que l\'on veut démontrer : $\\sqrt{2}$ est rationnel. Il s\'écrit alors $\\frac{p}{q}$, avec $p$ entier et $q$ entier strictement positif, et on peut choisir cette fraction irréductible.');
    }
    if (kind === 1) {
      return this._xa('keep', '2N1', 4, T2, SK,
        'Dans la démonstration de l\'irrationalité de $\\sqrt{2}$, on a obtenu $p^2 = 2q^2$, avec $\\frac{p}{q}$ irréductible. Que déduit-on pour $p$, et pour quelle raison ?',
        '$p$ est pair : si $p$ était impair, son carré serait impair, or $p^2$ est pair.',
        [
          '$p$ est pair, car $p^2 = 2q^2$ donne $p = 2q$.',
          '$p$ est impair, car $2q^2$ est pair.',
          '$p$ est pair, car tout carré d\'entier est pair.',
          'On ne peut rien déduire sur la parité de $p$.'
        ],
        '$p^2$ est le double de l\'entier $q^2$ : quelle est sa parité ?',
        'Utilise la propriété du cours : le carré d\'un nombre impair est impair.',
        '$p^2 = 2q^2$ est pair. Or le carré d\'un nombre impair est impair ; par contraposée, si $p^2$ est pair, alors $p$ est pair. Donc $p$ est pair.');
    }
    if (kind === 2) {
      return this._xa('keep', '2N1', 4, T2, SK,
        'Dans la démonstration de l\'irrationalité de $\\sqrt{2}$, on a $p^2 = 2q^2$ et on a montré que $p$ est pair : on pose $p = 2k$, avec $k$ entier. À quelle égalité aboutit-on ?',
        '$q^2 = 2k^2$',
        ['$q^2 = 4k^2$', '$q = 2k$', '$q^2 = k^2$', '$2q^2 = k^2$'],
        'Remplace $p$ par $2k$ dans l\'égalité $p^2 = 2q^2$.',
        'Développe $(2k)^2$, puis divise les deux membres par le même nombre.',
        '$(2k)^2 = 2q^2 \\iff 4k^2 = 2q^2 \\iff q^2 = 2k^2$. Donc $q^2$ est pair, et $q$ est pair pour la même raison que $p$.');
    }
    if (kind === 3) {
      return this._xa('keep', '2N1', 4, T2, SK,
        'Dans la démonstration de l\'irrationalité de $\\sqrt{2}$, on a montré que $p$ est pair puis, à partir de $q^2 = 2k^2$, que $q$ est pair. Quelle contradiction termine la démonstration ?',
        '$p$ et $q$ sont tous deux pairs, ce qui contredit l\'irréductibilité de $\\frac{p}{q}$.',
        [
          '$p$ et $q$ sont égaux, donc $\\sqrt{2} = 1$.',
          '$q$ est nul, ce qui est interdit.',
          '$p^2 = 2q^2$ est impossible car $2q^2$ n\'est jamais pair.',
          '$p$ est pair et $q$ est impair, ce qui est impossible.'
        ],
        'Repère l\'hypothèse faite au tout début sur la fraction $\\frac{p}{q}$.',
        'Si $p$ et $q$ sont pairs, par quel entier peut-on simplifier $\\frac{p}{q}$ ?',
        '$p$ et $q$ sont tous deux pairs : la fraction $\\frac{p}{q}$ serait simplifiable par $2$, ce qui contredit son irréductibilité. Donc $\\sqrt{2}$ est irrationnel.');
    }
    return this._xa('keep', '2N1', 4, 'Irrationalité de $\\sqrt{3}$', SK,
      'On adapte la démonstration à $\\sqrt{3}$ : on suppose par l\'absurde que $\\sqrt{3} = \\frac{a}{b}$, avec $\\frac{a}{b}$ irréductible, ce qui donne $a^2 = 3b^2$. Pourquoi $a$ est-il un multiple de $3$ ?',
      'Si $a$ n\'était pas multiple de $3$, il s\'écrirait $3k + 1$ ou $3k + 2$ et $a^2$ ne serait pas multiple de $3$.',
      [
        '$a^2 = 3b^2$ donne $a = 3b$.',
        'Tout carré d\'entier est un multiple de $3$.',
        '$3$ divise $b^2$, donc $3$ divise $a$.',
        'Un entier est toujours un multiple de $2$ ou de $3$.'
      ],
      'Reprends l\'idée utilisée pour $\\sqrt{2}$ : raisonne par contraposée, en distinguant les restes possibles dans la division par $3$.',
      'Développe $(3k + 1)^2$ et regarde son reste dans la division par $3$.',
      '$a^2 = 3b^2$ est un multiple de $3$. Si $a$ n\'était pas multiple de $3$, on aurait $a = 3k + 1$ ou $a = 3k + 2$, avec $k$ entier. Alors $a^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, ou $a^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$ : dans les deux cas, le reste de la division par $3$ vaut $1$, donc $a^2$ n\'est pas un multiple de $3$, ce qui est exclu. Ainsi, $a$ est un multiple de $3$.');
  },
_x2N1tiers() {
    const k = this.randChoice([1, 2, 4, 5, 7, 8]);
    const D = this.randChoice([3, 3, 9]);
    const fr = `\\frac{${k}}{${D}}`;
    const kt = k === 1 ? '10^n' : `${k} \\times 10^n`;
    const T = 'Un quotient qui n\'est pas décimal';
    const SK = 'Démontrer par l\'absurde qu\'un rationnel n\'est pas décimal';
    if (this.randInt(0, 1) === 0) {
      return this._xa('keep', '2N1', 4, T, SK,
        `On veut démontrer que $${fr}$ n'est pas un nombre décimal. On suppose par l'absurde qu'il existe un entier $a$ et un entier naturel $n$ tels que $${fr} = \\frac{a}{10^n}$. Quelle égalité entre entiers obtient-on en multipliant les deux membres par $${D} \\times 10^n$ ?`,
        `$${kt} = ${D}a$`,
        [
          `$${kt} = a$`,
          `$${D * k} \\times 10^n = a$`,
          `$${k} = ${D}a \\times 10^n$`,
          `$${D * k} = a \\times 10^n$`
        ],
        `Multiplie chaque membre par $${D} \\times 10^n$ et simplifie.`,
        `Dans le membre de gauche, le facteur $${D}$ se simplifie avec le dénominateur.`,
        `En multipliant par $${D} \\times 10^n$ : $${fr} \\times ${D} \\times 10^n = ${kt}$ et $\\frac{a}{10^n} \\times ${D} \\times 10^n = ${D}a$. On obtient $${kt} = ${D}a$ : l'entier $${kt}$ serait donc un multiple de $${D}$.`);
    }
    return this._xa('keep', '2N1', 4, T, SK,
      `On suppose par l'absurde que $${fr} = \\frac{a}{10^n}$, avec $a$ entier et $n$ entier naturel, et on obtient l'égalité $${kt} = ${D}a$. Pourquoi est-ce impossible ?`,
      `$${kt}$ s'écrit avec le chiffre $${k}$ suivi de $n$ zéros : la somme de ses chiffres vaut $${k}$, qui n'est pas un multiple de $${D}$, alors que $${D}a$ est un multiple de $${D}$.`,
      [
        `$${D}a$ est toujours pair, alors que $${kt}$ est toujours impair.`,
        '$a$ est nécessairement nul, ce qui est interdit.',
        `$10^n$ est toujours un multiple de $${D}$.`,
        'L\'entier $n$ devrait être négatif, ce qui est interdit.'
      ],
      `Rappelle le critère de divisibilité par $${D}$ : il porte sur la somme des chiffres.`,
      `Écris $${kt}$ en chiffres pour une petite valeur de $n$ et observe ses chiffres.`,
      `$${kt}$ s'écrit avec le chiffre $${k}$ suivi de $n$ zéros : la somme de ses chiffres vaut $${k}$, qui n'est pas un multiple de $${D}$, donc $${kt}$ n'est pas un multiple de $${D}$. Or $${D}a$ en est un : contradiction. Donc $${fr}$ n'est pas un nombre décimal.`);
  },
_x2N1somme() {
    const a = this.randInt(3, 13);
    if (this.randInt(0, 2) === 0) {
      return this._xa('keep', '2N1', 4, 'Rédiger une démonstration sur les multiples',
        'Démontrer que la somme de deux multiples est un multiple',
        'Soit $a$ un entier. Laquelle de ces rédactions démontre que la somme de deux multiples de $a$ est un multiple de $a$ ?',
        'Soient $m = ka$ et $m\' = k\'a$, avec $k$ et $k\'$ entiers. Alors $m + m\' = ka + k\'a = (k + k\')a$, et $k + k\'$ est un entier.',
        [
          `$${2 * a} + ${3 * a} = ${5 * a} = 5 \\times ${a}$ : la propriété est vérifiée sur cet exemple, donc elle est vraie.`,
          'Soient $m = ka$ et $m\' = ka$, avec $k$ entier. Alors $m + m\' = 2ka$ est un multiple de $a$.',
          'Soient $m = ka$ et $m\' = k\'a$, avec $k$ et $k\'$ entiers. Alors $m + m\' = (k \\times k\')a$, et $k \\times k\'$ est un entier.',
          'La somme $m + m\'$ est un multiple de $a$ parce que $m$ et $m\'$ en sont.'
        ],
        'Une démonstration doit traiter tous les cas : un exemple ne suffit pas.',
        'Les deux multiples n\'ont aucune raison d\'avoir le même coefficient : note-les avec deux lettres différentes.',
        'On note $m = ka$ et $m\' = k\'a$, avec deux entiers $k$ et $k\'$ éventuellement différents. Alors $m + m\' = ka + k\'a = (k + k\')a$, et $k + k\'$ est un entier : $m + m\'$ est un multiple de $a$. Un exemple ne prouve rien, et un raisonnement qui suppose $m = m\'$ ne traite pas le cas général.');
    }
    const three = this.randInt(0, 1) === 1;
    const ks = this.pickDistinct([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], three ? 3 : 2);
    const ms = ks.map((k) => k * a);
    const K = ks.reduce((s, k) => s + k, 0);
    const sum = ms.join(' + ');
    const list = three ? `$${ms[0]}$, $${ms[1]}$ et $${ms[2]}$ sont trois multiples` : `$${ms[0]}$ et $${ms[1]}$ sont deux multiples`;
    const dec = ms.map((m, i) => `$${m} = ${ks[i]} \\times ${a}$`).join(three ? ', ' : ' et ');
    return this.makeExact('2N1', 4, 'Somme de multiples',
      'Utiliser la propriété de la somme de multiples',
      `${list} de $${a}$. D'après la propriété du cours, leur somme est un multiple de $${a}$ : déterminer l'entier $K$ tel que $${sum} = K \\times ${a}$.`,
      String(K),
      `Écris chaque nombre sous la forme $k \\times ${a}$.`,
      `Par exemple, $${ms[0]} = ${ks[0]} \\times ${a}$. Regroupe ensuite les coefficients.`,
      `${dec}, donc $${sum} = (${ks.join(' + ')}) \\times ${a} = ${K} \\times ${a}$. Ainsi, $K = ${K}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N1imp() {
    const kind = this.randInt(0, 3);
    if (kind === 3) {
      const n0 = 2 * this.randInt(2, 12) + 1;
      return this._xa('keep', '2N1', 4, 'Rédiger une démonstration sur le carré d\'un impair',
        'Démontrer que le carré d\'un nombre impair est impair',
        'Laquelle de ces rédactions démontre que le carré d\'un nombre impair est impair ?',
        'Soit $n$ impair : il existe un entier $k$ tel que $n = 2k + 1$. Alors $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, et $2k^2 + 2k$ est un entier.',
        [
          `$${n0}^2 = ${n0 * n0}$ est impair : la propriété est vérifiée sur cet exemple, donc elle est vraie.`,
          'Soit $n$ impair : il existe un entier $k$ tel que $n = 2k + 1$. Alors $n^2 = 4k^2 + 1 = 2 \\times 2k^2 + 1$, et $2k^2$ est un entier.',
          'Soit $n = 2k$, avec $k$ entier. Alors $n^2 = 4k^2 = 2(2k^2)$, et $2k^2$ est un entier.',
          'On sait que si $n^2$ est pair, alors $n$ est pair ; donc le carré d\'un nombre impair est impair.'
        ],
        'Une démonstration doit traiter tous les entiers impairs : un exemple ne suffit pas.',
        'Développe $(2k + 1)^2$ avec une identité remarquable, puis regarde si tu peux mettre $2$ en facteur dans certains termes.',
        'Un entier impair $n$ s\'écrit $2k + 1$, avec $k$ entier. Alors $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, et $2k^2 + 2k$ est un entier : $n^2$ est impair. Un exemple ne prouve rien, le double produit $4k$ ne doit pas être oublié, et « si $n^2$ est pair, alors $n$ est pair » est justement la contraposée, que l\'on déduit de cette propriété.');
    }
    if (kind === 2) {
      const [P, Q, nonQ, nonP] = this.randChoice([
        ['$n$ est impair', '$n^2$ est impair', '$n^2$ est pair', '$n$ est pair'],
        ['$n$ est pair', '$n^2$ est pair', '$n^2$ est impair', '$n$ est impair'],
        ['$n$ est un multiple de $4$', '$n$ est pair', '$n$ est impair', '$n$ n\'est pas un multiple de $4$'],
        ['$n$ est un multiple de $6$', '$n$ est un multiple de $3$', '$n$ n\'est pas un multiple de $3$', '$n$ n\'est pas un multiple de $6$']
      ]);
      return this._xa('keep', '2N1', 4, 'Contraposée d\'une implication',
        'Formuler la contraposée d\'une implication',
        `Soit $n$ un entier. Quelle est la contraposée de l'implication « si ${P}, alors ${Q} » ?`,
        `Si ${nonQ}, alors ${nonP}.`,
        [`Si ${Q}, alors ${P}.`, `Si ${nonP}, alors ${nonQ}.`, `Si ${P}, alors ${nonQ}.`, `Si ${nonQ}, alors ${P}.`],
        'La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ».',
        `Commence par écrire la négation de « ${Q} ».`,
        `La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ». Ici, la négation de « ${Q} » est « ${nonQ} » et celle de « ${P} » est « ${nonP} » : on obtient « si ${nonQ}, alors ${nonP} ». Elle ne se confond pas avec la réciproque « si ${Q}, alors ${P} ».`);
    }
    const k = this.randInt(1, 25);
    const kp = this.randInt(1, 25);
    const n = 2 * k + 1;
    const np = 2 * kp + 1;
    if (kind === 0) {
      const K = 2 * k * kp + k + kp;
      return this.makeExact('2N1', 4, 'Produit de deux entiers impairs',
        'Démontrer qu\'un produit d\'impairs est impair',
        `Si $n = 2k + 1$ et $n' = 2k' + 1$ avec $k$ et $k'$ entiers, alors $n \\times n' = 2K + 1$ avec $K = 2kk' + k + k'$ entier, ce qui prouve que le produit est impair. Pour $n = ${n}$ et $n' = ${np}$, que vaut $K$ ?`,
        String(K),
        'Commence par trouver $k$ et $k\'$ à partir de $n$ et $n\'$.',
        `$${n} = 2 \\times ${k} + 1$, donc $k = ${k}$.`,
        `$k = ${k}$ et $k' = ${kp}$, donc $K = 2 \\times ${k} \\times ${kp} + ${k} + ${kp} = ${K}$. Vérification : $${n} \\times ${np} = ${n * np} = 2 \\times ${K} + 1$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const K = k + kp + 1;
    return this.makeExact('2N1', 4, 'Somme de deux entiers impairs',
      'Démontrer que la somme de deux impairs est paire',
      `Si $a = 2k + 1$ et $b = 2k' + 1$ avec $k$ et $k'$ entiers, alors $a + b = 2K$ avec $K = k + k' + 1$ entier, ce qui prouve que la somme est paire. Pour $a = ${n}$ et $b = ${np}$, que vaut $K$ ?`,
      String(K),
      'Commence par trouver $k$ et $k\'$ à partir de $a$ et $b$.',
      `$${n} = 2 \\times ${k} + 1$, donc $k = ${k}$.`,
      `$k = ${k}$ et $k' = ${kp}$, donc $K = ${k} + ${kp} + 1 = ${K}$. Vérification : $${n} + ${np} = ${n + np} = 2 \\times ${K}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N1lots() {
    const g = this.randChoice([6, 8, 9, 10, 12, 14, 15, 18, 21, 24]);
    let a = this.randInt(2, 11);
    let b = this.randInt(2, 11);
    while (this.gcd(a, b) !== 1 || a === b) { a = this.randInt(2, 11); b = this.randInt(2, 11); }
    const A = g * a;
    const B = g * b;
    const ctx = this.randChoice([['roses', 'tulipes', 'bouquets', 'toutes les'], ['stylos', 'cahiers', 'lots', 'tous les'], ['croissants', 'pains au chocolat', 'plateaux', 'tous les']]);
    return this.makeExact('2N1', 4, 'Problème de partage (plus grand diviseur commun)',
      'Modéliser un problème à l\'aide des diviseurs communs',
      `On dispose de $${A}$ ${ctx[0]} et $${B}$ ${ctx[1]}. On veut composer le plus grand nombre possible de ${ctx[2]} identiques en utilisant ${ctx[3]} ${ctx[0]} et ${ctx[3]} ${ctx[1]}. Combien de ${ctx[2]} peut-on composer ?`,
      String(g),
      `Le nombre de ${ctx[2]} doit diviser à la fois $${A}$ et $${B}$.`,
      `Les diviseurs de $${Math.min(A, B)}$ sont : $${Array.from({ length: Math.min(A, B) }, (_, i) => i + 1).filter((d) => Math.min(A, B) % d === 0).join(' ; ')}$. Cherche le plus grand d'entre eux qui divise aussi $${Math.max(A, B)}$.`,
      `$${A} = ${g} \\times ${a}$ et $${B} = ${g} \\times ${b}$, et $${a}$ et $${b}$ n'ont pas de diviseur commun autre que $1$ : le plus grand diviseur commun de $${A}$ et $${B}$ est $${g}$. On compose $${g}$ ${ctx[2]}, chacun avec $${a}$ ${ctx[0]} et $${b}$ ${ctx[1]}.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N1card() {
    const N = this.randInt(20, 60);
    let a = this.randInt(2, 7);
    let b = this.randInt(2, 9);
    while (b === a || this.lcm(a, b) > N) { a = this.randInt(2, 7); b = this.randInt(2, 9); }
    if (a > b) [a, b] = [b, a];
    const l = this.lcm(a, b);
    const ca = Math.floor(N / a); const cb = Math.floor(N / b); const ci = Math.floor(N / l);
    const askU = Math.random() < 0.5;
    return this.makeExact('2N1', 3, askU ? 'Cardinal d\'une réunion' : 'Cardinal d\'une intersection',
      'Dénombrer les multiples d\'un entier dans un ensemble fini',
      `On note $E$ l'ensemble des entiers de $1$ à $${N}$, $A$ l'ensemble des multiples de $${a}$ de $E$ et $B$ celui des multiples de $${b}$ de $E$. Déterminer $\\text{Card}(A ${askU ? '\\cup' : '\\cap'} B)$.`,
      String(askU ? ca + cb - ci : ci),
      askU ? 'Utilise la formule $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$ : les éléments communs à $A$ et $B$ ne doivent être comptés qu\'une fois.'
        : `Un entier est dans $A \\cap B$ s'il est multiple à la fois de $${a}$ et de $${b}$, c'est-à-dire multiple de leur plus petit multiple commun.`,
      askU ? `Ici $\\text{Card}(A) = ${ca}$ et $\\text{Card}(B) = ${cb}$ ; les éléments de $A \\cap B$ sont les multiples communs de $${a}$ et $${b}$, donc les multiples de $${l}$.`
        : `Le plus petit multiple commun de $${a}$ et $${b}$ est $${l}$ : compte ses multiples entre $1$ et $${N}$.`,
      `$\\text{Card}(A) = ${ca}$ et $\\text{Card}(B) = ${cb}$ (quotients entiers de $${N}$ par $${a}$ et $${b}$). Les éléments de $A \\cap B$ sont les multiples de $${l}$ : il y en a $${ci}$.${askU ? ` Donc $\\text{Card}(A \\cup B) = ${ca} + ${cb} - ${ci} = ${ca + cb - ci}$.` : ''}`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N1': { 1: ['_x2N1mult', '_x2N1enc'], 2: ['_x2N1pow'], 3: ['_x2N1dec', '_x2N1par', '_x2N1card'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N1() {
      const q = rnd(1, 9), r = rnd(1, 2), n = 3 * q + r, ch = r === 1 ? '33' : '67';
      return {
        type: 'relations', sujet: 'nombre rationnel ou décimal', intro: `${nom()} veut montrer que $${fr(n, 3)}$ est un nombre décimal.`, fausse: 3,
        lignes: [`$${n} = 3 \\times ${q} + ${r}$`, `$${fr(n, 3)} = ${q} + ${fr(r, 3)}$`, `$${fr(n, 3)} = ${q}{,}${ch}$`, { t: `$${q}{,}${ch} = ${fr(`${q}${ch}`, 100)}$, donc $${fr(n, 3)}$ est décimal.`, c: `${n}/3 = ${q}${ch}/100` }],
        pourquoi: `$${q}{,}${ch}$ est une valeur **approchée** : $3 \\times ${q}{,}${ch} = ${dec(3 * (q + +ch / 100))}$, et non $${n}$.`,
        correction: `$${fr(n, 3)} \\approx ${q}{,}${ch}$. Ce nombre est rationnel, mais il n'est pas décimal : son écriture décimale ne s'arrête jamais.`,
        indice: 'Multiplie chaque résultat par $3$.', indice2: 'Distingue le signe $=$ et le signe $\\approx$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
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
methode_2N1(tier) {
      if (tier < 2 || tier > 3) return null;
      if (tier === 2) {
        return ordre({
          sujet: 'On veut démontrer que le carré d\'un entier impair est impair. Les étapes sont mélangées.',
          etapes: ['Soit $n$ un entier impair.', 'Par définition, il existe un entier $k$ tel que $n = 2k + 1$.', 'On élève au carré : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.', 'On met $2$ en facteur dans les deux premiers termes : $n^2 = 2(2k^2 + 2k) + 1$.', '$2k^2 + 2k$ est un entier, donc $n^2$ est impair.'],
          retenir: 'On traduit la définition par une égalité, on calcule, puis on reconnaît la définition dans le résultat.'
        });
      }
      return ordre({
        sujet: 'On veut démontrer par l\'absurde que $\\sqrt{2}$ est irrationnel. Les étapes sont mélangées.',
        etapes: ['On suppose que $\\sqrt{2} = \\frac{p}{q}$, où $\\frac{p}{q}$ est une fraction irréductible d\'entiers positifs.', 'En élevant au carré, on obtient $p^2 = 2q^2$ : $p^2$ est pair.', 'Le carré de $p$ est pair, donc $p$ est pair : $p = 2k$ avec $k$ entier.', 'On remplace $p$ par $2k$ : $4k^2 = 2q^2$, donc $q^2 = 2k^2$.', '$q^2$ est donc pair, et $q$ est pair lui aussi.', '$p$ et $q$ sont tous deux pairs : la fraction n\'est pas irréductible, ce qui est contradictoire.'],
        indice: 'Une démonstration par l\'absurde commence par supposer le contraire de ce que l\'on veut démontrer.',
        retenir: 'La contradiction porte sur le mot « irréductible » : sans lui, la démonstration ne prouve rien.'
      });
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
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_2N1(tier) {
      const contreMultiples = () => {
        const a = pick([2, 3, 4, 5, 6, 7]), m = pick([2, 3, 4]), b = a * m, k = pick([5, 7, 11, 13]), c = a * k;
        const bons = melange([2, 3, 4, 5, 6].map((j) => b * j)).slice(0, 2), hors = pick(suite(60, (x) => x + 9).filter((x) => x % a));
        return exo({
          title: 'Trouver un contre-exemple', skill: 'Montrer qu\'une affirmation générale est fausse',
          statement: `On considère l'affirmation : « Tout multiple de $${a}$ est un multiple de $${b}$. »\n\nParmi les entiers ${ligne(melange([c, ...bons, hors]))}, un seul est un contre-exemple. Lequel ?`, answer: String(c),
          hint1: `Un contre-exemple vérifie la condition « être un multiple de $${a}$ », mais pas la conclusion.`, hint2: `Écarte les nombres qui ne sont pas des multiples de $${a}$, puis ceux qui sont des multiples de $${b}$.`,
          solution: `$${c} = ${a} \\times ${k}$ est un multiple de $${a}$, mais $${c} = ${b} \\times ${Math.floor(c / b)} + ${c % b}$ n'est pas un multiple de $${b}$ : c'est le contre-exemple, et l'affirmation est fausse.\n\n$${bons[0]}$ et $${bons[1]}$ sont des multiples de $${b}$ : ils sont d'accord avec l'affirmation. $${hors}$ n'est pas un multiple de $${a}$ : l'affirmation ne dit rien de lui.`
        });
      };
      const contreReels = () => {
        const k = rnd(2, 6), j = rnd(1, 5), m = rnd(2, 6), d = rnd(1, 9) / 10;
        const cas = pick([
          { p: 'Pour tout réel $x$, $x^2 \\geqslant x$.', c: d, a: [-rnd(1, 5), pick([0, 1]), rnd(2, 6)], s: `Pour $x = ${nb(d)}$ : $x^2 = ${nb(d * d)}$, qui est strictement inférieur à $${nb(d)}$.` },
          { p: `Pour tout réel $x$, si $x^2 > ${k * k}$, alors $x > ${k}$.`, c: -(k + j), a: [k + rnd(1, 5), rnd(1, k - 1), -rnd(1, k - 1)], s: `Pour $x = ${-(k + j)}$ : $x^2 = ${(k + j) ** 2}$ est bien strictement supérieur à $${k * k}$, mais $${-(k + j)}$ n'est pas supérieur à $${k}$.` },
          { p: `Pour tout réel $x$, si $x < ${k}$, alors $x^2 < ${k * k}$.`, c: -(k + j), a: [k + rnd(1, 5), rnd(1, k - 1), -rnd(1, k - 1)], s: `Pour $x = ${-(k + j)}$ : on a bien $${-(k + j)} < ${k}$, mais $x^2 = ${(k + j) ** 2}$ n'est pas inférieur à $${k * k}$.` },
          { p: `Pour tout réel $x$, $${m}x \\geqslant x$.`, c: -j, a: [0, rnd(1, 4), rnd(5, 9)], s: `Pour $x = ${-j}$ : $${m}x = ${-m * j}$, qui est strictement inférieur à $${-j}$.` }
        ]);
        return exo({
          title: 'Trouver un contre-exemple', skill: 'Montrer qu\'une affirmation générale est fausse',
          statement: `On considère l'affirmation : « ${cas.p} »\n\nParmi les réels ${ligne(melange([cas.c, ...cas.a]))}, un seul est un contre-exemple. Lequel ?`, answer: txt(cas.c),
          hint1: / si /.test(cas.p) ? 'Un contre-exemple vérifie la condition placée après « si », mais pas la conclusion placée après « alors ».' : 'Un contre-exemple est une valeur de $x$ pour laquelle l\'inégalité est fausse.', hint2: 'Teste les quatre nombres un par un, en faisant attention aux signes.',
          solution: `${cas.s} C'est le contre-exemple, et l'affirmation est fausse.\n\nLes trois autres nombres ne la contredisent pas.`
        });
      };
      const contrePremier = () => {
        const premier = (n) => suite(Math.floor(Math.sqrt(n)) - 1, (i) => i + 2).every((f) => n % f);
        let a, b, n;
        do { a = 2 * rnd(2, 15); b = pick([3, 5, 7, 11, 13, 17, 19, 23]); n = 0; while (premier(a * n + b)) n++; } while (G.gcd(a, b) > 1 || n < 2 || n > 5);
        const v = a * n + b; let f = 2; while (v % f) f++;
        return exo({
          title: 'Plus petit contre-exemple', skill: 'Infirmer une conjecture par un contre-exemple',
          statement: `On considère la conjecture : « Pour tout entier naturel $n$, le nombre $${a}n + ${b}$ est un nombre premier. »\n\nQuel est le plus petit entier naturel $n$ qui est un contre-exemple ?`, answer: String(n),
          hint1: 'Calcule les premières valeurs, à partir de $n = 0$, et teste si chacune est un nombre premier.', hint2: 'Pour chaque valeur, cherche un diviseur parmi $3$, $5$, $7$, $11$…',
          solution: `${suite(n, (i) => `Pour $n = ${i}$ : on obtient $${a * i + b}$, qui est premier.`).join('\n\n')}\n\nPour $n = ${n}$ : on obtient $${v} = ${f} \\times ${v / f}$, qui n'est pas premier.\n\nLe plus petit contre-exemple est donc $n = ${n}$, et la conjecture est fausse.`
        });
      };
      const NON = { '<': '\\geqslant', '>': '\\leqslant', '\\leqslant': '>', '\\geqslant': '<' }, FAUX = { '<': '>', '>': '<', '\\leqslant': '\\geqslant', '\\geqslant': '\\leqslant' };
      const negationSimple = () => {
        const op = pick(Object.keys(NON)), a = rnd(-9, 9, [0]), large = /slant/.test(op);
        return qcm({
          title: 'Négation d\'une proposition', skill: 'Formuler la négation d\'une proposition simple',
          statement: `Soit $x$ un réel. Quelle est la négation de la proposition « $x ${op} ${a}$ » ?`,
          options: [`$x ${NON[op]} ${a}$`, `$x ${FAUX[op]} ${a}$`, `$x ${op} ${-a}$`, `$x = ${a}$`],
          hint1: 'La négation est vraie exactement quand la proposition est fausse.', hint2: `Regarde le cas $x = ${a}$ : la proposition est-elle vraie ou fausse pour cette valeur ?`,
          solution: `La proposition est fausse exactement lorsque $x ${NON[op]} ${a}$ : c'est sa négation.\n\nLe nombre $${a}$ lui-même rend la proposition « $x ${op} ${a}$ » ${large ? 'vraie' : 'fausse'} : il ${large ? 'ne vérifie donc pas' : 'vérifie donc'} la négation.`
        });
      };
      const negationDouble = () => {
        const a = rnd(-6, 3), b = a + rnd(3, 8), et = Math.random() < 0.5;
        const [o1, o2] = et ? [pick(['>', '\\geqslant']), pick(['<', '\\leqslant'])] : [pick(['<', '\\leqslant']), pick(['>', '\\geqslant'])], [m, w] = et ? ['et', 'ou'] : ['ou', 'et'];
        return qcm({
          title: 'Négation d\'une proposition', skill: 'Formuler la négation de « A et B » ou de « A ou B »',
          statement: `Soit $x$ un réel. Quelle est la négation de la proposition « $x ${o1} ${a}$ ${m} $x ${o2} ${b}$ » ?`,
          options: [`$x ${NON[o1]} ${a}$ ${w} $x ${NON[o2]} ${b}$`, `$x ${NON[o1]} ${a}$ ${m} $x ${NON[o2]} ${b}$`, `$x ${FAUX[o1]} ${a}$ ${w} $x ${FAUX[o2]} ${b}$`, `$x ${NON[o1]} ${a}$ ${w} $x ${o2} ${b}$`],
          hint1: `Que devient le mot « ${m} » dans la négation d'une proposition de la forme « $A$ ${m} $B$ » ?`, hint2: 'Prends ensuite la négation de chacune des deux inégalités, en distinguant inégalité large et inégalité stricte.',
          solution: `La négation de « $A$ ${m} $B$ » est « non $A$ ${w} non $B$ ».\n\nLa négation de « $x ${o1} ${a}$ » est « $x ${NON[o1]} ${a}$ », et celle de « $x ${o2} ${b}$ » est « $x ${NON[o2]} ${b}$ ».\n\nLa négation cherchée est donc « $x ${NON[o1]} ${a}$ ${w} $x ${NON[o2]} ${b}$ ».`
        });
      };
      const reciproque = () => {
        const k = rnd(2, 12), j = rnd(2, 9), m = pick([2, 3, 5]), RE = 'Soit $x$ un réel. ';
        const [cadre, P, Q, vraie, raison] = pick([
          [RE, `$x = ${k}$`, `$x^2 = ${k * k}$`, false, `le nombre $${-k}$ a pour carré $${k * k}$, mais il est différent de $${k}$`],
          [RE, `$x > ${k + j}$`, `$x > ${k}$`, false, `le nombre $${k + 1}$ est strictement supérieur à $${k}$, mais pas à $${k + j}$`],
          [RE, `$x < ${k}$`, `$x < ${k + j}$`, false, `le nombre $${k}$ est strictement inférieur à $${k + j}$, mais pas à $${k}$`],
          [RE, `$x = ${k}$`, `$x + ${j} = ${k + j}$`, true, `si $x + ${j} = ${k + j}$, on retire $${j}$ aux deux membres et l'on trouve $x = ${k}$`],
          [RE, `$x > ${k}$`, `$${j}x > ${k * j}$`, true, `si $${j}x > ${k * j}$, on divise les deux membres par $${j}$, qui est strictement positif, et l'on trouve $x > ${k}$`],
          ['Soit $n$ un entier. ', `$n$ est un multiple de $${j * m}$`, `$n$ est un multiple de $${m}$`, false, `le nombre $${m}$ est un multiple de $${m}$, mais pas de $${j * m}$`],
          ['Soit $ABCD$ un quadrilatère. ', '$ABCD$ est un carré', '$ABCD$ est un rectangle', false, 'un rectangle de longueur $3$ cm et de largeur $2$ cm n\'est pas un carré'],
          ['Soit $ABCD$ un quadrilatère. ', '$ABCD$ est un losange', '$ABCD$ est un parallélogramme', false, 'un parallélogramme dont deux côtés consécutifs mesurent $2$ cm et $3$ cm n\'est pas un losange'],
          ['Soient $A$, $B$ et $I$ trois points, avec $A$ et $B$ distincts. ', '$I$ est le milieu de $[AB]$', '$IA = IB$', false, 'si $IAB$ est un triangle équilatéral, on a $IA = IB$, mais $I$ n\'est pas le milieu de $[AB]$'],
          ['Soit $ABC$ un triangle. ', '$ABC$ est rectangle en $A$', '$BC^2 = AB^2 + AC^2$', true, 'c\'est la réciproque du théorème de Pythagore']
        ]);
        const rec = `si ${Q}, alors ${P}`;
        return qcm({
          title: 'Réciproque d\'une implication', skill: 'Énoncer une réciproque et dire si elle est vraie',
          statement: `${cadre}L'implication « si ${P}, alors ${Q} » est vraie.\n\nQue peut-on dire de sa réciproque ?`,
          options: [`La réciproque est « ${rec} » ; elle est ${vraie ? 'vraie' : 'fausse'}.`, `La réciproque est « ${rec} » ; elle est ${vraie ? 'fausse' : 'vraie'}.`,
            `La réciproque est « si on n'a pas (${Q}), alors on n'a pas (${P}) » ; elle est vraie.`, `La réciproque est « si on n'a pas (${P}), alors on n'a pas (${Q}) » ; elle est ${vraie ? 'fausse' : 'vraie'}.`],
          hint1: 'La réciproque de « si $P$, alors $Q$ » s\'obtient en échangeant $P$ et $Q$.', hint2: 'Pour savoir si la réciproque est vraie, cherche d\'abord un contre-exemple.',
          solution: `La réciproque est « ${rec} ».\n\nElle est ${vraie ? 'vraie' : 'fausse'} : ${raison}.\n\nQuand une implication est vraie, sa réciproque peut être vraie ou fausse : il faut l'étudier à part.`
        });
      };
      const convertir = () => {
        const [de, vers, f, fait] = pick([['m²', 'cm²', 10000, '$1$ m² vaut $10\\,000$ cm²'], ['cm²', 'm²', 1 / 10000, '$1$ m² vaut $10\\,000$ cm²'], ['cm³', 'L', 1 / 1000, '$1$ L, c\'est-à-dire $1$ dm³, vaut $1\\,000$ cm³'], ['L', 'cm³', 1000, '$1$ L, c\'est-à-dire $1$ dm³, vaut $1\\,000$ cm³'], ['m³', 'L', 1000, '$1$ m³ vaut $1\\,000$ L'], ['L', 'm³', 1 / 1000, '$1$ m³ vaut $1\\,000$ L']]);
        const x = f > 1 ? pick([rnd(2, 40) / 10, rnd(2, 95) / 100]) : (f === 1 / 10000 ? rnd(2, 95) * 100 : rnd(2, 95) * 50), y = G.roundNum(x * f, 6), k = f > 1 ? f : Math.round(1 / f);
        return exo({
          title: 'Convertir une unité d\'aire ou de volume', skill: 'Convertir des unités d\'aire et de volume',
          statement: `Convertir $${nb(x)}$ ${de} en ${vers}.`, answer: txt(y),
          hint1: /²/.test(de) ? 'Un carré de $1$ m de côté est un carré de $100$ cm de côté : combien contient-il de carrés de $1$ cm de côté ?' : /m³/.test(de + vers) && !/cm³/.test(de + vers) ? 'Un litre est le volume d\'un cube de $1$ dm de côté. Combien faut-il de ces cubes pour remplir un cube de $1$ m de côté ?' : 'Un litre est le volume d\'un cube de $1$ dm de côté, c\'est-à-dire de $10$ cm de côté.',
          hint2: `L'unité « ${vers} » est plus ${f > 1 ? 'petite' : 'grande'} que l'unité « ${de} » : le nombre cherché est plus ${f > 1 ? 'grand' : 'petit'}.`,
          solution: `On sait que ${fait}. On ${f > 1 ? 'multiplie' : 'divise'} donc par $${nb(k)}$.\n\n$${nb(x)} ${f > 1 ? '\\times' : '\\div'} ${nb(k)} = ${nb(y)}$ : on trouve $${nb(y)}$ ${vers}.`
        });
      };
      const vitesse = () => {
        const v = pick([2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 35, 40, 50, 60, 70]), h = v * 3.6, versMs = Math.random() < 0.5;
        const qui = v <= 5 ? 'Un coureur' : v <= 12.5 ? 'Un cycliste' : v <= 35 ? 'Une voiture' : 'Un train';
        return exo({
          title: 'Convertir une vitesse', skill: 'Passer des km/h aux m/s et inversement',
          statement: `${qui} se déplace à la vitesse de $${nb(versMs ? h : v)}$ ${versMs ? 'km/h' : 'm/s'}. Quelle est cette vitesse, en ${versMs ? 'm/s' : 'km/h'} ?`, answer: txt(versMs ? v : h),
          hint1: versMs ? 'Quelle distance, en mètres, est parcourue en une heure ? Combien y a-t-il de secondes dans une heure ?' : 'Quelle distance, en mètres, est parcourue en une heure, c\'est-à-dire en $3\\,600$ secondes ?', hint2: versMs ? 'Divise le nombre de mètres par $3\\,600$.' : 'Convertis ensuite cette distance en kilomètres.',
          solution: versMs ? `En une heure, c'est-à-dire en $3\\,600$ s, la distance parcourue est $${nb(h)}$ km, soit $${nb(h * 1000)}$ m.\n\n$${nb(h * 1000)} \\div 3\\,600 = ${nb(v)}$ : la vitesse est $${nb(v)}$ m/s.`
            : `En une heure, c'est-à-dire en $3\\,600$ s, la distance parcourue en mètres est $${nb(v)} \\times 3\\,600 = ${nb(v * 3600)}$, soit $${nb(h)}$ km.\n\nLa vitesse est donc $${nb(h)}$ km/h.`
        });
      };
      const probleme = () => {
        if (Math.random() < 0.5) {
          const v = pick([5, 7.5, 10, 15, 20, 25, 30]), t = rnd(2, 12) * 4;
          return exo({
            title: 'Problème de conversion', skill: 'Résoudre un problème avec des conversions d\'unités',
            statement: `Un véhicule roule à la vitesse constante de $${nb(v * 3.6)}$ km/h. Quelle distance, en mètres, parcourt-il en $${t}$ secondes ?`, answer: txt(v * t),
            hint1: 'La durée est en secondes et la distance demandée en mètres : dans quelle unité faut-il exprimer la vitesse ?', hint2: 'Pour passer des km/h aux m/s, on divise par $3{,}6$.',
            solution: `On convertit la vitesse : $${nb(v * 3.6)} \\div 3{,}6 = ${nb(v)}$, soit $${nb(v)}$ m/s.\n\nEn $${t}$ s, le véhicule parcourt en mètres $${nb(v)} \\times ${t} = ${nb(v * t)}$.`
          });
        }
        const a = rnd(5, 9) * 10, b = rnd(2, 4) * 10, h = rnd(2, 5) * 10, V = a * b * h;
        return exo({
          title: 'Problème de conversion', skill: 'Résoudre un problème avec des conversions d\'unités',
          statement: `Un aquarium a la forme d'un pavé droit de dimensions $${a}$ cm, $${b}$ cm et $${h}$ cm. Quelle est sa contenance, en litres ?`, answer: txt(V / 1000),
          hint1: 'Calcule d\'abord le volume du pavé droit, dans l\'unité donnée par les dimensions.', hint2: 'Convertis ensuite : un litre est le volume d\'un cube de $10$ cm de côté.',
          solution: `Le volume, en cm³, est $${a} \\times ${b} \\times ${h} = ${nb(V)}$.\n\nOr $1$ L vaut $1\\,000$ cm³ : $${nb(V)} \\div 1\\,000 = ${nb(V / 1000)}$. La contenance est $${nb(V / 1000)}$ L.`
        });
      };
      return tire(tier, { 1: [contreMultiples, convertir], 2: [contreReels, negationSimple, vitesse], 3: [negationDouble, reciproque, probleme], 4: [contrePremier] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N1"] = "73cef3";
