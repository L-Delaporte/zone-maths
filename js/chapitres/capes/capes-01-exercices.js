// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_separable(t) {
    const C = 'capes-01';
    if (t < 2 || this.randInt(0, 2)) return null;
    if (t === 2 || (t === 3 && this.randInt(0, 1))) {
      if (t === 3) {
        const k = this.randInt(1, 4);
        const n = this.randInt(1, 6);
        const m = k * n * n;
        return this.makeExact(C, 3, 'Variables séparables : intervalle maximal',
          'Déterminer l\'intervalle maximal d\'une solution d\'une équation à variables séparables',
          `Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Elle est définie sur un intervalle $]-T ; T[$ avec $T > 0$. Que vaut $T$ ?`,
          String(n),
          'Comme $y(0) \\neq 0$, la solution ne s\'annule pas : divise par $y^2$ puis intègre entre $0$ et $t$.',
          `Tu dois obtenir $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$.`,
          `La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${2 * k}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k}t^2$, soit $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$. Cette quantité s'annule pour $t = \\pm ${n}$ : l'intervalle contenant $0$ est $]-${n} ; ${n}[$, et $y$ tend vers $+\\infty$ aux bornes, ce qui en assure la maximalité. Donc $T = ${n}$.`);
      }
      for (;;) {
        const k = this.randNonZero(-3, 3);
        const m = this.randNonZero(-30, 30);
        const t1 = this.randInt(1, 4);
        const D = m - k * t1 * t1;
        if (D === 0 || D * m < 0) continue;
        const coeff = 2 * k;
        const fin = `${m} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
        return this.makeExact(C, 2, 'Équation à variables séparables : valeur exacte',
          'Résoudre $y\' = f(t)g(y)$ par séparation des variables',
          `Soit $y$ la solution maximale de $y' = ${coeff}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Calculer $y(${t1})$.`,
          this._cp_q(1, D),
          'La fonction nulle est solution, donc $y$ ne s\'annule pas (unicité). Divise par $y^2$ puis intègre entre $0$ et $t$.',
          `Tu dois obtenir une expression de $\\frac{1}{y(t)}$ valant $${m}$ en $t = 0$.`,
          `La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${coeff}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $\\frac{1}{y(t)} = ${fin}$. Cette quantité garde le signe de $${m}$ sur $[0 ; ${t1}]$, donc $${t1}$ appartient bien à l'intervalle maximal, et $y(${t1}) = ${this.frac(1, D)}$.`);
      }
    }
    if (t === 3) {
      for (;;) {
        const k = this.randNonZero(-3, 5);
        const m = this.randInt(2, 30);
        const t1 = this.randInt(1, 4);
        const v = k * t1 * t1 + m;
        if (v <= 0) continue;
        const fin = `${m} ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
        return this.makeExact(C, 3, 'Variables séparables : équation avec exponentielle',
          'Séparer les variables dans $y\' = f(t)e^{-y}$',
          `Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,e^{-y}$ telle que $y(0) = \\ln ${m}$. Calculer $e^{y(${t1})}$.`,
          String(v),
          'Multiplie les deux membres par $e^{y}$ : le membre de gauche est la dérivée d\'une fonction simple.',
          `Tu dois obtenir $\\left(e^{y}\\right)' = ${2 * k}t$.`,
          `On a $y'e^{y} = ${2 * k}t$, c'est-à-dire $\\left(e^{y}\\right)' = ${2 * k}t$. En intégrant entre $0$ et $t$ : $e^{y(t)} - ${m} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $e^{y(t)} = ${fin}$, strictement positif sur $[0 ; ${t1}]$. Donc $e^{y(${t1})} = ${v}$.`);
      }
    }
    const q = this.randInt(2, 9);
    const s = this.randInt(1, 12);
    const K = (1 + q) * s;
    const r = this.randChoice([1, 2, 3, 4, 5]);
    return this.makeExact(C, 4, 'Équation logistique : temps de demi-saturation',
      'Résoudre une équation logistique et exploiter son expression',
      `Une population vérifie $y' = ${r === 1 ? '' : r}y\\left(1 - \\frac{y}{${K}}\\right)$ avec $y(0) = ${s}$. On note $t_*$ l'instant où $y(t_*) = ${this.frac(K, 2)}$. On peut écrire $t_* = ${r === 1 ? '\\ln q' : `\\frac{\\ln q}{${r}}`}$ avec $q$ entier. Que vaut $q$ ?`,
      String(q),
      'Sépare les variables en décomposant $\\frac{1}{y(K - y)}$ en éléments simples, ou utilise directement la forme $y = \\frac{K}{1 + Ae^{-rt}}$.',
      `Ici $K = ${K}$, et la constante $A$ se lit sur la condition initiale : $A = \\frac{K}{y(0)} - 1$.`,
      `Les solutions constantes étant $0$ et $${K}$, on a $0 < y < ${K}$ et l'on obtient, après séparation et décomposition en éléments simples, $y(t) = \\frac{${K}}{1 + Ae^{-${r === 1 ? '' : r}t}}$ avec $A = \\frac{K}{y(0)} - 1$, où $K = ${K}$ et $y(0) = ${s}$, soit $A = ${1 + q} - 1 = ${q}$. La condition $y(t_*) = ${this.frac(K, 2)}$ s'écrit $Ae^{-${r === 1 ? '' : r}t_*} = 1$, d'où $t_* = ${r === 1 ? `\\ln ${q}` : `\\frac{\\ln ${q}}{${r}}`}$ et $q = ${q}$.`);
  },
