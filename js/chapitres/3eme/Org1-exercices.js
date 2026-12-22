// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg1(tier = 1, mastery = 0) {
    return this._h3a_run('Org1', tier, mastery, {
      1: ['L', 'tab1', 'graph1', 'vocab1'],
      2: ['L', 'tabant2', 'graphant2', 'formsq2'],
      3: ['L', 'count3', 'ctx3', 'prog3'],
      4: ['L', 'ant4', 'comp4', 'sym4']
    });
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
_h3a_Org1_walk(mono) {
    for (;;) {
      const pts = []; let y = this.randInt(-3, 2);
      const dir = this.randChoice([1, -1]);
      if (mono && dir < 0) y = this.randInt(2, 5);
      for (let x = -4; x <= 4; x++) {
        pts.push([x, y]);
        const st = mono ? dir * this.randInt(0, 2) : this.randChoice([-2, -1, 0, 1, 2]);
        y = Math.max(-3, Math.min(5, y + st));
      }
      if (mono) {
        const ys = pts.map(p => p[1]);
        if (new Set(ys).size === ys.length) return pts;
        continue;
      }
      const ys = pts.map(p => p[1]);
      if (Math.max(...ys) - Math.min(...ys) >= 4) return pts;
    }
  },
_h3a_Org1_tabTex(xs, ys) {
    return `$$\\begin{array}{|c|${xs.map(() => 'c').join('|')}|}\\hline x & ${xs.join(' & ')} \\\\ \\hline f(x) & ${ys.map(v => this.formatDecimal(v)).join(' & ')} \\\\ \\hline \\end{array}$$`;
  },
_h3a_Org1_tab1(t) {
    const xs = [-3, -2, -1, 0, 1, 2, 3];
    const ys = xs.map(() => this.randInt(-9, 12));
    const i = this.randInt(0, 6);
    return {
      title: 'Lire une image dans un tableau de valeurs',
      statement: `Voici un tableau de valeurs d'une fonction $f$ :\n${this._h3a_Org1_tabTex(xs, ys)}\n**Quelle est l'image de $${xs[i]}$ par la fonction $f$ ?**`,
      answer: `${ys[i]}`,
      hint1: `Repère la colonne où $x$ vaut $${xs[i]}$ (première ligne), puis lis la valeur située en dessous.`,
      hint2: "Rappel : dans un tableau de valeurs, la première ligne contient les nombres $x$ et la seconde leurs images $f(x)$.",
      solution: `Dans la colonne $x = ${xs[i]}$, la seconde ligne indique $${ys[i]}$ : $f(${xs[i]}) = ${ys[i]}$.\n**Conclusion** : l'image de $${xs[i]}$ est $${ys[i]}$.`,
      _v: { k: '3Org1.tab', xs, ys, x: xs[i], mode: 'img' }
    };
  },
_h3a_Org1_graph1(t) {
    const pts = this._h3a_Org1_walk(false);
    const [x0, y0] = this.randChoice(pts.slice(1, -1));
    return {
      title: 'Lire une image sur un graphique',
      statement: `On a tracé ci-dessous la courbe représentative d'une fonction $f$ définie sur l'intervalle $[-4 ; 4]$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Lire graphiquement l'image de $${x0}$ par $f$.**`,
      answer: `${y0}`,
      hint1: `Place-toi sur l'axe des abscisses en $${x0}$, monte (ou descends) verticalement jusqu'à la courbe, puis lis l'ordonnée du point atteint.`,
      hint2: "Rappel : l'image de $a$ par $f$ est l'ordonnée du point de la courbe d'abscisse $a$. On part donc toujours de l'axe horizontal.",
      solution: `Le point de la courbe d'abscisse $${x0}$ a pour ordonnée $${y0}$.\n**Conclusion** : $f(${x0}) = ${y0}$.`,
      _v: { k: '3Org1.graph', pts, x: x0, mode: 'img' }
    };
  },
