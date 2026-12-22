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
buildSvgPill(x, y, text, isUnknown = false) {
    if (text === null || text === undefined || text === '') return '';
    const str = String(text);
    const charWidth = 7.5;
    const width = Math.max(30, str.length * charWidth + 14);
    const height = 22;
    const rx = Math.round(x - width / 2);
    const ry = Math.round(y - height / 2);
    const bg = isUnknown ? '#fee2e2' : 'var(--bg-surface, #ffffff)';
    const border = isUnknown ? '#ef4444' : 'var(--border-color, #94a3b8)';
    const textColor = isUnknown ? '#dc2626' : 'var(--text-main, #0f172a)';
    const fontWeight = isUnknown ? '700' : '600';
    const strokeW = isUnknown ? '1.8' : '1';
    return `<g class="geo-pill">
      <rect x="${rx}" y="${ry}" width="${width}" height="${height}" rx="5" fill="${bg}" stroke="${border}" stroke-width="${strokeW}" />
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="${fontWeight}" fill="${textColor}">${str}</text>
    </g>`;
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
generate4G1(tier = 1, mastery = 0) {
    return this._h4_run('4G1', tier, mastery);
  },
_h4_svgTri(V, extra = [], segs = [], marks = []) {
    const u = 26, X = x => 14 + x * u, Y = y => 14 + (7 - y) * u;
    let s = `<svg viewBox="0 0 ${28 + 10 * u} ${28 + 7 * u}" width="300" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure">`;
    s += `<polygon points="${V.map(p => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="rgba(37,99,235,0.06)" stroke="#2563eb" stroke-width="2"/>`;
    for (const [a, b, dash] of segs) s += `<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="#dc2626" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    for (const m of marks) s += `<text x="${X(m.x)}" y="${Y(m.y)}" font-size="13" fill="#475569" text-anchor="middle">${m.t}</text>`;
    const cx = V.reduce((a, p) => a + p.x, 0) / V.length, cy = V.reduce((a, p) => a + p.y, 0) / V.length;
    for (const p of [...V, ...extra]) {
      const dx = p.x - cx, dy = p.y - cy, L = Math.hypot(dx, dy) || 1;
      s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3" fill="#0f172a"/><text x="${X(p.x) + 13 * dx / L}" y="${Y(p.y) - 13 * dy / L + 5}" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">${p.n}</text>`;
    }
    return s + '</svg>';
  },
