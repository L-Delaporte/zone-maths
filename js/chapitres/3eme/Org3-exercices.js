// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg3(tier = 1, mastery = 0) {
    return this._h3a_run('Org3', tier, mastery, {
      1: ['L', 'readb1', 'lin1', 'point1', 'nature1'],
      2: ['L', 'reada2', 'pct2', 'tab2', 'taux2', 'ratio2', 'const2'],
      3: ['L', 'expr3', 'graphexpr3', 'ctx3', 'assoc3'],
      4: ['L', 'inter4', 'tarif4', 'para4', 'ginter4']
    });
  },
_h3a_d(u, v) {
    return v === 0 ? this.formatDecimal(u) : `${this.formatDecimal(u)} - ${this._h3a_p(v)}`;
  },
_h3a_m(k, xs, lead = true) {
    if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
    if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
    return `${this.formatDecimal(k)} \\times ${xs}`;
  },
_h3a_sd(u, v, r) {
    const s = v === 0 ? this.formatDecimal(u) : u === 0 ? (v < 0 ? `-${this._h3a_p(v)}` : this.formatDecimal(-v)) : `${this.formatDecimal(u)} - ${this._h3a_p(v)}`;
    const rs = this.formatDecimal(r);
    return s === rs ? rs : `${s} = ${rs}`;
  },
_h3a_graphSvg({ xmin = -5, xmax = 5, ymin = -4, ymax = 6, curves = [], lines = [], pts = [], step = 1, labels = [] }) {
    const u = 26, pad = 24;
    const W = (xmax - xmin) * u + 2 * pad, H = (ymax - ymin) * u + 2 * pad;
    const X = x => +(pad + (x - xmin) * u).toFixed(1), Y = y => +(pad + (ymax - y) * u).toFixed(1);
    let g = '';
    for (let x = xmin; x <= xmax; x++) g += `<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
    for (let y = ymin; y <= ymax; y++) g += `<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
    const ax = 'var(--text-main, #334155)';
    if (ymin <= 0 && ymax >= 0) g += `<line x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(0)}" stroke="${ax}" stroke-width="1.4"/>`;
    if (xmin <= 0 && xmax >= 0) g += `<line x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax)}" stroke="${ax}" stroke-width="1.4"/>`;
    const tx = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${s}</text>`;
    const y0 = Math.min(Math.max(0, ymin), ymax), x0 = Math.min(Math.max(0, xmin), xmax);
    for (let x = xmin; x <= xmax; x += step) if (x !== 0) g += tx(X(x), Y(y0) + 12, x);
    for (let y = ymin; y <= ymax; y += step) if (y !== 0) g += tx(X(x0) - 4, Y(y) + 3.5, y, 'end');
    g += tx(X(x0) - 4, Y(y0) + 12, '0', 'end');
    const col = ['var(--primary, #2563eb)', '#dc2626', '#059669'];
    curves.forEach((c, i) => {
      g += `<polyline points="${c.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${col[i % 3]}" stroke-width="2.2" stroke-linejoin="round"/>`;
    });
    lines.forEach(([a, b], i) => {
      let x1 = xmin, x2 = xmax;
      if (a !== 0) {
        const xa = (ymin - b) / a, xb = (ymax - b) / a;
        x1 = Math.max(xmin, Math.min(xa, xb)); x2 = Math.min(xmax, Math.max(xa, xb));
      }
      g += `<line x1="${X(x1)}" y1="${Y(a * x1 + b)}" x2="${X(x2)}" y2="${Y(a * x2 + b)}" stroke="${col[(i + curves.length) % 3]}" stroke-width="2.2"/>`;
    });
    labels.forEach(([x, y, n, i]) => {
      g += `<text x="${X(x)}" y="${Y(y)}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${col[(i + curves.length) % 3]}">${n}</text>`;
    });
    pts.forEach(([x, y, n]) => {
      g += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.2" fill="${ax}"/>`;
      if (n) g += `<text x="${X(x) + 6}" y="${Y(y) - 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${ax}">${n}</text>`;
    });
    return this._h3a_svgWrap(W, H, g, 360);
  },
_h3a_Org3_line() {
    const a = this.randChoice([1, 2, 3, -1, -2, -3, 0.5, -0.5]);
    const b = this.randInt(-3, 3);
    return { a, b };
  },
_h3a_Org3_readb1(t) {
    const { a, b } = this._h3a_Org3_line();
    return {
      title: 'Lire l\'ordonnée à l\'origine sur un graphique',
      statement: `La droite ci-dessous représente une fonction affine $f$ définie par $f(x) = ax + b$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]] })}**Lire graphiquement la valeur de $b$ (ordonnée à l'origine).**`,
      answer: `${b}`,
      hint1: 'Repère le point où la droite coupe l\'axe des ordonnées (l\'axe vertical) et lis son ordonnée.',
      hint2: "Rappel : pour $f(x) = ax + b$, on a $f(0) = b$ : la droite passe par le point $(0 ; b)$ de l'axe des ordonnées.",
      solution: `La droite coupe l'axe des ordonnées au point $(0 ; ${b})$, donc $f(0) = ${b}$.\n**Conclusion** : $b = ${b}$.`,
      _v: { k: '3Org3.read', a, b, ask: 'b' }
    };
  },
_h3a_Org3_lin1(t) {
    const a = this.randChoice([2, 3, 4, 5, -2, -3, -4, 1.5, 2.5, -1.5, 0.5]);
    const p = this.randChoice([2, 4, 6, 8, 10]);
    const q = this.roundNum(a * p);
    return {
      title: 'Coefficient d\'une fonction linéaire',
      statement: `$f$ est une fonction linéaire telle que $f(${p}) = ${this.formatDecimal(q)}$.\n**Quel est le coefficient $a$ de la fonction linéaire $f$, définie par $f(x) = ax$ ?**`,
      answer: `${a}`,
      hint1: `Écris l'égalité $f(${p}) = a \\times ${p}$, puis isole $a$.`,
      hint2: "Rappel : une fonction linéaire s'écrit $f(x) = ax$ ; si $x \\neq 0$, $a = \\dfrac{f(x)}{x}$.",
      solution: `$$a \\times ${p} = ${this.formatDecimal(q)} \\iff a = \\dfrac{${this.formatDecimal(q)}}{${p}} = ${this.formatDecimal(a)}$$\n**Conclusion** : $f(x) = ${this.formatCoef(a)}x$, donc $a = ${this.formatDecimal(a)}$.`,
      _v: { k: '3Org3.lin', p, q }
    };
  },