_h3a_Org1_vocab1(t) {
    const a = this.randInt(-9, 9), b = this.randInt(-15, 15, [a]);
    const kind = this.randInt(0, 2);
    const st = kind === 0 ? `On sait que $f(${a}) = ${b}$. **Donner un antécédent de $${b}$ par $f$.**`
      : kind === 1 ? `On sait que $f(${a}) = ${b}$. **Quelle est l'image de $${a}$ par $f$ ?**`
        : `Le point $M(${a} ; ${b})$ appartient à la courbe représentative de la fonction $f$. **Quelle est l'image de $${a}$ par $f$ ?**`;
    const ans = kind === 0 ? a : b;
    return {
      title: kind === 2 ? 'Point d\'une courbe et image' : 'Vocabulaire : image et antécédent',
      statement: st,
      answer: `${ans}`,
      hint1: kind === 2 ? 'Un point de la courbe a pour coordonnées $(x ; f(x))$ : l\'abscisse est le nombre de départ, l\'ordonnée est son image.' : 'Dans l\'écriture $f(a) = b$, repère le nombre de départ (entre parenthèses) et le nombre d\'arrivée.',
      hint2: "Rappel : si $f(a) = b$, on dit que $b$ est l'image de $a$ et que $a$ est un antécédent de $b$.",
      solution: kind === 0 ? `$f(${a}) = ${b}$ signifie que $${a}$ a pour image $${b}$, donc $${a}$ est un antécédent de $${b}$.\n**Conclusion** : $${a}$.`
        : kind === 1 ? `$f(${a}) = ${b}$ se lit « l'image de $${a}$ par $f$ est $${b}$ ».\n**Conclusion** : $${b}$.`
          : `$M(${a} ; ${b})$ est sur la courbe, donc $f(${a}) = ${b}$.\n**Conclusion** : l'image de $${a}$ est $${b}$.`,
      _v: { k: '3Org1.vocab', a, b, kind }
    };
  },
_h3a_Org1_tabant2(t) {
    const xs = [-3, -2, -1, 0, 1, 2, 3];
    const ys = xs.map(() => this.randInt(-9, 12));
    const i = this.randInt(0, 6);
    for (let j = 0; j < 7; j++) if (j !== i && ys[j] === ys[i]) ys[j] = ys[i] + this.randChoice([1, -1]) * this.randInt(1, 4);
    if (ys.filter(v => v === ys[i]).length !== 1) return this._h3a_Org1_tabant2(t);
    return {
      title: 'Lire un antécédent dans un tableau de valeurs',
      statement: `Voici un tableau de valeurs d'une fonction $f$ :\n${this._h3a_Org1_tabTex(xs, ys)}\n**D'après ce tableau, quel est l'antécédent de $${ys[i]}$ par $f$ ?**`,
      answer: `${xs[i]}`,
      hint1: `Cherche $${ys[i]}$ dans la **seconde** ligne du tableau (celle des images), puis lis le nombre $x$ correspondant.`,
      hint2: "Rappel : un antécédent de $b$ est un nombre $x$ tel que $f(x) = b$ ; il se lit dans la ligne des $x$.",
      solution: `La valeur $${ys[i]}$ apparaît dans la ligne $f(x)$ sous $x = ${xs[i]}$ : $f(${xs[i]}) = ${ys[i]}$.\n**Conclusion** : l'antécédent de $${ys[i]}$ est $${xs[i]}$.`,
      _v: { k: '3Org1.tab', xs, ys, y: ys[i], mode: 'ant' }
    };
  },
_h3a_Org1_graphant2(t) {
    const pts = this._h3a_Org1_walk(true);
    const [x0, y0] = this.randChoice(pts.slice(1, -1));
    return {
      title: 'Lire un antécédent sur un graphique',
      statement: `On a tracé la courbe représentative d'une fonction $f$ définie sur $[-4 ; 4]$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Lire graphiquement l'antécédent de $${y0}$ par $f$.**`,
      answer: `${x0}`,
      hint1: `Place-toi sur l'axe des ordonnées en $${y0}$, trace mentalement une droite horizontale jusqu'à la courbe, puis lis l'abscisse du point d'intersection.`,
      hint2: "Rappel : un antécédent de $b$ est l'abscisse d'un point de la courbe d'ordonnée $b$. On part donc de l'axe vertical.",
      solution: `La droite horizontale d'ordonnée $${y0}$ coupe la courbe en un seul point, d'abscisse $${x0}$.\n**Conclusion** : $f(${x0}) = ${y0}$, l'antécédent de $${y0}$ est $${x0}$.`,
      _v: { k: '3Org1.graph', pts, y: y0, mode: 'ant' }
    };
  },