_h4_base4G1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['relation_pyth', 'identify_hyp', 'identify_vertex']);
      if (subType === 'relation_pyth') {
        const triangles = [
          { name: "MNP", right: "M", hyp: "NP", c1: "MN", c2: "MP" },
          { name: "ABC", right: "B", hyp: "AC", c1: "AB", c2: "BC" },
          { name: "EFG", right: "F", hyp: "EG", c1: "EF", c2: "FG" },
          { name: "RST", right: "T", hyp: "RS", c1: "RT", c2: "ST" },
          { name: "IJK", right: "I", hyp: "JK", c1: "IJ", c2: "IK" }
        ];
        const tri = this.randChoice(triangles);
        const correct = `${tri.hyp}² = ${tri.c1}² + ${tri.c2}²`;
        const wrong1 = `${tri.c1}² = ${tri.hyp}² + ${tri.c2}²`;
        const wrong2 = `${tri.c2}² = ${tri.c1}² + ${tri.hyp}²`;
        const wrong3 = `${tri.hyp} = ${tri.c1} + ${tri.c2}`;
        const opts = this.shuffle([correct, wrong1, wrong2, wrong3]);
        const figSvg = this.buildRightTriangleSvg({
          name: tri.name,
          right: tri.right,
          hyp: tri.hyp,
          s1: tri.c1,
          s2: tri.c2,
          showRightAngle: true,
          orientation: this.randInt(0, 3)
        });
        return {
          chapterId: '4G1',
          tier: 1,
          title: "Égalité de Pythagore (Triangle rectangle)",
          statement: `${figSvg}Soit un triangle $${tri.name}$ rectangle en $${tri.right}$.\nQuelle est la relation de Pythagore correcte ?`,
          type: "mcq",
          answer: correct,
          options: opts,
          correctIndex: opts.indexOf(correct),
          hint1: `L'hypoténuse est le côté opposé à l'angle droit $${tri.right}$. C'est le côté $[${tri.hyp}]$.`,
          solution: `Dans le triangle $${tri.name}$ rectangle en $${tri.right}$, l'hypoténuse est $[${tri.hyp}]$. Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés : $${tri.hyp}^2 = ${tri.c1}^2 + ${tri.c2}^2$.`
        };
      } else if (subType === 'identify_hyp') {
        const triangles = [
          { name: "ABC", right: "A", hyp: "[BC]", other1: "[AB]", other2: "[AC]" },
          { name: "DEF", right: "E", hyp: "[DF]", other1: "[DE]", other2: "[EF]" },
          { name: "KLM", right: "M", hyp: "[KL]", other1: "[KM]", other2: "[LM]" },
          { name: "RST", right: "R", hyp: "[ST]", other1: "[RS]", other2: "[RT]" }
        ];
        const tri = this.randChoice(triangles);
        const fakeOpt = 'On ne peut pas le savoir sans les longueurs';
        const opts = this.shuffle([tri.hyp, tri.other1, tri.other2, fakeOpt]);
        const figSvg = this.buildRightTriangleSvg({
          name: tri.name,
          right: tri.right,
          hyp: tri.hyp.replace(/[\[\]]/g, ''),
          s1: tri.other1.replace(/[\[\]]/g, ''),
          s2: tri.other2.replace(/[\[\]]/g, ''),
          showRightAngle: true,
          orientation: this.randInt(0, 3)
        });
        return {
          chapterId: '4G1',
          tier: 1,
          title: "Identifier l'hypoténuse d'un triangle rectangle",
          statement: `${figSvg}Soit un triangle $${tri.name}$ rectangle en $${tri.right}$.\n**Quel est le nom de son hypoténuse ?**`,
          type: "mcq",
          options: opts,
          answer: tri.hyp,
          correctIndex: opts.indexOf(tri.hyp),
          hint1: `L'hypoténuse est le plus grand côté d'un triangle rectangle, situé en face de l'angle droit $${tri.right}$.`,
          solution: `Le côté opposé à l'angle droit $${tri.right}$ est l'hypoténuse : **${tri.hyp}**.`
        };
      } else {
        const cases = [
          { expr: "AB^2 = AC^2 + BC^2", vertex: "C", tri: "ABC" },
          { expr: "EF^2 = EG^2 + FG^2", vertex: "G", tri: "EFG" },
          { expr: "RT^2 = RS^2 + ST^2", vertex: "S", tri: "RST" },
          { expr: "KM^2 = KL^2 + LM^2", vertex: "L", tri: "KLM" }
        ];
        const c = this.randChoice(cases);
        const letters = c.tri.split('');
        const opts = this.shuffle(letters);
        return {
          chapterId: '4G1',
          tier: 1,
          title: "Sommet de l'angle droit à partir de l'égalité",
          statement: `Dans un triangle $${c.tri}$, on a l'égalité : $$${c.expr}$$\n**En quel sommet ce triangle est-il rectangle ?**`,
          type: "mcq",
          options: opts,
          answer: c.vertex,
          correctIndex: opts.indexOf(c.vertex),
          hint1: "L'hypoténuse est le côté isolé à gauche de l'égalité. L'angle droit est le sommet commun aux deux autres côtés.",
          solution: `L'égalité montre que le triangle est rectangle en **${c.vertex}**.`
        };
      }
    } else if (t === 2) {
      const trip = this.getPythagoreanTriple(true);
      const swap = Math.random() < 0.5;
      const leg1 = swap ? trip.b : trip.a;
      const leg2 = swap ? trip.a : trip.b;
      const names = [
        { tri: "ABC", r: "A", s1: "AB", s2: "AC", hyp: "BC" },
        { tri: "DEF", r: "D", s1: "DE", s2: "DF", hyp: "EF" },
        { tri: "RST", r: "R", s1: "RS", s2: "RT", hyp: "ST" },
        { tri: "IJK", r: "I", s1: "IJ", s2: "IK", hyp: "JK" }
      ];
      const n = this.randChoice(names);
      const figSvg = this.buildRightTriangleSvg({
        name: n.tri,
        right: n.r,
        hyp: n.hyp,
        s1: n.s1,
        s2: n.s2,
        lenS1: leg1,
        lenS2: leg2,
        lenHyp: '?',
        unknown: 'hyp',
        orientation: this.randInt(0, 3)
      });
      const leg1Sq = +(leg1 * leg1).toFixed(2);
      const leg2Sq = +(leg2 * leg2).toFixed(2);
      const hypSq = +(trip.c * trip.c).toFixed(2);
      return {
        chapterId: '4G1',
        tier: 2,
        title: "Calcul de l'hypoténuse",
        statement: `${figSvg}Dans un triangle $${n.tri}$ rectangle en $${n.r}$, on a $${n.s1} = ${leg1}\\text{ cm}$ et $${n.s2} = ${leg2}\\text{ cm}$.\n**Calculer la longueur de l'hypoténuse $${n.hyp}$.**`,
        type: "exact",
        answer: String(trip.c),
        hint1: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, d'après Pythagore : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 = ${leg1Sq} + ${leg2Sq}$.`,
        solution: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 = ${leg1}^2 + ${leg2}^2 = ${leg1Sq} + ${leg2Sq} = ${hypSq}$$\nComme $${n.hyp} > 0$ : $$${n.hyp} = \\sqrt{${hypSq}} = ${trip.c}\\text{ cm}$$`
      };
    } else if (t === 3) {
      const subType = this.randChoice(['calc_leg', 'reciproque', 'contraposee']);
      if (subType === 'calc_leg') {
        const trip = this.getPythagoreanTriple(true);
        const names = [
          { tri: "RST", r: "S", hyp: "RT", s1: "RS", s2: "ST" },
          { tri: "ABC", r: "B", hyp: "AC", s1: "AB", s2: "BC" },
          { tri: "EFG", r: "F", hyp: "EG", s1: "EF", s2: "FG" },
          { tri: "MNP", r: "M", hyp: "NP", s1: "MN", s2: "MP" }
        ];
        const n = this.randChoice(names);
        const figSvg = this.buildRightTriangleSvg({
          name: n.tri,
          right: n.r,
          hyp: n.hyp,
          s1: n.s1,
          s2: n.s2,
          lenHyp: trip.c,
          lenS1: trip.a,
          lenS2: '?',
          unknown: 's2',
          orientation: this.randInt(0, 3)
        });
        const hypSq = +(trip.c * trip.c).toFixed(2);
        const s1Sq = +(trip.a * trip.a).toFixed(2);
        const s2Sq = +(trip.b * trip.b).toFixed(2);
        return {
          chapterId: '4G1',
          tier: 3,
          title: "Calcul d'un côté de l'angle droit",
          statement: `${figSvg}Dans un triangle $${n.tri}$ rectangle en $${n.r}$, l'hypoténuse mesure $${n.hyp} = ${trip.c}\\text{ cm}$ et le côté $${n.s1} = ${trip.a}\\text{ cm}$.\n**Calculer la longueur du côté $${n.s2}$.**`,
          type: "exact",
          answer: String(trip.b),
          hint1: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, isole $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2 = ${hypSq} - ${s1Sq}$.`,
          solution: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 \\implies ${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2$$\n$$${n.s2}^2 = ${trip.c}^2 - ${trip.a}^2 = ${hypSq} - ${s1Sq} = ${s2Sq}$$\nComme $${n.s2} > 0$ : $$${n.s2} = \\sqrt{${s2Sq}} = ${trip.b}\\text{ cm}$$`
        };
      } else if (subType === 'reciproque') {
        const trip = this.getPythagoreanTriple(true);
        const names = [
          { tri: "ABC", r: "A", s1: "AB", s2: "AC", hyp: "BC" },
          { tri: "DEF", r: "D", s1: "DE", s2: "DF", hyp: "EF" },
          { tri: "MNP", r: "M", hyp: "NP", s1: "MN", s2: "MP" },
          { tri: "RST", r: "S", hyp: "RT", s1: "RS", s2: "ST" }
        ];
        const n = this.randChoice(names);
        const figSvg = this.buildRightTriangleSvg({
          name: n.tri,
          right: n.r,
          hyp: n.hyp,
          s1: n.s1,
          s2: n.s2,
          lenHyp: trip.c,
          lenS1: trip.a,
          lenS2: trip.b,
          unknown: null,
          showRightAngle: false,
          orientation: this.randInt(0, 3)
        });
        const hypSq = +(trip.c * trip.c).toFixed(2);
        const s1Sq = +(trip.a * trip.a).toFixed(2);
        const s2Sq = +(trip.b * trip.b).toFixed(2);
        const egalite = `$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$`;
        const correctOpt = `Oui, il est rectangle en $${n.r}$, car ${egalite}`;
        const opts = this.shuffle([correctOpt, `Oui, il est rectangle en $${n.hyp[0]}$, car ${egalite}`, `Non, car $${n.hyp} \\neq ${n.s1} + ${n.s2}$`, 'On ne peut pas conclure sans mesurer les angles']);
        return {
          chapterId: '4G1',
          tier: 3,
          title: "Réciproque du théorème de Pythagore",
          statement: `${figSvg}Soit un triangle $${n.tri}$ dont les côtés mesurent $${n.s1} = ${trip.a}\\text{ cm}$, $${n.s2} = ${trip.b}\\text{ cm}$ et $${n.hyp} = ${trip.c}\\text{ cm}$.\n**Ce triangle est-il rectangle ? Choisis la conclusion correctement justifiée.**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Le plus long côté est $[${n.hyp}] = ${trip.c}\\text{ cm}$. Calcule $${n.hyp}^2$ d'une part, et $${n.s1}^2 + ${n.s2}^2$ d'autre part.`,
          solution: `Dans le triangle $${n.tri}$, le plus long côté est $[${n.hyp}]$ :\n1. D'une part : $$${n.hyp}^2 = ${trip.c}^2 = ${hypSq}$$\n2. D'autre part : $$${n.s1}^2 + ${n.s2}^2 = ${trip.a}^2 + ${trip.b}^2 = ${s1Sq} + ${s2Sq} = ${hypSq}$$\n3. On constate que $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\nD'après la **réciproque du théorème de Pythagore**, le triangle $${n.tri}$ est **rectangle en $${n.r}$**.`
        };
      } else {
        const nonTriplets = [
          { a: 5, b: 6, c: 8 },
          { a: 6, b: 7, c: 9 },
          { a: 4, b: 7, c: 8 },
          { a: 6, b: 8, c: 11 },
          { a: 5, b: 7, c: 9 },
          { a: 7, b: 9, c: 12 },
          { a: 8, b: 10, c: 13 },
          { a: 3, b: 5, c: 6 }
        ];
        const trip = this.randChoice(nonTriplets);
        const names = [
          { tri: "ABC", r: "A", s1: "AB", s2: "AC", hyp: "BC" },
          { tri: "DEF", r: "D", s1: "DE", s2: "DF", hyp: "EF" },
          { tri: "MNP", r: "M", hyp: "NP", s1: "MN", s2: "MP" },
          { tri: "RST", r: "S", hyp: "RT", s1: "RS", s2: "ST" }
        ];
        const n = this.randChoice(names);
        const figSvg = this.buildRightTriangleSvg({
          name: n.tri,
          right: n.r,
          hyp: n.hyp,
          s1: n.s1,
          s2: n.s2,
          lenHyp: trip.c,
          lenS1: trip.a,
          lenS2: trip.b,
          unknown: null,
          showRightAngle: false,
          orientation: this.randInt(0, 3)
        });
        const hypSq = +(trip.c * trip.c).toFixed(2);
        const s1Sq = +(trip.a * trip.a).toFixed(2);
        const s2Sq = +(trip.b * trip.b).toFixed(2);
        const sumSq = +(s1Sq + s2Sq).toFixed(2);
        const correctOpt = `Non, il n'est pas rectangle, car $${n.hyp}^2 \\neq ${n.s1}^2 + ${n.s2}^2$`;
        const opts = this.shuffle([correctOpt, `Oui, il est rectangle en $${n.r}$, car $[${n.hyp}]$ est le plus grand côté`, `Oui, il est rectangle en $${n.r}$, car $${n.hyp}^2$ est proche de $${n.s1}^2 + ${n.s2}^2$`, 'On ne peut pas conclure sans mesurer les angles']);
        return {
          chapterId: '4G1',
          tier: 3,
          title: "Pour aller plus loin : contraposée du théorème de Pythagore",
          statement: `**Pour aller plus loin** (contraposée, non exigible en 4e).\n${figSvg}Soit un triangle $${n.tri}$ dont les côtés mesurent $${n.s1} = ${trip.a}\\text{ cm}$, $${n.s2} = ${trip.b}\\text{ cm}$ et $${n.hyp} = ${trip.c}\\text{ cm}$.\n**Ce triangle est-il rectangle ? Choisis la conclusion correctement justifiée.**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Le plus long côté est $[${n.hyp}] = ${trip.c}\\text{ cm}$. Compare $${n.hyp}^2$ et $${n.s1}^2 + ${n.s2}^2$.`,
          solution: `Dans le triangle $${n.tri}$, le plus long côté est $[${n.hyp}]$ :\n1. D'une part : $$${n.hyp}^2 = ${trip.c}^2 = ${hypSq}$$\n2. D'autre part : $$${n.s1}^2 + ${n.s2}^2 = ${trip.a}^2 + ${trip.b}^2 = ${s1Sq} + ${s2Sq} = ${sumSq}$$\n3. On constate que $${n.hyp}^2 \\neq ${n.s1}^2 + ${n.s2}^2$ ($${hypSq} \\neq ${sumSq}$).\nPar conséquent, d'après la **contraposée du théorème de Pythagore**, le triangle $${n.tri}$ **n'est pas rectangle**.`
        };
      }
    } else {
      const ladders = [
        { d: 6, h: 8, l: 10 },
        { d: 9, h: 12, l: 15 },
        { d: 5, h: 12, l: 13 },
        { d: 8, h: 15, l: 17 },
        { d: 12, h: 16, l: 20 },
        { d: 3, h: 4, l: 5 },
        { d: 15, h: 20, l: 25 },
        { d: 7, h: 24, l: 25 },
        { d: 10, h: 24, l: 26 }
      ];
      const lad = this.randChoice(ladders);
      const dSol = lad.d;
      const hMur = lad.h;
      const lEchelle = lad.l;
      const isFindingHypotenuse = Math.random() < 0.5;
      if (!isFindingHypotenuse) {
        const figSvg = this.buildLadderSvg({
          L: lEchelle,
          d: dSol,
          h: '?',
          unknown: 'h'
        });
        return {
          chapterId: '4G1',
          tier: 4,
          title: "Défi : Hauteur atteinte par une échelle (Pythagore)",
          statement: `${figSvg}Une échelle de longueur $L = ${lEchelle}\\text{ m}$ est posée contre un mur vertical. Le pied de l'échelle est situé à une distance $d = ${dSol}\\text{ m}$ de la base du mur.\n\n**À quelle hauteur $h$ sur le mur le sommet de l'échelle parvient-il (en mètres) ?**`,
          type: "exact",
          answer: String(hMur),
          hint1: "Le mur vertical et le sol horizontal forment un angle droit. L'échelle correspond à l'hypoténuse.",
          hint2: `D'après le théorème de Pythagore : $L^2 = d^2 + h^2 \\implies h^2 = L^2 - d^2 = ${lEchelle}^2 - ${dSol}^2$.`,
          solution: `Dans le triangle rectangle formé par le mur vertical, le sol horizontal et l'échelle (hypoténuse) :\n$$L^2 = d^2 + h^2 \\implies h^2 = L^2 - d^2$$\n$$h^2 = ${lEchelle}^2 - ${dSol}^2 = ${lEchelle*lEchelle} - ${dSol*dSol} = ${hMur*hMur}$$\nComme une hauteur est positive ($h > 0$) :\n$$h = \\sqrt{${hMur*hMur}} = ${hMur}\\text{ m}$$`
        };
      } else {
        const figSvg = this.buildLadderSvg({
          L: '?',
          d: dSol,
          h: hMur,
          unknown: 'L'
        });
        return {
          chapterId: '4G1',
          tier: 4,
          title: "Défi : Longueur de l'échelle nécessaire (Calcul de l'hypoténuse)",
          statement: `${figSvg}Pour atteindre une hauteur $h = ${hMur}\\text{ m}$ sur un mur vertical, on place le pied d'une échelle à une distance $d = ${dSol}\\text{ m}$ de la base du mur.\n\n**Quelle doit être la longueur $L$ de l'échelle pour atteindre cette hauteur (en mètres) ?**`,
          type: "exact",
          answer: String(lEchelle),
          hint1: "Le mur vertical et le sol horizontal forment un angle droit. L'échelle correspond à l'hypoténuse.",
          hint2: `D'après le théorème de Pythagore : $L^2 = d^2 + h^2 = ${dSol}^2 + ${hMur}^2$.`,
          solution: `Dans le triangle rectangle formé par le mur vertical, le sol horizontal et l'échelle (qui joue le rôle de l'hypoténuse) :\n$$L^2 = d^2 + h^2$$\n$$L^2 = ${dSol}^2 + ${hMur}^2 = ${dSol*dSol} + ${hMur*hMur} = ${lEchelle*lEchelle}$$\nComme une longueur est positive ($L > 0$) :\n$$L = \\sqrt{${lEchelle*lEchelle}} = ${lEchelle}\\text{ m}$$`
        };
      }
    }
  },
