// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
getPythagoreanTriple(allowDecimals = true) {
    const primitiveTriples = [
      [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]
    ];
    const scales = allowDecimals
      ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
      : [1, 2, 3, 4, 5, 6, 8, 10];
    const pool = [];
    for (const base of primitiveTriples) {
      for (const k of scales) {
        const c = base[2] * k;
        if (c > 60) continue;
        if (!Number.isInteger(k) && c > 30) continue;
        pool.push([base, k]);
      }
    }
    const [base, k] = this.randChoice(pool);
    const a = +(base[0] * k).toFixed(2);
    const b = +(base[1] * k).toFixed(2);
    const c = +(base[2] * k).toFixed(2);
    return { a, b, c };
  },
buildRightTriangleSvg({
    name = "ABC",
    right = "A",
    hyp = "BC",
    s1 = "AB",
    s2 = "AC",
    lenHyp = null,
    lenS1 = null,
    lenS2 = null,
    unknown = null,
    showRightAngle = true,
    unit = "cm",
    orientation = 0
  }) {
    let o1 = hyp.replace(right, '')[0] || 'B';
    let o2 = hyp.replace(right, '').replace(o1, '')[0] || 'C';
    if (s1 && s1.includes(o2)) {
      const tmp = o1;
      o1 = o2;
      o2 = tmp;
    }
    const w = 270;
    const h = 175;
    const ori = (orientation !== undefined && orientation !== null) ? orientation : this.randInt(0, 3);
    let rPt, o1Pt, o2Pt;
    let rLabel, o1Label, o2Label;
    let s1LabelPt, s2LabelPt, hypLabelPt;
    let raSquare;
    if (ori === 0) {
      rPt = { x: 50, y: 135 };
      o1Pt = { x: 220, y: 135 };
      o2Pt = { x: 50, y: 35 };
      rLabel = { x: 34, y: 152 };
      o1Label = { x: 236, y: 140 };
      o2Label = { x: 50, y: 22 };
      s1LabelPt = { x: 135, y: 154 };
      s2LabelPt = { x: 28, y: 85 };
      hypLabelPt = { x: 148, y: 75 };
      raSquare = "M 50,123 L 62,123 L 62,135";
    } else if (ori === 1) {
      rPt = { x: 220, y: 135 };
      o1Pt = { x: 50, y: 135 };
      o2Pt = { x: 220, y: 35 };
      rLabel = { x: 236, y: 152 };
      o1Label = { x: 34, y: 140 };
      o2Label = { x: 220, y: 22 };
      s1LabelPt = { x: 135, y: 154 };
      s2LabelPt = { x: 242, y: 85 };
      hypLabelPt = { x: 122, y: 75 };
      raSquare = "M 220,123 L 208,123 L 208,135";
    } else if (ori === 2) {
      rPt = { x: 50, y: 40 };
      o1Pt = { x: 220, y: 40 };
      o2Pt = { x: 50, y: 140 };
      rLabel = { x: 34, y: 28 };
      o1Label = { x: 236, y: 44 };
      o2Label = { x: 48, y: 158 };
      s1LabelPt = { x: 135, y: 24 };
      s2LabelPt = { x: 28, y: 90 };
      hypLabelPt = { x: 148, y: 104 };
      raSquare = "M 50,52 L 62,52 L 62,40";
    } else {
      rPt = { x: 220, y: 40 };
      o1Pt = { x: 50, y: 40 };
      o2Pt = { x: 220, y: 140 };
      rLabel = { x: 236, y: 28 };
      o1Label = { x: 34, y: 44 };
      o2Label = { x: 220, y: 158 };
      s1LabelPt = { x: 135, y: 24 };
      s2LabelPt = { x: 242, y: 90 };
      hypLabelPt = { x: 122, y: 104 };
      raSquare = "M 220,52 L 208,52 L 208,40";
    }
    const uSuffix = unit ? ` ${unit}` : '';
    const textHyp = (unknown === 'hyp' || lenHyp === '?') ? `?${uSuffix}` : (lenHyp !== null ? `${lenHyp}${uSuffix}` : '');
    const textS1 = (unknown === 's1' || lenS1 === '?') ? `?${uSuffix}` : (lenS1 !== null ? `${lenS1}${uSuffix}` : '');
    const textS2 = (unknown === 's2' || lenS2 === '?') ? `?${uSuffix}` : (lenS2 !== null ? `${lenS2}${uSuffix}` : '');
    let highlightPath = '';
    if (unknown === 'hyp' || lenHyp === '?') {
      highlightPath = `<line x1="${o1Pt.x}" y1="${o1Pt.y}" x2="${o2Pt.x}" y2="${o2Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
    } else if (unknown === 's1' || lenS1 === '?') {
      highlightPath = `<line x1="${rPt.x}" y1="${rPt.y}" x2="${o1Pt.x}" y2="${o1Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
    } else if (unknown === 's2' || lenS2 === '?') {
      highlightPath = `<line x1="${rPt.x}" y1="${rPt.y}" x2="${o2Pt.x}" y2="${o2Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
    }
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <polygon points="${rPt.x},${rPt.y} ${o1Pt.x},${o1Pt.y} ${o2Pt.x},${o2Pt.y}" fill="rgba(59, 130, 246, 0.05)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round" />\n` +
      (highlightPath ? `  ${highlightPath}\n` : '') +
      (showRightAngle ? `  <path d="${raSquare}" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.8" />\n` : '') +
      `  <text x="${rLabel.x}" y="${rLabel.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${right}</text>\n` +
      `  <text x="${o1Label.x}" y="${o1Label.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${o1}</text>\n` +
      `  <text x="${o2Label.x}" y="${o2Label.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${o2}</text>\n` +
      (textS1 ? `  ${this.buildSvgPill(s1LabelPt.x, s1LabelPt.y, textS1, unknown === 's1' || lenS1 === '?')}\n` : '') +
      (textS2 ? `  ${this.buildSvgPill(s2LabelPt.x, s2LabelPt.y, textS2, unknown === 's2' || lenS2 === '?')}\n` : '') +
      (textHyp ? `  ${this.buildSvgPill(hypLabelPt.x, hypLabelPt.y, textHyp, unknown === 'hyp' || lenHyp === '?')}\n` : '') +
      `</svg>\n</div>\n\n`;
  },
buildLadderSvg({ L = 10, d = 6, h = '?', unknown = null }) {
    const w = 280;
    const height = 180;
    const pFoot = { x: 75, y: 145 };
    const pTop = { x: 210, y: 35 };
    const isUnkL = (unknown === 'L' || L === '?' || L === '? m');
    const isUnkH = (unknown === 'h' || h === '?' || h === '? m');
    const isUnkD = (unknown === 'd' || d === '?' || d === '? m');
    const strL = isUnkL ? 'L = ? m' : `L = ${L} m`;
    const strD = isUnkD ? 'd = ? m' : `d = ${d} m`;
    const strH = isUnkH ? 'h = ? m' : `h = ${h} m`;
    const ladderColor = isUnkL ? '#ef4444' : '#b45309';
    const rungColor = isUnkL ? '#dc2626' : '#d97706';
    const rungs = [];
    for (let i = 1; i <= 6; i++) {
      const t = i / 7;
      const rx = pFoot.x + t * (pTop.x - pFoot.x);
      const ry = pFoot.y + t * (pTop.y - pFoot.y);
      const dx = pTop.x - pFoot.x;
      const dy = pTop.y - pFoot.y;
      const len = Math.hypot(dx, dy);
      const nx = -dy / len * 6;
      const ny = dx / len * 6;
      rungs.push(`<line x1="${Math.round(rx - nx)}" y1="${Math.round(ry - ny)}" x2="${Math.round(rx + nx)}" y2="${Math.round(ry + ny)}" stroke="${rungColor}" stroke-width="1.8" />`);
    }
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <line x1="20" y1="145" x2="265" y2="145" stroke="var(--text-main, #334155)" stroke-width="2.5" />\n` +
      `  <path d="M 30,145 L 20,155 M 70,145 L 60,155 M 110,145 L 100,155 M 150,145 L 140,155 M 190,145 L 180,155 M 230,145 L 220,155" stroke="#94a3b8" stroke-width="1.2" />\n` +
      `  <line x1="210" y1="20" x2="210" y2="145" stroke="#64748b" stroke-width="4" stroke-linecap="round" />\n` +
      `  <path d="M 210,133 L 198,133 L 198,145" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.6" />\n` +
      `  <line x1="${pFoot.x}" y1="${pFoot.y}" x2="${pTop.x}" y2="${pTop.y}" stroke="${ladderColor}" stroke-width="2.6" stroke-linecap="round" />\n` +
      `  ${rungs.join('\n  ')}\n` +
      `  ${this.buildSvgPill(130, 80, strL, isUnkL)}\n` +
      `  ${this.buildSvgPill(142, 163, strD, isUnkD)}\n` +
      `  ${this.buildSvgPill(238, 90, strH, isUnkH)}\n` +
      `</svg>\n</div>\n\n`;
  },
buildBoxSvg({ L = 12, l = 4, h = 3, D = '?' }) {
    const w = 280;
    const height = 180;
    const A = { x: 50, y: 140 };
    const B = { x: 170, y: 140 };
    const F = { x: 170, y: 70 };
    const E = { x: 50, y: 70 };
    const D_pt = { x: 100, y: 110 };
    const C = { x: 220, y: 110 };
    const G = { x: 220, y: 40 };
    const H = { x: 100, y: 40 };
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <line x1="${A.x}" y1="${A.y}" x2="${D_pt.x}" y2="${D_pt.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
      `  <line x1="${D_pt.x}" y1="${D_pt.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
      `  <line x1="${D_pt.x}" y1="${D_pt.y}" x2="${H.x}" y2="${H.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
      `  <line x1="${A.x}" y1="${A.y}" x2="${G.x}" y2="${G.y}" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3" />\n` +
      `  <polygon points="${A.x},${A.y} ${B.x},${B.y} ${F.x},${F.y} ${E.x},${E.y}" fill="rgba(59, 130, 246, 0.05)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <polygon points="${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}" fill="rgba(59, 130, 246, 0.08)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <polygon points="${B.x},${B.y} ${C.x},${C.y} ${G.x},${G.y} ${F.x},${F.y}" fill="rgba(59, 130, 246, 0.03)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <text x="${A.x - 12}" y="${A.y + 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">A</text>\n` +
      `  <text x="${B.x + 8}" y="${B.y + 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">B</text>\n` +
      `  <text x="${C.x + 8}" y="${C.y + 4}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">C</text>\n` +
      `  <text x="${G.x + 8}" y="${G.y}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">G</text>\n` +
      `  ${this.buildSvgPill(110, 155, `L = ${L} cm`, false)}\n` +
      `  ${this.buildSvgPill(206, 135, `l = ${l} cm`, false)}\n` +
      `  ${this.buildSvgPill(202, 75, `h = ${h} cm`, false)}\n` +
      `  ${this.buildSvgPill(130, 95, `AG = ?`, true)}\n` +
      `</svg>\n</div>\n\n`;
  },
generateG0(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const H2P = "Rappel (théorème de Pythagore) : dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.";
    const H2R = "Rappel : dans un triangle, si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle (réciproque du théorème de Pythagore) ; s'il n'est pas égal, le triangle n'est pas rectangle (conséquence du théorème de Pythagore).";
    const f = (x) => this._h3b_f(x), ft = (x) => this._h3b_ft(x), sq = (x) => +(x * x).toFixed(4);
    const legacy = () => this._h3b_fixLegacy(this._h3b_legacyG0(t), t === 2
      ? "Rappel : si le triangle est rectangle, on isole le carré cherché : (côté de l'angle droit)² = (hypoténuse)² − (autre côté)²."
      : t === 4 ? "Rappel : une arête verticale d'un pavé droit est perpendiculaire à toutes les droites de la base qui passent par son pied : on obtient ainsi un triangle rectangle dans l'espace." : H2P, [
      [/hypoténuse/, "Le triangle est rectangle en $A$ : l'hypoténuse est $[BC]$. Écris l'égalité de Pythagore, calcule $BC^2$, puis prends la racine carrée."],
      [/côté de l'angle droit/, "L'hypoténuse est $[FG]$ : écris l'égalité de Pythagore puis isole $EG^2$ (c'est une différence de deux carrés)."],
      [/pavé/, "Procède en deux temps : calcule d'abord la diagonale $[AC]$ de la face du bas (triangle $ABC$ rectangle en $B$), puis utilise le triangle $ACG$, rectangle en $C$."]
    ]);
    const idHyp = () => {
      const [R, X, Y] = this._h3b_names3();
      return this._h3b_mk({
        title: "Identifier l'hypoténuse", type: 'mcq',
        statement: `Le triangle $${X}${R}${Y}$ est rectangle en $${R}$.\n**Quel côté est l'hypoténuse de ce triangle ?**`,
        options: [`$[${X}${Y}]$`, `$[${R}${X}]$`, `$[${R}${Y}]$`, `On ne peut pas le savoir sans les longueurs`],
        hint1: "Repère l'angle droit : l'hypoténuse est le côté qui ne passe pas par le sommet de l'angle droit.",
        hint2: "Rappel : dans un triangle rectangle, l'hypoténuse est le côté opposé à l'angle droit ; c'est aussi le plus long côté.",
        solution: `L'angle droit est en $${R}$. L'hypoténuse est le côté opposé à l'angle droit, c'est-à-dire le côté qui ne contient pas le point $${R}$ : c'est $[${X}${Y}]$.`,
        _v: { k: 'G0.idHyp', R, X, Y }
      });
    };
    const egal = () => {
      const [R, X, Y] = this._h3b_names3();
      const fig = this._h3b_rtFig(R, X, Y, null, null, null, null);
      return this._h3b_mk({
        title: "Écrire l'égalité de Pythagore", type: 'mcq',
        statement: `${fig}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$.\n**Quelle égalité est vraie d'après le théorème de Pythagore ?**`,
        options: [`$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$`, `$${R}${X}^2 = ${X}${Y}^2 + ${R}${Y}^2$`, `$${X}${Y} = ${R}${X} + ${R}${Y}$`, `$${R}${Y}^2 = ${R}${X}^2 + ${X}${Y}^2$`],
        hint1: `Commence par repérer l'hypoténuse : le côté opposé à l'angle droit en $${R}$.`,
        hint2: H2P,
        solution: `L'hypoténuse est $[${X}${Y}]$ (côté opposé à l'angle droit). D'après le théorème de Pythagore, son carré est égal à la somme des carrés des deux autres côtés :\n$$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$$\nAttention : on additionne les **carrés** des longueurs, pas les longueurs elles-mêmes.`,
        _v: { k: 'G0.egal', R, X, Y }
      });
    };
    const arrondi = (mode) => () => {
      const [R, X, Y] = this._h3b_names3();
      let a, b; do { a = this.randInt(3, 15); b = this.randInt(3, 15); } while (Number.isInteger(Math.sqrt(a * a + b * b)) || a === b);
      if (mode === 'hyp') {
        const c2 = a * a + b * b; const c = Math.sqrt(c2);
        return this._h3b_mk({
          title: "Calculer l'hypoténuse (valeur arrondie)",
          statement: `${this._h3b_rtFig(R, X, Y, a + ' cm', b + ' cm', '?', 'hyp')}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$ avec $${R}${X} = ${a}\\text{ cm}$ et $${R}${Y} = ${b}\\text{ cm}$.\n**Calculer $${X}${Y}$, en cm, arrondie au dixième.**`,
          answer: this._h3b_num(c, 1),
          hint1: `$[${X}${Y}]$ est l'hypoténuse : calcule $${X}${Y}^2$ comme une somme de deux carrés, puis prends la racine carrée à la calculatrice.`,
          hint2: H2P,
          solution: `Étape 1 : le triangle $${R}${X}${Y}$ est rectangle en $${R}$, donc d'après le théorème de Pythagore :\n$$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c2}$$\nÉtape 2 : $${X}${Y} = \\sqrt{${c2}} \\approx ${f(+c.toFixed(1))}$.\nConclusion : $${X}${Y} \\approx ${f(+c.toFixed(1))}\\text{ cm}$ (au dixième).`,
          _v: { k: 'G0.hyp', a, b, d: 1 }
        });
      }
      const c = Math.max(a, b) + this.randInt(1, 6); const l = Math.min(a, b);
      const x2 = c * c - l * l; const x = Math.sqrt(x2);
      if (Number.isInteger(x)) return arrondi('hyp')();
      return this._h3b_mk({
        title: "Calculer un côté de l'angle droit (valeur arrondie)",
        statement: `${this._h3b_rtFig(R, X, Y, l + ' cm', '?', c + ' cm', 's2')}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$ avec $${X}${Y} = ${c}\\text{ cm}$ et $${R}${X} = ${l}\\text{ cm}$.\n**Calculer $${R}${Y}$, en cm, arrondie au dixième.**`,
        answer: this._h3b_num(x, 1),
        hint1: `Écris l'égalité de Pythagore avec l'hypoténuse $[${X}${Y}]$, puis isole $${R}${Y}^2$ : c'est une **différence** de deux carrés.`,
        hint2: H2P,
        solution: `Étape 1 : le triangle est rectangle en $${R}$, d'hypoténuse $[${X}${Y}]$. D'après le théorème de Pythagore :\n$$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$$\nÉtape 2 : on isole $${R}${Y}^2$ :\n$$${R}${Y}^2 = ${X}${Y}^2 - ${R}${X}^2 = ${c}^2 - ${l}^2 = ${c * c} - ${l * l} = ${x2}$$\nÉtape 3 : $${R}${Y} = \\sqrt{${x2}} \\approx ${f(+x.toFixed(1))}$.\nConclusion : $${R}${Y} \\approx ${f(+x.toFixed(1))}\\text{ cm}$.`,
        _v: { k: 'G0.cote', c, l, d: 1 }
      });
    };
    const recip = (dec) => () => {
      const V = this._h3b_names3();
      const tr = this.randChoice(this._h3b_triples(dec ? 30 : 60, dec)).slice();
      const isR = Math.random() < 0.55;
      if (!isR) tr[2] = +(tr[2] + this.randChoice(dec ? [-0.5, 0.5, 1] : [-1, 1, 2])).toFixed(2);
      const sides = {}; sides[V[1] + V[2]] = tr[2]; sides[V[0] + V[1]] = tr[0]; sides[V[0] + V[2]] = tr[1];
      const order = this.shuffle(Object.keys(sides));
      const big = V[1] + V[2], s1 = V[0] + V[1], s2 = V[0] + V[2];
      const c2 = sq(tr[2]), a2 = sq(tr[0]), b2 = sq(tr[1]), sum = +(a2 + b2).toFixed(4);
      const opts = [`Oui, il est rectangle en $${V[0]}$`, `Oui, il est rectangle en $${V[1]}$`, `Oui, il est rectangle en $${V[2]}$`, `Non, il n'est pas rectangle`];
      const good = isR ? opts[0] : opts[3];
      const ctx = dec ? this.randChoice(['Un menuisier découpe une équerre en bois', "Une architecte dessine le plan d'un toit", 'Un élève trace un triangle']) : 'On considère un triangle';
      return this._h3b_mk({
        title: dec ? "Démontrer qu'un triangle est rectangle ou non (décimaux)" : "Le triangle est-il rectangle ? En quel sommet ?",
        type: 'mcq',
        statement: `${ctx} $${V.join('')}$ tel que ${order.map(k => `$${k} = ${f(sides[k])}\\text{ cm}$`).join(', ')}.\n**Ce triangle est-il rectangle ? Si oui, en quel sommet ?**`,
        options: [good, ...opts.filter(o => o !== good)],
        hint1: `Repère le plus grand côté, puis compare son carré à la somme des carrés des deux autres côtés.`,
        hint2: H2R,
        solution: `Étape 1 : le plus grand côté est $[${big}]$ : $${big}^2 = ${f(tr[2])}^2 = ${f(c2)}$.\nÉtape 2 : $${s1}^2 + ${s2}^2 = ${f(tr[0])}^2 + ${f(tr[1])}^2 = ${f(a2)} + ${f(b2)} = ${f(sum)}$.\n` +
          (isR ? `Étape 3 : on constate que $${big}^2 = ${s1}^2 + ${s2}^2$. D'après la **réciproque du théorème de Pythagore**, le triangle $${V.join('')}$ est rectangle en $${V[0]}$ (sommet opposé au plus grand côté).`
            : `Étape 3 : $${f(c2)} \\neq ${f(sum)}$, donc $${big}^2 \\neq ${s1}^2 + ${s2}^2$. D'après la **conséquence (contraposée) du théorème de Pythagore**, le triangle $${V.join('')}$ n'est pas rectangle.`),
        _v: { k: 'G0.recip', V, s: sides }
      });
    };
    const ladder = () => {
      const tr = this.randChoice(this._h3b_triples(13, true).filter(x => x[2] >= 2.5));
      const L = tr[2], d = tr[0], h = tr[1];
      return this._h3b_mk({
        title: "Problème : l'échelle contre le mur",
        statement: `${this.buildLadderSvg({ L: ft(L), d: ft(d), h: '?', unknown: 'h' })}Une échelle de $${f(L)}\\text{ m}$ est appuyée contre un mur vertical. Son pied est posé sur le sol horizontal à $${f(d)}\\text{ m}$ du mur.\n**À quelle hauteur $h$ (en m) le haut de l'échelle touche-t-il le mur ?**`,
        answer: this._h3b_num(h, 2),
        hint1: "Le mur, le sol et l'échelle forment un triangle rectangle : quelle longueur joue le rôle de l'hypoténuse ?",
        hint2: H2P,
        solution: `Le mur est perpendiculaire au sol : le triangle formé est rectangle, d'hypoténuse l'échelle ($${f(L)}\\text{ m}$).\nD'après le théorème de Pythagore : $L^2 = d^2 + h^2$, donc\n$$h^2 = ${f(L)}^2 - ${f(d)}^2 = ${f(sq(L))} - ${f(sq(d))} = ${f(sq(h))}$$\n$$h = \\sqrt{${f(sq(h))}} = ${f(h)}$$\nLe haut de l'échelle est à $${f(h)}\\text{ m}$ du sol.`,
        _v: { k: 'G0.cote', c: L, l: d, d: 2 }
      });
    };
    const diagRect = () => {
      const ctx = this.randChoice([['un écran rectangulaire', 'cm'], ['un portail rectangulaire', 'cm'], ['un terrain de sport rectangulaire', 'm'], ['une plaque de verre rectangulaire', 'cm']]);
      const L = this.randInt(8, 40), l = this.randInt(5, L - 1);
      const d2 = L * L + l * l, d = Math.sqrt(d2), dr = +d.toFixed(1);
      const exact = Number.isInteger(d);
      return this._h3b_mk({
        title: "Diagonale d'un rectangle",
        statement: `On considère ${ctx[0]} de longueur $${L}\\text{ ${ctx[1]}}$ et de largeur $${l}\\text{ ${ctx[1]}}$.\n**Calculer la longueur de sa diagonale, en ${ctx[1]}${exact ? '' : ', arrondie au dixième'}.**`,
        answer: this._h3b_num(d, 1),
        hint1: "Une diagonale partage le rectangle en deux triangles rectangles : la diagonale en est l'hypoténuse.",
        hint2: H2P,
        solution: `Les angles d'un rectangle sont droits : la diagonale est l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent $${L}$ et $${l}$.\nD'après le théorème de Pythagore :\n$$d^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d2}$$\n$$d = \\sqrt{${d2}} ${exact ? '=' : '\\approx'} ${f(dr)}$$\nLa diagonale mesure ${exact ? '' : 'environ '}$${f(dr)}\\text{ ${ctx[1]}}$.`,
        _v: { k: 'G0.hyp', a: L, b: l, d: 1 }
      });
    };
    const hauteur = () => {
      const [A, B, C] = this._h3b_names3(); const H = 'H';
      const tr = this.randChoice(this._h3b_triples(40, false)); const sw = Math.random() < 0.5;
      const AH = sw ? tr[0] : tr[1], BH = sw ? tr[1] : tr[0], AB = tr[2];
      const HC = this.randInt(2, 15);
      const pts = [{ x: -BH, y: 0 }, { x: 0, y: AH }, { x: HC, y: 0 }, { x: 0, y: 0 }];
      const fit = this._h3b_fit(pts, 290, 180, 34); const P = pts.map(p => fit(p.x, p.y));
      const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
      let s = this._h3b_pg([P[0], P[1], P[2]]) + this._h3b_ln(P[1], P[3], { dash: '5,3', c: 'var(--primary, #2563eb)' }) + this._h3b_ra(P[3], P[2], P[1]);
      s += this._h3b_lbl(P[0], G, B) + this._h3b_lbl(P[1], G, A) + this._h3b_lbl(P[2], G, C) + this._h3b_tx(P[3].x, P[3].y + 18, H);
      s += this._h3b_side(P[0], P[1], G, AB + ' cm') + this._h3b_side(P[3], P[2], { x: G.x, y: G.y - 40 }, HC + ' cm') + this.buildSvgPill(P[3].x + 26, (P[1].y + P[3].y) / 2, AH + ' cm');
      const BC = BH + HC;
      return this._h3b_mk({
        title: 'Pythagore dans un triangle quelconque (hauteur)',
        statement: `${this._h3b_svg(290, 180, s)}Dans le triangle $${A}${B}${C}$, le point $${H}$ est le pied de la hauteur issue de $${A}$ : $${H} \\in [${B}${C}]$ et $(${A}${H}) \\perp (${B}${C})$.\nOn donne $${A}${B} = ${AB}\\text{ cm}$, $${A}${H} = ${AH}\\text{ cm}$ et $${H}${C} = ${HC}\\text{ cm}$.\n**Calculer la longueur $${B}${C}$ en cm.**`,
        answer: String(BC),
        hint1: `$${B}${C} = ${B}${H} + ${H}${C}$ : il manque $${B}${H}$, que l'on calcule dans le triangle $${A}${B}${H}$, rectangle en $${H}$.`,
        hint2: H2P,
        solution: `Étape 1 : le triangle $${A}${B}${H}$ est rectangle en $${H}$, d'hypoténuse $[${A}${B}]$. D'après le théorème de Pythagore :\n$$${B}${H}^2 = ${A}${B}^2 - ${A}${H}^2 = ${AB}^2 - ${AH}^2 = ${AB * AB} - ${AH * AH} = ${BH * BH}$$\ndonc $${B}${H} = \\sqrt{${BH * BH}} = ${BH}\\text{ cm}$.\nÉtape 2 : $${H}$ appartient au segment $[${B}${C}]$, donc $${B}${C} = ${B}${H} + ${H}${C} = ${BH} + ${HC} = ${BC}$.\nConclusion : $${B}${C} = ${BC}\\text{ cm}$.`,
        _v: { k: 'G0.hauteur', AB, AH, HC }
      });
    };
    const perim = () => {
      const [R, X, Y] = this._h3b_names3();
      const tr = this.randChoice(this._h3b_triples(40, true)); const sw = Math.random() < 0.5;
      const leg = sw ? tr[0] : tr[1], other = sw ? tr[1] : tr[0], hyp = tr[2];
      const P = +(leg + other + hyp).toFixed(2);
      return this._h3b_mk({
        title: "Périmètre d'un triangle rectangle",
        statement: `${this._h3b_rtFig(R, X, Y, ft(leg) + ' cm', null, ft(hyp) + ' cm', null)}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$, avec $${X}${Y} = ${f(hyp)}\\text{ cm}$ et $${R}${X} = ${f(leg)}\\text{ cm}$.\n**Calculer le périmètre du triangle $${R}${X}${Y}$, en cm.**`,
        answer: this._h3b_num(P, 2),
        hint1: `Pour le périmètre, il faut les trois côtés : calcule d'abord $${R}${Y}$ avec le théorème de Pythagore.`,
        hint2: H2P,
        solution: `Étape 1 : d'après le théorème de Pythagore dans le triangle $${R}${X}${Y}$ rectangle en $${R}$ :\n$$${R}${Y}^2 = ${X}${Y}^2 - ${R}${X}^2 = ${f(hyp)}^2 - ${f(leg)}^2 = ${f(sq(hyp))} - ${f(sq(leg))} = ${f(sq(other))}$$\ndonc $${R}${Y} = ${f(other)}\\text{ cm}$.\nÉtape 2 : périmètre $= ${f(leg)} + ${f(other)} + ${f(hyp)} = ${f(P)}$.\nConclusion : le périmètre vaut $${f(P)}\\text{ cm}$.`,
        _v: { k: 'G0.perim', hyp, leg }
      });
    };
    const raccourci = () => {
      const tr = this.randChoice(this._h3b_triples(60, false).filter(x => x[2] >= 10)); const sw = Math.random() < 0.5;
      const L = sw ? tr[1] : tr[0], l = sw ? tr[0] : tr[1], d = tr[2];
      const gain = L + l - d;
      const [who, pr] = this.randChoice([['Léa', 'elle'], ['Malik', 'il'], ['Inès', 'elle'], ['Hugo', 'il'], ['Sacha', 'il']]);
      return this._h3b_mk({
        title: 'Problème : le raccourci par la diagonale',
        statement: `Un champ rectangulaire mesure $${L}\\text{ m}$ sur $${l}\\text{ m}$. Pour aller d'un coin au coin opposé, ${who} peut longer deux côtés du champ ou le traverser en ligne droite (en diagonale).\n**Combien de mètres ${who} économise-t-${pr} en passant par la diagonale ?**`,
        answer: String(gain),
        hint1: "Calcule les deux trajets : le trajet le long des bords est une somme ; la diagonale est l'hypoténuse d'un triangle rectangle.",
        hint2: H2P,
        solution: `Étape 1 : trajet le long des bords : $${L} + ${l} = ${L + l}\\text{ m}$.\nÉtape 2 : la diagonale est l'hypoténuse d'un triangle rectangle de côtés $${L}$ et $${l}$ :\n$$d^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d * d}$$ donc $d = \\sqrt{${d * d}} = ${d}\\text{ m}$.\nÉtape 3 : économie : $${L + l} - ${d} = ${gain}$.\n${who} économise $${gain}\\text{ m}$.`,
        _v: { k: 'G0.raccourci', L, l }
      });
    };
    const aireRect = () => {
      const tr = this.randChoice(this._h3b_triples(40, true));
      const L = tr[1], l = tr[0], d = tr[2], A = +(L * l).toFixed(4);
      return this._h3b_mk({
        title: "Aire d'un rectangle connaissant sa diagonale",
        statement: `Un rectangle $ABCD$ a une diagonale $AC = ${f(d)}\\text{ cm}$ et une longueur $AB = ${f(L)}\\text{ cm}$.\n**Calculer l'aire de ce rectangle, en $\\text{cm}^2$.**`,
        answer: this._h3b_num(A, 4),
        hint1: "Il manque la largeur $BC$ : le triangle $ABC$ est rectangle en $B$.",
        hint2: H2P,
        solution: `Étape 1 : $ABCD$ est un rectangle donc le triangle $ABC$ est rectangle en $B$. D'après le théorème de Pythagore :\n$$BC^2 = AC^2 - AB^2 = ${f(d)}^2 - ${f(L)}^2 = ${f(sq(d))} - ${f(sq(L))} = ${f(sq(l))}$$\ndonc $BC = ${f(l)}\\text{ cm}$.\nÉtape 2 : aire $= AB \\times BC = ${f(L)} \\times ${f(l)} = ${f(A)}$.\nL'aire du rectangle est $${f(A)}\\text{ cm}^2$.`,
        _v: { k: 'G0.aireRect', d, L }
      });
    };
    const slide = () => {
      const L = this.randChoice([3, 4, 5, 6]); const d1 = this.randChoice([0.8, 1, 1.2, 1.4]); const d2 = +(d1 + this.randChoice([0.3, 0.4, 0.5, 0.6])).toFixed(1);
      const h1 = Math.sqrt(L * L - d1 * d1), h2 = Math.sqrt(L * L - d2 * d2);
      const g = h1 - h2;
      const rac = (v, h) => `\\sqrt{${f(v)}}${Math.abs(h - +h.toFixed(2)) < 1e-9 ? ` = ${f(+h.toFixed(2))}` : ''}`;
      if (Math.abs((g * 100) % 1 - 0.5) < 0.03) return slide();
      return this._h3b_mk({
        title: "Problème type brevet : l'échelle qui glisse",
        statement: `${this.buildLadderSvg({ L, d: ft(d1), h: '?', unknown: 'h' })}Une échelle de $${L}\\text{ m}$ est appuyée contre un mur vertical, son pied étant à $${f(d1)}\\text{ m}$ du mur. Le pied de l'échelle glisse et s'éloigne du mur : il se retrouve à $${f(d2)}\\text{ m}$ du mur.\n**De combien de mètres le haut de l'échelle est-il descendu ? Arrondir au centimètre (au centième de mètre).**`,
        answer: this._h3b_num(g, 2),
        hint1: "Calcule la hauteur atteinte dans chacune des deux positions (deux triangles rectangles d'hypoténuse l'échelle), puis fais la différence. Ne pas arrondir trop tôt.",
        hint2: H2P,
        solution: `Étape 1 (première position) : d'après le théorème de Pythagore, $h_1^2 = ${L}^2 - ${f(d1)}^2 = ${f(sq(L))} - ${f(sq(d1))} = ${f(sq(L) - sq(d1))}$, donc $h_1 = ${rac(sq(L) - sq(d1), h1)}\\text{ m}$.\nÉtape 2 (seconde position) : $h_2^2 = ${L}^2 - ${f(d2)}^2 = ${f(sq(L))} - ${f(sq(d2))} = ${f(sq(L) - sq(d2))}$, donc $h_2 = ${rac(sq(L) - sq(d2), h2)}\\text{ m}$.\nÉtape 3 : on calcule la différence à la calculatrice, sans arrondir $h_1$ et $h_2$ avant la fin : $h_1 - h_2 = \\sqrt{${f(sq(L) - sq(d1))}} - \\sqrt{${f(sq(L) - sq(d2))}} \\approx ${f(+g.toFixed(2))}$.\nLe haut de l'échelle est descendu d'environ $${f(+g.toFixed(2))}\\text{ m}$.`,
        _v: { k: 'G0.slide', L, d1, d2 }
      });
    };
    const recipAire = () => {
      const V = this._h3b_names3();
      const tr = this.randChoice(this._h3b_triples(40, true));
      const sides = {}; sides[V[1] + V[2]] = tr[2]; sides[V[0] + V[1]] = tr[0]; sides[V[0] + V[2]] = tr[1];
      const order = this.shuffle(Object.keys(sides));
      const A = +(tr[0] * tr[1] / 2).toFixed(4);
      return this._h3b_mk({
        title: 'Problème type brevet : démontrer puis calculer une aire',
        statement: `Un jardin triangulaire $${V.join('')}$ a pour côtés ${order.map(k => `$${k} = ${f(sides[k])}\\text{ m}$`).join(', ')}.\n**Calculer l'aire du jardin, en $\\text{m}^2$.**`,
        answer: this._h3b_num(A, 4),
        hint1: "Utilise la réciproque du théorème de Pythagore avec le plus grand côté ; une fois l'angle droit trouvé, les deux autres côtés sont la base et la hauteur.",
        hint2: "Rappel : aire d'un triangle rectangle = (produit des côtés de l'angle droit) ÷ 2. " + H2R,
        solution: `1. Le plus grand côté est $[${V[1]}${V[2]}]$ : $${V[1]}${V[2]}^2 = ${f(tr[2])}^2 = ${f(sq(tr[2]))}$ et $${V[0]}${V[1]}^2 + ${V[0]}${V[2]}^2 = ${f(sq(tr[0]))} + ${f(sq(tr[1]))} = ${f(sq(tr[0]) + sq(tr[1]))}$.\nL'égalité est vérifiée, donc d'après la réciproque du théorème de Pythagore, le triangle est rectangle en $${V[0]}$.\n2. Les côtés de l'angle droit sont $[${V[0]}${V[1]}]$ et $[${V[0]}${V[2]}]$ :\n$$\\mathcal{A} = \\frac{${f(tr[0])} \\times ${f(tr[1])}}{2} = ${f(A)}$$\nL'aire du jardin est $${f(A)}\\text{ m}^2$.`,
        _v: { k: 'G0.recipAire', a: tr[0], b: tr[1] }
      });
    };
    const chaine = () => {
      const T = this._h3b_triples(60, false);
      const pairs = [];
      for (const t1 of T) for (const t2 of T) if ((t2[0] === t1[2] || t2[1] === t1[2]) && t2[2] <= 60) pairs.push([t1, t2]);
      const [t1, t2] = this.randChoice(pairs);
      const AB = t1[0], BC = t1[1], AC = t1[2]; const CD = t2[0] === AC ? t2[1] : t2[0];
      const isR = Math.random() < 0.6; let AD = isR ? t2[2] : t2[2] + this.randChoice([-1, 1]); if (AD <= Math.max(AC, CD)) AD = t2[2] + 1;
      const pts = [{ x: 0, y: AB }, { x: 0, y: 0 }, { x: BC, y: 0 }];
      const ux = (BC - 0) / AC, uy = (0 - AB) / AC;
      const D = { x: BC + CD * (-uy) * 1, y: 0 + CD * ux };
      pts.push(D);
      const fit = this._h3b_fit(pts, 300, 200, 30); const P = pts.map(p => fit(p.x, p.y));
      const Gc = { x: (P[0].x + P[1].x + P[2].x + P[3].x) / 4, y: (P[0].y + P[1].y + P[2].y + P[3].y) / 4 };
      let s = this._h3b_pg(P) + this._h3b_ln(P[0], P[2], { dash: '5,3', c: 'var(--primary, #2563eb)' }) + this._h3b_ra(P[1], P[0], P[2]);
      ['A', 'B', 'C', 'D'].forEach((l, i) => { s += this._h3b_lbl(P[i], Gc, l); });
      s += this._h3b_side(P[0], P[1], Gc, AB + ' cm') + this._h3b_side(P[1], P[2], Gc, BC + ' cm') + this._h3b_side(P[2], P[3], Gc, CD + ' cm') + this._h3b_side(P[3], P[0], Gc, AD + ' cm');
      const opts = ['Oui, rectangle en $C$', 'Oui, rectangle en $A$', 'Oui, rectangle en $D$', "Non, il n'est pas rectangle"];
      const good = isR ? opts[0] : opts[3];
      const AD2 = AD * AD, S = AC * AC + CD * CD;
      return this._h3b_mk({
        title: 'Problème type brevet : Pythagore puis sa réciproque', type: 'mcq',
        statement: `${this._h3b_svg(300, 200, s)}Sur la figure (qui n'est pas en vraie grandeur), le triangle $ABC$ est rectangle en $B$, avec $AB = ${AB}\\text{ cm}$ et $BC = ${BC}\\text{ cm}$. De plus $CD = ${CD}\\text{ cm}$ et $AD = ${AD}\\text{ cm}$.\n**Le triangle $ACD$ est-il rectangle ? Si oui, en quel sommet ?**`,
        options: [good, ...opts.filter(o => o !== good)],
        hint1: "Calcule d'abord $AC$ dans le triangle $ABC$ (théorème de Pythagore), puis étudie le triangle $ACD$ avec son plus grand côté.",
        hint2: H2P + ' ' + H2R,
        solution: `Étape 1 : dans le triangle $ABC$ rectangle en $B$, d'après le théorème de Pythagore : $AC^2 = ${AB}^2 + ${BC}^2 = ${AB * AB} + ${BC * BC} = ${AC * AC}$, donc $AC = ${AC}\\text{ cm}$.\nÉtape 2 : dans le triangle $ACD$, le plus grand côté est $[AD]$ : $AD^2 = ${AD}^2 = ${AD2}$ et $AC^2 + CD^2 = ${AC * AC} + ${CD * CD} = ${S}$.\n` +
          (isR ? `Étape 3 : $AD^2 = AC^2 + CD^2$, donc d'après la réciproque du théorème de Pythagore, le triangle $ACD$ est rectangle en $C$.` : `Étape 3 : $${AD2} \\neq ${S}$, donc d'après la conséquence du théorème de Pythagore, le triangle $ACD$ n'est pas rectangle.`),
        _v: { k: 'G0.chaine', AB, BC, CD, AD }
      });
    };
    const coneH = () => {
      const tr = this.randChoice(this._h3b_triples(30, false)); const sw = Math.random() < 0.5;
      const r = sw ? tr[0] : tr[1], h = sw ? tr[1] : tr[0], g = tr[2];
      const V = Math.PI * r * r * h / 3;
      return this._h3b_mk({
        title: "Problème type brevet : hauteur et volume d'un cône",
        statement: `Un cône de révolution de sommet $S$ a une base de centre $O$ et de rayon $OA = ${r}\\text{ cm}$. Sa génératrice $[SA]$ mesure $${g}\\text{ cm}$.\n**Calculer le volume du cône, en $\\text{cm}^3$, arrondi à l'unité.**`,
        answer: String(Math.round(V)),
        hint1: "La hauteur $[SO]$ est perpendiculaire à la base : le triangle $SOA$ est rectangle en $O$, d'hypoténuse la génératrice.",
        hint2: "Rappels : théorème de Pythagore ; volume d'un cône $\\mathcal{V} = \\frac{1}{3} \\times \\pi r^2 \\times h$.",
        solution: `1. Le triangle $SOA$ est rectangle en $O$. D'après le théorème de Pythagore : $SO^2 = SA^2 - OA^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $SO = ${h}\\text{ cm}$.\n2. $$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${Number.isInteger(r * r * h / 3) ? (r * r * h / 3) + '\\pi' : '\\frac{' + (r * r * h) + '\\pi}{3}'} \\approx ${Math.round(V)}$$\nLe volume du cône est d'environ $${Math.round(V)}\\text{ cm}^3$.`,
        _v: { k: 'G0.coneH', r, g }
      });
    };
    const fam = {
      1: [[legacy, 1.2], idHyp, egal, arrondi('hyp')],
      2: [legacy, arrondi('cote'), ladder, diagRect, recip(false)],
      3: [recip(true), hauteur, perim, raccourci, aireRect],
      4: [legacy, slide, recipAire, chaine, coneH]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G0'; q.tier = t;
    return q;
  },
_h3b_legacyG0(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const trip = this.getPythagoreanTriple(true);
      const swap = Math.random() < 0.5;
      const a = swap ? trip.b : trip.a;
      const b = swap ? trip.a : trip.b;
      const c = trip.c;
      const aSq = +(a * a).toFixed(2);
      const bSq = +(b * b).toFixed(2);
      const cSq = +(c * c).toFixed(2);
      const figSvg = this.buildRightTriangleSvg({
        name: "ABC",
        right: "A",
        hyp: "BC",
        s1: "AB",
        s2: "AC",
        lenS1: a,
        lenS2: b,
        lenHyp: '?',
        unknown: 'hyp',
        orientation: this.randInt(0, 3)
      });
      return {
        chapterId: 'G0',
        tier: 1,
        title: "Calcul de l'hypoténuse (Pythagore direct)",
        statement: `${figSvg}Soit un triangle $ABC$ rectangle en $A$ tel que $AB = ${a}\\text{ cm}$ et $AC = ${b}\\text{ cm}$.\n**Calculer la longueur de l'hypoténuse $[BC]$.**`,
        type: 'exact',
        answer: String(c),
        hint1: `Dans le triangle $ABC$ rectangle en $A$, d'après le théorème de Pythagore : $BC^2 = AB^2 + AC^2 = ${aSq} + ${bSq}$.`,
        solution: `Dans le triangle $ABC$ rectangle en $A$, d'après le théorème de Pythagore :\n$$BC^2 = AB^2 + AC^2$$\n$$BC^2 = ${a}^2 + ${b}^2 = ${aSq} + ${bSq} = ${cSq}$$\nComme $BC > 0$ :\n$$BC = \\sqrt{${cSq}} = ${c}\\text{ cm}$$`
      };
    } else if (t === 2) {
      const trip = this.getPythagoreanTriple(true);
      const a = trip.a;
      const b = trip.b;
      const c = trip.c;
      const aSq = +(a * a).toFixed(2);
      const bSq = +(b * b).toFixed(2);
      const cSq = +(c * c).toFixed(2);
      const figSvg = this.buildRightTriangleSvg({
        name: "EFG",
        right: "E",
        hyp: "FG",
        s1: "EF",
        s2: "EG",
        lenHyp: c,
        lenS1: a,
        lenS2: '?',
        unknown: 's2',
        orientation: this.randInt(0, 3)
      });
      return {
        chapterId: 'G0',
        tier: 2,
        title: "Calcul d'un côté de l'angle droit (Pythagore)",
        statement: `${figSvg}Soit un triangle $EFG$ rectangle en $E$ tel que l'hypoténuse $FG = ${c}\\text{ cm}$ et $EF = ${a}\\text{ cm}$.\n**Calculer la longueur du côté $[EG]$.**`,
        type: 'exact',
        answer: String(b),
        hint1: `Isoler $EG^2$ dans la formule de Pythagore : $EG^2 = FG^2 - EF^2 = ${cSq} - ${aSq}$.`,
        solution: `Dans le triangle $EFG$ rectangle en $E$, d'après le théorème de Pythagore :\n$$FG^2 = EF^2 + EG^2 \\implies EG^2 = FG^2 - EF^2$$\n$$EG^2 = ${c}^2 - ${a}^2 = ${cSq} - ${aSq} = ${bSq}$$\nComme $EG > 0$ :\n$$EG = \\sqrt{${bSq}} = ${b}\\text{ cm}$$`
      };
    } else if (t === 3) {
      const isRect = Math.random() < 0.5;
      let a, b, c;
      if (isRect) {
        const trip = this.getPythagoreanTriple(true);
        a = trip.a;
        b = trip.b;
        c = trip.c;
      } else {
        const nonTriplets = [
          [5, 6, 8], [6, 7, 9], [4, 7, 8], [6, 8, 11],
          [5, 7, 9], [7, 9, 12], [8, 10, 13], [3, 5, 6],
          [5, 9, 11], [6, 10, 12], [7, 11, 14], [8, 12, 15],
          [2.5, 4, 5], [3.5, 5, 6.5], [4.5, 7, 8.5]
        ];
        [a, b, c] = this.randChoice(nonTriplets);
      }
      const aSq = +(a * a).toFixed(2);
      const bSq = +(b * b).toFixed(2);
      const sumSq = +(aSq + bSq).toFixed(2);
      const cSq = +(c * c).toFixed(2);
      const actualIsRect = (sumSq === cSq);
      const correctOpt = actualIsRect ? "Oui, le triangle ABC est rectangle" : "Non, le triangle ABC n'est pas rectangle";
      const wrongOpt = actualIsRect ? "Non, le triangle ABC n'est pas rectangle" : "Oui, le triangle ABC est rectangle";
      const opts = this.shuffle([correctOpt, wrongOpt]);
      const figSvg = this.buildRightTriangleSvg({
        name: "ABC",
        right: "A",
        hyp: "BC",
        s1: "AB",
        s2: "AC",
        lenS1: a,
        lenS2: b,
        lenHyp: c,
        unknown: null,
        showRightAngle: false,
        orientation: this.randInt(0, 3)
      });
      return {
        chapterId: 'G0',
        tier: 3,
        title: actualIsRect ? "Réciproque du théorème de Pythagore" : "Contraposée du théorème de Pythagore",
        statement: `${figSvg}Un menuisier monte une étagère triangulaire dont les côtés mesurent $AB = ${a}\\text{ cm}$, $AC = ${b}\\text{ cm}$ et $BC = ${c}\\text{ cm}$.\n**Le triangle $ABC$ est-il rectangle ?**`,
        type: 'mcq',
        options: opts,
        answer: correctOpt,
        correctIndex: opts.indexOf(correctOpt),
        hint1: `Identifie le plus long côté ($BC = ${c}\\text{ cm}$). Calcule $BC^2$ d'une part, et $AB^2 + AC^2$ d'autre part.`,
        solution: `D'une part, le plus long côté est $[BC]$ :\n$$BC^2 = ${c}^2 = ${cSq}$$\nD'autre part :\n$$AB^2 + AC^2 = ${a}^2 + ${b}^2 = ${aSq} + ${bSq} = ${sumSq}$$\n${actualIsRect ? `Comme $BC^2 = AB^2 + AC^2$ ($${cSq} = ${sumSq}$), d'après la **réciproque du théorème de Pythagore**, le triangle $ABC$ **est rectangle en $A$**.` : `Comme $BC^2 \\neq AB^2 + AC^2$ ($${cSq} \\neq ${sumSq}$), d'après la **contraposée du théorème de Pythagore**, le triangle $ABC$ **n'est pas rectangle**.`}`
      };
    } else {
      const boxes = [
        { L: 12, l: 4, h: 3, D: 13 },
        { L: 8, l: 4, h: 1, D: 9 },
        { L: 10, l: 10, h: 5, D: 15 },
        { L: 6, l: 6, h: 7, D: 11 },
        { L: 12, l: 16, h: 15, D: 25 },
        { L: 2, l: 3, h: 6, D: 7 },
        { L: 1, l: 4, h: 8, D: 9 },
        { L: 2, l: 6, h: 9, D: 11 },
        { L: 4, l: 12, h: 3, D: 13 },
        { L: 2, l: 10, h: 11, D: 15 },
        { L: 1, l: 12, h: 12, D: 17 },
        { L: 8, l: 9, h: 12, D: 17 },
        { L: 6, l: 10, h: 15, D: 19 },
        { L: 3, l: 4, h: 12, D: 13 },
        { L: 4, l: 7, h: 4, D: 9 },
        { L: 4, l: 8, h: 8, D: 12 },
        { L: 3, l: 6, h: 6, D: 9 },
        { L: 6, l: 12, h: 12, D: 18 }
      ];
      const box = this.randChoice(boxes);
      const dBaseSq = box.L * box.L + box.l * box.l;
      const figSvg = this.buildBoxSvg({
        L: box.L,
        l: box.l,
        h: box.h,
        D: '?'
      });
      return {
        chapterId: 'G0',
        tier: 4,
        title: "Défi Seconde : Grande diagonale d'un pavé droit dans l'espace",
        statement: `${figSvg}Une boîte rectangulaire (pavé droit) $ABCDEFGH$ a pour dimensions :\n- Longueur $L = ${box.L}\\text{ cm}$\n- Largeur $l = ${box.l}\\text{ cm}$\n- Hauteur $h = ${box.h}\\text{ cm}$\n\n**Calculer la longueur exacte de la grande diagonale $[AG]$ qui traverse l'espace intérieur de la boîte.**`,
        type: 'exact',
        answer: String(box.D),
        hint1: `Étape 1 : Calcule la diagonale de la base $AC$ avec Pythagore dans le triangle $ABC$ : $AC^2 = L^2 + l^2$.\nÉtape 2 : Calcule $AG$ avec Pythagore dans le triangle rectangle $ACG$ : $AG^2 = AC^2 + CG^2$.`,
        solution: `1. Dans le triangle $ABC$ rectangle en $B$ (base) :\n$$AC^2 = AB^2 + BC^2 = ${box.L}^2 + ${box.l}^2 = ${box.L*box.L} + ${box.l*box.l} = ${dBaseSq}$$\n2. L'arête $[CG]$ est perpendiculaire à la base, donc le triangle $ACG$ est rectangle en $C$ :\n$$AG^2 = AC^2 + CG^2 = ${dBaseSq} + ${box.h}^2 = ${dBaseSq} + ${box.h*box.h} = ${box.D*box.D}$$\n$$AG = \\sqrt{${box.D*box.D}} = ${box.D}\\text{ cm}$$\n*(Formule directe de Seconde : $AG = \\sqrt{L^2 + l^2 + h^2} = \\sqrt{${box.D*box.D}} = ${box.D}\\text{ cm}$)*`
      };
    }
  },
_h3b_rtFig(R, X, Y, lRX, lRY, lXY, unk) {
    const st = v => (v === null || v === undefined ? null : String(v).replace(/ cm$/, ''));
    lRX = st(lRX); lRY = st(lRY); lXY = st(lXY);
    return this.buildRightTriangleSvg({
      name: R + X + Y, right: R, hyp: X + Y, s1: R + X, s2: R + Y,
      lenS1: lRX, lenS2: lRY, lenHyp: lXY, unknown: unk, orientation: this.randInt(0, 3)
    });
  },
_h3b_triples(maxC = 60, half = true) {
    const prim = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
    const out = [];
    for (const p of prim) for (const k of (half ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] : [1, 2, 3, 4, 5, 6, 8, 10])) {
      if (p[2] * k <= maxC) out.push(p.map(v => +(v * k).toFixed(2)));
    }
    return out;
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G0() {
      const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25]]);
      return {
        type: 'relations', sujet: 'différence de carrés', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 3, v: { BC: c, AB: a, AC: b },
        lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 - ${a}^2$`, `$AC^2 = ${c - a}^2$`, `$AC = ${c - a}$`],
        pourquoi: `On calcule chaque carré avant de soustraire : $${c}^2 - ${a}^2$ n'est pas $(${c} - ${a})^2$.`,
        correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
        demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
        indice: 'Remplace chaque carré par sa valeur.', indice2: 'Les puissances sont prioritaires sur la soustraction.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G0"] = "16bca6";
