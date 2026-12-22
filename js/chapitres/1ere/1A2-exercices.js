// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
    return `y=${this.polyPlain([m, p])}`;
  },
_1re_poly(terms) {
    return this.poly(terms.map(([c, m]) => [typeof c === 'string' && /^-?\d+$/.test(c) ? Number(c) : c, m]));
  },
_x1A2app() {
    const fa = this.randInt(-9, 9);
    const dfa = this.randNonZero(-8, 8);
    const a = this.randInt(-3, 5);
    const h = this.randChoice([0.1, -0.1, 0.01, 0.02, -0.05, 0.2]);
    const v = fa + dfa * h;
    return this.makeExact('1A2', 2, 'Approximation affine',
      'Calculer une valeur approchée de $f(a + h)$ par $f(a) + f\'(a)h$',
      `Une fonction $f$ dérivable vérifie $f(${a}) = ${fa}$ et $f'(${a}) = ${dfa}$. Donner la valeur approchée de $f(${this.dec(a + h)})$ obtenue avec l'approximation affine $f(a + h) \\approx f(a) + f'(a)h$.`,
      this._xd(v),
      'Repère $a$ et $h$ : $a + h$ doit valoir le nombre demandé.',
      `Ici $h$ est l'écart entre $${this.dec(a + h)}$ et $${a}$.`,
      `$h = ${this.dec(h)}$, donc $f(${this.dec(a + h)}) \\approx ${fa} + ${this.paren(dfa)} \\times ${this.paren(this.dec(h))} = ${this.dec(v)}$. La tangente en $${a}$ approche la courbe au voisinage de $${a}$.`,
      { instruction: 'Saisir la valeur approchée (nombre décimal).' });
  },
_x1A2vit() {
    const a = this.randChoice([0.5, 1, 2, 3, 4.9, 5]);
    const b = this.randInt(0, 12);
    const t0 = this.randInt(1, 6);
    const v = 2 * a * t0 + b;
    return this.makeExact('1A2', 2, 'Vitesse instantanée',
      'Interpréter le nombre dérivé comme une vitesse instantanée',
      `Un mobile parcourt la distance $d(t) = ${this.poly([[this.dec(a), 't^2'], [b, 't']])}$ (en mètres) au bout de $t$ secondes. Sa vitesse instantanée à l'instant $t$ est $d'(t)$. Calculer sa vitesse à l'instant $t = ${t0}$ s (en m/s).`,
      this._xd(v),
      'La vitesse instantanée est le nombre dérivé de la distance par rapport au temps : écris le taux de variation entre $t$ et $t + h$, simplifie par $h$, puis fais tendre $h$ vers $0$.',
      `$d(${t0}) = ${this.dec(a * t0 * t0 + b * t0)}$ ; développe $d(${t0} + h)$, soustrais $d(${t0})$, puis divise par $h$.`,
      `Pour $h \\neq 0$ : $\\dfrac{d(${t0} + h) - d(${t0})}{h} = ${this.poly([[this.dec(a), 'h'], [this.dec(v), '']])}$. Quand $h$ tend vers $0$, ce taux tend vers $${this.dec(v)}$, donc $d'(${t0}) = ${this.dec(v)}$ m/s.`,
      { instruction: 'Saisir un nombre (entier ou décimal).' });
  },
_x1A2lim() {
    const c = this.randNonZero(-4, 4);
    const d = this.randInt(-6, 6);
    const a = this.randInt(-3, 4);
    return this.makeExact('1A2', 3, 'Nombre dérivé comme limite',
      'Calculer un taux de variation et déterminer le nombre dérivé comme limite',
      `Soit $f(x) = ${this.polyX([c, d, 0])}$ et $h \\neq 0$. Le taux de variation $\\dfrac{f(${a} + h) - f(${a})}{h}$ s'écrit $\\alpha h + \\beta$, avec $\\alpha$ et $\\beta$ réels. Déterminer $\\alpha$ et $\\beta$ (on en déduit $f'(${a})$ en faisant tendre $h$ vers $0$).`,
      `(${c};${2 * c * a + d})`,
      `Développe $f(${a} + h)$ en utilisant $(${a} + h)^2 = ${a * a} + ${2 * a}h + h^2$.`.replace('+ 0h + ', '+ ').replace('+ -', '- '),
      'Simplifie par $h$ : le terme constant restant est la limite, c\'est-à-dire le nombre dérivé.',
      `$f(${a} + h) - f(${a}) = ${this.poly([[c, 'h^2'], [2 * c * a + d, 'h']])}$, donc le taux vaut $${this.poly([[c, 'h'], [2 * c * a + d, '']])}$ : $\\alpha = ${c}$, $\\beta = ${2 * c * a + d}$. Quand $h$ tend vers $0$, il tend vers $${2 * c * a + d} = f'(${a})$.`,
      { instruction: 'Saisir (α ; β), par exemple (3;-2).' });
  },
