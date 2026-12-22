// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xprod(k, facs) {
    const fs = [];
    for (const [a, b] of facs) {
      const g = (this.gcd(Math.abs(a), Math.abs(b)) || 1) * (a < 0 ? -1 : 1);
      k *= g;
      fs.push([a / g, b / g]);
    }
    const groups = [];
    for (const f of fs) {
      const gr = groups.find((x) => x.f[0] === f[0] && x.f[1] === f[1]);
      if (gr) gr.n++; else groups.push({ f, n: 1 });
    }
    groups.sort((u, v) => (u.f[1] === 0 ? 0 : 1) - (v.f[1] === 0 ? 0 : 1));
    const body = groups.map(({ f, n }) => {
      const base = f[1] === 0 && f[0] === 1 ? 'x' : `(${this.poly([[f[0], 'x'], [f[1], '']])})`;
      return n > 1 ? `${base}^${n}` : base;
    }).join('');
    const tex = `${k === 1 ? '' : k === -1 ? '-' : k}${body}`;
    return { tex, plain: tex.replace(/\s+/g, ''), k };
  },
_xf(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_parabPick(aList = [1, -1, 2, -2]) {
    const a = this.randChoice(aList);
    const al = this.randInt(-3, 3);
    const be = a > 0 ? this.randInt(-4, 2) : this.randInt(-2, 4);
    return { a, al, be };
  },
_parabRoots(withRoots = true) {
    if (!withRoots) {
      const a = this.randChoice([1, -1, 2, -2]);
      return { a, al: this.randInt(-3, 3), be: a > 0 ? this.randInt(1, 3) : -this.randInt(1, 3), roots: [] };
    }
    const [a, d] = this.randChoice([[1, 1], [-1, 1], [1, 2], [-1, 2], [2, 1], [-2, 1]]);
    const al = this.randInt(-2, 2);
    return { a, al, be: -a * d * d, roots: [al - d, al + d] };
  }
});
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T4_fact(a, x1, x2) {
    const f = (r) => (r === 0 ? 'x' : `(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})`);
    const lead = a === 1 ? '' : a === -1 ? '-' : String(a);
    if (x1 === x2) return `${lead}${f(x1) === 'x' ? 'x^2' : `${f(x1)}^2`}`;
    const [p, q] = x1 === 0 ? [x1, x2] : x2 === 0 ? [x2, x1] : [x1, x2];
    return `${lead}${f(p)}${f(q)}`;
  },
_1T4_iv(lo, a, b, hi) {
    const A = a === -Infinity ? '-\\infty' : a;
    const B = b === Infinity ? '+\\infty' : b;
    return `${lo && a !== -Infinity ? '[' : ']'}${A} ; ${B}${hi && b !== Infinity ? ']' : '['}`;
  },
_1T4_sub(a, b, c, k) {
    const K = k < 0 ? `(${k})` : `${k}`;
    const parts = [];
    const push = (v, body) => { if (v) parts.push({ neg: v < 0, txt: body(Math.abs(v)) }); };
    push(a, (v) => (v === 1 ? `${K}^2` : `${v} \\times ${K}^2`));
    push(b, (v) => (v === 1 ? `${K}` : `${v} \\times ${K}`));
    push(c, (v) => `${v}`);
    return parts.map((q, i) => (i === 0 ? (q.neg ? '-' : '') + q.txt : `${q.neg ? '-' : '+'} ${q.txt}`)).join(' ');
  },