_h3a_Org3_point1(t) {
    const a = this.randInt(-5, 5, [0]), b = this.randInt(-9, 9);
    const x = this.randInt(-6, 6, [0]);
    const y = Math.random() < 0.5 ? a * x + b : a * x + b + this.randChoice([1, -1, 2]);
    const v = a * x + b;
    return {
      title: 'Un point appartient-il à une droite ?',
      statement: `Soit $f(x) = ${this.formatPoly([a, b])}$. Le point $A(${x} ; ${y})$ appartient-il à la droite représentative de $f$ ? Répondre par oui ou non.`,
      answer: v === y ? 'oui' : 'non',
      placeholder: 'oui ou non',
      hint1: `Calcule l'image de l'abscisse de $A$ par $f$ et compare-la à l'ordonnée de $A$.`,
      hint2: "Rappel : le point $M(x ; y)$ appartient à la droite représentative de $f$ si et seulement si $y = f(x)$.",
      solution: `$f(${x}) = ${this._h3a_m(a, this._h3a_p(x))}${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`} = ${v}$.\n${v === y ? `On trouve l'ordonnée de $A$.` : `$${v} \\neq ${y}$.`}\n**Conclusion** : ${v === y ? '**oui**, $A$ appartient à la droite' : '**non**, $A$ n\'appartient pas à la droite'}.`,
      _v: { k: '3Org3.point', a, b, x, y }
    };
  },
_h3a_Org3_reada2(t) {
    let a, b, x1, x2;
    do { ({ a, b } = this._h3a_Org3_line()); x1 = this.randInt(-3, 1); x2 = x1 + (Math.abs(a) >= 2 ? 1 : 2); }
    while (!Number.isInteger(a) || Math.abs(a * x1 + b) > 5 || Math.abs(a * x2 + b) > 5);
    return {
      title: 'Lire le coefficient directeur sur un graphique',
      statement: `La droite ci-dessous représente une fonction affine $f$ définie par $f(x) = ax + b$. Les points marqués sont des points de la droite.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]], pts: [[x1, a * x1 + b, ''], [x2, a * x2 + b, '']] })}**Lire graphiquement le coefficient directeur $a$.**`,
      answer: `${a}`,
      hint1: 'Pars d\'un point marqué de la droite, avance d\'une unité vers la droite et regarde de combien il faut monter (ou descendre) pour retrouver la droite.',
      hint2: `Entre les deux points marqués, $x$ passe de $${x1}$ à $${x2}$ et $y$ passe de $${a * x1 + b}$ à $${a * x2 + b}$. Divise la variation de $y$ par la variation de $x$.`,
      solution: (() => {
        const diff = (u, v) => (v === 0 ? `${u}` : `${u} - ${this._h3a_p(v)}`);
        const pose = `\\dfrac{${diff(a * x2 + b, a * x1 + b)}}{${diff(x2, x1)}}`, simp = `\\dfrac{${a * (x2 - x1)}}{${x2 - x1}}`;
        return `Entre les points d'abscisses $${x1}$ et $${x2}$, les ordonnées passent de $${a * x1 + b}$ à $${a * x2 + b}$ : $$a = ${pose === simp ? '' : `${pose} = `}${simp} = ${a}$$\n**Conclusion** : $a = ${a}$.`;
      })(),
      _v: { k: '3Org3.read', a, b, ask: 'a' }
    };
  },
_h3a_Org3_pct2(t) {
    const up = Math.random() < 0.5;
    const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 2, 8, 12]);
    const k = this.roundNum(up ? 1 + p / 100 : 1 - p / 100);
    return {
      title: 'Pourcentage et coefficient multiplicateur',
      statement: `On ${up ? 'augmente' : 'diminue'} tous les prix d'un magasin de $${p}$ %. On note $f(x)$ le nouveau prix d'un article qui coûtait $x$ euros.\n**$f$ est une fonction linéaire, définie par $f(x) = kx$ : donner le coefficient multiplicateur $k$** (nombre décimal).`,
      answer: `${k}`,
      hint1: `${up ? 'Augmenter' : 'Diminuer'} de $${p}$ %, c'est ${up ? 'ajouter' : 'retirer'} $${p}$ % du prix : écris $x ${up ? '+' : '-'} \\dfrac{${p}}{100}x$ puis factorise par $x$.`,
      hint2: `$x ${up ? '+' : '-'} \\dfrac{${p}}{100}x = \\left(1 ${up ? '+' : '-'} \\dfrac{${p}}{100}\\right)x$ : écris le contenu de la parenthèse sous forme décimale.`,
      solution: `$$f(x) = x ${up ? '+' : '-'} \\dfrac{${p}}{100}x = \\left(1 ${up ? '+' : '-'} ${this.formatDecimal(p / 100)}\\right)x = ${this.formatDecimal(k)}x$$\n**Conclusion** : le coefficient multiplicateur est $k = ${this.formatDecimal(k)}$.`,
      _v: { k: '3Org3.pct', p, up }
    };
  },
_h3a_Org3_taux2(t) {
    const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
    const up = Math.random() < 0.5;
    const Vi = this.randChoice([20, 40, 60, 80, 100, 120, 160, 200, 240, 300, 400]);
    const delta = Vi * p / 100;
    const Vf = up ? Vi + delta : Vi - delta;
    const coef = this.roundNum(Vf / Vi);
    const fk = this.formatDecimal(coef);
    const [label, unit] = this.randChoice([['Le prix d\'un vélo', ' €'], ['Le loyer d\'un garage', ' €'], ['La facture d\'électricité d\'une famille', ' €'], ['Le nombre d\'adhérents d\'un club', ''], ['Le nombre de spectateurs d\'un petit théâtre', '']]);
    const ask = this.randChoice(['coef', 'taux']);
    const signed = `${up ? '+' : '-'}${p}`;
    const d = up ? delta : -delta;
    const dec = this.formatDecimal(this.roundNum(up ? p / 100 : -p / 100));
    return {
      title: ask === 'coef' ? 'Évolution : coefficient multiplicateur' : 'Évolution : taux d\'évolution',
      statement: `${label} passe de $${Vi}$${unit} à $${Vf}$${unit}.\n**${ask === 'coef' ? 'Quel est le coefficient multiplicateur de cette évolution ?** (nombre décimal)' : 'Quel est le taux d\'évolution, en pourcentage ?** (nombre relatif, sans le symbole % : positif pour une hausse, négatif pour une baisse)'}`,
      answer: ask === 'coef' ? `${coef}` : `${up ? p : -p}`,
      placeholder: ask === 'coef' ? 'Ex : 1,25' : 'Ex : -20',
      hint1: ask === 'coef' ? 'Le coefficient multiplicateur est le nombre par lequel on multiplie la valeur initiale pour obtenir la valeur finale.' : 'Calcule la variation (valeur finale moins valeur initiale), divise-la par la valeur initiale, puis exprime le résultat en pourcentage.',
      hint2: ask === 'coef' ? `Écris le quotient de la valeur finale par la valeur initiale : le résultat doit être ${up ? 'supérieur' : 'inférieur'} à 1, car c'est une ${up ? 'hausse' : 'baisse'}.` : `La valeur initiale est $${Vi}$ : c'est elle qui se place au dénominateur. Attention au signe, car c'est une ${up ? 'hausse' : 'baisse'}.`,
      solution: ask === 'coef'
        ? `$$k = \\dfrac{V_f}{V_i} = \\dfrac{${Vf}}{${Vi}} = ${fk}$$\n**Conclusion** : le coefficient multiplicateur est $k = ${fk}$, ce qui correspond à un taux d'évolution de $${signed}\\,\\%$.`
        : `La variation est $${Vf} - ${Vi} = ${d}$.\n$$\\text{taux} = \\dfrac{${d}}{${Vi}} = ${dec} = ${signed}\\,\\%$$\n**Conclusion** : le taux d'évolution est $${signed}\\,\\%$ (coefficient multiplicateur : $${fk}$).`,
      _v: { k: '3Org3.taux', Vi, Vf, ask }
    };
  },
