// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX2arg(k, m) {
    let kk = ((k % (2 * m)) + 2 * m) % (2 * m);
    if (kk > m) kk -= 2 * m;
    return this._xpi(this._Tq(kk, m));
  },
_xTX2argz(tier) {
    const a = this.randInt(1, 5); const A = a === 1 ? '' : String(a);
    const r2 = '\\frac{\\sqrt{2}}{2}'; const r3 = '\\frac{\\sqrt{3}}{2}'; const h = '\\frac{1}{2}';
    const cases = [
      [String(a), 0, 1, String(a), '1', '0'], [`-${a}`, 1, 1, String(a), '-1', '0'],
      [`${A}i`, 1, 2, String(a), '0', '1'], [`-${A}i`, -1, 2, String(a), '0', '-1'],
      [this._TGSX_cplx(a, a), 1, 4, `${A}\\sqrt{2}`, r2, r2], [this._TGSX_cplx(a, -a), -1, 4, `${A}\\sqrt{2}`, r2, `-${r2}`],
      [this._TGSX_cplx(-a, a), 3, 4, `${A}\\sqrt{2}`, `-${r2}`, r2], [this._TGSX_cplx(-a, -a), -3, 4, `${A}\\sqrt{2}`, `-${r2}`, `-${r2}`],
      [`${A}\\sqrt{3} + ${A}i`, 1, 6, String(2 * a), r3, h], [`${a} + ${A}\\sqrt{3}i`, 1, 3, String(2 * a), h, r3],
      [`-${A}\\sqrt{3} + ${A}i`, 5, 6, String(2 * a), `-${r3}`, h], [`${a} - ${A}\\sqrt{3}i`, -1, 3, String(2 * a), h, `-${r3}`]
    ];
    const [z, k, m, mod, co, si] = this.randChoice(cases);
    const th = this._TGSX_angle(k, m);
    return this.makeExact('TX2', tier, 'Argument d\'un nombre complexe',
      'Déterminer un argument d\'un nombre complexe',
      `Déterminer l'argument $\\theta \\in ]-\\pi ; \\pi]$ du nombre complexe $z = ${z}$.`,
      this._xTX2arg(k, m),
      'Calcule $|z|$, puis cherche $\\theta$ tel que $\\cos\\theta = \\frac{\\mathrm{Re}(z)}{|z|}$ et $\\sin\\theta = \\frac{\\mathrm{Im}(z)}{|z|}$.',
      `$|z| = ${mod}$ ; le signe de la partie réelle et celui de la partie imaginaire indiquent le quadrant.`,
      `$|z| = ${mod}$, donc $\\cos\\theta = ${co}$ et $\\sin\\theta = ${si}$. L'unique réel de $]-\\pi ; \\pi]$ qui convient est $\\theta = ${th}$.`,
      { instruction: 'Saisir θ en radians (touche π ou « pi »), par exemple -3π/4.' });
  },