_x1A2cm() {
    const a = this.randChoice([0.01, 0.02, 0.05, 0.1, 0.5]);
    const b = this.randInt(2, 30);
    const c = this.randInt(100, 2000);
    const q0 = this.randChoice([10, 20, 40, 50, 100, 200]);
    const v = 2 * a * q0 + b;
    return this.makeExact('1A2', 3, 'Coût marginal',
      'Interpréter le nombre dérivé en contexte : coût marginal',
      `Le coût de production de $q$ objets est $C(q) = ${this.dec(a)}q^2 + ${b}q + ${c}$ (en euros). On assimile le coût marginal au nombre dérivé $C'(q)$. Calculer le coût marginal pour $q = ${q0}$.`,
      this._xd(v),
      'Le coût marginal est le nombre dérivé de la fonction coût.',
      'Nombres dérivés usuels : celui de $q \\mapsto q^2$ vaut $2q$, celui de $q \\mapsto q$ vaut $1$, celui d\'une constante est nul.',
      `$C'(q) = ${this.poly([[this.dec(2 * a), 'q'], [b, '']])}$, donc $C'(${q0}) = ${2 * a === 1 ? q0 : `${this.dec(2 * a)} \\times ${q0}`} + ${b} = ${this.dec(v)}$ € : produire un objet de plus coûte environ $${this.dec(v)}$ €.`,
      { instruction: 'Saisir un nombre (entier ou décimal).' });
  },
_1A2_func(kinds) {
    const kind = this.randChoice(kinds || ['quad', 'quad', 'inv', 'cube']);
    if (kind === 'quad') {
      const a = this.randNonZero(-3, 4);
      const b = this.randInt(-6, 6);
      const c = this.randInt(-6, 6);
      return { kind, a, s: this.polyX([a, b, c]), f: (x) => a * x * x + b * x + c, df: (x) => 2 * a * x + b, dfs: this.polyX([2 * a, b]) };
    }
    if (kind === 'cube') {
      const a = this.randChoice([1, -1, 2]);
      const b = this.randInt(-4, 4);
      const c = this.randInt(-5, 5);
      return { kind, a, s: this.polyX([a, 0, b, c]), f: (x) => a * x ** 3 + b * x + c, df: (x) => 3 * a * x * x + b, dfs: this.polyX([3 * a, 0, b]) };
    }
    const k = this.randChoice([1, 2, 3, 4, 6, -2, -3]);
    return { kind, s: `${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{x}`, k, f: (x) => k / x, df: (x) => -k / (x * x), dfs: `${k > 0 ? '-' : ''}\\frac{${Math.abs(k)}}{x^2}` };
  },