_h3a_Org3_ratio2(t) {
    const c = this.randChoice([
      { p: "d'une boisson", u: 'mL', A: 'de sirop', B: "d'eau", mA: 'du sirop', mB: "de l'eau", R: [[1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [2, 7], [2, 9], [3, 8]] },
      { p: "d'une teinte de peinture verte", u: 'mL', A: 'de peinture bleue', B: 'de peinture jaune', mA: 'de la peinture bleue', mB: 'de la peinture jaune', R: [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2]] },
      { p: 'de mortier', u: 'kg', A: 'de ciment', B: 'de sable', mA: 'du ciment', mB: 'du sable', R: [[1, 2], [1, 3], [1, 4], [2, 5], [2, 7], [3, 7]] },
      { p: "d'une vinaigrette", u: 'mL', A: 'de vinaigre', B: "d'huile", mA: 'du vinaigre', mB: "de l'huile", R: [[1, 2], [1, 3], [1, 4], [2, 5], [1, 5], [3, 7]] }
    ]);
    const [a, b] = this.randChoice(c.R), u = this.randInt(2, 15) * 5, tot = (a + b) * u;
    const who = this.randChoice([0, 1]);
    const label = who ? c.B : c.A, r = (who ? b : a) * u;
    return {
      title: 'Partage selon un ratio',
      statement: `Pour préparer $${this.formatThousands(tot)}$ ${c.u} ${c.p}, on mélange ${c.mA} et ${c.mB} dans le ratio $${a} : ${b}$ ($${a}$ part${a > 1 ? 's' : ''} ${c.A} pour $${b}$ part${b > 1 ? 's' : ''} ${c.B}).\n**Quelle quantité ${label} faut-il, en ${c.u} ?**`,
      answer: String(r),
      hint1: 'Commence par compter le nombre total de parts, puis calcule la valeur d\'une part.',
      hint2: `Il y a $${a} + ${b}$ parts au total : divise la quantité totale par ce nombre pour obtenir une part.`,
      solution: `**Étape 1 (nombre de parts).** $${a} + ${b} = ${a + b}$ parts.\n**Étape 2 (valeur d'une part).** $${this.formatThousands(tot)} \\div ${a + b} = ${u}$ ${c.u}.\n**Étape 3.** ${(who ? b : a) === 1 ? `Il en faut une seule part, soit $${this.formatThousands(r)}$ ${c.u}.` : `$${who ? b : a} \\times ${u} = ${this.formatThousands(r)}$ ${c.u}.`}\n**Conclusion :** il faut $${this.formatThousands(r)}$ ${c.u} ${label}.`,
      _v: { k: '4P1.ratio', parts: [a, b], tot, i: who }
    };
  },
_h3a_Org3_tab2(t) {
    const a = this.randInt(-6, 6, [0]), b = this.randInt(-10, 10, [0]);
    const x0 = this.randInt(1, 3);
    const xs = [x0, x0 + 1, x0 + 2, x0 + 3];
    const ys = xs.map(x => a * x + b);
    return {
      title: 'Fonction affine et tableau de valeurs',
      statement: `Voici un tableau de valeurs d'une fonction affine $f$ :\n$$\\begin{array}{|c|c|c|c|c|}\\hline x & ${xs.join(' & ')} \\\\ \\hline f(x) & ${ys.join(' & ')} \\\\ \\hline \\end{array}$$\n**Quelle est la valeur de $f(0)$ ?**`,
      answer: `${b}`,
      hint1: 'Observe de combien varie $f(x)$ quand $x$ augmente de 1 : c\'est le coefficient $a$. Remonte ensuite jusqu\'à $x = 0$.',
      hint2: `Entre $x = ${xs[0]}$ et $x = ${xs[1]}$, $f(x)$ passe de $${ys[0]}$ à $${ys[1]}$. Applique cette même variation à l'envers pour redescendre jusqu'à $x = 0$.`,
      solution: `Quand $x$ augmente de 1, $f(x)$ ${ys[0] === 0 ? `passe de $0$ à $${ys[1]}$, donc varie de $${a}$` : `varie de $${ys[1]} - ${this._h3a_p(ys[0])} = ${a}$`} : $a = ${a}$.\nDonc $f(0) = f(${x0}) - ${this._h3a_m(x0, this._h3a_p(a), false)} = ${this._h3a_sd(ys[0], a * x0, b)}$.\n**Conclusion** : $f(0) = ${b}$ (ordonnée à l'origine).`,
      _v: { k: '3Org3.tab', xs, ys }
    };
  },
_h3a_Org3_expr3(t) {
    const a = this.randInt(-6, 6, [0]), b = this.randInt(-12, 12);
    const x1 = this.randInt(-5, 5, [0]), x2 = this.randInt(-5, 5, [0, x1]);
    const y1 = a * x1 + b, y2 = a * x2 + b;
    const ask = this.randChoice(['a', 'b', 'b']);
    return {
      title: 'Déterminer l\'expression d\'une fonction affine',
      statement: `$f$ est une fonction affine telle que $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. On écrit $f(x) = ax + b$.\n**Donner la valeur de $${ask}$.**`,
      answer: `${ask === 'a' ? a : b}`,
      hint1: ask === 'a' ? 'Calcule le quotient de la variation des images par la variation des nombres de départ.' : 'Calcule d\'abord le coefficient $a$ avec les deux images, puis utilise l\'une des deux égalités pour trouver $b$.',
      hint2: "Rappel : $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ ; puis $b = f(x_1) - a x_1$.",
      solution: `**Étape 1** : $$a = \\dfrac{${this._h3a_d(y2, y1)}}{${x2} - ${this._h3a_p(x1)}} = \\dfrac{${y2 - y1}}{${x2 - x1}} = ${a}$$\n**Étape 2** : $f(${x1}) = ${this._h3a_m(a, this._h3a_p(x1))} + b = ${y1}$, donc $b = ${this._h3a_sd(y1, a * x1, b)}$.\n**Conclusion** : $f(x) = ${this.formatPoly([a, b])}$, donc $${ask} = ${ask === 'a' ? a : b}$.`,
      _v: { k: '3Org3.expr', x1, y1, x2, y2, ask }
    };
  },
_h3a_Org3_graphexpr3(t) {
    let a, b, x2;
    do { ({ a, b } = this._h3a_Org3_line()); x2 = Number.isInteger(a) ? (Math.abs(a) >= 2 ? 1 : 2) : 2; } while (Math.abs(a * x2 + b) > 5);
    const X = this.randChoice([10, 20, -10, 100]);
    const v = this.roundNum(a * X + b);
    const pts = [[0, b, 'B']];
    pts.push([x2, a * x2 + b, 'C']);
    return {
      title: 'Expression d\'une fonction affine à partir de sa droite',
      statement: `La droite ci-dessous représente une fonction affine $f$. Elle passe par les points $B$ et $C$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]], pts })}**Déterminer l'expression de $f(x)$, puis calculer $f(${X})$.**`,
      answer: `${v}`,
      hint1: 'Lis l\'ordonnée à l\'origine (point sur l\'axe vertical), puis le coefficient directeur à l\'aide des coordonnées des points $B$ et $C$. Écris $f(x)$ avant de remplacer $x$.',
      hint2: "Rappel : $f(x) = ax + b$ avec $b$ l'ordonnée à l'origine et $a = \\dfrac{y_C - y_B}{x_C - x_B}$.",
      solution: `$B(0 ; ${b})$ donne $b = ${b}$ ; $C(${x2} ; ${this.formatDecimal(a * x2 + b)})$ donne $a = \\dfrac{${this.formatDecimal(a * x2 + b)}${b === 0 ? '' : ` - ${this._h3a_p(b)}`}}{${x2}} = ${this.formatDecimal(a)}$.\nDonc $f(x) = ${this.formatPoly([a, b])}$ et $f(${X}) = ${this._h3a_m(a, this._h3a_p(X))}${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`} = ${this.formatDecimal(v)}$.\n**Conclusion** : $f(${X}) = ${this.formatDecimal(v)}$.`,
      _v: { k: '3Org3.gexpr', a, b, X }
    };
  },
_h3a_Org3_ctx3(t) {
    const ht = this.randInt(5, 80) * 5;
    const ttc = this.roundNum(ht * 1.2);
    return {
      title: 'Fonction linéaire en contexte : prix hors taxe',
      statement: `Le prix toutes taxes comprises (TTC) d'un article s'obtient à partir de son prix hors taxe (HT) $x$ par la fonction $f$ définie par $f(x) = 1{,}2x$ (TVA à 20 %).\nUn article coûte $${this.formatDecimal(ttc)}$ € TTC. **Quel est son prix HT (en €) ?**`,
      answer: `${ht}`,
      hint1: "Le prix TTC est l'image du prix HT par $f$ : ici, on connaît l'image et on cherche l'antécédent, c'est-à-dire le nombre $x$ tel que $f(x)$ soit égal au prix TTC.",
      hint2: `Ici, cela revient à résoudre l'équation $1{,}2x = ${this.formatDecimal(ttc)}$.`,
      solution: `$$1{,}2x = ${this.formatDecimal(ttc)} \\iff x = \\dfrac{${this.formatDecimal(ttc)}}{1{,}2} = ${ht}$$\n**Conclusion** : le prix HT est ${ht} €.`,
      _v: { k: '3Org3.ctx', ttc }
    };
  },
