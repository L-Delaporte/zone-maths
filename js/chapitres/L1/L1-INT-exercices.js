// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_INT(tier) {
    const more = this._PSA_more('L1INT', tier);
    if (more) return more;
    const R = this._L1Q();
    const arg = (a) => this.coefStr(a, 'x');
    const I = (v) => `$I = ${v}$`;
    if (tier === 1) {
      const fam = this.randChoice(['poly', 'poly', 'trig', 'inv']);
      if (fam === 'poly') {
        const al = this.randInt(-3, 3);
        const be = this.randInt(-4, 4);
        const ga = this.randInt(-5, 5);
        const p = this.randInt(-3, 2);
        const q = p + this.randInt(1, 3);
        if (al === 0 && be === 0 && ga === 0) return this.generateL1_INT(1);
        const F = (x) => R.add(R.add(R.Q(al * x ** 3, 3), R.Q(be * x * x, 2)), R.Q(ga * x));
        const val = R.sub(F(q), F(p));
        const f = this.poly([[al, 'x^2'], [be, 'x'], [ga, '']]);
        const Fs = this.poly([[R.s(R.Q(al, 3)), 'x^3'], [R.s(R.Q(be, 2)), 'x^2'], [ga, 'x']]);
        const wrong1 = R.add(R.sub(F(q), F(p)), R.Q(al * (q - p)));
        return this.makeMcq(
          'L1-INT', 1, "Intégrale d'un polynôme",
          'Calculer une intégrale à l\'aide d\'une primitive',
          `Calculer $I = \\displaystyle\\int_{${p}}^{${q}} (${f}) \\, dx$.`,
          I(R.s(val)),
          [I(R.s(R.add(F(q), F(p)))), I(R.s(R.sub(F(p), F(q)))), I(R.s(wrong1)), I(R.s(R.add(val, R.Q(1)))), I(R.s(R.sub(val, R.Q(1)))), I(R.s(R.add(val, R.Q(be * (q - p), 2))))],
          'Détermine une primitive $F$ de l\'intégrande.',
          `Prends la primitive $F : x \\mapsto ${Fs}$, puis calcule $F(${q}) - F(${p})$.`,
          `$I = \\left[${Fs}\\right]_{${p}}^{${q}} = ${R.s(F(q))}${F(p)[0] === 0 ? '' : ` - ${this.paren(R.s(F(p)))} = ${R.s(val)}`}$.`
        );
      }
      if (fam === 'trig') {
        const k = this.randInt(1, 6);
        const isSin = this.randInt(0, 1) === 1;
        const up = isSin ? (k === 1 ? '\\pi' : `\\frac{\\pi}{${k}}`) : `\\frac{\\pi}{${2 * k}}`;
        const val = isSin ? R.Q(2, k) : R.Q(1, k);
        const fn = isSin ? `\\sin(${arg(k)})` : `\\cos(${arg(k)})`;
        return this.makeMcq(
          'L1-INT', 1, "Intégrale d'une fonction trigonométrique",
          'Utiliser les primitives de $\\sin(kx)$ et $\\cos(kx)$',
          `Calculer $I = \\displaystyle\\int_0^{${up}} ${fn} \\, dx$.`,
          I(R.s(val)),
          [I(R.s(R.mul(val, R.Q(k * k)))), I(R.s(R.neg(val))), I('0'), I(R.s(R.mul(val, R.Q(1, 2))))],
          isSin ? `Une primitive de $${fn}$ est $-\\frac{1}{${k}}\\cos(${arg(k)})$.`.replace('\\frac{1}{1}', '') : `Une primitive de $${fn}$ est $\\frac{1}{${k}}\\sin(${arg(k)})$.`.replace('\\frac{1}{1}', ''),
          'Évalue la primitive aux deux bornes.',
          isSin
            ? `$I = \\left[-${k === 1 ? '' : `\\frac{1}{${k}}`}\\cos(${arg(k)})\\right]_0^{${up}} = ${k === 1 ? '' : `\\frac{1}{${k}}`}(1 - \\cos\\pi) = ${R.s(val)}$.`
            : `$I = \\left[${k === 1 ? '' : `\\frac{1}{${k}}`}\\sin(${arg(k)})\\right]_0^{${up}} = ${k === 1 ? '' : `\\frac{1}{${k}}`}\\sin\\frac{\\pi}{2} = ${R.s(val)}$.`
        );
      }
      const a = this.randInt(1, 6);
      const N = this.randInt(2, 9);
      const lnN = `\\ln(${N})`;
      return this.makeMcq(
        'L1-INT', 1, "Intégrale de $\\frac{1}{x}$",
        'Utiliser la primitive $\\ln|x|$',
        `Calculer $I = \\displaystyle\\int_1^{${N}} \\frac{${a}}{x} \\, dx$.`,
        I(this.coefStr(a, lnN)),
        [[I(`${this.frac(a, N)}`), a / N], [I(this.coefStr(a + 1, lnN)), (a + 1) * Math.log(N)], [I(`${a * (N - 1)}`), a * (N - 1)], [I(`\\ln(${a * N})`), Math.log(a * N)]]
          .filter(([, v]) => Math.abs(v - a * Math.log(N)) > 1e-9).map(([x]) => x),
        'Une primitive de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ est $\\ln x$.',
        'Pense à $\\ln 1 = 0$.',
        `$I = ${a === 1 ? '' : a}\\left[\\ln x\\right]_1^{${N}} = ${a === 1 ? '' : a}(\\ln ${N} - \\ln 1) = ${this.coefStr(a, lnN)}$.`
      );
    }
    if (tier === 2) {
      const fam = this.randChoice(['xexp', 'xcos', 'xsin', 'xnln']);
      const C = ' + C';
      if (fam === 'xnln') {
        const n = this.randInt(1, 6);
        const m = n + 1;
        const ans = `$${this.poly([[this.frac(1, m), `x^{${m}}\\ln x`], [this.frac(-1, m * m), `x^{${m}}`]]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`;
        const xn = n === 1 ? 'x' : `x^${n}`;
        return this._L1x(this.makeMcq(
          'L1-INT', 2, 'Intégration par parties avec un logarithme',
          'Choisir $u = \\ln x$ et $v\' = x^n$',
          `Déterminer une primitive sur $]0 ; +\\infty[$ de $f(x) = ${xn}\\ln x$.`,
          ans,
          [
            `$${this.poly([[this.frac(1, m), `x^{${m}}\\ln x`], [this.frac(1, m * m), `x^{${m}}`]]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`,
            `$${this.poly([[this.frac(1, m), `x^{${m}}\\ln x`], [this.frac(-1, m), `x^{${m}}`]]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`,
            `$${this.poly([[n, `${n === 1 ? '' : n === 2 ? 'x' : `x^${n - 1}`}\\ln x`], [1, n === 1 ? '' : n === 2 ? 'x' : `x^${n - 1}`]])}${C}$`,
            `$${this.poly([[this.frac(1, m), `x^{${m}}`], [-1, 'x']]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`
          ],
          `Pose $u(x) = \\ln x$ et $v'(x) = ${xn}$, donc $u'(x) = \\frac{1}{x}$ et $v(x) = \\frac{x^${m}}{${m}}$.`,
          '$\\int u v\' = uv - \\int u\' v$.',
          `On pose $u(x) = \\ln x$ et $v'(x) = ${xn}$, d'où $u'(x) = \\frac{1}{x}$ et $v(x) = \\frac{x^${m}}{${m}}$. Par IPP : $\\int ${xn}\\ln x \\, dx = \\frac{x^${m}}{${m}}\\ln x - \\int \\frac{x^${n === 1 ? '' : n}}{${m}} \\, dx = ${ans.slice(1, -1)}$.`.replace('x^}', 'x}')
        ), this._L1tup([[1, m], [-1, m * m]]), `Écrire $F(x) = \\alpha x^${m}\\ln x + \\beta x^${m}$ et saisir (α ; β), par exemple (1/2;-1/4).`);
      }
      const a = this.randChoice(fam === 'xexp' ? [-3, -2, -1, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5]);
      const ia = this.frac(1, a);
      const b = fam === 'xexp' ? this.randInt(-3, 3) : 0;
      const ia2 = this.frac(1, a * a);
      const kk = fam === 'xexp' ? 1 : this.randChoice([1, 1, 2, 3, 4, -1, -2, -3]);
      const kx = this.coefStr(kk, 'x');
      const ik = this.frac(kk, a); const ik2 = this.frac(kk, a * a);
      const nik = this.frac(-kk, a); const nik2 = this.frac(-kk, a * a);
      let ans; let d; let uv; let sol;
      if (fam === 'xexp') {
        const e = `e^{${arg(a)}}`;
        const P = (c1, c0) => { const inn = this.poly([[c1, 'x'], [c0, '']]); return `${/ /.test(inn) ? `\\left(${inn}\\right)` : inn}${e}${C}`; };
        const xb = this.poly([[1, 'x'], [b, '']]);
        ans = `$${P(ia, this.frac(a * b - 1, a * a))}$`;
        d = [`$${P(ia, this.frac(a * b + 1, a * a))}$`, `$${P(ia, this.frac(b - 1, a))}$`, `$${P(a, a * b - 1)}$`, `$${P(1, this.frac(a * b - 1, a))}$`, `$${P(ia, this.frac(-1, a * a))}$`, `$${P(1, b)}$`, `$${P(ia, this.frac(b, a))}$`];
        uv = `$u(x) = ${xb}$ et $v'(x) = ${e}$, donc $u'(x) = 1$ et $v(x) = ${this.coefStr(ia, e)}$`;
        sol = `$\\int (${xb})${e} \\, dx = ${this.coefStr(ia, `(${xb})` + e)} - \\int ${this.coefStr(ia, e)} \\, dx = ${ans.slice(1, -1)}$`;
      } else if (fam === 'xcos') {
        const s = `\\sin(${arg(a)})`; const c = `\\cos(${arg(a)})`;
        ans = `$${this.poly([[ik, 'x' + s], [ik2, c]])}${C}$`;
        d = [`$${this.poly([[nik, 'x' + s], [ik2, c]])}${C}$`, `$${this.poly([[ik2, 'x' + c], [nik, s]])}${C}$`, `$${this.poly([[ik, 'x' + c], [ik2, s]])}${C}$`, `$${this.poly([[ik2, 'x' + s], [ik, c]])}${C}$`, `$${this.poly([[ik, 'x' + s], [nik2, c]])}${C}$`, `$${this.poly([[ik, 'x' + s], [ik, c]])}${C}$`, `$${this.poly([[kk * a, 'x' + s], [kk, c]])}${C}$`];
        uv = `$u(x) = ${kx}$ et $v'(x) = ${c}$, donc $u'(x) = ${kk}$ et $v(x) = ${this.coefStr(ia, s)}$`;
        sol = `$\\int ${kx}${c} \\, dx = ${this.coefStr(ik, 'x' + s)} - \\int ${this.coefStr(ik, s)} \\, dx = ${ans.slice(1, -1)}$`;
      } else {
        const s = `\\sin(${arg(a)})`; const c = `\\cos(${arg(a)})`;
        ans = `$${this.poly([[nik, 'x' + c], [ik2, s]])}${C}$`;
        d = [`$${this.poly([[nik, 'x' + s], [ik2, c]])}${C}$`, `$${this.poly([[ik2, 'x' + c], [nik, s]])}${C}$`, `$${this.poly([[ik, 'x' + c], [ik2, s]])}${C}$`, `$${this.poly([[nik, 'x' + c], [nik2, s]])}${C}$`, `$${this.poly([[nik, 'x' + c], [ik, s]])}${C}$`, `$${this.poly([[-kk * a, 'x' + c], [kk, s]])}${C}$`];
        uv = `$u(x) = ${kx}$ et $v'(x) = ${s}$, donc $u'(x) = ${kk}$ et $v(x) = ${this.coefStr(this.frac(-1, a), c)}$`;
        sol = `$\\int ${kx}${s} \\, dx = ${this.coefStr(nik, 'x' + c)} + \\int ${this.coefStr(ik, c)} \\, dx = ${ans.slice(1, -1)}$`;
      }
      const fx = fam === 'xexp' ? `${b === 0 ? 'x' : `(${this.poly([[1, 'x'], [b, '']])})`}e^{${arg(a)}}` : fam === 'xcos' ? `${kx}\\cos(${arg(a)})` : `${kx}\\sin(${arg(a)})`;
      const ein = fam === 'xexp'
        ? [this._L1tup([[1, a], [a * b - 1, a * a]]), `Écrire $F(x) = (\\alpha x + \\beta)e^{${arg(a)}}$ et saisir (α ; β), par exemple (1/2;-3/4).`]
        : fam === 'xcos'
          ? [this._L1tup([[kk, a], [kk, a * a]]), `Écrire $F(x) = \\alpha x\\sin(${arg(a)}) + \\beta\\cos(${arg(a)})$ et saisir (α ; β), par exemple (1/2;-3/4).`]
          : [this._L1tup([[-kk, a], [kk, a * a]]), `Écrire $F(x) = \\alpha x\\cos(${arg(a)}) + \\beta\\sin(${arg(a)})$ et saisir (α ; β), par exemple (1/2;-3/4).`];
      return this._L1x(this.makeMcq(
        'L1-INT', 2, 'Intégration par parties',
        'Choisir $u$ et $v\'$ et appliquer $\\int uv\' = uv - \\int u\'v$',
        `Déterminer une primitive sur $\\mathbb{R}$ de $f(x) = ${fx}$.`,
        ans, d,
        `Pose ${uv}.`,
        'Formule : $\\int u v\' = u v - \\int u\' v$.',
        `On pose ${uv}. Par intégration par parties : ${sol}.`
      ), ein[0], ein[1]);
    }
    if (tier === 3) {
      const fam = this.randChoice(['des', 'des', 'lnquot', 'power']);
      if (fam === 'des') {
        const p = this.randInt(-4, 3);
        const q = p + this.randInt(1, 4);
        const al = this.randInt(0, 3);
        let be = this.randInt(-5, 5);
        if (al * p + be === 0 || al * q + be === 0) be += 1;
        if (al * p + be === 0 || al * q + be === 0) be += 1;
        const A = R.Q(al * p + be, p - q);
        const B = R.Q(al * q + be, q - p);
        const den = `${this._L1fac(p, 'x')}${this._L1fac(q, 'x')}`;
        const num = this.poly([[al, 'x'], [be, '']]);
        const AB = (x, y) => `$a = ${R.s(x)}$ et $b = ${R.s(y)}$`;
        return this._L1x(this.makeMcq(
          'L1-INT', 3, 'Décomposition en éléments simples',
          'Décomposer une fraction rationnelle pour l\'intégrer',
          `Déterminer les réels $a$ et $b$ tels que, pour tout $x \\notin \\{${p}, ${q}\\}$ : $\\dfrac{${num}}{${den}} = \\dfrac{a}{${this.poly([[1, 'x'], [-p, '']])}} + \\dfrac{b}{${this.poly([[1, 'x'], [-q, '']])}}$.`,
          AB(A, B),
          [AB(B, A), AB(R.neg(A), R.neg(B)), AB(R.Q(al * p + be), R.Q(al * q + be)), AB(A, R.neg(B))],
          `Multiplie par $${this._L1fac(p, 'x')}$ puis évalue en $x = ${p}$ pour obtenir $a$.`,
          `De même, multiplie par $${this._L1fac(q, 'x')}$ et évalue en $x = ${q}$.`,
          `$a = \\left.\\dfrac{${num}}{${this.poly([[1, 'x'], [-q, '']])}}\\right|_{x = ${p}} = \\dfrac{${al * p + be}}{${p} - ${this.paren(q)}} = ${R.s(A)}$ et $b = \\left.\\dfrac{${num}}{${this.poly([[1, 'x'], [-p, '']])}}\\right|_{x = ${q}} = \\dfrac{${al * q + be}}{${q} - ${this.paren(p)}} = ${R.s(B)}$. On en déduit une primitive $${this.coefStr(R.s(A), `\\ln|${this.poly([[1, 'x'], [-p, '']])}|`)} ${B[0] < 0 ? '-' : '+'} ${this.coefStr(R.s([Math.abs(B[0]), B[1]]), `\\ln|${this.poly([[1, 'x'], [-q, '']])}|`)}$.`
        ), this._L1tup([A, B]), 'Saisir (a ; b), par exemple (2;-1/3).');
      }
      if (fam === 'lnquot') {
        const m = this.randInt(1, 6);
        const c = this.randInt(1, 9);
        const k = this.randInt(1, 5);
        const top = k * k + c;
        const g = this.gcd(top, c);
        const ratio = c / g === 1 ? `${top / g}` : `\\frac{${top / g}}{${c / g}}`;
        const lnr = c / g === 1 ? `\\ln(${ratio})` : `\\ln\\left(${ratio}\\right)`;
        const coef = this.frac(m, 2);
        const ans = I(this.coefStr(coef, lnr));
        return this.makeMcq(
          'L1-INT', 3, 'Changement de variable $u = x^2 + c$',
          'Reconnaître une forme $\\frac{u\'}{u}$',
          `Calculer $I = \\displaystyle\\int_0^{${k}} \\frac{${m === 1 ? '' : m}x}{x^2 + ${c}} \\, dx$.`,
          ans,
          [I(this.coefStr(m, lnr)), I(this.coefStr(coef, `\\ln(${top})`)), I(this.coefStr(coef, `\\ln(${k * k})`)), I(this.coefStr(this.frac(m, 4), lnr))],
          `Pose $u = x^2 + ${c}$, donc $du = 2x \\, dx$.`,
          `$\\frac{${m === 1 ? '' : m}x}{x^2 + ${c}} = ${coef === '1' ? '' : coef} \\cdot \\frac{2x}{x^2 + ${c}}$.`,
          `Avec $u = x^2 + ${c}$ ($du = 2x \\, dx$), l'intégrande est $${coef === '1' ? '' : coef} \\cdot \\frac{u'}{u}$ : $I = ${coef === '1' ? '' : coef}\\left[\\ln(x^2 + ${c})\\right]_0^{${k}} = ${coef === '1' ? '' : coef}\\left(\\ln ${top} - \\ln ${c}\\right) = ${this.coefStr(coef, lnr)}$.`
        );
      }
      const n = this.randInt(2, 6);
      const c = this.randInt(1, 5);
      const den = 2 * (n + 1);
      const ans = `$\\dfrac{(x^2 + ${c})^{${n + 1}}}{${den}} + C$`;
      return this._L1x(this.makeMcq(
        'L1-INT', 3, 'Primitive de la forme $u\'u^n$',
        'Reconnaître une dérivée composée',
        `Déterminer une primitive sur $\\mathbb{R}$ de $f(x) = x(x^2 + ${c})^{${n}}$.`,
        ans,
        [`$\\dfrac{(x^2 + ${c})^{${n + 1}}}{${n + 1}} + C$`, `$\\dfrac{x^2(x^2 + ${c})^{${n + 1}}}{${den}} + C$`, `$${2 * n}x${this.pow(`(x^2 + ${c})`, n - 1)} + C$`, `$\\dfrac{(x^2 + ${c})^{${n - 1}}}{${2 * (n - 1)}} + C$`.replace('\\dfrac{(x^2 + ' + c + ')^{1}}{2}', '\\dfrac{x^2 + ' + c + '}{2}')],
        `Avec $u(x) = x^2 + ${c}$, on a $u'(x) = 2x$.`,
        `$f = \\frac{1}{2} u' u^{${n}}$ et une primitive de $u'u^n$ est $\\frac{u^{n+1}}{n+1}$.`,
        `Avec $u(x) = x^2 + ${c}$ : $f(x) = \\frac{1}{2} \\cdot 2x(x^2 + ${c})^{${n}} = \\frac{1}{2}u'(x)u(x)^{${n}}$, donc $F(x) = \\frac{1}{2} \\cdot \\frac{(x^2 + ${c})^{${n + 1}}}{${n + 1}} = \\frac{(x^2 + ${c})^{${n + 1}}}{${den}}$ (à une constante près).`
      ), `1/${den}`, `Écrire $F(x) = k(x^2 + ${c})^{${n + 1}}$ et saisir k (fraction irréductible), par exemple 1/8.`);
    }
    const fam = this.randChoice(['pow', 'pow', 'pow', 'harm', 'atan', 'atan', 'exp', 'exp']);
    const L = (v) => `$\\ell = ${v}$`;
    if (fam === 'pow') {
      const p = this.randInt(1, 9);
      const a = this.randInt(1, 9);
      const val = R.Q(a, p + 1);
      const kp = p === 1 ? 'k' : `k^${p}`;
      return this.makeMcq(
        'L1-INT', 4, 'Somme de Riemann',
        'Reconnaître une somme de Riemann et la convertir en intégrale',
        `Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\displaystyle\\sum_{k=1}^{n} \\frac{${a === 1 ? '' : a}${kp}}{n^{${p + 1}}}$.`,
        L(R.s(val)),
        [L(R.s(R.Q(a, p))), L(R.s(R.Q(a, p + 2))), L(R.s(R.Q(a))), L('+\\infty'), L('0')],
        `Écris la somme sous la forme $\\frac{1}{n}\\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$.`,
        `Ici $f(x) = ${this.coefStr(a, p === 1 ? 'x' : `x^${p}`)}$ sur $[0 ; 1]$.`,
        `$\\sum_{k=1}^{n} \\frac{${a === 1 ? '' : a}${kp}}{n^{${p + 1}}} = \\frac{1}{n}\\sum_{k=1}^{n} ${this.coefStr(a, p === 1 ? '\\frac{k}{n}' : `\\left(\\frac{k}{n}\\right)^${p}`)} \\to \\int_0^1 ${this.coefStr(a, p === 1 ? 'x' : `x^${p}`)} \\, dx = ${R.s(val)}$ : somme de Riemann de $f(x) = ${this.coefStr(a, p === 1 ? 'x' : `x^${p}`)}$, continue sur $[0 ; 1]$.`
      );
    }
    if (fam === 'harm') {
      const a = this.randInt(1, 8);
      return this.makeMcq(
        'L1-INT', 4, 'Somme de Riemann et logarithme',
        'Reconnaître une somme de Riemann sur $[0 ; a]$',
        `Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\displaystyle\\sum_{k=1}^{${a === 1 ? 'n' : a + 'n'}} \\frac{1}{n + k}$.`,
        L(`\\ln(${a + 1})`),
        [L(`\\ln(${a})`), L(`${a}`), L('0'), L(`\\ln(${a + 2})`), L('+\\infty')],
        'Factorise par $n$ au dénominateur : $\\frac{1}{n + k} = \\frac{1}{n} \\cdot \\frac{1}{1 + k/n}$.',
        `C'est une somme de Riemann de $x \\mapsto \\frac{1}{1 + x}$ sur $[0 ; ${a}]$, de pas $\\frac{1}{n}$.`,
        `$\\sum_{k=1}^{${a === 1 ? 'n' : a + 'n'}} \\frac{1}{n} \\cdot \\frac{1}{1 + \\frac{k}{n}} \\to \\int_0^{${a}} \\frac{dx}{1 + x} = \\ln(${a + 1})$.`
      );
    }
    if (fam === 'atan') {
      const a = this.randInt(1, 8);
      const ans = a === 1 ? '\\frac{\\pi}{4}' : `\\frac{\\arctan(${a})}{${a}}`;
      return this.makeMcq(
        'L1-INT', 4, 'Somme de Riemann et arctangente',
        'Identifier la fonction intégrée dans une somme de Riemann',
        `Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\displaystyle\\sum_{k=1}^{n} \\frac{n}{n^2 + ${a === 1 ? '' : a * a}k^2}$.`,
        L(ans),
        [L(a === 1 ? '\\frac{\\pi}{2}' : `\\arctan(${a})`), L(a === 1 ? '\\ln(2)' : `\\frac{\\pi}{${4 * a}}`), L('1'), L(`\\frac{1}{${a * a + 1}}`)],
        'Écris $\\frac{n}{n^2 + c k^2} = \\frac{1}{n} \\cdot \\frac{1}{1 + c(k/n)^2}$.',
        `Primitive : $\\int \\frac{dx}{1 + ${a === 1 ? '' : a * a}x^2} = ${a === 1 ? '' : `\\frac{1}{${a}}`}\\arctan(${arg(a)})$.`,
        `$\\sum_{k=1}^{n} \\frac{1}{n} \\cdot \\frac{1}{1 + ${a === 1 ? '' : a * a}\\left(\\frac{k}{n}\\right)^2} \\to \\int_0^1 \\frac{dx}{1 + ${a === 1 ? '' : a * a}x^2} = ${ans}$.`
      );
    }
    const a = this.randChoice([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
    const ea = a === 1 ? 'e' : `e^{${a}}`;
    const good = a === 1 ? 'e - 1' : a === -1 ? '1 - e^{-1}' : a > 0 ? `\\frac{e^{${a}} - 1}{${a}}` : `\\frac{1 - e^{${a}}}{${-a}}`;
    const dists = [L(ea), L('1'), L(`${ea} + 1`), L(a === 1 ? '\\frac{e}{2}' : a > 0 ? `\\frac{${ea} + 1}{${a}}` : a === -1 ? 'e - 1' : `\\frac{e^{${-a}} - 1}{${-a}}`), L(a === 1 ? 'e' : `${ea} - 1`)];
    return this.makeMcq(
      'L1-INT', 4, 'Somme de Riemann et exponentielle',
      'Calculer la limite d\'une somme de Riemann',
      `Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\dfrac{1}{n}\\displaystyle\\sum_{k=0}^{n-1} e^{${a === 1 ? '' : a === -1 ? '-' : a}k/n}$.`,
      L(good),
      dists,
      'Somme de Riemann (à gauche) de $f(x) = e^{' + arg(a) + '}$ sur $[0 ; 1]$.',
      `Une primitive de $e^{${arg(a)}}$ est $${this.coefStr(this.frac(1, a), `e^{${arg(a)}}`)}$.`,
      `Avec $f(x) = e^{${arg(a)}}$ continue sur $[0 ; 1]$ : $\\ell = \\int_0^1 e^{${arg(a)}} \\, dx = \\left[${this.coefStr(this.frac(1, a), `e^{${arg(a)}}`)}\\right]_0^1 = ${good}$.`
    );
  },
_L1INT_psa(tier) {
    return tier === 2 ? { p: 0.34, f: [this._PSA_intAbs] } : null;
  },
_PSA_intAbs() {
    const c = this.randInt(-3, 4), p = c - this.randInt(1, 4), q = c + this.randInt(1, 4);
    const e = c === 0 ? 'x' : `x ${this.formatSign(-c)}`;
    const d1 = (c - p) * (c - p), d2 = (q - c) * (q - c);
    return this.makeExact('L1-INT', 2, 'Intégrale d\'une valeur absolue (Chasles)', 'Utiliser la relation de Chasles',
      `**Calculer $I = \\displaystyle\\int_{${p}}^{${q}} |${e}| \\, \\mathrm{d}x$.**`,
      this._L1in([d1 + d2, 2]),
      `Coupe l'intégrale en $${c}$ avec la relation de Chasles : $${e}$ change de signe en ce point.`,
      `$I = \\displaystyle\\int_{${p}}^{${c}} (${this.poly([[c, ''], [-1, 'x']])}) \\, \\mathrm{d}x + \\int_{${c}}^{${q}} (${this.poly([[1, 'x'], [-c, '']])}) \\, \\mathrm{d}x$.`,
      `La première intégrale vaut $${this.frac(d1, 2)}$ et la seconde $${this.frac(d2, 2)}$ (aires de triangles), donc $I = ${this.frac(d1 + d2, 2)}$.`,
      { instruction: 'Saisir la valeur exacte, sous forme de fraction irréductible si besoin.' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L1-INT"] = "b74c2e";