_1T4_xf(n, d) { return window.MathsLyceeGenerators._xf(n, d); },
_1T4_xprod(k, facs) { return window.MathsLyceeGenerators._xprod(k, facs); },
gen_1T4(tier) {
    const g4 = this._g4X('1T4', tier, 3);
    if (g4) return g4;
    const T = '1T4';
    const N = (x) => this.dec(x, 4);
    const I = (x) => this._int(x);
    const VAL = this._VAL;
    const PX = (c) => this.polyX(c);
    const FA = (a, x1, x2) => this._1T4_fact(a, x1, x2);
    const par = (v) => (v < 0 ? `(${v})` : `${v}`);
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const x1 = this.randNonZero(-4, 4); const h = this.randInt(1, 5); const x2 = x1 + h;
        const m = this.randNonZero(-6, 6);
        const f1 = this.randNonZero(-10, 15); const f2 = f1 + m * h;
        return this._xa([String(m), VAL], T, 1, 'Taux de variation entre deux valeurs',
          'Calculer un taux de variation',
          `Une fonction $f$ vérifie $f(${x1}) = ${f1}$ et $f(${x2}) = ${f2}$. Calculer le taux de variation de $f$ entre $${x1}$ et $${x2}$.`,
          `$${m}$`,
          [`$${f2 - f1}$`, `$${-m}$`, `$${m * h === m ? m + 1 : this._r((x2 - x1) / (f2 - f1)) === m ? m + 2 : m + h}$`],
          'Le taux de variation de $f$ entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$ : c\'est la pente de la sécante passant par les points d\'abscisses $a$ et $b$.',
          `Calcule d'abord $f(${x2}) - f(${x1}) = ${f2} - ${par(f1)}$, puis divise par $${x2} - ${par(x1)}$.`,
          `$\\frac{f(${x2}) - f(${x1})}{${x2} - ${par(x1)}} = \\frac{${f2} - ${par(f1)}}{${h}} = \\frac{${f2 - f1}}{${h}} = ${m}$.`.replace(/ = \\frac\{-?\d+\}\{1\}(?= = )/, '')
        );
      }
      if (fam === 1) {
        const a = this.randNonZero(-3, 3); const b = this.randInt(-6, 6); const c = this.randInt(-9, 9);
        const x = this.randNonZero(-4, 4);
        const r = a * x * x + b * x + c;
        return this._xa([String(r), VAL], T, 1, 'Image par une fonction du second degré',
          'Calculer une image par une fonction polynôme du second degré',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${PX([a, b, c])}$. Calculer $f(${x})$.`,
          `$${r}$`,
          [`$${-a * x * x + b * x + c}$`, `$${a * 2 * x + b * x + c}$`, `$${r + 2 * b * x || r + 4}$`],
          'On remplace $x$ par la valeur donnée, en calculant le carré avant de multiplier par le coefficient, et en mettant les nombres négatifs entre parenthèses.',
          `Commence par calculer $${par(x)}^2$.`,
          `$f(${x}) = ${this._1T4_sub(a, b, c, x)} = ${[a * x * x, b * x, c].filter((v) => v !== 0).map((v, k) => (k === 0 ? `${v}` : `${v < 0 ? '-' : '+'} ${Math.abs(v)}`)).join(' ')} = ${r}$.`.replace(/= (-?\d+) = \1\$/, '= $1$')
        );
      }
      const a = this.randNonZero(-4, 4);
      const v = this.randInt(0, 1);
      const x1 = this.randInt(-5, 5); let x2 = this.randInt(-5, 5); if (x2 === x1) x2 = x1 + 3;
      const c = this.randNonZero(-9, 9);
      const ex = v === 0 ? FA(a, x1, x2) : `${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}`;
      const opts = ['La parabole est tournée vers le haut : $f$ admet un minimum.', 'La parabole est tournée vers le bas : $f$ admet un maximum.', 'La parabole est tournée vers le haut : $f$ admet un maximum.', 'La parabole est tournée vers le bas : $f$ admet un minimum.'];
      const ans = a > 0 ? opts[0] : opts[1];
      return this._xa('keep', T, 1, 'Allure d\'une parabole',
        'Déterminer l\'allure d\'une parabole selon le signe de a',
        `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${ex}$. Que peut-on dire de sa courbe représentative ?`,
        ans,
        opts.filter((x) => x !== ans),
        'La courbe d\'une fonction polynôme du second degré est une parabole, tournée vers le haut si le coefficient $a$ de $x^2$ est positif, vers le bas s\'il est négatif.',
        'Repère le coefficient de $x^2$ (en développant mentalement si besoin) et son signe.',
        `Le coefficient de $x^2$ est $a = ${a}$, ${a > 0 ? 'positif' : 'négatif'}. La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} et son sommet correspond au ${a > 0 ? 'minimum' : 'maximum'} de $f$.`
      );
    }
    if (tier === 2) {
      if (fam === 0) {
        const a = this.randNonZero(-3, 3); const b = this.randInt(-6, 6); const c = this.randInt(-9, 9);
        const x1 = this.randNonZero(-3, 2); const x2 = x1 + this.randInt(1, 4);
        const f1 = a * x1 * x1 + b * x1 + c; const f2 = a * x2 * x2 + b * x2 + c;
        if (f1 === 0) return this.gen_1T4(2);
        const m = (f2 - f1) / (x2 - x1);
        return this._xa([String(m), VAL], T, 2, 'Taux de variation d\'un trinôme',
          'Calculer un taux de variation d\'une fonction polynôme du second degré',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${PX([a, b, c])}$. Calculer le taux de variation de $f$ entre $${x1}$ et $${x2}$.`,
          `$${m}$`,
          [`$${f2 - f1}$`, `$${-m}$`, `$${m + a}$`],
          'On calcule les deux images, puis le quotient $\\frac{f(b) - f(a)}{b - a}$.',
          `Calcule $f(${x1})$ et $f(${x2})$.`,
          `$f(${x1}) = ${f1}$ et $f(${x2}) = ${f2}$, donc le taux de variation vaut $\\frac{${f2} - ${par(f1)}}{${x2} - ${par(x1)}} = \\frac{${f2 - f1}}{${x2 - x1}} = ${m}$. ${m > 0 ? 'Il est positif : entre ces deux valeurs, $f$ augmente « en moyenne ».' : m < 0 ? 'Il est négatif : entre ces deux valeurs, $f$ diminue « en moyenne ».' : 'Il est nul : $f$ prend la même valeur aux deux bornes.'}`.replace(/ = \\frac\{-?\d+\}\{1\}(?= = )/, '')
        );
      }
      if (fam === 1) {
        const x1 = this.randInt(-6, 4); const x2 = x1 + this.randInt(1, 9);
        const k = this.randInt(-8, 12);
        const al = (x1 + x2) / 2;
        return this._xa([this.decText(al), VAL], T, 2, 'Axe de symétrie d\'une parabole',
          'Déterminer l\'axe de symétrie par symétrie',
          `La courbe d'une fonction polynôme du second degré $f$ passe par les points $A(${x1} ; ${k})$ et $B(${x2} ; ${k})$. Quelle est l'abscisse $\\alpha$ du sommet de la parabole ?`,
          `$${N(al)}$`,
          [`$${N(x2 - x1)}$`, `$${N((x2 - x1) / 2)}$`, `$${k}$`],
          'Deux points d\'une parabole de même ordonnée sont symétriques par rapport à l\'axe de la parabole : l\'axe passe par le milieu de leurs abscisses.',
          `Calcule la moyenne des abscisses $${x1}$ et $${x2}$.`,
          `Comme $f(${x1}) = f(${x2}) = ${k}$, l'axe de symétrie est la droite d'équation $x = \\frac{${x1} + ${x2}}{2}$, soit $x = ${N(al)}$. Le sommet a pour abscisse $\\alpha = ${N(al)}$.`.replace('+ -', '- ')
        );
      }
      const a = this.randNonZero(-4, 4);
      const x1 = this.randNonZero(-7, 7); let x2 = this.randInt(-7, 7); if (x2 === x1 || x2 === -x1) x2 = x1 > 0 ? x1 - 9 : x1 + 9;
      const S = (u, w) => `$\\{${Math.min(u, w)} ; ${Math.max(u, w)}\\}$`;
      const ans = S(x1, x2);
      const wr = [S(-x1, -x2), S(a === x1 ? a + 10 : a, x1 === a ? x2 - 10 : x1), S(x1, -x2)];
      return this._xa('keep', T, 2, 'Racines d\'une forme factorisée',
        'Lire les racines d\'une forme factorisée',
        `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${FA(a, x1, x2)}$. Quel est l'ensemble des solutions de l'équation $f(x) = 0$ ?`,
        ans,
        [...new Set(wr)].filter((w) => w !== ans),
        'Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul ; le coefficient $a$, non nul, ne s\'annule jamais.',
        'Écris l\'équation obtenue en annulant chacun des deux facteurs qui contiennent $x$.',
        `$f(x) = 0$ équivaut à $${x1 === 0 ? 'x' : `x ${x1 > 0 ? '-' : '+'} ${Math.abs(x1)}`} = 0$ ou $x ${x2 > 0 ? '-' : '+'} ${Math.abs(x2)} = 0$, c'est-à-dire $x = ${x1}$ ou $x = ${x2}$. L'ensemble des solutions est ${ans}.`.replace('$x - 0 = 0$', '$x = 0$').replace('$x + 0 = 0$', '$x = 0$')
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        const a = this.randNonZero(-3, 3);
        const x1 = this.randInt(-8, 4); const x2 = x1 + 2 * this.randInt(1, 5);
        const al = (x1 + x2) / 2; const be = a * (al - x1) * (al - x2);
        const mx = a < 0 ? 'maximum' : 'minimum';
        return this._xa([String(be), VAL], T, 3, 'Extremum d\'une forme factorisée',
          'Déterminer l\'extremum d\'une fonction du second degré',
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${FA(a, x1, x2)}$. Quelle est la valeur du ${mx} de $f$ ?`,
          `$${be}$`,
          [`$${N(al)}$`, `$${-be}$`, `$${a * (0 - x1) * (0 - x2) === be ? be + 1 : a * x1 * x2}$`],
          'Le sommet de la parabole est sur l\'axe de symétrie, qui passe par le milieu des deux racines ; l\'extremum est l\'image de l\'abscisse du sommet.',
          `Les racines sont $${x1}$ et $${x2}$ : calcule l'abscisse $\\alpha$ du milieu, puis $f(\\alpha)$.`,
          `Les racines sont $${x1}$ et $${x2}$, donc $\\alpha = \\frac{${x1} + ${par(x2)}}{2} = ${al}$. Alors $f(${al}) = ${a === 1 ? '' : `${a} \\times `}${x1 === 0 ? par(al) : `(${al} - ${par(x1)})`} \\times ${x2 === 0 ? par(al) : `(${al} - ${par(x2)})`} = ${a === 1 ? '' : `${a} \\times `}${par(al - x1)} \\times ${par(al - x2)} = ${be}$. Comme $a = ${a} ${a < 0 ? '< 0' : '> 0'}$, c'est un ${mx}, atteint en $x = ${al}$.`
        );
      }
      if (fam === 1) {
        const a = this.randChoice([1, 1, 2, -1, -2, 3]);
        const x1 = this.randChoice([1, -1, 2, -2]);
        let x2 = this.randNonZero(-6, 6); if (x2 === x1 || x2 === -x1) x2 = -3 * x1;
        const b = -a * (x1 + x2); const c = a * x1 * x2;
        const full = this._1T4_xprod(a, [[1, -x1], [1, -x2]]);
        return this._xa([full.plain, 'Écrire la forme factorisée.', null, 'factorisation'], T, 3, 'Factoriser connaissant une racine',
          'Factoriser un polynôme du second degré connaissant une racine',
          `Soit $f(x) = ${PX([a, b, c])}$. Vérifier que $${x1}$ est une racine de $f$, puis factoriser complètement $f(x)$.`,
          `$${full.tex}$`,
          [`$${this._1T4_xprod(a, [[1, x1], [1, x2]]).tex}$`, `$${this._1T4_xprod(1, [[1, -x1], [1, -x2]]).tex === full.tex ? this._1T4_xprod(-a, [[1, -x1], [1, -x2]]).tex : this._1T4_xprod(1, [[1, -x1], [1, -x2]]).tex}$`, `$${this._1T4_xprod(a, [[1, -x1], [1, x2]]).tex}$`],
          'Si $x_1$ est une racine, alors $f(x) = a(x - x_1)(x - x_2)$ ; en développant, le terme constant vaut $a \\times x_1 \\times x_2$, ce qui donne l\'autre racine.',
          `Calcule $f(${x1})$, puis cherche $x_2$ tel que $${a === 1 ? '' : `${a} \\times `}${par(x1)} \\times x_2 = ${c}$.`,
          `$f(${x1}) = ${this._1T4_sub(a, b, c, x1)} = 0$ : $${x1}$ est bien une racine. On écrit $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${x1 < 0 ? '+' : '-'} ${Math.abs(x1)})(x - x_2)$ ; le terme constant donne $${a === 1 ? '' : `${a} \\times `}${par(x1)} \\times x_2 = ${c}$, d'où $x_2 = ${x2}$. Donc $f(x) = ${full.tex}$ (on vérifie en développant).`.replace(/ [+-] 0 \\times \S+/, '').replace(/ [+-] 0(?= =)/g, '')
        );
      }
      const a = this.randChoice([1, 2, 3, -1, -2, -3]);
      const x1 = this.randInt(-6, 3); const x2 = x1 + this.randInt(2, 7);
      const op = this.randChoice(['>', '<', '\\geqslant', '\\leqslant']);
      const strict = op === '>' || op === '<';
      const wantPos = op === '>' || op === '\\geqslant';
      const inside = (a > 0) !== wantPos;
      const iv = this._1T4_iv.bind(this);
      const ins = iv(!strict, x1, x2, !strict);
      const outs = `${iv(false, -Infinity, x1, !strict)} \\cup ${iv(!strict, x2, Infinity, false)}`;
      const ans = `$S = ${inside ? ins : outs}$`;
      const wr = [`$S = ${inside ? outs : ins}$`, `$S = ${inside ? iv(strict, x1, x2, strict) : `${iv(false, -Infinity, x1, strict)} \\cup ${iv(strict, x2, Infinity, false)}`}$`, `$S = ${iv(!strict, -x2, -x1, !strict)}$`];
      return this._xa('keep', T, 3, 'Signe d\'une forme factorisée',
        'Résoudre une inéquation à l\'aide d\'une forme factorisée',
        `Soit $f(x) = ${FA(a, x1, x2)}$. Résoudre dans $\\mathbb{R}$ l'inéquation $f(x) ${op} 0$.`,
        ans,
        wr,
        'Une fonction $a(x - x_1)(x - x_2)$ a le signe de $a$ à l\'extérieur des racines et le signe contraire entre les racines (tableau de signes).',
        `Les racines sont $${x1}$ et $${x2}$ : dresse un tableau de signes en tenant compte du signe de $a = ${a}$.`,
        `Les racines sont $${x1}$ et $${x2}$. Comme $a = ${a}$ est ${a > 0 ? 'positif' : 'négatif'}, $f(x)$ est ${a > 0 ? 'positif' : 'négatif'} à l'extérieur des racines et ${a > 0 ? 'négatif' : 'positif'} entre elles. ${strict ? 'L\'inégalité est stricte : les racines sont exclues.' : 'L\'inégalité est large : les racines sont incluses.'} Donc ${ans}.`
      );
    }
    if (fam === 0) {
      const a = this.randChoice([1, 2, 3, 5]);
      const x1 = this.randInt(1, 4); const x2 = x1 + 2 * this.randInt(3, 8);
      const al = (x1 + x2) / 2; const be = -a * (al - x1) * (al - x2);
      const b = a * (x1 + x2); const c = -a * x1 * x2;
      return this._xa([String(be), VAL], T, 4, 'Bénéfice maximal',
        'Optimiser une grandeur modélisée par une fonction du second degré',
        `Une entreprise fabrique entre $0$ et $${x2 + 4}$ centaines d'objets. Son bénéfice, en milliers d'euros, est $B(x) = ${PX([-a, b, c])}$ pour $x$ centaines d'objets. On admet que $B(x) = ${FA(-a, x1, x2)}$. Quel est le bénéfice maximal, en milliers d'euros ?`,
        `$${be}$`,
        [`$${N(al)}$`, `$${-c}$`, `$${-a * al * al + b * al}$`],
        'Le maximum d\'une fonction $a(x - x_1)(x - x_2)$ avec $a < 0$ est atteint au milieu des deux racines.',
        `Les racines sont $${x1}$ et $${x2}$ : calcule l'abscisse du sommet puis son image par $B$.`,
        `$\\alpha = \\frac{${x1} + ${x2}}{2} = ${al}$ et $B(${al}) = ${-a} \\times (${al} - ${x1})(${al} - ${x2}) = ${-a} \\times ${al - x1} \\times (${al - x2}) = ${be}$. Le bénéfice maximal est de $${be}$ milliers d'euros, pour $${al}$ centaines d'objets.`.replace(/^\$\\alpha = .*?= /, (m) => m).replace('-1 \\times', '-1 \\times')
      );
    }
    if (fam === 1) {
      const L = this.randChoice([4, 6, 8, 10, 12, 20]);
      const h = this.randChoice([3, 4, 5, 6, 9, 10, 15]);
      const half = L / 2;
      const d = half * half / this.gcd(h, half * half);
      const tex = this.frac(-h, half * half);
      return this._xa([this._1T4_xf(-h, half * half), this._VAL + ' Une fraction irréductible est acceptée.'], T, 4, 'Modéliser une arche',
        'Déterminer une fonction du second degré à partir de ses racines et d\'un point',
        `Une arche de pont a la forme d'une parabole. Dans un repère (unité : le mètre), ses pieds sont aux points d'abscisses $0$ et $${L}$, et son sommet est à $${h}$ m de hauteur. Elle est représentée par $f(x) = ax(x - ${L})$. Quelle est la valeur de $a$ ?`,
        `$${tex}$`,
        [[h, half * half], [-h, L * L], [-h, half * L], [-2 * h, half * half], [-h, 2 * half * half]].filter(([u, w]) => d === 1 || u % w !== 0).map(([u, w]) => `$${this.frac(u, w)}$`).filter((x, i, arr) => x !== `$${tex}$` && arr.indexOf(x) === i).slice(0, 3),
        'On utilise le sommet : il est sur l\'axe de symétrie, au milieu des racines, et son ordonnée est connue.',
        `Le sommet a pour abscisse $${half}$ ; écris l'équation $f(${half}) = ${h}$.`,
        `Le sommet a pour abscisse $\\frac{0 + ${L}}{2} = ${half}$ et pour ordonnée $${h}$. Donc $a \\times ${half} \\times (${half} - ${L}) = ${h}$, soit $${-half * half}a = ${h}$ et $a = ${tex}$${d === 1 ? '' : ` (${(1000 * h) % (half * half) === 0 ? 'soit' : 'environ'} $${N(Math.round(-h / (half * half) * 1000) / 1000)}$)`}. On a bien $a < 0$ : l'arche est tournée vers le bas.`
      );
    }
    const x1 = this.randChoice([1, 2]);
    const x2 = x1 + this.randInt(4, 9);
    const a = this.randChoice([1, 2]);
    const b = a * (x1 + x2); const c = -a * x1 * x2;
    const M = x2 + this.randInt(2, 5);
    const iv = this._1T4_iv.bind(this);
    const ans = `$${iv(true, x1, x2, true)}$`;
    return this._xa('keep', T, 4, 'Zone de rentabilité',
      'Déterminer le signe d\'une fonction du second degré connaissant une racine',
      `Un artisan produit chaque jour $x$ objets, avec $0 \\leqslant x \\leqslant ${M}$. Son bénéfice quotidien, en dizaines d'euros, est $B(x) = ${PX([-a, b, c])}$. On a $B(${x1}) = 0$. Sur quel intervalle le bénéfice est-il positif ou nul ?`,
      ans,
      [`$${iv(true, 0, x1, true)} \\cup ${iv(true, x2, M, true)}$`, `$${iv(true, x1, x2 + x1, true)}$`, `$${iv(false, x1, x2, false)}$`],
      'Connaissant une racine $x_1$, on écrit $B(x) = a(x - x_1)(x - x_2)$ et l\'on trouve $x_2$ grâce au terme constant ; on étudie ensuite le signe à l\'aide d\'un tableau de signes.',
      `On écrit $B(x) = ${a === 1 ? '-' : -a}(x - ${x1})(x - x_2)$ : en développant, le terme constant vaut $${-a} \\times ${x1} \\times x_2$ et doit être égal à $${c}$.`,
      `On écrit $B(x) = ${a === 1 ? '-' : -a}(x - ${x1})(x - x_2)$. En développant, le terme constant vaut $${-a} \\times ${x1} \\times x_2$ ; l'égalité $${-a} \\times ${x1} \\times x_2 = ${c}$ donne $x_2 = ${x2}$, donc $B(x) = ${FA(-a, x1, x2)}$. Comme $a = ${-a} < 0$, $B(x)$ est positif ou nul entre les racines : le bénéfice est positif ou nul pour $x \\in ${iv(true, x1, x2, true)}$.`
    );
  },