gen_1A2(tier) {
    const xq = this._lyX('1A2', tier, [3, 2, 1, 3][tier - 1]);
    if (xq) return xq;
    if (tier === 1) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const a = this.randNonZero(-3, 3);
        const b = this.randInt(-5, 5);
        const c = this.randInt(-5, 5);
        const x0 = this.randInt(-3, 3);
        const h = this.randInt(1, 3);
        const f = (x) => a * x * x + b * x + c;
        const tau = (f(x0 + h) - f(x0)) / h;
        return this.makeMcq('1A2', 1, 'Taux de variation entre deux valeurs',
          "Calculer $\\frac{f(b) - f(a)}{b - a}$",
          `Soit $f(x) = ${this.polyX([a, b, c])}$. Calculer le taux de variation de $f$ entre $${x0}$ et $${x0 + h}$.`,
          `$${tau}$`,
          [`$${f(x0 + h) - f(x0)}$`, `$${-tau}$`, `$${2 * a * x0 + b}$`, `$${tau + h}$`, `$${f(x0 + h) + f(x0)}$`],
          "Le taux de variation de $f$ entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$.",
          `Calcule d'abord les images $f(${x0})$ et $f(${x0 + h})$.`,
          `$\\frac{f(${x0 + h}) - f(${x0})}{${x0 + h} - ${this.paren(x0)}} = \\frac{${f(x0 + h)} - ${this.paren(f(x0))}}{${h}} = ${tau}$.`
        );
      }
      if (fam === 1) {
        const x0 = this.randInt(-3, 3);
        const y0 = this.randInt(-4, 4);
        let dx = this.randNonZero(-4, 4);
        const dy = this.randNonZero(-6, 6);
        const x1 = x0 + dx;
        const y1 = y0 + dy;
        const m = this.frac(dy, dx);
        return this.makeMcq('1A2', 1, 'Nombre dérivé et pente de la tangente',
          "Lire $f'(a)$ comme coefficient directeur de la tangente",
          `La tangente à la courbe $\\mathcal{C}_f$ au point $A(${x0} ; ${y0})$ passe par le point $B(${x1} ; ${y1})$. Que vaut $f'(${x0})$ ?`,
          `$f'(${x0}) = ${m}$`,
          [`$f'(${x0}) = ${this.frac(dx, dy)}$`, `$f'(${x0}) = ${this.frac(-dy, dx)}$`, `$f'(${x0}) = ${y0}$`, `$f'(${x0}) = ${this.frac(y1, x1 === 0 ? 1 : x1)}$`],
          "$f'(a)$ est le coefficient directeur de la tangente au point d'abscisse $a$.",
          "Coefficient directeur de $(AB)$ : $\\frac{y_B - y_A}{x_B - x_A}$.",
          `$f'(${x0}) = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${y1} - ${this.paren(y0)}}{${x1} - ${this.paren(x0)}} = ${m}$.`
        );
      }
      const x0 = this.randInt(-4, 4);
      const m = this.randNonZero(-5, 5);
      const p = this.randInt(-6, 6);
      const fx0 = m * x0 + p;
      return this._xa([`(${fx0};${m})`, `Saisir (f(${x0}) ; f'(${x0})).`], '1A2', 1, 'Lecture de la tangente',
        "Lire $f(a)$ et $f'(a)$ sur l'équation de la tangente",
        `La tangente à $\\mathcal{C}_f$ au point d'abscisse $${x0}$ a pour équation $y = ${this.poly([[m, 'x'], [p, '']])}$. Que valent $f(${x0})$ et $f'(${x0})$ ?`,
        `$f(${x0}) = ${fx0}$ et $f'(${x0}) = ${m}$`,
        [`$f(${x0}) = ${m}$ et $f'(${x0}) = ${fx0}$`, `$f(${x0}) = ${p}$ et $f'(${x0}) = ${m}$`, `$f(${x0}) = ${fx0}$ et $f'(${x0}) = ${p}$`, `$f(${x0}) = ${p}$ et $f'(${x0}) = ${x0}$`],
        "La tangente passe par le point $(a ; f(a))$ et a pour coefficient directeur $f'(a)$.",
        `Calcule l'ordonnée du point de la tangente d'abscisse $${x0}$.`,
        `Le coefficient directeur de la tangente est $f'(${x0}) = ${m}$ et le point de contact a pour ordonnée $f(${x0}) = ${m} \\times ${this.paren(x0)}${this._1re_sg(p)} = ${fx0}$.`
      );
    }
    if (tier === 2) {
      const F = this._1A2_func(['quad', 'quad', 'inv', 'cube', 'sqrt']);
      if (F.kind === 'sqrt' || F.s === undefined) {
        const k = this.randInt(1, 6);
        const x0 = k * k;
        return this.makeMcq('1A2', 2, 'Nombre dérivé de la fonction racine carrée',
          "Utiliser le nombre dérivé de la fonction racine carrée (résultat admis)",
          `Soit $f(x) = \\sqrt{x}$. On admet que, pour tout réel $a > 0$, $f'(a) = \\frac{1}{2\\sqrt{a}}$. Calculer $f'(${x0})$.`,
          `$f'(${x0}) = ${this.frac(1, 2 * k)}$`,
          [`$f'(${x0}) = ${this.frac(1, k)}$`, `$f'(${x0}) = ${2 * k}$`, `$f'(${x0}) = ${this.frac(1, 2 * x0)}$`, `$f'(${x0}) = ${k}$`],
          "Remplace $a$ par la valeur demandée dans $f'(a) = \\frac{1}{2\\sqrt{a}}$.",
          `$\\sqrt{${x0}} = ${k}$.`,
          `$f'(${x0}) = \\frac{1}{2\\sqrt{${x0}}} = \\frac{1}{2 \\times ${k}} = ${this.frac(1, 2 * k)}$.`
        );
      }
      let x0 = this.randInt(-3, 3);
      if (F.kind === 'inv' && x0 === 0) x0 = this.randChoice([1, 2, -1, -2, 3]);
      const v = F.df(x0);
      const vs = F.kind === 'inv' ? this.frac(-F.k, x0 * x0) : String(v);
      const wrong = F.kind === 'inv'
        ? [this.frac(F.k, x0 * x0), this.frac(F.k, x0), this.frac(-F.k, x0), this.frac(-F.k, 2 * x0)]
        : [String(F.f(x0)), String(-v), String(v + 2), String(F.df(x0 + 1))];
      const arg = x0 === 0 ? 'h' : `${x0} + h`;
      let hint2; let sol;
      if (F.kind === 'inv') {
        const den = x0 === 1 ? arg : `${this.paren(x0)}(${arg})`;
        hint2 = `Réduis $\\frac{${F.k}}{${arg}} - f(${x0})$ au même dénominateur $${den}$.`;
        sol = `Pour $h \\neq 0$ assez petit : $f(${arg}) - f(${x0}) = \\frac{${this.coefStr(-F.k, 'h')}}{${den}}$, donc $\\frac{f(${arg}) - f(${x0})}{h} = \\frac{${-F.k}}{${den}}$. Quand $h$ tend vers $0$, ce taux tend vers $${vs}$, donc $f'(${x0}) = ${vs}$.`;
      } else {
        const diff = F.kind === 'cube' ? [[F.a, 'h^3'], [3 * F.a * x0, 'h^2'], [v, 'h']] : [[F.a, 'h^2'], [v, 'h']];
        const tau = F.kind === 'cube' ? [[F.a, 'h^2'], [3 * F.a * x0, 'h'], [v, '']] : [[F.a, 'h'], [v, '']];
        hint2 = `${F.f(x0) === v ? `Calcule $f(${x0})$` : `$f(${x0}) = ${F.f(x0)}$`} ; développe $f(${arg})$, soustrais $f(${x0})$, puis divise par $h$.`;
        sol = `Pour $h \\neq 0$ : $f(${arg}) - f(${x0}) = ${this.poly(diff)}$, donc $\\frac{f(${arg}) - f(${x0})}{h} = ${this.poly(tau)}$. Quand $h$ tend vers $0$, ce taux tend vers $${v}$, donc $f'(${x0}) = ${vs}$.`;
      }
      return this.makeMcq('1A2', 2, 'Calcul d\'un nombre dérivé',
        "Calculer $f'(a)$ à partir du taux de variation",
        `Soit $f(x) = ${F.s}$. À l'aide du taux de variation, calculer le nombre dérivé $f'(${x0})$.`,
        `$f'(${x0}) = ${vs}$`,
        wrong.map((w) => `$f'(${x0}) = ${w}$`),
        "Écris le taux de variation $\\frac{f(a + h) - f(a)}{h}$, simplifie par $h$, puis fais tendre $h$ vers $0$.",
        hint2,
        sol
      );
    }
    if (tier === 3) {
      const F = this._1A2_func();
      let x0 = this.randInt(-3, 3);
      if (F.kind === 'inv' && x0 === 0) x0 = this.randChoice([1, 2, -1, -2]);
      let m; let p; let ms; let ps; let fx0s;
      if (F.kind === 'inv') {
        m = [-F.k, x0 * x0];
        p = [2 * F.k, x0];
        ms = this.frac(m[0], m[1]);
        ps = this.frac(p[0], p[1]);
        fx0s = this.frac(F.k, x0);
      } else {
        m = F.df(x0); p = F.f(x0) - m * x0;
        ms = String(m); ps = String(p); fx0s = String(F.f(x0));
      }
      const eq = (a, b) => `$y = ${this._1re_poly([[a, 'x'], [b, '']])}$`;
      const fac = x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`;
      const coef = ms === '0' ? '' : ms === '1' ? fac : ms === '-1' ? `-${fac}` : `${ms}${fac}`;
      const cst = fx0s === '0' ? '' : String(fx0s).startsWith('-') ? `${coef ? ' - ' : '-'}${String(fx0s).slice(1)}` : `${coef ? ' + ' : ''}${fx0s}`;
      const tgt = (coef + cst) || '0';
      const wrongP = F.kind === 'inv' ? this.frac(F.k, x0) : String(F.f(x0));
      const wrongP2 = F.kind === 'inv' ? this.frac(-2 * F.k, x0) : String(F.f(x0) + m * x0);
      return this._xa([this._xeq(m, p), this._XDROITE, null, 'equationDroite'], '1A2', 3, 'Équation de la tangente',
        "Appliquer $y = f'(a)(x - a) + f(a)$",
        `Soit $f(x) = ${F.s}$. Déterminer l'équation réduite de la tangente à $\\mathcal{C}_f$ au point d'abscisse $${x0}$.`,
        eq(ms, ps),
        [eq(ms, wrongP), eq(wrongP, ms), eq(ms, wrongP2), eq(F.kind === 'inv' ? this.frac(F.k, x0 * x0) : String(-m), ps), F.kind === 'inv' ? eq(ms, this.frac(-2 * F.k, x0)) : eq(String(m), String(p + 1)), F.kind === 'inv' ? eq(this.frac(-F.k, x0), ps) : eq(String(m + 1), String(p))],
        "Formule : $y = f'(a)(x - a) + f(a)$.",
        `Avec les nombres dérivés usuels, $f'(x) = ${F.dfs}$ ; calcule $f(${x0})$ et $f'(${x0})$.`,
        `$f(${x0}) = ${fx0s}$ et $f'(${x0}) = ${ms}$. Donc ${x0 === 0 || ms === '0' ? '' : `$y = ${tgt}$, soit `}${eq(ms, ps)}.`
      );
    }
    const fam = this.randInt(0, 2);
    if (fam === 0) {
      const a = this.randNonZero(-3, 3);
      const b = this.randInt(-6, 6);
      const c = this.randInt(-5, 5);
      let m;
      do { m = this.randInt(-6, 6); } while (m === b);
      const xs = this.frac(m - b, 2 * a);
      return this.makeMcq('1A2', 4, 'Tangente parallèle à une droite donnée',
        "Traduire le parallélisme par l'égalité des coefficients directeurs",
        `Soit $f(x) = ${this.polyX([a, b, c])}$. En quel point de $\\mathcal{C}_f$ la tangente est-elle parallèle à la droite d'équation $y = ${this.poly([[m, 'x'], [this.randInt(-5, 5), '']])}$ ? Donner l'abscisse de ce point.`,
        `$x = ${xs}$`,
        [`$x = ${this.frac(m + b, 2 * a)}$`, `$x = ${this.frac(m - b, a)}$`, `$x = ${this.frac(b - m, 2 * a)}$`, `$x = ${this.frac(m, 2 * a)}$`, `$x = ${this.frac(m - b + 1, 2 * a)}$`, `$x = ${this.frac(2 * (m - b), a)}$`],
        "Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur.",
        `Avec les nombres dérivés usuels, $f'(x) = ${this.polyX([2 * a, b])}$ ; résous $f'(x) = ${m}$.`,
        `$f'(x) = ${this.polyX([2 * a, b])}$. $f'(x) = ${m} \\iff ${2 * a}x = ${m - b} \\iff x = ${xs}$.`
      );
    }
    if (fam === 1) {
      const r1 = this.randInt(-4, 2);
      const r2 = r1 + this.randInt(1, 4);
      const p = -3 * (r1 + r2);
      const q = 6 * r1 * r2;
      const r = this.randInt(-5, 5);
      return this._xa([`(${r1};${r2})`, 'Saisir les deux abscisses dans l\'ordre croissant : (x1 ; x2).'], '1A2', 4, 'Tangentes horizontales',
        "Résoudre $f'(x) = 0$",
        `Soit $f(x) = ${this.polyX([2, p, q, r])}$. En quels points de la courbe $\\mathcal{C}_f$ la tangente est-elle horizontale ? Donner leurs abscisses.`,
        `$x = ${r1}$ et $x = ${r2}$`,
        [`$x = ${-r2}$ et $x = ${-r1}$`, `$x = ${r1}$ uniquement`, (r1 * r2 === 0 || 2 * r1 + r2 === 0 || r1 + 2 * r2 === 0) ? `$x = ${r1 + 1}$ et $x = ${r2 + 1}$` : `$x = ${r1 + r2}$ et $x = ${r1 * r2}$`, `$x = ${r1 - 1}$ et $x = ${r2 + 1}$`],
        "Une tangente est horizontale lorsque son coefficient directeur $f'(a)$ est nul.",
        `Avec les nombres dérivés usuels, $f'(x) = ${this.polyX([6, 2 * p, q])}$ ; factorise par 6.`,
        `$f'(x) = ${this.polyX([6, 2 * p, q])} = 6(${this.polyX([1, -(r1 + r2), r1 * r2])})$. Ce trinôme a pour racines $${r1}$ et $${r2}$ (somme $${r1 + r2}$, produit $${r1 * r2}$). Les tangentes horizontales sont aux points d'abscisses $${r1}$ et $${r2}$.`
      );
    }
    const a = this.randNonZero(-2, 2);
    const b = this.randInt(-4, 4);
    const c = this.randInt(-4, 4);
    let x0; let m;
    do { x0 = this.randInt(-3, 3); m = 2 * a * x0 + b; } while (m === 0);
    const fx0 = a * x0 * x0 + b * x0 + c;
    const xi = this.frac(m * x0 - fx0, m);
    return this.makeMcq('1A2', 4, 'Intersection d\'une tangente avec l\'axe des abscisses',
      "Écrire la tangente puis résoudre $y = 0$",
      `Soit $f(x) = ${this.polyX([a, b, c])}$ et $T$ la tangente à $\\mathcal{C}_f$ au point d'abscisse $${x0}$. En quelle abscisse $T$ coupe-t-elle l'axe des abscisses ?`,
      `$x = ${xi}$`,
      [`$x = ${this.frac(m * x0 + fx0, m)}$`, `$x = ${this.frac(fx0, m)}$`, `$x = ${this.frac(-fx0, m)}$`, `$x = ${this.frac(m * x0 - fx0, -m)}$`, `$x = ${this.frac(m * x0 - fx0 + m, m)}$`, `$x = ${this.frac(m * x0 - fx0 - m, m)}$`, `$x = ${this.frac(m, m * x0 - fx0 === 0 ? 1 : m * x0 - fx0)}$`],
      "Commence par l'équation $y = f'(a)(x - a) + f(a)$.",
      `Avec les nombres dérivés usuels, $f'(x) = ${this.polyX([2 * a, b])}$ ; calcule $f(${x0})$ et $f'(${x0})$.`,
      `$f(${x0}) = ${fx0}$ et $f'(${x0}) = ${m}$, donc $T : y = ${this.poly([[m, 'x'], [fx0 - m * x0, '']])}$. $y = 0 \\iff ${m === 1 ? '' : `${this.coefStr(m, 'x')} = ${m * x0 - fx0} \\iff `}x = ${xi}$.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A2': { 2: ['_x1A2app', '_x1A2vit'], 3: ['_x1A2lim', '_x1A2cm'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const COL = 'var(--primary, #2563eb)';
const COL2 = 'var(--danger, #dc2626)';
const R = (v) => Math.round(v * 100) / 100;
const pt = (x, y) => `(${x} ; ${y})`;
const slopeTex = (x1, y1, x2, y2) => (x2 > x1 ? `\\frac{${y2 - y1}}{${x2 - x1}}` : `\\frac{${y1 - y2}}{${x1 - x2}}`);
const par = (v) => (v < 0 ? `(${v})` : String(v));
const tanTex = (m, a, y0) => {
    const fac = a === 0 ? 'x' : `(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})`;
    const v = Number.isInteger(m) ? String(m) : `${m < 0 ? '-' : ''}\\frac{${Math.abs(Math.round(m * 2))}}{2}`;
    const lead = m === 1 ? fac : m === -1 ? `-${fac}` : `${v}${fac}`;
    return `${lead}${y0 === 0 ? '' : ` ${y0 < 0 ? '-' : '+'} ${Math.abs(y0)}`}`;
  };
const segs = (f, xa, xb, ymin, ymax) => {
    const inside = (x) => { const y = f(x); return y >= ymin - 1e-9 && y <= ymax + 1e-9; };
    const edge = (u, v) => {
      const iu = inside(u);
      for (let k = 0; k < 40; k++) { const m = (u + v) / 2; if (inside(m) === iu) u = m; else v = m; }
      return iu ? u : v;
    };
    const n = 600;
    const out = [];
    let start = inside(xa) ? xa : null;
    let prev = xa;
    for (let i = 1; i <= n; i++) {
      const x = xa + ((xb - xa) * i) / n;
      const ins = inside(x);
      if (start === null && ins) start = edge(prev, x);
      else if (start !== null && !ins) { out.push([start, edge(prev, x)]); start = null; }
      prev = x;
    }
    if (start !== null) out.push([start, xb]);
    return out.filter(([u, v]) => v - u > 1e-6);
  };
const bez = (f, df, u, v, X, Y) => {
    const h = (v - u) / 3;
    return `M ${R(X(u))} ${R(Y(f(u)))} C ${R(X(u + h))} ${R(Y(f(u) + df(u) * h))} ${R(X(v - h))} ${R(Y(f(v) - df(v) * h))} ${R(X(v))} ${R(Y(f(v)))}`;
  };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
const htex = (v) => (Number.isInteger(v) ? String(v) : ftex(Math.round(v * 2), 2));
const hraw = (v) => (Number.isInteger(v) ? v : [Math.round(v * 2), 2]);
const lineTex = (m, p) => {
    let s = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : `${htex(m)}x`;
    if (p !== 0 || m === 0) s += s ? ` ${p < 0 ? '-' : '+'} ${htex(Math.abs(p))}` : htex(p);
    return `y = ${s}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1Curve(f, df, xa, xb, win, label, extra) {
      return this._figPlane(Object.assign({}, win, { label }), (X, Y) => {
        const d = segs(f, xa, xb, win.ymin, win.ymax).map(([u, v]) => bez(f, df, u, v, X, Y)).join(' ');
        return `<path d="${d}" fill="none" stroke="${COL}" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`;
      });
    },