_h3a_Org3_inter4(t) {
    let a, c;
    do { a = this.randInt(-5, 5, [0]); c = this.randInt(-5, 5, [0]); } while (a === c);
    const x0 = this.randInt(-6, 6), y0 = this.randInt(-10, 10);
    const b = y0 - a * x0, d = y0 - c * x0;
    return {
      title: 'Défi : coordonnées d\'un point d\'intersection',
      statement: `Les droites représentatives des fonctions $f(x) = ${this.formatPoly([a, b])}$ et $g(x) = ${this.formatPoly([c, d])}$ se coupent en un point $K$.\n**Quelle est l'ordonnée du point $K$ ?**`,
      answer: `${y0}`,
      hint1: 'Trouve d\'abord l\'abscisse de $K$ en résolvant $f(x) = g(x)$, puis calcule son image par $f$ (ou par $g$).',
      hint2: "Rappel : les coordonnées $(x ; y)$ du point d'intersection vérifient $f(x) = g(x)$ et $y = f(x)$.",
      solution: `$$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])} \\iff ${a - c === 1 ? '' : `${this.formatPoly([a - c, 0])} = ${d - b} \\iff `}x = ${x0}$$\nPuis $y = f(${x0}) = ${this._h3a_m(a, this._h3a_p(x0))}${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`} = ${y0}$.\n**Conclusion** : $K(${x0} ; ${y0})$, son ordonnée est $${y0}$.`,
      _v: { k: '3Org3.inter', a, b, c, d }
    };
  },
_h3a_Org3_tarif4(t) {
    const pA = this.randChoice([4, 5, 6, 7]), pB = pA + this.randChoice([2, 3, 4]), ab = this.randInt(20, 90);
    const n = Math.floor(ab / (pB - pA)) + 1;
    return {
      title: 'Défi : à partir de quand une offre est-elle plus avantageuse ?',
      statement: `Un club de sport propose deux formules :\n- **Formule A** : $${ab}$ € d'adhésion, puis $${pA}$ € par séance ;\n- **Formule B** : $${pB}$ € par séance, sans adhésion.\n**À partir de combien de séances la formule A devient-elle strictement moins chère que la formule B ?**`,
      answer: `${n}`,
      hint1: 'Exprime le prix de chaque formule en fonction du nombre $x$ de séances, puis cherche pour quel nombre de séances les deux prix sont égaux.',
      hint2: `Résous $${pA}x + ${ab} = ${pB}x$. Le prix de la formule B augmente plus vite : compare ensuite les deux prix pour les nombres entiers de séances situés juste autour de la solution.`,
      solution: `$f_A(x) = ${pA}x + ${ab}$ et $f_B(x) = ${pB}x$.\n**Égalité des prix** : $$${pA}x + ${ab} = ${pB}x \\iff ${ab} = ${pB - pA}x \\iff x = \\dfrac{${ab}}{${pB - pA}}$$\nOr $\\dfrac{${ab}}{${pB - pA}} ${this.eqOrApprox(ab, pB - pA, 2)}$.\n**Comparaison** : le prix de la formule B augmente plus vite ($${pB}$ € par séance contre $${pA}$ €), donc la formule A devient moins chère après cette valeur. Pour ${n - 1} séances : A coûte ${ab + pA * (n - 1)} € et B coûte ${pB * (n - 1)} €. Pour ${n} séances : A coûte ${ab + pA * n} € et B coûte ${pB * n} €.\n**Conclusion** : la formule A est moins chère à partir de ${n} séances.`,
      _v: { k: '3Org3.tarif', pA, pB, ab }
    };
  },
_h3a_Org3_para4(t) {
    const a = this.randInt(-5, 5, [0]), b = this.randInt(-9, 9), p = this.randInt(-5, 5, [0]), q = this.randInt(-10, 10);
    const b2 = q - a * p;
    if (b2 === b) return this._h3a_Org3_para4(t);
    return {
      title: 'Défi : droite parallèle passant par un point',
      statement: `La droite $(d)$ représente la fonction $f$ définie par $f(x) = ${this.formatPoly([a, b])}$. La droite $(d')$ est parallèle à $(d)$ et passe par le point $P(${p} ; ${q})$ ; elle représente une fonction affine $g$ définie par $g(x) = mx + p'$.\n**Quelle est l'ordonnée à l'origine $p'$ de $(d')$ ?**`,
      answer: `${b2}`,
      hint1: 'Deux droites parallèles (non verticales) ont le même coefficient directeur : tu connais donc $m$. Utilise ensuite les coordonnées de $P$.',
      hint2: "Rappel : deux fonctions affines ont des droites parallèles si et seulement si elles ont le même coefficient directeur ; le point $(x_P ; y_P)$ est sur la droite de $g$ si $g(x_P) = y_P$.",
      solution: `$(d')$ est parallèle à $(d)$, donc $m = ${a}$.\n$g(${p}) = ${q}$ : $${this._h3a_m(a, this._h3a_p(p))} + p' = ${q}$, donc $p' = ${this._h3a_sd(q, a * p, b2)}$.\n**Conclusion** : $p' = ${b2}$, et $g(x) = ${this.formatPoly([a, b2])}$.`,
      _v: { k: '3Org3.para', a, p, q }
    };
  },