_h3a_Org1_formsq2(t) {
    const a = this.randChoice([1, 2, 3, -1, -2]), b = this.randInt(-6, 6, [0]), c = this.randInt(-9, 9);
    const x = this.randInt(-5, -1);
    const v = a * x * x + b * x + c;
    const f = this.formatPoly([a, b, c]);
    return {
      title: 'Calculer une image par une formule du second degré',
      statement: `Soit la fonction $f$ définie par $f(x) = ${f}$.\n**Calculer l'image de $${x}$ par $f$.**`,
      answer: `${v}`,
      hint1: `Remplace chaque $x$ par $(${x})$, avec les parenthèses, puis calcule d'abord le carré.`,
      hint2: "Rappel : $(-a)^2 = a^2$ (un carré n'est jamais négatif) ; on respecte les priorités : puissance, puis produits, puis sommes.",
      solution: `$$f(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}(${x})^2 ${b > 0 ? '+' : '-'} ${Math.abs(b)} \\times (${x})${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`}$$\n$$f(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${x * x} ${b * x >= 0 ? '+' : '-'} ${Math.abs(b * x)}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`} = ${v}$$\n**Conclusion** : $f(${x}) = ${v}$.`,
      _v: { k: '3Org1.poly', co: [a, b, c], x }
    };
  },
_h3a_Org1_count3(t) {
    const pts = this._h3a_Org1_walk(false);
    const ys = pts.map(p => p[1]);
    const k = this.randInt(Math.min(...ys), Math.max(...ys) - 1) + 0.5;
    let n = 0;
    for (let i = 0; i < pts.length - 1; i++) if ((pts[i][1] - k) * (pts[i + 1][1] - k) < 0) n++;
    const ks = this.formatDecimal(k);
    return {
      title: "Nombre d'antécédents lu sur un graphique",
      statement: `On a tracé la courbe représentative d'une fonction $f$ définie sur $[-4 ; 4]$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Combien le nombre $${ks}$ a-t-il d'antécédents par $f$ ?** (autrement dit : combien de solutions l'équation $f(x) = ${ks}$ a-t-elle ?)`,
      answer: `${n}`,
      hint1: `Trace (au crayon) la droite horizontale d'ordonnée $${ks}$ et compte ses points d'intersection avec la courbe.`,
      hint2: "Rappel : les antécédents de $k$ sont les abscisses des points d'intersection de la courbe avec la droite horizontale d'équation $y = k$ ; un nombre peut avoir zéro, un ou plusieurs antécédents.",
      solution: `La droite d'équation $y = ${ks}$ coupe la courbe en ${n} point${n > 1 ? 's' : ''}.\n**Conclusion** : $${ks}$ a ${n} antécédent${n > 1 ? 's' : ''} par $f$.`,
      _v: { k: '3Org1.count', pts, kk: k }
    };
  },
