// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
(window.MathsChapitres = window.MathsChapitres || {})["capes-03"] = "263852";