_g1Line(m, x0, y0, win, X, Y) {
      let u1 = win.xmin;
      let u2 = win.xmax;
      if (m !== 0) {
        const ua = x0 + (win.ymin - y0) / m;
        const ub = x0 + (win.ymax - y0) / m;
        u1 = Math.max(win.xmin, Math.min(ua, ub));
        u2 = Math.min(win.xmax, Math.max(ua, ub));
      }
      const y = (x) => y0 + m * (x - x0);
      return `<line x1="${R(X(u1))}" y1="${R(Y(y(u1)))}" x2="${R(X(u2))}" y2="${R(Y(y(u2)))}" stroke="${COL2}" stroke-width="2" stroke-dasharray="6 4"/>`;
    },
_g1Dot(x, y, name, m, X, Y) {
      const right = m < 0;
      return `<circle cx="${R(X(x))}" cy="${R(Y(y))}" r="3.4" fill="${this._FIG_INK}"/>`
        + this._figT(R(X(x) + (right ? 8 : -8)), R(Y(y) - 8), name, { size: 13, weight: 700, anchor: right ? 'start' : 'end' });
    },
_g1A2pick(ms) {
      for (;;) {
        const m = this.randChoice(ms);
        const c = this.randChoice([-1.5, -1, -0.5, 0, 0.5, 1, 1.5]);
        const d = this.randChoice([-0.5, 0, 0, 0.5]);
        if (c === 0 && d === 0) continue;
        if (d !== 0 && c !== 0 && Math.abs(c / d) < 2) continue;
        const p = (t) => m * t + c * t * t + d * t * t * t;
        let ok = true;
        for (let t = -6; t <= 6; t++) if (Math.abs(p(t) - Math.round(p(t))) > 1e-9) ok = false;
        if (!ok) continue;
        const a = this.randInt(-2, 2);
        const y0 = this.randInt(-2, 2);
        if (a === 0 && y0 === 0) continue;
        const f = (x) => y0 + p(x - a);
        const df = (x) => m + 2 * c * (x - a) + 3 * d * (x - a) * (x - a);
        return { m, c, d, a, y0, f, df };
      }
    },