_h3a_Org1_ctx3(t) {
    const ctx = this.randChoice([
      { n: 'Une course en taxi', u: 'km', a: this.randChoice([1.2, 1.5, 2]), b: this.randChoice([3, 4, 5]), what: 'la distance parcourue (en km)', v: 'd' },
      { n: 'Une location de vélo', u: 'h', a: this.randChoice([2.5, 3, 4]), b: this.randChoice([5, 6, 8]), what: 'la durée de location (en heures)', v: 'd' },
      { n: 'Un forfait téléphonique', u: 'Go', a: this.randChoice([1.5, 2, 2.5]), b: this.randChoice([10, 12, 15]), what: 'le nombre de Go supplémentaires', v: 'd' }
    ]);
    const d = this.randInt(4, 20);
    const P = this.roundNum(ctx.a * d + ctx.b);
    const A = this.formatDecimal(ctx.a), B = this.formatDecimal(ctx.b), Ps = this.formatDecimal(P);
    return {
      title: 'Fonction et contexte : retrouver un antécédent',
      statement: `${ctx.n} coûte $f(d) = ${A}d + ${B}$ euros, où $d$ désigne ${ctx.what}.\nUne personne a payé $${Ps}$ €. **Quelle est la valeur de $d$ ?**`,
      answer: `${d}`,
      hint1: `Il s'agit de trouver l'antécédent de $${Ps}$ par $f$ : résous l'équation $${A}d + ${B} = ${Ps}$.`,
      hint2: "Rappel : chercher un antécédent de $b$ par $f$, c'est résoudre l'équation $f(x) = b$.",
      solution: `$$${A}d + ${B} = ${Ps} \\iff ${A}d = ${this.formatDecimal(P - ctx.b)} \\iff d = \\dfrac{${this.formatDecimal(P - ctx.b)}}{${A}} = ${d}$$\n**Conclusion** : $d = ${d}$ ${ctx.u}.`,
      _v: { k: '3Org1.ctx', a: ctx.a, b: ctx.b, P }
    };
  },
_h3a_Org1_prog3(t) {
    const m = this.randInt(-5, 5, [0, 1, -1]), a = this.randInt(-9, 9, [0]), x = this.randInt(-6, 6, [0]);
    const mid = m * x + a, v = mid * mid;
    return {
      title: 'Programme de calcul et fonction',
      statement: `On considère le programme de calcul :\n- Choisir un nombre.\n- Le multiplier par $${m}$.\n- ${a > 0 ? `Ajouter $${a}$` : `Soustraire $${-a}$`} au résultat.\n- Élever le résultat au carré.\n\nOn note $f(x)$ le résultat obtenu à partir du nombre $x$. **Calculer $f(${x})$.**`,
      answer: `${v}`,
      hint1: `Applique les étapes dans l'ordre au nombre $${x}$ en notant chaque résultat intermédiaire. Une expression de $f(x)$ est $(${this.formatPoly([m, a])})^2$.`,
      hint2: "Rappel : $f(a)$ est le nombre obtenu en appliquant le programme (ou la formule) au nombre de départ $a$ ; un carré est toujours positif ou nul.",
      solution: `$${this._h3a_p(x)} \\times ${this._h3a_p(m)} = ${m * x}$ ; $${m * x} ${a > 0 ? '+' : '-'} ${Math.abs(a)} = ${mid}$ ; $${this._h3a_p(mid)}^2 = ${v}$.\n**Conclusion** : $f(${x}) = ${v}$.`,
      _v: { k: '3Org1.prog', m, a, x }
    };
  },
_h3a_Org1_ant4(t) {
    const a = this.randInt(1, 5), b = this.randInt(-9, 9, [0]), c = this.randInt(-9, 9, [0]);
    const r1 = [-b, a], r2 = [c, 1];
    const small = r1[0] / r1[1] < c ? r1 : r2;
    if (r1[0] === c * a) return this._h3a_Org1_ant4(t);
    return {
      title: 'Défi : antécédents de 0',
      statement: `Soit $f$ la fonction définie par $f(x) = (${this.formatPoly([a, b])})(${this.formatPoly([1, -c])})$.\n**Déterminer le plus petit antécédent de 0 par $f$** (entier ou fraction irréductible).`,
      answer: this.fracAnswer(small[0], small[1]),
      placeholder: 'Ex : -3/2',
      hint1: "Chercher les antécédents de 0, c'est résoudre $f(x) = 0$ : ici $f(x)$ est déjà un produit.",
      hint2: "Rappel : un produit est nul si et seulement si l'un au moins de ses facteurs est nul.",
      solution: `$f(x) = 0 \\iff ${this.formatPoly([a, b])} = 0$ ou $${this.formatPoly([1, -c])} = 0 \\iff x = ${this._h3a_fr(-b, a)}$ ou $x = ${c}$.\n**Conclusion** : le plus petit antécédent de 0 est $${this._h3a_fr(small[0], small[1])}$.`,
      _v: { k: '3Org1.ant4', a, b, c }
    };
  },
