// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_03(t) {
    if (this._cp_static()) return null;
    const C = 'capes-03';
    const fr = (c, num, den) => `${c < 0 ? '-' : ''}\\frac{${Math.abs(c)}${num}}{${den}}`;
    const piT = (tex, p) => (tex === '1' ? p : tex === '-1' ? `-${p}` : `${tex}\\,${p}`);
    if (t === 1) {
      const v1 = this.randInt(0, 2);
      if (v1 === 1) {
        const al = this.randInt(-5, 5);
        let be = this.randInt(-5, 5);
        if (be === al) be = al + this.randInt(1, 3);
        let ga = this.randInt(-6, 6);
        if (2 * ga === al + be) ga += 1;
        const P = this.randChoice([
          { x0: '0', v: [al + be, 2], saut: true, per: false },
          { x0: '\\pi', v: [al + be, 2], saut: true, per: true },
          { x0: '\\frac{\\pi}{2}', v: [be, 1], saut: false },
          { x0: '-\\frac{\\pi}{2}', v: [al, 1], saut: false }
        ]);
        const val = this.frac(P.v[0], P.v[1]);
        return this.makeExact(C, 1, 'Théorème de Dirichlet pour une fonction en escalier',
          'Appliquer le théorème de Dirichlet en un point',
          `Soit $f$ la fonction $2\\pi$-périodique définie par $f(x) = ${al}$ sur $]-\\pi ; 0[$, $f(x) = ${be}$ sur $]0 ; \\pi[$, et $f(0) = f(\\pi) = ${ga}$. Que vaut la somme de la série de Fourier de $f$ au point $x_0 = ${P.x0}$ ?`,
          this._cp_q(P.v[0], P.v[1]),
          'Théorème de Dirichlet : la somme de la série en $x_0$ vaut $\\frac{f(x_0^+) + f(x_0^-)}{2}$, quelle que soit la valeur $f(x_0)$.',
          P.saut ? 'Détermine les limites à droite et à gauche de $f$ en $x_0$, en utilisant au besoin la périodicité.' : 'Observe la continuité de $f$ au point $x_0$.',
          P.saut
            ? `$f$ est de classe $\\mathcal{C}^1$ par morceaux. En $x_0 = ${P.x0}$, les limites de $f$ valent $${al}$ d'un côté et $${be}$ de l'autre${P.per ? ' (à droite de $\\pi$, on retrouve par périodicité les valeurs prises sur $]-\\pi ; 0[$)' : ''} ; la valeur $f(x_0) = ${ga}$ n'intervient pas. D'après le théorème de Dirichlet, la somme vaut $\\frac{${al} + ${this.paren(be)}}{2} = ${val}$.`
            : `$f$ est de classe $\\mathcal{C}^1$ par morceaux et continue en $x_0 = ${P.x0}$ : la somme de la série y vaut $f(x_0) = ${val}$.`);
      }
      if (v1 === 2) {
        const a0 = this.randNonZero(-6, 6);
        const b0 = this.randNonZero(-6, 6);
        const c0 = this.randNonZero(-6, 6);
        const p0 = this.randInt(1, 4);
        const q0 = this.randInt(1, 5);
        const cs = `\\cos(${p0 === 1 ? '' : p0}x)`;
        const sn = `\\sin(${q0 === 1 ? '' : q0}x)`;
        const f0 = this.poly([[a0, ''], [b0, cs], [c0, sn]]);
        return this.makeExact(C, 1, 'Coefficient $a_0$ et valeur moyenne',
          'Calculer le coefficient $a_0$ avec la convention du cours',
          `Soit $f(x) = ${f0}$. Avec la convention du cours, $a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,dx$ et le terme constant de la série de Fourier est $\\frac{a_0}{2}$. Calculer $a_0$.`,
          String(2 * a0),
          'Pour $k \\ge 1$, les fonctions $\\cos(kx)$ et $\\sin(kx)$ sont d\'intégrale nulle sur une période.',
          `Seul le terme constant $${a0}$ contribue à l'intégrale.`,
          `$\\int_{-\\pi}^{\\pi} ${cs}\\,dx = \\int_{-\\pi}^{\\pi} ${sn}\\,dx = 0$, donc $\\int_{-\\pi}^{\\pi} f(x)\\,dx = 2\\pi \\times ${this.paren(a0)}$ et $a_0 = ${2 * a0}$. On retrouve bien le terme constant $\\frac{a_0}{2} = ${a0}$ de $f$.`);
      }
      const a = this.randInt(-5, 5);
      const b = this.randNonZero(-6, 6);
      const c = this.randNonZero(-6, 6);
      const p = this.randInt(1, 4);
      let q = this.randInt(1, 5);
      if (q === p && Math.random() < 0.5) q = p + 1;
      const f = this.poly([[a, ''], [b, `\\cos(${p === 1 ? '' : p}x)`], [c, `\\sin(${q === 1 ? '' : q}x)`]]);
      const num = 2 * a * a + b * b + c * c;
      return this.makeExact(C, 1, 'Formule de Parseval pour un polynôme trigonométrique',
        'Appliquer l\'égalité de Parseval',
        `Soit $f(x) = ${f}$. Calculer $\\displaystyle \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)^2 \\, dx$.`,
        this._cp_q(num, 2),
        'Parseval, avec le terme constant $\\frac{a_0}{2}$ du cours : $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f^2 = \\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n \\ge 1}(a_n^2 + b_n^2)$.',
        `Lis directement les coefficients : $\\frac{a_0}{2} = ${a}$, $a_{${p}} = ${b}$, $b_{${q}} = ${c}$.`,
        `$f$ est son propre développement de Fourier : $\\frac{a_0}{2} = ${a}$, $a_{${p}} = ${b}$, $b_{${q}} = ${c}$, les autres coefficients sont nuls. Par Parseval (ou par orthogonalité de la famille trigonométrique) : $\\frac{a_0^2}{4} + \\frac{${this.paren(b)}^2 + ${this.paren(c)}^2}{2} = ${this.paren(a)}^2 + \\frac{${this.paren(b)}^2 + ${this.paren(c)}^2}{2} = ${this.frac(num, 2)}$.`);
    }
    if (t === 2) {
      const v2 = this.randInt(0, 2);
      const coef = (c, m) => (c === 1 ? m : c === -1 ? `-${m}` : `${c}${m}`);
      if (v2 === 1) {
        const a2 = this.randNonZero(-5, 5);
        const n2 = this.randChoice([1, 3, 5, 7, 9, 2, 4]);
        const s = n2 % 2 ? -1 : 1;
        const num = 2 * a2 * (1 - s);
        const tex = this.frac(num, n2);
        return this.makeExact(C, 2, 'Coefficients de Fourier d\'une fonction créneau',
          'Calculer un coefficient de Fourier d\'une fonction impaire en escalier',
          `Soit $f$ la fonction $2\\pi$-périodique et impaire définie par $f(x) = ${a2}$ sur $]0 ; \\pi[$, $f(x) = ${-a2}$ sur $]-\\pi ; 0[$ et $f(0) = f(\\pi) = 0$. On écrit $b_{${n2}} = \\frac{r}{\\pi}$ avec $r$ rationnel. Que vaut $r$ ?`,
          this._cp_q(num, n2),
          '$f$ est impaire : $b_n = \\frac{2}{\\pi}\\int_0^{\\pi} f(x)\\sin(nx)\\,dx$, et $f$ est constante sur $]0 ; \\pi[$.',
          'Une primitive de $\\sin(nx)$ est $-\\frac{\\cos(nx)}{n}$, et $\\cos(n\\pi) = (-1)^n$.',
          `$b_n = ${fr(2 * a2, '', '\\pi')}\\int_0^{\\pi}\\sin(nx)\\,dx = ${fr(2 * a2, '(1 - (-1)^n)', '\\pi n')}$. Pour $n = ${n2}$, on a $1 - (-1)^n = ${1 - s}$, d'où $\\pi\\,b_{${n2}} = ${tex}$, soit $r = ${tex}$.`);
      }
      if (v2 === 2) {
        const a2 = this.randNonZero(-5, 5);
        const n2 = this.randChoice([1, 3, 5, 7, 9, 2, 4]);
        const s = n2 % 2 ? -1 : 1;
        const num = 2 * a2 * (s - 1);
        const tex = this.frac(num, n2 * n2);
        return this.makeExact(C, 2, 'Coefficients de Fourier de $|x|$',
          'Calculer un coefficient de Fourier d\'une fonction paire par intégration par parties',
          `Soit $f$ la fonction $2\\pi$-périodique et paire définie sur $[-\\pi ; \\pi]$ par $f(x) = ${coef(a2, '|x|')}$. On note $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(nx)\\,dx$ et on écrit $a_{${n2}} = \\frac{r}{\\pi}$ avec $r$ rationnel. Que vaut $r$ ?`,
          this._cp_q(num, n2 * n2),
          '$f$ est paire : $a_n = \\frac{2}{\\pi}\\int_0^{\\pi} f(x)\\cos(nx)\\,dx$.',
          'Intègre par parties : $\\int_0^{\\pi} x\\cos(nx)\\,dx = \\frac{(-1)^n - 1}{n^2}$.',
          `$a_n = ${fr(2 * a2, '', '\\pi')}\\int_0^{\\pi} x\\cos(nx)\\,dx$ et, par parties, $\\int_0^{\\pi} x\\cos(nx)\\,dx = \\left[\\frac{x\\sin(nx)}{n}\\right]_0^{\\pi} - \\frac{1}{n}\\int_0^{\\pi}\\sin(nx)\\,dx = \\frac{(-1)^n - 1}{n^2}$. Pour $n = ${n2}$, on a $(-1)^n - 1 = ${s - 1}$, d'où $\\pi\\,a_{${n2}} = ${tex}$, soit $r = ${tex}$.`);
      }
      const al = this.randNonZero(-5, 5);
      const n = this.randInt(1, 9);
      const v = 2 * al * (n % 2 ? 1 : -1);
      return this.makeExact(C, 2, 'Coefficients de Fourier d\'une fonction en dents de scie',
        'Calculer des coefficients de Fourier par intégration par parties',
        `Soit $f$ la fonction $2\\pi$-périodique définie sur $]-\\pi ; \\pi[$ par $f(x) = ${al === 1 ? '' : al === -1 ? '-' : al}x$. Ses coefficients sont $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx$. Calculer $b_{${n}}$.`,
        this._cp_q(v, n),
        '$f$ est impaire : $b_n = \\frac{2}{\\pi}\\int_0^{\\pi} f(x)\\sin(nx)\\,dx$, avec $f$ affine sur $]0 ; \\pi[$.',
        'Intègre par parties : $\\int_0^{\\pi} x\\sin(nx)\\,dx = \\frac{\\pi(-1)^{n+1}}{n}$.',
        `$b_n = \\frac{${2 * al}}{\\pi}\\int_0^{\\pi} x\\sin(nx)\\,dx$ et, par parties, $\\int_0^{\\pi} x\\sin(nx)\\,dx = \\left[-\\frac{x\\cos(nx)}{n}\\right]_0^{\\pi} + \\frac{1}{n}\\int_0^{\\pi}\\cos(nx)\\,dx = \\frac{\\pi(-1)^{n+1}}{n}$. D'où $b_n = \\frac{${2 * al}(-1)^{n+1}}{n}$ et $b_{${n}} = ${this.frac(v, n)}$.`);
    }
    if (t === 3) {
      const v3 = this.randInt(0, 2);
      if (v3 === 1) {
        const a3 = this.randNonZero(-5, 5);
        const n3 = this.randInt(1, 8);
        const num = a3 * (n3 % 2 ? -1 : 1);
        const tex = this.frac(num, n3);
        return this.makeExact(C, 3, 'Coefficient exponentiel de Fourier',
          'Relier les coefficients exponentiels aux coefficients trigonométriques',
          `Soit $f$ la fonction $2\\pi$-périodique définie sur $]-\\pi ; \\pi[$ par $f(x) = ${a3 === 1 ? '' : a3 === -1 ? '-' : a3}x$, et $c_n(f) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(t)e^{-int}\\,dt$. On écrit $c_{${n3}}(f) = i\\,r$ avec $r$ rationnel. Que vaut $r$ ?`,
          this._cp_q(num, n3),
          'Utilise $c_n = \\frac{a_n - ib_n}{2}$ pour $n \\ge 1$ ; $f$ est impaire, donc $a_n = 0$.',
          'Par parties, $\\int_0^{\\pi} x\\sin(nx)\\,dx = \\frac{\\pi(-1)^{n+1}}{n}$.',
          `$f$ est impaire donc $a_n = 0$, et $b_n = ${fr(2 * a3, '', '\\pi')}\\int_0^{\\pi} x\\sin(nx)\\,dx = ${fr(2 * a3, '(-1)^{n+1}', 'n')}$. Donc, pour $n = ${n3}$ : $c_{${n3}} = -\\frac{i\\,b_{${n3}}}{2} = i \\times ${this.paren(tex)}$, soit $r = ${tex}$.`);
      }
      if (v3 === 2) {
        const b3 = this.randNonZero(-4, 4);
        const n3 = this.randChoice([1, 3, 5, 7, 2, 4, 6]);
        const s = n3 % 2 ? -1 : 1;
        const num = 4 * b3 * (1 - s);
        const tex = this.frac(num, n3 ** 3);
        return this.makeExact(C, 3, 'Coefficients de Fourier d\'un arc de parabole',
          'Calculer un coefficient de Fourier par deux intégrations par parties',
          `Soit $f$ la fonction $2\\pi$-périodique et impaire définie sur $[0 ; \\pi]$ par $f(x) = ${b3 === 1 ? '' : b3 === -1 ? '-' : b3}x(\\pi - x)$. On note $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx$ et on écrit $b_{${n3}} = \\frac{r}{\\pi}$ avec $r$ rationnel. Que vaut $r$ ?`,
          this._cp_q(num, n3 ** 3),
          '$f$ est impaire : $b_n = \\frac{2}{\\pi}\\int_0^{\\pi} f(x)\\sin(nx)\\,dx$.',
          'Effectue deux intégrations par parties : dérive d\'abord $x(\\pi - x)$, puis $\\pi - 2x$ ; les crochets s\'annulent aux bornes.',
          `$\\int_0^{\\pi} x(\\pi - x)\\sin(nx)\\,dx = \\left[-\\frac{x(\\pi - x)\\cos(nx)}{n}\\right]_0^{\\pi} + \\frac{1}{n}\\int_0^{\\pi}(\\pi - 2x)\\cos(nx)\\,dx = \\frac{1}{n}\\left[\\frac{(\\pi - 2x)\\sin(nx)}{n}\\right]_0^{\\pi} + \\frac{2}{n^2}\\int_0^{\\pi}\\sin(nx)\\,dx = \\frac{2(1 - (-1)^n)}{n^3}$. Ainsi $b_n = ${fr(4 * b3, '(1 - (-1)^n)', '\\pi n^3')}$. Pour $n = ${n3}$, on a $1 - (-1)^n = ${1 - s}$, d'où $\\pi\\,b_{${n3}} = ${tex}$, soit $r = ${tex}$.`);
      }
      const be = this.randNonZero(-4, 4);
      const n = this.randInt(1, 8);
      const v = 4 * be * (n % 2 ? -1 : 1);
      return this.makeExact(C, 3, 'Coefficients de Fourier de $x^2$',
        'Calculer des coefficients de Fourier par deux intégrations par parties',
        `Soit $f$ la fonction $2\\pi$-périodique et paire définie sur $[-\\pi ; \\pi]$ par $f(x) = ${be === 1 ? '' : be === -1 ? '-' : be}x^2$. On note $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(nx)\\,dx$. Calculer $a_{${n}}$.`,
        this._cp_q(v, n * n),
        '$f$ est paire : $a_n = \\frac{2}{\\pi}\\int_0^{\\pi} f(x)\\cos(nx)\\,dx$.',
        'Deux intégrations par parties donnent $\\int_0^{\\pi} x^2\\cos(nx)\\,dx = \\frac{2\\pi(-1)^n}{n^2}$.',
        `$\\int_0^{\\pi} x^2\\cos(nx)\\,dx = \\left[\\frac{x^2\\sin(nx)}{n}\\right]_0^{\\pi} - \\frac{2}{n}\\int_0^{\\pi} x\\sin(nx)\\,dx = -\\frac{2}{n}\\cdot\\frac{\\pi(-1)^{n+1}}{n} = \\frac{2\\pi(-1)^n}{n^2}$. Donc $a_n = \\frac{2 \\times ${this.paren(be)}}{\\pi}\\cdot\\frac{2\\pi(-1)^n}{n^2} = \\frac{${4 * be}(-1)^n}{n^2}$ et $a_{${n}} = ${this.frac(v, n * n)}$.`);
    }
    const v4 = this.randInt(0, 2);
    const parsevalHint = 'Formule de Parseval, pour $f$ continue par morceaux : $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f^2 = \\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n \\ge 1}(a_n^2 + b_n^2)$.';
    if (v4 === 1) {
      const al = this.randNonZero(-5, 5);
      const ga = this.randNonZero(-4, 4);
      const a2 = al * al;
      const ga2 = ga * ga;
      const sg = (s) => (s.startsWith('-') ? `- ${s.slice(1)}` : `+ ${s}`);
      const fx2 = this.poly([[al, 'x^2'], [ga, '']]);
      const cross = this.frac(2 * al * ga, 3);
      return this.makeExact(C, 4, 'Étape de Parseval : somme des carrés des coefficients',
        'Établir une égalité à l\'aide de la formule de Parseval',
        `Soit $f$ la fonction $2\\pi$-périodique et paire définie sur $[-\\pi ; \\pi]$ par $f(x) = ${fx2}$. On note $(a_n)_{n \\ge 0}$ ses coefficients de Fourier, le terme constant de la série étant $\\frac{a_0}{2}$. En appliquant la formule de Parseval, établir que $\\sum_{n \\ge 1} a_n^2 = K\\,\\pi^4$ avec $K$ rationnel, puis donner $K$.`,
        this._cp_q(8 * a2, 45),
        parsevalHint + ' Il suffit d\'isoler $\\sum a_n^2$ : le calcul des $a_n$ n\'est pas nécessaire.',
        'Ici $b_n = 0$ par parité et $\\frac{a_0}{2}$ est la valeur moyenne de $f$ : développe $f^2$ et compare avec $\\left(\\frac{a_0}{2}\\right)^2$.',
        `$f$ est paire donc $b_n = 0$, et $\\frac{a_0}{2} = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f = ${piT(this.frac(al, 3), '\\pi^2')} ${sg(String(ga))}$. De plus, $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f^2 = \\frac{1}{\\pi}\\int_0^{\\pi}(${fx2})^2\\,dx = ${this.frac(a2, 5)}\\,\\pi^4 ${sg(cross)}\\,\\pi^2 + ${ga2}$. Or $\\left(\\frac{a_0}{2}\\right)^2 = ${piT(this.frac(a2, 9), '\\pi^4')} ${sg(cross)}\\,\\pi^2 + ${ga2}$ : les termes en $\\pi^2$ et les constantes se simplifient. Parseval donne $\\frac{1}{2}\\sum_{n \\ge 1} a_n^2 = \\left(${this.frac(a2, 5)} - ${this.frac(a2, 9)}\\right)\\pi^4 = ${this.frac(4 * a2, 45)}\\,\\pi^4$, d'où $K = ${this.frac(8 * a2, 45)}$.`,
        { instruction: 'Saisir $K$ sous forme de fraction irréductible, par exemple 7/45.' });
    }
    const k = this.randInt(1, 15);
    const sumTex = (F) => `\\frac{${k === 1 && F.num ? '' : k}${F.num}}{${F.den}}`;
    const powTex = (p) => (p === 1 ? '\\pi' : `\\pi^{${p}}`);
    const coef = (c, m) => (c === 1 ? m : c === -1 ? `-${m}` : `${c}${m}`);
    const concl = (F) => {
      const tex = this.frac(k * F.r[0], F.r[1]);
      const ref = `${this.frac(F.r[0], F.r[1])}\\,${powTex(F.p)}`;
      return `${k === 1 ? '' : ` Par linéarité, $S = ${k} \\times ${ref} = ${piT(tex, powTex(F.p))}$.`} Donc $r = ${tex}$.`;
    };
    if (v4 === 0) {
      const al = this.randNonZero(-4, 4);
      const a2 = al * al;
      const third = `${this.frac(a2, 3)}\\,\\pi^2`;
      const fams = [
        { num: '', den: 'n^2', from: 'n \\ge 1', p: 2, r: [1, 6],
          desc: `définie sur $]-\\pi ; \\pi[$ par $f(x) = ${coef(al, 'x')}$`,
          co: `$a_n = 0$ et $b_n = ${fr(2 * al, '(-1)^{n+1}', 'n')}$ pour $n \\ge 1$`,
          L: third,
          der: `$${third} = \\frac{1}{2}\\sum_{n \\ge 1} b_n^2 = ${2 * a2}\\sum_{n \\ge 1}\\frac{1}{n^2}$, d'où $\\sum_{n \\ge 1}\\frac{1}{n^2} = \\frac{\\pi^2}{6}$.` },
        { num: '', den: '(2n+1)^2', from: 'n \\ge 0', p: 2, r: [1, 8],
          desc: `et impaire définie par $f(x) = ${al}$ sur $]0 ; \\pi[$, $f(x) = ${-al}$ sur $]-\\pi ; 0[$ et $f(0) = f(\\pi) = 0$`,
          co: `$a_n = 0$, $b_n = 0$ pour $n$ pair et $b_n = ${fr(4 * al, '', '\\pi n')}$ pour $n$ impair`,
          L: `${a2}`,
          der: `$${a2} = \\frac{1}{2}\\sum_{n \\text{ impair}} b_n^2 = \\frac{${8 * a2}}{\\pi^2}\\sum_{n \\ge 0}\\frac{1}{(2n+1)^2}$, d'où $\\sum_{n \\ge 0}\\frac{1}{(2n+1)^2} = \\frac{\\pi^2}{8}$.` },
        { num: '', den: '(2n+1)^4', from: 'n \\ge 0', p: 4, r: [1, 96],
          desc: `et paire définie sur $[-\\pi ; \\pi]$ par $f(x) = ${coef(al, '|x|')}$`,
          co: `$b_n = 0$, $a_0 = ${coef(al, '\\pi')}$, $a_n = 0$ pour $n \\ge 2$ pair et $a_n = ${fr(-4 * al, '', '\\pi n^2')}$ pour $n$ impair`,
          L: third,
          der: `$${third} = \\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n \\text{ impair}} a_n^2 = ${piT(this.frac(a2, 4), '\\pi^2')} + \\frac{${8 * a2}}{\\pi^2}\\sum_{n \\ge 0}\\frac{1}{(2n+1)^4}$, d'où $\\sum_{n \\ge 0}\\frac{1}{(2n+1)^4} = \\frac{\\pi^4}{96}$.` },
        { num: '', den: 'n^4', from: 'n \\ge 1', p: 4, r: [1, 90],
          desc: `et paire définie sur $[-\\pi ; \\pi]$ par $f(x) = ${coef(al, 'x^2')}$`,
          co: `$b_n = 0$, $a_0 = ${this.frac(2 * al, 3)}\\,\\pi^2$ et $a_n = ${fr(4 * al, '(-1)^n', 'n^2')}$ pour $n \\ge 1$`,
          L: `${this.frac(a2, 5)}\\,\\pi^4`,
          der: `$${this.frac(a2, 5)}\\,\\pi^4 = \\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n \\ge 1} a_n^2 = ${piT(this.frac(a2, 9), '\\pi^4')} + ${8 * a2}\\sum_{n \\ge 1}\\frac{1}{n^4}$, d'où $\\sum_{n \\ge 1}\\frac{1}{n^4} = \\frac{\\pi^4}{90}$.` },
        { num: '', den: '(2n+1)^6', from: 'n \\ge 0', p: 6, r: [1, 960],
          desc: `et impaire définie sur $[0 ; \\pi]$ par $f(x) = ${coef(al, 'x(\\pi - x)')}$`,
          co: `$a_n = 0$, $b_n = 0$ pour $n$ pair et $b_n = ${fr(8 * al, '', '\\pi n^3')}$ pour $n$ impair`,
          L: `${this.frac(a2, 30)}\\,\\pi^4`,
          der: `$${this.frac(a2, 30)}\\,\\pi^4 = \\frac{1}{2}\\sum_{n \\text{ impair}} b_n^2 = \\frac{${32 * a2}}{\\pi^2}\\sum_{n \\ge 0}\\frac{1}{(2n+1)^6}$, d'où $\\sum_{n \\ge 0}\\frac{1}{(2n+1)^6} = \\frac{\\pi^6}{960}$.` }
      ];
      const F = this.randChoice(fams);
      return this.makeExact(C, 4, 'Somme d\'une série par la formule de Parseval',
        'Établir la valeur d\'une somme à l\'aide de la formule de Parseval',
        `Soit $f$ la fonction $2\\pi$-périodique ${F.desc}. On admet que ${F.co}. En appliquant la formule de Parseval à $f$, établir que $S = \\sum_{${F.from}} ${sumTex(F)} = r\\,${powTex(F.p)}$ avec $r$ rationnel, puis donner $r$.`,
        this._cp_q(k * F.r[0], F.r[1]),
        parsevalHint + ' Remplace ensuite les coefficients donnés par leur expression pour faire apparaître la somme cherchée.',
        `Ici $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)^2\\,dx = ${F.L}$ ; il reste à exprimer le second membre à l'aide de la somme cherchée.`,
        `La formule de Parseval s'applique car $f$ est continue par morceaux. Elle donne ${F.der}${concl(F)}`);
    }
    const devs = [
      { num: '', den: 'n^2', from: 'n \\ge 1', p: 2, r: [1, 6], x0: '\\pi',
        dev: '$x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n \\ge 1}\\frac{(-1)^n\\cos(nx)}{n^2}$ pour $x \\in [-\\pi ; \\pi]$',
        h: '$\\cos(n\\pi) = (-1)^n$.',
        der: 'En $x = \\pi$, comme $(-1)^n \\cos(n\\pi) = 1$ : $\\pi^2 = \\frac{\\pi^2}{3} + 4\\sum_{n \\ge 1}\\frac{1}{n^2}$, d\'où $\\sum_{n \\ge 1}\\frac{1}{n^2} = \\frac{\\pi^2}{6}$.' },
      { num: '(-1)^{n+1}', den: 'n^2', from: 'n \\ge 1', p: 2, r: [1, 12], x0: '0',
        dev: '$x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n \\ge 1}\\frac{(-1)^n\\cos(nx)}{n^2}$ pour $x \\in [-\\pi ; \\pi]$',
        h: '$\\cos(0) = 1$.',
        der: 'En $x = 0$ : $0 = \\frac{\\pi^2}{3} + 4\\sum_{n \\ge 1}\\frac{(-1)^n}{n^2}$, d\'où $\\sum_{n \\ge 1}\\frac{(-1)^{n+1}}{n^2} = \\frac{\\pi^2}{12}$.' },
      { num: '', den: '(2n+1)^2', from: 'n \\ge 0', p: 2, r: [1, 8], x0: '0',
        dev: '$|x| = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{n \\ge 0}\\frac{\\cos((2n+1)x)}{(2n+1)^2}$ pour $x \\in [-\\pi ; \\pi]$',
        h: '$\\cos((2n+1) \\times 0) = 1$.',
        der: 'En $x = 0$ : $0 = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{n \\ge 0}\\frac{1}{(2n+1)^2}$, d\'où $\\sum_{n \\ge 0}\\frac{1}{(2n+1)^2} = \\frac{\\pi^2}{8}$.' },
      { num: '(-1)^n', den: '2n+1', from: 'n \\ge 0', p: 1, r: [1, 4], x0: '\\frac{\\pi}{2}',
        dev: '$x = 2\\sum_{n \\ge 1}\\frac{(-1)^{n+1}\\sin(nx)}{n}$ pour $x \\in \\,]-\\pi ; \\pi[$',
        h: 'Pour $n$ pair, $\\sin\\left(\\frac{n\\pi}{2}\\right) = 0$ ; pour $n = 2p+1$ impair, $\\sin\\left(\\frac{n\\pi}{2}\\right) = (-1)^p$.',
        der: 'En $x = \\frac{\\pi}{2}$ : seuls les termes de rang impair $n = 2p+1$ subsistent, avec $(-1)^{n+1} = 1$ et $\\sin\\left(\\frac{n\\pi}{2}\\right) = (-1)^p$. Ainsi $\\frac{\\pi}{2} = 2\\sum_{p \\ge 0}\\frac{(-1)^p}{2p+1}$, d\'où $\\sum_{n \\ge 0}\\frac{(-1)^n}{2n+1} = \\frac{\\pi}{4}$.' },
      { num: '(-1)^n', den: '(2n+1)^3', from: 'n \\ge 0', p: 3, r: [1, 32], x0: '\\frac{\\pi}{2}',
        dev: '$x(\\pi - x) = \\frac{8}{\\pi}\\sum_{n \\ge 0}\\frac{\\sin((2n+1)x)}{(2n+1)^3}$ pour $x \\in [0 ; \\pi]$',
        h: '$\\sin\\left((2n+1)\\frac{\\pi}{2}\\right) = (-1)^n$.',
        der: 'En $x = \\frac{\\pi}{2}$ : $\\frac{\\pi^2}{4} = \\frac{8}{\\pi}\\sum_{n \\ge 0}\\frac{(-1)^n}{(2n+1)^3}$, d\'où $\\sum_{n \\ge 0}\\frac{(-1)^n}{(2n+1)^3} = \\frac{\\pi^3}{32}$.' }
    ];
    const D = this.randChoice(devs);
    return this.makeExact(C, 4, 'Somme d\'une série par évaluation d\'un développement',
      'Évaluer un développement en série de Fourier en un point',
      `On admet le développement en série de Fourier ${D.dev}. En l'évaluant en $x = ${D.x0}$, établir que $S = \\sum_{${D.from}} ${sumTex(D)} = r\\,${powTex(D.p)}$ avec $r$ rationnel, puis donner $r$.`,
      this._cp_q(k * D.r[0], D.r[1]),
      'Remplace $x$ par la valeur indiquée dans le développement, puis isole la série cherchée.',
      D.h,
      `${D.der}${concl(D)}`);
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const parF = (a, b = 1) => (a * b < 0 ? r`\left(${fr(a, b)}\right)` : fr(a, b));
const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
    });
  };
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
      statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
      options: b.h, hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
    });
  };