gen_capes_01(t) {
    if (this._cp_static()) return null;
    const C = 'capes-01';
    const separable = this._cp_separable(t);
    if (separable) return separable;
    if (t === 1) {
      if (this.randInt(0, 1)) {
        const a = this.randNonZero(-6, 6);
        const b = this.randNonZero(-12, 12);
        const eq = `y' ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}y = ${b}`;
        return this.makeExact(C, 1, 'Solution constante de $y\' + ay = b$',
          'Résoudre une équation linéaire du premier ordre à coefficients constants',
          `On considère l'équation différentielle $${eq}$ sur $\\mathbb{R}$. Elle admet une unique solution constante $y_0$. Que vaut $y_0$ ?`,
          this._cp_q(b, a),
          'Une fonction constante a une dérivée nulle.',
          `Remplace $y$ par une constante $c$ : il reste $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$.`,
          `Si $y = c$ est constante, $y' = 0$ et l'équation devient $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$, d'où $y_0 = ${this.frac(b, a)}$. Les solutions sont alors $y(t) = ${this.frac(b, a)} + K e^{${this.poly([[-a, 't']])}}$, $K \\in \\mathbb{R}$ : solution particulière + solutions de l'équation homogène.`);
      }
      let r1 = this.randInt(-6, 5);
      let r2 = this.randInt(-6, 6);
      if (r2 === r1) r2 = r1 + this.randInt(1, 3);
      const [lo, hi] = [Math.min(r1, r2), Math.max(r1, r2)];
      const p = -(r1 + r2);
      const q = r1 * r2;
      return this.makeExact(C, 1, 'Équation caractéristique d\'une EDO d\'ordre 2',
        'Associer à $y\'\' + py\' + qy = 0$ son équation caractéristique',
        `On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions sont les $y(t) = Ae^{r_1 t} + Be^{r_2 t}$, où $r_1 < r_2$ sont les racines de l'équation caractéristique. Donner $(r_1 ; r_2)$.`,
        `(${lo};${hi})`,
        'L\'équation caractéristique de $y\'\' + py\' + qy = 0$ est $r^2 + pr + q = 0$.',
        `Cherche deux nombres de somme $${-p}$ et de produit $${q}$.`,
        `L'équation caractéristique est $${this.polyX([1, p, q], 'r')} = 0$. Ses racines ont pour somme $${-p}$ et pour produit $${q}$ : ce sont $r_1 = ${lo}$ et $r_2 = ${hi}$ (discriminant $${p * p - 4 * q} > 0$). D'où $y(t) = Ae^{${this.poly([[lo, 't']])}} + Be^{${this.poly([[hi, 't']])}}$.`,
        { instruction: 'Saisir le couple (r1 ; r2) avec r1 < r2, par exemple (-3;2).' });
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const al = this.randNonZero(-4, 4);
        const be = this.randInt(1, 5);
        const p = -2 * al;
        const q = al * al + be * be;
        return this.makeExact(C, 2, 'Racines caractéristiques complexes',
          'Résoudre une équation homogène d\'ordre 2 à discriminant négatif',
          `On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions réelles s'écrivent $y(t) = e^{\\alpha t}(A\\cos(\\beta t) + B\\sin(\\beta t))$ avec $\\beta > 0$. Donner $(\\alpha ; \\beta)$.`,
          `(${al};${be})`,
          'Les racines de l\'équation caractéristique sont $\\alpha \\pm i\\beta$.',
          `Le discriminant de $r^2 ${p >= 0 ? '+' : '-'} ${Math.abs(p)}r + ${q}$ vaut $${p * p - 4 * q}$.`,
          `L'équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$ a pour discriminant $\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, d'où $r = ${al} \\pm ${be === 1 ? '' : be}i$. Ainsi $\\alpha = ${al}$ et $\\beta = ${be}$ : $y(t) = e^{${this.poly([[al, 't']])}}(A\\cos(${this.poly([[be, 't']])}) + B\\sin(${this.poly([[be, 't']])}))$.`,
          { instruction: 'Saisir le couple (alpha ; beta), par exemple (-1;3).' });
      }
      let r1 = this.randNonZero(-5, 5);
      let r2 = this.randNonZero(-5, 5);
      if (r1 === r2) r2 = -r1;
      const p = -(r1 + r2);
      const q = r1 * r2;
      const c = q * this.randNonZero(-4, 4) * this.randChoice([1, 1, 2]);
      return this.makeExact(C, 2, 'Solution particulière constante (ordre 2)',
        'Trouver une solution particulière pour un second membre constant',
        `Déterminer la solution particulière constante $y_p$ de l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = ${c}$.`,
        this._cp_q(c, q),
        'Pour une fonction constante, $y\' = y\'\' = 0$.',
        `Il reste $${this.coefStr(q, 'y_p')} = ${c}$.`,
        `Si $y_p$ est constante, l'équation se réduit à $${this.coefStr(q, 'y_p')} = ${c}$ (possible car $${q} \\neq 0$, c'est-à-dire $0$ n'est pas racine caractéristique), donc $y_p = ${this.frac(c, q)}$.`);
    }
    if (t === 3) {
      const r1 = this.randNonZero(-4, 3);
      let r2 = this.randNonZero(-4, 4);
      if (r1 === r2) r2 = r1 === 4 ? -1 : r1 + 1 || 2;
      const A = this.randInt(-4, 4);
      const B = this.randInt(-6, 6);
      const p = -(r1 + r2);
      const q = r1 * r2;
      const c1n = B - r2 * A; const den = r1 - r2;
      const c2n = r1 * A - B;
      const lhs = `y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')}`.replace(/\s+$/, '');
      return this.makeExact(C, 3, 'Problème de Cauchy d\'ordre 2',
        'Déterminer les constantes à l\'aide des conditions initiales',
        `Soit $y$ la solution de $${q === 0 && p === 0 ? "y''" : lhs} = 0$ telle que $y(0) = ${A}$ et $y'(0) = ${B}$. On écrit $y(t) = C_1 e^{${this.poly([[r1, 't']])}} + C_2 e^{${this.poly([[r2, 't']])}}$. Donner $(C_1 ; C_2)$.`,
        `(${this._cp_q(c1n, den)};${this._cp_q(c2n, den)})`,
        'Écris $y(0)$ et $y\'(0)$ en fonction de $C_1$ et $C_2$.',
        `Résous le système $C_1 + C_2 = ${A}$ et $${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$.`,
        `$y(0) = C_1 + C_2 = ${A}$ et $y'(0) = ${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$. ${r2 === 1 ? 'En retranchant la première équation à la seconde' : r2 === -1 ? 'En ajoutant la première équation à la seconde' : `En retranchant à la seconde équation la première multipliée par $${r2}$`} : $${this.poly([[den, 'C_1']])} = ${c1n}$${den === 1 ? '' : `, d'où $C_1 = ${this.frac(c1n, den)}$`}, puis $C_2 = ${A === 0 ? '-C_1' : `${A} - C_1`} = ${this.frac(c2n, den)}$.`,
        { instruction: 'Saisir le couple (C1 ; C2), par exemple (2;-1/3).' });
    }
    const w = this.randInt(1, 5);
    const c = this.randNonZero(-12, 12);
    if (this.randInt(0, 1)) {
      return this.makeExact(C, 4, 'Résonance d\'un oscillateur non amorti',
        'Chercher une solution particulière lorsque le second membre est solution de l\'équation homogène',
        `On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[w, 't']])})$. Une solution particulière s'écrit $y_p(t) = k\\,t\\sin(${this.poly([[w, 't']])})$. Que vaut $k$ ?`,
        this._cp_q(c, 2 * w),
        `$\\cos(${this.poly([[w, 't']])})$ est solution de l'équation homogène : il y a résonance, d'où le facteur $t$.`,
        `Dérive deux fois $t\\sin(${this.poly([[w, 't']])})$ : $(t\\sin(\\omega t))'' = 2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)$.`,
        `Avec $\\omega = ${w}$ : $y_p'' + ${this.poly([[w * w, 'y_p']])} = k\\left(2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)\\right) + \\omega^2 k\\,t\\sin(\\omega t) = ${2 * w}k\\cos(${this.poly([[w, 't']])})$. On identifie $${2 * w}k = ${c}$, donc $k = ${this.frac(c, 2 * w)}$. L'amplitude croît linéairement : c'est la résonance.`);
    }
    let W = this.randInt(1, 6);
    if (W === w) W = w + 1;
    return this.makeExact(C, 4, 'Oscillateur forcé hors résonance',
      'Chercher une solution particulière de la forme du second membre',
      `On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[W, 't']])})$. Une solution particulière s'écrit $y_p(t) = A\\cos(${this.poly([[W, 't']])})$. Que vaut $A$ ?`,
      this._cp_q(c, w * w - W * W),
      `La pulsation forcée $${W}$ diffère de la pulsation propre $${w}$ : pas de résonance.`,
      `$(\\cos(\\Omega t))'' = -\\Omega^2\\cos(\\Omega t)$.`,
      `$y_p'' + ${this.poly([[w * w, 'y_p']])} = (${w * w} - ${W * W})A\\cos(${this.poly([[W, 't']])}) = ${w * w - W * W}A\\cos(${this.poly([[W, 't']])})$. On identifie $${w * w - W * W}A = ${c}$, donc $A = ${this.frac(c, w * w - W * W)}$.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-01"] = "263852";