_h3a_Org1_comp4(t) {
    let pts, x0, y1, y2;
    for (;;) {
      pts = this._h3a_Org1_walk(false);
      const cand = pts.filter(([x, y]) => y >= -4 && y <= 4 && y !== x);
      if (!cand.length) continue;
      [x0, y1] = this.randChoice(cand);
      y2 = pts.find(p => p[0] === y1)[1];
      break;
    }
    return {
      title: 'Défi : lire deux fois sur un graphique',
      statement: `On a tracé la courbe représentative d'une fonction $f$ définie sur $[-4 ; 4]$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Lire $f(${x0})$, puis en déduire la valeur de $f\\big(f(${x0})\\big)$.**`,
      answer: `${y2}`,
      hint1: `Commence par lire l'image de $${x0}$. Ce nombre devient ensuite le nouveau nombre de départ : lis son image à son tour.`,
      hint2: "Rappel : pour lire une image sur un graphique, on part de l'abscisse sur l'axe horizontal, on rejoint la courbe, puis on lit l'ordonnée.",
      solution: `**Étape 1** : $f(${x0}) = ${y1}$.\n**Étape 2** : $f\\big(f(${x0})\\big) = f(${y1}) = ${y2}$.\n**Conclusion** : $f\\big(f(${x0})\\big) = ${y2}$.`,
      _v: { k: '3Org1.comp', pts, x: x0 }
    };
  },
_h3a_Org1_sym4(t) {
    const L = this.randInt(8, 20), r = this.randInt(1, Math.floor(L / 2) - 1);
    const A = r * (L - r);
    return {
      title: 'Défi : aire d\'un rectangle de périmètre fixé',
      statement: `Un rectangle a un périmètre de $${2 * L}$ cm. On note $x$ la longueur d'un de ses côtés (en cm) et $A(x)$ son aire : $A(x) = x(${L} - x)$.\nOn sait que $A(${r}) = ${A}$. **Sans résoudre d'équation du second degré, donner une autre valeur de $x$ ayant pour image $${A}$** (en cm).`,
      answer: `${L - r}`,
      hint1: `Si un côté mesure $${r}$ cm, combien mesure l'autre côté ? Échanger longueur et largeur ne change pas l'aire.`,
      hint2: "Rappel : un même nombre peut avoir plusieurs antécédents ; ici le demi-périmètre est la somme de la longueur et de la largeur.",
      solution: `Le demi-périmètre vaut $${L}$ cm, donc si un côté mesure $${r}$ cm, l'autre mesure $${L} - ${r} = ${L - r}$ cm.\n**Vérification** : $A(${L - r}) = ${L - r} \\times (${L} - ${L - r}) = ${L - r} \\times ${r} = ${A}$.\n**Conclusion** : $x = ${L - r}$ est un autre antécédent de $${A}$.`,
      _v: { k: '3Org1.sym', L, r }
    };
  },