_g1A2nodes(f, win) {
      const out = [];
      for (let x = win.xmin; x <= win.xmax; x++) { const y = Math.round(f(x)); if (y >= win.ymin && y <= win.ymax) out.push([x, y]); }
      return out;
    },
_g1A2node2(a, y0, m, win, f) {
      const h = Number.isInteger(m) ? 1 : 2;
      for (const s of [h, -h]) {
        const y = y0 + m * s;
        if (Math.abs(f(a + s) - y) < 1e-9) continue;
        if (a + s >= win.xmin && a + s <= win.xmax && y >= win.ymin && y <= win.ymax) return [a + s, y];
      }
      return null;
    },
_g1A2fig(ms) {
      for (;;) {
        const C = this._g1A2pick(ms);
        const { a, y0, m, f, df } = C;
        const win = { xmin: Math.min(-1, a - 3), xmax: Math.max(1, a + 3), ymin: Math.min(-1, y0 - 4), ymax: Math.max(1, y0 + 4) };
        const nodes = this._g1A2nodes(f, win);
        const B = this._g1A2node2(a, y0, m, win, f);
        if (nodes.length < 4 || !B) continue;
        const label = `Courbe de la fonction f passant par les points ${nodes.map(([x, y]) => pt(x, y)).join(', ')}. Point A ${pt(a, y0)}. `
          + `Tangente en A, en pointillés, passant par les points ${pt(a, y0)} et ${pt(B[0], B[1])}.`;
        const fig = this._g1Curve(f, df, win.xmin, win.xmax, win, label,
          (X, Y) => this._g1Line(m, a, y0, win, X, Y) + this._g1Dot(a, y0, 'A', m, X, Y));
        return Object.assign(C, { win, B, fig });
      }
    },
