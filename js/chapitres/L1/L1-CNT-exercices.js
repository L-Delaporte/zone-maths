// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_CNT(tier) {
    return this._L1tag(this._PSA_more('L1CNT', tier) || this._L1CNT_gen(tier));
  },
_L1CNT_gen(tier) {
    const C = (v) => `$c = ${v}$`;
    if (tier === 1) {
      const fam = this.randChoice(['rolle', 'rolle', 'abs']);
      if (fam === 'rolle') {
        const a = this.randNonZero(-3, 3);
        const r = this.randInt(-8, 8);
        const b = -a * r;
        const k = this.randInt(-9, 9);
        const h = this.randInt(1, 4);
        const lo = this.frac(r - 2 * h, 2);
        const hi = this.frac(r + 2 * h, 2);
        const m = this.frac(r, 2);
        const f = this.poly([[a, 'x^2'], [b, 'x'], [k, '']]);
        return this.makeMcq(
          'L1-CNT', 1, 'Théorème de Rolle sur un trinôme',
          'Vérifier les hypothèses de Rolle et déterminer le point $c$',
          `Soit $f(x) = ${f}$ sur $[${lo} ; ${hi}]$. On a $f(${lo}) = f(${hi})$. Quel réel $c \\in ]${lo} ; ${hi}[$ fourni par le théorème de Rolle vérifie $f'(c) = 0$ ?`,
          C(m),
          [C(this.frac(r + h, 2)), C(this.frac(-r, 2)), C(this.frac(r - 2 * h, 4)), C(this.frac(r + 1, 2)), C(lo)],
          '$f$ est polynomiale, donc continue sur le segment et dérivable sur l\'intervalle ouvert.',
          `Résous $f'(x) = ${this.poly([[2 * a, 'x'], [b, '']])} = 0$.`,
          `$f$ est continue sur $[${lo} ; ${hi}]$, dérivable sur $]${lo} ; ${hi}[$ et $f(${lo}) = f(${hi})$ : Rolle s'applique. $f'(x) = ${this.poly([[2 * a, 'x'], [b, '']])}$ s'annule en $c = ${m}$, qui appartient bien à $]${lo} ; ${hi}[$.`
        );
      }
      const mm = this.randInt(-5, 5);
      const h = this.randInt(1, 5);
      const g = this.poly([[1, 'x'], [-mm, '']]);
      return this.makeMcq(
        'L1-CNT', 1, 'Hypothèses du théorème de Rolle',
        'Contrôler la dérivabilité avant d\'appliquer Rolle',
        `Soit $f(x) = |${g}|$ sur $[${mm - h} ; ${mm + h}]$. On a $f(${mm - h}) = f(${mm + h}) = ${h}$. Que peut-on dire ?`,
        `Rolle ne s'applique pas : $f$ n'est pas dérivable en $${mm}$, et $f'$ ne s'annule jamais`,
        [
          `Rolle s'applique : $f'(${mm}) = 0$`,
          `Rolle s'applique avec $c = ${mm + h}$`,
          "Rolle ne s'applique pas car $f$ n'est pas continue",
          `Rolle s'applique : il existe $c$ tel que $f(c) = 0$`
        ],
        `Étudie la dérivabilité de $f$ en $${mm}$.`,
        `Calcule $f'(x)$ pour $x < ${mm}$ et pour $x > ${mm}$.`,
        `$f$ est continue mais pas dérivable en $${mm}$ (dérivées à gauche $-1$ et à droite $1$). Ailleurs $f'(x) = \\pm 1 \\neq 0$ : la conclusion de Rolle est fausse, ce qui montre que l'hypothèse de dérivabilité est indispensable.`
      );
    }
    if (tier === 2) {
      const fam = this.randChoice(['quad', 'cube', 'inv', 'arc']);
      if (fam === 'arc') return this._L1CNT_arcValue();
      if (fam === 'quad') {
        const al = this.randNonZero(-4, 4);
        const be = this.randInt(-6, 6);
        const ga = this.randInt(-5, 5);
        const a = this.randInt(-5, 3);
        const b = a + this.randInt(1, 6);
        const f = this.poly([[al, 'x^2'], [be, 'x'], [ga, '']]);
        const slope = al * (a + b) + be;
        return this.makeMcq(
          'L1-CNT', 2, 'Théorème des accroissements finis',
          'Déterminer explicitement le point $c$ du TAF',
          `Soit $f(x) = ${f}$ sur $[${a} ; ${b}]$. Le théorème des accroissements finis fournit $c \\in ]${a} ; ${b}[$ tel que $f(${b}) - f(${a}) = ${b - a === 1 ? '' : b - a} f'(c)$. Que vaut $c$ ?`,
          C(this.frac(a + b, 2)),
          [C(this.frac(b - a, 2)), C(this.frac(slope, 1)), C(this.frac(a + b, 3)), C(a), C(b)],
          `Calcule le taux d'accroissement $\\frac{f(${b}) - f(${a})}{${b} - ${this.paren(a)}}$.`,
          `$f'(x) = ${this.poly([[2 * al, 'x'], [be, '']])}$.`,
          `Le taux d'accroissement vaut $\\frac{f(${b}) - f(${a})}{${b - a}} = ${slope}$. On résout $f'(c) = ${this.poly([[2 * al, 'c'], [be, '']])} = ${slope}$, d'où $c = ${this.frac(a + b, 2)}$ : pour un trinôme, $c$ est toujours le milieu de l'intervalle.`
        );
      }
      if (fam === 'cube') {
        const k = this.randInt(1, 6);
        const g = this.gcd(k, 3);
        const cs = g === 3 ? (k / 3 === 1 ? '\\sqrt{3}' : `${k / 3}\\sqrt{3}`) : `\\frac{${k === 1 ? '' : k}\\sqrt{3}}{3}`;
        return this.makeMcq(
          'L1-CNT', 2, 'Accroissements finis pour $x^3$',
          'Résoudre $f\'(c) = $ taux d\'accroissement',
          `Soit $f(x) = x^3$ sur $[0 ; ${k}]$. Quel est le réel $c \\in ]0 ; ${k}[$ donné par le théorème des accroissements finis ?`,
          C(cs),
          [C(this.frac(k, 2)), C(this.frac(k, 3)), C(`\\sqrt{${k}}`), C(this.frac(k * k, 3))],
          `Le taux d'accroissement vaut $\\frac{${k}^3 - 0}{${k}} = ${k * k}$.`,
          'Résous $3c^2 = ' + (k * k) + '$ avec $c > 0$.',
          `$3c^2 = ${k * k} \\iff c^2 = ${this.frac(k * k, 3)}$, et $c > 0$ donne $c = ${cs}$, qui est bien dans $]0 ; ${k}[$.`
        );
      }
      const pairs = [[1, 4], [1, 9], [2, 8], [4, 9], [1, 16], [3, 12], [4, 16], [2, 18], [9, 16], [1, 25], [4, 25], [8, 18]];
      const [a, b] = this.randChoice(pairs);
      const c = Math.round(Math.sqrt(a * b));
      return this.makeMcq(
        'L1-CNT', 2, 'Accroissements finis pour $1/x$',
        'Résoudre $f\'(c) = $ taux d\'accroissement',
        `Soit $f(x) = \\frac{1}{x}$ sur $[${a} ; ${b}]$. Quel est le réel $c \\in ]${a} ; ${b}[$ donné par le théorème des accroissements finis ?`,
        C(c),
        [C(this.frac(a + b, 2)), C(this.frac(b - a, 2)), C(a * b), C(this.frac(2 * a * b, a + b))],
        `Le taux d'accroissement vaut $\\frac{\\frac{1}{${b}} - ${this.frac(1, a)}}{${b} - ${a}} = -\\frac{1}{${a * b}}$.`,
        'Résous $-\\frac{1}{c^2} = -\\frac{1}{' + (a * b) + '}$.',
        `$f'(c) = -\\frac{1}{c^2} = -\\frac{1}{${a * b}}$, donc $c^2 = ${a * b}$ et $c = ${c}$ (moyenne géométrique de $${a}$ et $${b}$).`
      );
    }
    if (tier === 3) {
      const fam = this.randChoice(['diffsq', 'cube', 'sin', 'exp', 'root', 'deriv', 'arc']);
      if (fam === 'arc') return this._L1CNT_arcCompose();
      const V = (v) => `$\\ell = ${v}$`;
      let stmt; let ans; let d; let sol; let h2;
      if (fam === 'diffsq') {
        const a = this.randNonZero(-6, 6);
        stmt = `f(x) = \\dfrac{x^2 - ${a * a}}{${this.poly([[1, 'x'], [-a, '']])}}`;
        ans = 2 * a; d = [a, a * a, 0, -2 * a];
        h2 = `Factorise $x^2 - ${a * a} = ${this._L1fac(a, 'x')}${this._L1fac(-a, 'x')}$.`;
        sol = `Pour $x \\neq ${a}$, $f(x) = ${this.poly([[1, 'x'], [a, '']])} \\to ${2 * a}$.`;
        stmt = `Soit ${'$' + stmt + '$'} définie sur $\\mathbb{R} \\setminus \\{${a}\\}$. Quelle valeur $\\ell$ faut-il donner à $f(${a})$ pour prolonger $f$ par continuité en $${a}$ ?`;
      } else if (fam === 'cube') {
        const a = this.randNonZero(-4, 4);
        stmt = `Soit $f(x) = \\dfrac{x^3 ${a > 0 ? '-' : '+'} ${Math.abs(a ** 3)}}{${this.poly([[1, 'x'], [-a, '']])}}$ définie sur $\\mathbb{R} \\setminus \\{${a}\\}$. Quelle valeur $\\ell$ faut-il donner à $f(${a})$ pour prolonger $f$ par continuité ?`;
        ans = 3 * a * a; d = [a * a, 3 * a, 0, 2 * a * a];
        h2 = `$x^3 - a^3 = (x - a)(x^2 + ax + a^2)$ avec $a = ${a}$.`;
        sol = `Pour $x \\neq ${a}$, $f(x) = ${this.poly([[1, 'x^2'], [a, 'x'], [a * a, '']])} \\to 3 \\times ${this.paren(a)}^2 = ${3 * a * a}$.`;
      } else if (fam === 'sin') {
        const k = this.randInt(2, 9);
        const m = this.randInt(1, 5);
        stmt = `Soit $f(x) = \\dfrac{\\sin(${k}x)}{${m === 1 ? '' : m}x}$ pour $x \\neq 0$. Quelle valeur $\\ell$ faut-il donner à $f(0)$ pour prolonger $f$ par continuité en $0$ ?`;
        ans = this.frac(k, m); d = [this.frac(m, k), k, 1, 0];
        h2 = 'Utilise $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$.';
        sol = `$f(x) = ${this.frac(k, m)} \\cdot \\dfrac{\\sin(${k}x)}{${k}x} \\to ${this.frac(k, m)}$.`;
      } else if (fam === 'exp') {
        const k = this.randNonZero(-6, 6);
        const m = this.randInt(1, 4);
        stmt = `Soit $f(x) = \\dfrac{e^{${this.coefStr(k, 'x')}} - 1}{${m === 1 ? '' : m}x}$ pour $x \\neq 0$. Quelle valeur $\\ell$ faut-il donner à $f(0)$ pour prolonger $f$ par continuité en $0$ ?`;
        ans = this.frac(k, m); d = [this.frac(-k, m), this.frac(m, k), 1, 0];
        h2 = 'Utilise $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$ (nombre dérivé de $\\exp$ en $0$).';
        sol = `$f(x) = ${this.frac(k, m)} \\cdot \\dfrac{e^{${this.coefStr(k, 'x')}} - 1}{${this.coefStr(k, 'x')}} \\to ${this.frac(k, m)}$.`;
      } else if (fam === 'root') {
        const a = this.randInt(1, 6);
        stmt = `Soit $f(x) = \\dfrac{\\sqrt{x + ${a * a}} - ${a}}{x}$ pour $x \\in [-${a * a} ; 0[ \\cup ]0 ; +\\infty[$. Quelle valeur $\\ell$ faut-il donner à $f(0)$ pour prolonger $f$ par continuité en $0$ ?`;
        ans = this.frac(1, 2 * a); d = [this.frac(1, a), this.frac(a, 2), 0, this.frac(1, a * a), this.frac(1, 4 * a), this.frac(-1, 2 * a)];
        h2 = 'Multiplie par la quantité conjuguée.';
        sol = `$f(x) = \\dfrac{1}{\\sqrt{x + ${a * a}} + ${a}} \\to ${this.frac(1, 2 * a)}$.`;
      } else {
        const n = this.randInt(2, 5);
        const a = this.randNonZero(-3, 3);
        stmt = `Que vaut $\\ell = \\lim\\limits_{h \\to 0} \\dfrac{(${this.poly([[a, ''], [1, 'h']])})^{${n}} - ${this.paren(a)}^{${n}}}{h}$ ?`;
        ans = n * a ** (n - 1); d = [a ** n, n * a ** n, (n - 1) * a ** (n - 1), 0];
        h2 = `Reconnais le nombre dérivé de $x \\mapsto x^{${n}}$ en $${a}$.`;
        sol = `C'est le nombre dérivé de $x \\mapsto x^{${n}}$ en $${a}$ : $${n} \\times ${this.pow(this.paren(a), n - 1)} = ${ans}$.`;
      }
      return this.makeMcq(
        'L1-CNT', 3, 'Prolongement par continuité et limites usuelles',
        'Lever une indétermination du type « 0 sur 0 » par factorisation, limite usuelle ou nombre dérivé',
        stmt, V(ans), d.map(V),
        'La valeur cherchée est la limite de $f$ au point considéré.',
        h2, sol + ' Cette limite finie permet le prolongement.'
      );
    }
    const fam = this.randChoice(['roots', 'roots', 'iaf']);
    if (fam === 'roots') {
      const k = this.randInt(1, 3);
      const T = 2 * k ** 3;
      const kind = this.randChoice([3, 3, 1, 1, 2]);
      let c;
      if (kind === 3) c = this.randInt(-(T - 1), T - 1);
      else if (kind === 2) c = this.randChoice([T, -T]);
      else c = this.randChoice([1, -1]) * (T + this.randInt(1, 12));
      const lab = { 3: 'Trois racines réelles distinctes', 2: 'Deux racines réelles distinctes (dont une double)', 1: 'Une seule racine réelle' };
      const P = this.poly([[1, 'x^3'], [-3 * k * k, 'x'], [c, '']]);
      return this.makeMcq(
        'L1-CNT', 4, 'Nombre de racines réelles d\'un polynôme de degré 3',
        'Combiner variations, théorème des valeurs intermédiaires et Rolle',
        `Combien de racines réelles possède l'équation $${P} = 0$ ?`,
        lab[kind],
        [lab[1], lab[2], lab[3], 'Aucune racine réelle'].filter((x) => x !== lab[kind]),
        `Étudie les variations de $P(x) = ${P}$ : $P'(x) = 3x^2 - ${3 * k * k}$ s'annule en $\\pm ${k}$.`,
        `Calcule les valeurs des extremums locaux $P(-${k})$ et $P(${k})$ et regarde leurs signes.`,
        `$P$ est croissante sur $]-\\infty ; -${k}]$, décroissante sur $[-${k} ; ${k}]$, croissante sur $[${k} ; +\\infty[$, avec $P(-${k}) = ${2 * k ** 3 + c}$ et $P(${k}) = ${-2 * k ** 3 + c}$. ${kind === 3 ? 'Le maximum local est > 0 et le minimum local < 0 : par le TVI sur chacun des trois intervalles, il y a trois racines distinctes.' : kind === 2 ? 'Un extremum local est nul : c\'est une racine double, et le TVI fournit une autre racine simple.' : 'Les deux extremums locaux sont de même signe : par stricte monotonie et le TVI, il n\'y a qu\'une seule racine réelle.'}`
      );
    }
    const n = this.randChoice([2, 3]);
    const a = this.randInt(-4, 2);
    const b = a + this.randInt(1, 4);
    const m = Math.max(Math.abs(a), Math.abs(b));
    const M = n === 2 ? 2 * m : 3 * m * m;
    const Mv = (v) => `$M = ${v}$`;
    return this.makeMcq(
      'L1-CNT', 4, 'Inégalité des accroissements finis',
      'Majorer $|f\'|$ sur un segment pour obtenir une constante de Lipschitz',
      `Soit $f(x) = x^${n}$ sur $I = [${a} ; ${b}]$. Quelle est la plus petite constante $M$ telle que l'inégalité des accroissements finis donne $|f(x) - f(y)| \\le M |x - y|$ pour tous $x, y \\in I$ (avec $M = \\sup_I |f'|$) ?`,
      Mv(M),
      [Mv(n === 2 ? 2 * Math.min(Math.abs(a), Math.abs(b)) + 1 : 3 * Math.min(a * a, b * b) + 1), Mv(Math.abs(b ** n - a ** n)), Mv(n * m), Mv(M + n), Mv(m ** n)],
      `$f'(x) = ${n}x${n === 3 ? '^2' : ''}$ : cherche le maximum de $|f'|$ sur $[${a} ; ${b}]$.`,
      `$|f'|$ est maximal à l'extrémité de plus grande valeur absolue, ici $${Math.abs(a) >= Math.abs(b) ? a : b}$.`,
      `$\\sup_{[${a} ; ${b}]} |f'(x)| = ${n === 2 ? `2 \\times ${m}` : `3 \\times ${m}^2`} = ${M}$. Par l'inégalité des accroissements finis, $|f(x) - f(y)| \\le ${M} |x - y|$, et cette constante est optimale pour cette méthode.`
    );
  },