const critique = (o) => exo(Object.assign({
    title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
    statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
    hint1: o.indice, hint2: o.indice2,
    solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
  }, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const NT = (n) => (n === 1 ? 't' : `${n}t`);
const trigo = (c, T) => lin([[c, '']].concat(T.flatMap(([a, b, n]) => [[a, r`\cos(${NT(n)})`], [b, r`\sin(${NT(n)})`]])));
const fouComplexe = () => {
    const n = rnd(1, 5), a = 2 * rnd(-4, 4), b = 2 * rnd(-4, 4, a ? [] : [0]), m = rnd(1, 6, [n]), k = rnd(-5, 5, [0]), c = rnd(-4, 4);
    return exo({
      title: 'Du coefficient réel au coefficient complexe', skill: 'Passer de $(a_n ; b_n)$ à $c_n$',
      statement: r`Soit $f(t) = ${trigo(c, [[a, b, n], [k, 0, m]].sort((x, y) => x[2] - y[2]))}$ et $c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)e^{-int}\,\mathrm{d}t$.

Le nombre $c_{${n}}$ s'écrit $x + iy$ avec $x$ et $y$ réels. **Donner le couple $(x ; y)$.**`,
      answer: rep([a / 2 + 0, -b / 2 + 0]), placeholder: '(x ; y)',
      hint1: r`Lire $a_{${n}}$ et $b_{${n}}$ sur l'expression, sans calculer d'intégrale.`, hint2: r`Pour $n \ge 1$ : $c_n = \frac{a_n - ib_n}{2}$.`,
      solution: r`$f$ est un polynôme trigonométrique : ses coefficients se lisent directement. $a_{${n}} = ${a}$ et $b_{${n}} = ${b}$.

La formule $c_n = \frac{a_n - ib_n}{2}$ donne la partie réelle $\frac{a_{${n}}}{2} = ${a / 2}$ et la partie imaginaire $-\frac{b_{${n}}}{2} = ${-b / 2 + 0}$.

$(x ; y) = ${cpl([a / 2, -b / 2 + 0])}$.`
    });
  };
const fouLineariser = () => {
    const k = rnd(1, 4), A = 2 * rnd(-4, 4, [0]), B = rnd(-5, 5), s = Math.random() < 0.5, fn = s ? r`\sin^2` : r`\cos^2`, e = s ? -1 : 1;
    return exo({
      title: 'Coefficients obtenus par linéarisation', skill: 'Reconnaître un polynôme trigonométrique',
      statement: r`Soit $f(t) = ${lin([[A, r`${fn}(${NT(k)})`], [B, '']])}$, avec $f(t) = \frac{a_0}{2} + \sum_{n \ge 1}(a_n\cos(nt) + b_n\sin(nt))$.

**Donner le couple $(a_0 ; a_{${2 * k}})$.**`,
      answer: rep([A + 2 * B, e * A / 2]), placeholder: '(… ; …)',
      hint1: 'Linéariser le carré au lieu de calculer des intégrales.', hint2: r`$\cos^2 x = \frac{1 + \cos(2x)}{2}$ et $\sin^2 x = \frac{1 - \cos(2x)}{2}$. Attention : le terme constant est $\frac{a_0}{2}$.`,
      solution: r`$${fn}(${NT(k)}) = \frac{1 ${s ? '-' : '+'} \cos(${2 * k}t)}{2}$, donc $f(t) = ${lin([[A / 2 + B, ''], [e * A / 2, r`\cos(${2 * k}t)`]])}$.

Le terme constant est $\frac{a_0}{2} = ${A / 2 + B}$, donc $a_0 = ${A + 2 * B}$. Le coefficient de $\cos(${2 * k}t)$ est $a_{${2 * k}} = ${e * A / 2}$.`
    });
  };
const fouFigure = () => {
    let h; do h = [0, 1, 2, 3].map(() => rnd(-2, 4)); while (new Set(h).size < 3 || h.reduce((a, b) => a + b) % 2);
    const lo = Math.min(...h, 0) - 1, hi = Math.max(...h, 1) + 1, u = 34, w = 60, X = (i) => 26 + i * w, Y = (y) => 14 + (hi - y) * u, H = 28 + (hi - lo) * u + 16;
    let b = ''; for (let y = lo; y <= hi; y++) b += L(X(0), Y(y), X(4), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + T(X(0) - 12, Y(y) + 4, String(y), { s: 11, w: 500 });
    ['0', 'π/2', 'π', '3π/2', '2π'].forEach((t, i) => { b += L(X(i), Y(lo), X(i), Y(hi), { c: SOFT, w: 0.4 }) + T(X(i), Y(lo) + 16, t, { s: 12, w: 500 }); });
    h.forEach((y, i) => { b += L(X(i), Y(y), X(i + 1), Y(y), { c: BLUE, w: 3 }); });
    const s = h.reduce((x, y) => x + y);
    return exo({
      title: 'Coefficient lu sur un graphique', skill: 'Interpréter le terme constant comme une valeur moyenne',
      statement: r`Voici une fonction $f$, en escalier et $2\pi$-périodique, sur une période. Sa série de Fourier est $\frac{a_0}{2} + \sum_{n \ge 1}(a_n\cos(nt) + b_n\sin(nt))$.${svg(X(4) + 24, H, `Fonction en escalier sur une période. De 0 à π/2 : valeur ${h[0]}. De π/2 à π : valeur ${h[1]}. De π à 3π/2 : valeur ${h[2]}. De 3π/2 à 2π : valeur ${h[3]}.`, b)}**Que vaut $a_0$ ?**`,
      answer: ft(s, 2), placeholder: 'Un nombre',
      hint1: r`Le terme constant $\frac{a_0}{2}$ est la valeur moyenne de $f$ sur une période.`, hint2: 'Les quatre paliers ont la même largeur : la valeur moyenne est la moyenne des quatre valeurs.',
      solution: r`Les quatre paliers ont la même largeur. La valeur moyenne est $\frac{${h.map(par).join(' + ').replace(/ \+ 0(?!\d)/g, '')}}{4} = ${fr(s, 4)}$.

C'est le terme constant $\frac{a_0}{2}$. Donc $a_0 = 2 \times ${parF(s, 4)} = ${fr(s, 2)}$.`
    });
  };
const fouTranslate = () => {
    const n = rnd(1, 6), a = rnd(-6, 6), b = rnd(-6, 6, a ? [] : [0]), der = Math.random() < 0.5, e = n % 2 ? -1 : 1, [x, y] = der ? [n * b, -n * a] : [e * a, e * b];
    return exo({
      title: 'Coefficients d\'une fonction transformée', skill: 'Utiliser l\'effet d\'une dérivation ou d\'une translation',
      statement: r`Une fonction $f$ dérivable, de dérivée continue et $2\pi$-périodique, a pour coefficients $a_{${n}}(f) = ${a}$ et $b_{${n}}(f) = ${b}$. On pose $g(t) = ${der ? "f'(t)" : r`f(t + \pi)`}$.

**Donner le couple $(a_{${n}}(g) ; b_{${n}}(g))$.**`,
      answer: rep([x + 0, y + 0]), placeholder: '(… ; …)',
      hint1: r`Regarder ce que devient l'harmonique $${lin([[a, r`\cos(${NT(n)})`], [b, r`\sin(${NT(n)})`]])}$.`, hint2: der ? r`Une intégration par parties donne $c_n(f') = in\,c_n(f)$, donc $a_n(f') = n\,b_n(f)$ et $b_n(f') = -n\,a_n(f)$.` : r`$\cos(n(t + \pi)) = (-1)^n\cos(nt)$, et de même pour le sinus.`,
      solution: der ? r`Par intégration par parties, le terme entre crochets est nul par périodicité et $c_n(f') = in\,c_n(f)$. En coefficients réels : $a_n(f') = n\,b_n(f)$ et $b_n(f') = -n\,a_n(f)$.

$a_{${n}}(g) = ${n} \times ${par(b)} = ${x}$ et $b_{${n}}(g) = -${n} \times ${par(a)} = ${y + 0}$.

Contrôle : c'est bien ce que donne la dérivation de l'harmonique $${lin([[a, r`\cos(${NT(n)})`], [b, r`\sin(${NT(n)})`]])}$.` : r`Le changement de variable $s = t + \pi$ montre que chaque harmonique de rang $n$ est multipliée par $(-1)^n$, car $\cos(nt + n\pi) = (-1)^n\cos(nt)$ et $\sin(nt + n\pi) = (-1)^n\sin(nt)$.

Ici $n = ${n}$ et $(-1)^n = ${e}$, donc $a_{${n}}(g) = ${x + 0}$ et $b_{${n}}(g) = ${y + 0}$.`
    });
  };
const fouParite = () => {
    const n = rnd(1, 6), a = rnd(-6, 6, [0]), b = rnd(-6, 6, [0]), p = Math.random() < 0.5;
    return exo({
      title: 'Partie paire, partie impaire', skill: 'Exploiter la parité',
      statement: r`Une fonction $f$ continue et $2\pi$-périodique a pour coefficients $a_{${n}}(f) = ${a}$ et $b_{${n}}(f) = ${b}$. On pose $g(t) = ${p ? r`3f(t) - f(-t)` : r`f(t) + 3f(-t)`}$.

**Donner le couple $(a_{${n}}(g) ; b_{${n}}(g))$.**`,
      answer: rep(p ? [2 * a, 4 * b] : [4 * a, -2 * b]), placeholder: '(… ; …)',
      hint1: r`Chercher d'abord les coefficients de $t \mapsto f(-t)$.`, hint2: r`$\cos$ est paire et $\sin$ est impaire : remplacer $t$ par $-t$ garde les $a_n$ et change les $b_n$ de signe.`,
      solution: r`Pour $h(t) = f(-t)$, on a $a_{${n}}(h) = a_{${n}}(f) = ${a}$ et $b_{${n}}(h) = -b_{${n}}(f) = ${-b}$.

Les coefficients dépendent linéairement de la fonction. ${p ? r`$a_{${n}}(g) = 3 \times ${par(a)} - ${par(a)} = ${2 * a}$ et $b_{${n}}(g) = 3 \times ${par(b)} - ${par(-b)} = ${4 * b}$.` : r`$a_{${n}}(g) = ${a} + 3 \times ${par(a)} = ${4 * a}$ et $b_{${n}}(g) = ${b} + 3 \times ${par(-b)} = ${-2 * b}$.`}`
    });
  };
const fouCritique = () => {
    const al = rnd(-6, 7, [0]), bad = rnd(1, 3), at = lin([[al, 't']]), A2 = al * al;
    const int = al * al === 1 ? r`t^2` : r`${A2}t^2`, S = A2 % 3 ? r`\frac{${A2 === 1 ? '' : A2}\pi^2}{3}` : r`${A2 / 3 === 1 ? '' : A2 / 3}\pi^2`;
    return critique({
      titre: 'calcul d\'une somme par Parseval', enonce: r`On note $f$ la fonction $2\pi$-périodique égale à $${at}$ sur $]-\pi ; \pi[$ et à $0$ en $\pi$. Calculer $\sum_{n \ge 1} \frac{1}{n^2}$ à l'aide de $f$.`,
      etapes: [bad === 1 ? r`$f$ est impaire, donc $b_n = 0$ pour tout $n \ge 1$ : seuls les $a_n$ sont à calculer.` : r`$f$ est impaire, donc $a_n = 0$ pour tout $n$ : seuls les $b_n$ sont à calculer.`,
        bad === 1 ? r`Il reste à intégrer $${at}\cos(nt)$ par parties, puis à reporter les coefficients dans l'égalité de Parseval.` : bad === 2 ? r`Une intégration par parties donne $b_n = \frac{2 \times ${par(al)} \times (-1)^{n+1}}{n}$. Comme $\sum b_n^2$ converge, $f$ est la somme de sa série de Fourier en tout point et $f$ est continue sur $\mathbb{R}$.` : r`Une intégration par parties donne $b_n = \frac{2 \times ${par(al)} \times (-1)^{n+1}}{n}$.`,
        bad === 3 ? r`L'égalité de Parseval s'écrit $\frac{1}{2\pi}\int_{-\pi}^{\pi} ${int}\,\mathrm{d}t = \sum_{n \ge 1} b_n^2$.` : r`L'égalité de Parseval s'écrit $\frac{1}{2\pi}\int_{-\pi}^{\pi} ${int}\,\mathrm{d}t = \frac{1}{2}\sum_{n \ge 1} b_n^2$.`,
        bad === 3 ? r`Donc $${S} = ${4 * A2}\sum_{n \ge 1} \frac{1}{n^2}$, et la somme cherchée vaut $\frac{\pi^2}{12}$.` : bad === 1 ? r`On isole enfin la somme $\sum_{n \ge 1} \frac{1}{n^2}$ dans cette égalité.` : r`Donc $${S} = ${2 * A2}\sum_{n \ge 1} \frac{1}{n^2}$, et la somme cherchée vaut $\frac{\pi^2}{6}$.`],
      fausse: bad,
      pourquoi: [r`C'est l'inverse : pour une fonction impaire, $f(t)\cos(nt)$ est impaire et ce sont les $a_n$ qui sont nuls.`,
        r`La convergence de $\sum b_n^2$ n'entraîne pas la continuité de $f$. Ici $f$ est discontinue en $\pi$, donc sa série de Fourier ne converge pas normalement. L'égalité de Parseval, elle, ne demande que $f$ continue par morceaux.`,
        r`Il manque le facteur $\frac{1}{2}$ : la valeur moyenne de $\sin^2(nt)$ sur une période est $\frac{1}{2}$.`][bad - 1],
      correction: r`$f$ est impaire : $a_n = 0$ et $b_n = \frac{2 \times ${par(al)} \times (-1)^{n+1}}{n}$. Parseval donne $${S} = \frac{1}{2}\sum_{n \ge 1} \frac{${4 * A2}}{n^2}$, donc $\sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
      indice: r`Vérifier d'abord la parité, puis chaque facteur de l'égalité de Parseval, et enfin les affirmations sur la convergence.`, indice2: r`Égalité de Parseval : $\frac{1}{2\pi}\int_{-\pi}^{\pi} |f|^2 = \frac{a_0^2}{4} + \frac{1}{2}\sum_{n \ge 1}(a_n^2 + b_n^2)$.`
    });
  };
const fouApprox = () => {
    const c = rnd(-4, 4), N = rnd(1, 2), T0 = [1, 2, 3, 4].map((n) => [rnd(-4, 4), rnd(-4, 4), n]);
    T0[3][0] = 2 * rnd(-2, 2, [0]); T0[3][1] = 2 * rnd(-2, 2);
    const reste = T0.filter((t) => t[2] > N), s = reste.reduce((x, [a, b]) => x + a * a + b * b, 0);
    if (s % 2 || !reste.length) return fouApprox();
    return exo({
      title: 'Meilleure approximation en moyenne quadratique', skill: 'Voir une somme partielle comme une projection orthogonale',
      statement: r`Soit $f(t) = ${trigo(c, T0)}$. Pour un polynôme trigonométrique $P$, on pose $E(P) = \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(t) - P(t)|^2\,\mathrm{d}t$.

**Quelle est la plus petite valeur de $E(P)$ quand $P$ est de degré au plus $${N}$ ?**`,
      answer: String(s / 2), placeholder: 'Un entier',
      hint1: r`La meilleure approximation est la somme partielle $S_{${N}}(f)$ : c'est une projection orthogonale.`, hint2: r`Il reste à calculer la moyenne du carré de $f - S_{${N}}(f)$ avec l'égalité de Parseval : chaque harmonique compte pour $\frac{a_n^2 + b_n^2}{2}$.`,
      solution: r`Le minimum est atteint pour $P = S_{${N}}(f)$, projeté orthogonal de $f$. La différence $f - S_{${N}}(f)$ contient seulement les harmoniques de rang supérieur à $${N}$.

L'égalité de Parseval donne : $E = \frac{1}{2}(${reste.flatMap(([a, b]) => [a, b]).filter((x) => x).map((x) => `${par(x)}^2`).join(' + ')}) = \frac{${s}}{2} = ${s / 2}$.`
    });
  };
const fouOscillateur = () => {
    const k = pick([2, 3, 5, 6, 7, 8, 10, 11, 12]), n = rnd(1, 4), A = rnd(-9, 9, [0]), sn = Math.random() < 0.5, d = k - n * n;
    return exo({
      title: 'Réponse périodique d\'un oscillateur', skill: 'Résoudre une équation différentielle harmonique par harmonique',
      statement: r`Soit $f$ une fonction continue et $2\pi$-périodique, avec $${sn ? 'b' : 'a'}_{${n}}(f) = ${A}$. L'équation $y'' + ${k}y = f$ a une seule solution $2\pi$-périodique $y$.

**Que vaut $${sn ? 'b' : 'a'}_{${n}}(y)$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(A, d), placeholder: 'Un nombre',
      hint1: r`Écrire l'égalité des coefficients de rang $${n}$ des deux membres.`, hint2: r`Dériver deux fois multiplie l'harmonique de rang $n$ par $-n^2$.`,
      solution: r`Dériver deux fois multiplie le coefficient de rang $${n}$ par $-${n}^2 = -${n * n}$.

L'égalité des coefficients donne $(-${n * n} + ${k})\,${sn ? 'b' : 'a'}_{${n}}(y) = ${A}$, soit $${lin([[d, `${sn ? 'b' : 'a'}_{${n}}(y)`]])} = ${A}$.

Donc $${sn ? 'b' : 'a'}_{${n}}(y) = ${fr(A, d)}$. Le nombre $${k}$ n'est pas un carré d'entier : on ne divise jamais par $0$, et il n'y a pas de résonance.`
    });
  };
const fouEnergie = () => {
    let a, E, tot, seuil, N;
    do { a = [rnd(5, 9), rnd(2, 6), rnd(1, 5), rnd(1, 3), rnd(1, 2)]; E = a.map((x) => x * x); tot = E.reduce((x, y) => x + y); seuil = pick([80, 90, 95]); let s = 0; N = 0; while (100 * s < seuil * tot) s += E[N++]; } while (N < 2 || N > 4 || E.slice(0, N).reduce((x, y) => x + y) * 100 === seuil * tot);
    const cum = E.map((_, i) => E.slice(0, i + 1).reduce((x, y) => x + y));
    return exo({
      title: 'Nombre d\'harmoniques à garder', skill: 'Lire l\'égalité de Parseval comme un bilan d\'énergie',
      statement: r`Un signal est $f(t) = ${lin(a.map((x, i) => [x, r`\sin(${NT(i + 1)})`]))}$. Son énergie est $\frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)^2\,\mathrm{d}t$.

**Combien d'harmoniques faut-il garder, dans l'ordre des rangs, pour conserver au moins $${seuil}\,\%$ de l'énergie ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`L'harmonique $b_n\sin(nt)$ apporte l'énergie $\frac{b_n^2}{2}$.`, hint2: 'Comparer les sommes partielles des $b_n^2$ à la somme totale : le facteur $\\frac{1}{2}$ disparaît dans le rapport.',
      solution: r`L'égalité de Parseval donne une énergie totale $\frac{1}{2}(${E.join(' + ')}) = \frac{${tot}}{2}$. Il faut donc une somme de carrés au moins égale à $\frac{${seuil}}{100} \times ${tot} = ${nb(seuil * tot / 100)}$.

Sommes partielles des carrés : $${cum.join(' ; ')}$.

$${cum[N - 2]}$ ne suffit pas, $${cum[N - 1]}$ suffit : il faut garder $${N}$ harmoniques.`
    });
  };
const fouManque = () => manque([
    { s: r`$f$ est $2\pi$-périodique et continue par morceaux.`, c: r`En tout réel $t$, la série de Fourier de $f$ converge vers $\frac{1}{2}(f(t^+) + f(t^-))$.`, h: [r`$f$ est dérivable par morceaux, à dérivée continue par morceaux.`, r`$f$ est bornée.`, r`$f$ est paire.`, r`$f$ a une valeur moyenne nulle.`],
      p: r`C'est l'hypothèse du théorème de Dirichlet. Une fonction continue par morceaux est déjà bornée : cela n'apporte rien. Il existe même des fonctions continues dont la série de Fourier diverge en un point.` },
    { s: r`$f$ est $2\pi$-périodique, dérivable par morceaux à dérivée continue par morceaux.`, c: r`La série de Fourier de $f$ converge **normalement** vers $f$ sur $\mathbb{R}$.`, h: [r`$f$ est continue sur $\mathbb{R}$.`, r`$f$ est impaire.`, r`$f$ est bornée.`, r`$f$ est positive.`],
      p: r`Une convergence normale donne une somme continue : si $f$ a un saut, c'est impossible. Le créneau est impair et borné, et sa série de Fourier ne converge pas normalement.` },
    { s: r`$f$ et $g$ sont $2\pi$-périodiques et ont les mêmes coefficients de Fourier.`, c: r`$f = g$.`, h: [r`$f$ et $g$ sont continues.`, r`$f$ et $g$ sont continues par morceaux.`, r`$f$ et $g$ sont bornées.`, r`$f$ et $g$ sont paires.`],
      p: r`Parseval appliqué à $f - g$ donne $\int |f - g|^2 = 0$. Avec la continuité, $f - g = 0$. Sinon, on peut changer la valeur de $f$ en un point sans changer aucun coefficient.` },
    { s: r`$f$ est $2\pi$-périodique et dérivable, et $c_n(f)$ désigne son coefficient de rang $n$.`, c: r`$c_n(f') = in\,c_n(f)$ pour tout $n \in \mathbb{Z}$.`, h: [r`$f'$ est continue.`, r`$f$ est de valeur moyenne nulle.`, r`$f$ est impaire.`, r`$f$ est positive.`],
      p: r`On fait une intégration par parties : il faut pouvoir intégrer $f'$. Le terme entre crochets est nul parce que $f$ est périodique, sans condition sur sa moyenne ni sa parité.` }
  ], 'Se demander où la démonstration du résultat utilise l\'hypothèse ajoutée.', r`Tester chaque proposition sur le créneau, qui vaut $1$ sur $]0 ; \pi[$ et $-1$ sur $]-\pi ; 0[$.`);
const fouJuger = (n) => juger({
    titre: 'Séries de Fourier : juger des affirmations', sujet: r`$f$ est une fonction $2\pi$-périodique et continue par morceaux, de coefficients $a_n$, $b_n$ et $c_n$.`,
    indice: r`Penser à deux exemples : le créneau, discontinu, et la fonction égale à $|t|$ sur $[-\pi ; \pi]$, continue.`, indice2: r`Convergence en un point, convergence normale et convergence en moyenne quadratique sont trois choses différentes.`
  }, [
    [r`$c_n \to 0$ quand $n \to +\infty$.`, r`L'inégalité de Bessel dit que $\sum |c_n|^2$ converge : son terme général tend vers $0$.`],
    [r`L'égalité de Parseval est vraie même si $f$ a des discontinuités.`, r`Elle est vraie pour toute fonction continue par morceaux.`],
    [r`Si $f$ est paire, alors $b_n = 0$ pour tout $n \ge 1$.`, r`$t \mapsto f(t)\sin(nt)$ est impaire : son intégrale sur $[-\pi ; \pi]$ est nulle.`],
    [r`Si $f$ est continue et si tous ses coefficients de Fourier sont nuls, alors $f = 0$.`, r`Parseval donne $\int |f|^2 = 0$, avec une fonction continue et positive sous l'intégrale.`],
    [r`Si $f$ est à valeurs réelles, alors $c_{-n} = \overline{c_n}$.`, r`On conjugue l'intégrale : $\overline{f(t)e^{-int}} = f(t)e^{int}$.`]
  ], [
    [r`La série de Fourier de $f$ converge vers $f(t)$ en tout réel $t$.`, r`Pour le créneau, elle converge vers la moyenne des deux limites aux points de saut, quelle que soit la valeur de $f$ en ce point.`],
    [r`Changer la valeur de $f$ en un point change au moins un coefficient de Fourier.`, r`Une intégrale ne dépend pas de la valeur de la fonction en un point.`],
    [r`Si $f$ est impaire, alors $b_n = 0$ pour tout $n \ge 1$.`, r`Ce sont les $a_n$ qui sont nuls : $\sin t$ est impaire, et $b_1 = 1$.`],
    [r`Si $\sum |c_n|^2$ converge, alors $f$ est continue.`, r`Cette série converge toujours (Bessel), même pour un créneau.`],
    [r`$c_n$ est la valeur moyenne de $|f|$ sur une période.`, r`On a seulement une majoration : $|c_n| \le \frac{1}{2\pi}\int_{-\pi}^{\pi} |f|$. C'est $c_0$ qui est la valeur moyenne de $f$.`],
    [r`La série de Fourier d'une fonction bornée converge normalement.`, r`Le créneau est borné, mais sa série de Fourier ne converge pas normalement : sa somme n'est pas continue.`]
  ], n);
const fouOrdre = () => pick([
    () => preuve('orthonormalité des exponentielles', r`On note $e_n(t) = e^{int}$ et $\langle f, g \rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi} \overline{f(t)}g(t)\,\mathrm{d}t$. On veut démontrer que la famille $(e_n)_{n \in \mathbb{Z}}$ est orthonormale.`, [
      r`Soit $n$ et $m$ deux entiers. On écrit $\langle e_n, e_m \rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi} e^{i(m-n)t}\,\mathrm{d}t$.`, r`Premier cas : si $m = n$, la fonction intégrée est constante égale à $1$, donc $\langle e_n, e_n \rangle = 1$.`, r`Second cas : si $m \neq n$, on peut diviser par $m - n$, et une primitive est $t \mapsto \frac{e^{i(m-n)t}}{i(m-n)}$.`, r`Cette primitive prend la même valeur en $-\pi$ et en $\pi$, car $m - n$ est entier. Donc l'intégrale est nulle.`, r`Les deux cas montrent que $\langle e_n, e_m \rangle$ vaut $1$ si $n = m$ et $0$ sinon : la famille est orthonormale.`
    ], 'La distinction $n = m$ ou $n \\neq m$ est obligatoire : on ne peut pas diviser par $m - n$ avant de l\'avoir faite.'),
    () => preuve('inégalité de Bessel', r`On note $S_N = \sum_{n=-N}^{N} c_ne_n$, somme partielle de la série de Fourier de $f$, et $\|\cdot\|$ la norme associée au produit scalaire. On veut démontrer que $\sum_{n=-N}^{N} |c_n|^2 \le \|f\|^2$.`, [
      r`Pour $|n| \le N$, on calcule $\langle e_n, f - S_N \rangle = c_n - c_n = 0$.`, r`Donc $f - S_N$ est orthogonal à chaque $e_n$ avec $|n| \le N$, et par linéarité à $S_N$.`, r`Cette orthogonalité permet d'appliquer le théorème de Pythagore : $\|f\|^2 = \|S_N\|^2 + \|f - S_N\|^2$.`, r`Le dernier terme de cette égalité est positif, donc $\|S_N\|^2 \le \|f\|^2$.`, r`Enfin, la famille $(e_n)$ est orthonormale, donc le membre de gauche vaut $\|S_N\|^2 = \sum_{n=-N}^{N} |c_n|^2$ : l'inégalité est démontrée.`
    ], r`Bessel s'obtient par Pythagore. L'égalité de Parseval demande un argument de plus : la densité des polynômes trigonométriques.`),
    () => preuve('mêmes coefficients, même fonction', r`Soit $f$ et $g$ deux fonctions continues, $2\pi$-périodiques, qui ont les mêmes coefficients de Fourier. On veut démontrer que $f = g$.`, [
      r`On pose $h = f - g$. Cette fonction est continue et $2\pi$-périodique.`, r`Les coefficients de $h$ sont $c_n(h) = c_n(f) - c_n(g) = 0$, par linéarité.`, r`On applique l'égalité de Parseval à $h$ : comme tous ses coefficients sont nuls, $\int_{-\pi}^{\pi} |h(t)|^2\,\mathrm{d}t = 0$.`, r`La fonction $|h|^2$ est continue, positive et d'intégrale nulle : elle est donc nulle sur $[-\pi ; \pi]$.`, r`Par périodicité, $h = 0$ sur $\mathbb{R}$, c'est-à-dire $f = g$.`
    ], 'La continuité sert à passer de « intégrale nulle » à « fonction nulle ». Sans elle, la conclusion est fausse.')
  ])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-03'(tier) {
      return tire(tier, {
        1: [fouComplexe, fouLineariser, fouFigure],
        2: [fouFigure, fouTranslate, fouParite, fouCritique],
        3: [fouApprox, fouCritique, fouManque, () => fouJuger(4), fouOrdre],
        4: [fouEnergie, fouOscillateur, () => fouJuger(5), fouOrdre]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-03"] = "6d206a";