_h3a_Org3_fx(a, b) {
    if (a === 0) return this.formatDecimal(b);
    const c = a === 1 ? '' : a === -1 ? '-' : this.formatDecimal(a);
    return `${c}x${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${this.formatDecimal(Math.abs(b))}`}`;
  },
_h3a_Org3_dname(n) {
    return typeof n === 'number' ? `(d<tspan font-size="9" dy="3">${n}</tspan><tspan dy="-3">)</tspan>` : `(${n})`;
  },
_h3a_Org3_labels(lines, names) {
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      const [a, b] = lines[i];
      const xs = [...this.shuffle([-4, -3, 3, 4]), ...this.shuffle([-2, 2])];
      let ok = null;
      for (const x of xs) {
        const y = a * x + b;
        const tx = x + 0.3, ty = a > 0 ? y - 0.75 : a < 0 ? y + 0.35 : y + 0.3;
        if (tx + 1.2 > 5 || ty < -4.8 || ty + 0.5 > 4.8 || Math.abs(y) > 4.2) continue;
        if (ty < 0.25 && ty + 0.5 > -0.75) continue;
        const hit = lines.some(([c, d]) => [tx - 0.1, tx + 0.55, tx + 1.2].some((u) => { const v = c * u + d; return v > ty - 0.2 && v < ty + 0.7; }));
        if (hit) continue;
        if (out.some(([u, v]) => Math.abs(u - tx) < 1.6 && Math.abs(v - ty) < 1)) continue;
        ok = [tx, ty]; break;
      }
      if (!ok) return null;
      out.push([ok[0], ok[1], this._h3a_Org3_dname(names[i]), i]);
    }
    return out;
  },
_h3a_Org3_node2(a, b) {
    for (const x of Number.isInteger(a) ? [1, -1, 2, -2] : [2, -2, 4, -4]) {
      const y = a * x + b;
      if (Math.abs(y) <= 4) return [x, y];
    }
    return null;
  },
_h3a_Org3_nature1(t) {
    const kind = this.randInt(0, 2);
    let a, b;
    if (kind === 0) { a = this.randChoice([1, 2, 3, -1, -2, -3, 0.5, -0.5]); b = 0; }
    else if (kind === 1) { a = 0; b = this.randInt(-4, 4, [0]); }
    else { ({ a, b } = this._h3a_Org3_line()); if (b === 0) b = this.randChoice([-2, -1, 1, 2, 3]); }
    const L = ['Une fonction linéaire', 'Une fonction constante', "Une fonction affine qui n'est ni linéaire ni constante"];
    const sol = [
      `La droite passe par l'origine $O(0 ; 0)$ et n'est pas parallèle à l'axe des abscisses : $f(x) = ${this._h3a_Org3_fx(a, 0)}$ est de la forme $ax$.\n**Conclusion** : $f$ est une fonction linéaire.`,
      `La droite est parallèle à l'axe des abscisses : tous ses points ont la même ordonnée $${b}$, donc $f(x) = ${b}$ pour tout nombre $x$.\n**Conclusion** : $f$ est une fonction constante.`,
      `La droite n'est pas parallèle à l'axe des abscisses et ne passe pas par l'origine (elle coupe l'axe des ordonnées au point $(0 ; ${b})$) : $f(x) = ${this._h3a_Org3_fx(a, b)}$ avec $a \\neq 0$ et $b \\neq 0$.\n**Conclusion** : $f$ est une fonction affine qui n'est ni linéaire ni constante.`
    ][kind];
    const q = {
      title: 'Fonction linéaire, affine ou constante ?',
      statement: `La droite ci-dessous représente une fonction affine $f$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]] })}**Quelle est la nature de la fonction $f$ ?**`,
      hint1: "Regarde d'abord si la droite passe par l'origine du repère, puis si elle est parallèle à l'axe des abscisses (horizontale).",
      hint2: "Rappel : une fonction linéaire $f(x) = ax$ est représentée par une droite qui passe par l'origine ; une fonction constante $f(x) = b$ par une droite parallèle à l'axe des abscisses.",
      solution: sol,
      _v: { k: '3Org3.nature', a, b }
    };
    return this._h3a_mcq(q, L[kind], [L[(kind + 1) % 3], L[(kind + 2) % 3]], 3);
  },
_h3a_Org3_const2(t) {
    const k = this.randInt(-4, 4, [0]);
    const X = this.randChoice([-50, -7, 12, 25, 100, 1000]);
    const [x1, x2] = this.shuffle([-4, -3, -2, 2, 3, 4]).slice(0, 2).sort((u, v) => u - v);
    return {
      title: 'Fonction constante lue sur un graphique',
      statement: `La droite ci-dessous, parallèle à l'axe des abscisses, représente une fonction $f$. Les points $A$ et $B$ sont deux points de cette droite.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[0, k]], pts: [[x1, k, 'A'], [x2, k, 'B']] })}**Lire $f(${x1})$ et $f(${x2})$, puis donner l'image de $${X}$ par $f$.**`,
      answer: `${k}`,
      hint1: "Lis l'ordonnée des points $A$ et $B$ : ce sont leurs images. Que remarques-tu ?",
      hint2: "Rappel : une fonction constante associe le même nombre à tous les nombres $x$ ; sa droite est parallèle à l'axe des abscisses.",
      solution: `$A(${x1} ; ${k})$ et $B(${x2} ; ${k})$ donnent $f(${x1}) = ${k}$ et $f(${x2}) = ${k}$. La droite est horizontale : tous ses points ont pour ordonnée $${k}$, donc $f(x) = ${k}$ pour tout $x$ ($f$ est constante).\n**Conclusion** : $f(${X}) = ${k}$.`,
      _v: { k: '3Org3.const', c: k }
    };
  },
_h3a_Org3_assoc3(t) {
    let lines, labs, tg;
    do {
      const { a, b } = this._h3a_Org3_line();
      const others = this.shuffle([
        [-a, b],
        [a, b === 0 ? this.randChoice([-2, 2]) : -b],
        [0, b === 0 ? this.randChoice([-3, 3]) : b],
        [a === 1 || a === -1 ? 2 * a : a / Math.abs(a), b]
      ]).slice(0, 2);
      lines = this.shuffle([[a, b], ...others]);
      tg = lines.findIndex(([u, v]) => u === a && v === b);
      labs = this._h3a_Org3_labels(lines, [1, 2, 3]);
    } while (!labs || !this._h3a_Org3_node2(...lines[tg]));
    const [a, b] = lines[tg];
    const svg = this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines, labels: labs });
    const [xn, yn] = this._h3a_Org3_node2(a, b);
    const fx = (u, v) => `$f(x) = ${this._h3a_Org3_fx(u, v)}$`;
    const sameB = lines.filter(([, v]) => v === b).length > 1;
    if (Math.random() < 0.5) {
      const q = {
        title: 'Associer une fonction affine à sa droite',
        statement: `Trois droites $(d_1)$, $(d_2)$ et $(d_3)$ sont tracées ci-dessous.${svg}**Laquelle représente la fonction $f$ définie par ${fx(a, b)} ?**`,
        hint1: `Commence par l'ordonnée à l'origine : la droite cherchée passe par le point $(0 ; ${b})$.${sameB ? ` Plusieurs droites passent par ce point : calcule une autre image, par exemple $f(${xn})$.` : ''}`,
        hint2: "Rappel : la droite de $f(x) = ax + b$ coupe l'axe des ordonnées au point $(0 ; b)$ ; elle monte si $a > 0$, descend si $a < 0$ et est horizontale si $a = 0$.",
        solution: `$f(0) = ${b}$ et $f(${xn}) = ${this.formatDecimal(yn)}$ : la droite cherchée passe par les points $(0 ; ${b})$ et $(${xn} ; ${this.formatDecimal(yn)})$.\nSeule la droite $(d_${tg + 1})$ passe par ces deux points.\n**Conclusion** : $f$ est représentée par $(d_${tg + 1})$.`,
        _v: { k: '3Org3.assoc', mode: 'd', L: lines, a, b }
      };
      return this._h3a_mcq(q, `$(d_${tg + 1})$`, [1, 2, 3].filter(i => i !== tg + 1).map(i => `$(d_${i})$`), 3);
    }
    const extra = this.shuffle([[b, a], [-a, -b], [a, b + this.randChoice([1, -1])], [2 * a, b]])
      .filter(([u, v]) => Number.isInteger(2 * u) && !lines.some(([p, r]) => p === u && r === v) && !(u === 0 && v === 0));
    const q = {
      title: 'Associer une droite à son expression',
      statement: `Trois droites $(d_1)$, $(d_2)$ et $(d_3)$ sont tracées ci-dessous.${svg}**Quelle est l'expression de la fonction $f$ représentée par la droite $(d_${tg + 1})$ ?**`,
      hint1: `Lis le point où $(d_${tg + 1})$ coupe l'axe des ordonnées, puis un deuxième point de la droite à coordonnées entières pour trouver le coefficient directeur.`,
      hint2: "Rappel : pour $f(x) = ax + b$, la droite passe par $(0 ; b)$, et quand $x$ augmente de 1, $f(x)$ augmente de $a$.",
      solution: `$(d_${tg + 1})$ passe par $(0 ; ${b})$, donc $b = ${b}$, et par $(${xn} ; ${this.formatDecimal(yn)})$, donc $a = \\dfrac{${this.formatDecimal(yn)} - ${this._h3a_p(b)}}{${xn}} = ${this.formatDecimal(a)}$.\n**Conclusion** : ${fx(a, b)}.`,
      _v: { k: '3Org3.assoc', mode: 'e', L: lines, a, b }
    };
    return this._h3a_mcq(q, fx(a, b), [...lines.filter((_, i) => i !== tg).map(([u, v]) => fx(u, v)), ...extra.map(([u, v]) => fx(u, v))], 4);
  },