_L1piStr(k) {
    if (k === 0) return '0';
    const g = this.gcd(Math.abs(k), 12);
    const n = k / g; const d = 12 / g;
    const s = n < 0 ? '-' : '';
    const num = Math.abs(n) === 1 ? '\\pi' : `${Math.abs(n)}\\pi`;
    return d === 1 ? `${s}${num}` : `${s}\\frac{${num}}{${d}}`;
  },
_L1CNT_arcValue() {
    const SIN = [['-1', -6], ['-\\frac{\\sqrt{3}}{2}', -4], ['-\\frac{\\sqrt{2}}{2}', -3], ['-\\frac{1}{2}', -2], ['0', 0],
      ['\\frac{1}{2}', 2], ['\\frac{\\sqrt{2}}{2}', 3], ['\\frac{\\sqrt{3}}{2}', 4], ['1', 6]];
    const TAN = [['-\\sqrt{3}', -4], ['-1', -3], ['-\\frac{\\sqrt{3}}{3}', -2], ['0', 0], ['\\frac{\\sqrt{3}}{3}', 2], ['1', 3], ['\\sqrt{3}', 4]];
    const P = (k) => `$${this._L1piStr(k)}$`;
    const f = this.randChoice(['arcsin', 'arccos', 'arctan']);
    const [y, s] = this.randChoice(f === 'arctan' ? TAN : SIN);
    const neg = y.startsWith('-');
    const absY = neg ? y.slice(1) : y;
    let k; let other; let hint1; let hint2; let sol;
    if (f === 'arcsin') {
      k = s; other = 6 - s;
      hint1 = '$\\arcsin y$ est l\'unique angle $\\theta \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$ tel que $\\sin\\theta = y$.';
      hint2 = neg ? `$\\arcsin$ est impaire : $\\arcsin(${y}) = -\\arcsin\\left(${absY}\\right)$. Cherche un angle remarquable de sinus $${absY}$.` : `Cherche un angle remarquable de $\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$ dont le sinus vaut $${y}$.`;
      sol = `$\\sin\\left(${this._L1piStr(k)}\\right) = ${y}$ et $${this._L1piStr(k)} \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$, donc $\\arcsin\\left(${y}\\right) = ${this._L1piStr(k)}$.`;
    } else if (f === 'arccos') {
      k = 6 - s; other = s;
      hint1 = '$\\arccos y$ est l\'unique angle $\\theta \\in [0 ; \\pi]$ tel que $\\cos\\theta = y$.';
      hint2 = neg ? `Pour $y < 0$, l'angle cherché est dans $\\left]\\frac{\\pi}{2} ; \\pi\\right]$ : utilise $\\cos(\\pi - \\alpha) = -\\cos\\alpha$, avec $\\alpha$ angle remarquable de cosinus $${absY}$.` : `Cherche un angle remarquable de $[0 ; \\pi]$ dont le cosinus vaut $${y}$.`;
      sol = `$\\cos\\left(${this._L1piStr(k)}\\right) = ${y}$ et $${this._L1piStr(k)} \\in [0 ; \\pi]$, donc $\\arccos\\left(${y}\\right) = ${this._L1piStr(k)}$.` + (neg ? ' Ce n\'est pas l\'opposé de $\\arccos\\left(' + absY + '\\right)$ : $\\arccos$ est à valeurs dans $[0 ; \\pi]$.' : '');
    } else {
      k = s; other = 6 - s;
      hint1 = '$\\arctan y$ est l\'unique angle $\\theta \\in \\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$ tel que $\\tan\\theta = y$.';
      hint2 = neg ? `$\\arctan$ est impaire : $\\arctan(${y}) = -\\arctan\\left(${absY}\\right)$. Cherche un angle remarquable de tangente $${absY}$.` : `Cherche un angle remarquable de $\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$ dont la tangente vaut $${y}$.`;
      sol = `$\\tan\\left(${this._L1piStr(k)}\\right) = ${y}$ et $${this._L1piStr(k)} \\in \\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$, donc $\\arctan\\left(${y}\\right) = ${this._L1piStr(k)}$.`;
    }
    const d = [other, -k, k + 6, k - 6, k === 0 ? 3 : 2 * k, k + 12].filter((v) => v !== k && v !== 0).map(P);
    return this.makeMcq(
      'L1-CNT', 2, 'Valeurs exactes des fonctions trigonométriques réciproques',
      `Calculer $\\${f}$ en un point remarquable`,
      `Que vaut $\\${f}\\left(${y}\\right)$ ?`,
      P(k), d, hint1, hint2, sol
    );
  },