_h4_fams4G1(t) {
    const Q = o => this._h4_Q('4G1', t, o);
    const fd = v => this.formatDecimal(v);
    const ft = v => this.formatDecimal(v, { text: true });
    const NAMES = [
      { tri: 'ABC', r: 'A', s1: 'AB', s2: 'AC', hyp: 'BC' }, { tri: 'DEF', r: 'D', s1: 'DE', s2: 'DF', hyp: 'EF' },
      { tri: 'RST', r: 'S', s1: 'RS', s2: 'ST', hyp: 'RT' }, { tri: 'MNP', r: 'P', s1: 'MP', s2: 'NP', hyp: 'MN' },
      { tri: 'IJK', r: 'K', s1: 'IK', s2: 'JK', hyp: 'IJ' }, { tri: 'EFG', r: 'F', s1: 'EF', s2: 'FG', hyp: 'EG' }
    ];
    const fig = (n, l1, l2, lh, unknown) => this.buildRightTriangleSvg({ name: n.tri, right: n.r, hyp: n.hyp, s1: n.s1, s2: n.s2, lenS1: l1 === null ? null : ft(l1), lenS2: l2 === null ? null : ft(l2), lenHyp: lh === null ? null : ft(lh), unknown, orientation: this.randInt(0, 3) });
    const TH = n => `**Théorème de Pythagore** : si un triangle est rectangle, alors le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.${n ? ` Ici : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.` : ''}`;
    const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30]];
    const T = {
      1: [
        () => {
          const n = this.randChoice(NAMES); const a = this.randInt(2, 12), b = this.randInt(2, 12);
          return Q({
            title: 'Carré de l\'hypoténuse',
            statement: `${fig(n, a, b, null, 'hyp')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.s1} = ${a}$ cm et $${n.s2} = ${b}$ cm.\n**Calculer $${n.hyp}^2$.**`,
            answer: String(a * a + b * b),
            hint1: `Repère l'hypoténuse (le côté opposé à l'angle droit en $${n.r}$) et écris l'égalité de Pythagore avant de remplacer les longueurs.`,
            hint2: TH(n),
            solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${a * a + b * b}$$\n**Conclusion :** $${n.hyp}^2 = ${a * a + b * b}$.`,
            _v: { k: '4G1.carreHyp', a, b }
          });
        },
        () => {
          const n = this.randChoice(NAMES); const [, , c] = this.randChoice(TRIPLES);
          return Q({
            title: 'Dernière étape : de la longueur au carré à la longueur',
            statement: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, l'égalité de Pythagore a donné : $${n.hyp}^2 = ${c * c}$.\n**Quelle est la longueur $${n.hyp}$ (en cm) ?**`,
            answer: String(c),
            hint1: `$${n.hyp}$ est une longueur, donc un nombre positif : cherche le nombre positif dont le carré vaut $${c * c}$.`,
            hint2: 'Si $x^2 = a$ avec $x > 0$, alors $x = \\sqrt{a}$ (racine carrée de $a$).',
            solution: `$${n.hyp}$ est positif et $${n.hyp}^2 = ${c * c}$, donc $${n.hyp} = \\sqrt{${c * c}} = ${c}$ (car $${c}^2 = ${c * c}$).\n**Conclusion :** $${n.hyp} = ${c}$ cm.`,
            _v: { k: '4G1.racine', s: c * c }
          });
        }
      ],
      2: [
        () => {
          const n = this.randChoice(NAMES); const [a, b, c] = this.randChoice(TRIPLES); const k = this.randChoice([1, 1, 2]);
          const [A, B, C] = [a * k, b * k, c * k];
          return Q({
            title: 'Côté de l\'angle droit connaissant l\'hypoténuse',
            statement: `${fig(n, A, null, C, 's2')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.hyp} = ${C}$ cm et $${n.s1} = ${A}$ cm.\n**Calculer la longueur $${n.s2}$ (en cm).**`,
            answer: String(B),
            hint1: `L'inconnue n'est pas l'hypoténuse : écris l'égalité de Pythagore puis isole $${n.s2}^2$ (c'est une soustraction).`,
            hint2: `${TH(n)} Donc $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2$.`,
            solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\n**Étape 1.** $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2 = ${C}^2 - ${A}^2 = ${C * C} - ${A * A} = ${B * B}$.\n**Étape 2.** $${n.s2} > 0$, donc $${n.s2} = \\sqrt{${B * B}} = ${B}$.\n**Conclusion :** $${n.s2} = ${B}$ cm.`,
            _v: { k: '4G1.cote', h: C, a: A }
          });
        },
        () => {
          const n = this.randChoice(NAMES); let a, b; do { a = this.randInt(2, 15); b = this.randInt(2, 15); } while (Number.isInteger(Math.sqrt(a * a + b * b)));
          const s = a * a + b * b, v = Math.round(Math.sqrt(s) * 10) / 10;
          return Q({
            title: 'Hypoténuse : valeur arrondie au dixième',
            statement: `${fig(n, a, b, null, 'hyp')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.s1} = ${a}$ cm et $${n.s2} = ${b}$ cm.\n**Calculer $${n.hyp}$, arrondie au dixième de centimètre.**`,
            answer: String(v),
            hint1: `Calcule $${n.hyp}^2$ avec l'égalité de Pythagore, puis utilise la touche racine carrée de la calculatrice et arrondis au dixième.`,
            hint2: `${TH(n)} Arrondir au dixième : on garde un chiffre après la virgule, en regardant le chiffre des centièmes.`,
            solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${s}$$\n$${n.hyp} = \\sqrt{${s}} \\approx ${fd(v)}$.\n**Conclusion :** $${n.hyp} \\approx ${fd(v)}$ cm (au dixième).`,
            _v: { k: '4G1.hypApprox', a, b }
          });
        },
        () => {
          const [a, b, c] = this.randChoice(TRIPLES); const k = this.randChoice([1, 2, 5]);
          const [L, l, D] = [b * k, a * k, c * k];
          const nm = this.randChoice(['ABCD', 'EFGH', 'MNOP', 'RSTU']);
          return Q({
            title: 'Diagonale d\'un rectangle',
            statement: `Le rectangle $${nm}$ a pour longueur $${nm[0]}${nm[1]} = ${L}$ cm et pour largeur $${nm[1]}${nm[2]} = ${l}$ cm.\n**Calculer la longueur de la diagonale $[${nm[0]}${nm[2]}]$ (en cm).**`,
            answer: String(D),
            hint1: `La diagonale $[${nm[0]}${nm[2]}]$ partage le rectangle en deux triangles rectangles : dans le triangle $${nm[0]}${nm[1]}${nm[2]}$, où est l'angle droit ?`,
            hint2: `Un rectangle a quatre angles droits. ${TH(null)}`,
            solution: `**Étape 1.** Le triangle $${nm[0]}${nm[1]}${nm[2]}$ est rectangle en $${nm[1]}$ (angle d'un rectangle), d'hypoténuse $[${nm[0]}${nm[2]}]$.\n**Étape 2.** D'après le théorème de Pythagore : $${nm[0]}${nm[2]}^2 = ${nm[0]}${nm[1]}^2 + ${nm[1]}${nm[2]}^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${D * D}$.\n**Étape 3.** $${nm[0]}${nm[2]} = \\sqrt{${D * D}} = ${D}$.\n**Conclusion :** la diagonale mesure $${D}$ cm.`,
            _v: { k: '4G1.diag', L, l }
          });
        }
      ],
      3: [
        () => {
          const n = this.randChoice(NAMES); const [a, b, c] = this.randChoice(TRIPLES);
          return Q({
            title: 'Réciproque : quelle longueur pour un angle droit ?',
            statement: `Dans un triangle $${n.tri}$, on sait que $${n.s1} = ${a}$ cm et $${n.s2} = ${b}$ cm.\n**Quelle doit être la longueur $${n.hyp}$ (en cm) pour que le triangle $${n.tri}$ soit rectangle en $${n.r}$ ?**`,
            answer: String(c),
            hint1: `Si le triangle est rectangle en $${n.r}$, le plus grand côté est celui qui est opposé à $${n.r}$ : quelle égalité doit-il vérifier ?`,
            hint2: '**Réciproque du théorème de Pythagore** : si, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors ce triangle est rectangle (l\'angle droit est opposé au plus grand côté).',
            solution: `**Étape 1.** Pour que $${n.tri}$ soit rectangle en $${n.r}$, il faut (et il suffit d'après la réciproque) que $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\n**Étape 2.** $${n.s1}^2 + ${n.s2}^2 = ${a * a} + ${b * b} = ${c * c}$.\n**Étape 3.** $${n.hyp} = \\sqrt{${c * c}} = ${c}$.\n**Conclusion :** il faut $${n.hyp} = ${c}$ cm.`,
            _v: { k: '4G1.reciLong', a, b }
          });
        },
        () => {
          const n = this.randChoice(NAMES); let a, h; do { a = this.randInt(3, 15); h = this.randInt(a + 1, 20); } while (Number.isInteger(Math.sqrt(h * h - a * a)));
          const s = h * h - a * a, v = Math.round(Math.sqrt(s) * 10) / 10;
          return Q({
            title: 'Côté de l\'angle droit : valeur arrondie',
            statement: `${fig(n, a, null, h, 's2')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.hyp} = ${h}$ cm et $${n.s1} = ${a}$ cm.\n**Calculer $${n.s2}$, arrondie au dixième de centimètre.**`,
            answer: String(v),
            hint1: `L'hypoténuse est connue : $${n.s2}^2$ s'obtient par une différence de deux carrés. Termine avec la racine carrée et l'arrondi.`,
            hint2: `${TH(n)} Donc $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2$.`,
            solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\n**Étape 1.** $${n.s2}^2 = ${h}^2 - ${a}^2 = ${h * h} - ${a * a} = ${s}$.\n**Étape 2.** $${n.s2} = \\sqrt{${s}} \\approx ${fd(v)}$.\n**Conclusion :** $${n.s2} \\approx ${fd(v)}$ cm.`,
            _v: { k: '4G1.coteApprox', h, a }
          });
        },
        () => {
          const n = this.randChoice(NAMES); const [a, b, c] = this.randChoice(TRIPLES);
          return Q({
            title: 'Périmètre d\'un triangle rectangle',
            statement: `${fig(n, a, null, c, 's2')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.hyp} = ${c}$ cm et $${n.s1} = ${a}$ cm.\n**Calculer le périmètre du triangle $${n.tri}$ (en cm).**`,
            answer: String(a + b + c),
            hint1: `Il manque une longueur pour calculer le périmètre : commence par calculer $${n.s2}$.`,
            hint2: `${TH(n)} Le périmètre est la somme des longueurs des trois côtés.`,
            solution: `**Étape 1 (Pythagore).** Le triangle est rectangle en $${n.r}$ : $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2 = ${c * c} - ${a * a} = ${b * b}$, donc $${n.s2} = ${b}$ cm.\n**Étape 2 (périmètre).** $${a} + ${b} + ${c} = ${a + b + c}$.\n**Conclusion :** le périmètre est $${a + b + c}$ cm.`,
            _v: { k: '4G1.perim', h: c, a }
          });
        }
      ],
      4: [
        () => {
          const [a, b, c] = this.randChoice([[60, 80, 100], [30, 40, 50], [90, 120, 150], [45, 60, 75], [36, 48, 60]]);
          const d = c + this.randChoice([-3, -2, -1, 1, 2, 3]);
          return Q({
            title: 'Défi, pour aller plus loin : contrôler un angle droit (contraposée)',
            statement: `**Pour aller plus loin** (contraposée, non exigible en 4e).\nUn menuisier veut vérifier qu'un cadre a bien un angle droit en $A$. Il mesure $AB = ${a}$ cm, $AC = ${b}$ cm et la diagonale $BC = ${d}$ cm.\n**Quelle aurait dû être la longueur $BC$ (en cm) pour que l'angle en $A$ soit droit ?** (Le cadre actuel a-t-il un angle droit ?)`,
            answer: String(c),
            hint1: 'Compare $BC^2$ avec $AB^2 + AC^2$ : la valeur « idéale » de $BC$ est celle pour laquelle ces deux nombres sont égaux.',
            hint2: '**Contraposée du théorème de Pythagore** : si le carré du plus grand côté n\'est pas égal à la somme des carrés des deux autres, alors le triangle n\'est pas rectangle. **Réciproque** : s\'il y a égalité, le triangle est rectangle.',
            solution: `**Étape 1.** $AB^2 + AC^2 = ${a * a} + ${b * b} = ${c * c}$.\n**Étape 2.** Pour un angle droit en $A$, il faudrait $BC^2 = ${c * c}$, soit $BC = \\sqrt{${c * c}} = ${c}$ cm (réciproque du théorème de Pythagore).\n**Étape 3.** Or $BC^2 = ${d}^2 = ${d * d}$ et $${d * d} \\neq ${c * c}$ : d'après la contraposée du théorème de Pythagore, le triangle $ABC$ n'est pas rectangle en $A$.\n**Conclusion :** il aurait fallu $BC = ${c}$ cm ; le cadre n'a pas d'angle droit en $A$.`,
            _v: { k: '4G1.equerre', a, b }
          });
        },
        () => {
          const [[a, b, c], [, e, f]] = this.randChoice([[[3, 4, 5], [5, 12, 13]], [[6, 8, 10], [10, 24, 26]], [[9, 12, 15], [15, 20, 25]], [[9, 12, 15], [15, 36, 39]], [[12, 16, 20], [20, 21, 29]], [[8, 6, 10], [10, 24, 26]], [[4, 3, 5], [5, 12, 13]], [[12, 9, 15], [15, 8, 17]]]);
          const B = { n: 'B', x: 1, y: 0.6 }, A = { n: 'A', x: 1, y: 4.2 }, Cc = { n: 'C', x: 5.2, y: 0.6 }, D = { n: 'D', x: 9.2, y: 4.6 };
          const svg = this._h4_svgTri([A, B, Cc], [D], [[A, D], [Cc, D]]);
          return Q({
            title: 'Défi : deux triangles rectangles accolés',
            statement: `${svg}Le triangle $ABC$ est rectangle en $B$ avec $AB = ${a}$ cm et $BC = ${b}$ cm.\nLe triangle $ACD$ est rectangle en $C$ avec $CD = ${e}$ cm.\n**Calculer la longueur $AD$ (en cm).**`,
            answer: String(f),
            hint1: 'Le segment $[AC]$ est commun aux deux triangles : calcule d\'abord $AC$ dans le premier triangle, puis utilise-le dans le second.',
            hint2: `${TH(null)} Dans $ACD$ rectangle en $C$, l'hypoténuse est $[AD]$.`,
            solution: `**Étape 1 (triangle $ABC$ rectangle en $B$).** $AC^2 = AB^2 + BC^2 = ${a * a} + ${b * b} = ${c * c}$, donc $AC = ${c}$ cm.\n**Étape 2 (triangle $ACD$ rectangle en $C$).** $AD^2 = AC^2 + CD^2 = ${c * c} + ${e * e} = ${f * f}$.\n**Étape 3.** $AD = \\sqrt{${f * f}} = ${f}$.\n**Conclusion :** $AD = ${f}$ cm.`,
            _v: { k: '4G1.deuxTri', a, b, e }
          });
        },
        () => {
          const [a, b, c] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29]]);
          return Q({
            title: 'Défi : côté d\'un losange à partir de ses diagonales',
            statement: `Les diagonales d'un losange $ABCD$ mesurent $AC = ${2 * a}$ cm et $BD = ${2 * b}$ cm ; elles se coupent en $O$.\n**Calculer le périmètre du losange (en cm).**`,
            answer: String(4 * c),
            hint1: 'Trace les diagonales : elles se coupent en leur milieu $O$ et forment quatre triangles rectangles identiques. Calcule un côté dans le triangle $AOB$.',
            hint2: `Les diagonales d'un losange sont perpendiculaires et ont le même milieu. ${TH(null)}`,
            solution: `**Étape 1.** Les diagonales se coupent en leur milieu $O$ : $AO = ${2 * a} \\div 2 = ${a}$ cm et $BO = ${2 * b} \\div 2 = ${b}$ cm.\n**Étape 2.** Elles sont perpendiculaires, donc $AOB$ est rectangle en $O$ : $AB^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$, d'où $AB = ${c}$ cm.\n**Étape 3.** Les quatre côtés d'un losange ont la même longueur : $4 \\times ${c} = ${4 * c}$.\n**Conclusion :** le périmètre est $${4 * c}$ cm.`,
            _v: { k: '4G1.losange', a, b }
          });
        },
        () => {
          const [L, H] = this.randChoice([[80, 45], [100, 56], [70, 40], [120, 68], [60, 34], [90, 51]]);
          const s = L * L + H * H, v = Math.round(Math.sqrt(s));
          return Q({
            title: 'Défi : diagonale d\'un écran',
            statement: `La taille d'un écran se mesure par la longueur de sa diagonale. Un écran rectangulaire mesure $${L}$ cm de large et $${H}$ cm de haut.\n**Quelle est la longueur de sa diagonale, arrondie au centimètre ?**`,
            answer: String(v),
            hint1: 'Fais un schéma : la largeur, la hauteur et la diagonale forment un triangle rectangle. Quelle est son hypoténuse ?',
            hint2: `${TH(null)} Arrondir à l'unité : on regarde le chiffre des dixièmes.`,
            solution: `**Étape 1.** La largeur et la hauteur sont perpendiculaires : la diagonale est l'hypoténuse d'un triangle rectangle.\n**Étape 2.** $d^2 = ${L}^2 + ${H}^2 = ${L * L} + ${H * H} = ${s}$.\n**Étape 3.** $d = \\sqrt{${s}} \\approx ${v}$.\n**Conclusion :** la diagonale mesure environ $${v}$ cm.`,
            _v: { k: '4G1.ecran', L, H }
          });
        }
      ]
    };
    return T[t];
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4G1() {
      const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]);
      const v = { BC: c, AB: a, AC: b };
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 2, v,
          lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 + ${a}^2$`, `$AC^2 = ${c * c + a * a}$`, `$AC \\approx ${dec(Math.round(Math.sqrt(c * c + a * a) * 10) / 10)}$`],
          pourquoi: '$BC$ est l\'hypoténuse : pour trouver un côté de l\'angle droit, on **soustrait** les carrés.',
          correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
          demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
          indice: 'Le résultat peut-il dépasser l\'hypoténuse ?', indice2: 'Remplace d\'abord les longueurs dans l\'égalité, sans rien déplacer.'
        };
      }
      return {
        type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $AB = ${a}$ cm et $AC = ${b}$ cm. ${nom()} calcule $BC$.`, fausse: 3, v,
        lignes: ['$BC^2 = AB^2 + AC^2$', `$BC^2 = ${a * a} + ${b * b} = ${c * c}$`, `$BC = ${c * c} \\div 2 = ${dec(c * c / 2)}$`],
        pourquoi: 'Le contraire d\'un carré n\'est pas la moitié : c\'est la **racine carrée**.',
        correction: `$BC = \\sqrt{${c * c}} = ${c}$ cm.`,
        demande: 'Combien mesure $BC$, en centimètres ?', reponse: c, cible: 'BC',
        indice: 'Compare le résultat final avec les deux autres côtés.', indice2: 'Quel nombre positif, multiplié par lui-même, donne ce carré ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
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
methode_4G1(tier) {
      if (tier < 2 || tier > 3) return null;
      const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
      if (tier === 2) {
        return ordre({
          redaction: true, sujet: `$ABC$ est rectangle en $A$, avec $AB = ${x}$ cm et $AC = ${y}$ cm. On veut calculer $BC$. Les étapes sont mélangées.`,
          etapes: ['Le triangle $ABC$ est rectangle en $A$, donc son hypoténuse est $[BC]$.', 'D\'après le théorème de Pythagore, le carré de cette hypoténuse vérifie $BC^2 = AB^2 + AC^2$.', `On remplace les longueurs connues : $BC^2 = ${x}^2 + ${y}^2$.`, `On calcule les carrés et leur somme : $BC^2 = ${z * z}$.`, `Une longueur est positive, donc $BC = \\sqrt{${z * z}} = ${z}$ cm.`],
          retenir: 'Avant d\'écrire l\'égalité de Pythagore, on dit que le triangle est rectangle et on repère l\'hypoténuse.'
        });
      }
      const rect = Math.random() < 0.5, h = rect ? z : z + 1, s = x * x + y * y;
      return ordre({
        sujet: `On donne $AB = ${x}$ cm, $AC = ${y}$ cm et $BC = ${h}$ cm. Le triangle $ABC$ est-il rectangle ? Les étapes sont mélangées.`,
        etapes: ['On repère le plus grand côté : c\'est $[BC]$.', `On calcule d'abord le carré de ce plus grand côté : $BC^2 = ${h}^2 = ${h * h}$.`, `On calcule ensuite, séparément, la somme des carrés des deux autres côtés : $AB^2 + AC^2 = ${x * x} + ${y * y} = ${s}$.`, `On compare les deux résultats : $BC^2 ${rect ? '=' : '\\neq'} AB^2 + AC^2$.`, rect ? 'D\'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.' : 'D\'après la contraposée du théorème de Pythagore, le triangle $ABC$ n\'est pas rectangle.'],
        retenir: 'Les deux membres se calculent séparément : écrire l\'égalité avant de l\'avoir vérifiée serait supposer ce que l\'on veut démontrer.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G1"] = "004ebf";