_h3a_Org3_ginter4(t) {
    let a, b, c, d, x0, y0, labs;
    do {
      a = this.randChoice([1, 2, 3, -1, -2, -3, 0.5, -0.5]);
      c = this.randChoice([1, 2, -1, -2, 0.5, -0.5, 0]);
      x0 = this.randInt(-3, 3); y0 = this.randInt(-3, 3);
      b = y0 - a * x0; d = y0 - c * x0;
      labs = (Math.abs(a - c) >= 1 && Number.isInteger(b) && Number.isInteger(d) && Math.abs(b) <= 6 && Math.abs(d) <= 6)
        ? this._h3a_Org3_labels([[a, b], [c, d]], ['d', "d'"]) : null;
    } while (!labs);
    const ask = this.randChoice(['x', 'y']);
    const r = ask === 'x' ? x0 : y0;
    return {
      title: "Lire puis calculer les coordonnées d'un point d'intersection",
      statement: `La droite $(d)$ représente la fonction $f(x) = ${this._h3a_Org3_fx(a, b)}$ et la droite $(d')$ représente la fonction $g(x) = ${this._h3a_Org3_fx(c, d)}$. Elles se coupent au point $K$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b], [c, d]], labels: labs })}**Lire graphiquement les coordonnées de $K$, puis les confirmer par le calcul. Quelle est ${ask === 'x' ? "l'abscisse" : "l'ordonnée"} de $K$ ?**`,
      answer: `${r}`,
      hint1: 'Repère le nœud du quadrillage où les deux droites se croisent, puis vérifie que ses coordonnées conviennent pour $f$ et pour $g$.',
      hint2: "Rappel : les coordonnées $(x ; y)$ du point d'intersection vérifient $f(x) = g(x)$ et $y = f(x)$.",
      solution: `Sur le graphique, les droites se coupent au point de coordonnées $(${x0} ; ${y0})$.\n**Vérification** : $f(${x0}) = ${this.formatDecimal(a * x0 + b)}$ et $g(${x0}) = ${this.formatDecimal(c * x0 + d)}$ : les deux images sont égales à $${y0}$, donc $K(${x0} ; ${y0})$.\n**Conclusion** : ${ask === 'x' ? "l'abscisse" : "l'ordonnée"} de $K$ est $${r}$.`,
      _v: { k: '3Org3.ginter', a, b, c, d, ask }
    };
  },