_g1A2lec() {
      const { a, y0, m, B, fig } = this._g1A2fig([-2, -1, 0, 1, 2]);
      return this.makeExact('1A2', 1, 'Nombre dérivé lu sur une tangente tracée',
        'Lire graphiquement une image et un nombre dérivé',
        `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$ et, en pointillés, la tangente à $\\mathcal{C}_f$ au point $A$ d'abscisse $${a}$.\n${fig}Lire graphiquement $f(${a})$ et $f'(${a})$.`,
        `(${y0};${m})`,
        `$f(${a})$ est l'ordonnée du point $A$ ; $f'(${a})$ est le coefficient directeur de la tangente en $A$.`,
        `Pour le coefficient directeur, repère sur la tangente deux points du quadrillage et calcule $\\frac{\\Delta y}{\\Delta x}$.`,
        `Le point $A$ a pour coordonnées $${pt(a, y0)}$, donc $f(${a}) = ${y0}$. La tangente passe par $${pt(a, y0)}$ et $${pt(B[0], B[1])}$ : son coefficient directeur est $${slopeTex(a, y0, B[0], B[1])} = ${m}$. Donc $f'(${a}) = ${m}$${m === 0 ? ' (tangente horizontale)' : ''}.`,
        { instruction: `Saisir les deux nombres sous la forme (f(${a}) ; f'(${a})), par exemple (3;-1).` });
    },