_L1CNT_arcCompose() {
    const f = this.randChoice(['arcsin', 'arccos', 'arctan']);
    const inMain = (k) => (f === 'arccos' ? k >= 0 && k <= 12 : f === 'arcsin' ? Math.abs(k) <= 6 : Math.abs(k) < 6);
    const pool = [];
    for (let k = -22; k <= 22; k++) {
      if (k % 2 !== 0 && k % 3 !== 0) continue;
      if (inMain(k)) continue;
      if (f === 'arctan' && ((k % 12) + 12) % 12 === 6) continue;
      pool.push(k);
    }
    const a = this.randChoice(pool);
    let r = ((a % 24) + 24) % 24; if (r > 12) r -= 24;
    let k; let step;
    const A = this._L1piStr(a); const R = this._L1piStr(r);
    const red = r !== a ? `$${A} = ${R} ${a > r ? '+' : '-'} ${this._L1piStr(Math.abs(a - r))}$, donc ` : '';
    if (f === 'arcsin') {
      if (r > 6) { k = 12 - r; step = `${red}$\\sin\\left(${A}\\right) = \\sin\\left(\\pi - ${r === 12 ? '\\pi' : R}\\right) = \\sin\\left(${this._L1piStr(k)}\\right)$`; }
      else if (r < -6) { k = -12 - r; step = `${red}$\\sin\\left(${A}\\right) = \\sin\\left(-\\pi - \\left(${R}\\right)\\right) = \\sin\\left(${this._L1piStr(k)}\\right)$`; }
      else { k = r; step = `${red}$\\sin\\left(${A}\\right) = \\sin\\left(${this._L1piStr(k)}\\right)$`; }
      step += ` et $${this._L1piStr(k)} \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$`;
    } else if (f === 'arccos') {
      k = Math.abs(r);
      step = `${red}$\\cos\\left(${A}\\right) = \\cos\\left(${this._L1piStr(k)}\\right)$${r < 0 ? ' (parité de $\\cos$)' : ''} et $${this._L1piStr(k)} \\in [0 ; \\pi]$`;
    } else {
      k = a - 12 * Math.round(a / 12);
      const m = (a - k) / 12;
      step = `$\\tan$ est $\\pi$-périodique et $${A} = ${this._L1piStr(k)} ${m > 0 ? '+' : '-'} ${this._L1piStr(12 * Math.abs(m))}$, donc $\\tan\\left(${A}\\right) = \\tan\\left(${this._L1piStr(k)}\\right)$ et $${this._L1piStr(k)} \\in \\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$`;
    }
    const trig = { arcsin: 'sin', arccos: 'cos', arctan: 'tan' }[f];
    const itv = { arcsin: '\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', arccos: '[0 ; \\pi]', arctan: '\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[' }[f];
    const P = (v) => `$${this._L1piStr(v)}$`;
    const d = [a, -k, r, 12 - k, k - 12, k + 6, k - 6, k + 3].filter((v) => v !== k && v !== 0).map(P);
    return this.makeMcq(
      'L1-CNT', 3, 'Composée d\'une fonction trigonométrique et de sa réciproque',
      'Tenir compte de l\'intervalle image de la réciproque',
      `Que vaut $\\${f}\\left(\\${trig}\\left(${A}\\right)\\right)$ ?`,
      P(k), d,
      `$\\${f}\\left(\\${trig}\\, a\\right)$ est l'unique angle de $${itv}$ qui a ${{ sin: 'le même sinus', cos: 'le même cosinus', tan: 'la même tangente' }[trig]} que $a$ ; ce n'est $a$ que si $a$ appartient à cet intervalle.`,
      f === 'arctan' ? 'Utilise la $\\pi$-périodicité de $\\tan$ pour te ramener dans $\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$.'
        : f === 'arcsin' ? 'Ramène l\'angle dans $]-\\pi ; \\pi]$ grâce à la $2\\pi$-périodicité, puis utilise $\\sin(\\pi - x) = \\sin x$ si nécessaire.'
          : 'Ramène l\'angle dans $]-\\pi ; \\pi]$ grâce à la $2\\pi$-périodicité, puis utilise la parité de $\\cos$ si nécessaire.',
      `${step}, d'où $\\${f}\\left(\\${trig}\\left(${A}\\right)\\right) = ${this._L1piStr(k)}$.`
    );
  },