_h3a_origOrg3(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['image_lin', 'image_aff', 'ord_origine', 'nature_fonc']);
      if (subType === 'image_lin') {
        const a = this.randInt(2, 8);
        const x = this.randInt(-5, 6, [0]);
        const ans = a * x;
        return {
          chapterId: 'Org3',
          tier: 1,
          title: "Image par une fonction linéaire",
          h2: `$f(${x}) = ${a} \\times ${this._h3a_p(x)}$ : attention au signe du produit.`,
          statement: `Soit la fonction linéaire $f$ définie par $f(x) = ${a}x$.\n**Calculer l'image de $${x}$ par $f$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Remplace $x$ par $${x}$ dans l'expression de $f$ : $f(${x}) = ${a} \\times (${x})$.`,
          solution: `$$f(${x}) = ${a} \\times (${x}) = ${ans}$$`
        };
      } else if (subType === 'image_aff') {
        const a = this.randInt(2, 6);
        const b = this.randInt(-9, 9, [0]);
        const x = this.randInt(-4, 5);
        const ans = a * x + b;
        const bStr = b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        return {
          chapterId: 'Org3',
          tier: 1,
          title: "Image par une fonction affine",
          h2: `$f(${x}) = ${a} \\times ${this._h3a_p(x)} ${bStr}$ : calcule d'abord le produit, puis termine par l'addition ou la soustraction.`,
          statement: `Soit la fonction affine $f$ définie par $f(x) = ${a}x ${bStr}$.\n**Calculer l'image de $${x}$ par $f$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Remplace $x$ par $${x}$ : effectue la multiplication $${a} \\times (${x})$, puis ajoute ${b}.`,
          solution: `$$f(${x}) = ${a} \\times (${x}) ${bStr} = ${a * x} ${bStr} = ${ans}$$`
        };
      } else if (subType === 'ord_origine') {
        const a = this.randInt(-5, 6, [0]);
        const b = this.randInt(-9, 9, [0]);
        const aStr = a === 1 ? 'x' : (a === -1 ? '-x' : `${a}x`);
        const bStr = b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        return {
          chapterId: 'Org3',
          tier: 1,
          title: "Ordonnée à l'origine d'une droite affine",
          h2: "Remplace $x$ par $0$ dans l'expression : le terme en $x$ s'annule. Que reste-t-il dans $f(0)$ ?",
          statement: `On considère la fonction affine $f$ définie par $f(x) = ${aStr} ${bStr}$.\n**Quelle est l'ordonnée à l'origine de sa droite représentative ?**`,
          type: "exact",
          answer: String(b),
          hint1: `Pour une fonction affine définie par $f(x) = ax + b$, l'ordonnée à l'origine est le nombre constant $b$ (valeur en $x = 0$).`,
          solution: `L'ordonnée à l'origine est la valeur de $f(0)$ :\n$$b = ${b}$$`
        };
      } else {
        const a = this.randInt(2, 9), b = this.randInt(1, 9), sa = this.randChoice([1, -1]);
        const lin = [`${sa * a}x`, `\\frac{x}{${a}}`, `${this.formatDecimal(sa * a / 10)}x`, `-x`, `${a}x \\times ${b}`];
        const nonLin = [`${sa * a}x + ${b}`, `${a}(x + ${b})`, `x^2`, `\\frac{${a}}{x}`, `${b} - ${a}x`, `${a}x^2`, `${b}`];
        const seulNon = this.randInt(0, 2) === 0;
        const [goodE, ...others] = seulNon ? [this.randChoice(nonLin), ...this.shuffle(lin).slice(0, 3)] : [this.randChoice(lin), ...this.shuffle(nonLin).slice(0, 3)];
        const exprs = this.shuffle([goodE, ...others]); const noms = ['f', 'g', 'h', 'k'];
        const gi = exprs.indexOf(goodE); const good = `La fonction $${noms[gi]}$`;
        const opts = noms.map(n => `La fonction $${n}$`);
        return {
          chapterId: 'Org3',
          tier: 1,
          title: "Reconnaître une fonction linéaire",
          statement: `On considère les fonctions :\n$$${exprs.map((e, i) => `${noms[i]}(x) = ${e}`).join(' \\qquad ')}$$\n**Laquelle ${seulNon ? "n'est pas" : 'est'} une fonction linéaire ?**`,
          type: "mcq",
          options: opts,
          answer: good,
          correctIndex: gi,
          hint1: "Une fonction linéaire peut s'écrire sous la forme $x \\mapsto ax$ (un nombre fixe multiplié par $x$, sans terme constant ajouté). Pense à développer ou à réécrire chaque expression.",
          solution: `Une fonction linéaire s'écrit $x \\mapsto ax$.\n${exprs.map((e, i) => `- $${noms[i]}(x) = ${e}$ : ${lin.includes(e) ? 'linéaire' : 'non linéaire'}${e === `\\frac{x}{${a}}` ? ` ($\\frac{x}{${a}} = \\frac{1}{${a}}x$)` : e === `${a}x \\times ${b}` ? ` ($= ${a * b}x$)` : e === `${a}(x + ${b})` ? ` ($= ${a}x + ${a * b}$ : terme constant)` : e === `${b}` ? ' (fonction constante)' : ''}`).join('\n')}\nLa réponse est donc **${good.replace('La', 'la')}**.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['ant_lin', 'ant_aff', 'sens_var']);
      if (subType === 'ant_lin') {
        const a = this.randInt(2, 7);
        const ans = this.randInt(-6, 7, [0]);
        const y = a * ans;
        return {
          chapterId: 'Org3',
          tier: 2,
          title: "Antécédent par une fonction linéaire",
          h2: `Il faut résoudre l'équation $${a}x = ${y}$ : divise les deux membres par $${a}$.`,
          statement: `Soit la fonction linéaire $f$ définie par $f(x) = ${a}x$.\n**Déterminer l'antécédent de $${y}$ par $f$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Résous l'équation $f(x) = ${y}$, c'est-à-dire $${a}x = ${y}$. Divise par $${a}$.`,
          solution: `$$f(x) = ${y} \\iff ${a}x = ${y} \\iff x = \\frac{${y}}{${a}} = ${ans}$$`
        };
      } else if (subType === 'ant_aff') {
        const a = this.randInt(2, 6);
        const b = this.randInt(1, 9);
        const ans = this.randInt(-5, 6);
        const y = a * ans + b;
        return {
          chapterId: 'Org3',
          tier: 2,
          title: "Antécédent par une fonction affine",
          h2: `En soustrayant $${b}$ aux deux membres de $${a}x + ${b} = ${y}$, on obtient $${a}x = ${y - b}$. Il reste à diviser par $${a}$.`,
          statement: `Soit la fonction affine $f$ définie par $f(x) = ${a}x + ${b}$.\n**Déterminer l'antécédent du nombre $${y}$ par $f$ :**`,
          type: "exact",
          answer: String(ans),
          hint1: `Résous l'équation $${a}x + ${b} = ${y}$ : commence par soustraire $${b}$, puis divise par $${a}$.`,
          solution: `$$${a}x + ${b} = ${y} \\iff ${a}x = ${y} - ${b} = ${y - b} \\iff x = \\frac{${y - b}}{${a}} = ${ans}$$`
        };
      } else {
        const a = this.randChoice([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, -0.5, 0.5, -1.5, 1.5, -2.5, 2.5, -0.2, 0.2]);
        const b = this.randInt(-9, 9);
        const ax = `${a === 1 ? '' : a === -1 ? '-' : this.formatDecimal(a)}x`;
        const expr = b === 0 ? ax : this.randInt(0, 2) ? `${ax} ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : `${b} ${a > 0 ? '+' : '-'} ${(a === 1 || a === -1) ? '' : this.formatDecimal(Math.abs(a))}x`;
        const isCroissante = a > 0;
        const correct = isCroissante ? "Strictement croissante (la droite monte)" : "Strictement décroissante (la droite descend)";
        const wrong = isCroissante ? "Strictement décroissante (la droite descend)" : "Strictement croissante (la droite monte)";
        return {
          chapterId: 'Org3',
          tier: 2,
          title: "Sens de variation d'une fonction affine",
          h2: `Ici, le nombre qui multiplie $x$ est $${this.formatDecimal(a)}$. Est-il positif ou négatif ?`,
          statement: `**Pour aller plus loin** (étudié en Seconde).\n\nOn considère la fonction affine $f$ définie par $f(x) = ${expr}$.\nQuel est son sens de variation ?`,
          type: "mcq",
          options: [
            correct,
            wrong,
            "Constante (la droite est horizontale)",
            "On ne peut pas savoir sans tracer la courbe"
          ],
          answer: correct,
          correctIndex: 0,
          hint1: "Le sens de variation dépend uniquement du signe du coefficient directeur $a$ devant $x$.",
          solution: `Le coefficient directeur (le nombre qui multiplie $x$) est $a = ${this.formatDecimal(a)}$${b !== 0 ? ` ; l'ordonnée à l'origine $${b}$ n'intervient pas` : ''}. Comme $a ${isCroissante ? '> 0' : '< 0'}$, la fonction $f$ est **${correct.toLowerCase()}**.`
        };
      }
    } else if (t === 3) {
      const a = this.randChoice([-3, -2, -1, 2, 3, 4]);
      const xA = this.randInt(-3, 3, [0]);
      const yA = this.randInt(-4, 6, [0]);
      const dx = this.randChoice([2, 3]);
      const xB = xA + dx;
      const yB = yA + a * dx;
      return {
        chapterId: 'Org3',
        tier: 3,
        title: "Calcul du coefficient directeur (Brevet)",
        h2: `Au numérateur : $y_B - y_A = ${yB} - ${this._h3a_p(yA)} = ${yB - yA}$. Calcule de même le dénominateur $x_B - x_A$, puis le quotient.`,
        statement: `La représentation graphique d'une fonction affine passe par les points $A(${xA} ; ${yA})$ et $B(${xB} ; ${yB})$.\n\n**Calculer le coefficient directeur $a$ de cette droite :**`,
        type: "exact",
        answer: String(a),
        hint1: `Utilise la formule du coefficient directeur : $a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${yB} - (${yA})}{${xB} - (${xA})}$.`,
        solution: `$$a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${yB} - (${yA})}{${xB} - (${xA})} = \\frac{${yB - yA}}{${xB - xA}} = ${a}$$`
      };
    } else {
      const a = this.randChoice([-4, -3, -2, 2, 3, 5]);
      const b = this.randInt(-7, 8, [0]);
      const x0 = this.randInt(-3, 4, [0]);
      const y0 = a * x0 + b;
      return {
        chapterId: 'Org3',
        tier: 4,
        title: "Défi Seconde : Déterminer l'ordonnée à l'origine b",
        h2: `L'égalité devient $${a * x0} + b = ${y0}$ : il reste à isoler $b$.`,
        statement: `Soit une fonction affine $f$ définie par $f(x) = ax + b$.\nOn sait que son coefficient directeur vaut $a = ${a}$ et que sa droite représentative passe par le point $A(${x0} ; ${y0})$.\n\n**Calculer la valeur exacte de l'ordonnée à l'origine $b$ :**`,
        type: "exact",
        answer: String(b),
        hint1: `Comme $A(${x0} ; ${y0})$ est sur la droite, on a $f(${x0}) = ${y0}$, soit $${a} \\times (${x0}) + b = ${y0}$. Isole $b$.`,
        solution: `$$f(${x0}) = ${y0} \\implies ${a} \\times ${this._h3a_p(x0)} + b = ${y0} \\implies ${a * x0} + b = ${y0}$$\n$$b = ${this._h3a_sd(y0, a * x0, b)}$$\nL'expression complète de la fonction est donc $f(x) = ${a}x ${b > 0 ? '+ ' + b : '- ' + Math.abs(b)}$.`
      };
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org3() {
      const a = rnd(2, 5), b = rnd(-6, 6, [0]), x1 = rnd(1, 3), x2 = x1 + rnd(2, 4), y1 = a * x1 + b, y2 = a * x2 + b;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'coefficient directeur', intro: `Une droite d'équation $y = ax + b$ passe par $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} cherche $a$.`, fausse: 3, v: { a, b },
          lignes: [{ t: `Les abscisses augmentent de $${x2} - ${x1} = ${x2 - x1}$.`, c: `${x2}-${x1} = ${x2 - x1}` }, { t: `Les ordonnées augmentent de $${y2} - ${par(y1)} = ${y2 - y1}$.`, c: `${y2}-(${y1}) = ${y2 - y1}` }, `$a = ${fr(x2 - x1, y2 - y1)} = ${G.formatFraction(x2 - x1, y2 - y1)}$`],
          pourquoi: 'Le coefficient directeur dit de combien $y$ augmente quand $x$ augmente de $1$ : c\'est la différence des **ordonnées** divisée par celle des abscisses.',
          correction: `$a = ${fr(y2 - y1, x2 - x1)} = ${a}$.`,
          demande: 'Combien vaut $a$ ?', reponse: a, cible: 'a',
          indice: 'Teste la valeur trouvée : en avançant de $1$ vers la droite, de combien monte-t-on ?', indice2: '$a = \\frac{y_B - y_A}{x_B - x_A}$.'
        };
      }
      return {
        type: 'relations', sujet: 'ordonnée à l\'origine', intro: `Une droite d'équation $y = ${a}x + b$ passe par $A(${x1} ; ${y1})$. ${nom()} cherche $b$.`, fausse: 2, v: { b },
        lignes: [`$${y1} = ${a} \\times ${x1} + b$`, `$b = ${y1} + ${a * x1}$`, `$b = ${y1 + a * x1}$`],
        pourquoi: `Pour isoler $b$, on **soustrait** $${a * x1}$ aux deux membres.`,
        correction: `$b = ${y1} - ${a * x1} = ${b}$.`,
        demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
        indice: 'Remplace $b$ par la valeur trouvée dans la première ligne.', indice2: 'Le contraire d\'ajouter est soustraire.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_Org3(tier) {
      if (tier === 1) {
        const k = rnd(1, 30), versKm = Math.random() < 0.5, ms = 5 * rnd(1, 12), kmh = ms * 3.6;
        return versKm ? exo({
          title: 'Convertir une vitesse en km/h', skill: 'Convertir une grandeur composée', statement: `Un ${pick(['cycliste', 'train', 'guépard', 'scooter'])} avance à $${ms}$ m/s. Quelle est sa vitesse en km/h ?`.replace(/Un \S+/, ms > 30 ? 'Un train' : ms > 15 ? 'Un guépard' : 'Un cycliste'), answer: txt(kmh),
          hint1: 'Combien de mètres parcourt-il en une heure ?', hint2: 'Une heure compte $3\\,600$ secondes ; un kilomètre, $1\\,000$ mètres.',
          solution: `En $1$ h, soit $3\\,600$ s, il parcourt $${ms} \\times 3600 = ${ms * 3600}$ m, c'est-à-dire $${dec(kmh)}$ km. Sa vitesse est $${dec(kmh)}$ km/h.`
        }) : exo({
          title: 'Convertir une vitesse en m/s', skill: 'Convertir une grandeur composée', statement: `Une voiture roule à $${18 * (k % 7 + 1)}$ km/h. Quelle est sa vitesse en m/s ?`, answer: String(5 * (k % 7 + 1)),
          hint1: 'Convertis les kilomètres en mètres et les heures en secondes.', hint2: 'En une heure, elle parcourt cette distance en $3\\,600$ secondes.',
          solution: `En $3\\,600$ s, elle parcourt $${18 * (k % 7 + 1)}$ km, soit $${18000 * (k % 7 + 1)}$ m. $${18000 * (k % 7 + 1)} \\div 3600 = ${5 * (k % 7 + 1)}$ : sa vitesse est $${5 * (k % 7 + 1)}$ m/s.`
        });
      }
      const v = pick([60, 80, 90, 100, 120]), min = pick([15, 30, 45, 75, 90, 105, 12, 20, 40].filter((t) => (v * t) % 6 === 0));
      if (tier === 2) {
        const dist = v * min / 60;
        return exo({
          title: 'Distance, durée et vitesse', skill: 'Utiliser une grandeur composée', statement: `Une voiture roule à la vitesse constante de $${v}$ km/h pendant $${min}$ minutes. Quelle distance parcourt-elle, en km ?`, answer: txt(dist),
          hint1: 'La distance est proportionnelle à la durée.', hint2: 'Convertis la durée en heures, ou cherche la distance parcourue en une minute.',
          solution: `En $60$ minutes, elle parcourt $${v}$ km. En $${min}$ minutes : $\\dfrac{${v} \\times ${min}}{60} = ${dec(dist)}$ km.\n\nLa fonction qui donne la distance en fonction de la durée est linéaire.`
        });
      }
      if (tier === 3) {
        const q = pick([6, 8, 9, 12, 15, 18, 20]), h = rnd(2, 9), V = q * 60 * h / 1000;
        return exo({
          title: 'Débit d\'un robinet', skill: 'Utiliser une grandeur composée', statement: `Un robinet a un débit de $${q}$ litres par minute. Quel volume d'eau s'écoule en $${h}$ heures, en m³ ?`, answer: txt(V),
          hint1: 'Calcule d\'abord le volume en litres.', hint2: `$1$ m³ $= 1\\,000$ L et $${h}$ h $= ${60 * h}$ min.`,
          solution: `$${h}$ h $= ${60 * h}$ min. Volume : $${q} \\times ${60 * h} = ${q * 60 * h}$ L. Comme $1$ m³ $= 1\\,000$ L, on obtient $${q * 60 * h} \\div 1000 = ${dec(V)}$ m³.`
        });
      }
      const p = pick([[60, 30], [60, 20], [90, 45], [120, 60], [120, 40], [80, 20], [60, 40], [100, 25], [120, 80], [90, 60]]), D = pick([60, 120, 180, 240, 360].filter((x) => x % p[0] === 0 && x % p[1] === 0).concat(p[0] * p[1] / 10)), t = D / p[0] + D / p[1], moy = 2 * D / t;
      return exo({
        title: 'Défi : vitesse moyenne d\'un aller-retour', skill: 'Raisonner sur une grandeur composée', statement: `Un trajet de $${dec(D)}$ km est parcouru à $${p[0]}$ km/h à l'aller, puis à $${p[1]}$ km/h au retour. Quelle est la vitesse moyenne sur l'ensemble, en km/h ?`, answer: txt(moy),
        hint1: 'La vitesse moyenne est la distance totale divisée par la durée totale : ce n\'est pas la moyenne des deux vitesses.', hint2: 'Calcule la durée de l\'aller, puis celle du retour.',
        solution: `Aller : $${dec(D)} \\div ${p[0]} = ${dec(D / p[0])}$ h. Retour : $${dec(D)} \\div ${p[1]} = ${dec(D / p[1])}$ h. Durée totale : $${dec(t)}$ h pour $${dec(2 * D)}$ km.\n\nVitesse moyenne : $${dec(2 * D)} \\div ${dec(t)} = ${dec(moy)}$ km/h. Le trajet lent dure plus longtemps, donc il compte davantage.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org3"] = "16bca6";