_g4ParTaux(ch, tier) {
    const L = this._g4L();
    for (;;) {
      const { a, al, be } = L._parabPick([1, -1, 2, -2]);
      const f = (x) => a * (x - al) * (x - al) + be;
      const xA = al + this.randInt(-2, 1);
      const xB = xA + this.randInt(1, 3);
      if (xB > al + 2 || Math.abs(f(xA)) > 6 || Math.abs(f(xB)) > 6) continue;
      const fA = f(xA); const fB = f(xB); const h = xB - xA;
      const m = (fB - fA) / h;
      const P = (v) => this._g4p(v);
      return this._xa([String(m), this._VAL], ch, tier, 'Taux de variation lu sur une parabole',
        'Lire des images sur une courbe et calculer un taux de variation',
        `La parabole ci-dessous représente une fonction polynôme du second degré $f$. Les points $A$ et $B$ sont sur la courbe.\n${L._figParab(a, al, be, [[xA, fA, 'A'], [xB, fB, 'B']])}Calculer le taux de variation de $f$ entre $${xA}$ et $${xB}$.`,
        `$${m}$`,
        this._g4d(`$${m}$`, [fB - fA, -m, h === 1 ? m + 2 : fB - fA, fA + fB, m + 1, m - 1].map((v) => `$${v}$`)),
        'Le taux de variation de $f$ entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$ : c\'est le coefficient directeur de la droite $(AB)$.',
        `Lis sur le quadrillage les ordonnées des points $A$ et $B$ : ce sont $f(${xA})$ et $f(${xB})$.`,
        `On lit $A(${xA} ; ${fA})$ et $B(${xB} ; ${fB})$, donc $f(${xA}) = ${fA}$ et $f(${xB}) = ${fB}$. Le taux de variation vaut $\\frac{f(${xB}) - f(${xA})}{${xB} - ${P(xA)}} = \\frac{${fB} - ${P(fA)}}{${h}} = \\frac{${fB - fA}}{${h}} = ${m}$.`.replace(/ = \\frac\{-?\d+\}\{1\}(?= = )/, '')
          + (m > 0 ? ' Il est positif : entre ces deux valeurs, $f$ augmente « en moyenne ».' : m < 0 ? ' Il est négatif : entre ces deux valeurs, $f$ diminue « en moyenne ».' : ' Il est nul : $A$ et $B$ ont la même ordonnée.')
      );
    }
  },