_L1CNT_psa(tier) {
    return { 1: { p: 0.34, f: [this._PSA_cntHyp] }, 3: { p: 0.34, f: [this._PSA_cntHop] }, 4: { p: 0.34, f: [this._PSA_cntRecip] } }[tier] || null;
  },
_PSA_cntHyp() {
    const a = this.randInt(2, 9), fn = this.randChoice(['cosh', 'sinh', 'tanh']);
    const num = { cosh: a * a + 1, sinh: a * a - 1, tanh: a * a - 1 }[fn];
    const den = { cosh: 2 * a, sinh: 2 * a, tanh: a * a + 1 }[fn];
    const def = { cosh: '\\cosh x = \\frac{e^x + e^{-x}}{2}', sinh: '\\sinh x = \\frac{e^x - e^{-x}}{2}', tanh: '\\tanh x = \\frac{e^x - e^{-x}}{e^x + e^{-x}}' }[fn];
    const calc = {
      cosh: `\\frac{${a} + \\frac{1}{${a}}}{2} = \\frac{${a * a + 1}}{${2 * a}}`,
      sinh: `\\frac{${a} - \\frac{1}{${a}}}{2} = \\frac{${a * a - 1}}{${2 * a}}`,
      tanh: `\\frac{${a} - \\frac{1}{${a}}}{${a} + \\frac{1}{${a}}} = \\frac{${a * a - 1}}{${a * a + 1}}`
    }[fn];
    return this.makeExact('L1-CNT', 1, 'Fonctions hyperboliques en ln a', 'Calculer avec les fonctions hyperboliques',
      `**Calculer la valeur exacte de $\\${fn}(\\ln ${a})$.**`,
      this._L1in([num, den]),
      `Reviens à la définition : $${def}$.`,
      `Utilise $e^{\\ln ${a}} = ${a}$ et $e^{-\\ln ${a}} = \\frac{1}{${a}}$.`,
      `$\\${fn}(\\ln ${a}) = ${calc}${this.gcd(num, den) > 1 ? ` = ${this.frac(num, den)}` : ''}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 5/4.' });
  },
_PSA_cntHop() {
    let a, b;
    do { a = this.randInt(1, 6); b = this.randInt(1, 6); } while (a === b);
    const ty = this.randInt(0, 2), ax = this.coefStr(a, 'x'), bx = this.coefStr(b, 'x');
    let ex, h2, sol, ans;
    if (ty === 0) {
      ex = `\\dfrac{e^{${ax}} - 1}{\\sin(${bx})}`; ans = [a, b];
      h2 = `Les dérivées du numérateur et du dénominateur sont $${this.coefStr(a, `e^{${ax}}`)}$ et $${this.coefStr(b, `\\cos(${bx})`)}$.`;
      sol = `Le quotient des dérivées $\\dfrac{${this.coefStr(a, `e^{${ax}}`)}}{${this.coefStr(b, `\\cos(${bx})`)}}$ tend vers $${this.frac(a, b)}$ en $0$, donc la limite cherchée vaut $${this.frac(a, b)}$.`;
    } else if (ty === 1) {
      ex = `\\dfrac{\\ln(1 + ${ax})}{e^{${bx}} - 1}`; ans = [a, b];
      h2 = `Les dérivées du numérateur et du dénominateur sont $\\frac{${a}}{1 + ${ax}}$ et $${this.coefStr(b, `e^{${bx}}`)}$.`;
      sol = `Le quotient des dérivées $\\dfrac{${a}}{(1 + ${ax}) \\cdot ${this.coefStr(b, `e^{${bx}}`)}}$ tend vers $${this.frac(a, b)}$ en $0$, donc la limite cherchée vaut $${this.frac(a, b)}$.`;
    } else {
      ex = `\\dfrac{1 - \\cos(${ax})}{x^2}`; ans = [a * a, 2];
      h2 = `Une première application donne $\\dfrac{${this.coefStr(a, `\\sin(${ax})`)}}{2x}$, dont le numérateur et le dénominateur tendent encore vers $0$ : recommence.`;
      sol = `Après une première application : $\\dfrac{${this.coefStr(a, `\\sin(${ax})`)}}{2x}$ ; après une seconde : $\\dfrac{${this.coefStr(a * a, `\\cos(${ax})`)}}{2}$, qui tend vers $${this.frac(a * a, 2)}$. La limite vaut $${this.frac(a * a, 2)}$.`;
    }
    return this.makeExact('L1-CNT', 3, 'Règle de L\'Hôpital', 'Lever une indétermination par la règle de L\'Hôpital',
      `**Déterminer $\\displaystyle \\lim_{x \\to 0} ${ex}$.**`,
      this._L1in(ans),
      'Le numérateur et le dénominateur tendent tous deux vers $0$ : applique la règle de L\'Hôpital, c\'est-à-dire étudie la limite du quotient des dérivées.',
      h2, sol,
      { instruction: 'Saisir la limite, sous forme de fraction irréductible si besoin.' });
  },
_PSA_cntRecip() {
    const deg = this.randChoice([3, 5]), a = this.randInt(1, 6), b = this.randInt(-5, 5), x0 = this.randInt(-2, 2);
    const y0 = x0 ** deg + a * x0 + b, fp = deg * x0 ** (deg - 1) + a;
    return this.makeExact('L1-CNT', 4, 'Dérivée d\'une fonction réciproque', 'Dériver une fonction réciproque',
      `Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${this.poly([[1, `x^${deg}`], [a, 'x'], [b, '']])}$. Elle est strictement croissante et bijective, et sa réciproque $f^{-1}$ est dérivable sur $\\mathbb{R}$.\n**Calculer $(f^{-1})'(${y0})$.**`,
      this._L1in([1, fp]),
      'Utilise la formule $(f^{-1})\'(y) = \\dfrac{1}{f\'(f^{-1}(y))}$ : commence par trouver l\'antécédent de la valeur par $f$.',
      `$f(${x0}) = ${y0}$, donc $f^{-1}(${y0}) = ${x0}$. Calcule ensuite $f'(x) = ${this.poly([[deg, `x^${deg - 1}`], [a, '']])}$ en ce point.`,
      `$f(${x0}) = ${y0}$, donc $f^{-1}(${y0}) = ${x0}$, et $f'(${x0}) = ${fp}$. Ainsi $(f^{-1})'(${y0}) = ${this.frac(1, fp)}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 1/7.' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L1-CNT"] = "b74c2e";