_g1A2eqt() {
      const { a, y0, m, B, fig } = this._g1A2fig([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
      const p = y0 - m * a;
      const q = this.makeExact('1A2', 2, 'Équation d\'une tangente lue sur un graphique',
        'Déterminer graphiquement l\'équation réduite d\'une tangente',
        `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$ et, en pointillés, sa tangente $T$ au point $A$ d'abscisse $${a}$.\n${fig}Déterminer l'équation réduite de la tangente $T$.\n**${this._XDROITE}**`,
        this._xeq(hraw(m), hraw(p)),
        `La tangente au point d'abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$ ; ici $a = ${a}$ : lis $f(${a})$ et $f'(${a})$ sur le graphique.`,
        `Le coefficient directeur de $T$ se lit avec deux points du quadrillage situés sur $T$ : $\\frac{\\Delta y}{\\Delta x}$.`,
        `On lit $f(${a}) = ${y0}$. La tangente passe par $${pt(a, y0)}$ et $${pt(B[0], B[1])}$, donc $f'(${a}) = ${slopeTex(a, y0, B[0], B[1]) === htex(m) ? '' : `${slopeTex(a, y0, B[0], B[1])} = `}${htex(m)}$. `
          + `Ainsi $T : y = ${tanTex(m, a, y0)}$, soit $${lineTex(m, p)}$.`,
        { instruction: false });
      q.answerType = 'equationDroite';
      return q;
    },
_g1A2ass() {
      for (;;) {
        const C = this._g1A2pick([-2, -1, 0, 1, 2]);
        const { a, y0, m, f, df } = C;
        const k = this.randChoice(C.d === 0 ? [-3, -2, 2, 3] : [-2, 2]);
        const xB = a + k;
        const yB = f(xB);
        const mB = df(xB);
        if (!Number.isInteger(mB) || Math.abs(mB) > 3 || mB === m || Math.abs(yB) > 5) continue;
        const x1 = Math.min(a, xB);
        const x2 = Math.max(a, xB);
        const win = { xmin: Math.min(-1, x1 - 2), xmax: Math.max(1, x2 + 2), ymin: Math.min(-1, y0 - 2, yB - 2), ymax: Math.max(1, y0 + 2, yB + 2) };
        if (win.xmax - win.xmin > 10 || win.ymax - win.ymin > 10) continue;
        const nodes = this._g1A2nodes(f, win);
        const nA = this._g1A2node2(a, y0, m, win, f);
        const nB = this._g1A2node2(xB, yB, mB, win, f);
        if (nodes.length < 4 || !nA || !nB) continue;
        const label = `Courbe de la fonction f passant par les points ${nodes.map(([x, y]) => pt(x, y)).join(', ')}. `
          + `Point A ${pt(a, y0)}. Tangente en A, en pointillés, passant par les points ${pt(a, y0)} et ${pt(nA[0], nA[1])}. `
          + `Point B ${pt(xB, yB)}. Tangente en B, en pointillés, passant par les points ${pt(xB, yB)} et ${pt(nB[0], nB[1])}.`;
        const fig = this._g1Curve(f, df, win.xmin, win.xmax, win, label, (X, Y) => this._g1Line(m, a, y0, win, X, Y) + this._g1Line(mB, xB, yB, win, X, Y)
          + this._g1Dot(a, y0, 'A', m, X, Y) + this._g1Dot(xB, yB, 'B', mB, X, Y));
        const S = (u, v) => `$f'(${a}) = ${u}$ et $f'(${xB}) = ${v}$`;
        const good = S(m, mB);
        const pool = [S(mB, m), S(-m, -mB), S(y0, yB), y0 === m && yB === mB ? null : `$f(${a}) = ${m}$ et $f(${xB}) = ${mB}$`, S(m + 1, mB - 1)]
          .filter((o, i, t) => o && o !== good && t.indexOf(o) === i);
        return this._xa('keep', '1A2', 3, 'Associer deux tangentes à leurs nombres dérivés',
          'Relier nombre dérivé et coefficient directeur de la tangente',
          `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$, ainsi que ses tangentes (en pointillés) aux points $A$ et $B$.\n${fig}Quelle affirmation est exacte ?`,
          good, pool.slice(0, 3),
          'Le nombre dérivé $f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ ; ce n\'est pas l\'ordonnée du point.',
          'Sur chaque tangente, choisis deux points du quadrillage et calcule $\\frac{\\Delta y}{\\Delta x}$ ; attention au signe : une tangente qui descend a un coefficient directeur négatif.',
          `$A$ a pour abscisse $${a}$ et la tangente en $A$ passe par $${pt(a, y0)}$ et $${pt(nA[0], nA[1])}$ : $f'(${a}) = ${slopeTex(a, y0, nA[0], nA[1])} = ${m}$. `
            + `$B$ a pour abscisse $${xB}$ et la tangente en $B$ passe par $${pt(xB, yB)}$ et $${pt(nB[0], nB[1])}$ : $f'(${xB}) = ${slopeTex(xB, yB, nB[0], nB[1])} = ${mB}$. L'affirmation exacte est donc : ${good}.`);
      }
    }
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A2', 1, '_g1A2lec');
reg('1A2', 2, '_g1A2eqt');
reg('1A2', 3, '_g1A2ass');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A2() {
      const a = rnd(1, 5), b = rnd(-6, 6, [0, 2 * a - a * a, -a * a]), fa = a * a + b, d = 2 * a;
      return {
        type: 'relations', sujet: 'équation d\'une tangente', intro: `Soit $f(x) = x^2 ${pm(b)}$. ${nom()} cherche l'équation de la tangente à la courbe de $f$ au point d'abscisse $${a}$.`, fausse: 3,
        v: { xs: XS, f: (x) => x * x + b, "f'": (x) => 2 * x, T: (x) => d * (x - a) + fa },
        lignes: [`$f(${a}) = ${fa}$`, `$f'(x) = 2x$, donc $f'(${a}) = ${d}$`, { t: `$y = ${fa === 1 ? '' : fa === -1 ? '-' : fa}(x - ${a}) + ${d}$`, c: `T(x) = ${fa}*(x-${a})+${d}` }],
        pourquoi: `Le coefficient directeur de la tangente est le nombre **dérivé** : c'est $f'(${a})$ qui multiplie $(x - ${a})$.`,
        correction: `$y = ${d}(x - ${a}) ${pm(fa)}$, soit $y = ${poly(d, fa - d * a)}$.`,
        demande: 'L\'équation réduite de la tangente est $y = mx + p$. Quelle est l\'expression de $mx + p$ ?', reponse: poly(d, fa - d * a), cible: 'T(x)', plus: { answerType: 'developpement', placeholder: 'Par exemple 3x - 2' },
        indice: 'Quel nombre donne la pente de la tangente ?', indice2: 'Vérifie que ta droite passe par le point de la courbe d\'abscisse $' + a + '$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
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
methode_1A2(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'Soit $f(x) = x^2$ et $a$ un réel. On veut démontrer que $f$ est dérivable en $a$ et que $f\'(a) = 2a$. Les étapes sont mélangées.',
        etapes: ['Pour $h \\neq 0$, on écrit le taux de variation de $f$ entre $a$ et $a + h$ : $\\dfrac{(a + h)^2 - a^2}{h}$.', 'On développe le numérateur de ce taux : $\\dfrac{2ah + h^2}{h}$.', 'Comme $h \\neq 0$, on simplifie cette fraction par $h$ : on obtient $2a + h$.', 'Quand $h$ tend vers $0$, l\'expression simplifiée $2a + h$ tend vers $2a$.', 'Cette limite est un nombre réel, donc $f$ est dérivable en $a$ et $f\'(a) = 2a$.'],
        retenir: 'On simplifie par $h$ avant de passer à la limite : remplacer $h$ par $0$ trop tôt donnerait $\\frac{0}{0}$.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A2"] = "52ebe8";