_g4ParIneq(ch, tier) {
    const L = this._g4L();
    const { a, al, be, roots } = L._parabRoots(true);
    const [r1, r2] = roots;
    const [op, strict, wantPos] = this.randChoice([['>', true, true], ['<', true, false], ['\\geqslant', false, true], ['\\leqslant', false, false]]);
    const iv = this._1T4_iv.bind(this);
    const inside = (a > 0) !== wantPos;
    const ins = iv(!strict, r1, r2, !strict);
    const outs = `${iv(false, -Infinity, r1, !strict)} \\cup ${iv(!strict, r2, Infinity, false)}`;
    const ans = `$S = ${inside ? ins : outs}$`;
    const where = wantPos ? 'au-dessus de' : 'en dessous de';
    return this._xa('keep', ch, tier, 'Inéquation lue sur une parabole',
      'Résoudre graphiquement une inéquation du second degré',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${L._figParab(a, al, be)}Résoudre graphiquement dans $\\mathbb{R}$ l'inéquation $f(x) ${op} 0$.`,
      ans,
      this._g4d(ans, [`$S = ${inside ? outs : ins}$`, inside ? `$S = ${iv(strict, r1, r2, strict)}$` : `$S = ${iv(false, -Infinity, r1, strict)} \\cup ${iv(strict, r2, Infinity, false)}$`, `$S = ${iv(!strict, al, Infinity, false)}$`]),
      `Résoudre $f(x) ${op} 0$ revient à chercher les abscisses des points de la parabole situés ${where} l'axe des abscisses${strict ? '' : ' ou sur cet axe'}.`,
      'Lis les abscisses des deux points où la parabole coupe l\'axe des abscisses, puis repère de quel côté de l\'axe se trouve la courbe.',
      `La parabole coupe l'axe des abscisses en $${r1}$ et $${r2}$ (les racines de $f$). Elle est tournée vers ${a > 0 ? 'le haut : elle est en dessous de l\'axe entre les racines et au-dessus à l\'extérieur' : 'le bas : elle est au-dessus de l\'axe entre les racines et en dessous à l\'extérieur'}. On cherche les points ${where} l'axe : ${inside ? 'entre les racines' : 'à l\'extérieur des racines'}${strict ? ', racines exclues (inégalité stricte)' : ', racines incluses (inégalité large)'}. Donc ${ans}.`
    );
  },