_h3a_origOrg1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['affine_pos', 'linear_pos', 'affine_neg']);
      if (vtype === 'affine_pos') {
        const a = this.randInt(2, 6);
        const b = this.randInt(1, 9);
        const sign = this.randChoice(['+', '-']);
        const bVal = sign === '+' ? b : -b;
        const x = this.randInt(1, 6);
        const img = a * x + bVal;
        return {
          chapterId: 'Org1',
          tier: 1,
          title: "Calcul d'image par une fonction affine",
          statement: `Soit la fonction affine $f$ définie par $f(x) = ${a}x ${sign} ${b}$.\n**Calculer l'image de $${x}$ par la fonction $f$ (c'est-à-dire $f(${x})$).**`,
          type: 'exact',
          answer: String(img),
          hint1: `Remplace $x$ par $${x}$ dans la formule : $f(${x}) = ${a} \\times ${x} ${sign} ${b}$.`,
          solution: `$$f(${x}) = ${a} \\times ${x} ${sign} ${b} = ${a*x} ${sign} ${b} = ${img}$$`
        };
      } else if (vtype === 'linear_pos') {
        const a = this.randInt(3, 8);
        const x = this.randInt(2, 7);
        const img = a * x;
        return {
          chapterId: 'Org1',
          tier: 1,
          title: "Image par une fonction linéaire",
          statement: `Soit la fonction linéaire $g$ définie par $g(x) = ${a}x$.\n**Calculer l'image de $${x}$ par la fonction $g$.**`,
          type: 'exact',
          answer: String(img),
          hint1: `Une fonction linéaire modélise la proportionnalité : $g(${x}) = ${a} \\times ${x}$.`,
          solution: `$$g(${x}) = ${a} \\times ${x} = ${img}$$`
        };
      } else {
        const a = this.randInt(2, 5);
        const b = this.randInt(3, 9);
        const x = -this.randInt(1, 4);
        const img = a * x + b;
        return {
          chapterId: 'Org1',
          tier: 1,
          title: "Image d'un nombre négatif",
          statement: `Soit la fonction affine $h$ définie par $h(x) = ${a}x + ${b}$.\n**Calculer la valeur de $h(${x})$ :**`,
          type: 'exact',
          answer: String(img),
          hint1: `Attention au produit : $${a} \\times (${x}) = ${a * x}$, puis ajoute $${b}$.`,
          solution: `$$h(${x}) = ${a} \\times (${x}) + ${b} = ${a * x} + ${b} = ${img}$$`
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['antecedent_std', 'antecedent_zero']);
      if (vtype === 'antecedent_std') {
        const a = this.randInt(2, 6);
        const b = this.randInt(1, 9);
        const sign = this.randChoice(['+', '-']);
        const bVal = sign === '+' ? b : -b;
        const x = this.randInt(-4, 5);
        const y = a * x + bVal;
        return {
          chapterId: 'Org1',
          tier: 2,
          title: "Calcul d'antécédent par une fonction affine",
          statement: `Soit la fonction $g$ définie par $g(x) = ${a}x ${sign} ${b}$.\n**Déterminer l'antécédent de $${y}$ par la fonction $g$.**`,
          type: 'exact',
          answer: String(x),
          hint1: `Chercher l'antécédent de $${y}$, c'est résoudre l'équation $g(x) = ${y}$, soit $${a}x ${sign} ${b} = ${y}$.`,
          solution: `Pour trouver l'antécédent de $${y}$, on résout l'équation :\n$$${a}x ${sign} ${b} = ${y}$$\n$$${a}x = ${y} ${sign === '+' ? '-' : '+'} ${b} = ${y - bVal}$$\n$$x = \\frac{${y - bVal}}{${a}} = ${x}$$`
        };
      } else {
        const a = this.randChoice([2, 3, 4, 5]);
        const x = this.randInt(2, 8);
        const b = a * x;
        return {
          chapterId: 'Org1',
          tier: 2,
          title: "Antécédent de 0 (Racine)",
          statement: `Soit la fonction $f$ définie par $f(x) = ${a}x - ${b}$.\n**Quel est l'antécédent de $0$ par la fonction $f$ ?**`,
          type: 'exact',
          answer: String(x),
          hint1: `Résous l'équation $f(x) = 0 \\iff ${a}x - ${b} = 0$.`,
          solution: `$$${a}x - ${b} = 0 \\iff ${a}x = ${b} \\iff x = \\frac{${b}}{${a}} = ${x}$$`
        };
      }
    } else if (t === 3) {
      const vtype = this.randChoice(['point_courbe', 'nombre_manquant']);
      if (vtype === 'point_courbe') {
        const a = this.randChoice([2, 3, 4, 5, -2, -3]);
        const b = this.randInt(-9, 9, [0]);
        const x0 = this.randInt(-4, 4, [0]);
        const t0 = a * x0 * x0 + b;
        const bTxt = `${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
        return {
          chapterId: 'Org1',
          tier: 3,
          title: "Point d'une représentation graphique",
          statement: `La fonction $f$ est définie par $f(x) = ${this.formatPoly([a, 0, b])}$. Le point $A(${x0} ; t)$ appartient à sa représentation graphique.\n**Quelle est la valeur de $t$ ?**`,
          type: 'exact',
          answer: String(t0),
          hint1: `Si le point $A$ appartient à la représentation graphique de $f$, son ordonnée est l'image de son abscisse : $t = f(${x0})$.`,
          solution: `Le point $A$ appartient à la représentation graphique de $f$, donc $t = f(${x0})$.\n$$t = ${a} \\times ${this._h3a_p(x0)}^2 ${bTxt} = ${a} \\times ${x0 * x0} ${bTxt} = ${a * x0 * x0} ${bTxt} = ${t0}$$`
        };
      } else {
        const a = this.randInt(2, 5);
        const b = this.randInt(-8, 8, [0]);
        const x1 = this.randInt(1, 5);
        const y1 = a * x1 + b;
        return {
          chapterId: 'Org1',
          tier: 3,
          title: "Retrouver un nombre manquant dans une formule",
          statement: `Une fonction affine $f$ est définie par $f(x) = ${a}x + b$, où $b$ est un nombre inconnu. On sait que $f(${x1}) = ${y1}$.\n**Quelle est la valeur de $b$ ?**`,
          type: 'exact',
          answer: String(b),
          hint1: `Comme $f(${x1}) = ${y1}$, on a l'équation $${a} \\times ${x1} + b = ${y1}$.`,
          solution: `$f(${x1}) = ${y1}$, donc $${a} \\times ${x1} + b = ${y1}$, soit $${a * x1} + b = ${y1}$.\n$$b = ${y1} - ${a * x1} = ${b}$$`
        };
      }
    } else {
      const xInt = this.randInt(-4, 5, [0]);
      const a1 = this.randInt(2, 5);
      const a2 = this.randInt(-4, -1);
      const b1 = this.randInt(-5, 5);
      const yInt = a1 * xInt + b1;
      const b2 = yInt - a2 * xInt;
      return {
        chapterId: 'Org1',
        tier: 4,
        title: "Défi Seconde : Point d'intersection de deux représentations graphiques",
        statement: `On considère deux fonctions affines :\n- $f(x) = ${this.formatPoly([a1, b1])}$\n- $g(x) = ${this.formatPoly([a2, b2])}$\n\nLeurs droites représentatives $d_f$ et $d_g$ se coupent en un point $K(x ; y)$.\n**Quelle est l'abscisse $x$ de ce point d'intersection ?**`,
        type: 'exact',
        answer: String(xInt),
        hint1: `Au point d'intersection, les deux fonctions ont la même valeur : $f(x) = g(x)$.\nRésous l'équation : $${this.formatPoly([a1, b1])} = ${this.formatPoly([a2, b2])}$.`,
        solution: `Au point d'intersection $K$, $f(x) = g(x)$ :\n$$${this.formatPoly([a1, b1])} = ${this.formatPoly([a2, b2])}$$\n$$${a1}x - (${a2}x) = ${b1 === 0 ? b2 : `${b2} - (${b1})`}$$\n$$${a1 - a2}x = ${b2 - b1}$$${a1 - a2 === 1 ? '' : `\n$$x = \\frac{${b2 - b1}}{${a1 - a2}} = ${xInt}$$`}\n*(L'ordonnée vaut alors $y = f(${xInt}) = ${yInt}$, donc $K(${xInt} ; ${yInt})$)*`
      };
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org1() {
      const a = rnd(2, 5), x = -rnd(2, 5), b = rnd(1, 9), y = a * x * x - b;
      return {
        type: 'relations', sujet: 'calculer une image', intro: `Soit $f(x) = ${a}x^2 - ${b}$. ${nom()} calcule l'image de $${x}$.`, fausse: 2,
        lignes: [`$f(${x}) = ${a} \\times (${x})^2 - ${b}$`, `$f(${x}) = (${a * x})^2 - ${b}$`, `$f(${x}) = ${a * a * x * x - b}$`], v: { f: (t) => a * t * t - b },
        pourquoi: `Le carré ne porte que sur $${x}$ : on calcule $(${x})^2 = ${x * x}$, puis on multiplie par $${a}$.`,
        correction: `$f(${x}) = ${a} \\times ${x * x} - ${b} = ${y}$.`,
        demande: `Quelle est l'image de $${x}$ par $f$ ?`, reponse: y, cible: String(y),
        indice: 'Dans $' + a + 'x^2$, sur quoi porte l\'exposant ?', indice2: 'Les puissances sont prioritaires sur la multiplication.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org1"] = "16bca6";