_xTX2conj(tier) {
    const r = this.randInt(2, 6); const m = this.randChoice([2, 3, 4, 6]);
    let k;
    do { k = this.randInt(-m + 1, m - 1); } while (k === 0 || this.gcd(Math.abs(k), m) !== 1);
    const op = this.randInt(0, 2);
    const [K, M] = op === 0 ? [-k, m] : op === 1 ? [k + m, m] : [2 * k + m, 2 * m];
    const expo = (kk, mm) => { const t = this._TGSX_angle(kk, mm); return t === '0' ? `${r}` : `${r}e^{${t.startsWith('-') ? `-i${t.slice(1)}` : `i${t}`}}`; };
    const w = ['\\overline{z}', '-z', 'iz'][op];
    let kk = ((K % (2 * M)) + 2 * M) % (2 * M); if (kk > M) kk -= 2 * M;
    const q = this._Tq(kk, M);
    const th = this._TGSX_angle(k, m);
    const why = [
      `$\\overline{re^{i\\theta}} = re^{-i\\theta}$, donc $\\overline{z} = ${r}e^{-i\\left(${th}\\right)}$`,
      `$-1 = e^{i\\pi}$, donc $-z = e^{i\\pi} \\times ${expo(k, m)} = ${r}e^{i\\left(${th} + \\pi\\right)}$`,
      `$i = e^{i\\frac{\\pi}{2}}$, donc $iz = e^{i\\frac{\\pi}{2}} \\times ${expo(k, m)} = ${r}e^{i\\left(${th} + \\frac{\\pi}{2}\\right)}$`
    ][op];
    const qq = this.makeExact('TX2', tier, 'Conjugué, opposé et produit par $i$ en forme exponentielle',
      'Calculer dans la forme exponentielle',
      `Soit $z = ${expo(k, m)}$. Écrire $${w}$ sous forme exponentielle.`,
      `(${r};${q})`,
      ['Utilise $\\overline{re^{i\\theta}} = re^{-i\\theta}$.', 'Écris $-1$ sous forme exponentielle : $-1 = e^{i\\pi}$.', 'Écris $i$ sous forme exponentielle : $i = e^{i\\frac{\\pi}{2}}$.'][op] + ' Le module ne change pas.',
      `${why}.`,
      `${why}, puis on ramène l'argument dans $]-\\pi ; \\pi]$ : $${w} = ${expo(K, M)}$.`,
      { instruction: 'On écrit le résultat $re^{i\\theta}$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.' });
    qq.acceptedAnswers = [`(${r};${this._xpi(q)})`];
    return qq;
  },