_g4ParFac(ch, tier) {
    const L = this._g4L();
    const { a, al, be, roots } = L._parabRoots(true);
    const [r1, r2] = roots;
    const y0 = a * r1 * r2;
    const useY = Math.abs(y0) <= 5 && r1 !== 0 && r2 !== 0;
    const P = useY ? [0, y0, 'B'] : [al, be, 'S'];
    const fac = L._xprod(a, [[1, -r1], [1, -r2]]);
    const k = (P[0] - r1) * (P[0] - r2);
    const q = this.makeExact(ch, tier, 'Forme factorisée lue sur une parabole',
      'Retrouver la forme factorisée d\'une fonction du second degré à partir de sa courbe',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle coupe l'axe des abscisses en deux points et passe par le point $${P[2]}$.\n${L._figParab(a, al, be, [[r1, 0, ''], [r2, 0, ''], P])}Déterminer la forme factorisée de $f(x)$.`,
      fac.plain,
      'Si $f$ s\'annule en $x_1$ et en $x_2$, alors $f(x) = a(x - x_1)(x - x_2)$, avec $a$ à déterminer.',
      `Lis les racines sur l'axe des abscisses, puis écris que le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la courbe pour trouver $a$.`,
      `Les racines sont $${r1}$ et $${r2}$, donc $f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. Le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la parabole : $a \\times ${this.paren(P[0] - r1)} \\times ${this.paren(P[0] - r2)} = ${P[1]}$, soit $${this.coefStr(k, 'a')} = ${P[1]}$ et $a = ${a}$ (${a > 0 ? 'positif : la parabole est bien tournée vers le haut' : 'négatif : la parabole est bien tournée vers le bas'}). Donc $f(x) = ${fac.tex}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
      { instruction: ch === '1TC5' ? 'Écrire f(x) sous forme factorisée, par exemple -3(x+1)(x-4).' : 'Écrire la forme factorisée, par exemple 2(x+1)(x-3).' });
    q.answerType = 'factorisation';
    return q;
  }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1T4': { 1: ['_g4ParTaux'], 2: ['_g4ParIneq'], 3: ['_g4ParFac'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T4() {
      const a = rnd(1, 4), b = a + rnd(1, 5), c = rnd(1, 9);
      return {
        type: 'relations', sujet: 'taux de variation', intro: `Soit $f(x) = x^2 + ${c}$. ${nom()} calcule le taux de variation $T$ de $f$ entre $-${a}$ et $${b}$.`, fausse: 3, v: { f: (x) => x * x + c, T: b - a },
        lignes: [`$f(-${a}) = ${a * a + c}$`, `$f(${b}) = ${b * b + c}$`, `$T = ${fr(`${b * b + c} - ${a * a + c}`, `${b} - ${a}`)}$`, `$T = ${fr(b * b - a * a, b - a)} = ${a + b}$`],
        pourquoi: `Le dénominateur est $${b} - (-${a}) = ${b} + ${a}$ : on soustrait un nombre négatif.`,
        correction: `$T = ${fr(b * b - a * a, a + b)} = ${b - a}$.`,
        demande: 'Combien vaut $T$ ?', reponse: b - a, cible: 'T',
        indice: 'Quelle distance sépare les deux abscisses sur la droite graduée ?', indice2: 'Garde les parenthèses autour de $-' + a + '$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T4"] = "02a3f9";