_xTX2angle(tier) {
    const W = [[0, 1, 1, 2], [0, -1, -1, 2], [1, 1, 1, 4], [1, -1, -1, 4], [-1, 1, 3, 4], [-1, -1, -3, 4], [0, 2, 1, 2], [0, -2, -1, 2], [2, 2, 1, 4], [-2, 2, 3, 4]];
    const [wr, wi, k, m] = this.randChoice(W);
    const A = [this.randInt(-4, 4), this.randInt(-4, 4)];
    let d;
    do { d = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (d[0] === 0 && d[1] === 0);
    const e = [wr * d[0] - wi * d[1], wr * d[1] + wi * d[0]];
    const B = [A[0] + d[0], A[1] + d[1]]; const C = [A[0] + e[0], A[1] + e[1]];
    const Z = (P) => this._TGSX_cplx(P[0], P[1]) || '0';
    const w = this._TGSX_cplx(wr, wi);
    const th = this._TGSX_angle(k, m);
    return this.makeExact('TX2', tier, 'Angle orienté et nombres complexes',
      'Utiliser l\'argument de $\\frac{c - a}{b - a}$',
      `Dans le plan complexe, les points $A$, $B$ et $C$ ont pour affixes $a = ${Z(A)}$, $b = ${Z(B)}$ et $c = ${Z(C)}$. Déterminer une mesure, dans $]-\\pi ; \\pi]$, de l'angle orienté $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right)$.`,
      this._xTX2arg(k, m),
      'Une mesure de $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right)$ est un argument de $\\frac{c - a}{b - a}$.',
      `$c - a = ${Z(e)}$ et $b - a = ${Z(d)}$ : calcule le quotient (vérifie-le en multipliant).`,
      `$c - a = ${Z(e)}$ et $b - a = ${Z(d)}$. On vérifie que $(${w})(${Z(d)}) = ${Z(e)}$, donc $\\frac{c - a}{b - a} = ${w}$, dont un argument est $${th}$. Ainsi $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = ${th}$ (modulo $2\\pi$).`,
      { instruction: 'Saisir la mesure en radians (touche π ou « pi »), par exemple -π/2.' });
  },
_xpi(k) {
    const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
    if (!m) return null;
    if (m[2] === '0') return '0';
    return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
  },
_xsq(k, m) {
    if (m === 1 || k === 0) return String(k);
    return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
  },
_TGSX_sqrt(n) {
    if (n === 0) return '0';
    let k = 1; let m = n;
    for (let d = 2; d * d <= m; d++) { while (m % (d * d) === 0) { m /= d * d; k *= d; } }
    if (m === 1) return String(k);
    return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
  },
_TGSX_cplx(a, b) {
    return this.poly([[a, ''], [b, 'i']]);
  },
_TGSX_angle(k, m) {
    const g = this.gcd(k, m); k /= g; m /= g;
    if (m < 0) { k = -k; m = -m; }
    k = ((k % (2 * m)) + 2 * m) % (2 * m);
    if (k > m) k -= 2 * m;
    const g2 = this.gcd(k, m); k /= g2; m /= g2;
    if (k === 0) return '0';
    if (m === 1) return k === 1 ? '\\pi' : '-\\pi';
    const ak = Math.abs(k);
    return (k < 0 ? '-' : '') + `\\frac{${ak === 1 ? '' : ak}\\pi}{${m}}`;
  },
gen_TX2(tier) {
    const xq = this._lyX('TX2', tier, [2, 2, 3, 2][tier - 1]); if (xq) return xq;
    const C = (a, b) => this._TGSX_cplx(a, b);
    const ang = (k, m) => this._TGSX_angle(k, m);
    const EI = 'On écrit le résultat $re^{i\\theta}$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.';
    const EIacc = (r, th) => [`(${r};${this._xpi(th)})`];
    const argPi = (k, m) => { let kk = ((k % (2 * m)) + 2 * m) % (2 * m); if (kk > m) kk -= 2 * m; return this._Tq(kk, m); };
    const expo = (r, k, m) => {
      const t = ang(k, m);
      const rs = r === '1' || r === 1 ? '' : String(r);
      if (t === '0') return rs || '1';
      const arg = t.startsWith('-') ? `-i${t.slice(1)}` : `i${t}`;
      return `${rs}e^{${arg}}`;
    };
    const exact = (lam, s, n, q) => {
      if (n === 0 || s === 0) return 0;
      const a = lam * s * n;
      if (q === 1) return this.frac(a, 2);
      if (a % 2 === 0) { const b = a / 2; return (b === 1 ? '' : b === -1 ? '-' : String(b)) + `\\sqrt{${q}}`; }
      return (a < 0 ? '-' : '') + `\\frac{${Math.abs(a) === 1 ? '' : Math.abs(a)}\\sqrt{${q}}}{2}`;
    };
    const trig = (k, m) => {
      const t = (k / m) * Math.PI;
      const enc = (v) => {
        const c = [[0, 1], [1, 1], [1, 2], [1, 3], [2, 1]].find(([n, q]) => Math.abs(Math.abs(v) - n * Math.sqrt(q) / 2) < 1e-9);
        return [Math.sign(Math.round(v * 1e9)), c[0], c[1]];
      };
      return [enc(Math.cos(t)), enc(Math.sin(t))];
    };
    const remarkable = () => {
      const m = this.randChoice([2, 3, 4, 6]);
      let k;
      do { k = this.randInt(-m + 1, m - 1); } while (k === 0 || this.gcd(k, m) !== 1);
      return [k, m];
    };
    if (tier === 1) {
      if (this.randInt(0, 1) === 0) {
        const T = this.randChoice([[3, 4], [5, 12], [6, 8], [8, 15], [1, 1], [1, 2], [2, 3], [1, 3], [2, 2], [3, 3], [2, 4], [1, 7], [4, 4], [2, 5]]);
        const a = T[0] * this.randChoice([-1, 1]); const b = T[1] * this.randChoice([-1, 1]);
        const [x, y] = this.randInt(0, 1) ? [a, b] : [b, a];
        const m2 = x * x + y * y;
        const r = this._TGSX_sqrt(m2);
        let kq = 1; let mq = m2;
        for (let dd = 2; dd * dd <= mq; dd++) while (mq % (dd * dd) === 0) { mq /= dd * dd; kq *= dd; }
        const qMod = this.makeMcq('TX2', 1, 'Module d\'un nombre complexe',
          "Calculer $|a + ib| = \\sqrt{a^2 + b^2}$",
          `Calculer le module du nombre complexe $z = ${C(x, y)}$.`,
          `$|z| = ${r}$`,
          [`$|z| = ${m2}$`, `$|z| = ${Math.abs(x) + Math.abs(y)}$`, `$|z| = ${this._TGSX_sqrt(Math.abs(x * x - y * y) || 3)}$`, `$|z| = ${this._TGSX_sqrt(m2 + 1)}$`, `$|z| = ${this._TGSX_sqrt(m2 + 2)}$`],
          "$|a + ib| = \\sqrt{a^2 + b^2}$.",
          "Simplifie la racine carrée si possible.",
          `$|z| = \\sqrt{${this.paren(x)}^2 + ${this.paren(y)}^2} = \\sqrt{${m2}}${r === `\\sqrt{${m2}}` ? '' : ' = ' + r}$.`
        );
        return mq === 1 ? qMod : this._Tx(qMod, [kq, mq], 'On écrit $|z| = k\\sqrt{m}$ avec $k$, $m$ entiers et $m$ le plus petit possible : saisir $k\\sqrt{m}$, par exemple 3√2 (touche √ ou « sqrt »), ou le couple (k ; m).', [this._xsq(kq, mq)]);
      }
      const r = this.randInt(1, 6);
      const [k, m] = remarkable();
      const [c, s] = trig(k, m);
      const Z = (cc, ss) => `$z = ${this.poly([[exact(r, ...cc), ''], [exact(r, ...ss), 'i']])}$`;
      const neg = (v) => [-v[0], v[1], v[2]];
      const ans = Z(c, s);
      const cands = [Z(s, c), Z(neg(c), s), Z(c, neg(s)), Z(neg(c), neg(s)), Z([1, 2, 1], s), Z(c, [1, 2, 1])].filter((x) => x !== ans);
      const t = ang(k, m);
      return this.makeMcq('TX2', 1, 'De la forme exponentielle à la forme algébrique',
        "Utiliser $re^{i\\theta} = r\\cos\\theta + ir\\sin\\theta$",
        `Écrire sous forme algébrique $z = ${expo(r, k, m)}$.`,
        ans, cands,
        "$re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$.",
        `Utilise les valeurs remarquables de $\\cos\\left(${t}\\right)$ et $\\sin\\left(${t}\\right)$.`,
        `$z = ${r === 1 ? '' : r}\\left(\\cos\\left(${t}\\right) + i\\sin\\left(${t}\\right)\\right) = ${ans.slice(5, -1)}$.`
      );
    }
    if (tier === 2) {
      const [k, m] = remarkable();
      const [c, s] = trig(k, m);
      const lam = this.randInt(1, 4);
      const R = m === 4 ? lam * Math.SQRT2 : (m === 2 ? lam : 2 * lam);
      const rr = m === 4 ? (lam === 1 ? '\\sqrt{2}' : `${lam}\\sqrt{2}`) : String(m === 2 ? lam : 2 * lam);
      const val = (v) => exact(m === 4 ? lam * 2 : (m === 2 ? lam : 2 * lam), v[0], v[1], v[2]);
      const coord = (v) => (m === 4 ? (v[0] * lam) : val(v));
      const z = this.poly([[coord(c), ''], [coord(s), 'i']]);
      void R;
      if (this.randInt(0, 2) === 0) {
        const cosSin = (th) => `\\cos\\left(${th}\\right) + i\\sin\\left(${th}\\right)`;
        const sinCos = (th) => `\\sin\\left(${th}\\right) + i\\cos\\left(${th}\\right)`;
        const wrap = (r, inner) => (r === '1' ? `$z = ${inner}$` : `$z = ${r}\\left(${inner}\\right)$`);
        const T = (r, kk) => wrap(r, cosSin(ang(kk, m)));
        const ansT = T(rr, k);
        const sameAngle = (kk) => ((kk - k) % (2 * m) + 2 * m) % (2 * m) === 0;
        const candsT = [-k, k + m, m - k].filter((kk) => !sameAngle(kk)).map((kk) => T(rr, kk));
        candsT.push(T(m === 4 ? String(2 * lam) : (m === 2 ? String(lam + 1) : String(lam)), k));
        if (c.join() !== s.join()) candsT.push(wrap(rr, sinCos(ang(k, m))));
        const qT = this.makeMcq('TX2', 2, 'Forme trigonométrique d\'un nombre complexe',
          "Déterminer le module et un argument, puis écrire $z = r(\\cos\\theta + i\\sin\\theta)$",
          `Écrire sous forme trigonométrique le nombre complexe $z = ${z}$.`,
          ansT, candsT,
          "Calcule $|z|$, puis factorise $z$ par $|z|$ : $z = |z|\\left(\\frac{a}{|z|} + i\\frac{b}{|z|}\\right)$.",
          "Reconnais $\\cos\\theta$ et $\\sin\\theta$ parmi les valeurs remarquables, en tenant compte de leurs signes.",
          `$|z| = ${rr}$, puis $\\cos\\theta = ${exact(1, ...c) === 0 ? '0' : exact(1, ...c)}$ et $\\sin\\theta = ${exact(1, ...s) === 0 ? '0' : exact(1, ...s)}$, donc $\\theta = ${ang(k, m)}$ (modulo $2\\pi$). Ainsi ${ansT}.`
        );
        const EIT = 'On écrit le résultat $r(\\cos\\theta + i\\sin\\theta)$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.';
        return m === 4 ? qT : this._Tx(qT, [m === 2 ? lam : 2 * lam, argPi(k, m)], EIT, EIacc(m === 2 ? lam : 2 * lam, argPi(k, m)));
      }
      const A = (r, kk, mm) => `$z = ${expo(r, kk, mm)}$`;
      const ans = A(rr, k, m);
      const cands = [A(rr, -k, m), A(rr, m - k, m), A(rr, k + m, m), A(m === 4 ? 2 * lam : lam * 4, k, m), A(rr, 2 * k + (k % 2 === 0 ? 1 : 0), 2 * m)].filter((x) => x !== ans);
      const q2 = this.makeMcq('TX2', 2, 'Forme exponentielle d\'un nombre complexe',
        "Déterminer le module et un argument",
        `Écrire sous forme exponentielle le nombre complexe $z = ${z}$.`,
        ans, cands,
        "Calcule $|z|$, puis cherche $\\theta$ tel que $\\cos\\theta = \\frac{a}{|z|}$ et $\\sin\\theta = \\frac{b}{|z|}$.",
        "Repère le quadrant grâce aux signes de la partie réelle et de la partie imaginaire.",
        `$|z| = ${rr}$, puis $\\cos\\theta = ${exact(1, ...c) === 0 ? '0' : exact(1, ...c)}$ et $\\sin\\theta = ${exact(1, ...s) === 0 ? '0' : exact(1, ...s)}$, donc $\\theta = ${ang(k, m)}$ (modulo $2\\pi$). Ainsi ${ans}.`
      );
      return m === 4 ? q2 : this._Tx(q2, [m === 2 ? lam : 2 * lam, argPi(k, m)], EI, EIacc(m === 2 ? lam : 2 * lam, argPi(k, m)));
    }
    if (tier === 3) {
      const ms = [2, 3, 4, 6];
      if (this.randInt(0, 1) === 0) {
        const m = this.randChoice(ms); let k;
        do { k = this.randInt(-m + 1, m); } while (k === 0);
        const r = this.randChoice([1, 1, 2, 3]);
        let n;
        do { n = this.randInt(2, r === 3 ? 4 : 6); } while ((n * k) % (2 * m) === 0);
        const base = expo(r, k, m);
        const A = (R, kk, mm) => `$z^{${n}} = ${expo(R, kk, mm)}$`;
        const ans = A(r ** n, n * k, m);
        const cands = [A(r * n, n * k, m), A(r ** n, k, m), A(r ** n, n * k + m, m), A(r ** n, k + n, m), A(r ** n, -n * k, m), A(r ** n + 1, n * k, m)].filter((x) => x !== ans && !/= \d+\$$/.test(x));
        return this._Tx(this.makeMcq('TX2', 3, 'Puissance d\'un nombre complexe (formule de Moivre)',
          "Appliquer $(re^{i\\theta})^n = r^n e^{in\\theta}$",
          `On pose $z = ${base}$. Écrire $z^{${n}}$ sous forme exponentielle, avec un argument dans $]-\\pi ; \\pi]$.`,
          ans, cands,
          "$(re^{i\\theta})^n = r^n e^{in\\theta}$.",
          "Ramène l'argument dans $]-\\pi ; \\pi]$ en retirant un multiple de $2\\pi$.",
          `$z^{${n}} = ${r === 1 ? '' : r + '^{' + n + '}'}e^{i \\times ${n} \\times ${ang(k, m) === '\\pi' ? '\\pi' : '\\left(' + ang(k, m) + '\\right)'}}$, et $${n} \\times ${ang(k, m) === '\\pi' ? '\\pi' : '\\left(' + ang(k, m) + '\\right)'} \\equiv ${ang(n * k, m)} \\pmod{2\\pi}$. Donc ${ans}.`.replace(/\$z\^\{(\d+)\} = /, '$z^{$1} = ')
        ), [r ** n, argPi(n * k, m)], EI, EIacc(r ** n, argPi(n * k, m)));
      }
      const m1 = this.randChoice(ms); const m2 = this.randChoice(ms);
      const k1 = this.randNonZero(-m1 + 1, m1 - 1) || 1; const k2 = this.randNonZero(-m2 + 1, m2 - 1) || 1;
      const r1 = this.randInt(1, 5); const r2 = this.randInt(1, 5);
      const div = this.randInt(0, 1) === 1;
      const L = this.lcm(m1, m2);
      const kk1 = k1 * (L / m1); const kk2 = k2 * (L / m2);
      const kr = div ? kk1 - kk2 : kk1 + kk2;
      const modS = div ? this.frac(r1, r2) : String(r1 * r2);
      const A = (R, kk) => `$${div ? '\\frac{z_1}{z_2}' : 'z_1 z_2'} = ${expo(R, kk, L)}$`;
      const ans = A(modS, kr);
      const cands = [A(modS, div ? kk1 + kk2 : kk1 - kk2), A(div ? String(r1 * r2) : String(r1 + r2), kr), A(modS, div ? kk2 - kk1 : kk1 * kk2), A(div ? this.frac(r2, r1) : String(r1 * r2 + 1), kr), A(modS, kr + L), A(div ? this.frac(r1 + 1, r2) : String(2 * r1 * r2), kr), A(div ? this.frac(3 * r1, r2) : String(r1 * r2 + 2), kr), A(div ? this.frac(r1 + 2, r2) : String(3 * r1 * r2), kr)].filter((x) => x !== ans);
      return this._Tx(this.makeMcq('TX2', 3, div ? 'Quotient en forme exponentielle' : 'Produit en forme exponentielle',
        "Multiplier les modules, additionner les arguments",
        `On pose $z_1 = ${expo(r1, k1, m1)}$ et $z_2 = ${expo(r2, k2, m2)}$. Écrire $${div ? '\\frac{z_1}{z_2}' : 'z_1 z_2'}$ sous forme exponentielle (argument dans $]-\\pi ; \\pi]$).`,
        ans, cands,
        div ? "$\\frac{re^{i\\alpha}}{r'e^{i\\beta}} = \\frac{r}{r'}e^{i(\\alpha - \\beta)}$." : "$re^{i\\alpha} \\times r'e^{i\\beta} = rr'e^{i(\\alpha + \\beta)}$.",
        "Mets les arguments au même dénominateur.",
        `Module : $${div ? `\\frac{|z_1|}{|z_2|} = ${modS}` : `${r1} \\times ${r2} = ${modS}`}$. Argument : $${ang(k1, m1)} ${div ? '-' : '+'} ${/^-/.test(ang(k2, m2)) ? '\\left(' + ang(k2, m2) + '\\right)' : ang(k2, m2)} \\equiv ${ang(kr, L)} \\pmod{2\\pi}$. Donc ${ans}.`
      ), [div ? this._Tq(r1, r2) : r1 * r2, argPi(kr, L)], EI, EIacc(div ? this._Tq(r1, r2) : r1 * r2, argPi(kr, L)));
    }
    if (Math.random() < 0.45) {
      const A0 = [this.randInt(-4, 4), this.randInt(-4, 4)];
      let w0;
      do { w0 = [this.randInt(-4, 4), this.randInt(-4, 4)]; } while (w0[0] === 0 && w0[1] === 0);
      const B0 = [A0[0] + w0[0], A0[1] + w0[1]];
      const s = this.randChoice([1, -1]);
      const AC0 = [-s * w0[1], s * w0[0]];
      const C0 = [A0[0] + AC0[0], A0[1] + AC0[1]];
      const Z = (P) => `$z_C = ${C(P[0], P[1])}$`;
      const ans = Z(C0);
      return this._Tx(this.makeMcq('TX2', 4, 'Construction d\'un triangle rectangle isocèle',
        'Traduire une rotation d\'angle $\\pm\\frac{\\pi}{2}$ par une multiplication par $\\pm i$',
        `Dans le plan complexe, on donne les points $A$ et $B$ d'affixes $z_A = ${C(A0[0], A0[1])}$ et $z_B = ${C(B0[0], B0[1])}$. Déterminer l'affixe $z_C$ du point $C$ tel que $AC = AB$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${s > 0 ? '' : '-'}\\frac{\\pi}{2}$ (le triangle $ABC$ est alors rectangle isocèle en $A$).`,
        ans,
        [[A0[0] - AC0[0], A0[1] - AC0[1]], [B0[0] + AC0[0], B0[1] + AC0[1]], [A0[0] + AC0[1], A0[1] + AC0[0]], [AC0[0], AC0[1]]]
          .filter((P) => P[0] !== C0[0] || P[1] !== C0[1]).map(Z).filter((o, i, arr) => arr.indexOf(o) === i),
        `Les conditions signifient que $\\frac{z_C - z_A}{z_B - z_A} = e^{${s > 0 ? '' : '-'}i\\frac{\\pi}{2}} = ${s > 0 ? 'i' : '-i'}$.`,
        `Calcule $z_B - z_A$, multiplie par $${s > 0 ? 'i' : '-i'}$, puis ajoute $z_A$.`,
        `$z_B - z_A = ${C(w0[0], w0[1])}$ et $z_C - z_A = ${s > 0 ? 'i' : '-i'}(${C(w0[0], w0[1])}) = ${C(AC0[0], AC0[1])}$, donc ${ans}.`
      ), C0, 'Écrire le résultat sous la forme $a + ib$ ($a$ et $b$ réels) et saisir le couple (a ; b).');
    }
    const zA = [this.randInt(-4, 4), this.randInt(-4, 4)];
    let w;
    do { w = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (w[0] === 0 && w[1] === 0);
    const kind = this.randChoice(['rectiso', 'rect', 'align', 'iso']);
    let q;
    let AC;
    if (kind === 'rectiso') { q = [0, this.randChoice([-1, 1])]; }
    else if (kind === 'rect') { q = [0, this.randChoice([-3, -2, 2, 3])]; }
    else if (kind === 'align') { q = [this.randChoice([-2, -1, 2, 3]), 0]; }
    if (kind === 'iso') {
      const [a, b] = this.randChoice([[3, 4], [4, 3], [3, -4], [4, -3]]);
      w = [5 * w[0], 5 * w[1]];
      const ww = [w[0] / 5, w[1] / 5];
      AC = [ww[0] * a - ww[1] * b, ww[0] * b + ww[1] * a];
      q = [a, b];
    } else {
      AC = [w[0] * q[0] - w[1] * q[1], w[0] * q[1] + w[1] * q[0]];
    }
    const zB = [zA[0] + w[0], zA[1] + w[1]];
    const zC = [zA[0] + AC[0], zA[1] + AC[1]];
    const qs = kind === 'iso' ? this.poly([[`\\frac{${q[0]}}{5}`, ''], [q[1] < 0 ? `-\\frac{${-q[1]}}{5}` : `\\frac{${q[1]}}{5}`, 'i']]) : C(q[0], q[1]);
    const L = {
      rectiso: 'Le triangle $ABC$ est rectangle isocèle en $A$',
      rect: 'Le triangle $ABC$ est rectangle en $A$, mais pas isocèle',
      align: 'Les points $A$, $B$ et $C$ sont alignés',
      iso: 'Le triangle $ABC$ est isocèle en $A$, mais pas rectangle'
    };
    const just = {
      rectiso: `$|q| = 1$ donc $AC = AB$, et $q$ est imaginaire pur donc $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\pm\\frac{\\pi}{2}$`,
      rect: `$q$ est imaginaire pur donc $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\pm\\frac{\\pi}{2}$, mais $|q| = ${Math.abs(q[1])} \\neq 1$ donc $AC \\neq AB$`,
      align: `$q$ est réel donc $\\overrightarrow{AC}$ et $\\overrightarrow{AB}$ sont colinéaires`,
      iso: `$|q| = \\sqrt{\\frac{9}{25} + \\frac{16}{25}} = 1$ donc $AC = AB$, mais $q$ n'est pas imaginaire pur`
    };
    return this.makeMcq('TX2', 4, 'Nature d\'un triangle avec les nombres complexes',
      "Interpréter module et argument de $\\frac{z_C - z_A}{z_B - z_A}$",
      `Dans le plan complexe, on considère les points $A$, $B$, $C$ d'affixes $z_A = ${C(zA[0], zA[1])}$, $z_B = ${C(zB[0], zB[1])}$ et $z_C = ${C(zC[0], zC[1])}$. En calculant $q = \\frac{z_C - z_A}{z_B - z_A}$, déterminer la nature de la figure $ABC$.`,
      L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
      "$\\left|\\frac{z_C - z_A}{z_B - z_A}\\right| = \\frac{AC}{AB}$ et $\\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) = (\\overrightarrow{AB}, \\overrightarrow{AC})$.",
      `$z_B - z_A = ${C(w[0], w[1])}$ et $z_C - z_A = ${C(AC[0], AC[1])}$.`,
      `$q = \\frac{${C(AC[0], AC[1]).replace(/^(-?\d+)$/, '($1)')}}{${C(w[0], w[1]).replace(/^(-?\d+)$/, '($1)')}} = ${qs}$ : ${just[kind]}. ${L[kind]}.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX2: { 1: ['_xTX2argz'], 2: ['_xTX2conj'], 4: ['_xTX2angle'] }
}, window.MathsLyceeGenerators._LYX);
(window.MathsChapitres = window.MathsChapitres || {})["TX2"] = "ee67ee";
